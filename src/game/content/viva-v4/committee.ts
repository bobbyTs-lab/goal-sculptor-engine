import type { Examiner, ExaminerId, Move, StageId } from './types';

/**
 * The committee. All are fictional characters of the Archive (see
 * docs/CHRONICLE-V4.md, "Recurring cast"). They speak in character; nothing
 * they say in the chamber reveals whether an answer was right.
 */
export const COMMITTEE: Record<ExaminerId, Examiner> = {
  provost: {
    id: 'provost',
    name: 'Provost Celestine Abara',
    short: 'Abara',
    school: 'Chair · head of the Council and of the Canon project',
    motto: 'The public deserves one story it can trust.',
    look: { skin: '#8a5a3a', robe: '#3a2a5a', trim: '#ffe08a', hair: '#2a1a10', hat: 'none', prop: 'staff' },
    fictional: true,
  },
  okafor: {
    id: 'okafor',
    name: 'Dr Amara Okafor',
    short: 'Okafor',
    school: 'Economic history: prices, wages, material conditions',
    motto: 'Follow the grain.',
    look: { skin: '#6a4030', robe: '#2f5a3a', trim: '#e8c060', hair: '#1a1418', hat: 'wrap', prop: 'tablet' },
    fictional: true,
  },
  tavernier: {
    id: 'tavernier',
    name: 'Prof. Lucien Tavernier',
    short: 'Tavernier',
    school: 'Institutional and political history',
    motto: 'Institutions outlive their founders. Read them.',
    look: { skin: '#e8c4a0', robe: '#5a1e2a', trim: '#e8dcc0', hair: '#6a5a4a', hat: 'none', prop: 'book', elder: true },
    fictional: true,
  },
  sato: {
    id: 'sato',
    name: 'Dr Hana Sato',
    short: 'Sato',
    school: 'Archaeology, sceptical of texts',
    motto: 'Texts lie. Middens rarely bother.',
    look: { skin: '#e8c49a', robe: '#6a5a3a', trim: '#c8b080', hair: '#1a1418', hat: 'brimmed', prop: 'pick' },
    fictional: true,
  },
  wren: {
    id: 'wren',
    name: 'Tobias Wren',
    short: 'Wren',
    school: 'Method and uncertainty',
    motto: 'How would you know if you were wrong?',
    look: { skin: '#d8b090', robe: '#3a3e4a', trim: '#a8b0c0', hair: '#4a3020', hat: 'none', prop: 'quill' },
    fictional: true,
  },
};

/** Seating, left to right, as seen from the candidate's chair. */
export const SEATING: ExaminerId[] = ['okafor', 'tavernier', 'provost', 'sato', 'wren'];

export interface StageMeta {
  id: StageId;
  numeral: string;
  title: string;
  examiner: ExaminerId;
  /** Skills the stage examines (for diagnostics). */
  skills: string[];
  /** Weight in the total, out of 100. */
  weight: number;
  /** The examiner's opening challenge. */
  opener: string;
  /** The rubric as shown to the candidate. */
  rubric: { part: string; weight: number; what: string }[];
}

