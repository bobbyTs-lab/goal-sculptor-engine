/**
 * New Kingdom Theban kit (Age III, Deir el-Medina and western Thebes):
 * whitewashed mud-brick village houses on rubble footings (and a roofless
 * cutaway house), mud-brick enclosure walls, temple pylons and a migdol-style
 * gate, the long rear wall of a mortuary temple, barrel-vaulted mud-brick
 * storerooms, tomb chapels crowned by small pyramids, a portico office and
 * the scatter of inscribed limestone flakes. Registered on import.
 *
 * Attested: the planned walled village of deep, narrow houses on a long
 * street; tomb chapels with small pyramids; the Medinet Habu Eastern High
 * Gate imitating a Syrian migdol; mud-brick barrel vaults at the Ramesseum;
 * ostraca from the village. Colours, door-frame paint and proportions are
 * illustrative.
 */
import { hex } from '../../engine/color';
import { T, type BuildingDef, type PropDef, type StyleId, type TimeOfDay } from '../format';
import { Sprite, mat, tone, h2, vn, fn, texMudbrick, type Mat } from './paint';
import { makeCtx, wall, socle, windowAt, door, flatRoof, roofClutter, facadeShade, type Ctx } from './facade';
import type { StyleSpec } from './styles';
import { registerBuilding, registerProp, type ExtPropArt } from './registry';
import { spr, xc, INK } from './ext-shared';

/** A style spec for Theban mud-brick houses (not a registered kit: it only feeds the facade helpers). */
const THEBES: StyleSpec = {
  id: 'mesopotamia',
  age: 3,
  name: 'New Kingdom Theban mud brick',
  storey: 30,
  wall: { tex: 'plaster', colors: ['#ebe4d4', '#e6dece', '#efe9dc'], under: '#b8986e', underTex: 'mudbrick', cover: 0.84 },
  socle: { color: '#a8987c', h: 7, tex: 'stones' },
  roof: { kind: 'flat', color: '#c8b48e', color2: '#e0d4b8' },
  parapet: 'plain',
  window: { kind: 'slit', frame: '#6a4a30', w: 4, h: 5, spacing: 20 },
  door: { kind: 'lintel', color: '#5a3a22', w: 10, h: 17 },
  trim: '#ece4d2',
  accent: '#a83a2a',
  awnings: [['#e8dcc0', '#c8b890']],
  ground: { street: 'dust', yard: 'earth' },
  archetypes: [],
  props: [],
  attested: 'Whitewashed mud brick on rubble footings (Deir el-Medina).',
  inferred: 'Colours and window placement are illustrative.',
};

function tctx(b: BuildingDef, env: { time: TimeOfDay; seed: number }, pad: number, extra: number): Ctx {
  const seed = (b.seed ?? 0) * 9973 + b.x * 131 + b.y * 977 + env.seed;
  return makeCtx({ ...b, opts: { ...(b.opts ?? {}) } }, THEBES, env.time, seed, { pad, extraTop: extra });
}

/** Paint a door frame red (the painted jambs and lintel). */
function redFrame(c: Ctx, cx: number, w: number, h: number) {
  const red = mat((c.b.opts?.frame as string) ?? '#a8402c');
  const x0 = Math.round(cx - w / 2);
  const y0 = c.base - h;
  for (let y = y0 - 3; y < c.base - 1; y++) {
    for (const x of [x0 - 2, x0 - 1, x0 + w, x0 + w + 1]) c.s.p(x, y, tone(red, x === x0 - 2 ? 2.8 : 2.1, x, y));
  }
  for (let x = x0 - 2; x < x0 + w + 2; x++) for (let y = y0 - 4; y < y0; y++) c.s.p(x, y, tone(red, y === y0 - 4 ? 3 : 2.2, x, y));
  // a short painted inscription band on the lintel
  for (let x = x0; x < x0 + w; x += 2) c.s.p(x, y0 - 2, tone(mat('#ece0c0'), 3.2, 0, 0));
}

/**
 * Village house: whitewash over mud brick, rubble footing, red-framed door,
 * small high windows, roof terrace with jars, drying linen and a palm-rib
 * shade. opts: door, portico (columns and a shade roof in front), shade (a
 * rooftop sunshade), clutter.
 */
