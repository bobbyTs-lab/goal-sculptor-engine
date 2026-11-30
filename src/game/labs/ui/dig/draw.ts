/**
 * Procedural pixel art for the dig: soil textures, sections and survey maps.
 * Everything is drawn at low resolution and scaled with crisp pixels.
 */
import type { Context, Inclusion, SurveyMap, Unit } from "../../types";
import { hex, shade, css, bayer, mix } from "../../../engine/color";
import { drawText } from "../../../engine/font";

/** Integer hash noise in [0, 1): no visible banding, unlike sine hashes. */
const noise = (x: number, y: number, s: number) => {
  let h =
    Math.imul(Math.floor(x * 7.31) | 0, 374761393) ^
    Math.imul(Math.floor(y * 3.17) | 0, 668265263) ^
    Math.imul(Math.floor(s * 11.3) | 0, 982451653);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};

const SPECK: Partial<Record<Inclusion, string>> = {
  charcoal: "#141010",
  "burnt bone": "#e8e0d0",
  "animal bone": "#d8ccb0",
  shell: "#f0ece0",
  limestone: "#cfc6b0",
  flint: "#5a5a6a",
  ochre: "#c0402a",
  mudbrick: "#a8845a",
  "ash lenses": "#a8a4a0",
  pottery: "#c06a3a",
  "plant temper": "#d8c060",
  granite: "#c8b8b0",
  daga: "#b0603a",
  roots: "#2a1e14",
  "modern debris": "#7a8a9a",
};

/** Colour of one soil pixel: base tone, light and dark speckle, inclusions. */
function soilPixel(c: Context, x: number, y: number, seed: number): string {
  const base = hex(c.colour.hex);
  const r = noise(x, y, seed);
  if (c.texture === "calcite") {
    const band = Math.floor((y + Math.sin(x * 0.3) * 1.5) / 2) % 2;
    return css(band ? shade(base, 0.6) : base);
  }
  if (c.texture === "rubble") {
    const blk = noise(Math.floor(x / 5), Math.floor(y / 4), seed) > 0.45;
    return css(blk ? shade(base, r > 0.8 ? 1 : 0) : shade(base, -1.2));
  }
  for (const inc of c.inclusions) {
    const col = SPECK[inc];
    if (
      col &&
      noise(x * 3.1, y * 1.7, seed + inc.length) >
        (inc === "limestone" ||
        inc === "mudbrick" ||
        inc === "daga" ||
        inc === "granite"
          ? 0.94
          : 0.975)
    )
      return col;
  }
  if (c.texture === "ash" && Math.floor(y / 2) % 3 === 0)
    return css(shade(base, 0.7));
  return css(
    r > 0.86
      ? shade(base, 0.8)
      : r < 0.12 || bayer(x, y) < 0.06
        ? shade(base, -0.8)
        : base,
  );
}

/** A small swatch as a data URL: what the deposit looks like close up. */
export function swatch(c: Context, w = 48, h = 24): string {
  if (typeof document === "undefined") return "";
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext("2d");
  if (!ctx) return "";
  const seed = c.id.split("").reduce((a, ch) => a + ch.charCodeAt(0), 0);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      ctx.fillStyle = soilPixel(c, x, y, seed);
      ctx.fillRect(x, y, 1, 1);
    }
  return cv.toDataURL();
}

export type CtxState =
  | "dug"
  | "visible"
  | "hidden"
  | "lost"
  | "preserved"
  | "blocked";

/** Which pixels of the section belong to a context (later shapes drawn over earlier ones). */
function inShape(
  c: Context,
  x: number,
  y: number,
  W: number,
  H: number,
): boolean {
  const fx = x / W;
  const fy = y / H;
  const s = c.shape;
  if (s.s === "band") {
    const top = s.top[0] + (s.top[1] - s.top[0]) * fx;
    const base = s.base[0] + (s.base[1] - s.base[0]) * fx;
    return fy >= top && fy < base;
  }
  if (s.s === "block")
    return fx >= s.x0 && fx < s.x1 && fy >= s.top && fy < s.base;
  // pit: a U-shaped cut, optionally leaning
  if (fy < s.top || fy >= s.base) return false;
  const depth = (fy - s.top) / (s.base - s.top);
  const lean = (s.lean || 0) * depth;
  const cx = (s.x0 + s.x1) / 2 + lean;
  const hw =
    ((s.x1 - s.x0) / 2) * Math.sqrt(Math.max(0, 1 - depth * depth * 0.85));
  return Math.abs(fx - cx) <= hw;
}

