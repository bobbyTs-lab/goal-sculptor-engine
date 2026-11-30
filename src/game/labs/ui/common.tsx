import { ReactNode, useReducer, useState } from "react";
import type { Game } from "../../Game";
import type { LabCitation, LabClaim, LabLabel } from "../types";
import { audio } from "../../engine/audio";

/** Re-render after mutating the save slice, and persist it. */
export function useCommit(game: Game): () => void {
  const [, force] = useReducer((x: number) => x + 1, 0);
  return () => {
    game.persist();
    force();
  };
}

const LABEL_TEXT: Record<LabLabel["kind"], { tag: string; glyph: string }> = {
  "teaching-reconstruction": { tag: "Teaching reconstruction", glyph: "◇" },
  "simplified-model": { tag: "Simplified model", glyph: "△" },
  "real-data": { tag: "Real data", glyph: "■" },
  "simulated-data": { tag: "Simulated data", glyph: "□" },
};

export function LabelBanner({ label }: { label: LabLabel }) {
  const t = LABEL_TEXT[label.kind];
  return (
    <div className={`cx-lab-label ${label.kind}`} role="note">
      <span className="cx-tag accent">
        <span aria-hidden>{t.glyph} </span>
        {t.tag}
      </span>
      <span>{label.text}</span>
    </div>
  );
}

export function citeLine(c: LabCitation): string {
  return `${c.author} (${c.year}), ${c.work}${c.locator ? `, ${c.locator}` : ""}${c.doi ? `, doi:${c.doi}` : ""}${c.licence ? ` [${c.licence}]` : ""}`;
}

const STATUS_LABEL: Record<string, string> = {
  consensus: "consensus",
  strong: "strong interpretation",
  disputed: "disputed",
  uncertain: "uncertain",
  minority: "minority view",
  fiction: "teaching fiction",
};

export function StatusTag({ status }: { status: string }) {
  return (
    <span className={`cx-tag cx-lab-claim ${status}`}>
      {STATUS_LABEL[status] || status}
    </span>
  );
}

export function Sources({
  citations,
  claims,
  open = false,
}: {
  citations: LabCitation[];
  claims?: LabClaim[];
  open?: boolean;
}) {
  return (
    <details className="cx-lab-sources" open={open}>
      <summary>Sources and claims ({citations.length})</summary>
      {claims && claims.length > 0 && (
        <ul className="cx-lab-claims">
          {claims.map((c) => (
            <li key={c.id}>
              <StatusTag status={c.status} /> {c.text}
              {c.note && <span className="cx-muted"> {c.note}</span>}
            </li>
          ))}
        </ul>
      )}
      <ol className="cx-lab-cites">
        {citations.map((c) => (
          <li key={c.key}>{citeLine(c)}</li>
        ))}
      </ol>
    </details>
  );
}

/** A speaker's line (fictional cast). */
export function Voice({ who, children }: { who: string; children: ReactNode }) {
  return (
    <div className="cx-lab-voice">
      <b className="cx-gold">{who}:</b> {children}
    </div>
  );
}

export type Verdict = string;

/**
 * Classify a statement into one of a few categories, then see why. Construction, not recognition:
 * every statement gets a judgement, and the explanation follows the player's choice.
 */
