import { useMemo } from "react";
import type { DigProps } from "../DigLab";
import type { Find, TypeDef } from "../../types";
import { yearLabel } from "../../dig/format";
import { recoveredFinds } from "../../dig/session";
import { audio } from "../../../engine/audio";
import { emitLab } from "../../events";
import { Voice } from "../common";

const MATERIALS = [
  "stone",
  "bone",
  "antler",
  "shell",
  "pottery",
  "clay",
  "metal",
  "glass",
  "ivory",
  "soapstone",
];
const STATUS = [
  { id: "in place", label: "in place" },
  { id: "residual", label: "residual (older)" },
  { id: "intrusive", label: "intrusive (younger)" },
];

const truthStatus = (f: Find, mixed: boolean) =>
  mixed || f.intrusive ? "intrusive" : f.residual ? "residual" : "in place";

export function Finds({ site, st, commit, go }: DigProps) {
  const finds = useMemo(() => recoveredFinds(site, st), [site, st]);
  const types = site.types;
  const typeOf = (id: string) => types.find((t) => t.id === id);
  const checked = !!st.findsDone;
  const groups = [...new Set(finds.map((f) => f.recordedIn))];
  const entry = (id: string) => (st.finds[id] = st.finds[id] || {});
  const set = (
    id: string,
    k: "material" | "type" | "func" | "status",
    v: string,
  ) => {
    if (checked) return;
    entry(id)[k] = v;
    commit();
  };
  const complete = finds.every(({ find }) => {
    const e = st.finds[find.id];
    return e?.material && e?.type && e?.status;
  });
  const check = () => {
    let right = 0;
    for (const { find, mixed } of finds) {
      const e = entry(find.id);
      e.ok =
        e.material === find.material &&
        e.type === find.type &&
        e.status === truthStatus(find, mixed);
      if (e.ok) right++;
    }
    st.findsDone = true;
    emitLab({
      type: "judgement",
      lab: "dig",
      id: site.id,
      step: "finds",
      ok: right / Math.max(1, finds.length) >= 0.7,
      skill: "evidence",
      detail: `${right}/${finds.length}`,
    });
    audio.sfx("page");
    commit();
  };
  // Terminus post quem: contexts with at least two datable kinds of find.
  const tpqCtx = groups.filter((g) => {
    const fs = finds.filter(
      (f) => f.recordedIn === g && !["fauna", "plant"].includes(f.find.type),
    );
    return new Set(fs.map((f) => f.find.type)).size >= 2;
  });
  const tpqTruth = (g: string): TypeDef | null => {
    const fs = finds.filter(
      (f) => f.recordedIn === g && !f.mixed && !f.find.intrusive,
    );
    let best: TypeDef | null = null;
    for (const f of fs) {
      const t = typeOf(f.find.type);
      if (t && (!best || t.from < best.from)) best = t;
    }
    return best;
  };
  const tpqDone = tpqCtx.every((g) => st.tpq[g]);
  return (
    <div>
      <p className="cx-prose">
        Every find is bagged with its context number. Classify each: material,
        type and function, and whether it belongs to its layer, is{" "}
        <b>residual</b> (older, churned up from below), or is <b>intrusive</b>{" "}
        (younger, fallen or carried in). The type list gives each type&apos;s
        span: that is how typology dates.
      </p>
      <details className="cx-lab-types">
        <summary>Type series for this site ({types.length})</summary>
        <ul>
          {types.map((t) => (
            <li key={t.id}>
              <b>{t.label}</b> ({t.material}):{" "}
              {yearLabel(t.from, site.dateStyle)} to{" "}
              {t.to <= 0 ? "today" : yearLabel(t.to, site.dateStyle)}.{" "}
              <span className="cx-muted">{t.note}</span>
            </li>
          ))}
        </ul>
      </details>
      {groups.map((g) => (
        <div key={g} className="cx-lab-findgroup">
          <div className="cx-kicker">Bag label: context {g}</div>
          {finds
            .filter((f) => f.recordedIn === g)
            .map(({ find, mixed, from }) => {
              const e = st.finds[find.id] || {};
              return (
                <div
                  key={find.id}
                  className={`cx-lab-find ${checked ? (e.ok ? "ok" : "bad") : ""}`}
                >
                  <div className="cx-prose">
                    {find.look}
                    {mixed && (
                      <span className="cx-lab-bad">
                        {" "}
                        (Really from {from}, which you dug through.)
                      </span>
                    )}
                  </div>
                  <div className="cx-lab-row">
                    <select
                      className="cx-lab-select"
                      aria-label="Material"
                      value={e.material || ""}
                      disabled={checked}
                      onChange={(ev) =>
                        set(find.id, "material", ev.target.value)
                      }
                    >
                      <option value="">material…</option>
                      {MATERIALS.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                    <select
                      className="cx-lab-select"
                      aria-label="Type"
                      value={e.type || ""}
                      disabled={checked}
                      onChange={(ev) => set(find.id, "type", ev.target.value)}
                    >
                      <option value="">type…</option>
                      {(types.some((t) => t.material === e.material)
                        ? types.filter((t) => t.material === e.material)
                        : types
                      ).map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                    <select
                      className="cx-lab-select"
                      aria-label="Function"
                      value={e.func || ""}
                      disabled={checked}
                      onChange={(ev) => set(find.id, "func", ev.target.value)}
                    >
                      <option value="">function…</option>
                      {site.functions.map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                    <select
                      className="cx-lab-select"
                      aria-label="Belongs to its layer?"
                      value={e.status || ""}
                      disabled={checked}
                      onChange={(ev) => set(find.id, "status", ev.target.value)}
                    >
                      <option value="">belongs?…</option>
                      {STATUS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  {checked && (
                    <div className={`cx-feedback ${e.ok ? "right" : "wrong"}`}>
                      {e.ok ? "✓ " : "✗ "}
                      {find.material}, {typeOf(find.type)?.label}, {find.func};{" "}
                      {truthStatus(find, mixed)}. {find.note || ""}
                      {mixed &&
                        " You made it intrusive: it now sits in an earlier context than the one it came from."}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      ))}
      {!checked ? (
        <button className="cx-btn primary" disabled={!complete} onClick={check}>
          Check the finds register
        </button>
      ) : (
        <>
          <h3 className="cx-lab-h">Terminus post quem</h3>
          <p className="cx-prose">
            A deposit can be no older than the youngest object in it. For each
            context, which find sets that limit? Leave out anything intrusive.
          </p>
          {tpqCtx.map((g) => {
            const truth = tpqTruth(g);
            const pick = st.tpq[g];
            const fs = finds.filter(
              (f) =>
                f.recordedIn === g && !["fauna", "plant"].includes(f.find.type),
            );
            const pickedType = typeOf(
              fs.find((f) => f.find.id === pick)?.find.type || "",
            );
            const ok =
              !!pickedType && !!truth && pickedType.from === truth.from;
            return (
              <div key={g} className="cx-lab-find">
                <div>
                  <b>Context {g}</b>
                </div>
                <div
                  className="cx-lab-row"
                  role="group"
                  aria-label={`Terminus post quem for ${g}`}
                >
                  {fs.map((f) => (
                    <button
                      key={f.find.id}
                      className={`cx-btn small ${pick === f.find.id ? "picked" : ""}`}
                      aria-pressed={pick === f.find.id}
                      disabled={!!pick}
                      onClick={() => {
                        st.tpq[g] = f.find.id;
                        const t = typeOf(f.find.type);
                        const good = !!t && !!truth && t.from === truth.from;
                        emitLab({
                          type: "judgement",
                          lab: "dig",
                          id: site.id,
                          step: `tpq-${g}`,
                          ok: good,
                          skill: "chronology",
                        });
                        audio.sfx(good ? "correct" : "wrong");
                        commit();
                      }}
                    >
                      {typeOf(f.find.type)?.label}
                    </button>
                  ))}
                </div>
                {pick && truth && (
                  <div className={`cx-feedback ${ok ? "right" : "wrong"}`}>
                    {ok
                      ? "Yes. "
                      : `No: the youngest trustworthy find is the ${truth.label.toLowerCase()}. `}
                    Context {g} formed no earlier than{" "}
                    {yearLabel(truth.from, site.dateStyle)}.
                  </div>
                )}
              </div>
            );
          })}
          {tpqDone && (
            <>
              <Voice who="Dr Hana Sato">
                Typology gives you limits, not dates. Now the lab: radiocarbon,
                luminescence, uranium-series. Each answers a different question.
              </Voice>
              <button className="cx-btn primary" onClick={() => go("dating")}>
                To the dating lab
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
}
