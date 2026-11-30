/**
 * A Western Han county town on the Yellow River plain at dusk, early spring,
 * 81 BCE (composite). North on the map is north. The county office (yamen)
 * faces south at the head of the main street; the walled market ward with its
 * market tower lies in the middle of the town; the rammed-earth south wall,
 * its gate between two timber towers and the moat cross the map; outside lie
 * the post road, the post-station, the inn, the fields, the earth-god altar
 * and, off to the east, the iron works with its smoking furnace.
 *
 * Layout (rows): 0–3 sky · 5–8 granary, school, yamen hall, iron office,
 * watchtower · 9–17 north avenue and the yamen court · 21–23 storeroom, cart
 * sheds, salt office, market shops · 24–31 market ward · 35–36 town wall and
 * gate towers · 37–38 moat · 39–41 post-station, inn · 42–47 post road ·
 * 48–61 fields, altar, iron works.
 *
 * ATTESTED (checked by web search during the build; verify before citing):
 * - Rammed earth was the oldest Chinese wall-building method; a report on
 *   the excavated Han-period Jinglong Gate describes a passage framed with
 *   pillars and beams between rammed-earth side walls (so a flat, timbered
 *   passage, not an arch).
 * - Eastern Han (25–220 CE) pictorial bricks from Sichuan show market
 *   scenes (e.g. the Peng county "marketplace" brick, Sichuan Museum). They
 *   are a century or more later than 81 BCE. The market tower with a drum is
 *   often described for such markets but was NOT confirmed during the build.
 * - Han timber halls on rammed-earth platforms and timber-framed towers on
 *   earthen bases; multi-storey towers with bracket sets and tiled eaves are
 *   shown by Han pottery tomb models (mingqi).
 * - The salt and iron monopolies ran salt and iron offices in the counties,
 *   and iron was cast in moulds at large state works (see Wagner, cited in
 *   the investigation).
 * Not verified, so treated as inferred: the furnace's form and size,
 * granaries' exact shape, and the market officials' layout.
 *
 * INFERRED (illustrative, not attested for this place):
 * - The town itself is a composite; its plan, the moat, the bridge and every
 *   building's size and colour are a composition. The yamen's position at
 *   the head of the main street follows later Chinese practice.
 * - The furnace is drawn with the kit's tapering clay-red shaft; its exact
 *   form, the sheds, the slag heaps and the ovens are reconstructions.
 * - Crenellated parapets, the double gate passage, the stall awnings (straw
 *   colours stand for thatch), the pennants and the oil lamps on posts.
 * - Eave curvature is kept slight: strongly upturned eaves are later.
 * - No oxen: the engine has no ox, so carts stand empty (the cart-yard's
 *   lame ox is in the text only). Dogs, goats and birds stand in.
 */
import { defineMap, GroundGrid, type BuildingDef, type PropDef, type Extra, type Rect } from '../format';

const W = 72;
const H = 64;

