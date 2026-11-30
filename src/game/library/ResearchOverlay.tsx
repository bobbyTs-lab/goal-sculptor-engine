import { useMemo, useState } from 'react';
import type { ModuleOverlayProps } from '../ui/registry';
import { Panel } from '../ui/Shell';
import { aiError, useSample } from '../ui/ai';
import { audio } from '../engine/audio';
import { CERTAINTY_ORDER } from '../investigation/controller';
import type { Certainty, Move } from '../investigation/types';
import type { CatRecord } from './catalogue';
import { ageLabel, CLASS_NOTE, TYPE_LABEL } from './catalogue';
import { search } from './search';
import { BIB_CLASS_LABEL, bibClassOf, bibliography, citation, isPrimary, type BibClass } from './bib';
import { download, fileStamp, toHtml, toMarkdown, type Block } from './doc';
import { outcomeMessage } from '../ui/download';
import {
  CERTAINTY_LABEL,
  FIELDS,
  MOVES,
  SOURCE_TYPES,
  STEPS,
  catalogueContext,
  checkQuestion,
  checkThesis,
  criticisms,
  debateLabel,
  dossierDoc,
  explanationsFor,
  fieldById,
  judgeResponse,
  stepReady,
  suggestions,
} from './research';
import { portfolioDoc } from './portfolio';
import { campaignUnlocked, freshResearch, investigationStates, uid, type Column, type ResearchState, type Stance } from './state';
import { closeOrBack, useLibrary } from './nav';
import { fold } from './text';
import './library.css';

const AI_RULES = `You are a research supervisor in CHRONICLE, a history game. Give brief, specific feedback (90–160 words) on a student's work.
Rules:
- Refer ONLY to works and sources listed under CATALOGUE, by their exact titles. Do not name, invent or recommend any other source, author, quotation or page number.
- If the catalogue lacks what the student needs, say so plainly instead of suggesting something outside it.
- Separate what is well supported from what is uncertain. Be encouraging and exact.
- Plain prose, no headings.`;

function Checks({ title, items }: { title: string; items: { ok: boolean; label: string; advice: string }[] }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <h4 style={{ margin: '6px 0 2px', fontSize: 14 }}>{title}</h4>
      {items.map((c, i) => (
        <div key={i} className={`cx-check ${c.ok ? 'ok' : 'no'}`}>
          <span className="mk" aria-hidden>
            {c.ok ? '✓' : '·'}
          </span>
          <span className="lb">
            <span className="cx-sr-only">{c.ok ? 'Met: ' : 'Not yet: '}</span>
            {c.label}
          </span>
          <span className="ad">{c.advice}</span>
        </div>
      ))}
    </div>
  );
}

/** Why a record files where it does, for the bibliography check. */
function bibFeedback(r: CatRecord): string {
  if (r.type === 'source' || r.type === 'study' || r.type === 'composite' || r.type === 'fiction') return CLASS_NOTE[r.type];
  if (r.type === 'evidence') return bibClassOf(r) === 'primary' ? 'A card that restates a record made at the time, or describes an object from it.' : 'A card that summarises later scholarship or data.';
  return 'A later interpretation, summary or reference work.';
}

