import { useMemo, useRef, useState } from 'react';
import { AGES } from '../content';
import type { Age, DebateStation, DuelRound, EvidenceCard, Look } from '../content/types';
import type { Game } from '../Game';
import { roman } from '../Game';
import { SCENES } from '../world/scenes';
import { audio } from '../engine/audio';
import { paintPortrait } from '../engine/sprites';
import { hash, rng } from '../engine/rng';
import { Panel } from './Shell';
import { shuffled, useKeys } from './hooks';
import { aiError, useSample } from './ai';
import { ageEvidence, hasCard } from './evidence';
import { burst, centreOf } from './juice';

const KIND_LABEL: Record<EvidenceCard['kind'], string> = {
  artefact: 'Artefact',
  text: 'Text',
  data: 'Data',
  testimony: 'Testimony',
  scholarship: 'Scholarship',
  site: 'Site',
};

export function EvidenceCardView({ card, onClick, state, small, index }: { card: EvidenceCard; onClick?: () => void; state?: 'ok' | 'bad' | 'dim' | ''; small?: boolean; index?: number }) {
  const body = (
    <>
      <div className="cx-ev-top">
        <span className="cx-tag">{KIND_LABEL[card.kind]}</span>
        {index !== undefined && <span className="cx-key">{index + 1}</span>}
      </div>
      <div className="cx-ev-title">{card.title}</div>
      <div className="cx-ev-origin">{card.origin}</div>
      <div className={`cx-ev-text ${small ? 'small' : ''}`}>{card.text}</div>
      {!small && <div className="cx-ev-caveat">Limits: {card.caveat}</div>}
    </>
  );
  if (onClick)
    return (
      <button className={`cx-ev ${state || ''}`} onClick={onClick} disabled={state === 'dim'} title={small ? `${card.text}\n\nLimits: ${card.caveat}` : undefined}>
        {body}
      </button>
    );
  return <div className={`cx-ev ${state || ''}`}>{body}</div>;
}

export function CasebookOverlay({ game, done }: { game: Game; done: (c: boolean) => void }) {
  const total = AGES.reduce((n, a) => n + ageEvidence(a).length, 0);
  const have = AGES.reduce((n, a) => n + ageEvidence(a).filter((e) => hasCard(game, a, e.id)).length, 0);
  return (
    <Panel wide accent="#ffd8a0" kicker={`${have} of ${total} pieces of evidence`} title="The Casebook" onClose={() => done(true)}>
      <p className="cx-muted" style={{ marginTop: 0 }}>
        Every station you complete adds evidence here. At each Historian's Gate you will need it: scholars make claims, and you answer them with the right evidence.
      </p>
      {AGES.map((a) => {
        const cards = ageEvidence(a);
        if (!cards.length) return null;
        return (
          <div key={a.id} style={{ marginBottom: 14 }}>
            <div className="cx-kicker" style={{ color: SCENES[a.scene].ui }}>
              Age {roman(a.num)} · {a.title}
            </div>
            <div className="cx-ev-grid">
              {cards.map((c) =>
                hasCard(game, a, c.id) ? (
                  <EvidenceCardView key={c.id} card={c} />
                ) : (
                  <div key={c.id} className="cx-ev locked">
                    <div className="cx-ev-title">Not yet found</div>
                    <div className="cx-ev-origin">Complete more of Age {roman(a.num)}</div>
                  </div>
                ),
              )}
            </div>
          </div>
        );
      })}
    </Panel>
  );
}

/** A generic pixel avatar for a named scholar (not a likeness). */
function scholarLook(name: string, year: number): Look {
  const R = rng(hash(name));
  const skins = ['#f0c8a0', '#e0b48f', '#c89070', '#a87050', '#8a5a3a', '#6b4026'];
  const robes = ['#2f3a5a', '#3a2a4a', '#2a4a42', '#4a3a2a', '#3a3a44'];
  const hair = ['#1a1210', '#3a2418', '#5a3a22', '#8a6a40', '#2a1a10'];
  return { skin: R.pick(skins), robe: R.pick(robes), trim: '#e8dcc0', hair: R.pick(hair), hat: 'none', prop: 'none', elder: year < 1975 || R.chance(0.3) };
}