/* --------------------------------- ground ---------------------------------- */
const g = new GroundGrid(W, H, '.');
g.rows(0, 4, ' ');
g.rows(4, 1, 'd');
// north avenue: worn dust over loess, the yamen court paved in brick
g.ragged(10, 7, 'd', 1, 5);
g.rect(26, 8, 20, 6, 'b');
g.rect(34, 14, 4, 7, 'd');
// market ward: beaten earth, a paved main street through the ward to the gate
g.rect(26, 24, 31, 13, 'd');
g.rect(34, 21, 4, 18, '#');
// west yard (Zhuang's barn, cart sheds) and the salt office forecourt
g.ragged(25, 6, 'd', 1, 9);
g.rect(12, 24, 13, 3, '#');
// moat and timber bridge
g.rows(39, 2, '~');
g.rect(34, 39, 4, 2, 'w');
// post road between the moat bank and the fields
g.rows(41, 3, '.');
g.ragged(44, 6, 'd', 1, 3);
g.rect(34, 41, 4, 3, 'd');
// fields: strips of winter wheat (green) and millet stubble (dry), a dyke path, an irrigation channel
g.rect(0, 50, 52, 14, 'f');
for (let i = 0; i < 7; i++) g.rect(0, 51 + i * 2, 52, 1, i % 3 === 1 ? 'y' : 'g');
g.rect(0, 50, 52, 1, '.');
g.rect(14, 50, 2, 14, 'd');
g.rect(3, 52, 10, 5, 'y');
g.rect(32, 50, 1, 14, '~');
g.rect(33, 50, 1, 14, ':');
g.rect(31, 50, 1, 14, ':');
g.rect(31, 54, 3, 1, 'w');
g.rect(31, 60, 3, 1, 'w');
// iron works: trampled ground, slag and gravel
g.rect(52, 49, 20, 15, 'd');
g.rect(56, 52, 14, 10, 'o');
g.rect(57, 58, 5, 3, 'r');
g.rect(66, 56, 4, 4, 'r');
g.rect(60, 53, 6, 4, 'm');
g.ragged(50, 2, 'd', 1, 13);
const ground = g.build();

/* -------------------------------- buildings -------------------------------- */
const LOESS = '#b8976a';
const LOESS_DK = '#a8875c';
const OFFICE = '#ddd4c2';
const HOUSE = '#cfbf9e';
const STRAW = ['#b8975a', '#d8bc7a'];
const STRAW2 = ['#a8884e', '#cdb070'];

