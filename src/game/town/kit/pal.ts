/**
 * Time-of-day palettes: ambient light, shadow lift, colour grade, water and
 * sky colours, cast-shadow direction. Maps can override any field.
 */
import { hex, type RGB } from '../../engine/color';
import type { TimeOfDay, TownMap } from '../format';

export interface TimePal {
  /** Multiply colour applied to the whole lit scene (0–255 per channel). */
  ambient: RGB;
  /** Shadow lift colour (screen blend) and its strength. */
  lift: string;
  liftAmt: number;
  /** Soft-light grade colour and strength. */
  grade: string;
  gradeAmt: number;
  water: [string, string, string];
  void: string;
  sky: string[];
  /** Cast shadow: direction (unit-ish) and length per pixel of height, alpha. */
  shadow: { dx: number; dy: number; len: number; alpha: number };
  /** Warm light carried by the player (radius, intensity) so they stay readable. */
  carry: { r: number; i: number; color: string };
  /** Light intensity multiplier for lamps and windows. */
  lights: number;
  /** Vignette strength. */
  vignette: number;
  haze: string;
}

export const TIME: Record<TimeOfDay, TimePal> = {
  night: {
    ambient: [62, 78, 150],
    lift: '#0c1030',
    liftAmt: 0.32,
    grade: '#4060c0',
    gradeAmt: 0.16,
    water: ['#0a1430', '#16284e', '#2c4a7a'],
    void: '#06060e',
    sky: ['#05081c', '#0c1436', '#1a2550', '#2e3566'],
    shadow: { dx: 0.55, dy: 0.25, len: 0.35, alpha: 0.32 },
    carry: { r: 52, i: 0.42, color: '#ffc890' },
    lights: 1,
    vignette: 0.62,
    haze: '#1a2450',
  },
  dusk: {
    ambient: [235, 168, 140],
    lift: '#2a1028',
    liftAmt: 0.35,
    grade: '#ff9050',
    gradeAmt: 0.22,
    water: ['#2a2848', '#5a4a6a', '#c8806a'],
    void: '#140c14',
    sky: ['#2a2450', '#7a4a70', '#e07a5a', '#ffc080'],
    shadow: { dx: 1, dy: 0.18, len: 0.9, alpha: 0.38 },
    carry: { r: 40, i: 0.2, color: '#ffc890' },
    lights: 0.75,
    vignette: 0.5,
    haze: '#e0906a',
  },
  day: {
    ambient: [255, 250, 242],
    lift: '#101020',
    liftAmt: 0.1,
    grade: '#ffe0b0',
    gradeAmt: 0.1,
    water: ['#1e4a6a', '#2e6a8a', '#7ab0c8'],
    void: '#10101a',
    sky: ['#5a8ac8', '#7aa8d8', '#a8c8e8', '#d8e4f0'],
    shadow: { dx: 0.6, dy: 0.4, len: 0.45, alpha: 0.3 },
    carry: { r: 0, i: 0, color: '#ffffff' },
    lights: 0.25,
    vignette: 0.35,
    haze: '#c8d8e8',
  },
};

/** Archive interiors at night: warm-dark ambient so lamps and candles carry the room. */
export const INTERIOR_NIGHT: Partial<TimePal> = {
  ambient: [96, 84, 128],
  lift: '#140c20',
  liftAmt: 0.5,
  grade: '#a06040',
  gradeAmt: 0.14,
  carry: { r: 48, i: 0.32, color: '#ffc890' },
  vignette: 0.7,
  shadow: { dx: 0.4, dy: 0.3, len: 0.2, alpha: 0.25 },
};

export function paletteFor(m: TownMap): TimePal {
  const base: TimePal = { ...TIME[m.time], ...(m.interior && m.time === 'night' ? INTERIOR_NIGHT : {}) };
  const o = m.palette ?? {};
  if (o.ambient) base.ambient = hex(o.ambient);
  if (o.grade) base.grade = o.grade;
  if (o.gradeAmt !== undefined) base.gradeAmt = o.gradeAmt;
  if (o.lift) base.lift = o.lift;
  if (o.water) base.water = o.water;
  if (o.void) base.void = o.void;
  return base;
}
