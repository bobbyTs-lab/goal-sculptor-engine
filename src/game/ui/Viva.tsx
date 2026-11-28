import { useMemo, useState } from 'react';
import { AGES, VIVA } from '../content';
import type { Question, DissertationTopic } from '../content/types';
import type { Game } from '../Game';
import { audio } from '../engine/audio';
import { Panel, QuestionCard, Steps } from './Shell';
import { shuffled } from './hooks';

type Done = (completed: boolean) => void;

const PASS = 70;

export function VivaOverlay({ game, done, onPass }: { game: Game; done: Done; onPass: () => void }) {
  const viva = VIVA;
  const seed = useMemo(() => String(Date.now()), []);
  const questions = useMemo<Question[]>(() => {
    if (!viva) return [];
    const own = shuffled(viva.questions, seed).slice(0, 12);
    const debates = AGES.flatMap((a) => a.stations.flatMap((s) => (s.kind === 'debate' ? s.questions : [])));
    const fromAges = shuffled(debates, seed + 'd').slice(0, 6);
    return shuffled([...own, ...fromAges], seed + 'm');
  }, [viva, seed]);
  const [phase, setPhase] = useState<'intro' | 'exam' | 'pick' | 'thesis' | 'evidence' | 'counter' | 'result'>('intro');
  const [qi, setQi] = useState(0);
  const [right, setRight] = useState(0);
  const [topic, setTopic] = useState<DissertationTopic | null>(null);
  const [thesis, setThesis] = useState<number | null>(null);
  const [evidence, setEvidence] = useState<Set<number>>(new Set());
  const [evChecked, setEvChecked] = useState(false);
  const [counter, setCounter] = useState<number | null>(null);

  if (!viva) {
    return (
      <Panel title="The Viva" onClose={() => done(false)}>
        <p>The examining committee has not yet convened.</p>
      </Panel>
    );
  }

  const examPct = questions.length ? right / questions.length : 0;
  const strongPicked = topic ? [...evidence].filter((i) => topic.evidence[i].strong).length : 0;
  const strongTotal = topic ? Math.min(3, topic.evidence.filter((e) => e.strong).length) : 3;
  const dissPct = topic ? ((thesis !== null && topic.theses[thesis].correct ? 1 : 0) + strongPicked / strongTotal + (counter !== null && topic.counter[counter].correct ? 1 : 0)) / 3 : 0;
  const total = Math.round((examPct * 0.7 + dissPct * 0.3) * 100);

  const finish = () => {
    const passed = total >= PASS;
    const prev = game.save.viva;
    game.save.viva = { passed: passed || !!prev?.passed, score: Math.max(total, prev?.score || 0), at: Date.now() };
    game.persist();
    audio.sfx(passed ? 'unlock' : 'wrong');
    setPhase('result');
  };

  const steps = ['intro', 'exam', 'pick', 'thesis', 'evidence', 'counter', 'result'];

  return (
    <Panel
      wide
      accent="#ffe08a"
      kicker="The Viva · Doctoral examination"
      title={phase === 'exam' ? `Committee question ${qi + 1} of ${questions.length}` : phase === 'result' ? 'The committee confers' : topic && phase !== 'pick' ? topic.question : 'Before the committee'}
      onClose={() => done(false)}
      closeLabel="Withdraw"
      foot={
        phase === 'intro' ? (
          <button className="cx-btn primary" onClick={() => setPhase('exam')} autoFocus>
            Begin the examination
          </button>
        ) : phase === 'result' ? (
          total >= PASS ? (
            <button className="cx-btn primary" onClick={onPass} autoFocus>
              Receive your diploma
            </button>
          ) : (
            <button className="cx-btn primary" onClick={() => done(false)} autoFocus>
              Return to the Archive
            </button>
          )
        ) : undefined
      }
    >
      <Steps n={steps.length} i={steps.indexOf(phase)} />
      {phase === 'intro' && (
        <div className="cx-prose">
          {viva.intro.map((l, i) => (
            <p key={i}>
              {l.who && <b className="cx-gold">{l.who}: </b>}
              {l.text}
            </p>
          ))}
          <p className="cx-muted">
            {questions.length} committee questions, one attempt each — then a dissertation argument of your own. Pass mark: {PASS}%.
          </p>
        </div>
      )}
      {phase === 'exam' && questions[qi] && (
        <QuestionCard
          key={questions[qi].id + qi}
          q={questions[qi]}
          game={game}
          exam
          onExamAnswer={(ok) => ok && setRight((r) => r + 1)}
          onSolved={() => (qi + 1 < questions.length ? setQi(qi + 1) : setPhase('pick'))}
        />
      )}
      {phase === 'pick' && (
        <div>
          <p>
            Examination portion: <b className="cx-gold">{Math.round(examPct * 100)}%</b>. Now the committee asks you to defend an argument. Choose your dissertation question.
          </p>
          {viva.dissertations.map((d) => (
            <button key={d.id} className="cx-btn cx-option" onClick={() => (setTopic(d), setPhase('thesis'), audio.sfx('confirm'))}>
              {d.question}
            </button>
          ))}
        </div>
      )}
      {phase === 'thesis' && topic && (
        <div>
          <div className="cx-kicker">1 · Choose your thesis</div>
          <p className="cx-muted">A good thesis is specific, contestable and defensible with evidence.</p>
          {shuffled(topic.theses.map((_, i) => i), topic.id).map((i) => {
            const t = topic.theses[i];
            const picked = thesis === i;
            return (
              <div key={i}>
                <button className={`cx-btn cx-option ${picked ? (t.correct ? 'right' : 'wrong') : ''}`} onClick={() => thesis === null && (setThesis(i), audio.sfx(t.correct ? 'correct' : 'wrong'))}>
                  {t.text}
                </button>
                {thesis !== null && (picked || t.correct) && <div className={`cx-feedback ${t.correct ? 'right' : 'wrong'}`}>{t.feedback}</div>}
              </div>
            );
          })}
          {thesis !== null && (
            <button className="cx-btn primary" onClick={() => setPhase('evidence')} autoFocus>
              Marshal your evidence →
            </button>
          )}
        </div>
      )}
      {phase === 'evidence' && topic && (
        <div>
          <div className="cx-kicker">2 · Select exactly three pieces of evidence</div>
          <p className="cx-muted">Choose the evidence that best supports the strongest thesis.</p>
          {topic.evidence.map((e, i) => {
            const on = evidence.has(i);
            return (
              <div key={i}>
                <button
                  className={`cx-btn cx-option ${evChecked ? (e.strong ? (on ? 'right' : '') : on ? 'wrong' : '') : ''} ${on ? 'picked' : ''}`}
                  onClick={() => {
                    if (evChecked) return;
                    const s = new Set(evidence);
                    if (s.has(i)) s.delete(i);
                    else if (s.size < 3) s.add(i);
                    setEvidence(s);
                    audio.sfx('select');
                  }}
                >
                  <span className="cx-key">{on ? '■' : '□'}</span>
                  {e.text}
                </button>
                {evChecked && (on || e.strong) && <div className={`cx-feedback ${e.strong ? 'right' : 'wrong'}`}>{e.note}</div>}
              </div>
            );
          })}
          {!evChecked ? (
            <button className="cx-btn primary" disabled={evidence.size !== 3} onClick={() => (setEvChecked(true), audio.sfx('page'))}>
              Submit evidence
            </button>
          ) : (
            <button className="cx-btn primary" onClick={() => setPhase('counter')} autoFocus>
              Face the objection →
            </button>
          )}
        </div>
      )}
      {phase === 'counter' && topic && (
        <div>
          <div className="cx-kicker">3 · The examiner objects. How do you respond?</div>
          {shuffled(topic.counter.map((_, i) => i), topic.id + 'c').map((i) => {
            const c = topic.counter[i];
            const picked = counter === i;
            return (
              <div key={i}>
                <button className={`cx-btn cx-option ${picked ? (c.correct ? 'right' : 'wrong') : ''}`} onClick={() => counter === null && (setCounter(i), audio.sfx(c.correct ? 'correct' : 'wrong'))}>
                  {c.text}
                </button>
                {counter !== null && (picked || c.correct) && <div className={`cx-feedback ${c.correct ? 'right' : 'wrong'}`}>{c.feedback}</div>}
              </div>
            );
          })}
          {counter !== null && (
            <>
              <div className="cx-lesson">{topic.explanation}</div>
              <button className="cx-btn primary" style={{ marginTop: 12 }} onClick={finish} autoFocus>
                Await the verdict
              </button>
            </>
          )}
        </div>
      )}
      {phase === 'result' && (
        <div className="cx-prose" style={{ textAlign: 'center' }}>
          <div className="cx-title" style={{ fontSize: 40, color: total >= PASS ? '#ffe08a' : '#f0a8b8' }}>
            {total}%
          </div>
          <p>
            Examination {Math.round(examPct * 100)}% · Dissertation {Math.round(dissPct * 100)}%
          </p>
          {total >= PASS ? (
            <p>The committee is satisfied. {viva.outro[0]?.text}</p>
          ) : (
            <p>
              The committee asks for revisions. Review the Archive, revisit the Historian's Gates where you hesitated, and return. Every great historian has been sent back to the
              archive at least once.
            </p>
          )}
        </div>
      )}
    </Panel>
  );
}

