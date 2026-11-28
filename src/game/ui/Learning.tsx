import { useMemo, useState } from 'react';
import type { Age, NpcStation, SourceStation, ChallengeStation, DebateStation, SeminarStation, Challenge } from '../content/types';
import { SKILLS } from '../content/types';
import type { Game } from '../Game';
import { roman } from '../Game';
import { SCENES } from '../world/scenes';
import { audio } from '../engine/audio';
import { Panel, QuestionCard, Steps } from './Shell';
import { DuelView, EssayStep } from './Casebook';
import { AskPanel } from './Ask';
import { CrossExam } from './CrossExam';
import { Excavation } from './Excavation';
import { Perspective } from './Perspective';
import { Archive } from './Archive';
import { paintSourceArt } from '../engine/sourceArt';
import { useKeys, shuffled, pressable } from './hooks';
import { gradeOf, GATE_PASS } from '../state/save';

type Done = (completed: boolean) => void;

const accentOf = (age: Age) => SCENES[age.scene].ui;

/* ------------------------------- NPC question ------------------------------ */

export function QuestionOverlay({ game, age, station, done }: { game: Game; age: Age; station: NpcStation; done: Done }) {
  return (
    <Panel accent={accentOf(age)} kicker={`${station.name} asks`} title="A question" onClose={() => done(false)} closeLabel="Later">
      <QuestionCard q={station.question!} game={game} onSolved={() => done(true)} />
    </Panel>
  );
}

/* --------------------------------- Sources --------------------------------- */

