import { useEffect, useMemo, useRef, useState } from "react";
import type { Game } from "../../Game";
import type { DigSite } from "../types";
import { Panel } from "../../ui/Shell";
import { audio } from "../../engine/audio";
import { digState, freshDig, labsSave, type DigState } from "../progress";
import { siteById } from "../catalogue";
import { derive, unlock, type Derived } from "../dig/session";
import { STAGES, type Stage, calibrationScore } from "../dig/strat";
import { emitLab } from "../events";
import { LabelBanner, Sources, Tabs, useCommit, Voice } from "./common";
import { drawSurvey } from "./dig/draw";
import { Excavate } from "./dig/Excavate";
import { Matrix } from "./dig/Matrix";
import { Finds } from "./dig/Finds";
import { Dating } from "./dig/Dating";
import { Analysis } from "./dig/Analysis";
import { Looted, Interpret } from "./dig/Write";

export interface DigProps {
  game: Game;
  site: DigSite;
  st: DigState;
  d: Derived;
  commit: () => void;
  go: (s: Stage) => void;
}

const STAGE_LABEL: Record<Stage, string> = {
  brief: "Brief",
  survey: "Survey",
  excavate: "Excavate",
  matrix: "Matrix",
  finds: "Finds",
  dating: "Dating",
  analysis: "Analysis",
  looted: "Looted find",
  interpret: "Write-up",
  report: "Report",
};

export function DigLab({
  game,
  siteId,
  onClose,
  closeLabel,
}: {
  game: Game;
  siteId: string;
  onClose: () => void;
  closeLabel?: string;
}) {
  const site = siteById(siteId) || siteById("shelter")!;
  const commit = useCommit(game);
  const st = digState(game.save, site.id);
  const d = derive(site, st);
  const [tab, setTab] = useState<Stage>(
    STAGES[Math.min(st.stage, STAGES.length - 1)],
  );
  const body = useRef<HTMLDivElement>(null);
  useEffect(
    () => emitLab({ type: "open", lab: "dig", id: site.id }),
    [site.id],
  );

  const go = (s: Stage) => {
    unlock(st, s);
    emitLab({ type: "stage", lab: "dig", id: site.id, stage: s });
    commit();
    setTab(s);
    audio.sfx("page");
    body.current?.closest(".cx-body")?.scrollTo({ top: 0 });
  };
  const props: DigProps = { game, site, st, d, commit, go };
  const done = (s: Stage) =>
    STAGES.indexOf(s) < st.stage || (s === "report" && !!st.done);

  return (
    <Panel
      wide
      accent="#d8a060"
      kicker={site.kicker}
      title={site.title}
      onClose={onClose}
      closeLabel={closeLabel}
    >
      <div ref={body} className="cx-lab">
        <Tabs<Stage>
          label="Stages of the dig"
          value={tab}
          onChange={setTab}
          tabs={STAGES.map((s, i) => ({
            id: s,
            label: STAGE_LABEL[s],
            locked: i > st.stage,
            done: done(s),
          }))}
        />
        <div className="cx-lab-status">
          <span>
            <b>{Math.max(0, d.daysLeft)}</b> of {site.season} days left
          </span>
          <span>
            Units: <b>{d.units.map((u) => u.id).join(", ")}</b>
          </span>
          <span>
            Contexts dug: <b>{st.dug.length}</b>
            {d.lost.size > 0 && (
              <span className="cx-lab-bad">
                {" "}
                · lost without record: {d.lost.size}
              </span>
            )}
          </span>
        </div>
        {tab === "brief" && <Brief {...props} />}
        {tab === "survey" && <Survey {...props} />}
        {tab === "excavate" && <Excavate {...props} />}
        {tab === "matrix" && <Matrix {...props} />}
        {tab === "finds" && <Finds {...props} />}
        {tab === "dating" && <Dating {...props} />}
        {tab === "analysis" && <Analysis {...props} />}
        {tab === "looted" && <Looted {...props} />}
        {tab === "interpret" && <Interpret {...props} />}
        {tab === "report" && <Report {...props} />}
      </div>
    </Panel>
  );
}

function Brief({ site, go, st }: DigProps) {
  return (
    <div className="cx-lab-brief">
      <LabelBanner label={site.label} />
      <div className="cx-lab-hero">
        <div>
          <div className="cx-kicker">{site.place}</div>
          <div className="cx-muted">{site.period}</div>
          <p className="cx-prose">{site.summary}</p>
          <Voice who="Dr Hana Sato">
            Rule one: the trowel is a delete key. Everything you dig, you
            destroy, so the record is the only thing that survives. Rule two:
            dig the latest thing first. Rule three: no find means anything
            without its context. Off you go.
          </Voice>
        </div>
      </div>
      <ol className="cx-lab-plan">
        <li>
          <b>Survey</b> the ground and choose where to dig.
        </li>
        <li>
          <b>Excavate</b> context by context, recording each layer, and decide
          what to leave in the ground.
        </li>
        <li>
          Build the <b>Harris matrix</b>, classify the <b>finds</b>, and{" "}
          <b>date</b> the sequence honestly.
        </li>
        <li>
          <b>Analyse</b> environment, a broken object and the pattern across
          units; meet a <b>looted find</b>; write up competing interpretations
          with calibrated certainty.
        </li>
      </ol>
      <Sources citations={site.citations} claims={site.claims} />
      <div className="cx-lab-row" style={{ marginTop: 12 }}>
        <button
          className="cx-btn primary"
          onClick={() => go("survey")}
          autoFocus
        >
          {st.stage > 0 ? "Back to the survey" : "Begin the season"}{" "}
          <span className="cx-muted">↵</span>
        </button>
      </div>
    </div>
  );
}

