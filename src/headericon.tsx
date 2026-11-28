/**
 * The round, icon-only header buttons (settings, refresh, close, back): outlined in Pencil sketch,
 * a soft grey disc in the other looks. Used by the classic home screen and Gamer's console.
 */
import React from 'react';
import {Image, TouchableOpacity} from 'react-native';

/** A round, icon-only header button: all the same size so the top row is uniform. */
const HEADER_ICONS = {
  pencil: {
    gear: require('../assets/looks/pencil/gear.png'),
    refresh: require('../assets/looks/pencil/refresh.png'),
    fold: require('../assets/looks/pencil/fold.png'),
    back: require('../assets/looks/pencil/back.png'),
  },
  minimal: {
    gear: require('../assets/looks/minimal/gear.png'),
    refresh: require('../assets/looks/minimal/refresh.png'),
    fold: require('../assets/looks/minimal/fold.png'),
    back: require('../assets/looks/minimal/back.png'),
  },
};
export type HeaderGlyph = 'gear' | 'refresh' | 'fold' | 'back';

/** A round, icon-only header button: outlined in Pencil sketch, a soft grey disc elsewhere. */
export function HeaderIcon({glyph, onPress, gap, pencil, size = 1}: {glyph: HeaderGlyph; onPress: () => void; gap?: boolean; pencil?: boolean; size?: number}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
      style={
        pencil
          ? {width: 54 * size, height: 54 * size, borderRadius: 27 * size, borderWidth: 2, borderColor: '#000000', alignItems: 'center', justifyContent: 'center', marginLeft: gap ? 14 : 0, backgroundColor: '#ffffff'}
          : {width: 52 * size, height: 52 * size, borderRadius: 26 * size, alignItems: 'center', justifyContent: 'center', marginLeft: gap ? 12 : 0, backgroundColor: '#ececec'}
      }>
      <Image source={HEADER_ICONS[pencil ? 'pencil' : 'minimal'][glyph]} style={pencil ? {width: 30 * size, height: 30 * size} : {width: 26 * size, height: 26 * size}} resizeMode="contain" fadeDuration={0} />
    </TouchableOpacity>
  );
}

