/**
 * Canvas rendering for the atlas: a pixel-styled equirectangular world on
 * parchment, with period colouring, then the feature layers. Everything is
 * drawn at a low internal resolution and scaled up with crisp pixels.
 *
 * Polities are drawn as soft, dithered fields that fade into an uncertainty
 * halo: there is no code path here that strokes a region's edge.
 */
import type { Feature, LayerId, Period, Polity, Pt, PathFeature } from './types';
import { LAND, ISLANDS, DOTS, LAKES, MEGA_CHAD, SHELVES, ICE, DESERTS, FORESTS, STEPPES, RIVERS, MOUNTAINS } from './land';
import { hex, mix, bayer, type RGB } from '../engine/color';
import { noise2D, hash } from '../engine/rng';
import { drawText, measure } from '../engine/font';
import { isAgri, isCity, isContested, isEnv, isPath, isPolity, estimateFor, displayName, isNewInPeriod } from './query';

export interface View {
  /** Centre of the view. */
  lon: number;
  lat: number;
  /** Degrees per internal pixel. */
  dpp: number;
  w: number;
  h: number;
}

export const wrapLon = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;
const dLon = (a: number, b: number) => wrapLon(a - b);

export function project(v: View, lon: number, lat: number): [number, number] {
  return [v.w / 2 + dLon(lon, v.lon) / v.dpp, v.h / 2 - (lat - v.lat) / v.dpp];
}

/** Unwrapped projection: keeps longitudes continuous (for lines that cross the Pacific). */
function projRaw(v: View, lon: number, lat: number): [number, number] {
  return [v.w / 2 + (lon - v.lon) / v.dpp, v.h / 2 - (lat - v.lat) / v.dpp];
}

export function unproject(v: View, x: number, y: number): [number, number] {
  return [wrapLon(v.lon + (x - v.w / 2) * v.dpp), v.lat - (y - v.h / 2) * v.dpp];
}

export function clampView(v: View): View {
  // never show beyond about ±86° of latitude
  const maxDpp = Math.min(360 / v.w, 172 / v.h);
  const dpp = Math.min(maxDpp, Math.max(0.02, v.dpp));
  const halfH = (v.h / 2) * dpp;
  const lat = Math.max(-84 + halfH, Math.min(84 - halfH, v.lat));
  return { ...v, dpp, lat: halfH >= 84 ? 0 : lat, lon: wrapLon(v.lon) };
}

/* -------------------------------- masks -------------------------------- */

const MR = 4; // mask cells per degree
const MW = 360 * MR;
const MH = 180 * MR;

interface Masks {
  land: Uint8Array;
  shelf: Record<string, Uint8Array>;
  ice: Record<string, Uint8Array>;
  megaChad: Uint8Array;
}

let MASKS: Masks | null = null;

function raster(polys: Pt[][], subtract: Pt[][] = []): Uint8Array {
  const cv = document.createElement('canvas');
  cv.width = MW;
  cv.height = MH;
  const ctx = cv.getContext('2d')!;
  const path = (ps: Pt[][]) => {
    ctx.beginPath();
    for (const p of ps) {
      p.forEach(([lon, lat], i) => {
        const x = (lon + 180) * MR;
        const y = (90 - lat) * MR;
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      });
      ctx.closePath();
    }
  };
  ctx.fillStyle = '#fff';
  path(polys);
  ctx.fill('nonzero');
  if (subtract.length) {
    ctx.globalCompositeOperation = 'destination-out';
    path(subtract);
    ctx.fill('nonzero');
  }
  const d = ctx.getImageData(0, 0, MW, MH).data;
  const m = new Uint8Array(MW * MH);
  for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 110 ? 1 : 0;
  return m;
}

function masks(): Masks {
  if (MASKS) return MASKS;
  const land = raster([...LAND, ...ISLANDS], LAKES);
  for (const [lon, lat] of DOTS) {
    const x = Math.floor((lon + 180) * MR);
    const y = Math.floor((90 - lat) * MR);
    for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) land[Math.min(MH - 1, y + dy) * MW + ((x + dx + MW) % MW)] = 1;
  }
  const shelf: Record<string, Uint8Array> = {};
  for (const sea of ['low', 'lgm', 'early-holocene']) shelf[sea] = raster(SHELVES.filter((s) => (s.seas as string[]).includes(sea)).map((s) => s.poly));
  const ice: Record<string, Uint8Array> = {};
  for (const st of ['lgm', 'late-glacial']) ice[st] = raster(ICE.filter((s) => s.stage === st).map((s) => s.poly));
  MASKS = { land, shelf, ice, megaChad: raster([MEGA_CHAD]) };
  return MASKS;
}

const at = (m: Uint8Array, lon: number, lat: number) => {
  const x = Math.floor((wrapLon(lon) + 180) * MR);
  const y = Math.floor((90 - lat) * MR);
  if (y < 0 || y >= MH) return 0;
  return m[y * MW + ((x % MW) + MW) % MW];
};

/* ------------------------------- palette ------------------------------- */

