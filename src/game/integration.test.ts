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

describe('the door home', () => {
  it('reads a waiting desk hotspot before returning to the Archive, then leads home', async () => {
    const { doorHotspot, doorSpot } = await import('./director');
    for (const q of INVESTIGATIONS) {
      const door = q.hotspots.filter((h) => h.anchor === 'archive-door');
      for (const h of door) {
        const known = new Set<string>(h.requires || []);
        const c = { knows: (id: string) => known.has(id), knowsAll: (ids?: string[]) => (ids || []).every((id) => known.has(id)) };
        let read = false;
        const wasRead = () => read;
        expect(doorHotspot(q, c, wasRead), `${q.id}: desk hotspot reachable`).toBe(h);
        expect(doorSpot(q, c, wasRead).label).toBe(h.label);
        for (const g of h.gives || []) known.add(g);
        read = true;
        expect(doorHotspot(q, c, wasRead), `${q.id}: door leads home after reading`).toBeUndefined();
        expect(doorSpot(q, c, wasRead).label).toBe('Return to the Archive');
      }
    }
  });
});
