import type { Age, EvidenceCard } from '../content/types';
import type { Game } from '../Game';

export function ageEvidence(age: Age): EvidenceCard[] {
  return age.stations.flatMap((s) => s.evidence || []);
}

/** A card counts as found once its station is complete (covers saves from before the Casebook). */
export function hasCard(game: Game, age: Age, id: string): boolean {
  if (game.save.cards[id]) return true;
  const st = age.stations.find((s) => (s.evidence || []).some((e) => e.id === id));
  return !!st && !!game.save.stationsDone[st.id];
}

