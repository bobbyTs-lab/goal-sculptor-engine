export type Mouth = 'smile' | 'open' | 'flat';

/** Everything an animator would set on the puppet for one exposure. */
export interface Pose {
  walkPhase: number;
  /** 0 = standing, 1 = full run. */
  walkAmt: number;
  /** 0 grounded … 1 airborne. */
  air: number;
  vy: number;
  /** Vertical scale; volume is preserved on X/Z. */
  squash: number;
  lean: number;
  crouch: number;
  eyeYaw: number;
  eyePitch: number;
  blink: number;
  mouth: Mouth;
  sproutX: number;
  sproutZ: number;
  scarf: number;
  breathe: number;
  pound: boolean;
  wade: number;
}

export const defaultPose = (): Pose => ({
  walkPhase: 0, walkAmt: 0, air: 0, vy: 0, squash: 1, lean: 0, crouch: 0,
  eyeYaw: 0, eyePitch: 0, blink: 0, mouth: 'smile', sproutX: 0, sproutZ: 0, scarf: 0,
  breathe: 0, pound: false, wade: 0,
});
