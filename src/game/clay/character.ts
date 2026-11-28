import * as THREE from 'three';
import { makeClayMaterial } from './clayMaterial';
import { bentTube, clay, ellipsoid, warp } from './geometry';
import { defaultPose, type Mouth, type Pose } from './pose';

export type { Mouth, Pose };

const C = {
  body: 0x2c9a93,
  bodyDark: 0x1f6f6a,
  belly: 0xf0e2c4,
  shoe: 0xec6a4c,
  scarf: 0x8466c6,
  sprout: 0x62aa3e,
  eye: 0xf5f1e6,
  pupil: 0x121013,
  mouth: 0x4a1d2a,
};

const HIP_Y = 0.27;
const LEG_LEN = 0.25;
const TORSO_BASE = 0.27;

export class Pip {
  readonly root = new THREE.Group();
  private readonly squashG = new THREE.Group();
  private readonly torso = new THREE.Group();
  private readonly hipL = new THREE.Group();
  private readonly hipR = new THREE.Group();
  private readonly shoulderL = new THREE.Group();
  private readonly shoulderR = new THREE.Group();
  private readonly eyeL = new THREE.Group();
  private readonly eyeR = new THREE.Group();
  private readonly browL = new THREE.Group();
  private readonly browR = new THREE.Group();
  private readonly sprout = new THREE.Group();
  private readonly scarfTail = new THREE.Group();
  private readonly mouths: Record<Mouth, THREE.Mesh>;
  readonly footL: THREE.Object3D;
  readonly footR: THREE.Object3D;

