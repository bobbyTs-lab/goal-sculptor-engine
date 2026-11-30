/**
 * Shared extension pieces for the early-Age reconstructions (Ages I–IV):
 * the Archive's field kit (work lamps, display boards, vitrines, marker
 * lanterns), excavation furniture (string grids, sieves, canopies, field
 * tents, a guard's hut), olive and willow trees, and seated figures.
 * Registered on import (see registry.ts).
 */
import { hex, type RGB } from '../../engine/color';
import { rng, type Rng } from '../../engine/rng';
import { T, type BuildingDef, type PropDef, type StyleId, type TimeOfDay } from '../format';
import { Sprite, mat, tone, h2, vn, fn, type Mat } from './paint';
import { makeCtx, type Ctx, WARM } from './facade';
import { styleOf } from './styles';
import { registerBuilding, registerProp, type ExtPropArt } from './registry';

/* --------------------------------- helpers --------------------------------- */

export const INK: RGB = hex('#1c1424');
const FL = ['#ff7a2a', '#ffb040', '#ffe080', '#fff8d0'].map(hex);

export function spr(w: number, h: number, ax?: number): Sprite {
  const s = new Sprite(w, h);
  s.ax = ax ?? Math.floor(w / 2);
  s.ay = h;
  return s;
}

export function flame(s: Sprite, x: number, y: number, f: number, size = 1) {
  const h = 3 + size + (f % 2);
  for (let i = 0; i < h; i++) {
    const w = Math.max(1, Math.round((size + 1) * (1 - i / h)));
    const sway = i > 1 ? ((f + i) % 3) - 1 : 0;
    for (let dx = -Math.floor(w / 2); dx <= Math.floor((w - 1) / 2); dx++) {
      const c = FL[Math.min(3, Math.max(0, 3 - Math.floor((i / h) * 3) - (Math.abs(dx) > 0 ? 1 : 0)))];
      s.e(x + dx + (i > h / 2 ? sway : 0), y - i, c);
    }
  }
}

export function one(s: Sprite, outline = 0.5): ExtPropArt {
  if (outline > 0) s.outline(INK, outline);
  return { fps: 0, frames: [s] };
}

export interface XC {
  p: PropDef;
  R: Rng;
  seed: number;
  night: boolean;
  time: TimeOfDay;
  kit: StyleId;
  o: Record<string, unknown>;
}

export function xc(p: PropDef, kit: StyleId, time: TimeOfDay, mapSeed: number): XC {
  const seed = (p.seed ?? 0) * 7919 + Math.round(p.x * 31) * 131 + Math.round(p.y * 31) * 977 + mapSeed;
  return { p, R: rng(seed), seed, night: time !== 'day', time, kit: p.kit ?? kit, o: p.opts ?? {} };
}

/** Building context with a chosen pad and extra headroom (sprite anchor = footprint left / base line). */
export function bctx(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }, pad: number, extraTop = 0): Ctx {
  const seed = (b.seed ?? 0) * 9973 + b.x * 131 + b.y * 977 + env.seed;
  return makeCtx({ ...b, opts: { ...(b.opts ?? {}) } }, styleOf(kit), env.time, seed, { pad, extraTop });
}

/** Light a sprite's emissive pixel with a warm glow. */
export function glowPx(s: Sprite, x: number, y: number, v: number) {
  s.e(x, y, tone(WARM, v, x, y), tone(WARM, Math.max(0, v - 1.6), x, y));
}

/** A small standing or seated figure (no animation) for crowds painted into props. */
export function tinyFigure(s: Sprite, x: number, y: number, look: { skin: string; robe: string; hair: string; head?: string }, pose: 'sit' | 'stand' | 'crouch', flip = false) {
  const skin = mat(look.skin);
  const robe = mat(look.robe);
  const hair = mat(look.hair);
  const f = flip ? -1 : 1;
  if (pose === 'sit') {
    // knees drawn up, arms around them (sized to sit beside the 26 px actors)
    s.fill(x - 4, y - 9, 9, 7, robe, (xx, yy) => 2.4 + (xx < x ? 0.5 : -0.3) - (yy - (y - 9)) * 0.08);
    s.fill(x - 5, y - 3, 11, 3, robe, (xx) => 1.9 + (xx < x ? 0.4 : 0));
    s.fill(x + 1 * f, y - 8, 4, 5, skin, (xx) => 2.4 + (xx === x + f ? 0.5 : 0));
    s.fill(x - 3, y - 15, 7, 6, skin, (xx) => 2.3 + (xx < x ? 0.5 : -0.4));
    s.fill(x - 3, y - 11, 7, 2, robe, (xx) => 2.8 + (xx < x ? 0.4 : -0.3));
    s.disc(x, y - 18, 3.2, (xx, yy) => tone(skin, 2.5 + (xx < x ? 0.5 : -0.3), xx, yy));
    s.fill(x - 3, y - 22, 7, 3, look.head ? mat(look.head) : hair, (xx) => 2.2 + (xx < x ? 0.5 : 0));
    s.p(x - 3 * f, y - 1, tone(skin, 2.2, 0, 0));
    s.p(x + 4 * f, y - 1, tone(skin, 2, 0, 0));
  } else if (pose === 'crouch') {
    s.fill(x - 3, y - 6, 7, 6, robe, (xx) => 2.3 + (xx < x ? 0.5 : -0.3));
    s.disc(x + f, y - 9, 2.4, (xx, yy) => tone(skin, 2.5 + (xx < x ? 0.5 : -0.3), xx, yy));
    s.fill(x - 1 + f, y - 12, 5, 2, look.head ? mat(look.head) : hair, () => 2.2);
    s.line(x + 3 * f, y - 5, x + 5 * f, y - 1, tone(skin, 2.3, 0, 0));
  } else {
    s.fill(x - 2, y - 13, 5, 11, robe, (xx, yy) => 2.4 + (xx < x ? 0.5 : -0.3) - (yy - y) * 0.02);
    s.fill(x - 2, y - 2, 2, 2, skin, () => 2.1);
    s.fill(x + 1, y - 2, 2, 2, skin, () => 1.9);
    s.disc(x, y - 15.5, 2.4, (xx, yy) => tone(skin, 2.5 + (xx < x ? 0.5 : -0.3), xx, yy));
    s.fill(x - 2, y - 18, 5, 2, look.head ? mat(look.head) : hair, () => 2.3);
  }
}

