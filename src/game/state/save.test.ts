import { describe, expect, it } from 'vitest';
import { exportSave, importSave, freshSave, getExt } from './save';

describe('save management', () => {
  it('round-trips through export and import', () => {
    const d = freshSave();
    d.insight = 123;
    d.stationsDone['d1-x'] = true;
    getExt(d, 'investigations', () => ({ q1: { known: ['a'] } }));
    const back = importSave(exportSave(d));
    expect(back.insight).toBe(123);
    expect(back.stationsDone['d1-x']).toBe(true);
    expect((back.ext as Record<string, unknown>).investigations).toEqual({ q1: { known: ['a'] } });
  });
  it('fills in new settings for old saves', () => {
    const old = { ...freshSave(), settings: { music: 0.2 } };
    const back = importSave(JSON.stringify(old));
    expect(back.settings.music).toBe(0.2);
    expect(back.settings.textScale).toBe(1);
    expect(back.settings.density).toBe('calm');
  });
  it('rejects files that are not saves', () => {
    expect(() => importSave('{"hello":1}')).toThrow();
    expect(() => importSave('not json')).toThrow();
  });
});
