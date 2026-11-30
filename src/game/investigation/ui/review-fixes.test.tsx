/**
 * Regression tests for the v4 review findings on the investigation UI:
 * the seminar's move labels (M1), finding the seminar and transfer (M2), text
 * size (M3), raw region ids, self-contradicting source notes, the case
 * report's name, grades and spacing, wrong-thread hints, and truncation.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import type { ComponentType } from 'react';
import type { Game } from '../../Game';
import { freshSave, gradeOf } from '../../state/save';
import { getOverlay, type ModuleOverlayProps } from '../../ui/registry';
import { getController, registerQuest, resetSessions } from '../session';
import { INVESTIGATIONS } from '../index';
import { FIXTURE } from './fixture';
import { advanceCase } from './Dev';
import { CalibrationSummary } from './Judge';
import { SECTIONS } from './common';
import { stageOpen } from './store';
import { LINK_TYPES, MOVE_META, SOME_REGION, WRONG_LINK_HINT, authenticityNote, moveExplained, regionName, sentence, wrongLinkHint } from './meta';
import './index';

function mockGame(): Game {
  const save = freshSave();
  save.settings.reduceMotion = true;
  return { save, persist: vi.fn(), toast: vi.fn(), openOverlay: vi.fn(), closeOverlay: vi.fn() } as unknown as Game;
}

let game: Game;
let done: ReturnType<typeof vi.fn>;
const Q = FIXTURE.id;

function show(id: string, props: Record<string, unknown> = {}, quest = Q) {
  const M = getOverlay(id) as ComponentType<ModuleOverlayProps>;
  return render(<M game={game} done={done} props={{ quest, ...props }} />);
}

const tabNames = () => within(screen.getByRole('navigation', { name: 'Case file' })).getAllByRole('button').map((b) => b.getAttribute('aria-label'));

beforeAll(() => {
  HTMLCanvasElement.prototype.getContext = (() => null) as never;
});

beforeEach(() => {
  cleanup();
  resetSessions();
  registerQuest(FIXTURE);
  game = mockGame();
  done = vi.fn();
});

/* ------------------------------------ M1 ----------------------------------- */

describe('the seminar gives nothing away before the player answers (M1)', () => {
  const MOVE_WORDS = new RegExp(`\\b(${Object.values(MOVE_META)
    .map((m) => m.label)
    .join('|')})\\b`, 'i');

  /** Visible text, accessible names and tooltips of every reply button. */
  const choiceText = () =>
    within(screen.getByRole('group', { name: 'Your answer' }))
      .getAllByRole('button')
      .map((b) => [b.textContent, b.getAttribute('aria-label'), b.getAttribute('title'), b.className, ...[...b.querySelectorAll('[title]')].map((x) => x.getAttribute('title'))].join(' '));

  it('shows no move name on the choices, then names and explains the move made', () => {
    show('inv-seminar');
    fireEvent.click(screen.getByRole('button', { name: /Take your seat/ }));
    fireEvent.click(screen.getByRole('button', { name: /A closed coalition kept agents honest/ }));
    for (const t of choiceText()) expect(t).not.toMatch(MOVE_WORDS);
    // the reply text itself is the accessible name, prefixed by nothing that marks it
    const choice = screen.getByRole('button', { name: /Two jobs: letters spread news/ });
    expect(choice.getAttribute('aria-keyshortcuts')).toMatch(/^[1-4]$/);
    fireEvent.click(choice);
    expect(screen.queryByRole('group', { name: 'Your answer' })).toBeNull();
    const reveal = document.querySelector('.cx-inv-move-reveal')!;
    expect(reveal.textContent).toContain('Distinguish');
    expect(reveal.textContent!.replace(/\s+/g, ' ')).toContain(moveExplained('distinguish').replace(/\s+/g, ' '));
  });

  it('answers and opens by number key', () => {
    show('inv-seminar');
    fireEvent.click(screen.getByRole('button', { name: /Take your seat/ }));
    act(() => {
      fireEvent.keyDown(window, { key: '1' });
    });
    expect(getController(game, Q)!.s.seminar).toBeTruthy();
    const first = within(screen.getByRole('group', { name: 'Your answer' })).getAllByRole('button')[0];
    const text = first.querySelector('.cx-move-text')!.textContent;
    act(() => {
      fireEvent.keyDown(window, { key: '1' });
    });
    expect(document.querySelector('.cx-reply-you')!.textContent).toContain(text);
  });

  it('marks no opening position: a fixed shuffled order, no move words, equal-height cards', () => {
    const order = () => {
      const { unmount } = show('inv-seminar');
      fireEvent.click(screen.getByRole('button', { name: /Take your seat/ }));
      const ps = within(screen.getByRole('group', { name: 'Positions' })).getAllByRole('button');
      const texts = ps.map((b) => b.textContent);
      for (const b of ps) {
        expect(b.className).toBe('cx-placard');
        expect([b.textContent, b.getAttribute('aria-label'), b.getAttribute('title')].join(' ')).not.toMatch(/defensible|best|recommended/i);
      }
      unmount();
      return texts;
    };
    expect(order()).toEqual(order());
    const css = readFileSync(resolve(__dirname, 'investigation.css'), 'utf8');
    expect(css).toMatch(/\.cx-placards \{[^}]*grid-auto-rows: 1fr/);
  });

  it('every authored seminar renders its choices without a move name', () => {
    for (const q of INVESTIGATIONS) {
      cleanup();
      resetSessions();
      game = mockGame();
      getController(game, q.id)!.startSeminar(q.seminar.positions[0].id);
      show('inv-seminar', {}, q.id);
      for (const t of choiceText()) expect(t, q.id).not.toMatch(MOVE_WORDS);
    }
  });
});

