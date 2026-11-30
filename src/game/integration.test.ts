import { describe, expect, it } from 'vitest';
import { INVESTIGATIONS } from './investigation';
import { getMap } from './town/maps';

/** Every investigation can be played: its map exists and provides every anchor and sketch region it needs. */
describe('v4 integration', () => {
  for (const q of INVESTIGATIONS) {
    it(`${q.id} has a playable map`, () => {
      const m = getMap(q.map);
      expect(m, `map ${q.map}`).toBeTruthy();
      if (!m) return;
      const anchors = new Set(Object.keys((m as unknown as { anchors: Record<string, unknown> }).anchors || {}));
      const need = ['spawn', 'archive-door', ...q.anchors.map((a) => a.id), ...q.characters.map((c) => c.anchor), ...q.hotspots.map((h) => h.anchor)];
      expect([...new Set(need)].filter((a) => !anchors.has(a)), `${q.map} missing anchors`).toEqual([]);
      const regions = JSON.stringify(m);
      expect(q.sketchRegions.filter((r) => !regions.includes(`"${r}"`)), `${q.map} missing sketch regions`).toEqual([]);
    });
  }
});
