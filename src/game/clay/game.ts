import * as THREE from 'three';
import { ClayAudio } from './audio';
import { Pip } from './character';
import { clayGlobals, setClayLowQuality, disposeClayMaterials } from './clayMaterial';
import { PipController, type PipEvent, type WorldQuery } from './controller';
import { CraterField, DeformField } from './deform';
import { ClayInput } from './input';
import { STARS } from './layout';
import { clamp, damp, mulberry32, angleDelta } from './math';
import { PostFX, type PostSettings } from './post';
import { CADENCE_FPS, recordTime, type ClaySettings } from './settings';
import { StopMotionClock } from './stopMotion';
import { COTTAGE, COTTAGE_BASE_Y, SET_RADIUS, SPAWN, WALK_RADIUS, WATER_Y, heightAt, toCottageLocal, waterDepthAt } from './terrain';
import { ClayWorld, type Quality } from './world';

export interface GameCallbacks {
  onStars?(collected: number, total: number): void;
  onWin?(timeMs: number, isRecord: boolean): void;
  /** toggle=true for the pause key; false for automatic pauses (tab hidden). */
  onPauseRequest?(toggle: boolean): void;
  onMuteToggle?(): void;
  onQuality?(q: Quality): void;
  onFps?(fps: number): void;
  onError?(msg: string): void;
}

const FIXED = 1 / 120;

/** Serializable progress, so a take survives a live reload of the page. */
export interface ClaySnapshot {
  v: 1;
  started: boolean;
  won: boolean;
  stars: number[];
  elapsedMs: number;
  x: number;
  z: number;
  heading: number;
  yaw: number;
}

const QUALITY_POST: Record<Quality, { dpr: number; post: PostSettings; clayLQ: boolean; shadow: number }> = {
  low: { dpr: 1.25, post: { ao: false, dof: true, film: true, msaa: 2, dofQuality: 1.5 }, clayLQ: true, shadow: 1024 },
  medium: { dpr: 1.5, post: { ao: true, dof: true, film: true, msaa: 4, dofQuality: 1.05 }, clayLQ: false, shadow: 2048 },
  high: { dpr: 2, post: { ao: true, dof: true, film: true, msaa: 4, dofQuality: 0.75 }, clayLQ: false, shadow: 2048 },
};

export function guessQuality(): Quality {
  if (typeof window === 'undefined') return 'medium';
  const coarse = window.matchMedia?.('(pointer: coarse)').matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  if (coarse || small) return 'low';
  return 'high';
}

export class ClayGame {
  readonly input = new ClayInput();
  readonly totalStars = STARS.length;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(38, 1, 0.12, 60);
  private post: PostFX;
  private world!: ClayWorld;
  private pip!: Pip;
  private ctrl: PipController;
  private deform: DeformField | null = null;
  private craters = new CraterField();
  private audio = new ClayAudio();
  private clock: StopMotionClock;
  private rng = mulberry32(42);
  private query!: WorldQuery;
  private quality: Quality;
  private autoQuality: boolean;
  private ro: ResizeObserver | null = null;

  private raf = 0;
  private last = 0;
  private acc = 0;
  private running = false;
  private paused = true;
  private started = false;
  private won = false;
  private needsRender = true;
  private elapsedMs = 0;
  private collected = 0;
  private grainAcc = 0;
  private boilFrame = 0;

  // camera rig
  private yaw = SPAWN.heading + Math.PI;
  private pitch = 0.3;
  private dist = 3.7;
  private camTarget = new THREE.Vector3();
  private camPos = new THREE.Vector3();
  private shake = 0;
  private focus = 3.7;

  // perf
  private fpsAcc = 0;
  private fpsFrames = 0;
  private perfAcc = 0;
  private perfFrames = 0;
  private perfWarmup = 0;
  private downgrades = 0;

  private events: PipEvent[] = [];
  private readonly reducedMotion =
    typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  private tmp = new THREE.Vector3();

