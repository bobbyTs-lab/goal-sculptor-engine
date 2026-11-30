/**
 * A Chupaychu village in the Huánuco valley on a clear dry-season morning in
 * 1562, during the royal inspection (visita). North on the map is up-slope:
 * the lookout rock and its shrine stand top left, the new adobe church, the
 * lord's (curaca's) house and the notary's porch face the plaza, Inca-built
 * stone terraces climb to the east towards the round storehouses (qollqa),
 * and the paved Inca road runs down past the khipu-keeper's storehouse, the
 * weaver's house and the steward's lodging to the river and its fibre bridge.
 *
 * Layout (rows): 0–5 sky and peaks · 6–11 lookout rock, qollqa level ·
 * 7–9 church, curaca's house, notary's porch · 10–19 plaza; terraces
 * (h 12–48) rising east · 22–24 khipu house, weaver, steward's lodging ·
 * 25–33 house yards · 34–48 maize fields, agave hedges, the road · 49–51
 * river bank · 52–59 river and bridge.
 *
 * ATTESTED (checked by web search during the build; verify before citing):
 * - Íñigo Ortiz de Zúñiga's inspection of 1562 recorded the Chupaychu
 *   household by household (incomplete); an earlier report of 1549 on the
 *   same people was based on an Andean reading of khipu, and mentions labour
 *   sent to the storehouses at Huánuco Pampa.
 * - Huánuco Pampa was a major Inca provincial centre whose storehouses
 *   (qollqa), studied by Craig Morris, stand in rows on the hillside; the Inca
 *   road (Qhapaq Ñan) passed through it. The storehouse count was not
 *   confirmed during the build, so the map shows a short row.
 * General Andean practice (not re-verified for this site):
 * - Inca fitted stone masonry, trapezoidal doors and niches; stone-faced
 *   agricultural terraces; highland houses of fieldstone and adobe with steep
 *   thatched roofs; fibre suspension bridges over Andean rivers.
 * - Khipu: knotted cords hung from a main cord, kept by khipukamayuq.
 * - Llamas as pack animals; maize and potatoes; backstrap looms.
 *
 * INFERRED (illustrative, not attested for this place):
 * - The village plan, the plaza's buildings and every size are a
 *   composition. The church is drawn whitewashed over reused stone with a
 *   gable front and thatch; its bell frame is left out.
 * - The steward's lodging is given a Spanish tiled roof to mark it as the
 *   encomendero's, and the notary sits under a tiled colonnaded porch; both
 *   are guesses at what a 1562 inspection might commandeer.
 * - The khipu rack is drawn with the kit's pole frame hung with cords.
 * - The engine has no llama: resting kneeling camelids stand in for them.
 * - The storehouses' spacing, the shrine's offerings and the fields' crops.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect } from '../format';

const W = 76;
const H = 60;

/* --------------------------------- ground ---------------------------------- */
const g = new GroundGrid(W, H, 'g');
g.rows(0, 6, ' ');
// lookout rock, qollqa level and terraces (raised by `terraces` below)
g.rect(0, 6, 12, 6, 'r');
g.rect(50, 6, 26, 4, 'y');
g.rect(48, 10, 28, 3, 'f');
g.rect(46, 13, 30, 3, 'f');
g.rect(44, 16, 32, 3, 'f');
g.rect(42, 6, 8, 10, 'r');
g.rect(56, 6, 2, 13, 'o');
// the plaza: beaten earth, worn paths
g.rect(0, 10, 40, 11, 'd');
g.ragged(10, 3, 'g', 2, 21);
g.rect(12, 6, 30, 4, 'd');
g.rect(0, 12, 12, 2, 'd');
// house yards
g.rect(0, 25, 44, 9, '.');
g.ragged(31, 4, 'g', 2, 29);
// the Inca road: paved, stepping down from the plaza to the bridge
g.rect(40, 19, 4, 6, '#');
g.rect(42, 25, 4, 8, '#');
g.rect(44, 33, 4, 6, '#');
g.rect(46, 39, 4, 6, '#');
g.rect(48, 45, 4, 5, '#');
g.rect(50, 49, 4, 3, '#');
// maize fields and pasture below the village
g.rect(0, 35, 40, 13, 'f');
for (let i = 0; i < 5; i++) g.rect(0, 36 + i * 3, 40, 1, 'g');
g.rect(18, 35, 2, 13, 'd');
g.rect(56, 34, 20, 15, 'y');
g.rect(60, 38, 12, 7, 'g');
// the river bank and the river
g.rows(49, 3, ':');
g.ragged(48, 2, 'o', 1, 41);
g.rows(52, 4, '~');
g.rect(0, 53, 76, 2, 'W');
// the far bank: rocks and scrub under the opposite slope
g.rows(56, 4, 'r');
g.rect(0, 56, 76, 1, ':');
g.ragged(57, 3, 'y', 1, 51);
// the fibre bridge (two tiles wide)
g.rect(51, 52, 2, 4, 'w');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const ADOBE = '#d8c8a8';
const WHITE = '#e8e0cc';
const FIELDSTONE = '#9a9080';

