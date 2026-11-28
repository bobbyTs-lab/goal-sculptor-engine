import type { SceneId } from '../content/types';
import type { LandmarkKind } from './landmarks';

/**
 * Declarative descriptions of each Age's memory-scene. The builder in
 * build.ts turns these into parallax layers; runtime.ts animates them.
 *
 * Coordinates are in the 320×180 internal frame. `x` values of landmarks are
 * in *layer* pixels (the layer scrolls at parallax `p`).
 */

export const W = 320;
export const H = 180;

export type RangeKind = 'mountains' | 'karst' | 'hills' | 'dunes' | 'cliffs' | 'flat' | 'city' | 'volcanoes';

export interface Placed {
  kind: LandmarkKind;
  x: number;
  s: number;
  /** Sink into the silhouette by this many px (default 1). */
  sink?: number;
  /** If set, use this absolute y instead of the silhouette top. */
  y?: number;
  seed?: number;
}

export interface RangeDef {
  kind: RangeKind;
  p: number;
  top: number;
  base: number;
  /** Layer is filled down to this y (default H). */
  bottom?: number;
  color: string;
  /** Rim/lit colour override; otherwise mixed toward the sun. */
  lit?: string;
  snow?: string;
  snowLine?: number;
  fog?: number;
  freq?: number;
  accent?: string;
  landmarks?: Placed[];
  scatter?: { kind: LandmarkKind; every: number; s: [number, number]; jitter?: number; sink?: number };
  seed?: number;
  /** Speckle texture density 0..1 */
  texture?: number;
  /** Only draw the silhouette between these layer-x bounds (tapered). */
  span?: [number, number];
  /** Draw after the water pass (for near cliffs that reach below the horizon). */
  front?: boolean;
}

export interface CloudDef {
  y: number;
  count: number;
  size: [number, number];
  colors: [string, string, string]; // shadow, mid, light
  speed: number;
  p: number;
  flat?: number; // 0..1 — stretched stratus
}

export interface MistDef {
  y: number;
  h: number;
  color: string;
  alpha: number;
  p: number;
  speed: number;
}

export type ParticleKind =
  | 'embers'
  | 'fireflies'
  | 'dust'
  | 'snow'
  | 'rain'
  | 'sand'
  | 'petals'
  | 'birds'
  | 'motes'
  | 'spray'
  | 'leaves'
  | 'shooting-stars'
  | 'ash';

export interface ParticleDef {
  kind: ParticleKind;
  count: number;
  color?: string;
}

export type PropKind =
  | 'fire'
  | 'lantern'
  | 'torch'
  | 'boat'
  | 'canoe'
  | 'galleon-prop'
  | 'smoke'
  | 'lightning'
  | 'waterfall'
  | 'searchlight'
  | 'candle'
  | 'lamp-glow'
  | 'camel';

export interface PropDef {
  kind: PropKind;
  x: number;
  y: number;
  p?: number;
  s?: number;
  color?: string;
}

export interface SceneDef {
  id: SceneId;
  name: string;
  seed: number;
  sky: string[];
  /** y where the sky gradient ends (usually the horizon). */
  skyEnd: number;
  haze: string;
  sunColor: string;
  light: -1 | 1;
  sun?: { x: number; y: number; r: number; color: string; glow: string; kind: 'sun' | 'moon' | 'crescent'; bands?: string };
  stars?: number;
  milkyWay?: boolean;
  clouds?: CloudDef[];
  ranges: RangeDef[];
  mists?: MistDef[];
  water?: { top: number; color: string; deep: string; alpha: number; glint: string; wave: number };
  ground: { y: number; kind: 'grass' | 'sand' | 'rock' | 'snow' | 'cobble' | 'wood' | 'paving' | 'earth' | 'tile'; colors: string[]; accent?: string };
  fg?: { kind: LandmarkKind; every: number; s: [number, number]; color: string; p: number; y?: number }[];
  particles: ParticleDef[];
  props?: PropDef[];
  rays?: { x: number; y: number; color: string; alpha: number; count: number; spread: number };
  grade?: { color: string; alpha: number; mode: 'soft-light' | 'multiply' | 'screen' | 'overlay' };
  /** Interior scenes draw a wall instead of sky. */
  interior?: boolean;
  /** Tiny distant figures walking along a range's silhouette. */
  walkers?: { range: number; count: number };
  /** UI accent for this Age. */
  ui: string;
  music: { root: number; mode: number[]; tempo: number; voice: 'harp' | 'flute' | 'bell' | 'pluck' | 'reed' | 'piano'; pad: 'warm' | 'glass' | 'choir' | 'drone'; prog: number[]; perc?: 'hand' | 'none' | 'soft' };
}

// Musical modes (semitone offsets)
const DORIAN = [0, 2, 3, 5, 7, 9, 10];
const AEOLIAN = [0, 2, 3, 5, 7, 8, 10];
const LYDIAN = [0, 2, 4, 6, 7, 9, 11];
const MIXO = [0, 2, 4, 5, 7, 9, 10];
const IONIAN = [0, 2, 4, 5, 7, 9, 11];
const PHRYG = [0, 1, 3, 5, 7, 8, 10];
const PENTA = [0, 2, 4, 7, 9];
const MINPENTA = [0, 3, 5, 7, 10];

