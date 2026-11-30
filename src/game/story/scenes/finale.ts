import type { Cond, Line, Scene } from '../types';
import { AB, MIN, MW, N, NOTE, OK, RAM, SATO, TAV, V, WREN } from './dsl';

/* ================================ The night before ================================ */

export const VIVA_BEFORE: Scene = {
  id: 'viva-before',
  phase: 'viva',
  kicker: 'The Viva · The night before',
  title: 'People Who Happen to Be Passing',
  setting: 'reading-room',
  weather: 'rain',
  stage: ['minerva'],
  theme: 'decisions',
  recap: 'The night before the Viva, everyone happened to be passing the reading room. You decided how you would open your defence.',
  lines: [
    N('The night before the Viva. The reading room is empty, which means it is full of people pretending to be passing.'),
    SATO('Passing. Obviously. Sketch: when they ask about the cave, start with the layer.', 'wry', { stage: ['minerva', 'sato'] }),
    SATO('You gave Decimal his point on your first day. I told the committee. Don\'t make that face; it was a compliment.', 'amused', { if: { eq: ['ch1', 'conceded'] } }),
    OK('Bread. Eat it. A hungry candidate concedes things they should not, and so does a hungry examiner.', 'warm', { stage: ['minerva', 'okafor'] }),
    TAV('I may not speak to a candidate before an examination. I am therefore not here. If I were here, I would say: answer the question you are asked, not the one you prepared.', 'amused', { stage: ['minerva', 'tavernier'] }),
    WREN('I am your second. A second may not coach the night before. I am permitted to say: good luck.', 'neutral', { stage: ['minerva', 'wren'] }),
    N('He has gone before you can answer.', { stage: ['minerva'] }),
    V('Can\'t stay. Conflict of interest: I\'m in the other corner. But here.', 'warm', { stage: ['minerva', 'vance'], if: { rel: ['vance', 2] } }),
    N('He presses something into your hand: the score card, soft at the corners. VANCE {f:score-vance} · {name} {f:score-you}.', { if: { rel: ['vance', 2] } }),
    V('Keep it. Whatever happens tomorrow, the scoring was mine and the improving was yours. Mostly. Some of it was mine.', 'warm', { if: { rel: ['vance', 2] }, set: { hasCard: true } }),
    V('Good luck. Genuinely. I want to beat your best, not your worst.', 'resolute', { stage: ['minerva', 'vance'], if: { relBelow: ['vance', 2] } }),
    MIN('Well. How will you open?', 'neutral', { stage: ['minerva'] }),
    {
      who: 'narrator',
      text: 'The committee will expect you to speak first.',
      choices: [
        {
          text: 'With the Atlas\'s weaknesses. Concede first, then defend what holds.',
          set: { vivaOpen: 'concede' },
          add: { candour: 1 },
          then: [MIN('Disarming. Be sure you know which parts hold.', 'thinking')],
        },
        {
          text: 'With my strongest argument, and let them come at it.',
          set: { vivaOpen: 'strongest' },
          add: { nerve: 1 },
          then: [MIN('Bold. Be ready to give ground where it is due, and only there.', 'thinking')],
        },
        {
          text: 'With a question: what would change their minds?',
          set: { vivaOpen: 'question' },
          add: { calibration: 1 },
          then: [MIN('Wren\'s opening. He will notice, and pretend not to.', 'amused')],
        },
      ],
    },
    MIN('She left one more note, inside the back cover, for the night before an examination. I have kept it for you.', 'warm'),
    NOTE('n13-a'),
    MIN('Sleep, {name}. It is still raining. It has never once stopped for an examination.', 'warm'),
  ],
};

/* ================================ The finale ================================ */

const E = (id: string): Cond => ({ eq: ['ending', id] });
const only = (c: Cond, lines: Line[]): Line[] => lines.map((l) => ({ ...l, if: l.if ? { all: [c, l.if] } : c }));

