/**
 * inv-report: case closed. A typed report to the Archive with margin grades:
 * deductions, calibration, seminar, transfer and board precision; the
 * epilogue; and the Archive's stamp.
 */
import { useEffect, useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import { gradeOf } from '../../state/save';
import { finishInvestigation } from '../session';
import { audio } from '../../engine/audio';
import { CaseFile, Inv, MissingCase, Stamp, go, useInv } from './common';
import { speakerOf } from './cast';
import { readerName } from './store';
import { PixelIcon } from './icons';

const pct = (x: number) => `${Math.round(x * 100)}%`;

function Report({ inv }: { inv: Inv }) {
  const { ctl, q, game } = inv;
  const r = ctl.report();
  const sem = ctl.seminarReport();
  const tr = ctl.transferReport();
  const complete = !!ctl.s.seminar?.done && !!ctl.s.transfer?.done;
  const [fresh] = useState(() => complete && !ctl.s.finished);
  useEffect(() => {
    if (complete && !ctl.s.finished) {
      finishInvestigation(game, q.id);
      audio.sfx('unlock');
    }
  }, [complete, ctl, game, q.id]);

  const solved = q.deductions.filter((d) => ctl.s.solved.includes(d.id));
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const rows: { label: string; score: number; text: JSX.Element; open?: () => void; review: string }[] = [
    {
      label: 'Deductions',
      score: r.deductions,
      text: (
        <>
          {solved.length} of {q.deductions.length} solved.
          {q.deductions.length > 0 && (
            <ul className="cx-rep-list">
              {q.deductions.map((d) => (
                <li key={d.id} className={ctl.s.solved.includes(d.id) ? 'ok' : ''}>
                  <PixelIcon name={ctl.s.solved.includes(d.id) ? 'check' : 'question'} /> {d.title}
                </li>
              ))}
            </ul>
          )}
        </>
      ),
      open: () => go(inv, 'inv-deduce'),
      review: 'Review the deductions',
    },
    {
      label: 'Calibration',
      score: r.calibration,
      text: <>Conclusions stated with {pct(r.calibration)} calibration: claiming what the evidence bears, no more and no less.</>,
      open: () => go(inv, 'inv-judge'),
      review: 'Review the conclusions',
    },
    {
      label: 'Seminar',
      score: r.seminar,
      text: ctl.s.seminar ? (
        <>
          Argued with {pct(r.seminar)} strength. Final position: <i>{sem.position}</i>
        </>
      ) : (
        <>Not yet held.</>
      ),
      open: ctl.s.seminar ? () => go(inv, 'inv-seminar') : undefined,
      review: 'Review the seminar',
    },
    {
      label: 'Transfer',
      score: r.transfer,
      text: ctl.s.transfer?.done ? (
        <>
          A held-out document judged with {pct(tr.calibration)} calibration, and {tr.stepBest ? 'the best next step chosen' : 'a weaker next step chosen'}. The two count equally.
        </>
      ) : (
        <>Not yet attempted.</>
      ),
      open: ctl.s.transfer ? () => go(inv, 'inv-transfer') : undefined,
      review: 'Review the transfer task',
    },
    {
      label: 'Evidence board',
      score: r.boardPrecision,
      text: (
        <>
          {r.board.found} of {r.board.possible} threads found; {ctl.s.wrongLinks} loose {ctl.s.wrongLinks === 1 ? 'thread' : 'threads'} discarded ({pct(r.boardPrecision)} precision).
        </>
      ),
      open: () => go(inv, 'inv-board'),
      review: 'Review the evidence board',
    },
  ];
  const name = readerName(game);

  return (
    <CaseFile inv={inv} section="inv-report" title={complete ? 'Case closed' : 'Case report'} kicker={`Report to the Archive · ${q.title}`}>
      <div className="cx-report">
        <article className="cx-memo">
          <header className="cx-memo-head">
            <div className="cx-memo-crest" aria-hidden>
              <PixelIcon name="lamp" size="2.2em" />
            </div>
            <div>
              <div className="cx-memo-from">The Archive · Reading Room</div>
              <h3 className="cx-memo-title">Report on an investigation</h3>
            </div>
          </header>
          <dl className="cx-memo-fields">
            <div>
              <dt>Case</dt>
              <dd>{q.title}</dd>
            </div>
            <div>
              <dt>Place</dt>
              <dd>{q.setting}</dd>
            </div>
            <div>
              <dt>Reader</dt>
              <dd>{name || 'New reader of the Archive'}</dd>
            </div>
            <div>
              <dt>Filed</dt>
              <dd>{today}</dd>
            </div>
          </dl>
          <ol className="cx-memo-rows">
            {rows.map((row) => (
              <li key={row.label}>
                <h4 className="cx-memo-label">{row.label}</h4>
                <div className="cx-memo-text">
                  <div className="cx-inv-memo-line">{row.text}</div>{' '}
                  {row.open && (
                    <button className="cx-linkbtn" onClick={row.open} aria-label={row.review}>
                      review
                    </button>
                  )}
                </div>
                <div className="cx-inv-grade-cell">
                  <span className="cx-sr">Grade: </span>
                  <span className="cx-margin-grade">{gradeOf(row.score)}</span>
                  <span className="cx-sr">, </span>
                  <span className="cx-inv-grade-pct">{pct(row.score)}</span>
                </div>
              </li>
            ))}
          </ol>
          {q.epilogue.length > 0 && (
            <section className="cx-epilogue" aria-label="Epilogue">
              <h4 className="cx-ih3">Epilogue</h4>
              {q.epilogue.map((l, i) => {
                const sp = speakerOf(q, l.who);
                return (
                  <p key={i} className={`who-${sp.kind}`}>
                    {sp.portrait && <img src={sp.portrait} alt="" className="cx-px mini" />}
                    <span>
                      {sp.name && <b>{sp.name}: </b>}
                      {l.text}
                    </span>
                  </p>
                );
              })}
            </section>
          )}
          <div className="cx-archive-stamp">
            {complete ? (
              <Stamp tone="red" still={!fresh || inv.calm}>
                Archived
              </Stamp>
            ) : (
              <p className="cx-imuted">
                The Archive files a case once its seminar and its transfer task are done.{' '}
                {!ctl.s.seminar?.done && (
                  <button className="cx-linkbtn" onClick={() => go(inv, 'inv-seminar')}>
                    Go to the seminar
                  </button>
                )}
                {ctl.s.seminar?.done && !ctl.s.transfer?.done && (
                  <button className="cx-linkbtn" onClick={() => go(inv, 'inv-transfer')}>
                    Go to the transfer task
                  </button>
                )}
              </p>
            )}
          </div>
        </article>
        <div className="cx-report-foot">
          <button className="cx-ibtn primary" onClick={() => inv.done(complete)}>
            Return to the reconstruction
          </button>
        </div>
      </div>
    </CaseFile>
  );
}

export function ReportOverlay(p: ModuleOverlayProps) {
  const inv = useInv(p);
  return inv ? <Report inv={inv} /> : <MissingCase p={p} />;
}
