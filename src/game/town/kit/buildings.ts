/**
 * Building archetypes for the twelve style kits. `paintBuilding` dispatches on
 * (kit, type); unknown types fall back to the kit's generic house.
 */
import { hex } from '../../engine/color';
import { T, type BuildingDef, type StyleId, type TimeOfDay } from '../format';
import { Sprite, mat, tone, h2, vn, fn, type Mat } from './paint';
import { styleOf, type RoofKind } from './styles';
import { extBuilding } from './registry';
import {
  type Ctx,
  makeCtx,
  wall,
  facadeShade,
  socle,
  course,
  beamEnds,
  windowAt,
  windowGrid,
  door,
  lampBracket,
  awning,
  balcony,
  flatRoof,
  merlons,
  pitchedRoof,
  roofClutter,
  bseed,
  WARM,
} from './facade';

export interface PaintEnv {
  time: TimeOfDay;
  seed: number;
}

const RISE: Partial<Record<RoofKind, number>> = { tile: 10, han: 14, thatch: 18, slate: 10, hide: 0 };

function doorXs(c: Ctx): number[] {
  const d = c.b.opts?.door;
  if (d === 'none') return [];
  const list = d === undefined ? [Math.floor(c.b.w / 2) - (c.b.w % 2 ? 0 : 0.5)] : Array.isArray(d) ? d : [d];
  return list.map((t) => c.pad + t * T + T / 2);
}

/* --------------------------------- generic --------------------------------- */

function house(c: Ctx) {
  const { b, st } = c;
  const roof = (b.opts?.roof as RoofKind) ?? st.roof.kind;
  const flat = roof === 'flat' || roof === 'concrete';
  if (st.wall.tex === 'halftimber') halfTimber(c);
  else wall(c, c.pad, c.fTop, c.FW, b.h);
  socle(c, c.pad, c.FW);
  for (let i = 1; i < c.storeys; i++) {
    const y = Math.round(c.base - i * c.storeyH);
    if (st.beams && (st.id === 'mesopotamia' || st.id === 'sahel')) beamEnds(c, y - 1, st.id === 'sahel' ? 6 : 8, st.id === 'sahel');
    else if (st.wall.tex !== 'halftimber' && st.id !== 'neolithic') course(c, y);
  }
  const doors = doorXs(c);
  windowGrid(c, { ground: b.opts?.groundWindows !== false, skipX: doors });
  const passage = (b.opts?.passage ?? []).map((t) => c.pad + t * T + T / 2);
  for (const dx of doors) door(c, dx, { passage: passage.includes(dx) });
  for (const px of passage) if (!doors.includes(px)) door(c, px, { passage: true, w: (b.opts?.passageW as number) ?? 14, h: (b.opts?.passageH as number) ?? Math.min(b.h - 6, 26) });
  for (const t of b.opts?.balcony ?? []) {
    const sTop = c.base - c.storeys * c.storeyH;
    const by = Math.round(sTop + 4);
    const bw = Math.min(26, b.w * T - 6);
    balcony(c, c.pad + t * T + Math.round((T * 2 - bw) / 2) - T / 2, bw, by, Math.round(c.storeyH - 8));
  }
  if (b.opts?.awning) awning(c, c.pad + 4, c.FW - 8, c.base - Math.min(26, c.storeyH + 2), b.opts.awning);
  if (b.opts?.lamps) for (const dx of doors) lampBracket(c, Math.round(dx + st.door.w / 2 + 2), c.base - 22, 1);
  if (st.beams && st.id === 'fustat') beamEnds(c, c.fTop + 4, 11);
  if (b.opts?.band) kufiBand(c, c.fTop + 6);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  if (flat) {
    const r = flatRoof(c);
    if (b.opts?.clutter !== false) roofClutter(c, r, st.id === 'fustat' ? ['jars', 'laundry', 'room', 'catcher', 'plants', 'well', 'pergola'] : st.id === 'neolithic' ? ['jars', 'plants'] : ['jars', 'laundry', 'plants', 'well']);
    if (st.id === 'neolithic') roofHatch(c, r);
    if (st.id === 'neolithic') ochreMotif(c);
  } else if (roof !== 'none') {
    if (b.opts?.gableFront) gableFront(c, roof);
    else pitchedRoof(c, roof, RISE[roof] ?? 10);
  } else {
    // interior wall top
    c.s.fill(c.pad, c.rTop, c.FW, c.fTop - c.rTop, mat('#2a1e1a'), (x, y) => 1 + (y === c.fTop - 1 ? 2 : 0));
  }
}

/** Plaster panels between dark timbers; ground floor of stone; jettied upper floors. */
function halfTimber(c: Ctx) {
  const { s, b } = c;
  const timber = mat('#3a2a20');
  wall(c, c.pad, c.fTop, c.FW, b.h, c.wallM, 'plaster');
  const gs = c.storeyH;
  // stone ground floor
  const stone = mat('#8a8478');
  c.s.fill(c.pad, c.base - gs, c.FW, gs, stone, (x, y) => (y % 6 === 5 || (x + (Math.floor(y / 6) % 2) * 6) % 12 === 0 ? 1.2 : 2.3 + (h2(x >> 3, y >> 2, c.seed) - 0.5) * 0.6));
  for (let i = 1; i < c.storeys; i++) {
    const y = Math.round(c.base - i * gs);
    const top = Math.round(c.base - (i + 1) * gs);
    // posts and rails
    s.rect(c.pad, y - 2, c.FW, 2, tone(timber, 2.2, 0, 0));
    s.rect(c.pad, top, c.FW, 2, tone(timber, 2.4, 0, 0));
    for (let x = c.pad; x < c.pad + c.FW; x += 8) s.rect(x, top, 2, y - top, tone(timber, x % 16 ? 1.8 : 2.2, 0, 0));
    // braces
    for (let x = c.pad + 2; x < c.pad + c.FW - 6; x += 16) {
      if (h2(x, i, c.seed) < 0.5) s.line(x, y - 3, x + 5, top + 2, tone(timber, 1.6, 0, 0));
    }
    // jetty shadow
    s.dshade(c.pad, y, c.FW, 3, tone(c.wallM, 0.4, 0, 0), (_x, yy) => 0.7 - (yy - y) * 0.2);
  }
}

/** Gable end facing the street (port, industrial): triangular or stepped gable, N–S ridge. */
function gableFront(c: Ctx, roof: RoofKind) {
  const { s, b } = c;
  const m = c.roofM;
  const top = c.rTop;
  const bottom = c.fTop;
  const mid = c.pad + c.FW / 2;
  // roof plane seen from above: two slopes split by a vertical ridge
  for (let y = top; y < bottom; y++)
    for (let x = c.pad - 1; x < c.pad + c.FW + 1; x++) {
      const left = x < mid;
      const k = (y - top + 40) % 4;
      const v = (left ? 2.4 : 1.4) + (k === 0 ? -0.6 : 0) + (roof === 'slate' ? (h2(x >> 2, y >> 1, c.seed) - 0.5) * 0.6 : ((x + 40) % 4 === 0 ? 0.5 : 0));
      s.p(x, y, tone(m, v, x, y));
    }
  s.vl(Math.floor(mid), top, bottom - 1, tone(m, 3.4, 0, 0));
  // gable on the facade top
  const gh = Math.min(22, b.h * 0.35);
  const stepped = b.opts?.stepped !== false && c.st.id === 'port';
  for (let y = 0; y < gh; y++) {
    const half = stepped ? Math.max(4, Math.ceil(((y + 1) / gh) * (c.FW / 2) / 5) * 5) : ((y + 1) / gh) * (c.FW / 2);
    for (let x = Math.round(mid - half); x < Math.round(mid + half); x++) {
      const yy = bottom - gh + y;
      if (x < c.pad || x >= c.pad + c.FW) continue;
      const brick = c.st.id === 'industrial' || stepped;
      s.p(x, yy, tone(brick ? mat('#9a5040') : c.wallM, (brick ? ((x + (y % 2) * 3) % 6 === 0 || y % 3 === 2 ? 1.4 : 2.3) : 2.4) + (x === Math.round(mid - half) ? 0.8 : 0), x, yy));
    }
  }
  // clear the sky beside the gable so the roof plane shows through as the side slopes
  const ow = windowAt(c, Math.round(mid - 3), Math.round(bottom - gh * 0.55), 6, 6, c.st.window.kind === 'sash' ? 'sash' : 'arched');
  void ow;
  // hoist beam for warehouses
  if (b.type === 'warehouse') {
    s.rect(Math.round(mid) - 1, bottom - gh - 2, 2, 5, tone(mat('#3a2a20'), 2, 0, 0));
    s.hl(Math.round(mid), Math.round(mid) + 6, bottom - gh, tone(mat('#3a2a20'), 2, 0, 0));
    s.vl(Math.round(mid) + 6, bottom - gh, bottom - gh + 14, hex('#8a7a60'));
  }
  if (c.st.id === 'industrial') chimneys(c);
}

function chimneys(c: Ctx) {
  const s = c.s;
  const brick = mat('#8e4432');
  for (const fx of [0.2, 0.78]) {
    if (h2(fx * 10, 1, c.seed) < 0.3) continue;
    const x = Math.round(c.pad + c.FW * fx);
    const y = c.rTop - 6;
    s.fill(x, y, 6, 12, brick, (xx, yy) => ((yy + (xx % 2)) % 3 === 2 ? 1.3 : 2.2) + (xx === x ? 0.8 : 0));
    s.rect(x - 1, y - 1, 8, 2, tone(mat('#6a625a'), 2.6, 0, 0));
    s.rect(x + 1, y - 3, 2, 2, tone(mat('#a86a4a'), 2.4, 0, 0));
    s.rect(x + 3, y - 3, 2, 2, tone(mat('#a86a4a'), 2, 0, 0));
    s.smoke.push({ x: x + 2 - c.pad, z: c.base - (y - 3) });
  }
}

