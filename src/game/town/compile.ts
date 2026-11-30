/**
 * Map compilation: paints the ground (with baked contact and cast shadows),
 * every building and prop (colour, emissive and sketch variants), collects
 * lights, prepares water masks and foam frames, and the backdrop. Runs once
 * per map; the engine then only composites pre-rendered canvases.
 */
import { hex, type RGB } from '../engine/color';
import { PixBuf } from '../engine/pixbuf';
import { T, WATER, type Rect, type TownMap, type StyleId, type PropDef } from './format';
import { buildGrid, buildingSort, propSort, regionAt, kindAt, type Grid } from './logic';
import { propFootprint, propMeta } from './kit/meta';
import { paintBuilding } from './kit/buildings';
import { paintProp } from './kit/props';
import { paintGround, scatterDetails, shadeGround } from './kit/ground';
import { paintLayer, type PaintedLayer } from './kit/backdrop';
import { toSketch, crop } from './kit/sketch';
import { paletteFor, type TimePal } from './kit/pal';
import { Sprite, h2, mat, tone } from './kit/paint';

export interface Obj {
  key: string;
  type: 'building' | 'prop';
  /** World pixel of the sprite's top-left, at ground level (elevation applied when drawn). */
  wx: number;
  wy: number;
  elev: number;
  sort: number;
  layer: number;
  frames: HTMLCanvasElement[];
  emis: (HTMLCanvasElement | null)[];
  sketch: HTMLCanvasElement | null;
  fps: number;
  phase: number;
  region: string | null;
  water: boolean;
  w: number;
  h: number;
  /** Ground anchor inside the sprite (for reflections and shadows). */
  ax: number;
  ay: number;
}

export interface Light {
  x: number;
  y: number;
  z: number;
  r: number;
  color: string;
  i: number;
  flicker: number;
  region: string | null;
  phase: number;
}

export interface Overhead {
  wx: number;
  wy: number;
  col: HTMLCanvasElement;
  emi: HTMLCanvasElement | null;
  region: string | null;
}

export interface Beam {
  canvas: HTMLCanvasElement;
  wx: number;
  wy: number;
  i: number;
}

export interface BackdropC {
  sky: HTMLCanvasElement;
  skyH: number;
  horizon: number;
  stars: { x: number; y: number; b: number; ph: number }[];
  moon?: { x: number; y: number; r: number; color: string };
  layers: { pl: PaintedLayer; col: HTMLCanvasElement; emi: HTMLCanvasElement | null; flip: HTMLCanvasElement }[];
}

export interface Compiled {
  map: TownMap;
  grid: Grid;
  pal: TimePal;
  W: number;
  H: number;
  ground: HTMLCanvasElement;
  groundSketch: { id: string; x: number; y: number; c: HTMLCanvasElement }[];
  objs: Obj[];
  overhead: Overhead[];
  lights: Light[];
  beams: Beam[];
  water: { mask: HTMLCanvasElement; bbox: Rect; foam: HTMLCanvasElement[] } | null;
  backdrop: BackdropC | null;
  regions: Record<string, Rect>;
  smoke: { x: number; y: number }[];
  /** Points where fireflies/embers like to gather. */
  hotspots: { x: number; y: number; kind: 'fire' | 'green' }[];
}

export function canvasOf(b: PixBuf): HTMLCanvasElement {
  return b.toCanvas();
}

function spriteCanvases(s: Sprite) {
  return { col: canvasOf(s.col), emi: s.emi ? canvasOf(s.emi) : null };
}

