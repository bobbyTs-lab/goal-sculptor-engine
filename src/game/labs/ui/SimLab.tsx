import { useEffect, useMemo, useState } from "react";
import type { Game } from "../../Game";
import type { SimModel, SimPreset, SimRun, SimStep } from "../types";
import { Panel } from "../../ui/Shell";
import { audio } from "../../engine/audio";
import { modelById } from "../catalogue";
import { simState } from "../progress";
import { emitLab } from "../events";
import { LabelBanner, Sources, StatusTag, useCommit, Voice } from "./common";
import { PixelChart, type ChartSeries } from "./PixelChart";

const FOUR = [
  {
    id: "occurred",
    label: "What occurred",
    glyph: "■",
    note: "The historical record, as far as it is known.",
  },
  {
    id: "model",
    label: "The model",
    glyph: "△",
    note: "A simplified explanation, written as rules.",
  },
  {
    id: "counter",
    label: "Counterfactuals",
    glyph: "◇",
    note: "Plausible worlds that did not happen.",
  },
  {
    id: "assume",
    label: "Assumptions",
    glyph: "?",
    note: "What the model takes on trust.",
  },
] as const;

function shortCite(m: SimModel, key: string): string {
  const c = m.citations.find((x) => x.key === key);
  if (!c) return key;
  const names = c.author
    .replace(/ et al\.?|\(.*?\)/g, "")
    .split(/,| and /)[0]
    .trim()
    .split(" ");
  return `${names[names.length - 1].replace(/\.$/, "")}${/et al|,| and /.test(c.author) ? " et al." : ""} ${c.year}`;
}

function differs(
  a: Record<string, number>,
  b: Record<string, number>,
): string[] {
  return Object.keys(a).filter(
    (k) => Math.abs((a[k] ?? 0) - (b[k] ?? 0)) > 1e-9,
  );
}

function regionRuns(
  m: SimModel,
  p: SimPreset | undefined,
): Record<string, SimRun> | undefined {
  if (!p?.regions) return undefined;
  return Object.fromEntries(
    Object.entries(p.regions).map(([k, v]) => [k, m.run(v)]),
  );
}