/** A band of pseudo-Kufic interlace in carved plaster (decorative, not legible text). */
function kufiBand(c: Ctx, y: number) {
  const s = c.s;
  const m = c.trimM;
  s.rect(c.pad + 2, y, c.FW - 4, 5, tone(m, 2.2, 0, 0));
  s.hl(c.pad + 2, c.pad + c.FW - 3, y, tone(m, 3.6, 0, 0));
  s.hl(c.pad + 2, c.pad + c.FW - 3, y + 5, tone(c.wallM, 0.8, 0, 0));
  for (let x = c.pad + 4; x < c.pad + c.FW - 4; x++) {
    const k = (x + c.seed) % 7;
    if (k === 0 || k === 3) s.vl(x, y + 1, y + 3, tone(m, 0.9, 0, 0));
    if (k === 1 || k === 2) s.p(x, y + 3, tone(m, 0.9, 0, 0));
    if (k === 5 && h2(x, y, c.seed) > 0.4) s.p(x, y + 1, tone(m, 0.9, 0, 0));
  }
}

function roofHatch(c: Ctx, r: { x: number; y: number; w: number; h: number }) {
  const s = c.s;
  const x = r.x + Math.floor(r.w * 0.55);
  const y = r.y + Math.floor(r.h * 0.4);
  s.rect(x, y, 8, 6, tone(mat('#1e1820'), 1, 0, 0));
  const lit = c.night && c.R.next() < 0.6;
  if (lit) for (let yy = y + 2; yy < y + 6; yy++) for (let xx = x + 1; xx < x + 7; xx++) s.e(xx, yy, tone(WARM, 2.6 - (yy - y) * 0.2, xx, yy), tone(WARM, 1, xx, yy));
  // ladder poking out
  const wood = mat('#7a5a3a');
  s.vl(x + 2, y - 8, y + 4, tone(wood, 2.6, 0, 0));
  s.vl(x + 5, y - 8, y + 4, tone(wood, 2, 0, 0));
  for (let yy = y - 7; yy < y + 4; yy += 3) s.hl(x + 2, x + 5, yy, tone(wood, 2.4, 0, 0));
  if (lit) s.light({ x: x + 4 - c.pad, y: -(c.base - y) + 3, z: c.base - y, r: 30, color: '#ffa04a', i: 0.55, flicker: 0.2 });
}

function ochreMotif(c: Ctx) {
  const s = c.s;
  const red = mat('#a8402c');
  const y = c.fTop + Math.floor(c.b.h * 0.3);
  for (let x = c.pad + 6; x < c.pad + c.FW - 10; x += 14) {
    if (h2(x, 9, c.seed) < 0.4) continue;
    // stylised geometric/handprint panels
    for (let i = 0; i < 6; i++) s.p(x + i, y + (i % 2), tone(red, 2, 0, 0));
    for (let i = 0; i < 6; i++) s.p(x + i, y + 4 - (i % 2), tone(red, 1.6, 0, 0));
    s.p(x + 2, y + 2, tone(red, 2.4, 0, 0));
  }
}

/* --------------------------------- fustat ---------------------------------- */

/** dar al-wakala: arcade of storerooms, lodgings above, monumental portal. */
function wakala(c: Ctx) {
  const { s, b } = c;
  wall(c, c.pad, c.fTop, c.FW, b.h);
  socle(c, c.pad, c.FW);
  const gH = c.storeyH;
  course(c, Math.round(c.base - gH));
  for (let i = 2; i < c.storeys; i++) course(c, Math.round(c.base - i * gH));
  // ground floor: storeroom arches
  const portal = c.pad + ((b.opts?.portal as number) ?? Math.floor(b.w / 2)) * T + T / 2;
  const passage = (b.opts?.passage ?? []).length > 0;
  for (let x = c.pad + 12; x < c.pad + c.FW - 8; x += 18) {
    if (Math.abs(x - portal) < 22) continue;
    door(c, x, { kind: 'keel', w: 10, h: 16, open: c.night ? h2(x, 1, c.seed) < 0.4 : false });
  }
  // portal: protruding frame, recessed keel arch, carved hood
  const pw = 22;
  const ph = Math.min(b.h - 8, 40);
  const px = Math.round(portal - pw / 2) - 3;
  s.fill(px, c.base - ph - 6, pw + 6, ph + 6, c.trimM, (x, y) => 2.4 + (x === px ? 1 : 0) - (x >= px + pw + 4 ? 0.9 : 0) + (h2(x >> 2, y >> 2, c.seed) - 0.5) * 0.4);
  s.dshade(px + pw + 6, c.base - ph - 4, 3, ph + 4, tone(c.wallM, 0.4, 0, 0), 0.55);
  for (let y = c.base - ph - 3; y < c.base - ph + 1; y++) for (let x = px + 2; x < px + pw + 4; x++) if ((x + y) % 3 === 0) s.p(x, y, tone(c.trimM, 1.2, x, y));
  door(c, portal, { kind: 'keel', w: 16, h: ph - 8, passage, color: '#5a3a24' });
  if (b.opts?.lamps !== false) {
    lampBracket(c, px - 1, c.base - 26, -1);
    lampBracket(c, px + pw + 7, c.base - 26, 1);
  }
  // lodgings: dense small lattice windows
  windowGrid(c, { kind: 'lattice', ground: false });
  for (const t of b.opts?.balcony ?? []) balcony(c, c.pad + t * T - 4, 24, Math.round(c.base - c.storeys * gH + 4), Math.round(gH - 8));
  kufiBand(c, c.fTop + 5);
  beamEnds(c, c.fTop + 1, 12);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  const r = flatRoof(c, 'crenel');
  roofClutter(c, r, ['jars', 'laundry', 'catcher', 'plants', 'room']);
}

/** Synagogue facade: tall arched windows, central door, the geniza opening high up. */
function synagogue(c: Ctx) {
  const { s, b } = c;
  wall(c, c.pad, c.fTop, c.FW, b.h);
  socle(c, c.pad, c.FW);
  course(c, Math.round(c.base - c.storeyH * 1.2));
  const doors = doorXs(c);
  for (const dx of doors) door(c, dx, { kind: 'keel', w: 14, h: 24, open: c.night });
  // tall arched windows with grilles
  const n = Math.max(2, Math.floor(b.w / 2));
  for (let i = 0; i < n; i++) {
    const wx = Math.round(c.pad + ((i + 0.5) * c.FW) / n - 4);
    if (doors.some((d) => Math.abs(d - (wx + 4)) < 12)) continue;
    windowAt(c, wx, c.fTop + 14, 8, 22, 'arched', c.night ? h2(i, 2, c.seed) < 0.7 : false);
  }
  // the geniza: a small dark opening high in the wall
  if (b.opts?.geniza !== false) {
    const gx = c.pad + ((b.opts?.genizaX as number) ?? b.w - 2) * T;
    const gy = c.fTop + 8;
    s.rect(gx - 1, gy - 1, 10, 9, tone(c.trimM, 3, 0, 0));
    s.rect(gx, gy, 8, 7, hex('#120e16'));
    s.hl(gx, gx + 7, gy, hex('#2a2030'));
    s.dshade(gx, gy + 7, 8, 3, tone(c.wallM, 0.5, 0, 0), 0.6);
  }
  if (b.opts?.lamps !== false) for (const dx of doors) lampBracket(c, dx + 10, c.base - 24, 1);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  flatRoof(c, 'plain');
}

/** Mosque enclosure wall with a projecting portal and a minaret behind. */
function mosqueGate(c: Ctx) {
  const { s, b } = c;
  wall(c, c.pad, c.fTop, c.FW, b.h);
  socle(c, c.pad, c.FW);
  const mid = Math.round(c.pad + c.FW / 2);
  // blind keel-arched panels along the wall, each with a high grille
  for (let x = c.pad + 10; x < c.pad + c.FW - 8; x += 16) {
    if (Math.abs(x - mid) < 28) continue;
    for (let y = c.fTop + 12; y < c.base - 8; y++)
      for (let xx = x - 4; xx < x + 4; xx++) {
        const dy = y - (c.fTop + 12);
        if (dy < 5 && Math.abs(xx + 0.5 - x) > (dy / 5) * 4) continue;
        s.p(xx, y, tone(c.wallM, 1.5 + (xx === x - 4 ? -0.4 : 0) + (xx === x + 3 ? 0.5 : 0), xx, y));
      }
    windowAt(c, x - 2, c.fTop + 15, 4, 8, 'lattice', c.night ? h2(x, 4, c.seed) < 0.6 : false);
  }
  kufiBand(c, c.fTop + 5);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  flatRoof(c, 'stepped');
  // minaret rising behind the enclosure (square shaft, small domed top: inferred form)
  const mx = Math.round(c.pad + c.FW * ((b.opts?.minaret as number) ?? 0.78));
  minaretShaft(c, mx, c.rTop + 14, 4);
  // projecting portal, taller than the wall, with a recessed keel-arched niche
  const pw = 40;
  const ph = b.h + 16;
  const px = mid - pw / 2;
  const py = c.base - ph;
  s.fill(px, py, pw, ph, c.trimM, (x, y) => 2.3 + (x <= px + 1 ? 1.1 : 0) - (x >= px + pw - 3 ? 0.9 : 0) + (h2(x >> 2, y >> 1, c.seed) - 0.5) * 0.3 + 0.3 - ((y - py) / ph) * 0.4);
  // its own top seen from above
  s.fill(px, py - 6, pw, 6, c.roof2M, (x, y) => 2.6 + (y === py - 6 ? 1 : 0) + (x === px ? 0.6 : 0));
  merlons(c, 'stepped', px, pw, py);
  s.dshade(px + pw, py + 4, 4, ph - 4, tone(c.wallM, 0.35, 0, 0), 0.65);
  // niche: stepped hood (muqarnas-like corbelling, simplified) and inscription panel
  for (let k = 0; k < 5; k++) s.hl(px + 5 + k, px + pw - 6 - k, py + 8 + k * 2, tone(c.trimM, k % 2 ? 1.4 : 3.2, 0, 0));
  s.fill(px + 6, py + 4, pw - 12, 3, c.trimM, (x) => 1.6 + ((x + c.seed) % 4 === 0 ? 1.6 : 0));
  for (let y = py + 19; y < c.base; y++) {
    s.p(px + 6, y, tone(c.trimM, 3.4, 0, 0));
    s.p(px + pw - 7, y, tone(c.trimM, 1.4, 0, 0));
  }
  door(c, mid, { kind: 'keel', w: 18, h: Math.min(ph - 22, 34), passage: (b.opts?.passage ?? []).length > 0, color: '#4a3020' });
  // hanging lamps either side of the door
  for (const lx of [mid - 13, mid + 12]) {
    s.vl(lx, py + 18, py + 22, hex('#2a2030'));
    s.e(lx, py + 23, hex('#ffe08a'), hex('#c88a3a'));
    s.e(lx, py + 24, hex('#ffb84a'), hex('#a86a2a'));
    s.light({ x: lx - c.pad, y: 3, z: c.base - (py + 24), r: 48, color: '#ffb060', i: 0.75, flicker: 0.12 });
  }
}

