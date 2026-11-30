/**
 * Göbekli Tepe ("Potbelly Hill"), on the limestone ridge north-east of
 * Şanlıurfa, as the Archive reconstructs it for "Potbelly Hill": the
 * excavated round enclosures with their T-pillars under the modern membrane
 * shelter, the plateau quarry and cisterns behind, the later rectangular
 * buildings and troughs on the slope, the dig's tents and guard's hut, and
 * the dry plain below, in hard late-afternoon sun.
 *
 * Layout (rows): 0–4 sky · 5–11 the bare limestone plateau (quarry, carver's
 * yard, cisterns) · 18–32 the main excavation under the shelter (Enclosures
 * C, B, A and D) · 33–39 the slope (rectangular buildings, troughs, the
 * modern camp) · 40 the ridge edge · 41–51 the plain. North is north.
 *
 * Attested (checked by web search for this map):
 * - Four Layer III enclosures (A–D) in the main excavation area; B, C and D
 *   curvilinear, with T-shaped pillars set in stone walls with benches.
 * - The two central pillars of Enclosure D carry arms, hands and belts; P18
 *   appears to carry a fox under its arm; P43 has animals including a fox,
 *   a scorpion and birds. Layer II rectangular buildings have smaller T-pillars
 *   (about 1.5 m) and fewer reliefs.
 * - Two permanent membrane shelters were begun in 2016, one over the main
 *   excavation area (Enclosures A–D).
 * - An unfinished pillar lies in the plateau quarry; rock-cut cisterns and
 *   channels on the plateau (as the investigation describes).
 * Inferred (illustrative):
 * - The enclosures' sizes, spacing and relative positions are compressed
 *   for play; pillar counts, heights (scaled down) and motifs are generic.
 * - The shelter's structure (columns, struts, wave profile) is a stand-in,
 *   not the built design.
 * - Tents, the hut, the plan table, boardwalks and Archive posts are props.
 * - People of c. 9000 BCE (the carver, the grinder, the cooking fires and the
 *   plain camps) share the scene with the present-day dig, as in the
 *   investigation; their dress and the hide tents are reconstructions.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect, type LightDef } from '../format';
import '../kit/ext-shared';
import '../kit/ext-gobekli';

const W = 72;
const H = 52;
const HILL = 16;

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
// the plateau: bedrock with gravel and dry grass in its hollows
g.rect(0, 5, W, 8, 'r');
for (let y = 5; y < 13; y++) for (let x = 0; x < W; x++) {
  const n = vnoise(x, y, 3, 3);
  if (n > 0.74) g.set(x, y, 'y');
  else if (n < 0.24) g.set(x, y, 'o');
}
// the mound: dusty earth and dry grass
for (let y = 13; y < 41; y++) for (let x = 0; x < W; x++) {
  const n = vnoise(x, y, 6, 4);
  g.set(x, y, n > 0.68 ? 'y' : n < 0.24 ? 'd' : '.');
}
// under the shelter's northern fabric: bare spoil
g.rect(12, 13, 51, 5, '.');
// the excavation under the shelter: spoil and gravel, bedrock floors in the enclosures
g.rect(12, 18, 51, 15, '.');
for (let y = 18; y < 33; y++) for (let x = 12; x < 63; x++) if (vnoise(x, y, 3, 6) > 0.7) g.set(x, y, 'o');
const enclosureFloor = (cx: number, cy: number, rx: number, ry: number) => {
  for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) for (let x = Math.ceil(cx - rx); x <= cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1) g.set(x, y, 'r');
};
enclosureFloor(19, 25, 6, 5);
enclosureFloor(31, 22, 4, 3);
enclosureFloor(31, 29, 4, 2.5);
enclosureFloor(46, 25, 7, 5);
// the path up from the plain
for (let y = 33; y < H; y++) for (let x = 33; x < 39; x++) if (Math.abs(x - 35.5 - Math.sin(y * 0.4) * 0.8) < 1.6) g.set(x, y, 'd');
// the plain: late-summer gold, stubble and dust
for (let y = 41; y < H; y++) for (let x = 0; x < W; x++) {
  if (g.get(x, y) === 'd') continue;
  const n = vnoise(x, y, 6, 5);
  g.set(x, y, n > 0.62 ? '.' : n < 0.25 ? 'd' : 'y');
}
// threshing / grinding floor and trough yard: packed earth
g.rect(14, 37, 6, 3, '.');
g.rect(22, 35, 9, 4, '.');
const ground = g.build();

/* -------------------------- enclosures (generator) ------------------------- */
const buildings: BuildingDef[] = [];
const props: PropDef[] = [];
const block: Rect[] = [];
const MOTIFS = ['fox', 'boar', 'snake', 'bird', 'none', 'scorpion', 'fox', 'bird'];
function enclosure(cx: number, cy: number, rx: number, ry: number, seed: number, centre: PropDef['opts'][], opts: { pillars?: number; outer?: boolean; gapS?: boolean } = {}) {
  const wallOpts = { color: '#9a8c72', bench: 6, elev: HILL };
  buildings.push({ type: 'drystone', x: cx - rx + 1, y: cy - ry, w: rx * 2 - 1, d: 2, h: 22, seed, opts: { ...wallOpts, arc: 'n' } });
  buildings.push({ type: 'drystone', x: cx - rx, y: cy - ry + 1, w: 1, d: ry * 2 - 2, h: 20, seed: seed + 1, opts: { color: '#968a70', elev: HILL } });
  buildings.push({ type: 'drystone', x: cx + rx, y: cy - ry + 1, w: 1, d: ry * 2 - 2, h: 20, seed: seed + 2, opts: { color: '#968a70', elev: HILL } });
  if (opts.gapS) {
    buildings.push({ type: 'drystone', x: cx - rx + 1, y: cy + ry, w: rx - 1, d: 1, h: 8, seed: seed + 3, opts: { color: '#a89a80', elev: HILL } });
    buildings.push({ type: 'drystone', x: cx + 2, y: cy + ry, w: rx - 1, d: 1, h: 8, seed: seed + 4, opts: { color: '#a89a80', elev: HILL } });
  } else buildings.push({ type: 'drystone', x: cx - rx + 1, y: cy + ry - 1, w: rx * 2 - 1, d: 2, h: 8, seed: seed + 3, opts: { color: '#b4a88e', arc: 's', elev: HILL } });
  if (opts.outer) buildings.push({ type: 'drystone', x: cx - rx - 1, y: cy - ry - 1, w: rx * 2 + 3, d: 1, h: 12, seed: seed + 5, opts: { color: '#a49880', elev: HILL } });
  // pillars set against the inner face, radially
  const n = opts.pillars ?? 8;
  for (let i = 0; i < n; i++) {
    const a = Math.PI + (i / (n - 1)) * Math.PI;
    const px = Math.round(cx + Math.cos(a) * (rx - 1.4));
    const py = Math.round(cy + Math.sin(a) * (ry - 1.6));
    props.push({ kind: 'tpillar', x: px, y: py, seed: seed * 10 + i, opts: { h: 38 + ((i * 7) % 3) * 4, relief: MOTIFS[(i + seed) % MOTIFS.length], narrow: Math.abs(Math.cos(a)) < 0.35 } });
  }
  const south = opts.gapS ? [cx - rx + 2, cx + rx - 2] : [cx - rx + 2, cx, cx + rx - 2];
  south.forEach((px, i) => props.push({ kind: 'tpillar', x: px, y: cy + ry - 2, seed: seed * 10 + 20 + i, opts: { h: 30, relief: 'none' } }));
  centre.forEach((o, i) => props.push({ kind: 'tpillar', x: cx - 1 + i * 2, y: cy, seed: seed * 10 + 40 + i, opts: o }));
  props.push({ kind: 'shade', x: cx, y: cy + ry - 1, opts: { w: rx * 2 - 1, d: ry * 2 - 1, a: 0.42, dir: 'all', color: '#2a1a14' } });
}
enclosure(19, 25, 6, 5, 11, [{ big: true, h: 56, relief: 'none' }, { big: true, h: 56, broken: true }], { outer: true, pillars: 7 });
enclosure(31, 22, 4, 3, 21, [{ h: 46, relief: 'fox' }, { h: 46, relief: 'bird' }], { pillars: 5 });
enclosure(31, 29, 4, 2, 31, [{ h: 40, relief: 'snake' }, { h: 40, relief: 'snake' }], { pillars: 4 });
enclosure(46, 25, 7, 5, 41, [{ big: true, h: 66, relief: 'fox' }, { big: true, h: 66, relief: 'none' }], { pillars: 8, gapS: true });