/** Lantern strings and bunting between two points. */
function paintOverhead(p: PropDef, time: string): { s: Sprite; wx: number; wy: number; lamps: { x: number; y: number }[] } {
  const x1 = p.x * T + T / 2;
  const y1 = p.y * T + T / 2;
  const x2 = ((p.opts?.x2 as number) ?? p.x + 4) * T + T / 2;
  const y2 = ((p.opts?.y2 as number) ?? p.y) * T + T / 2;
  const z = (p.opts?.z as number) ?? 40;
  const sag = (p.opts?.sag as number) ?? 10;
  const minX = Math.min(x1, x2) - 4;
  const minY = Math.min(y1, y2) - z - 6;
  const w = Math.abs(x2 - x1) + 9;
  const h = Math.abs(y2 - y1) + sag + 16;
  const s = new Sprite(w, h);
  const lamps: { x: number; y: number }[] = [];
  const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1)));
  const cord = hex('#3a2a24');
  const colors = ((p.opts?.colors as string[]) ?? ['#c83a3a', '#e8c050', '#3a6aa8', '#e8e0d0', '#3a8a5a']).map((c) => mat(c));
  let k = 0;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = x1 + (x2 - x1) * t - minX;
    const y = y1 + (y2 - y1) * t - z - minY + Math.sin(t * Math.PI) * sag;
    s.p(Math.round(x), Math.round(y), cord);
    if (p.kind === 'bunting' && i % 7 === 3) {
      const m = colors[k++ % colors.length];
      for (let yy = 1; yy <= 5; yy++) for (let xx = -3 + Math.ceil(yy / 2); xx <= 3 - Math.ceil(yy / 2); xx++) s.p(Math.round(x + xx), Math.round(y + yy), tone(m, 2.4 + (xx < 0 ? 0.6 : 0) - yy * 0.1, x, y));
    }
    if (p.kind === 'lantern-string' && i % 12 === 6) {
      const m = mat(['#ffb050', '#ff8a4a', '#ffd070'][k++ % 3]);
      for (let yy = 1; yy <= 4; yy++) for (let xx = -1; xx <= 1; xx++) s.e(Math.round(x + xx), Math.round(y + yy), tone(m, 3.2 - Math.abs(xx) * 0.6, x, y), tone(m, 1.6, x, y));
      s.p(Math.round(x), Math.round(y + 5), hex('#3a2a24'));
      lamps.push({ x: x + minX, y: y + minY + 2 });
    }
  }
  void time;
  return { s, wx: minX, wy: minY, lamps };
}

/** Shadow of an axis-aligned footprint cast along vector (lx, ly). */
function castShadow(buf: PixBuf, fx0: number, fy0: number, fx1: number, fy1: number, lx: number, ly: number, alpha: number) {
  const bx0 = Math.min(fx0, fx0 + lx);
  const bx1 = Math.max(fx1, fx1 + lx);
  const by0 = Math.min(fy0, fy0 + ly);
  const by1 = Math.max(fy1, fy1 + ly);
  shadeGround(buf, bx0, by0, bx1 - bx0, by1 - by0, (x, y) => {
    if (x >= fx0 && x < fx1 && y >= fy0 && y < fy1) return 0;
    let s0 = 0;
    let s1 = 1;
    const rng1 = (p: number, a: number, b: number, l: number) => {
      if (Math.abs(l) < 1e-6) return p >= a && p < b ? [0, 1] : null;
      let u = (p - b) / l;
      let v = (p - a) / l;
      if (u > v) [u, v] = [v, u];
      return [u, v];
    };
    const rx = rng1(x, fx0, fx1, lx);
    const ry = rng1(y, fy0, fy1, ly);
    if (!rx || !ry) return 0;
    s0 = Math.max(s0, rx[0], ry[0]);
    s1 = Math.min(s1, rx[1], ry[1]);
    if (s0 > s1) return 0;
    const a = alpha * (1 - s0 * 0.55);
    // dither the soft end
    return h2(x, y, 9) < 0.15 + (1 - s0) ? a : a * 0.5;
  });
}

