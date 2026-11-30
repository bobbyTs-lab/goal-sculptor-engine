import type { Scene } from '../types';
import { AB, MIN, N, NOTE, SATO, TAV, V } from './dsl';

/* ================================ I. The Deep Past ================================ */

export const BEFORE_1: Scene = {
  id: 'before-age-1',
  phase: 'before',
  age: 1,
  kicker: 'Chapter I · Before',
  title: 'Sepia Is Honest',
  setting: 'reading-room',
  weather: 'drizzle',
  stage: ['sato', 'vance'],
  theme: 'patterns',
  recap: 'Sato agreed, under protest, to judge your first race with Vance: who can reconstruct the sea cave\'s sequence best.',
  lines: [
    N('Morning, of a sort. The rain has thinned to the drizzle the porters call "the founders thinking".'),
    SATO('So you\'re Halvorsen\'s new one. Sato. Archaeology. I keep the things that can\'t talk.', 'amused'),
    SATO('First reconstruction is the sea cave. Deep past. Your sketch will stay sepia for a while. That\'s fine. Sepia is honest. Colour is a promise.'),
    V('Morning! I\'ve already dated three layers.', 'delighted'),
    SATO('Decimal has been here since six.', 'wry'),
    V('Six-fifteen. Precision matters.'),
    V('Rules of the race: we both reconstruct the cave\'s sequence. Whoever\'s sequence holds up better under Sato wins the point.'),
    SATO('I am not judging your race.', 'stern'),
    V('You\'re the only one who can.'),
    SATO('…Fine. I am judging your race.', 'tired'),
    SATO('And you\'ll notice the Atlas gives no date for when people became "modern". That isn\'t a gap. That\'s the argument.', 'thinking', { if: { tier: 2 } }),
    {
      who: 'sato',
      text: 'Where do you start, Sketch?',
      emotion: 'neutral',
      choices: [
        {
          text: 'With the dates. Numbers first.',
          set: { ch1Approach: 'dates' },
          rel: { vance: 1 },
          then: [SATO('Then read the plus-or-minus before the number. The plus-or-minus is the part that\'s true.', 'neutral')],
        },
        {
          text: 'With the layers. What lies on top of what.',
          set: { ch1Approach: 'layers' },
          rel: { sato: 1 },
          then: [SATO('Now you\'re speaking my language. Order first, dates second. A date without a layer is gossip.', 'warm')],
        },
        {
          text: 'With what would prove my sequence wrong. Then I look for exactly that.',
          if: { tier: 1 },
          set: { ch1Approach: 'falsify' },
          add: { calibration: 1 },
          then: [SATO('Someone\'s been reading Wren. Fine. Don\'t tell him it works; he\'ll be unbearable.', 'surprised')],
        },
      ],
    },
    V('May the best sequence win.', 'warm'),
    N('He taps his card. It now reads VANCE 0 · {name} 0. He has crossed out ATLAS.'),
    N('In the Atlas, beside the sketch of the cave, a note:', { setting: 'atlas-desk' }),
    NOTE('n1-a'),
  ],
};

