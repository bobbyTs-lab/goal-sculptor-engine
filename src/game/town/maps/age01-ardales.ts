/**
 * Cueva de Ardales (Málaga), as the Archive reconstructs it for "The Red
 * Curtain": the limestone hillside outside the mouth at dusk, then the cave's
 * chambers lit only by lanterns, head-torches and the Archive's work lamps.
 *
 * Layout (rows): 0–9 the deep chambers (deep galleries · the stalagmitic dome
 * and the painters' alcove · the excavation floor) · 10–13 rock · 14–25 the
 * entrance chamber, with the gallery to the west and the side chamber to the
 * east · 26–32 the crag and the mouth · 33–45 the hillside outside, with olive
 * terraces below. North on the map is into the hill.
 *
 * Attested (checked by web search for this map):
 * - The cave was found in 1821, when an earthquake opened an entrance that
 *   colluvium had sealed; the present entrance is a built, stepped structure.
 * - Red marks on the flowstone curtains of a stalagmitic dome were dated by
 *   U-series on overlying crusts (Hoffmann et al. 2018). The red lies in the
 *   narrow furrows between drapes; a 2021 PNAS study found it was applied and
 *   does not match the cave's own colourant outcrops.
 * Inferred (illustrative, not a survey of Ardales):
 * - The chamber plan, the walkway landing and the positions of the dome, the
 *   side niche, the iron seam and the trench are a composition, not a plan.
 * - The sampling scar, string grid, work lamps and Archive displays are props.
 * - The olive terraces, scrub and pines are typical of the Málaga hill
 *   country, not drawn from the slope outside this cave.
 * - The steel gate and railings stand for the cave's modern protection.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect, type LightDef } from '../format';
import '../kit/ext-shared';
import '../kit/ext-cave';

const W = 60;
const H = 46;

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
const g = new GroundGrid(W, H, 'X');
/** An organic patch: an ellipse with a hashed, ragged edge. */
function blob(cx: number, cy: number, rx: number, ry: number, ch: string, seed: number, only?: string) {
  for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++)
    for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (d < 0.8 + hash(x, y, seed) * 0.45 && (!only || g.get(x, y) === only)) g.set(x, y, ch);
    }
}
// deep chambers (rows 3–9)
g.rect(2, 3, 16, 5, 'm');
blob(9, 6, 8.5, 3.4, 'm', 1);
g.rect(20, 3, 20, 5, 'm');
blob(30, 6.5, 11, 3, 'm', 2);
g.rect(40, 3, 5, 4, 'm');
g.rect(46, 3, 12, 5, 'm');
blob(52, 6, 7, 3.4, 'm', 3);
g.rect(18, 5, 2, 3, 'm');
g.rect(44, 4, 2, 3, 'm');
// the entrance level (rows 14–25)
g.rect(2, 14, 14, 4, 'm');
blob(8.5, 20, 7.5, 5.6, 'm', 4);
g.rect(18, 14, 24, 4, 'm');
blob(30, 20, 12.5, 5.8, 'm', 5);
g.rect(44, 14, 14, 4, 'm');
blob(51, 20, 7.5, 5.6, 'm', 6);
g.rect(16, 18, 2, 4, 'm');
g.rect(42, 18, 2, 4, 'm');
// passages between the levels and the mouth
g.rect(9, 9, 2, 5, 'o');
g.rect(22, 9, 2, 5, 'o');
g.rect(50, 9, 2, 5, 'o');
g.rect(28, 25, 3, 8, 'o');
// cave pools: still water in hollows of the floor
g.rect(3, 19, 2, 2, '~');
g.set(5, 20, '~');
g.rect(55, 21, 2, 1, '~');
// outside (rows 33–45): ochre earth, dry grass, a dusty track, tilled soil under the olives
g.rect(0, 33, W, 13, 'd');
for (let y = 33; y < 41; y++) for (let x = 0; x < W; x++) if (vnoise(x, y, 4, 7) > 0.55) g.set(x, y, 'y');
g.ragged(33, 1, 'r', 1, 3);
for (let x = 0; x < W; x++) if (vnoise(x, 0, 3, 9) > 0.45) g.set(x, 34, 'o');
blob(29, 35.5, 4.5, 2.6, '.', 21);
for (let y = 36; y < 40; y++) for (let x = 0; x < W; x++) if (Math.abs(y - 37.5 - Math.sin(x * 0.2) * 0.8) < 0.9) g.set(x, y, '.');
g.rect(0, 41, W, 5, '.');
for (let y = 41; y < 46; y++) for (let x = 0; x < W; x++) if (vnoise(x, y, 3, 8) > 0.6) g.set(x, y, 'y');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const rock = (x: number, y: number, w: number, d: number, seed: number, h = 6): BuildingDef => ({ type: 'rock-mass', x, y, w, d, h, seed, solid: false });
const buildings: BuildingDef[] = [
  // north walls of the deep chambers
  { type: 'cave-wall', x: 2, y: 2, w: 16, d: 1, h: 48, seed: 1, opts: { tone: 'grey', drapes: 0.6 } },
  { type: 'cave-wall', x: 20, y: 2, w: 20, d: 1, h: 50, seed: 2, opts: { tone: 'amber', drapes: 1 } },
  { id: 'alcove', type: 'cave-wall', x: 40, y: 2, w: 5, d: 1, h: 40, seed: 3, opts: { tone: 'amber', niche: [1, 3], drapes: 0.4, marks: 4 } },
  { type: 'cave-wall', x: 46, y: 2, w: 12, d: 1, h: 46, seed: 4, opts: { tone: 'grey', drapes: 0.5 } },
  // the great stalagmitic dome
  { id: 'dome', type: 'flowstone', x: 27, y: 4, w: 8, d: 2, h: 52, seed: 5, opts: { marks: 34, lobes: 3, amber: 0.45 } },
  // north walls of the entrance level (gaps left at the passages)
  { type: 'cave-wall', x: 2, y: 13, w: 7, d: 1, h: 52, seed: 6, opts: { tone: 'cream', scar: 2, marks: 9, drapes: 1.1 } },
  { type: 'cave-wall', x: 11, y: 13, w: 5, d: 1, h: 50, seed: 7, opts: { tone: 'cream', marks: 4, drapes: 1 } },
  { type: 'cave-wall', x: 16, y: 13, w: 6, d: 1, h: 48, seed: 8, opts: { tone: 'grey', drapes: 0.6 } },
  { type: 'cave-wall', x: 24, y: 13, w: 18, d: 1, h: 52, seed: 9, opts: { tone: 'grey', drapes: 0.75 } },
  { id: 'niche', type: 'cave-wall', x: 44, y: 13, w: 6, d: 1, h: 54, seed: 10, opts: { tone: 'cream', niche: [1, 4], casts: true, drapes: 0.3 } },
  { type: 'cave-wall', x: 52, y: 13, w: 6, d: 1, h: 52, seed: 11, opts: { tone: 'grey', vein: 2, drapes: 0.4 } },
  // rock between and around the chambers
  rock(0, 2, 2, 24, 31),
  rock(58, 2, 2, 24, 32),
  rock(18, 2, 2, 3, 33),
  rock(18, 8, 2, 2, 34),
  rock(44, 2, 2, 2, 35),
  rock(40, 7, 6, 3, 36),
  rock(16, 14, 2, 4, 37),
  rock(16, 22, 2, 4, 38),
  rock(42, 14, 2, 4, 39),
  rock(42, 22, 2, 4, 40),
  // the hillside crag; the mouth is the cleft between its two halves
  { type: 'cave-wall', x: 0, y: 31, w: 28, d: 2, h: 74, seed: 12, opts: { outside: true, drapes: 0.12, mouth: 'r' } },
  { type: 'cave-wall', x: 31, y: 31, w: 29, d: 2, h: 78, seed: 13, opts: { outside: true, drapes: 0.1, mouth: 'l' } },
  // olive terraces: dry-stone retaining walls
  { type: 'drystone', x: 0, y: 40, w: 25, d: 1, h: 13, seed: 14, opts: { grass: true } },
  { type: 'drystone', x: 33, y: 40, w: 27, d: 1, h: 13, seed: 15, opts: { grass: true } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  // outside: the Archive's doorway, field crates, scrub, olives and pines
  { kind: 'portal', x: 12, y: 36, kit: 'archive' },
  { kind: 'crate', x: 24, y: 34, kit: 'archive' },
  { kind: 'crate', x: 25, y: 34, kit: 'archive', seed: 2 },
  { kind: 'crate', x: 24, y: 35, kit: 'archive', seed: 3 },
  { kind: 'sacks', x: 26, y: 34, opts: { colors: ['#5a5a4a', '#6a6a5a', '#4a4a3a'] } },
  { kind: 'boulder', x: 33, y: 34 },
  { kind: 'boulder', x: 20, y: 34, seed: 2 },
  { kind: 'boulder', x: 47, y: 34, seed: 3 },
  { kind: 'rock', x: 35, y: 35 },
  { kind: 'rock', x: 17, y: 35, seed: 3 },
  { kind: 'rock', x: 2, y: 34, seed: 4 },
  { kind: 'rock', x: 56, y: 35, seed: 5 },
  { kind: 'shrub', x: 7, y: 34 },
  { kind: 'shrub', x: 40, y: 34, seed: 2 },
  { kind: 'shrub', x: 43, y: 36, seed: 3 },
  { kind: 'shrub', x: 1, y: 38, seed: 4 },
  { kind: 'shrub', x: 22, y: 38, seed: 5 },
  { kind: 'shrub', x: 37, y: 38, seed: 6 },
  { kind: 'shrub', x: 54, y: 37, seed: 7 },
  { kind: 'pine', x: 51, y: 35 },
  { kind: 'pine', x: 4, y: 35, seed: 2 },
  { kind: 'pine', x: 58, y: 38, seed: 3 },
  { kind: 'olive', x: 6, y: 39 },
  { kind: 'olive', x: 16, y: 39, seed: 2 },
  { kind: 'olive', x: 41, y: 39, seed: 3 },
  { kind: 'olive', x: 49, y: 39, seed: 4 },
  { kind: 'olive', x: 3, y: 43, seed: 6, opts: { scale: 1.15 } },
  { kind: 'olive', x: 12, y: 44, seed: 7, opts: { scale: 1.1 } },
  { kind: 'olive', x: 21, y: 43, seed: 8, opts: { scale: 1.15 } },
  { kind: 'olive', x: 30, y: 44, seed: 12, opts: { scale: 1.1 } },
  { kind: 'olive', x: 38, y: 43, seed: 9, opts: { scale: 1.15 } },
  { kind: 'olive', x: 47, y: 44, seed: 10, opts: { scale: 1.1 } },
  { kind: 'olive', x: 55, y: 43, seed: 11, opts: { scale: 1.15 } },
  { kind: 'tuft', x: 31, y: 38 },
  { kind: 'tuft', x: 9, y: 37, seed: 2 },
  { kind: 'tuft', x: 45, y: 38, seed: 3 },
  { kind: 'tuft', x: 27, y: 39, seed: 4 },
  { kind: 'tuft', x: 52, y: 39, seed: 5 },
  { kind: 'flowers', x: 23, y: 37 },
  { kind: 'flowers', x: 34, y: 37, seed: 2 },
  { kind: 'flowers', x: 14, y: 38, seed: 3 },
  { kind: 'basket', x: 27, y: 34 },
  // the mouth: a gate swung open, darkness inside
  { kind: 'shade', x: 29, y: 32, opts: { w: 3, d: 8, a: 0.75, dir: 'n' } },
  { kind: 'cave-gate', x: 28, y: 32 },
  { kind: 'work-lamp', x: 27, y: 25, opts: { flip: true } },
  // entrance chamber: the Canon desk, the railed landing, the ledge
  { kind: 'desk', x: 33, y: 23, kit: 'archive', opts: { mess: 'messy' } },
  { kind: 'chair', x: 33, y: 24, kit: 'archive' },
  { kind: 'crate', x: 36, y: 24, kit: 'archive' },
  { kind: 'book-stack', x: 35, y: 23, kit: 'archive' },
  { kind: 'rail', x: 29, y: 18, opts: { w: 7 } },
  { kind: 'rail', x: 29, y: 22, opts: { w: 7 } },
  { kind: 'torch', x: 25, y: 19 },
  { kind: 'archive-lantern', x: 38, y: 15, opts: { style: 'ledge' } },
  { kind: 'stalagmite', x: 19, y: 15, opts: { h: 34, n: 3 } },
  { kind: 'stalagmite', x: 31, y: 15, opts: { h: 24 } },
  { kind: 'stalagmite', x: 41, y: 20, opts: { h: 20, n: 3 } },
  { kind: 'stalagmite', x: 19, y: 23, opts: { h: 16, n: 2 } },
  { kind: 'stalagmite', x: 37, y: 19, opts: { h: 12 } },
  { kind: 'boulder', x: 23, y: 25 },
  { kind: 'rock', x: 40, y: 24 },
  { kind: 'work-lamp', x: 34, y: 16 },
  { kind: 'stalagmite', x: 21, y: 20, opts: { column: true, h: 66 } },
  { kind: 'stalagmite', x: 39, y: 17, opts: { column: true, h: 60, tone: '#c8a878' } },
  { kind: 'stalagmite', x: 22, y: 21, opts: { h: 14, n: 3 } },
  { kind: 'rock', x: 26, y: 24, seed: 4 },
  { kind: 'rock', x: 37, y: 21, seed: 5 },
  { kind: 'basket', x: 32, y: 21 },
  { kind: 'crate', x: 31, y: 16, kit: 'archive', seed: 7 },
  // the gallery: sample scar, the geochemist's bench, the sceptic's boulder
  { kind: 'lab-bench', x: 10, y: 18, kit: 'archive' },
  { kind: 'mat', x: 10, y: 19 },
  { kind: 'work-lamp', x: 13, y: 17 },
  { kind: 'boulder', x: 4, y: 21 },
  { kind: 'stalagmite', x: 2, y: 17, opts: { h: 30, n: 2 } },
  { kind: 'stalagmite', x: 14, y: 23, opts: { h: 36, n: 3 } },
  { kind: 'stalagmite', x: 8, y: 25, opts: { h: 16 } },
  { kind: 'rock', x: 3, y: 24 },
  { kind: 'ladder', x: 6, y: 14, opts: { h: 40 } },
  { kind: 'basket', x: 12, y: 21 },
  { kind: 'stalagmite', x: 8, y: 16, opts: { column: true, h: 62 } },
  { kind: 'rock', x: 6, y: 21, seed: 6 },
  { kind: 'stalagmite', x: 3, y: 22, opts: { h: 12, n: 3 } },
  // the side chamber: the comparison casts and the natural seam
  { kind: 'work-lamp', x: 51, y: 15 },
  { kind: 'stalagmite', x: 57, y: 19, opts: { h: 38, n: 2 } },
  { kind: 'stalagmite', x: 45, y: 23, opts: { h: 22, n: 2 } },
  { kind: 'stalagmite', x: 55, y: 23, opts: { h: 16 } },
  { kind: 'crate', x: 48, y: 19, kit: 'archive' },
  { kind: 'boulder', x: 51, y: 23 },
  { kind: 'stalagmite', x: 53, y: 18, opts: { column: true, h: 64, tone: '#d0b088' } },
  { kind: 'stalagmite', x: 46, y: 17, opts: { h: 14, n: 3 } },
  // the dome chamber: the pigment station beside the curtains
  { kind: 'lab-bench', x: 23, y: 7, kit: 'archive' },
  { kind: 'work-lamp', x: 26, y: 7 },
  { kind: 'work-lamp', x: 36, y: 8, opts: { flip: true } },
  { kind: 'stalagmite', x: 21, y: 4, opts: { h: 32, n: 2 } },
  { kind: 'stalagmite', x: 38, y: 4, opts: { h: 40, n: 3 } },
  { kind: 'stalagmite', x: 20, y: 8, opts: { h: 18 } },
  { kind: 'stalagmite', x: 39, y: 8, opts: { h: 24, n: 2 } },
  { kind: 'rail', x: 31, y: 9, opts: { w: 9 } },
  // the painters' alcove (stays a sketch)
  { kind: 'hearth', x: 43, y: 5 },
  { kind: 'basket', x: 41, y: 5 },
  // deep galleries: the Archive's small exhibition
  { kind: 'display-board', x: 5, y: 4, opts: { paper: 'map' } },
  { kind: 'vitrine', x: 10, y: 5, opts: { contents: 'shells' } },
  { kind: 'display-board', x: 14, y: 4, opts: { paper: 'rubbing' } },
  { kind: 'work-lamp', x: 8, y: 3 },
  { kind: 'stalagmite', x: 2, y: 7, opts: { h: 26, n: 2 } },
  { kind: 'stalagmite', x: 16, y: 8, opts: { h: 22 } },
  { kind: 'stalagmite', x: 12, y: 8, opts: { column: true, h: 58 } },
  { kind: 'rug', x: 9, y: 8, opts: { color: '#3a2a3a', w: 5, d: 2 } },
  // the excavation floor
  { kind: 'string-grid', x: 51, y: 7, opts: { w: 6, d: 4, cap: true, soil: '#7a5a40' } },
  { kind: 'sieve', x: 56, y: 8 },
  { kind: 'work-lamp', x: 47, y: 4 },
  { kind: 'work-lamp', x: 57, y: 5, opts: { flip: true } },
  { kind: 'crate', x: 47, y: 8, kit: 'archive' },
  { kind: 'basket', x: 55, y: 5 },
  { kind: 'stalagmite', x: 46, y: 7, opts: { column: true, h: 56 } },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 29, y: 39 },
  'archive-door': { x: 12, y: 37 },
  'cave-mouth': { x: 29, y: 34, wander: { x: 26, y: 33, w: 7, h: 3 } },
  'canon-desk': { x: 33, y: 24.6 },
  'guide-post': { x: 29, y: 20, wander: { x: 27, y: 19, w: 6, h: 2 } },
  'lantern-bench': { x: 38, y: 16 },
  'comparison-alcove': { x: 47, y: 15 },
  'ochre-vein': { x: 55, y: 15 },
  'sample-scar': { x: 4, y: 15 },
  'geochem-bench': { x: 10, y: 20, wander: { x: 8, y: 19, w: 5, h: 2 } },
  'sceptic-perch': { x: 5, y: 22.4 },
  'curtain-dome': { x: 31, y: 8 },
  'pigment-station': { x: 24, y: 8 },
  'painters-alcove': { x: 42, y: 4.6 },
  'excavation-trench': { x: 50, y: 8.4 },
  'digger-sieve': { x: 54, y: 8.6, wander: { x: 53, y: 8, w: 3, h: 1 } },
  'arrival-map': { x: 5, y: 5 },
  'shell-case': { x: 10, y: 6.4 },
  'gorham-rubbing': { x: 14, y: 5 },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // the trench itself
  { x: 49, y: 5, w: 6, h: 3 },
  // olive terraces are seen, not walked
  { x: 0, y: 41, w: W, h: 5 },
];

