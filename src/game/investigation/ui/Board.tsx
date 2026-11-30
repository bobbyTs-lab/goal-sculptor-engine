/**
 * inv-board: the evidence board. A corkboard of source and hypothesis cards.
 * Drag cards, pin them, and tie typed threads between two cards. Every
 * attempt goes to controller.link; only relations the authors recognise are
 * kept. Colour, line pattern and a label distinguish each kind of thread.
 *
 * Keyboard: select card A (Enter), select card B, pick the type (1–6).
 * Arrow keys move the focused card; P pins it.
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import type { Hypothesis, LinkType, SourceDoc } from '../types';
import { linkKey } from '../controller';
import { hash } from '../../engine/rng';
import { audio } from '../../engine/audio';
import { CaseFile, Inv, MissingCase, go, useInv } from './common';
import { PixelIcon } from './icons';
import { speakerOf } from './cast';
import { KIND_META, LINK_META, LINK_TYPES, wrongLinkHint } from './meta';
import { CardUi, questUi } from './store';

export const CARD_W = 11; // em
const COL = 15.8;
const ROW = 10.4;

interface CardDef {
  id: string;
  kind: 'source' | 'hypothesis';
  title: string;
  sub: string;
  src?: SourceDoc;
  hyp?: Hypothesis;
}

type Pt = { x: number; y: number };
type Rect = { x: number; y: number; w: number; h: number };

function jitter(id: string, k: number) {
  return (((hash(id + k) % 1000) / 1000) - 0.5) * 0.9;
}

/**
 * Where a card sits until the player moves it, like a detective's board:
 * hypotheses down the middle, sources alternating left and right of them,
 * so threads radiate inward. Uses measured heights (em).
 */
export function defaultLayout(cards: CardDef[], heights: Record<string, number> = {}): Record<string, CardUi> {
  const out: Record<string, CardUi> = {};
  const h = (id: string) => heights[id] || 8;
  const col = [1.2, 1.2 + COL, 1.2 + 2 * COL];
  const y = [2, 2.6, 2];
  cards
    .filter((c) => c.kind === 'source')
    .forEach((c, i) => {
      const side = i % 2 === 0 ? 0 : 2;
      out[c.id] = { x: col[side] + jitter(c.id, 1), y: y[side] + jitter(c.id, 2) };
      y[side] += Math.max(ROW - 2.2, h(c.id)) + 2.4;
    });
  cards
    .filter((c) => c.kind === 'hypothesis')
    .forEach((c) => {
      out[c.id] = { x: col[1] + jitter(c.id, 3), y: y[1] + jitter(c.id, 4) };
      y[1] += h(c.id) + 3.2;
    });
  return out;
}

/** The point where the line from a rect's centre toward `to` leaves the rect. */
function edgePoint(r: Rect, to: Pt, inset = 0.25): Pt {
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;
  const dx = to.x - cx;
  const dy = to.y - cy;
  if (!dx && !dy) return { x: cx, y: cy };
  const t = Math.min((r.w / 2 - inset) / Math.abs(dx || 1e-9), (r.h / 2 - inset) / Math.abs(dy || 1e-9));
  return { x: cx + dx * t, y: cy + dy * t };
}

