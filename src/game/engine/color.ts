/**
 * Colour utilities tuned for an SNES look:
 *  - every colour is snapped to 15-bit BGR555 (32 levels per channel),
 *  - ramps are hue-shifted: shadows drift toward blue/violet, highlights
 *    toward warm yellow, saturation peaks in the midtones.
 */
export type RGB = [number, number, number];

const LEVEL = 255 / 31;

export function q5(c: number): number {
  return Math.round(Math.round(Math.max(0, Math.min(255, c)) / LEVEL) * LEVEL);
}

export function snes(c: RGB): RGB {
  return [q5(c[0]), q5(c[1]), q5(c[2])];
}

export function hex(h: string): RGB {
  const s = h.replace('#', '');
  const n = parseInt(s.length === 3 ? s.split('').map((c) => c + c).join('') : s, 16);
  return snes([(n >> 16) & 255, (n >> 8) & 255, n & 255]);
}

export function css(c: RGB, a = 1): string {
  return a >= 1 ? `rgb(${c[0]},${c[1]},${c[2]})` : `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}

export function mix(a: RGB, b: RGB, t: number): RGB {
  return snes([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
}

/** Unquantised mix for intermediate maths. */
export function mixRaw(a: RGB, b: RGB, t: number): RGB {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

export function toHsl([r, g, b]: RGB): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}

export function fromHsl(h: number, s: number, l: number): RGB {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(1, s));
  l = Math.max(0, Math.min(1, l));
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return snes([(r + m) * 255, (g + m) * 255, (b + m) * 255]);
}

/** Rotate hue toward a target angle by at most `deg`. */
function hueToward(h: number, target: number, deg: number): number {
  const d = ((target - h + 540) % 360) - 180;
  if (Math.abs(d) < deg) return target;
  return h + Math.sign(d) * deg;
}

/**
 * Hue-shifted shade. amount < 0 darkens (toward blue-violet ~250°),
 * amount > 0 lightens (toward warm yellow ~55°). |amount| ≈ steps.
 */
export function shade(c: RGB, amount: number, hueStep = 12): RGB {
  const [h, s, l] = toHsl(c);
  if (amount === 0) return c;
  const steps = Math.abs(amount);
  if (amount < 0) {
    return fromHsl(hueToward(h, 250, hueStep * steps), Math.min(1, s * (1 + 0.06 * steps)), l * Math.pow(0.78, steps));
  }
  return fromHsl(hueToward(h, 55, hueStep * steps), s * Math.pow(0.9, steps), l + (1 - l) * (1 - Math.pow(0.75, steps)));
}

/** A 5-step material ramp centred on `mid`: [darkest, dark, mid, light, lightest]. */
export function ramp(mid: RGB, hueStep = 12): RGB[] {
  return [shade(mid, -2, hueStep), shade(mid, -1, hueStep), mid, shade(mid, 1, hueStep), shade(mid, 2, hueStep)];
}

export const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map((r) => r.map((v) => (v + 0.5) / 16));

export function bayer(x: number, y: number): number {
  return BAYER4[y & 3][x & 3];
}
