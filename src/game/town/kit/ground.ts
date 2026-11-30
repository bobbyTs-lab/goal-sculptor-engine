/**
 * Ground painting: every tile kind has a procedural material, neighbouring
 * kinds meet with dithered organic edges (soft ground) or crisp kerbs (paved
 * ground), terraces are raised with retaining-wall faces, stairs are drawn
 * tread by tread, and water gets a depth-shaded base.
 */
import { hex, type RGB } from '../../engine/color';
import { PixBuf } from '../../engine/pixbuf';
import { T, WATER, type GroundKind, type TownMap } from '../format';
import { type Grid, kindAt } from '../logic';
import { mat, tone, h2, vn, fn, texAshlar, texBrick, texPlaster, texRock, texMudbrick, type Mat, type Tex } from './paint';

const PRIORITY: Record<GroundKind, number> = {
  sky: -1,
  void: -1,
  walltop: 20,
  water: 0,
  deep: 0,
  reeds: 0,
  shore: 1,
  mud: 2,
  sand: 3,
  dust: 3,
  earth: 4,
  gravel: 5,
  rock: 6,
  dry: 6,
  grass: 7,
  field: 7,
  snow: 8,
  cobble: 12,
  flag: 12,
  brick: 12,
  plaster: 12,
  asphalt: 12,
  tile: 13,
  wood: 13,
  stone: 13,
  carpet: 14,
};
const PAVED = new Set<GroundKind>(['cobble', 'flag', 'brick', 'plaster', 'asphalt', 'tile', 'wood', 'stone', 'carpet', 'walltop']);

export interface GroundPal {
  water: [string, string, string];
  void: string;
}

interface KindMat {
  m: Mat;
  f: (x: number, y: number) => number;
}

