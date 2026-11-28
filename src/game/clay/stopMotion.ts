/**
 * Stop-motion clock.
 *
 * Claymation features are typically animated "on twos": a new pose every
 * second frame of 24 fps film, i.e. 12 poses per second (Aardman), with
 * "ones" (24) for fast action and "threes" (8) for a rougher feel.
 * Gameplay, input and the camera keep running at the display rate; only the
 * *puppet poses* (and everything a real animator would touch between
 * exposures) are committed when this clock ticks. 12 Hz divides 60/120/144 Hz
 * displays evenly, so each pose is held for a whole number of display frames.
 */
export class StopMotionClock {
  private acc = 0;
  /** Number of committed stop-motion frames so far. */
  frame = 0;

  constructor(public fps: number) {}

  setFps(fps: number) {
    this.fps = fps;
    this.acc = 0;
  }

  /** Seconds a pose is held (0 when running smooth). */
  get holdTime(): number {
    return this.fps > 0 ? 1 / this.fps : 0;
  }

  /**
   * Advance by dt seconds. Returns true when a new pose should be committed.
   * Never commits more than one pose per call: after a hitch (tab switch,
   * GC pause) we drop frames, like a real animator wouldn't shoot catch-up
   * frames.
   */
  tick(dt: number): boolean {
    if (this.fps <= 0) {
      this.frame++;
      return true;
    }
    const step = 1 / this.fps;
    this.acc += Math.max(0, dt);
    if (this.acc + 1e-6 < step) return false;
    this.acc -= step;
    if (this.acc > step) this.acc = 0;
    this.frame++;
    return true;
  }
}
