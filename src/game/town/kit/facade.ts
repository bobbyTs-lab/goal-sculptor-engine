/**
 * Facade elements shared by every style kit: wall fills, storey bands,
 * windows (lit ones are emissive and cast light), doors and gateways,
 * balconies, awnings, lamps on brackets, roofs, parapets and roof clutter.
 */
import { hex, type RGB } from '../../engine/color';
import { rng, type Rng } from '../../engine/rng';
import { T, type BuildingDef, type TimeOfDay } from '../format';
import {
  Sprite,
  mat,
  tone,
  h2,
  fn,
  vn,
  type Mat,
  type Tex,
  texMudbrick,
  texBrick,
  texAshlar,
  texStones,
  texPlaster,
  texBanco,
  texPlanks,
  texConcrete,
  texDaub,
  texRock,
  texPanel,
} from './paint';
import type { StyleSpec, WallTex, WindowKind, DoorKind, RoofKind, ParapetKind } from './styles';

export const WARM: Mat = ['#6a2e18', '#b85a24', '#f09a3c', '#ffd070', '#fff2b8'].map(hex);
export const INK: RGB = hex('#1c1424');
export const GLASS_DARK: RGB = hex('#1e1a2c');

/** Everything a painter needs about the building being painted. */
export interface Ctx {
  s: Sprite;
  st: StyleSpec;
  b: BuildingDef;
  R: Rng;
  seed: number;
  time: TimeOfDay;
  night: boolean;
  /** Sprite width / footprint pixel width / left pad. */
  W: number;
  FW: number;
  pad: number;
  /** y where the facade starts, the base line, the top of the roof plane. */
  fTop: number;
  base: number;
  rTop: number;
  storeys: number;
  storeyH: number;
  lit: number;
  wallM: Mat;
  trimM: Mat;
  woodM: Mat;
  roofM: Mat;
  roof2M: Mat;
  accentM: Mat;
}

export function makeCtx(b: BuildingDef, st: StyleSpec, time: TimeOfDay, seed: number, opts: { pad?: number; extraTop?: number } = {}): Ctx {
  const pad = opts.pad ?? 0;
  const extra = opts.extraTop ?? 0;
  const FW = b.w * T;
  const W = FW + pad * 2;
  const H = b.d * T + b.h + extra;
  const s = new Sprite(W, H);
  s.ax = pad;
  s.ay = H;
  const R = rng(seed);
  const wallHex = (b.opts?.wall as string) ?? st.wall.colors[Math.floor(R.next() * st.wall.colors.length)];
  const storeys = (b.opts?.storeys as number) ?? Math.max(1, Math.round(b.h / st.storey));
  const night = time !== 'day';
  return {
    s,
    st,
    b,
    R,
    seed,
    time,
    night,
    W,
    FW,
    pad,
    fTop: H - b.h,
    base: H,
    rTop: H - b.h - b.d * T,
    storeys,
    storeyH: b.h / storeys,
    lit: night ? ((b.opts?.lit as number) ?? (time === 'dusk' ? 0.45 : 0.62)) : 0,
    wallM: mat(wallHex),
    trimM: mat(st.trim),
    woodM: mat(st.window.frame || '#5a3a26'),
    roofM: mat(st.roof.color),
    roof2M: mat(st.roof.color2 ?? st.roof.color),
    accentM: mat((b.opts?.accent as string) ?? st.accent),
  };
}

export function texFor(t: WallTex, seed: number): Tex {
  switch (t) {
    case 'mudbrick':
      return texMudbrick(seed);
    case 'brick':
      return texBrick(seed);
    case 'ashlar':
      return texAshlar(seed);
    case 'stones':
      return texStones(seed, 8);
    case 'polygonal':
      return texStones(seed, 11, true);
    case 'planks':
      return texPlanks(seed);
    case 'concrete':
      return texConcrete(seed);
    case 'banco':
      return texBanco(seed);
    case 'daub':
      return texDaub(seed);
    case 'rock':
      return texRock(seed);
    case 'panel':
      return texPanel(seed);
    case 'stucco':
    case 'halftimber':
    case 'plaster':
    default:
      return texPlaster(seed);
  }
}

/* --------------------------------- walls ---------------------------------- */

/** Fill a facade rect with the style's wall: plaster patches show the material under it. */
export function wall(c: Ctx, x0: number, y0: number, w: number, h: number, m: Mat = c.wallM, texKind: WallTex = c.st.wall.tex) {
  const s = c.s;
  const t = texFor(texKind, c.seed);
  const cover = texKind === 'plaster' || texKind === 'stucco' ? c.st.wall.cover ?? 0.9 : 1;
  const under = c.st.wall.under ? mat(c.st.wall.under) : m;
  const ut = texFor(c.st.wall.underTex ?? 'mudbrick', c.seed + 1);
  const bottom = y0 + h;
  for (let y = Math.max(0, Math.floor(y0)); y < Math.min(s.h, bottom); y++)
    for (let x = Math.max(0, Math.floor(x0)); x < Math.min(s.w, x0 + w); x++) {
      let v: number;
      let mm = m;
      if (cover < 1) {
        // patches where plaster has fallen, more of them near the ground
        const lowBias = (y - y0) / Math.max(1, h);
        const n = fn(x, y, 11, c.seed + 2) - lowBias * 0.12;
        const edge = 1 - cover;
        if (n < edge) {
          mm = under;
          v = ut(x, y) - 0.2;
        } else if (n < edge + 0.025) {
          // plaster edge: thickness reads as a lit lip above, shadow below
          v = fn(x, y - 1, 11, c.seed + 2) < edge ? 3.4 : 1.6;
        } else v = t(x, y);
      } else v = t(x, y);
      // gentle vertical light falloff
      v += 0.25 - ((y - y0) / Math.max(1, h)) * 0.45;
      s.p(x, y, tone(mm, v, x, y));
    }
  // drip stains from the top
  for (let x = Math.floor(x0) + 2; x < x0 + w - 2; x++) {
    if (h2(x, 3, c.seed) > 0.93) {
      const len = 6 + Math.floor(h2(x, 4, c.seed) * h * 0.5);
      for (let y = y0 + 1; y < Math.min(bottom, y0 + len); y++) if (h2(x, y, c.seed) < 1 - (y - y0) / len) s.p(x, y, tone(m, 1.5, x, y));
    }
  }
}

