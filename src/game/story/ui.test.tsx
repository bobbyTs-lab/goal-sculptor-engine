import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import type { Game } from '../Game';
import { freshSave } from '../state/save';
import { getOverlay } from '../ui/registry';
import './index';
import { openStory, setTierSource, storyState } from './index';
import { THREAD_NOTES } from './notes';

beforeAll(() => {
  // jsdom has no canvas; portraits and backdrops fall back to empty images
  HTMLCanvasElement.prototype.getContext = (() => null) as unknown as HTMLCanvasElement['getContext'];
});

function fakeGame() {
  const save = freshSave();
  save.settings.reduceMotion = true;
  return { save, persist: vi.fn(), openOverlay: vi.fn(), afterOverlay: null } as unknown as Game & {
    persist: ReturnType<typeof vi.fn>;
    openOverlay: ReturnType<typeof vi.fn>;
  };
}

const Scene = () => getOverlay('story-scene')!;

/** Drive a scene to its end: sign, choose the first option, skip otherwise. */
function playThrough(done: ReturnType<typeof vi.fn>) {
  for (let i = 0; i < 200 && !done.mock.calls.length; i++) {
    const input = document.querySelector<HTMLInputElement>('#cx-story-name');
    if (input) {
      fireEvent.change(input, { target: { value: 'Ada' } });
      fireEvent.click(screen.getByRole('button', { name: 'Sign the register' }));
      continue;
    }
    const choice = document.querySelector<HTMLButtonElement>('.cx-story-choices button');
    if (choice) {
      fireEvent.click(choice);
      continue;
    }
    fireEvent.keyDown(window, { key: 'Enter' });
  }
}

