import { useEffect, useRef, useState } from "react";
import type { DigProps } from "../DigLab";
import type { EnvPanel } from "../../types";
import { audio } from "../../../engine/audio";
import { burst } from "../../../ui/juice";
import { shuffled } from "../../../ui/hooks";
import { drawText } from "../../../engine/font";
import { emitLab } from "../../events";
import { Classify, Voice } from "../common";
import { SERIES_COLOURS, SERIES_MARKS } from "../palette";

const ENV_CHOICES = [
  { id: "supports", label: "Supports" },
  { id: "contradicts", label: "Contradicts" },
  { id: "silent", label: "Cannot say" },
];
const SPATIAL_CHOICES = [
  { id: "supported", label: "Supported" },
  { id: "not-supported", label: "Not supported" },
  { id: "cannot-tell", label: "Cannot tell" },
];

/** Pixel bar chart for counts: rows of bars per column, each column its own pattern and marker. */
function Bars({ panel }: { panel: EnvPanel }) {
  const max = Math.max(...panel.rows.flatMap((r) => r.values));
  return (
    <div className="cx-lab-bars" role="table" aria-label={panel.title}>
      <div className="cx-lab-bars-legend" role="row">
        {panel.columns.map((c, i) => (
          <span
            key={c}
            role="columnheader"
            style={{ color: SERIES_COLOURS[i] }}
          >
            {SERIES_MARKS[i]} {c}
          </span>
        ))}
      </div>
      {panel.rows.map((r) => (
        <div key={r.label} className="cx-lab-bars-row" role="row">
          <div className="cx-lab-bars-label" role="rowheader">
            {r.label}
          </div>
          <div className="cx-lab-bars-cells">
            {r.values.map((v, i) => (
              <div
                key={i}
                className="cx-lab-bars-cell"
                role="cell"
                aria-label={`${panel.columns[i]}: ${v}`}
              >
                <div
                  className={`cx-lab-bar-fill p${i}`}
                  style={{
                    width: `${(v / max) * 100}%`,
                    background: SERIES_COLOURS[i],
                  }}
                />
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function RimChart({
  arc,
  answer,
  pick,
}: {
  arc: number;
  answer: number;
  pick?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const W = 200;
    const H = 120;
    ctx.fillStyle = "#efe2bc";
    ctx.fillRect(0, 0, W, H);
    const cx = W / 2;
    const cy = H - 8;
    for (let d = 6; d <= 36; d += 2) {
      const r = d * 2.6;
      ctx.fillStyle = d % 6 === 0 ? "#8a6a3a" : "#c8b088";
      for (let a = Math.PI; a <= Math.PI * 2; a += 0.004) {
        const x = Math.round(cx + Math.cos(a) * r);
        const y = Math.round(cy + Math.sin(a) * r);
        if (y >= 0) ctx.fillRect(x, y, 1, 1);
      }
      if (d % 6 === 0) drawText(ctx, `${d}`, cx + r + 2, cy - 9, "#5a3a1a");
    }
    // The rim sherd, sitting on the circle of its true diameter.
    const r = answer * 2.6;
    const half = ((arc / 2) * Math.PI) / 180;
    ctx.fillStyle = "#5a2a1a";
    for (let a = Math.PI * 1.5 - half; a <= Math.PI * 1.5 + half; a += 0.002)
      for (let t = 0; t < 4; t++)
        ctx.fillRect(
          Math.round(cx + Math.cos(a) * (r - t)),
          Math.round(cy + Math.sin(a) * (r - t)),
          1,
          1,
        );
    if (pick) {
      const pr = pick * 2.6;
      ctx.fillStyle = pick === answer ? "#2a8a3a" : "#c03030";
      for (let a = Math.PI; a <= Math.PI * 2; a += 0.004)
        ctx.fillRect(
          Math.round(cx + Math.cos(a) * pr),
          Math.round(cy + Math.sin(a) * pr),
          1,
          1,
        );
    }
  }, [arc, answer, pick]);
  return (
    <canvas
      ref={ref}
      width={200}
      height={120}
      className="cx-lab-rim"
      role="img"
      aria-label={`Rim chart: concentric circles every 2 cm, labelled every 6 cm, with the joined rim laid on it.`}
    />
  );
}

export function Analysis({ site, st, d, commit, go }: DigProps) {
  const [tab, setTab] = useState<"env" | "recon" | "spatial">("env");
  const envDone = site.env.every((e) =>
    e.statements.every((_, i) => st.env[e.id]?.[i]),
  );
  const reconDone = !!st.recon.done;
  const opened = new Set(d.units.map((u) => u.id));
  const sameAvail = site.spatial.sameAs.filter(
    (s) => st.dug.includes(s.ctx) && st.dug.includes(s.answer),
  );
  const spatialDone =
    sameAvail.every((s) => st.spatial[`same-${s.ctx}`]) &&
    site.spatial.statements.every(
      (s, i) =>
        st.spatial[`st-${i}`] || (s.needs || []).some((u) => !opened.has(u)),
    );
  return (
    <div>
      <div className="cx-lab-units" role="tablist" aria-label="Analyses">
        {(
          [
            ["env", "Environment", envDone],
            ["recon", "Reconstruction", reconDone],
            ["spatial", "Across units", spatialDone],
          ] as const
        ).map(([id, label, done]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            className={`cx-btn small ${tab === id ? "picked" : ""}`}
            onClick={() => setTab(id)}
          >
            {done ? "✓ " : ""}
            {label}
          </button>
        ))}
      </div>
      {tab === "env" &&
        site.env.map((e) => (
          <div key={e.id} className="cx-lab-env">
            <div className="cx-hub-title">{e.title}</div>
            <div className="cx-lab-label simulated-data cx-lab-small">
              <span className="cx-tag accent">□ Composite data</span> {e.label}
            </div>
            <Bars panel={e} />
            {e.statements.map((s, i) => (
              <Classify
                key={i}
                text={s.text}
                choices={ENV_CHOICES}
                truth={s.truth}
                why={s.why}
                value={st.env[e.id]?.[i]}
                onPick={(id, ok) => {
                  st.env[e.id] = { ...(st.env[e.id] || {}), [i]: id };
                  emitLab({
                    type: "judgement",
                    lab: "dig",
                    id: site.id,
                    step: `env-${e.id}-${i}`,
                    ok,
                    skill: "evidence",
                  });
                  commit();
                }}
              />
            ))}
          </div>
        ))}
      {tab === "recon" && <Recon site={site} st={st} commit={commit} />}
      {tab === "spatial" && (
        <div>
          <p className="cx-prose">{site.spatial.intro}</p>
          <table className="cx-lab-table">
            <thead>
              <tr>
                <th scope="col">Finds</th>
                {d.units.map((u) => (
                  <th scope="col" key={u.id}>
                    {u.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {site.spatial.counts.map((c) => (
                <tr key={c.label}>
                  <th scope="row">{c.label}</th>
                  {d.units.map((u) => (
                    <td key={u.id}>{c.byUnit[u.id] ?? 0}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {sameAvail.length > 0 && (
            <h3 className="cx-lab-h">Same deposit, different trench</h3>
          )}
          {sameAvail.map((s) => {
            const pick = st.spatial[`same-${s.ctx}`];
            const other = d.units.find(
              (u) => u.id === d.byId.get(s.answer)!.unit,
            )!;
            const opts = shuffled(
              other.contexts
                .filter((c) => st.dug.includes(c.id) && c.kind !== "cut")
                .map((c) => c.id),
              s.ctx,
            );
            return (
              <div key={s.ctx} className="cx-lab-find">
                <div>
                  Which context in {other.label} is the same deposit as{" "}
                  <b>{s.ctx}</b>?
                </div>
                <div className="cx-lab-row" role="group">
                  {opts.map((o) => (
                    <button
                      key={o}
                      className={`cx-btn small ${pick === o ? "picked" : ""}`}
                      aria-pressed={pick === o}
                      disabled={!!pick}
                      onClick={() => {
                        st.spatial[`same-${s.ctx}`] = o;
                        const ok = o === s.answer;
                        const r = (st.records[s.ctx] = st.records[s.ctx] || {
                          inclusions: [],
                          rels: [],
                        });
                        r.rels.push(`same:${o}`);
                        emitLab({
                          type: "judgement",
                          lab: "dig",
                          id: site.id,
                          step: `same-${s.ctx}`,
                          ok,
                          skill: "corroboration",
                        });
                        audio.sfx(ok ? "correct" : "wrong");
                        commit();
                      }}
                    >
                      {o}
                    </button>
                  ))}
                </div>
                {pick && (
                  <div
                    className={`cx-feedback ${pick === s.answer ? "right" : "wrong"}`}
                  >
                    {pick === s.answer ? "Yes. " : `No: ${s.answer}. `}
                    {s.why}
                  </div>
                )}
              </div>
            );
          })}
          <h3 className="cx-lab-h">What the pattern shows</h3>
          {site.spatial.statements.map((s, i) => {
            const missing = (s.needs || []).filter((u) => !opened.has(u));
            return (
              <Classify
                key={i}
                text={s.text}
                choices={SPATIAL_CHOICES}
                truth={s.truth}
                why={s.why}
                value={st.spatial[`st-${i}`]}
                disabled={missing.length > 0}
                disabledNote={`You did not open Unit ${missing.join(", ")}, so you have no evidence to judge this. That is what survey choices cost.`}
                onPick={(id, ok) => {
                  st.spatial[`st-${i}`] = id;
                  emitLab({
                    type: "judgement",
                    lab: "dig",
                    id: site.id,
                    step: `spatial-${i}`,
                    ok,
                    skill: "comparison",
                  });
                  commit();
                }}
              />
            );
          })}
        </div>
      )}
      {envDone && reconDone && spatialDone && (
        <div className="cx-lesson">
          Analysis complete.
          <div className="cx-lab-row">
            <button
              className="cx-btn primary"
              onClick={() => {
                st.analysisDone = true;
                go("looted");
              }}
            >
              A parcel arrives…
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Recon({ site, st, commit }: Pick<DigProps, "site" | "st" | "commit">) {
  const r = site.recon;
  const frags = shuffled(r.fragments, r.title);
  const checked =
    st.recon.picked.length > 0 && st.recon.rim !== undefined ? true : false;
  const [joined, setJoined] = useState(!!st.recon.done);
  const right =
    r.fragments
      .filter((f) => f.belongs)
      .every((f) => st.recon.picked.includes(f.id)) &&
    st.recon.picked.every(
      (id) => r.fragments.find((f) => f.id === id)?.belongs,
    );
  const toggle = (id: string) => {
    if (joined) return;
    st.recon.picked = st.recon.picked.includes(id)
      ? st.recon.picked.filter((x) => x !== id)
      : [...st.recon.picked, id];
    audio.sfx("select");
    commit();
  };
  return (
    <div>
      <div className="cx-hub-title">{r.title}</div>
      <p className="cx-prose">{r.intro}</p>
      <div
        className="cx-lab-frags"
        role="group"
        aria-label="Fragments on the finds tray"
      >
        {frags.map((f) => {
          const on = st.recon.picked.includes(f.id);
          return (
            <button
              key={f.id}
              className={`cx-btn cx-lab-frag ${on ? "picked" : ""} ${joined ? (f.belongs ? "ok" : on ? "bad" : "") : ""}`}
              aria-pressed={on}
              onClick={() => toggle(f.id)}
              disabled={joined}
            >
              {r.measure.arc ? (
                <span className="cx-lab-frag-part">{f.part}</span>
              ) : null}
              <span>{f.look}</span>
              {joined && <span className="cx-lab-small cx-muted">{f.why}</span>}
            </button>
          );
        })}
      </div>
      {!joined ? (
        <button
          className="cx-btn primary"
          disabled={!st.recon.picked.length}
          onClick={() => {
            setJoined(true);
            emitLab({
              type: "judgement",
              lab: "dig",
              id: site.id,
              step: "refit",
              ok: right,
              skill: "evidence",
            });
            audio.sfx(right ? "correct" : "wrong");
            if (right) burst();
          }}
        >
          Try the joins
        </button>
      ) : (
        <>
          <div className={`cx-feedback ${right ? "right" : "wrong"}`}>
            {right
              ? "Every join holds. "
              : "Some pieces did not belong, or some were missed: see the notes on each. "}
          </div>
          <div className="cx-lab-split">
            {r.measure.arc ? (
              <RimChart
                arc={r.measure.arc}
                answer={r.measure.answer}
                pick={st.recon.rim}
              />
            ) : (
              <div className="cx-lab-refit" aria-hidden />
            )}
            <div>
              <div className="cx-prose">{r.measure.prompt}</div>
              <div className="cx-lab-row" role="group">
                {r.measure.choices.map((c) => (
                  <button
                    key={c}
                    className={`cx-btn small ${st.recon.rim === c ? "picked" : ""}`}
                    aria-pressed={st.recon.rim === c}
                    disabled={st.recon.rim !== undefined}
                    onClick={() => {
                      st.recon.rim = c;
                      st.recon.done = true;
                      const ok = c === r.measure.answer;
                      emitLab({
                        type: "judgement",
                        lab: "dig",
                        id: site.id,
                        step: "measure",
                        ok,
                        skill: "evidence",
                      });
                      audio.sfx(ok ? "correct" : "wrong");
                      commit();
                    }}
                  >
                    {c} {r.measure.unit}
                  </button>
                ))}
              </div>
              {st.recon.rim !== undefined && (
                <div
                  className={`cx-feedback ${st.recon.rim === r.measure.answer ? "right" : "wrong"}`}
                >
                  {st.recon.rim === r.measure.answer
                    ? "Yes. "
                    : `No: ${r.measure.answer} ${r.measure.unit}. `}
                  {r.measure.why}
                </div>
              )}
              {checked && <Voice who="Dr Hana Sato">{r.result}</Voice>}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