const portraitCache = new Map<string, string>();
function portraitUrl(name: string, year: number): string {
  const k = name + year;
  let u = portraitCache.get(k);
  if (!u) {
    u = paintPortrait(scholarLook(name, year)).toCanvas().toDataURL();
    portraitCache.set(k, u);
  }
  return u;
}

/**
 * The evidence duel: each round a scholar makes a claim; the player presents
 * the Casebook card that rebuts or supports it. Three marks of credibility.
 */
export function DuelView({ game, age, station, onWon, onRound }: { game: Game; age: Age; station: DebateStation; onWon: () => void; onRound?: (firstTry: boolean) => void }) {
  const rounds: DuelRound[] = station.duel || [];
  // The Gate opens only when every station is done, so the whole Age's evidence is in hand.
  const hand = useMemo(() => shuffled(ageEvidence(age), station.id + 'hand'), [age, station]);
  const [ri, setRi] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [losses, setLosses] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [won, setWon] = useState<string | null>(null);
  const [stamp, setStamp] = useState<'win' | 'miss' | null>(null);
  const [hinted, setHinted] = useState<string[]>([]);
  const stampRef = useRef<HTMLDivElement>(null);
  const r = rounds[ri];
  const year = station.scholars.find((s) => s.name === r?.scholar)?.year ?? 2000;
  const finished = ri >= rounds.length;
  const out = hearts <= 0;

  const present = (c: EvidenceCard, el?: Element | null) => {
    if (won || out || finished) return;
    if (r.accept.includes(c.id)) {
      setWon(c.id);
      onRound?.(tried.length === 0 && losses === 0);
      setStamp('win');
      audio.sfx('correct');
      const [x, y] = centreOf(el);
      burst(x, y);
      if (!tried.length) game.recordAnswer(`${station.id}-duel-${ri}`, true, 'argument');
    } else {
      if (!tried.length) game.recordAnswer(`${station.id}-duel-${ri}`, false, 'argument');
      setTried([...tried, c.id]);
      setHearts(hearts - 1);
      setStamp('miss');
      audio.sfx('wrong');
    }
    window.setTimeout(() => setStamp(null), 900);
  };

  const next = () => {
    setWon(null);
    setTried([]);
    setHinted([]);
    setLosses(0);
    setHearts(3);
    if (ri + 1 >= rounds.length) {
      setRi(ri + 1);
      audio.sfx('unlock');
    } else setRi(ri + 1);
  };

  const hint = () => {
    if (game.save.insight < 20) return;
    game.save.insight -= 20;
    game.persist();
    const wrong = hand.filter((c) => !r.accept.includes(c.id) && !tried.includes(c.id) && !hinted.includes(c.id));
    setHinted([...hinted, ...shuffled(wrong, String(Date.now())).slice(0, Math.max(1, Math.ceil(wrong.length / 2))).map((c) => c.id)]);
    audio.sfx('select');
  };

  useKeys(
    Object.fromEntries(
      Array.from({ length: 9 }, (_, i) => [
        String(i + 1),
        () => {
          const c = hand[i];
          if (c && !tried.includes(c.id) && !hinted.includes(c.id)) present(c, document.querySelectorAll('.cx-duel .cx-ev')[i]);
        },
      ]),
    ),
    [hand, tried, hinted, ri, won, hearts],
  );

  if (!rounds.length) return null;

  if (finished) {
    return (
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <div className="cx-title cx-gold">The duel is yours.</div>
        <p className="cx-muted">
          You answered every claim with evidence. That is the move examiners test: not what you believe, but what you can show — and what your evidence cannot show.
        </p>
        <button className="cx-btn primary" onClick={onWon} autoFocus>
          Face the committee's questions →
        </button>
      </div>
    );
  }

  return (
    <div className="cx-duel">
      <div className="cx-duel-head">
        <img className="cx-duel-portrait" src={portraitUrl(r.scholar, year)} alt="" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <b className="cx-gold">{r.scholar}</b>
            <span className={`cx-tag ${r.mode === 'rebut' ? 'rebut' : 'support'}`}>{r.mode === 'rebut' ? 'Rebut this' : 'Support this'}</span>
            <span className="cx-muted" style={{ fontSize: 14 }}>
              Round {ri + 1} of {rounds.length}
            </span>
          </div>
          <div className="cx-bubble">“{r.claim}”</div>
        </div>
        <div className="cx-hearts" aria-label={`Credibility ${hearts} of 3`}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={i < hearts ? 'on' : ''}>
              ◆
            </span>
          ))}
        </div>
      </div>
      <div className="cx-muted" style={{ fontSize: 13, margin: '2px 0 8px' }}>
        Claims paraphrase each scholar's published position.
      </div>
      {stamp && (
        <div ref={stampRef} className={`cx-stamp ${stamp}`}>
          {stamp === 'win' ? (r.mode === 'rebut' ? 'COUNTERED!' : 'CORROBORATED!') : 'NOT CONVINCING'}
        </div>
      )}
      {won ? (
        <div>
          <div className="cx-feedback right" style={{ marginLeft: 0 }}>
            {r.win}
          </div>
          {r.accept.length > 1 && (
            <div className="cx-muted" style={{ fontSize: 14 }}>
              Also strong: {r.accept.filter((id) => id !== won).map((id) => hand.find((c) => c.id === id)?.title).filter(Boolean).join(', ')}.
            </div>
          )}
          <button className="cx-btn primary" style={{ marginTop: 10 }} onClick={next} autoFocus>
            {ri + 1 >= rounds.length ? 'Close the duel' : 'Next claim →'}
          </button>
        </div>
      ) : out ? (
        <div>
          <div className="cx-feedback wrong" style={{ marginLeft: 0 }}>
            The committee has lost confidence in this line of argument. Reread the claim — is it asking you to undermine it or to back it up? — and look at what each card can and cannot show.
          </div>
          {losses >= 1 && (
            <div className="cx-feedback neutral" style={{ marginLeft: 0 }}>
              The strongest answer was: {r.accept.map((id) => hand.find((c) => c.id === id)?.title).join(', ')}. {r.win}
            </div>
          )}
          <button
            className="cx-btn primary"
            style={{ marginTop: 10 }}
            onClick={() => {
              setLosses(losses + 1);
              setHearts(3);
              setTried([]);
              if (losses >= 1) {
                onRound?.(false);
                next();
              }
            }}
          >
            {losses >= 1 ? 'Continue' : 'Regain your composure and try again'}
          </button>
        </div>
      ) : (
        <>
          {tried.length > 0 && (
            <div className="cx-feedback wrong" style={{ marginLeft: 0 }}>
              {r.miss}
            </div>
          )}
          <div className="cx-ev-grid">
            {hand.map((c, i) => (
              <EvidenceCardView
                key={c.id}
                card={c}
                small
                index={i < 9 ? i : undefined}
                state={tried.includes(c.id) ? 'bad' : hinted.includes(c.id) ? 'dim' : ''}
                onClick={() => present(c, document.activeElement)}
              />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 10, flexWrap: 'wrap' }}>
            <span className="cx-muted" style={{ fontSize: 14 }}>
              Present the evidence that {r.mode === 'rebut' ? 'undermines' : 'supports'} the claim — or press its number.
            </span>
            <button className="cx-btn small" onClick={hint} disabled={game.save.insight < 20} style={{ marginLeft: 'auto' }}>
              Minerva's hint · 20 insight
            </button>
          </div>
        </>
      )}
    </div>
  );
}

