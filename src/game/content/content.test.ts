import { describe, expect, it } from 'vitest';
import { AGES, VIVA } from './index';
import { validateAges } from './validate';

describe('CHRONICLE content', () => {
  it('loads the ages in order', () => {
    expect(AGES.length).toBeGreaterThan(0);
    AGES.forEach((a, i) => expect(a.num).toBe(i + 1));
  });

  it('passes structural validation', () => {
    expect(validateAges(AGES, VIVA)).toEqual([]);
  });
});