function minaretShaft(c: Ctx, cx: number, baseY: number, topY: number) {
  const s = c.s;
  const w = 12;
  const x0 = cx - w / 2;
  topY = Math.max(10, topY);
  s.fill(x0, topY + 10, w, baseY - topY - 10, c.wallM, (x, y) => 2.4 + (x === x0 ? 1 : 0) - (x >= x0 + w - 2 ? 1 : 0) + (h2(x >> 2, y >> 2, c.seed) - 0.5) * 0.4);
  // balcony ring and lantern windows
  s.rect(x0 - 2, topY + 10, w + 4, 2, tone(c.trimM, 3, 0, 0));
  s.hl(x0 - 2, x0 + w + 1, topY + 12, tone(c.trimM, 1.2, 0, 0));
  for (let y = topY + 16; y < baseY - 6; y += 12) windowAt(c, cx - 1, y, 3, 6, 'slit', c.night ? h2(y, 5, c.seed) < 0.6 : false);
  // pavilion + dome
  s.fill(x0 + 2, topY + 4, w - 4, 6, c.wallM, (x) => 2.6 + (x === x0 + 2 ? 0.8 : 0));
  for (let x = x0 + 3; x < x0 + w - 3; x += 2) s.vl(x, topY + 5, topY + 8, tone(mat('#2a2234'), 1, 0, 0));
  s.ellipse(cx, topY + 4, 3.5, 3.5, (x, y) => tone(c.trimM, 2.6 + (x < cx ? 0.9 : 0) - (y - topY) * 0.1, x, y));
  s.vl(cx, topY - 3, topY, hex('#c8a050'));
  s.light({ x: cx - c.pad, y: -(c.base - baseY), z: c.base - topY - 8, r: 34, color: '#ffb060', i: 0.5, flicker: 0.1 });
  s.e(cx, topY + 7, hex('#ffd070'));
}

/** Court: open loggia of keel arches on columns with a lit dais inside. */
function court(c: Ctx) {
  const { s, b } = c;
  wall(c, c.pad, c.fTop, c.FW, b.h);
  socle(c, c.pad, c.FW);
  course(c, Math.round(c.base - c.storeyH));
  const n = Math.max(2, Math.floor((b.w * T - 12) / 20));
  const aw = Math.floor((c.FW - 12) / n);
  const ah = Math.round(c.storeyH - 4);
  for (let i = 0; i < n; i++) {
    const ax = c.pad + 6 + i * aw;
    const inside = (dx: number, dy: number) => {
      if (dx < 2 || dx >= aw - 2) return false;
      const r = (aw - 4) / 2;
      const spring = r * 1.2;
      if (dy >= spring) return dy < ah;
      const t = (spring - dy) / spring;
      return Math.abs(dx + 0.5 - aw / 2) <= r * Math.sqrt(Math.max(0, 1 - t * t * 0.95)) * (1 - t * 0.38);
    };
    for (let dy = 0; dy < ah; dy++)
      for (let dx = 0; dx < aw; dx++) {
        const x = ax + dx;
        const y = c.base - ah + dy;
        if (inside(dx, dy)) {
          // interior: deep shade, warm lamplight toward the back
          if (c.night) s.e(x, y, tone(WARM, 1 + (dy / ah) * 0.9 + h2(x, y, c.seed) * 0.25, x, y), tone(WARM, 0.5 + (dy / ah) * 0.5, x, y));
          else s.p(x, y, tone(mat('#4a3a34'), 1 + dy / ah, x, y));
        } else if (dx < 2 || dx >= aw - 2) s.p(x, y, tone(c.trimM, dx === 0 || dx === aw - 2 ? 3.4 : 2.2, x, y));
      }
    // dais and seated figures inside the middle bays
    if (i === Math.floor(n / 2)) {
      s.rect(ax + 4, c.base - 6, aw - 8, 4, tone(mat('#6a4a3a'), 2, 0, 0));
      s.noE(ax + 4, c.base - 6);
      for (let k = 0; k < 2; k++) {
        const fx = ax + 6 + k * 6;
        s.rect(fx, c.base - 12, 3, 6, tone(mat('#3a2a3a'), 1.2, 0, 0));
        s.rect(fx, c.base - 14, 3, 2, tone(mat('#e8e0d0'), 2.4, 0, 0));
        for (let yy = c.base - 14; yy < c.base - 6; yy++) for (let xx = fx; xx < fx + 3; xx++) s.noE(xx, yy);
      }
    }
  }
  if (c.night) s.light({ x: c.FW / 2, y: 2, z: 10, r: 70, color: '#ffa850', i: 0.55, flicker: 0.08 });
  windowGrid(c, { kind: 'lattice', ground: false });
  kufiBand(c, c.fTop + 5);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  const r = flatRoof(c, 'crenel');
  roofClutter(c, r, ['jars', 'plants']);
}

/** Boundary wall with coping, optional gateways. */
function boundaryWall(c: Ctx) {
  const { s, b } = c;
  wall(c, c.pad, c.fTop, c.FW, b.h);
  socle(c, c.pad, c.FW);
  for (const px of (b.opts?.passage ?? []).map((t) => c.pad + t * T + T / 2)) door(c, px, { passage: true, w: 14, h: Math.min(b.h - 4, 26) });
  for (const dx of doorXs(c)) if (!(b.opts?.passage ?? []).length) door(c, dx);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  if (b.opts?.lamps) for (const px of (b.opts?.passage ?? []).map((t) => c.pad + t * T + T / 2)) lampBracket(c, px + 9, c.base - 22, 1);
  // coping seen from above: a narrow wall top
  flatRoof(c, (b.opts?.crenel as boolean) ? 'crenel' : c.st.parapet === 'stepped' ? 'stepped' : 'none');
}

/** Lean-to shed with a palm-frond roof. */
function shed(c: Ctx) {
  const { s, b } = c;
  const wood = mat('#6a4a30');
  const frond = mat('#a08a50');
  for (let y = c.rTop; y < c.fTop + 4; y++)
    for (let x = c.pad - 2; x < c.pad + c.FW + 2; x++) s.p(x, y, tone(frond, 2 + (vn(x * 3, y * 0.5, 4, c.seed) - 0.5) * 1.6 - (y - c.rTop) / (c.fTop - c.rTop + 4), x, y));
  for (let x = c.pad - 2; x < c.pad + c.FW + 2; x++) if (h2(x, 2, c.seed) > 0.35) s.p(x, c.fTop + 4, tone(frond, 1, 0, 0));
  for (let y = c.fTop + 5; y < c.base; y++)
    for (let x = c.pad; x < c.pad + c.FW; x++) s.p(x, y, tone(mat('#3a2a26'), 1 + (y - c.fTop) / b.h, x, y));
  for (const px of [c.pad + 1, c.pad + c.FW - 3]) s.rect(px, c.fTop + 4, 2, b.h - 4, tone(wood, 2, 0, 0));
}

/* --------------------------------- archive --------------------------------- */

const SPINES = ['#7a2a2a', '#2a4a6a', '#3a5a3a', '#6a4a2a', '#8a6a3a', '#4a2a4a', '#a8783a', '#2a3a3a', '#5a2a1e', '#c8b090', '#3a2a5a', '#6a6a4a'];

