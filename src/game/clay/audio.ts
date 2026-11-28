/**
 * Foley, synthesised with WebAudio so the game ships no audio files:
 * soft squelchy footsteps, pats, splats and a bell for stars, over a quiet
 * studio room tone. Context is created on the first user gesture.
 */
export class ClayAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private room: AudioBufferSourceNode | null = null;
  private muted = false;

  init() {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    try {
      this.ctx = new Ctor();
    } catch {
      return;
    }
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.8;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);

    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    let b = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b = 0.97 * b + 0.03 * w; // brownish
      d[i] = w * 0.6 + b * 2.2;
    }
    // studio room tone
    this.room = ctx.createBufferSource();
    this.room.buffer = this.noise;
    this.room.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 260;
    const g = ctx.createGain();
    g.gain.value = 0.02;
    this.room.connect(lp).connect(g).connect(this.master);
    this.room.start();
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.05);
  }

  suspend() {
    void this.ctx?.suspend();
  }

  resume() {
    void this.ctx?.resume();
  }

  private noiseBurst(t: number, dur: number, f0: number, f1: number, q: number, gain: number, type: BiquadFilterType = 'bandpass') {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const bp = ctx.createBiquadFilter();
    bp.type = type;
    bp.Q.value = q;
    bp.frequency.setValueAtTime(f0, t);
    bp.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp).connect(g).connect(this.master!);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.05);
  }

  private tone(t: number, dur: number, f0: number, f1: number, gain: number, type: OscillatorType = 'sine') {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master!);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  private get ready() {
    return !!this.ctx && !!this.master && !!this.noise && this.ctx.state === 'running';
  }

  step(intensity: number, wet: boolean) {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    const v = 0.1 + 0.16 * intensity;
    if (wet) {
      this.noiseBurst(t, 0.16, 900, 300, 1.2, v * 1.2);
      this.tone(t, 0.09, 420, 160, v * 0.3);
      return;
    }
    this.noiseBurst(t, 0.075, 700 + Math.random() * 300, 240, 2.2, v);
    this.tone(t, 0.07, 150 + Math.random() * 30, 70, v * 0.9);
  }

  jump(spring: boolean) {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    this.tone(t, spring ? 0.22 : 0.12, spring ? 160 : 210, spring ? 520 : 380, 0.14);
    this.noiseBurst(t, 0.06, 1400, 600, 1.5, 0.05);
  }

  land(impact: number, wet: boolean) {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    const v = Math.min(0.5, 0.08 + impact * 0.025);
    if (wet) {
      this.noiseBurst(t, 0.35, 1600, 250, 0.8, v * 1.3, 'lowpass');
      return;
    }
    this.tone(t, 0.12, 120, 50, v * 1.4);
    this.noiseBurst(t, 0.12, 600, 180, 1.4, v);
  }

  pound() {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    this.tone(t, 0.35, 95, 32, 0.6);
    this.noiseBurst(t, 0.3, 900, 120, 0.9, 0.35);
    this.noiseBurst(t + 0.04, 0.22, 300, 90, 1.2, 0.2, 'lowpass');
  }

  collect(n: number) {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
    const f = 660 * Math.pow(2, scale[Math.min(n, scale.length - 1)] / 12);
    this.tone(t, 0.9, f, f * 0.998, 0.16);
    this.tone(t, 0.6, f * 2.01, f * 2.0, 0.05);
    this.tone(t + 0.07, 0.7, f * 1.5, f * 1.5, 0.06);
    this.noiseBurst(t, 0.05, 2500, 1200, 2, 0.04);
  }

  win() {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    [0, 4, 7, 12, 16].forEach((s, i) => {
      const f = 523.25 * Math.pow(2, s / 12);
      this.tone(t + i * 0.11, 1.2, f, f, 0.12);
      this.tone(t + i * 0.11, 0.8, f * 2, f * 2, 0.03);
    });
  }

  dispose() {
    try {
      this.room?.stop();
    } catch {
      /* already stopped */
    }
    void this.ctx?.close();
    this.ctx = null;
  }
}