export function DiplomaOverlay({ game, done }: { game: Game; done: Done }) {
  const [name, setName] = useState('');
  const viva = VIVA;
  const date = new Date(game.save.viva?.at || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <Panel accent="#ffe08a" kicker="Conferred" title="Doctor of the Archive" onClose={() => done(true)}>
      <div className="cx-diploma">
        <div style={{ letterSpacing: '0.2em', fontSize: 14 }}>THE ARCHIVE OF AGES</div>
        <div style={{ marginTop: 10 }}>by authority of its Owl and its committee, confers upon</div>
        <h2>
          <input
            className="cx-input"
            style={{ textAlign: 'center', fontSize: 28, color: '#5a2a18', background: 'transparent', borderColor: '#8a6a3a', width: '80%' }}
            placeholder="your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Your name"
          />
        </h2>
        <div>
          the degree of <b>Doctor of the Archive</b>, <i>honoris causa</i>
        </div>
        <div style={{ marginTop: 8, fontSize: 15 }}>
          having walked twelve Ages, interrogated their sources, entered their debates, and defended an argument. Score: {game.save.viva?.score}% · {date}
        </div>
      </div>
      <div className="cx-prose" style={{ marginTop: 14 }}>
        {(viva?.outro || []).slice(1).map((l, i) => (
          <p key={i}>
            {l.who && <b className="cx-gold">{l.who}: </b>}
            {l.text}
          </p>
        ))}
        <p className="cx-muted">
          An honest footnote: this honorary degree certifies habits of mind and a map of the field — not a doctorate. The reading list in the Codex is where the real work
          continues.
        </p>
      </div>
    </Panel>
  );
}
