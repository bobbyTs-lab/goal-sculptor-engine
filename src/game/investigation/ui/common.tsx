/**
 * Shared pieces of the investigation interface: the case-file shell, the
 * breakthrough moment, journal notices, the certainty ladder, document
 * slips, clue tokens and the typewriter.
 */
import { ReactNode, useCallback, useEffect, useId, useReducer, useRef, useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import type { Game } from '../../Game';
import type { InvestigationController } from '../controller';
import type { Breakthrough, Certainty, Clue, Investigation, SourceDoc } from '../types';
import { getController, onControllerChange, onInvestigationEvent, resolveQuest } from '../session';
import { useKeys } from '../../ui/hooks';
import { audio } from '../../engine/audio';
import { burst } from '../../ui/juice';
import { PixelIcon } from './icons';
import { AUTH_META, CATEGORY_META, CERTAINTY_META, KIND_META, LADDER, authenticityNote, calibrationOffset, calibrationVerdict, listJoin, regionName } from './meta';

/* --------------------------------- context --------------------------------- */

export interface Inv {
  game: Game;
  done: (completed: boolean) => void;
  q: Investigation;
  ctl: InvestigationController;
  props: Record<string, unknown>;
  /** Reduced motion: from the game setting or the system preference. */
  calm: boolean;
  readable: boolean;
}

export interface BackRef {
  id: string;
  props?: Record<string, unknown>;
}

export function prefersCalm(game: Game): boolean {
  if (game.save.settings.reduceMotion) return true;
  try {
    return !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/** Resolve the overlay's quest and controller, and re-render on every change. */
export function useInv(p: ModuleOverlayProps): Inv | null {
  const props = p.props || {};
  const q = resolveQuest(props.quest);
  const ctl = q ? getController(p.game, q) : undefined;
  const [, force] = useReducer((x: number) => x + 1, 0);
  const qid = q?.id;
  useEffect(() => onControllerChange((id) => id === qid && force()), [qid]);
  if (!q || !ctl) return null;
  return { game: p.game, done: p.done, q, ctl, props, calm: prefersCalm(p.game), readable: !!p.game.save.settings.readableFont };
}

/** Open another investigation overlay for the same quest. */
export function go(inv: Inv, id: string, extra: Record<string, unknown> = {}) {
  audio.sfx('page');
  inv.game.openOverlay({ kind: 'module', id, props: { quest: inv.q.id, ...extra } });
}

/** Back to where the player came from, or close. */
export function leave(inv: Inv) {
  const back = inv.props.back as BackRef | undefined;
  if (back?.id) {
    audio.sfx('page');
    inv.game.openOverlay({ kind: 'module', id: back.id, props: { quest: inv.q.id, ...(back.props || {}) } });
  } else {
    audio.sfx('cancel');
    inv.done(false);
  }
}

/* ---------------------------------- shell ---------------------------------- */

interface Section {
  id: string;
  label: string;
  icon: string;
  when?: (c: InvestigationController) => boolean;
}

/**
 * Whether the stage a goal names ('seminar' or 'transfer') is open to the
 * player: every line of inquiry before it in the journal is done. Neither the
 * controller nor the Archive's seminar alcove gates the seminar, so this is
 * the moment the case itself asks for it (it becomes the current lead).
 */
export function stageOpen(c: InvestigationController, stage: 'seminar' | 'transfer'): boolean {
  const goals = c.goals();
  const at = c.q.goals.findIndex((g) => g.done === stage);
  const before = at >= 0 ? goals.slice(0, at) : goals.filter((_, i) => c.q.goals[i].done !== 'seminar' && c.q.goals[i].done !== 'transfer');
  return before.every((g) => g.done);
}

/** Evidence goals still open before the seminar (0 when it is the lead or later). */
export function openBefore(c: InvestigationController, stage: 'seminar' | 'transfer'): number {
  const goals = c.goals();
  const at = c.q.goals.findIndex((g) => g.done === stage);
  return (at >= 0 ? goals.slice(0, at) : goals).filter((g) => !g.done).length;
}

export const SECTIONS: Section[] = [
  { id: 'inv-journal', label: 'Journal', icon: 'journal' },
  { id: 'inv-board', label: 'Board', icon: 'board' },
  { id: 'inv-deduce', label: 'Deductions', icon: 'deduce' },
  { id: 'inv-judge', label: 'Conclusions', icon: 'judge' },
  { id: 'inv-seminar', label: 'Seminar', icon: 'seminar', when: (c) => !!c.s.seminar || stageOpen(c, 'seminar') },
  { id: 'inv-transfer', label: 'Transfer', icon: 'transfer', when: (c) => !!c.s.transfer || !!c.s.seminar?.done || stageOpen(c, 'transfer') },
  { id: 'inv-report', label: 'Report', icon: 'report', when: (c) => !!c.s.transfer?.done },
];

/** Plain text of a heading node, for a tooltip when it is too long to show whole. */
const plain = (n: ReactNode): string | undefined => (typeof n === 'string' || typeof n === 'number' ? String(n) : undefined);

/** The darkened, lamplit scene every investigation overlay sits on. */
export function Scrim({ inv, children, className = '' }: { inv: Inv; children: ReactNode; className?: string }) {
  return (
    <div className={`cx-inv ${className}`} data-readable={inv.readable ? '' : undefined} data-calm={inv.calm ? '' : undefined}>
      <div className="cx-inv-lamp" aria-hidden />
      <div className="cx-inv-motes" aria-hidden>
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ ['--i' as string]: i }} />
        ))}
      </div>
      {children}
    </div>
  );
}

