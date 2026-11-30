import { useEffect, useMemo, useRef, useState } from 'react';
import type { ModuleOverlayProps } from '../ui/registry';
import { Panel } from '../ui/Shell';
import { useKeys } from '../ui/hooks';
import { audio } from '../engine/audio';
import type { RecordType } from './catalogue';
import { ageLabel, roman, TYPE_LABEL } from './catalogue';
import { search, type Filters } from './search';
import { SYNONYMS } from './synonyms';
import { LESSONS, type CatalogueLesson } from './guides';
import { fold } from './text';
import { IndexCard, RecordFolio } from './ui';
import { closeOrBack, openModule, useLibrary } from './nav';
import { Shelves } from './Shelves';
import { NotebookPane } from './NotebookOverlay';
import { ReportsPane } from './ReportOverlay';
import { campaignUnlocked } from './state';
import './library.css';

type Tab = 'catalogue' | 'shelves' | 'lessons' | 'notebook' | 'reports';

const FACETS: {
  key: keyof Filters;
  label: string;
  render?: (v: string) => string;
}[] = [
  {
    key: 'types',
    label: 'Kind of record',
    render: (v) => TYPE_LABEL[v as RecordType] || v,
  },
  { key: 'age', label: 'Age', render: (v) => ageLabel(Number(v)) },
  { key: 'region', label: 'Region' },
  { key: 'subject', label: 'Subject' },
  { key: 'docType', label: 'Document type' },
  {
    key: 'fn',
    label: 'Administrative function',
    render: (v) => (v === '—' ? 'Not recorded' : v),
  },
  { key: 'creator', label: 'Creator' },
  {
    key: 'repository',
    label: 'Repository',
    render: (v) => (v === '—' ? 'Not recorded' : v),
  },
  { key: 'collection', label: 'Collection' },
  {
    key: 'alt',
    label: 'Alternative terms',
    render: (v) =>
      SYNONYMS.find((g) => g.key === v)
        ?.terms.slice(0, 3)
        .join(' / ') || v,
  },
];

const PRESETS: { label: string; from: number | null; to: number | null }[] = [
  { label: 'Before 3000 BCE', from: null, to: -3001 },
  { label: '3000 BCE–500 CE', from: -3000, to: 500 },
  { label: '500–1500', from: 500, to: 1500 },
  { label: '1500–1800', from: 1500, to: 1800 },
  { label: 'Since 1800', from: 1800, to: null },
];

