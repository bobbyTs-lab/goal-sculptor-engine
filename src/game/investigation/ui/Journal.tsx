/**
 * inv-journal: the reader's notebook. Goals, sources, people, clues,
 * breakthroughs, and the apparatus: what this reconstruction establishes,
 * infers, disputes and invents, with the claim register and its citations.
 */
import { useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import type { Citation } from '../types';
import { CaseFile, DocSlip, Inv, MissingCase, Token, go, useInv } from './common';
import { safePortrait, speakerOf } from './cast';
import { PixelIcon } from './icons';
import { CATEGORY_META, CATEGORY_ORDER, STATUS_META, listJoin, regionName } from './meta';
import { questUi } from './store';

const TABS = [
  { id: 'goals', label: 'Goals', icon: 'check' },
  { id: 'sources', label: 'Sources', icon: 'letter' },
  { id: 'people', label: 'People', icon: 'person' },
  { id: 'clues', label: 'Clues', icon: 'quill' },
  { id: 'breakthroughs', label: 'Breakthroughs', icon: 'star' },
  { id: 'apparatus', label: 'Apparatus', icon: 'book' },
] as const;
type Tab = (typeof TABS)[number]['id'];

/** Where to go for a lead the journal cannot show on the map: the seminar and the transfer task. */
const WHERE: Record<string, { text: string; button: string; overlay: string }> = {
  seminar: {
    text: 'Open the Seminar tab above (or visit the seminar alcove in the Archive).',
    button: 'Go to the seminar',
    overlay: 'inv-seminar',
  },
  transfer: {
    text: 'Open the Transfer tab above: a document you have never seen is waiting.',
    button: 'Go to the transfer task',
    overlay: 'inv-transfer',
  },
};

function Goals({ inv }: { inv: Inv }) {
  const goals = inv.ctl.goals();
  const next = goals.findIndex((g) => !g.done);
  return (
    <div className="cx-jpage">
      <h3 className="cx-jhead">The commission</h3>
      <div className="cx-premise">
        {inv.q.premise.map((l, i) => {
          const sp = speakerOf(inv.q, l.who);
          return (
            <p key={i} className={`who-${sp.kind}`}>
              {sp.name && <b>{sp.name}: </b>}
              {l.text}
            </p>
          );
        })}
      </div>
      <h3 className="cx-jhead">Lines of inquiry</h3>
      <ol className="cx-goals">
        {goals.map((g, i) => {
          const where = i === next ? WHERE[inv.q.goals[i]?.done] : undefined;
          return (
            <li key={i} className={`${g.done ? 'done' : ''} ${i === next ? 'next' : ''}`}>
              <span className="cx-box" aria-hidden>
                {g.done && <PixelIcon name="check" />}
              </span>
              <span className="cx-goal-text">
                {g.text}
                {where && (
                  <span className="cx-inv-goal-where">
                    <PixelIcon name="pin" /> {where.text}{' '}
                    <button className="cx-linkbtn" onClick={() => go(inv, where.overlay)}>
                      {where.button}
                    </button>
                  </span>
                )}
              </span>
              <span className="cx-goal-state">{g.done ? 'done' : i === next ? 'current lead' : ''}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Sources({ inv }: { inv: Inv }) {
  const srcs = inv.ctl.knownSources();
  const total = inv.q.sources.length;
  return (
    <div className="cx-jpage">
      <h3 className="cx-jhead">
        Sources gathered <span className="cx-count">{srcs.length} of {total}</span>
      </h3>
      {!srcs.length && <p className="cx-imuted">No sources yet. Examine places and ask people what they know.</p>}
      <div className="cx-slipgrid">
        {srcs.map((s) => {
          const asked = s.probes.filter((p) => inv.ctl.probed(s.id, p.id)).length;
          return (
            <DocSlip
              key={s.id}
              src={s}
              onClick={() => go(inv, 'inv-source', { source: s.id, back: { id: 'inv-journal', props: { tab: 'sources' } } })}
              label={`Read ${s.title}`}
              aside={
                <span className="cx-slip-probes">
                  <PixelIcon name="question" /> {asked}/{s.probes.length} questions asked
                </span>
              }
            />
          );
        })}
      </div>
    </div>
  );
}

function People({ inv }: { inv: Inv }) {
  const { q, ctl, game } = inv;
  const met = questUi(game, q.id).met;
  const people = q.characters.filter((c) => met.includes(c.id) || ctl.s.topicsSeen.some((k) => k.startsWith(`${c.id}:`)));
  const unmet = q.characters.length - people.length;
  return (
    <div className="cx-jpage">
      <h3 className="cx-jhead">People</h3>
      {!people.length && <p className="cx-imuted">You have not spoken to anyone yet.</p>}
      <div className="cx-people">
        {people.map((c) => {
          const heard = c.topics.filter((t) => ctl.s.topicsSeen.includes(`${c.id}:${t.id}`));
          return (
            <article key={c.id} className="cx-person">
              <img src={safePortrait(c.name, c.look)} alt="" className="cx-px" />
              <div>
                <div className="cx-person-name">
                  {c.name}
                  {ctl.hasNews(c.id) && <span className="cx-news">has more to say</span>}
                </div>
                <div className="cx-person-role">
                  {c.role} · <i>{c.composite ? 'a composite character' : 'a historical person'}</i>
                </div>
                {heard.length > 0 && (
                  <details className="cx-heard" open={inv.detailed}>
                    <summary>
                      Heard about: {heard.map((t) => t.label).join('; ')}
                    </summary>
                    {heard.map((t) => (
                      <div key={t.id} className="cx-heard-topic">
                        <div className="cx-inv-kicker">{t.label}</div>
                        {t.lines.map((l, i) => {
                          const sp = speakerOf(q, l.who);
                          return (
                            <p key={i}>
                              {sp.name && <b>{sp.name}: </b>}
                              {l.text}
                            </p>
                          );
                        })}
                      </div>
                    ))}
                  </details>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {unmet > 0 && (
        <p className="cx-imuted">
          {unmet === 1 ? 'One person in this place has' : `${unmet} people in this place have`} not yet spoken with you.
        </p>
      )}
    </div>
  );
}

function Clues({ inv }: { inv: Inv }) {
  const clues = inv.ctl.knownClues();
  return (
    <div className="cx-jpage">
      <h3 className="cx-jhead">
        Clues <span className="cx-count">{clues.length} noted</span>
      </h3>
      {!clues.length && <p className="cx-imuted">No clues yet. Sources and people yield them; deductions need them.</p>}
      {CATEGORY_ORDER.map((cat) => {
        const cs = clues.filter((c) => c.category === cat);
        if (!cs.length) return null;
        return (
          <section key={cat} className="cx-cluegroup">
            <h4 className="cx-inv-kicker">{CATEGORY_META[cat].label}</h4>
            <div className="cx-tokens">
              {cs.map((c) => (
                <Token key={c.id} clue={c} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Breakthroughs({ inv }: { inv: Inv }) {
  const bs = inv.ctl.knownBreakthroughs();
  const total = inv.q.breakthroughs.length;
  return (
    <div className="cx-jpage">
      <h3 className="cx-jhead">
        Breakthroughs <span className="cx-count">{bs.length} of {total}</span>
      </h3>
      {!bs.length && <p className="cx-imuted">No breakthroughs yet. Tie the right threads on the evidence board.</p>}
      {bs.map((b) => (
        <article key={b.id} className="cx-bt">
          <span className="cx-bt-seal" aria-hidden>
            <PixelIcon name="seal" />
          </span>
          <div>
            <div className="cx-bt-title">{b.title}</div>
            <p>{b.text}</p>
            {b.resolves?.length ? (
              <div className="cx-bt-res">
                <PixelIcon name="star" /> Resolved in the reconstruction: {listJoin([...new Set(b.resolves.map(regionName))])}
              </div>
            ) : null}
          </div>
        </article>
      ))}
      {total - bs.length > 0 && bs.length > 0 && (
        <p className="cx-imuted">{total - bs.length === 1 ? 'One more lies' : `${total - bs.length} more lie`} somewhere in the evidence.</p>
      )}
    </div>
  );
}

const cite = (c: Citation) => (
  <>
    {c.author}, <cite>{c.work}</cite> ({c.year}){c.locator ? `, ${c.locator}` : ''}
  </>
);

function Apparatus({ inv }: { inv: Inv }) {
  const a = inv.q.apparatus;
  const cols: { key: keyof typeof a; label: string; gloss: string; icon: string }[] = [
    { key: 'established', label: 'Established', gloss: 'What the record shows', icon: 'check' },
    { key: 'inferred', label: 'Inferred', gloss: 'Reasoned from the record', icon: 'eye' },
    { key: 'disputed', label: 'Disputed', gloss: 'Where scholars disagree', icon: 'judge' },
    { key: 'fictional', label: 'Fictional', gloss: 'Invented for the game', icon: 'quill' },
  ];
  return (
    <div className="cx-jpage">
      <h3 className="cx-jhead">The apparatus</h3>
      <p className="cx-imuted">How this reconstruction was built: what it rests on, and where it is invented.</p>
      <div className="cx-appgrid">
        {cols.map((c) => (
          <section key={c.key} className={`cx-appcol ${c.key}`}>
            <h4>
              <PixelIcon name={c.icon} /> {c.label}
              <span>{c.gloss}</span>
            </h4>
            <ul>
              {a[c.key].map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <h3 className="cx-jhead">Claim register</h3>
      <ol className="cx-claims">
        {inv.q.claims.map((c) => (
          <li key={c.id} className={`cx-claim st-${c.status}`}>
            <span className={`cx-status st-${c.status}`} title={STATUS_META[c.status].gloss}>
              {STATUS_META[c.status].label}
            </span>
            <p className="cx-claim-text">{c.text}</p>
            {c.sources.length > 0 && (
              <ul className="cx-cites">
                {c.sources.map((s, i) => (
                  <li key={i}>{cite(s)}</li>
                ))}
              </ul>
            )}
            {c.note && <p className="cx-claim-note">{c.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Journal({ inv }: { inv: Inv }) {
  const initial = (TABS.find((t) => t.id === inv.props.tab)?.id || 'goals') as Tab;
  const [tab, setTab] = useState<Tab>(initial);
  const counts: Partial<Record<Tab, number>> = {
    sources: inv.ctl.knownSources().length,
    clues: inv.ctl.knownClues().length,
    breakthroughs: inv.ctl.knownBreakthroughs().length,
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = TABS[(i + d + TABS.length) % TABS.length];
    setTab(n.id);
    document.getElementById(`cx-jtab-${n.id}`)?.focus();
  };
  return (
    <CaseFile inv={inv} section="inv-journal" title="Journal">
      <div className="cx-journal">
        <div className="cx-jtabs" role="tablist" aria-label="Journal sections" aria-orientation="vertical">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              id={`cx-jtab-${t.id}`}
              role="tab"
              aria-selected={tab === t.id}
              aria-controls="cx-jpanel"
              tabIndex={tab === t.id ? 0 : -1}
              className={`cx-jtab ${tab === t.id ? 'on' : ''}`}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <PixelIcon name={t.icon} />
              <span>{t.label}</span>
              {counts[t.id] ? <span className="cx-jtab-n">{counts[t.id]}</span> : null}
            </button>
          ))}
        </div>
        <div className="cx-jpanel" id="cx-jpanel" role="tabpanel" aria-labelledby={`cx-jtab-${tab}`} tabIndex={0}>
          {tab === 'goals' && <Goals inv={inv} />}
          {tab === 'sources' && <Sources inv={inv} />}
          {tab === 'people' && <People inv={inv} />}
          {tab === 'clues' && <Clues inv={inv} />}
          {tab === 'breakthroughs' && <Breakthroughs inv={inv} />}
          {tab === 'apparatus' && <Apparatus inv={inv} />}
        </div>
      </div>
    </CaseFile>
  );
}

export function JournalOverlay(p: ModuleOverlayProps) {
  const inv = useInv(p);
  return inv ? <Journal key={String(inv.props.tab || '')} inv={inv} /> : <MissingCase p={p} />;
}