function egyptHouse(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const o = b.opts ?? {};
  const c = tctx(b, env, 3, o.shade ? 16 : 8);
  const s = c.s;
  wall(c, c.pad, c.fTop, c.FW, b.h);
  socle(c, c.pad, c.FW);
  const doorT = (o.door as number) ?? Math.floor(b.w / 2);
  const dcx = c.pad + doorT * T + T / 2;
  door(c, dcx, { kind: 'lintel', w: 10, h: 17 });
  redFrame(c, dcx, 10, 17);
  // small high windows
  for (let x = c.pad + 6; x < c.pad + c.FW - 8; x += 18) if (Math.abs(x + 2 - dcx) > 12) windowAt(c, x, c.fTop + 7, 4, 5, 'slit');
  // a few steps up to the door
  s.fill(dcx - 7, c.base - 2, 14, 2, mat('#c8bca4'), (x, y) => (y === c.base - 2 ? 3.2 : 2.2));
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  const r = flatRoof(c, 'plain');
  if (o.clutter !== false) roofClutter(c, r, ['jars', 'laundry', 'plants', 'jars']);
  if (o.shade) {
    // palm-rib sunshade on four poles over part of the roof
    const sx = c.pad + Math.round(c.FW * (0.2 + h2(b.x, 1, c.seed) * 0.4));
    const sw = Math.min(26, c.FW - 10);
    const sy = c.rTop - 10;
    const pole = mat('#6a4a30');
    for (const px of [sx, sx + sw - 1]) s.vl(px, sy + 4, sy + 18, tone(pole, 2.2, 0, 0));
    for (let y = sy; y < sy + 6; y++) for (let x = sx - 2; x < sx + sw + 2; x++) s.p(x, y, tone(mat('#b8a068'), 2.2 + (vn(x * 3, y, 3, c.seed) - 0.5) * 1.4 + (y === sy ? 0.6 : 0), x, y));
    s.dshade(sx, sy + 8, sw, 8, tone(c.roofM, 0.6, 0, 0), 0.45);
  }
  if (o.portico) portico(c, (o.portico as number) ?? 4);
  s.outline(INK, 0.4);
  return s;
}

/** Columns and a light roof in front of the facade (an office court). */
function portico(c: Ctx, n: number) {
  const s = c.s;
  const col = mat('#e0d4b8');
  const cap = mat('#5a8a6a');
  const step = (c.FW - 8) / Math.max(1, n - 1);
  const top = c.base - 30;
  // shade roof (beams and matting)
  for (let y = top - 4; y < top; y++) for (let x = c.pad - 2; x < c.pad + c.FW + 2; x++) s.p(x, y, tone(mat('#a88a5a'), 2.3 + (y === top - 4 ? 0.8 : 0) + ((x >> 1) % 2 ? 0.2 : -0.2), x, y));
  s.dshade(c.pad, top, c.FW, c.base - top, tone(c.wallM, 0.5, 0, 0), (x, y) => (s.has(x, y) ? 0.35 : 0));
  for (let i = 0; i < n; i++) {
    const x = Math.round(c.pad + 4 + i * step) - 2;
    s.fill(x, top, 5, c.base - top, col, (xx) => (xx === x ? 3.3 : xx === x + 4 ? 1.6 : 2.5));
    // papyrus-bundle capital, painted
    s.fill(x - 1, top, 7, 3, cap, (xx, yy) => 2.6 - (yy - top) * 0.3 + (xx === x - 1 ? 0.5 : 0));
    s.hl(x - 1, x + 5, top + 3, tone(mat('#a83a2a'), 2.4, 0, 0));
  }
}

