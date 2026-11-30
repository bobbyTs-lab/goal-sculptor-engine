/**
 * Era-entry establishing sequences. The first time a player enters a
 * reconstruction, the camera glides along a path of the map's anchors with
 * eased pans, holds and a subtle push-in, under a letterbox and a place-and-date
 * caption, while the place comes to life (lamps lighting one by one, a crowd
 * moving). 8–15 seconds; skippable with Z, Enter or Escape; skipped entirely
 * under reduced motion.
 *
 * This file is data plus pure timeline maths (unit-tested). The engine plays
 * a sequence with `town.playCinematic(mapId, onDone)`. Shots name anchors, so
 * a shot whose anchor a map lacks is dropped, and a map that does not exist
 * yet (or has no entry here) simply calls onDone at once.
 */
import type { Look } from '../content/types';

export interface CinematicShot {
  /** Map anchor the camera frames. */
  anchor: string;
  /** Seconds to hold once framed. */
  hold: number;
  /** Seconds to glide here from the previous shot (the first shot starts here). */
  pan: number;
  /** Push-in at this shot (1 = none). Keep it subtle: 1–1.1. */
  zoom?: number;
  /** Framing offset in tiles (negative dy looks further north, towards the sky). */
  dx?: number;
  dy?: number;
}

export interface CinematicCrowd {
  /** Anchor the passers-by mill about. */
  anchor: string;
  /** How many. */
  n: number;
  looks: Look[];
  /** Wander radius in tiles (default 3). */
  radius?: number;
}

export interface Cinematic {
  /** Place and date, e.g. "Fustat · c. 1140" (canvas text: Latin letters, accents, the middle dot). */
  caption: string;
  shots: CinematicShot[];
  /** Lamps, windows and fires light one by one as the sequence opens (dusk and night maps only). */
  lamps?: boolean;
  /** Passers-by who exist only for the sequence. */
  crowd?: CinematicCrowd[];
}

/* ---------------------------------- looks ---------------------------------- */

const FUSTAT_LOOKS: Look[] = [
  { skin: '#c8956a', robe: '#3a5a7a', trim: '#e8d8b0', hair: '#2a1a14', hat: 'turban', prop: 'none' },
  { skin: '#a8754a', robe: '#7a3a2a', trim: '#d8b860', hair: '#1a1210', hat: 'turban', prop: 'basket' },
  { skin: '#d8a880', robe: '#2f5a4a', trim: '#c8a050', hair: '#3a2418', hat: 'veil', prop: 'none' },
  { skin: '#b07a50', robe: '#e0d4b8', trim: '#3a6a8a', hair: '#1e1410', hat: 'wrap', prop: 'none' },
];

const LONDON_LOOKS: Look[] = [
  { skin: '#e8c4a4', robe: '#2a2a34', trim: '#d8d0c0', hair: '#4a3a2a', hat: 'tophat', prop: 'none' },
  { skin: '#e4bc9c', robe: '#3a3040', trim: '#c8c0b0', hair: '#2a2420', hat: 'tophat', prop: 'staff' },
  { skin: '#f0d0b8', robe: '#5a4a5a', trim: '#e8e0d0', hair: '#6a4a30', hat: 'veil', prop: 'none' },
  { skin: '#e8c0a0', robe: '#2a3040', trim: '#d8d0c0', hair: '#3a2a20', hat: 'brimmed', prop: 'book' },
];

const AMRITSAR_LOOKS: Look[] = [
  { skin: '#a8784e', robe: '#e8e0cc', trim: '#8a6a3a', hair: '#2a2420', hat: 'turban', prop: 'none' },
  { skin: '#9a6a44', robe: '#d8c8a8', trim: '#2a3a6a', hair: '#1a1414', hat: 'cap', prop: 'none' },
  { skin: '#b08058', robe: '#a84a5a', trim: '#e8d0a0', hair: '#1a1414', hat: 'scarf', prop: 'basket' },
  { skin: '#a07048', robe: '#e8e4d8', trim: '#d88a2a', hair: '#2a2420', hat: 'turban', prop: 'none' },
];

const NAIROBI_LOOKS: Look[] = [
  { skin: '#4a2e1e', robe: '#2a4a6a', trim: '#e8e4d8', hair: '#141010', hat: 'none', prop: 'tablet' },
  { skin: '#5a3a24', robe: '#c84a2a', trim: '#f0e0c0', hair: '#141010', hat: 'scarf', prop: 'none' },
  { skin: '#4a2e1e', robe: '#e8e0c8', trim: '#2a4a3a', hair: '#141010', hat: 'cap', prop: 'none' },
  { skin: '#3e281a', robe: '#3a3a44', trim: '#c8c0b0', hair: '#141010', hat: 'none', prop: 'book' },
];

