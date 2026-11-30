import { useEffect, useMemo, useRef, useState } from "react";
import type {
  Context,
  CtxKind,
  Dilemma,
  Inclusion,
  Texture,
  Compaction,
} from "../../types";
import type { DigProps } from "../DigLab";
import { audio } from "../../../engine/audio";
import { burst } from "../../../ui/juice";
import {
  checkSheet,
  dig,
  excavationOver,
  pendingDilemma,
  resolveDilemma,
  sheetScore,
  status,
} from "../../dig/session";
import { shuffled } from "../../../ui/hooks";
import { emitLab } from "../../events";
import { drawSection, swatch } from "./draw";
import { Voice } from "../common";

const TEXTURES: { id: Texture; hint: string }[] = [
  { id: "sand", hint: "gritty; grains visible; will not hold a shape" },
  { id: "silty sand", hint: "gritty but smooth between the grains" },
  { id: "silt", hint: "smooth and silky; dusty when dry; not sticky" },
  { id: "clayey silt", hint: "smooth and soapy; a little sticky" },
  { id: "clay", hint: "sticky; holds a shape; takes a polish" },
  { id: "loam", hint: "a crumbly mixture of all three" },
  { id: "ash", hint: "powdery, light, in lenses" },
  { id: "rubble", hint: "mostly stones" },
  { id: "calcite", hint: "stone-hard crust, banded" },
];
const COMPACTIONS: Compaction[] = [
  "loose",
  "friable",
  "firm",
  "compact",
  "hard",
];
const KINDS: { id: CtxKind; label: string }[] = [
  { id: "topsoil", label: "topsoil" },
  { id: "layer", label: "layer (no occupation)" },
  { id: "occupation", label: "occupation deposit" },
  { id: "floor", label: "floor" },
  { id: "hearth", label: "hearth" },
  { id: "fill", label: "fill of a cut" },
  { id: "cut", label: "cut (pit, burrow, trench)" },
  { id: "structure", label: "structure (wall, kiln)" },
  { id: "collapse", label: "collapse or demolition" },
  { id: "flowstone", label: "calcite crust" },
  { id: "disturbance", label: "modern disturbance" },
  { id: "natural", label: "natural" },
];
const RELS = [
  { id: "above", label: "lay over it" },
  { id: "cuts", label: "cut into it" },
  { id: "fills", label: "filled it" },
  { id: "abuts", label: "was built or laid against it" },
];

function Section({
  unitId,
  p,
  focus,
}: {
  unitId: string;
  p: DigProps;
  focus?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const unit = p.d.units.find((u) => u.id === unitId)!;
  const W = 240;
  const H = 120;
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    drawSection(
      ctx,
      unit,
      (id) => status(unit.contexts.find((c) => c.id === id)!, unit, p.d, p.st),
      W,
      H,
      focus,
    );
  });
  return (
    <figure className="cx-lab-section">
      <canvas
        ref={ref}
        width={W}
        height={H}
        role="img"
        aria-label={`Section drawing of ${unit.label}: excavated contexts in colour, unexcavated hatched, the current surface outlined in gold.`}
      />
      <figcaption className="cx-muted cx-lab-small">
        {unit.label} · {unit.where} · {unit.size}. Colour: dug or exposed.
        Hatched: still in the ground. Red stripes: lost without record. Gold
        outline: the surface now exposed.
      </figcaption>
    </figure>
  );
}

