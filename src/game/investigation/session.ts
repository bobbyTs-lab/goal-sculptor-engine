/**
 * The live investigation session: one InvestigationController per quest,
 * wired to the save (persist on every change), to the game's toasts, and to
 * a tiny event bus that the town and the learning engine subscribe to.
 *
 * All rules live in controller.ts; this file only connects them.
 */
import type { Game } from '../Game';
import { getExt } from '../state/save';
import { InvestigationController } from './controller';
import { investigationById } from './index';
import type { Breakthrough, Certainty, Investigation, InvestigationState, LinkType, Move } from './types';
import { emptyInvestigationState } from './types';

/* -------------------------------- event bus -------------------------------- */

export type InvestigationEvent =
  /** Sources, clues or deductions newly known (breakthroughs have their own event). */
  | { type: 'learned'; quest: string; ids: string[] }
  | { type: 'breakthrough'; quest: string; breakthrough: Breakthrough }
  | { type: 'link'; quest: string; a: string; b: string; link: LinkType; ok: boolean; breakthroughs: string[] }
  | { type: 'deduction'; quest: string; id: string; solved: boolean; nearly: boolean }
  /** A certainty set on a judgement, or (committed) the whole set handed in, with its calibration. */
  | { type: 'judgement'; quest: string; id?: string; certainty?: Certainty; committed?: boolean; score?: number }
  | { type: 'seminar'; quest: string; phase: 'start' | 'move'; position: string; round?: number; move?: Move; quality?: number; done: boolean }
  | { type: 'transfer'; quest: string; phase: 'certainty' | 'step'; id?: string; certainty?: Certainty; step?: number; done: boolean }
  | { type: 'finished'; quest: string };

type Listener = (e: InvestigationEvent) => void;
const listeners = new Set<Listener>();