/* -------------------------------- buildings -------------------------------- */
const E = { elev: HILL };
buildings.push(
  // the shelter over the main excavation (no sketch region contains its centre)
  { id: 'shelter', type: 'membrane-roof', x: 12, y: 18, w: 51, d: 15, h: 80, seed: 5, solid: false, opts: { alpha: 150, bays: 7, ...E } },
  // Layer II: small rectangular stone buildings on the slope
  { type: 'stone-house', x: 2, y: 33, w: 5, d: 3, h: 24, seed: 61, opts: { smoke: true, door: 2, ...E } },
  { type: 'stone-house', x: 8, y: 32, w: 4, d: 3, h: 22, seed: 62, opts: { door: 1, ...E } },
  { type: 'stone-house', x: 13, y: 33, w: 5, d: 3, h: 26, seed: 63, opts: { smoke: true, door: 3, ...E } },
  { type: 'stone-house', x: 3, y: 37, w: 4, d: 2, h: 20, seed: 64, opts: { door: 1, ...E } },
  // the modern camp: field tents and the guard's hut
  { id: 'bone-store', type: 'field-tent', x: 46, y: 34, w: 5, d: 2, h: 30, seed: 71, opts: { inside: 'bones', color: '#d8d0b0', ...E } },
  { id: 'excavator-tent', type: 'field-tent', x: 53, y: 34, w: 5, d: 2, h: 32, seed: 72, opts: { inside: 'diaries', color: '#c8bc98', ...E } },
  { id: 'guard-hut', type: 'hut', x: 61, y: 34, w: 4, d: 2, h: 30, seed: 73, opts: E },
  // dry-stone field walls on the slope
  { type: 'drystone', x: 0, y: 39, w: 12, d: 1, h: 10, seed: 74, opts: { grass: true, ...E } },
  { type: 'drystone', x: 60, y: 39, w: 12, d: 1, h: 10, seed: 75, opts: { grass: true, ...E } },
);

