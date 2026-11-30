/**
 * Qin capital kit (Age IV, Xianyang c. 212 BCE): rammed-earth walls with
 * tamping layers (and a stretch under construction in timber formwork, and
 * a gate with a timber gatehouse), timber halls with dark-lacquered posts and
 * grey tiled roofs with round eave tiles, an open library hall (the Archive's
 * Han annex), racks of bamboo-slip rolls, bundles of slips, notice boards, a
 * smoking pit and the Archive's cut-away well display. Registered on import.
 *
 * Attested: rammed-earth (hangtu) walls and high terrace platforms; timber
 * halls with tiled roofs and round eave-end tiles at Xianyang; texts written
 * on bamboo and wooden slips tied in bundles; slips found in the Liye well.
 * Black for Qin follows the investigation's art note (the Qin's ascribed
 * colour). Hall proportions, colours and the annex furniture are illustrative.
 */
import { hex } from '../../engine/color';
import { T, type BuildingDef, type PropDef, type StyleId, type TimeOfDay } from '../format';
import { Sprite, mat, tone, h2, vn, fn } from './paint';
import { wall, windowAt, door, pitchedRoof, facadeShade, WARM } from './facade';
import { registerBuilding, registerProp, type ExtPropArt } from './registry';
import { bctx, spr, xc, one, INK, glowPx, flame } from './ext-shared';

const LOESS = '#b8986a';

/** Rammed earth: thin horizontal tamping layers, putlog holes, erosion runnels. */
function hangtu(seed: number) {
  return (x: number, y: number) => {
    const layer = y % 4 === 3 ? -0.45 : y % 4 === 0 ? 0.25 : 0;
    const putlog = y % 24 === 12 && (x + Math.floor(y / 24) * 11) % 22 < 2 ? -1.4 : 0;
    const runnel = vn(x * 3, y * 0.15, 8, seed) > 0.8 ? -0.5 : 0;
    return 2.2 + layer + putlog + runnel + (fn(x, y, 10, seed + 1) - 0.5) * 0.5 + (h2(x, y, seed) - 0.5) * 0.2;
  };
}

/**
 * Rammed-earth wall. opts: passage (offsets), gatehouse (timber gatehouse over
 * the first passage), works (an unfinished top in plank formwork with tampers),
 * white (whitewashed face), color.
 */
