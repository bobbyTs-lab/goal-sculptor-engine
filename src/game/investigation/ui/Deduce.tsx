/**
 * inv-deduce: statements with blanks, filled with the clues the player has
 * found, like The Case of the Golden Idol. Drag a token into a blank, or
 * choose a blank and then a token. Checking says only "solved", "two or
 * fewer are wrong" or "not yet": never which blank is wrong.
 */
import { Fragment, useEffect, useRef, useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import type { Clue } from '../types';
import { audio } from '../../engine/audio';
import { burst, centreOf } from '../../ui/juice';
import { CaseFile, Inv, MissingCase, Stamp, useInv } from './common';
import { PixelIcon } from './icons';
import { CATEGORY_META, CATEGORY_ORDER } from './meta';

type Result = 'solved' | 'nearly' | 'no' | null;

function Deduce({ inv }: { inv: Inv }) {
  const { ctl } = inv;
  const avail = ctl.deductionsAvailable();
  const firstOpen = Math.max(0, avail.findIndex((d) => !ctl.s.solved.includes(d.id)));
  const [cur, setCur] = useState(firstOpen);
  const [active, setActive] = useState<number | null>(null);
  const [held, setHeld] = useState<string | null>(null);
  const [result, setResult] = useState<Result>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [shake, setShake] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null);
  const press = useRef<{ id: string; sx: number; sy: number; moved: boolean } | null>(null);
  const suppress = useRef(false);
  const checkRef = useRef<HTMLButtonElement>(null);

  const d = avail[Math.min(cur, avail.length - 1)];
  useEffect(() => {
    setActive(null);
    setHeld(null);
    setResult(null);
    setHint(null);
  }, [d?.id]);

  if (!d)
    return (
      <CaseFile inv={inv} section="inv-deduce" title="Deductions">
        <div className="cx-empty">
          <PixelIcon name="deduce" size="3em" />
          <p className="cx-iprose">No deduction is ready yet. Gather sources, question them, and tie threads on the board: deductions open as you understand more.</p>
        </div>
      </CaseFile>
    );

  const solved = ctl.s.solved.includes(d.id);
  const filled = ctl.s.deductions[d.id] || d.blanks.map(() => null);
  const clues = ctl.knownClues();
  const missing = d.blanks.some((b) => !b.accept.some((a) => ctl.knows(a)));
  const parts = d.template.split(/\{(\d+)\}/);

  const fill = (i: number, id: string | null, el?: Element | null) => {
    if (solved) return;
    if (id) {
      const c = ctl.clue(id);
      if (!d.blanks[i]) return;
      if (c && c.category !== d.blanks[i].category) {
        setShake(i);
        window.setTimeout(() => setShake(null), 420);
        setHint(`That blank wants a ${CATEGORY_META[d.blanks[i].category].label.toLowerCase()}, not a ${CATEGORY_META[c.category].label.toLowerCase()}.`);
        audio.sfx('cancel');
        return;
      }
    }
    ctl.setBlank(d.id, i, id);
    setResult(null);
    setHint(null);
    audio.sfx(id ? 'select' : 'cancel');
    if (id) {
      const after = (ctl.s.deductions[d.id] || []).map((x, k) => (k === i ? id : x));
      const next = d.blanks.findIndex((_, k) => k > i && !after[k]);
      const wrap = d.blanks.findIndex((_, k) => !after[k]);
      const n = next >= 0 ? next : wrap;
      setActive(n >= 0 ? n : null);
      if (n < 0) window.setTimeout(() => checkRef.current?.focus(), 0);
      else document.querySelector<HTMLElement>(`[data-blank="${n}"]`)?.focus();
    }
    void el;
  };

  const tokenClick = (c: Clue) => {
    if (suppress.current || solved) return;
    if (active !== null) return fill(active, c.id);
    setHeld(held === c.id ? null : c.id);
    audio.sfx('select');
  };

  const slotClick = (i: number) => {
    if (solved) return;
    if (held) {
      // Clue-first placement: put it here, and stay in clue-first mode (do not
      // arm the next blank, or the next clue chosen would land there unasked).
      fill(i, held);
      setHeld(null);
      setActive(null);
      return;
    }
    setActive(i); // selecting never toggles off: after a fill the next blank is already chosen
    audio.sfx('select');
  };

  const check = () => {
    const r = ctl.checkDeduction(d.id);
    setResult(r.solved ? 'solved' : r.nearly ? 'nearly' : 'no');
    audio.sfx(r.solved ? 'correct' : 'wrong');
    if (r.solved && !inv.calm) {
      const [x, y] = centreOf(checkRef.current);
      burst(x, y);
    }
  };

  /* drag a token: pointer events work for mouse, pen and touch alike */
  const down = (e: React.PointerEvent, id: string) => {
    if (solved || e.button !== 0) return;
    press.current = { id, sx: e.clientX, sy: e.clientY, moved: false };
    // Down and up land on the token itself, so a plain click still fires.
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const p = press.current;
    if (!p) return;
    if (!p.moved && Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 6) p.moved = true;
    if (p.moved) setDrag({ id: p.id, x: e.clientX, y: e.clientY });
  };
  const up = (e: React.PointerEvent) => {
    const p = press.current;
    press.current = null;
    setDrag(null);
    if (!p?.moved) return;
    suppress.current = true;
    window.setTimeout(() => (suppress.current = false), 0);
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const slot = el?.closest<HTMLElement>('[data-blank]');
    if (slot) fill(Number(slot.dataset.blank), p.id);
  };

  // `active` can briefly point past the blanks of a newly chosen deduction (the reset runs after render).
  const wants = active !== null && d.blanks[active] ? d.blanks[active].category : null;
  const dragClue = drag ? ctl.clue(drag.id) : undefined;

  return (
    <CaseFile
      inv={inv}
      section="inv-deduce"
      title="Deductions"
      onEscape={() => {
        if (active !== null || held) {
          setActive(null);
          setHeld(null);
          return true;
        }
        return false;
      }}
    >
      <div className="cx-deduce">
        {avail.length > 1 && (
          <nav className="cx-ded-index" aria-label="Deductions">
            {avail.map((x, i) => {
              const done = ctl.s.solved.includes(x.id);
              return (
                <button key={x.id} className={`cx-ded-tab ${i === cur ? 'on' : ''} ${done ? 'done' : ''}`} aria-current={i === cur ? 'true' : undefined} onClick={() => (setCur(i), setActive(null), setHeld(null))}>
                  <span className="cx-ded-n">{i + 1}</span>
                  <span>{x.title}</span>
                  {done && (
                    <span className="cx-ded-done">
                      <PixelIcon name="check" /> solved
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}
        <div className="cx-ded-main">
          <article className={`cx-ded-sheet ${solved ? 'solved' : ''}`}>
            <div className="cx-inv-kicker">
              Deduction {Math.min(cur, avail.length - 1) + 1} of {avail.length}
            </div>
            <h3 className="cx-ded-title">{d.title}</h3>
            <p className="cx-ded-statement">
              {parts.map((t, k) => {
                if (k % 2 === 0) return <Fragment key={k}>{t}</Fragment>;
                const i = Number(t);
                const id = filled[i];
                const c = id ? ctl.clue(id) : undefined;
                const cat = d.blanks[i].category;
                return (
                  <button
                    key={k}
                    data-blank={i}
                    className={`cx-slot ${c ? 'filled' : ''} ${active === i ? 'active' : ''} ${shake === i ? 'shake' : ''} ${held && !solved ? 'ready' : ''}`}
                    aria-pressed={active === i}
                    aria-label={`Blank ${i + 1}, wants a ${CATEGORY_META[cat].label.toLowerCase()}: ${c ? c.label : 'empty'}${solved ? '' : '. Press Delete to clear.'}`}
                    onClick={() => slotClick(i)}
                    onKeyDown={(e) => {
                      if (e.key === 'Delete' || e.key === 'Backspace') {
                        e.preventDefault();
                        fill(i, null);
                      }
                    }}
                    disabled={solved}
                  >
                    {c ? (
                      <>
                        <PixelIcon name={CATEGORY_META[c.category].icon} /> {c.label}
                      </>
                    ) : (
                      <span className="cx-slot-cat">
                        <PixelIcon name={CATEGORY_META[cat].icon} /> {CATEGORY_META[cat].label.toLowerCase()}
                      </span>
                    )}
                  </button>
                );
              })}
            </p>
            {solved ? (
              <div className="cx-ded-outcome solved" aria-live="polite">
                <Stamp tone="gold" still={result !== 'solved' || inv.calm}>
                  Solved
                </Stamp>
                <p>{d.solved}</p>
              </div>
            ) : (
              <div className="cx-ded-actions">
                <button ref={checkRef} className="cx-ibtn primary" onClick={check} disabled={filled.some((x) => !x)}>
                  <PixelIcon name="seal" /> Check the deduction
                </button>
                <div className="cx-ded-result" aria-live="polite">
                  {result === 'nearly' && (
                    <span className="nearly">
                      <PixelIcon name="quill" /> Two or fewer are wrong.
                    </span>
                  )}
                  {result === 'no' && (
                    <span className="no">
                      <PixelIcon name="close" /> Not yet.
                    </span>
                  )}
                  {!result && hint && <span className="hint">{hint}</span>}
                  {!result && !hint && filled.some((x) => !x) && <span className="hint">Fill every blank, then check.</span>}
                </div>
              </div>
            )}
          </article>

          <section className="cx-typecase" aria-label="Your clues">
            <div className="cx-typecase-head">
              <h3 className="cx-ih3">
                <PixelIcon name="quill" /> Your clues
              </h3>
              <span className="cx-imuted">
                {wants
                  ? `Choose a ${CATEGORY_META[wants].label.toLowerCase()} for blank ${active! + 1}.`
                  : held
                    ? 'Now choose a blank for it.'
                    : 'Drag a clue into a blank, or choose a blank, then a clue.'}
              </span>
            </div>
            {missing && !solved && <p className="cx-missing">Some words this deduction needs are still to be found.</p>}
            <div className="cx-cases">
              {CATEGORY_ORDER.filter((cat) => clues.some((c) => c.category === cat)).map((cat) => (
                <div key={cat} className={`cx-case ${wants && wants !== cat ? 'off' : ''}`}>
                  <div className="cx-case-label">
                    <PixelIcon name={CATEGORY_META[cat].icon} /> {CATEGORY_META[cat].label}
                  </div>
                  <div className="cx-case-slugs">
                    {clues
                      .filter((c) => c.category === cat)
                      .map((c) => {
                        const used = filled.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            data-token={c.id}
                            className={`cx-slug ${held === c.id ? 'held' : ''} ${used ? 'used' : ''} ${drag?.id === c.id ? 'dragging' : ''}`}
                            aria-pressed={held === c.id}
                            aria-disabled={(wants && wants !== cat) || solved ? true : undefined}
                            onClick={() => (wants && wants !== cat ? fill(active!, c.id) : tokenClick(c))}
                            onPointerDown={(e) => down(e, c.id)}
                            onPointerMove={move}
                            onPointerUp={up}
                            onPointerCancel={() => {
                              press.current = null;
                              setDrag(null);
                            }}
                          >
                            {c.label}
                            {used && <span className="cx-slug-used" aria-label="in use" />}
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      {drag && dragClue && (
        <div className="cx-slug cx-slug-ghost" style={{ left: drag.x, top: drag.y }} aria-hidden>
          {dragClue.label}
        </div>
      )}
    </CaseFile>
  );
}

export function DeduceOverlay(p: ModuleOverlayProps) {
  const inv = useInv(p);
  return inv ? <Deduce inv={inv} /> : <MissingCase p={p} />;
}
