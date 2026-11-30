import { NOTE_BY_ID } from '../notes';
import type { Scene } from '../types';
import { AB, LEANED, MIN, MW, N, NOTE, OK, RAM, SATO, TAV, V, WREN } from './dsl';

/* ================================ IX. The Great Convergence (Manila) ================================ */

export const BEFORE_9: Scene = {
  id: 'before-age-9',
  phase: 'before',
  age: 9,
  kicker: 'Chapter IX · Before',
  title: 'Follow the Silver',
  setting: 'reading-room',
  weather: 'rain',
  stage: ['okafor', 'raman'],
  theme: 'power',
  recap: 'Before Manila, Okafor and Raman argued about why some societies became powerful, and the Provost let slip how tired she was of historians who never agree.',
  lines: [
    OK('Manila next. Silver from the Americas, silk from China, and everyone in between taking a cut. Follow the silver.', 'delighted'),
    RAM('And when you compare, compare like with like: the Yangzi delta with England, not "China" with "Europe". A continent against a county proves nothing.', 'neutral'),
    OK('Priya is right, and I hate it.', 'wry'),
    RAM('And say how thin the evidence is on each side. The Yangzi delta\'s wage series are far patchier than England\'s. We are comparing a portrait with a sketch.', 'thinking', { if: { tier: 2 } }),
    {
      who: 'raman',
      text: 'So: why do some societies become powerful?',
      emotion: 'thinking',
      choices: [
        {
          text: '"Silver, coal, colonies: power came from what they could take and burn."',
          set: { ch9Power: 'resources' },
          rel: { okafor: 1 },
          then: [RAM('A material answer. Now test it on regions that had coal and did not take off.', 'neutral')],
        },
        {
          text: '"States that could tax, borrow and fight better than their neighbours."',
          set: { ch9Power: 'institutions' },
          rel: { tavernier: 1 },
          then: [OK('Lucien will kiss you. Don\'t let him.', 'amused')],
        },
        {
          text: '"No single cause. Different engines in different centuries."',
          set: { ch9Power: 'plural' },
          add: { calibration: 1, plural: 1 },
          rel: { raman: 1 },
          then: [RAM('True, and unsatisfying. Make it satisfying by showing which engine, when, and how you would know.', 'warm')],
        },
      ],
    },
    AB('One number for the silver, please, when you come back. Just one. I am so tired of "it depends".', 'tired', { stage: ['okafor', 'abara'] }),
    N('She is gone before anyone can answer.', { stage: ['okafor', 'raman'] }),
    OK('She means it. Listen when she tells you why. Halvorsen left a note on the sugar wharf, by the way. Read that one slowly.', 'sad'),
    NOTE('n9-c'),
    N('And on the mint, in the Atlas:', { setting: 'atlas-desk' }),
    NOTE('n9-a'),
  ],
};