function rammedWall(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const o = b.opts ?? {};
  const c = bctx(b, 'han', env, 6, o.gatehouse ? 40 : o.works ? 18 : 6);
  const s = c.s;
  const m = mat((o.color as string) ?? LOESS);
  const tex = hangtu(c.seed);
  const white = !!o.white;
  const lime = mat('#e8e2d4');
  const x0 = c.pad;
  const x1 = c.pad + c.FW;
  // the face: slightly battered
  for (let y = c.fTop; y < c.base; y++) {
    const inset = Math.round(((c.base - y) / b.h) * 2);
    for (let x = x0 + inset; x < x1 - inset; x++) {
      const v = tex(x, y) + 0.2 - ((y - c.fTop) / b.h) * 0.35 + (x === x0 + inset ? 0.6 : 0) - (x >= x1 - inset - 2 ? 0.7 : 0);
      const plastered = white && fn(x, y, 10, c.seed + 4) > 0.2 + ((y - c.fTop) / b.h) * 0.15;
      s.p(x, y, plastered ? tone(lime, 2.6 - ((y - c.fTop) / b.h) * 0.5 + (h2(x, y, c.seed) - 0.5) * 0.2, x, y) : tone(m, v, x, y));
    }
  }
  // the top: packed earth, eroded edge
  for (let y = c.rTop; y < c.fTop; y++)
    for (let x = x0 + 2; x < x1 - 2; x++) {
      if (y === c.rTop && h2(x, 1, c.seed) > 0.7) continue;
      s.p(x, y, tone(m, 2.8 + (vn(x, y, 5, c.seed) - 0.5) * 0.6 + (y === c.rTop ? 0.6 : 0), x, y));
    }
  for (let x = x0 + 2; x < x1 - 2; x++) s.p(x, c.fTop, tone(m, 3.5, x, 0));
  const passages = (o.passage as number[]) ?? [];
  for (const t of passages) {
    const px = x0 + t * T + T / 2;
    door(c, px, { passage: true, w: 26, h: Math.min(b.h - 8, 32) });
    // timber lintel and posts in the gate opening
    s.fill(px - 15, c.base - Math.min(b.h - 8, 32) - 4, 30, 4, mat('#3a2a24'), (x, y) => 2 + (y === c.base - Math.min(b.h - 8, 32) - 4 ? 0.8 : 0));
    for (const dx of [-15, 13]) s.fill(px + dx, c.base - Math.min(b.h - 8, 32), 2, Math.min(b.h - 8, 32), mat('#2a2022'), (x) => (x === px + dx ? 2.4 : 1.4));
  }
  if (o.gatehouse && passages.length) {
    // a timber gatehouse on the wall over the gate: dark posts, plastered panels, a hipped tile roof
    const px = x0 + passages[0] * T + T / 2;
    const gw = 70;
    const gx0 = Math.round(px - gw / 2);
    const gTop = c.fTop - 30;
    for (let y = gTop; y < c.fTop - 2; y++)
      for (let x = gx0; x < gx0 + gw; x++) {
        const post = (x - gx0) % 14 < 3;
        s.p(x, y, post ? tone(mat('#2a2426'), (x - gx0) % 14 === 0 ? 2.6 : 1.4, x, y) : tone(mat('#e4dac4'), 2.5 - (y - gTop) * 0.02, x, y));
      }
    for (let x = gx0 + 6; x < gx0 + gw - 8; x += 14) windowAt(c, x, gTop + 8, 7, 9, 'lattice');
    for (let x = gx0 - 2; x < gx0 + gw + 2; x++) s.p(x, c.fTop - 2, tone(mat('#3a2a24'), 2.2, 0, 0));
    pitchedRoof(c, 'han', 12, gx0, gw, gTop - 14, gTop, 3);
  }
  if (o.works) {
    // the unfinished top: planks lashed between posts, earth being tamped in courses
    const wy = c.fTop - 14;
    const wood = mat('#8a6a42');
    for (let y = wy; y < c.fTop; y++) for (let x = x0 + 4; x < x1 - 4; x++) s.p(x, y, tone(m, tex(x, y) - 0.2, x, y));
    for (const yy of [wy, wy + 5, wy + 10]) for (let x = x0 + 2; x < x1 - 2; x++) {
      s.p(x, yy, tone(wood, 2.9, x, yy));
      s.p(x, yy + 1, tone(wood, 1.8, x, yy));
    }
    for (let x = x0 + 6; x < x1 - 4; x += 20) s.fill(x, wy - 6, 3, 20, wood, (xx) => (xx === x ? 2.8 : 1.6));
    // ropes
    for (let x = x0 + 7; x < x1 - 4; x += 20) s.line(x, wy - 4, x + 10, wy + 3, tone(mat('#c8b080'), 2.4, 0, 0));
  }
  facadeShade(c, x0, c.fTop, c.FW, b.h);
  s.outline(INK, 0.4);
  return s;
}

/**
 * Timber hall: dark-lacquered posts, plastered walls, bracket sets, grey tile
 * roof with round eave tiles and bronze fittings. opts: open (open front
 * showing racks of rolls and lamps: a library), posts (count), door, lit.
 */
