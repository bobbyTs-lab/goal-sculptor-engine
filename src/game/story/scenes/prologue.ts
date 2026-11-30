import type { Scene } from '../types';
import { AB, MIN, N, NOTE, TAV, V } from './dsl';

/**
 * The prologue: about two minutes, 23 to 25 screens before the reader walks
 * (it was 64 to 66). Rain, the register, the Atlas, the Canon, Vance, and the
 * note. Three choices that the story remembers:
 *  - how you open the Atlas (`open`): chapters 6, 10 and 12
 *  - how you answer Vance's race (`race`): chapter 5
 *  - who you show the note to (`noteTo`): chapters 6, 9 and 12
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
    MIN('You are dripping on the floor, Reader. The floor is older than the building. I am Minerva; I keep the reading room. Yes, I am an owl. No, we will not be discussing my age.', 'stern', { stage: ['minerva'] }),
    MIN('New readers sign the register. Name, in ink. Pencil is for marginalia and cowards.', 'neutral', { input: 'name' }),
    MIN('{name}. Good. The Archive has never had one of those. And you are just in time: something has come for you.', 'warm'),
    N('Two porters wheel in a crate stencilled FRAGILE / HALVORSEN / DO NOT STACK. Inside, a book the size of a door: the Unfinished Atlas. Half its pages are maps. The rest are margins.', { setting: 'atlas-desk' }),
    {
      who: 'minerva',
      text: 'It was Dr Yusra Halvorsen\'s. She rebuilt places from their evidence: each begins as a sketch and takes colour only where the evidence holds, and hers are mostly sketches. She died in the spring, with this unfinished. How will you open it?',
      emotion: 'sad',
      choices: [
        {
          text: 'At the contents page. Start where she meant me to.',
          set: { open: 'contents' },
          rel: { minerva: 1 },
          then: [MIN('Orderly. Look closer: every chapter title is crossed out and written again, some three times. She never stopped revising the order of the world. It made her very difficult to have to dinner.', 'wry')],
        },
        {
          text: 'Wherever it falls open. The page she read most.',
          set: { open: 'falls' },
          then: [
            N('It falls open at Fustat, Old Cairo. The page is soft with handling, and a single peppercorn is pressed into the gutter.'),
            MIN('She went back to Fustat more than to any other place. I never asked her why. I should have.', 'sad'),
          ],
        },
        {
          text: 'At the margins first. The notes, not the maps.',
          set: { open: 'margins' },
          then: [MIN('You will get on. The hand is small, slanting and impatient, and it has opinions about everything.', 'amused'), NOTE('n0-margin')],
        },
      ],
    },
    NOTE('n0-flyleaf'),

    // The Great Hall
    N('A bell calls the Archive to the Great Hall: a banner for every school, benches full. A muddy field hat at the back, a red coat eating a pastry, and by the door a thin man in grey who will not, you suspect, applaud.', {
      setting: 'great-hall',
      stage: ['abara'],
    }),
    AB('Friends. For a hundred years this Archive has rebuilt the past from its evidence, and every year the public trusts us a little less. Not because we are wrong. Because we never finish. So, for our centenary, something unprecedented.', 'concerned'),
    TAV('There it is. I drafted the precedents. All of them.', 'wry', { stage: ['abara', 'tavernier'] }),
    AB('The Canon: one settled story of humanity, signed by every school, one book a child can carry, built on my teacher\'s Unfinished Atlas. Completed. Two new readers will draft it; where the schools disagree, the Council decides. One has the Atlas. The other—', 'resolute', { stage: ['abara'] }),
    N('The doors bang open. A young man in a wet navy coat, with a furled umbrella and an armful of folders, skids to a halt on the very old floor.'),
    V('—is here! Sorry, Provost. Teodor Vance. The lift stuck between floors, so I read the Atlas index. Eleven hundred entries. Forty-one say "see also: disagreement". I counted.', 'delighted', { stage: ['abara', 'vance'] }),

    // The cloister
    V('You\'re the one with the Atlas. Twelve Ages, twelve chapters. I want to write them first and write them well, and I\'d rather do it against someone good. A race? I\'ve a score card ready.', 'warm', {
      setting: 'cloister',
      stage: ['vance'],
    }),
    {
      who: 'narrator',
      text: 'It says VANCE 0 · ATLAS 0, in very neat capitals. What do you tell him?',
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
          then: [V('Checking each other\'s work is what a race is, if you do it properly. Fine. A race with marking. Even better.', 'warm')],
        },
        {
          text: '"History isn\'t a race."',
          set: { race: 'declined' },
          then: [V('Everything is a race if you\'re slow enough. Fine. I\'ll keep score quietly. You won\'t even know you\'re winning.', 'wry'), N('You will know. He is very bad at quietly.')],
        },
      ],
    },
    V('People will tell you the Canon is a terrible idea. Some of them are right about some of it. I\'m doing it anyway. I\'ll tell you why when you\'ve earned it.', 'warm'),

    // The note
    N('Later, under the last three lamps, you close the Atlas, and a slip of paper slides from the spine. It is folded once, and the fold is soft, as if it had been opened and closed many times.', {
      setting: 'reading-room',
      stage: ['minerva'],
    }),
    NOTE('n0-finish'),
    {
      who: 'minerva',
      text: 'Her last hand. "They" might be the Council, or the Provost, or herself thirty years ago; Yusra never wrote a pronoun she did not intend to be argued over. What will you do with it?',
      emotion: 'thinking',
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
          then: [MIN('Then it stays where she left it. I can keep a secret. I have kept several. Not all of them were mine to keep.', 'sad')],
        },
      ],
    },
    MIN('Get some sleep, {name}. The past will keep. It is the present that will not.', 'warm'),
  ],
};