/** Mud-brick enclosure wall with a rounded coping. opts: passage (offsets), stone (sandstone with cornice), white (whitewashed), color. */
function mudWall(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = tctx(b, env, 2, 6);
  const s = c.s;
  const o = b.opts ?? {};
  const stone = !!o.stone;
  const m = mat((o.color as string) ?? (stone ? '#c8a878' : '#a8865e'));
  const tex = stone ? (x: number, y: number) => ((y % 7 === 6 || (x + (Math.floor(y / 7) % 2) * 6) % 13 === 12) ? 1.3 : 2.3 + (h2(Math.floor(x / 13), Math.floor(y / 7), c.seed) - 0.5) * 0.6) : texMudbrick(c.seed, 4, 9);
  const white = !!o.white;
  const lime = mat('#ebe4d4');
  for (let y = c.fTop; y < c.base; y++)
    for (let x = c.pad; x < c.pad + c.FW; x++) {
      const bare = !white || fn(x, y, 9, c.seed + 2) < 0.2 + ((y - c.fTop) / b.h) * 0.12;
      s.p(x, y, bare ? tone(m, tex(x, y) + 0.2 - ((y - c.fTop) / b.h) * 0.4, x, y) : tone(lime, 2.5 - ((y - c.fTop) / b.h) * 0.4 + (h2(x, y, c.seed) - 0.5) * 0.2, x, y));
    }
  // wall top
  const topT = (o.top as number) ?? 0;
  for (let y = topT ? c.fTop - topT : c.rTop - 3; y < c.fTop; y++) for (let x = c.pad; x < c.pad + c.FW; x++) s.p(x, y, tone(white ? lime : m, 2.8 - (y - c.rTop) * 0.05 + (h2(x >> 2, y >> 1, c.seed) - 0.5) * 0.4 + (y < c.rTop ? 0.6 : 0), x, y));
  if (stone) {
    // cavetto cornice and torus roll
    for (let x = c.pad - 2; x < c.pad + c.FW + 2; x++) {
      for (let k = 0; k < 6; k++) s.p(x, c.fTop + k, tone(m, (x % 4 === 0 ? 1.6 : 2.8) + (k < 2 ? 0.8 : 0) - k * 0.15, x, k));
      s.p(x, c.fTop + 6, tone(m, 1.2, x, 0));
    }
    // relief register: offering scenes, incised and touched with paint
    const ry = c.fTop + 10;
    const fig = mat('#7a5a3c');
    for (let x = c.pad + 8; x < c.pad + c.FW - 16; x += 26) {
      // a king offering to a god: two figures facing, an offering table between
      for (const [fx, dir] of [[x, 1], [x + 14, -1]] as const) {
        s.vl(fx, ry + 4, ry + 20, tone(fig, 1.2, 0, 0));
        s.disc(fx, ry + 2, 1.8, (xx, yy) => tone(fig, 1.3, xx, yy));
        s.line(fx, ry + 7, fx + 4 * dir, ry + 9, tone(fig, 1.2, 0, 0));
        s.line(fx, ry + 13, fx - 2, ry + 20, tone(fig, 1.2, 0, 0));
        s.line(fx, ry + 13, fx + 2, ry + 20, tone(fig, 1.2, 0, 0));
        s.p(fx, ry + 1, tone(mat(dir > 0 ? '#3a6aa8' : '#c8a040'), 2.4, 0, 0));
        s.fill(fx - 1, ry + 8, 3, 5, mat(dir > 0 ? '#ece4d0' : '#a83a2a'), () => 2.6);
      }
      s.fill(x + 6, ry + 14, 3, 6, fig, () => 1.8);
      s.hl(x + 5, x + 9, ry + 13, tone(mat('#5a8a4a'), 2.4, 0, 0));
      for (let k = 0; k < 5; k++) s.p(x + 20, ry + 2 + k * 3, tone(mat('#2a2420'), 1.4, 0, 0));
    }
  } else {
    for (let x = c.pad; x < c.pad + c.FW; x++) s.p(x, c.fTop, tone(m, 3.4, x, 0));
  }
  for (const t of (o.passage as number[]) ?? []) door(c, c.pad + t * T + T / 2, { passage: true, w: 14, h: Math.min(b.h - 4, 24) });
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  s.outline(INK, 0.4);
  return s;
}

