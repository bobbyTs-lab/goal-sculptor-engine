import { useEffect, useMemo, useState } from 'react';
import type { Game } from '../Game';
import type { ModuleOverlayProps } from '../ui/registry';
import { Panel } from '../ui/Shell';
import { audio } from '../engine/audio';
import type { CatRecord } from './catalogue';
import { ageLabel, TYPE_LABEL } from './catalogue';
import { search } from './search';
import { download, fileStamp } from './doc';
import { outcomeMessage } from '../ui/download';
import { allTags, attachLabel, filterNotes, noteCites, notebookBibtex, notebookMarkdown, notebookText, parseTags } from './notebook';
import { uid, type Note, type NoteAttach } from './state';
import { closeOrBack, openModule, useLibrary } from './nav';
import './library.css';

/**
 * The notebook pane, shared by the Library's Notebook room and the
 * standalone `notebook` overlay.
 */
export function NotebookPane({
  game,
  attachRecord,
  attachTo,
  onAttached,
  openRecord,
}: {
  game: Game;
  attachRecord?: string | null;
  attachTo?: NoteAttach | null;
  onAttached?: () => void;
  openRecord?: (id: string) => void;
}) {
  const { cat, lib, visible, save } = useLibrary(game);
  const [q, setQ] = useState('');
  const [tagSel, setTagSel] = useState<string[]>([]);
  const [selId, setSelId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Note | null>(null);
  const [tagText, setTagText] = useState('');
  const [citeQ, setCiteQ] = useState('');
  const [msg, setMsg] = useState('');

  const newNote = (attach: NoteAttach) => {
    const n: Note = {
      id: uid('note'),
      title: '',
      text: '',
      tags: [],
      attach,
      cites: [],
      created: Date.now(),
      updated: Date.now(),
    };
    setDraft(n);
    setSelId(n.id);
    setTagText('');
  };

  const attachKey = attachRecord ? `record:${attachRecord}` : attachTo ? `${attachTo.kind}:${attachTo.ref || ''}` : '';
  useEffect(() => {
    if (!attachKey) return;
    if (attachRecord) {
      const r = cat.byId.get(attachRecord);
      newNote({ kind: 'record', ref: attachRecord, label: r?.title });
    } else if (attachTo) newNote(attachTo);
    onAttached?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attachKey]);

  const notes = filterNotes(cat, lib.notes, q, tagSel);
  const tags = allTags(lib.notes);
  const current = draft && draft.id === selId ? draft : lib.notes.find((n) => n.id === selId) || null;

  const edit = (patch: Partial<Note>) => {
    if (!current) return;
    setDraft({ ...current, ...patch });
  };

  const commit = () => {
    if (!current) return;
    const n: Note = {
      ...current,
      tags: parseTags(tagText || current.tags.join(', ')),
      title: current.title.trim() || current.text.trim().split(/\n/)[0].slice(0, 60) || 'Untitled note',
      updated: Date.now(),
    };
    save((s) => {
      const i = s.notes.findIndex((x) => x.id === n.id);
      if (i >= 0) s.notes[i] = n;
      else s.notes.unshift(n);
    });
    setDraft(null);
    setMsg('Saved to your notebook.');
    audio.sfx('confirm');
  };

  const remove = () => {
    if (!current) return;
    save((s) => {
      s.notes = s.notes.filter((x) => x.id !== current.id);
    });
    setDraft(null);
    setSelId(null);
    setMsg('Note removed.');
  };

  const citeHits = useMemo(() => (citeQ.trim().length > 1 ? search(cat, citeQ, {}, { visible }).hits.slice(0, 8) : []), [cat, citeQ, visible]);

  const exportAs = (kind: 'md' | 'txt' | 'bib') => {
    const all = lib.notes;
    if (!all.length) return setMsg('Nothing to export yet.');
    const job =
      kind === 'md'
        ? download(`chronicle-notebook-${fileStamp()}.md`, notebookMarkdown(cat, all), 'text/markdown;charset=utf-8')
        : kind === 'txt'
          ? download(`chronicle-notebook-${fileStamp()}.txt`, notebookText(cat, all))
          : download(`chronicle-bibliography-${fileStamp()}.bib`, notebookBibtex(cat, all), 'application/x-bibtex;charset=utf-8');
    void job.then((o) => setMsg(outcomeMessage(o, 'Exported.')));
  };

  const attachOptions: { label: string; value: string }[] = [
    { label: 'Unattached', value: 'none:' },
    ...cat.ages.map((a) => ({
      label: `${ageLabel(a.num)}: ${a.title}`,
      value: `age:${a.num}`,
    })),
    ...cat.investigations.map((i) => ({
      label: `Investigation: ${i.title}`,
      value: `investigation:${i.id}`,
    })),
  ];
  if (current?.attach.kind === 'record' && current.attach.ref)
    attachOptions.unshift({
      label: `Record: ${attachLabel(cat, current.attach)}`,
      value: `record:${current.attach.ref}`,
    });

  return (
    <>
      <div className="cx-split" style={{ paddingTop: 12 }}>
        <aside className="cx-cat-col" aria-label="Your notes">
          <div className="cx-paper" style={{ padding: 10, marginBottom: 10 }}>
            <label htmlFor="cx-nb-q">Search notes</label>
            <input id="cx-nb-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Words, tags, sources…" />
            {tags.length > 0 && (
              <div style={{ marginTop: 6 }} role="group" aria-label="Filter by tag">
                {tags.map((t) => (
                  <button
                    key={t.tag}
                    className="cx-tagchip"
                    aria-pressed={tagSel.includes(t.tag)}
                    onClick={() => setTagSel(tagSel.includes(t.tag) ? tagSel.filter((x) => x !== t.tag) : [...tagSel, t.tag])}
                  >
                    #{t.tag} {t.count}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="cx-brass" style={{ width: '100%', marginBottom: 10 }} onClick={() => newNote({ kind: 'none' })}>
            New note
          </button>
          {notes.map((n) => (
            <button key={n.id} className="cx-note-item" aria-current={n.id === selId ? 'true' : undefined} onClick={() => (setDraft(null), setSelId(n.id), setTagText(n.tags.join(', ')))}>
              <div className="t">{n.title}</div>
              <div className="m">
                {attachLabel(cat, n.attach)} · {new Date(n.updated).toISOString().slice(0, 10)}
              </div>
              <div>
                {n.tags.map((t) => (
                  <span key={t} className="cx-tagchip">
                    #{t}
                  </span>
                ))}
              </div>
            </button>
          ))}
          {!lib.notes.length && (
            <p
              style={{
                fontFamily: 'var(--serif)',
                color: '#e3d5b5',
                fontSize: 15,
              }}
            >
              No notes yet. Write one here, or use “Add a note” on any catalogue card.
            </p>
          )}
        </aside>
        <section className="cx-cat-col" aria-label="Note">
          {current ? (
            <div className="cx-paper ruled">
              <label htmlFor="cx-nb-title">Title</label>
              <input id="cx-nb-title" type="text" value={current.title} onChange={(e) => edit({ title: e.target.value })} placeholder="What is this note about?" />
              <label htmlFor="cx-nb-attach">Attached to</label>
              <select
                id="cx-nb-attach"
                value={`${current.attach.kind}:${current.attach.ref || ''}`}
                onChange={(e) => {
                  const [kind, ...rest] = e.target.value.split(':');
                  edit({
                    attach: {
                      kind: kind as NoteAttach['kind'],
                      ref: rest.join(':') || undefined,
                    },
                  });
                }}
              >
                {attachOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <label htmlFor="cx-nb-text">Note</label>
              <textarea id="cx-nb-text" value={current.text} onChange={(e) => edit({ text: e.target.value })} placeholder="What does it show? What are its limits? What would you ask next?" rows={9} />
              <label htmlFor="cx-nb-tags">Tags</label>
              <input id="cx-nb-tags" type="text" value={tagText} onChange={(e) => (setTagText(e.target.value), edit({}))} placeholder="comma-separated, e.g. provenance, trade, to-check" />
              <label htmlFor="cx-nb-cite">Cite a catalogue item</label>
              <input id="cx-nb-cite" type="search" value={citeQ} onChange={(e) => setCiteQ(e.target.value)} placeholder="Search the catalogue to cite…" />
              {citeHits.length > 0 && (
                <div className="cx-links" style={{ marginTop: 6 }}>
                  {citeHits.map((h) => (
                    <button
                      key={h.rec.id}
                      className="cx-link"
                      onClick={() => (
                        edit({
                          cites: [...new Set([...current.cites, h.rec.id])],
                        }),
                        setCiteQ('')
                      )}
                    >
                      + {TYPE_LABEL[h.rec.type]}: {h.rec.title}
                    </button>
                  ))}
                </div>
              )}
              {noteCites(current).length > 0 && (
                <ul style={{ fontSize: 15, marginTop: 8 }}>
                  {noteCites(current).map((id) => {
                    const r = cat.byId.get(id) as CatRecord | undefined;
                    return (
                      <li key={id}>
                        {r ? (
                          openRecord ? (
                            <button className="cx-link" onClick={() => openRecord(id)}>
                              {r.title}
                            </button>
                          ) : (
                            r.title
                          )
                        ) : (
                          id
                        )}{' '}
                        {current.cites.includes(id) && (
                          <button
                            className="cx-mini"
                            style={{ color: '#2c2118', borderColor: '#8a7457' }}
                            aria-label={`Remove citation ${r?.title || id}`}
                            onClick={() =>
                              edit({
                                cites: current.cites.filter((x) => x !== id),
                              })
                            }
                          >
                            remove
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  marginTop: 12,
                  flexWrap: 'wrap',
                }}
              >
                <button className="cx-brass" onClick={commit}>
                  Save note
                </button>
                {lib.notes.some((n) => n.id === current.id) && (
                  <button className="cx-brass quiet" style={{ color: '#2c2118', borderColor: '#8a7457' }} onClick={remove}>
                    Delete
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="cx-ldesk-empty" style={{ color: '#e3d5b5' }}>
              <p style={{ maxWidth: 420 }}>Choose a note, or start a new one. Notes can be attached to any source, Age or investigation, tagged, and cited from the catalogue.</p>
            </div>
          )}
        </section>
      </div>
      <div className="cx-foot-row">
        <span className="msg" aria-live="polite">
          {msg || `${lib.notes.length} note${lib.notes.length === 1 ? '' : 's'}`}
        </span>
        <span className="spacer" />
        <button className="cx-brass quiet" onClick={() => exportAs('md')}>
          Export Markdown
        </button>
        <button className="cx-brass quiet" onClick={() => exportAs('txt')}>
          Export plain text
        </button>
        <button className="cx-brass quiet" onClick={() => exportAs('bib')}>
          Bibliography (BibTeX text)
        </button>
      </div>
    </>
  );
}

export function NotebookOverlay({ game, done, props }: ModuleOverlayProps) {
  const attach = (props?.attach as NoteAttach | undefined) || (props?.record ? { kind: 'record' as const, ref: props.record as string } : null);
  return (
    <Panel kicker="The Archive · Reading Room" title="Notebook" accent="#f2d58e" wide onClose={() => closeOrBack(game, done, props)}>
      <div className="cx-nb">
        <div className="cx-lib-tabs">
          <button className="cx-lib-tab on" aria-current="page" onClick={() => undefined}>
            Notebook
          </button>
          <button className="cx-lib-tab" onClick={() => openModule(game, 'library', {}, props?.back as { id: string } | undefined)}>
            Go to the Library
          </button>
        </div>
        <NotebookPane game={game} attachTo={attach} />
      </div>
    </Panel>
  );
}
