/**
 * Far backdrops seen beyond the top edge of a map: sky, stars, moon and
 * silhouettes (the far bank, islands, distant pyramids, hills, skylines),
 * each a canvas scrolled with parallax and mirrored into the water below.
 */
import { hex, type RGB } from '../../engine/color';
import type { BackdropLayer, TimeOfDay } from '../format';
import { Sprite, mat, tone, h2, fn, vn } from './paint';

export interface PaintedLayer {
  layer: BackdropLayer;
  /** Colour and emissive canvases (sprite: x origin at layer.x - w/2 or 0). */
  sprite: Sprite;
  /** Sprite x of its origin in map pixels (before parallax). */
  ox: number;
  /** Baseline row inside the sprite. */
  base: number;
  /** Lights (in sprite coordinates) for reflections. */
  lamps: { x: number; y: number; color: string }[];
}

function silhouetteColour(layer: BackdropLayer): RGB {
  return hex(layer.color);
}

/** Paint one backdrop layer. mapW is the map width in pixels. */
export function paintLayer(layer: BackdropLayer, mapW: number, time: TimeOfDay, seed: number): PaintedLayer {
  const col = silhouetteColour(layer);
  const lamps: { x: number; y: number; color: string }[] = [];
  const night = time !== 'day';
  const span = Math.ceil(mapW * layer.parallax + 520);
  switch (layer.kind) {
    case 'pyramids': {
      const s = new Sprite(220, 80);
      const base = 79;
      const sc = (layer.opts?.scale as number) ?? 1;
      const pyr = [
        [60, 64 * sc],
        [130, 58 * sc],
        [185, 30 * sc],
      ];
      for (const [cx, hgt] of pyr) {
        for (let y = 0; y < hgt; y++) {
          const half = y * 1.05;
          for (let x = Math.round(cx - half); x <= Math.round(cx + half); x++) {
            const lit = x < cx ? 0.06 : -0.04;
            s.p(x, base - hgt + y, [col[0] * (1 + lit) + y * 0.05, col[1] * (1 + lit) + y * 0.05, col[2] * (1 + lit) + y * 0.08]);
          }
        }
      }
      return { layer, sprite: s, ox: (layer.x ?? mapW * 0.3) - 110, base, lamps };
    }
    case 'roda': {
      // the island of Roda: palms, low buildings, the Nilometer's pavilion
      const w = Math.ceil(span);
      const s = new Sprite(w, 60);
      const base = 59;
      const R = (n: number) => h2(n, 3, seed);
      for (let x = 0; x < w; x++) {
        const land = 3 + Math.round(fn(x, 0, 40, seed) * 4);
        for (let y = base - land; y <= base; y++) s.p(x, y, col);
      }
      // buildings
      for (let x = 10; x < w - 30; x += 22 + Math.floor(R(x) * 40)) {
        const bw = 8 + Math.floor(R(x + 1) * 14);
        const bh = 4 + Math.floor(R(x + 2) * 8);
        for (let y = base - 8 - bh; y < base - 6; y++) for (let xx = x; xx < x + bw; xx++) s.p(xx, y, [col[0] + 6, col[1] + 6, col[2] + 10]);
        if (night && R(x + 3) < 0.7) {
          const lx = x + 2 + Math.floor(R(x + 4) * (bw - 4));
          const ly = base - 8 - bh + 3 + Math.floor(R(x + 5) * 4);
          s.e(lx, ly, hex('#ffc060'), hex('#ffc060'));
          s.e(lx + 1, ly, hex('#ffb050'), hex('#ffb050'));
          lamps.push({ x: lx, y: ly, color: '#ffb050' });
        }
      }
      // palms
      for (let x = 4; x < w; x += 12 + Math.floor(R(x + 9) * 26)) {
        if (R(x + 11) < 0.25) x += 30;
        const ph = 10 + Math.floor(R(x + 7) * 9);
        for (let y = 0; y < ph; y++) s.p(x + Math.round((y / ph) * 2), base - 6 - y, col);
        const tx = x + 2;
        const ty = base - 6 - ph;
        for (let k = 0; k < 7; k++) {
          const a = (k / 7) * Math.PI * 2;
          for (let i = 0; i < 6; i++) s.p(Math.round(tx + Math.cos(a) * i), Math.round(ty + Math.sin(a) * i * 0.5 + (i * i) / 12), col);
        }
      }
      // the Nilometer: a stone pavilion with a small dome (inferred form)
      const nx = Math.round(((layer.opts?.nilometer as number) ?? 0.45) * w);
      for (let y = base - 22; y < base - 6; y++) for (let x = nx - 9; x < nx + 9; x++) s.p(x, y, [col[0] + 10, col[1] + 10, col[2] + 14]);
      for (let y = 0; y < 8; y++) {
        const half = Math.sqrt(Math.max(0, 64 - (8 - y) ** 2)) * 0.9;
        for (let x = Math.round(nx - half); x <= Math.round(nx + half); x++) s.p(x, base - 30 + y, [col[0] + 12, col[1] + 12, col[2] + 16]);
      }
      s.p(nx, base - 31, [col[0] + 20, col[1] + 20, col[2] + 20]);
      if (night) {
        s.e(nx - 4, base - 14, hex('#ffd070'), hex('#ffd070'));
        s.e(nx + 3, base - 14, hex('#ffd070'), hex('#ffd070'));
        lamps.push({ x: nx, y: base - 14, color: '#ffc060' });
      }
      return { layer, sprite: s, ox: 0, base, lamps };
    }
    case 'hills':
    case 'mountains': {
      const w = Math.ceil(span);
      const hgt = layer.kind === 'mountains' ? 70 : 34;
      const s = new Sprite(w, hgt + 2);
      for (let x = 0; x < w; x++) {
        const hh = layer.kind === 'mountains' ? Math.round(fn(x, 0, 60, seed) * hgt * 0.8 + vn(x, 0, 14, seed + 1) * hgt * 0.25) : Math.round(fn(x, 0, 50, seed) * hgt);
        for (let y = hgt + 1 - hh; y <= hgt + 1; y++) s.p(x, y, [col[0] + (y - (hgt - hh)) * 0.2, col[1] + (y - (hgt - hh)) * 0.2, col[2] + (y - (hgt - hh)) * 0.25]);
      }
      return { layer, sprite: s, ox: 0, base: hgt + 1, lamps };
    }
    case 'city':
    case 'trees':
    default: {
      const w = Math.ceil(span);
      const s = new Sprite(w, 60);
      const base = 59;
      for (let x = 0; x < w; ) {
        const bw = 6 + Math.floor(h2(x, 1, seed) * 18);
        const bh = layer.kind === 'trees' ? 0 : 8 + Math.floor(h2(x, 2, seed) * 30);
        if (layer.kind === 'trees') {
          const r = 4 + h2(x, 4, seed) * 6;
          s.disc(x + r, base - r - 2, r, col);
          for (let y = base - 3; y <= base; y++) for (let xx = x; xx < x + bw; xx++) s.p(xx, y, col);
        } else {
          for (let y = base - bh; y <= base; y++) for (let xx = x; xx < x + bw; xx++) s.p(xx, y, col);
          if (night && h2(x, 3, seed) < 0.6) {
            const lx = x + 1 + Math.floor(h2(x, 5, seed) * (bw - 2));
            const ly = base - bh + 3 + Math.floor(h2(x, 6, seed) * (bh - 5));
            s.e(lx, ly, hex('#ffc060'), hex('#ffc060'));
            lamps.push({ x: lx, y: ly, color: '#ffb050' });
          }
        }
        x += bw + Math.floor(h2(x, 7, seed) * 3);
      }
      return { layer, sprite: s, ox: 0, base, lamps };
    }
  }
}

/** A tiny tone helper so callers can tint silhouettes consistently. */
export function hazeRamp(c: string) {
  return mat(c);
}
export { tone };