/** Shade a facade block: lit left edge, dark right edge, ambient occlusion at the foot. */
export function facadeShade(c: Ctx, x0: number, y0: number, w: number, h: number) {
  const s = c.s;
  const dk = hex('#20182a');
  s.tint(x0, y0, 1, h, hex('#fff4d8'), 0.18);
  s.tint(x0 + w - 2, y0, 2, h, dk, 0.22);
  s.dshade(x0, y0 + h - 5, w, 5, tone(c.wallM, 0.6, 0, 0), (x, y) => ((y - (y0 + h - 5)) / 5) * 0.55);
}

/** Lower band in stone or brick. */
export function socle(c: Ctx, x0 = 0, w = c.W) {
  const so = c.st.socle;
  if (!so) return;
  const m = mat(so.color);
  const t = texFor(so.tex, c.seed + 5);
  c.s.fill(x0, c.base - so.h, w, so.h, m, (x, y) => t(x, y) - 0.1);
  c.s.hl(x0, x0 + w - 1, c.base - so.h, tone(m, 3.4, 0, 0));
}

/** Horizontal string course with a cast shadow beneath. */
export function course(c: Ctx, y: number, x0 = 0, w = c.W, m: Mat = c.trimM) {
  const s = c.s;
  s.hl(x0, x0 + w - 1, y, tone(m, 3.6, 0, 0));
  s.hl(x0, x0 + w - 1, y + 1, tone(m, 2, 0, 0));
  for (let x = x0; x < x0 + w; x++) if ((x + y) % 2 === 0) s.p(x, y + 2, tone(c.wallM, 0.8, x, y));
}

/** Protruding beam ends (palm logs / toron) along a storey line. */
export function beamEnds(c: Ctx, y: number, gap = 7, long = false) {
  const m = mat(c.st.beams ?? '#5a3a26');
  for (let x = 3 + (c.seed % 3); x < c.W - 3; x += gap) {
    c.s.rect(x, y, 2, 2, tone(m, 2.6, x, y));
    c.s.p(x, y, tone(m, 3.6, x, y));
    c.s.p(x + 1, y + 2, tone(c.wallM, 0.7, x, y));
    if (long) {
      c.s.rect(x, y - 1, 2, 1, tone(m, 3, x, y));
    }
  }
}

/* -------------------------------- windows --------------------------------- */

function warmAt(s: Sprite, x: number, y: number, v: number, base?: RGB) {
  s.e(x, y, tone(WARM, v, x, y), base ?? tone(WARM, Math.max(0, v - 1.6), x, y));
}