export function Classify({
  text,
  choices,
  truth,
  why,
  value,
  onPick,
  disabled,
  disabledNote,
}: {
  text: ReactNode;
  choices: { id: string; label: string }[];
  truth: string;
  why: string;
  value?: string;
  onPick: (id: string, ok: boolean) => void;
  disabled?: boolean;
  disabledNote?: string;
}) {
  const answered = value !== undefined;
  const ok = value === truth;
  return (
    <div className={`cx-lab-classify ${answered ? (ok ? "ok" : "bad") : ""}`}>
      <div className="cx-lab-classify-text">{text}</div>
      {disabled ? (
        <div className="cx-muted cx-lab-small">{disabledNote}</div>
      ) : (
        <div
          className="cx-lab-classify-choices"
          role="group"
          aria-label="Your judgement"
        >
          {choices.map((c) => (
            <button
              key={c.id}
              className={`cx-btn small ${value === c.id ? "picked" : ""}`}
              aria-pressed={value === c.id}
              disabled={answered}
              onClick={() => {
                const good = c.id === truth;
                audio.sfx(good ? "correct" : "wrong");
                onPick(c.id, good);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
      {answered && (
        <div
          className={`cx-feedback ${ok ? "right" : "wrong"}`}
          aria-live="polite"
        >
          <b>
            {ok
              ? "Yes. "
              : `Not quite: ${choices.find((c) => c.id === truth)?.label.toLowerCase()}. `}
          </b>
          {why}
        </div>
      )}
    </div>
  );
}

const CERTAINTY_WORDS: [number, string][] = [
  [3, "almost certainly not"],
  [15, "very unlikely"],
  [35, "unlikely"],
  [65, "about as likely as not"],
  [85, "likely"],
  [97, "very likely"],
  [101, "almost certain"],
];

export function certaintyWord(v: number): string {
  return CERTAINTY_WORDS.find(([max]) => v < max)?.[1] || "almost certain";
}

/** A calibrated-certainty slider: numbers and words together. */
export function Certainty({
  id,
  value,
  onChange,
  disabled,
}: {
  id: string;
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  return (
    <div className="cx-lab-certainty">
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={1}
        value={value}
        disabled={disabled}
        aria-valuetext={`${value}%: ${certaintyWord(value)}`}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <output htmlFor={id}>
        <b>{value}%</b> <span className="cx-muted">{certaintyWord(value)}</span>
      </output>
    </div>
  );
}

/** A reflection box: write first, then compare with a model answer. */
export function Reflection({
  prompt,
  reveal,
  value,
  onChange,
  onDone,
  done,
}: {
  prompt: string;
  reveal?: string;
  value: string;
  onChange: (v: string) => void;
  onDone: () => void;
  done?: boolean;
}) {
  const [shown, setShown] = useState(!!done);
  return (
    <div className="cx-lab-reflect">
      <label
        className="cx-prompt"
        htmlFor="cx-lab-reflect-box"
        style={{ fontSize: 18 }}
      >
        {prompt}
      </label>
      <textarea
        id="cx-lab-reflect-box"
        className="cx-input"
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write a sentence or two."
      />
      <div className="cx-lab-row">
        <button
          className="cx-btn primary"
          disabled={value.trim().length < 15}
          onClick={() => {
            setShown(true);
            audio.sfx("page");
            onDone();
          }}
        >
          {shown ? "Saved" : "Save and compare"}
        </button>
        {value.trim().length < 15 && (
          <span className="cx-muted cx-lab-small">A sentence, at least.</span>
        )}
      </div>
      {shown && reveal && (
        <div className="cx-lesson" aria-live="polite">
          <b className="cx-gold">Minerva:</b> {reveal}
        </div>
      )}
    </div>
  );
}

export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
}: {
  tabs: { id: T; label: string; locked?: boolean; done?: boolean }[];
  value: T;
  onChange: (t: T) => void;
  label: string;
}) {
  return (
    <div className="cx-lab-tabs" role="tablist" aria-label={label}>
      {tabs.map((t, i) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={value === t.id}
          className={`cx-lab-tab ${value === t.id ? "on" : ""} ${t.done ? "done" : ""}`}
          disabled={t.locked}
          onClick={() => {
            audio.sfx("select");
            onChange(t.id);
          }}
        >
          <span className="cx-lab-tab-n" aria-hidden>
            {t.done ? "✓" : t.locked ? "·" : i + 1}
          </span>
          {t.label}
          {t.locked && <span className="cx-sr"> (locked)</span>}
          {t.done && <span className="cx-sr"> (done)</span>}
        </button>
      ))}
    </div>
  );
}
