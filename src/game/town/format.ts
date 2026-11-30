/**
 * The town map format. Maps are plain data: a tile grid of ground kinds,
 * buildings and props placed by footprint, lights, named anchors, collision
 * overrides and sketch regions. Every map file in ./maps default-exports one
 * of these (see MAPS.md for the authoring guide).
 *
 * Units: tiles are T×T pixels. Footprints, anchors and props are in tiles
 * (fractions allowed); building heights are in pixels.
 */
import type { Look } from '../content/types';

export const T = 16;

export type TimeOfDay = 'day' | 'dusk' | 'night';

/** The twelve architectural style kits, one per Age. */
export type StyleId =
  | 'palaeo'
  | 'neolithic'
  | 'mesopotamia'
  | 'polis'
  | 'han'
  | 'fustat'
  | 'sahel'
  | 'andes'
  | 'port'
  | 'industrial'
  | 'civic20'
  | 'archive';

export type GroundKind =
  | 'sky'
  | 'void'
  | 'walltop'
  | 'water'
  | 'deep'
  | 'shore'
  | 'mud'
  | 'earth'
  | 'sand'
  | 'dust'
  | 'grass'
  | 'dry'
  | 'field'
  | 'rock'
  | 'gravel'
  | 'snow'
  | 'cobble'
  | 'flag'
  | 'brick'
  | 'plaster'
  | 'tile'
  | 'wood'
  | 'carpet'
  | 'stone'
  | 'asphalt'
  | 'reeds';

/** Ground kinds nobody can walk on. */
export const UNWALKABLE: ReadonlySet<GroundKind> = new Set<GroundKind>(['sky', 'void', 'walltop', 'water', 'deep', 'reeds']);
export const WATER: ReadonlySet<GroundKind> = new Set<GroundKind>(['water', 'deep']);

/** Default one-character legend for `ground` rows. Maps may extend it. */
export const DEFAULT_LEGEND: Record<string, GroundKind> = {
  ' ': 'sky',
  X: 'void',
  '^': 'walltop',
  '~': 'water',
  W: 'deep',
  ':': 'shore',
  m: 'mud',
  '.': 'earth',
  s: 'sand',
  d: 'dust',
  g: 'grass',
  y: 'dry',
  f: 'field',
  r: 'rock',
  o: 'gravel',
  '*': 'snow',
  c: 'cobble',
  '#': 'flag',
  b: 'brick',
  p: 'plaster',
  t: 'tile',
  w: 'wood',
  k: 'carpet',
  n: 'stone',
  a: 'asphalt',
  '|': 'reeds',
};

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface BuildingOpts {
  /** Door positions as tile offsets from the left edge ('none' for no door). */
  door?: number | number[] | 'none';
  /** Tile offsets left open to walk through (gateways). */
  passage?: number[];
  /** Fraction of windows lit at night (0–1). */
  lit?: number;
  /** Number of storeys (default from height and the kit's storey height). */
  storeys?: number;
  /** Projecting wooden balcony / bay on these tile offsets (upper storey). */
  balcony?: number[];
  /** Cloth awning over the ground floor: hex colours (stripes). */
  awning?: string[];
  /** Wall colour override (hex). */
  wall?: string;
  /** Accent colour override (hex). */
  accent?: string;
  /** Roof clutter (jars, laundry, wind catcher) on flat roofs. */
  clutter?: boolean;
  /** Lamps on brackets beside each door. */
  lamps?: boolean;
  /** Windows: density. */
  windows?: 'dense' | 'sparse' | 'none';
  /** Free-form per-archetype options. */
  [k: string]: unknown;
}

export interface BuildingDef {
  id?: string;
  /** Archetype within the kit, e.g. 'house', 'wall', 'gate', 'shelves'. */
  type: string;
  /** Style kit (defaults to the map's style). */
  kit?: StyleId;
  /** Footprint in tiles: left, top, width, depth. */
  x: number;
  y: number;
  w: number;
  d: number;
  /** Facade height in pixels. */
  h: number;
  seed?: number;
  opts?: BuildingOpts;
  /** Blocks movement (default true). Passage tiles are always open. */
  solid?: boolean;
}

export interface PropDef {
  /** A prop kind from the kit (see kit/meta.ts PROP_META). */
  kind: string;
  /** Ground point in tiles (the tile whose centre the prop stands on). */
  x: number;
  y: number;
  kit?: StyleId;
  seed?: number;
  opts?: Record<string, unknown>;
  /** Override the kit's solidity. */
  solid?: boolean;
}

export interface LightDef {
  /** Tile coordinates of the light's ground point. */
  x: number;
  y: number;
  /** Height above the ground in pixels (where the glow is centred). */
  z?: number;
  /** Radius in pixels. */
  r: number;
  color: string;
  /** Intensity 0–1.5 (default 1). */
  i?: number;
  /** Flicker amount 0–1. */
  flicker?: number;
}

/** A shaft of light (moonlight through a high window, sunbeam). */
export interface BeamDef {
  /** Top of the shaft in tiles. */
  x: number;
  y: number;
  /** Width of the window in pixels. */
  w: number;
  /** Length in pixels. */
  len: number;
  /** Horizontal drift per pixel of length (slant). */
  slant?: number;
  color: string;
  i?: number;
}

/** A raised platform baked into the ground (quays, terraces, daises, roof terraces). */
export interface Terrace {
  x: number;
  y: number;
  w: number;
  d: number;
  /** Height in pixels (multiples of 4 look best). */
  h: number;
  /** Retaining-wall material. */
  face?: 'stone' | 'brick' | 'plaster' | 'wood' | 'rock' | 'mud';
  /** Ground kind on top (default: whatever the ground grid says). */
  top?: GroundKind;
  /** Low parapet along the south edge. */
  parapet?: boolean;
  /** Doors painted on the south face, as tile offsets (other plaster tiles get small windows). */
  door?: number[];
}

