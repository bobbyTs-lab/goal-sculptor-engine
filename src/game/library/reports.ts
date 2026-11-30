/**
 * Reports of suspected inaccuracies, kept locally and exported as JSON for
 * the maintainers. Nothing is sent anywhere by the game.
 */
import type { Catalogue } from './catalogue';
import type { Report } from './state';

export const REPORT_NOTICE =
  "Reports stay on this device until you export them. CHRONICLE's content has been checked against published scholarship but has not yet been reviewed by historians; that review is pending, and your reports help it.";

export function reportsJson(cat: Catalogue, reports: Report[]): string {
  return JSON.stringify(
    {
      app: 'CHRONICLE',
      kind: 'suspected-inaccuracy-reports',
      exported: new Date().toISOString(),
      status: 'Historian review pending',
      count: reports.length,
      reports: reports.map((r) => {
        const rec = cat.byId.get(r.ref);
        return {
          id: r.id,
          created: new Date(r.created).toISOString(),
          severity: r.severity,
          status: r.status,
          record: rec
            ? {
                id: rec.id,
                type: rec.type,
                title: rec.title,
                creator: rec.creator || null,
                date: rec.date || null,
                collection: rec.collection,
                ages: rec.ages,
                investigation: rec.investigation || null,
              }
            : { id: r.ref, title: r.refTitle },
          quote: r.quote,
          problem: r.problem,
          suggestion: r.suggestion,
          evidence: r.evidence,
        };
      }),
    },
    null,
    2,
  );
}

export function validReport(r: Pick<Report, 'ref' | 'problem'>): string | null {
  if (!r.ref) return 'Choose the source or claim you are reporting.';
  if ((r.problem || '').trim().split(/\s+/).length < 5) return 'Say what you think is wrong, in a sentence or more.';
  return null;
}
