/**
 * Pre-Pottery Neolithic hilltop kit (Age II, Göbekli Tepe): T-shaped
 * limestone pillars with low reliefs, the modern membrane shelter, small
 * rectangular stone buildings, rock-cut troughs, cisterns, the quarry bed
 * with an unfinished pillar, a pillar blank on rollers, a survey cairn and a
 * timber boardwalk. Registered on import.
 *
 * Attested forms: T-shaped pillars set in curvilinear stone walls with
 * benches; the two central pillars of Enclosure D carry arms, hands and belts
 * in relief; animal reliefs (fox, boar, snake, birds, scorpion) on pillars;
 * an unfinished pillar still in the plateau quarry; rock-cut cisterns; a
 * membrane canopy over the main excavation (built from 2016). Proportions,
 * carving placement and the shelter's structure here are illustrative.
 */
import { hex } from '../../engine/color';
import { T, type BuildingDef, type PropDef, type StyleId, type TimeOfDay } from '../format';
import { Sprite, mat, tone, h2, vn, fn } from './paint';
import { registerBuilding, registerProp, type ExtPropArt } from './registry';
import { bctx, spr, one, xc, INK, glowPx } from './ext-shared';

const LIME = '#d6cab0';

/** Low relief: a small motif drawn as a lit upper edge and a shadowed lower edge. */
function relief(s: Sprite, kind: string, x: number, y: number, m: ReturnType<typeof mat>) {
  const hi = (xx: number, yy: number) => s.p(xx, yy, tone(m, 3.5, xx, yy));
  const lo = (xx: number, yy: number) => s.p(xx, yy, tone(m, 1.1, xx, yy));
  const line = (pts: [number, number][]) => {
    for (const [xx, yy] of pts) {
      hi(x + xx, y + yy);
      lo(x + xx, y + yy + 1);
    }
  };
  switch (kind) {
    case 'fox':
      // leaping fox: long body, raised tail, pointed head
      line([[0, 3], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 1], [7, 0], [-1, 2], [-2, 1], [-3, 0], [1, 4], [5, 4], [6, 5], [0, 5]]);
      break;
    case 'boar':
      line([[0, 2], [1, 1], [2, 1], [3, 1], [4, 1], [5, 2], [6, 3], [6, 2], [0, 4], [1, 5], [4, 5], [-1, 3], [7, 2]]);
      break;
    case 'snake':
      for (let i = 0; i < 9; i++) line([[Math.round(Math.sin(i * 0.9) * 2), i]]);
      line([[-1, -1], [0, -1], [1, -1]]);
      break;
    case 'bird':
      line([[0, 0], [1, 1], [2, 2], [3, 2], [4, 1], [5, 0], [2, 3], [2, 4], [1, 5], [3, 5]]);
      break;
    case 'scorpion':
      line([[0, 3], [1, 3], [2, 3], [3, 2], [3, 1], [2, 0], [-1, 2], [-1, 4], [1, 5], [0, 5]]);
      break;
    case 'bucranium':
      line([[0, 0], [1, 1], [2, 2], [3, 2], [4, 1], [5, 0], [2, 3], [3, 3], [2, 4], [3, 4]]);
      break;
    default:
      line([[0, 0], [1, 0], [2, 0], [0, 2], [1, 2], [2, 2]]);
  }
}

/**
 * T-shaped pillar, broad side to the viewer. opts: h (px), big (central
 * pillar with arms, hands and belt), relief (motif or 'none'), broken, narrow.
 */
