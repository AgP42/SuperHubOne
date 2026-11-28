/**
 * SuperHubOne's seven looks: their names, what they are like, their preview pictures for the settings
 * gallery, and which tablet layout to use.
 */
import {Dimensions} from 'react-native';
import type {LookId, ScreenChoice} from '../config';

export interface LookInfo {
  id: LookId;
  name: string;
  family: string;
  blurb: string;
}

export const LOOKS: LookInfo[] = [
  {id: 'pencil', name: 'Pencil sketch', family: 'Classic', blurb: 'Hand-drawn pencil icons and a sketched frame around the clock.'},
  {id: 'minimal', name: 'Minimal', family: 'Classic', blurb: 'Clean line icons on soft tiles, with this month’s calendar beside the clock.'},
  {id: 'gamer', name: 'Gamer', family: 'Classic', blurb: 'A retro handheld console. Its nine buttons are yours to point at anything.'},
  {id: 'orbit', name: 'Orbit', family: 'Futuristic', blurb: 'Hairline rings like an instrument dial. The battery is the arc around the clock.'},
  {id: 'interface', name: 'Interface', family: 'Futuristic', blurb: 'Cut-corner panels on a faint dot grid, like a cockpit display.'},
  {id: 'lattice', name: 'Lattice', family: 'Futuristic', blurb: 'An outlined honeycomb: black lines on white, no filled blocks.'},
  {id: 'ready', name: 'Ready', family: 'Retro', blurb: 'An 8-bit home computer at the READY prompt, with pixel icons.'},
];

export const lookInfo = (id: LookId) => LOOKS.find(l => l.id === id) ?? LOOKS[1];

export const PREVIEWS: Record<LookId, {manta: any; nomad: any}> = {
  pencil: {manta: require('../../assets/previews/pencil-manta.png'), nomad: require('../../assets/previews/pencil-nomad.png')},
  minimal: {manta: require('../../assets/previews/minimal-manta.png'), nomad: require('../../assets/previews/minimal-nomad.png')},
  gamer: {manta: require('../../assets/previews/gamer-manta.png'), nomad: require('../../assets/previews/gamer-nomad.png')},
  orbit: {manta: require('../../assets/previews/orbit-manta.png'), nomad: require('../../assets/previews/orbit-nomad.png')},
  interface: {manta: require('../../assets/previews/interface-manta.png'), nomad: require('../../assets/previews/interface-nomad.png')},
  lattice: {manta: require('../../assets/previews/lattice-manta.png'), nomad: require('../../assets/previews/lattice-nomad.png')},
  ready: {manta: require('../../assets/previews/ready-manta.png'), nomad: require('../../assets/previews/ready-nomad.png')},
};

/** The tablet this is, from the screen size: the Nomad is about 702 device units wide, the Manta 960. */
export function detectedNomad(): boolean {
  const {width, height} = Dimensions.get('screen');
  return Math.min(width, height) < 850;
}

/** Whether to lay the home screen out for the Nomad: the setting, or the screen size when it is Automatic. */
export function nomadLayout(choice?: ScreenChoice): boolean {
  if (choice === 'nomad') return true;
  if (choice === 'manta') return false;
  return detectedNomad();
}
