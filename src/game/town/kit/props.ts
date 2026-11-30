/**
 * Prop painters. Each returns one or more frames (vegetation sway, flames,
 * the portal's swirl, the globe, the owl). Sprite anchor: (ax, ay) is the
 * centre of the footprint's south edge.
 */
import { hex, type RGB } from '../../engine/color';
import { rng, type Rng } from '../../engine/rng';
import type { PropDef, StyleId, TimeOfDay } from '../format';
import { T } from '../format';
import { Sprite, mat, tone, h2, vn, fn, type Mat } from './paint';
import { WARM } from './facade';
import { propMeta } from './meta';
import { styleOf } from './styles';
import { EXT_PROPS } from './registry';

export interface PropArt {
  frames: Sprite[];
  fps: number;
}

interface PC {
  p: PropDef;
  R: Rng;
  seed: number;
  night: boolean;
  time: TimeOfDay;
  kit: StyleId;
  fw: number;
  fd: number;
}

const FL = ['#ff7a2a', '#ffb040', '#ffe080', '#fff8d0'].map(hex);

function spr(w: number, h: number, ax?: number): Sprite {
  const s = new Sprite(w, h);
  s.ax = ax ?? Math.floor(w / 2);
  s.ay = h;
  return s;
}

/** A small flame (emissive), frame-varied. */
function flame(s: Sprite, x: number, y: number, f: number, size = 1) {
  const h = 3 + size + (f % 2);
  for (let i = 0; i < h; i++) {
    const w = Math.max(1, Math.round((size + 1) * (1 - i / h) + (i === 0 ? 0 : 0)));
    const sway = i > 1 ? ((f + i) % 3) - 1 : 0;
    for (let dx = -Math.floor(w / 2); dx <= Math.floor((w - 1) / 2); dx++) {
      const c = FL[Math.min(3, Math.max(0, 3 - Math.floor((i / h) * 3) - (Math.abs(dx) > 0 ? 1 : 0)))];
      s.e(x + dx + (i > h / 2 ? sway : 0), y - i, c);
    }
  }
}

function frames(n: number, make: (f: number) => Sprite): Sprite[] {
  return Array.from({ length: n }, (_, f) => make(f));
}

/* ------------------------------- vegetation -------------------------------- */

function palm(c: PC): PropArt {
  const H = 58 + Math.floor(c.R.next() * 14);
  const lean = (c.R.next() - 0.5) * 10;
  const trunkM = mat('#7a5e44');
  const leafM = mat(c.time === 'night' ? '#3e6a3a' : '#4e7a36');
  const dateM = mat('#c8742a');
  const fronds = 8 + Math.floor(c.R.next() * 3);
  const ang0 = c.R.next() * 6.28;
  return {
    fps: 2,
    frames: frames(4, (f) => {
      const s = spr(56, H + 14);
      const bx = 28;
      const sway = [0, 1, 0, -1][f];
      // trunk: tapered, curved, ringed
      for (let y = 0; y < H; y++) {
        const t = y / H;
        const x = bx + lean * t * t + sway * t * t;
        const w = 4 - t * 1.4;
        for (let dx = -w / 2; dx < w / 2; dx++) {
          const xx = Math.round(x + dx);
          const yy = s.h - 1 - y;
          const ring = y % 4 === 0 ? -0.7 : y % 4 === 1 ? 0.4 : 0;
          s.p(xx, yy, tone(trunkM, 2 + (dx < -w / 4 ? 0.9 : dx > w / 4 ? -0.7 : 0) + ring, xx, yy));
        }
      }
      const cx = Math.round(bx + lean + sway);
      const cy = s.h - 1 - H;
      // dates
      for (let i = 0; i < 6; i++) s.p(cx - 3 + i, cy + 3 + (i % 2), tone(dateM, 2 + (i % 3) * 0.5, 0, 0));
      // fronds: arcs drooping outward
      for (let k = 0; k < fronds; k++) {
        const a = ang0 + (k / fronds) * Math.PI * 2;
        const len = 15 + h2(k, 1, c.seed) * 8;
        const dirx = Math.cos(a);
        const diry = Math.sin(a) * 0.5 - 0.35;
        for (let i = 0; i < len; i++) {
          const t = i / len;
          const fx = cx + dirx * i + sway * t * 1.5;
          const fy = cy + diry * i + t * t * 9;
          const back = Math.sin(a) < -0.2;
          const v = (back ? 1.3 : 2.4) + (dirx < 0 ? 0.6 : -0.3) - t * 0.4;
          s.p(Math.round(fx), Math.round(fy), tone(leafM, v + 0.4, 0, 0));
          // leaflets
          if (i > 2 && i % 2 === 0) {
            s.p(Math.round(fx + diry * 2), Math.round(fy + 1 + t), tone(leafM, v - 0.2, fx, fy));
            s.p(Math.round(fx - diry * 2), Math.round(fy + 1.5 + t), tone(leafM, v - 0.5, fx, fy));
            if (t > 0.5) s.p(Math.round(fx), Math.round(fy + 2 + t * 2), tone(leafM, v - 0.8, fx, fy));
          }
        }
      }
      s.outline(hex('#1a1e1a'), 0.45);
      return s;
    }),
  };
}

function tree(c: PC, kind: 'tree' | 'cypress' | 'pine' | 'shrub' | 'baobab' | 'olive'): PropArt {
  const leafHex = kind === 'cypress' ? '#2e4a30' : kind === 'pine' ? '#2e5038' : kind === 'baobab' ? '#5a6a30' : kind === 'shrub' ? '#4a6a34' : '#4a7034';
  const leaf = mat(leafHex);
  const bark = mat(kind === 'baobab' ? '#8a7a68' : '#5a4232');
  const W = kind === 'cypress' ? 18 : kind === 'shrub' ? 18 : kind === 'baobab' ? 44 : 40;
  const H = kind === 'cypress' ? 56 : kind === 'pine' ? 54 : kind === 'shrub' ? 16 : kind === 'baobab' ? 52 : 50;
  return {
    fps: kind === 'baobab' ? 0 : 1.5,
    frames: frames(kind === 'baobab' ? 1 : 3, (f) => {
      const s = spr(W, H);
      const cx = W / 2;
      const sway = [0, 1, 0][f];
      if (kind !== 'shrub') {
        const tw = kind === 'baobab' ? 12 : 3;
        const th = kind === 'cypress' ? 6 : kind === 'baobab' ? 26 : 16;
        s.fill(cx - tw / 2, H - th, tw, th, bark, (x) => 2 + (x < cx - tw / 4 ? 0.8 : x > cx + tw / 4 ? -0.7 : 0));
      }
      const blobs: [number, number, number][] = [];
      if (kind === 'cypress') for (let y = 6; y < H - 5; y += 3) blobs.push([cx + sway * (1 - y / H), y, 4.5 * Math.sin(((y - 2) / (H - 6)) * Math.PI) + 1.5]);
      else if (kind === 'pine') for (let i = 0; i < 5; i++) blobs.push([cx + sway * (1 - i / 5), 8 + i * 8, 6 + i * 2.6]);
      else if (kind === 'shrub') for (let i = 0; i < 5; i++) blobs.push([cx - 5 + i * 2.5, H - 7 - (i % 2) * 3, 4]);
      else if (kind === 'baobab') for (let i = 0; i < 6; i++) blobs.push([6 + i * 6.4, 10 + (i % 2) * 4, 6]);
      else for (let i = 0; i < 9; i++) blobs.push([cx + Math.cos(i * 2.4) * 10 + sway, 18 + Math.sin(i * 2.4) * 8 - (i < 3 ? 6 : 0), 8 - (i % 3)]);
      for (const [bx, by, r] of blobs)
        s.disc(bx, by, r, (x, y) => {
          const lx = (x - bx) / r;
          const ly = (y - by) / r;
          let v = 2 - lx * 0.7 - ly * 0.9 + (h2(x, y, c.seed) - 0.5) * 0.7;
          if (kind === 'pine' && y > by + r * 0.4) v -= 0.9;
          return tone(leaf, v, x, y);
        });
      if (kind === 'baobab')
        for (let i = 0; i < 6; i++) {
          s.line(cx, H - 26, 6 + i * 6.4, 12 + (i % 2) * 4, tone(bark, 2, 0, 0));
        }
      s.outline(hex('#141a16'), 0.45);
      return s;
    }),
  };
}

function reeds(c: PC): PropArt {
  const m = mat('#6a8a3a');
  const plume = mat('#b8a868');
  const stems = Array.from({ length: 9 }, (_, i) => ({ x: 2 + i * 1.6 + c.R.next() * 2, h: 10 + c.R.next() * 12 }));
  return {
    fps: 2,
    frames: frames(3, (f) => {
      const s = spr(20, 26);
      for (const st of stems) {
        for (let y = 0; y < st.h; y++) {
          const t = y / st.h;
          const x = Math.round(st.x + Math.sin(f * 2 + st.x) * t * 1.4);
          s.p(x, 25 - y, tone(m, 1.6 + t + (st.x < 8 ? 0.4 : 0), x, y));
        }
        const tx = Math.round(st.x + Math.sin(f * 2 + st.x) * 1.4);
        s.disc(tx, 25 - st.h, 1.6, (x, y) => tone(plume, 2.4, x, y));
      }
      return s;
    }),
  };
}

function decal(c: PC, kind: 'tuft' | 'flowers'): PropArt {
  const s = spr(14, 8);
  const g = mat('#5a7a34');
  for (let i = 0; i < 10; i++) {
    const x = 2 + Math.floor(c.R.next() * 10);
    const h = 2 + Math.floor(c.R.next() * 4);
    for (let y = 0; y < h; y++) s.p(x + (y > 2 ? 1 : 0), 7 - y, tone(g, 1.5 + y * 0.4, x, y));
  }
  if (kind === 'flowers') for (let i = 0; i < 5; i++) s.p(2 + Math.floor(c.R.next() * 10), 2 + Math.floor(c.R.next() * 4), hex(['#e8c050', '#e86a5a', '#f0e8f0', '#c87ae0'][i % 4]));
  return { fps: 0, frames: [s] };
}

