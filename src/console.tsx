/**
 * SuperHub-v3's home screen: a retro handheld console drawn on the plain page.
 * A pixel-art screen shows the clock, date, week and battery; nine console
 * buttons (D-pad up/left/right/down, two pill buttons, B, A and the speaker
 * grille) are the home buttons, each assignable in settings. The cog (top left)
 * opens SuperHub's settings and the close button (top right) closes it. Empty margins on
 * all four sides leave the Supernote's own bars clear.
 *
 * Laid out on a 960 x 1280 design (half the Manta's pixels) and scaled to fit.
 */
import React, {useState} from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';

import {DockItem} from './config';
import {CONTROLS, DAYS, isoWeek, MONTHS, pressDock, timeParts, useNow} from './home';
import {HeaderIcon} from './headericon';
import {SLOT_NAMES} from './looks';

const SCENE = require('../assets/looks/gamer/scene.png');
const INK = '#1c1c1c';
const FRAME = '#6a6a6a';

export {SLOT_NAMES};

function batteryBars(level: number): string {
  const n = Math.max(0, Math.min(4, Math.round(level / 25)));
  return '▮'.repeat(n) + '▯'.repeat(4 - n);
}

export function ConsoleHome({items, labels, hour24, nonce, onBlock, onNewNote}: {
  items: DockItem[];
  labels: boolean;
  hour24: boolean;
  nonce: number;
  onBlock: (b: string) => void;
  onNewNote: (d: Extract<DockItem, {kind: 'create'}>) => void;
}) {
  const [box, setBox] = useState({w: 0, h: 0});
  const {now, level} = useNow(nonce);
  const s = box.w ? Math.min(box.w / 960, box.h / 1280) : 0;
  const ox = (box.w - 960 * s) / 2;
  const oy = (box.h - 1280 * s) / 2;
  const at = (x: number, y: number, w: number, h: number) => ({position: 'absolute' as const, left: ox + x * s, top: oy + y * s, width: w * s, height: h * s});

  const {time, ampm} = timeParts(now, hour24);
  const up3 = (x: string) => x.slice(0, 3).toUpperCase();
  const date = `${up3(DAYS[now.getDay()])} ${now.getDate()} ${up3(MONTHS[now.getMonth()])} · WK ${isoWeek(now)}`;
  const battery = level !== null ? ` · ${batteryBars(level)} ${level}%` : '';

  const press = (i: number) => items[i] && pressDock(items[i], onBlock, onNewNote);
  const name = (i: number) => (items[i]?.label || (items[i]?.kind === 'none' ? '—' : ''));
  // a plain function (not a component made inside render), so the names update in place each minute
  const label = (i: number, x: number, y: number, align: 'left' | 'center' | 'right' = 'center', w = 200) =>
    labels ? (
      <Text
        key={'l' + i}
        numberOfLines={1}
        style={[at(align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, y, w, 26), {fontSize: 17 * s, fontWeight: '600', color: INK, textAlign: align}]}>
        {name(i)}
      </Text>
    ) : null;

  // D-pad: 168 square, arms 56
  const DX = 149, DY = 812, A = 56;
  const arm = (i: number, x: number, y: number, glyph: string) => (
    <TouchableOpacity key={i} activeOpacity={0.6} onPress={() => press(i)} style={[at(DX + x, DY + y, A, A), {backgroundColor: INK, alignItems: 'center', justifyContent: 'center'}]}>
      <Text style={{color: '#8a8a8a', fontSize: 18 * s}}>{glyph}</Text>
    </TouchableOpacity>
  );
  const round = (i: number, x: number, y: number, letter: string) => (
    <TouchableOpacity key={i} activeOpacity={0.6} onPress={() => press(i)} style={[at(x, y, 108, 108), {borderRadius: 54 * s, backgroundColor: '#2a2a2a', alignItems: 'center', justifyContent: 'center'}]}>
      <Text style={{color: '#ffffff', fontSize: 26 * s, fontWeight: '700'}}>{letter}</Text>
    </TouchableOpacity>
  );
  const pill = (i: number, x: number, y: number) => (
    <TouchableOpacity key={i} activeOpacity={0.6} onPress={() => press(i)} hitSlop={{top: 20, bottom: 20, left: 10, right: 10}} style={[at(x, y, 100, 28), {borderRadius: 14 * s, backgroundColor: '#8a8a8a', borderWidth: 2 * s, borderColor: '#333333', transform: [{rotate: '-24deg'}]}]} />
  );

  return (
    <View
      style={{flex: 1, backgroundColor: '#ffffff'}}
      onLayout={e => {
        const {width: w, height: h} = e.nativeEvent.layout;
        if (w !== box.w || h !== box.h) setBox({w, h});
      }}>
      {s > 0 && (
        <>
          {/* screen frame: rounded, big curve bottom right */}
          <View style={[at(149, 120, 662, 560), {backgroundColor: FRAME, borderRadius: 36 * s, borderBottomRightRadius: 120 * s}]} />
          {/* power light (decoration) */}
          <View style={[at(183, 382, 16, 16), {borderRadius: 8 * s, backgroundColor: INK}]} />
          {/* the cog (SuperHub settings) and close, like the other SuperHubs, above the screen */}
          <View style={[at(149, 62, 48, 48), {alignItems: 'center', justifyContent: 'center'}]}>
            <HeaderIcon glyph="gear" size={(48 * s) / 52} onPress={CONTROLS.gear} />
          </View>
          <View style={[at(763, 62, 48, 48), {alignItems: 'center', justifyContent: 'center'}]}>
            <HeaderIcon glyph="fold" size={(48 * s) / 52} onPress={CONTROLS.fold} />
          </View>
          {/* the game screen with the clock in its sky */}
          <View style={[at(233, 166, 494, 456), {borderRadius: 14 * s, overflow: 'hidden', backgroundColor: '#eeeeee'}]}>
            <Image source={SCENE} style={{width: '100%', height: '100%'}} resizeMode="stretch" fadeDuration={0} />
            <View style={{position: 'absolute', left: 0, right: 0, top: 30 * s, alignItems: 'center'}}>
              <Text style={{fontFamily: 'monospace', fontWeight: '700', fontSize: 92 * s, lineHeight: 96 * s, color: '#181818', letterSpacing: 2 * s}}>
                {time}
                {ampm ? <Text style={{fontSize: 30 * s}}> {ampm.toUpperCase()}</Text> : null}
              </Text>
              <Text style={{fontFamily: 'monospace', fontWeight: '700', fontSize: 19 * s, color: '#181818', marginTop: 6 * s}}>
                {date}
                {battery}
              </Text>
            </View>
          </View>
          {/* the name plate */}
          <Text style={[at(149, 690, 260, 40), {fontSize: 22 * s, fontWeight: '600', color: '#444444', letterSpacing: 6 * s}]}>SUPERHUBONE</Text>

          {/* D-pad */}
          <View style={[at(DX + A, DY + A, A, A), {backgroundColor: INK}]} />
          {arm(0, A, 0, '▲')}
          {arm(1, 0, A, '◀')}
          {arm(2, 2 * A, A, '▶')}
          {arm(3, A, 2 * A, '▼')}
          {label(0, DX + 84, DY - 32)}
          {label(1, DX - 10, DY + 72, 'right', 140)}
          {label(2, DX + 178, DY + 72, 'left', 140)}
          {label(3, DX + 84, DY + 174)}

          {/* pills */}
          {pill(4, 350, 1041)}
          {pill(5, 480, 1041)}
          {label(4, 400, 1086, 'center', 130)}
          {label(5, 530, 1086, 'center', 130)}

          {/* B and A */}
          {round(6, 563, 876, 'B')}
          {round(7, 703, 806, 'A')}
          {label(6, 617, 990, 'center', 150)}
          {label(7, 757, 920, 'center', 150)}

          {/* speaker grille */}
          <TouchableOpacity activeOpacity={0.6} onPress={() => press(8)} style={[at(620, 1004, 250, 150), {flexDirection: 'row', alignItems: 'center', justifyContent: 'center', transform: [{rotate: '-24deg'}]}]}>
            {Array.from({length: 6}).map((_, k) => (
              <View key={k} style={{width: 14 * s, height: 120 * s, borderRadius: 7 * s, backgroundColor: '#555555', marginHorizontal: 8 * s}} />
            ))}
          </TouchableOpacity>
          {label(8, 760, 1170, 'center', 180)}
        </>
      )}
    </View>
  );
}
