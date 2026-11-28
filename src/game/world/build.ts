import { PixBuf } from '../engine/pixbuf';
import { RGB, hex, mix, shade, bayer } from '../engine/color';
import { rng, noise1D, fbm, noise2D } from '../engine/rng';
import { paintLandmark, LPal } from './landmarks';
import { SceneDef, RangeDef, W, H, CloudDef } from './scenes';

export interface BuiltLayer {
  canvas: HTMLCanvasElement;
  p: number;
  y: number;
}

export interface BuiltScene {
  def: SceneDef;
  worldW: number;
  sky: HTMLCanvasElement;
  sun?: HTMLCanvasElement;
  clouds: { canvas: HTMLCanvasElement; def: CloudDef }[];
  ranges: BuiltLayer[];
  /** silhouette tops per range in layer px, used to seat runtime props */
  tops: number[][];
  ground: BuiltLayer;
  fg: BuiltLayer[];
  waterTint?: HTMLCanvasElement;
  rays?: HTMLCanvasElement;
  vignette: HTMLCanvasElement;
  stars: { x: number; y: number; b: number; ph: number; big: boolean }[];
}

const layerW = (worldW: number, p: number) => Math.ceil(W + (worldW - W) * p) + 24;

/** Expand a list of band colours with in-between mixes for a finer HDMA ramp. */
function expand(cols: RGB[]): RGB[] {
  const out: RGB[] = [];
  for (let i = 0; i < cols.length - 1; i++) {
    out.push(cols[i]);
    out.push(mix(cols[i], cols[i + 1], 0.5));
  }
  out.push(cols[cols.length - 1]);
  return out;
}

function buildSky(def: SceneDef): { canvas: HTMLCanvasElement; stars: BuiltScene['stars'] } {
  const b = new PixBuf(W, H);
  const cols = expand(def.sky.map(hex));
  const end = def.interior ? H : def.skyEnd;
  b.bands(0, 0, W, end, cols, 0.4);
  if (!def.interior && end < H) b.rect(0, end, W, H - end, cols[cols.length - 1]);
  const R = rng(def.seed * 7 + 1);
  if (def.milkyWay) {
    const n2 = noise2D(def.seed);
    for (let y = 0; y < end - 10; y++)
      for (let x = 0; x < W; x++) {
        // diagonal band
        const d = Math.abs((x - W * 0.15) * 0.42 - (y - 4) * 1.0) / 26;
        if (d > 1) continue;
        const n = n2(x / 9, y / 9) * 0.7 + n2(x / 3, y / 3) * 0.3;
        const v = (1 - d) * n;
        if (v > 0.42) b.px(x, y, mix(cols[Math.min(cols.length - 1, Math.floor((y / end) * cols.length) + 2)], hex('#8a8ac8'), Math.min(1, (v - 0.42) * 2.2)));
        if (v > 0.55 && bayer(x, y) < (v - 0.55) * 2) b.px(x, y, hex('#c8c8f0'));
      }
  }
  if (def.interior) {
    // stone courses on the archive wall
    const mortar = shade(cols[2], -1);
    for (let y = 6; y < H; y += 10) {
      b.hline(0, W, y, mortar);
      for (let x = ((y / 10) | 0) % 2 ? 0 : 12; x < W; x += 24) b.vline(x, y, y + 9, mortar);
    }
  }
  const stars: BuiltScene['stars'] = [];
  for (let i = 0; i < (def.stars || 0); i++) {
    const y = Math.pow(R.next(), 1.6) * (end * 0.8);
    stars.push({ x: R.next() * W, y, b: R.range(0.3, 1), ph: R.range(0, Math.PI * 2), big: R.chance(0.06) });
  }
  return { canvas: b.toCanvas(), stars };
}