/* ------------------------------ Archive kit -------------------------------- */

function workLamp(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(18, 40);
  const steel = mat('#4a4c56');
  const yel = mat('#c8a030');
  // tripod
  s.line(9, 24, 3, 39, tone(steel, 2.2, 0, 0));
  s.line(9, 24, 15, 39, tone(steel, 1.5, 0, 0));
  s.line(9, 24, 9, 39, tone(steel, 1.8, 0, 0));
  s.vl(9, 8, 26, tone(steel, 2.8, 0, 0));
  s.vl(10, 8, 26, tone(steel, 1.6, 0, 0));
  // housing and panel (turned slightly toward the work)
  const flip = !!c.o.flip;
  const hx = flip ? 4 : 5;
  s.fill(hx, 2, 9, 8, yel, (x, y) => 2.2 + (y === 2 ? 0.8 : 0) - (x - hx) * 0.08);
  for (let y = 3; y < 9; y++) for (let x = hx + 1; x < hx + 8; x++) s.e(x, y, hex(y < 5 ? '#fffdf0' : '#fff4d0'), hex('#e8e0c0'));
  s.hl(hx + 1, hx + 7, 9, tone(steel, 1.2, 0, 0));
  // cable trailing on the ground
  for (let i = 0; i < 9; i++) s.p(9 + Math.round(Math.sin(i * 0.8) * 2) + (i > 4 ? i - 4 : 0), 38 + (i % 2), hex('#1a1a22'));
  return one(s);
}

function vitrine(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(34, 34);
  const wood = mat((c.o.wood as string) ?? '#3a2a24');
  const brass = mat('#b8903a');
  const glass = mat('#9ab8c8');
  // plinth
  s.fill(3, 22, 28, 12, wood, (x, y) => 2 + (x === 3 ? 0.8 : 0) - (x === 30 ? 0.8 : 0) + (y === 22 ? 1 : 0) + (vn(x * 3, y, 5, c.seed) - 0.5) * 0.4);
  s.hl(3, 30, 33, tone(wood, 0.8, 0, 0));
  // base of the case (cloth)
  const cloth = mat((c.o.cloth as string) ?? '#2a3a5a');
  s.fill(4, 15, 26, 7, cloth, (x, y) => 1.8 + (y - 15) * 0.12 + (h2(x, y, 3) - 0.5) * 0.2);
  // contents
  const kind = (c.o.contents as string) ?? 'shells';
  if (kind === 'shells') {
    for (let i = 0; i < 6; i++) {
      const x = 7 + i * 4;
      const y = 17 + (i % 2) * 2;
      s.ellipse(x, y, 1.6, 1.2, (xx, yy) => tone(mat('#e8dcc8'), 3 - (yy - y), xx, yy));
      s.p(x, y, tone(mat('#a83a2a'), 2.2, 0, 0));
      if (i % 2) s.p(x + 1, y - 1, tone(mat('#c84a3a'), 2.6, 0, 0));
    }
  } else if (kind === 'skulls') {
    for (let i = 0; i < 3; i++) {
      const x = 9 + i * 8;
      const y = 18 + (i % 2);
      s.ellipse(x, y, 3, 2.2, (xx, yy) => tone(mat('#d8ccb0'), 3 - (yy - y) * 0.3 + (xx < x ? 0.3 : -0.2), xx, yy));
      s.hl(x - 2, x + 2, y - (i === 1 ? 0 : 1), tone(mat('#6a5a40'), 1.4, 0, 0));
      if (i === 2) s.p(x + 1, y - 1, hex('#2a2018'));
    }
  } else if (kind === 'papyrus') {
    s.fill(6, 16, 22, 4, mat('#d8c490'), (x, y) => 2.6 + (h2(x, y, 4) - 0.5) * 0.3 + (y === 16 ? 0.4 : 0));
    for (let x = 7; x < 27; x += 2) s.p(x, 17 + (x % 4 === 1 ? 1 : 0), tone(mat('#2a2018'), 1.4, 0, 0));
    s.p(9, 18, hex('#a83a2a'));
    s.p(17, 17, hex('#a83a2a'));
    s.ellipse(6, 18, 1.5, 2.5, (xx, yy) => tone(mat('#c8b080'), 2.4, xx, yy));
  } else {
    for (let i = 0; i < 9; i++) s.vl(7 + i * 2, 15, 20, tone(mat('#c8b070'), 2.4 + (i % 2) * 0.6, 0, 0));
    s.hl(6, 25, 17, tone(mat('#6a3a2a'), 1.6, 0, 0));
  }
  // glass: a pale box with streaks
  for (let y = 4; y < 22; y++)
    for (let x = 3; x < 31; x++) {
      const edge = x === 3 || x === 30 || y === 4;
      const streak = (x + y) % 11 === 0 || (x + y) % 11 === 1;
      if (edge) s.p(x, y, tone(brass, x === 3 || y === 4 ? 3 : 1.6, x, y));
      else if (streak && y < 15) s.pa(x, y, tone(glass, 3.6, x, y), 150);
      else if (y < 15) s.pa(x, y, tone(glass, 2.2, x, y), 46);
    }
  s.hl(4, 29, 5, tone(glass, 3.4, 0, 0));
  // strip light along the base (emissive)
  for (let x = 5; x < 29; x++) s.e(x, 21, hex('#e8f0ff'), hex('#b8c8d8'));
  return one(s, 0.45);
}

