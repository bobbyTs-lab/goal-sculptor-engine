import { useEffect, useMemo, useState } from 'react';
import { Panel } from '../../ui/Shell';
import type { ModuleOverlayProps } from '../../ui/registry';
import { CHAPTER_TITLES, NOTES, THREAD_NOTES } from '../notes';
import { decipherNotes } from '../script';
import { storyState, storyTier, TIER_NAMES } from '../state';
import type { MarginNote } from '../types';
import '../story.css';

const CHAPTERS = Array.from(new Set(NOTES.map((n) => n.chapter))).sort((a, b) => a - b);

function NoteCard({ n, have, fresh, tier }: { n: MarginNote; have: boolean; fresh: boolean; tier: number }) {
  if (!have) {
    const why =
      n.found === 'decipher'
        ? tier < (n.shorthand ?? 0)
          ? `A note in Halvorsen's shorthand. You cannot read it yet; it will come as your understanding grows (from ${TIER_NAMES[n.shorthand ?? 0]}).`
          : 'A note in Halvorsen\'s shorthand, on a chapter you have not reached.'
        : n.found === 'choice' || n.found === 'explore'
          ? 'Something here rewards a closer look.'
          : 'A page you have not reached.';
    return (
      <div className="cx-story-paper cx-story-missing">
        <div className="cx-story-pg">{n.page}</div>
        <p>{why}</p>
      </div>
    );
  }
  return (
    <div className={`cx-story-paper ${fresh ? 'cx-story-fresh' : ''}`}>
      <div className="cx-story-pg">{n.page}</div>
      {n.shorthand ? <span className="cx-story-tag">shorthand</span> : null}
      <p className={n.revised ? 'cx-story-struck' : ''}>{n.text}</p>
      {n.revised && (
        <p className="cx-story-revised">
          <span className="cx-sr">Later correction, in a different ink: </span>
          {n.revised}
        </p>
      )}
    </div>
  );
}

/** Halvorsen's marginalia, chapter by chapter, with the shorthand thread. */
export function AtlasNotesOverlay({ game, done, props }: ModuleOverlayProps) {
  const st = storyState(game);
  const tier = storyTier(game);
  // Opening the Atlas is also when a sharpened eye finally reads her shorthand.
  const fresh = useMemo(() => {
    const f = decipherNotes(game);
    if (f.length) game.persist?.();
    return new Set(f);
  }, [game]);
  const have = (id: string) => !!st.notes[id];
  const firstWith = CHAPTERS.find((c) => NOTES.some((n) => n.chapter === c && have(n.id))) ?? 0;
  const [ch, setCh] = useState<number | 'thread'>(typeof props?.chapter === 'number' ? (props.chapter as number) : firstWith);
  const threadHave = THREAD_NOTES.filter((n) => have(n.id)).length;
  const total = NOTES.filter((n) => have(n.id)).length;

  const shown = ch === 'thread' ? THREAD_NOTES.filter((n) => have(n.id)) : NOTES.filter((n) => n.chapter === ch);
  useEffect(() => {
    for (const n of shown) if (st.notes[n.id]) st.read[n.id] = true;
  }, [shown, st]);

  return (
    <Panel kicker="The Unfinished Atlas" title="Halvorsen's margins" onClose={() => done(true)} wide accent="#b8864a">
      <p className="cx-muted" style={{ marginTop: 0 }}>
        {total} of {NOTES.length} notes found.
        {fresh.size > 0 && <strong className="cx-gold"> Your eye has sharpened: {fresh.size} shorthand note{fresh.size > 1 ? 's' : ''} now legible.</strong>}
      </p>
      <div className="cx-story-notes">
        <div className="cx-story-chlist" role="group" aria-label="Chapters">
          {CHAPTERS.map((c) => {
            const all = NOTES.filter((n) => n.chapter === c);
            const got = all.filter((n) => have(n.id)).length;
            return (
              <button key={c} className="cx-btn small" aria-pressed={ch === c} onClick={() => setCh(c)}>
                <span>{CHAPTER_TITLES[c]}</span>
                <span className="cx-muted">
                  {got}/{all.length}
                </span>
              </button>
            );
          })}
          {threadHave >= 4 && (
            <button className="cx-btn small" aria-pressed={ch === 'thread'} onClick={() => setCh('thread')}>
              <span>Her shorthand, in order</span>
              <span className="cx-muted">
                {threadHave}/{THREAD_NOTES.length}
              </span>
            </button>
          )}
        </div>
        <div>
          {ch === 'thread' && (
            <p className="cx-muted" style={{ marginTop: 0 }}>
              Read together, the shorthand notes tell a story of their own.
            </p>
          )}
          {shown.map((n) => (
            <NoteCard key={n.id} n={n} have={have(n.id)} fresh={fresh.has(n.id)} tier={tier} />
          ))}
        </div>
      </div>
    </Panel>
  );
}
