/**
 * Age XII, "The Migrated Archive": England and Nairobi in 2011, by daylight
 * under a pale sky. The present as history, quiet and exact.
 *
 * North: Hanslope Park, a fenced government site among flat fields, with low
 * brick buildings, a gatehouse and, cut away, a store of shelving and archive
 * boxes. Below it, London: the Great Hall of the Royal Courts of Justice with
 * the judgment board in its corridor, a plain Whitehall office, the National
 * Archives at Kew (a concrete building beside its lake, and its reading room),
 * and an English garden with roses and a wicker chair. Across the middle runs
 * the Archive annex: Halvorsen's Atlas, nearly finished, and a long table for
 * the recurring cast. South: Nairobi, warm and bright: an avenue of
 * jacarandas, the Kenya National Archives behind its columns, a red-earth
 * market lot, and the community hall where veterans of the Emergency meet,
 * with their benches, a framed photograph and the table of statements.
 *
 * No violence is depicted. The Emergency appears only in documents and in the
 * faces of the old. The camps are not reconstructed.
 *
 * Layout (rows): 0–3 sky · 4–17 Hanslope Park and the fields · 22–31 the
 * Great Hall, the Whitehall office, Kew and its reading room · 32–36 London
 * street · 38–47 the Archive annex, a London square and the garden · 52–54
 * Nairobi's north row · 55–59 the avenue · 62–71 the veterans' hall and the
 * market lot.
 *
 * ATTESTED (checked by web search during the build; verify before citing):
 * - The Kenya National Archives occupy a neo-classical former bank building
 *   (built for the National Bank of India, completed c. 1931) on Moi Avenue.
 * - Nairobi is known for its jacaranda trees. The Dedan Kimathi statue
 *   (unveiled 18 February 2007) stands nearby on Kimathi Street; it is not
 *   drawn here.
 * - The Royal Courts of Justice, Strand, is a Victorian Gothic building with a
 *   Great Hall. The National Archives at Kew is a modern concrete building
 *   beside a lake. Hanslope Park is a secure government site in
 *   Buckinghamshire.
 *
 * INFERRED (illustrative, not attested for these places):
 * - The layout is a composition, not a plan: Hanslope, Whitehall, the Strand,
 *   Kew and a southern English garden are drawn as neighbours, and Nairobi is
 *   reached through the Archive annex.
 * - The investigation describes the Kenya National Archives as domed; a dome
 *   is not confirmed here and is not drawn. The columns are a simplification.
 * - The Great Hall's Gothic is suggested by stone walls, tall arched windows
 *   and columns; its pointed arches and mosaic floor are not reproduced.
 * - Hanslope's fence is drawn as a low wall with lamps; wire and cameras are
 *   not drawn. The store's grey boxes are suggested with shelves and crates.
 * - Jacarandas are drawn as broadleaf trees with fallen blossom; the hall,
 *   market, offices, shops and garden are generic.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect } from '../format';

const W = 80;
const H = 74;

/* --------------------------------- ground ---------------------------------- */
const g = new GroundGrid(W, H, 'g');
g.rows(0, 4, ' ');
// Hanslope Park among the fields
g.rect(0, 4, W, 18, 'f');
g.rect(0, 4, W, 2, 'g');
g.rect(17, 7, 46, 9, 'g');
g.rect(17, 10, 46, 5, 'o');
g.rect(38, 15, 4, 21, 'a');
g.rect(0, 17, W, 5, 'g');
// London: the cut-away rooms, the Kew plaza and lake, the street
const room = (x: number, y: number, w: number, h: number, floor: string, door: number) => {
  g.rect(x, y, w, h, '^');
  g.rect(x + 1, y + 1, w - 2, h - 2, floor);
  g.rect(door, y + h - 1, 2, 1, floor);
};
room(31, 8, 17, 8, 'n', 38);
room(0, 22, 22, 10, 'n', 10);
room(24, 22, 14, 10, 'k', 30);
room(58, 22, 22, 10, 'k', 66);
g.rect(42, 24, 16, 8, 'n');
g.rect(44, 27, 12, 4, '~');
g.rect(0, 32, W, 5, 'a');
g.rect(0, 32, W, 1, '#');
g.rect(0, 36, W, 1, '#');
// the Archive annex
room(14, 38, 44, 10, 'w', 36);
g.rect(0, 37, 14, 11, 'g');
g.rect(58, 37, 22, 11, 'g');
g.rect(61, 40, 12, 1, 'o');
g.rect(59, 37, 6, 2, 'f');
g.rect(72, 37, 6, 2, 'f');
g.rect(59, 43, 5, 3, 'f');
g.rect(71, 43, 6, 2, 'f');
// Nairobi
g.rect(0, 48, W, 26, '.');
g.rect(34, 48, 6, 7, 'd');
g.rect(0, 55, W, 1, '#');
g.rect(0, 56, W, 3, 'a');
g.rect(0, 59, W, 1, '#');
g.rect(0, 60, 40, 14, 'd');
g.ragged(63, 6, '.', 2, 21);
room(40, 62, 22, 10, 'w', 50);
g.rect(62, 60, 18, 14, 'g');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const FENCE = { wall: '#a6aaae', windows: 'none' as const, door: 'none' as const, roof: 'flat', clutter: false, storeys: 1 };
const STONE = '#9a9284';

