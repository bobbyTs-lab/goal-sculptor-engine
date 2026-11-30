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
      { by: 'okafor', text: 'Follow the grain. Most people\'s lives were local: one valley, one harvest, one price. Silver and silk travelled; most people did not. Whose story is your "one story"?', replies: [{ id: 'r1', text: 'Fair: most lives were lived in one valley. I should claim a shared frame of connection, not a single plot that every life followed.', move: 'qualify' }, { id: 'r2', text: 'A villager who never left home still paid Ming taxes in silver, much of it mined in the Andes and Japan. Connection reached him all the same.', move: 'evidence', card: 'c2' }, { id: 'r3', text: 'Whether someone left home, and whether distant forces shaped their life, are separate questions. My story of connection concerns the second.', move: 'distinguish' }, { id: 'r4', text: 'Abu-Lughod found linked circuits with no single centre, c. 1250 to 1350, so connection was never a European story.', move: 'evidence', card: 'c1' }, { id: 'r5', text: 'Fair enough, but the story follows where history went, not where most people lived. Connection is the plot, whoever it passed by.', move: 'restate' }], hits: ['p1'], answers: ['c2'], distinguish: true, clarify: false },
      { by: 'tavernier', text: 'If there are only many stories, the Council must still choose which to publish. On what criterion? Without one, your Atlas is a library with no catalogue.', replies: [{ id: 'r1', text: 'You are right. If every history is told from somewhere, I owe you a reason to prefer some of them, and I have not given one.', move: 'concede' }, { id: 'r2', text: 'Evans gave the criterion: what remains of the past limits what any account may say, and exposes false ones. That is the catalogue.', move: 'evidence', card: 'c4' }, { id: 'r3', text: 'By that I mean several vantage points on a single body of evidence, not separate pasts. The evidence they share does the sorting.', move: 'clarify' }, { id: 'r4', text: 'Pomeranz and Broadberry still disagree about when the Great Divergence opened, so no criterion has settled even that question.', move: 'evidence', card: 'c6' }, { id: 'r5', text: 'Choosing what to publish is the Council\'s business, not the historian\'s. My task is to describe the histories fairly and fully, not to rank them.', move: 'dismiss' }], hits: ['p2'], answers: ['c4'], distinguish: false, clarify: true },
      { by: 'sato', text: 'Your connections are traced through texts: merchants\' letters, tax registers, travellers\' books. Most of the human past left no writing at all.', replies: [{ id: 'r1', text: 'That is a real gap. My braid should mark where the writing stops, and say that its strands are thinnest where there are no texts.', move: 'qualify' }, { id: 'r2', text: 'Not all connection is written in texts. People outside Africa carry about 2% Neanderthal ancestry, a meeting recorded in bodies.', move: 'evidence', card: 'c5' }, { id: 'r3', text: 'That limits how we learn of links, not whether they existed. Missing writing is a gap in evidence, not proof of isolation.', move: 'distinguish' }, { id: 'r4', text: 'Trouillot showed that silences enter history as sources are made and archives assembled, so the gaps in the writing are probably part of the story I tell.', move: 'evidence', card: 'c3' }, { id: 'r5', text: 'Texts are where connections become visible to historians at all. A braided story built from the sources we have still stands.', move: 'restate' }], hits: ['p3'], answers: ['c5'], distinguish: true, clarify: false },
      { by: 'wren', text: 'Every story selects. Historians choose the plot; silences are built into the archive. How would you know if your story were wrong?', replies: [{ id: 'r1', text: 'Fair point. I should say what would count against my story, and treat the archive\'s silences as limits on what it can claim, marked as such.', move: 'qualify' }, { id: 'r2', text: 'Sources push back. A story that contradicts the surviving evidence can be shown to be wrong, as Evans insisted, and so could mine.', move: 'evidence', card: 'c4' }, { id: 'r3', text: 'Selection and error are different things. Every story selects, but a selective story is not, for that reason alone, a wrong one.', move: 'distinguish' }, { id: 'r4', text: 'Pomeranz and Broadberry disagree on when the Divergence opened, which shows historians do test their stories against their rivals.', move: 'evidence', card: 'c6' }, { id: 'r5', text: 'Agreed, every story selects. But historians replace stories rather than refute them, and I can do no better than they do.', move: 'dismiss' }], hits: ['p1', 'p2'], answers: ['c4', 'c3'], distinguish: false, clarify: false },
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
      { by: 'okafor', text: 'Follow the tribute. An empire of resentful tributaries was a coalition waiting to break. Isn\'t your cause a symptom of that?', replies: [{ id: 'r1', text: 'Yes. Whatever I stress worked through the empire\'s own seams: subject cities with grievances were ready to change sides.', move: 'qualify' }, { id: 'r2', text: 'That is my case. Conquered altepetl kept their own rulers and paid tribute, so the allies who joined the war were settling scores.', move: 'evidence', card: 'c6' }, { id: 'r3', text: 'A weakness waiting to be exploited is a condition, not a cause. Something still had to break the coalition open, and that is my real subject.', move: 'distinguish' }, { id: 'r4', text: 'No source from the war says Motecuhzoma took Cortés for a god; the story appears decades later, so the Mexica were not paralysed.', move: 'evidence', card: 'c4' }, { id: 'r5', text: 'Yes, there were grievances, as in every empire of the age. What changed in 1519 was the arrival of something new, and that is what I explain.', move: 'restate' }], hits: ['p1', 'p2'], answers: ['c6'], distinguish: false, clarify: false },
      { by: 'tavernier', text: 'Your account leans on Cortés. A rebel writing to win a king\'s favour is the least neutral witness in the room.', replies: [{ id: 'r1', text: 'You are right to distrust him. Cortés needed royal approval, so his letters make Spanish arms the hero, and I leaned on them.', move: 'concede' }, { id: 'r2', text: 'I need not lean on Cortés\'s letters: Tlaxcalan petitions and the Lienzo de Tlaxcala record tens of thousands of allies in the war.', move: 'evidence', card: 'c1' }, { id: 'r3', text: 'A biased witness can still be right about some things, so I use Cortés only where other sources confirm what he says.', move: 'distinguish' }, { id: 'r4', text: 'Cortés wrote as a rebel who needed royal approval, which is exactly why his letters are more revealing, not less, of what the Spanish wanted.', move: 'evidence', card: 'c5' }, { id: 'r5', text: 'Every witness in this war had an interest. Discard the interested ones and there will be no sources left at all. I keep him.', move: 'dismiss' }], hits: ['p1'], answers: ['c1'], distinguish: true, clarify: false },
      { by: 'sato', text: 'Epidemics are real, but the city held out for three months under siege in 1521. Disease alone does not take a city.', replies: [{ id: 'r1', text: 'Agreed, disease alone cannot storm a city. Smallpox weakened it at a decisive moment; other hands still had to take it in the siege.', move: 'qualify' }, { id: 'r2', text: 'Nor do I say it did. Tens of thousands of Tlaxcalan and other allies fought in that siege, as their petitions and the Lienzo record.', move: 'evidence', card: 'c1' }, { id: 'r3', text: 'Holding out is not the same as being unharmed. The real question is how far the defenders had been weakened before the siege began.', move: 'distinguish' }, { id: 'r4', text: 'Smallpox swept the region in 1520 and killed the new ruler Cuitlahuac, so the city entered the siege having lost its leader.', move: 'evidence', card: 'c2' }, { id: 'r5', text: 'Three months is a long time to hold out in a city full of the sick. The epidemic remains the heart of my explanation, siege or not.', move: 'restate' }], hits: ['p2'], answers: ['c3', 'c1'], distinguish: false, clarify: false },
      { by: 'wren', text: 'You speak as if one cause could be weighed against the others. By what test would you know yours mattered most?', replies: [{ id: 'r1', text: 'I cannot run that test cleanly. I should say my cause shaped the outcome alongside the others, not that it outweighed them all.', move: 'qualify' }, { id: 'r2', text: 'In my thesis, "decisive" means the cause without which the war could not have been won, and that is a test the sources can run.', move: 'clarify' }, { id: 'r3', text: 'You are right that causes interact. But weighing them and ranking them are different tasks, and I am only weighing.', move: 'distinguish' }, { id: 'r4', text: 'Several hundred Spaniards and thirteen brigantines joined the siege of 1521; numbers like these are exactly the test you ask for.', move: 'evidence', card: 'c3' }, { id: 'r5', text: 'No historian can run that test, because the past offers no controlled experiments. You are asking for more certainty than anybody has ever had.', move: 'dismiss' }], hits: ['p1', 'p2', 'p3'], answers: [], distinguish: false, clarify: true },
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
      { by: 'sato', text: 'A revolution that took a thousand years? The plants themselves say otherwise.', replies: [{ id: 'r1', text: 'Fair: domestication was slow. If it was a revolution, it was one of consequences rather than speed, and my thesis should say so.', move: 'qualify' }, { id: 'r2', text: 'The plants bear me out: tough-rachis wheat and barley needed ten centuries or more to dominate fields. That is slow change, not a revolution.', move: 'evidence', card: 'c1' }, { id: 'r3', text: 'Those plants tell one region\'s story. Farming elsewhere may have moved much faster, and my claim is about farming as a whole.', move: 'distinguish' }, { id: 'r4', text: 'Early farmers\' cemeteries hold more young people, implying more births, so whatever the plants did, people multiplied quickly.', move: 'evidence', card: 'c5' }, { id: 'r5', text: 'Fair, it was slow. It was a revolution all the same: surplus, more people and, in time, cities. Tempo does not change that.', move: 'restate' }], hits: ['p1'], answers: ['c1', 'c2'], distinguish: false, clarify: false },
      { by: 'okafor', text: 'Follow the grain: more births, more people, eventually cities. If that is not a revolution in consequences, what is?', replies: [{ id: 'r1', text: 'That is fair. The tempo was slow, but the long-run consequences were transformative, and my thesis ought to say both things.', move: 'qualify' }, { id: 'r2', text: 'The cemeteries bear you out: early farmers\' graves hold more of the young, implying a rising birth rate. The effects were large.', move: 'evidence', card: 'c5' }, { id: 'r3', text: 'Consequences and tempo are separate claims: a change can be slow to arrive, and still transform everything that it touches.', move: 'distinguish' }, { id: 'r4', text: 'Early farmers\' skeletons show more tooth decay, infection and anaemia, so more people did not mean better lives, whatever the numbers suggest.', move: 'evidence', card: 'c3' }, { id: 'r5', text: 'Agreed that numbers grew. But cities came thousands of years after the first fields; crediting farming with them reads the end into the start.', move: 'restate' }], hits: ['p2'], answers: ['c5'], distinguish: true, clarify: false },
      { by: 'tavernier', text: 'Free experimenters, choosing their way of life? Scale and competition pushed societies towards hierarchy. Were people really choosing?', replies: [{ id: 'r1', text: 'Fair: choice had limits. Many experiments, yes, but growing numbers and rivalry drove many groups into farming.', move: 'qualify' }, { id: 'r2', text: 'Farming arose independently in at least seven regions, each on its own path and timetable. Pressure did not push them all one way.', move: 'evidence', card: 'c4' }, { id: 'r3', text: 'Experiment never meant free choice. Groups can try, mix and abandon farming under heavy pressure, and that is still experiment.', move: 'distinguish' }, { id: 'r4', text: 'Göbekli Tepe\'s pillars were raised by people eating mostly wild foods, so monuments came before full-scale farming, not after it.', move: 'evidence', card: 'c2' }, { id: 'r5', text: 'A fair question, but that is Scheidel\'s view of The Dawn of Everything, and he is only one critic among many. My experiments stand.', move: 'dismiss' }], hits: ['p3'], answers: ['c4'], distinguish: true, clarify: false },
      { by: 'wren', text: '"Revolution", "drift", "experiment": each is a metaphor. What observation would tell them apart?', replies: [{ id: 'r1', text: 'None, on its own. I should treat my word as a summary rather than a claim, and say which finds it rests on.', move: 'qualify' }, { id: 'r2', text: 'The plants can: if tough-rachis cereals took a thousand years to dominate the fields, the change was slow, whatever word we use for it.', move: 'evidence', card: 'c1' }, { id: 'r3', text: 'Let me define it: by my word I mean a claim about tempo and consequence, and each can be measured in seeds and skeletons.', move: 'clarify' }, { id: 'r4', text: 'Farming arose independently in at least seven regions, and that settles it: no single metaphor can cover them all.', move: 'evidence', card: 'c4' }, { id: 'r5', text: 'Metaphors are how historians think, not hypotheses. Asking for an observation behind each one misunderstands what such words are for.', move: 'dismiss' }], hits: ['p1', 'p2', 'p3'], answers: ['c1', 'c5'], distinguish: false, clarify: true },
    ],
    claims: [
      { text: 'Childe (1936); slow domestication of cereals; Göbekli Tepe built by people eating mostly wild foods; skeletal costs (Cohen and Armelagos 1984); at least seven independent centres; Neolithic demographic transition; Scheidel\'s critique (2022).', status: 'strong', basis: v3, sources: [{ author: 'V. Gordon Childe', work: 'Man Makes Himself', year: 1936 }, { author: 'Mark Nathan Cohen & George J. Armelagos (eds.)', work: 'Paleopathology at the Origins of Agriculture', year: 1984 }, { author: 'Walter Scheidel', work: '"Resetting History\'s Dial?", a critique of The Dawn of Everything, Cliodynamics', year: 2022 }, { author: 'David Graeber & David Wengrow', work: 'The Dawn of Everything: A New History of Humanity', year: 2021 }] },
    ],
  },
];