/* ------------------------------ light sources ------------------------------ */

function lampPost(c: PC, kind: string): PropArt {
  const iron = mat('#2e2a34');
  return {
    fps: 8,
    frames: frames(3, (f) => {
      const tall = kind === 'street-lamp' ? 44 : kind === 'gas-lamp' ? 36 : 28;
      const s = spr(14, tall + 6);
      const cx = 7;
      s.fill(cx - 1, 6, 2, tall, iron, (x) => (x === cx - 1 ? 2.8 : 1.6));
      s.rect(cx - 2, s.h - 3, 4, 3, tone(iron, 2, 0, 0));
      if (kind === 'paper-lantern') {
        s.ellipse(cx, 6, 4, 5, (x, y) => tone(mat('#c83a2a'), 2.4, x, y));
        for (let y = 2; y < 11; y++) for (let x = cx - 3; x <= cx + 3; x++) if (s.has(x, y) && (y % 3)) s.e(x, y, tone(mat('#ff8a5a'), 3 - Math.abs(x - cx) * 0.3, x, y), tone(mat('#c83a2a'), 2, x, y));
        s.rect(cx - 2, 0, 4, 1, hex('#2a2030'));
      } else if (kind === 'street-lamp') {
        s.hl(cx, cx + 5, 6, tone(iron, 2, 0, 0));
        s.rect(cx + 3, 7, 4, 2, tone(iron, 2.4, 0, 0));
        s.e(cx + 4, 9, hex('#fff8e0'));
        s.e(cx + 5, 9, hex('#fff8e0'));
      } else {
        // lantern box with glass and flame
        s.rect(cx - 3, 1, 6, 2, tone(iron, 2.2, 0, 0));
        s.rect(cx - 3, 9, 6, 1, tone(iron, 2.2, 0, 0));
        for (let y = 3; y < 9; y++)
          for (let x = cx - 3; x < cx + 3; x++) {
            if (x === cx - 3 || x === cx + 2) s.p(x, y, tone(iron, 1.8, 0, 0));
            else s.e(x, y, tone(WARM, 2.6 + (y - 3) * 0.15 + (f === 1 ? 0.2 : 0), x, y), tone(WARM, 1.4, x, y));
          }
        flame(s, cx, 7, f, 0);
      }
      return s;
    }),
  };
}

function bracketLamp(c: PC): PropArt {
  return {
    fps: 8,
    frames: frames(3, (f) => {
      const s = spr(12, 38);
      const iron = hex('#2a2430');
      s.hl(3, 8, 8, iron);
      s.p(3, 9, iron);
      s.p(3, 10, iron);
      s.rect(6, 9, 4, 3, hex('#8a5a2a'));
      s.p(6, 9, hex('#d0a050'));
      flame(s, 8, 8, f, 0);
      return s;
    }),
  };
}

function fire(c: PC, kind: 'torch' | 'brazier' | 'hearth' | 'candles' | 'candelabra'): PropArt {
  return {
    fps: 9,
    frames: frames(4, (f) => {
      if (kind === 'candles' || kind === 'candelabra') {
        const tall = kind === 'candelabra' ? 28 : 10;
        const s = spr(14, tall + 4);
        const brass = mat('#b88a4a');
        if (kind === 'candelabra') {
          s.fill(6, 8, 2, tall - 4, brass, (x) => (x === 6 ? 3 : 2));
          s.hl(2, 11, 9, tone(brass, 2.8, 0, 0));
          s.rect(4, s.h - 2, 6, 2, tone(brass, 2.4, 0, 0));
        }
        const xs = kind === 'candelabra' ? [2, 7, 11] : [3, 7, 10];
        xs.forEach((x, i) => {
          const ch = kind === 'candelabra' ? 4 : 3 + ((i + 1) % 3) * 2;
          const top = kind === 'candelabra' ? 4 : s.h - ch;
          s.rect(x - 1, top, 2, ch, hex('#ece4d0'));
          s.p(x - 1, top, hex('#fff8e8'));
          s.e(x - 1, top - 1, FL[(f + i) % 2 ? 3 : 2]);
          s.e(x - 1, top - 2, FL[1]);
          if ((f + i) % 3 === 0) s.e(x - 1, top - 3, FL[0]);
        });
        return s;
      }
      if (kind === 'torch') {
        const s = spr(10, 30);
        s.fill(4, 10, 2, 20, mat('#6a4a2a'), (x) => (x === 4 ? 2.8 : 1.8));
        s.rect(3, 8, 4, 3, hex('#3a2a20'));
        flame(s, 5, 8, f, 2);
        return s;
      }
      if (kind === 'brazier') {
        const s = spr(14, 18);
        const iron = mat('#3a3440');
        s.line(3, 17, 5, 10, tone(iron, 1.6, 0, 0));
        s.line(10, 17, 8, 10, tone(iron, 1.6, 0, 0));
        s.ellipse(7, 9, 5, 2.5, (x, y) => tone(iron, 2 + (x < 6 ? 0.7 : 0), x, y));
        for (let x = 3; x < 12; x++) s.e(x, 8, tone(WARM, 2 + h2(x, f, 1) * 1.5, x, 8), tone(WARM, 1, x, 8));
        flame(s, 6, 7, f, 2);
        flame(s, 9, 7, f + 1, 1);
        return s;
      }
      // hearth: stone ring, logs, fire
      const s = spr(22, 18);
      const st = mat('#7a7068');
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        s.ellipse(11 + Math.cos(a) * 8, 13 + Math.sin(a) * 3.5, 2, 1.6, (x, y) => tone(st, 2.2 + (y < 13 ? 0.6 : 0), x, y));
      }
      s.line(6, 14, 15, 11, tone(mat('#4a3020'), 2, 0, 0));
      s.line(7, 11, 16, 14, tone(mat('#5a3a24'), 2, 0, 0));
      for (let x = 8; x < 15; x++) s.e(x, 13, tone(WARM, 2 + h2(x, f, 3) * 1.6, x, 13), tone(WARM, 1, x, 13));
      flame(s, 10, 12, f, 3);
      flame(s, 13, 12, f + 2, 2);
      return s;
    }),
  };
}

function floorLamp(c: PC): PropArt {
  const s = spr(12, 36);
  const brass = mat('#b88a4a');
  s.fill(5, 8, 2, 26, brass, (x) => (x === 5 ? 3 : 2));
  s.rect(3, 34, 6, 2, tone(brass, 2.4, 0, 0));
  for (let y = 2; y < 8; y++) {
    const half = 2 + (y - 2) * 0.6;
    for (let x = Math.round(6 - half); x < Math.round(6 + half); x++) s.p(x, y, tone(mat('#2a5a3a'), 2.4 - (x - 6) * 0.3, x, y));
  }
  for (let x = 3; x < 9; x++) s.e(x, 8, hex('#fff0c0'));
  return { fps: 0, frames: [s] };
}

/* --------------------------------- market ---------------------------------- */

const GOODS: Record<string, string[]> = {
  spice: ['#2a2420', '#c8902a', '#b8402a', '#8a5a2a', '#d8b040', '#6a3a1e'],
  cloth: ['#a83a3a', '#2a5a8a', '#d8b860', '#3a6a3a', '#e8e0d0', '#6a3a7a'],
  pots: ['#b06a40', '#c88a5a', '#8a5a3a', '#d8c0a0'],
  fruit: ['#c86a2a', '#d8b030', '#7a9a3a', '#a83a2a'],
  books: ['#7a2a2a', '#2a4a6a', '#d8c8a0', '#5a4a2a'],
  fish: ['#9aa8b0', '#c8d0d8', '#6a7a88'],
  bread: ['#c8904a', '#b07a3a', '#e0b070'],
};

function heaps(s: Sprite, x0: number, y0: number, w: number, colors: string[], R: Rng, big = false) {
  for (let x = x0; x < x0 + w; x += big ? 6 : 5) {
    const m = mat(colors[Math.floor(R.next() * colors.length)]);
    const r = big ? 2.8 : 2.2;
    s.ellipse(x + r, y0, r + 0.4, r * 0.75, (xx, yy) => tone(m, 2.2 + (xx < x + r ? 0.7 : -0.2) - (yy - y0) * 0.4 + (h2(xx, yy, 7) - 0.5) * 0.8, xx, yy));
  }
}

