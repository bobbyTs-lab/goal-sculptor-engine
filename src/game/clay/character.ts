import * as THREE from 'three';
import { makeClayMaterial } from './clayMaterial';
import { clamp, lerp } from './math';
import { defaultPose, type Mouth, type Pose } from './pose';
import { BONES, FACE, LEG, MOUTH_IDS, sculptPuppet, type MouthColor, type SculptedPart } from './puppetSculpt';
import SculptWorker from './puppetWorker?worker&inline';

export type { Mouth, Pose };

/** Sculpt in a worker (falls back to the main thread if workers are unavailable). */
async function sculpt(detail: number): Promise<SculptedPart[]> {
  try {
    const worker = new SculptWorker();
    return await new Promise<SculptedPart[]>((resolve, reject) => {
      worker.onmessage = (e: MessageEvent<SculptedPart[]>) => {
        worker.terminate();
        resolve(e.data);
      };
      worker.onerror = (err) => {
        worker.terminate();
        reject(err);
      };
      worker.postMessage({ detail });
    });
  } catch {
    return sculptPuppet(detail);
  }
}

// Plasticine colours: slightly greyed and warm, like real modelling clay.
const C = {
  body: 0x2a948b,
  bodyAlt: 0x37a69b,
  belly: 0xeedfc0,
  shoe: 0xe0603f,
  sole: 0xe9dcc1,
  scarf: 0x7c5dbd,
  scarfAlt: 0x9278d1,
  sprout: 0x5c9f39,
  eye: 0xf4f0e7,
  pupil: 0x0d0b0e,
  brow: 0x1c625c,
  cavity: 0x34121c,
  tongue: 0xd26a73,
  teeth: 0xf1e9d6,
  lip: 0x4a1b28,
};

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * Pip: a sculpted plasticine puppet over an armature. One continuous skinned
 * body (limbs bend at elbows and knees), eyes set in sockets with clay lids,
 * separate brows, and replacement mouths swapped per pose.
 */
export class Pip {
  readonly root = new THREE.Group();
  private readonly b: Record<string, THREE.Bone> = {};
  private readonly restY: Record<string, number> = {};
  private readonly eyes: THREE.Object3D[] = [];
  private readonly lidsUpper: THREE.Object3D[] = [];
  private readonly lidsLower: THREE.Object3D[] = [];
  private readonly brows: THREE.Object3D[] = [];
  private readonly mouths = {} as Record<Mouth, THREE.Object3D>;
  private readonly geometries: THREE.BufferGeometry[] = [];

  static async create(detail = 1): Promise<Pip> {
    return new Pip(await sculpt(detail));
  }

