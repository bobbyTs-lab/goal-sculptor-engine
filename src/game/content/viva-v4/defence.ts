import type { DefenceForm } from './types';

/**
 * Stage VII: the defence. Choose a position, then face four objections, one
 * from each examiner. For each, choose a reasoning move (and a card from the
 * brief where the move needs one). Conceding or qualifying may revise the
 * thesis to its narrower form, and later objections are judged against the
 * revised thesis.
 *
 * Scoring logic is in scoring.ts (scoreDefence). Each objection says which
 * positions it soundly damages (`hits`); against those, giving ground is the
 * strong move. Against the others, the strong move is evidence that answers
 * it, or a distinction or clarification where those meet it.
 */

const v3 = 'v3-content' as const;

export const DEFENCE: DefenceForm[] = [
  {
    stage: 'defence',
    id: 'def-onestory',
    theme: 'atlas',
    question: 'Can the history of humanity be told as one story?',
    briefing: 'The question the Council has put to the Archive, and the one Halvorsen refused to answer neatly. The Canon says yes. What does your Atlas say?',
    positions: [
      { id: 'p1', text: 'Yes: human history is a single story of growing connection.', revised: 'Connection gives world history a shared frame, but not a single plot.' },
      { id: 'p2', text: 'No: there are only histories, each told from somewhere.', revised: 'Histories are told from somewhere, but evidence makes some better than others.' },
      { id: 'p3', text: 'A braided story: connected histories, each with its own chronology.', revised: 'A braided story, with connections where the evidence shows them and silences marked where it does not.' },
    ],
    cards: [
      { id: 'c1', text: 'Abu-Lughod: c. 1250–1350, linked trade circuits with no single centre.' },
      { id: 'c2', text: 'Ming taxes payable in silver drew Andean and Japanese silver into Chinese villages\' obligations.' },
      { id: 'c3', text: 'Trouillot: silences enter history as sources are made and archives assembled.' },
      { id: 'c4', text: 'Evans: sources constrain interpretation and expose falsehood.' },
      { id: 'c5', text: 'Living people outside Africa carry about 2% Neanderthal ancestry: a connection written in bodies, not texts.' },
      { id: 'c6', text: 'Pomeranz and Broadberry disagree on when the Great Divergence opened.' },
    ],
    objections: [
      { by: 'okafor', text: 'Follow the grain. Most people\'s lives were local: one valley, one harvest, one price. Silver and silk travelled; most people did not. Whose story is your "one story"?', hits: ['p1'], answers: ['c2'], distinguish: true, clarify: false },
      { by: 'tavernier', text: 'If there are only many stories, the Council must still choose which to publish. On what criterion? Without one, your Atlas is a library with no catalogue.', hits: ['p2'], answers: ['c4'], distinguish: false, clarify: true },
      { by: 'sato', text: 'Your connections are traced through texts: merchants\' letters, tax registers, travellers\' books. Most of the human past left no writing at all.', hits: ['p3'], answers: ['c5'], distinguish: true, clarify: false },
      { by: 'wren', text: 'Every story selects. Historians choose the plot; silences are built into the archive. How would you know if your story were wrong?', hits: ['p1', 'p2'], answers: ['c4', 'c3'], distinguish: false, clarify: false },
    ],
    claims: [
      { text: 'Abu-Lughod (1989); Trouillot (1995); Evans (1997); White (1973); Neanderthal ancestry about 2% outside Africa; the Ming "Single Whip" in silver and silver flows to China.', status: 'strong', basis: v3, sources: [{ author: 'Janet L. Abu-Lughod', work: 'Before European Hegemony: The World System A.D. 1250–1350', year: 1989 }, { author: 'Michel-Rolph Trouillot', work: 'Silencing the Past: Power and the Production of History', year: 1995 }, { author: 'Richard J. Evans', work: 'In Defence of History', year: 1997 }, { author: 'Hayden White', work: 'Metahistory: The Historical Imagination in Nineteenth-Century Europe', year: 1973 }, { author: 'C. A. Bayly', work: 'The Birth of the Modern World, 1780–1914: Global Connections and Comparisons', year: 2004 }] },
    ],
  },
  {
    stage: 'defence',
    id: 'def-mexica',
    theme: 'conquest',
    question: 'Why did the Mexica empire fall in 1519–21?',
    briefing: 'A war read from Castile, Tlatelolco and Tlaxcala. The Canon wants one cause in one sentence. Give the committee your thesis.',
    positions: [
      { id: 'p1', text: 'Spanish arms decided it: steel, horses and brigantines.', revised: 'Spanish arms mattered, but inside a war fought mostly by Indigenous allies.' },
      { id: 'p2', text: 'The smallpox epidemic of 1520 did most of the work.', revised: 'Smallpox weakened Tenochtitlan at a decisive moment, among other causes.' },
      { id: 'p3', text: 'It was an Indigenous war: Tlaxcala and other allies, with a Spanish minority, defeated the Mexica.', revised: 'An Indigenous war, in which smallpox and Spanish ships also shaped the outcome.' },
    ],
    cards: [
      { id: 'c1', text: 'Tens of thousands of Indigenous allies, Tlaxcalans above all, fought the Mexica, as Tlaxcalan petitions and the Lienzo de Tlaxcala record.' },
      { id: 'c2', text: 'Smallpox swept the region in 1520; the new ruler Cuitlahuac died of it.' },
      { id: 'c3', text: 'Several hundred Spaniards and thirteen brigantines joined the three-month siege of 1521.' },
      { id: 'c4', text: 'No source from 1519–21 says Motecuhzoma took Cortés for Quetzalcoatl; the story appears decades later.' },
      { id: 'c5', text: 'Cortés wrote his letters as a rebel who needed royal approval.' },
      { id: 'c6', text: 'Conquered altepetl kept their own rulers and sent tribute: an empire of subject cities with grievances.' },
    ],
    objections: [
      { by: 'okafor', text: 'Follow the tribute. An empire of resentful tributaries was a coalition waiting to break. Isn\'t your cause a symptom of that?', hits: ['p1', 'p2'], answers: ['c6'], distinguish: false, clarify: false },
      { by: 'tavernier', text: 'Your account leans on Cortés. A rebel writing to win a king\'s favour is the least neutral witness in the room.', hits: ['p1'], answers: ['c1'], distinguish: true, clarify: false },
      { by: 'sato', text: 'Epidemics are real, but the city held out for three months under siege in 1521. Disease alone does not take a city.', hits: ['p2'], answers: ['c3', 'c1'], distinguish: false, clarify: false },
      { by: 'wren', text: 'You speak as if one cause could be weighed against the others. By what test would you know yours mattered most?', hits: ['p1', 'p2', 'p3'], answers: [], distinguish: false, clarify: true },
    ],
    claims: [
      { text: 'Indigenous allies, above all Tlaxcalans; smallpox in 1520 and Cuitlahuac\'s death; the 1521 siege of about three months with thirteen brigantines; the late Quetzalcoatl story; Cortés\'s letters as a rebel\'s; a tributary empire.', status: 'strong', basis: v3, sources: [{ author: 'Matthew Restall', work: 'Seven Myths of the Spanish Conquest', year: 2003 }, { author: 'Camilla Townsend', work: 'Fifth Sun: A New History of the Aztecs', year: 2019 }] },
    ],
  },
  {
    stage: 'defence',
    id: 'def-neolithic',
    theme: 'farming',
    question: 'Was the coming of farming a "Neolithic Revolution"?',
    briefing: 'Childe named it in 1936, on the model of the Industrial Revolution. Ninety years of seeds, bones and radiocarbon dates have argued with him since.',
    positions: [
      { id: 'p1', text: 'Yes: a revolution, a decisive shift to surplus, more people and, eventually, cities.', revised: 'A revolution in consequences, if not in speed.' },
      { id: 'p2', text: 'No: a slow drift that took millennia.', revised: 'Slow in tempo, but transformative in the long run.' },
      { id: 'p3', text: 'Neither: many experiments, adopted, mixed and sometimes abandoned.', revised: 'Many experiments, though pressures of population and competition pushed many societies towards farming.' },
    ],
    cards: [
      { id: 'c1', text: 'Tough-rachis wheat and barley took a thousand years or more to dominate cultivated fields.' },
      { id: 'c2', text: 'Göbekli Tepe\'s pillars were raised by people eating mostly wild foods.' },
      { id: 'c3', text: 'Early farmers\' skeletons often show more tooth decay, infection and anaemia (Cohen and Armelagos, 1984).' },
      { id: 'c4', text: 'Farming arose independently in at least seven regions.' },
      { id: 'c5', text: 'Early farmers\' cemeteries hold more young people, implying more births.' },
      { id: 'c6', text: 'Scheidel: The Dawn of Everything underrates how scale and competition pushed societies towards hierarchy.' },
    ],
    objections: [
      { by: 'sato', text: 'A revolution that took a thousand years? The plants themselves say otherwise.', hits: ['p1'], answers: ['c1', 'c2'], distinguish: false, clarify: false },
      { by: 'okafor', text: 'Follow the grain: more births, more people, eventually cities. If that is not a revolution in consequences, what is?', hits: ['p2'], answers: ['c5'], distinguish: true, clarify: false },
      { by: 'tavernier', text: 'Free experimenters, choosing their way of life? Scale and competition pushed societies towards hierarchy. Were people really choosing?', hits: ['p3'], answers: ['c4'], distinguish: true, clarify: false },
      { by: 'wren', text: '"Revolution", "drift", "experiment": each is a metaphor. What observation would tell them apart?', hits: ['p1', 'p2', 'p3'], answers: ['c1', 'c5'], distinguish: false, clarify: true },
    ],
    claims: [
      { text: 'Childe (1936); slow domestication of cereals; Göbekli Tepe built by people eating mostly wild foods; skeletal costs (Cohen and Armelagos 1984); at least seven independent centres; Neolithic demographic transition; Scheidel\'s critique (2022).', status: 'strong', basis: v3, sources: [{ author: 'V. Gordon Childe', work: 'Man Makes Himself', year: 1936 }, { author: 'Mark Nathan Cohen & George J. Armelagos (eds.)', work: 'Paleopathology at the Origins of Agriculture', year: 1984 }, { author: 'Walter Scheidel', work: '"Resetting History\'s Dial?", a critique of The Dawn of Everything, Cliodynamics', year: 2022 }, { author: 'David Graeber & David Wengrow', work: 'The Dawn of Everything: A New History of Humanity', year: 2021 }] },
    ],
  },
];