/** Relief figures: a king smiting captives, battle scenes, in incised outline with traces of paint. */
function reliefPanel(s: Sprite, x0: number, y0: number, w: number, h: number, m: Mat, seed: number, battle: boolean) {
  const ink = (x: number, y: number) => s.p(x, y, tone(m, 1.1, x, y));
  const paint = (x: number, y: number, col: string) => s.p(x, y, tone(mat(col), 2.2, x, y));
  if (!battle) {
    // the smiting king: large figure, raised arm and mace, captives kneeling
    const kx = x0 + Math.round(w * 0.35);
    const top = y0 + 2;
    const H = h - 4;
    for (let y = top + 4; y < top + H; y++) ink(kx, y);
    ink(kx - 1, top + 2);
    ink(kx, top + 1);
    ink(kx + 1, top + 2);
    s.line(kx, top + Math.round(H * 0.25), kx + 6, top, tone(m, 1.1, 0, 0));
    ink(kx + 7, top - 1);
    paint(kx - 1, top + 1, '#3a6aa8');
    paint(kx + 1, top + 1, '#c8a040');
    s.line(kx, top + Math.round(H * 0.6), kx - 3, top + H - 1, tone(m, 1.1, 0, 0));
    s.line(kx, top + Math.round(H * 0.6), kx + 3, top + H - 1, tone(m, 1.1, 0, 0));
    for (let i = 0; i < 3; i++) {
      const cx = kx - 6 - i * 4;
      for (let y = top + H - 7; y < top + H; y++) ink(cx, y);
      ink(cx - 1, top + H - 8);
    }
  } else {
    // ranks of chariots and archers in a battle register
    for (let k = 0; k < Math.floor(w / 10); k++) {
      const x = x0 + 3 + k * 10;
      const y = y0 + 4 + (k % 2) * 2;
      for (let a = 0; a < 6.3; a += 0.6) ink(Math.round(x + Math.cos(a) * 2), Math.round(y + 6 + Math.sin(a) * 2));
      s.line(x - 2, y + 4, x + 5, y + 4, tone(m, 1.1, 0, 0));
      s.line(x + 5, y + 4, x + 8, y + 1, tone(m, 1.1, 0, 0));
      ink(x + 1, y + 1);
      ink(x + 1, y + 2);
      if (h2(k, 1, seed) > 0.5) paint(x + 1, y + 2, '#a83a2a');
    }
  }
}

/**
 * Temple pylon (two battered towers flanking a gateway, cavetto cornice,
 * flagstaff niches with pennants, painted reliefs) or a migdol-style gate
 * (towers with rounded crenellations and upper windows). opts: style
 * 'pylon' | 'migdol', flags (count per tower).
 */
