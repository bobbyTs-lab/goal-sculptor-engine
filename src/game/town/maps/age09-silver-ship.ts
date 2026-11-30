/**
 * Manila at golden hour in a wet-season trading season of the 1630s, with
 * Moon Harbour (Yuegang, Fujian) set across a narrow painted strait at the
 * eastern edge. North on the map is roughly west in reality: Manila Bay and
 * the mouth of the Pasig run along the top, with the Manila galleon at anchor
 * and nipa-palm huts on the far bank. Below: the waterfront and the lighters'
 * steps, the factor's stone house, the Parián (the Chinese merchants' quarter
 * outside the walls), the stone north wall of Intramuros with the royal
 * treasury (caja real), the cathedral and its bell-tower, the Audiencia and
 * the arcade of the main square; in the south-west corner, the Archive annex
 * with its Pacific chart. East of the strait: junks at anchor, a pier, the
 * Moon Harbour customs house, a pagoda on the shore, and sampans on the sea.
 *
 * Layout (rows): 0–2 sky · 3–10 bay, Pasig, far bank; harbour · 11–14 quay ·
 * 15–17 factor's house, Parián shops; customs house · 18–23 Parián street,
 * the causeway across the strait (21–22) · 27–29 treasury, gate, cathedral,
 * Audiencia, arcade · 30–38 the main square · 40–41 annex wall, city houses ·
 * 42–51 annex and streets; sea and sampans in the east.
 *
 * ATTESTED (checked by web search during the build; verify before citing):
 * - Intramuros, the walled Spanish city of Manila, with its cathedral, the
 *   royal treasury (caja real) and the Audiencia; the Manila galleons sailed
 *   between Manila and Acapulco (start of the stone walls c. 1590: not
 *   re-confirmed during the build).
 * - The Parián, the Chinese merchants' quarter, set up in 1581 (sources
 *   disagree on whether the first one stood inside the walls or on the south
 *   bank of the Pasig; it was later outside the walls and was repeatedly
 *   burned and rebuilt).
 * - In 1567 the Ming court eased the maritime ban and allowed private
 *   overseas trade at Yuegang (Moon Harbour, Zhangzhou; Haicheng county).
 *   Yuegang junks typically called first at Manila, trading silk and
 *   porcelain for American silver brought by the galleons.
 * Not re-verified during the build (general accounts, treated as likely):
 *   lighters between the bay and the city up the Pasig, nipa-palm houses on
 *   the banks, stone-and-timber houses with tiled roofs, battened junk sails.
 *
 * INFERRED (illustrative, not attested for this place):
 * - The strait, the plank causeway and putting Fujian beside Manila are a
 *   stylisation; the layout of both towns is a composition, not a plan.
 * - The galleon is drawn as one long hull with three square-rigged masts;
 *   the junks' battened sails are drawn as square sails.
 * - The Parián's shops use the kit's Chinese timber-frame houses (red
 *   columns, grey tiles), which are older in style than Ming Fujian; signs,
 *   awnings and lanterns are illustrative.
 * - The bell-tower's small dome, the treasury's front, the warehouse's gable
 *   and the pagoda's form; the decree board is drawn as a board on an easel.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect } from '../format';

const W = 84;
const H = 55;

/* --------------------------------- ground ---------------------------------- */
const g = new GroundGrid(W, H, 'c');
g.rows(0, 3, ' ');
// the bay, the Pasig and its far bank; the strait; Moon Harbour; the open sea
g.rect(0, 3, 26, 8, '~');
g.rect(0, 3, 26, 3, 'W');
g.rect(26, 3, 26, 3, 'g');
g.rect(26, 6, 26, 5, '~');
g.rect(52, 3, 5, 33, '~');
g.rect(57, 3, 27, 7, '~');
g.rect(57, 3, 27, 2, 'W');
g.rect(52, 36, 32, 19, '~');
g.rect(52, 43, 32, 12, 'W');
// Manila waterfront: beach and stone quay
g.rect(0, 11, 12, 7, 's');
g.rect(0, 11, 12, 1, ':');
g.rect(12, 11, 40, 7, '#');
// the Parián street: beaten earth between the shops
g.rect(0, 21, 52, 9, 'c');
g.rect(17, 21, 35, 9, 'd');
g.ragged(25, 3, 'c', 1, 31);
g.replace(17, 21, 35, 9, 'c', 'd');
g.rect(16, 21, 2, 12, 'c');
// the causeway across the strait
g.rect(52, 24, 5, 2, 'w');
// the main square
g.rect(0, 33, 52, 10, 'c');
g.rect(8, 34, 36, 5, '#');
// the annex floor and the southern streets
g.rect(0, 45, 16, 10, 'w');
g.rect(16, 45, 36, 10, 'c');
// Moon Harbour: mudflats, pier, quay, houses, the shore
g.rect(57, 10, 27, 2, 'm');
g.rect(57, 10, 27, 1, ':');
g.rect(70, 5, 3, 5, 'w');
g.rect(57, 12, 27, 6, '#');
g.rect(57, 22, 27, 9, 'd');
g.rect(57, 34, 27, 2, 's');
g.rect(57, 31, 27, 3, 'g');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const GREY = '#aaa294';
const GREY2 = '#b8b0a2';
const LIME = '#d8d0c0';
const LIME2 = '#e2dccc';
const SILK = ['#b8302a', '#e8c860'];
const SILK2 = ['#2a6a5a', '#e8dcb0'];
const SILK3 = ['#c8902a', '#6a2a2a'];
const SILK4 = ['#7a2a5a', '#e8d8b8'];