export function SourceOverlay({ game, age, station, done }: { game: Game; age: Age; station: SourceStation; done: Done }) {
  const s = station.source;
  const artUrl = useMemo(() => paintSourceArt(`${s.kind} ${s.title}`, s.title).toDataURL(), [s]);
  const [step, setStep] = useState<'source' | 'read' | number | 'done'>('source');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [prediction, setPrediction] = useState(game.save.predictions?.[station.id] || '');
  const predictionWords = prediction.trim() ? prediction.trim().split(/\s+/).length : 0;
  const savePrediction = () => {
    game.save.predictions[station.id] = prediction.trim();
    game.persist();
  };
  const fields: [string, string, string][] = [
    ['creator', 'Who made it?', s.creator],
    ['date', 'When?', s.date],
    ['origin', 'Where?', s.origin],
    ['kind', 'What kind of source?', s.kind],
  ];
  const allRevealed = fields.every(([k]) => revealed[k]);
  const label = s.isDescription ? 'Object description' : s.isParaphrase ? `Close paraphrase${s.translation ? ` of ${s.translation}` : ''}` : s.translation ? `Translation: ${s.translation}` : 'Text';
  const qi = typeof step === 'number' ? step : -1;
  const total = 2 + station.questions.length;
  const stepIdx = step === 'source' ? 0 : step === 'read' ? 1 : step === 'done' ? total : 2 + qi;

  return (
    <Panel
      accent={accentOf(age)}
      kicker={`Primary source · Age ${roman(age.num)}`}
      title={s.title}
      onClose={() => done(false)}
      closeLabel="Leave"
      foot={
        step === 'source' ? (
          <>
            <span className="cx-muted" style={{ marginRight: 'auto', fontSize: 15 }}>
              Expert historians read the attribution before the text.
            </span>
            <button className="cx-btn primary" disabled={!allRevealed || predictionWords < 5} onClick={() => (savePrediction(), audio.sfx('page'), setStep('read'))}>
              Read the source
            </button>
          </>
        ) : step === 'read' ? (
          <button className="cx-btn primary" onClick={() => setStep(0)} autoFocus>
            Interrogate it →
          </button>
        ) : step === 'done' ? (
          <button className="cx-btn primary" onClick={() => done(true)} autoFocus>
            Archive this source
          </button>
        ) : undefined
      }
    >
      <Steps n={total + 1} i={stepIdx} />
      {step === 'source' && (
        <>
          <img className="cx-source-art" src={artUrl} alt={`Illustration: ${s.kind}`} />
          <p>
            <span className="cx-tag accent">Sourcing</span> Before reading a word, ask who made this, when, where and what kind of thing it is. Reveal each in turn and
            predict: what might this source be good evidence <em>for</em> — and what not?
          </p>
          <div className="cx-attrib">
            {fields.map(([k, q, v]) => (
              <div className="cx-attr" key={k}>
                <div className="k">{q}</div>
                {revealed[k] ? (
                  <div className="v">{v}</div>
                ) : (
                  <button className="cx-btn small" onClick={() => (audio.sfx('select'), setRevealed({ ...revealed, [k]: true }))}>
                    Reveal
                  </button>
                )}
              </div>
            ))}
          </div>
          {allRevealed && (
            <>
              <div className="cx-attr" style={{ marginTop: 10 }}>
                <div className="k">How did it reach us?</div>
                <div className="v">{s.provenance}</div>
              </div>
              <label className="cx-kicker" htmlFor="cx-predict" style={{ display: 'block', marginTop: 12 }}>
                Your prediction, before reading
              </label>
              <textarea
                id="cx-predict"
                className="cx-input"
                rows={2}
                value={prediction}
                onChange={(e) => setPrediction(e.target.value)}
                placeholder="This is likely good evidence for… but not for…"
                aria-label="Your prediction of what this source can and cannot show"
              />
              <div className="cx-muted" style={{ fontSize: 13 }}>A sentence is enough. You will compare it with what you find.</div>
            </>
          )}
        </>
      )}
      {step === 'read' && (
        <>
          <img className="cx-source-art small" src={artUrl} alt="" />
          {prediction.trim() && (
            <div className="cx-feedback neutral" style={{ marginLeft: 0 }}>
              <b className="cx-gold">You predicted:</b> {prediction.trim()}
            </div>
          )}
          <div>
            <span className="cx-tag">{label}</span>
          </div>
          <blockquote className={`cx-parchment ${s.isDescription ? 'desc' : ''}`}>{s.excerpt}</blockquote>
          <div className="cx-attr">
            <div className="k">What a historian needs to know</div>
            <div className="v">{s.context}</div>
          </div>
          <div style={{ marginTop: 10 }}>
            <AskPanel
              compact
              context={`Age ${age.num} (${age.title}), reading the primary source "${s.title}" by ${s.creator}, ${s.date}, ${s.origin}. Excerpt: ${s.excerpt}${prediction.trim() ? ` The learner predicted, before reading: "${prediction.trim()}"` : ''}`}
              starters={[...(prediction.trim() ? ['Compare my prediction with the source'] : []), 'What can this source not tell us?', 'How have historians used this source?']}
            />
          </div>
        </>
      )}
      {typeof step === 'number' && (
        <>
          <details style={{ marginBottom: 12 }}>
            <summary className="cx-muted" style={{ cursor: 'pointer' }}>
              Show the source again
            </summary>
            <blockquote className={`cx-parchment ${s.isDescription ? 'desc' : ''}`}>{s.excerpt}</blockquote>
            <div className="cx-muted" style={{ fontSize: 15 }}>
              {s.creator} · {s.date} · {s.origin}
            </div>
          </details>
          <div className="cx-muted" style={{ fontSize: 14, marginBottom: 4 }}>
            Question {step + 1} of {station.questions.length} · {SKILLS[station.questions[step].skill].name}
          </div>
          <QuestionCard
            q={station.questions[step]}
            game={game}
            onSolved={() => (step + 1 < station.questions.length ? setStep(step + 1) : (audio.sfx('discover'), setStep('done')))}
          />
        </>
      )}
      {step === 'done' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div className="cx-title cx-gold">Source interrogated.</div>
          <p className="cx-muted">
            You sourced it before reading, read it closely, and tested what it can and cannot prove. That sequence is the core habit of an expert historian.
          </p>
        </div>
      )}
    </Panel>
  );
}

/* -------------------------------- Challenges ------------------------------- */

