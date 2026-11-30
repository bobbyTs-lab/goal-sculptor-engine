/**
 * Fustat (Old Cairo) at night, c. 1140, late Fatimid period, on the Nile's
 * east bank. The river runs along the top of the map (west in reality), with
 * Roda and its Nilometer across the water and the pyramids of Giza faint on
 * the horizon. Below: the quay, the merchants' warehouse (dar al-wakala), the
 * spice market street, and the square before the gate of the Mosque of ʿAmr,
 * with the court and the synagogue courtyard (the geniza).
 *
 * Layout (rows): 0–3 sky · 4–9 Nile · 10–13 quay, palm grove, wakala ·
 * 17–19 market-front houses · 20–27 spice market · 33–35 tall houses, mosque
 * gate, court · 36–45 square · 47–49 low shops. See MAPS.md for what is
 * attested and what is inferred.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect } from '../format';

const W = 72;
const H = 51;

/* --------------------------------- ground ---------------------------------- */
const g = new GroundGrid(W, H, '.');
g.rows(0, 4, ' ');
g.rows(4, 6, '~');
g.rect(1, 9, 9, 1, '|');
g.rect(0, 10, 12, 4, 'g');
g.rect(0, 10, 12, 1, 'm');
g.rect(5, 12, 4, 2, 'y');
g.rect(12, 10, 30, 4, '#');
g.rect(42, 10, 1, 10, '.');
g.rect(46, 13, 14, 5, '#');
g.rect(63, 10, 9, 7, 'g');
g.rect(63, 10, 9, 1, 's');
g.ragged(22, 3, 'd', 1, 7);
g.ragged(40, 3, 'd', 1, 11);
g.rect(36, 36, 16, 3, '#');
g.rect(48, 19, 7, 2, 'c');
g.rect(14, 36, 6, 2, 'o');
g.rect(0, 36, 12, 8, '#');
g.rect(22, 14, 2, 6, '.');
g.rect(63, 14, 2, 6, '.');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const AW_RED = ['#a8382c', '#e4d4ac'];
const AW_BLUE = ['#2f5a7a', '#d8c8a0'];
const AW_OCHRE = ['#c88a2e', '#5a3020'];
const AW_GREEN = ['#3a6a3a', '#e0d0a0'];

