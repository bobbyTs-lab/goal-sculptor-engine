import { useState } from 'react';
import type { ArchiveChallenge } from '../content/types';
import type { Game } from '../Game';
import { audio } from '../engine/audio';
import { burst, centreOf } from './juice';

type Ref = { f: number; s: number; i: number };
const key = (r: Ref) => `${r.f}.${r.s}.${r.i}`;

/**
 * Archive search: records are kept by the body that created them, not by
 * subject. Read the finding aid, reason about who would have recorded what,
 * and spend a few call slips on the files that can answer the question.
 */
export function Archive({ game, c, id, onSolved }: { game: Game; c: ArchiveChallenge; id: string; onSolved: () => void }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [slips, setSlips] = useState(c.slips);
  const [visit, setVisit] = useState(1);
  const [delivered, setDelivered] = useState<Ref[]>([]);
  const [latest, setLatest] = useState<string | null>(null);
  const item = (r: Ref) => c.fonds[r.f].series[r.s].items[r.i];
  const found = delivered.filter((r) => item(r).useful).length;
  const done = found >= c.need;
  const closed = !done && slips <= 0;

  const toggle = (k: string) => {
    setOpen({ ...open, [k]: !open[k] });
    audio.sfx('select');
  };

  const request = (r: Ref, el?: Element | null) => {
    if (done || closed || delivered.some((d) => key(d) === key(r))) return;
    const nd = [...delivered, r];
    setDelivered(nd);
    setSlips(slips - 1);
    setLatest(key(r));
    const it = item(r);
    audio.sfx(it.useful ? 'correct' : 'page');
    if (it.useful) {
      const [x, y] = centreOf(el);
      burst(x, y);
    }
    if (nd.filter((d) => item(d).useful).length >= c.need) {
      game.recordAnswer(`${id}-archive`, visit === 1, c.skill);
      audio.sfx('discover');
    }
  };

  const tomorrow = () => {
    setSlips(c.slips);
    setVisit(visit + 1);
    audio.sfx('page');
  };

  return (
    <div className="cx-arch">
      <div className="cx-arch-desk">
        <div className="cx-kicker">Research question</div>
        <div className="cx-title" style={{ fontSize: 20 }}>{c.question}</div>
        <div className="cx-muted" style={{ fontSize: 13, marginTop: 4 }}>{c.archive}</div>
        <div className="cx-arch-slips" aria-label={`${slips} call slips left`}>
          {Array.from({ length: c.slips }, (_, i) => (
            <span key={i} className={i < slips ? 'on' : ''} />
          ))}
          <span className="cx-muted" style={{ fontSize: 13 }}>
            {slips} call slip{slips === 1 ? '' : 's'} · visit {visit} · found {found}/{c.need}
          </span>
        </div>
      </div>
      <div className="cx-arch-cols">
        <div className="cx-arch-aid" aria-label="Finding aid">
          <div className="cx-muted" style={{ fontSize: 13, marginBottom: 6 }}>
            The catalogue is arranged by who made the records. Ask: which body would have written this down, and why?
          </div>
          {c.fonds.map((f, fi) => {
            const fk = `f${fi}`;
            return (
              <div key={fk} className="cx-arch-fonds">
                <button className="cx-arch-node" aria-expanded={!!open[fk]} onClick={() => toggle(fk)}>
                  <span className="cx-arch-caret">{open[fk] ? '▾' : '▸'}</span> <b>{f.name}</b>
                </button>
                {open[fk] && (
                  <div className="cx-arch-inner">
                    <div className="cx-arch-note">{f.creator}</div>
                    {f.series.map((s, si) => {
                      const sk = `${fk}s${si}`;
                      return (
                        <div key={sk}>
                          <button className="cx-arch-node" aria-expanded={!!open[sk]} onClick={() => toggle(sk)}>
                            <span className="cx-arch-caret">{open[sk] ? '▾' : '▸'}</span> {s.name}
                          </button>
                          {open[sk] && (
                            <div className="cx-arch-inner">
                              <div className="cx-arch-note">{s.scope}</div>
                              {s.items.map((it, ii) => {
                                const r = { f: fi, s: si, i: ii };
                                const got = delivered.some((d) => key(d) === key(r));
                                return (
                                  <div key={ii} className={`cx-arch-item ${got ? (it.useful ? 'useful' : 'dud') : ''}`}>
                                    <span>
                                      {it.title} <span className="cx-muted">· {it.dates}</span>
                                    </span>
                                    <button
                                      className="cx-btn"
                                      disabled={got || done || closed}
                                      onClick={(e) => request(r, e.currentTarget)}
                                    >
                                      {got ? 'Delivered' : 'Request'}
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="cx-arch-tray" aria-live="polite">
          <div className="cx-kicker">Delivered to your desk</div>
          {!delivered.length && <p className="cx-muted">Nothing yet. Fill in a call slip from the finding aid.</p>}
          {[...delivered].reverse().map((r) => {
            const it = item(r);
            return (
              <div key={key(r)} className={`cx-arch-doc ${latest === key(r) ? 'new' : ''}`}>
                <div>
                  <b>{it.title}</b> <span className="cx-muted">· {c.fonds[r.f].name}</span>
                </div>
                <p style={{ margin: '4px 0' }}>{it.reveals}</p>
                <div className={`cx-feedback ${it.useful ? 'right' : 'wrong'}`} style={{ marginLeft: 0 }}>
                  {it.useful ? 'This answers part of your question. ' : 'Not what you need. '}
                  {it.why}
                </div>
              </div>
            );
          })}
          {closed && (
            <div className="cx-feedback neutral" style={{ marginLeft: 0 }}>
              The reading room closes for the day. Think again about who would have recorded what you need.
              <div>
                <button className="cx-btn primary" style={{ marginTop: 8 }} onClick={tomorrow} autoFocus>
                  Return tomorrow
                </button>
              </div>
            </div>
          )}
          {done && (
            <button className="cx-btn primary" style={{ marginTop: 10 }} onClick={onSolved} autoFocus>
              Write up your notes
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