/* ------------------------------------ M2 ----------------------------------- */

describe('the seminar and the transfer task can be found (M2)', () => {
  it('shows the Seminar tab once the evidence goals are done, the Transfer tab once the seminar is', () => {
    const ctl = getController(game, Q)!;
    const { unmount } = show('inv-journal');
    expect(tabNames()).not.toContain('Seminar');
    expect(tabNames()).not.toContain('Transfer');
    unmount();

    advanceCase(game, FIXTURE, 'solve');
    expect(stageOpen(ctl, 'seminar')).toBe(true);
    expect(stageOpen(ctl, 'transfer')).toBe(false);
    const j = show('inv-journal');
    expect(tabNames()).toContain('Seminar');
    expect(tabNames()).not.toContain('Transfer');
    // the current lead says where to go, and takes you there
    const lead = document.querySelector('.cx-goals li.next')!;
    expect(lead.textContent).toMatch(/Open the Seminar tab above \(or visit the seminar alcove in the Archive\)/);
    fireEvent.click(within(lead as HTMLElement).getByRole('button', { name: 'Go to the seminar' }));
    expect(game.openOverlay).toHaveBeenCalledWith({ kind: 'module', id: 'inv-seminar', props: { quest: Q } });
    j.unmount();

    ctl.startSeminar('pos-mixed');
    FIXTURE.seminar.rounds.forEach((_, r) => ctl.respond(r, 0));
    show('inv-journal');
    expect(tabNames()).toContain('Transfer');
    expect(document.querySelector('.cx-goals li.next')!.textContent).toMatch(/Open the Transfer tab above/);
  });

  it('warns, without blocking, when the seminar is opened before the evidence', () => {
    show('inv-seminar');
    expect(screen.getByRole('note').textContent).toMatch(/lines of inquiry are still open/);
    expect(screen.getByRole('button', { name: /Take your seat/ })).toBeEnabled();
  });

  it('the seminar tab condition matches stageOpen for every authored case', () => {
    const sem = SECTIONS.find((s) => s.id === 'inv-seminar')!;
    for (const q of INVESTIGATIONS) {
      const ctl = getController(game, q.id)!;
      expect(sem.when!(ctl), q.id).toBe(false);
      advanceCase(game, q, 'solve');
      // every case's seminar goal follows its evidence goals, so solving opens it
      expect(sem.when!(ctl), q.id).toBe(stageOpen(ctl, 'seminar'));
    }
  });
});

/* ------------------------------------ M3 ----------------------------------- */

describe('text size reaches the investigation UI (M3)', () => {
  const css = readFileSync(resolve(__dirname, 'investigation.css'), 'utf8');
  it('scales every root font size by --cx-text-scale', () => {
    const roots = [...css.matchAll(/(\.cx-inv(?:\[data-readable\])?|\.cx-readable \.cx-inv)\s*\{([^}]*)\}/g)];
    const sized = roots.filter((m) => /font-size/.test(m[2]));
    expect(sized.length).toBeGreaterThanOrEqual(4);
    for (const m of sized) expect(m[2]).toMatch(/font-size:\s*calc\([\d.]+rem \* var\(--cx-text-scale, 1\)\)/);
  });
  it('sizes no text in pixels or rem elsewhere, so everything follows the root', () => {
    const fixed = [...css.matchAll(/font-size:\s*([^;]+);/g)].map((m) => m[1]).filter((v) => /px|rem/.test(v) && !/--cx-text-scale/.test(v));
    expect(fixed).toEqual([]);
  });
});