const buildings: BuildingDef[] = [
  // the riverside storeroom (palm-frond lean-to) at the west end of the quay
  { type: 'shed', x: 12, y: 10, w: 3, d: 2, h: 24, seed: 4 },

  // dar al-wakala: north range on the bank, side ranges, south wall with gate
  { id: 'wakala-north', type: 'wakala', x: 43, y: 10, w: 20, d: 3, h: 78, seed: 11, opts: { portal: 9, balcony: [4, 15], lit: 0.7 } },
  { type: 'house', x: 43, y: 13, w: 3, d: 5, h: 42, seed: 12, opts: { door: 'none', windows: 'sparse', storeys: 2, clutter: false } },
  { type: 'house', x: 60, y: 13, w: 3, d: 5, h: 42, seed: 13, opts: { door: 'none', windows: 'sparse', storeys: 2, clutter: false } },
  { id: 'wakala-wall', type: 'wall', x: 43, y: 18, w: 20, d: 1, h: 26, seed: 14, opts: { passage: [8], lamps: true, crenel: true } },

  // market-front houses (two storeys so the quay stays visible behind them)
  { type: 'house', x: 0, y: 18, w: 6, d: 2, h: 56, seed: 21, opts: { door: 2, awning: AW_BLUE, lamps: true, balcony: [3] } },
  { type: 'house', x: 6, y: 18, w: 6, d: 2, h: 60, seed: 22, opts: { door: 4, lit: 0.75 } },
  { id: 'house', type: 'house', x: 12, y: 18, w: 6, d: 2, h: 62, seed: 23, opts: { door: 2, lamps: true, balcony: [4], band: true, lit: 0.8 } },
  { type: 'house', x: 18, y: 18, w: 4, d: 2, h: 54, seed: 24, opts: { door: 1, awning: AW_OCHRE } },
  { type: 'house', x: 24, y: 18, w: 6, d: 2, h: 58, seed: 25, opts: { door: 3, lamps: true, balcony: [1], awning: AW_RED } },
  // the house behind the roof terrace stands on the terrace (elev)
  { type: 'house', x: 30, y: 18, w: 6, d: 2, h: 52, seed: 26, opts: { door: 3, elev: 24, lamps: true, lit: 0.8 } },
  { type: 'house', x: 36, y: 18, w: 6, d: 2, h: 60, seed: 27, opts: { door: 2, awning: AW_GREEN, balcony: [4] } },
  { type: 'house', x: 65, y: 18, w: 7, d: 2, h: 58, seed: 28, opts: { door: 3, lamps: true, balcony: [1, 5] } },

  // the tall row facing the square
  { id: 'synagogue', type: 'synagogue', x: 0, y: 32, w: 12, d: 4, h: 62, seed: 31, opts: { door: 5, genizaX: 10 } },
  { type: 'house', x: 12, y: 33, w: 7, d: 3, h: 100, seed: 32, opts: { door: 4, balcony: [2], lamps: true, lit: 0.7 } },
  { type: 'house', x: 19, y: 33, w: 6, d: 3, h: 108, seed: 33, opts: { door: 2, balcony: [3], awning: AW_RED, band: true } },
  { type: 'house', x: 25, y: 33, w: 6, d: 3, h: 94, seed: 34, opts: { door: 3, balcony: [1, 4], lamps: true } },
  { type: 'house', x: 31, y: 33, w: 5, d: 3, h: 104, seed: 35, opts: { door: 1, awning: AW_BLUE } },
  { id: 'mosque', type: 'mosque-gate', x: 38, y: 33, w: 12, d: 3, h: 56, seed: 36, opts: { minaret: 0.82, minaretH: 52 } },
  { id: 'court', type: 'court', x: 52, y: 33, w: 10, d: 3, h: 62, seed: 37, opts: { lamps: true } },
  { type: 'house', x: 62, y: 33, w: 5, d: 3, h: 100, seed: 38, opts: { door: 2, balcony: [2], lamps: true } },
  { type: 'house', x: 67, y: 33, w: 5, d: 3, h: 88, seed: 39, opts: { door: 2, awning: AW_OCHRE } },

  // synagogue courtyard walls
  { type: 'wall', x: 12, y: 36, w: 1, d: 3, h: 24, seed: 41 },
  { type: 'wall', x: 12, y: 41, w: 1, d: 3, h: 24, seed: 42 },
  { type: 'wall', x: 0, y: 44, w: 13, d: 1, h: 24, seed: 43 },

  // low shops along the south edge of the square
  { type: 'house', x: 13, y: 47, w: 6, d: 3, h: 40, seed: 51, opts: { door: 2, awning: AW_GREEN, storeys: 1, windows: 'sparse' } },
  { type: 'house', x: 19, y: 47, w: 5, d: 3, h: 36, seed: 52, opts: { door: 1, storeys: 1, lamps: true } },
  { type: 'house', x: 24, y: 47, w: 6, d: 3, h: 42, seed: 53, opts: { door: 3, awning: AW_RED, storeys: 1 } },
  { type: 'house', x: 32, y: 47, w: 6, d: 3, h: 38, seed: 54, opts: { door: 2, storeys: 1, awning: AW_BLUE } },
  { type: 'house', x: 38, y: 47, w: 7, d: 3, h: 44, seed: 55, opts: { door: 4, storeys: 1, lamps: true } },
  { type: 'house', x: 45, y: 47, w: 6, d: 3, h: 40, seed: 56, opts: { door: 2, storeys: 1, awning: AW_OCHRE } },
  { type: 'house', x: 51, y: 47, w: 7, d: 3, h: 36, seed: 57, opts: { door: 3, storeys: 1 } },
  { type: 'house', x: 58, y: 47, w: 7, d: 3, h: 42, seed: 58, opts: { door: 2, storeys: 1, awning: AW_GREEN } },
  { type: 'house', x: 65, y: 47, w: 7, d: 3, h: 38, seed: 59, opts: { door: 3, storeys: 1, lamps: true } },
  { type: 'house', x: 0, y: 47, w: 6, d: 3, h: 40, seed: 60, opts: { door: 2, storeys: 1 } },
  { type: 'house', x: 6, y: 47, w: 7, d: 3, h: 36, seed: 61, opts: { door: 3, storeys: 1, awning: AW_RED } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  // the Archive's doorway into the reconstruction
  { kind: 'portal', x: 5, y: 11, kit: 'archive' },
  // palm grove and reeds
  { kind: 'palm', x: 1, y: 11, seed: 1 },
  { kind: 'palm', x: 9, y: 10, seed: 2 },
  { kind: 'palm', x: 2, y: 13, seed: 3 },
  { kind: 'palm', x: 10, y: 13, seed: 4 },
  { kind: 'reeds', x: 3, y: 10 },
  { kind: 'reeds', x: 7, y: 10, seed: 2 },
  { kind: 'reeds', x: 11, y: 11, seed: 3 },
  { kind: 'tuft', x: 4, y: 13 },
  { kind: 'tuft', x: 8, y: 12, seed: 2 },
  // boats moored at the quay
  { kind: 'boat', x: 17, y: 9, seed: 1, opts: { rig: 'lateen' } },
  { kind: 'boat', x: 25, y: 9, seed: 2, opts: { rig: 'lateen', flip: true } },
  { kind: 'boat', x: 33, y: 9, seed: 3, opts: { rig: 'skiff' } },
  { kind: 'boat', x: 39, y: 9, seed: 4, opts: { rig: 'lateen' } },
  { kind: 'mooring-post', x: 15, y: 10 },
  { kind: 'mooring-post', x: 23, y: 10 },
  { kind: 'mooring-post', x: 31, y: 10 },
  { kind: 'mooring-post', x: 37, y: 10 },
  // quay goods and lamps
  { kind: 'lamp-post', x: 20, y: 10 },
  { kind: 'lamp-post', x: 34, y: 10 },
  { kind: 'bale', x: 18, y: 12, seed: 1 },
  { kind: 'bale', x: 19, y: 13, seed: 2 },
  { kind: 'jars', x: 27, y: 12, seed: 1 },
  { kind: 'jars', x: 28, y: 13, seed: 2 },
  { kind: 'sacks', x: 29, y: 12, seed: 1, opts: { colors: ['#2a2420', '#3a2a20', '#c8902a'] } },
  { kind: 'scales', x: 35, y: 12 },
  { kind: 'bale', x: 40, y: 12, seed: 3 },
  { kind: 'basket', x: 13, y: 13 },
  { kind: 'palm', x: 42, y: 13, seed: 9 },
  // wakala yard
  { kind: 'brazier', x: 47, y: 14 },
  { kind: 'brazier', x: 58, y: 14 },
  { kind: 'bale', x: 48, y: 16, seed: 5 },
  { kind: 'bale', x: 49, y: 16, seed: 6 },
  { kind: 'sacks', x: 56, y: 16, seed: 3 },
  { kind: 'scales', x: 54, y: 14 },
  { kind: 'jars', x: 57, y: 17, seed: 3 },
  { kind: 'well', x: 51, y: 15 },
  // east garden
  { kind: 'palm', x: 64, y: 11, seed: 5 },
  { kind: 'palm', x: 67, y: 10, seed: 6 },
  { kind: 'palm', x: 70, y: 12, seed: 7 },
  { kind: 'palm', x: 66, y: 13, seed: 8 },
  { kind: 'shrub', x: 69, y: 13 },
  { kind: 'flowers', x: 65, y: 12 },
  // spice market: stalls on the north side, goods on the south side
  { kind: 'stall', x: 4, y: 21, seed: 1, opts: { goods: 'cloth', awning: AW_BLUE } },
  { kind: 'stall', x: 9, y: 21, seed: 2, opts: { goods: 'pots', awning: AW_OCHRE } },
  { kind: 'stall', x: 17, y: 21, seed: 3, opts: { goods: 'spice', awning: AW_RED } },
  { kind: 'stall', x: 27, y: 21, seed: 4, opts: { goods: 'spice', awning: AW_GREEN } },
  { kind: 'stall', x: 39, y: 21, seed: 5, opts: { goods: 'spice', awning: AW_OCHRE } },
  { kind: 'stall', x: 57, y: 21, seed: 6, opts: { goods: 'fruit', awning: AW_BLUE } },
  { kind: 'stall', x: 67, y: 21, seed: 7, opts: { goods: 'bread', awning: AW_RED } },
  { kind: 'sacks', x: 12, y: 26, seed: 4 },
  { kind: 'sacks', x: 20, y: 26, seed: 5, opts: { colors: ['#c8902a', '#b8402a', '#d8b040'] } },
  { kind: 'sacks', x: 21, y: 26, seed: 6 },
  { kind: 'jars', x: 30, y: 26, seed: 4 },
  { kind: 'basket', x: 31, y: 26 },
  { kind: 'sacks', x: 42, y: 26, seed: 7, opts: { colors: ['#2a2420', '#8a5a2a', '#6a3a1e'] } },
  { kind: 'bale', x: 47, y: 26, seed: 7 },
  { kind: 'jars', x: 60, y: 26, seed: 5 },
  { kind: 'sacks', x: 63, y: 26, seed: 8 },
  { kind: 'brazier', x: 8, y: 25 },
  { kind: 'rug', x: 35, y: 26, opts: { color: '#7a2a2a', w: 3, d: 2 } },
  { kind: 'rug', x: 52, y: 26, opts: { color: '#2a3a5a', w: 3, d: 2 } },
  { kind: 'rug', x: 55, y: 26, opts: { color: '#6a4a2a', w: 2, d: 1 } },
  { kind: 'basket', x: 37, y: 24 },
  { kind: 'basket', x: 15, y: 26 },
  { kind: 'bench', x: 1, y: 20 },
  { kind: 'bench', x: 45, y: 20 },
  { kind: 'jars', x: 25, y: 26, seed: 9 },
  { kind: 'bale', x: 66, y: 25, seed: 9 },
  { kind: 'mat', x: 10, y: 26 },
  { kind: 'brazier', x: 46, y: 23 },
  { kind: 'lantern-string', x: 1, y: 22, opts: { x2: 21, y2: 22, z: 42, sag: 9 } },
  { kind: 'lantern-string', x: 24, y: 22, opts: { x2: 41, y2: 23, z: 42, sag: 10 } },
  { kind: 'lantern-string', x: 44, y: 22, opts: { x2: 70, y2: 22, z: 40, sag: 12 } },
  { kind: 'bunting', x: 3, y: 25, opts: { x2: 28, y2: 24, z: 46, sag: 12 } },
  { kind: 'bunting', x: 33, y: 25, opts: { x2: 62, y2: 25, z: 44, sag: 14, colors: ['#a8382c', '#e8c050', '#2f5a7a', '#e8e0d0'] } },
  // square
  { kind: 'well', x: 27, y: 41, seed: 2 },
  { kind: 'palm', x: 16, y: 41, seed: 11 },
  { kind: 'palm', x: 63, y: 40, seed: 12 },
  { kind: 'palm', x: 69, y: 43, seed: 13 },
  { kind: 'lamp-post', x: 21, y: 38 },
  { kind: 'lamp-post', x: 35, y: 43 },
  { kind: 'lamp-post', x: 59, y: 43 },
  { kind: 'brazier', x: 47, y: 41 },
  { kind: 'scribe-stall', x: 41, y: 38 },
  { kind: 'bench', x: 23, y: 44 },
  { kind: 'bench', x: 54, y: 41 },
  { kind: 'stall', x: 31, y: 37, seed: 8, opts: { goods: 'books', awning: AW_GREEN } },
  { kind: 'mat', x: 49, y: 43 },
  { kind: 'jars', x: 66, y: 38, seed: 6 },
  { kind: 'bunting', x: 14, y: 37, opts: { x2: 30, y2: 36, z: 50, sag: 10 } },
  // synagogue courtyard and the geniza ladder
  { kind: 'ladder', x: 10, y: 36, opts: { h: 66 } },
  { kind: 'jars', x: 1, y: 37, seed: 7 },
  { kind: 'pot-plant', x: 3, y: 42 },
  { kind: 'pot-plant', x: 9, y: 42 },
  { kind: 'lamp-post', x: 6, y: 40 },
  { kind: 'rug', x: 6, y: 39, opts: { color: '#3a4a6a', w: 3, d: 1 } },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 8, y: 12 },
  'archive-door': { x: 5, y: 12 },
  quay: { x: 30, y: 11, wander: { x: 22, y: 11, w: 14, h: 2 } },
  'nilometer-view': { x: 16, y: 11 },
  wakala: { x: 51, y: 20 },
  'wakala-yard': { x: 53, y: 15, wander: { x: 47, y: 14, w: 12, h: 2 } },
  synagogue: { x: 5, y: 37, wander: { x: 2, y: 37, w: 7, h: 4 } },
  geniza: { x: 10, y: 37 },
  court: { x: 56, y: 37, wander: { x: 53, y: 36, w: 8, h: 3 } },
  mosque: { x: 44, y: 37 },
  'spice-market': { x: 24, y: 23, wander: { x: 14, y: 22, w: 20, h: 3 } },
  scribe: { x: 41, y: 40 },
  house: { x: 14, y: 20 },
  roof: { x: 33, y: 20 },
  'lane-1': { x: 22, y: 16, wander: { x: 22, y: 14, w: 2, h: 5 } },
  'lane-2': { x: 36, y: 30, wander: { x: 36, y: 28, w: 2, h: 5 } },
  square: { x: 28, y: 39, wander: { x: 18, y: 38, w: 30, h: 5 } },
};

