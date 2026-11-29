import { fbm3, smoothstep } from './math';
import { displace, sdEllipsoid, sdRoundCone, sdSphere, smax, smin, surfaceNets, type V3 } from './sdf';

/**
 * Pip, sculpted. Pure data + functions (no three.js) so it can run in a Web
 * Worker at load and be unit-tested.
 *
 * Built like a real stop-motion puppet:
 *  - one continuous body over an armature (skeleton), limbs blended into the
 *    torso with smoothed fillets, hand-made irregularity in the silhouette;
 *  - eyeballs set into sockets, separate clay eyelids and brows;
 *  - a set of replacement mouths pressed into a mouth socket;
 *  - shoes, sole, belly patch and scarf as separate pieces of differently
 *    coloured clay pressed on, with the seams that implies.
 * Character space: feet on y = 0, facing +Z, Pip's left is +X. ~1.1 units tall.
 */

export interface BoneDef {
  name: string;
  parent: string | null;
  /** Rest position in character space. Bones carry no rest rotation. */
  pos: V3;
}

const L = (x: number, y: number, z: number): V3 => [x, y, z];
const mirror = (p: V3, s: number): V3 => [p[0] * s, p[1], p[2]];

// --- rest skeleton (A-pose) ---------------------------------------------------
const SHOULDER = L(0.232, 0.505, 0.0);
const ELBOW = L(0.333, 0.372, 0.022);
const WRIST = L(0.37, 0.252, 0.042);
const HIP = L(0.105, 0.31, 0.0);
const KNEE = L(0.11, 0.166, 0.012);
const ANKLE = L(0.115, 0.07, 0.0);
const SPROUT_BASE = L(0.0, 0.982, -0.02);
const SPROUT_TIP = L(0.007, 1.048, -0.022);
const KNOT = L(0.158, 0.574, 0.205);
const TAIL_TIP = L(0.205, 0.45, 0.24);

export const BONES: BoneDef[] = [
  { name: 'root', parent: null, pos: L(0, 0, 0) },
  { name: 'hips', parent: 'root', pos: L(0, 0.4, 0) },
  { name: 'spine', parent: 'hips', pos: L(0, 0.56, 0) },
  { name: 'head', parent: 'spine', pos: L(0, 0.7, 0) },
  { name: 'sprout1', parent: 'head', pos: SPROUT_BASE },
  { name: 'sprout2', parent: 'sprout1', pos: SPROUT_TIP },
  { name: 'scarfTail', parent: 'spine', pos: KNOT },
  { name: 'scarfTip', parent: 'scarfTail', pos: L(0.185, 0.51, 0.225) },
  ...[1, -1].flatMap((s) => {
    const n = s > 0 ? 'L' : 'R';
    return [
      { name: `arm${n}`, parent: 'spine', pos: mirror(SHOULDER, s) },
      { name: `fore${n}`, parent: `arm${n}`, pos: mirror(ELBOW, s) },
      { name: `hand${n}`, parent: `fore${n}`, pos: mirror(WRIST, s) },
      { name: `thigh${n}`, parent: 'hips', pos: mirror(HIP, s) },
      { name: `shin${n}`, parent: `thigh${n}`, pos: mirror(KNEE, s) },
      { name: `foot${n}`, parent: `shin${n}`, pos: mirror(ANKLE, s) },
    ];
  }),
];
export const BONE_INDEX: Record<string, number> = Object.fromEntries(BONES.map((b, i) => [b.name, i]));

/** Leg segment lengths, for keeping feet planted when posing. */
export const LEG = {
  thigh: Math.hypot(KNEE[0] - HIP[0], KNEE[1] - HIP[1], KNEE[2] - HIP[2]),
  shin: Math.hypot(ANKLE[0] - KNEE[0], ANKLE[1] - KNEE[1], ANKLE[2] - KNEE[2]),
  ankle: ANKLE[1],
};

// --- primitives ----------------------------------------------------------------
type Prim = { bone: string; d: (x: number, y: number, z: number) => number };

