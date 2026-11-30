import type { Cond, Scene, SpeakerId } from '../types';
import { MIN, N, V } from './dsl';

/*
 * Conversations in the Archive hub, between chapters: Minerva at the issue
 * desk and Vance at his desk. sceneFor('minerva') and sceneFor('rival') give
 * the next unheard one the player's progress has opened; Vance also has an
 * idle line for when there is nothing new.
 */

const hub = (id: string, who: SpeakerId, title: string, recap: string, lines: Scene['lines']): Scene => ({
  id,
  phase: 'hub',
  kicker: who === 'minerva' ? 'The issue desk' : 'Vance\'s desk',
  title,
  setting: 'reading-room',
  weather: 'rain',
  stage: [who],
  recap,
  lines,
});

/* ------------------------------- Minerva ------------------------------- */

export const MINERVA_CHATS: Scene[] = [
  hub('minerva-1', 'minerva', 'Ask One', 'Minerva answered one question, or told you where it was shelved.', [
    N('Minerva is on her perch above the issue desk, sorting call slips by a system known only to her.'),
    {
      who: 'minerva',
      text: 'You have the look of someone with questions. Ask one. I will answer it, or tell you where it is shelved.',
      emotion: 'neutral',
      choices: [
        {
          text: '"Who was Halvorsen, really?"',
          set: { hubAsk: 'halvorsen' },
          then: [
            MIN('A reconstruction scholar. Forty years here. She walked every place she rebuilt, and argued with each one until it told her something it had told nobody else.', 'warm'),
            MIN('She also borrowed my pencils and never returned them. I have a list.', 'wry'),
          ],
        },
        {
          text: '"What is the Council, exactly?"',
          set: { hubAsk: 'council' },
          then: [MIN('Nine Fellows, one Provost and a great many minutes. It decides what the Archive stands behind. It has been right more often than it has been interesting.', 'wry')],
        },
        {
          text: '"How long have you been here?"',
          set: { hubAsk: 'minerva' },
          rel: { minerva: 1 },
          then: [MIN('Long enough to have catalogued the catalogue.', 'neutral'), MIN('That is not an answer. I am aware.', 'amused')],
        },
      ],
    },
    MIN('Go on, then. The rain will not read the Atlas for you.', 'neutral'),
  ]),

  hub('minerva-2', 'minerva', 'A Rumour in a Tie', 'Minerva caught a footnote of Vance\'s that did not say where it came from.', [
    N('Minerva holds a page of Vance\'s draft in one talon, at arm\'s length, as if it might bite.'),
    MIN('Mr Vance cites "a source". Singular. Unnamed. In a footnote.', 'stern'),
    MIN('A footnote that does not say where it came from is a rumour wearing a tie.', 'stern'),
    {
      who: 'narrator',
      text: 'She waits to see whose side you are on.',
      choices: [
        {
          text: '"Shall I tell him?"',
          rel: { minerva: 1 },
          then: [MIN('I have written to him. Twice. He replied with a drawing of an owl. It was quite good.', 'amused')],
        },
        {
          text: '"Perhaps he is protecting the person who told him."',
          add: { calibration: 1 },
          then: [MIN('Then he should say so. "Withheld at the informant\'s request" is honest. Silence is merely convenient.', 'neutral')],
        },
      ],
    },
    MIN('Provenance first, Reader. Always. Where it came from, who kept it, and what they wanted when they kept it.', 'warm'),
  ]),

  hub('minerva-3', 'minerva', 'Grey Boxes', 'Minerva remembered the last time the Council sealed something.', [
    MIN('You are thinking about the seal.', 'neutral'),
    MIN('I have seen this Council seal things before. Long ago. The files went into grey boxes, the boxes went into the basement, and the people who had argued over them stopped coming to the reading room.', 'sad'),
    {
      who: 'narrator',
      text: 'She smooths a feather that does not need smoothing.',
      choices: [
        {
          text: '"What was sealed?"',
          set: { hubSealAsked: true },
          then: [MIN('That is not mine to tell. It is in the Atlas, if you can read her hand. Not yet, perhaps.', 'sad')],
        },
        {
          text: '"Did it work? Did the public trust you more?"',
          add: { plural: 1 },
          then: [MIN('For a while. Trust bought with silence is a loan, Reader, not a gift. The interest is considerable.', 'thinking')],
        },
      ],
    },
    MIN('Drink your tea. It has gone cold, which is how she liked hers.', 'warm'),
  ]),

  hub('minerva-4', 'minerva', 'Good Morning, Minerva', 'Minerva described Halvorsen\'s habits, and said she would have liked you.', [
    MIN('She came in at seven every morning, wet through, and said "Good morning, Minerva" as though she had not said it eleven thousand times.', 'warm'),
    MIN('She read standing up. She wrote sitting down. She argued walking about, which is why the floor by the window is worn.', 'amused'),
    {
      who: 'narrator',
      text: 'The floor by the window is, in fact, worn.',
      choices: [
        {
          text: '"Did you ever argue with her?"',
          rel: { minerva: 1 },
          then: [MIN('Weekly. About commas, mostly. I won on commas. She won on everything that mattered, which I resented, and respect.', 'amused')],
        },
        {
          text: '"Do you miss her?"',
          add: { care: 1 },
          rel: { minerva: 1 },
          then: [MIN('…', 'sad'), MIN('The reading room is quieter. I had not known it could be. Next question.', 'sad')],
        },
      ],
    },
    MIN('She would have liked you. She would have told you so in a margin, where you could not argue.', 'warm'),
  ]),

  hub('minerva-5', 'minerva', 'Forty-One Years', 'Minerva confessed a cataloguing error she had kept for forty-one years.', [
    MIN('Since everyone is confessing this season, I have one.', 'neutral'),
    MIN('For forty-one years I shelved a merchant\'s letter as "anonymous". Last week Dr Okafor recognised the hand. It was a woman\'s, and she had signed it, in the fold where I never looked.', 'sad'),
    {
      who: 'narrator',
      text: 'For an owl, she looks remarkably sheepish.',
      choices: [
        {
          text: '"What did you do?"',
          add: { candour: 1 },
          then: [MIN('Recatalogued it, with her name, and a note saying how long I had got it wrong. The note is longer than the entry. That seems fair.', 'resolute')],
        },
        {
          text: '"Forty-one years is a long time to be wrong."',
          rel: { minerva: 1 },
          then: [MIN('It is a short time to be wrong in an archive. Some of our errors have tenure.', 'wry')],
        },
      ],
    },
    MIN('The record keeps our mistakes for us. The decent thing is to label them.', 'neutral'),
  ]),

  hub('minerva-6', 'minerva', 'C.', 'Minerva told you a little about C., and no more.', [
    MIN('You have been reading her shorthand. I can see it on your face. You want to know who C. was.', 'thinking', { if: { hasNote: 'n4-d' } }),
    MIN('There is a question in her margins you cannot read yet. When you can, come and ask it.', 'neutral', { if: { noNote: 'n4-d' } }),
    {
      who: 'minerva',
      text: 'Well?',
      emotion: 'neutral',
      if: { hasNote: 'n4-d' },
      choices: [
        {
          text: '"Who was C.?"',
          set: { hubC: true },
          then: [MIN('Her best student. She made the tea too strong and the arguments too neat, and Yusra loved both. That is all I will say. The rest is hers to tell, and she told it, in pencil.', 'sad')],
        },
        {
          text: '"Don\'t tell me. I will find it in the Atlas."',
          add: { calibration: 1 },
          then: [MIN('Good. Sources first. Owls second.', 'warm')],
        },
      ],
    },
    MIN('Some secrets are kept out of loyalty and some out of cowardice. I have spent thirty years unable to tell which this is.', 'sad', { if: { hasNote: 'n4-d' } }),
  ]),

  hub('minerva-7', 'minerva', 'What Is It For?', 'The night the Atlas was finished, Minerva asked you a question of her own.', [
    MIN('Tomorrow they examine you. Tonight, a question of my own, if I may. I have never asked a reader one.', 'neutral'),
    {
      who: 'minerva',
      text: 'What is the Atlas for?',
      emotion: 'thinking',
      choices: [
        {
          text: '"For whoever comes next."',
          add: { plural: 1 },
          then: [MIN('That was her answer too. Word for word. I find that either very moving or slightly suspicious.', 'amused')],
        },
        {
          text: '"For the public: to show how we know what we know."',
          add: { calibration: 1 },
          then: [MIN('A better answer than the Council\'s, and a harder one to put on a plaque.', 'warm')],
        },
        {
          text: '"For arguing with."',
          add: { nerve: 1 },
          then: [MIN('She would have underlined that twice.', 'delighted')],
        },
      ],
    },
    MIN('Good night, {name}.', 'warm'),
  ]),
];