function tpillar(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const big = !!c.o.big;
  const narrow = !!c.o.narrow;
  const H = (c.o.h as number) ?? (big ? 78 : 44);
  const sw = narrow ? 6 : big ? 14 : 10;
  const hw = narrow ? 8 : big ? 26 : 20;
  const hh = big ? 12 : 8;
  const m = mat((c.o.color as string) ?? LIME);
  const s = spr(Math.max(hw + 6, 30), H + 4);
  const cx = Math.floor(s.w / 2);
  const base = s.h - 2;
  const broken = !!c.o.broken;
  const top = base - H + (broken ? Math.round(H * 0.45) : 0);
  // shaft
  for (let y = top + (broken ? 0 : hh); y <= base; y++)
    for (let x = cx - Math.floor(sw / 2); x < cx + Math.ceil(sw / 2); x++) {
      const u = (x - (cx - sw / 2)) / sw;
      const v = 2.6 - u * 1.2 + (fn(x, y, 5, c.seed) - 0.5) * 0.45 + (y > base - 4 ? -0.5 : 0) + (x === cx - Math.floor(sw / 2) ? 0.6 : 0);
      s.p(x, y, tone(m, v, x, y));
    }
  if (broken) {
    // jagged break
    for (let x = cx - Math.floor(sw / 2); x < cx + Math.ceil(sw / 2); x++) {
      const j = Math.round(h2(x, 1, c.seed) * 4);
      for (let y = top; y < top + j; y++) s.clear(x, y);
      s.p(x, top + j, tone(m, 3.4, x, 0));
    }
  } else {
    // the head: a block projecting to both sides, lit on top
    const hx0 = cx - Math.floor(hw / 2) - (big ? 0 : 2);
    for (let y = top; y < top + hh; y++)
      for (let x = hx0; x < hx0 + hw; x++) {
        const v = 2.5 + (y === top ? 1.2 : y === top + 1 ? 0.6 : 0) - ((x - hx0) / hw) * 1.1 + (fn(x, y, 5, c.seed + 2) - 0.5) * 0.4 + (y === top + hh - 1 ? -0.8 : 0);
        s.p(x, y, tone(m, v, x, y));
      }
  }
  // reliefs
  const motif = (c.o.relief as string) ?? (big ? 'fox' : ['fox', 'boar', 'snake', 'bird', 'none', 'scorpion'][Math.floor(c.R.next() * 6)]);
  if (big && !broken) {
    // arms down the sides, hands meeting above a belt, a fox pelt hanging from it
    const sx0 = cx - Math.floor(sw / 2);
    for (let y = top + hh + 3; y < top + hh + Math.round(H * 0.45); y++) {
      s.p(sx0 + 1, y, tone(m, 3.4, 0, 0));
      s.p(sx0 + 2, y, tone(m, 1.2, 0, 0));
      s.p(sx0 + sw - 3, y, tone(m, 3.2, 0, 0));
      s.p(sx0 + sw - 2, y, tone(m, 1.1, 0, 0));
    }
    const hy = top + hh + Math.round(H * 0.45);
    s.hl(sx0 + 1, sx0 + sw - 2, hy, tone(m, 3.5, 0, 0));
    s.hl(sx0 + 1, sx0 + sw - 2, hy + 1, tone(m, 1.2, 0, 0));
    for (let k = 0; k < 4; k++) s.p(cx - 2 + k, hy - 1, tone(m, 3.6, 0, 0));
    const by = hy + 5;
    s.hl(sx0, sx0 + sw - 1, by, tone(m, 3.5, 0, 0));
    s.hl(sx0, sx0 + sw - 1, by + 2, tone(m, 1.1, 0, 0));
    for (let x = sx0 + 2; x < sx0 + sw - 2; x += 3) s.p(x, by + 1, tone(m, 1.4, 0, 0));
    // the pelt (loincloth)
    for (let y = by + 3; y < by + 13; y++) {
      const w = 3 - Math.floor((y - by - 3) / 4);
      s.hl(cx - w, cx + w, y, tone(m, 2.9, cx, y));
      s.p(cx - w - 1, y, tone(m, 1.2, 0, 0));
    }
    if (motif !== 'none') relief(s, motif, sx0 + 2, top + hh + 8, m);
  } else if (motif !== 'none' && !narrow) {
    relief(s, motif, cx - 3, top + hh + 4 + Math.floor(c.R.next() * 6), m);
    if (!broken && c.R.next() > 0.5) relief(s, 'bird', cx - 3, top + 1, m);
  }
  // weathering and lichen
  for (let i = 0; i < H / 3; i++) {
    const x = cx - sw / 2 + Math.floor(h2(i, 3, c.seed) * sw);
    const y = top + Math.floor(h2(i, 4, c.seed) * (base - top));
    if (s.has(x, y)) s.p(x, y, tone(m, h2(i, 5, c.seed) > 0.5 ? 1.4 : 3.4, x, y));
  }
  return one(s, 0.45);
}