/** Paint a window; returns whether it is lit. */
export function windowAt(c: Ctx, x: number, y: number, w: number, h: number, kind: WindowKind = c.st.window.kind, litOverride?: boolean): boolean {
  const s = c.s;
  const lit = litOverride ?? (c.night && c.R.next() < c.lit);
  const fr = c.woodM;
  const dark = (xx: number, yy: number) => tone(mat('#2a2234'), 1.4 + (yy - y) / h, xx, yy);
  const glow = (xx: number, yy: number) => {
    const cx = x + w / 2;
    const d = Math.abs(xx + 0.5 - cx) / (w / 2) + (1 - (yy - y) / h) * 0.6;
    return 3.7 - d * 1.3 + h2(xx, yy, c.seed) * 0.2;
  };
  const fillIn = (x0: number, y0: number, ww: number, hh: number, pattern?: (xx: number, yy: number) => boolean, inside?: (xx: number, yy: number) => boolean) => {
    for (let yy = y0; yy < y0 + hh; yy++)
      for (let xx = x0; xx < x0 + ww; xx++) {
        if (inside && !inside(xx, yy)) continue;
        if (pattern && pattern(xx, yy)) s.p(xx, yy, tone(fr, lit ? 1.2 : 2, xx, yy));
        else if (lit) warmAt(s, xx, yy, glow(xx, yy));
        else s.p(xx, yy, dark(xx, yy));
      }
    // reveal shadow on the inner top/left edge of unlit openings
    if (!lit) {
      for (let xx = x0; xx < x0 + ww; xx++) if (!inside || inside(xx, y0)) s.p(xx, y0, tone(mat('#2a2234'), 0.4, xx, y0));
    }
  };
  switch (kind) {
    case 'none':
      return false;
    case 'slit': {
      fillIn(x, y, w, h);
      s.hl(x - 1, x + w, y + h, tone(c.trimM, 3, 0, 0));
      break;
    }
    case 'triangle': {
      const inside = (xx: number, yy: number) => Math.abs(xx + 0.5 - (x + w / 2)) <= ((yy - y + 1) / h) * (w / 2);
      fillIn(x, y, w, h, undefined, inside);
      break;
    }
    case 'square': {
      s.rect(x - 1, y - 1, w + 2, h + 2, tone(fr, 2, 0, 0));
      fillIn(x, y, w, h, (xx) => xx === x + Math.floor(w / 2));
      s.hl(x - 2, x + w + 1, y + h + 1, tone(c.trimM, 3.2, 0, 0));
      if (c.st.id === 'polis' && !lit) {
        // shutters
        s.rect(x - 4, y - 1, 3, h + 2, tone(c.accentM, 2, 0, 0));
        s.rect(x + w + 1, y - 1, 3, h + 2, tone(c.accentM, 1.6, 0, 0));
      }
      break;
    }
    case 'lattice': {
      // wooden frame, turned-wood lattice; light glows through the gaps
      s.rect(x - 1, y - 1, w + 2, h + 2, tone(fr, 1.6, 0, 0));
      s.hl(x - 1, x + w, y - 1, tone(fr, 2.8, 0, 0));
      fillIn(x, y, w, h, (xx, yy) => (xx - x + (yy - y)) % 3 === 0 || (xx - x - (yy - y) + 99) % 3 === 0);
      s.hl(x - 2, x + w + 1, y + h + 1, tone(c.trimM, 3.2, 0, 0));
      s.hl(x - 2, x + w + 1, y + h + 2, tone(c.wallM, 1, 0, 0));
      break;
    }
    case 'arched': {
      const r = w / 2;
      const inside = (xx: number, yy: number) => yy >= y + r || (xx + 0.5 - (x + r)) ** 2 + (yy + 0.5 - (y + r)) ** 2 <= r * r;
      for (let yy = y - 1; yy < y + h + 1; yy++)
        for (let xx = x - 1; xx < x + w + 1; xx++) {
          const out = yy >= y + r ? xx >= x - 1 && xx <= x + w : (xx + 0.5 - (x + r)) ** 2 + (yy + 0.5 - (y + r)) ** 2 <= (r + 1) ** 2;
          if (out && !inside(xx, yy)) s.p(xx, yy, tone(c.trimM, 3, xx, yy));
        }
      fillIn(x, y, w, h, (xx, yy) => xx === x + Math.floor(w / 2) || yy === y + Math.floor(h * 0.55), inside);
      s.hl(x - 1, x + w, y + h, tone(c.trimM, 3.4, 0, 0));
      break;
    }
    case 'shutter':
    case 'sash':
    case 'colonial':
    case 'tall': {
      const trim = kind === 'sash' ? mat('#c8bca8') : c.trimM;
      if (kind === 'colonial' || kind === 'tall') {
        // round head with fanlight
        const r = w / 2;
        const inside = (xx: number, yy: number) => yy >= y + r || (xx + 0.5 - (x + r)) ** 2 + (yy + 0.5 - (y + r)) ** 2 <= r * r;
        for (let yy = y - 1; yy <= y + r; yy++)
          for (let xx = x - 1; xx <= x + w; xx++)
            if (!inside(xx, yy) && (xx + 0.5 - (x + r)) ** 2 + (yy + 0.5 - (y + r)) ** 2 <= (r + 1.2) ** 2) s.p(xx, yy, tone(trim, 3.2, xx, yy));
        s.vl(x - 1, y + r, y + h, tone(trim, 3, 0, 0));
        s.vl(x + w, y + r, y + h, tone(trim, 2, 0, 0));
        fillIn(x, y, w, h, (xx, yy) => xx === x + Math.floor(w / 2) || (yy - y) % 5 === 4 || yy === Math.floor(y + r), inside);
      } else {
        s.rect(x - 1, y - 2, w + 2, 2, tone(trim, 3.2, 0, 0));
        s.vl(x - 1, y, y + h, tone(trim, 3, 0, 0));
        s.vl(x + w, y, y + h, tone(trim, 2, 0, 0));
        fillIn(x, y, w, h, (xx, yy) => xx === x + Math.floor(w / 2) || (yy - y) % 4 === 3);
      }
      s.hl(x - 2, x + w + 1, y + h, tone(trim, 3.6, 0, 0));
      s.hl(x - 2, x + w + 1, y + h + 1, tone(c.wallM, 1, 0, 0));
      if (kind === 'shutter' || kind === 'colonial') {
        const sm = kind === 'colonial' ? c.woodM : c.accentM;
        const sh = Math.floor(kind === 'colonial' ? h - w / 2 : h);
        const sy = kind === 'colonial' ? y + Math.floor(w / 2) : y;
        for (let yy = sy; yy < sy + sh; yy++) {
          s.rect(x - 4, yy, 3, 1, tone(sm, yy % 2 ? 2.2 : 1.6, 0, 0));
          s.rect(x + w + 1, yy, 3, 1, tone(sm, yy % 2 ? 1.8 : 1.3, 0, 0));
        }
      }
      break;
    }
    case 'ribbon': {
      s.rect(x - 1, y - 1, w + 2, h + 2, tone(mat('#3a3a40'), 1.5, 0, 0));
      for (let xx = x; xx < x + w; xx += 6) {
        const segLit = c.night && h2(xx, y, c.seed) < c.lit;
        for (let yy = y; yy < y + h; yy++)
          for (let k = 0; k < 5 && xx + k < x + w; k++) {
            const X = xx + k;
            if (segLit) warmAt(s, X, yy, 3.4 - (yy - y) / h, undefined);
            else s.p(X, yy, tone(mat('#3a4a5a'), 1.6 + (k === 0 ? 0.6 : 0) + (yy === y ? 1.4 : 0), X, yy));
          }
        s.vl(xx + 5, y, y + h - 1, tone(mat('#3a3a40'), 1, 0, 0));
      }
      s.hl(x - 1, x + w, y + h + 1, tone(mat('#d0ccc4'), 3, 0, 0));
      return true;
    }
    case 'trapezoid': {
      const inside = (xx: number, yy: number) => {
        const t = (yy - y) / h;
        const half = (w / 2) * (0.7 + 0.3 * t);
        return Math.abs(xx + 0.5 - (x + w / 2)) <= half;
      };
      fillIn(x, y, w, h, undefined, inside);
      s.hl(x - 1, x + w, y - 1, tone(c.wallM, 3.2, 0, 0));
      break;
    }
  }
  if (lit) {
    s.light({ x: x + w / 2 - c.pad, y: 2, z: c.base - (y + h * 0.7), r: 22 + w * 1.2, color: '#ffae58', i: 0.42, flicker: 0.04 });
    // occasional silhouette behind the glass
    if (w >= 6 && h >= 8 && c.R.next() < 0.14) {
      const sx = x + Math.floor(w / 2) - 1;
      for (let yy = y + h - 5; yy < y + h; yy++) for (let xx = sx - (yy > y + h - 3 ? 1 : 0); xx < sx + 2 + (yy > y + h - 3 ? 1 : 0); xx++) {
        s.p(xx, yy, tone(WARM, 0.6, xx, yy));
        s.noE(xx, yy);
      }
      s.p(sx, y + h - 6, tone(WARM, 0.6, 0, 0));
      s.p(sx + 1, y + h - 6, tone(WARM, 0.6, 0, 0));
      s.noE(sx, y + h - 6);
      s.noE(sx + 1, y + h - 6);
    }
  }
  return lit;
}