/* -------------------------------- Vance -------------------------------- */

export const RIVAL_CHATS: Scene[] = [
  hub('rival-1', 'vance', 'Catalogued Biscuits', 'You found Vance\'s desk, his mug and his score card.', [
    N('Vance\'s desk is the tidiest in the Archive: three pens aligned by colour, index cards in a bulldog clip, and the score card propped against a mug that says WORLD\'S OKAYEST HISTORIAN.'),
    V('You found my desk. Nobody finds my desk. Sato says it looks like a crime scene, if the crime were alphabetising.', 'delighted'),
    {
      who: 'vance',
      text: 'Biscuit? They are catalogued.',
      emotion: 'amused',
      choices: [
        {
          text: '"Who gave you the mug?"',
          rel: { vance: 1 },
          then: [V('My grandmother. She said "best" would go to my head. She was right. It went to my mug instead.', 'warm')],
        },
        {
          text: '"Why is the score card on display?"',
          set: { hubCard: true },
          then: [V('Motivation. Also intimidation. Mainly motivation.', 'wry')],
        },
      ],
    },
    V('Come back when you have a chapter. I\'ll trade you a biscuit for a footnote.', 'warm'),
  ]),

  hub('rival-2', 'vance', 'Invoices', 'Vance asked whether his prose reads like an invoice.', [
    V('I need an honest opinion. Brutal is fine. Actually, fair is better.', 'neutral'),
    V('Is my prose too… numerical? Tavernier says my paragraphs read like invoices.', 'concerned'),
    {
      who: 'narrator',
      text: 'He has clearly been worrying about this for days.',
      choices: [
        {
          text: '"They read like invoices from someone who cares."',
          rel: { vance: 1 },
          then: [V('I\'m putting that on the back cover.', 'delighted')],
        },
        {
          text: '"Put one person in every paragraph. A name, not a number."',
          add: { plural: 1 },
          then: [V('Mwangi says that. Okafor says prices. Sato says mud. Everyone wants me to write a different book.', 'thinking'), V('…Which is the point of the Archive, I suppose.', 'wry')],
        },
        {
          text: '"Some of your numbers need a sentence of doubt beside them."',
          add: { calibration: 1 },
          then: [V('Error bars in prose. "Roughly", "at least", "perhaps". Raman has been saying that for six years.', 'tired')],
        },
      ],
    },
    V('Thanks. Don\'t tell Tavernier you agreed with him. He\'ll become unbearable. More unbearable.', 'amused'),
  ]),

  hub('rival-3', 'vance', 'The Fence', 'Vance showed you the wedding photograph that proved a farm.', [
    N('A photograph is pinned above the desk now: a wedding party in a field, squinting into the sun. Behind them, a little out of focus, a fence.'),
    V('That\'s the one. The fence that proved a farm.', 'warm'),
    V('Eleven years, and in the end a clerk looked at a fence post in a wedding photograph and said "Fine".', 'wry'),
    {
      who: 'narrator',
      text: 'He straightens the photograph, which was already straight.',
      choices: [
        {
          text: '"A photograph as a land record. Your grandfather was a historian too."',
          rel: { vance: 1 },
          then: [V('Don\'t. He\'d have hated that. He thought historians were people who never fixed anything.', 'amused')],
        },
        {
          text: '"And if there had been no wedding?"',
          add: { care: 1 },
          then: [V('Then no farm. That\'s what keeps me up. Not the records we have. The ones nobody made.', 'sad')],
        },
      ],
    },
    V('Anyway. Back to work. The past won\'t footnote itself.', 'resolute'),
  ]),

  hub('rival-4', 'vance', 'Slower', 'Vance, in the dark with his error bars, read Raman\'s note for the ninth time.', [
    N('Vance\'s lamp is off. He is sitting in the dark with a printout covered in shaded bands.'),
    V('Raman left me a note. It says, "Proud of you. Now do it again, slower." I\'ve read it nine times.', 'tired'),
    {
      who: 'narrator',
      text: 'The bands on the printout are very wide.',
      choices: [
        {
          text: '"She\'s right on both counts."',
          rel: { vance: 1 },
          then: [V('I know. That\'s what makes it unbearable.', 'wry')],
        },
        {
          text: '"Turn the lamp on. You can be humble with the light on."',
          add: { candour: 1 },
          then: [N('He does.'), V('Fine. But I\'m keeping the dramatic posture.', 'amused')],
        },
      ],
    },
    V('Funny. The model\'s less impressive now. It\'s also the first one I\'d let anyone plan with.', 'thinking'),
  ]),

  hub('rival-5', 'vance', 'Tuesdays', 'Vance heard your answer to the Provost, and told you his own plan.', [
    V('So. Co-author of the Canon. Congratulations. I mean it. I\'m only slightly sick.', 'wry', { if: { eq: ['coauthor', true] } }),
    V('You turned her down. Nobody turns the Provost down. I did once, and she sent me a fruit basket with a card that said "Reconsider".', 'amused', { if: { eq: ['coauthor', false] } }),
    V('"Ask me again at the end." That is the most historian sentence I have ever heard.', 'amused', { if: { eq: ['coauthor', 'deferred'] } }),
    V('I heard about the Provost\'s offer. Everyone has. Sato has opened a book on it.', 'neutral', { if: { all: [{ ne: ['coauthor', true] }, { ne: ['coauthor', false] }, { ne: ['coauthor', 'deferred'] }] } }),
    {
      who: 'narrator',
      text: 'He is turning a pen over and over.',
      choices: [
        {
          text: '"And you? Will you publish on your own?"',
          set: { hubVancePlan: true },
          then: [V('Yes. Someone should write the clear version, sign it, and take the blame. I\'d rather it was me.', 'resolute')],
        },
        {
          text: '"Whatever happens, we will still argue on Tuesdays."',
          rel: { vance: 1 },
          then: [V('Tuesdays and Thursdays. I\'ve booked the room.', 'warm')],
        },
      ],
    },
  ]),

  hub('rival-6', 'vance', 'Properly', 'Vance asked you to review his Atlas: not kindly, properly.', [
    V('Can I ask you something? When my Atlas comes out, will you review it?', 'neutral'),
    V('Not kindly. Properly.', 'resolute'),
    {
      who: 'narrator',
      text: 'He means it.',
      choices: [
        {
          text: '"Properly. Which may also be kindly."',
          rel: { vance: 1 },
          then: [V('That\'s the best offer I\'ve had all year.', 'warm')],
        },
        {
          text: '"Only if you review mine."',
          add: { nerve: 1 },
          then: [V('Deal. I\'ll be devastating. Fairly devastating.', 'amused')],
        },
      ],
    },
    V('Strange. A year ago I wanted to beat you. Now I mostly want to be read next to you.', 'thinking'),
  ]),
];