const lowerBlob = (x: number, y: number, z: number) => sdEllipsoid(x, y, z, [0, 0.47, 0.01], [0.29, 0.27, 0.27]);
const waist = (x: number, y: number, z: number) => sdEllipsoid(x, y, z, [0, 0.6, 0], [0.268, 0.13, 0.252]);
const upperBlob = (x: number, y: number, z: number) => sdEllipsoid(x, y, z, [0, 0.752, 0], [0.255, 0.25, 0.237]);

/** Torso without limbs or face carving (used to lay the belly patch on). */
function torsoCore(x: number, y: number, z: number): number {
  return smin(smin(lowerBlob(x, y, z), waist(x, y, z), 0.08), upperBlob(x, y, z), 0.12);
}

function armPrims(s: number): Prim[] {
  const n = s > 0 ? 'L' : 'R';
  const sh = mirror(SHOULDER, s), el = mirror(ELBOW, s), wr = mirror(WRIST, s);
  const palmC = L(0.384 * s, 0.212, 0.05);
  const thumbA = L(0.371 * s, 0.233, 0.07), thumbB = L(0.364 * s, 0.214, 0.1);
  return [
    { bone: `arm${n}`, d: (x, y, z) => sdRoundCone(x, y, z, sh, el, 0.046, 0.04) },
    { bone: `fore${n}`, d: (x, y, z) => sdRoundCone(x, y, z, el, wr, 0.04, 0.035) },
    {
      bone: `hand${n}`,
      d: (x, y, z) => smin(sdEllipsoid(x, y, z, palmC, [0.038, 0.048, 0.033]), sdRoundCone(x, y, z, thumbA, thumbB, 0.017, 0.014), 0.018),
    },
  ];
}

function legPrims(s: number): Prim[] {
  const n = s > 0 ? 'L' : 'R';
  const hp = mirror(HIP, s), kn = mirror(KNEE, s), an = mirror(ANKLE, s);
  return [
    { bone: `thigh${n}`, d: (x, y, z) => sdRoundCone(x, y, z, hp, kn, 0.055, 0.05) },
    { bone: `shin${n}`, d: (x, y, z) => sdRoundCone(x, y, z, kn, an, 0.05, 0.045) },
  ];
}

const BODY_PRIMS: Prim[] = [
  { bone: 'hips', d: lowerBlob },
  { bone: 'spine', d: waist },
  { bone: 'head', d: upperBlob },
  { bone: 'head', d: (x, y, z) => sdEllipsoid(x, y, z, [0.118, 0.69, 0.165], [0.07, 0.058, 0.06]) },
  { bone: 'head', d: (x, y, z) => sdEllipsoid(x, y, z, [-0.118, 0.69, 0.165], [0.07, 0.058, 0.06]) },
  { bone: 'head', d: (x, y, z) => sdEllipsoid(x, y, z, [0, 0.872, 0.142], [0.165, 0.042, 0.075]) },
  { bone: 'head', d: (x, y, z) => sdEllipsoid(x, y, z, [0, 0.735, 0.238], [0.032, 0.028, 0.03]) },
  ...armPrims(1),
  ...armPrims(-1),
  ...legPrims(1),
  ...legPrims(-1),
];

/** Hand-made irregularity: thumb-smoothed lumps, a few mm at puppet scale. */
const sculptNoise = (x: number, y: number, z: number, amp: number, seed: number) =>
  amp * fbm3(x * 7.5, y * 7.5, z * 7.5, seed, 2) + amp * 0.3 * fbm3(x * 21, y * 21, z * 21, seed + 9, 1);

