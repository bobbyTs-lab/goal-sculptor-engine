import { useState } from 'react';
import type { DialogueLine } from '../investigation/types';
import { Panel } from './Shell';
import { useKeys } from './hooks';
import { registerOverlay, type ModuleOverlayProps } from './registry';

const NAMES: Record<string, string> = { narrator: '', player: 'You', minerva: 'Minerva', vance: 'Teodor Vance', okafor: 'Dr Amara Okafor', tavernier: 'Prof. Lucien Tavernier', sato: 'Dr Hana Sato', wren: 'Tobias Wren', provost: 'Provost Celestine Abara' };

/** Plays a few lines of narration or dialogue (hotspots, premises), one at a time. */
export function Narration({ done, props }: ModuleOverlayProps) {
  const lines = (props?.lines as DialogueLine[]) || [];
  const title = (props?.title as string) || '';
  const [i, setI] = useState(0);
  const next = () => (i + 1 < lines.length ? setI(i + 1) : done(true));
  useKeys(
    {
      Enter: (e) => {
        e.preventDefault();
        next();
      },
      ' ': (e) => {
        e.preventDefault();
        next();
      },
    },
    [i],
  );
  const l = lines[i];
  if (!l) return null;
  const who = NAMES[l.who] ?? l.who;
  return (
    <Panel
      title={title}
      onClose={() => done(true)}
      closeLabel="Close"
      foot={
        <button className="cx-btn primary" onClick={next} autoFocus>
          {i + 1 < lines.length ? 'Continue ↵' : 'Done ↵'}
        </button>
      }
    >
      {who && <div className="cx-kicker">{who}</div>}
      <p className={`cx-prose ${l.who === 'narrator' ? 'cx-muted' : ''}`} style={{ fontSize: 20 }} aria-live="polite">
        {l.text}
      </p>
      <div className="cx-muted" style={{ fontSize: 13 }}>
        {i + 1} / {lines.length}
      </div>
    </Panel>
  );
}

registerOverlay('narration', Narration);