export interface Stair {
  x: number;
  y: number;
  w: number;
  d: number;
  /** Elevation at the low and high ends, in pixels. */
  from: number;
  to: number;
  /** Direction of ascent. */
  dir: 'n' | 's' | 'e' | 'w';
  material?: 'stone' | 'brick' | 'wood' | 'mud';
}

export interface Anchor {
  /** Tile coordinates (the tile whose centre is the point; fractions allowed). */
  x: number;
  y: number;
  /** Optional area (tiles) actors anchored here may wander in. */
  wander?: Rect;
}

/** Decorative, non-interactive people and animals that bring a place to life. */
export interface Extra {
  kind?: 'person' | 'cat' | 'dog' | 'pigeon' | 'donkey' | 'goat' | 'camel';
  look?: Look;
  x: number;
  y: number;
  dir?: 'down' | 'up' | 'left' | 'right';
  /** Wander radius in tiles. */
  wander?: number;
}

export interface BackdropLayer {
  /** Silhouette kind: see kit/backdrop.ts. */
  kind: string;
  /** 0 = fixed to the screen, 1 = moves with the map. */
  parallax: number;
  color: string;
  /** Baseline in map pixels (default: the horizon). */
  y?: number;
  /** Horizontal position of a landmark, in map pixels. */
  x?: number;
  opts?: Record<string, unknown>;
}

export interface Backdrop {
  /** Map y (pixels) of the far horizon / far bank. */
  horizon: number;
  /** Sky gradient, top to bottom. */
  sky: string[];
  stars?: boolean;
  moon?: { x: number; y: number; r: number; color?: string };
  layers: BackdropLayer[];
}

export type ParticleKind = 'motes' | 'dust' | 'embers' | 'fireflies' | 'rain' | 'duststorm' | 'snow' | 'smoke';

export interface Atmosphere {
  particles?: ParticleKind[];
  /** Particle density multiplier (default 1). */
  density?: number;
  /** Distance haze colour (hex, applied toward the top of the screen). */
  haze?: string;
  /** Moving cloud shadows. */
  clouds?: boolean;
}

export interface PaletteOverride {
  /** Ambient light multiplier colour. */
  ambient: string;
  /** Colour grade tint (soft-light). */
  grade: string;
  gradeAmt: number;
  /** Shadow lift colour (screen). */
  lift: string;
  /** Water colours: deep, mid, light. */
  water: [string, string, string];
  /** Void / out-of-map colour. */
  void: string;
}

export interface TownMap {
  id: string;
  name: string;
  /** Size in tiles. */
  w: number;
  h: number;
  style: StyleId;
  time: TimeOfDay;
  interior?: boolean;
  /** h rows of w characters (see DEFAULT_LEGEND). */
  ground: string[];
  legend?: Record<string, GroundKind>;
  terraces?: Terrace[];
  stairs?: Stair[];
  buildings: BuildingDef[];
  props: PropDef[];
  lights?: LightDef[];
  beams?: BeamDef[];
  anchors: Record<string, Anchor>;
  collision?: { block?: Rect[]; open?: Rect[] };
  /** Sketch region id → rects (tiles). */
  sketch?: Record<string, Rect[]>;
  backdrop?: Backdrop;
  atmosphere?: Atmosphere;
  palette?: Partial<PaletteOverride>;
  extras?: Extra[];
  seed?: number;
  /** Development maps (the kit gallery) are hidden from listings. */
  dev?: boolean;
}

export function defineMap(m: TownMap): TownMap {
  return m;
}

/** Anchor (tile coordinates) → world pixel point. */
export function anchorPx(a: { x: number; y: number }): { x: number; y: number } {
  return { x: a.x * T + T / 2, y: a.y * T + T / 2 };
}

/**
 * A small builder for ground rows, so maps can be composed from rectangles
 * instead of typed out character by character.
 */
export class GroundGrid {
  readonly w: number;
  readonly h: number;
  private cells: string[][];
  constructor(w: number, h: number, fill = '.') {
    this.w = w;
    this.h = h;
    this.cells = Array.from({ length: h }, () => Array.from({ length: w }, () => fill));
  }
  set(x: number, y: number, ch: string) {
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.cells[y][x] = ch;
    return this;
  }
  get(x: number, y: number): string {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.cells[y][x] : ' ';
  }
  rect(x: number, y: number, w: number, h: number, ch: string) {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.set(xx, yy, ch);
    return this;
  }
  /** Horizontal band of rows. */
  rows(y: number, h: number, ch: string) {
    return this.rect(0, y, this.w, h, ch);
  }
  /** Irregular edge: each column of the band varies by up to `jitter` rows (seeded). */
  ragged(y: number, h: number, ch: string, jitter: number, seed = 1) {
    let s = seed;
    for (let x = 0; x < this.w; x++) {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      const j = Math.round(((s % 1000) / 1000) * jitter);
      for (let yy = y + j; yy < y + h; yy++) this.set(x, yy, ch);
    }
    return this;
  }
  /** Replace one character with another inside a rect. */
  replace(x: number, y: number, w: number, h: number, from: string, to: string) {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) if (this.get(xx, yy) === from) this.set(xx, yy, to);
    return this;
  }
  build(): string[] {
    return this.cells.map((r) => r.join(''));
  }
}