interface Grade {
  thesis: number;
  evidence: number;
  historiography: number;
  nuance: number;
  strengths: string;
  improve: string;
  model: string;
}

const CRITERIA: [keyof Grade, string][] = [
  ['thesis', 'Thesis'],
  ['evidence', 'Evidence'],
  ['historiography', 'Historiography'],
  ['nuance', 'Nuance'],
];

/** Write your own position and have it examined (needs the Claude viewer). */
export function EssayStep({ game, station, onDone }: { game: Game; station: DebateStation; onDone: () => void }) {
  const sample = useSample();
  const prev = game.save.essays[station.id];
  const [text, setText] = useState(prev?.text || '');
  const [grade, setGrade] = useState<Grade | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  if (sample === null) return <p className="cx-muted">Summoning the examiners…</p>;
  if (sample === false) return <SelfAssessedEssay game={game} station={station} onDone={onDone} />;

  const submit = async () => {
    setBusy(true);
    setNote('');
    const scholars = station.scholars.map((s) => `- ${s.name} (${s.year}), ${s.work}: ${s.position}`).join('\n');
    const prompt = `You are an examiner on a history PhD qualifying committee. Assess a candidate's short written answer to a debate question. Be rigorous, fair and encouraging. Do not invent sources or quotations; if the candidate cites something you cannot vouch for, say so.

Debate: ${station.title} — ${station.question}
Positions in the historiography:
${scholars}

Candidate's answer:
"""${text.slice(0, 4000)}"""

Score each criterion from 0 to 3:
- thesis: a clear, specific, arguable position that answers the question
- evidence: specific, accurate evidence used to support it
- historiography: engages the named interpretations accurately and fairly
- nuance: acknowledges counter-evidence, limits of the evidence, or scope

Reply with only JSON of this shape:
{"thesis":0,"evidence":0,"historiography":0,"nuance":0,"strengths":"one or two sentences","improve":"one or two sentences naming the single most valuable revision","model":"a two- or three-sentence example of a stronger thesis for this question"}`;
    try {
      const g = await sample.json<Grade>(prompt);
      const clamp = (n: unknown) => Math.max(0, Math.min(3, Math.round(Number(n) || 0)));
      const clean: Grade = {
        thesis: clamp(g.thesis),
        evidence: clamp(g.evidence),
        historiography: clamp(g.historiography),
        nuance: clamp(g.nuance),
        strengths: String(g.strengths || ''),
        improve: String(g.improve || ''),
        model: String(g.model || ''),
      };
      setGrade(clean);
      const score = clean.thesis + clean.evidence + clean.historiography + clean.nuance;
      const first = !game.save.essays[station.id];
      game.save.essays[station.id] = { text, score, feedback: clean.improve, at: Date.now() };
      if (first) game.save.insight += score * 5;
      game.persist();
      audio.sfx(score >= 8 ? 'correct' : 'confirm');
      if (score >= 8) burst();
    } catch (e) {
      setNote(aiError(e));
    } finally {
      setBusy(false);
    }
  };

  const total = grade ? grade.thesis + grade.evidence + grade.historiography + grade.nuance : 0;

  return (
    <div>
      <p className="cx-prompt" style={{ fontSize: 19 }}>{station.question}</p>
      <p className="cx-muted" style={{ marginTop: 0 }}>
        Take a position in 80–200 words. State a thesis, use evidence from your Casebook, name the historians you agree and disagree with, and say what your evidence cannot show. An examiner will score it.
      </p>
      <textarea
        id="cx-essay"
        className="cx-input cx-essay"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={7}
        placeholder="My argument is that…"
        disabled={busy}
        aria-label="Your written argument"
      />
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 8, flexWrap: 'wrap' }}>
        <span className="cx-muted" style={{ fontSize: 14 }}>{words} words</span>
        {grade && (
          <button className="cx-btn" onClick={onDone} style={{ marginLeft: 'auto' }}>
            Continue
          </button>
        )}
        <button className="cx-btn primary" onClick={submit} disabled={busy || words < 30}>
          {busy ? 'The committee is reading…' : grade ? 'Revise and resubmit' : 'Submit to the committee'}
        </button>
      </div>
      {note && <div className="cx-feedback wrong" style={{ marginLeft: 0 }}>{note}</div>}
      {grade && (
        <div className="cx-grade" aria-live="polite">
          <div className="cx-kicker">Committee's assessment · {total}/12</div>
          {CRITERIA.map(([k, label]) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '130px 1fr 34px', gap: 10, alignItems: 'center', margin: '4px 0' }}>
              <span>{label}</span>
              <div className="cx-bar">
                <div style={{ width: `${((grade[k] as number) / 3) * 100}%` }} />
              </div>
              <span className="cx-gold">{grade[k] as number}/3</span>
            </div>
          ))}
          <p><b className="cx-gold">Strengths.</b> {grade.strengths}</p>
          <p><b className="cx-gold">Revise.</b> {grade.improve}</p>
          <p><b className="cx-gold">A stronger thesis might read:</b> <i>{grade.model}</i></p>
          <p className="cx-muted" style={{ fontSize: 13 }}>Assessment written by Claude acting as an examiner. Treat it as a sharp seminar comment, not a final verdict.</p>
        </div>
      )}
    </div>
  );
}