/* --------------------------------- lights ---------------------------------- */
const lights: LightDef[] = [];
// low dusk sun from the west: warm light falling across the hillside, fading eastward
for (const y of [37.5, 44.5])
  for (let x = 2; x < W + 6; x += 12) lights.push({ x, y, z: 24, r: 236, color: x < 24 ? '#d08850' : x < 44 ? '#c07a4a' : '#a86a48', i: 0.95 - x * 0.006 });
// the low sun raking the crag face
for (let x = 5; x < W; x += 15) lights.push({ x, y: 33.6, z: 44, r: 130, color: '#e0985a', i: 0.8 - x * 0.006 });
lights.push(
  // the dome glows under the work lamps
  { x: 31, y: 7, z: 30, r: 96, color: '#ffd8a0', i: 0.55 },
  // lamplight on the wall faces
  { x: 6, y: 14.6, z: 26, r: 70, color: '#ffc890', i: 0.55 },
  { x: 28, y: 14.6, z: 26, r: 80, color: '#ffb878', i: 0.5 },
  { x: 47, y: 14.6, z: 26, r: 70, color: '#ffd8b0', i: 0.55 },
  { x: 10, y: 3.6, z: 22, r: 70, color: '#ffd0a0', i: 0.5 },
  { x: 52, y: 3.6, z: 22, r: 70, color: '#ffd0a0', i: 0.5 },
  // the trench and the exhibition under the Archive's lamps
  { x: 51, y: 6.5, z: 34, r: 96, color: '#ffe2b8', i: 0.6 },
  { x: 55, y: 8.5, z: 20, r: 60, color: '#ffd8a8', i: 0.45 },
  { x: 9, y: 6, z: 30, r: 90, color: '#ffd8a8', i: 0.55 },
  { x: 10, y: 20, z: 26, r: 80, color: '#ffe0b8', i: 0.45 },
  { x: 50, y: 19, z: 26, r: 80, color: '#ffd8b0', i: 0.45 },
  // the guide's lantern and the ochre-carrier's fire
  { x: 29, y: 20, z: 22, r: 66, color: '#ffa850', i: 0.6, flicker: 0.12 },
  { x: 42, y: 5, z: 10, r: 50, color: '#ff9040', i: 0.6, flicker: 0.22 },
  // last of the day through the mouth
  { x: 29, y: 31, z: 8, r: 46, color: '#d88850', i: 0.5 },
);