export const AFTER_9: Scene = {
  id: 'after-age-9',
  phase: 'after',
  age: 9,
  kicker: 'Chapter IX · After',
  title: 'The Spine',
  setting: 'great-hall',
  weather: 'rain',
  stage: ['abara'],
  theme: 'power',
  recap: 'In her office the Provost told you, sincerely, why she wants the Canon, and you gave her your answer about writing it with her.',
  lines: [
    N('The Provost\'s office: a window on the rain, a desk under drifts of budget papers, and on the wall one framed page, a sketch from the Atlas, signed Y.H.'),
    AB('You heard my offer at the harbour. Before you answer, you should know why I made it. I would rather you heard it from me.', 'neutral'),
    AB('Some years ago the Archive published a reconstruction of the silver trade. Two parliaments cited it in the same week: one to prove that trade made everyone rich, the other to prove it made everyone poor. Both quoted us accurately.', 'sad'),
    AB('Our funding committee asked me a simple question. "If historians can prove anything, why should we pay for history?" I didn\'t have an answer. I have been building one ever since. It is called the Canon.', 'resolute'),
    AB('You sent me her notebook. I read it in one night. She doubted everything. Including me, it seems.', 'sad', { if: { eq: ['notebook', 'abara'] } }),
    AB('You brought me her note on your first night. "Not the way they want." I have thought about it every day since. Help me make a Canon she could not sneer at.', 'warm', { if: { eq: ['noteTo', 'abara'] } }),
    AB('So. Co-author? Your name beside mine on the spine. You have her Atlas and, I think, her nerve. Use them inside the tent.', 'warm'),
    {
      who: 'narrator',
      text: 'Your name on the spine of the Canon, beside hers.',
      choices: [
        {
          text: '"Yes. On condition that the disputes are in the text, not buried in the notes."',
          set: { coauthor: true, coauthorTerms: 'disputes' },
          add: { canon: 1, nerve: 1 },
          rel: { abara: 2 },
          then: [AB('In the text. You drive a hard bargain.', 'surprised'), AB('…Done. Lucien will need to lie down.', 'delighted')],
        },
        {
          text: '"Yes. Public trust matters, and I would rather shape the Canon than watch it."',
          set: { coauthor: true, coauthorTerms: 'plain' },
          add: { canon: 2 },
          rel: { abara: 2 },
          then: [AB('Thank you. I mean that. She would have been furious with you, and then, I think, proud.', 'warm')],
        },
        {
          text: '"No. I will finish the Atlas as an Atlas."',
          set: { coauthor: false },
          add: { plural: 2, nerve: 1 },
          rel: { abara: -1 },
          then: [AB('Then I shall have to beat you fairly. I was hoping I wouldn\'t have to.', 'sad'), AB('No hard feelings. Some soft ones.', 'wry')],
        },
        {
          text: '"Not yet. Ask me again at the end, when there is something to sign."',
          set: { coauthor: 'deferred' },
          add: { calibration: 1 },
          then: [AB('A historian\'s answer. I shall hold the spine open.', 'wry')],
        },
      ],
    },
    N('In the counting house on the plate:', { setting: 'atlas-desk' }),
    NOTE('n9-b'),
  ],
};

/* ================================ X. Revolutions (the compensation ledger) ================================ */

export const BEFORE_10: Scene = {
  id: 'before-age-10',
  phase: 'before',
  age: 10,
  kicker: 'Chapter X · Before',
  title: 'Her Early Hand',
  setting: 'atlas-desk',
  weather: 'rain',
  stage: ['minerva'],
  theme: 'technology',
  recap: 'Minerva showed you Halvorsen\'s young, certain hand: "TAKE-OFF", crossed out thirty years later in a different ink and left legible on purpose.',
  lines: [
    MIN('Come here. I want to show you her early hand.', 'neutral'),
    MIN('You see how upright it is? She wrote like that at thirty: straight lines, capitals, conclusions. She was very sure, very fast and very charming. Rather like someone we know.', 'wry'),
    NOTE('n10-a'),
    MIN('Now look underneath. Different ink. Thirty years later.', 'thinking'),
    { who: 'note', text: NOTE_BY_ID['n10-a'].revised as string },
    MIN('She never changed the printed edition. Only the margin.', 'sad'),
    MIN('She was wrong in print more than once. This page is one. The ledger you are about to open is another.', 'neutral'),
    MIN('You talked Teodor out of "revolution" for farming, once. He has kept it for the mills. He says the cases are different. They may be. Ask him to show you.', 'wry', { if: { eq: ['ch2Title', 'transition'] } }),
    MIN('You started at the contents page on your first night. Every chapter title crossed out and rewritten. It was revision, all along. You were reading it from the beginning.', 'warm', { if: { eq: ['open', 'contents'] } }),
    MIN('I read the notebook you gave me. She was harder on herself than any of us ever were.', 'sad', { if: { eq: ['notebook', 'minerva'] } }),
    {
      who: 'minerva',
      text: 'Well?',
      emotion: 'neutral',
      choices: [
        {
          text: '"Why only the margin?"',
          set: { ch10Why: true },
          then: [MIN('Ask Professor Tavernier. And watch his face when you do.', 'wry')],
        },
        {
          text: '"She left the mistake legible on purpose."',
          set: { ch10Legible: true },
          add: { calibration: 1 },
          then: [MIN('Yes. She thought the route to a conclusion was evidence too.', 'warm')],
        },
        {
          text: '"Was the correction itself right? National averages can hide fast change in particular regions and trades."',
          if: { tier: 2 },
          set: { ch10Deeper: true },
          add: { calibration: 1, nerve: 1 },
          then: [MIN('Now you are arguing with her correction. She would have liked that most of all.', 'delighted')],
        },
      ],
    },
    MIN('What was she like young? Impossible. Wonderful. She once corrected the Provost\'s predecessor in the middle of his own valedictory speech. He was retiring, Reader, not dead. She said the speech was premature either way.', 'amused'),
  ],
};

