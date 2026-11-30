/**
 * A small investigation used only by the Library's tests, so that the
 * catalogue's handling of investigations is exercised before the real
 * investigation content lands. It holds one document of each class: a
 * labelled composite, a real (paraphrased) letter, a work of scholarship and
 * a piece of in-game fiction.
 */
import type { Investigation } from '../investigation/types';

const look = {
  skin: '#b07a52',
  robe: '#e9e1cf',
  trim: '#2f4a6b',
  hair: '#2a1c14',
};

export const FIXTURE_INVESTIGATION: Investigation = {
  id: 'test-geniza',
  title: 'Test case: a letter from the geniza',
  age: 6,
  map: 'test-map',
  anchors: [{ id: 'desk', describe: 'a desk' }],
  sketchRegions: [],
  artDirection: 'none',
  setting: 'Fustat (Old Cairo) · 1140s',
  premise: [
    {
      who: 'minerva',
      text: 'A test premise about a letter kept in the geniza of the Ben Ezra Synagogue.',
    },
  ],
  goals: [{ text: 'Read the letter', done: 's-test-letter' }],
  skills: ['sourcing'],
  claims: [
    {
      id: 'c-test-geniza',
      text: 'The Ben Ezra Synagogue geniza preserved documents for centuries.',
      status: 'consensus',
      sources: [
        {
          author: 'Test Author',
          work: 'A Test Monograph on the Geniza',
          year: 1999,
          locator: 'ch. 1',
        },
      ],
    },
    {
      id: 'c-test-repeat',
      text: 'The same monograph is cited twice.',
      status: 'strong',
      sources: [
        {
          author: 'Test Author',
          work: 'A Test Monograph on the Geniza',
          year: 1999,
          locator: 'ch. 2',
        },
      ],
    },
  ],
  sources: [
    {
      id: 's-test-letter',
      title: 'Letter from an agent in Aden',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'An agent in Aden (composite)',
      date: 'c. 1140',
      place: 'Aden',
      audience: 'A merchant partner in Fustat',
      purpose: 'Report on a consignment of pepper to a trading partner',
      provenance: 'Kept in the genizah of the Ben Ezra Synagogue; now in Cambridge University Library (Taylor-Schechter collection).',
      translation: "Composite teaching document modelled on merchants' letters from the Cairo Geniza.",
      text: 'The sea took it, my brother.',
      probes: [{ id: 'p1', question: 'Who wrote it?', answer: 'An agent.' }],
      claims: ['c-test-geniza'],
    },
    {
      id: 's-test-real',
      title: 'A real letter, paraphrased',
      kind: 'letter',
      authenticity: 'authentic-paraphrase',
      creator: 'A merchant of Aden',
      date: 'c. 1145',
      place: 'Aden',
      provenance: 'Kept in the genizah of the Ben Ezra Synagogue; now in Cambridge University Library (Taylor-Schechter collection).',
      translation: 'Paraphrase of a published translation.',
      text: 'The pepper is sold.',
      probes: [{ id: 'p1', question: 'Who wrote it?', answer: 'A merchant.' }],
    },
    {
      id: 's-test-study',
      title: 'A test study of geniza trade',
      kind: 'scholarship',
      authenticity: 'authentic-paraphrase',
      creator: 'Test Author',
      date: '1999',
      place: 'A university press',
      provenance: 'Published book, paraphrased.',
      text: 'Trust rested on courts as well as reputation.',
      probes: [{ id: 'p1', question: 'What does it argue?', answer: 'Courts mattered.' }],
    },
    {
      id: 's-test-draft',
      title: 'A draft chapter',
      kind: 'scholarship',
      authenticity: 'composite',
      creator: 'Teodor Vance, reader of the Archive',
      date: 'This week',
      place: 'The Archive',
      provenance: 'Left on a desk.',
      translation: 'Composite teaching document modelled on popular summaries of geniza trade.',
      text: 'Merchants trusted only their kin.',
      probes: [{ id: 'p1', question: 'Who wrote it?', answer: 'Vance.' }],
    },
  ],
  clues: [],
  characters: [],
  hotspots: [],
  hypotheses: [],
  relations: [],
  breakthroughs: [],
  deductions: [],
  judgements: [],
  seminar: {
    id: 'sem-test',
    title: 'Test seminar',
    question: 'How was trust enforced?',
    briefing: [],
    positions: [],
    rounds: [],
    synthesis: [],
    scholars: [
      {
        name: 'Test Author',
        work: 'A Test Monograph on the Geniza',
        year: 1999,
        position: 'A test position.',
      },
    ],
  },
  transfer: {
    id: 't-test',
    title: 'Held-out letter',
    source: {
      id: 's-test-heldout',
      title: 'Another letter',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'A trader (composite)',
      date: 'c. 1150',
      place: 'Fustat',
      provenance: 'Composite.',
      translation: 'Composite teaching document modelled on geniza letters.',
      text: 'Held out.',
      probes: [{ id: 'p1', question: 'q', answer: 'a' }],
    },
    judgements: [],
    nextStep: [],
  },
  epilogue: [],
  apparatus: { established: [], inferred: [], disputed: [], fictional: [] },
};

export const FIXTURE_LOOK = look;