export const STAGES: StageMeta[] = [
  {
    id: 'synthesis',
    numeral: 'I',
    title: 'Historical synthesis',
    examiner: 'provost',
    skills: ['causation', 'connection across regions'],
    weight: 14,
    opener: 'The Canon needs connections, and so does your Atlas. Show me how these pieces join, and tell me which join you would not swear to.',
    rubric: [
      { part: 'Diagram', weight: 60, what: 'Links the committee recognises, of the right kind; contested links earn half. Every link the cards cannot carry costs marks, and joining a card that belongs to no chain costs more.' },
      { part: 'Justification', weight: 40, what: 'A causal chain along links you drew, with its mechanism in more than the card labels; specific evidence doing work in a sentence; and the link you trust least.' },
    ],
  },
  {
    id: 'sources',
    numeral: 'II',
    title: 'An unfamiliar source',
    examiner: 'tavernier',
    skills: ['sourcing', 'contextualisation'],
    weight: 14,
    opener: 'This document has never crossed your desk. Good. Tell me who made it, for whom, and why, and then tell me what it cannot tell us.',
    rubric: [
      { part: 'What it can show', weight: 40, what: 'Each statement placed as established by the source, suggested by it, or beyond it.' },
      { part: 'Source analysis', weight: 60, what: 'Provenance, purpose and audience, what it can establish, and a specific limit, all about this document.' },
    ],
  },
  {
    id: 'authentication',
    numeral: 'III',
    title: 'Authentication',
    examiner: 'sato',
    skills: ['source criticism', 'chronology'],
    weight: 10,
    opener: 'Something on this table is not what it claims to be. Find the detail that gives it away, and do not convict it on a hunch.',
    rubric: [
      { part: 'Observations', weight: 45, what: 'Decisive details marked decisive; innocent ones left alone.' },
      { part: 'Verdict', weight: 25, what: 'A verdict that follows from the evidence.' },
      { part: 'The decisive test', weight: 30, what: 'Why the test settles it, and what it still cannot tell us.' },
    ],
  },
  {
    id: 'historiography',
    numeral: 'IV',
    title: 'Historiographical disagreement',
    examiner: 'okafor',
    skills: ['historiography', 'evaluation'],
    weight: 14,
    opener: 'Two schools, both serious, both partly right. Explain them fairly, then tell me which one earns your money, and what would make you change your mind.',
    rubric: [
      { part: 'The schools', weight: 30, what: 'Positions attributed to the right school, or to both.' },
      { part: 'Weighing evidence', weight: 25, what: 'What each piece of evidence favours, or complicates.' },
      { part: 'Evaluation', weight: 45, what: 'Fair use of named scholars, a judgement with a criterion, and what would change your mind.' },
    ],
  },
  {
    id: 'method',
    numeral: 'V',
    title: 'Method design',
    examiner: 'wren',
    skills: ['evidence', 'corroboration'],
    weight: 12,
    opener: 'A hard question and a small budget. Choose your sources, say what each can show, and say what each cannot. I am more interested in the second.',
    rubric: [
      { part: 'Coverage', weight: 35, what: 'Each need met by a source that can really meet it.' },
      { part: 'Limits', weight: 20, what: 'The main weakness of each source you chose.' },
      { part: 'Triangulation', weight: 10, what: 'Independent kinds of evidence that can check one another.' },
      { part: 'Rationale', weight: 35, what: 'How your sources check one another, and what the design still cannot show.' },
    ],
  },
  {
    id: 'comparison',
    numeral: 'VI',
    title: 'Comparative reasoning',
    examiner: 'tavernier',
    skills: ['comparison'],
    weight: 10,
    opener: 'Compare, by all means. But if you tell me two things are the same because they share a word, I shall be very disappointed in you.',
    rubric: [
      { part: 'Sorting', weight: 55, what: 'Features placed correctly; resemblances in name only count double.' },
      { part: 'Comparison', weight: 45, what: 'A real similarity, a significant difference and why it arose, with no ranking.' },
    ],
  },
  {
    id: 'defence',
    numeral: 'VII',
    title: 'The defence',
    examiner: 'provost',
    skills: ['argument', 'revision'],
    weight: 16,
    opener: 'Now the Atlas itself. Take a position. Four of us will try to take it from you. You may give ground. You may not pretend.',
    rubric: [
      { part: 'Reasoning moves', weight: 100, what: 'For each objection, the reply that fits: give ground when it lands on your thesis, answer it with evidence or a distinction when it does not. Replies carry no labels; read them. After you answer, the committee names the move you made. Revising your thesis is allowed and can be wise.' },
    ],
  },
  {
    id: 'calibration',
    numeral: 'VIII',
    title: 'Uncertainty calibration',
    examiner: 'wren',
    skills: ['calibration'],
    weight: 10,
    opener: 'Last. For each statement, tell me how sure a careful historian may be. Not how sure you feel. How sure the evidence allows.',
    rubric: [
      { part: 'Calibration', weight: 100, what: 'Each statement on the right rung; one rung away earns half. Every statement on the same rung shows no calibration, and earns at most 40%.' },
    ],
  },
];

export const stageMeta = (id: StageId) => STAGES.find((s) => s.id === id)!;