  private constructor(parts: SculptedPart[]) {
    const byName = new Map(parts.map((p) => [p.name, p]));
    const mat = {
      body: makeClayMaterial({ color: C.body, color2: C.bodyAlt, marble: 0.3, boil: true, prints: 0.42, speck: 0.02, roughness: 0.5, waxy: true, seed: 3.1 }),
      belly: makeClayMaterial({ color: C.belly, boil: true, prints: 0.35, speck: 0.045, roughness: 0.52, waxy: true, seed: 4.2 }),
      shoe: makeClayMaterial({ color: C.shoe, color2: 0xec7d56, marble: 0.3, boil: true, prints: 0.4, waxy: true, seed: 5.3 }),
      sole: makeClayMaterial({ color: C.sole, boil: true, prints: 0.2, strokes: 2.2, speck: 0.08, seed: 5.9 }),
      scarf: makeClayMaterial({ color: C.scarf, color2: C.scarfAlt, marble: 0.45, boil: true, strokes: 2.2, prints: 0.45, waxy: true, translucency: 0.25, seed: 6.4 }),
      sprout: makeClayMaterial({ color: C.sprout, color2: 0x86bf4e, marble: 0.4, boil: true, prints: 0.25, translucency: 0.6, seed: 7.5 }),
      eye: new THREE.MeshPhysicalMaterial({ color: C.eye, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 0.2 }),
      pupil: new THREE.MeshPhysicalMaterial({ color: C.pupil, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }),
      brow: makeClayMaterial({ color: C.brow, boil: true, prints: 0.2, seed: 8.8 }),
      cavity: makeClayMaterial({ color: C.cavity, roughness: 0.75, prints: 0, speck: 0, strokes: 0.4, seed: 9.1 }),
      tongue: makeClayMaterial({ color: C.tongue, roughness: 0.4, prints: 0.15, waxy: true, seed: 9.4 }),
      teeth: makeClayMaterial({ color: C.teeth, roughness: 0.35, prints: 0.1, speck: 0.05, seed: 9.7 }),
      lip: makeClayMaterial({ color: C.lip, roughness: 0.45, prints: 0.1, seed: 9.9 }),
    };
    const mouthMat: Record<MouthColor, THREE.Material> = { face: mat.body, lip: mat.lip, cavity: mat.cavity, tongue: mat.tongue, teeth: mat.teeth };

    // --- armature
    const bones: THREE.Bone[] = BONES.map((d) => {
      const bone = new THREE.Bone();
      bone.name = d.name;
      this.b[d.name] = bone;
      return bone;
    });
    BONES.forEach((d, i) => {
      const parent = d.parent ? BONES.find((x) => x.name === d.parent) : null;
      const pp = parent ? parent.pos : [0, 0, 0];
      bones[i].position.set(d.pos[0] - pp[0], d.pos[1] - pp[1], d.pos[2] - pp[2]);
      this.restY[d.name] = bones[i].position.y;
      if (d.parent) this.b[d.parent].add(bones[i]);
    });
    this.root.add(this.b.root);
    this.root.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton(bones);

    const geo = (p: SculptedPart, offset?: readonly number[]) => {
      const g = new THREE.BufferGeometry();
      const pos = p.positions;
      if (offset) for (let i = 0; i < pos.length; i += 3) {
        pos[i] -= offset[0];
        pos[i + 1] -= offset[1];
        pos[i + 2] -= offset[2];
      }
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(p.normals, 3));
      g.setIndex(new THREE.BufferAttribute(p.indices, 1));
      if (p.skinIndex && p.skinWeight) {
        g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(p.skinIndex, 4));
        g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(p.skinWeight, 4));
      }
      g.computeBoundingSphere();
      this.geometries.push(g);
      return g;
    };
    const shade = <T extends THREE.Mesh>(m: T) => {
      m.castShadow = true;
      m.receiveShadow = true;
      return m;
    };
    const skinned = (name: string, material: THREE.Material) => {
      const part = byName.get(name);
      if (!part) return;
      const m = shade(new THREE.SkinnedMesh(geo(part), material));
      m.frustumCulled = false;
      this.root.add(m);
      m.bind(skeleton);
    };
    const boneLocal = (bone: string) => BONES.find((d) => d.name === bone)!.pos;

    skinned('body', mat.body);
    skinned('belly', mat.belly);
    skinned('scarf', mat.scarf);
    skinned('sprout', mat.sprout);

    // shoes and soles ride rigidly on the foot bones
    for (const n of ['L', 'R']) {
      const foot = boneLocal(`foot${n}`);
      for (const [part, material] of [[`shoe${n}`, mat.shoe], [`sole${n}`, mat.sole]] as const) {
        const p = byName.get(part);
        if (p) this.b[`foot${n}`].add(shade(new THREE.Mesh(geo(p, foot), material)));
      }
    }

    // eyes in their sockets, with clay lids
    const head = boneLocal('head');
    const eyeGeo = new THREE.SphereGeometry(FACE.eyeRadius, 40, 28);
    const pupilGeo = new THREE.SphereGeometry(1, 28, 16);
    pupilGeo.scale(0.034, 0.039, 0.012);
    this.geometries.push(eyeGeo, pupilGeo);
    const lidU = byName.get('lidUpper'), lidL = byName.get('lidLower');
    const lidUGeo = lidU ? geo(lidU) : null, lidLGeo = lidL ? geo(lidL) : null;
    for (const [s, c] of [[1, FACE.eyeL], [-1, FACE.eyeR]] as const) {
      const socket = new THREE.Object3D();
      socket.position.set(c[0] - head[0], c[1] - head[1], c[2] - head[2]);
      socket.rotation.set(-0.08, 0.22 * s, 0);
      const eye = new THREE.Object3D();
      eye.add(shade(new THREE.Mesh(eyeGeo, mat.eye)));
      const pupil = shade(new THREE.Mesh(pupilGeo, mat.pupil));
      pupil.position.z = FACE.eyeRadius - 0.006;
      eye.add(pupil);
      socket.add(eye);
      const up = new THREE.Object3D(), lo = new THREE.Object3D();
      if (lidUGeo) up.add(shade(new THREE.Mesh(lidUGeo, mat.body)));
      if (lidLGeo) lo.add(shade(new THREE.Mesh(lidLGeo, mat.body)));
      socket.add(up, lo);
      this.b.head.add(socket);
      this.eyes.push(eye);
      this.lidsUpper.push(up);
      this.lidsLower.push(lo);
    }

    const browP = byName.get('brow');
    const browGeo = browP ? geo(browP) : null;
    for (const [s, c] of [[1, FACE.browL], [-1, FACE.browR]] as const) {
      const pivot = new THREE.Object3D();
      pivot.position.set(c[0] - head[0], c[1] - head[1], c[2] - head[2]);
      pivot.rotation.set(-0.45, 0.28 * s, 0);
      if (browGeo) pivot.add(shade(new THREE.Mesh(browGeo, mat.brow)));
      this.b.head.add(pivot);
      this.brows.push(pivot);
    }

    for (const id of MOUTH_IDS) {
      const g = new THREE.Group();
      g.position.set(FACE.mouth[0] - head[0], FACE.mouth[1] - head[1], FACE.mouth[2] - head[2]);
      g.rotation.x = FACE.mouthTilt;
      for (const p of parts) {
        const [kind, mid, , color] = p.name.split(':');
        if (kind === 'mouth' && mid === id) g.add(shade(new THREE.Mesh(geo(p), mouthMat[color as MouthColor])));
      }
      g.visible = id === 'smile';
      this.b.head.add(g);
      this.mouths[id] = g;
    }

    this.applyPose(defaultPose());
  }

  /** Commit a pose — called only on stop-motion frames. `frame` seeds the animator's tiny hand-placement errors. */
  applyPose(p: Pose, frame = 0, boil = 1) {
    const B = this.b;
    // an animator never puts a joint back exactly where the maths says
    let jn = 0;
    const j = () => (hash(frame * 31 + jn++) - 0.5) * 0.014 * boil;

    const w = p.walkAmt;
    const ground = 1 - p.air;
    const ph = p.walkPhase;
    const sw = Math.sin(ph), cw = Math.cos(ph);

    // ---- legs: hips, knees and feet that stay flat on the floor
    const amp = 0.6 * w * ground;
    let tL = -sw * amp, tR = sw * amp;
    let kL = (0.1 + 0.95 * Math.max(0, cw)) * w * ground;
    let kR = (0.1 + 0.95 * Math.max(0, -cw)) * w * ground;
    const bend = Math.max(p.crouch * 0.9, p.prep, p.land * 0.75);
    tL -= 0.7 * bend;
    tR -= 0.7 * bend;
    kL += 1.3 * bend;
    kR += 1.3 * bend;
    if (p.air > 0.001) {
      const rising = p.vy > 0;
      const tuck = p.pound ? 1.15 : rising ? 0.6 : 0.2;
      const knee = p.pound ? 1.75 : rising ? 1.05 : 0.35;
      tL = lerp(tL, -tuck - 0.12, p.air);
      tR = lerp(tR, -tuck + (rising ? 0.3 : 0.08), p.air);
      kL = lerp(kL, knee, p.air);
      kR = lerp(kR, knee * (rising ? 0.6 : 1), p.air);
    }
    const footFlat = (t: number, k: number) => -(t + k) * ground + p.air * 0.35;
    B.thighL.rotation.set(tL + j(), j(), 0.03 * p.air);
    B.thighR.rotation.set(tR + j(), j(), -0.03 * p.air);
    B.shinL.rotation.set(kL, 0, 0);
    B.shinR.rotation.set(kR, 0, 0);
    B.footL.rotation.set(footFlat(tL, kL) + j(), 0, 0);
    B.footR.rotation.set(footFlat(tR, kR) + j(), 0, 0);
    // hips ride on the straighter (planted) leg
    const reach = (t: number, k: number) => LEG.thigh * Math.cos(t) + LEG.shin * Math.cos(t + k);
    const drop = (LEG.thigh + LEG.shin - Math.max(reach(tL, kL), reach(tR, kR))) * ground;
    B.hips.position.y = this.restY.hips - drop;

    // ---- torso: counter-rotation, lean into motion, breath, idle weight shifts
    const idleK = clamp((p.idle - 1.5) / 1.5, 0, 1);
    const shift = Math.sin(p.idle * 0.7) * 0.05 * idleK;
    const breath = Math.sin(p.breathe) * 0.012 * (1 - w);
    B.hips.rotation.set(j(), -sw * 0.08 * w + j(), sw * 0.04 * w * ground + shift);
    B.spine.rotation.set(p.lean * 0.55 + bend * 0.18 + j(), sw * 0.11 * w + j(), -sw * 0.025 * w - shift * 0.6);
    B.spine.scale.set(1 - breath * 0.4, 1 + breath, 1 - breath * 0.4);
    const curious = Math.sin(p.idle * 0.45 + 1) * 0.1 * idleK;
    B.head.rotation.set(
      p.lean * 0.3 - p.eyePitch * 0.3 - bend * 0.1 + j(),
      p.eyeYaw * 0.35 + j(),
      curious + j(),
    );

    // ---- arms: swing opposite the legs, elbows bend, reach up in the air
    const aAmp = 0.55 * w * ground;
    const aL = sw * aAmp, aR = -sw * aAmp;
    const raise = p.air * (p.pound ? 2.2 : p.vy > 0 ? 1.3 : 0.85) + p.wade * 0.85;
    const back = p.prep * 0.55 - p.air * (p.vy > 0 ? 0.3 : 0);
    const sway = Math.sin(p.idle * 0.9) * 0.06 * idleK;
    B.armL.rotation.set(aL + back + sway + j(), j(), 0.06 + raise + 0.12 * bend);
    B.armR.rotation.set(aR + back - sway + j(), j(), -0.06 - raise - 0.12 * bend);
    B.foreL.rotation.set(-(0.22 + 0.55 * Math.max(0, -aL) + 0.4 * p.air + 0.3 * bend) + j(), 0, 0);
    B.foreR.rotation.set(-(0.22 + 0.55 * Math.max(0, -aR) + 0.4 * p.air + 0.3 * bend) + j(), 0, 0);
    B.handL.rotation.set(-0.15 * w + j(), 0, 0.1 * p.air);
    B.handR.rotation.set(-0.15 * w + j(), 0, -0.1 * p.air);

    // ---- squash & stretch about the floor
    const s = clamp(p.squash, 0.6, 1.4);
    const sx = 1 / Math.sqrt(s);
    B.root.scale.set(sx, s, sx);

    // ---- face
    const ey = clamp(p.eyeYaw, -0.5, 0.5) * 0.8;
    const ep = clamp(p.eyePitch, -0.35, 0.35) * 0.8;
    // sockets splay outward; turn the eyeballs back so the gaze converges (a touch of divergence stays — it's cute)
    this.eyes.forEach((e, i) => e.rotation.set(-ep, ey - (i === 0 ? 1 : -1) * 0.16, 0));
    const surprised = p.mouth === 'open' ? 1 : 0;
    const focused = p.mouth === 'grit' ? 1 : 0;
    const happy = p.mouth === 'grin' ? 1 : 0;
    const worried = p.mouth === 'wince' ? 1 : 0;
    // Upper lid: a hemispherical cap; its edge crosses the eye's front at an
    // elevation equal to -angle, so -0.6 leaves the lid over the top third.
    const upper = lerp(-0.62 - 0.32 * surprised + 0.42 * focused + 0.22 * happy + 0.18 * worried, 1.58, p.blink);
    const lower = lerp(0.12 - 0.2 * happy - 0.08 * focused, -0.62, p.blink);
    for (const l of this.lidsUpper) l.rotation.x = upper;
    for (const l of this.lidsLower) l.rotation.x = lower;
    this.brows.forEach((br, i) => {
      const side = i === 0 ? 1 : -1;
      br.position.y = FACE.browL[1] - BONES.find((d) => d.name === 'head')!.pos[1] + 0.014 * surprised - 0.007 * focused + 0.006 * worried;
      br.rotation.z = side * (0.26 * focused - 0.3 * worried - 0.08 * surprised);
    });
    for (const id of MOUTH_IDS) this.mouths[id].visible = id === p.mouth;

    // ---- secondary motion
    B.sprout1.rotation.set(p.sproutX * 0.6, 0, p.sproutZ * 0.6);
    B.sprout2.rotation.set(p.sproutX * 0.55, 0, p.sproutZ * 0.55);
    B.scarfTail.rotation.set(p.scarf * 0.8 + j(), 0, p.scarf * 0.2);
    B.scarfTip.rotation.set(p.scarf * 0.5, 0, 0);
  }

  dispose() {
    for (const g of this.geometries) g.dispose();
  }
}