function displayBoard(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(34, 40);
  const wood = mat('#3a2a24');
  // legs
  s.fill(5, 22, 2, 18, wood, (x) => (x === 5 ? 2.6 : 1.6));
  s.fill(27, 22, 2, 18, wood, (x) => (x === 27 ? 2.4 : 1.4));
  s.line(6, 30, 28, 30, tone(wood, 1.4, 0, 0));
  // board frame
  s.fill(2, 2, 30, 22, wood, (x, y) => 2.2 + (y === 2 ? 1 : 0) + (x === 2 ? 0.6 : 0) - (x === 31 ? 0.8 : 0));
  const paper = (c.o.paper as string) ?? 'page';
  const px0 = 4;
  const py0 = 4;
  const pw = 26;
  const ph = 18;
  if (paper === 'map') {
    const sea = mat('#a8c0c0');
    const land = mat('#d8c8a0');
    for (let y = py0; y < py0 + ph; y++)
      for (let x = px0; x < px0 + pw; x++) {
        const n = fn(x * 1.4, y * 1.4, 10, 7) + (x > 14 ? 0.08 : 0) - (y > 18 ? 0.1 : 0);
        s.p(x, y, n > 0.5 ? tone(land, 2.6 + (h2(x, y, 1) - 0.5) * 0.3, x, y) : tone(sea, 2.6, x, y));
      }
    for (const [x, y] of [[9, 17], [12, 12], [18, 10], [22, 14], [15, 18], [24, 8]]) {
      s.p(x, y, hex('#c8302a'));
      s.p(x, y - 1, hex('#e84a3a'));
    }
  } else if (paper === 'rubbing') {
    const g = mat('#3a3a40');
    for (let y = py0; y < py0 + ph; y++) for (let x = px0; x < px0 + pw; x++) s.p(x, y, tone(g, 1.6 + (h2(x, y, 5) - 0.5) * 0.4, x, y));
    for (let i = 0; i < 5; i++) {
      s.line(px0 + 4 + i * 4, py0 + 3, px0 + 8 + i * 3, py0 + ph - 3, tone(mat('#c8c4b8'), 2.8, 0, 0));
      if (i < 3) s.line(px0 + 3, py0 + 5 + i * 4, px0 + pw - 4, py0 + 8 + i * 3, tone(mat('#c8c4b8'), 2.6, 0, 0));
    }
  } else if (paper === 'plan') {
    s.fill(px0, py0, pw, ph, mat('#e8e0c8'), (x, y) => 2.9 + (h2(x, y, 6) - 0.5) * 0.2);
    for (const [cx, cy, r] of [[11, 12, 5], [20, 9, 3.5], [22, 16, 4], [14, 18, 2.5]] as const)
      for (let a = 0; a < 6.3; a += 0.25) s.p(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r * 0.8), tone(mat('#4a4a5a'), 1.6, 0, 0));
    s.p(11, 12, hex('#c8302a'));
    s.p(12, 12, hex('#c8302a'));
  } else if (paper === 'columns') {
    s.fill(px0, py0, pw, ph, mat('#2a2622'), (x, y) => 1.6 + (h2(x, y, 6) - 0.5) * 0.3);
    for (let x = px0 + 2; x < px0 + pw - 1; x += 3) for (let y = py0 + 2; y < py0 + ph - 2; y += 2) if (h2(x, y, 9) > 0.25) s.p(x, y, tone(mat('#d8d0c0'), 2.8, 0, 0));
  } else {
    s.fill(px0, py0, pw, ph, mat('#e8dcc0'), (x, y) => 2.9 + (h2(x, y, 6) - 0.5) * 0.25);
    for (let y = py0 + 3; y < py0 + ph - 2; y += 2) s.hl(px0 + 2, px0 + pw - 3 - (y % 6 === 1 ? 6 : 0), y, tone(mat('#4a4038'), 1.8, 0, 0));
  }
  // pins in the corners and a brass clip lamp on top
  for (const [x, y] of [[px0, py0], [px0 + pw - 1, py0], [px0, py0 + ph - 1], [px0 + pw - 1, py0 + ph - 1]]) s.p(x, y, hex('#d8b048'));
  s.fill(15, 0, 5, 2, mat('#b8903a'), () => 2.8);
  if (c.night) for (let x = 16; x < 19; x++) s.e(x, 2, hex('#fff0c0'));
  return one(s);
}

function archiveLantern(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const style = (c.o.style as string) ?? 'post';
  const frames: Sprite[] = [];
  for (let f = 0; f < 3; f++) {
    const s = spr(20, 44);
    if (style === 'ledge') {
      const st = mat('#8a8070');
      s.fill(1, 30, 18, 14, st, (x, y) => 2.2 + (y === 30 ? 1.1 : 0) + (x < 3 ? 0.5 : 0) + (fn(x, y, 5, c.seed) - 0.5) * 0.8);
      s.fill(3, 28, 7, 3, mat('#e8dcc0'), (x) => 3 - (x === 6 ? 0.8 : 0));
      s.fill(12, 22, 5, 8, mat('#2a2a2a'), (x, y) => 1.8 + (y === 22 ? 1 : 0));
      for (let y = 24; y < 29; y++) for (let x = 13; x < 16; x++) glowPx(s, x, y, 3.4 - (y - 24) * 0.2);
      s.hl(12, 16, 21, tone(mat('#b8903a'), 3, 0, 0));
      flame(s, 14, 27, f, 0);
    } else if (style === 'bamboo') {
      const bam = mat('#a89050');
      s.fill(9, 12, 2, 32, bam, (x, y) => (x === 9 ? 2.8 : 1.8) + (y % 7 === 0 ? -1 : 0));
      s.line(10, 12, 16, 10, tone(bam, 2.4, 0, 0));
      s.fill(13, 12, 6, 9, mat('#d84a2a'), (x, y) => 2 + (y === 12 || y === 20 ? -0.8 : 0));
      for (let y = 13; y < 20; y++) for (let x = 14; x < 18; x++) s.e(x, y, tone(mat('#ff9a5a'), 3.2 - Math.abs(x - 15.5) * 0.4, x, y), tone(mat('#c84a2a'), 2, x, y));
      s.fill(2, 24, 8, 10, mat('#e0d4b0'), (x, y) => 2.9 + (h2(x, y, 2) - 0.5) * 0.3);
      for (let y = 26; y < 33; y += 2) s.hl(3, 8, y, tone(mat('#3a3028'), 1.6, 0, 0));
    } else {
      const wood = mat('#3a2a22');
      s.fill(8, 10, 3, 34, wood, (x) => (x === 8 ? 2.6 : x === 10 ? 1.2 : 1.9));
      s.fill(7, 8, 5, 3, mat('#b8903a'), (x, y) => 3 - (y - 8) * 0.5);
      s.line(10, 12, 16, 12, tone(wood, 2, 0, 0));
      s.vl(16, 12, 14, hex('#2a2430'));
      s.fill(14, 15, 5, 7, mat('#2a2a2a'), (x, y) => 1.8 + (y === 15 ? 1 : 0));
      for (let y = 17; y < 21; y++) for (let x = 15; x < 18; x++) glowPx(s, x, y, 3.4 - (y - 17) * 0.2);
      flame(s, 16, 20, f, 0);
      // the pinned Atlas page
      s.fill(2, 22, 6, 9, mat('#e8dcc0'), (x, y) => 2.9 + (h2(x, y, 2) - 0.5) * 0.3);
      for (let y = 24; y < 30; y += 2) s.hl(3, 6, y, tone(mat('#3a3028'), 1.6, 0, 0));
      s.p(4, 22, hex('#d8b048'));
    }
    s.outline(INK, 0.5);
    frames.push(s);
  }
  return { fps: 5, frames };
}