function buildSun(def: SceneDef): HTMLCanvasElement | undefined {
  const s = def.sun;
  if (!s) return undefined;
  const pad = s.r * 3;
  const size = pad * 2;
  const b = new PixBuf(size, size);
  const c = hex(s.color);
  const g = hex(s.glow);
  const cx = pad;
  const cy = pad;
  if (s.kind === 'sun') {
    b.glow(cx, cy, s.r * 1.9, s.r * 1.1, mix(g, hex(def.sky[def.sky.length - 2]), 0.5));
    b.glow(cx, cy, s.r * 1.3, s.r * 0.5, g);
    b.disc(cx, cy, s.r, c);
    b.disc(cx - s.r * 0.25, cy - s.r * 0.25, s.r * 0.55, shade(c, 1));
    if (s.bands) {
      const bc = hex(s.bands);
      for (let i = 0; i < 4; i++) {
        const y = Math.round(cy + s.r * 0.25 + i * (2 + i));
        for (let x = 0; x < size; x++) if (b.get(x, y)[3] && Math.hypot(x - cx, y - cy) <= s.r) b.px(x, y, bc);
      }
    }
  } else {
    b.glow(cx, cy, s.r * 1.4, s.r * 1.4, mix(g, hex(def.sky[0]), 0.4));
    b.disc(cx, cy, s.r, c);
    const R = rng(5);
    for (let i = 0; i < 5; i++) b.disc(cx + R.range(-s.r * 0.5, s.r * 0.5), cy + R.range(-s.r * 0.5, s.r * 0.5), R.range(1, 2.4), shade(c, -1));
    if (s.kind === 'crescent') {
      const sky = hex(def.sky[1]);
      for (let y = 0; y < size; y++)
        for (let x = 0; x < size; x++) {
          const d = Math.hypot(x + 0.5 - (cx - s.r * 0.55), y + 0.5 - (cy - s.r * 0.2));
          if (d < s.r * 0.95) {
            const inner = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= s.r;
            if (inner) b.px(x, y, sky);
            else if (b.get(x, y)[3]) b.clear(x, y);
          }
        }
    }
  }
  return b.toCanvas();
}

function buildClouds(def: SceneDef): BuiltScene['clouds'] {
  return (def.clouds || []).map((cd, li) => {
    const wide = W * 2;
    const b = new PixBuf(wide, 70);
    const R = rng(def.seed * 31 + li);
    const [shadow, mid, light] = cd.colors.map(hex);
    for (let i = 0; i < cd.count; i++) {
      const cw = R.range(cd.size[0], cd.size[1]);
      const ch = cw * (1 - (cd.flat ?? 0.6)) * 0.9 + 4;
      const cx = (i + R.range(0.1, 0.9)) * (wide / cd.count);
      const cy = 35;
      // union of puffs
      const puffs: [number, number, number][] = [];
      const np = Math.round(cw / 7) + 2;
      for (let p = 0; p < np; p++) {
        const t = p / (np - 1);
        const px = cx - cw / 2 + t * cw;
        const hump = Math.sin(t * Math.PI);
        const r = (ch * 0.35 + hump * ch * 0.55) * R.range(0.7, 1.1);
        puffs.push([px, cy + ch * 0.25 - r * 0.6, r]);
      }
      const inside = (x: number, y: number) => {
        if (y > cy + ch * 0.35) return false;
        for (const [px, py, r] of puffs) if ((x - px) ** 2 + ((y - py) * 1.25) ** 2 <= r * r) return true;
        return false;
      };
      for (let y = Math.floor(cy - ch * 1.6); y < cy + ch * 0.4; y++)
        for (let x = Math.floor(cx - cw / 2 - ch); x < cx + cw / 2 + ch; x++) {
          if (!inside(x, y)) continue;
          // light from sun direction: lit if the pixel above-toward-light is outside
          const lx = x + def.light * -2;
          const up = !inside(lx, y - 2);
          const up2 = !inside(lx, y - 4);
          const low = !inside(x, y + 2);
          let c = mid;
          if (low) c = shadow;
          else if (up) c = light;
          else if (up2 && bayer(x, y) < 0.5) c = light;
          else if (!inside(x, y + 4) && bayer(x, y) < 0.5) c = shadow;
          b.px(((x % wide) + wide) % wide, y, c);
        }
    }
    return { canvas: b.toCanvas(), def: cd };
  });
}

