/**
 * CHRONICLE v4 · Age I · "The Red Curtain"
 * Cueva de Ardales (Málaga) and the dating of Iberian cave marks attributed
 * to Neanderthals. Characters are imagined composites; sources are real
 * publications unless marked as composite teaching documents.
 */
import type { Investigation } from '../types';

const q: Investigation = {
  id: 'ardales',
  title: 'The Red Curtain',
  age: 1,
  map: 'age01-ardales',
  setting: 'Cueva de Ardales, Málaga · marks made more than 45,000 years ago, dated since 2018',

  anchors: [
    { id: 'cave-mouth', describe: 'A narrow cave mouth in a scrubby limestone hillside near the town of Ardales, Málaga: fallen blocks, a steel gate left open, olive terraces below, Archive field crates stacked against the rock.' },
    { id: 'canon-desk', describe: 'A folding Archive field desk just inside the mouth, lit by a brass lamp, with Teodor Vance’s bound Canon draft left open on it and a coffee cup weighing down the page.' },
    { id: 'guide-post', describe: 'A railed walkway landing in the entrance chamber where the cave guide stands with a lantern, a clipboard and a ring of keys.' },
    { id: 'comparison-alcove', describe: 'A side niche the Archive has fitted as a comparison wall: life-size casts of a red ladder-like sign (La Pasiega, Cantabria) and a red hand stencil half-hidden under white crust (Maltravieso, Cáceres), each with a small sample label.' },
    { id: 'sample-scar', describe: 'A pale patch on a flowstone curtain where thin layers of crust have been scraped away in neat, stepped squares the size of a thumbnail, a sampler’s notebook clipped to a peg beside it.' },
    { id: 'geochem-bench', describe: 'A low work bench on the gallery floor: a head-torch, scalpels, numbered sample vials, a battered laptop and a flask of tea. The geochemist’s station.' },
    { id: 'sceptic-perch', describe: 'A flat boulder near the gallery edge where a visiting professor in a waxed jacket sits with a sketchbook on his knee and a thermos at his feet.' },
    { id: 'curtain-dome', describe: 'The great stalagmitic dome: folds of cream and amber flowstone hanging like cloth, streaked and dotted with dull red. The oldest dated marks lie on these curtains (panel II.A.3).' },
    { id: 'pigment-station', describe: 'A tripod microscope, a ring light and a tray of tiny labelled pigment flakes on a cloth beside the dome.' },
    { id: 'ochre-vein', describe: 'A natural seam of rusty-red iron staining running through the bare limestone of a side wall: the cave’s own colourant.' },
    { id: 'excavation-trench', describe: 'A stepped excavation trench in the cave floor with a string grid, labelled layers and a white flowstone crust capping one band of earth.' },
    { id: 'digger-sieve', describe: 'A wooden sieve on trestles at the trench edge, buckets of earth, a radio playing quietly: the excavation hand’s corner.' },
    { id: 'arrival-map', describe: 'An Archive wall-map of Europe pinned with dated markers for early modern human sites, including Bajondillo near Málaga and Grotte Mandrin in the Rhône valley.' },
    { id: 'shell-case', describe: 'A glass case holding casts of perforated, red-stained marine shells from Cueva de los Aviones, near Cartagena.' },
    { id: 'gorham-rubbing', describe: 'A paper rubbing of a deep cross-hatched engraving from Gorham’s Cave, Gibraltar, tacked to a board by a lamp.' },
    { id: 'painters-alcove', describe: 'A low recess behind the dome where an imagined ochre-carrier sits with a hide bag of red earth. Her face and this alcove remain a sepia sketch: the reconstruction cannot say who she was.' },
    { id: 'lantern-bench', describe: 'A stone ledge where the Archive has left a reading lantern and the page of Halvorsen’s Unfinished Atlas for this cave, its margins crowded with handwriting.' },
  ],

  sketchRegions: ['region-gallery', 'region-side-chamber', 'region-dome', 'region-deep-galleries', 'region-floor', 'region-painters-alcove'],

  artDirection:
    'Inside a Mediterranean limestone cave, lit only by head-torches, lanterns and the Archive’s warm work lamps. Cream, honey and amber flowstone; wet grey limestone; dull brick-red marks dotted and streaked on the stalagmite curtains. Modern research kit (string grids, sieves, vials, a microscope) sits respectfully on mats. Breath-mist and drips; occasional bats near the mouth. The painters’ alcove behind the dome never resolves: its figure stays a soft sepia sketch with no face, because no skeleton or tool ties the marks to a particular kind of human. Outside the mouth: dry scrub, olives, a hard blue afternoon sky.',

  premise: [
    { who: 'narrator', text: 'A cave in southern Spain. Red marks on folds of stone that look like curtains. In 2018 a team of geochemists said some were made more than 64,800 years ago.' },
    { who: 'minerva', text: 'Your first reconstruction, reader. The Council wants a one-line answer for the Canon: who made Europe’s first cave art? The cave would like a longer conversation.' },
    { who: 'vance', text: 'Teodor Vance. We met at the Atlas launch; I talked too much. I’ve drafted the chapter already, it’s on the desk. Race you to the dome?' },
    { who: 'minerva', text: 'Read his draft, then ask what every date in it actually measures. Here the stone itself is the archive, and it keeps its own odd records.' },
    { who: 'narrator', text: 'In the margin of Halvorsen’s Atlas page, in a hurried hand: “Deep time resists a single story.”' },
  ],

  goals: [
    { text: 'Read the Canon draft Vance left at the cave mouth', done: 's-ard-canon-draft' },
    { text: 'Find out what a uranium–thorium date actually dates', done: 'b-ard-crust' },
    { text: 'Test whether a crust can lie about its age', done: 'b-ard-open' },
    { text: 'Decide whether people made the red marks', done: 'b-ard-human' },
    { text: 'Work out who could have been in the cave to make them', done: 'b-ard-who' },
    { text: 'Trace the marks in the other painted caves', done: 'b-ard-many' },
    { text: 'Defend your reading before the Archive’s scholars', done: 'seminar' },
    { text: 'Judge a painting you have never seen', done: 'transfer' },
  ],

  skills: ['chronology', 'evidence', 'sourcing', 'corroboration', 'argument'],

  /* ------------------------------- claims ------------------------------- */
  claims: [
    {
      id: 'c-ard-hoffmann',
      text: 'Hoffmann and colleagues (2018) reported uranium–thorium minimum ages from carbonate crusts over paint of more than 64.8 ka (a red scalariform sign, La Pasiega), 66.7 ka (a red hand stencil, Maltravieso) and 65.5 ka (red-painted speleothems, Ardales), and argued for Neanderthal authorship.',
      status: 'consensus',
      sources: [{ author: 'D. L. Hoffmann, C. D. Standish, M. García-Diez, P. B. Pettitt, J. A. Milton, J. Zilhão and others', work: 'U-Th dating of carbonate crusts reveals Neandertal origin of Iberian cave art', year: 2018, locator: 'Science 359: 912–915' }],
      note: 'That the ages were reported is not in doubt; whether they are accurate is disputed (see c-ard-open-system).',
    },
    {
      id: 'c-ard-curtains',
      text: 'At Ardales, crusts associated with red marks in panel II.A.3 gave minimum ages of more than 45.9 ka (Curtain 5) and more than 65.5 ka (Curtain 8); at Curtain 6 the paint lies between crusts dated more than 45.3 ka and less than 48.7 ka.',
      status: 'strong',
      sources: [
        { author: 'D. L. Hoffmann and others', work: 'U-Th dating of carbonate crusts reveals Neandertal origin of Iberian cave art', year: 2018, locator: 'Science 359: 912–915' },
        { author: 'A. Pitarch Martí, J. Zilhão, F. d’Errico and others', work: 'The symbolic role of the underground world among Middle Paleolithic Neanderthals', year: 2021, locator: 'PNAS 118 (33): e2021495118' },
      ],
      note: 'Reported values; the open-system critique applies to them too.',
    },
    {
      id: 'c-ard-method',
      text: 'Uranium–series dating measures when calcite formed. A crust that grew over paint gives a minimum age for the paint; calcite beneath paint gives a maximum age. The pigment itself is not dated.',
      status: 'consensus',
      sources: [
        { author: 'A. W. G. Pike, D. L. Hoffmann, M. García-Diez and others', work: 'U-series dating of Paleolithic art in 11 caves in Spain', year: 2012, locator: 'Science 336: 1409–1413' },
        { author: 'D. L. Hoffmann and others', work: 'U-Th dating of carbonate crusts reveals Neandertal origin of Iberian cave art', year: 2018 },
      ],
    },
    {
      id: 'c-ard-castillo',
      text: 'Earlier U-series work in Spanish caves gave a minimum age of 40.8 ka for a red disk at El Castillo, leaving authorship open between the earliest modern humans and Neanderthals.',
      status: 'strong',
      sources: [{ author: 'A. W. G. Pike and others', work: 'U-series dating of Paleolithic art in 11 caves in Spain', year: 2012, locator: 'Science 336: 1409–1413' }],
    },
    {
      id: 'c-ard-open-system',
      text: 'Uranium–series ages assume a closed system. If uranium is leached from the calcite after it forms, apparent ages come out too old. Whether this affected the Iberian samples is disputed.',
      status: 'disputed',
      sources: [
        { author: 'M. Aubert, A. Brumm and J. Huntley', work: 'Early dates for “Neanderthal cave art” may be wrong', year: 2018, locator: 'Journal of Human Evolution 125: 215–217' },
        { author: 'E. Pons-Branchu, J. L. Sanchidrián, M. Fontugne, M. A. Medina-Alcaide and others', work: 'U-series dating at Nerja cave reveal open system. Questioning the Neanderthal origin of Spanish rock art', year: 2020, locator: 'Journal of Archaeological Science 117: 105120' },
        { author: 'D. L. Hoffmann, C. D. Standish, M. García-Diez, P. B. Pettitt, J. A. Milton, J. Zilhão, A. W. G. Pike and others', work: 'Response to Aubert et al.’s reply “Early dates for ‘Neanderthal cave art’ may be wrong”', year: 2019, locator: 'Journal of Human Evolution 135: 102644' },
      ],
    },
    {
      id: 'c-ard-aubert',
      text: 'Aubert, Brumm and Huntley stressed that dating studies must show the human origin of the marks and the stratigraphic relationship between the dated calcite and the pigment.',
      status: 'consensus',
      sources: [{ author: 'M. Aubert, A. Brumm and J. Huntley', work: 'Early dates for “Neanderthal cave art” may be wrong', year: 2018, locator: 'Journal of Human Evolution 125: 215–217' }],
    },
    {
      id: 'c-ard-response',
      text: 'Hoffmann’s team replied that their sampling stops once pigment is visible and that ages increasing in stratigraphic order towards the paint support closed-system behaviour; critics answered that correct order alone does not prove a closed system.',
      status: 'disputed',
      sources: [
        { author: 'D. L. Hoffmann and others', work: 'Response to Aubert et al.’s reply “Early dates for ‘Neanderthal cave art’ may be wrong”', year: 2019, locator: 'Journal of Human Evolution 135: 102644' },
        { author: 'R. White and colleagues', work: 'Still no archaeological evidence that Neanderthals created Iberian cave art', year: 2020, locator: 'Journal of Human Evolution 144: 102640' },
      ],
    },
    {
      id: 'c-ard-slimak',
      text: 'Slimak, Fietzke, Geneste and Ontañón argued that a critical evaluation of the published geochronological data better supports an age of about 47,000 years than more than 64,800.',
      status: 'disputed',
      sources: [
        { author: 'L. Slimak, J. Fietzke, J.-M. Geneste and R. Ontañón', work: 'Comment on “U-Th dating of carbonate crusts reveals Neandertal origin of Iberian cave art”', year: 2018, locator: 'Science 361: eaau1371' },
        { author: 'D. L. Hoffmann, C. D. Standish, M. García-Diez and others', work: 'Response to Comment on “U-Th dating of carbonate crusts reveals Neandertal origin of Iberian cave art”', year: 2018, locator: 'Science 362: eaau1736' },
      ],
      note: 'Hoffmann and colleagues replied (Science 362, 2018) that the comment’s pseudo-isochron approach assumes the sub-samples are contemporary, which had not been shown.',
    },
    {
      id: 'c-ard-white',
      text: 'White and colleagues argued that possible overestimation of the U/Th dates was not discussed and that the results contradict more than a century of observations of the Neanderthal and modern human archaeological record.',
      status: 'disputed',
      sources: [{ author: 'R. White and others', work: 'Still no archaeological evidence that Neanderthals created Iberian cave art', year: 2020, locator: 'Journal of Human Evolution 144: 102640' }],
    },
    {
      id: 'c-ard-pons',
      text: 'At Nerja, U/Th results from calcite over rock art showed an inverse relation between uranium content and apparent age, suggesting uranium mobility; the authors reported the same pattern in the published Ardales, Maltravieso and La Pasiega data and proposed cross-checking with radiocarbon and mineralogy.',
      status: 'disputed',
      sources: [
        { author: 'E. Pons-Branchu and others', work: 'U-series dating at Nerja cave reveal open system. Questioning the Neanderthal origin of Spanish rock art', year: 2020, locator: 'Journal of Archaeological Science 117: 105120' },
        { author: 'E. Pons-Branchu, J. Barbarand, I. Caffy and others', work: 'U-series and radiocarbon cross dating of speleothems from Nerja Cave (Spain): Evidence of open system behavior. Implication for the Spanish rock art chronology', year: 2022, locator: 'Quaternary Science Reviews (2022): 107634' },
      ],
    },
    {
      id: 'c-ard-pitarch',
      text: 'Analysis of the Ardales red residues found them to be human-made pigment that does not match the cave’s own colourant outcrops, from a minimum of two painting events; the authors argue that the dome itself was the symbol and the paintings were there to mark it.',
      status: 'strong',
      sources: [{ author: 'A. Pitarch Martí and others', work: 'The symbolic role of the underground world among Middle Paleolithic Neanderthals', year: 2021, locator: 'PNAS 118 (33): e2021495118' }],
      note: 'The paper itself still speaks of paintings and artistic activity. The phrase “not art in the strict sense, but markings of selected areas of the cave” comes from the press coverage that accompanied it.',
    },
    {
      id: 'c-ard-inventory',
      text: 'Ardales holds more than a thousand graphic representations, mostly attributed to the Upper Palaeolithic.',
      status: 'strong',
      sources: [{ author: 'A. Pitarch Martí and others', work: 'The symbolic role of the underground world among Middle Paleolithic Neanderthals', year: 2021, locator: 'PNAS 118 (33), “Background to the Site” (citing earlier inventories)' }],
    },
    {
      id: 'c-ard-bajondillo',
      text: 'At Bajondillo Cave (Málaga), a Bayesian model of radiocarbon dates places the replacement of Mousterian by Aurignacian industries around 45,000–43,000 calibrated years ago.',
      status: 'strong',
      sources: [{ author: 'M. Cortés-Sánchez, F. J. Jiménez-Espejo, M. D. Simón-Vallejo, C. Stringer and others', work: 'An early Aurignacian arrival in southwestern Europe', year: 2019, locator: 'Nature Ecology & Evolution 3: 207–212' }],
      note: 'The link between the Aurignacian and modern humans is itself an inference from other sites.',
    },
    {
      id: 'c-ard-mandrin',
      text: 'A modern human tooth with Neronian stone tools at Grotte Mandrin (France) is dated to about 56,800–51,700 years ago, between layers with Neanderthal remains.',
      status: 'strong',
      sources: [{ author: 'L. Slimak and others', work: 'Modern human incursion into Neanderthal territories 54,000 years ago at Mandrin, France', year: 2022, locator: 'Science Advances 8 (6)' }],
      note: 'Assigning the Neronian industry to modern humans rests partly on comparison with other sites.',
    },
    {
      id: 'c-ard-aviones',
      text: 'At Cueva de los Aviones, a Neanderthal-associated site, perforated and pigment-stained marine shells and pigment mixtures are dated to about 115,000–120,000 years ago.',
      status: 'strong',
      sources: [{ author: 'D. L. Hoffmann, D. E. Angelucci, V. Villaverde, J. Zapata and J. Zilhão', work: 'Symbolic use of marine shells and mineral pigments by Iberian Neandertals 115,000 years ago', year: 2018, locator: 'Science Advances 4 (2): eaar5255' }],
    },
    {
      id: 'c-ard-gorham',
      text: 'A deep cross-hatched engraving in Gorham’s Cave, Gibraltar, lies beneath a layer with Neanderthal tools dated about 39,000 years ago and is attributed to Neanderthals; the attribution has been questioned.',
      status: 'disputed',
      sources: [{ author: 'J. Rodríguez-Vidal, F. d’Errico, F. Giles Pacheco and others', work: 'A rock engraving made by Neanderthals in Gibraltar', year: 2014, locator: 'PNAS 111 (37): 13301' }],
    },
    {
      id: 'c-ard-standish',
      text: 'A later study dated 22 carbonate samples over hand stencils at Maltravieso, with minimum ages from the Holocene to the Middle Palaeolithic, and concluded that both Neanderthals and modern humans could create such motifs.',
      status: 'strong',
      sources: [{ author: 'C. D. Standish, P. Pettitt, H. Collado, J. C. Aguilar, J. A. Milton, M. García-Diez, D. L. Hoffmann, J. Zilhão and A. W. G. Pike', work: 'The age of hand stencils in Maltravieso cave (Extremadura, Spain) established by U-Th dating, and its implications for the early development of art', year: 2024, locator: 'Journal of Archaeological Science: Reports 61: 104891 (online 30 November 2024; issue dated February 2025)' }],
    },
    {
      id: 'c-ard-tedongnge',
      text: 'A painting of a Sulawesi warty pig at Leang Tedongnge has a uranium–series minimum age of 45,500 years from a small speleothem that grew over it; a second pig at Leang Balangajia 1 is at least 32,000 years old.',
      status: 'strong',
      sources: [{ author: 'A. Brumm, A. A. Oktaviana, B. Burhan and others', work: 'Oldest cave art found in Sulawesi', year: 2021, locator: 'Science Advances 7 (3): eabd4648' }],
    },
    {
      id: 'c-ard-karampuang',
      text: 'A painted scene of human-like figures and a pig at Leang Karampuang, Sulawesi, has a minimum age of 51,200 years from laser-ablation U-series dating of overlying calcite.',
      status: 'strong',
      sources: [{ author: 'A. A. Oktaviana, R. Joannes-Boyau, B. Hakim and others (including A. Brumm and M. Aubert)', work: 'Narrative cave art in Indonesia by 51,200 years ago', year: 2024, locator: 'Nature 631: 814–818' }],
    },
    {
      id: 'c-ard-fiction',
      text: 'The guide, the geochemist, the sceptical professor, the pigment analyst, the excavation hand and the ochre-carrier are imagined composites. The sampler’s notebook and Vance’s Canon draft are composite teaching documents with illustrative values.',
      status: 'fiction',
      sources: [],
    },
  ],

  /* ------------------------------- sources ------------------------------ */
  sources: [
    {
      id: 's-ard-canon-draft',
      title: 'Canon draft, chapter 1: “The First Painters”',
      kind: 'scholarship',
      authenticity: 'composite',
      creator: 'Teodor Vance, reader of the Archive (fictional)',
      date: 'This week',
      place: 'The Archive',
      audience: 'The Council’s Canon committee',
      purpose: 'To give the Canon a clear opening chapter quickly.',
      provenance: 'Left open on the field desk at the cave mouth.',
      translation: 'Composite teaching document modelled on popular summaries of the 2018 Iberian cave-art dates.',
      text: '“Sixty-five thousand years ago, Neanderthals painted the curtains of Ardales red. Dated by the most precise method available, the paintings are twenty thousand years older than any modern human in Europe. Europe’s first artists were not our ancestors.”',
      probes: [
        { id: 'one-date', question: 'How many dates does the draft give for the Ardales marks?', answer: 'One: “sixty-five thousand years ago”, for “the paintings”. It treats a minimum age from one crust as the age of every mark on the dome.' },
        { id: 'measure', question: 'What does the draft say was dated?', answer: 'It says “the paintings” were dated. It never mentions crusts, calcite or minimum ages. The precision it praises belongs to the laboratory measurement, not to the link between crust and paint.', gives: ['k-ard-exact'] },
        { id: 'gap', question: 'Where does “twenty thousand years older” come from?', answer: 'From the 2018 paper’s own comparison with the then-known arrival of modern humans in Europe. Arrival dates are themselves a moving target.' },
      ],
      claims: ['c-ard-hoffmann', 'c-ard-fiction'],
    },
    {
      id: 's-ard-notebook',
      title: 'Sampler’s notebook, flowstone sequence',
      kind: 'record',
      authenticity: 'composite',
      creator: 'A U-series sampling team (imagined)',
      date: 'A field season in the 2010s',
      place: 'Cueva de Ardales',
      audience: 'The laboratory',
      purpose: 'To record where each sub-sample was scraped and in what order.',
      provenance: 'Clipped to a peg beside the scraped patch on the curtain.',
      translation: 'Composite teaching document modelled on the sequential crust-sampling protocol described by Hoffmann and colleagues. The sample codes and ages below are illustrative, not real measurements.',
      text: 'Square 3. Crust over red patch. Scraped from the surface inward in thin layers, stopping when red pigment showed. Sub-sample A (outermost): youngest. B: older. C (touching the red): oldest. Note: the red lies on the limestone wall, under the crust. Bag, label, seal.',
      probes: [
        { id: 'order', question: 'What pattern should the ages show if the crust behaved well?', answer: 'Ages should increase from the outside inward, with the oldest layer next to the paint. A jumbled sequence would warn that something has moved in or out of the calcite.', gives: ['k-ard-older-inward'] },
        { id: 'stop', question: 'Why stop scraping as soon as red appears?', answer: 'To avoid contaminating the sample with pigment or with calcite that might lie under the paint. Calcite beneath paint would give a maximum age, not a minimum.', gives: ['k-ard-maximum'] },
      ],
      gives: ['k-ard-crust', 'k-ard-pigment', 'k-ard-wall'],
      claims: ['c-ard-method', 'c-ard-response', 'c-ard-fiction'],
    },
    {
      id: 's-ard-hoffmann2018',
      title: '“U-Th dating of carbonate crusts reveals Neandertal origin of Iberian cave art” (abstract)',
      kind: 'scholarship',
      authenticity: 'authentic-verbatim',
      creator: 'D. L. Hoffmann, C. D. Standish, M. García-Diez, P. B. Pettitt and colleagues',
      date: 'February 2018',
      place: 'Published in Science 359: 912–915',
      audience: 'Scientists and the public',
      purpose: 'To report new minimum ages and argue for Neanderthal authorship.',
      provenance: 'Peer-reviewed journal article.',
      translation: 'Original English text of the abstract (no translation).',
      text: '“… Uranium-thorium (U-Th) dates on carbonate crusts overlying paintings provide minimum ages for a red linear motif in La Pasiega (Cantabria), a hand stencil in Maltravieso (Extremadura), and red-painted speleothems in Ardales (Andalucía). Collectively, these results show that cave art in Iberia is older than 64.8 thousand years (ka). This cave art is the earliest dated so far and predates, by at least 20 ka, the arrival of modern humans in Europe, which implies Neandertal authorship.”',
      probes: [
        { id: 'implies', question: 'Is “Neandertal authorship” measured or inferred?', answer: 'Inferred. The laboratory measured isotope ratios in calcite. Authorship follows only if the dates are right and if no modern humans were in Iberia at the time.' },
        { id: 'minimum', question: 'What kind of age does the abstract claim?', answer: 'Minimum ages: “older than 64.8 thousand years”. The art could be older still, but not, if the dating holds, younger.', gives: ['k-ard-minimum'] },
        { id: 'arrival', question: 'What was “the arrival of modern humans in Europe” in 2018?', answer: 'The authors relied on the record as it then stood. Discoveries since, such as Grotte Mandrin in France (2022), have moved that frontier earlier.' },
      ],
      gives: ['k-ard-neanderthals', 'k-ard-thorium'],
      claims: ['c-ard-hoffmann'],
    },
    {
      id: 's-ard-curtains',
      title: 'Ardales panel II.A.3: crust ages by curtain',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'Hoffmann and colleagues (2018); summarised by Pitarch Martí and colleagues (2021)',
      date: '2018 and 2021',
      place: 'Cueva de Ardales, panel II.A.3',
      purpose: 'To constrain when the red marks on each curtain were made.',
      provenance: 'Published dating results, paraphrased.',
      translation: 'Paraphrase of the published values (Science 2018; PNAS 2021).',
      text: 'Curtain 5: red stain under a crust more than 45,900 years old. Curtain 6: red stain sandwiched between a crust more than 45,300 years old and calcite less than 48,700 years old. Curtain 8: red stain under a crust more than 65,500 years old.',
      probes: [
        { id: 'sandwich', question: 'Why does Curtain 6 have two numbers?', answer: 'The paint lies between two layers of calcite. The layer on top gives a minimum, the layer beneath gives a maximum: the mark was made between about 48,700 and 45,300 years ago, if both dates hold.', gives: ['k-ard-maximum'] },
        { id: 'conflict', question: 'Do 65,500 and 45,900 contradict each other?', answer: 'No. Both are minimum ages for different marks. Together they suggest the dome was marked more than once, tens of thousands of years apart.' },
      ],
      gives: ['k-ard-65ka'],
      claims: ['c-ard-curtains', 'c-ard-method'],
    },
    {
      id: 's-ard-pasiega',
      title: 'La Pasiega C: crust over a red ladder sign',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'Hoffmann and colleagues',
      date: '2018',
      place: 'La Pasiega, Cantabria',
      purpose: 'Minimum age for a red scalariform (ladder-shaped) sign.',
      provenance: 'Published sample PAS 34, paraphrased.',
      translation: 'Paraphrase of Hoffmann et al. 2018, Science.',
      text: 'A cauliflower-shaped carbonate growth on top of a red scalariform sign gave a minimum age of 64,800 years (sample PAS 34).',
      probes: [
        { id: 'single', question: 'How many samples carry the 64.8 ka figure?', answer: 'One crust over one sign. The headline number for “Iberian cave art” rests on this single result.' },
        { id: 'before', question: 'Was this the first time crusts dated Spanish cave art?', answer: 'No. In 2012 the same method gave a red disk at El Castillo a minimum of 40,800 years: right at the edge of modern human arrival, so the authors left its maker open. The 2018 dates went past that edge.' },
      ],
      claims: ['c-ard-hoffmann', 'c-ard-castillo'],
    },
    {
      id: 's-ard-maltravieso',
      title: 'Maltravieso: crusts over a red hand stencil',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'Hoffmann and colleagues',
      date: '2018',
      place: 'Maltravieso, Cáceres',
      purpose: 'Minimum age for a hand stencil almost hidden by carbonate.',
      provenance: 'Published samples, paraphrased.',
      translation: 'Paraphrase of Hoffmann et al. 2018, Science.',
      text: 'Five places were sampled on crusts over the same red hand stencil, which carbonate deposits almost completely obscure. The oldest gave a minimum age of 66,700 years (sample MAL 13).',
      probes: [
        { id: 'five', question: 'Why sample one stencil in five places?', answer: 'Different crusts grow at different times. Several samples over one motif let you take the oldest as the best minimum and check the others for consistency.' },
      ],
      claims: ['c-ard-hoffmann'],
    },
    {
      id: 's-ard-standish',
      title: 'Maltravieso revisited: twenty-two crusts',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'C. D. Standish and colleagues',
      date: 'Published online November 2024',
      place: 'Maltravieso, Cáceres',
      purpose: 'To date many more hand stencils in the cave.',
      provenance: 'Journal of Archaeological Science: Reports 61: 104891, paraphrased.',
      translation: 'Paraphrase of the published abstract.',
      text: 'Twenty-two carbonate samples over the pigment of hand stencils in the Sala de las Pinturas and the Galería de la Serpiente gave minimum ages ranging from the Holocene to the Middle Palaeolithic. The authors conclude that Neanderthals as well as modern humans could create these motifs.',
      probes: [
        { id: 'range', question: 'What does the range of ages tell you?', answer: 'That stencils were made, or crusts grew over them, across a very long span. One old date does not date a whole cave.' },
        { id: 'authors', question: 'Who did this study?', answer: 'Largely the same team as 2018. A follow-up by the original authors is useful, but independent replication would carry more weight.' },
      ],
      claims: ['c-ard-standish'],
    },
    {
      id: 's-ard-slimak',
      title: 'Comment in Science: “nearer 47,000”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'L. Slimak, J. Fietzke, J.-M. Geneste and R. Ontañón',
      date: 'September 2018',
      place: 'Science 361',
      purpose: 'To challenge the age calculation.',
      provenance: 'Published technical comment, paraphrased; the original authors replied in October 2018.',
      text: 'Re-evaluating the published geochronological data, the commenters argue the results better support an age of about 47,000 years than more than 64,800, which would fit the archaeological context better.',
      probes: [
        { id: 'reply', question: 'How did the original team answer?', answer: 'They replied that the comment’s pseudo-isochron method assumes the dated samples formed at the same time, which had not been shown.' },
        { id: 'still', question: 'If 47,000 were right, who might have made the marks?', answer: 'That is the trouble: 47,000 is close to the earliest modern human presence in Iberia, so attribution by absence becomes weak.', gives: ['k-ard-too-young'] },
      ],
      claims: ['c-ard-slimak'],
    },
    {
      id: 's-ard-aubert',
      title: '“Early dates for ‘Neanderthal cave art’ may be wrong”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'M. Aubert, A. Brumm and J. Huntley',
      date: 'December 2018',
      place: 'Journal of Human Evolution 125',
      purpose: 'A short critique by specialists who use the same dating method.',
      provenance: 'Short published commentary, paraphrased.',
      text: 'The authors, who date rock art in Sulawesi with the same family of methods, warn that the Iberian results could be affected by open-system behaviour, and that a study must also show that the marks are human-made and that the dated calcite truly lies over the pigment.',
      probes: [
        { id: 'insiders', question: 'Why does it matter who wrote this?', answer: 'These are not opponents of the method; they use it. Criticism from fellow practitioners is harder to dismiss as unfamiliarity.' },
      ],
      claims: ['c-ard-aubert', 'c-ard-open-system'],
    },
    {
      id: 's-ard-white',
      title: '“Still no archaeological evidence that Neanderthals created Iberian cave art”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'R. White and many co-authors',
      date: 'Online 2019; issue July 2020',
      place: 'Journal of Human Evolution 144',
      purpose: 'A collective rebuttal by Palaeolithic art specialists.',
      provenance: 'Published reply, paraphrased.',
      text: 'The authors argue that possible overestimation of the U/Th dates is not discussed, and that the result contradicts more than a hundred years of observations of the Neanderthal and modern human archaeological record.',
      probes: [
        { id: 'century', question: 'Is more than a century of observation evidence or expectation?', answer: 'Both. Long experience is real evidence about what is common; it cannot by itself rule out the unusual. Expectation is where arguments start, not where they end.' },
        { id: 'disorder', question: 'What would a crust that had lost uranium look like?', answer: 'Its apparent ages could come out too old, and sub-samples might fail to grow older towards the paint.', gives: ['k-ard-younger-inward'] },
      ],
      claims: ['c-ard-white', 'c-ard-response'],
    },
    {
      id: 's-ard-pons',
      title: 'Nerja: “U-series dating … reveal open system”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'E. Pons-Branchu, J. L. Sanchidrián, M. Fontugne, M. A. Medina-Alcaide and colleagues',
      date: '2020',
      place: 'Journal of Archaeological Science 117; Nerja Cave, Málaga',
      purpose: 'To test U-series on crusts over rock art in a nearby cave.',
      provenance: 'Published article, paraphrased.',
      text: 'At Nerja, crusts over rock art gave ages that rose as their uranium content fell: an inverse pattern the authors read as uranium mobility, making apparent ages too old. They report the same pattern in the published Ardales, Maltravieso and La Pasiega data and propose combining U-series with radiocarbon and mineral study before dating.',
      probes: [
        { id: 'nearby', question: 'Is Nerja the same cave?', answer: 'No, but it lies in the same province, Málaga, and its calcite formed in a similar setting. The authors argue the problem is general.' },
        { id: 'later', question: 'Is the Nerja work itself settled?', answer: 'No. In 2022 some of the same researchers cross-dated Nerja speleothems by U-series and radiocarbon and reported further evidence of open-system behaviour, which they argue bears on Spanish rock-art chronology. That strengthens their case for Nerja; whether it transfers to the Ardales crusts is still argued.' },
      ],
      gives: ['k-ard-uranium', 'k-ard-too-old'],
      claims: ['c-ard-pons', 'c-ard-open-system'],
    },
    {
      id: 's-ard-pitarch',
      title: 'Pigment study of the Ardales curtains',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'A. Pitarch Martí, J. Zilhão, F. d’Errico and colleagues',
      date: 'August 2021',
      place: 'PNAS 118 (33)',
      purpose: 'To test whether the red is paint, and where it came from.',
      provenance: 'Published article, paraphrased.',
      translation: 'Paraphrase of the published article and of the press coverage that accompanied it.',
      text: 'The red residues on the dome are human-made pigment. Their texture and composition do not match the cave’s own colourant outcrops, so the pigment was probably brought in from outside. Dating and composition together show at least two painting events, perhaps three or four. The authors argue that the dome itself was the symbol, and the paintings were there to mark it.',
      probes: [
        { id: 'who', question: 'Does the study show who applied the paint?', answer: 'No. It shows people did, more than once. Who they were still depends on the dates and on who lived in the region.' },
        { id: 'art', question: 'Do the authors call it art?', answer: 'Carefully. The paper still speaks of paintings and artistic activity, but it argues that “the dome is the symbol, and the paintings are there to mark it as such”. The press coverage went further: not art in the strict sense, but markings of selected areas of the cave whose meaning is unknown. A Canon line about “the first artists” goes further than its own sources.' },
      ],
      gives: ['k-ard-imported'],
      claims: ['c-ard-pitarch'],
    },
    {
      id: 's-ard-inventory',
      title: 'The cave’s art inventory',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Researchers at Ardales, as summarised in Pitarch Martí and colleagues (2021)',
      date: 'Inventories compiled since the art was found in 1918; summarised 2021',
      place: 'Cueva de Ardales',
      purpose: 'To list every known mark in the cave.',
      provenance: 'Published summary, paraphrased.',
      translation: 'Paraphrase of the published summary.',
      text: 'More than a thousand graphic representations, figurative and non-figurative, engraved and painted, grouped into 252 panels, are recorded in the cave. Most are attributed to the Upper Palaeolithic, the era of modern humans in Europe.',
      probes: [
        { id: 'most', question: 'What does “most” leave room for?', answer: 'A few marks of other ages. A cave used for tens of thousands of years can hold the work of very different people.' },
      ],
      claims: ['c-ard-inventory'],
    },
    {
      id: 's-ard-bajondillo',
      title: 'Bajondillo Cave: when the tools changed',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'M. Cortés-Sánchez, C. Stringer and colleagues',
      date: '2019',
      place: 'Bajondillo, Torremolinos (Málaga)',
      purpose: 'To date the replacement of Neanderthal-associated tools by Aurignacian ones.',
      provenance: 'Nature Ecology & Evolution 3: 207–212, paraphrased.',
      translation: 'Paraphrase of the published abstract.',
      text: 'A Bayesian model of radiocarbon dates places the replacement of Mousterian industries by Aurignacian ones at Bajondillo around 45,000–43,000 calibrated years ago, roughly as early as elsewhere in Europe.',
      probes: [
        { id: 'tools', question: 'Are there modern human bones at Bajondillo?', answer: 'The argument rests on tool industries: the Aurignacian is linked to modern humans at other sites. Tools stand in for people here.' },
        { id: 'near', question: 'How far is Bajondillo from Ardales?', answer: 'Both are in Málaga province, a short distance apart. That makes it the most relevant arrival date for the curtains.' },
      ],
      gives: ['k-ard-sapiens', 'k-ard-45ka'],
      claims: ['c-ard-bajondillo'],
    },
    {
      id: 's-ard-mandrin',
      title: 'Grotte Mandrin: a child’s tooth, a frontier moved',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'L. Slimak and colleagues',
      date: '2022',
      place: 'Grotte Mandrin, Rhône valley, France',
      purpose: 'To report early modern human presence in western Europe.',
      provenance: 'Science Advances 8 (6), paraphrased.',
      translation: 'Paraphrase of the published abstract.',
      text: 'A modern human tooth with “Neronian” stone points, dated about 56,800–51,700 years ago, lies between layers holding Neanderthal remains. Modern humans reached parts of western Europe earlier than thought, perhaps briefly.',
      probes: [
        { id: 'gap', question: 'Does Mandrin overturn the 2018 attribution?', answer: 'Not for the oldest dates: 65,000 is still older than 54,000. But it shrinks the claimed gap from “at least 20,000 years” to about 10,000, and shows that absence of evidence for modern humans can be absence of finds.' },
      ],
      claims: ['c-ard-mandrin'],
    },
    {
      id: 's-ard-aviones',
      title: 'Painted shells from Cueva de los Aviones',
      kind: 'object',
      authenticity: 'object',
      creator: 'People at a Neanderthal-associated site; reported by Hoffmann, Zilhão and colleagues',
      date: 'c. 115,000–120,000 years ago; reported 2018',
      place: 'Cueva de los Aviones, near Cartagena (Murcia)',
      purpose: 'Unknown; possibly ornament or display.',
      provenance: 'Excavated finds, dated by U-series on overlying flowstone; Science Advances 4 (2).',
      text: 'Perforated marine shells stained with red and yellow colourants, and shells used as containers holding complex pigment mixtures.',
      probes: [
        { id: 'relevance', question: 'How does this bear on the curtains?', answer: 'It does not date them. It answers a different question: were Iberian Neanderthals capable of symbolic use of pigment? On this evidence, yes.' },
      ],
      gives: ['k-ard-115ka'],
      claims: ['c-ard-aviones'],
    },
    {
      id: 's-ard-gorham',
      title: 'Cross-hatching in Gorham’s Cave',
      kind: 'object',
      authenticity: 'object',
      creator: 'Unknown; attributed to Neanderthals by Rodríguez-Vidal, d’Errico and colleagues',
      date: 'Older than c. 39,000 years',
      place: 'Gorham’s Cave, Gibraltar',
      purpose: 'Unknown.',
      provenance: 'Engraved bedrock found under sediment with Neanderthal tools; PNAS 2014.',
      text: 'Deep, deliberate cross-hatched lines cut into the bedrock floor, sealed beneath a layer of Neanderthal stone tools dated about 39,000 years ago.',
      probes: [
        { id: 'logic', question: 'What kind of date does the covering layer give?', answer: 'A minimum, by the same logic as a crust over paint: the engraving must be older than what buries it. The attribution has still been questioned.' },
      ],
      claims: ['c-ard-gorham'],
    },
  ],

  /* -------------------------------- clues ------------------------------- */
  clues: [
    { id: 'k-ard-crust', label: 'the calcite crust', category: 'thing' },
    { id: 'k-ard-pigment', label: 'the red pigment', category: 'thing' },
    { id: 'k-ard-wall', label: 'the limestone wall', category: 'thing' },
    { id: 'k-ard-uranium', label: 'uranium', category: 'thing' },
    { id: 'k-ard-thorium', label: 'thorium', category: 'thing' },
    { id: 'k-ard-minimum', label: 'a minimum age', category: 'quantity' },
    { id: 'k-ard-maximum', label: 'a maximum age', category: 'quantity' },
    { id: 'k-ard-exact', label: 'an exact age', category: 'quantity' },
    { id: 'k-ard-too-old', label: 'too old', category: 'quantity' },
    { id: 'k-ard-too-young', label: 'too young', category: 'quantity' },
    { id: 'k-ard-older-inward', label: 'grow older towards the paint', category: 'action' },
    { id: 'k-ard-younger-inward', label: 'grow younger towards the paint', category: 'action' },
    { id: 'k-ard-neanderthals', label: 'Neanderthals', category: 'person' },
    { id: 'k-ard-sapiens', label: 'modern humans', category: 'person' },
    { id: 'k-ard-45ka', label: 'c. 45,000–43,000 years ago', category: 'time' },
    { id: 'k-ard-65ka', label: '65,500 years ago', category: 'time' },
    { id: 'k-ard-115ka', label: 'c. 115,000 years ago', category: 'time' },
    { id: 'k-ard-imported', label: 'pigment brought in from outside', category: 'cause' },
  ],

  /* ------------------------------ characters ---------------------------- */
  characters: [
    {
      id: 'p-ard-guide',
      name: 'Rocío',
      role: 'Cave guide and keyholder',
      composite: true,
      look: { skin: '#d8a880', robe: '#3a5a4a', trim: '#e0c890', hair: '#2a1a12', hat: 'none', prop: 'lamp' },
      anchor: 'guide-post',
      brief: 'Grew up in the district; guides small groups and guards the cave. Knows the inventory, the visitor rules, the scraped patches, and how the 2018 news changed the phone calls she gets. Wants the cave protected and understood; fears it becoming famous for one headline. Withholds her irritation that outsiders take samples and leave, until shown the notebook.',
      greeting: [
        { who: 'p-ard-guide', text: 'Mind your head, and mind the walls. Touch nothing red. Touch nothing white either, come to think of it: the white is what the scientists want.' },
      ],
      topics: [
        {
          id: 'cave',
          label: 'What is this cave known for?',
          lines: [
            { who: 'p-ard-guide', text: 'Before 2018? Hinds, signs, engraved lines: more than a thousand marks, most from the Upper Palaeolithic. Our people, they used to say in the brochures.' },
            { who: 'p-ard-guide', text: 'Now the phone rings and it is always: “Is this the Neanderthal cave?” As if the other thousand marks moved out.' },
          ],
          gives: ['s-ard-inventory'],
        },
        {
          id: 'vance',
          label: 'Has anyone else come through today?',
          lines: [
            { who: 'p-ard-guide', text: 'Your colleague with the tablet. Very polite. Ran to the dome as if it might leave.' },
            { who: 'vance', text: '(from somewhere down the gallery) I heard that! Morning, Rocío!' },
          ],
        },
        {
          id: 'access',
          label: 'Can I go further in?',
          requires: ['b-ard-crust'],
          lines: [
            { who: 'p-ard-guide', text: 'Now you know what the white crust is for, yes. People who know why a thing matters walk more carefully around it.' },
          ],
        },
      ],
      present: [
        {
          source: 's-ard-notebook',
          lines: [
            { who: 'p-ard-guide', text: 'Thumbnail squares, very neat. They asked permission, they were careful. Still: every square is a piece of the cave that will never grow back.' },
            { who: 'p-ard-guide', text: 'So when you write your book, write what the squares can and cannot say. Then they were worth it.' },
          ],
        },
        {
          source: 's-ard-canon-draft',
          lines: [
            { who: 'p-ard-guide', text: '“Painted the curtains red.” All of them? It took the pigment people years to say which red was paint. Your friend writes faster than the cave.' },
          ],
        },
      ],
      shrug: 'I keep keys, not data. Ask the people with the vials.',
      barks: ['Mind your head.', 'The white matters too.'],
    },
    {
      id: 'p-ard-geochem',
      name: 'Dr Imke Brandt',
      role: 'U-series geochemist',
      composite: true,
      look: { skin: '#f0d0b0', robe: '#5a6a7a', trim: '#e0e0e0', hair: '#c8a060', hat: 'none', prop: 'none' },
      anchor: 'geochem-bench',
      brief: 'A postdoctoral geochemist who loves the method and explains it well. Knows how crusts are sampled and what a minimum age is. Believes the 2018 dates, but is honest: when shown a serious critique, she points to the best one herself. Withholds, until pressed with the critics’ paper, that uranium loss is a real risk in some calcite.',
      greeting: [
        { who: 'p-ard-geochem', text: 'Careful, that vial is older than both of us put together. Well, the calcite in it is. Questions? I love questions. I have tea.' },
      ],
      topics: [
        {
          id: 'what-dates',
          label: 'What does a uranium–thorium date measure?',
          lines: [
            { who: 'p-ard-geochem', text: 'Water seeping through limestone carries a little uranium and almost no thorium. When calcite forms, the uranium is trapped and starts decaying into thorium.' },
            { who: 'p-ard-geochem', text: 'Measure the ratio and you know when that calcite formed. Not the paint. The calcite. If it grew on top of the paint, the paint is older: a minimum age. If the paint sits on calcite, that calcite gives a maximum.' },
            { who: 'minerva', text: 'Note what the laboratory measures and what the argument infers. They are joined by one thing only: which layer lies on which.' },
          ],
          gives: ['k-ard-minimum', 'k-ard-maximum', 'k-ard-exact'],
        },
        {
          id: 'paper',
          label: 'Tell me about the 2018 results.',
          requires: ['b-ard-crust'],
          lines: [
            { who: 'p-ard-geochem', text: 'Three caves, one conclusion. La Pasiega, Maltravieso, here. Minimum ages over sixty-four thousand years. Read the abstract; it is short and it is very sure of itself.' },
          ],
          gives: ['s-ard-hoffmann2018'],
        },
        {
          id: 'order',
          label: 'How would you know if a crust had misbehaved?',
          requires: ['s-ard-hoffmann2018'],
          lines: [
            { who: 'p-ard-geochem', text: 'Sample it in sequence. Outside young, inside old, oldest against the paint. If the ages come back in order, we take that as a good sign the system stayed closed.' },
            { who: 'p-ard-geochem', text: 'Is order proof? My critics say no. I say it is a test the samples could have failed, and did not.' },
          ],
        },
      ],
      present: [
        {
          source: 's-ard-white',
          lines: [
            { who: 'p-ard-geochem', text: 'Ah. The letter with the long author list. A century of observation is not a measurement. But they are right that we should argue about open systems in the open.' },
            { who: 'p-ard-geochem', text: 'If you want the strongest case against me, read the Nerja paper. Same province, same kind of calcite, and an unpleasant pattern in the uranium.' },
          ],
          gives: ['s-ard-pons'],
        },
        {
          source: 's-ard-maltravieso',
          lines: [
            { who: 'p-ard-geochem', text: 'That stencil is one of dozens in Maltravieso. The team went back and dated twenty-two crusts over stencils. The ages run from yesterday, geologically speaking, to the Middle Palaeolithic.' },
          ],
          gives: ['s-ard-standish'],
        },
        {
          source: 's-ard-slimak',
          lines: [
            { who: 'p-ard-geochem', text: 'Forty-seven thousand by their arithmetic, which assumes my samples are all the same age. They are not; that is rather the point of sampling layers.' },
          ],
        },
      ],
      shrug: 'Interesting, but there is no calcite in it. Bring me something with isotopes.',
      barks: ['Tea?', 'Outside young, inside old.'],
    },
    {
      id: 'p-ard-sceptic',
      name: 'Prof. Armand Lacoste',
      role: 'Visiting specialist in Upper Palaeolithic art',
      composite: true,
      look: { skin: '#e8c0a0', robe: '#5a4a2a', trim: '#a08050', hair: '#d8d8d8', hat: 'none', prop: 'book', elder: true },
      anchor: 'sceptic-perch',
      brief: 'Forty years drawing Ice Age art. Grand, funny, certain that cave art belongs to modern humans. His valid points: show the crust truly lies over the pigment; a century of excavation records matters. His weakness: treating expectation as proof. Withholds, until shown the shells from Aviones, that he privately finds the Neanderthal evidence harder to dismiss than he admits.',
      greeting: [
        { who: 'p-ard-sceptic', text: 'Sit, sit. You have come to see the Neanderthal masterpiece. I have come to see a stalagmite with a nosebleed.' },
      ],
      topics: [
        {
          id: 'objection',
          label: 'Why do you doubt the dates?',
          requires: ['s-ard-hoffmann2018'],
          lines: [
            { who: 'p-ard-sceptic', text: 'Because a scalpel and a mass spectrometer have overturned a hundred years of digging in an afternoon. When that happens, check the scalpel.' },
            { who: 'p-ard-sceptic', text: 'Read what my colleagues and I wrote. Also read the Sulawesi people. They use the method and they are worried too.' },
          ],
          gives: ['s-ard-white', 's-ard-aubert'],
        },
        {
          id: 'only-us',
          label: 'Could Neanderthals have marked walls?',
          lines: [
            { who: 'p-ard-sceptic', text: 'Could? I could have been a ballet dancer. The question is did, and the record says modern humans painted caves, in thousands, everywhere.' },
          ],
        },
      ],
      present: [
        {
          source: 's-ard-hoffmann2018',
          lines: [
            { who: 'p-ard-sceptic', text: '“Implies.” A whole species rewritten on one verb. There was a comment in Science within months: same data, nearer forty-seven thousand.' },
          ],
          gives: ['s-ard-slimak'],
        },
        {
          source: 's-ard-aviones',
          lines: [
            { who: 'p-ard-sceptic', text: '(a long pause) Those shells are awkward for me. A hundred and fifteen thousand years, pigment, perforations, no modern humans for thousands of kilometres.' },
            { who: 'p-ard-sceptic', text: 'Very well. They could. I still want to see that they did, here, with dates that do not leak.' },
          ],
        },
        {
          source: 's-ard-inventory',
          lines: [
            { who: 'p-ard-sceptic', text: 'A thousand marks, nearly all ours. That is my point. Statistics, my young friend, are on the side of the familiar.' },
          ],
        },
      ],
      shrug: 'Charming. Irrelevant, but charming.',
      barks: ['Check the scalpel.', 'A stalagmite with a nosebleed.'],
    },
    {
      id: 'p-ard-pigment',
      name: 'Nadia Amrani',
      role: 'Pigment analyst',
      composite: true,
      look: { skin: '#b07850', robe: '#6a2a2a', trim: '#e8c8a0', hair: '#1a1210', hat: 'scarf', prop: 'brush' },
      anchor: 'pigment-station',
      brief: 'Quiet and exact; studies residues under the microscope. Knows the red on the curtains is not natural staining and does not match the cave’s own outcrops; knows there were at least two applications. Wants her result used precisely. Withholds the caution that her team would not call the marks art in the strict sense, until the player presents the Canon draft.',
      greeting: [
        { who: 'p-ard-pigment', text: 'Look, but breathe the other way. That flake is smaller than an eyelash and it took me a month.' },
      ],
      topics: [
        {
          id: 'paint',
          label: 'Is the red really paint?',
          requires: ['s-ard-curtains'],
          lines: [
            { who: 'p-ard-pigment', text: 'Yes. Compare it with that seam in the side wall: different texture, different composition. The cave did not bleed this; someone brought it in.' },
            { who: 'p-ard-pigment', text: 'And not once. At least two episodes, which fits the two clusters of dates. Here, take the paper.' },
          ],
          gives: ['s-ard-pitarch'],
        },
        {
          id: 'meaning',
          label: 'What were the marks for?',
          requires: ['s-ard-pitarch'],
          lines: [
            { who: 'p-ard-pigment', text: 'Somebody chose this dome, the folds and hollows. More than that, the pigment does not say.' },
            { who: 'minerva', text: 'A useful habit: let each method answer only its own question. Pigment says “people, twice”. It does not say “who” or “why”.' },
          ],
        },
      ],
      present: [
        {
          source: 's-ard-canon-draft',
          lines: [
            { who: 'p-ard-pigment', text: '“Artists.” We wrote that the dome is the symbol and the paintings are there to mark it. We argued over that sentence in a long, tired meeting, and we chose it on purpose.' },
          ],
        },
        {
          source: 's-ard-curtains',
          lines: [
            { who: 'p-ard-pigment', text: 'Two clusters of dates, two episodes of paint. When a laboratory and a microscope agree without talking to each other, I sleep better.' },
          ],
        },
      ],
      shrug: 'No pigment in that. I only speak iron oxide.',
      barks: ['Breathe the other way.'],
    },
    {
      id: 'p-ard-digger',
      name: 'Paco',
      role: 'Excavation hand from the town',
      composite: true,
      look: { skin: '#c89068', robe: '#7a6a4a', trim: '#c0a070', hair: '#3a2a1a', hat: 'cap', prop: 'pick' },
      anchor: 'digger-sieve',
      brief: 'Paid by the season to dig and sieve; knows the floor’s layers by feel, and the white flowstone that caps some of them. Reads the news on his phone at lunch. Sees how the famous sites are built on the work of people like him. Withholds nothing much, except how tired he is of being called “the local”.',
      greeting: [
        { who: 'p-ard-digger', text: 'Professors look at walls. I look at floors. Floors are where people actually stood.' },
      ],
      topics: [
        {
          id: 'floor',
          label: 'What is in the floor?',
          lines: [
            { who: 'p-ard-digger', text: 'Layer on layer. Here, see this white skin over the brown? Flowstone. It grew over the dirt, so whatever is under it is older. Same trick as the walls, lying down.' },
            { who: 'p-ard-digger', text: 'The cave was used again and again over a very long time. One date is one moment. The floor is the whole calendar, with pages missing.' },
          ],
        },
        {
          id: 'frontier',
          label: 'When did modern humans reach this coast?',
          requires: ['b-ard-human'],
          lines: [
            { who: 'p-ard-digger', text: 'Depends which year you ask. My cousin sent me this: a child’s tooth in France, fifty-odd thousand years old. Everyone said too early. The map is always wrong in the same direction: too empty.' },
          ],
          gives: ['s-ard-mandrin'],
        },
      ],
      present: [
        {
          source: 's-ard-bajondillo',
          lines: [
            { who: 'p-ard-digger', text: 'Bajondillo, by Torremolinos. Under the hotels. Those dates are about tools, mind. Tools are not skulls.' },
          ],
        },
        {
          source: 's-ard-gorham',
          lines: [
            { who: 'p-ard-digger', text: 'See? Buried under a floor. The floor dates the thing under it, but only as “older than”. You lot call it a minimum. I call it common sense.' },
          ],
        },
      ],
      shrug: 'Not my layer. Ask upstairs.',
      barks: ['Floors are where people stood.'],
    },
    {
      id: 'p-ard-ochre',
      name: 'Ochre-carrier',
      role: 'An imagined echo of whoever marked the dome',
      composite: true,
      look: { skin: '#b8906a', robe: '#6a4a2a', trim: '#a83a2a', hair: '#4a3020', hat: 'none', prop: 'basket' },
      anchor: 'painters-alcove',
      brief: 'Pure imagination guided by evidence: the Archive could build no face for her, because no bones or tools are tied to the marks. She speaks only of sensations the evidence allows (red earth carried in, old marks already there, lamplight). She has no word for “Neanderthal” or “art” and no idea of dates. She withholds nothing, because she knows almost nothing we need.',
      greeting: [
        { who: 'p-ard-ochre', text: 'Red earth. Heavy. From outside, a long walk. The stone here folds like a hide.' },
        { who: 'minerva', text: 'An echo, reader, not a witness. Every word of hers is our invention. Use her to ask questions, never to answer them.' },
      ],
      topics: [
        {
          id: 'earth',
          label: 'Where does the red come from?',
          lines: [
            { who: 'p-ard-ochre', text: 'Not from here. The wall’s own red is wrong. Too thin. We bring ours.' },
          ],
          gives: ['k-ard-imported'],
        },
        {
          id: 'before',
          label: 'Were there marks here before you?',
          requires: ['b-ard-human'],
          lines: [
            { who: 'p-ard-ochre', text: 'Old red, under the white skin. Nobody remembers who.' },
            { who: 'narrator', text: 'Her face stays a sketch. The reconstruction has nothing to draw it from.' },
          ],
        },
      ],
      present: [
        {
          source: 's-ard-pitarch',
          lines: [
            { who: 'p-ard-ochre', text: '(She touches the curtain, then her bag, then the curtain again.)' },
            { who: 'minerva', text: 'Notice: the pigment study gave us her bag and her return visits. It could not give us her face.' },
          ],
        },
      ],
      shrug: '(She looks at it, then back at the stone.)',
    },
  ],

  /* ------------------------------- hotspots ----------------------------- */
  hotspots: [
    {
      anchor: 'cave-mouth',
      label: 'The cave mouth',
      lines: [
        { who: 'narrator', text: 'Warm scrub smell behind you, cold mineral air ahead. Somewhere inside, water ticks on stone like a slow clock.' },
      ],
    },
    {
      anchor: 'canon-desk',
      label: 'Vance’s Canon draft',
      lines: [
        { who: 'narrator', text: 'A bound draft, open at chapter one, a coffee ring on the title. A sticky note: “Back in 20 min. Don’t steal my verbs. T.V.”' },
      ],
      gives: ['s-ard-canon-draft'],
    },
    {
      anchor: 'comparison-alcove',
      label: 'Casts from La Pasiega and Maltravieso',
      lines: [
        { who: 'narrator', text: 'A red ladder on one cast, a red hand almost drowned in white crust on the other. Small labels: PAS 34. MAL 13.' },
      ],
      gives: ['s-ard-pasiega', 's-ard-maltravieso'],
    },
    {
      anchor: 'sample-scar',
      label: 'Scraped squares in the crust',
      lines: [
        { who: 'narrator', text: 'Thumbnail-sized steps cut into the white skin of the curtain. At the bottom of one, a faint blush of red.' },
      ],
      gives: ['s-ard-notebook'],
    },
    {
      anchor: 'curtain-dome',
      label: 'The red curtains',
      requires: ['b-ard-crust'],
      lines: [
        { who: 'narrator', text: 'Folds of flowstone hang in the torchlight, red dots in the hollows. Vance is already here, tapping his tablet.' },
        { who: 'vance', text: 'Curtain 8, over 65,500. Curtain 5, over 45,900. You’re about to call that a contradiction. Don’t: both are minimums, so both can be true. Two visits, not one mistake.' },
        { who: 'vance', text: 'Point to me, I think. Fairly won. Shall we see if the rest of my draft survives you?' },
      ],
      gives: ['s-ard-curtains'],
    },
    {
      anchor: 'ochre-vein',
      label: 'A seam of natural red',
      lines: [
        { who: 'narrator', text: 'Rust-coloured staining bleeds through the bare rock. It is red, it is old, and nobody painted it. A sceptic’s best friend.' },
      ],
    },
    {
      anchor: 'excavation-trench',
      label: 'The excavation trench',
      lines: [
        { who: 'narrator', text: 'Bands of brown and grey earth, labelled with pins. Across one band lies a white skin of flowstone, sealing what lies beneath.' },
        { who: 'sato', text: '(over the Archive link) That white floor is the most honest thing in the cave. It says “older than me” and nothing else. Learn to love sentences like that.' },
      ],
    },
    {
      anchor: 'arrival-map',
      label: 'Map of early modern human sites',
      requires: ['b-ard-human'],
      lines: [
        { who: 'narrator', text: 'Pins and dates across Europe. One red pin sits almost on top of you: Bajondillo, near Torremolinos.' },
      ],
      gives: ['s-ard-bajondillo'],
    },
    {
      anchor: 'shell-case',
      label: 'Painted shells from Aviones',
      requires: ['b-ard-open'],
      lines: [
        { who: 'narrator', text: 'Cockle and scallop shells, pierced, smeared with red and yellow. One holds a crust of mixed pigment like a paint-pot.' },
      ],
      gives: ['s-ard-aviones'],
    },
    {
      anchor: 'gorham-rubbing',
      label: 'Rubbing from Gorham’s Cave',
      requires: ['b-ard-open'],
      lines: [
        { who: 'narrator', text: 'A grid of deep, deliberate grooves, rubbed in graphite. Someone pressed hard, many times, in the same place.' },
      ],
      gives: ['s-ard-gorham'],
    },
    {
      anchor: 'lantern-bench',
      label: 'Halvorsen’s Atlas page',
      lines: [
        { who: 'narrator', text: 'Halvorsen sketched the dome in three colours of ink. Arrows run from each red dot to a different date, and one arrow ends in a question mark drawn so hard it tore the paper.' },
        { who: 'halvorsen', text: '(margin) Minimum ages are promises, not birthdays. Collect several before you trust any.' },
      ],
    },
  ],

  /* ------------------------------ hypotheses ---------------------------- */
  hypotheses: [
    { id: 'h-ard-neanderthal', statement: 'Neanderthals made the oldest red marks at Ardales, more than 64,000 years ago.', heldBy: 'Hoffmann and colleagues; Vance’s draft' },
    { id: 'h-ard-sapiens', statement: 'Only modern humans marked cave walls, so the marks must be younger than modern humans’ arrival.', heldBy: 'Prof. Lacoste' },
    { id: 'h-ard-natural', statement: 'The red on the curtains is natural iron staining, not paint.' },
    { id: 'h-ard-error', statement: 'The oldest ages are too old because uranium leached out of the crusts.', heldBy: 'Pons-Branchu and colleagues; White and colleagues' },
    { id: 'h-ard-episodes', statement: 'People returned to mark the dome on more than one occasion, tens of thousands of years apart.' },
  ],

  /* ------------------------------ relations ----------------------------- */
  relations: [
    { a: 's-ard-hoffmann2018', b: 'h-ard-neanderthal', type: 'supports', why: 'The paper’s own inference: minimum ages over 64.8 ka predate modern humans in Europe, so Neanderthals made the marks.' },
    { a: 's-ard-pasiega', b: 'h-ard-neanderthal', type: 'supports', why: 'A second cave with a minimum age over 64.8 ka, if the crust is sound.' },
    { a: 's-ard-maltravieso', b: 'h-ard-neanderthal', type: 'supports', why: 'A third: a hand stencil under a crust over 66.7 ka, if the crust is sound.' },
    { a: 's-ard-curtains', b: 'h-ard-episodes', type: 'supports', why: 'One curtain over 65.5 ka, two others around 45–49 ka: more than one marking event.' },
    { a: 's-ard-curtains', b: 's-ard-canon-draft', type: 'contradicts', why: 'The draft gives one date for “the paintings”; the samples give at least two clusters, and the oldest belongs to one curtain only.' },
    { a: 's-ard-pitarch', b: 'h-ard-natural', type: 'undermines', why: 'The red differs in texture and composition from the cave’s own colourants and was brought in: paint, not staining.' },
    { a: 's-ard-pitarch', b: 's-ard-curtains', type: 'corroborates', why: 'An independent method finds at least two applications of paint, matching the two clusters of dates.' },
    { a: 's-ard-pons', b: 'h-ard-error', type: 'supports', why: 'At Nerja apparent age rose as uranium fell, a sign of uranium loss, and the authors see the same pattern in the Iberian data.' },
    { a: 's-ard-pons', b: 'h-ard-neanderthal', type: 'undermines', why: 'If uranium moved, the oldest minimum ages may be too old, and the case for Neanderthal authorship weakens.' },
    { a: 's-ard-notebook', b: 'h-ard-error', type: 'undermines', why: 'Ages that grow older towards the paint are a test that leaky crusts could fail. Critics reply that order alone is not proof.' },
    { a: 's-ard-aubert', b: 'h-ard-neanderthal', type: 'undermines', why: 'Practitioners of the same method warn of open systems and ask for proof of human origin and of stratigraphy.' },
    { a: 's-ard-white', b: 'h-ard-error', type: 'supports', why: 'They argue the risk of overestimated ages was not addressed.' },
    { a: 's-ard-inventory', b: 's-ard-white', type: 'explains', why: 'The cave’s art is overwhelmingly Upper Palaeolithic, which is why specialists expected modern human authorship.' },
    { a: 's-ard-slimak', b: 's-ard-hoffmann2018', type: 'contradicts', why: 'The same data, recalculated: about 47,000 years, not more than 64,800.' },
    { a: 's-ard-bajondillo', b: 'h-ard-neanderthal', type: 'supports', why: 'If modern humans reached southern Iberia only about 45–43 ka, genuinely older marks there point to Neanderthals.' },
    { a: 's-ard-mandrin', b: 's-ard-hoffmann2018', type: 'contradicts', why: 'Published in 2022: a modern human in France about 54 ka cuts the claimed gap of “at least 20 ka” to about 10 ka.' },
    { a: 's-ard-aviones', b: 'h-ard-sapiens', type: 'undermines', why: 'Pigmented, perforated shells at a Neanderthal-associated site about 115 ka show symbolic use of pigment without modern humans.' },
    { a: 's-ard-gorham', b: 'h-ard-sapiens', type: 'undermines', why: 'A deliberate engraving sealed under Neanderthal layers, though its attribution is debated.' },
    { a: 's-ard-standish', b: 's-ard-maltravieso', type: 'dates', why: 'Twenty-two crusts over stencils span the Holocene to the Middle Palaeolithic: the stencils were made over a very long time.' },
  ],

  /* ---------------------------- breakthroughs --------------------------- */
  breakthroughs: [
    {
      id: 'b-ard-crust',
      title: 'The date belongs to the crust',
      text: 'Uranium–thorium dates the calcite, not the paint. A crust over paint gives a minimum age; calcite under paint gives a maximum. Every number in the draft is really a statement about which layer lies on which.',
      when: ['d-ard-crust'],
      resolves: ['region-gallery'],
    },
    {
      id: 'b-ard-open',
      title: 'Crusts can leak',
      text: 'If uranium leaves the calcite after it forms, the date comes out too old. Ordered sub-samples are a test, not a proof. The oldest single dates are now open to doubt; the case needs cross-dating.',
      when: ['d-ard-open', 's-ard-pons|h-ard-error|supports', 's-ard-notebook|h-ard-error|undermines'],
      resolves: ['region-side-chamber'],
    },
    {
      id: 'b-ard-human',
      title: 'Hands, not water',
      text: 'The red was brought into the cave and applied at least twice, matching two clusters of dates. People marked the dome, and came back. Which people is a separate question.',
      when: ['s-ard-pitarch|h-ard-natural|undermines', 's-ard-pitarch|s-ard-curtains|corroborates'],
      resolves: ['region-dome'],
    },
    {
      id: 'b-ard-who',
      title: 'Attribution by elimination',
      text: 'If the oldest marks are genuinely more than 65,000 years old, Neanderthals are the only humans known in the region. But attribution by absence is only as strong as the map of presence, and that map keeps filling in.',
      when: ['d-ard-attrib', 's-ard-mandrin|s-ard-hoffmann2018|contradicts'],
      resolves: ['region-deep-galleries'],
    },
    {
      id: 'b-ard-many',
      title: 'Many hands, many times',
      text: 'Iberian caves were marked over tens of thousands of years, by more than one kind of human. Neanderthals could use pigment symbolically; whether they marked these walls depends on dates that are still being argued.',
      when: ['s-ard-standish|s-ard-maltravieso|dates', 's-ard-aviones|h-ard-sapiens|undermines'],
      resolves: ['region-floor'],
    },
  ],

  /* ----------------------------- deductions ----------------------------- */
  deductions: [
    {
      id: 'd-ard-crust',
      title: 'What the date dates',
      template: 'A uranium–thorium date tells you when {0} formed. Because it grew over {1}, it gives {2} for the mark.',
      blanks: [
        { accept: ['k-ard-crust'], category: 'thing' },
        { accept: ['k-ard-pigment'], category: 'thing' },
        { accept: ['k-ard-minimum'], category: 'quantity' },
      ],
      requires: ['s-ard-notebook'],
      solved: 'The laboratory dates calcite. Superposition does the rest: what lies beneath is older. That is why every published age here begins “more than”.',
    },
    {
      id: 'd-ard-open',
      title: 'How a crust could lie',
      template: 'If {0} leaches out of a crust after it forms, its date comes out {1}. One check is whether sub-samples {2}.',
      blanks: [
        { accept: ['k-ard-uranium'], category: 'thing' },
        { accept: ['k-ard-too-old'], category: 'quantity' },
        { accept: ['k-ard-older-inward'], category: 'action' },
      ],
      requires: ['s-ard-pons'],
      solved: 'Less parent uranium makes the thorium look like the product of a longer time. Ordered layers are a test the samples could fail, which is why both sides argue about them.',
    },
    {
      id: 'd-ard-attrib',
      title: 'Who could have been here',
      template: 'If marks dated more than {0} are genuine paint, they were most probably made by {1}, because {2} are not yet known in southern Iberia before {3}.',
      blanks: [
        { accept: ['k-ard-65ka'], category: 'time' },
        { accept: ['k-ard-neanderthals'], category: 'person' },
        { accept: ['k-ard-sapiens'], category: 'person' },
        { accept: ['k-ard-45ka'], category: 'time' },
      ],
      requires: ['s-ard-bajondillo', 's-ard-pitarch'],
      solved: 'A sound argument with two hinges: the date must be right, and the map of who was present must be complete enough. “Not yet known” is doing honest work in that sentence.',
    },
  ],

  /* ----------------------------- judgements ----------------------------- */
  judgements: [
    { id: 'j-ard-45', statement: 'Some red marks on the Ardales curtains were made more than 45,000 years ago.', accept: ['strong'], why: 'Several curtains, a crust sandwich at Curtain 6, and an independent pigment study agree. Open-system doubts remain, so strong rather than established.' },
    { id: 'j-ard-65', statement: 'Some red marks at Ardales are more than 65,000 years old.', accept: ['plausible'], why: 'One curtain carries this age, and the uranium-loss critique bears hardest on the oldest results. Plausible, awaiting cross-dating.' },
    { id: 'j-ard-human', statement: 'The red marks on the dome were made by people, not by natural staining.', accept: ['strong'], why: 'The pigment differs from the cave’s own colourants and was applied on at least two occasions.' },
    { id: 'j-ard-neanderthal', statement: 'Neanderthals made the oldest marks at Ardales.', accept: ['plausible'], why: 'It follows if the oldest dates hold and no modern humans were present. Both conditions are argued; Mandrin shows the map of presence can change.' },
    { id: 'j-ard-art', statement: 'The marks were made as art, in our sense of the word.', accept: ['uncertain'], why: 'The evidence shows deliberate marking of a chosen formation. What it meant to the makers, the evidence cannot say; even its analysts treat the dome, not the marks, as the symbol.' },
    { id: 'j-ard-incapable', statement: 'Neanderthals were incapable of symbolic behaviour.', accept: ['unsupported'], why: 'Painted, perforated shells at Cueva de los Aviones, about 115,000 years old, tell against it, whatever the curtains turn out to be.' },
  ],

  /* ------------------------------- seminar ------------------------------ */
  seminar: {
    id: 'sem-ard',
    title: 'Who held the brush?',
    question: 'Do the Iberian crust dates show that Neanderthals marked cave walls?',
    briefing: [
      'In 2018 crusts over red marks in three Spanish caves gave minimum ages over 64,800 years, older than any modern human then known in Europe.',
      'Practitioners and critics replied: uranium can leach, order is not proof, a century of finds points elsewhere. A pigment study then showed the Ardales red is paint, applied more than once.',
      'Take a position, then defend it against the Archive. You may change your mind; it counts in your favour when the evidence requires it.',
    ],
    positions: [
      { id: 'pos-ard-proven', text: 'Proven: the dates show Neanderthals were Europe’s first cave artists.', defensible: false, note: 'Minimum ages under open-system dispute cannot prove it, and “artists” assumes what the marks were.' },
      { id: 'pos-ard-probable', text: 'Probably: if the oldest minimum ages hold, only Neanderthals were there to make the marks.', defensible: true, note: 'A fair reading, as long as both hinges (the dates and the map of presence) are kept in view.' },
      { id: 'pos-ard-error', text: 'No: the oldest ages are inflated by uranium loss, and the marks belong to modern humans.', defensible: true, note: 'A real scholarly position, but it must still explain the ordered samples and a cluster at 45–49 ka that already predates the Aurignacian nearby.' },
      { id: 'pos-ard-calibrated', text: 'Some marks very probably predate modern humans in southern Iberia; the oldest ages are plausible but need cross-dating; “art” overstates what we know.', defensible: true, note: 'Confident where the evidence is plural, cautious where it rests on one sample.' },
    ],
    rounds: [
      {
        by: 'sato',
        objection: 'Before we argue about dates: how do you know the red is paint at all? Caves stain themselves red. There is a seam of it in the side wall.',
        responses: [
          { move: 'evidence', text: 'The pigment study: it differs in texture and composition from the cave’s own colourant, was brought in, and was applied at least twice.', quality: 2, reply: 'Good. That is archaeology, not hope. Notice it confirms people, not which people.' },
          { move: 'dismiss', text: 'It sits exactly where the crusts were sampled, in neat dots and streaks, and the dating team, who know this cave best, treated it as paint.', quality: 0, reply: 'Where the red sits is not what the red is, and the daters were not testing pigment. Give me an analysis.' },
          { move: 'concede', text: 'Fair. It may be natural staining, like the seam in the side wall, so until someone proves otherwise the dates tell us nothing.', quality: 1, reply: 'You folded too fast. Someone has tested this. Use the test.' },
        ],
      },
      {
        by: 'wren',
        evidence: 's-ard-pons',
        objection: 'At Nerja, crusts over rock art gave ages that rose as their uranium fell, the signature of uranium loss. The authors see the same pattern at Ardales, Maltravieso and La Pasiega. What survives of your position?',
        responses: [
          { move: 'qualify', text: 'Then the oldest single dates become plausible, not probable. The younger cluster and ordered sub-samples still need explaining; cross-dating is the test.', quality: 2, reply: 'That I can work with: confident where several lines agree, cautious where one sample carries the weight.', revise: 'pos-ard-calibrated' },
          { move: 'restate', text: 'The samples were measured in a leading laboratory, and the ages are over 64,800 years; a pattern found in some other cave cannot change a measurement.', quality: 0, reply: 'Saying the number again does not tell me how it was made. The objection is about the instrument, not the reading.' },
          { move: 'counterexample', text: 'Nerja is a different cave with different water; its uranium problem need not apply here, and these crusts were never resampled.', quality: 1, reply: 'Partly true. But they report the same pattern in these caves’ own data, so “different cave” is not enough.' },
        ],
      },
      {
        by: 'vance',
        objection: 'Here’s my number. Even the sceptics’ recalculation lands near 47,000. Modern humans reach Bajondillo only about 45,000 to 43,000 years ago. So Neanderthals either way. Done?',
        responses: [
          { move: 'distinguish', text: 'Absence depends on the map. Mandrin put a modern human in France near 54,000. At 47,000 the gap is too thin to lean on; at 65,000 it is wide.', quality: 2, reply: 'That’s fair. I was treating the arrival date as a wall, not a frontier. The big dates carry the argument; the small ones don’t.' },
          { move: 'concede', text: 'Yes: if even the sceptics’ lower figure predates Bajondillo, the attribution survives whichever date is right, so the dating dispute hardly matters.', quality: 1, reply: 'Generous of you, but you let me skate past Mandrin. I’d have caught you on it.' },
          { move: 'dismiss', text: 'No: dates describe calcite, not people, so no sum of dates can tell us who painted, and we should stop trying to attribute the marks.', quality: 0, reply: 'Dates cannot name a painter, but they can rule some out. Try again with the frontier in mind.' },
        ],
      },
      {
        by: 'sato',
        objection: 'One more. You keep saying “art”. The pigment team say the dome was the symbol and the paint only marks it. What exactly are you claiming?',
        responses: [
          { move: 'clarify', text: 'Deliberate marking of a chosen formation, repeated over time. Whether it was art, and what it meant, the evidence cannot say.', quality: 2, reply: 'Good. Claim the act, not the meaning. The meaning is not in the calcite.' },
          { move: 'restate', text: 'Painting on cave walls is what we mean by cave art, so calling it art is plain description, not interpretation.', quality: 0, reply: 'Then your definition is doing the archaeology for you.' },
          { move: 'evidence', text: 'The shells from Aviones show that Neanderthals made symbols with pigment, so these marks were surely art in the same symbolic sense.', quality: 1, reply: 'It shows they could make symbols. It does not tell you what these marks were.' },
        ],
      },
    ],
    synthesis: [
      'Dating: you kept the measured (calcite) apart from the inferred (paint, painter).',
      'Attribution: you treated “nobody else was here” as a claim about the map, which can change.',
      'Calibration: plural evidence earned confidence; single samples earned caution.',
    ],
    scholars: [
      { name: 'D. L. Hoffmann, C. D. Standish, M. García-Diez, P. B. Pettitt, J. Zilhão, A. W. G. Pike and others', work: 'U-Th dating of carbonate crusts reveals Neandertal origin of Iberian cave art', year: 2018, position: 'Minimum ages over 64.8 ka in three caves predate modern humans in Europe, implying Neanderthal authorship.' },
      { name: 'M. Aubert, A. Brumm and J. Huntley', work: 'Early dates for “Neanderthal cave art” may be wrong', year: 2018, position: 'Fellow U-series practitioners warn of open systems and ask for proof of human origin and stratigraphy.' },
      { name: 'L. Slimak, J. Fietzke, J.-M. Geneste and R. Ontañón', work: 'Comment on “U-Th dating of carbonate crusts reveals Neandertal origin of Iberian cave art”', year: 2018, position: 'Re-evaluated, the data better support about 47,000 years.' },
      { name: 'R. White and many co-authors', work: 'Still no archaeological evidence that Neanderthals created Iberian cave art', year: 2020, position: 'Overestimated ages were not addressed, and the claim contradicts a century of archaeological observation.' },
      { name: 'E. Pons-Branchu and colleagues', work: 'U-series dating at Nerja cave reveal open system. Questioning the Neanderthal origin of Spanish rock art', year: 2020, position: 'An inverse uranium–age pattern signals uranium mobility; dates should be cross-checked with radiocarbon and mineralogy.' },
      { name: 'A. Pitarch Martí, J. Zilhão, F. d’Errico and colleagues', work: 'The symbolic role of the underground world among Middle Paleolithic Neanderthals', year: 2021, position: 'The Ardales red is human-made pigment brought in and applied in at least two painting events; the dome itself was the symbol, and the paintings mark it.' },
    ],
  },

  /* ------------------------------- transfer ----------------------------- */
  transfer: {
    id: 't-ard',
    title: 'A pig on a wall in Sulawesi',
    source: {
      id: 's-ard-x-tedongnge',
      title: 'Warty pig, Leang Tedongnge',
      kind: 'image',
      authenticity: 'authentic-paraphrase',
      creator: 'Painter unknown; reported by A. Brumm, A. A. Oktaviana, B. Burhan and colleagues',
      date: 'Painted at least 45,500 years ago; reported January 2021',
      place: 'Leang Tedongnge, Maros-Pangkep karst, South Sulawesi, Indonesia',
      purpose: 'Unknown.',
      provenance: 'Found during surveys in 2017–18 in a limestone cave; dated and published in Science Advances 7 (3).',
      translation: 'Paraphrase of the published report.',
      text: 'A Sulawesi warty pig painted in red pigment, part of a panel with at least two other pigs. A small calcite growth that formed over part of the painting gave a uranium–series minimum age of 45,500 years. A second pig in another cave nearby is at least 32,000 years old. The authors called it the earliest known representational artwork.',
      probes: [
        { id: 'what', question: 'What exactly was dated?', answer: 'A small calcite growth over part of the painting, not the pigment. So: a minimum age, by the same logic as at Ardales.' },
        { id: 'since', question: 'Is it still the oldest?', answer: 'No. In 2024 a painted scene at Leang Karampuang, in the same region, was dated to at least 51,200 years. “Firsts” last only until someone dates the next wall.' },
      ],
      claims: ['c-ard-tedongnge', 'c-ard-karampuang'],
    },
    judgements: [
      { id: 'tj-ard-age', statement: 'The pig was painted at least 45,500 years ago.', accept: ['strong'], why: 'A minimum age from calcite over the paint, by the standard method; open-system checks still apply, as everywhere.' },
      { id: 'tj-ard-first', statement: 'This is the oldest figurative painting in the world.', accept: ['unsupported', 'uncertain'], why: 'A “first” depends on what has been dated. A Sulawesi scene dated in 2024 is older still.' },
      { id: 'tj-ard-painter', statement: 'Modern humans painted it.', accept: ['plausible'], why: 'Modern humans were probably in the region by then, but no bones or tools tie this painting to a particular kind of human.' },
    ],
    nextStep: [
      { text: 'Date more crusts over the same figure, in ordered sub-samples, and test for uranium loss.', best: true, feedback: 'Yes: replication and a closed-system test, the two things the Ardales debate taught you to ask for.' },
      { text: 'Radiocarbon-date the red pigment itself, which would probably give the painting’s age directly.', best: false, feedback: 'Red iron-oxide pigment contains no carbon to date. That is why crusts are used at all.' },
      { text: 'Compare the pig’s style with dated European animals to place it in a single sequence.', best: false, feedback: 'Style cannot carry a date across continents and tens of thousands of years.' },
      { text: 'Announce it as the oldest art now, and revise the claim if an older date appears.', best: false, feedback: 'Revision is healthy, but announcing a “first” from one minimum age is how Canons go wrong.' },
    ],
  },

  /* ------------------------------- epilogue ----------------------------- */
  epilogue: [
    { who: 'narrator', text: 'The gallery fills with colour, curtain by curtain. The painters’ alcove stays a sketch: a figure with a bag of red earth and no face.' },
    { who: 'vance', text: 'Filed. Before you, I’m afraid. I changed one word on your account: “painted” is now “probably marked”. It cost me a good opening line.' },
    { who: 'provost', text: 'Mr Vance’s chapter is with the committee. Clear, quick, and now carefully hedged. The Canon needs both of you.' },
    { who: 'sato', text: 'Next, a hill in Anatolia where the numbers and the trenches disagree. Bring boots. Vance, bring a calculator. You’ll both be partly right, which will annoy you both.' },
    { who: 'narrator', text: 'Under Halvorsen’s “Deep time resists a single story”, a second line in fresher ink: “But it rewards several careful ones.”' },
  ],

  apparatus: {
    established: [
      'Uranium–series dating measures when calcite formed; a crust over paint gives a minimum age.',
      'Hoffmann and colleagues (2018) reported minimum ages over 64.8 ka at La Pasiega, Maltravieso and Ardales.',
      'The Ardales red residues are human-made pigment applied on at least two occasions (Pitarch Martí and colleagues 2021).',
      'Neanderthal-associated people used pigment on perforated shells at Cueva de los Aviones about 115,000–120,000 years ago.',
    ],
    inferred: [
      'Neanderthal authorship of the oldest marks follows only if the dates hold and no modern humans were present.',
      'The two clusters of dates and the two episodes of pigment describe the same repeated visits.',
    ],
    disputed: [
      'Whether uranium loss inflated the oldest Iberian ages (Pons-Branchu and colleagues 2020; White and colleagues 2020; Hoffmann and colleagues 2019).',
      'Whether ordered sub-sample ages demonstrate a closed system.',
      'Whether the Gorham’s Cave engraving was made by Neanderthals.',
      'Whether the marks should be called art.',
    ],
    fictional: [
      'All six characters are imagined composites; the ochre-carrier is pure imagination and has no face by design.',
      'The sampler’s notebook and Vance’s Canon draft are composite teaching documents; the notebook’s sequence is illustrative.',
      'The Archive’s comparison wall, map and casts inside the cave are devices of the reconstruction.',
    ],
  },
};

export default q;