/** Windows for every storey above the ground floor (and between doors on it). */
export function windowGrid(c: Ctx, opts: { ground?: boolean; skipX?: number[]; kind?: WindowKind; top?: number; margin?: number } = {}) {
  const st = c.st;
  const k = opts.kind ?? st.window.kind;
  if (k === 'none' || c.b.opts?.windows === 'none') return;
  const ww = st.window.w;
  const wh = Math.min(st.window.h, c.storeyH - 8);
  const spacing = c.b.opts?.windows === 'dense' ? st.window.spacing * 0.75 : c.b.opts?.windows === 'sparse' ? st.window.spacing * 1.5 : st.window.spacing;
  const margin = opts.margin ?? 6;
  const usable = c.FW - margin * 2;
  const n = Math.max(1, Math.floor(usable / spacing));
  const cols: number[] = [];
  for (let i = 0; i < n; i++) cols.push(c.pad + margin + Math.round((usable / n) * (i + 0.5) - ww / 2));
  const top = opts.top ?? c.fTop;
  for (let si = 0; si < c.storeys; si++) {
    if (si === 0 && !opts.ground) continue;
    const sTop = c.base - (si + 1) * c.storeyH;
    if (sTop < top - 1) continue;
    const wy = Math.round(sTop + (c.storeyH - wh) * 0.42);
    cols.forEach((wx, i) => {
      if (si === 0 && opts.skipX?.some((dx) => Math.abs(dx - (wx + ww / 2)) < st.door.w)) return;
      if (h2(i, si, c.seed + 11) < 0.08 && c.storeys > 1) return;
      windowAt(c, wx, wy, ww, wh, k);
    });
  }
}

/* --------------------------------- doors ---------------------------------- */

/** Keel / round / lintel / trapezoid arch masks: is (dx, dy) inside the opening? */
export function archMask(kind: DoorKind, w: number, h: number): (dx: number, dy: number) => boolean {
  const r = w / 2;
  return (dx, dy) => {
    const cx = dx + 0.5 - r;
    if (dx < 0 || dx >= w || dy >= h) return false;
    switch (kind) {
      case 'keel': {
        // four-centred keel arch: two arcs meeting in a point
        const spring = r * 1.25;
        if (dy >= spring) return true;
        const t = (spring - dy) / spring;
        const half = r * Math.sqrt(Math.max(0, 1 - t * t * 0.95)) * (1 - t * 0.38);
        return Math.abs(cx) <= half;
      }
      case 'round':
      case 'han':
      case 'glass':
        if (kind !== 'round') return true;
        if (dy >= r) return true;
        return cx * cx + (dy + 0.5 - r) ** 2 <= r * r;
      case 'trapezoid': {
        const t = dy / h;
        return Math.abs(cx) <= r * (0.72 + 0.28 * t);
      }
      default:
        return true;
    }
  };
}

/** Door (or open gateway when `passage`) centred at cx, standing on the base line. */
export function door(c: Ctx, cx: number, opts: { kind?: DoorKind; w?: number; h?: number; passage?: boolean; open?: boolean; color?: string } = {}) {
  const s = c.s;
  const kind = opts.kind ?? c.st.door.kind;
  if (kind === 'none') return;
  const w = opts.w ?? c.st.door.w;
  const h = opts.h ?? c.st.door.h;
  const x0 = Math.round(cx - w / 2);
  const y0 = c.base - h;
  const inside = archMask(kind, w, h);
  const wood = mat(opts.color ?? c.st.door.color);
  const frameM = c.st.id === 'archive' ? mat('#c8a060') : c.trimM;
  // frame: one pixel ring around the opening, voussoir blocks for arches
  for (let y = y0 - 3; y < c.base; y++)
    for (let x = x0 - 2; x < x0 + w + 2; x++) {
      if (inside(x - x0, y - y0)) continue;
      let near = false;
      for (let k = 1; k <= 2 && !near; k++)
        for (const [dx, dy] of [[k, 0], [-k, 0], [0, k], [k, k], [-k, k]]) if (inside(x - x0 + dx, y - y0 + dy)) near = true;
      if (!near) continue;
      const block = (Math.floor((x - x0 + y - y0) / 3) + Math.floor(Math.atan2(y - y0 - w / 2, x - x0 - w / 2) * 3)) % 2;
      s.p(x, y, tone(frameM, kind === 'lintel' || kind === 'plank' || kind === 'panel' ? 2.6 : 2.4 + block * 0.9, x, y));
    }
  if (kind === 'lintel' || kind === 'plank' || kind === 'panel' || kind === 'roller') {
    s.rect(x0 - 2, y0 - 3, w + 4, 3, tone(frameM, 3, 0, 0));
    s.hl(x0 - 2, x0 + w + 1, y0 - 3, tone(frameM, 3.8, 0, 0));
  }
  if (kind === 'trapezoid') s.rect(x0 - 1, y0 - 3, w + 2, 2, tone(c.wallM, 3.3, 0, 0));
  const lit = !opts.passage && (opts.open ?? (c.night && c.R.next() < c.lit * 0.35));
  for (let y = y0; y < c.base; y++)
    for (let x = x0; x < x0 + w; x++) {
      const dx = x - x0;
      const dy = y - y0;
      if (!inside(dx, dy)) continue;
      if (opts.passage) {
        s.clear(x, y);
        continue;
      }
      if (lit) {
        warmAt(s, x, y, 3.2 - dy / h + h2(x, y, 3) * 0.3);
        continue;
      }
      if (kind === 'curtain') {
        s.p(x, y, tone(wood, 1.6 + Math.sin(dx * 1.3) * 0.6 + (dy < 2 ? 0.8 : 0), x, y));
        continue;
      }
      if (kind === 'glass') {
        s.p(x, y, tone(mat('#4a6a7a'), 1.4 + (dx === Math.floor(w / 2) ? -0.8 : 0) + (dy < 3 ? 1 : 0), x, y));
        continue;
      }
      if (kind === 'roller') {
        s.p(x, y, tone(mat('#5a6068'), dy % 2 ? 1.4 : 2.2, x, y));
        continue;
      }
      // wooden leaves: planks, a central split, studs
      let v = 1.8 + (dx % 3 === 0 ? -0.4 : 0) + (vn(x * 3, y * 0.4, 5, c.seed) - 0.5) * 0.4;
      if (dx === Math.floor(w / 2)) v = 0.9;
      if (kind === 'panel' && (dy % 7 === 0 || dx === 1 || dx === w - 2)) v = 2.6;
      if (dy === 0 || !inside(dx, dy - 1)) v = 0.8;
      s.p(x, y, tone(wood, v, x, y));
      if ((kind === 'keel' || kind === 'plank' || kind === 'han') && dy % 4 === 2 && (dx === 2 || dx === w - 3)) s.p(x, y, hex(kind === 'han' ? '#d8b048' : '#c8a060'));
    }
  if (!opts.passage && !lit && kind === 'han') {
    s.p(x0 + Math.floor(w / 2) - 2, y0 + Math.floor(h / 2), hex('#e8c050'));
    s.p(x0 + Math.floor(w / 2) + 1, y0 + Math.floor(h / 2), hex('#e8c050'));
  }
  if (lit) s.light({ x: cx - c.pad, y: 4, z: h * 0.4, r: 34, color: '#ffae58', i: 0.5, flicker: 0.05 });
  // threshold step
  s.hl(x0 - 1, x0 + w, c.base - 1, tone(c.trimM, opts.passage ? 2 : 3.2, 0, 0));
}