/** Floor-to-ceiling bookshelves, optional gallery and rolling ladders. */
function shelves(c: Ctx) {
  const { s, b } = c;
  const wood = mat('#4a2e20');
  const wood2 = mat('#6a442e');
  const gallery = (b.opts?.gallery as number) ?? (b.h > 90 ? Math.round(b.h * 0.5) : 0);
  // carcass
  s.fill(c.pad, c.fTop, c.FW, b.h, wood, () => 1.6);
  const shelfH = 11;
  const bayW = 26;
  for (let bx = c.pad; bx < c.pad + c.FW; bx += bayW) {
    const bw = Math.min(bayW, c.pad + c.FW - bx);
    // uprights
    s.fill(bx, c.fTop, 2, b.h, wood2, (x) => (x === bx ? 3 : 2));
    for (let y = c.fTop + 8; y < c.base - 4; y += shelfH) {
      if (gallery && Math.abs(c.base - gallery - y) < 6) continue;
      // books on this shelf
      let x = bx + 2;
      const R = (n: number) => h2(x, y + n, c.seed);
      while (x < bx + bw - 1) {
        const bwid = 1 + Math.floor(R(1) * 3);
        const bh = 6 + Math.floor(R(2) * 4);
        if (R(3) < 0.06) {
          x += 2 + Math.floor(R(4) * 3);
          continue;
        }
        const m = mat(SPINES[Math.floor(R(5) * SPINES.length)]);
        for (let xx = x; xx < Math.min(x + bwid, bx + bw - 1); xx++)
          for (let yy = y + shelfH - 1 - bh; yy < y + shelfH - 1; yy++) s.p(xx, yy, tone(m, 2 + (xx === x ? 0.6 : 0) - (yy - y) * 0.03 + (yy === y + shelfH - 1 - bh ? 0.8 : 0), xx, yy));
        if (bh > 7 && R(6) < 0.5) s.p(x, y + shelfH - 4, hex('#d8b860'));
        x += bwid;
      }
      // shelf board
      s.hl(bx + 2, bx + bw - 1, y + shelfH - 1, tone(wood2, 3, 0, 0));
      s.hl(bx + 2, bx + bw - 1, y + shelfH, tone(wood, 0.6, 0, 0));
    }
  }
  // gallery walkway with balustrade
  if (gallery) {
    const gy = c.base - gallery;
    s.fill(c.pad, gy - 2, c.FW, 6, wood2, (x, y) => (y === gy - 2 ? 3.4 : 2.2));
    s.dshade(c.pad, gy + 4, c.FW, 4, tone(wood, 0.4, 0, 0), (_x, y) => 0.7 - (y - gy - 4) * 0.17);
    for (let x = c.pad + 2; x < c.pad + c.FW; x += 4) s.vl(x, gy - 9, gy - 3, tone(mat('#b88a4a'), 2.6, 0, 0));
    s.hl(c.pad, c.pad + c.FW - 1, gy - 10, tone(mat('#b88a4a'), 3.4, 0, 0));
    s.hl(c.pad, c.pad + c.FW - 1, gy - 9, tone(mat('#b88a4a'), 2, 0, 0));
    // little brass lamps along the rail
    for (let x = c.pad + 20; x < c.pad + c.FW - 10; x += 52) {
      s.rect(x, gy - 13, 3, 3, hex('#3a4a2a'));
      s.e(x + 1, gy - 11, hex('#ffe0a0'));
      s.light({ x: x + 1 - c.pad, y: 0, z: gallery + 11, r: 44, color: '#ffc878', i: 0.55, flicker: 0.03 });
    }
  }
  // cornice
  s.fill(c.pad, c.fTop, c.FW, 5, wood2, (x, y) => (y === c.fTop ? 3.6 : y === c.fTop + 4 ? 1 : 2.6));
  for (let x = c.pad; x < c.pad + c.FW; x += 3) s.p(x, c.fTop + 3, tone(wood2, 1.2, 0, 0));
  // rolling ladders
  for (const t of (b.opts?.ladders as number[]) ?? []) {
    const lx = c.pad + t * T;
    const top = c.fTop + 6;
    const wd = mat('#8a5a34');
    s.hl(c.pad, c.pad + c.FW - 1, top - 1, tone(mat('#b88a4a'), 3, 0, 0));
    for (let y = top; y < c.base; y++) {
      const off = Math.round(((y - top) / (c.base - top)) * 7);
      s.p(lx + off, y, tone(wd, 2.8, 0, 0));
      s.p(lx + off + 6, y, tone(wd, 2, 0, 0));
      if ((y - top) % 5 === 0) s.hl(lx + off, lx + off + 6, y, tone(wd, 2.4, 0, 0));
    }
  }
  // the wall top above (dark ceiling)
  s.fill(c.pad, c.rTop, c.FW, c.fTop - c.rTop, mat('#1e1614'), (x, y) => 0.8 + (y >= c.fTop - 2 ? 1.6 : 0) + (h2(x, y, 1) - 0.5) * 0.2);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
}

/** Panelled wall: wainscot, dark wallpaper, frames, sconces, tall moonlit windows. */
function archiveWall(c: Ctx) {
  const { s, b } = c;
  const paper = mat((b.opts?.wall as string) ?? '#3a2a3a');
  const wood = mat('#4a2e20');
  s.fill(c.pad, c.fTop, c.FW, b.h, paper, (x, y) => 2 + ((x + (y >> 3)) % 8 === 0 ? 0.6 : 0) + ((x >> 2) % 2 === (y >> 2) % 2 ? 0.15 : 0) + 0.3 - ((y - c.fTop) / b.h) * 0.5);
  const wain = Math.min(34, b.h * 0.35);
  s.fill(c.pad, c.base - wain, c.FW, wain, wood, (x, y) => ((x - c.pad) % 18 === 0 ? 3 : (x - c.pad) % 18 === 17 ? 1 : (y - (c.base - wain)) % 16 === 0 ? 2.8 : 2) + (vn(x * 3, y * 0.4, 5, c.seed) - 0.5) * 0.4);
  s.hl(c.pad, c.pad + c.FW - 1, c.base - wain, tone(mat('#b88a4a'), 3.2, 0, 0));
  // cornice
  s.fill(c.pad, c.fTop, c.FW, 5, wood, (x, y) => (y === c.fTop ? 3.4 : y === c.fTop + 4 ? 1 : 2.4));
  // windows (moonlight: cool emissive)
  const wins = (b.opts?.windowsAt as number[]) ?? [];
  for (const t of wins) {
    const wx = c.pad + t * T + 2;
    const wy = c.fTop + 10;
    const ww = 14;
    const wh = Math.min(b.h - wain - 18, 46);
    const r = ww / 2;
    for (let y = wy - 2; y < wy + wh + 2; y++)
      for (let x = wx - 2; x < wx + ww + 2; x++) {
        const inArch = y >= wy + r || (x + 0.5 - (wx + r)) ** 2 + (y + 0.5 - (wy + r)) ** 2 <= r * r;
        const inFrame = y >= wy + r - 2 ? x >= wx - 2 && x < wx + ww + 2 : (x + 0.5 - (wx + r)) ** 2 + (y + 0.5 - (wy + r)) ** 2 <= (r + 2) ** 2;
        if (inArch && x >= wx && x < wx + ww && y < wy + wh) {
          const mull = x === wx + Math.floor(ww / 2) || (y - wy) % 8 === 7;
          if (mull) s.p(x, y, tone(wood, 1.4, x, y));
          else s.e(x, y, tone(mat('#7a9ad8'), 2.4 + (1 - (y - wy) / wh) * 1.2 + (x < wx + 4 ? 0.4 : 0), x, y), tone(mat('#3a4a7a'), 2, x, y));
        } else if (inFrame) s.p(x, y, tone(mat('#b88a4a'), 2.4, x, y));
      }
    s.light({ x: wx + ww / 2 - c.pad, y: 6, z: 24, r: 64, color: '#7aa0ff', i: 0.45, flicker: 0 });
  }
  // framed pictures and maps
  for (const t of (b.opts?.frames as number[]) ?? []) {
    const fx = c.pad + t * T;
    const fy = c.fTop + 14;
    const fw = 18;
    const fh = 14;
    s.rect(fx - 1, fy - 1, fw + 2, fh + 2, tone(mat('#c8a050'), 3, 0, 0));
    s.fill(fx, fy, fw, fh, mat('#d8c8a0'), (x, y) => 2.4 + (fn(x, y, 5, c.seed) - 0.5) * 1.6);
    for (let i = 0; i < 4; i++) s.line(fx + 2 + i * 4, fy + 3 + (i % 2) * 3, fx + 4 + i * 4, fy + 9, tone(mat('#6a5a3a'), 1.6, 0, 0));
  }
  // sconces
  for (const t of (b.opts?.sconces as number[]) ?? []) {
    const sx = c.pad + t * T + T / 2;
    const sy = c.base - wain - 16;
    s.rect(sx - 1, sy + 2, 3, 4, hex('#b88a4a'));
    s.e(sx, sy, hex('#fff0b8'));
    s.e(sx, sy + 1, hex('#ffc060'));
    s.light({ x: sx - c.pad, y: 2, z: c.base - sy, r: 56, color: '#ffc070', i: 0.75, flicker: 0.1 });
  }
  // wall top seen from above: dark for thick outer walls, a moulded wooden cap for partitions
  const capM = mat(c.b.d <= 1 ? '#4a2e20' : '#1e1614');
  s.fill(c.pad, c.rTop, c.FW, c.fTop - c.rTop, capM, (x, y) => (c.b.d <= 1 ? (y === c.rTop ? 3.4 : y === c.rTop + 1 ? 2.6 : y >= c.fTop - 2 ? 2.8 : 1.5) : 0.8 + (y >= c.fTop - 2 ? 1.6 : 0)) + (h2(x, y, 4) - 0.5) * 0.2);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
}