/** Half-finished T-pillar lying on wooden rollers, limestone dust drifted round it. */
function pillarBlank(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(72, 34);
  const m = mat(LIME);
  const wood = mat('#6a4a2a');
  // limestone dust and chips drifted round it
  s.ellipse(36, 30, 35, 4, (x, y) => tone(mat('#ddd2b8'), 2.4 + (h2(x, y, 3) - 0.5) * 0.9, x, y));
  for (let i = 0; i < 30; i++) s.p(2 + Math.floor(h2(i, 1, c.seed) * 68), 26 + Math.floor(h2(i, 2, c.seed) * 7), tone(m, h2(i, 3, c.seed) > 0.5 ? 3.4 : 1.4, 0, 0));
  // rollers under it
  for (const x of [12, 36, 58]) {
    s.fill(x - 3, 21, 6, 7, wood, (xx) => 2.4 - (xx - x + 3) * 0.25);
    s.hl(x - 3, x + 2, 21, tone(wood, 3.2, 0, 0));
  }
  // the blank lying on its side: the head block at the left, the shaft still rough at the right
  for (let x = 4; x < 68; x++) {
    const head = x < 18;
    const t0 = head ? 4 : 9;
    const rough = x > 48 ? (h2(x >> 1, 7, c.seed) - 0.5) * 3 : 0;
    for (let y = Math.round(t0 + rough); y < 15; y++) s.p(x, y, tone(m, 3.1 - (y - t0) * 0.06 + (x > 48 ? (h2(x, y, 5) - 0.5) * 1 : 0), x, y));
    for (let y = 15; y < 22; y++) s.p(x, y, tone(m, 1.8 - (y - 15) * 0.08 + (h2(x, y, 6) - 0.5) * (x > 48 ? 1.1 : 0.3), x, y));
    if (x % 3 === 0 && x > 46) s.p(x, 11 + (x % 5), tone(m, 1.1, 0, 0));
  }
  s.hl(4, 17, 4, tone(m, 3.9, 0, 0));
  s.hl(18, 48, 9, tone(m, 3.9, 0, 0));
  s.vl(18, 9, 14, tone(m, 1.3, 0, 0));
  // a faint relief begun on the head: a pair of arms laid out in charcoal
  s.line(6, 8, 14, 8, tone(mat('#3a3430'), 1.2, 0, 0));
  // flint picks and a hammerstone on the ground
  for (const [x, y] of [[22, 31], [44, 32], [62, 30]] as const) {
    s.line(x, y, x + 5, y - 2, tone(mat('#5a4a3a'), 2.2, 0, 0));
    s.fill(x + 5, y - 4, 2, 2, mat('#5a5a62'), () => 2.4);
  }
  return one(s, 0.55);
}

/** Large limestone trough or basin; opts.residue for a greyish film inside. */
function trough(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(32, 20);
  const m = mat(LIME);
  const round = !!c.o.round;
  if (round) {
    s.ellipse(16, 12, 12, 7, (x, y) => tone(m, 2.6 + (x < 14 ? 0.5 : -0.4) - (y - 6) * 0.05, x, y));
    s.ellipse(16, 11, 8, 4, (x, y) => tone(mat(c.o.residue ? '#8a8a88' : '#a89c84'), 1.7 + (y - 7) * 0.15, x, y));
  } else {
    s.fill(2, 6, 28, 13, m, (x, y) => 2.4 + (y < 9 ? 0.8 : 0) - (x - 2) * 0.03 + (fn(x, y, 4, c.seed) - 0.5) * 0.5);
    s.fill(5, 7, 22, 5, mat(c.o.residue ? '#8a8a88' : '#9a8e76'), (x, y) => 1.6 + (y - 7) * 0.2 + (h2(x, y, 2) - 0.5) * 0.4);
    s.hl(2, 29, 6, tone(m, 3.8, 0, 0));
  }
  return one(s, 0.45);
}

/** Rock-cut cistern: a dark opening in the bedrock with rain channels running to it (floor). */
function cistern(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const w = ((c.o.w as number) ?? 3) * T;
  const d = ((c.o.d as number) ?? 2) * T;
  const s = spr(w, d, w / 2);
  const rock = mat('#bcb098');
  const cx = w / 2;
  const cy = d / 2 + 2;
  const rx = Math.min(w, d * 1.6) * 0.22;
  const ry = rx * 0.7;
  // channels
  for (let k = 0; k < 3; k++) {
    const a = -Math.PI * (0.15 + k * 0.35);
    for (let i = Math.round(rx); i < w; i++) {
      const x = Math.round(cx + Math.cos(a) * i);
      const y = Math.round(cy + Math.sin(a) * i * 0.6);
      if (x < 0 || y < 0 || x >= w || y >= d) break;
      s.p(x, y, tone(rock, 1.2, x, y));
      s.p(x, y + 1, tone(rock, 3.2, x, y));
    }
  }
  // rim and opening
  s.ellipse(cx, cy, rx + 3, ry + 2.5, (x, y) => tone(rock, 3 - (y - cy) * 0.05, x, y));
  s.ellipse(cx, cy, rx, ry, (x, y) => tone(mat('#2a2622'), 0.9 + (y - (cy - ry)) * 0.08, x, y));
  s.ellipse(cx + 1, cy + ry * 0.5, rx * 0.6, ry * 0.25, (x, y) => tone(mat('#3a4a50'), 2.2, x, y));
  return { fps: 0, frames: [s] };
}