const ORDER = (c: Context) =>
  c.shape.s === "band"
    ? 0
    : c.shape.s === "pit"
      ? c.kind === "cut"
        ? 1
        : 2
      : 3;

/**
 * Draw a unit's section. Dug and visible contexts appear in colour; contexts still in
 * the ground are hatched. Visible ones get a bright outline: the current surface.
 */
export function drawSection(
  ctx: CanvasRenderingContext2D,
  unit: Unit,
  state: (id: string) => CtxState,
  W: number,
  H: number,
  focus?: string,
) {
  const ctxs = [...unit.contexts].sort((a, b) => ORDER(a) - ORDER(b));
  const owner: (Context | null)[] = new Array(W * H).fill(null);
  for (const c of ctxs) {
    if (c.kind === "cut") continue; // the fill shares its shape; the cut is its outline
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++)
        if (inShape(c, x, y, W, H)) owner[y * W + x] = c;
  }
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const c = owner[y * W + x];
      if (!c) {
        ctx.fillStyle = "#0c0a1a";
        ctx.fillRect(x, y, 1, 1);
        continue;
      }
      const st = state(c.id);
      const seed = c.id.split("").reduce((a, ch) => a + ch.charCodeAt(0), 0);
      if (st === "hidden" || st === "blocked") {
        ctx.fillStyle =
          (x + y) % 6 === 0
            ? "#3a3456"
            : st === "blocked"
              ? "#1a1628"
              : "#221e38";
      } else if (st === "lost") {
        ctx.fillStyle =
          (x - y) % 4 === 0
            ? "#c05050"
            : css(mix(hex(c.colour.hex), [40, 20, 30], 0.6));
      } else {
        ctx.fillStyle = soilPixel(c, x, y, seed);
        if (st === "preserved" && (x + y) % 8 === 0) ctx.fillStyle = "#e8e0ff";
      }
      ctx.fillRect(x, y, 1, 1);
    }
  // Outlines: boundaries between owners; brighter around visible and focused contexts.
  const shown = (c: Context | null) =>
    !!c && state(c.id) !== "hidden" && state(c.id) !== "blocked";
  for (let y = 1; y < H; y++)
    for (let x = 1; x < W; x++) {
      const a = owner[y * W + x];
      const l = owner[y * W + x - 1];
      const u = owner[(y - 1) * W + x];
      // Boundaries inside unexcavated ground are unknown: never draw them.
      if (
        (a !== l || a !== u) &&
        (shown(a) || (a !== l && shown(l)) || (a !== u && shown(u)))
      ) {
        const hot =
          (a && (state(a.id) === "visible" || a.id === focus)) ||
          (l && state(l.id) === "visible") ||
          (u && state(u.id) === "visible");
        ctx.fillStyle = hot ? "#ffe08a" : "rgba(10,8,20,0.55)";
        ctx.fillRect(x, y, 1, 1);
      }
    }
  // Labels at each shown context's centre.
  for (const c of ctxs) {
    if (c.kind === "cut") continue;
    const st = state(c.id);
    if (st === "hidden" || st === "blocked") continue;
    let sx = 0;
    let sy = 0;
    let n = 0;
    for (let y = 0; y < H; y += 2)
      for (let x = 0; x < W; x += 2)
        if (owner[y * W + x] === c) {
          sx += x;
          sy += y;
          n++;
        }
    if (!n) continue;
    const lx = Math.round(sx / n);
    const ly = Math.round(sy / n) - 5;
    ctx.fillStyle = "rgba(10,8,20,0.7)";
    ctx.fillRect(lx - 11, ly, 22, 10);
    drawText(
      ctx,
      c.id.replace(/^[A-Z]/, ""),
      lx,
      ly,
      st === "lost" ? "#ff9a9a" : "#fff4c8",
      { align: "center" },
    );
  }
}