export function Excavate(p: DigProps) {
  const { site, st, d, commit, go } = p;
  const [unit, setUnit] = useState(d.units[0].id);
  const [sheet, setSheet] = useState<string | null>(
    () => st.dug.find((id) => !st.records[id]?.checked) || null,
  );
  const [loss, setLoss] = useState<{ dug: string; lost: string[] } | null>(
    null,
  );
  const [msg, setMsg] = useState("");
  const [forced, setForced] = useState<string | null>(null);
  const forcedDl =
    forced && !st.conservation[forced]
      ? site.dilemmas.find((x) => x.id === forced) || null
      : null;
  const dilemma = pendingDilemma(site, st, d) || forcedDl;
  const over = excavationOver(site, st, d);
  const u = d.units.find((x) => x.id === unit)!;
  const exposed = u.contexts.filter((c) => status(c, u, d, st) === "visible");

  const doDig = (c: Context) => {
    setMsg("");
    const r = dig(site, st, c.id);
    if (!r.ok) {
      if (r.reason === "dilemma" && c.dilemma) {
        setForced(c.dilemma);
        audio.sfx("page");
        return;
      }
      if (r.reason === "days")
        setMsg(
          `Not enough days left for ${c.id} (${c.days} needed). It stays in the ground: preserved for a future season.`,
        );
      audio.sfx("cancel");
      return;
    }
    st.records[c.id] = st.records[c.id] || { inclusions: [], rels: [] };
    if (r.lost.length) {
      setLoss({ dug: c.id, lost: r.lost });
      audio.sfx("wrong");
      r.lost.forEach((l) =>
        emitLab({
          type: "context-loss",
          lab: "dig",
          id: site.id,
          context: l,
          cause: "mis-dig",
        }),
      );
      emitLab({
        type: "judgement",
        lab: "dig",
        id: site.id,
        step: `order-${c.id}`,
        ok: false,
        skill: "chronology",
      });
    } else {
      setLoss(null);
      audio.sfx("page");
      emitLab({
        type: "judgement",
        lab: "dig",
        id: site.id,
        step: `order-${c.id}`,
        ok: true,
        skill: "chronology",
      });
    }
    commit();
    setSheet(c.id);
  };

  if (sheet) {
    const c = d.byId.get(sheet)!;
    return <Sheet p={p} c={c} loss={loss} onClose={() => setSheet(null)} />;
  }

  return (
    <div>
      <div className="cx-lab-units" role="tablist" aria-label="Units">
        {d.units.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={unit === x.id}
            className={`cx-btn small ${unit === x.id ? "picked" : ""}`}
            onClick={() => setUnit(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="cx-lab-split">
        <Section unitId={unit} p={p} />
        <div>
          {dilemma ? (
            <DilemmaCard p={p} dl={dilemma} />
          ) : (
            <>
              <div className="cx-kicker">Exposed in plan</div>
              {exposed.length === 0 && (
                <p className="cx-muted">Nothing more to dig in {u.label}.</p>
              )}
              {exposed.map((c) => (
                <div key={c.id} className="cx-lab-plan-card">
                  {c.kind !== "cut" && (
                    <img src={swatch(c)} alt="" className="cx-lab-swatch" />
                  )}
                  <div>
                    <div>
                      <b>{c.id}</b> <span className="cx-prose">{c.plan}</span>
                    </div>
                    <button
                      className="cx-btn small"
                      onClick={() => doDig(c)}
                      disabled={c.days > d.daysLeft}
                    >
                      {c.kind === "cut"
                        ? "Record this cut"
                        : c.dilemma && !st.conservation[c.dilemma]
                          ? "Decide what to do"
                          : `Excavate and record (${c.days} day${c.days === 1 ? "" : "s"})`}
                    </button>
                  </div>
                </div>
              ))}
              {msg && <div className="cx-feedback neutral">{msg}</div>}
              {exposed.length > 1 && (
                <div className="cx-muted cx-lab-small">
                  More than one context is exposed. Which is latest? Dig that
                  first: if something later is still in the ground, your trowel
                  will drag it into the earlier deposit.
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {over && (
        <div className="cx-lesson">
          The excavation is over:{" "}
          {d.daysLeft <= 0
            ? "the season has run out."
            : "nothing more can be reached this season."}{" "}
          Whatever is left stays in the ground for whoever comes next.
          <div className="cx-lab-row">
            <button className="cx-btn primary" onClick={() => go("matrix")}>
              Build the Harris matrix
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function DilemmaCard({ p, dl }: { p: DigProps; dl: Dilemma }) {
  const { site, st, d, commit } = p;
  const [pick, setPick] = useState<string | null>(null);
  const opts = useMemo(() => shuffled(dl.options, dl.id), [dl]);
  const choose = () => {
    const o = dl.options.find((x) => x.id === pick)!;
    if (o.days > d.daysLeft) return;
    resolveDilemma(site, st, dl.id, o.id);
    emitLab({
      type: "writing",
      lab: "dig",
      id: site.id,
      step: `conservation-${dl.id}`,
      text: o.label,
    });
    audio.sfx("confirm");
    commit();
  };
  return (
    <div
      className="cx-lab-dilemma"
      role="group"
      aria-labelledby={`dl-${dl.id}`}
    >
      <div className="cx-kicker">Conservation decision</div>
      <div className="cx-hub-title" id={`dl-${dl.id}`}>
        {dl.title}
      </div>
      <p className="cx-prose">{dl.situation}</p>
      {opts.map((o) => (
        <button
          key={o.id}
          className={`cx-btn cx-option ${pick === o.id ? "picked" : ""}`}
          aria-pressed={pick === o.id}
          onClick={() => setPick(o.id)}
          disabled={o.days > d.daysLeft}
        >
          <span>
            <b>{o.label}</b>
            <br />
            <span className="cx-lab-small">
              Extra days: {o.days}. Gains: {o.gains} Loses: {o.loses}
            </span>
          </span>
        </button>
      ))}
      <div className="cx-muted cx-lab-small">{dl.principle}</div>
      <button className="cx-btn primary" disabled={!pick} onClick={choose}>
        Decide
      </button>
    </div>
  );
}

function Sheet({
  p,
  c,
  loss,
  onClose,
}: {
  p: DigProps;
  c: Context;
  loss: { dug: string; lost: string[] } | null;
  onClose: () => void;
}) {
  const { site, st, d, commit } = p;
  const rec =
    st.records[c.id] || (st.records[c.id] = { inclusions: [], rels: [] });
  const unit = d.units.find((u) => u.id === c.unit)!;
  const colours = useMemo(() => {
    const all = [
      ...new Map(
        site.units
          .flatMap((u) => u.contexts)
          .map((x) => [x.colour.name, x.colour]),
      ).values(),
    ];
    const others = shuffled(
      all.filter((x) => x.name !== c.colour.name),
      c.id,
    ).slice(0, 3);
    return shuffled([c.colour, ...others], c.id + "c");
  }, [site, c]);
  const incs = useMemo(() => {
    const pool: Inclusion[] = [
      "charcoal",
      "burnt bone",
      "animal bone",
      "shell",
      "limestone",
      "flint",
      "ochre",
      "mudbrick",
      "ash lenses",
      "pottery",
      "plant temper",
      "granite",
      "daga",
      "roots",
      "modern debris",
    ];
    const distract = shuffled(
      pool.filter((x) => !c.inclusions.includes(x)),
      c.id + "i",
    ).slice(0, Math.max(3, 7 - c.inclusions.length));
    return shuffled([...c.inclusions, ...distract], c.id + "j");
  }, [c]);
  // Contexts already dug in this unit, which could lie over, cut, fill or abut this one.
  const later = st.dug.filter(
    (id) => id !== c.id && d.byId.get(id)!.unit === c.unit && !d.lost.has(id),
  );
  const relOf = (id: string) =>
    (st.records[id]?.rels || [])
      .find((r) => r.endsWith(`:${c.id}`))
      ?.split(":")[0] || "";
  const setRel = (id: string, t: string) => {
    const r = (st.records[id] = st.records[id] || { inclusions: [], rels: [] });
    r.rels = r.rels.filter((x) => !x.endsWith(`:${c.id}`));
    if (t) r.rels.push(`${t}:${c.id}`);
    commit();
  };
  const set = (k: "colour" | "texture" | "compaction" | "kind", v: string) => {
    if (rec.checked) return;
    rec[k] = v;
    commit();
  };
  const rows = rec.checked ? checkSheet(site, st, c.id) : [];
  const check = () => {
    const r = checkSheet(site, st, c.id);
    rec.score = sheetScore(r);
    rec.checked = true;
    emitLab({
      type: "judgement",
      lab: "dig",
      id: site.id,
      step: `sheet-${c.id}`,
      ok: rec.score >= 0.67,
      skill: "evidence",
      detail: `${Math.round(rec.score * 100)}%`,
    });
    audio.sfx(rec.score >= 0.67 ? "correct" : "wrong");
    if (rec.score === 1) burst();
    commit();
  };
  const isCut = c.kind === "cut";
  const ready = isCut
    ? !!rec.kind
    : !!(rec.colour && rec.texture && rec.compaction && rec.kind);
  return (
    <div className="cx-lab-sheet">
      {loss && (
        <div className="cx-feedback wrong" role="alert">
          <b>Context lost.</b> You excavated {loss.dug} while{" "}
          {loss.lost.join(" and ")} — later, and still in the ground — lay
          across it. Your trowel cut through{" "}
          {loss.lost.length > 1 ? "them" : "it"} unrecorded:{" "}
          {loss.lost.join(", ")} {loss.lost.length > 1 ? "are" : "is"} gone, and
          any finds from {loss.lost.length > 1 ? "them" : "it"} are now bagged
          as {loss.dug}. Read the plan descriptions: a crisp edge around a
          softer, darker patch usually means a later cut.
        </div>
      )}
      <div className="cx-lab-split">
        <div>
          <div className="cx-kicker">Context record sheet · {unit.label}</div>
          <div className="cx-title" style={{ fontSize: 22 }}>
            Context {c.id}
          </div>
          {!isCut && (
            <img
              src={swatch(c, 96, 40)}
              alt={`Close-up of context ${c.id}`}
              className="cx-lab-swatch big"
            />
          )}
          <p className="cx-prose">
            <b>In plan:</b> {c.plan}
            <br />
            <b>In the hand:</b> {c.feel}
          </p>
          {c.finds.length > 0 && (
            <p className="cx-lab-small">
              <b>Finds bagged:</b> {c.finds.length}.{" "}
              {st.mixed.filter((m) => m.into === c.id).length > 0 && (
                <span className="cx-lab-bad">
                  Plus finds from a context you dug through.
                </span>
              )}
            </p>
          )}
          <Section unitId={c.unit} p={p} focus={c.id} />
        </div>
        <div className="cx-lab-form">
          {!isCut && (
            <>
              <fieldset>
                <legend>Colour</legend>
                {colours.map((col) => (
                  <button
                    key={col.name}
                    className={`cx-btn small cx-lab-chip ${rec.colour === col.name ? "picked" : ""}`}
                    aria-pressed={rec.colour === col.name}
                    onClick={() => set("colour", col.name)}
                    disabled={rec.checked}
                  >
                    <span
                      className="cx-lab-chip-sw"
                      style={{ background: col.hex }}
                      aria-hidden
                    />
                    {col.name}
                    {col.munsell ? (
                      <span className="cx-muted"> {col.munsell}</span>
                    ) : null}
                  </button>
                ))}
              </fieldset>
              <fieldset>
                <legend>Texture (feel test)</legend>
                <select
                  className="cx-lab-select"
                  value={rec.texture || ""}
                  onChange={(e) => set("texture", e.target.value)}
                  disabled={rec.checked}
                  aria-label="Texture"
                >
                  <option value="">Choose…</option>
                  {TEXTURES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.id}: {t.hint}
                    </option>
                  ))}
                </select>
              </fieldset>
              <fieldset>
                <legend>Compaction</legend>
                {COMPACTIONS.map((k) => (
                  <button
                    key={k}
                    className={`cx-btn small ${rec.compaction === k ? "picked" : ""}`}
                    aria-pressed={rec.compaction === k}
                    onClick={() => set("compaction", k)}
                    disabled={rec.checked}
                  >
                    {k}
                  </button>
                ))}
              </fieldset>
              <fieldset>
                <legend>Inclusions (tick all you can see)</legend>
                {incs.map((k) => {
                  const on = rec.inclusions.includes(k);
                  return (
                    <button
                      key={k}
                      className={`cx-btn small ${on ? "picked" : ""}`}
                      aria-pressed={on}
                      disabled={rec.checked}
                      onClick={() => {
                        rec.inclusions = on
                          ? rec.inclusions.filter((x) => x !== k)
                          : [...rec.inclusions, k];
                        commit();
                      }}
                    >
                      {on ? "■ " : "□ "}
                      {k}
                    </button>
                  );
                })}
              </fieldset>
            </>
          )}
          <fieldset>
            <legend>Interpretation</legend>
            <select
              className="cx-lab-select"
              value={rec.kind || ""}
              onChange={(e) => set("kind", e.target.value)}
              disabled={rec.checked}
              aria-label="What kind of context is this?"
            >
              <option value="">What is it?</option>
              {KINDS.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.label}
                </option>
              ))}
            </select>
          </fieldset>
          <fieldset>
            <legend>
              Relations: how did the contexts you already dug relate to {c.id}?
            </legend>
            {later.length === 0 && (
              <div className="cx-muted cx-lab-small">
                Nothing dug above it yet in this unit.
              </div>
            )}
            {later.map((id) => (
              <label key={id} className="cx-lab-rel">
                <span>
                  <b>{id}</b>
                </span>
                <select
                  className="cx-lab-select"
                  value={relOf(id)}
                  onChange={(e) => setRel(id, e.target.value)}
                  disabled={rec.checked}
                  aria-label={`How ${id} relates to ${c.id}`}
                >
                  <option value="">no direct contact</option>
                  {RELS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {id} {r.label}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </fieldset>
          {!rec.checked ? (
            <button
              className="cx-btn primary"
              disabled={!ready}
              onClick={check}
            >
              Hand the sheet to Dr Sato
            </button>
          ) : (
            <div className="cx-lab-check">
              <table className="cx-lab-table">
                <thead>
                  <tr>
                    <th scope="col">Field</th>
                    <th scope="col">Yours</th>
                    <th scope="col">Sato</th>
                    <th scope="col">
                      <span className="cx-sr">Result</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.field} className={r.ok ? "ok" : "bad"}>
                      <th scope="row">{r.field}</th>
                      <td>{r.yours}</td>
                      <td>{r.truth}</td>
                      <td>{r.ok ? "✓ right" : "✗ check"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Voice who="Dr Hana Sato">
                {c.note.startsWith(c.name) ? null : <b>{c.name}. </b>}
                {c.note}
              </Voice>
              <button className="cx-btn primary" onClick={onClose} autoFocus>
                Back to the trench
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
