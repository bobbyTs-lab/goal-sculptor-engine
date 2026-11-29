/**
 * Signed-distance "sculpting" for the puppet.
 *
 * Real clay puppets are sculpted as one continuous body over an armature,
 * with smoothed fillets where limbs meet, not assembled from perfect
 * primitives. We get the same thing by modelling with smooth CSG on signed
 * distance fields (Quilez's polynomial smooth-min) and meshing the zero
 * level set once at load with Surface Nets (Gibson 1998; the "naive surface
 * nets" formulation popularised by Lysenko), which yields smooth, evenly
 * spaced, indexed quads that skin well.
 */

export type SDF = (x: number, y: number, z: number) => number;
export type V3 = readonly [number, number, number];

/** Polynomial smooth minimum; k is the blend radius in world units. */
export function smin(a: number, b: number, k: number): number {
  if (k <= 0) return Math.min(a, b);
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

/** Smooth maximum (smooth intersection / subtraction with -b). */
export function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

export function sdSphere(x: number, y: number, z: number, c: V3, r: number): number {
  return Math.hypot(x - c[0], y - c[1], z - c[2]) - r;
}

/** Ellipsoid bound (Quilez): exact on the surface, a good bound near it. */
export function sdEllipsoid(x: number, y: number, z: number, c: V3, r: V3): number {
  const px = x - c[0], py = y - c[1], pz = z - c[2];
  const k0 = Math.hypot(px / r[0], py / r[1], pz / r[2]);
  const k1 = Math.hypot(px / (r[0] * r[0]), py / (r[1] * r[1]), pz / (r[2] * r[2]));
  if (k1 < 1e-12) return -Math.min(r[0], r[1], r[2]);
  return (k0 * (k0 - 1)) / k1;
}

/** Tapered capsule between a (radius r1) and b (radius r2) — Quilez's round cone. */
export function sdRoundCone(x: number, y: number, z: number, a: V3, b: V3, r1: number, r2: number): number {
  const bax = b[0] - a[0], bay = b[1] - a[1], baz = b[2] - a[2];
  const l2 = bax * bax + bay * bay + baz * baz;
  const rr = r1 - r2;
  const a2 = l2 - rr * rr;
  const il2 = 1 / l2;
  const pax = x - a[0], pay = y - a[1], paz = z - a[2];
  const yy = pax * bax + pay * bay + paz * baz;
  const zz = yy - l2;
  const qx = pax * l2 - bax * yy, qy = pay * l2 - bay * yy, qz = paz * l2 - baz * yy;
  const x2 = qx * qx + qy * qy + qz * qz;
  const y2 = yy * yy * l2;
  const z2 = zz * zz * l2;
  const k = Math.sign(rr) * rr * rr * x2;
  if (Math.sign(zz) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2;
  if (Math.sign(yy) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1;
  return (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - r1;
}

/** Ring around the Y axis through c, major radius R, tube radius r. */
export function sdTorusY(x: number, y: number, z: number, c: V3, R: number, r: number): number {
  const qx = Math.hypot(x - c[0], z - c[2]) - R;
  return Math.hypot(qx, y - c[1]) - r;
}

export interface MeshData {
  positions: Float32Array;
  normals: Float32Array;
  indices: Uint32Array;
}

/**
 * Mesh the zero level set of f inside [min, max] with cell size `cell`.
 * A coarse pre-pass skips exact evaluation far from the surface (where only
 * the sign matters), so cost scales with surface area rather than volume.
 */
export function surfaceNets(f: SDF, min: V3, max: V3, cell: number): MeshData {
  const nx = Math.max(2, Math.ceil((max[0] - min[0]) / cell) + 1);
  const ny = Math.max(2, Math.ceil((max[1] - min[1]) / cell) + 1);
  const nz = Math.max(2, Math.ceil((max[2] - min[2]) / cell) + 1);

  // --- coarse sign/proximity pass
  const C = 4;
  const cnx = Math.ceil((nx - 1) / C) + 1, cny = Math.ceil((ny - 1) / C) + 1, cnz = Math.ceil((nz - 1) / C) + 1;
  const coarse = new Float32Array(cnx * cny * cnz);
  for (let k = 0; k < cnz; k++)
    for (let j = 0; j < cny; j++)
      for (let i = 0; i < cnx; i++)
        coarse[i + cnx * (j + cny * k)] = f(min[0] + i * C * cell, min[1] + j * C * cell, min[2] + k * C * cell);
  // a fine sample within this distance of a coarse sample whose |f| exceeds
  // the band can't be on the other side of the surface (generous Lipschitz margin)
  const band = C * cell * 1.25;

  const vals = new Float32Array(nx * ny * nz);
  for (let k = 0; k < nz; k++) {
    const ck = Math.min(cnz - 1, Math.round(k / C));
    const z = min[2] + k * cell;
    for (let j = 0; j < ny; j++) {
      const cj = Math.min(cny - 1, Math.round(j / C));
      const y = min[1] + j * cell;
      for (let i = 0; i < nx; i++) {
        const ci = Math.min(cnx - 1, Math.round(i / C));
        const cv = coarse[ci + cnx * (cj + cny * ck)];
        vals[i + nx * (j + ny * k)] = Math.abs(cv) > band ? cv : f(min[0] + i * cell, y, z);
      }
    }
  }

  // --- one vertex per sign-changing cell, at the mean of its edge crossings
  const cx = nx - 1, cy = ny - 1, cz = nz - 1;
  const cellVert = new Int32Array(cx * cy * cz).fill(-1);
  const pos: number[] = [];
  const corner = new Float64Array(8);
  const E: [number, number][] = [
    [0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  for (let k = 0; k < cz; k++)
    for (let j = 0; j < cy; j++)
      for (let i = 0; i < cx; i++) {
        let mask = 0;
        for (let c = 0; c < 8; c++) {
          const v = vals[i + (c & 1) + nx * (j + ((c >> 1) & 1) + ny * (k + ((c >> 2) & 1)))];
          corner[c] = v;
          if (v < 0) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;
        let sx = 0, sy = 0, sz = 0, n = 0;
        for (const [a, b] of E) {
          const va = corner[a], vb = corner[b];
          if (va < 0 === vb < 0) continue;
          const t = va / (va - vb);
          sx += (a & 1) + t * ((b & 1) - (a & 1));
          sy += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1));
          sz += ((a >> 2) & 1) + t * (((b >> 2) & 1) - ((a >> 2) & 1));
          n++;
        }
        cellVert[i + cx * (j + cy * k)] = pos.length / 3;
        pos.push(min[0] + (i + sx / n) * cell, min[1] + (j + sy / n) * cell, min[2] + (k + sz / n) * cell);
      }

  // --- quads across every sign-changing grid edge
  const idx: number[] = [];
  const cv = (i: number, j: number, k: number) => (i < 0 || j < 0 || k < 0 || i >= cx || j >= cy || k >= cz ? -1 : cellVert[i + cx * (j + cy * k)]);
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) idx.push(a, c, b, a, d, c);
    else idx.push(a, b, c, a, c, d);
  };
  for (let k = 0; k < nz; k++)
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const v0 = vals[i + nx * (j + ny * k)];
        const in0 = v0 < 0;
        if (i < nx - 1 && in0 !== vals[i + 1 + nx * (j + ny * k)] < 0)
          quad(cv(i, j - 1, k - 1), cv(i, j, k - 1), cv(i, j, k), cv(i, j - 1, k), !in0);
        if (j < ny - 1 && in0 !== vals[i + nx * (j + 1 + ny * k)] < 0)
          quad(cv(i - 1, j, k - 1), cv(i - 1, j, k), cv(i, j, k), cv(i, j, k - 1), !in0);
        if (k < nz - 1 && in0 !== vals[i + nx * (j + ny * (k + 1))] < 0)
          quad(cv(i - 1, j - 1, k), cv(i, j - 1, k), cv(i, j, k), cv(i - 1, j, k), !in0);
      }

  const positions = new Float32Array(pos);
  const indices = new Uint32Array(idx);
  const normals = computeNormals(positions, indices);
  return { positions, normals, indices: new Uint32Array(idx) };
}

/** Area-weighted vertex normals. */
export function computeNormals(positions: Float32Array, indices: Uint32Array): Float32Array {
  const n = new Float32Array(positions.length);
  for (let t = 0; t < indices.length; t += 3) {
    const a = indices[t] * 3, b = indices[t + 1] * 3, c = indices[t + 2] * 3;
    const e1x = positions[b] - positions[a], e1y = positions[b + 1] - positions[a + 1], e1z = positions[b + 2] - positions[a + 2];
    const e2x = positions[c] - positions[a], e2y = positions[c + 1] - positions[a + 1], e2z = positions[c + 2] - positions[a + 2];
    const nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x;
    for (const v of [a, b, c]) {
      n[v] += nx;
      n[v + 1] += ny;
      n[v + 2] += nz;
    }
  }
  for (let v = 0; v < n.length; v += 3) {
    const l = Math.hypot(n[v], n[v + 1], n[v + 2]) || 1;
    n[v] /= l;
    n[v + 1] /= l;
    n[v + 2] /= l;
  }
  return n;
}

/**
 * Push vertices along their normals by `amount(x, y, z)` (hand-made lumps),
 * then recompute normals. Cheaper than adding noise inside the field, and
 * identical for displacements this small.
 */
export function displace(mesh: MeshData, amount: (x: number, y: number, z: number) => number): MeshData {
  const p = mesh.positions, nr = mesh.normals;
  for (let v = 0; v < p.length; v += 3) {
    const a = amount(p[v], p[v + 1], p[v + 2]);
    p[v] += nr[v] * a;
    p[v + 1] += nr[v + 1] * a;
    p[v + 2] += nr[v + 2] * a;
  }
  mesh.normals = computeNormals(p, mesh.indices);
  return mesh;
}