/** The chamber's opening, before the papers are drawn. */
export const OPENING: { who: ExaminerId | 'minerva'; text: string }[] = [
  { who: 'minerva', text: 'The long room at the top of the Archive. Five chairs, one table, and on it your Atlas, every contradiction still in the margins where Halvorsen left them, and where you added yours.' },
  { who: 'provost', text: 'Welcome. The Council has convened this committee to examine your Atlas before the centenary. I will be candid: I hope you persuade us it can stand beside the Canon. I am not yet persuaded it can.' },
  { who: 'okafor', text: 'Amara Okafor. Economic history. I will ask what people ate, what they paid, and who paid it.' },
  { who: 'tavernier', text: 'Lucien Tavernier. Institutions. I read documents the way their makers hoped nobody would.' },
  { who: 'sato', text: 'Hana Sato. Archaeology. I trust a rubbish pit over a royal decree, and I will tell you why.' },
  { who: 'wren', text: 'Tobias Wren. I will mostly ask how you know.' },
  { who: 'minerva', text: 'Eight papers have been drawn for you from many. Nobody, not even I, knows which until they are opened. There is no clock. Take the time a historian would take.' },
];

/** Murmurs between stages: atmosphere only. */
export const BETWEEN: string[] = [
  'Okafor makes a note in the margin of a ledger and underlines it twice.',
  'Tavernier turns a page of your Atlas very slowly, as if it might bite.',
  'Sato rolls a potsherd between her fingers and says nothing at all.',
  'Wren has stopped writing. That is somehow worse.',
  'The Provost pours water for everyone, including you.',
  'Somewhere below, the Archive\'s clocks strike the hour together.',
  'A lamp gutters. Minerva, on the bookcase, does not blink.',
];

/** Reactions in the defence: they respond to the move, never to whether it was right. */
export const MOVE_REPLIES: Record<Exclude<ExaminerId, 'provost'>, Record<'give' | 'evidence' | 'distinguish' | 'hold' | 'dismiss', string>> = {
  okafor: {
    give: '"Then show me what remains, and what it costs."',
    evidence: '"A number of sorts. Whose ledger did it come from?"',
    distinguish: '"A fine distinction. Fine distinctions feed nobody, but go on."',
    hold: '"Same answer, louder. I heard it the first time."',
    dismiss: 'Okafor closes her ledger. "Noted."',
  },
  tavernier: {
    give: 'Tavernier inclines his head, very slightly. "Courtesy is not the same as agreement, but it is a start."',
    evidence: '"A document. Who made it, and why should I believe them?"',
    distinguish: '"Ah. You are drawing lines. I like lines. I also check them."',
    hold: '"You repeat yourself with conviction. Conviction is not one of my criteria."',
    dismiss: '"I see." He writes one word. You cannot read it.',
  },
  sato: {
    give: '"Good. Most people dig in. Wrong metaphor; digging is my job."',
    evidence: '"Show me where it came out of the ground, or the page."',
    distinguish: '"Different layer, you say. Maybe. Layers get mixed."',
    hold: '"You can stand on that spot. Doesn\'t mean there\'s anything under it."',
    dismiss: 'Sato raises an eyebrow and lets the silence do the work.',
  },
  wren: {
    give: '"Thank you." He sounds as if he means it. "What would have to be true now?"',
    evidence: '"And if that evidence were wrong, what would you expect to see instead?"',
    distinguish: '"Two claims, then. Which one are you defending?"',
    hold: '"Mm." The pen moves. "Restating is not the same as answering."',
    dismiss: '"That is one way to treat a question." He waits. You realise he will wait all day.',
  },
};

export const moveClass = (m: Move): keyof (typeof MOVE_REPLIES)['okafor'] =>
  m === 'concede' || m === 'qualify' ? 'give' : m === 'counterexample' || m === 'evidence' ? 'evidence' : m === 'distinguish' || m === 'clarify' ? 'distinguish' : m === 'restate' ? 'hold' : 'dismiss';

/** Named only after the candidate has answered: what the reply did, in one line. */
export const MOVE_MADE: Record<Move, string> = {
  concede: 'You granted the point and gave ground.',
  qualify: 'You narrowed your claim so that the point no longer defeats it.',
  counterexample: 'You answered with a case meant to break the objection.',
  evidence: 'You met the objection with evidence from your brief. Evidence counts only if it answers this objection, not a neighbouring one.',
  distinguish: 'You argued that the objection concerns a different claim or case from yours.',
  clarify: 'You defined your terms so that the objection misfires.',
  restate: 'You held your position and said it again. Restating is not answering.',
  dismiss: 'You waved the objection away. Even a weak objection deserves an answer.',
};