  constructor() {
    const mBody = makeClayMaterial({ color: C.body, color2: 0x45b8aa, marble: 0.35, boil: true, prints: 0.6, roughness: 0.58, seed: 3.1 });
    const mBodyDark = makeClayMaterial({ color: C.bodyDark, boil: true, seed: 3.7 });
    const mBelly = makeClayMaterial({ color: C.belly, boil: true, prints: 0.3, speck: 0.07, roughness: 0.55, seed: 4.2 });
    const mShoe = makeClayMaterial({ color: C.shoe, color2: 0xf08a5c, marble: 0.3, boil: true, seed: 5.3 });
    const mScarf = makeClayMaterial({ color: C.scarf, color2: 0x9a7fd6, marble: 0.4, boil: true, strokes: 1.6, seed: 6.4 });
    const mSprout = makeClayMaterial({ color: C.sprout, color2: 0x8cc152, marble: 0.4, boil: true, prints: 0.2, seed: 7.5 });
    const mEye = makeClayMaterial({ color: C.eye, boil: true, roughness: 0.32, prints: 0.12, speck: 0.05, bump: 0.45, strokes: 0.5, seed: 8.6 });
    const mPupil = makeClayMaterial({ color: C.pupil, boil: true, roughness: 0.22, prints: 0.0, bump: 0.35, seed: 9.7 });
    const mMouth = makeClayMaterial({ color: C.mouth, boil: true, roughness: 0.45, seed: 10.8 });

    const mesh = (g: THREE.BufferGeometry, m: THREE.Material) => {
      const me = new THREE.Mesh(g, m);
      me.castShadow = true;
      me.receiveShadow = true;
      return me;
    };

    this.root.add(this.squashG);

    // --- legs ---
    const legGeo = clay(new THREE.CapsuleGeometry(0.048, 0.15, 8, 20), 0.004, 9, 21);
    const footGeo = clay(ellipsoid(0.068, 0.042, 0.102, 32), 0.004, 8, 22);
    const makeLeg = (hip: THREE.Group, side: number) => {
      hip.position.set(0.11 * side, HIP_Y, 0);
      const leg = mesh(legGeo, mBody);
      leg.position.y = -0.115;
      const foot = mesh(footGeo, mShoe);
      foot.position.set(0, -0.233, 0.035);
      hip.add(leg, foot);
      this.squashG.add(hip);
      return foot;
    };
    this.footL = makeLeg(this.hipL, 1);
    this.footR = makeLeg(this.hipR, -1);

    // --- torso ---
    this.torso.position.y = TORSO_BASE;
    this.squashG.add(this.torso);
    const bodyGeo = clay(
      warp(new THREE.SphereGeometry(1, 64, 48), (v) => {
        const k = v.y < 0 ? 1 + 0.14 * -v.y : 1 - 0.06 * v.y; // pear-shaped
        v.set(v.x * k * 0.3, v.y * 0.34, v.z * k * 0.28);
      }),
      0.011, 5, 23,
    );
    const body = mesh(bodyGeo, mBody);
    body.position.y = 0.3;
    this.torso.add(body);

    const belly = mesh(clay(ellipsoid(0.15, 0.11, 0.05, 32), 0.003, 9, 24), mBelly);
    belly.position.set(0, 0.06, 0.196);
    belly.rotation.x = 0.68;
    this.torso.add(belly);

    // scarf ring + tail
    const scarfGeo = clay(new THREE.TorusGeometry(0.3, 0.042, 14, 72), 0.01, 8, 25);
    scarfGeo.rotateX(Math.PI / 2);
    scarfGeo.scale(1, 1, 0.935);
    const scarf = mesh(scarfGeo, mScarf);
    scarf.position.y = 0.2;
    this.torso.add(scarf);
    this.scarfTail.position.set(0.17, 0.2, -0.235);
    const tail = mesh(clay(new THREE.CapsuleGeometry(0.036, 0.15, 8, 16), 0.004, 10, 26), mScarf);
    tail.scale.set(1.25, 1, 0.55);
    tail.position.y = -0.1;
    this.scarfTail.add(tail);
    this.scarfTail.rotation.set(0.25, 0, 0.12);
    this.torso.add(this.scarfTail);

    // eyes
    const eyeGeo = clay(ellipsoid(0.085, 0.093, 0.07, 32), 0.0035, 10, 27);
    const pupilGeo = clay(ellipsoid(0.04, 0.047, 0.02, 24), 0.0015, 16, 28);
    const glintGeo = new THREE.SphereGeometry(0.011, 12, 8);
    const makeEye = (g: THREE.Group, side: number) => {
      g.position.set(0.1 * side, 0.46, 0.205);
      g.rotation.y = 0.12 * side;
      const white = mesh(eyeGeo, mEye);
      const pupil = mesh(pupilGeo, mPupil);
      pupil.position.z = 0.062;
      const glint = mesh(glintGeo, mEye);
      glint.position.set(0.014, 0.019, 0.078);
      g.add(white, pupil, glint);
      this.torso.add(g);
    };
    makeEye(this.eyeL, 1);
    makeEye(this.eyeR, -1);

    const browGeo = clay(new THREE.CapsuleGeometry(0.013, 0.06, 6, 12), 0.002, 20, 29);
    browGeo.rotateZ(Math.PI / 2);
    const makeBrow = (g: THREE.Group, side: number) => {
      g.position.set(0.1 * side, 0.585, 0.175);
      g.rotation.set(-0.5, 0.18 * side, 0);
      g.add(mesh(browGeo, mBodyDark));
      this.torso.add(g);
    };
    makeBrow(this.browL, 1);
    makeBrow(this.browR, -1);

    // replacement mouths (stop-motion style: swap, don't morph)
    const smileGeo = clay(new THREE.TorusGeometry(0.052, 0.013, 10, 32, Math.PI), 0.0015, 20, 30);
    smileGeo.rotateZ(Math.PI);
    const openGeo = clay(ellipsoid(0.036, 0.034, 0.016, 24), 0.0015, 20, 31);
    const flatGeo = clay(new THREE.CapsuleGeometry(0.011, 0.05, 6, 12), 0.0015, 20, 32);
    flatGeo.rotateZ(Math.PI / 2);
    this.mouths = {
      smile: mesh(smileGeo, mMouth),
      open: mesh(openGeo, mMouth),
      flat: mesh(flatGeo, mMouth),
    };
    for (const m of Object.values(this.mouths)) {
      m.position.set(0, 0.31, 0.27);
      m.rotation.x = -0.1;
      this.torso.add(m);
    }
    this.mouths.smile.position.y = 0.325;

    // sprout
    this.sprout.position.set(0, 0.632, -0.02);
    const stem = mesh(clay(bentTube(0.017, 0.011, 0.13, 0.025, -0.01, 12, 10), 0.002, 20, 33), mSprout);
    const leafGeo = clay(ellipsoid(0.058, 0.012, 0.028, 24), 0.002, 18, 34);
    const leafA = mesh(leafGeo, mSprout);
    leafA.position.set(0.075, 0.13, -0.005);
    leafA.rotation.set(0.1, 0.2, 0.45);
    const leafB = mesh(leafGeo, mSprout);
    leafB.position.set(-0.035, 0.125, 0.0);
    leafB.rotation.set(-0.1, -0.5, -0.6);
    leafB.scale.setScalar(0.8);
    this.sprout.add(stem, leafA, leafB);
    this.torso.add(this.sprout);

    // arms
    const armGeo = clay(new THREE.CapsuleGeometry(0.042, 0.13, 8, 16), 0.003, 10, 35);
    const handGeo = clay(ellipsoid(0.052, 0.058, 0.05, 24), 0.003, 12, 36);
    const makeArm = (g: THREE.Group, side: number) => {
      g.position.set(0.275 * side, 0.17, 0.0);
      const arm = mesh(armGeo, mBody);
      arm.position.y = -0.1;
      const hand = mesh(handGeo, mBody);
      hand.position.y = -0.2;
      g.add(arm, hand);
      this.torso.add(g);
    };
    makeArm(this.shoulderL, 1);
    makeArm(this.shoulderR, -1);

    this.applyPose(defaultPose());
  }

