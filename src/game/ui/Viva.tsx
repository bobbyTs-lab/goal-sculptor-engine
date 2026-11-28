import { useEffect, useMemo, useRef, useState } from 'react';
import { AGES, VIVA } from '../content';
import type { Question, DissertationTopic } from '../content/types';
import type { Game } from '../Game';
import { audio } from '../engine/audio';
import { Panel, QuestionCard, Steps } from './Shell';
import { aiError, useSample, SampleFn } from './ai';
import { burst } from './juice';
import { shuffled } from './hooks';

type Done = (completed: boolean) => void;

const PASS = 70;

export function VivaOverlay({ game, done, onPass }: { game: Game; done: Done; onPass: () => void }) {
  const viva = VIVA;
  const seed = useMemo(() => String(Date.now()), []);
  const questions = useMemo<Question[]>(() => {
    if (!viva) return [];
    const own = shuffled(viva.questions, seed).slice(0, 12);
    const debates = AGES.flatMap((a) => a.stations.flatMap((s) => (s.kind === 'debate' || s.kind === 'seminar' ? s.questions : [])));
    const fromAges = shuffled(debates, seed + 'd').slice(0, 6);
    return shuffled([...own, ...fromAges], seed + 'm');
  }, [viva, seed]);
  const [phase, setPhase] = useState<'intro' | 'exam' | 'pick' | 'thesis' | 'evidence' | 'counter' | 'oral' | 'result'>('intro');
  const [oralPct, setOralPct] = useState<number | null>(null);
  const sample = useSample();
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
  const totalWith = (oral: number | null) => Math.round((oral === null ? examPct * 0.7 + dissPct * 0.3 : examPct * 0.55 + dissPct * 0.25 + oral * 0.2) * 100);
  const total = totalWith(oralPct);

  const finish = (oral: number | null = oralPct) => {
    const total = totalWith(oral);
    setOralPct(oral);
    const passed = total >= PASS;
    const prev = game.save.viva;
    game.save.viva = { passed: passed || !!prev?.passed, score: Math.max(total, prev?.score || 0), at: Date.now() };
    if (passed) game.save.vivaLastTopic = undefined;
    game.persist();
    audio.sfx(passed ? 'unlock' : 'wrong');
    if (passed) burst();
    setPhase('result');
  };

  const steps = ['intro', 'exam', 'pick', 'thesis', 'evidence', 'counter', ...(sample ? ['oral'] : []), 'result'];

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
          seed={seed}
          onExamAnswer={(ok) => ok && setRight((r) => r + 1)}
          onSolved={() => (qi + 1 < questions.length ? setQi(qi + 1) : setPhase('pick'))}
        />
      )}
      {phase === 'pick' && (
        <div>
          <p>
            Examination portion: <b className="cx-gold">{Math.round(examPct * 100)}%</b>. Now the committee asks you to defend an argument. Choose your dissertation question.
          </p>
          {viva.dissertations.filter((d) => d.id !== game.save.vivaLastTopic || game.save.viva?.passed).map((d) => (
            <button
              key={d.id}
              className="cx-btn cx-option"
              onClick={() => {
                setTopic(d);
                game.save.vivaLastTopic = d.id;
                game.persist();
                setPhase('thesis');
                audio.sfx('confirm');
              }}
            >
              {d.question}
            </button>
          ))}
        </div>
      )}
      {phase === 'thesis' && topic && (
        <div>
          <div className="cx-kicker">1 · Choose your thesis</div>
          <p className="cx-muted">A good thesis is specific, contestable and defensible with evidence.</p>
          {shuffled(topic.theses.map((_, i) => i), topic.id + seed).map((i) => {
            const t = topic.theses[i];
            const picked = thesis === i;
            return (
              <div key={i}>
                <button className={`cx-btn cx-option ${picked ? 'picked' : ''}`} onClick={() => thesis === null && (setThesis(i), audio.sfx('select'))}>
                  {t.text}
                </button>
              </div>
            );
          })}
          {thesis !== null && <div className="cx-lesson">Thesis recorded. The committee will judge the whole argument at the end.</div>}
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
          {shuffled(topic.evidence.map((_, i) => i), topic.id + seed + 'ev').map((i) => {
            const e = topic.evidence[i];
            const on = evidence.has(i);
            return (
              <div key={i}>
                <button
                  className={`cx-btn cx-option ${on ? 'picked' : ''}`}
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

              </div>
            );
          })}
          {!evChecked ? (
            <button className="cx-btn primary" disabled={evidence.size !== 3} onClick={() => (setEvChecked(true), audio.sfx('page'))}>
              Submit evidence
            </button>
          ) : (
            <>
              <div className="cx-lesson">Evidence recorded.</div>
              <button className="cx-btn primary" onClick={() => setPhase('counter')} autoFocus>
                Face the objection →
              </button>
            </>
          )}
        </div>
      )}
      {phase === 'counter' && topic && (
        <div>
          <div className="cx-kicker">3 · The examiner objects. How do you respond?</div>
          {shuffled(topic.counter.map((_, i) => i), topic.id + seed + 'c').map((i) => {
            const c = topic.counter[i];
            const picked = counter === i;
            return (
              <div key={i}>
                <button className={`cx-btn cx-option ${picked ? 'picked' : ''}`} onClick={() => counter === null && (setCounter(i), audio.sfx('select'))}>
                  {c.text}
                </button>
              </div>
            );
          })}
          {counter !== null && (
            <>
              <div className="cx-lesson">Response recorded.</div>
              <button className="cx-btn primary" style={{ marginTop: 12 }} onClick={() => (sample ? setPhase('oral') : finish(null))} autoFocus>
                Await the verdict
              </button>
            </>
          )}
        </div>
      )}
      {phase === 'oral' && topic && sample && (
        <OralExam
          sample={sample}
          brief={`Dissertation question: ${topic.question}\nCandidate's thesis: ${thesis !== null ? topic.theses[thesis].text : '(none)'}\nEvidence chosen: ${[...evidence].map((i) => topic.evidence[i].text).join(' | ')}\nResponse to the main objection: ${counter !== null ? topic.counter[counter].text : '(none)'}`}
          onDone={(pct) => finish(pct)}
        />
      )}
      {phase === 'result' && (
        <div className="cx-prose" style={{ textAlign: 'center' }}>
          <div className="cx-title" style={{ fontSize: 40, color: total >= PASS ? '#ffe08a' : '#f0a8b8' }}>
            {total}%
          </div>
          <p>
            Examination {Math.round(examPct * 100)}% · Dissertation {Math.round(dissPct * 100)}%{oralPct !== null && ` · Oral defence ${Math.round(oralPct * 100)}%`}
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

/** The oral defence: two follow-up questions from the third examiner, each answered in writing and scored. */
function OralExam({ sample, brief, onDone }: { sample: SampleFn; brief: string; onDone: (pct: number | null) => void }) {
  const [round, setRound] = useState(0);
  const [q, setQ] = useState('');
  const [answer, setAnswer] = useState('');
  const [log, setLog] = useState<{ q: string; a: string; score: number; feedback: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const asked = useRef(-1);

  useEffect(() => {
    if (asked.current === round || round >= 2) return;
    asked.current = round;
    setBusy(true);
    setNote('');
    const prior = log.map((l, i) => `Q${i + 1}: ${l.q}\nA${i + 1}: ${l.a}`).join('\n');
    sample(
      `You are the third examiner at a history PhD viva. The candidate has just defended this argument:\n${brief}\n${prior ? `Earlier in the oral:\n${prior}\n` : ''}Ask ONE probing follow-up question, one or two sentences long, that tests whether the candidate understands the strongest counter-evidence, the limits of their sources, or the wider historiography. Do not repeat an earlier question. Reply with only the question.`,
      { cache: false },
    )
      .then(({ text }) => setQ(text.trim()))
      .catch((e) => setNote(aiError(e)))
      .finally(() => setBusy(false));
  }, [round, brief, log, sample]);

  const submit = async () => {
    setBusy(true);
    setNote('');
    try {
      const g = await sample.json<{ score: number; feedback: string }>(
        `You are an examiner at a history PhD viva. Score the candidate's answer to your question from 0 to 3 for historical reasoning: accuracy, use of evidence, and engagement with counter-arguments or historiography. Be fair and specific. Do not invent sources.\n\nContext:\n${brief}\n\nQuestion: ${q}\nAnswer: """${answer.slice(0, 3000)}"""\n\nReply with only JSON: {"score":0,"feedback":"one or two sentences addressed to the candidate"}`,
      );
      const score = Math.max(0, Math.min(3, Math.round(Number(g.score) || 0)));
      setLog([...log, { q, a: answer, score, feedback: String(g.feedback || '') }]);
      audio.sfx(score >= 2 ? 'correct' : 'confirm');
      setAnswer('');
      setQ('');
      setRound(round + 1);
    } catch (e) {
      setNote(aiError(e));
    } finally {
      setBusy(false);
    }
  };

  const pct = log.length ? log.reduce((n, l) => n + l.score, 0) / (log.length * 3) : 0;

  return (
    <div>
      <div className="cx-kicker">The oral defence · question {Math.min(round + 1, 2)} of 2</div>
      <p className="cx-muted" style={{ marginTop: 2 }}>
        The third examiner leans forward. Answer in a few sentences, as you would aloud. Questions and scores are written by Claude acting as an examiner.
      </p>
      {log.map((l, i) => (
        <div key={i} className="cx-grade" style={{ marginTop: 8 }}>
          <div><b className="cx-gold">Q{i + 1}.</b> {l.q}</div>
          <div className="cx-muted" style={{ fontSize: 15, margin: '4px 0' }}>Your answer: {l.a}</div>
          <div><b className="cx-gold">{l.score}/3.</b> {l.feedback}</div>
        </div>
      ))}
      {round < 2 ? (
        <>
          <div className="cx-bubble" style={{ marginTop: 10 }}>{q ? `“${q}”` : busy ? 'The examiner considers…' : '…'}</div>
          <textarea
            id="cx-oral"
            className="cx-input cx-essay"
            rows={5}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Your answer…"
            disabled={busy || !q}
            aria-label="Your answer to the examiner"
          />
          <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
            <button className="cx-btn" onClick={() => onDone(log.length ? pct : null)} style={{ marginLeft: 'auto' }}>
              {log.length ? 'End the oral here' : 'Skip the oral'}
            </button>
            <button className="cx-btn primary" onClick={submit} disabled={busy || !q || answer.trim().split(/\s+/).length < 8}>
              {busy && q ? 'The committee confers…' : 'Answer'}
            </button>
          </div>
        </>
      ) : (
        <button className="cx-btn primary" style={{ marginTop: 12 }} onClick={() => onDone(pct)} autoFocus>
          Await the verdict
        </button>
      )}
      {note && <div className="cx-feedback wrong" style={{ marginLeft: 0 }}>{note}</div>}
    </div>
  );
}
