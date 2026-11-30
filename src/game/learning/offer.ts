/**
 * When to offer a recollection, a check or the starting diagnostic.
 *
 * Offers are made only at natural pauses that the integration calls out
 * (an overlay closing, a chapter starting), never mid-exploration, and at
 * most once every few minutes. Every offer is an invitation the player can
 * decline in one key press ("Not now" snoozes further offers).
 */
import { suggestCallbacks } from './retrieval';
import { learning } from './model';
import { dueRetention, study } from './evaluation/study';
import type { GameLike } from './types';

export type Moment = 'overlay-close' | 'chapter-start';

/** At most one offer in this window. */
export const OFFER_GAP_MS = 4 * 60_000;
/** "Not now" quiets offers for this long. */
export const SNOOZE_MS = 15 * 60_000;
/** Only offer a concept that has faded at least this far (or is due). */
export const OFFER_MAX_STRENGTH = 0.85;

/** Closing these is not a pause in play (menus, the Ledger, the offers themselves). */
const QUIET = new Set(['menu', 'settings', 'about', 'codex', 'readings', 'toolkit', 'progress', 'recollection', 'diagnostic', 'check', 'study', 'ask', 'archive', 'review', 'viva', 'diploma']);

export interface OfferHost extends GameLike {
  overlayOpen?: boolean;
  openOverlay: (req: { kind: 'module'; id: string; props?: Record<string, unknown> }) => void;
}

export function canOffer(game: GameLike, now = Date.now(), closed?: string): boolean {
  const st = learning(game);
  if (!st.prefs.recollections) return false;
  if (closed && QUIET.has(closed)) return false;
  if (now - st.offers.lastAt < OFFER_GAP_MS) return false;
  if (now < st.offers.snoozeUntil) return false;
  return true;
}

export function snooze(game: GameLike, now = Date.now()) {
  learning(game).offers.snoozeUntil = now + SNOOZE_MS;
}

/**
 * Offer something at a natural pause. Returns true if an overlay was opened.
 *  - A due retention check (only with consent) takes precedence at a chapter start.
 *  - Otherwise an earlier concept that suits `tags` and has faded.
 * `closed` is the id or kind of the overlay that just closed, if any.
 */
export function offerRecollection(game: OfferHost, moment: Moment, tags: string[] = [], opts: { closed?: string; now?: number } = {}): boolean {
  const now = opts.now ?? Date.now();
  if (game.overlayOpen) return false;
  if (!canOffer(game, now, opts.closed)) return false;
  const st = learning(game);
  if (moment === 'chapter-start') {
    const ages = dueRetention(game, now);
    if (ages.length) {
      st.offers.lastAt = now;
      st.offers.count++;
      game.openOverlay({ kind: 'module', id: 'check', props: { age: ages[0], phase: 'delayed' } });
      return true;
    }
  }
  const best = suggestCallbacks(game, tags, { limit: 1, now })[0];
  if (!best) return false;
  const c = best.concept;
  const faded = !c.state || c.state.due <= now || c.strength < OFFER_MAX_STRENGTH;
  if (!faded) return false;
  st.offers.lastAt = now;
  st.offers.count++;
  game.openOverlay({ kind: 'module', id: 'recollection', props: { concept: c.id, reason: best.reason, moment } });
  return true;
}

/**
 * Offer the optional starting check once, on the first launch. Returns true
 * if the invitation was opened.
 */
export function maybeOfferDiagnostic(game: OfferHost): boolean {
  const st = study(game);
  if (st.asked || game.overlayOpen) return false;
  st.asked = true;
  game.persist?.();
  game.openOverlay({ kind: 'module', id: 'diagnostic' });
  return true;
}

/** Offer the optional post-chapter check after a chapter (an Age or an investigation) is finished. */
export function offerPostChapterCheck(game: OfferHost, age: number): boolean {
  const c = study(game).checks[age];
  if (c?.post || c?.declined || game.overlayOpen) return false;
  game.openOverlay({ kind: 'module', id: 'check', props: { age, phase: 'post' } });
  return true;
}