function silhouette(rd: RangeDef, w: number, seed: number): number[] {
  const n = noise1D(seed * 13 + 7);
  const f = rd.freq ?? 0.015;
  const amp = rd.base - rd.top;
  const R = rng(seed);
  const ys: number[] = new Array(w);
  switch (rd.kind) {
    case 'mountains':
      for (let x = 0; x < w; x++) {
        const v = fbm(n, x * f, 5, 2.1, 0.5);
        const ridge = 1 - Math.abs(2 * v - 1);
        ys[x] = rd.base - amp * (0.25 + 0.75 * ridge * ridge);
      }
      break;
    case 'volcanoes': {
      const peaks = [{ c: w * 0.28, h: 1, s: 0.22 }, { c: w * 0.62, h: 0.82, s: 0.26 }];
      for (let x = 0; x < w; x++) {
        let best = 0.05;
        for (const p of peaks) {
          const d = Math.abs(x - p.c) / (w * p.s);
          const h = p.h * Math.max(0, 1 - Math.pow(d, 0.9)) * (0.95 + 0.05 * n(x * 0.2));
          best = Math.max(best, h);
        }
        ys[x] = rd.base - amp * Math.min(1, best);
        // flattened crater top
        ys[x] = Math.max(ys[x], rd.top + 2);
      }
      break;
    }
    case 'karst': {
      // Guilin-style towers: steep sides, rounded crowns, uneven spacing
      const spires: { c: number; h: number; w: number }[] = [];
      let x0 = -20;
      while (x0 < w + 30) {
        x0 += R.range(20, 52) * (0.025 / f);
        spires.push({ c: x0, h: R.range(0.3, 1), w: R.range(7, 15) * (0.025 / f) });
      }
      for (let x = 0; x < w; x++) {
        let best = 0;
        for (const s of spires) {
          const d = Math.abs(x - s.c) / s.w;
          if (d >= 1) continue;
          const v = s.h * Math.pow(1 - Math.pow(d, 2.4), 0.55) * (0.97 + 0.03 * n(x * 0.9));
          best = Math.max(best, v);
        }
        best = Math.max(best, 0.1 + 0.08 * n(x * 0.04));
        ys[x] = rd.base - amp * best;
      }
      break;
    }
    case 'hills':
      for (let x = 0; x < w; x++) {
        const v = Math.max(0, Math.min(1, (fbm(n, x * f, 3, 2, 0.45) - 0.5) * 1.9 + 0.5));
        ys[x] = rd.base - amp * v;
      }
      break;
    case 'dunes':
      for (let x = 0; x < w; x++) {
        const s1 = Math.sin(x * f * 2.2 + 1.3);
        const s2 = Math.sin(x * f * 5.1 + 0.4);
        const crest = Math.pow((s1 * 0.7 + s2 * 0.3 + 1) / 2, 1.6);
        ys[x] = rd.base - amp * (0.15 + 0.85 * crest);
      }
      break;
    case 'cliffs':
      for (let x = 0; x < w; x++) {
        const v = fbm(n, x * f, 3, 2, 0.5);
        const step = Math.round(v * 3) / 3;
        const mixd = step * 0.45 + v * 0.55;
        ys[x] = rd.base - amp * (0.2 + 0.8 * mixd);
      }
      break;
    case 'flat':
      for (let x = 0; x < w; x++) ys[x] = rd.top + (rd.base - rd.top) * 0.5 * n(x * 0.05);
      break;
    case 'city': {
      let x = 0;
      while (x < w) {
        const bw = R.int(6, 18);
        const bh = R.range(0.2, 1);
        const broken = R.chance(0.3);
        for (let i = 0; i < bw && x + i < w; i++) {
          let h = bh;
          if (broken) h -= Math.abs(Math.sin(i * 1.7)) * 0.2;
          ys[x + i] = rd.base - amp * h;
        }
        x += bw;
      }
      break;
    }
  }
  if (rd.span) {
    const [a, z] = rd.span;
    for (let x = 0; x < w; x++) {
      const t = x < a ? (a - x) / 24 : x > z ? (x - z) / 24 : 0;
      if (t > 0) ys[x] = ys[x] + (rd.base - ys[x] + 2) * Math.min(1, t * t);
    }
  }
  return ys;
}