/* ------------------------------ excavation --------------------------------- */

function stringGrid(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const w = ((c.o.w as number) ?? 4) * T;
  const d = ((c.o.d as number) ?? 3) * T;
  const s = spr(w, d, w / 2);
  const soil = mat((c.o.soil as string) ?? '#8a6a4a');
  const rim = mat((c.o.rim as string) ?? '#a89070');
  const bands = ((c.o.bands as string[]) ?? ['#7a5a3e', '#9a7a52', '#6a4a34', '#8a6a46']).map((h) => mat(h));
  const steps = (c.o.steps as number) ?? 2;
  const back = 7;
  for (let y = 0; y < d; y++)
    for (let x = 0; x < w; x++) {
      const inRim = x < 2 || x >= w - 2 || y < 2 || y >= d - 2;
      if (inRim) {
        s.p(x, y, tone(rim, (y < 2 ? 3.2 : x < 2 ? 2.8 : 1.6) + (h2(x, y, c.seed) - 0.5) * 0.4, x, y));
        continue;
      }
      if (y < 2 + back) {
        // the north section face: coloured layers
        const by = Math.floor(((y - 2) / back) * bands.length + (fn(x, 0, 10, c.seed) - 0.5) * 1.2);
        const m = bands[Math.max(0, Math.min(bands.length - 1, by))];
        let v = 2.2 + (fn(x, y, 4, c.seed + 3) - 0.5) * 0.6;
        if (c.o.cap && Math.abs(y - (2 + Math.floor(back * 0.45))) < 1) {
          s.p(x, y, tone(mat('#e8e0d0'), 3.3 + (h2(x, y, 4) - 0.5) * 0.3, x, y));
          continue;
        }
        if (y === 2) v += 0.8;
        s.p(x, y, tone(m, v, x, y));
        continue;
      }
      // the floor, stepped down in bands from west to east
      const step = Math.floor(((x - 2) / (w - 4)) * steps);
      let v = 1.8 - step * 0.35 + (fn(x, y, 6, c.seed + 5) - 0.5) * 0.6 + (h2(x, y, c.seed + 6) - 0.5) * 0.3;
      if (step > 0 && Math.floor(((x - 3) / (w - 4)) * steps) < step) v += 0.9;
      if (y === 2 + back) v -= 0.7;
      s.p(x, y, tone(soil, v, x, y));
    }
  // pegs and taut strings every tile
  const str = hex('#f0ece0');
  for (let gx = 2; gx <= w - 2; gx += T) for (let y = 2; y < d - 2; y++) if ((y + gx) % 3 !== 0) s.pa(gx, y, str, 200);
  for (let gy = 2 + back; gy <= d - 2; gy += T) for (let x = 2; x < w - 2; x++) if ((x + gy) % 3 !== 0) s.pa(x, gy, str, 200);
  for (let gx = 2; gx <= w - 2; gx += T) {
    s.p(gx, 1, hex('#e8c040'));
    s.p(gx, d - 2, hex('#e8c040'));
  }
  // labels on the section face
  for (let i = 0; i < Math.floor(w / 24); i++) {
    const x = 8 + i * 22 + Math.floor(h2(i, 2, c.seed) * 6);
    s.p(x, 4 + (i % 3), hex('#ffffff'));
    s.p(x + 1, 4 + (i % 3), hex('#ffffff'));
  }
  return { fps: 0, frames: [s] };
}

function sieve(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(34, 28);
  const wood = mat('#8a6a42');
  const mesh = mat('#8a8a80');
  // trestles
  for (const x of [6, 26]) {
    s.line(x - 3, 27, x, 15, tone(wood, 2, 0, 0));
    s.line(x + 3, 27, x, 15, tone(wood, 1.5, 0, 0));
  }
  // the screen, tilted
  s.fill(3, 10, 28, 7, wood, (x, y) => 2.2 + (y === 10 ? 0.9 : 0) - (y === 16 ? 0.7 : 0));
  for (let y = 11; y < 16; y++) for (let x = 5; x < 29; x++) s.p(x, y, tone(mesh, (x + y) % 2 ? 2.4 : 1.4, x, y));
  s.ellipse(17, 13, 6, 2, (x, y) => tone(mat('#8a6a4a'), 2 + (h2(x, y, 3) - 0.5) * 1.2, x, y));
  // heap of sieved earth and buckets
  s.ellipse(17, 25, 9, 3, (x, y) => tone(mat('#7a5a3e'), 2 + (h2(x, y, 4) - 0.5) * 0.9 - (y - 22) * 0.2, x, y));
  const bk = mat((c.o.bucket as string) ?? '#2a2a2a');
  for (const [x, y] of [[2, 27], [31, 27]] as const) {
    s.fill(x - 3, y - 6, 6, 6, bk, (xx) => 2 + (xx === x - 3 ? 0.8 : 0));
    s.hl(x - 3, x + 2, y - 6, tone(bk, 3, 0, 0));
  }
  return one(s);
}