/** A thread sags like yarn: a quadratic curve with its control point pulled down. */
function sag(p1: Pt, p2: Pt) {
  const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
  const c = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 + Math.min(3, len * 0.14) };
  const at = (t: number): Pt => ({
    x: (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * c.x + t * t * p2.x,
    y: (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * c.y + t * t * p2.y,
  });
  const tangent = (t: number): Pt => ({ x: 2 * (1 - t) * (c.x - p1.x) + 2 * t * (p2.x - c.x), y: 2 * (1 - t) * (c.y - p1.y) + 2 * t * (p2.y - c.y) });
  return { d: `M${p1.x.toFixed(2)} ${p1.y.toFixed(2)} Q${c.x.toFixed(2)} ${c.y.toFixed(2)} ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`, at, tangent };
}

function Thread({ p1, p2, type, ghost, fresh }: { p1: Pt; p2: Pt; type: LinkType; ghost?: boolean; fresh?: boolean }) {
  const m = LINK_META[type];
  const s = sag(p1, p2);
  const colour = ghost ? '#6b5a48' : m.colour;
  let arrow: string | null = null;
  if (m.directed && !ghost) {
    const p = s.at(0.64);
    const tg = s.tangent(0.64);
    const l = Math.hypot(tg.x, tg.y) || 1;
    const d = { x: tg.x / l, y: tg.y / l };
    const n = { x: -d.y, y: d.x };
    const tip = { x: p.x + d.x * 0.5, y: p.y + d.y * 0.5 };
    const bl = { x: p.x - d.x * 0.3 + n.x * 0.36, y: p.y - d.y * 0.3 + n.y * 0.36 };
    const br = { x: p.x - d.x * 0.3 - n.x * 0.36, y: p.y - d.y * 0.3 - n.y * 0.36 };
    arrow = `${tip.x},${tip.y} ${bl.x},${bl.y} ${br.x},${br.y}`;
  }
  return (
    <g className={`cx-thread ${ghost ? 'ghost' : ''} ${fresh ? 'fresh' : ''}`}>
      <path d={s.d} fill="none" stroke="rgba(255,246,222,0.55)" strokeWidth={m.double ? 0.5 : 0.36} strokeLinecap="round" />
      <path
        d={s.d}
        fill="none"
        stroke={colour}
        strokeWidth={m.double ? 0.32 : m.dots ? 0.24 : 0.17}
        strokeDasharray={ghost ? '0.4 0.3' : m.dash || undefined}
        strokeLinecap={m.dots ? 'round' : 'butt'}
      />
      {m.double && !ghost && <path d={s.d} fill="none" stroke="#efe0bb" strokeWidth={0.1} />}
      {arrow && <polygon points={arrow} fill={colour} stroke="rgba(255,246,222,0.7)" strokeWidth={0.06} />}
      <circle cx={p1.x} cy={p1.y} r={0.2} className="cx-knot" />
      <circle cx={p2.x} cy={p2.y} r={0.2} className="cx-knot" />
    </g>
  );
}

/** A sample of each thread's pattern, for the legend and the picker. */
export function LineSample({ type }: { type: LinkType }) {
  const m = LINK_META[type];
  const arrow = m.directed ? <polygon points="3.1,0.5 2.6,0.18 2.6,0.82" fill={m.colour} /> : null;
  return (
    <svg className="cx-linesample" viewBox="0 0 3.4 1" aria-hidden>
      <rect x="0" y="0" width="3.4" height="1" fill="#c99d6a" rx="0.08" />
      <path d="M0.2 0.5 H3" stroke={m.colour} strokeWidth={m.double ? 0.3 : m.dots ? 0.22 : 0.16} strokeDasharray={m.dash || undefined} strokeLinecap={m.dots ? 'round' : 'butt'} fill="none" />
      {m.double && <path d="M0.2 0.5 H3" stroke="#efe0bb" strokeWidth={0.09} fill="none" />}
      {arrow}
    </svg>
  );
}

const cardSel = (id: string) => `[data-card="${id.replace(/["\\]/g, '\\$&')}"]`;
/** Shorten at a word boundary. */
const short = (s: string, n = 34) => {
  if (s.length <= n) return s;
  const cut = s.slice(0, n - 1);
  const sp = cut.lastIndexOf(' ');
  return (sp > n * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,.;:]+$/, '') + '…';
};