/** Survey map terrain, scatter, contours and geophysics. */
export function drawSurvey(
  ctx: CanvasRenderingContext2D,
  map: SurveyMap,
  layers: { surface: boolean; topo: boolean; geophys: boolean },
  W: number,
  H: number,
) {
  const height = (fx: number, fy: number) => {
    if (map.terrain === "tell") {
      const d = Math.hypot((fx - 0.5) / 0.32, (fy - 0.45) / 0.28);
      return (
        Math.max(0, 1 - d * d) +
        (Math.abs(fy - (0.78 + (fx - 0.2) * 0.1)) < 0.03 && fx < 0.5 ? 0.25 : 0)
      );
    }
    if (map.terrain === "hill") {
      const d = Math.hypot((fx - 0.45) / 0.3, (fy - 0.35) / 0.25);
      return (
        Math.max(0, 1.1 - d) +
        noise(Math.floor(fx * 20), Math.floor(fy * 12), 9) * 0.08
      );
    }
    // shelter: cliff along the top, slope down to a river at bottom right
    return (
      Math.max(0, 1 - fy * 1.1) +
      (fy < 0.15 ? 0.6 : 0) -
      Math.max(0, fx + fy - 1.45) * 0.8
    );
  };
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const fx = x / W;
      const fy = y / H;
      const h = height(fx, fy);
      let col: [number, number, number];
      if (map.terrain === "shelter") {
        if (fy < 0.14)
          col = mix([150, 140, 120], [110, 100, 90], noise(x, y, 3));
        else if (fy < 0.3) col = mix([86, 74, 60], [60, 52, 44], fy * 2);
        else if (fx + fy > 1.5) col = [40, 70, 110];
        else col = mix([90, 110, 60], [70, 90, 50], noise(x >> 1, y >> 1, 5));
      } else if (map.terrain === "tell") {
        col = mix([190, 170, 130], [150, 130, 96], 1 - h);
        if (Math.abs(fy - (0.78 + (fx - 0.2) * 0.1)) < 0.012 && fx < 0.55)
          col = [70, 110, 140];
      } else {
        col = mix([120, 130, 80], [150, 140, 120], h);
        if (
          noise(Math.floor(fx * 26), Math.floor(fy * 16), 4) > 0.86 &&
          h > 0.3
        )
          col = [170, 160, 150];
        const wall =
          Math.abs(Math.hypot((fx - 0.45) / 0.22, (fy - 0.33) / 0.16) - 1) <
          0.03;
        if (wall) col = [196, 186, 170];
      }
      const n = noise(x, y, 11);
      ctx.fillStyle = css(
        n > 0.9 ? shade(col, 0.5) : n < 0.1 ? shade(col, -0.5) : col,
      );
      ctx.fillRect(x, y, 1, 1);
    }
  if (layers.topo) {
    for (let y = 1; y < H; y++)
      for (let x = 1; x < W; x++) {
        const a = Math.floor(height(x / W, y / H) * 8);
        const b = Math.floor(height((x - 1) / W, y / H) * 8);
        const c = Math.floor(height(x / W, (y - 1) / H) * 8);
        if (a !== b || a !== c) {
          ctx.fillStyle = "rgba(40,24,10,0.75)";
          ctx.fillRect(x, y, 1, 1);
        }
      }
  }
  if (layers.geophys) {
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        let v = 0;
        for (const [ax, ay, r, s] of map.anomalies) {
          const d = Math.hypot(x / W - ax, (y / H - ay) * 0.6);
          v += s * Math.exp(-(d * d) / (2 * r * r));
        }
        if (Math.abs(v) > 0.08 && bayer(x, y) < Math.min(0.9, Math.abs(v))) {
          ctx.fillStyle =
            v > 0 ? "rgba(20,20,30,0.85)" : "rgba(240,240,255,0.8)";
          ctx.fillRect(x, y, 1, 1);
        }
      }
  }
  if (layers.surface) {
    for (const [sx, sy, st] of map.scatter) {
      const n = Math.round(40 * st);
      for (let i = 0; i < n; i++) {
        const a = noise(i, sx * 100, sy * 100) * Math.PI * 2;
        const r = Math.sqrt(noise(sx * 50, i, sy * 50)) * 0.07;
        const x = Math.round((sx + Math.cos(a) * r) * W);
        const y = Math.round((sy + Math.sin(a) * r * 0.8) * H);
        ctx.fillStyle = i % 3 ? "#ffd27a" : "#ff8a5a";
        ctx.fillRect(x, y, 2, 1);
      }
    }
  }
}
