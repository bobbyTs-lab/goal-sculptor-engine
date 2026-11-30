import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import type { ComponentType } from 'react';
import type { Game } from '../../Game';
import { freshSave } from '../../state/save';
import { getOverlay, type ModuleOverlayProps } from '../../ui/registry';
import { getController, onInvestigationEvent, registerQuest, resetSessions } from '../session';
import { FIXTURE } from './fixture';
import { INVESTIGATION_OVERLAYS } from './index';
import { advanceCase } from './Dev';
import { INVESTIGATIONS } from '../index';

function mockGame(): Game {
  const save = freshSave();
  save.settings.reduceMotion = true; // typed text appears at once
  return { save, persist: vi.fn(), toast: vi.fn(), openOverlay: vi.fn(), closeOverlay: vi.fn() } as unknown as Game;
}

let game: Game;
let done: ReturnType<typeof vi.fn>;
const Q = 'fx-light-bale';

function show(id: string, props: Record<string, unknown> = {}) {
  const M = getOverlay(id) as ComponentType<ModuleOverlayProps>;
  expect(M, `overlay ${id} is registered`).toBeTruthy();
  return render(<M game={game} done={done} props={{ quest: Q, ...props }} />);
}

beforeAll(() => {
  // jsdom has no canvas; portraits and art fall back to empty frames.
  HTMLCanvasElement.prototype.getContext = (() => null) as never;
});

beforeEach(() => {
  cleanup();
  resetSessions();
  registerQuest(FIXTURE);
  game = mockGame();
  done = vi.fn();
});

describe('registration', () => {
  it('registers every overlay, and each renders the fixture', () => {
    for (const id of INVESTIGATION_OVERLAYS) {
      const extra = id === 'inv-talk' ? { character: 'p-fx-weigher' } : id === 'inv-source' ? { source: 's-fx-letter' } : {};
      const { unmount } = show(id, extra);
      expect(screen.getAllByRole('dialog').length).toBeGreaterThan(0);
      unmount();
    }
  });

  it('renders every authored investigation without crashing', () => {
    for (const q of INVESTIGATIONS) {
      for (const id of INVESTIGATION_OVERLAYS) {
        const extra = id === 'inv-talk' ? { character: q.characters[0]?.id } : id === 'inv-source' ? { source: q.sources[0]?.id } : {};
        const M = getOverlay(id) as ComponentType<ModuleOverlayProps>;
        const { unmount } = render(<M game={game} done={done} props={{ quest: q.id, ...extra }} />);
        unmount();
      }
    }
  });

  it('shows a polite message for an unknown quest', () => {
    show('inv-board', { quest: 'missing' });
    expect(screen.getByText(/could not be found/)).toBeInTheDocument();
  });

  it('honours readable text and reduced motion', () => {
    game.save.settings.readableFont = true;
    const { container } = show('inv-journal');
    const root = container.querySelector('.cx-inv')!;
    expect(root.hasAttribute('data-readable')).toBe(true);
    expect(root.hasAttribute('data-calm')).toBe(true);
  });
});

describe('inv-talk', () => {
  it('greets, marks unheard topics, and plays a topic', () => {
    show('inv-talk', { character: 'p-fx-weigher' });
    expect(screen.getAllByText(/composite character/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/I wrote down what the scale said/).length).toBeGreaterThan(0);
    const box = screen.getByRole('button', { name: 'Continue' });
    fireEvent.click(box);
    const topic = screen.getByRole('button', { name: /The light bale, not yet heard/ });
    fireEvent.click(topic);
    expect(screen.getAllByText(/nine days after loading/).length).toBeGreaterThan(0);
    const ctl = getController(game, Q)!;
    expect(ctl.knows('s-fx-tally')).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByRole('button', { name: /The light bale, already heard/ })).toBeInTheDocument();
  });

  it('presents evidence: relevant lines, or the shrug', () => {
    getController(game, Q)!.learn(['s-fx-letter', 's-fx-tally']);
    show('inv-talk', { character: 'p-fx-weigher' });
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    fireEvent.click(screen.getByRole('button', { name: /Present evidence/ }));
    fireEvent.click(screen.getByRole('button', { name: /Present The weigher’s tally/ }));
    expect(screen.getAllByText(/That tells me nothing about my scale/).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    fireEvent.click(screen.getByRole('button', { name: /Present evidence/ }));
    fireEvent.click(screen.getByRole('button', { name: /Present The agent’s letter/ }));
    expect(screen.getAllByText(/weighed a wet bale at the landing/).length).toBeGreaterThan(0);
    expect(getController(game, Q)!.knows('k-fx-later-ink')).toBe(true);
  });
});

