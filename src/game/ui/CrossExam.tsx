import { useMemo, useState } from 'react';
import { AGES } from '../content';
import type { Age, CrossExamChallenge, EvidenceCard, Look } from '../content/types';
import type { Game } from '../Game';
import { audio } from '../engine/audio';
import { paintPortrait } from '../engine/sprites';
import { hash, rng } from '../engine/rng';
import { EvidenceCardView } from './Casebook';
import { ageEvidence, hasCard } from './evidence';
import { useKeys } from './hooks';
import { burst, centreOf } from './juice';

function witnessUrl(c: CrossExamChallenge): string {
  const R = rng(hash(c.witness));
  const look: Look =
    c.witnessLook ||
    ({ skin: R.pick(['#f0c8a0', '#e0b48f', '#c89070', '#a87050', '#8a5a3a']), robe: '#3a2a4a', trim: '#e8dcc0', hair: '#2a1a10', hat: 'none', prop: 'none' } as Look);
  return paintPortrait(look).toCanvas().toDataURL();
}

/**
 * Cross-examination: read a testimony statement by statement. Press a
 * statement to probe it; present evidence that contradicts it. Find every
 * contradiction to win; presenting the wrong evidence costs credibility.
 */
export function CrossExam({ game, age, c, onSolved }: { game: Game; age: Age; c: CrossExamChallenge; onSolved: () => void }) {
  // Evidence the player holds: this Age's found cards plus every earlier Age's.
  const hand = useMemo<EvidenceCard[]>(
    () => AGES.filter((a) => a.num <= age.num).flatMap((a) => ageEvidence(a).filter((e) => hasCard(game, a, e.id))),
    [age, game],
  );
  const needed = c.statements.flatMap((s) => s.contradicts || []);
  const missing = useMemo(() => {
    const all = AGES.flatMap((a) => ageEvidence(a));
    return c.statements
      .filter((s) => s.contradicts?.length && !s.contradicts.some((id) => hand.some((h) => h.id === id)))
      .map((s) => all.find((e) => e.id === s.contradicts![0])?.title)
      .filter(Boolean) as string[];
  }, [c, hand]);
  const [i, setI] = useState(0);
  const [pressed, setPressed] = useState<Record<number, boolean>>({});
  const [broken, setBroken] = useState<Record<number, boolean>>({});
  const [picking, setPicking] = useState(false);
  const [hearts, setHearts] = useState(5);
  const [msg, setMsg] = useState<{ kind: 'right' | 'wrong' | 'neutral'; text: string } | null>(null);
  const [stamp, setStamp] = useState(false);
  const total = c.statements.filter((s) => s.contradicts?.length).length;
  const found = Object.keys(broken).length;
  const st = c.statements[i];
  const done = found >= total;

  const go = (d: number) => {
    setI((i + d + c.statements.length) % c.statements.length);
    setPicking(false);
    setMsg(null);
    audio.sfx('select');
  };

  const press = () => {
    setPressed({ ...pressed, [i]: true });
    setMsg({ kind: 'neutral', text: st.press });
    audio.sfx('page');
  };

  const present = (card: EvidenceCard, el?: Element | null) => {
    setPicking(false);
    if (st.contradicts?.includes(card.id) && !broken[i]) {
      const nb = { ...broken, [i]: true };
      setBroken(nb);
      setMsg({ kind: 'right', text: st.reveal || 'The evidence contradicts the statement.' });
      setStamp(true);
      window.setTimeout(() => setStamp(false), 1000);
      audio.sfx('correct');
      const [x, y] = centreOf(el);
      burst(x, y);
      if (Object.keys(nb).length >= total) {
        game.recordAnswer(`${c.title}-crossexam`, hearts === 5, c.skill);
      }
    } else {
      const h = hearts - 1;
      setHearts(h);
      audio.sfx('wrong');
      setMsg({
        kind: 'wrong',
        text: broken[i]
          ? 'You have already broken this statement. Look for another.'
          : st.contradicts?.length
            ? `“${card.title}” does not contradict this statement. Press it first: what exactly does it claim?`
            : 'This statement holds up — the evidence agrees with it, or does not touch it. Not every claim a biased source makes is false.',
      });
      if (h <= 0) {
        window.setTimeout(() => {
          setHearts(5);
          setMsg({ kind: 'neutral', text: 'You steady yourself and begin again. Press each statement and ask what the witness wanted the reader to believe.' });
        }, 1200);
      }
    }
  };

  useKeys(
    {
      ArrowLeft: () => go(-1),
      ArrowRight: () => go(1),
      p: () => !done && press(),
    },
    [i, done, pressed],
  );

  return (
    <div className="cx-duel">
      <div className="cx-duel-head">
        <img className="cx-duel-portrait" src={witnessUrl(c)} alt="" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <b className="cx-gold">{c.witness}</b>
            <span className="cx-muted" style={{ fontSize: 14 }}>
              Statement {i + 1} of {c.statements.length} · contradictions {found}/{total}
            </span>
          </div>
          <div className={`cx-bubble ${broken[i] ? 'cx-broken' : ''}`}>“{st.text}”</div>
        </div>
        <div className="cx-hearts" aria-label={`Credibility ${hearts} of 5`}>
          {[0, 1, 2, 3, 4].map((k) => (
            <span key={k} className={k < hearts ? 'on' : ''}>
              ◆
            </span>
          ))}
        </div>
      </div>
      {stamp && <div className="cx-stamp win">OBJECTION!</div>}
      {missing.length > 0 && !done && (
        <div className="cx-feedback neutral" style={{ marginLeft: 0 }}>
          Some evidence you need is still out in the world: {missing.join(', ')}. You can explore and come back.
        </div>
      )}
      {msg && (
        <div className={`cx-feedback ${msg.kind}`} style={{ marginLeft: 0 }}>
          {msg.text}
        </div>
      )}
      {done ? (
        <div style={{ marginTop: 10 }}>
          <div className="cx-title cx-gold">The testimony is broken.</div>
          <button className="cx-btn primary" style={{ marginTop: 10 }} onClick={onSolved} autoFocus>
            Close the examination
          </button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
            <button className="cx-btn" onClick={() => go(-1)} aria-label="Previous statement">
              ◀
            </button>
            <button className="cx-btn" onClick={() => go(1)} aria-label="Next statement">
              ▶
            </button>
            <button className="cx-btn" onClick={press}>
              Press <span className="cx-muted">P</span>
            </button>
            <button className="cx-btn primary" onClick={() => setPicking(!picking)} disabled={broken[i]}>
              {picking ? 'Put the evidence away' : 'Present evidence…'}
            </button>
          </div>
          {picking && (
            <div className="cx-ev-grid">
              {hand.map((card) => (
                <EvidenceCardView key={card.id} card={card} small onClick={() => present(card, document.activeElement)} />
              ))}
              {!hand.length && <p className="cx-muted">Your Casebook is empty. Complete stations to gather evidence.</p>}
            </div>
          )}
          <div className="cx-muted" style={{ fontSize: 13, marginTop: 8 }}>
            {needed.length ? 'Press statements to probe them; present evidence where the testimony breaks. Some statements are true.' : ''}
          </div>
        </>
      )}
    </div>
  );
}
