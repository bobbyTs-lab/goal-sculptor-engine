import { AGES } from '../content';
import type { Age, Question } from '../content/types';
import type { Game } from '../Game';

export interface IndexedQuestion {
  q: Question;
  age: Age;
  where: string;
}

export function allQuestions(): IndexedQuestion[] {
  return AGES.flatMap((age) =>
    age.stations.flatMap((st): IndexedQuestion[] => {
      if (st.kind === 'npc') return st.question ? [{ q: st.question, age, where: st.name }] : [];
      if (st.kind === 'source') return st.questions.map((q) => ({ q, age, where: st.source.title }));
      if (st.kind === 'debate' || st.kind === 'seminar') return st.questions.map((q) => ({ q, age, where: st.title }));
      return [];
    }),
  );
}

export function missedQuestions(game: Game): IndexedQuestion[] {
  return allQuestions().filter((x) => {
    const a = game.save.answers[x.q.id];
    return a && !a.firstCorrect && !game.save.mended?.[x.q.id];
  });
}

