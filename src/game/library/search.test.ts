import { describe, expect, it } from 'vitest';
import { AGES } from '../content';
import { buildCatalogue } from './catalogue';
import { parseQuery, search } from './search';
import { SYNONYMS } from './synonyms';
import { FIXTURE_INVESTIGATION } from './fixture.test-data';

const cat = buildCatalogue(AGES, [FIXTURE_INVESTIGATION]);
const ids = (q: string, syn = true) => search(cat, q, {}, { synonyms: syn }).hits.map((h) => h.rec.id);

describe('library search', () => {
  it('finds records through alternative terminology', () => {
    expect(ids('quipu')).toContain('ev:e8-khipu');
    expect(ids('quipu', false)).not.toContain('ev:e8-khipu');
    expect(ids('Asoka')).toContain('src:d5-ashoka');
    expect(ids('Mauryan')).toContain('src:d5-ashoka');
    expect(ids('Mauryan', false)).not.toContain('src:d5-ashoka');
    expect(ids('Montezuma')).toContain('src:d8-cortes');
    expect(ids('Sao Salvador')).toContain('src:d9-afonso');
    expect(ids('Oneg Shabbat')).toContain('src:d11-archive');
    expect(ids('Genghis Khan').length).toBeGreaterThan(0);
  });

  it('treats geniza/genizah and Fustat/Old Cairo as one', () => {
    expect(ids('genizah')).toContain('isrc:s-test-letter');
    expect(ids('geniza')).toContain('isrc:s-test-letter');
    expect(ids('Old Cairo')).toContain('case:test-geniza');
    expect(ids('Fustat')).toContain('case:test-geniza');
  });

  it('ignores diacritics and case', () => {
    expect(ids('ibn fadlan')).toContain('src:d6-ibn-fadlan');
    expect(ids('ÇATALHÖYÜK')).toContain('src:d2-catal');
    expect(ids('catal huyuk')).toContain('src:d2-catal');
  });

  it('requires every concept and does not lose results to synonym phrases', () => {
    const both = ids('oracle Shang');
    expect(both).toContain('src:d3-oracle');
    for (const id of both) {
      const r = cat.byId.get(id)!;
      expect(/oracle/i.test(r.text) && /shang/i.test(r.text)).toBe(true);
    }
    expect(ids('slave trade').length).toBeGreaterThanOrEqual(ids('slave trade', false).length);
  });

  it('filters by facets, and counts facets without their own filter', () => {
    const all = search(cat, '');
    const louvre = search(cat, '', { repository: ['Louvre, Paris'] });
    expect(louvre.hits.map((h) => h.rec.id)).toEqual(['src:d3-hammurabi']);
    // The repository facet still lists other repositories while one is selected.
    expect(louvre.facets.repository.length).toBe(all.facets.repository.length);
    const ageVi = search(cat, '', { age: [6], types: ['source'] });
    expect(ageVi.hits.every((h) => h.rec.ages.includes(6) && h.rec.type === 'source')).toBe(true);
    const medieval = search(cat, '', {
      types: ['source'],
      from: 1000,
      to: 1500,
      dateBy: 'made',
    });
    expect(medieval.hits.map((h) => h.rec.id)).toEqual(expect.arrayContaining(['src:d7-ordinance', 'src:d6-al-bakri']));
    expect(medieval.hits.map((h) => h.rec.id)).not.toContain('src:d3-hammurabi');
  });

  it('every synonym group parses as one concept', () => {
    for (const g of SYNONYMS)
      for (const t of g.terms) {
        const c = parseQuery(t);
        expect(c.length, t).toBe(1);
        expect(c[0].group?.key, t).toBe(g.key);
      }
  });
});
