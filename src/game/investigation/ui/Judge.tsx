/**
 * inv-judge: calibrated conclusions. Each statement is placed on a five-step
 * ladder from "established" to "unsupported by the evidence". After the
 * player commits, each shows where the evidence sits and why.
 */
import { useEffect, useRef, useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import { audio } from '../../engine/audio';
import { gradeOf } from '../../state/save';
import { commitJudgements } from '../session';
import { CalibrationNote, CaseFile, Inv, Ladder, MissingCase, Stamp, useInv } from './common';
import { PixelIcon } from './icons';
import { calibrationOffset } from './meta';
import { questUi } from './store';

export function CalibrationSummary({ offs, score, stamp }: { offs: (number | null)[]; score: number; stamp?: React.ReactNode }) {
  const over = offs.filter((o) => o !== null && o > 0).length;
  const under = offs.filter((o) => o !== null && o < 0).length;
  const ok = offs.filter((o) => o === 0).length;
  const pct = Math.round(score * 100);
  // One grade scale everywhere (the case report uses the same letters).
  const grade = gradeOf(score);
  const word = { A: 'Finely judged', B: 'Well judged', C: 'Uneven' }[grade] || 'Poorly calibrated';
  return (
    <div className="cx-calsum">
      <div className="cx-calsum-score">
        <span className="cx-calsum-word">{word}</span>
        <span className="cx-calsum-pct">
          calibration {pct}% · grade {grade}
        </span>
      </div>
      <div className="cx-calsum-tally">
        <span>
          <PixelIcon name="check" /> {ok} calibrated
        </span>
        <span>
          <PixelIcon name="back" /> {under} under-confident
        </span>
        <span>
          <PixelIcon name="star" /> {over} over-confident
        </span>
      </div>
      {stamp && <div className="cx-calsum-stamp">{stamp}</div>}
      <p className="cx-imuted">Full credit for a defensible level, half for one step away. Over- and under-confidence count alike.</p>
    </div>
  );
}

function Judge({ inv }: { inv: Inv }) {
  const { ctl, q, game } = inv;
  const u = questUi(game, q.id);
  const [committed, setCommitted] = useState(!!u.judged);
  const [justNow, setJustNow] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const js = q.judgements;
  const left = js.filter((j) => !ctl.s.certainty[j.id]).length;
  const scored = ctl.scoreJudgements();

  useEffect(() => {
    if (justNow && top.current) top.current.scrollTop = 0;
  }, [justNow]);

  const commit = () => {
    u.judged = true;
    game.persist();
    commitJudgements(game, q.id);
    setCommitted(true);
    setJustNow(true);
    audio.sfx('confirm');
  };

  return (
    <CaseFile inv={inv} section="inv-judge" title="Conclusions">
      <div className="cx-judge" ref={top}>
        <header className="cx-judge-intro">
          <p className="cx-iprose">
            Say how sure the evidence lets you be. A historian earns trust by claiming exactly as much as the sources bear: no more, and no less.
          </p>
          {committed && (
            <CalibrationSummary
              offs={js.map((j) => calibrationOffset(ctl.s.certainty[j.id], j.accept))}
              score={scored.score}
              stamp={
                <Stamp tone="ink" still={!justNow || inv.calm}>
                  Committed
                </Stamp>
              }
            />
          )}
        </header>
        <ol className="cx-judgements">
          {js.map((j, i) => (
            <li key={j.id} className="cx-judgement">
              <div className="cx-judgement-head">
                <span className="cx-judgement-n">{i + 1}</span>
                <p className="cx-judgement-text">{j.statement}</p>
              </div>
              <Ladder
                name={`j-${j.id}`}
                label={`How certain: ${j.statement}`}
                value={ctl.s.certainty[j.id]}
                onPick={(c) => {
                  ctl.setCertainty(j.id, c);
                  audio.sfx('select');
                }}
                locked={committed}
                accept={committed ? j.accept : undefined}
              />
              {committed && <CalibrationNote pick={ctl.s.certainty[j.id]} accept={j.accept} why={j.why} />}
            </li>
          ))}
        </ol>
        {!committed && (
          <div className="cx-judge-foot">
            <span className="cx-imuted">{left ? `${left} still to judge.` : 'Once committed, your conclusions are filed and cannot be changed.'}</span>
            <button className="cx-ibtn primary" disabled={left > 0} onClick={commit}>
              <PixelIcon name="seal" /> Commit your conclusions
            </button>
          </div>
        )}
      </div>
    </CaseFile>
  );
}

export function JudgeOverlay(p: ModuleOverlayProps) {
  const inv = useInv(p);
  return inv ? <Judge inv={inv} /> : <MissingCase p={p} />;
}