function buildRange(def: SceneDef, rd: RangeDef, worldW: number, idx: number): { layer: BuiltLayer; tops: number[] } {
  const w = layerW(worldW, rd.p);
  const bottom = rd.bottom ?? H;
  const b = new PixBuf(w, H);
  const seed = (rd.seed ?? idx) + def.seed * 101;
  const ysF = silhouette(rd, w, seed);
  const ys = ysF.map((y) => Math.round(y));
  const base = hex(rd.color);
  const sun = hex(def.sunColor);
  const haze = hex(def.haze);
  const lit = rd.lit ? hex(rd.lit) : mix(base, sun, 0.38);
  const dark = shade(base, -1, 8);
  const fog = rd.fog ?? 0;
  const snow = rd.snow ? hex(rd.snow) : undefined;
  const snowY = snow ? rd.base - (rd.base - rd.top) * (rd.snowLine ?? 0.8) : -1;
  const n2 = noise2D(seed);
  const fogLevels = [0, 0.33, 0.66, 1].map((t) => mix(base, haze, t * fog));
  for (let x = 0; x < w; x++) {
    const top = ys[x];
    if (top >= bottom) continue;
    const slope = (ysF[Math.min(w - 1, x + 3)] - ysF[Math.max(0, x - 3)]) / 6;
    const facing = slope * def.light; // >0 → faces light
    const litDepth = facing > 0.06 ? Math.min(16, facing * 12) : 0;
    const snowFacing = ((ysF[Math.min(w - 1, x + 7)] - ysF[Math.max(0, x - 7)]) / 14) * def.light;
    for (let y = top; y < bottom; y++) {
      const depth = y - top;
      const t = (y - top) / Math.max(1, bottom - top);
      // fog: quantised levels with dithered seams
      const f = t * 3;
      const fi = Math.min(2, Math.floor(f));
      const ff = f - fi;
      let c = bayer(x, y) < Math.max(0, (ff - 0.6) / 0.4) ? fogLevels[fi + 1] : fogLevels[fi];
      if (depth < litDepth && facing > 0) c = depth < 1 ? mix(lit, sun, 0.25) : mix(lit, c, Math.min(0.7, t * fog * 2));
      else if (depth === 0) c = mix(lit, c, 0.5);
      else if (facing < -0.4 && depth < 6 && rd.kind !== 'flat') c = mix(dark, c, t * fog * 2);
      if (snow && y < snowY + (n2(x / 14, 3.7) - 0.5) * 8 && depth < 20) c = snowFacing > -0.05 ? snow : mix(snow, dark, 0.4);
      if (rd.texture && bayer(x, y) < rd.texture && n2(x / 3, y / 3) > 0.6) c = shade(c, -1);
      b.px(x, y, c);
    }
  }
  const pal: LPal = {
    base: mix(base, haze, fog * 0.15),
    lit: mix(lit, sun, 0.15),
    dark: shade(base, -1, 8),
    accent: rd.accent ? hex(rd.accent) : mix(sun, hex('#ffffff'), 0.3),
    light: def.light,
  };
  const R = rng(seed + 99);
  if (rd.scatter) {
    const sc = rd.scatter;
    for (let x = R.range(0, sc.every); x < w; x += sc.every + R.range(-(sc.jitter ?? 0), sc.jitter ?? 0)) {
      const xi = Math.max(0, Math.min(w - 1, Math.round(x)));
      const s = R.range(sc.s[0], sc.s[1]);
      const tpal: LPal = { ...pal, base: shade(pal.base, -1, 8), dark: shade(pal.base, -2, 10) };
      paintLandmark(b, sc.kind, xi, ys[xi] + (sc.sink ?? 1), s, tpal, R.int(0, 1e6));
    }
  }
  for (const lm of rd.landmarks || []) {
    const xi = Math.max(0, Math.min(w - 1, Math.round(lm.x)));
    const gy = lm.y ?? ys[xi] + (lm.sink ?? 1);
    paintLandmark(b, lm.kind, xi, gy, lm.s, pal, lm.seed ?? R.int(0, 1e6));
  }
  return { layer: { canvas: b.toCanvas(), p: rd.p, y: 0 }, tops: ys };
}

