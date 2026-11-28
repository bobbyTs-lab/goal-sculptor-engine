import { useRef, useState } from 'react';
import { MINERVA_RULES, Turn, aiError, useSample } from './ai';
import { Panel } from './Shell';
import { audio } from '../engine/audio';

/**
 * Ask Minerva: open-ended questions answered by Claude in the voice of the
 * Archive's owl. Keeps a short conversation; every answer is labelled as AI.
 */
export function AskPanel({ context, starters, compact }: { context: string; starters?: string[]; compact?: boolean }) {
  const sample = useSample();
  const [open, setOpen] = useState(!compact);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState('');
  const [live, setLive] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const ctl = useRef<AbortController | null>(null);

  if (sample === false) {
    return compact ? null : (
      <p className="cx-muted">
        Minerva can answer free questions only when CHRONICLE is opened as a Claude artifact. Everything else in the Archive works here.
      </p>
    );
  }
  if (sample === null) return compact ? null : <p className="cx-muted">Listening for Minerva…</p>;

  const ask = async (q: string) => {
    const question = q.trim();
    if (!question || busy) return;
    const history = [...turns, { role: 'user' as const, content: question }];
    setTurns(history);
    setDraft('');
    setLive('');
    setNote('');
    setBusy(true);
    audio.sfx('page');
    ctl.current = new AbortController();
    const input: Turn[] = [{ role: 'user', content: `${MINERVA_RULES}\n\nWhere the learner is in the game: ${context}` }, ...history.slice(-8)];
    try {
      const { text, truncated } = await sample(input, { signal: ctl.current.signal, cache: false, onText: ({ text }) => setLive(text) });
      setTurns([...history, { role: 'assistant', content: text }]);
      if (truncated) setNote('Minerva was cut short. Ask for less at once.');
    } catch (e) {
      const partial = (e as { text?: string })?.text;
      if (partial) setTurns([...history, { role: 'assistant', content: partial + ' …' }]);
      setNote(aiError(e));
    } finally {
      setLive('');
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <button className="cx-btn small" onClick={() => setOpen(true)}>
        Ask Minerva about this
      </button>
    );
  }

  return (
    <div className="cx-ask">
      <div className="cx-kicker">Ask Minerva</div>
      <div className="cx-muted" style={{ fontSize: 14, marginBottom: 6 }}>
        Answers are written by Claude and can be wrong. Check them against the readings, as you would any source.
      </div>
      <div className="cx-ask-log" aria-live="polite">
        {turns.map((t, i) => (
          <div key={i} className={`cx-ask-turn ${t.role}`}>
            <span className="cx-ask-who">{t.role === 'user' ? 'You' : 'Minerva'}</span>
            <span className="cx-prose">{t.content}</span>
          </div>
        ))}
        {busy && (
          <div className="cx-ask-turn assistant">
            <span className="cx-ask-who">Minerva</span>
            <span className="cx-prose">{live || 'Thinking…'}</span>
          </div>
        )}
      </div>
      {!turns.length && starters && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
          {starters.map((s) => (
            <button key={s} className="cx-btn small" onClick={() => ask(s)} disabled={busy}>
              {s}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask(draft);
        }}
        style={{ display: 'flex', gap: 8, marginTop: 6 }}
      >
        <input
          id="cx-ask-input"
          className="cx-input"
          style={{ marginTop: 0 }}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask anything — who argued what, what the evidence shows…"
          aria-label="Your question for Minerva"
        />
        {busy ? (
          <button type="button" className="cx-btn" onClick={() => ctl.current?.abort()}>
            Stop
          </button>
        ) : (
          <button type="submit" className="cx-btn primary" disabled={!draft.trim()}>
            Ask
          </button>
        )}
      </form>
      {note && <div className="cx-feedback wrong" style={{ marginLeft: 0 }}>{note}</div>}
    </div>
  );
}

export function AskOverlay({ context, done }: { context?: string; done: (c: boolean) => void }) {
  return (
    <Panel accent="#c8f0ff" kicker="The Owl of the Archive" title="Ask Minerva" onClose={() => done(true)}>
      <AskPanel
        context={context || 'The player is between Ages.'}
        starters={['Who disagrees about this, and why?', 'What evidence would change the consensus here?', 'What should I read first to go deeper?']}
      />
    </Panel>
  );
}