export const AFTER_1: Scene = {
  id: 'after-age-1',
  phase: 'after',
  age: 1,
  kicker: 'Chapter I · After',
  title: 'Point to Decimal',
  setting: 'reading-room',
  weather: 'drizzle',
  stage: ['sato', 'vance'],
  theme: 'patterns',
  recap: 'Vance won the first point fairly: your two hearths could not be ordered within their error ranges, and he had refused to order them.',
  lines: [
    N('The cave hangs half-coloured in the projection well: the hearths resolved, the upper layers still in sepia.'),
    SATO('Right. Verdict. Sketch, your sequence is good. But you\'ve put one of the upper hearths before the other.'),
    SATO('Your own dates overlap. At the error ranges you quoted, you can\'t order them. Decimal didn\'t. He drew them side by side and wrote "unresolved".'),
    V('Which is the least exciting word I\'ve ever written. And it\'s right.', 'wry'),
    SATO('Point to Decimal.'),
    {
      who: 'narrator',
      text: 'He has won it fairly. How do you take it?',
      choices: [
        {
          text: '"Fair. Your point."',
          set: { ch1: 'conceded' },
          inc: { 'score-vance': 1 },
          add: { candour: 1 },
          rel: { vance: 1, sato: 1 },
          then: [
            V('Ugh. Gracious losers are the worst. Now I have to be a gracious winner.', 'amused'),
            N('He writes VANCE 1 on the card, then, after a moment, adds a small asterisk: *fairly.'),
          ],
        },
        {
          text: '"The layer above seals them both. Doesn\'t that order them?"',
          set: { ch1: 'contested' },
          inc: { 'score-vance': 1 },
          add: { nerve: 1 },
          then: [
            SATO('It caps them. It doesn\'t order them. Two people can both get home before midnight. That doesn\'t tell you who got in first.', 'neutral'),
            V('Good try, though. I tried it at seven. It didn\'t hold.', 'warm'),
            SATO('Point stands.'),
          ],
        },
        {
          text: '"Then the honest picture isn\'t a sequence at all, here."',
          set: { ch1: 'reframed' },
          inc: { 'score-vance': 1 },
          add: { calibration: 1, plural: 1 },
          rel: { sato: 1 },
          then: [
            SATO('Now that is the right sulk.', 'amused'),
            V('Annoyingly, that\'s my point, said better. I\'ll still take the point.', 'wry'),
          ],
        },
      ],
    },
    SATO('Halvorsen would have liked that, by the way. Two things side by side, labelled "unresolved". She\'d have framed it.', 'warm'),
    SATO('Next time somebody tells you "the first such-and-such was found at so-and-so", ask: the first, or the first found?', 'thinking', { if: { tier: 1 } }),
    N('Under the dating table, in the margin:', { setting: 'atlas-desk' }),
    NOTE('n1-b'),
    {
      who: 'narrator',
      text: 'Vance is already packing up.',
      choices: [
        {
          text: 'Look closer at her sketch of the cave mouth.',
          add: { calibration: 1 },
          then: [N('In tiny writing, tucked into the shading of the rock:'), NOTE('n1-c')],
        },
        {
          text: 'Close the Atlas. Enough deep time for one day.',
          rel: { vance: 1 },
          then: [V('Same time tomorrow? I\'ll bring biscuits. Not a bribe. A statistically significant gesture.', 'delighted')],
        },
      ],
    },
  ],
};

/* ================================ II. Seeds and Settlements ================================ */

export const BEFORE_2: Scene = {
  id: 'before-age-2',
  phase: 'before',
  age: 2,
  kicker: 'Chapter II · Before',
  title: 'Do Not Eat',
  setting: 'cloister',
  weather: 'rain',
  stage: ['sato', 'vance'],
  theme: 'technology',
  recap: 'In the cloister garden, Vance\'s population curve met Sato\'s skeletons. Each was right about something.',
  lines: [
    N('The cloister garden, where the Archive grows a bed of ancient wheat under a sign that says DO NOT EAT (SATO).'),
    V('Farming, in one graph. Before: a few million people, give or take a great deal. A few thousand years later: many times that. Farming wins. Next chapter.', 'delighted'),
    SATO('Graph this. Skeletons from early farming villages: worse teeth, more marks of childhood hunger and infection, and in some places shorter adults. Farming wins? Ask the farmers.', 'stern'),
    V('More people is the point. Evolution doesn\'t care if your teeth hurt.'),
    SATO('Historians should.', 'resolute'),
    V('…That\'s a good line. I hate that it\'s a good line.', 'thinking'),
    V('Though the bones don\'t all say the same thing, do they? I\'m told rice farmers\' teeth held up better than maize farmers\'.', 'thinking', { if: { tier: 2 } }),
    SATO('You read a bone report.', 'surprised', { if: { tier: 2 } }),
    V('I read the index of a bone report.', 'amused', { if: { tier: 2 } }),
    {
      who: 'narrator',
      text: 'They both look at you.',
      choices: [
        {
          text: '"Vance. In the long run, numbers decide what survives."',
          set: { ch2Lean: 'vance' },
          rel: { vance: 1 },
          then: [SATO('The long run is a nice place to stand. Nobody lives there.', 'wry')],
        },
        {
          text: '"Sato. The bones are the people the graph forgets."',
          set: { ch2Lean: 'sato' },
          rel: { sato: 1 },
          then: [V('The graph forgets everyone equally. That\'s what\'s fair about it.', 'neutral'), SATO('That\'s what\'s cold about it.', 'stern')],
        },
        {
          text: '"Both. More people living harder lives isn\'t a contradiction. It\'s the finding."',
          set: { ch2Lean: 'both' },
          add: { calibration: 1, plural: 1 },
          then: [N('A pause.'), SATO('…Fine.', 'tired'), V('…Fine. Don\'t do that. Don\'t make us agree. It\'s unsettling.', 'wry')],
        },
      ],
    },
    N('Pressed beside the granaries in the Atlas:', { setting: 'atlas-desk' }),
    NOTE('n2-a'),
  ],
};