export const FINALE: Scene = {
  id: 'finale',
  phase: 'finale',
  kicker: 'Finale',
  title: 'The Council Decides',
  setting: 'reading-room',
  weather: 'rain',
  stage: ['minerva'],
  theme: 'who-writes',
  recap: 'The committee gave its verdict on your Atlas, and the Council decided what the centenary would publish and what it would seal.',
  lines: [
    N('The committee withdraws. You wait in the corridor outside the Great Hall with Minerva for forty minutes.'),
    MIN('Forty minutes is about average for a reprieve and short for a hanging. I offer that as data, not comfort.', 'wry'),
    MIN('You opened by conceding. Dr Raman wrote something down. I believe it was a compliment; her pen moved upwards.', 'thinking', { if: { eq: ['vivaOpen', 'concede'] } }),
    MIN('You opened with your strongest argument. Professor Tavernier straightened his tie. That is either very good or very bad.', 'thinking', { if: { eq: ['vivaOpen', 'strongest'] } }),
    MIN('You opened with a question. Tobias Wren nearly smiled. I have known him nine years and have never seen that.', 'amused', { if: { eq: ['vivaOpen', 'question'] } }),
    N('The doors open.', { setting: 'viva-hall', stage: ['abara', 'raman', 'sato'] }),
    AB('The committee has heard the candidate. Before the Council\'s decision, its observations.', 'neutral'),

    // calibration
    RAM('You were sure where the evidence was strong and unsure where it was thin. That is rarer than brilliance, and more use.', 'warm', { if: { eq: ['finCalibration', 'high'] } }),
    RAM('Mostly your certainty tracked your evidence. Twice it ran ahead. We noticed. You noticed too, which counts.', 'neutral', { if: { eq: ['finCalibration', 'mid'] } }),
    RAM('You were often surer than your evidence. Not wildly. But a committee notices the gap between a claim and its footnote.', 'concerned', { if: { eq: ['finCalibration', 'low'] } }),

    // concessions
    SATO('You gave ground where you should have and held it where you should have. Most people manage one or the other.', 'warm', { if: { eq: ['finConcession', 'balanced'] } }),
    OK('You conceded too readily. A good argument deserves a defender, and some of yours went undefended.', 'concerned', { if: { eq: ['finConcession', 'yielding'] }, stage: ['abara', 'raman', 'okafor'] }),
    SATO('You held every line. Some of them deserved holding. One or two you should have let go of.', 'neutral', { if: { eq: ['finConcession', 'unyielding'] } }),
    OK('You were careful. Perhaps too careful: we rarely heard you take a side, or give one up.', 'thinking', { if: { eq: ['finConcession', 'quiet'] }, stage: ['abara', 'raman', 'okafor'] }),

    // argument
    WREN('Your arguments survived my questions. Not all of them. Enough of them.', 'neutral', { if: { eq: ['finArgument', 'high'] }, stage: ['abara', 'wren', 'tavernier'] }),
    TAV('Sound, if occasionally ornamental. I say so as an expert in ornament.', 'amused', { if: { eq: ['finArgument', 'mid'] }, stage: ['abara', 'wren', 'tavernier'] }),
    WREN('Your arguments were honest. They were not yet strong enough to carry this room. Those are different things, and the second can change.', 'neutral', { if: { eq: ['finArgument', 'low'] }, stage: ['abara', 'wren', 'tavernier'] }),
    MW('And when we reached the chapter that was hardest to say, you let the people who were there say it.', 'warm', { if: { eq: ['ch11Argue', 'testimony'] }, stage: ['abara', 'wren', 'mwangi'] }),

    AB('The Council has deliberated. Its decision is this.', 'resolute', { stage: ['abara'] }),

    /* ----------------------------- The decision ----------------------------- */
    ...only(E('open'), [
      AB('The Council will not publish a Canon for the centenary. It will publish the Atlas, yours and hers, and open every reconstruction it cites, the contested ones first. Nothing will be sealed.', 'resolute'),
      AB('I argued against this for a year. I lost to a better argument, which is the only way I would have accepted losing.', 'sad'),
    ]),
    ...only(E('annotated'), [
      AB('The Council will publish the Canon under two names, mine and yours. Every chapter will carry its disputes in the text, where a reader can see them.', 'resolute'),
      WREN('And the seal?', 'neutral', { stage: ['abara', 'wren'] }),
      AB('Withdrawn. You cannot annotate a door you have locked.', 'warm'),
      TAV('One book a child can carry, with the arguments written into it. Yusra\'s method in the Provost\'s binding. I never thought I would see the day.', 'delighted', { stage: ['abara', 'tavernier'] }),
    ]),
    ...only(E('two-books'), [
      AB('The Council cannot choose between Mr Vance\'s Atlas and yours, and has decided, narrowly, that it should not have to. Both will be published together, cross-referenced. Where they disagree, each will say so and point to the other.', 'neutral'),
      AB('No Canon. No seal. Two honest books, and a public that will have to do some reading. Heaven help us all.', 'wry'),
      V('Two books! One shelf! Mine on the left, obviously.', 'delighted', { stage: ['abara', 'vance'] }),
      MIN('By author, Halvorsen goes on the left.', 'neutral', { stage: ['vance', 'minerva'] }),
      V('…Point to the Atlas.', 'amused'),
    ]),
    ...only(E('minority'), [
      AB('The Council adopts a Canon for the centenary, built on Mr Vance\'s Atlas.', 'neutral', { if: { ne: ['coauthor', true] } }),
      AB('The Council adopts the Canon we began together as its centenary text, in its plainest form.', 'neutral', { if: { eq: ['coauthor', true] } }),
      AB('It also accepts, by a single vote, a motion from Professor Tavernier: your Atlas will be bound into every copy as a minority report, and the reconstructions it relies on will stay open.', 'neutral'),
      AB('Your name stays on the spine. Your disputes move to the back of the book. I am sorry. It was that or lose the vote.', 'sad', { if: { eq: ['coauthor', true] } }),
      TAV('Procedure: the protection of the weak against the clever. Today the weak was you, and you were cleverer than I expected.', 'warm', { stage: ['abara', 'tavernier'] }),
    ]),
    ...only(E('sealed'), [
      AB('The Council adopts Mr Vance\'s Atlas as the Canon for the centenary. The contested reconstructions it supersedes will be sealed.', 'resolute'),
      AB('Your Atlas is not among them. At my request, the Council has agreed that it stays here, in the reading room, open to any reader who signs the register.', 'sad'),
      AB('The chapter on the Emergency stays as you argued it: in full, with the dispute on the numbers. That much I could promise, and did.', 'resolute', { if: { flag: 'abaraListened' } }),
      TAV('It was not a bad defence. It was not good enough for this Council. Those are different, and the second can be mended.', 'warm', { stage: ['abara', 'tavernier'] }),
    ]),

    /* ----------------------------- The letter to C. ----------------------------- */
    N('The hall empties. The Provost stays behind, alone, looking at the benches. In your hand is the envelope you found behind the Atlas\'s endpaper and never opened. It is addressed, in Halvorsen\'s hand, to C.', {
      if: { flag: 'finThread' },
      stage: ['abara'],
    }),
    {
      who: 'narrator',
      text: 'What do you do with it?',
      if: { flag: 'finThread' },
      choices: [
        {
          text: 'Give the Provost Halvorsen\'s letter.',
          set: { letter: 'given' },
          rel: { abara: 2 },
          then: [
            AB('That is her hand. And that is my initial.', 'surprised'),
            NOTE('n13-c'),
            AB('She called me C. Nobody has called me that in thirty years.', 'sad'),
            AB('Wrong about how, not about why. …So was I.', 'sad'),
            AB('Thank you, {name}. You kept the contradictions. She was right to wait for you.', 'warm'),
          ],
        },
        {
          text: 'Leave it sealed in the Atlas, where she put it.',
          set: { letter: 'kept' },
          then: [MIN('Some letters are for a person and some are for the record. It will be here when she is ready to ask for it.', 'thinking', { stage: ['minerva'] })],
        },
      ],
    },

    /* ----------------------------- The epilogue ----------------------------- */
    ...only(E('open'), [
      N('Spring. The Archive opens the Atlas to the public. There are queues in the rain.', { setting: 'dawn', weather: 'drizzle', stage: ['minerva'] }),
      N('A child asks Minerva why the sea cave is still half in sepia.'),
      MIN('Because nobody knows yet. Would you like to be the one who finds out?', 'warm'),
      N('The funding committee is not impressed. The Archive\'s budget is cut by a fifth. Okafor prices the cut in loaves and pins the figure to the door of the Great Hall.'),
      AB('I have stepped down from the Canon project. I am going back to reading sources. They are also fiction, mostly, but better written than budgets.', 'wry', { stage: ['abara'] }),
    ]),
    ...only(E('annotated'), [
      N('Autumn. Schools receive the Canon. Each chapter has a box headed "Where historians disagree".', { setting: 'dawn', weather: 'drizzle', stage: ['minerva'] }),
      N('A teacher writes to the Archive: "My class argued for an hour about the farming chapter. Nobody has ever argued with a textbook in my classroom before." Minerva files the letter under Evidence.'),
      SATO('You cut my unresolved hearths down to a note.', 'stern', { stage: ['sato'] }),
      SATO('…It\'s a good note.', 'tired'),
    ]),
    ...only(E('two-books'), [
      N('The booksellers sell them in a single slipcase. A newspaper runs the headline HISTORIANS STILL CANNOT AGREE. Okafor has it framed for the reading room.', { setting: 'dawn', weather: 'sunshower', stage: ['minerva'] }),
    ]),
    ...only(E('minority'), [
      N('Most readers never open the back half. Some do. A few write to the Archive about it every week, and Mwangi answers every letter by hand.', { setting: 'reading-room', weather: 'rain', stage: ['minerva'] }),
      N('Someone has put a bucket under the leak in the reading-room roof. Minerva says this is what progress looks like.'),
    ]),
    ...only(E('sealed'), [
      N('The centenary is a success. The Canon is clear, trusted, and widely read. In every interview Vance says the same thing: "That Atlas made my book honest." He means it.', { setting: 'reading-room', weather: 'rain', stage: ['minerva'] }),
      N('Months later, a new reader stands dripping on the old floor.'),
      MIN('Please drip on the mat.', 'stern'),
      MIN('That? That is the Unfinished Atlas. Would you like to see the margins?', 'warm'),
      N('That night you write in the margin yourself, for the first time. Small, slanting, impatient. For whoever comes next.'),
    ]),

    /* ----------------------------- Codas ----------------------------- */
    N('Afterwards, the cast scatters to its corners of the Archive.', { stage: ['vance'] }),
    V('No more score cards. It was always going to be a draw. I just liked counting.', 'warm', { if: E('two-books') }),
    V('I wrote the Canon\'s "here is where I was wrong" boxes for the plague and the conquest. Best job I have ever had.', 'delighted', { if: E('annotated') }),
    V('Mine is the clearest book on the shelf and yours is the truest. People buy clear and quote true. We are both going to be fine.', 'warm', { if: E('open') }),
    V('The minority report is better than my book. I have told everyone. Nobody believes me, which is very hurtful.', 'amused', { if: E('minority') }),
    V('I won. I keep waiting for it to feel like winning. Come to dinner. Bring the Atlas. Bring your worst objections.', 'tired', { if: E('sealed') }),
    V('You still have the card? Good. Don\'t frame it. I\'ll want a rematch.', 'amused', { if: { flag: 'hasCard' } }),
    SATO('Sketch. Dig with me this summer. Real mud, no Councils.', 'warm', { if: { rel: ['sato', 2] }, stage: ['sato'] }),
    OK('My aunt used to say… no. I invented her. I say it: you argued like someone who had eaten properly.', 'amused', { if: { rel: ['okafor', 2] }, stage: ['okafor'] }),
    TAV('The amendment passed. Reconstructions may now carry their own revisions, dated and signed. I have dedicated it to a pencil.', 'warm', { if: { any: [{ eq: ['ch10Rule', 'amend'] }, { eq: ['ch10Rule', 'errata'] }] }, stage: ['tavernier'] }),
    TAV('I should be honoured to be cited by you.', 'warm', { if: { rel: ['tavernier', 2] }, stage: ['tavernier'] }),
    WREN('You were right to be sure, more often than I expected. I am revising my estimate.', 'warm', { if: { rel: ['wren', 2] }, stage: ['wren'] }),
    RAM('Publish your error bars. Then publish again.', 'warm', { if: { rel: ['raman', 1] }, stage: ['raman'] }),
    MW('Next time, let me tell you about someone. There are always more names.', 'warm', { if: { rel: ['mwangi', 2] }, stage: ['mwangi'] }),

    MIN('{name}.', 'neutral', { setting: 'reading-room', stage: ['minerva'] }),
    MIN('You stopped needing me to correct you some time ago. I find I mind less than I expected.', 'warm'),
    MIN('You left her last page blank. Somebody will be grateful.', 'warm', { if: { eq: ['blankPage', 'blank'] } }),
    MIN('Your list of doubts at the back has already been borrowed twice.', 'amused', { if: { eq: ['blankPage', 'doubts'] } }),
    MIN('She would have hated the dedication. I read it every morning.', 'sad', { if: { eq: ['blankPage', 'dedication'] } }),

    N('The rain stops. Nobody at the Archive can remember it stopping before. Minerva records the time to the minute and declines to draw any conclusion from it.', { if: E('open'), weather: 'clear', setting: 'dawn' }),
    N('The rain eases. Not stopping: easing. Minerva calls it a compromise in meteorological form.', { if: E('annotated'), weather: 'drizzle', setting: 'dawn' }),
    N('Rain and sunlight at once. Minerva says a sun shower does not count, and then watches it for a long time.', { if: E('two-books'), weather: 'sunshower', setting: 'dawn' }),
    N('The rain goes on. The bucket under the leak fills slowly, and somebody empties it before it overflows. Somebody always does.', { if: E('minority'), weather: 'rain' }),
    N('It is still raining. Minerva has started counting again. The Atlas is open on its stand, and the margins are waiting.', { if: E('sealed'), weather: 'rain' }),
    N('CHRONICLE · The Unfinished Atlas'),
  ],
};