/* --------------------------------- minor 5 --------------------------------- */

describe('region names never print a raw id', () => {
  it('humanises ids, with proper names where needed', () => {
    expect(regionName('region-gallery')).toBe('the gallery');
    expect(regionName('region-enclosure-d')).toBe('Enclosure D');
    expect(regionName('region-han-annex')).toBe('the Han annex');
    expect(regionName('kew')).toBe('Kew');
    expect(regionName('warehouse')).toBe('the warehouse');
    expect(regionName('spiceMarket')).toBe('the spice market');
    expect(regionName('r-fx-quay')).toBe('the quay');
    expect(regionName('x7-2')).toBe(SOME_REGION);
    expect(regionName('')).toBe(SOME_REGION);
  });
  it('reads well for every region in every authored case', () => {
    for (const q of INVESTIGATIONS) {
      const ids = [...(q.sketchRegions || []), ...q.breakthroughs.flatMap((b) => b.resolves || [])];
      for (const id of ids) {
        const n = regionName(id);
        expect(n, id).not.toMatch(/[-_]|\bregion\b|\d/);
        expect(n, id).toMatch(/^(the [A-Za-z]|[A-Z]|another part)/);
      }
    }
  });
  it('the breakthrough moment says the region in words', () => {
    const ctl = getController(game, Q)!;
    ctl.learn(['s-fx-seal', 's-fx-tally']);
    ctl.link('s-fx-seal', 'h-fx-theft', 'undermines');
    show('inv-board');
    act(() => {
      ctl.link('s-fx-tally', 's-fx-seal', 'corroborates');
    });
    expect(within(screen.getByRole('alertdialog')).getByText(/the warehouse returns to full colour/)).toBeInTheDocument();
  });
});

/* --------------------------------- minor 6 --------------------------------- */

describe('source notes never contradict themselves or double their full stops', () => {
  it('an English original is quoted in the original English', () => {
    const n = authenticityNote({ authenticity: 'authentic-verbatim', translation: 'Original English text of the abstract (no translation).' });
    expect(n).toBe('A real document, quoted in the original English.');
  });
  it('a translation is named as one; a paraphrase note is not called a translation', () => {
    expect(authenticityNote({ authenticity: 'authentic-verbatim', translation: 'J. F. P. Hopkins (1981), pp. 269–273' })).toBe('A real document, quoted in translation. Translation: J. F. P. Hopkins (1981), pp. 269–273.');
    const p = authenticityNote({ authenticity: 'authentic-paraphrase', translation: 'Paraphrase of the published abstract.' });
    expect(p).toBe('A real document, paraphrased rather than quoted. Note on the text: Paraphrase of the published abstract.');
  });
  it('ends every sentence once', () => {
    expect(sentence('Done..')).toBe('Done.');
    expect(sentence('Done')).toBe('Done.');
    expect(sentence('Wait...')).toBe('Wait...');
    expect(sentence('He said “so.”')).toBe('He said “so.”');
  });
  it('holds for every source in every authored case', () => {
    for (const q of [FIXTURE, ...INVESTIGATIONS]) {
      for (const s of [...q.sources, q.transfer.source]) {
        const n = authenticityNote(s);
        expect(n, s.id).not.toMatch(/(?<!\.)\.\.(?!\.)/);
        expect(n, s.id).not.toMatch(/in translation.*no translation|no translation.*in translation/i);
        if (s.authenticity === 'composite') expect(n, s.id).toMatch(/composite teaching document/);
      }
    }
  });
  it('the source overlay shows the composed note', () => {
    show('inv-source', { source: 's-fx-letter' });
    const note = document.querySelector('.cx-auth p')!.textContent!;
    expect(note).not.toMatch(/\.\./);
  });
});

/* --------------------------------- minor 7 --------------------------------- */

