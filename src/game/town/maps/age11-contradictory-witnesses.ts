/**
 * Age XI, "The Contradictory Witnesses": Amritsar in spring 1919, late in a
 * warm afternoon, and the rooms where the killing in the Jallianwala Bagh was
 * later counted and argued over. The map looks across the old city towards
 * the Golden Temple: its gilding and the tank glint beyond the rooftops at
 * the top. Below them: the old city's brick lanes with carved balconies and
 * shop platforms; the Jallianwala Bagh, an irregular open ground closed in by
 * the backs of houses and walls and entered by one narrow lane; the road and
 * the railway; the civil lines and cantonment; and, cut away, the inquiry
 * hall and the Archive annex with its plain wall.
 *
 * NO violence is depicted. The Bagh is shown empty and quiet, as a place of
 * memory: dry grass, a few trees, the well with marigolds, the old samadh.
 * There are no soldiers in the Bagh, no crowd and no marks of firing.
 *
 * Layout (rows): 0–3 sky · 4–11 the tank and the Harmandir Sahib · 12–14
 * marble forecourt at the end of the temple road · 15–17 city row · 18–23
 * lane · 28–29 city row · 30–33 lane by the Bagh · 38–39 the far wall ·
 * 40–52 the Bagh · 53–54 its south side and entrance lane · 55–58 road ·
 * 59–60 railway · 62–63 club, station, barracks · 64–68 civil lines avenue
 * · 70–78 Archive annex, garden, inquiry hall. North on the map is the
 * direction of the temple (in reality the temple lies south of the station
 * and the civil lines).
 *
 * ATTESTED (checked by web search during the build; verify before citing):
 * - The Bagh was enclosed by tightly packed houses; its main entrance was a
 *   single narrow passage; other exits were very narrow gaps between houses.
 * - A strip of ground near the entrance stood higher than the rest.
 * - The well predates 1919. In 1919 it was level with the ground with no
 *   wall above it; the parapet and cover came later (after the 1951 Act). The
 *   map shows the remembered, later well with marigolds, as the
 *   investigation describes it.
 * - An unmarked samadh stood opposite the well before 1919.
 * - The Bagh is a short walk from the Golden Temple (sources give about
 *   1 km or less). The temple stands in its tank, reached by a causeway; its
 *   upper storeys are gilded.
 * - Amritsar was a walled city; the British built Hall Gate in 1866. The
 *   civil lines and cantonment lay outside the old city, by the railway.
 * - The Hunter Committee began on 29 October 1919, heard evidence at Delhi,
 *   Lahore, Ahmedabad and Bombay, and examined Dyer at Lahore on 19 November.
 *
 * INFERRED (illustrative, not attested for these places):
 * - The layout is a composition, not a plan; distances are compressed.
 * - The inquiry hall stands for the Hunter Committee's hearing rooms, which
 *   sat chiefly in Lahore, not Amritsar: its place on this map is a game
 *   device. Its furniture follows the investigation's description.
 * - The Harmandir Sahib is suggested with kit pieces (a gilded block, small
 *   domed kiosks, a gilded finial); its true form is not reproduced. The
 *   causeway and island are not walkable.
 * - House forms use the Fustat kit's brick and plaster with lattice
 *   balconies to suggest Amritsar's brick havelis and carved wooden
 *   balconies; colours and shop platforms are illustrative. The samadh's
 *   small domed form is inferred. Trees in the Bagh follow the
 *   investigation's art direction and are not confirmed for 1919.
 * - The club, station and barracks are generic colonial buildings.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect } from '../format';

const W = 80;
const H = 80;

/* --------------------------------- ground ---------------------------------- */
const g = new GroundGrid(W, H, 'd');
g.rows(0, 4, ' ');
// the temple: the tank, the island, the marble walk
g.rect(0, 4, W, 11, 'n');
g.rect(20, 4, 32, 8, '~');
g.rect(22, 5, 28, 5, 'W');
g.rect(32, 7, 8, 4, 'n');
g.rect(35, 11, 2, 1, 'n');
g.rect(0, 4, 16, 4, 'g');
g.rect(56, 4, 24, 4, 'g');
// flat roofs between the rows (out of reach)
g.rect(0, 8, 16, 7, 'p');
g.rect(56, 8, 24, 7, 'p');
g.rect(0, 24, W, 4, 'p');
g.rect(0, 34, W, 4, 'p');
// the old city lanes (brick down the middle, dust at the edges) and the temple road
g.rect(0, 18, W, 6, 'd');
g.ragged(20, 2, 'b', 1, 3);
g.rect(0, 22, W, 1, 'o');
g.rect(28, 12, 8, 18, 'd');
g.rect(30, 15, 4, 15, 'b');
g.rect(28, 12, 8, 3, 'n');
g.rect(0, 30, W, 4, 'd');
g.ragged(31, 2, 'b', 1, 5);
g.rect(41, 28, 6, 2, 'p');
// the Bagh
g.rect(13, 40, 37, 13, 'y');
g.ragged(43, 4, 'd', 2, 17);
g.rect(13, 47, 37, 2, 'y');
g.rect(26, 48, 10, 4, 'd');
g.rect(30, 53, 2, 2, 'd');
// west and east streets, the open ground
g.rect(0, 34, 10, 21, 'd');
g.rect(53, 34, 27, 21, 'd');
g.rect(60, 40, 20, 14, 'y');
// road, railway, civil lines
g.rect(0, 55, W, 4, 'd');
g.rect(0, 59, W, 2, 'o');
g.rect(30, 59, 4, 2, 'd');
g.rect(0, 61, W, 3, 'g');
g.rect(0, 64, W, 5, 'o');
g.rect(0, 69, W, 11, 'g');
// cut-away rooms: the Archive annex and the inquiry hall
for (const r of [
  { x: 0, w: 18, floor: 'w' },
  { x: 36, w: 28, floor: 'w' },
]) {
  g.rect(r.x, 70, r.w, 9, '^');
  g.rect(r.x + 1, 71, r.w - 2, 7, r.floor);
}
g.rect(18, 70, 18, 10, 'g');
g.rect(25, 70, 3, 10, 'o');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const GOLD = '#d8a840';
const BRICK = ['#a8684a', '#b47a58', '#9a6046', '#c08a62', '#ae7050'];
const PLASTER = ['#d8c4a0', '#e2d2b0', '#cdb894'];
const AW_RED = ['#a83a2c', '#e8d8b0'];
const AW_SAFFRON = ['#d88a2a', '#f0e0b8'];
const AW_BLUE = ['#2f5a7a', '#e0d4b0'];
const AW_GREEN = ['#3a6a3a', '#e0d0a0'];
const bare = (wall: string) => ({ wall, windows: 'sparse' as const, door: 'none' as const, clutter: false, storeys: 3 });

