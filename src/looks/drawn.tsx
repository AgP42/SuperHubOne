/**
 * The home screen of the four drawn looks: Orbit, Interface, Lattice and Ready.
 *
 * Each look's fixed artwork (frames, rings, panels, the dot grid...) is one picture per tablet, drawn by
 * asset-src/gen.js. Everything live sits on top of it at the places listed in spec.json (made from
 * asset-src/spec.js, the same file the artwork was drawn from): the time, date, week, battery, this
 * month's calendar (Manta only), the ten buttons' pictures and names, and the recent pages.
 * Laid out on a 600 x 800 page and scaled to fit the screen. Greyscale only.
 */
import React, {useState} from 'react';
import {DeviceEventEmitter, Image, Text, TouchableOpacity, View} from 'react-native';

import type {DockItem} from '../config';
import {ago, isoWeek, pressDock, ThumbFace, useNow, useRecentThumbs} from '../home';
import {openFile} from '../open';
import {noteTitle} from '../scanner';
import {leavePlugin} from '../bubble';
import {setRoute} from '../route';
import {lookIcon} from './icons';
import {FONT_METRICS} from './fontmetrics';
import SPEC_JSON from './spec.json';

const SPEC: any = SPEC_JSON;
export type DrawnLook = 'orbit' | 'interface' | 'lattice' | 'ready';
export const DRAWN: DrawnLook[] = ['orbit', 'interface', 'lattice', 'ready'];

const BG: Record<DrawnLook, {manta: any; nomad: any}> = {
  orbit: {manta: require('../../assets/looks/orbit/bg-manta.png'), nomad: require('../../assets/looks/orbit/bg-nomad.png')},
  interface: {manta: require('../../assets/looks/interface/bg-manta.png'), nomad: require('../../assets/looks/interface/bg-nomad.png')},
  lattice: {manta: require('../../assets/looks/lattice/bg-manta.png'), nomad: require('../../assets/looks/lattice/bg-nomad.png')},
  ready: {manta: require('../../assets/looks/ready/bg-manta.png'), nomad: require('../../assets/looks/ready/bg-nomad.png')},
};
const PART = {
  seg: [require('../../assets/looks/interface/seg-off.png'), require('../../assets/looks/interface/seg-on.png')],
  ifToday: require('../../assets/looks/interface/today.png'),
  ifFrame: require('../../assets/looks/interface/frame.png'),
  hex: [require('../../assets/looks/lattice/hex-off.png'), require('../../assets/looks/lattice/hex-on.png')],
  latToday: require('../../assets/looks/lattice/today.png'),
  latFrame: require('../../assets/looks/lattice/frame.png'),
};
// Orbit's battery arc, one picture per 5 % (0, 5 ... 100), for the Manta's dial (m) and the Nomad's (n)
const ARC: Record<'m' | 'n', any[]> = {
  m: [
    require('../../assets/looks/orbit/arc-m-000.png'), require('../../assets/looks/orbit/arc-m-005.png'), require('../../assets/looks/orbit/arc-m-010.png'),
    require('../../assets/looks/orbit/arc-m-015.png'), require('../../assets/looks/orbit/arc-m-020.png'), require('../../assets/looks/orbit/arc-m-025.png'),
    require('../../assets/looks/orbit/arc-m-030.png'), require('../../assets/looks/orbit/arc-m-035.png'), require('../../assets/looks/orbit/arc-m-040.png'),
    require('../../assets/looks/orbit/arc-m-045.png'), require('../../assets/looks/orbit/arc-m-050.png'), require('../../assets/looks/orbit/arc-m-055.png'),
    require('../../assets/looks/orbit/arc-m-060.png'), require('../../assets/looks/orbit/arc-m-065.png'), require('../../assets/looks/orbit/arc-m-070.png'),
    require('../../assets/looks/orbit/arc-m-075.png'), require('../../assets/looks/orbit/arc-m-080.png'), require('../../assets/looks/orbit/arc-m-085.png'),
    require('../../assets/looks/orbit/arc-m-090.png'), require('../../assets/looks/orbit/arc-m-095.png'), require('../../assets/looks/orbit/arc-m-100.png'),
  ],
  n: [
    require('../../assets/looks/orbit/arc-n-000.png'), require('../../assets/looks/orbit/arc-n-005.png'), require('../../assets/looks/orbit/arc-n-010.png'),
    require('../../assets/looks/orbit/arc-n-015.png'), require('../../assets/looks/orbit/arc-n-020.png'), require('../../assets/looks/orbit/arc-n-025.png'),
    require('../../assets/looks/orbit/arc-n-030.png'), require('../../assets/looks/orbit/arc-n-035.png'), require('../../assets/looks/orbit/arc-n-040.png'),
    require('../../assets/looks/orbit/arc-n-045.png'), require('../../assets/looks/orbit/arc-n-050.png'), require('../../assets/looks/orbit/arc-n-055.png'),
    require('../../assets/looks/orbit/arc-n-060.png'), require('../../assets/looks/orbit/arc-n-065.png'), require('../../assets/looks/orbit/arc-n-070.png'),
    require('../../assets/looks/orbit/arc-n-075.png'), require('../../assets/looks/orbit/arc-n-080.png'), require('../../assets/looks/orbit/arc-n-085.png'),
    require('../../assets/looks/orbit/arc-n-090.png'), require('../../assets/looks/orbit/arc-n-095.png'), require('../../assets/looks/orbit/arc-n-100.png'),
  ],
};

