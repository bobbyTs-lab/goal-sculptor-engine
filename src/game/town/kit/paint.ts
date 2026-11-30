/**
 * Low-level painting for the town kit: hue-shifted material ramps, ordered
 * dithering, cheap hash noise, and a Sprite that carries a colour buffer, an
 * emissive buffer (lit windows, flames: these bloom and ignore the night) and
 * the lights it casts.
 */
import { PixBuf } from '../../engine/pixbuf';
import { type RGB, hex, ramp, bayer } from '../../engine/color';

/** A 5-step material ramp: [darkest, dark, mid, light, lightest]. */
export type Mat = RGB[];

const matCache = new Map<string, Mat>();
export function mat(h: string, hueStep = 12): Mat {
  const k = h + hueStep;
  let m = matCache.get(k);
  if (!m) {
    m = ramp(hex(h), hueStep);
    matCache.set(k, m);
  }
  return m;
}

/** Ordered-dithered pick from a ramp; v runs 0 (darkest) … 4 (lightest). */
export function tone(m: Mat, v: number, x: number, y: number): RGB {
  const n = m.length - 1;
  if (v <= 0) return m[0];
  if (v >= n) return m[n];
  const i = Math.floor(v);
  return bayer(x, y) < v - i ? m[i + 1] : m[i];
}

