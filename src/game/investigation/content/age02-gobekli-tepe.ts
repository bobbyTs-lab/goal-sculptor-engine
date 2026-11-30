/**
 * CHRONICLE v4 · Age II · "Potbelly Hill"
 * Göbekli Tepe: sanctuary of mobile foragers, or part of a settlement?
 * Characters are imagined composites; sources are real publications unless
 * marked as composite teaching documents.
 */
import type { Investigation } from '../types';

const q: Investigation = {
  id: 'gobekli',
  title: 'Potbelly Hill',
  age: 2,
  map: 'age02-gobekli-tepe',
  setting: 'Göbekli Tepe, near Şanlıurfa · c. 9500–8000 BCE, excavated since 1995',

  anchors: [
    { id: 'hill-path', describe: 'A dusty track climbing a bare limestone ridge north-east of Şanlıurfa. Below, a wide plain in late-summer gold; above, the rounded mound that gives the hill its name, Potbelly Hill.' },
    { id: 'guard-hut', describe: 'A small modern guard’s hut at the edge of the reconstruction, a tea kettle on a gas ring, plastic chairs, a faded poster of the pillars.' },
    { id: 'survey-cairn', describe: 'A low cairn of broken limestone slabs and flint flakes, as surveyors saw them in 1963, with an Archive marker post.' },
    { id: 'enclosure-d', describe: 'The great round Enclosure D: a ring wall of rough stone with T-shaped pillars set into it, stone benches, and two central pillars about 5.5 m tall, carved with arms, hands and belts.' },
    { id: 'enclosure-fill', describe: 'A cut section through the fill beside an enclosure wall: tumbled rubble, flint, animal bone and earth in sloping bands, labelled with sample tags.' },
    { id: 'carver-yard', describe: 'A stone-working yard on the plateau: flint picks, a half-finished T-pillar on wooden rollers, limestone dust in drifts.' },
    { id: 'quarry', describe: 'The limestone plateau quarry: an unfinished pillar still lying in the bedrock, cut channels and pick marks.' },
    { id: 'survey-table', describe: 'An Archive plan table under a sun awning, with a large site plan of Enclosures A to D and a laser rangefinder.' },
    { id: 'rectangular-buildings', describe: 'A cluster of small rectangular stone buildings on the slope, low walls and doorways, a later layer of the site.' },
    { id: 'grinding-floor', describe: 'A packed-earth floor by a rectangular building, littered with grinding slabs, handstones and stone bowls, a heap of wild grain on a hide.' },
    { id: 'cisterns', describe: 'Rock-cut cisterns on the bare plateau, fed by narrow channels carved into the bedrock to catch rain.' },
    { id: 'trough-row', describe: 'A row of large limestone troughs and basins near a building, some holding a greyish residue.' },
    { id: 'bone-store', describe: 'The zooarchaeology tent: trays of gazelle, aurochs and boar bones, a reference skeleton on a board, labels in Turkish and English.' },
    { id: 'excavator-tent', describe: 'An old excavation tent with folding chairs, shelves of site diaries from the 1990s and a framed photograph of the first season.' },
    { id: 'architect-station', describe: 'A drawing board on a tripod beside a measured section of the hillside, string lines and coloured tags marking slide deposits and repairs.' },
    { id: 'skull-case', describe: 'A glass case with fragments of human skull, three of them deeply grooved, one with a drilled hole.' },
    { id: 'lantern-post', describe: 'A wooden post with a hooded lantern where the Archive has pinned Halvorsen’s Atlas page for the hill.' },
  ],

  sketchRegions: ['region-enclosure-d', 'region-enclosures', 'region-rect-buildings', 'region-cisterns', 'region-trough-yard', 'region-quarry', 'region-plain-camps'],

  artDirection:
    'A bare limestone ridge in hard, slanting late-afternoon sun, about 9000 BCE: cream and grey stone, ochre earth, dry grasses, a few pistachio and almond trees on the slopes. The round enclosures sit in the mound like great stone rings, their T-pillars carved with foxes, boars, snakes and birds. People in hide and woven plant-fibre clothing, some carrying gazelle on poles, children chasing a dog. Smoke from cooking fires near the rectangular buildings. The modern guard’s hut and Archive posts are drawn slightly cooler, as markers of the present. The plain below, where seasonal visitors may have camped, never resolves: it stays a sepia sketch, because the evidence cannot yet say who came, how many, or for how long.',

  premise: [
    { who: 'narrator', text: 'A hill in south-eastern Türkiye. Rings of carved stone pillars, some taller than two people, raised before anyone in the region had domesticated wheat or sheep.' },
    { who: 'minerva', text: 'For twenty years it was famous as the world’s first temple: built, the story went, by wandering hunters who came to worship and went away. Then the trenches widened.' },
    { who: 'sato', text: 'I dig. I believe floors, sections and sealed layers. I don’t believe slogans, even good ones.' },
    { who: 'vance', text: 'And I count. Seven thousand grinding tools is not a slogan. Dr Sato and I have a small bet on this hill. Care to referee?' },
    { who: 'minerva', text: 'Your question for the Canon: temple of nomads, or part of a settled life? Mind each claim’s trench. A hill this size has been only partly dug.' },
  ],

  goals: [
    { text: 'Hear the case for a temple from the old excavation team', done: 's-gob-schmidt' },
    { text: 'Find out what the builders ate', done: 'b-gob-wild' },
    { text: 'Date the enclosures, not the rubble in them', done: 'b-gob-fill' },
    { text: 'Decide whether anyone lived on the hill', done: 'b-gob-living' },
    { text: 'Test the claim that they brewed beer', done: 'b-gob-troughs' },
    { text: 'Referee the argument between Sato and Vance', done: 'b-gob-plan' },
    { text: 'Defend your reading before the Archive’s scholars', done: 'seminar' },
    { text: 'Judge a building you have never seen', done: 'transfer' },
  ],

  skills: ['evidence', 'chronology', 'corroboration', 'historiography', 'argument'],

  /* ------------------------------- claims ------------------------------- */
  claims: [
    {
      id: 'c-gob-survey',
      text: 'A joint Istanbul–Chicago survey recorded the site in 1963, noting a cluster of mounds of reddish soil and limestone slabs. The excavators’ history says the surveyor dated it to the Neolithic without grasping its importance; a widely read magazine account says researchers had dismissed the hill as a medieval cemetery.',
      status: 'strong',
      sources: [
        { author: 'Göbekli Tepe Research Project (German Archaeological Institute)', work: 'Part 1: A (Re-) Discovery (1994–1996)', year: 2016, locator: 'The Tepe Telegrams (project blog)' },
        { author: 'Andrew Curry', work: 'Gobekli Tepe: The World’s First Temple?', year: 2008, locator: 'Smithsonian Magazine, November 2008' },
      ],
      note: 'The two accounts disagree on what the surveyors thought the slabs were.',
    },
    {
      id: 'c-gob-1994',
      text: 'Klaus Schmidt visited the hill in 1994, recognised the slabs as T-shaped pillars of the kind he knew from Nevalı Çori, and began excavating in 1995 with the Şanlıurfa Museum.',
      status: 'strong',
      sources: [
        { author: 'Göbekli Tepe Research Project (German Archaeological Institute)', work: 'Part 1: A (Re-) Discovery (1994–1996)', year: 2016, locator: 'The Tepe Telegrams (project blog)' },
        { author: 'Klaus Schmidt', work: 'Sie bauten die ersten Tempel. Das rätselhafte Heiligtum der Steinzeitjäger', year: 2006 },
      ],
    },
    {
      id: 'c-gob-schmidt',
      text: 'Schmidt interpreted the round enclosures as a sanctuary built by hunter-gatherers, without domestic buildings on the hill, and the enclosures as deliberately backfilled.',
      status: 'consensus',
      sources: [
        { author: 'Klaus Schmidt', work: 'Göbekli Tepe, Southeastern Turkey. A Preliminary Report on the 1995–1999 Excavations', year: 2000, locator: 'Paléorient 26 (1): 45–54' },
        { author: 'Klaus Schmidt', work: 'Sie bauten die ersten Tempel. Das rätselhafte Heiligtum der Steinzeitjäger', year: 2006 },
      ],
      note: 'That he held this view is not in doubt; the view itself has since been revised by the site’s current team.',
    },
    {
      id: 'c-gob-slogan',
      text: 'The phrase “First came the temple, then the city” is widely attributed to Schmidt in press coverage.',
      status: 'strong',
      sources: [{ author: 'Andrew Curry', work: 'Gobekli Tepe: The World’s First Temple?', year: 2008, locator: 'Smithsonian Magazine, November 2008' }],
      note: 'A press quotation, not a line from his scholarly reports.',
    },
    {
      id: 'c-gob-pillars',
      text: 'The enclosures contain T-shaped limestone pillars; the two central pillars of Enclosure D stand about 5.5 m tall and are carved with arms, hands and belts, making them stylised human-like figures.',
      status: 'consensus',
      sources: [
        { author: 'Klaus Schmidt', work: 'Sie bauten die ersten Tempel. Das rätselhafte Heiligtum der Steinzeitjäger', year: 2006 },
        { author: 'O. Dietrich, M. Heun, J. Notroff, K. Schmidt and M. Zarnkow', work: 'The role of cult and feasting in the emergence of Neolithic communities. New evidence from Göbekli Tepe, south-eastern Turkey', year: 2012, locator: 'Antiquity 86: 674–695' },
      ],
    },
    {
      id: 'c-gob-fauna',
      text: 'The animal bones from all levels of the site are of wild species; gazelle is the most common, with aurochs, wild boar and other wild animals. The plant remains are mostly wild cereals.',
      status: 'strong',
      sources: [
        { author: 'Joris Peters and Klaus Schmidt', work: 'Animals in the symbolic world of Pre-Pottery Neolithic Göbekli Tepe, south-eastern Turkey: a preliminary assessment', year: 2004, locator: 'Anthropozoologica 39 (1): 179–218' },
        { author: 'O. Dietrich and others', work: 'The role of cult and feasting in the emergence of Neolithic communities. New evidence from Göbekli Tepe, south-eastern Turkey', year: 2012, locator: 'Antiquity 86: 674–695' },
      ],
      note: 'Exact species percentages vary between reports.',
    },
    {
      id: 'c-gob-dates',
      text: 'Plaster from the wall of Enclosure D gives a radiocarbon date of about 9700–9300 cal BC (9745–9314 cal BC at 95.4% in the project’s summary; 9675–9314 cal BC in an earlier calibration). Dates from the enclosure fills can run in inverse order and serve at most as a terminus ante quem for the filling; the site was abandoned around 8000 BC.',
      status: 'strong',
      sources: [{ author: 'Göbekli Tepe Research Project (German Archaeological Institute)', work: 'How old is it? Dating Göbekli Tepe', year: 2016, locator: 'The Tepe Telegrams (project blog), 22 June 2016' }],
    },
    {
      id: 'c-gob-grinding',
      text: 'A study of more than 7,000 food-processing tools (grinding slabs, handstones, bowls, pestles, mortars) found standardised, efficient equipment clustered near the rectangular buildings, and no large storage facilities; the authors suggest food was prepared for immediate consumption, with seasonal peaks linked to large work feasts.',
      status: 'strong',
      sources: [{ author: 'L. Dietrich, J. Meister, O. Dietrich, J. Notroff and others', work: 'Cereal processing at Early Neolithic Göbekli Tepe, southeastern Turkey', year: 2019, locator: 'PLoS ONE 14 (5): e0215214' }],
    },
    {
      id: 'c-gob-feast',
      text: 'Dietrich and colleagues (2012) argued that gatherings with feasting, and probably beer made from wild cereals, helped bind the builders; a first set of residue analyses on large limestone vessels (six found in place, holding up to about 160 litres) was partly positive for calcium oxalate, results the team itself called only preliminary.',
      status: 'disputed',
      sources: [
        { author: 'O. Dietrich, M. Heun, J. Notroff, K. Schmidt and M. Zarnkow', work: 'The role of cult and feasting in the emergence of Neolithic communities. New evidence from Göbekli Tepe, south-eastern Turkey', year: 2012, locator: 'Antiquity 86: 674–695' },
        { author: 'Göbekli Tepe Research Project (German Archaeological Institute)', work: 'Out for a beer at the dawn of agriculture', year: 2016, locator: 'The Tepe Telegrams (project blog), 24 April 2016' },
      ],
    },
    {
      id: 'c-gob-troughs',
      text: 'An integrated study of the limestone troughs concluded that all lines of evidence together indicate their use for cooking cereals.',
      status: 'strong',
      sources: [{ author: 'L. Dietrich and colleagues', work: 'Investigating the function of Pre-Pottery Neolithic stone troughs from Göbekli Tepe – An integrated approach', year: 2020, locator: 'Journal of Archaeological Science: Reports 34: 102618' }],
      note: 'Cooking cereals does not rule out brewing; it gives the troughs a better-supported use.',
    },
    {
      id: 'c-gob-banning',
      text: 'E. B. Banning argued that the Göbekli Tepe buildings may have been houses, rich in symbolism, and that there is no reason to presume impressive Neolithic buildings were not also dwellings.',
      status: 'consensus',
      sources: [{ author: 'E. B. Banning', work: 'So Fair a House: Göbekli Tepe and the Identification of Temples in the Pre-Pottery Neolithic of the Near East', year: 2011, locator: 'Current Anthropology 52 (5): 619–660' }],
      note: 'A minority position, answered by the excavators.',
    },
    {
      id: 'c-gob-sanctuary',
      text: 'Dietrich and Notroff defended the interpretation of the enclosures as special-purpose structures related to cult and ritual.',
      status: 'consensus',
      sources: [{ author: 'Oliver Dietrich and Jens Notroff', work: 'A sanctuary, or so fair a house? In defense of an archaeology of cult at Pre-Pottery Neolithic Göbekli Tepe', year: 2015, locator: 'in N. Laneri (ed.), Defining the Sacred, Oxbow, pp. 75–89' }],
    },
    {
      id: 'c-gob-clare',
      text: 'Research from 2015 to 2019 identified domestic buildings and the harvesting and distribution of rainwater at Göbekli Tepe, leading to a revision of the “World’s First Temples” image.',
      status: 'strong',
      sources: [{ author: 'Lee Clare', work: 'Göbekli Tepe, Turkey. A brief summary of research at a new World Heritage Site (2015–2019)', year: 2020, locator: 'e-Forschungsberichte des DAI 2020 (2)' }],
    },
    {
      id: 'c-gob-cisterns',
      text: 'Channels cut into the bedrock fed rock-cut cisterns that collected rainwater on the plateau.',
      status: 'strong',
      sources: [
        { author: 'Lee Clare', work: 'Göbekli Tepe, Turkey. A brief summary of research at a new World Heritage Site (2015–2019)', year: 2020, locator: 'e-Forschungsberichte des DAI 2020 (2)' },
        { author: 'Moritz Kinzel, Lee Clare and Devrim Sönmez', work: 'Built on Rock – Towards a Reconstruction of the ›Neolithic‹ Topography of Göbekli Tepe', year: 2020, locator: 'Istanbuler Mitteilungen 70 (volume dated 2020): 9–45' },
      ],
      note: 'Published capacity estimates vary; none is given here.',
    },
    {
      id: 'c-gob-slopes',
      text: 'Recent stratigraphic work identified periodic damage by slope slides, after which buildings were repaired and remodelled; this tells against a single deliberate “ritual backfilling”, which earlier excavators proposed and some still defend in modified form.',
      status: 'disputed',
      sources: [
        { author: 'Moritz Kinzel, Lee Clare and Devrim Sönmez', work: 'Built on Rock – Towards a Reconstruction of the ›Neolithic‹ Topography of Göbekli Tepe', year: 2020, locator: 'Istanbuler Mitteilungen 70 (volume dated 2020): 9–45' },
        { author: 'Lee Clare', work: 'Göbekli Tepe, Turkey. A brief summary of research at a new World Heritage Site (2015–2019)', year: 2020, locator: 'e-Forschungsberichte des DAI 2020 (2)' },
        { author: 'Moritz Kinzel and Lee Clare', work: 'Monumental – compared to what? A perspective from Göbekli Tepe', year: 2020, locator: 'in Monumentalising Life in the Neolithic, Oxbow, pp. 29–48' },
      ],
    },
    {
      id: 'c-gob-geometry',
      text: 'Haklay and Gopher argued that the centre points of Enclosures B, C and D form a near-equilateral triangle, implying they were planned as a single project. A shared layout could also arise if later enclosures were laid out around an earlier one.',
      status: 'disputed',
      sources: [{ author: 'Gil Haklay and Avi Gopher', work: 'Geometry and Architectural Planning at Göbekli Tepe, Turkey', year: 2020, locator: 'Cambridge Archaeological Journal 30 (2): 343–357' }],
      note: 'The alternative (later enclosures laid out around an earlier one) is offered here as a methodological caution, not as a cited critique.',
    },
    {
      id: 'c-gob-skulls',
      text: 'Fragments of three human skulls bear deep, deliberate grooves cut with stone tools shortly after death, and one a drilled hole; the authors propose a previously unknown form of skull cult, perhaps involving suspension.',
      status: 'strong',
      sources: [{ author: 'Julia Gresky, Juliane Haelm and Lee Clare', work: 'Modified human crania from Göbekli Tepe provide evidence for a new form of Neolithic skull cult', year: 2017, locator: 'Science Advances 3 (6): e1700564' }],
    },
    {
      id: 'c-gob-unesco',
      text: 'Göbekli Tepe was inscribed as a UNESCO World Heritage Site in 2018.',
      status: 'consensus',
      sources: [{ author: 'Lee Clare', work: 'Göbekli Tepe, Turkey. A brief summary of research at a new World Heritage Site (2015–2019)', year: 2020, locator: 'e-Forschungsberichte des DAI 2020 (2)' }],
    },
    {
      id: 'c-gob-catal',
      text: 'At Çatalhöyük, James Mellaart called many decorated rooms “shrines”; later work led by Ian Hodder argued that decorated buildings were houses in which ritual and everyday activity were intertwined.',
      status: 'strong',
      sources: [
        { author: 'James Mellaart', work: 'Çatal Hüyük: A Neolithic Town in Anatolia', year: 1967 },
        { author: 'Ian Hodder', work: 'The Leopard’s Tale: Revealing the Mysteries of Çatalhöyük', year: 2006 },
      ],
    },
    {
      id: 'c-gob-fiction',
      text: 'The site guard, the carver, the grinder, the zooarchaeologist, the veteran excavator and the architect are imagined composites. Vance’s tally sheet and the Çatalhöyük room notes are composite teaching documents.',
      status: 'fiction',
      sources: [],
    },
  ],

  /* ------------------------------- sources ------------------------------ */
  sources: [
    {
      id: 's-gob-survey',
      title: 'Survey note, 1963',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Peter Benedict, for the Istanbul–Chicago joint prehistoric survey',
      date: '1963 survey',
      place: 'Şanlıurfa province',
      audience: 'Fellow prehistorians',
      purpose: 'To list sites seen on a regional survey.',
      provenance: 'Survey report; paraphrased from the excavators’ published history of the site.',
      translation: 'Paraphrase, after the Göbekli Tepe Research Project’s account (2016).',
      text: 'A cluster of several mounds of reddish soil separated by depressions, with flint and broken limestone slabs on the surface. Dated to the Neolithic.',
      probes: [
        { id: 'versions', question: 'Do all later accounts agree on what the surveyors thought?', answer: 'No. The excavators’ history says the surveyor dated the site to the Neolithic but did not see its importance. A popular magazine account says researchers had dismissed the hill as a medieval cemetery. Two retellings, one survey: go back to the report when you can.' },
        { id: 'missed', question: 'Why did nobody dig for thirty years?', answer: 'A surface scatter of broken slabs looked unremarkable without excavation. Surveys record what shows; they cannot see what lies a metre down.' },
      ],
      claims: ['c-gob-survey'],
    },
    {
      id: 's-gob-visit',
      title: 'The 1994 visit',
      kind: 'testimony',
      authenticity: 'authentic-paraphrase',
      creator: 'Klaus Schmidt, as retold in his book and in the project’s history',
      date: '1994; told from 2006 onward',
      place: 'Göbekli Tepe',
      purpose: 'An excavator’s account of discovery.',
      provenance: 'Published retellings, paraphrased.',
      translation: 'Paraphrase of Schmidt (2006) and the project’s history (2016).',
      text: 'Surveying the region for prehistoric sites, Schmidt read the brief note on the stone-littered hill and went to see it. Where others had seen gravestones, he saw the tops of T-shaped pillars, like those he had excavated at Nevalı Çori. Digging began the next year.',
      probes: [
        { id: 'eye', question: 'What did Schmidt bring that the surveyors lacked?', answer: 'Comparison. Having seen T-pillars at Nevalı Çori, he could recognise them here. Discovery is often recognition.' },
        { id: 'teller', question: 'Who tells this story?', answer: 'The discoverer and his team, years later. Discovery stories are polished in the retelling; they are good evidence for how a site was understood, weaker for exact details.' },
      ],
      claims: ['c-gob-1994'],
    },
    {
      id: 's-gob-schmidt',
      title: 'The case for a sanctuary',
      kind: 'scholarship',
      authenticity: 'authentic-paraphrase',
      creator: 'Klaus Schmidt',
      date: '2000–2006, and press interviews',
      place: 'Paléorient (2000); Sie bauten die ersten Tempel (2006)',
      purpose: 'To interpret the enclosures.',
      provenance: 'Published reports and book, paraphrased.',
      translation: 'Paraphrase of Schmidt’s published interpretation.',
      text: 'The great round enclosures, with their carved pillars, were a sanctuary on a hill: built by hunter-gatherers who gathered here, not a place where people lived. No houses had been found, and no reliable water source. When the enclosures went out of use, they were deliberately filled in. In interviews the idea became a slogan: first came the temple, then the city.',
      probes: [
        { id: 'absence', question: 'What does “no houses” rest on?', answer: 'On what the first trenches found. Those trenches were dug where the pillars were. An absence of houses in a trench aimed at monuments is weak evidence of absence on the hill.' },
        { id: 'backfill', question: 'How did Schmidt explain the fill?', answer: 'As deliberate backfilling: the enclosures buried in an act of closure.', gives: ['k-gob-sealed'] },
      ],
      gives: ['k-gob-foragers'],
      claims: ['c-gob-schmidt', 'c-gob-slogan'],
    },
    {
      id: 's-gob-pillar18',
      title: 'Pillar 18, Enclosure D',
      kind: 'object',
      authenticity: 'object',
      creator: 'Builders of Enclosure D',
      date: 'c. tenth millennium BCE',
      place: 'Göbekli Tepe, Enclosure D',
      purpose: 'Unknown; one of two central pillars.',
      provenance: 'Excavated in situ, still standing.',
      text: 'A T-shaped limestone pillar about 5.5 m tall. Carved arms run down its sides, with hands meeting above a belt; from the belt hangs what looks like a fox pelt. The T-shaped top reads as a head seen from the side.',
      probes: [
        { id: 'being', question: 'What does the carving make of the pillar?', answer: 'A stylised human-like being. Schmidt read the central pillars as supernatural figures. That is an interpretation; the carving shows a figure, not a god.' },
      ],
      gives: ['k-gob-pillars', 'k-gob-encl-d'],
      claims: ['c-gob-pillars'],
    },
    {
      id: 's-gob-fauna',
      title: 'What the builders ate',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'Joris Peters, Klaus Schmidt and the project’s specialists',
      date: '2004 onward',
      place: 'Göbekli Tepe, all levels',
      purpose: 'To identify the animals and plants found at the site.',
      provenance: 'Published faunal and botanical analyses, paraphrased.',
      translation: 'Paraphrase of Peters and Schmidt (2004) and Dietrich and colleagues (2012).',
      text: 'Tens of thousands of animal bones, all from wild species: gazelle most of all, with aurochs, wild boar and other wild animals and birds. The plant remains are mostly wild-type cereals and other wild plants. No domestic traits have been shown in the plants or animals.',
      probes: [
        { id: 'where', question: 'Where were most bones found?', answer: 'In the fills of the enclosures. Fill is moved material, so the bones show what was eaten on the hill, not exactly when or where each meal happened.' },
      ],
      gives: ['k-gob-wild', 'k-gob-domestic-traits'],
      claims: ['c-gob-fauna'],
    },
    {
      id: 's-gob-dates',
      title: 'Radiocarbon: plaster and fill',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'Göbekli Tepe Research Project',
      date: '2016 summary of results',
      place: 'Enclosure D and enclosure fills',
      purpose: 'To date construction, use and filling.',
      provenance: 'Project summary of published dates, paraphrased.',
      translation: 'Paraphrase of the project’s published summary (2016).',
      text: 'Plaster on the wall of Enclosure D: about 9745–9314 cal BC. Charcoal and other organic remains from the fills: dates that can come out in inverse order, younger material lying deeper than older, so the fill was moved and redeposited, and its dates give at most a latest possible date for the filling. The site was abandoned around 8000 BC.',
      probes: [
        { id: 'inverse', question: 'Why would fill dates run backwards?', answer: 'If material is dug from older deposits and dumped, or slides downhill, the oldest stuff can end up on top. Normal order (oldest at the bottom) holds only for undisturbed layers.', gives: ['k-gob-normal'] },
        { id: 'plaster', question: 'Why trust the plaster more?', answer: 'Organic material mixed into wall plaster was laid when the wall was finished. It dates the building’s use, not later rubbish.' },
      ],
      gives: ['k-gob-inverse', 'k-gob-redeposited', 'k-gob-plaster', 'k-gob-charcoal'],
      claims: ['c-gob-dates'],
    },
    {
      id: 's-gob-grinding',
      title: 'Seven thousand tools for grinding',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'Laura Dietrich and colleagues',
      date: '2019',
      place: 'PLoS ONE 14 (5)',
      purpose: 'To study food-processing equipment.',
      provenance: 'Published article, paraphrased.',
      translation: 'Paraphrase of the published abstract.',
      text: 'More than 7,000 food-processing tools (grinding slabs, handstones, bowls, pestles and mortars) were analysed. They are standardised and efficient for processing plant food, especially cereals, and cluster near the rectangular buildings. No large storage facilities were found: the authors suggest food was prepared for immediate consumption, with seasonal peaks linked to large work feasts.',
      probes: [
        { id: 'feast', question: 'Does the study say people lived here all year?', answer: 'No. It shows a lot of everyday food preparation. The authors link seasonal peaks to work feasts. Daily cooking on the hill is shown; a year-round population is not.' },
        { id: 'count', question: 'What can a count of tools tell you?', answer: 'How much grinding went on over the site’s whole life, roughly. Not how many people did it at once.' },
      ],
      gives: ['k-gob-grinders', 'k-gob-rect'],
      claims: ['c-gob-grinding'],
    },
    {
      id: 's-gob-feast',
      title: '“The role of cult and feasting”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'O. Dietrich, M. Heun, J. Notroff, K. Schmidt and M. Zarnkow',
      date: '2012',
      place: 'Antiquity 86',
      purpose: 'To explain how foragers organised monumental building.',
      provenance: 'Published article, paraphrased; the beer evidence as later described by the team.',
      text: 'Hunter-gatherers came together to carve and raise pillars, and held feasts, probably with beer brewed from wild cereals, which bound communities and fed the work. Residues from large limestone vessels were tested: a first set of results was partly positive for calcium oxalate, which forms when grain is soaked, mashed and fermented.',
      probes: [
        { id: 'status', question: 'How firm was the beer evidence?', answer: 'The project’s own blog called the vessel results only preliminary, and asked readers for patience while analysis went on. A good hypothesis, carried by a thin residue.' },
      ],
      claims: ['c-gob-feast'],
    },
    {
      id: 's-gob-troughs',
      title: 'What the troughs were for',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'Laura Dietrich and colleagues',
      date: '2020',
      place: 'Journal of Archaeological Science: Reports 34',
      purpose: 'To test the troughs’ function by several methods.',
      provenance: 'Published article, paraphrased.',
      translation: 'Paraphrase of the published abstract.',
      text: 'An integrated study of the limestone troughs, combining residue, use-wear and experimental work, concluded that all lines of evidence together indicate the troughs were used for cooking cereals.',
      probes: [
        { id: 'rule-out', question: 'Does this rule out beer?', answer: 'No. It gives the troughs a well-supported everyday use. Beer remains possible; it is no longer the best explanation of these vessels.' },
      ],
      claims: ['c-gob-troughs'],
    },
    {
      id: 's-gob-banning',
      title: '“So Fair a House”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'E. B. Banning',
      date: '2011',
      place: 'Current Anthropology 52 (5)',
      purpose: 'To question how archaeologists identify temples.',
      provenance: 'Published article with peer commentary, paraphrased.',
      text: 'There is no reason to presume that impressive, symbol-rich Neolithic buildings were not also dwellings. The Göbekli Tepe enclosures may have been houses for large households, sacred and domestic at once, as in societies organised around great houses.',
      probes: [
        { id: 'binary', question: 'What assumption is Banning attacking?', answer: 'That sacred and domestic are separate. Many societies worship at home. The temple-or-house question may itself be badly posed.' },
      ],
      claims: ['c-gob-banning'],
    },
    {
      id: 's-gob-sanctuary',
      title: '“A sanctuary, or so fair a house?”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Oliver Dietrich and Jens Notroff',
      date: '2015',
      place: 'In Defining the Sacred, ed. N. Laneri (Oxbow)',
      purpose: 'To answer Banning.',
      provenance: 'Published chapter, paraphrased.',
      text: 'The excavators argue that the evidence is ample for reading the enclosures as special-purpose structures related to cult and ritual: their size, imagery and furnishings set them apart from any known dwelling.',
      probes: [
        { id: 'interest', question: 'Who wrote this, and does it matter?', answer: 'Members of the excavation team, defending their interpretation. Insiders know the evidence best and have most invested in it. Read them for the evidence; weigh their conclusions.' },
      ],
      claims: ['c-gob-sanctuary'],
    },
    {
      id: 's-gob-clare',
      title: 'Research summary, 2015–2019',
      kind: 'scholarship',
      authenticity: 'authentic-paraphrase',
      creator: 'Lee Clare, coordinator of research at Göbekli Tepe',
      date: '2020',
      place: 'e-Forschungsberichte des DAI 2020 (2)',
      audience: 'Archaeologists and the institute',
      purpose: 'To report recent fieldwork and revise interpretations.',
      provenance: 'Published report, paraphrased.',
      translation: 'Paraphrase of the published summary.',
      text: 'Recent work is leading the team to revise earlier interpretations of the site, which still feed the popular image of Göbekli Tepe as home to the “World’s First Temples”. The latest observations concern domestic buildings, reached in a deep sounding, and the harvesting and distribution of rainwater on the hill.',
      probes: [
        { id: 'continuity', question: 'Is this the same team that proposed the temple?', answer: 'The same institute, a new coordinator after Schmidt’s death in 2014. Revising your own predecessor’s famous idea in print is a good sign of a working discipline.' },
        { id: 'media', question: 'Why mention the media?', answer: 'Because the slogan outlived the evidence. Popular images of a site can lag a decade behind its trenches.' },
      ],
      claims: ['c-gob-clare', 'c-gob-unesco'],
    },
    {
      id: 's-gob-cisterns',
      title: 'Rock-cut cisterns and channels',
      kind: 'object',
      authenticity: 'object',
      creator: 'The hill’s Neolithic inhabitants',
      date: 'Early Neolithic',
      place: 'Göbekli Tepe plateau',
      purpose: 'To catch and store rainwater.',
      provenance: 'Recorded in recent fieldwork (Clare 2020; Kinzel, Clare and Sönmez 2020).',
      text: 'Narrow channels cut into the bedrock lead rainwater into cisterns carved into the rock.',
      probes: [
        { id: 'why', question: 'Why does water matter to the temple question?', answer: 'Part of the sanctuary case was that the hill had no reliable water, so nobody could live there. Engineered water storage removes that objection.' },
      ],
      gives: ['k-gob-cisterns'],
      claims: ['c-gob-cisterns'],
    },
    {
      id: 's-gob-slopes',
      title: '“Built on Rock”: the hill beneath the buildings',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Moritz Kinzel, Lee Clare and Devrim Sönmez',
      date: 'Volume dated 2020',
      place: 'Istanbuler Mitteilungen 70',
      purpose: 'To reconstruct the hill’s Neolithic topography.',
      provenance: 'Published article, paraphrased.',
      text: 'The hill’s relief follows the bedrock beneath it. Parts of the settlement were damaged again and again by slope slides, and the inhabitants repaired and remodelled their buildings afterwards. Material brought down by slides suits the fills better than one uniform ritual burial.',
      probes: [
        { id: 'still', question: 'Has anyone defended deliberate filling since?', answer: 'Some still argue for deliberate acts of filling in at least some buildings. The debate is now about how much was slide and how much was intention.' },
      ],
      claims: ['c-gob-slopes'],
    },
    {
      id: 's-gob-geometry',
      title: 'Three centres, one triangle',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'Gil Haklay and Avi Gopher',
      date: '2020',
      place: 'Cambridge Archaeological Journal 30 (2)',
      purpose: 'To test for architectural planning.',
      provenance: 'Published article, paraphrased.',
      text: 'The centre points of Enclosures B, C and D form a near-equilateral triangle, which the authors judge unlikely to be chance. They argue the three were planned as a single project.',
      probes: [
        { id: 'sequence', question: 'Does a planned pattern prove they were built at once?', answer: 'No. One enclosure could have been built first and the others placed around it later. Geometry shows design, not timing.' },
      ],
      claims: ['c-gob-geometry'],
    },
    {
      id: 's-gob-skulls',
      title: 'Grooved skull fragments',
      kind: 'object',
      authenticity: 'object',
      creator: 'People at Göbekli Tepe; analysed by Julia Gresky, Juliane Haelm and Lee Clare',
      date: 'c. 11,000 years ago; reported 2017',
      place: 'Göbekli Tepe',
      purpose: 'Unknown; perhaps display by suspension.',
      provenance: 'Excavated bone fragments; Science Advances 3 (6).',
      text: 'Fragments of three human skulls bear deep, deliberate grooves cut with stone tools shortly after death; one also has a drilled hole. The authors propose a new form of skull cult, perhaps with skulls hung on cords.',
      probes: [
        { id: 'both', question: 'Do the skulls settle temple or settlement?', answer: 'Neither. Ritual treatment of the dead happens in sanctuaries and in villages alike. They show the place mattered for the dead as well as the living.' },
      ],
      claims: ['c-gob-skulls'],
    },
    {
      id: 's-gob-vance-tally',
      title: 'Vance’s tally sheet',
      kind: 'data',
      authenticity: 'composite',
      creator: 'Teodor Vance (fictional)',
      date: 'This week',
      place: 'The Archive’s plan table',
      purpose: 'To win a bet with Dr Sato.',
      provenance: 'Left on the plan table, weighted with a stone.',
      translation: 'Composite teaching document modelled on quantitative arguments in the published literature (grinding-tool counts; geometric planning).',
      text: '“1. 7,000+ food-processing tools, by the houses. People cooked here, daily. 2. Enclosures B, C, D: one triangle, one plan, one project. 3. So: a planned building campaign, a resident workforce, a kitchen with a cathedral attached. Sato owes me dinner.”',
      probes: [
        { id: 'right', question: 'Which line is strongest?', answer: 'Line 1. The tools exist and cluster by the rectangular buildings: daily food processing is well supported.' },
        { id: 'weak', question: 'Which line assumes the most?', answer: 'Line 2. A shared plan does not show a single building campaign, and the hill’s history of slides and repairs suggests the enclosures we see were built and rebuilt over time.' },
      ],
      claims: ['c-gob-grinding', 'c-gob-geometry', 'c-gob-fiction'],
    },
  ],

  /* -------------------------------- clues ------------------------------- */
  clues: [
    { id: 'k-gob-wild', label: 'wild', category: 'thing' },
    { id: 'k-gob-domestic', label: 'domestic', category: 'thing' },
    { id: 'k-gob-domestic-traits', label: 'domestic traits', category: 'thing' },
    { id: 'k-gob-foragers', label: 'hunter-gatherers', category: 'person' },
    { id: 'k-gob-farmers', label: 'farmers', category: 'person' },
    { id: 'k-gob-pillars', label: 'T-shaped pillars', category: 'thing' },
    { id: 'k-gob-cisterns', label: 'rock-cut cisterns', category: 'thing' },
    { id: 'k-gob-grinders', label: 'grinding tools', category: 'thing' },
    { id: 'k-gob-plaster', label: 'the wall plaster', category: 'thing' },
    { id: 'k-gob-charcoal', label: 'charcoal from the fill', category: 'thing' },
    { id: 'k-gob-rect', label: 'the rectangular buildings', category: 'place' },
    { id: 'k-gob-encl-d', label: 'Enclosure D', category: 'place' },
    { id: 'k-gob-quarry', label: 'the quarry', category: 'place' },
    { id: 'k-gob-inverse', label: 'in inverse order', category: 'time' },
    { id: 'k-gob-normal', label: 'in normal order', category: 'time' },
    { id: 'k-gob-redeposited', label: 'moved and redeposited', category: 'action' },
    { id: 'k-gob-sealed', label: 'buried in one act', category: 'action' },
  ],

  /* ------------------------------ characters ---------------------------- */
  characters: [
    {
      id: 'p-gob-guard',
      name: 'Mehmet Bey',
      role: 'Site guard from a nearby village',
      composite: true,
      look: { skin: '#b88660', robe: '#4a4a3a', trim: '#c8b080', hair: '#9a9a9a', hat: 'cap', prop: 'staff', elder: true },
      anchor: 'guard-hut',
      brief: 'Has guarded the hill for years; makes tea for everyone; has heard every theory, from aliens to Atlantis. Knows the fields below grow domestic wheat and barley, and that the hill was farmland before the archaeologists came. Proud, funny, protective. Withholds his family’s story of stones turned up by the plough until shown the 1963 survey note.',
      greeting: [
        { who: 'p-gob-guard', text: 'Tea first. Then questions. Then, if you insist, theories. Not aliens. I have had enough aliens for one lifetime.' },
      ],
      topics: [
        {
          id: 'fields',
          label: 'What grows on the plain now?',
          lines: [
            { who: 'p-gob-guard', text: 'Wheat, barley, pistachio. Good domestic wheat that waits for the sickle. Farmers, all of us. People see the pillars and think the builders must have been farmers too. Then the bone lady tells them otherwise.' },
          ],
          gives: ['k-gob-farmers', 'k-gob-domestic'],
        },
        {
          id: 'theories',
          label: 'What do visitors ask you?',
          lines: [
            { who: 'p-gob-guard', text: '“Who built it?” Fine question. “Was it giants?” Less fine. “Is it the world’s first temple?” That one the professors themselves used to say. Now the new professors frown when I say it.' },
            { who: 'minerva', text: 'Slogans travel faster than corrections. Note when a claim reaches you, and from whom.' },
          ],
        },
      ],
      present: [
        {
          source: 's-gob-survey',
          lines: [
            { who: 'p-gob-guard', text: 'Nineteen sixty-three. My grandfather’s time. Our family say the hill was ploughed then, and carved stones came up in the furrows and were stacked at the edges. Nobody thought they were important. Stones are stones, until somebody tells you a story about them.' },
          ],
        },
        {
          source: 's-gob-clare',
          lines: [
            { who: 'p-gob-guard', text: 'So people lived up here. With water from the rock. I always said: nobody walks up this hill every day for prayers. My knees are evidence.' },
          ],
        },
      ],
      shrug: 'I guard it. I do not read it. More tea?',
      barks: ['Tea first.', 'Not aliens.'],
    },
    {
      id: 'p-gob-excavator',
      name: 'Dr Henrik Voss',
      role: 'Veteran of the first excavation seasons',
      composite: true,
      look: { skin: '#f0c8a8', robe: '#6a5a3a', trim: '#d8c8a0', hair: '#e0e0e0', hat: 'brimmed', prop: 'book', elder: true },
      anchor: 'excavator-tent',
      brief: 'Dug here in the 1990s; loyal to the sanctuary interpretation, which made his career and the site famous. Knows the early trenches intimately and argues the temple case well. Fears that a lifetime’s work is being dismissed. Withholds, until shown the cisterns, that he always wondered where the builders drank.',
      greeting: [
        { who: 'p-gob-excavator', text: 'Sit, sit. The first season, we had a jeep, three tents and a dream. The dream turned out to be made of limestone.' },
      ],
      topics: [
        {
          id: 'temple',
          label: 'Why did you call it a temple?',
          lines: [
            { who: 'p-gob-excavator', text: 'Look at it! Pillars like beings, animals in procession, no hearths, no houses in our trenches. Hunters built a holy place on a hill and came to it. Klaus put it better than any of us.' },
          ],
          gives: ['s-gob-schmidt'],
        },
        {
          id: 'discovery',
          label: 'How was the site found?',
          lines: [
            { who: 'p-gob-excavator', text: 'A note in an old survey. Everyone saw broken gravestones. Klaus saw T-pillars, because he had dug them at Nevalı Çori. Discovery is mostly recognising what you already half know.' },
          ],
          gives: ['s-gob-visit'],
        },
      ],
      present: [
        {
          source: 's-gob-cisterns',
          lines: [
            { who: 'p-gob-excavator', text: '(quietly) We always wondered where they drank. We said, they carried water up. It seemed enough at the time.' },
            { who: 'p-gob-excavator', text: 'The new coordinator has written it up. Read Clare. Fairly, mind. He is not wrong about the water.' },
          ],
          gives: ['s-gob-clare'],
        },
        {
          source: 's-gob-grinding',
          lines: [
            { who: 'p-gob-excavator', text: 'Feasts! Of course there was grinding. Thousands came for the gatherings. Where people gather, people eat.' },
          ],
        },
        {
          source: 's-gob-slopes',
          lines: [
            { who: 'p-gob-excavator', text: 'Slides. Hm. We thought the fill was too orderly for nature. Perhaps it was orderly in parts. I would not give up intention entirely.' },
          ],
        },
      ],
      shrug: 'That is not from our trenches. I cannot speak to it.',
      barks: ['Three tents and a dream.'],
    },
    {
      id: 'p-gob-zoo',
      name: 'Dr Selin Aksoy',
      role: 'Zooarchaeologist',
      composite: true,
      look: { skin: '#d8a888', robe: '#3a4a5a', trim: '#e8e0d0', hair: '#2a1a14', hat: 'none', prop: 'tablet' },
      anchor: 'bone-store',
      brief: 'Has handled tens of thousands of bones from the fills. Confident that every species is wild; careful about what bones from redeposited fill can show. Enjoys puncturing tidy stories, including feasting. Withholds, until shown the 2012 beer paper, that she found the beer evidence thin.',
      greeting: [
        { who: 'p-gob-zoo', text: 'Mind the gazelle. All of them. There are a great many gazelle.' },
      ],
      topics: [
        {
          id: 'diet',
          label: 'What did the builders eat?',
          lines: [
            { who: 'p-gob-zoo', text: 'Wild animals, every bone of them. Gazelle above all, aurochs, boar, birds. No domestic sheep, no domestic goats, no domestic cattle. The plants are wild-type too.' },
            { who: 'p-gob-zoo', text: 'Here is the report. Read the caveat: most of these came out of the fills, and fill has been moved.' },
          ],
          gives: ['s-gob-fauna'],
        },
        {
          id: 'debate',
          label: 'Temple or house: what do specialists argue?',
          requires: ['s-gob-schmidt'],
          lines: [
            { who: 'p-gob-zoo', text: 'In print? Banning said: maybe they are houses, holy houses. The excavators answered: no, special buildings for cult. Read both. Decide afterwards, not before.' },
          ],
          gives: ['s-gob-banning', 's-gob-sanctuary'],
        },
      ],
      present: [
        {
          source: 's-gob-feast',
          lines: [
            { who: 'p-gob-zoo', text: 'Ah, the beer paper. Lovely idea. The residue tests were partly positive and the team itself called them only preliminary. There is newer work on the troughs. Spoiler: porridge.' },
          ],
          gives: ['s-gob-troughs'],
        },
        {
          source: 's-gob-skulls',
          lines: [
            { who: 'p-gob-zoo', text: 'The grooved skulls. People here handled their dead with care and with knives. It does not tell you whether they slept here afterwards.' },
          ],
        },
      ],
      shrug: 'No bones in that. I am off duty for things without bones.',
      barks: ['Mind the gazelle.'],
    },
    {
      id: 'p-gob-architect',
      name: 'Meryem Kaya',
      role: 'Architect-archaeologist',
      composite: true,
      look: { skin: '#c89878', robe: '#2a4a4a', trim: '#e0c890', hair: '#3a2018', hat: 'scarf', prop: 'quill' },
      anchor: 'architect-station',
      brief: 'Draws walls stone by stone; thinks in slopes, repairs and building sequences. Argues the fills include slide deposits, and that the enclosures were rebuilt over time. Distrusts single-moment stories, including Vance’s single project. Withholds nothing, but needs the player to understand dating first.',
      greeting: [
        { who: 'p-gob-architect', text: 'Walls tell you their biography if you let them. These ones fell down, got propped up, fell down again. Very human.' },
      ],
      topics: [
        {
          id: 'slides',
          label: 'How did the enclosures fill up?',
          requires: ['b-gob-fill'],
          lines: [
            { who: 'p-gob-architect', text: 'Not in one neat ceremony. Slides came down the slope again and again, and people repaired after each. It is all in our paper.' },
          ],
          gives: ['s-gob-slopes'],
        },
        {
          id: 'sequence',
          label: 'Were the enclosures built together?',
          requires: ['s-gob-slopes'],
          lines: [
            { who: 'p-gob-architect', text: 'Some walls are earlier than others; some pillars were reset. What you see is a palimpsest, not a single building day.' },
          ],
        },
      ],
      present: [
        {
          source: 's-gob-geometry',
          lines: [
            { who: 'p-gob-architect', text: 'A triangle! Pretty. A plan, maybe. But a plan can be followed over generations, the way a village keeps a path. Geometry tells you design. It does not tell you the date.' },
          ],
        },
        {
          source: 's-gob-schmidt',
          lines: [
            { who: 'p-gob-architect', text: 'Deliberate burial was a reasonable reading in the 1990s. Then we mapped the slope.' },
          ],
        },
      ],
      shrug: 'No walls in that. I can only read walls.',
      barks: ['Walls have biographies.'],
    },
    {
      id: 'p-gob-carver',
      name: 'Pillar-carver',
      role: 'An imagined echo of the people who shaped the pillars',
      composite: true,
      look: { skin: '#a87a58', robe: '#7a5a3a', trim: '#c8a070', hair: '#2a1a10', hat: 'none', prop: 'pick' },
      anchor: 'carver-yard',
      brief: 'An imagined echo: a woman who shapes limestone with flint. The Archive does not know who carved the pillars, men, women or both; Minerva says so. She knows stone, effort and that pillars are sometimes moved and reset. She has no word for “temple” and no idea of dates. She withholds nothing.',
      greeting: [
        { who: 'p-gob-carver', text: 'Flint bites, stone gives. Slowly. Mind your feet; the fox is not finished.' },
        { who: 'minerva', text: 'An imagined echo. We do not know whether women carved these pillars, or men, or both. We chose her to remind you that we do not know.' },
      ],
      topics: [
        {
          id: 'work',
          label: 'How long does a pillar take?',
          lines: [
            { who: 'p-gob-carver', text: 'Many hands, many days. Then many more hands to move it. Then a feast, or nobody comes back to help.' },
          ],
        },
        {
          id: 'old',
          label: 'Are the old pillars ever moved?',
          requires: ['b-gob-fill'],
          lines: [
            { who: 'p-gob-carver', text: 'When the hill slides, we dig them out. Sometimes we set them up again somewhere new. The old ones are still strong.' },
            { who: 'minerva', text: 'Her words are invention; the resetting of pillars is not. The architects have recorded it.' },
          ],
        },
      ],
      present: [
        {
          source: 's-gob-pillar18',
          lines: [
            { who: 'p-gob-carver', text: '(She runs a thumb along the carved arm.) Arms. A belt. A fox. He stands for someone. I do not know his name.' },
          ],
        },
      ],
      shrug: '(She shrugs and goes back to the fox.)',
    },
    {
      id: 'p-gob-grinder',
      name: 'Grain-grinder',
      role: 'An imagined echo of daily cooking on the hill',
      composite: true,
      look: { skin: '#9a6a48', robe: '#6a5a40', trim: '#b89060', hair: '#d0d0c8', hat: 'none', prop: 'basket', elder: true },
      anchor: 'grinding-floor',
      brief: 'An imagined echo: an old man grinding wild grain on a slab by a rectangular building, a grandchild somewhere nearby. He knows water comes from the rock pits, that grain is ground and cooked the same day, that crowds come for the big works. Nothing he says about meaning is evidence; his actions are modelled on finds.',
      greeting: [
        { who: 'p-gob-grinder', text: 'Push, pull. Push, pull. The grain does not grind itself, whatever the young ones think.' },
      ],
      topics: [
        {
          id: 'daily',
          label: 'Do you cook here every day?',
          lines: [
            { who: 'p-gob-grinder', text: 'Every day we are here. Water from the rock pits. Grind in the morning, cook by noon. No store-houses: grind what you eat.' },
          ],
          gives: ['k-gob-grinders'],
        },
        {
          id: 'crowds',
          label: 'Do crowds come?',
          lines: [
            { who: 'p-gob-grinder', text: 'When the big stones move, yes. Then we grind until our arms fall off, and the gazelle hunters come back heroes.' },
            { who: 'minerva', text: 'Whether he lived here all year, or came each season, the evidence cannot yet say. Notice that the reconstruction leaves the plain below as a sketch.' },
          ],
        },
      ],
      present: [
        {
          source: 's-gob-troughs',
          lines: [
            { who: 'p-gob-grinder', text: 'The big stone basins? Grain and water, heat, stir. Food. You thought what? Beer every day? Ha!' },
          ],
        },
      ],
      shrug: 'Push, pull. Ask the stone-carvers.',
    },
  ],

  /* ------------------------------- hotspots ----------------------------- */
  hotspots: [
    {
      anchor: 'hill-path',
      label: 'The path up the hill',
      lines: [
        { who: 'narrator', text: 'The hill is bigger than it looks from below: a broad mound, much of it never dug. Every claim here rests on a few trenches across it.' },
      ],
    },
    {
      anchor: 'survey-cairn',
      label: 'Broken slabs, as seen in 1963',
      lines: [
        { who: 'narrator', text: 'Flint flakes and limestone fragments, some with a curve of carving. Easy to walk past. People did, for thirty years.' },
      ],
      gives: ['s-gob-survey'],
    },
    {
      anchor: 'enclosure-d',
      label: 'Enclosure D',
      lines: [
        { who: 'narrator', text: 'Two pillars taller than two people stand at the centre, carved arms folded at their bellies. Foxes, boars and birds run along the ring of pillars around them.' },
      ],
      gives: ['s-gob-pillar18'],
    },
    {
      anchor: 'enclosure-fill',
      label: 'Section through the fill',
      requires: ['b-gob-wild'],
      lines: [
        { who: 'narrator', text: 'Rubble, flint, bone and earth in slanting bands. Sample tags flutter at every layer.' },
        { who: 'sato', text: 'Here’s my side of the bet. These layers are upside down: the dates run backwards. That is moved material. Date the walls, not the rubbish heap that fell against them.' },
      ],
      gives: ['s-gob-dates'],
    },
    {
      anchor: 'rectangular-buildings',
      label: 'The rectangular buildings',
      requires: ['b-gob-wild'],
      lines: [
        { who: 'narrator', text: 'Smaller, squarer rooms on the slope. Grinding slabs lie by every doorway, worn smooth in the middle.' },
      ],
      gives: ['s-gob-grinding'],
    },
    {
      anchor: 'cisterns',
      label: 'Cisterns in the bedrock',
      requires: ['b-gob-fill'],
      lines: [
        { who: 'narrator', text: 'Thin channels wander across the rock and drop into deep, smooth-sided pits. After rain they would fill.' },
      ],
      gives: ['s-gob-cisterns'],
    },
    {
      anchor: 'trough-row',
      label: 'The stone troughs',
      requires: ['b-gob-wild'],
      lines: [
        { who: 'narrator', text: 'Basins of limestone big enough to bathe a child, a greyish film on the inside of some.' },
      ],
      gives: ['s-gob-feast'],
    },
    {
      anchor: 'skull-case',
      label: 'Grooved skull fragments',
      requires: ['b-gob-wild'],
      lines: [
        { who: 'narrator', text: 'Pale fragments, each scored with a deep straight groove. Whatever they meant, they were made with care.' },
      ],
      gives: ['s-gob-skulls'],
    },
    {
      anchor: 'quarry',
      label: 'The quarry',
      lines: [
        { who: 'narrator', text: 'An unfinished pillar still lies in the bedrock, half freed. Pick marks everywhere, as if the carvers stepped away for lunch some eleven thousand years ago.' },
      ],
      gives: ['k-gob-quarry'],
    },
    {
      anchor: 'survey-table',
      label: 'The Archive plan table',
      requires: ['b-gob-living'],
      lines: [
        { who: 'vance', text: 'My side of the bet. Seven thousand grinding tools by the houses: they cooked here, daily. And B, C and D sit on a near-perfect triangle: one plan, one project. Count it and weep, Sato.' },
        { who: 'sato', text: '(over the link) Your first number is good. Your triangle is a drawing, Teodor, not a date.' },
      ],
      gives: ['s-gob-geometry', 's-gob-vance-tally'],
    },
    {
      anchor: 'lantern-post',
      label: 'Halvorsen’s Atlas page',
      lines: [
        { who: 'narrator', text: 'Halvorsen drew the hill twice on one page: once as a temple with pilgrims, once as a village with smoke. Between them she wrote one word, underlined three times.' },
        { who: 'halvorsen', text: '(margin) “Both?”' },
      ],
    },
  ],

  /* ------------------------------ hypotheses ---------------------------- */
  hypotheses: [
    { id: 'h-gob-temple', statement: 'The enclosures were a sanctuary where mobile hunter-gatherers gathered; nobody lived on the hill.', heldBy: 'Klaus Schmidt; Dr Voss' },
    { id: 'h-gob-settlement', statement: 'People lived on the hill; the great enclosures were special buildings within a settlement.', heldBy: 'The site’s current research team' },
    { id: 'h-gob-houses', statement: 'The great enclosures were themselves houses, sacred and domestic at once.', heldBy: 'E. B. Banning' },
    { id: 'h-gob-beer', statement: 'The builders brewed beer in the stone troughs for great feasts.' },
    { id: 'h-gob-farmers', statement: 'The builders were farmers growing domestic wheat.' },
  ],

  /* ------------------------------ relations ----------------------------- */
  relations: [
    { a: 's-gob-schmidt', b: 'h-gob-temple', type: 'supports', why: 'The excavator’s own interpretation: a hilltop sanctuary of hunter-gatherers, with no houses found.' },
    { a: 's-gob-pillar18', b: 'h-gob-temple', type: 'supports', why: 'Carved arms and belts make the central pillars stylised beings, which Schmidt read as supernatural. An interpretation, but a serious one.' },
    { a: 's-gob-visit', b: 's-gob-survey', type: 'explains', why: 'Schmidt read the survey note and recognised the “gravestones” as T-pillars like those at Nevalı Çori.' },
    { a: 's-gob-fauna', b: 'h-gob-farmers', type: 'undermines', why: 'Every bone is from a wild animal and the plants are wild-type: no sign of farming among the builders.' },
    { a: 's-gob-fauna', b: 's-gob-schmidt', type: 'explains', why: 'Why Schmidt spoke of hunter-gatherers: the food remains show no domestication.' },
    { a: 's-gob-dates', b: 's-gob-pillar18', type: 'dates', why: 'Plaster on Enclosure D’s wall dates its use to about 9700–9300 cal BC; the fill gives at most a latest date for the filling.' },
    { a: 's-gob-grinding', b: 'h-gob-settlement', type: 'supports', why: 'Thousands of standardised grinding tools by the rectangular buildings show daily food processing on the hill.' },
    { a: 's-gob-grinding', b: 'h-gob-temple', type: 'undermines', why: 'A place nobody lived does not need seven thousand tools for everyday cooking.' },
    { a: 's-gob-clare', b: 'h-gob-settlement', type: 'supports', why: 'The current team reports domestic buildings and engineered rainwater supply.' },
    { a: 's-gob-cisterns', b: 'h-gob-settlement', type: 'supports', why: 'Engineered water storage makes living on a dry ridge possible.' },
    { a: 's-gob-cisterns', b: 's-gob-schmidt', type: 'contradicts', why: 'The sanctuary case leaned on the hill having no reliable water; the cisterns supplied it.' },
    { a: 's-gob-slopes', b: 's-gob-schmidt', type: 'contradicts', why: 'Repeated slides and repairs, not one deliberate burial, explain much of the fill.' },
    { a: 's-gob-banning', b: 'h-gob-houses', type: 'supports', why: 'Banning’s argument: impressive, symbol-rich buildings can also be dwellings.' },
    { a: 's-gob-sanctuary', b: 'h-gob-houses', type: 'undermines', why: 'The excavators argue the enclosures’ scale, imagery and furnishings set them apart from any dwelling.' },
    { a: 's-gob-feast', b: 'h-gob-beer', type: 'supports', why: 'The 2012 paper proposed brewing; a first set of vessel residues was partly positive for calcium oxalate.' },
    { a: 's-gob-troughs', b: 'h-gob-beer', type: 'undermines', why: 'The integrated study finds the troughs were used for cooking cereals, the better-supported explanation.' },
    { a: 's-gob-troughs', b: 's-gob-grinding', type: 'corroborates', why: 'Grinding and cooking equipment point the same way: large-scale, everyday cereal processing.' },
    { a: 's-gob-vance-tally', b: 'h-gob-settlement', type: 'supports', why: 'Vance’s strongest line is right: the tool count means daily cooking on the hill.' },
    { a: 's-gob-geometry', b: 's-gob-vance-tally', type: 'explains', why: 'Vance’s “one project” rests on the triangle of enclosure centres.' },
    { a: 's-gob-slopes', b: 's-gob-vance-tally', type: 'undermines', why: 'Slides, repairs and reset pillars show the enclosures as we see them grew over time, not in one campaign.' },
    { a: 's-gob-skulls', b: 's-gob-sanctuary', type: 'explains', why: 'Part of why the excavators defend a ritual reading: grooved skulls show special treatment of the dead. It fits a settlement just as well.' },
  ],

  /* ---------------------------- breakthroughs --------------------------- */
  breakthroughs: [
    {
      id: 'b-gob-wild',
      title: 'Monuments before farming',
      text: 'The builders ate wild animals and wild-type plants. Here, monumental building came before domestic crops and herds. That is a sequence, not yet a cause.',
      when: ['d-gob-food', 's-gob-fauna|h-gob-farmers|undermines'],
      resolves: ['region-enclosure-d'],
    },
    {
      id: 'b-gob-fill',
      title: 'Date the wall, not the rubble',
      text: 'The fill’s dates run backwards because it was moved. The wall plaster dates the enclosure in use. Sound dating starts by asking how the dated material got where it lies.',
      when: ['d-gob-fill', 's-gob-dates|s-gob-pillar18|dates'],
      resolves: ['region-enclosures'],
    },
    {
      id: 'b-gob-living',
      title: 'Somebody lived here',
      text: 'Water caught in rock-cut cisterns, thousands of grinding tools by the rectangular buildings, domestic structures in a deep sounding: people lived on the hill, at least for part of the year. The early “no houses” came from where the first trenches were dug.',
      when: ['d-gob-living', 's-gob-clare|h-gob-settlement|supports', 's-gob-cisterns|s-gob-schmidt|contradicts'],
      resolves: ['region-rect-buildings', 'region-cisterns'],
    },
    {
      id: 'b-gob-troughs',
      title: 'Porridge before beer',
      text: 'The troughs were used for cooking cereals. Beer is possible, but the best-supported use of these vessels is everyday food. A thin residue carried a famous idea further than it could bear.',
      when: ['s-gob-troughs|h-gob-beer|undermines', 's-gob-troughs|s-gob-grinding|corroborates'],
      resolves: ['region-trough-yard'],
    },
    {
      id: 'b-gob-plan',
      title: 'One plan, many builds',
      text: 'Vance is right that the tool count proves daily cooking. Sato is right that the enclosures were built, damaged and rebuilt over time, so a triangle on a plan is not a single campaign. Numbers and trenches each answered the question they were fit for.',
      when: ['s-gob-vance-tally|h-gob-settlement|supports', 's-gob-slopes|s-gob-vance-tally|undermines'],
      resolves: ['region-quarry'],
    },
  ],

  /* ----------------------------- deductions ----------------------------- */
  deductions: [
    {
      id: 'd-gob-food',
      title: 'Who built Enclosure D?',
      template: 'The bones are of {0} animals and the plants show no {1}: Enclosure D was built by {2}.',
      blanks: [
        { accept: ['k-gob-wild'], category: 'thing' },
        { accept: ['k-gob-domestic-traits'], category: 'thing' },
        { accept: ['k-gob-foragers'], category: 'person' },
      ],
      requires: ['s-gob-fauna'],
      solved: 'Food remains are the most direct evidence of how people made a living. Here they say hunting and gathering, and that is what makes the pillars astonishing.',
    },
    {
      id: 'd-gob-fill',
      title: 'Reading the fill',
      template: 'Radiocarbon dates from the fill come out {0}, so the fill was {1}; the best date for the enclosure in use comes from {2}.',
      blanks: [
        { accept: ['k-gob-inverse'], category: 'time' },
        { accept: ['k-gob-redeposited'], category: 'action' },
        { accept: ['k-gob-plaster'], category: 'thing' },
      ],
      requires: ['s-gob-dates'],
      solved: 'Stratigraphy works only for undisturbed layers. When dates run backwards, the layers have been moved, and you must find material that was fixed in place when the building was in use.',
    },
    {
      id: 'd-gob-living',
      title: 'Signs of daily life',
      template: 'Channels feeding {0}, and thousands of {1} clustered by {2}, show daily life on the hill.',
      blanks: [
        { accept: ['k-gob-cisterns'], category: 'thing' },
        { accept: ['k-gob-grinders'], category: 'thing' },
        { accept: ['k-gob-rect'], category: 'place' },
      ],
      requires: ['s-gob-cisterns', 's-gob-grinding'],
      solved: 'Water, food preparation and modest buildings together make a stronger case than any one alone. Each was missing from the first trenches because of where they were dug.',
    },
  ],

  /* ----------------------------- judgements ----------------------------- */
  judgements: [
    { id: 'j-gob-wild', statement: 'The builders of Enclosure D ate wild, not domestic, animals.', accept: ['established', 'strong'], why: 'Tens of thousands of bones from all levels are of wild species.' },
    { id: 'j-gob-lived', statement: 'People lived on the hill for at least part of each year.', accept: ['strong'], why: 'Domestic buildings, rainwater cisterns and thousands of grinding tools by the rectangular buildings.' },
    { id: 'j-gob-ritual', statement: 'The great enclosures were special buildings for communal ritual, not ordinary houses.', accept: ['plausible'], why: 'Their scale and imagery support it and the excavators defend it, but Banning’s alternative has not been ruled out.' },
    { id: 'j-gob-beer', statement: 'The builders brewed beer in the stone troughs.', accept: ['uncertain'], why: 'Residue tests were partly positive and called only preliminary; the troughs’ best-supported use is cooking cereals.' },
    { id: 'j-gob-buried', statement: 'The enclosures were buried in a single deliberate act.', accept: ['unsupported', 'uncertain'], why: 'Inverse dates, uneven fill and repairs after slope slides tell against a single act; some deliberate filling is still argued.' },
    { id: 'j-gob-yearround', statement: 'A permanent population lived on the hill all year round.', accept: ['uncertain'], why: 'Daily cooking is shown, but no large storage was found and seasonal work feasts are proposed. The evidence cannot yet separate year-round from seasonal living.' },
    { id: 'j-gob-plan', statement: 'Enclosures B, C and D were laid out to one plan.', accept: ['plausible'], why: 'The geometry is striking, but a plan can be followed over time, and the enclosures were rebuilt.' },
  ],

  /* ------------------------------- seminar ------------------------------ */
  seminar: {
    id: 'sem-gob',
    title: 'Temple or town?',
    question: 'Was Göbekli Tepe a sanctuary visited by mobile foragers, or part of a settlement?',
    briefing: [
      'The first excavators found carved pillars, wild food and, in their trenches, no houses: a sanctuary of hunter-gatherers.',
      'Later work found rectangular buildings, rainwater cisterns, thousands of grinding tools, and fills reshaped by slides. The site’s own team now speaks of a settlement.',
      'Choose a position. Dr Sato and Mr Vance will both try to win you over; so will the rest of the Archive.',
    ],
    positions: [
      { id: 'pos-gob-temple', text: 'A sanctuary for mobile foragers; nobody lived on the hill.', defensible: false, note: 'Domestic buildings, cisterns and grinding equipment now tell against it.' },
      { id: 'pos-gob-settlement', text: 'A settlement whose great enclosures were special communal buildings.', defensible: true, note: 'The current team’s reading, well supported.' },
      { id: 'pos-gob-houses', text: 'The great enclosures were themselves houses, sacred and domestic at once.', defensible: true, note: 'A real minority position (Banning); the excavators argue the enclosures are unlike any dwelling.' },
      { id: 'pos-gob-revised', text: 'A lived-in hilltop whose largest buildings served communal gatherings and ritual; how many lived there, and for how much of the year, is still open.', defensible: true, note: 'Firm on daily life, careful about population and seasons.' },
    ],
    rounds: [
      {
        by: 'sato',
        objection: 'The first team dug here for years and found no houses. Why should new trenches overrule old ones?',
        responses: [
          { move: 'evidence', text: 'The old trenches targeted the enclosures. The deep sounding, houses and cisterns lie elsewhere: the absence came from where they dug.', quality: 2, reply: 'Right. Absence in a trench is a fact about the trench. Remember that the next time someone says “nothing was found”.' },
          { move: 'dismiss', text: 'Methods have improved since the 1990s: modern recording finds traces of houses that the first team simply could not have seen.', quality: 0, reply: 'Better methods help, but the houses were not invisible; they were elsewhere. The question is which trench could see what.' },
          { move: 'restate', text: 'The current excavators, who know the site better than anyone, now call it a settlement, and their judgement should outweigh their predecessor’s.', quality: 0, reply: 'You have swapped one authority for another. A judgement is not evidence; give me theirs.' },
        ],
      },
      {
        by: 'vance',
        evidence: 's-gob-grinding',
        objection: 'More than seven thousand food-processing tools, standardised, clustered by the houses. That’s a kitchen, not a cathedral. Admit it’s a village.',
        responses: [
          { move: 'qualify', text: 'Daily cooking, yes. But with no large storage and seasonal work feasts, the count shows centuries of grinding, not a year-round population.', quality: 2, reply: 'Hm. Fine. I was counting tools and calling it people. I’ll take “lived-in” and leave “village” on the table.', revise: 'pos-gob-revised' },
          { move: 'concede', text: 'Agreed: seven thousand tools by the houses mean a permanent village, occupied year-round, with the great enclosures serving as its temples.', quality: 1, reply: 'Flattering, but you’ve claimed more than my own number shows.' },
          { move: 'dismiss', text: 'Tools can be carried in for feasts and dumped in fills, so counting them probably tells us nothing about who lived on the hill.', quality: 0, reply: 'These were found by the buildings, not only in fills. Counting stones is archaeology; ask Sato, she counts everything.' },
        ],
      },
      {
        by: 'tavernier',
        objection: '“Temple” assumes priests, gods and a line between sacred and everyday. Whose institution are you describing: theirs or ours?',
        responses: [
          { move: 'clarify', text: 'Ours. I would say “special communal buildings with ritual use”. Whether there were priests or gods, the stones do not say.', quality: 2, reply: 'Admirably exact. Institutions must be shown, not named into existence.' },
          { move: 'counterexample', text: 'Nevalı Çori had a cult building inside a village, so temples and villages went together here as well, probably with priests.', quality: 1, reply: 'A useful comparison, but you have kept the word “cult” without examining it.' },
          { move: 'restate', text: 'Everyone from the excavators to the guidebooks calls it the world’s first temple; the name is established and useful.', quality: 0, reply: 'Everyone once called the Earth the centre of the heavens.' },
        ],
      },
      {
        by: 'okafor',
        objection: 'Follow the grain. Wild cereals, ground in bulk, eaten at once, with nothing stored. Who fed the builders, and how often?',
        responses: [
          { move: 'evidence', text: 'Grinding tools and cooking troughs show cereal processing on a large scale; with nothing stored, food was eaten at once, perhaps at work feasts.', quality: 2, reply: 'Good. You let the grain tell you about labour and seasons. That is economic history in a Stone Age kitchen.' },
          { move: 'concede', text: 'Foragers had no economy in your sense: no markets, no wages, no surplus, so asking who fed the builders imports our categories.', quality: 1, reply: 'Exchange without markets is still an economy. Tools and troughs are economic evidence; use them.' },
          { move: 'dismiss', text: 'Pilgrims would have brought and ground their own grain at the gatherings, so the tools tell us about visiting crowds, not about anyone living there.', quality: 0, reply: 'Then the pilgrims needed thousands of standardised tools left by the houses. Ritual has a supply chain too.' },
        ],
      },
      {
        by: 'wren',
        objection: 'Your settlement rests on a few trenches across a very large mound. What evidence would change your mind?',
        responses: [
          { move: 'clarify', text: 'If the houses proved later than the enclosures, or the grinding tools came only from feast deposits, I would move back towards a gathering place.', quality: 2, reply: 'A position that names its own refutation. That is the best kind.' },
          { move: 'restate', text: 'Nothing reasonable would change my mind now: cisterns, houses and tools all agree, and the case no longer rests on any one trench.', quality: 0, reply: 'Then it is a creed, not a conclusion.' },
          { move: 'qualify', text: 'More digging might change the details, such as dates and numbers, but it could never overturn a picture built on so many independent kinds of evidence.', quality: 1, reply: 'Possibly. But say which details would matter.' },
        ],
      },
    ],
    synthesis: [
      'Sampling: you treated “nothing found” as a fact about trenches, not about the past.',
      'Dating: you asked how dated material came to lie where it was found.',
      'Calibration: daily life was strong, ritual function plausible, year-round living uncertain.',
    ],
    scholars: [
      { name: 'Klaus Schmidt', work: 'Sie bauten die ersten Tempel. Das rätselhafte Heiligtum der Steinzeitjäger', year: 2006, position: 'A hilltop sanctuary of hunter-gatherers, with no houses, deliberately backfilled.' },
      { name: 'E. B. Banning', work: 'So Fair a House: Göbekli Tepe and the Identification of Temples in the Pre-Pottery Neolithic of the Near East', year: 2011, position: 'The buildings may have been houses, sacred and domestic at once.' },
      { name: 'O. Dietrich, M. Heun, J. Notroff, K. Schmidt and M. Zarnkow', work: 'The role of cult and feasting in the emergence of Neolithic communities. New evidence from Göbekli Tepe, south-eastern Turkey', year: 2012, position: 'Feasting, probably with beer, helped foragers organise monumental work.' },
      { name: 'Oliver Dietrich and Jens Notroff', work: 'A sanctuary, or so fair a house? In defense of an archaeology of cult at Pre-Pottery Neolithic Göbekli Tepe', year: 2015, position: 'The enclosures are special-purpose structures of cult and ritual.' },
      { name: 'Lee Clare', work: 'Göbekli Tepe, Turkey. A brief summary of research at a new World Heritage Site (2015–2019)', year: 2020, position: 'Domestic buildings and rainwater harvesting require revising the “World’s First Temples” image.' },
      { name: 'Moritz Kinzel, Lee Clare and Devrim Sönmez', work: 'Built on Rock – Towards a Reconstruction of the ›Neolithic‹ Topography of Göbekli Tepe', year: 2020, position: 'Slope slides repeatedly damaged the settlement, which was repaired and remodelled.' },
      { name: 'Gil Haklay and Avi Gopher', work: 'Geometry and Architectural Planning at Göbekli Tepe, Turkey', year: 2020, position: 'The centres of Enclosures B, C and D form a near-equilateral triangle: a single planned project.' },
    ],
  },

  /* ------------------------------- transfer ----------------------------- */
  transfer: {
    id: 't-gob',
    title: 'A room at Çatalhöyük',
    source: {
      id: 's-gob-x-catal',
      title: 'Excavation notes on a decorated room',
      kind: 'record',
      authenticity: 'composite',
      creator: 'An excavator (imagined)',
      date: 'Notes in the style of the 1960s; site c. 7100–6000 BCE',
      place: 'Çatalhöyük, Konya plain, central Anatolia',
      audience: 'The excavation archive',
      purpose: 'To record one room.',
      provenance: 'Composite notes for this exercise.',
      translation: 'Composite teaching document modelled on published descriptions of decorated buildings at Çatalhöyük (Mellaart 1967; Hodder 2006).',
      text: 'Room entered by ladder through the roof. Plastered walls with painted panels; cattle horns set into a bench; several burials beneath a raised platform. Against the south wall, an oven and a hearth; storage bins in a side room. Excavator’s label: “Shrine”.',
      probes: [
        { id: 'label', question: 'Where does the word “Shrine” come from?', answer: 'From the excavator, not the room. James Mellaart called many decorated rooms shrines; later work led by Ian Hodder argued they were houses where ritual and daily life were intertwined.' },
        { id: 'phase', question: 'Were the oven, bins and burials in use at the same time?', answer: 'The note does not say. Buildings were rebuilt in phases; a room can be a kitchen in one phase and something else in the next.' },
      ],
      claims: ['c-gob-catal', 'c-gob-fiction'],
    },
    judgements: [
      { id: 'tj-gob-mixed', statement: 'Ritual and daily life went on in the same building.', accept: ['strong', 'plausible'], why: 'Paintings, horns and burials share the room with an oven and storage, as long as they belong to the same phase.' },
      { id: 'tj-gob-priests', statement: 'This room was a temple served by priests.', accept: ['unsupported'], why: 'Nothing in the notes shows priests. “Shrine” is the excavator’s label.' },
      { id: 'tj-gob-family', statement: 'The people buried under the platform lived in this house.', accept: ['plausible', 'uncertain'], why: 'Burial beneath house floors suggests a link to the household, but who exactly the dead were is not recorded here.' },
    ],
    nextStep: [
      { text: 'Check whether the oven, bins and burials belong to the same phase of the building before naming the room.', best: true, feedback: 'Yes. Like the Göbekli fill, a room is a sequence; decide what was contemporary before deciding what it was.' },
      { text: 'Accept the excavator’s label, since the excavator saw the whole room in the ground and you have only the notes.', best: false, feedback: 'Excavators’ observations are precious; their labels are interpretations to be tested.' },
      { text: 'Count the paintings, horns and burials, and call the room a shrine if together they outnumber the ovens and bins.', best: false, feedback: 'Counting categories you have not defined only repeats the label in numbers.' },
      { text: 'Compare it with Göbekli Tepe, and give it whatever function the enclosures probably had, since both are Anatolian.', best: false, feedback: 'Analogy suggests questions. It cannot transfer an answer between sites a thousand years and hundreds of kilometres apart.' },
    ],
  },

  /* ------------------------------- epilogue ----------------------------- */
  epilogue: [
    { who: 'narrator', text: 'The hill fills with colour: smoke by the rectangular buildings, water glinting in the rock pits, pillars standing in their rings. The plain below stays a sketch.' },
    { who: 'sato', text: 'Fine. His grinding stones are real. People cooked up here every day. I owe him half a dinner.' },
    { who: 'vance', text: 'And her slopes are real. No single campaign; the hill kept falling on them and they kept rebuilding. I owe her the other half. We’re splitting a very small meal.' },
    { who: 'tavernier', text: 'A word, reader, when you are back. The Council asks you to check a Canon chapter before it goes to press. It concerns hungry workmen in Egypt. The author is Mr Vance.' },
    { who: 'vance', text: 'Be brutal. Actually, be fair. Brutal I can do myself.' },
  ],

  apparatus: {
    established: [
      'Monumental round enclosures with carved T-shaped pillars were built at Göbekli Tepe in the tenth millennium BCE.',
      'The builders’ food remains are of wild animals and wild-type plants.',
      'Thousands of grinding tools, rectangular buildings and rock-cut cisterns show everyday activity on the hill.',
      'Enclosure fill dates run in inverse order and date the filling, not the building.',
    ],
    inferred: [
      'People lived on the hill at least part of each year.',
      'Gatherings and feasts drew extra labour for large building projects.',
    ],
    disputed: [
      'Whether the enclosures were sanctuaries, houses, or special buildings within a settlement (Schmidt; Banning; Dietrich and Notroff; Clare).',
      'Whether the enclosures were deliberately backfilled or filled largely by slope slides.',
      'Whether Enclosures B, C and D were built as one planned project (Haklay and Gopher).',
      'Whether beer was brewed at the site.',
    ],
    fictional: [
      'All six characters are imagined composites; the carver and the grinder are echoes whose words are invention.',
      'Vance’s tally sheet and the Çatalhöyük room notes are composite teaching documents.',
      'The guard’s family story about ploughed-up stones is invented.',
    ],
  },
};

export default q;
