/**
 * Plays a Scene, free of rendering. The overlay drives it; tests walk it.
 */
import { applyEffects, holds, type EvalCtx } from './state';
import type { Choice, Line, Scene, SettingId, SpeakerId, Weather } from './types';

interface Frame {
  lines: Line[];
  i: number;
}

export class SceneRunner {
  readonly scene: Scene;
  readonly ctx: EvalCtx;
  private stack: Frame[];
  line: Line | null = null;
  done = false;
  setting: SettingId;
  weather: Weather;
  stage: SpeakerId[];
  /** Notes added since the last call to takeNotes(). */
  private fresh: string[] = [];
  /** Lines landed on, for tests and the backlog. */
  steps = 0;

  constructor(scene: Scene, ctx: EvalCtx) {
    this.scene = scene;
    // `did` without an age reads this scene's chapter; the state object stays shared.
    this.ctx = ctx.age === undefined && scene.age !== undefined ? { ...ctx, age: scene.age } : ctx;
    this.setting = scene.setting;
    this.weather = scene.weather;
    this.stage = [...scene.stage];
    this.stack = [{ lines: scene.lines, i: 0 }];
    this.settle();
  }

  /** Choices on offer at the current line. */
  choices(): Choice[] {
    if (!this.line?.choices) return [];
    return this.line.choices.filter((c) => holds(c.if, this.ctx));
  }

  /** Does the current line wait for a choice? */
  waiting(): boolean {
    return this.choices().length > 0;
  }

  takeNotes(): string[] {
    const n = this.fresh;
    this.fresh = [];
    return n;
  }

  /** Move past the current line. Ignored while a choice is waiting. */
  advance() {
    if (this.done || !this.line || this.waiting()) return;
    if (this.line.goto) {
      this.jump(this.line.goto);
      return;
    }
    this.stack[this.stack.length - 1].i++;
    this.settle();
  }

  /** Pick one of choices() by index. */
  choose(k: number) {
    const c = this.choices()[k];
    if (!c) return;
    this.fresh.push(...applyEffects(this.ctx.state, c));
    // continuation first, then the reply on top of it
    if (c.end) this.stack = [];
    else if (c.goto) this.stack = [{ lines: this.scene.lines, i: this.labelIndex(c.goto) }];
    else this.stack[this.stack.length - 1].i++;
    if (c.then?.length) this.stack.push({ lines: c.then, i: 0 });
    this.settle();
  }

  private labelIndex(label: string): number {
    const i = this.scene.lines.findIndex((l) => l.label === label);
    if (i < 0) throw new Error(`Scene ${this.scene.id}: no label "${label}"`);
    return i;
  }

  private jump(label: string) {
    this.stack = [{ lines: this.scene.lines, i: this.labelIndex(label) }];
    this.settle();
  }

  private settle() {
    for (let guard = 0; guard < 10000; guard++) {
      const top = this.stack[this.stack.length - 1];
      if (!top) {
        this.line = null;
        this.done = true;
        return;
      }
      if (top.i >= top.lines.length) {
        this.stack.pop();
        continue;
      }
      const l = top.lines[top.i];
      if (!holds(l.if, this.ctx)) {
        top.i++;
        continue;
      }
      this.line = l;
      this.steps++;
      if (l.setting) this.setting = l.setting;
      if (l.weather) this.weather = l.weather;
      if (l.stage) this.stage = [...l.stage];
      this.fresh.push(...applyEffects(this.ctx.state, l));
      return;
    }
    throw new Error(`Scene ${this.scene.id}: runaway`);
  }
}

/** Replace {name} with the reader's name and {f:key} with a flag's value (0 when unset). */
export function fmt(text: string, name: string, flags: Record<string, unknown> = {}): string {
  return text.replace(/\{name\}/g, name).replace(/\{f:([\w-]+)\}/g, (_, k) => String(flags[k] ?? 0));
}