function pylon(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const o = b.opts ?? {};
  const migdol = o.style === 'migdol';
  const c = tctx(b, env, 4, migdol ? 10 : 34);
  const s = c.s;
  const stone = mat((o.color as string) ?? '#cfb088');
  const x0 = c.pad;
  const x1 = c.pad + c.FW;
  const gw = (o.gate as number) ?? (migdol ? 2 : 2);
  const gx0 = Math.round(x0 + c.FW / 2 - (gw * T) / 2);
  const gx1 = gx0 + gw * T;
  const batter = migdol ? 0.06 : 0.16;
  const tex = (x: number, y: number) => ((y % 8 === 7 || (x + (Math.floor(y / 8) % 2) * 7) % 15 === 14) ? 1.5 : 2.4 + (h2(Math.floor(x / 15), Math.floor(y / 8), c.seed) - 0.5) * 0.5) + (fn(x, y, 12, c.seed) - 0.5) * 0.4;
  const towers: [number, number][] = [
    [x0, gx0],
    [gx1, x1],
  ];
  for (const [ta, tb] of towers) {
    for (let y = c.fTop; y < c.base; y++) {
      const inset = Math.round((c.base - y) * batter);
      for (let x = ta + (ta === x0 ? inset : 0); x < tb - (tb === x1 ? inset : 0); x++) {
        const edge = x === ta + (ta === x0 ? inset : 0) ? 0.8 : x === tb - (tb === x1 ? inset : 0) - 1 ? -0.8 : 0;
        s.p(x, y, tone(stone, tex(x, y) + edge - ((y - c.fTop) / b.h) * 0.3, x, y));
      }
    }
    // the tower tops (roof planes, set back by the batter)
    const inset = Math.round(b.h * batter);
    for (let y = c.rTop; y < c.fTop; y++) for (let x = ta + (ta === x0 ? inset : 0); x < tb - (tb === x1 ? inset : 0); x++) s.p(x, y, tone(stone, 2.9 + (h2(x >> 2, y >> 2, c.seed) - 0.5) * 0.4, x, y));
    if (migdol) {
      // rounded (shield-shaped) merlons and two rows of windows
      for (let x = ta + 2; x < tb - 4; x += 7) {
        s.fill(x, c.fTop - 6, 5, 6, stone, (xx, yy) => 2.7 + (xx === x ? 0.7 : 0) + (yy === c.fTop - 6 ? 0.6 : 0));
        s.clear(x, c.fTop - 6);
        s.clear(x + 4, c.fTop - 6);
      }
      for (const wy of [c.fTop + 12, c.fTop + Math.round(b.h * 0.42)]) for (let x = ta + 6; x < tb - 8; x += 12) windowAt(c, x, wy, 5, 8, 'square');
      reliefPanel(s, ta + 4, c.base - 30, tb - ta - 8, 22, stone, c.seed, true);
    } else {
      // cavetto cornice and torus moulding
      const ins = Math.round(b.h * batter);
      for (let x = ta + (ta === x0 ? ins : 0) - 2; x < tb - (tb === x1 ? ins : 0) + 2; x++) {
        for (let k = 0; k < 7; k++) s.p(x, c.fTop + k, tone(stone, (x % 4 === 0 ? 1.7 : 2.9) + (k < 2 ? 0.8 : 0) - k * 0.15, x, k));
        s.p(x, c.fTop + 7, tone(stone, 3.6, x, 0));
        s.p(x, c.fTop + 8, tone(stone, 1.3, x, 0));
      }
      reliefPanel(s, ta + 8, c.fTop + 16, tb - ta - 16, Math.round(b.h * 0.55), stone, c.seed, false);
      // flagstaff niches with poles and pennants
      const nf = (o.flags as number) ?? 2;
      for (let i = 0; i < nf; i++) {
        const fx = ta === x0 ? tb - 8 - i * 9 : ta + 6 + i * 9;
        for (let y = c.fTop + 10; y < c.base; y++) s.p(fx, y, tone(stone, 1.2, fx, y));
        for (let y = c.rTop - 30; y < c.base - 2; y++) s.p(fx + 1, y, tone(mat('#7a5a3a'), y < c.fTop ? 2.6 : 2, 0, 0));
        const pc = mat(i % 2 ? '#e8e0cc' : '#a83a2a');
        for (let k = 0; k < 6; k++) s.hl(fx + 2, fx + 2 + 7 - k, c.rTop - 30 + k, tone(pc, 2.8 - k * 0.2, 0, 0));
      }
    }
    s.tint(tb - 3, c.fTop, 3, b.h, hex('#20182a'), 0.25);
  }
  // the gateway between the towers: a lintel block with a winged disc, the passage below
  const gTop = migdol ? c.fTop + Math.round(b.h * 0.25) : c.fTop + Math.round(b.h * 0.3);
  for (let y = gTop; y < c.base; y++) for (let x = gx0; x < gx1; x++) s.p(x, y, tone(stone, tex(x, y) - 0.2, x, y));
  for (let y = gTop - 4; y < gTop + 3; y++) for (let x = gx0 - 2; x < gx1 + 2; x++) s.p(x, y, tone(stone, (y === gTop - 4 ? 3.4 : 2.6) - (y - gTop) * 0.1, x, y));
  const disc = Math.round((gx0 + gx1) / 2);
  s.disc(disc, gTop + 7, 2.5, (x, y) => tone(mat('#c84a2a'), 2.6, x, y));
  for (let k = 3; k < 12; k++) {
    s.p(disc - k, gTop + 6 + (k > 7 ? 1 : 0), tone(mat('#3a6aa8'), 2.2, 0, 0));
    s.p(disc + k, gTop + 6 + (k > 7 ? 1 : 0), tone(mat('#3a6aa8'), 2.2, 0, 0));
  }
  door(c, (gx0 + gx1) / 2, { passage: true, w: gw * T - 6, h: Math.min(c.base - gTop - 12, 34) });
  facadeShade(c, x0, c.fTop, c.FW, b.h);
  s.outline(INK, 0.4);
  return s;
}