export const AFTER_2: Scene = {
  id: 'after-age-2',
  phase: 'after',
  age: 2,
  kicker: 'Chapter II · After',
  title: 'A Very Slow Leap',
  setting: 'reading-room',
  weather: 'rain',
  stage: ['sato', 'vance'],
  theme: 'technology',
  recap: 'You argued about whether farming was a "revolution", and whether any technology is simply progress.',
  lines: [
    SATO('Your reconstruction\'s in colour where the grain stores are. The houses are still sketches. Good. You didn\'t guess.', 'warm'),
    V('My Canon draft is titled "The Agricultural Revolution: Humanity\'s Great Leap".', 'delighted'),
    SATO('Leap. It took thousands of years. Grandmothers were born and buried in the middle of your leap without noticing it.', 'stern'),
    V('"Humanity\'s Great Very Slow Walk" doesn\'t sell.', 'wry'),
    V('Honest question, though. Is any technology progress? Or is it just more?', 'thinking'),
    SATO('Ask me after you\'ve had toothache in a farming village with no dentist for nine thousand years.', 'amused'),
    {
      who: 'vance',
      text: 'Help me with the title, then.',
      emotion: 'neutral',
      choices: [
        {
          text: 'Keep "revolution". The consequences were revolutionary, even if the pace wasn\'t.',
          set: { ch2Title: 'revolution' },
          add: { nerve: 1 },
          rel: { vance: 1 },
          then: [SATO('Consequences, fine. Put the pace in the first paragraph or I put it in a review.', 'stern')],
        },
        {
          text: '"Transition". A slower word, and a truer one.',
          set: { ch2Title: 'transition' },
          add: { calibration: 1 },
          rel: { sato: 1 },
          then: [V('"Transition." It sounds like a bus timetable.', 'wry'), V('…It\'s right, isn\'t it.', 'tired')],
        },
        {
          text: 'Ask who gained and who paid, and title it after the answer.',
          set: { ch2Title: 'who' },
          add: { plural: 1, care: 1 },
          then: [V('"Who Paid for Farming." That\'s a chapter Okafor would write.', 'thinking'), SATO('That\'s a chapter worth reading.', 'warm')],
        },
      ],
    },
    N('By the burial ground on the plate:', { setting: 'atlas-desk' }),
    NOTE('n2-b'),
    {
      who: 'narrator',
      text: 'Sato is pulling on her boots.',
      choices: [
        {
          text: 'Ask her about the DO NOT EAT wheat.',
          rel: { sato: 1 },
          then: [
            SATO('Halvorsen planted it. I keep it alive out of spite.', 'amused'),
            SATO('She left a note about it. Of course she did. Look by the goat pens.', 'warm'),
            NOTE('n2-c'),
          ],
        },
        {
          text: 'Let them argue it out.',
          then: [V('Same time tomorrow, Sato? I\'ll bring a graph.', 'delighted'), SATO('Bring a spade.', 'wry')],
        },
      ],
    },
  ],
};

/* ================================ III. Rivers and Kings ================================ */