export const AFTER_10: Scene = {
  id: 'after-age-10',
  phase: 'after',
  age: 10,
  kicker: 'Chapter X · After',
  title: 'The Pencil Rule',
  setting: 'great-hall',
  weather: 'rain',
  stage: ['tavernier'],
  theme: 'technology',
  recap: 'Tavernier confessed that the rule which kept Halvorsen\'s corrections in pencil was his, and asked what you would do with it.',
  lines: [
    TAV('You have come about the margins. Minerva warned me. She said I would make a face.', 'tired'),
    TAV('The take-off in the mills, the planters in the ledger: in both she was wrong in print and right in pencil. The pencil was my doing.', 'sad'),
    TAV('The rule that a published reconstruction may not be amended, only superseded, is mine. I drafted it at thirty-five, to stop people quietly editing away their errors. It was meant to make errors visible.', 'sad'),
    TAV('Instead it made them permanent. Yusra asked me to let her correct her chapters. I said she would have to write new ones. She said she had no time to write the same book twice. So she wrote in pencil.', 'sad'),
    TAV('Forty years of arguing, and I won that one. I would give back all the others to lose it.', 'sad'),
    {
      who: 'narrator',
      text: 'He waits, the way he waits at Council: hands folded, ready to be overruled.',
      choices: [
        {
          text: '"Then change it. Let reconstructions carry their revisions, dated and visible."',
          set: { ch10Rule: 'amend' },
          add: { nerve: 1 },
          rel: { tavernier: 2 },
          then: [TAV('Draft it with me. I am told I am good at procedure.', 'resolute')],
        },
        {
          text: '"The rule was right in spirit. Keep it, and add a visible errata page."',
          set: { ch10Rule: 'errata' },
          add: { calibration: 1 },
          rel: { tavernier: 1 },
          then: [TAV('A compromise that improves on my rule. Insufferable. Thank you.', 'amused')],
        },
        {
          text: '"She could have written new chapters. She chose the pencil."',
          set: { ch10Rule: 'hers' },
          add: { candour: 1 },
          then: [TAV('…Yes. She chose it. You are kinder to me than I deserve, and harder on her than she would mind.', 'thinking')],
        },
      ],
    },
    TAV('Were the machines progress? Yusra\'s later answer was "yes, eventually, for most; not for the hand-loom weavers, ever". I have never managed to improve on that sentence.', 'thinking'),
    N('On an errata slip tucked into the plate:', { setting: 'atlas-desk' }),
    NOTE('n10-b'),
    {
      who: 'narrator',
      text: 'Tavernier is already drafting something on an index card.',
      choices: [
        {
          text: 'Look at the engine house on the plate.',
          add: { calibration: 1 },
          then: [NOTE('n10-c'), OK('She is right about the coal.', 'amused', { stage: ['okafor'] })],
        },
        {
          text: 'Read over his shoulder.',
          rel: { tavernier: 1 },
          then: [N('The card reads: AMENDMENT (DRAFT). A reconstruction may carry its own revisions, dated, signed, and legible. Underneath, smaller: For Y.H., who was right in pencil.')],
        },
      ],
    },
  ],
};

/* ================================ XI. The Age of Extremes (Amritsar) ================================ */