/** The quarry bed: an unfinished pillar still in the bedrock, outlined by cut channels (floor). */
function quarryBed(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const w = ((c.o.w as number) ?? 6) * T;
  const d = ((c.o.d as number) ?? 2) * T;
  const s = spr(w, d, w / 2);
  const rock = mat('#c8bca2');
  const x0 = 6;
  const x1 = w - 6;
  const y0 = 6;
  const y1 = d - 6;
  const headX = x0 + Math.round((x1 - x0) * 0.25);
  const inPillar = (x: number, y: number) => x >= x0 && x <= x1 && ((x <= headX && y >= y0 && y <= y1) || (y >= y0 + 4 && y <= y1 - 3));
  for (let y = 0; y < d; y++)
    for (let x = 0; x < w; x++) {
      const near = inPillar(x - 2, y) || inPillar(x + 2, y) || inPillar(x, y - 2) || inPillar(x, y + 2);
      if (inPillar(x, y)) s.p(x, y, tone(rock, 2.7 + (fn(x, y, 6, c.seed) - 0.5) * 0.6 + (x % 4 === 0 && y % 3 === 1 ? -0.6 : 0), x, y));
      else if (near) s.p(x, y, tone(mat('#4a4238'), 1 + (y > d / 2 ? 0.4 : 0), x, y));
    }
  return { fps: 0, frames: [s] };
}

/** Timber boardwalk (floor decal): opts w, d, dir 'h' | 'v'. */
function boardwalk(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const w = ((c.o.w as number) ?? 4) * T;
  const d = ((c.o.d as number) ?? 1) * T;
  const s = spr(w, d, w / 2);
  const wood = mat((c.o.color as string) ?? '#a07850');
  const vert = c.o.dir === 'v';
  for (let y = 0; y < d; y++)
    for (let x = 0; x < w; x++) {
      const a = vert ? y : x;
      const b2 = vert ? x : y;
      const gap = a % 5 === 4;
      const edge = b2 === 0 || b2 === (vert ? w : d) - 1;
      s.p(x, y, tone(wood, gap ? 1 : edge ? 1.5 : 2.4 + (h2(Math.floor(a / 5), 1, c.seed) - 0.5) * 0.6 + (vn(vert ? x : x * 0.3, vert ? y * 0.3 : y, 4, c.seed) - 0.5) * 0.4, x, y));
    }
  return { fps: 0, frames: [s] };
}

/** A low cairn of broken limestone slabs and flint flakes with an Archive marker post. */
function cairn(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(30, 34);
  const m = mat('#c4b8a0');
  for (let i = 0; i < 9; i++) {
    const x = 5 + Math.floor(h2(i, 1, c.seed) * 18);
    const y = 22 + Math.floor(h2(i, 2, c.seed) * 9) - (i > 5 ? 4 : 0);
    s.poly([[x, y], [x + 7, y - 1], [x + 8, y + 3], [x + 1, y + 4]], (xx, yy) => tone(m, 2.6 - (yy - y) * 0.3 + (h2(i, 3, c.seed) - 0.5) * 0.6, xx, yy));
  }
  for (let i = 0; i < 8; i++) s.p(3 + Math.floor(h2(i, 4, c.seed) * 24), 30 + Math.floor(h2(i, 5, c.seed) * 3), hex(i % 2 ? '#5a5a62' : '#8a8a92'));
  // marker post with a brass plate
  s.fill(24, 6, 2, 26, mat('#4a3a2e'), (x) => (x === 24 ? 2.6 : 1.6));
  s.fill(22, 6, 6, 4, mat('#c8a040'), (x, y) => 3 - (y - 6) * 0.4);
  return one(s, 0.45);
}

/* -------------------------------- buildings -------------------------------- */