function canopy(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(54, 44);
  const cloth = mat((c.o.color as string) ?? '#e8e0cc');
  const pole = mat('#5a5a60');
  const table = mat('#6a5a48');
  // table beneath
  s.fill(12, 26, 30, 4, table, (x, y) => (y === 26 ? 3 : 2) + (x === 12 ? 0.5 : 0));
  s.vl(14, 30, 41, tone(table, 1.5, 0, 0));
  s.vl(39, 30, 41, tone(table, 1.3, 0, 0));
  const kind = (c.o.table as string) ?? 'plan';
  if (kind === 'plan') {
    s.fill(15, 24, 22, 3, mat('#ece4cc'), (x, y) => 3.1 - (y - 24) * 0.2);
    for (let a = 0; a < 6.3; a += 0.4) s.p(Math.round(22 + Math.cos(a) * 4), Math.round(25 + Math.sin(a) * 1), hex('#4a4a5a'));
    s.p(31, 25, hex('#c8302a'));
    s.fill(34, 21, 3, 3, mat('#d8b030'), () => 2.6);
  } else if (kind === 'bones') {
    for (let i = 0; i < 7; i++) s.hl(15 + i * 3, 16 + i * 3, 25 + (i % 2), tone(mat('#e0d8c0'), 3, 0, 0));
  }
  // poles
  for (const x of [5, 48]) s.fill(x, 8, 2, 36, pole, (xx) => (xx === x ? 2.8 : 1.6));
  // awning with scalloped valance
  for (let y = 2; y < 12; y++)
    for (let x = 1; x < 53; x++) {
      const sag = Math.round(Math.sin(((x - 1) / 52) * Math.PI) * 1.5);
      if (y < 2 + sag) continue;
      s.p(x, y, tone(cloth, 2.9 - (y - 2) * 0.12 + ((x >> 3) % 2 ? 0.15 : -0.1), x, y));
    }
  for (let x = 1; x < 53; x++) {
    const v = 12 + ((x % 6) < 3 ? 1 : 0);
    for (let y = 12; y <= v; y++) s.p(x, y, tone(cloth, 1.9, x, y));
  }
  // shade under the awning
  s.dshade(8, 13, 38, 12, tone(table, 0.6, 0, 0), (x, y) => (s.has(x, y) ? 0.25 : 0) * (1 - (y - 13) / 14));
  // guy ropes
  s.line(1, 4, 0, 18, tone(pole, 2, 0, 0));
  s.line(52, 4, 53, 18, tone(pole, 2, 0, 0));
  return one(s, 0.45);
}

function olive(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const leaf = mat((c.o.leaf as string) ?? '#6a7a4a');
  const silver = mat('#a8b48a');
  const bark = mat('#5e5044');
  const sc = (c.o.scale as number) ?? 1;
  const H = Math.round((34 + c.R.next() * 8) * sc);
  const Wd = Math.round(44 * sc);
  const blobs: [number, number, number][] = [];
  for (let i = 0; i < 12; i++) blobs.push([Wd / 2 + (c.R.next() - 0.5) * Wd * 0.62, 7 + c.R.next() * H * 0.42, (4 + c.R.next() * 5) * sc]);
  blobs.sort((a, b2) => a[1] - b2[1]);
  return {
    fps: 1.5,
    frames: [0, 1].map((f) => {
      const s = spr(Wd, H + 4);
      const base = s.h - 1;
      const cx = Wd / 2;
      // gnarled, split trunk twisting up into two or three limbs
      const tH = Math.round(H * 0.5);
      for (let y = 0; y < tH; y++) {
        const t = y / tH;
        const limbs = t < 0.45 ? [[cx - 2 + Math.sin(t * 5 + c.seed) * 1.5, 5 - t * 2]] : [[cx - 4 - t * 5 + Math.sin(t * 6) * 1.5, 2.6], [cx + 1 + t * 6, 2.2], [cx - 1 + Math.sin(t * 4) * 2, 1.6]];
        for (const [lx, w] of limbs) for (let dx = 0; dx < w; dx++) {
          const xx = Math.round(lx + dx);
          const knot = h2(xx, y, c.seed + 3) > 0.85 ? -0.8 : 0;
          s.p(xx, base - y, tone(bark, 2.3 + (dx < 1 ? 0.7 : dx >= w - 1 ? -0.6 : 0) + knot, xx, y));
        }
      }
      // root flare
      for (let dx = -4; dx <= 4; dx++) s.p(Math.round(cx - 1 + dx), base, tone(bark, 1.6 + (dx < 0 ? 0.4 : 0), dx, 0));
      for (const [bx, by, r] of blobs) {
        const ox = f && by < H * 0.3 ? 1 : 0;
        for (let y = Math.floor(by - r); y <= by + r; y++)
          for (let x = Math.floor(bx - r - 2); x <= bx + r + 2; x++) {
            const dx = (x + 0.5 - bx) / (r + 2);
            const dy = (y + 0.5 - by) / r;
            const n = vn(x * 2.2, y * 2.2, 3, c.seed) - 0.5;
            if (dx * dx + dy * dy > 1 + n * 0.5) continue;
            if (n < -0.38) continue;
            const lit = (dx < 0 ? 0.55 : -0.45) + (dy < 0 ? 0.55 : -0.35);
            const m = n > 0.22 && lit > 0.2 ? silver : leaf;
            s.p(x + ox, y, tone(m, 2.1 + lit + n * 1.1, x, y));
          }
      }
      s.outline(hex('#141a10'), 0.5);
      return s;
    }),
  };
}