const LAYERS = [
  { id: "surface", label: "Surface collection", key: "surface" as const },
  { id: "topo", label: "Topographic survey", key: "topo" as const },
  { id: "geophys", label: "Geophysics", key: "geophys" as const },
];

function Survey({ site, st, d, commit, go }: DigProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const W = 320;
  const H = 180;
  const layers = {
    surface: st.layers.includes("surface") || site.survey.cost.surface === 0,
    topo: st.layers.includes("topo"),
    geophys: st.layers.includes("geophys"),
  };
  const [sel, setSel] = useState<string | null>(null);
  const locked = !!st.surveyDone;
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (ctx) drawSurvey(ctx, site.survey.map, layers, W, H);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [site, st.layers.join()]);
  const buy = (id: string, cost: number) => {
    if (st.layers.includes(id) || locked) return;
    if (cost > d.daysLeft) return;
    st.layers.push(id);
    st.days += cost;
    audio.sfx("select");
    commit();
  };
  const toggle = (id: string) => {
    if (locked) return;
    const i = st.opened.indexOf(id);
    if (i >= 0) st.opened.splice(i, 1);
    else if (st.opened.length < site.survey.pick) st.opened.push(id);
    audio.sfx("select");
    commit();
  };
  const cand = site.survey.candidates.find((c) => c.id === sel);
  const confirm = () => {
    st.surveyDone = true;
    const value = st.opened.reduce(
      (a, id) =>
        a + (site.survey.candidates.find((c) => c.id === id)?.value || 0),
      0,
    );
    emitLab({
      type: "judgement",
      lab: "dig",
      id: site.id,
      step: "survey",
      ok: value >= 4,
      skill: "evidence",
      detail: `opened ${st.opened.join(",")}`,
    });
    go("excavate");
  };
  return (
    <div className="cx-lab-survey">
      <p className="cx-prose">{site.survey.intro}</p>
      <div className="cx-lab-layers" role="group" aria-label="Survey methods">
        {LAYERS.map((l) => {
          const cost = site.survey.cost[l.key];
          const has = layers[l.key];
          return (
            <button
              key={l.id}
              className={`cx-btn small ${has ? "picked" : ""}`}
              aria-pressed={has}
              disabled={has || locked || cost > d.daysLeft}
              onClick={() => buy(l.id, cost)}
            >
              {has ? "✓ " : ""}
              {l.label}{" "}
              {cost ? `(${cost} day${cost > 1 ? "s" : ""})` : "(free)"}
            </button>
          );
        })}
      </div>
      <div className="cx-lab-map">
        <canvas
          ref={ref}
          width={W}
          height={H}
          role="img"
          aria-label="Survey map of the site with the survey layers you have bought"
        />
        {site.survey.candidates.map((c) => (
          <button
            key={c.id}
            className={`cx-lab-pin ${st.opened.includes(c.id) ? "on" : ""} ${sel === c.id ? "sel" : ""}`}
            style={{ left: `${c.x * 100}%`, top: `${c.y * 100}%` }}
            aria-pressed={st.opened.includes(c.id)}
            aria-label={`Candidate ${c.id}: ${c.label}${st.opened.includes(c.id) ? " (chosen)" : ""}`}
            onClick={() => setSel(c.id)}
          >
            {c.id}
          </button>
        ))}
        <div
          className="cx-lab-pin fixed"
          style={{ left: "50%", top: "50%" }}
          aria-hidden
        >
          A
        </div>
      </div>
      <div className="cx-muted cx-lab-small">
        Unit A is the supervisor&apos;s trench. Map key:{" "}
        <span className="cx-gold">orange dots</span> surface finds; brown lines
        contours; dark dithering high readings, pale dithering low readings.
      </div>
      {cand && (
        <div className="cx-lab-card">
          <div className="cx-hub-title">
            {cand.id} · {cand.label}
          </div>
          <dl className="cx-lab-dl">
            <dt>Surface</dt>
            <dd>
              {layers.surface ? (
                cand.surface
              ) : (
                <i className="cx-muted">Not collected.</i>
              )}
            </dd>
            <dt>Topography</dt>
            <dd>
              {layers.topo ? (
                cand.topo
              ) : (
                <i className="cx-muted">Not surveyed.</i>
              )}
            </dd>
            <dt>Geophysics</dt>
            <dd>
              {layers.geophys ? (
                cand.geophys
              ) : (
                <i className="cx-muted">Not surveyed.</i>
              )}
            </dd>
            {locked && st.opened.includes(cand.id) && (
              <>
                <dt>Verdict</dt>
                <dd className="cx-gold">{cand.verdict}</dd>
              </>
            )}
          </dl>
          {!locked && (
            <button
              className={`cx-btn ${st.opened.includes(cand.id) ? "" : "primary"}`}
              onClick={() => toggle(cand.id)}
              disabled={
                !st.opened.includes(cand.id) &&
                st.opened.length >= site.survey.pick
              }
            >
              {st.opened.includes(cand.id)
                ? `Don't open ${cand.id}`
                : `Open a unit at ${cand.id}`}
            </button>
          )}
        </div>
      )}
      {!locked && (
        <div className="cx-lab-row" style={{ marginTop: 10 }}>
          <span>
            Chosen: <b>{st.opened.join(", ") || "none"}</b> ({st.opened.length}/
            {site.survey.pick})
          </span>
          <button
            className="cx-btn primary"
            disabled={st.opened.length !== site.survey.pick}
            onClick={confirm}
          >
            Start digging
          </button>
        </div>
      )}
      {locked && (
        <div className="cx-lab-row">
          <button className="cx-btn primary" onClick={() => go("excavate")}>
            To the trenches
          </button>
        </div>
      )}
    </div>
  );
}

