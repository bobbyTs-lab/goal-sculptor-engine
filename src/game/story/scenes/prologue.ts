import type { Scene } from '../types';
import { AB, MIN, N, NOTE, OK, SATO, TAV, V } from './dsl';

/**
 * The prologue: about five minutes. Rain, the register, the Atlas, the
 * Canon, Vance, and the note. Three choices that the story remembers:
 *  - how you open the Atlas (`open`): it shapes chapters 6, 10 and 12
 *  - how you answer Vance's race (`race`): chapters 5, 12 and the finale
 *  - who you show the note to (`noteTo`): chapters 6, 9, 12 and the finale
 */
export const PROLOGUE: Scene = {
  id: 'prologue',
  phase: 'prologue',
  kicker: 'Prologue',
  title: 'The Unfinished Atlas',
  setting: 'reading-room',
  weather: 'rain',
  stage: [],
  theme: 'who-writes',
  recap:
    'You signed the register on a wet night, inherited Dr Halvorsen\'s Unfinished Atlas, heard the Provost announce the Canon, met Teodor Vance, and found a note in the spine: "Finish it. Not the way they want."',
  lines: [
    N('Rain on the high windows of the Archive. The porters say it has rained here since the founding, and that the founders took it as a compliment.'),
    N('Below the windows: forty desks, eleven lamps lit, and a reading room that smells of dust, beeswax and wet wool.'),
    MIN('You are dripping on the floor, Reader. The floor is older than the building. Please drip on the mat.', 'stern', { stage: ['minerva'] }),
    MIN('I am Minerva. I keep the reading room. Yes, I am an owl. No, I will not be discussing my age. It is not relevant to anything you will read here.'),
    MIN('Ninety-nine years, eleven months and some days. Of rain, I mean. I do not count the Tuesdays.', 'wry'),
    MIN('New readers sign the register. Name, and the date. In ink. Pencil is for marginalia and cowards.', 'neutral', { input: 'name' }),
    MIN('{name}. Good. The Archive has never had one of those. That is a better start than most.', 'warm'),
    N('A cart rattles in from the loading door: two porters, a crate stencilled FRAGILE / HALVORSEN / DO NOT STACK, and a smell of cedar.'),
    MIN('They have sent it to you. Of course they have. Nobody else would take it.', 'surprised'),
    MIN('Dr Yusra Halvorsen. She rebuilt places from their evidence: walked them, measured them, argued with them. She died in the spring, with this unfinished.', 'sad'),
    N('Inside the crate: a book the size of a door, bound in boards gone soft at the corners. The Unfinished Atlas. Half its pages are maps. The rest are margins.', { setting: 'atlas-desk' }),
    MIN('Every reconstruction we make here begins as a sketch, and takes colour only where the evidence holds. Her Atlas is mostly sketches. She liked it that way. The Council did not.'),
    {
      who: 'narrator',
      text: 'The Atlas waits. How do you open it?',
      choices: [
        {
          text: 'At the contents page. Start where she meant me to.',
          set: { open: 'contents' },
          rel: { minerva: 1 },
          then: [
            MIN('Orderly. The contents page is the one page she finished. Look closer.', 'thinking'),
            N('Every chapter title has been crossed out and written again, differently. Some have been crossed out three times.'),
            MIN('She never stopped revising the order of the world. It made her very difficult to have to dinner.', 'wry'),
          ],
        },
        {
          text: 'Wherever it falls open. The page she read most.',
          set: { open: 'falls' },
          then: [
            N('It falls open at a city by a river: Fustat, Old Cairo. The page is soft with handling. A single peppercorn has been pressed into the gutter.'),
            MIN('Fustat. She went back to it more than to any other place. I never asked her why.', 'sad'),
            MIN('I should have.', 'sad'),
          ],
        },
        {
          text: 'At the margins first. The notes, not the maps.',
          set: { open: 'margins' },
          then: [
            MIN('You will get on.', 'amused'),
            N('The hand is small, slanting and impatient, and it has opinions about everything.'),
            NOTE('n0-margin'),
          ],
        },
      ],
    },
    N('On the flyleaf, in the same hand:'),
    NOTE('n0-flyleaf'),
    MIN('She wrote to whoever came next, on every page. As if she knew it would not be her.', 'sad'),
    N('A bell, three strokes, somewhere above the stacks.'),
    MIN('The Council. The Provost is announcing something, and she would like everyone to look surprised. Leave the Atlas. Bring yourself, and dry shoes if you own any.', 'wry'),

    // The Great Hall
    N('The Great Hall: banners for every school of the Archive, benches full, and rain coming down the tall windows like a slow argument.', {
      setting: 'great-hall',
      stage: [],
    }),
    N('Faces you will learn. At the back, a woman in a muddy field hat.'),
    SATO('If this is about the roof again, I am leaving.', 'tired', { stage: ['sato'] }),
    N('Near the front, a woman in a red coat, eating a pastry with great concentration.'),
    OK('Almond. Somebody paid too much for these, and I intend to find out who.', 'amused', { stage: ['okafor'] }),
    N('Beside the lectern, an old man in plum, muttering to nobody.'),
    TAV('She will say "unprecedented". I drafted the precedents. All of them.', 'wry', { stage: ['tavernier'] }),
    N('And one thin man in grey, by the door, who does not look up and will not, you suspect, applaud.', { stage: [] }),
    AB('Friends. Colleagues. Readers new and old. And Minerva, who is neither.', 'warm', { stage: ['abara'] }),
    AB('In a hundred years this Archive has rebuilt thousands of places from their evidence. We have walked through the past. And every year, the public trusts us a little less.'),
    AB('Not because we are wrong. Because we never finish. Every reconstruction has its dissent, every dissent its counter-dissent, and a family in the gallery goes home believing that historians can prove anything, and therefore nothing.', 'concerned'),
    AB('Let me be plain. For our centenary we will do something unprecedented.', 'resolute'),
    TAV('There it is.', 'tired', { stage: ['abara', 'tavernier'] }),
    AB('We will publish the Canon: one settled story of humanity, written by this Archive and signed by all its schools. One book a child can carry.', 'resolute', { stage: ['abara'] }),
    AB('Its spine will be the Unfinished Atlas of Dr Yusra Halvorsen, my teacher. Completed.'),
    TAV('"Completed." Yusra would have bitten her.', 'wry', { stage: ['abara', 'tavernier'] }),
    AB('Two new readers will draft its chapters, Age by Age. One has the Atlas. The other—'),
    N('The doors at the end of the hall bang open. A young man in a wet navy coat, with a furled umbrella and an armful of folders, skids to a halt on the very old floor.', { stage: ['abara'] }),
    V('—is here! Sorry, Provost. Teodor Vance. The lift stopped between floors, which was fine. I read the Atlas index.', 'delighted', { stage: ['abara', 'vance'] }),
    AB('All of it?', 'amused'),
    V('Eleven hundred entries. Forty-one of them say "see also: disagreement". I counted.'),
    AB('Then you two will have a great deal to discuss. The Council expects chapters as they are ready. Where the schools disagree, the Council will decide.', 'warm'),
    N('Applause. The man in grey by the door does not clap. He looks at the Atlas-shaped space beside you, and then at you, for slightly too long.'),

    // The cloister
    N('Afterwards, in the cloister. The rain has found its way under the arches.', { setting: 'cloister', stage: ['vance'] }),
    V('You\'re the one with the Atlas. Teodor. Vance. Either. I also answer to "oi".', 'warm'),
    V('Here\'s the thing. Twelve Ages, twelve chapters. I want to write them first and write them well, and I would rather do that against someone good.'),
    V('So. A race? I\'ve got a score card ready.', 'amused'),
    N('He has. It says VANCE 0 · ATLAS 0, in very neat capitals.'),
    {
      who: 'narrator',
      text: 'What do you tell him?',
      choices: [
        {
          text: '"You\'re on. Try not to cry when you lose."',
          set: { race: 'accepted' },
          add: { nerve: 1 },
          rel: { vance: 1 },
          then: [V('Trash talk on day one. Excellent. I have a good feeling about you.', 'delighted')],
        },
        {
          text: '"Why race? We could check each other\'s work."',
          set: { race: 'together' },
          add: { candour: 1 },
          rel: { vance: 1 },
          then: [
            V('Checking each other\'s work is what a race is, if you do it properly.', 'thinking'),
            V('Fine. A race with marking. Even better.', 'warm'),
          ],
        },
        {
          text: '"History isn\'t a race."',
          set: { race: 'declined' },
          then: [
            V('Everything is a race if you\'re slow enough. Fine. I\'ll keep score quietly. You won\'t even know you\'re winning.', 'wry'),
            N('You will know. He is very bad at quietly.'),
          ],
        },
      ],
    },
    V('One more thing. People will tell you the Canon is a terrible idea. Some of them are right about some of it.'),
    V('I\'m doing it anyway. I\'ll tell you why some time. When you\'ve earned it.', 'warm'),
    N('He goes, umbrella still furled, into the rain.', { stage: [] }),

    // The note
    N('Later. The reading-room lamps are down to three. The Atlas lies where you left it.', { setting: 'reading-room', stage: ['minerva'] }),
    N('As you close it, something slides from the spine: a slip of paper, folded once. The fold is soft, as if it has been opened and closed many times.'),
    NOTE('n0-finish'),
    MIN('…', 'surprised'),
    MIN('That is her hand. Her last hand. You can see the pen failing.', 'sad'),
    MIN('"They." She might have meant the Council. She might have meant the Provost. She might have meant herself, thirty years ago. Yusra never wrote a pronoun she did not intend to be argued over.', 'thinking'),
    {
      who: 'minerva',
      text: 'What will you do with it?',
      emotion: 'neutral',
      choices: [
        {
          text: 'Take it to the Provost. She should see what her teacher wrote.',
          set: { noteTo: 'abara' },
          add: { candour: 1 },
          rel: { abara: 1 },
          then: [MIN('Brave, or polite. We shall see which.', 'wry')],
        },
        {
          text: 'Show Vance. If we are racing, it should be a fair race.',
          set: { noteTo: 'vance' },
          rel: { vance: 1 },
          then: [MIN('Fair to him. Whether it is fair to her, I could not say.', 'thinking')],
        },
        {
          text: 'Keep it here, between you, me and the Atlas.',
          set: { noteTo: 'kept' },
          rel: { minerva: 1 },
          then: [
            MIN('Then it stays in the reading room, where she left it.', 'warm'),
            MIN('I can keep a secret. I have kept several. Not all of them were mine to keep.', 'sad'),
          ],
        },
      ],
    },
    MIN('Get some sleep, {name}. The past will keep. It is the present that will not.', 'warm'),
    N('Above the reading room the rain goes on, as if it, too, had something to finish.'),
  ],
};