function willow(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const leaf = mat((c.o.leaf as string) ?? '#8aa04a');
  const bark = mat('#5a4a3a');
  const H = 46;
  return {
    fps: 2,
    frames: [0, 1, 2, 1].map((f) => {
      const s = spr(44, H + 6);
      const base = s.h - 1;
      for (let y = 0; y < 20; y++) for (let dx = 0; dx < 4 - Math.floor(y / 8); dx++) s.p(20 + dx + Math.round(Math.sin(y * 0.25) * 1.5), base - y, tone(bark, 2.2 + (dx === 0 ? 0.6 : -0.3) + (h2(dx, y, 2) - 0.5) * 0.6, dx, y));
      // crown
      s.ellipse(22, 16, 15, 10, (x, y) => tone(leaf, 2.3 + (x < 22 ? 0.4 : -0.3) + (y < 14 ? 0.4 : -0.2) + (vn(x * 2, y * 2, 3, c.seed) - 0.5) * 1, x, y));
      // hanging strands
      for (let k = 0; k < 18; k++) {
        const x0 = 8 + Math.floor(h2(k, 1, c.seed) * 28);
        const len = 10 + Math.floor(h2(k, 2, c.seed) * 16);
        for (let i = 0; i < len; i++) {
          const sway = Math.round(Math.sin(i * 0.3 + f * 0.9 + k) * (i / len) * 1.6);
          const x = x0 + sway;
          const y = 18 + i;
          if (h2(x, y, k) < 0.15) continue;
          s.p(x, y, tone(leaf, 2.6 - i * 0.05 + (k % 3) * 0.2, x, y));
        }
      }
      s.outline(hex('#1a1e14'), 0.4);
      return s;
    }),
  };
}

function sitters(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const n = (c.o.n as number) ?? 4;
  const w = ((c.o.w as number) ?? 3) * T;
  const s = spr(w, 28, w / 2);
  const robes = (c.o.robes as string[]) ?? ['#ece4d0', '#e0d6c0', '#f0eadc', '#d8ccb4'];
  const skins = (c.o.skins as string[]) ?? ['#9a623a', '#a8724a', '#8a5a34', '#b07a50'];
  const heads = (c.o.heads as (string | undefined)[]) ?? [undefined, '#e8e0cc', undefined, '#d8c8a8'];
  for (let i = 0; i < n; i++) {
    const x = Math.round(5 + ((w - 10) * (i + 0.5)) / n + (h2(i, 1, c.seed) - 0.5) * 4);
    const y = 27 - (i % 2) * 2;
    const pose = (c.o.poses as string[])?.[i] ?? (i % 3 === 2 ? 'crouch' : 'sit');
    tinyFigure(s, x, y, { skin: skins[i % skins.length], robe: robes[i % robes.length], hair: '#1a1410', head: heads[i % heads.length] }, pose as 'sit' | 'crouch' | 'stand', i % 2 === 1);
  }
  if (c.o.jar) {
    s.ellipse(w - 4, 23, 3, 4, (x, y) => tone(mat('#a8683a'), 2.4 + (x < w - 4 ? 0.5 : -0.3), x, y));
  }
  return one(s, 0.45);
}

function shade(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const w = ((c.o.w as number) ?? 3) * T;
  const d = ((c.o.d as number) ?? 3) * T;
  const a = (c.o.a as number) ?? 0.6;
  const dir = (c.o.dir as string) ?? 'n';
  const s = spr(w, d, w / 2);
  const ink = hex((c.o.color as string) ?? '#0a0608');
  for (let y = 0; y < d; y++)
    for (let x = 0; x < w; x++) {
      const ex = Math.min(x, w - 1 - x) / (w / 2);
      const t = dir === 'n' ? 1 - y / d : dir === 's' ? y / d : Math.min(1, Math.min(y, d - 1 - y) / (d / 2) * 1.5);
      const k = a * t * Math.min(1, ex * 2.2) * (0.85 + h2(x, y, 3) * 0.3);
      if (k > 0.02) s.pa(x, y, ink, Math.round(k * 255));
    }
  return { fps: 0, frames: [s] };
}

/* -------------------------------- buildings -------------------------------- */