/** Iron bracket with an oil lamp: emissive flame plus a flickering light. */
export function lampBracket(c: Ctx, x: number, y: number, side: -1 | 1 = 1) {
  const s = c.s;
  const iron = hex('#2a2430');
  s.hl(x, x + 3 * side, y, iron);
  s.p(x + 3 * side, y + 1, iron);
  // lamp body
  const lx = x + 3 * side;
  s.rect(lx - 1, y + 2, 3, 2, hex('#8a5a2a'));
  s.p(lx - 1, y + 2, hex('#c8903a'));
  s.e(lx, y + 1, hex('#fff2b0'));
  s.e(lx, y, hex('#ffb84a'));
  s.light({ x: lx - c.pad, y: 3, z: c.base - y, r: 54, color: '#ffa84a', i: 0.9, flicker: 0.16 });
}

/** Cloth awning across a stretch of the ground floor, with its shadow. */
export function awning(c: Ctx, x0: number, w: number, y: number, colors: string[]) {
  const s = c.s;
  const ms = colors.map((h) => mat(h));
  const depth = 6;
  for (let yy = 0; yy < depth; yy++)
    for (let x = x0 - (yy >> 1); x < x0 + w + (yy >> 1); x++) {
      const stripe = Math.floor((x - x0 + 64) / 4) % ms.length;
      s.p(x, y + yy, tone(ms[stripe], 2.6 - yy * 0.22 + (yy === 0 ? 0.7 : 0), x, y + yy));
    }
  // scalloped hem
  for (let x = x0 - 3; x < x0 + w + 3; x++) {
    const stripe = Math.floor((x - x0 + 64) / 4) % ms.length;
    if ((x - x0 + 64) % 4 !== 3) s.p(x, y + depth, tone(ms[stripe], 1.4, x, y));
  }
  // shadow on the wall beneath
  s.dshade(x0, y + depth + 1, w, 4, tone(c.wallM, 0.5, 0, 0), (_x, yy) => 0.6 - (yy - (y + depth + 1)) * 0.15);
  // poles
  s.vl(x0 - 3, y + depth, c.base - 1, tone(c.woodM, 2, 0, 0));
  s.vl(x0 + w + 2, y + depth, c.base - 1, tone(c.woodM, 1.4, 0, 0));
}

/** Projecting wooden balcony with lattice screens (upper storey). */
export function balcony(c: Ctx, x0: number, w: number, y0: number, h: number) {
  const s = c.s;
  const wood = c.woodM;
  // shadow cast on the wall beneath and to the right
  s.dshade(x0 + 2, y0 + h + 3, w, 5, tone(c.wallM, 0.4, 0, 0), (_x, y) => 0.7 - (y - (y0 + h + 3)) * 0.14);
  s.dshade(x0 + w, y0 + 3, 3, h, tone(c.wallM, 0.5, 0, 0), 0.5);
  // corbels
  for (const cx of [x0 + 2, x0 + w - 4]) {
    s.rect(cx, y0 + h, 2, 3, tone(wood, 1.8, 0, 0));
    s.p(cx, y0 + h + 3, tone(wood, 1.4, 0, 0));
  }
  // cap / little roof
  s.rect(x0 - 1, y0 - 3, w + 2, 2, tone(wood, 2.6, 0, 0));
  s.hl(x0 - 1, x0 + w, y0 - 3, tone(wood, 3.6, 0, 0));
  s.hl(x0 - 2, x0 + w + 1, y0 - 1, tone(wood, 1.2, 0, 0));
  // body
  s.rect(x0, y0, w, h, tone(wood, 2, 0, 0));
  s.vl(x0, y0, y0 + h - 1, tone(wood, 3, 0, 0));
  s.vl(x0 + w - 1, y0, y0 + h - 1, tone(wood, 1, 0, 0));
  s.hl(x0, x0 + w - 1, y0 + h - 1, tone(wood, 1, 0, 0));
  s.hl(x0, x0 + w - 1, y0 + Math.floor(h * 0.62), tone(wood, 2.8, 0, 0));
  // screens: two or three lattice panels
  const panels = w > 16 ? 3 : 2;
  const pw = Math.floor((w - 2 - (panels - 1)) / panels);
  const lit = c.night && c.R.next() < c.lit + 0.15;
  for (let i = 0; i < panels; i++) {
    const px = x0 + 1 + i * (pw + 1);
    const ph = Math.floor(h * 0.62) - 2;
    for (let y = y0 + 1; y < y0 + 1 + ph; y++)
      for (let x = px; x < px + pw; x++) {
        const lat = (x + y) % 2 === 0 || (y - y0) % 3 === 0;
        if (lat) s.p(x, y, tone(wood, 1.3, x, y));
        else if (lit) warmAt(s, x, y, 3.3 - (y - y0) / ph);
        else s.p(x, y, tone(mat('#2a2234'), 1.4, x, y));
      }
    // lower solid panel
    s.rect(px + 1, y0 + Math.floor(h * 0.62) + 2, pw - 2, Math.max(1, h - Math.floor(h * 0.62) - 4), tone(wood, 1.5, 0, 0));
  }
  if (lit) s.light({ x: x0 + w / 2 - c.pad, y: 8, z: c.base - (y0 + h / 2), r: 40, color: '#ffae58', i: 0.5, flicker: 0.04 });
}