/* -------------------------------- collision -------------------------------- */
// strips hidden behind tall rows are blocked so nobody walks where they cannot be seen
const block: Rect[] = [
  { x: 0, y: 14, w: 22, h: 4 },
  { x: 24, y: 14, w: 19, h: 4 },
  { x: 42, y: 10, w: 1, h: 10 },
  { x: 65, y: 14, w: 7, h: 4 },
  { x: 0, y: 28, w: 36, h: 5 },
  { x: 38, y: 28, w: 12, h: 5 },
  { x: 52, y: 28, w: 20, h: 5 },
  { x: 13, y: 46, w: 59, h: 1 },
  { x: 0, y: 45, w: 13, h: 2 },
];

const extras: Extra[] = [
  { kind: 'cat', x: 17, y: 25, wander: 3 },
  { kind: 'cat', x: 3, y: 40, dir: 'left' },
  { kind: 'pigeon', x: 29, y: 43, wander: 1 },
  { kind: 'pigeon', x: 30, y: 44, wander: 1 },
  { kind: 'pigeon', x: 33, y: 41, wander: 1 },
  { kind: 'camel', x: 55, y: 16, dir: 'left' },
  { kind: 'goat', x: 22, y: 42, wander: 3 },
  { kind: 'goat', x: 24, y: 43, wander: 3 },
  { kind: 'dog', x: 33, y: 13, wander: 2 },
  { kind: 'donkey', x: 6, y: 13, dir: 'right' },
];