export function LibraryOverlay({ game, done, props }: ModuleOverlayProps) {
  const { cat, lib, visible, save } = useLibrary(game);
  const [tab, setTab] = useState<Tab>(((props?.tab as Tab) || 'catalogue') as Tab);
  const [query, setQuery] = useState<string>((props?.query as string) || '');
  const [filters, setFilters] = useState<Filters>({});
  const [synonyms, setSynonyms] = useState(true);
  const [open, setOpen] = useState<string | null>((props?.record as string) || null);
  const [drawers, setDrawers] = useState<Record<string, boolean>>(() => (typeof window !== 'undefined' && window.innerWidth <= 680 ? {} : { types: true, age: true }));
  const [facetFind, setFacetFind] = useState<Record<string, string>>({});
  const [lesson, setLesson] = useState<CatalogueLesson | null>(null);
  const [lessonFb, setLessonFb] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [answer, setAnswer] = useState('');
  const [noteFor, setNoteFor] = useState<string | null>(null);
  const [reportFor, setReportFor] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);

  const res = useMemo(() => search(cat, query, filters, { synonyms, visible }), [cat, query, filters, synonyms, visible]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const r of cat.records) if (visible(r)) c[r.type] = (c[r.type] || 0) + 1;
    return c;
  }, [cat, visible]);
  const rec = open ? cat.byId.get(open) : undefined;

  useKeys(
    {
      '/': (e) => {
        if (tab !== 'catalogue') return;
        e.preventDefault();
        searchRef.current?.focus();
      },
    },
    [tab],
  );

  useEffect(() => {
    deskRef.current?.scrollTo?.({ top: 0 });
  }, [open]);

  // Reopened with new props while already open (e.g. a link from another overlay).
  useEffect(() => {
    if (!props) return;
    if (typeof props.query === 'string') setQuery(props.query);
    if (typeof props.record === 'string') {
      setOpen(props.record);
      setTab('catalogue');
    } else if (typeof props.tab === 'string') setTab(props.tab as Tab);
    else if (typeof props.query === 'string') setTab('catalogue');
  }, [props]);

  const openRecord = (id: string) => {
    const r = cat.byId.get(id);
    if (!r) return;
    setOpen(id);
    setTab('catalogue');
    audio.sfx('page');
    save((s) => {
      s.recent = [id, ...s.recent.filter((x) => x !== id)].slice(0, 20);
    });
    if (lesson) {
      if (lesson.targets.includes(id)) {
        if (lesson.check === 'open') finishLesson(lesson);
        else setLessonFb({ ok: true, text: `Found it. ${lesson.question}` });
      } else if (lesson.lures[id]) setLessonFb({ ok: false, text: lesson.lures[id] });
    }
  };

  const finishLesson = (l: CatalogueLesson, ans?: string) => {
    setLessonFb({ ok: true, text: l.debrief });
    save((s) => {
      s.lessons[l.id] = { done: true, at: Date.now(), answer: ans };
    });
    audio.sfx('correct');
  };

  const checkAnswer = () => {
    if (!lesson) return;
    const a = fold(answer);
    if (!open || !lesson.targets.includes(open)) {
      setLessonFb({
        ok: false,
        text: 'First open the record the task asks for.',
      });
      return;
    }
    if ((lesson.accept || []).some((x) => a.includes(fold(x)))) finishLesson(lesson, answer);
    else setLessonFb({ ok: false, text: `Not quite. ${lesson.hint}` });
  };

  const toggle = (key: keyof Filters, v: string) => {
    setFilters((f) => {
      const cur = ((f[key] as (string | number)[]) || []).map(String);
      const next = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v];
      const typed = key === 'age' ? next.map(Number) : next;
      return { ...f, [key]: typed.length ? typed : undefined };
    });
  };
  const isOn = (key: keyof Filters, v: string) => ((filters[key] as (string | number)[]) || []).map(String).includes(v);
  const activeCount = FACETS.reduce((n, f) => n + (((filters[f.key] as unknown[]) || []).length || 0), 0) + (filters.from != null || filters.to != null ? 1 : 0);

  const alsoFor = res.concepts.filter((c) => c.group && synonyms);
  const lessonsDone = LESSONS.filter((l) => lib.lessons[l.id]?.done).length;

  const tabs: { id: Tab; label: string; n?: number }[] = [
    { id: 'catalogue', label: 'Catalogue', n: res.hits.length },
    { id: 'shelves', label: 'Reference shelves' },
    { id: 'lessons', label: 'Catalogue lessons', n: lessonsDone },
    { id: 'notebook', label: 'Notebook', n: lib.notes.length },
    { id: 'reports', label: 'Reports', n: lib.reports.length },
  ];

  const deskActions = rec ? (
    <>
      <button className="cx-brass" onClick={() => (setNoteFor(rec.id), setTab('notebook'))}>
        Add a note
      </button>
      <button className="cx-brass quiet" onClick={() => (setReportFor(rec.id), setTab('reports'))}>
        Report an inaccuracy
      </button>
    </>
  ) : null;

  return (
    <Panel kicker="The Archive · Reading Room" title="The Library" accent="#f2d58e" wide onClose={() => closeOrBack(game, done, props)} closeLabel="Leave">
      <div className="cx-lib">
        <div className="cx-lib-tabs">
          <div role="tablist" aria-label="Library rooms" style={{ display: 'contents' }}>
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} className="cx-lib-tab" onClick={() => setTab(t.id)}>
                {t.label}
                {t.n != null && <span className="n">{t.n}</span>}
              </button>
            ))}
          </div>
          <button
            className={`cx-lib-tab ${campaignUnlocked(game.save) ? '' : 'locked'}`}
            onClick={() => openModule(game, 'research', {}, { id: 'library', props: { tab } })}
            title={campaignUnlocked(game.save) ? 'Open the Research Campaign' : 'The campaign opens after Age XII; practice is open now'}
          >
            Research
          </button>
        </div>

        {tab === 'catalogue' && (
          <>
            <div className="cx-lslip" role="search">
              <span className="cx-lslip-label" aria-hidden>
                CALL
                <br />
                SLIP
              </span>
              <label className="cx-sr-only" htmlFor="cx-lib-q">
                Search the catalogue
              </label>
              <input
                id="cx-lib-q"
                ref={searchRef}
                type="search"
                value={query}
                placeholder="Search titles, creators, places, subjects… (press / to return here)"
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <button className="cx-toggle" aria-pressed={synonyms} onClick={() => setSynonyms(!synonyms)} title="Also search spellings, romanisations and older names">
                <span className="box" aria-hidden /> Alternative terms
              </button>
              {(activeCount > 0 || query) && (
                <button className="cx-toggle" onClick={() => (setFilters({}), setQuery(''))}>
                  Clear
                </button>
              )}
              {alsoFor.length > 0 && (
                <div className="cx-alsofor" aria-live="polite">
                  {alsoFor.map((c) => (
                    <span key={c.typed}>
                      “{c.typed}” also searches{' '}
                      <b>
                        {c
                          .group!.terms.filter((t) => fold(t) !== fold(c.typed))
                          .slice(0, 4)
                          .join(', ')}
                      </b>
                      . {c.group!.note}{' '}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {lesson && (
              <div className="cx-lesson-slip" role="region" aria-label="Catalogue lesson in progress">
                <div className="k">Catalogue lesson · {lesson.title}</div>
                <div>{lesson.task}</div>
                {lessonFb && (
                  <div className={`fb ${lessonFb.ok ? 'ok' : ''}`} aria-live="polite">
                    {lessonFb.text}
                  </div>
                )}
                {lesson.check === 'answer' && !lib.lessons[lesson.id]?.done && (
                  <div style={{ marginTop: 6 }}>
                    <label className="cx-sr-only" htmlFor="cx-lesson-ans">
                      {lesson.question}
                    </label>
                    {lesson.question} <input id="cx-lesson-ans" value={answer} onChange={(e) => setAnswer(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && checkAnswer()} />
                    <button className="cx-brass" onClick={checkAnswer}>
                      Check
                    </button>
                  </div>
                )}
                <div
                  style={{
                    marginTop: 6,
                    display: 'flex',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  {!lib.lessons[lesson.id]?.done && (
                    <button className="cx-mini" style={{ color: '#2c2118', borderColor: '#8a7457' }} onClick={() => setLessonFb({ ok: false, text: lesson.hint })}>
                      Hint
                    </button>
                  )}
                  <button className="cx-mini" style={{ color: '#2c2118', borderColor: '#8a7457' }} onClick={() => (setLesson(null), setLessonFb(null))}>
                    {lib.lessons[lesson.id]?.done ? 'Done' : 'Leave the lesson'}
                  </button>
                </div>
              </div>
            )}

            <div className={`cx-cat ${rec ? 'reading' : ''}`}>
              <aside className="cx-cat-col cx-facets-col" aria-label="Narrow the search">
                <div className="cx-drawer">
                  <button aria-expanded={!!drawers.date} onClick={() => setDrawers({ ...drawers, date: !drawers.date })}>
                    <span className="plate">Date range</span>
                    {(filters.from != null || filters.to != null) && <span className="sel-n">•</span>}
                    <span className="pull" aria-hidden />
                  </button>
                  {drawers.date && (
                    <div className="cx-drawer-body">
                      <div className="cx-daterow">
                        <label>
                          From
                          <input
                            type="number"
                            value={filters.from ?? ''}
                            placeholder="-3000"
                            onChange={(e) =>
                              setFilters({
                                ...filters,
                                from: e.target.value === '' ? null : Number(e.target.value),
                              })
                            }
                          />
                        </label>
                        <label>
                          To
                          <input
                            type="number"
                            value={filters.to ?? ''}
                            placeholder="1500"
                            onChange={(e) =>
                              setFilters({
                                ...filters,
                                to: e.target.value === '' ? null : Number(e.target.value),
                              })
                            }
                          />
                        </label>
                      </div>
                      <div className="cx-presets" role="group" aria-label="Which date">
                        <button className="cx-mini" aria-pressed={filters.dateBy !== 'made'} onClick={() => setFilters({ ...filters, dateBy: 'covers' })}>
                          Period concerned
                        </button>
                        <button className="cx-mini" aria-pressed={filters.dateBy === 'made'} onClick={() => setFilters({ ...filters, dateBy: 'made' })}>
                          Date made
                        </button>
                      </div>
                      <div className="cx-presets">
                        {PRESETS.map((p) => (
                          <button key={p.label} className="cx-mini" aria-pressed={filters.from === p.from && filters.to === p.to} onClick={() => setFilters({ ...filters, from: p.from, to: p.to })}>
                            {p.label}
                          </button>
                        ))}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--serif)',
                          fontSize: 12,
                          color: '#cdbb98',
                          marginTop: 6,
                        }}
                      >
                        Negative years are BCE.
                      </div>
                    </div>
                  )}
                </div>
                {FACETS.map((f) => {
                  const vals = res.facets[f.key] || [];
                  const sel = ((filters[f.key] as unknown[]) || []).length;
                  const find = facetFind[f.key] || '';
                  const shown = vals.filter((v) => !find || fold((f.render || String)(v.value)).includes(fold(find)));
                  return (
                    <div className="cx-drawer" key={f.key}>
                      <button aria-expanded={!!drawers[f.key]} onClick={() => setDrawers({ ...drawers, [f.key]: !drawers[f.key] })}>
                        <span className="plate">{f.label}</span>
                        {sel > 0 && <span className="sel-n">{sel}</span>}
                        <span className="pull" aria-hidden />
                      </button>
                      {drawers[f.key] && (
                        <div className="cx-drawer-body">
                          {vals.length > 10 && (
                            <input
                              className="cx-facet-filter"
                              aria-label={`Filter ${f.label}`}
                              placeholder="Filter…"
                              value={find}
                              onChange={(e) =>
                                setFacetFind({
                                  ...facetFind,
                                  [f.key]: e.target.value,
                                })
                              }
                            />
                          )}
                          {shown.slice(0, 60).map((v) => (
                            <button key={v.value} className="cx-facet" aria-pressed={isOn(f.key, v.value)} onClick={() => toggle(f.key, v.value)}>
                              <span className="v">{(f.render || String)(v.value)}</span>
                              <span className="c">{v.count}</span>
                            </button>
                          ))}
                          {!shown.length && (
                            <div
                              style={{
                                fontFamily: 'var(--serif)',
                                fontSize: 13,
                                color: '#cdbb98',
                              }}
                            >
                              Nothing here for this search.
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </aside>

              <section className="cx-cat-col cx-results-col" aria-label="Catalogue cards">
                <div className="cx-results-head" aria-live="polite">
                  <b>{res.hits.length}</b> {res.hits.length === 1 ? 'card' : 'cards'}
                  {query ? ` for “${query}”` : ' in the catalogue'}
                  {activeCount > 0 ? ` · ${activeCount} filter${activeCount === 1 ? '' : 's'}` : ''}
                </div>
                {res.hits.slice(0, 120).map((h) => (
                  <IndexCard key={h.rec.id} r={h.rec} current={h.rec.id === open} via={h.viaAlt} onOpen={(r) => openRecord(r.id)} />
                ))}
                {res.hits.length > 120 && <div className="cx-results-head">Showing the first 120. Narrow the search with the drawers.</div>}
                {!res.hits.length && (
                  <div className="cx-results-head" style={{ display: 'block' }}>
                    No cards. {synonyms ? 'Try another spelling, a broader word, or fewer drawers.' : 'Alternative terms are off: switch them on to search other spellings and names.'}
                  </div>
                )}
              </section>

              <section className="cx-cat-col cx-ldesk-col" ref={deskRef} aria-label="Reading desk">
                <div className="cx-ldesk">
                  {rec ? (
                    <>
                      <button className="cx-brass quiet cx-back" onClick={() => setOpen(null)} style={{ marginBottom: 10 }}>
                        ← Back to the cards
                      </button>
                      <RecordFolio cat={cat} r={rec} visible={visible} onOpen={openRecord} actions={deskActions} locked={!visible(rec)} />
                    </>
                  ) : (
                    <div className="cx-ldesk-empty">
                      <div>
                        <div className="owl">Minerva, keeper of the reading room</div>
                        <p style={{ maxWidth: 420 }}>
                          “Everything you have found in the Archive is catalogued here: {counts.source || 0} primary sources, {counts.evidence || 0} evidence cards,{' '}
                          {(counts.work || 0) + (counts.study || 0)} works and extracts of scholarship and {counts.scholar || 0} historians.
                          {counts.composite || counts.fiction
                            ? ` The ${(counts.composite || 0) + (counts.fiction || 0)} composite teaching documents and pieces of in-game fiction are labelled as such: they are not real sources.`
                            : ''}{' '}
                          Ask for a card, and I shall lay it on the desk.”
                        </p>
                        <p style={{ fontSize: 14, color: '#a9c4b0' }}>Tip: search by who made a record, not only by what it is about.</p>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </>
        )}

        {tab === 'shelves' && <Shelves game={game} cat={cat} visible={visible} openRecord={openRecord} />}

        {tab === 'lessons' && (
          <div className="cx-shelves">
            <p
              style={{
                fontFamily: 'var(--serif)',
                color: '#e8dcc0',
                maxWidth: 760,
                margin: '0 0 12px',
              }}
            >
              Short lessons in searching like a historian. Each sends you into the catalogue with a task; the slip stays pinned above the cards while you search.
            </p>
            {LESSONS.map((l, i) => (
              <button
                key={l.id}
                className="cx-lesson-card"
                onClick={() => {
                  setLesson(l);
                  setLessonFb(null);
                  setAnswer('');
                  setOpen(null);
                  setQuery('');
                  setFilters({});
                  setSynonyms(true);
                  setTab('catalogue');
                }}
              >
                <div className="t">
                  {roman(i + 1)}. {l.title}
                </div>
                <div className="p">{l.principle}</div>
                {lib.lessons[l.id]?.done && <span className="cx-stampmark">LEARNT</span>}
              </button>
            ))}
          </div>
        )}

        {tab === 'notebook' && <NotebookPane game={game} attachRecord={noteFor} onAttached={() => setNoteFor(null)} openRecord={openRecord} />}
        {tab === 'reports' && <ReportsPane game={game} refRecord={reportFor} onUsed={() => setReportFor(null)} openRecord={openRecord} />}
      </div>
    </Panel>
  );
}