const buildings: BuildingDef[] = [
  // the galleon's high stern castle and its forecastle, standing on the hull (a terrace in the bay)
  { id: 'galleon-stern', type: 'wall', kit: 'archive', x: 14, y: 6, w: 3, d: 1, h: 30, seed: 5, opts: { elev: 22, wall: '#7a4a2c', sconces: [0.2, 1.8] } },
  { id: 'galleon-bow', type: 'wall', kit: 'archive', x: 4, y: 6, w: 2, d: 1, h: 16, seed: 6, opts: { elev: 22, wall: '#7a4a2c' } },

  // nipa huts on the far bank of the Pasig
  { type: 'shed', kit: 'fustat', x: 28, y: 4, w: 3, d: 1, h: 22, seed: 1 },
  { type: 'shed', kit: 'fustat', x: 34, y: 4, w: 3, d: 1, h: 24, seed: 2 },
  { type: 'shed', kit: 'fustat', x: 41, y: 4, w: 4, d: 1, h: 22, seed: 3 },
  { type: 'shed', kit: 'fustat', x: 47, y: 4, w: 3, d: 1, h: 24, seed: 4 },

  // waterfront row: the factor's stone house, a warehouse; the Parián shops
  { id: 'factor-house', type: 'house', kit: 'port', x: 1, y: 18, w: 8, d: 3, h: 58, seed: 11, opts: { gableFront: false, door: 3, lamps: true, lit: 0.6 } },
  { type: 'warehouse', kit: 'port', x: 9, y: 18, w: 6, d: 3, h: 54, seed: 12, opts: { door: 3, lit: 0.4 } },
  { type: 'house', kit: 'han', x: 18, y: 18, w: 6, d: 3, h: 46, seed: 13, opts: { door: 2, lit: 0.8 } },
  { id: 'silk-shop', type: 'house', kit: 'han', x: 24, y: 18, w: 5, d: 3, h: 52, seed: 14, opts: { door: 2, lit: 0.9 } },
  { type: 'tower', kit: 'han', x: 30, y: 17, w: 3, d: 4, h: 70, seed: 15, opts: { storeys: 2, door: 1, lit: 0.8 } },
  { type: 'house', kit: 'han', x: 33, y: 18, w: 5, d: 3, h: 44, seed: 16, opts: { door: 2, wall: '#e8dcc4', lit: 0.8 } },
  { id: 'scale-shop', type: 'house', kit: 'han', x: 38, y: 18, w: 4, d: 3, h: 48, seed: 17, opts: { door: 1, lit: 0.8 } },
  { type: 'house', kit: 'han', x: 43, y: 18, w: 5, d: 3, h: 50, seed: 18, opts: { door: 2, wall: '#e0d4bc', lit: 0.8 } },
  { type: 'house', kit: 'han', x: 48, y: 18, w: 4, d: 3, h: 42, seed: 19, opts: { door: 1, lit: 0.7 } },

  // the north side of Intramuros, facing the main square
  { type: 'wall', kit: 'fustat', x: 0, y: 31, w: 6, d: 2, h: 50, seed: 21, opts: { crenel: true, wall: GREY } },
  { id: 'caja-real', type: 'house', kit: 'polis', x: 6, y: 30, w: 10, d: 3, h: 56, seed: 22, opts: { door: [3, 7], windows: 'sparse', wall: GREY2, lit: 0.6 } },
  { id: 'city-gate', type: 'wall', kit: 'fustat', x: 16, y: 31, w: 2, d: 2, h: 56, seed: 23, opts: { passage: [0, 1], crenel: true, lamps: true, wall: GREY } },
  { id: 'cathedral', type: 'house', kit: 'polis', x: 18, y: 29, w: 9, d: 4, h: 66, seed: 24, opts: { gableFront: true, door: 4, windows: 'sparse', wall: LIME, lit: 0.7 } },
  { id: 'bell-tower', type: 'minaret', kit: 'polis', x: 28, y: 31, w: 1, d: 1, h: 104, seed: 25, opts: { wall: LIME2 } },
  { id: 'audiencia', type: 'house', kit: 'polis', x: 30, y: 30, w: 10, d: 3, h: 56, seed: 26, opts: { door: 5, balcony: [2, 7], wall: LIME2, lit: 0.7 } },
  { id: 'arcade', type: 'stoa', kit: 'polis', x: 40, y: 31, w: 8, d: 2, h: 36, seed: 27 },
  { type: 'wall', kit: 'fustat', x: 48, y: 31, w: 4, d: 2, h: 50, seed: 28, opts: { crenel: true, wall: GREY } },

  // the annex's back wall and the city houses south of the square
  { id: 'annex', type: 'windows', kit: 'archive', x: 0, y: 43, w: 16, d: 2, h: 76, seed: 31, opts: { windowsAt: [1, 5.5, 10], sconces: [3.5, 8, 12.5], wall: '#3a2e3a' } },
  { type: 'house', kit: 'polis', x: 17, y: 42, w: 7, d: 3, h: 48, seed: 32, opts: { door: 3, balcony: [1, 5], wall: LIME, lit: 0.6 } },
  { type: 'house', kit: 'port', x: 25, y: 42, w: 6, d: 3, h: 52, seed: 33, opts: { gableFront: false, door: 2, lit: 0.6 } },
  { type: 'house', kit: 'polis', x: 32, y: 42, w: 6, d: 3, h: 44, seed: 34, opts: { door: 2, wall: LIME2, lit: 0.5 } },
  { type: 'house', kit: 'port', x: 39, y: 42, w: 7, d: 3, h: 54, seed: 35, opts: { gableFront: false, door: [2, 5], lit: 0.6 } },
  { type: 'house', kit: 'polis', x: 46, y: 42, w: 6, d: 3, h: 46, seed: 36, opts: { door: 3, balcony: [2], wall: LIME, lit: 0.5 } },
  // low houses on the southern lane
  { type: 'house', kit: 'polis', x: 17, y: 52, w: 8, d: 3, h: 38, seed: 37, opts: { door: 3, storeys: 1, wall: LIME2 } },
  { type: 'house', kit: 'polis', x: 27, y: 52, w: 7, d: 3, h: 36, seed: 38, opts: { door: 2, storeys: 1, wall: LIME } },
  { type: 'house', kit: 'polis', x: 36, y: 52, w: 8, d: 3, h: 38, seed: 39, opts: { door: 4, storeys: 1, wall: LIME2 } },
  { type: 'house', kit: 'polis', x: 45, y: 52, w: 7, d: 3, h: 36, seed: 40, opts: { door: 3, storeys: 1, wall: LIME } },

  // Moon Harbour: customs house, shops, the pagoda; houses facing the sea
  { type: 'house', kit: 'han', x: 57, y: 19, w: 3, d: 3, h: 40, seed: 51, opts: { door: 1, lit: 0.7 } },
  { id: 'customs-house', type: 'hall', kit: 'han', x: 60, y: 18, w: 10, d: 3, h: 54, seed: 52, opts: { door: 5, lit: 0.85 } },
  { type: 'house', kit: 'han', x: 71, y: 19, w: 5, d: 3, h: 44, seed: 53, opts: { door: 2, wall: '#e4d8c0', lit: 0.8 } },
  { id: 'pagoda', type: 'tower', kit: 'han', x: 78, y: 17, w: 4, d: 4, h: 118, seed: 54, opts: { storeys: 4, door: 2, lit: 0.7 } },
  { type: 'house', kit: 'han', x: 61, y: 31, w: 6, d: 2, h: 40, seed: 55, opts: { door: 3, lit: 0.7 } },
  { type: 'house', kit: 'han', x: 69, y: 31, w: 5, d: 2, h: 36, seed: 56, opts: { door: 2, wall: '#e4d8c0', lit: 0.7 } },
  { type: 'house', kit: 'han', x: 76, y: 31, w: 6, d: 2, h: 42, seed: 57, opts: { door: 3, lit: 0.7 } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  // the galleon at anchor: one long high-sided hull under three square-rigged masts
  { kind: 'boat', x: 7, y: 7, seed: 1, opts: { rig: 'square' } },
  { kind: 'boat', x: 11, y: 7, seed: 2, opts: { rig: 'square' } },
  // a junk and sampans in the bay and the Pasig, lighters at the steps
  { kind: 'boat', x: 21, y: 4, seed: 4, opts: { rig: 'square', flip: true } },
  { kind: 'boat', x: 31, y: 8, seed: 5, opts: { rig: 'skiff' } },
  { kind: 'boat', x: 44, y: 7, seed: 6, opts: { rig: 'skiff', flip: true } },
  { kind: 'boat', x: 22, y: 10, seed: 7, opts: { rig: 'skiff' } },
  { kind: 'boat', x: 39, y: 10, seed: 8, opts: { rig: 'skiff', flip: true } },
  // far bank palms
  { kind: 'palm', x: 27, y: 5, seed: 1 },
  { kind: 'palm', x: 32, y: 5, seed: 2 },
  { kind: 'palm', x: 38, y: 5, seed: 3 },
  { kind: 'palm', x: 46, y: 5, seed: 4 },
  { kind: 'palm', x: 51, y: 5, seed: 5 },
  // the waterfront: mooring posts, the lighters' steps with empty chests and rope
  { kind: 'mooring-post', x: 14, y: 11 },
  { kind: 'mooring-post', x: 26, y: 11 },
  { kind: 'mooring-post', x: 33, y: 11 },
  { kind: 'mooring-post', x: 46, y: 11 },
  { kind: 'crate', x: 36, y: 13, kit: 'port' },
  { kind: 'crate', x: 37, y: 13, kit: 'port' },
  { kind: 'basket', x: 38, y: 13 },
  { kind: 'barrel', x: 20, y: 13, kit: 'port' },
  { kind: 'bale', x: 28, y: 13, seed: 1 },
  { kind: 'sacks', x: 43, y: 13, seed: 1 },
  { kind: 'crane', x: 49, y: 13, kit: 'port' },
  { kind: 'palm', x: 1, y: 13, seed: 6 },
  { kind: 'palm', x: 10, y: 12, seed: 7 },
  { kind: 'boat', x: 4, y: 10, seed: 9, opts: { rig: 'skiff' } },
  { kind: 'lamp-post', x: 17, y: 12 },
  { kind: 'lamp-post', x: 41, y: 12 },

  // the factor's door and yard
  { kind: 'barrel', x: 10, y: 22, kit: 'port' },
  { kind: 'crate', x: 11, y: 22, kit: 'port' },
  { kind: 'desk', x: 7, y: 22, kit: 'archive', opts: { mess: 'messy' } },
  { kind: 'pot-plant', x: 1, y: 22 },
  { kind: 'palm', x: 14, y: 24, seed: 8 },
  { kind: 'lamp-post', x: 3, y: 26 },
  { kind: 'cart', x: 12, y: 26, seed: 1 },
  // the Parián street: silk awnings, porcelain crates, lanterns lit early
  { kind: 'stall', x: 21, y: 23, seed: 1, opts: { goods: 'cloth', awning: SILK } },
  { kind: 'stall', x: 27, y: 24, seed: 2, opts: { goods: 'cloth', awning: SILK2 } },
  { kind: 'stall', x: 35, y: 23, seed: 3, opts: { goods: 'pots', awning: SILK3 } },
  { kind: 'stall', x: 45, y: 23, seed: 4, opts: { goods: 'spice', awning: SILK4 } },
  { kind: 'scales', x: 40, y: 22 },
  { kind: 'crate', x: 41, y: 22, kit: 'port' },
  { kind: 'crate', x: 24, y: 26, kit: 'port' },
  { kind: 'crate', x: 25, y: 26, kit: 'port' },
  { kind: 'jars', x: 32, y: 22, seed: 1 },
  { kind: 'jars', x: 33, y: 26, seed: 2 },
  { kind: 'bale', x: 30, y: 25, seed: 2 },
  { kind: 'bale', x: 49, y: 25, seed: 3 },
  { kind: 'paper-lantern', x: 18, y: 22 },
  { kind: 'paper-lantern', x: 29, y: 22 },
  { kind: 'paper-lantern', x: 42, y: 22 },
  { kind: 'paper-lantern', x: 51, y: 22 },
  { kind: 'lantern-string', x: 18, y: 23, opts: { x2: 51, y2: 23, z: 46, sag: 12 } },
  { kind: 'lantern-string', x: 18, y: 26, opts: { x2: 50, y2: 25, z: 42, sag: 10 } },
  { kind: 'bunting', x: 19, y: 25, opts: { x2: 48, y2: 26, z: 52, sag: 14, colors: ['#b8302a', '#e8c860', '#2a6a5a', '#e8e0d0'] } },

  // before the treasury: the decree board, the counting table, the strongbox
  { kind: 'chalkboard', x: 5, y: 34, kit: 'archive' },
  { kind: 'reading-table', x: 10, y: 34, kit: 'archive' },
  { kind: 'scales', x: 12, y: 35 },
  { kind: 'crate', x: 14, y: 34, kit: 'port' },
  { kind: 'lamp-post', x: 2, y: 37 },
  // the square: fountain, palms, lamps, the Audiencia's chest, the bookseller's table
  { kind: 'well', x: 25, y: 37, seed: 1 },
  { kind: 'palm', x: 17, y: 38, seed: 9 },
  { kind: 'palm', x: 33, y: 38, seed: 10 },
  { kind: 'palm', x: 49, y: 38, seed: 11 },
  { kind: 'lamp-post', x: 20, y: 34 },
  { kind: 'lamp-post', x: 29, y: 35 },
  { kind: 'lamp-post', x: 40, y: 37 },
  { kind: 'map-chest', x: 36, y: 34, kit: 'archive' },
  { kind: 'stall', x: 44, y: 35, seed: 5, opts: { goods: 'books', awning: ['#3a3a5a', '#e8dcc0'] } },
  { kind: 'bench', x: 9, y: 39 },
  { kind: 'bench', x: 45, y: 40 },
  { kind: 'flowers', x: 22, y: 39 },
  { kind: 'pot-plant', x: 37, y: 35 },

  // the Archive annex: the great Pacific chart, the Atlas table, the lectern, shelves
  { kind: 'portal', x: 3, y: 47, kit: 'archive' },
  { kind: 'rug', x: 8, y: 52, opts: { color: '#2a4a7a', w: 9, d: 5 } },
  { kind: 'atlas-table', x: 8, y: 50, kit: 'archive' },
  { kind: 'lectern', x: 13, y: 49, kit: 'archive' },
  { kind: 'book-stack', x: 14, y: 49, kit: 'archive' },
  { kind: 'bookcase', x: 14, y: 53, kit: 'archive', opts: { h: 44 } },
  { kind: 'floor-lamp', x: 12, y: 47, kit: 'archive' },
  { kind: 'floor-lamp', x: 1, y: 53, kit: 'archive' },
  { kind: 'globe', x: 6, y: 47, kit: 'archive' },
  { kind: 'map-chest', x: 2, y: 52, kit: 'archive' },
  // the southern lane
  { kind: 'lamp-post', x: 21, y: 48 },
  { kind: 'lamp-post', x: 36, y: 48 },
  { kind: 'lamp-post', x: 50, y: 48 },
  { kind: 'cart', x: 28, y: 47, seed: 2 },
  { kind: 'palm', x: 43, y: 49, seed: 12 },
  { kind: 'barrel', x: 31, y: 48, kit: 'port' },
  { kind: 'pot-plant', x: 18, y: 46 },

  // Moon Harbour: junks at anchor, the pier, the customs board, crates and lanterns
  { kind: 'boat', x: 60, y: 6, seed: 10, opts: { rig: 'square' } },
  { kind: 'boat', x: 66, y: 8, seed: 11, opts: { rig: 'square', flip: true } },
  { kind: 'boat', x: 75, y: 7, seed: 12, opts: { rig: 'square' } },
  { kind: 'boat', x: 80, y: 4, seed: 13, opts: { rig: 'skiff', flip: true } },
  { kind: 'mooring-post', x: 69, y: 9 },
  { kind: 'mooring-post', x: 73, y: 9 },
  { kind: 'chalkboard', x: 67, y: 22, kit: 'archive' },
  { kind: 'crate', x: 59, y: 23, kit: 'port' },
  { kind: 'crate', x: 60, y: 24, kit: 'port' },
  { kind: 'bale', x: 73, y: 23, seed: 4 },
  { kind: 'bale', x: 74, y: 24, seed: 5 },
  { kind: 'jars', x: 77, y: 23, seed: 3 },
  { kind: 'scales', x: 62, y: 22 },
  { kind: 'paper-lantern', x: 58, y: 22 },
  { kind: 'paper-lantern', x: 70, y: 22 },
  { kind: 'paper-lantern', x: 77, y: 22 },
  { kind: 'stall', x: 72, y: 27, seed: 6, opts: { goods: 'fish', awning: SILK2 } },
  { kind: 'sacks', x: 62, y: 13, seed: 2, opts: { colors: ['#e8e0d0', '#c8b890', '#d8ccb0'] } },
  { kind: 'basket', x: 66, y: 13 },
  { kind: 'pine', x: 82, y: 24, seed: 1 },
  { kind: 'pine', x: 58, y: 29, seed: 2 },
  { kind: 'tree', x: 80, y: 28, seed: 3 },
  { kind: 'lantern-string', x: 57, y: 26, opts: { x2: 70, y2: 26, z: 44, sag: 9 } },
  { kind: 'shrub', x: 67, y: 29, seed: 1 },
  // the shore and sampans on the sea
  { kind: 'boat', x: 60, y: 37, seed: 14, opts: { rig: 'skiff' } },
  { kind: 'boat', x: 70, y: 39, seed: 15, opts: { rig: 'square', flip: true } },
  { kind: 'boat', x: 79, y: 37, seed: 16, opts: { rig: 'skiff', flip: true } },
  { kind: 'boat', x: 65, y: 47, seed: 17, opts: { rig: 'square' } },
  { kind: 'boat', x: 76, y: 50, seed: 18, opts: { rig: 'skiff' } },
  { kind: 'rock', x: 58, y: 35 },
  { kind: 'rock', x: 75, y: 35 },
  { kind: 'mooring-post', x: 66, y: 35 },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 5, y: 50 },
  'archive-door': { x: 3, y: 48 },
  'atlas-table': { x: 8, y: 52 },
  lectern: { x: 12, y: 50 },
  'treasury-desk': { x: 10, y: 35, wander: { x: 8, y: 35, w: 5, h: 2 } },
  strongroom: { x: 14, y: 35 },
  'decree-board': { x: 6, y: 35 },
  'audiencia-chest': { x: 35, y: 35 },
  bookseller: { x: 44, y: 37 },
  riverbank: { x: 26, y: 12, wander: { x: 22, y: 12, w: 7, h: 2 } },
  'lighter-steps': { x: 36, y: 12 },
  'factor-house': { x: 5, y: 22, wander: { x: 3, y: 22, w: 4, h: 2 } },
  'factor-desk': { x: 8, y: 23 },
  'silk-stall': { x: 26, y: 22, wander: { x: 24, y: 22, w: 4, h: 1 } },
  'scale-shop': { x: 39, y: 23 },
  'junk-deck': { x: 71, y: 6 },
  'customs-house': { x: 65, y: 22, wander: { x: 63, y: 22, w: 4, h: 2 } },
  'tax-board': { x: 68, y: 23 },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // sky and far bank
  { x: 0, y: 0, w: 84, h: 3 },
  { x: 26, y: 3, w: 26, h: 3 },
  // hidden behind the waterfront row (lanes at x 15–17, 29, 42)
  { x: 0, y: 15, w: 15, h: 3 },
  { x: 18, y: 15, w: 11, h: 3 },
  { x: 30, y: 13, w: 3, h: 5 },
  { x: 33, y: 15, w: 9, h: 3 },
  { x: 43, y: 15, w: 9, h: 3 },
  // hidden behind the wall, the treasury, the cathedral and the Audiencia (the gate stays open)
  { x: 0, y: 27, w: 16, h: 4 },
  { x: 18, y: 26, w: 34, h: 5 },
  // hidden behind the annex wall and the city houses (lanes at x 16, 24, 31, 38, 45)
  { x: 0, y: 40, w: 16, h: 3 },
  { x: 17, y: 40, w: 7, h: 2 },
  { x: 25, y: 40, w: 6, h: 2 },
  { x: 32, y: 40, w: 6, h: 2 },
  { x: 39, y: 40, w: 6, h: 2 },
  { x: 46, y: 40, w: 6, h: 2 },
  // behind the low southern houses
  { x: 17, y: 50, w: 35, h: 2 },
  // Moon Harbour: behind the customs row and the shore houses
  { x: 57, y: 15, w: 27, h: 3 },
  { x: 60, y: 29, w: 24, h: 2 },
];
// the pier from the quay out to the junk stays open
const open: Rect[] = [{ x: 70, y: 15, w: 1, h: 3 }];