export default defineMap({
  id: 'age06-fustat',
  name: 'Fustat, c. 1140',
  w: W,
  h: H,
  style: 'fustat',
  time: 'night',
  seed: 1140,
  ground,
  terraces: [{ x: 30, y: 20, w: 6, d: 2, h: 24, face: 'plaster', top: 'plaster', parapet: true, door: [3] }],
  stairs: [{ x: 30, y: 20, w: 1, d: 2, from: 0, to: 24, dir: 'n', material: 'brick' }],
  buildings,
  props,
  lights: [
    { x: 44, y: 36.5, z: 18, r: 70, color: '#ffb060', i: 0.55, flicker: 0.1 },
    { x: 5, y: 35.5, z: 14, r: 50, color: '#ffc070', i: 0.5, flicker: 0.12 },
    { x: 51, y: 18.6, z: 16, r: 56, color: '#ffb060', i: 0.5, flicker: 0.12 },
  ],
  anchors,
  collision: { block },
  sketch: {
    quay: [{ x: 12, y: 8, w: 30, h: 6 }],
    wakala: [{ x: 43, y: 10, w: 20, h: 9 }],
    geniza: [{ x: 0, y: 32, w: 12, h: 12 }],
    court: [{ x: 52, y: 33, w: 10, h: 6 }],
  },
  backdrop: {
    horizon: 64,
    sky: ['#04061a', '#0a1232', '#16204a', '#2a3060'],
    stars: true,
    moon: { x: 400, y: 46, r: 6 },
    layers: [
      { kind: 'pyramids', parallax: 0.12, color: '#1c2248', x: 330, opts: { scale: 0.45 } },
      { kind: 'roda', parallax: 0.45, color: '#10152e', opts: { nilometer: 0.36 } },
    ],
  },
  atmosphere: { particles: ['motes', 'embers', 'fireflies'], density: 1, clouds: true },
  extras,
});