function kindMats(style: string): Record<string, KindMat> {
  const earthHex = style === 'fustat' || style === 'mesopotamia' ? '#9a7a58' : style === 'sahel' ? '#a87452' : style === 'archive' ? '#6a5040' : '#8a7058';
  const ashlar = texAshlar(5, 12, 18);
  return {
    earth: { m: mat(earthHex), f: (x, y) => 2 + (fn(x, y, 10, 1) - 0.5) * 1.35 + (fn(x, y, 3, 31) - 0.5) * 0.5 + (h2(x, y, 2) - 0.5) * 0.5 },
    sand: { m: mat('#c8aa7a'), f: (x, y) => 2.3 + (fn(x, y, 12, 3) - 0.5) * 0.8 + (Math.sin(x * 0.3 + fn(x, y, 20, 4) * 6) * 0.2) + (h2(x, y, 3) - 0.5) * 0.3 },
    dust: { m: mat('#b89a70'), f: (x, y) => 2.3 + (fn(x, y, 9, 5) - 0.5) * 1 + (fn(x, y, 3, 32) - 0.5) * 0.4 + (h2(x, y, 5) - 0.5) * 0.45 },
    shore: { m: mat('#5e4c3a'), f: (x, y) => 1.8 + (fn(x, y, 6, 6) - 0.5) * 0.9 + (h2(x, y, 6) > 0.96 ? 1.4 : 0) },
    mud: { m: mat('#6a5442'), f: (x, y) => 1.9 + (fn(x, y, 8, 7) - 0.5) * 1 + (h2(x, y, 7) - 0.5) * 0.3 },
    grass: { m: mat('#56783a'), f: (x, y) => 2 + (fn(x, y, 9, 8) - 0.5) * 1.1 + (h2(x, y, 8) > 0.8 ? 0.7 : h2(x, y, 9) > 0.85 ? -0.6 : 0) },
    dry: { m: mat('#9a8a52'), f: (x, y) => 2.1 + (fn(x, y, 9, 10) - 0.5) * 1 + (h2(x, y, 10) > 0.82 ? 0.6 : 0) },
    field: { m: mat('#7a8a3a'), f: (x, y) => 2 + (y % 5 < 2 ? -0.7 : 0.3) + (h2(x, y, 11) - 0.5) * 0.6 },
    rock: { m: mat('#7a7268'), f: (x, y) => 2.1 + (fn(x, y, 8, 12) - 0.5) * 1.3 + (vn(x, y, 5, 13) > 0.8 ? -0.8 : 0) },
    gravel: { m: mat('#8a8478'), f: (x, y) => 2 + (h2(x >> 1, y >> 1, 14) - 0.5) * 1.4 },
    snow: { m: mat('#d8dce8'), f: (x, y) => 3 + (fn(x, y, 10, 15) - 0.5) * 0.6 },
    cobble: {
      m: mat(style === 'industrial' ? '#6e6a70' : '#7e7670'),
      f: (x, y) => {
        const cx = Math.floor(x / 5);
        const cy = Math.floor(y / 4);
        const ox = (cy % 2) * 2;
        const ix = (x + ox) % 5;
        const iy = y % 4;
        if (ix === 4 || iy === 3) return 0.9;
        return 2.2 + (iy === 0 ? 0.7 : 0) + (ix === 0 ? 0.3 : 0) + (h2(Math.floor((x + ox) / 5), cy + cx * 0, 16) - 0.5) * 0.8;
      },
    },
    flag: {
      m: mat(style === 'polis' ? '#b0a690' : style === 'han' ? '#8a8478' : '#958670'),
      f: (x, y) => {
        const v = ashlar(x, y);
        return v + (fn(x, y, 16, 17) - 0.5) * 0.5 - 0.2;
      },
    },
    brick: {
      m: mat('#9a5a40'),
      f: (x, y) => {
        // herringbone
        const k = Math.floor((x + y) / 4);
        const along = (k % 2 === 0 ? x : y) % 8;
        if (along === 7 || (x + y) % 4 === 3) return 1.1;
        return 2.2 + (h2(k, Math.floor((k % 2 === 0 ? x : y) / 8), 18) - 0.5) * 0.8;
      },
    },
    plaster: { m: mat('#bca482'), f: (x, y) => 2.3 + (fn(x, y, 10, 19) - 0.5) * 0.7 + (vn(x, y, 5, 20) > 0.86 ? -0.6 : 0) },
    tile: {
      m: mat('#3a6a7a'),
      f: (x, y) => {
        const ix = x % 8;
        const iy = y % 8;
        if (ix === 0 || iy === 0) return 3.6;
        const star = Math.abs(ix - 4) + Math.abs(iy - 4) < 3;
        return star ? 1.4 : 2.4 + (h2(x >> 3, y >> 3, 21) - 0.5) * 0.4;
      },
    },
    wood: {
      m: mat('#553626'),
      f: (x, y) => {
        // fine herringbone parquet, low contrast so furniture reads first
        const blk = Math.floor(x / 12) + Math.floor(y / 12);
        const lx = x % 12;
        const ly = y % 12;
        const vert = blk % 2 === 0;
        const a = vert ? lx : ly;
        const b = vert ? ly : lx;
        if (a % 3 === 2) return 1.3;
        const plank = Math.floor(a / 3);
        return 2 + (h2(plank + blk * 7, Math.floor(b / 12), 22) - 0.5) * 0.45 + (vn(vert ? x * 4 : x * 0.3, vert ? y * 0.3 : y * 4, 4, 23) - 0.5) * 0.3 + (b === 0 ? -0.3 : 0);
      },
    },
    carpet: {
      m: mat('#5a2226'),
      f: (x, y) => 2 + (((x >> 2) + (y >> 2)) % 2 ? 0.25 : -0.1) + ((x % 16 === 8 && y % 16 < 4) || (y % 16 === 8 && x % 16 < 4) ? 1.2 : 0) + (h2(x, y, 24) - 0.5) * 0.25,
    },
    stone: {
      m: mat(style === 'archive' ? '#5e5450' : '#8a8078'),
      f: (x, y) => {
        const ix = x % 32;
        const iy = y % 32;
        if (ix === 0 || iy === 0) return 1.2;
        const diag = Math.abs(ix - iy) < 1 || Math.abs(ix + iy - 32) < 1;
        return 2.2 + (diag ? 0.6 : 0) + (fn(x, y, 12, 25) - 0.5) * 0.6 + (ix === 1 || iy === 1 ? 0.5 : 0);
      },
    },
    asphalt: { m: mat('#4a4a52'), f: (x, y) => 2 + (h2(x, y, 26) - 0.5) * 0.6 + (fn(x, y, 14, 27) - 0.5) * 0.4 },
    walltop: { m: mat('#2a1e1a'), f: (x, y) => 1 + (h2(x, y, 28) - 0.5) * 0.3 },
    void: { m: mat('#0a0810'), f: () => 0 },
  };
}