function stall(c: PC): PropArt {
  const goods = (c.p.opts?.goods as string) ?? 'spice';
  const st = styleOf(c.kit);
  const aw = (c.p.opts?.awning as string[]) ?? st.awnings[Math.floor(c.R.next() * Math.max(1, st.awnings.length))] ?? ['#a8382c', '#e4d4ac'];
  const W = 52;
  const H = 46;
  const s = spr(W, H);
  const wood = mat('#6a4a30');
  // back posts
  s.fill(3, 8, 2, H - 8, wood, () => 1.6);
  s.fill(W - 5, 8, 2, H - 8, wood, () => 1.4);
  // back shelf with hanging goods
  s.fill(4, 16, W - 8, 10, mat('#3a2a24'), (x, y) => 1 + (y - 16) * 0.08);
  for (let x = 8; x < W - 8; x += 5) {
    const gl = GOODS[goods] ?? GOODS.spice;
    const m = mat(gl[Math.floor(c.R.next() * gl.length)]);
    if (goods === 'cloth') s.fill(x, 15, 4, 9, m, (xx, yy) => 2.4 - (yy - 15) * 0.1 + (xx === x ? 0.6 : 0));
    else {
      s.vl(x + 1, 15, 17, hex('#8a7a60'));
      s.ellipse(x + 1.5, 20, 1.8, 2.4, (xx, yy) => tone(m, 2.4 + (xx < x + 1 ? 0.6 : 0), xx, yy));
    }
  }
  // counter
  s.fill(1, 30, W - 2, 10, wood, (x, y) => (y === 30 ? 3.4 : 2.1 - (y - 30) * 0.08) + ((x - 1) % 8 === 0 ? -0.6 : 0));
  s.dshade(1, 40, W - 2, 6, tone(wood, 0.6, 0, 0), (_x, y) => 0.4 + (y - 40) * 0.08);
  s.fill(2, 40, W - 4, 6, mat('#3a2a24'), (x, y) => 1.2 - (y - 40) * 0.1);
  // goods heaped on the counter
  heaps(s, 4, 29, W - 10, GOODS[goods] ?? GOODS.spice, c.R, goods === 'spice');
  // brass scoops / small scales
  if (goods === 'spice') {
    s.rect(W - 12, 25, 6, 1, hex('#c8a050'));
    s.vl(W - 9, 22, 25, hex('#c8a050'));
  }
  // awning canopy (seen from above at an angle)
  const ms = aw.map((h) => mat(h));
  for (let y = 0; y < 14; y++)
    for (let x = -1 + Math.floor((14 - y) / 5); x < W + 1 - Math.floor((14 - y) / 5); x++) {
      const stripe = Math.floor((x + 40) / 5) % ms.length;
      const v = 2.6 - (14 - y) * 0.06 + (y > 11 ? -0.6 : 0) + (x <= 1 ? 0.5 : 0);
      s.p(x, y, tone(ms[stripe], v, x, y));
    }
  for (let x = 0; x < W; x++) if ((x + 40) % 5 !== 4) s.p(x, 14, tone(ms[Math.floor((x + 40) / 5) % ms.length], 1.3, x, 14));
  s.dshade(2, 15, W - 4, 4, tone(mat('#3a2a24'), 0.4, 0, 0), 0.6);
  if (c.night) {
    // a hanging lantern under the awning
    const lx = Math.floor(W / 2) + Math.floor((c.R.next() - 0.5) * 16);
    s.vl(lx, 15, 18, hex('#2a2030'));
    for (let y = 19; y < 23; y++) for (let x = lx - 1; x <= lx + 1; x++) s.e(x, y, tone(WARM, 3.4 - Math.abs(x - lx) * 0.6 - (y - 19) * 0.1, x, y), tone(WARM, 1.6, x, y));
    s.p(lx, 23, hex('#2a2030'));
  }
  s.outline(hex('#1c1424'), 0.5, 'lower');
  return { fps: 0, frames: [s] };
}