function buildGround(def: SceneDef, worldW: number): BuiltLayer {
  const g = def.ground;
  const w = worldW + 24;
  const top = g.y - 6;
  const h = H - top;
  const b = new PixBuf(w, h);
  const cols = g.colors.map(hex);
  const acc = g.accent ? hex(g.accent) : shade(cols[0], 1);
  const n2 = noise2D(def.seed + 5);
  const R = rng(def.seed + 17);
  const y0 = 6; // ground line within the buffer
  const bands = expand(cols);
  // body bands
  for (let y = y0; y < h; y++) {
    const t = (y - y0) / (h - y0);
    const f = Math.pow(t, 0.8) * (bands.length - 1);
    const i = Math.min(bands.length - 2, Math.floor(f));
    const fr = f - i;
    for (let x = 0; x < w; x++) {
      let c = bayer(x, y) < Math.max(0, (fr - 0.55) / 0.45) ? bands[i + 1] : bands[i];
      const nv = n2(x / 6, y / 3);
      if (g.kind === 'sand' && Math.abs(Math.sin(x * 0.12 + y * 0.9 + nv * 3)) < 0.08) c = shade(c, 1);
      if (g.kind === 'rock' && nv > 0.72) c = shade(c, -1);
      if (g.kind === 'rock' && nv < 0.2 && bayer(x, y) < 0.3) c = shade(c, 1);
      if (g.kind === 'earth' && nv > 0.75 && bayer(x, y) < 0.4) c = shade(c, -1);
      if (g.kind === 'grass' && nv > 0.7 && bayer(x, y) < 0.5) c = shade(c, 1);
      if (g.kind === 'snow' && R.chance(0.004)) c = acc;
      b.px(x, y, c);
    }
  }
  // patterned surfaces
  if (g.kind === 'cobble' || g.kind === 'paving') {
    const rowH = g.kind === 'cobble' ? 4 : 6;
    for (let y = y0 + 1; y < h; y += rowH) {
      const off = ((y / rowH) | 0) % 2 ? 0 : g.kind === 'cobble' ? 3 : 7;
      const cw = g.kind === 'cobble' ? 6 : 14;
      for (let x = off; x < w; x += cw) {
        const lt = shade(cols[Math.min(3, Math.floor(((y - y0) / (h - y0)) * 3))], 1);
        b.hline(x + 1, x + cw - 2, y, lt);
        b.vline(x, y, y + rowH - 1, cols[3]);
        b.hline(x, x + cw - 1, y + rowH - 1, cols[3]);
        if (g.kind === 'cobble' && R.chance(0.15)) b.px(x + 2, y + 1, acc); // wet glints
      }
    }
  } else if (g.kind === 'wood') {
    for (let y = y0 + 1; y < h; y += 5) {
      b.hline(0, w, y + 4, cols[3]);
      for (let x = R.int(0, 30); x < w; x += R.int(24, 40)) b.vline(x, y, y + 4, cols[3]);
      for (let x = 0; x < w; x += 7) if (R.chance(0.2)) b.px(x, y + 2, shade(cols[1], -1));
    }
  } else if (g.kind === 'tile') {
    for (let y = y0 + 1; y < h; y += 8)
      for (let x = ((y / 8) | 0) % 2 ? 0 : 8; x < w; x += 16) {
        b.hline(x, x + 15, y, shade(cols[0], 1));
        b.vline(x, y, y + 7, cols[3]);
        b.px(x + 8, y + 4, mix(acc, cols[1], 0.6));
      }
  }
  // top edge
  for (let x = 0; x < w; x++) {
    b.px(x, y0, shade(cols[0], 1));
    if (g.kind === 'grass' || g.kind === 'earth') {
      if (R.chance(g.kind === 'grass' ? 0.55 : 0.18)) {
        const hh = R.int(1, g.kind === 'grass' ? 5 : 3);
        for (let k = 1; k <= hh; k++) b.px(x + (k > 2 ? R.pick([-1, 0, 1]) : 0), y0 - k, k === hh ? shade(cols[0], 1) : cols[0]);
      }
      if (R.chance(0.012)) {
        b.px(x, y0 - 3, acc);
        b.px(x, y0 - 2, cols[1]);
      }
    } else if (g.kind === 'snow') {
      if (R.chance(0.2)) b.px(x, y0 - 1, cols[0]);
    } else if (g.kind === 'rock' || g.kind === 'sand') {
      if (R.chance(0.05)) b.rect(x, y0 - 1, R.int(1, 3), 1, cols[0]);
    }
  }
  return { canvas: b.toCanvas(), p: 1, y: top };
}

