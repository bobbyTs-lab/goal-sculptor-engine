/**
 * CHRONICLE v4: the personalised learning engine.
 *
 * Importing this module registers its overlays:
 *   'progress'     The Reader's Ledger
 *   'recollection' "This reminds you of…" (props: concept?, reason?, tags?, returnTo?)
 *   'diagnostic'   the optional starting check (first launch)
 *   'check'        post-chapter or delayed retention check (props: age, phase: 'post' | 'delayed')
 *   'study'        study participation: consent, export, withdrawal
 *
 * See docs/CHRONICLE-STUDY-PROTOCOL.md for the evaluation design.
 */
import './learning.css';
import { registerOverlay } from '../ui/registry';
import { LedgerOverlay } from './Ledger';
import { RecollectionOverlay } from './Recollection';
import { CheckOverlay, DiagnosticOverlay, StudyOverlay } from './evaluation/EvalUI';
import { startPlayLogging } from './evaluation/study';

registerOverlay('progress', LedgerOverlay);
registerOverlay('recollection', RecollectionOverlay);
registerOverlay('diagnostic', DiagnosticOverlay);
registerOverlay('check', CheckOverlay);
registerOverlay('study', StudyOverlay);
startPlayLogging();

export type { Discipline, Level, TaskType, EvidenceInput, GameLike } from './types';
export { DISCIPLINES, LEVELS, DISCIPLINE_INFO, LEVEL_INFO } from './types';
export { record, learning, cellStatus, disciplineSummary, onRecord } from './model';
export { calibration, calibrationMessages, brier } from './calibration';
export { tierOf, hasTier, nextTier, requirementsFor, checkTier, TIERS, TIER_INFO, TIER_DISCLAIMER, type TierId, type Requirement } from './tiers';
export { concepts, due, suggestCallbacks, reschedule, type ConceptView, type Callback } from './retrieval';
export { registerConcepts, type ConceptDef } from './catalogue';
export { bridgeV3, fromV3Answer, fromV3Review, ingestInvestigationEvent, bridgeInvestigations, connectLearning } from './bridge';
export { offerRecollection, maybeOfferDiagnostic, offerPostChapterCheck, canOffer, type Moment } from './offer';
export { Recollection } from './Recollection';
export { exportStudy, dueRetention } from './evaluation/study';