export const SCENES: Record<SceneId, SceneDef> = {
  'coast-cave': {
    id: 'coast-cave',
    name: 'Sea cave at dusk',
    seed: 11,
    sky: ['#1e1838', '#33204e', '#5a2a62', '#8c3a66', '#c25a5e', '#e8865a', '#f6b26e', '#f8d08a'],
    skyEnd: 104,
    haze: '#b86a72',
    sunColor: '#f8b070',
    light: 1,
    sun: { x: 236, y: 92, r: 13, color: '#ffe2a0', glow: '#f89a60', kind: 'sun', bands: '#e8865a' },
    stars: 40,
    clouds: [
      { y: 30, count: 5, size: [30, 60], colors: ['#4a2a5a', '#7a3a6a', '#d87a6a'], speed: 1.2, p: 0.04, flat: 0.75 },
      { y: 62, count: 4, size: [40, 80], colors: ['#6a2e5e', '#a8486a', '#f09a70'], speed: 2, p: 0.07, flat: 0.85 },
    ],
    ranges: [
      { kind: 'cliffs', p: 0.04, top: 88, base: 104, bottom: 104, color: '#6a4272', fog: 0.55, seed: 3, freq: 0.03, span: [250, 400] },
      { kind: 'cliffs', p: 0.12, top: 72, base: 104, bottom: 104, color: '#45305a', fog: 0.35, seed: 4, freq: 0.025, texture: 0.05, span: [-40, 120] },
      {
        kind: 'flat', p: 1, top: 200, base: 200, bottom: 148, color: '#3a2440', lit: '#a8606a', accent: '#ff9a50', seed: 41, front: true,
        landmarks: [{ kind: 'cave', x: 48, s: 100, y: 149 }],
      },
    ],
    water: { top: 104, color: '#3a3a78', deep: '#241e4a', alpha: 0.55, glint: '#ffd8a0', wave: 1.4 },
    ground: { y: 148, kind: 'rock', colors: ['#7a5a6a', '#5a3e52', '#3e2a40', '#2a1c30'], accent: '#c88a6a' },
    fg: [
      { kind: 'milkwood', every: 140, s: [16, 26], color: '#1c1226', p: 1.35, y: 198 },
      { kind: 'rock', every: 110, s: [14, 22], color: '#1e1428', p: 1.25, y: 196 },
    ],
    particles: [
      { kind: 'embers', count: 26 },
      { kind: 'birds', count: 4, color: '#2a1a34' },
      { kind: 'spray', count: 18, color: '#f0d8c8' },
    ],
    props: [
      { kind: 'fire', x: 56, y: 152 },
    ],
    rays: { x: 236, y: 92, color: '#ffb070', alpha: 0.07, count: 7, spread: 1.6 },
    grade: { color: '#ff9070', alpha: 0.08, mode: 'soft-light' },
    ui: '#f0a070',
    music: { root: 57, mode: DORIAN, tempo: 66, voice: 'flute', pad: 'warm', prog: [0, 3, 4, 0], perc: 'hand' },
  },

  'neolithic-hills': {
    id: 'neolithic-hills',
    name: 'Hills of Anatolia, morning',
    seed: 22,
    walkers: { range: 3, count: 5 },
    sky: ['#4a86c4', '#6aa2d4', '#8ebce0', '#b6d4e4', '#dce6dc', '#f2ead0', '#f8e2b0'],
    skyEnd: 110,
    haze: '#d8dcc8',
    sunColor: '#fff0c0',
    light: -1,
    sun: { x: 70, y: 38, r: 9, color: '#fffbe8', glow: '#ffe8a8', kind: 'sun' },
    clouds: [
      { y: 22, count: 4, size: [36, 64], colors: ['#a8b8d0', '#dce4ec', '#ffffff'], speed: 2.5, p: 0.05 },
      { y: 56, count: 5, size: [26, 46], colors: ['#b8c4d0', '#e4e8ec', '#fffaf0'], speed: 3.5, p: 0.09 },
    ],
    ranges: [
      { kind: 'mountains', p: 0.05, top: 70, base: 110, color: '#8098b8', snow: '#eef2f8', snowLine: 0.75, fog: 0.6, seed: 5, freq: 0.018 },
      { kind: 'hills', p: 0.14, top: 92, base: 118, color: '#8a9a6a', fog: 0.45, seed: 6, freq: 0.012 },
      {
        kind: 'hills', p: 0.32, top: 104, base: 132, color: '#a89a52', lit: '#e8d088', fog: 0.25, seed: 7, freq: 0.01, accent: '#f4e4a0',
        landmarks: [
          { kind: 'tpillar', x: 200, s: 22, sink: 2 },
          { kind: 'tpillar', x: 214, s: 26, sink: 2 },
          { kind: 'tpillar', x: 230, s: 20, sink: 2 },
          { kind: 'standing-stones', x: 250, s: 12, sink: 1 },
          { kind: 'mudhouses', x: 420, s: 30, sink: 1 },
          { kind: 'tpillar', x: 560, s: 18, sink: 2 },
        ],
        scatter: { kind: 'broadleaf', every: 70, s: [10, 18], jitter: 30 },
      },
      { kind: 'hills', p: 0.58, top: 124, base: 146, color: '#b8a456', lit: '#f0d890', fog: 0.08, seed: 8, freq: 0.008, texture: 0.12 },
    ],
    ground: { y: 148, kind: 'grass', colors: ['#d8c070', '#b8a050', '#8a7a3a', '#5a5030'], accent: '#f0e0a0' },
    fg: [{ kind: 'reeds', every: 60, s: [6, 9], color: '#6a5a24', p: 1.3, y: 194 }],
    particles: [
      { kind: 'dust', count: 30, color: '#fff4c8' },
      { kind: 'birds', count: 5, color: '#4a5060' },
      { kind: 'leaves', count: 6, color: '#e8c860' },
    ],
    rays: { x: 70, y: 38, color: '#fff0c0', alpha: 0.06, count: 8, spread: 1.4 },
    grade: { color: '#ffe8b0', alpha: 0.06, mode: 'soft-light' },
    ui: '#e8c860',
    music: { root: 62, mode: MIXO, tempo: 76, voice: 'reed', pad: 'warm', prog: [0, 6, 3, 0], perc: 'hand' },
  },

  'nile-sunset': {
    id: 'nile-sunset',
    name: 'The Nile at Giza, sunset',
    seed: 33,
    walkers: { range: 1, count: 6 },
    sky: ['#1a2050', '#2e2a68', '#5a3070', '#9a3a5a', '#d4524a', '#f0803a', '#f8b048', '#fad884'],
    skyEnd: 108,
    haze: '#e08a5a',
    sunColor: '#ffb050',
    light: 1,
    sun: { x: 190, y: 96, r: 15, color: '#fff0a8', glow: '#ff8a40', kind: 'sun', bands: '#f07a3a' },
    stars: 24,
    clouds: [
      { y: 40, count: 6, size: [40, 90], colors: ['#5a2a5a', '#b44a5a', '#ffa060'], speed: 1.5, p: 0.05, flat: 0.9 },
      { y: 74, count: 3, size: [50, 90], colors: ['#8a3a52', '#e0604a', '#ffd080'], speed: 2.2, p: 0.08, flat: 0.92 },
    ],
    ranges: [
      {
        kind: 'flat', p: 0.08, top: 104, base: 108, bottom: 108, color: '#6a3048', fog: 0.3, seed: 9,
        landmarks: [
          { kind: 'pyramid', x: 110, s: 30, y: 108 },
          { kind: 'pyramid', x: 150, s: 34, y: 108 },
          { kind: 'pyramid', x: 182, s: 18, y: 108 },
          { kind: 'pyramid', x: 260, s: 12, y: 108 },
        ],
      },
      {
        kind: 'flat', p: 0.22, top: 106, base: 108, bottom: 109, color: '#3a1e3a', seed: 10,
        scatter: { kind: 'palm', every: 26, s: [12, 22], jitter: 14, sink: 0 },
        landmarks: [{ kind: 'obelisk', x: 300, s: 16, y: 108 }],
      },
    ],
    water: { top: 109, color: '#4a3a7a', deep: '#2a2050', alpha: 0.5, glint: '#ffe0a0', wave: 1.2 },
    ground: { y: 148, kind: 'earth', colors: ['#c88a5a', '#9a5e44', '#6a3e36', '#42262a'], accent: '#f0b070' },
    fg: [
      { kind: 'reeds', every: 50, s: [8, 12], color: '#2a1424', p: 1.3, y: 196 },
    ],
    particles: [
      { kind: 'dust', count: 22, color: '#ffd8a0' },
      { kind: 'birds', count: 6, color: '#2a1424' },
      { kind: 'fireflies', count: 10, color: '#ffe8a0' },
    ],
    props: [
      { kind: 'boat', x: 120, y: 124, p: 0.4, s: 1 },
      { kind: 'boat', x: 420, y: 132, p: 0.55, s: 1.3 },
    ],
    rays: { x: 190, y: 96, color: '#ffa050', alpha: 0.06, count: 9, spread: 1.7 },
    grade: { color: '#ff8a50', alpha: 0.07, mode: 'soft-light' },
    ui: '#f8b048',
    music: { root: 60, mode: PHRYG, tempo: 70, voice: 'harp', pad: 'drone', prog: [0, 1, 0, 6], perc: 'soft' },
  },

  'misty-mountains': {
    id: 'misty-mountains',
    name: 'Mountains of the Warring States',
    seed: 44,
    walkers: { range: 3, count: 3 },
    sky: ['#6a9a9a', '#8ab4aa', '#aac8b8', '#c8dac4', '#e2e6cc', '#f0ecd4'],
    skyEnd: 150,
    haze: '#dce4cc',
    sunColor: '#fff4d8',
    light: 1,
    sun: { x: 240, y: 46, r: 11, color: '#fff8e0', glow: '#f4ecd0', kind: 'sun' },
    clouds: [{ y: 30, count: 4, size: [50, 90], colors: ['#b8cabc', '#d8e2d4', '#f4f4e8'], speed: 1.5, p: 0.03, flat: 0.8 }],
    ranges: [
      { kind: 'karst', p: 0.04, top: 50, base: 130, bottom: 150, color: '#a8bcb4', fog: 0.85, seed: 12, freq: 0.03 },
      { kind: 'karst', p: 0.1, top: 58, base: 140, bottom: 160, color: '#7e9a94', fog: 0.8, seed: 13, freq: 0.028, scatter: { kind: 'pine', every: 40, s: [5, 8], jitter: 20 } },
      {
        kind: 'karst', p: 0.22, top: 66, base: 150, bottom: 170, color: '#56736e', fog: 0.75, seed: 14, freq: 0.022,
        scatter: { kind: 'pine', every: 30, s: [6, 11], jitter: 14 },
        landmarks: [{ kind: 'tower', x: 300, s: 20, sink: 2 }, { kind: 'hall', x: 520, s: 18, sink: 2 }],
        accent: '#f0c060',
      },
      { kind: 'hills', p: 0.48, top: 116, base: 150, color: '#3e544e', fog: 0.5, seed: 15, freq: 0.012, scatter: { kind: 'pine', every: 46, s: [14, 24], jitter: 20 } },
    ],
    mists: [
      { y: 108, h: 18, color: '#f4f4e8', alpha: 0.55, p: 0.07, speed: 3 },
      { y: 128, h: 16, color: '#eef0e4', alpha: 0.6, p: 0.16, speed: 5 },
      { y: 140, h: 12, color: '#e8ecdc', alpha: 0.5, p: 0.35, speed: 7 },
    ],
    ground: { y: 148, kind: 'paving', colors: ['#7a8a74', '#5a6a5a', '#3e4a42', '#2a3430'], accent: '#a8c890' },
    fg: [
      { kind: 'pine', every: 520, s: [40, 52], color: '#1e2a28', p: 1.4, y: 214 },
      { kind: 'reeds', every: 70, s: [6, 9], color: '#243430', p: 1.25, y: 194 },
    ],
    particles: [
      { kind: 'petals', count: 14, color: '#f4c8d0' },
      { kind: 'birds', count: 3, color: '#3e4a48' },
      { kind: 'dust', count: 14, color: '#ffffff' },
    ],
    props: [{ kind: 'waterfall', x: 180, y: 84, p: 0.22, s: 60 }],
    grade: { color: '#e8f0d8', alpha: 0.05, mode: 'soft-light' },
    ui: '#a8d0b0',
    music: { root: 62, mode: PENTA, tempo: 60, voice: 'pluck', pad: 'glass', prog: [0, 3, 1, 4], perc: 'none' },
  },

  mediterranean: {
    id: 'mediterranean',
    name: 'The Middle Sea, golden hour',
    seed: 55,
    walkers: { range: 1, count: 4 },
    sky: ['#3a6ab4', '#5a8ac4', '#80a8d0', '#a8c0d4', '#d4d4c4', '#f0d8a8', '#f8c882'],
    skyEnd: 100,
    haze: '#e8cca0',
    sunColor: '#ffd890',
    light: -1,
    sun: { x: 56, y: 70, r: 11, color: '#fff4c8', glow: '#ffd080', kind: 'sun' },
    clouds: [
      { y: 26, count: 5, size: [30, 60], colors: ['#8a98b8', '#d4d0d0', '#fff0d0'], speed: 2, p: 0.05 },
      { y: 58, count: 3, size: [40, 80], colors: ['#c0a0a0', '#f0c8a0', '#fff0c8'], speed: 2.8, p: 0.08, flat: 0.8 },
    ],
    ranges: [
      { kind: 'hills', p: 0.04, top: 88, base: 100, bottom: 100, color: '#8a90b0', fog: 0.6, seed: 16, freq: 0.02 },
      {
        kind: 'hills', p: 0.14, top: 78, base: 104, bottom: 104, color: '#7a8a5a', fog: 0.35, seed: 17, freq: 0.014,
        scatter: { kind: 'cypress', every: 22, s: [8, 14], jitter: 12 },
        landmarks: [{ kind: 'temple', x: 230, s: 26, sink: 1 }],
      },
    ],
    water: { top: 104, color: '#3a6a9a', deep: '#22466e', alpha: 0.5, glint: '#fff0c0', wave: 1 },
    ground: { y: 148, kind: 'paving', colors: ['#c8b08a', '#9a8466', '#6e5c4a', '#463a32'], accent: '#e8d0a0' },
    fg: [
      { kind: 'cypress', every: 220, s: [50, 70], color: '#1e2a1e', p: 1.4, y: 202 },
      { kind: 'broadleaf', every: 330, s: [36, 48], color: '#243020', p: 1.5, y: 208 },
    ],
    particles: [
      { kind: 'dust', count: 22, color: '#fff0c8' },
      { kind: 'birds', count: 6, color: '#3a3a4a' },
      { kind: 'leaves', count: 5, color: '#a8b860' },
    ],
    props: [
      { kind: 'boat', x: 260, y: 116, p: 0.3, s: 0.9 },
    ],
    rays: { x: 56, y: 70, color: '#ffd890', alpha: 0.06, count: 8, spread: 1.5 },
    grade: { color: '#ffd090', alpha: 0.07, mode: 'soft-light' },
    ui: '#f0c070',
    music: { root: 64, mode: IONIAN, tempo: 80, voice: 'harp', pad: 'warm', prog: [0, 5, 3, 4], perc: 'soft' },
  },

  'desert-night': {
    id: 'desert-night',
    name: 'Caravan road under the stars',
    seed: 66,
    walkers: { range: 2, count: 3 },
    sky: ['#070a1e', '#0c1230', '#141c44', '#1c2a58', '#26406a', '#30587a', '#3e6a84'],
    skyEnd: 128,
    haze: '#2a4a6a',
    sunColor: '#c8d8ff',
    light: 1,
    sun: { x: 252, y: 34, r: 9, color: '#f4f0d8', glow: '#8aa0d0', kind: 'crescent' },
    stars: 220,
    milkyWay: true,
    ranges: [
      { kind: 'dunes', p: 0.06, top: 112, base: 128, color: '#2a3460', lit: '#4a5a8a', fog: 0.4, seed: 18, freq: 0.012 },
      {
        kind: 'dunes', p: 0.18, top: 112, base: 136, color: '#22284c', lit: '#46568a', fog: 0.25, seed: 19, freq: 0.01, accent: '#ffc860',
        landmarks: [
          { kind: 'dome', x: 160, s: 30, sink: 1 },
          { kind: 'caravanserai', x: 260, s: 22, sink: 1 },
          { kind: 'palm', x: 214, s: 16, sink: 0 },
          { kind: 'palm', x: 226, s: 13, sink: 0 },
          { kind: 'tent', x: 420, s: 14, sink: 0 },
        ],
      },
      { kind: 'dunes', p: 0.42, top: 122, base: 150, color: '#1a1e3a', lit: '#3e4a7a', fog: 0.1, seed: 20, freq: 0.008 },
    ],
    ground: { y: 148, kind: 'sand', colors: ['#5a5a8a', '#42446e', '#2e3054', '#1e2040'], accent: '#8a8ab8' },
    fg: [{ kind: 'rock', every: 160, s: [16, 24], color: '#0e1024', p: 1.3, y: 198 }],
    particles: [
      { kind: 'shooting-stars', count: 1 },
      { kind: 'sand', count: 14, color: '#8a90c0' },
      { kind: 'fireflies', count: 8, color: '#ffd890' },
    ],
    props: [
      { kind: 'camel', x: 340, y: 136, p: 0.42, s: 1 },
      { kind: 'camel', x: 360, y: 137, p: 0.42, s: 0.9 },
      { kind: 'fire', x: 545, y: 152 },
    ],
    grade: { color: '#4060a0', alpha: 0.06, mode: 'soft-light' },
    ui: '#8ab0f0',
    music: { root: 59, mode: [0, 1, 4, 5, 7, 8, 10], tempo: 64, voice: 'reed', pad: 'drone', prog: [0, 1, 0, 6], perc: 'hand' },
  },

  'steppe-storm': {
    id: 'steppe-storm',
    name: 'The steppe before the storm',
    seed: 77,
    walkers: { range: 2, count: 5 },
    sky: ['#1e2430', '#2a3040', '#3a3a4e', '#4e4458', '#6a5260', '#a87458', '#e8b060', '#f8dc90'],
    skyEnd: 112,
    haze: '#8a7a70',
    sunColor: '#f8c870',
    light: -1,
    sun: { x: 84, y: 104, r: 10, color: '#fff0b0', glow: '#f0a050', kind: 'sun', bands: '#c88050' },
    clouds: [
      { y: 18, count: 6, size: [70, 120], colors: ['#16181f', '#2a2e3a', '#4a4a58'], speed: 4, p: 0.05, flat: 0.55 },
      { y: 56, count: 6, size: [60, 110], colors: ['#24242e', '#44404c', '#c8905a'], speed: 6, p: 0.08, flat: 0.6 },
    ],
    ranges: [
      { kind: 'mountains', p: 0.05, top: 88, base: 112, bottom: 112, color: '#3a3e54', snow: '#a8b0c8', snowLine: 0.8, fog: 0.5, seed: 21, freq: 0.016 },
      {
        kind: 'hills', p: 0.16, top: 100, base: 118, color: '#3e5040', lit: '#8a8a50', fog: 0.35, seed: 22, freq: 0.008, accent: '#ffb860',
        landmarks: [
          { kind: 'ger', x: 150, s: 12, sink: 1 },
          { kind: 'ger', x: 166, s: 10, sink: 1 },
          { kind: 'ger', x: 182, s: 11, sink: 1 },
          { kind: 'ger', x: 400, s: 12, sink: 1 },
        ],
      },
      { kind: 'hills', p: 0.38, top: 112, base: 140, color: '#2e4232', lit: '#6a7a42', fog: 0.15, seed: 23, freq: 0.006, texture: 0.1 },
    ],
    ground: { y: 148, kind: 'grass', colors: ['#5a7040', '#40562e', '#2c3e22', '#1c2a18'], accent: '#a0a858' },
    fg: [{ kind: 'reeds', every: 36, s: [9, 13], color: '#142014', p: 1.3, y: 196 }],
    particles: [
      { kind: 'rain', count: 70, color: '#8a98b0' },
      { kind: 'birds', count: 2, color: '#141418' },
      { kind: 'leaves', count: 10, color: '#8a9a50' },
    ],
    props: [
      { kind: 'lightning', x: 230, y: 30 },
      { kind: 'smoke', x: 166, y: 104, p: 0.16 },
    ],
    rays: { x: 84, y: 104, color: '#f8c870', alpha: 0.05, count: 6, spread: 1.2 },
    grade: { color: '#30384a', alpha: 0.1, mode: 'soft-light' },
    ui: '#e8b060',
    music: { root: 57, mode: MINPENTA, tempo: 88, voice: 'reed', pad: 'drone', prog: [0, 0, 3, 4], perc: 'hand' },
  },

  'lake-city': {
    id: 'lake-city',
    name: 'Lake Texcoco at dawn',
    seed: 88,
    walkers: { range: 2, count: 6 },
    sky: ['#2a2a5e', '#4a3a78', '#7a4a88', '#b06a90', '#e0908e', '#f4b49a', '#f8d4ae'],
    skyEnd: 106,
    haze: '#e4a8a0',
    sunColor: '#ffc8a0',
    light: 1,
    sun: { x: 268, y: 98, r: 10, color: '#fff4d0', glow: '#ffb090', kind: 'sun' },
    stars: 30,
    clouds: [{ y: 36, count: 6, size: [30, 70], colors: ['#6a4a80', '#c07a96', '#ffd0b0'], speed: 1.6, p: 0.05, flat: 0.85 }],
    ranges: [
      { kind: 'volcanoes', p: 0.04, top: 46, base: 106, bottom: 106, color: '#7a6a9a', snow: '#f8f0f4', snowLine: 0.78, fog: 0.55, seed: 24, freq: 0.01 },
      { kind: 'hills', p: 0.1, top: 92, base: 106, bottom: 106, color: '#6a5a84', fog: 0.45, seed: 25, freq: 0.02 },
      {
        kind: 'flat', p: 0.24, top: 104, base: 108, bottom: 108, color: '#5a3e60', accent: '#ffb860', seed: 26,
        landmarks: [
          { kind: 'templo', x: 160, s: 40, y: 108 },
          { kind: 'mudhouses', x: 100, s: 26, y: 108 },
          { kind: 'mudhouses', x: 230, s: 30, y: 108 },
          { kind: 'mudhouses', x: 330, s: 24, y: 108 },
          { kind: 'causeway', x: 420, s: 80, y: 108 },
        ],
      },
    ],
    mists: [{ y: 104, h: 10, color: '#ffe4dc', alpha: 0.45, p: 0.2, speed: 3 }],
    water: { top: 108, color: '#5a5a9a', deep: '#363670', alpha: 0.45, glint: '#fff0d0', wave: 1 },
    ground: { y: 148, kind: 'earth', colors: ['#8a7058', '#6a5444', '#4a3a36', '#302428'], accent: '#f0a040' },
    fg: [
      { kind: 'reeds', every: 30, s: [10, 15], color: '#28243a', p: 1.3, y: 198 },
      { kind: 'chinampa', every: 200, s: [40, 60], color: '#302a40', p: 1.15, y: 194 },
    ],
    particles: [
      { kind: 'birds', count: 5, color: '#3a2a48' },
      { kind: 'petals', count: 10, color: '#f8b040' },
      { kind: 'dust', count: 14, color: '#fff0e0' },
    ],
    props: [
      { kind: 'canoe', x: 140, y: 126, p: 0.4 },
      { kind: 'canoe', x: 380, y: 136, p: 0.55, s: 1.2 },
      { kind: 'smoke', x: 154, y: 74, p: 0.24, color: 'thin' },
    ],
    rays: { x: 268, y: 98, color: '#ffc8a0', alpha: 0.06, count: 8, spread: 1.6 },
    grade: { color: '#ffb0b0', alpha: 0.06, mode: 'soft-light' },
    ui: '#f4a890',
    music: { root: 62, mode: LYDIAN, tempo: 72, voice: 'flute', pad: 'glass', prog: [0, 1, 4, 0], perc: 'hand' },
  },

  harbor: {
    id: 'harbor',
    name: 'A harbour where oceans meet',
    seed: 99,
    walkers: { range: 1, count: 7 },
    sky: ['#1e4a6a', '#3a6a82', '#6a8a8e', '#b09a86', '#e8a874', '#f8c070', '#fad890'],
    skyEnd: 104,
    haze: '#e0a880',
    sunColor: '#ffc070',
    light: 1,
    sun: { x: 150, y: 92, r: 12, color: '#fff2b0', glow: '#ffa858', kind: 'sun', bands: '#f0a060' },
    clouds: [
      { y: 30, count: 5, size: [40, 80], colors: ['#4a5a6a', '#a8807a', '#ffc890'], speed: 2.2, p: 0.05, flat: 0.8 },
      { y: 70, count: 3, size: [40, 70], colors: ['#8a6a6a', '#e0906a', '#ffe0a0'], speed: 3, p: 0.08, flat: 0.9 },
    ],
    ranges: [
      { kind: 'volcanoes', p: 0.04, top: 74, base: 104, bottom: 104, color: '#5a6a8a', fog: 0.5, seed: 27, freq: 0.012 },
      {
        kind: 'flat', p: 0.16, top: 100, base: 104, bottom: 105, color: '#4a3a4a', accent: '#ffc860', seed: 28,
        landmarks: [
          { kind: 'fortress', x: 120, s: 26, y: 104 },
          { kind: 'dome', x: 200, s: 18, y: 104 },
          { kind: 'terrace', x: 280, s: 16, y: 104 },
          { kind: 'palm', x: 40, s: 18, y: 104 },
          { kind: 'palm', x: 340, s: 16, y: 104 },
        ],
      },
    ],
    water: { top: 105, color: '#2e5a7a', deep: '#1a3a56', alpha: 0.5, glint: '#ffe8b0', wave: 1.2 },
    ground: { y: 148, kind: 'wood', colors: ['#a8784a', '#7e5636', '#5a3c28', '#3a2620'], accent: '#d8a868' },
    particles: [
      { kind: 'birds', count: 7, color: '#2a2a34' },
      { kind: 'spray', count: 10, color: '#f8f0e0' },
      { kind: 'dust', count: 12, color: '#fff0c8' },
    ],
    props: [
      { kind: 'galleon-prop', x: 330, y: 138, p: 0.45, s: 40 },
      { kind: 'boat', x: 80, y: 118, p: 0.25, s: 0.8 },
      { kind: 'boat', x: 520, y: 130, p: 0.5, s: 1 },
    ],
    rays: { x: 150, y: 92, color: '#ffc070', alpha: 0.06, count: 8, spread: 1.6 },
    grade: { color: '#ffb070', alpha: 0.06, mode: 'soft-light' },
    ui: '#f8c070',
    music: { root: 60, mode: MIXO, tempo: 84, voice: 'pluck', pad: 'warm', prog: [0, 6, 3, 4], perc: 'soft' },
  },

  'industrial-night': {
    id: 'industrial-night',
    name: 'A mill town by gaslight',
    seed: 111,
    sky: ['#1a1218', '#2a1820', '#3e2026', '#5a2a28', '#7e3a2a', '#a8542e', '#c87038'],
    skyEnd: 118,
    haze: '#8a4a32',
    sunColor: '#ffa050',
    light: 1,
    sun: { x: 64, y: 40, r: 8, color: '#e8c8a0', glow: '#8a5a48', kind: 'moon' },
    clouds: [{ y: 30, count: 7, size: [60, 120], colors: ['#140e12', '#2a1a1e', '#5a3028'], speed: 2, p: 0.04, flat: 0.7 }],
    ranges: [
      {
        kind: 'city', p: 0.08, top: 96, base: 118, bottom: 118, color: '#3a2226', fog: 0.5, seed: 29, accent: '#c86a3a',
        landmarks: [{ kind: 'chimney', x: 60, s: 30, y: 118 }, { kind: 'chimney', x: 140, s: 26, y: 118 }, { kind: 'chimney', x: 230, s: 34, y: 118 }],
      },
      {
        kind: 'flat', p: 0.22, top: 114, base: 124, bottom: 124, color: '#2a1a1e', accent: '#ffb850', seed: 30,
        landmarks: [
          { kind: 'factory', x: 80, s: 30, y: 124 },
          { kind: 'chimney', x: 120, s: 44, y: 124 },
          { kind: 'factory', x: 220, s: 34, y: 124 },
          { kind: 'chimney', x: 262, s: 50, y: 124 },
          { kind: 'factory', x: 380, s: 30, y: 124 },
          { kind: 'chimney', x: 410, s: 40, y: 124 },
        ],
      },
      {
        kind: 'flat', p: 0.5, top: 128, base: 146, bottom: 146, color: '#1e1418', accent: '#ffc060', seed: 31,
        landmarks: [
          { kind: 'terrace', x: 120, s: 26, y: 146 },
          { kind: 'terrace', x: 300, s: 24, y: 146 },
          { kind: 'terrace', x: 520, s: 28, y: 146 },
          { kind: 'terrace', x: 720, s: 24, y: 146 },
        ],
      },
    ],
    ground: { y: 148, kind: 'cobble', colors: ['#4a3e44', '#352a32', '#251c24', '#160f16'], accent: '#ffb860' },
    particles: [
      { kind: 'rain', count: 60, color: '#6a5a6a' },
      { kind: 'ash', count: 18, color: '#4a3a3a' },
    ],
    props: [
      { kind: 'smoke', x: 120, y: 80, p: 0.22 },
      { kind: 'smoke', x: 262, y: 74, p: 0.22 },
      { kind: 'smoke', x: 410, y: 84, p: 0.22 },
      { kind: 'smoke', x: 230, y: 84, p: 0.08 },
      { kind: 'lamp-glow', x: 0, y: 0 },
    ],
    grade: { color: '#ff7040', alpha: 0.07, mode: 'soft-light' },
    ui: '#f0904a',
    music: { root: 55, mode: AEOLIAN, tempo: 92, voice: 'piano', pad: 'drone', prog: [0, 5, 3, 4], perc: 'soft' },
  },

  'winter-ruins': {
    id: 'winter-ruins',
    name: 'A ruined city, winter',
    seed: 122,
    walkers: { range: 2, count: 4 },
    sky: ['#1a2234', '#26324a', '#3a465e', '#566070', '#7a7c86', '#a89a9e', '#c8b0aa'],
    skyEnd: 120,
    haze: '#8a8890',
    sunColor: '#f0d0c0',
    light: -1,
    stars: 12,
    clouds: [{ y: 40, count: 6, size: [60, 110], colors: ['#2a3040', '#4a5060', '#7a7a88'], speed: 1.5, p: 0.04, flat: 0.7 }],
    ranges: [
      {
        kind: 'city', p: 0.08, top: 92, base: 120, bottom: 120, color: '#40485a', fog: 0.55, seed: 32, accent: '#e88a4a',
      },
      {
        kind: 'flat', p: 0.24, top: 118, base: 126, bottom: 126, color: '#2e3442', accent: '#ff9a50', seed: 33,
        landmarks: [
          { kind: 'ruin', x: 60, s: 34, y: 126 },
          { kind: 'ruin', x: 120, s: 26, y: 126 },
          { kind: 'ruin', x: 200, s: 40, y: 126 },
          { kind: 'ruin', x: 300, s: 30, y: 126 },
          { kind: 'ruin', x: 380, s: 36, y: 126 },
        ],
      },
      {
        kind: 'flat', p: 0.5, top: 140, base: 146, bottom: 146, color: '#22262e', accent: '#ffa860', seed: 34,
        landmarks: [
          { kind: 'ruin', x: 100, s: 46, y: 146 },
          { kind: 'ruin', x: 400, s: 52, y: 146 },
          { kind: 'ruin', x: 700, s: 44, y: 146 },
        ],
      },
    ],
    ground: { y: 148, kind: 'snow', colors: ['#e8ecf4', '#c4cad8', '#9aa2b4', '#6a7088'], accent: '#ffffff' },
    fg: [{ kind: 'rock', every: 130, s: [16, 26], color: '#141820', p: 1.3, y: 198 }],
    particles: [
      { kind: 'snow', count: 90, color: '#f4f6fa' },
      { kind: 'birds', count: 3, color: '#1a1e26' },
    ],
    props: [
      { kind: 'searchlight', x: 90, y: 120 },
      { kind: 'searchlight', x: 250, y: 120 },
      { kind: 'smoke', x: 200, y: 92, p: 0.24 },
    ],
    grade: { color: '#a0b0d0', alpha: 0.06, mode: 'soft-light' },
    ui: '#c8d0e0',
    music: { root: 57, mode: AEOLIAN, tempo: 56, voice: 'piano', pad: 'choir', prog: [0, 5, 2, 6], perc: 'none' },
  },

  archive: {
    id: 'archive',
    name: 'The Archive of Ages',
    seed: 133,
    interior: true,
    sky: ['#0e0c1e', '#141228', '#1a1834', '#221e40', '#2a2448', '#30284c'],
    skyEnd: 148,
    haze: '#2a2448',
    sunColor: '#a8c0ff',
    light: -1,
    ranges: [
      {
        kind: 'flat', p: 0.12, top: 148, base: 148, bottom: 148, color: '#2a2448', accent: '#f0c060', seed: 35,
        landmarks: [
          { kind: 'window', x: 60, s: 80, y: 128 },
          { kind: 'window', x: 160, s: 80, y: 128 },
          { kind: 'window', x: 260, s: 80, y: 128 },
          { kind: 'window', x: 360, s: 80, y: 128 },
          { kind: 'column', x: 110, s: 120, y: 148 },
          { kind: 'column', x: 210, s: 120, y: 148 },
          { kind: 'column', x: 310, s: 120, y: 148 },
        ],
      },
      {
        kind: 'flat', p: 0.4, top: 146, base: 146, bottom: 146, color: '#3a2a36', accent: '#f0c060', seed: 36,
        landmarks: [
          { kind: 'bookshelf', x: 40, s: 70, y: 146 },
          { kind: 'bookshelf', x: 100, s: 70, y: 146 },
          { kind: 'bookshelf', x: 250, s: 70, y: 146 },
          { kind: 'bookshelf', x: 310, s: 70, y: 146 },
          { kind: 'bookshelf', x: 460, s: 70, y: 146 },
          { kind: 'bookshelf', x: 520, s: 70, y: 146 },
        ],
      },
    ],
    ground: { y: 148, kind: 'tile', colors: ['#5a4050', '#463242', '#342634', '#221a26'], accent: '#f0c060' },
    fg: [{ kind: 'column', every: 260, s: [70, 80], color: '#120e16', p: 1.35, y: 202 }],
    particles: [
      { kind: 'motes', count: 30, color: '#ffe0a0' },
      { kind: 'dust', count: 20, color: '#c8d4ff' },
    ],
    props: [
      { kind: 'candle', x: 0, y: 0 },
    ],
    rays: { x: -40, y: -40, color: '#a8c0ff', alpha: 0.05, count: 6, spread: 0.5 },
    grade: { color: '#6070c0', alpha: 0.06, mode: 'soft-light' },
    ui: '#f0c060',
    music: { root: 60, mode: DORIAN, tempo: 58, voice: 'bell', pad: 'choir', prog: [0, 5, 3, 4], perc: 'none' },
  },
};
