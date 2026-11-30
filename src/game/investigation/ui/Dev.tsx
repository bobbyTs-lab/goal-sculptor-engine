/**
 * inv-dev (DEV only): a launcher for every investigation overlay with the
 * fixture case, plus shortcuts to put the case into later states for QA.
 */
import type { ModuleOverlayProps } from '../../ui/registry';
import type { Investigation } from '../types';
import { useKeys } from '../../ui/hooks';
import { getController, investigationStates, registerQuest, resetSessions } from '../session';
import { INVESTIGATIONS } from '../index';
import { FIXTURE } from './fixture';
import { questUi } from './store';
import { Scrim, prefersCalm } from './common';
import type { Game } from '../../Game';

/** Walk the case forward with the controller's own actions (QA only). */
export function advanceCase(game: Game, q: Investigation, upTo: 'gather' | 'board' | 'solve') {
  const ctl = getController(game, q)!;
  for (let pass = 0; pass < 12; pass++) {
    q.hotspots.filter((h) => ctl.knowsAll(h.requires)).forEach((h) => ctl.learn(h.gives));
    for (const c of q.characters) {
      ctl.topicsFor(c.id).forEach((t) => ctl.ask(c.id, t.id));
      c.present.filter((p) => ctl.knows(p.source)).forEach((p) => ctl.present(c.id, p.source));
    }
    ctl.knownSources().forEach((s) => s.probes.forEach((p) => ctl.probe(s.id, p.id)));
    if (upTo === 'gather') continue;
    q.relations.filter((r) => ctl.knows(r.a)).forEach((r) => ctl.link(r.a, r.b, r.type));
    if (upTo === 'board') continue;
    for (const d of ctl.deductionsAvailable()) {
      d.blanks.forEach((b, i) => ctl.setBlank(d.id, i, b.accept.find((a) => ctl.knows(a)) || null));
      ctl.checkDeduction(d.id);
    }
  }
}

export function DevOverlay({ game, done }: ModuleOverlayProps) {
  registerQuest(FIXTURE);
  useKeys({ Escape: () => done(false) }, [done]);
  const quests = [FIXTURE, ...INVESTIGATIONS];
  const open = (id: string, props: Record<string, unknown> = {}, q: Investigation = FIXTURE) => game.openOverlay({ kind: 'module', id, props: { quest: q.id, ...props } });
  const reset = (q: Investigation) => {
    delete investigationStates(game)[q.id];
    const ui = questUi(game, q.id);
    Object.assign(ui, { pos: {}, notes: {}, met: [], boardSeen: [], judged: false, trail: [] });
    resetSessions();
    game.persist();
  };
  const inv = { game, done, q: FIXTURE, ctl: getController(game, FIXTURE)!, props: {}, calm: prefersCalm(game), readable: game.save.settings.readableFont, detailed: game.save.settings.density === 'detailed' };
  return (
    <Scrim inv={inv}>
      <div className="cx-inv-folio small" role="dialog" aria-modal="true" aria-label="Investigation dev launcher">
        <header className="cx-inv-head">
          <div className="cx-inv-plate">
            <div className="cx-inv-kicker">DEV only</div>
            <h2 className="cx-inv-title">Investigation launcher</h2>
          </div>
        </header>
        <div className="cx-inv-body pad cx-dev">
          {quests.map((q) => (
            <section key={q.id}>
              <h3 className="cx-ih3">
                {q.title} <span className="cx-imuted">({q.id})</span>
              </h3>
              <div className="cx-dev-row">
                {['inv-journal', 'inv-board', 'inv-deduce', 'inv-judge', 'inv-seminar', 'inv-transfer', 'inv-report'].map((id) => (
                  <button key={id} className="cx-ibtn small" onClick={() => open(id, {}, q)}>
                    {id}
                  </button>
                ))}
              </div>
              <div className="cx-dev-row">
                {q.characters.map((c) => (
                  <button key={c.id} className="cx-ibtn small ghost" onClick={() => open('inv-talk', { character: c.id }, q)}>
                    talk: {c.name}
                  </button>
                ))}
                {q.sources.map((s) => (
                  <button key={s.id} className="cx-ibtn small ghost" onClick={() => open('inv-source', { source: s.id }, q)}>
                    source: {s.title}
                  </button>
                ))}
              </div>
              <div className="cx-dev-row">
                <button className="cx-ibtn small ghost" onClick={() => advanceCase(game, q, 'gather')}>
                  gather everything
                </button>
                <button className="cx-ibtn small ghost" onClick={() => advanceCase(game, q, 'board')}>
                  + tie every thread
                </button>
                <button className="cx-ibtn small ghost" onClick={() => advanceCase(game, q, 'solve')}>
                  + solve deductions
                </button>
                <button className="cx-ibtn small ghost" onClick={() => reset(q)}>
                  reset state
                </button>
              </div>
            </section>
          ))}
          <button className="cx-ibtn" onClick={() => done(false)}>
            Close
          </button>
        </div>
      </div>
    </Scrim>
  );
}
