import type { Scene } from '../types';
import { AB, FAIR, LEANED, MIN, N, NOTE, SATO, STRONG, TAV, V, WEAK } from './dsl';

/*
 * Each chapter's investigation (src/game/investigation/content) opens with its
 * own premise at the reconstruction and closes with its own epilogue. These
 * scenes frame them from the Archive: "before" sets the people and the stakes
 * without restating the case; "after" reflects on what the epilogue settled.
 */

/* ================================ I. The Deep Past (Ardales) ================================ */

export const BEFORE_1: Scene = {
  id: 'before-age-1',
  phase: 'before',
  age: 1,
  kicker: 'Chapter I · Before',
  title: 'Sepia Is Honest',
  setting: 'reading-room',
  weather: 'drizzle',
  stage: ['sato'],
  theme: 'patterns',
  recap: 'Sato agreed, under protest, to judge your first race with Vance: the first chapter on the red cave that she cannot knock down wins the point.',
  lines: [
    // Vance has gone ahead to the cave: the chapter's premise has him present his draft there, so he does not do it twice.
    N('Morning, of a sort. The rain has thinned to the drizzle the porters call "the founders thinking".'),
    SATO('So you\'re Halvorsen\'s new one. Sato. Archaeology. I keep the things that can\'t talk.', 'amused'),
    N('Taped to your desk, in very neat capitals: RACE RULES. WE BOTH FILE A CHAPTER. THE FIRST ONE SATO CAN\'T KNOCK DOWN WINS THE POINT. GONE AHEAD. T.V.'),
    SATO('Vance went ahead at six. I call him Decimal. He corrected me: six-fifteen.', 'wry'),
    SATO('I am not judging his race.', 'stern'),
    SATO('…I am judging his race. He asked nicely, and he brought biscuits.', 'tired'),
    SATO('Your first plate has a date everyone is fighting about. Your sketch will stay sepia for a while. That\'s fine. Sepia is honest. Colour is a promise.'),
    SATO('And notice that the famous date on that rock is not a date for the paint. Ask what it is a date of.', 'thinking', { if: { tier: 2 } }),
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
          text: 'With the layers. What grew over what.',
          set: { ch1Approach: 'layers' },
          rel: { sato: 1 },
          then: [SATO('Now you\'re speaking my language. Order first, dates second. A date without a layer is gossip.', 'warm')],
        },
        {
          text: 'With what would prove my chapter wrong. Then I look for exactly that.',
          if: { tier: 1 },
          set: { ch1Approach: 'falsify' },
          add: { calibration: 1 },
          then: [SATO('Someone\'s been reading Wren. Fine. Don\'t tell him it works; he\'ll be unbearable.', 'surprised')],
        },
      ],
    },
    SATO('One more rule, mine: I don\'t care who files first. I care whose chapter is still standing when I\'ve finished kicking it.', 'wry'),
    N('Halvorsen\'s plate for the cave is nearly empty: one line in the margin, in a hurried hand. You will read it properly on site.', { setting: 'atlas-desk', note: 'n1-a' }),
  ],
};