/** Integer hash → [0, 1). */
export function h2(x: number, y: number, s = 0): number {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** Smooth value noise at scale `sc` pixels. */
export function vn(x: number, y: number, sc: number, s = 0): number {
  const fx = x / sc;
  const fy = y / sc;
  const xi = Math.floor(fx);
  const yi = Math.floor(fy);
  const u = fx - xi;
  const v = fy - yi;
  const uu = u * u * (3 - 2 * u);
  const vv = v * v * (3 - 2 * v);
  const a = h2(xi, yi, s);
  const b = h2(xi + 1, yi, s);
  const c = h2(xi, yi + 1, s);
  const d = h2(xi + 1, yi + 1, s);
  return a + (b - a) * uu + (c - a) * vv + (a - b - c + d) * uu * vv;
}

/** Two-octave noise. */
export function fn(x: number, y: number, sc: number, s = 0): number {
  return vn(x, y, sc, s) * 0.65 + vn(x, y, sc / 2.3, s + 17) * 0.35;
}

export interface AutoLight {
  /** Relative to the sprite's ground anchor (x: px from footprint left; y: px from base line, negative = north). */
  x: number;
  y: number;
  /** Height above ground (px). */
  z: number;
  r: number;
  color: string;
  i: number;
  flicker: number;
}

/**
 * A painted object. (0,0) is the sprite's top-left. `ax, ay` is the pixel in
 * the sprite that sits on the object's ground anchor (footprint left edge /
 * base line for buildings; ground point for props).
 */
export class Sprite {
  readonly w: number;
  readonly h: number;
  readonly col: PixBuf;
  emi: PixBuf | null = null;
  lights: AutoLight[] = [];
  /** Smoke emitters (x from footprint left, z height above ground). */
  smoke: { x: number; z: number }[] = [];
  ax = 0;
  ay = 0;
  constructor(w: number, h: number) {
    this.w = Math.max(1, Math.ceil(w));
    this.h = Math.max(1, Math.ceil(h));
    this.col = new PixBuf(this.w, this.h);
  }
  p(x: number, y: number, c: RGB) {
    this.col.px(x, y, c);
  }
  pa(x: number, y: number, c: RGB, a: number) {
    this.col.px(x, y, c, a);
  }
  /** Emissive pixel: bright in the emissive buffer, darker base colour beneath. */
  e(x: number, y: number, c: RGB, base?: RGB) {
    if (!this.emi) this.emi = new PixBuf(this.w, this.h);
    this.emi.px(x, y, c);
    this.col.px(x, y, base ?? c);
  }
  /** Remove emission at a pixel (something opaque in front of a window). */
  noE(x: number, y: number) {
    this.emi?.clear(x, y);
  }
  rect(x: number, y: number, w: number, h: number, c: RGB) {
    this.col.rect(x, y, w, h, c);
  }
  has(x: number, y: number): boolean {
    return this.col.opaque(x, y);
  }
  clear(x: number, y: number) {
    this.col.clear(x, y);
    this.emi?.clear(x, y);
  }
  light(l: Partial<AutoLight> & { x: number; y: number }) {
    this.lights.push({ z: 0, r: 40, color: '#ffb060', i: 0.6, flicker: 0, ...l });
  }
  /** Mean of a function over a rect, in tones: fill a rect with a material. */
  fill(x0: number, y0: number, w: number, h: number, m: Mat, f: (x: number, y: number) => number) {
    for (let y = Math.max(0, Math.floor(y0)); y < Math.min(this.h, Math.floor(y0 + h)); y++)
      for (let x = Math.max(0, Math.floor(x0)); x < Math.min(this.w, Math.floor(x0 + w)); x++) this.p(x, y, tone(m, f(x, y), x, y));
  }
  /** Darken (amt<0) or lighten existing opaque pixels by blending toward a colour. */
  tint(x0: number, y0: number, w: number, h: number, c: RGB, a: number | ((x: number, y: number) => number)) {
    for (let y = Math.max(0, Math.floor(y0)); y < Math.min(this.h, Math.floor(y0 + h)); y++)
      for (let x = Math.max(0, Math.floor(x0)); x < Math.min(this.w, Math.floor(x0 + w)); x++) {
        if (!this.has(x, y)) continue;
        const aa = typeof a === 'number' ? a : a(x, y);
        if (aa <= 0) continue;
        const i = (y * this.w + x) * 4;
        const d = this.col.data;
        d[i] = d[i] + (c[0] - d[i]) * aa;
        d[i + 1] = d[i + 1] + (c[1] - d[i + 1]) * aa;
        d[i + 2] = d[i + 2] + (c[2] - d[i + 2]) * aa;
      }
  }
  /** Ordered-dither shade: where bayer < amt, replace with darker colour. */
  dshade(x0: number, y0: number, w: number, h: number, c: RGB, amt: number | ((x: number, y: number) => number)) {
    for (let y = Math.max(0, Math.floor(y0)); y < Math.min(this.h, Math.floor(y0 + h)); y++)
      for (let x = Math.max(0, Math.floor(x0)); x < Math.min(this.w, Math.floor(x0 + w)); x++) {
        if (!this.has(x, y)) continue;
        const a = typeof amt === 'number' ? amt : amt(x, y);
        if (bayer(x, y) < a) {
          this.p(x, y, c);
          this.noE(x, y);
        }
      }
  }
  poly(pts: [number, number][], c: RGB | ((x: number, y: number) => RGB)) {
    let minY = Infinity;
    let maxY = -Infinity;
    for (const [, y] of pts) {
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
    for (let y = Math.floor(minY); y <= maxY; y++) {
      const xs: number[] = [];
      const yc = y + 0.5;
      for (let i = 0; i < pts.length; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[(i + 1) % pts.length];
        if ((y0 <= yc && y1 > yc) || (y1 <= yc && y0 > yc)) xs.push(x0 + ((yc - y0) / (y1 - y0)) * (x1 - x0));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2)
        for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.p(x, y, typeof c === 'function' ? c(x, y) : c);
    }
  }
  disc(cx: number, cy: number, r: number, c: RGB | ((x: number, y: number) => RGB)) {
    for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++)
      for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
        const dx = x + 0.5 - cx;
        const dy = y + 0.5 - cy;
        if (dx * dx + dy * dy <= r * r) this.p(x, y, typeof c === 'function' ? c(x, y) : c);
      }
  }
  ellipse(cx: number, cy: number, rx: number, ry: number, c: RGB | ((x: number, y: number) => RGB)) {
    for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++)
      for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
        const dx = (x + 0.5 - cx) / rx;
        const dy = (y + 0.5 - cy) / ry;
        if (dx * dx + dy * dy <= 1) this.p(x, y, typeof c === 'function' ? c(x, y) : c);
      }
  }
  line(x0: number, y0: number, x1: number, y1: number, c: RGB) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) this.p(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
  }
  hl(x0: number, x1: number, y: number, c: RGB) {
    for (let x = Math.round(x0); x <= Math.round(x1); x++) this.p(x, y, c);
  }
  vl(x: number, y0: number, y1: number, c: RGB) {
    for (let y = Math.round(y0); y <= Math.round(y1); y++) this.p(x, y, c);
  }
  /** Selective outline: transparent pixels next to opaque ones take a deep shade of their neighbour. */
  outline(ink: RGB = [22, 16, 30], amt = 0.6, sides: 'all' | 'lower' = 'all') {
    const marks: [number, number, RGB][] = [];
    const d = this.col.data;
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        if (this.has(x, y)) continue;
        const nb: [number, number][] = sides === 'all' ? [[0, 1], [0, -1], [1, 0], [-1, 0]] : [[0, -1], [1, 0], [-1, 0]];
        for (const [dx, dy] of nb) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= this.w || yy >= this.h || !this.has(xx, yy)) continue;
          const i = (yy * this.w + xx) * 4;
          marks.push([x, y, [d[i] * (1 - amt) + ink[0] * amt, d[i + 1] * (1 - amt) + ink[1] * amt, d[i + 2] * (1 - amt) + ink[2] * amt]]);
          break;
        }
      }
    for (const [x, y, c] of marks) this.p(x, y, c);
  }
  /** Copy another sprite in at (dx, dy). */
  blit(src: Sprite, dx: number, dy: number, flip = false) {
    this.col.blit(src.col, dx, dy, flip);
    if (src.emi) {
      if (!this.emi) this.emi = new PixBuf(this.w, this.h);
      this.emi.blit(src.emi, dx, dy, flip);
    }
    for (const l of src.lights) this.lights.push({ ...l, x: l.x + dx - src.ax + this.ax, y: l.y });
  }
}

