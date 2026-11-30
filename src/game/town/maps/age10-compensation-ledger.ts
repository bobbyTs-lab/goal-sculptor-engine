/**
 * Age X, "The Compensation Ledger": London and Jamaica, c. 1835, at the end
 * of a wet afternoon. Two halves joined by a painted Atlantic, with the
 * Archive annex (Halvorsen's Atlas) on a platform in the middle of the sea.
 *
 * North: London in fog and gaslight. The Thames along the top with the far
 * bank as a skyline; a riverside walk; a street of Portland stone and brick
 * whose west end is Westminster (the temporary House of Commons, the Treasury
 * with its colonnade, the Commission's door) and whose east end is the City
 * (the National Debt Office, a West India merchant house). South of the street
 * the offices are shown cut away: the Commission's claims office, the Treasury
 * loan room and the Debt Office's paying hall. A lane runs down to a dock.
 *
 * South: Jamaica (St Ann, on the north coast) under apprenticeship. A wharf;
 * the great house on its rise; the boiling house and its chimney; cane
 * pieces; provision grounds stepping up the hill with thatched houses; and a
 * small town: the special magistrate's courthouse, a mission chapel, the
 * attorney's office and the walled yard of the house of correction, its
 * treadmill under a shed roof. The yard is shown empty. Nobody is punished in
 * this picture; the treadmill is known from testimony (James Williams, 1837).
 *
 * Layout (rows): 0–3 sky · 4–8 Thames · 9–11 riverside · 17–19 London north
 * row · 20–24 street · 27–35 cut-away offices · 36–37 dock · 38–45 the
 * Atlantic and the Archive annex · 46–49 Jamaican shore and wharf · 50–55
 * great house, works, provision grounds · 56–61 estate yard and cane ·
 * 64–65 town row · 66–70 town street · 73–81 house of correction.
 *
 * ATTESTED (checked by web search during the build; verify before citing):
 * - After the fire of 16 October 1834 the Commons sat from February 1835 in a
 *   temporary chamber fitted up in the old House of Lords; the Lords moved to
 *   the Painted Chamber. Scaffolding went up within weeks of the fire.
 * - The Treasury, Whitehall: William Kent's building of 1733–37 and Soane's
 *   front of 1824–27 with its columns; Portland stone and slate roofs
 *   (Historic England list entry). Barry's remodelling (1845–47) is later and
 *   not shown.
 * - The National Debt Office stood in Old Jewry, in the City (19 Old Jewry in
 *   Robson's directory of 1832).
 * - London streets were widely gas-lit by the 1820s (tens of thousands of
 *   lamps; figures vary by source).
 * - Jamaican Georgian great houses: limestone ground floor, timber upper
 *   storey, verandas, louvred shutters, hipped roofs (cedar shingle).
 * - Special magistrates heard apprentices' complaints and ordered
 *   punishments; houses of correction used treadmills (Williams 1837, ed.
 *   Paton 2001). Provision grounds lay on hillsides above the cane.
 *
 * INFERRED (illustrative, not attested for these places):
 * - The whole layout is a composition, not a plan: Westminster and the City
 *   are about two miles apart, and the Commission office's street is not
 *   identified. The cut-away rooms are a game convention.
 * - The temporary Commons is drawn as a plain stone range with scaffolding;
 *   its actual elevation is not reproduced. The far-bank skyline is generic.
 *   St Paul's dome is not drawn (the kit has no dome silhouette).
 * - Room furnishings: high desks, presses, green-shaded lamps, a sloping
 *   ledger desk, a long table. Brass grilles are not drawn.
 * - The great house uses the port kit (stone ground floor, timber upper storey
 *   with shutters); its roof is drawn in tile rather than shingle. The works,
 *   courthouse, chapel and attorney's house are generic. Cane is suggested by
 *   tall reed clumps; plantains by broadleaf trees. Wattle-and-daub thatched
 *   houses use the Sahel kit's mud texture under thatch.
 * - The treadmill is not drawn: it stands in the shade of the shed.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect } from '../format';

const W = 80;
const H = 84;

/* --------------------------------- ground ---------------------------------- */
const g = new GroundGrid(W, H, '.');
// London
g.rows(0, 4, ' ');
g.rows(4, 5, '~');
g.rect(0, 9, W, 3, '#');
g.rect(5, 9, 6, 1, ':');
g.rect(44, 9, 8, 1, ':');
g.rect(0, 12, W, 5, '#');
g.rect(0, 17, W, 3, 'b');
g.rect(0, 20, W, 1, '#');
g.rect(0, 21, W, 3, 'c');
g.rect(0, 24, W, 1, '#');
g.rect(0, 25, W, 2, 'c');
g.rect(38, 25, 4, 11, 'c');
g.rect(0, 36, W, 2, '#');
// cut-away offices: walls are wall tops, floors are boards and stone
const rooms: { x: number; w: number; floor: string }[] = [
  { x: 0, w: 20, floor: 'w' },
  { x: 20, w: 18, floor: 'w' },
  { x: 42, w: 22, floor: 'n' },
];
for (const r of rooms) {
  g.rect(r.x, 27, r.w, 9, '^');
  g.rect(r.x + 1, 28, r.w - 2, 7, r.floor);
}
g.rect(64, 27, 16, 9, 'b');
g.rect(64, 30, 16, 6, 'c');
// the Atlantic and the annex
g.rect(0, 38, W, 8, '~');
g.rect(0, 40, W, 4, 'W');
g.rect(31, 39, 18, 6, '~');
g.rect(32, 39, 16, 6, 'w');
g.rect(39, 38, 2, 1, 'w');
g.rect(39, 45, 2, 1, 'w');
// Jamaica
g.rect(0, 46, 52, 4, 's');
g.rect(0, 46, 34, 1, ':');
g.rect(47, 46, 5, 1, ':');
g.rect(52, 46, 28, 4, '~');
g.rect(34, 46, 13, 3, 'w');
g.rect(0, 50, 52, 12, '.');
g.ragged(55, 6, 'd', 2, 5);
g.rect(0, 57, 13, 5, 'f');
g.rect(40, 56, 12, 6, 'f');
g.rect(21, 46, 2, 10, 'd');
g.rect(52, 50, 28, 12, 'g');
g.rect(58, 50, 22, 6, 'f');
g.rect(0, 62, W, 4, 'g');
g.rect(0, 66, W, 5, 'd');
g.ragged(66, 4, '.', 1, 9);
g.rect(0, 71, W, 13, 'g');
g.rect(1, 74, 19, 7, 'o');
g.rect(15, 66, 8, 2, '#');
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const STONE = '#d4cdbb';
const SOOT = '#b8b0a0';
const PAPER_GREEN = '#33463c';
const PAPER_RED = '#4a2a2e';
const PAPER_GREY = '#3a3c48';

