import type { Age } from '../types';

export const age01: Age = {
  id: 'deep-past',
  num: 1,
  title: 'The Deep Past',
  subtitle: 'Origins, journeys and the first symbols',
  span: 'c. 300,000 – 12,000 years ago',
  focus: { lon: 21.2, lat: -34.4, label: 'Blombos Cave, Southern Cape' },
  scene: 'coast-cave',
  skill: 'chronology',

  intro: [
    { who: 'Minerva', text: 'Welcome, Apprentice, to the Archive of Ages. Every door here opens onto a memory of the world.' },
    { who: 'Minerva', text: 'I am Minerva. Hegel wrote that "the owl of Minerva spreads its wings only with the falling of the dusk." Understanding comes after events. That is the historian\'s condition.' },
    { who: 'Minerva', text: 'This first memory is a sea cave on the southern tip of Africa, around 75,000 years ago. Walk with the arrow keys. Press Z or Enter to speak with echoes and examine relics.' },
    { who: 'Minerva', text: 'The echoes you meet are imagined voices built from evidence. Part of your training is learning exactly where the evidence ends and the imagining begins.' },
  ],

  lesson: {
    title: 'Chronology & Deep Time',
    lines: [
      { who: 'Minerva', text: 'Every historian begins with one question: when? Without a secure date, a fact floats free of every other fact.' },
      { who: 'Minerva', text: 'For the deep past we count years "BP", Before Present. By convention the "present" is fixed at 1950 CE, the reference year of radiocarbon dating.' },
      { who: 'Minerva', text: 'For later periods we use BCE and CE. They number the same years as BC and AD without the theological label. There is no year zero: 1 BCE is followed directly by 1 CE.' },
      { who: 'Minerva', text: 'Feel the scale. If the 300,000 years of our species were a single day, farming would begin just after 11 pm, and writing would appear at about 11:35 pm.' },
      { who: 'Minerva', text: 'So most of the human story happened before writing. Calling it "prehistory" is a choice, and historians such as Daniel Lord Smail have argued it is a poor one.' },
      { who: 'Minerva', text: 'Your tools: stratigraphy (undisturbed lower layers are older), radiocarbon (to about 50,000 years), luminescence and uranium-series dating. Always ask: what exactly does this date measure?' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd1-ochre',
      name: 'Ochre-worker',
      role: 'Imagined echo · Blombos Cave · c. 75,000 BP',
      imagined: true,
      look: { skin: '#6b4026', robe: '#8a3b22', trim: '#d9a15b', hair: '#1c120c', hat: 'none', prop: 'staff' },
      lines: [
        { text: 'I grind red stone on a flat rock, then mix the powder with crushed bone and charcoal in the shell of an abalone.' },
        { text: 'These little shells from the estuary I pierce and string together. Worn day after day, they rub smooth in the same places.' },
        { text: 'And on this lump of ochre I scratch lines that cross, and cross again.' },
        { who: 'Minerva', text: 'All of this is attested at Blombos: an ochre-processing kit about 100,000 years old, and pierced Nassarius shell beads and engraved ochre around 75,000 years old.' },
        { who: 'Minerva', text: 'What the echo cannot tell us is what any of it meant. Beads and patterns suggest symbols shared between people. The meanings themselves are lost, and a careful historian says so.' },
      ],
      question: {
        id: 'd1-ochre-q',
        prompt: 'Which conclusion does the Blombos evidence best support?',
        options: [
          { text: 'Symbolic behaviour had appeared in Africa long before 50,000 years ago.', correct: true, feedback: 'Yes. Beads, engraved ochre and pigment kits push symbolic behaviour tens of thousands of years earlier than the European "Upper Palaeolithic".' },
          { text: 'The repeated cross-hatching on the ochre was an early script for writing down speech.', feedback: 'No. Repeated patterns are not writing. Writing encodes spoken language, and nothing here shows that. Writing appears only about 5,200 years ago.' },
          { text: 'Modern human behaviour began suddenly in Europe about 40,000 years ago, in the Upper Palaeolithic.', feedback: 'That was the older "Human Revolution" model. Blombos is one of the sites that undermined it.' },
          { text: 'The ochre was ground purely for decoration, to paint bodies and beads red.', feedback: 'We cannot say "purely". Ochre also has practical uses — tanning hides, hafting glues, sun protection. The evidence does not narrow it down so far.' },
        ],
        explanation: 'Match the strength of a claim to the strength of the evidence. Blombos supports early symbolic behaviour, not particular meanings.',
        skill: 'evidence',
      },
      unlocks: ['c-origins'],
      evidence: [
        { id: 'e1-ochre-kit', title: 'Ochre-processing kit', kind: 'artefact', origin: 'Blombos Cave, South Africa · c. 100,000 BP', text: 'Abalone shells used as containers for red ochre ground on stone and mixed with crushed bone and charcoal: a planned, multi-step recipe.', caveat: 'Shows planning and pigment use, not what the pigment meant to its makers.' },
        { id: 'e1-beads', title: 'Pierced shell beads', kind: 'artefact', origin: 'Blombos Cave, South Africa · c. 75,000 BP', text: 'Pierced Nassarius shells from the estuary, worn smooth where they rubbed on a string: personal ornaments.', caveat: 'Ornaments imply shared social meanings, but their exact meaning is unknowable.' },
      ],
    },
    {
      kind: 'source',
      id: 'd1-drawing',
      source: {
        title: 'Drawing on a silcrete flake',
        creator: 'Unknown Homo sapiens',
        date: 'c. 73,000 BP',
        origin: 'Blombos Cave, Southern Cape, South Africa',
        kind: 'Object — ochre-crayon lines on a stone flake under 4 cm long',
        isDescription: true,
        excerpt:
          'A small flake of silcrete carries a cross-hatched pattern drawn with a pointed piece of ochre: six roughly parallel lines crossed by three curved ones. Several of the lines run straight off the broken edges of the flake.',
        provenance:
          'Excavated from Middle Stone Age layers at Blombos Cave and published by Christopher Henshilwood and colleagues in Nature (2018). The layer was dated by optically stimulated luminescence (OSL).',
        context:
          'It is the oldest drawing yet identified anywhere. Engraved ochre pieces from the same cave carry similar cross-hatching. Microscopy and replication experiments showed the lines were applied deliberately with an ochre crayon.',
      },
      questions: [
        {
          id: 'd1-drawing-q1',
          prompt: 'Several lines stop abruptly at the broken edges. What is the most careful inference?',
          options: [
            { text: 'The flake is a fragment; the pattern probably once continued over a larger surface.', correct: true, feedback: 'Right — the excavators drew exactly this conclusion. The lines are truncated by later breakage.' },
            { text: 'The artist ran out of ochre mid-stroke, so each line ends where the crayon gave out.', feedback: 'Unlikely. The lines stop exactly at breaks in the stone, which points to a once-larger piece, not to a crayon running dry.' },
            { text: 'The lines are a tally, and the breaks mark the points where each count was finished.', feedback: 'Nothing supports a counting function, and the breaks are later damage to the stone, not part of the design.' },
            { text: 'They are accidental scratches left when the flake was used to cut meat or scrape hide.', feedback: 'Microscopy showed pigment applied with an ochre crayon, not cut marks or scratches from use.' },
          ],
          explanation: 'Physical features of an object — breaks, wear, residues — are evidence too. Read the object before you interpret it.',
          skill: 'evidence',
        },
        {
          id: 'd1-drawing-q2',
          prompt: 'The date comes from OSL dating of the layer. What does OSL actually measure?',
          options: [
            { text: 'How long ago the sediment grains were last exposed to sunlight — that is, buried.', correct: true, feedback: 'Exactly. The date belongs to the layer; the flake is dated by its association with that layer.' },
            { text: 'The age of the silcrete itself, from radioactive decay in the rock since it formed.', feedback: 'The rock formed millions of years ago. We want the human moment, so we date when the surrounding sediment was buried.' },
            { text: 'The moment the drawing was made, read directly from the ochre pigment on the flake.', feedback: 'No method dates these ochre lines directly. OSL dates the burial of the layer, and the flake is dated by lying in it.' },
            { text: 'How much carbon-14 is left in the ochre, compared with a fresh sample of pigment.', feedback: 'Ochre is a mineral pigment with no organic carbon, and 73,000 years is beyond radiocarbon\'s ~50,000-year range anyway.' },
          ],
          explanation: 'Every date answers a specific question. Know which event a method dates, and how that event relates to the thing you care about.',
          skill: 'chronology',
        },
        {
          id: 'd1-drawing-q3',
          prompt: '"73,000 BP" is roughly which calendar year?',
          options: [
            { text: 'About 71,050 BCE', correct: true, feedback: 'Yes: BP counts back from 1950 CE, so 73,000 − 1,950 = 71,050 BCE.' },
            { text: 'About 73,000 BCE', feedback: 'Close — but BP counts back from 1950 CE, not from year 1. Subtract 1,950. (At this scale the error bars are far larger than the difference.)' },
            { text: 'About 74,950 BCE', feedback: 'That adds 1,950 years instead of subtracting them.' },
            { text: 'It cannot be converted.', feedback: 'It can. BP is just a different starting point: 1950 CE.' },
          ],
          explanation: 'Converting BP to BCE: subtract 1,950. Precision matters less than knowing what is being counted — this date carries an uncertainty of several thousand years.',
          skill: 'chronology',
        },
      ],
      unlocks: ['c-dating'],
      evidence: [
        { id: 'e1-drawing', title: 'Cross-hatched drawing', kind: 'artefact', origin: 'Blombos Cave, South Africa · c. 73,000 BP', text: 'A pattern drawn with an ochre crayon on a stone flake — the oldest drawing yet found.', caveat: 'Dated by the layer it lay in (OSL), not directly; its meaning is unknown.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd1-genes',
      name: 'Ancient-DNA researcher',
      role: 'Imagined echo · A genetics laboratory · 2010s',
      imagined: true,
      look: { skin: '#e0b48f', robe: '#e8e4da', trim: '#4a7fa8', hair: '#5a3a22', hat: 'none', prop: 'tablet' },
      lines: [
        { text: 'Bones and stones were once our only archive. Since 2010 we can read ancient genomes too.' },
        { text: 'In 2010 we published a draft Neanderthal genome. People living outside Africa today carry roughly two per cent Neanderthal ancestry.' },
        { text: 'That same year a single finger bone from Denisova Cave in Siberia revealed a whole population we had never seen: the Denisovans. Many people in Oceania carry several per cent of their ancestry.' },
        { text: 'So our species did not simply replace everyone it met. There were encounters, and children.' },
        { who: 'Minerva', text: 'Genes trace ancestry. They do not carry language, belief or identity. And ancient-DNA sampling has been uneven — far more European skeletons than African ones — which shapes what we can know.' },
      ],
      question: {
        id: 'd1-genes-q',
        prompt: 'What does Neanderthal DNA in living people demonstrate?',
        options: [
          { text: 'Homo sapiens and Neanderthals had children together after sapiens spread out of Africa.', correct: true, feedback: 'Yes. Admixture is the most direct reading of the genetic evidence.' },
          { text: 'Neanderthals are the main ancestors of present-day Europeans, who descend from them locally.', feedback: 'No — about 2 per cent is not the main line. Most ancestry of living non-Africans traces to an African dispersal.' },
          { text: 'Humans evolved separately on each continent, from local archaic groups such as Neanderthals.', feedback: 'Strict multiregionalism is not supported. "Recent African origin with some interbreeding" fits the genetic evidence best.' },
          { text: 'Neanderthal language and customs were handed on to the sapiens groups who met them.', feedback: 'Genes are not culture. DNA tells us about ancestry, not language, customs or ideas.' },
        ],
        explanation: 'New kinds of evidence can force old debates to a new answer — here, neither pure replacement nor multiregional evolution, but something messier.',
        skill: 'evidence',
      },
      unlocks: ['c-other-humans'],
      evidence: [
        { id: 'e1-admixture', title: 'Neanderthal DNA in living people', kind: 'data', origin: 'Ancient-genome studies · from 2010', text: 'People living outside Africa today carry roughly 2% Neanderthal ancestry; many Oceanians also carry Denisovan ancestry.', caveat: 'Genes trace ancestry, not language, belief or identity, and ancient-DNA sampling is uneven: far more European skeletons than African.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd1-timeline',
      challenge: {
        type: 'timeline',
        title: 'Threads of Deep Time',
        prompt: 'Arrange these from earliest to latest.',
        events: [
          { label: 'Earliest known Homo sapiens fossils, Jebel Irhoud (Morocco)', year: -313000, when: 'c. 315,000 BP' },
          { label: 'Engraved ochre and shell beads at Blombos Cave (South Africa)', year: -73000, when: 'c. 75,000 BP' },
          { label: 'Narrative cave painting at Leang Karampuang (Sulawesi)', year: -49250, when: 'at least 51,200 BP' },
          { label: 'Paintings in Chauvet Cave (France)', year: -34000, when: 'c. 36,000 BP' },
          { label: 'Human footprints at White Sands (New Mexico)', year: -20000, when: 'c. 23,000–21,000 BP' },
          { label: 'The Younger Dryas cold snap begins', year: -10950, when: 'c. 12,900 BP' },
        ],
        explanation:
          'Notice the geography. The oldest evidence for our species and its symbols is African; the oldest dated figurative art is in Indonesia, not Europe; and people reached the Americas during the Ice Age. Chronology quietly overturns old assumptions.',
        skill: 'chronology',
      },
      unlocks: ['c-peopling'],
      evidence: [
        { id: 'e1-irhoud', title: 'Jebel Irhoud fossils', kind: 'site', origin: 'Jebel Irhoud, Morocco · c. 315,000 BP', text: 'The oldest fossils currently assigned to Homo sapiens, far from East Africa — pointing to an origin spread across Africa.', caveat: 'A few fossils from one site: "oldest currently assigned" means a new find or a re-dating could change the picture.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd1-voyager',
      name: 'Voyager',
      role: 'Imagined echo · Wallacea, island south-east Asia · c. 50,000 BP',
      imagined: true,
      look: { skin: '#5a3420', robe: '#6d5a3a', trim: '#c9b27a', hair: '#141010', hat: 'none', prop: 'spear' },
      lines: [
        { text: 'Even when the sea stood lowest, the great southern land lay across open water. We crossed from island to island on craft that carried whole families.' },
        { who: 'Minerva', text: 'With so much water locked in ice, sea level stood up to 120 metres lower. Australia and New Guinea were joined as one continent, Sahul — yet reaching it still meant a chain of sea crossings.' },
        { who: 'Minerva', text: 'When? Excavators at Madjedbebe in northern Australia argued for about 65,000 years ago. Others think around 50,000 is better secured. Either way, this is some of the earliest evidence of seafaring anywhere.' },
        { who: 'Minerva', text: 'Aboriginal Australians belong to one of the longest continuous cultural traditions on Earth. Their own histories, held in Country, story and song, are archives too — though not ones built to answer outsiders\' questions.' },
      ],
      question: {
        id: 'd1-voyager-q',
        prompt: 'Specialists disagree whether people reached Sahul ~65,000 or ~50,000 years ago. What should a historian do?',
        options: [
          { text: 'Report the range, explain what each date rests on, and avoid arguments that need one side to be right.', correct: true, feedback: 'Yes. Honest uncertainty is a strength. Build conclusions that survive either answer.' },
          { text: 'Adopt the older date, since the Madjedbebe excavators dug the site and know its layers best.', feedback: 'Excavators know a site best, but their dating is an argument others dispute. Weigh what each date rests on, not who proposed it.' },
          { text: 'Adopt the younger date throughout, because the more cautious figure is always the safer choice.', feedback: 'Reflexive caution is also a bias. Examine the arguments behind each date.' },
          { text: 'Leave the settling of Sahul out of the narrative altogether until the specialists reach agreement.', feedback: 'Historians must work with live debates; they cannot wait for perfect consensus.' },
        ],
        explanation: 'Chronologies have error bars and controversies. Mapping them honestly is part of the craft.',
        skill: 'chronology',
      },
      unlocks: ['c-ice'],
      evidence: [
        { id: 'e1-sahul', title: 'Seafaring to Sahul', kind: 'site', origin: 'Madjedbebe and other Australian sites · by at least 50,000 BP', text: 'Reaching Australia–New Guinea required a chain of open-sea crossings — planning, boats and cooperation.', caveat: 'The earliest date (c. 65,000 BP) is contested; c. 50,000 BP is widely accepted.' },
      ],
    },
    {
      kind: 'source',
      id: 'd1-sulawesi',
      source: {
        title: 'Painted scene at Leang Karampuang',
        creator: 'Unknown painters',
        date: 'at least 51,200 BP',
        origin: 'Maros-Pangkep karst, Sulawesi, Indonesia',
        kind: 'Object — red-pigment cave painting',
        isDescription: true,
        excerpt:
          'On a limestone wall, three small human-like figures appear to interact with a wild pig, painted in red pigment. Thin crusts of calcite — "cave popcorn" — have since grown over parts of the paint.',
        provenance:
          'Dated by laser-ablation uranium-series analysis of the calcite crust overlying the pigment; published by Adhi Agus Oktaviana, Maxime Aubert and colleagues in Nature (2024).',
        context:
          'Rock art in these caves was known to archaeologists from the 1950s but assumed to be relatively young. Only when uranium-series dating was applied (from 2014) did its great age emerge.',
      },
      questions: [
        {
          id: 'd1-sulawesi-q1',
          prompt: 'Why is 51,200 years a minimum age for the painting?',
          options: [
            { text: 'The calcite grew on top of the paint, so the paint must be older than the crust.', correct: true, feedback: 'Exactly — the law of superposition on a centimetre scale.' },
            { text: 'Uranium-series dating always underestimates ages, so the true date is likely to be higher.', feedback: 'It is the crust lying on top of the paint, not a quirk of the method, that makes this a minimum.' },
            { text: 'The red pigment itself was dated, and 51,200 is the lower end of its error bars.', feedback: 'The pigment was not dated; the calcite crust over it was. The minimum comes from that layering, not from error bars.' },
            { text: 'The limestone wall formed 51,200 years ago, so nothing could have been painted on it earlier.', feedback: 'That logic would give a maximum, not a minimum — and the limestone is far older than any painting on it.' },
          ],
          explanation: 'Minimum and maximum ages are different kinds of claims. "At least 51,200 years" does not mean "51,200 years".',
          skill: 'chronology',
        },
        {
          id: 'd1-sulawesi-q2',
          prompt: 'For a century, Ice Age Europe was called the "birthplace of art." What best explains why?',
          options: [
            { text: 'Archaeology began in Europe, so people looked there; the lack of finds elsewhere reflected research effort.', correct: true, feedback: 'Yes. The map of discoveries was a map of excavations and dating programmes, not of the past itself.' },
            { text: 'Ice Age Europe really did produce the world\'s first figurative art; Sulawesi has merely matched its age since.', feedback: 'No. Sulawesi\'s scene is at least 51,200 years old, older than any figurative art yet dated in Europe.' },
            { text: 'Outside Europe, the climate destroyed almost all Ice Age paintings before archaeologists could find them.', feedback: 'Many survive, in Sulawesi and elsewhere. They simply had not been dated until uranium-series work began in 2014.' },
            { text: 'Sulawesi\'s cave paintings were unknown to archaeologists until a Nature paper announced them in 2024.', feedback: 'They were known from the 1950s but assumed young. What was new, from 2014, was the uranium-series dating.' },
          ],
          explanation: 'Always ask how the evidence base was assembled. Who looked, where, with what tools — and what assumptions did they bring?',
          skill: 'evidence',
        },
      ],
      evidence: [
        { id: 'e1-karampuang', title: 'Narrative painting in Sulawesi', kind: 'artefact', origin: 'Leang Karampuang, Indonesia · at least 51,200 BP', text: 'Human-like figures and a pig painted in red: the oldest dated figurative scene, older than any figurative art yet dated in Europe.', caveat: 'A minimum age from calcite over the paint; the painting itself could be older.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd1-dig',
      challenge: {
        type: 'excavation',
        title: 'Dig a cave section',
        prompt: 'An imagined teaching section, built on how real cave sites are dated. Brush each layer from the top, then choose the method that can date what you find.',
        layers: [
          {
            name: 'Hearth layer',
            soil: '#5a4636',
            find: 'Charcoal and burnt bone from a hearth, with small stone tools',
            method: 'radiocarbon',
            why: 'Charcoal was once living wood: radiocarbon dates when the tree died, back to about 50,000 years. Beyond that, too little carbon-14 remains.',
            date: 'c. 31,000 BP (calibrated radiocarbon)',
          },
          {
            name: 'Flowstone floor',
            soil: '#c8b8a0',
            find: 'A sheet of calcite (flowstone) that grew over the deposits below and sealed them',
            method: 'uranium-series',
            why: 'Uranium-series dates when the calcite formed. Everything sealed beneath it must be older, so it gives a minimum age for the layers below.',
            date: 'c. 48,000 years ago: a minimum for everything beneath',
          },
          {
            name: 'Shell-bead sands',
            soil: '#c89c6a',
            find: 'Pierced shell beads in wind-blown sand',
            method: 'luminescence',
            why: 'Optically stimulated luminescence dates when the sand grains were last exposed to sunlight, that is, buried. The beads are dated by their place in the layer.',
            date: 'c. 75,000 years ago',
          },
          {
            name: 'Bone-rich silt',
            soil: '#7e6858',
            find: 'Animal bones with cut marks, but no charcoal, burnt stone or sealed sediment to date',
            method: 'stratigraphy',
            why: 'In this section nothing here suits the methods to hand. Its age is bracketed: younger than the layer beneath, older than the one above.',
            date: 'between c. 75,000 and c. 300,000 years ago',
          },
          {
            name: 'Burnt-flint layer',
            soil: '#5e5258',
            find: 'Flint tools burnt in ancient fires',
            method: 'luminescence',
            why: 'Heating resets a flint\'s luminescence clock, so thermoluminescence dates the last fire that burned it. Heated flints helped date the Jebel Irhoud fossils.',
            date: 'c. 300,000 years ago',
          },
          {
            name: 'Volcanic ash at the base',
            soil: '#a8a8b4',
            find: 'A band of volcanic ash (tuff) beneath the oldest human traces',
            method: 'argon-argon',
            why: 'Argon–argon dates when volcanic minerals cooled, over hundreds of thousands to millions of years. Beneath everything, it gives a maximum age for the sequence.',
            date: 'c. 500,000 years ago: a maximum for everything above',
          },
        ],
        explanation: 'Each method dates a different event: a death, a crust forming, a burial, a fire, an eruption. Only by stacking them, layer on layer, is a site anchored in time.',
        skill: 'chronology',
      },
    },
    {
      kind: 'challenge',
      id: 'd1-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining an old textbook',
        prompt: 'An old textbook of human origins testifies. Press each statement, then present the evidence that breaks it. Some statements hold up.',
        witness: 'An old textbook of human origins (imagined composite of 20th-century views)',
        witnessLook: { skin: '#e8c8a8', robe: '#4a3a2a', trim: '#b89a5a', hair: '#9a9a9a', hat: 'none', prop: 'book', elder: true },
        statements: [
          {
            text: 'Our species was born in a single cradle in East Africa.',
            contradicts: ['e1-irhoud'],
            press: 'A claim about place. Where have the oldest fossils of our species actually been found?',
            reveal: 'The oldest fossils currently assigned to Homo sapiens, c. 315,000 years old, come from Jebel Irhoud in Morocco, far from East Africa. They point to an origin spread across the continent.',
          },
          {
            text: 'In Africa our ancestors made stone tools, but they left no sign of symbolic thought.',
            contradicts: ['e1-beads', 'e1-drawing', 'e1-ochre-kit'],
            press: 'An argument from absence. Was nothing there, or had too few people looked? Ask for well-dated African finds.',
            reveal: 'Blombos Cave in South Africa holds pierced shell beads of c. 75,000 BP, a pattern drawn in ochre c. 73,000 BP and a planned pigment recipe c. 100,000 BP. Their meanings are lost, but the signs are there.',
          },
          {
            text: 'Europe\'s Ice Age caves hold paintings tens of thousands of years old, such as those at Chauvet in France.',
            press: 'This holds: Chauvet\'s paintings date to about 36,000 years ago. The question is not whether Europe\'s caves are old, but whether Europe was first, or simply where people looked first.',
          },
          {
            text: 'So the oldest pictures of people and animals were painted in Europe.',
            contradicts: ['e1-karampuang'],
            press: '"Oldest" is a claim about every place at once. Has figurative art elsewhere been dated, and by what method?',
            reveal: 'At Leang Karampuang in Sulawesi, human-like figures and a pig were painted at least 51,200 years ago, older than any figurative art yet dated in Europe. The map of "firsts" was a map of where people had looked.',
          },
          {
            text: 'At the height of the Ice Age so much water was locked in ice that the sea stood far lower than today.',
            press: 'This holds: sea level stood up to about 120 metres lower. But ask what the witness does with it next. Did a lower sea turn every crossing into a walk?',
          },
          {
            text: 'Ice Age hunters spread on foot; they lacked the boats and the planning to cross open sea.',
            contradicts: ['e1-sahul'],
            press: 'A claim about ability. Is there a land that could be reached only by water, even when the sea stood lowest?',
            reveal: 'Even when the sea stood lowest, reaching Sahul, the joined landmass of Australia and New Guinea, meant a chain of open-sea crossings, and people arrived by at least 50,000 years ago. That took boats, planning and cooperation.',
          },
          {
            text: 'Neanderthals were a dead end: they left no trace in anyone alive today.',
            contradicts: ['e1-admixture'],
            press: 'A claim about descent. Which kind of evidence could show whether those encounters left a mark in living people?',
            reveal: 'Ancient genomes show that people living outside Africa today carry roughly 2% Neanderthal ancestry. Our species met other humans and had children with them.',
          },
        ],
        explanation: 'An old textbook is dated evidence too: a snapshot of where people had dug and what they could date. Test each claim against well-dated finds, and say plainly where a claim survives the test.',
        skill: 'chronology',
      },
    },
    {
      kind: 'debate',
      id: 'd1-gate',
      title: 'The Revolution That Wasn\'t?',
      question: 'Did "modern" human behaviour appear suddenly around 50,000 years ago — or build up gradually in Africa?',
      briefing: [
        'In the 1980s and 1990s many scholars spoke of a "Human Revolution": around 50,000–40,000 years ago, art, ornaments and complex tools seemed to burst into view — in Europe\'s Upper Palaeolithic.',
        'Richard Klein suggested that a genetic change affecting the brain, around 50,000 years ago, might explain the leap and the spread out of Africa.',
        'In 2000 Sally McBrearty and Alison Brooks surveyed the African Middle Stone Age and declared "the revolution that wasn\'t": the ingredients of modern behaviour appear piecemeal, at different times and places across Africa.',
        'Sites such as Blombos and Pinnacle Point have since strengthened the gradual view. Many researchers now prefer to speak of "behavioural complexity" rather than a checklist of "modernity".',
      ],
      scholars: [
        { name: 'Paul Mellars & Chris Stringer (eds.)', work: 'The Human Revolution', year: 1989, position: 'Framed the origins of modern humans as a threshold, with the European Upper Palaeolithic transition as a key, abrupt event.' },
        { name: 'Richard G. Klein (with Blake Edgar)', work: 'The Dawn of Human Culture', year: 2002, position: 'A rapid behavioural shift c. 50,000 years ago, perhaps neurological, enabled the dispersal from Africa.' },
        { name: 'Sally McBrearty & Alison S. Brooks', work: '"The revolution that wasn\'t", Journal of Human Evolution', year: 2000, position: 'Modern behaviours accumulated gradually across the African Middle Stone Age; the European "revolution" reflects a Eurocentric record.' },
        { name: 'Christopher Henshilwood & Curtis Marean', work: '"The Origin of Modern Human Behavior", Current Anthropology', year: 2003, position: 'Trait-lists of "modernity" are flawed; define it through symbolically organised behaviour and test it against the record.' },
      ],
      questions: [
        {
          id: 'd1-gate-q1',
          prompt: 'Why did the "Human Revolution" model look convincing in the 1980s?',
          options: [
            { text: 'The best-studied record was European, where art appears abruptly as modern humans arrive.', correct: true, feedback: 'Exactly. A sudden appearance in one region can simply mean newcomers arrived carrying behaviours developed elsewhere.' },
            { text: 'African Middle Stone Age sites had been widely excavated and had yielded no beads, pigments or art.', feedback: 'The opposite: African sites were under-studied, and finds such as Blombos came later.' },
            { text: 'Geneticists had identified a brain mutation of about 50,000 years ago that explained the leap.', feedback: 'Klein suggested such a change, but no mutation has been demonstrated; it remained a hypothesis.' },
            { text: 'There was no archaeological evidence of any human activity from before 50,000 years ago.', feedback: 'There was evidence; it was thinner, less studied and less securely dated.' },
          ],
          explanation: 'A pattern in the evidence may be a pattern in the research.',
          skill: 'historiography',
        },
        {
          id: 'd1-gate-q2',
          prompt: 'Which evidence did most to damage the revolution model?',
          options: [
            { text: 'Well-dated African beads, pigments and engravings from long before 50,000 years ago.', correct: true, feedback: 'Yes. The model predicted their absence.' },
            { text: 'Spectacular paintings found in Chauvet Cave in France, dated to about 36,000 years ago.', feedback: 'More European art, made after 50,000 years ago, would if anything reinforce the old picture.' },
            { text: 'Radiocarbon dates showing that Europe\'s painted caves were older than 50,000 years.', feedback: 'No: dated European cave art, such as Chauvet at c. 36,000 BP, is younger than that, and radiocarbon barely reaches 50,000 years.' },
            { text: 'Proof that Neanderthals never made symbols, so symbolism was unique to our species.', feedback: 'No such proof exists. Some evidence suggests Neanderthals made symbolic objects too — another blow to a sapiens-only "revolution".' },
          ],
          explanation: 'Test models by their predictions. A model that forbids something is falsified when that something turns up.',
          skill: 'evidence',
        },
        {
          id: 'd1-gate-q3',
          prompt: 'What is the deeper historiographical lesson?',
          options: [
            { text: 'Where and how evidence is gathered shapes big narratives, so models need re-testing on under-studied regions.', correct: true, feedback: 'This is the heart of historiography: not just "what happened?" but "why did we come to believe this account?"' },
            { text: 'All interpretations of human origins are equally valid, since each generation simply rewrites the story.', feedback: 'No. Interpretations are judged by how well they account for the evidence. Some are better than others.' },
            { text: 'Behaviour was fully modern 300,000 years ago, so the very idea of a revolution was a simple error.', feedback: 'Overclaim: the gradual model says features accumulated piecemeal across Africa, and their tempo is still debated.' },
            { text: 'The newest theory is always right: the gradual model has replaced the revolution, and the case is closed.', feedback: 'Newer is not automatically truer. The gradual model is preferred because it explains more evidence — and it may itself be revised.' },
          ],
          explanation: 'Historiography is the history of how we know — and it is a tool for knowing better.',
          skill: 'historiography',
        },
      ],
      duel: [
        {
          scholar: 'Paul Mellars & Chris Stringer (eds.)',
          claim: 'The first pictures of animals and people were made in Europe\'s Ice Age caves. That is where the human revolution shows itself.',
          mode: 'rebut',
          accept: ['e1-karampuang'],
          win: 'A painted scene of figures and a pig in Sulawesi is at least 51,200 years old, older than any figurative art dated in Europe. "First pictures in Europe" was a map of where people had looked.',
          miss: 'You need a picture, not a pattern, that is older than Europe\'s caves and from somewhere else.',
        },
        {
          scholar: 'Richard G. Klein (with Blake Edgar)',
          claim: 'Before about 50,000 years ago our ancestors left no convincing sign of symbolic thought.',
          mode: 'rebut',
          accept: ['e1-beads', 'e1-drawing', 'e1-ochre-kit'],
          win: 'Blombos holds beads, a drawing and a pigment workshop tens of thousands of years older than 50,000 BP. The prediction fails on well-dated African evidence.',
          miss: 'Find a well-dated symbolic object from long before 50,000 years ago.',
        },
        {
          scholar: 'A sceptic',
          claim: 'When modern humans left Africa they simply replaced every other human population they met.',
          mode: 'rebut',
          accept: ['e1-admixture'],
          win: 'Living people carry Neanderthal and Denisovan ancestry. Our species met other humans and had children with them, so "simple replacement" cannot be the whole story.',
          miss: 'Which evidence shows that the encounters left a mark in us?',
        },
        {
          scholar: 'Sally McBrearty & Alison S. Brooks',
          claim: 'Homo sapiens is hundreds of thousands of years old: our species was African long before any "revolution".',
          mode: 'support',
          accept: ['e1-irhoud'],
          win: 'Fossils at Jebel Irhoud in Morocco, c. 315,000 years old, are the oldest assigned to Homo sapiens: the species was in Africa some 250,000 years before any "revolution".',
          miss: 'Support the claim with evidence for the age of the species itself.',
        },
      ],
      synthesis: [
        'Most specialists now favour a gradual, mosaic emergence of behavioural complexity in Africa, while still debating its tempo, the role of population size and social networks, and whether "modernity" is a useful category at all.',
        'You have just made the historian\'s central move: asking not only what happened, but how and why people came to believe a particular account of it.',
      ],
      unlocks: ['c-modernity', 'c-deep-time'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have crossed nearly 300,000 years. Remember: every one of those dates is an argument, built from layers, isotopes and doubt.' },
    { who: 'Minerva', text: 'Next, the ice retreats and the seas rise. In several places at once, people begin to live with plants and animals in a new way.' },
  ],

  codex: [
    {
      id: 'c-deep-time',
      title: 'Deep Time and the Historian\'s Calendar',
      body: [
        'Archaeologists count the deep past in years BP ("Before Present"), where the present is conventionally 1950 CE — the year radiocarbon laboratories adopted as their reference point. To convert, subtract 1,950: 12,000 BP is about 10,050 BCE.',
        'BCE/CE ("Before the Common Era"/"Common Era") number the same years as BC/AD. The Christian calendar was devised by Dionysius Exiguus in the 6th century; there is no year zero.',
        'The term "prehistoric" (introduced into English by Daniel Wilson in 1851) draws a line at writing. Daniel Lord Smail\'s On Deep History and the Brain (2008) argues that this line is an inheritance of older, biblically framed chronologies and that historians should take the whole human past as their subject.',
      ],
    },
    {
      id: 'c-dating',
      title: 'How the Deep Past Is Dated',
      body: [
        'Stratigraphy: in undisturbed deposits, lower layers are older (the law of superposition). It gives relative order, not years.',
        'Radiocarbon measures the decay of carbon-14 (half-life about 5,730 years) in once-living material. It reaches back to roughly 50,000 years and must be calibrated, because atmospheric carbon-14 has varied.',
        'Luminescence (OSL, TL) measures when mineral grains were last exposed to light or heat. Uranium-series dating measures the decay of uranium in calcite, giving minimum ages for paintings beneath crusts. Argon–argon dates volcanic layers millions of years old.',
        'Every method dates a specific event — a death, a burial, a crust forming — which must then be linked to the human action we care about. That link is always an argument.',
      ],
    },
    {
      id: 'c-origins',
      title: 'An African Origin',
      body: [
        'Fossils from Jebel Irhoud in Morocco, re-dated in 2017 to roughly 315,000 years ago, are the oldest currently assigned to Homo sapiens. Others come from Omo Kibish in Ethiopia (at least 230,000 years) and, more debatably, Florisbad in South Africa.',
        'Their spread across the continent suggests our species did not emerge in a single "cradle" but across a network of African populations that intermittently mixed — a model sometimes called "African multiregionalism".',
        'Genetic evidence points to a major dispersal out of Africa around 70,000–50,000 years ago, though earlier, smaller movements (for example into the Levant) also left traces.',
      ],
    },
    {
      id: 'c-other-humans',
      title: 'Other Humans',
      body: [
        'For most of our species\' existence we shared the planet with other humans: Neanderthals in western Eurasia, Denisovans in Asia, the small-bodied Homo floresiensis on Flores and Homo luzonensis in the Philippines.',
        'Ancient-DNA research, recognised by the 2022 Nobel Prize awarded to Svante Pääbo, shows interbreeding: living non-Africans carry about 2% Neanderthal ancestry, and many Oceanian populations carry several per cent Denisovan ancestry.',
        'Why the others disappeared — competition, climate, small populations, absorption — remains debated, and probably differed from place to place.',
      ],
    },
    {
      id: 'c-peopling',
      title: 'Peopling the Planet',
      body: [
        'By at least 50,000 years ago (perhaps 65,000) people had crossed open sea to reach Sahul. Modern humans were in Europe by about 45,000 years ago, and possibly earlier at sites such as Grotte Mandrin in France.',
        'The Americas were long thought to have been settled around 13,000 years ago by makers of "Clovis" points. Monte Verde in Chile pushed the date earlier, and footprints at White Sands, New Mexico, dated to about 23,000–21,000 years ago, suggest people were there during the height of the Ice Age.',
        'Each of these dates was fiercely contested. The pattern of the debates — new site, new method, old consensus defended, then revised — is a lesson in how knowledge changes.',
      ],
    },
    {
      id: 'c-ice',
      title: 'Ice, Sea and Climate',
      body: [
        'During the Last Glacial Maximum (about 26,000–19,000 years ago) ice sheets covered much of North America and northern Europe, and sea level stood around 120 metres below today\'s.',
        'Land bridges joined Siberia and Alaska (Beringia), Britain and the continent ("Doggerland"), and Australia and New Guinea (Sahul). Much of the coastline where people lived is now underwater — another gap in the record.',
        'Warming after 19,000 years ago was interrupted by the Younger Dryas cold snap (about 12,900–11,700 years ago). The relatively stable Holocene climate that followed is the stage on which farming emerged.',
      ],
    },
    {
      id: 'c-modernity',
      title: 'The Behavioural Modernity Debate',
      body: [
        'The "Human Revolution" model saw modern behaviour — art, ornaments, specialised tools, long-distance exchange — appear abruptly around 50,000–40,000 years ago, as documented in Europe.',
        'McBrearty and Brooks (2000) argued instead that these features accumulated gradually across Africa over hundreds of thousands of years. Later finds at Blombos, Pinnacle Point and elsewhere strengthened that view.',
        'The debate shows how a regional research bias can become a universal story — and how a field corrects itself when evidence from elsewhere is gathered and dated.',
      ],
    },
  ],

  cards: [
    { id: 'd1-k1', q: 'In "BP" dating, which year counts as the "present"?', a: '1950 CE — the reference year adopted for radiocarbon dating.' },
    { id: 'd1-k2', q: 'Convert 12,000 BP to the BCE calendar.', a: 'About 10,050 BCE (subtract 1,950).' },
    { id: 'd1-k3', q: 'Roughly how far back can radiocarbon dating reach?', a: 'About 50,000 years.' },
    { id: 'd1-k4', q: 'Which site has the oldest fossils currently assigned to Homo sapiens, and how old are they?', a: 'Jebel Irhoud, Morocco — about 300,000 (c. 315,000) years old.' },
    { id: 'd1-k5', q: 'Why does a uranium-series date on calcite over a painting give a minimum age?', a: 'The crust formed on top of the paint, so the painting must be at least as old as the crust.' },
    { id: 'd1-k6', q: 'What evidence makes Blombos Cave famous?', a: 'Engraved ochre, pierced shell beads and the oldest known drawing (c. 75,000–73,000 BP); an ochre kit c. 100,000 BP.' },
    { id: 'd1-k7', q: 'About what share of the ancestry of living non-Africans is Neanderthal?', a: 'Roughly 2%.' },
    { id: 'd1-k8', q: 'What did McBrearty and Brooks argue in "The revolution that wasn\'t" (2000)?', a: 'Modern behaviour built up gradually across the African Middle Stone Age, rather than appearing suddenly c. 50,000 years ago.' },
    { id: 'd1-k9', q: 'When was the Last Glacial Maximum, and how much lower was the sea?', a: 'About 26,000–19,000 years ago; sea level roughly 120 m lower than today.' },
    { id: 'd1-k10', q: 'What was Sahul?', a: 'The Ice Age continent joining Australia, New Guinea and Tasmania, reached only by sea crossings.' },
    { id: 'd1-k11', q: 'Why do the White Sands footprints matter?', a: 'Dated c. 23,000–21,000 BP, they suggest people were in the Americas during the Ice Age, long before "Clovis".' },
    { id: 'd1-k12', q: 'State the law of superposition.', a: 'In undisturbed deposits, lower layers are older than the layers above them.' },
  ],

  curiosities: [
    { id: 'q1-eggshells', title: 'Ostrich-egg canteens', text: 'At Diepkloof Rock Shelter in South Africa, people around 60,000 years ago engraved ostrich eggshells with repeated geometric patterns. The shells were probably water containers: decorated, everyday kit.' },
    { id: 'q1-lion-man', title: 'The Lion-Man', text: 'Carved from mammoth ivory about 40,000 years ago and found in the Hohlenstein-Stadel cave in Germany, a figure with a lion\'s head and a human body is one of the oldest known images of something that never existed.' },
    { id: 'q1-toba', title: 'The eruption that did not end us', text: 'The Toba super-eruption in Sumatra, about 74,000 years ago, was once blamed for nearly wiping out humanity. Evidence from Pinnacle Point in South Africa and Jwalapuram in India suggests people carried on through it.' },
  ],

  readings: [
    { author: 'Chris Stringer', title: 'Lone Survivors: How We Came to Be the Only Humans on Earth', year: 2012, level: 'start', note: 'A leading paleoanthropologist on African origins and our vanished relatives.' },
    { author: 'Rebecca Wragg Sykes', title: 'Kindred: Neanderthal Life, Love, Death and Art', year: 2020, level: 'start', note: 'The best-written modern synthesis on Neanderthals.' },
    { author: 'David Reich', title: 'Who We Are and How We Got Here', year: 2018, level: 'core', note: 'Ancient DNA and the "genomic revolution", from one of its pioneers.' },
    { author: 'David Christian', title: 'Maps of Time: An Introduction to Big History', year: 2004, level: 'core', note: 'Founding text of "Big History", placing humans in cosmic time.' },
    { author: 'Daniel Lord Smail', title: 'On Deep History and the Brain', year: 2008, level: 'deep', note: 'A historian\'s case against beginning history with writing.' },
    { author: 'Clive Gamble', title: 'Settling the Earth: The Archaeology of Deep Human History', year: 2013, level: 'deep', note: 'Archaeological synthesis of human dispersals.' },
    { author: 'Sally McBrearty & Alison S. Brooks', title: '"The revolution that wasn\'t", Journal of Human Evolution 39', year: 2000, level: 'deep', note: 'The article that reframed the behavioural modernity debate.' },
  ],
};