const buildings: BuildingDef[] = [
  // the lookout shrine: a small stone house of the old gods on the rock
  { id: 'shrine', type: 'house', kit: 'andes', x: 7, y: 6, w: 3, d: 2, h: 22, seed: 1, opts: { elev: 36, door: 1, windows: 'none' } },

  // north side of the plaza: church, curaca's house, the notary's porch
  { id: 'church', type: 'house', kit: 'andes', x: 13, y: 6, w: 9, d: 4, h: 58, seed: 2, opts: { gableFront: true, wall: WHITE, door: 4, windows: 'sparse', storeys: 2 } },
  { type: 'house', kit: 'polis', x: 22, y: 7, w: 3, d: 3, h: 34, seed: 3, opts: { roof: 'thatch', wall: ADOBE, door: 1, windows: 'none' } },
  { id: 'curaca-house', type: 'temple', kit: 'andes', x: 26, y: 6, w: 9, d: 4, h: 42, seed: 4 },
  { type: 'house', kit: 'andes', x: 35, y: 7, w: 3, d: 3, h: 32, seed: 5, opts: { door: 1, wall: FIELDSTONE } },
  { id: 'notary-porch', type: 'stoa', kit: 'polis', x: 38, y: 8, w: 5, d: 2, h: 30, seed: 6 },
  // the curaca's courtyard walls (low fieldstone)
  { type: 'house', kit: 'andes', x: 25, y: 10, w: 1, d: 3, h: 14, seed: 7, opts: { door: 'none', windows: 'none', roof: 'flat', clutter: false } },
  { type: 'house', kit: 'andes', x: 35, y: 10, w: 1, d: 3, h: 14, seed: 8, opts: { door: 'none', windows: 'none', roof: 'flat', clutter: false } },

  // the round storehouses on the top terrace
  { type: 'storehouse', kit: 'andes', x: 50, y: 6, w: 2, d: 2, h: 26, seed: 11, opts: { elev: 48 } },
  { type: 'storehouse', kit: 'andes', x: 53, y: 6, w: 2, d: 2, h: 28, seed: 12, opts: { elev: 48 } },
  { type: 'storehouse', kit: 'andes', x: 59, y: 6, w: 2, d: 2, h: 28, seed: 14, opts: { elev: 48 } },
  { type: 'storehouse', kit: 'andes', x: 62, y: 6, w: 2, d: 2, h: 26, seed: 15, opts: { elev: 48 } },
  { type: 'storehouse', kit: 'andes', x: 65, y: 6, w: 2, d: 2, h: 28, seed: 16, opts: { elev: 48 } },
  { type: 'storehouse', kit: 'andes', x: 68, y: 6, w: 2, d: 2, h: 26, seed: 17, opts: { elev: 48 } },
  { type: 'house', kit: 'andes', x: 71, y: 6, w: 5, d: 2, h: 30, seed: 18, opts: { elev: 48, door: 2 } },

  // second row: khipu storehouse, weaver, houses, the steward's borrowed lodging
  { id: 'khipu-house', type: 'house', kit: 'andes', x: 3, y: 22, w: 5, d: 3, h: 38, seed: 21, opts: { door: 2 } },
  { type: 'house', kit: 'mesopotamia', x: 9, y: 22, w: 4, d: 3, h: 30, seed: 22, opts: { roof: 'thatch', wall: ADOBE, door: 1, windows: 'none' } },
  { id: 'weaver-house', type: 'house', kit: 'andes', x: 14, y: 22, w: 5, d: 3, h: 32, seed: 23, opts: { door: 2, wall: FIELDSTONE } },
  { id: 'steward-lodging', type: 'house', kit: 'polis', x: 21, y: 21, w: 7, d: 3, h: 46, seed: 24, opts: { wall: WHITE, door: 3, roof: 'tile' } },
  { type: 'house', kit: 'mesopotamia', x: 29, y: 22, w: 5, d: 3, h: 30, seed: 25, opts: { roof: 'thatch', wall: ADOBE, door: 2, windows: 'none' } },
  { type: 'house', kit: 'andes', x: 35, y: 22, w: 4, d: 3, h: 30, seed: 26, opts: { door: 1, wall: FIELDSTONE } },

  // farmhouses below, on the way to the river
  { type: 'house', kit: 'andes', x: 22, y: 33, w: 5, d: 2, h: 30, seed: 31, opts: { door: 2, wall: FIELDSTONE } },
  { type: 'house', kit: 'mesopotamia', x: 6, y: 33, w: 4, d: 2, h: 26, seed: 32, opts: { roof: 'thatch', wall: ADOBE, door: 1, windows: 'none' } },
  { type: 'house', kit: 'andes', x: 62, y: 33, w: 5, d: 2, h: 30, seed: 33, opts: { door: 2 } },
  { type: 'storehouse', kit: 'andes', x: 68, y: 33, w: 2, d: 2, h: 24, seed: 34 },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  // the Archive's doorway by the road above the river
  { kind: 'portal', x: 58, y: 46, kit: 'archive' },

  // lookout: offerings at the shrine
  { kind: 'jars', x: 10, y: 8, seed: 1 },
  { kind: 'flowers', x: 3, y: 10 },
  { kind: 'rock', x: 9, y: 10 },
  { kind: 'torch', x: 11, y: 7 },
  { kind: 'agave', x: 1, y: 9 },
  { kind: 'agave', x: 11, y: 10 },

  // plaza: the interpreter's bench, the church graves, chicha jars at the curaca's gate
  { kind: 'bench', x: 20, y: 15 },
  { kind: 'rock', x: 12, y: 11 },
  { kind: 'rock', x: 12, y: 13 },
  { kind: 'tuft', x: 11, y: 12 },
  { kind: 'flowers', x: 13, y: 12 },
  { kind: 'jars', x: 27, y: 11, seed: 2 },
  { kind: 'jars', x: 33, y: 11, seed: 3 },
  { kind: 'mat', x: 30, y: 11 },
  { kind: 'basket', x: 29, y: 12 },
  { kind: 'tree', x: 8, y: 15, seed: 1 },
  { kind: 'tree', x: 2, y: 19, seed: 2 },
  { kind: 'shrub', x: 24, y: 18 },
  { kind: 'flagpole', x: 26, y: 15, opts: { color: '#c8302a' } },
  { kind: 'mat', x: 14, y: 16 },
  { kind: 'basket', x: 16, y: 17 },
  { kind: 'sacks', x: 31, y: 17, seed: 1, opts: { colors: ['#e8d070', '#c8a040', '#8a5a2a'] } },
  { kind: 'jars', x: 35, y: 18, seed: 4 },
  // the notary's table: desk, sand-shaker and seal, witnesses' bench, the register chest
  { kind: 'desk', x: 39, y: 11, kit: 'archive', opts: { mess: 'tidy' } },
  { kind: 'chair', x: 38, y: 11, kit: 'port' },
  { kind: 'bench', x: 40, y: 13 },
  { kind: 'crate', x: 42, y: 11, kit: 'port' },

  // qollqa level: maize sacks, a basket
  { kind: 'sacks', x: 55, y: 8, seed: 2, opts: { colors: ['#e8d070', '#c8a040', '#d8b858'] } },
  { kind: 'basket', x: 61, y: 9 },
  { kind: 'agave', x: 74, y: 9 },
  // terraces: maize and potato plants, a farmer's basket
  { kind: 'shrub', x: 50, y: 11 },
  { kind: 'shrub', x: 66, y: 11, seed: 2 },
  { kind: 'basket', x: 63, y: 14 },
  { kind: 'shrub', x: 50, y: 14, seed: 3 },
  { kind: 'shrub', x: 72, y: 14, seed: 4 },
  { kind: 'shrub', x: 47, y: 17, seed: 5 },
  { kind: 'tuft', x: 69, y: 17 },
  { kind: 'agave', x: 75, y: 17 },

  // khipu storehouse: the cord rack, baskets of coiled cords
  { kind: 'hide-rack', x: 8, y: 27 },
  { kind: 'basket', x: 2, y: 26 },
  { kind: 'basket', x: 3, y: 27 },
  // weaver: loom post, skeins of wool
  { kind: 'mat', x: 15, y: 26 },
  { kind: 'sacks', x: 18, y: 26, seed: 3, opts: { colors: ['#b8302a', '#d8a030', '#2a3a7a'] } },
  { kind: 'basket', x: 13, y: 27 },
  // steward's lodging: saddle and chest by the door
  { kind: 'crate', x: 27, y: 25, kit: 'port' },
  { kind: 'barrel', x: 28, y: 26, kit: 'port' },
  { kind: 'bench', x: 22, y: 25 },
  // yards
  { kind: 'jars', x: 31, y: 26, seed: 5 },
  { kind: 'haystack', x: 36, y: 27 },
  { kind: 'tree', x: 1, y: 30, seed: 3 },
  { kind: 'agave', x: 11, y: 30 },
  { kind: 'agave', x: 39, y: 31 },
  { kind: 'tuft', x: 25, y: 31 },
  { kind: 'tuft', x: 33, y: 32, seed: 2 },

  // yards: maize drying on mats, beer jars, a quern, chickens' baskets, a hearth
  { kind: 'mat', x: 5, y: 29 },
  { kind: 'sacks', x: 8, y: 30, seed: 5, opts: { colors: ['#e8d070', '#c8a040', '#b8302a'] } },
  { kind: 'quern', x: 14, y: 29, kit: 'neolithic' },
  { kind: 'jars', x: 16, y: 30, seed: 6 },
  { kind: 'hearth', x: 20, y: 29, kit: 'neolithic' },
  { kind: 'basket', x: 21, y: 30 },
  { kind: 'mat', x: 27, y: 29 },
  { kind: 'jars', x: 30, y: 29, seed: 7 },
  { kind: 'tree', x: 34, y: 30, seed: 7 },
  { kind: 'haystack', x: 2, y: 32 },
  { kind: 'rock', x: 18, y: 32 },
  { kind: 'flowers', x: 12, y: 32 },
  { kind: 'shrub', x: 37, y: 33, seed: 10 },
  // the road: drain stones, agave hedges, a resting place
  { kind: 'bench', x: 47, y: 25 },
  { kind: 'jars', x: 49, y: 26, seed: 8 },
  { kind: 'tree', x: 52, y: 28, seed: 8 },
  { kind: 'rock', x: 50, y: 31 },
  { kind: 'shrub', x: 41, y: 33, seed: 11 },
  { kind: 'tree', x: 55, y: 40, seed: 9 },
  { kind: 'rock', x: 53, y: 37 },
  { kind: 'flowers', x: 49, y: 39 },
  { kind: 'tuft', x: 44, y: 41 },
  { kind: 'tuft', x: 52, y: 44, seed: 2 },
  { kind: 'agave', x: 41, y: 27 },
  { kind: 'agave', x: 47, y: 30 },
  { kind: 'agave', x: 43, y: 37 },
  { kind: 'agave', x: 51, y: 41 },
  { kind: 'boulder', x: 49, y: 34 },
  { kind: 'rock', x: 45, y: 44 },
  { kind: 'agave', x: 54, y: 47 },
  // fields below the village
  { kind: 'haystack', x: 9, y: 40 },
  { kind: 'haystack', x: 29, y: 43 },
  { kind: 'basket', x: 13, y: 39 },
  { kind: 'tree', x: 38, y: 40, seed: 4 },
  { kind: 'tree', x: 17, y: 46, seed: 5 },
  { kind: 'boulder', x: 3, y: 45 },
  { kind: 'agave', x: 33, y: 37 },
  { kind: 'shrub', x: 24, y: 41, seed: 6 },
  // pasture east: llamas graze, a herder's shelter
  { kind: 'boulder', x: 58, y: 37 },
  { kind: 'rock', x: 70, y: 41 },
  { kind: 'shrub', x: 73, y: 36, seed: 7 },
  { kind: 'tree', x: 74, y: 44, seed: 6 },
  { kind: 'agave', x: 66, y: 46 },
  // river bank: washing stones, baskets of wool, rocks in the current
  { kind: 'rock', x: 24, y: 51 },
  { kind: 'rock', x: 31, y: 51 },
  { kind: 'basket', x: 27, y: 50 },
  { kind: 'sacks', x: 34, y: 50, seed: 4, opts: { colors: ['#e8e0d0', '#d8c8a8', '#f0e8d8'] } },
  { kind: 'boulder', x: 9, y: 50 },
  { kind: 'shrub', x: 2, y: 50, seed: 8 },
  { kind: 'mooring-post', x: 50, y: 51 },
  { kind: 'mooring-post', x: 53, y: 51 },
  { kind: 'mooring-post', x: 50, y: 56 },
  { kind: 'mooring-post', x: 53, y: 56 },
  // the bridge's fibre hand-ropes
  { kind: 'bunting', x: 50, y: 51, opts: { x2: 50, y2: 56, z: 14, sag: 6, colors: ['#a8905a', '#8a7448'] } },
  { kind: 'bunting', x: 53, y: 51, opts: { x2: 53, y2: 56, z: 14, sag: 6, colors: ['#a8905a', '#8a7448'] } },
  // the far bank
  { kind: 'boulder', x: 6, y: 57 },
  { kind: 'agave', x: 14, y: 58 },
  { kind: 'shrub', x: 22, y: 57, seed: 13 },
  { kind: 'rock', x: 30, y: 58 },
  { kind: 'tree', x: 38, y: 59, seed: 10 },
  { kind: 'agave', x: 45, y: 57 },
  { kind: 'boulder', x: 60, y: 58 },
  { kind: 'shrub', x: 67, y: 57, seed: 14 },
  { kind: 'tree', x: 73, y: 59, seed: 11 },
  { kind: 'rock', x: 26, y: 54 },
  { kind: 'rock', x: 63, y: 53 },
  { kind: 'basket', x: 22, y: 51 },
  { kind: 'rug', x: 30, y: 49, opts: { color: '#b8302a', w: 2, d: 1 } },
  { kind: 'tuft', x: 38, y: 50 },
  { kind: 'tuft', x: 14, y: 51, seed: 3 },
  { kind: 'rock', x: 44, y: 51 },
  { kind: 'shrub', x: 58, y: 51, seed: 12 },
  { kind: 'shrub', x: 62, y: 50, seed: 9 },
  { kind: 'boulder', x: 70, y: 50 },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 56, y: 48 },
  'archive-door': { x: 58, y: 47 },
  plaza: { x: 20, y: 14, wander: { x: 14, y: 13, w: 10, h: 4 } },
  church: { x: 17, y: 11 },
  'curaca-house': { x: 30, y: 12, wander: { x: 28, y: 11, w: 5, h: 2 } },
  'notary-table': { x: 39, y: 12 },
  'register-chest': { x: 42, y: 12 },
  lookout: { x: 7, y: 9 },
  qollqa: { x: 61, y: 8, wander: { x: 52, y: 8, w: 10, h: 2 } },
  terraces: { x: 64, y: 13 },
  'khipu-house': { x: 5, y: 26, wander: { x: 3, y: 25, w: 4, h: 2 } },
  'cord-rack': { x: 8, y: 26 },
  'weaver-house': { x: 16, y: 26 },
  'steward-lodging': { x: 24, y: 25, wander: { x: 23, y: 25, w: 3, h: 2 } },
  road: { x: 45, y: 35 },
  river: { x: 29, y: 50, wander: { x: 25, y: 50, w: 8, h: 1 } },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // the sky and the strip behind the north row
  { x: 0, y: 0, w: 76, h: 6 },
  { x: 12, y: 6, w: 1, h: 4 },
  { x: 35, y: 6, w: 9, h: 2 },
  { x: 43, y: 8, w: 1, h: 2 },
  // ground pockets north of the terrace steps (hidden by the raised tops)
  { x: 44, y: 6, w: 6, h: 4 },
  { x: 44, y: 10, w: 4, h: 3 },
  { x: 44, y: 13, w: 2, h: 3 },
  // hidden behind the second row (lanes at x 0–2, 8, 13, 19–20, 28, 34, 39–41)
  { x: 3, y: 19, w: 5, h: 3 },
  { x: 9, y: 19, w: 4, h: 3 },
  { x: 14, y: 19, w: 5, h: 3 },
  { x: 21, y: 18, w: 7, h: 3 },
  { x: 29, y: 19, w: 5, h: 3 },
  { x: 35, y: 19, w: 4, h: 3 },
  // behind the farmhouses below
  { x: 22, y: 31, w: 5, h: 2 },
  { x: 6, y: 31, w: 4, h: 2 },
  { x: 62, y: 31, w: 5, h: 2 },
  // the far bank (seen, not walked)
  { x: 0, y: 56, w: 51, h: 4 },
  { x: 53, y: 56, w: 23, h: 4 },
  { x: 51, y: 57, w: 2, h: 3 },
];