const C = {
  deep: hex('#1d3f55'),
  mid: hex('#25506a'),
  shallow: hex('#2f6580'),
  coast: hex('#4b8aa0'),
  wave: hex('#4a7f98'),
  ink: hex('#4a2c16'),
  inkSoft: hex('#6e4a2a'),
  parchment: hex('#dcc596'),
  forest: hex('#aeb27a'),
  rainforest: hex('#98a66a'),
  steppe: hex('#d2bf84'),
  desert: hex('#e8d4a0'),
  tundra: hex('#c4c2a8'),
  boreal: hex('#a2a682'),
  ice: hex('#eef2f2'),
  iceShade: hex('#c8d8e2'),
  shelf: hex('#cdc49a'),
  river: hex('#4f86a0'),
  peakLight: hex('#efe0b8'),
  peakDark: hex('#8a6a44'),
  burn: hex('#3a2210'),
};

const n1 = noise2D(1717);
const n2 = noise2D(9311);
const n3 = noise2D(4242);

function ellipse(lon: number, lat: number, e: [number, number, number, number]) {
  const dx = dLon(lon, e[0]) / e[2];
  const dy = (lat - e[1]) / e[3];
  return dx * dx + dy * dy;
}

function biome(lon: number, lat: number, greenSahara: boolean): RGB {
  const a = Math.abs(lat);
  if (lat < -64) return C.ice;
  if (lat > 59 && lon > -75 && lon < -12) return C.ice; // Greenland
  const wob = (n2(lon / 4, lat / 4) - 0.5) * 0.7;
  const band = (n1(lon / 7 + 11, lat / 7) - 0.5) * 9;
  if (a > 67 + band) return C.tundra;
  for (let i = 0; i < DESERTS.length; i++) {
    if (ellipse(lon, lat, DESERTS[i]) < 1 + wob) {
      if (i === 0 && greenSahara) return mix(C.steppe, C.forest, 0.35);
      return C.desert;
    }
  }
  for (const f of FORESTS) if (ellipse(lon, lat, f) < 1 + wob) return a < 15 ? C.rainforest : C.forest;
  for (const s of STEPPES) if (ellipse(lon, lat, s) < 1 + wob) return C.steppe;
  if (a > 55 + band) return C.boreal;
  return C.parchment;
}

/* ------------------------------- base map ------------------------------- */

export function renderBase(ctx: CanvasRenderingContext2D, v: View, p: Period): void {
  const m = masks();
  const { w, h } = v;
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const cls = new Uint8Array(w * h); // 0 sea, 1 land, 2 exposed shelf, 3 lake
  const ice = new Uint8Array(w * h);
  const shelfM = p.sea !== 'modern' ? m.shelf[p.sea] : null;
  const iceM = p.ice !== 'none' ? m.ice[p.ice] : null;
  const warpA = 0.38;
  for (let y = 0; y < h; y++) {
    const lat0 = v.lat - (y + 0.5 - h / 2) * v.dpp;
    for (let x = 0; x < w; x++) {
      const lon0 = v.lon + (x + 0.5 - w / 2) * v.dpp;
      const lon = lon0 + (n1(lon0 / 1.7, lat0 / 1.7) - 0.5) * warpA + (n2(lon0 / 0.45, lat0 / 0.45) - 0.5) * 0.14;
      const lat = lat0 + (n1(lon0 / 1.7 + 40, lat0 / 1.7 + 40) - 0.5) * warpA + (n2(lon0 / 0.45 + 9, lat0 / 0.45 + 9) - 0.5) * 0.14;
      const i = y * w + x;
      let c = at(m.land, lon, lat) ? 1 : 0;
      if (!c && shelfM && at(shelfM, lon, lat)) c = 2;
      if (c && p.greenSahara && at(m.megaChad, lon, lat)) c = 3;
      if (lat < -69 + (n2(lon0 / 6, 3) - 0.5) * 3) c = 1; // Antarctica
      cls[i] = c;
      if (iceM && at(iceM, lon, lat)) ice[i] = 1;
    }
  }
  // distance from the coast, in view pixels (multi-source BFS, capped)
  const dist = new Uint8Array(w * h).fill(255);
  let q: number[] = [];
  for (let i = 0; i < cls.length; i++) if (cls[i] === 1 || cls[i] === 2) {
    dist[i] = 0;
    q.push(i);
  }
  for (let step = 1; step <= 10 && q.length; step++) {
    const nq: number[] = [];
    for (const i of q) {
      const x = i % w;
      const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w];
      for (const j of nb) if (j >= 0 && j < dist.length && dist[j] === 255) {
        dist[j] = step;
        nq.push(j);
      }
    }
    q = nq;
  }
  const tint = hex(p.tint);
  const landTint = 0.16;
  const seaTint = 0.1;
  for (let y = 0; y < h; y++) {
    const lat = v.lat - (y + 0.5 - h / 2) * v.dpp;
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const lon = v.lon + (x + 0.5 - w / 2) * v.dpp;
      const c = cls[i];
      let col: RGB;
      if (c === 0 || c === 3) {
        const dd = dist[i];
        col = dd <= 1 ? C.coast : dd <= 3 ? C.shallow : dd <= 7 ? C.mid : C.deep;
        if (c === 3) col = C.shallow;
        // old-map waves: short strokes on open water
        if (dd > 5 && y % 9 === 4 && ((x + Math.floor(n3(x / 9, y / 9) * 20) + (y % 18 ? 0 : 9)) % 23) < 2 && n3(x / 11 + 3, y / 11) > 0.55) col = C.wave;
        if (dd === 2 && (x + y) % 2 === 0) col = mix(C.shallow, C.coast, 0.5);
        col = mix(col, tint, seaTint);
      } else {
        col = c === 2 ? C.shelf : biome(lon, lat, !!p.greenSahara);
        // woodland reads as stippled trees, not as a flat region
        if ((col === C.forest || col === C.rainforest || col === C.boreal) && ((x * 3 + y * 5) % 7 === 0 || (x * 5 + y * 3) % 11 === 0)) col = mix(col, C.ink, 0.28);
        const g = n3(x / 3.1, y / 3.1);
        col = mix(col, g > 0.5 ? C.peakLight : C.inkSoft, Math.abs(g - 0.5) * 0.18);
        if (c === 2 && (x + y) % 3 === 0) col = mix(col, C.coast, 0.3);
        col = mix(col, tint, landTint);
        // ink coastline: a land pixel touching water
        const xl = x > 0 ? cls[i - 1] : c;
        const xr = x < w - 1 ? cls[i + 1] : c;
        const yu = y > 0 ? cls[i - w] : c;
        const yd = y < h - 1 ? cls[i + w] : c;
        const wet = (k: number) => k === 0 || k === 3;
        if (wet(xl) || wet(xr) || wet(yu) || wet(yd)) col = c === 2 ? C.inkSoft : C.ink;
      }
      if (ice[i]) {
        const e = (ice[Math.max(0, i - 1)] && ice[Math.min(ice.length - 1, i + 1)] && ice[Math.max(0, i - w)] && ice[Math.min(ice.length - 1, i + w)]) ? 1 : 0;
        col = e ? (bayer(x, y) < 0.18 ? C.iceShade : C.ice) : bayer(x, y) < 0.5 ? C.iceShade : col;
      }
      // parchment burn at the frame
      const edge = Math.min(x, y, w - 1 - x, h - 1 - y);
      if (edge < 10) {
        const t = (1 - edge / 10) * 0.42;
        if (bayer(x, y) < t * 1.4) col = mix(col, C.burn, t);
      }
      const o = i * 4;
      d[o] = col[0];
      d[o + 1] = col[1];
      d[o + 2] = col[2];
      d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  drawGraticule(ctx, v);
  drawRivers(ctx, v, cls);
  drawMountains(ctx, v, cls);
  drawSeaNames(ctx, v);
}

