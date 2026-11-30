import { useEffect, useMemo, useRef, useState } from 'react';
import type { Game } from '../Game';
import { getOverlay } from '../ui/registry';
import { drawGlobe } from '../world/globe';
import { hash } from '../engine/rng';
import type { CatRecord, Catalogue } from './catalogue';
import { ageLabel, roman, TYPE_LABEL } from './catalogue';
import { biographies, bioText, byClass, chronology, essay, readingList, sourceCollections } from './shelves';
import { GUIDES } from './guides';
import { GLOSSARY, type GlossaryEntry } from './glossary';
import { SYNONYMS } from './synonyms';
import { citation } from './bib';
import { fold } from './text';
import { openModule } from './nav';

type Book =
  | { kind: 'collection'; name: string }
  | { kind: 'chronology'; age: number }
  | { kind: 'maps' }
  | { kind: 'lives' }
  | { kind: 'essay'; age: number }
  | { kind: 'guide'; id: string }
  | { kind: 'reading'; level: number }
  | { kind: 'glossary' }
  | { kind: 'synonyms' };

const SPINE_COLOURS = ['#6a2c2c', '#2c4a6a', '#3a5a32', '#5a3a6a', '#7a5228', '#2a5a5a', '#6a4a2a', '#4a2a3a', '#33405a', '#5a2a1e'];

function Spine({ label, seed, onClick, wide, done, kind = 'book' }: { label: string; seed: string; onClick: () => void; wide?: boolean; done?: boolean; kind?: string }) {
  const h = hash(seed);
  const style = {
    ['--c' as string]: SPINE_COLOURS[h % SPINE_COLOURS.length],
    ['--h' as string]: `${138 + (h % 22)}px`,
    ['--w' as string]: `${(wide ? 58 : 44) + ((h >> 5) % 8)}px`,
  } as React.CSSProperties;
  return (
    <button className={`cx-spine ${h % 11 === 0 ? 'lean' : ''}`} style={style} onClick={onClick} title={label} aria-label={`Open the ${kind}: ${label}`}>
      {label}
      {done ? <span className="done"> ✓</span> : null}
    </button>
  );
}

function Shelf({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="cx-shelf" aria-label={label}>
      <div className="cx-shelf-label">{label}</div>
      <div className="cx-shelf-row">{children}</div>
      <div className="cx-shelf-plank" aria-hidden />
    </section>
  );
}

export function Shelves({ game, cat, visible, openRecord }: { game: Game; cat: Catalogue; visible: (r: CatRecord) => boolean; openRecord: (id: string) => void }) {
  const [book, setBook] = useState<Book | null>(null);
  const cols = useMemo(() => sourceCollections(cat, visible), [cat, visible]);

  if (book)
    return (
      <div className="cx-book">
        <div style={{ maxWidth: 820, margin: '0 auto 10px' }}>
          <button className="cx-brass quiet" onClick={() => setBook(null)} autoFocus>
            ← Return the book to its shelf
          </button>
        </div>
        <div className="cx-book-page">
          <BookPage game={game} cat={cat} book={book} visible={visible} openRecord={openRecord} setBook={setBook} />
        </div>
      </div>
    );

  return (
    <div className="cx-shelves">
      <Shelf label="Source collections and case files">
        {cols.map((c) => (
          <Spine
            key={c.name}
            label={c.name.replace(/^Classic Archive: /, 'Classic Archive · ').replace(/^Case file: /, 'Case file · ')}
            seed={c.name} kind="collection"
            onClick={() => setBook({ kind: 'collection', name: c.name })}
          />
        ))}
      </Shelf>
      <Shelf label="Chronologies">
        {cat.ages.map((a) => (
          <Spine key={a.num} label={`${roman(a.num)} · ${a.title}`} seed={`chrono${a.num}`} kind="chronology" onClick={() => setBook({ kind: 'chronology', age: a.num })} />
        ))}
      </Shelf>
      <Shelf label="Historiographical essays">
        {cat.ages.map((a) => (
          <Spine key={a.num} label={`${roman(a.num)} · ${a.title}`} seed={`essay${a.num}`} kind="essay" onClick={() => setBook({ kind: 'essay', age: a.num })} />
        ))}
      </Shelf>
      <Shelf label="Method, maps, lives and words">
        {GUIDES.map((g) => (
          <Spine key={g.id} label={g.title} seed={g.id} wide onClick={() => setBook({ kind: 'guide', id: g.id })} />
        ))}
        <Spine label="Maps of the Ages" seed="maps" wide onClick={() => setBook({ kind: 'maps' })} />
        <Spine label="Lives of the historians" seed="lives" wide onClick={() => setBook({ kind: 'lives' })} />
        <Spine label={`Glossary (${GLOSSARY.length} terms)`} seed="glossary" wide onClick={() => setBook({ kind: 'glossary' })} />
        <Spine label="Alternative names: a table" seed="synonyms" wide onClick={() => setBook({ kind: 'synonyms' })} />
      </Shelf>
      <Shelf label="Recommended reading">
        {['Start here', 'Core', 'Specialist'].map((l, i) => (
          <Spine key={l} label={`Reading list: ${l}`} seed={`read${i}`} wide onClick={() => setBook({ kind: 'reading', level: i })} />
        ))}
      </Shelf>
    </div>
  );
}