export const BEFORE_3: Scene = {
  id: 'before-age-3',
  phase: 'before',
  age: 3,
  kicker: 'Chapter III · Before',
  title: 'The Most Dangerous Colleague',
  setting: 'great-hall',
  weather: 'rain',
  stage: ['tavernier'],
  theme: 'who-writes',
  recap: 'Tavernier gave you Vance\'s Canon chapter on the river kingdoms to check, by the Archive\'s custom that a chapter is read by its author\'s most dangerous colleague.',
  lines: [
    N('Tavernier\'s study is a corner of the Great Hall behind a screen: a samovar, three thousand index cards, and a portrait of nobody in particular.'),
    TAV('Ah. Halvorsen\'s heir. Do sit. No, not that chair. That chair has opinions.', 'warm'),
    TAV('The Council has asked me to ask you to read this.', 'neutral'),
    N('A folder: CANON DRAFT · CHAPTER III · T. VANCE.'),
    TAV('Mr Vance wrote it in four days. It is lucid, elegant and annoyingly well punctuated. You will check it.', 'wry'),
    TAV('Why you? Because it is the Archive\'s custom that a chapter is checked by its author\'s most dangerous colleague. I drafted that custom. I remain, on the whole, proud of it.', 'amused'),
    {
      who: 'tavernier',
      text: 'Questions?',
      emotion: 'neutral',
      choices: [
        {
          text: '"Is this fair to Vance?"',
          set: { ch3Asked: 'fair' },
          add: { care: 1 },
          then: [TAV('Fairness is procedure applied to everyone. He checks your next chapter. I have already told him. He was delighted.', 'neutral')],
        },
        {
          text: '"What am I looking for?"',
          set: { ch3Asked: 'what' },
          then: [TAV('If I told you, you would find it. Ask of every claim where it comes from: who made the source, for whom, and why.', 'neutral')],
        },
        {
          text: '"Who decided which sources he could even use?"',
          if: { tier: 1 },
          set: { ch3Asked: 'archive' },
          add: { calibration: 1 },
          rel: { tavernier: 1 },
          then: [TAV('…A question about the archive rather than the author. You will go far, or be asked to leave.', 'surprised')],
        },
      ],
    },
    TAV('Mind you, he is very good. Most of it will be right. The art is finding the part that is not, and saying so in a way he can use.', 'thinking'),
    N('You open the Atlas at the river plate. Halvorsen got there first:', { setting: 'atlas-desk' }),
    NOTE('n3-a'),
  ],
};

