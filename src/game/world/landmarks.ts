import { PixBuf } from '../engine/pixbuf';
import { RGB, shade, mix, bayer } from '../engine/color';
import { rng } from '../engine/rng';

/**
 * Landmark painters. Each draws a silhouette-with-light at (x, gy) where gy is
 * the ground line of the layer it sits on. `pal.lit` faces the light source,
 * `pal.dark` faces away; `pal.accent` is for gleams, windows and fire.
 */
export interface LPal {
  base: RGB;
  lit: RGB;
  dark: RGB;
  accent: RGB;
  /** -1: light from the left, +1: from the right */
  light: -1 | 1;
}

export type LandmarkKind =
  | 'pyramid'
  | 'obelisk'
  | 'palm'
  | 'acacia'
  | 'milkwood'
  | 'cypress'
  | 'pine'
  | 'broadleaf'
  | 'tpillar'
  | 'mudhouses'
  | 'temple'
  | 'aqueduct'
  | 'dome'
  | 'caravanserai'
  | 'ger'
  | 'templo'
  | 'tower'
  | 'hall'
  | 'fortress'
  | 'galleon'
  | 'factory'
  | 'chimney'
  | 'terrace'
  | 'ruin'
  | 'bookshelf'
  | 'window'
  | 'column'
  | 'lectern'
  | 'standing-stones'
  | 'reeds'
  | 'rock'
  | 'chinampa'
  | 'causeway'
  | 'crane'
  | 'lamp-post'
  | 'tent'
  | 'cave';

function litSide(pal: LPal, left: boolean): RGB {
  return (pal.light === -1) === left ? pal.lit : pal.dark;
}