const buildings: BuildingDef[] = [
  /* Hanslope Park: the fence, low brick buildings, the gatehouse */
  { type: 'house', kit: 'industrial', x: 16, y: 6, w: 48, d: 1, h: 14, seed: 301, opts: FENCE },
  { type: 'house', kit: 'industrial', x: 16, y: 7, w: 1, d: 9, h: 14, seed: 302, opts: FENCE },
  { type: 'house', kit: 'industrial', x: 63, y: 7, w: 1, d: 9, h: 14, seed: 303, opts: FENCE },
  { type: 'house', kit: 'industrial', x: 16, y: 16, w: 22, d: 1, h: 14, seed: 304, opts: FENCE },
  { type: 'house', kit: 'industrial', x: 46, y: 16, w: 18, d: 1, h: 14, seed: 305, opts: FENCE },
  { type: 'house', kit: 'industrial', x: 18, y: 8, w: 12, d: 2, h: 34, seed: 306, opts: { roof: 'flat', clutter: false, windows: 'sparse', door: [3, 9], storeys: 1 } },
  { type: 'house', kit: 'industrial', x: 50, y: 8, w: 12, d: 2, h: 32, seed: 307, opts: { roof: 'flat', clutter: false, windows: 'sparse', door: [6], storeys: 1, wall: '#8e4a3a' } },
  { id: 'gatehouse', type: 'house', kit: 'industrial', x: 42, y: 15, w: 4, d: 2, h: 30, seed: 308, opts: { roof: 'flat', clutter: false, door: [1], storeys: 1 } },
  // the store: rows of shelving form its north wall
  { id: 'hanslope-store', type: 'shelves', kit: 'archive', x: 31, y: 8, w: 17, d: 1, h: 44, seed: 309, opts: { ladders: [5, 12] } },

  /* London: the Great Hall of the Royal Courts of Justice */
  { type: 'windows', kit: 'archive', x: 0, y: 22, w: 7, d: 1, h: 64, seed: 311, opts: { wall: STONE, windowsAt: [1.2, 4.2] } },
  { id: 'judgment-board', type: 'wall', kit: 'archive', x: 7, y: 22, w: 6, d: 1, h: 64, seed: 312, opts: { wall: STONE, frames: [0.4, 1.8, 3.2, 4.6], sconces: [0, 5] } },
  { type: 'windows', kit: 'archive', x: 13, y: 22, w: 9, d: 1, h: 64, seed: 313, opts: { wall: STONE, windowsAt: [1.2, 4.2, 7.2] } },
  // a plain Whitehall office with a window onto a courtyard
  { type: 'windows', kit: 'archive', x: 24, y: 22, w: 7, d: 1, h: 64, seed: 314, opts: { wall: '#8a929a', windowsAt: [2.6] } },
  { type: 'wall', kit: 'archive', x: 31, y: 22, w: 7, d: 1, h: 64, seed: 315, opts: { wall: '#8a929a' } },
  // the National Archives at Kew: concrete on pilotis, beside its lake
  { id: 'kew', type: 'block', kit: 'civic20', x: 42, y: 23, w: 16, d: 1, h: 64, seed: 316, opts: { storeys: 4 } },
  // the Kew reading room
  { type: 'windows', kit: 'archive', x: 58, y: 22, w: 9, d: 1, h: 64, seed: 317, opts: { wall: '#b4b0a6', windowsAt: [1.4, 5.4] } },
  { type: 'wall', kit: 'archive', x: 67, y: 22, w: 13, d: 1, h: 64, seed: 318, opts: { wall: '#b4b0a6', frames: [5] } },

  /* the Archive annex: shelving along its north wall */
  { type: 'shelves', kit: 'archive', x: 14, y: 38, w: 12, d: 1, h: 40, seed: 321, opts: { ladders: [4] } },
  { type: 'arch', kit: 'archive', x: 26, y: 38, w: 3, d: 1, h: 40, seed: 322, opts: { wall: '#3a2a3a', passage: [1] } },
  { type: 'shelves', kit: 'archive', x: 29, y: 38, w: 13, d: 1, h: 40, seed: 323, opts: { ladders: [6] } },
  { type: 'shelves', kit: 'archive', x: 42, y: 38, w: 16, d: 1, h: 40, seed: 324, opts: { ladders: [3, 11] } },

  /* Nairobi: the north side of the avenue (y 52, d 3) */
  { id: 'kenya-archives', type: 'house', kit: 'industrial', x: 0, y: 52, w: 18, d: 3, h: 60, seed: 331, opts: { wall: '#ddd4bf', roof: 'flat', clutter: false, door: [9], storeys: 3, windows: 'sparse' } },
  { type: 'block', kit: 'civic20', x: 18, y: 54, w: 16, d: 1, h: 64, seed: 332, opts: { storeys: 4 } },
  { type: 'house', kit: 'civic20', x: 40, y: 52, w: 8, d: 3, h: 46, seed: 333, opts: { door: [3], awning: ['#2a6a4a', '#f0e8d0'], storeys: 2, wall: '#e8d8b0' } },
  { type: 'house', kit: 'civic20', x: 48, y: 52, w: 8, d: 3, h: 50, seed: 334, opts: { door: [4], awning: ['#c84a2a', '#f0e8d0'], storeys: 2, wall: '#d8c090' } },
  { type: 'block', kit: 'civic20', x: 56, y: 54, w: 12, d: 1, h: 60, seed: 335, opts: { storeys: 4 } },
  { type: 'house', kit: 'civic20', x: 68, y: 52, w: 12, d: 3, h: 52, seed: 336, opts: { door: [3, 8], awning: ['#2a4a8a', '#f0e8d0'], storeys: 2, wall: '#e8e0c8' } },

  /* the veterans' hall (cut away) */
  { type: 'wall', kit: 'archive', x: 40, y: 62, w: 6, d: 1, h: 40, seed: 341, opts: { wall: '#c8b08a', frames: [2] } },
  { type: 'arch', kit: 'archive', x: 46, y: 62, w: 3, d: 1, h: 40, seed: 342, opts: { wall: '#c8b08a', passage: [1] } },
  { type: 'wall', kit: 'archive', x: 49, y: 62, w: 13, d: 1, h: 40, seed: 343, opts: { wall: '#c8b08a', sconces: [3, 9] } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  /* Hanslope Park */
  { kind: 'street-lamp', x: 17, y: 7, kit: 'civic20' },
  { kind: 'street-lamp', x: 62, y: 7, kit: 'civic20' },
  { kind: 'street-lamp', x: 37, y: 17, kit: 'civic20' },
  { kind: 'street-lamp', x: 47, y: 17, kit: 'civic20' },
  { kind: 'tree', x: 5, y: 9, seed: 1 },
  { kind: 'tree', x: 10, y: 14, seed: 2 },
  { kind: 'tree', x: 70, y: 10, seed: 3 },
  { kind: 'tree', x: 76, y: 15, seed: 4 },
  { kind: 'shrub', x: 2, y: 19 },
  { kind: 'haystack', x: 8, y: 6 },
  { kind: 'haystack', x: 73, y: 6 },
  // inside the store: aisles of shelving and boxes
  { kind: 'bookcase', x: 33, y: 11, kit: 'archive', opts: { h: 40 } },
  { kind: 'bookcase', x: 35, y: 11, kit: 'archive', opts: { h: 40 } },
  { kind: 'bookcase', x: 42, y: 11, kit: 'archive', opts: { h: 40 } },
  { kind: 'bookcase', x: 44, y: 11, kit: 'archive', opts: { h: 40 } },
  { kind: 'bookcase', x: 33, y: 13, kit: 'archive', opts: { h: 40 } },
  { kind: 'bookcase', x: 44, y: 13, kit: 'archive', opts: { h: 40 } },
  { kind: 'crate', x: 37, y: 10, kit: 'archive' },
  { kind: 'crate', x: 40, y: 10, kit: 'archive' },
  { kind: 'crate', x: 35, y: 14, kit: 'archive' },
  { kind: 'crate', x: 42, y: 14, kit: 'archive' },
  { kind: 'cart', x: 41, y: 13 },
  // outside the low buildings
  { kind: 'bicycle', x: 22, y: 11 },
  { kind: 'crate', x: 27, y: 11, kit: 'civic20' },
  { kind: 'bench', x: 54, y: 11 },
  { kind: 'flagpole', x: 60, y: 12, opts: { color: '#2a3a7a' } },

  /* the Great Hall */
  { kind: 'column', x: 3, y: 25, kit: 'archive', opts: { h: 60 } },
  { kind: 'column', x: 18, y: 25, kit: 'archive', opts: { h: 60 } },
  { kind: 'column', x: 3, y: 29, kit: 'archive', opts: { h: 60 } },
  { kind: 'column', x: 18, y: 29, kit: 'archive', opts: { h: 60 } },
  { kind: 'bench', x: 7, y: 28 },
  { kind: 'bench', x: 14, y: 28 },
  { kind: 'bench', x: 7, y: 30 },
  { kind: 'bench', x: 14, y: 30 },
  { kind: 'cart', x: 15, y: 25 },
  { kind: 'book-stack', x: 16, y: 24, kit: 'archive' },
  { kind: 'crate', x: 5, y: 24, kit: 'archive' },
  { kind: 'book-stack', x: 6, y: 24, kit: 'archive' },
  { kind: 'rug', x: 10, y: 28, opts: { color: '#5a2a2a', w: 4, d: 6 } },

  /* the Whitehall office */
  { kind: 'map-chest', x: 25, y: 23, kit: 'archive' },
  { kind: 'map-chest', x: 35, y: 23, kit: 'archive' },
  { kind: 'desk', x: 27, y: 26, kit: 'civic20', opts: { mess: 'tidy' } },
  { kind: 'desk', x: 33, y: 26, kit: 'civic20', opts: { mess: 'messy' } },
  { kind: 'chair', x: 27, y: 27, kit: 'civic20' },
  { kind: 'chair', x: 33, y: 27, kit: 'civic20' },
  { kind: 'bookcase', x: 35, y: 29, kit: 'archive', opts: { h: 36 } },
  { kind: 'pot-plant', x: 25, y: 30 },
  { kind: 'floor-lamp', x: 29, y: 24, kit: 'civic20' },

  /* Kew: the plaza and lake, then the reading room */
  { kind: 'tree', x: 43, y: 26, seed: 5 },
  { kind: 'tree', x: 56, y: 30, seed: 6 },
  { kind: 'bench', x: 49, y: 25 },
  { kind: 'reeds', x: 44, y: 31 },
  { kind: 'reeds', x: 55, y: 27 },
  { kind: 'desk', x: 62, y: 25, kit: 'civic20', opts: { mess: 'tidy' } },
  { kind: 'chair', x: 62, y: 24, kit: 'civic20' },
  { kind: 'kiosk', x: 71, y: 24, kit: 'civic20' },
  { kind: 'reading-table', x: 70, y: 28, kit: 'archive' },
  { kind: 'chair', x: 69, y: 29, kit: 'archive' },
  { kind: 'chair', x: 71, y: 29, kit: 'archive' },
  { kind: 'reading-table', x: 75, y: 28, kit: 'archive' },
  { kind: 'cart', x: 76, y: 24 },
  { kind: 'pot-plant', x: 59, y: 30 },
  { kind: 'pot-plant', x: 78, y: 30 },

  /* the London street */
  { kind: 'street-lamp', x: 6, y: 32, kit: 'civic20' },
  { kind: 'street-lamp', x: 20, y: 32, kit: 'civic20' },
  { kind: 'street-lamp', x: 44, y: 36, kit: 'civic20' },
  { kind: 'street-lamp', x: 64, y: 32, kit: 'civic20' },
  { kind: 'kiosk', x: 52, y: 32, kit: 'civic20' },
  { kind: 'bicycle', x: 23, y: 33 },
  { kind: 'bench', x: 33, y: 36 },

  /* the London square and the garden */
  { kind: 'tree', x: 3, y: 40, seed: 7 },
  { kind: 'tree', x: 10, y: 44, seed: 8 },
  { kind: 'bench', x: 6, y: 42 },
  { kind: 'shrub', x: 2, y: 46 },
  { kind: 'flowers', x: 60, y: 38 },
  { kind: 'flowers', x: 62, y: 38 },
  { kind: 'flowers', x: 64, y: 38 },
  { kind: 'flowers', x: 74, y: 38 },
  { kind: 'flowers', x: 76, y: 38 },
  { kind: 'flowers', x: 60, y: 43 },
  { kind: 'flowers', x: 62, y: 44 },
  { kind: 'flowers', x: 72, y: 43 },
  { kind: 'flowers', x: 75, y: 45 },
  { kind: 'shrub', x: 59, y: 41 },
  { kind: 'shrub', x: 73, y: 41 },
  { kind: 'shrub', x: 78, y: 41 },
  { kind: 'shrub', x: 65, y: 37 },
  { kind: 'shrub', x: 69, y: 37 },
  { kind: 'shrub', x: 79, y: 46 },
  { kind: 'bench', x: 75, y: 42 },
  { kind: 'tuft', x: 67, y: 45 },
  { kind: 'basket', x: 64, y: 44 },
  { kind: 'tree', x: 70, y: 46, seed: 9 },
  { kind: 'chair', x: 66, y: 42, kit: 'civic20' },
  { kind: 'pot-plant', x: 68, y: 42 },
  { kind: 'well', x: 77, y: 45 },

  /* the Archive annex */
  { kind: 'portal', x: 19, y: 40, kit: 'archive' },
  { kind: 'rug', x: 31, y: 44, opts: { color: '#5a2a3a', w: 14, d: 3 } },
  { kind: 'reading-table', x: 26, y: 43, kit: 'archive' },
  { kind: 'reading-table', x: 29, y: 43, kit: 'archive' },
  { kind: 'reading-table', x: 32, y: 43, kit: 'archive' },
  { kind: 'reading-table', x: 35, y: 43, kit: 'archive' },
  ...[25, 27, 29, 31, 33, 35].flatMap((x) => [
    { kind: 'chair', x, y: 42, kit: 'archive' as const },
    { kind: 'chair', x: x + 1, y: 44, kit: 'archive' as const },
  ]),
  { kind: 'atlas-table', x: 46, y: 43, kit: 'archive' },
  { kind: 'lectern', x: 53, y: 41, kit: 'archive' },
  { kind: 'candelabra', x: 16, y: 45, kit: 'archive' },
  { kind: 'candelabra', x: 41, y: 40, kit: 'archive' },
  { kind: 'candelabra', x: 55, y: 45, kit: 'archive' },
  { kind: 'globe', x: 23, y: 40, kit: 'archive' },
  { kind: 'clock', x: 56, y: 40, kit: 'archive' },
  { kind: 'book-stack', x: 51, y: 45, kit: 'archive' },

  /* Nairobi: the avenue */
  { kind: 'column', x: 2, y: 55, opts: { h: 46 } },
  { kind: 'column', x: 4, y: 55, opts: { h: 46 } },
  { kind: 'column', x: 6, y: 55, opts: { h: 46 } },
  { kind: 'column', x: 12, y: 55, opts: { h: 46 } },
  { kind: 'column', x: 14, y: 55, opts: { h: 46 } },
  { kind: 'column', x: 16, y: 55, opts: { h: 46 } },
  { kind: 'tree', x: 21, y: 59, seed: 10 },
  { kind: 'tree', x: 30, y: 59, seed: 11 },
  { kind: 'tree', x: 64, y: 59, seed: 12 },
  { kind: 'tree', x: 73, y: 59, seed: 13 },
  { kind: 'flowers', x: 20, y: 59 },
  { kind: 'flowers', x: 22, y: 58 },
  { kind: 'flowers', x: 31, y: 58 },
  { kind: 'flowers', x: 63, y: 58 },
  { kind: 'flowers', x: 74, y: 58 },
  { kind: 'street-lamp', x: 25, y: 55, kit: 'civic20' },
  { kind: 'street-lamp', x: 53, y: 55, kit: 'civic20' },
  { kind: 'street-lamp', x: 69, y: 55, kit: 'civic20' },
  { kind: 'kiosk', x: 37, y: 55, kit: 'civic20' },
  { kind: 'bench', x: 9, y: 59 },
  { kind: 'bicycle', x: 43, y: 55 },
  { kind: 'flagpole', x: 8, y: 55, opts: { color: '#1e6a3a' } },

  /* the market lot */
  { kind: 'stall', x: 6, y: 64, seed: 1, opts: { goods: 'fruit', awning: ['#2a6a4a', '#f0e8d0'] } },
  { kind: 'stall', x: 12, y: 64, seed: 2, opts: { goods: 'cloth', awning: ['#c84a2a', '#f0e0c0'] } },
  { kind: 'stall', x: 18, y: 64, seed: 3, opts: { goods: 'books', awning: ['#2a4a8a', '#f0e8d0'] } },
  { kind: 'tree', x: 26, y: 66, seed: 14 },
  { kind: 'flowers', x: 25, y: 67 },
  { kind: 'flowers', x: 27, y: 66 },
  { kind: 'tree', x: 4, y: 70, seed: 15 },
  { kind: 'flowers', x: 5, y: 71 },
  { kind: 'bench', x: 14, y: 69 },
  { kind: 'crate', x: 9, y: 67, kit: 'civic20' },
  { kind: 'sacks', x: 21, y: 66, opts: { colors: ['#c84a2a', '#e8c050', '#3a6a3a'] } },
  { kind: 'bicycle', x: 33, y: 63 },
  { kind: 'tree', x: 35, y: 71, seed: 16 },

  /* the veterans' hall */
  { kind: 'bench', x: 44, y: 66 },
  { kind: 'bench', x: 48, y: 66 },
  { kind: 'bench', x: 52, y: 66 },
  { kind: 'bench', x: 44, y: 68 },
  { kind: 'bench', x: 48, y: 68 },
  { kind: 'bench', x: 52, y: 68 },
  { kind: 'reading-table', x: 57, y: 64, kit: 'archive' },
  { kind: 'book-stack', x: 59, y: 66, kit: 'archive' },
  { kind: 'chair', x: 56, y: 65, kit: 'archive' },
  { kind: 'pot-plant', x: 41, y: 63 },
  { kind: 'pot-plant', x: 60, y: 69 },

  /* the garden beyond */
  { kind: 'tree', x: 66, y: 64, seed: 17 },
  { kind: 'tree', x: 76, y: 68, seed: 18 },
  { kind: 'flowers', x: 65, y: 65 },
  { kind: 'flowers', x: 77, y: 69 },
  { kind: 'shrub', x: 70, y: 71 },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 22, y: 43 },
  'archive-door': { x: 19, y: 41 },
  'atlas-table': { x: 46, y: 44 },
  lectern: { x: 53, y: 42 },
  // England
  'hanslope-gate': { x: 40, y: 18 },
  'hanslope-shelves': { x: 38, y: 12 },
  'court-hall': { x: 10, y: 27, wander: { x: 8, y: 25, w: 6, h: 4 } },
  'judgment-board': { x: 9, y: 23 },
  'whitehall-office': { x: 30, y: 27, wander: { x: 28, y: 25, w: 5, h: 4 } },
  'kew-desk': { x: 62, y: 26, wander: { x: 60, y: 26, w: 5, h: 2 } },
  'kew-catalogue': { x: 71, y: 25 },
  'file-table': { x: 70, y: 30 },
  'garden-chair': { x: 66, y: 43 },
  // Nairobi
  'nairobi-archives': { x: 9, y: 56, wander: { x: 7, y: 56, w: 5, h: 2 } },
  'veterans-hall': { x: 50, y: 67 },
  'hall-door': { x: 47, y: 59 },
  'statement-table': { x: 57, y: 65 },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // behind the London rooms and Kew (the road at 38–41 stays open)
  { x: 0, y: 18, w: 38, h: 4 },
  { x: 42, y: 17, w: 38, h: 5 },
  // behind the annex north wall (the doorway at 27)
  { x: 14, y: 36, w: 13, h: 2 },
  { x: 28, y: 36, w: 30, h: 2 },
  // behind Nairobi's north row (the lane at 34–39 stays open)
  { x: 0, y: 48, w: 34, h: 4 },
  { x: 40, y: 48, w: 40, h: 4 },
  // behind the hall wall (the doorway at 47)
  { x: 40, y: 60, w: 7, h: 2 },
  { x: 48, y: 60, w: 14, h: 2 },
];