export function ChallengeOverlay({ game, age, station, done }: { game: Game; age: Age; station: ChallengeStation; done: Done }) {
  const c = station.challenge;
  const [solved, setSolved] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const report = (ok: boolean) => {
    if (attempts === 0) game.recordAnswer(station.id, ok, c.skill);
    setAttempts(attempts + 1);
    audio.sfx(ok ? 'correct' : 'wrong');
    if (ok) setSolved(true);
  };
  const solvedOnce = () => {
    if (!solved) {
      setSolved(true);
      audio.sfx('discover');
    }
  };
  const kicker = { timeline: 'Chronology', causes: 'Causation', match: 'Connections', anachronism: 'Close reading', myth: 'Myth or history?', crossexam: 'Cross-examination', excavation: 'Excavation', perspective: 'Perspective shift', archive: 'Archive search' }[c.type];
  return (
    <Panel
      accent={accentOf(age)}
      kicker={`${kicker} · Age ${roman(age.num)}`}
      title={c.title}
      onClose={() => done(false)}
      closeLabel="Leave"
      foot={
        solved ? (
          <button className="cx-btn primary" onClick={() => done(true)} autoFocus>
            Continue
          </button>
        ) : attempts >= 2 ? (
          <button
            className="cx-btn"
            onClick={() => {
              game.save.insight = Math.max(0, game.save.insight - 15);
              game.persist();
              setSolved(true);
              audio.sfx('page');
            }}
          >
            Show me the answer <span className="cx-muted">(−15 insight)</span>
          </button>
        ) : undefined
      }
    >
      <p className="cx-prompt">{c.prompt}</p>
      {c.type === 'perspective' ? (
        <Perspective game={game} c={c} id={station.id} onSolved={solvedOnce} />
      ) : c.type === 'archive' ? (
        <Archive game={game} c={c} id={station.id} onSolved={solvedOnce} />
      ) : c.type === 'excavation' ? (
        <Excavation
          game={game}
          c={c}
          id={station.id}
          onSolved={() => {
            if (!solved) {
              setSolved(true);
              audio.sfx('discover');
            }
          }}
        />
      ) : c.type === 'crossexam' ? (
        <CrossExam
          game={game}
          age={age}
          c={c}
          onSolved={() => {
            if (!solved) {
              setSolved(true);
              audio.sfx('discover');
            }
          }}
        />
      ) : (
        <ChallengeBody c={c} id={station.id} solved={solved} onCheck={report} />
      )}
      {solved && (
        <div className="cx-lesson" aria-live="polite">
          {c.explanation}
        </div>
      )}
    </Panel>
  );
}

function ChallengeBody({ c, id, solved, onCheck }: { c: Challenge; id: string; solved: boolean; onCheck: (ok: boolean) => void }) {
  switch (c.type) {
    case 'timeline':
      return <Timeline c={c} id={id} solved={solved} onCheck={onCheck} />;
    case 'causes':
      return <Causes c={c} id={id} solved={solved} onCheck={onCheck} />;
    case 'match':
      return <Match c={c} id={id} solved={solved} onCheck={onCheck} />;
    case 'anachronism':
      return <Anachronism c={c} solved={solved} onCheck={onCheck} />;
    case 'myth':
      return <Myth c={c} solved={solved} onCheck={onCheck} />;
  }
}

function Timeline({ c, id, solved, onCheck }: { c: Extract<Challenge, { type: 'timeline' }>; id: string; solved: boolean; onCheck: (ok: boolean) => void }) {
  const initial = useMemo(() => {
    let s = shuffled(c.events, id);
    if (s.every((e, i) => i === 0 || s[i - 1].year < e.year)) s = [...s].reverse();
    return s;
  }, [c, id]);
  const [order, setOrder] = useState(initial);
  const [sel, setSel] = useState<number | null>(null);
  const [marks, setMarks] = useState<boolean[] | null>(null);
  const sorted = [...c.events].sort((a, b) => a.year - b.year);
  const shown = solved ? sorted : order;
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= order.length) return;
    const o = [...order];
    [o[i], o[j]] = [o[j], o[i]];
    setOrder(o);
    setMarks(null);
    audio.sfx('select');
  };
  const click = (i: number) => {
    if (solved) return;
    if (sel === null) setSel(i);
    else {
      const o = [...order];
      [o[i], o[sel]] = [o[sel], o[i]];
      setOrder(o);
      setSel(null);
      setMarks(null);
      audio.sfx('select');
    }
  };
  const check = () => {
    const m = order.map((e, i) => e === sorted[i]);
    setMarks(m);
    onCheck(m.every(Boolean));
  };
  return (
    <div>
      <div className="cx-muted" style={{ fontSize: 15 }}>Earliest at the top. Click two items to swap them, or use the arrows.</div>
      {shown.map((e, i) => (
        <div
          key={e.label}
          className={`cx-list-item ${sel === i ? 'sel' : ''} ${marks && !solved ? (marks[i] ? 'ok' : 'bad') : solved ? 'ok' : ''}`}
          {...pressable(() => click(i), sel === i)}
        >
          <span className="cx-key">{i + 1}</span>
          <span style={{ flex: 1 }}>{e.label}</span>
          {solved ? (
            <span className="cx-gold" style={{ whiteSpace: 'nowrap' }}>
              {e.when}
            </span>
          ) : (
            <span style={{ display: 'flex', gap: 4 }}>
              <button className="cx-btn small" onClick={(ev) => (ev.stopPropagation(), move(i, -1))} aria-label="Move earlier">
                ▲
              </button>
              <button className="cx-btn small" onClick={(ev) => (ev.stopPropagation(), move(i, 1))} aria-label="Move later">
                ▼
              </button>
            </span>
          )}
        </div>
      ))}
      {!solved && (
        <button className="cx-btn primary" style={{ marginTop: 10 }} onClick={check}>
          Check the order
        </button>
      )}
    </div>
  );
}