describe('inv-source', () => {
  it('says plainly that a composite is a composite, and marks probes once asked', () => {
    show('inv-source', { source: 's-fx-tally' });
    expect(screen.getByText(/This is a composite teaching document/)).toBeInTheDocument();
    expect(getController(game, Q)!.knows('s-fx-tally')).toBe(true); // reading it is knowing it
    const q = screen.getByRole('button', { name: /What state was the bale in/ });
    expect(q).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(q);
    expect(q).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/A soaked wrapper dries out/)).toBeInTheDocument();
    expect(getController(game, Q)!.knows('k-fx-damp')).toBe(true);
  });
});

describe('inv-board', () => {
  it('ties a recognised thread by keyboard-style selection and shows why', () => {
    getController(game, Q)!.learn(['s-fx-seal', 's-fx-tally']);
    const { container } = show('inv-board');
    const main = (id: string) => container.querySelector(`[data-card="${id}"] .cx-inv-card-main`) as HTMLElement;
    fireEvent.click(main('s-fx-seal'));
    fireEvent.click(main('h-fx-theft'));
    const picker = screen.getByRole('dialog', { name: /How are these two related/ });
    fireEvent.click(within(picker).getByRole('button', { name: /Undermines/ }));
    expect(screen.getByText(/A whole seal makes opening on the way less likely/, { selector: '.cx-board-why' })).toBeInTheDocument();
    expect(getController(game, Q)!.s.links).toEqual([{ a: 's-fx-seal', b: 'h-fx-theft', type: 'undermines' }]);
  });

  it('rejects an unrecognised thread gently and does not store it', () => {
    getController(game, Q)!.learn(['s-fx-seal']);
    const { container } = show('inv-board');
    const main = (id: string) => container.querySelector(`[data-card="${id}"] .cx-inv-card-main`) as HTMLElement;
    // choosing the hypothesis first still ties evidence → hypothesis
    fireEvent.click(main('h-fx-water'));
    fireEvent.click(main('s-fx-seal'));
    act(() => {
      fireEvent.keyDown(window, { key: '1' });
    });
    expect(screen.getByText(/No clear connection/)).toBeInTheDocument();
    const ctl = getController(game, Q)!;
    expect(ctl.s.links).toHaveLength(0);
    expect(ctl.s.wrongLinks).toBe(1);
  });

  it('celebrates a breakthrough with the sketch-resolves message', () => {
    const ctl = getController(game, Q)!;
    ctl.learn(['s-fx-seal', 's-fx-tally']);
    ctl.link('s-fx-seal', 'h-fx-theft', 'undermines');
    show('inv-board');
    act(() => {
      ctl.link('s-fx-tally', 's-fx-seal', 'corroborates');
    });
    const moment = screen.getByRole('alertdialog');
    expect(within(moment).getByText('Closed all the way')).toBeInTheDocument();
    expect(within(moment).getByText(/The sketch resolves: the warehouse returns to full colour/)).toBeInTheDocument();
  });

  it('pins a card and keeps a note on its uncertainty', () => {
    getController(game, Q)!.learn(['s-fx-letter']);
    const { container } = show('inv-board');
    fireEvent.click(container.querySelector('[data-card="s-fx-letter"] .cx-inv-card-main') as HTMLElement);
    fireEvent.click(screen.getByRole('button', { name: /^Pin The agent’s letter/ }));
    const ui = (game.save.ext!.investigationUi as Record<string, { pos: Record<string, { pinned?: boolean }>; notes: Record<string, string> }>)[Q];
    expect(ui.pos['s-fx-letter'].pinned).toBe(true);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Self-serving?' } });
    expect(ui.notes['s-fx-letter']).toBe('Self-serving?');
  });
});

