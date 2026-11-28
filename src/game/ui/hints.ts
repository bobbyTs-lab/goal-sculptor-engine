import type { SkillId } from '../content/types';

/** A procedural nudge for each skill: how an expert would approach the item, never the answer. */
export const SKILL_HINTS: Record<SkillId, string> = {
  chronology: 'Ask what event the date actually measures, and whether it is a minimum, a maximum or a range.',
  evidence: 'Prefer the answer whose claim is no bigger than the evidence: what does the object show, and what can it not show?',
  sourcing: 'Before judging the content, ask who made it, when, for whom and why, and what they gained by saying it.',
  contextualization: 'Put the text back in its own world: what was thinkable, sayable and at stake then, not now?',
  corroboration: 'Look for independent accounts. Agreement between sources with different motives counts for most.',
  'close-reading': 'Read the exact words: genre, translation, loaded terms, and anything that could not have been written then.',
  causation: 'Separate long-term conditions from short-term triggers and from chance, and beware single-cause stories.',
  perspective: 'Ask whose voice this is, who is missing, and how the event looked from the other side.',
  comparison: 'Compare like with like, at the same scale, and look for connections as well as contrasts.',
  historiography: 'Ask who argued this, when, on what evidence, and what the argument was reacting against.',
  ethics: "Explain before you judge; then judge by standards you can defend, aware of your own time's blind spots.",
  argument: 'The strongest answer is specific, contestable and backed by evidence, and it meets the best objection.',
};
