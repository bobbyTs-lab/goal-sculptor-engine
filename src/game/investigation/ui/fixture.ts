/**
 * A small but complete investigation used ONLY by the UI tests and dev
 * screenshots (the DEV-only `inv-dev` overlay). It lives outside content/ so
 * it is never auto-discovered as a playable Age.
 *
 * Every person, document and event in it is invented and labelled so. The
 * background claims and the seminar's reading list cite real works only.
 */
import type { Investigation } from '../types';

export const FIXTURE: Investigation = {
  id: 'fx-light-bale',
  title: 'The Light Bale',
  age: 6,
  map: 'age06-fustat',
  setting: 'Fustat (Old Cairo) · test case',
  anchors: [
    { id: 'warehouse', describe: 'The merchants’ warehouse, bales stacked to the rafters.' },
    { id: 'scale', describe: 'The great warehouse scale and the weigher’s bench.' },
    { id: 'quay', describe: 'The river landing where Nile boats unload.' },
  ],
  sketchRegions: ['warehouse', 'quay'],
  artDirection: 'Night; lamplight on mudbrick and palm-rope; river mist over the quay.',
  premise: [
    { who: 'minerva', text: 'A small case, reader, to keep your hand in. A sealed bale reached the Fustat warehouse lighter than the agent’s letter said.' },
    { who: 'p-fx-partner', text: 'Somebody took what is mine. Find out who, or tell me why I am wrong.' },
    { who: 'minerva', text: 'Everything in this case is invented for practice. The method is not.' },
  ],
  goals: [
    { text: 'Hear what the partner suspects', done: 's-fx-letter' },
    { text: 'Find out what the weigher recorded', done: 's-fx-tally' },
    { text: 'Examine the bale’s seal on the quay', done: 's-fx-seal' },
    { text: 'Work out whether the bale was opened', done: 'b-fx-sealed' },
    { text: 'Explain the missing weight', done: 'd-fx-weight' },
    { text: 'Defend a view in the seminar', done: 'seminar' },
    { text: 'Judge a document you have never seen', done: 'transfer' },
  ],
  skills: ['sourcing', 'corroboration', 'argument'],
  claims: [
    {
      id: 'c-fx-geniza',
      text: 'The Cairo Geniza was a storeroom of the Ben Ezra synagogue in Fustat, where worn writings were set aside rather than destroyed because they might bear the name of God.',
      status: 'consensus',
      sources: [
        { author: 'Adina Hoffman and Peter Cole', work: 'Sacred Trash: The Lost and Found World of the Cairo Geniza', year: 2011 },
        { author: 'S. D. Goitein', work: 'A Mediterranean Society, Vol. I: Economic Foundations', year: 1967 },
      ],
    },
    {
      id: 'c-fx-letters',
      text: 'Merchants whose papers survive in the Geniza managed agents in distant places through letters, gossip and the law.',
      status: 'strong',
      sources: [{ author: 'Jessica L. Goldberg', work: 'Trade and Institutions in the Medieval Mediterranean: The Geniza Merchants and their Business World', year: 2012 }],
    },
    {
      id: 'c-fx-enforcement',
      text: 'How far a reputation-based coalition, rather than courts, kept these agents honest is disputed.',
      status: 'disputed',
      sources: [
        { author: 'Avner Greif', work: 'Reputation and Coalitions in Medieval Trade: Evidence on the Maghribi Traders', year: 1989, locator: 'Journal of Economic History 49 (4), 857–882' },
        { author: 'Jeremy Edwards and Sheilagh Ogilvie', work: 'Contract enforcement, institutions, and social capital: the Maghribi traders reappraised', year: 2012, locator: 'Economic History Review 65 (2), 421–444' },
      ],
    },
    {
      id: 'c-fx-case',
      text: 'The bale, its agent, the weigher, the partner and every document in this case are invented.',
      status: 'fiction',
      sources: [],
      note: 'A practice case for testing the investigation interface.',
    },
  ],
  sources: [
    {
      id: 's-fx-letter',
      title: 'The agent’s letter',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Yahya, the agent (a composite character)',
      date: 'Spring, test year',
      place: 'The river landing',
      audience: 'Nathan, his partner in Fustat',
      purpose: 'To report a shipment and its weight',
      provenance: 'Kept by the partner; handed to you in the warehouse.',
      translation: 'Composite teaching document modelled on the business letters of the Cairo Geniza, invented for this test case.',
      text: 'To my partner Nathan, may God keep him.\nI loaded the bale at the landing on the second day of the week and closed it with my own seal. It weighed as I have written in the margin.\nThe skiff shipped water as we pushed off, and the wrapper took a soaking, but the goods inside are sound.\nWrite to me with the Fustat price before you sell.',
      probes: [
        { id: 'audience', question: 'Who was it written for?', answer: 'The partner who pays him his share. An agent writing to his paymaster has every reason to sound careful and blameless.' },
        { id: 'margin', question: 'Is the weight in the same hand and ink?', answer: 'No. The figure in the margin is in a darker ink, added after the letter was written.', gives: ['k-fx-later-ink'] },
      ],
      gives: ['k-fx-agent', 'k-fx-landing'],
      claims: ['c-fx-letters', 'c-fx-case'],
    },
    {
      id: 's-fx-tally',
      title: 'The weigher’s tally',
      kind: 'record',
      authenticity: 'composite',
      creator: 'Hasan, weigher of the warehouse (a composite character)',
      date: 'Nine days later, test year',
      place: 'The Fustat warehouse',
      audience: 'The warehouse’s own books',
      purpose: 'To record what each bale weighed on arrival',
      provenance: 'Copied for you from the warehouse daybook.',
      translation: 'Composite teaching document modelled on no single record: an invented warehouse tally for this test case.',
      text: 'Received: one bale for Nathan. Seal whole, mark of Yahya.\nWeighed on the great scale: lighter than the letter by about a tenth.\nWrapper dry. Noted at the second hour.',
      probes: [
        { id: 'when', question: 'What state was the bale in when weighed?', answer: 'The tally says the wrapper was dry. A soaked wrapper dries out over a nine-day passage.', gives: ['k-fx-damp'] },
        { id: 'interest', question: 'Does the weigher gain from either answer?', answer: 'Not obviously. He is paid by the warehouse, not by the partner or the agent: a fairly disinterested witness.' },
      ],
      gives: ['k-fx-weigher', 'k-fx-warehouse', 'k-fx-unbroken'],
      claims: ['c-fx-case'],
    },
    {
      id: 's-fx-seal',
      title: 'The seal on the bale',
      kind: 'object',
      authenticity: 'composite',
      creator: 'Pressed by whoever closed the bale',
      date: 'Spring, test year',
      place: 'The quay',
      purpose: 'To show the bale had not been opened',
      provenance: 'Still on the bale’s cord, on the quay.',
      translation: 'Composite teaching document modelled on no single object: an invented seal for this test case.',
      text: 'A disc of dark clay pressed over the knot of the bale’s cord. The impression shows a mark like a palm frond. It is whole, with no crack and no second impression.',
      probes: [{ id: 'copy', question: 'Does a whole seal prove nobody opened the bale?', answer: 'It shows only that whoever closed the bale had the mark, or a copy of it.', gives: ['k-fx-before'] }],
      claims: ['c-fx-case'],
    },
  ],
  clues: [
    { id: 'k-fx-agent', label: 'Yahya the agent', category: 'person' },
    { id: 'k-fx-weigher', label: 'Hasan the weigher', category: 'person' },
    { id: 'k-fx-landing', label: 'the river landing', category: 'place' },
    { id: 'k-fx-warehouse', label: 'the warehouse', category: 'place' },
    { id: 'k-fx-water', label: 'river water', category: 'cause' },
    { id: 'k-fx-unbroken', label: 'the whole seal', category: 'thing' },
    { id: 'k-fx-damp', label: 'the dried wrapper', category: 'thing' },
    { id: 'k-fx-later-ink', label: 'the later ink', category: 'thing' },
    { id: 'k-fx-before', label: 'before sealing', category: 'time' },
  ],
  characters: [
    {
      id: 'p-fx-partner',
      name: 'Nathan',
      role: 'Partner in the venture',
      composite: true,
      look: { skin: '#e0b48f', robe: '#2a3a4a', trim: '#e8dcc0', hair: '#2a1a10', hat: 'cap', prop: 'none' },
      anchor: 'warehouse',
      brief: 'Owns half the goods; suspects the agent; impatient, but honest about what he does not know.',
      greeting: [
        { who: 'p-fx-partner', text: 'You are the Archive’s reader? Good. Then read this.' },
        { who: 'narrator', text: 'He taps a folded letter against the bale as if it had insulted him.' },
      ],
      topics: [
        {
          id: 'suspicion',
          label: 'Your suspicion',
          lines: [
            { who: 'p-fx-partner', text: 'Yahya says the bale weighed so much. Hasan’s scale says a tenth less. A tenth! Someone has their hand in my bale.' },
            { who: 'player', text: 'May I see the letter?' },
            { who: 'p-fx-partner', text: 'Take it. Read every word. I already have, twice.' },
          ],
          gives: ['s-fx-letter'],
        },
        {
          id: 'agent',
          label: 'The agent, Yahya',
          requires: ['s-fx-letter'],
          lines: [
            { who: 'p-fx-partner', text: 'He has carried for me three seasons. Never short before. That is what worries me.' },
            { who: 'player', text: 'Or what reassures you?' },
            { who: 'p-fx-partner', text: 'You sound like my wife.' },
          ],
        },
      ],
      present: [
        {
          source: 's-fx-tally',
          lines: [
            { who: 'p-fx-partner', text: 'Dry wrapper, whole seal, and still short. You see? Hasan agrees with me.' },
            { who: 'player', text: 'Hasan agrees about the weight. He says nothing about a thief.' },
          ],
        },
      ],
      shrug: 'Nathan glances at it and shrugs. “That does not tell me where my goods went.”',
      barks: ['A tenth!'],
    },
    {
      id: 'p-fx-weigher',
      name: 'Hasan',
      role: 'Weigher of the warehouse',
      composite: true,
      look: { skin: '#a87050', robe: '#4a3a2a', trim: '#e8dcc0', hair: '#1a1418', hat: 'turban', prop: 'none' },
      anchor: 'scale',
      brief: 'Paid by the warehouse; proud of his scale; has no stake in the quarrel and wants none.',
      greeting: [{ who: 'p-fx-weigher', text: 'Peace on you. If it is about the light bale, I wrote down what the scale said. No more, no less.' }],
      topics: [
        {
          id: 'bale',
          label: 'The light bale',
          lines: [
            { who: 'p-fx-weigher', text: 'It came off the boat nine days after loading. Seal whole. I weighed it, I wrote it down. Here is the copy.' },
            { who: 'p-fx-weigher', text: 'The scale is true. I test it with the warehouse weights every Friday.' },
          ],
          gives: ['s-fx-tally'],
        },
        {
          id: 'wrapper',
          label: 'The dried wrapper',
          requires: ['k-fx-damp'],
          lines: [
            { who: 'p-fx-weigher', text: 'Dry as a sermon. But I have seen bales come in sodden and lose weight on the bench as they dry.' },
            { who: 'p-fx-weigher', text: 'Water is heavy, reader. Heavier than people think.' },
          ],
          gives: ['k-fx-water'],
        },
      ],
      present: [
        {
          source: 's-fx-letter',
          lines: [
            { who: 'p-fx-weigher', text: 'He says the skiff shipped water. So he weighed a wet bale at the landing.' },
            { who: 'p-fx-weigher', text: 'And this figure in the margin: different ink. Somebody wrote that afterwards.' },
          ],
          gives: ['k-fx-later-ink'],
        },
        {
          source: 's-fx-seal',
          lines: [{ who: 'p-fx-weigher', text: 'That is Yahya’s palm frond. I checked it against his letters. It matched when it came in.' }],
        },
      ],
      shrug: 'Hasan turns it over twice. “That tells me nothing about my scale.”',
    },
  ],
  hotspots: [
    {
      anchor: 'quay',
      label: 'The bale on the quay',
      lines: [{ who: 'narrator', text: 'A disc of dark clay closes the bale’s cord, pressed with a mark like a palm frond.' }],
      gives: ['s-fx-seal'],
    },
  ],
  hypotheses: [
    { id: 'h-fx-theft', statement: 'Someone opened the bale on the way and took part of the goods.', heldBy: 'Nathan' },
    { id: 'h-fx-water', statement: 'The bale was weighed wet at the landing, so the letter’s figure was too high.' },
  ],
  relations: [
    { a: 's-fx-seal', b: 'h-fx-theft', type: 'undermines', why: 'A whole seal makes opening on the way less likely, though a copied mark cannot be ruled out.' },
    { a: 's-fx-tally', b: 's-fx-seal', type: 'corroborates', why: 'The weigher, who has no stake, independently records the seal whole on arrival.' },
    { a: 's-fx-letter', b: 'h-fx-water', type: 'supports', why: 'The agent himself says the wrapper took a soaking before he weighed it.' },
    { a: 's-fx-tally', b: 'h-fx-water', type: 'supports', why: 'The wrapper was dry nine days later: whatever water it held had gone.' },
    { a: 's-fx-letter', b: 's-fx-tally', type: 'dates', why: 'Loading and arrival bound the journey: nine days, time enough for a wrapper to dry.' },
  ],
  breakthroughs: [
    {
      id: 'b-fx-sealed',
      title: 'Closed all the way',
      text: 'Two witnesses, one with no stake, say the seal arrived whole. If goods were taken, it was before the bale was sealed, or with a copied mark.',
      when: ['s-fx-seal|h-fx-theft|undermines', 's-fx-tally|s-fx-seal|corroborates'],
      resolves: ['warehouse'],
    },
    {
      id: 'b-fx-wet',
      title: 'Weighed wet',
      text: 'The agent weighed a soaked bale; the weigher weighed a dry one. The missing tenth may be river water, not goods.',
      when: ['s-fx-letter|h-fx-water|supports', 'k-fx-water'],
      resolves: ['quay'],
    },
  ],
  deductions: [
    {
      id: 'd-fx-weight',
      title: 'Where the weight went',
      template: '{0} weighed the bale at {1} while it was soaked; it lost weight to {2} on the way, before {3} weighed it dry.',
      blanks: [
        { accept: ['k-fx-agent'], category: 'person' },
        { accept: ['k-fx-landing'], category: 'place' },
        { accept: ['k-fx-water'], category: 'cause' },
        { accept: ['k-fx-weigher'], category: 'person' },
      ],
      requires: ['b-fx-wet'],
      solved: 'The letter’s figure was taken from a wet bale. Nothing need have been stolen: the river took its tenth, and gave it back to the air.',
    },
    {
      id: 'd-fx-seal',
      title: 'If anything was taken',
      template: 'Because of {0}, anything taken was most likely taken {1}.',
      blanks: [
        { accept: ['k-fx-unbroken'], category: 'thing' },
        { accept: ['k-fx-before'], category: 'time' },
      ],
      requires: ['b-fx-sealed'],
      solved: 'A whole seal narrows the window: before sealing, or not at all, unless someone had a copy of the mark.',
    },
  ],
  judgements: [
    {
      id: 'j-fx-opened',
      statement: 'The bale was not opened between the landing and the warehouse.',
      accept: ['strong'],
      why: 'Two witnesses, one disinterested, saw the seal whole. But a seal shows only that the mark was used: a copy cannot be ruled out.',
    },
    {
      id: 'j-fx-water',
      statement: 'The missing weight was river water.',
      accept: ['plausible'],
      why: 'It fits the soaking, the dry wrapper and the nine days. But nobody weighed the water, and the later ink is unexplained.',
    },
    {
      id: 'j-fx-theft',
      statement: 'The agent stole from the bale.',
      accept: ['unsupported'],
      why: 'Nothing in these documents shows it. Suspicion, however loud, is not evidence.',
    },
  ],
  seminar: {
    id: 'sem-fx-trust',
    title: 'Trust at a distance',
    question: 'How did merchants who could not watch their agents keep them honest?',
    briefing: [
      'Merchants whose papers survive in the Cairo Geniza sent goods with agents to places they would not see for months.',
      'Avner Greif argued that a coalition of traders shared news of agents’ conduct and together shunned cheats.',
      'Jeremy Edwards and Sheilagh Ogilvie found no empirical example showing that such a coalition existed, and evidence that traders also used courts.',
      'Jessica Goldberg studied how these merchants used personal gossip and legal mechanisms to manage far-flung agents.',
    ],
    positions: [
      { id: 'pos-coalition', text: 'A closed coalition kept agents honest: cheat one member and every member shuns you.', defensible: false, note: 'Edwards and Ogilvie find no example that shows such a coalition existed.' },
      { id: 'pos-mixed', text: 'Several props worked together: reputation carried in letters, and courts and the law behind it.', defensible: true, note: 'Consistent with Goldberg, and with Edwards and Ogilvie’s evidence of courts.' },
      { id: 'pos-courts', text: 'Courts kept agents honest; what merchants said about each other hardly mattered.', defensible: false, note: 'It sets aside the gossip about agents that Goldberg finds in the merchants’ letters.' },
    ],
    rounds: [
      {
        by: 'okafor',
        objection: 'Follow the grain. Even your warehouse writes everything down. If reputation did all the work, why would anyone pay for ink, or for a court?',
        evidence: 's-fx-tally',
        responses: [
          { move: 'distinguish', text: 'Two jobs: letters spread news of conduct; records and courts settle what news alone cannot.', quality: 2, reply: 'Better. Now you have a division of labour, not a slogan.', revise: 'pos-mixed' },
          { move: 'concede', text: 'Fair: if they paid for records and courts, reputation alone was not doing everything.', quality: 1, reply: 'Granted. But what, then, was reputation doing?', revise: 'pos-mixed' },
          { move: 'dismiss', text: 'Records like this are rare in what survives, so they can safely be set aside.', quality: 0, reply: 'Rare in what survives, or rare in life? You have not told me which.' },
          { move: 'restate', text: 'Reputation was what made the whole system of trust work, as I said before.', quality: 0, reply: 'You have said it again. You have not said why.' },
        ],
      },
      {
        by: 'wren',
        objection: 'How would you tell a coalition from a group of friends who happened to write to each other?',
        responses: [
          { move: 'clarify', text: 'Define it first: a coalition needs members and joint punishment; friendship needs neither.', quality: 2, reply: 'Thank you. Now we can look for members and punishments, and see if they are there.' },
          { move: 'evidence', text: 'Greif read the letters as passing on news of how particular agents had behaved.', quality: 1, reply: 'News, yes. News is not yet a coalition.' },
          { move: 'restate', text: 'It was a coalition because its members acted together as a coalition.', quality: 0, reply: 'That is a circle, not an answer.' },
          { move: 'dismiss', text: 'That is a question for philosophers, and historians need not answer it.', quality: 0, reply: 'Then historians had better stop using the word.' },
        ],
      },
      {
        by: 'tavernier',
        objection: 'Even granting that courts existed, perhaps a handful of cases are the exception. Why should they change your view?',
        responses: [
          { move: 'qualify', text: 'Then I will claim less: courts were available and sometimes used, which is enough to deny reputation a monopoly.', quality: 2, reply: 'A smaller claim, and a sturdier one. I approve.', revise: 'pos-mixed' },
          { move: 'evidence', text: 'Edwards and Ogilvie report traders going to court over agency agreements.', quality: 1, reply: 'Some did. How many, and how often, is the question I asked.' },
          { move: 'counterexample', text: 'This test case shows a partner checking records, not merely trusting gossip.', quality: 1, reply: 'An invented case is a fine exercise and a poor proof.' },
          { move: 'dismiss', text: 'A handful of cases cannot matter much, so I will leave them aside entirely.', quality: 0, reply: 'You have just dismissed the very evidence you would need.' },
        ],
      },
    ],
    synthesis: [
      'Trust at a distance rarely rests on one mechanism; the argument is about their weight, not either-or.',
      'Before asking what a source shows, ask what it could show: a coalition needs members and punishments you can find.',
    ],
    scholars: [
      { name: 'Avner Greif', work: 'Reputation and Coalitions in Medieval Trade: Evidence on the Maghribi Traders', year: 1989, position: 'A coalition of traders shared information about agents and collectively punished cheats.' },
      { name: 'Jeremy Edwards and Sheilagh Ogilvie', work: 'Contract enforcement, institutions, and social capital: the Maghribi traders reappraised', year: 2012, position: 'No empirical example shows the coalition existed; traders also used courts to enforce agency agreements.' },
      { name: 'Jessica L. Goldberg', work: 'Trade and Institutions in the Medieval Mediterranean: The Geniza Merchants and their Business World', year: 2012, position: 'The merchants managed distant agents through personal gossip and legal mechanisms.' },
    ],
  },
  transfer: {
    id: 't-fx-second',
    title: 'A second bale',
    source: {
      id: 's-fx-transfer',
      title: 'A letter about a second bale',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Salim, an agent (a composite character)',
      date: 'Autumn, test year',
      place: 'A river town upstream',
      audience: 'His partner in Fustat',
      purpose: 'To explain a bale that did not arrive',
      provenance: 'Invented for this test case.',
      translation: 'Composite teaching document modelled on the business letters of the Cairo Geniza, invented for this test case.',
      text: 'To my partner, greetings.\nI am told the boat carrying your bale was robbed below the town. I was not aboard; the boatman swears to it.\nI loaded and sealed the bale myself, as always. Do not blame me for what the river brings.',
      probes: [
        { id: 'witness', question: 'Did the writer see the robbery?', answer: 'No. He says “I am told” and “the boatman swears”: he reports what others say.' },
        { id: 'stake', question: 'What does the writer stand to lose?', answer: 'His share, and his name with his partner, if the loss is judged his fault.' },
      ],
    },
    judgements: [
      { id: 'tj-witness', statement: 'The writer saw the bale being taken.', accept: ['unsupported'], why: 'He says plainly that he was not aboard; he reports hearsay.' },
      { id: 'tj-loaded', statement: 'A bale was loaded for the partner.', accept: ['plausible', 'strong'], why: 'The writer asserts it and it is the premise of the letter, but no independent record is to hand.' },
      { id: 'tj-blame', statement: 'The writer wants to avoid blame.', accept: ['strong'], why: 'He says so in as many words: “do not blame me”. Why he wants that is another matter.' },
    ],
    nextStep: [
      { text: 'Look for the boat’s own record, or a witness with no share in the bale.', best: true, feedback: 'An independent source with no stake is the strongest check on an interested one.' },
      { text: 'Write to the agent again and ask him to describe the robbery in detail.', best: false, feedback: 'More words from the same interested writer add detail, not independence.' },
      { text: 'Accept the letter, since agents who served for years were usually honest.', best: false, feedback: 'A general rule about agents cannot settle what happened to this bale.' },
    ],
  },
  epilogue: [
    { who: 'p-fx-partner', text: 'Water. A tenth of my goods was water. I owe Yahya an apology, and the river owes me nothing.' },
    { who: 'minerva', text: 'Note the later ink, reader. You never explained it. Good historians leave the loose thread showing.' },
  ],
  apparatus: {
    established: ['The Cairo Geniza preserved papers set aside at the Ben Ezra synagogue in Fustat.'],
    inferred: ['That an agent wrote with his paymaster’s judgement in mind is an inference about motive, not a recorded fact.'],
    disputed: ['How far reputation, rather than courts, kept long-distance agents honest (Greif; Edwards and Ogilvie; Goldberg).'],
    fictional: ['The bale, the agent, the weigher, the partner and every document in this case are invented for testing.'],
  },
};

export default FIXTURE;