/**
 * Translucent membrane shelter on steel supports (seen from the south: the
 * open front with columns and bracing, the fabric roof plane above).
 * opts: alpha (0–255), bays (column spacing in tiles).
 */
function membraneRoof(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = bctx(b, kit, env, 6, 12);
  const s = c.s;
  const o = b.opts ?? {};
  const alpha = (o.alpha as number) ?? 96;
  const fabric = mat((o.fabric as string) ?? '#eef0f0');
  const steel = mat('#8a8e96');
  const x0 = c.pad - 4;
  const x1 = c.pad + c.FW + 4;
  // the membrane: waves running north–south, brighter crests, seams in the valleys
  for (let y = c.rTop - 8; y < c.fTop + 2; y++)
    for (let x = x0; x < x1; x++) {
      const t = (y - (c.rTop - 8)) / (c.fTop + 2 - (c.rTop - 8));
      const wave = Math.sin(((x - x0) / 46) * Math.PI * 2);
      const edgeY = c.rTop - 8 + Math.round((1 - Math.abs(wave)) * 6);
      if (y < edgeY) continue;
      const crest = wave > 0.75;
      const seam = Math.abs(wave) < 0.05;
      const v = 3 + wave * 0.35 - t * 0.2 + (crest ? 0.4 : 0) + (seam ? -0.9 : 0);
      // a cutaway: the fabric reads at its rim and fades over the middle, so the enclosures stay clear
      const dEdge = Math.min(x - x0, x1 - 1 - x, (y - edgeY) * 1.6, (c.fTop + 2 - y) * 0.8);
      const k = Math.max(0.1, 1 - dEdge / 30);
      const a = Math.round((seam ? alpha + 60 : alpha + wave * 20) * k);
      if (a > 6) s.pa(x, y, tone(fabric, v, x, y), Math.min(255, a));
    }
  // edge beam (fascia) along the south edge, with the scalloped membrane hem
  for (let x = x0; x < x1; x++) {
    const wave = Math.sin(((x - x0) / 46) * Math.PI * 2);
    const yb = c.fTop + Math.round((1 - Math.abs(wave)) * 3);
    // the sunlit fabric glows along its hem (translucent membrane lit from above)
    for (let k = 1; k <= 3; k++) if (wave > -0.6 || k === 1) s.e(x, yb - k, tone(fabric, 3.6 - k * 0.3, x, yb), tone(fabric, 3 - k * 0.3, x, yb));
    s.p(x, yb, tone(steel, 3.2, x, yb));
    s.p(x, yb + 1, tone(steel, 1.8, x, yb));
    s.p(x, yb + 2, tone(steel, 1.2, x, yb));
  }
  // columns along the front, with V-struts up to the beam
  const bays = ((o.bays as number) ?? 6) * T;
  for (let x = c.pad + 6; x < c.pad + c.FW - 2; x += bays) {
    s.fill(x, c.fTop + 3, 3, c.base - c.fTop - 3, steel, (xx) => (xx === x ? 3 : xx === x + 2 ? 1.4 : 2.2));
    s.line(x + 1, c.fTop + 18, x - 10, c.fTop + 3, tone(steel, 2.4, 0, 0));
    s.line(x + 1, c.fTop + 18, x + 12, c.fTop + 3, tone(steel, 2, 0, 0));
    // footing
    s.fill(x - 2, c.base - 3, 7, 3, mat('#a8a49a'), (xx) => 2.6 - (xx - x) * 0.1);
  }
  // back columns, faint through the fabric
  for (let x = c.pad + 6 + bays / 2; x < c.pad + c.FW - 2; x += bays) for (let y = c.rTop; y < c.fTop; y++) if ((y & 1) === 0) s.pa(x, y, tone(steel, 1.6, x, y), 120);
  return s;
}