const buildings: BuildingDef[] = [
  // north row: granary bins, school, yamen, iron office, watchtower
  { type: 'granary', kit: 'sahel', x: 0, y: 6, w: 2, d: 2, h: 34, seed: 1, opts: { wall: LOESS } },
  { type: 'granary', kit: 'sahel', x: 2, y: 6, w: 2, d: 2, h: 38, seed: 2, opts: { wall: LOESS_DK } },
  { type: 'granary', kit: 'sahel', x: 4, y: 6, w: 2, d: 2, h: 34, seed: 3, opts: { wall: LOESS } },
  { type: 'granary', kit: 'sahel', x: 6, y: 6, w: 2, d: 2, h: 38, seed: 4, opts: { wall: LOESS_DK } },
  { id: 'granary', type: 'house', x: 8, y: 5, w: 5, d: 3, h: 44, seed: 5, opts: { door: 2, wall: HOUSE, lit: 0.5 } },
  { id: 'school', type: 'house', x: 14, y: 5, w: 8, d: 3, h: 48, seed: 6, opts: { door: 4, wall: OFFICE, lit: 0.8 } },
  { id: 'yamen-hall', type: 'hall', x: 28, y: 4, w: 14, d: 4, h: 64, seed: 7, opts: { door: [6, 7], elev: 8, lit: 0.85 } },
  { id: 'lockup', type: 'house', x: 42, y: 6, w: 4, d: 2, h: 36, seed: 8, opts: { door: 1, wall: '#c8b898', windows: 'none', lit: 0.2 } },
  { type: 'house', kit: 'neolithic', x: 22, y: 6, w: 3, d: 2, h: 30, seed: 9, opts: { wall: LOESS, roof: 'thatch' } },
  { id: 'iron-office', type: 'hall', x: 49, y: 5, w: 11, d: 3, h: 52, seed: 10, opts: { door: 5, wall: OFFICE, lit: 0.7 } },
  { type: 'house', kit: 'mesopotamia', x: 60, y: 6, w: 3, d: 2, h: 34, seed: 11, opts: { door: 1, wall: HOUSE, roof: 'thatch' } },
  { id: 'watchtower', type: 'tower', x: 63, y: 4, w: 4, d: 4, h: 112, seed: 12, opts: { storeys: 3, door: 2, lit: 0.8 } },
  { type: 'house', x: 67, y: 5, w: 5, d: 3, h: 46, seed: 13, opts: { door: 2, wall: HOUSE } },

  // the yamen court: low rammed-earth walls and a gate onto the main street
  { type: 'wall', kit: 'mesopotamia', x: 25, y: 8, w: 1, d: 6, h: 22, seed: 14, opts: { wall: LOESS, crenel: false } },
  { type: 'wall', kit: 'mesopotamia', x: 46, y: 8, w: 1, d: 6, h: 22, seed: 15, opts: { wall: LOESS, crenel: false } },
  { id: 'yamen-gate', type: 'wall', kit: 'mesopotamia', x: 25, y: 14, w: 22, d: 1, h: 26, seed: 16, opts: { wall: LOESS, passage: [10, 11], lamps: true, crenel: false } },

  // second row, facing the market: Zhuang's barn, cart sheds, salt office, market shops
  { id: 'storeroom', type: 'house', kit: 'neolithic', x: 0, y: 21, w: 7, d: 3, h: 38, seed: 21, opts: { wall: LOESS_DK, roof: 'thatch' } },
  { type: 'shed', kit: 'fustat', x: 7, y: 22, w: 4, d: 2, h: 26, seed: 22 },
  { id: 'salt-office', type: 'hall', x: 13, y: 21, w: 12, d: 3, h: 52, seed: 23, opts: { door: 6, wall: OFFICE, lit: 0.8 } },
  { type: 'house', x: 26, y: 21, w: 8, d: 3, h: 44, seed: 24, opts: { door: [2, 6], wall: HOUSE, lit: 0.6 } },
  { type: 'house', x: 38, y: 21, w: 6, d: 3, h: 46, seed: 25, opts: { door: 3, wall: OFFICE, lit: 0.6 } },
  { type: 'house', kit: 'mesopotamia', x: 44, y: 21, w: 6, d: 3, h: 38, seed: 26, opts: { door: [1, 4], wall: HOUSE, roof: 'thatch', awning: STRAW } },
  { type: 'house', x: 50, y: 21, w: 7, d: 3, h: 44, seed: 27, opts: { door: 3, wall: HOUSE, lit: 0.6 } },
  { type: 'house', x: 59, y: 21, w: 6, d: 3, h: 48, seed: 28, opts: { door: 3, wall: OFFICE } },
  { type: 'house', kit: 'mesopotamia', x: 65, y: 21, w: 7, d: 3, h: 38, seed: 29, opts: { door: 2, wall: HOUSE, roof: 'thatch' } },

  // the market ward's side walls (gaps are the ward gates) and its tower
  { type: 'wall', kit: 'mesopotamia', x: 25, y: 24, w: 1, d: 3, h: 22, seed: 31, opts: { wall: LOESS, crenel: false } },
  { type: 'wall', kit: 'mesopotamia', x: 25, y: 29, w: 1, d: 3, h: 22, seed: 32, opts: { wall: LOESS, crenel: false } },
  { type: 'wall', kit: 'mesopotamia', x: 57, y: 24, w: 1, d: 3, h: 22, seed: 33, opts: { wall: LOESS, crenel: false } },
  { type: 'wall', kit: 'mesopotamia', x: 57, y: 29, w: 1, d: 3, h: 22, seed: 34, opts: { wall: LOESS, crenel: false } },
  { id: 'market-tower', type: 'tower', x: 44, y: 25, w: 4, d: 3, h: 76, seed: 35, opts: { storeys: 2, door: 2, lit: 0.9 } },

  // the town's south wall, the gate passages and the two gate towers
  { type: 'wall', kit: 'mesopotamia', x: 0, y: 37, w: 30, d: 2, h: 56, seed: 41, opts: { wall: LOESS, crenel: true } },
  { id: 'gate-west', type: 'tower', x: 30, y: 37, w: 4, d: 2, h: 88, seed: 42, opts: { storeys: 3, door: 'none', lit: 0.7 } },
  { id: 'gate', type: 'wall', kit: 'mesopotamia', x: 34, y: 37, w: 4, d: 2, h: 48, seed: 43, opts: { wall: LOESS_DK, passage: [1, 2], lamps: true, crenel: true } },
  { id: 'gate-east', type: 'tower', x: 38, y: 37, w: 4, d: 2, h: 88, seed: 44, opts: { storeys: 3, door: 'none', lit: 0.7 } },
  { type: 'wall', kit: 'mesopotamia', x: 42, y: 37, w: 30, d: 2, h: 56, seed: 45, opts: { wall: LOESS, crenel: true } },

  // outside the wall: post-station and stable, the inn
  { id: 'post-station', type: 'house', x: 1, y: 41, w: 8, d: 3, h: 46, seed: 51, opts: { door: 4, wall: OFFICE, lit: 0.8 } },
  { type: 'shed', kit: 'fustat', x: 9, y: 42, w: 4, d: 2, h: 28, seed: 52 },
  { id: 'inn', type: 'house', x: 52, y: 41, w: 9, d: 3, h: 48, seed: 53, opts: { door: [3, 6], wall: HOUSE, lit: 0.9 } },
  { type: 'house', kit: 'mesopotamia', x: 61, y: 42, w: 5, d: 2, h: 34, seed: 54, opts: { door: 2, wall: HOUSE, roof: 'thatch' } },

  // Mother Liang's farmhouse at the head of her strips
  { id: 'farmhouse', type: 'house', kit: 'mesopotamia', x: 19, y: 51, w: 7, d: 2, h: 34, seed: 61, opts: { door: 3, wall: LOESS, roof: 'thatch' } },

  // iron works: casting shed, charcoal store
  { type: 'shed', kit: 'fustat', x: 54, y: 51, w: 5, d: 2, h: 30, seed: 71 },
  { type: 'house', kit: 'neolithic', x: 66, y: 50, w: 5, d: 2, h: 30, seed: 72, opts: { wall: '#8a7458', roof: 'thatch' } },
];

