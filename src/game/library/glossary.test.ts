import { describe, expect, it } from 'vitest';
import { AGES } from '../content';
import { buildCatalogue } from './catalogue';
import { GLOSSARY } from './glossary';
import { fold } from './text';

function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (k !== 'id') strings(x, out);
  return out;
}

const corpus = fold(strings(AGES).join(' \n '));
const cat = buildCatalogue(AGES, []);

describe('glossary', () => {
  it('has at least 150 distinct terms', () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(150);
    const terms = GLOSSARY.map((g) => fold(g.term));
    expect(new Set(terms).size).toBe(terms.length);
  });

  it('every content-based term occurs in the verified content', () => {
    const missing = GLOSSARY.filter((g) => g.basis === 'content' && ![g.term, ...(g.alt || [])].some((t) => corpus.includes(fold(t).replace(/\s*\([^)]*\)/g, ''))));
    expect(missing.map((g) => g.term)).toEqual([]);
  });

  it('every reference-based term names its reference', () => {
    for (const g of GLOSSARY) if (g.basis === 'reference') expect(g.ref, g.term).toBeTruthy();
  });

  it('points only to catalogue records that exist', () => {
    for (const g of GLOSSARY) for (const id of g.see || []) expect(cat.byId.has(id), `${g.term} → ${id}`).toBe(true);
  });
});