describe('the case report', () => {
  const finish = () => {
    const ctl = getController(game, Q)!;
    advanceCase(game, FIXTURE, 'solve');
    ctl.startSeminar('pos-mixed');
    FIXTURE.seminar.rounds.forEach((_, r) => ctl.respond(r, 0));
    FIXTURE.transfer.judgements.forEach((j) => ctl.setTransferCertainty(j.id, j.accept[0]));
    ctl.setTransferStep(FIXTURE.transfer.nextStep.findIndex((s) => s.best));
    return ctl;
  };

  it('names the reader who signed the register', () => {
    game.save.ext = { ...(game.save.ext || {}), story: { name: 'Ada Ferreira' } };
    finish();
    show('inv-report');
    expect(screen.getByText('Ada Ferreira')).toBeInTheDocument();
    expect(screen.queryByText('New reader of the Archive')).toBeNull();
  });

  it('falls back politely when no name was signed', () => {
    finish();
    show('inv-report');
    expect(screen.getByText('New reader of the Archive')).toBeInTheDocument();
  });

  it('grades every row on one scale, shows the graded percentage, and separates text from controls', () => {
    const ctl = finish();
    show('inv-report');
    const r = ctl.report();
    const rows = [...document.querySelectorAll('.cx-memo-rows > li')];
    const scores = [r.deductions, r.calibration, r.seminar, r.transfer, r.boardPrecision];
    rows.forEach((li, k) => {
      expect(li.querySelector('.cx-margin-grade')!.textContent).toBe(gradeOf(scores[k]));
      expect(li.querySelector('.cx-inv-grade-pct')!.textContent).toBe(`${Math.round(scores[k] * 100)}%`);
      expect(li.textContent).toMatch(/Grade: [A-D|–], \d+%/);
    });
    const cal = rows[1].textContent!;
    expect(cal).toMatch(/no less\. review/);
    expect(screen.getByRole('button', { name: 'Review the conclusions' })).toBeInTheDocument();
  });

  it('calibration words follow the same letters', () => {
    render(<CalibrationSummary offs={[0, 0, 1]} score={0.83} />);
    expect(screen.getByText('Well judged')).toBeInTheDocument();
    expect(screen.getByText(/grade B/)).toBeInTheDocument();
    expect(gradeOf(0.83)).toBe('B');
  });
});

/* --------------------------------- minor 13 -------------------------------- */

describe('wrong threads come with a hint, never the answer', () => {
  it('gives a hint by link type, and a sharper one for two sources by one author', () => {
    for (const t of LINK_TYPES) expect(wrongLinkHint(t)).toBe(WRONG_LINK_HINT[t]);
    expect(WRONG_LINK_HINT.corroborates).toMatch(/independent witnesses/);
    expect(wrongLinkHint('corroborates', { creator: 'A. Writer' }, { creator: 'a. writer ' })).toMatch(/same author/);
    for (const t of LINK_TYPES) expect(WRONG_LINK_HINT[t].length).toBeLessThan(130);
  });

  it('shows the hint on the board when a thread fails', () => {
    getController(game, Q)!.learn(['s-fx-seal']);
    const { container } = show('inv-board');
    const main = (id: string) => container.querySelector(`[data-card="${id}"] .cx-inv-card-main`) as HTMLElement;
    fireEvent.click(main('s-fx-seal'));
    fireEvent.click(main('h-fx-water'));
    const picker = screen.getByRole('dialog', { name: /How are these two related/ });
    fireEvent.click(within(picker).getByRole('button', { name: /Explains/ }));
    expect(screen.getByText(/No clear connection/)).toBeInTheDocument();
    expect(screen.getByText(WRONG_LINK_HINT.explains, { selector: '.cx-board-why' })).toBeInTheDocument();
  });
});

/* --------------------------------- minor 9 --------------------------------- */

describe('long headings can always be read whole', () => {
  it('puts the full kicker and title in a tooltip, and lets them wrap', () => {
    show('inv-source', { source: 's-fx-letter' });
    const kicker = document.querySelector('.cx-inv-plate .cx-inv-kicker')!;
    const title = document.querySelector('.cx-inv-title')!;
    expect(kicker.getAttribute('title')).toBe(kicker.textContent);
    expect(title.getAttribute('title')).toBe(title.textContent);
    const css = readFileSync(resolve(__dirname, 'investigation.css'), 'utf8');
    const rule = css.match(/\.cx-inv-plate \.cx-inv-kicker \{([^}]*)\}/)![1];
    expect(rule).not.toMatch(/white-space:\s*nowrap/);
    expect(rule).toMatch(/line-clamp: 2/);
  });
});