const ROLES = [
  ['structural', 'Structural'],
  ['contingent', 'Contingent'],
  ['trigger', 'Trigger'],
  ['red-herring', 'Not a cause'],
] as const;

function Causes({ c, id, solved, onCheck }: { c: Extract<Challenge, { type: 'causes' }>; id: string; solved: boolean; onCheck: (ok: boolean) => void }) {
  const factors = useMemo(() => shuffled(c.factors, id), [c, id]);
  const [pick, setPick] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const check = () => {
    setChecked(true);
    onCheck(factors.every((f, i) => pick[i] === f.role || !!f.accept?.includes(pick[i] as typeof f.role)));
  };
  return (
    <div>
      <div className="cx-muted" style={{ fontSize: 15, marginBottom: 6 }}>
        <b>Structural</b>: long-term conditions. <b>Contingent</b>: things that could easily have gone otherwise. <b>Trigger</b>: the immediate spark. <b>Not a cause</b>:
        a popular explanation the evidence does not support.
      </div>
      {factors.map((f, i) => {
        const ok = pick[i] === f.role || !!f.accept?.includes(pick[i] as typeof f.role);
        return (
          <div key={f.text} className={`cx-list-item ${checked || solved ? (ok || solved ? 'ok' : 'bad') : ''}`} style={{ flexDirection: 'column', alignItems: 'stretch', cursor: 'default' }}>
            <div>{f.text}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
              {ROLES.map(([r, label]) => (
                <button
                  key={r}
                  className={`cx-btn small ${(solved ? f.role === r : pick[i] === r) ? 'primary' : ''}`}
                  onClick={() => !solved && (setPick({ ...pick, [i]: r }), setChecked(false), audio.sfx('select'))}
                >
                  {label}
                </button>
              ))}
            </div>
            {(checked || solved) && <div className={`cx-feedback ${ok || solved ? 'right' : 'wrong'}`} style={{ marginLeft: 0 }}>{f.note}</div>}
          </div>
        );
      })}
      {!solved && (
        <button className="cx-btn primary" style={{ marginTop: 10 }} disabled={Object.keys(pick).length < factors.length} onClick={check}>
          Check my analysis
        </button>
      )}
    </div>
  );
}

function Match({ c, id, solved, onCheck }: { c: Extract<Challenge, { type: 'match' }>; id: string; solved: boolean; onCheck: (ok: boolean) => void }) {
  const rights = useMemo(() => shuffled(c.pairs.map((p) => p.right), id), [c, id]);
  const [sel, setSel] = useState<number | null>(null);
  const [assign, setAssign] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const check = () => {
    setChecked(true);
    onCheck(c.pairs.every((p, i) => assign[i] === p.right));
  };
  return (
    <div className="cx-grid2" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <div>
        <div className="cx-muted" style={{ fontSize: 15 }}>Choose an item…</div>
        {c.pairs.map((p, i) => {
          const ok = assign[i] === p.right;
          return (
            <div
              key={p.left}
              className={`cx-list-item ${sel === i ? 'sel' : ''} ${checked || solved ? (ok || solved ? 'ok' : 'bad') : ''}`}
              {...pressable(() => !solved && (setSel(i), audio.sfx('select')), sel === i)}
              style={{ flexDirection: 'column', alignItems: 'stretch' }}
            >
              <div>{p.left}</div>
              <div className="cx-gold" style={{ fontSize: 16 }}>→ {solved ? p.right : assign[i] || '…'}</div>
            </div>
          );
        })}
      </div>
      <div>
        <div className="cx-muted" style={{ fontSize: 15 }}>…then its match.</div>
        {rights.map((r) => (
          <div
            key={r}
            className={`cx-list-item ${Object.values(assign).includes(r) ? 'sel' : ''}`}
            {...pressable(() => {
              if (sel === null || solved) return;
              const a = { ...assign };
              for (const k of Object.keys(a)) if (a[+k] === r) delete a[+k];
              a[sel] = r;
              setAssign(a);
              setSel(null);
              setChecked(false);
              audio.sfx('select');
            })}
          >
            {r}
          </div>
        ))}
        {!solved && (
          <button className="cx-btn primary" style={{ marginTop: 10 }} disabled={Object.keys(assign).length < c.pairs.length} onClick={check}>
            Check matches
          </button>
        )}
      </div>
    </div>
  );
}