export function CaseFile(props: {
  inv: Inv;
  section: string;
  title: ReactNode;
  kicker?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Return true when Escape was handled inside (e.g. a picker closed). */
  onEscape?: () => boolean;
}) {
  const { inv, section } = props;
  const back = inv.props.back as BackRef | undefined;
  const titleId = useId();
  const blocking = useRef(false);
  const close = () => leave(inv);
  useKeys(
    {
      Escape: () => {
        if (blocking.current) return;
        if (props.onEscape?.()) return;
        close();
      },
    },
    [props.onEscape, back],
  );
  const tabs = SECTIONS.filter((s) => s.id === section || !s.when || s.when(inv.ctl));
  return (
    <Scrim inv={inv}>
      <div className={`cx-inv-folio ${props.className || ''}`} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <i className="cx-inv-corner tl" aria-hidden />
        <i className="cx-inv-corner tr" aria-hidden />
        <i className="cx-inv-corner bl" aria-hidden />
        <i className="cx-inv-corner br" aria-hidden />
        <header className="cx-inv-head">
          <div className="cx-inv-plate">
            <div className="cx-inv-kicker" title={plain(props.kicker ?? inv.q.setting)}>
              {props.kicker ?? inv.q.setting}
            </div>
            <h2 className="cx-inv-title" id={titleId} title={plain(props.title)}>
              {props.title}
            </h2>
          </div>
          <nav className="cx-inv-tabs" aria-label="Case file">
            {tabs.map((t) => (
              <button
                key={t.id}
                className={`cx-inv-tab ${t.id === section ? 'on' : ''}`}
                aria-current={t.id === section ? 'page' : undefined}
                aria-label={t.label}
                onClick={() => t.id !== section && go(inv, t.id)}
              >
                <PixelIcon name={t.icon} />
                <span>{t.label}</span>
              </button>
            ))}
          </nav>
          <button className="cx-inv-x" onClick={close} aria-label={back ? 'Back' : 'Close the case file'}>
            <PixelIcon name={back ? 'back' : 'close'} />
            <span>{back ? 'Back' : 'Close'}</span>
            <kbd>Esc</kbd>
          </button>
        </header>
        <div className="cx-inv-body">{props.children}</div>
      </div>
      <Moments inv={inv} blocking={blocking} />
    </Scrim>
  );
}

/* --------------------------- breakthroughs & notes -------------------------- */

