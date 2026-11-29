import { resolveCollisions, clampToRadius, type Collider } from './collision';
import { angleDelta, clamp, damp, type Rng } from './math';
import { defaultPose, type Pose } from './pose';

export interface ControlInput {
  /** Desired move direction in world XZ, length 0..1. */
  wishX: number;
  wishZ: number;
  run: boolean;
  jumpPressed: boolean;
  jumpHeld: boolean;
  crouchHeld: boolean;
  crouchPressed: boolean;
}

export interface WorldQuery {
  ground(x: number, z: number): number;
  waterDepth(x: number, z: number): number;
  waterY: number;
  colliders: ReadonlyArray<Collider>;
  walkRadius: number;
}

export type PipEvent =
  | { type: 'step'; side: 1 | -1; x: number; z: number; heading: number; speed: number; onFloor: boolean; inWater: boolean }
  | { type: 'jump'; spring: boolean }
  | { type: 'land'; impact: number; x: number; z: number; onFloor: boolean; inWater: boolean }
  | { type: 'pound'; x: number; z: number; onFloor: boolean; inWater: boolean }
  | { type: 'ripple'; x: number; z: number; strength: number };

export const TUNING = {
  walk: 2.3,
  run: 3.9,
  accelGround: 16,
  accelAir: 5,
  gravity: 22,
  jumpV: 7.4,
  springV: 9.8,
  poundV: -13,
  coyote: 0.1,
  buffer: 0.13,
  radius: 0.26,
  springCharge: 0.28,
  /** Anticipation before a ground jump (about one pose on twos). */
  squat: 0.06,
};

/** Apex height of a jump launched at v under TUNING.gravity. */
export const jumpApex = (v: number) => (v * v) / (2 * TUNING.gravity);

export class PipController {
  x = 0;
  y = 0;
  z = 0;
  vx = 0;
  vy = 0;
  vz = 0;
  heading = 0;
  onGround = true;
  pounding = false;
  readonly pose: Pose = defaultPose();
  /** Point the eyes should look at (world), or null. */
  lookAt: { x: number; y: number; z: number } | null = null;

  private coyote = 0;
  private jumpBuffer = 0;
  private airTime = 0;
  private crouchTime = 0;
  /** Seconds the spring charge survives after letting go of crouch (sloppy C→Space timing). */
  private crouchGrace = 0;
  private springJump = false;
  private squashVel = 0;
  private sproutVX = 0;
  private sproutVZ = 0;
  private prevStepSign = 0;
  private blinkTimer = 2;
  private blinkLeft = 0;
  private mouthHold = 0;
  /** Anticipation: seconds left in the crouch before a ground jump leaves the floor. */
  private squat = 0;
  private squatSpring = false;
  private rippleTimer = 0;
  private lastHX = 0;
  private lastHZ = 0;

  constructor(private readonly rng: Rng) {}

  reset(x: number, z: number, heading: number, world: WorldQuery) {
    this.x = x;
    this.z = z;
    this.y = world.ground(x, z);
    this.vx = this.vy = this.vz = 0;
    this.heading = heading;
    this.onGround = true;
    this.pounding = false;
    this.squat = 0;
    Object.assign(this.pose, defaultPose());
  }

  get speed() {
    return Math.hypot(this.vx, this.vz);
  }

