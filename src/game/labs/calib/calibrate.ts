/**
 * Radiocarbon calibration, simplified but honest.
 *
 * A conventional radiocarbon age (14C BP ± 1σ) is compared with every calendar year on a
 * real calibration curve (IntCal20 for the northern hemisphere, SHCal20 for the southern).
 * The likelihood of each calendar year is a normal density on the 14C axis, combining the
 * measurement error with the curve's own error. Normalised, that is the calibrated
 * probability distribution; highest-density ranges at 68.3% and 95.4% are what labs report.
 *
 * Simplifications, stated in the game: no reservoir offsets, no Bayesian modelling of
 * several dates together (as OxCal does), a subsampled curve, a uniform prior.
 */
import { INTCAL20, SHCAL20 } from "./curves";

export type CurveId = "intcal20" | "shcal20";

export interface CurvePt {
  cal: number;
  c14: number;
  sd: number;
}

const cache = new Map<CurveId, CurvePt[]>();

export function curve(id: CurveId): CurvePt[] {
  const hit = cache.get(id);
  if (hit) return hit;
  const raw = id === "intcal20" ? INTCAL20 : SHCAL20;
  const out: CurvePt[] = [];
  for (let i = 0; i + 2 < raw.length; i += 3)
    out.push({ cal: raw[i], c14: raw[i + 1], sd: raw[i + 2] });
  out.sort((a, b) => a.cal - b.cal);
  cache.set(id, out);
  return out;
}

export function curveName(id: CurveId): string {
  return id === "intcal20"
    ? "IntCal20 (northern hemisphere)"
    : "SHCal20 (southern hemisphere)";
}

/** Curve value at a calendar age (cal BP), linearly interpolated; null outside the curve. */
export function curveAt(
  id: CurveId,
  cal: number,
): { c14: number; sd: number } | null {
  const c = curve(id);
  if (cal < c[0].cal || cal > c[c.length - 1].cal) return null;
  let lo = 0;
  let hi = c.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (c[mid].cal <= cal) lo = mid;
    else hi = mid;
  }
  const a = c[lo];
  const b = c[hi];
  const f = b.cal === a.cal ? 0 : (cal - a.cal) / (b.cal - a.cal);
  return { c14: a.c14 + f * (b.c14 - a.c14), sd: a.sd + f * (b.sd - a.sd) };
}

export type Range = [number, number]; // [older cal BP, younger cal BP]

export interface Calibrated {
  c14: number;
  sd: number;
  curve: CurveId;
  grid: number[];
  p: number[];
  hpd68: Range[];
  hpd95: Range[];
  /** Calendar age of highest probability. */
  mode: number;
  /** True when the date falls beyond the curve's reliable range. */
  outOfRange: boolean;
}

function stepFor(cal: number): number {
  return cal < 6000 ? 5 : cal < 14000 ? 10 : 50;
}

export function calibrate(c14: number, sd: number, id: CurveId): Calibrated {
  const c = curve(id);
  const max = c[c.length - 1].cal;
  const lo = Math.max(0, c14 - 1500 - 5 * sd);
  const hi = Math.min(max, c14 * 1.18 + 2500 + 5 * sd);
  const grid: number[] = [];
  const p: number[] = [];
  for (let t = lo; t <= hi; t += stepFor(t)) {
    const v = curveAt(id, t);
    if (!v) continue;
    const variance = sd * sd + v.sd * v.sd;
    grid.push(t);
    p.push(
      Math.exp(-((c14 - v.c14) ** 2) / (2 * variance)) / Math.sqrt(variance),
    );
  }
  // Each grid point stands for a span of calendar years; weight by its width.
  const w = grid.map(
    (t, i) =>
      ((grid[i + 1] ?? t + stepFor(t)) - (grid[i - 1] ?? t - stepFor(t))) / 2,
  );
  const mass = p.map((v, i) => v * w[i]);
  const z = mass.reduce((a, b) => a + b, 0) || 1;
  const prob = mass.map((v) => v / z);
  let mode = grid[0];
  let best = -1;
  prob.forEach((v, i) => {
    const d = v / w[i];
    if (d > best) {
      best = d;
      mode = grid[i];
    }
  });
  return {
    c14,
    sd,
    curve: id,
    grid,
    p: prob,
    hpd68: hpd(grid, prob, w, 0.683),
    hpd95: hpd(grid, prob, w, 0.954),
    mode,
    outOfRange: c14 + 2 * sd > c[c.length - 1].c14 - 500 || c14 < 0,
  };
}

/** Highest posterior density ranges at a given level, oldest first. */
export function hpd(
  grid: number[],
  prob: number[],
  w: number[],
  level: number,
): Range[] {
  const idx = prob
    .map((_, i) => i)
    .sort((a, b) => prob[b] / w[b] - prob[a] / w[a]);
  const keep = new Set<number>();
  let acc = 0;
  for (const i of idx) {
    keep.add(i);
    acc += prob[i];
    if (acc >= level) break;
  }
  const ks = [...keep].sort((a, b) => a - b);
  const out: Range[] = [];
  let start = ks[0];
  let prev = ks[0];
  for (const k of ks.slice(1)) {
    if (k !== prev + 1) {
      out.push([grid[prev], grid[start]]);
      start = k;
    }
    prev = k;
  }
  out.push([grid[prev], grid[start]]);
  return out.sort((a, b) => b[0] - a[0]);
}

/** Envelope of a set of ranges: [oldest, youngest]. */
export function envelope(r: Range[]): Range {
  return [Math.max(...r.map((x) => x[0])), Math.min(...r.map((x) => x[1]))];
}

/** cal BP to a calendar label: "1290 AD", "2701 BC". There is no year 0. */
export function calLabel(bp: number): string {
  const ad = Math.round(1950 - bp);
  return ad > 0 ? `AD ${ad}` : `${1 - ad} BC`;
}

/** cal BP to "39,500 cal BP" style. */
export function bpLabel(bp: number): string {
  return `${Math.round(bp).toLocaleString("en-GB")} cal BP`;
}

export function fmtRange(r: Range, style: "bp" | "bcad"): string {
  if (style === "bp")
    return `${Math.round(r[0]).toLocaleString("en-GB")}–${Math.round(r[1]).toLocaleString("en-GB")} cal BP`;
  const a = calLabel(r[0]);
  const b = calLabel(r[1]);
  // "2871–2801 BC", "AD 1290–1325", "1 BC – AD 20"
  if (a.endsWith("BC") && b.endsWith("BC"))
    return `${a.replace(" BC", "")}–${b}`;
  if (a.startsWith("AD") && b.startsWith("AD"))
    return `AD ${a.slice(3)}–${b.slice(3)}`;
  return `${a} – ${b}`;
}

/** Is a player's range a fair statement of the 95.4% envelope? Tolerance scales with its width. */
export function rangeMatches(player: Range, cal: Calibrated): boolean {
  const env = envelope(cal.hpd95);
  const tol = Math.max(30, (env[0] - env[1]) * 0.2);
  return (
    Math.abs(player[0] - env[0]) <= tol && Math.abs(player[1] - env[1]) <= tol
  );
}
