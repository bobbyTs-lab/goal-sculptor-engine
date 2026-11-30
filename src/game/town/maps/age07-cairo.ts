/**
 * Mamluk Cairo on a late-summer night in 1324, when Mansa Musa's pilgrimage
 * caravan was camped below the hills. North on the map is roughly east in
 * reality: the Citadel stands on its rocky spur of the Muqattam along the top
 * edge, the cemetery district (Qarafa) with the Malian camp lies below the
 * ridge on the left, and the open square beneath the Citadel on the right.
 * Below them: the caravan gate, a Mamluk mosque, the caravanserai (khan) and
 * the chancery; the money-changers' row, the cloth bazaar, the bakery and the
 * mint; and at the bottom the Nile port with its boats.
 *
 * Layout (rows): 0–4 sky · 5–10 Citadel rock and the Qarafa ridge ·
 * 11–17 Malian camp and the square (citadel-view terrace) · 21–23 caravan
 * gate, mosque, khan, chancery · 24–31 muster ground, khan court, chancery
 * steps · 35–37 bakery, money-changers, bazaar, mint · 38–44 the suq street ·
 * 48–50 quay warehouses · 51–55 quay · 56–59 the Nile.
 *
 * ATTESTED (checked by web search during the build; verify before citing):
 * - Mansa Musa passed through Cairo in 1324 on pilgrimage with a very large
 *   retinue and much gold, and stayed in the Qarafa district. Al-Umari, who
 *   was not an eyewitness and wrote about twelve years later from Cairo
 *   informants, reports that the gold lowered its value in Cairo; later
 *   Mamluk writers also record a fall but disagree on its size.
 * - The Citadel on its spur of the Muqattam was the seat of the Mamluk
 *   sultans. Al-Nasir Muhammad built its mosque in 1318 (enlarged and given
 *   a green-tiled dome in 1335); its two minarets have bulbous tops clad in
 *   green, white and blue faience. A fragment of his striped palace (Qasr
 *   al-Ablaq) survives.
 * - The Qarafa is Cairo's great cemetery district below the Muqattam hills.
 * Not verified, so treated as inferred: a horse market in the square below
 * the Citadel (the Rumayla) in 1324.
 * - Mamluk building in stone with striped (ablaq) courses, carved stucco,
 *   turned-wood mashrabiya screens and tall minarets; caravanserais (khans,
 *   wikalas) with arcaded courtyards; money-changers in the markets.
 *
 * INFERRED (illustrative, not attested for this place):
 * - The layout is a composition, not a plan of Cairo; the camp's position,
 *   the gate, the mint's courtyard and the chancery building are placed for
 *   play. The chancery belongs to the investigation's later layer (c. 1337).
 * - The Malian tents are drawn as open canopies of white and indigo cloth
 *   with a few leather tents of the desert crossing; their forms are inferred.
 * - The kit's minarets end in small domes rather than the Mamluk bulbous or
 *   pavilion tops; striped ablaq courses are suggested by stone colours only.
 * - Awning colours, lantern strings, lamp posts and every shop's goods.
 * - No horses in the engine: donkeys and kneeling camels stand in for the
 *   horse market and the caravan.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect } from '../format';

const W = 76;
const H = 60;

/* --------------------------------- ground ---------------------------------- */
const g = new GroundGrid(W, H, '.');
g.rows(0, 6, ' ');
// the Qarafa ridge and the Citadel rock
g.rect(0, 6, 46, 5, 'o');
g.rect(46, 6, 30, 5, 'r');
// the camp below the ridge: sand and dust
g.rect(0, 11, 32, 10, 's');
g.ragged(11, 3, 'd', 2, 17);
g.replace(0, 11, 32, 10, '.', 's');
g.rect(32, 11, 44, 10, 'd');
// the square beneath the Citadel: flagstones in the middle
g.rect(36, 12, 24, 6, '#');
g.rect(62, 11, 12, 3, '#');
// muster ground before the caravan gate, khan court, chancery forecourt
g.rect(0, 24, 76, 11, 'd');
g.rect(38, 24, 14, 5, '#');
g.rect(55, 24, 10, 4, '#');
g.ragged(28, 4, '.', 2, 23);
// the suq street
g.rect(0, 38, 76, 10, 'd');
g.rect(0, 39, 76, 4, 'c');
g.rect(55, 38, 10, 5, 'b');
// the quay and the river
g.rect(0, 48, 76, 8, '#');
g.rect(0, 51, 76, 5, '#');
g.rows(56, 4, '~');
g.rect(0, 59, 76, 1, 'W');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const STONE = '#d6c4a2';
const STONE2 = '#cdb894';
const STONE3 = '#e0d0b0';
const BRICK = '#b8906a';
const AW_RED = ['#a8382c', '#e4d4ac'];
const AW_BLUE = ['#2f5a7a', '#d8c8a0'];
const AW_OCHRE = ['#c88a2e', '#5a3020'];
const AW_GREEN = ['#3a6a3a', '#e0d0a0'];
const MALI = ['#e8e4d8', '#2a3a6a'];
const MALI2 = ['#2a3a6a', '#d8d0c0'];