describe('story-scene overlay', () => {
  it('registers its three overlays', () => {
    for (const id of ['story-scene', 'atlas-notes', 'chapters']) expect(getOverlay(id)).toBeDefined();
  });

  it('plays the prologue: register, choices, notes, and commits on the last line', () => {
    const g = fakeGame();
    const done = vi.fn();
    const S = Scene();
    render(<S game={g} done={done} props={{ scene: 'prologue' }} />);
    expect(screen.getByRole('dialog', { name: /Prologue: The Unfinished Atlas/ })).toBeInTheDocument();
    expect(screen.getAllByText(/Rain on the high windows/).length).toBeGreaterThan(0);
    playThrough(done);
    expect(done).toHaveBeenCalledWith(true);
    const st = storyState(g);
    expect(st.name).toBe('Ada');
    expect(st.flags.open).toBe('contents');
    expect(st.flags.race).toBe('accepted');
    expect(st.flags.noteTo).toBe('abara');
    expect(st.notes['n0-finish']).toBeTruthy();
    expect(st.seen.prologue).toBeTruthy();
    expect(g.persist).toHaveBeenCalled();
  });

  it('never lets a hotkey type into the register, and lets the reader type normally', () => {
    const g = fakeGame();
    const S = Scene();
    render(<S game={g} done={vi.fn()} props={{ scene: 'prologue' }} />);
    // S skips to the register; the keystroke is consumed, so it cannot land in the field it reveals
    expect(fireEvent.keyDown(window, { key: 's' })).toBe(false);
    const input = document.querySelector<HTMLInputElement>('#cx-story-name')!;
    expect(input).not.toBeNull();
    expect(input.value).toBe('');
    expect(document.activeElement).toBe(input);
    const skip = screen.getByRole('button', { name: 'Skip is unavailable until you sign the register' });
    expect(skip).toBeDisabled();
    // S hammered or held straight after skipping is still skipping, so it is swallowed
    const now = vi.spyOn(Date, 'now');
    let t = Date.now();
    now.mockImplementation(() => t);
    expect(fireEvent.keyDown(input, { key: 's' })).toBe(false);
    t += 1000;
    expect(fireEvent.keyDown(input, { key: 's', repeat: true })).toBe(false);
    // a pause later, S types as usual; a held key that began outside the field does not repeat into it
    t += 2000;
    expect(fireEvent.keyDown(input, { key: 's' })).toBe(true);
    expect(fireEvent.keyDown(input, { key: 's', repeat: true })).toBe(true);
    expect(fireEvent.keyDown(input, { key: 'a', repeat: true })).toBe(false);
    expect(fireEvent.keyDown(input, { key: 'a' })).toBe(true);
    now.mockRestore();
    // letters that are hotkeys elsewhere (L for the log, Z to advance) do nothing while typing
    fireEvent.keyDown(input, { key: 'l' });
    fireEvent.keyDown(input, { key: 'z' });
    expect(screen.queryByRole('dialog', { name: 'Conversation log' })).toBeNull();
    expect(document.querySelector('#cx-story-name')).not.toBeNull();
    fireEvent.change(input, { target: { value: 'Sasha' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign the register' }));
    expect(screen.getAllByText(/Sasha\. Good\./).length).toBeGreaterThan(0);
  });

  it('commits nothing when the reader leaves half-way', () => {
    const g = fakeGame();
    const done = vi.fn();
    const S = Scene();
    render(<S game={g} done={done} props={{ scene: 'after-age-1' }} />);
    for (let i = 0; i < 20 && !document.querySelector('.cx-story-choices button'); i++) fireEvent.keyDown(window, { key: 'Enter' });
    fireEvent.click(document.querySelector('.cx-story-choices button')!);
    fireEvent.click(screen.getByRole('button', { name: 'Leave this scene for now' }));
    expect(done).toHaveBeenCalledWith(false);
    expect(storyState(g).flags.ch1).toBeUndefined();
    expect(storyState(g).seen['after-age-1']).toBeUndefined();
  });

  it('replays without rewriting the reader\'s choices', () => {
    const g = fakeGame();
    storyState(g).flags.race = 'declined';
    const done = vi.fn();
    const S = Scene();
    render(<S game={g} done={done} props={{ scene: 'prologue', replay: true }} />);
    playThrough(done);
    expect(done).toHaveBeenCalledWith(true);
    expect(storyState(g).flags.race).toBe('declined');
    expect(storyState(g).seen.prologue).toBeUndefined();
  });

  it('opens the backlog with L and labels speakers in text', () => {
    const g = fakeGame();
    const S = Scene();
    render(<S game={g} done={vi.fn()} props={{ scene: 'before-age-1' }} />);
    fireEvent.keyDown(window, { key: 'Enter' });
    fireEvent.keyDown(window, { key: 'l' });
    const log = screen.getByRole('dialog', { name: 'Conversation log' });
    expect(log.textContent).toMatch(/Sato:/);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: 'Conversation log' })).toBeNull();
  });

  it('offers insight choices only at a higher tier, and marks them', () => {
    setTierSource(() => 2);
    const g = fakeGame();
    const S = Scene();
    render(<S game={g} done={vi.fn()} props={{ scene: 'before-age-3' }} />);
    for (let i = 0; i < 20 && !document.querySelector('.cx-story-choices button'); i++) fireEvent.keyDown(window, { key: 'Enter' });
    expect(document.querySelectorAll('.cx-story-choices button')).toHaveLength(3);
    expect(screen.getByText('insight')).toBeInTheDocument();
    setTierSource(null);
  });

  it('shows a gentle message for an unknown scene', () => {
    const done = vi.fn();
    const S = Scene();
    render(<S game={fakeGame()} done={done} props={{ scene: 'nope' }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(done).toHaveBeenCalledWith(false);
  });
});

describe('openStory', () => {
  it('opens an unseen scene once, and otherwise calls straight through', () => {
    const g = fakeGame();
    const then = vi.fn();
    expect(openStory(g, 'before-age-2', then)).toBe(true);
    expect(g.openOverlay).toHaveBeenCalledWith({ kind: 'module', id: 'story-scene', props: { scene: 'before-age-2' } });
    act(() => (g.afterOverlay as (ok: boolean) => void)(true));
    expect(then).toHaveBeenCalledWith(true);
    storyState(g).seen['before-age-2'] = 1;
    const then2 = vi.fn();
    expect(openStory(g, 'before-age-2', then2)).toBe(false);
    expect(then2).toHaveBeenCalledWith(false);
    expect(openStory(g, 'nothing', then2)).toBe(false);
  });
});

describe('atlas-notes overlay', () => {
  it('shows found notes, placeholders, and the thread once enough is found', () => {
    const g = fakeGame();
    const st = storyState(g);
    st.notes['n0-flyleaf'] = 1;
    for (const n of THREAD_NOTES.slice(0, 5)) st.notes[n.id] = 1;
    const N = getOverlay('atlas-notes')!;
    render(<N game={g} done={vi.fn()} props={{ chapter: 0 }} />);
    expect(screen.getByText(/I am sorry about the handwriting/)).toBeInTheDocument();
    expect(screen.getAllByText(/rewards a closer look|have not reached/).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: /Her shorthand, in order/ }));
    expect(screen.getByText(/made the tea too strong/)).toBeInTheDocument();
  });

  it('deciphers shorthand on opening once the tier allows', () => {
    setTierSource(() => 1);
    const g = fakeGame();
    storyState(g).seen['after-age-1'] = 1;
    const N = getOverlay('atlas-notes')!;
    render(<N game={g} done={vi.fn()} props={{ chapter: 1 }} />);
    expect(screen.getByText(/Your eye has sharpened/)).toBeInTheDocument();
    expect(storyState(g).notes['n1-d']).toBeTruthy();
    setTierSource(null);
  });
});

describe('chapters overlay', () => {
  it('recaps what has been seen and replays it', () => {
    const g = fakeGame();
    const st = storyState(g);
    st.seen.prologue = 1;
    st.rel.vance = 3;
    const C = getOverlay('chapters')!;
    render(<C game={g} done={vi.fn()} />);
    expect(screen.getAllByText(/You signed the register/).length).toBeGreaterThan(0);
    expect(screen.getByText('warm')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Replay The Unfinished Atlas' }));
    expect(g.openOverlay).toHaveBeenCalledWith({ kind: 'module', id: 'story-scene', props: { scene: 'prologue', replay: true } });
  });
});