/* ------------------------------ the sequences ------------------------------ */

export const CINEMATICS: Record<string, Cinematic> = {
  archive: {
    caption: 'The Archive',
    lamps: true,
    shots: [
      { anchor: 'portal', pan: 0, hold: 1.4, zoom: 1.05 },
      { anchor: 'library', pan: 2.4, hold: 1.0, dy: -1 },
      { anchor: 'atlas', pan: 2.0, hold: 1.6, zoom: 1.07 },
      { anchor: 'minerva', pan: 1.6, hold: 1.0, zoom: 1.04 },
    ],
  },
  'age01-ardales': {
    caption: 'Cueva de Ardales · more than 45,000 years ago',
    lamps: true,
    shots: [
      { anchor: 'cave-mouth', pan: 0, hold: 1.6, zoom: 1.04 },
      { anchor: 'curtain-dome', pan: 2.6, hold: 1.4, zoom: 1.07 },
      { anchor: 'painters-alcove', pan: 2.4, hold: 1.6, zoom: 1.08 },
      { anchor: 'lantern-bench', pan: 1.8, hold: 1.0 },
    ],
  },
  'age02-gobekli-tepe': {
    caption: 'Göbekli Tepe · c. 9500–8000 BCE',
    lamps: true,
    shots: [
      { anchor: 'hill-path', pan: 0, hold: 1.5, dy: -2 },
      { anchor: 'enclosure-d', pan: 2.6, hold: 1.6, zoom: 1.07 },
      { anchor: 'quarry', pan: 2.2, hold: 1.2 },
      { anchor: 'excavator-tent', pan: 2.0, hold: 1.0, zoom: 1.04 },
    ],
  },
  'age03-deir-el-medina': {
    caption: 'Deir el-Medina · c. 1157 BCE',
    lamps: true,
    shots: [
      { anchor: 'village-gate', pan: 0, hold: 1.4, dy: -2 },
      { anchor: 'workman-house', pan: 2.2, hold: 1.2, zoom: 1.05 },
      { anchor: 'tomb-path', pan: 2.4, hold: 1.2 },
      { anchor: 'medinet-habu', pan: 2.4, hold: 1.4, zoom: 1.06 },
    ],
  },
  'age04-xianyang': {
    caption: 'Xianyang · 212 BCE',
    lamps: true,
    shots: [
      { anchor: 'wei-ferry', pan: 0, hold: 1.4, dy: -2 },
      { anchor: 'palace-terrace', pan: 2.6, hold: 1.6, zoom: 1.07 },
      { anchor: 'market', pan: 2.2, hold: 1.2 },
      { anchor: 'erudites-hall', pan: 2.0, hold: 1.0, zoom: 1.04 },
    ],
  },
  'age05-han-town': {
    caption: 'A Han county town · 81 BCE',
    lamps: true,
    shots: [
      { anchor: 'gate', pan: 0, hold: 1.4, dy: -1 },
      { anchor: 'market-tower', pan: 2.4, hold: 1.4, zoom: 1.06 },
      { anchor: 'foundry', pan: 2.2, hold: 1.2 },
      { anchor: 'yamen', pan: 2.0, hold: 1.0, zoom: 1.04 },
    ],
  },
  'age06-fustat': {
    caption: 'Fustat · c. 1140',
    lamps: true,
    crowd: [{ anchor: 'spice-market', n: 5, looks: FUSTAT_LOOKS, radius: 5 }],
    shots: [
      { anchor: 'quay', pan: 0, hold: 1.6, zoom: 1.05, dy: -2 },
      { anchor: 'wakala-yard', pan: 2.4, hold: 1.2 },
      { anchor: 'spice-market', pan: 2.4, hold: 1.4, zoom: 1.06 },
      { anchor: 'mosque', pan: 2.2, hold: 1.2, zoom: 1.04 },
    ],
  },
  'age07-cairo': {
    caption: 'Cairo · 1324',
    lamps: true,
    shots: [
      { anchor: 'citadel-view', pan: 0, hold: 1.6, dy: -2 },
      { anchor: 'river-quay', pan: 2.4, hold: 1.2, zoom: 1.05 },
      { anchor: 'bazaar', pan: 2.4, hold: 1.4 },
      { anchor: 'square', pan: 2.0, hold: 1.0, zoom: 1.04 },
    ],
  },
  'age08-huanuco': {
    caption: 'The Huánuco valley · 1562',
    lamps: true,
    shots: [
      { anchor: 'lookout', pan: 0, hold: 1.6, dy: -2 },
      { anchor: 'terraces', pan: 2.6, hold: 1.4, zoom: 1.05 },
      { anchor: 'plaza', pan: 2.4, hold: 1.4 },
      { anchor: 'qollqa', pan: 2.0, hold: 1.0, zoom: 1.04 },
    ],
  },
  'age09-silver-ship': {
    caption: 'Manila · the 1630s',
    lamps: true,
    shots: [
      { anchor: 'riverbank', pan: 0, hold: 1.5, dy: -2 },
      { anchor: 'lighter-steps', pan: 2.2, hold: 1.2, zoom: 1.05 },
      { anchor: 'silk-stall', pan: 2.4, hold: 1.4 },
      { anchor: 'customs-house', pan: 2.2, hold: 1.0, zoom: 1.04 },
    ],
  },
  'age10-compensation-ledger': {
    caption: 'London and Jamaica · 1835',
    lamps: true,
    crowd: [{ anchor: 'merchant-house', n: 4, looks: LONDON_LOOKS, radius: 6 }],
    shots: [
      // the Thames, Westminster and the gaslit street
      { anchor: 'commons-gallery', pan: 0, hold: 1.4, zoom: 1.04, dx: 6, dy: -8 },
      // east to the City, the lamps coming on along the way
      { anchor: 'merchant-house', pan: 2.6, hold: 0.8, zoom: 1.06 },
      // down across the painted Atlantic to the Atlas
      { anchor: 'atlas-table', pan: 2.4, hold: 0.8 },
      // Jamaica: the great house on its rise
      { anchor: 'estate-book', pan: 2.2, hold: 1.4, zoom: 1.05, dx: 4 },
    ],
  },
  'age11-contradictory-witnesses': {
    caption: 'Amritsar · 1919',
    lamps: true,
    crowd: [{ anchor: 'cloth-shop', n: 4, looks: AMRITSAR_LOOKS, radius: 6 }],
    shots: [
      // the gilding of the Golden Temple beyond the rooftops
      { anchor: 'temple-road', pan: 0, hold: 1.6, zoom: 1.05, dy: -5 },
      // the old city's lanes
      { anchor: 'cloth-shop', pan: 2.2, hold: 0.8 },
      // the Bagh: empty, quiet, remembered (a longer hold)
      { anchor: 'far-wall', pan: 2.4, hold: 1.8, zoom: 1.03, dy: 3 },
      // the inquiry, where it was counted
      { anchor: 'inquiry-table', pan: 2.4, hold: 1.0, zoom: 1.04 },
    ],
  },
  'age12-migrated-archive': {
    caption: 'London and Nairobi · 2011',
    crowd: [{ anchor: 'nairobi-archives', n: 4, looks: NAIROBI_LOOKS, radius: 6 }],
    shots: [
      // Hanslope Park among its fields
      { anchor: 'hanslope-gate', pan: 0, hold: 1.4, zoom: 1.04, dy: -4 },
      // the Great Hall of the Royal Courts
      { anchor: 'court-hall', pan: 2.4, hold: 1.0, zoom: 1.05 },
      // the Atlas, nearly finished
      { anchor: 'atlas-table', pan: 2.4, hold: 0.8 },
      // Nairobi
      { anchor: 'nairobi-archives', pan: 2.4, hold: 1.4, zoom: 1.05 },
    ],
  },
};

