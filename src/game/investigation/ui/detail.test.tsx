import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import type { ComponentType } from 'react';
import type { Game } from '../../Game';
import { freshSave } from '../../state/save';
import { getOverlay, type ModuleOverlayProps } from '../../ui/registry';
import { getController, resetSessions } from '../session';
import { INVESTIGATIONS } from '../index';
import './index';

function mockGame(density: 'calm' | 'detailed'): Game {
  const save = freshSave();
  save.settings.reduceMotion = true;
  save.settings.density = density;
  return { save, persist: vi.fn(), toast: vi.fn(), openOverlay: vi.fn(), closeOverlay: vi.fn() } as unknown as Game;
}

beforeAll(() => {
  HTMLCanvasElement.prototype.getContext = (() => null) as never;
});
beforeEach(() => {
  cleanup();
  resetSessions();
});

describe('Settings → Academic detail', () => {
  const q = INVESTIGATIONS.find((x) => x.sources.some((s) => (s.claims || []).length))!;
  const src = q.sources.find((s) => (s.claims || []).length)!;
  const show = (density: 'calm' | 'detailed') => {
    const game = mockGame(density);
    getController(game, q.id)!.learn([src.id]);
    const M = getOverlay('inv-source') as ComponentType<ModuleOverlayProps>;
    return render(<M game={game} done={vi.fn()} props={{ quest: q.id, source: src.id }} />);
  };

  it('shows the claims a source rests on, open when detail is "everywhere"', () => {
    const { container } = show('detailed');
    const d = container.querySelector('details.cx-srcclaims') as HTMLDetailsElement;
    expect(d).toBeTruthy();
    expect(d.open).toBe(true);
    expect(d.querySelectorAll('.cx-claim').length).toBe(src.claims!.filter((id) => q.claims.some((c) => c.id === id)).length);
  });

  it('keeps them on request (closed) when detail is "calm"', () => {
    const { container } = show('calm');
    const d = container.querySelector('details.cx-srcclaims') as HTMLDetailsElement;
    expect(d).toBeTruthy();
    expect(d.open).toBe(false);
  });
});
