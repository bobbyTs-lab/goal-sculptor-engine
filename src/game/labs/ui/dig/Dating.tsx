import { useEffect, useMemo, useRef, useState } from "react";
import type { DigProps } from "../DigLab";
import type { Sample } from "../../types";
import {
  calibrate,
  curveAt,
  curveName,
  envelope,
  fmtRange,
  rangeMatches,
  type Calibrated,
  type CurveId,
} from "../../calib/calibrate";
import { drawText } from "../../../engine/font";
import { audio } from "../../../engine/audio";
import { emitLab } from "../../events";
import { Voice } from "../common";
import { yearLabel } from "../../dig/format";

const KIND = [
  { id: "event", label: "dates the deposit itself" },
  { id: "max", label: "maximum age: the deposit is no older" },
  { id: "min", label: "minimum age: the deposit is no younger" },
];
/** Luminescence and U-series ages count back from about AD 2000; show ± 2 standard errors. */
function ageRange([a, e]: [number, number], style: "bp" | "bcad"): string {
  if (style === "bp")
    return `${(a + 2 * e).toLocaleString("en-GB")} to ${(a - 2 * e).toLocaleString("en-GB")} years ago`;
  return `${yearLabel(a + 2 * e - 50, style)} to ${yearLabel(Math.max(-50, a - 2 * e - 50), style)}`;
}

const METHOD: Record<Sample["method"], string> = {
  radiocarbon: "Radiocarbon",
  osl: "Optically stimulated luminescence",
  tl: "Thermoluminescence",
  useries: "Uranium-series",
};