const SEAS_NAMED: [string, number, number, number][] = [
  ['ATLANTIC OCEAN', -38, 28, 200],
  ['ATLANTIC OCEAN', -18, -22, 200],
  ['PACIFIC OCEAN', -140, 10, 200],
  ['PACIFIC OCEAN', 170, 22, 200],
  ['INDIAN OCEAN', 78, -22, 200],
  ['Mediterranean', 18, 34.2, 60],
  ['Arabian Sea', 64, 15, 90],
  ['Bay of Bengal', 88.5, 14, 90],
  ['South China Sea', 113, 13, 90],
  ['Caribbean', -75, 15, 90],
  ['Gulf of Mexico', -91, 25.5, 70],
  ['Red Sea', 38.4, 20.5, 40],
  ['Black Sea', 34.5, 43.3, 50],
  ['Caspian', 50.5, 41.3, 50],
  ['Persian Gulf', 51.5, 27.2, 40],
  ['Baltic', 19.5, 57.5, 50],
  ['North Sea', 3, 56.5, 50],
];

function drawSeaNames(ctx: CanvasRenderingContext2D, v: View) {
  const span = v.w * v.dpp;
  for (const [name, lon, lat, maxSpan] of SEAS_NAMED) {
    if (span > maxSpan * 2 || (name === name.toUpperCase() && span < 60)) continue;
    const [x, y] = project(v, lon, lat);
    const spaced = name === name.toUpperCase() ? name.split('').join(' ') : name;
    const hw = measure(spaced) / 2;
    if (x - hw < 12 || y < 6 || x + hw > v.w - 12 || y > v.h - 14) continue;
    drawText(ctx, spaced, Math.round(x), Math.round(y), 'rgba(170,205,220,0.75)', { align: 'center' });
  }
}

function drawGraticule(ctx: CanvasRenderingContext2D, v: View) {
  const span = v.w * v.dpp;
  const stepDeg = span > 200 ? 30 : span > 80 ? 15 : span > 30 ? 10 : 5;
  ctx.fillStyle = 'rgba(74,44,22,0.28)';
  const [lonL] = unproject(v, 0, 0);
  const startLon = Math.ceil((v.lon - span / 2) / stepDeg) * stepDeg;
  for (let lon = startLon; lon <= v.lon + span / 2; lon += stepDeg) {
    const x = Math.round(v.w / 2 + (lon - v.lon) / v.dpp);
    for (let y = 0; y < v.h; y += 3) ctx.fillRect(x, y, 1, 1);
  }
  void lonL;
  for (let lat = -60; lat <= 75; lat += stepDeg) {
    const y = Math.round(v.h / 2 - (lat - v.lat) / v.dpp);
    if (y < 0 || y >= v.h) continue;
    ctx.fillStyle = lat === 0 ? 'rgba(122,40,30,0.4)' : 'rgba(74,44,22,0.28)';
    for (let x = 0; x < v.w; x += lat === 0 ? 2 : 3) ctx.fillRect(x, y, 1, 1);
  }
}

