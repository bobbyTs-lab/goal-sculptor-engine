/**
 * The evaluation sittings (starting check, post-chapter and retention
 * checks) and the study-participation dialog. All optional; all local.
 */
import { useRef, useState, type MutableRefObject } from 'react';
import { AGES } from '../../content';
import type { ModuleOverlayProps } from '../../ui/registry';
import { Panel } from '../../ui/Shell';
import { audio } from '../../engine/audio';
import { roman } from '../catalogue';
import { note } from '../model';
import { ChoiceView, ClassifyView, EvidenceView, OrderView, RecallView, WriteView, type ViewResult } from '../ItemViews';
import { KIND_LABEL, type EvalItem, type Form } from './items';
import { checkItems, diagnosticItems, markTaken, recordItemResult } from './plan';
import { exportStudy, formFor, setConsent, study, withdraw, RETENTION_DELAY_DAYS, type Phase } from './study';

const ACCENT = '#a8d0c0';

/* -------------------------------- runner -------------------------------- */

function ItemView({ it, reveal, onDone }: { it: EvalItem; reveal: boolean; onDone: (r: ViewResult) => void }) {
  switch (it.kind) {
    case 'choice':
      return <ChoiceView id={it.id} prompt={it.prompt} options={it.options} explanation={it.explanation} reveal={reveal} onDone={onDone} />;
    case 'recall':
      return <RecallView prompt={it.prompt} answer={it.answer} onDone={onDone} placeholder="Type what you recall, or leave it blank if nothing comes" />;
    case 'order':
      return <OrderView prompt={it.prompt} events={it.events} seed={it.id} onDone={onDone} reveal={reveal} />;
    case 'classify':
      return <ClassifyView prompt={it.prompt} categories={it.categories} statements={it.statements} reveal={reveal} onDone={onDone} />;
    case 'caveat':
      return (
        <RecallView
          prompt="You have not necessarily met this evidence. What is the most important limit on what it can tell us?"
          extra={<EvidenceView card={it.card} />}
          answer={it.card.caveat}
          answerLabel="The Archive's note on its limits"
          placeholder="Name the main limit, in your own words"
          onDone={onDone}
        />
      );
    case 'write':
      return <WriteView card={it.card} prompt={it.prompt} rubric={it.rubric} onDone={onDone} />;
  }
}

interface Tally {
  right: number;
  total: number;
  byKind: Record<string, { right: number; total: number }>;
  rubric: number[];
}

const emptyTally = (): Tally => ({ right: 0, total: 0, byKind: {}, rubric: [] });

function Runner({
  game,
  items,
  phase,
  form,
  reveal,
  onFinish,
  onStop,
  tally,
}: {
  tally: MutableRefObject<Tally>;
  game: ModuleOverlayProps['game'];
  items: EvalItem[];
  phase: Phase;
  form: Form;
  reveal: boolean;
  onFinish: (t: Tally) => void;
  onStop: (t: Tally) => void;
}) {
  const [i, setI] = useState(0);
  const it = items[i];
  const next = (r: ViewResult) => {
    recordItemResult(game, it, r, phase, form);
    markTaken(game, [it.id]);
    const t = tally.current;
    if (r.ok !== null && !r.skipped) {
      t.total++;
      if (r.ok) t.right++;
      const k = (t.byKind[it.kind] = t.byKind[it.kind] || { right: 0, total: 0 });
      k.total++;
      if (r.ok) k.right++;
    }
    if (r.rubric !== undefined) t.rubric.push(r.rubric);
    game.persist();
    if (i + 1 >= items.length) onFinish(t);
    else setI(i + 1);
  };
  if (!it) return null;
  return (
    <div>
      <div className="cx-l-progress" aria-label={`Task ${i + 1} of ${items.length}`}>
        <span>
          Task {i + 1} of {items.length} · {KIND_LABEL[it.kind]}
          {it.age && it.source === 'v3' ? ` · Age ${roman(it.age)}` : ''}
        </span>
        <span className="cx-l-dots" aria-hidden>
          {items.map((_, k) => (
            <span key={k} className={k < i ? 'done' : k === i ? 'now' : ''} />
          ))}
        </span>
        <button className="cx-btn small" onClick={() => onStop(tally.current)}>
          Stop here
        </button>
      </div>
      <ItemView key={it.id} it={it} reveal={reveal} onDone={next} />
    </div>
  );
}