/* ------------------------------- wall textures ------------------------------ */

export type Tex = (x: number, y: number) => number;

/** Sun-dried mudbrick: irregular courses, eroded bricks, mortar. */
export function texMudbrick(seed: number, course = 4, len = 9): Tex {
  return (x, y) => {
    const row = Math.floor(y / course);
    const off = (row % 2) * Math.floor(len / 2) + Math.floor(h2(row, 0, seed) * 3);
    const bx = Math.floor((x + off) / len);
    const inRow = y % course;
    const inBrick = (x + off) % len;
    if (inRow === course - 1) return 1.1 + h2(x, y, seed) * 0.4;
    if (inBrick === len - 1) return 1.3;
    const v = h2(bx, row, seed + 3);
    let t = 2 + (v - 0.5) * 1.1 + (inRow === 0 ? 0.45 : 0) - (inBrick === len - 2 ? 0.3 : 0);
    if (v > 0.92) t -= 0.9; // eroded
    return t + (h2(x, y, seed + 9) - 0.5) * 0.35;
  };
}

/** Fired brick in courses (header/stretcher), crisper than mudbrick. */
export function texBrick(seed: number, course = 4, len = 8): Tex {
  return (x, y) => {
    const row = Math.floor(y / course);
    const l = row % 2 ? len : Math.floor(len / 2);
    const off = row % 2 ? 0 : 2;
    const bx = Math.floor((x + off) / l);
    if (y % course === course - 1) return 1.4;
    if ((x + off) % l === l - 1) return 1.5;
    const v = h2(bx, row, seed);
    return 2.1 + (v - 0.5) * 1.2 + (y % course === 0 ? 0.4 : 0) + (v > 0.95 ? -0.8 : 0);
  };
}

/** Dressed ashlar blocks. */
export function texAshlar(seed: number, bh = 6, bw = 13): Tex {
  return (x, y) => {
    const row = Math.floor(y / bh);
    const off = (row % 2) * Math.floor(bw / 2);
    const bx = Math.floor((x + off) / bw);
    const iy = y % bh;
    const ix = (x + off) % bw;
    if (iy === bh - 1 || ix === bw - 1) return 1.2;
    const v = h2(bx, row, seed);
    return 2.3 + (v - 0.5) * 0.7 + (iy === 0 ? 0.55 : 0) + (ix === 0 ? 0.3 : 0) - (iy === bh - 2 ? 0.35 : 0) + (h2(x, y, seed + 5) - 0.5) * 0.25;
  };
}

