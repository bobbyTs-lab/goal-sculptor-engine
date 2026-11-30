/**
 * Xianyang, capital of Qin, early spring 212 BCE, as the Archive
 * reconstructs it for "What Burned at Xianyang": the palace precinct on its
 * stepped rammed-earth terraces, the Chancellor's offices and the hall of the
 * court erudites on the lower terrace, the wards below (the collection yard
 * with its smoking pit, a notice wall at a ward gate, a modest courtyard
 * house, a fangshi's lodging, the market, an inn), the rammed-earth city wall
 * with its gate, new wall going up outside it, the bare ground of the pit
 * site, and the ferry landing on the brown Wei. The Archive's Han annex (a
 * library of about 100 BCE) stands in the east ward. A grey-gold evening.
 *
 * Layout (rows): 0–4 sky · 5–10 the upper palace terrace · 11–16 the lower
 * terrace (offices, erudites) · 17–38 the city · 39–40 the south wall and
 * gate · 41–46 outside the wall (pit site, wall works, the road) · 47–53 the
 * Wei. North is north: the palace faces south over the city to the river.
 *
 * Attested (checked by web search for this map):
 * - Xianyang's palace sites stand on large raised platforms of rammed earth
 *   (Palace Site No. 1: a platform about 6 m high carrying a multi-level
 *   building with corridors and rooms; its identification is debated).
 * - Rammed-earth walls; timber halls with tiled roofs and round eave-end
 *   tiles; documents on bamboo and wooden slips tied in bundles; slips
 *   discarded in the well at Liye (the investigation's sources).
 * Inferred (illustrative):
 * - The plan is a composition: the wards, the market, the collection yard,
 *   the pit site and the wall works are placed for play, not from a survey.
 * - Black-lacquered posts follow the investigation's note that Qin favoured
 *   black; bronze fittings, colours and hall proportions are illustrative.
 * - No paper lanterns or guardian lions are shown: both are later; lamps are
 *   bronze and braziers.
 * - The Han annex is an Archive room styled about a century later, as the
 *   investigation describes it.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect, type LightDef } from '../format';
import '../kit/ext-shared';
import '../kit/ext-qin';

const W = 80;
const H = 54;
const UP = 48; // the upper palace terrace
const LOW = 24; // the lower terrace

/* --------------------------------- ground ---------------------------------- */
const hash = (x: number, y: number, s: number) => {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const vnoise = (x: number, y: number, sc: number, sd: number) => {
  const fx = x / sc;
  const fy = y / sc;
  const xi = Math.floor(fx);
  const yi = Math.floor(fy);
  const u = fx - xi;
  const v = fy - yi;
  const a = hash(xi, yi, sd);
  const b = hash(xi + 1, yi, sd);
  const c = hash(xi, yi + 1, sd);
  const d = hash(xi + 1, yi + 1, sd);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const g = new GroundGrid(W, H, '.');
g.rows(0, 5, ' ');
// the terraces: tamped earth, paved courts before the halls
g.rect(0, 5, W, 12, 'd');
g.rect(14, 9, 52, 2, '#');
g.rect(2, 15, 18, 2, '#');
g.rect(56, 15, 18, 2, '#');
g.rect(34, 11, 12, 6, '#');
// the city: loess earth, worn lanes, the avenue paved with tamped gravel
for (let y = 17; y < 39; y++) for (let x = 0; x < W; x++) g.set(x, y, vnoise(x, y, 5, 2) > 0.78 ? 'd' : '.');
g.rect(36, 17, 6, 22, 'o');
g.rect(0, 28, W, 1, 'd');
g.rect(17, 17, 3, 21, 'd');
g.rect(42, 28, 37, 1, 'd');
// the collection yard and the market's swept ground
g.rect(2, 20, 14, 7, 'd');
g.rect(49, 23, 7, 4, 'd');
// outside the wall: the road, the pit site's bare earth, the wall works
for (let y = 41; y < 47; y++) for (let x = 0; x < W; x++) g.set(x, y, vnoise(x, y, 5, 3) > 0.7 ? 'y' : '.');
g.rect(36, 41, 6, 6, 'o');
g.rect(2, 42, 18, 4, 'd');
g.rect(52, 43, 26, 3, 'd');
// the Wei: a muddy bank, the landing, wide brown water
g.rect(0, 47, W, 2, ':');
g.rect(28, 47, 20, 2, 'm');
g.rect(0, 49, W, 5, '~');
g.rect(0, 52, W, 2, 'W');
for (let x = 0; x < W; x++) if (hash(x, 1, 5) > 0.75 && (x < 26 || x > 50)) g.set(x, 49, '|');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const U = { elev: UP };
const L = { elev: LOW };
const buildings: BuildingDef[] = [
  // the terraces' faces: rammed earth in tamping layers (facades laid over the terrace edges)
  { type: 'rammed-wall', x: 0, y: 17, w: 36, d: 0, h: LOW, seed: 6, solid: false },
  { type: 'rammed-wall', x: 42, y: 17, w: 38, d: 0, h: LOW, seed: 7, solid: false },
  { type: 'rammed-wall', x: 0, y: 11, w: 37, d: 0, h: UP - LOW, seed: 8, solid: false, opts: L },
  { type: 'rammed-wall', x: 41, y: 11, w: 39, d: 0, h: UP - LOW, seed: 9, solid: false, opts: L },
  // the upper terrace: the great hall between two side halls
  { id: 'great-hall', type: 'qin-hall', x: 26, y: 6, w: 26, d: 3, h: 58, seed: 1, opts: { door: 13, posts: 9, ...U } },
  { type: 'qin-hall', x: 13, y: 6, w: 10, d: 3, h: 46, seed: 2, opts: { door: 5, ...U } },
  { type: 'qin-hall', x: 55, y: 6, w: 10, d: 3, h: 46, seed: 3, opts: { door: 4, ...U } },
  { type: 'rammed-wall', x: 2, y: 6, w: 10, d: 2, h: 30, seed: 4, opts: U },
  { type: 'rammed-wall', x: 67, y: 6, w: 11, d: 2, h: 30, seed: 5, opts: U },
  // the lower terrace: the Chancellor's offices and the hall of the erudites
  { id: 'chancellery', type: 'qin-hall', x: 3, y: 12, w: 13, d: 3, h: 44, seed: 11, opts: { door: 6, ...L } },
  { id: 'erudites', type: 'qin-hall', x: 59, y: 12, w: 12, d: 3, h: 46, seed: 12, opts: { door: 6, ...L } },
  // the collection yard: rammed-earth walls and the smoking pit
  { type: 'rammed-wall', x: 1, y: 19, w: 1, d: 8, h: 30, seed: 21 },
  { type: 'rammed-wall', x: 16, y: 19, w: 1, d: 8, h: 30, seed: 22 },
  { type: 'rammed-wall', x: 1, y: 27, w: 16, d: 1, h: 26, seed: 23, opts: { passage: [10] } },
  { id: 'pit', type: 'fire-pit', x: 3, y: 20, w: 4, d: 2, h: 4, seed: 24 },
  // the ward wall with the notice boards and its gate
  { id: 'notice-wall', type: 'rammed-wall', x: 20, y: 22, w: 14, d: 1, h: 30, seed: 25, opts: { white: true, passage: [7] } },
  // the courtyard house and the fangshi's lodging
  { id: 'house', type: 'qin-hall', x: 5, y: 29, w: 10, d: 2, h: 34, seed: 31, opts: { door: 5, post: '#5a3a2a', plinth: 3 } },
  { type: 'rammed-wall', x: 3, y: 29, w: 1, d: 8, h: 22, seed: 32, opts: { white: true } },
  { type: 'rammed-wall', x: 16, y: 29, w: 1, d: 8, h: 22, seed: 33 },
  { type: 'rammed-wall', x: 3, y: 37, w: 14, d: 1, h: 18, seed: 34, opts: { passage: [7] } },
  { id: 'lodging', type: 'qin-hall', x: 21, y: 30, w: 9, d: 2, h: 36, seed: 35, opts: { door: 4, post: '#4a3a3a', plinth: 3 } },
  // the market's shops and the inn
  { type: 'qin-hall', x: 44, y: 17, w: 7, d: 2, h: 34, seed: 41, opts: { door: 3, post: '#4a3a2a', plinth: 3 } },
  { type: 'qin-hall', x: 56, y: 17, w: 7, d: 2, h: 32, seed: 42, opts: { door: 3, post: '#4a3a2a', plinth: 3 } },
  { id: 'inn', type: 'qin-hall', x: 45, y: 29, w: 11, d: 3, h: 40, seed: 43, opts: { door: 5, post: '#3a2a24' } },
  // the Archive's Han annex: an open library hall
  { id: 'annex', type: 'qin-hall', x: 64, y: 28, w: 13, d: 3, h: 46, seed: 51, opts: { open: true, post: '#6a2420', posts: 6 } },
  // the south wall and its gate
  { type: 'rammed-wall', x: 0, y: 39, w: 36, d: 2, h: 44, seed: 61 },
  { id: 'gate', type: 'rammed-wall', x: 36, y: 39, w: 6, d: 2, h: 46, seed: 62, opts: { passage: [2, 3], gatehouse: true } },
  { type: 'rammed-wall', x: 42, y: 39, w: 38, d: 2, h: 44, seed: 63 },
  // new wall going up outside the city, in plank formwork
  { id: 'works', type: 'rammed-wall', x: 54, y: 42, w: 20, d: 1, h: 26, seed: 64, opts: { works: true, color: '#c4a674' } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  // the upper terrace
  { kind: 'bronze-lamp', x: 25, y: 9 },
  { kind: 'bronze-lamp', x: 53, y: 9 },
  { kind: 'brazier', x: 34, y: 10 },
  { kind: 'brazier', x: 44, y: 10 },
  { kind: 'pine', x: 11, y: 9, kit: 'han' },
  { kind: 'pine', x: 66, y: 9, kit: 'han', seed: 2 },
  { kind: 'pine', x: 2, y: 9, kit: 'han', seed: 3 },
  { kind: 'pine', x: 76, y: 10, kit: 'han', seed: 4 },
  // the lower terrace: lamps, pines, slips in the chancellery's porch
  { kind: 'bronze-lamp', x: 17, y: 15 },
  { kind: 'bronze-lamp', x: 57, y: 15 },
  { kind: 'brazier', x: 33, y: 15 },
  { kind: 'brazier', x: 46, y: 15 },
  { kind: 'slips', x: 13, y: 16, opts: { seal: true } },
  { kind: 'slips', x: 4, y: 16, seed: 2, opts: { n: 3 } },
  { kind: 'scroll-rack', x: 72, y: 15 },
  { kind: 'pine', x: 22, y: 13, kit: 'han', seed: 5 },
  { kind: 'pine', x: 27, y: 14, kit: 'han', seed: 6 },
  { kind: 'pine', x: 51, y: 13, kit: 'han', seed: 7 },
  { kind: 'pine', x: 55, y: 14, kit: 'han', seed: 8 },
  // the foot of the steps: the stele rubbing
  { kind: 'display-board', x: 44, y: 18, opts: { paper: 'columns' } },
  { kind: 'brazier', x: 35, y: 19 },
  { kind: 'brazier', x: 42, y: 19 },
  // the collection yard: tallies on tables, bundles heaped, the pit smoking at the back
  { kind: 'slips', x: 9, y: 23, opts: { seal: true } },
  { kind: 'slips', x: 13, y: 23, seed: 2 },
  { kind: 'slips', x: 9, y: 25, seed: 3, opts: { table: false, n: 4 } },
  { kind: 'slips', x: 13, y: 25, seed: 4, opts: { table: false, n: 4 } },
  { kind: 'basket', x: 6, y: 25 },
  { kind: 'basket', x: 11, y: 21, seed: 2 },
  // the notice wall
  { kind: 'notice-board', x: 22, y: 23 },
  { kind: 'notice-board', x: 31, y: 23, seed: 2 },
  { kind: 'brazier', x: 25, y: 23 },
  // the courtyard house: loom, stove, the family altar
  { kind: 'loom', x: 6, y: 33 },
  { kind: 'oven', x: 13, y: 32, kit: 'neolithic' },
  { kind: 'jars', x: 14, y: 34, seed: 3 },
  { kind: 'bronze-lamp', x: 9, y: 31 },
  { kind: 'tree', x: 13, y: 36, seed: 4 },
  // the fangshi's lodging: furnace, mineral jars, a star chart on a screen
  { kind: 'oven', x: 22, y: 33, kit: 'neolithic', seed: 2 },
  { kind: 'jars', x: 27, y: 33, seed: 4 },
  { kind: 'jars', x: 28, y: 34, seed: 5 },
  { kind: 'display-board', x: 29, y: 36, opts: { paper: 'columns' } },
  // the market: grain, salt, lacquer; the swept, empty place
  { kind: 'stall', x: 46, y: 21, seed: 1, opts: { goods: 'bread', awning: ['#3a3236', '#4a4044'] } },
  { kind: 'stall', x: 59, y: 21, seed: 2, opts: { goods: 'pots', awning: ['#5a2420', '#6a2c26'] } },
  { kind: 'stall', x: 46, y: 26, seed: 3, opts: { goods: 'spice', awning: ['#2a2a30', '#36363c'] } },
  { kind: 'stall', x: 59, y: 26, seed: 4, opts: { goods: 'cloth', awning: ['#5a4a2a', '#66563a'] } },
  { kind: 'sacks', x: 44, y: 23, opts: { colors: ['#d8c088', '#e8e4dc', '#c8a868'] } },
  { kind: 'sacks', x: 61, y: 23, seed: 2, opts: { colors: ['#e8e4dc', '#f0ece4', '#d8d4cc'] } },
  { kind: 'jars', x: 62, y: 24, seed: 6 },
  { kind: 'rock', x: 52, y: 24, seed: 3 },
  // the inn: the visiting scribe's travel desk
  { kind: 'slips', x: 49, y: 33, seed: 5, opts: { seal: true } },
  { kind: 'bench', x: 53, y: 33 },
  { kind: 'jars', x: 57, y: 32, seed: 7 },
  { kind: 'brazier', x: 44, y: 33 },
  { kind: 'well-cutaway', x: 61, y: 35 },
  // the Han annex: racks of later writings, the scholars' modern shelf
  { kind: 'scroll-rack', x: 74, y: 33, opts: { lacquer: 'red' } },
  { kind: 'scroll-rack', x: 77, y: 33, seed: 2, opts: { lacquer: 'red' } },
  { kind: 'bookcase', x: 66, y: 33, kit: 'archive', opts: { h: 40 } },
  { kind: 'bronze-lamp', x: 68, y: 34 },
  { kind: 'bronze-lamp', x: 72, y: 34 },
  { kind: 'rug', x: 70, y: 35, opts: { color: '#6a2a24', w: 4, d: 2 } },
  // the avenue: braziers
  { kind: 'brazier', x: 35, y: 27 },
  { kind: 'brazier', x: 42, y: 27 },
  { kind: 'brazier', x: 35, y: 35 },
  { kind: 'brazier', x: 42, y: 35 },
  { kind: 'tree', x: 33, y: 31, seed: 5 },
  { kind: 'tree', x: 45, y: 37, seed: 6 },
  // outside: the bare pit site, the road, the wall works
  { kind: 'rock', x: 6, y: 44 },
  { kind: 'tree', x: 16, y: 43, seed: 7 },
  { kind: 'shrub', x: 22, y: 45 },
  { kind: 'archive-lantern', x: 34, y: 44, opts: { style: 'bamboo' } },
  { kind: 'jars', x: 52, y: 44, seed: 8 },
  { kind: 'basket', x: 76, y: 44 },
  { kind: 'cart', x: 49, y: 45 },
  { kind: 'tuft', x: 28, y: 43 },
  { kind: 'tuft', x: 46, y: 42, seed: 2 },
  // the ferry landing: the willow and the Canon desk, boats, rope, porters' loads
  { kind: 'willow', x: 31, y: 47 },
  { kind: 'willow', x: 52, y: 47, seed: 2 },
  { kind: 'willow', x: 8, y: 47, seed: 3 },
  { kind: 'willow', x: 70, y: 47, seed: 4 },
  { kind: 'desk', x: 34, y: 47, kit: 'archive', opts: { mess: 'tidy' } },
  { kind: 'chair', x: 34, y: 48, kit: 'archive' },
  { kind: 'mooring-post', x: 38, y: 48 },
  { kind: 'mooring-post', x: 44, y: 48 },
  { kind: 'boat', x: 36, y: 50, opts: { rig: 'skiff' } },
  { kind: 'boat', x: 44, y: 50, seed: 2, opts: { rig: 'skiff', flip: true } },
  { kind: 'boat', x: 60, y: 51, seed: 3, opts: { rig: 'reed' } },
  { kind: 'sacks', x: 41, y: 47, opts: { colors: ['#d8c088', '#c8b078', '#b8a068'] } },
  { kind: 'bale', x: 46, y: 47 },
  { kind: 'portal', x: 27, y: 46, kit: 'archive' },
  { kind: 'basket', x: 43, y: 47, seed: 3 },
  { kind: 'jars', x: 48, y: 46, seed: 9 },
  { kind: 'sacks', x: 23, y: 46, seed: 2, opts: { colors: ['#c8b078', '#d8c088', '#b8a068'] } },
  { kind: 'reeds', x: 12, y: 48 },
  { kind: 'reeds', x: 60, y: 48, seed: 2 },
  { kind: 'reeds', x: 74, y: 48, seed: 3 },
  { kind: 'tree', x: 20, y: 44, seed: 8 },
  { kind: 'shrub', x: 44, y: 43, seed: 2 },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 39, y: 47 },
  'archive-door': { x: 27, y: 47 },
  'wei-ferry': { x: 40, y: 48, wander: { x: 37, y: 47, w: 8, h: 2 } },
  'canon-desk': { x: 33, y: 48 },
  'notice-wall': { x: 28, y: 24, wander: { x: 23, y: 23, w: 8, h: 2 } },
  'chancellor-office': { x: 9, y: 16, wander: { x: 6, y: 15, w: 6, h: 2 } },
  'erudites-hall': { x: 65, y: 16, wander: { x: 62, y: 15, w: 6, h: 2 } },
  'collection-yard': { x: 11, y: 24 },
  'palace-terrace': { x: 39, y: 18 },
  market: { x: 53, y: 22, wander: { x: 49, y: 21, w: 8, h: 2 } },
  'wall-works': { x: 64, y: 44, wander: { x: 58, y: 43, w: 12, h: 2 } },
  'courtyard-house': { x: 10, y: 33, wander: { x: 8, y: 32, w: 4, h: 3 } },
  'fangshi-lodging': { x: 25, y: 33 },
  'county-desk': { x: 51, y: 34 },
  'han-annex': { x: 70, y: 33, wander: { x: 68, y: 32, w: 5, h: 2 } },
  'later-scrolls': { x: 75, y: 34 },
  'scholars-shelf': { x: 66, y: 34 },
  'stele-copy': { x: 44, y: 19 },
  'liye-well': { x: 61, y: 36 },
  'pit-site': { x: 10, y: 44 },
  'lantern-stand': { x: 34, y: 45 },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // behind the notice wall, the house, the lodging, the shops and the inn
  { x: 20, y: 20, w: 14, h: 2 },
  { x: 21, y: 28, w: 9, h: 2 },
  { x: 44, y: 28, w: 12, h: 1 },
  { x: 63, y: 26, w: 15, h: 2 },
  // the strip the city wall hides (the gate lane stays open)
  { x: 0, y: 37, w: 3, h: 2 },
  { x: 17, y: 37, w: 21, h: 2 },
  { x: 40, y: 37, w: 40, h: 2 },
  // the river's reeds
  { x: 0, y: 49, w: W, h: 1 },
];

const lights: LightDef[] = [
  { x: 39, y: 8.6, z: 30, r: 90, color: '#ffc080', i: 0.45 },
  { x: 70, y: 31.5, z: 20, r: 80, color: '#ffc070', i: 0.5, flicker: 0.06 },
];

const extras: Extra[] = [
  { kind: 'person', x: 58, y: 45, wander: 1, look: { skin: '#b08058', robe: '#7a3a2a', trim: '#5a4a3a', hair: '#2a2018', hat: 'none', prop: 'pick' } },
  { kind: 'person', x: 67, y: 45, wander: 1, look: { skin: '#a87850', robe: '#7a3a2a', trim: '#5a4a3a', hair: '#2a2018', hat: 'none', prop: 'staff' } },
  { kind: 'person', x: 72, y: 44, dir: 'left', look: { skin: '#c89870', robe: '#1e1e24', trim: '#8a7a5a', hair: '#141010', hat: 'cap', prop: 'tablet' } },
  { kind: 'person', x: 26, y: 25, dir: 'down', look: { skin: '#c89870', robe: '#2a2a30', trim: '#7a6a4a', hair: '#141010', hat: 'helmet', prop: 'spear' } },
  { kind: 'person', x: 47, y: 48, wander: 1, look: { skin: '#b08058', robe: '#8a7a5a', trim: '#6a5a40', hair: '#2a2018', hat: 'wrap', prop: 'basket' } },
  { kind: 'donkey', x: 49, y: 44, dir: 'left' },
  { kind: 'dog', x: 54, y: 25, wander: 3 },
  { kind: 'pigeon', x: 38, y: 21, wander: 2 },
  { kind: 'pigeon', x: 40, y: 22, wander: 2 },
  { kind: 'cat', x: 12, y: 35, wander: 2 },
];

export default defineMap({
  id: 'age04-xianyang',
  name: 'Xianyang, 212 BCE',
  w: W,
  h: H,
  style: 'han',
  time: 'dusk',
  seed: 212,
  ground,
  terraces: [
    { x: 0, y: 5, w: W, d: 6, h: UP, face: 'mud' },
    { x: 0, y: 11, w: W, d: 6, h: LOW, face: 'mud' },
  ],
  stairs: [
    { x: 36, y: 15, w: 6, d: 2, from: 0, to: LOW, dir: 'n', material: 'stone' },
    { x: 37, y: 9, w: 4, d: 2, from: LOW, to: UP, dir: 'n', material: 'stone' },
  ],
  buildings,
  props,
  lights,
  anchors,
  collision: { block },
  sketch: {
    'region-erudites-hall': [{ x: 56, y: 10, w: 18, h: 7 }],
    'region-han-annex': [{ x: 63, y: 27, w: 17, h: 11 }],
    'region-county-office': [{ x: 44, y: 29, w: 19, h: 9 }],
    'region-palace': [{ x: 12, y: 4, w: 54, h: 7 }],
    'region-market': [{ x: 43, y: 17, w: 20, h: 11 }],
    'region-pit': [{ x: 0, y: 41, w: 22, h: 6 }],
  },
  backdrop: {
    horizon: 34,
    sky: ['#6a6a7a', '#9a9088', '#c8b08a', '#e0bc84'],
    layers: [
      { kind: 'mountains', parallax: 0.1, color: '#8a8282' },
      { kind: 'hills', parallax: 0.28, color: '#a89070' },
    ],
  },
  palette: { ambient: '#dcc8a8', grade: '#d0a060', gradeAmt: 0.16, water: ['#4a3a26', '#6e5636', '#a08a60'] },
  atmosphere: { particles: ['dust', 'embers'], density: 0.9, haze: '#c8a878', clouds: true },
  extras,
});