export const BEFORE_11: Scene = {
  id: 'before-age-11',
  phase: 'before',
  age: 11,
  kicker: 'Chapter XI · Before',
  title: 'What Is Not on Page Thirty-One',
  setting: 'reading-room',
  weather: 'rain',
  stage: ['wren'],
  theme: 'who-writes',
  recap: 'Wren showed you what the Canon\'s draft leaves out of the years after the First World War: Amritsar, omitted for "ongoing controversy".',
  lines: [
    N('The Canon\'s draft chapter on the years after the First World War arrives on your desk with a note from the Provost: "For checking. Keep it calm."'),
    AB('Co-author. This is your chapter too, now.', 'neutral', { if: { eq: ['coauthor', true] }, stage: ['wren', 'abara'] }),
    WREN('Read page thirty-one. Then read what is not on page thirty-one.', 'neutral', { stage: ['wren'] }),
    N('The chapter moves from the armistice to the 1920s in clean, careful prose. Amritsar is not there. Not a sentence.'),
    WREN('The draft cites "ongoing controversy". She will tell you why herself. It will be a good reason. That is what makes it hard.', 'neutral'),
    WREN('If we let a quarrel about the toll stand in for a doubt about the event, we are not being neutral. We are choosing.', 'thinking', { if: { tier: 2 } }),
    {
      who: 'wren',
      text: 'How will you go in?',
      emotion: 'neutral',
      choices: [
        {
          text: '"Find out exactly what is disputed, and what is not."',
          set: { ch11Plan: 'evidence' },
          add: { calibration: 1 },
          rel: { wren: 1 },
          then: [WREN('Yes. In that order.', 'neutral')],
        },
        {
          text: '"Ask why this is the thing left out, and who asked for calm."',
          set: { ch11Plan: 'who' },
          add: { nerve: 1 },
          then: [WREN('Fair questions. Ask them of the evidence as well as of the Provost.', 'neutral')],
        },
        {
          text: '"Listen to the people who were there before I read the officials."',
          set: { ch11Plan: 'testimony' },
          add: { care: 1 },
          rel: { mwangi: 1 },
          then: [WREN('Then listen to where each of them stood. That is what tells you what they could see.', 'neutral')],
        },
      ],
    },
    N('On the plate, Halvorsen\'s hand, steadier than usual:', { setting: 'atlas-desk' }),
    NOTE('n11-a'),
  ],
};

export const AFTER_11: Scene = {
  id: 'after-age-11',
  phase: 'after',
  age: 11,
  kicker: 'Chapter XI · After',
  title: 'With Care',
  setting: 'great-hall',
  weather: 'rain',
  stage: ['abara', 'wren', 'mwangi'],
  theme: 'who-writes',
  recap: 'Amritsar went back into the Canon. Before she faced the Council, the Provost asked how you would argue for it, and listened.',
  lines: [
    AB('I said I would defend it to the Council myself, and that I might lose. I will lose less badly if I hear how you would argue it. Sit. I promise I will listen.', 'tired'),
    AB('My fear is simple. Every paper will print the most disputed number, not the facts nobody disputes. The centenary will be remembered for a fight instead of for what it teaches.', 'concerned'),
    AB('You told me once you could see the case for the seal. Then you can see why I wanted this out.', 'neutral', { if: { eq: ['ch4Seal', 'accept'] } }),
    MW('Every count of that day was made by someone standing somewhere. Say where each one stood. That is not bias. That is method.', 'resolute'),
    {
      who: 'narrator',
      text: 'How would you put it to the Council?',
      choices: [
        {
          text: '"As the evidence stands: what is secure, stated plainly; the toll as a range, with the reasons for it. Both, in that order."',
          set: { ch11Argue: 'evidence' },
          add: { calibration: 2, care: 1 },
          rel: { wren: 2, abara: 1 },
          then: [AB('And when the papers print the largest number?', 'concerned'), WREN('Then we will have printed the range, and they will have printed a choice.', 'neutral')],
        },
        {
          text: '"Leaving it out is not neutral. A silence in a canon says nothing happened worth saying."',
          set: { ch11Argue: 'principle' },
          add: { nerve: 2, care: 1 },
          rel: { wren: 1 },
          then: [AB('A claim by omission. Yes. I have spent a career avoiding those, and I nearly signed one.', 'sad')],
        },
        {
          text: '"Let the people who were there carry the chapter: testimony first, the inquiries to test it."',
          set: { ch11Argue: 'testimony' },
          add: { care: 2, plural: 1 },
          rel: { mwangi: 2 },
          then: [MW('Testimony tested, not testimony as decoration. And not the officials as the only judges.', 'resolute')],
        },
      ],
    },
    AB('…Then that is how I will say it. In full, carefully, with the dispute where it belongs: on the numbers, not on whether it happened.', 'resolute', { set: { abaraListened: true } }),
    AB('I wanted a Canon with no fights in it. I am learning that a canon with no fights in it is a canon with no people in it.', 'tired'),
    WREN('You were right to be sure.', 'warm', { stage: ['wren'] }),
    N('In the margin of the plate:', { setting: 'atlas-desk' }),
    NOTE('n11-b'),
    N('And beside her drawing of the walled ground, empty:'),
    NOTE('n11-c'),
  ],
};

