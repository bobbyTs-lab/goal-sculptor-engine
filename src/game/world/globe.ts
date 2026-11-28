import { RGB, hex, mix, bayer, shade } from '../engine/color';
import { noise2D } from '../engine/rng';

/**
 * A rotating pixel-art Earth. Continents are coarse lon/lat polygons
 * rasterised into a 1°×1° land mask once, then sampled through an
 * orthographic projection every frame.
 */

type Poly = [number, number][];

const LAND: Poly[] = [
  // North America
  [[-168, 66], [-162, 70], [-156, 71], [-140, 70], [-128, 70], [-115, 68], [-100, 68], [-95, 72], [-85, 70], [-82, 66], [-90, 63], [-94, 59], [-90, 57], [-82, 55], [-79, 52], [-77, 58], [-73, 62], [-65, 60], [-61, 56], [-56, 52], [-60, 48], [-65, 45], [-70, 43], [-70, 41], [-74, 40], [-76, 37], [-76, 35], [-81, 31], [-80, 26], [-81, 25], [-83, 29], [-89, 30], [-94, 29], [-97, 26], [-97, 22], [-95, 19], [-91, 19], [-90, 21], [-87, 21], [-88, 16], [-84, 15], [-83, 10], [-79, 9], [-77, 8], [-80, 7], [-83, 8], [-86, 12], [-88, 13], [-92, 14], [-96, 16], [-101, 17], [-105, 20], [-106, 23], [-109, 26], [-112, 30], [-115, 30], [-117, 32], [-120, 34], [-122, 37], [-124, 40], [-124, 46], [-123, 48], [-125, 50], [-130, 54], [-133, 57], [-137, 59], [-141, 60], [-147, 61], [-152, 59], [-157, 57], [-162, 55], [-158, 58], [-162, 59], [-165, 62], [-165, 64], [-168, 66]],
  // Greenland
  [[-73, 78], [-60, 82], [-35, 83], [-20, 82], [-18, 77], [-22, 70], [-30, 68], [-40, 65], [-43, 60], [-48, 61], [-52, 65], [-55, 70], [-60, 76], [-73, 78]],
  // South America
  [[-80, 9], [-77, 8], [-72, 12], [-63, 11], [-60, 8], [-52, 5], [-50, 0], [-44, -2], [-35, -5], [-35, -9], [-39, -15], [-40, -22], [-48, -26], [-53, -34], [-58, -38], [-62, -39], [-65, -42], [-67, -46], [-66, -49], [-69, -52], [-68, -55], [-72, -54], [-75, -50], [-74, -44], [-73, -37], [-71, -30], [-70, -20], [-71, -17], [-76, -14], [-80, -6], [-81, -3], [-80, 1], [-78, 3], [-77, 7], [-80, 9]],
  // Africa
  [[-17, 21], [-13, 27], [-10, 29], [-6, 36], [-1, 35], [3, 37], [8, 37], [10, 37], [11, 33], [15, 32], [19, 30], [20, 31], [25, 32], [30, 31], [32, 31], [34, 28], [35, 24], [37, 22], [38, 18], [39, 15], [43, 12], [44, 11], [51, 11], [47, 4], [44, 2], [42, -1], [40, -3], [39, -6], [41, -10], [40, -15], [35, -20], [35, -24], [33, -26], [31, -29], [28, -33], [25, -34], [20, -35], [18, -34], [17, -30], [15, -27], [12, -17], [13, -12], [12, -5], [9, -1], [9, 1], [8, 4], [4, 6], [1, 6], [-4, 5], [-8, 4], [-12, 7], [-15, 11], [-17, 15], [-17, 21]],
  // Madagascar
  [[44, -25], [47, -25], [50, -16], [49, -12], [44, -16], [44, -25]],
  // Eurasia
  [[-9, 37], [-9, 43], [-2, 43.5], [-1, 46], [-4, 48], [2, 51], [5, 53], [8, 54], [8, 57], [10, 57.5], [11, 55], [14, 54], [20, 55], [22, 58], [24, 60], [28, 60], [24, 61], [21, 63], [25, 65], [22, 66], [18, 63], [17, 61], [18, 59], [16, 56], [13, 56], [11, 59], [6, 58], [5, 62], [10, 64], [14, 67], [18, 70], [25, 71], [30, 70], [33, 69], [41, 67], [38, 64], [44, 66], [44, 68], [53, 68], [60, 69], [68, 69], [70, 73], [80, 73], [87, 75], [100, 77], [105, 78], [113, 74], [128, 72], [140, 72], [150, 71], [160, 70], [170, 70], [179.9, 69], [179.9, 65], [175, 62], [170, 60], [163, 58], [163, 55], [156, 51], [156, 57], [160, 61], [154, 59], [143, 59], [137, 54], [141, 52], [140, 48], [135, 43], [130, 42], [129, 36], [126, 35], [126, 38], [125, 40], [121, 39], [122, 37], [119, 35], [121, 32], [122, 30], [120, 26], [116, 23], [110, 21], [108, 22], [106, 20], [106, 17], [109, 12], [107, 10], [105, 9], [103, 10], [100, 13], [100, 8], [103, 1], [104, 1.5], [101, 3], [98, 8], [98, 14], [95, 16], [94, 19], [92, 22], [90, 22], [87, 21], [86, 20], [80, 15], [80, 10], [77, 8], [76, 10], [73, 17], [72, 21], [69, 22], [66, 25], [61, 25], [57, 26], [56, 27], [52, 28], [50, 30], [48, 30], [50, 26], [51, 24], [56, 24], [56, 26], [58, 23], [59, 22], [56, 18], [52, 16], [45, 13], [43, 13], [42, 16], [39, 21], [37, 25], [35, 28], [34, 29], [32, 31], [35, 33], [36, 36], [33, 36], [30, 36], [27, 37], [26, 40], [23, 40.5], [24, 38], [22, 37], [21, 39], [19, 42], [16, 43.5], [13, 45.5], [12, 44], [16, 41], [18, 40], [16, 38], [15, 40], [12, 42], [10, 44], [8, 44], [4, 43], [3, 42], [1, 41], [0, 39], [-1, 37], [-5, 36], [-6, 36], [-9, 37]],
  // British Isles
  [[-5, 50], [1, 51], [2, 53], [0, 54], [-2, 56], [-2, 58], [-5, 59], [-6, 57], [-5, 55], [-3, 54], [-5, 52], [-5, 50]],
  [[-10, 52], [-6, 52], [-6, 55], [-8, 55], [-10, 54], [-10, 52]],
  // Iceland
  [[-24, 64], [-14, 64], [-14, 66], [-22, 66.5], [-24, 64]],
  // Japan
  [[130, 31], [132, 34], [135, 34], [140, 35], [141, 38], [142, 41], [140, 42], [141, 45], [145, 44], [143, 42], [141, 40], [140, 37], [137, 37], [135, 35.5], [131, 34], [130, 31]],
  // Philippines
  [[120, 18], [122, 18], [122, 14], [124, 12], [126, 8], [126, 6], [122, 7], [119, 10], [120, 14], [120, 18]],
  // Sumatra, Borneo, Java, Sulawesi, New Guinea
  [[95, 5], [98, 4], [104, -2], [106, -6], [102, -4], [96, 2], [95, 5]],
  [[109, 2], [111, 2], [116, 7], [119, 5], [118, 1], [116, -4], [111, -3], [109, -1], [109, 2]],
  [[105, -6], [114, -7], [114, -8.5], [106, -7], [105, -6]],
  [[119, -5], [120, 1], [124, 1], [121, -2], [123, -5], [120, -6], [119, -5]],
  [[131, -1], [138, -2], [145, -4], [150, -10], [143, -9], [138, -8], [132, -4], [131, -1]],
  // Australia, Tasmania, New Zealand
  [[114, -22], [114, -26], [115, -34], [118, -35], [124, -34], [129, -32], [135, -35], [138, -35], [140, -38], [146, -39], [150, -37], [153, -32], [153, -25], [150, -22], [146, -19], [145, -15], [142, -11], [141, -17], [136, -15], [137, -12], [132, -11], [129, -15], [125, -14], [122, -17], [114, -22]],
  [[145, -41], [148, -41], [148, -43], [146, -43.5], [145, -41]],
  [[172, -34], [175, -37], [178, -38], [175, -41], [172, -41], [174, -39], [172, -34]],
  [[172, -41], [174, -41.5], [171, -44], [168, -47], [166, -46], [170, -43], [172, -41]],
  // Sri Lanka, Cuba, Hispaniola
  [[80, 10], [82, 7], [81, 6], [80, 6], [79.7, 8], [80, 10]],
  [[-85, 22], [-80, 23], [-74, 20], [-77, 20], [-85, 22]],
  [[-74, 20], [-69, 19.5], [-68, 18.5], [-71, 18], [-74, 18.5], [-74, 20]],
];

