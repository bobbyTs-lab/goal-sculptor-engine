/**
 * The Library module: catalogue, reference shelves, notebook, research
 * campaign and inaccuracy reports. Importing this file registers its
 * overlays:
 *
 *   library   the reading room   props: { tab?, record?, query? }
 *   notebook  the notebook       props: { record? | attach?: { kind, ref } }
 *   research  research campaign  props: { practice? }
 *   report    report a problem   props: { ref? | record? | claim? | source? | station? | evidence? }
 *
 * Every overlay also accepts props.back = { id, props } to return to the
 * overlay that opened it.
 */
import { registerOverlay } from '../ui/registry';
import { LibraryOverlay } from './LibraryOverlay';
import { NotebookOverlay } from './NotebookOverlay';
import { ResearchOverlay } from './ResearchOverlay';
import { ReportOverlay } from './ReportOverlay';

registerOverlay('library', LibraryOverlay);
registerOverlay('notebook', NotebookOverlay);
registerOverlay('research', ResearchOverlay);
registerOverlay('report', ReportOverlay);

export { getCatalogue } from './data';
export { buildCatalogue } from './catalogue';
export { search } from './search';
export { portfolioDoc } from './portfolio';
export { resolveRef } from './refs';