function Anachronism({ c, solved, onCheck }: { c: Extract<Challenge, { type: 'anachronism' }>; solved: boolean; onCheck: (ok: boolean) => void }) {
  const [sel, setSel] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const toggle = (i: number) => {
    if (solved) return;
    const s = new Set(sel);
    if (s.has(i)) s.delete(i);
    else s.add(i);
    setSel(s);
    setChecked(false);
    audio.sfx('select');
  };
  const check = () => {
    setChecked(true);
    const ok = c.segments.every((s, i) => !!s.flaw === sel.has(i));
    onCheck(ok);
  };
  const flawsFound = c.segments.map((s, i) => [s, i] as const).filter(([s, i]) => s.flaw && (sel.has(i) || solved));
  return (
    <div>
      <div className="cx-muted" style={{ fontSize: 15 }}>Click every phrase that could not have been written when the document claims. Then check.</div>
      <div className="cx-parchment">
        {c.segments.map((s, i) => {
          let cls = sel.has(i) ? 'sel' : '';
          if (checked || solved) {
            if (s.flaw && (sel.has(i) || solved)) cls = sel.has(i) ? 'found' : 'missed';
            else if (!s.flaw && sel.has(i)) cls = 'false';
          }
          return (
            <span key={i} className={`cx-seg ${cls}`} {...pressable(() => toggle(i), sel.has(i))}>
              {s.text}
            </span>
          );
        })}
      </div>
      {checked && !solved && (
        <div className="cx-feedback wrong">
          {c.segments.filter((s, i) => !s.flaw && sel.has(i)).length > 0 && 'Struck-through phrases are period-appropriate. '}
          {c.segments.filter((s, i) => s.flaw && !sel.has(i)).length > 0 && 'At least one anachronism is still hiding.'}
        </div>
      )}
      {flawsFound.map(([s, i]) => (
        <div key={i} className="cx-feedback right">
          <b>“{s.text.trim()}”</b> — {s.flaw}
        </div>
      ))}
      {!solved && (
        <button className="cx-btn primary" style={{ marginTop: 10 }} disabled={sel.size === 0} onClick={check}>
          Check
        </button>
      )}
    </div>
  );
}

function Myth({ c, solved, onCheck }: { c: Extract<Challenge, { type: 'myth' }>; solved: boolean; onCheck: (ok: boolean) => void }) {
  const [pick, setPick] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const V = [
    ['myth', 'Myth'],
    ['supported', 'Supported'],
    ['contested', 'Historians disagree'],
  ] as const;
  const check = () => {
    setChecked(true);
    onCheck(c.claims.every((cl, i) => pick[i] === cl.verdict));
  };
  return (
    <div>
      {c.claims.map((cl, i) => {
        const ok = pick[i] === cl.verdict;
        return (
          <div key={cl.text} className={`cx-list-item ${checked || solved ? (ok || solved ? 'ok' : 'bad') : ''}`} style={{ flexDirection: 'column', alignItems: 'stretch', cursor: 'default' }}>
            <div>“{cl.text}”</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
              {V.map(([v, label]) => (
                <button
                  key={v}
                  className={`cx-btn small ${(solved ? cl.verdict === v : pick[i] === v) ? 'primary' : ''}`}
                  onClick={() => !solved && (setPick({ ...pick, [i]: v }), setChecked(false), audio.sfx('select'))}
                >
                  {label}
                </button>
              ))}
            </div>
            {(checked || solved) && <div className={`cx-feedback ${ok || solved ? 'right' : 'wrong'}`} style={{ marginLeft: 0 }}>{cl.note}</div>}
          </div>
        );
      })}
      {!solved && (
        <button className="cx-btn primary" style={{ marginTop: 10 }} disabled={Object.keys(pick).length < c.claims.length} onClick={check}>
          Check verdicts
        </button>
      )}
    </div>
  );
}