/** The classic calibration plot: the curve, the measurement on the 14C axis, the calendar probability below. */
function CalibPlot({
  cal,
  style,
  guess,
}: {
  cal: Calibrated;
  style: "bp" | "bcad";
  guess?: [number, number];
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const W = 320;
  const H = 170;
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const L = 40;
    const B = 50;
    const T = 6;
    const pw = W - L - 8;
    const ph = H - B - T;
    const env = envelope(cal.hpd95);
    const span = Math.max(60, env[0] - env[1]);
    const xMax = env[0] + span * 0.6;
    const xMin = Math.max(0, env[1] - span * 0.6);
    const yMid = cal.c14;
    const ySpan = Math.max(cal.sd * 8, span * 0.9);
    const X = (bp: number) =>
      Math.round(L + ((xMax - bp) / (xMax - xMin)) * pw); // older on the left
    const Y = (c: number) => Math.round(T + ph / 2 - ((c - yMid) / ySpan) * ph);
    for (let y = 0; y < H; y++) {
      ctx.fillStyle = Math.floor(y / 6) % 2 ? "#141030" : "#18143a";
      ctx.fillRect(0, y, W, 1);
    }
    ctx.fillStyle = "#0c0a20";
    ctx.fillRect(L, T, pw, ph);
    // Curve band (±1σ).
    for (let x = L; x < L + pw; x++) {
      const bp = xMax - ((x - L) / pw) * (xMax - xMin);
      const v = curveAt(cal.curve, bp);
      if (!v) continue;
      const y0 = Y(v.c14 + v.sd);
      const y1 = Y(v.c14 - v.sd);
      ctx.fillStyle = "#3a6aa8";
      for (let y = Math.max(T, y0); y <= Math.min(T + ph - 1, y1); y++)
        ctx.fillRect(x, y, 1, 1);
      ctx.fillStyle = "#7cc6fe";
      const yc = Y(v.c14);
      if (yc >= T && yc < T + ph) ctx.fillRect(x, yc, 1, 1);
    }
    // Measurement: a normal curve along the 14C axis.
    for (let y = T; y < T + ph; y++) {
      const c = yMid + ((T + ph / 2 - y) / ph) * ySpan;
      const dens = Math.exp(-((c - cal.c14) ** 2) / (2 * cal.sd * cal.sd));
      const w = Math.round(dens * 26);
      ctx.fillStyle = "#f08a8a";
      if (w > 0) ctx.fillRect(L + 1, y, w, 1);
    }
    // Calendar probability below the axis.
    const base = T + ph + 30;
    const maxP = Math.max(
      ...cal.p.map(
        (p, i) =>
          p / Math.max(1, (cal.grid[i + 1] ?? cal.grid[i] + 5) - cal.grid[i]),
      ),
    );
    for (let i = 0; i < cal.grid.length; i++) {
      const bp = cal.grid[i];
      if (bp < xMin || bp > xMax) continue;
      const wdt = Math.max(1, (cal.grid[i + 1] ?? bp + 5) - bp);
      const h = Math.round((cal.p[i] / wdt / maxP) * 26);
      const x0 = X(bp + wdt);
      const x1 = X(bp);
      ctx.fillStyle = "#ffd166";
      for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++)
        ctx.fillRect(x, base - h, 1, h);
    }
    // 68% and 95% brackets.
    const bracket = (r: [number, number], y: number, col: string) => {
      ctx.fillStyle = col;
      const a = X(r[0]);
      const b = X(r[1]);
      ctx.fillRect(Math.min(a, b), y, Math.abs(b - a) + 1, 1);
      ctx.fillRect(a, y - 2, 1, 5);
      ctx.fillRect(b, y - 2, 1, 5);
    };
    cal.hpd68.forEach((r) => bracket(r, base + 3, "#fff4c8"));
    cal.hpd95.forEach((r) => bracket(r, base + 8, "#e8c060"));
    if (guess) bracket(guess, base + 13, "#9be39b");
    ctx.fillStyle = "#8a84b0";
    ctx.fillRect(L, T, 1, ph);
    ctx.fillRect(L, T + ph, pw, 1);
    drawText(ctx, `${Math.round(yMid)}`, L - 3, Y(yMid) - 6, "#f08a8a", {
      align: "right",
    });
    drawText(ctx, "14C BP", 3, T, "#b8b0dc");
    const lbl = (bp: number) =>
      style === "bp"
        ? `${Math.round(bp / 100) / 10}k`
        : yearLabel(bp, "bcad").replace("AD ", "");
    drawText(ctx, lbl(xMax), X(xMax), T + ph + 3, "#b8b0dc", { align: "left" });
    drawText(
      ctx,
      lbl((xMax + xMin) / 2),
      X((xMax + xMin) / 2),
      T + ph + 3,
      "#b8b0dc",
      { align: "center" },
    );
    drawText(ctx, lbl(xMin), X(xMin), T + ph + 3, "#b8b0dc", {
      align: "right",
    });
  }, [cal, style, guess]);
  return (
    <figure className="cx-lab-chart">
      <canvas
        ref={ref}
        width={W}
        height={H}
        className="cx-lab-chart-canvas"
        role="img"
        aria-label={`Calibration plot. Measured ${cal.c14} plus or minus ${cal.sd} radiocarbon years against ${curveName(cal.curve)}. 95.4% range ${cal.hpd95.map((r) => fmtRange(r, style)).join(" or ")}.`}
      />
      <div className="cx-lab-chart-legend">
        <span style={{ color: "#7cc6fe" }}>▒ calibration curve ± 1 s.d.</span>
        <span style={{ color: "#f08a8a" }}>▶ your measurement</span>
        <span style={{ color: "#ffd166" }}>▲ calendar probability</span>
        <span style={{ color: "#fff4c8" }}>— 68.3%</span>
        <span style={{ color: "#e8c060" }}>— 95.4%</span>
        {guess && <span style={{ color: "#9be39b" }}>— your range</span>}
      </div>
    </figure>
  );
}

function RangePicker({
  cal,
  style,
  onCheck,
  done,
}: {
  cal: Calibrated;
  style: "bp" | "bcad";
  onCheck: (r: [number, number]) => void;
  done: boolean;
}) {
  const env = envelope(cal.hpd95);
  const span = Math.max(60, env[0] - env[1]);
  const lo = Math.max(0, Math.round(env[1] - span * 0.6));
  const hi = Math.round(env[0] + span * 0.6);
  const step = span > 1000 ? 50 : span > 300 ? 10 : 5;
  // Start at the extremes: the player narrows the range by reading the plot.
  const [old, setOld] = useState(Math.round(hi / step) * step);
  const [young, setYoung] = useState(Math.round(lo / step) * step);
  const r: [number, number] = [Math.max(old, young), Math.min(old, young)];
  return (
    <div>
      <CalibPlot cal={cal} style={style} guess={r} />
      <div className="cx-lab-range">
        <label>
          Oldest end: <b>{yearLabel(r[0], style)}</b>
          <input
            type="range"
            min={lo}
            max={hi}
            step={step}
            value={old}
            disabled={done}
            onChange={(e) => setOld(Number(e.target.value))}
            aria-valuetext={yearLabel(old, style)}
          />
        </label>
        <label>
          Youngest end: <b>{yearLabel(r[1], style)}</b>
          <input
            type="range"
            min={lo}
            max={hi}
            step={step}
            value={young}
            disabled={done}
            onChange={(e) => setYoung(Number(e.target.value))}
            aria-valuetext={yearLabel(young, style)}
          />
        </label>
      </div>
      {!done && (
        <button className="cx-btn small" onClick={() => onCheck(r)}>
          Read off the 95.4% range
        </button>
      )}
    </div>
  );
}

