import { Panel } from '../../ui/Shell';
import type { ModuleOverlayProps } from '../../ui/registry';
import { CAST, CAST_IDS } from '../cast';
import { ENDINGS, type EndingId } from '../endings';
import { CHAPTER_TITLES } from '../notes';
import { portraitURL } from '../portraits';
import { SCENE_BY_ID, STORY_ORDER } from '../script';
import { relationshipLabel, storyState } from '../state';
import '../story.css';

const GROUPS: { key: string; label: string; ids: string[] }[] = [
  { key: 'p', label: 'Prologue', ids: ['prologue'] },
  ...Array.from({ length: 12 }, (_, i) => ({ key: `c${i + 1}`, label: CHAPTER_TITLES[i + 1], ids: [`before-age-${i + 1}`, `after-age-${i + 1}`] })),
  { key: 'v', label: 'The Viva', ids: ['viva-before', 'finale'] },
];

/** Chapter select and the story so far. */
export function ChaptersOverlay({ game, done }: ModuleOverlayProps) {
  const st = storyState(game);
  const seen = STORY_ORDER.filter((id) => st.seen[id]);
  const replay = (scene: string) => game.openOverlay({ kind: 'module', id: 'story-scene', props: { scene, replay: true } });
  const met = CAST_IDS.filter((id) => id !== 'halvorsen' && (st.rel[id] !== undefined || seen.some((s) => SCENE_BY_ID[s].lines.some((l) => l.who === id))));
  const ending = st.flags.ending as EndingId | undefined;

  return (
    <Panel kicker="CHRONICLE" title="Chapters" onClose={() => done(true)} wide>
      <h3 className="cx-kicker" style={{ margin: '0 0 6px' }}>
        The story so far
      </h3>
      {seen.length === 0 ? (
        <p className="cx-muted">Nothing yet. The Atlas is still in its crate.</p>
      ) : (
        <div className="cx-prose" style={{ fontSize: 17, lineHeight: 1.5 }}>
          {seen.slice(-4).map((id) => (
            <p key={id} style={{ margin: '0 0 6px' }}>
              {SCENE_BY_ID[id].recap}
            </p>
          ))}
          {st.seen.finale && ending && ENDINGS[ending] && (
            <p>
              <strong className="cx-gold">{ENDINGS[ending].title}.</strong> {ENDINGS[ending].gist}
            </p>
          )}
        </div>
      )}

      {met.length > 0 && (
        <>
          <h3 className="cx-kicker" style={{ margin: '14px 0 4px' }}>
            Colleagues
          </h3>
          <div className="cx-story-cast">
            {met.map((id) => (
              <div key={id}>
                <img src={portraitURL(id, 'neutral')} alt="" />
                <span>
                  <b style={{ color: CAST[id].accent }}>{CAST[id].short}</b>
                  <br />
                  <span className="cx-muted">{relationshipLabel(st.rel[id] || 0)}</span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      <h3 className="cx-kicker" style={{ margin: '14px 0 0' }}>
        Chapters
      </h3>
      {GROUPS.map((g) => (
        <div key={g.key} className="cx-story-ch">
          <div className="cx-story-num">{g.key === 'p' ? '·' : g.key === 'v' ? '◆' : g.key.slice(1)}</div>
          <div className="cx-story-rows">
            <div>{g.label}</div>
            {g.ids.map((id) => {
              const s = SCENE_BY_ID[id];
              const was = !!st.seen[id];
              return (
                <div key={id}>
                  <div className="cx-story-row">
                    <span className="cx-story-ttl">
                      <span className="cx-muted">{s.kicker.split('·').pop()?.trim()}:</span> {was ? s.title : '—'}
                    </span>
                    {was ? (
                      <button className="cx-btn small" onClick={() => replay(id)} aria-label={`Replay ${s.title}`}>
                        Replay
                      </button>
                    ) : (
                      <span className="cx-muted">not yet</span>
                    )}
                  </div>
                  {was && <div className="cx-story-recap">{s.recap}</div>}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </Panel>
  );
}
