import { NOTE_BY_ID } from '../notes';
import type { Scene } from '../types';
import { AB, MIN, MW, N, NOTE, OK, RAM, SATO, TAV, V, WREN } from './dsl';

/* ================================ IX. The Great Convergence ================================ */

export const BEFORE_9: Scene = {
  id: 'before-age-9',
  phase: 'before',
  age: 9,
  kicker: 'Chapter IX · Before',
  title: 'If Historians Can Prove Anything',
  setting: 'great-hall',
  weather: 'rain',
  stage: ['abara'],
  theme: 'power',
  recap: 'In her office the Provost told you why she wants the Canon, sincerely, and asked you to write it with her.',
  lines: [
    N('The Provost\'s office: a window on the rain, a desk under drifts of budget papers, and on the wall one framed page, a sketch from the Atlas, signed Y.H.'),
    AB('Sit. I\'ll be honest with you, because you\'ll find out anyway and I would rather be the one who told you.', 'neutral'),
    AB('Some years ago the Archive published a reconstruction of the silver trade. Two parliaments cited it in the same week: one to prove that trade made everyone rich, the other to prove it made everyone poor. Both quoted us accurately.', 'sad'),
    AB('Our funding committee asked me a simple question. "If historians can prove anything, why should we pay for history?" I didn\'t have an answer. I have been building one ever since. It is called the Canon.', 'resolute'),
    AB('You sent me her notebook. I read it in one night. She doubted everything. Including me, it seems.', 'sad', { if: { eq: ['notebook', 'abara'] } }),
    AB('You brought me her note on your first night. "Not the way they want." I have thought about it every day since. Help me make a Canon she could not sneer at.', 'warm', { if: { eq: ['noteTo', 'abara'] } }),
    AB('So I want you to write it with me. Co-author. Your name beside mine on the spine. You have her Atlas and, I think, her nerve. Use them inside the tent.', 'warm'),
    {
      who: 'abara',
      text: 'You needn\'t answer tonight.',
      emotion: 'neutral',
      choices: [
        {
          text: '"I\'ll think about it seriously."',
          set: { ch9Offer: 'considering' },
          rel: { abara: 1 },
          then: [AB('That is all I ask. Think it through the silver.', 'warm')],
        },
        {
          text: '"Why me, and not Vance?"',
          set: { ch9Offer: 'why' },
          then: [AB('Teodor will write a Canon whether I ask him or not. You might not. I need to persuade the one I don\'t already have.', 'amused')],
        },
        {
          text: '"What happens to the contradictions if I say yes?"',
          set: { ch9Offer: 'contradictions' },
          add: { nerve: 1 },
          then: [AB('They go in the notes. Honest ones. Better notes than any canon has ever had.', 'neutral'), AB('That isn\'t a yes, is it.', 'wry')],
        },
      ],
    },
    N('In the corridor, Okafor falls into step beside you with a paper bag of sugared almonds.', { setting: 'cloister', stage: ['okafor'] }),
    OK('She offered you the spine. I can see it on you. Before you answer, follow the silver: from the mines of Potosí, to Manila, to a Ming tax collector who wanted to be paid in it. Then decide whose story you are writing.', 'thinking'),
    OK('She left a note on the sugar wharf too. Read that one slowly.', 'sad'),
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
  setting: 'reading-room',
  weather: 'rain',
  stage: ['okafor', 'raman'],
  theme: 'power',
  recap: 'You argued with Okafor and Raman about why some societies became powerful, and gave the Provost your answer about co-authorship.',
  lines: [
    OK('Well? Your harbour is in full colour, silver everywhere. Did the West rise, or did it find something China wanted?', 'amused'),
    RAM('Compared with what, Amara? Compare regions with regions: the Yangzi delta with England, not "China" with "Europe".', 'neutral'),
    OK('Priya is right, and I hate it.', 'wry'),
    RAM('And say how thin the evidence is on each side. The Yangzi delta\'s wage series are far patchier than England\'s. We are comparing a portrait with a sketch.', 'thinking', { if: { tier: 2 } }),
    {
      who: 'raman',
      text: 'So why do some societies become powerful?',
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
    N('In the counting house on the plate:', { setting: 'atlas-desk' }),
    NOTE('n9-b'),
    N('The Provost is waiting by the Atlas stand when you look up.', { setting: 'reading-room', stage: ['abara'] }),
    AB('Well, {name}? Co-author?', 'neutral'),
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
  ],
};

/* ================================ X. Revolutions ================================ */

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
  recap: 'Minerva showed you Halvorsen\'s young, certain hand: "TAKE-OFF", crossed out thirty years later in a different ink, and left legible on purpose.',
  lines: [
    MIN('Come here. I want to show you her early hand.', 'neutral'),
    MIN('You see how upright it is? She wrote like that at thirty: straight lines, capitals, conclusions. She was very sure, very fast and very charming. Rather like someone we know.', 'wry'),
    NOTE('n10-a'),
    MIN('Now look underneath. Different ink. Thirty years later.', 'thinking'),
    { who: 'note', text: NOTE_BY_ID['n10-a'].revised as string },
    MIN('She never changed the printed edition. Only the margin.', 'sad'),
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
  recap: 'Tavernier confessed that the rule which kept Halvorsen\'s correction in pencil was his, and asked what you would do with it.',
  lines: [
    TAV('You have come about the margin. Minerva warned me. She said I would make a face.', 'tired'),
    TAV('The rule that a published reconstruction may not be amended, only superseded, is mine. I drafted it at thirty-five, to stop people quietly editing away their errors. It was meant to make errors visible.', 'sad'),
    TAV('Instead it made them permanent. Yusra asked me to let her correct her chapter. I said she would have to write a new one. She said she had no time to write the same book twice. So she wrote in pencil.', 'sad'),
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
          text: '"She could have written a new chapter. She chose the pencil."',
          set: { ch10Rule: 'hers' },
          add: { candour: 1 },
          then: [TAV('…Yes. She chose it. You are kinder to me than I deserve, and harder on her than she would mind.', 'thinking')],
        },
      ],
    },
    TAV('Your machines and mills: were they progress? Yusra\'s later answer was "yes, eventually, for most; not for the hand-loom weavers, ever". I have never managed to improve on that sentence.', 'thinking'),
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

/* ================================ XI. The Age of Extremes ================================ */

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
  recap: 'Wren showed you what the Canon\'s draft on the twentieth century leaves out: the abuse in Kenya\'s detention camps during the Emergency, omitted for "ongoing controversy".',
  lines: [
    N('The Canon\'s draft chapter on the century of extremes arrives on your desk with a note from the Provost: "For checking. Keep it calm."'),
    AB('Co-author. This is your chapter too, now.', 'neutral', { if: { eq: ['coauthor', true] }, stage: ['wren', 'abara'] }),
    WREN('Read page thirty-one. Then read what is not on page thirty-one.', 'neutral', { stage: ['wren'] }),
    N('The chapter moves from the world wars to decolonisation in clean, careful prose. It mentions the Emergency in Kenya in the 1950s in a single sentence, and moves on.'),
    WREN('The detention camps are not there. The abuse is not there. Nor are the files that were kept hidden for decades and released only after survivors went to court.', 'stern'),
    WREN('The draft cites "ongoing controversy".'),
    WREN('There is controversy. About numbers: how many were held, how many died. The abuse itself is another matter. The released files tended to confirm what the survivors said.', 'neutral'),
    WREN('A dispute about magnitude is not evidence of absence. If we let one pass for the other, we are not being neutral. We are choosing.', 'thinking', { if: { tier: 2 } }),
    {
      who: 'wren',
      text: 'What will you do?',
      emotion: 'neutral',
      choices: [
        {
          text: '"The chapter can say exactly that: what is established, and what is disputed."',
          set: { ch11Plan: 'evidence' },
          add: { calibration: 1 },
          rel: { wren: 1 },
          then: [WREN('Yes. In that order.', 'neutral')],
        },
        {
          text: '"Why is this the thing left out? Who asked for calm?"',
          set: { ch11Plan: 'who' },
          add: { nerve: 1 },
          then: [WREN('The Provost. For a reason she will tell you herself. It will be a good reason. That is what makes it hard.', 'neutral')],
        },
        {
          text: '"I want the survivors\' testimony in front of me, not only the files."',
          set: { ch11Plan: 'testimony' },
          add: { care: 1 },
          rel: { mwangi: 1 },
          then: [WREN('Mwangi has been waiting for someone to ask.', 'neutral')],
        },
      ],
    },
    N('In the record office on the plate, Halvorsen\'s hand, steadier than usual:', { setting: 'atlas-desk' }),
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
  recap: 'You argued, with care, for putting the omitted atrocity back into the Canon. The Provost listened, and it went back in.',
  lines: [
    AB('I know why you are here. Sit. Let me say my piece first; then you say yours, and I will listen. I promise I will listen.', 'tired'),
    AB('If we put it in, the centenary becomes a quarrel about empire. Every paper will run the disputed numbers, not the facts that are not disputed. The Canon will be remembered for a fight instead of for what it teaches.', 'concerned'),
    AB('You told me once you could see the case for the seal. Can you see the case for this?', 'neutral', { if: { eq: ['ch4Seal', 'accept'] } }),
    MW('My grandmother would not talk about the villages. The files did, in the end, after the survivors went to court. I would rather it had been her.', 'sad'),
    N('Nobody speaks for a moment. Mwangi does not say anything more about it, then or later.'),
    {
      who: 'narrator',
      text: 'Your turn. How do you argue?',
      choices: [
        {
          text: '"Put it in as the evidence stands: abuse attested by survivors and corroborated by the government\'s own files; the scale still disputed. Both, in that order."',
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
          then: [AB('A claim by omission. Yes. I have spent a career avoiding those, and here I am, drafting one.', 'sad')],
        },
        {
          text: '"Let the people who were there carry the chapter: testimony first, the files to corroborate it."',
          set: { ch11Argue: 'testimony' },
          add: { care: 2, plural: 1 },
          rel: { mwangi: 2 },
          then: [MW('Corroborated testimony. Not testimony as decoration, and not the files as the only judge.', 'resolute')],
        },
      ],
    },
    AB('…Put it back. In full, carefully, with the dispute where it belongs: on the numbers, not on whether it happened.', 'resolute', { set: { abaraListened: true } }),
    AB('I wanted a Canon with no fights in it. I am learning that a canon with no fights in it is a canon with no people in it.', 'tired'),
    WREN('You were right to be sure.', 'warm', { stage: ['wren'] }),
    N('In the margin of the plate:', { setting: 'atlas-desk' }),
    NOTE('n11-b'),
    N('And, on a space she seems to have left blank on purpose:'),
    NOTE('n11-c'),
  ],
};

/* ================================ XII. The Present as History ================================ */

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
  recap: 'Vance published his own Canon, under his own name, blanks and all. Minerva sent you to finish the last chapter: the present.',
  lines: [
    V('I\'ve published. This morning. Twelve chapters under my own name: A Canon of the Human Past. The Council can adopt it or not.', 'resolute'),
    V('It\'s good. It\'s clear. It has my blanks in it; you\'ll find them in the plague chapter.', 'warm'),
    V('And the preface says a trusted record is not the same thing as a single story. You said that to me in the cloister. It is credited. Page two.', 'warm', { if: { eq: ['ch5Reason', 'distinguish'] } }),
    V('I wanted to be first. I am. It\'s less fun than I expected.', 'tired'),
    V('Funny thing about writing the present: half my sources have already written to complain about my chapter.', 'amused', { if: { tier: 2 } }),
    V('I know what she wrote. "Not the way they want." I decided she was wrong. I might be wrong about that. That is what the Viva is for.', 'thinking', { if: { eq: ['noteTo', 'vance'] } }),
    {
      who: 'narrator',
      text: 'He is holding the book a little too tightly.',
      choices: [
        {
          text: '"Congratulations. Truly."',
          set: { ch12Vance: 'congrats' },
          rel: { vance: 1 },
          then: [V('Don\'t. I\'ll cry, and I have a launch at four.', 'warm')],
        },
        {
          text: '"Then the Council has a real choice to make."',
          set: { ch12Vance: 'choice' },
          add: { nerve: 1 },
          then: [V('It always did. Now it has two books to make it with.', 'amused')],
        },
        {
          text: '"You kept the blanks."',
          set: { ch12Vance: 'blanks' },
          rel: { vance: 1 },
          then: [V('Because of Wren. And Raman. And you. Mostly because they were true.', 'warm')],
        },
      ],
    },
    V('Final score, by the way: {f:score-vance} to me, {f:score-you} to you. I counted the plague as yours. Wren wouldn\'t let me call it a draw.', 'amused'),
    MIN('Finish the Atlas before the Council sits. The last chapter is the present. It is the hardest: the most evidence, and no distance at all.', 'neutral'),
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
  recap: 'Your Atlas was complete. The Council, with two books before it, convened the Viva.',
  lines: [
    N('The last plate resolves. All twelve Ages, from the sea cave to this room, in the colours the evidence allows: some full, some sepia, a few deliberately blank.'),
    MIN('It is finished. Or as finished as she would ever have let it be.', 'warm'),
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
    NOTE('n12-c'),
    N('Behind the endpaper your fingers find something you have never noticed: an envelope, sealed, addressed in her hand to C. You leave it where it is. It does not feel like yours to open.', { if: { flag: 'threadReady' } }),
    N('The bell, three strokes. The Great Hall, full again.', { setting: 'great-hall', weather: 'rain', stage: ['abara', 'tavernier'] }),
    AB('The Council has two texts before it: Mr Vance\'s Canon and your Atlas. We have decided to proceed as the Archive always does when it cannot decide.', 'neutral'),
    TAV('By examination.', 'amused'),
    AB('The Viva. You will defend your Atlas before a committee of the schools. Then the Council will decide what the centenary publishes, and what it seals.', 'resolute'),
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
    AB('Good luck, {name}. I mean that. I also mean to win.', 'warm', { stage: ['abara'] }),
  ],
};

export const CHAPTERS_9_12: Scene[] = [BEFORE_9, AFTER_9, BEFORE_10, AFTER_10, BEFORE_11, AFTER_11, BEFORE_12, AFTER_12];

