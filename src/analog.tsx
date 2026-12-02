/**
 * Analog clocks, one per look (every look except Gamer), drawn from plain Views so no drawing library is
 * needed: a line at an angle is a bar inside a square that is turned about its centre. Only Pencil
 * sketch's rim is a picture (assets/looks/pencil/clockface.png, from asset-src/clockface.py).
 *
 * The hands move once a minute, on the minute (the caller's clock already repaints then). No second
 * hand: on e-ink it would mean a repaint every second.
 */
import React from 'react';
import {Image, View} from 'react-native';

export type AnalogStyle = 'pencil' | 'minimal' | 'orbit' | 'interface' | 'lattice' | 'ready';

const PENCIL_FACE = require('../assets/looks/pencil/clockface.png');

/** Hand angles in degrees, clockwise from 12. */
export function handAngles(now: Date) {
  const m = now.getMinutes();
  return {hour: ((now.getHours() % 12) + m / 60) * 30, minute: m * 6};
}

const box = (D: number) => ({position: 'absolute' as const, left: 0, top: 0, width: D, height: D});

/** A radial bar from r0 to r1 (r0 below 0 = a tail past the centre), turned to deg. */
function Spoke({D, r0, r1, w, deg, color, round, tipDot}: {D: number; r0: number; r1: number; w: number; deg: number; color: string; round?: boolean; tipDot?: number}) {
  return (
    <View pointerEvents="none" style={[box(D), {transform: [{rotate: `${deg}deg`}]}]}>
      <View style={{position: 'absolute', left: D / 2 - w / 2, top: D / 2 - r1, width: w, height: r1 - r0, backgroundColor: color, borderRadius: round ? w / 2 : 0}} />
      {tipDot ? <View style={{position: 'absolute', left: D / 2 - tipDot, top: D / 2 - r1 - tipDot, width: 2 * tipDot, height: 2 * tipDot, borderRadius: tipDot, backgroundColor: color}} /> : null}
    </View>
  );
}

/** One straight side of a polygon: a bar `len` long whose middle is `dist` from the centre, facing deg. */
function Side({D, dist, len, w, deg, color}: {D: number; dist: number; len: number; w: number; deg: number; color: string}) {
  return (
    <View pointerEvents="none" style={[box(D), {transform: [{rotate: `${deg}deg`}]}]}>
      <View style={{position: 'absolute', left: D / 2 - len / 2, top: D / 2 - dist - w / 2, width: len, height: w, backgroundColor: color}} />
    </View>
  );
}

const Disc = ({D, r, fill, border, bw}: {D: number; r: number; fill?: string; border?: string; bw?: number}) => (
  <View pointerEvents="none" style={{position: 'absolute', left: D / 2 - r, top: D / 2 - r, width: 2 * r, height: 2 * r, borderRadius: r, backgroundColor: fill ?? 'transparent', borderColor: border, borderWidth: bw ?? 0}} />
);

const twelve = (f: (deg: number, quarter: boolean, i: number) => React.ReactNode) => Array.from({length: 12}, (_, i) => f(i * 30, i % 3 === 0, i));

/** A pointy-topped hexagon of radius r drawn as six sides (Lattice). */
function Hexagon({D, r, w, color}: {D: number; r: number; w: number; color: string}) {
  const len = r + w * 0.58; // a touch longer so the corners close
  return <>{Array.from({length: 6}, (_, i) => <Side key={i} D={D} dist={r * Math.cos(Math.PI / 6) - w / 2} len={len} w={w} deg={30 + i * 60} color={color} />)}</>;
}

/** A square with cut corners (Interface): half-size s, corners cut by c. */
function CutSquare({D, s, c, w, color}: {D: number; s: number; c: number; w: number; color: string}) {
  const sides = [0, 90, 180, 270].map(deg => <Side key={'s' + deg} D={D} dist={s - w / 2} len={2 * (s - c) + w * 0.9} w={w} deg={deg} color={color} />);
  const cuts = [45, 135, 225, 315].map(deg => <Side key={'c' + deg} D={D} dist={(s - c / 2) * Math.SQRT1_2 * 2 - w / 2} len={c * Math.SQRT2 + w * 0.9} w={w} deg={deg} color={color} />);
  return <>{sides}{cuts}</>;
}

/** Ready: an 8-bit dial on a grid of square cells; hands are the cells along each hand's line. */
function PixelDial({D, now, ink}: {D: number; now: Date; ink: string}) {
  const R = 13, u = D / (2 * R + 3), c = D / 2;
  const {hour, minute} = handAngles(now);
  const near = (i: number, j: number, deg: number, L: number) => {
    const dx = Math.sin((deg * Math.PI) / 180), dy = -Math.cos((deg * Math.PI) / 180);
    const t = Math.max(0, Math.min(L, i * dx + j * dy));
    return Math.hypot(i - t * dx, j - t * dy);
  };
  const ticks = new Set<string>();
  for (let k = 0; k < 12; k++) {
    const a = (k * 30 * Math.PI) / 180, tx = Math.round((R - 3.2) * Math.sin(a)), ty = Math.round(-(R - 3.2) * Math.cos(a));
    ticks.add(`${tx},${ty}`);
    if (k % 3 === 0) ticks.add(k % 6 === 0 ? `${tx},${ty + (ty < 0 ? 1 : -1)}` : `${tx + (tx < 0 ? 1 : -1)},${ty}`);
  }
  const cells: React.ReactNode[] = [];
  for (let j = -R - 1; j <= R + 1; j++)
    for (let i = -R - 1; i <= R + 1; i++) {
      const d = Math.hypot(i, j);
      const on = (d >= R - 1.45 && d <= R + 0.35) || ticks.has(`${i},${j}`) || near(i, j, hour, R - 6.5) <= 0.85 || near(i, j, minute, R - 3.6) <= 0.6 || (Math.abs(i) <= 1 && Math.abs(j) <= 1);
      if (on) cells.push(<View key={`${i},${j}`} style={{position: 'absolute', left: c + i * u - u / 2, top: c + j * u - u / 2, width: u + 0.3, height: u + 0.3, backgroundColor: ink}} />);
    }
  return <>{cells}</>;
}