/* ------------------------------- consent UI ------------------------------- */

function ConsentBoxes({ value, onChange }: { value: { logging: boolean; writing: boolean; retention: boolean }; onChange: (v: { logging: boolean; writing: boolean; retention: boolean }) => void }) {
  return (
    <fieldset className="cx-l-consent">
      <legend>Helping to improve CHRONICLE&apos;s teaching (optional, off by default)</legend>
      <label className="cx-l-tick">
        <input type="checkbox" checked={value.logging} onChange={(e) => onChange({ ...value, logging: e.target.checked, writing: e.target.checked && value.writing })} />
        <span>Keep an anonymous log of my results on this device. I can export it as a file and choose whether to share it.</span>
      </label>
      <label className={`cx-l-tick ${value.logging ? '' : 'cx-l-off'}`}>
        <input type="checkbox" disabled={!value.logging} checked={value.writing} onChange={(e) => onChange({ ...value, writing: e.target.checked })} />
        <span>Include what I write (short answers and writing samples) in that log.</span>
      </label>
      <label className="cx-l-tick">
        <input type="checkbox" checked={value.retention} onChange={(e) => onChange({ ...value, retention: e.target.checked })} />
        <span>A week after each chapter, offer me a short check on what I remember.</span>
      </label>
      <p className="cx-muted cx-l-small">Nothing leaves this device unless you export it yourself. There are no names or dates in the log. You can change these choices, or delete the log, at any time from the Reader&apos;s Ledger.</p>
    </fieldset>
  );
}

const initialConsent = (game: ModuleOverlayProps['game']) => {
  const c = study(game).consent;
  return { logging: !!c?.logging, writing: !!c?.writing, retention: !!c?.retention };
};

/* ------------------------------ diagnostic ------------------------------ */

export function DiagnosticOverlay({ game, done, props }: ModuleOverlayProps) {
  const st = study(game);
  const form = st.diagnostic.form || formFor(game, 'diagnostic');
  // The plan is fixed when the dialog opens: taking a task must not reshuffle the list.
  const [items] = useState(() => diagnosticItems(game, form).filter((x) => !st.taken.includes(x.id)));
  const [stage, setStage] = useState<'invite' | 'run' | 'end'>('invite');
  const [consent, setC] = useState(() => initialConsent(game));
  const [tally, setTally] = useState<Tally | null>(null);
  const tallyRef = useRef<Tally>(emptyTally());
  const close = (c: boolean) => (typeof props?.returnTo === 'string' ? game.openOverlay({ kind: 'module', id: props.returnTo }) : done(c));
  const saveConsent = () => {
    if (consent.logging || consent.retention || st.consent) setConsent(game, consent);
  };
  const end = (t: Tally, complete: boolean) => {
    if (!complete && t.total === 0 && !t.rubric.length) {
      game.persist();
      return close(false);
    }
    st.diagnostic = { status: complete ? 'done' : 'partial', form, at: Date.now(), right: t.right, total: t.total };
    note(game, complete ? 'Took the starting check.' : 'Took part of the starting check.');
    game.persist();
    setTally(t);
    setStage('end');
    audio.sfx('discover');
  };

  if (stage === 'invite') {
    return (
      <Panel
        accent={ACCENT}
        kicker="Optional · about ten minutes"
        title="Before you begin: a starting check?"
        onClose={() => (saveConsent(), game.persist(), close(false))}
        closeLabel="Not now"
        foot={
          <>
            <button className="cx-btn" onClick={() => (saveConsent(), (st.diagnostic = { status: 'declined' }), game.persist(), close(false))}>
              No, thank you
            </button>
            <button className="cx-btn" onClick={() => (saveConsent(), game.persist(), close(false))}>
              Later
            </button>
            <button className="cx-btn primary" disabled={!items.length} onClick={() => (saveConsent(), game.persist(), setStage('run'))} autoFocus>
              Begin the check
            </button>
          </>
        }
      >
        <div className="cx-prose">
          <p>
            Minerva would like to know where you are starting from, so that the Reader&apos;s Ledger can describe your progress honestly. There are {items.length} short tasks:
            putting events in order, judging claims, naming the limits of a piece of evidence and writing a few sentences.
          </p>
          <p>
            There are no marks and nothing is unlocked or locked by it. <b>&ldquo;I don&apos;t know yet&rdquo; is a good answer</b>: it tells the Ledger more than a guess. You can stop at any point.
          </p>
        </div>
        <ConsentBoxes value={consent} onChange={setC} />
      </Panel>
    );
  }
  if (stage === 'run') {
    return (
      <Panel accent={ACCENT} kicker="The starting check" title="Where you are starting from" onClose={() => end(tallyRef.current, false)} closeLabel="Stop">
        <Runner game={game} tally={tallyRef} items={items} phase="diagnostic" form={form} reveal={false} onFinish={(t) => end(t, true)} onStop={(t) => end(t, false)} />
      </Panel>
    );
  }
  return (
    <Panel accent={ACCENT} kicker="The starting check" title="Thank you" onClose={() => close(true)} foot={<button className="cx-btn primary" onClick={() => close(true)} autoFocus>Into the Archive</button>}>
      <Summary tally={tally!} />
      <p className="cx-muted">
        This is a snapshot from a handful of tasks, not a measure of you. The answers to the ordering, judgement and classification tasks were not shown, so that the check stays a fair starting point; you will meet the ideas again in play.
      </p>
    </Panel>
  );
}

