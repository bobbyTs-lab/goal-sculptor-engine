/**
 * Dr Yusra Halvorsen's marginal notes in the Unfinished Atlas.
 *
 * Halvorsen is fictional, and so are her notes. Where a note touches the
 * historical record it says only what the Classic Archive's verified content
 * already says, or hedges.
 *
 * Each chapter has four notes: one found in the "before" scene, one in the
 * "after" scene, one for the curious (a choice, or the investigation calling
 * collectNote), and one in her shorthand that becomes legible as the reader's
 * learning tier rises. The shorthand notes are the hidden through-line: the
 * story of the Concordance, and of C.
 */
import type { MarginNote } from './types';

export const NOTES: MarginNote[] = [
  /* ------------------------------ prologue ------------------------------ */
  {
    id: 'n0-flyleaf',
    chapter: 0,
    page: 'Flyleaf',
    found: 'scene',
    text: 'To whoever comes next: I am sorry about the handwriting. I am not sorry about the contradictions. — Y.H.',
  },
  {
    id: 'n0-margin',
    chapter: 0,
    page: 'Contents, left margin',
    found: 'choice',
    text: 'Rule one: say what you saw. Rule two: say what you inferred. Rule three: say what you imagined, and why you needed to. Most quarrels at this Archive are people breaking rule three while swearing by rule one.',
  },
  {
    id: 'n0-finish',
    chapter: 0,
    page: 'Loose slip, found in the spine',
    found: 'scene',
    text: 'Finish it. Not the way they want.',
  },

  /* ------------------------------ I: deep past ------------------------------ */
  { id: 'n1-a', chapter: 1, page: 'Plate I, the cave', found: 'scene', text: 'Deep time resists a single story. It barely tolerates a paragraph.' },
  { id: 'n1-b', chapter: 1, page: 'Plate I, dating table', found: 'scene', text: 'A date is a range wearing a suit. Read the plus-or-minus before you read the number, and never let the number go out without it.' },
  {
    id: 'n1-c',
    chapter: 1,
    page: 'Plate I, beside the red curtains',
    found: 'choice',
    text: 'Red on the folds of the rock, where the stone hangs like cloth. Whoever did it chose the folds. I do not know who they were. I am content not to know. I am not content to pretend.',
  },
  {
    id: 'n1-d',
    chapter: 1,
    page: 'Plate I, foot of the page (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 1,
    text: 'C. made the tea too strong and the arguments too neat. I loved both. For the Concordance we need a chronology everyone can sign. Start in deep time: nobody quarrels about deep time. (Later, in pencil: Ha.)',
  },

  /* ------------------------------ II: farming ------------------------------ */
  { id: 'n2-a', chapter: 2, page: 'Plate II, the granaries', found: 'scene', text: 'Farming: more people, smaller people. Both true. Write them in the same sentence or do not write either.' },
  { id: 'n2-b', chapter: 2, page: 'Plate II, burial ground', found: 'scene', text: 'Hana says bones do not lie. Bones do not speak either. Somebody always has to do the talking for them, and that somebody has opinions.' },
  {
    id: 'n2-c',
    chapter: 2,
    page: 'Plate II, the goat pens',
    found: 'choice',
    text: 'My grandmother kept goats and hated them. I think of her whenever someone calls domestication a "revolution". It was a very slow argument with animals, and the goats have not conceded.',
  },
  {
    id: 'n2-d',
    chapter: 2,
    page: 'Plate II, verso (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 1,
    text: 'Concordance, draft three. C. drew the farming chapter as one arrow: forager, farmer, city. I let it stand. It was a beautiful arrow. It was a lie with good posture.',
  },

  /* ------------------------------ III: rivers and kings ------------------------------ */
  {
    id: 'n3-a',
    chapter: 3,
    page: 'Plate III, the temple wall',
    found: 'scene',
    text: 'The king\'s wall says he won. The king paid for the wall. File under: evidence of what he wanted believed (excellent); evidence of what happened (poor). Both files matter.',
  },
  { id: 'n3-b', chapter: 3, page: 'Plate III, the record office', found: 'scene', text: 'Every archive is somebody\'s idea of what mattered. This one included. Especially this one.' },
  {
    id: 'n3-c',
    chapter: 3,
    page: 'Plate III, the workmen\'s quarter',
    found: 'choice',
    text: 'Kings carved walls. Clerks scribbled on broken pots and flakes of limestone: drafts, receipts, sums, the odd sketch. On most days I trust the pots.',
  },
  {
    id: 'n3-d',
    chapter: 3,
    page: 'Plate III, under the river (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 1,
    text: 'The Council loves the Concordance. They want it for the seventieth anniversary. C. is radiant. I am pleased, and slightly frightened, which I am told is the correct state for an author.',
  },

  /* ------------------------------ IV: axial ------------------------------ */
  {
    id: 'n4-a',
    chapter: 4,
    page: 'Plate IV, title',
    found: 'scene',
    text: 'A period is an argument with a start date. Jaspers drew this one in 1949, in a Europe looking for a common root after the war. Ask why he needed it before you ask whether it is true. Then ask whether it is true.',
  },
  { id: 'n4-b', chapter: 4, page: 'Plate IV, the map', found: 'scene', text: 'Test a pattern by moving the map. Put the centre somewhere else and see what is left standing.' },
  {
    id: 'n4-c',
    chapter: 4,
    page: 'Plate IV, margin',
    found: 'choice',
    text: 'Things I believe on Mondays and doubt on Fridays: the Axial Age. Things I doubt on Mondays and believe on Fridays: also the Axial Age.',
  },
  {
    id: 'n4-d',
    chapter: 4,
    page: 'Plate IV, inside the fold (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 1,
    text: '"Sealing." Their word, not mine. Once the Concordance is out, they will close the files it does not need. I said yes. I said yes because it was tidy.',
  },

  /* ------------------------------ V: classical empires ------------------------------ */
  {
    id: 'n5-a',
    chapter: 5,
    page: 'Plate V, the Roman page',
    found: 'scene',
    text: 'Lead in the Greenland ice rises and falls with Rome. Lovely curve. A curve of what, though? Smelting silver. Not bread. Not people. Proxies are witnesses who only ever saw one thing.',
  },
  { id: 'n5-b', chapter: 5, page: 'Plate V, the Roman page, foot', found: 'scene', text: 'Rome did not fall. Rome also did not not fall. Choose your verbs as if a jury were reading.' },
  {
    id: 'n5-c',
    chapter: 5,
    page: 'Plate V, the Roman page, margin',
    found: 'scene',
    text: 'Gibbon blamed barbarism and religion and wrote the most beautiful sentences in English doing it. Be as good a writer. Be a better judge.',
  },
  {
    id: 'n5-d',
    chapter: 5,
    page: 'Plate V, behind the salt office (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 1,
    text: 'Found it. A place where the Concordance works only if one of the witnesses is lying, and she is not. I can make the chapter true or I can make it whole. Not both.',
  },

  /* ------------------------------ VI: crossroads ------------------------------ */
  {
    id: 'n6-a',
    chapter: 6,
    page: 'Plate VI, Fustat',
    found: 'scene',
    text: 'The geniza kept what might bear the name of God, which turned out to mean nearly everything. A shopping list beside a psalm. Before you read what survived, ask why it did.',
  },
  {
    id: 'n6-b',
    chapter: 6,
    page: 'Green notebook, first page',
    found: 'scene',
    text: 'If you have found this, you were looking in the right place: where papers are kept because nobody dared to throw them away.',
  },
  {
    id: 'n6-c',
    chapter: 6,
    page: 'Plate VI, the spice market',
    found: 'choice',
    text: 'Pepper: bought on the Indian coast, taxed in Aden, sold in Fustat, quarrelled over in court. Follow the pepper and you meet everyone.',
  },
  {
    id: 'n6-e',
    chapter: 6,
    page: 'Green notebook, page two',
    found: 'explore',
    text: '"The sea took it," the agent writes. Perhaps. Agents say "the sea" when they mean "do not ask". Merchants say it when they mean God. Judges ask for witnesses.',
  },
  {
    id: 'n6-d',
    chapter: 6,
    page: 'Green notebook, last page (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 1,
    text: 'I have stopped telling C. what I am finding. She would fight for the book, and she would be right to. So I keep my doubts where documents survive. It is the only place I trust them.',
  },

  /* ------------------------------ VII: mongol storm ------------------------------ */
  {
    id: 'n7-a',
    chapter: 7,
    page: 'Plate VII, the caravan road',
    found: 'scene',
    text: 'Mortality: a third, a half, more. The range is the finding. Anyone who gives you a single number is selling something, possibly themselves.',
  },
  {
    id: 'n7-b',
    chapter: 7,
    page: 'Plate VII, the map of the dead',
    found: 'scene',
    text: 'Most of the numbers come from a few well-recorded places; the rest is extrapolation. Where nobody counted, say so in the text, not in a footnote. A blank is a fact about the evidence.',
  },
  {
    id: 'n7-c',
    chapter: 7,
    page: 'Plate VII, margin',
    found: 'choice',
    text: 'I have written "catastrophe" eleven times on this page. It is the right word. Find a second right word. One word cannot hold all of it.',
  },
  {
    id: 'n7-d',
    chapter: 7,
    page: 'Plate VII, under the legend (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 1,
    text: 'Withdrew the Concordance today. Told the Council I had lost confidence in the method. True. Did not tell them why. C. looked at me as if I had burned her house down. Perhaps I had.',
  },

  /* ------------------------------ VIII: sun and stone ------------------------------ */
  {
    id: 'n8-a',
    chapter: 8,
    page: 'Plate VIII, Tenochtitlan',
    found: 'scene',
    text: 'Cortés wrote to the king who would judge him. The elders of Tenochtitlan told their story decades later, to friars and their students. The Tlaxcalans remembered it as their war as well. Three tellings, and not one of them neutral. Good. Now we can work.',
  },
  {
    id: 'n8-b',
    chapter: 8,
    page: 'Plate VIII, the Andes',
    found: 'scene',
    text: 'Holding several perspectives is not averaging them. Do not make soup. Make a room where they can be heard arguing.',
  },
  {
    id: 'n8-c',
    chapter: 8,
    page: 'Plate VIII, Tenochtitlan, margin',
    found: 'choice',
    text: 'Malintzin: interpreter, captive, adviser, mother, traitor, founder, depending on the century. The woman herself barely speaks in the record. Be careful what you make her say.',
  },
  {
    id: 'n8-d',
    chapter: 8,
    page: 'Plate VIII, the reverse (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 1,
    text: 'C. has left the department. Her letter: "You taught me that the public deserves an answer, and then you took the answer away." She is not wrong. She is half right, which is worse.',
  },

  /* ------------------------------ IX: convergence ------------------------------ */
  {
    id: 'n9-a',
    chapter: 9,
    page: 'Plate IX, the mint',
    found: 'scene',
    text: 'Silver from Potosí, coin in Manila, taxes paid in silver in Ming China. Follow the silver and, for a century or so, the "rise of the West" looks rather like Europe finding something China wanted. Discuss. (Amara will.)',
  },
  { id: 'n9-b', chapter: 9, page: 'Plate IX, the counting house', found: 'scene', text: 'Compare like with like: a region with a region, not a continent with a county.' },
  {
    id: 'n9-c',
    chapter: 9,
    page: 'Plate IX, the sugar wharf',
    found: 'scene',
    text: 'Sugar: the sweetest commodity and one of the cruellest histories. I have rewritten this page four times. I will not make it pretty.',
  },
  {
    id: 'n9-d',
    chapter: 9,
    page: 'Plate IX, beneath the ledger (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 2,
    text: 'Began the Atlas. Not one story: a place for all of them to stand without anyone being deleted. It will never be finished. That may be the point. That may be an excuse.',
  },

  /* ------------------------------ X: revolutions ------------------------------ */
  {
    id: 'n10-a',
    chapter: 10,
    page: 'Plate X, the mill town',
    found: 'scene',
    text: 'TAKE-OFF. In a single generation Britain leaps from stagnation into sustained growth. The engine of modernity starts here.',
    revised:
      'No. Slower and steadier across the economy as a whole; fast in a few trades: cotton, iron, coal, transport. I was in love with a metaphor. Crossing it out but leaving it legible: you should see how I got here.',
  },
  {
    id: 'n10-b',
    chapter: 10,
    page: 'Plate X, errata slip',
    found: 'scene',
    text: 'I was wrong in print and right in pencil. Fix that if you can. The rules let me change my mind only in the margin.',
  },
  {
    id: 'n10-c',
    chapter: 10,
    page: 'Plate X, the engine house',
    found: 'choice',
    text: 'Machines did not make the revolution; people deciding what to do with machines did. Also coal. Never forget the coal. Amara will never let you.',
  },
  {
    id: 'n10-d',
    chapter: 10,
    page: 'Plate X, the back of the slip (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 2,
    text: 'C. is Provost. Good: she will be better at it than anyone. She will also want the Concordance back. I hear it in her speeches. "One book." My words, at forty-five, in her mouth.',
  },

  /* ------------------------------ XI: extremes ------------------------------ */
  {
    id: 'n11-a',
    chapter: 11,
    page: 'Plate XI, the inquiry rooms',
    found: 'scene',
    text: 'Before you call a question "controversial", ask who keeps the controversy alive, and what it does for them. Some quarrels are evidence. Some are camouflage.',
  },
  { id: 'n11-b', chapter: 11, page: 'Plate XI, margin', found: 'scene', text: 'Uncertainty about how many is not uncertainty about whether. Say both, in that order.' },
  {
    id: 'n11-c',
    chapter: 11,
    page: 'Plate XI, the walled ground',
    found: 'scene',
    text: 'I drew the ground empty, the morning before. Some reconstructions should stop at the gate. Write what happened; do not stage it.',
  },
  {
    id: 'n11-d',
    chapter: 11,
    page: 'Plate XI, the inside cover (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 2,
    text: 'If they make a Canon, the first thing it will lose is whatever is hardest to say. It is always so. Not lies: silences. Watch for the silence.',
  },

  /* ------------------------------ XII: present ------------------------------ */
  {
    id: 'n12-a',
    chapter: 12,
    page: 'Plate XII, the record office',
    found: 'scene',
    text: 'When an archive was hidden, the hiding is part of the history. Write down who kept it, who opened it, and who had to go to court first.',
  },
  {
    id: 'n12-b',
    chapter: 12,
    page: 'The last page',
    found: 'scene',
    text: 'If you finish this, leave one page blank at the back, for whoever comes after you. They will disagree with you. They should have room.',
  },
  {
    id: 'n12-c',
    chapter: 12,
    page: 'Plate XII, a space left blank on purpose',
    found: 'scene',
    text: 'I knew people who survived. Their names are not here; they asked me not to write them. Some silences are given, not imposed. Learn the difference, and honour the first kind.',
  },
  {
    id: 'n12-d',
    chapter: 12,
    page: 'Plate XII, under the endpaper (shorthand)',
    found: 'decipher',
    thread: true,
    shorthand: 2,
    text: 'Whoever you are: they will ask you to finish this. Finish it. But C. is not the enemy and never was. She wants them to trust us. So did I. We were wrong about how, not about why.',
  },

  /* ------------------------------ finale ------------------------------ */
  {
    id: 'n13-a',
    chapter: 13,
    page: 'Inside the back cover, "for the night before"',
    found: 'scene',
    text: 'Ranke wanted to show the past as it essentially was. Carr told us to study the historian before the facts. Both right. Neither finished. Neither are you. Sleep.',
  },
  {
    id: 'n13-c',
    chapter: 13,
    page: 'An envelope, sealed, behind the endpaper',
    found: 'scene',
    thread: true,
    text: 'C. — If this has reached you, someone kept the contradictions. Forgive me for leaving without an argument. You deserved one. Here it is, all of it. — Y.',
  },
];

export const NOTE_BY_ID: Record<string, MarginNote> = Object.fromEntries(NOTES.map((n) => [n.id, n]));

export function noteText(id: string): string {
  const n = NOTE_BY_ID[id];
  if (!n) throw new Error(`No margin note "${id}"`);
  return n.text;
}

export const THREAD_NOTES = NOTES.filter((n) => n.thread && n.chapter >= 1 && n.chapter <= 12);

export const CHAPTER_TITLES: Record<number, string> = {
  0: 'Prologue',
  1: 'I. The Deep Past',
  2: 'II. Seeds and Settlements',
  3: 'III. Rivers and Kings',
  4: 'IV. The Axial Age',
  5: 'V. Empires of the Classical World',
  6: 'VI. Crossroads of Faith and Trade',
  7: 'VII. The Mongol Storm and the Great Mortality',
  8: 'VIII. Empires of Sun and Stone',
  9: 'IX. The Great Convergence',
  10: 'X. Revolutions',
  11: 'XI. The Age of Extremes',
  12: 'XII. The Present as History',
  13: 'The Viva',
};