/** Subscribe to investigation events. Returns an unsubscribe function. */
export function onInvestigationEvent(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function emitInvestigationEvent(e: InvestigationEvent) {
  for (const fn of [...listeners]) {
    try {
      fn(e);
    } catch (err) {
      // One subscriber's bug must not break the investigation.
      console.error('investigation event listener failed', err);
    }
  }
}

/* ------------------------------ quest registry ----------------------------- */

const extra = new Map<string, Investigation>();

/** Make an investigation that is not in content/ (e.g. a test fixture) resolvable by id. */
export function registerQuest(q: Investigation) {
  extra.set(q.id, q);
}

/** An overlay's `quest` prop may be an id or the investigation itself. */
export function resolveQuest(quest: unknown): Investigation | undefined {
  if (!quest) return undefined;
  if (typeof quest === 'object' && 'id' in (quest as Investigation) && 'sources' in (quest as Investigation)) {
    const q = quest as Investigation;
    if (!investigationById(q.id)) extra.set(q.id, q);
    return q;
  }
  if (typeof quest === 'string') return extra.get(quest) || investigationById(quest);
  return undefined;
}

/* ------------------------------- controllers ------------------------------- */

interface Entry {
  game: Game;
  ctl: InvestigationController;
  /** Ids already reported, so each newly known id is announced once. */
  seen: Set<string>;
}

const cache = new Map<string, Entry>();
const changeFns = new Set<(quest: string) => void>();

/** Re-render hook for UI: called after any controller change. */
export function onControllerChange(fn: (quest: string) => void): () => void {
  changeFns.add(fn);
  return () => {
    changeFns.delete(fn);
  };
}

/** The save slice holding every investigation's state, keyed by quest id. */
export function investigationStates(game: Game): Record<string, InvestigationState> {
  return getExt<Record<string, InvestigationState>>(game.save, 'investigations', () => ({}));
}

/** Fill fields an older save may lack, keeping the same object in the save. */
function normalise(st: InvestigationState): InvestigationState {
  const base = emptyInvestigationState();
  for (const k of Object.keys(base) as (keyof InvestigationState)[]) {
    if (st[k] === undefined) (st as unknown as Record<string, unknown>)[k] = base[k];
  }
  return st;
}

/** Canvas toasts use the bitmap font: keep them to characters it draws. */
const toastText = (s: string) =>
  s
    .replace(/[‘’]/g, "'")
    .replace(/[“”«»]/g, '"')
    .replace(/[→⇒]/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

const clip = (s: string, n = 72) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

/**
 * Load or create the controller for a quest. State lives in
 * `game.save.ext.investigations[questId]`. Returns undefined for an unknown quest.
 */
export function getController(game: Game, quest: string | Investigation): InvestigationController | undefined {
  const q = resolveQuest(quest);
  if (!q) return undefined;
  const store = investigationStates(game);
  const state = normalise(store[q.id] || (store[q.id] = emptyInvestigationState()));
  const hit = cache.get(q.id);
  // Reuse while it still points at the live save (a reset or a cloud reload swaps it).
  if (hit && hit.game === game && hit.ctl.s === state && hit.ctl.q === q) return hit.ctl;

  const ctl = new InvestigationController(q, state);
  const entry: Entry = { game, ctl, seen: new Set([...state.known, ...state.solved]) };
  cache.set(q.id, entry);
  const breakthroughIds = new Set(q.breakthroughs.map((b) => b.id));

  ctl.onBreakthrough = (b) => {
    entry.seen.add(b.id);
    game.toast(toastText(`Breakthrough · ${clip(b.title, 44)}`), '#ffe08a');
    emitInvestigationEvent({ type: 'breakthrough', quest: q.id, breakthrough: b });
  };

  // Announce what became known since the last action, from any path (topics,
  // probes, presentations, breakthrough gifts, deductions). One action can
  // change state several times (a source brings its clues), so announcements
  // wait for the action to finish and go out together.
  let pending = false;
  const announce = () => {
    pending = false;
    const fresh = [...ctl.s.known, ...ctl.s.solved].filter((id) => !entry.seen.has(id));
    fresh.forEach((id) => entry.seen.add(id));
    const learned = fresh.filter((id) => !breakthroughIds.has(id));
    if (!learned.length) return;
    const named = learned
      .map((id) => {
        const src = q.sources.find((s) => s.id === id);
        if (src) return { text: `Source · ${clip(src.title)}`, color: '#ffd8a0' };
        const clue = ctl.clue(id);
        if (clue) return { text: `Clue noted · ${clip(clue.label)}`, color: '#a8d8ff' };
        return null;
      })
      .filter(Boolean) as { text: string; color: string }[];
    // Brief: at most two toasts per action, otherwise one summary.
    if (named.length <= 2) named.forEach((t) => game.toast(toastText(t.text), t.color));
    else game.toast(`${named.length} new entries in your journal`, '#ffd8a0');
    emitInvestigationEvent({ type: 'learned', quest: q.id, ids: learned });
  };

  ctl.onChange = () => {
    game.persist();
    for (const fn of [...changeFns]) fn(q.id);
    if (!pending) {
      pending = true;
      queueMicrotask(announce);
    }
  };

  // Wrap the actions others care about so every caller (UI or town) emits events.
  const link = ctl.link.bind(ctl);
  ctl.link = (a, b, type) => {
    const r = link(a, b, type);
    emitInvestigationEvent({ type: 'link', quest: q.id, a, b, link: type, ok: r.ok, breakthroughs: r.breakthroughs.map((x) => x.id) });
    return r;
  };
  const check = ctl.checkDeduction.bind(ctl);
  ctl.checkDeduction = (id) => {
    const r = check(id);
    emitInvestigationEvent({ type: 'deduction', quest: q.id, id, solved: r.solved, nearly: r.nearly });
    return r;
  };
  const setCertainty = ctl.setCertainty.bind(ctl);
  ctl.setCertainty = (id, c) => {
    setCertainty(id, c);
    emitInvestigationEvent({ type: 'judgement', quest: q.id, id, certainty: c });
  };
  const start = ctl.startSeminar.bind(ctl);
  ctl.startSeminar = (pos) => {
    start(pos);
    emitInvestigationEvent({ type: 'seminar', quest: q.id, phase: 'start', position: pos, done: false });
  };
  const respond = ctl.respond.bind(ctl);
  ctl.respond = (round, index) => {
    const r = respond(round, index);
    if (r) emitInvestigationEvent({ type: 'seminar', quest: q.id, phase: 'move', round, move: r.move, quality: r.quality, position: ctl.s.seminar?.position || '', done: !!ctl.s.seminar?.done });
    return r;
  };
  const tc = ctl.setTransferCertainty.bind(ctl);
  ctl.setTransferCertainty = (id, c) => {
    tc(id, c);
    emitInvestigationEvent({ type: 'transfer', quest: q.id, phase: 'certainty', id, certainty: c, done: !!ctl.s.transfer?.done });
  };
  const ts = ctl.setTransferStep.bind(ctl);
  ctl.setTransferStep = (i) => {
    ts(i);
    emitInvestigationEvent({ type: 'transfer', quest: q.id, phase: 'step', step: i, done: !!ctl.s.transfer?.done });
  };
  return ctl;
}

/** Mark the case as closed (once) and tell subscribers. */
export function finishInvestigation(game: Game, quest: string | Investigation) {
  const ctl = getController(game, quest);
  if (!ctl || ctl.s.finished) return;
  ctl.s.finished = true;
  ctl.onChange();
  emitInvestigationEvent({ type: 'finished', quest: ctl.q.id });
}

/** Tell subscribers that the judgements were handed in (the UI locks them). */
export function commitJudgements(game: Game, quest: string | Investigation) {
  const ctl = getController(game, quest);
  if (!ctl) return;
  emitInvestigationEvent({ type: 'judgement', quest: ctl.q.id, committed: true, score: ctl.scoreJudgements().score });
}

/** Forget cached controllers (tests, or after the save is replaced). */
export function resetSessions() {
  cache.clear();
}
