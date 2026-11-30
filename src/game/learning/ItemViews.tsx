/**
 * Small, accessible task views shared by recollections and the evaluation
 * sittings: certainty, typed recall with self-check, ordering,
 * classification, unfamiliar evidence and writing samples.
 */
import { useMemo, useRef, useState, type ReactNode } from 'react';
import type { EvidenceCard, Option } from '../content/types';
import { audio } from '../engine/audio';
import { shuffled, useKeys } from '../ui/hooks';
import type { Grade } from '../state/srs';

export interface ViewResult {
  ok: boolean | null;
  confidence?: number;
  rt: number;
  self?: boolean;
  text?: string;
  rubric?: number;
  skipped?: boolean;
  grade?: Grade;
  parts?: { right: number; total: number };
}

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

/* ------------------------------- certainty ------------------------------- */

export const CERTAINTY = [
  { id: 'guess', label: 'Guessing' },
  { id: 'unsure', label: 'Unsure' },
  { id: 'fairly', label: 'Fairly sure' },
  { id: 'sure', label: 'Sure' },
] as const;
export type CertaintyId = (typeof CERTAINTY)[number]['id'];

/** The probability each label stands for. "Guessing" is chance for the task. */
export function certaintyP(id: CertaintyId, chance: number): number {
  return id === 'guess' ? Math.min(0.4, chance) : id === 'unsure' ? 0.5 : id === 'fairly' ? 0.75 : 0.95;
}

export function CertaintyPicker({ value, onPick, label = 'How sure are you?' }: { value: CertaintyId | null; onPick: (c: CertaintyId) => void; label?: string }) {
  return (
    <div className="cx-l-certainty" role="radiogroup" aria-label={label}>
      <span className="cx-muted">{label}</span>
      {CERTAINTY.map((c) => (
        <button key={c.id} type="button" role="radio" aria-checked={value === c.id} className={`cx-btn small ${value === c.id ? 'cx-l-on' : ''}`} onClick={() => (onPick(c.id), audio.sfx('select'))}>
          {value === c.id ? '● ' : '○ '}
          {c.label}
        </button>
      ))}
    </div>
  );
}

/* ----------------------------- evidence card ----------------------------- */

export function EvidenceView({ card, showCaveat }: { card: EvidenceCard; showCaveat?: boolean }) {
  return (
    <div className="cx-ev cx-l-ev">
      <div className="cx-ev-top">
        <span className="cx-tag">{card.kind}</span>
      </div>
      <div className="cx-ev-title">{card.title}</div>
      <div className="cx-ev-origin">{card.origin}</div>
      <div className="cx-ev-text">{card.text}</div>
      {showCaveat && <div className="cx-ev-caveat">Its limit: {card.caveat}</div>}
    </div>
  );
}

/* ---------------------------- recall + check ---------------------------- */

const SELF: { g: Grade; label: string; hint: string }[] = [
  { g: 1, label: 'Missed it', hint: 'it will come back soon' },
  { g: 2, label: 'Partly', hint: 'some of it' },
  { g: 3, label: 'Got it', hint: 'the substance' },
  { g: 4, label: 'Easily', hint: 'without effort' },
];

/**
 * Type (optionally) what you recall, say how sure you are, then compare with
 * the model answer and mark yourself honestly.
 */
