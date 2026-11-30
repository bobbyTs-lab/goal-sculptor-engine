/**
 * CHRONICLE v4 · Age IV · "What Burned at Xianyang"
 * Did the Qin burn the books and bury the scholars (213–212 BCE)? A lesson in
 * using a biased chronicler critically. Characters are imagined composites;
 * sources are real texts and publications unless marked as composite.
 */
import type { Investigation } from '../types';

const q: Investigation = {
  id: 'xianyang',
  title: 'What Burned at Xianyang',
  age: 4,
  map: 'age04-xianyang',
  setting: 'Xianyang, capital of Qin · 212 BCE, as told a century later',

  anchors: [
    { id: 'wei-ferry', describe: 'A ferry landing on the broad, muddy Wei River below the capital: flat-bottomed boats, rope, porters, the rammed-earth city wall rising behind.' },
    { id: 'canon-desk', describe: 'An Archive writing desk set up under a willow at the ferry, where the Provost has left the Canon chapter on the Qin, sealed with the Council’s purple ribbon.' },
    { id: 'notice-wall', describe: 'A whitewashed wall by a ward gate with wooden boards of official notices, a guard, and townspeople reading over each other’s shoulders.' },
    { id: 'chancellor-office', describe: 'The Chancellor’s offices: clerks at low tables, bamboo slips tied in bundles, seals in boxes, a brazier for warming ink.' },
    { id: 'erudites-hall', describe: 'The hall of the court erudites: racks of bamboo-slip scrolls in silk wrappers, mats, a bronze lamp, very quiet.' },
    { id: 'collection-yard', describe: 'A walled yard where surrendered bundles of bamboo slips are counted against tallies, then carried to a smoking pit at the back.' },
    { id: 'palace-terrace', describe: 'The great rammed-earth terraces of the palace precinct, timber halls with tiled roofs, bronze fittings glinting; an Archive marker post at the foot of the steps.' },
    { id: 'market', describe: 'The capital’s marketplace: stalls of grain, salt and lacquer, and an open place where public executions are carried out, swept and empty today.' },
    { id: 'wall-works', describe: 'A stretch of new wall under construction outside the city: convict labourers with tamping poles, earth in wooden frames, overseers with tallies.' },
    { id: 'courtyard-house', describe: 'A modest courtyard house: a loom, a kitchen stove, a family altar, and one stretch of wall plastered more freshly than the rest.' },
    { id: 'fangshi-lodging', describe: 'A rented lodging smelling of sulphur and cinnabar, a small furnace, jars of minerals, star charts pinned to a screen.' },
    { id: 'county-desk', describe: 'A visiting county scribe’s travel desk at an inn: a writing knife, brushes, bundles of slips of law and an almanac.' },
    { id: 'stele-copy', describe: 'An Archive stand with an ink rubbing of a Qin stele inscription, four-character lines in neat columns, and a lamp.' },
    { id: 'liye-well', describe: 'An Archive display of a deep well shaft, cut away to show layers of discarded wooden slips and boards among the silt.' },
    { id: 'han-annex', describe: 'The Archive’s Han annex: a reading room styled as a palace library of about 100 BCE, with lacquered racks of rolls, where a Han archivist sits.' },
    { id: 'later-scrolls', describe: 'A rack at the back of the Han annex holding later Han writings: histories and commentaries composed generations after the Qin fell.' },
    { id: 'scholars-shelf', describe: 'A modern bookshelf the Archive has wedged into the annex, with journals and monographs on early China.' },
    { id: 'pit-site', describe: 'A bare patch of ground outside the city where, the later sources say, the scholars were put in pits. The reconstruction leaves it as a sketch.' },
    { id: 'lantern-stand', describe: 'A bamboo lantern stand where the Archive has pinned Halvorsen’s Atlas page for Xianyang.' },
  ],

  sketchRegions: ['region-erudites-hall', 'region-han-annex', 'region-county-office', 'region-palace', 'region-market', 'region-pit'],

  artDirection:
    'Xianyang in early spring, 212 BCE: a grey-gold sky, dust from the loess plateau, the Wei River wide and brown. Rammed-earth walls and terraces, timber halls with dark tiled roofs, black-lacquered fittings: Qin favoured black. Officials in dark robes and caps, labourers in rough hemp, convicts with tamping poles on the wall works. The collection yard smokes. Inside the Han annex the light is warmer and the furniture a century later. The pit outside the city never resolves: it stays a sepia sketch, because no excavation has found it and the written accounts disagree about what happened there.',

  premise: [
    { who: 'provost', text: 'Reader. The Canon’s fourth chapter is the most famous story in Chinese history: an emperor who burned the books and buried the scholars alive. Everyone knows it. I would like it confirmed.' },
    { who: 'narrator', text: 'Xianyang, capital of Qin, which conquered the other states in 221 BCE. In 213 BCE, the story goes, the court ordered books burned. In 212, hundreds of scholars died.' },
    { who: 'tavernier', text: 'Almost all of that story comes from one historian, Sima Qian, writing about a century later for the dynasty that replaced Qin. He is indispensable. He is also not neutral.' },
    { who: 'minerva', text: 'Your task is not to believe him or to dismiss him. It is to use him, the way a good historian uses an interested witness: carefully, layer by layer.' },
  ],

  goals: [
    { text: 'Read the Canon’s chapter on the Qin', done: 's-qin-canon' },
    { text: 'Find out what the order of 213 BCE actually commanded', done: 'b-qin-exempt' },
    { text: 'Weigh the chronicler who told the story', done: 'b-qin-chronicler' },
    { text: 'Test whether Qin despised writing', done: 'b-qin-paper-state' },
    { text: 'Find out how the old books survived', done: 'b-qin-survival' },
    { text: 'Ask who the “scholars” of 212 BCE were', done: 'b-qin-growing' },
    { text: 'Defend your use of Sima Qian before the Archive’s scholars', done: 'seminar' },
    { text: 'Judge an inscription you have never seen', done: 'transfer' },
  ],

  skills: ['sourcing', 'contextualization', 'corroboration', 'historiography', 'argument'],

  /* ------------------------------- claims ------------------------------- */
  claims: [
    {
      id: 'c-qin-unification',
      text: 'Qin completed its conquest of the other states in 221 BCE; its ruler took the title August Emperor (huangdi). The dynasty fell in 206 BCE.',
      status: 'consensus',
      sources: [{ author: 'Sima Qian; trans. Burton Watson', work: 'Records of the Grand Historian: Qin Dynasty', year: 1993, locator: 'ch. 6' }],
    },
    {
      id: 'c-qin-213',
      text: 'The Shiji records under the emperor’s 34th year (213 BCE) the Chancellor Li Si’s proposal, approved by the emperor: histories other than Qin’s records to be burned; except for copies held by the court erudites, privately held Odes, Documents and writings of the hundred schools to be handed to officials and burned; discussing the Odes and Documents punishable by death, using the past to criticise the present by death with one’s kin; those not burning their books within 30 days to be tattooed and sent to convict labour on the walls; books on medicine, divination and planting exempt; those wishing to learn the laws to take officials as teachers.',
      status: 'consensus',
      sources: [{ author: 'Sima Qian; trans. Burton Watson', work: 'Records of the Grand Historian: Qin Dynasty', year: 1993, locator: 'ch. 6, Basic Annals of the First Emperor' }],
      note: 'That the Shiji says this is certain; how far it was enforced is not recorded.',
    },
    {
      id: 'c-qin-212',
      text: 'The Shiji records under the 35th year (212 BCE) that after the masters of techniques Hou Sheng and Lu Sheng criticised the emperor and fled, the emperor had the scholars of Xianyang investigated; they implicated one another, and more than 460 judged to have broken prohibitions were keng (put in pits) at Xianyang, with others banished. His eldest son Fusu protested that the scholars all recited and modelled themselves on Confucius, and was sent north to the army.',
      status: 'consensus',
      sources: [{ author: 'Sima Qian; trans. Burton Watson', work: 'Records of the Grand Historian: Qin Dynasty', year: 1993, locator: 'ch. 6' }],
      note: 'Recorded by a single historian a century later; keng is commonly rendered “buried alive”, and the account gives no further detail of the method.',
    },
    {
      id: 'c-qin-chengdan',
      text: 'Tattooing and assignment to convict labour as “wall-builders” (chengdan) were established punishments in Qin law.',
      status: 'consensus',
      sources: [{ author: 'A. F. P. Hulsewé', work: 'Remnants of Ch’in Law', year: 1985 }],
    },
    {
      id: 'c-qin-hanlaw',
      text: 'The early Han kept much of Qin law, as excavated statutes show.',
      status: 'consensus',
      sources: [{ author: 'A. F. P. Hulsewé', work: 'Remnants of Ch’in Law', year: 1985 }],
    },
    {
      id: 'c-qin-sima',
      text: 'Sima Qian (c. 145–c. 86 BCE), Grand Historian at the Han court, completed the Shiji about a century after the events of 213–212 BCE.',
      status: 'strong',
      sources: [
        { author: 'Michael Nylan', work: 'Sima Qian: A True Historian?', year: 1998, locator: 'Early China 23–24 (1998–99): 203–246' },
      ],
    },
    {
      id: 'c-qin-nylan1998',
      text: 'Nylan argued that the Shiji is better read as a product of contemporary religious and filial purposes than of individual genius or a desire for historical objectivity.',
      status: 'consensus',
      sources: [{ author: 'Michael Nylan', work: 'Sima Qian: A True Historian?', year: 1998, locator: 'Early China 23–24 (1998–99): 203–246' }],
    },
    {
      id: 'c-qin-jiayi',
      text: 'The early Han statesman Jia Yi’s essay “The Faults of Qin”, which Sima Qian quotes, condemns Qin for, among other things, burning the writings of the hundred schools to keep the people ignorant.',
      status: 'strong',
      sources: [{ author: 'Sima Qian; trans. Burton Watson', work: 'Records of the Grand Historian: Qin Dynasty', year: 1993, locator: 'ch. 6, closing appraisal' }],
      note: 'A Han political essay: it served the new dynasty’s case against its predecessor.',
    },
    {
      id: 'c-qin-xiangyu',
      text: 'In 206 BCE the rebel leader Xiang Yu sacked Xianyang and burned the Qin palaces; the Shiji says the fire burned for three months.',
      status: 'strong',
      sources: [{ author: 'Sima Qian; trans. Burton Watson', work: 'Records of the Grand Historian of China, vol. I: Early Years of the Han Dynasty, 209 to 141 B.C.', year: 1961, locator: 'Basic Annals of Xiang Yu (Shiji 7)' }],
      note: 'The Chinese reads “the fire did not go out for three months”; some scholars read the “three” as a conventional rather than an exact figure.',
    },
    {
      id: 'c-qin-fusheng',
      text: 'According to the Shiji, Fu Sheng, a Qin erudite, hid his copy of the Documents in a wall at the time of the burning; after the wars that followed he recovered only 29 chapters, which he taught under the Han.',
      status: 'strong',
      sources: [{ author: 'Sima Qian; trans. Burton Watson', work: 'Records of the Grand Historian of China, vol. II: The Age of Emperor Wu, 140 to circa 100 B.C.', year: 1961, locator: 'Biographies of the Confucian Scholars (Shiji 121)' }],
    },
    {
      id: 'c-qin-yiwenzhi',
      text: 'The bibliographic treatise of the Han History (Hanshu) says the Odes survived the Qin intact because they were recited from memory, not only written on bamboo and silk.',
      status: 'strong',
      sources: [{ author: 'Michael Nylan', work: 'The Five “Confucian” Classics', year: 2001, locator: 'chapter on the Odes' }],
    },
    {
      id: 'c-qin-weihong',
      text: 'A later Han account, attributed to the first-century CE scholar Wei Hong, gives some 700 victims; as it is usually retold, the scholars were lured to a valley near Mount Li, where melons had been made to grow in winter, and buried there.',
      status: 'uncertain',
      sources: [{ author: 'Ulrich Neininger', work: 'Burying the Scholars Alive: On the Origin of a Confucian Martyrs’ Legend', year: 1983, locator: 'in W. Eberhard and others (eds.), East Asian Civilizations: New Attempts at Understanding Traditions, vol. 2: Nation and Mythology' }],
      note: 'The attribution to Wei Hong and the figure of 700 are confirmed in modern summaries; the melon and Mount Li details follow standard retellings and were not independently verified in this build, nor was Neininger’s treatment of this tale. Either way, the account contradicts the Shiji’s number and shows how the story grew.',
    },
    {
      id: 'c-qin-shuihudi',
      text: 'Tomb 11 at Shuihudi (Yunmeng, Hubei), excavated in 1975, held more than a thousand bamboo slips buried with a local Qin official: statutes, answers to legal questions, model cases, a year-by-year chronicle and almanacs (day-books).',
      status: 'consensus',
      sources: [{ author: 'A. F. P. Hulsewé', work: 'Remnants of Ch’in Law: An Annotated Translation of the Ch’in Legal and Administrative Rules of the 3rd Century B.C. Discovered in Yün-meng Prefecture, Hu-pei Province, in 1975', year: 1985 }],
    },
    {
      id: 'c-qin-liye',
      text: 'A well at Liye (Hunan), excavated in 2002, held tens of thousands of wooden slips and boards from the archives of Qin’s Qianling county, recording logistics, law, rations for convicts and much else; they may have been thrown in as Qin rule collapsed.',
      status: 'strong',
      sources: [{ author: 'Robin D. S. Yates', work: 'The Qin Slips and Boards From Well No. 1, Liye, Hunan: A Brief Introduction to the Qin Qianling County Archives', year: 2013, locator: 'Early China 35–36 (2012–13): 291–329' }],
      note: 'Why the documents ended up in the well is Yates’s speculation.',
    },
    {
      id: 'c-qin-stele',
      text: 'The Shiji transmits the texts of inscriptions the First Emperor set up on mountains; Kern showed that their language and form draw on the ritual hymns of the classical tradition.',
      status: 'strong',
      sources: [{ author: 'Martin Kern', work: 'The Stele Inscriptions of Ch’in Shih-huang: Text and Ritual in Early Chinese Imperial Representation', year: 2000 }],
    },
    {
      id: 'c-qin-kern',
      text: 'Kern has argued that the Qin court drew on, rather than rejected, the classical textual tradition, and that the effect of the book burning on that tradition has been exaggerated.',
      status: 'strong',
      sources: [
        { author: 'Martin Kern', work: 'The Stele Inscriptions of Ch’in Shih-huang: Text and Ritual in Early Chinese Imperial Representation', year: 2000 },
        { author: 'Martin Kern', work: 'Early Chinese literature, beginnings through Western Han', year: 2010, locator: 'in The Cambridge History of Chinese Literature, vol. 1' },
      ],
      note: 'Kern’s point, as summarised in secondary works: Qin and early Han writings cite the Odes and Documents freely, which sits badly with their wholesale destruction. The relevant pages were not independently checked in this build.',
    },
    {
      id: 'c-qin-nylan2001',
      text: 'Nylan argued that calling the Five Classics “Confucian”, and the story of their destruction by Qin, owe much to Han-era constructions.',
      status: 'strong',
      sources: [{ author: 'Michael Nylan', work: 'The Five “Confucian” Classics', year: 2001 }],
      note: 'Characterised from secondary summaries (Han scholars’ charge that Qin destroyed the classics served partly to discredit the dynasty they replaced); the relevant pages were not independently checked in this build.',
    },
    {
      id: 'c-qin-csik',
      text: 'Csikszentmihalyi and Nylan argued that the early term jia does not simply mean a philosophical “school”, and that “Ru” and “Dao” should not be read as clear-cut scholastic “isms”.',
      status: 'consensus',
      sources: [{ author: 'Mark Csikszentmihalyi and Michael Nylan', work: 'Constructing Lineages and Inventing Traditions through Exemplary Figures in Early China', year: 2003, locator: 'T’oung Pao 89: 59–99' }],
    },
    {
      id: 'c-qin-petersen',
      text: 'Petersen asked which books the First Emperor burned, by examining what the phrase bai jia (“hundred schools”) meant in early sources.',
      status: 'consensus',
      sources: [{ author: 'Jens Østergård Petersen', work: 'Which Books Did the First Emperor of Ch’in Burn? On the Meaning of Pai Chia in Early Chinese Sources', year: 1995, locator: 'Monumenta Serica 43: 1–52' }],
    },
    {
      id: 'c-qin-kuaiji',
      text: 'The inscription the First Emperor set up at Mount Kuaiji in 210 BCE, transmitted in the Shiji, praises his ordering of customs; as it is usually translated, it declares that a widow with children who remarries betrays the dead, and that a man who commits adultery may be killed without guilt.',
      status: 'uncertain',
      note: 'The date, place and transmission are confirmed, and Kern (2000) gives a full translation; the wording of the widow and adultery lines was not independently re-checked against the text in this build.',
      sources: [{ author: 'Martin Kern', work: 'The Stele Inscriptions of Ch’in Shih-huang: Text and Ritual in Early Chinese Imperial Representation', year: 2000 }],
    },
    {
      id: 'c-qin-fiction',
      text: 'The erudite, the clerk, the convict, the household mistress, the master of techniques, the county scribe and the Han archivist are imagined composites. The Canon chapter and the notice board are composite teaching documents.',
      status: 'fiction',
      sources: [],
    },
  ],

  /* ------------------------------- sources ------------------------------ */
  sources: [
    {
      id: 's-qin-canon',
      title: 'Canon draft, chapter 4: “The Tyrant’s Bonfire”',
      kind: 'scholarship',
      authenticity: 'composite',
      creator: 'The Council’s Canon committee (fictional)',
      date: 'This season',
      place: 'The Archive',
      audience: 'The public, through the Canon',
      purpose: 'A settled, memorable account.',
      provenance: 'Left at the ferry desk by the Provost, under the Council’s ribbon.',
      translation: 'Composite teaching document modelled on popular textbook accounts of the Qin book burning.',
      text: '“In 213 BCE the First Emperor burned every book in China. In 212 BCE he buried 460 Confucian scholars alive. Learning survived only in a few hidden copies, until the Han restored it.”',
      probes: [
        { id: 'every', question: 'Where does “every book” come from?', answer: 'Not from the order itself as the Shiji reports it, which spares several kinds of book and the court’s own copies. “Every” is the Canon’s word.' },
        { id: 'distance', question: 'How long after the events was the main source written?', answer: 'About a century: not a decade, not a lifetime, but three or four generations later, under a new dynasty.', gives: ['k-qin-decade'] },
      ],
      claims: ['c-qin-fiction'],
    },
    {
      id: 's-qin-edict-board',
      title: 'Notice posted at the ward gate',
      kind: 'legal',
      authenticity: 'composite',
      creator: 'Office of the capital (imagined)',
      date: '213 BCE',
      place: 'Xianyang',
      audience: 'Residents of the ward',
      purpose: 'To announce the order.',
      provenance: 'Composite notice for this exercise.',
      translation: 'Composite teaching document modelled on the order as reported in the Shiji, in the style of Qin legal formulae.',
      text: 'By command: writings of the Odes, the Documents and the hundred schools held by private persons are to be delivered to the officials and burned within thirty days. Default: tattooing and service as wall-builder. Exempt: books of medicine, divination and planting. Those wishing to learn the statutes take officials as teachers.',
      probes: [
        { id: 'circular', question: 'Does this notice confirm the Shiji?', answer: 'No. It is modelled on the Shiji, so it can only repeat it. Agreement between a source and its copy is not corroboration.' },
      ],
      gives: ['k-qin-qin-dyn', 'k-qin-burned'],
      claims: ['c-qin-213', 'c-qin-chengdan', 'c-qin-fiction'],
    },
    {
      id: 's-qin-memorial',
      title: 'The Shiji on the year 213 BCE',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Sima Qian',
      date: 'Written c. 100–90 BCE about 213 BCE',
      place: 'The Han court at Chang’an',
      audience: 'Later readers; the Han court',
      purpose: 'A history of the world down to his own day.',
      provenance: 'Transmitted text of the Shiji, chapter 6, the Basic Annals of the First Emperor.',
      translation: 'Paraphrase of Shiji ch. 6; compare Burton Watson, Records of the Grand Historian: Qin Dynasty (1993).',
      text: 'The Chancellor Li Si proposed, and the emperor approved: burn the histories of all states but Qin. Except for copies in the keeping of the court erudites, anyone holding the Odes, the Documents or the writings of the hundred schools must hand them to the officials to be burned. Those who discuss the Odes and Documents together: death in the marketplace. Those who use the past to criticise the present: death with their kin. Not burned within thirty days: tattooing and wall-building. Spared: books on medicine, divination and planting.',
      probes: [
        { id: 'exempt', question: 'Whose copies were spared?', answer: 'The court erudites’ copies, and practical books. The order aimed at private possession and public argument, not at the existence of the texts.', gives: ['k-qin-erudites', 'k-qin-practical'] },
        { id: 'detail', question: 'Why might such administrative detail be trusted?', answer: 'Deadlines, categories and penalties match what excavated Qin law shows of Qin procedure. Detail can be invented, but this kind is hard to invent well a century later.' },
        { id: 'enforced', question: 'Does the Shiji say how many books were burned?', answer: 'No. It reports an order. How strictly it was carried out, and where, it does not say.' },
      ],
      gives: ['k-qin-odes', 'k-qin-qin-records', 'k-qin-commandery'],
      claims: ['c-qin-213', 'c-qin-chengdan'],
    },
    {
      id: 's-qin-212',
      title: 'The Shiji on the year 212 BCE',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Sima Qian',
      date: 'Written c. 100–90 BCE about 212 BCE',
      place: 'The Han court at Chang’an',
      audience: 'Later readers; the Han court',
      purpose: 'A history of the world down to his own day.',
      provenance: 'Transmitted text of the Shiji, chapter 6.',
      translation: 'Paraphrase of Shiji ch. 6; compare Watson (1993).',
      text: 'Two masters of techniques, Hou Sheng and Lu Sheng, who had sought elixirs for the emperor, criticised him and fled. Enraged, the emperor had the scholars of Xianyang interrogated. They denounced one another. More than 460 judged to have broken the prohibitions were put in pits at Xianyang, as a warning to the empire; more were banished to the frontier. The eldest son Fusu protested that the scholars all recited and modelled themselves on Confucius. The emperor sent him north to the army.',
      probes: [
        { id: 'trigger', question: 'What started the purge, in this account?', answer: 'Two masters of techniques (fangshi), men who promised the emperor immortality, not teachers of the classics. The victims are “the scholars” (zhusheng) of the capital, a broad term.', gives: ['k-qin-fangshi'] },
        { id: 'confucius', question: 'Where does Confucius come in?', answer: 'Only in Fusu’s protest. The link between the victims and Confucius is made by a speaker inside the story, a speaker the historian admired.', gives: ['k-qin-ru'] },
        { id: 'keng', question: 'Does it say they were buried alive?', answer: 'The verb is keng: to put in a pit. Later readers took it as burial alive. The account itself describes nothing more.' },
      ],
      claims: ['c-qin-212', 'c-qin-sima'],
    },
    {
      id: 's-qin-jiayi',
      title: '“The Faults of Qin”',
      kind: 'scholarship',
      authenticity: 'authentic-paraphrase',
      creator: 'Jia Yi, statesman of the early Han',
      date: 'Early second century BCE',
      place: 'The Han court',
      audience: 'Han rulers',
      purpose: 'To explain why Qin fell so fast, as a lesson for the Han.',
      provenance: 'Quoted by Sima Qian at the end of Shiji ch. 6.',
      translation: 'Paraphrase; compare Watson (1993), appraisal to ch. 6.',
      text: 'Qin abandoned the ways of the former kings, burned the writings of the hundred schools to keep the people ignorant, and ruled by force. It conquered the world, and fell within a generation, because it did not practise humanity and righteousness.',
      probes: [
        { id: 'genre', question: 'What kind of text is this?', answer: 'A political essay by a Han statesman. Qin’s cruelty is its argument, and the new dynasty’s legitimacy is its point.', gives: ['k-qin-tyranny', 'k-qin-han'] },
        { id: 'use', question: 'Why does Sima Qian quote it?', answer: 'To close his chapter with a judgement. A historian who ends with a verdict has shaped what came before it.' },
      ],
      claims: ['c-qin-jiayi'],
    },
    {
      id: 's-qin-xiangyu',
      title: 'The Shiji on the fall of Xianyang, 206 BCE',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Sima Qian',
      date: 'Written c. 100–90 BCE about 206 BCE',
      place: 'The Han court',
      purpose: 'Part of the Basic Annals of Xiang Yu.',
      provenance: 'Transmitted text of the Shiji, chapter 7.',
      translation: 'Paraphrase; compare Watson, Records of the Grand Historian of China, vol. 1 (1961).',
      text: 'Xiang Yu led his troops west, massacred the people of Xianyang, killed the last Qin ruler and burned the Qin palaces. The fire burned for three months.',
      probes: [
        { id: 'library', question: 'What else stood in the palaces?', answer: 'The court’s collections, including the erudites’ copies the order of 213 had spared. The source does not list them, but it is hard to imagine they escaped.' },
      ],
      gives: ['k-qin-xiangyu'],
      claims: ['c-qin-xiangyu'],
    },
    {
      id: 's-qin-fusheng',
      title: 'Fu Sheng and the Documents',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Sima Qian',
      date: 'Written c. 100–90 BCE',
      place: 'The Han court',
      purpose: 'Part of the biographies of the classical scholars.',
      provenance: 'Transmitted text of the Shiji, chapter 121.',
      translation: 'Paraphrase; compare Watson, Records of the Grand Historian of China, vol. 2 (1961).',
      text: 'Fu Sheng, once an erudite of Qin, hid his copy of the Documents in a wall when the books were burned. Then great wars broke out and he fled. When the Han had settled the realm, he sought his book: dozens of chapters were lost, and he found only twenty-nine, which he taught.',
      probes: [
        { id: 'puzzle', question: 'Why hide a copy an erudite was allowed to keep?', answer: 'The source does not say. Fear, prudence, or a later storyteller’s neatness. Note too what destroyed the missing chapters: years of war, not only the order.' },
      ],
      gives: ['k-qin-hidden'],
      claims: ['c-qin-fusheng'],
    },
    {
      id: 's-qin-yiwenzhi',
      title: 'The Han History on the Odes',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Ban Gu and the compilers of the Han History',
      date: 'First century CE',
      place: 'The Eastern Han court',
      purpose: 'A treatise cataloguing the imperial library.',
      provenance: 'Transmitted text of the Hanshu, “Treatise on Arts and Letters”.',
      translation: 'Paraphrase of the Hanshu treatise.',
      text: 'The Odes came through the Qin complete, because they were chanted and recited, not kept only on bamboo and silk.',
      probes: [
        { id: 'memory', question: 'What does this say about burning books?', answer: 'That a text living in memory cannot be burned. For poetry learned by heart, the order of 213 attacked copies, not knowledge.' },
      ],
      gives: ['k-qin-recited'],
      claims: ['c-qin-yiwenzhi'],
    },
    {
      id: 's-qin-weihong',
      title: 'A later tale: the melons of Mount Li',
      kind: 'testimony',
      authenticity: 'authentic-paraphrase',
      creator: 'Attributed to Wei Hong, a scholar of the first century CE',
      date: 'First century CE, some 250 years after the events',
      place: 'Eastern Han',
      purpose: 'Part of an account of how the classics were transmitted.',
      provenance: 'Known from later quotation, not as an independent work.',
      translation: 'Paraphrase of the tale as usually retold in modern summaries; details not independently verified in this build.',
      text: 'As the tale is usually retold: the emperor had melons made to grow in winter in a valley near Mount Li, and invited the scholars to come and explain the wonder. As they argued, earth was thrown down on them from above, and some 700 were buried.',
      probes: [
        { id: 'compare', question: 'How does this differ from the Shiji?', answer: '700 not 460 and, in the usual retelling, a valley at Mount Li, not Xianyang; a trick and a live burial, not an interrogation. The story has grown in the telling.' },
      ],
      claims: ['c-qin-weihong'],
    },
    {
      id: 's-qin-shuihudi',
      title: 'Slips from Shuihudi tomb 11',
      kind: 'object',
      authenticity: 'object',
      creator: 'Qin officials; buried with a local official',
      date: 'Third century BCE; the tomb closed c. 217 BCE',
      place: 'Shuihudi, Yunmeng, Hubei',
      purpose: 'Working texts of a local official, buried with him.',
      provenance: 'Excavated in 1975; legal texts translated by A. F. P. Hulsewé (1985).',
      text: 'More than a thousand bamboo slips laid around the coffin: statutes, answers to legal questions, model cases for investigators, a year-by-year chronicle, and almanacs for choosing lucky days.',
      probes: [
        { id: 'exempt', question: 'Would the 213 order have touched these?', answer: 'Hardly. Law was the state’s own, and almanacs for divination were exempt. This is the library the order wanted officials to have.' },
        { id: 'select', question: 'Does one tomb show what people read?', answer: 'It shows what one official chose to be buried with. Tombs select. Absence of the Odes here proves nothing either way.' },
      ],
      claims: ['c-qin-shuihudi', 'c-qin-chengdan', 'c-qin-hanlaw'],
    },
    {
      id: 's-qin-liye',
      title: 'The well at Liye',
      kind: 'record',
      authenticity: 'object',
      creator: 'Clerks of Qianling county',
      date: 'c. 222–208 BCE',
      place: 'Liye, Hunan',
      purpose: 'County archives.',
      provenance: 'Excavated from Well no. 1 in 2002; introduced in English by Robin D. S. Yates (2013).',
      text: 'Tens of thousands of wooden slips and boards: correspondence, logistics, legal cases, fines, purchases of rank, rations for convicts, records of officials’ sacrifices. Thrown into a well, perhaps as Qin rule crumbled.',
      probes: [
        { id: 'scale', question: 'What does the quantity tell you?', answer: 'That Qin governed by writing, down to a remote county. A state like this did not hate the written word; it wanted to control who used it, and how.' },
      ],
      claims: ['c-qin-liye'],
    },
    {
      id: 's-qin-stele',
      title: 'A Qin stele inscription',
      kind: 'inscription',
      authenticity: 'authentic-paraphrase',
      creator: 'The First Emperor’s court',
      date: 'Set up on tours, 219 BCE onwards',
      place: 'Sacred mountains of the east',
      audience: 'Heaven, the spirits, the conquered east, posterity',
      purpose: 'To proclaim the emperor’s achievement and order.',
      provenance: 'Texts transmitted in Shiji ch. 6; the original stones are mostly lost.',
      translation: 'Paraphrase; see Kern (2000) for full translations.',
      text: 'Rhymed four-character lines praise the August Emperor who united all under Heaven, brought order to law and measure, and made the black-haired people at peace; the officials, reverent, inscribe his virtue on the stone.',
      probes: [
        { id: 'style', question: 'What tradition does this language belong to?', answer: 'Kern showed it draws on the ritual hymns of the classical tradition, the same tradition as the Odes. The court spoke the language of the books it restricted.', gives: ['k-qin-goodgov'] },
      ],
      claims: ['c-qin-stele', 'c-qin-unification'],
    },
    {
      id: 's-qin-kern',
      title: 'Kern on the stele inscriptions',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Martin Kern',
      date: '2000',
      place: 'The Stele Inscriptions of Ch’in Shih-huang (American Oriental Society)',
      purpose: 'To read the inscriptions as ritual texts.',
      provenance: 'Published monograph, paraphrased.',
      text: 'The Qin inscriptions are ritual hymns built from the language and forms of the classical tradition. The Qin court did not reject that tradition; it used it to represent imperial power. Elsewhere Kern has argued that the book burning’s effect on the classical tradition has been exaggerated.',
      probes: [
        { id: 'limit', question: 'Does this show the burning did not happen?', answer: 'No. It shows the court valued classical forms for its own purposes, which fits an order controlling private use better than one destroying the texts.' },
      ],
      claims: ['c-qin-stele', 'c-qin-kern'],
    },
    {
      id: 's-qin-nylan',
      title: 'Nylan on the “Confucian” classics',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Michael Nylan',
      date: '2001',
      place: 'The Five “Confucian” Classics (Yale University Press)',
      purpose: 'To trace how five texts became “Confucian” classics.',
      provenance: 'Published monograph, paraphrased.',
      text: 'Calling the Five Classics “Confucian”, and telling how Qin tried to destroy them, owe much to Han-era constructions. The classics survived through many channels, and the story of their near-destruction suited those who claimed to have restored them.',
      probes: [
        { id: 'motive', question: 'Who benefited from a story of near-destruction?', answer: 'Han scholars who presented themselves as restorers of lost learning, and a dynasty that defined itself against Qin.' },
      ],
      claims: ['c-qin-nylan2001', 'c-qin-csik'],
    },
    {
      id: 's-qin-nylan1998',
      title: '“Sima Qian: A True Historian?”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Michael Nylan',
      date: '1998',
      place: 'Early China 23–24',
      purpose: 'To ask what kind of book the Shiji is.',
      provenance: 'Published article, paraphrased.',
      text: 'The Shiji is better read as a product of the religious and filial beliefs of its time than as the work of a lone genius or a seeker of objectivity. Sima Qian fulfilled his father’s dying wish by gathering the stories of remarkable men and women, restoring them to life.',
      probes: [
        { id: 'use', question: 'Does this make the Shiji useless as evidence?', answer: 'No. It tells you what the author was doing, so you can read with the grain and against it. A purpose is not a lie.' },
      ],
      claims: ['c-qin-nylan1998', 'c-qin-sima'],
    },
    {
      id: 's-qin-petersen',
      title: '“Which Books Did the First Emperor of Ch’in Burn?”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Jens Østergård Petersen',
      date: '1995',
      place: 'Monumenta Serica 43',
      purpose: 'To identify the books the order targeted.',
      provenance: 'Published article; described here only by its question.',
      text: 'Petersen asks which books the order actually targeted, by examining what the phrase bai jia, usually translated “the hundred schools”, meant in early sources, rather than assuming it meant later categories of philosophical schools.',
      probes: [
        { id: 'words', question: 'Why does the meaning of one phrase matter?', answer: 'Because “the hundred schools” sounds like all philosophy. If the phrase meant something narrower in Qin usage, the order was narrower too.' },
      ],
      claims: ['c-qin-petersen', 'c-qin-csik'],
    },
  ],

  /* -------------------------------- clues ------------------------------- */
  clues: [
    { id: 'k-qin-odes', label: 'the Odes and Documents', category: 'thing' },
    { id: 'k-qin-practical', label: 'books on medicine, divination and planting', category: 'thing' },
    { id: 'k-qin-qin-records', label: 'Qin’s own records', category: 'thing' },
    { id: 'k-qin-commandery', label: 'the officials', category: 'institution' },
    { id: 'k-qin-erudites', label: 'the court erudites', category: 'institution' },
    { id: 'k-qin-han', label: 'the Han dynasty', category: 'institution' },
    { id: 'k-qin-qin-dyn', label: 'the Qin court', category: 'institution' },
    { id: 'k-qin-century', label: 'about a century', category: 'quantity' },
    { id: 'k-qin-decade', label: 'about a decade', category: 'quantity' },
    { id: 'k-qin-tyranny', label: 'Qin’s cruelty', category: 'cause' },
    { id: 'k-qin-goodgov', label: 'Qin’s good order', category: 'cause' },
    { id: 'k-qin-recited', label: 'recited from memory', category: 'action' },
    { id: 'k-qin-hidden', label: 'hidden in walls', category: 'action' },
    { id: 'k-qin-burned', label: 'handed in to be burned', category: 'action' },
    { id: 'k-qin-xiangyu', label: 'Xiang Yu', category: 'person' },
    { id: 'k-qin-lisi', label: 'Li Si', category: 'person' },
    { id: 'k-qin-fangshi', label: 'masters of techniques (fangshi)', category: 'person' },
    { id: 'k-qin-ru', label: 'followers of Confucius (ru)', category: 'person' },
  ],

  /* ------------------------------ characters ---------------------------- */
  characters: [
    {
      id: 'p-qin-clerk',
      name: 'Clerk Yan',
      role: 'Clerk in the Chancellor’s office',
      composite: true,
      look: { skin: '#e0b890', robe: '#1a1a22', trim: '#8a7a5a', hair: '#141010', hat: 'cap', prop: 'tablet' },
      anchor: 'chancellor-office',
      brief: 'Copies orders for the Chancellor Li Si; thinks in statutes, deadlines and exemptions; proud of exactness, faintly comic in his love of procedure. Knows what the order said and who was exempt. Does not know how it will be remembered. Withholds that many households handed in old almanacs and kept the poems, until shown the posted notice.',
      greeting: [
        { who: 'p-qin-clerk', text: 'State your business, ward and household. Slowly. I am writing it down. I am always writing it down.' },
      ],
      topics: [
        {
          id: 'order',
          label: 'What did the Chancellor propose?',
          lines: [
            { who: 'p-qin-clerk', text: 'The Chancellor Li Si observed that scholars use the past to criticise the present and confuse the people. Remedy: private copies of the Odes, the Documents and the hundred schools to the officials, to be burned. Thirty days.' },
            { who: 'p-qin-clerk', text: 'Exemptions, however. The erudites keep theirs. Medicine, divination and planting are spared. And anyone who wishes to study the statutes takes an official as teacher. Order, you see. Not ignorance. Order.' },
          ],
          gives: ['k-qin-lisi'],
        },
        {
          id: 'which',
          label: 'Which books count as “the hundred schools”?',
          lines: [
            { who: 'p-qin-clerk', text: 'Whatever the officials decide counts. That is what officials are for.' },
            { who: 'minerva', text: 'A modern scholar asked exactly this question, and found it harder than it sounds. His article is in the Archive.' },
          ],
          gives: ['s-qin-petersen'],
        },
      ],
      present: [
        {
          source: 's-qin-edict-board',
          lines: [
            { who: 'p-qin-clerk', text: 'Near enough to my copy. (He lowers his voice.) Between ourselves, half the ward handed in old almanacs and kept the poems. Hard to burn what your grandmother sings in the kitchen.' },
          ],
        },
        {
          source: 's-qin-canon',
          lines: [
            { who: 'p-qin-clerk', text: '“Every book”? Then who burned the statutes? Who burned the tallies? Who burned me? Someone has been very careless with a sentence.' },
          ],
        },
      ],
      shrug: 'That falls outside the jurisdiction of this office.',
      barks: ['I am writing it down.', 'Order. Not ignorance.'],
    },
    {
      id: 'p-qin-erudite',
      name: 'Master Fan',
      role: 'Erudite (boshi) of the court',
      composite: true,
      look: { skin: '#e8c098', robe: '#2a2a30', trim: '#c8b890', hair: '#c8c4c0', hat: 'cap', prop: 'scroll', elder: true },
      anchor: 'erudites-hall',
      brief: 'One of the court erudites, keeper of exempt copies, frightened since the purge began. Knows that the court kept its copies, that colleagues were interrogated and denounced one another, and that the victims included many who were not followers of Confucius. Wants to survive and to keep his texts. Withholds, with shame, that he named a colleague under questioning; reveals it only when shown the account of 212 BCE.',
      greeting: [
        { who: 'p-qin-erudite', text: 'Speak softly. The racks have ears, and the ears have brushes.' },
      ],
      topics: [
        {
          id: 'kept',
          label: 'Were your books burned?',
          requires: ['k-qin-erudites'],
          lines: [
            { who: 'p-qin-erudite', text: 'No. The order spares the erudites. Our copies are here, wrapped in silk, counted. The court wants the Odes in the right mouths, not in no mouths.' },
          ],
        },
        {
          id: 'purge',
          label: 'Who was taken this year?',
          requires: ['b-qin-exempt'],
          lines: [
            { who: 'p-qin-erudite', text: 'It began with the elixir men who fled. Then the censors questioned everyone with learning in the capital. Diviners, elixir men, men who recite the old books. They called us all “the scholars”.' },
            { who: 'minerva', text: 'He speaks of what he saw, and he does not know how many died. Treat his fear as evidence of the atmosphere, not of the number.' },
          ],
        },
      ],
      present: [
        {
          source: 's-qin-212',
          lines: [
            { who: 'p-qin-erudite', text: '(after a long silence) “They denounced one another.” Yes. They asked me who spoke against His Majesty at a dinner. I gave a name. I tell myself he would have been named anyway.' },
            { who: 'p-qin-erudite', text: 'Write that the scholars were afraid. Do not write that we were brave. Most of us were not.' },
          ],
        },
        {
          source: 's-qin-canon',
          lines: [
            { who: 'p-qin-erudite', text: '“Confucian scholars”? Some of us honour Master Kong. Many who were taken did not. Your chronicle has given them a teacher they never had.' },
          ],
        },
      ],
      shrug: 'I know nothing of that. Truly. Please go.',
      barks: ['Speak softly.'],
    },
    {
      id: 'p-qin-woman',
      name: 'Lady Ji',
      role: 'Mistress of a modest household',
      composite: true,
      look: { skin: '#e8c4a0', robe: '#6a3a3a', trim: '#d8c090', hair: '#141010', hat: 'none', prop: 'none' },
      anchor: 'courtyard-house',
      brief: 'Runs a household of an under-official’s family; weaves; sings the Odes to her children as her mother did. Knows that what lives in memory cannot be confiscated, and has hidden a bundle of slips in a wall. Practical, wry, unafraid of clerks. Withholds the hiding place until shown the order’s exemptions, when she decides what she can safely admit.',
      greeting: [
        { who: 'p-qin-woman', text: 'If you have come for books, there are none. If you have come for millet, there is a little. If you have come for gossip, sit down.' },
      ],
      topics: [
        {
          id: 'song',
          label: 'Do you know any of the Odes?',
          lines: [
            { who: 'p-qin-woman', text: '(She sings a few lines of an old song about gathering herbs by the river, then stops.) My mother sang that. Her mother sang it. Let them come and burn my mouth.' },
          ],
          gives: ['k-qin-recited'],
        },
        {
          id: 'neighbours',
          label: 'What did the ward do when the order came?',
          lines: [
            { who: 'p-qin-woman', text: 'Some handed in everything and wept. Some handed in old calendars and called them books. Old Wang burned his own grandfather’s commentary because he was frightened of his son-in-law. Orders do not burn books. Frightened people do.' },
          ],
        },
      ],
      present: [
        {
          source: 's-qin-memorial',
          lines: [
            { who: 'p-qin-woman', text: 'Medicine is spared, you say. Divination is spared. (She glances at the freshly plastered wall.) Then my late father’s bundle behind that plaster is certainly medicine. Very old medicine. Do not tap the wall.' },
          ],
          gives: ['k-qin-hidden'],
        },
      ],
      shrug: 'That is men’s business, or so they keep telling me.',
      barks: ['Sit down.'],
    },
    {
      id: 'p-qin-convict',
      name: 'Heng',
      role: 'Convict wall-builder (chengdan)',
      composite: true,
      look: { skin: '#b08058', robe: '#7a3a2a', trim: '#5a4a3a', hair: '#2a2018', hat: 'none', prop: 'pick' },
      anchor: 'wall-works',
      brief: 'Sentenced to years of labour as a wall-builder for a theft he says he did not commit; tattooed; fed a ration recorded on a tally. Knows the convict gangs, the overseers, the rations. Has heard that men who kept books past the deadline are sent here, but has met none; says so. Withholds nothing; he has nothing left to lose.',
      greeting: [
        { who: 'p-qin-convict', text: 'Mind the tamping pole. Every blow is counted. So is every bowl of millet. They count us better than they feed us.' },
      ],
      topics: [
        {
          id: 'life',
          label: 'What is a wall-builder’s life?',
          lines: [
            { who: 'p-qin-convict', text: 'Earth in the frame, pound, pound, move the frame, earth again. Rations on a tally. Fail the quota, more years. The law has a name for everything we are.' },
          ],
        },
        {
          id: 'books',
          label: 'Are men sent here for keeping books?',
          requires: ['b-qin-exempt'],
          lines: [
            { who: 'p-qin-convict', text: 'That is what the notice says: tattoo and the wall. I have met thieves, deserters, men who spoke rashly. A man for a book? Not yet. Maybe they burn their books quickly.' },
            { who: 'minerva', text: 'A penalty in an order is not proof that it was imposed. He has seen none; that is all his testimony can bear.' },
          ],
        },
      ],
      present: [
        {
          source: 's-qin-liye',
          lines: [
            { who: 'p-qin-convict', text: 'Slips about rations for convicts? Of course. Somewhere a clerk wrote down my millet. I hope his brush ran dry.' },
          ],
        },
      ],
      shrug: 'Can I build a wall with it? No? Then it is not my concern.',
      barks: ['Every blow is counted.'],
    },
    {
      id: 'p-qin-fangshi',
      name: 'Master Song',
      role: 'Master of techniques (fangshi)',
      composite: true,
      look: { skin: '#e0b088', robe: '#3a2a4a', trim: '#c84a3a', hair: '#4a4040', hat: 'topknot', prop: 'staff' },
      anchor: 'fangshi-lodging',
      brief: 'An alchemist and diviner of the kind who promised the emperor elixirs; a colleague of Hou Sheng and Lu Sheng, who fled; packing to flee himself. Slippery, theatrical, frightened under the patter. Knows the purge began with men like him, not with readers of the Odes. Withholds where Lu Sheng went.',
      greeting: [
        { who: 'p-qin-fangshi', text: 'Ah, a seeker! Immortality, a lucky day, a cure for baldness? Quickly, I am, ah, travelling soon.' },
      ],
      topics: [
        {
          id: 'fled',
          label: 'Why did Hou Sheng and Lu Sheng run?',
          lines: [
            { who: 'p-qin-fangshi', text: 'They promised His Majesty the herb of deathlessness and could not find it. Then they said unkind things about his temper, which was unwise, and true. Then they ran, which was wise.' },
            { who: 'p-qin-fangshi', text: 'After that the censors came for everyone who knows anything: men like me first, then the reciters of old books. Learning is learning, to an angry man.' },
          ],
          gives: ['k-qin-fangshi'],
        },
        {
          id: 'number',
          label: 'How many were taken?',
          requires: ['s-qin-212'],
          lines: [
            { who: 'p-qin-fangshi', text: 'Hundreds. I did not count. I was busy not being one of them. Put in pits, they say. I did not go to look.' },
          ],
        },
      ],
      present: [
        {
          source: 's-qin-212',
          lines: [
            { who: 'p-qin-fangshi', text: '“The scholars all recite and model themselves on Confucius.” Ha! The young prince was being kind to the dead. Half of them could not recite two lines. They were mine: diviners, elixir-makers, star-readers.' },
          ],
        },
        {
          source: 's-qin-weihong',
          lines: [
            { who: 'p-qin-fangshi', text: 'Melons in winter? Seven hundred? (A shaky laugh.) Now that is a story with a trick in it. I like it. I would sell it. I would not believe it.' },
          ],
        },
      ],
      shrug: 'The stars are silent on that. So am I.',
      barks: ['Travelling soon.'],
    },
    {
      id: 'p-qin-countyscribe',
      name: 'Shen',
      role: 'County scribe from the south, visiting the capital',
      composite: true,
      look: { skin: '#d8a880', robe: '#2a2a2a', trim: '#a89070', hair: '#141010', hat: 'cap', prop: 'brush' },
      anchor: 'county-desk',
      brief: 'A local official from a southern county, in the capital on business; carries statutes, legal answers and a day-book, like the official buried at Shuihudi. Knows how much a county writes, and that his texts were never in danger. Dry humour about paperwork. Withholds his low opinion of court scholars, until shown the Canon draft.',
      greeting: [
        { who: 'p-qin-countyscribe', text: 'You want to know about books? I have forty bundles of statutes on that donkey. Nobody is burning those. Believe me, I have asked.' },
      ],
      topics: [
        {
          id: 'kit',
          label: 'What does a county scribe carry?',
          lines: [
            { who: 'p-qin-countyscribe', text: 'Statutes. Answers to questions about statutes. Model cases for investigations. My chronicle of the years. And the day-book, for choosing a lucky day to start a journey, or a lawsuit.' },
            { who: 'minerva', text: 'An official buried at Shuihudi took exactly such a library to his grave. The Archive has it.' },
          ],
          gives: ['s-qin-shuihudi'],
        },
      ],
      present: [
        {
          source: 's-qin-memorial',
          lines: [
            { who: 'p-qin-countyscribe', text: 'Divination exempt: my day-book is safe. Law, the officials’ own: safe. “Take officials as teachers”: that is me, apparently. I have never felt so important.' },
          ],
        },
        {
          source: 's-qin-canon',
          lines: [
            { who: 'p-qin-countyscribe', text: '“Every book.” Whoever wrote that has never seen a county office. We drown in writing. This state could not hate writing if it tried; it would have to stop governing.' },
          ],
        },
      ],
      shrug: 'Not in my statutes.',
      barks: ['Forty bundles.'],
    },
    {
      id: 'p-qin-han',
      name: 'Archivist Du',
      role: 'An echo of a Han palace archivist, c. 100 BCE',
      composite: true,
      look: { skin: '#e8c4a0', robe: '#5a2a2a', trim: '#d8b060', hair: '#2a2020', hat: 'cap', prop: 'scroll' },
      anchor: 'han-annex',
      brief: 'An imagined echo of an archivist at the Han court in the time of Emperor Wu, who has seen the Grand Historian at work. Knows the Shiji’s account, Jia Yi’s essay, and the stories of scholars who restored lost texts. Believes Qin was cruel, as everyone at the Han court does. Knows nothing written after his own time. Withholds, until pressed, his unease that the Grand Historian’s sources for Qin were limited.',
      greeting: [
        { who: 'p-qin-han', text: 'Welcome to the library of the Han, where everything the Qin tried to burn has been lovingly restored. Mostly. Some of it. Sit.' },
      ],
      topics: [
        {
          id: 'historian',
          label: 'Who wrote the account of Qin?',
          lines: [
            { who: 'p-qin-han', text: 'The Grand Historian, Sima Qian, who finished his father’s work. He writes of the Qin about a hundred years after its fall. Here is what he says of the year of the burning.' },
          ],
          gives: ['s-qin-memorial', 'k-qin-century'],
        },
        {
          id: 'purge',
          label: 'And the year after?',
          requires: ['s-qin-memorial'],
          lines: [
            { who: 'p-qin-han', text: 'The purge of the scholars. Four hundred and sixty, in pits, at Xianyang. A terrible year. Read it; he writes it plainly.' },
          ],
          gives: ['s-qin-212'],
        },
        {
          id: 'faults',
          label: 'What does the Han court think of Qin?',
          requires: ['s-qin-212'],
          lines: [
            { who: 'p-qin-han', text: 'That it fell because it was cruel. Jia Yi said it best, and the Grand Historian quotes him to close the chapter. Every schoolboy here can recite it.' },
          ],
          gives: ['s-qin-jiayi'],
        },
        {
          id: 'fusheng',
          label: 'How did the old books survive?',
          requires: ['b-qin-exempt'],
          lines: [
            { who: 'p-qin-han', text: 'Old Fu Sheng, who had been a Qin erudite, hid the Documents in a wall. When the wars ended he dug them out, but much was gone. He taught what remained.' },
          ],
          gives: ['s-qin-fusheng'],
        },
        {
          id: 'sources',
          label: 'What were the Grand Historian’s sources for Qin?',
          requires: ['b-qin-chronicler'],
          lines: [
            { who: 'p-qin-han', text: '(uncomfortably) What he could find. Records that survived, memorials, what old men remembered. Much burned in the war, you understand. Not only in the order. In the war.' },
          ],
        },
      ],
      present: [
        {
          source: 's-qin-shuihudi',
          lines: [
            { who: 'p-qin-han', text: 'Qin statutes and day-books from a tomb? We have the statutes too: the Han kept much of Qin law. Do not tell anyone I said so.' },
          ],
        },
      ],
      shrug: 'That is not in our catalogue.',
      barks: ['Mostly. Some of it.'],
    },
  ],

  /* ------------------------------- hotspots ----------------------------- */
  hotspots: [
    {
      anchor: 'wei-ferry',
      label: 'The Wei ferry',
      lines: [
        { who: 'narrator', text: 'Porters, river smell, black-capped officials checking passes. A city that writes down who enters it.' },
      ],
    },
    {
      anchor: 'canon-desk',
      label: 'The Canon chapter',
      lines: [
        { who: 'narrator', text: 'The Council’s purple ribbon. A note in the Provost’s hand: “The story everyone knows. Please confirm by Friday.”' },
      ],
      gives: ['s-qin-canon'],
    },
    {
      anchor: 'notice-wall',
      label: 'The notice wall',
      lines: [
        { who: 'narrator', text: 'A wooden board, freshly painted characters, a guard picking his teeth. Two women read it aloud to a man who cannot.' },
      ],
      gives: ['s-qin-edict-board'],
    },
    {
      anchor: 'collection-yard',
      label: 'The collection yard',
      requires: ['b-qin-exempt'],
      lines: [
        { who: 'narrator', text: 'Bundles counted against tallies, then carried to the pit. A clerk sets aside a bundle of medical recipes: exempt. The smoke is real. So is the counting.' },
      ],
    },
    {
      anchor: 'palace-terrace',
      label: 'The palace terraces',
      requires: ['b-qin-exempt'],
      lines: [
        { who: 'narrator', text: 'Halls on rammed-earth terraces, lacquer and bronze. The Archive marker reads: “Burned 206 BCE.”' },
        { who: 'tavernier', text: 'The court kept its copies here. Six years later a rebel army burned the palaces, and the chronicler says the fire lasted three months. Ask which fire did more damage.' },
      ],
      gives: ['s-qin-xiangyu'],
    },
    {
      anchor: 'market',
      label: 'The marketplace',
      requires: ['b-qin-chronicler'],
      lines: [
        { who: 'narrator', text: 'Grain, salt, lacquer cups. At the far end, a swept and empty space where sentences are carried out in public. People walk around it.' },
      ],
    },
    {
      anchor: 'stele-copy',
      label: 'Rubbing of a Qin stele',
      lines: [
        { who: 'narrator', text: 'Neat columns of four-character lines, rhyming, solemn, full of praise for unity, law and measure.' },
        { who: 'tavernier', text: 'Note the style. This is not the prose of a court that despised the old texts. It is the ritual language of the old texts, borrowed for a new master.' },
      ],
      gives: ['s-qin-stele', 's-qin-kern'],
    },
    {
      anchor: 'liye-well',
      label: 'The Liye well',
      requires: ['b-qin-exempt'],
      lines: [
        { who: 'narrator', text: 'Layer after layer of wooden slips in the silt: one small county’s paperwork, thrown away when the world it served was ending.' },
      ],
      gives: ['s-qin-liye'],
    },
    {
      anchor: 'later-scrolls',
      label: 'Later Han writings',
      requires: ['b-qin-chronicler'],
      lines: [
        { who: 'narrator', text: 'Rolls written two and three centuries after Qin: a library catalogue, commentaries, collections of anecdotes. The story has kept growing on these shelves.' },
      ],
      gives: ['s-qin-yiwenzhi', 's-qin-weihong'],
    },
    {
      anchor: 'scholars-shelf',
      label: 'The Archive’s modern shelf',
      requires: ['b-qin-chronicler'],
      lines: [
        { who: 'wren', text: 'Two pieces by Michael Nylan. One asks what the Shiji is for. The other asks how five texts became “Confucian” at all. Read them before you decide what Sima Qian can bear.' },
      ],
      gives: ['s-qin-nylan', 's-qin-nylan1998'],
    },
    {
      anchor: 'pit-site',
      label: 'The pit outside the city',
      lines: [
        { who: 'narrator', text: 'The reconstruction draws only a sketch here: bare ground, a few uncertain lines. No excavation has found this place. The accounts of what happened here disagree.' },
        { who: 'minerva', text: 'Something terrible may well have happened here. The evidence lets us say people died; it does not let us draw how.' },
      ],
    },
    {
      anchor: 'lantern-stand',
      label: 'Halvorsen’s Atlas page',
      lines: [
        { who: 'narrator', text: 'Halvorsen copied the Shiji passage in three colours: black for what Qin documents could confirm, red for what only Sima Qian says, green for what later writers added. The green spreads across the page like ivy.' },
        { who: 'halvorsen', text: '(margin) Do not throw away the witness. Peel him.' },
      ],
    },
  ],

  /* ------------------------------ hypotheses ---------------------------- */
  hypotheses: [
    { id: 'h-qin-literal', statement: 'The Qin burned all the classics and buried 460 Confucian scholars alive.', heldBy: 'The Canon draft' },
    { id: 'h-qin-targeted', statement: 'The Qin ordered a targeted confiscation of private copies of the Odes, Documents and the hundred schools; court copies and practical books were kept; greater losses came with the wars that followed.' },
    { id: 'h-qin-legend', statement: 'The killings of 212 BCE are a later legend with no basis in events.' },
    { id: 'h-qin-courtiers', statement: 'The purge of 212 BCE struck scholars and masters of techniques at court who had offended the emperor, not “Confucians” as a school.' },
    { id: 'h-qin-antiwriting', statement: 'The Qin despised writing and learning.' },
  ],

  /* ------------------------------ relations ----------------------------- */
  relations: [
    { a: 's-qin-canon', b: 'h-qin-literal', type: 'supports', why: 'The Canon draft states the literal story as fact.' },
    { a: 's-qin-memorial', b: 'h-qin-literal', type: 'undermines', why: 'The order as reported spares the erudites’ copies and books on medicine, divination and planting: not “all the classics”.' },
    { a: 's-qin-memorial', b: 'h-qin-targeted', type: 'supports', why: 'Private copies, public argument and a deadline: an order to control use, not to abolish texts.' },
    { a: 's-qin-212', b: 'h-qin-courtiers', type: 'supports', why: 'The purge begins with fleeing masters of techniques and falls on “the scholars” of the capital; only Fusu links them to Confucius.' },
    { a: 's-qin-212', b: 'h-qin-legend', type: 'undermines', why: 'Names, a number, a procedure and a consequence for the heir: a legend would have to explain all of it away.' },
    { a: 's-qin-xiangyu', b: 'h-qin-targeted', type: 'supports', why: 'The palace, where the court’s copies were kept, burned in 206 BCE.' },
    { a: 's-qin-fusheng', b: 'h-qin-targeted', type: 'supports', why: 'A hidden copy survived the order but lost dozens of chapters in the wars.' },
    { a: 's-qin-fusheng', b: 'h-qin-literal', type: 'undermines', why: 'The Documents survived, in part, through an erudite.' },
    { a: 's-qin-yiwenzhi', b: 'h-qin-literal', type: 'undermines', why: 'The Odes survived complete because people knew them by heart.' },
    { a: 's-qin-jiayi', b: 's-qin-canon', type: 'explains', why: 'The Canon’s “war on learning” descends from Han polemic like Jia Yi’s.' },
    { a: 's-qin-weihong', b: 's-qin-212', type: 'contradicts', why: '700 not 460, and in its usual retelling Mount Li not Xianyang, a trick and a live burial: the later tale cannot be squared with the Shiji.' },
    { a: 's-qin-weihong', b: 's-qin-canon', type: 'explains', why: 'The vivid “buried alive” image owes much to retellings like this one.' },
    { a: 's-qin-shuihudi', b: 'h-qin-antiwriting', type: 'undermines', why: 'A local official was buried with more than a thousand slips of law and practical texts.' },
    { a: 's-qin-liye', b: 'h-qin-antiwriting', type: 'undermines', why: 'Tens of thousands of documents from a single remote county: Qin governed by writing.' },
    { a: 's-qin-stele', b: 'h-qin-literal', type: 'undermines', why: 'The court’s own inscriptions speak the ritual language of the classical tradition.' },
    { a: 's-qin-kern', b: 's-qin-stele', type: 'explains', why: 'Kern showed how the inscriptions borrow classical hymn forms to represent imperial power.' },
    { a: 's-qin-nylan', b: 'h-qin-literal', type: 'undermines', why: 'The “Confucian classics” and their near-destruction are partly Han constructions.' },
    { a: 's-qin-nylan1998', b: 's-qin-212', type: 'explains', why: 'Sima Qian wrote to honour the remarkable dead and fulfil a filial duty, which shapes how he tells their deaths.' },
    { a: 's-qin-petersen', b: 'h-qin-targeted', type: 'supports', why: 'If “the hundred schools” meant something narrower in Qin usage, the order was narrower than later readers assumed.' },
  ],

  /* ---------------------------- breakthroughs --------------------------- */
  breakthroughs: [
    {
      id: 'b-qin-exempt',
      title: 'Not every book',
      text: 'The order, as the Shiji reports it, targeted private copies and public argument. The court kept its copies; medicine, divination and planting were spared. A policy of control, not of oblivion.',
      when: ['d-qin-edict', 's-qin-memorial|h-qin-literal|undermines'],
      resolves: ['region-erudites-hall'],
    },
    {
      id: 'b-qin-chronicler',
      title: 'A witness a century late',
      text: 'Our only detailed account was written about a hundred years later, at a court that defined itself against Qin. Bias does not empty a source; it tells you where to press.',
      when: ['d-qin-chronicler', 's-qin-jiayi|s-qin-canon|explains'],
      resolves: ['region-han-annex'],
    },
    {
      id: 'b-qin-paper-state',
      title: 'A state that wrote everything',
      text: 'Tombs and wells full of Qin documents show a state that governed by writing down to the smallest county. Qin did not hate the written word. It wanted to decide who used it, and for what.',
      when: ['s-qin-shuihudi|h-qin-antiwriting|undermines', 's-qin-liye|h-qin-antiwriting|undermines'],
      resolves: ['region-county-office'],
    },
    {
      id: 'b-qin-survival',
      title: 'The second fire',
      text: 'Texts survived in memory and in hiding places; the court’s own copies probably burned with the palaces in 206 BCE. The wars after Qin may have destroyed more than the order did.',
      when: ['d-qin-survival', 's-qin-xiangyu|h-qin-targeted|supports'],
      resolves: ['region-palace'],
    },
    {
      id: 'b-qin-growing',
      title: 'The story grows',
      text: 'In the Shiji, the purge starts with elixir-sellers and falls on “the scholars” of the capital. Some two and a half centuries on, a tale has 700 victims and, as usually retold, a trick and a live burial. Each retelling made the dead more Confucian and the emperor more theatrical.',
      when: ['s-qin-weihong|s-qin-212|contradicts', 's-qin-212|h-qin-courtiers|supports'],
      resolves: ['region-market'],
    },
  ],

  /* ----------------------------- deductions ----------------------------- */
  deductions: [
    {
      id: 'd-qin-edict',
      title: 'What the order said',
      template: 'Private copies of {0} had to be handed to {1} for burning; copies held by {2} were spared, as were {3}.',
      blanks: [
        { accept: ['k-qin-odes'], category: 'thing' },
        { accept: ['k-qin-commandery'], category: 'institution' },
        { accept: ['k-qin-erudites'], category: 'institution' },
        { accept: ['k-qin-practical'], category: 'thing' },
      ],
      requires: ['s-qin-memorial'],
      solved: 'Read the exemptions as carefully as the prohibitions. They tell you what the order was for.',
    },
    {
      id: 'd-qin-chronicler',
      title: 'Placing the witness',
      template: 'Sima Qian wrote {0} after the events, under {1}, whose claim to rule rested partly on {2}.',
      blanks: [
        { accept: ['k-qin-century'], category: 'quantity' },
        { accept: ['k-qin-han'], category: 'institution' },
        { accept: ['k-qin-tyranny'], category: 'cause' },
      ],
      requires: ['s-qin-212', 's-qin-jiayi'],
      solved: 'Distance, patron and motive: the three questions to put to any chronicler before you put your questions to the past.',
    },
    {
      id: 'd-qin-survival',
      title: 'How the books survived',
      template: 'Texts survived because they were {0} or {1}; the palace collections burned when {2} took Xianyang.',
      blanks: [
        { accept: ['k-qin-recited'], category: 'action' },
        { accept: ['k-qin-hidden'], category: 'action' },
        { accept: ['k-qin-xiangyu'], category: 'person' },
      ],
      requires: ['s-qin-yiwenzhi', 's-qin-fusheng', 's-qin-xiangyu'],
      solved: 'Loss and survival had many causes. A single villain makes a better story and a worse history.',
    },
  ],

  /* ----------------------------- judgements ----------------------------- */
  judgements: [
    { id: 'j-qin-order', statement: 'In 213 BCE the Qin court ordered private copies of the Odes and Documents to be surrendered and burned.', accept: ['strong'], why: 'Reported in detail by the Shiji, with procedure and penalties that fit Qin law; a single later source, so strong rather than established.' },
    { id: 'j-qin-all', statement: 'The Qin destroyed every copy of the classics.', accept: ['unsupported'], why: 'The order spared the erudites’ copies, and texts survived in memory and in hiding.' },
    { id: 'j-qin-killing', statement: 'In 212 BCE the court had a large number of scholars and masters of techniques killed at Xianyang.', accept: ['plausible'], why: 'The Shiji reports it with specifics, and such a purge fits the reign; but it is one account, written a century later.' },
    { id: 'j-qin-alive', statement: 'Those killed in 212 BCE were buried alive.', accept: ['uncertain'], why: 'The Shiji says they were put in pits and nothing more. Live burial is how later readers understood it.' },
    { id: 'j-qin-confucian', statement: 'The victims of 212 BCE were followers of Confucius, killed for being followers of Confucius.', accept: ['unsupported', 'uncertain'], why: 'The purge began with masters of techniques; only the heir’s protest links the victims to Confucius.' },
    { id: 'j-qin-writing', statement: 'The Qin state was hostile to writing as such.', accept: ['unsupported'], why: 'Shuihudi and Liye show a state that governed through enormous quantities of writing.' },
    { id: 'j-qin-fire', statement: 'More texts were lost in the wars and fires after Qin’s fall than to the order of 213 BCE.', accept: ['plausible', 'uncertain'], why: 'The palace fire of 206 BCE and Fu Sheng’s losses in the wars point that way, but no one counted.' },
  ],

  /* ------------------------------- seminar ------------------------------ */
  seminar: {
    id: 'sem-qin',
    title: 'The unreliable chronicler',
    question: 'How far can we trust Sima Qian’s account of the burning of the books and the burying of the scholars?',
    briefing: [
      'Almost everything we know about 213–212 BCE comes from the Shiji, written about a century later at the Han court, which justified itself by Qin’s cruelty.',
      'Excavated Qin documents show a state that governed by writing; later Han tales inflate the purge; the court’s own inscriptions borrow classical language.',
      'Decide how to use this witness. The Provost will be listening: the Canon needs a sentence it can print.',
    ],
    positions: [
      { id: 'pos-qin-trust', text: 'Trust it: Sima Qian is our best source, and the story is true as told.', defensible: false, note: 'It ignores his distance, his patrons and the growth of the story in later retelling.' },
      { id: 'pos-qin-reject', text: 'Reject it: a Han polemic written a century late to blacken Qin.', defensible: false, note: 'It throws away our only detailed witness, including details that cut against a simple tyrant story.' },
      { id: 'pos-qin-critical', text: 'Use it critically: the order of 213 is credible in outline; a purge in 212 probably happened; its victims, method and meaning were reshaped in Han retelling.', defensible: true, note: 'The working position of most historians.' },
      { id: 'pos-qin-layered', text: 'Use it in layers: separate what the Shiji reports, what Han polemic added and what later tales invented, and test each layer against excavated Qin evidence where it can be tested.', defensible: true, note: 'Critical reading made into a method.' },
    ],
    rounds: [
      {
        by: 'tavernier',
        objection: 'The order reads like a genuine administrative document: categories, exemptions, a deadline, graded penalties. Is that not a mark of authenticity?',
        responses: [
          { move: 'qualify', text: 'It supports the outline: tattooing and wall-building are known Qin punishments. It cannot show how strictly the order was enforced, or where.', quality: 2, reply: 'Exactly the right size of claim. Form tells you about the document; it does not tell you about the bonfires.' },
          { move: 'restate', text: 'It is in the Shiji, our fullest history of Qin, written by the court’s own Grand Historian, so the passage can be taken as authentic exactly as it stands.', quality: 0, reply: 'Being in a book is not a test. Tell me what makes this passage credible.' },
          { move: 'qualify', text: 'Administrative detail is exactly what a skilled later writer might add to make an invented order sound official.', quality: 1, reply: 'Some is. This kind, matching a legal system known only from excavation, is harder to invent. Weigh it.' },
        ],
      },
      {
        by: 'wren',
        objection: 'Your only detailed witness wrote a century later, at a court that justified itself by Qin’s cruelty. Why not simply discard him?',
        responses: [
          { move: 'distinguish', text: 'Bias tells me where to press, not what to throw away. Details that cut against a tyrant story, like the erudites’ exemption, are worth most.', quality: 2, reply: 'Details that work against an author’s interest are the gold in a biased source. Good.' },
          { move: 'concede', text: 'Agreed: a court historian writing for Qin’s conquerors cannot be trusted on Qin, so we should rely on the excavated documents alone instead.', quality: 1, reply: 'Excavated documents never mention the order at all. Discard him and you have no history of these years: a price, not a method.' },
          { move: 'dismiss', text: 'Sima Qian was the greatest historian of his age, and his care with sources is famous, so he would not bend his account of Qin.', quality: 0, reply: 'Greatness and purpose coexist. Every historian writes from somewhere.' },
        ],
      },
      {
        by: 'sato',
        evidence: 's-qin-shuihudi',
        objection: 'Tombs full of Qin writing: law, almanacs, chronicles. Doesn’t the ground show the burning was a myth?',
        responses: [
          { move: 'qualify', text: 'It shows the order spared legal and practical texts, as it said, and that Qin ruled by writing. Tombs choose their texts: missing Odes prove nothing.', quality: 2, reply: 'Good. The trowel can check the exemptions. It cannot check the bonfire.', revise: 'pos-qin-layered' },
          { move: 'restate', text: 'Yes: an official’s tomb from these very years holds law and almanacs but not a single Ode, so the classics were plainly not in wide circulation to burn.', quality: 0, reply: 'An argument from one coffin’s silence. Tombs are not libraries.' },
          { move: 'concede', text: 'Very little: a tomb shows what one man took to his grave, and the order concerned books in the capital, far to the north.', quality: 1, reply: 'The order applied across the empire, and the tomb tests its exemptions. The ground speaks to more than you allow.' },
        ],
      },
      {
        by: 'provost',
        objection: 'The public knows this story. Why unsettle it? The Canon must be clear, or people will stop listening to historians altogether.',
        responses: [
          { move: 'clarify', text: 'Clear is not simple: “Qin burned private copies of some books and purged scholars at court; later tellers made it a war on learning.”', quality: 2, reply: '(a pause) That is printable. I had not expected the careful version to be shorter than the myth.' },
          { move: 'dismiss', text: 'The public is simply wrong, and the Canon’s duty is to correct the record bluntly and at once, whatever readers find unsettling about it.', quality: 0, reply: 'Telling people they are wrong is not the same as telling them what is right.' },
          { move: 'concede', text: 'Keep the familiar story in the main text and put the doubts in a footnote; the readers who care about such doubts will probably find them there.', quality: 1, reply: 'Generous to me, unkind to the evidence. A footnote nobody reads is a polite way of sealing the doubt.' },
        ],
      },
    ],
    synthesis: [
      'Sourcing: you placed the chronicler in time, court and purpose before using him.',
      'Corroboration: you tested his account against excavated Qin documents, and knew where that test stopped.',
      'Historiography: you watched the story grow, and separated its layers.',
    ],
    scholars: [
      { name: 'Ulrich Neininger', work: 'Burying the Scholars Alive: On the Origin of a Confucian Martyrs’ Legend', year: 1983, position: 'Traced how the burying of the scholars became a legend of Confucian martyrdom.' },
      { name: 'Jens Østergård Petersen', work: 'Which Books Did the First Emperor of Ch’in Burn? On the Meaning of Pai Chia in Early Chinese Sources', year: 1995, position: 'Asked which books the order targeted by examining what bai jia meant in early sources.' },
      { name: 'Michael Nylan', work: 'Sima Qian: A True Historian?', year: 1998, position: 'The Shiji is shaped by religious and filial purposes, not by a quest for objectivity.' },
      { name: 'Martin Kern', work: 'The Stele Inscriptions of Ch’in Shih-huang: Text and Ritual in Early Chinese Imperial Representation', year: 2000, position: 'The Qin court used the classical tradition’s ritual language; it did not reject that tradition.' },
      { name: 'Michael Nylan', work: 'The Five “Confucian” Classics', year: 2001, position: 'The “Confucian” classics and the story of their destruction owe much to Han constructions.' },
      { name: 'Martin Kern', work: 'Early Chinese literature, beginnings through Western Han (The Cambridge History of Chinese Literature, vol. 1)', year: 2010, position: 'Treats the book burning’s effect on the classical tradition as exaggerated.' },
    ],
  },

  /* ------------------------------- transfer ----------------------------- */
  transfer: {
    id: 't-qin',
    title: 'An inscription at Mount Kuaiji',
    source: {
      id: 's-qin-x-kuaiji',
      title: 'The Kuaiji inscription, 210 BCE',
      kind: 'inscription',
      authenticity: 'authentic-paraphrase',
      creator: 'The First Emperor’s court',
      date: '210 BCE, on the emperor’s last tour',
      place: 'Mount Kuaiji, in the conquered south-east (modern Zhejiang)',
      audience: 'Heaven, the people of the region, posterity',
      purpose: 'To proclaim the emperor’s achievements and moral order.',
      provenance: 'Text transmitted in Shiji ch. 6; the original stone does not survive.',
      translation: 'Paraphrase of the lines as commonly translated; see Kern (2000) for a full translation. The wording was not independently re-checked in this build.',
      text: 'Rhymed lines praise the emperor who unified the realm and set customs right. Among them, as commonly translated: a widow with children who remarries betrays the dead and is unchaste; a man who commits adultery may be killed without guilt; men and women keep to their proper ways, and all is harmony.',
      probes: [
        { id: 'how', question: 'How do we have this text?', answer: 'Through the Shiji’s transcription, about a century later. The stone itself is lost.' },
        { id: 'where', question: 'Why proclaim this in the south-east?', answer: 'The region had its own customs. A proclamation of moral order there is also a statement of conquest.' },
      ],
      claims: ['c-qin-kuaiji'],
    },
    judgements: [
      { id: 'tj-qin-wish', statement: 'The court wished to be seen regulating family morality in the conquered south-east.', accept: ['strong'], why: 'That is exactly what a public inscription of this kind is for.' },
      { id: 'tj-qin-widows', statement: 'Widows in Kuaiji stopped remarrying after 210 BCE.', accept: ['unsupported'], why: 'A proclamation shows what the court wanted, not what people did.' },
      { id: 'tj-qin-wording', statement: 'We have the inscription’s exact original wording.', accept: ['plausible', 'uncertain'], why: 'The Shiji’s transcriptions of the steles are often thought close to the originals, but the stone is lost and cannot be checked.' },
    ],
    nextStep: [
      { text: 'Compare its rules with excavated Qin statutes on marriage and adultery to see if proclamation and law agree.', best: true, feedback: 'Yes: test the chronicle against documents made for different purposes, as you did with Shuihudi.' },
      { text: 'Accept it as a description of family life in the south-east, since an official text records what the law required.', best: false, feedback: 'Official texts describe what officials wanted. That is valuable, and it is not the same thing.' },
      { text: 'Dismiss it as Han invention, since it survives only in the Shiji and the Han wished to show Qin as harsh.', best: false, feedback: 'Transmission through a biased source calls for testing, not automatic rejection.' },
      { text: 'Count the moral terms in it, and compare the total with other steles, to measure how strict Qin society had become.', best: false, feedback: 'A word count measures the inscription’s rhetoric, not the society’s practice.' },
    ],
  },

  /* ------------------------------- epilogue ----------------------------- */
  epilogue: [
    { who: 'narrator', text: 'Xianyang fills with colour: the erudites’ hall, the county office, the palace on its terraces, the market. The pit outside the city stays a sketch.' },
    { who: 'provost', text: 'Thank you. The careful version is printable, and better than the myth. I owe you that admission.' },
    { who: 'provost', text: 'And now something you should hear from me first. When the Canon is published, the Council will seal contested reconstructions. Disputed places will be closed to readers until the committee rules. The public needs stability.' },
    { who: 'tavernier', text: '(quietly, after she has gone) Sealed. In the chapter about burning books. I do not think she sees it, and I do not think she is wrong to want stability. That is what makes it dangerous.' },
    { who: 'minerva', text: 'Next, two empires at opposite ends of the world, their coins and their chroniclers. Mr Vance has asked to work with you. Dr Okafor will follow the money.' },
  ],

  apparatus: {
    established: [
      'The Shiji reports an order of 213 BCE to burn private copies of the Odes, Documents and the hundred schools’ writings, sparing the erudites’ copies and practical books.',
      'The Shiji reports a purge of scholars at Xianyang in 212 BCE.',
      'Qin governed through large quantities of writing (Shuihudi, Liye).',
      'The Qin palaces were burned in 206 BCE.',
    ],
    inferred: [
      'The order of 213 BCE was a policy of control rather than total destruction.',
      'The wars after Qin’s fall destroyed many texts, perhaps more than the order did.',
      'The victims of 212 BCE included masters of techniques and court scholars of many kinds.',
    ],
    disputed: [
      'How strictly the order of 213 BCE was enforced.',
      'How the victims of 212 BCE died, and how many there were.',
      'How far the Han shaped the story to discredit Qin (Nylan; Kern; Neininger).',
      'What the phrase bai jia meant in the order (Petersen).',
    ],
    fictional: [
      'All seven characters are imagined composites; the Han archivist is an echo from a century later.',
      'The Canon draft and the notice board are composite teaching documents; the notice repeats the Shiji and cannot corroborate it.',
      'Lady Ji’s hidden bundle, the erudite’s denunciation and the ward’s handing-in of almanacs are invented illustrations.',
    ],
  },
};

export default q;