function Summary({ tally }: { tally: Tally }) {
  const kinds = Object.entries(tally.byKind);
  return (
    <div className="cx-l-summary">
      {kinds.length === 0 && tally.rubric.length === 0 && <p>No answers were recorded, and that is fine.</p>}
      {kinds.length > 0 && (
        <ul>
          {kinds.map(([k, v]) => (
            <li key={k}>
              <b>{KIND_LABEL[k as EvalItem['kind']]}</b>: {v.right} of {v.total} {k === 'recall' || k === 'caveat' ? 'by your own marking' : 'as the authors judge them'}
            </li>
          ))}
          {tally.rubric.length > 0 && (
            <li>
              <b>Writing sample</b>: kept. You ticked {tally.rubric[0]} of 4 points on the checklist.
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

/* --------------------------------- checks -------------------------------- */

export function CheckOverlay({ game, done, props }: ModuleOverlayProps) {
  const age = Number(props?.age) || 1;
  const phase: 'post' | 'delayed' = props?.phase === 'delayed' ? 'delayed' : 'post';
  const form = formFor(game, phase);
  const [items] = useState(() => checkItems(game, age, form, phase));
  const [stage, setStage] = useState<'invite' | 'run' | 'end'>('invite');
  const [tally, setTally] = useState<Tally | null>(null);
  const tallyRef = useRef<Tally>(emptyTally());
  const st = study(game);
  const ageInfo = AGES.find((a) => a.num === age);
  const name = `Age ${roman(age)}${ageInfo ? ` · ${ageInfo.title}` : ''}`;
  const close = (c: boolean) => (typeof props?.returnTo === 'string' ? game.openOverlay({ kind: 'module', id: props.returnTo }) : done(c));
  const decline = (forGood: boolean) => {
    const c = (st.checks[age] = st.checks[age] || {});
    if (forGood) {
      if (phase === 'post') c.declined = true;
      else c.delayedDeclined = true;
    }
    game.persist();
    close(false);
  };
  const end = (t: Tally) => {
    if (t.total === 0 && !t.rubric.length) {
      game.persist();
      return close(false);
    }
    const c = (st.checks[age] = st.checks[age] || {});
    c[phase] = { at: Date.now(), form, right: t.right, total: t.total };
    note(game, phase === 'post' ? `Took the check after ${name}.` : `Took the retention check for ${name}.`);
    game.persist();
    setTally(t);
    setStage('end');
    audio.sfx('discover');
  };
  const minutes = Math.max(2, Math.round(items.length * 0.8));

  if (stage === 'invite') {
    return (
      <Panel
        accent={ACCENT}
        kicker={phase === 'post' ? `Optional · about ${minutes} minutes` : `A week on · about ${minutes} minutes`}
        title={phase === 'post' ? `A short check on ${name}?` : `What stayed with you from ${name}?`}
        onClose={() => decline(false)}
        closeLabel="Not now"
        foot={
          <>
            <button className="cx-btn" onClick={() => decline(true)}>
              {phase === 'post' ? 'Not for this chapter' : 'Skip this one'}
            </button>
            <button className="cx-btn" onClick={() => decline(false)}>
              Later
            </button>
            <button className="cx-btn primary" disabled={!items.length} onClick={() => setStage('run')} autoFocus>
              Begin
            </button>
          </>
        }
      >
        <div className="cx-prose">
          {phase === 'post' ? (
            <p>
              {items.length} quick tasks while the chapter is fresh, including a piece of evidence you may not have met. Trying to recall is itself one of the best ways to remember.
            </p>
          ) : (
            <p>You asked to be offered this. {items.length} tasks on the same Age, with different questions from last time, to see what has lasted.</p>
          )}
          {!items.length && <p className="cx-muted">There are no unused tasks left for this Age.</p>}
        </div>
      </Panel>
    );
  }
  if (stage === 'run') {
    return (
      <Panel accent={ACCENT} kicker={phase === 'post' ? 'Post-chapter check' : 'Retention check'} title={name} onClose={() => end(tallyRef.current)} closeLabel="Stop">
        <Runner game={game} tally={tallyRef} items={items} phase={phase} form={form} reveal onFinish={end} onStop={end} />
      </Panel>
    );
  }
  const retention = phase === 'post' && st.consent?.retention;
  return (
    <Panel accent={ACCENT} kicker={phase === 'post' ? 'Post-chapter check' : 'Retention check'} title="Noted in your Ledger" onClose={() => close(true)} foot={<button className="cx-btn primary" onClick={() => close(true)} autoFocus>Continue</button>}>
      <Summary tally={tally!} />
      {retention && <p className="cx-muted">In {RETENTION_DELAY_DAYS} days you will be offered a short check on what stayed with you.</p>}
    </Panel>
  );
}

/* --------------------------------- study --------------------------------- */

export function StudyOverlay({ game, done, props }: ModuleOverlayProps) {
  const st = study(game);
  const [consent, setC] = useState(() => initialConsent(game));
  const [json, setJson] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const close = (c: boolean) => (typeof props?.returnTo === 'string' ? game.openOverlay({ kind: 'module', id: props.returnTo }) : done(c));
  const save = () => {
    setConsent(game, consent);
    setMsg('Your choices are saved.');
  };
  const doExport = () => {
    const text = exportStudy(game);
    setJson(text);
    try {
      const blob = new Blob([text], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `chronicle-study-${st.pid}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      setMsg('The file has been prepared. If no download started, copy the text below.');
    } catch {
      setMsg('Copy the text below to save it.');
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json || '');
      setMsg('Copied.');
    } catch {
      setMsg('Select the text and copy it by hand.');
    }
  };
  return (
    <Panel accent={ACCENT} kicker="The Reader's Ledger" title="Study and your data" onClose={() => close(true)}>
      <div className="cx-prose">
        <p>
          CHRONICLE can keep a local, anonymous record of how you do on its checks and tasks, to help a future study find out whether the game really teaches. It is
          entirely optional, and turning it off changes nothing in the game.
        </p>
        <p className="cx-muted cx-l-small">
          What is kept: which task, whether it was right, how sure you said you were, how long it took, and days since you agreed. Not kept: your name, account, dates, or
          (unless you tick the box) anything you type.
        </p>
      </div>
      <ConsentBoxes value={consent} onChange={setC} />
      <div className="cx-l-row">
        <button className="cx-btn primary" onClick={save}>
          Save my choices
        </button>
        <button className="cx-btn" onClick={doExport} disabled={!st.consent?.logging}>
          Export my log
        </button>
        <button
          className="cx-btn"
          onClick={() => {
            withdraw(game);
            setC({ logging: false, writing: false, retention: false });
            setJson(null);
            setMsg('The log is deleted and logging is off.');
          }}
          disabled={!st.consent}
        >
          Withdraw and delete
        </button>
      </div>
      <p className="cx-muted cx-l-small" aria-live="polite">
        {msg || (st.consent?.logging ? `${st.log.length} entries in the log.` : 'Logging is off.')}
      </p>
      {json && <textarea className="cx-input cx-l-json" readOnly rows={8} value={json} aria-label="Your exported log, as text" onFocus={(e) => e.currentTarget.select()} />}
      {json && (
        <button className="cx-btn small" onClick={copy}>
          Copy
        </button>
      )}
    </Panel>
  );
}
