// SuperHubOne: where everything sits on the four drawn looks (Orbit, Interface, Lattice, Ready).
// One source of truth for two things: gen.js draws the fixed artwork from it, and the plugin
// (src/looks/spec.json, written by build.sh) places the live parts (time, calendar, battery, icons,
// names, recent pages) at the same spots. Units are those of the approved mockups: a 600 x 800 page,
// scaled to the screen (Manta 960 x 1280 device units, Nomad 702 x 936). y values of texts are baselines.
const FONT = {
  monoM: 'IBMPlexMono-Medium', monoR: 'IBMPlexMono-Regular', chakL: 'ChakraPetch-Light', chakM: 'ChakraPetch-Medium',
  ox: 'Oxanium-SemiBold', rajM: 'Rajdhani-Medium', rajS: 'Rajdhani-SemiBold', press: 'PressStart2P-Regular',
};
const ten = f => Array.from({length: 10}, (_, i) => f(i));
// the same button positions on both tablets, the names `labelDy` below each button's centre
const same = (pos, labelDy) => ({manta: {pos, s: 1, labelDy}, nomad: {pos, s: 1, labelDy}});
// recent pages: five across on the Manta, three larger ones on the Nomad
const slots = (y, h5) => ({
  manta: Array.from({length: 5}, (_, i) => ({x: 22 + i * 114, y, w: 96, h: h5})),
  nomad: Array.from({length: 3}, (_, i) => { const h = h5 + 22, w = Math.round(h * 0.75); return {x: 100 + i * 200 - w / 2, y, w, h}; }),
});