describe('inv-deduce', () => {
  it('fills blanks and never says which one is wrong', () => {
    const ctl = getController(game, Q)!;
    advanceCase(game, FIXTURE, 'board');
    const { container } = show('inv-deduce');
    const blank = (i: number) => container.querySelector(`[data-blank="${i}"]`) as HTMLElement;
    const token = (id: string) => container.querySelector(`[data-token="${id}"]`) as HTMLElement;
    fireEvent.click(blank(0));
    fireEvent.click(token('k-fx-weigher'));
    fireEvent.click(token('k-fx-landing'));
    fireEvent.click(token('k-fx-water'));
    fireEvent.click(token('k-fx-agent'));
    fireEvent.click(screen.getByRole('button', { name: /Check the deduction/ }));
    expect(screen.getByText('Two or fewer are wrong.')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/blank \d+ is wrong/i);
    fireEvent.click(blank(0));
    fireEvent.click(token('k-fx-agent'));
    fireEvent.click(blank(3));
    fireEvent.click(token('k-fx-weigher'));
    fireEvent.click(screen.getByRole('button', { name: /Check the deduction/ }));
    expect(ctl.s.solved).toContain('d-fx-weight');
    expect(screen.getByText('Solved')).toBeInTheDocument();
  });

  it('refuses a clue of the wrong kind, and says why', () => {
    advanceCase(game, FIXTURE, 'board');
    const { container } = show('inv-deduce');
    fireEvent.click(container.querySelector('[data-blank="0"]') as HTMLElement);
    fireEvent.click(container.querySelector('[data-token="k-fx-water"]') as HTMLElement);
    expect(screen.getByText(/That blank wants a person, not a cause/)).toBeInTheDocument();
  });
});

describe('inv-deduce across deductions', () => {
  it('switching to a deduction with fewer blanks while a blank is chosen does not crash', () => {
    // a real investigation whose deductions have different numbers of blanks
    const q = INVESTIGATIONS.find((x) => new Set(x.deductions.map((d) => d.blanks.length)).size > 1)!;
    expect(q, 'an investigation with uneven deductions').toBeTruthy();
    advanceCase(game, q, 'board');
    const ctl = getController(game, q.id)!;
    // open every deduction (as a player who has found everything would)
    for (const d of q.deductions) ctl.learn([...(d.requires || []), ...d.blanks.flatMap((b) => b.accept)]);
    const avail = ctl.deductionsAvailable();
    const big = avail.reduce((a, d, i) => (d.blanks.length > avail[a].blanks.length ? i : a), 0);
    const small = avail.reduce((a, d, i) => (d.blanks.length < avail[a].blanks.length ? i : a), 0);
    const { container } = render(
      (() => {
        const M = getOverlay('inv-deduce') as ComponentType<ModuleOverlayProps>;
        return <M game={game} done={done} props={{ quest: q.id }} />;
      })(),
    );
    const tabs = () => container.querySelectorAll<HTMLElement>('.cx-ded-tab');
    expect(avail.length, `${q.id} deductions available`).toBeGreaterThan(1);
    expect(tabs().length, 'one tab per available deduction').toBe(avail.length);
    fireEvent.click(tabs()[big]);
    const last = avail[big].blanks.length - 1;
    fireEvent.click(container.querySelector(`[data-blank="${last}"]`) as HTMLElement);
    expect(() => fireEvent.click(tabs()[small])).not.toThrow();
    expect(container.querySelector('.cx-ded-tab.on')).toBe(tabs()[small]);
  });
});