const extras: Extra[] = [
  { kind: 'pigeon', x: 30, y: 34, wander: 1 },
  { kind: 'pigeon', x: 31, y: 35, wander: 1 },
  { kind: 'pigeon', x: 8, y: 40, wander: 1 },
  { kind: 'cat', x: 63, y: 44, wander: 2 },
  { kind: 'dog', x: 24, y: 14, wander: 2 },
  { kind: 'pigeon', x: 36, y: 57, wander: 1 },
  { kind: 'dog', x: 30, y: 68, wander: 3 },
  { kind: 'cat', x: 22, y: 70, dir: 'left' },
];

export default defineMap({
  id: 'age12-migrated-archive',
  name: 'London and Nairobi, 2011',
  w: W,
  h: H,
  style: 'civic20',
  time: 'day',
  seed: 2011,
  ground,
  buildings,
  props,
  lights: [
    { x: 38, y: 11, z: 30, r: 70, color: '#e8f0ff', i: 0.5 },
    { x: 34, y: 43, z: 34, r: 100, color: '#ffd8a0', i: 0.35 },
    { x: 50, y: 66, z: 30, r: 80, color: '#ffe0b0', i: 0.3 },
  ],
  anchors,
  collision: { block },
  sketch: {
    hanslope: [{ x: 16, y: 4, w: 48, h: 15 }],
    court: [{ x: 0, y: 22, w: 38, h: 10 }],
    kew: [{ x: 42, y: 21, w: 38, h: 11 }],
    atlas: [{ x: 14, y: 38, w: 44, h: 10 }],
    nairobi: [
      { x: 0, y: 52, w: 34, h: 8 },
      { x: 40, y: 59, w: 22, h: 13 },
    ],
  },
  backdrop: {
    horizon: 64,
    sky: ['#b8c0cc', '#ccd2da', '#dcdfe2', '#e8e8e4'],
    layers: [
      { kind: 'hills', parallax: 0.12, color: '#9aa88e' },
      { kind: 'trees', parallax: 0.3, color: '#7a8a6a' },
    ],
  },
  atmosphere: { particles: ['motes'], density: 0.5, haze: '#e4e8ec', clouds: true },
  extras,
});
