/**
 * Deir el-Medina and western Thebes in year 29 of Ramesses III (c. 1157 BCE),
 * as the Archive reconstructs it for "Eighteen Days Hungry": the walled
 * workmen's village in its desert valley, its one narrow street of
 * whitewashed houses, the tomb chapels with their small pyramids on the
 * slopes, the path over the hill towards the Valley of the Kings with the
 * crew's huts and a guard wall on the saddle; below, on the desert edge, the
 * mortuary temples (Medinet Habu's high gate, the rear wall of the temple of
 * Thutmose III where the crew sat down, the Ramesseum's vaulted storerooms),
 * then fields, palms and the Nile. Hard winter light.
 *
 * Layout (rows): 0–4 sky · 5–10 the saddle (crew huts, guard wall) · 11–16
 * the slope with tomb chapels · 17–36 the valley and the village (street on
 * rows 22–23) · 37–46 the temples on the desert edge · 47–55 fields, the
 * riverbank and the Nile. The top of the map is west, so north (the gate,
 * the Valley of the Kings path, the vizier's office) lies to the right.
 *
 * Attested (checked by web search for this map):
 * - A planned, walled village of deep narrow houses on a long street; four to
 *   five rooms with niches; stairs to the roof (some 68 houses at its peak).
 * - The workmen's tomb chapels with small pyramids above them.
 * - Medinet Habu's Eastern High Gate imitates a Syrian migdol, set in a great
 *   mud-brick girdle wall (reported as about 18 m high).
 * - Barrel-vaulted mud-brick storerooms and granaries behind the Ramesseum.
 * - The crew's protest in year 29 included sitting down behind the temple of
 *   Thutmose III (the investigation's source base).
 * Inferred (illustrative):
 * - Whitewash and red-painted door frames, roof clutter, window placement
 *   and the portico offices are plausible, not drawn from one house.
 * - The cutaway house (front room with its painted platform, the storage
 *   room and the grinding room) opens one house to view; its plan is
 *   simplified from the typical Deir el-Medina house.
 * - Distances and orientations are heavily compressed: the temples stand in
 *   a row below the village, and the vizier's office (whose location the
 *   sources do not show) is a sketch at the map's edge.
 * - Relief subjects are generic (a smiting king, chariots); colours are
 *   illustrative traces.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect, type LightDef } from '../format';
import '../kit/ext-shared';
import '../kit/ext-gobekli';
import '../kit/ext-egypt';

const W = 84;
const H = 56;
const VAL = 16; // the valley floor and the village
const SLOPE = 32; // the slope with the tomb chapels
const SADDLE = 48; // the saddle on the path to the Valley of the Kings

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
const g = new GroundGrid(W, H, 's');
g.rows(0, 5, ' ');
// the hills: bare rock and scree
for (let y = 5; y < 17; y++) for (let x = 0; x < W; x++) g.set(x, y, vnoise(x, y, 4, 1) > 0.72 ? 'o' : vnoise(x, y, 5, 7) > 0.55 ? 's' : 'r');
// the valley: desert sand and gravel
for (let y = 17; y < 37; y++) for (let x = 0; x < W; x++) g.set(x, y, vnoise(x, y, 5, 2) > 0.68 ? 'd' : vnoise(x, y, 4, 3) > 0.78 ? 'o' : 's');
// paths: up the slopes to the saddle, down from the gate to the plain
for (let y = 5; y < 17; y++) for (let x = 56; x < 72; x++) if (Math.abs(x - (60.5 + (16 - y) * 0.5)) < 1.3) g.set(x, y, 'd');
for (let y = 24; y < 37; y++) for (let x = 58; x < 78; x++) if (Math.abs(x - (61 + (y - 24) * 1.0)) < 1.6) g.set(x, y, 'd');
// the village street, and the floor of the cutaway house
g.rect(15, 22, 43, 2, 'd');
g.rect(58, 22, 6, 2, 'd');
g.rect(28, 18, 8, 3, '.');
// the desert edge and the temple forecourts
for (let y = 37; y < 47; y++) for (let x = 0; x < W; x++) g.set(x, y, vnoise(x, y, 4, 4) > 0.6 ? 'd' : 's');
g.rect(0, 43, 30, 4, 'd');
g.rect(48, 43, 28, 3, 'd');
// fields, a canal, palms, the riverbank and the Nile
for (let y = 47; y < 52; y++) for (let x = 0; x < W; x++) g.set(x, y, vnoise(x, y, 3, 5) > 0.55 ? 'g' : 'f');
g.rect(0, 47, W, 1, '~');
for (const bx of [12, 40, 66]) g.rect(bx, 47, 2, 1, 'd');
g.rect(0, 52, W, 1, ':');
for (let x = 0; x < W; x++) if (hash(x, 4, 4) > 0.5) g.set(x, 52, '|');
g.rect(0, 53, W, 3, '~');
g.rect(0, 55, W, 1, 'W');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const V = { elev: VAL };
const S = { elev: SLOPE };
const D = { elev: SADDLE };
const house = (x: number, w: number, h: number, seed: number, opts: Record<string, unknown> = {}): BuildingDef => ({ type: 'egypt-house', x, y: 19, w, d: 3, h, seed, opts: { ...V, ...opts } });
const back = (x: number, w: number, seed: number, opts: Record<string, unknown> = {}): BuildingDef => ({ type: 'egypt-house', x, y: 25, w, d: 2, h: 20, seed, opts: { ...V, door: 'none', ...opts } });
const lowWall = (x: number, y: number, w: number, d: number, h: number, seed: number): BuildingDef => ({ type: 'mud-wall', x, y, w, d, h, seed, opts: { white: true, top: 6, ...V } });
const buildings: BuildingDef[] = [
  // the saddle: crew huts and a guard wall across the path
  { type: 'stone-house', x: 70, y: 6, w: 4, d: 2, h: 18, seed: 1, opts: { door: 1, wall: '#c8b898', roofColor: '#a89070', ...D } },
  { type: 'stone-house', x: 75, y: 5, w: 4, d: 2, h: 16, seed: 2, opts: { door: 2, wall: '#c0b090', roofColor: '#a08868', ...D } },
  { type: 'stone-house', x: 79, y: 7, w: 4, d: 2, h: 18, seed: 3, opts: { door: 1, smoke: true, wall: '#c8b898', roofColor: '#a89070', ...D } },
  { id: 'guard-wall', type: 'drystone', x: 58, y: 9, w: 6, d: 1, h: 14, seed: 4, opts: { color: '#b8a888', ...D } },
  { type: 'drystone', x: 66, y: 9, w: 3, d: 1, h: 14, seed: 5, opts: { color: '#b8a888', ...D } },
  { type: 'stone-house', x: 61, y: 6, w: 3, d: 2, h: 16, seed: 6, opts: { door: 1, wall: '#c0b090', ...D } },
  // tomb chapels with small pyramids on the slopes
  { type: 'tomb-chapel', x: 3, y: 7, w: 4, d: 2, h: 26, seed: 11, opts: D },
  { type: 'tomb-chapel', x: 14, y: 6, w: 3, d: 2, h: 22, seed: 12, opts: D },
  { type: 'tomb-chapel', x: 30, y: 7, w: 4, d: 2, h: 24, seed: 13, opts: D },
  { type: 'tomb-chapel', x: 44, y: 6, w: 3, d: 2, h: 22, seed: 14, opts: D },
  { type: 'tomb-chapel', x: 8, y: 12, w: 4, d: 2, h: 26, seed: 15, opts: S },
  { type: 'tomb-chapel', x: 20, y: 12, w: 4, d: 2, h: 28, seed: 16, opts: S },
  { type: 'tomb-chapel', x: 26, y: 11, w: 3, d: 2, h: 22, seed: 17, opts: S },
  { type: 'tomb-chapel', x: 37, y: 12, w: 4, d: 2, h: 26, seed: 18, opts: S },
  { type: 'tomb-chapel', x: 45, y: 11, w: 3, d: 2, h: 24, seed: 19, opts: S },
  // the village: north row (facades on the street)
  house(15, 4, 38, 21, { door: 1 }),
  { id: 'scribe-house', ...house(19, 5, 42, 22, { door: 2, shade: true }) },
  house(24, 4, 36, 23, { door: 2 }),
  // the cutaway house: low walls, rooms open to view
  lowWall(28, 17, 8, 1, 14, 31),
  lowWall(28, 19, 1, 1, 10, 32),
  lowWall(30, 19, 3, 1, 10, 33),
  lowWall(34, 19, 2, 1, 10, 34),
  lowWall(31, 18, 1, 1, 10, 35),
  lowWall(28, 21, 3, 1, 12, 36),
  lowWall(33, 21, 3, 1, 12, 37),
  house(36, 5, 44, 24, { door: 2, shade: true }),
  house(41, 4, 38, 25, { door: 1 }),
  house(45, 5, 42, 26, { door: 3 }),
  house(50, 4, 40, 27, { door: 2, shade: true }),
  house(54, 4, 36, 28, { door: 1 }),
  // the village: south row (roofs seen from the street, backs outside)
  back(15, 5, 41),
  back(20, 4, 42),
  back(24, 6, 43, { shade: true }),
  back(30, 5, 44),
  back(35, 4, 45),
  back(39, 6, 46, { shade: true }),
  back(45, 5, 47),
  back(50, 4, 48),
  back(54, 4, 49),
  // the enclosure wall's ends and the north gate
  { type: 'mud-wall', x: 14, y: 18, w: 1, d: 9, h: 26, seed: 51, opts: V },
  { id: 'gate-n', type: 'mud-wall', x: 58, y: 18, w: 2, d: 4, h: 28, seed: 52, opts: V },
  { id: 'gate-s', type: 'mud-wall', x: 58, y: 24, w: 2, d: 3, h: 28, seed: 53, opts: V },
  // chapels in the valley below the village
  { type: 'tomb-chapel', x: 3, y: 26, w: 4, d: 2, h: 24, seed: 54, opts: V },
  { type: 'tomb-chapel', x: 8, y: 29, w: 3, d: 2, h: 22, seed: 55, opts: V },
  // Medinet Habu: the first pylon rising behind the migdol gate and the girdle wall
  { id: 'mh-pylon', type: 'pylon', x: 6, y: 37, w: 10, d: 2, h: 92, seed: 61, opts: { style: 'pylon', flags: 2 } },
  { id: 'mh-wall-w', type: 'mud-wall', x: 0, y: 40, w: 6, d: 2, h: 56, seed: 62 },
  { id: 'mh-gate', type: 'pylon', x: 6, y: 40, w: 10, d: 2, h: 70, seed: 63, opts: { style: 'migdol' } },
  { id: 'mh-wall-e', type: 'mud-wall', x: 16, y: 40, w: 4, d: 2, h: 56, seed: 64 },
  // the office of the mayor of western Thebes (a portico court)
  { id: 'mayor-office', type: 'egypt-house', x: 21, y: 43, w: 6, d: 2, h: 34, seed: 65, opts: { portico: 4, door: 3 } },
  // the temple of Menkheperre (Thutmose III): its stone rear wall, mud-brick enclosure
  { id: 'thutmose-pylon', type: 'pylon', x: 33, y: 36, w: 10, d: 2, h: 66, seed: 70, opts: { style: 'pylon', flags: 1, color: '#c8aa80' } },
  { type: 'mud-wall', x: 28, y: 39, w: 3, d: 2, h: 34, seed: 71 },
  { id: 'thutmose', type: 'mud-wall', x: 31, y: 39, w: 14, d: 2, h: 42, seed: 72, opts: { stone: true } },
  { type: 'mud-wall', x: 45, y: 39, w: 3, d: 2, h: 34, seed: 73 },
  // the Ramesseum's vaulted storerooms
  { id: 'magazines-a', type: 'magazine', x: 51, y: 38, w: 12, d: 3, h: 34, seed: 81, opts: { n: 4 } },
  { id: 'magazines-b', type: 'magazine', x: 63, y: 39, w: 9, d: 2, h: 30, seed: 82, opts: { n: 3, open: 1 } },
  { type: 'mud-wall', x: 49, y: 39, w: 2, d: 2, h: 30, seed: 83 },
  // the vizier's office, far to the north (stays a sketch)
  { id: 'vizier', type: 'egypt-house', x: 76, y: 40, w: 7, d: 2, h: 36, seed: 91, opts: { portico: 5, door: 3 } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  // the saddle and the slopes
  { kind: 'rock', x: 56, y: 6 },
  { kind: 'rock', x: 81, y: 9, seed: 2 },
  { kind: 'jars', x: 74, y: 8, seed: 1 },
  { kind: 'basket', x: 72, y: 8 },
  { kind: 'boulder', x: 51, y: 7 },
  { kind: 'boulder', x: 22, y: 9, seed: 2 },
  { kind: 'rock', x: 38, y: 9, seed: 3 },
  { kind: 'rock', x: 10, y: 15, seed: 4 },
  { kind: 'rock', x: 33, y: 15, seed: 5 },
  { kind: 'boulder', x: 49, y: 14, seed: 3 },
  { kind: 'jars', x: 24, y: 14, seed: 2 },
  // the street: the scribe's flakes, the bench, the apprentice's doorstep, the lectern
  { kind: 'basket', x: 18, y: 22 },
  { kind: 'jars', x: 23, y: 22, seed: 3 },
  { kind: 'bench', x: 26, y: 23 },
  { kind: 'basket', x: 47, y: 22, seed: 2 },
  { kind: 'jars', x: 53, y: 22, seed: 4 },
  { kind: 'lectern', x: 57, y: 23, kit: 'archive' },
  // inside the cutaway house: the painted platform, the grinding stone, the grain jars
  { kind: 'platform', x: 34, y: 20 },
  { kind: 'basket', x: 29, y: 20, seed: 3 },
  { kind: 'quern', x: 28, y: 18 },
  { kind: 'mat', x: 29, y: 18 },
  { kind: 'jars', x: 34, y: 18, seed: 5 },
  { kind: 'jars', x: 35, y: 18, seed: 6 },
  // outside the gate: the water jars, the Atlas niche, Vance's camp table
  { kind: 'jars', x: 63, y: 22, seed: 7 },
  { kind: 'jars', x: 64, y: 23, seed: 8 },
  { kind: 'archive-lantern', x: 61, y: 20, opts: { style: 'ledge' } },
  { kind: 'desk', x: 61, y: 26, kit: 'archive', opts: { mess: 'study' } },
  { kind: 'chair', x: 61, y: 27, kit: 'archive' },
  { kind: 'book-stack', x: 63, y: 26, kit: 'archive' },
  { kind: 'portal', x: 67, y: 19, kit: 'archive' },
  // the slope of written flakes
  { kind: 'flakes', x: 68, y: 31, opts: { w: 8, d: 4 } },
  { kind: 'flakes', x: 74, y: 28, opts: { w: 5, d: 3 } },
  { kind: 'rock', x: 71, y: 33, seed: 6 },
  { kind: 'basket', x: 65, y: 29, seed: 4 },
  // the valley
  { kind: 'boulder', x: 2, y: 22 },
  { kind: 'rock', x: 10, y: 33, seed: 7 },
  { kind: 'rock', x: 47, y: 31, seed: 8 },
  { kind: 'boulder', x: 25, y: 33, seed: 4 },
  { kind: 'rock', x: 37, y: 30, seed: 9 },
  { kind: 'shrub', x: 52, y: 33, seed: 1 },
  { kind: 'shrub', x: 19, y: 30, seed: 2 },
  // Medinet Habu: the Archive's vitrine before the gate
  { kind: 'vitrine', x: 3, y: 44, opts: { contents: 'papyrus', cloth: '#5a2a2a' } },
  { kind: 'palm', x: 18, y: 45, seed: 1 },
  { kind: 'jars', x: 27, y: 46, seed: 9 },
  // the crew sitting behind the temple of Thutmose III
  { kind: 'sitters', x: 33, y: 42, opts: { n: 5, w: 4 } },
  { kind: 'sitters', x: 39, y: 42, seed: 2, opts: { n: 4, w: 3, jar: true } },
  { kind: 'sitters', x: 43, y: 42, seed: 3, opts: { n: 3, w: 3 } },
  { kind: 'jars', x: 30, y: 42, seed: 10 },
  // the Ramesseum: sacks before the open store
  { kind: 'sacks', x: 67, y: 42, opts: { colors: ['#d8c088', '#c8b078', '#e0c898'] } },
  { kind: 'sacks', x: 68, y: 42, seed: 2, opts: { colors: ['#d8c088', '#c8b078', '#e0c898'] } },
  { kind: 'scales', x: 70, y: 42, kit: 'polis' },
  // the vizier's palms
  { kind: 'palm', x: 75, y: 44, seed: 2 },
  { kind: 'palm', x: 83, y: 45, seed: 3 },
  // fields, palms along the canal, the riverbank
  { kind: 'palm', x: 4, y: 48, seed: 4 },
  { kind: 'palm', x: 13, y: 49, seed: 5 },
  { kind: 'palm', x: 26, y: 48, seed: 6 },
  { kind: 'palm', x: 34, y: 50, seed: 7 },
  { kind: 'palm', x: 47, y: 48, seed: 8 },
  { kind: 'palm', x: 58, y: 49, seed: 9 },
  { kind: 'palm', x: 71, y: 48, seed: 10 },
  { kind: 'palm', x: 80, y: 50, seed: 11 },
  { kind: 'haystack', x: 20, y: 50, kit: 'neolithic' },
  { kind: 'haystack', x: 63, y: 51, kit: 'neolithic', seed: 2 },
  { kind: 'reeds', x: 9, y: 52 },
  { kind: 'reeds', x: 30, y: 52, seed: 2 },
  { kind: 'reeds', x: 52, y: 52, seed: 3 },
  { kind: 'reeds', x: 76, y: 52, seed: 4 },
  { kind: 'boat', x: 18, y: 54, opts: { rig: 'square' } },
  { kind: 'boat', x: 44, y: 54, seed: 2, opts: { rig: 'reed', flip: true } },
  { kind: 'boat', x: 66, y: 54, seed: 3, opts: { rig: 'square', flip: true } },
  { kind: 'mooring-post', x: 41, y: 52 },
  { kind: 'reeds', x: 6, y: 46, seed: 5 },
  { kind: 'reeds', x: 33, y: 46, seed: 6 },
  { kind: 'reeds', x: 58, y: 46, seed: 7 },
  { kind: 'rock', x: 15, y: 9, seed: 10 },
  { kind: 'boulder', x: 41, y: 8, seed: 5 },
  { kind: 'rock', x: 3, y: 14, seed: 11 },
  { kind: 'boulder', x: 29, y: 15, seed: 6 },
  { kind: 'rock', x: 55, y: 10, seed: 12 },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 62, y: 24 },
  'archive-door': { x: 67, y: 20 },
  'village-gate': { x: 60, y: 23 },
  'canon-lectern': { x: 56, y: 23 },
  'vance-desk': { x: 62, y: 27.6 },
  'scribe-house': { x: 21, y: 22, wander: { x: 19, y: 22, w: 4, h: 1 } },
  'workman-bench': { x: 28, y: 23, wander: { x: 25, y: 22, w: 4, h: 1 } },
  'workman-house': { x: 31, y: 20 },
  'storage-jars': { x: 33, y: 18 },
  'grinding-room': { x: 29, y: 18 },
  'apprentice-step': { x: 46, y: 22 },
  'water-point': { x: 64, y: 24.4, wander: { x: 62, y: 24, w: 4, h: 1 } },
  'ostraca-dump': { x: 66, y: 31 },
  'tomb-path': { x: 62, y: 13, wander: { x: 60, y: 12, w: 4, h: 3 } },
  'guard-post': { x: 64, y: 11 },
  'thutmose-temple': { x: 37, y: 43, wander: { x: 32, y: 43, w: 12, h: 1 } },
  'ramesseum-granary': { x: 59, y: 42 },
  'medinet-habu': { x: 11, y: 43 },
  'mayor-office': { x: 24, y: 46, wander: { x: 22, y: 45, w: 4, h: 2 } },
  'archive-case': { x: 3, y: 45 },
  'lantern-niche': { x: 61, y: 21 },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // behind the village's north row, and the strip the south row's roofs cover
  { x: 14, y: 17, w: 14, h: 2 },
  { x: 36, y: 17, w: 22, h: 2 },
  { x: 15, y: 24, w: 43, h: 1 },
  // behind the temples on the desert edge
  { x: 0, y: 32, w: 21, h: 5 },
  { x: 0, y: 37, w: 20, h: 3 },
  { x: 28, y: 36, w: 20, h: 3 },
  { x: 49, y: 36, w: 23, h: 2 },
  // the river
  { x: 0, y: 52, w: W, h: 1 },
];

const lights: LightDef[] = [];

const extras: Extra[] = [
  { kind: 'donkey', x: 65, y: 25, dir: 'left' },
  { kind: 'donkey', x: 24, y: 47, dir: 'right' },
  { kind: 'goat', x: 12, y: 31, wander: 3 },
  { kind: 'goat', x: 14, y: 32, wander: 3 },
  { kind: 'dog', x: 40, y: 23, wander: 3 },
  { kind: 'cat', x: 50, y: 23, wander: 2 },
  { kind: 'pigeon', x: 44, y: 46, wander: 2 },
  { kind: 'pigeon', x: 45, y: 45, wander: 2 },
  { kind: 'pigeon', x: 36, y: 49, wander: 2 },
  { kind: 'goat', x: 54, y: 48, wander: 3 },
];

export default defineMap({
  id: 'age03-deir-el-medina',
  name: 'Deir el-Medina, c. 1157 BCE',
  w: W,
  h: H,
  style: 'mesopotamia',
  time: 'day',
  seed: 1157,
  ground,
  terraces: [
    { x: 0, y: 5, w: W, d: 6, h: SADDLE, face: 'rock' },
    { x: 0, y: 11, w: W, d: 6, h: SLOPE, face: 'rock' },
    { x: 0, y: 17, w: W, d: 20, h: VAL, face: 'rock' },
  ],
  stairs: [
    { x: 72, y: 35, w: 3, d: 2, from: 0, to: VAL, dir: 'n', material: 'stone' },
    { x: 60, y: 15, w: 2, d: 2, from: VAL, to: SLOPE, dir: 'n', material: 'stone' },
    { x: 64, y: 9, w: 2, d: 2, from: SLOPE, to: SADDLE, dir: 'n', material: 'stone' },
  ],
  buildings,
  props,
  lights,
  anchors,
  collision: { block },
  sketch: {
    'region-village': [{ x: 14, y: 17, w: 46, h: 11 }],
    'region-guard-posts': [{ x: 56, y: 4, w: 28, h: 7 }],
    'region-ramesseum': [{ x: 48, y: 37, w: 26, h: 9 }],
    'region-medinet-habu': [{ x: 0, y: 36, w: 28, h: 11 }],
    'region-riverbank': [{ x: 0, y: 50, w: W, h: 6 }],
    'region-vizier-office': [{ x: 75, y: 37, w: 9, h: 10 }],
  },
  backdrop: {
    horizon: 34,
    sky: ['#6a94c8', '#88acd4', '#b4cce0', '#e0dcc8'],
    layers: [
      { kind: 'mountains', parallax: 0.12, color: '#c8b498' },
      { kind: 'hills', parallax: 0.3, color: '#d4b890' },
    ],
  },
  palette: { ambient: '#fff2e0', grade: '#ffd090', gradeAmt: 0.12, water: ['#2a4a5a', '#3a6a78', '#7aa0a8'] },
  atmosphere: { particles: ['dust'], density: 0.6, haze: '#f0e0c0' },
  extras,
});
