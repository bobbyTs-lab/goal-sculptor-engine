import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { useKeys, shuffled } from './hooks';
import { burst, centreOf } from './juice';
import { SKILL_HINTS } from './hints';
import type { Question } from '../content/types';
import type { Game } from '../Game';
import { audio } from '../engine/audio';

export function Panel(props: {
  accent?: string;
  kicker?: string;
  title: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  children: ReactNode;
  foot?: ReactNode;
  wide?: boolean;
}) {
  useKeys({ Escape: () => props.onClose?.() }, [props.onClose]);
  return (
    <div className="cx-overlay" role="dialog" aria-modal="true" aria-label={typeof props.title === 'string' ? props.title : undefined}>
      <div className="cx-panel" style={{ ['--accent' as string]: props.accent || '#e8c060', width: props.wide ? 'min(980px, 100%)' : undefined }}>
        <div className="cx-head">
          <div>
            {props.kicker && <div className="cx-kicker">{props.kicker}</div>}
            <div className="cx-title">{props.title}</div>
          </div>
          {props.onClose && (
            <button className="cx-btn small cx-close" onClick={props.onClose} aria-label="Close">
              {props.closeLabel || 'Close'} <span className="cx-muted">Esc</span>
            </button>
          )}
        </div>
        <div className="cx-body">{props.children}</div>
        {props.foot && <div className="cx-foot">{props.foot}</div>}
      </div>
    </div>
  );
}

/**
 * One multiple-choice item with elaborated feedback on every option.
 * `exam` mode (the Viva): one attempt, and nothing is revealed (no colours,
 * sounds, feedback or explanation), so retakes cannot harvest answers.
 * `seed` reshuffles the options, e.g. per exam attempt.
 */
export function QuestionCard({
  q,
  game,
  onSolved,
  exam,
  onExamAnswer,
  seed = '',
}: {
  q: Question;
  game: Game;
  onSolved: () => void;
  exam?: boolean;
  onExamAnswer?: (ok: boolean) => void;
  seed?: string;
}) {
  const order = useMemo(() => shuffled(q.options.map((_, i) => i), q.id + seed), [q, seed]);
  const [picks, setPicks] = useState<number[]>([]);
  const [multiSel, setMultiSel] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const [solved, setSolved] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [hint, setHint] = useState(false);
  const recorded = useRef(false);
  // Scaffolding fades: hints are offered only while this skill's first-try accuracy is low.
  const stat = game.skillStats()[q.skill];
  const offerHint = !exam && (stat.total < 4 || stat.right / stat.total < 0.6);

  useEffect(() => {
    setPicks([]);
    setMultiSel(new Set());
    setChecked(false);
    setSolved(false);
    setShowAll(false);
    setHint(false);
    recorded.current = false;
  }, [q]);

  const finish = solved || (exam && picks.length > 0) || (exam && checked);

  const pick = (oi: number, el?: Element | null) => {
    if (finish) return;
    if (q.multi) {
      const s = new Set(multiSel);
      if (s.has(oi)) s.delete(oi);
      else s.add(oi);
      setMultiSel(s);
      setChecked(false);
      audio.sfx('select');
      return;
    }
    if (picks.includes(oi)) return;
    const ok = !!q.options[oi].correct;
    if (!recorded.current) {
      recorded.current = true;
      game.recordAnswer(q.id, ok, q.skill);
      onExamAnswer?.(ok);
    } else game.recordAnswer(q.id, ok, q.skill);
    setPicks([...picks, oi]);
    if (exam) {
      audio.sfx('select');
      return;
    }
    audio.sfx(ok ? 'correct' : 'wrong');
    if (ok) {
      setSolved(true);
      const [x, y] = centreOf(el);
      burst(x, y);
    }
  };

  const checkMulti = () => {
    const ok = q.options.every((o, i) => !!o.correct === multiSel.has(i));
    game.recordAnswer(q.id, ok, q.skill);
    if (!recorded.current) {
      recorded.current = true;
      onExamAnswer?.(ok);
    }
    setChecked(true);
    audio.sfx(exam ? 'select' : ok ? 'correct' : 'wrong');
    if (ok && !exam) setSolved(true);
  };

  useKeys(
    {
      '1': () => order[0] !== undefined && pick(order[0]),
      '2': () => order[1] !== undefined && pick(order[1]),
      '3': () => order[2] !== undefined && pick(order[2]),
      '4': () => order[3] !== undefined && pick(order[3]),
      '5': () => order[4] !== undefined && pick(order[4]),
      Enter: (e) => {
        if (finish) {
          e.preventDefault();
          onSolved();
        }
      },
    },
    [order, picks, multiSel, finish],
  );

  return (
    <div>
      <div className="cx-prompt">{q.prompt}</div>
      {q.multi && <div className="cx-muted" style={{ fontSize: 15, marginBottom: 6 }}>Select all that apply, then check.</div>}
      {offerHint && !finish && picks.length === 0 && (
        <div style={{ margin: '0 0 6px' }}>
          {hint ? (
            <div className="cx-feedback neutral" style={{ marginLeft: 0 }}>
              <b className="cx-gold">Minerva:</b> {SKILL_HINTS[q.skill]}
            </div>
          ) : (
            <button className="cx-btn small" onClick={() => setHint(true)}>
              Ask Minerva for a nudge
            </button>
          )}
        </div>
      )}
      {order.map((oi, k) => {
        const o = q.options[oi];
        const picked = q.multi ? multiSel.has(oi) : picks.includes(oi);
        const reveal = !exam && (q.multi ? checked : picked);
        const cls = reveal ? (o.correct ? (q.multi && !picked ? 'wrong' : 'right') : picked ? 'wrong' : '') : '';
        const showFb = !exam && ((q.multi ? checked && (picked || o.correct) : picked) || showAll);
        return (
          <div key={oi}>
            <button className={`cx-btn cx-option ${cls} ${picked ? 'picked' : ''}`} onClick={(e) => pick(oi, e.currentTarget)} aria-pressed={picked}>
              <span className="cx-key">{q.multi ? (picked ? '■' : '□') : k + 1}</span>
              <span>{o.text}</span>
            </button>
            {showFb && <div className={`cx-feedback ${o.correct ? 'right' : picked ? 'wrong' : 'neutral'}`}>{o.feedback}</div>}
          </div>
        );
      })}
      {q.multi && !finish && (
        <button className="cx-btn" onClick={checkMulti} disabled={multiSel.size === 0}>
          Check
        </button>
      )}
      {exam && finish && (
        <div className="cx-lesson" aria-live="polite">
          Answer recorded. The committee gives no sign either way.
        </div>
      )}
      {!exam && (finish || (picks.length > 0 && !solved)) && (
        <div className="cx-lesson" aria-live="polite">
          {finish ? (
            <>
              <strong className="cx-gold">{solved ? 'Well reasoned. ' : 'Noted. '}</strong>
              {q.explanation}
            </>
          ) : (
            <span>Not quite — read the feedback, then try another option.</span>
          )}
        </div>
      )}
      {finish && (
        <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
          {!showAll && !exam && (
            <button className="cx-btn small" onClick={() => setShowAll(true)}>
              Why the other options fail
            </button>
          )}
          <button className="cx-btn primary" onClick={onSolved} autoFocus>
            Continue <span className="cx-muted">↵</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function Steps({ n, i }: { n: number; i: number }) {
  return (
    <div className="cx-steps" aria-hidden>
      {Array.from({ length: n }, (_, k) => (
        <span key={k} className={k <= i ? 'on' : ''} />
      ))}
    </div>
  );
}