/** Distance (in tiles) from each water tile to the nearest land, capped. */
function waterDepth(g: Grid): Float32Array {
  const d = new Float32Array(g.w * g.h).fill(99);
  const q: number[] = [];
  for (let y = 0; y < g.h; y++)
    for (let x = 0; x < g.w; x++) {
      const k = kindAt(g, x, y);
      if (!WATER.has(k) && k !== 'reeds' && k !== 'sky') {
        d[y * g.w + x] = 0;
        q.push(y * g.w + x);
      }
    }
  while (q.length) {
    const k = q.shift()!;
    const x = k % g.w;
    const y = (k / g.w) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= g.w || ny >= g.h) continue;
      const nk = ny * g.w + nx;
      if (d[nk] > d[k] + 1) {
        d[nk] = d[k] + 1;
        q.push(nk);
      }
    }
  }
  return d;
}

export interface GroundResult {
  buf: PixBuf;
  /** Per-pixel water mask (1 = water), at ground level. */
  water: Uint8Array;
  depth: Float32Array;
}

const FACE: Record<string, Tex> = {
  stone: texAshlar(31, 6, 12),
  brick: texBrick(32),
  plaster: texPlaster(33),
  wood: (x, y) => (y % 4 === 3 ? 1 : 2.2 + (h2(x >> 3, y >> 2, 34) - 0.5) * 0.6),
  rock: texRock(35),
  mud: texMudbrick(36),
};
const FACE_COL: Record<string, string> = { stone: '#9a8e7c', brick: '#9a5a40', plaster: '#c4a882', wood: '#6a4430', rock: '#7a7268', mud: '#9a7a58' };

