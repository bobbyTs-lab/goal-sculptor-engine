import { useEffect, useState } from 'react';

/**
 * Optional Claude-powered tutoring (Ask Minerva, written-argument feedback,
 * the Viva's oral examination). Available only inside the claude.ai viewer
 * with the `sample` capability; everywhere else these features stay hidden
 * and the game falls back to its built-in questions.
 */

export type Turn = { role: 'user' | 'assistant'; content: string };
export interface SampleOptions {
  onText?: (u: { text: string; delta: string }) => void;
  signal?: AbortSignal;
  modelTier?: 'default' | 'complex' | 'quick';
  cache?: boolean;
}
export type SampleFn = ((input: string | Turn[], opts?: SampleOptions) => Promise<{ text: string; truncated: boolean }>) & {
  json: <T = unknown>(input: string | Turn[], opts?: SampleOptions) => Promise<T>;
};

type ClaudeWindow = Window & { claude?: { use(name: string): Promise<unknown> } };

let pending: Promise<SampleFn | null> | null = null;
let blocked = false;

export function getSample(): Promise<SampleFn | null> {
  if (blocked) return Promise.resolve(null);
  if (!pending) {
    const w = window as ClaudeWindow;
    pending = w.claude?.use ? (w.claude.use('sample') as Promise<SampleFn | null>).catch(() => null) : Promise.resolve(null);
  }
  return pending;
}

/** null while checking, then the sample function or false when unavailable. */
export function useSample(): SampleFn | null | false {
  const [s, setS] = useState<SampleFn | null | false>(null);
  useEffect(() => {
    let live = true;
    // A function passed to setState is treated as an updater, so wrap it.
    getSample().then((fn) => live && setS(() => fn || false));
    return () => {
      live = false;
    };
  }, []);
  return s;
}

const PERMANENT = new Set(['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed']);

/** Viewer-facing copy for a failed call; marks the feature unavailable on permanent failures. */
export function aiError(e: unknown): string {
  const code = (e as { code?: string })?.code || 'upstream_error';
  if (code === 'cancelled') return '';
  if (PERMANENT.has(code)) {
    blocked = true;
    return "Minerva's voice isn't available here. The rest of the Archive works as before.";
  }
  if (code === 'rate_limited') return 'Minerva needs a moment. Try again shortly.';
  if (code === 'refused') return 'Minerva would rather not answer that. Try asking it differently.';
  if (code === 'session_expired') return 'Sign in again to hear from Minerva.';
  if (code === 'invalid_json') return 'The examiners lost their thread. Try again.';
  return 'The connection faltered. Try again.';
}

export const MINERVA_RULES = `You are Minerva, the owl of the Archive in CHRONICLE, a world-history game whose aim is to build doctoral-level historical sophistication. Answer as an expert historian and a patient seminar tutor.
Rules:
- Be accurate. Separate established facts, scholarly consensus, live debates and speculation, and say which is which.
- Name historians or works (author, title, year) only when you are confident they are real. Never invent citations or quotations. If unsure, say so plainly.
- Favour historiography: who has argued what, on what evidence, and why interpretations changed.
- Write 120–220 words of plain prose, without markdown headings or bullet lists unless asked.
- End with one probing question the learner could investigate next.`;
