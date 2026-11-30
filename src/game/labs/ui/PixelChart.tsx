import { useEffect, useMemo, useRef } from "react";
import { drawText } from "../../engine/font";
import { bayer } from "../../engine/color";
import { SERIES_COLOURS, SERIES_MARKS } from "./palette";

export interface ChartSeries {
  label: string;
  points: [number, number | null][];
  /** [x, lo, hi] uncertainty band. */
  band?: [number, number, number][];
  dashed?: boolean;
}

export interface PixelChartProps {
  series: ChartSeries[];
  xLabel?: string;
  yLabel?: string;
  yMin?: number;
  yMax?: number;
  xMin?: number;
  xMax?: number;
  log?: boolean;
  marks?: [number, string][];
  height?: number;
  title?: string;
  /** Short summary for screen readers. */
  summary?: string;
  xFormat?: (x: number) => string;
}

const W = 320;

function niceTicks(lo: number, hi: number, n = 4): number[] {
  const span = hi - lo || 1;
  const raw = span / n;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step =
    [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= n) ||
    10 * mag;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step)
    out.push(Math.round(v * 1e6) / 1e6);
  return out;
}

function fmt(v: number): string {
  const a = Math.abs(v);
  if (a >= 1e6) return `${Math.round(v / 1e5) / 10}m`;
  if (a >= 10000) return `${Math.round(v / 1000)}k`;
  if (a >= 1000) return `${(v / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return `${Math.round(v * 10) / 10}`;
}

function marker(
  ctx: CanvasRenderingContext2D,
  kind: number,
  x: number,
  y: number,
) {
  const px = (dx: number, dy: number) => ctx.fillRect(x + dx, y + dy, 1, 1);
  switch (kind % 6) {
    case 0:
      ctx.fillRect(x - 1, y - 1, 3, 3);
      break;
    case 1:
      [
        [0, -2],
        [-1, -1],
        [0, -1],
        [1, -1],
        [-2, 0],
        [-1, 0],
        [0, 0],
        [1, 0],
        [2, 0],
        [-1, 1],
        [0, 1],
        [1, 1],
        [0, 2],
      ].forEach(([a, b]) => px(a, b));
      break;
    case 2:
      [
        [0, -1],
        [-1, 0],
        [0, 0],
        [1, 0],
        [-2, 1],
        [-1, 1],
        [0, 1],
        [1, 1],
        [2, 1],
      ].forEach(([a, b]) => px(a, b));
      break;
    case 3:
      [
        [0, -2],
        [0, -1],
        [-2, 0],
        [-1, 0],
        [0, 0],
        [1, 0],
        [2, 0],
        [0, 1],
        [0, 2],
      ].forEach(([a, b]) => px(a, b));
      break;
    case 4:
      [
        [-1, -1],
        [0, -1],
        [1, -1],
        [-1, 0],
        [1, 0],
        [-1, 1],
        [0, 1],
        [1, 1],
      ].forEach(([a, b]) => px(a, b));
      break;
    default:
      [
        [-1, -1],
        [1, -1],
        [0, 0],
        [-1, 1],
        [1, 1],
      ].forEach(([a, b]) => px(a, b));
  }
}

/**
 * A 16-bit style chart: drawn at low resolution on a canvas and scaled up with crisp pixels.
 * Series differ by colour AND marker shape (and dashes), so colour is never the only signal.
 * A data table is provided for screen readers and for anyone who wants the numbers.
 */
export function PixelChart(p: PixelChartProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const H = p.height ?? 150;
  const geom = useMemo(() => {
    const xs = p.series.flatMap((s) => s.points.map(([x]) => x));
    const ys = p.series.flatMap((s) => [
      ...s.points.map(([, y]) => y).filter((y): y is number => y !== null),
      ...(s.band || []).flatMap(([, lo, hi]) => [lo, hi]),
    ]);
    let xMin = p.xMin ?? Math.min(...xs);
    let xMax = p.xMax ?? Math.max(...xs);
    if (!Number.isFinite(xMin)) xMin = 0;
    if (!Number.isFinite(xMax) || xMax === xMin) xMax = xMin + 1;
    let yMin = p.yMin ?? Math.min(...ys);
    let yMax = p.yMax ?? Math.max(...ys);
    if (!Number.isFinite(yMin)) yMin = 0;
    if (!Number.isFinite(yMax) || yMax === yMin) yMax = yMin + 1;
    if (p.yMax === undefined) yMax = yMax + (yMax - yMin) * 0.06;
    if (p.log) {
      yMin = Math.max(1, yMin);
      return {
        xMin,
        xMax,
        yMin: Math.log10(yMin * 0.9),
        yMax: Math.log10(yMax * 1.05),
      };
    }
    return { xMin, xMax, yMin, yMax };
  }, [p.series, p.xMin, p.xMax, p.yMin, p.yMax, p.log]);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const L = 34;
    const R = 8;
    const T = 8;
    const B = 16;
    const pw = W - L - R;
    const ph = H - T - B;
    const X = (x: number) =>
      Math.round(L + ((x - geom.xMin) / (geom.xMax - geom.xMin)) * pw);
    const Y = (y: number) => {
      const v = p.log ? Math.log10(Math.max(1e-9, y)) : y;
      return Math.round(
        T + ph - ((v - geom.yMin) / (geom.yMax - geom.yMin)) * ph,
      );
    };
    // Banded sky-style background.
    for (let y = 0; y < H; y++) {
      ctx.fillStyle = Math.floor(y / 6) % 2 ? "#141030" : "#18143a";
      ctx.fillRect(0, y, W, 1);
    }
    ctx.fillStyle = "#0c0a20";
    ctx.fillRect(L, T, pw, ph);
    // Grid and y ticks.
    const yt = p.log
      ? [
          1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000,
          50000,
        ].filter(
          (v) => Math.log10(v) >= geom.yMin && Math.log10(v) <= geom.yMax,
        )
      : niceTicks(geom.yMin, geom.yMax);
    ctx.fillStyle = "#2c2858";
    for (const v of yt) {
      const y = Y(v);
      for (let x = L; x < L + pw; x += 2) ctx.fillRect(x, y, 1, 1);
      drawText(ctx, fmt(v), L - 3, y - 6, "#b8b0dc", { align: "right" });
      ctx.fillStyle = "#2c2858";
    }
    const xt = niceTicks(geom.xMin, geom.xMax, 5);
    for (const v of xt) {
      const x = X(v);
      ctx.fillStyle = "#2c2858";
      for (let y = T; y < T + ph; y += 2) ctx.fillRect(x, y, 1, 1);
      const label = p.xFormat ? p.xFormat(v) : `${Math.round(v)}`;
      drawText(ctx, label, x, T + ph + 3, "#b8b0dc", {
        align: x > W - 18 ? "right" : x < L + 6 ? "left" : "center",
      });
    }
    // Axes.
    ctx.fillStyle = "#8a84b0";
    ctx.fillRect(L, T, 1, ph + 1);
    ctx.fillRect(L, T + ph, pw, 1);
    // Marks.
    (p.marks || []).forEach(([mx], i) => {
      if (mx < geom.xMin || mx > geom.xMax) return;
      const x = X(mx);
      ctx.fillStyle = "#e8c060";
      for (let y = T; y < T + ph; y += 3) ctx.fillRect(x, y, 1, 2);
      ctx.fillStyle = "#0c0a20";
      ctx.fillRect(x - 3, T, 7, 10);
      drawText(ctx, `${i + 1}`, x, T, "#e8c060", { align: "center" });
    });
    // Bands: ordered-dither fill, the SNES way.
    p.series.forEach((s, si) => {
      if (!s.band?.length) return;
      const col = SERIES_COLOURS[si % SERIES_COLOURS.length];
      ctx.fillStyle = col;
      const b = [...s.band].sort((a, c) => a[0] - c[0]);
      for (let i = 0; i < b.length - 1; i++) {
        const [x0, lo0, hi0] = b[i];
        const [x1, lo1, hi1] = b[i + 1];
        if (x1 - x0 > 80) continue;
        for (let x = X(x0); x <= X(x1); x++) {
          const f = (x - X(x0)) / Math.max(1, X(x1) - X(x0));
          const top = Y(hi0 + (hi1 - hi0) * f);
          const bot = Y(lo0 + (lo1 - lo0) * f);
          for (let y = Math.max(T, top); y <= Math.min(T + ph, bot); y++)
            if (bayer(x, y) < 0.25) ctx.fillRect(x, y, 1, 1);
        }
      }
    });
    // Lines (Bresenham), broken at nulls; dashed where asked.
    p.series.forEach((s, si) => {
      const col = SERIES_COLOURS[si % SERIES_COLOURS.length];
      ctx.fillStyle = col;
      let prev: [number, number] | null = null;
      let step = 0;
      for (const [x, y] of s.points) {
        if (y === null || !Number.isFinite(y)) {
          prev = null;
          continue;
        }
        const cur: [number, number] = [X(x), Y(y)];
        if (prev) {
          let [x0, y0] = prev;
          const [x1, y1] = cur;
          const dx = Math.abs(x1 - x0);
          const dy = -Math.abs(y1 - y0);
          const sx = x0 < x1 ? 1 : -1;
          const sy = y0 < y1 ? 1 : -1;
          let err = dx + dy;
          for (;;) {
            if (!s.dashed || step % 6 < 4)
              if (y0 >= T - 1 && y0 <= T + ph + 1) ctx.fillRect(x0, y0, 1, 1);
            step++;
            if (x0 === x1 && y0 === y1) break;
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
        prev = cur;
      }
      const pts = s.points.filter(([, y]) => y !== null);
      const every = Math.max(1, Math.ceil(pts.length / 24));
      pts.forEach(([x, y], i) => {
        if (i % every && i !== pts.length - 1) return;
        const py = Y(y as number);
        if (py < T || py > T + ph) return;
        ctx.fillStyle = "#0c0a20";
        ctx.fillRect(X(x) - 2, py - 2, 5, 5);
        ctx.fillStyle = col;
        marker(ctx, si, X(x), py);
      });
    });
  }, [p.series, p.marks, p.log, p.xFormat, geom, H]);

  const table = p.series.map((s) => s.points.filter(([, y]) => y !== null));
  return (
    <figure className="cx-lab-chart" aria-label={p.title || "Chart"}>
      {p.title && (
        <figcaption className="cx-lab-chart-title">{p.title}</figcaption>
      )}
      {p.yLabel && <div className="cx-lab-chart-axis">{p.yLabel}</div>}
      <canvas
        ref={ref}
        width={W}
        height={H}
        className="cx-lab-chart-canvas"
        role="img"
        aria-label={
          p.summary ||
          `${p.title || "Chart"}: ${p.series.map((s) => s.label).join(", ")}`
        }
      />
      <div className="cx-lab-chart-legend">
        {p.series.map((s, i) => (
          <span
            key={s.label}
            style={{ color: SERIES_COLOURS[i % SERIES_COLOURS.length] }}
          >
            <b aria-hidden>{SERIES_MARKS[i % SERIES_MARKS.length]}</b> {s.label}
            {s.dashed ? " (dashed)" : ""}
          </span>
        ))}
        {p.xLabel && <span className="cx-muted">x: {p.xLabel}</span>}
      </div>
      {!!p.marks?.length && (
        <ol className="cx-lab-chart-marks">
          {p.marks.map(([x, label]) => (
            <li key={x}>
              {label} ({p.xFormat ? p.xFormat(x) : x})
            </li>
          ))}
        </ol>
      )}
      <details className="cx-lab-chart-table">
        <summary>Data table</summary>
        <div className="cx-lab-chart-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">{p.xLabel || "x"}</th>
                {p.series.map((s) => (
                  <th scope="col" key={s.label}>
                    {s.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...new Set(table.flatMap((t) => t.map(([x]) => x)))]
                .sort((a, b) => a - b)
                .map((x) => (
                  <tr key={x}>
                    <th scope="row">{p.xFormat ? p.xFormat(x) : x}</th>
                    {table.map((t, i) => (
                      <td key={i}>{t.find(([tx]) => tx === x)?.[1] ?? "–"}</td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
