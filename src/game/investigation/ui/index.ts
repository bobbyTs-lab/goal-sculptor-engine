/**
 * Registers the investigation overlays. Import this module once (from
 * src/game/modules.ts) and open any of them with
 *   game.openOverlay({ kind: 'module', id: 'inv-board', props: { quest: 'q-age06-pepper' } })
 * Every overlay takes props.quest (an investigation id or the object itself).
 */
import { registerOverlay } from '../../ui/registry';
import { TalkOverlay } from './Talk';
import { SourceOverlay } from './Source';
import { JournalOverlay } from './Journal';
import { BoardOverlay } from './Board';
import { DeduceOverlay } from './Deduce';
import { JudgeOverlay } from './Judge';
import { SeminarOverlay } from './Seminar';
import { TransferOverlay } from './Transfer';
import { ReportOverlay } from './Report';
import './investigation.css';

export const INVESTIGATION_OVERLAYS = ['inv-talk', 'inv-source', 'inv-journal', 'inv-board', 'inv-deduce', 'inv-judge', 'inv-seminar', 'inv-transfer', 'inv-report'] as const;

registerOverlay('inv-talk', TalkOverlay);
registerOverlay('inv-source', SourceOverlay);
registerOverlay('inv-journal', JournalOverlay);
registerOverlay('inv-board', BoardOverlay);
registerOverlay('inv-deduce', DeduceOverlay);
registerOverlay('inv-judge', JudgeOverlay);
registerOverlay('inv-seminar', SeminarOverlay);
registerOverlay('inv-transfer', TransferOverlay);
registerOverlay('inv-report', ReportOverlay);

// The fixture and its launcher stay out of production builds.
if (import.meta.env.DEV) {
  void import('./Dev').then((m) => registerOverlay('inv-dev', m.DevOverlay));
}

export { TalkOverlay, SourceOverlay, JournalOverlay, BoardOverlay, DeduceOverlay, JudgeOverlay, SeminarOverlay, TransferOverlay, ReportOverlay };