/* ---------------------------------- roofs ---------------------------------- */

/** Flat roof plane with parapet walls; returns the inner roof rect for clutter. */
export function flatRoof(c: Ctx, parapet: ParapetKind = c.st.parapet, x0 = c.pad, w = c.FW, top = c.rTop, bottom = c.fTop) {
  const s = c.s;
  const m = c.roofM;
  const pm = c.roof2M;
  for (let y = top; y < bottom; y++)
    for (let x = x0; x < x0 + w; x++) {
      // lime-plastered terrace in large squares, stained and patched
      const sq = (x - x0) % 10 === 0 || (y - top) % 8 === 0;
      let v = 2.05 + (fn(x, y, 9, c.seed + 7) - 0.5) * 0.7 + (h2(x >> 3, y >> 3, c.seed) - 0.5) * 0.35 + (h2(x, y, c.seed) - 0.5) * 0.22;
      if (sq) v -= 0.35;
      if (vn(x, y, 5, c.seed + 9) > 0.86) v -= 0.55;
      s.p(x, y, tone(m, v, x, y));
    }
  if (parapet !== 'none' || c.st.id === 'fustat' || c.st.id === 'neolithic') {
    // parapet walls: 3px thick, lit on the top and left
    for (let x = x0; x < x0 + w; x++) {
      s.p(x, top, tone(pm, 3.7, x, top));
      s.p(x, top + 1, tone(pm, 2.8, x, top));
      s.p(x, top + 2, tone(pm, 1.9, x, top));
    }
    for (let y = top; y < bottom; y++) {
      s.p(x0, y, tone(pm, 3.8, x0, y));
      s.p(x0 + 1, y, tone(pm, 3, x0, y));
      s.p(x0 + w - 1, y, tone(pm, 1.5, x0, y));
      s.p(x0 + w - 2, y, tone(pm, 2.2, x0, y));
    }
    // inner shadow cast by the north and west parapets
    s.dshade(x0 + 2, top + 3, w - 4, 3, tone(m, 0.7, 0, 0), (_x, y) => 0.7 - (y - top - 3) * 0.22);
    s.dshade(x0 + 2, top + 3, 2, bottom - top - 3, tone(m, 0.8, 0, 0), 0.45);
  }
  // front parapet: the top of the facade
  s.hl(x0, x0 + w - 1, bottom - 2, tone(pm, 3.9, 0, 0));
  s.hl(x0, x0 + w - 1, bottom - 1, tone(pm, 3.3, 0, 0));
  s.hl(x0, x0 + w - 1, bottom, tone(pm, 2.6, 0, 0));
  if (parapet === 'crenel' || parapet === 'stepped' || parapet === 'toron') merlons(c, parapet, x0, w, bottom - 1);
  return { x: x0 + 2, y: top + 3, w: w - 4, h: bottom - top - 5 };
}

/** Merlons standing on the front parapet. */
export function merlons(c: Ctx, kind: ParapetKind, x0: number, w: number, y: number) {
  const s = c.s;
  const m = c.wallM;
  if (kind === 'toron') {
    // Sahelian pinnacles
    for (let x = x0 + 2; x < x0 + w - 3; x += 8) {
      s.poly([[x, y + 1], [x + 4, y + 1], [x + 3, y - 6], [x + 1, y - 6]], (xx, yy) => tone(m, 2.4 + (xx === x + 1 ? 0.8 : 0) - (yy - y) * 0.05, xx, yy));
      s.p(x + 2, y - 7, tone(m, 2.8, 0, 0));
    }
    return;
  }
  const mw = kind === 'stepped' ? 6 : 4;
  for (let x = x0 + 1; x < x0 + w - mw; x += mw + 3) {
    if (kind === 'stepped') {
      s.fill(x, y - 3, mw, 3, m, (xx) => 2.6 + (xx === x ? 0.8 : 0));
      s.fill(x + 1, y - 5, mw - 2, 2, m, (xx) => 2.8 + (xx === x + 1 ? 0.8 : 0));
      s.fill(x + 2, y - 6, mw - 4, 1, m, () => 3.2);
    } else {
      s.fill(x, y - 4, mw, 4, m, (xx, yy) => 2.6 + (xx === x ? 0.8 : 0) + (yy === y - 4 ? 0.8 : 0));
    }
  }
}