/* ---------------------------------- props ---------------------------------- */
const props: PropDef[] = [
  // the Archive's doorway by the road
  { kind: 'portal', x: 46, y: 45, kit: 'archive' },

  // granary: sacks, baskets, the tally-keeper's bench
  { kind: 'sacks', x: 1, y: 9, seed: 1, opts: { colors: ['#c8a860', '#b89850', '#d8c080'] } },
  { kind: 'sacks', x: 2, y: 10, seed: 2, opts: { colors: ['#c8a860', '#a88848', '#d8c080'] } },
  { kind: 'basket', x: 8, y: 9 },
  { kind: 'bench', x: 10, y: 9 },
  { kind: 'jars', x: 12, y: 9, seed: 1 },
  // school
  { kind: 'pine', x: 13, y: 8, seed: 1 },
  { kind: 'pine', x: 23, y: 9, seed: 2 },
  { kind: 'brazier', x: 20, y: 9 },
  { kind: 'mat', x: 17, y: 9 },
  // yamen court
  { kind: 'brazier', x: 29, y: 11 },
  { kind: 'brazier', x: 41, y: 11 },
  { kind: 'pine', x: 27, y: 10, seed: 3 },
  { kind: 'pine', x: 44, y: 12, seed: 4 },
  { kind: 'rug', x: 35, y: 10, opts: { color: '#5a2a24', w: 4, d: 1 } },
  { kind: 'jars', x: 45, y: 9, seed: 2 },
  // north avenue
  { kind: 'lamp-post', x: 24, y: 12 },
  { kind: 'lamp-post', x: 48, y: 12 },
  { kind: 'lamp-post', x: 6, y: 13 },
  { kind: 'lamp-post', x: 64, y: 12 },
  { kind: 'cart', x: 19, y: 13, seed: 1 },
  { kind: 'tree', x: 2, y: 15, seed: 1 },
  { kind: 'tree', x: 70, y: 15, seed: 2 },
  { kind: 'well', x: 11, y: 14 },
  { kind: 'jars', x: 30, y: 16, seed: 3 },
  { kind: 'bale', x: 43, y: 16, seed: 1 },
  // iron office: rows of ploughshares and hoes
  { kind: 'stall', x: 52, y: 10, seed: 1, opts: { goods: 'pots', awning: ['#3a3e44', '#6a6e74'] } },
  { kind: 'stall', x: 57, y: 10, seed: 2, opts: { goods: 'pots', awning: ['#3a3e44', '#6a6e74'] } },
  { kind: 'crate', x: 60, y: 9 },
  { kind: 'crate', x: 61, y: 10 },
  { kind: 'mat', x: 55, y: 13 },

  // Zhuang's barn and cart yard
  { kind: 'cart', x: 8, y: 28, seed: 2 },
  { kind: 'cart', x: 3, y: 30, seed: 3 },
  { kind: 'haystack', x: 2, y: 26 },
  { kind: 'haystack', x: 6, y: 28 },
  { kind: 'basket', x: 5, y: 25 },
  { kind: 'tuft', x: 3, y: 29 },
  { kind: 'tuft', x: 9, y: 30, seed: 2 },
  // salt office forecourt: sacks under seal, measures, the clerk's bench
  { kind: 'sacks', x: 14, y: 25, seed: 3, opts: { colors: ['#e8e4dc', '#d8d4cc', '#f0ece4'] } },
  { kind: 'sacks', x: 15, y: 26, seed: 4, opts: { colors: ['#e8e4dc', '#d8d4cc', '#f0ece4'] } },
  { kind: 'scales', x: 21, y: 25 },
  { kind: 'basket', x: 22, y: 26 },
  { kind: 'jars', x: 23, y: 25, seed: 4 },
  { kind: 'bench', x: 17, y: 27 },
  { kind: 'lamp-post', x: 12, y: 27 },
  { kind: 'lamp-post', x: 24, y: 29 },

  // the market ward: rows of supervised stalls
  { kind: 'stall', x: 28, y: 26, seed: 3, opts: { goods: 'cloth', awning: STRAW } },
  { kind: 'stall', x: 31, y: 29, seed: 4, opts: { goods: 'pots', awning: STRAW2 } },
  { kind: 'stall', x: 28, y: 31, seed: 5, opts: { goods: 'fruit', awning: STRAW } },
  { kind: 'stall', x: 40, y: 27, seed: 6, opts: { goods: 'spice', awning: STRAW2 } },
  { kind: 'stall', x: 51, y: 26, seed: 7, opts: { goods: 'bread', awning: STRAW } },
  { kind: 'stall', x: 54, y: 29, seed: 8, opts: { goods: 'fish', awning: STRAW2 } },
  { kind: 'stall', x: 51, y: 31, seed: 9, opts: { goods: 'cloth', awning: STRAW } },
  { kind: 'stall', x: 46, y: 32, seed: 10, opts: { goods: 'pots', awning: ['#3a3e44', '#6a6e74'] } },
  { kind: 'sacks', x: 33, y: 26, seed: 5, opts: { colors: ['#e8e4dc', '#c8a860', '#d8d4cc'] } },
  { kind: 'jars', x: 49, y: 28, seed: 5 },
  { kind: 'basket', x: 33, y: 31 },
  { kind: 'scales', x: 48, y: 31 },
  { kind: 'brazier', x: 37, y: 29 },
  { kind: 'bunting', x: 26, y: 27, opts: { x2: 43, y2: 26, z: 46, sag: 10, colors: ['#a8382c', '#2a2a3a', '#d8bc7a', '#3a5a4a'] } },
  { kind: 'bunting', x: 48, y: 26, opts: { x2: 56, y2: 27, z: 44, sag: 6, colors: ['#a8382c', '#2a2a3a', '#d8bc7a'] } },

  // east residences
  { kind: 'tree', x: 61, y: 27, seed: 3 },
  { kind: 'well', x: 66, y: 28, seed: 2 },
  { kind: 'cart', x: 69, y: 30, seed: 4 },
  { kind: 'jars', x: 59, y: 30, seed: 6 },
  { kind: 'lamp-post', x: 63, y: 25 },

  // outside the gate: notice post, lamps, the bridge
  { kind: 'torch', x: 33, y: 42 },
  { kind: 'torch', x: 38, y: 42 },
  { kind: 'lamp-post', x: 19, y: 43 },
  { kind: 'lamp-post', x: 49, y: 43 },
  // post-station: runners' bench, bundles of documents, horse trough
  { kind: 'bench', x: 4, y: 45 },
  { kind: 'bale', x: 9, y: 45, seed: 2 },
  { kind: 'bale', x: 10, y: 45, seed: 3 },
  { kind: 'jars', x: 12, y: 46, seed: 7 },
  { kind: 'haystack', x: 13, y: 44 },
  { kind: 'lamp-post', x: 0, y: 46 },
  { kind: 'tree', x: 16, y: 42, seed: 4 },
  { kind: 'tree', x: 25, y: 42, seed: 5 },
  // inn: low tables, a hanging sign, travellers' carts
  { kind: 'bench', x: 54, y: 45 },
  { kind: 'bench', x: 59, y: 45 },
  { kind: 'mat', x: 57, y: 46 },
  { kind: 'cart', x: 63, y: 46, seed: 5 },
  { kind: 'brazier', x: 61, y: 45 },
  { kind: 'jars', x: 51, y: 44, seed: 8 },
  { kind: 'tree', x: 68, y: 43, seed: 6 },
  { kind: 'tree', x: 70, y: 46, seed: 7 },
  { kind: 'bunting', x: 52, y: 44, opts: { x2: 60, y2: 44, z: 34, sag: 5, colors: ['#a8382c', '#d8bc7a'] } },
  // before the gate: travellers, a tethered cart, the guards' brazier, the edict post
  { kind: 'brazier', x: 31, y: 43 },
  { kind: 'bench', x: 29, y: 44 },
  { kind: 'jars', x: 41, y: 43, seed: 13 },
  { kind: 'basket', x: 40, y: 44 },
  { kind: 'paper-lantern', x: 32, y: 42 },
  { kind: 'paper-lantern', x: 39, y: 42 },
  { kind: 'cart', x: 38, y: 47, seed: 8 },
  { kind: 'sacks', x: 40, y: 47, seed: 9, opts: { colors: ['#e8e4dc', '#d8d4cc', '#f0ece4'] } },
  { kind: 'pine', x: 27, y: 42, seed: 5 },
  { kind: 'rock', x: 33, y: 48 },
  { kind: 'tuft', x: 30, y: 46 },
  { kind: 'tuft', x: 36, y: 49, seed: 4 },
  { kind: 'bale', x: 45, y: 48, seed: 5 },
  { kind: 'mat', x: 34, y: 45 },
  // road ruts and verge
  { kind: 'tuft', x: 22, y: 49 },
  { kind: 'tree', x: 44, y: 42, seed: 11 },
  { kind: 'cart', x: 25, y: 47, seed: 7 },
  { kind: 'sacks', x: 27, y: 46, seed: 8 },
  { kind: 'basket', x: 28, y: 47 },
  { kind: 'haystack', x: 20, y: 44 },
  { kind: 'well', x: 50, y: 48, seed: 3 },
  { kind: 'tuft', x: 41, y: 49, seed: 3 },
  { kind: 'rock', x: 28, y: 48 },

  // fields, farmhouse, the earth-god altar under its old tree
  { kind: 'haystack', x: 17, y: 54 },
  { kind: 'basket', x: 26, y: 54 },
  { kind: 'jars', x: 18, y: 53, seed: 9 },
  { kind: 'tree', x: 8, y: 54, seed: 8 },
  { kind: 'jars', x: 10, y: 55, seed: 10 },
  { kind: 'brazier', x: 7, y: 56 },
  { kind: 'rock', x: 11, y: 54 },
  { kind: 'mat', x: 9, y: 56 },
  { kind: 'tree', x: 34, y: 56, seed: 9 },
  { kind: 'tree', x: 45, y: 60, seed: 10 },
  { kind: 'haystack', x: 39, y: 54 },
  { kind: 'haystack', x: 42, y: 58 },
  { kind: 'tuft', x: 2, y: 59 },
  { kind: 'reeds', x: 32, y: 52 },
  { kind: 'reeds', x: 32, y: 57, seed: 2 },
  { kind: 'reeds', x: 32, y: 62, seed: 3 },
  { kind: 'tree', x: 13, y: 61, seed: 12 },
  { kind: 'tree', x: 27, y: 62, seed: 13 },
  { kind: 'tuft', x: 24, y: 61, seed: 2 },

  // iron works: the furnace shaft, ovens, moulds, charcoal and slag
  { kind: 'chimney', x: 63, y: 56 },
  { kind: 'oven', x: 62, y: 57 },
  { kind: 'oven', x: 64, y: 57 },
  { kind: 'hearth', x: 60, y: 55 },
  { kind: 'brazier', x: 57, y: 58 },
  { kind: 'jars', x: 55, y: 55, seed: 11 },
  { kind: 'jars', x: 56, y: 54, seed: 12 },
  { kind: 'sacks', x: 67, y: 54, seed: 6, opts: { colors: ['#2a2420', '#1e1a18', '#3a3028'] } },
  { kind: 'sacks', x: 68, y: 55, seed: 7, opts: { colors: ['#2a2420', '#1e1a18', '#3a3028'] } },
  { kind: 'boulder', x: 68, y: 59 },
  { kind: 'rock', x: 66, y: 60 },
  { kind: 'boulder', x: 58, y: 61 },
  { kind: 'cart', x: 54, y: 59, seed: 6 },
  { kind: 'crate', x: 70, y: 57 },
  { kind: 'chimney', x: 67, y: 55, seed: 2 },
  { kind: 'hearth', x: 66, y: 56 },
  { kind: 'boulder', x: 61, y: 61 },
];