export const MOVES: { id: Move; label: string; what: string; card?: boolean }[] = [
  { id: 'concede', label: 'Concede', what: 'Grant the point and give ground.' },
  { id: 'qualify', label: 'Qualify', what: 'Narrow your claim so the point no longer defeats it.' },
  { id: 'counterexample', label: 'Counterexample', what: 'Answer with a case that breaks the objection.', card: true },
  { id: 'evidence', label: 'Bring evidence', what: 'Meet the objection with evidence from your brief.', card: true },
  { id: 'distinguish', label: 'Distinguish', what: 'Show the objection concerns a different claim or case.' },
  { id: 'clarify', label: 'Clarify', what: 'Define your terms so the objection misfires.' },
  { id: 'restate', label: 'Hold firm', what: 'Restate your position unchanged.' },
  { id: 'dismiss', label: 'Dismiss', what: 'Wave the objection away.' },
];

/** The verdict as pronounced, by outcome. */
export const VERDICTS: Record<'distinction' | 'minor' | 'resubmit' | 'refer', { stamp: string; title: string; line: string; passed: boolean }> = {
  distinction: {
    stamp: 'PASSED',
    title: 'Passed without corrections',
    line: 'The committee is unanimous. The Atlas stands as it is, seams and all.',
    passed: true,
  },
  minor: {
    stamp: 'PASSED',
    title: 'Passed with minor corrections',
    line: 'The committee is satisfied. There are corrections, as there always are, and none of them touches the heart of the work.',
    passed: true,
  },
  resubmit: {
    stamp: 'REVISE',
    title: 'Revise and resubmit',
    line: 'Not yet. The committee sees the historian in this work, and asks for revisions before it can sign. You may return as soon as you are ready; the papers will be different.',
    passed: false,
  },
  refer: {
    stamp: 'NOT YET',
    title: 'Referred for further study',
    line: 'The committee cannot pass the Atlas today. Read our notes, go back to the Archive, and come again. There is no waiting period, and no shame in this room.',
    passed: false,
  },
};

/** Epilogue lines, chosen by how well the candidate calibrated, conceded and argued. */
export const EPILOGUE = {
  calibrated: {
    high: { who: 'provost' as const, text: 'You marked what is known, what is likely and what is open, and you did not blur them. That is what the public needs to trust us. The Council will not seal the contested reconstructions. The Canon will carry its uncertainties in the margins, as your Atlas does.' },
    low: { who: 'provost' as const, text: 'Your certainties ran ahead of your sources in places. Until the margins are checked, the Council will hold the contested pages back from the Canon. Neither sealed, nor published.' },
  },
  conceded: {
    high: { who: 'wren' as const, text: 'You gave ground where the evidence asked you to, and kept it where it did not. That is rarer than brilliance.' },
    low: { who: 'wren' as const, text: 'You defended walls that were already down. Next time, give them up. What is left will be stronger for it.' },
  },
  argued: {
    high: { who: 'tavernier' as const, text: 'The argument held its shape under pressure. I have signed worse books than this with a lighter heart.' },
    low: { who: 'tavernier' as const, text: 'The argument bent under pressure more than it should. The pieces are good. Build the frame again.' },
  },
  vance: {
    high: 'From the gallery, Teodor Vance stands to applaud, and for once does not try to be first to say something clever.',
    low: 'In the gallery, Teodor Vance catches your eye and nods: he has had papers sent back too.',
  },
  halvorsen: [
    { who: 'minerva' as const, text: 'One more thing. A note was folded into the last page of the Atlas. I think it was waiting for today.' },
    { who: 'halvorsen' as const, text: 'If you are reading this, you defended the seams instead of hiding them. Good. Now leave the next reader something to disagree with.' },
  ],
};

/** Stated plainly, in the intro, the verdict and the diploma. */
export const NOT_A_DOCTORATE =
  'This is a game examination, not an accredited doctorate. It certifies habits of mind practised in play: it confers no degree, and a real doctorate takes years of reading, languages, archival work and an original contribution others can test.';
