import { useMemo, useState } from 'react';
import type { Game } from '../Game';
import { roman } from '../Game';
import { missedQuestions } from './questions';
import { interleave } from '../state/srs';
import { Panel, QuestionCard } from './Shell';

/**
 * Revisit missed questions: a delayed second encounter with every item first
 * answered wrongly, interleaved across Ages (re-presenting missed items after
 * a delay strengthens learning more than immediate repetition).
 */
export function MistakesOverlay({ game, done }: { game: Game; done: (c: boolean) => void }) {
  const queue = useMemo(
    () =>
      interleave(missedQuestions(game).map((x) => ({ age: x.age.num, item: x })))
        .map((w) => w.item)
        .slice(0, 12),
    [game],
  );
  const [i, setI] = useState(0);
  const [mended, setMended] = useState(0);
  const item = queue[i];

  if (!queue.length) {
    return (
      <Panel accent="#a8f0b8" kicker="Revisit" title="Nothing to revisit" onClose={() => done(true)}>
        <p>Every question you have met was answered correctly on the first try, or has since been mended. Well read.</p>
      </Panel>
    );
  }

  return (
    <Panel
      accent="#a8f0b8"
      kicker={item ? `Missed question ${i + 1} of ${queue.length} · Age ${roman(item.age.num)} · ${item.where}` : 'Revisit'}
      title="Revisit what you missed"
      onClose={() => done(true)}
    >
      {item ? (
        <QuestionCard
          key={item.q.id}
          q={item.q}
          game={game}
          onExamAnswer={(ok) => {
            if (ok) {
              game.save.mended[item.q.id] = true;
              game.persist();
              setMended((m) => m + 1);
            }
          }}
          onSolved={() => setI(i + 1)}
        />
      ) : (
        <div style={{ textAlign: 'center' }}>
          <div className="cx-title cx-gold">Revisit complete</div>
          <p>
            {mended} of {queue.length} answered correctly on the first try this time. Questions you missed again will come back on a later visit.
          </p>
          <button className="cx-btn primary" onClick={() => done(true)} autoFocus>
            Done
          </button>
        </div>
      )}
    </Panel>
  );
}