const buildings: BuildingDef[] = [
  // the Citadel on its rock: curtain wall and towers at the cliff edge, the palace and mosque behind
  { id: 'citadel-palace', type: 'house', x: 47, y: 7, w: 11, d: 2, h: 56, seed: 1, opts: { elev: 28, band: true, balcony: [3, 8], lit: 0.75, door: 'none', wall: STONE3, clutter: false } },
  { type: 'minaret', x: 61, y: 7, w: 1, d: 1, h: 54, seed: 3, opts: { elev: 28, wall: STONE3 } },
  { type: 'minaret', x: 68, y: 7, w: 1, d: 1, h: 54, seed: 4, opts: { elev: 28, wall: STONE3 } },
  { id: 'citadel-mosque', type: 'house', x: 59, y: 7, w: 12, d: 2, h: 40, seed: 2, opts: { elev: 28, band: true, lit: 0.7, door: 'none', wall: STONE, clutter: false } },
  { type: 'house', x: 71, y: 7, w: 5, d: 2, h: 44, seed: 5, opts: { elev: 28, lit: 0.6, door: 'none', wall: STONE2 } },
  { type: 'wall', x: 46, y: 10, w: 30, d: 1, h: 28, seed: 6, opts: { elev: 28, crenel: true, wall: STONE2 } },
  { type: 'house', x: 49, y: 9, w: 2, d: 2, h: 46, seed: 7, opts: { elev: 28, clutter: false, windows: 'sparse', door: 'none', wall: STONE } },
  { type: 'house', x: 57, y: 9, w: 2, d: 2, h: 46, seed: 8, opts: { elev: 28, clutter: false, windows: 'sparse', door: 'none', wall: STONE } },
  { type: 'house', x: 66, y: 9, w: 2, d: 2, h: 46, seed: 9, opts: { elev: 28, clutter: false, windows: 'sparse', door: 'none', wall: STONE } },
  { type: 'house', x: 74, y: 9, w: 2, d: 2, h: 46, seed: 10, opts: { elev: 28, clutter: false, windows: 'sparse', door: 'none', wall: STONE } },

  // the Qarafa ridge: tomb enclosures and a funerary minaret
  { type: 'house', x: 2, y: 7, w: 4, d: 2, h: 28, seed: 11, opts: { elev: 12, clutter: false, windows: 'none', door: 2, wall: '#cbb894', lit: 0.3 } },
  { type: 'house', x: 9, y: 7, w: 5, d: 2, h: 34, seed: 12, opts: { elev: 12, clutter: false, windows: 'sparse', door: 2, band: true, wall: '#d4c09c', lit: 0.3 } },
  { type: 'minaret', x: 15, y: 7, w: 1, d: 1, h: 66, seed: 13, opts: { elev: 12, wall: '#d4c09c' } },
  { type: 'house', x: 19, y: 7, w: 3, d: 2, h: 26, seed: 14, opts: { elev: 12, clutter: false, windows: 'none', door: 1, wall: '#c4ae88', lit: 0.2 } },
  { type: 'house', x: 26, y: 7, w: 6, d: 2, h: 36, seed: 15, opts: { elev: 12, clutter: false, windows: 'sparse', door: 3, band: true, wall: '#d0bc96', lit: 0.3 } },
  { type: 'minaret', x: 33, y: 7, w: 1, d: 1, h: 58, seed: 16, opts: { elev: 12, wall: '#cbb894' } },
  { type: 'house', x: 35, y: 7, w: 4, d: 2, h: 28, seed: 17, opts: { elev: 12, clutter: false, windows: 'none', door: 2, wall: '#c8b490', lit: 0.2 } },
  { type: 'wall', x: 40, y: 8, w: 6, d: 1, h: 20, seed: 18, opts: { elev: 12, wall: '#c4ae88' } },

  // second row: city houses, the caravan gate and its towers, mosque, khan, chancery
  { type: 'house', x: 0, y: 21, w: 4, d: 3, h: 62, seed: 21, opts: { door: 2, balcony: [1], lamps: true, wall: STONE2 } },
  { type: 'wall', x: 4, y: 22, w: 5, d: 2, h: 44, seed: 22, opts: { crenel: true, wall: STONE } },
  { type: 'house', x: 9, y: 21, w: 3, d: 3, h: 70, seed: 23, opts: { door: 'none', clutter: false, windows: 'sparse', wall: STONE3 } },
  { id: 'caravan-gate', type: 'wall', x: 12, y: 22, w: 4, d: 2, h: 50, seed: 24, opts: { passage: [1, 2], lamps: true, crenel: true, wall: STONE3 } },
  { type: 'house', x: 16, y: 21, w: 3, d: 3, h: 70, seed: 25, opts: { door: 'none', clutter: false, windows: 'sparse', wall: STONE3 } },
  { type: 'wall', x: 19, y: 22, w: 4, d: 2, h: 44, seed: 26, opts: { crenel: true, wall: STONE } },
  { id: 'mosque', type: 'mosque-gate', x: 24, y: 21, w: 12, d: 3, h: 58, seed: 27, opts: { minaret: 0.84, minaretH: 70, wall: STONE } },
  { id: 'khan', type: 'wakala', x: 38, y: 20, w: 15, d: 3, h: 72, seed: 28, opts: { portal: 7, balcony: [3, 11], lit: 0.75, wall: BRICK } },
  { id: 'chancery', type: 'court', x: 55, y: 21, w: 10, d: 3, h: 64, seed: 29, opts: { lamps: true, wall: STONE3 } },
  { type: 'house', x: 66, y: 21, w: 5, d: 3, h: 70, seed: 30, opts: { door: 2, balcony: [2], lamps: true, wall: STONE2 } },
  { type: 'house', x: 71, y: 21, w: 5, d: 3, h: 60, seed: 31, opts: { door: 2, awning: AW_BLUE, wall: STONE } },
  // khan courtyard walls
  { type: 'wall', x: 37, y: 24, w: 1, d: 5, h: 24, seed: 32, opts: { wall: BRICK } },
  { type: 'wall', x: 53, y: 24, w: 1, d: 5, h: 24, seed: 33, opts: { wall: BRICK } },
  { type: 'wall', x: 37, y: 29, w: 17, d: 1, h: 26, seed: 34, opts: { passage: [7, 8], lamps: true, crenel: true, wall: BRICK } },

  // third row: bakery, the money-changers' row, the cloth bazaar, the mint
  { id: 'bakery', type: 'house', x: 0, y: 35, w: 6, d: 3, h: 54, seed: 41, opts: { door: 3, lamps: true, wall: STONE2, lit: 0.8 } },
  { type: 'house', x: 8, y: 35, w: 4, d: 3, h: 58, seed: 42, opts: { door: 2, awning: AW_RED, balcony: [1], wall: STONE } },
  { type: 'house', x: 12, y: 35, w: 4, d: 3, h: 50, seed: 43, opts: { door: 1, awning: AW_OCHRE, lamps: true, wall: STONE3 } },
  { id: 'exchange', type: 'house', x: 16, y: 35, w: 5, d: 3, h: 62, seed: 44, opts: { door: 2, awning: AW_BLUE, balcony: [3], lamps: true, band: true, wall: STONE2, lit: 0.85 } },
  { type: 'house', x: 21, y: 35, w: 4, d: 3, h: 54, seed: 45, opts: { door: 2, awning: AW_GREEN, wall: STONE } },
  { type: 'house', x: 25, y: 35, w: 5, d: 3, h: 60, seed: 46, opts: { door: 1, awning: AW_RED, balcony: [3], lamps: true, wall: STONE3 } },
  { id: 'bazaar', type: 'wakala', x: 34, y: 34, w: 18, d: 3, h: 66, seed: 47, opts: { portal: 9, passage: [9], balcony: [3, 14], lit: 0.8, wall: STONE } },
  { id: 'mint', type: 'house', x: 55, y: 35, w: 10, d: 3, h: 50, seed: 48, opts: { door: 5, windows: 'sparse', lamps: true, wall: '#c0a888', clutter: false } },
  { type: 'house', x: 66, y: 35, w: 5, d: 3, h: 62, seed: 49, opts: { door: 2, balcony: [2], wall: STONE2 } },
  { type: 'house', x: 71, y: 35, w: 5, d: 3, h: 56, seed: 50, opts: { door: 2, awning: AW_OCHRE, lamps: true, wall: STONE } },
  // the mint's courtyard walls
  { type: 'wall', x: 54, y: 38, w: 1, d: 5, h: 22, seed: 51, opts: { wall: '#c0a888' } },
  { type: 'wall', x: 65, y: 38, w: 1, d: 5, h: 22, seed: 52, opts: { wall: '#c0a888' } },
  { type: 'wall', x: 54, y: 43, w: 12, d: 1, h: 24, seed: 53, opts: { passage: [5, 6], lamps: true, wall: '#c0a888' } },

  // quay warehouses facing the river
  { type: 'house', x: 0, y: 48, w: 6, d: 2, h: 44, seed: 61, opts: { door: 3, storeys: 2, awning: AW_OCHRE, wall: BRICK } },
  { type: 'shed', x: 12, y: 49, w: 4, d: 1, h: 26, seed: 62 },
  { type: 'house', x: 17, y: 48, w: 7, d: 2, h: 46, seed: 63, opts: { door: [2, 5], storeys: 2, lamps: true, wall: STONE2 } },
  { type: 'house', x: 26, y: 48, w: 6, d: 2, h: 40, seed: 64, opts: { door: 3, storeys: 2, awning: AW_GREEN, wall: BRICK } },
  { type: 'house', x: 34, y: 48, w: 8, d: 2, h: 44, seed: 65, opts: { door: [2, 6], storeys: 2, lamps: true, wall: STONE } },
  { type: 'house', x: 44, y: 48, w: 6, d: 2, h: 40, seed: 66, opts: { door: 2, storeys: 2, awning: AW_RED, wall: BRICK } },
  { type: 'shed', x: 52, y: 49, w: 4, d: 1, h: 26, seed: 67 },
  { type: 'house', x: 57, y: 48, w: 8, d: 2, h: 46, seed: 68, opts: { door: [3, 6], storeys: 2, lamps: true, wall: STONE3 } },
  { type: 'house', x: 67, y: 48, w: 9, d: 2, h: 42, seed: 69, opts: { door: [2, 6], storeys: 2, awning: AW_BLUE, wall: BRICK } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  // the Archive's doorway on the quay
  { kind: 'portal', x: 9, y: 52, kit: 'archive' },

  // Qarafa ridge palms
  { kind: 'palm', x: 7, y: 9, seed: 1 },
  { kind: 'palm', x: 23, y: 9, seed: 2 },
  { kind: 'palm', x: 39, y: 10, seed: 3 },
  // the Malian camp: canopies of white and indigo cloth, rugs, a cooking fire, banners
  { kind: 'stall', x: 3, y: 13, seed: 1, opts: { goods: 'cloth', awning: MALI, keeper: false } },
  { kind: 'stall', x: 9, y: 12, seed: 2, opts: { goods: 'pots', awning: MALI2, keeper: false } },
  { kind: 'stall', x: 21, y: 13, seed: 3, opts: { goods: 'cloth', awning: MALI } },
  { kind: 'stall', x: 27, y: 12, seed: 4, opts: { goods: 'bread', awning: MALI2, keeper: false } },
  { kind: 'rug', x: 14, y: 14, opts: { color: '#2a3a6a', w: 4, d: 2 } },
  { kind: 'rug', x: 4, y: 16, opts: { color: '#7a2a2a', w: 3, d: 1 } },
  { kind: 'rug', x: 24, y: 16, opts: { color: '#c8a050', w: 3, d: 1 } },
  { kind: 'hearth', x: 8, y: 17 },
  { kind: 'jars', x: 6, y: 18, seed: 1 },
  { kind: 'sacks', x: 10, y: 18, seed: 1, opts: { colors: ['#d8c890', '#c8a860', '#e8dcb0'] } },
  { kind: 'bale', x: 17, y: 17, seed: 1 },
  { kind: 'bale', x: 18, y: 18, seed: 2 },
  { kind: 'sacks', x: 28, y: 17, seed: 2 },
  { kind: 'torch', x: 12, y: 13 },
  { kind: 'torch', x: 18, y: 12 },
  { kind: 'torch', x: 30, y: 15 },
  { kind: 'palm', x: 1, y: 18, seed: 4 },
  { kind: 'palm', x: 31, y: 18, seed: 5 },
  { kind: 'bunting', x: 1, y: 11, opts: { x2: 15, y2: 11, z: 40, sag: 8, colors: ['#e8e4d8', '#2a3a6a', '#d8a838', '#2a3a6a'] } },
  { kind: 'bunting', x: 17, y: 11, opts: { x2: 30, y2: 11, z: 40, sag: 7, colors: ['#2a3a6a', '#e8e4d8', '#d8a838'] } },

  // the square beneath the Citadel: sherbet sellers, storytellers' mats, lamps, the citadel-view terrace
  { kind: 'stall', x: 39, y: 13, seed: 5, opts: { goods: 'fruit', awning: AW_GREEN } },
  { kind: 'stall', x: 55, y: 13, seed: 6, opts: { goods: 'bread', awning: AW_RED } },
  { kind: 'mat', x: 46, y: 16 },
  { kind: 'mat', x: 52, y: 16 },
  { kind: 'jars', x: 42, y: 12, seed: 2 },
  { kind: 'lamp-post', x: 35, y: 15 },
  { kind: 'lamp-post', x: 49, y: 12 },
  { kind: 'lamp-post', x: 59, y: 16 },
  { kind: 'lamp-post', x: 74, y: 16 },
  { kind: 'brazier', x: 44, y: 16 },
  { kind: 'palm', x: 34, y: 12, seed: 6 },
  { kind: 'palm', x: 61, y: 17, seed: 7 },
  { kind: 'well', x: 49, y: 17, seed: 1 },
  { kind: 'lamp-post', x: 63, y: 11 },
  { kind: 'lamp-post', x: 72, y: 11 },
  { kind: 'bench', x: 70, y: 12 },
  { kind: 'lantern-string', x: 37, y: 14, opts: { x2: 58, y2: 14, z: 44, sag: 10 } },

  // muster ground before the caravan gate: water-skins, litters, loads
  { kind: 'jars', x: 3, y: 26, seed: 3 },
  { kind: 'sacks', x: 6, y: 27, seed: 3, opts: { colors: ['#8a6a4a', '#6a4a30', '#a8885a'] } },
  { kind: 'bale', x: 9, y: 26, seed: 3 },
  { kind: 'bale', x: 20, y: 27, seed: 4 },
  { kind: 'sacks', x: 22, y: 26, seed: 4, opts: { colors: ['#8a6a4a', '#6a4a30', '#a8885a'] } },
  { kind: 'torch', x: 11, y: 25 },
  { kind: 'torch', x: 17, y: 25 },
  { kind: 'bunting', x: 4, y: 25, opts: { x2: 23, y2: 25, z: 48, sag: 9, colors: ['#3a7a3a', '#e8e0c8', '#d8a838', '#a8382c'] } },
  { kind: 'lamp-post', x: 1, y: 31 },
  { kind: 'lamp-post', x: 23, y: 31 },
  { kind: 'palm', x: 32, y: 30, seed: 8 },
  { kind: 'brazier', x: 29, y: 26 },
  { kind: 'jars', x: 26, y: 30, seed: 9 },
  { kind: 'jars', x: 2, y: 30, seed: 10 },
  { kind: 'bale', x: 10, y: 30, seed: 9 },
  { kind: 'bale', x: 11, y: 30, seed: 10 },
  { kind: 'sacks', x: 16, y: 31, seed: 12, opts: { colors: ['#8a6a4a', '#6a4a30', '#a8885a'] } },
  { kind: 'rug', x: 28, y: 29, opts: { color: '#6a2a3a', w: 3, d: 1 } },
  { kind: 'bench', x: 4, y: 29 },
  { kind: 'mat', x: 13, y: 29 },
  { kind: 'basket', x: 24, y: 28 },
  // khan courtyard: fountain, stacked goods under the arcade
  { kind: 'well', x: 45, y: 26, seed: 2 },
  { kind: 'bale', x: 39, y: 25, seed: 5 },
  { kind: 'bale', x: 40, y: 25, seed: 6 },
  { kind: 'sacks', x: 50, y: 25, seed: 5 },
  { kind: 'jars', x: 51, y: 27, seed: 4 },
  { kind: 'scales', x: 42, y: 27 },
  { kind: 'brazier', x: 48, y: 27 },
  // chancery forecourt and the copy desk
  { kind: 'scribe-stall', x: 63, y: 26 },
  { kind: 'candles', x: 61, y: 25 },
  { kind: 'pot-plant', x: 56, y: 25 },
  { kind: 'lamp-post', x: 54, y: 30 },
  { kind: 'lamp-post', x: 69, y: 30 },
  { kind: 'bench', x: 58, y: 27 },
  { kind: 'palm', x: 74, y: 28, seed: 9 },

  // the suq street: money-changers' tables, the assay stone, cloth stalls, the bakery oven
  { kind: 'oven', x: 2, y: 39 },
  { kind: 'oven', x: 4, y: 39 },
  { kind: 'stall', x: 3, y: 42, seed: 7, opts: { goods: 'bread', awning: AW_OCHRE } },
  { kind: 'scales', x: 10, y: 39 },
  { kind: 'scales', x: 18, y: 39 },
  { kind: 'scales', x: 27, y: 39 },
  { kind: 'rug', x: 14, y: 39, opts: { color: '#5a2a2a', w: 2, d: 1 } },
  { kind: 'rug', x: 23, y: 39, opts: { color: '#2a3a5a', w: 2, d: 1 } },
  { kind: 'jars', x: 13, y: 38, seed: 5 },
  { kind: 'sacks', x: 21, y: 38, seed: 6, opts: { colors: ['#c8c8d0', '#a8a8b0', '#e0e0e8'] } },
  { kind: 'basket', x: 29, y: 38 },
  { kind: 'scales', x: 32, y: 38 },
  { kind: 'crate', x: 31, y: 38, kit: 'port' },
  { kind: 'stall', x: 37, y: 41, seed: 8, opts: { goods: 'cloth', awning: AW_RED } },
  { kind: 'stall', x: 47, y: 41, seed: 9, opts: { goods: 'cloth', awning: AW_BLUE } },
  { kind: 'bale', x: 41, y: 38, seed: 7 },
  { kind: 'bale', x: 51, y: 38, seed: 8 },
  { kind: 'lantern-string', x: 8, y: 39, opts: { x2: 31, y2: 39, z: 44, sag: 9 } },
  { kind: 'bunting', x: 34, y: 38, opts: { x2: 52, y2: 39, z: 50, sag: 10, colors: ['#a8382c', '#e8c050', '#2f5a7a', '#e8e0d0'] } },
  { kind: 'bunting', x: 9, y: 43, opts: { x2: 33, y2: 43, z: 44, sag: 12 } },
  { kind: 'lamp-post', x: 7, y: 44 },
  { kind: 'lamp-post', x: 33, y: 44 },
  { kind: 'lamp-post', x: 53, y: 44 },
  { kind: 'lamp-post', x: 68, y: 44 },
  { kind: 'palm', x: 72, y: 42, seed: 10 },
  // the mint yard: furnace, anvils, dies, the assay table
  { kind: 'oven', x: 57, y: 39 },
  { kind: 'brazier', x: 59, y: 40 },
  { kind: 'scales', x: 62, y: 39 },
  { kind: 'crate', x: 63, y: 40, kit: 'port' },
  { kind: 'jars', x: 56, y: 41, seed: 6 },
  { kind: 'rock', x: 64, y: 41 },

  // the quay: grain sacks, customs awning, mooring posts, boats
  { kind: 'stall', x: 22, y: 52, seed: 10, opts: { goods: 'books', awning: AW_GREEN } },
  { kind: 'sacks', x: 14, y: 53, seed: 7, opts: { colors: ['#c8a860', '#b89850', '#d8c080'] } },
  { kind: 'sacks', x: 15, y: 54, seed: 8, opts: { colors: ['#c8a860', '#b89850', '#d8c080'] } },
  { kind: 'sacks', x: 31, y: 53, seed: 9, opts: { colors: ['#c8a860', '#b89850', '#d8c080'] } },
  { kind: 'bale', x: 33, y: 54, seed: 9 },
  { kind: 'jars', x: 40, y: 53, seed: 7 },
  { kind: 'scales', x: 25, y: 54 },
  { kind: 'bale', x: 47, y: 53, seed: 10 },
  { kind: 'sacks', x: 49, y: 54, seed: 10 },
  { kind: 'jars', x: 62, y: 53, seed: 8 },
  { kind: 'cart', x: 66, y: 53, seed: 1 },
  { kind: 'lamp-post', x: 18, y: 55 },
  { kind: 'lamp-post', x: 37, y: 55 },
  { kind: 'lamp-post', x: 56, y: 55 },
  { kind: 'mooring-post', x: 12, y: 55 },
  { kind: 'mooring-post', x: 28, y: 55 },
  { kind: 'mooring-post', x: 44, y: 55 },
  { kind: 'mooring-post', x: 60, y: 55 },
  { kind: 'boat', x: 15, y: 57, seed: 1, opts: { rig: 'lateen' } },
  { kind: 'boat', x: 31, y: 57, seed: 2, opts: { rig: 'lateen', flip: true } },
  { kind: 'boat', x: 47, y: 57, seed: 3, opts: { rig: 'lateen' } },
  { kind: 'boat', x: 63, y: 57, seed: 4, opts: { rig: 'skiff', flip: true } },
  { kind: 'boat', x: 72, y: 58, seed: 5, opts: { rig: 'lateen' } },
  { kind: 'palm', x: 1, y: 54, seed: 11 },
  { kind: 'crate', x: 4, y: 53, kit: 'port' },
  { kind: 'bale', x: 5, y: 54, seed: 11 },
  { kind: 'sacks', x: 38, y: 52, seed: 11, opts: { colors: ['#c8a860', '#b89850', '#d8c080'] } },
  { kind: 'basket', x: 42, y: 54 },
  { kind: 'jars', x: 53, y: 52, seed: 9 },
  { kind: 'bale', x: 70, y: 52, seed: 12 },
  { kind: 'rug', x: 58, y: 53, opts: { color: '#6a3a2a', w: 3, d: 1 } },
  { kind: 'boat', x: 39, y: 58, seed: 6, opts: { rig: 'skiff' } },
  { kind: 'boat', x: 4, y: 58, seed: 7, opts: { rig: 'lateen', flip: true } },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 11, y: 54 },
  'archive-door': { x: 9, y: 53 },
  'qarafa-camp': { x: 15, y: 15, wander: { x: 12, y: 14, w: 7, h: 3 } },
  'camp-fire': { x: 8, y: 16 },
  square: { x: 46, y: 15, wander: { x: 40, y: 14, w: 14, h: 3 } },
  'citadel-view': { x: 68, y: 11 },
  'caravan-gate': { x: 14, y: 26, wander: { x: 11, y: 25, w: 6, h: 3 } },
  khan: { x: 45, y: 28 },
  chancery: { x: 59, y: 25, wander: { x: 57, y: 24, w: 5, h: 2 } },
  'copy-desk': { x: 63, y: 27 },
  exchange: { x: 18, y: 40, wander: { x: 14, y: 40, w: 8, h: 2 } },
  'assay-stone': { x: 32, y: 39 },
  bazaar: { x: 43, y: 40, wander: { x: 40, y: 40, w: 7, h: 2 } },
  bakery: { x: 3, y: 39 },
  mint: { x: 60, y: 39 },
  'river-quay': { x: 24, y: 53, wander: { x: 19, y: 52, w: 10, h: 3 } },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // the ridge and the Citadel rock
  { x: 0, y: 0, w: 76, h: 11 },
  // hidden behind the second row (lanes at x 23, 36, 54, 65 and the caravan gate)
  { x: 0, y: 18, w: 13, h: 3 },
  { x: 16, y: 18, w: 7, h: 3 },
  { x: 24, y: 18, w: 12, h: 3 },
  { x: 37, y: 17, w: 17, h: 4 },
  { x: 55, y: 18, w: 10, h: 3 },
  { x: 66, y: 18, w: 10, h: 3 },
  // inside the khan court, behind its south wall
  { x: 38, y: 28, w: 7, h: 1 },
  { x: 47, y: 28, w: 6, h: 1 },
  // hidden behind the third row (lanes at x 6–7, 30–33, 53, 65 and the bazaar portal)
  { x: 0, y: 32, w: 6, h: 3 },
  { x: 8, y: 32, w: 22, h: 3 },
  { x: 34, y: 31, w: 9, h: 3 },
  { x: 44, y: 31, w: 8, h: 3 },
  { x: 55, y: 32, w: 10, h: 3 },
  { x: 66, y: 32, w: 10, h: 3 },
  // inside the mint yard, behind its front wall
  { x: 55, y: 42, w: 5, h: 1 },
  { x: 61, y: 42, w: 4, h: 1 },
  // hidden behind the quay warehouses (lanes at x 6–11, 24–25, 32–33, 42–43, 50–51, 65–66)
  { x: 0, y: 45, w: 6, h: 3 },
  { x: 12, y: 45, w: 12, h: 3 },
  { x: 26, y: 45, w: 6, h: 3 },
  { x: 34, y: 45, w: 8, h: 3 },
  { x: 44, y: 45, w: 6, h: 3 },
  { x: 52, y: 45, w: 13, h: 3 },
  { x: 67, y: 45, w: 9, h: 3 },
];