export function SimLab({
  game,
  modelId,
  onClose,
  closeLabel,
}: {
  game: Game;
  modelId: string;
  onClose: () => void;
  closeLabel?: string;
}) {
  const m = modelById(modelId) || modelById("grain")!;
  const commit = useCommit(game);
  const st = simState(game.save, m.id);
  const [values, setValues] = useState<Record<string, number>>({
    ...m.defaults,
  });
  const [presetId, setPresetId] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => emitLab({ type: "open", lab: "sim", id: m.id }), [m.id]);
  const preset = m.presets.find((p) => p.id === presetId);
  const run = useMemo(() => m.run(values), [m, values]);
  const changed = differs(values, preset ? preset.values : m.defaults);
  const regions = changed.length === 0 ? regionRuns(m, preset) : undefined;
  const isMonthly = m.id === "grain";
  const xFormat = isMonthly ? (x: number) => `${x + 1}` : undefined;

  const load = (p: SimPreset) => {
    setPresetId(p.id);
    setValues({ ...p.values });
    st.runs += 1;
    audio.sfx("select");
    commit();
  };
  const set = (k: string, v: number) => setValues({ ...values, [k]: v });

  const factResults = m.occurred.map((f) => ({
    f,
    r: f.test({ current: run, values, regions }),
  }));

  return (
    <Panel
      wide
      accent="#7cc6fe"
      kicker={m.kicker}
      title={m.title}
      onClose={onClose}
      closeLabel={closeLabel}
    >
      <div className="cx-lab">
        <LabelBanner label={m.label} />
        <p className="cx-prose">{m.summary}</p>
        <div
          className="cx-lab-four"
          role="group"
          aria-label="Four things this model keeps apart"
        >
          {FOUR.map((f) => (
            <button
              key={f.id}
              className={`cx-lab-four-card ${f.id} ${open === f.id ? "on" : ""}`}
              aria-expanded={open === f.id}
              onClick={() => setOpen(open === f.id ? null : f.id)}
            >
              <span className="cx-lab-four-glyph" aria-hidden>
                {f.glyph}
              </span>
              <span className="cx-lab-four-label">{f.label}</span>
              <span className="cx-lab-small cx-muted">{f.note}</span>
            </button>
          ))}
        </div>
        {open === "occurred" && (
          <div className="cx-lab-four-body occurred">
            <ul>
              {m.occurred.map((f) => (
                <li key={f.id}>
                  <StatusTag status={f.status} /> {f.text}{" "}
                  <span className="cx-muted">
                    ({f.cites.map((k) => shortCite(m, k)).join("; ")})
                  </span>
                </li>
              ))}
            </ul>
            {m.record && (
              <>
                <PixelChart
                  title={m.record.title}
                  series={m.record.series.map((s) => ({
                    label: s.label,
                    points: s.points,
                  }))}
                  xLabel="year"
                  height={120}
                />
                <div className="cx-muted cx-lab-small">{m.record.note}</div>
              </>
            )}
          </div>
        )}
        {open === "model" && (
          <ol className="cx-lab-four-body model">
            {m.model.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        )}
        {open === "counter" && (
          <ul className="cx-lab-four-body counter">
            {m.counterfactuals.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        {open === "assume" && (
          <ul className="cx-lab-four-body assume">
            {m.assumptions.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <div className="cx-lab-sim">
          <div className="cx-lab-sim-controls">
            <div className="cx-kicker">Interpretations</div>
            <div className="cx-lab-sim-presets">
              {m.presets.map((p) => (
                <button
                  key={p.id}
                  className={`cx-btn small ${presetId === p.id ? "picked" : ""}`}
                  aria-pressed={presetId === p.id}
                  onClick={() => load(p)}
                  title={p.school}
                >
                  {p.label}
                </button>
              ))}
            </div>
            {preset && (
              <div className="cx-lab-small cx-muted">{preset.school}</div>
            )}
            <div className="cx-kicker" style={{ marginTop: 10 }}>
              Levers
            </div>
            {m.params.map((p) => (
              <label key={p.id} className="cx-lab-sim-param" title={p.help}>
                <span>
                  {p.label}:{" "}
                  <b>
                    {p.options
                      ? p.options[Math.round(values[p.id])]
                      : `${values[p.id]}${p.unit && p.unit !== "index" ? ` ${p.unit}` : ""}`}
                  </b>
                  {changed.includes(p.id) && (
                    <span className="cx-tag cx-lab-cf">changed</span>
                  )}
                </span>
                <input
                  type="range"
                  min={p.min}
                  max={p.max}
                  step={p.step}
                  value={values[p.id]}
                  onChange={(e) => set(p.id, Number(e.target.value))}
                  aria-valuetext={
                    p.options
                      ? p.options[Math.round(values[p.id])]
                      : `${values[p.id]} ${p.unit || ""}`
                  }
                />
                <span className="cx-lab-small cx-muted">{p.help}</span>
              </label>
            ))}
          </div>
          <div className="cx-lab-sim-out">
            {changed.length > 0 && (
              <div
                className="cx-lab-four-body counter cx-lab-small"
                role="status"
              >
                <b>◇ Counterfactual world.</b> You changed{" "}
                {changed
                  .map((k) =>
                    m.params.find((p) => p.id === k)?.label.toLowerCase(),
                  )
                  .join(", ")}{" "}
                from {preset ? `the ${preset.label} preset` : "the defaults"}.
                Treat the result as a thought experiment.
              </div>
            )}
            {m.charts.map((c) => {
              let series: ChartSeries[];
              if (regions && m.regionLabels) {
                const rid = c.regionSeries || c.series[0];
                series = Object.entries(regions).map(([k, r]) => ({
                  label: `${m.regionLabels![k] || k}: ${r.series.find((s) => s.id === rid)!.label.toLowerCase()}`,
                  points: r.x.map(
                    (x, i) =>
                      [x, r.series.find((s) => s.id === rid)!.y[i]] as [
                        number,
                        number,
                      ],
                  ),
                }));
              } else {
                series = c.series.map((id) => {
                  const s = run.series.find((x) => x.id === id)!;
                  return {
                    label: s.label,
                    points: run.x.map(
                      (x, i) => [x, s.y[i]] as [number, number],
                    ),
                    dashed: id === "market",
                  };
                });
              }
              return (
                <PixelChart
                  key={c.title}
                  title={
                    c.title +
                    (regions ? " (regions under this interpretation)" : "")
                  }
                  series={series}
                  yLabel={c.yLabel}
                  yMin={c.yMin}
                  yMax={c.yMax}
                  xLabel={isMonthly ? "month after the harvest" : "year"}
                  xFormat={xFormat}
                  height={130}
                />
              );
            })}
            <div className="cx-lab-sim-score">
              <div className="cx-kicker">Compare with what occurred</div>
              <ul>
                {factResults.map(({ f, r }) => (
                  <li
                    key={f.id}
                    className={r === true ? "ok" : r === false ? "bad" : ""}
                  >
                    <b>
                      {r === true
                        ? "✓ consistent"
                        : r === false
                          ? "✗ inconsistent"
                          : "— model cannot say"}
                    </b>{" "}
                    {f.text}
                  </li>
                ))}
              </ul>
              <div className="cx-lab-small cx-muted">
                Consistency is not proof: a model can fit the facts for the
                wrong reasons.
              </div>
            </div>
          </div>
        </div>
        <Investigation
          m={m}
          st={st}
          commit={commit}
          load={load}
          values={values}
        />
        <Sources citations={m.citations} />
      </div>
    </Panel>
  );
}

function Investigation({
  m,
  st,
  commit,
  load,
}: {
  m: SimModel;
  st: ReturnType<typeof simState>;
  commit: () => void;
  load: (p: SimPreset) => void;
  values: Record<string, number>;
}) {
  const steps = m.investigation;
  const i = Math.min(st.step, steps.length - 1);
  const s: SimStep = steps[i];
  const next = () => {
    st.step = Math.min(steps.length, st.step + 1);
    audio.sfx("page");
    commit();
  };
  const preset = s.preset
    ? m.presets.find((p) => p.id === s.preset)
    : undefined;
  const predictTruth = (): string | null => {
    if (s.kind !== "predict" || !preset) return null;
    if (s.judge) return s.judge(m.run, preset);
    const scored = s.choices!.map((c) => ({
      id: c.id,
      v: m.run({ ...preset.values, ...c.apply }).stats[s.metric!],
    }));
    scored.sort((a, b) => (s.goal === "min" ? a.v - b.v : b.v - a.v));
    return scored[0].id;
  };
  const truth = predictTruth();
  return (
    <section className="cx-lab-sim-inv" aria-label="Guided investigation">
      <div className="cx-steps" aria-hidden>
        {steps.map((_, k) => (
          <span key={k} className={k <= i ? "on" : ""} />
        ))}
      </div>
      <div className="cx-kicker">
        Investigation · step {i + 1} of {steps.length}: {s.title}
      </div>
      {s.who ? (
        <Voice who={s.who}>{s.text}</Voice>
      ) : (
        <p className="cx-prose">{s.text}</p>
      )}
      {s.kind === "question" && (
        <button className="cx-btn primary" onClick={next}>
          Investigate
        </button>
      )}
      {s.kind === "predict" && (
        <div>
          <div className="cx-lab-row" role="group" aria-label="Your prediction">
            {s.choices!.map((c) => (
              <button
                key={c.id}
                className={`cx-btn small ${st.prediction === c.id ? "picked" : ""}`}
                aria-pressed={st.prediction === c.id}
                disabled={!!st.prediction}
                onClick={() => {
                  st.prediction = c.id;
                  st.matched = c.id === truth;
                  emitLab({
                    type: "prediction",
                    lab: "sim",
                    id: m.id,
                    prediction: c.text,
                    outcome: s.choices!.find((x) => x.id === truth)!.text,
                    matched: c.id === truth,
                  });
                  audio.sfx("confirm");
                  commit();
                }}
              >
                {c.text}
              </button>
            ))}
          </div>
          {st.prediction && (
            <>
              <div className={`cx-feedback ${st.matched ? "right" : "wrong"}`}>
                {st.matched
                  ? "Your prediction matches the model. "
                  : "The model disagrees with you. "}
                The model says:{" "}
                <b>{s.choices!.find((x) => x.id === truth)!.text}</b>. Try each
                lever yourself to see why
                {s.metric
                  ? ` (${s.choices!.map((c) => `${c.text.toLowerCase()}: ${m.run({ ...preset!.values, ...c.apply }).stats[s.metric!]}`).join("; ")})`
                  : ""}
                .
              </div>
              <button className="cx-btn primary" onClick={next}>
                Next
              </button>
            </>
          )}
        </div>
      )}
      {s.kind === "run" && preset && (
        <div className="cx-lab-row">
          <button className="cx-btn" onClick={() => load(preset)}>
            Load: {preset.label}
          </button>
          <button className="cx-btn primary" onClick={next}>
            I have checked the scorecard
          </button>
        </div>
      )}
      {s.kind === "compare" && (
        <div className="cx-lab-row">
          {(s.presets || []).map((id) => {
            const p = m.presets.find((x) => x.id === id)!;
            return (
              <button key={id} className="cx-btn" onClick={() => load(p)}>
                Load: {p.label}
              </button>
            );
          })}
          <button className="cx-btn primary" onClick={next}>
            Next
          </button>
        </div>
      )}
      {s.kind === "reflect" && (
        <div>
          {s.limits!.map((l) => {
            const on = st.limits.includes(l.id);
            return (
              <div key={l.id}>
                <button
                  className={`cx-btn cx-option ${on ? "picked" : ""}`}
                  aria-pressed={on}
                  onClick={() => {
                    if (!on) st.limits.push(l.id);
                    audio.sfx("select");
                    commit();
                  }}
                >
                  {l.text}
                </button>
                {on && <div className="cx-feedback neutral">{l.response}</div>}
              </div>
            );
          })}
          <label className="cx-lab-small" htmlFor={`note-${m.id}`}>
            Your own note on the model&apos;s limits (optional):
          </label>
          <textarea
            id={`note-${m.id}`}
            className="cx-input"
            rows={2}
            value={st.note}
            onChange={(e) => {
              st.note = e.target.value;
              commit();
            }}
          />
          <div className="cx-lab-row">
            <button
              className="cx-btn primary"
              disabled={st.limits.length === 0}
              onClick={() => {
                st.done = true;
                if (st.note.trim())
                  emitLab({
                    type: "writing",
                    lab: "sim",
                    id: m.id,
                    step: "limits",
                    text: st.note,
                  });
                emitLab({
                  type: "complete",
                  lab: "sim",
                  id: m.id,
                  score: st.matched ? 1 : 0.6,
                });
                audio.sfx("discover");
                commit();
              }}
            >
              {st.done
                ? "Investigation complete ✓"
                : "Finish the investigation"}
            </button>
            {i > 0 && (
              <button
                className="cx-btn small"
                onClick={() => {
                  st.step = 0;
                  st.prediction = undefined;
                  st.limits = [];
                  commit();
                }}
              >
                Start again
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
