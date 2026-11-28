/**
 * Keyboard, mouse-drag orbit, wheel zoom, gamepad and a touch API
 * (the React layer drives setTouchMove / press for its on-screen controls).
 */
export class ClayInput {
  private keys = new Set<string>();
  private pressed = new Set<string>();
  private lookDX = 0;
  private lookDY = 0;
  private zoomD = 0;
  private dragId: number | null = null;
  private lastX = 0;
  private lastY = 0;
  private touchMove = { x: 0, y: 0 };
  private touchHeld = new Set<string>();
  /** Seconds since the player last orbited the camera themselves. */
  sinceLook = 99;
  private gpPrevA = false;
  private gpPrevB = false;
  private el: HTMLElement | null = null;

  attach(el: HTMLElement) {
    this.el = el;
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    el.addEventListener('pointerdown', this.onPointerDown);
    el.addEventListener('pointermove', this.onPointerMove);
    el.addEventListener('pointerup', this.onPointerUp);
    el.addEventListener('pointercancel', this.onPointerUp);
    el.addEventListener('wheel', this.onWheel, { passive: false });
    el.addEventListener('contextmenu', this.onContext);
  }

  detach() {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    const el = this.el;
    if (!el) return;
    el.removeEventListener('pointerdown', this.onPointerDown);
    el.removeEventListener('pointermove', this.onPointerMove);
    el.removeEventListener('pointerup', this.onPointerUp);
    el.removeEventListener('pointercancel', this.onPointerUp);
    el.removeEventListener('wheel', this.onWheel);
    el.removeEventListener('contextmenu', this.onContext);
    this.el = null;
  }

  private onKeyDown = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    const k = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(k)) e.preventDefault();
    if (!this.keys.has(k)) this.pressed.add(k);
    this.keys.add(k);
  };

  private onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
  };

  private onBlur = () => {
    this.keys.clear();
    this.touchHeld.clear();
    this.touchMove = { x: 0, y: 0 };
  };

  private onPointerDown = (e: PointerEvent) => {
    if (this.dragId !== null) return;
    this.dragId = e.pointerId;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  private onPointerMove = (e: PointerEvent) => {
    if (e.pointerId !== this.dragId) return;
    const scale = e.pointerType === 'touch' ? 1.4 : 1;
    this.lookDX += (e.clientX - this.lastX) * scale;
    this.lookDY += (e.clientY - this.lastY) * scale;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.sinceLook = 0;
  };

  private onPointerUp = (e: PointerEvent) => {
    if (e.pointerId === this.dragId) this.dragId = null;
  };

  private onWheel = (e: WheelEvent) => {
    e.preventDefault();
    this.zoomD += Math.sign(e.deltaY) * Math.min(1, Math.abs(e.deltaY) / 100);
  };

  private onContext = (e: Event) => e.preventDefault();

  // --- touch API -----------------------------------------------------------
  setTouchMove(x: number, y: number) {
    this.touchMove = { x, y };
  }

  touchDown(action: 'jump' | 'crouch') {
    const code = action === 'jump' ? 'Space' : 'KeyC';
    if (!this.touchHeld.has(code)) this.pressed.add(code);
    this.touchHeld.add(code);
  }

  touchUp(action: 'jump' | 'crouch') {
    this.touchHeld.delete(action === 'jump' ? 'Space' : 'KeyC');
  }

  /** Fire-and-forget key press (e.g. Escape from UI). */
  wasPressed(code: string): boolean {
    return this.pressed.has(code);
  }

  // --- per-tick sampling -------------------------------------------------
  private held(code: string) {
    return this.keys.has(code) || this.touchHeld.has(code);
  }

  sample(dt: number) {
    this.sinceLook += dt;
    let mx = 0, my = 0;
    if (this.held('KeyW') || this.held('ArrowUp')) my += 1;
    if (this.held('KeyS') || this.held('ArrowDown')) my -= 1;
    if (this.held('KeyD') || this.held('ArrowRight')) mx += 1;
    if (this.held('KeyA') || this.held('ArrowLeft')) mx -= 1;
    const kl = Math.hypot(mx, my);
    if (kl > 1) { mx /= kl; my /= kl; }
    mx += this.touchMove.x;
    my += this.touchMove.y;

    let jumpPressed = this.pressed.has('Space');
    let jumpHeld = this.held('Space');
    let crouchPressed = this.pressed.has('KeyC') || this.pressed.has('ControlLeft') || this.pressed.has('ShiftRight');
    let crouchHeld = this.held('KeyC') || this.held('ControlLeft');
    let run = this.held('ShiftLeft') || Math.hypot(this.touchMove.x, this.touchMove.y) > 0.88;
    let lookX = this.lookDX * 0.0055, lookY = this.lookDY * 0.0045;
    if (this.held('KeyQ')) { lookX -= 2.2 * dt; this.sinceLook = 0; }
    if (this.held('KeyE')) { lookX += 2.2 * dt; this.sinceLook = 0; }

    // getGamepads() throws in frames without the 'gamepad' permission (e.g. sandboxed embeds)
    let pads: ReadonlyArray<Gamepad | null> = [];
    try {
      if (typeof navigator !== 'undefined' && navigator.getGamepads) pads = navigator.getGamepads();
    } catch {
      pads = [];
    }
    for (const gp of pads) {
      if (!gp || !gp.connected) continue;
      const dz = (v: number) => (Math.abs(v) < 0.15 ? 0 : (v - Math.sign(v) * 0.15) / 0.85);
      mx += dz(gp.axes[0] ?? 0);
      my -= dz(gp.axes[1] ?? 0);
      const rx = dz(gp.axes[2] ?? 0), ry = dz(gp.axes[3] ?? 0);
      if (rx || ry) this.sinceLook = 0;
      lookX += rx * 2.6 * dt;
      lookY += ry * 1.8 * dt;
      const a = !!gp.buttons[0]?.pressed;
      const b = !!(gp.buttons[1]?.pressed || gp.buttons[2]?.pressed);
      if (a && !this.gpPrevA) jumpPressed = true;
      if (b && !this.gpPrevB) crouchPressed = true;
      jumpHeld = jumpHeld || a;
      crouchHeld = crouchHeld || b;
      run = run || (gp.buttons[7]?.value ?? 0) > 0.3 || !!gp.buttons[5]?.pressed;
      this.gpPrevA = a;
      this.gpPrevB = b;
      break;
    }
    const zoom = this.zoomD;
    this.lookDX = this.lookDY = this.zoomD = 0;
    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }
    const out = {
      moveX: mx, moveY: my, run, jumpPressed, jumpHeld, crouchPressed, crouchHeld, lookX, lookY, zoom,
      pause: this.pressed.has('Escape') || this.pressed.has('KeyP'),
      mute: this.pressed.has('KeyM'),
      reset: this.pressed.has('KeyR'),
    };
    this.pressed.clear();
    return out;
  }
}