/* --------------------------------- anchors --------------------------------- */
const anchors = {
  spawn: { x: 43, y: 47 },
  'archive-door': { x: 46, y: 46 },
  gate: { x: 36, y: 42, wander: { x: 34, y: 41, w: 4, h: 3 } },
  market: { x: 36, y: 28, wander: { x: 30, y: 27, w: 12, h: 4 } },
  'market-tower': { x: 46, y: 29 },
  'salt-office': { x: 19, y: 25, wander: { x: 16, y: 24, w: 6, h: 2 } },
  'iron-office': { x: 55, y: 10 },
  foundry: { x: 61, y: 59, wander: { x: 58, y: 58, w: 6, h: 3 } },
  yamen: { x: 35, y: 11, wander: { x: 33, y: 11, w: 5, h: 1 } },
  lockup: { x: 43, y: 9 },
  storeroom: { x: 4, y: 25 },
  'cart-yard': { x: 9, y: 25 },
  school: { x: 18, y: 10, wander: { x: 16, y: 9, w: 4, h: 2 } },
  'post-station': { x: 6, y: 45, wander: { x: 3, y: 44, w: 6, h: 2 } },
  granary: { x: 5, y: 9 },
  fields: { x: 22, y: 56, wander: { x: 18, y: 55, w: 8, h: 3 } },
  shrine: { x: 9, y: 57 },
  inn: { x: 57, y: 45 },
};