/* ================================ XII. The Present as History (the migrated archive) ================================ */

export const BEFORE_12: Scene = {
  id: 'before-age-12',
  phase: 'before',
  age: 12,
  kicker: 'Chapter XII · Before',
  title: 'First',
  setting: 'reading-room',
  weather: 'rain',
  stage: ['vance', 'minerva'],
  theme: 'decisions',
  recap: 'Vance had the proofs of his own Atlas on his desk, under his own name, blanks and all, and gave you the score. Minerva sent you to the last page: the present.',
  lines: [
    // The chapter's premise has Vance announce his Atlas on site; here the proofs speak for him.
    N('Vance is at his desk with a parcel of printer\'s proofs. The title page says ATLAS, and under it, in very neat capitals, his name.'),
    V('Don\'t read the title page. I\'m announcing it properly, on site, where there\'s an echo.', 'wry'),
    V('It has my blanks in it, though. You\'ll find them in the plague pages.', 'warm'),
    V('I wanted to be first. I will be. It\'s less fun than I expected.', 'tired'),
    V('Funny thing about writing the present: half my sources have already written in to complain about my chapter.', 'amused', { if: { tier: 2 } }),
    V('The preface says a trusted record is not the same thing as a single story. You said that to me in the cloister. It is credited. Page two.', 'warm', { if: { eq: ['ch5Reason', 'distinguish'] } }),
    V('I know what she wrote. "Not the way they want." I decided she was wrong. I might be wrong about that. That is what the Viva is for.', 'thinking', { if: { eq: ['noteTo', 'vance'] } }),
    {
      who: 'narrator',
      text: 'He is holding the proofs a little too tightly.',
      choices: [
        {
          text: '"Congratulations. Truly."',
          set: { ch12Vance: 'congrats' },
          rel: { vance: 1 },
          then: [V('Don\'t. I\'ll cry, and I have a meeting with the printers at four.', 'warm')],
        },
        {
          text: '"Then the Council will have a real choice to make."',
          set: { ch12Vance: 'choice' },
          add: { nerve: 1 },
          then: [V('It always did. Soon it will have two books to make it with.', 'amused')],
        },
        {
          text: '"You kept the blanks."',
          set: { ch12Vance: 'blanks' },
          rel: { vance: 1 },
          then: [V('Because of Wren. And Raman. And you. Mostly because they were true.', 'warm')],
        },
      ],
    },
    // The score as the card has it (score-vance, score-you), and only the points actually awarded.
    V('Score so far, by the way: {f:score-vance} to me, {f:score-you} to you. I counted the plague as yours. Wren wouldn\'t let me call it a draw.', 'amused', { if: { eq: ['pt7', 'you'] } }),
    V('Score so far, by the way: {f:score-vance} to me, {f:score-you} to you. I\'ve checked the arithmetic twice.', 'amused', { if: { ne: ['pt7', 'you'] } }),
    V('You\'re ahead. I\'d like that minuted as a fact, not a feeling.', 'wry', { if: { cmp: ['score-you', '>', 'score-vance'] } }),
    V('Level. Of course it\'s level. I hate it. It\'s perfect.', 'warm', { if: { cmp: ['score-you', '=', 'score-vance'] } }),
    V('I\'m ahead, which I mention only because it\'s true.', 'amused', { if: { cmp: ['score-you', '<', 'score-vance'] } }),
    MIN('The last page is the present. It is the hardest: the most evidence, and no distance at all. Some of the people in it are alive, and some of them are in court.', 'neutral'),
    MIN('You read the margins first, your first night. You were reading the right book.', 'warm', { if: { eq: ['open', 'margins'] } }),
    NOTE('n12-a'),
  ],
};