/** Voronoi-ish stones. fine=true for pillowed Inca polygonal masonry. */
export function texStones(seed: number, cell = 9, fine = false): Tex {
  return (x, y) => {
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    let d1 = 1e9;
    let d2 = 1e9;
    let id = 0;
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const gx = cx + i;
        const gy = cy + j;
        const px = (gx + 0.15 + h2(gx, gy, seed) * 0.7) * cell;
        const py = (gy + 0.15 + h2(gx, gy, seed + 1) * 0.7) * cell * 0.85;
        const dd = (x - px) ** 2 + ((y - py) * 1.15) ** 2;
        if (dd < d1) {
          d2 = d1;
          d1 = dd;
          id = gx * 131 + gy;
        } else if (dd < d2) d2 = dd;
      }
    const edge = Math.sqrt(d2) - Math.sqrt(d1);
    if (edge < (fine ? 0.9 : 1.3)) return fine ? 0.9 : 0.8;
    const base = 2.2 + (h2(id, 7, seed) - 0.5) * (fine ? 0.5 : 1.1);
    const pillow = fine ? Math.min(1, edge / 4) * 0.9 - 0.45 : Math.min(1, edge / 3) * 0.5 - 0.2;
    return base + pillow + (h2(x, y, seed + 2) - 0.5) * 0.3;
  };
}

/** Smooth plaster with mottling. */
export function texPlaster(seed: number): Tex {
  return (x, y) => 2.35 + (fn(x, y, 14, seed) - 0.5) * 0.9 + (h2(x, y, seed) - 0.5) * 0.22;
}

/** Banco: smooth mud with vertical rain runnels. */
export function texBanco(seed: number): Tex {
  return (x, y) => 2.3 + (vn(x * 3, y * 0.25, 10, seed) - 0.5) * 0.9 + (fn(x, y, 12, seed + 4) - 0.5) * 0.5 + (h2(x, y, seed) - 0.5) * 0.18;
}

/** Vertical timber planks. */
export function texPlanks(seed: number, pw = 4): Tex {
  return (x, y) => {
    const k = Math.floor(x / pw);
    if (x % pw === pw - 1) return 0.9;
    const grain = vn(x * 4, y * 0.3, 6, seed + k) - 0.5;
    return 2.1 + (h2(k, 0, seed) - 0.5) * 0.7 + grain * 0.6 + (x % pw === 0 ? 0.35 : 0);
  };
}

/** Board-marked concrete panels. */
export function texConcrete(seed: number, pw = 24, ph = 12): Tex {
  return (x, y) => {
    if (x % pw === 0 || y % ph === 0) return 1.6;
    const board = y % 3 === 0 ? -0.2 : 0;
    const stain = fn(x, y * 0.4, 16, seed) > 0.68 ? -0.5 : 0;
    return 2.5 + board + stain + (h2(x, y, seed) - 0.5) * 0.3 + (h2(Math.floor(x / pw), Math.floor(y / ph), seed) - 0.5) * 0.4;
  };
}

/** Rough daub with straw flecks. */
export function texDaub(seed: number): Tex {
  return (x, y) => 2.1 + (fn(x, y, 7, seed) - 0.5) * 1.2 + (h2(x, y, seed) > 0.93 ? 0.9 : 0);
}

/** Natural rock with strata and cracks. */
export function texRock(seed: number): Tex {
  return (x, y) => {
    const strata = Math.sin((y + fn(x, y, 20, seed) * 10) * 0.55) * 0.4;
    const crack = vn(x, y, 6, seed + 3) > 0.82 ? -0.9 : 0;
    return 2.2 + strata + (fn(x, y, 9, seed + 1) - 0.5) * 1.1 + crack;
  };
}

/** Wainscot / panelled wood. */
export function texPanel(seed: number, pw = 14, ph = 18): Tex {
  return (x, y) => {
    const ix = x % pw;
    const iy = y % ph;
    if (ix === 0 || iy === 0) return 3;
    if (ix === pw - 1 || iy === ph - 1) return 0.9;
    if (ix === 2 || iy === 2) return 1.3;
    if (ix === pw - 3 || iy === ph - 3) return 2.8;
    return 2 + (vn(x * 3, y * 0.4, 5, seed) - 0.5) * 0.5;
  };
}