describe('inv-judge', () => {
  it('locks conclusions on commit and shows calibration with reasons', () => {
    show('inv-judge');
    const groups = screen.getAllByRole('radiogroup');
    fireEvent.click(within(groups[0]).getByLabelText(/Established/));
    fireEvent.click(within(groups[1]).getByLabelText(/Plausible/));
    fireEvent.click(within(groups[2]).getByLabelText(/Unsupported by the evidence/));
    fireEvent.click(screen.getByRole('button', { name: /Commit your conclusions/ }));
    expect(screen.getByText('One step over-confident')).toBeInTheDocument();
    expect(screen.getAllByText('Well calibrated')).toHaveLength(2);
    expect(within(groups[0]).getByLabelText(/Plausible/)).toBeDisabled();
  });
});

describe('inv-seminar', () => {
  const reply = (text: RegExp) => screen.getByRole('button', { name: text });
  it('revises the position visibly and never rewards dismissal', () => {
    show('inv-seminar');
    fireEvent.click(screen.getByRole('button', { name: /Take your seat/ }));
    fireEvent.click(screen.getByRole('button', { name: /A closed coalition kept agents honest/ }));
    fireEvent.click(reply(/Two jobs: letters spread news/));
    expect(screen.getByText(/Your position shifts/)).toBeInTheDocument();
    expect(document.querySelector('.cx-pos-current')!.textContent).toMatch(/Several props worked together/);
    expect(document.querySelector('.cx-pos-trail s')!.textContent).toMatch(/A closed coalition/);
    fireEvent.click(screen.getByRole('button', { name: /Next objection/ }));
    fireEvent.click(reply(/That is a question for philosophers/));
    expect(screen.getByText('The objection still stands.')).toBeInTheDocument();
    expect(screen.queryByText('The room leans in.')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Next objection/ }));
    fireEvent.click(reply(/Then I will claim less/));
    fireEvent.click(screen.getByRole('button', { name: /Close the seminar/ }));
    expect(screen.getByText('Minutes of the seminar')).toBeInTheDocument();
    expect(screen.getByText(/dismissed an objection instead of answering it/)).toBeInTheDocument();
  });
});

describe('inv-transfer and inv-report', () => {
  it('walks the held-out document to its report, then closes the case', () => {
    const events: string[] = [];
    const off = onInvestigationEvent((e) => events.push(e.type));
    const ctl = getController(game, Q)!;
    show('inv-transfer');
    expect(screen.getByText(/A document you have never seen/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /I have read it/ }));
    const groups = screen.getAllByRole('radiogroup');
    fireEvent.click(within(groups[0]).getByLabelText(/Unsupported by the evidence/));
    fireEvent.click(within(groups[1]).getByLabelText(/Strongly supported/));
    fireEvent.click(within(groups[2]).getByLabelText(/Strongly supported/));
    fireEvent.click(screen.getByRole('button', { name: /Choose the next step/ }));
    fireEvent.click(screen.getByLabelText(/Look for the boat’s own record/));
    fireEvent.click(screen.getByRole('button', { name: /File your judgement/ }));
    expect(ctl.transferReport().stepBest).toBe(true);
    expect(screen.getByText('Finely judged')).toBeInTheDocument();
    cleanup();

    ctl.startSeminar('pos-mixed');
    [0, 1, 2].forEach((r) => ctl.respond(r, 0));
    show('inv-report');
    expect(screen.getByText('Case closed')).toBeInTheDocument();
    expect(screen.getByText('Archived')).toBeInTheDocument();
    expect(screen.getByText(/Water. A tenth of my goods was water/)).toBeInTheDocument();
    expect(ctl.s.finished).toBe(true);
    expect(events).toContain('finished');
    off();
  });
});