  update(dt: number, inp: ControlInput, world: WorldQuery, events: PipEvent[]) {
    const T = TUNING;
    const p = this.pose;
    const depth = world.waterDepth(this.x, this.z);
    const inWater = depth > 0.04 && this.y < world.waterY - 0.02;
    const crouching = inp.crouchHeld && this.onGround;

    // --- horizontal ---
    let wx = inp.wishX, wz = inp.wishZ;
    const wl = Math.hypot(wx, wz);
    if (wl > 1) { wx /= wl; wz /= wl; }
    const mag = Math.min(1, wl);
    let target = (inp.run ? T.run : T.walk) * mag;
    if (inWater) target *= 0.5;
    if (crouching) target *= 0.4;
    if (this.pounding) target = 0;
    const accel = this.onGround ? T.accelGround : T.accelAir;
    const k = damp(accel, dt);
    const dirX = mag > 0 ? wx / mag : 0, dirZ = mag > 0 ? wz / mag : 0;
    this.vx += (dirX * target - this.vx) * k;
    this.vz += (dirZ * target - this.vz) * k;
    if (mag > 0.08) {
      const want = Math.atan2(dirX, dirZ);
      this.heading += angleDelta(this.heading, want) * damp(this.onGround ? 12 : 6, dt);
    }

    // --- jumping ---
    if (crouching) {
      this.crouchTime += dt;
      this.crouchGrace = 0.15;
    } else {
      this.crouchGrace = Math.max(0, this.crouchGrace - dt);
      if (this.crouchGrace === 0 || !this.onGround) this.crouchTime = 0;
    }
    this.jumpBuffer = inp.jumpPressed ? T.buffer : Math.max(0, this.jumpBuffer - dt);
    this.coyote = this.onGround ? T.coyote : Math.max(0, this.coyote - dt);
    const launch = (spring: boolean) => {
      this.springJump = spring;
      this.vy = (spring ? T.springV : T.jumpV) * (inWater ? 0.82 : 1);
      this.onGround = false;
      this.coyote = 0;
      this.squashVel += 7; // stretch on launch
      this.mouthHold = 0;
      events.push({ type: 'jump', spring });
    };
    if (this.squat > 0) {
      // a stop-motion jump reads only with anticipation: a held crouch, then release
      this.squat -= dt;
      this.vx *= 1 - damp(10, dt);
      this.vz *= 1 - damp(10, dt);
      if (this.squat <= 0) launch(this.squatSpring);
    } else if (this.jumpBuffer > 0 && this.coyote > 0 && !this.pounding) {
      const spring = this.crouchTime >= T.springCharge;
      this.jumpBuffer = 0;
      this.crouchTime = 0;
      this.crouchGrace = 0;
      if (this.onGround) {
        this.squat = spring ? T.squat * 1.5 : T.squat;
        this.squatSpring = spring;
      } else {
        launch(spring); // coyote jump off a ledge: no floor to push from
      }
    }
    if (inp.crouchPressed && !this.onGround && !this.pounding && this.airTime > 0.1) {
      this.pounding = true;
      this.vy = Math.min(this.vy, 2.5); // a beat of hang time before the slam
      this.vx *= 0.15;
      this.vz *= 0.15;
    }

    // --- gravity ---
    if (!this.onGround) {
      let g = T.gravity;
      if (this.vy > 0 && !inp.jumpHeld && !this.springJump) g *= 2.1; // short hop
      this.vy -= g * dt;
      if (this.pounding) this.vy = Math.max(T.poundV, this.vy - 45 * dt);
    }

    // --- integrate & collide ---
    let nx = this.x + this.vx * dt;
    let nz = this.z + this.vz * dt;
    const res = resolveCollisions(nx, nz, this.y, T.radius, world.colliders);
    nx = res.x;
    nz = res.z;
    [nx, nz] = clampToRadius(nx, nz, world.walkRadius);
    const floor = world.ground(nx, nz);
    const groundY = Math.max(floor, res.support);
    const onFloor = res.support <= floor + 1e-4;
    this.x = nx;
    this.z = nz;

    const wasGround = this.onGround;
    if (this.onGround) {
      if (groundY < this.y - 0.13) {
        this.onGround = false; // walked off an edge
        this.vy = 0;
      } else {
        this.y = groundY; // follow slopes and step up
      }
    } else {
      this.y += this.vy * dt;
      if (this.y <= groundY && this.vy <= 0) {
        const impact = -this.vy;
        this.y = groundY;
        this.vy = 0;
        this.onGround = true;
        this.squashVel -= Math.min(impact, 16) * 0.55;
        p.land = Math.min(1, 0.25 + impact / 14);
        const nowWater = world.waterDepth(this.x, this.z) > 0.04 && onFloor;
        if (this.pounding) {
          events.push({ type: 'pound', x: this.x, z: this.z, onFloor, inWater: nowWater });
          this.squashVel -= 6;
          this.mouthHold = 0.5;
        } else if (impact > 3) {
          events.push({ type: 'land', impact, x: this.x, z: this.z, onFloor, inWater: nowWater });
          if (impact > 9) this.mouthHold = 0.35;
        }
        this.pounding = false;
        this.springJump = false;
      }
    }
    if (!this.onGround) this.airTime += dt;
    else this.airTime = 0;
    if (this.y < -5) this.reset(0, 0, 0, world); // safety net

    // --- animation state (continuous; committed to the puppet on frames) ---
    const hs = this.speed;
    p.walkAmt += (clamp(hs / T.run, 0, 1) - p.walkAmt) * damp(10, dt);
    if (this.onGround) {
      p.walkPhase += Math.min(hs * 3.1, 12.5) * dt;
      // A foot plants at full extension: swing = sin(phase)·amp peaks, i.e. cos(phase) crosses 0.
      // cos rising through 0 => left leg fully forward; falling => right leg.
      const sgn = Math.sign(Math.cos(p.walkPhase));
      if (sgn !== 0 && this.prevStepSign !== 0 && sgn !== this.prevStepSign && hs > 0.35 && wasGround) {
        const side = (sgn > 0 ? 1 : -1) as 1 | -1;
        events.push({ type: 'step', side, x: this.x, z: this.z, heading: this.heading, speed: hs, onFloor, inWater });
      }
      if (sgn !== 0) this.prevStepSign = sgn;
    }
    const airTarget = this.onGround ? 0 : this.airTime > 0.04 ? 1 : 0;
    p.air += (airTarget - p.air) * damp(18, dt);
    p.vy = this.vy;
    p.pound = this.pounding;
    p.crouch += ((crouching ? 1 : 0) - p.crouch) * damp(16, dt);
    p.wade += ((inWater ? 1 : 0) - p.wade) * damp(6, dt);

    // squash spring
    const sqTarget = this.onGround ? 1 : 1 + clamp(this.vy * 0.018, -0.1, 0.17) + (this.pounding ? 0.12 : 0);
    this.squashVel += (-(p.squash - sqTarget) * 260 - this.squashVel * 15) * dt;
    p.squash += this.squashVel * dt;

    // lean into motion, and against sudden acceleration (local frame)
    const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
    const ax = (this.vx - this.lastHX) / Math.max(dt, 1e-4), az = (this.vz - this.lastHZ) / Math.max(dt, 1e-4);
    this.lastHX = this.vx;
    this.lastHZ = this.vz;
    const aFwd = ax * sh + az * ch, aSide = ax * ch - az * sh;
    p.lean += (clamp(hs / T.run, 0, 1) * 0.2 + clamp(aFwd * 0.012, -0.12, 0.12) - p.lean) * damp(8, dt);

    // secondary motion: sprout and scarf tail lag behind
    const sxT = clamp(-aFwd * 0.02 + this.vy * 0.015, -0.6, 0.6);
    const szT = clamp(aSide * 0.02, -0.5, 0.5);
    this.sproutVX += (-(p.sproutX - sxT) * 90 - this.sproutVX * 7) * dt;
    this.sproutVZ += (-(p.sproutZ - szT) * 90 - this.sproutVZ * 7) * dt;
    p.sproutX += this.sproutVX * dt;
    p.sproutZ += this.sproutVZ * dt;
    p.scarf += (clamp(hs * 0.14 - this.vy * 0.03, -0.3, 0.9) - p.scarf) * damp(5, dt);
    p.breathe += dt * 2.3;

    // blink every 2–5 s, held for ~1–2 poses
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      this.blinkLeft = 0.13;
      this.blinkTimer = 2 + this.rng() * 3;
    }
    this.blinkLeft = Math.max(0, this.blinkLeft - dt);
    p.blink = this.blinkLeft > 0 ? 1 : 0;