const WATER: Poly[] = [
  // Caspian, Black Sea
  [[47, 45], [50, 47], [53, 46], [53, 42], [54, 38], [51, 37], [49, 38], [50, 41], [47, 43], [47, 45]],
  [[28, 42], [28, 45], [31, 46.5], [34, 46], [37, 45], [41, 41.5], [36, 41.5], [31, 41], [28, 42]],
];

const DESERTS: [number, number, number, number][] = [
  [-15, 35, 16, 31], // Sahara
  [35, 60, 15, 31], // Arabia
  [120, 145, -31, -19], // Australian interior
  [90, 115, 38, 46], // Gobi
  [13, 25, -28, -18], // Kalahari / Namib
  [-71, -68, -28, -17], // Atacama
  [-116, -103, 28, 37], // North American south-west
  [76, 90, 36, 42], // Taklamakan
  [68, 74, 24, 29], // Thar
  [52, 62, 27, 34], // Iranian plateau
];

function inPoly(lon: number, lat: number, p: Poly): boolean {
  let inside = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i];
    const [xj, yj] = p[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** 0 ocean · 1 forest · 2 grass · 3 desert · 4 tundra · 5 ice · 6 boreal */
let MASK: Uint8Array | null = null;

function mask(): Uint8Array {
  if (MASK) return MASK;
  const m = new Uint8Array(360 * 180);
  for (let y = 0; y < 180; y++) {
    const lat = 89.5 - y;
    for (let x = 0; x < 360; x++) {
      const lon = x - 179.5;
      let land = false;
      for (const p of LAND) if (inPoly(lon, lat, p)) { land = true; break; }
      if (land) for (const p of WATER) if (inPoly(lon, lat, p)) { land = false; break; }
      let v = 0;
      if (lat < -66) v = 5;
      else if (land) {
        const a = Math.abs(lat);
        if (lon > -75 && lon < -10 && lat > 59) v = 5; // Greenland ice
        else if (a > 66) v = 4;
        else if (a > 52) v = 6;
        else if (DESERTS.some(([x0, x1, y0, y1]) => lon >= x0 && lon <= x1 && lat >= y0 && lat <= y1)) v = 3;
        else if (a < 12) v = 1;
        else v = 2;
      }
      m[y * 360 + x] = v;
    }
  }
  MASK = m;
  return m;
}

const PAL = {
  oceanDeep: hex('#183a74'),
  ocean: hex('#22549a'),
  oceanLit: hex('#3a7ac0'),
  shelf: hex('#3a8ac8'),
  forest: hex('#2e7a3e'),
  grass: hex('#6a9a48'),
  desert: hex('#d4b070'),
  tundra: hex('#9aa49a'),
  ice: hex('#eef4fa'),
  boreal: hex('#2e5a3e'),
  night: hex('#0a1430'),
  cloud: hex('#f4f6fa'),
  rim: hex('#6ab0ff'),
};

const BIOME: RGB[] = [PAL.ocean, PAL.forest, PAL.grass, PAL.desert, PAL.tundra, PAL.ice, PAL.boreal];

const cloudN = noise2D(4242);

/**
 * Render the globe into an ImageData-backed canvas.
 * lon0/lat0: centre of view (degrees). t: time for clouds. marker: lon/lat to highlight.
 */
export function drawGlobe(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  lon0: number,
  lat0: number,
  t: number,
  marker?: { lon: number; lat: number; color: string } | null,
  lights = false,
  trail: { lon: number; lat: number }[] = [],
) {
  const m = mask();
  const size = r * 2 + 8;
  const img = ctx.getImageData(Math.round(cx - r - 4), Math.round(cy - r - 4), size, size);
  const d = img.data;
  const sinL0 = Math.sin((lat0 * Math.PI) / 180);
  const cosL0 = Math.cos((lat0 * Math.PI) / 180);
  // light from upper-left-front
  const L = [-0.55, -0.45, 0.7];
  const ll = Math.hypot(L[0], L[1], L[2]);
  L[0] /= ll;
  L[1] /= ll;
  L[2] /= ll;
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const x = (px - 4 + 0.5 - r) / r;
      const y = (py - 4 + 0.5 - r) / r;
      const rr = x * x + y * y;
      const i = (py * size + px) * 4;
      if (rr > 1) {
        // atmosphere glow
        const dd = Math.sqrt(rr);
        if (dd < 1 + 3 / r) {
          const tt = 1 - (dd - 1) / (3 / r);
          if (bayer(px, py) < tt * 0.9) {
            const c = mix(PAL.rim, [d[i], d[i + 1], d[i + 2]], 0.35);
            d[i] = c[0];
            d[i + 1] = c[1];
            d[i + 2] = c[2];
          }
        }
        continue;
      }
      const z = Math.sqrt(1 - rr);
      // rotate view: inverse orthographic
      const lat = Math.asin(-y * cosL0 + z * sinL0);
      const lon = lon0 * (Math.PI / 180) + Math.atan2(x, z * cosL0 + y * sinL0);
      const latD = (lat * 180) / Math.PI;
      const lonD = ((((lon * 180) / Math.PI + 180) % 360) + 360) % 360 - 180;
      const mx = Math.min(359, Math.max(0, Math.floor(lonD + 180)));
      const my = Math.min(179, Math.max(0, Math.floor(90 - latD)));
      const v = m[my * 360 + mx];
      let c: RGB = BIOME[v];
      if (v === 0) {
        // continental shelves: lighter ocean near land
        const near = m[my * 360 + ((mx + 1) % 360)] || m[my * 360 + ((mx + 359) % 360)] || m[Math.max(0, my - 1) * 360 + mx] || m[Math.min(179, my + 1) * 360 + mx];
        c = near ? PAL.shelf : PAL.ocean;
      }
      // lighting
      const nx = x;
      const ny = y;
      const nz = z;
      const diff = nx * L[0] + ny * L[1] + nz * L[2];
      const lvl = diff > 0.55 ? 1 : diff > 0.15 ? 0 : diff > -0.15 ? -1 : -2;
      const th = diff > 0.55 ? 0 : diff > 0.15 ? (0.55 - diff) / 0.4 : diff > -0.15 ? (0.15 - diff) / 0.3 : 1;
      let lit = lvl === 1 ? shade(c, 1, 6) : lvl === 0 ? c : lvl === -1 ? shade(c, -1, 10) : mix(shade(c, -2, 12), PAL.night, 0.6);
      if (lvl === 0 && bayer(px, py) < Math.max(0, th - 0.75) * 4) lit = shade(c, -1, 10);
      if (lvl === -1 && bayer(px, py) < Math.max(0, th - 0.7) * 3) lit = mix(shade(c, -2, 12), PAL.night, 0.6);
      // night-side city lights (modern Ages)
      if (lights && lvl <= -1 && v !== 0 && v !== 5 && ((mx * 7919 + my * 104729) % 97) < 3) lit = hex('#ffd890');
      // clouds
      const cn = cloudN((lonD + t * 4) / 9, latD / 6) * 0.65 + cloudN((lonD + t * 6) / 3.5, latD / 2.5) * 0.35;
      if (cn > 0.62) {
        const cc = lvl >= 0 ? PAL.cloud : lvl === -1 ? shade(PAL.cloud, -2, 6) : mix(PAL.cloud, PAL.night, 0.75);
        if (cn > 0.7 || bayer(px, py) < (cn - 0.62) * 10) lit = cc;
      }
      // specular glint on oceans
      if (v === 0 && diff > 0.93 && bayer(px, py) < 0.5) lit = PAL.oceanLit;
      d[i] = lit[0];
      d[i + 1] = lit[1];
      d[i + 2] = lit[2];
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, Math.round(cx - r - 4), Math.round(cy - r - 4));
  // the Apprentice's journey: great-circle dots between completed Ages
  const project = (lon: number, lat: number) => {
    const la = (lat * Math.PI) / 180;
    const lo = ((lon - lon0) * Math.PI) / 180;
    const X = Math.cos(la) * Math.sin(lo);
    const Yw = Math.sin(la);
    const Zw = Math.cos(la) * Math.cos(lo);
    return { x: cx + X * r, y: cy - (Yw * cosL0 - Zw * sinL0) * r, z: Yw * sinL0 + Zw * cosL0 };
  };
  for (let k = 0; k + 1 < trail.length; k++) {
    const a = trail[k];
    const b = trail[k + 1];
    const toV = (p: { lon: number; lat: number }) => {
      const la = (p.lat * Math.PI) / 180;
      const lo = (p.lon * Math.PI) / 180;
      return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
    };
    const va = toV(a);
    const vb = toV(b);
    const steps = 28;
    for (let i = 1; i < steps; i++) {
      if ((i + Math.floor(t * 6)) % 3 !== 0) continue;
      const f = i / steps;
      const v = [va[0] * (1 - f) + vb[0] * f, va[1] * (1 - f) + vb[1] * f, va[2] * (1 - f) + vb[2] * f];
      const n = Math.hypot(v[0], v[1], v[2]) || 1;
      const lat = (Math.asin(v[2] / n) * 180) / Math.PI;
      const lon = (Math.atan2(v[1], v[0]) * 180) / Math.PI;
      const p = project(lon, lat);
      if (p.z <= 0.05) continue;
      ctx.fillStyle = 'rgba(255,232,150,0.85)';
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
    }
  }
  for (const p0 of trail) {
    const p = project(p0.lon, p0.lat);
    if (p.z <= 0.05) continue;
    ctx.fillStyle = '#ffe08a';
    ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
  }
  if (marker) {
    // project marker
    const la = (marker.lat * Math.PI) / 180;
    const lo = ((marker.lon - lon0) * Math.PI) / 180;
    const X = Math.cos(la) * Math.sin(lo);
    const Yw = Math.sin(la);
    const Zw = Math.cos(la) * Math.cos(lo);
    const Y = -(Yw * cosL0 - Zw * sinL0);
    const Z = Yw * sinL0 + Zw * cosL0;
    if (Z > 0.05) {
      const mxp = Math.round(cx + X * r);
      const myp = Math.round(cy + Y * r);
      const pulse = 2 + Math.round((Math.sin(t * 4) + 1) * 1.5);
      ctx.fillStyle = marker.color;
      ctx.globalAlpha = 0.35;
      ctx.fillRect(mxp - pulse, myp, pulse * 2 + 1, 1);
      ctx.fillRect(mxp, myp - pulse, 1, pulse * 2 + 1);
      ctx.globalAlpha = 1;
      ctx.fillRect(mxp - 1, myp - 1, 3, 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(mxp, myp, 1, 1);
    }
  }
}