/** Barrel-vaulted mud-brick storerooms seen end-on: arched vault ends, sealed doors. opts: n, open (one door ajar). */
function magazine(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const o = b.opts ?? {};
  const c = tctx(b, env, 2, 14);
  const s = c.s;
  const m = mat((o.color as string) ?? '#a8845a');
  const tex = texMudbrick(c.seed, 4, 9);
  const n = (o.n as number) ?? Math.max(2, Math.round(b.w / 3));
  const vw = c.FW / n;
  for (let i = 0; i < n; i++) {
    const vx0 = Math.round(c.pad + i * vw);
    const vx1 = Math.round(c.pad + (i + 1) * vw);
    const cx = (vx0 + vx1) / 2;
    const r = (vx1 - vx0) / 2;
    const spring = c.fTop + Math.round(r * 0.9);
    // the vault: seen from above as a long rounded ridge running north
    for (let x = vx0; x < vx1; x++) {
      const u = (x + 0.5 - cx) / r;
      const rise = Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * r * 0.9);
      for (let y = c.rTop - rise + 4; y < spring - rise + 2; y++) s.p(x, y, tone(m, 2.4 - u * 0.9 + (y % 9 === 0 ? -0.3 : 0) + (h2(x >> 2, y >> 2, c.seed) - 0.5) * 0.3, x, y));
      // the arched end face
      for (let y = spring - rise; y < c.base; y++) s.p(x, y, tone(m, tex(x, y) + 0.2 - (x === vx1 - 1 ? 0.9 : 0), x, y));
    }
    // brick rings of the arch
    for (let a = Math.PI; a <= Math.PI * 2; a += 0.08) {
      const ax = Math.round(cx + Math.cos(a) * (r - 1));
      const ay = Math.round(spring + Math.sin(a) * (r - 1) * 0.9);
      s.p(ax, ay, tone(m, 3.3, 0, 0));
      s.p(ax, ay + 1, tone(m, 1.4, 0, 0));
    }
    // the door, sealed with a clay lump on a cord
    const dw = 10;
    const dx = Math.round(cx - dw / 2);
    const dh = 18;
    const ajar = o.open === i;
    for (let y = c.base - dh; y < c.base; y++)
      for (let x = dx; x < dx + dw; x++) s.p(x, y, ajar && x > dx + 4 ? tone(mat('#1e1612'), 1, x, y) : tone(mat('#6a4a2e'), 1.9 + (x === dx ? 0.6 : 0) + ((x - dx) % 3 === 0 ? -0.3 : 0), x, y));
    s.hl(dx - 1, dx + dw, c.base - dh - 1, tone(mat('#c8b490'), 3, 0, 0));
    if (!ajar) {
      s.line(dx + 3, c.base - 10, dx + 7, c.base - 10, hex('#3a2a20'));
      s.disc(dx + 5, c.base - 9, 1.6, (x, y) => tone(mat('#9a6a3a'), 2.6, x, y));
    }
  }
  facadeShade(c, c.pad, c.fTop, c.FW, b.h);
  s.outline(INK, 0.4);
  return s;
}

/** Tomb chapel: a small pyramid with a capstone over a chapel with a pylon-like entrance. opts: court (low walls in front). */
function tombChapel(b: BuildingDef, kit: StyleId, env: { time: TimeOfDay; seed: number }): Sprite {
  const c = tctx(b, env, 3, 34);
  const s = c.s;
  const o = b.opts ?? {};
  const wallM = mat((o.wall as string) ?? '#e4dccb');
  const brick = mat('#b8986e');
  const x0 = c.pad;
  const x1 = c.pad + c.FW;
  const cx = (x0 + x1) / 2;
  // chapel block
  wall(c, x0 + 3, c.fTop + 6, c.FW - 6, b.h - 6, wallM);
  for (let y = c.rTop + 6; y < c.fTop + 6; y++) for (let x = x0 + 3; x < x1 - 3; x++) s.p(x, y, tone(c.roofM, 2.6 + (h2(x >> 2, y >> 2, c.seed) - 0.5) * 0.3, x, y));
  // pyramid on top, whitewashed with a darker capstone
  const ph = Math.round(c.FW * 0.62) + 6;
  const pb = c.rTop + 14;
  for (let y = 0; y < ph; y++) {
    const half = ((y + 1) / ph) * (c.FW / 2 - 6);
    for (let x = Math.round(cx - half); x < Math.round(cx + half); x++) {
      const left = x < cx;
      const cap = y < 5;
      s.p(x, pb - ph + y, tone(cap ? mat('#8a7a68') : h2(x >> 2, y >> 1, c.seed) > 0.85 ? brick : wallM, (left ? 3 : 2) - (cap ? 0.4 : 0) + (h2(x, y, c.seed) - 0.5) * 0.2, x, y));
    }
  }
  // the entrance: a small pylon-like frame and dark doorway
  const dw = 10;
  for (let y = c.base - 22; y < c.base; y++) for (let x = Math.round(cx - dw / 2) - 3; x < Math.round(cx + dw / 2) + 3; x++) s.p(x, y, tone(wallM, 2.8 - (y - c.base + 22) * 0.02 + (x < cx ? 0.2 : 0), x, y));
  for (let y = c.base - 16; y < c.base; y++) for (let x = Math.round(cx - dw / 2); x < Math.round(cx + dw / 2); x++) s.p(x, y, tone(mat('#2a221c'), 1 + (y - c.base + 16) * 0.04, x, y));
  for (let x = Math.round(cx - dw / 2) - 3; x < Math.round(cx + dw / 2) + 3; x++) s.p(x, c.base - 22, tone(wallM, 3.6, 0, 0));
  // a small stela beside the door
  s.fill(x1 - 9, c.base - 12, 5, 10, mat('#d8ccb0'), (x, y) => 2.8 - (x - x1 + 9) * 0.2 + (y === c.base - 12 ? 0.6 : 0));
  s.p(x1 - 7, c.base - 9, tone(mat('#a83a2a'), 2.2, 0, 0));
  facadeShade(c, x0 + 3, c.fTop + 6, c.FW - 6, b.h - 6);
  s.outline(INK, 0.4);
  return s;
}