/*
 * The race point. The binding beat is that Vance wins a small point fairly:
 * he always takes one, for filing first. A strong chapter wins the reader the
 * race point as well.
 */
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
  recap: 'Sato judged the first race. Vance filed first and won his point fairly, with your word, "probably", in his chapter; how your own chapter stood up to her decided the rest.',
  lines: [
    N('The cave hangs in the projection well: the curtains of rock in colour, the painters\' alcove still a sketch.'),

    // A strong chapter: a small point to Vance for filing first, and the race point to the reader.
    SATO('Verdict. Decimal filed first, and once it said "probably", nothing I threw at his chapter stuck. That\'s a point. A small one, fairly won.', { if: STRONG }),
    SATO('But the race was for the chapter I couldn\'t knock down, and I kicked yours hardest: the seminar, your certainty ladder, the lot. It held. Point to Sketch as well.', 'warm', {
      if: STRONG,
      inc: { 'score-vance': 1, 'score-you': 1 },
      set: { pt1: 'shared' },
    }),
    V('One all, on day one. I filed first; you filed right. I\'m told that\'s a draw. It doesn\'t feel like one.', 'wry', { if: STRONG }),
    {
      who: 'narrator',
      text: 'He writes it on the card: VANCE {f:score-vance} · {name} {f:score-you}. How do you take it?',
      if: STRONG,
      choices: [
        {
          text: '"Fair. You filed first."',
          set: { ch1: 'conceded' },
          add: { candour: 1 },
          rel: { vance: 1, sato: 1 },
          then: [V('Gracious in a draw. That\'s worse than gracious in defeat. Now I have to be gracious too.', 'amused')],
        },
        {
          text: '"Filing first isn\'t a point. Filing right is."',
          set: { ch1: 'contested' },
          add: { nerve: 1 },
          then: [SATO('It\'s a point if I say so, and I said so. His is small. Yours isn\'t. Stop gloating.', 'neutral'), V('Please don\'t stop. It\'s very motivating.', 'warm')],
        },
        {
          text: '"Then his chapter has two authors and one honest verb."',
          set: { ch1: 'reframed' },
          add: { calibration: 1, plural: 1 },
          rel: { sato: 1 },
          then: [SATO('Now that is the right gloat.', 'amused'), V('Annoyingly generous. I\'ll take the point and give you the footnote.', 'wry')],
        },
      ],
    },

    // A fair or a weak chapter: the point is his, fairly.
    SATO('Verdict. Decimal filed first, and nothing I threw at it stuck. Point to Decimal.', { if: FAIR, inc: { 'score-vance': 1 }, set: { pt1: 'vance' } }),
    SATO('Verdict. Decimal filed first, and nothing I threw at it stuck. Yours wobbled when I pushed in the seminar. Point to Decimal.', 'neutral', {
      if: WEAK,
      inc: { 'score-vance': 1 },
      set: { pt1: 'vance' },
    }),
    V('With one word of yours in it. "Probably marked." It cost me my opening line.', 'wry', { if: { any: [FAIR, WEAK] } }),
    SATO('Fair\'s fair. His point. Your word.', { if: FAIR }),
    {
      who: 'narrator',
      text: 'He has won it fairly. How do you take it?',
      if: { any: [FAIR, WEAK] },
      choices: [
        {
          text: '"Fair. Your point."',
          set: { ch1: 'conceded' },
          add: { candour: 1 },
          rel: { vance: 1, sato: 1 },
          then: [
            V('Ugh. Gracious losers are the worst. Now I have to be a gracious winner.', 'amused'),
            N('He writes VANCE {f:score-vance} on the card, then, after a moment, adds a small asterisk: *fairly.'),
          ],
        },
        {
          text: '"I\'d have filed first if I\'d skipped the checking."',
          set: { ch1: 'contested' },
          add: { nerve: 1 },
          then: [
            SATO('And it would have said "painted", and I\'d have knocked it down by lunch. Point stands.', 'neutral'),
            V('For the record, I nearly skipped the checking too. You\'re a bad influence on my integrity.', 'warm'),
          ],
        },
        {
          text: '"Then the chapter has two authors and one honest verb."',
          set: { ch1: 'reframed' },
          add: { calibration: 1, plural: 1 },
          rel: { sato: 1 },
          then: [SATO('Now that is the right sulk.', 'amused'), V('Annoyingly generous. I\'ll take the point and give you the footnote.', 'wry')],
        },
      ],
    },

    // How the reader's own certainties sat against the evidence.
    SATO('Your certainty ladder, by the way: every rung where the crust put it, or near enough. Halvorsen would have framed it.', 'warm', { if: LEANED('good') }),
    SATO('One thing, Sketch. More than once on your ladder you went a rung higher than the crust allows. A crust says "no later than". Never "when".', 'stern', { if: LEANED('over') }),
    SATO('And you hedged things the crust does tell us. "No later than" is a finding, Sketch. Say it like one.', 'thinking', { if: LEANED('under') }),
    SATO('A crust grown over paint tells you "no later than". Never "when". Write it on your hand.', 'thinking', { if: { all: [{ tier: 1 }, LEANED(['mixed', 'none'])] } }),
    SATO('Halvorsen would have liked "probably". She collected good probablys the way other people collect stamps.', 'warm'),
    N('Under the dating table on the plate, in the margin:', { setting: 'atlas-desk' }),
    NOTE('n1-b'),
    {
      who: 'narrator',
      text: 'Vance is already packing up.',
      choices: [
        {
          text: 'Look closer at her sketch of the red curtains.',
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

/* ================================ II. Seeds and Settlements (Göbekli Tepe) ================================ */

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
  recap: 'In the cloister garden, Vance\'s population curve met Sato\'s skeletons. Each was right about something, and they made a bet about the hill.',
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
    V('Next stop is a hill where people raised great stone pillars before anyone round there farmed. Sato and I disagree about who lived on it. Loser buys dinner.', 'amused'),
    SATO('Bring your wallet, Decimal.', 'wry'),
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
  recap: 'Over a very small shared dinner you argued about whether farming was a "revolution", and whether any technology is simply progress.',
  lines: [
    SATO('Well. The hill\'s in colour and the plain below is still a sketch. Good: you didn\'t guess. I owe him half a dinner. Don\'t tell anyone it was half.', 'tired'),
    V('My Canon chapter is titled "The Neolithic Revolution: Humanity\'s Great Leap".', 'delighted'),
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

/* ================================ III. Rivers and Kings (Deir el-Medina) ================================ */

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
  recap: 'Tavernier gave you Vance\'s Canon chapter on the tomb-builders\' protest to check, by the Archive\'s custom that a chapter is read by its author\'s most dangerous colleague.',
  lines: [
    N('Tavernier\'s study is a corner of the Great Hall behind a screen: a samovar, three thousand index cards, and a portrait of nobody in particular.'),
    TAV('Ah. Halvorsen\'s heir. Do sit. No, not that chair. That chair has opinions.', 'warm'),
    N('A folder: CANON DRAFT · CHAPTER III · T. VANCE.'),
    TAV('Mr Vance wrote it in four days. It is lucid, elegant and annoyingly well punctuated.', 'wry'),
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
          text: '"Who decided which sources survived for him to use?"',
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
  title: 'Interested Is Not Wrong',
  setting: 'cloister',
  weather: 'rain',
  stage: ['vance', 'tavernier'],
  theme: 'who-writes',
  recap: 'You found the sourcing flaw in Vance\'s chapter. He withdrew it with grace, rewrote it, and asked who would hear first next time.',
  lines: [
    N('The cloister, after. Vance is on a bench with his rewritten chapter on his knee, rereading one sentence: "we can name its links but not the one that broke".'),
    V('You were right. I took one line in the journal as the explanation, because it explained everything. That should have been the warning.', 'resolute'),
    V('Though the scribe who kept that journal was one of the village\'s own. A partisan source can still be the best one we have.', 'thinking', { if: { tier: 2 } }),
    TAV('Precisely. Interested is not the same as wrong. Most of history was written by someone with a stake in it.', 'warm', { if: { tier: 2 } }),
    // The point is the reader's whatever the grades (binding beat: the reader finds the flaw); how they argued colours it.
    V('Point to you. A clean one. Tavernier says you held the seminar to the last question.', 'warm', { if: STRONG, inc: { 'score-you': 1 }, set: { pt3: 'you' } }),
    V('Point to you.', 'warm', { if: FAIR, inc: { 'score-you': 1 }, set: { pt3: 'you' } }),
    V('Point to you. You found it. Tavernier says the seminar was bumpier than the finding; I\'m only writing that down.', 'wry', { if: WEAK, inc: { 'score-you': 1 }, set: { pt3: 'you' } }),
    N('He writes it on the card without a flourish: VANCE {f:score-vance} · {name} {f:score-you}. It is, somehow, the most generous thing you have seen anyone do with a pencil.'),
    {
      who: 'vance',
      text: 'One thing, though. Next time you find something in my work, who hears first? Me, or the Council?',
      emotion: 'neutral',
      choices: [
        {
          text: '"You first. Always."',
          set: { ch3Raised: 'you-first' },
          add: { care: 1 },
          rel: { vance: 1 },
          then: [V('Thank you. I\'ll do the same. And I will find something. Brace.', 'warm')],
        },
        {
          text: '"The Council. That is what the custom is for."',
          set: { ch3Raised: 'council' },
          add: { nerve: 1 },
          rel: { tavernier: 1, vance: -1 },
          then: [TAV('Procedurally impeccable.', 'neutral'), V('…Fair. It still stings. Give me four days.', 'sad')],
        },
        {
          text: '"Whoever can fix it fastest."',
          set: { ch3Raised: 'depends' },
          add: { calibration: 1 },
          then: [V('A pragmatist. I can live with that. Mostly because it\'s usually me.', 'amused')],
        },
      ],
    },
    TAV('That was well done. Both of you.', 'warm', { if: { ne: ['ch3Raised', 'council'] } }),
    TAV('Correctly done. Not yet well done. The difference is about four days, and you will learn it.', 'neutral', { if: { eq: ['ch3Raised', 'council'] } }),
    TAV('And your report claimed precisely what the sources allowed, no more. You would be astonished how rare that is in this building.', 'warm', { if: LEANED('good') }),
    TAV('A note on your report, though: you found the flaw, and then claimed rather more than the flaw. Find the error and stop exactly there. It is harder than it sounds.', 'neutral', { if: LEANED('over') }),
    TAV('You might have written it with more confidence, incidentally. When the sources are clear, a historian may be clear too.', 'neutral', { if: LEANED('under') }),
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
          text: 'Thank him, and stay with Vance.',
          rel: { vance: 1 },
          then: [N('Vance goes back to his page. He does not look up, but he moves his umbrella so that it covers you both.')],
        },
      ],
    },
  ],
};

/* ================================ IV. The Axial Age (Xianyang) ================================ */

export const BEFORE_4: Scene = {
  id: 'before-age-4',
  phase: 'before',
  age: 4,
  kicker: 'Chapter IV · Before',
  title: 'A Word, Deferred',
  setting: 'great-hall',
  weather: 'rain',
  stage: ['abara', 'tavernier'],
  theme: 'patterns',
  recap: 'The Provost had a decision to tell you about contested reconstructions, and chose to wait until you had seen Xianyang.',
  lines: [
    AB('{name}. I promised you a word. Walk with me.', 'warm'),
    AB('I\'ve read your drafts. You write as though every sentence will be cross-examined. Good.'),
    AB('The Council has made a decision about contested reconstructions. I want to tell you properly, and I want you to have seen Xianyang first. You will understand why.', 'resolute'),
    TAV('An entire era named by one philosopher in 1949, and now in every textbook. Periods are like Councils, my dear: far easier to create than to dissolve.', 'amused'),
    {
      who: 'abara',
      text: 'Is that acceptable?',
      emotion: 'neutral',
      choices: [
        {
          text: '"Tell me now."',
          set: { ch4Word: 'now' },
          add: { nerve: 1 },
          then: [AB('No. Not because I am hiding it. Because I want you to judge it with the evidence in front of you. You of all people should approve.', 'stern')],
        },
        {
          text: '"After Xianyang, then."',
          set: { ch4Word: 'wait' },
          rel: { abara: 1 },
          then: [AB('Thank you. I will be plain with you when the time comes. I always am.', 'warm')],
        },
        {
          text: '"Is it about closing disputed reconstructions?"',
          if: { tier: 1 },
          set: { ch4Word: 'guessed' },
          add: { calibration: 1 },
          then: [AB('…You listen to the words people use. Yes. After Xianyang.', 'surprised'), TAV('This one will make an excellent Fellow. Or a dreadful enemy.', 'wry')],
        },
      ],
    },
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
  recap: 'The seal was announced. On the roof, Tavernier admitted that it frightens him for the same reason he believes in procedure, and asked whether the Axial Age was ever real.',
  lines: [
    N('Tavernier takes the air on the roof above the reading room, under an umbrella older than you are.'),
    TAV('You heard her. "Sealed." Everyone has come up here to ask whether I will vote for it. You are the first who brought tea.', 'warm'),
    TAV('I wrote most of this Archive\'s procedures. Most of them protect people from clever colleagues. The seal will protect the public from clever arguments. It is the same instinct. That is what frightens me.', 'sad'),
    {
      who: 'tavernier',
      text: 'And you? What do you make of it?',
      emotion: 'neutral',
      choices: [
        {
          text: '"So the Canon decides what the public is allowed to doubt."',
          set: { ch4Seal: 'oppose' },
          add: { nerve: 1, plural: 1 },
          then: [
            TAV('She would say the public may doubt anything it likes; it simply will not have the Archive\'s signature on the doubt.', 'neutral'),
            TAV('Elegant. Wrong, I think. But elegant.', 'wry'),
          ],
        },
        {
          text: '"I see the problem she\'s solving. Is sealing the only answer?"',
          set: { ch4Seal: 'amend' },
          add: { calibration: 1 },
          rel: { tavernier: 1, abara: 1 },
          then: [TAV('Find a better one before the centenary and I will second it. I am an old man. I cannot resist a better procedure.', 'warm')],
        },
        {
          text: '"If it protects public trust, I can see the case for it."',
          set: { ch4Seal: 'accept' },
          add: { canon: 1 },
          rel: { abara: 1 },
          then: [TAV('So can I. You will notice, though, that nobody has asked the reconstructions.', 'wry')],
        },
      ],
    },
    TAV('Now, your Axial Age. Did teachers across Eurasia really turn inward at once, or did a philosopher in a ruined Europe need them to?', 'thinking'),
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
    TAV('If you want to change my mind, do not argue against sealing. Argue for a better procedure.', 'wry', { if: { any: [{ tier: 2 }, { eq: ['ch4Seal', 'amend'] }] } }),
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