function buildFg(def: SceneDef, worldW: number): BuiltLayer[] {
  return (def.fg || []).map((fd, i) => {
    const w = layerW(worldW, fd.p) + 80;
    const b = new PixBuf(w, H + 40);
    const R = rng(def.seed * 3 + i);
    const c = hex(fd.color);
    const pal: LPal = { base: c, lit: shade(c, 1, 6), dark: shade(c, -1, 6), accent: shade(c, 2, 6), light: def.light };
    for (let x = R.range(20, fd.every); x < w; x += fd.every * R.range(0.7, 1.3)) {
      paintLandmark(b, fd.kind, Math.round(x), fd.y ?? H, R.range(fd.s[0], fd.s[1]), pal, R.int(0, 1e6));
    }
    return { canvas: b.toCanvas(), p: fd.p, y: 0 };
  });
}

function buildWaterTint(def: SceneDef): HTMLCanvasElement | undefined {
  const wd = def.water;
  if (!wd) return undefined;
  const h = def.ground.y - wd.top;
  const b = new PixBuf(W, h);
  const c = hex(wd.color);
  const deep = hex(wd.deep);
  for (let y = 0; y < h; y++) {
    const t = y / h;
    const col = mix(c, deep, t);
    const a = Math.round(255 * Math.min(0.92, wd.alpha + t * 0.35));
    for (let x = 0; x < W; x++) b.px(x, y, col, a);
  }
  // a crisp horizon line
  for (let x = 0; x < W; x++) b.px(x, 0, mix(c, hex(def.haze), 0.5), 200);
  return b.toCanvas();
}

function buildRays(def: SceneDef): HTMLCanvasElement | undefined {
  const r = def.rays;
  if (!r) return undefined;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d')!;
  const R = rng(def.seed + 77);
  const base = Math.atan2(H - r.y, W / 2 - r.x);
  for (let i = 0; i < r.count; i++) {
    const a = base + (i / (r.count - 1) - 0.5) * r.spread + R.range(-0.05, 0.05);
    const wdt = R.range(0.025, 0.07);
    const len = 420;
    ctx.beginPath();
    ctx.moveTo(r.x, r.y);
    ctx.lineTo(r.x + Math.cos(a - wdt) * len, r.y + Math.sin(a - wdt) * len);
    ctx.lineTo(r.x + Math.cos(a + wdt) * len, r.y + Math.sin(a + wdt) * len);
    ctx.closePath();
    const grd = ctx.createRadialGradient(r.x, r.y, 4, r.x, r.y, len * 0.6);
    grd.addColorStop(0, r.color);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd;
    ctx.globalAlpha = R.range(0.5, 1);
    ctx.fill();
  }
  return cv;
}

function buildVignette(): HTMLCanvasElement {
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d')!;
  const g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.45, W / 2, H * 0.45, W * 0.72);
  g.addColorStop(0, 'rgba(10,6,20,0)');
  g.addColorStop(1, 'rgba(10,6,20,0.42)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  return cv;
}

const cache = new Map<string, BuiltScene>();

export function buildScene(def: SceneDef, worldW: number): BuiltScene {
  const key = def.id + ':' + worldW;
  const hit = cache.get(key);
  if (hit) return hit;
  const sky = buildSky(def);
  const ranges: BuiltLayer[] = [];
  const tops: number[][] = [];
  def.ranges.forEach((rd, i) => {
    const r = buildRange(def, rd, worldW, i);
    ranges.push(r.layer);
    tops.push(r.tops);
  });
  const built: BuiltScene = {
    def,
    worldW,
    sky: sky.canvas,
    stars: sky.stars,
    sun: buildSun(def),
    clouds: buildClouds(def),
    ranges,
    tops,
    ground: buildGround(def, worldW),
    fg: buildFg(def, worldW),
    waterTint: buildWaterTint(def),
    rays: buildRays(def),
    vignette: buildVignette(),
  };
  cache.set(key, built);
  return built;
}