// --- landmarks, seated on the sculpted surface -----------------------------------
/** Face surface (no sockets carved yet): torso + cheeks + brow shelf + nose. */
function faceSurface(x: number, y: number, z: number): number {
  let d = torsoCore(x, y, z);
  d = smin(d, sdEllipsoid(x, y, z, [0.118, 0.69, 0.165], [0.07, 0.058, 0.06]), 0.05);
  d = smin(d, sdEllipsoid(x, y, z, [-0.118, 0.69, 0.165], [0.07, 0.058, 0.06]), 0.05);
  d = smin(d, sdEllipsoid(x, y, z, [0, 0.872, 0.142], [0.165, 0.042, 0.075]), 0.06);
  d = smin(d, sdEllipsoid(x, y, z, [0, 0.735, 0.238], [0.032, 0.028, 0.03]), 0.025);
  return d;
}
/** Front-facing surface depth at (x, y): march in from outside along -Z. */
export function surfaceZ(x: number, y: number): number {
  let lo = 0, hi = 0.45;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (faceSurface(x, y, mid) < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
const EYE_R = 0.084;
const onFace = (x: number, y: number, inset: number): V3 => [x, y, surfaceZ(x, y) - inset];
export const FACE = {
  // eyeballs bulge ~45% of their radius out of snug sockets
  eyeL: onFace(0.088, 0.8, EYE_R * 0.55),
  eyeR: onFace(-0.088, 0.8, EYE_R * 0.55),
  eyeRadius: EYE_R,
  browL: onFace(0.092, 0.888, -0.004),
  browR: onFace(-0.092, 0.888, -0.004),
  mouth: onFace(0, 0.655, 0.0),
  /** Mouth socket faces slightly downward, following the face. */
  mouthTilt: 0.3,
};

const ARMS = [1, -1].map((s) => ({ prims: armPrims(s), shoulder: mirror(SHOULDER, s) }));
const LEGS = [1, -1].map((s) => ({ prims: legPrims(s), hip: mirror(HIP, s) }));

/** The continuous teal body: torso, face sculpt, arms and legs. */
export function bodySDF(x: number, y: number, z: number): number {
  let d = torsoCore(x, y, z);
  // cheeks, brow shelf and a small nose, blended in
  d = smin(d, BODY_PRIMS[3].d(x, y, z), 0.05);
  d = smin(d, BODY_PRIMS[4].d(x, y, z), 0.05);
  d = smin(d, BODY_PRIMS[5].d(x, y, z), 0.06);
  d = smin(d, BODY_PRIMS[6].d(x, y, z), 0.025);
  // eye sockets and the mouth socket
  d = smax(d, -sdSphere(x, y, z, FACE.eyeL, EYE_R + 0.004), 0.012);
  d = smax(d, -sdSphere(x, y, z, FACE.eyeR, EYE_R + 0.004), 0.012);
  d = smax(d, -sdEllipsoid(x, y, z, FACE.mouth, [0.068, 0.034, 0.018]), 0.01);
  // limbs: fillet only near the joint so arms don't web to the body
  for (const a of ARMS) {
    const [up, fore, hand] = a.prims;
    const arm = smin(smin(up.d(x, y, z), fore.d(x, y, z), 0.025), hand.d(x, y, z), 0.02);
    const sh = a.shoulder;
    const kSh = 0.05 * (1 - smoothstep(0.05, 0.13, Math.hypot(x - sh[0], y - sh[1], z - sh[2])));
    d = smin(d, arm, kSh);
  }
  for (const l of LEGS) {
    const [th, sn] = l.prims;
    const leg = smin(th.d(x, y, z), sn.d(x, y, z), 0.025);
    const hp = l.hip;
    const kHip = 0.055 * (1 - smoothstep(0.06, 0.14, Math.hypot(x - hp[0], y - hp[1], z - hp[2])));
    d = smin(d, leg, kHip);
  }
  return d;
}

/** Bone weights from a soft-min over primitive distances (top 4, normalised). */
const wAcc = new Float64Array(64);
const wDist = new Float64Array(64);
export function skinWeights(prims: Prim[], x: number, y: number, z: number, kappa: number, outIdx: number[], outW: number[]) {
  let dmin = Infinity;
  for (let i = 0; i < prims.length; i++) {
    const d = prims[i].d(x, y, z);
    wDist[i] = d;
    if (d < dmin) dmin = d;
  }
  wAcc.fill(0, 0, BONES.length);
  for (let i = 0; i < prims.length; i++) wAcc[BONE_INDEX[prims[i].bone]] += Math.exp(-Math.max(0, wDist[i] - dmin) / kappa);
  let sum = 0;
  for (let k = 0; k < 4; k++) {
    let best = -1, bw = 0;
    for (let b = 0; b < BONES.length; b++) if (wAcc[b] > bw) { bw = wAcc[b]; best = b; }
    outIdx[k] = best < 0 ? 0 : best;
    outW[k] = bw;
    sum += bw;
    if (best >= 0) wAcc[best] = 0;
  }
  for (let k = 0; k < 4; k++) outW[k] = sum > 0 ? outW[k] / sum : k === 0 ? 1 : 0;
}

// --- separate clay pieces -------------------------------------------------------
function shoeRaw(x: number, y: number, z: number, s: number): number {
  const cx = 0.117 * s;
  const heel = sdSphere(x, y, z, [cx, 0.06, -0.03], 0.062);
  const toe = sdEllipsoid(x, y, z, [cx + 0.004 * s, 0.054, 0.072], [0.071, 0.054, 0.092]);
  return smin(heel, toe, 0.06);
}
export const shoeSDF = (s: number) => (x: number, y: number, z: number) => smax(shoeRaw(x, y, z, s), -(y - 0.017), 0.01);
export const soleSDF = (s: number) => (x: number, y: number, z: number) =>
  smax(smax(shoeRaw(x, y, z, s) - 0.0045, y - 0.023, 0.004), -y, 0.003);

export function bellySDF(x: number, y: number, z: number): number {
  const core = torsoCore(x, y, z);
  const shell = Math.max(core - 0.013, -(core + 0.03));
  const region = sdEllipsoid(x, y, z, [0, 0.425, 0.27], [0.15, 0.12, 0.15]);
  return smax(shell, region, 0.025);
}

const SCARF_C = L(0, 0.585, 0);
function scarfRing(x: number, y: number, z: number): number {
  const qx = x - SCARF_C[0], qy = y - SCARF_C[1], qz = (z - SCARF_C[2]) * (0.268 / 0.252);
  const th = Math.atan2(qx, qz);
  const r = 0.041 + 0.006 * Math.sin(5 * th + 1) + 0.004 * Math.sin(11 * th + 2);
  const droop = -0.012 * Math.cos(th);
  return Math.hypot(Math.hypot(qx, qz) - 0.271, qy - droop) - r;
}
function scarfRibbon(x: number, y: number, z: number, a: V3, b: V3, r1: number, r2: number): number {
  // a flattened tail: tapered capsule squashed into a ribbon facing out
  const d = sdRoundCone(x, y, z, a, b, r1, r2);
  const slab = Math.abs((x - a[0]) * 0.28 + (z - a[2]) * 0.96) - 0.011;
  return smax(d, slab, 0.008);
}
const SCARF_PRIMS: Prim[] = [
  { bone: 'spine', d: scarfRing },
  { bone: 'spine', d: (x, y, z) => sdEllipsoid(x, y, z, KNOT, [0.048, 0.044, 0.038]) },
  { bone: 'scarfTail', d: (x, y, z) => scarfRibbon(x, y, z, L(0.166, 0.56, 0.214), L(0.19, 0.5, 0.228), 0.033, 0.031) },
  { bone: 'scarfTip', d: (x, y, z) => scarfRibbon(x, y, z, L(0.19, 0.5, 0.228), TAIL_TIP, 0.031, 0.027) },
  { bone: 'scarfTail', d: (x, y, z) => scarfRibbon(x, y, z, L(0.145, 0.56, 0.222), L(0.158, 0.49, 0.24), 0.03, 0.028) },
  { bone: 'scarfTip', d: (x, y, z) => scarfRibbon(x, y, z, L(0.158, 0.49, 0.24), L(0.168, 0.44, 0.252), 0.028, 0.025) },
];
export function scarfSDF(x: number, y: number, z: number): number {
  let d = SCARF_PRIMS[0].d(x, y, z);
  d = smin(d, SCARF_PRIMS[1].d(x, y, z), 0.025);
  d = smin(d, smin(SCARF_PRIMS[2].d(x, y, z), SCARF_PRIMS[3].d(x, y, z), 0.01), 0.02);
  d = smin(d, smin(SCARF_PRIMS[4].d(x, y, z), SCARF_PRIMS[5].d(x, y, z), 0.01), 0.02);
  return d;
}

const SPROUT_PRIMS: Prim[] = [
  { bone: 'sprout1', d: (x, y, z) => sdRoundCone(x, y, z, L(0, 0.95, -0.02), L(0.003, 1.01, -0.021), 0.017, 0.014) },
  { bone: 'sprout2', d: (x, y, z) => sdRoundCone(x, y, z, L(0.003, 1.01, -0.021), SPROUT_TIP, 0.014, 0.011) },
];
function leaf(x: number, y: number, z: number, base: V3, yaw: number, lift: number, len: number): number {
  // into leaf space: +X along the leaf, +Y its upper face
  let px = x - base[0], py = y - base[1], pz = z - base[2];
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  [px, pz] = [px * cy - pz * sy, px * sy + pz * cy];
  const cl = Math.cos(lift), sl = Math.sin(lift);
  [px, py] = [px * cl + py * sl, -px * sl + py * cl];
  const blade = sdEllipsoid(px, py, pz, [len * 0.55, 0, 0], [len * 0.55, 0.011, len * 0.24]);
  const vein = sdRoundCone(px, py, pz, [0.008, 0.011, 0], [len * 0.95, 0.009, 0], 0.0045, 0.002);
  return smax(blade, -vein, 0.004);
}
export function sproutSDF(x: number, y: number, z: number): number {
  let d = smin(SPROUT_PRIMS[0].d(x, y, z), SPROUT_PRIMS[1].d(x, y, z), 0.008);
  d = smin(d, leaf(x, y, z, SPROUT_TIP, 0.1, 0.42, 0.12), 0.012);
  d = smin(d, leaf(x, y, z, SPROUT_TIP, Math.PI - 0.2, 0.5, 0.095), 0.012);
  return d;
}

/** Eyelid shell in eye-local space (origin at the eye centre). upper: cap above y=0; lower: small cap below. */
export function lidSDF(upper: boolean) {
  const R = FACE.eyeRadius;
  return (x: number, y: number, z: number) => {
    const r = Math.hypot(x, y, z);
    const shell = Math.max(r - (R + 0.013), -(r - (R + 0.0045)));
    const cut = upper ? -y : y + 0.038;
    return smax(shell, cut, 0.006);
  };
}

/** Brow sausage in brow-local space, slightly arched. */
export function browSDF(x: number, y: number, z: number): number {
  const a = sdRoundCone(x, y, z, [-0.05, -0.006, 0], [0, 0.008, 0.004], 0.012, 0.016);
  const b = sdRoundCone(x, y, z, [0, 0.008, 0.004], [0.052, 0.0, 0], 0.016, 0.011);
  return smin(a, b, 0.01);
}

// --- replacement mouths (mouth-local: origin on the socket, +Z out of the face) --
export type MouthId = 'smile' | 'grin' | 'open' | 'grit' | 'wince';
export type MouthColor = 'face' | 'lip' | 'cavity' | 'tongue' | 'teeth';
export interface MouthPart { color: MouthColor; sdf: (x: number, y: number, z: number) => number; bounds: [V3, V3] }

/**
 * The replacement piece is cut from the face surface itself (raised by a
 * hair) and trimmed to the socket outline, so it sits flush with a fine seam,
 * exactly how real replacement mouths are sculpted.
 */
function plug(x: number, y: number, z: number): number {
  const c = Math.cos(FACE.mouthTilt), sn = Math.sin(FACE.mouthTilt);
  // mouth-local -> character space (inverse of the mouth group's transform)
  const hx = FACE.mouth[0] + x;
  const hy = FACE.mouth[1] + y * c - z * sn;
  const hz = FACE.mouth[2] + y * sn + z * c;
  const skin = faceSurface(hx, hy, hz) - 0.0022;
  const outline = sdEllipsoid(x, y, z, [0, 0, -0.03], [0.07, 0.036, 0.07]);
  return smax(skin, outline, 0.004);
}
const mb = (w: number, h: number, d0: number, d1: number): [V3, V3] => [[-w, -h, d0], [w, h, d1]];
const arcLine = (pts: [number, number][], r: number, zOff: number) => (x: number, y: number, z: number) => {
  let d = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    d = Math.min(d, sdRoundCone(x, y, z, [pts[i][0], pts[i][1], zOff], [pts[i + 1][0], pts[i + 1][1], zOff], r, r));
  }
  return d;
};
const sampleCurve = (f: (t: number) => [number, number], n: number) => Array.from({ length: n + 1 }, (_, i) => f(-1 + (2 * i) / n));

export function mouthParts(id: MouthId): MouthPart[] {
  const B = mb(0.08, 0.05, -0.04, 0.03);
  switch (id) {
    case 'smile': {
      const line = arcLine(sampleCurve((t) => [t * 0.05, 0.016 * t * t - 0.006], 8), 0.0068, 0.0018);
      return [
        { color: 'face', sdf: (x, y, z) => smax(plug(x, y, z), -line(x, y, z) - 0.002, 0.004), bounds: B },
        { color: 'lip', sdf: line, bounds: B },
      ];
    }
    case 'grin': {
      const hole = (x: number, y: number, z: number) => smax(sdEllipsoid(x, y, z, [0, -0.004, 0], [0.052, 0.03, 0.08]), y - 0.012, 0.01);
      return [
        { color: 'face', sdf: (x, y, z) => smax(plug(x, y, z), -hole(x, y, z), 0.006), bounds: B },
        { color: 'cavity', sdf: (x, y, z) => sdEllipsoid(x, y, z, [0, -0.004, -0.024], [0.054, 0.032, 0.016]), bounds: B },
        { color: 'tongue', sdf: (x, y, z) => sdEllipsoid(x, y, z, [0.004, -0.02, -0.013], [0.03, 0.012, 0.016]), bounds: B },
        { color: 'teeth', sdf: (x, y, z) => sdEllipsoid(x, y, z, [0, 0.008, -0.011], [0.042, 0.008, 0.01]), bounds: B },
      ];
    }
    case 'open': {
      const hole = (x: number, y: number, z: number) => sdEllipsoid(x, y, z, [0, -0.003, 0], [0.024, 0.027, 0.08]);
      return [
        { color: 'face', sdf: (x, y, z) => smax(plug(x, y, z), -hole(x, y, z), 0.008), bounds: B },
        { color: 'cavity', sdf: (x, y, z) => sdEllipsoid(x, y, z, [0, -0.003, -0.026], [0.03, 0.032, 0.016]), bounds: B },
        { color: 'tongue', sdf: (x, y, z) => sdEllipsoid(x, y, z, [0, -0.019, -0.015], [0.016, 0.009, 0.012]), bounds: B },
      ];
    }
    case 'grit': {
      const slot = (x: number, y: number, z: number) => sdEllipsoid(x, y, z, [0, -0.002, 0], [0.046, 0.013, 0.08]);
      return [
        { color: 'face', sdf: (x, y, z) => smax(plug(x, y, z), -slot(x, y, z), 0.005), bounds: B },
        { color: 'cavity', sdf: (x, y, z) => sdEllipsoid(x, y, z, [0, -0.002, -0.023], [0.048, 0.016, 0.014]), bounds: B },
        { color: 'teeth', sdf: (x, y, z) => smax(sdEllipsoid(x, y, z, [0, -0.002, -0.012], [0.043, 0.0115, 0.01]), -sdEllipsoid(x, y, z, [0, -0.002, 0], [0.0035, 0.02, 0.03]), 0.002), bounds: B },
      ];
    }
    case 'wince': {
      const line = arcLine(sampleCurve((t) => [t * 0.048, 0.007 * Math.sin(t * 7.5) - 0.002], 14), 0.0062, 0.0018);
      return [
        { color: 'face', sdf: (x, y, z) => smax(plug(x, y, z), -line(x, y, z) - 0.002, 0.004), bounds: B },
        { color: 'lip', sdf: line, bounds: B },
      ];
    }
  }
}
export const MOUTH_IDS: MouthId[] = ['smile', 'grin', 'open', 'grit', 'wince'];

// --- sculpting ----------------------------------------------------------------
export interface SculptedPart {
  name: string;
  positions: Float32Array;
  normals: Float32Array;
  indices: Uint32Array;
  /** Present for skinned parts. */
  skinIndex?: Uint16Array;
  skinWeight?: Float32Array;
}

function skin(mesh: { positions: Float32Array }, prims: Prim[], kappa: number) {
  const n = mesh.positions.length / 3;
  const skinIndex = new Uint16Array(n * 4);
  const skinWeight = new Float32Array(n * 4);
  const idx = [0, 0, 0, 0], w = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    skinWeights(prims, mesh.positions[i * 3], mesh.positions[i * 3 + 1], mesh.positions[i * 3 + 2], kappa, idx, w);
    for (let k = 0; k < 4; k++) {
      skinIndex[i * 4 + k] = idx[k];
      skinWeight[i * 4 + k] = w[k];
    }
  }
  return { skinIndex, skinWeight };
}