function eachStep(pts: [number, number][], fn: (x: number, y: number, k: number) => void, maxSeg = 4000) {
  let k = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    let [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    const xe = Math.round(x1);
    const ye = Math.round(y1);
    const dx = Math.abs(xe - x0);
    const dy = -Math.abs(ye - y0);
    if (dx > maxSeg || -dy > maxSeg) continue;
    const sx = x0 < xe ? 1 : -1;
    const sy = y0 < ye ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      fn(x0, y0, k++);
      if (x0 === xe && y0 === ye) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  }
}

function drawRivers(ctx: CanvasRenderingContext2D, v: View, cls: Uint8Array) {
  const span = v.w * v.dpp;
  ctx.fillStyle = `rgb(${C.river.join(',')})`;
  for (const r of RIVERS) {
    if (span > 250 && r.path.length < 6) continue;
    const pts = r.path.map(([lon, lat]) => project(v, lon, lat));
    eachStep(pts, (x, y) => {
      if (x < 0 || y < 0 || x >= v.w || y >= v.h) return;
      if (cls[y * v.w + x] !== 1) return;
      ctx.fillRect(x, y, 1, 1);
    }, v.w / 2);
  }
}

function drawMountains(ctx: CanvasRenderingContext2D, v: View, cls: Uint8Array) {
  const span = v.w * v.dpp;
  const gap = span > 250 ? 7 : 9;
  const sz = span > 250 ? 2 : 3;
  for (const mt of MOUNTAINS) {
    const pts = mt.map(([lon, lat]) => project(v, lon, lat));
    eachStep(pts, (x, y, k) => {
      if (k % gap !== 0) return;
      if (x < 2 || y < 4 || x >= v.w - 2 || y >= v.h - 1) return;
      if (cls[y * v.w + x] !== 1) return;
      const jy = y + ((k / gap) % 2 ? 1 : 0);
      for (let r = 0; r < sz; r++) {
        // left face lit, right face shaded, ink tip
        ctx.fillStyle = `rgb(${C.peakLight.join(',')})`;
        ctx.fillRect(x - r, jy - sz + 1 + r, r + 1, 1);
        ctx.fillStyle = `rgb(${C.peakDark.join(',')})`;
        ctx.fillRect(x + 1, jy - sz + 1 + r, r, 1);
      }
      ctx.fillStyle = `rgb(${C.ink.join(',')})`;
      ctx.fillRect(x, jy - sz, 1, 1);
    }, v.w / 2);
  }
}

/* ------------------------------- features ------------------------------- */

const POLITY_COLS = ['#a8323a', '#2f4f9e', '#2f7a4a', '#b07a1a', '#7a3f8f', '#1f7a7a', '#b8562a', '#a8507a', '#6a7a1a', '#3f5a8a', '#8a5a2a', '#5a3a7a', '#2a6a5a', '#9a3a5a'];

export function polityColour(f: Feature): string {
  return POLITY_COLS[hash(f.id) % POLITY_COLS.length];
}

export const PATH_STYLE: Record<string, { col: string; label: string }> = {
  'routes-land': { col: '#6a3a12', label: 'land route' },
  'routes-river': { col: '#1f5a7a', label: 'river route' },
  'routes-sea': { col: '#f6ecc8', label: 'sea route' },
  'routes-mixed': { col: '#6a3a12', label: 'route' },
  migrations: { col: '#b0402a', label: 'migration' },
  diffusion: { col: '#7a2f86', label: 'diffusion' },
  exploration: { col: '#c0201c', label: 'voyage' },
  infrastructure: { col: '#2a1a0c', label: 'infrastructure' },
};

const WHAT_LETTER: Record<string, string> = { technology: 'T', religion: 'R', crop: 'C', animal: 'A', disease: 'D', idea: 'I', writing: 'W' };

export interface Hit {
  id: string;
  kind: 'point' | 'path' | 'blob';
  x?: number;
  y?: number;
  r?: number;
  pts?: [number, number][][];
  /** For blobs: a function returning normalised distance (< 1 inside). */
  inside?: (x: number, y: number) => number;
  area?: number;
}

export interface FeatureDrawOpts {
  period: Period;
  layers: Set<LayerId>;
  selected?: string | null;
  highlight?: Set<string> | null;
  reduceMotion?: boolean;
}

const KM_LAT = 110.57;
const kmLon = (lat: number) => 111.32 * Math.max(0.12, Math.cos((lat * Math.PI) / 180));