/** Grand doors: the Council (carved, brass emblem) or the gallery arch. */
function archiveDoors(c: Ctx) {
  const { s, b } = c;
  archiveWall(c);
  const kind = (b.opts?.kind as string) ?? 'council';
  const cx = c.pad + c.FW / 2;
  const dw = kind === 'council' ? 28 : 26;
  const dh = Math.min(b.h - 14, kind === 'council' ? 50 : 44);
  const x0 = Math.round(cx - dw / 2);
  const y0 = c.base - dh;
  const stone = mat(kind === 'council' ? '#8a7a6a' : '#9a8e7a');
  // surround
  for (let y = y0 - 8; y < c.base; y++)
    for (let x = x0 - 6; x < x0 + dw + 6; x++) {
      const r = dw / 2 + 6;
      const inOuter = y >= y0 + dw / 2 - 6 || (x + 0.5 - cx) ** 2 + (y + 0.5 - (y0 + dw / 2 - 2)) ** 2 <= r * r;
      if (inOuter) s.p(x, y, tone(stone, 2.4 + (x < x0 - 3 ? 0.8 : 0) - (x > x0 + dw + 2 ? 0.8 : 0) + (h2(x >> 2, y >> 2, 3) - 0.5) * 0.4, x, y));
    }
  for (let y = y0; y < c.base; y++)
    for (let x = x0; x < x0 + dw; x++) {
      const r = dw / 2;
      const inArch = y >= y0 + r || (x + 0.5 - cx) ** 2 + (y + 0.5 - (y0 + r)) ** 2 <= r * r;
      if (!inArch) continue;
      if (kind === 'council') {
        const leaf = mat('#5a2a1e');
        const dx = x - x0;
        const v = dx === Math.floor(dw / 2) ? 0.8 : (dx % 7 === 1 || (y - y0) % 12 === 2) ? 2.8 : 1.9;
        s.p(x, y, tone(leaf, v, x, y));
      } else {
        // gallery: an open arch into a warm corridor of older shelves
        const d = (y - y0) / dh;
        s.e(x, y, tone(WARM, 1.4 + d * 1.1 + (Math.abs(x - cx) < 4 ? 0.6 : 0), x, y), tone(WARM, 0.8 + d * 0.5, x, y));
        if ((x - x0) % 6 === 0 && y > y0 + 10) {
          s.p(x, y, tone(mat('#3a2418'), 1.5, x, y));
          s.noE(x, y);
        }
      }
    }
  if (kind === 'council') {
    // brass emblem: a ring and a quill
    const ey = y0 + 14;
    s.disc(cx, ey, 5, (x, y) => tone(mat('#c8a040'), 2.8 + (x < cx ? 0.6 : 0), x, y));
    s.disc(cx, ey, 3, (x, y) => tone(mat('#5a2a1e'), 2, x, y));
    s.line(cx - 2, ey + 2, cx + 2, ey - 2, hex('#f0d070'));
    s.p(Math.round(cx) - 3, y0 + dh * 0.6, hex('#e8c050'));
    s.p(Math.round(cx) + 2, y0 + dh * 0.6, hex('#e8c050'));
    for (const lx of [x0 - 10, x0 + dw + 9]) {
      s.rect(lx - 1, y0 + 6, 3, 5, hex('#b88a4a'));
      s.e(lx, y0 + 4, hex('#fff0b8'));
      s.e(lx, y0 + 5, hex('#ffc060'));
      s.light({ x: lx - c.pad, y: 2, z: dh - 4, r: 50, color: '#ffc070', i: 0.7, flicker: 0.1 });
    }
  } else {
    s.light({ x: cx - c.pad, y: 2, z: 14, r: 60, color: '#ffb060', i: 0.6, flicker: 0.04 });
    // banner-sign plates beside the arch
    s.rect(x0 - 2, y0 - 12, dw + 4, 5, tone(mat('#2a3a2a'), 2, 0, 0));
    for (let x = x0; x < x0 + dw; x += 3) s.p(x, y0 - 10, hex('#d8c070'));
  }
}

/** Evidence board: cork, pinned papers, photographs, red threads. */
function evidenceBoard(c: Ctx) {
  const { s, b } = c;
  archiveWall(c);
  const bx = c.pad + 6;
  const bw = c.FW - 12;
  const by = c.fTop + 10;
  const bh = Math.min(b.h - 28, 54);
  s.rect(bx - 2, by - 2, bw + 4, bh + 4, tone(mat('#6a442e'), 2.6, 0, 0));
  s.hl(bx - 2, bx + bw + 1, by - 2, tone(mat('#6a442e'), 3.6, 0, 0));
  s.fill(bx, by, bw, bh, mat('#a87848'), (x, y) => 2.1 + (h2(x, y, 5) - 0.5) * 0.9);
  const R = c.R;
  const pins: [number, number][] = [];
  const papers = Math.floor((bw * bh) / 150);
  for (let i = 0; i < papers; i++) {
    const pw = 7 + Math.floor(R.next() * 7);
    const ph = 6 + Math.floor(R.next() * 6);
    const px = bx + 2 + Math.floor(R.next() * (bw - pw - 4));
    const py = by + 2 + Math.floor(R.next() * (bh - ph - 4));
    const kind = R.next();
    const m = mat(kind < 0.15 ? '#5a6a7a' : kind < 0.3 ? '#d8c890' : '#ece4d0');
    s.fill(px, py, pw, ph, m, (x, y) => 2.8 + (x === px ? 0.5 : 0) - (y === py + ph - 1 ? 0.8 : 0));
    if (kind >= 0.15) for (let ly = py + 2; ly < py + ph - 1; ly += 2) for (let lx = px + 1; lx < px + pw - 1; lx++) if (h2(lx, ly, i) > 0.3) s.p(lx, ly, tone(mat('#4a4a5a'), 1.6, 0, 0));
    else s.fill(px + 1, py + 1, pw - 2, ph - 2, mat('#3a4a5a'), (x, y) => 1.6 + fn(x, y, 3, i) * 1.4);
    s.dshade(px + 1, py + ph, pw, 1, tone(mat('#a87848'), 0.6, 0, 0), 0.8);
    pins.push([px + Math.floor(pw / 2), py + 1]);
  }
  // red threads between pins
  for (let i = 0; i < pins.length - 1; i++) {
    if (R.next() < 0.35) continue;
    const a = pins[i];
    const bb = pins[(i + 1 + Math.floor(R.next() * 3)) % pins.length];
    s.line(a[0], a[1], bb[0], bb[1], hex('#c82828'));
  }
  for (const [x, y] of pins) {
    s.p(x, y, hex('#e83a3a'));
    s.p(x, y - 1, hex('#ff8a8a'));
  }
  // picture lamp above
  s.rect(c.pad + c.FW / 2 - 8, by - 6, 16, 2, hex('#b88a4a'));
  s.e(c.pad + c.FW / 2 - 6, by - 4, hex('#fff0c0'));
  s.e(c.pad + c.FW / 2 + 5, by - 4, hex('#fff0c0'));
  s.light({ x: c.FW / 2, y: 2, z: b.h - 20, r: 70, color: '#ffd090', i: 0.7, flicker: 0.02 });
}

/** A wall with a big open arch (passage) into an alcove. */
function archiveArch(c: Ctx) {
  const { s, b } = c;
  archiveWall(c);
  const passage = b.opts?.passage ?? [];
  if (!passage.length) return;
  const x0 = c.pad + passage[0] * T;
  const w = passage.length * T;
  const cx = x0 + w / 2;
  const h = Math.min(b.h - 8, 60);
  const r = w / 2;
  const stone = mat('#8a7a6a');
  for (let y = c.base - h - 6; y < c.base; y++)
    for (let x = x0 - 5; x < x0 + w + 5; x++) {
      const yy = y - (c.base - h);
      const inner = yy >= r || (x + 0.5 - cx) ** 2 + (yy + 0.5 - r) ** 2 <= r * r;
      const outer = yy >= r - 5 ? x >= x0 - 5 && x < x0 + w + 5 : (x + 0.5 - cx) ** 2 + (yy + 0.5 - r) ** 2 <= (r + 5) ** 2;
      if (inner && x >= x0 && x < x0 + w) s.clear(x, y);
      else if (outer) s.p(x, y, tone(stone, 2.4 + (x < x0 - 2 ? 0.8 : 0) - (x >= x0 + w + 2 ? 0.8 : 0) + ((Math.floor(Math.atan2(yy - r, x - cx) * 5) % 2) ? 0.4 : 0), x, y));
    }
}

/* ------------------------------ other kits --------------------------------- */

/** Palaeolithic overhanging rock shelter with a dark mouth and painted wall. */
function shelter(c: Ctx) {
  const { s, b } = c;
  const rock = c.wallM;
  const t = (x: number, y: number) => 2.2 + Math.sin((y + fn(x, y, 20, c.seed) * 10) * 0.5) * 0.45 + (fn(x, y, 9, c.seed + 1) - 0.5) * 1.1 + (vn(x, y, 6, c.seed + 3) > 0.82 ? -0.9 : 0);
  // cliff mass with an irregular top edge
  for (let x = c.pad; x < c.pad + c.FW; x++) {
    const topJ = Math.round(fn(x, 0, 14, c.seed) * 18);
    for (let y = c.rTop + topJ; y < c.base; y++) s.p(x, y, tone(rock, t(x, y) + (y < c.fTop ? 0.4 : 0), x, y));
  }
  // overhang: lit lip, deep shadow beneath
  const mouthTop = c.fTop + 10;
  for (let x = c.pad + 6; x < c.pad + c.FW - 6; x++) {
    const lip = mouthTop + Math.round(Math.sin((x - c.pad) * 0.09) * 3);
    s.p(x, lip - 1, tone(rock, 3.6, x, lip));
    for (let y = lip; y < c.base; y++) {
      const depth = (y - lip) / (c.base - lip);
      const edge = Math.min(x - c.pad - 6, c.pad + c.FW - 6 - x) / 12;
      if (edge < 1 && depth > edge * 1.2 + 0.2) continue;
      s.p(x, y, tone(mat('#3a3038'), 1.6 - depth * 0.8 + (h2(x, y, 3) - 0.5) * 0.3, x, y));
    }
  }
  // painted figures on the back wall (ochre)
  const red = mat('#b0482c');
  for (let i = 0; i < 4; i++) {
    const px = c.pad + 16 + i * Math.floor((c.FW - 32) / 4);
    const py = mouthTop + 6 + (i % 2) * 3;
    s.hl(px, px + 5, py, tone(red, 2, 0, 0));
    s.p(px + 1, py + 1, tone(red, 2, 0, 0));
    s.p(px + 4, py + 1, tone(red, 2, 0, 0));
    s.p(px + 5, py - 1, tone(red, 2, 0, 0));
  }
  // hand stencils
  s.ellipse(c.pad + c.FW * 0.7, mouthTop + 9, 2, 3, (x, y) => tone(red, 2.4, x, y));
  // moss / grass on the top
  for (let x = c.pad; x < c.pad + c.FW; x++) {
    const topJ = Math.round(fn(x, 0, 14, c.seed) * 18);
    for (let k = 0; k < 3; k++) if (h2(x, k, c.seed) > 0.3) s.p(x, c.rTop + topJ + k, tone(mat('#5a7a3a'), 2.4 - k * 0.5, x, k));
  }
}

