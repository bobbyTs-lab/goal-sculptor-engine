/**
 * inv-talk: a conversation. A lamplit pixel portrait, the speaker's name with
 * a composite marker, typed lines, a topic list that marks what is unheard,
 * and "Present evidence…" to put a known source in front of them.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ModuleOverlayProps } from '../../ui/registry';
import type { Character, DialogueLine } from '../types';
import { useKeys } from '../../ui/hooks';
import { audio } from '../../engine/audio';
import { DocSlip, Inv, MissingCase, Moments, Scrim, Stamp, leave, useInv, useTypewriter } from './common';
import { safePortrait, speakerOf } from './cast';
import { PixelIcon } from './icons';
import { questUi } from './store';

type Tone = 'greeting' | 'topic' | 'present' | 'shrug';

function CompositeMark({ composite }: { composite?: boolean }) {
  if (composite === undefined) return null;
  return composite ? (
    <span className="cx-compmark" title="An imagined composite of attested types, not a historical individual.">
      <PixelIcon name="quill" /> composite character
    </span>
  ) : (
    <span className="cx-compmark real" title="A historical person.">
      <PixelIcon name="seal" /> historical person
    </span>
  );
}

function Talk({ inv, c }: { inv: Inv; c: Character }) {
  const { ctl, q, game } = inv;
  const [script, setScript] = useState<{ lines: DialogueLine[]; i: number; tone: Tone } | null>(() =>
    c.greeting.length ? { lines: c.greeting, i: 0, tone: 'greeting' } : null,
  );
  const [last, setLast] = useState<{ line: DialogueLine; tone: Tone } | null>(null);
  const [tray, setTray] = useState(false);
  const [flash, setFlash] = useState(0);
  const blocking = useRef(false);
  const boxRef = useRef<HTMLButtonElement>(null);
  const portrait = useMemo(() => safePortrait(c.name, c.look), [c]);

  // Remember who the player has met (for the journal).
  useEffect(() => {
    const u = questUi(game, q.id);
    if (!u.met.includes(c.id)) {
      u.met.push(c.id);
      game.persist();
    }
  }, [game, q.id, c.id]);

  const line = script ? script.lines[script.i] : last?.line;
  const tone = script ? script.tone : last?.tone;
  const sp = speakerOf(q, line?.who || c.id);
  const tw = useTypewriter(line?.text || '', game.save.settings.textSpeed || 45, inv.calm || !script);
  const speaking = !!script;
  const topics = ctl.topicsFor(c.id);
  const known = ctl.knownSources();

  useEffect(() => {
    if (tray) document.querySelector<HTMLElement>('.cx-tray .cx-slip')?.focus();
    else if (speaking) boxRef.current?.focus();
    // After a conversation, land on something new rather than a topic already heard,
    // so pressing Enter again does not simply replay it.
    else (document.querySelector<HTMLElement>('.cx-topic.new') || document.querySelector<HTMLElement>('.cx-talk-actions .cx-ibtn:not(:disabled)'))?.focus();
  }, [speaking, tray]);

  // The "presented" stamp is a moment, not a state.
  useEffect(() => {
    if (!flash) return;
    const t = window.setTimeout(() => setFlash(0), 1300);
    return () => window.clearTimeout(t);
  }, [flash]);

  const play = (lines: DialogueLine[], t: Tone) => {
    if (!lines.length) return;
    setScript({ lines, i: 0, tone: t });
  };

  const advance = () => {
    if (!script) return;
    if (!tw.done) return tw.finish();
    if (script.i < script.lines.length - 1) {
      setScript({ ...script, i: script.i + 1 });
      audio.sfx('blip');
    } else {
      setLast({ line: script.lines[script.i], tone: script.tone });
      setScript(null);
      audio.sfx('select');
    }
  };

  const ask = (id: string) => {
    const lines = ctl.ask(c.id, id);
    audio.sfx('confirm');
    play(lines, 'topic');
  };

  const present = (sourceId: string) => {
    setTray(false);
    const r = ctl.present(c.id, sourceId);
    if (r.relevant) {
      audio.sfx('discover');
      setFlash((f) => f + 1);
    } else audio.sfx('cancel');
    play(r.lines, r.relevant ? 'present' : 'shrug');
  };

  useKeys(
    {
      Escape: () => {
        if (blocking.current) return;
        if (tray) return setTray(false);
        leave(inv);
      },
      ...Object.fromEntries(topics.slice(0, 9).map((t, i) => [String(i + 1), () => !speaking && !tray && ask(t.id)])),
      p: () => !speaking && known.length && setTray(true),
    },
    [topics, speaking, tray, known.length],
  );

  const presentedKey = (sid: string) => ctl.s.topicsSeen.includes(`${c.id}:present:${sid}`);
  const otherSpeaker = sp.kind !== 'character' || sp.character?.id !== c.id;

  return (
    <Scrim inv={inv} className="cx-talk-scrim">
      <div className="cx-talk" role="dialog" aria-modal="true" aria-label={`Conversation with ${c.name}`}>
        <div className="cx-talk-stage">
          <figure className={`cx-talk-portrait ${otherSpeaker && speaking ? 'dim' : ''} ${speaking && !otherSpeaker ? 'talking' : ''}`}>
            <div className="cx-arch">
              <div className="cx-arch-glow" aria-hidden />
              {portrait ? <img src={portrait} alt={`Portrait of ${c.name}`} className="cx-px" /> : <div className="cx-px empty" />}
            </div>
            <figcaption className="cx-nameplate">
              <span className="nm">{c.name}</span>
              <span className="role">{c.role}</span>
              <CompositeMark composite={c.composite} />
            </figcaption>
          </figure>

          <section className={`cx-talk-topics ${speaking ? 'muted' : ''}`} aria-label="Ask about">
            <h3 className="cx-ih3">Ask about</h3>
            <ul>
              {topics.map((t, i) => (
                <li key={t.id}>
                  <button
                    className={`cx-topic ${t.seen ? 'seen' : 'new'}`}
                    disabled={speaking}
                    onClick={() => ask(t.id)}
                    aria-label={`${t.label}${t.seen ? ', already heard' : ', not yet heard'}`}
                  >
                    <kbd>{i < 9 ? i + 1 : ''}</kbd>
                    <span className="cx-topic-label">{t.label}</span>
                    {t.seen ? (
                      <span className="cx-topic-state heard">
                        <PixelIcon name="check" /> heard
                      </span>
                    ) : (
                      <span className="cx-topic-state new">
                        <i className="cx-wax" aria-hidden /> new
                      </span>
                    )}
                  </button>
                </li>
              ))}
              {!topics.length && <li className="cx-imuted">Nothing more to ask for now.</li>}
            </ul>
            <div className="cx-talk-actions">
              <button className="cx-ibtn primary" disabled={speaking || !known.length} onClick={() => setTray(true)} aria-keyshortcuts="p">
                <PixelIcon name="letter" /> Present evidence… <kbd>P</kbd>
              </button>
              <button className="cx-ibtn ghost" onClick={() => leave(inv)}>
                Take your leave <kbd>Esc</kbd>
              </button>
            </div>
          </section>
        </div>

        <button
          ref={boxRef}
          className={`cx-talk-box tone-${tone || 'topic'} who-${sp.kind} ${speaking ? 'live' : 'rest'}`}
          onClick={advance}
          disabled={!speaking}
          aria-label={speaking ? (tw.done ? 'Continue' : 'Show the whole line') : undefined}
        >
          {line ? (
            <>
              {sp.kind !== 'narrator' && (
                <span className="cx-talk-who">
                  {otherSpeaker && sp.portrait && <img src={sp.portrait} alt="" className="cx-px mini" />}
                  <span className="nm">{sp.name}</span>
                  {sp.kind === 'character' && <CompositeMark composite={sp.composite} />}
                </span>
              )}
              <span className="cx-talk-text" aria-hidden>
                {tw.shown}
                <span className="cx-talk-rest">{line.text.slice(tw.shown.length)}</span>
              </span>
              {speaking && tw.done && (
                <span className="cx-caret" aria-hidden>
                  ▼
                </span>
              )}
              {speaking && (
                <span className="cx-talk-count" aria-hidden>
                  {script!.i + 1}/{script!.lines.length}
                </span>
              )}
            </>
          ) : (
            <span className="cx-talk-text cx-imuted">{c.name} waits for your question.</span>
          )}
        </button>
        <div className="cx-sr" aria-live="polite">
          {line ? `${sp.name ? sp.name + ': ' : ''}${line.text}` : ''}
        </div>

        {flash > 0 && (
          <div className="cx-present-flash" key={flash} aria-hidden>
            <Stamp tone="red">Presented</Stamp>
          </div>
        )}

        {tray && (
          <div className="cx-tray" role="dialog" aria-modal="true" aria-label={`Present evidence to ${c.name}`}>
            <div className="cx-tray-head">
              <h3 className="cx-ih3">
                <PixelIcon name="letter" /> Present which source to {c.name}?
              </h3>
              <button className="cx-ibtn small ghost" onClick={() => setTray(false)}>
                Put it away <kbd>Esc</kbd>
              </button>
            </div>
            <div className="cx-tray-grid">
              {known.map((s, i) => (
                <DocSlip
                  key={s.id}
                  src={s}
                  onClick={() => present(s.id)}
                  className={i === 0 ? 'first' : ''}
                  aside={presentedKey(s.id) ? <span className="cx-slip-shown">shown</span> : undefined}
                  label={`Present ${s.title}${presentedKey(s.id) ? ' (already shown)' : ''}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      <Moments inv={inv} blocking={blocking} />
    </Scrim>
  );
}

export function TalkOverlay(p: ModuleOverlayProps) {
  const inv = useInv(p);
  if (!inv) return <MissingCase p={p} />;
  const raw = inv.props.character;
  const id = typeof raw === 'string' ? raw : (raw as Character | undefined)?.id;
  const c = id ? inv.ctl.character(id) : undefined;
  if (!c) return <MissingCase p={p} />;
  return <Talk key={c.id} inv={inv} c={c} />;
}