export function Dating({ site, st, d, commit, go }: DigProps) {
  const [curvePick, setCurvePick] = useState<CurveId | null>(
    site.curve === "shcal20"
      ? ((st.dates.__curve?.kind as CurveId) ?? null)
      : site.curve,
  );
  const avail = site.samples.filter(
    (s) =>
      st.dug.includes(s.context) &&
      !d.droppedSamples.has(s.id) &&
      !d.lost.has(s.constrains) &&
      d.units.some((u) => u.id === d.byId.get(s.context)!.unit),
  );
  const missing = site.samples.filter((s) => !avail.includes(s));
  // Whatever the player picked, the lab calibrates with the right curve; the pick is a judgement only.
  const curve: CurveId = site.curve;
  const entry = (id: string) => (st.dates[id] = st.dates[id] || {});
  const allDone = avail.every(
    (s) =>
      st.dates[s.id]?.kind &&
      (s.method !== "radiocarbon" || st.dates[s.id]?.range),
  );
  const availKey = avail.map((s) => s.id).join();
  const cals = useMemo(
    () =>
      Object.fromEntries(
        site.samples
          .filter((s) => s.c14 && availKey.split(",").includes(s.id))
          .map((s) => [s.id, calibrate(s.c14![0], s.c14![1], curve)]),
      ),
    [site, availKey, curve],
  );

  const pickCurve = (c: CurveId) => {
    setCurvePick(c);
    st.dates.__curve = { kind: c, ok: c === site.curve };
    emitLab({
      type: "judgement",
      lab: "dig",
      id: site.id,
      step: "curve",
      ok: c === site.curve,
      skill: "sourcing",
    });
    audio.sfx(c === site.curve ? "correct" : "wrong");
    commit();
  };

  if (site.curve === "shcal20" && !curvePick) {
    return (
      <div>
        <p className="cx-prose">
          Before anything else: radiocarbon ages must be calibrated against a
          curve built from tree rings and other records. Which curve fits this
          site?
        </p>
        <div className="cx-lab-row">
          <button className="cx-btn" onClick={() => pickCurve("intcal20")}>
            IntCal20 (northern hemisphere)
          </button>
          <button className="cx-btn" onClick={() => pickCurve("shcal20")}>
            SHCal20 (southern hemisphere)
          </button>
        </div>
      </div>
    );
  }
  return (
    <div>
      {site.curve === "shcal20" && st.dates.__curve && (
        <div
          className={`cx-feedback ${st.dates.__curve.ok ? "right" : "wrong"}`}
        >
          {st.dates.__curve.ok
            ? "Right: Great Zimbabwe is south of the equator. Southern-hemisphere air carried slightly less radiocarbon, so SHCal20 is the curve to use."
            : "Great Zimbabwe lies south of the equator: its samples need SHCal20. Using IntCal20 shifts results by decades. The lab has switched you to SHCal20."}
        </div>
      )}
      <p className="cx-prose">
        Each sample answers a narrower question than you might like. For
        radiocarbon, read the 95.4% range off the calibrated distribution. For
        every sample, say what it tells you about the deposit it is meant to
        date: the deposit itself, an upper limit, or a lower limit.
      </p>
      {missing.length > 0 && (
        <div className="cx-muted cx-lab-small">
          Samples you cannot take:{" "}
          {missing
            .map((s) => `${s.id} (${s.material}, ${s.context})`)
            .join("; ")}
          : not excavated, preserved in situ, or lost.
        </div>
      )}
      {avail.map((s) => {
        const e = st.dates[s.id] || {};
        const cal = cals[s.id];
        const target = d.byId.get(s.constrains)!;
        return (
          <div key={s.id} className="cx-lab-sample">
            <div className="cx-hub-title">
              {s.id} · {METHOD[s.method]}
            </div>
            <div className="cx-lab-small">
              <b>{s.material}</b> from {s.context} · {s.lab}
            </div>
            <div className="cx-lab-result">
              {s.c14 ? (
                <>
                  Result:{" "}
                  <b>
                    {s.c14[0].toLocaleString("en-GB")} ± {s.c14[1]} radiocarbon
                    years BP
                  </b>{" "}
                  (uncalibrated). Calibrated with {curveName(curve)}.
                </>
              ) : (
                <>
                  Result:{" "}
                  <b>
                    {s.age![0].toLocaleString("en-GB")} ±{" "}
                    {s.age![1].toLocaleString("en-GB")} years ago
                  </b>
                  . Already in calendar years: no calibration. Two standard
                  errors give {ageRange(s.age!, site.dateStyle)}.
                </>
              )}
            </div>
            {cal && (
              <>
                {cal.outOfRange && (
                  <div className="cx-feedback wrong">
                    This age is near the limit of radiocarbon: treat it as a
                    minimum.
                  </div>
                )}
                <RangePicker
                  cal={cal}
                  style={site.dateStyle}
                  done={!!e.range}
                  onCheck={(r) => {
                    const ok = rangeMatches(r, cal);
                    entry(s.id).range = r;
                    emitLab({
                      type: "judgement",
                      lab: "dig",
                      id: site.id,
                      step: `range-${s.id}`,
                      ok,
                      skill: "chronology",
                    });
                    audio.sfx(ok ? "correct" : "wrong");
                    commit();
                  }}
                />
                {e.range && (
                  <div
                    className={`cx-feedback ${rangeMatches(e.range, cal) ? "right" : "wrong"}`}
                  >
                    {rangeMatches(e.range, cal) ? "Well read. " : "Not quite. "}
                    The 95.4% range is{" "}
                    {cal.hpd95
                      .map((r) => fmtRange(r, site.dateStyle))
                      .join(" or ")}
                    ; at 68.3%,{" "}
                    {cal.hpd68
                      .map((r) => fmtRange(r, site.dateStyle))
                      .join(" or ")}
                    .
                    {cal.hpd95.length > 1 &&
                      " A split range means wiggles in the curve: several calendar periods fit the same radiocarbon age."}
                  </div>
                )}
              </>
            )}
            <div
              className="cx-lab-row"
              role="group"
              aria-label={`What ${s.id} tells you about ${target.id}`}
            >
              <span className="cx-lab-small">
                For {target.id} ({target.name}), this result…
              </span>
              {KIND.map((k) => (
                <button
                  key={k.id}
                  className={`cx-btn small ${e.kind === k.id ? "picked" : ""}`}
                  aria-pressed={e.kind === k.id}
                  disabled={
                    !!e.kind || (s.method === "radiocarbon" && !e.range)
                  }
                  onClick={() => {
                    const ok = k.id === s.kind;
                    const en = entry(s.id);
                    en.kind = k.id;
                    en.ok = ok && (!cal || rangeMatches(en.range!, cal));
                    emitLab({
                      type: "judgement",
                      lab: "dig",
                      id: site.id,
                      step: `kind-${s.id}`,
                      ok,
                      skill: "chronology",
                    });
                    audio.sfx(ok ? "correct" : "wrong");
                    commit();
                  }}
                >
                  {k.label}
                </button>
              ))}
            </div>
            {e.kind && (
              <div
                className={`cx-feedback ${e.kind === s.kind ? "right" : "wrong"}`}
              >
                {e.kind === s.kind
                  ? "Yes. "
                  : `No: it gives ${KIND.find((k) => k.id === s.kind)!.label}. `}
                {s.why}
              </div>
            )}
          </div>
        );
      })}
      {allDone && (
        <>
          <Voice who="Dr Hana Sato">
            Notice the inversions: dates that disagree with the stratigraphy are
            not errors to hide. They tell you about old wood, contamination or
            reuse. A good chronology combines them all with the sequence;
            Bayesian modelling does that formally.
          </Voice>
          <button
            className="cx-btn primary"
            onClick={() => {
              st.datingDone = true;
              go("analysis");
            }}
          >
            On to analysis
          </button>
        </>
      )}
    </div>
  );
}
