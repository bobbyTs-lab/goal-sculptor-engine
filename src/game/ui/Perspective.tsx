import { useMemo, useState } from 'react';
import type { PerspectiveChallenge } from '../content/types';
import type { Game } from '../Game';
import { audio } from '../engine/audio';
import { shuffled, useKeys } from './hooks';
import { burst, centreOf } from './juice';
import { portraitFor } from './portraits';

type Judgement = number | 'agree' | 'unknown';

/**
 * Perspective shift: hear one event from each witness, then judge, point by
 * point, who was placed to know, where independent accounts corroborate,
 * and where the sources cannot settle the matter. Finish by choosing the
 * reconstruction that respects all of those judgements.
 */
export function Perspective({ game, c, id, onSolved }: { game: Game; c: PerspectiveChallenge; id: string; onSolved: () => void }) {
  const [tab, setTab] = useState(0);
  const [heard, setHeard] = useState<Set<number>>(() => new Set([0]));
  const [k, setK] = useState(0); // current point
  const [wrong, setWrong] = useState<Record<number, Judgement[]>>({});
  const [msg, setMsg] = useState<{ kind: 'right' | 'wrong'; text: string } | null>(null);
  const [settled, setSettled] = useState<Record<number, boolean>>({});
  const [picked, setPicked] = useState<number[]>([]);
  const recon = useMemo(() => shuffled(c.reconstructions.map((o, i) => ({ ...o, i })), id + 'recon'), [c, id]);
  const allHeard = heard.size >= c.witnesses.length;
  const reconciling = k >= c.points.length;
  const reconDone = picked.some((i) => c.reconstructions[i].correct);
  const p = c.points[Math.min(k, c.points.length - 1)];

  const listen = (i: number) => {
    setTab(i);
    if (!heard.has(i)) setHeard(new Set([...heard, i]));
    audio.sfx('page');
  };

  const judge = (j: Judgement, el?: Element | null) => {
    if (reconciling || settled[k] || !allHeard) return;
    if (j === p.answer) {
      setSettled({ ...settled, [k]: true });
      game.recordAnswer(`${id}-p${k}`, !wrong[k]?.length, c.skill);
      setMsg({ kind: 'right', text: p.why });
      audio.sfx('correct');
      const [x, y] = centreOf(el);
      burst(x, y);
    } else {
      setWrong({ ...wrong, [k]: [...(wrong[k] || []), j] });
      setMsg({ kind: 'wrong', text: p.miss });
      audio.sfx('wrong');
    }
  };

  const next = () => {
    setK(k + 1);
    setMsg(null);
    audio.sfx('select');
  };

  const choose = (i: number) => {
    if (reconDone || picked.includes(i)) return;
    const ok = !!c.reconstructions[i].correct;
    if (!picked.length) game.recordAnswer(`${id}-recon`, ok, c.skill);
    setPicked([...picked, i]);
    audio.sfx(ok ? 'correct' : 'wrong');
    if (ok) burst();
  };

  useKeys(
    Object.fromEntries(c.witnesses.map((_, i) => [String(i + 1), () => (!allHeard || reconciling ? listen(i) : judge(i))])),
    [heard, k, settled, wrong, allHeard, reconciling],
  );

  const label = (j: Judgement) => (typeof j === 'number' ? c.witnesses[j].name : j === 'agree' ? 'They corroborate' : 'Cannot be settled');
  const w = c.witnesses[tab];

  return (
    <div className="cx-persp">
      <div className="cx-kicker">{c.event}</div>
      <div className="cx-persp-tabs" role="tablist" aria-label="Witnesses">
        {c.witnesses.map((wi, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={tab === i}
            className={`cx-persp-tab ${tab === i ? 'on' : ''} ${heard.has(i) ? 'heard' : ''}`}
            onClick={() => listen(i)}
          >
            <img src={portraitFor(wi.name, wi.look)} alt="" />
            <span>{wi.name}</span>
            {!heard.has(i) && <span className="cx-persp-new">new</span>}
          </button>
        ))}
      </div>
      <div className="cx-persp-account" role="tabpanel">
        <div className="cx-muted" style={{ fontSize: 14 }}>{w.role}</div>
        <div className="cx-bubble">{w.isParaphrase ? w.account : `“${w.account}”`}</div>
        {w.isParaphrase && <div className="cx-muted" style={{ fontSize: 12 }}>Paraphrased, not a verbatim quotation.</div>}
      </div>

      {!allHeard ? (
        <p className="cx-muted">Hear every witness before you judge. {c.witnesses.length - heard.size} still to hear.</p>
      ) : !reconciling ? (
        <div className="cx-persp-point">
          <div className="cx-persp-progress" aria-label={`Point ${k + 1} of ${c.points.length}`}>
            {c.points.map((_, i) => (
              <span key={i} className={settled[i] ? 'done' : i === k ? 'on' : ''} />
            ))}
          </div>
          <div className="cx-title" style={{ fontSize: 20 }}>
            {k + 1}. {p.question}
          </div>
          <p className="cx-muted" style={{ fontSize: 14, margin: '2px 0 8px' }}>
            Who was best placed to know? Or do independent accounts agree? Or can these sources not settle it?
          </p>
          <div className="cx-persp-judge">
            {[...c.witnesses.map((_, i) => i as Judgement), 'agree' as Judgement, 'unknown' as Judgement].map((j) => {
              const bad = wrong[k]?.includes(j);
              const good = settled[k] && j === p.answer;
              return (
                <button
                  key={String(j)}
                  className={`cx-btn cx-option ${bad ? 'wrong' : ''} ${good ? 'right' : ''}`}
                  disabled={bad || settled[k]}
                  onClick={(e) => judge(j, e.currentTarget)}
                >
                  {typeof j === 'number' && <span className="cx-muted">{j + 1} · </span>}
                  {label(j)}
                </button>
              );
            })}
          </div>
          {msg && (
            <div className={`cx-feedback ${msg.kind}`} style={{ marginLeft: 0 }} aria-live="polite">
              {msg.text}
            </div>
          )}
          {settled[k] && (
            <button className="cx-btn primary" style={{ marginTop: 8 }} onClick={next} autoFocus>
              {k < c.points.length - 1 ? 'Next point ▸' : 'Reconcile the accounts ▸'}
            </button>
          )}
        </div>
      ) : (
        <div className="cx-persp-recon">
          <div className="cx-title" style={{ fontSize: 20, marginTop: 8 }}>
            Now reconcile them. Which reconstruction is best?
          </div>
          {recon.map((o) => {
            const was = picked.includes(o.i);
            return (
              <div key={o.i}>
                <button
                  className={`cx-btn cx-option ${was ? (o.correct ? 'right' : 'wrong') : ''}`}
                  disabled={was || reconDone}
                  onClick={() => choose(o.i)}
                >
                  {o.text}
                </button>
                {was && <div className={`cx-feedback ${o.correct ? 'right' : 'wrong'}`}>{o.feedback}</div>}
              </div>
            );
          })}
          {reconDone && (
            <button className="cx-btn primary" style={{ marginTop: 10 }} onClick={onSolved} autoFocus>
              Close the inquiry
            </button>
          )}
        </div>
      )}
    </div>
  );
}
