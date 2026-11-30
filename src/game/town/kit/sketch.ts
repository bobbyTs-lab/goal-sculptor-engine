/**
 * Sketch rendering: turns finished pixel art into sepia line-art on paper,
 * with ink outlines, hatching for shadow and dithered paper tone. Unresolved
 * parts of a reconstruction are drawn this way until evidence resolves them.
 */
import { hex, type RGB } from '../../engine/color';
import { PixBuf } from '../../engine/pixbuf';
import { h2, fn } from './paint';

const PAPER: RGB = hex('#e8d9b8');
const PAPER2: RGB = hex('#dccaa4');
const HATCH1: RGB = hex('#bfa67e');
const HATCH2: RGB = hex('#9a7f58');
const HATCH3: RGB = hex('#76603e');
const INK: RGB = hex('#4a3826');
const GHOST: RGB = hex('#cdb994');

function lum(d: Uint8ClampedArray, i: number): number {
  return (0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 255;
}

/**
 * Convert RGBA pixels to sketch. `ragged` > 0 tears the outer edge of a
 * rectangular crop (ground regions) so it reads as a drawing laid on the map.
 */
export function toSketch(src: PixBuf, opts: { seed?: number; ragged?: number; grid?: boolean; edge?: number } = {}): PixBuf {
  const { w, h, data: d } = src;
  const out = new PixBuf(w, h);
  const seed = opts.seed ?? 1;
  const L = new Float32Array(w * h);
  for (let k = 0; k < w * h; k++) L[k] = d[k * 4 + 3] ? lum(d, k * 4) : -1;
  // normalise contrast so dark night-painted art still sketches cleanly
  let lo = 1;
  let hi = 0;
  for (let k = 0; k < w * h; k++) if (L[k] >= 0) {
    lo = Math.min(lo, L[k]);
    hi = Math.max(hi, L[k]);
  }
  const span = Math.max(0.15, hi - lo);
  // smooth luminance (3x3 box) so fine texture does not turn into ink noise
  const S = new Float32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const k0 = y * w + x;
      if (L[k0] < 0) {
        S[k0] = -1;
        continue;
      }
      let sum = 0;
      let n = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const v = L[yy * w + xx];
          if (v >= 0) {
            sum += v;
            n++;
          }
        }
      S[k0] = sum / n;
    }
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? -1 : S[y * w + x]);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const l = at(x, y);
      if (l < 0) continue;
      if (opts.ragged) {
        const e = Math.min(x, y, w - 1 - x, h - 1 - y);
        if (e < opts.ragged && fn(x, y, 4, seed) * opts.ragged > e + 0.5) continue;
      }
      const n = (l - lo) / span;
      let edge = 0;
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
        const m = at(x + dx, y + dy);
        if (m >= 0) edge = Math.max(edge, Math.abs(m - at(x, y)) / span);
      }
      let c: RGB;
      const sil = (at(x + 1, y) < 0 || at(x - 1, y) < 0 || at(x, y + 1) < 0 || at(x, y - 1) < 0);
      if ((sil || edge > (opts.edge ?? 0.3)) && h2(x, y, seed) > (opts.ragged ? 0.22 : 0.06)) c = INK;
      else {
        const dark = 1 - n;
        if (dark < 0.38) c = h2(x >> 1, y >> 1, seed + 3) < 0.15 ? PAPER2 : PAPER;
        else if (dark < 0.58) c = (x + y) % 4 === 0 ? HATCH1 : PAPER;
        else if (dark < 0.78) c = (x + y) % 3 === 0 ? HATCH2 : (x - y + 99) % 6 === 0 ? HATCH1 : PAPER2;
        else c = (x + y) % 2 === 0 ? HATCH3 : (x - y + 99) % 3 === 0 ? HATCH2 : HATCH1;
      }
      out.px(x, y, c);
    }
  // pencil ghost lines: construction strokes offset from the ink
  for (let y = 1; y < h; y++)
    for (let x = 0; x < w - 1; x++) {
      const i = (y * w + x) * 4;
      if (out.data[i + 3] && out.data[i] === INK[0] && out.data[i + 1] === INK[1]) {
        const j = ((y - 1) * w + x + 1) * 4;
        if (out.data[j + 3] && out.data[j] === PAPER[0] && h2(x, y, seed + 7) < 0.5) out.px(x + 1, y - 1, GHOST);
      }
    }
  if (opts.grid) {
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        if ((x % 16 === 0 || y % 16 === 0) && (x + y) % 3 === 0) {
          const i = (y * w + x) * 4;
          if (out.data[i + 3] && out.data[i] === PAPER[0]) out.px(x, y, GHOST);
        }
      }
  }
  return out;
}

/** Copy a rectangle out of a buffer. */
export function crop(src: PixBuf, x0: number, y0: number, w: number, h: number): PixBuf {
  const out = new PixBuf(w, h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const sx = x + x0;
      const sy = y + y0;
      if (sx < 0 || sy < 0 || sx >= src.w || sy >= src.h) continue;
      const i = (sy * src.w + sx) * 4;
      const j = (y * w + x) * 4;
      out.data[j] = src.data[i];
      out.data[j + 1] = src.data[i + 1];
      out.data[j + 2] = src.data[i + 2];
      out.data[j + 3] = src.data[i + 3];
    }
  return out;
}