  /** Commit a pose — called only on stop-motion frames. */
  applyPose(p: Pose) {
    const w = p.walkAmt;
    const air = p.air;
    const swingAmp = THREE.MathUtils.lerp(0, 0.72, w) * (1 - air);
    const swing = Math.sin(p.walkPhase) * swingAmp;
    const liftL = Math.max(0, -Math.cos(p.walkPhase)) * 0.05 * w * (1 - air);
    const liftR = Math.max(0, Math.cos(p.walkPhase)) * 0.05 * w * (1 - air);

    // keep the planted foot on the floor as the legs scissor
    const legDrop = LEG_LEN * (1 - Math.cos(swing));

    // squash & stretch, volume preserving
    let s = p.squash * (1 - 0.26 * p.crouch);
    s = THREE.MathUtils.clamp(s, 0.55, 1.45);
    const sx = 1 / Math.sqrt(s);
    this.squashG.scale.set(sx, s, sx);
    this.squashG.position.y = -legDrop * (1 - air);

    const tuck = air * (p.pound ? 0.9 : 0.45);
    this.hipL.rotation.set(swing - tuck * (p.vy > 0 ? 0.8 : 0.3), 0, 0.12 * air);
    this.hipR.rotation.set(-swing - tuck * (p.vy > 0 ? 0.2 : 0.6), 0, -0.12 * air);
    this.hipL.position.y = HIP_Y + liftL + 0.06 * air;
    this.hipR.position.y = HIP_Y + liftR + 0.06 * air;

    const bob = ((1 - Math.abs(Math.sin(p.walkPhase))) * 0.03 - 0.012) * w * (1 - air);
    const breath = Math.sin(p.breathe) * 0.008 * (1 - w);
    this.torso.position.y = TORSO_BASE + bob - 0.05 * p.crouch;
    this.torso.scale.set(1 - breath * 0.5, 1 + breath, 1 - breath * 0.5);
    this.torso.rotation.set(p.lean, Math.sin(p.walkPhase) * 0.09 * w * (1 - air), Math.sin(p.walkPhase) * 0.05 * w);

    const armSwing = -swing * 1.05;
    const raise = air * (p.pound ? 2.3 : p.vy > 0 ? 1.4 : 0.9) + p.wade * 0.9;
    this.shoulderL.rotation.set(armSwing, 0, 0.32 + raise);
    this.shoulderR.rotation.set(-armSwing, 0, -0.32 - raise);

    const ey = THREE.MathUtils.clamp(p.eyeYaw, -0.5, 0.5);
    const ep = THREE.MathUtils.clamp(p.eyePitch, -0.35, 0.35);
    const lid = 1 - 0.88 * p.blink;
    this.eyeL.rotation.set(-ep, 0.12 + ey, 0);
    this.eyeR.rotation.set(-ep, -0.12 + ey, 0);
    this.eyeL.scale.set(1, lid, 1);
    this.eyeR.scale.set(1, lid, 1);

    const worried = p.pound || p.wade > 0.5 ? 1 : 0;
    const surprised = p.mouth === 'open' ? 1 : 0;
    this.browL.position.y = 0.585 + 0.02 * surprised;
    this.browR.position.y = 0.585 + 0.02 * surprised;
    this.browL.rotation.z = -0.25 * worried + 0.1 * surprised;
    this.browR.rotation.z = 0.25 * worried - 0.1 * surprised;

    for (const [k, m] of Object.entries(this.mouths)) m.visible = k === p.mouth;

    this.sprout.rotation.set(p.sproutX, 0, p.sproutZ);
    this.scarfTail.rotation.set(0.25 + p.scarf, 0, 0.12 + p.scarf * 0.3);
  }
}