/* ------------------------------ Historian's Gate ---------------------------- */

export function DebateOverlay({ game, age, station, done }: { game: Game; age: Age; station: DebateStation; done: Done }) {
  type Step = 'brief' | 'scholars' | 'duel' | number | 'essay' | 'synth';
  const hasDuel = !!station.duel?.length;
  const [step, setStep] = useState<Step>('brief');
  const scholars = [...station.scholars].sort((a, b) => a.year - b.year);
  const order: Step[] = ['brief', 'scholars', ...(hasDuel ? (['duel'] as Step[]) : []), ...station.questions.map((_, i) => i), 'essay', 'synth'];
  const idx = order.indexOf(step);
  const afterScholars: Step = hasDuel ? 'duel' : 0;
  const [firstTries, setFirstTries] = useState<boolean[]>([]);
  const record = (ok: boolean) => setFirstTries((f) => [...f, ok]);
  const possible = (station.duel?.length || 0) + station.questions.length;
  const score = possible ? firstTries.filter(Boolean).length / possible : 1;
  const finishGate = () => {
    const prev = game.save.gateScores[station.id];
    if (prev === undefined || score > prev) {
      game.save.gateScores[station.id] = score;
      game.persist();
    }
    done(true);
  };
  // preventDefault: the focused button would otherwise also fire, skipping a step
  useKeys(
    {
      Enter: (e) => {
        if (step !== 'brief' && step !== 'scholars') return;
        e.preventDefault();
        setStep(step === 'brief' ? 'scholars' : afterScholars);
      },
    },
    [step],
  );
  return (
    <Panel
      wide={step === 'duel'}
      accent={accentOf(age)}
      kicker={`The Historian's Gate · Age ${roman(age.num)}`}
      title={step === 'duel' ? `${station.title} · The duel` : step === 'essay' ? `${station.title} · Your position` : station.title}
      onClose={() => done(false)}
      closeLabel="Step back"
      foot={
        step === 'brief' ? (
          <button className="cx-btn primary" onClick={() => setStep('scholars')} autoFocus>
            Meet the historians →
          </button>
        ) : step === 'scholars' ? (
          <button className="cx-btn primary" onClick={() => setStep(afterScholars)} autoFocus>
            {hasDuel ? 'Enter the duel →' : 'Face the questions →'}
          </button>
        ) : step === 'synth' ? (
          <button className="cx-btn primary" onClick={finishGate} autoFocus>
            Pass through the Gate
          </button>
        ) : undefined
      }
    >
      <Steps n={order.length} i={idx} />
      {step === 'brief' && (
        <>
          <p className="cx-prompt" style={{ fontSize: 23 }}>{station.question}</p>
          {station.briefing.map((p, i) => (
            <p key={i} className="cx-prose">
              {p}
            </p>
          ))}
        </>
      )}
      {step === 'scholars' && (
        <>
          <p className="cx-muted">
            The debate, in the order the arguments were made. Each is a real work you can read — knowing who argued what, when and why is the substance of a doctoral
            examination.
          </p>
          {scholars.map((s) => (
            <div className="cx-scholar" key={s.name + s.year}>
              <div className="yr">{s.year}</div>
              <div>
                <div className="nm">{s.name}</div>
                <div className="wk">{s.work}</div>
                <div className="cx-prose" style={{ fontSize: 17 }}>
                  {s.position}
                </div>
              </div>
            </div>
          ))}
        </>
      )}
      {step === 'duel' && <DuelView game={game} age={age} station={station} onRound={record} onWon={() => setStep(station.questions.length ? 0 : 'essay')} />}
      {typeof step === 'number' && (
        <QuestionCard
          key={station.questions[step].id}
          q={station.questions[step]}
          game={game}
          onExamAnswer={record}
          onSolved={() => (step + 1 < station.questions.length ? setStep(step + 1) : (audio.sfx('discover'), setStep('essay')))}
        />
      )}
      {step === 'essay' && <EssayStep game={game} station={station} onDone={() => setStep('synth')} />}
      {step === 'synth' && (
        <>
          <div className={`cx-feedback ${score >= GATE_PASS ? 'right' : 'wrong'}`} style={{ marginLeft: 0, marginBottom: 12 }}>
            <b>Committee grade: {gradeOf(score)}</b> ({Math.round(score * 100)}% first time across the duel and questions).{' '}
            {score >= GATE_PASS
              ? 'The Viva requires a C or better at every Gate.'
              : 'The Viva requires a C or better here. You may pass on now and return to this Gate to raise your grade.'}
          </div>
          <div className="cx-kicker" style={{ marginBottom: 6 }}>
            Where the field stands
          </div>
          {station.synthesis.map((p, i) => (
            <p key={i} className="cx-prose">
              {p}
            </p>
          ))}
          <AskPanel compact context={`At the Historian's Gate of Age ${age.num} (${age.title}): the debate "${station.title}" — ${station.question}`} starters={['What would a critic of this synthesis say?', 'Which primary sources matter most here?', 'What is the newest research on this?']} />
        </>
      )}
    </Panel>
  );
}