export const AFTER_3: Scene = {
  id: 'after-age-3',
  phase: 'after',
  age: 3,
  kicker: 'Chapter III · After',
  title: 'The King\'s Wall',
  setting: 'cloister',
  weather: 'rain',
  stage: ['vance', 'tavernier'],
  theme: 'who-writes',
  recap: 'You found the flaw in Vance\'s chapter: a battle told from the victor\'s own temple walls. He took it with grace and rewrote it from both sides\' records.',
  lines: [
    N('You found it on page nine. His account of a great battle rests on the king\'s own temple walls, which celebrate a triumph.'),
    V('Go on. I can see it on your face. Where did I fall over?', 'warm'),
    {
      who: 'narrator',
      text: 'How do you put it?',
      choices: [
        {
          text: '"Your battle comes from the king\'s walls. He paid for that story. What does the other side\'s record say?"',
          set: { ch3Raised: 'question' },
          add: { calibration: 1 },
          rel: { vance: 1 },
          then: [
            V('…Less. The enemy\'s own account is far more measured. And some fifteen years later the two kingdoms made a treaty. Not what you\'d expect after a crushing victory.', 'thinking'),
          ],
        },
        {
          text: '"You\'ve taken royal propaganda as fact. That\'s a basic error."',
          set: { ch3Raised: 'blunt' },
          add: { nerve: 1 },
          rel: { vance: -1 },
          then: [V('Basic.', 'stern'), V('Fair. Ouch. But fair.', 'wry')],
        },
        {
          text: 'Take it straight to the Council: the chapter shouldn\'t pass as it stands.',
          set: { ch3Raised: 'council' },
          add: { nerve: 1 },
          rel: { tavernier: 1, abara: 1, vance: -1 },
          then: [TAV('Procedurally impeccable.', 'neutral'), V('…It would have been nice to hear it from you first.', 'sad')],
        },
      ],
    },
    V('Right. You\'re right. The walls are superb evidence of what the king wanted believed, and weak evidence of what happened on the day. I\'ll rewrite it from both sides\' records and say where they disagree.', 'resolute'),
    V('Though — and I\'m not wriggling — the walls still tell us something real. A king needed that victory badly enough to carve it everywhere. That\'s a fact about power.', 'thinking', { if: { tier: 2 } }),
    TAV('He is right about that. Propaganda is an excellent primary source, for the propagandist.', 'amused', { if: { tier: 2 } }),
    V('Point to you.', 'warm', { inc: { 'score-you': 1 } }),
    N('He writes it on the card without a flourish. It is, somehow, the most generous thing you have seen anyone do with a pencil.'),
    TAV('That was well done. Both of you.', 'warm', { if: { any: [{ eq: ['ch3Raised', 'question'] }, { eq: ['ch3Raised', 'blunt'] }] } }),
    TAV('Correctly done. Not yet well done. The difference is about four days, and you will learn it.', 'neutral', { if: { eq: ['ch3Raised', 'council'] } }),
    N('In the record office on the plate, a note:', { setting: 'atlas-desk', stage: ['tavernier'] }),
    NOTE('n3-b'),
    {
      who: 'narrator',
      text: 'Tavernier is gathering his index cards.',
      choices: [
        {
          text: 'Ask him what he would save from a fire.',
          rel: { tavernier: 1 },
          then: [
            TAV('The index cards. Then Yusra\'s letters to me. Then, if there were time, my dignity.', 'amused'),
            TAV('She would have saved the scribbles. She did, look. In the workmen\'s quarter.', 'warm'),
            NOTE('n3-c'),
          ],
        },
        {
          text: 'Thank him, and go and find Vance.',
          rel: { vance: 1 },
          then: [N('Vance is in the cloister, rewriting page nine on his knee. He does not look up, but he moves his umbrella so that it covers you both.')],
        },
      ],
    },
  ],
};

/* ================================ IV. The Axial Age ================================ */

export const BEFORE_4: Scene = {
  id: 'before-age-4',
  phase: 'before',
  age: 4,
  kicker: 'Chapter IV · Before',
  title: 'The Seal',
  setting: 'great-hall',
  weather: 'rain',
  stage: ['abara', 'tavernier'],
  theme: 'patterns',
  recap: 'The Provost told you the stakes: once the Canon is published, the Council will seal the contested reconstructions it supersedes.',
  lines: [
    AB('{name}. Walk with me. I\'ve read your drafts. You write as though every sentence will be cross-examined.', 'warm'),
    AB('Good. Here is something you should hear from me, not in a corridor.'),
    AB('When the Canon is published, the Council will seal the reconstructions it supersedes. The contested ones. Closed to the public; open only to Fellows, on application.', 'resolute'),
    TAV('"Sealed" is the Council\'s word. I proposed "rested". I was outvoted.', 'concerned'),
    AB('Let me be plain. Every year someone takes a disputed reconstruction and waves it on the news as proof of whatever they already believed. I am not trying to bury anything. I am trying to stop the Archive being used as a quarry for other people\'s arguments.', 'concerned'),
    {
      who: 'narrator',
      text: 'She waits for your answer. So, less obviously, does Tavernier.',
      choices: [
        {
          text: '"So the Canon decides what the public is allowed to doubt?"',
          set: { ch4Seal: 'oppose' },
          add: { nerve: 1, plural: 1 },
          then: [
            AB('The Canon decides what the Archive stands behind. The public may doubt anything it likes. It simply won\'t have our signature on the doubt.', 'stern'),
            TAV('Elegant. Wrong, but elegant.', 'wry'),
          ],
        },
        {
          text: '"I see the problem. Is sealing the only answer?"',
          set: { ch4Seal: 'amend' },
          add: { calibration: 1 },
          rel: { abara: 1, tavernier: 1 },
          then: [AB('Find me a better one before the centenary and I will put it to the Council myself. I mean that.', 'warm')],
        },
        {
          text: '"If it protects public trust, I can see the case for it."',
          set: { ch4Seal: 'accept' },
          add: { canon: 1 },
          rel: { abara: 1 },
          then: [TAV('You will notice nobody has asked the reconstructions.', 'wry'), AB('Lucien.', 'stern'), TAV('Provost.', 'neutral')],
        },
      ],
    },
    TAV('Your chapter is a good one to think with. An entire era, named by one philosopher in 1949, and now in every textbook. Periods are like Councils, my dear: far easier to create than to dissolve.', 'amused'),
    N('On the title page of the Axial plate:', { setting: 'atlas-desk' }),
    NOTE('n4-a'),
  ],
};

