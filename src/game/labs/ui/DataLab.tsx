import { useEffect, useMemo, useState } from "react";
import type { Game } from "../../Game";
import type { DataStep } from "../types";
import { Panel } from "../../ui/Shell";
import { audio } from "../../engine/audio";
import { datasetById } from "../catalogue";
import { dataState } from "../progress";
import { emitLab } from "../events";
import {
  Classify,
  LabelBanner,
  Reflection,
  Sources,
  useCommit,
  Voice,
} from "./common";
import { PixelChart } from "./PixelChart";

const JUDGE = [
  { id: "true", label: "True" },
  { id: "false", label: "False" },
  { id: "cannot tell", label: "Cannot tell" },
];

export function DataLab({
  game,
  datasetId,
  onClose,
  closeLabel,
}: {
  game: Game;
  datasetId: string;
  onClose: () => void;
  closeLabel?: string;
}) {
  const ds = datasetById(datasetId) || datasetById("divergence")!;
  const commit = useCommit(game);
  const st = dataState(game.save, ds.id);
  const [state, setState] = useState<Record<string, number>>(() =>
    Object.fromEntries(ds.controls.map((c) => [c.id, c.default])),
  );
  useEffect(() => emitLab({ type: "open", lab: "data", id: ds.id }), [ds.id]);
  const plot = useMemo(() => ds.compute(state), [ds, state]);
  const steps = ds.steps;
  const i = Math.min(st.step, steps.length - 1);
  const step: DataStep = steps[i];
  const uses = new Set(step.uses || []);
  const xFormat =
    ds.id === "wrecks"
      ? (x: number) => (x < 0 ? `${-x} BC` : x > 0 ? `AD ${x}` : "0")
      : undefined;
  const set = (k: string, v: number) => {
    setState({ ...state, [k]: v });
    audio.sfx("select");
  };
  const next = () => {
    st.step = Math.min(steps.length, st.step + 1);
    audio.sfx("page");
    commit();
  };
  const itemsDone = (step.items || []).every((_, k) => st.answers[`${i}-${k}`]);
  const predicted = steps.findIndex((s) => s.kind === "predict");
  return (
    <Panel
      wide
      accent="#9be39b"
      kicker={ds.kicker}
      title={ds.title}
      onClose={onClose}
      closeLabel={closeLabel}
    >
      <div className="cx-lab">
        <LabelBanner label={ds.label} />
        <div className="cx-prompt">{ds.question}</div>
        <p className="cx-prose">{ds.summary}</p>
        <details className="cx-lab-prov">
          <summary>Provenance and licence</summary>
          <p className="cx-lab-small">{ds.provenance}</p>
          <p className="cx-lab-small">
            <b>Licence:</b> {ds.licence}
          </p>
          <p className="cx-lab-small">
            <b>Lessons:</b> {ds.lessons.join(" · ")}
          </p>
        </details>
        <div className="cx-lab-sim">
          <div className="cx-lab-sim-controls">
            <div className="cx-kicker">Controls</div>
            {ds.controls.map((c) => (
              <div
                key={c.id}
                className={`cx-lab-sim-param ${uses.has(c.id) ? "cx-lab-hl" : ""}`}
              >
                {c.kind === "toggle" ? (
                  <button
                    className={`cx-btn small ${state[c.id] ? "picked" : ""}`}
                    aria-pressed={!!state[c.id]}
                    onClick={() => set(c.id, state[c.id] ? 0 : 1)}
                  >
                    {state[c.id] ? "■" : "□"} {c.label}
                  </button>
                ) : c.kind === "select" ? (
                  <label>
                    <span>{c.label}</span>
                    <select
                      className="cx-lab-select"
                      value={state[c.id]}
                      onChange={(e) => set(c.id, Number(e.target.value))}
                    >
                      {c.options!.map((o, k) => (
                        <option key={o} value={k}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <label>
                    <span>
                      {c.label}: <b>{state[c.id]}</b>
                    </span>
                    <input
                      type="range"
                      min={c.min}
                      max={c.max}
                      step={c.step}
                      value={state[c.id]}
                      onChange={(e) =>
                        setState({ ...state, [c.id]: Number(e.target.value) })
                      }
                    />
                  </label>
                )}
                <span className="cx-lab-small cx-muted">{c.help}</span>
              </div>
            ))}
          </div>
          <div className="cx-lab-sim-out">
            <PixelChart
              title={ds.title}
              series={plot.series.map((s) => ({
                label: s.label,
                points: s.points,
                band: s.band,
                dashed: s.dashed,
              }))}
              yLabel={plot.yLabel}
              xLabel={plot.xLabel}
              log={plot.log}
              marks={plot.marks}
              xFormat={xFormat}
              height={150}
              summary={`${ds.title}: ${plot.series.map((s) => s.label).join(", ")}; ${plot.yLabel}.`}
            />
            {plot.note && (
              <div className="cx-lab-small cx-gold">{plot.note}</div>
            )}
          </div>
        </div>
        <section className="cx-lab-sim-inv" aria-label="Investigation">
          <div className="cx-steps" aria-hidden>
            {steps.map((_, k) => (
              <span key={k} className={k <= i ? "on" : ""} />
            ))}
          </div>
          <div className="cx-kicker">
            Investigation · step {i + 1} of {steps.length}: {step.title}
          </div>
          {step.who ? (
            <Voice who={step.who}>{step.text}</Voice>
          ) : (
            <p className="cx-prose">{step.text}</p>
          )}
          {uses.size > 0 && (
            <div className="cx-lab-small cx-muted">
              Use the highlighted controls.
            </div>
          )}
          {step.kind === "question" && (
            <button className="cx-btn primary" onClick={next}>
              Begin
            </button>
          )}
          {step.kind === "predict" && (
            <>
              <div
                className="cx-lab-row"
                role="group"
                aria-label="Your prediction"
              >
                {step.choices!.map((c) => (
                  <button
                    key={c}
                    className={`cx-btn small ${st.prediction === c ? "picked" : ""}`}
                    aria-pressed={st.prediction === c}
                    disabled={!!st.prediction}
                    onClick={() => {
                      st.prediction = c;
                      audio.sfx("confirm");
                      commit();
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
              {st.prediction && (
                <>
                  <div className="cx-lesson">
                    You predicted: <b>{st.prediction}</b>. {step.reveal}
                  </div>
                  <button
                    className="cx-btn primary"
                    onClick={() => {
                      emitLab({
                        type: "prediction",
                        lab: "data",
                        id: ds.id,
                        prediction: st.prediction!,
                        outcome: step.reveal || "",
                        matched: false,
                      });
                      next();
                    }}
                  >
                    Look closer
                  </button>
                </>
              )}
            </>
          )}
          {(step.kind === "explore" || step.kind === "judge") && (
            <>
              {(step.items || []).map((it, k) => (
                <Classify
                  key={`${i}-${k}`}
                  text={it.text}
                  choices={JUDGE}
                  truth={it.truth}
                  why={it.why}
                  value={st.answers[`${i}-${k}`]}
                  onPick={(id, ok) => {
                    st.answers[`${i}-${k}`] = id;
                    emitLab({
                      type: "judgement",
                      lab: "data",
                      id: ds.id,
                      step: `${i}-${k}`,
                      ok,
                      skill: ds.skill,
                    });
                    commit();
                  }}
                />
              ))}
              {itemsDone && (
                <button className="cx-btn primary" onClick={next}>
                  Next
                </button>
              )}
            </>
          )}
          {step.kind === "reflect" && (
            <>
              <Reflection
                prompt="Your answer:"
                reveal={step.reveal}
                value={st.note}
                done={st.done}
                onChange={(v) => {
                  st.note = v;
                  commit();
                }}
                onDone={() => {
                  st.done = true;
                  const items = steps.flatMap((s, k) =>
                    (s.items || []).map(
                      (it, j) => st.answers[`${k}-${j}`] === it.truth,
                    ),
                  );
                  emitLab({
                    type: "writing",
                    lab: "data",
                    id: ds.id,
                    step: "reflect",
                    text: st.note,
                  });
                  emitLab({
                    type: "complete",
                    lab: "data",
                    id: ds.id,
                    score:
                      items.filter(Boolean).length / Math.max(1, items.length),
                  });
                  commit();
                }}
              />
              {st.done && predicted >= 0 && (
                <div className="cx-lab-small cx-muted">
                  Your first prediction was &ldquo;{st.prediction}&rdquo;. Would
                  you still make it?
                </div>
              )}
            </>
          )}
        </section>
        <Sources citations={ds.citations} claims={ds.claims} />
      </div>
    </Panel>
  );
}