export function paintLandmark(b: PixBuf, kind: LandmarkKind, x: number, gy: number, s: number, pal: LPal, seed: number) {
  const R = rng(seed);
  x = Math.round(x);
  gy = Math.round(gy);
  switch (kind) {
    case 'pyramid': {
      const h = Math.round(s);
      const w = Math.round(h * 1.6);
      for (let y = 0; y < h; y++) {
        const half = (w / 2) * (y / h);
        const yy = gy - h + y;
        for (let xx = Math.round(x - half); xx <= Math.round(x + half); xx++) {
          const left = xx < x;
          let c = litSide(pal, left);
          // courses of stone
          if (y % 3 === 2 && bayer(xx, yy) < 0.5) c = shade(c, -1);
          b.px(xx, yy, c);
        }
      }
      // capstone gleam on lit edge
      b.px(x, gy - h, pal.accent);
      b.px(x + pal.light, gy - h + 1, pal.accent);
      break;
    }
    case 'obelisk': {
      const h = Math.round(s);
      for (let y = 0; y < h; y++) {
        const half = 2 - Math.floor((y / h) * 1.2);
        for (let xx = -half; xx <= half; xx++) b.px(x + xx, gy - y, litSide(pal, xx < 0));
      }
      b.px(x, gy - h - 1, pal.accent);
      b.px(x, gy - h, pal.accent);
      break;
    }
    case 'palm': {
      const h = Math.round(s);
      const lean = R.range(-0.35, 0.35);
      let tx = x;
      for (let y = 0; y < h; y++) {
        tx = x + Math.round(lean * y + Math.sin(y / h * 2) * lean * 4);
        b.px(tx, gy - y, y % 3 === 0 ? pal.dark : pal.base);
        b.px(tx + 1, gy - y, pal.dark);
      }
      const topY = gy - h;
      const fronds = 7;
      for (let f = 0; f < fronds; f++) {
        const ang = Math.PI + (f / (fronds - 1)) * Math.PI + R.range(-0.15, 0.15);
        const len = h * R.range(0.38, 0.55);
        for (let i = 0; i < len; i++) {
          const t = i / len;
          const fx = tx + Math.cos(ang) * i;
          const fy = topY + Math.sin(ang) * i * 0.55 + t * t * len * 0.7;
          b.px(fx, fy, t < 0.5 ? pal.base : pal.dark);
          if (i % 2 === 0 && t > 0.2) b.px(fx, fy + 1, pal.dark);
        }
      }
      b.px(tx, topY, pal.lit);
      break;
    }
    case 'acacia':
    case 'milkwood': {
      const h = Math.round(s);
      const flat = kind === 'acacia';
      for (let y = 0; y < h * 0.55; y++) b.px(x + Math.round(Math.sin(y * 0.3) * 0.8), gy - y, pal.dark);
      const cy = gy - h * 0.7;
      const cw = flat ? h * 1.1 : h * 0.7;
      const ch = flat ? h * 0.22 : h * 0.45;
      for (let i = 0; i < 9; i++) {
        const px = x + R.range(-cw / 2, cw / 2);
        const py = cy + R.range(-ch / 2, ch / 2);
        const r = R.range(ch * 0.5, ch * 0.9);
        for (let yy = Math.floor(py - r); yy <= py + r; yy++)
          for (let xx = Math.floor(px - r * 1.4); xx <= px + r * 1.4; xx++) {
            const d = ((xx - px) / 1.4) ** 2 + (yy - py) ** 2;
            if (d > r * r) continue;
            const top = yy < py - r * 0.3;
            b.px(xx, yy, top ? ((xx < px) === (pal.light < 0) ? pal.lit : pal.base) : pal.dark);
          }
      }
      break;
    }
    case 'cypress': {
      const h = Math.round(s);
      for (let y = 0; y < h; y++) {
        const t = y / h;
        const half = Math.max(0.5, Math.sin(Math.min(1, t * 1.25) * Math.PI) * h * 0.11 * (1 - t * 0.3));
        for (let xx = Math.round(-half); xx <= Math.round(half); xx++) {
          const c = xx * -pal.light > half * 0.2 ? pal.lit : xx * pal.light > 0 ? pal.dark : pal.base;
          b.px(x + xx, gy - y, bayer(x + xx, gy - y) < 0.12 ? pal.dark : c);
        }
      }
      break;
    }
    case 'pine': {
      // ink-painting pine: crooked 2px trunk, branches ending in flat foliage pads
      const h = Math.round(s);
      let tx = x;
      const pads: [number, number, number][] = [];
      for (let y = 0; y < h; y++) {
        if (y > 2 && R.chance(0.18)) tx += R.pick([-1, 1]);
        b.px(tx, gy - y, pal.dark);
        if (h > 12 && y < h * 0.7) b.px(tx + 1, gy - y, pal.dark);
      }
      const nb = Math.max(2, Math.round(h / 9));
      for (let i = 0; i < nb; i++) {
        const by = gy - Math.round(h * (0.45 + (0.5 * i) / nb));
        const dir = i % 2 ? 1 : -1;
        const len = Math.round(h * R.range(0.15, 0.32));
        let bx = tx;
        let yy = by;
        for (let k = 0; k < len; k++) {
          bx += dir;
          if (k % 3 === 2) yy -= 1;
          b.px(bx, yy, pal.dark);
        }
        pads.push([bx, yy, Math.max(4, Math.round(h * R.range(0.18, 0.3)))]);
      }
      pads.push([tx, gy - h, Math.max(4, Math.round(h * 0.26))]);
      for (const [px, py, pw] of pads) {
        const ph = Math.max(2, Math.round(pw * 0.38));
        for (let yy = -ph; yy <= 1; yy++)
          for (let xx = -pw; xx <= pw; xx++) {
            const e = (xx / pw) ** 2 + ((yy + ph / 2) / (ph / 2 + 1)) ** 2;
            if (e > 1) continue;
            const top = yy <= -ph + 1;
            b.px(px + xx, py + yy, top ? pal.base : pal.dark);
          }
      }
      break;
    }
    case 'broadleaf': {
      const h = Math.round(s);
      for (let y = 0; y < h * 0.5; y++) b.px(x, gy - y, pal.dark);
      const cy = gy - h * 0.65;
      for (let i = 0; i < 12; i++) {
        const px = x + R.range(-h * 0.3, h * 0.3);
        const py = cy + R.range(-h * 0.25, h * 0.2);
        const r = R.range(h * 0.12, h * 0.22);
        for (let yy = Math.floor(py - r); yy <= py + r; yy++)
          for (let xx = Math.floor(px - r); xx <= px + r; xx++) {
            if ((xx - px) ** 2 + (yy - py) ** 2 > r * r) continue;
            const lit = (xx - px) * pal.light < 0 && yy < py;
            b.px(xx, yy, lit ? pal.lit : yy > py + r * 0.3 ? pal.dark : pal.base);
          }
      }
      break;
    }
    case 'tpillar': {
      // Göbekli Tepe T-shaped pillar with a carved animal relief
      const h = Math.round(s);
      const sw = Math.max(3, Math.round(h * 0.22));
      for (let y = 0; y < h * 0.8; y++)
        for (let xx = -sw / 2; xx < sw / 2; xx++) b.px(x + xx, gy - y, litSide(pal, xx < 0));
      const capW = Math.round(h * 0.6);
      const capH = Math.max(2, Math.round(h * 0.2));
      for (let y = 0; y < capH; y++)
        for (let xx = -Math.round(capW * 0.25); xx < Math.round(capW * 0.75); xx++)
          b.px(x + xx, gy - Math.round(h * 0.8) - y, y === capH - 1 ? pal.lit : litSide(pal, xx < 0));
      // relief: arms + belt
      b.hline(x - sw / 2, x + sw / 2 - 1, gy - Math.round(h * 0.45), pal.dark);
      if (h > 14) {
        b.px(x - 1, gy - Math.round(h * 0.6), pal.dark);
        b.px(x, gy - Math.round(h * 0.62), pal.dark);
        b.px(x + 1, gy - Math.round(h * 0.6), pal.dark);
      }
      break;
    }
    case 'mudhouses': {
      const n = Math.max(3, Math.round(s / 8));
      let cx = x - Math.round((n * s) / 6);
      for (let i = 0; i < n; i++) {
        const w = R.int(Math.round(s * 0.35), Math.round(s * 0.55));
        const h = R.int(Math.round(s * 0.25), Math.round(s * 0.45));
        b.rect(cx, gy - h, w, h, pal.base);
        b.rect(cx + (pal.light < 0 ? w - 2 : 0), gy - h, 2, h, pal.dark);
        b.hline(cx, cx + w - 1, gy - h, pal.lit);
        // roof hatch + ladder
        if (R.chance(0.6)) {
          const lx = cx + R.int(2, Math.max(3, w - 3));
          b.px(lx, gy - h - 1, pal.dark);
          b.px(lx, gy - h - 2, pal.dark);
          b.px(lx + 2, gy - h - 1, pal.dark);
          b.px(lx + 2, gy - h - 2, pal.dark);
          b.px(lx + 1, gy - h - 2, pal.dark);
        }
        cx += w - 1;
      }
      break;
    }
    case 'temple': {
      const w = Math.round(s);
      const h = Math.round(s * 0.55);
      const L = x - Math.round(w / 2);
      // steps
      for (let i = 0; i < 3; i++) b.rect(L - 3 + i, gy - 1 - i, w + 6 - i * 2, 1, i === 2 ? pal.lit : pal.base);
      // columns
      const nc = Math.max(4, Math.round(w / 6));
      for (let c = 0; c < nc; c++) {
        const cx = L + Math.round((c * (w - 2)) / (nc - 1));
        for (let y = 3; y < h - 3; y++) {
          b.px(cx, gy - y, pal.lit);
          b.px(cx + 1, gy - y, pal.base);
          b.px(cx + 2, gy - y, pal.dark);
        }
      }
      // entablature
      b.rect(L - 1, gy - h + 1, w + 3, 3, pal.base);
      b.hline(L - 1, L + w + 1, gy - h + 1, pal.lit);
      // pediment
      const ph = Math.round(w * 0.16);
      for (let y = 0; y < ph; y++) {
        const half = ((w + 4) / 2) * (1 - y / ph);
        b.hline(x - half, x + half, gy - h - y, y === 0 ? pal.dark : pal.base);
      }
      b.line(x - (w + 4) / 2, gy - h, x, gy - h - ph, pal.lit);
      break;
    }
    case 'aqueduct': {
      const span = Math.round(s);
      const h = Math.round(s * 0.9);
      const arches = 4;
      const aw = span / arches;
      for (let tier = 0; tier < 2; tier++) {
        const ty = gy - tier * Math.round(h / 2);
        const th = Math.round(h / 2);
        for (let xx = 0; xx < span; xx++) {
          const ax = (xx % aw) / aw;
          const archTop = th * 0.32;
          const inArch = ax > 0.18 && ax < 0.82 && Math.hypot((ax - 0.5) * aw, 0) < aw * 0.32;
          for (let y = 0; y < th; y++) {
            const yy = ty - y;
            const hole =
              ax > 0.18 && ax < 0.82 && (y < th - archTop - aw * 0.32 || Math.hypot((ax - 0.5) * aw, y - (th - archTop - aw * 0.32)) < aw * 0.32) && y < th - 3;
            if (hole) continue;
            const c = y >= th - 2 ? pal.lit : ax < 0.18 ? litSide(pal, true) : ax > 0.82 ? litSide(pal, false) : pal.base;
            b.px(x + xx, yy, c);
          }
          void inArch;
        }
      }
      break;
    }
    case 'dome': {
      const r = Math.round(s * 0.35);
      const drumH = Math.round(s * 0.25);
      const cx = x;
      b.rect(cx - r - 2, gy - drumH, r * 2 + 5, drumH, pal.base);
      b.rect(cx + (pal.light < 0 ? r : -r - 2), gy - drumH, 3, drumH, pal.dark);
      for (let y = 0; y <= r; y++)
        for (let xx = -r; xx <= r; xx++) {
          if (xx * xx + y * y > r * r) continue;
          const lit = xx * pal.light < -r * 0.2;
          b.px(cx + xx, gy - drumH - y, lit ? pal.lit : xx * pal.light > r * 0.3 ? pal.dark : pal.base);
        }
      b.px(cx, gy - drumH - r - 1, pal.accent);
      b.px(cx, gy - drumH - r - 2, pal.accent);
      // minaret
      const mx = cx + Math.round(r * 1.9);
      const mh = Math.round(s * 1.1);
      b.rect(mx - 1, gy - mh, 3, mh, pal.base);
      b.vline(mx + (pal.light < 0 ? 1 : -1), gy - mh, gy, pal.dark);
      b.rect(mx - 2, gy - Math.round(mh * 0.75), 5, 1, pal.lit);
      b.px(mx, gy - mh - 1, pal.base);
      b.px(mx, gy - mh - 2, pal.accent);
      // windows glowing
      for (let i = 0; i < 3; i++) b.px(cx - r + 2 + i * r * 0.8, gy - Math.round(drumH / 2), pal.accent);
      break;
    }
    case 'caravanserai': {
      const w = Math.round(s * 2);
      const h = Math.round(s * 0.45);
      const L = x - Math.round(w / 2);
      b.rect(L, gy - h, w, h, pal.base);
      b.hline(L, L + w - 1, gy - h, pal.lit);
      for (let i = 0; i < w; i += 4) b.px(L + i, gy - h - 1, pal.base);
      // gate arch
      const gw = Math.round(h * 0.7);
      for (let y = 0; y < h - 2; y++)
        for (let xx = -gw / 2; xx < gw / 2; xx++) {
          const top = h - 2 - gw / 2;
          if (y < top || Math.hypot(xx, y - top) < gw / 2) b.px(x + xx, gy - y, shade(pal.dark, -1));
        }
      // lit doorway glow
      b.rect(x - 1, gy - 3, 2, 3, pal.accent);
      // towers
      b.rect(L - 2, gy - h - 3, 4, h + 3, pal.dark);
      b.rect(L + w - 2, gy - h - 3, 4, h + 3, pal.dark);
      break;
    }
    case 'ger': {
      const w = Math.round(s);
      const h = Math.round(s * 0.45);
      const L = x - Math.round(w / 2);
      for (let xx = 0; xx < w; xx++) for (let y = 0; y < h; y++) b.px(L + xx, gy - y, xx < w / 2 === pal.light < 0 ? pal.lit : pal.base);
      const rh = Math.round(s * 0.28);
      for (let y = 0; y < rh; y++) {
        const half = (w / 2 + 1) * (1 - (y / rh) ** 1.4);
        b.hline(x - half, x + half, gy - h - y, y < 2 ? pal.dark : pal.base);
      }
      // bands
      b.hline(L, L + w - 1, gy - Math.round(h * 0.6), pal.dark);
      // door
      b.rect(x - 1, gy - Math.round(h * 0.7), 3, Math.round(h * 0.7), pal.accent);
      break;
    }
    case 'templo': {
      // twin-shrine stepped pyramid (Templo Mayor, Tenochtitlan)
      const w = Math.round(s * 1.3);
      const h = Math.round(s * 0.7);
      const tiers = 4;
      for (let t = 0; t < tiers; t++) {
        const tw = w - t * Math.round(w / (tiers + 2));
        const th = Math.round(h / tiers);
        const ty = gy - t * th;
        for (let y = 0; y < th; y++) {
          const inset = Math.round(y * 0.4);
          for (let xx = -tw / 2 + inset; xx <= tw / 2 - inset; xx++)
            b.px(x + xx, ty - y, y === th - 1 ? pal.lit : litSide(pal, xx < 0));
        }
      }
      // twin staircases
      const sy = gy - h;
      for (let y = 0; y < h; y++) {
        b.px(x - 3, gy - y, y % 2 ? pal.lit : pal.base);
        b.px(x + 3, gy - y, y % 2 ? pal.lit : pal.base);
      }
      // shrines
      const sw = Math.round(w * 0.18);
      for (const [dx, col] of [[-1, pal.accent], [1, shade(pal.accent, 1)]] as [number, RGB][]) {
        const sx = x + dx * Math.round(w * 0.14);
        b.rect(sx - sw / 2, sy - sw, sw, sw, pal.base);
        b.rect(sx - sw / 2, sy - sw - 2, sw, 2, col);
        b.rect(sx - 1, sy - Math.round(sw * 0.6), 2, Math.round(sw * 0.6), pal.dark);
      }
      break;
    }
    case 'tower':
    case 'hall': {
      // timber hall/tower on a rammed-earth base, gently hipped roof
      const w = Math.round(s * (kind === 'tower' ? 0.6 : 1.2));
      const h = Math.round(s * (kind === 'tower' ? 1.0 : 0.45));
      const L = x - Math.round(w / 2);
      b.rect(L - 2, gy - Math.round(h * 0.3), w + 4, Math.round(h * 0.3), pal.dark);
      b.rect(L, gy - h, w, h - Math.round(h * 0.3), pal.base);
      for (let i = 0; i < w; i += 3) b.vline(L + i, gy - h, gy - Math.round(h * 0.3), pal.dark);
      const rh = Math.max(3, Math.round(w * 0.3));
      for (let y = 0; y < rh; y++) {
        const half = w / 2 + 4 - y * ((w / 2 + 2) / rh);
        const sag = y === 0 ? 1 : 0;
        b.hline(x - half - sag, x + half + sag, gy - h - y, y === 0 ? pal.dark : y === rh - 1 ? pal.lit : pal.base);
      }
      b.px(x - (w / 2 + 5), gy - h + 1, pal.dark);
      b.px(x + (w / 2 + 5), gy - h + 1, pal.dark);
      // lit window
      b.rect(x - 1, gy - Math.round(h * 0.6), 2, 2, pal.accent);
      break;
    }
    case 'fortress': {
      const w = Math.round(s * 1.6);
      const h = Math.round(s * 0.45);
      const L = x - Math.round(w / 2);
      b.rect(L, gy - h, w, h, pal.base);
      for (let i = 0; i < w; i += 4) b.rect(L + i, gy - h - 2, 2, 2, pal.base);
      b.hline(L, L + w, gy - h, pal.lit);
      const tw = Math.round(s * 0.35);
      b.rect(L - 2, gy - h - Math.round(s * 0.3), tw, h + Math.round(s * 0.3), pal.base);
      b.rect(L - 2 + (pal.light < 0 ? tw - 2 : 0), gy - h - Math.round(s * 0.3), 2, h + Math.round(s * 0.3), pal.dark);
      for (let i = 0; i < 4; i++) b.px(L + 6 + i * Math.round(w / 5), gy - Math.round(h / 2), pal.accent);
      break;
    }
    case 'galleon': {
      const L = Math.round(s);
      const hullH = Math.round(L * 0.22);
      for (let xx = 0; xx < L; xx++) {
        const t = xx / L;
        const top = Math.round((t < 0.2 ? (0.2 - t) * 12 : t > 0.85 ? (t - 0.85) * 18 : 0) * (L / 40));
        const bot = Math.round(hullH * (1 - Math.abs(t - 0.5) * 0.6));
        for (let y = -top; y < bot; y++) b.px(x - L / 2 + xx, gy - hullH + y, y < -top + 1 ? pal.lit : y > bot - 3 ? pal.dark : pal.base);
      }
      b.hline(x - L / 2 + 2, x + L / 2 - 2, gy - hullH + 2, pal.accent);
      // masts & sails
      const masts = [0.3, 0.55, 0.78];
      masts.forEach((m, i) => {
        const mx = Math.round(x - L / 2 + m * L);
        const mh = Math.round(L * (i === 1 ? 0.9 : 0.72));
        b.vline(mx, gy - hullH - mh, gy - hullH, pal.dark);
        for (let k = 0; k < 2; k++) {
          const sy = gy - hullH - mh + 3 + k * Math.round(mh * 0.42);
          const sh = Math.round(mh * 0.34);
          const sw = Math.round(L * 0.13) - k;
          for (let y = 0; y < sh; y++) {
            const bulge = Math.round(Math.sin((y / sh) * Math.PI) * 2);
            for (let xx = -sw - bulge; xx <= sw + bulge; xx++) b.px(mx + xx, sy + y, xx * pal.light < 0 ? pal.lit : shade(pal.lit, -1));
          }
          b.hline(mx - sw - 1, mx + sw + 1, sy - 1, pal.dark);
        }
      });
      b.line(x + L / 2, gy - hullH - 2, x + L / 2 + Math.round(L * 0.18), gy - hullH - Math.round(L * 0.25), pal.dark);
      break;
    }
    case 'factory': {
      const w = Math.round(s * 1.5);
      const h = Math.round(s * 0.5);
      const L = x - Math.round(w / 2);
      b.rect(L, gy - h, w, h, pal.base);
      // sawtooth roof
      for (let i = 0; i < w; i++) {
        const t = i % 8;
        const rh = t < 6 ? Math.round(t * 0.7) : Math.round((8 - t) * 2);
        b.vline(L + i, gy - h - rh, gy - h, pal.base);
      }
      // lit windows
      for (let r = 0; r < 2; r++)
        for (let i = 2; i < w - 2; i += 4)
          if (R.chance(0.75)) {
            const c = R.chance(0.3) ? shade(pal.accent, 1) : pal.accent;
            b.rect(L + i, gy - h + 3 + r * 6, 2, 3, c);
          }
      break;
    }
    case 'chimney': {
      const h = Math.round(s);
      for (let y = 0; y < h; y++) {
        const half = 2 + (y < h * 0.15 ? 1 : 0);
        for (let xx = -half; xx < half; xx++) b.px(x + xx, gy - y, xx < 0 === pal.light < 0 ? pal.base : pal.dark);
      }
      b.rect(x - 3, gy - h, 6, 2, pal.dark);
      b.px(x - 1, gy - h - 1, pal.accent);
      break;
    }
    case 'terrace': {
      const w = Math.round(s * 1.4);
      const h = Math.round(s * 0.6);
      const L = x - Math.round(w / 2);
      let cx = L;
      while (cx < L + w) {
        const hw = R.int(10, 16);
        const hh = h + R.int(-3, 3);
        b.rect(cx, gy - hh, hw, hh, pal.base);
        for (let y = 0; y < 4; y++) b.hline(cx - 1 + y, cx + hw - y, gy - hh - y, pal.dark);
        b.rect(cx + hw - 4, gy - hh - 7, 2, 4, pal.dark);
        for (let r = 0; r < 2; r++)
          for (let i = 2; i < hw - 2; i += 4) b.rect(cx + i, gy - hh + 3 + r * 6, 2, 3, R.chance(0.65) ? pal.accent : pal.dark);
        cx += hw;
      }
      break;
    }
    case 'ruin': {
      const w = Math.round(s * 0.8);
      const h = Math.round(s);
      const L = x - Math.round(w / 2);
      const tops: number[] = [];
      let th = h;
      for (let i = 0; i < w; i++) {
        th += R.int(-2, 2);
        th = Math.max(h * 0.4, Math.min(h, th));
        if (R.chance(0.08)) th -= R.int(3, 8);
        tops.push(th);
      }
      for (let i = 0; i < w; i++) for (let y = 0; y < tops[i]; y++) b.px(L + i, gy - y, i < 2 ? (pal.light < 0 ? pal.lit : pal.dark) : pal.base);
      // window holes
      for (let r = 0; r < 4; r++)
        for (let i = 3; i < w - 4; i += 6) {
          const wy = gy - 6 - r * 9;
          if (gy - wy + 5 > tops[i]) continue;
          const lit = R.chance(0.12);
          b.rect(L + i, wy - 4, 3, 5, lit ? pal.accent : shade(pal.dark, -1));
        }
      break;
    }
    case 'bookshelf': {
      const w = Math.round(s * 0.8);
      const h = Math.round(s);
      const L = x - Math.round(w / 2);
      b.rect(L, gy - h, w, h, pal.dark);
      b.rect(L + 1, gy - h + 1, w - 2, h - 2, shade(pal.dark, -1));
      const shelves = Math.max(3, Math.round(h / 9));
      const sh = (h - 2) / shelves;
      const bookCols: RGB[] = [hex2('#8a2f38'), hex2('#2f5a78'), hex2('#3a6a42'), hex2('#a8743a'), hex2('#5a3a6a'), hex2('#c09050')];
      for (let si = 0; si < shelves; si++) {
        const sy = Math.round(gy - h + 1 + si * sh);
        b.hline(L, L + w - 1, Math.round(sy + sh - 1), pal.base);
        let bx = L + 2;
        while (bx < L + w - 3) {
          const bw = R.int(1, 2);
          const bh = Math.round(sh - 2 - R.int(0, 2));
          const c = mix(R.pick(bookCols), pal.dark, 0.35);
          b.rect(bx, Math.round(sy + sh - 1 - bh), bw, bh, c);
          if (R.chance(0.3)) b.px(bx, Math.round(sy + sh - 1 - bh + 1), mix(c, pal.accent, 0.4));
          bx += bw + (R.chance(0.1) ? 2 : 0);
        }
      }
      b.vline(L, gy - h, gy, pal.base);
      b.vline(L + w - 1, gy - h, gy, pal.base);
      break;
    }
    case 'window': {
      // tall arched window with a moonlit night sky
      const w = Math.round(s * 0.45);
      const h = Math.round(s);
      const L = x - Math.round(w / 2);
      const sky1 = hex2('#1a2a5a');
      const sky2 = hex2('#3a5a9a');
      for (let y = 0; y < h; y++)
        for (let xx = 0; xx < w; xx++) {
          const ax = xx - w / 2 + 0.5;
          const archTop = w / 2;
          if (y < archTop && Math.hypot(ax, archTop - y) > w / 2) continue;
          const t = y / h;
          let c = bayer(L + xx, gy - h + y) < t ? sky2 : sky1;
          if (R.chance(0.02)) c = hex2('#e8f0ff');
          b.px(L + xx, gy - h + y, c);
        }
      // mullions
      b.vline(x, gy - h + Math.round(w / 2), gy, pal.dark);
      for (let y = gy - h + Math.round(w / 2) + 6; y < gy; y += 8) b.hline(L, L + w - 1, y, pal.dark);
      // frame
      for (let y = 0; y < h; y++) {
        b.px(L - 1, gy - h + y + (y < w / 2 ? Math.round(w / 2 - y) : 0), pal.base);
        b.px(L + w, gy - h + y + (y < w / 2 ? Math.round(w / 2 - y) : 0), pal.base);
      }
      b.hline(L - 2, L + w + 1, gy, pal.lit);
      break;
    }
    case 'column': {
      const h = Math.round(s);
      for (let y = 0; y < h; y++) {
        b.px(x - 2, gy - y, pal.lit);
        b.px(x - 1, gy - y, pal.base);
        b.px(x, gy - y, pal.base);
        b.px(x + 1, gy - y, pal.dark);
      }
      b.rect(x - 3, gy - h - 2, 6, 2, pal.base);
      b.rect(x - 3, gy - 1, 6, 2, pal.base);
      break;
    }
    case 'lectern': {
      b.rect(x - 1, gy - 8, 2, 8, pal.dark);
      b.poly([[x - 5, gy - 12], [x + 5, gy - 10], [x + 5, gy - 8], [x - 5, gy - 10]], pal.base);
      b.hline(x - 4, x + 4, gy - 11, pal.accent);
      b.rect(x - 3, gy - 1, 6, 1, pal.dark);
      break;
    }
    case 'standing-stones': {
      const n = 3 + R.int(0, 2);
      for (let i = 0; i < n; i++) {
        const h = Math.round(s * R.range(0.5, 1));
        const sx = x + Math.round((i - n / 2) * s * 0.45);
        const w = Math.max(2, Math.round(h * 0.28));
        for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) b.px(sx + xx, gy - y, xx === 0 ? litSide(pal, true) : xx === w - 1 ? litSide(pal, false) : pal.base);
      }
      break;
    }
    case 'reeds': {
      const n = Math.round(s);
      for (let i = 0; i < n; i++) {
        const rx = x + R.int(-n, n);
        const h = R.int(4, 12);
        const lean = R.range(-0.3, 0.3);
        for (let y = 0; y < h; y++) b.px(rx + Math.round(lean * y), gy - y, y > h - 3 ? pal.lit : pal.base);
        if (R.chance(0.4)) {
          b.px(rx + Math.round(lean * h), gy - h, pal.dark);
          b.px(rx + Math.round(lean * h), gy - h - 1, pal.dark);
        }
      }
      break;
    }
    case 'rock': {
      const w = Math.round(s);
      const h = Math.round(s * 0.55);
      for (let xx = -w / 2; xx < w / 2; xx++) {
        const t = xx / (w / 2);
        const top = Math.round(h * Math.sqrt(Math.max(0, 1 - t * t)) * (0.8 + 0.2 * Math.sin(xx * 0.7)));
        for (let y = 0; y < top; y++) b.px(x + xx, gy - y, y > top - 2 ? pal.lit : t * pal.light > 0.2 ? pal.dark : pal.base);
      }
      break;
    }
    case 'chinampa': {
      const w = Math.round(s);
      b.rect(x - w / 2, gy - 2, w, 3, pal.base);
      b.hline(x - w / 2, x + w / 2, gy - 2, pal.lit);
      for (let i = 0; i < w; i += 3) {
        const h = R.int(2, 5);
        b.vline(x - w / 2 + i, gy - 2 - h, gy - 3, pal.accent);
      }
      for (const dx of [-w / 2 + 2, w / 2 - 3]) {
        b.vline(x + dx, gy - 10, gy - 2, pal.dark);
        b.rect(x + dx - 2, gy - 12, 5, 3, pal.dark);
      }
      break;
    }
    case 'causeway': {
      const w = Math.round(s);
      b.rect(x - w / 2, gy - 3, w, 3, pal.base);
      b.hline(x - w / 2, x + w / 2, gy - 3, pal.lit);
      for (let i = 0; i < w; i += 10) b.rect(x - w / 2 + i, gy - 1, 3, 2, pal.dark);
      break;
    }
    case 'crane': {
      const h = Math.round(s);
      b.vline(x, gy - h, gy, pal.dark);
      b.vline(x + 1, gy - h, gy, pal.base);
      b.line(x, gy - h, x + Math.round(h * 0.7), gy - h + 2, pal.dark);
      b.vline(x + Math.round(h * 0.6), gy - h + 2, gy - h + Math.round(h * 0.4), pal.dark);
      break;
    }
    case 'lamp-post': {
      const h = Math.round(s);
      b.vline(x, gy - h, gy, pal.dark);
      b.rect(x - 2, gy - h - 4, 5, 4, pal.dark);
      b.rect(x - 1, gy - h - 3, 3, 2, pal.accent);
      break;
    }
    case 'cave': {
      // a sea cliff with a deep arched cave mouth, ochre hand stencils at the entrance
      const w = Math.round(s * 1.3);
      const h = Math.round(s);
      const L = x - Math.round(w * 0.45);
      const n = (k: number) => Math.sin(k * 0.21) * 3 + Math.sin(k * 0.07 + 1) * 6 + Math.sin(k * 0.53) * 1.5;
      const tops: number[] = [];
      for (let i = 0; i < w; i++) {
        const t = i / w;
        const prof = t < 0.55 ? 1 - Math.pow(Math.max(0, 0.15 - t) / 0.15, 2) * 0.3 : Math.pow(Math.max(0, Math.cos(((t - 0.55) / 0.45) * Math.PI / 2)), 0.6) * (0.9 + 0.1 * Math.sin(i * 0.9));
        tops.push(Math.round(h * prof * 0.92 + n(i)));
      }
      const mouthC = x + 6;
      const mouthW = Math.round(s * 0.36);
      const mouthH = Math.round(s * 0.42);
      for (let i = 0; i < w; i++) {
        const X = L + i;
        for (let y = 0; y < tops[i]; y++) {
          const Y = gy - y;
          const dx = (X - mouthC) / mouthW;
          const dy = y / mouthH;
          const inMouth = dx * dx + dy * dy < 1;
          let c = pal.base;
          const edge = y >= tops[i] - 2;
          const strata = (y + Math.round(n(i * 3))) % 9 === 0;
          if (edge) c = pal.lit;
          else if (strata) c = pal.dark;
          else if (i > w * 0.7 && pal.light > 0) c = mix(pal.base, pal.lit, 0.35);
          if (inMouth) {
            const depth = 1 - Math.sqrt(dx * dx + dy * dy);
            c = mix(shade(pal.dark, -2), mix(pal.accent, pal.dark, 0.55), Math.max(0, 0.6 - depth) * (y < mouthH * 0.4 ? 1 : 0.4));
            if (depth > 0.55) c = shade(pal.dark, -2);
          } else if (dx * dx + dy * dy < 1.25) c = pal.dark;
          b.px(X, Y, c);
        }
      }
      // hand stencils in red ochre either side of the mouth
      const ochre = mix(pal.accent, [170, 60, 40], 0.6);
      for (const [hx, hy] of [[mouthC - mouthW - 8, gy - 22], [mouthC - mouthW - 14, gy - 30], [mouthC + mouthW + 6, gy - 26]]) {
        for (let yy = -3; yy <= 3; yy++)
          for (let xx = -3; xx <= 3; xx++) {
            const d = Math.hypot(xx, yy);
            if (d > 3.4) continue;
            b.px(hx + xx, hy + yy, d > 2.2 ? ochre : mix(ochre, pal.base, 0.55));
          }
        for (const fx of [-2, -1, 0, 1]) b.vline(hx + fx * 1.4, hy - 6 + Math.abs(fx), hy - 3, mix(ochre, pal.base, 0.55));
        b.line(hx + 3, hy, hx + 5, hy - 2, mix(ochre, pal.base, 0.55));
      }
      break;
    }
    case 'tent': {
      const w = Math.round(s);
      const h = Math.round(s * 0.5);
      for (let y = 0; y < h; y++) {
        const half = (w / 2) * (y / h);
        for (let xx = -half; xx <= half; xx++) b.px(x + xx, gy - h + y, litSide(pal, xx < 0));
      }
      b.rect(x - 1, gy - Math.round(h * 0.5), 2, Math.round(h * 0.5), pal.accent);
      break;
    }
  }
}

function hex2(h: string): RGB {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