const SELF_CHECKS: [string, string][] = [
  ['thesis', 'I state a clear, specific position that someone could disagree with.'],
  ['evidence', 'I use at least two specific pieces of evidence from my Casebook.'],
  ['historiography', 'I name at least one historian I agree with and one I argue against, and represent them fairly.'],
  ['nuance', 'I say what my evidence cannot show, or where my argument stops.'],
];

/** Writing is required everywhere; without an AI examiner, the learner assesses it against the same rubric. */
function SelfAssessedEssay({ game, station, onDone }: { game: Game; station: DebateStation; onDone: () => void }) {
  const prev = game.save.essays[station.id];
  const [text, setText] = useState(prev?.text || '');
  const [submitted, setSubmitted] = useState(false);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const finish = () => {
    const met = Object.values(checks).filter(Boolean).length;
    game.save.essays[station.id] = { text, score: met * 3, feedback: 'Self-assessed against the rubric.', at: Date.now() };
    game.persist();
    audio.sfx('confirm');
    onDone();
  };
  return (
    <div>
      <p className="cx-prompt" style={{ fontSize: 19 }}>{station.question}</p>
      <p className="cx-muted" style={{ marginTop: 0 }}>
        Take a position in at least 40 words: a thesis, evidence from your Casebook, the historians you agree and disagree with, and what your evidence cannot show. Writing the
        argument yourself is the point; nobody grades it here, so you will check it against the committee's rubric.
      </p>
      <textarea id="cx-essay-self" className="cx-input cx-essay" rows={7} value={text} onChange={(e) => setText(e.target.value)} placeholder="My argument is that…" disabled={submitted} aria-label="Your written argument" />
      {!submitted ? (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 8 }}>
          <span className="cx-muted" style={{ fontSize: 14 }}>{words} words</span>
          <button className="cx-btn primary" style={{ marginLeft: 'auto' }} disabled={words < 40} onClick={() => (setSubmitted(true), audio.sfx('page'))}>
            Check it against the rubric
          </button>
        </div>
      ) : (
        <div className="cx-grade">
          <div className="cx-kicker">The committee's rubric · tick only what your draft really does</div>
          {SELF_CHECKS.map(([k, label]) => (
            <label key={k} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', margin: '6px 0' }}>
              <input type="checkbox" checked={!!checks[k]} onChange={(e) => setChecks({ ...checks, [k]: e.target.checked })} />
              <span>{label}</span>
            </label>
          ))}
          <div className="cx-kicker" style={{ marginTop: 10 }}>Compare with where the field stands</div>
          {station.synthesis.map((p, i) => (
            <p key={i} className="cx-prose" style={{ fontSize: 16 }}>
              {p}
            </p>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button className="cx-btn" onClick={() => setSubmitted(false)}>
              Revise my draft
            </button>
            <button className="cx-btn primary" style={{ marginLeft: 'auto' }} onClick={finish}>
              Keep this version
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
