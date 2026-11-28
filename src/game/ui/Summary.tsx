import { useMemo } from 'react';
import { AGES } from '../content';
import type { Age } from '../content/types';
import { SKILLS } from '../content/types';
import type { Game } from '../Game';
import { historiographyCards, roman } from '../Game';
import { SCENES } from '../world/scenes';
import { gradeOf } from '../state/save';
import { Panel } from './Shell';
import { ageEvidence, hasCard } from './evidence';
import { allQuestions } from './questions';

/**
 * "Memory restored": the close of an Age. What you did, what you kept, which
 * skill grew, and what waits next. The Age-level feedback loop.
 */
export function AgeSummary({ game, age, first, done }: { game: Game; age: Age; first: boolean; done: (ok: boolean) => void }) {
  const s = useMemo(() => {
    const qs = allQuestions().filter((x) => x.age.num === age.num);
    const answered = qs.filter((x) => game.save.answers[x.q.id]);
    const firstRight = answered.filter((x) => game.save.answers[x.q.id].firstCorrect).length;
    const skillAnswers = Object.values(game.save.answers).filter((a) => a.skill === age.skill);
    const skillRate = skillAnswers.length ? skillAnswers.filter((a) => a.firstCorrect).length / skillAnswers.length : 0;
    const ev = ageEvidence(age);
    const found = ev.filter((e) => hasCard(game, age, e.id)).length;
    const curios = age.curiosities || [];
    const gate = age.stations.find((st) => st.kind === 'debate');
    return {
      answered: answered.length,
      firstRight,
      skillRate,
      skillN: skillAnswers.length,
      ev: ev.length,
      found,
      curios: curios.length,
      curiosFound: curios.filter((q) => game.save.curios[q.id]).length,
      grade: gate ? gradeOf(game.save.gateScores[gate.id]) : '–',
      stars: game.ageStars(age),
      cards: age.cards.length + historiographyCards(age).length,
      codex: age.codex.length,
    };
  }, [age, game]);
  const next = AGES[age.num];
  const accent = SCENES[age.scene].ui;
  const pct = (n: number, d: number) => (d ? `${Math.round((100 * n) / d)}%` : '–');

  return (
    <Panel
      accent={accent}
      kicker={`Age ${roman(age.num)} · memory restored`}
      title={age.title}
      onClose={() => done(true)}
      closeLabel="Continue"
      foot={
        <button className="cx-btn primary" onClick={() => done(true)} autoFocus>
          {next ? (first ? `On to Age ${roman(next.num)} →` : 'Return to the globe →') : 'The Viva awaits →'}
        </button>
      }
    >
      <div className="cx-sum-stars" aria-label={`${s.stars} of 3 stars`}>
        {[0, 1, 2].map((k) => (
          <span key={k} className={k < s.stars ? 'on' : ''}>
            ★
          </span>
        ))}
      </div>
      <div className="cx-sum-grid">
        <div className="cx-sum-tile">
          <div className="v">{s.grade}</div>
          <div className="k">Gate grade</div>
        </div>
        <div className="cx-sum-tile">
          <div className="v">{pct(s.firstRight, s.answered)}</div>
          <div className="k">
            right first time
            <br />
            <span className="cx-muted">
              {s.firstRight} of {s.answered} questions
            </span>
          </div>
        </div>
        <div className="cx-sum-tile">
          <div className="v">
            {s.found}/{s.ev}
          </div>
          <div className="k">evidence in your Casebook</div>
        </div>
        <div className="cx-sum-tile">
          <div className="v">
            {s.curiosFound}/{s.curios}
          </div>
          <div className="k">curiosities found</div>
        </div>
      </div>
      <div className="cx-feedback neutral" style={{ marginLeft: 0 }}>
        <b>Skill: {SKILLS[age.skill].name}.</b> {SKILLS[age.skill].blurb} Across the game so far you answer {pct(Math.round(s.skillRate * s.skillN), s.skillN)} of{' '}
        {SKILLS[age.skill].name.toLowerCase()} questions right first time.
      </div>
      <p className="cx-prose">
        {s.cards} memory cards from this Age join your review deck; the first come due tomorrow. {s.codex} Codex entries are open in the Archive.
        {s.curiosFound < s.curios ? ' Some curiosities are still hidden in the scene, if you return.' : ''}
      </p>
      {next ? (
        <div className="cx-sum-next">
          <div className="cx-kicker">Next</div>
          <div className="cx-title" style={{ fontSize: 22 }}>
            Age {roman(next.num)} · {next.title}
          </div>
          <div className="cx-muted">
            {next.span} · {next.subtitle}
          </div>
        </div>
      ) : (
        <div className="cx-sum-next">
          <div className="cx-kicker">Next</div>
          <div className="cx-title" style={{ fontSize: 22 }}>
            The Viva
          </div>
          <div className="cx-muted">Pass every Gate with a C or better, then face the committee.</div>
        </div>
      )}
    </Panel>
  );
}