const buildings: BuildingDef[] = [
  /* London, north side of the street (y 17, d 3) */
  // Westminster: the temporary House of Commons, scaffolding after the fire
  { id: 'commons', type: 'house', x: 0, y: 17, w: 12, d: 3, h: 88, seed: 101, opts: { wall: SOOT, roof: 'flat', clutter: false, door: [6], lamps: true, windows: 'sparse', storeys: 3, lit: 0.55 } },
  // the Treasury: Portland stone, slate, Soane's colonnade (column props below)
  { id: 'treasury', type: 'house', x: 12, y: 17, w: 14, d: 3, h: 80, seed: 102, opts: { wall: STONE, door: [7], lamps: true, storeys: 3, lit: 0.6 } },
  // Commission office: a Georgian brick terrace with a brass plate
  { id: 'commission', type: 'house', x: 28, y: 17, w: 6, d: 3, h: 72, seed: 103, opts: { door: [2], lamps: true, storeys: 3, lit: 0.7 } },
  { type: 'house', x: 34, y: 17, w: 4, d: 3, h: 66, seed: 104, opts: { door: [1], storeys: 3, wall: '#8a4434' } },
  { type: 'house', x: 38, y: 17, w: 4, d: 3, h: 70, seed: 105, opts: { door: [2], storeys: 3, wall: '#7e4232', awning: ['#2a4a3a', '#d8d0b8'] } },
  // the City: the National Debt Office in stone, then counting houses
  { id: 'ndo', type: 'house', x: 42, y: 17, w: 12, d: 3, h: 76, seed: 106, opts: { wall: '#cac2ae', roof: 'flat', clutter: false, door: [6], lamps: true, storeys: 3, lit: 0.7 } },
  { id: 'merchant', type: 'house', x: 56, y: 17, w: 7, d: 3, h: 80, seed: 107, opts: { door: [3], lamps: true, storeys: 3, lit: 0.75 } },
  { type: 'house', x: 63, y: 17, w: 5, d: 3, h: 74, seed: 108, opts: { door: [2], storeys: 3, wall: '#8e4a3a', awning: ['#2a4a3a', '#d8d0b8'] } },
  { type: 'house', x: 68, y: 17, w: 12, d: 3, h: 94, seed: 109, opts: { door: [3, 9], storeys: 4, lamps: true, lit: 0.6 } },

  /* the cut-away offices' north walls (y 27, d 1, h 40) */
  // Commission claims office
  { type: 'wall', kit: 'archive', x: 0, y: 27, w: 6, d: 1, h: 40, seed: 111, opts: { wall: PAPER_GREEN, sconces: [3] } },
  { type: 'arch', kit: 'archive', x: 6, y: 27, w: 3, d: 1, h: 40, seed: 112, opts: { wall: PAPER_GREEN, passage: [1] } },
  { id: 'hearing-door', type: 'doors', kit: 'archive', x: 9, y: 27, w: 4, d: 1, h: 40, seed: 113, opts: { kind: 'gallery', wall: PAPER_GREEN } },
  { type: 'wall', kit: 'archive', x: 13, y: 27, w: 7, d: 1, h: 40, seed: 114, opts: { wall: PAPER_GREEN, sconces: [1, 5] } },
  // Treasury loan room
  { type: 'wall', kit: 'archive', x: 20, y: 27, w: 6, d: 1, h: 40, seed: 115, opts: { wall: PAPER_RED, sconces: [2] } },
  { type: 'arch', kit: 'archive', x: 26, y: 27, w: 3, d: 1, h: 40, seed: 116, opts: { wall: PAPER_RED, passage: [1] } },
  { type: 'wall', kit: 'archive', x: 29, y: 27, w: 9, d: 1, h: 40, seed: 117, opts: { wall: PAPER_RED, sconces: [2, 6] } },
  // National Debt Office paying hall
  { type: 'arch', kit: 'archive', x: 42, y: 27, w: 3, d: 1, h: 40, seed: 118, opts: { wall: PAPER_GREY, passage: [1] } },
  { type: 'wall', kit: 'archive', x: 45, y: 27, w: 19, d: 1, h: 40, seed: 119, opts: { wall: PAPER_GREY, sconces: [3, 9, 15] } },
  // low warehouses on the City side, roofs to the street
  { type: 'house', x: 64, y: 27, w: 8, d: 3, h: 36, seed: 121, opts: { door: [2, 6], storeys: 1, windows: 'sparse' } },
  { type: 'house', x: 72, y: 27, w: 8, d: 3, h: 36, seed: 122, opts: { door: [4], storeys: 1, windows: 'sparse', wall: '#86463a' } },

  /* Jamaica: the great house on its rise (terrace h 16) */
  { id: 'great-house', type: 'house', kit: 'port', x: 4, y: 50, w: 16, d: 2, h: 58, seed: 131, opts: { gableFront: false, elev: 16, wall: '#ece2c8', door: [4, 11], storeys: 2, lit: 0.5, balcony: [2, 8, 13] } },
  // the boiling house (stone, slate) and its chimney (prop)
  { id: 'works', type: 'house', x: 23, y: 50, w: 11, d: 3, h: 44, seed: 132, opts: { wall: '#b4a68a', door: [3, 8], windows: 'sparse', storeys: 2, lit: 0.4 } },
  // thatched houses in the provision grounds
  { type: 'house', kit: 'sahel', x: 66, y: 50, w: 5, d: 2, h: 26, seed: 133, opts: { elev: 24, roof: 'thatch', windows: 'none', door: [2], wall: '#a8885e', storeys: 1 } },
  { type: 'house', kit: 'sahel', x: 53, y: 50, w: 4, d: 2, h: 24, seed: 134, opts: { elev: 12, roof: 'thatch', windows: 'none', door: [1], wall: '#a07e58', storeys: 1 } },
  { type: 'house', kit: 'sahel', x: 74, y: 50, w: 4, d: 2, h: 24, seed: 135, opts: { elev: 24, roof: 'thatch', windows: 'none', door: [2], wall: '#9c7a54', storeys: 1 } },

  /* the town row (y 64, d 2) */
  { id: 'courthouse', type: 'civic', kit: 'civic20', x: 0, y: 64, w: 11, d: 2, h: 52, seed: 141, opts: { wall: '#ece6d6', storeys: 2 } },
  { id: 'chapel', type: 'house', x: 14, y: 64, w: 10, d: 2, h: 48, seed: 142, opts: { gableFront: true, wall: '#e6e0d0', door: [5], storeys: 2, windows: 'sparse', lit: 0.5 } },
  { id: 'attorney', type: 'house', kit: 'port', x: 26, y: 64, w: 10, d: 2, h: 50, seed: 143, opts: { gableFront: false, wall: '#e2d4b4', door: [2], storeys: 2, balcony: [6], lit: 0.55 } },
  { type: 'house', x: 37, y: 64, w: 7, d: 2, h: 44, seed: 144, opts: { wall: '#d8ccb0', door: [3], storeys: 2, awning: ['#2a4a3a', '#d8d0b8'] } },
  { type: 'house', kit: 'port', x: 44, y: 64, w: 7, d: 2, h: 42, seed: 145, opts: { gableFront: false, wall: '#e8dcc0', door: [2], storeys: 2 } },
  { type: 'house', kit: 'sahel', x: 57, y: 64, w: 5, d: 2, h: 26, seed: 146, opts: { roof: 'thatch', windows: 'none', door: [2], wall: '#a8885e', storeys: 1 } },
  { type: 'house', kit: 'sahel', x: 68, y: 64, w: 5, d: 2, h: 26, seed: 147, opts: { roof: 'thatch', windows: 'none', door: [3], wall: '#9c7c56', storeys: 1 } },

  /* the house of correction: a low stone-walled yard, the shed against its north wall */
  { id: 'correction-wall', type: 'house', x: 0, y: 73, w: 21, d: 1, h: 24, seed: 151, opts: { wall: '#8e877a', windows: 'none', door: 'none', roof: 'flat', clutter: false, passage: [17], storeys: 1 } },
  { type: 'house', x: 0, y: 74, w: 1, d: 7, h: 24, seed: 152, opts: { wall: '#8e877a', windows: 'none', door: 'none', roof: 'flat', clutter: false, storeys: 1 } },
  { type: 'house', x: 20, y: 74, w: 1, d: 7, h: 24, seed: 153, opts: { wall: '#8e877a', windows: 'none', door: 'none', roof: 'flat', clutter: false, storeys: 1 } },
  { type: 'house', x: 0, y: 81, w: 21, d: 1, h: 24, seed: 154, opts: { wall: '#8e877a', windows: 'none', door: 'none', roof: 'flat', clutter: false, storeys: 1 } },
  { id: 'treadmill-shed', type: 'shed', kit: 'fustat', x: 3, y: 74, w: 11, d: 2, h: 30, seed: 155 },
  // low town houses south of the street, roofs to the street
  { type: 'house', kit: 'port', x: 24, y: 74, w: 8, d: 3, h: 34, seed: 161, opts: { gableFront: false, wall: '#e0d2b0', storeys: 1, door: [3] } },
  { type: 'house', x: 34, y: 74, w: 7, d: 3, h: 32, seed: 162, opts: { wall: '#d4c8aa', storeys: 1, door: [2] } },
  { type: 'house', kit: 'sahel', x: 46, y: 74, w: 5, d: 2, h: 26, seed: 163, opts: { roof: 'thatch', windows: 'none', door: [2], wall: '#a88a60', storeys: 1 } },
  { type: 'house', kit: 'sahel', x: 62, y: 74, w: 5, d: 2, h: 26, seed: 164, opts: { roof: 'thatch', windows: 'none', door: [2], wall: '#a0805a', storeys: 1 } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  /* the Thames and the riverside */
  { kind: 'boat', x: 8, y: 8, seed: 1, opts: { rig: 'skiff' } },
  { kind: 'boat', x: 22, y: 7, seed: 2, opts: { rig: 'square' } },
  { kind: 'boat', x: 47, y: 8, seed: 3, opts: { rig: 'skiff', flip: true } },
  { kind: 'boat', x: 64, y: 7, seed: 4, opts: { rig: 'square', flip: true } },
  { kind: 'mooring-post', x: 4, y: 9 },
  { kind: 'mooring-post', x: 17, y: 9 },
  { kind: 'mooring-post', x: 43, y: 9 },
  { kind: 'mooring-post', x: 58, y: 9 },
  { kind: 'gas-lamp', x: 13, y: 10 },
  { kind: 'gas-lamp', x: 31, y: 10 },
  { kind: 'gas-lamp', x: 51, y: 10 },
  { kind: 'gas-lamp', x: 70, y: 10 },
  { kind: 'barrel', x: 24, y: 11, seed: 1 },
  { kind: 'cart', x: 37, y: 11, seed: 1 },

  /* the street: Westminster to the City */
  { kind: 'column', x: 14, y: 20, opts: { h: 50 } },
  { kind: 'column', x: 16, y: 20, opts: { h: 50 } },
  { kind: 'column', x: 18, y: 20, opts: { h: 50 } },
  { kind: 'column', x: 21, y: 20, opts: { h: 50 } },
  { kind: 'column', x: 23, y: 20, opts: { h: 50 } },
  { kind: 'column', x: 25, y: 20, opts: { h: 50 } },
  { kind: 'ladder', x: 1, y: 20, opts: { h: 78 } },
  { kind: 'ladder', x: 10, y: 20, opts: { h: 70 } },
  { kind: 'crate', x: 3, y: 20, seed: 2 },
  { kind: 'gas-lamp', x: 5, y: 24 },
  { kind: 'gas-lamp', x: 12, y: 24 },
  { kind: 'gas-lamp', x: 19, y: 24 },
  { kind: 'gas-lamp', x: 33, y: 24 },
  { kind: 'gas-lamp', x: 46, y: 24 },
  { kind: 'gas-lamp', x: 53, y: 24 },
  { kind: 'gas-lamp', x: 60, y: 24 },
  { kind: 'gas-lamp', x: 67, y: 24 },
  { kind: 'gas-lamp', x: 75, y: 24 },
  { kind: 'gas-lamp', x: 27, y: 20 },
  { kind: 'gas-lamp', x: 55, y: 20 },
  { kind: 'cart', x: 30, y: 22, seed: 2 },
  { kind: 'pump', x: 41, y: 21 },
  { kind: 'barrel', x: 64, y: 21, seed: 3 },
  { kind: 'crate', x: 71, y: 21, seed: 4 },

  /* Commission claims office */
  { kind: 'rug', x: 9, y: 33, opts: { color: '#3a4a3a', w: 8, d: 3 } },
  { kind: 'desk', x: 3, y: 30, opts: { mess: 'messy' } },
  { kind: 'desk', x: 5, y: 30, opts: { mess: 'tidy' } },
  { kind: 'map-chest', x: 2, y: 28 },
  { kind: 'clock', x: 4, y: 28 },
  { kind: 'bench', x: 10, y: 28 },
  { kind: 'bookcase', x: 15, y: 29, opts: { h: 62 } },
  { kind: 'bookcase', x: 17, y: 29, opts: { h: 62 } },
  { kind: 'bookcase', x: 15, y: 32, opts: { h: 54 } },
  { kind: 'book-stack', x: 13, y: 30 },
  { kind: 'book-stack', x: 18, y: 33 },
  { kind: 'reading-table', x: 8, y: 32 },
  { kind: 'chair', x: 7, y: 33 },
  { kind: 'chair', x: 9, y: 33 },
  { kind: 'candles', x: 3, y: 30, opts: { z: 12 } },

  /* Treasury loan room */
  { kind: 'rug', x: 28, y: 33, opts: { color: '#5a2424', w: 10, d: 4 } },
  { kind: 'reading-table', x: 26, y: 31 },
  { kind: 'reading-table', x: 29, y: 31 },
  { kind: 'chair', x: 25, y: 32 },
  { kind: 'chair', x: 27, y: 32 },
  { kind: 'chair', x: 30, y: 32 },
  { kind: 'chair', x: 31, y: 30 },
  { kind: 'chair', x: 26, y: 30 },
  { kind: 'bust', x: 22, y: 28 },
  { kind: 'clock', x: 36, y: 28 },
  { kind: 'map-chest', x: 33, y: 28 },
  { kind: 'candelabra', x: 21, y: 33 },
  { kind: 'candelabra', x: 36, y: 33 },
  { kind: 'globe', x: 23, y: 33 },

  /* the lane and the dock */
  { kind: 'gas-lamp', x: 38, y: 30 },
  { kind: 'barrel', x: 41, y: 33, seed: 5 },
  { kind: 'crate', x: 41, y: 34, seed: 5 },
  { kind: 'mooring-post', x: 6, y: 37 },
  { kind: 'mooring-post', x: 20, y: 37 },
  { kind: 'mooring-post', x: 58, y: 37 },
  { kind: 'mooring-post', x: 73, y: 37 },
  { kind: 'gas-lamp', x: 12, y: 36 },
  { kind: 'gas-lamp', x: 30, y: 36 },
  { kind: 'gas-lamp', x: 50, y: 36 },
  { kind: 'gas-lamp', x: 68, y: 36 },
  { kind: 'barrel', x: 25, y: 36, seed: 6 },
  { kind: 'crate', x: 62, y: 36, seed: 6 },
  { kind: 'boat', x: 12, y: 38, seed: 5, opts: { rig: 'square' } },
  { kind: 'boat', x: 66, y: 38, seed: 6, opts: { rig: 'square', flip: true } },

  /* National Debt Office paying hall */
  { kind: 'rug', x: 52, y: 33, opts: { color: '#2a3446', w: 12, d: 2 } },
  { kind: 'desk', x: 47, y: 31, opts: { mess: 'tidy' } },
  { kind: 'desk', x: 49, y: 31, opts: { mess: 'messy' } },
  { kind: 'desk', x: 51, y: 31, opts: { mess: 'tidy' } },
  { kind: 'desk', x: 53, y: 31, opts: { mess: 'tidy' } },
  { kind: 'desk', x: 55, y: 31, opts: { mess: 'messy' } },
  { kind: 'reading-table', x: 50, y: 28 },
  { kind: 'reading-table', x: 55, y: 28 },
  { kind: 'lectern', x: 60, y: 30 },
  { kind: 'clock', x: 46, y: 28 },
  { kind: 'book-stack', x: 58, y: 28 },
  { kind: 'crate', x: 62, y: 33, kit: 'archive' },

  /* the City yard */
  { kind: 'barrel', x: 66, y: 32, seed: 8 },
  { kind: 'crate', x: 67, y: 32, seed: 7 },
  { kind: 'cart', x: 74, y: 33, seed: 4 },
  { kind: 'pump', x: 70, y: 31 },

  /* the Archive annex on the painted Atlantic */
  { kind: 'portal', x: 35, y: 40, kit: 'archive' },
  { kind: 'rug', x: 42, y: 43, opts: { color: '#5a2a3a', w: 9, d: 3 } },
  { kind: 'atlas-table', x: 43, y: 42, kit: 'archive' },
  { kind: 'lectern', x: 47, y: 41, kit: 'archive' },
  { kind: 'bookcase', x: 33, y: 43, kit: 'archive', opts: { h: 44 } },
  { kind: 'bookcase', x: 46, y: 44, kit: 'archive', opts: { h: 40 } },
  { kind: 'candelabra', x: 38, y: 40, kit: 'archive' },
  { kind: 'candelabra', x: 47, y: 39, kit: 'archive' },
  { kind: 'globe', x: 32, y: 40, kit: 'archive' },
  { kind: 'book-stack', x: 37, y: 44, kit: 'archive' },
  { kind: 'boat', x: 22, y: 42, seed: 7, opts: { rig: 'square' } },

  /* Jamaica: the wharf and the shore */
  { kind: 'boat', x: 30, y: 45, seed: 8, opts: { rig: 'square', flip: true } },
  { kind: 'mooring-post', x: 34, y: 46 },
  { kind: 'mooring-post', x: 46, y: 46 },
  { kind: 'barrel', x: 36, y: 47, seed: 9 },
  { kind: 'barrel', x: 37, y: 47, seed: 10 },
  { kind: 'barrel', x: 44, y: 48, seed: 12 },
  { kind: 'crate', x: 43, y: 48, seed: 8 },
  { kind: 'palm', x: 1, y: 47, seed: 1 },
  { kind: 'palm', x: 24, y: 47, seed: 2 },
  { kind: 'palm', x: 30, y: 48, seed: 3 },
  { kind: 'palm', x: 49, y: 47, seed: 4 },
  { kind: 'torch', x: 33, y: 48 },

  /* the great house veranda */
  { kind: 'desk', x: 7, y: 53, kit: 'archive', opts: { mess: 'tidy' } },
  { kind: 'chair', x: 9, y: 53 },
  { kind: 'pot-plant', x: 4, y: 52 },
  { kind: 'pot-plant', x: 19, y: 52 },
  { kind: 'lamp-bracket', x: 6, y: 52 },
  { kind: 'lamp-bracket', x: 16, y: 52 },
  { kind: 'tree', x: 1, y: 54, seed: 1 },
  { kind: 'palm', x: 2, y: 50, seed: 5 },

  /* works yard and estate */
  { kind: 'chimney', x: 35, y: 52 },
  { kind: 'barrel', x: 36, y: 55, seed: 13 },
  { kind: 'barrel', x: 37, y: 55, seed: 14 },
  { kind: 'cart', x: 26, y: 55, seed: 5 },
  { kind: 'sacks', x: 33, y: 54, opts: { colors: ['#c8a060', '#b08850', '#d8b878'] } },
  { kind: 'torch', x: 22, y: 56 },
  { kind: 'tree', x: 18, y: 58, seed: 2 },
  { kind: 'tree', x: 36, y: 60, seed: 3 },
  // cane pieces (tall reed clumps stand in for cane)
  ...[1, 4, 7, 10].flatMap((x) => [57, 60].map((y) => ({ kind: 'reeds', x: x + (y % 2), y, seed: x + y }))),
  ...[41, 44, 47, 50].flatMap((x) => [56, 59].map((y) => ({ kind: 'reeds', x: x + (y % 2), y, seed: x * y }))),

  /* provision grounds */
  { kind: 'tree', x: 62, y: 52, seed: 4 },
  { kind: 'tree', x: 72, y: 53, seed: 5 },
  { kind: 'tree', x: 78, y: 55, seed: 6 },
  { kind: 'palm', x: 70, y: 55, seed: 6 },
  { kind: 'shrub', x: 65, y: 55 },
  { kind: 'shrub', x: 76, y: 52 },
  { kind: 'basket', x: 64, y: 54 },
  { kind: 'tuft', x: 68, y: 53 },
  { kind: 'tuft', x: 60, y: 53 },
  { kind: 'shrub', x: 56, y: 58 },
  { kind: 'tree', x: 63, y: 59, seed: 7 },
  { kind: 'shrub', x: 70, y: 60 },
  { kind: 'tree', x: 75, y: 58, seed: 8 },
  { kind: 'flowers', x: 58, y: 57 },
  { kind: 'tuft', x: 67, y: 58 },

  /* the town */
  { kind: 'desk', x: 4, y: 67, kit: 'archive', opts: { mess: 'tidy' } },
  { kind: 'bench', x: 8, y: 67 },
  { kind: 'flagpole', x: 11, y: 66, opts: { color: '#2a3a6a' } },
  { kind: 'bench', x: 20, y: 67 },
  { kind: 'desk', x: 31, y: 66, kit: 'archive', opts: { mess: 'messy' } },
  { kind: 'lamp-bracket', x: 27, y: 66 },
  { kind: 'lamp-post', x: 13, y: 69 },
  { kind: 'lamp-post', x: 36, y: 69 },
  { kind: 'lamp-post', x: 54, y: 69 },
  { kind: 'palm', x: 25, y: 70, seed: 7 },
  { kind: 'palm', x: 52, y: 66, seed: 8 },
  { kind: 'tree', x: 64, y: 67, seed: 9 },
  { kind: 'tree', x: 76, y: 69, seed: 10 },
  { kind: 'cart', x: 44, y: 69, seed: 6 },
  { kind: 'barrel', x: 41, y: 66, seed: 16 },

  /* the house of correction yard: the driver's stool before the shed */
  { kind: 'bench', x: 9, y: 77 },
  { kind: 'tree', x: 23, y: 80, seed: 11 },
  { kind: 'palm', x: 44, y: 79, seed: 9 },
  { kind: 'tree', x: 58, y: 80, seed: 12 },
  { kind: 'palm', x: 72, y: 78, seed: 10 },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 38, y: 42 },
  'archive-door': { x: 35, y: 41 },
  'atlas-table': { x: 43, y: 43, wander: { x: 39, y: 43, w: 7, h: 1 } },
  lectern: { x: 47, y: 42 },
  // London
  'commons-gallery': { x: 6, y: 21 },
  'commission-office': { x: 4, y: 31, wander: { x: 2, y: 31, w: 5, h: 2 } },
  'claims-shelves': { x: 16, y: 30 },
  'waiting-bench': { x: 11, y: 29, wander: { x: 9, y: 29, w: 4, h: 1 } },
  'loan-room': { x: 28, y: 32 },
  'ndo-counter': { x: 51, y: 32, wander: { x: 47, y: 32, w: 9, h: 2 } },
  'payment-ledger': { x: 60, y: 31 },
  'merchant-house': { x: 59, y: 21, wander: { x: 57, y: 21, w: 5, h: 2 } },
  // Jamaica
  'estate-book': { x: 7, y: 54 },
  'provision-ground': { x: 64, y: 53, wander: { x: 61, y: 52, w: 12, h: 3 } },
  'magistrate-court': { x: 6, y: 68, wander: { x: 3, y: 68, w: 6, h: 2 } },
  'chapel-steps': { x: 17, y: 67 },
  'attorney-office': { x: 31, y: 67, wander: { x: 28, y: 67, w: 6, h: 2 } },
  treadmill: { x: 9, y: 78 },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // behind the London north row (lanes at 26–27 and 54–55 stay open)
  { x: 0, y: 11, w: 12, h: 1 },
  { x: 0, y: 12, w: 26, h: 5 },
  { x: 28, y: 12, w: 26, h: 5 },
  { x: 56, y: 12, w: 24, h: 5 },
  // behind the office walls (doorways at 7, 27 and 43; the lane at 38–41)
  { x: 0, y: 25, w: 7, h: 2 },
  { x: 8, y: 25, w: 19, h: 2 },
  { x: 28, y: 25, w: 10, h: 2 },
  { x: 42, y: 25, w: 1, h: 2 },
  { x: 44, y: 25, w: 36, h: 2 },
  { x: 64, y: 30, w: 16, h: 1 },
  // the Jamaican shore behind the great house and the works
  { x: 3, y: 46, w: 18, h: 4 },
  { x: 23, y: 46, w: 11, h: 4 },
  // behind the town row (lanes at 12–13 and 24–25, the yard road at 36)
  { x: 0, y: 62, w: 12, h: 2 },
  { x: 14, y: 62, w: 10, h: 2 },
  { x: 26, y: 62, w: 10, h: 2 },
  { x: 37, y: 62, w: 15, h: 2 },
  // behind the house-of-correction wall and the south houses
  { x: 0, y: 71, w: 17, h: 2 },
  { x: 18, y: 71, w: 3, h: 2 },
  { x: 24, y: 72, w: 8, h: 2 },
  { x: 34, y: 72, w: 7, h: 2 },
];