  constructor(private readonly container: HTMLElement, private settings: ClaySettings, private readonly cb: GameCallbacks = {}) {
    this.quality = settings.quality ?? guessQuality();
    this.autoQuality = settings.quality === null;
    this.renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_POST[this.quality].dpr));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.debug.onShaderError = (gl, program, vs, fs) => {
      const log = (gl.getShaderInfoLog(vs) || '') + (gl.getShaderInfoLog(fs) || '') + (gl.getProgramInfoLog(program) || '');
      console.error('[clay] shader error', log);
      this.cb.onError?.('A shader failed to compile on this device.');
    };
    const canvas = this.renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';
    canvas.setAttribute('aria-label', 'Thumbprint Meadow game view');
    canvas.addEventListener('webglcontextlost', this.onContextLost);
    container.appendChild(canvas);

    this.post = new PostFX(this.renderer, this.postSettings());
    this.clock = new StopMotionClock(CADENCE_FPS[settings.cadence]);
    this.ctrl = new PipController(mulberry32(7));
  }

  private postSettings(): PostSettings {
    const base = QUALITY_POST[this.quality].post;
    return { ...base, dof: this.settings.dof, film: this.settings.film };
  }

  async init(onProgress: (p: number) => void) {
    setClayLowQuality(QUALITY_POST[this.quality].clayLQ);
    const ext = this.renderer.extensions;
    if (ext.has('EXT_color_buffer_float') || ext.has('EXT_color_buffer_half_float')) {
      this.deform = new DeformField(this.quality === 'low' ? 1024 : 2048, SET_RADIUS + 0.4);
    }
    // the puppet is sculpted in a worker while the set is built
    const pipReady = Pip.create(this.quality === 'low' ? 0.78 : 1);
    this.world = new ClayWorld(this.scene, this.renderer, this.deform, this.quality);
    await this.world.build((p) => onProgress(p * 0.8));
    this.pip = await pipReady;
    onProgress(0.9);
    this.scene.add(this.pip.root);
    this.query = {
      ground: (x, z) => heightAt(x, z) + this.craters.offset(x, z),
      waterDepth: waterDepthAt,
      waterY: WATER_Y,
      colliders: this.world.colliders,
      walkRadius: WALK_RADIUS,
    };
    this.resetPlayer();
    this.applySettingsToGlobals();
    this.resize();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.container);
    this.input.attach(this.renderer.domElement);
    document.addEventListener('visibilitychange', this.onVisibility);

    // compile every program up front so the first frames don't hitch
    this.updateCamera(0, true);
    this.commitFrame();
    try {
      await this.renderer.compileAsync(this.scene, this.camera);
    } catch {
      /* compileAsync unsupported — first frame compiles lazily */
    }
    onProgress(1);
    this.running = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }

  // ---------------------------------------------------------------- control
  start() {
    this.audio.init();
    this.audio.setMuted(this.settings.muted);
    this.started = true;
    this.setPaused(false);
  }

  setPaused(p: boolean) {
    this.paused = p;
    if (p) this.audio.suspend();
    else if (this.started) this.audio.resume();
    this.last = performance.now();
  }

  get isPaused() {
    return this.paused;
  }

  get elapsed() {
    return this.elapsedMs;
  }

  get collectedCount() {
    return this.collected;
  }

  snapshot(): ClaySnapshot {
    return {
      v: 1,
      started: this.started,
      won: this.won,
      stars: this.world ? this.world.stars.filter((s) => s.collected).map((s) => s.index) : [],
      elapsedMs: Math.round(this.elapsedMs),
      x: this.ctrl.x,
      z: this.ctrl.z,
      heading: this.ctrl.heading,
      yaw: this.yaw,
    };
  }

  /** Apply a snapshot after init(). Returns false (and changes nothing) if there's nothing to resume. */
  restoreSnapshot(s: Partial<ClaySnapshot> | null | undefined): boolean {
    if (!s || s.v !== 1 || !s.started || s.won || !this.world) return false;
    const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
    const ids = new Set((Array.isArray(s.stars) ? s.stars : []).filter((i) => Number.isInteger(i)));
    this.collected = 0;
    for (const st of this.world.stars) {
      st.collected = ids.has(st.index);
      st.collectT = st.collected ? 1 : 0;
      if (st.collected) this.collected++;
    }
    if (this.collected >= this.totalStars) return false;
    this.elapsedMs = Math.max(0, num(s.elapsedMs, 0));
    this.ctrl.reset(num(s.x, SPAWN.x), num(s.z, SPAWN.z), num(s.heading, SPAWN.heading), this.query);
    this.yaw = num(s.yaw, this.ctrl.heading + Math.PI);
    this.updateCamera(0, true);
    this.pip.root.position.set(this.ctrl.x, this.ctrl.y, this.ctrl.z);
    this.pip.root.rotation.y = this.ctrl.heading;
    this.applyCamera();
    this.needsRender = true;
    return true;
  }

  restart() {
    this.world.resetStars();
    this.world.water.reset();
    this.collected = 0;
    this.won = false;
    this.elapsedMs = 0;
    this.deform?.clear();
    this.craters.clear();
    this.resetPlayer();
    this.cb.onStars?.(0, this.totalStars);
    this.needsRender = true;
  }

  setSettings(s: ClaySettings) {
    const prev = this.settings;
    this.settings = s;
    if (s.cadence !== prev.cadence) this.clock.setFps(CADENCE_FPS[s.cadence]);
    if (s.muted !== prev.muted) this.audio.setMuted(s.muted);
    if (s.quality !== prev.quality) {
      this.autoQuality = s.quality === null;
      this.setQuality(s.quality ?? guessQuality());
    }
    this.post.configure(this.postSettings());
    this.applySettingsToGlobals();
    this.needsRender = true;
  }

  private applySettingsToGlobals() {
    clayGlobals.uClayBoilAmp.value = 0.0012 * this.settings.boil;
    clayGlobals.uClayBoilPrints.value = 0.14 * this.settings.boil;
    // ~1.3 cm aperture at puppet scale (≈ f/2.8 on a 35 mm lens): reads as a tabletop miniature
    this.post.aperture = this.settings.dof ? 0.065 : 0;
  }

  private setQuality(q: Quality) {
    if (q === this.quality) return;
    this.quality = q;
    const Q = QUALITY_POST[q];
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.dpr));
    setClayLowQuality(Q.clayLQ);
    const key = this.world?.keyLight;
    if (key && key.shadow.mapSize.x !== Q.shadow) {
      key.shadow.mapSize.set(Q.shadow, Q.shadow);
      key.shadow.map?.dispose();
      key.shadow.map = null;
    }
    this.post.configure(this.postSettings());
    this.resize();
    this.cb.onQuality?.(q);
  }

  private resetPlayer() {
    this.ctrl.reset(SPAWN.x, SPAWN.z, SPAWN.heading, this.query);
    this.yaw = SPAWN.heading + Math.PI;
    this.pitch = 0.3;
    this.dist = 3.7;
    this.updateCamera(0, true);
    this.pip.root.position.set(this.ctrl.x, this.ctrl.y, this.ctrl.z);
    this.pip.root.rotation.y = this.ctrl.heading;
  }

  private resize = () => {
    const w = Math.max(1, this.container.clientWidth), h = Math.max(1, this.container.clientHeight);
    this.renderer.setSize(w, h, false);
    const db = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    this.post.setSize(db.x, db.y);
    this.camera.aspect = w / h;
    // keep the horizontal framing sensible on tall phone screens
    this.camera.fov = w / h < 0.8 ? 52 : 38;
    this.camera.updateProjectionMatrix();
    this.needsRender = true;
  };

  private onVisibility = () => {
    if (document.hidden && this.started && !this.paused && !this.won) this.cb.onPauseRequest?.(false);
  };

  private onContextLost = (e: Event) => {
    e.preventDefault();
    this.running = false;
    this.cb.onError?.('The graphics context was lost. Reload the page to keep playing.');
  };

  // ------------------------------------------------------------------- loop
  private loop = (now: number) => {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(0.1, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    this.trackPerf(dt);

    const inp = this.input.sample(dt);
    if (inp.pause && this.started && !this.won) this.cb.onPauseRequest?.(true);
    if (inp.mute) this.cb.onMuteToggle?.();
    if (inp.reset && this.started) this.restart();

    const playing = this.started && !this.paused;
    // before the title card is dismissed the set idles behind it (attract mode)
    const live = playing || !this.started;
    if (live) {
      if (playing && !this.won) this.elapsedMs += dt * 1000;
      if (playing) {
        // camera orbit (display rate — the "motion-control rig" is never stepped in hybrid mode)
        this.yaw -= inp.lookX;
        this.pitch = clamp(this.pitch + inp.lookY, 0.06, 0.95);
        this.dist = clamp(this.dist + inp.zoom * 0.35, 2.0, 6.5);
      } else if (!this.reducedMotion) {
        this.yaw += dt * 0.06;
      }

      // camera-relative movement
      const mx = playing ? inp.moveX : 0, my = playing ? inp.moveY : 0;
      const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
      const rx = -fz, rz = fx;
      const wishX = rx * mx + fx * my;
      const wishZ = rz * mx + fz * my;
      if (!playing) {
        inp.jumpPressed = inp.jumpHeld = inp.crouchPressed = inp.crouchHeld = inp.run = false;
      }

      this.acc += dt;
      let first = true;
      let steps = 0;
      while (this.acc >= FIXED && steps < 12) {
        this.ctrl.update(
          FIXED,
          {
            wishX, wishZ, run: inp.run,
            jumpPressed: first && inp.jumpPressed, jumpHeld: inp.jumpHeld,
            crouchPressed: first && inp.crouchPressed, crouchHeld: inp.crouchHeld,
          },
          this.query,
          this.events,
        );
        this.world.update(FIXED, this.ctrl.x, this.ctrl.z, this.ctrl.speed);
        this.handleEvents();
        this.checkStars();
        this.acc -= FIXED;
        first = false;
        steps++;
      }
      if (steps === 12) this.acc = 0;

      // auto-follow: drift behind Pip when the player isn't steering the camera
      // Only forward input drives it — following while strafing would spiral Pip in circles.
      const forwardness = Math.max(0, mx === 0 && my === 0 ? 0 : my / Math.hypot(mx, my));
      if (this.input.sinceLook > 1.4 && this.ctrl.speed > 0.6 && this.ctrl.onGround && forwardness > 0.3) {
        const behind = this.ctrl.heading + Math.PI;
        this.yaw += angleDelta(this.yaw, behind) * damp(0.9 * forwardness * Math.min(1, this.ctrl.speed / 2.3), dt);
      }
      this.updateLookTarget();
    }

    this.updateCamera(dt, false);

    const purist = this.settings.camera === 'purist' && this.settings.cadence !== 'smooth';
    if (!purist) {
      this.pip.root.position.set(this.ctrl.x, this.ctrl.y, this.ctrl.z);
      this.pip.root.rotation.y = this.ctrl.heading;
      this.applyCamera();
    }
    const advance = live || this.needsRender;
    let newFrame = false;
    if (live && this.clock.tick(dt)) newFrame = true;
    if (newFrame || this.needsRender) {
      if (purist) {
        this.pip.root.position.set(this.ctrl.x, this.ctrl.y, this.ctrl.z);
        this.pip.root.rotation.y = this.ctrl.heading;
        this.applyCamera();
      }
      this.commitFrame();
    }
    // grain keeps a film cadence even in smooth mode
    if (this.settings.cadence === 'smooth' && live) {
      this.grainAcc += dt;
      if (this.grainAcc > 1 / 24) {
        this.grainAcc = 0;
        this.post.newExposure(this.clock.frame, this.rng);
      }
    }
    const mustRender = purist ? newFrame || this.needsRender : advance || this.shake > 0;
    if (mustRender) {
      this.deform?.flush(this.renderer);
      this.post.render(this.scene, this.camera);
      this.needsRender = false;
    }
  };

  private commitFrame() {
    this.pip.applyPose(this.ctrl.pose, this.boilFrame, this.settings.cadence === 'smooth' ? 0 : this.settings.boil);
    this.world.commit(this.clock.holdTime);
    if (this.settings.cadence !== 'smooth') {
      this.boilFrame = (this.boilFrame + 1) % 1000;
      clayGlobals.uClayFrame.value = this.boilFrame;
      this.post.newExposure(this.clock.frame, this.rng);
    }
  }

  private handleEvents() {
    const c = this.ctrl;
    for (const e of this.events) {
      switch (e.type) {
        case 'step': {
          this.audio.step(clamp(e.speed / 3.9, 0, 1), e.inWater);
          if (e.onFloor && !e.inWater && this.deform) {
            const sh = Math.sin(e.heading), ch = Math.cos(e.heading);
            // shoe sole ≈ 0.14 × 0.25 units, centred a little ahead of the ankle
            const reach = 0.24 * Math.sin(0.6 * c.pose.walkAmt) + 0.035;
            const x = e.x + ch * 0.117 * e.side + sh * reach;
            const z = e.z - sh * 0.117 * e.side + ch * reach;
            this.deform.stamp('foot', x, z, e.heading, 0.23, 0.36, 0.016 + 0.006 * clamp(e.speed / 3.9, 0, 1));
          }
          break;
        }
        case 'jump':
          this.audio.jump(e.spring);
          break;
        case 'land':
          this.audio.land(e.impact, e.inWater);
          if (e.inWater) {
            this.world.water.addRipple(e.x, e.z, 1.4);
          } else if (e.onFloor && this.deform) {
            const sh = Math.sin(c.heading), ch = Math.cos(c.heading);
            const d = 0.012 + Math.min(0.02, e.impact * 0.0018);
            for (const side of [1, -1]) {
              this.deform.stamp('foot', e.x + ch * 0.117 * side + sh * 0.035, e.z - sh * 0.117 * side + ch * 0.035, c.heading, 0.23, 0.36, d);
            }
          }
          break;
        case 'pound':
          this.audio.pound();
          this.shake = this.reducedMotion ? 0 : 0.4;
          this.world.shockwave(e.x, e.z, 1);
          if (e.inWater) {
            this.world.water.addRipple(e.x, e.z, 2.2);
            this.world.water.addRipple(e.x + 0.1, e.z - 0.05, 1.4);
          } else if (e.onFloor && this.deform) {
            // crater radius = 0.72 × half the stamp quad (see deform.ts)
            this.deform.stamp('crater', e.x, e.z, this.rng() * 6.28, 2.0, 2.0, 0.1);
            this.craters.add(e.x, e.z, 0.36 * 2.0, 0.1);
          }
          break;
        case 'ripple':
          this.world.water.addRipple(e.x, e.z, e.strength);
          break;
      }
    }
    this.events.length = 0;
  }

  private checkStars() {
    if (this.won) return;
    const c = this.ctrl;
    const cy = c.y + 0.5;
    for (const s of this.world.stars) {
      if (s.collected) continue;
      const d = Math.hypot(s.def.x - c.x, s.def.y - cy, s.def.z - c.z);
      if (d < 0.62) {
        s.collected = true;
        this.collected++;
        this.audio.collect(this.collected - 1);
        this.cb.onStars?.(this.collected, this.totalStars);
        if (this.collected === this.totalStars) {
          this.won = true;
          const t = Math.round(this.elapsedMs);
          const rec = recordTime(t);
          setTimeout(() => this.audio.win(), 350);
          this.cb.onWin?.(t, rec);
        }
      }
    }
  }

  private updateLookTarget() {
    const c = this.ctrl;
    let best: { x: number; y: number; z: number } | null = null;
    let bd = 4.5;
    for (const s of this.world.stars) {
      if (s.collected) continue;
      const d = Math.hypot(s.def.x - c.x, s.def.z - c.z);
      if (d < bd) {
        bd = d;
        best = s.def;
      }
    }
    c.lookAt = best;
  }

  // ----------------------------------------------------------------- camera
  private updateCamera(dt: number, snap: boolean) {
    const c = this.ctrl;
    const tx = c.x, ty = c.y + 0.62, tz = c.z;
    if (snap) this.camTarget.set(tx, ty, tz);
    else {
      const kh = damp(9, dt), kv = damp(c.onGround ? 7 : 3.5, dt);
      this.camTarget.x += (tx - this.camTarget.x) * kh;
      this.camTarget.z += (tz - this.camTarget.z) * kh;
      this.camTarget.y += (ty - this.camTarget.y) * kv;
    }
    let dist = this.dist;
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const ox = Math.sin(this.yaw) * cp, oy = sp, oz = Math.cos(this.yaw) * cp;
    // pull in if the camera would leave the stage or enter the cottage
    for (let i = 0; i < 12; i++) {
      const x = this.camTarget.x + ox * dist, z = this.camTarget.z + oz * dist, y = this.camTarget.y + oy * dist;
      const [lx, lz] = toCottageLocal(x, z);
      const inHouse = Math.abs(lx) < COTTAGE.w / 2 + 0.25 && Math.abs(lz) < COTTAGE.d / 2 + 0.25 && y < COTTAGE_BASE_Y + COTTAGE.wallH + 1.0;
      if (Math.hypot(x, z) < SET_RADIUS - 0.6 && !inHouse) break;
      dist *= 0.88;
    }
    this.camPos.set(this.camTarget.x + ox * dist, this.camTarget.y + oy * dist, this.camTarget.z + oz * dist);
    const floor = heightAt(this.camPos.x, this.camPos.z) + 0.22;
    if (this.camPos.y < floor) this.camPos.y = floor;
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 1.6);
      const s = this.shake * this.shake * 0.08;
      this.camPos.x += (this.rng() - 0.5) * s;
      this.camPos.y += (this.rng() - 0.5) * s;
    }
    // focus puller: keep Pip's face sharp
    const fd = this.tmp.set(c.x, c.y + 0.55, c.z).distanceTo(this.camPos);
    this.focus = snap ? fd : this.focus + (fd - this.focus) * damp(8, dt);
  }

  private applyCamera() {
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camTarget);
    this.post.focus = this.focus;
  }

  // ------------------------------------------------------------------- perf
  private trackPerf(dt: number) {
    this.fpsAcc += dt;
    this.fpsFrames++;
    if (this.fpsAcc >= 0.5) {
      if (this.settings.showFps) this.cb.onFps?.(Math.round(this.fpsFrames / this.fpsAcc));
      this.fpsAcc = 0;
      this.fpsFrames = 0;
    }
    if (!this.autoQuality || !this.started || this.paused || this.downgrades >= 2) return;
    // purist mode renders rarely; frame time there says nothing about GPU load
    if (this.settings.camera === 'purist') return;
    this.perfWarmup += dt;
    if (this.perfWarmup < 1.5) return;
    this.perfAcc += dt;
    this.perfFrames++;
    if (this.perfAcc >= 3) {
      const avg = this.perfAcc / this.perfFrames;
      this.perfAcc = 0;
      this.perfFrames = 0;
      if (avg > 1 / 40 && this.quality !== 'low') {
        this.downgrades++;
        this.perfWarmup = 0;
        this.setQuality(this.quality === 'high' ? 'medium' : 'low');
      } else if (avg <= 1 / 40) {
        this.downgrades = 2; // stable — stop probing
      }
    }
  }

  dispose() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.ro?.disconnect();
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.input.detach();
    this.audio.dispose();
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLost);
    this.pip?.dispose();
    this.world?.dispose();
    disposeClayMaterials();
    this.deform?.dispose();
    this.post.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