function Board({ inv }: { inv: Inv }) {
  const { ctl, q, game } = inv;
  const u = questUi(game, q.id);
  const cards: CardDef[] = useMemo(
    () => [
      ...ctl.knownSources().map((s) => ({ id: s.id, kind: 'source' as const, title: s.title, sub: `${s.creator} · ${s.date}`, src: s })),
      ...q.hypotheses.map((h) => ({ id: h.id, kind: 'hypothesis' as const, title: h.statement, sub: h.heldBy ? `Held by ${speakerOf(q, h.heldBy).name}` : 'A working hypothesis', hyp: h })),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ctl, q, ctl.s.known.length],
  );
  const [live, setLive] = useState<Record<string, Pt>>({});
  const [heights, setHeights] = useState<Record<string, number>>({});
  const defaults = useMemo(() => defaultLayout(cards, heights), [cards, heights]);
  const [unit, setUnit] = useState(17);
  const [sel, setSel] = useState<{ a: string | null; b: string | null }>({ a: null, b: null });
  const [focusId, setFocusId] = useState<string | null>(typeof inv.props.focus === 'string' ? (inv.props.focus as string) : null);
  const [thread, setThread] = useState<{ from: string; to: Pt } | null>(null);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'no' | 'info'; text: string; why?: string } | null>(null);
  const [ghost, setGhost] = useState<{ a: string; b: string; k: number } | null>(null);
  const [freshLink, setFreshLink] = useState<string | null>(null);
  const [bench, setBench] = useState(false);
  const [form, setForm] = useState<{ a: string; type: LinkType; b: string }>({ a: '', type: 'supports', b: '' });
  const surface = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);
  const suppress = useRef(false);
  const [freshIds] = useState(() => new Set(cards.filter((c) => !u.boardSeen.includes(c.id)).map((c) => c.id)));

  const isHyp = (id: string) => q.hypotheses.some((h) => h.id === id);
  const cardOf = (id: string) => cards.find((c) => c.id === id);
  const posOf = (id: string): CardUi => ({ ...(defaults[id] || { x: 1, y: 1 }), ...(u.pos[id] || {}), ...(live[id] || {}) });
  const rectOf = (id: string): Rect => {
    const p = posOf(id);
    return { x: p.x, y: p.y, w: CARD_W, h: heights[id] || 7 };
  };

  // Measure: the em size, and each card's height in em (threads attach to edges).
  // Runs after every render; the state updates are guarded, so it settles at once.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const el = surface.current;
    if (!el) return;
    const fs = parseFloat(getComputedStyle(el).fontSize) || 17;
    if (Math.abs(fs - unit) > 0.1) setUnit(fs);
    const next: Record<string, number> = {};
    let changed = false;
    el.querySelectorAll<HTMLElement>('[data-card]').forEach((c) => {
      const id = c.dataset.card!;
      const h = c.offsetHeight / fs;
      next[id] = h;
      if (heights[id] === undefined || Math.abs(heights[id] - h) > 0.05) changed = true;
    });
    if (changed) setHeights(next);
  });

  // Mark every card on the board as seen when the player leaves.
  useEffect(
    () => () => {
      const seen = new Set(u.boardSeen);
      cards.forEach((c) => seen.add(c.id));
      if (seen.size !== u.boardSeen.length) {
        u.boardSeen = [...seen];
        game.persist();
      }
    },
    [cards, u, game],
  );

  // Arriving with a focus (e.g. "Take it to the board"): scroll it into view.
  useEffect(() => {
    if (!focusId) return;
    const card = surface.current?.querySelector<HTMLElement>(cardSel(focusId));
    const cork = surface.current?.parentElement;
    if (card && cork) {
      // Scroll only the corkboard (scrollIntoView would also move the overlay).
      cork.scrollLeft = card.offsetLeft - cork.clientWidth / 2 + card.offsetWidth / 2;
      cork.scrollTop = card.offsetTop - cork.clientHeight / 2 + card.offsetHeight / 2;
    }
    card?.querySelector<HTMLElement>('.cx-inv-card-main')?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!msg) return;
    const t = window.setTimeout(() => setMsg(null), msg.kind === 'ok' ? 9000 : 5200);
    return () => window.clearTimeout(t);
  }, [msg]);

  const toEm = (cx: number, cy: number): Pt => {
    const r = surface.current!.getBoundingClientRect();
    return { x: (cx - r.left) / unit, y: (cy - r.top) / unit };
  };

  const savePos = (id: string, p: Pt) => {
    u.pos[id] = { ...(u.pos[id] || {}), x: Math.max(0, p.x), y: Math.max(0, p.y) };
    game.persist();
  };

  const togglePin = (id: string) => {
    const p = posOf(id);
    u.pos[id] = { x: p.x, y: p.y, pinned: !p.pinned };
    audio.sfx(p.pinned ? 'cancel' : 'select');
    game.persist();
    setFocusId(id);
  };

  const select = (id: string) => {
    setFocusId(id);
    if (!sel.a) {
      setSel({ a: id, b: null });
      audio.sfx('select');
    } else if (sel.a === id) {
      setSel({ a: null, b: null });
      audio.sfx('cancel');
    } else {
      let a = sel.a;
      let b = id;
      if (isHyp(a) && isHyp(b)) {
        setSel({ a: null, b: null });
        setMsg({ kind: 'info', text: 'Two hypotheses cannot be tied to each other. Tie each to the evidence.' });
        audio.sfx('cancel');
        return;
      }
      if (isHyp(a)) [a, b] = [b, a];
      setSel({ a, b });
      audio.sfx('select');
    }
  };

  const linked = (a: string, b: string, type: LinkType) => {
    const sym = type === 'corroborates' || type === 'contradicts';
    return ctl.s.links.some((l) => linkKey(l.a, l.b, l.type) === linkKey(a, b, type) || (sym && linkKey(l.a, l.b, l.type) === linkKey(b, a, type)));
  };

  const tie = (a: string, b: string, type: LinkType) => {
    setSel({ a: null, b: null });
    const A = `“${short(cardOf(a)?.title || a, 40)}”`;
    const B = `“${short(cardOf(b)?.title || b, 40)}”`;
    const already = linked(a, b, type);
    const r = ctl.link(a, b, type);
    if (r.ok) {
      audio.sfx(already ? 'select' : 'confirm');
      setFreshLink(linkKey(a, b, type));
      setMsg({ kind: 'ok', text: already ? `Already on the board: ${A} ${LINK_META[type].verb} ${B}.` : `Thread tied: ${A} ${LINK_META[type].verb} ${B}.`, why: r.why });
    } else {
      audio.sfx('cancel');
      setGhost({ a, b, k: Date.now() });
      window.setTimeout(() => setGhost(null), 1100);
      setMsg({
        kind: 'no',
        text: `No clear connection: nothing in the documents shows that ${A} ${LINK_META[type].verb} ${B}. The thread comes away.`,
        why: wrongLinkHint(type, ctl.source(a), ctl.source(b)),
      });
    }
    window.setTimeout(() => surface.current?.querySelector<HTMLElement>(`${cardSel(b)} .cx-inv-card-main`)?.focus({ preventScroll: true }), 0);
  };

  /* ------------------------------ pointer ------------------------------ */

  const onCardDown = (e: React.PointerEvent, id: string) => {
    if ((e.target as HTMLElement).closest('.cx-tool')) return;
    if (e.button !== 0) return;
    const p = posOf(id);
    drag.current = { id, sx: e.clientX, sy: e.clientY, ox: p.x, oy: p.y, moved: false };
    // Capture at once so a fast drag is not lost. Capture retargets the click to
    // the card itself, so a press without movement selects the card in onCardUp.
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onCardMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) > 5) d.moved = true;
    if (d.moved && !posOf(d.id).pinned) setLive({ [d.id]: { x: Math.max(0, d.ox + dx / unit), y: Math.max(0, d.oy + dy / unit) } });
  };
  const onCardUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    suppress.current = true;
    window.setTimeout(() => (suppress.current = false), 0);
    if (!d.moved) {
      select(d.id);
      surface.current?.querySelector<HTMLElement>(`${cardSel(d.id)} .cx-inv-card-main`)?.focus({ preventScroll: true });
      return;
    }
    if (posOf(d.id).pinned) {
      setMsg({ kind: 'info', text: 'That card is pinned. Unpin it to move it.' });
      return;
    }
    const p = live[d.id];
    if (p) savePos(d.id, p);
    setLive({});
    audio.sfx('step');
  };

  const threadFrom = useRef<{ id: string; moved: boolean; sx: number; sy: number } | null>(null);
  const onThreadDown = (e: React.PointerEvent, id: string) => {
    e.stopPropagation();
    if (e.button !== 0) return;
    threadFrom.current = { id, moved: false, sx: e.clientX, sy: e.clientY };
    // Down and up land on the handle itself, so its click still fires.
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onThreadMove = (e: React.PointerEvent) => {
    const t = threadFrom.current;
    if (!t) return;
    if (!t.moved && Math.hypot(e.clientX - t.sx, e.clientY - t.sy) > 5) t.moved = true;
    if (t.moved) setThread({ from: t.id, to: toEm(e.clientX, e.clientY) });
  };
  const onThreadUp = (e: React.PointerEvent) => {
    const t = threadFrom.current;
    threadFrom.current = null;
    setThread(null);
    if (!t || !t.moved) return; // a plain click: onClick selects
    suppress.current = true;
    window.setTimeout(() => (suppress.current = false), 0);
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const target = el?.closest<HTMLElement>('[data-card]')?.dataset.card;
    if (target && target !== t.id) {
      setSel({ a: t.id, b: null });
      // reuse the selection rules (orientation, two hypotheses)
      let a = t.id;
      let b = target;
      if (isHyp(a) && isHyp(b)) {
        setSel({ a: null, b: null });
        setMsg({ kind: 'info', text: 'Two hypotheses cannot be tied to each other. Tie each to the evidence.' });
        return;
      }
      if (isHyp(a)) [a, b] = [b, a];
      setSel({ a, b });
      audio.sfx('select');
    }
  };

  /* ------------------------------ keyboard ----------------------------- */

  const onCardKey = (e: React.KeyboardEvent, id: string) => {
    const step = e.shiftKey ? 2.4 : 0.6;
    const mv: Record<string, Pt> = { ArrowLeft: { x: -step, y: 0 }, ArrowRight: { x: step, y: 0 }, ArrowUp: { x: 0, y: -step }, ArrowDown: { x: 0, y: step } };
    if (mv[e.key]) {
      e.preventDefault();
      const p = posOf(id);
      if (p.pinned) return setMsg({ kind: 'info', text: 'That card is pinned. Press P to unpin it.' });
      savePos(id, { x: p.x + mv[e.key].x, y: p.y + mv[e.key].y });
      return;
    }
    if (e.key === 'p' || e.key === 'P') {
      e.preventDefault();
      togglePin(id);
    }
  };

  const picking = !!(sel.a && sel.b);
  const pickerKeys = (e: KeyboardEvent) => {
    if (!picking) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const n = Number(e.key);
    if (n >= 1 && n <= LINK_TYPES.length) {
      e.preventDefault();
      tie(sel.a!, sel.b!, LINK_TYPES[n - 1]);
    }
  };
  useEffect(() => {
    window.addEventListener('keydown', pickerKeys);
    return () => window.removeEventListener('keydown', pickerKeys);
  });
  useEffect(() => {
    if (picking) document.querySelector<HTMLElement>('.cx-picker .cx-pick')?.focus();
  }, [picking]);

  /* ------------------------------- layout ------------------------------ */

  const allPos = cards.map((c) => rectOf(c.id));
  const W = Math.max(48, ...allPos.map((r) => r.x + r.w + 2));
  const H = Math.max(30, ...allPos.map((r) => r.y + r.h + 2));
  const prog = ctl.boardProgress();
  const bts = ctl.knownBreakthroughs().length;
  const fc = focusId ? cardOf(focusId) : undefined;
  const sources = cards.filter((c) => c.kind === 'source');

  const geometry = (a: string, b: string) => {
    const ra = rectOf(a);
    const rb = rectOf(b);
    const ca = { x: ra.x + ra.w / 2, y: ra.y + ra.h / 2 };
    const cb = { x: rb.x + rb.w / 2, y: rb.y + rb.h / 2 };
    return { p1: edgePoint(ra, cb), p2: edgePoint(rb, ca) };
  };

  const links = ctl.s.links.filter((l) => cardOf(l.a) && cardOf(l.b));

  /** Where a thread's tag goes: the middle of the thread, or the nearest point along it clear of every card. */
  const tagPoint = (p1: Pt, p2: Pt): Pt => {
    const s = sag(p1, p2);
    const rects = allPos;
    const clear = (p: Pt) => !rects.some((r) => p.x > r.x - 2.6 && p.x < r.x + r.w + 2.6 && p.y > r.y - 0.6 && p.y < r.y + r.h + 0.6);
    for (const t of [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74]) {
      const p = s.at(t);
      if (clear(p)) return p;
    }
    return s.at(0.5);
  };

  return (
    <CaseFile
      inv={inv}
      section="inv-board"
      title="Evidence board"
      className="cx-board-file"
      onEscape={() => {
        if (sel.a || sel.b) {
          setSel({ a: null, b: null });
          return true;
        }
        if (bench) {
          setBench(false);
          return true;
        }
        return false;
      }}
    >
      <div className="cx-board">
        <div className="cx-board-main">
          <div className="cx-board-bar" role="status" aria-live="polite">
            {sel.a && !sel.b ? (
              <span className="cx-board-hint on">
                <PixelIcon name="thread" /> Thread from <b>{short(cardOf(sel.a)?.title || '', 40)}</b>. Choose a second card, or press Esc.
              </span>
            ) : (
              <span className="cx-board-hint">
                <PixelIcon name="thread" /> Select two cards, or drag a thread from <PixelIcon name="thread" /> to another card, then say how they relate.
              </span>
            )}
            <button className="cx-ibtn small ghost cx-bench-toggle" aria-expanded={bench} onClick={() => setBench(!bench)}>
              <PixelIcon name="quill" /> Workbench
            </button>
          </div>
          <div className="cx-cork-frame">
            <div className="cx-cork" tabIndex={-1}>
              <div className="cx-surface" ref={surface} style={{ width: `${W}em`, height: `${H}em` }}>
                {cards.map((c) => {
                  const p = posOf(c.id);
                  const art = c.src ? KIND_META[c.src.kind].art : 'hyp';
                  const tilt = ((hash(c.id) % 9) - 4) * 0.35;
                  const note = u.notes[c.id];
                  const isA = sel.a === c.id;
                  const isB = sel.b === c.id;
                  return (
                    <div
                      key={c.id}
                      data-card={c.id}
                      role="group"
                      aria-label={`${c.kind === 'source' ? 'Source' : 'Hypothesis'}: ${c.title}${p.pinned ? ', pinned' : ''}`}
                      className={`cx-inv-card art-${art} ${p.pinned ? 'pinned' : ''} ${isA ? 'sel-a' : ''} ${isB ? 'sel-b' : ''} ${live[c.id] ? 'lifted' : ''} ${focusId === c.id ? 'focus' : ''}`}
                      style={{ left: `${p.x}em`, top: `${p.y}em`, ['--tilt' as string]: `${tilt}deg` }}
                      onPointerDown={(e) => onCardDown(e, c.id)}
                      onPointerMove={onCardMove}
                      onPointerUp={onCardUp}
                      onPointerCancel={onCardUp}
                    >
                      {p.pinned ? <i className="cx-pinhead" aria-hidden /> : <i className="cx-tack" aria-hidden />}
                      {freshIds.has(c.id) && <span className="cx-ribbon">new</span>}
                      <button
                        className="cx-inv-card-main"
                        aria-pressed={isA || isB}
                        aria-describedby="cx-board-help"
                        onClick={() => {
                          if (suppress.current) return;
                          select(c.id);
                        }}
                        onKeyDown={(e) => onCardKey(e, c.id)}
                        onFocus={() => setFocusId(c.id)}
                      >
                        <span className="cx-inv-card-kind">
                          <PixelIcon name={c.src ? KIND_META[c.src.kind].icon : 'question'} /> {c.src ? KIND_META[c.src.kind].label : 'Hypothesis'}
                        </span>
                        <span className="cx-inv-card-title">{c.title}</span>
                        <span className="cx-inv-card-sub">{c.sub}</span>
                      </button>
                      {note && (
                        <span className="cx-inv-card-note" title={note}>
                          <PixelIcon name="quill" /> {short(note, 54)}
                        </span>
                      )}
                      <span className="cx-inv-card-tools">
                        <button
                          className="cx-tool"
                          aria-label={`Tie a thread from ${short(c.title, 40)}`}
                          title="Drag to another card, or click then pick a second card"
                          onPointerDown={(e) => onThreadDown(e, c.id)}
                          onPointerMove={onThreadMove}
                          onPointerUp={onThreadUp}
                          onClick={() => {
                            if (suppress.current) return;
                            select(c.id);
                          }}
                        >
                          <PixelIcon name="thread" />
                        </button>
                        {c.src && (
                          <button className="cx-tool" aria-label={`Read ${short(c.title, 40)}`} title="Read" onClick={() => go(inv, 'inv-source', { source: c.id, back: { id: 'inv-board', props: { focus: c.id } } })}>
                            <PixelIcon name="eye" />
                          </button>
                        )}
                        <button className="cx-tool" aria-label={p.pinned ? `Unpin ${short(c.title, 40)}` : `Pin ${short(c.title, 40)}`} aria-pressed={!!p.pinned} title={p.pinned ? 'Unpin' : 'Pin in place'} onClick={() => togglePin(c.id)}>
                          <PixelIcon name="pin" />
                        </button>
                      </span>
                      {(isA || isB) && <span className="cx-selbadge">{isA ? 'A' : 'B'}</span>}
                    </div>
                  );
                })}
                <svg className="cx-threads" viewBox={`0 0 ${W} ${H}`} style={{ width: `${W}em`, height: `${H}em` }} role="img" aria-label={`${links.length} threads tied`}>
                  {links.map((l) => {
                    const g = geometry(l.a, l.b);
                    return <Thread key={linkKey(l.a, l.b, l.type)} p1={g.p1} p2={g.p2} type={l.type} fresh={freshLink === linkKey(l.a, l.b, l.type)} />;
                  })}
                  {ghost && cardOf(ghost.a) && cardOf(ghost.b) && <Thread key={ghost.k} {...geometry(ghost.a, ghost.b)} type="supports" ghost />}
                </svg>
                {thread && cardOf(thread.from) && (
                  <svg className="cx-threads live" viewBox={`0 0 ${W} ${H}`} style={{ width: `${W}em`, height: `${H}em` }} aria-hidden>
                    <path d={sag(edgePoint(rectOf(thread.from), thread.to), thread.to).d} fill="none" stroke="rgba(255,246,222,0.6)" strokeWidth={0.34} strokeLinecap="round" />
                    <path d={sag(edgePoint(rectOf(thread.from), thread.to), thread.to).d} fill="none" stroke="#b0281c" strokeWidth={0.16} strokeDasharray="0.5 0.25" />
                    <circle cx={thread.to.x} cy={thread.to.y} r={0.3} fill="#d8b05a" stroke="#4a3310" strokeWidth={0.06} />
                  </svg>
                )}
                {links.map((l) => {
                  const g = geometry(l.a, l.b);
                  const mid = tagPoint(g.p1, g.p2);
                  const m = LINK_META[l.type];
                  return (
                    <span key={'t' + linkKey(l.a, l.b, l.type)} className="cx-thread-tagpos" style={{ left: `${mid.x}em`, top: `${mid.y}em` }} aria-hidden>
                      <span className="cx-thread-tag" style={{ ['--c' as string]: m.colour }}>
                        {m.label}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
            {msg && (
              <div className={`cx-board-msg ${msg.kind}`} role="status">
                <PixelIcon name={msg.kind === 'ok' ? 'check' : msg.kind === 'no' ? 'close' : 'question'} />
                <div>
                  <div>{msg.text}</div>
                  {msg.why && <div className="cx-board-why">{msg.why}</div>}
                </div>
                <button className="cx-tool" aria-label="Dismiss" onClick={() => setMsg(null)}>
                  <PixelIcon name="close" />
                </button>
              </div>
            )}
            {picking && (
              <Picker
                a={cardOf(sel.a!)!}
                b={cardOf(sel.b!)!}
                canSwap={!isHyp(sel.a!) && !isHyp(sel.b!)}
                onSwap={() => setSel({ a: sel.b, b: sel.a })}
                onPick={(t) => tie(sel.a!, sel.b!, t)}
                onCancel={() => setSel({ a: null, b: null })}
              />
            )}
          </div>
        </div>

        <aside className={`cx-bench ${bench ? 'open' : ''}`} aria-label="Workbench">
          <section className="cx-tally">
            <h3 className="cx-ih3">
              <PixelIcon name="thread" /> Threads tied
            </h3>
            <div className="cx-knots" aria-label={`${prog.found} of ${prog.possible} threads found among what you know`}>
              {Array.from({ length: Math.max(prog.possible, prog.found) }, (_, i) => (
                <i key={i} className={i < prog.found ? 'tied' : ''} />
              ))}
              <span>
                {prog.found} of {prog.possible} with what you know
              </span>
            </div>
            <div className="cx-tally-row">
              <span>Loose threads discarded</span>
              <b>{ctl.s.wrongLinks}</b>
            </div>
            <div className="cx-tally-row">
              <span>Breakthroughs</span>
              <b>
                {bts} of {q.breakthroughs.length}
              </b>
            </div>
          </section>

          {fc && (
            <section className="cx-focuscard">
              <h3 className="cx-ih3">
                <PixelIcon name={fc.src ? KIND_META[fc.src.kind].icon : 'question'} /> {short(fc.title, 60)}
              </h3>
              <div className="cx-focus-actions">
                {fc.src && (
                  <button className="cx-ibtn small" onClick={() => go(inv, 'inv-source', { source: fc.id, back: { id: 'inv-board', props: { focus: fc.id } } })}>
                    <PixelIcon name="eye" /> Read
                  </button>
                )}
                <button className="cx-ibtn small ghost" aria-pressed={!!posOf(fc.id).pinned} onClick={() => togglePin(fc.id)}>
                  <PixelIcon name="pin" /> {posOf(fc.id).pinned ? 'Unpin' : 'Pin'}
                </button>
              </div>
              <label className="cx-note">
                <span className="cx-inv-kicker">Your note on its uncertainty</span>
                <textarea
                  value={u.notes[fc.id] || ''}
                  rows={3}
                  placeholder="e.g. Written to the partner who pays him: it may flatter the writer."
                  onChange={(e) => {
                    const v = e.target.value.slice(0, 400);
                    if (v) u.notes[fc.id] = v;
                    else delete u.notes[fc.id];
                    game.persist();
                    setFocusId(fc.id);
                  }}
                />
              </label>
            </section>
          )}

          <section className="cx-tie">
            <h3 className="cx-ih3">
              <PixelIcon name="quill" /> Tie a thread by name
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!form.a || !form.b || form.a === form.b) return;
                tie(form.a, form.b, form.type);
              }}
            >
              <label>
                <span>Evidence</span>
                <select value={form.a} onChange={(e) => setForm({ ...form, a: e.target.value })}>
                  <option value="">Choose a source…</option>
                  {sources.map((c) => (
                    <option key={c.id} value={c.id}>
                      {short(c.title, 48)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Relation</span>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as LinkType })}>
                  {LINK_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {LINK_META[t].verb} ({LINK_META[t].hint})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Card</span>
                <select value={form.b} onChange={(e) => setForm({ ...form, b: e.target.value })}>
                  <option value="">Choose a card…</option>
                  {cards
                    .filter((c) => c.id !== form.a)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.kind === 'hypothesis' ? 'Hypothesis: ' : ''}
                        {short(c.title, 48)}
                      </option>
                    ))}
                </select>
              </label>
              <button className="cx-ibtn small" type="submit" disabled={!form.a || !form.b}>
                Tie the thread
              </button>
            </form>
          </section>

          <section className="cx-legend" aria-label="Kinds of thread">
            <h3 className="cx-ih3">Kinds of thread</h3>
            <ul>
              {LINK_TYPES.map((t) => (
                <li key={t}>
                  <LineSample type={t} />
                  <b>{LINK_META[t].label}</b>
                  <span>{LINK_META[t].hint}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="cx-threadlist" aria-label="Threads on the board">
            <h3 className="cx-ih3">On the board</h3>
            {!links.length && <p className="cx-imuted">No threads yet.</p>}
            <ul>
              {links.map((l) => {
                const rel = q.relations.find((r) => r.a === l.a && r.b === l.b && r.type === l.type);
                return (
                  <li key={linkKey(l.a, l.b, l.type)} style={{ ['--c' as string]: LINK_META[l.type].colour }}>
                    <div className="cx-tl-head">
                      <LineSample type={l.type} />
                      <span>
                        <b>{short(cardOf(l.a)?.title || l.a, 36)}</b> {LINK_META[l.type].verb} <b>{short(cardOf(l.b)?.title || l.b, 36)}</b>
                      </span>
                    </div>
                    {rel && <p>{rel.why}</p>}
                  </li>
                );
              })}
            </ul>
          </section>
          <p className="cx-help" id="cx-board-help">
            Keyboard: Enter selects a card; select a second, then press 1–6 for the kind of thread. Arrow keys move the focused card (Shift for larger steps); P pins it.
          </p>
        </aside>
      </div>
    </CaseFile>
  );
}

function Picker({ a, b, canSwap, onSwap, onPick, onCancel }: { a: CardDef; b: CardDef; canSwap: boolean; onSwap: () => void; onPick: (t: LinkType) => void; onCancel: () => void }) {
  const A = short(a.title, 30);
  const B = short(b.title, 30);
  return (
    <div className="cx-picker" role="dialog" aria-modal="true" aria-label="How are these two related?">
      <div className="cx-picker-head">
        <span className="cx-inv-kicker">How are these related?</span>
        <div className="cx-picker-pair">
          <span className="cx-pp">
            <i>A</i> {A}
          </span>
          {canSwap ? (
            <button className="cx-ibtn small ghost" onClick={onSwap} aria-label="Swap the direction">
              ⇄ swap
            </button>
          ) : (
            <span className="cx-pp-arrow" aria-hidden>
              →
            </span>
          )}
          <span className="cx-pp">
            <i>B</i> {B}
          </span>
        </div>
      </div>
      <ol className="cx-picks">
        {LINK_TYPES.map((t, i) => (
          <li key={t}>
            <button className="cx-pick" onClick={() => onPick(t)} style={{ ['--c' as string]: LINK_META[t].colour }}>
              <kbd>{i + 1}</kbd>
              <LineSample type={t} />
              <span className="cx-pick-label">{LINK_META[t].label}</span>
              <span className="cx-pick-sentence">
                A {LINK_META[t].verb} B: {LINK_META[t].hint}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <button className="cx-ibtn small ghost" onClick={onCancel}>
        Cancel <kbd>Esc</kbd>
      </button>
    </div>
  );
}

export function BoardOverlay(p: ModuleOverlayProps) {
  const inv = useInv(p);
  return inv ? <Board key={String(inv.props.focus || '')} inv={inv} /> : <MissingCase p={p} />;
}