/** Sculpt every piece. `detail` scales the voxel size (1 = full quality). */
export function sculptPuppet(detail = 1): SculptedPart[] {
  const c = (v: number) => v / detail;
  const parts: SculptedPart[] = [];
  let seed = 1;
  const add = (name: string, mesh: ReturnType<typeof surfaceNets>, prims?: Prim[], kappa = 0.02, lump = 0.0012) => {
    const sd = seed++ * 7;
    if (lump > 0) displace(mesh, (x, y, z) => sculptNoise(x, y, z, lump, sd));
    parts.push({ name, ...mesh, ...(prims ? skin(mesh, prims, kappa) : {}) });
  };

  add('body', surfaceNets(bodySDF, [-0.46, 0.0, -0.31], [0.46, 1.02, 0.33], c(0.008)), BODY_PRIMS, 0.02, 0.0045);
  add('belly', surfaceNets(bellySDF, [-0.19, 0.27, 0.12], [0.19, 0.58, 0.32], c(0.006)), BODY_PRIMS.slice(0, 3), 0.03, 0.002);
  add('scarf', surfaceNets(scarfSDF, [-0.34, 0.39, -0.32], [0.34, 0.66, 0.34], c(0.0068)), SCARF_PRIMS, 0.015, 0.003);
  add('sprout', surfaceNets(sproutSDF, [-0.12, 0.92, -0.08], [0.14, 1.12, 0.04], c(0.0036)), SPROUT_PRIMS.concat([{ bone: 'sprout2', d: (x, y, z) => Math.hypot(x - SPROUT_TIP[0], y - SPROUT_TIP[1], z - SPROUT_TIP[2]) - 0.015 }]), 0.012);
  for (const s of [1, -1]) {
    const n = s > 0 ? 'L' : 'R';
    const x0 = 0.117 * s;
    add(`shoe${n}`, surfaceNets(shoeSDF(s), [x0 - 0.09, -0.01, -0.11], [x0 + 0.09, 0.13, 0.18], c(0.0058)), undefined, 0, 0.0028);
    add(`sole${n}`, surfaceNets(soleSDF(s), [x0 - 0.09, -0.01, -0.11], [x0 + 0.09, 0.04, 0.18], c(0.0045)), undefined, 0, 0.0015);
  }
  const lr = FACE.eyeRadius + 0.02;
  add('lidUpper', surfaceNets(lidSDF(true), [-lr, -0.01, -lr], [lr, lr, lr], c(0.0042)), undefined, 0, 0.0009);
  add('lidLower', surfaceNets(lidSDF(false), [-lr, -lr, -lr], [lr, -0.02, lr], c(0.0042)), undefined, 0, 0.0009);
  add('brow', surfaceNets(browSDF, [-0.075, -0.03, -0.03], [0.075, 0.035, 0.03], c(0.003)), undefined, 0, 0.001);
  for (const id of MOUTH_IDS) {
    mouthParts(id).forEach((p, i) => add(`mouth:${id}:${i}:${p.color}`, surfaceNets(p.sdf, p.bounds[0], p.bounds[1], c(0.0032)), undefined, 0, 0.0007));
  }
  return parts;
}
