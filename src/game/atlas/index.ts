/**
 * CHRONICLE v4 — the historical atlas. Importing this module registers the
 * `atlas` overlay (props: { focusAge?, feature?, question? }).
 */
import { registerOverlay } from '../ui/registry';
import { AtlasOverlay } from './AtlasOverlay';
import '../knowledge';

registerOverlay('atlas', AtlasOverlay);

export { AtlasOverlay };
export { FEATURES, PERIODS, QUESTIONS, featureById, visibleIn, featuresForNode } from './query';
export { BIB, citeText } from './bib';
export type { Feature, Period, AtlasQuestion } from './types';