export function cinematicFor(mapId: string): Cinematic | undefined {
  return CINEMATICS[mapId];
}

/* ------------------------------ timeline maths ----------------------------- */

/** Seconds the camera takes to glide back to the player at the end. */
export const OUTRO = 1.4;
/** Seconds the letterbox takes to close in, and to open again. */
export const BARS_IN = 0.7;
export const BARS_OUT = 0.8;
/** Letterbox bar height in screen pixels (each). */
export const BAR_H = 30;
/** Seconds a lamp takes to come up once it is lit. */
export const LAMP_RAMP = 0.35;

/** Total length in seconds, including the glide back to the player. */
export function cinematicDuration(c: { shots: { pan: number; hold: number }[] }): number {
  return c.shots.reduce((s, sh) => s + Math.max(0, sh.pan) + Math.max(0, sh.hold), 0) + OUTRO;
}

/** Smooth ease in and out (sine). */
export function ease(t: number): number {
  const k = Math.max(0, Math.min(1, t));
  return 0.5 - 0.5 * Math.cos(Math.PI * k);
}

export interface CamKey {
  x: number;
  y: number;
  zoom: number;
}

/**
 * Camera pose at time t. keys[i] frames shots[i]; `end` is where gameplay
 * resumes (the player's camera). Pans ease in and out; holds creep a few
 * pixels toward the next shot and push in slightly, so the frame never
 * freezes. Returns done once the glide back has finished.
 */