export function RecallView({
  prompt,
  answer,
  answerLabel = 'A model answer',
  placeholder = 'Type what you recall (optional), then reveal',
  extra,
  onDone,
  askCertainty = true,
}: {
  prompt: ReactNode;
  answer: ReactNode;
  answerLabel?: string;
  placeholder?: string;
  extra?: ReactNode;
  onDone: (r: ViewResult) => void;
  askCertainty?: boolean;
}) {
  const t0 = useRef(now());
  const [text, setText] = useState('');
  const [cert, setCert] = useState<CertaintyId | null>(null);
  const [shown, setShown] = useState(false);
  const rt = useRef(0);
  const reveal = () => {
    if (shown) return;
    rt.current = now() - t0.current;
    setShown(true);
    audio.sfx('page');
  };
  const grade = (g: Grade) => {
    if (!shown) return;
    onDone({ ok: g >= 3, grade: g, confidence: cert ? certaintyP(cert, 0.1) : undefined, rt: rt.current, self: true, text: text.trim() || undefined });
  };
  useKeys(
    {
      Enter: (e) => {
        if (!shown && !(e as KeyboardEvent).shiftKey) {
          e.preventDefault();
          reveal();
        }
      },
      '1': () => grade(1),
      '2': () => grade(2),
      '3': () => grade(3),
      '4': () => grade(4),
    },
    [shown, cert, text],
  );
  return (
    <div className="cx-l-task">
      <div className="cx-prompt">{prompt}</div>
      {extra}
      {!shown ? (
        <>
          <label className="cx-sr" htmlFor="cx-l-recall">
            Your answer
          </label>
          <textarea id="cx-l-recall" className="cx-input cx-l-text" rows={3} value={text} placeholder={placeholder} onChange={(e) => setText(e.target.value)} autoFocus />
          {askCertainty && <CertaintyPicker value={cert} onPick={setCert} label="Before you look: how sure are you?" />}
          <div className="cx-l-row">
            <button className="cx-btn primary" onClick={reveal}>
              Reveal <span className="cx-muted">↵</span>
            </button>
          </div>
        </>
      ) : (
        <>
          {text.trim() && (
            <div className="cx-l-yours">
              <div className="cx-kicker">You wrote</div>
              <div>{text}</div>
            </div>
          )}
          <div className="cx-l-model" aria-live="polite">
            <div className="cx-kicker">{answerLabel}</div>
            <div>{answer}</div>
          </div>
          <div className="cx-l-self" role="group" aria-label="How well did you recall it?">
            <span className="cx-muted">Compared with that, how did you do?</span>
            {SELF.map((s) => (
              <button key={s.g} className={`cx-btn ${s.g === 3 ? 'primary' : ''}`} onClick={() => grade(s.g)} title={s.hint} aria-label={`${s.label}: ${s.hint}`}>
                <span className="cx-key">{s.g}</span>
                {s.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* -------------------------------- ordering ------------------------------- */

export function OrderView({
  prompt,
  events,
  seed,
  onDone,
  reveal = true,
}: {
  prompt: string;
  events: { label: string; key: number; when: string }[];
  seed: string;
  onDone: (r: ViewResult) => void;
  /** Off in the starting check: record the order without showing the answer. */
  reveal?: boolean;
}) {
  const t0 = useRef(now());
  const initial = useMemo(() => {
    let o = shuffled(events, seed);
    // Never start already in order.
    if (o.every((e, i) => i === 0 || o[i - 1].key <= e.key)) o = [...o.slice(1), o[0]];
    return o;
  }, [events, seed]);
  const [order, setOrder] = useState(initial);
  const [checked, setChecked] = useState<ViewResult | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const correct = useMemo(() => [...events].sort((a, b) => a.key - b.key), [events]);
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (checked || j < 0 || j >= order.length) return;
    const o = [...order];
    [o[i], o[j]] = [o[j], o[i]];
    setOrder(o);
    setFocus(`${o[j].label}|${d}`);
    audio.sfx('select');
  };
  const check = () => {
    const right = order.filter((e, i) => e.label === correct[i].label).length;
    const r = { ok: right === order.length, rt: now() - t0.current, parts: { right, total: order.length } };
    if (!reveal) return onDone(r);
    setChecked(r);
    audio.sfx(r.ok ? 'correct' : 'page');
  };
  return (
    <div className="cx-l-task">
      <div className="cx-prompt">{prompt}</div>
      <ol className="cx-l-order" aria-label="Events in your order, earliest first">
        {order.map((e, i) => {
          const good = checked && e.label === correct[i].label;
          return (
            <li key={e.label} className={checked ? (good ? 'ok' : 'bad') : ''}>
              <span className="cx-l-ordnum" aria-hidden>
                {i + 1}
              </span>
              <span className="cx-l-ordlabel">
                {e.label}
                {checked && <span className="cx-muted"> · {e.when}</span>}
                {checked && <span className="cx-sr">{good ? ' (in the right place)' : ' (out of place)'}</span>}
              </span>
              {checked ? (
                <span className="cx-l-mark" aria-hidden>
                  {good ? '✓' : '✕'}
                </span>
              ) : (
                <span className="cx-l-ordbtns">
                  <button
                    className="cx-btn small"
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    aria-label={`Move "${e.label}" earlier`}
                    ref={(el) => {
                      if (el && focus === `${e.label}|-1`) el.focus();
                    }}
                  >
                    ▲
                  </button>
                  <button
                    className="cx-btn small"
                    onClick={() => move(i, 1)}
                    disabled={i === order.length - 1}
                    aria-label={`Move "${e.label}" later`}
                    ref={(el) => {
                      if (el && focus === `${e.label}|1`) el.focus();
                    }}
                  >
                    ▼
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {!checked ? (
        <div className="cx-l-row">
          <button className="cx-btn primary" onClick={check}>
            {reveal ? 'Check the order' : 'Record this order'}
          </button>
        </div>
      ) : (
        <>
          <div className="cx-l-model" aria-live="polite">
            <div className="cx-kicker">{checked.ok ? 'In order' : `${checked.parts!.right} of ${checked.parts!.total} in place`}</div>
            {correct.map((e) => (
              <div key={e.label}>
                {e.when} · {e.label}
              </div>
            ))}
          </div>
          <div className="cx-l-row">
            <button className="cx-btn primary" onClick={() => onDone(checked)} autoFocus>
              Continue
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* ----------------------------- classification ---------------------------- */

export function ClassifyView({
  prompt,
  categories,
  statements,
  reveal = true,
  onDone,
}: {
  prompt: string;
  categories: { id: string; label: string }[];
  statements: { text: string; accept: string[]; note: string }[];
  reveal?: boolean;
  onDone: (r: ViewResult) => void;
}) {
  const t0 = useRef(now());
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [cert, setCert] = useState<CertaintyId | null>(null);
  const [checked, setChecked] = useState<ViewResult | null>(null);
  const all = statements.every((_, i) => picks[i]);
  const check = () => {
    const right = statements.filter((s, i) => s.accept.includes(picks[i])).length;
    const r: ViewResult = {
      ok: right === statements.length,
      rt: now() - t0.current,
      parts: { right, total: statements.length },
      confidence: cert ? certaintyP(cert, Math.pow(1 / categories.length, statements.length)) : undefined,
    };
    if (!reveal) return onDone(r);
    setChecked(r);
    audio.sfx(r.ok ? 'correct' : 'page');
  };
  return (
    <div className="cx-l-task">
      <div className="cx-prompt">{prompt}</div>
      {statements.map((s, i) => {
        const ok = checked && s.accept.includes(picks[i]);
        return (
          <div key={i} className={`cx-l-stmt ${checked ? (ok ? 'ok' : 'bad') : ''}`}>
            <div className="cx-l-stmt-text">
              {checked && (
                <span className="cx-l-mark" aria-hidden>
                  {ok ? '✓ ' : '✕ '}
                </span>
              )}
              {s.text}
            </div>
            <div className="cx-l-cats" role="radiogroup" aria-label={`Classify: ${s.text}`}>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={picks[i] === c.id}
                  disabled={!!checked}
                  className={`cx-btn small ${picks[i] === c.id ? 'cx-l-on' : ''} ${checked && s.accept.includes(c.id) ? 'cx-l-answer' : ''}`}
                  onClick={() => setPicks({ ...picks, [i]: c.id })}
                >
                  {picks[i] === c.id ? '● ' : '○ '}
                  {c.label}
                </button>
              ))}
            </div>
            {checked && (
              <div className={`cx-feedback ${ok ? 'right' : 'wrong'}`}>
                {!ok && <b>{categories.find((c) => c.id === s.accept[0])?.label}. </b>}
                {s.note}
              </div>
            )}
          </div>
        );
      })}
      {!checked ? (
        <>
          <CertaintyPicker value={cert} onPick={setCert} label="How sure are you of the whole set?" />
          <div className="cx-l-row">
            <button className="cx-btn primary" onClick={check} disabled={!all}>
              {reveal ? 'Check' : 'Submit'}
            </button>
          </div>
        </>
      ) : (
        <div className="cx-l-row">
          <span className="cx-muted">
            {checked.parts!.right} of {checked.parts!.total} as the authors classify them.
          </span>
          <button className="cx-btn primary" onClick={() => onDone(checked)} autoFocus>
            Continue
          </button>
        </div>
      )}
    </div>
  );
}

/* --------------------------- multiple choice --------------------------- */

/**
 * A supplementary judgement: pick, then say how sure you are. Options are
 * shuffled; "I don't know yet" is always available and never penalised in
 * calibration. With `reveal` off nothing is shown (no colour, no feedback).
 */
export function ChoiceView({
  id,
  prompt,
  options,
  explanation,
  reveal = true,
  onDone,
}: {
  id: string;
  prompt: string;
  options: Option[];
  explanation?: string;
  reveal?: boolean;
  onDone: (r: ViewResult) => void;
}) {
  const t0 = useRef(now());
  const order = useMemo(() => shuffled(options.map((_, i) => i), id), [options, id]);
  const [pick, setPick] = useState<number | null>(null);
  const [cert, setCert] = useState<CertaintyId | null>(null);
  const [done, setDone] = useState<ViewResult | null>(null);
  const submit = (dontKnow = false) => {
    if (done) return;
    const r: ViewResult = dontKnow
      ? { ok: false, rt: now() - t0.current, skipped: false }
      : { ok: !!options[pick!].correct, rt: now() - t0.current, confidence: cert ? certaintyP(cert, 1 / options.length) : undefined };
    if (!reveal) return onDone(r);
    setDone(r);
    audio.sfx(r.ok ? 'correct' : 'page');
  };
  useKeys(
    Object.fromEntries(order.map((oi, k) => [String(k + 1), () => !done && setPick(oi)])),
    [order, done],
  );
  return (
    <div className="cx-l-task">
      <div className="cx-prompt">{prompt}</div>
      {order.map((oi, k) => {
        const o = options[oi];
        const picked = pick === oi;
        const cls = done ? (o.correct ? 'right' : picked ? 'wrong' : '') : '';
        return (
          <div key={oi}>
            <button className={`cx-btn cx-option ${cls} ${picked ? 'picked' : ''}`} onClick={() => !done && setPick(oi)} aria-pressed={picked} disabled={!!done && !picked && !o.correct}>
              <span className="cx-key">{k + 1}</span>
              <span>{o.text}</span>
            </button>
            {done && (picked || o.correct) && <div className={`cx-feedback ${o.correct ? 'right' : 'wrong'}`}>{o.feedback}</div>}
          </div>
        );
      })}
      {!done ? (
        <>
          {pick !== null && <CertaintyPicker value={cert} onPick={setCert} />}
          <div className="cx-l-row">
            <button className="cx-btn" onClick={() => submit(true)}>
              I don&apos;t know yet
            </button>
            <button className="cx-btn primary" onClick={() => submit()} disabled={pick === null || cert === null}>
              {reveal ? 'Answer' : 'Record answer'}
            </button>
          </div>
        </>
      ) : (
        <>
          {explanation && <div className="cx-lesson">{explanation}</div>}
          <div className="cx-l-row">
            <button className="cx-btn primary" onClick={() => onDone(done)} autoFocus>
              Continue
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* -------------------------------- writing -------------------------------- */

export function WriteView({ card, prompt, rubric, onDone }: { card: EvidenceCard; prompt: string; rubric: string[]; onDone: (r: ViewResult) => void }) {
  const t0 = useRef(now());
  const [text, setText] = useState('');
  const [stage, setStage] = useState<'write' | 'rate'>('write');
  const [ticks, setTicks] = useState<boolean[]>(rubric.map(() => false));
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return (
    <div className="cx-l-task">
      <EvidenceView card={card} />
      <div className="cx-prompt">{prompt}</div>
      {stage === 'write' ? (
        <>
          <label className="cx-sr" htmlFor="cx-l-write">
            Your writing sample
          </label>
          <textarea id="cx-l-write" className="cx-input cx-l-text" rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder="Two to four sentences." autoFocus />
          <div className="cx-l-row">
            <span className="cx-muted">{words} words</span>
            <button className="cx-btn" onClick={() => onDone({ ok: null, rt: now() - t0.current, skipped: true })}>
              Skip
            </button>
            <button className="cx-btn primary" onClick={() => setStage('rate')} disabled={words < 8}>
              Done writing
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="cx-l-yours">
            <div className="cx-kicker">You wrote</div>
            <div>{text}</div>
          </div>
          <div className="cx-l-model">
            <div className="cx-kicker">For comparison, the Archive's note on its limit</div>
            <div>{card.caveat}</div>
          </div>
          <fieldset className="cx-l-rubric">
            <legend className="cx-muted">Read it back. Tick what is true of your answer. Nobody else marks this.</legend>
            {rubric.map((r, i) => (
              <label key={i} className="cx-l-tick">
                <input type="checkbox" checked={ticks[i]} onChange={(e) => setTicks(ticks.map((t, j) => (j === i ? e.target.checked : t)))} />
                <span>{r}</span>
              </label>
            ))}
          </fieldset>
          <div className="cx-l-row">
            <button className="cx-btn primary" onClick={() => onDone({ ok: null, rt: now() - t0.current, text, rubric: ticks.filter(Boolean).length, self: true })} autoFocus>
              Keep this sample
            </button>
          </div>
        </>
      )}
    </div>
  );
}