export function paintGround(m: TownMap, g: Grid, pal: GroundPal, style: string): GroundResult {
  const W = m.w * T;
  const H = m.h * T;
  const buf = new PixBuf(W, H);
  const mats = kindMats(style);
  const water = new Uint8Array(W * H);
  const depth = waterDepth(g);
  const wm = pal.water.map((h) => hex(h));
  const waterCol = (x: number, y: number, dTiles: number): RGB => {
    const t = Math.min(1, dTiles / 4) + (fn(x, y, 18, 40) - 0.5) * 0.3;
    const v = Math.max(0, Math.min(2, (1 - t) * 2));
    const i = Math.min(1, Math.floor(v));
    return h2(x, y, 41) < v - i ? wm[i + 1] : wm[i];
  };
  // smoothed depth per pixel (bilinear between tile centres)
  const depthAt = (px: number, py: number) => {
    const fx = px / T - 0.5;
    const fy = py / T - 0.5;
    const x0 = Math.max(0, Math.min(g.w - 1, Math.floor(fx)));
    const y0 = Math.max(0, Math.min(g.h - 1, Math.floor(fy)));
    const x1 = Math.min(g.w - 1, x0 + 1);
    const y1 = Math.min(g.h - 1, y0 + 1);
    const u = Math.max(0, Math.min(1, fx - x0));
    const v = Math.max(0, Math.min(1, fy - y0));
    const a = depth[y0 * g.w + x0];
    const b = depth[y0 * g.w + x1];
    const c = depth[y1 * g.w + x0];
    const d = depth[y1 * g.w + x1];
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  };
  const elev = (tx: number, ty: number) => (tx < 0 || ty < 0 || tx >= g.w || ty >= g.h ? 0 : g.height[ty * g.w + tx]);
  const stairTile = (tx: number, ty: number) => g.stairs.some((s) => tx >= s.x && tx < s.x + s.w && ty >= s.y && ty < s.y + s.d);

  const colourOf = (k: GroundKind, x: number, y: number): RGB | null => {
    if (k === 'sky') return null;
    if (k === 'water' || k === 'deep' || k === 'reeds') return waterCol(x, y, depthAt(x, y) + (k === 'deep' ? 2 : 0));
    const km = mats[k] ?? mats.earth;
    return tone(km.m, km.f(x, y), x, y);
  };

  for (let ty = 0; ty < g.h; ty++)
    for (let tx = 0; tx < g.w; tx++) {
      const k = kindAt(g, tx, ty);
      const e = elev(tx, ty);
      if (stairTile(tx, ty)) continue;
      for (let py = 0; py < T; py++)
        for (let px = 0; px < T; px++) {
          const x = tx * T + px;
          const y = ty * T + py;
          let kk = k;
          // organic transitions: a higher-priority soft neighbour bleeds in
          if (!PAVED.has(k) && e === 0) {
            const edge = 4;
            const nbs: [number, number, number][] = [];
            if (px < edge) nbs.push([-1, 0, edge - px]);
            if (px >= T - edge) nbs.push([1, 0, px - (T - edge - 1)]);
            if (py < edge) nbs.push([0, -1, edge - py]);
            if (py >= T - edge) nbs.push([0, 1, py - (T - edge - 1)]);
            for (const [dx, dy, near] of nbs) {
              const nk = kindAt(g, tx + dx, ty + dy);
              if (elev(tx + dx, ty + dy) !== 0) continue;
              if (PAVED.has(nk) || PRIORITY[nk] <= PRIORITY[kk] || PRIORITY[nk] < 1) continue;
              if (fn(x, y, 3, 50) * 1.1 < (near / edge) * 0.8) kk = nk;
            }
          }
          let c = colourOf(kk, x, y);
          if (!c) continue;
          // paved kerbs: light lip on the paved side, dark line outside
          if (PAVED.has(k) && k !== 'walltop') {
            const nbPaved = (dx: number, dy: number) => {
              const nk = kindAt(g, tx + dx, ty + dy);
              return PAVED.has(nk) || nk === 'void';
            };
            if ((py === 0 && !nbPaved(0, -1)) || (px === 0 && !nbPaved(-1, 0))) c = tone(mats[k].m, 3.4, x, y);
            if ((py === T - 1 && !nbPaved(0, 1)) || (px === T - 1 && !nbPaved(1, 0))) c = tone(mats[k].m, 0.9, x, y);
          }
          if (k === 'walltop') {
            const open = (dx: number, dy: number) => kindAt(g, tx + dx, ty + dy) !== 'walltop' && kindAt(g, tx + dx, ty + dy) !== 'void';
            if ((py >= T - 2 && open(0, 1)) || (px >= T - 2 && open(1, 0)) || (px < 2 && open(-1, 0))) c = tone(mat('#6a4a36'), py >= T - 1 || px >= T - 1 || px === 0 ? 1.4 : 2.8, x, y);
          }
          // wet margin beside water
          if (!WATER.has(k) && k !== 'sky' && e === 0) {
            const nearW = (dx: number, dy: number) => WATER.has(kindAt(g, tx + dx, ty + dy));
            const dist = Math.min(nearW(0, -1) ? py : 99, nearW(0, 1) ? T - 1 - py : 99, nearW(-1, 0) ? px : 99, nearW(1, 0) ? T - 1 - px : 99);
            if (dist < 4 && !PAVED.has(k)) c = tone(mats.shore.m, 1.4 + dist * 0.3 + (h2(x, y, 60) - 0.5) * 0.5, x, y);
          }
          buf.px(x, y - e, c);
          if (WATER.has(kk) || kk === 'reeds') water[y * W + x] = 1;
        }
      // reeds in shallow water
      if (k === 'reeds')
        for (let i = 0; i < 10; i++) {
          const rx = tx * T + Math.floor(h2(tx, ty * 10 + i, 61) * T);
          const ry = ty * T + 4 + Math.floor(h2(tx * 10 + i, ty, 62) * 11);
          for (let j = 0; j < 5 + (i % 4); j++) buf.px(rx, ry - j, tone(mat('#5a7a34'), 1.6 + j * 0.3, rx, ry));
        }
    }

  // terrace faces: wherever a tile is higher than the one to its south
  for (let ty = 0; ty < g.h; ty++)
    for (let tx = 0; tx < g.w; tx++) {
      const e = elev(tx, ty);
      if (e <= 0 || stairTile(tx, ty)) continue;
      const es = ty + 1 < g.h && !stairTile(tx, ty + 1) ? elev(tx, ty + 1) : 0;
      if (es >= e) continue;
      const terr = (m.terraces ?? []).find((t) => tx >= t.x && tx < t.x + t.w && ty >= t.y && ty < t.y + t.d);
      const faceKind = terr?.face ?? 'stone';
      const fm = mat(FACE_COL[faceKind] ?? FACE_COL.stone);
      const tex = FACE[faceKind] ?? FACE.stone;
      const top = (ty + 1) * T - e;
      const bot = (ty + 1) * T - es;
      for (let y = top; y < bot; y++)
        for (let px = 0; px < T; px++) {
          const x = tx * T + px;
          let v = tex(x, y) - 0.15 - ((y - top) / Math.max(1, bot - top)) * 0.5;
          if (y === top) v = 3.6;
          if (y === top + 1) v = 2.6;
          buf.px(x, y, tone(fm, v, x, y));
        }
      // ambient occlusion at the foot
      for (let px = 0; px < T; px++)
        for (let k = 0; k < 3; k++) {
          const x = tx * T + px;
          const y = bot + k;
          if (h2(x, y, 63) < 0.6 - k * 0.2) {
            const c = buf.get(x, y);
            if (c[3]) buf.px(x, y, [c[0] * 0.6, c[1] * 0.6, c[2] * 0.7]);
          }
        }
      // parapet
      if (terr?.parapet) {
        for (let px = 0; px < T; px++) {
          const x = tx * T + px;
          for (let k = 0; k < 4; k++) buf.px(x, top - 4 + k, tone(fm, k === 0 ? 3.6 : 2.4 - k * 0.2, x, top));
        }
      }
    }

  // doors and small windows on terrace faces that front a building
  for (const t of m.terraces ?? []) {
    if (!t.door && t.face !== 'plaster') continue;
    const bottom = (t.y + t.d) * T;
    const top = bottom - t.h;
    const dark = mat('#2a2234');
    const frame = mat(FACE_COL[t.face ?? 'stone'] ?? FACE_COL.stone);
    for (let k = 0; k < t.w; k++) {
      const tx = t.x + k;
      if (stairTile(tx, t.y + t.d - 1)) continue;
      const cx = tx * T + T / 2;
      if (t.door?.includes(k)) {
        const dh = Math.min(t.h - 4, 18);
        for (let y = bottom - dh; y < bottom; y++)
          for (let x = cx - 4; x < cx + 4; x++) {
            const dy = y - (bottom - dh);
            if (dy < 4 && Math.abs(x + 0.5 - cx) > 1 + dy) continue;
            buf.px(x, y, tone(mat('#5a3a24'), 1.6 + ((x - cx + 4) % 3 === 0 ? -0.5 : 0) + (dy < 2 ? -0.6 : 0), x, y));
          }
        for (let y = bottom - dh - 1; y < bottom; y++) {
          buf.px(cx - 5, y, tone(frame, 3.4, 0, 0));
          buf.px(cx + 4, y, tone(frame, 1.8, 0, 0));
        }
      } else if (t.h >= 20 && k % 2 === 1) {
        const wy = top + 6;
        for (let y = wy; y < wy + 6; y++) for (let x = cx - 3; x < cx + 3; x++) buf.px(x, y, (x + y) % 2 ? tone(mat('#5a3a26'), 1.4, x, y) : tone(dark, 1, x, y));
        for (let x = cx - 4; x < cx + 4; x++) buf.px(x, wy + 6, tone(frame, 3.4, 0, 0));
      }
    }
  }

  // stairs: treads and risers, drawn from the top step down
  for (const s of g.stairs) {
    const mat0 = mat(FACE_COL[s.material ?? 'stone'] ?? FACE_COL.stone);
    const rise = Math.abs(s.to - s.from);
    const n = Math.max(1, Math.round(rise / 4));
    if (s.dir === 'n' || s.dir === 's') {
      const dw = (s.d * T) / n;
      for (let i = n - 1; i >= 0; i--) {
        // i = 0 is the lowest step
        const idx = s.dir === 'n' ? i : n - 1 - i;
        const y0 = s.dir === 'n' ? s.y * T + s.d * T - (i + 1) * dw : s.y * T + i * dw;
        const e = s.from + ((s.to - s.from) * (i + 1)) / n;
        const ePrev = s.from + ((s.to - s.from) * i) / n;
        void idx;
        for (let x = s.x * T; x < (s.x + s.w) * T; x++) {
          const edgeL = x === s.x * T;
          const edgeR = x === (s.x + s.w) * T - 1;
          for (let y = Math.round(y0 - e); y < Math.round(y0 + dw - e); y++) buf.px(x, y, tone(mat0, 2.8 + (edgeL ? 0.6 : edgeR ? -0.8 : 0) + (h2(x, y, 64) - 0.5) * 0.3, x, y));
          for (let y = Math.round(y0 + dw - e); y < Math.round(y0 + dw - ePrev); y++) buf.px(x, y, tone(mat0, 1.5 + (edgeL ? 0.4 : edgeR ? -0.6 : 0), x, y));
          buf.px(x, Math.round(y0 - e), tone(mat0, 3.7, x, 0));
        }
      }
    } else {
      // east/west stairs: steps as vertical bands rising sideways
      const dw = (s.w * T) / n;
      for (let i = 0; i < n; i++) {
        const x0 = s.dir === 'e' ? s.x * T + i * dw : s.x * T + s.w * T - (i + 1) * dw;
        const e = s.from + ((s.to - s.from) * (i + 1)) / n;
        for (let x = Math.round(x0); x < Math.round(x0 + dw); x++)
          for (let y = s.y * T - e; y < (s.y + s.d) * T - e; y++) buf.px(x, y, tone(mat0, 2.6 + (x === Math.round(x0) ? (s.dir === 'e' ? -0.8 : 0.8) : 0), x, y));
        for (let x = Math.round(x0); x < Math.round(x0 + dw); x++)
          for (let y = (s.y + s.d) * T - e; y < (s.y + s.d) * T; y++) buf.px(x, y, tone(mat0, 1.6, x, y));
      }
    }
  }

  return { buf, water, depth };
}