const SPEC = {
  orbit: {
    name: 'Orbit', bg: '#f6f6f6', ink: '#1b1c1e',
    ctrls: [['gear', 28, 28], ['refresh', 534, 28], ['fold', 568, 28]],
    buttons: {
      ...same(ten(i => [60 + (i % 5) * 120, 340 + ((i / 5) | 0) * 140]), 60),
      icon: 34, iconDy: 0, empty: {font: FONT.monoR, size: 30, color: '#9a9a9a'},
      label: { font: FONT.monoM, size: 12, color: '#1b1c1e', ls: 1.5, upper: true},
    },
    recent: {
      header: {text: 'RECENT', x: 22, y: 606, font: FONT.monoM, size: 11, ls: 3, color: '#1b1c1e', line: {x1: 82, x2: 578, y: 602, w: 0.6, color: '#1b1c1e'}},
      slots: slots(620, 118), frame: 'brackets',
      title: {font: FONT.chakM, size: 13, dy: 18, color: '#1b1c1e'},
      sub: {font: FONT.monoR, size: 10, dy: 33, color: '#555555', upper: true, ls: 1},
    },
    manta: {
      dial: {cx: 140, cy: 160, r: 76},
      texts: [
        {k: 'time', x: 140, y: 174, font: FONT.chakL, size: 44, color: '#1b1c1e', align: 'center'},
        {k: 'dayDateMonU', x: 140, y: 198, font: FONT.monoM, size: 11, color: '#444444', align: 'center', ls: 2},
        {k: 'wkU', x: 140, y: 126, font: FONT.monoM, size: 11, color: '#444444', align: 'center', ls: 2},
        {k: 'monthYearU', x: 290, y: 76, font: FONT.chakM, size: 19, color: '#1b1c1e', ls: 3},
      ],
      cal: {x: 290, y: 92, w: 285, h: 168, headH: 26, headFont: FONT.monoM, headSize: 11, dayFont: FONT.chakM, daySize: 15, col: '#1b1c1e', dim: '#666666', weekend: '#666666', dy: 5, today: 'ring'},
      battery: {type: 'arc', set: 'm', cx: 140, cy: 160, r: 94},
    },
    nomad: {
      dial: {cx: 150, cy: 165, r: 92},
      texts: [
        {k: 'time', x: 150, y: 183, font: FONT.chakL, size: 58, color: '#1b1c1e', align: 'center'},
        {k: 'battPct', x: 150, y: 211, font: FONT.monoM, size: 12, color: '#444444', align: 'center', ls: 2},
        {k: 'weekdayU', x: 300, y: 118, font: FONT.monoM, size: 14, color: '#444444', ls: 4},
        {k: 'dateU', x: 300, y: 160, font: FONT.chakM, size: 38, color: '#1b1c1e'},
        {k: 'weekU', x: 300, y: 208, font: FONT.monoM, size: 14, color: '#1b1c1e', ls: 3},
      ],
      battery: {type: 'arc', set: 'n', cx: 150, cy: 165, r: 110},
    },
  },

  interface: {
    name: 'Interface', bg: '#f2f3f3', ink: '#18191b',
    ctrls: [['gear', 28, 28], ['refresh', 534, 28], ['fold', 568, 28]],
    buttons: {
      ...same(ten(i => [60 + (i % 5) * 120, 345 + ((i / 5) | 0) * 150]), 64),
      icon: 40, iconDy: 3, empty: {font: FONT.monoR, size: 30, color: '#9a9a9a'},
      label: { font: FONT.ox, size: 12, color: '#18191b', ls: 2, upper: true},
    },
    recent: {
      header: {text: 'RECENT >>', x: 22, y: 618, font: FONT.ox, size: 12, ls: 3, color: '#18191b', line: {x1: 110, x2: 578, y: 614, w: 0.6, color: '#8c8f93'}},
      slots: slots(632, 112), frame: 'chamfer',
      title: {font: FONT.ox, size: 13, dy: 18, color: '#18191b'},
      sub: {font: FONT.monoR, size: 10, dy: 33, color: '#555555', upper: true, ls: 1},
    },
    manta: {
      texts: [
        {k: 'time', x: 46, y: 150, font: FONT.ox, size: 76, color: '#18191b'},
        {k: 'dotDateWkU', x: 50, y: 184, font: FONT.monoM, size: 13, color: '#18191b', ls: 1.5},
        {k: 'battPct', x: 230, y: 219, font: FONT.monoM, size: 13, color: '#18191b'},
        {k: 'monShortYearU', x: 346, y: 88, font: FONT.ox, size: 13, color: '#18191b', ls: 3},
      ],
      cal: {x: 344, y: 92, w: 220, h: 150, headH: 22, headFont: FONT.monoM, headSize: 10, dayFont: FONT.monoM, daySize: 12, col: '#18191b', dim: '#666666', weekend: '#18191b', dy: 4, today: 'chamfer', todayCol: '#f7f8f8'},
      battery: {type: 'segments', x: 50, y: 206},
    },
    nomad: {
      texts: [
        {k: 'time', x: 46, y: 176, font: FONT.ox, size: 100, color: '#18191b'},
        {k: 'dotDateU', x: 52, y: 222, font: FONT.monoM, size: 15, color: '#18191b', ls: 2},
        {k: 'weekNum', x: 400, y: 146, font: FONT.ox, size: 44, color: '#18191b'},
        {k: 'battPct', x: 400, y: 230, font: FONT.monoM, size: 13, color: '#18191b'},
      ],
      battery: {type: 'segments', x: 400, y: 192},
    },
  },

  lattice: {
    name: 'Lattice', bg: '#ffffff', ink: '#000000',
    ctrls: [['gear', 28, 28], ['refresh', 534, 28], ['fold', 568, 28]],
    buttons: {
      ...same(ten(i => [(i < 5 ? 57 : 111) + (i % 5) * 108, 328 + ((i / 5) | 0) * 95]), 29),
      icon: 36, iconDy: -10, empty: {font: FONT.monoR, size: 30, color: '#9a9a9a'},
      label: { font: FONT.rajS, size: 13, color: '#000000', ls: 1.5, upper: true},
    },
    recent: {
      header: {text: 'RECENT', x: 42, y: 540, font: FONT.rajS, size: 14, ls: 4, color: '#000000', bullet: {x: 29, y: 535, r: 6}},
      slots: slots(556, 150), frame: 'cut',
      title: {font: FONT.rajS, size: 14, dy: 19, color: '#000000'},
      sub: {font: FONT.rajM, size: 12, dy: 34, color: '#555555'},
    },
    manta: {
      texts: [
        {k: 'time', x: 62, y: 160, font: FONT.rajS, size: 92, color: '#000000'},
        {k: 'dateWk', x: 66, y: 196, font: FONT.rajM, size: 18, color: '#000000'},
      ],
      cal: {x: 330, y: 74, w: 200, h: 146, headH: 20, headFont: FONT.rajS, headSize: 11, dayFont: FONT.rajS, daySize: 14, col: '#000000', dim: '#000000', weekend: '#000000', dy: 5, today: 'hex'},
      battery: {type: 'hexes', x: 72, y: 212},
    },
    nomad: {
      texts: [
        {k: 'time', x: 62, y: 186, font: FONT.rajS, size: 112, color: '#000000'},
        {k: 'weekday', x: 336, y: 116, font: FONT.rajM, size: 22, color: '#000000'},
        {k: 'dayMonth', x: 336, y: 150, font: FONT.rajS, size: 32, color: '#000000'},
        {k: 'weekU', x: 336, y: 184, font: FONT.rajS, size: 14, color: '#000000', ls: 3},
      ],
      battery: {type: 'hexes', x: 445, y: 179},
    },
  },

  ready: {
    name: 'Ready', bg: '#7a7a7a', ink: '#222222', screen: '#ececec', mid: '#6b6b6b',
    ctrls: [['gear', 46, 66], ['refresh', 518, 66], ['fold', 552, 66]],
    buttons: {
      manta: {pos: ten(i => [78 + (i % 5) * 111, 370 + ((i / 5) | 0) * 92]), s: 0.78, labelDy: (72 * 0.78) / 2 + 12 + 6 * 0.78},
      nomad: {pos: ten(i => [78 + (i % 5) * 111, 316 + ((i / 5) | 0) * 122]), s: 1, labelDy: 72 / 2 + 12 + 6},
      box: 72, icon: 48, iconDy: -6, empty: {font: FONT.press, size: 26, color: '#6b6b6b'},
      label: {font: FONT.press, size: 9, color: '#222222', upper: true},
    },
    recent: {x: 44, y: 546, rowH: 22, frame: 'list'},
    manta: {
      texts: [
        {k: 'readyDate', x: 300, y: 94, font: FONT.press, size: 12, color: '#222222', align: 'center'},
        {k: 'battPct', x: 236, y: 234, font: FONT.press, size: 12, color: '#222222'},
      ],
      blockTime: {x: 46, y: 142, cell: 8},
      readyCal: {x: 318, y: 196, head: {x: 438, y: 144}, colW: 36, rowH: 23},
      battery: {type: 'blocks', x: 97, y: 222, w: 10, h: 12, step: 13},
    },
    nomad: {
      texts: [
        {k: 'readyDate', x: 300, y: 94, font: FONT.press, size: 12, color: '#222222', align: 'center'},
        {k: 'battPct', x: 400, y: 224, font: FONT.press, size: 12, color: '#222222'},
      ],
      blockTime: {x: 46, y: 140, cell: 11},
      battery: {type: 'blocks', x: 405, y: 177, w: 11, h: 16, step: 14},
    },
  },
};
// Ready's block digits (5 x 7 cells per character)
SPEC._digits = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'], '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'], '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'], '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'], '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'], '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ':': ['0', '0', '1', '0', '1', '0', '0'],
};
if (typeof module !== 'undefined') module.exports = {SPEC, FONT};