function qinHall(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const o = b.opts ?? {};
  const c = bctx(b, 'han', env, 8, 22);
  const s = c.s;
  const post = mat((o.post as string) ?? '#2a2426');
  const bronze = mat('#b8903a');
  const plat = (o.plinth as number) ?? 5;
  const x0 = c.pad;
  const x1 = c.pad + c.FW;
  // stone / tamped plinth
  s.fill(x0 - 3, c.base - plat, c.FW + 6, plat, mat('#9a8e78'), (x, y) => (y === c.base - plat ? 3.3 : 2) + (h2(x >> 2, y, c.seed) - 0.5) * 0.4);
  const top = c.fTop + 4;
  const bot = c.base - plat;
  const open = !!o.open;
  if (open) {
    // the interior: a warm lit room with racks of rolls and lamps
    for (let y = top; y < bot; y++) for (let x = x0; x < x1; x++) s.p(x, y, tone(mat('#4a3020'), 1.4 + (y - top) * 0.025, x, y));
    for (let k = 0; k < 3; k++) {
      const ry = top + 6 + k * 9;
      if (ry > bot - 6) break;
      s.hl(x0 + 4, x1 - 5, ry + 6, tone(mat('#6a2a20'), 2.4, 0, 0));
      for (let x = x0 + 5; x < x1 - 5; x += 3) {
        const silk = ['#c8a040', '#8a2a2a', '#3a5a6a', '#d8c8a0'][Math.floor(h2(x, k, c.seed) * 4)];
        s.disc(x + 1, ry + 3, 1.6, (xx, yy) => tone(mat(silk), 2.6 + (xx <= x ? 0.5 : -0.3), xx, yy));
      }
    }
    if (c.night) {
      for (let x = x0 + 10; x < x1 - 8; x += 30) {
        for (let y = bot - 12; y < bot - 6; y++) glowPx(s, x, y, 3.4 - (y - bot + 12) * 0.15);
        s.light({ x: x - x0, y: -4, z: 12, r: 52, color: '#ffc070', i: 0.7, flicker: 0.08 });
      }
      s.tint(x0, top, c.FW, bot - top, hex('#ffb060'), 0.12);
    }
  } else {
    wall(c, x0, top, c.FW, bot - top, mat((o.wall as string) ?? '#e2d8c2'), 'stucco');
    const dxs = [(o.door as number) ?? Math.floor(b.w / 2)].map((t) => x0 + t * T + T / 2);
    for (const dx of dxs) door(c, dx, { kind: 'han', w: 12, h: Math.min(22, bot - top - 4) });
    for (let x = x0 + 8; x < x1 - 12; x += 22) if (!dxs.some((d) => Math.abs(d - x - 5) < 14)) windowAt(c, x, top + 7, 10, 9, 'lattice');
  }
  // posts (dark lacquer) with bronze fittings
  const n = (o.posts as number) ?? Math.max(3, Math.round(b.w / 2) + 1);
  for (let i = 0; i < n; i++) {
    const x = Math.round(x0 + (i * (c.FW - 4)) / (n - 1));
    s.fill(x, top - 2, 4, bot - top + 2, post, (xx) => (xx === x ? 2.8 : xx === x + 3 ? 1 : 1.8));
    s.fill(x - 1, bot - 6, 6, 2, bronze, (xx) => 2.8 - (xx - x) * 0.2);
    s.fill(x - 1, top + 2, 6, 2, bronze, (xx) => 3 - (xx - x) * 0.2);
  }
  // bracket sets and a lintel beam
  s.fill(x0 - 2, top - 4, c.FW + 4, 3, post, (x, y) => (y === top - 4 ? 2.6 : 1.6));
  for (let x = x0; x < x1; x += 7) {
    s.rect(x, top - 7, 5, 3, tone(post, 2.2, 0, 0));
    s.p(x + 2, top - 8, tone(bronze, 3.2, 0, 0));
  }
  facadeShade(c, x0, top, c.FW, bot - top);
  pitchedRoof(c, 'han', 16, x0, c.FW, c.rTop, top - 8, 4);
  // round eave tiles along the eave
  for (let x = x0 - 4; x < x1 + 4; x += 3) s.p(x, top - 4 + 4, tone(mat('#6a6a70'), 3.2, 0, 0));
  s.outline(INK, 0.4);
  return s;
}

/** A shallow pit where surrendered slips are burned: embers, charred bundles, smoke. */
function firePit(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = bctx(b, 'han', env, 4, 8);
  const s = c.s;
  const cx = c.pad + c.FW / 2;
  const cy = c.base - (b.d * T) / 2;
  const rx = c.FW / 2 + 2;
  const ry = (b.d * T) / 2 + 1;
  s.ellipse(cx, cy, rx, ry, (x, y) => tone(mat('#6a5a48'), 2.4 + (y < cy ? 0.6 : -0.4), x, y));
  s.ellipse(cx, cy + 1, rx - 3, ry - 2, (x, y) => tone(mat('#1e1612'), 1 + (h2(x, y, 3) - 0.5) * 0.6, x, y));
  for (let i = 0; i < 26; i++) {
    const x = Math.round(cx + (h2(i, 1, c.seed) - 0.5) * (rx - 4) * 2);
    const y = Math.round(cy + (h2(i, 2, c.seed) - 0.5) * (ry - 3) * 2);
    if (h2(i, 3, c.seed) > 0.5) s.e(x, y, tone(WARM, 2 + h2(i, 4, c.seed) * 1.5, x, y), tone(WARM, 1, x, y));
    else s.hl(x, x + 2, y, tone(mat('#3a2a1a'), 1.6, 0, 0));
  }
  s.light({ x: c.FW / 2, y: -(b.d * T) / 2, z: 4, r: 56, color: '#ff8a3a', i: 0.8, flicker: 0.25 });
  s.smoke.push({ x: Math.round(c.FW * 0.4), z: 6 }, { x: Math.round(c.FW * 0.65), z: 8 });
  s.outline(INK, 0.4);
  return s;
}