/* ---------------------------------- props ---------------------------------- */
props.push(
  // the plateau: quarry, carver's yard, cisterns, the odd pistachio and almond
  { kind: 'quarry-bed', x: 9, y: 9, opts: { w: 8, d: 2 } },
  { kind: 'rock', x: 4, y: 7 },
  { kind: 'rock', x: 15, y: 6, seed: 2 },
  { kind: 'pillar-blank', x: 27, y: 10 },
  { kind: 'rock', x: 24, y: 8, seed: 5 },
  { kind: 'rock', x: 31, y: 7, seed: 6 },
  { kind: 'cairn', x: 34, y: 9, seed: 3 },
  { kind: 'tuft', x: 26, y: 7, seed: 5 },
  { kind: 'tuft', x: 20, y: 6, seed: 6 },
  { kind: 'tree', x: 51, y: 7, seed: 10 },
  { kind: 'shrub', x: 36, y: 11, seed: 8 },
  { kind: 'rock', x: 44, y: 6, seed: 7 },
  { kind: 'rock', x: 67, y: 11, seed: 8 },
  { kind: 'boulder', x: 12, y: 6, seed: 2 },
  { kind: 'rock', x: 22, y: 9, seed: 3 },
  { kind: 'basket', x: 31, y: 9 },
  { kind: 'cistern', x: 56, y: 8, opts: { w: 4, d: 2 } },
  { kind: 'cistern', x: 64, y: 10, opts: { w: 3, d: 2 } },
  { kind: 'tree', x: 38, y: 7, seed: 4 },
  { kind: 'tree', x: 46, y: 9, seed: 5 },
  { kind: 'shrub', x: 18, y: 11 },
  { kind: 'shrub', x: 43, y: 11, seed: 2 },
  { kind: 'shrub', x: 69, y: 7, seed: 3 },
  { kind: 'tuft', x: 34, y: 6 },
  { kind: 'tuft', x: 50, y: 11, seed: 2 },
  { kind: 'flowers', x: 41, y: 8 },
  // the excavation: shade under the shelter, boardwalks, the fill section, the architect's station
  { kind: 'shade', x: 37, y: 32, opts: { w: 51, d: 15, a: 0.3, dir: 'all', color: '#1e1824' } },
  { kind: 'boardwalk', x: 37, y: 31, opts: { w: 50, d: 1 } },
  { kind: 'string-grid', x: 37, y: 24, opts: { w: 3, d: 3, soil: '#7a6448', bands: ['#a89878', '#6a5440', '#d0c4a8', '#7a5a40', '#b8a888'], steps: 1 } },
  { kind: 'string-grid', x: 57, y: 25, opts: { w: 5, d: 4, soil: '#8a7458', bands: ['#a89878', '#6a5440', '#d0c0a0', '#8a6a4a', '#b0a080'], steps: 3 } },
  { kind: 'display-board', x: 57, y: 29, opts: { paper: 'plan' } },
  { kind: 'work-lamp', x: 60, y: 29 },
  { kind: 'crate', x: 55, y: 29, kit: 'archive' },
  { kind: 'sacks', x: 14, y: 31, opts: { colors: ['#e0d8c4', '#d8d0b8', '#c8c0a8'] } },
  { kind: 'sieve', x: 26, y: 31 },
  { kind: 'crate', x: 61, y: 20, kit: 'archive', seed: 2 },
  { kind: 'basket', x: 54, y: 20 },
  // the slope: houses' grinding floor and hearths, the trough yard
  { kind: 'quern', x: 15, y: 38 },
  { kind: 'quern', x: 17, y: 39, seed: 2 },
  { kind: 'rug', x: 18, y: 38, opts: { color: '#8a6a44', w: 2, d: 1 } },
  { kind: 'basket', x: 19, y: 37 },
  { kind: 'jars', x: 12, y: 37, seed: 1 },
  { kind: 'hearth', x: 8, y: 37 },
  { kind: 'hearth', x: 19, y: 35 },
  { kind: 'hide-rack', x: 10, y: 39 },
  { kind: 'trough', x: 23, y: 35 },
  { kind: 'trough', x: 26, y: 35, opts: { residue: true } },
  { kind: 'trough', x: 29, y: 35, opts: { round: true, residue: true } },
  { kind: 'trough', x: 24, y: 38, opts: { round: true } },
  { kind: 'jars', x: 28, y: 38, seed: 2 },
  // the path, the cairn, the Atlas page
  { kind: 'cairn', x: 31, y: 38 },
  { kind: 'archive-lantern', x: 33, y: 37, opts: { style: 'post' } },
  // the plan table under its awning
  { kind: 'canopy', x: 40, y: 37, opts: { color: '#e8e0c8', table: 'plan' } },
  { kind: 'chair', x: 42, y: 38, kit: 'civic20' },
  // the camp: skull case, chairs, the guard's kettle
  { kind: 'vitrine', x: 45, y: 38, opts: { contents: 'skulls' } },
  { kind: 'chair', x: 59, y: 37, kit: 'civic20' },
  { kind: 'chair', x: 60, y: 37, kit: 'civic20' },
  { kind: 'crate', x: 66, y: 36, kit: 'archive' },
  { kind: 'barrel', x: 52, y: 37, kit: 'port' },
  { kind: 'sacks', x: 57, y: 38, opts: { colors: ['#3a6aa8', '#c84a2a', '#e8c040'] } },
  { kind: 'flagpole', x: 65, y: 34, kit: 'civic20', opts: { color: '#c81e2a' } },
  { kind: 'jars', x: 66, y: 35, seed: 3 },
  { kind: 'tree', x: 69, y: 37, seed: 6 },
  { kind: 'tree', x: 1, y: 31, seed: 7 },
  { kind: 'shrub', x: 37, y: 34, seed: 4 },
  { kind: 'shrub', x: 58, y: 39, seed: 5 },
  // the plain: seasonal camps (they stay a sketch)
  { kind: 'hearth', x: 8, y: 46 },
  { kind: 'hearth', x: 22, y: 48 },
  { kind: 'hearth', x: 54, y: 45 },
  { kind: 'hearth', x: 64, y: 49 },
  { kind: 'hide-rack', x: 12, y: 47 },
  { kind: 'hide-rack', x: 58, y: 47 },
  { kind: 'bone-pile', x: 26, y: 46 },
  { kind: 'bone-pile', x: 50, y: 49 },
  { kind: 'basket', x: 18, y: 50 },
  { kind: 'tree', x: 40, y: 47, seed: 8 },
  { kind: 'tree', x: 28, y: 50, seed: 9 },
  { kind: 'shrub', x: 33, y: 44, seed: 6 },
  { kind: 'shrub', x: 42, y: 50, seed: 7 },
  { kind: 'tuft', x: 37, y: 49, seed: 3 },
  { kind: 'tuft', x: 31, y: 46, seed: 4 },
  // the Archive's doorway at the foot of the path
  { kind: 'portal', x: 30, y: 45, kit: 'archive' },
);
buildings.push(
  { type: 'tent', kit: 'palaeo', x: 3, y: 44, w: 3, d: 2, h: 30, seed: 81 },
  { type: 'tent', kit: 'palaeo', x: 15, y: 45, w: 3, d: 2, h: 28, seed: 82 },
  { type: 'tent', kit: 'palaeo', x: 47, y: 43, w: 3, d: 2, h: 30, seed: 83 },
  { type: 'tent', kit: 'palaeo', x: 60, y: 44, w: 3, d: 2, h: 28, seed: 84 },
  { type: 'windbreak', kit: 'palaeo', x: 24, y: 44, w: 3, d: 1, h: 16, seed: 85 },
  { type: 'windbreak', kit: 'palaeo', x: 66, y: 46, w: 3, d: 1, h: 16, seed: 86 },
);

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 35, y: 47 },
  'archive-door': { x: 30, y: 46 },
  'hill-path': { x: 36, y: 43, wander: { x: 34, y: 42, w: 4, h: 3 } },
  'survey-cairn': { x: 31, y: 39 },
  'lantern-post': { x: 34, y: 38 },
  'enclosure-d': { x: 46, y: 27, wander: { x: 43, y: 26, w: 6, h: 2 } },
  'enclosure-fill': { x: 37, y: 25 },
  'carver-yard': { x: 27, y: 11, wander: { x: 23, y: 11, w: 8, h: 1 } },
  quarry: { x: 9, y: 11 },
  'survey-table': { x: 40, y: 38 },
  'rectangular-buildings': { x: 10, y: 36 },
  'grinding-floor': { x: 16, y: 37, wander: { x: 14, y: 37, w: 5, h: 2 } },
  cisterns: { x: 58, y: 10 },
  'trough-row': { x: 26, y: 36 },
  'bone-store': { x: 48, y: 36 },
  'excavator-tent': { x: 55, y: 36 },
  'guard-hut': { x: 62, y: 37, wander: { x: 59, y: 36, w: 6, h: 2 } },
  'architect-station': { x: 58, y: 28 },
  'skull-case': { x: 45, y: 39 },
};