const extras: Extra[] = [
  { kind: 'camel', x: 5, y: 14, dir: 'right' },
  { kind: 'camel', x: 25, y: 14, dir: 'left' },
  { kind: 'camel', x: 12, y: 18, dir: 'right' },
  { kind: 'camel', x: 29, y: 13, dir: 'left' },
  { kind: 'camel', x: 7, y: 28, dir: 'right' },
  { kind: 'camel', x: 19, y: 29, dir: 'left' },
  { kind: 'donkey', x: 40, y: 16, dir: 'right' },
  { kind: 'donkey', x: 53, y: 15, dir: 'left' },
  { kind: 'donkey', x: 70, y: 53, dir: 'left' },
  { kind: 'cat', x: 24, y: 41, wander: 3 },
  { kind: 'cat', x: 58, y: 28, dir: 'left' },
  { kind: 'pigeon', x: 45, y: 13, wander: 1 },
  { kind: 'pigeon', x: 47, y: 14, wander: 1 },
  { kind: 'pigeon', x: 42, y: 29, wander: 1 },
  { kind: 'dog', x: 36, y: 53, wander: 2 },
];

export default defineMap({
  id: 'age07-cairo',
  name: 'Cairo, 1324',
  w: W,
  h: H,
  style: 'fustat',
  time: 'night',
  seed: 1324,
  ground,
  terraces: [
    { x: 46, y: 6, w: 30, d: 5, h: 28, face: 'rock', top: 'rock' },
    { x: 0, y: 6, w: 46, d: 5, h: 12, face: 'rock', top: 'gravel' },
    { x: 62, y: 11, w: 12, d: 3, h: 16, face: 'stone', top: 'flag', parapet: true },
  ],
  stairs: [{ x: 64, y: 12, w: 2, d: 2, from: 0, to: 16, dir: 'n', material: 'stone' }],
  buildings,
  props,
  lights: [
    { x: 8, y: 16.6, z: 10, r: 90, color: '#ff9040', i: 0.8, flicker: 0.25 },
    { x: 30, y: 24.5, z: 18, r: 70, color: '#ffb060', i: 0.5, flicker: 0.1 },
    { x: 60, y: 24.6, z: 16, r: 70, color: '#ffb060', i: 0.55, flicker: 0.1 },
    { x: 58, y: 39.5, z: 8, r: 70, color: '#ff8030', i: 0.7, flicker: 0.22 },
  ],
  anchors,
  collision: { block },
  sketch: {
    'qarafa-camp': [{ x: 0, y: 11, w: 32, h: 8 }],
    exchange: [{ x: 8, y: 35, w: 26, h: 9 }],
    mint: [{ x: 54, y: 35, w: 12, h: 9 }],
    chancery: [{ x: 55, y: 21, w: 10, h: 8 }],
  },
  backdrop: {
    // the lit sky ends high (horizon 30) so the Citadel below it takes the night light;
    // the Muqattam hills stand on the ridge line (y 96) behind it
    horizon: 30,
    sky: ['#04061a', '#0a1232', '#16204c', '#2a3462'],
    stars: true,
    moon: { x: 120, y: 18, r: 6, color: '#f8f0d8' },
    layers: [
      { kind: 'mountains', parallax: 0.05, color: '#7a80a8', y: 96 },
      { kind: 'hills', parallax: 0.14, color: '#565c84', y: 96 },
    ],
  },
  atmosphere: { particles: ['motes', 'embers', 'fireflies'], density: 1, clouds: true },
  // the void shows only in the sky band below the horizon, where night ambient darkens it to deep blue
  palette: { void: '#b8b8d8' },
  extras,
});