/** Hide tent on poles (conical). */
function tent(c: Ctx) {
  const { s, b } = c;
  const hide = c.roofM;
  const cx = c.pad + c.FW / 2;
  const top = c.rTop + 4;
  const bh = c.base - top;
  for (let y = top; y < c.base; y++) {
    const half = ((y - top) / bh) * (c.FW / 2 - 1) + 1;
    for (let x = Math.round(cx - half); x < Math.round(cx + half); x++) {
      const u = (x - (cx - half)) / (2 * half);
      const patch = ((Math.floor(u * 5) + Math.floor((y - top) / 9)) % 2) * 0.35;
      s.p(x, y, tone(hide, 2.6 - u * 1.4 + patch + (h2(x, y, c.seed) - 0.5) * 0.3, x, y));
      if (Math.floor(u * 5) !== Math.floor(((x + 1 - (cx - half)) / (2 * half)) * 5) && (y % 3 === 0)) s.p(x, y, tone(hide, 0.8, x, y));
    }
  }
  // poles poking out
  const pole = mat('#6a4a2a');
  for (const dx of [-3, 0, 3]) s.line(cx + dx, top - 6, cx + dx / 3, top + 3, tone(pole, 2.4, 0, 0));
  // door flap
  const dw = 10;
  for (let y = c.base - 16; y < c.base; y++)
    for (let x = Math.round(cx - dw / 2); x < Math.round(cx + dw / 2); x++) {
      const yy = y - (c.base - 16);
      if (Math.abs(x + 0.5 - cx) > (yy / 16) * (dw / 2) + 1) continue;
      if (c.night && c.R.next() < 2) s.e(x, y, tone(WARM, 1.8 + yy / 16, x, y), tone(WARM, 0.8, x, y));
    }
  if (c.night) s.light({ x: cx - c.pad, y: 3, z: 6, r: 40, color: '#ff9a40', i: 0.6, flicker: 0.25 });
}

/** Stepped temple platform (ziggurat) with a shrine on top and a frontal stair. */
function ziggurat(c: Ctx) {
  const { s, b } = c;
  const levels = 3;
  const lh = b.h / levels;
  const m = c.wallM;
  for (let i = 0; i < levels; i++) {
    const inset = i * Math.floor(c.FW / 8);
    const x0 = c.pad + inset;
    const w = c.FW - inset * 2;
    const yb = Math.round(c.base - i * lh);
    const yt = Math.round(yb - lh);
    const tex = (x: number, y: number) => ((y % 4 === 3 || (x + (Math.floor(y / 4) % 2) * 4) % 9 === 0) ? 1.3 : 2.2) + (h2(x >> 3, y >> 2, c.seed) - 0.5) * 0.5;
    s.fill(x0, yt, w, yb - yt, m, (x, y) => tex(x, y) + ((x - x0) % 10 < 2 ? -0.7 : 0) + 0.3 - ((y - yt) / lh) * 0.4);
    s.hl(x0, x0 + w - 1, yt, tone(m, 3.6, 0, 0));
    s.dshade(x0, yb - 3, w, 3, tone(m, 0.6, 0, 0), 0.5);
  }
  // central stair
  const sw = 14;
  const sx = c.pad + c.FW / 2 - sw / 2;
  for (let y = c.base - b.h; y < c.base; y++) s.fill(sx, y, sw, 1, m, (x) => ((y % 3 === 0) ? 3.2 : 1.8) + (x === sx ? 0.6 : 0));
  // shrine on top: glazed blue band
  const top = c.base - b.h;
  const sh = 14;
  s.fill(c.pad + c.FW / 2 - 14, top - sh, 28, sh, m, (x, y) => 2.4 + (x === c.pad + c.FW / 2 - 14 ? 0.8 : 0));
  s.fill(c.pad + c.FW / 2 - 14, top - sh + 3, 28, 3, c.accentM, (x) => 2.4 + ((x % 4) === 0 ? 0.8 : 0));
  door(c, c.pad + c.FW / 2, { kind: 'lintel', w: 6, h: 8, open: c.night });
  merlons(c, 'stepped', c.pad + c.FW / 2 - 14, 28, top - sh);
  // the top plane of the base platform
  s.fill(c.pad, c.rTop, c.FW, c.fTop - c.rTop, c.roofM, (x, y) => 2 + (fn(x, y, 8, c.seed) - 0.5) * 0.7);
}

/** Glazed-brick city gate with towers. */
function glazedGate(c: Ctx) {
  const { s, b } = c;
  const blue = mat('#2a5aa8');
  s.fill(c.pad, c.fTop, c.FW, b.h, blue, (x, y) => ((y % 4 === 3 || (x + (Math.floor(y / 4) % 2) * 4) % 8 === 0) ? 1.3 : 2.2) + (h2(x >> 3, y >> 2, c.seed) - 0.5) * 0.6 + 0.3 - ((y - c.fTop) / b.h) * 0.4);
  // bands of beasts (yellow-brick reliefs, stylised)
  const gold = mat('#d8a840');
  for (let row = 0; row < 3; row++) {
    const y = c.fTop + 10 + row * 14;
    for (let x = c.pad + 6 + (row % 2) * 8; x < c.pad + c.FW - 10; x += 16) {
      s.hl(x, x + 6, y, tone(gold, 2.6, 0, 0));
      s.hl(x + 1, x + 5, y + 1, tone(gold, 2, 0, 0));
      s.p(x + 6, y - 1, tone(gold, 3, 0, 0));
      s.p(x + 1, y + 2, tone(gold, 1.8, 0, 0));
      s.p(x + 5, y + 2, tone(gold, 1.8, 0, 0));
    }
  }
  door(c, c.pad + c.FW / 2, { kind: 'round', w: 18, h: Math.min(b.h - 10, 34), passage: (b.opts?.passage ?? []).length > 0 });
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  flatRoof(c, 'stepped');
}

/** Temple: stylobate, columns, entablature, pediment, tile roof. */
function temple(c: Ctx) {
  const { s, b } = c;
  const marble = mat(c.st.id === 'andes' ? '#9a9284' : '#e4dccb');
  if (c.st.id === 'andes') {
    // Inca temple: fine coursed ashlar, trapezoid niches, thatch roof
    wall(c, c.pad, c.fTop, c.FW, b.h, c.wallM, 'ashlar');
    for (let x = c.pad + 8; x < c.pad + c.FW - 8; x += 14) windowAt(c, x, c.fTop + 10, 7, 12, 'trapezoid', false);
    door(c, c.pad + c.FW / 2, { kind: 'trapezoid', w: 12, h: 22 });
    facadeShade(c, c.pad, c.fTop, c.FW, b.h);
    pitchedRoof(c, 'thatch', 18);
    return;
  }
  const stepH = 6;
  // steps
  for (let i = 0; i < 3; i++) s.fill(c.pad + i, c.base - stepH + i * 2, c.FW - i * 2, 2, marble, (x) => 3 - i * 0.3 + (x === c.pad + i ? 0.5 : 0));
  s.fill(c.pad, c.base - stepH - 2, c.FW, 2, marble, () => 3.4);
  // cella wall behind, in shadow
  s.fill(c.pad + 4, c.fTop + 10, c.FW - 8, b.h - 10 - stepH, marble, (x, y) => 1.2 + (h2(x >> 3, y >> 2, 3) - 0.5) * 0.4);
  door(c, c.pad + c.FW / 2, { kind: 'lintel', w: 12, h: 24, open: c.night });
  // columns
  const n = Math.max(4, Math.floor(c.FW / 12));
  const colTop = c.fTop + 10;
  const colBot = c.base - stepH - 2;
  for (let i = 0; i < n; i++) {
    const x = Math.round(c.pad + 3 + (i * (c.FW - 10)) / (n - 1));
    for (let y = colTop; y < colBot; y++)
      for (let dx = 0; dx < 4; dx++) s.p(x + dx, y, tone(marble, [3.6, 3, 2.4, 1.4][dx] + (dx === 1 && y % 4 === 0 ? -0.3 : 0), x + dx, y));
    s.rect(x - 1, colTop, 6, 2, tone(marble, 3.4, 0, 0));
    s.rect(x - 1, colBot - 1, 6, 1, tone(marble, 3, 0, 0));
  }
  // entablature with painted triglyph frieze
  s.fill(c.pad, c.fTop + 2, c.FW, 8, marble, (x, y) => (y === c.fTop + 2 ? 3.8 : y === c.fTop + 9 ? 1.4 : 2.8));
  for (let x = c.pad + 2; x < c.pad + c.FW - 2; x += 6) s.rect(x, c.fTop + 5, 2, 3, tone(c.accentM, 1.8, 0, 0));
  // pediment as the gable on top of the facade
  const ph = 12;
  for (let y = 0; y < ph; y++) {
    const half = ((y + 1) / ph) * (c.FW / 2 + 2);
    for (let x = Math.round(c.pad + c.FW / 2 - half); x < Math.round(c.pad + c.FW / 2 + half); x++) s.p(x, c.fTop - ph + y + 2, tone(marble, y === ph - 1 ? 1.6 : 2.8 + (Math.abs(x - c.pad - c.FW / 2) > half - 2 ? 0.8 : 0), x, y));
  }
  // roof plane behind
  pitchedRoof(c, 'tile', 6, c.pad, c.FW, c.rTop, c.fTop - ph + 2, 0);
}

