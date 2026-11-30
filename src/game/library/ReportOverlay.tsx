import { useEffect, useMemo, useState } from 'react';
import type { Game } from '../Game';
import type { ModuleOverlayProps } from '../ui/registry';
import { Panel } from '../ui/Shell';
import { audio } from '../engine/audio';
import { TYPE_LABEL } from './catalogue';
import { search } from './search';
import { download, fileStamp } from './doc';
import { outcomeMessage } from '../ui/download';
import { REPORT_NOTICE, reportsJson, validReport } from './reports';
import { uid, type Report, type Severity } from './state';
import { closeOrBack, openModule, useLibrary } from './nav';
import { resolveRef } from './refs';
import './library.css';

const SEVERITIES: { id: Severity; label: string }[] = [
  { id: 'minor', label: 'Minor (wording, spelling, a date format)' },
  {
    id: 'significant',
    label: 'Significant (a fact or attribution seems wrong)',
  },
  {
    id: 'serious',
    label: 'Serious (misleading, or harmful to the people described)',
  },
];

/** The reporting pane, shared by the Library's Reports room and the standalone `report` overlay. */
export function ReportsPane({ game, refRecord, onUsed, openRecord }: { game: Game; refRecord?: string | null; onUsed?: () => void; openRecord?: (id: string) => void }) {
  const { cat, lib, visible, save } = useLibrary(game);
  const [ref, setRef] = useState<string>('');
  const [findQ, setFindQ] = useState('');
  const [quote, setQuote] = useState('');
  const [problem, setProblem] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [evidence, setEvidence] = useState('');
  const [severity, setSeverity] = useState<Severity>('significant');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (refRecord) {
      setRef(refRecord);
      onUsed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refRecord]);

  const rec = ref ? cat.byId.get(ref) : undefined;
  const hits = useMemo(() => (findQ.trim().length > 1 ? search(cat, findQ, {}, { visible }).hits.slice(0, 8) : []), [cat, findQ, visible]);
  const passages = rec ? [rec.title, ...rec.sections.map((s) => s.text).filter(Boolean)] : [];

  const submit = () => {
    const err = validReport({ ref, problem });
    if (err) return setMsg(err);
    const r: Report = {
      id: uid('report'),
      ref,
      refTitle: rec?.title || ref,
      quote: quote.trim(),
      problem: problem.trim(),
      suggestion: suggestion.trim(),
      evidence: evidence.trim(),
      severity,
      created: Date.now(),
      status: 'pending historian review',
    };
    save((s) => {
      s.reports.unshift(r);
    });
    setQuote('');
    setProblem('');
    setSuggestion('');
    setEvidence('');
    setMsg('Report saved on this device. Export it to send to the maintainers.');
    audio.sfx('confirm');
  };

  const exportJson = () => {
    if (!lib.reports.length) return setMsg('No reports to export yet.');
    void download(`chronicle-reports-${fileStamp()}.json`, reportsJson(cat, lib.reports), 'application/json;charset=utf-8').then((o) =>
      setMsg(outcomeMessage(o, 'Exported as JSON.')),
    );
  };

  return (
    <>
      <div className="cx-split" style={{ paddingTop: 12 }}>
        <aside className="cx-cat-col" aria-label="Your reports">
          {lib.reports.map((r) => (
            <div key={r.id} className="cx-note-item" style={{ cursor: 'default' }}>
              <div className="t">{r.refTitle}</div>
              <div className="m">
                {r.severity} · {new Date(r.created).toISOString().slice(0, 10)} · historian review pending
              </div>
              <div style={{ fontSize: 14 }}>{r.problem}</div>
              <button
                className="cx-mini"
                style={{
                  color: '#2c2118',
                  borderColor: '#8a7457',
                  marginTop: 4,
                }}
                onClick={() =>
                  save((s) => {
                    s.reports = s.reports.filter((x) => x.id !== r.id);
                  })
                }
              >
                withdraw
              </button>
            </div>
          ))}
          {!lib.reports.length && (
            <p
              style={{
                fontFamily: 'var(--serif)',
                color: '#e3d5b5',
                fontSize: 15,
              }}
            >
              No reports yet. Thank you for reading closely.
            </p>
          )}
        </aside>
        <section className="cx-cat-col" aria-label="Report a suspected inaccuracy">
          <div className="cx-paper">
            <h3>Report a suspected inaccuracy</h3>
            <p className="hint">{REPORT_NOTICE}</p>
            <label htmlFor="cx-rp-find">Source or claim</label>
            {rec ? (
              <p style={{ margin: '2px 0 6px' }}>
                <b>{TYPE_LABEL[rec.type]}:</b>{' '}
                {openRecord ? (
                  <button className="cx-link" onClick={() => openRecord(rec.id)}>
                    {rec.title}
                  </button>
                ) : (
                  rec.title
                )}{' '}
                <button className="cx-mini" style={{ color: '#2c2118', borderColor: '#8a7457' }} onClick={() => setRef('')}>
                  change
                </button>
              </p>
            ) : (
              <>
                <input id="cx-rp-find" type="search" value={findQ} onChange={(e) => setFindQ(e.target.value)} placeholder="Search the catalogue for the source or claim…" />
                <div className="cx-links" style={{ marginTop: 6 }}>
                  {hits.map((h) => (
                    <button key={h.rec.id} className="cx-link" onClick={() => (setRef(h.rec.id), setFindQ(''))}>
                      {TYPE_LABEL[h.rec.type]}: {h.rec.title}
                    </button>
                  ))}
                </div>
              </>
            )}
            {rec && passages.length > 1 && (
              <>
                <label htmlFor="cx-rp-quote">The passage in question</label>
                <select id="cx-rp-quote" value={quote} onChange={(e) => setQuote(e.target.value)}>
                  <option value="">Choose a passage (optional)</option>
                  {passages.map((p, i) => (
                    <option key={i} value={p}>
                      {p.length > 110 ? `${p.slice(0, 107)}…` : p}
                    </option>
                  ))}
                </select>
              </>
            )}
            <label htmlFor="cx-rp-problem">What seems wrong</label>
            <textarea id="cx-rp-problem" value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="Say what you think is inaccurate, and why." rows={4} />
            <label htmlFor="cx-rp-sugg">Suggested correction (optional)</label>
            <textarea id="cx-rp-sugg" value={suggestion} onChange={(e) => setSuggestion(e.target.value)} rows={2} />
            <label htmlFor="cx-rp-ev">Your evidence (optional)</label>
            <input id="cx-rp-ev" type="text" value={evidence} onChange={(e) => setEvidence(e.target.value)} placeholder="A published work, page or archive reference" />
            <fieldset style={{ border: 'none', padding: 0, margin: '10px 0 0' }}>
              <legend
                style={{
                  fontFamily: "'Pixelify Sans', monospace",
                  fontSize: 12,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#5e4b37',
                }}
              >
                How serious
              </legend>
              <div className="cx-choice">
                {SEVERITIES.map((s) => (
                  <button key={s.id} aria-pressed={severity === s.id} onClick={() => setSeverity(s.id)}>
                    {s.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div style={{ marginTop: 12 }}>
              <button className="cx-brass" onClick={submit}>
                Save report
              </button>
            </div>
          </div>
        </section>
      </div>
      <div className="cx-foot-row">
        <span className="msg" aria-live="polite">
          {msg || `${lib.reports.length} report${lib.reports.length === 1 ? '' : 's'} on this device · historian review pending`}
        </span>
        <span className="spacer" />
        <button className="cx-brass quiet" onClick={exportJson}>
          Export reports (JSON)
        </button>
      </div>
    </>
  );
}

export function ReportOverlay({ game, done, props }: ModuleOverlayProps) {
  const initial = resolveRef(props) || null;
  return (
    <Panel kicker="The Archive · Reading Room" title="Report an inaccuracy" accent="#f2d58e" wide onClose={() => closeOrBack(game, done, props)}>
      <div className="cx-rp">
        <div className="cx-lib-tabs">
          <button className="cx-lib-tab on" aria-current="page" onClick={() => undefined}>
            Reports
          </button>
          <button className="cx-lib-tab" onClick={() => openModule(game, 'library', {}, props?.back as { id: string } | undefined)}>
            Go to the Library
          </button>
        </div>
        <ReportsPane game={game} refRecord={initial} />
      </div>
    </Panel>
  );
}
