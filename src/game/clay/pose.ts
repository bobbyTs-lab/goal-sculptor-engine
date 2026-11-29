/** Replacement mouths, swapped (never morphed) as on a real stop-motion puppet. */
export type Mouth = 'smile' | 'grin' | 'open' | 'grit' | 'wince';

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
  /** 0..1 anticipation crouch just before take-off. */
  prep: number;
  /** 0..1 settle after landing (knees soak up the impact). */
  land: number;
  /** Seconds standing still (drives idle fidgets). */
  idle: number;
}

export const defaultPose = (): Pose => ({
  walkPhase: 0, walkAmt: 0, air: 0, vy: 0, squash: 1, lean: 0, crouch: 0,
  eyeYaw: 0, eyePitch: 0, blink: 0, mouth: 'smile', sproutX: 0, sproutZ: 0, scarf: 0,
  breathe: 0, pound: false, wade: 0, prep: 0, land: 0, idle: 0,
});
