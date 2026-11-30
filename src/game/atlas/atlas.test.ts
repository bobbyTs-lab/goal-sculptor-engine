import { describe, expect, it } from 'vitest';
import { BIB, cite } from './bib';
import { FEATURES, PERIODS, QUESTIONS, VIEWS, cityName, estimateFor, featureById, filtered, isCity, isPath, isPolity, matches, visibleIn, LAYERS, REGIONS } from './query';
import { NODE_BY_ID } from '../knowledge/graph';
import type { City, Feature } from './types';

const STATUSES = ['consensus', 'strong', 'disputed', 'uncertain', 'minority', 'fiction'];
const regionIds = new Set(REGIONS.map((r) => r.id));
const layerIds = new Set(LAYERS.map((l) => l.id));

/** Canvas labels use the bitmap font: ASCII, accented Latin letters and a few marks. */
function canvasSafe(s: string) {
  for (const ch of s) {
    if (/[\x20-\x7e]/.test(ch)) continue;
    if ('ʿʾ–—·…×°'.includes(ch)) continue;
    const base = ch.normalize('NFD')[0];
    if (/[A-Za-z]/.test(base)) continue;
    if ('øØłŁßæÆœŒıü'.includes(ch)) continue;
    return false;
  }
  return true;
}

describe('atlas data: every feature', () => {
  it('has a unique id', () => {
    const ids = FEATURES.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(FEATURES.map((f) => [f.id, f] as [string, Feature]))('%s has a period, a source and sound fields', (_id, f) => {
    expect(f.from).toBeLessThanOrEqual(f.to);
    expect(f.when.trim().length).toBeGreaterThan(0);
    expect(PERIODS.some((p) => visibleIn(f, p))).toBe(true);
    expect(f.sources.length).toBeGreaterThan(0);
    for (const s of f.sources) expect(cite(s), `unknown source ${s} in ${f.id}`).toBeDefined();
    expect(f.summary.length).toBeGreaterThan(20);
    expect(f.summary.length).toBeLessThan(420);
    expect(STATUSES).toContain(f.status);
    expect(f.status).not.toBe('fiction');
    expect(regionIds.has(f.region)).toBe(true);
    expect(layerIds.has(f.layer)).toBe(true);
    for (const n of f.nodes || []) expect(NODE_BY_ID.has(n), `unknown node ${n} in ${f.id}`).toBe(true);
    expect(canvasSafe(f.name), `canvas-unsafe name ${f.name}`).toBe(true);
  });

  it('disputed features explain the dispute', () => {
    for (const f of FEATURES) {
      if (f.status !== 'disputed') continue;
      const explained = !!f.dispute || (isCity(f) && f.estimates.some((e) => !!e.note));
      expect(explained, `${f.id} is disputed but does not say why`).toBe(true);
    }
  });
});

describe('atlas data: no crisp borders', () => {
  it('no feature carries a border, polygon or outline', () => {
    for (const f of FEATURES) {
      for (const k of Object.keys(f)) expect(['border', 'borders', 'polygon', 'outline', 'boundary', 'boundaries', 'coords']).not.toContain(k);
    }
  });

  it('every polity is a soft region with an uncertainty halo', () => {
    for (const f of FEATURES.filter(isPolity)) {
      expect(f.radiusKm).toBeGreaterThan(0);
      expect(f.uncertaintyKm, `${f.id} halo too thin`).toBeGreaterThanOrEqual(Math.min(100, f.radiusKm * 0.15));
      expect((f.lobes || []).length).toBeLessThanOrEqual(12);
      for (const l of f.lobes || []) expect(l.radiusKm).toBeGreaterThan(0);
      expect(Math.abs(f.lat)).toBeLessThanOrEqual(90);
    }
  });
});

describe('atlas data: geometry and numbers', () => {
  it('paths have valid points', () => {
    for (const f of FEATURES.filter(isPath)) {
      for (const line of [f.path, ...(f.branches || [])]) {
        expect(line.length).toBeGreaterThanOrEqual(2);
        for (const [lon, lat] of line) {
          expect(Math.abs(lat)).toBeLessThanOrEqual(90);
          expect(lon).toBeGreaterThan(-400);
          expect(lon).toBeLessThan(400);
        }
      }
    }
  });

  it('city estimates are ranges with sources, or say why there is none', () => {
    for (const c of FEATURES.filter(isCity) as City[]) {
      expect(c.estimates.length > 0 || !!c.noEstimate, c.id).toBe(true);
      for (const e of c.estimates) {
        expect(e.low).toBeGreaterThan(0);
        expect(e.high).toBeGreaterThanOrEqual(e.low);
        expect(e.sources.length).toBeGreaterThan(0);
        for (const s of e.sources) expect(cite(s), `${c.id}: ${s}`).toBeDefined();
      }
    }
  });

  it('has the expected breadth', () => {
    const count = (l: string) => FEATURES.filter((f) => f.layer === l).length;
    expect(count('polities')).toBeGreaterThanOrEqual(80);
    expect(count('cities')).toBeGreaterThanOrEqual(30);
    expect(count('routes')).toBeGreaterThanOrEqual(15);
    expect(count('migrations')).toBeGreaterThanOrEqual(10);
    expect(count('diffusion')).toBeGreaterThanOrEqual(15);
    expect(count('agriculture')).toBeGreaterThanOrEqual(8);
    expect(count('exploration')).toBeGreaterThanOrEqual(10);
    expect(count('infrastructure')).toBeGreaterThanOrEqual(10);
  });
});

describe('periods, questions and bibliography', () => {
  it('has about sixteen periods, in order, covering all twelve Ages', () => {
    expect(PERIODS.length).toBeGreaterThanOrEqual(15);
    expect(PERIODS.length).toBeLessThanOrEqual(18);
    for (let i = 1; i < PERIODS.length; i++) expect(PERIODS[i].year).toBeGreaterThan(PERIODS[i - 1].year);
    for (let a = 1; a <= 12; a++) expect(PERIODS.some((p) => p.age === a), `Age ${a}`).toBe(true);
    for (const p of PERIODS) {
      expect(p.from).toBeLessThanOrEqual(p.year);
      expect(p.to).toBeGreaterThanOrEqual(p.year);
    }
  });

  it('every period has something on the map', () => {
    for (const p of PERIODS) expect(FEATURES.filter((f) => visibleIn(f, p)).length, p.id).toBeGreaterThanOrEqual(p.age === 1 ? 4 : 8);
  });

  it('questions reference real periods, features and sources', () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(4);
    for (const q of QUESTIONS) {
      for (const p of q.periods) expect(PERIODS.some((x) => x.id === p)).toBe(true);
      for (const h of q.highlight) expect(featureById(h), `${q.id}: ${h}`).toBeDefined();
      for (const s of q.sources) expect(cite(s)).toBeDefined();
      for (const n of q.nodes || []) expect(NODE_BY_ID.has(n), `${q.id}: ${n}`).toBe(true);
      if (q.view) expect(VIEWS[q.view]).toBeDefined();
      // every highlighted feature shows in at least one of the question's periods
      for (const h of q.highlight) expect(q.periods.some((p) => visibleIn(featureById(h)!, PERIODS.find((x) => x.id === p)!)), `${q.id}: ${h}`).toBe(true);
    }
  });

  it('bibliography entries are complete', () => {
    for (const [k, c] of Object.entries(BIB)) {
      expect(c.author.trim().length, k).toBeGreaterThan(2);
      expect(c.work.trim().length, k).toBeGreaterThan(2);
      expect(c.year, k).toBeGreaterThanOrEqual(1800);
      expect(c.year, k).toBeLessThanOrEqual(2026);
    }
  });
});

describe('atlas logic', () => {
  const p = (id: string) => PERIODS.find((x) => x.id === id)!;

  it('shows polities alive at the snapshot year and movements overlapping the window', () => {
    expect(visibleIn(featureById('pol-rome')!, p('p09'))).toBe(true);
    expect(visibleIn(featureById('pol-rome')!, p('p10'))).toBe(false);
    expect(visibleIn(featureById('dif-black-death')!, p('p12'))).toBe(true);
    expect(visibleIn(featureById('dif-black-death')!, p('p13'))).toBe(false);
    expect(visibleIn(featureById('env-doggerland')!, p('p03'))).toBe(true);
    expect(visibleIn(featureById('env-doggerland')!, p('p06'))).toBe(false);
    // farming origins stay on the map once begun
    expect(visibleIn(featureById('agri-sw-asia')!, p('p17'))).toBe(true);
  });

  it('picks the nearest estimate within four centuries', () => {
    const c = featureById('city-changan') as City;
    expect(estimateFor(c, p('p09'))!.year).toBe(2);
    expect(estimateFor(c, p('p10'))!.year).toBe(750);
    const tokyo = featureById('city-edo') as City;
    expect(estimateFor(tokyo, p('p17'))!.year).toBe(2018);
    expect(estimateFor(tokyo, p('p15'))).toBeUndefined();
  });

  it('names cities by period', () => {
    const c = featureById('city-constantinople') as City;
    expect(cityName(c, 1300).name).toBe('Constantinople');
    expect(cityName(c, 1700).name).toBe('Istanbul');
  });

  it('searches without accents and filters by region', () => {
    expect(matches(featureById('city-catal')!, 'catalhoyuk')).toBe(true);
    expect(matches(featureById('pol-abbasid')!, 'abbasid')).toBe(true);
    const fl = filtered(p('p12'), { layers: new Set(['polities']), region: 'africa', query: '' });
    expect(fl.length).toBeGreaterThan(2);
    expect(fl.every((f) => f.region === 'africa')).toBe(true);
  });
});

describe('atlas map labels', () => {
  it('wraps long names instead of truncating them, and uses short forms only when needed', async () => {
    const { labelLines, wrapLabel } = await import('./render');
    const { measure } = await import('../engine/font');
    expect(wrapLabel('Aboriginal and Torres Strait Islander nations', 70).length).toBeGreaterThan(1);
    for (const f of FEATURES) {
      if (f.short) {
        expect(f.short.length, f.id).toBeLessThan(f.name.length);
        expect(canvasSafe(f.short), f.id).toBe(true);
      }
      for (const maxW of [44, 70, 84]) {
        const lines = labelLines(f.name, f.short, maxW, '*');
        expect(lines.join(' '), f.id).not.toContain('…');
        expect(lines.length, f.id).toBeLessThanOrEqual(3);
        // Every word of the label is shown: the full name, or the short form whole.
        expect([f.name, f.short], f.id).toContain(lines.join(' ').replace(/\*$/, ''));
      }
      if (measure(f.name) <= 84) expect(labelLines(f.name, f.short, 84)).toEqual([f.name]);
    }
    expect(labelLines('Harappan (Indus) civilisation', 'Harappan', 70)).toEqual(['Harappan']);
  });
});
