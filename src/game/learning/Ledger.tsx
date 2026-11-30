/**
 * The Reader's Ledger: the player's intellectual progress, told calmly.
 * Tier and what it asks for; disciplines by level; how well certainty
 * tracks accuracy; strengths and the next concrete step; and a history of
 * demonstrated work. Summary or detail, at the player's choice.
 */
import { useMemo, useState } from 'react';
import type { ModuleOverlayProps } from '../ui/registry';
import { Panel } from '../ui/Shell';
import { audio } from '../engine/audio';
import { activitiesFor } from './catalogue';
import { bridgeV3 } from './bridge';
import { calibration, calibrationMessages, MIN_POINTS } from './calibration';
import { cellKey, cellStatus, disciplineSummary, learning, STATUS_WORDS, successAges, successContexts, type CellStatus } from './model';
import { concepts, due } from './retrieval';
import { checkTier, nextTier, retainedConcepts, tierOf, TIER_DISCLAIMER, TIER_INFO, TIERS, type RequirementCheck, type TierId } from './tiers';
import type { Discipline, Level } from './types';
import { DISCIPLINES, DISCIPLINE_INFO, LEVELS, LEVEL_INFO, levelIndex } from './types';
import { study } from './evaluation/study';

const ACCENT = '#d8c48e';
const ABBR: Record<Level, string> = { recognition: 'Rec', recall: 'Rcl', explanation: 'Exp', application: 'App', comparison: 'Cmp', evaluation: 'Eva', synthesis: 'Syn' };
const pct = (x: number) => `${Math.round(x * 100)}%`;
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

function Pip({ status }: { status: CellStatus }) {
  return <span className={`cx-l-pip s-${status}`} aria-hidden />;
}

function Requirement({ c, compact }: { c: RequirementCheck; compact?: boolean }) {
  return (
    <li className={`cx-l-req ${c.met ? 'met' : ''}`}>
      <span className="cx-l-req-mark" aria-hidden>
        {c.met ? '✓' : '○'}
      </span>
      <span className="cx-l-req-body">
        <span className="cx-sr">{c.met ? 'Met: ' : 'Not yet: '}</span>
        {c.text}
        {!compact && c.detail && <span className="cx-muted cx-l-small"> · {c.detail}</span>}
        {!c.met && (
          <span className="cx-l-meter" aria-hidden>
            <span style={{ width: `${(100 * c.have) / Math.max(1, c.need)}%` }} />
          </span>
        )}
      </span>
    </li>
  );
}