/**
 * A seminar: a second debate in the Age, centred outside Europe. Brief,
 * meet the historians, answer the questions, read where the field stands.
 * Not graded and never sealed: the Gate is the Age's examined debate.
 */
export function SeminarOverlay({ game, age, station, done }: { game: Game; age: Age; station: SeminarStation; done: Done }) {
  type Step = 'brief' | 'scholars' | number | 'synth';
  const [step, setStep] = useState<Step>('brief');
  const scholars = [...station.scholars].sort((a, b) => a.year - b.year);
  const order: Step[] = ['brief', 'scholars', ...station.questions.map((_, i) => i), 'synth'];
  useKeys(
    {
      Enter: (e) => {
        if (step !== 'brief' && step !== 'scholars') return;
        e.preventDefault();
        setStep(step === 'brief' ? 'scholars' : 0);
      },
    },
    [step],
  );
  return (
    <Panel
      accent={accentOf(age)}
      kicker={`Seminar · ${station.region} · Age ${roman(age.num)}`}
      title={station.title}
      onClose={() => done(false)}
      closeLabel="Leave"
      foot={
        step === 'brief' ? (
          <button className="cx-btn primary" onClick={() => setStep('scholars')} autoFocus>
            Meet the historians →
          </button>
        ) : step === 'scholars' ? (
          <button className="cx-btn primary" onClick={() => setStep(0)} autoFocus>
            Take part →
          </button>
        ) : step === 'synth' ? (
          <button className="cx-btn primary" onClick={() => done(true)} autoFocus>
            Close the seminar
          </button>
        ) : undefined
      }
    >
      <Steps n={order.length} i={order.indexOf(step)} />
      {step === 'brief' && (
        <>
          <p className="cx-prompt" style={{ fontSize: 23 }}>{station.question}</p>
          {station.briefing.map((p, i) => (
            <p key={i} className="cx-prose">
              {p}
            </p>
          ))}
        </>
      )}
      {step === 'scholars' && (
        <>
          <p className="cx-muted">Who argued what, and when. Each is a real work you can read.</p>
          {scholars.map((s) => (
            <div className="cx-scholar" key={s.name + s.year}>
              <div className="yr">{s.year}</div>
              <div>
                <div className="nm">{s.name}</div>
                <div className="wk">{s.work}</div>
                <div className="cx-prose" style={{ fontSize: 17 }}>
                  {s.position}
                </div>
              </div>
            </div>
          ))}
        </>
      )}
      {typeof step === 'number' && (
        <QuestionCard
          key={station.questions[step].id}
          q={station.questions[step]}
          game={game}
          onSolved={() => (step + 1 < station.questions.length ? setStep(step + 1) : (audio.sfx('discover'), setStep('synth')))}
        />
      )}
      {step === 'synth' && (
        <>
          <div className="cx-kicker" style={{ marginBottom: 6 }}>
            Where the field stands
          </div>
          {station.synthesis.map((p, i) => (
            <p key={i} className="cx-prose">
              {p}
            </p>
          ))}
          <AskPanel
            compact
            context={`In a seminar in Age ${age.num} (${age.title}) on "${station.title}" (${station.region}): ${station.question}`}
            starters={['Which side has the stronger evidence now?', 'What would a critic of this synthesis say?', 'What should I read first?']}
          />
        </>
      )}
    </Panel>
  );
}