/** Modern canvas excavation tent, gable end to the viewer, flap open. opts: inside 'bones' | 'diaries' | 'none', color. */
function fieldTent(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = bctx(b, kit, env, 4, 10);
  const s = c.s;
  const canvas = mat((b.opts?.color as string) ?? '#d8d0b4');
  const x0 = c.pad;
  const x1 = c.pad + c.FW;
  const cx = (x0 + x1) / 2;
  const eave = Math.round(b.h * 0.42);
  const frontTop = (x: number) => {
    const u = Math.abs((x + 0.5 - cx) / ((x1 - x0) / 2));
    return Math.round(c.base - eave - (b.h - eave) * (1 - u));
  };
  // the two roof slopes running back from the gable
  for (let x = x0 - 2; x < x1 + 2; x++) {
    const ft = frontTop(Math.max(x0, Math.min(x1 - 1, x)));
    const left = x < cx;
    for (let y = ft - b.d * T; y < ft; y++) {
      const seam = (y - (ft - b.d * T)) % 14 === 0;
      const v = (left ? 2.9 : 1.8) + (left ? (x - x0) / c.FW : -(x - cx) / c.FW) * 0.6 + (seam ? -0.4 : 0) + (vn(x, y * 3, 6, c.seed) - 0.5) * 0.25;
      s.p(x, y, tone(canvas, v, x, y));
    }
  }
  // ridge line
  for (let y = frontTop(Math.floor(cx)) - b.d * T; y < frontTop(Math.floor(cx)); y++) s.p(Math.floor(cx), y, tone(canvas, 3.6, 0, 0));
  // the gable front
  for (let x = x0; x < x1; x++) for (let y = frontTop(x); y < c.base; y++) s.p(x, y, tone(canvas, 2.5 - (y - frontTop(x)) * 0.012 + (x < cx ? 0.2 : -0.1), x, y));
  for (let x = x0; x < x1; x++) s.p(x, frontTop(x), tone(canvas, 3.5, x, 0));
  // the open flap: a dark triangular doorway, the flaps tied back
  const dw = Math.min(c.FW - 12, 30);
  const dTop = c.base - Math.round(b.h * 0.78);
  const dark = mat('#2a2420');
  for (let y = dTop; y < c.base; y++) {
    const half = ((y - dTop) / (c.base - dTop)) * (dw / 2) + 2;
    for (let x = Math.round(cx - half); x < Math.round(cx + half); x++) s.p(x, y, tone(dark, 1.3 + (y - dTop) * 0.03, x, y));
    s.p(Math.round(cx - half) - 1, y, tone(canvas, 3.2, 0, 0));
    s.p(Math.round(cx + half), y, tone(canvas, 1.4, 0, 0));
  }
  const inside = (b.opts?.inside as string) ?? 'none';
  const oy = c.base - 2;
  if (inside === 'bones') {
    for (let k = 0; k < 3; k++) {
      const ty = oy - k * 5;
      const half = ((ty - dTop) / (c.base - dTop)) * (dw / 2) - 1;
      s.hl(Math.round(cx - half), Math.round(cx + half), ty, tone(mat('#6a6a6a'), 2.4, 0, 0));
      for (let x = Math.round(cx - half) + 1; x < cx + half; x += 2) if (h2(x, k, c.seed) > 0.3) s.p(x, ty - 1, tone(mat('#e8e0c8'), 3, x, ty));
    }
  } else if (inside === 'diaries') {
    for (let k = 0; k < 3; k++) {
      const ty = oy - k * 5;
      const half = ((ty - dTop) / (c.base - dTop)) * (dw / 2) - 1;
      s.hl(Math.round(cx - half), Math.round(cx + half), ty, tone(mat('#7a6a50'), 2.4, 0, 0));
      for (let x = Math.round(cx - half); x < cx + half; x += 2) s.fill(x, ty - 3, 1, 3, mat(['#2a4a7a', '#7a2a2a', '#3a5a3a', '#8a6a3a'][(x + k) % 4]), () => 2.4);
    }
  }
  if (c.night) {
    for (let y = dTop + 6; y < dTop + 9; y++) for (let x = Math.floor(cx) - 1; x < cx + 2; x++) glowPx(s, x, y, 3.6);
    s.light({ x: cx - x0, y: -2, z: 14, r: 46, color: '#ffe0a0', i: 0.7 });
  }
  // guy ropes and pegs
  s.line(x0, c.base - eave, x0 - 4, c.base - 1, tone(canvas, 1.2, 0, 0));
  s.line(x1 - 1, c.base - eave, x1 + 3, c.base - 1, tone(canvas, 1.2, 0, 0));
  s.tint(x1 - 3, c.base - eave - 2, 3, eave + 2, hex('#20182a'), 0.2);
  s.outline(INK, 0.45);
  return s;
}

/** A small modern guard's hut: whitewashed block walls, a blue door, corrugated roof, a poster. */
function hut(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = bctx(b, kit, env, 3, 6);
  const s = c.s;
  const wallM = mat((b.opts?.wall as string) ?? '#e4e0d4');
  const roofM = mat('#8a9098');
  const x0 = c.pad;
  const x1 = c.pad + c.FW;
  for (let y = c.fTop; y < c.base; y++)
    for (let x = x0; x < x1; x++) {
      const blk = (y - c.fTop) % 5 === 4 || (x + (Math.floor((y - c.fTop) / 5) % 2) * 5) % 10 === 0;
      s.p(x, y, tone(wallM, 2.6 + (blk ? -0.3 : 0) + (fn(x, y, 8, c.seed) - 0.5) * 0.4 - ((y - c.fTop) / b.h) * 0.3, x, y));
    }
  // grime band at the foot
  s.dshade(x0, c.base - 5, c.FW, 5, tone(wallM, 1, 0, 0), (x, y) => (y - (c.base - 5)) * 0.15);
  // corrugated roof overhanging
  for (let y = c.rTop - 2; y < c.fTop + 2; y++) for (let x = x0 - 3; x < x1 + 3; x++) s.p(x, y, tone(roofM, (x % 3 === 0 ? 3 : x % 3 === 1 ? 2.2 : 1.4) - (y - c.rTop) * 0.03 + (h2(x >> 2, y >> 2, 4) > 0.9 ? -0.8 : 0), x, y));
  s.hl(x0 - 3, x1 + 2, c.fTop + 2, tone(roofM, 0.9, 0, 0));
  s.dshade(x0, c.fTop + 3, c.FW, 3, tone(wallM, 0.6, 0, 0), 0.5);
  // door, window with bars, poster
  const dx = x0 + Math.floor(c.FW * 0.3);
  s.fill(dx, c.base - 20, 10, 20, mat('#3a6a9a'), (x, y) => 2.2 + (x === dx ? 0.7 : 0) + (y % 6 === 0 ? -0.4 : 0));
  s.p(dx + 8, c.base - 10, hex('#d8d8d8'));
  const wx = x1 - 16;
  const lit = c.night;
  for (let y = c.base - 22; y < c.base - 13; y++)
    for (let x = wx; x < wx + 11; x++) {
      if ((x - wx) % 3 === 0) s.p(x, y, hex('#3a3a40'));
      else if (lit) glowPx(s, x, y, 3.2 - (y - (c.base - 22)) * 0.1);
      else s.p(x, y, tone(mat('#3a4a5a'), 1.6 + (y < c.base - 19 ? 0.6 : 0), x, y));
    }
  if (lit) s.light({ x: wx - x0 + 5, y: 4, z: 14, r: 40, color: '#fff0c8', i: 0.6 });
  const poster = (b.opts?.poster as boolean) !== false;
  if (poster && c.FW > 40) {
    s.fill(dx + 13, c.base - 23, 8, 11, mat('#d8c8a0'), (x, y) => 2.4 + (h2(x, y, 7) - 0.5) * 0.4);
    s.fill(dx + 15, c.base - 21, 2, 7, mat('#8a7a5a'), () => 2);
    s.fill(dx + 18, c.base - 21, 2, 7, mat('#8a7a5a'), () => 2);
    s.hl(dx + 15, dx + 19, c.base - 21, tone(mat('#8a7a5a'), 2.6, 0, 0));
  }
  s.tint(x0, c.fTop, 1, b.h, hex('#fff4d8'), 0.2);
  s.tint(x1 - 2, c.fTop, 2, b.h, hex('#20182a'), 0.25);
  s.outline(INK, 0.45);
  return s;
}

