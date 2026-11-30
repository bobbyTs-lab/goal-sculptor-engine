/**
 * inv-seminar: the Socratic seminar. The player opens with a position; each
 * round a scholar of the Archive objects, sometimes tabling new evidence; the
 * player answers in their own words (the replies carry no move labels, which
 * would give the answer away). Once they have answered, the seminar names the
 * reasoning move their reply made and explains it. Good answers can revise
 * the position, and the position bar shows it. Dismissing or restating is
 * never rewarded. Number keys choose a position or a reply.
 */
import { useMemo, useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import type { SeminarRound } from '../types';
import { shuffled, useKeys } from '../../ui/hooks';
import { audio } from '../../engine/audio';
import { gradeOf } from '../../state/save';
import { AuthLabel, CaseFile, DocSlip, Inv, MissingCase, Stamp, go, useInv } from './common';
import { speakerOf } from './cast';
import { PixelIcon } from './icons';
import { MOVE_META, UNREWARDED } from './meta';
import { SourceDocument } from './Source';
import { openBefore, questUi } from './store';

type Phase = 'brief' | 'open' | 'round' | 'report';
type Resp = SeminarRound['responses'][number];

function reaction(r: Resp): { word: string; tone: 'warm' | 'mixed' | 'cold'; icon: string } {
  if (UNREWARDED.includes(r.move) || r.quality === 0) return { word: 'The objection still stands.', tone: 'cold', icon: 'close' };
  if (r.quality === 2) return { word: 'The room leans in.', tone: 'warm', icon: 'star' };
  return { word: 'A few nods: the point is only half met.', tone: 'mixed', icon: 'quill' };
}

function Seminar({ inv }: { inv: Inv }) {
  const { ctl, q, game } = inv;
  const sem = q.seminar;
  const u = questUi(game, q.id);
  const sm = ctl.s.seminar;
  const [phase, setPhase] = useState<Phase>(sm?.done ? 'report' : sm ? 'round' : 'brief');
  const [reply, setReply] = useState<{ round: number; resp: Resp; revised: boolean } | null>(null);
  const [tabled, setTabled] = useState(false);
  const answered = new Set((sm?.moves || []).map((m) => m.round));
  const roundIdx = reply ? reply.round : sem.rounds.findIndex((_, i) => !answered.has(i));
  const round = roundIdx >= 0 ? sem.rounds[roundIdx] : undefined;
  const options = useMemo(() => (round ? shuffled(round.responses.map((r, i) => ({ r, i })), `${q.id}-sem-${roundIdx}`) : []), [round, q.id, roundIdx]);
  // A deterministic order, so a placard's place says nothing about its merit.
  const placards = useMemo(() => shuffled(sem.positions, `${q.id}-positions`), [sem.positions, q.id]);
  const posText = (id?: string) => sem.positions.find((p) => p.id === id)?.text || '';
  const trail = u.trail || [];

  const open = (pid: string) => {
    ctl.startSeminar(pid);
    u.trail = [{ position: pid, round: null }];
    game.persist();
    setReply(null);
    setPhase('round');
    audio.sfx('confirm');
  };

  const answer = (i: number) => {
    if (!round || reply) return;
    const before = ctl.s.seminar?.position;
    const r = ctl.respond(roundIdx, i);
    if (!r) return;
    const after = ctl.s.seminar?.position;
    const revised = !!r.revise && after !== before;
    if (revised) {
      u.trail = [...trail, { position: after!, round: roundIdx }];
      game.persist();
    }
    setReply({ round: roundIdx, resp: r, revised });
    setTabled(false);
    audio.sfx(reaction(r).tone === 'warm' ? 'confirm' : 'page');
  };

  const next = () => {
    setReply(null);
    if (ctl.s.seminar?.done) setPhase('report');
    audio.sfx('page');
  };

  // Number keys: choose a position when opening, or a reply in a round.
  const digit = (n: number) => () => {
    if (phase === 'open' && placards[n]) open(placards[n].id);
    else if (phase === 'round' && !reply && options[n]) answer(options[n].i);
  };
  useKeys(Object.fromEntries(Array.from({ length: 9 }, (_, n) => [String(n + 1), digit(n)])), [phase, reply, options, placards]);

  const positionBar = () =>
    sm ? (
      <div className="cx-posbar" aria-live="polite">
        <span className="cx-inv-kicker">
          <PixelIcon name="seal" /> Your position
        </span>
        <div className={`cx-pos-current ${reply?.revised ? 'revised' : ''}`} key={sm.position}>
          {posText(sm.position)}
        </div>
        {trail.length > 1 && (
          <ol className="cx-pos-trail" aria-label="Earlier positions">
            {trail.slice(0, -1).map((t, k) => (
              <li key={k}>
                <s>{posText(t.position)}</s>
                <span>revised in round {(trail[k + 1].round ?? 0) + 1}</span>
              </li>
            ))}
          </ol>
        )}
        <div className="cx-rounds" aria-label={`Round ${Math.min(sem.rounds.length, (sm.moves.length || 0) + (reply ? 0 : 1))} of ${sem.rounds.length}`}>
          {sem.rounds.map((_, i) => (
            <i key={i} className={answered.has(i) ? 'done' : i === roundIdx ? 'on' : ''} />
          ))}
        </div>
      </div>
    ) : null;

  const early = sm ? 0 : openBefore(ctl, 'seminar');
  let body: JSX.Element;
  if (phase === 'brief') {
    body = (
      <div className="cx-sem-brief">
        <div className="cx-inv-kicker">The question before the seminar</div>
        <h3 className="cx-sem-q">{sem.question}</h3>
        <div className="cx-iprose">
          {sem.briefing.map((b, i) => (
            <p key={i}>{b}</p>
          ))}
        </div>
        <h4 className="cx-ih3">
          <PixelIcon name="book" /> The reading list
        </h4>
        <ul className="cx-readings">
          {sem.scholars.map((s, i) => (
            <li key={i}>
              <span className="cx-reading-yr">{s.year}</span>
              <span>
                <b>{s.name}</b>, <cite>{s.work}</cite>
                <span className="cx-reading-pos">{s.position}</span>
              </span>
            </li>
          ))}
        </ul>
        {early > 0 && (
          <p className="cx-inv-sem-early" role="note">
            <PixelIcon name="journal" /> The scholars expect you to have gathered the evidence first: {early === 1 ? 'one line of inquiry is' : `${early} lines of inquiry are`} still open in your journal. You may take your seat now, or come back when {early === 1 ? 'it is' : 'they are'} done.
          </p>
        )}
        <button className="cx-ibtn primary" ref={(el) => el?.focus({ preventScroll: true })} onClick={() => setPhase('open')}>
          <PixelIcon name="seminar" /> Take your seat
        </button>
      </div>
    );
  } else if (phase === 'open') {
    body = (
      <div className="cx-sem-open">
        <div className="cx-inv-kicker">Open the seminar</div>
        <h3 className="cx-sem-q">{sem.question}</h3>
        <p className="cx-imuted">Choose the position you will defend. You may revise it as the objections come.</p>
        <div className="cx-placards" role="group" aria-label="Positions">
          {placards.map((p, n) => (
            <button key={p.id} className="cx-placard" onClick={() => open(p.id)} aria-keyshortcuts={String(n + 1)}>
              <kbd aria-hidden>{n + 1}</kbd>
              <span>{p.text}</span>
            </button>
          ))}
        </div>
      </div>
    );
  } else if (phase === 'round' && round) {
    const sp = speakerOf(q, round.by);
    const ev = round.evidence ? ctl.source(round.evidence) : undefined;
    body = (
      <div className="cx-sem-round">
        {positionBar()}
        <div className="cx-objection">
          <figure className="cx-scholar-port">
            {sp.portrait ? <img src={sp.portrait} alt="" className="cx-px" /> : <div className="cx-px empty" />}
            <figcaption>
              <b>{sp.name}</b>
              {sp.role && <span>{sp.role}</span>}
            </figcaption>
          </figure>
          <div className="cx-speech">
            <div className="cx-inv-kicker">Objection · round {roundIdx + 1}</div>
            <p>{round.objection}</p>
            {ev && (
              <div className="cx-tabled">
                <DocSlip
                  src={ev}
                  onClick={() => setTabled(!tabled)}
                  label={`${tabled ? 'Put away' : 'Read'} the tabled evidence: ${ev.title}`}
                  aside={<span className="cx-slip-shown">{tabled ? 'put away' : 'tabled · read it'}</span>}
                />
                {tabled && (
                  <div className="cx-tabled-doc">
                    <AuthLabel src={ev} />
                    <SourceDocument src={ev} compact />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {!reply ? (
          <div className="cx-moves" role="group" aria-label="Your answer">
            <div className="cx-inv-kicker">Your answer: choose a reply</div>
            {options.map(({ r, i }, n) => (
              <button key={i} className="cx-move cx-inv-reply-choice" onClick={() => answer(i)} aria-keyshortcuts={String(n + 1)}>
                <kbd aria-hidden>{n + 1}</kbd>
                <span className="cx-move-text">{r.text}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="cx-reply" aria-live="polite">
            <div className="cx-reply-you">
              <span className="cx-inv-kicker">You answered</span>
              <span>{reply.resp.text}</span>
            </div>
            <div className="cx-inv-move-reveal">
              <span className="cx-inv-kicker">The move your reply made</span>
              <p>
                <b className="cx-move-tag">{MOVE_META[reply.resp.move].label}</b>
                <span className="cx-sr">: </span> {MOVE_META[reply.resp.move].gloss}
              </p>
            </div>
            <div className="cx-speech reply">
              <div className="cx-inv-kicker">{sp.name} replies</div>
              <p>{reply.resp.reply}</p>
            </div>
            <div className={`cx-reaction ${reaction(reply.resp).tone}`}>
              <PixelIcon name={reaction(reply.resp).icon} /> {reaction(reply.resp).word}
              {reply.revised && (
                <span className="cx-revised-note">
                  <PixelIcon name="quill" /> Your position shifts.
                </span>
              )}
            </div>
            <button className="cx-ibtn primary" ref={(el) => el?.focus({ preventScroll: true })} onClick={next}>
              {ctl.s.seminar?.done ? 'Close the seminar' : 'Next objection'} <kbd>Enter</kbd>
            </button>
          </div>
        )}
      </div>
    );
  } else {
    const rep = ctl.seminarReport();
    const moves = sm?.moves.slice().sort((a, b) => a.round - b.round) || [];
    body = (
      <div className="cx-sem-report">
        <article className="cx-minutes">
          <header>
            <div className="cx-inv-kicker">Minutes of the seminar</div>
            <h3 className="cx-sem-q">{sem.question}</h3>
          </header>
          <div className="cx-minutes-grade" aria-label={`Grade ${gradeOf(rep.score)}`}>
            <span className="cx-grade-letter">{gradeOf(rep.score)}</span>
            <span className="cx-imuted">strength of argument {Math.round(rep.score * 100)}%</span>
          </div>
          <section>
            <h4 className="cx-ih3">Final position</h4>
            <p className="cx-iprose">{rep.position}</p>
            {trail.length > 1 && <p className="cx-imuted">You revised your position {trail.length - 1 === 1 ? 'once' : `${trail.length - 1} times`} during the seminar.</p>}
          </section>
          <section>
            <h4 className="cx-ih3">The chair's notes</h4>
            <ul className="cx-notes">
              {rep.notes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
              {!rep.notes.length && <li>The chair records no particular strengths or faults.</li>}
            </ul>
          </section>
          <section>
            <h4 className="cx-ih3">The record</h4>
            <ol className="cx-movelog">
              {moves.map((m) => {
                const rd = sem.rounds[m.round];
                const resp = rd?.responses.find((x) => x.move === m.move && x.quality === m.quality);
                const sp = speakerOf(q, rd?.by || '');
                const re = resp ? reaction(resp) : null;
                return (
                  <li key={m.round}>
                    <span className="cx-movelog-who">{sp.name}</span>
                    <span className="cx-move-tag">{MOVE_META[m.move].label}</span>
                    {re && (
                      <span className={`cx-reaction small ${re.tone}`}>
                        <PixelIcon name={re.icon} /> {re.word}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
          {sem.synthesis.length > 0 && (
            <section>
              <h4 className="cx-ih3">What the seminar established</h4>
              <div className="cx-iprose">
                {sem.synthesis.map((s, i) => (
                  <p key={i}>{s}</p>
                ))}
              </div>
            </section>
          )}
          <div className="cx-minutes-seal">
            <Stamp tone="red" still={inv.calm}>
              Minuted
            </Stamp>
          </div>
        </article>
        <div className="cx-sem-actions">
          <button className="cx-ibtn ghost" onClick={() => setPhase('open')}>
            Sit the seminar again
          </button>
          {!ctl.s.transfer?.done && (
            <button className="cx-ibtn primary" onClick={() => go(inv, 'inv-transfer')}>
              <PixelIcon name="transfer" /> On to the held-out document
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <CaseFile inv={inv} section="inv-seminar" title={sem.title} kicker="The seminar room" className="cx-seminar-file">
      <div className="cx-seminar">{body}</div>
    </CaseFile>
  );
}

export function SeminarOverlay(p: ModuleOverlayProps) {
  const inv = useInv(p);
  return inv ? <Seminar inv={inv} /> : <MissingCase p={p} />;
}