/* ---------------------------------- props ---------------------------------- */

/** Scatter of inscribed limestone flakes (ostraca) on rubble (floor). opts w, d. */
function flakes(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const w = ((c.o.w as number) ?? 3) * T;
  const d = ((c.o.d as number) ?? 2) * T;
  const s = spr(w, d, w / 2);
  const lime = mat('#ece6d6');
  const n = Math.round((w * d) / 30);
  for (let i = 0; i < n; i++) {
    const x = Math.floor(h2(i, 1, c.seed) * (w - 6)) + 3;
    const y = Math.floor(h2(i, 2, c.seed) * (d - 4)) + 2;
    const fw = 2 + Math.floor(h2(i, 3, c.seed) * 4);
    const fh = 1 + Math.floor(h2(i, 4, c.seed) * 3);
    const ex = (Math.min(x, w - x) / (w / 2)) * (Math.min(y, d - y) / (d / 2));
    if (h2(i, 9, c.seed) > ex * 2.2) continue;
    s.fill(x, y, fw, fh, lime, (xx, yy) => 3 - (yy - y) * 0.4 + (xx === x ? 0.3 : 0));
    s.p(x + fw - 1, y + fh, tone(mat('#6a5a48'), 1.2, 0, 0));
    if (fw > 2 && h2(i, 5, c.seed) > 0.35) s.p(x + 1, y, hex(h2(i, 6, c.seed) > 0.5 ? '#a8302a' : '#2a2420'));
    if (fw > 3 && h2(i, 7, c.seed) > 0.5) s.p(x + 2, y + (fh > 1 ? 1 : 0), hex('#2a2420'));
  }
  return { fps: 0, frames: [s] };
}

/** A raised brick platform with painted sides (the front-room "enclosed bed"). */
function platform(p: PropDef, kit: StyleId, time: TimeOfDay, ms: number): ExtPropArt {
  const c = xc(p, kit, time, ms);
  const s = spr(34, 22);
  const plaster = mat('#e8e0cc');
  s.fill(2, 6, 30, 5, plaster, (x, y) => 3 - (y - 6) * 0.15);
  s.fill(2, 11, 30, 10, plaster, (x) => 2.4 - (x - 2) * 0.01);
  // painted side: a figure of Bes and a garland, red and black
  for (let x = 5; x < 30; x += 6) {
    s.vl(x, 13, 19, tone(mat('#2a2420'), 1.4, 0, 0));
    s.p(x - 1, 14, tone(mat('#a8402c'), 2.4, 0, 0));
    s.p(x + 1, 14, tone(mat('#a8402c'), 2.4, 0, 0));
    s.p(x, 12, tone(mat('#a8402c'), 2.6, 0, 0));
  }
  s.hl(2, 31, 6, tone(plaster, 3.8, 0, 0));
  // steps up to it
  s.fill(12, 19, 8, 3, plaster, (x, y) => (y === 19 ? 3.2 : 2));
  void c;
  s.outline(INK, 0.4);
  return { fps: 0, frames: [s] };
}

registerBuilding('egypt-house', egyptHouse);
registerBuilding('mud-wall', mudWall);
registerBuilding('pylon', pylon);
registerBuilding('magazine', magazine);
registerBuilding('tomb-chapel', tombChapel);
registerProp('flakes', { fw: 3, fd: 2, solid: false, layer: 'floor', note: 'scatter of inscribed limestone flakes (floor): opts {w, d}', kits: '*' }, flakes);
registerProp('platform', { fw: 2, fd: 1, solid: true, layer: 'object', note: 'raised brick platform with painted sides', kits: '*' }, platform);