/** Vance when there is nothing new: a line that changes with progress. */
export const RIVAL_IDLE: Scene = hub('rival-idle', 'vance', 'Busy', 'Vance, busy at his desk.', [
  V('Busy. Bring me a chapter and I\'ll trade you a biscuit for a footnote.', 'amused', { if: { notSeen: 'after-age-6' } }),
  V('Drafting. Ask me about the Cairo model and I will cry, so please don\'t.', 'wry', { if: { all: [{ seen: 'after-age-6' }, { notSeen: 'after-age-11' }] } }),
  V('Proofs. Six hundred pages. I\'ve found three errors and a fourth I\'m choosing to call a feature.', 'tired', { if: { seen: 'after-age-11' } }),
]);

/** Which chapter must be finished before each conversation opens. */
export const HUB_ORDER: Record<'minerva' | 'rival', { id: string; after: string; if?: Cond }[]> = {
  minerva: [
    { id: 'minerva-1', after: 'prologue' },
    { id: 'minerva-2', after: 'after-age-2' },
    { id: 'minerva-3', after: 'after-age-4' },
    { id: 'minerva-4', after: 'after-age-6' },
    { id: 'minerva-5', after: 'after-age-8' },
    { id: 'minerva-6', after: 'after-age-10', if: { hasNote: 'n4-d' } },
    { id: 'minerva-7', after: 'after-age-12' },
  ],
  rival: [
    { id: 'rival-1', after: 'prologue' },
    { id: 'rival-2', after: 'after-age-3' },
    { id: 'rival-3', after: 'after-age-5' },
    { id: 'rival-4', after: 'after-age-7' },
    { id: 'rival-5', after: 'after-age-9' },
    { id: 'rival-6', after: 'after-age-11' },
  ],
};

export const HUB_SCENES: Scene[] = [...MINERVA_CHATS, ...RIVAL_CHATS, RIVAL_IDLE];