/** Stoa: long colonnade with a tiled lean-to roof. */
function stoa(c: Ctx) {
  const { s, b } = c;
  const marble = mat('#e4dccb');
  s.fill(c.pad, c.fTop, c.FW, b.h, marble, (x, y) => 1.2 + (h2(x >> 3, y >> 2, 3) - 0.5) * 0.3);
  for (let x = c.pad + 10; x < c.pad + c.FW - 10; x += 22) door(c, x, { kind: 'lintel', w: 10, h: 18, open: c.night && h2(x, 2, c.seed) < 0.6 });
  for (let x = c.pad + 2; x < c.pad + c.FW - 2; x += 11) for (let y = c.fTop + 6; y < c.base - 2; y++) for (let dx = 0; dx < 3; dx++) s.p(x + dx, y, tone(marble, [3.4, 2.6, 1.6][dx], x + dx, y));
  s.fill(c.pad, c.fTop, c.FW, 6, marble, (x, y) => (y === c.fTop ? 3.8 : 2.8));
  s.fill(c.pad, c.base - 2, c.FW, 2, marble, () => 3.2);
  pitchedRoof(c, 'tile', 6);
}

/** Han timber hall: red columns, white walls, bracket sets, grey tile roof. */
function hanHall(c: Ctx, tower = false) {
  const { s, b } = c;
  const red = mat('#9a2e22');
  const earth = mat('#8a7e6c');
  // rammed-earth / stone platform
  const plat = 6;
  s.fill(c.pad - 2, c.base - plat, c.FW + 4, plat, earth, (x, y) => (y === c.base - plat ? 3.4 : 2) + (h2(x >> 2, y, 2) - 0.5) * 0.5);
  const levels = tower ? Math.max(2, c.storeys) : 1;
  const lh = (b.h - plat) / levels;
  for (let i = 0; i < levels; i++) {
    const yb = Math.round(c.base - plat - i * lh);
    const yt = Math.round(yb - lh);
    const inset = tower ? i * 3 : 0;
    const x0 = c.pad + inset;
    const w = c.FW - inset * 2;
    wall(c, x0, yt, w, yb - yt, c.wallM, 'stucco');
    // columns
    for (let x = x0; x < x0 + w; x += Math.max(12, Math.floor(w / 4))) s.fill(x, yt, 3, yb - yt, red, (xx) => (xx === x ? 3.2 : 2) as number);
    s.fill(x0 + w - 3, yt, 3, yb - yt, red, (xx) => (xx === x0 + w - 3 ? 2.6 : 1.6) as number);
    // windows / doors
    if (i === 0) {
      for (const dx of doorXs(c)) door(c, dx);
      for (let x = x0 + 8; x < x0 + w - 12; x += 26) if (!doorXs(c).some((d) => Math.abs(d - x - 5) < 14)) windowAt(c, x, yt + 8, 10, 9, 'lattice');
    } else for (let x = x0 + 6; x < x0 + w - 10; x += 16) windowAt(c, x, yt + 6, 8, 8, 'lattice');
    // bracket sets under the eave
    for (let x = x0 + 2; x < x0 + w - 2; x += 6) {
      s.rect(x, yt + 1, 4, 2, tone(red, 2.4, 0, 0));
      s.p(x + 1, yt, tone(mat('#3a6a5a'), 2.6, 0, 0));
    }
    // intermediate eave for towers
    if (tower && i < levels - 1) {
      const ey = yt - 2;
      for (let y = ey - 5; y < ey + 1; y++)
        for (let x = x0 - 6 + (y - (ey - 5) < 1 ? 2 : 0); x < x0 + w + 6; x++) s.p(x, y, tone(c.roofM, ((x - x0 + 60) % 3 === 0 ? 2.8 : 1.6) + (y === ey ? -0.6 : 0), x, y));
      s.dshade(x0, ey + 1, w, 3, tone(c.wallM, 0.4, 0, 0), 0.6);
    }
  }
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  pitchedRoof(c, 'han', tower ? 10 : 14);
}

/** Sahelian mosque: buttresses with pinnacles, toron, a central tower. */
function sahelMosque(c: Ctx) {
  const { s, b } = c;
  wall(c, c.pad, c.fTop, c.FW, b.h);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  flatRoof(c, 'toron');
  const m = c.wallM;
  const cap = mat('#e8dcc0');
  const banco = (x0: number, w: number) => (xx: number, y: number) => 2.4 + (xx === x0 ? 1 : 0) - (xx >= x0 + w - 1 ? 0.9 : 0) + (vn(xx * 3, y * 0.25, 9, c.seed) - 0.5) * 0.6;
  // buttresses rising above the parapet into pinnacles capped with ostrich-egg-like finials
  for (let x = c.pad + 2; x < c.pad + c.FW - 6; x += 12) {
    s.fill(x, c.fTop - 8, 6, b.h + 8, m, banco(x, 6));
    s.poly([[x, c.fTop - 8], [x + 6, c.fTop - 8], [x + 4, c.fTop - 18], [x + 2, c.fTop - 18]], (xx, y) => tone(m, 2.6 + (xx < x + 3 ? 0.7 : -0.2), xx, y));
    s.p(x + 2, c.fTop - 19, tone(cap, 3.2, 0, 0));
    s.p(x + 3, c.fTop - 19, tone(cap, 2.6, 0, 0));
    s.dshade(x + 6, c.fTop, 2, b.h, tone(m, 0.6, 0, 0), 0.45);
  }
  // central tower with toron and a crowning pinnacle
  const cx = Math.round(c.pad + c.FW / 2);
  const tw = 22;
  s.fill(cx - tw / 2, c.fTop - 30, tw, b.h + 30, m, banco(cx - tw / 2, tw));
  s.poly([[cx - tw / 2, c.fTop - 30], [cx + tw / 2, c.fTop - 30], [cx + 5, c.fTop - 42], [cx - 5, c.fTop - 42]], (x, y) => tone(m, 2.7 + (x < cx ? 0.7 : -0.2), x, y));
  s.fill(cx - 1, c.fTop - 46, 3, 4, cap, () => 3);
  for (let y = c.fTop - 26; y < c.base - 12; y += 9)
    for (let x = cx - tw / 2 + 3; x < cx + tw / 2 - 2; x += 5) {
      s.rect(x, y, 2, 2, tone(mat(c.st.beams ?? '#6a4a30'), 2.4, 0, 0));
      s.p(x, y, tone(mat(c.st.beams ?? '#6a4a30'), 3.4, 0, 0));
    }
  // toron rows across the facade
  for (let y = c.fTop + 6; y < c.base - 10; y += 10) beamEnds(c, y, 5, true);
  door(c, cx, { kind: 'plank', w: 10, h: 18 });
}

/** Round granary with a thatched cap (Sahel) or a mud bin (Neolithic). */
function granary(c: Ctx) {
  const { s, b } = c;
  const cx = c.pad + c.FW / 2;
  const m = c.wallM;
  const r = c.FW / 2 - 1;
  for (let y = c.fTop; y < c.base; y++)
    for (let x = Math.round(cx - r); x < Math.round(cx + r); x++) {
      const u = (x + 0.5 - cx) / r;
      s.p(x, y, tone(m, 2.3 - u * 1.2 + (vn(x * 3, y * 0.3, 7, c.seed) - 0.5) * 0.5 - (y > c.base - 4 ? 0.6 : 0), x, y));
    }
  const capTop = c.rTop - 10;
  for (let y = capTop; y < c.fTop + 3; y++) {
    const half = ((y - capTop) / (c.fTop + 3 - capTop)) * (r + 3);
    for (let x = Math.round(cx - half); x < Math.round(cx + half); x++) s.p(x, y, tone(c.st.id === 'sahel' ? mat('#b0904e') : c.roofM, 2.5 - ((x - cx) / Math.max(1, half)) * 1.1 + (vn(x * 2.5, y * 0.4, 4, c.seed) - 0.5) * 1.2, x, y));
  }
  s.rect(cx - 2, c.fTop + 4, 4, 4, tone(mat('#2a2030'), 1, 0, 0));
}

/** Modernist concrete block: pilotis, ribbon windows, brise-soleil. */
function block(c: Ctx) {
  const { s, b } = c;
  const conc = mat('#b8b4ac');
  wall(c, c.pad, c.fTop, c.FW, b.h, conc, 'concrete');
  const pil = 14;
  // open ground floor on pilotis
  for (let y = c.base - pil; y < c.base; y++) for (let x = c.pad + 2; x < c.pad + c.FW - 2; x++) s.p(x, y, tone(mat('#3a3a40'), 1 + (y - (c.base - pil)) / pil, x, y));
  for (let x = c.pad + 4; x < c.pad + c.FW - 4; x += 20) s.fill(x, c.base - pil, 4, pil, conc, (xx) => (xx === x ? 3.4 : 2.2));
  door(c, c.pad + c.FW / 2, { kind: 'glass', w: 12, h: 12, open: c.night });
  const storeyH = (b.h - pil) / Math.max(1, c.storeys - 1);
  for (let i = 0; i < c.storeys - 1; i++) {
    const y = Math.round(c.base - pil - (i + 1) * storeyH + 4);
    windowAt(c, c.pad + 4, y, c.FW - 8, Math.round(storeyH - 9), 'ribbon');
    s.hl(c.pad, c.pad + c.FW - 1, Math.round(c.base - pil - i * storeyH) - 1, tone(conc, 3.6, 0, 0));
  }
  // brise-soleil fins
  for (let x = c.pad + 6; x < c.pad + c.FW - 4; x += 8) s.fill(x, c.fTop + 4, 1, b.h - pil - 6, conc, () => 3.2);
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  const r = flatRoof(c, 'none');
  // water tank and aerial
  s.fill(r.x + 6, r.y + 3, 10, 7, mat('#7a7a80'), (x) => 2.4 + (x === r.x + 6 ? 0.8 : 0));
  s.vl(r.x + r.w - 8, r.y - 6, r.y + 6, hex('#3a3a40'));
  s.hl(r.x + r.w - 11, r.x + r.w - 5, r.y - 4, hex('#3a3a40'));
}