/** Small rectangular stone building (PPNB): rough limestone walls, low doorway, flat roof. opts: smoke, door. */
function stoneHouse(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = bctx(b, kit, env, 3, 8);
  const s = c.s;
  const o = b.opts ?? {};
  const stone = mat((o.wall as string) ?? '#b8ab90');
  const roofM = mat((o.roofColor as string) ?? '#8a7458');
  const x0 = c.pad;
  const x1 = c.pad + c.FW;
  const tex = (x: number, y: number) => {
    const cx = Math.floor(x / 6);
    const cy = Math.floor(y / 4);
    const off = h2(cx, cy, c.seed);
    const ix = (x + Math.floor(h2(cy, 2, c.seed) * 6)) % 6;
    const iy = y % 4;
    if (iy === 3 || ix === 5) return 1.1;
    return 2.2 + (off - 0.5) * 1 + (iy === 0 ? 0.5 : 0);
  };
  for (let y = c.fTop; y < c.base; y++) for (let x = x0; x < x1; x++) s.p(x, y, tone(stone, tex(x, y) - ((y - c.fTop) / b.h) * 0.3, x, y));
  // mud-plastered patches
  for (let y = c.fTop; y < c.base; y++) for (let x = x0; x < x1; x++) if (fn(x, y, 9, c.seed + 4) > 0.66) s.p(x, y, tone(mat('#a89070'), 2.3 + (h2(x, y, 1) - 0.5) * 0.3, x, y));
  // roof: earth and reeds over timbers, beam ends poking out
  for (let y = c.rTop - 2; y < c.fTop + 2; y++)
    for (let x = x0 - 2; x < x1 + 2; x++) {
      const v = 2.1 + (vn(x * 2, y * 0.6, 4, c.seed) - 0.5) * 1.1 - (y - c.rTop) * 0.02 + (y === c.rTop - 2 ? 0.8 : 0);
      s.p(x, y, tone(roofM, v, x, y));
    }
  for (let x = x0 + 3; x < x1 - 2; x += 7) {
    s.fill(x, c.fTop + 1, 2, 3, mat('#5a4030'), (xx) => (xx === x ? 2.6 : 1.6));
  }
  s.hl(x0 - 2, x1 + 1, c.fTop + 2, tone(roofM, 1, 0, 0));
  // low doorway
  const dOff = (o.door as number) ?? Math.floor(b.w / 2);
  const dx = x0 + dOff * T + 3;
  for (let y = c.base - 15; y < c.base; y++) for (let x = dx; x < dx + 9; x++) s.p(x, y, tone(mat('#2a221c'), 1 + (y - (c.base - 15)) * 0.04, x, y));
  s.fill(dx - 1, c.base - 17, 11, 2, mat('#6a4a30'), (x, y) => (y === c.base - 17 ? 2.8 : 1.8));
  if (c.night) {
    for (let y = c.base - 6; y < c.base - 1; y++) for (let x = dx + 2; x < dx + 7; x++) glowPx(s, x, y, 2.4 + (y - (c.base - 6)) * 0.2);
    s.light({ x: dx - x0 + 4, y: 2, z: 4, r: 34, color: '#ff9a40', i: 0.5, flicker: 0.2 });
  }
  if (o.smoke) s.smoke.push({ x: Math.round(c.FW * 0.6), z: b.h + 6 });
  s.tint(x0, c.fTop, 1, b.h, hex('#fff4d8'), 0.2);
  s.tint(x1 - 2, c.fTop, 2, b.h, hex('#20182a'), 0.25);
  s.outline(INK, 0.45);
  return s;
}

registerProp('tpillar', { fw: 1, fd: 1, solid: true, layer: 'object', note: 'T-shaped limestone pillar: opts {h, big, relief: fox|boar|snake|bird|scorpion|none, broken, narrow}', kits: '*' }, tpillar);
registerProp('pillar-blank', { fw: 4, fd: 1, solid: true, layer: 'object', note: 'half-finished T-pillar on wooden rollers', kits: '*' }, pillarBlank);
registerProp('trough', { fw: 2, fd: 1, solid: true, layer: 'object', note: 'limestone trough or basin: opts {round, residue}', kits: '*' }, trough);
registerProp('cistern', { fw: 3, fd: 2, solid: false, layer: 'floor', note: 'rock-cut cistern with channels (floor): opts {w, d}', kits: '*' }, cistern);
registerProp('quarry-bed', { fw: 6, fd: 2, solid: false, layer: 'floor', note: 'unfinished pillar outlined in the bedrock (floor): opts {w, d}', kits: '*' }, quarryBed);
registerProp('boardwalk', { fw: 4, fd: 1, solid: false, layer: 'floor', note: 'timber boardwalk (floor): opts {w, d, dir: h|v, color}', kits: '*' }, boardwalk);
registerProp('cairn', { fw: 1, fd: 1, solid: true, layer: 'object', note: 'low cairn of slabs and flints with a marker post', kits: '*' }, cairn);
registerBuilding('membrane-roof', membraneRoof);
registerBuilding('stone-house', stoneHouse);
