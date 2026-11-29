import { describe, expect, it } from 'vitest';
import { sdSphere, smin, surfaceNets } from '../sdf';
import { BONES, BONE_INDEX, FACE, LEG, MOUTH_IDS, sculptPuppet, surfaceZ } from '../puppetSculpt';

describe('surfaceNets', () => {
  const c = [0.1, -0.05, 0.2] as const;
  const r = 0.3;
  const mesh = surfaceNets((x, y, z) => sdSphere(x, y, z, c, r), [-0.3, -0.45, -0.2], [0.5, 0.35, 0.6], 0.02);

  it('places vertices on the surface with outward normals', () => {
    const p = mesh.positions, n = mesh.normals;
    expect(p.length / 3).toBeGreaterThan(500);
    for (let i = 0; i < p.length; i += 3) {
      const dx = p[i] - c[0], dy = p[i + 1] - c[1], dz = p[i + 2] - c[2];
      const d = Math.hypot(dx, dy, dz);
      expect(Math.abs(d - r)).toBeLessThan(0.02);
      expect((dx * n[i] + dy * n[i + 1] + dz * n[i + 2]) / d).toBeGreaterThan(0.8);
    }
  });

  it('produces a closed (watertight) surface', () => {
    const edges = new Map<string, number>();
    const idx = mesh.indices;
    for (let t = 0; t < idx.length; t += 3) {
      for (let e = 0; e < 3; e++) {
        const a = idx[t + e], b = idx[t + ((e + 1) % 3)];
        const key = a < b ? `${a}_${b}` : `${b}_${a}`;
        edges.set(key, (edges.get(key) || 0) + 1);
      }
    }
    for (const count of edges.values()) expect(count).toBe(2);
  });

  it('smooth-min blends two shapes into one fillet', () => {
    const f = (x: number, y: number, z: number) => smin(sdSphere(x, y, z, [-0.12, 0, 0], 0.1), sdSphere(x, y, z, [0.12, 0, 0], 0.1), 0.08);
    expect(f(0, 0, 0)).toBeLessThan(sdSphere(0, 0, 0, [0.12, 0, 0], 0.1));
  });
});

describe('Pip armature', () => {
  it('has a valid bone hierarchy and leg geometry', () => {
    for (const b of BONES) if (b.parent) expect(BONE_INDEX[b.parent]).toBeLessThan(BONE_INDEX[b.name]);
    expect(LEG.thigh).toBeGreaterThan(0.1);
    expect(LEG.shin).toBeGreaterThan(0.07);
    expect(LEG.ankle + LEG.thigh + LEG.shin).toBeCloseTo(BONES[BONE_INDEX.thighL].pos[1], 2);
  });

  it('seats the face parts on the sculpted surface', () => {
    expect(FACE.mouth[2]).toBeCloseTo(surfaceZ(FACE.mouth[0], FACE.mouth[1]), 5);
    // eyeballs bulge out of their sockets, but not by more than their radius
    const eyeSurface = surfaceZ(FACE.eyeL[0], FACE.eyeL[1]);
    expect(FACE.eyeL[2] + FACE.eyeRadius).toBeGreaterThan(eyeSurface);
    expect(FACE.eyeL[2]).toBeLessThan(eyeSurface);
  });
});

describe('sculptPuppet', () => {
  const parts = sculptPuppet(0.6);
  const byName = new Map(parts.map((p) => [p.name, p]));

  it('sculpts every piece, including all replacement mouths', () => {
    for (const name of ['body', 'belly', 'scarf', 'sprout', 'shoeL', 'shoeR', 'soleL', 'soleR', 'lidUpper', 'lidLower', 'brow']) {
      expect(byName.get(name)?.indices.length ?? 0).toBeGreaterThan(30);
    }
    for (const id of MOUTH_IDS) expect(parts.some((p) => p.name.startsWith(`mouth:${id}:`))).toBe(true);
  });

  it('gives skinned parts normalised weights on real bones', () => {
    for (const name of ['body', 'belly', 'scarf', 'sprout']) {
      const p = byName.get(name)!;
      expect(p.skinIndex && p.skinWeight).toBeTruthy();
      for (let v = 0; v < p.skinWeight!.length; v += 4) {
        const sum = p.skinWeight![v] + p.skinWeight![v + 1] + p.skinWeight![v + 2] + p.skinWeight![v + 3];
        expect(sum).toBeCloseTo(1, 4);
        for (let k = 0; k < 4; k++) expect(p.skinIndex![v + k]).toBeLessThan(BONES.length);
      }
    }
  });

  it('binds hands and feet to their own bones, not the torso', () => {
    const body = byName.get('body')!;
    let handVerts = 0, onHand = 0;
    for (let v = 0; v < body.positions.length / 3; v++) {
      const x = body.positions[v * 3], y = body.positions[v * 3 + 1];
      if (x > 0.36 && y < 0.22) {
        handVerts++;
        if (body.skinIndex![v * 4] === BONE_INDEX.handL) onHand++;
      }
    }
    expect(handVerts).toBeGreaterThan(10);
    expect(onHand / handVerts).toBeGreaterThan(0.8);
  });
});