function Choice<T extends string>({ value, options, onChange, label }: { value?: T; options: { id: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="cx-choice" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} aria-pressed={value === o.id} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function DocPreview({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'h1':
          case 'h2':
            return <h3 key={i}>{b.text}</h3>;
          case 'h3':
            return <h4 key={i}>{b.text}</h4>;
          case 'p':
            return <p key={i}>{b.text}</p>;
          case 'note':
            return (
              <p key={i} style={{ fontStyle: 'italic', color: '#5e4b37' }}>
                {b.text}
              </p>
            );
          case 'quote':
            return <blockquote key={i}>{b.text}</blockquote>;
          case 'ul':
          case 'ol':
            return (
              <ul key={i}>
                {b.items.map((x, k) => (
                  <li key={k}>{x}</li>
                ))}
              </ul>
            );
          case 'meta':
            return (
              <dl key={i} className="cx-entry">
                {b.rows.map(([k, v]) => (
                  <div key={k} style={{ display: 'contents' }}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            );
          case 'pre':
            return (
              <pre
                key={i}
                style={{
                  whiteSpace: 'pre-wrap',
                  fontSize: 12,
                  background: 'rgba(255,252,240,0.6)',
                  padding: 8,
                }}
              >
                {b.text}
              </pre>
            );
          default:
            return <hr key={i} />;
        }
      })}
    </>
  );
}

export function ResearchOverlay({ game, done, props }: ModuleOverlayProps) {
  const { cat, lib, visible, save } = useLibrary(game);
  const unlocked = campaignUnlocked(game.save);
  const [practice, setPractice] = useState<boolean>(!unlocked || !!props?.practice);
  const rs: ResearchState = (practice ? lib.practice : lib.campaign) || freshResearch(practice);
  const [msg, setMsg] = useState('');
  const [q, setQ] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [checked, setChecked] = useState(false);
  const sample = useSample();
  const field = fieldById(rs.field);

  const update = (fn: (r: ResearchState) => void) => {
    save((s) => {
      const cur = (practice ? s.practice : s.campaign) || freshResearch(practice);
      fn(cur);
      if (practice) s.practice = cur;
      else s.campaign = cur;
    });
  };

  const go = (step: number) => {
    update((r) => {
      r.step = step;
    });
    setMsg('');
    setQ('');
    setChecked(false);
    audio.sfx('page');
  };

  const ready = stepReady(cat, rs, rs.step);
  const maxReach = (() => {
    let s = 0;
    while (s < 9 && stepReady(cat, rs, s).ok) s++;
    return s;
  })();

  const askAI = async (label: string, work: string) => {
    if (!sample) return;
    setAiBusy(true);
    try {
      const ctx = catalogueContext(cat, rs, visible);
      const prompt = `${AI_RULES}\n\nFIELD: ${field?.name || 'not chosen'}\n\nCATALOGUE (the only works you may mention):\n${ctx || '(nothing selected yet)'}\n\nSTUDENT WORK (${label}):\n${work}`;
      const out = await sample(prompt, { modelTier: 'default' });
      let text = out.text.trim();
      const quoted = [...text.matchAll(/["“]([^"”]{6,120})["”]|\*([^*]{6,120})\*/g)].map((m) => m[1] || m[2]);
      const titles = cat.records.map((r) => fold(r.title));
      const unknown = quoted.filter((t) => !titles.some((x) => x.includes(fold(t)) || fold(t).includes(x)) && /[A-Z]/.test(t[0]) && !fold(rs.question + rs.thesis).includes(fold(t)));
      if (unknown.length) text += `\n\n[Caution: this feedback names something not in the catalogue (${unknown.join('; ')}). Treat it as unverified.]`;
      update((r) => {
        r.ai = { ...(r.ai || {}), [label]: text };
      });
    } catch (e) {
      setMsg(aiError(e));
    } finally {
      setAiBusy(false);
    }
  };

  const AiBox = ({ label, work }: { label: string; work: string }) =>
    sample ? (
      <div className="cx-ai">
        <div className="k">AI feedback · Claude · not a historian’s review</div>
        {rs.ai?.[label] ? (
          <p style={{ whiteSpace: 'pre-wrap', margin: '6px 0' }}>{rs.ai[label]}</p>
        ) : (
          <p className="hint">Optional. The model may refer only to items in the catalogue, and it can still be wrong.</p>
        )}
        <button className="cx-brass" disabled={aiBusy || !work.trim()} onClick={() => askAI(label, work)}>
          {aiBusy ? 'Thinking…' : rs.ai?.[label] ? 'Ask again' : 'Ask for AI feedback'}
        </button>
      </div>
    ) : null;

  const pickRecords = (kind: 'sources' | 'scholarship'): CatRecord[] => {
    if (!field) return [];
    if (q.trim().length > 1)
      return search(cat, q, { types: kind === 'sources' ? SOURCE_TYPES : ['work'] }, { visible })
        .hits.map((h) => h.rec)
        .slice(0, 40);
    return suggestions(cat, field, visible, kind);
  };

  const chosenIds = [...rs.sources.map((s) => s.id), ...rs.scholarship.map((s) => s.id)];
  const chosen = chosenIds.map((id) => cat.byId.get(id)).filter((r): r is CatRecord => !!r);
  const qReport = useMemo(() => (rs.step === 1 ? checkQuestion(cat, rs.question, rs.significance, field, visible) : null), [cat, rs.question, rs.significance, field, visible, rs.step]);

  const exportDossier = (fmt: 'md' | 'html') => {
    const d = dossierDoc(cat, rs);
    const job =
      fmt === 'md'
        ? download(`chronicle-dossier-${fileStamp()}.md`, toMarkdown(d), 'text/markdown;charset=utf-8')
        : download(`chronicle-dossier-${fileStamp()}.html`, toHtml(d), 'text/html;charset=utf-8');
    void job.then((o) => setMsg(outcomeMessage(o, 'Dossier exported.')));
  };
  const exportPortfolio = (fmt: 'md' | 'html') => {
    const d = portfolioDoc(cat, game.save);
    const job =
      fmt === 'md'
        ? download(`chronicle-portfolio-${fileStamp()}.md`, toMarkdown(d), 'text/markdown;charset=utf-8')
        : download(`chronicle-portfolio-${fileStamp()}.html`, toHtml(d), 'text/html;charset=utf-8');
    void job.then((o) => setMsg(outcomeMessage(o, 'Portfolio exported.')));
  };
  const submitDossier = () => {
    const finished = Date.now();
    const d = dossierDoc(cat, { ...rs, finished });
    save((s) => {
      s.dossiers.unshift({
        id: uid('dossier'),
        practice,
        title: rs.question || 'Untitled dossier',
        field: field?.name || '',
        at: finished,
        doc: d,
      });
      const cur = practice ? s.practice : s.campaign;
      if (cur) cur.finished = finished;
    });
    setMsg('Added to your portfolio.');
    audio.sfx('correct');
  };

  const step = rs.step;

  return (
    <Panel
      kicker="The Archive · Research Campaign"
      title={practice ? 'Research: practice dossier' : 'The Research Campaign'}
      accent="#f2d58e"
      wide
      onClose={() => closeOrBack(game, done, props)}
      closeLabel="Leave"
    >
      <div className="cx-rs">
        <div className="cx-lib-tabs" role="tablist" aria-label="Mode">
          <button
            role="tab"
            className={`cx-lib-tab ${unlocked ? '' : 'locked'}`}
            aria-selected={!practice}
            onClick={() => unlocked && setPractice(false)}
            title={unlocked ? '' : 'Opens after Age XII'}
          >
            Campaign
          </button>
          <button role="tab" className="cx-lib-tab" aria-selected={practice} onClick={() => setPractice(true)}>
            Practice
          </button>
          <span style={{ flex: 1 }} />
          <button className="cx-lib-tab" onClick={() => exportPortfolio('html')} title="Download your full portfolio as a web page">
            Portfolio (HTML)
          </button>
          <button className="cx-lib-tab" onClick={() => exportPortfolio('md')}>
            Portfolio (Markdown)
          </button>
        </div>
        {!unlocked && !practice ? null : (
          <>
            {!unlocked && step === 0 && (
              <div className="cx-unlock" style={{ margin: '10px 14px 0' }}>
                <b>The Research Campaign opens after Age XII.</b> Until then, practise here: the steps are the same, and practice dossiers can go into your portfolio, marked as practice.
              </div>
            )}
            <nav className="cx-steps-rail" aria-label="Research steps">
              {STEPS.map((s, i) => (
                <button
                  key={s}
                  className={`cx-step ${i < step || stepReady(cat, rs, i).ok ? (i < maxReach ? 'done' : '') : ''}`}
                  aria-current={i === step ? 'step' : undefined}
                  disabled={i > maxReach}
                  onClick={() => go(i)}
                >
                  <span className="num">{i + 1}</span>
                  {s}
                </button>
              ))}
            </nav>
            <div className="cx-rs-main">
              <div className="cx-paper" style={{ minHeight: '100%' }}>
                {step === 0 && (
                  <>
                    <h3>1. Choose a field</h3>
                    <p className="hint">Each field gathers the catalogue's sources and the debates whose positions become your competing explanations.</p>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
                        gap: 8,
                      }}
                    >
                      {FIELDS.map((f) => (
                        <button
                          key={f.id}
                          className="cx-lpick"
                          aria-pressed={rs.field === f.id}
                          style={{
                            textAlign: 'left',
                            cursor: 'pointer',
                            display: 'block',
                            fontFamily: 'var(--serif)',
                            color: 'var(--ink)',
                            ...(rs.field === f.id
                              ? {
                                  borderColor: '#2f4a3a',
                                  boxShadow: 'inset 4px 0 0 #2f4a3a',
                                }
                              : {}),
                          }}
                          onClick={() =>
                            update((r) => {
                              r.field = f.id;
                            })
                          }
                        >
                          <div className="t">{f.name}</div>
                          <div className="m">{f.blurb}</div>
                          <div className="m" style={{ marginTop: 4 }}>
                            Debates: {f.debates.map((d) => debateLabel(cat, d)).join('; ')}
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 1 && qReport && (
                  <>
                    <h3>2. Develop a research question</h3>
                    <p className="hint">A good question is specific (a place, people and period), answerable from evidence, and significant (it matters to a debate).</p>
                    <label htmlFor="cx-rs-q">Your question</label>
                    <textarea
                      id="cx-rs-q"
                      rows={3}
                      value={rs.question}
                      onChange={(e) =>
                        update((r) => {
                          r.question = e.target.value;
                        })
                      }
                      placeholder={`e.g. Why did … in … between … and …?`}
                    />
                    <label htmlFor="cx-rs-sig">Why it matters</label>
                    <textarea
                      id="cx-rs-sig"
                      rows={2}
                      value={rs.significance}
                      onChange={(e) =>
                        update((r) => {
                          r.significance = e.target.value;
                        })
                      }
                      placeholder="Which debate would the answer change, and how?"
                    />
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                        gap: 12,
                        marginTop: 10,
                      }}
                    >
                      <Checks title="Specific" items={qReport.specific} />
                      <Checks title="Answerable" items={qReport.answerable} />
                      <Checks title="Significant" items={qReport.significant} />
                    </div>
                    {qReport.matches.length > 0 && (
                      <>
                        <h4>Catalogue records that bear on it</h4>
                        <div className="cx-links">
                          {qReport.matches.map((r) => (
                            <span key={r.id} className="cx-link" style={{ cursor: 'default' }}>
                              {TYPE_LABEL[r.type]}: {r.title}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                    <AiBox label="Research question" work={`Question: ${rs.question}\nWhy it matters: ${rs.significance}`} />
                  </>
                )}

                {(step === 2 || step === 3) && field && (
                  <>
                    <h3>{step === 2 ? '3. Identify relevant sources' : '4. Assess the available scholarship'}</h3>
                    <p className="hint">
                      {step === 2
                        ? 'Choose at least three records, two of them primary. Say briefly why each bears on your question.'
                        : 'Choose at least two works. Mark whether each supports your line, challenges it, or frames the question.'}
                    </p>
                    <label htmlFor="cx-rs-find">Search the catalogue</label>
                    <input
                      id="cx-rs-find"
                      type="search"
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      placeholder={step === 2 ? 'Or browse the suggestions for this field below' : 'Search scholarship by author, title or subject'}
                    />
                    <div style={{ marginTop: 10 }}>
                      {pickRecords(step === 2 ? 'sources' : 'scholarship').map((r) => {
                        const src = rs.sources.find((s) => s.id === r.id);
                        const sch = rs.scholarship.find((s) => s.id === r.id);
                        const on = step === 2 ? !!src : !!sch;
                        return (
                          <div key={r.id} className={`cx-lpick ${on ? 'on' : ''}`}>
                            <div>
                              <div className="t">{r.title}</div>
                              <div className="m">
                                {TYPE_LABEL[r.type]}
                                {r.type === 'evidence' ? (isPrimary(r) ? ' (primary)' : ' (secondary)') : ''} · {r.creator || 'creator not recorded'} · {r.date || ''} · {r.ages.map(ageLabel).join(', ')}
                              </div>
                              {step === 2 && on && (
                                <input
                                  type="text"
                                  aria-label={`Why ${r.title} matters`}
                                  value={src!.why}
                                  onChange={(e) =>
                                    update((x) => {
                                      const s = x.sources.find((y) => y.id === r.id);
                                      if (s) s.why = e.target.value;
                                    })
                                  }
                                  placeholder="Why it bears on your question"
                                  style={{ marginTop: 4 }}
                                />
                              )}
                              {step === 3 && on && (
                                <div style={{ marginTop: 4 }}>
                                  <Choice<Stance>
                                    label={`Stance of ${r.title}`}
                                    value={sch!.stance}
                                    options={[
                                      {
                                        id: 'supports',
                                        label: 'Supports my line',
                                      },
                                      {
                                        id: 'challenges',
                                        label: 'Challenges it',
                                      },
                                      {
                                        id: 'frames',
                                        label: 'Frames the question',
                                      },
                                    ]}
                                    onChange={(v) =>
                                      update((x) => {
                                        const s = x.scholarship.find((y) => y.id === r.id);
                                        if (s) s.stance = v;
                                      })
                                    }
                                  />
                                  {r.sections[0] && (
                                    <div className="m" style={{ marginTop: 4 }}>
                                      {r.sections[0].text}
                                    </div>
                                  )}
                                  <input
                                    type="text"
                                    aria-label={`Your note on ${r.title}`}
                                    value={sch!.note}
                                    onChange={(e) =>
                                      update((x) => {
                                        const s = x.scholarship.find((y) => y.id === r.id);
                                        if (s) s.note = e.target.value;
                                      })
                                    }
                                    placeholder="What it argues, and on what evidence"
                                    style={{ marginTop: 4 }}
                                  />
                                </div>
                              )}
                            </div>
                            <button
                              className="cx-brass"
                              aria-pressed={on}
                              onClick={() =>
                                update((x) => {
                                  if (step === 2) x.sources = on ? x.sources.filter((s) => s.id !== r.id) : [...x.sources, { id: r.id, why: '' }];
                                  else
                                    x.scholarship = on
                                      ? x.scholarship.filter((s) => s.id !== r.id)
                                      : [
                                          ...x.scholarship,
                                          {
                                            id: r.id,
                                            stance: 'frames',
                                            note: '',
                                          },
                                        ];
                                })
                              }
                            >
                              {on ? 'Remove' : 'Add'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}

                {step === 4 && (
                  <>
                    <h3>5. Construct a bibliography</h3>
                    <p className="hint">
                      File each item as a primary source, a secondary work, or not a real source (a composite teaching document or in-game fiction), then check. Evidence cards that
                      summarise scholarship or data count as secondary.
                    </p>
                    {chosen.map((r) => {
                      const v = rs.bibClass[r.id];
                      const right = bibClassOf(r);
                      return (
                        <div key={r.id} className="cx-lpick">
                          <div>
                            <div>{citation(r)}</div>
                            {checked && v && (
                              <div
                                className="m"
                                style={{
                                  color: v === right ? '#3f7d4e' : '#9a5a1c',
                                }}
                              >
                                {v === right ? '✓ Right: ' : `✗ Not ${BIB_CLASS_LABEL[v].toLowerCase()}: `}
                                {bibFeedback(r)}
                              </div>
                            )}
                          </div>
                          <Choice<BibClass>
                            label={`Classify ${r.title}`}
                            value={v}
                            options={[
                              { id: 'primary', label: BIB_CLASS_LABEL.primary },
                              { id: 'secondary', label: BIB_CLASS_LABEL.secondary },
                              { id: 'invented', label: BIB_CLASS_LABEL.invented },
                            ]}
                            onChange={(x) =>
                              update((st) => {
                                st.bibClass[r.id] = x;
                              })
                            }
                          />
                        </div>
                      );
                    })}
                    <button className="cx-brass" onClick={() => setChecked(true)} disabled={!chosen.every((r) => rs.bibClass[r.id])}>
                      Check my classification
                    </button>
                    <h4>BibTeX-like entries</h4>
                    <pre
                      style={{
                        whiteSpace: 'pre-wrap',
                        fontSize: 12,
                        background: 'rgba(255,252,240,0.6)',
                        padding: 8,
                      }}
                    >
                      {bibliography(cat, chosenIds).bibtex}
                    </pre>
                  </>
                )}

                {step === 5 && field && (
                  <>
                    <h3>6. Evaluate competing explanations</h3>
                    <p className="hint">These are the positions argued in your field's debates. For at least two, judge how your evidence bears on them and name the record you tested them against.</p>
                    {explanationsFor(cat, field, (id) => !!investigationStates(game.save)[id]).map((e) => {
                      const v = rs.explanations[e.id];
                      return (
                        <div key={e.id} className={`cx-lpick ${v ? 'on' : ''}`} style={{ gridTemplateColumns: '1fr' }}>
                          <div>
                            <div className="t">
                              {e.scholar} ({e.year})
                            </div>
                            <div className="m">
                              {e.work} · {e.debate}, {ageLabel(e.age)}
                            </div>
                            <p style={{ margin: '4px 0' }}>{e.position}</p>
                            <Choice
                              label={`Your verdict on ${e.scholar}`}
                              value={v?.verdict}
                              options={[
                                {
                                  id: 'supported',
                                  label: 'My evidence supports it',
                                },
                                {
                                  id: 'complicated',
                                  label: 'My evidence complicates it',
                                },
                                {
                                  id: 'untested',
                                  label: 'My evidence cannot test it',
                                },
                              ]}
                              onChange={(x) =>
                                update((st) => {
                                  st.explanations[e.id] = {
                                    ...(st.explanations[e.id] || { note: '' }),
                                    verdict: x as 'supported' | 'complicated' | 'untested',
                                  };
                                })
                              }
                            />
                            {v && (
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
                                  gap: 6,
                                  marginTop: 4,
                                }}
                              >
                                <select
                                  aria-label="Tested against"
                                  value={v.source || ''}
                                  onChange={(ev) =>
                                    update((st) => {
                                      st.explanations[e.id].source = ev.target.value || undefined;
                                    })
                                  }
                                >
                                  <option value="">Tested against…</option>
                                  {chosen.map((r) => (
                                    <option key={r.id} value={r.id}>
                                      {r.title}
                                    </option>
                                  ))}
                                </select>
                                <input
                                  type="text"
                                  aria-label="Your reasoning"
                                  value={v.note}
                                  onChange={(ev) =>
                                    update((st) => {
                                      st.explanations[e.id].note = ev.target.value;
                                    })
                                  }
                                  placeholder="Your reasoning"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}

                {step === 6 && (
                  <>
                    <h3>7. Organise the evidence</h3>
                    <p className="hint">Pin every card to a column. A board with nothing under "complicates" is a warning sign, not a triumph.</p>
                    {chosen.some((r) => !rs.board[r.id]) && (
                      <div style={{ marginBottom: 10 }}>
                        <h4>Unpinned</h4>
                        {chosen
                          .filter((r) => !rs.board[r.id])
                          .map((r) => (
                            <BoardPin key={r.id} r={r} onMove={(c) => update((st) => void (st.board[r.id] = c))} />
                          ))}
                      </div>
                    )}
                    <div className="cx-lboard">
                      {(['supports', 'complicates', 'context'] as Column[]).map((col) => (
                        <div key={col} className="cx-lboard-col" aria-label={col}>
                          <h4>{col === 'supports' ? 'Supports' : col === 'complicates' ? 'Complicates' : 'Context'}</h4>
                          {chosen
                            .filter((r) => rs.board[r.id] === col)
                            .map((r) => (
                              <BoardPin key={r.id} r={r} current={col} onMove={(c) => update((st) => void (st.board[r.id] = c))} />
                            ))}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {step === 7 && (
                  <>
                    <h3>8. Form a provisional thesis</h3>
                    <p className="hint">A claim, its reasons, its limits and its scope. Then say how sure you are.</p>
                    <label htmlFor="cx-rs-thesis">Thesis</label>
                    <textarea
                      id="cx-rs-thesis"
                      rows={4}
                      value={rs.thesis}
                      onChange={(e) =>
                        update((r) => {
                          r.thesis = e.target.value;
                        })
                      }
                      placeholder="In … between … and …, … because …, although …"
                    />
                    <Checks title="Thesis check" items={checkThesis(rs.thesis)} />
                    <label>How certain are you?</label>
                    <Choice<Certainty>
                      label="Certainty"
                      value={rs.certainty}
                      options={[...CERTAINTY_ORDER].reverse().map((c) => ({ id: c, label: CERTAINTY_LABEL[c] }))}
                      onChange={(c) =>
                        update((r) => {
                          r.certainty = c;
                        })
                      }
                    />
                    <AiBox label="Provisional thesis" work={`Question: ${rs.question}\nThesis: ${rs.thesis}\nStated certainty: ${rs.certainty || 'none'}`} />
                  </>
                )}

                {step === 8 && (
                  <>
                    <h3>9. Respond to structured criticism</h3>
                    <p className="hint">
                      The Archive's scholars have read your work. Choose a reasoning move for each objection and write your answer. You may revise your thesis in step 8 at any time.
                    </p>
                    {criticisms(cat, rs).map((c) => {
                      const a = rs.criticisms[c.id];
                      const fb = a && a.text ? judgeResponse(a) : null;
                      return (
                        <div key={c.id} className="cx-crit">
                          <div className="by">{c.by}</div>
                          <p style={{ margin: '4px 0 6px' }}>{c.text}</p>
                          <Choice<Move>
                            label="Your move"
                            value={a?.move}
                            options={MOVES.map((m) => ({
                              id: m.id,
                              label: m.label,
                            }))}
                            onChange={(m) =>
                              update((st) => {
                                st.criticisms[c.id] = {
                                  ...(st.criticisms[c.id] || { text: '' }),
                                  move: m,
                                };
                              })
                            }
                          />
                          {a && (
                            <>
                              <div
                                className="m"
                                style={{
                                  fontSize: 13,
                                  color: '#5e4b37',
                                  margin: '4px 0',
                                }}
                              >
                                {MOVES.find((m) => m.id === a.move)?.blurb} A strong answer: {c.hint}
                              </div>
                              <textarea
                                rows={3}
                                aria-label={`Your answer to ${c.by}`}
                                value={a.text}
                                onChange={(e) =>
                                  update((st) => {
                                    st.criticisms[c.id].text = e.target.value;
                                  })
                                }
                              />
                              <select
                                aria-label="Cite a record"
                                value={a.cite || ''}
                                onChange={(e) =>
                                  update((st) => {
                                    st.criticisms[c.id].cite = e.target.value || undefined;
                                  })
                                }
                                style={{ marginTop: 4 }}
                              >
                                <option value="">Cite a record (optional)…</option>
                                {chosen.map((r) => (
                                  <option key={r.id} value={r.id}>
                                    {r.title}
                                  </option>
                                ))}
                              </select>
                              {fb && (
                                <div className={`cx-check ${fb.quality === 2 ? 'ok' : 'no'}`} style={{ marginTop: 6 }}>
                                  <span className="mk">{fb.quality === 2 ? '✓' : fb.quality === 1 ? '~' : '✗'}</span>
                                  <span className="ad" style={{ gridColumn: 2 }}>
                                    {fb.feedback}
                                  </span>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </>
                )}

                {step === 9 && (
                  <>
                    <h3>10. Your research dossier</h3>
                    <p className="hint">Everything you have built, with a bibliography drawn only from the catalogue. Export it, or add it to your portfolio.</p>
                    <div
                      style={{
                        display: 'flex',
                        gap: 8,
                        flexWrap: 'wrap',
                        margin: '8px 0 14px',
                      }}
                    >
                      <button className="cx-brass" onClick={submitDossier}>
                        Add to my portfolio
                      </button>
                      <button className="cx-brass quiet" style={{ color: '#2c2118', borderColor: '#8a7457' }} onClick={() => exportDossier('md')}>
                        Export Markdown
                      </button>
                      <button className="cx-brass quiet" style={{ color: '#2c2118', borderColor: '#8a7457' }} onClick={() => exportDossier('html')}>
                        Export HTML
                      </button>
                      <button
                        className="cx-brass quiet"
                        style={{ color: '#2c2118', borderColor: '#8a7457' }}
                        onClick={() =>
                          update((r) => {
                            Object.assign(r, freshResearch(practice));
                          })
                        }
                      >
                        Start a new dossier
                      </button>
                    </div>
                    <h2 style={{ fontSize: 24, margin: '0 0 6px' }}>{dossierDoc(cat, rs).title}</h2>
                    <DocPreview blocks={dossierDoc(cat, rs).blocks} />
                    <AiBox label="Dossier" work={toMarkdown(dossierDoc(cat, rs)).slice(0, 6000)} />
                  </>
                )}
                {!field && step > 0 && <p>Choose a field first.</p>}
              </div>
            </div>
            <div className="cx-foot-row">
              <button className="cx-brass quiet" disabled={step === 0} onClick={() => go(step - 1)}>
                ← Back
              </button>
              <span className="msg" aria-live="polite">
                {msg || (!ready.ok ? ready.why : step < 9 ? 'Ready for the next step.' : `${lib.dossiers.length} dossier${lib.dossiers.length === 1 ? '' : 's'} in your portfolio.`)}
              </span>
              <span className="spacer" />
              {step < 9 && (
                <button className="cx-brass" disabled={!ready.ok} onClick={() => go(step + 1)}>
                  Next: {STEPS[step + 1]} →
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </Panel>
  );
}

function BoardPin({ r, current, onMove }: { r: CatRecord; current?: Column; onMove: (c: Column) => void }) {
  return (
    <div className="cx-pin">
      <div>{r.title}</div>
      <div style={{ fontSize: 12, color: '#5e4b37' }}>
        {TYPE_LABEL[r.type]}
        {r.date ? ` · ${r.date}` : ''}
      </div>
      <div className="moves" role="group" aria-label={`Move ${r.title}`}>
        {(['supports', 'complicates', 'context'] as Column[])
          .filter((c) => c !== current)
          .map((c) => (
            <button key={c} onClick={() => onMove(c)}>
              → {c}
            </button>
          ))}
      </div>
    </div>
  );
}
