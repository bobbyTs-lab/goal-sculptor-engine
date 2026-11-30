/**
 * The twelve architectural style kits, one per Age. Each spec drives the
 * generic facade painter (buildings.ts) and names the archetypes that need
 * their own painters. `attested` and `inferred` feed MAPS.md: keep them honest.
 * Only the fustat notes were checked by web search during the engine build;
 * the others are orientation summaries that map builders must verify for their site.
 */
import type { GroundKind, StyleId } from '../format';

export type WallTex = 'mudbrick' | 'plaster' | 'ashlar' | 'stones' | 'polygonal' | 'brick' | 'planks' | 'concrete' | 'banco' | 'daub' | 'rock' | 'stucco' | 'halftimber' | 'panel';
export type RoofKind = 'flat' | 'tile' | 'han' | 'thatch' | 'slate' | 'concrete' | 'hide' | 'none';
export type WindowKind = 'none' | 'slit' | 'square' | 'lattice' | 'arched' | 'shutter' | 'sash' | 'ribbon' | 'trapezoid' | 'triangle' | 'colonial' | 'tall';
export type DoorKind = 'none' | 'keel' | 'round' | 'lintel' | 'trapezoid' | 'plank' | 'panel' | 'curtain' | 'han' | 'roller' | 'glass';
export type ParapetKind = 'none' | 'plain' | 'crenel' | 'stepped' | 'toron';

export interface StyleSpec {
  id: StyleId;
  age: number;
  name: string;
  /** Pixels per storey. */
  storey: number;
  wall: { tex: WallTex; colors: string[]; under?: string; underTex?: WallTex; cover?: number };
  socle?: { color: string; h: number; tex: WallTex };
  roof: { kind: RoofKind; color: string; color2?: string };
  parapet: ParapetKind;
  window: { kind: WindowKind; frame: string; w: number; h: number; spacing: number };
  door: { kind: DoorKind; color: string; w: number; h: number };
  trim: string;
  accent: string;
  awnings: string[][];
  /** Protruding beam ends (palm logs, toron), if any. */
  beams?: string;
  ground: { street: GroundKind; yard: GroundKind };
  /** Archetypes with their own painters (others fall back to 'house'). */
  archetypes: string[];
  /** Props that suit the kit. */
  props: string[];
  attested: string;
  inferred: string;
}