/** Scatter small ground details (sherds, straw, pebbles, leaves) for richness. */
export function scatterDetails(m: TownMap, g: Grid, buf: PixBuf, style: string) {
  const sherds = ['#3a8a7a', '#c8a040', '#b06a40', '#e8e0c8', '#2a5a8a'].map(hex);
  for (let ty = 0; ty < g.h; ty++)
    for (let tx = 0; tx < g.w; tx++) {
      const k = kindAt(g, tx, ty);
      if (g.height[ty * g.w + tx] !== 0) continue;
      const n = k === 'earth' || k === 'dust' || k === 'sand' ? 3 : k === 'grass' || k === 'dry' ? 4 : k === 'cobble' || k === 'flag' ? 1 : 0;
      for (let i = 0; i < n; i++) {
        if (h2(tx, ty * 13 + i, 70) > 0.55) continue;
        const x = tx * T + Math.floor(h2(tx * 7 + i, ty, 71) * (T - 2)) + 1;
        const y = ty * T + Math.floor(h2(tx, ty * 7 + i, 72) * (T - 2)) + 1;
        const c = buf.get(x, y);
        if (!c[3]) continue;
        if ((k === 'earth' || k === 'dust') && style === 'fustat' && h2(x, y, 73) < 0.5) {
          // potsherds: Fustat is famous for them
          const sc = sherds[Math.floor(h2(x, y, 74) * sherds.length)];
          buf.px(x, y, sc);
          buf.px(x + 1, y, [sc[0] * 0.75, sc[1] * 0.75, sc[2] * 0.8]);
        } else if (k === 'grass' || k === 'dry') {
          const gm = mat(k === 'grass' ? '#6a8a44' : '#b0a060');
          buf.px(x, y, tone(gm, 3, x, y));
          buf.px(x, y - 1, tone(gm, 3.4, x, y));
          buf.px(x + 1, y, tone(gm, 2, x, y));
        } else if (k === 'earth' || k === 'sand' || k === 'dust') {
          // pebble with a lit top
          buf.px(x, y, [Math.min(255, c[0] * 1.25), Math.min(255, c[1] * 1.22), Math.min(255, c[2] * 1.18)]);
          buf.px(x, y + 1, [c[0] * 0.65, c[1] * 0.62, c[2] * 0.7]);
        } else {
          buf.px(x, y, [c[0] * 0.75, c[1] * 0.75, c[2] * 0.8]);
        }
      }
    }
}

/** Darken ground in a soft band (contact shadow / cast shadow), only where opaque. */
export function shadeGround(buf: PixBuf, x0: number, y0: number, w: number, h: number, amt: (x: number, y: number) => number, tint: RGB = [20, 16, 40]) {
  for (let y = Math.max(0, Math.floor(y0)); y < Math.min(buf.h, Math.ceil(y0 + h)); y++)
    for (let x = Math.max(0, Math.floor(x0)); x < Math.min(buf.w, Math.ceil(x0 + w)); x++) {
      const a = amt(x, y);
      if (a <= 0) continue;
      const i = (y * buf.w + x) * 4;
      if (!buf.data[i + 3]) continue;
      // dithered so shadows keep the pixel-art texture
      const aa = Math.min(0.85, a);
      buf.data[i] = buf.data[i] * (1 - aa) + tint[0] * aa;
      buf.data[i + 1] = buf.data[i + 1] * (1 - aa) + tint[1] * aa;
      buf.data[i + 2] = buf.data[i + 2] * (1 - aa) + tint[2] * aa;
    }
}