const extras: Extra[] = [
  { kind: 'goat', x: 45, y: 37, wander: 3 },
  { kind: 'goat', x: 47, y: 38, wander: 3 },
  { kind: 'goat', x: 52, y: 36, wander: 2 },
  { kind: 'dog', x: 23, y: 36, wander: 2 },
  { kind: 'pigeon', x: 16, y: 36, wander: 1 },
];

export default defineMap({
  id: 'age01-ardales',
  name: 'Cueva de Ardales',
  w: W,
  h: H,
  style: 'palaeo',
  time: 'dusk',
  seed: 2018,
  ground,
  terraces: [{ x: 26, y: 19, w: 7, d: 3, h: 6, face: 'stone', top: 'stone' }],
  buildings,
  props,
  lights,
  anchors,
  collision: { block },
  sketch: {
    'region-gallery': [{ x: 1, y: 12, w: 16, h: 14 }],
    'region-side-chamber': [{ x: 43, y: 12, w: 16, h: 14 }],
    'region-dome': [{ x: 19, y: 2, w: 21, h: 8 }],
    'region-painters-alcove': [{ x: 40, y: 2, w: 5, h: 5 }],
    'region-deep-galleries': [{ x: 1, y: 1, w: 17, h: 9 }],
    'region-floor': [{ x: 46, y: 1, w: 13, h: 9 }],
  },
  palette: { ambient: '#3c3450', lift: '#140a1e', grade: '#ff9050', gradeAmt: 0.16, void: '#07060a' },
  atmosphere: { particles: ['motes', 'fireflies'], density: 1.1 },
  extras,
});
