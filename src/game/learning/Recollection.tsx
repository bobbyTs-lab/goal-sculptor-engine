/**
 * "This reminds you of…": a small in-world prompt to retrieve something
 * learned earlier, offered only at a natural pause. It asks for recall or
 * explanation (typed, then self-checked against a model answer), an
 * ordering, or a worked example, never a bare multiple-choice quiz. Then it
 * reschedules the concept and records the evidence.
 */
import { useMemo, useState } from 'react';
import type { Game } from '../Game';
import type { ModuleOverlayProps } from '../ui/registry';
import { Panel } from '../ui/Shell';
import { audio } from '../engine/audio';
import { intervalFor, type Grade } from '../state/srs';
import { conceptDef, roman } from './catalogue';
import { record } from './model';
import { promptFor, reschedule, suggestCallbacks, type ConceptView } from './retrieval';
import { snooze } from './offer';
import { DISCIPLINE_INFO } from './types';
import { EvidenceView, OrderView, RecallView, type ViewResult } from './ItemViews';

const ACCENT = '#c9b6e4';

function days(n: number) {
  if (n < 1) return 'later today';
  if (n < 1.5) return 'tomorrow';
  if (n < 10) return `in about ${Math.round(n)} days`;
  if (n < 60) return `in about ${Math.round(n / 7)} weeks`;
  return `in about ${Math.round(n / 30)} months`;
}

export function Recollection({
  game,
  concept,
  onDone,
  reason,
  context,
}: {
  game: Game;
  /** A concept id or view from concepts() / suggestCallbacks(). */
  concept: string | ConceptView;
  onDone: (completed: boolean) => void;
  /** The hook shown under "This reminds you of…". */
  reason?: string;
  /** Where the recollection happens, for the evidence's context. */
  context?: string;
}) {
  const id = typeof concept === 'string' ? concept : concept.id;
  const def = useMemo(() => conceptDef(id), [id]);
  const prompt = useMemo(() => (def ? promptFor(game, def) : null), [def, game]);
  const [stage, setStage] = useState<'invite' | 'work' | 'after'>('invite');
  const [after, setAfter] = useState<{ ok: boolean; next: string } | null>(null);

  if (!def || !prompt) {
    return (
      <Panel accent={ACCENT} kicker="This reminds you of…" title="Nothing to recall just now" onClose={() => onDone(false)}>
        <p>Nothing you have learned has faded enough to be worth recalling yet. Retrieval works best after a delay.</p>
      </Panel>
    );
  }

  const finish = (r: ViewResult) => {
    const grade: Grade = r.grade ?? (r.ok ? 3 : 1);
    const st = reschedule(game, def.id, grade, { example: prompt.example?.id });
    const level = prompt.mode === 'order' ? 'recall' : def.level;
    record(
      game,
      {
        discipline: def.discipline,
        level,
        ok: !!r.ok,
        context: `recollection:${def.id}${def.age ? `|age:${def.age}` : ''}${context ? `|${context}` : ''}`,
        concept: def.id,
        item: prompt.example ? `${def.id}:${prompt.example.id}` : def.id,
        age: def.age,
        task: prompt.mode === 'order' ? 'construct' : prompt.mode === 'example' ? 'explain' : 'recall',
        confidence: r.confidence,
        selfAssessed: r.self,
        label: `A recollection: ${def.title}`,
        source: 'recollection',
      },
      { persist: false },
    );
    game.persist();
    setAfter({ ok: !!r.ok, next: st ? days(intervalFor(st.s)) : '' });
    setStage('after');
    audio.sfx(r.ok ? 'discover' : 'page');
  };

  const kicker = 'This reminds you of…';
  const where = def.age ? `Age ${roman(def.age)}` : DISCIPLINE_INFO[def.discipline].name;

  if (stage === 'invite') {
    return (
      <Panel
        accent={ACCENT}
        kicker={kicker}
        title={prompt.mode === 'example' ? def.title : prompt.mode === 'order' ? def.title : `Something from ${where}`}
        onClose={() => (snooze(game), game.persist(), onDone(false))}
        closeLabel="Not now"
        foot={
          <>
            <button className="cx-btn" onClick={() => (snooze(game), game.persist(), onDone(false))}>
              Not now
            </button>
            <button className="cx-btn primary" onClick={() => setStage('work')} autoFocus>
              Recall it
            </button>
          </>
        }
      >
        <div className="cx-l-recollect">
          <p className="cx-l-hook">{reason ? `${reason}.` : 'A thread from earlier in your reading.'}</p>
          <p className="cx-muted">
            Bringing it back from memory, before you look, is what makes it stay. It takes a minute. {DISCIPLINE_INFO[def.discipline].name}.
          </p>
        </div>
      </Panel>
    );
  }

  if (stage === 'after' && after) {
    return (
      <Panel accent={ACCENT} kicker={kicker} title={after.ok ? 'Back in your notes' : 'Noted, kindly'} onClose={() => onDone(true)} foot={<button className="cx-btn primary" onClick={() => onDone(true)} autoFocus>Continue</button>}>
        <div className="cx-l-recollect">
          <p>{after.ok ? 'Retrieved. Each time you bring it back, it lasts longer.' : 'Forgetting is part of how memory works. Having looked again, you will remember it better next time.'}</p>
          {after.next && <p className="cx-muted">It will come back to you {after.next}.</p>}
        </div>
      </Panel>
    );
  }

  return (
    <Panel accent={ACCENT} kicker={kicker} title={prompt.mode === 'recall' ? `Something from ${where}` : def.title} onClose={() => onDone(false)} closeLabel="Leave it">
      {prompt.mode === 'order' && prompt.events && <OrderView prompt={prompt.prompt} events={prompt.events} seed={`${def.id}:${Date.now() >> 16}`} onDone={finish} />}
      {prompt.mode === 'example' && prompt.example && (
        <RecallView
          prompt={`${prompt.prompt} Take this example${prompt.example.age ? ` from Age ${roman(prompt.example.age)}` : ''}: what limits what it can tell you?`}
          extra={<EvidenceView card={prompt.example.card} />}
          answer={
            <>
              <div>{prompt.answer}</div>
              <div className="cx-muted cx-l-principle">The general habit: {def.answer}</div>
            </>
          }
          answerLabel="The Archive's note on its limits"
          placeholder="Name the main limit, in your own words"
          onDone={finish}
        />
      )}
      {prompt.mode === 'recall' && <RecallView prompt={prompt.prompt} answer={prompt.answer} onDone={finish} />}
    </Panel>
  );
}

/** The registered overlay: `props.concept` (or the best suggestion), `props.reason`, `props.returnTo`. */
export function RecollectionOverlay({ game, done, props }: ModuleOverlayProps) {
  const p = props || {};
  const picked = useMemo(() => {
    if (typeof p.concept === 'string') return { id: p.concept, reason: p.reason as string | undefined };
    const s = suggestCallbacks(game, (p.tags as string[]) || [], { limit: 1 })[0];
    return s ? { id: s.concept.id, reason: s.reason } : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const close = (completed: boolean) => {
    if (typeof p.returnTo === 'string') game.openOverlay({ kind: 'module', id: p.returnTo });
    else done(completed);
  };
  return <Recollection game={game} concept={picked?.id || ''} reason={picked?.reason} onDone={close} context={p.context as string | undefined} />;
}