function fmtDate(at: number) {
  try {
    return new Date(at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  } catch {
    return '';
  }
}

export function LedgerOverlay({ game, done }: ModuleOverlayProps) {
  const st = learning(game);
  const [density, setDensity] = useState<'summary' | 'detail'>(st.prefs.density);
  const [offers, setOffers] = useState(st.prefs.recollections);
  const detail = density === 'detail';

  const data = useMemo(() => {
    // Idempotent: makes the Ledger honest about v3 progress even before the engine is connected.
    bridgeV3(game, { persist: true });
    const tier = tierOf(game);
    const next = nextTier(game);
    const nextChecks = next ? checkTier(game, next) : [];
    const all = TIERS.map((t) => ({ t, checks: checkTier(game, t) }));
    const summaries = DISCIPLINES.map((d) => disciplineSummary(game, d));
    const cal = calibration(game);
    const held = concepts(game);
    const dueNow = due(game).length;
    const retained = retainedConcepts(game);
    return { tier, next, nextChecks, all, summaries, cal, msgs: calibrationMessages(cal), held: held.length, dueNow, retained };
  }, [game]);

  const strengths = data.summaries
    .filter((s) => s.successes > 0)
    .sort((a, b) => (b.secure ? levelIndex(b.secure) : -1) - (a.secure ? levelIndex(a.secure) : -1) || levelIndex(b.reached!) - levelIndex(a.reached!) || b.strength - a.strength)
    .slice(0, 3);

  const growth = useMemo(() => {
    const out: { d: Discipline; level: Level; why: string }[] = [];
    const add = (d: Discipline, level: Level, why: string) => {
      if (!out.some((x) => x.d === d) && out.length < 3) out.push({ d, level, why });
    };
    for (const c of data.nextChecks) if (!c.met && c.req.kind === 'evidence') add(c.req.discipline, c.req.level, `${data.next ? TIER_INFO[data.next].name : 'The next tier'} asks for it`);
    for (const c of data.nextChecks)
      if (!c.met && c.req.kind === 'breadth')
        for (const s of data.summaries.filter((x) => !x.reached || levelIndex(x.reached) < levelIndex((c.req as { level: Level }).level)).sort((a, b) => b.attempts - a.attempts))
          add(s.discipline, (c.req as { level: Level }).level, 'Broadens your range');
    for (const s of [...data.summaries].filter((x) => x.attempts > 0).sort((a, b) => a.strength - b.strength)) {
      const nl = LEVELS[Math.min(LEVELS.length - 1, s.reached ? levelIndex(s.reached) + 1 : 1)];
      add(s.discipline, nl, 'The next step up');
    }
    return out.map((g) => ({ ...g, act: activitiesFor(game, g.d, g.level).find((a) => !a.done) || activitiesFor(game, g.d)[0] }));
  }, [data, game]);

  const setD = (d: 'summary' | 'detail') => {
    setDensity(d);
    st.prefs.density = d;
    game.persist();
    audio.sfx('select');
  };
  const toggleOffers = () => {
    st.prefs.recollections = !offers;
    setOffers(!offers);
    game.persist();
  };
  const open = (id: string, props?: Record<string, unknown>) => game.openOverlay({ kind: 'module', id, props: { returnTo: 'progress', ...props } });
  const diag = study(game).diagnostic.status;
  const history = [...st.history].reverse();
  const shownHistory = detail ? history : history.slice(0, 5);
  const unmet = data.nextChecks.filter((c) => !c.met);
  const met = data.nextChecks.filter((c) => c.met);
  const s = data.cal.confidence;

  return (
    <Panel
      accent={ACCENT}
      kicker="Your study"
      title="The Reader's Ledger"
      wide
      onClose={() => done(true)}
      foot={
        <>
          <button className="cx-btn" onClick={() => open('recollection')} disabled={!data.held}>
            Recall something
          </button>
          {diag !== 'done' && (
            <button className="cx-btn" onClick={() => open('diagnostic')}>
              {diag === 'partial' ? 'Finish the starting check' : 'Starting check'}
            </button>
          )}
          <button className="cx-btn" onClick={() => open('study')}>
            Study and data
          </button>
          <button className="cx-btn primary" onClick={() => done(true)}>
            Close
          </button>
        </>
      }
    >
      <div className={`cx-l-ledger ${detail ? 'detail' : 'summary'}`}>
        <div className="cx-l-density" role="radiogroup" aria-label="How much to show">
          {(['summary', 'detail'] as const).map((d) => (
            <button key={d} role="radio" aria-checked={density === d} className={`cx-btn small ${density === d ? 'cx-l-on' : ''}`} onClick={() => setD(d)}>
              {d === 'summary' ? 'Summary' : 'Detail'}
            </button>
          ))}
        </div>

        {/* ------------------------------ tier ------------------------------ */}
        <section className="cx-l-sec cx-l-tier" aria-labelledby="cx-l-tier-h">
          <div className="cx-kicker" id="cx-l-tier-h">
            Reading at
          </div>
          <div className="cx-l-tiername">{data.tier ? TIER_INFO[data.tier].name : 'Not yet placed'}</div>
          <p className="cx-l-blurb">{data.tier ? TIER_INFO[data.tier].blurb : 'Your first chapters will place you. Every tier is earned by work shown across different situations, never by time spent.'}</p>
          <p className="cx-muted cx-l-small">{TIER_DISCLAIMER}</p>
          {data.next && (
            <div className="cx-l-next">
              <div className="cx-l-subhead">
                Toward <b>{TIER_INFO[data.next].name}</b>
                <span className="cx-muted">
                  {' '}
                  · {met.length} of {data.nextChecks.length} shown
                </span>
              </div>
              <p className="cx-muted cx-l-small">{TIER_INFO[data.next].blurb}</p>
              <ul className="cx-l-reqs">
                {(detail ? data.nextChecks : unmet.slice(0, 4)).map((c, i) => (
                  <Requirement key={i} c={c} compact={!detail} />
                ))}
              </ul>
              {!detail && unmet.length > 4 && <p className="cx-muted cx-l-small">and {unmet.length - 4} more; switch to detail to see them all.</p>}
            </div>
          )}
          {!data.next && <p>Every tier is shown. What remains is the work itself.</p>}
          {detail && (
            <details className="cx-l-alltiers">
              <summary>All five tiers and their requirements</summary>
              {data.all.map(({ t, checks }) => (
                <div key={t} className="cx-l-tierblock">
                  <div className="cx-l-subhead">
                    {TIER_INFO[t as TierId].name}
                    <span className="cx-muted">
                      {' '}
                      · {checks.filter((c) => c.met).length} of {checks.length}
                    </span>
                  </div>
                  <ul className="cx-l-reqs">
                    {checks.map((c, i) => (
                      <Requirement key={i} c={c} />
                    ))}
                  </ul>
                </div>
              ))}
            </details>
          )}
        </section>

        {/* ---------------------------- disciplines ---------------------------- */}
        <section className="cx-l-sec" aria-labelledby="cx-l-grid-h">
          <div className="cx-kicker" id="cx-l-grid-h">
            Disciplines, by level of demand
          </div>
          <div className="cx-l-gridwrap">
            <table className="cx-l-grid">
              <caption className="cx-sr">Evidence for each discipline at each level, from recognition to synthesis</caption>
              <thead>
                <tr>
                  <th scope="col" className="cx-l-dname">
                    <span className="cx-sr">Discipline</span>
                  </th>
                  {LEVELS.map((l) => (
                    <th key={l} scope="col" title={`${LEVEL_INFO[l].name}: ${LEVEL_INFO[l].blurb}`}>
                      <abbr title={LEVEL_INFO[l].name}>{detail ? LEVEL_INFO[l].name : ABBR[l]}</abbr>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DISCIPLINES.map((d) => {
                  const sum = data.summaries.find((x) => x.discipline === d)!;
                  return (
                    <tr key={d} className={sum.attempts ? '' : 'quiet'}>
                      <th scope="row" className="cx-l-dname" title={DISCIPLINE_INFO[d].blurb}>
                        {DISCIPLINE_INFO[d].name}
                      </th>
                      {LEVELS.map((l) => {
                        const c = st.cells[cellKey(d, l)];
                        const status = cellStatus(c);
                        const ctx = successContexts(c).length;
                        const ages = successAges(c).length;
                        const label = `${DISCIPLINE_INFO[d].name}, ${LEVEL_INFO[l].name}: ${STATUS_WORDS[status]}${c && c.n ? `; estimate ${pct(c.p)}; success in ${ctx} ${ctx === 1 ? 'situation' : 'situations'}${ages ? ` across ${ages} ${ages === 1 ? 'Age' : 'Ages'}` : ''}` : ''}`;
                        return (
                          <td key={l} title={label}>
                            <Pip status={status} />
                            <span className="cx-sr">{label}</span>
                            {detail && c && c.n > 0 && (
                              <span className="cx-l-cellnum" aria-hidden>
                                {pct(c.p)}
                                <br />
                                {ctx}×
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="cx-l-legend" aria-hidden>
            {(['attempted', 'emerging', 'developing', 'secure'] as CellStatus[]).map((s) => (
              <span key={s}>
                <Pip status={s} /> {STATUS_WORDS[s]}
              </span>
            ))}
          </div>
          {detail && (
            <p className="cx-muted cx-l-small">
              Percentages are the model&apos;s estimate that the capability is in place; × counts the distinct situations where you succeeded. &ldquo;Secure&rdquo; needs an estimate of 95% or more, success in at least three
              different situations, and at least two kinds of task. Repeating one task adds little.
            </p>
          )}
          <p className="cx-l-memory">
            You hold <b>{data.held}</b> {data.held === 1 ? 'thing' : 'things'} in memory; <b>{data.dueNow}</b> {data.dueNow === 1 ? 'is' : 'are'} ready to be recalled, and <b>{data.retained}</b> {data.retained === 1 ? 'has' : 'have'} lasted
            through spaced reviews.
          </p>
        </section>

        {/* ---------------------------- calibration ---------------------------- */}
        <section className="cx-l-sec" aria-labelledby="cx-l-cal-h">
          <div className="cx-kicker" id="cx-l-cal-h">
            How well your certainty tracks the evidence
          </div>
          {data.msgs.map((m, i) => (
            <p key={i} className={i === 0 ? 'cx-l-calmain' : ''}>
              {m}
            </p>
          ))}
          {detail && s.n >= MIN_POINTS && (
            <>
              <table className="cx-l-caltable">
                <caption className="cx-sr">Stated confidence against how often you were right</caption>
                <thead>
                  <tr>
                    <th scope="col">When you said</th>
                    <th scope="col">You were right</th>
                    <th scope="col">
                      <span className="cx-sr">Comparison</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {s.bins.map((b) => (
                    <tr key={b.lo}>
                      <td>about {pct(b.meanP)}</td>
                      <td>
                        {pct(b.hitRate)} ({Math.round(b.hitRate * b.n)} of {b.n})
                      </td>
                      <td>
                        <span className="cx-l-calbar" aria-hidden>
                          <span className="said" style={{ left: `${b.meanP * 100}%` }} />
                          <span className="was" style={{ width: `${b.hitRate * 100}%` }} />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="cx-muted cx-l-small">
                Brier score {s.brier.toFixed(3)} over {s.n} answers (0 is perfect; always saying 50% scores 0.25). Reliability {s.reliability.toFixed(3)} (lower is better), resolution {s.resolution.toFixed(3)} (higher is better).
                {data.cal.judgements.n > 0 && ` Certainty judgements: ${data.cal.judgements.exact} of ${data.cal.judgements.n} exactly defensible; average ${data.cal.judgements.bias >= 0 ? '+' : ''}${data.cal.judgements.bias.toFixed(2)} steps.`}
              </p>
            </>
          )}
        </section>

        {/* ------------------------- strengths & growth ------------------------ */}
        <section className="cx-l-sec cx-l-two" aria-label="Strengths and growth areas">
          <div>
            <div className="cx-kicker">Strengths</div>
            {strengths.length ? (
              <ul className="cx-l-list">
                {strengths.map((s) => (
                  <li key={s.discipline}>
                    <b>{DISCIPLINE_INFO[s.discipline].name}</b>
                    <span className="cx-muted"> · {s.secure ? `secure at ${LEVEL_INFO[s.secure].name.toLowerCase()}` : `shown at ${LEVEL_INFO[s.reached!].name.toLowerCase()}`}</span>
                    {detail && <div className="cx-l-small cx-muted">{DISCIPLINE_INFO[s.discipline].blurb}</div>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="cx-muted">Nothing shown yet. Your first investigation will start this list.</p>
            )}
          </div>
          <div>
            <div className="cx-kicker">Where to grow next</div>
            {growth.length ? (
              <ul className="cx-l-list">
                {growth.map((g) => (
                  <li key={g.d}>
                    <b>{DISCIPLINE_INFO[g.d].name}</b>
                    <span className="cx-muted"> · {LEVEL_INFO[g.level].name.toLowerCase()} · {lower(g.why)}</span>
                    {g.act && <div className="cx-l-next-act">Next: {g.act.text}</div>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="cx-muted">Play a chapter and the Ledger will suggest where to go next.</p>
            )}
          </div>
        </section>

        {/* ------------------------------ history ------------------------------ */}
        <section className="cx-l-sec" aria-labelledby="cx-l-hist-h">
          <div className="cx-kicker" id="cx-l-hist-h">
            Demonstrated work
          </div>
          {shownHistory.length ? (
            <ol className="cx-l-history">
              {shownHistory.map((h, i) => (
                <li key={i} className={`k-${h.kind}`}>
                  <span className="cx-l-hdate">{fmtDate(h.at)}</span>
                  <span>{h.text}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="cx-muted">Nothing yet. Each first success at a new level, each capability made secure and each tier reached will be written here.</p>
          )}
          {!detail && history.length > 5 && <p className="cx-muted cx-l-small">{history.length - 5} earlier entries in detail view.</p>}
        </section>

        <section className="cx-l-sec cx-l-prefs" aria-label="Preferences">
          <button className="cx-btn small" role="switch" aria-checked={offers} onClick={toggleOffers}>
            {offers ? '\u25cf' : '\u25cb'} &ldquo;This reminds you of&hellip;&rdquo; offers at natural pauses: {offers ? 'on' : 'off'}
          </button>
          <span className="cx-muted cx-l-small"> At most one every few minutes, never mid-exploration.</span>
        </section>
      </div>
    </Panel>
  );
}