/** Draws all static feature layers into ctx and returns hit targets and label requests. */
export function renderFeatures(ctx: CanvasRenderingContext2D, v: View, feats: Feature[], o: FeatureDrawOpts): { hits: Hit[]; labels: Label[]; flows: Flow[] } {
  const hits: Hit[] = [];
  const labels: Label[] = [];
  const flows: Flow[] = [];
  const dim = (f: Feature) => !!o.highlight && !o.highlight.has(f.id);
  const img = ctx.getImageData(0, 0, v.w, v.h);
  const d = img.data;
  const base = new Uint8ClampedArray(d); // the base map, to tell land from sea

  const put = (x: number, y: number, c: RGB, a = 1) => {
    if (x < 0 || y < 0 || x >= v.w || y >= v.h) return;
    const k = (y * v.w + x) * 4;
    d[k] = d[k] * (1 - a) + c[0] * a;
    d[k + 1] = d[k + 1] * (1 - a) + c[1] * a;
    d[k + 2] = d[k + 2] * (1 - a) + c[2] * a;
  };
  const isSea = (x: number, y: number) => {
    const k = (y * v.w + x) * 4;
    return base[k + 2] > base[k] + 20; // blue-dominant pixels are water
  };

  /* environment: labels and hit targets only (drawn in the base map) */
  for (const f of feats) {
    if (!isEnv(f)) continue;
    const [x, y] = project(v, f.lon, f.lat);
    const rx = f.radiusKm / kmLon(f.lat) / v.dpp;
    hits.push({ id: f.id, kind: 'point', x, y, r: Math.max(6, rx * 0.5) });
    labels.push({ id: f.id, text: f.name, x, y, prio: 3.5, col: '#1d3f55', light: true, dim: dim(f), contested: isContested(f) });
  }

  /* polities: soft dithered fields, largest first */
  const pols = feats.filter(isPolity).sort((a, b) => b.radiusKm - a.radiusKm);
  for (const f of pols) drawPolity(f);

  function drawPolity(f: Polity) {
    // At small scales, keep every region at least a few pixels across so it can be seen and clicked.
    const minKm = 4.5 * v.dpp * KM_LAT;
    const grow = Math.max(1, minKm / f.radiusKm);
    const lobes = [{ lon: f.lon, lat: f.lat, radiusKm: f.radiusKm * grow }, ...(f.lobes || []).map((l) => ({ ...l, radiusKm: l.radiusKm * grow }))];
    const uN = f.uncertaintyKm / f.radiusKm;
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    for (const l of lobes) {
      const [cx, cy] = project(v, l.lon, l.lat);
      const R = l.radiusKm * (1 + uN);
      const rx = R / kmLon(l.lat) / v.dpp;
      const ry = R / KM_LAT / v.dpp;
      x0 = Math.min(x0, cx - rx);
      x1 = Math.max(x1, cx + rx);
      y0 = Math.min(y0, cy - ry);
      y1 = Math.max(y1, cy + ry);
    }
    const bx0 = Math.max(0, Math.floor(x0));
    const bx1 = Math.min(v.w - 1, Math.ceil(x1));
    const by0 = Math.max(0, Math.floor(y0));
    const by1 = Math.min(v.h - 1, Math.ceil(y1));
    if (bx0 > bx1 || by0 > by1) return;
    const col = hex(polityColour(f));
    const dark = mix(col, C.ink, 0.45);
    const light = mix(col, [240, 228, 196], 0.45);
    const contested = isContested(f);
    const dm = dim(f);
    const sel = o.selected === f.id;
    const tfun = (x: number, y: number) => {
      const [lon, lat] = unproject(v, x + 0.5, y + 0.5);
      let t = Infinity;
      for (const l of lobes) {
        const dx = dLon(lon, l.lon) * kmLon((lat + l.lat) / 2);
        const dy = (lat - l.lat) * KM_LAT;
        const dd = Math.sqrt(dx * dx + dy * dy) / l.radiusKm;
        if (dd < t) t = dd;
      }
      return t * (1 + (n1(lon / 2.3 + hash(f.id) % 50, lat / 2.3) - 0.5) * 0.22);
    };
    for (let y = by0; y <= by1; y++) {
      for (let x = bx0; x <= bx1; x++) {
        const t = tfun(x, y);
        if (t > 1 + uN) continue;
        const sea = isSea(x, y);
        let dens: number;
        if (t < 1) dens = 0.9 - ((t - 0.6) / 0.4) * 0.5;
        else dens = 0.2 * (1 - (t - 1) / uN);
        if (f.kind === 'culture' || f.kind === 'population') dens *= 0.8;
        if (sea && !f.maritime) dens *= 0.3;
        if (dm) dens *= 0.35;
        const b = bayer(x, y);
        // language and religious regions use patterns, not just colour
        if (f.kind === 'language') {
          if (t < 1 ? (x % 3 === 0 && y % 3 === 0) : (x % 4 === 0 && y % 4 === 0 && b < dens * 3)) put(x, y, dark, dm ? 0.35 : 0.9);
          continue;
        }
        if (f.kind === 'religion') {
          if (t < 1 ? y % 3 === 0 && (x + y) % 2 === 0 : y % 4 === 0 && x % 3 === 0 && b < dens * 3) put(x, y, dark, dm ? 0.35 : 0.85);
          continue;
        }
        if (t < 0.6) put(x, y, b < 0.72 ? col : light, 0.82);
        else if (b < dens) put(x, y, t < 1 ? col : light, t < 1 ? 0.78 : 0.55);
        if (contested && t < 1 && (x + y) % 5 === 0) put(x, y, dark, dm ? 0.3 : 0.7);
        if (sel && t >= 0.97 && t < 1.03 && (x + y) % 2 === 0) put(x, y, [255, 248, 220], 1);
      }
    }
    const [cx, cy] = project(v, f.lon, f.lat);
    hits.push({ id: f.id, kind: 'blob', inside: tfun, area: (bx1 - bx0) * (by1 - by0) });
    labels.push({ id: f.id, text: f.name, x: cx, y: cy, prio: 2 + Math.min(4, f.radiusKm / 400), col: polityColour(f), dim: dm, contested, starred: f.naming !== 'period' });
  }

  /* agricultural origins: sheaf markers */
  for (const f of feats) {
    if (!isAgri(f)) continue;
    const [x, y] = project(v, f.lon, f.lat).map(Math.round) as [number, number];
    const isNew = isNewInPeriod(f, o.period);
    const dm = dim(f);
    const c: RGB = dm ? [140, 120, 90] : isNew ? [220, 170, 40] : [180, 150, 80];
    // a little wheat ear: stalk and grains
    for (let k = 0; k < 5; k++) put(x, y - 2 + k, C.ink, 0.9);
    for (const [dx, dy] of [[-1, -2], [1, -2], [-1, 0], [1, 0], [-1, -4], [1, -4], [0, -5]]) put(x + dx, y + dy, c, 1);
    if (isNew && !dm) for (const [dx, dy] of [[-3, -2], [3, -2], [0, 4]]) put(x + dx, y + dy, [255, 236, 160], 0.9);
    if (f.independent === 'debated') put(x + 2, y + 2, [240, 240, 240], 1);
    hits.push({ id: f.id, kind: 'point', x, y: y - 1, r: 6 });
    labels.push({ id: f.id, text: f.name, x: x + 4, y: y - 3, prio: 2.3, col: '#6a4a10', dim: dm, contested: isContested(f), anchor: 'left', starred: false });
  }

  /* paths */
  const paths = feats.filter(isPath);
  const order: Record<string, number> = { infrastructure: 0, routes: 1, migrations: 2, diffusion: 3, exploration: 4 };
  paths.sort((a, b) => order[a.layer] - order[b.layer]);
  for (const f of paths) drawPath(f);

  function drawPath(f: PathFeature) {
    const styleKey = f.layer === 'routes' ? `routes-${f.kind}` : f.layer;
    const st = PATH_STYLE[styleKey] || PATH_STYLE['routes-land'];
    let col = hex(st.col);
    const dm = dim(f);
    if (dm) col = mix(col, [150, 140, 120], 0.6);
    const sel = o.selected === f.id;
    const low = f.confidence === 'low';
    const lines = [f.path, ...(f.branches || [])];
    const allPx: [number, number][][] = [];
    for (const off of [-360, 0, 360, 720]) {
      for (const line of lines) {
        const pts = line.map(([lon, lat]) => projRaw(v, lon + off - (Math.abs(v.lon) > 0 ? 0 : 0), lat));
        // quick reject when entirely off-screen
        if (pts.every(([x]) => x < -20) || pts.every(([x]) => x > v.w + 20)) continue;
        allPx.push(pts);
      }
    }
    for (const pts of allPx) {
      eachStep(pts, (x, y, k) => {
        if (sel && k % 2 === 0) {
          put(x, y - 1, [255, 250, 230], 1);
          put(x, y + 1, [255, 250, 230], 1);
        }
        switch (f.layer) {
          case 'routes':
            if (f.kind === 'sea') {
              if (k % 3 === 0) put(x, y, col, low ? 0.6 : 1);
            } else {
              if (k % 5 < (low ? 2 : 3)) {
                put(x, y + 1, [240, 225, 190], 0.6);
                put(x, y, col, 1);
              }
            }
            break;
          case 'migrations':
            if (k % 4 !== 3) {
              put(x, y, col, low ? 0.5 : 0.85);
              put(x, y + 1, col, low ? 0.25 : 0.45);
            }
            break;
          case 'diffusion':
            if (k % 3 !== 2) put(x, y, col, low ? 0.55 : 0.95);
            break;
          case 'exploration':
            if (k % 6 < (low ? 2 : 4)) put(x, y, col, 1);
            break;
          case 'infrastructure': {
            if (f.what === 'canal') {
              put(x, y, [40, 90, 140], 1);
              put(x, y - 1, [200, 220, 230], 0.8);
            } else if (f.what === 'wall') {
              put(x, y, col, 1);
              if (k % 3 === 0) put(x, y - 1, col, 1);
            } else if (f.what === 'cable') {
              if (k % 2 === 0) put(x, y, [30, 30, 30], 0.9);
            } else {
              put(x, y, col, 1);
              if (k % 4 === 0) {
                put(x, y - 1, col, 0.9);
                put(x, y + 1, col, 0.9);
              }
            }
            break;
          }
        }
      });
      // arrowheads on movements
      if ((f.layer === 'migrations' || f.layer === 'diffusion' || f.layer === 'exploration') && pts.length > 1) {
        const [ax, ay] = pts[pts.length - 1];
        const [bx, by] = pts[pts.length - 2];
        const ang = Math.atan2(ay - by, ax - bx);
        for (let s = 1; s <= 4; s++) {
          for (const side of [-1, 1]) {
            const a2 = ang + Math.PI - side * 0.6;
            put(Math.round(ax + Math.cos(a2) * s), Math.round(ay + Math.sin(a2) * s), col, 1);
          }
        }
      }
    }
    if (allPx.length) {
      const main = allPx.find((p) => p.some(([x, y]) => x >= 0 && x < v.w && y >= 0 && y < v.h)) || allPx[0];
      const mid = main[Math.floor(main.length / 2)];
      hits.push({ id: f.id, kind: 'path', pts: allPx });
      if (f.layer === 'diffusion' && f.what && WHAT_LETTER[f.what]) {
        const [sx, sy] = main[0];
        badges.push({ x: sx, y: sy, letter: WHAT_LETTER[f.what], col: st.col, dim: dm });
      }
      if (low && !dm) qmarks.push({ x: mid[0], y: mid[1] });
      labels.push({ id: f.id, text: f.name, x: mid[0], y: mid[1] - 5, prio: 1.2, col: st.col === '#f6ecc8' ? '#1d3f55' : st.col, dim: dm, contested: isContested(f), small: true });
      if (!dm) flows.push({ id: f.id, pts: main, col: f.layer === 'routes' && f.kind === 'sea' ? '#fff8e0' : '#ffe8a0' });
    }
  }

  /* cities */
  for (const f of feats) {
    if (!isCity(f)) continue;
    const [x, y] = project(v, f.lon, f.lat).map(Math.round) as [number, number];
    const e = estimateFor(f, o.period);
    const pop = e ? Math.sqrt(e.low * e.high) : 0;
    const s = pop ? Math.max(2, Math.min(5, Math.round(Math.log10(pop) - 2.6))) : 2;
    const dm = dim(f);
    const fill: RGB = dm ? [170, 160, 140] : [255, 244, 210];
    const half = Math.floor(s / 2);
    for (let yy = -half - 1; yy <= s - half; yy++)
      for (let xx = -half - 1; xx <= s - half; xx++) {
        const edge = yy === -half - 1 || yy === s - half || xx === -half - 1 || xx === s - half;
        if (edge) put(x + xx, y + yy, C.ink, 1);
        else if (pop) put(x + xx, y + yy, fill, 1);
      }
    if (e && e.high / e.low >= 2.5 && !dm) {
      const r = s + 2;
      for (let a = 0; a < 16; a += 2) {
        const ang = (a / 16) * Math.PI * 2;
        put(Math.round(x + Math.cos(ang) * r), Math.round(y + Math.sin(ang) * r), [255, 244, 210], 0.9);
      }
    }
    if (o.selected === f.id) for (let a = 0; a < 24; a++) put(Math.round(x + Math.cos((a / 24) * 6.283) * (s + 4)), Math.round(y + Math.sin((a / 24) * 6.283) * (s + 4)), [255, 255, 255], 1);
    hits.push({ id: f.id, kind: 'point', x, y, r: Math.max(5, s + 3) });
    labels.push({ id: f.id, text: displayName(f, o.period), x: x + s + 2, y: y - 5, prio: pop ? 2 + Math.log10(pop) - 4 : 2.2, col: '#2a1a0c', dim: dm, contested: isContested(f), anchor: 'left', starred: f.naming !== 'period' && !f.names });
  }

  ctx.putImageData(img, 0, 0);
  for (const b of badges) drawBadge(ctx, b);
  for (const qm of qmarks) drawText(ctx, '?', Math.round(qm.x) + 2, Math.round(qm.y) - 4, '#fff8e0', { shadow: '#2a1a0c' });
  badges.length = 0;
  qmarks.length = 0;
  return { hits, labels, flows };
}