const buildings: BuildingDef[] = [
  /* the Harmandir Sahib on its island (kit pieces; see the note above) */
  { id: 'harmandir', type: 'house', kit: 'fustat', x: 33, y: 7, w: 6, d: 2, h: 38, seed: 201, opts: { elev: 6, wall: GOLD, accent: '#a87020', windows: 'dense', clutter: false, door: [3], storeys: 2, lit: 0.85, band: true } },
  { type: 'minaret', kit: 'fustat', x: 33, y: 9, w: 1, d: 0, h: 20, seed: 202, solid: false, opts: { elev: 44, wall: GOLD } },
  { type: 'granary', kit: 'sahel', x: 35, y: 9, w: 2, d: 0, h: 14, seed: 203, solid: false, opts: { elev: 44, wall: '#e0b04a' } },
  { type: 'minaret', kit: 'fustat', x: 38, y: 9, w: 1, d: 0, h: 20, seed: 204, solid: false, opts: { elev: 44, wall: GOLD } },
  // white ranges about the tank
  { type: 'house', kit: 'fustat', x: 2, y: 5, w: 7, d: 3, h: 50, seed: 205, opts: { wall: '#ece4d4', door: [3], clutter: false, balcony: [1, 5], lit: 0.6 } },
  { type: 'house', kit: 'fustat', x: 9, y: 5, w: 7, d: 3, h: 56, seed: 206, opts: { wall: '#e6dccb', door: [2, 5], clutter: false, lit: 0.6 } },
  { type: 'house', kit: 'fustat', x: 56, y: 5, w: 8, d: 3, h: 54, seed: 207, opts: { wall: '#ece4d4', door: [4], clutter: false, balcony: [2, 6], lit: 0.6 } },
  { type: 'house', kit: 'fustat', x: 64, y: 5, w: 8, d: 3, h: 48, seed: 208, opts: { wall: '#e2d8c6', door: [2, 6], clutter: false, lit: 0.6 } },

  /* old city, north row (y 15, d 3) */
  { type: 'house', kit: 'fustat', x: 0, y: 15, w: 7, d: 3, h: 64, seed: 211, opts: { wall: BRICK[0], door: [3], balcony: [1, 5], awning: AW_RED, clutter: false } },
  { type: 'house', kit: 'fustat', x: 7, y: 15, w: 7, d: 3, h: 70, seed: 212, opts: { wall: PLASTER[0], door: [2], balcony: [4], lamps: true, clutter: false } },
  { type: 'house', kit: 'fustat', x: 14, y: 15, w: 7, d: 3, h: 60, seed: 213, opts: { wall: BRICK[1], door: [4], awning: AW_SAFFRON, clutter: false } },
  { type: 'house', kit: 'fustat', x: 21, y: 15, w: 7, d: 3, h: 66, seed: 214, opts: { wall: BRICK[2], door: [2], balcony: [1, 5], lamps: true, clutter: false } },
  { type: 'house', kit: 'fustat', x: 36, y: 15, w: 7, d: 3, h: 62, seed: 215, opts: { wall: BRICK[3], door: [3], balcony: [5], awning: AW_BLUE, clutter: false } },
  { type: 'house', kit: 'fustat', x: 43, y: 15, w: 7, d: 3, h: 70, seed: 216, opts: { wall: PLASTER[1], door: [2], balcony: [1, 4], clutter: false } },
  { type: 'house', kit: 'fustat', x: 50, y: 15, w: 7, d: 3, h: 58, seed: 217, opts: { wall: BRICK[4], door: [4], awning: AW_GREEN, lamps: true, clutter: false } },
  { type: 'house', kit: 'fustat', x: 57, y: 15, w: 7, d: 3, h: 66, seed: 218, opts: { wall: BRICK[0], door: [2], balcony: [5], clutter: false } },
  { type: 'house', kit: 'fustat', x: 64, y: 15, w: 8, d: 3, h: 60, seed: 219, opts: { wall: PLASTER[2], door: [3], balcony: [1, 6], awning: AW_RED, clutter: false } },
  { type: 'house', kit: 'fustat', x: 72, y: 15, w: 8, d: 3, h: 68, seed: 220, opts: { wall: BRICK[1], door: [4], balcony: [2], lamps: true, clutter: false } },

  /* old city, south row (y 28, d 2) */
  { type: 'house', kit: 'fustat', x: 0, y: 28, w: 9, d: 2, h: 56, seed: 221, opts: { wall: BRICK[2], door: [3], balcony: [6], clutter: false } },
  // the relief committee's house: its upstairs room opens onto the terrace in front
  { id: 'relief-house', type: 'house', kit: 'fustat', x: 9, y: 28, w: 9, d: 2, h: 44, seed: 222, opts: { elev: 24, wall: PLASTER[0], door: [4], lamps: true, clutter: false, lit: 0.8 } },
  { type: 'house', kit: 'fustat', x: 18, y: 28, w: 10, d: 2, h: 52, seed: 223, opts: { wall: BRICK[3], door: [3, 7], awning: AW_SAFFRON, clutter: false } },
  { type: 'house', kit: 'fustat', x: 36, y: 28, w: 4, d: 2, h: 58, seed: 224, opts: { wall: BRICK[4], door: [2], balcony: [1], clutter: false } },
  // the courtyard off the lane
  { id: 'courtyard-house', type: 'house', kit: 'fustat', x: 41, y: 26, w: 6, d: 2, h: 40, seed: 225, opts: { wall: '#d0b48c', door: [2], clutter: false, storeys: 2 } },
  { type: 'wall', kit: 'fustat', x: 40, y: 26, w: 1, d: 4, h: 22, seed: 226, opts: { wall: '#b88a64', door: 'none' } },
  { type: 'wall', kit: 'fustat', x: 47, y: 26, w: 1, d: 4, h: 22, seed: 227, opts: { wall: '#b88a64', door: 'none' } },
  // the Congress inquiry's rented office
  { id: 'congress', type: 'house', kit: 'fustat', x: 48, y: 28, w: 8, d: 2, h: 56, seed: 228, opts: { wall: PLASTER[1], door: [3], awning: AW_GREEN, lamps: true, clutter: false, lit: 0.8 } },
  { type: 'house', kit: 'fustat', x: 56, y: 28, w: 8, d: 2, h: 60, seed: 229, opts: { wall: BRICK[0], door: [4], balcony: [2, 6], clutter: false } },
  { type: 'house', kit: 'fustat', x: 64, y: 28, w: 8, d: 2, h: 52, seed: 230, opts: { wall: BRICK[1], door: [3], awning: AW_RED, clutter: false } },
  { type: 'house', kit: 'fustat', x: 72, y: 28, w: 8, d: 2, h: 62, seed: 231, opts: { wall: PLASTER[2], door: [2], balcony: [5], clutter: false } },

  /* the Bagh: the far wall of bare house backs, the side ranges, the south side */
  { id: 'far-backs-1', type: 'house', kit: 'fustat', x: 13, y: 38, w: 7, d: 2, h: 70, seed: 241, opts: bare('#a66a4c') },
  { id: 'far-backs-2', type: 'house', kit: 'fustat', x: 20, y: 38, w: 7, d: 2, h: 62, seed: 242, opts: bare('#b4805e') },
  { id: 'far-wall', type: 'wall', kit: 'fustat', x: 27, y: 38, w: 8, d: 2, h: 44, seed: 243, opts: { wall: '#a87452', door: 'none' } },
  { id: 'far-backs-3', type: 'house', kit: 'fustat', x: 35, y: 38, w: 7, d: 2, h: 66, seed: 244, opts: bare('#9c6448') },
  { id: 'far-backs-4', type: 'house', kit: 'fustat', x: 42, y: 38, w: 8, d: 2, h: 72, seed: 245, opts: bare('#ae7656') },
  { type: 'house', kit: 'fustat', x: 10, y: 38, w: 3, d: 15, h: 52, seed: 246, opts: bare('#a46e50') },
  { type: 'house', kit: 'fustat', x: 50, y: 38, w: 3, d: 15, h: 52, seed: 247, opts: bare('#b07a58') },
  { type: 'wall', kit: 'fustat', x: 13, y: 53, w: 9, d: 2, h: 22, seed: 248, opts: { wall: '#a87452', door: 'none' } },
  { type: 'house', kit: 'fustat', x: 22, y: 53, w: 8, d: 2, h: 24, seed: 249, opts: { wall: '#b4805e', windows: 'sparse', door: [2], clutter: false, storeys: 1 } },
  { type: 'house', kit: 'fustat', x: 32, y: 53, w: 8, d: 2, h: 24, seed: 250, opts: { wall: '#a66a4c', windows: 'sparse', door: [5], clutter: false, storeys: 1 } },
  { type: 'wall', kit: 'fustat', x: 40, y: 53, w: 10, d: 2, h: 22, seed: 251, opts: { wall: '#ae7656', door: 'none' } },
  // the samadh opposite the well (small domed form: inferred)
  { id: 'samadh', type: 'minaret', kit: 'fustat', x: 44, y: 44, w: 1, d: 1, h: 22, seed: 252, opts: { wall: '#e4dccb' } },

  /* west and east of the Bagh */
  { type: 'house', kit: 'fustat', x: 0, y: 36, w: 5, d: 4, h: 44, seed: 261, opts: { wall: BRICK[3], door: [2], clutter: false } },
  { type: 'house', kit: 'fustat', x: 0, y: 46, w: 5, d: 4, h: 40, seed: 262, opts: { wall: PLASTER[1], door: [2], awning: AW_BLUE, clutter: false } },
  { type: 'house', kit: 'fustat', x: 59, y: 35, w: 7, d: 3, h: 56, seed: 263, opts: { wall: BRICK[4], door: [3], balcony: [1, 5], clutter: false } },
  { type: 'house', kit: 'fustat', x: 66, y: 35, w: 7, d: 3, h: 60, seed: 264, opts: { wall: PLASTER[0], door: [2], lamps: true, clutter: false } },
  { type: 'house', kit: 'fustat', x: 73, y: 35, w: 7, d: 3, h: 52, seed: 265, opts: { wall: BRICK[2], door: [4], awning: AW_SAFFRON, clutter: false } },

  /* civil lines and cantonment (y 62, d 2) */
  { id: 'club', type: 'civic', kit: 'civic20', x: 1, y: 62, w: 12, d: 2, h: 50, seed: 271, opts: { wall: '#ece2c8', storeys: 2 } },
  { id: 'station', type: 'house', kit: 'industrial', x: 37, y: 62, w: 11, d: 2, h: 46, seed: 272, opts: { door: [3, 8], storeys: 2, lamps: true, wall: '#a85a40' } },
  { id: 'barracks', type: 'house', kit: 'civic20', x: 58, y: 62, w: 16, d: 2, h: 44, seed: 273, opts: { wall: '#e0cc9a', door: [4, 11], storeys: 2, awning: ['#6a5a3a', '#e0d0a8'] } },

  /* the cut-away rooms' north walls (y 70, d 1, h 44) */
  // the Archive annex: a plain wall where names can be written
  { id: 'plain-wall', type: 'wall', kit: 'archive', x: 0, y: 70, w: 6, d: 1, h: 44, seed: 281, opts: { wall: '#cfc6b4' } },
  { type: 'arch', kit: 'archive', x: 6, y: 70, w: 3, d: 1, h: 44, seed: 282, opts: { wall: '#cfc6b4', passage: [1] } },
  { type: 'wall', kit: 'archive', x: 9, y: 70, w: 9, d: 1, h: 44, seed: 283, opts: { wall: '#cfc6b4' } },
  // the inquiry hall
  { type: 'wall', kit: 'archive', x: 36, y: 70, w: 7, d: 1, h: 44, seed: 284, opts: { wall: '#d8ccaa', frames: [2], sconces: [5] } },
  { type: 'arch', kit: 'archive', x: 43, y: 70, w: 3, d: 1, h: 44, seed: 285, opts: { wall: '#d8ccaa', passage: [1] } },
  { type: 'wall', kit: 'archive', x: 46, y: 70, w: 18, d: 1, h: 44, seed: 286, opts: { wall: '#d8ccaa', frames: [3, 8, 13], sconces: [1, 6, 11, 16] } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  /* the temple forecourt and the tank's edge */
  { kind: 'tree', x: 17, y: 9, seed: 1 },
  { kind: 'tree', x: 54, y: 10, seed: 2 },
  { kind: 'lamp-post', x: 28, y: 13 },
  { kind: 'lamp-post', x: 35, y: 13 },
  { kind: 'flowers', x: 30, y: 12 },
  { kind: 'flowers', x: 33, y: 12 },

  /* the upper lane */
  { kind: 'stall', x: 4, y: 20, seed: 1, opts: { goods: 'spice', awning: AW_RED } },
  { kind: 'stall', x: 11, y: 20, seed: 2, opts: { goods: 'pots', awning: AW_SAFFRON } },
  { kind: 'stall', x: 18, y: 20, seed: 3, opts: { goods: 'fruit', awning: AW_GREEN } },
  { kind: 'stall', x: 40, y: 20, seed: 4, opts: { goods: 'cloth', awning: AW_BLUE } },
  { kind: 'stall', x: 54, y: 20, seed: 5, opts: { goods: 'bread', awning: AW_RED } },
  { kind: 'stall', x: 68, y: 20, seed: 6, opts: { goods: 'spice', awning: AW_SAFFRON } },
  { kind: 'sacks', x: 24, y: 22, seed: 1, opts: { colors: ['#d88a2a', '#a83a2c', '#e8c050'] } },
  { kind: 'jars', x: 47, y: 22, seed: 1 },
  { kind: 'basket', x: 61, y: 22 },
  { kind: 'mat', x: 74, y: 22 },
  { kind: 'bicycle', x: 33, y: 21 },
  { kind: 'cart', x: 7, y: 23, seed: 3 },
  { kind: 'jars', x: 15, y: 22, seed: 3 },
  { kind: 'basket', x: 50, y: 22 },
  { kind: 'bench', x: 63, y: 21 },
  { kind: 'sacks', x: 72, y: 22, seed: 2 },
  { kind: 'lamp-bracket', kit: 'fustat', x: 9, y: 18 },
  { kind: 'lamp-bracket', kit: 'fustat', x: 45, y: 18 },
  { kind: 'lamp-bracket', kit: 'fustat', x: 63, y: 18 },
  { kind: 'bunting', x: 1, y: 22, opts: { x2: 26, y2: 21, z: 44, sag: 10, colors: ['#d88a2a', '#e8e0d0', '#3a6a3a', '#a83a2c'] } },
  { kind: 'bunting', x: 37, y: 21, opts: { x2: 78, y2: 22, z: 46, sag: 12, colors: ['#d88a2a', '#e8e0d0', '#2f5a7a', '#a83a2c'] } },

  /* the lane by the Bagh */
  { kind: 'desk', x: 14, y: 30, kit: 'archive', opts: { mess: 'messy' } },
  { kind: 'candles', x: 14, y: 30, opts: { z: 12 } },
  { kind: 'stall', x: 22, y: 31, seed: 7, opts: { goods: 'cloth', awning: AW_SAFFRON } },
  { kind: 'mat', x: 24, y: 32 },
  { kind: 'chalkboard', x: 27, y: 30, kit: 'archive' },
  { kind: 'jars', x: 44, y: 28, seed: 2 },
  { kind: 'pot-plant', x: 46, y: 28 },
  { kind: 'desk', x: 51, y: 30, kit: 'archive', opts: { mess: 'messy' } },
  { kind: 'book-stack', x: 53, y: 30, kit: 'archive' },
  { kind: 'crate', x: 54, y: 30, kit: 'archive' },
  { kind: 'lamp-post', x: 35, y: 32 },
  { kind: 'lamp-post', x: 66, y: 32 },
  { kind: 'basket', x: 60, y: 31 },

  /* the Bagh: the well with marigolds, scrub, a few trees. Nothing else. */
  { kind: 'well', x: 18, y: 45, seed: 3 },
  { kind: 'flowers', x: 17, y: 46 },
  { kind: 'flowers', x: 19, y: 46 },
  { kind: 'flowers', x: 16, y: 45 },
  { kind: 'tree', x: 24, y: 42, seed: 3 },
  { kind: 'tree', x: 40, y: 41, seed: 4 },
  { kind: 'tree', x: 47, y: 50, seed: 5 },
  { kind: 'shrub', x: 15, y: 51 },
  { kind: 'tuft', x: 21, y: 48 },
  { kind: 'tuft', x: 33, y: 44 },
  { kind: 'tuft', x: 38, y: 47 },
  { kind: 'tuft', x: 28, y: 41 },
  { kind: 'tuft', x: 45, y: 47 },
  { kind: 'tuft', x: 14, y: 42 },

  /* west and east */
  { kind: 'tree', x: 7, y: 44, seed: 6 },
  { kind: 'cart', x: 6, y: 51, seed: 1 },
  { kind: 'tree', x: 62, y: 45, seed: 7 },
  { kind: 'tree', x: 74, y: 49, seed: 8 },
  { kind: 'well', x: 68, y: 46, seed: 4 },
  { kind: 'stall', x: 57, y: 42, seed: 8, opts: { goods: 'fruit', awning: AW_GREEN } },
  { kind: 'shrub', x: 78, y: 42 },

  /* the road and the railway */
  { kind: 'lamp-post', x: 12, y: 56 },
  { kind: 'lamp-post', x: 44, y: 56 },
  { kind: 'lamp-post', x: 66, y: 56 },
  { kind: 'cart', x: 20, y: 57, seed: 2 },
  { kind: 'bicycle', x: 37, y: 57 },
  { kind: 'tree', x: 4, y: 58, seed: 9 },
  { kind: 'tree', x: 56, y: 57, seed: 10 },
  { kind: 'mooring-post', x: 29, y: 59 },
  { kind: 'mooring-post', x: 34, y: 59 },
  { kind: 'mooring-post', x: 29, y: 60 },
  { kind: 'mooring-post', x: 34, y: 60 },

  /* the civil lines avenue */
  { kind: 'chair', x: 4, y: 64, kit: 'civic20' },
  { kind: 'chair', x: 6, y: 64, kit: 'civic20' },
  { kind: 'chair', x: 9, y: 64, kit: 'civic20' },
  { kind: 'desk', x: 7, y: 64, kit: 'civic20', opts: { mess: 'tidy' } },
  { kind: 'tree', x: 16, y: 63, seed: 11 },
  { kind: 'tree', x: 23, y: 63, seed: 12 },
  { kind: 'tree', x: 51, y: 63, seed: 13 },
  { kind: 'tree', x: 77, y: 63, seed: 14 },
  { kind: 'tree', x: 20, y: 68, seed: 15 },
  { kind: 'tree', x: 33, y: 68, seed: 16 },
  { kind: 'tree', x: 70, y: 68, seed: 17 },
  { kind: 'lamp-post', x: 14, y: 66 },
  { kind: 'lamp-post', x: 30, y: 66 },
  { kind: 'lamp-post', x: 48, y: 66 },
  { kind: 'lamp-post', x: 76, y: 66 },
  { kind: 'bicycle', x: 56, y: 65 },
  { kind: 'flagpole', x: 75, y: 63, opts: { color: '#3a4a6a' } },

  /* the Archive annex */
  { kind: 'portal', x: 12, y: 72, kit: 'archive' },
  { kind: 'rug', x: 7, y: 76, opts: { color: '#4a3a3a', w: 9, d: 3 } },
  { kind: 'atlas-table', x: 5, y: 75, kit: 'archive' },
  { kind: 'lectern', x: 14, y: 75, kit: 'archive' },
  { kind: 'candles', x: 2, y: 71, kit: 'archive' },
  { kind: 'candles', x: 16, y: 71, kit: 'archive' },
  { kind: 'bench', x: 10, y: 77, kit: 'archive' },

  /* the garden between */
  { kind: 'flowers', x: 20, y: 72 },
  { kind: 'flowers', x: 22, y: 75 },
  { kind: 'flowers', x: 31, y: 73 },
  { kind: 'flowers', x: 33, y: 76 },
  { kind: 'shrub', x: 19, y: 77 },
  { kind: 'tree', x: 30, y: 78, seed: 18 },
  { kind: 'bench', x: 22, y: 71 },

  /* the inquiry hall */
  { kind: 'rug', x: 51, y: 75, opts: { color: '#2e4a34', w: 12, d: 3 } },
  { kind: 'reading-table', x: 48, y: 74 },
  { kind: 'reading-table', x: 51, y: 74 },
  { kind: 'reading-table', x: 54, y: 74 },
  ...[47, 48, 49, 50, 52, 53, 54, 55].map((x) => ({ kind: 'chair', x, y: 73, kit: 'archive' as const })),
  { kind: 'armchair', x: 51, y: 77, kit: 'archive' },
  { kind: 'desk', x: 58, y: 75, kit: 'archive', opts: { mess: 'tidy' } },
  { kind: 'chair', x: 58, y: 76, kit: 'archive' },
  { kind: 'crate', x: 61, y: 75, kit: 'archive' },
  { kind: 'book-stack', x: 62, y: 72, kit: 'archive' },
  { kind: 'book-stack', x: 37, y: 72, kit: 'archive' },
  { kind: 'clock', x: 39, y: 71, kit: 'archive' },
  { kind: 'pot-plant', x: 62, y: 77 },
  { kind: 'pot-plant', x: 37, y: 77 },

  /* the lawn east of the hall */
  { kind: 'tree', x: 67, y: 73, seed: 19 },
  { kind: 'tree', x: 76, y: 77, seed: 20 },
  { kind: 'flowers', x: 71, y: 75 },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 9, y: 74 },
  'archive-door': { x: 12, y: 73 },
  'atlas-table': { x: 5, y: 76 },
  lectern: { x: 14, y: 76 },
  // the temple road and the old city
  'temple-road': { x: 31, y: 14, wander: { x: 29, y: 13, w: 6, h: 3 } },
  'notice-board': { x: 28, y: 31 },
  'cloth-shop': { x: 22, y: 32, wander: { x: 20, y: 32, w: 5, h: 1 } },
  'relief-room': { x: 12, y: 30, wander: { x: 11, y: 30, w: 5, h: 2 } },
  'courtyard-door': { x: 43, y: 28, wander: { x: 41, y: 28, w: 5, h: 2 } },
  'congress-office': { x: 52, y: 31 },
  // the Bagh
  'lane-mouth': { x: 30, y: 54 },
  'raised-ground': { x: 31, y: 49 },
  'far-wall': { x: 31, y: 41 },
  well: { x: 18, y: 46 },
  // civil lines and the inquiry
  'club-veranda': { x: 7, y: 65, wander: { x: 3, y: 65, w: 8, h: 1 } },
  'barracks-step': { x: 62, y: 64 },
  'inquiry-table': { x: 50, y: 75, wander: { x: 47, y: 75, w: 9, h: 1 } },
  'evidence-box': { x: 61, y: 76 },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // the tank's island and causeway are not walkable
  { x: 32, y: 7, w: 8, h: 5 },
  // behind the north city row (the temple road at 28–35 stays open)
  { x: 0, y: 8, w: 28, h: 7 },
  { x: 36, y: 8, w: 44, h: 7 },
  // behind the south city row (the temple road and the courtyard stay open)
  { x: 0, y: 24, w: 28, h: 4 },
  { x: 36, y: 24, w: 44, h: 2 },
  { x: 36, y: 26, w: 4, h: 2 },
  { x: 48, y: 24, w: 32, h: 4 },
  // behind the Bagh's far wall
  { x: 10, y: 34, w: 43, h: 4 },
  // behind the Bagh's south side (the entrance lane stays open)
  { x: 13, y: 52, w: 17, h: 1 },
  { x: 32, y: 52, w: 18, h: 1 },
  // behind the civil-lines row
  { x: 1, y: 61, w: 12, h: 1 },
  { x: 37, y: 61, w: 11, h: 1 },
  { x: 58, y: 61, w: 16, h: 1 },
  // behind the cut-away rooms (doorways at 7 and 44)
  { x: 0, y: 67, w: 7, h: 3 },
  { x: 8, y: 67, w: 10, h: 3 },
  { x: 36, y: 67, w: 8, h: 3 },
  { x: 45, y: 67, w: 19, h: 3 },
];

