/**
 * inv-transfer: a held-out document the player has never seen. Read it with
 * its catalogue card, judge statements about it with calibrated certainty,
 * choose the historian's best next step, then see the report.
 */
import { useMemo, useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import { shuffled } from '../../ui/hooks';
import { audio } from '../../engine/audio';
import { AuthLabel, CalibrationNote, CaseFile, Inv, Ladder, MissingCase, Stamp, go, useInv } from './common';
import { PixelIcon } from './icons';
import { calibrationOffset } from './meta';
import { CatalogueCard, Probes, SourceDocument } from './Source';
import { CalibrationSummary } from './Judge';

type Stage = 'read' | 'judge' | 'step' | 'report';
const STAGES: { id: Stage; label: string }[] = [
  { id: 'read', label: 'Read' },
  { id: 'judge', label: 'Judge' },
  { id: 'step', label: 'Next step' },
  { id: 'report', label: 'Report' },
];

function Transfer({ inv }: { inv: Inv }) {
  const { ctl, q } = inv;
  const t = q.transfer;
  const st = ctl.s.transfer;
  const done = !!st?.done && st.step !== null;
  const [stage, setStage] = useState<Stage>(done ? 'report' : 'read');
  const [pick, setPick] = useState<number | null>(null);
  const steps = useMemo(() => shuffled(t.nextStep.map((s, i) => ({ ...s, i })), `${q.id}-transfer`), [t, q.id]);
  const certainty = st?.certainty || {};
  const left = t.judgements.filter((j) => !certainty[j.id]).length;
  const at = STAGES.findIndex((s) => s.id === stage);

  const file = () => {
    if (pick === null) return;
    ctl.setTransferStep(pick);
    audio.sfx('confirm');
    setStage('report');
  };

  let task: JSX.Element;
  if (stage === 'read')
    task = (
      <div className="cx-tr-task">
        <h3 className="cx-ih3">
          <PixelIcon name="transfer" /> A document you have never seen
        </h3>
        <p className="cx-iprose">Nothing in this case file mentions it. Use the method: who made it, when, for whom and why; what it could know; what it cannot tell you.</p>
        <Probes inv={inv} src={t.source} />
        <button className="cx-ibtn primary" onClick={() => setStage('judge')}>
          I have read it: judge it
        </button>
      </div>
    );
  else if (stage === 'judge')
    task = (
      <div className="cx-tr-task">
        <h3 className="cx-ih3">
          <PixelIcon name="judge" /> How sure can you be?
        </h3>
        <ol className="cx-judgements">
          {t.judgements.map((j, i) => (
            <li key={j.id} className="cx-judgement">
              <div className="cx-judgement-head">
                <span className="cx-judgement-n">{i + 1}</span>
                <p className="cx-judgement-text">{j.statement}</p>
              </div>
              <Ladder
                name={`t-${j.id}`}
                label={`How certain: ${j.statement}`}
                value={certainty[j.id]}
                onPick={(c) => {
                  ctl.setTransferCertainty(j.id, c);
                  audio.sfx('select');
                }}
              />
            </li>
          ))}
        </ol>
        <div className="cx-judge-foot">
          <span className="cx-imuted">{left ? `${left} still to judge.` : 'Now choose what a historian should do next.'}</span>
          <button className="cx-ibtn primary" disabled={left > 0} onClick={() => setStage('step')}>
            Choose the next step
          </button>
        </div>
      </div>
    );
  else if (stage === 'step')
    task = (
      <div className="cx-tr-task">
        <h3 className="cx-ih3">
          <PixelIcon name="quill" /> What should a historian do next?
        </h3>
        <div className="cx-steps-pick" role="radiogroup" aria-label="Best next step">
          {steps.map((s) => (
            <label key={s.i} className={`cx-steppick ${pick === s.i ? 'on' : ''}`}>
              <input type="radio" name="tr-step" checked={pick === s.i} onChange={() => setPick(s.i)} />
              <span className="cx-box" aria-hidden>
                {pick === s.i && <PixelIcon name="check" />}
              </span>
              <span>{s.text}</span>
            </label>
          ))}
        </div>
        <div className="cx-judge-foot">
          <button className="cx-ibtn ghost" onClick={() => setStage('judge')}>
            Back to the judgements
          </button>
          <button className="cx-ibtn primary" disabled={pick === null} onClick={file}>
            <PixelIcon name="seal" /> File your judgement
          </button>
        </div>
      </div>
    );
  else {
    const rep = ctl.transferReport();
    const chosen = st?.step != null ? t.nextStep[st.step] : undefined;
    const best = t.nextStep.find((s) => s.best);
    task = (
      <div className="cx-tr-task">
        <div className="cx-tr-head">
          <h3 className="cx-ih3">
            <PixelIcon name="report" /> Your report on the document
          </h3>
          <Stamp tone="ink" still={inv.calm}>
            Filed
          </Stamp>
        </div>
        <CalibrationSummary offs={t.judgements.map((j) => calibrationOffset(certainty[j.id], j.accept))} score={rep.calibration} />
        <ol className="cx-judgements">
          {t.judgements.map((j, i) => (
            <li key={j.id} className="cx-judgement">
              <div className="cx-judgement-head">
                <span className="cx-judgement-n">{i + 1}</span>
                <p className="cx-judgement-text">{j.statement}</p>
              </div>
              <Ladder name={`tr-${j.id}`} label={`Your call: ${j.statement}`} value={certainty[j.id]} locked accept={j.accept} />
              <CalibrationNote pick={certainty[j.id]} accept={j.accept} why={j.why} />
            </li>
          ))}
        </ol>
        <section className={`cx-tr-step ${rep.stepBest ? 'best' : ''}`}>
          <h4 className="cx-ih3">The next step you chose</h4>
          {chosen && (
            <p className="cx-iprose">
              <PixelIcon name={rep.stepBest ? 'check' : 'quill'} /> <b>{chosen.text}</b> {chosen.feedback}
            </p>
          )}
          {!rep.stepBest && best && (
            <p className="cx-iprose">
              <PixelIcon name="star" /> A stronger step: <b>{best.text}</b> {best.feedback}
            </p>
          )}
        </section>
        <div className="cx-judge-foot">
          <button className="cx-ibtn primary" onClick={() => go(inv, 'inv-report')}>
            <PixelIcon name="report" /> Read the case report
          </button>
        </div>
      </div>
    );
  }

  return (
    <CaseFile inv={inv} section="inv-transfer" title={t.title} kicker="Transfer · a held-out document">
      <div className="cx-transfer">
        <div className="cx-tr-doc">
          <div className="cx-desk">
            <SourceDocument src={t.source} />
          </div>
          <AuthLabel src={t.source} />
          <CatalogueCard src={t.source} />
        </div>
        <div className="cx-tr-side">
          <ol className="cx-stepper" aria-label="Progress">
            {STAGES.map((s, i) => (
              <li key={s.id} className={i < at ? 'done' : i === at ? 'on' : ''} aria-current={i === at ? 'step' : undefined}>
                <span>{i + 1}</span> {s.label}
              </li>
            ))}
          </ol>
          {task}
        </div>
      </div>
    </CaseFile>
  );
}

export function TransferOverlay(p: ModuleOverlayProps) {
  const inv = useInv(p);
  return inv ? <Transfer inv={inv} /> : <MissingCase p={p} />;
}