/* -------------------------------- collision -------------------------------- */
const block: Rect[] = [
  // hidden behind the second row (lanes at x 11–12, 34–37, 57–58 stay open)
  { x: 0, y: 18, w: 11, h: 3 },
  { x: 13, y: 18, w: 12, h: 3 },
  { x: 25, y: 18, w: 9, h: 3 },
  { x: 38, y: 18, w: 19, h: 3 },
  { x: 59, y: 18, w: 13, h: 3 },
  // the strip inside the yamen court hidden by its gate wall
  { x: 26, y: 13, w: 9, h: 1 },
  { x: 37, y: 13, w: 9, h: 1 },
  // hidden behind the town wall (the main street to the gate stays open)
  { x: 0, y: 34, w: 34, h: 3 },
  { x: 38, y: 34, w: 34, h: 3 },
  // behind the gate towers
  { x: 30, y: 31, w: 4, h: 3 },
  { x: 38, y: 31, w: 4, h: 3 },
  // the row behind the north buildings
  { x: 0, y: 4, w: 72, h: 1 },
];

const extras: Extra[] = [
  { kind: 'dog', x: 58, y: 46, dir: 'left' },
  { kind: 'dog', x: 31, y: 15, wander: 3 },
  { kind: 'goat', x: 36, y: 59, wander: 3 },
  { kind: 'goat', x: 38, y: 60, wander: 3 },
  { kind: 'goat', x: 5, y: 30, wander: 2 },
  { kind: 'pigeon', x: 35, y: 30, wander: 1 },
  { kind: 'pigeon', x: 37, y: 31, wander: 1 },
  { kind: 'pigeon', x: 14, y: 12, wander: 1 },
  { kind: 'pigeon', x: 46, y: 48, wander: 1 },
];