/**
 * Dry-stone wall of rough limestone rubble. opts: color, arc 'n' (curving away,
 * seen from inside a ring) | 's' (bulging toward the viewer), bench (px: a
 * stone bench along the inner foot), grass (tufts along the top).
 */
function drystone(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = bctx(b, kit, env, 2, 4);
  const s = c.s;
  const o = b.opts ?? {};
  const st = mat((o.color as string) ?? '#a89c84');
  const x0 = c.pad;
  const x1 = c.pad + c.FW;
  const arc = o.arc as string | undefined;
  const depth = Math.max(0, b.d * T - 8);
  const off = (x: number) => {
    const u = ((x - x0) / Math.max(1, c.FW - 1)) * 2 - 1;
    if (arc === 'n') return -Math.round(depth * (1 - u * u));
    if (arc === 's') return -Math.round(depth * u * u);
    return 0;
  };
  const thick = arc ? Math.min(8, Math.max(4, b.d * T - depth)) : b.d * T;
  // stones: rounded rubble of mixed sizes (Voronoi cells), lit from the upper left
  const cell = (o.cell as number) ?? 7;
  const stone = (x: number, y: number) => {
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / (cell * 0.8));
    let d1 = 1e9;
    let d2 = 1e9;
    let id = 0;
    let ox = 0;
    let oy = 0;
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const gx = cx + i;
        const gy = cy + j;
        const px = (gx + 0.2 + h2(gx, gy, c.seed) * 0.6) * cell;
        const py = (gy + 0.2 + h2(gx, gy, c.seed + 1) * 0.6) * cell * 0.8;
        const dd = (x - px) ** 2 + ((y - py) * 1.3) ** 2;
        if (dd < d1) {
          d2 = d1;
          d1 = dd;
          id = gx * 131 + gy;
          ox = x - px;
          oy = y - py;
        } else if (dd < d2) d2 = dd;
      }
    const edge = Math.sqrt(d2) - Math.sqrt(d1);
    if (edge < 1.2) return 0.7;
    return 2.1 + (h2(id, 7, c.seed) - 0.5) * 1 - (ox + oy) * 0.07 + Math.min(1, edge / 3) * 0.4;
  };
  for (let x = x0; x < x1; x++) {
    const by = c.base + off(x);
    // the top of the wall
    for (let y = by - b.h - thick; y < by - b.h; y++) s.p(x, y, tone(st, 2.6 + (h2(x >> 1, y, c.seed + 5) - 0.5) * 1.2 + (y === by - b.h - thick ? 0.6 : 0), x, y));
    if (o.grass) for (let k = 0; k < 2; k++) if (h2(x, k, c.seed + 9) > 0.6) s.p(x, by - b.h - thick - 1 - k, tone(mat('#8a8a4a'), 2.4 - k * 0.4, x, k));
    // the face
    for (let y = by - b.h; y < by; y++) s.p(x, y, tone(st, stone(x, y) - ((y - (by - b.h)) / Math.max(1, b.h)) * 0.4 + (arc === 'n' ? (x - x0 < c.FW / 2 ? -0.2 : 0.15) : 0), x, y));
    if (o.bench) {
      const bh = o.bench as number;
      for (let y = by - bh; y < by; y++) s.p(x, y, tone(st, (y === by - bh ? 3.2 : 1.8) + (h2(x >> 2, 3, c.seed) - 0.5) * 0.4, x, y));
    }
    s.p(x, by - 1, tone(st, 0.9, x, by));
  }
  s.outline(INK, 0.45);
  return s;
}

/* -------------------------------- register --------------------------------- */

const FLAME = '#ffb35a';
registerProp('work-lamp', { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 34, r: 84, color: '#ffdcae', i: 1, flicker: 0.02 }, note: 'LED work lamp on a tripod (modern field kit)', kits: '*' }, workLamp);
registerProp('vitrine', { fw: 2, fd: 1, solid: true, layer: 'object', light: { z: 14, r: 42, color: '#e0ecff', i: 0.55 }, note: 'glass display case: opts {contents: shells|skulls|papyrus|slips, cloth}', kits: '*' }, vitrine);
registerProp('display-board', { fw: 2, fd: 1, solid: true, layer: 'object', light: { z: 38, r: 38, color: '#ffe0a8', i: 0.55 }, note: 'Archive display board: opts {paper: map|rubbing|plan|page|columns}', kits: '*' }, displayBoard);
registerProp('archive-lantern', { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 24, r: 58, color: FLAME, i: 0.9, flicker: 0.12 }, anim: 'flame', note: 'Archive lantern with the Atlas page: opts {style: post|bamboo|ledge}', kits: '*' }, archiveLantern);
registerProp('string-grid', { fw: 4, fd: 3, solid: false, layer: 'floor', note: 'excavation trench with section face, steps, pegs and string grid: opts {w, d, soil, bands, cap, steps}', kits: '*' }, stringGrid);
registerProp('sieve', { fw: 2, fd: 1, solid: true, layer: 'object', note: 'excavation sieve on trestles with buckets', kits: '*' }, sieve);
registerProp('canopy', { fw: 3, fd: 2, solid: true, layer: 'object', note: 'sun awning on poles over a table: opts {color, table: plan|bones|none}', kits: '*' }, canopy);
registerProp('olive', { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'sway', note: 'olive tree', kits: '*' }, olive);
registerProp('willow', { fw: 1, fd: 1, solid: true, layer: 'object', anim: 'sway', note: 'weeping willow', kits: '*' }, willow);
registerProp('sitters', { fw: 3, fd: 1, solid: true, layer: 'object', note: 'seated figures painted into a prop: opts {n, w, robes, skins, heads, poses, jar}', kits: '*' }, sitters);
registerBuilding('field-tent', fieldTent);
registerBuilding('hut', hut);
registerBuilding('drystone', drystone);
registerProp('shade', { fw: 3, fd: 3, solid: false, layer: 'floor', note: 'darkening decal for floors: opts {w, d, a, dir: n|s|all, color}', kits: '*' }, shade);

export type { Mat };
