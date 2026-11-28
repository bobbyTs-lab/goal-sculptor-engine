import type { SceneDef } from '../world/scenes';
import { RGB, hex, mixRaw, q5 } from './color';

/**
 * Scene lighting for sprites. Characters are painted in neutral daylight
 * colours; drawn unchanged into a moonlit desert or a winter dusk, they look
 * pasted on. Each scene therefore gets an ambient multiplier (from its sky
 * near the horizon and its haze) and a rim light (its light colour) on the
 * side the light comes from, the way SNES games re-palette characters per
 * area.
 */
export interface SceneLight {
  key: string;
  /** Per-channel multiplier, 0–1. */
  mul: [number, number, number];
  rim: RGB;
  /** Which side the light comes from: -1 left, 1 right. */
  side: -1 | 1;
  /** How strongly the lit edge takes the rim colour, 0–1. */
  rimAmt: number;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const lum = (c: RGB) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;

export function sceneLight(def: SceneDef): SceneLight {
  const sky = def.sky.map(hex);
  const horizon = sky[Math.min(sky.length - 1, Math.floor(sky.length * 0.6))];
  const base = mixRaw(horizon, hex(def.haze), 0.5);
  const L = lum(base);
  // Darker scenes tint harder and dim more; bright days barely change.
  const t = clamp(0.75 - L * 0.75, 0.1, 0.55);
  const top = Math.max(base[0], base[1], base[2], 1);
  const b = clamp(0.62 + 0.45 * L, 0.74, 1);
  const mul = base.map((v) => (1 + (v / top - 1) * t) * b) as [number, number, number];
  const rim = mixRaw(hex(def.sunColor), [255, 255, 255], 0.15);
  const rimAmt = clamp(0.2 + (1 - L) * 0.4, 0.22, 0.55);
  return { key: def.id, mul, rim, side: def.light, rimAmt };
}

/**
 * Light a sprite for a scene. `side` overrides the light side, for sprites
 * that will be drawn mirrored.
 */
export function lightSprite(src: HTMLCanvasElement, L: SceneLight, side: -1 | 1 = L.side): HTMLCanvasElement {
  const w = src.width;
  const h = src.height;
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d')!;
  ctx.drawImage(src, 0, 0);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const a = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : d[(y * w + x) * 4 + 3]);
  const res = new Uint8ClampedArray(d);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const k = (y * w + x) * 4;
      if (!d[k + 3]) continue;
      let r = d[k] * L.mul[0];
      let g = d[k + 1] * L.mul[1];
      let bl = d[k + 2] * L.mul[2];
      // Rim: the outline pixel on the lit side warms a little; the pixel
      // just inside it takes the full rim, so the silhouette still reads.
      const outer = !a(x + side, y);
      const inner = !outer && !a(x + 2 * side, y);
      const topEdge = !a(x, y - 1);
      const amt = outer ? L.rimAmt * 0.35 : inner ? L.rimAmt : topEdge ? L.rimAmt * 0.3 : 0;
      if (amt) {
        // additive-ish: lift toward the rim colour, never darken
        r = r + (Math.max(r, L.rim[0]) - r) * amt;
        g = g + (Math.max(g, L.rim[1]) - g) * amt;
        bl = bl + (Math.max(bl, L.rim[2]) - bl) * amt;
      }
      res[k] = q5(r);
      res[k + 1] = q5(g);
      res[k + 2] = q5(bl);
    }
  img.data.set(res);
  ctx.putImageData(img, 0, 0);
  return out;
}
