/**
 * Presentation-only state the investigation UI keeps in the save, separate
 * from the controller's InvestigationState: card positions and pins on the
 * evidence board, the player's notes, who they have met, and the seminar trail.
 * Saved under `ext.investigationUi[questId]`.
 */
import type { Game } from '../../Game';
import { getExt } from '../../state/save';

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
