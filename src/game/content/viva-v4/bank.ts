import type { FormOf, StageId, VivaForm } from './types';
import { SYNTHESIS } from './synthesis';
import { SOURCES } from './sources';
import { AUTHENTICATION } from './authentication';
import { HISTORIOGRAPHY } from './historiography';
import { METHOD } from './method';
import { COMPARISON } from './comparison';
import { DEFENCE } from './defence';
import { CALIBRATION } from './calibration';

/** Every alternate form, by stage. */
export const FORMS: { [S in StageId]: FormOf<S>[] } = {
  synthesis: SYNTHESIS,
  sources: SOURCES,
  authentication: AUTHENTICATION,
  historiography: HISTORIOGRAPHY,
  method: METHOD,
  comparison: COMPARISON,
  defence: DEFENCE,
  calibration: CALIBRATION,
};

export const STAGE_ORDER: StageId[] = ['synthesis', 'sources', 'authentication', 'historiography', 'method', 'comparison', 'defence', 'calibration'];

export const ALL_FORMS: VivaForm[] = STAGE_ORDER.flatMap((s) => FORMS[s] as VivaForm[]);

export function formById(id: string): VivaForm | undefined {
  return ALL_FORMS.find((f) => f.id === id);
}
