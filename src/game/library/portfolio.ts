/**
 * The portfolio: a real record of the player's work, exportable as Markdown
 * and standalone HTML. It gathers completed Ages and written arguments,
 * investigations with their reports, research dossiers and catalogue
 * lessons. Investigation states are read from the investigations module's
 * own save slice; this module never writes to it.
 */
import { InvestigationController } from '../investigation/controller';
import type { InvestigationState } from '../investigation/types';
import { gradeOf, rankOf, type SaveData } from '../state/save';
import type { Catalogue } from './catalogue';
import { ageLabel } from './catalogue';
import type { Block, Doc } from './doc';
import { LESSONS } from './guides';
import { libState, investigationStates } from './state';

const pct = (x: number) => `${Math.round(Math.max(0, Math.min(1, x)) * 100)}%`;

/** Reports for each finished investigation, from the investigations slice. */
export function investigationReports(cat: Catalogue, save: SaveData) {
  const states = investigationStates(save);
  const out: {
    id: string;
    title: string;
    age: number;
    setting: string;
    report: ReturnType<InvestigationController['report']>;
    seminar: ReturnType<InvestigationController['seminarReport']>;
    transfer: ReturnType<InvestigationController['transferReport']>;
  }[] = [];
  for (const q of cat.investigations) {
    const s = states[q.id];
    if (!s?.finished) continue;
    try {
      const c = new InvestigationController(q, s as unknown as InvestigationState);
      out.push({
        id: q.id,
        title: q.title,
        age: q.age,
        setting: q.setting,
        report: c.report(),
        seminar: c.seminarReport(),
        transfer: c.transferReport(),
      });
    } catch {
      /* a malformed state is skipped rather than breaking the export */
    }
  }
  return out;
}

export function portfolioDoc(cat: Catalogue, save: SaveData): Doc {
  const lib = libState(save);
  const B: Block[] = [];
  const done = cat.ages.filter((a) => save.ageDone?.[a.id]);
  B.push({
    t: 'meta',
    rows: [
      ['Rank', rankOf(save)],
      ['Ages completed', `${done.length} of ${cat.ages.length}`],
      ['Investigations completed', String(investigationReports(cat, save).length)],
      ['Research dossiers', String(lib.dossiers.length)],
      ['Catalogue lessons', `${Object.values(lib.lessons).filter((l) => l.done).length} of ${LESSONS.length}`],
      ['Exported', new Date().toISOString().slice(0, 10)],
    ],
  });
  B.push({
    t: 'note',
    text: "CHRONICLE is a game. This portfolio records practice in historical method; it is not an academic qualification. Historian review of the game's content is pending.",
  });

  B.push({ t: 'h1', text: 'The Classic Archive' });
  if (!done.length) B.push({ t: 'p', text: 'No Ages completed yet.' });
  for (const a of done) {
    const gate = a.stations.find((st) => st.kind === 'debate');
    const g = gate ? save.gateScores?.[gate.id] : undefined;
    B.push({ t: 'h3', text: `${ageLabel(a.num)}: ${a.title} (${a.span})` });
    B.push({
      t: 'meta',
      rows: [
        ["Historian's Gate", g != null ? `${gradeOf(g)} (${pct(g)})` : 'completed'],
        ['Skill practised', a.lesson.title],
      ],
    });
    const essay = gate ? save.essays?.[gate.id] : undefined;
    if (essay?.text) {
      B.push({ t: 'p', text: 'Written argument at the Gate:' }, { t: 'quote', text: essay.text });
      const self = /^Self-assessed/.test(essay.feedback || '');
      if (essay.feedback)
        B.push({
          t: 'note',
          text: self ? `Self-assessed against the rubric (${essay.score}/12).` : `Examiner feedback (AI, ${essay.score}/12): ${essay.feedback}`,
        });
    }
  }

  B.push({ t: 'h1', text: 'Investigations' });
  const reps = investigationReports(cat, save);
  if (!reps.length) B.push({ t: 'p', text: 'No investigations completed yet.' });
  for (const r of reps) {
    B.push({ t: 'h3', text: `${r.title} (${ageLabel(r.age)}, ${r.setting})` });
    B.push({
      t: 'meta',
      rows: [
        ['Deductions solved', pct(r.report.deductions)],
        ['Calibration of conclusions', pct(r.report.calibration)],
        ['Seminar', pct(r.report.seminar)],
        ['Transfer to a new document', pct(r.report.transfer)],
        ['Evidence-board precision', pct(r.report.boardPrecision)],
        ['Links found', `${r.report.board.found} of ${r.report.board.possible}`],
      ],
    });
    if (r.seminar.position) B.push({ t: 'p', text: `Final seminar position: ${r.seminar.position}` });
    if (r.seminar.notes.length) B.push({ t: 'ul', items: r.seminar.notes });
    if (r.transfer.stepFeedback)
      B.push({
        t: 'note',
        text: `Next step on the held-out document: ${r.transfer.stepFeedback}`,
      });
  }

  B.push({ t: 'h1', text: 'Research dossiers' });
  if (!lib.dossiers.length)
    B.push({
      t: 'p',
      text: 'No dossiers yet. The Research Campaign opens after Age XII; practice dossiers are open now.',
    });
  for (const d of lib.dossiers) {
    B.push({ t: 'h2', text: d.doc.title });
    if (d.doc.subtitle) B.push({ t: 'note', text: d.doc.subtitle });
    // Demote the dossier's own headings one level.
    for (const b of d.doc.blocks) B.push(b.t === 'h2' ? { t: 'h3', text: b.text } : b.t === 'h1' ? { t: 'h2', text: b.text } : b);
  }

  const lessons = LESSONS.filter((l) => lib.lessons[l.id]?.done);
  if (lessons.length) {
    B.push({ t: 'h1', text: 'Catalogue lessons completed' });
    B.push({
      t: 'ul',
      items: lessons.map((l) => `${l.title}: ${l.principle}`),
    });
  }
  if (lib.reports.length) {
    B.push({ t: 'h1', text: 'Reported inaccuracies' });
    B.push({
      t: 'p',
      text: `${lib.reports.length} report${lib.reports.length === 1 ? '' : 's'} filed for maintainers. Historian review is pending.`,
    });
  }
  return {
    title: 'Portfolio of a Reader of the Archive',
    subtitle: 'CHRONICLE: work in historical method',
    blocks: B,
  };
}