/* -------------------------------- collision -------------------------------- */
block.push(
  // the fill section and the architect's trench
  { x: 36, y: 23, w: 3, h: 2 },
  { x: 55, y: 23, w: 5, h: 3 },
  // the strip hidden behind the shelter's fabric is the plateau's edge: keep it free
  { x: 0, y: 13, w: 12, h: 5 },
  { x: 63, y: 13, w: 9, h: 5 },
);

const lights: LightDef[] = [
  { x: 37, y: 37, z: 30, r: 60, color: '#ffd8a0', i: 0.4 },
];

const extras: Extra[] = [
  { kind: 'dog', x: 20, y: 36, wander: 4 },
  { kind: 'dog', x: 63, y: 38, dir: 'left' },
  { kind: 'pigeon', x: 40, y: 10, wander: 2 },
  { kind: 'pigeon', x: 42, y: 10, wander: 2 },
  { kind: 'pigeon', x: 52, y: 48, wander: 2 },
  { kind: 'person', x: 6, y: 40, wander: 2, look: { skin: '#9a6a48', robe: '#7a5a3a', trim: '#b89060', hair: '#2a1a10', hat: 'none', prop: 'spear' } },
  { kind: 'person', x: 21, y: 40, wander: 1, look: { skin: '#a87a58', robe: '#8a6a44', trim: '#c8a070', hair: '#3a2418', hat: 'none', prop: 'basket' } },
];

