import { useMemo, useState } from 'react';
import { AGES } from '../content';
import { SKILLS, SkillId, Age } from '../content/types';
import { Game, ALL_CARDS, roman, CardRef } from '../Game';
import { SCENES } from '../world/scenes';
import { audio } from '../engine/audio';
import { buildQueue, review, intervalFor, Grade, DAY } from '../state/srs';
import { rankOf, resetSave, exportSave, importSave, backupSave } from '../state/save';
import { Panel } from './Shell';
import { isStandalone } from './env';
import { AskPanel } from './Ask';
import { missedQuestions } from './questions';
import { getOverlay } from './registry';
import { useKeys } from './hooks';
import { offerFile, outcomeMessage } from './download';

type Done = (completed: boolean) => void;

function fmtDays(d: number) {
  if (d < 1 / 24) return '<1h';
  if (d < 1) return `${Math.round(d * 24)}h`;
  if (d < 30) return `${Math.round(d)}d`;
  if (d < 365) return `${Math.round(d / 30)}mo`;
  return `${(d / 365).toFixed(1)}y`;
}

/* ---------------------------------- Review ---------------------------------- */

export function ReviewOverlay({ game, mode, age, done }: { game: Game; mode: 'gate' | 'archive'; age?: Age; done: Done }) {
  const now = useMemo(() => Date.now(), []);
  const [ahead, setAhead] = useState(false);
  const queue0 = useMemo<CardRef[]>(() => {
    if (mode === 'gate' && age) return buildQueue(ALL_CARDS, game.save.srs, now, 5, { includeNew: true, maxAge: age.num - 1 });
    const due = buildQueue(ALL_CARDS, game.save.srs, now, 20, { includeNew: false });
    return due.filter((c) => game.save.srs[c.id] && (ahead || game.save.srs[c.id].due <= now));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, age, ahead]);
  const [queue, setQueue] = useState<CardRef[]>(queue0);
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [typed, setTyped] = useState('');
  const [graded, setGraded] = useState<Grade[]>([]);
  if (queue !== queue0 && i === 0 && graded.length === 0) setQueue(queue0);
  const card = queue[i];
  const finished = i >= queue.length;

  const grade = (g: Grade) => {
    if (!card || !shown) return;
    game.gradeCard(card.id, g);
    audio.sfx(g === 1 ? 'cancel' : 'confirm');
    setGraded([...graded, g]);
    if (g === 1) setQueue([...queue, card]); // see it again this session
    setI(i + 1);
    setShown(false);
    setTyped('');
  };
  useKeys(
    {
      Enter: (e) => {
        if (finished) return;
        if (!shown) {
          e.preventDefault();
          setShown(true);
          audio.sfx('page');
        }
      },
      '1': () => grade(1),
      '2': () => grade(2),
      '3': () => grade(3),
      '4': () => grade(4),
    },
    [card, shown, i, queue, graded, finished],
  );

  const preview = (g: Grade) => {
    if (!card) return '';
    const st = review(game.save.srs[card.id], g, Date.now());
    return fmtDays(intervalFor(st.s));
  };

  const accent = age ? SCENES[age.scene].ui : '#a8c8ff';
  const title = mode === 'gate' ? 'The Memory Gate' : 'The Archive · Review';
  const kicker = mode === 'gate' ? `Before Age ${roman(age!.num)}` : 'Spaced retrieval';

  if (queue.length === 0) {
    return (
      <Panel accent={accent} kicker={kicker} title={title} onClose={() => done(true)} foot={<button className="cx-btn primary" onClick={() => done(true)} autoFocus>Continue</button>}>
        {mode === 'gate' ? (
          <p>Nothing to recall yet. Enter freely.</p>
        ) : (
          <>
            <p>No cards are due. Your memory is ahead of schedule.</p>
            <p className="cx-muted">Cards join the Archive when you complete an Age, and return just as you are about to forget them.</p>
            {Object.keys(game.save.srs).length > 0 && (
              <button className="cx-btn" onClick={() => setAhead(true)}>
                Practise ahead anyway
              </button>
            )}
          </>
        )}
      </Panel>
    );
  }

  return (
    <Panel
      accent={accent}
      kicker={kicker}
      title={title}
      onClose={() => done(mode === 'gate' ? false : true)}
      closeLabel={mode === 'gate' ? 'Skip' : 'Close'}
      foot={
        finished ? (
          <button className="cx-btn primary" onClick={() => done(true)} autoFocus>
            {mode === 'gate' ? 'Enter the Age' : 'Done'}
          </button>
        ) : !shown ? (
          <button className="cx-btn primary" onClick={() => (setShown(true), audio.sfx('page'))}>
            Reveal answer <span className="cx-muted">↵</span>
          </button>
        ) : (
          <>
            <span className="cx-muted" style={{ marginRight: 'auto', fontSize: 15 }}>
              How well did you recall it?
            </span>
            {([1, 2, 3, 4] as Grade[]).map((g) => (
              <button key={g} className={`cx-btn ${g === 3 ? 'primary' : ''}`} onClick={() => grade(g)}>
                <span className="cx-key">{g}</span>
                {['Forgot', 'Hard', 'Good', 'Easy'][g - 1]} <span className="cx-muted">· {preview(g)}</span>
              </button>
            ))}
          </>
        )
      }
    >
      {mode === 'gate' && i === 0 && !shown && (
        <p className="cx-muted" style={{ fontSize: 16 }}>
          Before a new Age, recall the old ones. Trying to retrieve a memory strengthens it far more than rereading (the “testing effect”).
        </p>
      )}
      {!finished ? (
        <>
          <div className="cx-muted" style={{ textAlign: 'center', fontSize: 15 }}>
            Card {Math.min(i + 1, queue.length)} of {queue.length} · Age {roman(card.age)} · {card.ageTitle}
          </div>
          <div className="cx-card">
            <div className="q">{card.q}</div>
            {!shown && (
              <input
                className="cx-input"
                placeholder="Type your answer first (optional), then press Enter"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                autoFocus
              />
            )}
            {shown && (
              <div className="a">
                {card.a}
                {typed && (
                  <div className="cx-muted" style={{ fontSize: 16, marginTop: 8 }}>
                    You wrote: “{typed}”
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <div className="cx-title cx-gold">Recall complete</div>
          <p>
            {graded.filter((g) => g >= 3).length} of {graded.length} recalled well. Each card will return when you are about to forget it — the interval grows every time you
            remember.
          </p>
        </div>
      )}
    </Panel>
  );
}

/* ----------------------------------- Codex ---------------------------------- */

export function CodexOverlay({ game, done, initialTab }: { game: Game; done: Done; initialTab?: 'codex' | 'readings' | 'curios' }) {
  const [tab, setTab] = useState<'codex' | 'readings' | 'curios'>(initialTab || 'codex');
  const firstUnlocked = AGES.flatMap((a) => a.codex).find((c) => game.save.codex[c.id]);
  const [sel, setSel] = useState<string | null>(firstUnlocked?.id ?? null);
  const entry = AGES.flatMap((a) => a.codex.map((c) => ({ ...c, age: a }))).find((c) => c.id === sel);
  const unlockedCount = Object.values(game.save.codex).filter(Boolean).length;
  const totalCount = AGES.reduce((n, a) => n + a.codex.length, 0);
  return (
    <Panel
      wide
      accent="#a8c8ff"
      kicker={`${unlockedCount} of ${totalCount} entries unlocked`}
      title={
        <span style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <button className={`cx-btn small ${tab === 'codex' ? 'primary' : ''}`} onClick={() => setTab('codex')}>
            Codex
          </button>
          <button className={`cx-btn small ${tab === 'readings' ? 'primary' : ''}`} onClick={() => setTab('readings')}>
            Reading list
          </button>
          <button className={`cx-btn small ${tab === 'curios' ? 'primary' : ''}`} onClick={() => setTab('curios')}>
            Curiosities
          </button>
        </span>
      }
      onClose={() => done(true)}
    >
      {tab === 'codex' ? (
        <div className="cx-grid2">
          <div className="cx-nav">
            {AGES.map((a) => (
              <div key={a.id}>
                <div className="cx-kicker" style={{ color: SCENES[a.scene].ui, marginTop: 8 }}>
                  {roman(a.num)} · {a.title}
                </div>
                {a.codex.map((c) => {
                  const open = !!game.save.codex[c.id];
                  return (
                    <button key={c.id} className={`cx-btn small ${sel === c.id ? 'primary' : ''}`} disabled={!open} onClick={() => (setSel(c.id), audio.sfx('page'))} style={{ width: '100%', margin: '3px 0' }}>
                      {open ? c.title : '— sealed —'}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="cx-prose">
            {entry ? (
              <>
                <div className="cx-kicker" style={{ color: SCENES[entry.age.scene].ui }}>
                  Age {roman(entry.age.num)} · {entry.age.span}
                </div>
                <h3 className="cx-title" style={{ marginBottom: 10 }}>
                  {entry.title}
                </h3>
                {entry.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </>
            ) : (
              <p className="cx-muted">Entries unlock as you speak with echoes, interrogate sources and pass the Historian's Gates.</p>
            )}
          </div>
        </div>
      ) : tab === 'readings' ? (
        <Readings />
      ) : (
        <Curios game={game} />
      )}
    </Panel>
  );
}

function Curios({ game }: { game: Game }) {
  const all = AGES.flatMap((a) => (a.curiosities || []).map((q) => ({ ...q, age: a })));
  const found = all.filter((q) => game.save.curios[q.id]).length;
  return (
    <div className="cx-prose">
      <p className="cx-muted">
        {found} of {all.length} found. Each Age hides three curiosities between its stations: watch the ground for a glint.
      </p>
      {AGES.map((a) =>
        (a.curiosities || []).length ? (
          <div key={a.id} style={{ marginBottom: 12 }}>
            <div className="cx-kicker" style={{ color: SCENES[a.scene].ui }}>
              Age {roman(a.num)} · {a.title}
            </div>
            {(a.curiosities || []).map((q) =>
              game.save.curios[q.id] ? (
                <p key={q.id} style={{ margin: '6px 0 6px 10px' }}>
                  <b className="cx-gold">{q.title}.</b> {q.text}
                </p>
              ) : (
                <p key={q.id} className="cx-muted" style={{ margin: '6px 0 6px 10px' }}>
                  — still hidden —
                </p>
              ),
            )}
          </div>
        ) : null,
      )}
    </div>
  );
}

function Readings() {
  const lv = { start: 'Start here', core: 'Core', deep: 'Specialist' } as const;
  const [seminar, setSeminar] = useState<string | null>(null);
  return (
    <div className="cx-prose">
      <p className="cx-muted">
        A game can give you a map; only reading gives you the territory. A doctoral comprehensive examination typically covers 60–100 works in a major field and 30–50 in each
        minor field. These lists are a start — begin with <i>Start here</i>, then <i>Core</i>, then <i>Specialist</i>.
      </p>
      {AGES.map((a) => (
        <div key={a.id} style={{ marginBottom: 14 }}>
          <div className="cx-kicker" style={{ color: SCENES[a.scene].ui }}>
            Age {roman(a.num)} · {a.title}
          </div>
          {a.readings.map((r) => (
            <div key={r.title} style={{ margin: '6px 0 6px 10px' }}>
              <span className="cx-tag">{lv[r.level]}</span>
              <b>{r.author}</b>, <i>{r.title}</i> ({r.year}) <span className="cx-muted">— {r.note}</span>{' '}
              <button className="cx-btn small" onClick={() => setSeminar(seminar === r.title ? null : r.title)}>
                {seminar === r.title ? 'Close seminar' : 'Seminar'}
              </button>
              {seminar === r.title && (
                <AskPanel
                  context={`A reading seminar on ${r.author}, "${r.title}" (${r.year}), from the Age "${a.title}". Act as a demanding but kind seminar leader preparing the learner for a doctoral comprehensive exam: ask them to state the work's central argument, then probe its evidence and method, its critics, and how it changed its field. Keep each turn short and end with one question. If you are unsure of the book's content, say so rather than inventing it.`}
                  starters={['I have read it: test me', 'Summarise its argument and its critics', 'Where does it sit in the historiography?']}
                />
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------- Toolkit --------------------------------- */

const HEURISTICS = [
  ['Sourcing', 'Before reading, ask who made it, when, where, for whom and why. Predict what it can and cannot tell you.'],
  ['Contextualising', 'Place the source in its own world: what else was happening, what words meant then, what was thinkable.'],
  ['Close reading', 'Attend to word choice, genre, translation, silences and anachronisms.'],
  ['Corroborating', 'Compare accounts. Where do they agree, disagree, and why might each say what it says?'],
  ['Arguing', 'State a specific, contestable thesis; marshal the strongest evidence; meet the best objection.'],
] as const;

export function ToolkitOverlay({ game, done }: { game: Game; done: Done }) {
  const stats = game.skillStats();
  const agesDone = AGES.filter((a) => game.save.ageDone[a.id]).length;
  const learned = Object.keys(game.save.srs).length;
  return (
    <Panel accent="#ffe08a" kicker={rankOf(game.save)} title="The Historian's Toolkit" onClose={() => done(true)}>
      <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginBottom: 10 }}>
        <span>
          <b className="cx-gold">{agesDone}</b>/{AGES.length} Ages
        </span>
        <span>
          <b className="cx-gold">{learned}</b> cards in memory
        </span>
        <span>
          <b className="cx-gold">{game.save.days.length}</b> days of study
        </span>
        <span>
          <b className="cx-gold">{game.save.insight}</b> insight
        </span>
      </div>
      <div className="cx-kicker">Skills — first-attempt accuracy</div>
      {(Object.keys(SKILLS) as SkillId[]).map((k) => {
        const s = stats[k];
        const pct = s.total ? Math.round((s.right / s.total) * 100) : 0;
        const learnedAt = AGES.find((a) => a.skill === k);
        return (
          <div key={k} style={{ margin: '8px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>
                <b>{SKILLS[k].name}</b> <span className="cx-muted" style={{ fontSize: 15 }}>{learnedAt ? `· Age ${roman(learnedAt.num)}` : ''}</span>
              </span>
              <span className="cx-muted">{s.total ? `${pct}% of ${s.total}` : 'not yet practised'}</span>
            </div>
            <div className="cx-bar">
              <div style={{ width: `${pct}%` }} />
            </div>
            <div className="cx-muted" style={{ fontSize: 15 }}>
              {SKILLS[k].blurb}
            </div>
            {learnedAt && game.save.introSeen[learnedAt.id] && (
              <details className="cx-toolkit-lesson">
                <summary>Lesson · {learnedAt.lesson.title}</summary>
                <ol className="cx-lesson-list">
                  {learnedAt.lesson.lines.map((l, n) => (
                    <li key={n}>{l.text}</li>
                  ))}
                </ol>
              </details>
            )}
          </div>
        );
      })}
      <div className="cx-sep" />
      <div className="cx-kicker">Reading like a historian</div>
      {HEURISTICS.map(([h, d]) => (
        <p key={h} style={{ margin: '6px 0' }}>
          <b className="cx-gold">{h}.</b> {d}
        </p>
      ))}
    </Panel>
  );
}

/* --------------------------------- Settings --------------------------------- */

export function SettingsOverlay({ game, done }: { game: Game; done: Done }) {
  const [s, setS] = useState({ ...game.save.settings });
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState('');
  const [saveText, setSaveText] = useState<string | null>(null);
  const upd = (patch: Partial<typeof s>) => {
    const n = { ...s, ...patch };
    setS(n);
    game.save.settings = n;
    audio.setVolumes(n.music, n.sfx, n.ambience);
    game.persist();
  };
  const row = (label: string, el: React.ReactNode) => (
    <label style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '10px 0' }}>
      <span style={{ width: 170 }}>{label}</span>
      {el}
    </label>
  );
  return (
    <Panel accent="#c8d0e0" kicker="Settings" title="The Archive's Lamps" onClose={() => done(true)}>
      {row('Music', <input type="range" min={0} max={1} step={0.05} value={s.music} onChange={(e) => upd({ music: +e.target.value })} />)}
      {row('Sound effects', <input type="range" min={0} max={1} step={0.05} value={s.sfx} onChange={(e) => upd({ sfx: +e.target.value })} />)}
      {row('Ambience', <input type="range" min={0} max={1} step={0.05} value={s.ambience ?? s.music} onChange={(e) => upd({ ambience: +e.target.value })} aria-label="Ambience volume" />)}
      {row('Text speed', <input type="range" min={15} max={120} step={5} value={s.textSpeed} onChange={(e) => upd({ textSpeed: +e.target.value })} />)}
      {row('Readable serif font', <input type="checkbox" checked={s.readableFont} onChange={(e) => upd({ readableFont: e.target.checked })} />)}
      {row('CRT scanlines', <input type="checkbox" checked={s.scanlines} onChange={(e) => upd({ scanlines: e.target.checked })} />)}
      {row('Reduce motion', <input type="checkbox" checked={s.reduceMotion} onChange={(e) => upd({ reduceMotion: e.target.checked })} />)}
      {row(
        `Text size ${Math.round((s.textScale ?? 1) * 100)}%`,
        <input type="range" min={0.85} max={1.6} step={0.05} value={s.textScale ?? 1} onChange={(e) => upd({ textScale: +e.target.value })} aria-label="Text size" />,
      )}
      {row(
        'Academic detail',
        <select
          value={s.density ?? 'calm'}
          onChange={(e) => upd({ density: e.target.value as 'calm' | 'detailed' })}
          aria-label="Academic detail while exploring"
          style={{ font: 'inherit', fontSize: 15, color: '#f4f0ff', background: '#1c1940', border: '2px solid #a8a0d0', padding: '4px 8px', colorScheme: 'dark', flex: '0 1 auto', minWidth: 0, maxWidth: 360 }}
        >
          <option value="calm" title="Calm: academic detail stays out of the way while you explore, until you ask for it" style={{ color: '#f4f0ff', background: '#1c1940' }}>
            On request
          </option>
          <option value="detailed" title="Detailed: academic detail is shown while you explore" style={{ color: '#f4f0ff', background: '#1c1940' }}>
            Everywhere
          </option>
        </select>,
      )}
      <div className="cx-sep" />
      <div className="cx-kicker">Your save</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '6px 0 10px' }}>
        <button
          className="cx-btn"
          onClick={() => {
            const text = exportSave(game.save);
            void offerFile(`chronicle-save-${new Date().toISOString().slice(0, 10)}.json`, text, 'application/json').then((o) => {
              setMsg(outcomeMessage(o, 'Save exported. Keep the file somewhere safe.'));
              if (o === 'unavailable' || o === 'failed') setSaveText(text);
            });
          }}
        >
          Export save
        </button>
        <label className="cx-btn" style={{ cursor: 'pointer' }}>
          Import save…
          <input
            type="file"
            accept="application/json,.json"
            style={{ display: 'none' }}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                const d = importSave(await f.text());
                Object.assign(game.save, d);
                game.persist();
                setMsg('Save imported. It takes full effect when you return to the globe.');
              } catch (err) {
                setMsg(err instanceof Error ? err.message : 'That file could not be read.');
              }
            }}
          />
        </label>
        <button
          className="cx-btn"
          onClick={() => {
            const b = backupSave();
            if (!b) return setMsg('No earlier backup exists yet. One is kept automatically each day you play.');
            Object.assign(game.save, b);
            game.persist();
            setMsg('Restored the automatic backup from an earlier day.');
          }}
        >
          Restore yesterday's backup
        </button>
      </div>
      {msg && <div className="cx-feedback neutral" style={{ marginLeft: 0 }}>{msg}</div>}
      {saveText && (
        <textarea
          readOnly
          value={saveText}
          aria-label="Your save as text. Select it all and copy it somewhere safe."
          onFocus={(e) => e.currentTarget.select()}
          style={{ width: '100%', minHeight: 90, marginTop: 8, fontFamily: 'monospace', fontSize: 11 }}
        />
      )}
      <div className="cx-sep" />
      {!confirm ? (
        <button className="cx-btn" onClick={() => setConfirm(true)}>
          Erase all progress…
        </button>
      ) : (
        <div>
          <p>This erases every Age, card and codex entry. It cannot be undone.</p>
          <button
            className="cx-btn"
            onClick={() => {
              resetSave();
              location.reload();
            }}
          >
            Yes, erase everything
          </button>{' '}
          <button className="cx-btn primary" onClick={() => setConfirm(false)}>
            Keep my progress
          </button>
        </div>
      )}
    </Panel>
  );
}

/* ----------------------------------- Menu ----------------------------------- */

export function MenuOverlay({ game, done, open }: { game: Game; done: Done; open: (k: 'codex' | 'readings' | 'toolkit' | 'settings' | 'about' | 'review' | 'casebook' | 'ask' | 'comps' | 'mistakes' | 'archive') => void }) {
  const inWorld = game.mode === 'world';
  const due = game.dueCount();
  const missed = missedQuestions(game).length;
  const items: [string, () => void][] = [
    ['Resume', () => done(true)],
    [`The Archive${due + missed ? ` (${due + missed} waiting)` : ''}`, () => open('archive')],
    ['Ask Minerva', () => open('ask')],
    ['Settings', () => open('settings')],
    ['About & evidence base', () => open('about')],
  ];
  // v4 modules, when present
  const mod = (id: string, label: string, props?: Record<string, unknown>) => {
    if (getOverlay(id)) items.splice(items.length - 2, 0, [label, () => game.openOverlay({ kind: 'module', id, props })]);
  };
  const quest = game.director.place?.kind === 'investigation' ? game.director.place.quest : game.director.currentQuest();
  if (game.mode === 'town' && game.director.place?.kind === 'investigation') {
    mod('inv-journal', 'Case journal', { quest });
    mod('inv-board', 'Evidence board', { quest });
    mod('inv-deduce', 'Deductions', { quest });
  }
  mod('atlas', 'The Atlas');
  mod('knowledge', 'Connections');
  mod('library', 'The Library');
  mod('notebook', 'Notebook');
  mod('progress', "The Reader's Ledger");
  mod('chapters', 'Chapters');
  if (inWorld) items.push(['Return to the globe', () => (done(true), game.leaveToMap())]);
  if (game.mode !== 'town' && game.director.available) items.push(['Return to the Archive hall', () => (done(true), game.director.enterArchive())]);
  if (game.mode === 'town' && game.director.place?.kind === 'investigation') items.push(['Return to the Archive hall', () => (done(true), game.director.enterArchive('portal'))]);
  if (!isStandalone()) items.push(['Leave to TELOS', () => (location.href = '/')]);
  return (
    <Panel accent="#ffe08a" kicker={rankOf(game.save)} title="Paused" onClose={() => done(true)}>
      {/* Two columns, so every item fits without scrolling, even with a case open. */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8, maxWidth: 640 }}>
        {items.map(([l, f], i) => (
          <button
            key={l}
            className={`cx-btn ${i === 0 ? 'primary' : ''}`}
            onClick={() => (audio.sfx('select'), f())}
            autoFocus={i === 0}
            style={{ gridColumn: i === 0 ? '1 / -1' : undefined, whiteSpace: 'normal', overflowWrap: 'anywhere', lineHeight: 1.2, minHeight: 40 }}
          >
            {l}
          </button>
        ))}
      </div>
    </Panel>
  );
}

/* ----------------------------------- About ---------------------------------- */

export function AboutOverlay({ done }: { done: Done }) {
  return (
    <Panel accent="#a8c8ff" kicker="About CHRONICLE" title="Design and limits" onClose={() => done(true)}>
      <div className="cx-prose">
        <p>
          You are a new reader at the Archive, which rebuilds past places from evidence. You inherit the Unfinished Atlas of the late Dr Yusra Halvorsen, while the Archive’s
          Council wants it finished as one settled Canon. Twelve investigations, one for each Age, from marks in an Ice Age cave to the files of a departing empire, ask
          you to rebuild a place and argue about what happened there. The classic twelve Ages remain playable as the Classic Archive. At the end, a Viva asks you to defend your Atlas.
        </p>
        <div className="cx-kicker">How it teaches</div>
        <ul>
          <li>
            <b>Investigation.</b> You question people and sources, link evidence and fill in deductions. A reconstruction stays a sepia sketch until the evidence supports it.
            Sources ask to be sourced before they are read, the habit that separates historians from novices (Wineburg, 1991; Reisman, 2012).
          </li>
          <li>
            <b>Calibration.</b> You state how certain a conclusion is, from established to unsupported, and are scored on whether that certainty matches the evidence.
          </li>
          <li>
            <b>Seminars.</b> In each case you argue with real historians’ positions, then revise your view or defend it.
          </li>
          <li>
            <b>Transfer.</b> Each case ends with a document you have not seen, to test whether the skill travels beyond the case that taught it.
          </li>
          <li>
            <b>Memory.</b> Recollection cards bring back what you learned, and feedback explains every answer (Roediger &amp; Karpicke, 2006; Butler &amp; Roediger, 2008).
          </li>
        </ul>
        <div className="cx-kicker">What is fiction</div>
        <p>
          The Archive, the Atlas and its whole cast (Minerva, Vance, the Council and the rest) are invented, and so are the composite characters you meet in the cases.
          Composite teaching documents are written for the game, modelled on real records, and labelled as such; so is in-game fiction such as Vance’s Canon drafts. Real
          sources are quoted from named translations or marked as paraphrase, and historical claims are traced to published scholarship in a claim register that marks
          consensus, dispute, uncertainty and fiction.
        </p>
        <div className="cx-kicker">Evidence base</div>
        <p>
          The design and the research behind it are set out in <i>docs/CHRONICLE.md</i>, and the state of every system in <i>docs/CHRONICLE-V4.md</i>.
        </p>
        <div className="cx-kicker">Honest limits</div>
        <ul>
          <li>No one outside development has playtested this version, and no historian has reviewed it. The content was checked against published scholarship by AI agents.</li>
          <li>No learning study has been run, so no learning gain is claimed.</li>
          <li>The diploma the Viva awards records habits practised in play. It is not an accredited qualification, no institution recognises it, and it confers no degree.</li>
        </ul>
      </div>
    </Panel>
  );
}

export { DAY };

type ArchiveKey = 'review' | 'mistakes' | 'comps' | 'casebook' | 'codex' | 'readings' | 'toolkit';

/** One hub for everything the Archive keeps: memory, evidence, knowledge and progress. */
export function ArchiveHub({ game, done, open }: { game: Game; done: Done; open: (k: ArchiveKey) => void }) {
  const due = game.dueCount();
  const missed = missedQuestions(game).length;
  const cards = AGES.reduce((n, a) => n + a.stations.reduce((m, s) => m + (s.evidence || []).filter((e) => game.save.cards[e.id] || game.save.stationsDone[s.id]).length, 0), 0);
  const codex = Object.values(game.save.codex).filter(Boolean).length;
  const tiles: { k: ArchiveKey; title: string; note: string; badge?: string }[] = [
    { k: 'review', title: 'Review', note: 'Spaced recall: cards return just before you would forget them.', badge: due ? `${due} due` : undefined },
    { k: 'mistakes', title: 'Revisit', note: 'Questions you missed the first time, back for a second try.', badge: missed ? `${missed}` : undefined },
    { k: 'comps', title: 'Exam drill', note: 'Who argued what? Match positions to historians across Ages.' },
    { k: 'casebook', title: 'Casebook', note: 'The evidence you have gathered, with its limits.', badge: cards ? `${cards}` : undefined },
    { k: 'codex', title: 'Codex', note: 'Entries, curiosities and the reading list with seminars.', badge: codex ? `${codex}` : undefined },
    { k: 'toolkit', title: 'Toolkit', note: 'Your skills, rank, and the habits of a historian.' },
  ];
  return (
    <Panel accent="#ffe08a" kicker={rankOf(game.save)} title="The Archive" onClose={() => done(true)}>
      <div className="cx-hub">
        {tiles.map((t, i) => (
          <button key={t.k} className="cx-btn cx-hub-tile" onClick={() => (audio.sfx('select'), open(t.k))} autoFocus={i === 0}>
            <span className="cx-hub-title">
              {t.title}
              {t.badge && <span className="cx-tag accent">{t.badge}</span>}
            </span>
            <span className="cx-muted cx-hub-note">{t.note}</span>
          </button>
        ))}
      </div>
    </Panel>
  );
}

/** The Age's skill as a short procedure, on one card (replaces six dialogue boxes). */
export function LessonCard({ age, done }: { age: Age; done: Done }) {
  useKeys(
    {
      Enter: (e) => {
        e.preventDefault();
        done(true);
      },
    },
    [],
  );
  return (
    <Panel
      accent="#ffe08a"
      kicker={`Lesson · Age ${roman(age.num)} · ${SKILLS[age.skill].name}`}
      title={age.lesson.title}
      onClose={() => done(true)}
      closeLabel="Begin"
      foot={
        <button className="cx-btn primary" onClick={() => done(true)} autoFocus>
          Begin exploring →
        </button>
      }
    >
      <p className="cx-muted" style={{ marginTop: 0 }}>
        {SKILLS[age.skill].blurb} It stays in your Toolkit (Esc → Archive).
      </p>
      <ol className="cx-lesson-list">
        {age.lesson.lines.map((l, i) => (
          <li key={i} className="cx-prose">
            {l.text}
          </li>
        ))}
      </ol>
    </Panel>
  );
}