export function digScore(
  site: DigSite,
  st: DigState,
): { parts: [string, number][]; total: number } {
  const recs = Object.values(st.records).filter((r) => r.checked);
  const rec = recs.length
    ? recs.reduce((a, r) => a + (r.score || 0), 0) / recs.length
    : 0;
  const finds = Object.values(st.finds);
  const dated = Object.values(st.dates);
  const calib = site.interpretation.options.map((o) =>
    calibrationScore(st.interp.certainty[o.id] ?? 50, o.band),
  );
  const parts: [string, number][] = [
    ["Record sheets", rec],
    ["Harris matrix", st.matrix?.score ?? 0],
    [
      "Finds",
      finds.length ? finds.filter((f) => f.ok).length / finds.length : 0,
    ],
    [
      "Dating",
      dated.length ? dated.filter((x) => x.ok).length / dated.length : 0,
    ],
    [
      "Calibrated interpretation",
      calib.reduce((a, b) => a + b, 0) / calib.length,
    ],
    ["Context kept intact", Math.max(0, 1 - st.mixed.length * 0.25)],
  ];
  return { parts, total: parts.reduce((a, [, v]) => a + v, 0) / parts.length };
}

function Report({ game, site, st, d, commit, go }: DigProps) {
  const { parts, total } = useMemo(() => digScore(site, st), [site, st]);
  useEffect(() => {
    if (!st.done) {
      st.done = true;
      st.score = total;
      emitLab({ type: "complete", lab: "dig", id: site.id, score: total });
      commit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const verdict =
    total >= 0.8
      ? "That is a site report I would sign. You dug in order, you said what you did not know, and you left something for the next person."
      : total >= 0.6
        ? "Solid. A few contexts I would argue with, but the sequence stands and your certainty was honest."
        : "Messy, but instructive. Read where the record went wrong: that is what a second season is for.";
  const reset = () => {
    if (
      typeof window !== "undefined" &&
      !window.confirm(
        "Start this site again? Your record for it will be cleared.",
      )
    )
      return;
    labsSave(game.save).dig[site.id] = freshDig();
    commit();
    go("brief");
  };
  return (
    <div>
      <div className="cx-sum-grid">
        {parts.map(([k, v]) => (
          <div className="cx-sum-tile" key={k}>
            <div className="v">{Math.round(v * 100)}%</div>
            <div className="k">{k}</div>
          </div>
        ))}
      </div>
      <Voice who="Dr Hana Sato">{verdict}</Voice>
      <h3 className="cx-lab-h">Decisions in the ground</h3>
      <ul>
        {st.opened.map((id) => {
          const c = site.survey.candidates.find((x) => x.id === id)!;
          return (
            <li key={id}>
              Unit {id} ({c.label}):{" "}
              <span className="cx-muted">{c.verdict}</span>
            </li>
          );
        })}
        {site.dilemmas.map((dl) => {
          const o = dl.options.find((x) => x.id === st.conservation[dl.id]);
          return (
            <li key={dl.id}>
              {dl.title}:{" "}
              {o ? (
                <>
                  {o.label}. <span className="cx-muted">{o.consequence}</span>
                </>
              ) : (
                <span className="cx-muted">never reached.</span>
              )}
            </li>
          );
        })}
        {st.mixed.length > 0 && (
          <li className="cx-lab-bad">
            Lost without record:{" "}
            {st.mixed
              .map((m) => `${m.lost} (dug through while excavating ${m.into})`)
              .join("; ")}
            .
          </li>
        )}
        {d.daysLeft > 0 && <li>Days unused: {d.daysLeft}.</li>}
      </ul>
      <Sources citations={site.citations} claims={site.claims} />
      <div className="cx-lab-row" style={{ marginTop: 12 }}>
        <button className="cx-btn" onClick={reset}>
          Start this site again
        </button>
      </div>
    </div>
  );
}
