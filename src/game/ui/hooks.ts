import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { hash, rng } from '../engine/rng';

export function useKeys(map: Record<string, (e: KeyboardEvent) => void>, deps: unknown[]) {
  const ref = useRef(map);
  ref.current = map;
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && e.key !== 'Escape' && e.key !== 'Enter') return;
      const fn = ref.current[e.key];
      if (fn) {
        fn(e);
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Deterministic shuffle, seeded by a string. */
export function shuffled<T>(arr: T[], seed: string): T[] {
  const r = rng(hash(seed));
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r.next() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}


/**
 * Props that make a non-button element operable by keyboard as well as by
 * pointer: focusable, announced as a button, activated by Enter or Space.
 */
export function pressable(fn: () => void, pressed?: boolean) {
  return {
    role: 'button' as const,
    tabIndex: 0,
    'aria-pressed': pressed,
    onClick: fn,
    onKeyDown: (e: ReactKeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        fn();
      }
    },
  };
}