/** Colonial civic building: arcade, pilasters, central clock tower. */
function civic(c: Ctx) {
  const { s, b } = c;
  wall(c, c.pad, c.fTop, c.FW, b.h, c.wallM, 'stucco');
  socle(c, c.pad, c.FW);
  // arcade on the ground floor
  const ah = Math.round(c.storeyH - 2);
  for (let x = c.pad + 4; x < c.pad + c.FW - 14; x += 16) {
    const cx = x + 7;
    for (let y = c.base - ah; y < c.base; y++)
      for (let xx = x + 2; xx < x + 12; xx++) {
        const yy = y - (c.base - ah);
        const r = 5;
        if (yy < r && (xx + 0.5 - cx) ** 2 + (yy + 0.5 - r) ** 2 > r * r) continue;
        if (c.night) s.e(xx, y, tone(WARM, 1.4 + yy / ah, xx, y), tone(WARM, 0.6, xx, y));
        else s.p(xx, y, tone(mat('#4a4038'), 1 + yy / ah, xx, y));
      }
  }
  if (c.night) s.light({ x: c.FW / 2, y: 3, z: 10, r: 80, color: '#ffc080', i: 0.6 });
  course(c, Math.round(c.base - c.storeyH));
  for (let x = c.pad; x < c.pad + c.FW; x += 16) s.fill(x, c.fTop + 4, 3, c.storeyH * (c.storeys - 1) - 4, c.trimM, (xx) => (xx === x ? 3.6 : 2.8) as number);
  windowGrid(c, { kind: 'colonial', ground: false, margin: 8 });
  // cornice and parapet balustrade
  s.fill(c.pad, c.fTop, c.FW, 5, c.trimM, (x, y) => (y === c.fTop ? 3.8 : y === c.fTop + 4 ? 1.4 : 3));
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  flatRoof(c, 'none');
  // clock tower
  const cx = c.pad + c.FW / 2;
  const tTop = 6;
  const tBot = c.fTop + 4;
  s.fill(cx - 9, tTop + 10, 18, tBot - tTop - 10, c.wallM, (x, y) => 2.4 + (x === cx - 9 ? 1 : 0) - (x >= cx + 7 ? 0.8 : 0));
  s.disc(cx, tTop + 20, 5, (x, y) => tone(mat('#f0ece0'), 3.2, x, y));
  s.line(cx, tTop + 20, cx, tTop + 16, hex('#2a2a30'));
  s.line(cx, tTop + 20, cx + 3, tTop + 20, hex('#2a2a30'));
  if (c.night) for (let y = tTop + 15; y < tTop + 25; y++) for (let x = cx - 5; x < cx + 6; x++) if ((x + 0.5 - cx) ** 2 + (y + 0.5 - tTop - 20) ** 2 <= 25 && s.has(x, y)) s.e(x, y, tone(mat('#fff4d0'), 3.4, x, y));
  for (let y = tTop; y < tTop + 10; y++) {
    const half = ((y - tTop) / 10) * 11;
    for (let x = Math.round(cx - half); x < Math.round(cx + half); x++) s.p(x, y, tone(c.roofM, 2.4 - (x - cx) / 6, x, y));
  }
}

/** Quechua storehouse (qollqa): small round stone building with thatch. */
function storehouse(c: Ctx) {
  granary(c);
}

/** Mill: tall brick block with rows of windows. */
function mill(c: Ctx) {
  const { b } = c;
  wall(c, c.pad, c.fTop, c.FW, b.h, c.wallM, 'brick');
  socle(c, c.pad, c.FW);
  for (let i = 1; i < c.storeys; i++) course(c, Math.round(c.base - i * c.storeyH), c.pad, c.FW, mat('#c8bca8'));
  windowGrid(c, { kind: 'sash', ground: true, skipX: doorXs(c) });
  for (const dx of doorXs(c)) door(c, dx, { kind: 'roller', w: 14, h: 18 });
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  pitchedRoof(c, 'slate', 8);
  chimneys(c);
}

/** Windbreak of hides on stakes (open shelter). */
function windbreak(c: Ctx) {
  const { s, b } = c;
  const hide = c.roofM;
  for (let x = c.pad; x < c.pad + c.FW; x++) {
    const sag = Math.round(Math.sin(((x - c.pad) / c.FW) * Math.PI * 3) * 2);
    for (let y = c.fTop + 4 + sag; y < c.base - 2; y++) s.p(x, y, tone(hide, 2.2 - (y - c.fTop) / b.h + (h2(x >> 2, y >> 3, c.seed) - 0.5) * 0.6, x, y));
  }
  for (let x = c.pad + 1; x < c.pad + c.FW; x += 12) s.vl(x, c.fTop, c.base - 1, tone(mat('#6a4a2a'), 2.4, 0, 0));
}

/* ------------------------------- dispatcher -------------------------------- */

type Painter = (c: Ctx) => void;

const PAINTERS: Record<string, Painter> = {
  'fustat:wakala': wakala,
  'fustat:synagogue': synagogue,
  'fustat:mosque-gate': mosqueGate,
  'fustat:court': court,
  'fustat:wall': boundaryWall,
  'fustat:shed': shed,
  'archive:shelves': shelves,
  'archive:wall': archiveWall,
  'archive:windows': archiveWall,
  'archive:doors': archiveDoors,
  'archive:board': evidenceBoard,
  'archive:arch': archiveArch,
  'palaeo:shelter': shelter,
  'palaeo:tent': tent,
  'palaeo:windbreak': windbreak,
  'neolithic:granary': granary,
  'mesopotamia:temple': ziggurat,
  'mesopotamia:gate': glazedGate,
  'mesopotamia:wall': boundaryWall,
  'polis:temple': temple,
  'polis:stoa': stoa,
  'han:hall': (c) => hanHall(c, false),
  'han:house': (c) => hanHall(c, false),
  'han:tower': (c) => hanHall(c, true),
  'han:gate': (c) => hanHall(c, true),
  'sahel:mosque': sahelMosque,
  'sahel:granary': granary,
  'andes:temple': temple,
  'andes:storehouse': storehouse,
  'port:warehouse': (c) => {
    c.b.opts = { gableFront: true, ...c.b.opts };
    house(c);
  },
  'port:house': (c) => {
    c.b.opts = { gableFront: true, ...c.b.opts };
    house(c);
  },
  'industrial:mill': mill,
  'industrial:house': (c) => {
    c.b.opts = { gableFront: false, ...c.b.opts };
    house(c);
  },
  'civic20:civic': civic,
  'civic20:block': block,
};

function padFor(kit: StyleId, type: string, roof: RoofKind): number {
  if (roof === 'han' || kit === 'han') return 6;
  if (type === 'tent' || type === 'granary' || type === 'storehouse') return 3;
  if (roof === 'thatch') return 4;
  if (roof === 'tile' || roof === 'slate') return 3;
  if (kit === 'fustat' && (type === 'wakala' || type === 'mosque-gate' || type === 'house' || type === 'court')) return 3;
  return 2;
}

function extraFor(kit: StyleId, type: string, roof: RoofKind, b: BuildingDef): number {
  if (type === 'mosque-gate') return (b.opts?.minaretH as number) ?? 46;
  if (type === 'minaret') return 0;
  if (kit === 'sahel' && type === 'mosque') return 40;
  if (kit === 'civic20' && type === 'civic') return 0;
  if (type === 'temple' && kit === 'mesopotamia') return 16;
  if (type === 'temple' && kit === 'polis') return 10;
  if (type === 'tent' || type === 'granary' || type === 'storehouse') return 12;
  if (kit === 'industrial') return 10;
  return (RISE[roof] ?? 0) + (roof === 'han' ? 6 : 0) + (kit === 'fustat' ? 8 : 0);
}

/** Paint a building into a Sprite (colour, emissive and auto-lights). */
export function paintBuilding(b: BuildingDef, kit: StyleId, env: PaintEnv): Sprite {
  const ext = extBuilding(kit, b.type);
  if (ext) return ext(b, kit, env);
  const st = styleOf(kit);
  const roof = (b.opts?.roof as RoofKind) ?? st.roof.kind;
  const type = b.type;
  const key = `${kit}:${type}`;
  const painter = PAINTERS[key] ?? house;
  const seed = bseed(b, env.seed);
  const c = makeCtx({ ...b, opts: { ...(b.opts ?? {}) } }, st, env.time, seed, { pad: padFor(kit, type, roof), extraTop: extraFor(kit, type, roof, b) });
  if (type === 'minaret') {
    minaretShaft(c, c.pad + c.FW / 2, c.base, 4);
  } else painter(c);
  return c.s;
}

/** Shared palette lookups other modules use. */
export function wallMatOf(kit: StyleId): Mat {
  return mat(styleOf(kit).wall.colors[0]);
}