const badges: { x: number; y: number; letter: string; col: string; dim: boolean }[] = [];
const qmarks: { x: number; y: number }[] = [];

function drawBadge(ctx: CanvasRenderingContext2D, b: { x: number; y: number; letter: string; col: string; dim: boolean }) {
  const w = measure(b.letter) + 3;
  const x = Math.round(b.x) - Math.floor(w / 2);
  const y = Math.round(b.y) - 5;
  ctx.fillStyle = '#2a1a0c';
  ctx.fillRect(x - 1, y + 1, w + 2, 10);
  ctx.fillStyle = b.dim ? '#8a8070' : b.col;
  ctx.fillRect(x, y + 2, w, 8);
  drawText(ctx, b.letter, x + 2, y, '#fff8e8');
}

export interface Label {
  id: string;
  text: string;
  x: number;
  y: number;
  prio: number;
  col: string;
  dim?: boolean;
  contested?: boolean;
  starred?: boolean;
  light?: boolean;
  small?: boolean;
  anchor?: 'left' | 'center';
}

export interface Flow {
  id: string;
  pts: [number, number][];
  col: string;
}

/** Places labels greedily by priority, skipping collisions. */
export function drawLabels(ctx: CanvasRenderingContext2D, v: View, labels: Label[], opts: { selected?: string | null; hover?: string | null; showPaths: boolean }) {
  const placed: [number, number, number, number][] = [];
  const span = v.w * v.dpp;
  const minPrio = (span > 250 ? 3.2 : span > 110 ? 2.4 : 0) + (v.w < 360 ? 0.7 : 0);
  const sorted = [...labels].sort((a, b) => {
    const pa = (a.id === opts.selected ? 100 : 0) + (a.id === opts.hover ? 50 : 0) + (a.dim ? -50 : 0) + a.prio;
    const pb = (b.id === opts.selected ? 100 : 0) + (b.id === opts.hover ? 50 : 0) + (b.dim ? -50 : 0) + b.prio;
    return pb - pa;
  });
  for (const l of sorted) {
    if (l.dim && l.id !== opts.selected && l.id !== opts.hover) continue;
    if (l.small && !opts.showPaths && l.id !== opts.selected && l.id !== opts.hover) continue;
    if (l.prio < minPrio && l.id !== opts.selected && l.id !== opts.hover) continue;
    const text = l.text.length > 34 ? l.text.slice(0, 32) + '…' : l.text;
    const label = text + (l.starred ? '*' : '');
    const w = measure(label) + 4;
    const hgt = 11;
    const x = Math.max(2, Math.min(v.w - w - 2, Math.round(l.anchor === 'left' ? l.x : l.x - w / 2)));
    const y = Math.round(l.y - (l.anchor === 'left' ? 0 : 5));
    if (l.x < 0 || l.x > v.w || y < 2 || y + hgt > v.h - 2) continue;
    if (placed.some(([a, b, c, d]) => x < c && x + w > a && y < d && y + hgt > b)) continue;
    placed.push([x, y, x + w, y + hgt]);
    const emph = l.id === opts.selected || l.id === opts.hover;
    if (emph) {
      ctx.fillStyle = 'rgba(255,248,224,0.92)';
      ctx.fillRect(x - 1, y + 1, w, hgt - 1);
    }
    const fg = emph ? '#2a1a0c' : l.light ? '#f4f0e0' : '#fff6dc';
    const sh = emph ? '#f4e8c8' : '#2a1a0c';
    drawText(ctx, label, x + 2, y, fg, { shadow: sh });
    if (l.contested) {
      ctx.fillStyle = emph ? '#2a1a0c' : '#fff6dc';
      for (let i = 0; i < w - 4; i += 3) ctx.fillRect(x + 2 + i, y + hgt - 1, 1, 1);
    }
  }
}