export const AFTER_4: Scene = {
  id: 'after-age-4',
  phase: 'after',
  age: 4,
  kicker: 'Chapter IV · After',
  title: 'Rested, Not Sealed',
  setting: 'roof',
  weather: 'drizzle',
  stage: ['tavernier'],
  theme: 'patterns',
  recap: 'On the roof, Tavernier admitted that the seal frightens him for the same reason he believes in procedure.',
  lines: [
    N('Tavernier takes the air on the roof above the reading room, under an umbrella older than you are.'),
    TAV('You have come to ask whether I will vote for the seal. Everyone has. You are the first who brought tea.', 'warm'),
    TAV('I wrote most of this Archive\'s procedures. Most of them protect people from clever colleagues. The seal will protect the public from clever arguments. It is the same instinct. That is what frightens me.', 'sad'),
    TAV('Now, your Axial Age. Did it happen? Did teachers across Eurasia turn inward at once, or did a philosopher in a ruined Europe need them to?', 'thinking'),
    {
      who: 'tavernier',
      text: 'Well?',
      emotion: 'neutral',
      choices: [
        {
          text: '"Something real happened in several places. The single \'age\' is the part we imposed."',
          set: { ch4Axial: 'part' },
          add: { calibration: 1 },
          rel: { tavernier: 1 },
          then: [TAV('A pattern with its edges sanded smooth. Yes. Most periods are.', 'warm')],
        },
        {
          text: '"It\'s a lens, not a fact. Useful until it starts doing the arguing for you."',
          set: { ch4Axial: 'lens' },
          add: { plural: 1 },
          then: [TAV('That is also my view of the Council.', 'amused')],
        },
        {
          text: '"It\'s real. The timing is too striking to be a coincidence."',
          set: { ch4Axial: 'real' },
          add: { nerve: 1 },
          then: [TAV('Striking, yes. But we notice what we have named. Test it on a map with a different centre, then tell me again.', 'neutral')],
        },
      ],
    },
    TAV('And the seal? I expect I shall vote for it. And I shall hope to be persuaded otherwise before the vote. That is, I am told, what the young call "complicated".', 'tired'),
    TAV('A word of advice. If you want to change my mind, do not argue against sealing. Argue for a better procedure. I am an old man. I cannot resist a better procedure.', 'wry', { if: { any: [{ tier: 2 }, { eq: ['ch4Seal', 'amend'] }] } }),
    N('On the map in the Atlas, in the corner:', { setting: 'atlas-desk' }),
    NOTE('n4-b'),
    {
      who: 'narrator',
      text: 'He is folding the umbrella.',
      choices: [
        {
          text: 'Ask him whether Halvorsen ever supported anything like the seal.',
          then: [
            TAV('Once. Long ago. Ask Minerva. No, don\'t. Ask the Atlas.', 'sad'),
            N('The only note on the facing page says:'),
            NOTE('n4-c'),
            MIN('If you are waiting for her to be consistent, Reader, bring a chair.', 'wry', { stage: ['minerva'] }),
          ],
        },
        {
          text: 'Leave him to the rain.',
          rel: { tavernier: 1 },
          then: [TAV('Thank you for the tea. It was terrible. I shall think of it fondly.', 'warm')],
        },
      ],
    },
  ],
};

export const CHAPTERS_1_4: Scene[] = [BEFORE_1, AFTER_1, BEFORE_2, AFTER_2, BEFORE_3, AFTER_3, BEFORE_4, AFTER_4];
