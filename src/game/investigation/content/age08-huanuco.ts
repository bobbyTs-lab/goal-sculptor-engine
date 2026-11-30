/**
 * CHRONICLE v4 · Age VIII · "The Knotted Accounts".
 *
 * A Chupaychu village in the Huánuco valley, 1562, during the royal inspection
 * (visita) of the province. An encomendero’s steward claims the village owes
 * tribute for a hundred households; the lord’s khipukamayuq reads a different
 * count from his cords before the inspector’s notary. The village, its people,
 * the dispute and the cords are composites modelled on the visitas and on
 * modern khipu studies; the visita itself and the scholarship are real.
 */
import type { Investigation } from '../types';

const MURRA67 = { author: 'Iñigo Ortiz de Zúñiga; John V. Murra (ed.)', work: 'Visita de la provincia de León de Huánuco en 1562', year: 1967, locator: '2 vols, 1967 and 1972' };
const MURRA80 = { author: 'John V. Murra', work: 'The Economic Organization of the Inka State', year: 1980 };
const URTON03 = { author: 'Gary Urton', work: 'Signs of the Inka Khipu: Binary Coding in the Andean Knotted-String Records', year: 2003 };
const UB05 = { author: 'Gary Urton and Carrie J. Brezine', work: 'Khipu Accounting in Ancient Peru', year: 2005, locator: 'Science 309' };
const HYL17 = { author: 'Sabine Hyland', work: 'Writing with Twisted Cords: The Inscriptive Capacity of Andean Khipus', year: 2017, locator: 'Current Anthropology 58' };
const SAL04 = { author: 'Frank Salomon', work: 'The Cord Keepers: Khipus and Cultural Life in a Peruvian Village', year: 2004 };
const LOCKE = { author: 'L. Leland Locke', work: 'The Ancient Quipu or Peruvian Knot Record', year: 1923 };
const BROKAW = { author: 'Galen Brokaw', work: 'A History of the Khipu', year: 2010 };
const ASCHER = { author: 'Marcia Ascher and Robert Ascher', work: 'Code of the Quipu: A Study in Media, Mathematics, and Culture', year: 1981 };
const MU18 = { author: 'Manuel Medrano and Gary Urton', work: 'Toward the Decipherment of a Set of Mid-Colonial Khipus from the Santa Valley, Coastal Peru', year: 2018, locator: 'Ethnohistory 65' };
const DALT = { author: 'Terence N. D’Altroy', work: 'The Incas', year: 2002 };
const COOK = { author: 'Noble David Cook', work: 'Demographic Collapse: Indian Peru, 1520–1620', year: 1981 };
const STERN = { author: 'Steve J. Stern', work: 'Peru’s Indian Peoples and the Challenge of Spanish Conquest: Huamanga to 1640', year: 1982 };