const extras: Extra[] = [
  { kind: 'pigeon', x: 30, y: 13, wander: 1 },
  { kind: 'pigeon', x: 32, y: 14, wander: 1 },
  { kind: 'pigeon', x: 34, y: 12, wander: 1 },
  { kind: 'pigeon', x: 29, y: 15, wander: 1 },
  { kind: 'pigeon', x: 22, y: 45, wander: 1 },
  { kind: 'pigeon', x: 36, y: 43, wander: 1 },
  { kind: 'cat', x: 16, y: 22, wander: 2 },
  { kind: 'dog', x: 26, y: 56, wander: 3 },
  { kind: 'goat', x: 70, y: 43, wander: 3 },
  { kind: 'goat', x: 72, y: 44, wander: 3 },
  { kind: 'donkey', x: 62, y: 41, dir: 'right' },
  { kind: 'dog', x: 66, y: 66, wander: 2 },
];

export default defineMap({
  id: 'age11-contradictory-witnesses',
  name: 'Amritsar, 1919',
  w: W,
  h: H,
  style: 'civic20',
  time: 'dusk',
  seed: 1919,
  ground,
  terraces: [
    { x: 32, y: 7, w: 8, d: 4, h: 6, face: 'stone', top: 'stone' },
    { x: 10, y: 30, w: 7, d: 2, h: 24, face: 'plaster', top: 'plaster', parapet: true, door: [5] },
    { x: 26, y: 48, w: 10, d: 4, h: 6, face: 'mud' },
  ],
  stairs: [{ x: 10, y: 30, w: 1, d: 2, from: 0, to: 24, dir: 'n', material: 'brick' }],
  buildings,
  props,
  lights: [
    { x: 36, y: 10, z: 34, r: 96, color: '#ffd070', i: 0.55 },
    { x: 13, y: 30, z: 30, r: 50, color: '#ffc070', i: 0.45, flicker: 0.1 },
    { x: 8, y: 74, z: 30, r: 70, color: '#ffc080', i: 0.35 },
    { x: 50, y: 74, z: 36, r: 90, color: '#ffe0b0', i: 0.3 },
  ],
  anchors,
  collision: { block },
  sketch: {
    'city-lanes': [{ x: 0, y: 15, w: 80, h: 19 }],
    'bagh-ground': [{ x: 10, y: 38, w: 43, h: 10 }],
    'bagh-entrance': [{ x: 10, y: 48, w: 43, h: 8 }],
    'inquiry-hall': [{ x: 36, y: 70, w: 28, h: 9 }],
    memorial: [{ x: 0, y: 70, w: 18, h: 9 }],
  },
  backdrop: {
    horizon: 64,
    sky: ['#4c5078', '#9a7c8c', '#e2aa84', '#f4d4a6'],
    layers: [
      { kind: 'trees', parallax: 0.18, color: '#7a6460' },
      { kind: 'city', parallax: 0.3, color: '#c4ac94', y: 80 },
    ],
  },
  atmosphere: { particles: ['dust', 'motes'], density: 0.6, haze: '#e8c8a0', clouds: true },
  palette: { gradeAmt: 0.08, water: ['#1e3c46', '#2e5c66', '#8ab4b0'] },
  extras,
});