export function compileMap(m: TownMap): Compiled {
  const grid = buildGrid(m);
  const pal = paletteFor(m);
  const W = m.w * T;
  const H = m.h * T;
  const seed = m.seed ?? 1;
  const g = paintGround(m, grid, { water: pal.water, void: pal.void }, m.style);
  scatterDetails(m, grid, g.buf, m.style);
  const lights: Light[] = [];
  const objs: Obj[] = [];
  const overhead: Overhead[] = [];
  const smoke: { x: number; y: number }[] = [];
  const hotspots: Compiled['hotspots'] = [];
  const R = (n: number) => h2(n, 77, seed);
  let ln = 0;
  const addLight = (l: Omit<Light, 'phase'>) => lights.push({ ...l, phase: R(ln++) * 100 });
  const elevAtTile = (tx: number, ty: number) => (tx < 0 || ty < 0 || tx >= grid.w || ty >= grid.h ? 0 : grid.height[ty * grid.w + tx]);

  /* ------------------------------ buildings ------------------------------ */
  const sh = pal.shadow;
  m.buildings.forEach((b, i) => {
    const kit = (b.kit ?? m.style) as StyleId;
    const s = paintBuilding(b, kit, { time: m.time, seed });
    const { col, emi } = spriteCanvases(s);
    const region = regionAt(m, Math.floor(b.x + b.w / 2), Math.floor(b.y + b.d / 2)) ?? regionAt(m, Math.floor(b.x + b.w / 2), b.y + b.d - 1);
    const elev = (b.opts?.elev as number) ?? 0;
    const baseY = (b.y + b.d) * T;
    objs.push({
      key: `b${i}`,
      type: 'building',
      wx: b.x * T - s.ax,
      wy: baseY - s.ay,
      elev,
      sort: buildingSort(b),
      layer: 1,
      frames: [col],
      emis: [emi],
      sketch: null,
      fps: 0,
      phase: 0,
      region,
      water: false,
      w: s.w,
      h: s.h,
      ax: s.ax,
      ay: s.ay,
    });
    if (region) objs[objs.length - 1].sketch = canvasOf(toSketch(s.col, { seed: i + 3, edge: 0.22 }));
    for (const l of s.lights) addLight({ x: b.x * T + l.x, y: baseY + l.y, z: l.z + elev, r: l.r, color: l.color, i: l.i, flicker: l.flicker, region });
    for (const sm of s.smoke) smoke.push({ x: b.x * T + sm.x, y: baseY - sm.z - elev });
    // contact shadow and cast shadow on the ground
    if (b.d > 0 && !m.interior) {
      const fx0 = b.x * T;
      const fx1 = (b.x + b.w) * T;
      const fy0 = b.y * T;
      castShadow(g.buf, fx0, fy0, fx1, baseY, sh.dx * b.h * sh.len, sh.dy * b.h * sh.len, sh.alpha);
    }
    if (b.d >= 0) shadeGround(g.buf, b.x * T - 1, baseY - elev, b.w * T + 2, 6, (_x, y) => 0.5 - (y - (baseY - elev)) * 0.09);
  });

  /* -------------------------------- props -------------------------------- */
  m.props.forEach((p, i) => {
    const meta = propMeta(p.kind);
    const kit = (p.kit ?? m.style) as StyleId;
    const fp = propFootprint(p);
    const ax = (fp.x + fp.w / 2) * T;
    const ay = (fp.y + fp.h) * T;
    const region = regionAt(m, Math.round(p.x), Math.round(p.y));
    const lift = (p.opts?.z as number) ?? 0;
    const elev = elevAtTile(Math.round(p.x), Math.round(p.y)) + lift;
    if (meta.layer === 'overhead') {
      const o = paintOverhead(p, m.time);
      overhead.push({ wx: o.wx, wy: o.wy, col: canvasOf(o.s.col), emi: o.s.emi ? canvasOf(o.s.emi) : null, region });
      if (m.time !== 'day') for (const l of o.lamps) addLight({ x: l.x, y: l.y + ((p.opts?.z as number) ?? 40), z: (p.opts?.z as number) ?? 40, r: 30, color: '#ffa850', i: 0.55, flicker: 0.12, region });
      return;
    }
    const art = paintProp(p, kit, m.time, seed);
    if (meta.layer === 'floor') {
      const f0 = art.frames[0];
      g.buf.blit(f0.col, Math.round(ax - f0.ax), Math.round(ay - f0.ay - elev));
      return;
    }
    const f0 = art.frames[0];
    const frames = art.frames.map((f) => canvasOf(f.col));
    const emis = art.frames.map((f) => (f.emi ? canvasOf(f.emi) : null));
    objs.push({
      key: `p${i}`,
      type: 'prop',
      wx: ax - f0.ax,
      wy: ay - f0.ay,
      elev,
      sort: propSort(p) + (lift ? 0.25 : 0),
      layer: 1,
      frames,
      emis,
      sketch: region ? canvasOf(toSketch(f0.col, { seed: i + 101 })) : null,
      fps: art.fps,
      phase: R(i + 500) * 10,
      region,
      water: !!meta.water,
      w: f0.w,
      h: f0.h,
      ax: f0.ax,
      ay: f0.ay,
    });
    if (meta.light && (m.time !== 'day' || m.interior)) addLight({ x: ax + (meta.light.dx ?? 0), y: ay - 2, z: meta.light.z + elev, r: meta.light.r, color: meta.light.color, i: meta.light.i ?? 1, flicker: meta.light.flicker ?? 0, region });
    if (meta.water && m.time !== 'day') addLight({ x: ax + (p.opts?.flip ? -26 : 26), y: ay - 4, z: 16, r: 34, color: '#ffc060', i: 0.6, flicker: 0.1, region });
    if (p.kind === 'chimney') smoke.push({ x: ax, y: ay - 94 });
    if (meta.anim === 'flame') hotspots.push({ x: ax, y: ay - (meta.light?.z ?? 10), kind: 'fire' });
    if (p.kind === 'palm' || p.kind === 'tree' || p.kind === 'reeds' || p.kind === 'shrub') hotspots.push({ x: ax, y: ay - 10, kind: 'green' });
    // contact shadow
    if (!meta.water) {
      const rx = Math.max(5, (fp.w * T) / 2 - 2);
      shadeGround(g.buf, ax - rx - 1, ay - 5 - elev, rx * 2 + 2, 8, (x, y) => {
        const dx = (x + 0.5 - ax) / rx;
        const dy = (y + 0.5 - (ay - 2 - elev)) / 3.2;
        return dx * dx + dy * dy < 1 ? 0.42 : 0;
      });
      // tall vegetation casts a soft shadow away from the light
      if (p.kind === 'palm' || p.kind === 'tree' || p.kind === 'cypress' || p.kind === 'pine') {
        const len = f0.h * sh.len;
        shadeGround(g.buf, ax - 10, ay - 8, len * sh.dx + 22, len * sh.dy + 14, (x, y) => {
          const t = (x - ax) / Math.max(1, len * sh.dx);
          if (t < 0 || t > 1) return 0;
          const cy = ay - 3 + t * len * sh.dy;
          const r = 3 + t * 7;
          return Math.abs(y - cy) < r * 0.5 && h2(x, y, 5) < 0.85 ? sh.alpha * 0.7 * (1 - t * 0.5) : 0;
        });
      }
    }
  });

  /* ----------------------------- map lights ----------------------------- */
  for (const l of m.lights ?? []) {
    const tx = Math.floor(l.x);
    const ty = Math.floor(l.y);
    addLight({ x: l.x * T + T / 2, y: l.y * T + T / 2, z: (l.z ?? 0) + elevAtTile(tx, ty), r: l.r, color: l.color, i: l.i ?? 1, flicker: l.flicker ?? 0, region: regionAt(m, tx, ty) });
  }

  /* -------------------------------- beams -------------------------------- */
  const beams: Beam[] = (m.beams ?? []).map((b) => {
    const slant = b.slant ?? 0.35;
    const w = Math.ceil(b.w + Math.abs(slant) * b.len + 30);
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = Math.ceil(b.len);
    const ctx = cv.getContext('2d')!;
    const c = hex(b.color);
    const x0 = slant < 0 ? w - b.w - 15 : 15;
    for (let y = 0; y < b.len; y++) {
      const t = y / b.len;
      const a = Math.pow(1 - t, 1.3) * 0.5;
      const x = x0 + slant * y;
      const spread = b.w + t * 18;
      const grd = ctx.createLinearGradient(x - spread / 2 + b.w / 2, 0, x + spread / 2 + b.w / 2, 0);
      grd.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      grd.addColorStop(0.5, `rgba(${c[0]},${c[1]},${c[2]},${a})`);
      grd.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      ctx.fillStyle = grd;
      ctx.fillRect(x - spread / 2 + b.w / 2, y, spread, 1);
    }
    return { canvas: cv, wx: b.x * T - x0, wy: b.y * T, i: b.i ?? 1 };
  });

  /* -------------------------------- water -------------------------------- */
  let water: Compiled['water'] = null;
  {
    let x0 = W;
    let y0 = H;
    let x1 = -1;
    let y1 = -1;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++)
        if (g.water[y * W + x]) {
          if (x < x0) x0 = x;
          if (y < y0) y0 = y;
          if (x > x1) x1 = x;
          if (y > y1) y1 = y;
        }
    if (x1 >= 0) {
      const bw = x1 - x0 + 1;
      const bh = y1 - y0 + 1;
      const mask = new PixBuf(W, H);
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (g.water[y * W + x]) mask.px(x, y, [255, 255, 255]);
      const foam: HTMLCanvasElement[] = [];
      const isW = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && g.water[y * W + x] === 1;
      const landNear = (x: number, y: number, r: number) => {
        for (let dy = -r; dy <= r; dy++)
          for (let dx = -r; dx <= r; dx++) {
            const xx = x + dx;
            const yy = y + dy;
            if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
            if (!g.water[yy * W + xx] && kindAt(grid, Math.floor(xx / T), Math.floor(yy / T)) !== 'sky') return Math.max(Math.abs(dx), Math.abs(dy));
          }
        return 99;
      };
      const cand: [number, number, number][] = [];
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (isW(x, y)) {
        const d = landNear(x, y, 3);
        if (d <= 3) cand.push([x, y, d]);
      }
      for (let f = 0; f < 4; f++) {
        const fb = new PixBuf(bw, bh);
        for (const [x, y, d] of cand) {
          const ph = h2(x >> 2, y >> 1, 3) * 6.28;
          const wave = Math.sin(ph + f * (Math.PI / 2) + x * 0.18);
          const thr = d === 1 ? -0.2 : d === 2 ? 0.45 : 0.85;
          if (wave > thr) fb.px(x - x0, y - y0, d === 1 ? [235, 240, 250] : [190, 210, 235], d === 1 ? 230 : 150);
        }
        foam.push(canvasOf(fb));
      }
      water = { mask: canvasOf(mask), bbox: { x: x0, y: y0, w: bw, h: bh }, foam };
    }
  }

  /* ------------------------------- regions ------------------------------- */
  const regions: Record<string, Rect> = {};
  const groundSketch: Compiled['groundSketch'] = [];
  for (const [id, rects] of Object.entries(m.sketch ?? {})) {
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    for (const r of rects) {
      const rx = r.x * T;
      const ry = r.y * T - 40;
      const rw = r.w * T;
      const rh = r.h * T + 40;
      const c = crop(g.buf, rx, ry, rw, rh);
      groundSketch.push({ id, x: rx, y: ry, c: canvasOf(toSketch(c, { seed: rx + ry, ragged: 6, grid: true, edge: 0.42 })) });
      x0 = Math.min(x0, rx);
      y0 = Math.min(y0, ry);
      x1 = Math.max(x1, rx + rw);
      y1 = Math.max(y1, ry + rh);
    }
    for (const o of objs) if (o.region === id) {
      x0 = Math.min(x0, o.wx);
      y0 = Math.min(y0, o.wy - o.elev);
      x1 = Math.max(x1, o.wx + o.w);
      y1 = Math.max(y1, o.wy + o.h);
    }
    regions[id] = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }

  /* ------------------------------ backdrop ------------------------------- */
  let backdrop: BackdropC | null = null;
  if (m.backdrop) {
    const bd = m.backdrop;
    const skyH = 300;
    const sky = new PixBuf(1, skyH);
    const cols = (bd.sky.length ? bd.sky : pal.sky).map((c) => hex(c));
    sky.bands(0, 0, 1, skyH, cols, 0.6);
    const skyC = document.createElement('canvas');
    skyC.width = 1;
    skyC.height = skyH;
    const sctx = skyC.getContext('2d')!;
    const img = sctx.createImageData(1, skyH);
    img.data.set(sky.data);
    sctx.putImageData(img, 0, 0);
    const stars: BackdropC['stars'] = [];
    if (bd.stars) for (let i = 0; i < 140; i++) stars.push({ x: R(i * 3) * 1200, y: R(i * 3 + 1) * (skyH - 30), b: 0.25 + R(i * 3 + 2) * 0.75, ph: R(i + 900) * 6.28 });
    backdrop = {
      sky: skyC,
      skyH,
      horizon: bd.horizon,
      stars,
      moon: bd.moon ? { ...bd.moon, color: bd.moon.color ?? '#f4ecd0' } : undefined,
      layers: bd.layers.map((L, i) => {
        const pl = paintLayer(L, W, m.time, seed + i * 17);
        const col = canvasOf(pl.sprite.col);
        const flipB = new PixBuf(pl.sprite.w, pl.sprite.h);
        for (let y = 0; y < pl.sprite.h; y++)
          for (let x = 0; x < pl.sprite.w; x++) {
            const k = ((pl.sprite.h - 1 - y) * pl.sprite.w + x) * 4;
            const j = (y * pl.sprite.w + x) * 4;
            flipB.data.set(pl.sprite.col.data.subarray(k, k + 4), j);
            if (pl.sprite.emi && pl.sprite.emi.data[k + 3]) flipB.data.set(pl.sprite.emi.data.subarray(k, k + 4), j);
          }
        return { pl, col, emi: pl.sprite.emi ? canvasOf(pl.sprite.emi) : null, flip: canvasOf(flipB) };
      }),
    };
  }

  // water-edge reeds and boats count as green hotspots for fireflies too
  for (let ty = 0; ty < grid.h; ty++) for (let tx = 0; tx < grid.w; tx++) if (kindAt(grid, tx, ty) === 'grass' && h2(tx, ty, 8) < 0.04) hotspots.push({ x: tx * T + 8, y: ty * T + 8, kind: 'green' });
  void WATER;

  return {
    map: m,
    grid,
    pal,
    W,
    H,
    ground: canvasOf(g.buf),
    groundSketch,
    objs,
    overhead,
    lights,
    beams,
    water,
    backdrop,
    regions,
    smoke,
    hotspots,
  };
}

export type { RGB };