/**
 * The analog clock of a look, D pixels square. Orbit draws hands only (its ring is in the look's
 * artwork); `ring` is then the ring's radius in pixels, which the hands are sized to.
 */
export function AnalogClock({look, D, now, bg = '#ffffff', ring}: {look: AnalogStyle; D: number; now: Date; bg?: string; ring?: number}) {
  const {hour, minute} = handAngles(now);
  let body: React.ReactNode = null;
  if (look === 'pencil') {
    const R = D / 2, k = R / 48, ink = '#1d1d1d';
    body = (
      <>
        <Image source={PENCIL_FACE} style={box(D)} resizeMode="stretch" fadeDuration={0} />
        <Spoke D={D} r0={-4 * k} r1={21 * k} w={4.6 * k} deg={hour} color={ink} round />
        <Spoke D={D} r0={-5 * k} r1={31 * k} w={3 * k} deg={minute} color={ink} round />
        <Disc D={D} r={3.4 * k} fill={ink} />
      </>
    );
  } else if (look === 'minimal') {
    const R = D / 2 - 1, k = R / 50, ink = '#111111';
    body = (
      <>
        <Disc D={D} r={R} fill="#f1f1f1" border={ink} bw={1.6 * k} />
        {twelve((deg, q, i) => <Spoke key={i} D={D} r0={R - (q ? 11 : 7) * k} r1={R - 3.5 * k} w={1.6 * k} deg={deg} color={ink} round />)}
        <Spoke D={D} r0={0} r1={26 * k} w={4 * k} deg={hour} color={ink} round />
        <Spoke D={D} r0={0} r1={38 * k} w={2.6 * k} deg={minute} color={ink} round />
        <Disc D={D} r={4 * k} fill={ink} />
      </>
    );
  } else if (look === 'orbit') {
    const r = ring ?? D / 2, ink = '#1b1c1e', k = r / 76;
    body = (
      <>
        <Spoke D={D} r0={0} r1={35 * k} w={2 * k} deg={hour} color={ink} round tipDot={2.8 * k} />
        <Spoke D={D} r0={0} r1={53 * k} w={1.25 * k} deg={minute} color={ink} round tipDot={2.3 * k} />
        <Disc D={D} r={4.2 * k} fill={bg} border={ink} bw={1.2 * k} />
        <Disc D={D} r={1.4 * k} fill={ink} />
      </>
    );
  } else if (look === 'interface') {
    const s = D / 2, k = s / 58, ink = '#18191b';
    const hand = (deg: number, len: number, w: number) => (
      <View pointerEvents="none" style={[box(D), {transform: [{rotate: `${deg}deg`}]}]}>
        <View style={{position: 'absolute', left: D / 2 - w / 2, top: D / 2 - len + w * 0.5, width: w, height: len - w * 0.5 + 6 * k, backgroundColor: ink}} />
        <View style={{position: 'absolute', left: D / 2 - w * 0.354, top: D / 2 - len + w * 0.146, width: w * 0.707, height: w * 0.707, backgroundColor: ink, transform: [{rotate: '45deg'}]}} />
      </View>
    );
    body = (
      <>
        <CutSquare D={D} s={s} c={18 * k} w={1.6 * k} color={ink} />
        <Disc D={D} r={48 * k} border={ink} bw={1 * k} />
        {Array.from({length: 60}, (_, i) => (i % 5 ? <Spoke key={'m' + i} D={D} r0={44 * k} r1={47 * k} w={0.9 * k} deg={i * 6} color={ink} /> : null))}
        {twelve((deg, q, i) => <Spoke key={i} D={D} r0={(q ? 33 : 37) * k} r1={47 * k} w={(q ? 3.4 : 2.4) * k} deg={deg} color={ink} />)}
        {hand(hour, 28 * k, 7 * k)}
        {hand(minute, 41 * k, 4.6 * k)}
        <View style={{position: 'absolute', left: D / 2 - 3.5 * k, top: D / 2 - 3.5 * k, width: 7 * k, height: 7 * k, backgroundColor: bg, borderColor: ink, borderWidth: 1.4 * k, transform: [{rotate: '45deg'}]}} />
      </>
    );
  } else if (look === 'lattice') {
    const R = D / 2, k = R / 60, ink = '#000000';
    body = (
      <>
        <Hexagon D={D} r={R} w={2.2 * k} color={ink} />
        <Hexagon D={D} r={52 * k} w={1 * k} color={ink} />
        {twelve((deg, q, i) => <Spoke key={i} D={D} r0={(q ? 35 : 40) * k} r1={46 * k} w={2.2 * k} deg={deg} color={ink} />)}
        <Spoke D={D} r0={0} r1={25 * k} w={4.6 * k} deg={hour} color={ink} />
        <Spoke D={D} r0={0} r1={37 * k} w={3 * k} deg={minute} color={ink} />
        <Disc D={D} r={5 * k} fill={bg} border={ink} bw={2 * k} />
      </>
    );
  } else {
    body = <PixelDial D={D} now={now} ink="#222222" />;
  }
  return (
    <View pointerEvents="none" style={{width: D, height: D}}>
      {body}
    </View>
  );
}