export function drawFlows(ctx: CanvasRenderingContext2D, flows: Flow[], t: number) {
  for (const f of flows) {
    let total = 0;
    const segs: number[] = [];
    for (let i = 0; i + 1 < f.pts.length; i++) {
      const L = Math.hypot(f.pts[i + 1][0] - f.pts[i][0], f.pts[i + 1][1] - f.pts[i][1]);
      segs.push(L);
      total += L;
    }
    if (total < 20 || total > 6000) continue;
    const n = Math.max(1, Math.floor(total / 90));
    ctx.fillStyle = f.col;
    for (let k = 0; k < n; k++) {
      let s = ((t * 22 + (k * total) / n + (hash(f.id) % 97)) % total + total) % total;
      for (let i = 0; i < segs.length; i++) {
        if (s <= segs[i]) {
          const u = segs[i] ? s / segs[i] : 0;
          const x = f.pts[i][0] + (f.pts[i + 1][0] - f.pts[i][0]) * u;
          const y = f.pts[i][1] + (f.pts[i + 1][1] - f.pts[i][1]) * u;
          ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
          break;
        }
        s -= segs[i];
      }
    }
  }
}

/** Finds the feature under an internal-resolution point. */
export function hitTest(hits: Hit[], x: number, y: number): string | null {
  let best: string | null = null;
  let bd = Infinity;
  for (const h of hits) {
    if (h.kind !== 'point') continue;
    const d = Math.hypot(h.x! - x, h.y! - y);
    if (d <= h.r! && d < bd) {
      bd = d;
      best = h.id;
    }
  }
  if (best) return best;
  bd = 4.5;
  for (const h of hits) {
    if (h.kind !== 'path') continue;
    for (const pts of h.pts!) {
      for (let i = 0; i + 1 < pts.length; i++) {
        const d = segDist(x, y, pts[i], pts[i + 1]);
        if (d < bd) {
          bd = d;
          best = h.id;
        }
      }
    }
  }
  if (best) return best;
  let area = Infinity;
  for (const h of hits) {
    if (h.kind !== 'blob') continue;
    if (h.inside!(x, y) < 1 && h.area! < area) {
      area = h.area!;
      best = h.id;
    }
  }
  return best;
}

function segDist(px: number, py: number, a: [number, number], b: [number, number]) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / L)) : 0;
  return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
}

/** Where to centre the view on a feature. */
export function featureCentre(f: Feature): [number, number] {
  if (isPath(f)) {
    const p = f.path[Math.floor(f.path.length / 2)];
    return [wrapLon(p[0]), p[1]];
  }
  return [(f as Polity).lon, (f as Polity).lat];
}
