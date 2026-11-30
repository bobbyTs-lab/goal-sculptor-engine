/**
 * Presentation-only state the investigation UI keeps in the save, separate
 * from the controller's InvestigationState: card positions and pins on the
 * evidence board, the player's notes, who they have met, and the seminar trail.
 * Saved under `ext.investigationUi[questId]`. Also read-only helpers the
 * overlays share: the reader's signed name, and whether the seminar and the
 * transfer task are open.
 */
import type { Game } from '../../Game';
import { getExt } from '../../state/save';
import type { InvestigationController } from '../controller';

export interface CardUi {
  /** Position on the board, in em (so the layout scales with text). */
  x: number;
  y: number;
  pinned?: boolean;
}

export interface QuestUi {
  pos: Record<string, CardUi>;
  /** Free-text notes on uncertainty, by card id. */
  notes: Record<string, string>;
  /** Character ids the player has spoken to. */
  met: string[];
  /** Card ids already seen on the board (new ones wear a ribbon). */
  boardSeen: string[];
  /** Conclusions handed in: the ladder locks and calibration shows. */
  judged?: boolean;
  /** Positions the player has held in the seminar, oldest first. */
  trail?: { position: string; round: number | null }[];
}

export function questUi(game: Game, questId: string): QuestUi {
  const all = getExt<Record<string, QuestUi>>(game.save, 'investigationUi', () => ({}));
  const u = all[questId] || (all[questId] = { pos: {}, notes: {}, met: [], boardSeen: [] });
  u.pos = u.pos || {};
  u.notes = u.notes || {};
  u.met = u.met || [];
  u.boardSeen = u.boardSeen || [];
  return u;
}

/**
 * The name the reader signed in the prologue's register (the story keeps it
 * at save.ext.story.name). Read only: the story owns it. 'Reader' is the
 * story's own placeholder for an empty signature.
 */
export function readerName(game: Game): string | undefined {
  const story = game.save.ext?.story as { name?: unknown } | undefined;
  const n = typeof story?.name === 'string' ? story.name.trim() : '';
  return n && n !== 'Reader' ? n : undefined;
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