export const STYLES: Record<StyleId, StyleSpec> = {
  palaeo: {
    id: 'palaeo',
    age: 1,
    name: 'Palaeolithic rock-shelter camp',
    storey: 20,
    wall: { tex: 'rock', colors: ['#8c7c68', '#7e705e', '#958470'] },
    roof: { kind: 'hide', color: '#8a5a3a', color2: '#a87048' },
    parapet: 'none',
    window: { kind: 'none', frame: '#4a3020', w: 0, h: 0, spacing: 0 },
    door: { kind: 'curtain', color: '#6a4028', w: 10, h: 16 },
    trim: '#a89478',
    accent: '#b0482c',
    awnings: [],
    ground: { street: 'earth', yard: 'rock' },
    archetypes: ['shelter', 'tent', 'windbreak'],
    props: ['hearth', 'hide-rack', 'bone-pile', 'boulder', 'pine', 'rock', 'torch'],
    attested: 'Rock-shelter occupation with hearths, hide working and stone-tool debris is attested at many sites (e.g. Abri Pataud, Blombos).',
    inferred: 'Tent and windbreak forms are generic reconstructions; skins and poles rarely survive.',
  },
  neolithic: {
    id: 'neolithic',
    age: 2,
    name: 'Neolithic agglomerated mudbrick settlement',
    storey: 22,
    wall: { tex: 'plaster', colors: ['#d8ccb2', '#cfc2a4', '#ded3bb'], under: '#9a7a58', underTex: 'mudbrick', cover: 0.85 },
    roof: { kind: 'flat', color: '#9c7e5c', color2: '#b8a07a' },
    parapet: 'none',
    window: { kind: 'none', frame: '#5a4030', w: 0, h: 0, spacing: 0 },
    door: { kind: 'none', color: '#5a4030', w: 0, h: 0 },
    trim: '#e2d8c2',
    accent: '#a8402c',
    awnings: [],
    ground: { street: 'earth', yard: 'dry' },
    archetypes: ['house', 'granary'],
    props: ['ladder', 'oven', 'quern', 'jars', 'haystack', 'reeds', 'mat'],
    attested: 'Çatalhöyük: contiguous mudbrick houses entered through the roof by ladder, white-plastered walls, red ochre paintings (Mellaart; Hodder).',
    inferred: 'Exact roofline heights, rooftop clutter and wall-painting placement are illustrative.',
  },
  mesopotamia: {
    id: 'mesopotamia',
    age: 3,
    name: 'Mesopotamian mudbrick city',
    storey: 24,
    wall: { tex: 'mudbrick', colors: ['#b48e62', '#a88458', '#bc9a6e'], under: '#a88458', underTex: 'mudbrick', cover: 0.35 },
    socle: { color: '#8a7058', h: 4, tex: 'brick' },
    roof: { kind: 'flat', color: '#9c7c58', color2: '#b49470' },
    parapet: 'stepped',
    window: { kind: 'slit', frame: '#5a4030', w: 3, h: 9, spacing: 22 },
    door: { kind: 'lintel', color: '#6a4a30', w: 10, h: 18 },
    trim: '#c8aa80',
    accent: '#2a5aa8',
    awnings: [['#6a3a2a', '#c8b088']],
    beams: '#5a4030',
    ground: { street: 'earth', yard: 'brick' },
    archetypes: ['house', 'temple', 'gate', 'wall'],
    props: ['palm', 'jars', 'reeds', 'oven', 'quern', 'stall', 'sacks'],
    attested: 'Mudbrick with niched-and-buttressed temple facades, stepped temple platforms (ziggurats), glazed-brick gate (Ishtar Gate, Neo-Babylonian).',
    inferred: 'Stepped crenellations on houses and protruding palm-log beam ends are plausible, not specifically attested for one site.',
  },
  polis: {
    id: 'polis',
    age: 4,
    name: 'Classical stone polis',
    storey: 26,
    wall: { tex: 'plaster', colors: ['#e4dccb', '#ddd2bd', '#e8e0d0'], under: '#b8a888', underTex: 'stones', cover: 0.8 },
    socle: { color: '#a89a84', h: 6, tex: 'stones' },
    roof: { kind: 'tile', color: '#b0583a', color2: '#c87050' },
    parapet: 'none',
    window: { kind: 'square', frame: '#5a3a28', w: 5, h: 6, spacing: 26 },
    door: { kind: 'lintel', color: '#5a3a28', w: 10, h: 18 },
    trim: '#ece4d4',
    accent: '#2a4a8a',
    awnings: [['#8a3a2a', '#e8dcc0']],
    ground: { street: 'flag', yard: 'earth' },
    archetypes: ['house', 'temple', 'stoa'],
    props: ['cypress', 'tree', 'amphora', 'herm', 'bust', 'column', 'stall', 'well'],
    attested: 'Ashlar temples with columns and pediments, terracotta roof tiles, stoas; houses of rubble or mudbrick on stone socles with small windows.',
    inferred: 'Painted accent colours on architecture are attested in traces; specific hues here are illustrative.',
  },
  han: {
    id: 'han',
    age: 5,
    name: 'Han timber frame and tiled roofs',
    storey: 28,
    wall: { tex: 'stucco', colors: ['#dcd4c4', '#d4ccba', '#e0d8ca'] },
    socle: { color: '#8a7e6c', h: 6, tex: 'ashlar' },
    roof: { kind: 'han', color: '#5a6068', color2: '#7a828c' },
    parapet: 'none',
    window: { kind: 'lattice', frame: '#6a2a20', w: 10, h: 10, spacing: 24 },
    door: { kind: 'han', color: '#8a2a20', w: 14, h: 20 },
    trim: '#9a2e22',
    accent: '#c8a040',
    awnings: [],
    ground: { street: 'earth', yard: 'flag' },
    archetypes: ['house', 'hall', 'tower', 'gate'],
    props: ['pine', 'paper-lantern', 'stone-lion', 'well', 'cart', 'jars', 'stall'],
    attested: 'Han pottery tomb models (mingqi) show timber-framed houses, multi-storey watchtowers, bracket sets and tiled roofs; rammed-earth platforms.',
    inferred: 'Eave curvature is kept slight (strongly upturned eaves are usually described as later; verify). Colours are illustrative.',
  },
  fustat: {
    id: 'fustat',
    age: 6,
    name: 'Medieval Islamic mudbrick city (Fatimid Fustat)',
    storey: 26,
    wall: { tex: 'plaster', colors: ['#c9ae86', '#bfa07a', '#d2bb94', '#b8977a', '#cdb593', '#c2a07c'], under: '#9a6848', underTex: 'brick', cover: 0.78 },
    socle: { color: '#a0907a', h: 5, tex: 'ashlar' },
    roof: { kind: 'flat', color: '#a68c6c', color2: '#bca482' },
    parapet: 'plain',
    window: { kind: 'lattice', frame: '#5a3a26', w: 7, h: 9, spacing: 20 },
    door: { kind: 'keel', color: '#6a4428', w: 12, h: 21 },
    trim: '#d8c8a8',
    accent: '#2f6a6a',
    awnings: [
      ['#a8382c', '#e4d4ac'],
      ['#2f5a7a', '#d8c8a0'],
      ['#c88a2e', '#5a3020'],
      ['#3a6a3a', '#e0d0a0'],
    ],
    beams: '#5a3a26',
    ground: { street: 'earth', yard: 'flag' },
    archetypes: ['house', 'wakala', 'synagogue', 'mosque-gate', 'court', 'wall', 'minaret', 'shed', 'annex'],
    props: ['palm', 'lamp-bracket', 'stall', 'sacks', 'jars', 'bale', 'scales', 'scribe-stall', 'boat', 'mooring-post', 'reeds', 'well', 'ladder', 'lantern-string', 'bunting'],
    attested:
      'Multi-storey houses and rooftop gardens (Nasir-i Khusraw, 1047–50); courtyard houses, stairs and drains (Scanlon excavations); keel arches (Fatimid mosques, e.g. al-Azhar porticoes, 1129); the Mosque of ʿAmr; the Ben Ezra synagogue geniza reached by ladder through a high opening; the Nilometer on Roda (861).',
    inferred:
      'Wooden lattice balconies: projecting turned-wood mashrabiya are mostly Mamluk/Ottoman, so the map uses simpler lattice screens (inferred). Wind catchers (malqaf) were used in medieval Egypt but are not confirmed for these houses. Shop awnings, colours and lamp brackets are illustrative.',
  },
  sahel: {
    id: 'sahel',
    age: 7,
    name: 'Sahelian banco architecture',
    storey: 24,
    wall: { tex: 'banco', colors: ['#a8704a', '#b07a52', '#9c6844', '#b88458'] },
    roof: { kind: 'flat', color: '#9a6a48', color2: '#b0805a' },
    parapet: 'toron',
    window: { kind: 'triangle', frame: '#4a3020', w: 6, h: 6, spacing: 22 },
    door: { kind: 'plank', color: '#5a3a24', w: 11, h: 18 },
    trim: '#c08a60',
    accent: '#2a3a6a',
    awnings: [['#2a3a6a', '#d8c8a0']],
    beams: '#6a4a30',
    ground: { street: 'sand', yard: 'dust' },
    archetypes: ['house', 'mosque', 'granary'],
    props: ['baobab', 'palm', 'jars', 'stall', 'sacks', 'oven', 'mat'],
    attested: 'Banco (mud) building with protruding toron (palm-wood beams) and pinnacled buttresses in Sahelian mosques (Djinguereber, Timbuktu, 14th c.; Djenné tradition).',
    inferred: 'The present Great Mosque of Djenné dates from 1907; house facades and decoration here are generic Sahelian forms, not one dated site.',
  },
  andes: {
    id: 'andes',
    age: 8,
    name: 'Andean stone (Inca)',
    storey: 26,
    wall: { tex: 'polygonal', colors: ['#9a9284', '#8e877a', '#a49c8c'] },
    roof: { kind: 'thatch', color: '#b0904e', color2: '#c8a860' },
    parapet: 'none',
    window: { kind: 'trapezoid', frame: '#3a3430', w: 6, h: 9, spacing: 24 },
    door: { kind: 'trapezoid', color: '#3a2a20', w: 11, h: 20 },
    trim: '#b0a898',
    accent: '#c83a2a',
    awnings: [],
    ground: { street: 'flag', yard: 'grass' },
    archetypes: ['house', 'temple', 'storehouse'],
    props: ['agave', 'boulder', 'rock', 'jars', 'shrub', 'torch'],
    attested: 'Fitted polygonal and coursed ashlar masonry, trapezoidal doors, niches and windows, steep thatched roofs (Cusco, Machu Picchu, Ollantaytambo).',
    inferred: 'Thatch thickness and roof pitch are reconstructed from later practice and surviving gable walls.',
  },
  port: {
    id: 'port',
    age: 9,
    name: 'Early modern port (timber and stone)',
    storey: 26,
    wall: { tex: 'halftimber', colors: ['#e2d6bc', '#d8caa8', '#e6dcc6'] },
    socle: { color: '#8a8478', h: 26, tex: 'ashlar' },
    roof: { kind: 'tile', color: '#9a4a34', color2: '#b05e40' },
    parapet: 'none',
    window: { kind: 'shutter', frame: '#3a2a20', w: 8, h: 10, spacing: 18 },
    door: { kind: 'plank', color: '#4a3020', w: 11, h: 19 },
    trim: '#4a3424',
    accent: '#2a5a3a',
    awnings: [
      ['#2a5a3a', '#e8dcc0'],
      ['#8a2a2a', '#e8dcc0'],
    ],
    ground: { street: 'cobble', yard: 'flag' },
    archetypes: ['house', 'warehouse'],
    props: ['crane', 'barrel', 'crate', 'boat', 'mooring-post', 'gas-lamp', 'stall', 'cart'],
    attested: 'Jettied timber-framed houses on stone ground floors, gabled warehouses with hoist beams and quay cranes in 16th–17th-century ports (e.g. Amsterdam, Lisbon, Seville views).',
    inferred: 'A composite north-European/Atlantic look, not one city.',
  },
  industrial: {
    id: 'industrial',
    age: 10,
    name: 'Industrial brick',
    storey: 26,
    wall: { tex: 'brick', colors: ['#9a4a36', '#8e4432', '#a45440'] },
    socle: { color: '#6a625a', h: 4, tex: 'ashlar' },
    roof: { kind: 'slate', color: '#4a5260', color2: '#5e6878' },
    parapet: 'none',
    window: { kind: 'sash', frame: '#e8e0d0', w: 7, h: 11, spacing: 16 },
    door: { kind: 'panel', color: '#2a3a4a', w: 10, h: 19 },
    trim: '#c8bca8',
    accent: '#2a4a3a',
    awnings: [['#2a4a3a', '#d8d0b8']],
    ground: { street: 'cobble', yard: 'brick' },
    archetypes: ['house', 'mill'],
    props: ['gas-lamp', 'pump', 'cart', 'barrel', 'crate', 'chimney'],
    attested: 'Brick terraces with slate roofs and sash windows, multi-storey mills with regular windows and tall chimneys (Manchester, 19th c.).',
    inferred: 'Soot and colour levels are illustrative.',
  },
  civic20: {
    id: 'civic20',
    age: 11,
    name: 'Twentieth-century concrete and colonial civic',
    storey: 28,
    wall: { tex: 'stucco', colors: ['#e0c890', '#e8dcc0', '#d8b880'] },
    socle: { color: '#8a8278', h: 5, tex: 'ashlar' },
    roof: { kind: 'tile', color: '#a85a3a', color2: '#c0704a' },
    parapet: 'plain',
    window: { kind: 'colonial', frame: '#3a5a4a', w: 8, h: 14, spacing: 18 },
    door: { kind: 'panel', color: '#3a2a20', w: 12, h: 21 },
    trim: '#f0e8d8',
    accent: '#3a5a4a',
    awnings: [['#3a5a4a', '#e8e0c8']],
    ground: { street: 'asphalt', yard: 'flag' },
    archetypes: ['house', 'civic', 'block'],
    props: ['street-lamp', 'kiosk', 'flagpole', 'bicycle', 'tree', 'bench'],
    attested: 'Colonial civic buildings with arcades, pilasters and clock towers; modernist concrete blocks with ribbon windows, pilotis and brise-soleil (1930s–60s).',
    inferred: 'A composite; no single city is depicted.',
  },
  archive: {
    id: 'archive',
    age: 12,
    name: 'Modern archive interior',
    storey: 30,
    wall: { tex: 'panel', colors: ['#5a3a2a', '#4e3426'] },
    roof: { kind: 'none', color: '#2a1e1a' },
    parapet: 'none',
    window: { kind: 'tall', frame: '#2a1e1a', w: 12, h: 30, spacing: 40 },
    door: { kind: 'panel', color: '#4a2e22', w: 16, h: 30 },
    trim: '#c8a060',
    accent: '#7a2a2a',
    awnings: [],
    ground: { street: 'wood', yard: 'carpet' },
    archetypes: ['shelves', 'wall', 'doors', 'board', 'arch', 'windows'],
    props: ['bookcase', 'desk', 'chair', 'armchair', 'atlas-table', 'lectern', 'chalkboard', 'portal', 'perch', 'book-stack', 'map-chest', 'bust', 'clock', 'lab-bench', 'globe', 'column', 'seminar-chairs', 'reading-table', 'candles', 'candelabra', 'floor-lamp', 'rug', 'pot-plant'],
    attested: 'Fictional institution.',
    inferred: 'Fictional institution.',
  },
};

export function styleOf(id: StyleId): StyleSpec {
  return STYLES[id] ?? STYLES.fustat;
}