const khipu: Investigation = {
  id: 'age08-khipu',
  title: 'The Knotted Accounts',
  age: 8,
  map: 'age08-huanuco',
  setting: 'A Chupaychu village in the Huánuco valley · 1562 (composite)',
  anchors: [
    { id: 'plaza', describe: 'The village plaza: beaten earth, a wooden cross, villagers gathered, the interpreter Martín waiting by a bench.' },
    { id: 'church', describe: 'A small adobe church with a thatched roof and a bell hung from a timber frame.' },
    { id: 'curaca-house', describe: 'The lord’s compound: stone footings, adobe walls, a courtyard with jars of maize beer, Don Cristóbal on a low wooden stool.' },
    { id: 'notary-table', describe: 'A table under a porch where the inspector’s notary sits with paper, ink, a sand-shaker and the royal seal; a bench for witnesses.' },
    { id: 'khipu-house', describe: 'A small stone storehouse where the khipukamayuq Andrés keeps his cords, hanging from a pole, coiled in baskets.' },
    { id: 'cord-rack', describe: 'A wooden rack in the khipu-house with one khipu spread out: a thick top cord, dozens of pendant cords in brown, white and red, knots in rows.' },
    { id: 'qollqa', describe: 'Rows of round stone storehouses on the hillside above the village, built in Inca times, some empty, some with maize.' },
    { id: 'terraces', describe: 'Stone-faced farming terraces stepping down the slope, maize and potatoes, a view over the valley towards warmer lands below.' },
    { id: 'weaver-house', describe: 'A low house with a backstrap loom tied to a post, skeins of dyed wool, Isabel weaving.' },
    { id: 'register-chest', describe: 'A locked wooden chest by the notary’s table holding the inspection register: stitched paper quires, house by house.' },
    { id: 'steward-lodging', describe: 'The lodging where the encomendero’s steward Juan de Olmos stays: a borrowed house with a Spanish saddle, a chest and a writing box.' },
    { id: 'road', describe: 'A stretch of stone-paved Inca road leaving the village, with steps and a drain, heading down the valley.' },
    { id: 'river', describe: 'The river bank below the village: rushing grey water, a fibre-rope bridge, women washing wool.' },
    { id: 'lookout', describe: 'A rocky outcrop above the village with a stone shrine and small offerings, looking over the whole valley.' },
  ],
  sketchRegions: ['notary-table', 'qollqa', 'khipu-house', 'terraces'],
  artDirection:
    'A highland village in the eastern Andes in the dry season, 1562: steep green valley sides, stone terraces, adobe and fieldstone houses with thatched roofs, a new adobe church, round Inca storehouses on the slope. Clear thin light, cold blue shadows, clouds on the peaks. Andean people in wool tunics (unku), mantles and wrapped dresses (aqsu) with woven belts, women with shawls pinned by tupu pins, men with braided slings; Spaniards in doublets, hats and cloaks; the notary in black. Llamas, maize beer jars, woven cloth in red, ochre and indigo. The khipu are prominent: hanks of coloured cords with knots. Sketch regions begin as sepia drawings and resolve into colour.',

  premise: [
    { who: 'minerva', text: 'The Huánuco valley, 1562, three decades after the Spanish seized Atahualpa. A royal inspector is visiting the province house by house, and his notary writes everything down.' },
    { who: 'provost', text: 'The Council’s chapter on the Americas needs one clear narrative of conquest. The inspections are perfect: signed, sealed, complete. Bring me the count.' },
    { who: 'wren', text: 'In this village the count is in dispute. The encomendero’s steward says a hundred households owe tribute. The lord’s cord-keeper reads a different number from his khipu. Both say the other is wrong.' },
    { who: 'vance', text: 'Khipu are knotted numbers. Clever, but numbers. The Spanish record is the real text. I’ll have this done by supper.' },
    { who: 'minerva', text: 'The village and its people are composites. The inspection, the khipu and the scholarship are real. Find out what the cords count, and what the paper can never tell you.' },
  ],
  goals: [
    { text: 'Hear the steward’s claim.', done: 's-khipu-claim' },
    { text: 'Learn what “a hundred” means here.', done: 'b-khipu-hundred' },
    { text: 'Find the households the old count forgot.', done: 'b-khipu-dead' },
    { text: 'Find the households who live somewhere else.', done: 'b-khipu-colonists' },
    { text: 'Read the cords yourself.', done: 'd-khipu-cords' },
    { text: 'Decide what khipu can be shown to record.', done: 'b-khipu-limits' },
    { text: 'Defend your account in the seminar.', done: 'seminar' },
    { text: 'Try the method on a document you have never seen.', done: 'transfer' },
  ],
  skills: ['perspective', 'sourcing', 'close-reading', 'corroboration', 'historiography'],

  claims: [
    { id: 'c-khipu-visita', text: 'In 1562 Iñigo Ortiz de Zúñiga inspected the province of León de Huánuco for the Crown, visiting Chupaychu and other communities house by house and questioning their lords about the duties once owed to the Inca; John V. Murra edited the record.', status: 'consensus', sources: [MURRA67] },
    { id: 'c-khipu-murra', text: 'Murra read the 1560s inspections as showing labour levied in turns, not goods, and communities farming plots in distant ecological zones: his “vertical archipelago”.', status: 'strong', sources: [MURRA80, MURRA67] },
    { id: 'c-khipu-mitmaq', text: 'Under the Inca, households and whole groups of colonists (mitmaqkuna) were settled away from their home communities, to work lands or hold territory.', status: 'consensus', sources: [DALT, MURRA80] },
    { id: 'c-khipu-decimal', text: 'Inca administration grouped tribute-paying households in nominal decimal units such as the pachaka (a hundred) and waranqa (a thousand); real units rarely held exactly those numbers.', status: 'consensus', sources: [DALT, URTON03] },
    { id: 'c-khipu-numbers', text: 'Khipu record numbers in a base-ten positional system, by the type and position of knots on pendant cords; Leland Locke showed this in the early twentieth century.', status: 'consensus', sources: [LOCKE, ASCHER, URTON03] },
    { id: 'c-khipu-colour', text: 'Cord colour, attachment and structure carried meaning, for example grouping cords into categories.', status: 'consensus', sources: [ASCHER, URTON03] },
    { id: 'c-khipu-survive', text: 'Hundreds of khipu survive, most in museums, and many lack a secure record of where they were found.', status: 'strong', sources: [URTON03, BROKAW], note: 'The exact count rises as collections are catalogued.' },
    { id: 'c-khipu-courts', text: 'Spanish officials and colonial courts heard testimony read from khipu by khipukamayuq, and recorded it in writing.', status: 'consensus', sources: [BROKAW, URTON03, SAL04] },
    { id: 'c-khipu-puruchuco', text: 'At Puruchuco, near Lima, Urton and Brezine found khipus whose values summed into those of other khipus, evidence of hierarchical accounting.', status: 'strong', sources: [UB05] },
    { id: 'c-khipu-santa', text: 'Medrano and Urton matched a set of colonial khipus from the Santa valley to a Spanish census of the same communities, suggesting cords encoded categories of people as well as totals.', status: 'strong', sources: [MU18], note: 'An important but single study; its interpretation is still being tested.' },
    { id: 'c-khipu-hyland', text: 'Sabine Hyland argued that two khipus kept in the village of Collata may encode lineage names through combinations of colour and fibre, giving them a phonetic element.', status: 'disputed', sources: [HYL17] },
    { id: 'c-khipu-urton', text: 'Gary Urton proposed that khipu were built from a sequence of binary choices (such as knot direction and cord attachment), a code that may have carried more than numbers.', status: 'disputed', sources: [URTON03] },
    { id: 'c-khipu-salomon', text: 'Frank Salomon studied the village of Tupicocha, where a set of patrimonial khipus was still kept and displayed in community ritual, though the conventions for reading them had been lost.', status: 'consensus', sources: [SAL04] },
    { id: 'c-khipu-chroniclers', text: 'Colonial writers, including Pedro de Cieza de León, José de Acosta and Garcilaso de la Vega, described khipu and their keepers; they wrote for Spanish readers and disagreed about what khipu could hold.', status: 'consensus', sources: [BROKAW, URTON03] },
    { id: 'c-khipu-epidemics', text: 'Epidemic disease contributed to severe population decline in the Andes in the sixteenth century.', status: 'consensus', sources: [COOK] },
    { id: 'c-khipu-encomienda', text: 'Spanish encomenderos were granted the tribute of Andean communities, assessed by officials in goods such as cloth and maize and in labour, and disputes over the counts were common.', status: 'consensus', sources: [STERN, MURRA67] },
    { id: 'c-khipu-cloth', text: 'Cloth was among the most valued goods in the Andes, given to the Inca state and later demanded as colonial tribute.', status: 'consensus', sources: [MURRA80, DALT] },
    { id: 'c-khipu-prescott', text: 'Nineteenth-century narratives such as W. H. Prescott’s History of the Conquest of Peru told the conquest as a single dramatic story centred on Spanish actors.', status: 'strong', sources: [{ author: 'William H. Prescott', work: 'History of the Conquest of Peru', year: 1847 }] },
    { id: 'c-khipu-village', text: 'The village, Don Cristóbal, Andrés Chuqui, Isabel Yacha, Martín Ruiz, Pedro de Salcedo and Juan de Olmos, the dispute, the cords and every figure in it are invented.', status: 'fiction', sources: [] },
  ],

  sources: [
    {
      id: 's-khipu-claim',
      title: 'The steward’s demand',
      kind: 'legal',
      authenticity: 'composite',
      creator: 'Juan de Olmos, steward of the encomendero (composite)',
      date: '1562',
      place: 'The village',
      audience: 'The royal inspector',
      purpose: 'To secure the full tribute his master expects.',
      provenance: 'Presented to the inspector’s notary and copied into the record.',
      translation: 'Composite teaching document modelled on encomenderos’ complaints about tribute in the Huánuco inspection and similar records.',
      text: 'Juan de Olmos, for his master, says: by the assessment made in this province, this pachaka owes the tribute of one hundred households, in cloth, maize and service. They give for only seventy-one. Their own lord’s cords say one hundred, as the cord-keeper himself admitted. The lord conceals tributaries and keeps their labour for himself.',
      gives: ['k-khipu-olmos', 'k-khipu-100'],
      probes: [
        { id: 'stake', question: 'What does the steward stand to gain?', answer: 'His master’s income, and his own standing with his master. Every missing household is cloth and maize that does not reach the encomendero’s storehouse.' },
        { id: 'admitted', question: 'What did the cord-keeper “admit”?', answer: 'That his top cord shows a hundred. Whether that hundred means a hundred living, paying households is exactly the question nobody asked him.' },
      ],
    },
    {
      id: 's-khipu-assessment',
      title: 'The old assessment',
      kind: 'record',
      authenticity: 'composite',
      creator: 'An earlier royal official (composite)',
      date: 'About a decade before the inspection',
      place: 'León de Huánuco',
      purpose: 'To fix the tribute owed to the encomendero.',
      provenance: 'A copy in the steward’s writing box.',
      translation: 'Composite teaching document modelled on the tribute assessments of the mid-sixteenth century referred to in the Huánuco inspection.',
      text: 'The pachaka of the lord Don Cristóbal: one hundred tributaries. They shall give each year cloth of wool, one piece for each household; maize from their fields; and men in turn to serve in their encomendero’s house.',
      gives: ['k-khipu-assessment'],
      probes: [
        { id: 'how', question: 'How did the earlier official count a hundred?', answer: 'Probably from the unit’s name and the lords’ statements, not by visiting every house. “Pachaka” means a unit of a hundred; it was not a census.' },
        { id: 'since', question: 'What has happened since it was made?', answer: 'The assessment says nothing about deaths or departures. It is a snapshot, already old, treated as if it were the present.' },
      ],
    },
    {
      id: 's-khipu-reading',
      title: 'The khipu read before the notary',
      kind: 'testimony',
      authenticity: 'composite',
      creator: 'Pedro de Salcedo, notary, recording Andrés Chuqui through the interpreter Martín Ruiz (composite)',
      date: '1562',
      place: 'The village',
      audience: 'The royal inspector, and any later court',
      purpose: 'To record the khipukamayuq’s count under oath.',
      provenance: 'The inspection register, as written; the cords themselves were not kept with it.',
      translation: 'Composite teaching document modelled on records of khipu testimony in colonial inspections and courts (Brokaw 2010; Urton 2003).',
      text: 'Andrés Chuqui, khipukamayuq, having sworn, said through the interpreter Martín Ruiz, reading from his cords, that in this pachaka there are seventy-one households that give cloth and maize, and that they have given all of it this year; and that the cord of the pachaka is a hundred. He said other things about the cords which the interpreter said were of no account. Signed by the notary; the witness did not sign, as he does not know how.',
      gives: ['k-khipu-71', 'k-khipu-spanish-record', 'k-khipu-andres'],
      probes: [
        { id: 'omitted', question: 'What did the notary leave out?', answer: '“Other things about the cords … of no account.” Whatever Andrés said about the rest of the hundred never reached the page, and the cords themselves were never kept with the register.', gives: ['k-khipu-lost'] },
        { id: 'layers', question: 'How many people stand between the cords and this page?', answer: 'Three: the keeper reading his knots aloud in Quechua, the interpreter turning it into Spanish, the notary condensing it into legal form. Each was competent; each chose.' },
      ],
    },
    {
      id: 's-khipu-cords',
      title: 'Andrés’s khipu',
      kind: 'object',
      authenticity: 'composite',
      creator: 'Andrés Chuqui, khipukamayuq (composite)',
      date: '1562, from older cords',
      place: 'The village',
      provenance: 'Kept in the khipu-house by its maker; never entered in the record.',
      translation: 'Composite teaching document modelled on surviving census and accounting khipus described by Ascher and Ascher (1981), Urton (2003) and Urton and Brezine (2005).',
      text: 'A thick top cord, knotted with one hundred. Hanging from the main cord, three groups. Brown cords: knots that add up to seventy-one, one cord for each lineage’s houses. Red cords, tied a little apart: eighteen. White cords, on a subsidiary strand: eleven. Seventy-one, eighteen and eleven: one hundred.',
      gives: ['k-khipu-18', 'k-khipu-11', 'k-khipu-categories'],
      probes: [
        { id: 'base', question: 'How do the knots show numbers?', answer: 'In base ten. Clusters of single knots near the top for tens, long knots lower down for units, a figure-eight knot for one. Position on the cord tells you the power of ten.' },
        { id: 'colour', question: 'What do the colours mean?', answer: 'The numbers are certain; the categories are not, until someone tells you. Colour sorted the cords into kinds. Only the keeper, or another source, can say what each kind was.' },
      ],
    },
    {
      id: 's-khipu-household',
      title: 'Pages of the inspection register',
      kind: 'record',
      authenticity: 'composite',
      creator: 'The inspector’s notary (composite)',
      date: '1562',
      place: 'The village',
      purpose: 'To record each household, its members and what it gives.',
      provenance: 'The register in the notary’s chest.',
      translation: 'Composite teaching document modelled on household entries in the Huánuco inspection of 1562 (Murra ed., 1967–72).',
      text: 'In the next house, Isabel Yacha, widow; her husband died in the sickness four years ago; with a daughter of twelve and a son of eight. She gives cloth with the others. … In another house, an old man and his wife; their son lives in the warm lands below, where he and other households of this pachaka keep fields for the lord. … In another, empty: they died in the sickness.',
      gives: ['k-khipu-sickness', 'k-khipu-isabel'],
      claims: ['c-khipu-epidemics', 'c-khipu-mitmaq'],
      probes: [
        { id: 'voices', question: 'Whose words are in these entries?', answer: 'Answers from each household, shaped by the inspector’s questions and rendered by the interpreter. The format is Spanish; the facts were supplied by the people who lived there.' },
      ],
    },
    {
      id: 's-khipu-visita',
      title: 'The Huánuco inspection of 1562',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Iñigo Ortiz de Zúñiga, royal inspector, and his notaries',
      date: '1562',
      place: 'Province of León de Huánuco',
      audience: 'The Crown and its officials',
      purpose: 'To establish what the communities could pay, and what they had owed under the Inca.',
      provenance: 'Manuscript in Peru; published in two volumes (1967, 1972), edited by John V. Murra.',
      translation: 'Flagged paraphrase of the inspection’s method and content as described by Murra (1967–72; 1980); not a quotation.',
      text: 'The inspector and his party went from village to village, entering each house and recording who lived there, their ages and what they gave. Lords were questioned about the duties their people had owed the Inca. Their answers, and the households themselves, showed people working in turns for the state and families keeping fields in distant zones, warmer or higher, far from home.',
      gives: ['k-khipu-colonists', 'k-khipu-other-zones'],
      claims: ['c-khipu-visita', 'c-khipu-murra', 'c-khipu-mitmaq'],
      probes: [
        { id: 'purpose', question: 'Who was the inspection for?', answer: 'The Crown, which wanted to set tribute and curb encomenderos. Its questions were Spanish questions, but the answers preserve local arrangements nobody in Spain had imagined.' },
        { id: 'voices', question: 'Can we hear Andean voices in it?', answer: 'Yes, filtered: lords answering, households describing themselves, khipu read aloud. A colonial document can carry the testimony of the colonised. It does not carry it untouched.' },
      ],
    },
    {
      id: 's-khipu-cieza',
      title: 'Cieza on the keepers of accounts',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Pedro de Cieza de León',
      date: 'Written c. 1550',
      place: 'Peru',
      audience: 'Spanish readers',
      provenance: 'Crónica del Perú; the Second Part, on the Inca, was not printed until the nineteenth century; English translation by Clements Markham (1883).',
      translation: 'Flagged paraphrase of Cieza’s account of khipu and their keepers, following the sense of Markham’s translation (1883); not a quotation.',
      text: 'Cieza, a soldier who travelled widely in Peru, describes keepers of accounts in each province who recorded on knotted cords what the people gave and what they owed, so that the reckoning could be checked and nothing was lost. He marvels at how much the cords held.',
      claims: ['c-khipu-chroniclers', 'c-khipu-courts'],
      probes: [
        { id: 'saw', question: 'Did Cieza understand the cords?', answer: 'He saw them used and heard them explained, but he could not read them. He reports what keepers and lords told him, in a Spaniard’s categories.' },
      ],
    },
    {
      id: 's-khipu-acosta',
      title: 'Acosta on cords and memory',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'José de Acosta, Jesuit',
      date: '1590',
      place: 'Seville, from years in Peru',
      audience: 'European readers',
      provenance: 'Historia natural y moral de las Indias (1590), book 6, in the chapter on the memorials and accounts of the Indians of Peru (chapter 8); English translation by Edward Grimston (1604).',
      translation: 'Flagged paraphrase of Acosta’s account, following the sense of Grimston’s translation (1604); not a quotation.',
      text: 'Acosta describes khipu as the Peruvians’ books of memory, used for histories, laws and accounts, and kept with an exactness he admired. He reports seeing a woman bring a bundle of cords to confession on which she had set down the sins of her whole life, and reading them off to the priest.',
      claims: ['c-khipu-chroniclers'],
      probes: [
        { id: 'frame', question: 'Why does a Jesuit tell this story?', answer: 'To show Andean converts’ devotion, and the cleverness of a people he wanted to instruct. The story shows khipu used for lists of acts; it does not tell us how the cords encoded them.' },
      ],
    },
    {
      id: 's-khipu-garcilaso',
      title: 'Garcilaso on knots and memory',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Inca Garcilaso de la Vega',
      date: '1609',
      place: 'Lisbon, written in Spain',
      audience: 'Spanish and European readers',
      provenance: 'Comentarios reales de los Incas (1609), part 1, book 6; English translation by Clements Markham (1869–71).',
      translation: 'Flagged paraphrase of Garcilaso’s account of khipu, following the sense of Markham’s translation; not a quotation.',
      text: 'Garcilaso, son of a Spanish captain and an Inca noblewoman, who left Peru as a young man, describes cords whose colours marked kinds of things and whose knots recorded numbers, and says the keepers held in memory what the knots could not, such as speeches and histories.',
      claims: ['c-khipu-chroniclers'],
      probes: [
        { id: 'distance', question: 'How close was Garcilaso to the cords?', answer: 'He grew up in Cusco among his mother’s kin, but wrote decades later, far away in Spain, partly from memory and partly from other writers. An insider’s memory, with an exile’s distance.' },
      ],
    },
    {
      id: 's-khipu-object',
      title: 'A surviving khipu',
      kind: 'object',
      authenticity: 'object',
      creator: 'An unknown khipukamayuq',
      date: 'Before or soon after 1532',
      place: 'Peru',
      provenance: 'A type known from hundreds of surviving examples in museums, many without a record of where they were found.',
      text: 'A primary cord as thick as a finger, from which hang dozens of thinner pendant cords, some with subsidiaries of their own. Knots in rows: single knots, long knots of several turns, figure-eight knots. Cotton and camelid fibre in many colours, some spun and plied in different directions.',
      claims: ['c-khipu-numbers', 'c-khipu-colour', 'c-khipu-survive'],
      probes: [
        { id: 'context', question: 'What is lost when a khipu has no findspot?', answer: 'Almost everything except the cords: who made it, for which community, what it was read alongside. A khipu without context is a sentence without its paragraph.' },
      ],
    },
    {
      id: 's-khipu-puruchuco',
      title: 'Urton and Brezine: accounts that add up',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Gary Urton and Carrie J. Brezine',
      date: '2005',
      place: 'Science',
      provenance: '“Khipu Accounting in Ancient Peru”, Science (2005).',
      text: 'Studying khipus from Puruchuco, near Lima, Urton and Brezine found that values on some khipus summed into the values on others, as if local accounts were rolled up into higher-level ones: a hierarchy of record-keeping, readable in the cords themselves.',
      claims: ['c-khipu-puruchuco'],
      probes: [
        { id: 'meaning', question: 'Do they know what was being counted?', answer: 'Not for certain. The arithmetic is checkable; what the numbers counted must be inferred from context, which is why colonial records of khipu readings matter so much.' },
      ],
    },
    {
      id: 's-khipu-santa',
      title: 'Medrano and Urton: cords and a census',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Manuel Medrano and Gary Urton',
      date: '2018',
      place: 'Ethnohistory',
      provenance: '“Toward the Decipherment of a Set of Mid-Colonial Khipus from the Santa Valley, Coastal Peru”, Ethnohistory (2018).',
      text: 'Medrano and Urton compared a set of colonial khipus from the Santa valley with a written Spanish census of the same communities, and found patterns that matched: the cords appear to record the same people, sorted into categories, not only totals.',
      claims: ['c-khipu-santa'],
      probes: [
        { id: 'weight', question: 'How much weight can one match bear?', answer: 'Real weight, as a test case where cords and paper describe the same people. It is still one set of khipus from one valley in the colonial period.' },
      ],
    },
    {
      id: 's-khipu-hyland',
      title: 'Hyland: names in the cords?',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Sabine Hyland',
      date: '2017',
      place: 'Current Anthropology',
      provenance: '“Writing with Twisted Cords: The Inscriptive Capacity of Andean Khipus”, Current Anthropology (2017).',
      text: 'In the village of Collata, Hyland studied two khipus that villagers described as letters from a past conflict. She argued that combinations of colour and fibre might encode the names of lineages, giving the cords a phonetic element: closer to writing than counting.',
      claims: ['c-khipu-hyland'],
      probes: [
        { id: 'test', question: 'How could the argument be tested?', answer: 'By finding the same patterns in other khipus with independent records of what they say. Until then it is a serious, contested proposal.' },
      ],
    },
    {
      id: 's-khipu-salomon',
      title: 'Salomon: the cord keepers of Tupicocha',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Frank Salomon',
      date: '2004',
      place: 'Durham, North Carolina',
      provenance: 'The Cord Keepers: Khipus and Cultural Life in a Peruvian Village (2004).',
      text: 'In the village of Tupicocha, Salomon found a set of khipus kept as the community’s patrimony and displayed in ritual. Villagers honoured them, but the conventions for reading them had faded. Khipu, he showed, lived inside community institutions, and their meaning depended on them.',
      claims: ['c-khipu-salomon'],
      probes: [
        { id: 'lesson', question: 'What does Tupicocha teach about Andrés’s cords?', answer: 'That a khipu is read within a community’s rules. When the rules go, the cords stay and the meaning goes. Colonial notaries rarely recorded the rules.' },
      ],
    },
    {
      id: 's-khipu-canon',
      title: 'The Council’s draft: one narrative of conquest',
      kind: 'scholarship',
      authenticity: 'composite',
      creator: 'The Archive’s Canon committee (fictional)',
      date: 'The Archive, this year',
      place: 'The Archive',
      audience: 'The public, for the centenary',
      purpose: 'To give one clear account of the conquest of Peru.',
      provenance: 'A draft circulated by the Provost’s office.',
      translation: 'Composite teaching document modelled on single-narrative histories of the conquest such as W. H. Prescott’s History of the Conquest of Peru (1847).',
      text: 'CANON 8.1. Spain brought the written word to a land without writing. The royal inspections give a reliable count of the conquered population. Where native lords disputed the count, they sought to conceal tributaries; the written record should be preferred.',
      claims: ['c-khipu-prescott'],
      probes: [
        { id: 'missing', question: 'Whose perspective is missing?', answer: 'Andrés’s, Isabel’s, Don Cristóbal’s: everyone who kept records in cords or answered the inspector’s questions. The draft treats Spanish paper as the only record because it is the only one its authors can read.' },
      ],
    },
  ],

  clues: [
    { id: 'k-khipu-olmos', label: 'Olmos the steward', category: 'person' },
    { id: 'k-khipu-andres', label: 'Andres the cord-keeper', category: 'person' },
    { id: 'k-khipu-isabel', label: 'Isabel the weaver', category: 'person' },
    { id: 'k-khipu-notary', label: 'the inspector’s notary', category: 'person' },
    { id: 'k-khipu-other-zones', label: 'the warm lands below', category: 'place' },
    { id: 'k-khipu-sickness', label: 'the years of the sickness', category: 'time' },
    { id: 'k-khipu-100', label: 'one hundred', category: 'quantity' },
    { id: 'k-khipu-71', label: 'seventy-one', category: 'quantity' },
    { id: 'k-khipu-18', label: 'eighteen', category: 'quantity' },
    { id: 'k-khipu-11', label: 'eleven', category: 'quantity' },
    { id: 'k-khipu-categories', label: 'categories kept on cords of different colours', category: 'thing' },
    { id: 'k-khipu-spanish-record', label: 'a Spanish summary', category: 'thing' },
    { id: 'k-khipu-assessment', label: 'an old assessment', category: 'thing' },
    { id: 'k-khipu-colonists', label: 'households farming in distant zones', category: 'thing' },
    { id: 'k-khipu-unit', label: 'the name of a unit, not a count', category: 'institution' },
    { id: 'k-khipu-lost', label: 'were never kept with the record', category: 'action' },
  ],

  characters: [
    {
      id: 'p-khipu-andres',
      name: 'Andres Chuqui',
      role: 'Khipukamayuq, keeper of the cords',
      composite: true,
      look: { skin: '#8a5a3a', robe: '#8a3a2a', trim: '#d0a040', hair: '#1a1a1a', hat: 'wrap', prop: 'none', elder: true },
      anchor: 'khipu-house',
      brief: 'Fifties, trained as a boy to keep the cords of his lord’s pachaka; proud, precise, patient, a little weary of explaining his craft to people who think it is a toy. Read his khipu before the notary and explained the red and white cords; the interpreter told the notary they were “of no account”. Will explain them fully to anyone who asks properly and has read the record.',
      greeting: [
        { who: 'p-khipu-andres', text: 'You look at my cords as the Spaniards do, as if they were knots in a fishing net. Sit. Ask your questions. I have answered harder ones from better-dressed men.' },
      ],
      topics: [
        { id: 'craft', label: 'Keeping the cords', lines: [
          { who: 'p-khipu-andres', text: 'My father kept the cords for the lord, and I learned from him. A knot high on the cord is tens; low, it is ones. The colour says what is counted. The hand remembers how they hang together.' },
          { who: 'p-khipu-andres', text: 'Under the Inca, my cords went up to the keeper of the thousand, and his to the keeper above. Now they go to a man with a quill who does not like long answers.' },
        ], gives: ['k-khipu-categories'] },
        { id: 'hundred', label: 'The hundred', lines: [
          { who: 'p-khipu-andres', text: 'The top cord says a hundred, because we are a pachaka, a hundred. We were called a hundred when my grandfather was young. A name is not a count. Your king is called “the Catholic”; is every Spaniard one?' },
          { who: 'wren', text: 'He has just told you the most important fact in the dispute, and the record wrote down “the cord of the pachaka is a hundred”.' },
        ], gives: ['k-khipu-unit'] },
      ],
      present: [
        { source: 's-khipu-reading', lines: [
          { who: 'p-khipu-andres', text: '“Other things … of no account.” I told them: the brown cords are the houses that give, seventy-one. The red are the dead of the sickness, eighteen. The white are those who keep the lord’s fields in the warm lands, eleven. That is a hundred.' },
          { who: 'p-khipu-andres', text: 'Martín said it more shortly. The notary wrote it more shortly still. Now my red and white cords do not exist on paper. On paper, only the hundred exists.' },
        ] },
        { source: 's-khipu-claim', lines: [
          { who: 'p-khipu-andres', text: 'The steward says the lord hides tributaries. Where would he hide eighteen dead? In the church? The priest buried them.' },
        ] },
        { source: 's-khipu-hyland', lines: [
          { who: 'p-khipu-andres', text: 'Names in the colours? Some keepers had ways I was not taught. Each lineage, each valley had its own manner. I would not swear what another keeper’s cords say.' },
        ] },
      ],
      shrug: 'My cords do not speak of that.',
      barks: ['A name is not a count.'],
    },
    {
      id: 'p-khipu-cristobal',
      name: 'Don Cristobal Xulca',
      role: 'Lord (curaca) of the pachaka',
      composite: true,
      look: { skin: '#9a6a44', robe: '#2a3a6a', trim: '#e0c050', hair: '#1a1a1a', hat: 'brimmed', prop: 'staff' },
      anchor: 'curaca-house',
      brief: 'Forties, baptised, bilingual, skilled at Spanish law and Andean obligation alike. Defends his people’s count and his own position; like many lords he receives labour and goods from his households, and the eleven in the warm lands farm partly for him. Not hiding the dead, but not eager to talk about what the colonists owe him. Diplomatic, ironic, careful.',
      greeting: [
        { who: 'p-khipu-cristobal', text: 'Welcome to my house. You have come about the steward’s arithmetic. Have some maize beer first. Arithmetic is easier with friends.' },
      ],
      topics: [
        { id: 'obligations', label: 'What the households owe', lines: [
          { who: 'p-khipu-cristobal', text: 'In the Inca’s time we gave labour in turns: fields, roads, war, weaving. Now we give the encomendero cloth and maize and men for his house, and the priest his due. We are the most generous people in Peru. By force.' },
        ] },
        { id: 'colonists', label: 'The households in the warm lands', lines: [
          { who: 'p-khipu-cristobal', text: 'Our people have always kept fields below, where coca and cotton grow, and above, where the llamas are. Eleven households live there now. They give there, in what grows there.' },
          { who: 'p-khipu-cristobal', text: 'Some of what grows there comes to my house. A lord must feed guests, inspectors, stewards. You are drinking some of it.' },
        ], gives: ['k-khipu-other-zones'] },
      ],
      present: [
        { source: 's-khipu-claim', lines: [
          { who: 'p-khipu-cristobal', text: '“The lord conceals tributaries.” Every steward in Peru writes that sentence. They must sell it ready-made in Lima.' },
          { who: 'p-khipu-cristobal', text: 'The dead are dead. The eleven are where they have always been. Write that down, and write that I said it politely.' },
        ] },
        { source: 's-khipu-visita', lines: [
          { who: 'p-khipu-cristobal', text: 'The inspector asked what we gave the Inca, house by house, field by field. Good. Let it be written that we kept fields in other lands long before any Spaniard came.' },
        ] },
        { source: 's-khipu-canon', lines: [
          { who: 'p-khipu-cristobal', text: '“A land without writing.” My cord-keeper has more records in his storehouse than your notary has in his chest. They are simply in a language your Council cannot read.' },
        ] },
      ],
      shrug: 'An interesting paper. It does not concern my households.',
      barks: ['Arithmetic is easier with friends.'],
    },
    {
      id: 'p-khipu-olmos',
      name: 'Juan de Olmos',
      role: 'Steward of the encomendero',
      composite: true,
      look: { skin: '#d8b08a', robe: '#3a2a1a', trim: '#8a6a3a', hair: '#5a3a1a', hat: 'brimmed', prop: 'none' },
      anchor: 'steward-lodging',
      brief: 'Thirties, Spanish, energetic, impatient, under pressure from an encomendero who wants his full tribute. Believes Andean lords hide tributaries because many Spaniards believe it. Relies on the old assessment and on the “hundred” on the cord. Not cruel by his own lights; furious at being made to look foolish; concedes the dead when shown the register.',
      greeting: [
        { who: 'p-khipu-olmos', text: 'Another inspector’s clerk? No? Good. Then listen: these people owe my master for a hundred households and pay for seventy-one. Their own knots say a hundred.' },
      ],
      topics: [
        { id: 'demand', label: 'Your demand', lines: [
          { who: 'p-khipu-olmos', text: 'The assessment says a hundred. The cord says a hundred. The lord pays for seventy-one. You do not need knots to see the hole.' },
        ], gives: ['s-khipu-claim'] },
        { id: 'assessment', label: 'The assessment', lines: [
          { who: 'p-khipu-olmos', text: 'Here, the assessment, signed by a royal official. A hundred tributaries. Is the king’s official a liar now?' },
        ], gives: ['s-khipu-assessment'] },
      ],
      present: [
        { source: 's-khipu-household', lines: [
          { who: 'p-khipu-olmos', text: 'Died in the sickness … four years ago. And this house, empty. Very well. The dead do not weave. My master will not like it, but I cannot bill a grave.' },
        ] },
        { source: 's-khipu-cords', lines: [
          { who: 'p-khipu-olmos', text: 'Seventy-one, eighteen, eleven. Red for the dead, he says. How do I know red does not mean “hidden from the steward”? I cannot read the thing. That is my whole complaint.' },
        ] },
      ],
      shrug: 'That is no use to my master.',
      barks: ['A hundred households!'],
    },
    {
      id: 'p-khipu-salcedo',
      name: 'Pedro de Salcedo',
      role: 'Notary of the royal inspection',
      composite: true,
      look: { skin: '#e0bc96', robe: '#1a1a1a', trim: '#d0d0d0', hair: '#3a2a1a', hat: 'cap', prop: 'quill' },
      anchor: 'notary-table',
      brief: 'Forties, Spanish, a professional record-maker: formulaic, scrupulous within the forms, tired. Records testimony in legal Spanish, condensing long answers. Believes what is not written does not exist in law. Shows the reading he recorded; admits, when pressed, that he wrote what the interpreter gave him and cut what seemed irrelevant.',
      greeting: [
        { who: 'p-khipu-salcedo', text: 'Name, age, house, tribute. If you are none of those, stand aside; the inspector wants three more villages by Sunday.' },
      ],
      topics: [
        { id: 'record', label: 'The record of the reading', lines: [
          { who: 'p-khipu-salcedo', text: 'The cord-keeper swore and read his cords. The interpreter gave me the sense, and I wrote it in form. Seventy-one households paying; the cord of the pachaka a hundred. It is all here.' },
        ], gives: ['s-khipu-reading', 'k-khipu-notary'] },
      ],
      present: [
        { source: 's-khipu-cords', lines: [
          { who: 'p-khipu-salcedo', text: 'Red cords? White cords? The interpreter said they were the keeper’s own reckoning, of no account to the tribute. I do not write down every knot. I would need a mule for the paper.' },
          { who: 'p-khipu-salcedo', text: 'If they matter, he should have said so. … Perhaps he did. I wrote what I was given.' },
        ] },
        { source: 's-khipu-canon', lines: [
          { who: 'p-khipu-salcedo', text: 'They call my register “a reliable count of the conquered”? It is a reliable record of what I was told, in the order I was told it, as far as the interpreter told me. Write that on your Canon.' },
        ] },
      ],
      shrug: 'If it is not in the register, it is not in the law.',
      barks: ['Name, age, house, tribute.'],
    },
    {
      id: 'p-khipu-martin',
      name: 'Martin Ruiz',
      role: 'Interpreter (lengua) of the inspection',
      composite: true,
      look: { skin: '#b8885e', robe: '#5a4a2a', trim: '#8a3a2a', hair: '#2a1a12', hat: 'brimmed', prop: 'none' },
      anchor: 'plaza',
      brief: 'Twenty-five, son of a Spanish soldier and an Andean woman, fluent in Quechua and Spanish, paid by the inspection. Caught between both worlds and trusted fully by neither. Shortened Andrés’s explanation of the red and white cords because the notary was impatient and the categories had no Spanish box. Ashamed of it; admits it when shown the cords.',
      greeting: [
        { who: 'p-khipu-martin', text: 'You want something said in two languages? Everyone does. Nobody wants to hear what falls out in between.' },
      ],
      topics: [
        { id: 'between', label: 'Translating', lines: [
          { who: 'p-khipu-martin', text: 'The notary has boxes: tributary, widow, absent, dead. The keeper has cords: houses of this lineage, houses that went below, people who were. They do not line up. I make them line up. Quickly. That is my job.' },
        ] },
        { id: 'pachaka', label: 'What “pachaka” means', lines: [
          { who: 'p-khipu-martin', text: 'Pachaka is “a hundred”. Also “the hundred”, the people of the lord, whatever their number. When I say “a hundred” in Spanish, the notary hears a number. Andrés means a name.' },
        ], gives: ['k-khipu-unit'] },
      ],
      present: [
        { source: 's-khipu-cords', lines: [
          { who: 'p-khipu-martin', text: 'Yes. He told me: the red are the dead of the sickness, the white the households in the warm lands. I told the notary they were the keeper’s own reckoning. It was late. He was tired. I was tired.' },
          { who: 'p-khipu-martin', text: 'Write that it was my fault. It was a little my fault. And a little the fault of a language with no box for the dead who still belong.' },
        ] },
        { source: 's-khipu-reading', lines: [
          { who: 'p-khipu-martin', text: '“Of no account.” I said that. I wish I had said “of a different account”.' },
        ] },
      ],
      shrug: 'I can translate that, but it will not help you.',
      barks: ['What falls out in between.'],
    },
    {
      id: 'p-khipu-isabel',
      name: 'Isabel Yacha',
      role: 'Weaver, widow, head of a household',
      composite: true,
      look: { skin: '#8e5e3a', robe: '#6a2a3a', trim: '#e0a030', hair: '#1a1a1a', hat: 'scarf', prop: 'none' },
      anchor: 'weaver-house',
      brief: 'Thirties, widowed in the sickness four years ago, raising two children, weaving tribute cloth with the other households and cloth for the lord. Fears the steward and the inspector both. Her husband is still on the old assessment. Quiet, wry, exact about her own work; speaks fully once she sees the register already records her husband’s death, so she is not “hiding” anyone.',
      greeting: [
        { who: 'p-khipu-isabel', text: 'Mind the loom. If you trip on the warp, I lose a day, and a day is a third of a mantle.' },
      ],
      topics: [
        { id: 'weaving', label: 'Your weaving', lines: [
          { who: 'p-khipu-isabel', text: 'A piece of cloth for the tribute, with the other women. Then cloth for the lord. Then cloth for us, if there is wool left, and light.' },
          { who: 'p-khipu-isabel', text: 'The Spaniards count pieces. They do not count the spinning, the dyeing, the nights. The cords count those, in their way. Andrés says so.' },
        ] },
      ],
      present: [
        { source: 's-khipu-household', lines: [
          { who: 'p-khipu-isabel', text: 'They wrote it? That my husband died? Then they cannot say I hid him. The steward says the dead must still pay. His master must think the dead weave well.' },
          { who: 'p-khipu-isabel', text: 'Eighteen died in our pachaka in the sickness. Andrés tied a red cord for each house. I watched him. It took a long time.' },
        ], gives: ['k-khipu-18'] },
        { source: 's-khipu-claim', lines: [
          { who: 'p-khipu-isabel', text: 'A hundred. He wants cloth from a hundred houses. Let him come and count the looms.' },
        ] },
      ],
      shrug: 'I do not know about papers. I know about cloth.',
      barks: ['Mind the loom.'],
    },
  ],

  hotspots: [
    { anchor: 'archive-door', label: 'The Council’s draft', lines: [
      { who: 'narrator', text: 'A bound draft with the Council’s seal, a ribbon at chapter eight.' },
      { who: 'provost', text: 'Clear, confident, readable. The public deserves a story it can hold. Check the count, and we can publish.' },
    ], gives: ['s-khipu-canon'] },
    { anchor: 'cord-rack', label: 'A khipu on the rack', requires: ['s-khipu-reading'], lines: [
      { who: 'narrator', text: 'Andrés’s khipu, spread out on the rack: a thick top cord, then brown cords, red cords hung a little apart, white cords on a strand of their own.' },
      { who: 'vance', text: 'Hold on. If the colours sort the cords into kinds, this isn’t a total. It’s a table. I may have been wrong at supper.' },
    ], gives: ['s-khipu-cords'] },
    { anchor: 'register-chest', label: 'The inspection register', requires: ['k-khipu-assessment'], lines: [
      { who: 'narrator', text: 'The notary unlocks the chest, grumbling. Stitched quires, house after house, in a cramped legal hand.' },
    ], gives: ['s-khipu-household'] },
    { anchor: 'church', label: 'New graves by the church', lines: [
      { who: 'narrator', text: 'Behind the little church, rows of graves marked with wooden crosses, many of them recent. The sickness came here too.' },
      { who: 'minerva', text: 'Epidemics cut Andean populations sharply in the sixteenth century. Behind every count in this dispute stand people who are not there to be counted.' },
    ], gives: ['k-khipu-sickness'] },
    { anchor: 'qollqa', label: 'Storehouses on the slope', lines: [
      { who: 'narrator', text: 'Round stone storehouses in rows on the hillside, built in the Inca’s time. Some hold maize. Some are empty and full of wind.' },
      { who: 'minerva', text: 'Storehouses were filled and emptied by counts kept on cords. Archaeologists have found khipus whose sums roll up into other khipus, accounts within accounts.' },
    ], gives: ['s-khipu-puruchuco'] },
    { anchor: 'terraces', label: 'The terraces and the valley below', lines: [
      { who: 'narrator', text: 'From the top terrace you can see the valley fall away towards warmer, greener land, two days’ walk below.' },
      { who: 'minerva', text: 'The inspection itself records households of highland villages farming in other zones, far from home. Here is what it shows, and how it was read.' },
    ], gives: ['s-khipu-visita'] },
    { anchor: 'road', label: 'The stone road', lines: [
      { who: 'narrator', text: 'Steps cut into the slope, a stone drain, a road built for runners and armies. A Spanish mule has left its opinion on the third step.' },
      { who: 'minerva', text: 'Spanish writers who travelled these roads described khipu and their keepers. Read them as visitors’ accounts.' },
    ], gives: ['s-khipu-cieza', 's-khipu-acosta', 's-khipu-garcilaso'] },
    { anchor: 'river', label: 'Women washing wool', lines: [
      { who: 'narrator', text: 'Women wash fleece in the cold river and talk about the steward in Quechua, which he does not speak. The conversation is not flattering.' },
    ] },
    { anchor: 'lookout', label: 'The shrine above the valley', requires: ['b-khipu-record'], lines: [
      { who: 'narrator', text: 'A stone shrine with small offerings: coca leaves, maize, a twist of coloured thread.' },
      { who: 'minerva', text: 'Three modern studies, each a different answer to what cords could hold: a village that still honours its khipu, a census matched to cords, and a claim of names in colour.' },
    ], gives: ['s-khipu-salomon', 's-khipu-santa', 's-khipu-hyland', 's-khipu-object'] },
  ],

  hypotheses: [
    { id: 'h-khipu-hiding', statement: 'The lord and his cord-keeper are hiding households to cut the tribute.', heldBy: 'p-khipu-olmos' },
    { id: 'h-khipu-old-count', statement: 'The steward’s hundred comes from the unit’s name and an old count made before the sickness.' },
    { id: 'h-khipu-flattened', statement: 'The Spanish record flattened categories that the cords kept apart.' },
    { id: 'h-khipu-writing', statement: 'Khipu were a full writing system that recorded testimony word for word.' },
    { id: 'h-khipu-numbers-only', statement: 'Khipu recorded only numbers; everything else lived in the keeper’s memory.', heldBy: 'vance' },
  ],

  relations: [
    { a: 's-khipu-claim', b: 'h-khipu-hiding', type: 'supports', why: 'The steward points to a gap between the assessed hundred and the seventy-one who pay, and to the hundred on the cord.' },
    { a: 's-khipu-assessment', b: 's-khipu-claim', type: 'explains', why: 'The steward’s hundred comes straight from the old assessment, which counted the unit by its name.' },
    { a: 's-khipu-household', b: 's-khipu-assessment', type: 'dates', why: 'Deaths in the sickness four years ago show the assessment was made before the losses it ignores.' },
    { a: 's-khipu-cords', b: 's-khipu-reading', type: 'corroborates', why: 'The brown cords sum to seventy-one, the number the notary recorded as paying households.' },
    { a: 's-khipu-cords', b: 'h-khipu-old-count', type: 'supports', why: 'The top cord’s hundred is the sum of seventy-one living, eighteen dead and eleven elsewhere: the unit, not the payers.' },
    { a: 's-khipu-cords', b: 'h-khipu-hiding', type: 'undermines', why: 'The dead and the absent are recorded on their own cords, not hidden.' },
    { a: 's-khipu-reading', b: 'h-khipu-flattened', type: 'supports', why: 'The notary kept the total and the payers and dismissed the rest as “of no account”.' },
    { a: 's-khipu-household', b: 's-khipu-cords', type: 'corroborates', why: 'The register independently records houses emptied by the sickness and a widow whose husband died in it, as the red cords do.' },
    { a: 's-khipu-visita', b: 's-khipu-cords', type: 'explains', why: 'Households of highland communities kept fields in distant zones; the white cords count such households.' },
    { a: 's-khipu-puruchuco', b: 's-khipu-cords', type: 'explains', why: 'Khipu values could sum into other values: a top cord totalling its pendants is a known structure.' },
    { a: 's-khipu-cieza', b: 's-khipu-cords', type: 'explains', why: 'Cieza describes keepers in each province recording what people gave and owed: exactly Andrés’s office.' },
    { a: 's-khipu-garcilaso', b: 'h-khipu-numbers-only', type: 'supports', why: 'Garcilaso says knots held numbers and colours kinds, while keepers remembered what the knots could not.' },
    { a: 's-khipu-acosta', b: 'h-khipu-numbers-only', type: 'undermines', why: 'Acosta reports a woman reading her life’s sins from cords at confession: lists of acts, not only totals.' },
    { a: 's-khipu-santa', b: 'h-khipu-numbers-only', type: 'undermines', why: 'Cords matched to a written census appear to record categories of people, not just sums.' },
    { a: 's-khipu-hyland', b: 'h-khipu-writing', type: 'supports', why: 'Hyland argues that colour and fibre in two village khipus may encode names, a phonetic step towards writing.' },
    { a: 's-khipu-hyland', b: 'h-khipu-numbers-only', type: 'undermines', why: 'If names are encoded, khipu held more than numbers.' },
    { a: 's-khipu-salomon', b: 's-khipu-object', type: 'explains', why: 'Khipu were read within a community’s rules; without them, as with so many museum khipus, the cords remain and the reading is lost.' },
    { a: 's-khipu-canon', b: 'h-khipu-hiding', type: 'supports', why: 'The Council’s draft assumes that lords who disputed counts were concealing tributaries.' },
  ],

  breakthroughs: [
    {
      id: 'b-khipu-hundred',
      title: 'A hundred in name',
      text: 'A pachaka is “a hundred” as a unit, not as a count. The steward’s hundred comes from the old assessment, which took the name for a number.',
      when: ['s-khipu-assessment|s-khipu-claim|explains', 'k-khipu-unit'],
      resolves: ['khipu-house'],
    },
    {
      id: 'b-khipu-dead',
      title: 'The dead who still belong',
      text: 'The register confirms what the red cords say: houses emptied by the sickness since the assessment. The old count bills the dead.',
      when: ['s-khipu-household|s-khipu-assessment|dates', 's-khipu-household|s-khipu-cords|corroborates'],
      resolves: ['notary-table'],
    },
    {
      id: 'b-khipu-colonists',
      title: 'Households in other lands',
      text: 'The white cords count households who farm in the warm lands below, as highland communities long had: present in the pachaka, absent from the village.',
      when: ['s-khipu-visita|s-khipu-cords|explains', 'k-khipu-other-zones'],
      resolves: ['terraces'],
    },
    {
      id: 'b-khipu-record',
      title: 'Cords and paper',
      text: 'The cords kept categories that the notary’s summary dropped. What survives in the archive is a Spanish summary of a spoken reading, not the record itself.',
      when: ['s-khipu-reading|h-khipu-flattened|supports', 's-khipu-cords|s-khipu-reading|corroborates', 's-khipu-puruchuco|s-khipu-cords|explains'],
      resolves: ['qollqa'],
    },
    {
      id: 'b-khipu-limits',
      title: 'What the cords can be shown to hold',
      text: 'Numbers in base ten: certain. Categories by colour and structure: well supported. Names and narratives: argued for in particular cases, not established. Colonial records of khipu readings are translations, to be read as such.',
      when: ['s-khipu-santa|h-khipu-numbers-only|undermines', 's-khipu-hyland|h-khipu-writing|supports', 'd-khipu-cords'],
    },
  ],

  deductions: [
    {
      id: 'd-khipu-cords',
      title: 'Reading the cords',
      template: 'The brown cords count {0} houses that give; the red, {1} houses lost in the sickness; the white, {2} households in the warm lands. Together they make the {3} of the pachaka.',
      blanks: [
        { accept: ['k-khipu-71'], category: 'quantity' },
        { accept: ['k-khipu-18'], category: 'quantity' },
        { accept: ['k-khipu-11'], category: 'quantity' },
        { accept: ['k-khipu-100'], category: 'quantity' },
      ],
      requires: ['b-khipu-dead', 'b-khipu-colonists'],
      solved: 'Seventy-one, eighteen and eleven make the nominal hundred. The cords were complete; the dispute came from reading a unit as a count and a total as a list of payers.',
    },
    {
      id: 'd-khipu-paper',
      title: 'What survives',
      template: 'What survives is {0}, made by {1} from {2}’s reading through an interpreter. The cords themselves {3}, so the {4} can be recovered only from the people who still remember them.',
      blanks: [
        { accept: ['k-khipu-spanish-record'], category: 'thing' },
        { accept: ['k-khipu-notary'], category: 'person' },
        { accept: ['k-khipu-andres'], category: 'person' },
        { accept: ['k-khipu-lost'], category: 'action' },
        { accept: ['k-khipu-categories'], category: 'thing' },
      ],
      requires: ['b-khipu-record'],
      solved: 'The archive holds a notary’s condensation of an interpreter’s rendering of a keeper’s reading. Every colonial record of khipu testimony is a translation at several removes.',
    },
  ],

  judgements: [
    { id: 'j-khipu-hiding', statement: 'The lord was hiding households to cut the tribute.', accept: ['unsupported', 'uncertain'], why: 'The cords and the register account for the gap with deaths and absent households. Whether the lord kept some labour back for himself is beyond these sources, so “uncertain” is defensible too.' },
    { id: 'j-khipu-count', statement: 'The cords record seventy-one paying households, eighteen lost and eleven elsewhere.', accept: ['strong'], why: 'The keeper’s reading, the knots’ arithmetic and the register agree, though the meaning of the colours comes from the keeper and interpreter.' },
    { id: 'j-khipu-outdated', statement: 'The steward’s demand rested on an outdated count.', accept: ['strong', 'established'], why: 'The assessment predates the sickness, and the register documents the deaths since.' },
    { id: 'j-khipu-base', statement: 'Khipu recorded numbers in a base-ten system.', accept: ['established'], why: 'Shown for many surviving khipus since Locke’s work in the early twentieth century.' },
    { id: 'j-khipu-verbatim', statement: 'Khipu recorded spoken testimony word for word.', accept: ['unsupported'], why: 'No khipu has been shown to do this; even the boldest current arguments concern names and categories.' },
    { id: 'j-khipu-names', statement: 'Some khipu encoded names or other non-numerical information.', accept: ['uncertain', 'plausible'], why: 'Categories are well supported; names are argued for in particular cases and still contested.' },
    { id: 'j-khipu-paper', statement: 'The Spanish record is an exact account of what the cords said.', accept: ['unsupported'], why: 'It is a notary’s summary of an interpreter’s rendering, and it says itself that parts were left out.' },
  ],

  seminar: {
    id: 'sem-khipu',
    title: 'Seminar: what can khipu be shown to record?',
    question: 'What can khipu be shown to record, and how should historians read colonial records of khipu testimony?',
    briefing: [
      'In the early twentieth century Leland Locke showed that khipu knots record numbers in base ten. Marcia and Robert Ascher (1981) and Gary Urton (2003) went further: Urton proposed that khipu were built from binary choices that could carry more than numbers. Urton and Brezine (2005) showed accounts summing into other accounts at Puruchuco.',
      'Frank Salomon (2004) studied a village whose khipu were still honoured, though no longer read. Sabine Hyland (2017) argued that two village khipus may encode lineage names through colour and fibre. Medrano and Urton (2018) matched colonial khipus to a written census.',
      'Meanwhile the Council wants one narrative of conquest, written from Spanish paper. Your village has shown what paper can drop.',
    ],
    positions: [
      { id: 'pos-numbers', text: 'Khipu recorded numbers, and anything else came from the keeper’s memory, so the Spanish record of a reading is the real text.', defensible: false, note: 'Once a respectable view, but categories in the cords are now well supported, and the Spanish record is itself a translation.' },
      { id: 'pos-writing', text: 'Khipu were a full writing system, and colonial records preserve the words that the keepers read from them.', defensible: false, note: 'Goes far beyond the evidence, and ignores what notaries and interpreters did to readings.' },
      { id: 'pos-graded', text: 'Numbers are certain, categories well supported, names possible in some cases; colonial records are translations of readings.', defensible: true, note: 'Matches the current state of research and the lesson of your village.' },
      { id: 'pos-lost', text: 'Since the reading conventions are lost, nothing reliable can be said about what khipu recorded.', defensible: false, note: 'Too sceptical: the arithmetic is checkable, and matched cases test the rest.' },
    ],
    rounds: [
      {
        by: 'provost',
        objection: 'The public needs one account it can trust. The inspection is written, signed and sealed. Why complicate the Canon with cords nobody can read?',
        responses: [
          { move: 'distinguish', text: 'The inspection is not one voice: it holds lords’ answers, households’ testimony and khipu read aloud. Trust it by showing them, not merging them.', quality: 2, reply: 'You make it sound as if trust and complexity could coexist. I am not yet persuaded, but I am listening.' },
          { move: 'concede', text: 'You are right that the public needs simplicity, so perhaps the Canon should use the Spanish count and add a careful footnote about the knotted cords.', quality: 1, reply: 'A footnote is where inconvenient people go to be forgotten. Is that what you want for Isabel?' },
          { move: 'dismiss', text: 'The Council’s worries about public trust are political, and they have nothing whatever to do with the history of this valley.', quality: 0, reply: 'Public trust is the reason history is funded at all. Dismissing it will not win you the Council, or the argument.' },
        ],
      },
      {
        by: 'vance',
        evidence: 's-khipu-puruchuco',
        objection: 'I said khipu were numbers. Then I saw cords sorted by colour, and accounts that add up across khipus. Fine: structure. But structure isn’t language. Where exactly do you draw the line?',
        responses: [
          { move: 'clarify', text: 'At what can be checked. Sums and categories can be tested against arithmetic and matched records; language would need cords matching known words.', quality: 2, reply: 'A line I can defend in public. I’ll redraft my view. Don’t tell anyone I said “redraft”.' },
          { move: 'evidence', text: 'Hyland’s Collata khipus suggest names encoded in colour and fibre, so the line should be drawn well past numbers: into names.', quality: 1, reply: 'Suggest, yes. One village’s two cords are a promising case, not a settled line.' },
          { move: 'restate', text: 'Khipu were much more than numbers, and the Spanish failed to understand that, as everything we have seen today makes clear.', quality: 0, reply: 'That is a mood, not a line. Where would you stop claiming?' },
        ],
      },
      {
        by: 'wren',
        evidence: 's-khipu-hyland',
        objection: 'Hyland’s case rests on two khipus and on what villagers today say they are. How much weight does it bear?',
        responses: [
          { move: 'qualify', text: 'Enough to keep the question open, not to close it: numbers certain, categories well supported, names possible in some cases.', quality: 2, reply: 'Calibrated, and you have moved your position to say it. That is what I came to hear.', revise: 'pos-graded' },
          { move: 'counterexample', text: 'Andrés himself said other keepers had ways he was not taught, so practices varied, and some keepers may well have recorded names.', quality: 1, reply: 'A composite character is not evidence. But the point, that conventions varied locally, is one Salomon makes from real fieldwork.' },
          { move: 'dismiss', text: 'Modern villagers’ testimony about old cords is unreliable; the whole Collata case can safely be set aside.', quality: 0, reply: 'Community knowledge is evidence to be weighed, not discarded. Salomon built a book on it.' },
        ],
      },
      {
        by: 'sato',
        objection: 'Most surviving khipus came out of graves and private collections with no record of where. What does that do to everything you have just argued?',
        responses: [
          { move: 'qualify', text: 'It narrows it: without context a khipu shows arithmetic and structure, not what was counted. Hence the weight of the rare matched cases.', quality: 2, reply: 'Good. Context is the archaeologist’s footnote. Without it the object can only talk about itself.' },
          { move: 'evidence', text: 'Puruchuco’s khipus came from one excavated site, which is exactly why their accounting could be compared across several khipus from it.', quality: 1, reply: 'Context helped there, yes. Now say what most museum khipus cannot tell us.' },
          { move: 'restate', text: 'Khipus are still the best Andean records we have, whatever their condition and wherever they happen to have come from.', quality: 0, reply: 'Best is not the same as sufficient. Answer the question about context.' },
        ],
      },
      {
        by: 'tavernier',
        objection: 'Colonial courts accepted khipu testimony they could not read. Why would a Spanish court do such a thing, and what does that tell you about the record it produced?',
        responses: [
          { move: 'distinguish', text: 'The court accepted the keeper’s sworn reading, not the cords. The record is Spanish legal testimony, shaped by the court’s needs and the interpreter.', quality: 2, reply: 'Precisely. An institution takes in what it can process and leaves the rest outside the door.' },
          { move: 'evidence', text: 'Colonial administration needed Andean counts to set tribute, and khipukamayuq were the people who had them, so courts had to listen.', quality: 1, reply: 'Plausible motive. Now follow it through: what did that need do to what got written down?' },
          { move: 'restate', text: 'Courts accepted khipu because khipu were accurate records, and the Spanish judges who heard them were quick to recognise that fact.', quality: 0, reply: 'Judges recognised a sworn witness. Whether they recognised the cords is exactly what we doubt.' },
        ],
      },
    ],
    synthesis: [
      'The strongest answers graded claims: certain, well supported, possible, unknown.',
      'Colonial records of khipu testimony are translations at several removes; reading them well means asking who condensed what.',
      'One narrative written from Spanish paper would have erased the very records that explained the dispute.',
    ],
    scholars: [
      { name: 'L. Leland Locke', work: 'The Ancient Quipu or Peruvian Knot Record', year: 1923, position: 'Showed that khipu knots record numbers in a base-ten positional system.' },
      { name: 'Gary Urton', work: 'Signs of the Inka Khipu: Binary Coding in the Andean Knotted-String Records', year: 2003, position: 'Khipu were built from sequences of binary choices, a code that may have carried more than numbers.' },
      { name: 'Frank Salomon', work: 'The Cord Keepers: Khipus and Cultural Life in a Peruvian Village', year: 2004, position: 'Khipu lived within community institutions; in Tupicocha they were honoured as patrimony after the reading conventions had faded.' },
      { name: 'Sabine Hyland', work: 'Writing with Twisted Cords: The Inscriptive Capacity of Andean Khipus', year: 2017, position: 'Colour and fibre in two Collata khipus may encode lineage names, giving khipu a phonetic, writing-like capacity.' },
    ],
  },

  transfer: {
    id: 'tr-khipu',
    title: 'Held-out document: service at the waystation',
    source: {
      id: 's-khipu-transfer',
      title: 'A lord’s complaint about service at a waystation',
      kind: 'legal',
      authenticity: 'composite',
      creator: 'A notary, recording a lord and his khipukamayuq (composite)',
      date: '1570s',
      place: 'A highland province of Peru',
      audience: 'A royal court',
      purpose: 'To claim payment for service given to a Spanish waystation.',
      provenance: 'One petition in a court file; the waystation keeper’s book survives separately.',
      translation: 'Composite teaching document modelled on colonial petitions that cite khipu accounts of labour and goods supplied to Spaniards (Brokaw 2010).',
      text: 'The lord says, and his khipukamayuq read it from his cords, that his people served at the royal waystation three hundred and forty days of men’s labour this year, and gave maize and firewood, for which nothing has been paid. The keeper of the waystation says in his book that they served two hundred days.',
      probes: [
        { id: 'both', question: 'Who has a stake in which number?', answer: 'Both. The lord wants payment for as much service as possible; the keeper wants to owe as little as possible. Neither number is neutral.' },
      ],
    },
    judgements: [
      { id: 'tj-khipu-served', statement: 'The lord’s people did serve at the waystation.', accept: ['strong', 'established'], why: 'Both opposing parties agree on service; they disagree on how much.' },
      { id: 'tj-khipu-340', statement: 'Three hundred and forty days is the true figure.', accept: ['uncertain'], why: 'One interested reading against one interested book; neither can be checked from this document.' },
      { id: 'tj-khipu-forged', statement: 'The keeper falsified his book.', accept: ['unsupported'], why: 'A lower figure from the other side is not evidence of forgery; the two may count different things.' },
      { id: 'tj-khipu-days', statement: 'The khipu recorded days of labour by category.', accept: ['plausible'], why: 'Recording labour and goods by category fits what khipu are known to do, but we have only the notary’s summary of the reading.' },
    ],
    nextStep: [
      { text: 'Ask whether the two figures count the same things, then seek other records: more readings, the keeper’s accounts, those who served.', best: true, feedback: 'Yes. As in the village, the gap may be in categories rather than honesty; independent records can test both.' },
      { text: 'Prefer the keeper’s written book, since a Spanish written record is more reliable than cords read aloud in a court.', best: false, feedback: 'That is the Council’s mistake. A written record is also interested, and also selective.' },
      { text: 'Prefer the khipu reading, since khipukamayuq were trained specialists with no reason at all to inflate a count.', best: false, feedback: 'Trained, yes; disinterested, no. The lord wanted payment. Weigh both readings against other evidence.' },
      { text: 'Split the difference at two hundred and seventy days, since in disputes like this one the truth usually lies somewhere in the middle.', best: false, feedback: 'The middle is not a method. Find out what each figure counts before doing arithmetic.' },
    ],
  },

  epilogue: [
    { who: 'vance', text: 'Confession: at supper I said khipu were numbers and the visita was the record. The cords are tables, the paper is a translation, and I was wrong about both. Revised. Publicly. You may applaud quietly.' },
    { who: 'wren', text: 'Notice what happened. Three perspectives, the keeper’s, the steward’s and the notary’s, and the truth was in the joins between them, not in any one.' },
    { who: 'provost', text: 'You have made my chapter longer and harder to read. I want to be angry about that.' },
    { who: 'provost', text: 'But I watched the public stop trusting us because we never agreed on anything. Come and see me after the next chapter. I want to talk to you about the Canon. About writing it with me.' },
    { who: 'minerva', text: 'Andrés’s cords never reached the archive. His words did, cut short, in another language. Remember that every time a record seems complete.' },
    { who: 'narrator', text: 'Halvorsen’s margin, beside the Andes page: “Silver from these mountains crossed the Pacific. Follow it to Manila, and ask who counted it there.”' },
  ],

  apparatus: {
    established: [
      'The royal inspection of Huánuco in 1562, conducted house by house, and Murra’s edition and interpretation of it.',
      'Khipu as base-ten numerical records whose colours and structure carried categories; hundreds survive.',
      'Colonial officials and courts heard khipu read aloud and recorded the readings in Spanish.',
      'Epidemic population loss, encomienda tribute in cloth, maize and labour, and households farming distant zones.',
    ],
    inferred: [
      'The village scene, drawn from descriptions of highland Andean settlements and the inspection’s own entries.',
      'That interpreters and notaries condensed khipu readings: well attested in kind, invented in this instance.',
    ],
    disputed: [
      'Whether khipu encoded names, narratives or language (Urton, Hyland), beyond numbers and categories.',
      'How far colonial records of khipu testimony preserve Andean categories.',
    ],
    fictional: [
      'The village, Don Cristobal, Andres Chuqui, Isabel Yacha, Martin Ruiz, Pedro de Salcedo and Juan de Olmos.',
      'The dispute, the old assessment, the register pages, the khipu and every figure in them.',
      'The Council’s draft, the Provost, Vance, Wren and the Archive frame.',
    ],
  },
};

export default khipu;