export default defineMap({
  id: 'age05-han-town',
  name: 'A Han county town, 81 BCE',
  w: W,
  h: H,
  style: 'han',
  time: 'dusk',
  seed: 81,
  ground,
  terraces: [{ x: 30, y: 8, w: 10, d: 2, h: 8, face: 'stone', top: 'brick' }],
  stairs: [{ x: 34, y: 9, w: 2, d: 1, from: 0, to: 8, dir: 'n', material: 'stone' }],
  buildings,
  props,
  lights: [
    // the furnace glow and the gate passage
    { x: 63, y: 56, z: 30, r: 130, color: '#ff7020', i: 1.2, flicker: 0.25 },
    { x: 63, y: 57, z: 6, r: 60, color: '#ffa040', i: 0.9, flicker: 0.3 },
    { x: 36, y: 38.6, z: 16, r: 60, color: '#ffb060', i: 0.6, flicker: 0.12 },
    { x: 35, y: 9.5, z: 22, r: 70, color: '#ffb868', i: 0.5, flicker: 0.08 },
  ],
  anchors,
  collision: { block },
  sketch: {
    market: [{ x: 26, y: 21, w: 31, h: 13 }],
    'salt-office': [{ x: 12, y: 21, w: 13, h: 8 }],
    foundry: [{ x: 52, y: 49, w: 20, h: 15 }],
    'post-station': [{ x: 0, y: 41, w: 15, h: 7 }],
  },
  backdrop: {
    horizon: 64,
    sky: ['#1c2046', '#4a3e6a', '#a85a5a', '#e88a5a', '#f8b878'],
    layers: [
      { kind: 'hills', parallax: 0.08, color: '#6a5070' },
      { kind: 'trees', parallax: 0.25, color: '#3e2c40' },
    ],
  },
  atmosphere: { particles: ['dust', 'embers'], density: 1.1, haze: '#d88a68' },
  palette: { lift: '#141a3a', grade: '#ff9a5c', gradeAmt: 0.13, water: ['#141c28', '#283a48', '#3c5664'] },
  extras,
});
