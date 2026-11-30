export type Action = 'left' | 'right' | 'up' | 'down' | 'confirm' | 'cancel' | 'menu' | 'codex' | 'review' | 'mute' | 'casebook' | 'ask';

const KEYMAP: Record<string, Action> = {
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  ArrowUp: 'up',
  KeyW: 'up',
  ArrowDown: 'down',
  KeyS: 'down',
  KeyZ: 'confirm',
  Enter: 'confirm',
  Space: 'confirm',
  KeyE: 'confirm',
  KeyX: 'cancel',
  Backspace: 'cancel',
  Escape: 'menu',
  Tab: 'menu',
  KeyC: 'codex',
  KeyR: 'review',
  KeyM: 'mute',
  KeyB: 'casebook',
  KeyJ: 'casebook',
  KeyQ: 'ask',
};

export class Input {
  down = new Set<Action>();
  pressed = new Set<Action>();
  anyPressed = false;
  enabled = true;
  pointer: { x: number; y: number; down: boolean; clicked: boolean } = { x: -1, y: -1, down: false, clicked: false };
  private onKey = (e: KeyboardEvent) => {
    const a = KEYMAP[e.code];
    if (!this.enabled) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'BUTTON' || t.isContentEditable)) return;
    this.anyPressed = true;
    if (!a) return;
    e.preventDefault();
    if (!this.down.has(a)) this.pressed.add(a);
    this.down.add(a);
  };
  private onKeyUp = (e: KeyboardEvent) => {
    const a = KEYMAP[e.code];
    if (a) this.down.delete(a);
  };
  private onBlur = () => this.down.clear();

  attach() {
    window.addEventListener('keydown', this.onKey);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
  }
  detach() {
    window.removeEventListener('keydown', this.onKey);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
  }
  /** Virtual buttons (touch controls). */
  press(a: Action) {
    if (!this.down.has(a)) this.pressed.add(a);
    this.down.add(a);
    this.anyPressed = true;
  }
  release(a: Action) {
    this.down.delete(a);
  }
  hit(a: Action) {
    return this.pressed.has(a);
  }
  held(a: Action) {
    return this.down.has(a);
  }
  endFrame() {
    this.pressed.clear();
    this.anyPressed = false;
    this.pointer.clicked = false;
  }
  clear() {
    this.down.clear();
    this.pressed.clear();
    this.pointer.clicked = false;
  }
}
