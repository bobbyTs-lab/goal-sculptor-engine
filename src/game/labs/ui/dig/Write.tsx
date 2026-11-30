import { useState } from "react";
import type { DigProps } from "../DigLab";
import { audio } from "../../../engine/audio";
import { emitLab } from "../../events";
import { calibrationScore } from "../../dig/strat";
import { Certainty, Reflection, Voice, certaintyWord } from "../common";

/** A looted object meets the toolkit, and the toolkit has almost nothing to work on. */
export function Looted({ site, st, commit, go }: DigProps) {
  const L = site.looted;
  const tried = new Set(st.looted.tried);
  const all = L.tests.every((t) => tried.has(t.tool));
  const tryTool = (tool: string) => {
    if (tried.has(tool)) return;
    st.looted.tried.push(tool);
    audio.sfx("page");
    if (st.looted.tried.length === L.tests.length)
      emitLab({
        type: "context-loss",
        lab: "dig",
        id: site.id,
        context: "looted",
        cause: "looted",
      });
    commit();
  };
  return (
    <div>
      <div className="cx-lab-parcel">
        <div className="cx-kicker">
          {L.authenticity === "composite"
            ? "Composite teaching object"
            : "Historical case"}
        </div>
        <div className="cx-hub-title">{L.title}</div>
        <p className="cx-parchment desc">{L.object}</p>
        <Voice who="Minerva">{L.arrival}</Voice>
      </div>
      <div className="cx-lab-tools" role="group" aria-label="Your toolkit">
        {L.tests.map((t) => (
          <button
            key={t.tool}
            className={`cx-btn small ${tried.has(t.tool) ? "picked" : ""}`}
            aria-pressed={tried.has(t.tool)}
            onClick={() => tryTool(t.tool)}
          >
            {tried.has(t.tool) ? "✓ " : ""}
            {t.tool}
          </button>
        ))}
      </div>
      {st.looted.tried.length > 0 && (
        <table className="cx-lab-table cx-lab-compare">
          <thead>
            <tr>
              <th scope="col">Tool</th>
              <th scope="col">A find in its context (your dig)</th>
              <th scope="col">The looted object</th>
            </tr>
          </thead>
          <tbody>
            {L.tests
              .filter((t) => tried.has(t.tool))
              .map((t) => (
                <tr key={t.tool}>
                  <th scope="row">{t.tool}</th>
                  <td>{t.inSitu}</td>
                  <td className="cx-lab-bad">{t.looted}</td>
                </tr>
              ))}
          </tbody>
        </table>
      )}
      {all && (
        <>
          <div className="cx-lesson">{L.reflection}</div>
          <Reflection
            prompt="In a sentence or two: what would you advise the Archive to do about this object, and why?"
            value={st.looted.note}
            onChange={(v) => {
              st.looted.note = v;
              commit();
            }}
            done={st.looted.done}
            reveal="Many museums now refuse objects without a documented, lawful history, and some return them to the countries they came from. Declining to buy is not only caution: it is a refusal to pay for the next hole in the ground."
            onDone={() => {
              st.looted.done = true;
              emitLab({
                type: "writing",
                lab: "dig",
                id: site.id,
                step: "looted",
                text: st.looted.note,
              });
              commit();
            }}
          />
          {st.looted.done && (
            <button className="cx-btn primary" onClick={() => go("interpret")}>
              Write up the site
            </button>
          )}
        </>
      )}
    </div>
  );
}

/** Competing interpretations with calibrated certainty, then a short write-up. */
export function Interpret({ site, st, commit, go }: DigProps) {
  const I = site.interpretation;
  const submitted = !!st.interp.done;
  const [text, setText] = useState(st.interp.text);
  const val = (id: string) => st.interp.certainty[id] ?? 50;
  const checks = [
    { label: "names a context (e.g. A107)", ok: /\b[A-E]\d{3}\b/.test(text) },
    { label: "gives a date or range", ok: /\d{3,}/.test(text) },
    {
      label: "says what would change your mind",
      ok: /\b(if|unless|would|could|might|until)\b/i.test(text),
    },
    {
      label: "admits a limit of the evidence",
      ok: /\b(cannot|can't|only|minimum|maximum|uncertain|unknown|not)\b/i.test(
        text,
      ),
    },
  ];
  const submit = () => {
    st.interp.text = text;
    st.interp.done = true;
    for (const o of I.options) {
      const g = val(o.id);
      emitLab({
        type: "calibration",
        lab: "dig",
        id: site.id,
        claim: o.text,
        given: g,
        band: o.band,
        ok: calibrationScore(g, o.band) === 1,
      });
    }
    emitLab({
      type: "writing",
      lab: "dig",
      id: site.id,
      step: "write-up",
      text,
    });
    audio.sfx("page");
    commit();
  };
  return (
    <div>
      <div className="cx-prompt">{I.question}</div>
      <p className="cx-prose">
        Interpretations need not exclude one another. For each, how likely do
        you think it is, on the evidence you collected? Use the whole scale: 50%
        means you have no idea.
      </p>
      {I.options.map((o) => {
        const g = val(o.id);
        const s = calibrationScore(g, o.band);
        return (
          <div
            key={o.id}
            className={`cx-lab-interp ${submitted ? (s === 1 ? "ok" : "bad") : ""}`}
          >
            <label htmlFor={`cert-${o.id}`} className="cx-prose">
              {o.text}
            </label>
            <Certainty
              id={`cert-${o.id}`}
              value={g}
              disabled={submitted}
              onChange={(v) => {
                st.interp.certainty[o.id] = v;
                commit();
              }}
            />
            {submitted && (
              <div className={`cx-feedback ${s === 1 ? "right" : "wrong"}`}>
                Defensible range: {o.band[0]}–{o.band[1]}% (
                {certaintyWord(o.band[0])} to {certaintyWord(o.band[1])}).{" "}
                <b>For:</b> {o.forIt} <b>Against:</b> {o.against}
              </div>
            )}
          </div>
        );
      })}
      <label
        className="cx-prompt"
        htmlFor="cx-writeup"
        style={{ fontSize: 18 }}
      >
        {I.prompt}
      </label>
      <textarea
        id="cx-writeup"
        className="cx-input"
        rows={4}
        value={text}
        disabled={submitted}
        onChange={(e) => setText(e.target.value)}
      />
      <ul
        className="cx-lab-checks"
        aria-label="A rough check of your write-up, not a grade"
      >
        {checks.map((c) => (
          <li key={c.label} className={c.ok ? "ok" : ""}>
            {c.ok ? "■" : "□"} {c.label}
          </li>
        ))}
      </ul>
      {!submitted ? (
        <button
          className="cx-btn primary"
          disabled={text.trim().length < 40}
          onClick={submit}
        >
          Submit the write-up
        </button>
      ) : (
        <>
          <Voice who="Tobias Wren">
            Calibration is not timidity. Where the evidence is strong, say so;
            where it is thin, say that. Both are claims you can be held to.
          </Voice>
          <button className="cx-btn primary" onClick={() => go("report")}>
            Season report
          </button>
        </>
      )}
    </div>
  );
}