const extras: Extra[] = [
  { kind: 'pigeon', x: 35, y: 22, wander: 1 },
  { kind: 'pigeon', x: 36, y: 23, wander: 1 },
  { kind: 'pigeon', x: 20, y: 10, wander: 1 },
  { kind: 'dog', x: 44, y: 22, wander: 3 },
  { kind: 'cat', x: 66, y: 34, wander: 2 },
  { kind: 'cat', x: 12, y: 31, dir: 'left' },
  { kind: 'goat', x: 20, y: 58, wander: 3 },
  { kind: 'goat', x: 22, y: 59, wander: 3 },
  { kind: 'donkey', x: 28, y: 56, dir: 'right' },
  { kind: 'dog', x: 47, y: 68, wander: 3 },
  { kind: 'goat', x: 67, y: 57, wander: 2 },
  { kind: 'pigeon', x: 22, y: 68, wander: 1 },
];

export default defineMap({
  id: 'age10-compensation-ledger',
  name: 'London and Jamaica, c. 1835',
  w: W,
  h: H,
  style: 'industrial',
  time: 'dusk',
  seed: 1835,
  ground,
  terraces: [
    { x: 3, y: 50, w: 18, d: 6, h: 16, face: 'stone', top: 'flag', parapet: true },
    { x: 52, y: 50, w: 28, d: 12, h: 12, face: 'mud' },
    { x: 58, y: 50, w: 22, d: 6, h: 24, face: 'rock' },
    { x: 15, y: 66, w: 8, d: 2, h: 4, face: 'stone' },
  ],
  stairs: [
    { x: 10, y: 54, w: 3, d: 2, from: 0, to: 16, dir: 'n', material: 'stone' },
    { x: 54, y: 60, w: 2, d: 2, from: 0, to: 12, dir: 'n', material: 'mud' },
    { x: 60, y: 54, w: 2, d: 2, from: 12, to: 24, dir: 'n', material: 'mud' },
  ],
  buildings,
  props,
  lights: [
    { x: 6, y: 21, z: 20, r: 60, color: '#ffd8a0', i: 0.35 },
    { x: 43, y: 42, z: 30, r: 80, color: '#ffc080', i: 0.35 },
    { x: 9, y: 77, z: 10, r: 46, color: '#ffb070', i: 0.25, flicker: 0.1 },
  ],
  anchors,
  collision: { block },
  sketch: {
    westminster: [
      { x: 0, y: 9, w: 38, h: 16 },
      { x: 0, y: 27, w: 38, h: 9 },
    ],
    city: [
      { x: 42, y: 9, w: 38, h: 16 },
      { x: 42, y: 27, w: 22, h: 9 },
    ],
    atlas: [{ x: 31, y: 39, w: 18, h: 6 }],
    estate: [
      { x: 0, y: 47, w: 37, h: 15 },
      { x: 52, y: 50, w: 28, h: 12 },
    ],
    workhouse: [
      { x: 0, y: 64, w: 11, h: 6 },
      { x: 0, y: 73, w: 21, h: 9 },
    ],
  },
  backdrop: {
    horizon: 64,
    sky: ['#2e2a40', '#5a4c5e', '#9a7a72', '#d4a884'],
    layers: [
      { kind: 'hills', parallax: 0.12, color: '#5e5262' },
      { kind: 'city', parallax: 0.35, color: '#4a4052', y: 82 },
    ],
  },
  atmosphere: { particles: ['motes'], density: 0.8, haze: '#b8a898', clouds: true },
  palette: { gradeAmt: 0.1, water: ['#1c2638', '#2e3e58', '#6a7a92'] },
  extras,
});