/** Breakthrough moments and journal notices for this quest, from the event bus. */
export function Moments({ inv, blocking }: { inv: Inv; blocking?: { current: boolean } }) {
  const [queue, setQueue] = useState<Breakthrough[]>([]);
  const [notes, setNotes] = useState<{ key: number; text: string; kind: string }[]>([]);
  const seq = useRef(0);
  const qid = inv.q.id;
  const ctl = inv.ctl;
  useEffect(
    () =>
      onInvestigationEvent((e) => {
        if (e.quest !== qid) return;
        if (e.type === 'breakthrough') setQueue((xs) => [...xs, e.breakthrough]);
        if (e.type === 'learned') {
          const add = e.ids
            .map((id) => {
              const s = ctl.source(id);
              if (s) return { text: s.title, kind: 'Source' };
              const c = ctl.clue(id);
              if (c) return { text: c.label, kind: 'Clue' };
              return null;
            })
            .filter(Boolean) as { text: string; kind: string }[];
          if (!add.length) return;
          const items = add.map((a) => ({ ...a, key: ++seq.current }));
          setNotes((ns) => [...ns, ...items].slice(-4));
          window.setTimeout(() => setNotes((ns) => ns.filter((n) => !items.some((i) => i.key === n.key))), 3600);
        }
      }),
    [qid, ctl],
  );
  if (blocking) blocking.current = queue.length > 0;
  const b = queue[0];
  return (
    <>
      <div className="cx-notices" aria-live="polite">
        {notes.map((n) => (
          <div key={n.key} className="cx-notice" title={n.text}>
            <PixelIcon name={n.kind === 'Source' ? 'letter' : 'quill'} />
            <span>
              <b>{n.kind === 'Source' ? 'Source found' : 'Clue noted'}</b> {n.text}
            </span>
          </div>
        ))}
      </div>
      {b && <BreakthroughMoment key={b.id} inv={inv} b={b} onClose={() => setQueue((xs) => xs.slice(1))} />}
    </>
  );
}