    // eyes follow the look target (e.g. the nearest star)
    if (this.lookAt) {
      const dx = this.lookAt.x - this.x, dz = this.lookAt.z - this.z, dy = this.lookAt.y - (this.y + 0.75);
      const lx = dx * ch - dz * sh, lz = dx * sh + dz * ch;
      const yaw = Math.atan2(lx, lz), pitch = Math.atan2(dy, Math.hypot(dx, dz));
      p.eyeYaw += (clamp(yaw, -0.5, 0.5) - p.eyeYaw) * damp(6, dt);
      p.eyePitch += (clamp(pitch, -0.35, 0.35) - p.eyePitch) * damp(6, dt);
    } else {
      p.eyeYaw *= 1 - damp(4, dt);
      p.eyePitch *= 1 - damp(4, dt);
    }

    p.prep += ((this.squat > 0 ? 1 : 0) - p.prep) * damp(40, dt);
    p.land = Math.max(0, p.land - dt * 3.2);
    p.idle = this.onGround && hs < 0.1 && !crouching ? p.idle + dt : 0;

    this.mouthHold = Math.max(0, this.mouthHold - dt);
    p.mouth = this.pounding || crouching || this.squat > 0
      ? 'grit'
      : this.mouthHold > 0
        ? 'wince'
        : !this.onGround
          ? 'open'
          : inWater
            ? 'wince'
            : p.walkAmt > 0.68
              ? 'grin'
              : 'smile';

    // wading ripples
    if (inWater) {
      this.rippleTimer -= dt;
      if (this.rippleTimer <= 0) {
        this.rippleTimer = hs > 0.3 ? 0.32 : 1.1;
        events.push({ type: 'ripple', x: this.x, z: this.z, strength: 0.4 + clamp(hs / T.walk, 0, 1) * 0.6 });
      }
    }
  }
}