function sacks(c: PC): PropArt {
  const colors = (c.p.opts?.colors as string[]) ?? GOODS.spice;
  const s = spr(20, 16);
  const burlap = mat('#a8885a');
  for (let i = 0; i < 3; i++) {
    const x = 1 + i * 6;
    const y = 4 + (i % 2) * 2;
    s.fill(x, y + 2, 7, 10 - (i % 2) * 2, burlap, (xx, yy) => 2.2 + (xx === x ? 0.8 : 0) - (xx === x + 6 ? 0.8 : 0) + (h2(xx, yy, 3) - 0.5) * 0.6);
    s.hl(x, x + 6, y + 2, tone(burlap, 3.2, 0, 0));
    const m = mat(colors[(i + Math.floor(c.R.next() * colors.length)) % colors.length]);
    s.ellipse(x + 3.5, y + 2, 3, 1.8, (xx, yy) => tone(m, 2.4 + (xx < x + 3 ? 0.6 : 0) - (yy - y) * 0.3 + (h2(xx, yy, 9) - 0.5) * 0.7, xx, yy));
  }
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function jars(c: PC, kind: 'jars' | 'amphora'): PropArt {
  const s = spr(18, 20);
  const m = mat(kind === 'amphora' ? '#b8683a' : '#a86a44');
  const n = 3 + Math.floor(c.R.next() * 2);
  for (let i = 0; i < n; i++) {
    const x = 3 + i * 4 + (i > 2 ? -10 : 0);
    const y = i > 2 ? 18 : 15 + (i % 2);
    const hgt = kind === 'amphora' ? 13 : 10 + Math.floor(h2(i, 1, c.seed) * 4);
    for (let yy = 0; yy < hgt; yy++) {
      const t = yy / hgt;
      const r = kind === 'amphora' ? (t < 0.15 ? 1 : t < 0.3 ? 2.6 : 2.6 - (t - 0.3) * 2.5) : Math.sin(Math.min(1, t * 1.15) * Math.PI) * 3 + 0.8;
      for (let dx = -r; dx <= r; dx++) {
        const X = Math.round(x + dx);
        const Y = y - hgt + yy;
        s.p(X, Y, tone(m, 2.3 - dx * 0.35 - t * 0.2 + (yy === 0 ? 0.8 : 0), X, Y));
      }
    }
    s.p(x, y - hgt, tone(mat('#3a2420'), 1, 0, 0));
  }
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function bale(c: PC): PropArt {
  const s = spr(20, 18);
  const cloth = mat((c.p.opts?.color as string) ?? ['#c8b088', '#b89a70', '#d0bc98'][Math.floor(c.R.next() * 3)]);
  const rope = mat('#6a5030');
  const boxes: [number, number, number, number][] = [[1, 8, 10, 9], [10, 9, 9, 8], [4, 1, 10, 8]];
  for (const [x, y, w, h] of boxes) {
    s.fill(x, y, w, h, cloth, (xx, yy) => 2.2 + (yy === y ? 1.1 : 0) + (xx === x ? 0.6 : 0) - (xx === x + w - 1 ? 0.8 : 0) + (h2(xx, yy, 2) - 0.5) * 0.4);
    s.vl(x + Math.floor(w / 2), y, y + h - 1, tone(rope, 2, 0, 0));
    s.hl(x, x + w - 1, y + Math.floor(h / 2), tone(rope, 2, 0, 0));
  }
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function crate(c: PC, kind: 'crate' | 'barrel' | 'basket'): PropArt {
  const s = spr(18, 18);
  if (kind === 'barrel') {
    const m = mat('#7a5232');
    for (let i = 0; i < 2; i++) {
      const x = 2 + i * 7;
      s.fill(x, 4 + i, 7, 13 - i, m, (xx, yy) => 2.2 + (xx === x ? 0.9 : 0) - (xx === x + 6 ? 0.8 : 0) + ((yy - 4) % 5 === 1 ? -0.9 : 0));
      s.ellipse(x + 3.5, 4 + i, 3.5, 1.4, (xx, yy) => tone(m, 3, xx, yy));
    }
  } else if (kind === 'basket') {
    const m = mat('#b08a4a');
    s.ellipse(9, 12, 6, 4, (x, y) => tone(m, 2.2 + ((x + y) % 2 ? 0.5 : -0.3) + (x < 8 ? 0.4 : 0), x, y));
    s.ellipse(9, 9, 5, 1.6, (x, y) => tone(mat('#c8a040'), 2.6, x, y));
  } else {
    const m = mat('#9a7448');
    for (const [x, y, w, h] of [[1, 6, 10, 11], [9, 9, 8, 8]] as [number, number, number, number][]) {
      s.fill(x, y, w, h, m, (xx, yy) => 2.2 + (yy === y ? 1 : 0) + (xx === x ? 0.6 : 0) + ((yy - y) % 4 === 3 ? -0.7 : 0));
      s.line(x + 1, y + 1, x + w - 2, y + h - 2, tone(m, 1.4, 0, 0));
    }
  }
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function scales(c: PC): PropArt {
  const s = spr(18, 26);
  const brass = mat('#c8a050');
  const wood = mat('#5a3a26');
  s.fill(8, 6, 2, 18, wood, (x) => (x === 8 ? 2.8 : 1.8));
  s.rect(5, 23, 8, 3, tone(wood, 2, 0, 0));
  s.hl(1, 16, 6, tone(brass, 3, 0, 0));
  for (const x of [2, 15]) {
    s.line(x, 7, x - 2, 13, tone(brass, 2, 0, 0));
    s.line(x, 7, x + 2, 13, tone(brass, 2, 0, 0));
    s.hl(x - 3, x + 3, 14, tone(brass, 2.6, 0, 0));
  }
  s.ellipse(15, 13, 1.6, 1, () => hex('#2a2420'));
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function cart(c: PC): PropArt {
  const s = spr(34, 20);
  const wood = mat('#7a5232');
  s.fill(4, 6, 24, 7, wood, (x, y) => 2.2 + (y === 6 ? 1 : 0) + ((x - 4) % 6 === 0 ? -0.6 : 0));
  s.line(28, 10, 33, 13, tone(wood, 2, 0, 0));
  s.disc(10, 15, 4.5, (x, y) => tone(wood, 1.6 + ((Math.round(Math.atan2(y - 15, x - 10) * 3) % 2) ? 0.8 : 0), x, y));
  s.disc(10, 15, 1.5, () => hex('#3a2a20'));
  heaps(s, 6, 6, 20, ['#c8b088', '#a87a4a', '#d0bc98'], c.R, true);
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function bench(c: PC): PropArt {
  const s = spr(32, 12);
  const m = mat(c.kit === 'archive' ? '#5a3a26' : '#8a7a68');
  s.fill(1, 3, 30, 4, m, (x, y) => (y === 3 ? 3.4 : 2.2));
  s.fill(3, 7, 3, 5, m, () => 1.6);
  s.fill(26, 7, 3, 5, m, () => 1.6);
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function rug(c: PC, kind: 'rug' | 'mat'): PropArt {
  const w = ((c.p.opts?.w as number) ?? (kind === 'rug' ? 3 : 2)) * T - 2;
  const h = ((c.p.opts?.d as number) ?? (kind === 'rug' ? 2 : 1)) * T - 4;
  const s = spr(w, h);
  const base = mat((c.p.opts?.color as string) ?? (kind === 'rug' ? '#7a2a2a' : '#b09a68'));
  const border = mat(kind === 'rug' ? '#c8a050' : '#8a7448');
  const field = mat(kind === 'rug' ? '#2a3a5a' : '#c0aa78');
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const e = Math.min(x, y, w - 1 - x, h - 1 - y);
      if (kind === 'mat') {
        s.p(x, y, tone(base, 2 + ((x + y) % 3 === 0 ? 0.6 : 0) + (y % 4 === 0 ? -0.4 : 0), x, y));
        continue;
      }
      let col: Mat = base;
      let v = 2;
      if (e === 1 || e === 4) {
        col = border;
        v = 2.4;
      } else if (e > 5) {
        const cx = Math.abs(x - w / 2) / (w / 2);
        const cy = Math.abs(y - h / 2) / (h / 2);
        if (cx + cy < 0.45) col = field;
        v = 2 + (((x >> 1) + (y >> 1)) % 4 === 0 ? 0.7 : 0);
      }
      s.p(x, y, tone(col, v, x, y));
    }
  for (let x = 0; x < w; x += 2) {
    s.p(x, 0, tone(border, 3, 0, 0));
    s.p(x, h - 1, tone(border, 3, 0, 0));
  }
  return { fps: 0, frames: [s] };
}

function well(c: PC): PropArt {
  const s = spr(32, 34);
  const st = mat(c.kit === 'archive' ? '#8a7a6a' : '#a09078');
  s.ellipse(16, 22, 13, 6, (x, y) => tone(st, 2.4 + (y < 21 ? 0.8 : 0) + (x < 12 ? 0.4 : 0), x, y));
  s.ellipse(16, 21, 9, 3.5, () => hex('#141018'));
  s.fill(3, 22, 26, 10, st, (x, y) => ((y - 22) % 4 === 3 || (x + ((y >> 2) % 2) * 3) % 7 === 0 ? 1.3 : 2.2) + (x < 6 ? 0.6 : 0) - (x > 26 ? 0.7 : 0));
  const wood = mat('#6a4a30');
  s.fill(5, 4, 2, 18, wood, () => 2.4);
  s.fill(25, 4, 2, 18, wood, () => 1.8);
  s.hl(4, 27, 5, tone(wood, 3, 0, 0));
  s.vl(16, 6, 17, hex('#a89070'));
  s.rect(14, 16, 4, 3, tone(mat('#8a5a3a'), 2, 0, 0));
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function ladder(c: PC): PropArt {
  const h = (c.p.opts?.h as number) ?? 40;
  const s = spr(12, h + 2);
  const wood = mat('#8a6440');
  for (let y = 0; y < h; y++) {
    const off = Math.round((y / h) * 3);
    s.p(2 + off, y, tone(wood, 2.8, 0, 0));
    s.p(8 + off, y, tone(wood, 1.8, 0, 0));
    if (y % 5 === 2) s.hl(2 + off, 8 + off, y, tone(wood, 2.4, 0, 0));
  }
  s.outline(hex('#1c1424'), 0.45);
  return { fps: 0, frames: [s] };
}

function scribeStall(c: PC): PropArt {
  const s = spr(36, 40);
  const wood = mat('#6a4a30');
  const cloth = mat('#d8c8a0');
  // cloth shade on two poles
  s.fill(2, 12, 2, 28, wood, () => 2.2);
  s.fill(32, 12, 2, 28, wood, () => 1.6);
  for (let y = 0; y < 12; y++) for (let x = 0; x < 36; x++) s.p(x, y, tone(cloth, 2.6 - y * 0.05 + (y > 9 ? -0.6 : 0) + (Math.sin(x * 0.6) * 0.2), x, y));
  for (let x = 0; x < 36; x += 3) s.p(x, 12, tone(cloth, 1.6, 0, 0));
  // low desk with papers, inkwell, reed pens
  s.fill(6, 28, 24, 6, wood, (x, y) => (y === 28 ? 3.2 : 2));
  s.fill(8, 34, 3, 6, wood, () => 1.6);
  s.fill(25, 34, 3, 6, wood, () => 1.6);
  for (let i = 0; i < 3; i++) s.fill(9 + i * 5, 25 + (i % 2), 5, 3, mat('#ece4d0'), (x, y) => 2.8 + (y === 25 + (i % 2) ? 0.6 : 0));
  s.rect(24, 25, 3, 3, hex('#2a2030'));
  s.line(26, 22, 28, 27, hex('#c8a060'));
  // cushion and a stack of folded documents
  s.ellipse(18, 37, 6, 2.5, (x, y) => tone(mat('#8a3a3a'), 2.4 + (x < 16 ? 0.5 : 0), x, y));
  s.fill(30, 30, 5, 7, mat('#d8c8a0'), (x, y) => 2.4 + ((y - 30) % 2 ? -0.4 : 0.4));
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function mooring(c: PC): PropArt {
  const s = spr(10, 14);
  const wood = mat('#5a4232');
  s.fill(3, 2, 4, 12, wood, (x) => (x === 3 ? 2.8 : 1.8));
  s.hl(3, 6, 2, tone(wood, 3.2, 0, 0));
  s.hl(2, 7, 6, tone(mat('#a89068'), 2.4, 0, 0));
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

/** Nile boat with a lateen yard (furled sail) and cargo; bobs gently. */
function boat(c: PC): PropArt {
  const rig = (c.p.opts?.rig as string) ?? 'lateen';
  const flip = !!c.p.opts?.flip;
  const furled = c.p.opts?.furled ?? c.night;
  const hullM = mat('#5a3a26');
  const sailM = mat('#e2d6bc');
  const L = 60;
  return {
    fps: 1.2,
    frames: frames(2, (f) => {
      const s = spr(68, 70);
      const by = 62 + f;
      const x0 = 4;
      // hull: curved sheer, raised ends
      for (let x = 0; x < L; x++) {
        const t = x / (L - 1);
        const sheer = Math.round(Math.pow(Math.abs(t - 0.5) * 2, 3) * 6);
        const depth = 7 - Math.round(Math.pow(Math.abs(t - 0.5) * 2, 2) * 4);
        for (let y = -sheer - 2; y < depth; y++) {
          const X = x0 + x;
          const Y = by + y - 4;
          let v = 2 - (y / depth) * 0.9 + (y === -sheer - 2 ? 1.4 : 0) + (y === -sheer - 1 ? -0.5 : 0);
          if (y > 0 && y % 3 === 0) v -= 0.5;
          s.p(X, Y, tone(hullM, v, X, Y));
        }
      }
      // deck inside the hull (seen from above)
      for (let x = 6; x < L - 6; x++) s.p(x0 + x, by - 6, tone(mat('#8a6a48'), 2.4 + (x % 5 === 0 ? -0.6 : 0), x, 0));
      // cargo
      if (rig !== 'skiff') {
        heaps(s, x0 + 14, by - 8, 18, ['#c8b088', '#a87a4a', '#d0bc98'], c.R, true);
        for (let i = 0; i < 3; i++) s.ellipse(x0 + 38 + i * 4, by - 9, 1.8, 3, (x, y) => tone(mat('#a86a44'), 2.4 + (x < x0 + 38 + i * 4 ? 0.6 : 0), x, y));
      }
      if (rig === 'lateen') {
        // mast and long slanted yard
        const mx = x0 + Math.round(L * 0.38);
        s.fill(mx, by - 52, 2, 46, hullM, (x) => (x === mx ? 2.8 : 1.8));
        const yx0 = mx - 22;
        const yy0 = by - 30;
        const yx1 = mx + 24;
        const yy1 = by - 60;
        s.line(yx0, yy0, yx1, yy1, tone(hullM, 2.4, 0, 0));
        if (furled) {
          // sail furled along the yard
          for (let i = 0; i <= 40; i++) {
            const x = Math.round(yx0 + ((yx1 - yx0) * i) / 40);
            const y = Math.round(yy0 + ((yy1 - yy0) * i) / 40);
            s.p(x, y + 1, tone(sailM, 2.6, x, y));
            s.p(x, y + 2, tone(sailM, 1.8, x, y));
          }
        } else {
          // triangular lateen sail filled by the wind
          s.poly([[yx0, yy0], [yx1, yy1], [mx + 10, by - 10]], (x, y) => tone(sailM, 2.4 + ((x - mx) / 30) * 0.8 + Math.sin((x + y) * 0.2) * 0.2, x, y));
          s.line(yx0, yy0, mx + 10, by - 10, tone(sailM, 1.6, 0, 0));
        }
        // rigging
        s.line(mx + 1, by - 52, x0 + L - 3, by - 10, hex('#8a7a60'));
        s.line(mx, by - 50, x0 + 3, by - 10, hex('#8a7a60'));
      } else if (rig === 'square') {
        const mx = x0 + Math.round(L * 0.45);
        s.fill(mx, by - 48, 2, 42, hullM, () => 2.2);
        s.fill(mx - 14, by - 44, 30, 20, sailM, (x, y) => 2.4 + Math.sin((y - by) * 0.3) * 0.3 - (x - mx) * 0.03);
      }
      // stern lantern
      if (c.night) {
        const lx = flip ? x0 + 4 : x0 + L - 5;
        s.vl(lx, by - 16, by - 10, hex('#3a2a20'));
        s.e(lx, by - 17, hex('#ffd070'));
        s.e(lx, by - 18, hex('#fff4c0'));
      }
      s.outline(hex('#141018'), 0.5);
      if (flip) {
        const out = spr(s.w, s.h);
        out.blit(s, 0, 0, true);
        return out;
      }
      return s;
    }),
  };
}

/* ------------------------------- other kits -------------------------------- */

function hideRack(c: PC): PropArt {
  const s = spr(34, 26);
  const wood = mat('#6a4a2a');
  s.line(3, 25, 6, 2, tone(wood, 2.2, 0, 0));
  s.line(30, 25, 27, 2, tone(wood, 1.8, 0, 0));
  s.hl(4, 29, 4, tone(wood, 2.6, 0, 0));
  s.fill(8, 5, 18, 14, mat('#a87048'), (x, y) => 2.3 + (fn(x, y, 6, 3) - 0.5) * 1.2 - (y - 5) * 0.04);
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function bonePile(c: PC): PropArt {
  const s = spr(18, 10);
  const bone = mat('#d8d0bc');
  for (let i = 0; i < 6; i++) s.line(2 + i * 2, 8 - (i % 3), 6 + i * 2, 5 + (i % 2), tone(bone, 2.4 + (i % 2) * 0.6, 0, 0));
  s.outline(hex('#1c1424'), 0.4);
  return { fps: 0, frames: [s] };
}

function oven(c: PC): PropArt {
  const s = spr(18, 16);
  const clay = mat('#a8784a');
  s.ellipse(9, 10, 8, 6, (x, y) => tone(clay, 2.3 + (x < 8 ? 0.6 : -0.3) - (y - 6) * 0.08, x, y));
  for (let y = 10; y < 15; y++) for (let x = 6; x < 12; x++) if (Math.abs(x - 8.5) < 3 - (14 - y) * 0.3) s.e(x, y, tone(WARM, 2 + (y - 10) * 0.25, x, y), tone(WARM, 1, x, y));
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function simple(c: PC, kind: string): PropArt {
  const s = spr(20, 30);
  switch (kind) {
    case 'quern':
      s.ellipse(10, 24, 7, 3, (x, y) => tone(mat('#8a8070'), 2.3 + (y < 24 ? 0.7 : 0), x, y));
      s.ellipse(10, 22, 3, 1.5, (x, y) => tone(mat('#a09888'), 2.6, x, y));
      break;
    case 'haystack':
      s.ellipse(10, 20, 9, 9, (x, y) => tone(mat('#c8a860'), 2.2 + (x < 9 ? 0.5 : -0.3) + (vn(x * 3, y * 0.5, 4, 2) - 0.5) * 1.2 - (y - 12) * 0.05, x, y));
      break;
    case 'herm':
    case 'bust': {
      const marble = mat('#e4dccb');
      const ped = mat(kind === 'bust' ? '#6a5a4a' : '#c8bca8');
      const out = spr(18, 40);
      // pedestal: a fluted column with cap and base
      out.fill(5, 18, 8, 20, ped, (x, y) => [3.2, 2.8, 2.4, 2.2, 2, 1.8, 1.5, 1.2][x - 5] + ((x - 5) % 2 ? -0.2 : 0));
      out.fill(3, 16, 12, 3, ped, (x, y) => (y === 16 ? 3.4 : 2.4) + (x === 3 ? 0.5 : 0));
      out.fill(3, 37, 12, 3, ped, (x) => 2.2 + (x === 3 ? 0.5 : 0));
      // shoulders and head
      out.ellipse(9, 14, 6, 3, (x, y) => tone(marble, 2.8 + (x < 9 ? 0.6 : -0.5) - (y - 11) * 0.1, x, y));
      out.fill(8, 9, 3, 3, marble, (x) => 2.6 + (x === 8 ? 0.5 : 0));
      out.ellipse(9.5, 6, 3.5, 4.2, (x, y) => tone(marble, 2.9 + (x < 9 ? 0.6 : -0.6) + (y < 4 ? 0.3 : 0), x, y));
      out.p(8, 6, tone(marble, 1.6, 0, 0));
      out.p(11, 6, tone(marble, 1.4, 0, 0));
      out.outline(hex('#1c1424'), 0.5);
      return { fps: 0, frames: [out] };
    }
    case 'stone-lion': {
      const st = mat('#8a8478');
      s.fill(4, 22, 12, 8, st, (x) => 2.4 + (x === 4 ? 0.7 : 0));
      s.ellipse(10, 16, 5, 6, (x, y) => tone(st, 2.4 + (x < 10 ? 0.6 : -0.4) + (h2(x, y, 4) - 0.5) * 0.8, x, y));
      s.ellipse(10, 12, 4, 4, (x, y) => tone(st, 2.6 + (x < 10 ? 0.6 : -0.4) + ((x + y) % 2 ? 0.3 : 0), x, y));
      break;
    }
    case 'pump': {
      const iron = mat('#3a4a3a');
      s.fill(8, 10, 4, 20, iron, (x) => (x === 8 ? 2.8 : 1.6));
      s.line(12, 12, 18, 8, tone(iron, 2, 0, 0));
      s.rect(4, 14, 4, 2, tone(iron, 2.2, 0, 0));
      s.ellipse(10, 9, 3, 2, (x, y) => tone(iron, 2.6, x, y));
      break;
    }
    case 'agave': {
      const g = mat('#5a8a6a');
      for (let i = 0; i < 9; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        s.line(10, 28, Math.round(10 + Math.cos(a) * 9), Math.round(28 + Math.sin(a) * 12), tone(g, 2 + (i % 3) * 0.5, 0, 0));
      }
      break;
    }
    case 'rock':
    case 'boulder': {
      const m = mat('#8a8070');
      s.ellipse(10, 24, 8, 6, (x, y) => tone(m, 2.4 + (x < 9 ? 0.6 : -0.5) - (y - 18) * 0.12 + (h2(x, y, 3) - 0.5) * 0.6, x, y));
      break;
    }
    case 'bicycle': {
      const m = hex('#2a2a30');
      for (const wx of [5, 15]) for (let a = 0; a < 6.3; a += 0.3) s.p(Math.round(wx + Math.cos(a) * 4), Math.round(25 + Math.sin(a) * 4), m);
      s.line(5, 25, 10, 19, m);
      s.line(10, 19, 15, 25, m);
      s.line(10, 19, 14, 19, m);
      break;
    }
    case 'column': {
      const h = (c.p.opts?.h as number) ?? 28;
      const m = mat(c.kit === 'archive' ? '#9a8e7a' : '#e4dccb');
      const out = spr(14, h + 4);
      for (let y = 4; y < h; y++) for (let dx = 0; dx < 8; dx++) out.p(3 + dx, y, tone(m, [3.6, 3.2, 2.8, 2.6, 2.4, 2, 1.6, 1.2][dx] + (dx % 2 ? -0.2 : 0), 3 + dx, y));
      out.rect(1, 0, 12, 4, tone(m, 3.2, 0, 0));
      out.rect(1, h, 12, 4, tone(m, 2.6, 0, 0));
      out.outline(hex('#1c1424'), 0.5);
      return { fps: 0, frames: [out] };
    }
    case 'clock': {
      const out = spr(14, 40);
      const wood = mat('#4a2a1e');
      out.fill(2, 4, 10, 36, wood, (x, y) => 2.2 + (x === 2 ? 0.8 : 0) - (x === 11 ? 0.8 : 0) + (y > 14 && y < 30 && x > 4 && x < 9 ? -0.6 : 0));
      out.disc(7, 9, 3.5, () => hex('#ece4d0'));
      out.line(7, 9, 7, 7, hex('#2a2a30'));
      out.line(7, 9, 9, 9, hex('#2a2a30'));
      out.disc(7, 24, 1.6, () => hex('#d8b048'));
      out.outline(hex('#1c1424'), 0.5);
      return { fps: 0, frames: [out] };
    }
  }
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function crane(c: PC): PropArt {
  const s = spr(36, 70);
  const wood = mat('#5a3a26');
  s.fill(8, 40, 20, 26, wood, (x, y) => 2 + ((x + y) % 6 === 0 ? 0.6 : 0) + (x === 8 ? 0.6 : 0));
  s.disc(18, 52, 10, (x, y) => tone(wood, ((Math.round(Math.atan2(y - 52, x - 18) * 4) % 2) ? 2.6 : 1.6), x, y));
  s.disc(18, 52, 7, () => hex('#2a1e18'));
  s.line(18, 40, 30, 4, tone(wood, 2.4, 0, 0));
  s.line(19, 40, 31, 4, tone(wood, 1.8, 0, 0));
  s.vl(31, 4, 30, hex('#8a7a60'));
  s.rect(29, 30, 5, 4, tone(mat('#a88a5a'), 2.4, 0, 0));
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function kiosk(c: PC): PropArt {
  const s = spr(32, 36);
  const g = mat('#2a5a4a');
  s.fill(2, 10, 28, 24, g, (x, y) => 2.2 + (x === 2 ? 0.8 : 0) - (x === 29 ? 0.8 : 0));
  for (let y = 14; y < 24; y++) for (let x = 5; x < 27; x++) s.e(x, y, tone(mat('#fff0c0'), 2.6 + (y - 14) * 0.05, x, y), tone(mat('#806a4a'), 2, x, y));
  for (let x = 6; x < 26; x += 4) s.fill(x, 15, 3, 6, mat('#ece4d0'), () => 2.6);
  s.fill(0, 4, 32, 6, g, (x, y) => 2.8 - (y - 4) * 0.2);
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

function flagpole(c: PC): PropArt {
  const col = mat((c.p.opts?.color as string) ?? '#a83a3a');
  return {
    fps: 4,
    frames: frames(4, (f) => {
      const s = spr(24, 52);
      s.fill(3, 2, 2, 50, mat('#c8c8c8'), (x) => (x === 3 ? 3.2 : 2));
      for (let x = 5; x < 22; x++) for (let y = 3; y < 13; y++) s.p(x, y + Math.round(Math.sin(x * 0.5 + f * 1.6) * 1.2), tone(col, 2.4 + Math.sin(x * 0.5 + f * 1.6) * 0.5, x, y));
      s.outline(hex('#1c1424'), 0.45);
      return s;
    }),
  };
}

function chimneyStack(c: PC): PropArt {
  const s = spr(16, 96);
  const brick = mat('#8e4432');
  for (let y = 6; y < 96; y++) {
    const half = 4 + (y / 96) * 2.5;
    for (let x = Math.round(8 - half); x < Math.round(8 + half); x++) s.p(x, y, tone(brick, ((y + (x % 2)) % 3 === 2 ? 1.3 : 2.2) + (x < 7 ? 0.7 : -0.3), x, y));
  }
  s.rect(2, 4, 12, 3, tone(mat('#6a625a'), 2.6, 0, 0));
  s.outline(hex('#1c1424'), 0.5);
  return { fps: 0, frames: [s] };
}

/* ---------------------------------- archive -------------------------------- */

const SPINES = ['#7a2a2a', '#2a4a6a', '#3a5a3a', '#6a4a2a', '#8a6a3a', '#4a2a4a', '#a8783a', '#2a3a3a', '#c8b090', '#3a2a5a'];

function bookcase(c: PC): PropArt {
  const h = (c.p.opts?.h as number) ?? 52;
  const s = spr(32, h + 8);
  const wood = mat('#4a2e20');
  const wood2 = mat('#6a442e');
  // top (seen from above)
  s.fill(0, 0, 32, 8, wood2, (x, y) => 2.6 + (y === 0 ? 0.8 : 0));
  s.fill(0, 8, 32, h, wood, () => 1.4);
  s.fill(0, 8, 2, h, wood2, () => 3);
  s.fill(30, 8, 2, h, wood2, () => 1.8);
  for (let y = 12; y < h; y += 11) {
    let x = 2;
    while (x < 29) {
      const bw = 1 + Math.floor(h2(x, y, c.seed) * 3);
      const bh = 6 + Math.floor(h2(x, y + 1, c.seed) * 4);
      const m = mat(SPINES[Math.floor(h2(x, y + 2, c.seed) * SPINES.length)]);
      for (let xx = x; xx < Math.min(29, x + bw); xx++) for (let yy = y + 10 - bh; yy < y + 10; yy++) s.p(xx, yy, tone(m, 2 + (xx === x ? 0.6 : 0) + (yy === y + 10 - bh ? 0.8 : 0), xx, yy));
      x += bw + (h2(x, y + 3, c.seed) < 0.08 ? 2 : 0);
    }
    s.hl(2, 29, y + 10, tone(wood2, 3, 0, 0));
  }
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

function desk(c: PC): PropArt {
  const mess = (c.p.opts?.mess as string) ?? 'tidy';
  const s = spr(36, 34);
  const wood = mat('#5a3424');
  // top surface
  s.fill(1, 12, 34, 10, wood, (x, y) => 2.4 + (y === 12 ? 1 : 0) + (vn(x * 2, y * 0.5, 5, 3) - 0.5) * 0.4);
  s.fill(1, 22, 34, 10, wood, (x, y) => 1.6 + (x === 1 ? 0.6 : 0) + (y === 22 ? -0.5 : 0) + (x > 13 && x < 22 && y > 24 ? -0.7 : 0));
  s.fill(4, 25, 8, 3, wood, () => 2.2);
  s.fill(24, 25, 8, 3, wood, () => 2.2);
  s.p(8, 26, hex('#d8b048'));
  s.p(28, 26, hex('#d8b048'));
  const paper = mat('#ece4d0');
  if (mess === 'messy') {
    // Vance: drifts of paper, charts, a coffee cup, a slide rule, books
    for (let i = 0; i < 8; i++) {
      const px = 2 + Math.floor(h2(i, 1, c.seed) * 26);
      const py = 4 + Math.floor(h2(i, 2, c.seed) * 12);
      s.fill(px, py, 7, 5, paper, (x, y) => 2.6 + (y === py ? 0.7 : 0) - (i % 3) * 0.2);
      if (i % 3 === 0) s.line(px + 1, py + 3, px + 5, py + 1, hex('#c83a3a'));
    }
    for (let k = 0; k < 4; k++) s.fill(26, 2 + k * 3, 8, 3, mat(SPINES[k]), (x, y) => 2.2 + (y === 2 + k * 3 ? 0.7 : 0));
    s.ellipse(6, 10, 2.5, 2, (x, y) => tone(mat('#ece4d0'), 2.8, x, y));
    s.p(6, 10, hex('#4a2a1a'));
    s.hl(12, 24, 17, hex('#d8c890'));
  } else if (mess === 'study') {
    // the player's study: green lamp, the Atlas open, quill and ink
    s.fill(10, 8, 16, 8, paper, (x, y) => 2.6 + (x === 18 ? -0.8 : 0) + (y === 8 ? 0.6 : 0));
    for (let y = 10; y < 15; y += 2) {
      s.hl(11, 16, y, tone(mat('#6a5a4a'), 1.6, 0, 0));
      s.hl(20, 25, y, tone(mat('#6a5a4a'), 1.6, 0, 0));
    }
    s.rect(27, 4, 3, 10, hex('#b88a4a'));
    for (let x = 24; x < 33; x++) s.p(x, 3, tone(mat('#2a5a3a'), 2.4, 0, 0));
    for (let x = 25; x < 32; x++) s.e(x, 4, hex('#fff0c0'));
    s.rect(5, 12, 3, 3, hex('#1e1a2a'));
    s.line(6, 6, 7, 12, hex('#f0ece0'));
  } else {
    s.fill(8, 10, 10, 7, paper, (x, y) => 2.6 + (y === 10 ? 0.6 : 0));
    s.fill(22, 8, 8, 4, mat('#2a4a6a'), () => 2.2);
  }
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

function chair(c: PC, kind: 'chair' | 'armchair'): PropArt {
  const s = spr(14, 20);
  const m = mat(kind === 'armchair' ? '#6a2a22' : '#5a3424');
  if (kind === 'armchair') {
    s.fill(1, 2, 12, 10, m, (x, y) => 2.4 + (y < 4 ? 0.7 : 0) + (x === 1 ? 0.6 : 0));
    s.fill(0, 9, 14, 8, m, (x, y) => 2 + (y === 9 ? 0.8 : 0) + (x < 2 || x > 11 ? 0.4 : 0));
    for (let x = 2; x < 12; x += 3) s.p(x, 5, hex('#c8a050'));
  } else {
    s.fill(2, 2, 10, 8, m, (x, y) => 2.4 + (y === 2 ? 0.8 : 0) + (x % 3 === 0 ? -0.5 : 0));
    s.fill(2, 10, 10, 4, m, (x, y) => 2.6 + (y === 10 ? 0.6 : 0));
    s.fill(2, 14, 2, 6, m, () => 1.6);
    s.fill(10, 14, 2, 6, m, () => 1.4);
  }
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

/** The great Atlas table: a long table of maps around a glowing turning globe. */
function atlasTable(c: PC): PropArt {
  const W = 84;
  const H = 66;
  const wood = mat('#5a3424');
  const brass = mat('#c8a050');
  const base = spr(W, H);
  // table top (perspective: top surface then front apron)
  base.fill(2, 30, W - 4, 20, wood, (x, y) => 2.3 + (y === 30 ? 1 : 0) + (vn(x * 2, y * 0.5, 6, 5) - 0.5) * 0.5);
  base.fill(2, 50, W - 4, 8, wood, (x, y) => 1.6 + (y === 50 ? -0.4 : 0) + ((x - 2) % 16 === 0 ? 0.6 : 0));
  for (const lx of [4, W - 8]) base.fill(lx, 58, 4, 8, wood, (x) => (x === lx ? 2.4 : 1.4));
  // maps spread on the top
  const maps = [[6, 33, 20, 12], [W - 28, 32, 22, 13], [28, 42, 14, 6], [44, 41, 12, 7]];
  maps.forEach(([x, y, w, h], i) => {
    base.fill(x, y, w, h, mat('#d8c8a0'), (xx, yy) => 2.4 + (fn(xx, yy, 4, i) - 0.5) * 1.4 + (yy === y ? 0.6 : 0));
    for (let k = 0; k < 5; k++) base.line(x + 2 + k * 3, y + 2 + (k % 2) * 3, x + 4 + k * 3, y + h - 2, tone(mat('#7a6a4a'), 1.6, 0, 0));
  });
  base.fill(60, 44, 3, 3, mat('#1e1a2a'), () => 1);
  base.outline(hex('#140e10'), 0.5);
  // the globe on a brass stand, turning; continents drift by frame
  return {
    fps: 6,
    frames: frames(12, (f) => {
      const s = spr(W, H);
      s.blit(base, 0, 0);
      const gx = W / 2;
      const gy = 18;
      const r = 13;
      // stand
      s.fill(gx - 1, gy + r, 3, 30 - (gy + r) + 4, brass, (x) => (x === gx - 1 ? 3.2 : 2.2));
      s.ellipse(gx, 34, 9, 3, (x, y) => tone(brass, 2.6 + (x < gx ? 0.6 : 0), x, y));
      for (let a = 0; a < Math.PI * 1.2; a += 0.04) {
        const x = Math.round(gx + Math.cos(a + 2.0) * (r + 2));
        const y = Math.round(gy + Math.sin(a + 2.0) * (r + 2));
        s.p(x, y, tone(brass, 2.8, x, y));
      }
      // sphere: ocean glow + continents (emissive)
      for (let y = gy - r; y <= gy + r; y++)
        for (let x = gx - r; x <= gx + r; x++) {
          const dx = (x + 0.5 - gx) / r;
          const dy = (y + 0.5 - gy) / r;
          const d2 = dx * dx + dy * dy;
          if (d2 > 1) continue;
          const z = Math.sqrt(1 - d2);
          const lon = Math.atan2(dx, z) + (f / 12) * Math.PI * 2;
          const lat = Math.asin(dy);
          const land = vn(Math.cos(lon) * 8 + 20, lat * 7 + Math.sin(lon) * 8 + 20, 3.2, 41) > 0.56;
          const rim = Math.pow(1 - z, 2);
          const v = Math.min(3.5, (land ? 2.1 : 1.5) + z * 0.8 - dx * 0.35 + rim * 1.4);
          const m = land ? mat('#d8b860') : mat('#2a8ac8');
          s.e(x, y, tone(m, v, x, y), tone(m, v - 1.2, x, y));
        }
      // sparkle motes orbiting
      for (let k = 0; k < 3; k++) {
        const a = (f / 12) * Math.PI * 2 + k * 2.1;
        s.e(Math.round(gx + Math.cos(a) * (r + 6)), Math.round(gy + Math.sin(a) * 4 - 2), hex('#e8ffff'));
      }
      return s;
    }),
  };
}

function lectern(c: PC): PropArt {
  const s = spr(16, 30);
  const wood = mat('#5a3424');
  s.fill(6, 12, 4, 16, wood, (x) => (x === 6 ? 2.6 : 1.6));
  s.fill(3, 27, 10, 3, wood, () => 2);
  s.poly([[1, 12], [15, 12], [13, 6], [3, 6]], (x, y) => tone(wood, 2.4 + (y === 6 ? 0.8 : 0), x, y));
  s.fill(3, 6, 10, 5, mat('#ece4d0'), (x) => 2.8 + (x === 8 ? -0.9 : 0));
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

function chalkboard(c: PC): PropArt {
  const s = spr(34, 40);
  const wood = mat('#6a442e');
  s.line(4, 39, 8, 4, tone(wood, 2.2, 0, 0));
  s.line(29, 39, 25, 4, tone(wood, 1.8, 0, 0));
  s.fill(3, 4, 28, 20, mat('#2a3a34'), (x, y) => 1.8 + (fn(x, y, 6, 2) - 0.5) * 0.4);
  s.rect(2, 3, 30, 1, tone(wood, 3, 0, 0));
  s.rect(2, 24, 30, 2, tone(wood, 2.4, 0, 0));
  // chalk diagram: a timeline and arrows
  const chalk = hex('#d8dcd0');
  s.hl(6, 27, 14, chalk);
  for (let x = 8; x < 27; x += 6) s.vl(x, 12, 16, chalk);
  s.line(10, 8, 16, 6, chalk);
  s.line(18, 8, 24, 10, chalk);
  s.hl(7, 12, 20, hex('#e8c0c0'));
  s.hl(16, 26, 20, hex('#c0d0e8'));
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

/** Stone arch with a swirling vortex of light. */
function portal(c: PC): PropArt {
  const W = 52;
  const H = 64;
  const stone = mat('#7a6e64');
  const base = spr(W, H);
  const cx = W / 2;
  const r = 18;
  const top = 6;
  for (let y = top; y < H; y++)
    for (let x = 0; x < W; x++) {
      const yy = y - top;
      const out = yy >= r + 6 ? x >= cx - r - 6 && x < cx + r + 6 : (x + 0.5 - cx) ** 2 + (yy + 0.5 - (r + 6)) ** 2 <= (r + 6) ** 2;
      const inn = yy >= r + 6 ? x >= cx - r && x < cx + r : (x + 0.5 - cx) ** 2 + (yy + 0.5 - (r + 6)) ** 2 <= r * r;
      if (out && !inn) {
        const block = Math.floor(Math.atan2(yy - r - 6, x - cx) * 4) % 2;
        base.p(x, y, tone(stone, 2.3 + (x < cx - r - 3 ? 0.8 : 0) - (x > cx + r + 3 ? 0.8 : 0) + block * 0.4 + (y > H - 4 ? -0.6 : 0), x, y));
      }
    }
  // keystone with a gilt mark
  base.fill(cx - 3, top, 6, 7, stone, () => 3);
  base.p(cx, top + 3, hex('#e8c050'));
  // runes on the jambs
  for (let y = top + r + 10; y < H - 6; y += 6) {
    base.e(Math.round(cx - r - 3), y, hex('#c8a8ff'), hex('#6a5a8a'));
    base.e(Math.round(cx + r + 2), y + 3, hex('#c8a8ff'), hex('#6a5a8a'));
  }
  base.outline(hex('#120e18'), 0.5);
  return {
    fps: 10,
    frames: frames(16, (f) => {
      const s = spr(W, H);
      s.blit(base, 0, 0);
      const t = (f / 16) * Math.PI * 2;
      const cy = top + r + 6 + 8;
      for (let y = top; y < H - 2; y++)
        for (let x = 0; x < W; x++) {
          const yy = y - top;
          const inn = yy >= r + 6 ? x >= cx - r && x < cx + r : (x + 0.5 - cx) ** 2 + (yy + 0.5 - (r + 6)) ** 2 <= r * r;
          if (!inn || s.has(x, y)) continue;
          const dx = x + 0.5 - cx;
          const dy = (y + 0.5 - cy) * 0.8;
          const d = Math.sqrt(dx * dx + dy * dy);
          const a = Math.atan2(dy, dx);
          const swirl = Math.sin(a * 3 - d * 0.35 + t * 1) * 0.5 + 0.5;
          const v = 1.2 + swirl * 1.6 + Math.max(0, 1 - d / 10) * 1.6;
          const m = swirl > 0.6 ? mat('#c8a0ff') : mat('#7a5ae0');
          s.e(x, y, tone(m, v, x, y), tone(m, v - 1, x, y));
        }
      // motes drifting outward
      for (let k = 0; k < 6; k++) {
        const a = t + k * 1.05;
        const d = ((f + k * 3) % 16) * 1.1;
        s.e(Math.round(cx + Math.cos(a) * d), Math.round(cy + Math.sin(a) * d * 0.8), hex('#ffffff'));
      }
      return s;
    }),
  };
}

/** Minerva's perch: a brass stand with the owl (blinks, turns her head). */
function perch(c: PC): PropArt {
  const owl = c.p.opts?.owl !== false;
  const brass = mat('#b88a4a');
  const feather = mat('#8a7458');
  const pale = mat('#ddd0b4');
  const dark = mat('#5a4a3a');
  return {
    fps: 1.5,
    frames: frames(8, (f) => {
      const s = spr(28, 54);
      // brass stand with a curved crossbar
      s.fill(13, 24, 2, 28, brass, (x) => (x === 13 ? 3.2 : 2));
      s.ellipse(14, 52, 7, 2, (x, y) => tone(brass, 2.4 + (x < 13 ? 0.6 : 0), x, y));
      for (let x = 4; x <= 24; x++) {
        const y = 24 - Math.round(Math.sin(((x - 4) / 20) * Math.PI) * 1.5);
        s.p(x, y, tone(brass, 3, 0, 0));
        s.p(x, y + 1, tone(brass, 1.8, 0, 0));
      }
      if (owl) {
        const look = f === 3 ? -1 : f === 6 ? 1 : 0;
        const blink = f === 1 || f === 5;
        // body with barred breast and folded wings
        s.ellipse(14, 15, 8, 9.5, (x, y) => tone(feather, 2.2 + (x < 13 ? 0.7 : -0.3) - (y - 6) * 0.04 + (((x + y * 2) % 5) === 0 ? -0.5 : 0), x, y));
        s.ellipse(14, 17, 5, 6.5, (x, y) => tone(pale, 2.4 + ((y % 3) === 0 ? -0.6 : 0.2) + (x < 13 ? 0.3 : 0), x, y));
        s.ellipse(8, 16, 2.5, 6.5, (x, y) => tone(dark, 2.2 + (y % 3 === 0 ? 0.6 : 0), x, y));
        s.ellipse(20, 16, 2.5, 6.5, (x, y) => tone(dark, 1.8 + (y % 3 === 0 ? 0.6 : 0), x, y));
        // head, ear tufts, facial discs
        s.ellipse(14 + look, 5.5, 7, 5.5, (x, y) => tone(feather, 2.4 + (x < 13 ? 0.6 : -0.2), x, y));
        s.p(8 + look, 0, tone(feather, 2.4, 0, 0));
        s.p(9 + look, 1, tone(feather, 2.2, 0, 0));
        s.p(20 + look, 0, tone(feather, 2.2, 0, 0));
        s.p(19 + look, 1, tone(feather, 2, 0, 0));
        s.ellipse(11 + look, 6, 3, 3, (x, y) => tone(pale, 3, x, y));
        s.ellipse(17 + look, 6, 3, 3, (x, y) => tone(pale, 2.8, x, y));
        if (blink) {
          s.hl(10 + look, 12 + look, 6, tone(feather, 1.2, 0, 0));
          s.hl(16 + look, 18 + look, 6, tone(feather, 1.2, 0, 0));
        } else {
          for (const ex of [11, 17]) {
            s.e(ex + look, 6, hex('#ffc840'), hex('#c89020'));
            s.e(ex - 1 + look, 6, hex('#ffd860'), hex('#d8a030'));
            s.p(ex + look, 5, hex('#1a1420'));
          }
        }
        s.p(14 + look, 8, hex('#d8a040'));
        s.p(14 + look, 9, hex('#a87828'));
        for (const tx of [11, 16]) {
          s.p(tx, 24, hex('#d8a040'));
          s.p(tx + 1, 24, hex('#d8a040'));
        }
      }
      s.outline(hex('#140e10'), 0.5);
      return s;
    }),
  };
}

function bookStack(c: PC): PropArt {
  const s = spr(16, 24);
  let y = 23;
  for (let i = 0; i < 6 + Math.floor(c.R.next() * 4); i++) {
    const w = 9 + Math.floor(c.R.next() * 5);
    const x = 1 + Math.floor(c.R.next() * (14 - w));
    const m = mat(SPINES[Math.floor(c.R.next() * SPINES.length)]);
    s.fill(x, y - 2, w, 2, m, (xx, yy) => 2.2 + (yy === y - 2 ? 0.8 : 0) + (xx === x ? 0.4 : 0));
    s.p(x + w - 1, y - 1, hex('#ece4d0'));
    y -= 2;
  }
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

function mapChest(c: PC): PropArt {
  const s = spr(34, 22);
  const wood = mat('#5a3424');
  s.fill(1, 2, 32, 6, wood, (x, y) => 2.6 + (y === 2 ? 0.8 : 0));
  s.fill(1, 8, 32, 14, wood, (x, y) => 1.8 + ((y - 8) % 4 === 0 ? 0.8 : 0) + (x === 1 ? 0.5 : 0));
  for (let y = 10; y < 22; y += 4) s.p(17, y, hex('#d8b048'));
  s.fill(5, 0, 20, 4, mat('#d8c8a0'), (x) => 2.6 + (x % 4 === 0 ? -0.4 : 0));
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

function labBench(c: PC): PropArt {
  const s = spr(52, 36);
  const top = mat('#4a5058');
  s.fill(1, 14, 50, 6, top, (x, y) => 2.6 + (y === 14 ? 0.8 : 0));
  s.fill(1, 20, 50, 14, mat('#3a3a40'), (x, y) => 1.6 + ((x - 1) % 12 === 0 ? 0.6 : 0));
  // lightbox (emissive) with a document on it
  for (let y = 9; y < 15; y++) for (let x = 4; x < 18; x++) s.e(x, y, tone(mat('#d8f0ff'), 3.4 - (y - 9) * 0.1, x, y), tone(mat('#8aa0b0'), 2.4, x, y));
  s.fill(7, 10, 8, 4, mat('#c8a870'), () => 2.2);
  for (let x = 7; x < 15; x++) for (let y = 10; y < 14; y++) s.noE(x, y);
  // microscope
  s.fill(24, 4, 3, 10, mat('#2a2a30'), (x) => (x === 24 ? 2.6 : 1.4));
  s.line(25, 4, 29, 1, hex('#3a3a40'));
  s.rect(22, 12, 7, 2, hex('#2a2a30'));
  // specimen jars
  for (let i = 0; i < 4; i++) {
    const x = 34 + i * 4;
    s.fill(x, 7, 3, 7, mat('#6a9a8a'), (xx, y) => 2.2 + (xx === x ? 0.8 : 0) + (y === 7 ? 0.6 : 0));
  }
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

function smallGlobe(c: PC): PropArt {
  const s = spr(16, 28);
  const brass = mat('#b88a4a');
  s.fill(7, 16, 2, 10, brass, () => 2.6);
  s.ellipse(8, 27, 5, 1.5, (x, y) => tone(brass, 2.4, x, y));
  s.disc(8, 10, 6, (x, y) => tone(vn(x * 2, y * 2, 3, 7) > 0.55 ? mat('#c8b070') : mat('#4a7a9a'), 2.4 + (x < 7 ? 0.7 : -0.3) - (y - 4) * 0.05, x, y));
  for (let a = 0; a < Math.PI; a += 0.08) s.p(Math.round(8 + Math.cos(a + 1.6) * 7.5), Math.round(10 + Math.sin(a + 1.6) * 7.5), tone(brass, 2.8, 0, 0));
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

function seminarChairs(c: PC): PropArt {
  const s = spr(66, 40);
  const wood = mat('#5a3424');
  const seat = mat('#3a4a6a');
  // low round table
  s.ellipse(33, 24, 12, 5, (x, y) => tone(wood, 2.6 + (y < 24 ? 0.6 : 0), x, y));
  s.fill(31, 28, 4, 6, wood, () => 1.6);
  s.fill(26, 20, 6, 4, mat('#ece4d0'), () => 2.8);
  s.fill(36, 21, 5, 3, mat('#7a2a2a'), () => 2.2);
  // chairs in an arc
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (1.1 + (i / 4) * 0.8);
    const x = Math.round(33 + Math.cos(a) * 27);
    const y = Math.round(26 + Math.sin(a) * 14);
    s.fill(x - 5, y - 8, 10, 6, seat, (xx, yy) => 2.4 + (yy === y - 8 ? 0.8 : 0) + (xx === x - 5 ? 0.4 : 0));
    s.fill(x - 5, y - 2, 10, 3, seat, () => 2.8);
    s.fill(x - 4, y + 1, 2, 4, wood, () => 1.6);
    s.fill(x + 2, y + 1, 2, 4, wood, () => 1.4);
  }
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

function readingTable(c: PC): PropArt {
  const s = spr(52, 30);
  const wood = mat('#5a3424');
  s.fill(1, 10, 50, 10, wood, (x, y) => 2.4 + (y === 10 ? 0.9 : 0) + (vn(x * 2, y * 0.5, 6, 2) - 0.5) * 0.4);
  s.fill(1, 20, 50, 4, wood, () => 1.6);
  s.fill(3, 24, 3, 6, wood, () => 1.6);
  s.fill(46, 24, 3, 6, wood, () => 1.4);
  for (const lx of [12, 38]) {
    s.rect(lx, 4, 2, 7, hex('#b88a4a'));
    for (let x = lx - 4; x < lx + 6; x++) s.p(x, 3, tone(mat('#2a5a3a'), 2.6 - (x - lx) * 0.1, x, 3));
    for (let x = lx - 3; x < lx + 5; x++) s.e(x, 4, hex('#fff0c0'));
  }
  s.fill(20, 12, 10, 5, mat('#ece4d0'), (x) => 2.8 + (x === 25 ? -0.8 : 0));
  s.outline(hex('#140e10'), 0.5);
  return { fps: 0, frames: [s] };
}

/* ------------------------------- dispatcher -------------------------------- */

export function paintProp(p: PropDef, kit: StyleId, time: TimeOfDay, mapSeed: number): PropArt {
  const ext = EXT_PROPS[p.kind];
  if (ext) return ext(p, kit, time, mapSeed);
  const seed = (p.seed ?? 0) * 7919 + Math.round(p.x * 31) * 131 + Math.round(p.y * 31) * 977 + mapSeed;
  const meta = propMeta(p.kind);
  const c: PC = { p, R: rng(seed), seed, night: time !== 'day', time, kit: p.kit ?? kit, fw: meta.fw, fd: meta.fd };
  switch (p.kind) {
    case 'palm':
      return palm(c);
    case 'tree':
    case 'cypress':
    case 'pine':
    case 'shrub':
    case 'baobab':
      return tree(c, p.kind);
    case 'pot-plant': {
      const a = tree(c, 'shrub');
      for (const f of a.frames) f.fill(5, f.h - 5, 8, 5, mat('#9a5a3a'), (x, y) => 2.2 + (x === 5 ? 0.7 : 0) + (y === f.h - 5 ? 0.8 : 0));
      return a;
    }
    case 'reeds':
      return reeds(c);
    case 'tuft':
    case 'flowers':
      return decal(c, p.kind);
    case 'lamp-post':
    case 'paper-lantern':
    case 'gas-lamp':
    case 'street-lamp':
      return lampPost(c, p.kind);
    case 'lamp-bracket':
      return bracketLamp(c);
    case 'torch':
    case 'brazier':
    case 'hearth':
    case 'candles':
    case 'candelabra':
      return fire(c, p.kind);
    case 'floor-lamp':
      return floorLamp(c);
    case 'stall':
      return stall(c);
    case 'sacks':
      return sacks(c);
    case 'jars':
    case 'amphora':
      return jars(c, p.kind);
    case 'bale':
      return bale(c);
    case 'crate':
    case 'barrel':
    case 'basket':
      return crate(c, p.kind);
    case 'scales':
      return scales(c);
    case 'cart':
      return cart(c);
    case 'bench':
      return bench(c);
    case 'rug':
    case 'mat':
      return rug(c, p.kind);
    case 'well':
      return well(c);
    case 'ladder':
      return ladder(c);
    case 'scribe-stall':
      return scribeStall(c);
    case 'mooring-post':
      return mooring(c);
    case 'boat':
      return boat(c);
    case 'hide-rack':
      return hideRack(c);
    case 'bone-pile':
      return bonePile(c);
    case 'oven':
      return oven(c);
    case 'crane':
      return crane(c);
    case 'kiosk':
      return kiosk(c);
    case 'flagpole':
      return flagpole(c);
    case 'chimney':
      return chimneyStack(c);
    case 'bookcase':
      return bookcase(c);
    case 'desk':
      return desk(c);
    case 'chair':
    case 'armchair':
      return chair(c, p.kind);
    case 'atlas-table':
      return atlasTable(c);
    case 'lectern':
      return lectern(c);
    case 'chalkboard':
      return chalkboard(c);
    case 'portal':
      return portal(c);
    case 'perch':
      return perch(c);
    case 'book-stack':
      return bookStack(c);
    case 'map-chest':
      return mapChest(c);
    case 'lab-bench':
      return labBench(c);
    case 'globe':
      return smallGlobe(c);
    case 'seminar-chairs':
      return seminarChairs(c);
    case 'reading-table':
      return readingTable(c);
    default:
      return simple(c, p.kind);
  }
}

export type { RGB };