/* ---------------------------------- props ---------------------------------- */

function scrollRack(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const lac = mat(c.o.lacquer === 'red' ? '#7a2a20' : '#2a2226');
  const s = spr(34, 40);
  s.fill(2, 4, 30, 36, lac, (x, y) => 2 + (x === 2 ? 0.8 : 0) - (x === 31 ? 0.8 : 0) + (y === 4 ? 1 : 0));
  for (let k = 0; k < 4; k++) {
    const ry = 7 + k * 8;
    s.fill(4, ry, 26, 6, mat('#1a1214'), () => 1);
    for (let x = 5; x < 29; x += 3) {
      const silk = ['#c8a040', '#8a2a2a', '#3a5a6a', '#d8c8a0', '#5a3a5a'][Math.floor(h2(x, k, c.seed) * 5)];
      s.disc(x + 1, ry + 3, 1.7, (xx, yy) => tone(mat(silk), 2.5 + (xx <= x ? 0.6 : -0.3), xx, yy));
      if (h2(x, k + 9, c.seed) > 0.7) s.p(x + 1, ry + 5, tone(mat('#c8b070'), 2.6, 0, 0));
    }
  }
  s.hl(2, 31, 4, tone(mat('#c8a040'), 2.8, 0, 0));
  return one(s);
}

function slips(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const table = c.o.table !== false;
  const s = spr(34, 24);
  const bam = mat('#c8b070');
  if (table) {
    s.fill(2, 12, 30, 4, mat('#2a2226'), (x, y) => (y === 12 ? 2.6 : 1.6));
    s.fill(4, 16, 2, 7, mat('#2a2226'), () => 1.4);
    s.fill(28, 16, 2, 7, mat('#2a2226'), () => 1.2);
  }
  const base = table ? 12 : 22;
  const n = (c.o.n as number) ?? 4;
  for (let i = 0; i < n; i++) {
    const x = 5 + i * 7;
    const rolled = h2(i, 1, c.seed) > 0.4;
    if (rolled) {
      s.ellipse(x + 2, base - 3, 3, 3, (xx, yy) => tone(bam, 2.5 + (xx < x + 2 ? 0.5 : -0.3) + ((xx + yy) % 2 ? 0.2 : 0), xx, yy));
      s.hl(x, x + 4, base - 3, tone(mat('#8a2a2a'), 2, 0, 0));
    } else {
      for (let k = 0; k < 5; k++) s.vl(x + k, base - 6, base - 1, tone(bam, 2.4 + (k % 2) * 0.5, 0, 0));
      s.hl(x, x + 4, base - 4, tone(mat('#3a2a20'), 1.4, 0, 0));
      for (let k = 0; k < 5; k++) s.p(x + k, base - 5 + (k % 2), tone(mat('#2a2018'), 1.2, 0, 0));
    }
  }
  if (c.o.seal) s.fill(27, base - 4, 4, 3, mat('#a8402c'), () => 2.4);
  return one(s);
}

function noticeBoard(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(34, 34);
  const wood = mat('#6a5038');
  s.fill(4, 8, 2, 26, wood, (x) => (x === 4 ? 2.6 : 1.6));
  s.fill(28, 8, 2, 26, wood, (x) => (x === 28 ? 2.4 : 1.4));
  s.fill(2, 4, 30, 4, mat('#3a2a24'), (x, y) => (y === 4 ? 2.8 : 1.8));
  for (let k = 0; k < 4; k++) {
    const bx = 3 + k * 7;
    s.fill(bx, 9, 6, 16, mat('#d8c8a0'), (x, y) => 2.8 - (x - bx) * 0.08 + (h2(x, y, c.seed) - 0.5) * 0.3);
    for (let y = 11; y < 24; y += 2) for (let x = bx + 1; x < bx + 5; x += 2) if (h2(x, y, k + c.seed) > 0.2) s.p(x, y, tone(mat('#1e1814'), 1.2, 0, 0));
  }
  return one(s);
}