export function cinematicPose(shots: { pan: number; hold: number }[], keys: CamKey[], end: CamKey, t: number): CamKey & { done: boolean; shot: number } {
  if (!shots.length || !keys.length) return { ...end, done: true, shot: -1 };
  let acc = 0;
  for (let i = 0; i < shots.length; i++) {
    const from = keys[Math.max(0, i - 1)];
    const to = keys[i];
    const pan = i === 0 ? 0 : Math.max(0, shots[i].pan);
    const lead = i === 0 ? Math.max(0, shots[0].pan) : 0;
    // the first shot may open with a slow drift into place
    if (lead > 0 && t < acc + lead) {
      const k = ease((t - acc) / lead);
      return { x: to.x + (1 - k) * 10, y: to.y + (1 - k) * 6, zoom: to.zoom - (1 - k) * 0.03, done: false, shot: 0 };
    }
    acc += lead;
    if (pan > 0 && t < acc + pan) {
      const k = ease((t - acc) / pan);
      const fx = from.x + creep(from, to).dx;
      const fy = from.y + creep(from, to).dy;
      return { x: fx + (to.x - fx) * k, y: fy + (to.y - fy) * k, zoom: from.zoom + 0.015 + (to.zoom - from.zoom - 0.015) * k, done: false, shot: i };
    }
    acc += pan;
    const hold = Math.max(0, shots[i].hold);
    if (t < acc + hold) {
      const next = keys[i + 1] ?? end;
      const k = hold > 0 ? (t - acc) / hold : 1;
      const c = creep(to, next);
      return { x: to.x + c.dx * k, y: to.y + c.dy * k, zoom: to.zoom + 0.015 * k, done: false, shot: i };
    }
    acc += hold;
  }
  const last = keys[keys.length - 1];
  const c = creep(last, end);
  const fx = last.x + c.dx;
  const fy = last.y + c.dy;
  const k = ease((t - acc) / OUTRO);
  const done = t >= acc + OUTRO;
  return { x: fx + (end.x - fx) * k, y: fy + (end.y - fy) * k, zoom: last.zoom + 0.015 + (end.zoom - last.zoom - 0.015) * k, done, shot: shots.length };
}

/** A few pixels of drift during a hold, toward the next framing. */
function creep(a: CamKey, b: CamKey): { dx: number; dy: number } {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy);
  if (d < 1) return { dx: 0, dy: 0 };
  const s = Math.min(4, d * 0.05) / d;
  return { dx: dx * s, dy: dy * s };
}

/** Letterbox closure 0–1 at time t of a sequence lasting `total` seconds. */
export function letterbox(t: number, total: number): number {
  if (t < 0 || t > total) return 0;
  return Math.min(ease(t / BARS_IN), ease((total - t) / BARS_OUT));
}

/** Caption opacity 0–1: fades in after the bars close, out before the glide back. */
export function captionAlpha(t: number, total: number): number {
  const fadeIn = ease((t - 0.6) / 0.8);
  const outEnd = Math.max(1.8, total - OUTRO - 0.1);
  const fadeOut = ease((outEnd - t) / 1.0);
  return Math.max(0, Math.min(fadeIn, fadeOut));
}

/**
 * When each lamp comes on (seconds): a sweep outward from where the sequence
 * opens, with a little seeded jitter so they light one by one.
 */
export function lampTimes(points: { x: number; y: number }[], start: { x: number; y: number }, total: number): number[] {
  if (!points.length) return [];
  const ds = points.map((p) => Math.hypot(p.x - start.x, p.y - start.y));
  const max = Math.max(1, ...ds);
  const span = Math.min(7, total * 0.55);
  return ds.map((d, i) => 0.5 + (d / max) * span + jitter(i, Math.round(points[i].x + points[i].y * 7)) * 0.6);
}

function jitter(i: number, s: number): number {
  let h = (i * 374761393 + s * 668265263) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  h ^= h >>> 16;
  return ((h >>> 0) % 1000) / 1000;
}
