import { describe, expect, it } from 'vitest';
import { INVESTIGATIONS } from './index';
import { validateInvestigation } from './validate';
import { InvestigationController } from './controller';

describe('investigations', () => {
  it('each validates and is solvable', () => {
    const errs = INVESTIGATIONS.flatMap(validateInvestigation);
    expect(errs).toEqual([]);
  });
  it('at most one per Age', () => {
    const ages = INVESTIGATIONS.map((q) => q.age);
    expect(new Set(ages).size).toBe(ages.length);
  });
  it('rejects links the authors did not recognise, and counts them', () => {
    for (const q of INVESTIGATIONS) {
      const c = new InvestigationController(q);
      const r = c.link('nope', 'nothing', 'supports');
      expect(r.ok).toBe(false);
      expect(c.s.wrongLinks).toBe(1);
      expect(c.s.links.length).toBe(0);
    }
  });
});