export default defineMap({
  id: 'age02-gobekli-tepe',
  name: 'Göbekli Tepe',
  w: W,
  h: H,
  style: 'neolithic',
  time: 'dusk',
  seed: 9500,
  ground,
  terraces: [{ x: 0, y: 5, w: W, d: 36, h: HILL, face: 'rock' }],
  stairs: [{ x: 34, y: 39, w: 3, d: 2, from: 0, to: HILL, dir: 'n', material: 'stone' }],
  buildings,
  props,
  lights,
  anchors,
  collision: { block },
  sketch: {
    'region-enclosure-d': [{ x: 38, y: 19, w: 17, h: 12 }],
    'region-enclosures': [{ x: 12, y: 19, w: 14, h: 12 }, { x: 26, y: 18, w: 11, h: 14 }],
    'region-rect-buildings': [{ x: 1, y: 33, w: 20, h: 7 }],
    'region-cisterns': [{ x: 50, y: 5, w: 21, h: 7 }],
    'region-trough-yard': [{ x: 21, y: 34, w: 10, h: 6 }],
    'region-quarry': [{ x: 1, y: 5, w: 18, h: 7 }],
    'region-plain-camps': [{ x: 0, y: 42, w: 29, h: 10 }, { x: 43, y: 42, w: 29, h: 10 }],
  },
  backdrop: {
    horizon: 66,
    sky: ['#7e9cc0', '#a8b8c8', '#e2c9a0', '#f2b47a'],
    layers: [
      { kind: 'mountains', parallax: 0.1, color: '#a8a0a8' },
      { kind: 'hills', parallax: 0.3, color: '#b89a7a' },
    ],
  },
  palette: { ambient: '#ecc8a4', grade: '#ff9a50', gradeAmt: 0.14 },
  atmosphere: { particles: ['dust'], density: 0.8, clouds: true, haze: '#e8c8a0' },
  extras,
});