/** Terracotta / slate / thatch / Han tile roofs on the roof plane (plus `rise` pixels above it). */
export function pitchedRoof(c: Ctx, kind: RoofKind, rise: number, x0 = c.pad, w = c.FW, top = c.rTop, bottom = c.fTop, eave = 3) {
  const s = c.s;
  const m = c.roofM;
  const yT = top - rise;
  const ridge = Math.round(yT + (bottom - yT) * 0.28);
  const over = kind === 'han' ? 5 : kind === 'thatch' ? 3 : 2;
  for (let y = yT; y < bottom + eave; y++) {
    const south = y >= ridge;
    // Han eaves lift slightly at the ends
    const lift = kind === 'han' ? Math.round(Math.max(0, (y - (bottom + eave - 3))) * 1.6) : 0;
    const xa = x0 - (south ? over : over - 2) + lift;
    const xb = x0 + w + (south ? over : over - 2) - lift;
    for (let x = xa; x < xb; x++) {
      const fy = south ? (y - ridge) / Math.max(1, bottom + eave - ridge) : (ridge - y) / Math.max(1, ridge - yT);
      let v: number;
      switch (kind) {
        case 'tile': {
          const col = Math.floor((x - x0 + 40) / 4);
          const k = (x - x0 + 40) % 4;
          const rowY = (y - ridge + 50) % 5;
          v = (k === 0 ? 3.2 : k === 3 ? 1.1 : 2.2) + (rowY === 0 ? -0.6 : 0) + (h2(col, Math.floor((y - ridge + 50) / 5), c.seed) - 0.5) * 0.6;
          break;
        }
        case 'han': {
          const k = (x - x0 + 60) % 3;
          v = (k === 0 ? 3 : k === 2 ? 0.9 : 1.9) + (h2(Math.floor((x - x0 + 60) / 3), y, c.seed) - 0.5) * 0.2;
          if (south && y >= bottom + eave - 2) v = (x - x0 + 60) % 3 === 1 ? 3.4 : 1.2; // round tile ends
          break;
        }
        case 'thatch': {
          v = 2 + (vn(x * 2.5, y * 0.4, 4, c.seed) - 0.5) * 1.6 + ((y - yT) % 6 === 0 ? -0.5 : 0);
          break;
        }
        case 'slate': {
          const row = Math.floor((y - yT) / 3);
          const off = row % 2 ? 3 : 0;
          v = ((x + off) % 6 === 0 ? 1 : 2.1) + ((y - yT) % 3 === 2 ? -0.8 : 0) + (h2(Math.floor((x + off) / 6), row, c.seed) - 0.5) * 0.7;
          if (h2(x, y, c.seed + 4) > 0.97) v += 1;
          break;
        }
        default:
          v = 2;
      }
      v += south ? 0.35 - fy * 0.5 : -0.7 - fy * 0.3;
      if (x === xa) v += 0.6;
      if (x === xb - 1) v -= 0.6;
      s.p(x, y, tone(kind === 'thatch' && !south ? c.roof2M : m, v, x, y));
    }
  }
  // ridge
  for (let x = x0 - over + 1; x < x0 + w + over - 1; x++) {
    s.p(x, ridge - 1, tone(m, kind === 'han' ? 3.4 : 3.2, x, ridge));
    s.p(x, ridge, tone(m, kind === 'han' ? 1.2 : 1.6, x, ridge));
  }
  if (kind === 'han') {
    // ridge-end ornaments
    for (const ex of [x0 - over + 1, x0 + w + over - 3]) {
      s.rect(ex, ridge - 4, 2, 3, tone(m, 2.6, 0, 0));
      s.p(ex + (ex < x0 ? -1 : 2), ridge - 5, tone(m, 3.2, 0, 0));
    }
  }
  if (kind === 'thatch') {
    // ragged eave
    for (let x = x0 - over; x < x0 + w + over; x++) if (h2(x, 1, c.seed) > 0.4) s.p(x, bottom + eave, tone(m, 1.2, x, 0));
  }
  // eave shadow on the facade
  s.dshade(x0, bottom + eave + 1, w, 4, tone(c.wallM, 0.4, 0, 0), (_x, y) => 0.75 - (y - bottom - eave - 1) * 0.18);
  return { ridge, yT };
}

/* ------------------------------ roof clutter ------------------------------- */

/**
 * Roof life: water jars, laundry lines, rooftop rooms, wind catchers, light
 * wells glowing from the courtyard below, vine pergolas, potted plants.
 */