const extras: Extra[] = [
  // llamas resting (the engine's kneeling camelid)
  { kind: 'camel', x: 61, y: 40, dir: 'left' },
  { kind: 'camel', x: 65, y: 42, dir: 'right' },
  { kind: 'camel', x: 69, y: 39, dir: 'left' },
  { kind: 'camel', x: 52, y: 9, dir: 'right' },
  { kind: 'camel', x: 37, y: 26, dir: 'left' },
  { kind: 'donkey', x: 26, y: 27, dir: 'left' },
  { kind: 'dog', x: 22, y: 16, wander: 3 },
  { kind: 'dog', x: 47, y: 38, wander: 2 },
  { kind: 'pigeon', x: 18, y: 13, wander: 1 },
  { kind: 'pigeon', x: 10, y: 17, wander: 1 },
  { kind: 'goat', x: 30, y: 40, wander: 3 },
];

export default defineMap({
  id: 'age08-huanuco',
  name: 'The Huánuco valley, 1562',
  w: W,
  h: H,
  style: 'andes',
  time: 'day',
  seed: 1562,
  ground,
  terraces: [
    // the lookout rock
    { x: 0, y: 6, w: 12, d: 5, h: 36, face: 'rock', top: 'rock' },
    // Inca terraces climbing to the storehouses
    { x: 50, y: 6, w: 26, d: 4, h: 48, face: 'stone' },
    { x: 48, y: 10, w: 28, d: 3, h: 36, face: 'stone' },
    { x: 46, y: 13, w: 30, d: 3, h: 24, face: 'stone' },
    { x: 44, y: 16, w: 32, d: 3, h: 12, face: 'stone' },
  ],
  stairs: [
    { x: 4, y: 8, w: 2, d: 3, from: 0, to: 36, dir: 'n', material: 'stone' },
    { x: 56, y: 17, w: 2, d: 2, from: 0, to: 12, dir: 'n', material: 'stone' },
    { x: 56, y: 14, w: 2, d: 2, from: 12, to: 24, dir: 'n', material: 'stone' },
    { x: 56, y: 11, w: 2, d: 2, from: 24, to: 36, dir: 'n', material: 'stone' },
    { x: 56, y: 8, w: 2, d: 2, from: 36, to: 48, dir: 'n', material: 'stone' },
  ],
  buildings,
  props,
  anchors,
  collision: { block },
  sketch: {
    'notary-table': [{ x: 37, y: 8, w: 7, h: 6 }],
    qollqa: [{ x: 50, y: 5, w: 26, h: 5 }],
    'khipu-house': [{ x: 2, y: 22, w: 8, h: 6 }],
    terraces: [{ x: 44, y: 10, w: 32, h: 9 }],
  },
  backdrop: {
    horizon: 96,
    sky: ['#3a6ab8', '#5a8ad0', '#8ab4e0', '#c8dcec'],
    layers: [
      { kind: 'mountains', parallax: 0.06, color: '#9aa8c4' },
      { kind: 'mountains', parallax: 0.14, color: '#6a7c8a', y: 100 },
      { kind: 'hills', parallax: 0.26, color: '#4e6a48', y: 100 },
    ],
  },
  atmosphere: { particles: ['motes'], density: 0.6, clouds: true, haze: '#c8d8ec' },
  palette: { lift: '#18284a', grade: '#d8e8ff', gradeAmt: 0.08, water: ['#3a4a50', '#6a7a78', '#a8b8b4'] },
  extras,
});