const DAY3 = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const DAYF = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MON3 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const MONF = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const p2 = (n: number) => String(n).padStart(2, '0');

/** The live texts the spec names, for this moment. */
function textFor(k: string, now: Date, bat: {level: number} | null, hour24: boolean): string {
  const wk = isoWeek(now), d = now.getDate(), mo = now.getMonth(), y = now.getFullYear(), dow = now.getDay();
  const pct = bat && bat.level >= 0 ? `${bat.level}%` : '--%';
  switch (k) {
    case 'time': {
      const h = now.getHours();
      return hour24 ? `${p2(h)}:${p2(now.getMinutes())}` : `${h % 12 || 12}:${p2(now.getMinutes())}`;
    }
    case 'dayDateMonU': return `${DAY3[dow]} ${d} ${MON3[mo]}`;
    case 'wkU': return `WK ${wk}`;
    case 'monthYearU': return `${MONF[mo].toUpperCase()} ${y}`;
    case 'battPct': return pct;
    case 'weekdayU': return DAYF[dow].toUpperCase();
    case 'dateU': return `${d} ${MON3[mo]} ${y}`;
    case 'weekU': return `WEEK ${wk}`;
    case 'dotDateWkU': return `${DAY3[dow]} ${p2(d)}.${p2(mo + 1)}.${y} · WK ${wk}`;
    case 'dotDateU': return `${DAY3[dow]} ${p2(d)}.${p2(mo + 1)}.${y}`;
    case 'monShortYearU': return `${MON3[mo]} ${y}`;
    case 'weekNum': return String(wk);
    case 'dateWk': return `${DAYF[dow].slice(0, 3)} ${d} ${MONF[mo].slice(0, 3)} · Week ${wk}`;
    case 'weekday': return DAYF[dow];
    case 'dayMonth': return `${d} ${MONF[mo]}`;
    case 'readyDate': return `${DAY3[dow]} ${d} ${MON3[mo]} ${y}  WK ${wk}`;
    default: return '';
  }
}

/** This month, Monday first: [{d, row, col}], six rows at most. */
function monthCells(now: Date) {
  const y = now.getFullYear(), m = now.getMonth();
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  return Array.from({length: days}, (_, i) => ({d: i + 1, row: Math.floor((lead + i) / 7), col: (lead + i) % 7}));
}

const BLOCK: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'], '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'], '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'], '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'], '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'], '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ':': ['0', '0', '1', '0', '1', '0', '0'],
};

type Geo = {ox: number; oy: number; s: number};

/** A line of text whose baseline sits at (x, y) on the page, like the artwork's. Module level, so React
 *  updates these in place instead of remounting them on every repaint (fewer e-ink refreshes). */