function wellCutaway(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(34, 46);
  const frame = mat('#3a2a24');
  // a glazed case showing a section of the shaft: silt bands with slips among them
  s.fill(2, 4, 30, 40, frame, (x, y) => 2 + (x === 2 ? 0.8 : 0) + (y === 4 ? 1 : 0));
  const bands = ['#8a7a5a', '#6a5a40', '#9a8a68', '#5a4a34', '#7a6a4a'];
  for (let y = 6; y < 40; y++)
    for (let x = 4; x < 30; x++) {
      const band = bands[Math.floor((y + Math.sin(x * 0.3) * 1.5) / 7) % bands.length];
      s.p(x, y, tone(mat(band), 2 + (h2(x, y, c.seed) - 0.5) * 0.4, x, y));
    }
  // the shaft walls in section and wooden slips lying in the silt
  for (let y = 6; y < 40; y++) {
    s.p(9, y, tone(mat('#4a3a2a'), 1.4, 0, 0));
    s.p(24, y, tone(mat('#4a3a2a'), 1.4, 0, 0));
  }
  for (let i = 0; i < 12; i++) {
    const x = 11 + Math.floor(h2(i, 1, c.seed) * 10);
    const y = 9 + Math.floor(h2(i, 2, c.seed) * 28);
    s.hl(x, x + 3, y, tone(mat('#d8c080'), 3, 0, 0));
    if (h2(i, 3, c.seed) > 0.5) s.p(x + 1, y, hex('#2a2018'));
  }
  // glass sheen
  for (let k = 0; k < 30; k++) s.pa(6 + k, 6 + Math.floor(k * 0.6), hex('#e8f0ff'), 70);
  s.fill(8, 0, 18, 4, mat('#b8903a'), (x, y) => 2.8 - y * 0.3);
  return one(s);
}

function loom(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(30, 30);
  const wood = mat('#6a4a30');
  s.fill(3, 4, 2, 26, wood, (x) => (x === 3 ? 2.6 : 1.6));
  s.fill(25, 4, 2, 26, wood, (x) => (x === 25 ? 2.4 : 1.4));
  s.fill(2, 4, 26, 2, wood, () => 2.6);
  s.fill(2, 20, 26, 2, wood, () => 2.2);
  for (let x = 6; x < 24; x++) for (let y = 7; y < 20; y++) s.p(x, y, tone(mat((c.o.cloth as string) ?? '#c8b8a0'), (x % 2 ? 2.6 : 2.2) + (y > 14 ? -0.3 : 0), x, y));
  s.fill(8, 22, 14, 3, mat('#5a3a24'), () => 2);
  return one(s);
}

function lanternFlame(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  // a bronze standing lamp (Han annex)
  const c = xc(p, kit, time, ms);
  const frames: Sprite[] = [];
  for (let f = 0; f < 3; f++) {
    const s = spr(14, 30);
    const br = mat('#a8803a');
    s.fill(4, 26, 6, 3, br, (x) => 2.6 - (x - 4) * 0.2);
    s.vl(7, 10, 26, tone(br, 2.6, 0, 0));
    s.ellipse(7, 9, 4, 1.5, (x, y) => tone(br, 3 - (x - 3) * 0.2, x, y));
    flame(s, 7, 7, f, 0);
    s.outline(INK, 0.4);
    frames.push(s);
  }
  return { fps: 5, frames };
}

registerBuilding('rammed-wall', rammedWall);
registerBuilding('qin-hall', qinHall);
registerBuilding('fire-pit', firePit);
registerProp('scroll-rack', { fw: 2, fd: 1, solid: true, layer: 'object', note: 'lacquered rack of bamboo-slip rolls in silk wrappers: opts {lacquer: black|red}', kits: '*' }, scrollRack);
registerProp('slips', { fw: 2, fd: 1, solid: true, layer: 'object', note: 'bundles of bamboo slips on a low table: opts {table, n, seal}', kits: '*' }, slips);
registerProp('notice-board', { fw: 2, fd: 1, solid: true, layer: 'object', note: 'wooden notice boards with brushed text', kits: '*' }, noticeBoard);
registerProp('well-cutaway', { fw: 2, fd: 1, solid: true, layer: 'object', light: { z: 30, r: 40, color: '#ffe0a8', i: 0.5 }, note: "the Archive's cut-away well display with slips in the silt", kits: '*' }, wellCutaway);
registerProp('loom', { fw: 2, fd: 1, solid: true, layer: 'object', note: 'upright loom: opts {cloth}', kits: '*' }, loom);
registerProp('bronze-lamp', { fw: 1, fd: 1, solid: true, layer: 'object', light: { z: 10, r: 46, color: '#ffc070', i: 0.8, flicker: 0.12 }, anim: 'flame', note: 'bronze standing lamp', kits: '*' }, lanternFlame);