const extras: Extra[] = [
  { kind: 'dog', x: 33, y: 25, wander: 3 },
  { kind: 'cat', x: 47, y: 24, wander: 2 },
  { kind: 'pigeon', x: 23, y: 36, wander: 1 },
  { kind: 'pigeon', x: 27, y: 35, wander: 1 },
  { kind: 'pigeon', x: 30, y: 39, wander: 1 },
  { kind: 'goat', x: 6, y: 13, wander: 2 },
  { kind: 'dog', x: 76, y: 25, wander: 2 },
  { kind: 'pigeon', x: 64, y: 25, wander: 1 },
  { kind: 'cat', x: 40, y: 47, wander: 2 },
];

export default defineMap({
  id: 'age09-silver-ship',
  name: 'Manila and Moon Harbour, 1630s',
  w: W,
  h: H,
  style: 'port',
  time: 'dusk',
  seed: 1630,
  ground,
  // the galleon's high wooden hull, standing in the bay (its masts are the three rigs on deck)
  terraces: [{ x: 4, y: 6, w: 13, d: 2, h: 22, face: 'wood', top: 'wood' }],
  buildings,
  props,
  lights: [
    { x: 8, y: 51, z: 20, r: 100, color: '#6ac8ff', i: 0.5, flicker: 0.05 },
    { x: 17, y: 33.5, z: 18, r: 60, color: '#ffb060', i: 0.5, flicker: 0.1 },
  ],
  anchors,
  collision: { block, open },
  sketch: {
    'caja-real': [{ x: 4, y: 30, w: 12, h: 8 }],
    waterfront: [{ x: 0, y: 3, w: 52, h: 12 }],
    parian: [{ x: 17, y: 18, w: 35, h: 9 }],
    'moon-harbour': [{ x: 57, y: 3, w: 27, h: 30 }],
    ocean: [{ x: 0, y: 43, w: 16, h: 12 }],
  },
  backdrop: {
    horizon: 48,
    sky: ['#4a3a6a', '#a8606a', '#f09858', '#ffd088'],
    layers: [
      { kind: 'mountains', parallax: 0.08, color: '#6a5070' },
      { kind: 'hills', parallax: 0.2, color: '#4a3a52' },
    ],
  },
  atmosphere: { particles: ['motes', 'fireflies'], density: 1.2, haze: '#f0a868', clouds: true },
  palette: { grade: '#ffb050', gradeAmt: 0.17, lift: '#2a1a30', water: ['#2a2a3a', '#5a5048', '#d8a868'] },
  extras,
});