export function BreakthroughMoment({ inv, b, onClose }: { inv: Inv; b: Breakthrough; onClose: () => void }) {
  const id = useId();
  useEffect(() => {
    audio.sfx('discover');
    if (!inv.calm) burst(window.innerWidth / 2, window.innerHeight * 0.32, ['#ffe08a', '#fff4c8', '#f8c060', '#e8a040']);
  }, [b.id, inv.calm]);
  useKeys(
    {
      Escape: onClose,
      Enter: (e) => {
        e.preventDefault();
        onClose();
      },
    },
    [onClose],
  );
  const regions = [...new Set((b.resolves || []).map(regionName))];
  return (
    <div className="cx-moment" role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`}>
      <div className="cx-moment-card">
        <div className="cx-moment-stamp" aria-hidden>
          Breakthrough
        </div>
        <div className="cx-inv-kicker">Breakthrough</div>
        <h3 id={`${id}-t`} className="cx-moment-title">
          {b.title}
        </h3>
        <p id={`${id}-d`} className="cx-moment-text">
          {b.text}
        </p>
        <figure className="cx-resolve">
          <div className="cx-resolve-img" aria-hidden />
          <div className="cx-resolve-hatch" aria-hidden />
          <figcaption>
            <PixelIcon name="star" />{' '}
            {regions.length
              ? `The sketch resolves: ${listJoin(regions)} ${regions.length > 1 ? 'return' : 'returns'} to full colour in the reconstruction.`
              : 'The sketch sharpens: another page of the Atlas fills in.'}
          </figcaption>
        </figure>
        <button className="cx-ibtn primary" autoFocus onClick={onClose}>
          Continue <kbd>Enter</kbd>
        </button>
      </div>
    </div>
  );
}

/* ------------------------------ small pieces ------------------------------ */

export function Stamp({ children, tone = 'ink', still }: { children: ReactNode; tone?: 'ink' | 'red' | 'gold'; still?: boolean }) {
  return <span className={`cx-istamp ${tone} ${still ? 'still' : ''}`}>{children}</span>;
}

export function AuthLabel({ src }: { src: SourceDoc }) {
  const m = AUTH_META[src.authenticity];
  return (
    <div className={`cx-auth ${src.authenticity}`}>
      <Stamp tone={src.authenticity === 'composite' ? 'red' : 'ink'} still>
        {m.stamp}
      </Stamp>
      <p>{authenticityNote(src)}</p>
    </div>
  );
}

export function DocSlip({
  src,
  onClick,
  aside,
  label,
  className = '',
}: {
  src: SourceDoc;
  onClick?: () => void;
  aside?: ReactNode;
  label?: string;
  className?: string;
}) {
  const k = KIND_META[src.kind];
  const body = (
    <>
      <span className="cx-slip-kind">
        <PixelIcon name={k.icon} /> {k.label}
        {src.authenticity === 'composite' && <span className="cx-slip-comp">composite</span>}
      </span>
      <span className="cx-slip-title">{src.title}</span>
      <span className="cx-slip-by">
        {src.creator} · {src.date}
      </span>
      {aside}
    </>
  );
  return onClick ? (
    <button className={`cx-slip art-${k.art} ${className}`} onClick={onClick} aria-label={label}>
      {body}
    </button>
  ) : (
    <div className={`cx-slip art-${k.art} ${className}`}>{body}</div>
  );
}

export function Token({ clue, small }: { clue: Clue; small?: boolean }) {
  return (
    <span className={`cx-token ${small ? 'small' : ''}`} data-cat={clue.category}>
      <PixelIcon name={CATEGORY_META[clue.category].icon} />
      <span>{clue.label}</span>
    </span>
  );
}

export function Pips({ n }: { n: number }) {
  return (
    <span className="cx-pips" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} className={i < n ? 'f' : ''} />
      ))}
    </span>
  );
}

/**
 * The five-step certainty ladder: native radios (arrow keys, screen readers),
 * each step with words and pips. With `accept`, it shows where the evidence sits.
 */
export function Ladder({
  name,
  value,
  onPick,
  locked,
  accept,
  label,
}: {
  name: string;
  value?: Certainty;
  onPick?: (c: Certainty) => void;
  locked?: boolean;
  accept?: Certainty[];
  label: string;
}) {
  return (
    <div className={`cx-ladder ${locked ? 'locked' : ''}`} role="radiogroup" aria-label={label}>
      {LADDER.map((c) => {
        const m = CERTAINTY_META[c];
        const on = value === c;
        const ev = !!accept?.includes(c);
        return (
          <label key={c} className={`cx-rung ${on ? 'on' : ''} ${ev ? 'ev' : ''}`} title={m.gloss}>
            <input type="radio" name={name} value={c} checked={on} disabled={locked} onChange={() => onPick?.(c)} />
            <Pips n={m.pips} />
            <span className="cx-rung-label">{m.label}</span>
            {accept && (on || ev) && (
              <span className="cx-rung-marks">
                {on && <em className="you">your call</em>}
                {ev && <em className="ev">the evidence</em>}
              </span>
            )}
          </label>
        );
      })}
    </div>
  );
}

export function CalibrationNote({ pick, accept, why }: { pick?: Certainty; accept: Certainty[]; why: string }) {
  const off = calibrationOffset(pick, accept);
  return (
    <div className={`cx-calib ${off === 0 ? 'ok' : off === null ? 'none' : Math.abs(off) === 1 ? 'near' : 'far'}`}>
      <div className="cx-calib-verdict">
        <PixelIcon name={off === 0 ? 'check' : 'quill'} /> {calibrationVerdict(off)}
      </div>
      <p>{why}</p>
    </div>
  );
}

/** Text that types itself; instant when motion is reduced. Blips like the game's dialogue. */
export function useTypewriter(text: string, cps: number, instant: boolean) {
  const [n, setN] = useState(instant ? text.length : 0);
  const skip = useRef(false);
  useEffect(() => {
    skip.current = false;
    if (instant || !text) {
      setN(text.length);
      return;
    }
    setN(0);
    let raf = 0;
    let last = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      if (skip.current) return;
      const k = Math.min(text.length, Math.floor(((now - t0) / 1000) * Math.max(10, cps)));
      if (Math.floor(k / 3) !== Math.floor(last / 3) && text[k - 1] !== ' ') audio.sfx('blip');
      last = k;
      setN(k);
      if (k < text.length) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, cps, instant]);
  const finish = useCallback(() => {
    skip.current = true;
    setN(text.length);
  }, [text]);
  return { shown: text.slice(0, n), done: n >= text.length, finish };
}

/** Shown when an overlay is opened without a quest it can find. */
export function MissingCase({ p }: { p: ModuleOverlayProps }) {
  useKeys({ Escape: () => p.done(false) }, [p.done]);
  return (
    <div className="cx-inv">
      <div className="cx-inv-folio small" role="dialog" aria-modal="true" aria-label="Case file not found">
        <div className="cx-inv-body pad">
          <p className="cx-iprose">This case file could not be found in the Archive.</p>
          <button className="cx-ibtn" onClick={() => p.done(false)}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