export const AFTER_12: Scene = {
  id: 'after-age-12',
  phase: 'after',
  age: 12,
  kicker: 'Chapter XII · After',
  title: 'Complete',
  setting: 'dawn',
  weather: 'drizzle',
  stage: ['minerva'],
  theme: 'decisions',
  recap: 'Your Atlas was complete, and so was Vance\'s. The two do not agree, and the Council convened the Viva.',
  lines: [
    N('The last plate resolves. All twelve Ages, from the red cave to this room, in the colours the evidence allows: some full, some sepia, a few deliberately blank.'),
    MIN('It is finished. Or as finished as she would ever have let it be.', 'warm'),
    MW('My grandmother would not talk about the Emergency. The files did, in the end, after the survivors went to court. I would rather it had been her.', 'sad', { stage: ['minerva', 'mwangi'] }),
    N('Mwangi says nothing more about it, then or later.', { stage: ['minerva'] }),
    MIN('Your last chapter claimed what the files allow. Not more; not less. She spent thirty years learning to do that.', 'warm', { if: LEANED('good') }),
    MIN('Your last chapter claimed a little more than the files allow, here and there. The present tempts everyone. She would have pencilled it, not scolded.', 'thinking', { if: LEANED('over') }),
    MIN('Your last chapter was more cautious than the files require. Some of these things are known, Reader, and the people in court are owed the knowing.', 'thinking', { if: LEANED('under') }),
    N('On the facing page of the Atlas, Halvorsen left a space:'),
    NOTE('n12-c'),
    NOTE('n12-b'),
    {
      who: 'minerva',
      text: 'There is one page left at the back.',
      emotion: 'neutral',
      choices: [
        {
          text: 'Leave it blank, as she asked.',
          set: { blankPage: 'blank' },
          add: { plural: 1 },
          rel: { minerva: 1 },
          then: [MIN('For whoever comes next. Yes.', 'warm')],
        },
        {
          text: 'Fill it with a list of everything I am least sure about.',
          set: { blankPage: 'doubts' },
          add: { candour: 1, calibration: 1 },
          then: [MIN('A blank page with a list on it. She would have argued with you for an hour and then stolen the idea.', 'amused')],
        },
        {
          text: 'Write a dedication to her.',
          set: { blankPage: 'dedication' },
          add: { care: 1 },
          rel: { minerva: 1 },
          then: [MIN('She would hate that.', 'sad'), MIN('Write it anyway.', 'warm')],
        },
      ],
    },
    N('Behind the endpaper your fingers find something you have never noticed: an envelope, sealed, addressed in her hand to C. You leave it where it is. It does not feel like yours to open.', { if: { flag: 'threadReady' } }),
    N('The Great Hall, late. The benches are empty.', { setting: 'great-hall', weather: 'rain', stage: ['abara', 'tavernier'] }),
    AB('Two Atlases, and they do not agree. Tomorrow you defend yours.', 'neutral'),
    TAV('By examination. It is what the Archive always does when it cannot decide.', 'amused'),
    {
      who: 'abara',
      text: 'You asked me once to ask again at the end, when there was something to sign. There is. Co-author?',
      emotion: 'neutral',
      if: { eq: ['coauthor', 'deferred'] },
      choices: [
        {
          text: 'Yes, now that I know what I would be signing.',
          set: { coauthor: true, coauthorTerms: 'late' },
          add: { canon: 1 },
          rel: { abara: 2 },
          then: [AB('Then we defend it together, whatever the committee decides.', 'warm')],
        },
        {
          text: 'No. The Atlas should stand on its own.',
          set: { coauthor: false },
          add: { plural: 1, nerve: 1 },
          then: [AB('I thought you might say that. I would have, at your age. Thank you for making me wait for it.', 'wry')],
        },
      ],
    },
    SATO('I\'m on the committee. Don\'t look at me like that, Sketch. I\'ll be fair. Horribly fair.', 'wry', { stage: ['abara', 'sato'] }),
    AB('Good luck, {name}. We have a Canon to defend, you and I.', 'warm', { stage: ['abara'], if: { eq: ['coauthor', true] } }),
    AB('Good luck, {name}. I mean that. I also mean to win.', 'warm', { stage: ['abara'], if: { ne: ['coauthor', true] } }),
  ],
};

export const CHAPTERS_9_12: Scene[] = [BEFORE_9, AFTER_9, BEFORE_10, AFTER_10, BEFORE_11, AFTER_11, BEFORE_12, AFTER_12];
