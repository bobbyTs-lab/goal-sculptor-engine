import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm3 } from './math';

/**
 * Geometry helpers for the hand-made look. Nothing in a real clay set is a
 * perfect primitive, so every shape is welded and then gently lumped so its
 * *silhouette* is irregular — shading detail alone can't fix a CG-perfect outline.
 */

/** Strip UVs, weld seams (so lumps don't crack open) and compute smooth normals. */
export function weld(geo: THREE.BufferGeometry): THREE.BufferGeometry {
  for (const name of Object.keys(geo.attributes)) {
    if (name !== 'position' && name !== 'normal') geo.deleteAttribute(name);
  }
  geo.deleteAttribute('normal');
  const g = mergeVertices(geo, 1e-4);
  g.computeVertexNormals();
  return g;
}

/** Displace along normals by fractal noise. amp/freq in world units. */
export function lumpify(geo: THREE.BufferGeometry, amp: number, freq: number, seed: number, octaves = 3): THREE.BufferGeometry {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const nor = geo.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const n = fbm3(x * freq, y * freq, z * freq, seed, octaves);
    pos.setXYZ(i, x + nor.getX(i) * n * amp, y + nor.getY(i) * n * amp, z + nor.getZ(i) * n * amp);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

export function clay(geo: THREE.BufferGeometry, amp: number, freq: number, seed: number): THREE.BufferGeometry {
  return lumpify(weld(geo), amp, freq, seed);
}

/** Apply a per-vertex position transform, then recompute normals. */
export function warp(geo: THREE.BufferGeometry, fn: (v: THREE.Vector3) => void): THREE.BufferGeometry {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    fn(v);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export function ellipsoid(rx: number, ry: number, rz: number, seg = 40): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(1, seg, Math.max(8, Math.round(seg * 0.7)));
  g.scale(rx, ry, rz);
  return g;
}

/** Rounded box with dense faces so lumps and boil have vertices to move. */
export function roundedBox(w: number, h: number, d: number, radius: number, density = 14): THREE.BufferGeometry {
  const seg = (s: number) => Math.max(2, Math.round(s * density));
  const g = new THREE.BoxGeometry(w, h, d, seg(w), seg(h), seg(d));
  const ix = w / 2 - radius, iy = h / 2 - radius, iz = d / 2 - radius;
  const c = new THREE.Vector3();
  warp(g, (v) => {
    c.set(THREE.MathUtils.clamp(v.x, -ix, ix), THREE.MathUtils.clamp(v.y, -iy, iy), THREE.MathUtils.clamp(v.z, -iz, iz));
    const dx = v.x - c.x, dy = v.y - c.y, dz = v.z - c.z;
    const len = Math.hypot(dx, dy, dz);
    if (len > 1e-6) v.set(c.x + (dx / len) * radius, c.y + (dy / len) * radius, c.z + (dz / len) * radius);
  });
  return g;
}

/** A hand-rolled, puffy five-point star in the XY plane. */
export function puffyStar(outer: number, inner: number, thickness: number): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(1, 96, 48);
  g.rotateX(Math.PI / 2); // poles on Z so longitude lines run out to the tips
  warp(g, (v) => {
    const a = Math.atan2(v.y, v.x);
    const k = Math.pow(0.5 + 0.5 * Math.cos(5 * (a - Math.PI / 2)), 2.2);
    const r = inner + (outer - inner) * k;
    // thinner toward the tips, like a pinched-out point of clay
    v.set(v.x * r, v.y * r, v.z * thickness * (1 - 0.45 * k));
  });
  return g;
}

/** Tapered, gently bent tube along +Y from y=0 to y=height. */
export function bentTube(r0: number, r1: number, height: number, bendX: number, bendZ: number, radial = 20, rows = 24): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(1, 1, height, radial, rows, false);
  g.translate(0, height / 2, 0);
  warp(g, (v) => {
    const t = THREE.MathUtils.clamp(v.y / height, 0, 1);
    const r = r0 + (r1 - r0) * t;
    v.x = v.x * r + bendX * t * t;
    v.z = v.z * r + bendZ * t * t;
  });
  return g;
}

export function merge(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const prepared = geos.map((g) => {
    const n = g.index ? g : mergeVertices(g, 1e-5);
    for (const name of Object.keys(n.attributes)) if (name !== 'position' && name !== 'normal') n.deleteAttribute(name);
    if (!n.attributes.normal) n.computeVertexNormals();
    return n;
  });
  const m = mergeGeometries(prepared, false);
  if (!m) throw new Error('[clay] mergeGeometries failed');
  return m;
}