export function roofClutter(c: Ctx, r: { x: number; y: number; w: number; h: number }, kinds: string[] = ['jars', 'laundry', 'room', 'catcher', 'plants', 'well', 'pergola']) {
  const s = c.s;
  const R = c.R;
  if (r.w < 10 || r.h < 6) return;
  const occ: { x: number; y: number; w: number; h: number }[] = [];
  const place = (w: number, h: number, yPref?: 'top' | 'any') => {
    for (let tries = 0; tries < 14; tries++) {
      const x = r.x + 1 + Math.floor(R.next() * Math.max(1, r.w - w - 2));
      const y = yPref === 'top' ? r.y + Math.floor(R.next() * Math.max(1, Math.min(4, r.h - h))) : r.y + Math.floor(R.next() * Math.max(1, r.h - h));
      if (x + w > r.x + r.w || y + h > r.y + r.h + 2) continue;
      if (!occ.some((o) => x < o.x + o.w + 2 && x + w + 2 > o.x && y < o.y + o.h + 1 && y + h + 1 > o.y)) {
        occ.push({ x, y, w, h });
        return { x, y };
      }
    }
    return null;
  };
  const order = [...kinds].sort(() => R.next() - 0.5);
  const target = Math.min(order.length, 2 + Math.floor((r.w * r.h) / 500) + (R.next() < 0.5 ? 1 : 0));
  let placed = 0;
  for (const k of order) {
    if (placed >= target) break;
    switch (k) {
      case 'jars': {
        const n = 2 + Math.floor(R.next() * 3);
        const p = place(n * 3 + 1, 6);
        if (!p) break;
        for (let i = 0; i < n; i++) {
          const jx = p.x + i * 3;
          s.ellipse(jx + 1.5, p.y + 3, 1.6, 2.4, (xx, yy) => tone(mat('#b06a40'), 2.2 + (xx < jx + 1 ? 0.9 : 0) - (yy - p.y) * 0.2, xx, yy));
          s.p(jx + 1, p.y + 1, tone(mat('#3a2420'), 1, 0, 0));
        }
        s.dshade(p.x + 1, p.y + 6, n * 3, 1, tone(c.roofM, 0.6, 0, 0), 0.7);
        placed++;
        break;
      }
      case 'laundry': {
        const lw = 12 + Math.floor(R.next() * 8);
        const p = place(lw, 9);
        if (!p) break;
        s.vl(p.x, p.y, p.y + 8, hex('#4a3426'));
        s.vl(p.x + lw - 1, p.y, p.y + 8, hex('#4a3426'));
        s.hl(p.x, p.x + lw - 1, p.y + 1, hex('#8a7a68'));
        const cloth = ['#e8e0d0', '#b04a3a', '#3a6a8a', '#d8b860', '#5a7a4a'];
        for (let x = p.x + 2; x < p.x + lw - 3; x += 4) {
          const cm = mat(cloth[Math.floor(R.next() * cloth.length)]);
          const ch = 3 + Math.floor(R.next() * 3);
          s.fill(x, p.y + 2, 3, ch, cm, (xx, yy) => 2.6 - (yy - p.y) * 0.12 + (xx === x ? 0.6 : 0));
          s.dshade(x + 1, p.y + 2 + ch + 1, 3, 2, tone(c.roofM, 0.6, 0, 0), 0.5);
        }
        placed++;
        break;
      }
      case 'room': {
        if (r.w < 30) break;
        const w = 14 + Math.floor(R.next() * 10);
        const p = place(w, 16, 'top');
        if (!p) break;
        const y = p.y;
        const hh = 15;
        s.fill(p.x - 1, y, w + 2, 5, c.roof2M, (xx, yy) => 2.4 + (yy === y ? 1.2 : 0) + (xx === p.x - 1 ? 0.6 : 0));
        s.fill(p.x, y + 5, w, hh - 5, c.wallM, (xx, yy) => 2.3 + (xx === p.x ? 0.9 : 0) - (xx >= p.x + w - 2 ? 0.8 : 0) + (h2(xx, yy, c.seed) - 0.5) * 0.3);
        const dx = p.x + Math.floor(w / 2) - 2;
        const lit = c.night && R.next() < c.lit + 0.1;
        for (let yy = y + 7; yy < y + hh; yy++)
          for (let xx = dx; xx < dx + 4; xx++) {
            if (yy === y + 7 && (xx === dx || xx === dx + 3)) continue;
            if (lit) s.e(xx, yy, tone(WARM, 3.1 - (yy - y - 7) * 0.12, xx, yy), tone(WARM, 1.4, xx, yy));
            else s.p(xx, yy, tone(mat('#2a2234'), 1.2, xx, yy));
          }
        s.dshade(p.x + 1, y + hh, w + 2, 3, tone(c.roofM, 0.5, 0, 0), (_x, yy) => 0.75 - (yy - y - hh) * 0.2);
        if (lit) s.light({ x: dx + 2 - c.pad, y: -(c.base - (y + hh)) + 2, z: c.base - (y + hh) + 4, r: 30, color: '#ffae58', i: 0.45 });
        placed++;
        break;
      }
      case 'catcher': {
        if (c.st.id !== 'fustat') break;
        const p = place(9, 14, 'top');
        if (!p) break;
        const { x, y } = p;
        s.fill(x, y + 4, 8, 10, c.wallM, (xx) => 2.4 + (xx === x ? 0.9 : 0) - (xx === x + 7 ? 0.9 : 0));
        s.poly([[x - 1, y + 5], [x + 9, y + 5], [x + 9, y + 1], [x - 1, y + 3]], (xx, yy) => tone(c.woodM, 2.4 + (yy <= y + 2 ? 0.9 : 0), xx, yy));
        s.rect(x + 2, y + 6, 4, 3, tone(mat('#2a2234'), 1, 0, 0));
        s.dshade(x + 8, y + 6, 3, 9, tone(c.roofM, 0.6, 0, 0), 0.6);
        placed++;
        break;
      }
      case 'well': {
        // light well over an inner courtyard: lamplight rises from below
        const w = 12 + Math.floor(R.next() * 8);
        const h = 8 + Math.floor(R.next() * 4);
        const p = place(w, h);
        if (!p) break;
        const lit = c.night && R.next() < 0.75;
        for (let yy = p.y; yy < p.y + h; yy++)
          for (let xx = p.x; xx < p.x + w; xx++) {
            const edgeN = yy < p.y + 2;
            if (edgeN) s.p(xx, yy, tone(c.wallM, 1.6, xx, yy));
            else if (lit) s.e(xx, yy, tone(WARM, 1.2 + ((yy - p.y) / h) * 1.6 + h2(xx, yy, 2) * 0.3, xx, yy), tone(WARM, 0.5 + ((yy - p.y) / h), xx, yy));
            else s.p(xx, yy, tone(mat('#1e1826'), 0.8 + (yy - p.y) / h, xx, yy));
          }
        s.hl(p.x - 1, p.x + w, p.y - 1, tone(c.roof2M, 3.6, 0, 0));
        s.hl(p.x - 1, p.x + w, p.y + h, tone(c.roof2M, 3.2, 0, 0));
        s.vl(p.x - 1, p.y, p.y + h, tone(c.roof2M, 3.4, 0, 0));
        s.vl(p.x + w, p.y, p.y + h, tone(c.roof2M, 2.2, 0, 0));
        if (lit) {
          // a palm frond or a tree top reaching up from the courtyard
          if (R.next() < 0.5) for (let i = 0; i < 7; i++) s.p(p.x + 2 + i, p.y + h - 2 - (i % 3), tone(mat('#3a6a3a'), 1.6 + (i % 2), 0, 0));
          s.light({ x: p.x + w / 2 - c.pad, y: -(c.base - (p.y + h)), z: c.base - (p.y + h / 2), r: 34, color: '#ffa850', i: 0.55, flicker: 0.06 });
        }
        placed++;
        break;
      }
      case 'pergola': {
        const w = 14 + Math.floor(R.next() * 6);
        const p = place(w, 10);
        if (!p) break;
        const wood = c.woodM;
        for (let x = p.x; x < p.x + w; x += 3) s.vl(x, p.y, p.y + 9, tone(wood, 2.2, 0, 0));
        for (let y = p.y; y < p.y + 10; y += 3) s.hl(p.x, p.x + w - 1, y, tone(wood, 2.8, 0, 0));
        for (let i = 0; i < w * 3; i++) {
          const x = p.x + Math.floor(R.next() * w);
          const y = p.y + Math.floor(R.next() * 9);
          s.p(x, y, tone(mat('#4a7a3a'), 1.4 + R.next() * 2, x, y));
        }
        s.dshade(p.x + 2, p.y + 10, w, 2, tone(c.roofM, 0.5, 0, 0), 0.6);
        placed++;
        break;
      }
      case 'plants': {
        const p = place(7, 8);
        if (!p) break;
        s.rect(p.x + 1, p.y + 5, 5, 3, tone(mat('#9a5a3a'), 2.2, 0, 0));
        s.hl(p.x + 1, p.x + 5, p.y + 5, tone(mat('#9a5a3a'), 3.2, 0, 0));
        for (let i = 0; i < 12; i++) {
          const px = p.x + Math.floor(R.next() * 7);
          const py = p.y + Math.floor(R.next() * 6);
          s.p(px, py, tone(mat('#4a7a3a'), 1.6 + R.next() * 2, px, py));
        }
        placed++;
        break;
      }
    }
  }
}

/** Seeded RNG for a building. */
export function bseed(b: BuildingDef, mapSeed: number): number {
  return (b.seed ?? 0) * 7919 + b.x * 131 + b.y * 977 + b.w * 31 + b.d * 7 + mapSeed;
}

export { rng };
export type { Rng };
