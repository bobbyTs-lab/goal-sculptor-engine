import { RGB, bayer } from './color';

/**
 * A software pixel buffer for building static layers once at load time.
 * Everything procedural (skies, mountains, buildings, sprites) is painted here
 * pixel-by-pixel, then uploaded to an offscreen canvas.
 */
export class PixBuf {
  readonly w: number;
  readonly h: number;
  readonly data: Uint8ClampedArray;

  constructor(w: number, h: number) {
    this.w = Math.max(1, Math.ceil(w));
    this.h = Math.max(1, Math.ceil(h));
    this.data = new Uint8ClampedArray(this.w * this.h * 4);
  }

  px(x: number, y: number, c: RGB, a = 255) {
    x = x | 0;
    y = y | 0;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    if (a >= 255) {
      this.data[i] = c[0];
      this.data[i + 1] = c[1];
      this.data[i + 2] = c[2];
      this.data[i + 3] = 255;
    } else {
      const t = a / 255;
      const ea = this.data[i + 3] / 255;
      const oa = t + ea * (1 - t);
      if (oa <= 0) return;
      this.data[i] = (c[0] * t + this.data[i] * ea * (1 - t)) / oa;
      this.data[i + 1] = (c[1] * t + this.data[i + 1] * ea * (1 - t)) / oa;
      this.data[i + 2] = (c[2] * t + this.data[i + 2] * ea * (1 - t)) / oa;
      this.data[i + 3] = oa * 255;
    }
  }

  get(x: number, y: number): [number, number, number, number] {
    x = x | 0;
    y = y | 0;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return [0, 0, 0, 0];
    const i = (y * this.w + x) * 4;
    return [this.data[i], this.data[i + 1], this.data[i + 2], this.data[i + 3]];
  }

  opaque(x: number, y: number): boolean {
    return this.get(x, y)[3] > 0;
  }

  clear(x: number, y: number) {
    x = x | 0;
    y = y | 0;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    this.data[(y * this.w + x) * 4 + 3] = 0;
  }

  /** Ordered-dither between two colours with coverage t∈[0,1] of colour b. */
  dpx(x: number, y: number, a: RGB, b: RGB, t: number) {
    this.px(x, y, bayer(x, y) < t ? b : a);
  }

  rect(x: number, y: number, w: number, h: number, c: RGB, a = 255) {
    const x0 = Math.max(0, Math.floor(x));
    const y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(this.w, Math.floor(x + w));
    const y1 = Math.min(this.h, Math.floor(y + h));
    for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) this.px(xx, yy, c, a);
  }

  /** Dithered rect: colour b at coverage t over colour a (pass a=null to leave holes). */
  drect(x: number, y: number, w: number, h: number, a: RGB | null, b: RGB, t: number) {
    for (let yy = Math.floor(y); yy < y + h; yy++)
      for (let xx = Math.floor(x); xx < x + w; xx++) {
        if (bayer(xx, yy) < t) this.px(xx, yy, b);
        else if (a) this.px(xx, yy, a);
      }
  }

  hline(x0: number, x1: number, y: number, c: RGB, a = 255) {
    for (let x = Math.floor(Math.min(x0, x1)); x <= Math.max(x0, x1); x++) this.px(x, y, c, a);
  }

  vline(x: number, y0: number, y1: number, c: RGB, a = 255) {
    for (let y = Math.floor(Math.min(y0, y1)); y <= Math.max(y0, y1); y++) this.px(x, y, c, a);
  }

  line(x0: number, y0: number, x1: number, y1: number, c: RGB) {
    x0 |= 0;
    y0 |= 0;
    x1 |= 0;
    y1 |= 0;
    const dx = Math.abs(x1 - x0);
    const dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      this.px(x0, y0, c);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  }

  disc(cx: number, cy: number, r: number, c: RGB, a = 255) {
    for (let y = Math.floor(cy - r); y <= cy + r; y++)
      for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        const dx = x + 0.5 - cx;
        const dy = y + 0.5 - cy;
        if (dx * dx + dy * dy <= r * r) this.px(x, y, c, a);
      }
  }

  /** Disc whose edge dithers out over `soft` pixels — for glows. */
  glow(cx: number, cy: number, r: number, soft: number, c: RGB) {
    for (let y = Math.floor(cy - r - soft); y <= cy + r + soft; y++)
      for (let x = Math.floor(cx - r - soft); x <= cx + r + soft; x++) {
        const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
        if (d <= r) this.px(x, y, c);
        else if (d <= r + soft) {
          const t = 1 - (d - r) / soft;
          if (bayer(x, y) < t * t) this.px(x, y, c);
        }
      }
  }

  /** Scanline polygon fill. */
  poly(pts: [number, number][], c: RGB) {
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
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.px(x, y, c);
    }
  }

  /**
   * HDMA-style vertical gradient: discrete colour bands with a short ordered-
   * dither seam between neighbours (dither only at transitions).
   */
  bands(x: number, y: number, w: number, h: number, colors: RGB[], seam = 0.35) {
    const n = colors.length - 1;
    for (let yy = 0; yy < h; yy++) {
      const f = (yy / Math.max(1, h - 1)) * n;
      const i = Math.min(n - 1, Math.floor(f));
      const frac = f - i;
      const t = Math.max(0, Math.min(1, (frac - (1 - seam)) / seam));
      for (let xx = 0; xx < w; xx++) {
        const X = x + xx;
        const Y = y + yy;
        this.px(X, Y, bayer(X, Y) < t ? colors[i + 1] : colors[i]);
      }
    }
  }

  /** Draw another buffer on top (opaque pixels only). */
  blit(src: PixBuf, dx: number, dy: number, flip = false) {
    for (let y = 0; y < src.h; y++)
      for (let x = 0; x < src.w; x++) {
        const i = (y * src.w + x) * 4;
        const a = src.data[i + 3];
        if (!a) continue;
        this.px(dx + (flip ? src.w - 1 - x : x), dy + y, [src.data[i], src.data[i + 1], src.data[i + 2]], a);
      }
  }

  /** 1-px outline around opaque pixels, drawn into transparent neighbours. */
  outline(c: RGB) {
    const mark: number[] = [];
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        if (this.opaque(x, y)) continue;
        if (this.opaque(x - 1, y) || this.opaque(x + 1, y) || this.opaque(x, y - 1) || this.opaque(x, y + 1)) mark.push(x, y);
      }
    for (let i = 0; i < mark.length; i += 2) this.px(mark[i], mark[i + 1], c);
  }

  toCanvas(): HTMLCanvasElement {
    const cv = document.createElement('canvas');
    cv.width = this.w;
    cv.height = this.h;
    const ctx = cv.getContext('2d')!;
    const img = ctx.createImageData(this.w, this.h);
    img.data.set(this.data);
    ctx.putImageData(img, 0, 0);
    return cv;
  }
}