function RecLink({ cat, id, openRecord, children }: { cat: Catalogue; id?: string; openRecord: (id: string) => void; children: React.ReactNode }) {
  if (!id || !cat.byId.has(id)) return <>{children}</>;
  return (
    <button className="cx-link" onClick={() => openRecord(id)}>
      {children}
    </button>
  );
}

function BookPage({
  game,
  cat,
  book,
  visible,
  openRecord,
  setBook,
}: {
  game: Game;
  cat: Catalogue;
  book: Book;
  visible: (r: CatRecord) => boolean;
  openRecord: (id: string) => void;
  setBook: (b: Book) => void;
}) {
  switch (book.kind) {
    case 'collection': {
      const c = sourceCollections(cat, visible).find((x) => x.name === book.name);
      const caseFile = /^(Case file|Held-out document):/.test(book.name);
      return (
        <>
          <div className="kick">{caseFile ? 'Case file' : 'Source collection'}</div>
          <h2>{book.name}</h2>
          <p>
            {caseFile
              ? 'The documents of an investigation, sorted by what they are. A case file holds primary sources beside later scholarship, composite teaching documents and in-game fiction: only the first are records made at the time.'
              : book.name.startsWith('Classic Archive')
                ? 'Sources the Archive presents in this Age without naming a published collection for them.'
                : 'A published collection or series named in the content. Remember that a collection is named by whoever assembled it.'}
          </p>
          {byClass(c?.records || []).map((g) => (
            <section key={g.heading}>
              <h3>{g.heading}</h3>
              <ul>
                {g.records.map((r) => (
                  <li key={r.id}>
                    <RecLink cat={cat} id={r.id} openRecord={openRecord}>
                      {r.title}
                    </RecLink>{' '}
                    — {r.creator}, {r.date} <span className="cx-lclass">({TYPE_LABEL[r.type]})</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      );
    }
    case 'chronology': {
      const age = cat.ages.find((a) => a.num === book.age)!;
      const items = chronology(cat, age, visible);
      return (
        <>
          <div className="kick">Chronology · {ageLabel(age.num)}</div>
          <h2>
            {age.title} <span style={{ fontSize: 18, color: '#5e4b37' }}>({age.span})</span>
          </h2>
          <p>Every dated source, evidence card and timeline event the Age holds, in order. Dates are given as the content states them; "c." means about.</p>
          <ol className="cx-chrono">
            {items.map((i, k) => (
              <li key={k}>
                <span className="when">{i.when}</span>
                <span className="kind">{i.kind}</span>
                <div>
                  <RecLink cat={cat} id={i.id} openRecord={openRecord}>
                    {i.label}
                  </RecLink>
                </div>
              </li>
            ))}
          </ol>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {age.num > 1 && (
              <button className="cx-link" onClick={() => setBook({ kind: 'chronology', age: age.num - 1 })}>
                ← {ageLabel(age.num - 1)}
              </button>
            )}
            {age.num < cat.ages.length && (
              <button className="cx-link" onClick={() => setBook({ kind: 'chronology', age: age.num + 1 })}>
                {ageLabel(age.num + 1)} →
              </button>
            )}
          </div>
        </>
      );
    }
    case 'essay': {
      const age = cat.ages.find((a) => a.num === book.age)!;
      const e = essay(cat, age);
      return (
        <>
          <div className="kick">Historiographical essay · {ageLabel(age.num)}</div>
          <h2>{e.title}</h2>
          {e.parts.map((p, i) =>
            p.kind === 'heading' ? (
              <h3 key={i}>{p.text}</h3>
            ) : p.kind === 'question' ? (
              <blockquote key={i}>{p.text}</blockquote>
            ) : p.kind === 'scholars' ? (
              <ul key={i}>
                {p.scholars!.map((s, k) => (
                  <li key={k}>
                    <RecLink cat={cat} id={s.id} openRecord={openRecord}>
                      {s.name}
                    </RecLink>
                    , <i>{s.work}</i> ({s.year})
                  </li>
                ))}
              </ul>
            ) : (
              <p key={i}>{p.text}</p>
            ),
          )}
          {e.readings.length > 0 && (
            <>
              <h4>Read next</h4>
              <ul>
                {e.readings.map((id) => (
                  <li key={id}>
                    <RecLink cat={cat} id={id} openRecord={openRecord}>
                      {citation(cat.byId.get(id)!)}
                    </RecLink>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p style={{ fontSize: 14, fontStyle: 'italic', color: '#5e4b37' }}>
            Assembled from the Archive's Gate and seminar briefings and syntheses. The positions are fair summaries, not quotations.
          </p>
        </>
      );
    }
    case 'guide': {
      const g = GUIDES.find((x) => x.id === book.id)!;
      return (
        <>
          <div className="kick">{g.kicker}</div>
          <h2>{g.title}</h2>
          <p>{g.intro}</p>
          <h3>Steps</h3>
          <ol>
            {g.steps.map((s, i) => (
              <li key={i}>
                <b>{s.head}.</b> {s.text}
              </li>
            ))}
          </ol>
          <h3>Worked example: {g.example.title}</h3>
          <p>{g.example.text}</p>
          <div className="cx-links" style={{ marginBottom: 10 }}>
            {g.example.records
              .filter((id) => cat.byId.has(id))
              .map((id) => (
                <button key={id} className="cx-link" onClick={() => openRecord(id)}>
                  {cat.byId.get(id)!.title}
                </button>
              ))}
          </div>
          <h3>Pitfalls</h3>
          <ul>
            {g.pitfalls.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
          <h4>Further reading</h4>
          <ul>
            {g.reading.map((r, i) => (
              <li key={i}>
                {r.author}, <i>{r.title}</i>
                {r.year ? ` (${r.year})` : ''}. {r.note}
              </li>
            ))}
          </ul>
        </>
      );
    }
    case 'reading': {
      const lists = readingList(cat);
      const l = lists[book.level];
      return (
        <>
          <div className="kick">Recommended reading</div>
          <h2>{l.level}</h2>
          <p>
            {book.level === 0
              ? 'Accessible books to begin with, one or two per Age.'
              : book.level === 1
                ? 'The core works a strong student of each Age would know.'
                : 'Specialist works for going deeper: articles, monographs and source collections.'}
          </p>
          {cat.ages.map((a) => {
            const ws = l.works.filter((w) => w.appearances.some((x) => x.age === a.num && /Reading list/.test(x.role)));
            if (!ws.length) return null;
            return (
              <div key={a.num}>
                <h4>
                  {ageLabel(a.num)}: {a.title}
                </h4>
                <ul>
                  {ws.map((w) => (
                    <li key={w.id}>
                      <RecLink cat={cat} id={w.id} openRecord={openRecord}>
                        {citation(w)}
                      </RecLink>{' '}
                      {w.sections.find((s) => s.label.includes(ageLabel(a.num)))?.text}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <h4>On method</h4>
          <ul>
            {GUIDES.flatMap((g) => g.reading).map((r, i) => (
              <li key={i}>
                {r.author}, <i>{r.title}</i>
                {r.year ? ` (${r.year})` : ''}
              </li>
            ))}
          </ul>
        </>
      );
    }
    case 'lives':
      return <Lives cat={cat} openRecord={openRecord} visible={visible} />;
    case 'glossary':
      return <Glossary cat={cat} openRecord={openRecord} />;
    case 'synonyms':
      return (
        <>
          <div className="kick">Alternative names</div>
          <h2>One thing, many names</h2>
          <p>The catalogue searches every name in a row when you search any of them. Each note says why the names differ.</p>
          <dl className="cx-gloss">
            {SYNONYMS.map((g) => (
              <div key={g.key}>
                <dt>{g.terms.join(' · ')}</dt>
                <dd>{g.note}</dd>
              </div>
            ))}
          </dl>
        </>
      );
    case 'maps':
      return <Maps game={game} cat={cat} />;
  }
}

function Lives({ cat, openRecord, visible }: { cat: Catalogue; openRecord: (id: string) => void; visible: (r: CatRecord) => boolean }) {
  const all = biographies(cat).filter(visible);
  const [sel, setSel] = useState<CatRecord | null>(null);
  const [q, setQ] = useState('');
  if (sel)
    return (
      <>
        <button className="cx-link" onClick={() => setSel(null)}>
          ← All historians
        </button>
        <div className="kick" style={{ marginTop: 10 }}>
          Lives of the historians
        </div>
        <h2>{sel.title}</h2>
        {bioText(cat, sel).map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        {sel.sections.map((s, i) => (
          <div key={i}>
            <h4>{s.label}</h4>
            <p>{s.text}</p>
          </div>
        ))}
        <button className="cx-link" onClick={() => openRecord(sel.id)}>
          Open the catalogue card
        </button>
      </>
    );
  const shown = all.filter((r) => !q || fold(r.title).includes(fold(q)));
  return (
    <>
      <div className="kick">Lives of the historians</div>
      <h2>{all.length} historians</h2>
      <p>Short lives built only from what the Archive records: the debates they take part in, the works catalogued, and the positions the Archive summarises.</p>
      <input
        type="search"
        aria-label="Find a historian"
        placeholder="Find a historian…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{
          fontFamily: 'var(--serif)',
          fontSize: 16,
          padding: '4px 8px',
          width: '100%',
          marginBottom: 10,
        }}
      />
      <div className="cx-links">
        {shown.map((r) => (
          <button key={r.id} className="cx-link" onClick={() => setSel(r)}>
            {r.title} {r.date ? `(${r.date})` : ''}
          </button>
        ))}
      </div>
    </>
  );
}

function Glossary({ cat, openRecord }: { cat: Catalogue; openRecord: (id: string) => void }) {
  const [letter, setLetter] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const first = (g: GlossaryEntry) => fold(g.term)[0]?.toUpperCase() || '#';
  const letters = [...new Set(GLOSSARY.map(first))].sort();
  const shown = GLOSSARY.filter((g) => (!letter || first(g) === letter) && (!q || fold(`${g.term} ${(g.alt || []).join(' ')} ${g.def}`).includes(fold(q)))).sort((a, b) =>
    fold(a.term).localeCompare(fold(b.term)),
  );
  return (
    <>
      <div className="kick">Glossary</div>
      <h2>{GLOSSARY.length} terms</h2>
      <p>Each definition rests on the game's verified content (marked "from the Archive") or on a named reference. Terms link to records where they are at work.</p>
      <input
        type="search"
        aria-label="Search the glossary"
        placeholder="Search the glossary…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{
          fontFamily: 'var(--serif)',
          fontSize: 16,
          padding: '4px 8px',
          width: '100%',
        }}
      />
      <div className="cx-gloss-letters" role="group" aria-label="Jump to a letter">
        <button aria-pressed={!letter} onClick={() => setLetter(null)}>
          All
        </button>
        {letters.map((l) => (
          <button key={l} aria-pressed={letter === l} onClick={() => setLetter(l)}>
            {l}
          </button>
        ))}
      </div>
      <dl className="cx-gloss">
        {shown.map((g) => (
          <div key={g.term}>
            <dt>
              {g.term} {g.alt?.length ? <span className="alt">({g.alt.join(', ')})</span> : null}
            </dt>
            <dd>
              {g.def}{' '}
              <span className="basis">
                [{g.basis === 'content' ? 'from the Archive' : g.ref} · {g.cat}]
              </span>
              {g.see?.length ? (
                <div className="cx-links" style={{ marginTop: 4 }}>
                  {g.see
                    .filter((id) => cat.byId.has(id))
                    .map((id) => (
                      <button key={id} className="cx-link" onClick={() => openRecord(id)}>
                        {cat.byId.get(id)!.title}
                      </button>
                    ))}
                </div>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function Maps({ game, cat }: { game: Game; cat: Catalogue }) {
  const places = useMemo(
    () => [
      ...cat.ages.map((a) => ({
        id: `age-${a.num}`,
        label: `${ageLabel(a.num)}: ${a.focus.label}`,
        lon: a.focus.lon,
        lat: a.focus.lat,
        age: a.num,
      })),
    ],
    [cat],
  );
  const [sel, setSel] = useState(places[0]);
  const ref = useRef<HTMLCanvasElement>(null);
  const view = useRef({ lon: sel.lon, lat: sel.lat });
  const calm = !!game.save.settings.reduceMotion;
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    let raf = 0;
    let t = 0;
    const frame = () => {
      const v = view.current;
      const dl = ((((sel.lon - v.lon) % 360) + 540) % 360) - 180;
      if (calm) {
        v.lon = sel.lon;
        v.lat = sel.lat;
      } else {
        v.lon += dl * 0.08;
        v.lat += (sel.lat - v.lat) * 0.08;
      }
      ctx.fillStyle = '#0c0a1c';
      ctx.fillRect(0, 0, cv.width, cv.height);
      try {
        drawGlobe(ctx, 64, 64, 56, v.lon, v.lat, t, {
          lon: sel.lon,
          lat: sel.lat,
          color: '#ffd27a',
        });
      } catch {
        /* canvas unavailable (tests): the list still works */
      }
      t += 0.016;
      if (!calm && (Math.abs(dl) > 0.2 || Math.abs(sel.lat - v.lat) > 0.2)) raf = requestAnimationFrame(frame);
    };
    frame();
    return () => cancelAnimationFrame(raf);
  }, [sel, calm]);
  const atlas = getOverlay('atlas');
  return (
    <>
      <div className="kick">Maps of the Ages</div>
      <h2>Where the memories are set</h2>
      <p>Each Age opens on one place. Choose one to turn the globe; the Atlas, where it is open, holds the full maps.</p>
      {atlas && (
        <p>
          <button className="cx-brass" onClick={() => openModule(game, 'atlas', { focus: sel.age }, { id: 'library', props: { tab: 'shelves' } })}>
            Open the Atlas
          </button>
        </p>
      )}
      <div className="cx-globe-wrap">
        <canvas ref={ref} width={128} height={128} className="cx-globe" role="img" aria-label={`Globe turned to ${sel.label}`} />
        <div className="cx-place-list">
          {places.map((p) => (
            <button
              key={p.id}
              className="cx-link"
              aria-pressed={p.id === sel.id}
              onClick={() => setSel(p)}
              style={
                p.id === sel.id
                  ? {
                      background: 'rgba(195,86,63,0.15)',
                      borderColor: '#c3563f',
                    }
                  : undefined
              }
            >
              {p.label}{' '}
              <span style={{ color: '#8a7457', fontSize: 12 }}>
                ({Math.abs(p.lat).toFixed(1)}°{p.lat >= 0 ? 'N' : 'S'}, {Math.abs(p.lon).toFixed(1)}°{p.lon >= 0 ? 'E' : 'W'})
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
