import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { INVESTIGATIONS } from './investigation';

/**
 * The claim register: every historical assertion in the investigations,
 * its status and its sources. Run with WRITE_CLAIMS=1 to regenerate
 * docs/CHRONICLE-CLAIMS.md from the content.
 */
describe('claim register', () => {
  const rows = INVESTIGATIONS.flatMap((q) => q.claims.map((c) => ({ q, c })));

  it('every claim has a status and, unless fiction, a full citation', () => {
    for (const { c } of rows) {
      expect(c.status).toBeTruthy();
      if (c.status !== 'fiction') expect(c.sources.length, c.id).toBeGreaterThan(0);
      for (const s of c.sources) expect(Boolean(s.author && s.work && s.year), c.id).toBe(true);
    }
  });

  it('writes the register when asked', () => {
    if (!process.env.WRITE_CLAIMS) return;
    const by: Record<string, number> = {};
    rows.forEach(({ c }) => (by[c.status] = (by[c.status] || 0) + 1));
    const esc = (t: string) => t.replace(/\|/g, '\\|').replace(/\n/g, ' ');
    const lines = [
      '# CHRONICLE — claim register',
      '',
      'Generated from the investigation content by `src/game/claims-register.test.ts` (run with `WRITE_CLAIMS=1`). Do not edit by hand.',
      '',
      'Statuses: **consensus** (broad scholarly agreement), **strong** (well supported), **disputed** (significant disagreement), **uncertain** (weak evidence, or not independently verified in this build), **minority** (a minority view), **fiction** (a labelled invention of the game).',
      '',
      `${rows.length} claims across ${INVESTIGATIONS.length} investigations: ${Object.entries(by)
        .map(([k, v]) => `${v} ${k}`)
        .join(', ')}.`,
      '',
      'Historian review has **not** taken place. Report suspected inaccuracies from any source in the game (Library → Reports).',
      '',
    ];
    for (const q of INVESTIGATIONS) {
      lines.push(`## Age ${q.age} · ${q.title}`, '', `${q.setting}`, '', '| Claim | Status | Sources | Note |', '|---|---|---|---|');
      for (const c of q.claims)
        lines.push(`| ${esc(c.text)} | ${c.status} | ${esc(c.sources.map((s) => `${s.author}, *${s.work}* (${s.year})${s.locator ? `, ${s.locator}` : ''}`).join('; '))} | ${esc(c.note || '')} |`);
      lines.push('');
    }
    writeFileSync(join(__dirname, '../../docs/CHRONICLE-CLAIMS.md'), lines.join('\n'));
  });
});