function T({g, x, y, font, size, color, align = 'left', ls = 0, text, small, w = 600, onPress}: {
  g: Geo; x: number; y: number; font: string; size: number; color: string; align?: 'left' | 'center' | 'right'; ls?: number; text: string; small?: string; w?: number; onPress?: () => void;
}) {
  const fm = FONT_METRICS[font] ?? {asc: 1, desc: 0.25};
  const left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  const style = {
    position: 'absolute' as const, left: g.ox + left * g.s, top: g.oy + (y - fm.asc * size) * g.s, width: w * g.s,
    fontFamily: font, fontSize: size * g.s, lineHeight: (fm.asc + fm.desc) * size * g.s, letterSpacing: ls * g.s,
    color, textAlign: align, includeFontPadding: false,
  };
  return (
    <Text style={style} numberOfLines={1} onPress={onPress} suppressHighlighting>
      {text}
      {small ? <Text style={{fontSize: size * g.s * 0.32, letterSpacing: 1 * g.s}}>{small}</Text> : null}
    </Text>
  );
}

export function DrawnHome({look, nomad, items, hour24, recent, nonce, onBlock, onNewNote, onDay}: {
  look: DrawnLook;
  nomad: boolean;
  items: DockItem[];
  hour24: boolean;
  recent: boolean;
  nonce: number;
  onBlock: (b: string) => void;
  onNewNote: (d: Extract<DockItem, {kind: 'create'}>) => void;
  onDay?: (d: Date) => void;
}) {
  const [box, setBox] = useState({w: 0, h: 0});
  const {now, bat} = useNow(nonce);
  const S = SPEC[look];
  const D = nomad ? S.nomad : S.manta;
  const nRecent = recent ? (nomad ? 3 : 5) : 0;
  const thumbs = useRecentThumbs(nRecent, nonce);
  const s = box.w ? Math.min(box.w / 600, box.h / 800) : 0;
  const ox = (box.w - 600 * s) / 2, oy = (box.h - 800 * s) / 2;
  const at = (x: number, y: number, w: number, h: number) => ({position: 'absolute' as const, left: ox + x * s, top: oy + y * s, width: w * s, height: h * s});
  const g = {ox, oy, s};
  // null while the battery is unknown: no arc, segments or bars are drawn then, and the text says --%
  const level = bat && bat.level >= 0 ? bat.level : null;
  const ampm = hour24 ? '' : now.getHours() < 12 ? ' AM' : ' PM';

  const ctrlPress: Record<string, () => void> = {
    gear: () => setRoute('config'),
    refresh: () => DeviceEventEmitter.emit('dashboard_refresh_all'),
    fold: () => leavePlugin(),
  };

  // ---- calendar (Manta) ----
  const calendar = () => {
    const C = D.cal;
    if (!C) return null;
    const cw = C.w / 7, rh = (C.h - C.headH) / 6, m = Math.min(cw, rh);
    const out: React.ReactNode[] = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((l, i) => (
      <T g={g} key={'h' + i} x={C.x + cw * i + cw / 2} y={C.y + C.headH - 6} w={cw} font={C.headFont} size={C.headSize} color={C.dim} align="center" text={l} />
    ));
    for (const {d, row, col} of monthCells(now)) {
      const cx = C.x + cw * col + cw / 2, cy = C.y + C.headH + rh * row + rh / 2;
      const today = d === now.getDate();
      if (today && C.today === 'ring') {
        out.push(<View key="tr" style={[at(cx - m * 0.47, cy - m * 0.47, m * 0.94, m * 0.94), {borderRadius: m * s, borderWidth: 1.3 * s, borderColor: C.col}]} />);
        out.push(<View key="td" style={[at(cx - 1.6, cy - m * 0.47 - 5.6, 3.2, 3.2), {borderRadius: 2 * s, backgroundColor: C.col}]} />);
      }
      if (today && C.today === 'chamfer') out.push(<Image key="tc" source={PART.ifToday} style={at(cx - 11, cy - 10.5, 22, 21)} resizeMode="stretch" fadeDuration={0} />);
      if (today && C.today === 'hex') out.push(<Image key="tx" source={PART.latToday} style={at(cx - 14, cy - 14, 28, 28)} resizeMode="stretch" fadeDuration={0} />);
      out.push(
        <T g={g} key={'d' + d} x={cx} y={cy + C.dy} w={cw} font={C.dayFont} size={C.daySize} align="center" text={String(d)}
          color={today && C.todayCol ? C.todayCol : col >= 5 ? C.weekend ?? C.col : C.col}
          onPress={onDay ? () => onDay(new Date(now.getFullYear(), now.getMonth(), d)) : undefined} />,
      );
    }
    return out;
  };

  // ---- Ready's calendar: text columns, today in reverse ----
  const readyCalendar = () => {
    const C = D.readyCal;
    if (!C) return null;
    const P = 'PressStart2P-Regular';
    const out: React.ReactNode[] = [<T g={g} key="mh" x={C.head.x} y={C.head.y} font={P} size={12} color={S.ink} align="center" text={textFor('monthYearU', now, bat, hour24)} />];
    for (const {d, row, col} of monthCells(now)) {
      const x = C.x + col * C.colW, y = C.y + row * C.rowH, today = d === now.getDate();
      if (today) out.push(<View key="rv" style={[at(x - 3, y - 14, 30, 18), {backgroundColor: S.ink}]} />);
      out.push(<T g={g} key={'d' + d} x={x} y={y} w={30} font={P} size={12} color={today ? S.screen : S.ink} text={String(d).padStart(2, ' ')}
        onPress={onDay ? () => onDay(new Date(now.getFullYear(), now.getMonth(), d)) : undefined} />);
    }
    return out;
  };

  // ---- battery ----
  const battery = () => {
    const B = D.battery;
    if (level === null) return null;
    if (B.type === 'arc') {
      const r = B.r + 6;
      return <Image source={ARC[B.set as 'm' | 'n'][Math.round(level / 5)]} style={at(B.cx - r, B.cy - r, 2 * r, 2 * r)} resizeMode="stretch" fadeDuration={0} />;
    }
    if (B.type === 'segments')
      return Array.from({length: 10}, (_, k) => <Image key={k} source={PART.seg[k < Math.round(level / 10) ? 1 : 0]} style={at(B.x + k * 17 - 0.5, B.y - 0.5, 14, 17)} resizeMode="stretch" fadeDuration={0} />);
    if (B.type === 'hexes')
      return Array.from({length: 5}, (_, k) => <Image key={k} source={PART.hex[k < Math.round(level / 20) ? 1 : 0]} style={at(B.x + k * 17 - 8, B.y - 8, 16, 16)} resizeMode="stretch" fadeDuration={0} />);
    return Array.from({length: 10}, (_, k) => (k < Math.round(level / 10) ? <View key={k} style={[at(B.x + k * B.step, B.y, B.w, B.h), {backgroundColor: S.ink}]} /> : null));
  };

  // ---- Ready's clock in block digits ----
  const blockTime = () => {
    const B = D.blockTime;
    if (!B) return null;
    const out: React.ReactNode[] = [];
    let x = B.x;
    for (const ch of textFor('time', now, bat, hour24)) {
      const rows = BLOCK[ch];
      if (!rows) continue;
      rows.forEach((row, j) => [...row].forEach((b, i) => b === '1' && out.push(<View key={`${x}-${i}-${j}`} style={[at(x + i * B.cell, B.y + j * B.cell, B.cell + 0.3, B.cell + 0.3), {backgroundColor: S.ink}]} />)));
      x += (rows[0].length + 1) * B.cell;
    }
    if (ampm) out.push(<T g={g} key="ap" x={x} y={B.y + 7 * B.cell} font="PressStart2P-Regular" size={B.cell * 1.6} color={S.ink} text={ampm.trim()} />);
    return out;
  };

  // ---- the ten buttons ----
  const buttons = () => {
    const ready = look === 'ready';
    const B = S.buttons;
    const pos: number[][] = ready ? B[nomad ? 'nomad' : 'manta'].pos : B.pos;
    const k = ready ? B[nomad ? 'nomad' : 'manta'].s : 1;
    return items.slice(0, 10).map((d, i) => {
      const [cx, cy] = pos[i];
      const own = d.icon?.startsWith('/');
      const src = own ? {uri: 'file://' + d.icon} : lookIcon(look, d.icon);
      const isz = B.icon * k, icy = cy + B.iconDy * k;
      const L = B.label;
      const ly = ready ? cy + (B.box * k) / 2 + 12 + 6 * k : cy + L.dy;
      const name = d.label || (d.kind === 'none' ? 'Set up' : '');
      return (
        <React.Fragment key={i}>
          {src ? (
            <Image source={src} style={at(cx - isz / 2, icy - isz / 2, isz, isz)} resizeMode="contain" fadeDuration={0} />
          ) : (
            <T g={g} x={cx} y={icy + B.empty.size * 0.35} w={isz * 2} font={ready ? 'PressStart2P-Regular' : 'IBMPlexMono-Regular'} size={B.empty.size * k} color={B.empty.color} align="center" text={d.kind === 'none' ? '+' : d.glyph} />
          )}
          <T g={g} x={cx} y={ly} w={118} font={L.font} size={ready ? Math.max(9, L.size * k) : L.size} color={L.color} align="center" ls={L.ls ?? 0} text={L.upper ? name.toUpperCase() : name} />
          <TouchableOpacity activeOpacity={0.6} onPress={() => pressDock(d, onBlock, onNewNote)} style={at(cx - 54, cy - 54, 108, ly - cy + 66)} />
        </React.Fragment>
      );
    });
  };

  // ---- recent pages ----
  const recentPages = () => {
    if (!nRecent) return null;
    const R = S.recent;
    const list = thumbs ?? [];
    if (R.frame === 'list') {
      // Ready: a disk directory listing, one row per recent page
      const P = 'PressStart2P-Regular', fg = S.ink;
      const rows: React.ReactNode[] = [
        <T g={g} key="ld" x={R.x} y={R.y} font={P} size={12} color={fg} text={'LOAD"$",8'} />,
        <View key="bar" style={[at(68, R.y + 14, 216, 15), {backgroundColor: fg}]} />,
        <T g={g} key="z" x={R.x} y={R.y + 27} font={P} size={12} color={fg} text="0" />,
        <T g={g} key="zt" x={70} y={R.y + 27} font={P} size={12} color={S.screen} text={'"RECENT PAGES"'} />,
      ];
      list.forEach((t, i) => {
        const nm = noteTitle(t.path).toUpperCase().slice(0, 15);
        const short = ago(t.mtime).replace('just now', 'NOW').replace(/ min ago/, 'M').replace(/ h ago/, 'H').replace('yesterday', '1D').replace(/ days ago/, 'D').toUpperCase();
        rows.push(<T g={g} key={'r' + i} x={R.x} y={R.y + 52 + i * R.rowH} font={P} size={12} color={fg} text={`${i + 1}  "${nm}"`.padEnd(24, ' ') + short} onPress={() => openFile(t.path, 0)} />);
      });
      const yb = R.y + 52 + Math.max(list.length, 1) * R.rowH + 8;
      rows.push(<T g={g} key="bf" x={R.x} y={yb} font={P} size={12} color={fg} text={`${level ?? '--'}% BATTERY FREE.`} />);
      rows.push(<T g={g} key="rd" x={R.x} y={yb + 22} font={P} size={12} color={fg} text="READY." />);
      rows.push(<View key="cur" style={[at(R.x, yb + 30, 12, 13), {backgroundColor: fg}]} />);
      return rows;
    }
    const H = R.header;
    const out: React.ReactNode[] = [<T g={g} key="hd" x={H.x} y={H.y} font={H.font} size={H.size} ls={H.ls} color={H.color} text={H.text} />];
    if (H.line) out.push(<View key="hl" style={[at(H.line.x1, H.line.y, H.line.x2 - H.line.x1, H.line.w), {backgroundColor: H.line.color}]} />);
    if (H.bullet) out.push(<Image key="hb" source={PART.hex[1]} style={at(H.bullet.x - 7, H.bullet.y - 7, 14, 14)} resizeMode="stretch" fadeDuration={0} />);
    const slots = nRecent === 5
      ? Array.from({length: 5}, (_, i) => ({x: 22 + i * 114, y: R.y, w: 96, h: R.h5}))
      : Array.from({length: 3}, (_, i) => { const h = R.h5 + 22, w = Math.round(h * 0.75); return {x: 100 + i * 200 - w / 2, y: R.y, w, h}; });
    slots.forEach((sl, i) => {
      const t = list[i];
      if (!t) return;
      const inset = R.frame === 'brackets' ? 4 : 3;
      out.push(
        <TouchableOpacity key={'t' + i} activeOpacity={0.6} onPress={() => openFile(t.path, 0)} style={at(sl.x, sl.y, sl.w, sl.h + 36)}>
          {R.frame === 'chamfer' && <Image source={PART.ifFrame} style={{position: 'absolute', left: 0, top: 0, width: sl.w * s, height: sl.h * s}} resizeMode="stretch" fadeDuration={0} />}
          {R.frame === 'cut' && <Image source={PART.latFrame} style={{position: 'absolute', left: 0, top: 0, width: sl.w * s, height: sl.h * s}} resizeMode="stretch" fadeDuration={0} />}
          <View style={{position: 'absolute', left: inset * s, top: inset * s, width: (sl.w - 2 * inset) * s, height: (sl.h - 2 * inset) * s, overflow: 'hidden', alignItems: 'center', justifyContent: 'center'}}>
            <ThumbFace t={t} size={20 * s} />
          </View>
        </TouchableOpacity>,
      );
      if (R.frame === 'brackets') {
        const L = 10, ink = S.ink, w = 1.2;
        [[sl.x, sl.y, 1, 1], [sl.x + sl.w, sl.y, -1, 1], [sl.x, sl.y + sl.h, 1, -1], [sl.x + sl.w, sl.y + sl.h, -1, -1]].forEach(([px, py, sx, sy], k) => {
          out.push(<View key={`bh${i}${k}`} style={[at(sx > 0 ? px : px - L, sy > 0 ? py : py - w, L, w), {backgroundColor: ink}]} />);
          out.push(<View key={`bv${i}${k}`} style={[at(sx > 0 ? px : px - w, sy > 0 ? py : py - L, w, L), {backgroundColor: ink}]} />);
        });
      }
      const tt = noteTitle(t.path), sub = ago(t.mtime);
      out.push(<T g={g} key={'tt' + i} x={sl.x} y={sl.y + sl.h + R.title.dy} w={sl.w + 14} font={R.title.font} size={R.title.size} color={R.title.color} text={tt} />);
      out.push(<T g={g} key={'ts' + i} x={sl.x} y={sl.y + sl.h + R.sub.dy} w={sl.w + 14} font={R.sub.font} size={R.sub.size} color={R.sub.color} ls={R.sub.ls ?? 0} text={R.sub.upper ? sub.toUpperCase() : sub} />);
    });
    return out;
  };

  return (
    <View style={{flex: 1, backgroundColor: S.bg}} onLayout={e => setBox({w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height})}>
      {s > 0 && (
        <>
          <Image source={BG[look][nomad ? 'nomad' : 'manta']} style={at(0, 0, 600, 800)} resizeMode="stretch" fadeDuration={0} />
          {D.texts.map((t: any) => (
            <T g={g} key={t.k} x={t.x} y={t.y} font={t.font} size={t.size} color={t.color} align={t.align} ls={t.ls} text={textFor(t.k, now, bat, hour24)} small={t.k === 'time' ? ampm : undefined} />
          ))}
          {!nomad && calendar()}
          {!nomad && readyCalendar()}
          {blockTime()}
          {battery()}
          {buttons()}
          {recentPages()}
          {S.ctrls.map(([k, x, y]: [string, number, number]) => (
            <TouchableOpacity key={k} onPress={ctrlPress[k]} hitSlop={{top: 8, bottom: 8, left: 8, right: 8}} style={at(x - 16, y - 16, 32, 32)} />
          ))}
        </>
      )}
    </View>
  );
}
