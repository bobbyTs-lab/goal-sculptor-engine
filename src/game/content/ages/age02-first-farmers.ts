import type { Age } from '../types';

export const age02: Age = {
  id: 'first-farmers',
  num: 2,
  title: 'Seeds and Settlements',
  subtitle: 'Many roads to farming, and what it cost',
  span: 'c. 10,000 – 3500 BCE',
  focus: { lon: 38.92, lat: 37.22, label: 'Göbekli Tepe, south-eastern Anatolia' },
  scene: 'neolithic-hills',
  skill: 'evidence',

  intro: [
    { who: 'Minerva', text: 'The ice has gone and the seas have risen. In the hills above the Euphrates, Apprentice, people are raising carved stone pillars taller than three of you.' },
    { who: 'Minerva', text: 'In this memory farming begins — not once but many times, in many places, and slowly. There is still no writing. Every witness here is a seed, a bone, a wall or a strand of DNA.' },
    { who: 'Minerva', text: 'Your skill for this Age is evidence: learning what each kind of trace can, and cannot, tell us.' },
  ],

  lesson: {
    title: 'Evidence: Making Things Testify',
    lines: [
      { who: 'Minerva', text: 'Without writing, the past speaks through things: seeds, bones, buildings, residues and genes. The skill is matching each claim to evidence that can bear its weight.' },
      { who: 'Minerva', text: 'Step one: ask what survives and what does not. Charred grain lasts; taro and bananas rot. A blank on the map may be a gap in preservation, not in the past.' },
      { who: 'Minerva', text: 'Step two: ask what a find directly shows. A wheat ear that does not shatter shows domestication. It does not show who owned the field, or why it was sown.' },
      { who: 'Minerva', text: 'Step three: ask how representative it is. One cemetery, one house or one region cannot speak for a continent.' },
      { who: 'Minerva', text: 'Step four: grade your claim. "Shows", "suggests", "is consistent with" and "cannot tell" are different verdicts. Strong words need strong evidence.' },
      { who: 'Minerva', text: 'Step five: look for independent lines — plant remains, bones, isotopes, DNA — that converge. Agreement between different kinds of evidence is worth more than a pile of the same kind.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd2-harvester',
      name: 'Wild-grain harvester',
      role: 'Imagined echo · Upper Euphrates hills · c. 9500 BCE',
      imagined: true,
      look: { skin: '#a8754f', robe: '#9c8a6a', trim: '#5e4a32', hair: '#2a1c12', hat: 'none', prop: 'sickle' },
      lines: [
        { text: 'When the wild wheat and barley ripen on these slopes, we come with sickles: flint blades set in handles of bone or wood. You can tell an old sickle by the shine the stalks polish onto the stone.' },
        { text: 'We must be quick. Wild ears shatter when ripe and the grain falls to the ground. The ears that hold on longest are the ones that end up in our baskets.' },
        { text: 'We store the grain, grind it on stones and sow some of it again near the camp. Nobody here has decided to become a farmer.' },
        { who: 'Minerva', text: 'Harvesting, grinding and storing wild cereals are well attested here. Sowing harvested grain slowly favoured plants that did not shatter. In wheat and barley the change took a thousand years or more.' },
        { who: 'Minerva', text: 'What the echo cannot tell us is why. Population pressure, climate swings, feasting, ritual and convenience have all been proposed. The seeds record a change, not the reason for it.' },
      ],
      question: {
        id: 'd2-harvester-q',
        prompt: 'What do archaeobotanists look for to show that a cereal had become domesticated?',
        options: [
          { text: 'A tough rachis: ears that hold their grains until harvest instead of shattering.', correct: true, feedback: 'Yes. Wild ears break apart to scatter seed; domestic ears wait for the sickle. The scar where a grain broke off reveals which kind it was.' },
          { text: 'Grinding stones in a settlement, worn smooth by years of milling cereal grain into flour.', feedback: 'People ground wild grain long before domestication — at Ohalo II by the Sea of Galilee about 23,000 years ago. Grinding shows use, not domestication.' },
          { text: 'Large storage pits full of charred grain, showing harvests kept from one year to the next.', feedback: 'Storage shows planning and perhaps settled life, but wild grain can be stored too. It does not show that the plants themselves had changed.' },
          { text: 'Field systems with boundary walls, marking out plots that were sown and reaped each year.', feedback: 'Field systems this early are rare and hard to date, and wild stands can be tended without walls. The plant\'s own anatomy is the surest sign.' },
        ],
        explanation: 'Ask what a trace directly records. Domestication is a change in the plant, so the best evidence is in the plant itself.',
        skill: 'evidence',
      },
      unlocks: ['c2-domestication'],
      evidence: [
        { id: 'e2-rachis', title: 'Slowly changing cereal ears', kind: 'data', origin: 'South-west Asian sites · from c. 9500 BCE', text: 'Counts of charred remains, site by site, show non-shattering (tough-rachis) wheat and barley taking a thousand years or more to dominate cultivated fields.', caveat: 'Records a change in the plants, not why people sowed them: climate, feasting and population have all been proposed.' },
      ],
    },
    {
      kind: 'source',
      id: 'd2-gobekli',
      source: {
        title: 'Pillar 18, Enclosure D, Göbekli Tepe',
        creator: 'Unknown builders',
        date: 'Tenth millennium BCE (Pre-Pottery Neolithic A)',
        origin: 'Göbekli Tepe, near Şanlıurfa, south-eastern Türkiye',
        kind: 'Object — carved limestone T-shaped pillar, about 5.5 m tall',
        isDescription: true,
        excerpt:
          'A limestone pillar shaped like a capital T stands at the centre of a stone-walled circle. Carved arms run down its sides; long-fingered hands meet above a belt, from which hangs what looks like a fox pelt. The T-shaped top reads as a head without a face. Other pillars at the site are carved with foxes, boars, snakes, birds and scorpions.',
        provenance:
          'Excavated from 1995 by a German Archaeological Institute team led by Klaus Schmidt, with the Şanlıurfa Museum. Dated by radiocarbon on material from the enclosure fills and plasters. Listed as a UNESCO World Heritage Site in 2018.',
        context:
          'The builders lived before domesticated crops or animals appear in the site\'s remains: the bones are of wild gazelle, aurochs and boar, the plants mostly wild cereals. Schmidt called it a temple built by hunter-gatherers. Later fieldwork has found cisterns, house-like buildings and very large numbers of grinding stones.',
      },
      questions: [
        {
          id: 'd2-gobekli-q1',
          prompt: 'Schmidt argued that Göbekli Tepe was a ritual centre, not a place where people lived. Which finds have most weakened that view?',
          options: [
            { text: 'Later finds of rainwater cisterns, domestic-looking buildings and very large numbers of grinding tools.', correct: true, feedback: 'Yes. These suggest people lived and processed food there, at least for long periods. The monuments stand; the "sanctuary only" reading has been revised.' },
            { text: 'Domesticated wheat and sheep identified among the plant and animal remains found inside the stone enclosures.', feedback: 'No — the plant and animal remains are overwhelmingly wild. The revision concerns settlement, not domestication.' },
            { text: 'A carved inscription on one pillar that appears to describe the daily life of the community.', feedback: 'There is no writing at Göbekli Tepe. The symbols on the pillars have not been shown to encode language.' },
            { text: 'New radiocarbon dates that make the enclosures thousands of years younger than once thought.', feedback: 'The dates still place it in the tenth and ninth millennia BCE. The debate is about function, not age.' },
          ],
          explanation: 'An interpretation is only as strong as the sample behind it. When only a small part of a site has been dug, new trenches can overturn the story.',
          skill: 'evidence',
        },
        {
          id: 'd2-gobekli-q2',
          prompt: 'Does Göbekli Tepe prove that religion caused the invention of farming?',
          options: [
            { text: 'No. It shows monumental building here before domestic crops, and causation needs more than sequence.', correct: true, feedback: 'Right. "Before" is not "because". The site fits several theories — feasting, ritual, people gathering — and proves none on its own.' },
            { text: 'Yes: the monuments came first and farming followed, so the need to feed the builders must have driven it.', feedback: 'Following in time is not the same as being caused. Feeding builders is one hypothesis; climate and population were changing too.' },
            { text: 'No, because the builders were already full-time farmers, so farming came before the pillars.', feedback: 'The evidence points the other way: wild plants and animals dominate. The builders were not yet farmers in the full sense.' },
            { text: 'Yes, because the pillars depict gods of agriculture alongside the animals of the harvest.', feedback: 'Nothing identifies the figures as gods of farming. The animals carved are mostly wild and often dangerous — foxes, snakes, scorpions, vultures.' },
          ],
          explanation: 'Sequence is evidence about order, not cause. To argue cause you need a mechanism, and other cases that fit it.',
          skill: 'evidence',
        },
        {
          id: 'd2-gobekli-q3',
          prompt: 'Genetic studies of wild einkorn place domestic einkorn\'s closest wild relatives in the Karacadağ hills, in the same region as Göbekli Tepe. What is the most careful use of this?',
          options: [
            { text: 'It puts the site in a landscape where domestication happened, making a link possible but not proven.', correct: true, feedback: 'Yes. Proximity invites a hypothesis; it does not establish one.' },
            { text: 'It proves that the builders of Göbekli Tepe were the very people who first domesticated einkorn wheat.', feedback: 'Plant genetics points to a region, not to particular people or a particular site.' },
            { text: 'It shows that all the region\'s wheat and barley were domesticated at Göbekli Tepe itself.', feedback: 'Too precise. Emmer, barley and other crops have their own, often multiple, regions of origin.' },
            { text: 'It is irrelevant: the genes of living plants cannot tell us anything about the ancient past.', feedback: 'Genetics of living plants can locate likely areas of origin. Its limits are of resolution, not relevance.' },
          ],
          explanation: 'Two kinds of evidence can share a place without sharing a cause. Say exactly what each establishes before joining them.',
          skill: 'evidence',
        },
      ],
      unlocks: ['c2-gobekli'],
      evidence: [
        { id: 'e2-pillars', title: 'Carved pillars before farming', kind: 'site', origin: 'Göbekli Tepe, Türkiye · c. 9500–8000 BCE', text: 'Circles of carved T-shaped pillars, the largest about 5.5 m tall, raised by people whose food remains are of wild gazelle, aurochs and boar, and mostly wild cereals.', caveat: 'Shows monuments came before domestic crops here; sequence alone does not show that ritual caused farming.' },
        { id: 'e2-cisterns', title: 'Cisterns and grinding stones', kind: 'site', origin: 'Göbekli Tepe, Türkiye · c. 9500–8000 BCE', text: 'Later fieldwork found rainwater cisterns, house-like buildings and very large numbers of grinding tools, suggesting that people lived and processed food at the site.', caveat: 'Only a small part of the site has been dug, and each new trench has shifted the interpretation.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd2-kuk',
      name: 'Wetland gardener',
      role: 'Imagined echo · Kuk Swamp, Wahgi Valley, New Guinea highlands · c. 5000 BCE',
      imagined: true,
      look: { skin: '#4a2c1c', robe: '#6b5536', trim: '#c84b2c', hair: '#121010', hat: 'none', prop: 'staff' },
      lines: [
        { text: 'Up here in the highlands, about 1,500 metres above the sea, we heap mounds at the swamp edge so the roots do not drown. In them grow taro, bananas and yams.' },
        { text: 'We do not sow seeds. We plant cuttings, suckers and pieces of corm, so our gardens leave no heaps of charred grain for anyone to find.' },
        { text: 'People were clearing and tending plants at this swamp long before my time. Long after me, others will cut ditches to drain it.' },
        { who: 'Minerva', text: 'Excavations at Kuk found features of about 10,000 years ago, garden mounds of about 7,000–6,500 years ago and drainage ditches of about 4,000 years ago. Banana phytoliths and starch grains on tools reveal the plants.' },
        { who: 'Minerva', text: 'Highland New Guinea is one of the world\'s independent centres of agriculture. For decades it was missed: archaeologists trained on cereal farming were looking for seeds and sickles.' },
      ],
      question: {
        id: 'd2-kuk-q',
        prompt: 'Why was New Guinea long left off maps of early farming?',
        options: [
          { text: 'Its crops grow from cuttings and rot, leaving few seeds; finding them took starch and phytolith analysis.', correct: true, feedback: 'Yes. The gap was in preservation and method, not in the past. Microscopic plant traces filled it.' },
          { text: 'Farming reached New Guinea only later, with Austronesian-speaking voyagers sailing in from island Asia.', feedback: 'Austronesian speakers reached the region\'s coasts only about 3,500 years ago — millennia after the Kuk gardens.' },
          { text: 'The highlands were too isolated for people to develop farming without contact from outside.', feedback: 'This is an old prejudice dressed as geography. Isolation is not incapacity; Kuk shows highlanders developing their own farming.' },
          { text: 'The tropical highlands were almost empty of people in the early Holocene, so no one was there to farm.', feedback: 'People had lived in New Guinea for tens of thousands of years by then, as the previous Age showed.' },
        ],
        explanation: 'Absence of evidence often reflects what survives and what researchers look for. Ask what a method can detect before trusting a blank on the map.',
        skill: 'evidence',
      },
      unlocks: ['c2-centres'],
      evidence: [
        { id: 'e2-kuk', title: 'Gardens at Kuk Swamp', kind: 'site', origin: 'Kuk Swamp, New Guinea highlands · c. 10,000–4,000 years ago', text: 'Early features, garden mounds of c. 7,000–6,500 years ago and later drainage ditches, with banana phytoliths and starch grains on tools: an independent centre of farming.', caveat: 'Taro, bananas and yams leave few seeds; the record is microscopic, and blanks elsewhere may be gaps in preservation.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd2-match',
      challenge: {
        type: 'match',
        title: 'What Can This Trace Tell Us?',
        prompt: 'Match each piece of evidence to the question it can best answer.',
        pairs: [
          { left: 'Barley ears with a tough, non-shattering rachis (south-west Asia)', right: 'Whether a cereal had been domesticated' },
          { left: 'A slowly rising share of non-shattering rice over centuries (lower Yangzi)', right: 'How gradually domestication proceeded' },
          { left: 'Banana phytoliths and taro starch on stone tools (Kuk Swamp)', right: 'Farming of crops that leave few seeds' },
          { left: 'Genetic comparison of living maize and wild teosinte (Mexico)', right: 'Which wild plant, in which region, a crop came from' },
          { left: 'Ages and sexes of slaughtered goats (Ganj Dareh, Iran)', right: 'Herding before animals\' bodies changed shape' },
          { left: 'Milk fats absorbed into pottery (Takarkori rock shelter, Libya)', right: 'Dairying in the Green Sahara' },
          { left: 'Ancient genomes from Neolithic burials (Britain)', right: 'Migration and turnover of populations' },
        ],
        explanation:
          'Each method answers its own question: plant anatomy for domestication, microfossils for seedless crops, genetics for origins, bones for herding, residues for diet, genomes for ancestry. Strong arguments combine several.',
        skill: 'evidence',
      },
      unlocks: ['c2-herds'],
      evidence: [
        { id: 'e2-rice', title: 'Rice that changed slowly', kind: 'data', origin: 'Lower Yangzi, China · cultivation by c. 7000–6000 BCE', text: 'The share of non-shattering rice rose slowly over centuries: in a second, independent centre, a cereal was domesticated gradually.', caveat: 'Depends on sorting wild from domestic types among charred remains, and samples vary from site to site.' },
        { id: 'e2-milk', title: 'Milk fats in Saharan pots', kind: 'data', origin: 'Takarkori rock shelter, Libya · fifth millennium BCE', text: 'Milk fats absorbed into pottery show herders dairying in a then-green Sahara, before crops such as sorghum and pearl millet were domesticated in Africa.', caveat: 'Shows milk was processed, not whether adults drank it fresh; cheese and yoghurt contain less lactose.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd2-bioarch',
      name: 'Bioarchaeologist',
      role: 'Imagined echo · A skeletal laboratory · 2010s',
      imagined: true,
      look: { skin: '#c68e63', robe: '#e6e2d8', trim: '#3f7a5a', hair: '#1e1a18', hat: 'none', prop: 'tablet' },
      lines: [
        { text: 'Skeletons are archives. Where people took up farming we often see more tooth decay, more enamel defects from childhood stress, more signs of infection — and in some places, shorter stature.' },
        { text: 'Crowding, dependence on a few starchy crops, and living close to animals and their waste all carried costs.' },
        { text: 'Yet farming populations grew. Cemeteries hold more young people relative to adults, which implies more births. Jean-Pierre Bocquet-Appel called it the Neolithic demographic transition.' },
        { text: 'Ancient DNA adds another layer. Farming reached Europe largely with people of Anatolian and Aegean ancestry, from about 6500 BCE, who mixed with local hunter-gatherers.' },
        { who: 'Minerva', text: 'Note the shape of the claim: "often", "in some places". Health effects varied by region, period, sex and status. Some farming communities fared well; the bones do not tell one story.' },
        { who: 'Minerva', text: 'And DNA traces ancestry, not identity. It cannot say what these migrants called themselves, what they spoke, or how they saw the people they met.' },
      ],
      question: {
        id: 'd2-bioarch-q',
        prompt: 'Many early farmers were less healthy than their foraging neighbours, yet farming spread. How can both be true?',
        options: [
          { text: 'Farming supported more births, so populations grew even when individuals fared worse.', correct: true, feedback: 'Yes. Health and numbers are different measures. A way of life can spread by demographic weight, not because it makes people well.' },
          { text: 'Early kings and chiefs forced farmers to stay on the land, whatever the cost to their health.', feedback: 'There were no kings or states yet; they come thousands of years later. Coercion by rulers cannot explain the early spread.' },
          { text: 'The skeletal evidence must be wrong, since a way of life that harmed people could never spread.', feedback: 'The trend appears in many independent studies, though not everywhere. The better move is to explain the pattern, not dismiss it.' },
          { text: 'Foragers knowingly accepted worse health for their descendants in return for a secure food supply.', feedback: 'No one could foresee effects across many generations. Choices were local and incremental.' },
        ],
        explanation: 'When evidence seems to conflict, check whether it measures different things. Individual wellbeing and population size can move in opposite directions.',
        skill: 'evidence',
      },
      unlocks: ['c2-bodies'],
      evidence: [
        { id: 'e2-skeletons', title: 'The price in farmers\' bones', kind: 'scholarship', origin: 'Cohen & Armelagos (eds.), many regions · 1984', text: 'Skeletal studies from many regions found the shift to farming often accompanied by more tooth decay, enamel defects from childhood stress, infection and anaemia.', caveat: 'Widespread but not universal: effects varied by region, period, sex and status.' },
        { id: 'e2-births', title: 'Cemeteries full of the young', kind: 'data', origin: 'Early farmers\' cemeteries · Neolithic', text: 'Early farmers\' cemeteries hold more young people relative to adults, implying more births: Bocquet-Appel\'s "Neolithic demographic transition".', caveat: 'Ages at death are estimated from bones; the rise in births is inferred, not counted.' },
      ],
    },
    {
      kind: 'source',
      id: 'd2-catal',
      source: {
        title: 'A house at Çatalhöyük, with burials beneath its floor',
        creator: 'Unknown inhabitants',
        date: 'c. 7100–5950 BCE (occupation of the East Mound)',
        origin: 'Çatalhöyük, Konya Plain, central Türkiye',
        kind: 'Object — excavated mud-brick house and burials',
        isDescription: true,
        excerpt:
          'A mud-brick house — one main room with small storage rooms off it — entered by a ladder through the roof. Its walls were replastered again and again; on some, the horns of wild bulls are set in plaster. The dead lie buried beneath the raised platforms where the living sat and slept. Houses are packed wall to wall with no streets between them. Most are similar in size, and no building stands out as a palace.',
        provenance:
          'Excavated by James Mellaart in 1961–65, and again from 1993 to 2017 by an international project led by Ian Hodder. A major study of the skeletons, led by Clark Spencer Larsen, was published in 2019.',
        context:
          'At its height perhaps 3,500–8,000 people lived here, growing cereals and pulses and herding sheep and goats. Isotopes suggest men and women ate similar diets. Bones show tooth decay, infection and healed head injuries. Mellaart saw evidence of a Mother Goddess cult.',
      },
      questions: [
        {
          id: 'd2-catal-q1',
          prompt: 'Most houses are similar in size and no palace has been found. What is the most careful conclusion?',
          options: [
            { text: 'Differences of wealth and power were probably limited, or not shown in buildings; other kinds may leave no trace.', correct: true, feedback: 'Yes. House size measures one kind of difference, not every kind. The claim matches the evidence.' },
            { text: 'Çatalhöyük was a fully equal society, in which no person or household ever held more wealth or power than any other.', feedback: 'Too strong. Some houses held more burials and decoration, and roles by age or gender need not show in floor plans.' },
            { text: 'A ruling elite must have lived in a separate quarter of the town that excavators have not yet reached.', feedback: 'There is no evidence for this. An argument from absence should not invent what is missing.' },
            { text: 'House plans record domestic routines only, so they tell us nothing about wealth, rank or power.', feedback: 'Too sceptical. Architecture is real evidence of how people organised space; it simply cannot answer every question.' },
          ],
          explanation: 'Calibrate. "Consistent with", "suggests" and "proves" are different claims. Choose the one the evidence can bear.',
          skill: 'evidence',
        },
        {
          id: 'd2-catal-q2',
          prompt: 'In the early 1960s Mellaart found a clay figure of a large seated woman flanked by two big cats, and took it as proof of a Mother Goddess religion. What would a cautious archaeologist say?',
          options: [
            { text: 'One striking figure cannot prove a religion; most figurines found since are animals or schematic forms.', correct: true, feedback: 'Right. Hodder\'s team recovered many figurines, few clearly female. The goddess reading rested on a handful of vivid pieces.' },
            { text: 'The seated woman enthroned between two great cats proves that women held real political power at Çatalhöyük.', feedback: 'Images do not map neatly onto power. A powerful female image could coexist with many kinds of social order.' },
            { text: 'It was most likely a child\'s toy or doll, so it has no bearing on what the townspeople believed.', feedback: 'Just as unsupported. Its meaning is uncertain — and "uncertain" is not "meaningless".' },
            { text: 'Mellaart must be right, because as excavator he saw the figure in its original context in the house.', feedback: 'Excavators know contexts best, but their interpretations are arguments, open to testing like any other.' },
          ],
          explanation: 'Separate the object from the story told about it. Ask how many cases support a pattern, and what else could explain them.',
          skill: 'evidence',
        },
        {
          id: 'd2-catal-q3',
          prompt: 'Göbekli Tepe has monuments but little sign of farming; Çatalhöyük has farming but no monuments. Read together, what do they suggest?',
          options: [
            { text: 'There was no single package: monuments, settled life and farming did not arrive together or in a fixed order.', correct: true, feedback: 'Yes. Side by side, the two sites dissolve the idea of a "Neolithic package" arriving all at once.' },
            { text: 'Taking up farming left people no time or surplus for monuments, so building stopped once crops arrived.', feedback: 'Many farming societies built monuments — think of later megaliths. The contrast reflects different choices, not a lack of time or surplus.' },
            { text: 'Çatalhöyük must be the older of the two, because settled farming villages always came before monument-building.', feedback: 'No: Göbekli Tepe began around 9500 BCE, Çatalhöyük about 7100 BCE, some 2,400 years later.' },
            { text: 'Only one of the two can be typical of the Neolithic; the other must be an exception we should set aside.', feedback: 'Neither is "typical" — that is the point. Exceptional sites test generalisations rather than confirm them.' },
          ],
          explanation: 'Read sources against each other. Two sites that break a rule in opposite ways are strong evidence that the rule was too simple.',
          skill: 'evidence',
        },
      ],
      unlocks: ['c2-catal'],
      evidence: [
        { id: 'e2-catal-houses', title: 'Houses alike, no palace', kind: 'site', origin: 'Çatalhöyük, Türkiye · c. 7100–5950 BCE', text: 'In a town of perhaps 3,500–8,000 farmers and herders, most houses were of similar size, no building stands out as a palace, and isotopes suggest men and women ate similar diets.', caveat: 'Some houses held more burials and decoration, and roles by age or gender need not show in floor plans.' },
        { id: 'e2-catal-bones', title: 'Wounds and infection', kind: 'data', origin: 'Çatalhöyük, Türkiye · skeletal study published 2019', text: 'Skeletons from the crowded town, its houses packed wall to wall, show tooth decay, infection and many healed head injuries.', caveat: 'One town cannot speak for the whole Neolithic, and healed wounds do not say who struck whom, or why.' },
      ],
    },
    {
      kind: 'seminar',
      id: 'd2-seminar',
      title: 'A Counterfeit Paradise?',
      region: 'Amazonia',
      question: 'Did poor soils keep Amazonia thinly peopled and its cultures simple, or did people cultivate and reshape the forest from early on?',
      briefing: [
        'In Amazonia: Man and Culture in a Counterfeit Paradise (1971), Betty Meggers argued that the forest\'s lushness deceived. Its leached soils capped farming, so societies stayed small and simple. Where complex cultures did appear, such as the mound-builders of Marajó Island, she and Clifford Evans had judged them migrants from the west who declined in the forest.',
        'Evidence from this Age has worn that ceiling down. Anna Roosevelt\'s team dated pottery at Taperinha, a shell midden on the lower Amazon, to c. 8,000–7,000 years ago, among the oldest in the Americas. On forest islands in Bolivia\'s Llanos de Moxos, plant microfossils show squash and manioc grown by c. 10,250 years ago and maize by c. 6,850. Clement and colleagues (2015) list at least 83 native species domesticated to some degree by 1492.',
        'Much of the strongest evidence is later. Fertile dark earths (terra preta), formed around old settlements, mostly date from the last 2,500 years. Marajoara mounds flourished in roughly the first millennium CE and after, and the linked Upper Xingu villages that Michael Heckenberger mapped with Kuikuro colleagues date c. 1250–1650 CE. Carlos Fausto and Eduardo Neves ask whether the Old World idea of a Neolithic fits Amazonia at all.',
      ],
      scholars: [
        { name: 'Betty J. Meggers', work: 'Amazonia: Man and Culture in a Counterfeit Paradise', year: 1971, position: 'Environmental limitation: nutrient-poor soils set a ceiling on farming, population and social complexity, so Amazonian societies stayed small, and complex cultures there were intrusions that declined.' },
        { name: 'Anna C. Roosevelt and colleagues', work: '"Eighth Millennium Pottery from a Prehistoric Shell Midden in the Brazilian Amazon", Science', year: 1991, position: 'Fishing and foraging people at Taperinha made pottery c. 8,000–7,000 years ago, among the oldest in the Americas. Roosevelt also argued that Marajoara\'s mound-builders were a local, not an Andean, development.' },
        { name: 'Michael J. Heckenberger', work: 'The Ecology of Power: Culture, Place, and Personhood in the Southern Amazon, A.D. 1000–2000', year: 2005, position: 'In the Upper Xingu, with Kuikuro collaborators, he traced plazas, roads, ditches and managed forest around linked villages: a built landscape, not a pristine wilderness.' },
        { name: 'Carlos Fausto & Eduardo G. Neves', work: '"Was there ever a Neolithic in the Neotropics? Plant familiarisation and biodiversity in the Amazon", Antiquity', year: 2018, position: 'Amazonia was an early, independent centre of domestication, yet full reliance on farming came late; the "familiarisation" of many plants fits better than an Old World-style Neolithic.' },
      ],
      questions: [
        {
          id: 'd2-seminar-q1',
          prompt: 'Why did Meggers and Evans treat the mound-builders of Marajó as migrants who declined?',
          options: [
            { text: 'Their model held that the forest could not sustain complex society, so complex cultures found there had to come from outside.', correct: true, feedback: 'Yes. The conclusion followed from the premise. Roosevelt\'s later work made Marajoara a local development, turning the case against the model.' },
            { text: 'Andean writing on Marajoara pottery showed that the builders had come down the Amazon from the highland kingdoms of the west.', feedback: 'No Andean writing exists on Marajoara pottery. The argument came from environmental theory, not from inscriptions.' },
            { text: 'The island\'s floodplain soils were among the richest in South America, which they argued had probably drawn in newcomers.', feedback: 'That reverses their premise. Meggers stressed how poor Amazonian soils were; that is why complexity seemed to need an outside origin.' },
            { text: 'Roosevelt\'s dates showed Marajoara was younger than related Andean cultures, so influence probably flowed down from the west.', feedback: 'The reverse: Roosevelt argued for a local origin. And Meggers and Evans had made their case decades before her work.' },
          ],
          explanation: 'A theory can decide in advance what the evidence must mean. When a model explains away every exception, test the premise, not the exceptions.',
          skill: 'historiography',
        },
        {
          id: 'd2-seminar-q2',
          prompt: 'A student cites terra preta as proof that Amazonians were enriching their soils by 5000 BCE. What is the best correction?',
          options: [
            { text: 'Most dark earths formed within the last 2,500 years; for this Age the case rests on early crops, pottery and forest islands.', correct: true, feedback: 'Yes. Dark earths are strong evidence against Meggers, but for later periods. Match each piece of evidence to the time it can speak for.' },
            { text: 'None is needed: dark earths began with the first farmers some 10,000 years ago and spread steadily across the basin from then on.', feedback: 'No. Most dark earths are far later, from the last 2,500 years. Early cultivation in this Age is shown by plant microfossils instead.' },
            { text: 'Dark earths formed after Europeans arrived, from the ash of villages burnt in the conquest, so they postdate every Indigenous society.', feedback: 'No. They formed around Indigenous settlements long before 1492. They are later than this Age, not later than Indigenous history.' },
            { text: 'Dark earths cannot be dated, so they may be placed in whichever period best suits the argument being made about Amazonia.', feedback: 'They can be dated, for example by radiocarbon on charcoal within them, which is how we know most are later than this Age.' },
          ],
          explanation: 'Strong evidence for one period is not evidence for another. Before citing a find, check that its date matches the claim it is asked to support.',
          skill: 'evidence',
        },
        {
          id: 'd2-seminar-q3',
          prompt: 'What do Fausto and Neves mean by asking whether there was ever a Neolithic in Amazonia?',
          options: [
            { text: 'That Amazonians domesticated plants early but relied on farming late, so a sequence built on south-west Asia is the wrong yardstick.', correct: true, feedback: 'Yes. Domestication and dependence on farming need not arrive together. Judged by the Fertile Crescent, Amazonia only looks "incomplete".' },
            { text: 'That Amazonia domesticated no plants of its own and took all its crops ready-made from the Andes and from Mesoamerica.', feedback: 'No. They treat Amazonia as an independent centre of domestication: squash and manioc were grown in the Llanos de Moxos by c. 10,250 years ago.' },
            { text: 'That Meggers was largely right: lacking a Neolithic Revolution, Amazonian societies stayed simple until European contact.', feedback: 'No. Questioning the Neolithic label is not a return to Meggers. Later Xingu villages and Marajoara mounds show complex, built landscapes.' },
            { text: 'That farming reached Amazonia late, after about 1000 CE, so the region mostly falls outside the story of early agriculture.', feedback: 'No. Squash and manioc were grown in the Llanos de Moxos by c. 10,250 years ago. The point is the long gap before full reliance on farming.' },
          ],
          explanation: 'Categories built on one region can distort others. Ask whether a period label describes the evidence, or measures it against someone else\'s path.',
          skill: 'comparison',
        },
      ],
      synthesis: [
        'Meggers\'s strict ceiling has few defenders now. Early crops, early pottery and forest islands show people cultivating and reshaping parts of Amazonia from the early Holocene, and the later dark earths, mounds and Xingu villages show dense, built landscapes. Some now count south-western Amazonia among the world\'s early centres of plant domestication.',
        'How far the forest was transformed is still open. McMichael, Piperno, Bush and colleagues (2012) found little charcoal and few signs of crops in most soil cores from forests between the rivers of western Amazonia, and they contested Clement and colleagues\' picture of a domesticated Amazonia. Human impact was probably patchy, heaviest along rivers and bluffs. Population estimates, up to Neves\'s 8–10 million, remain disputed.',
      ],
      evidence: [
        { id: 'e2-moxos', title: 'Early crops in the Llanos de Moxos', kind: 'site', origin: 'Llanos de Moxos, Bolivian Amazon · c. 10,250–6,850 years ago', text: 'Plant microfossils (phytoliths) from forest islands in a seasonally flooded savanna show squash and manioc grown by c. 10,250 years ago and maize by c. 6,850: early cultivation in Amazonia.', caveat: 'Phytoliths name plants but cannot always show domestic forms, and only a few dozen of thousands of forest islands were sampled.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd2-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining an old prehistory',
        prompt: 'An old popular prehistory testifies about the coming of farming. Press each statement, then present the evidence that breaks it. Some statements hold up.',
        witness: 'An old popular prehistory (imagined composite of early 20th-century views)',
        witnessLook: { skin: '#e6c09a', robe: '#3a4a3a', trim: '#c0a060', hair: '#6a5a4a', hat: 'none', prop: 'book', elder: true },
        statements: [
          {
            text: 'South-west Asia was one of the first homes of farming: wheat, barley, sheep and goats were domesticated there.',
            press: 'This holds: wheat, barley, lentils, peas and flax, then sheep, goats, cattle and pigs, were domesticated there. Watch for the step from "one of the first" to "the only".',
          },
          {
            text: 'From there farming spread to every other land; no other people invented it for themselves.',
            contradicts: ['e2-kuk', 'e2-rice', 'e2-milk'],
            press: 'A single-origin story. Are there places where people domesticated their own local plants, and how would we detect them?',
            reveal: 'The New Guinea highlands and the lower Yangzi were independent centres of farming, and in Africa crops such as sorghum and pearl millet were domesticated too. Farming began many times, in many places.',
          },
          {
            text: 'Once people sowed wild cereals, domesticated forms followed within a few generations.',
            contradicts: ['e2-rachis', 'e2-rice'],
            press: 'A claim about tempo. Which evidence measures how fast the plants themselves changed?',
            reveal: 'In south-west Asia non-shattering wheat and barley took a thousand years or more to dominate cultivated fields, and in the lower Yangzi the share of domestic rice rose slowly over centuries.',
          },
          {
            text: 'Hunter-gatherers were always on the move: only farmers could settle in one place or raise monuments.',
            contradicts: ['e2-pillars', 'e2-cisterns'],
            press: 'A rule about what foragers could not do. Is there a site where monuments or settled life came before domestic crops?',
            reveal: 'At Göbekli Tepe, carved pillars up to 5.5 m tall were raised by people whose food remains are wild gazelle, aurochs, boar and mostly wild cereals; cisterns, house-like buildings and grinding tools suggest they lived there.',
          },
          {
            text: 'Farming made people healthier and better fed than the foragers before them.',
            contradicts: ['e2-skeletons', 'e2-catal-bones'],
            press: 'A claim about wellbeing. Bodies are archives: what do the skeletons of early farmers show?',
            reveal: 'Skeletal studies from many regions found farming often brought more tooth decay, enamel defects from childhood stress, infection and anaemia, and Çatalhöyük\'s skeletons show decay and infection too. Widespread, though not universal.',
          },
          {
            text: 'Farming populations grew: early farmers had more children, and in time there were far more people.',
            press: 'This holds: early farmers\' cemeteries hold more young people relative to adults, implying more births. Note "implying": births are inferred from bones, not counted. And more people does not mean healthier people.',
          },
          {
            text: 'Wherever people farmed, rulers soon rose above them, and farming towns were built around a chief\'s palace.',
            contradicts: ['e2-catal-houses'],
            press: '"Wherever" invites a test case. Is there a large farming town with little sign of rank?',
            reveal: 'Çatalhöyük housed perhaps 3,500–8,000 farmers and herders, yet most houses were of similar size and no building stands out as a palace. One town is one case, but one case is enough to break "wherever".',
          },
        ],
        explanation: 'An old prehistory records the evidence its authors had. Test each claim against a trace that can bear its weight: one well-studied site can break an "only" or a "wherever", while a claim the bones support still stands.',
        skill: 'evidence',
      },
    },
    {
      kind: 'debate',
      id: 'd2-gate',
      title: 'A Revolution in Slow Motion?',
      question: 'Was the coming of farming a "revolution", a slow drift, or a set of choices that could be reversed?',
      briefing: [
        'In 1936 V. Gordon Childe\'s Man Makes Himself popularised a name for the change: the "Neolithic Revolution". Farming, villages, pottery and polished tools seemed to arrive together, setting humanity on the road to cities.',
        'Bioarchaeologists then began to count the costs. In 1987 Jared Diamond called agriculture "the worst mistake in the history of the human race", drawing on skeletal studies of early farmers\' poorer health.',
        'Archaeobotanists found domestication was slow: wild cereals were cultivated for centuries, even millennia, before domestic forms dominated. James C. Scott (2017) stressed the long gap between the first crops and the first states.',
        'David Graeber and David Wengrow (2021) went further: people "played" at farming, took it up and dropped it, and chose their social arrangements consciously. Critics replied that they underplayed the pressures of population and competition.',
      ],
      scholars: [
        { name: 'V. Gordon Childe', work: 'Man Makes Himself', year: 1936, position: 'Farming was a "Neolithic Revolution", comparable to the Industrial Revolution: a decisive economic shift that produced surplus, population growth and the preconditions for cities.' },
        { name: 'Jared Diamond', work: '"The Worst Mistake in the History of the Human Race", Discover', year: 1987, position: 'Agriculture brought inequality, disease, poorer diets and harder work; on the evidence of skeletons, most people were worse off than foragers.' },
        { name: 'James C. Scott', work: 'Against the Grain: A Deep History of the Earliest States', year: 2017, position: 'Settled life and cultivation long predated states; people avoided full dependence on grain for millennia, and early states later had to coerce them into it.' },
        { name: 'David Graeber & David Wengrow', work: 'The Dawn of Everything: A New History of Humanity', year: 2021, position: 'Farming took some three thousand years to emerge in the Fertile Crescent and was often adopted, mixed and abandoned; people experimented consciously with social forms.' },
        { name: 'Walter Scheidel', work: '"Resetting History\'s Dial?", a critique of The Dawn of Everything, Cliodynamics', year: 2022, position: 'Sceptical: the book showcases exceptional cases but underrates how strongly scale, farming and competition pushed societies towards hierarchy.' },
      ],
      questions: [
        {
          id: 'd2-gate-q1',
          prompt: 'Why did "revolution" seem the right word to Childe in the 1930s?',
          options: [
            { text: 'The evidence then available was coarsely dated, so farming, villages and pottery seemed to appear together.', correct: true, feedback: 'Yes. Before radiocarbon dating (first applied in 1949), centuries of change could collapse into a single "moment" in the record.' },
            { text: 'Early radiocarbon dates showed farming, villages and pottery spreading across the Near East within a century.', feedback: 'Radiocarbon dating was developed only from 1949, after Childe had coined his phrase.' },
            { text: 'He saw farming as a disastrous break with a healthier foraging past, a "mistake" that later ages had to undo.', feedback: 'The reverse: Childe saw farming as progress towards civilisation. The pessimistic reading came later, with Diamond.' },
            { text: 'Ancient texts written by the first farmers described the change as sudden and dramatic.', feedback: 'There are no texts from the period; writing appears thousands of years later.' },
          ],
          explanation: 'The resolution of the evidence shapes the story. Coarse dating makes gradual processes look like revolutions.',
          skill: 'historiography',
        },
        {
          id: 'd2-gate-q2',
          prompt: 'Which evidence did most to undermine the idea of a quick revolution?',
          options: [
            { text: 'Plant remains showing non-shattering cereals took a thousand years or more to dominate cultivated fields.', correct: true, feedback: 'Yes. Counting wild and domestic types, site by site and layer by layer, revealed the slow tempo of domestication.' },
            { text: 'Skeletal evidence of more tooth decay, infection and childhood stress among the earliest farmers.', feedback: 'That evidence bears on whether farming was good for people, not on how fast it happened. Keep the two debates apart.' },
            { text: 'The monuments of Göbekli Tepe, raised by people who still ate wild gazelle, aurochs and cereals.', feedback: 'Göbekli Tepe challenges the order of events (monuments before farming), not directly the speed of domestication.' },
            { text: 'Evidence that farming began independently in several regions, from the Yangzi to the New Guinea highlands.', feedback: 'Multiple origins challenge a single-centre story, but each centre could in principle still have changed quickly.' },
          ],
          explanation: 'Match evidence to the specific question. Tempo, order, cause and consequence are separate questions with separate evidence.',
          skill: 'evidence',
        },
        {
          id: 'd2-gate-q3',
          prompt: 'Diamond saw a "mistake"; Graeber and Wengrow saw "experiments". What risk do both moral framings share?',
          options: [
            { text: 'Treating a long, regionally varied process as one decision that "humanity" made and can be judged for.', correct: true, feedback: 'Yes. No one chose farming for all humanity. Local, incremental choices added up to outcomes nobody intended.' },
            { text: 'Both lean on later myths and written texts, rather than on the seeds, bones and buildings of the period.', feedback: 'There are no texts from the period. Both rest on archaeology; the issue is how they generalise from it.' },
            { text: 'Both assume farming spread quickly, ignoring the slow tempo of domestication shown by plant remains.', feedback: 'No: Graeber and Wengrow stress that farming took some three thousand years to emerge. The shared risk concerns who chose, not speed.' },
            { text: 'Both ignore the skeletal evidence for farmers\' health, relying on theory rather than bones.', feedback: 'Diamond built his case on skeletal studies, and Graeber and Wengrow discuss them too. The issue is generalisation, not neglect.' },
          ],
          explanation: 'Big narratives often smuggle in a single actor — "humanity" — making a single choice. Ask who actually decided, where, and over how long.',
          skill: 'historiography',
        },
      ],
      duel: [
        {
          scholar: 'V. Gordon Childe',
          claim: 'Farming was a revolution, a swift and decisive break: sowing crops and domesticated plants arrived together.',
          mode: 'rebut',
          accept: ['e2-rachis', 'e2-rice'],
          win: 'In south-west Asia non-shattering wheat and barley took a thousand years or more to dominate; in the lower Yangzi domestic rice spread slowly over centuries. Cultivation long preceded full domestication.',
          miss: 'Look for evidence that measures how fast the plants themselves changed.',
        },
        {
          scholar: 'Jared Diamond',
          claim: 'The skeletons tell the story: farming brought disease and poorer health to the people who took it up.',
          mode: 'support',
          accept: ['e2-skeletons', 'e2-catal-bones'],
          win: 'Studies from many regions found more decay, enamel defects, infection and anaemia with farming, and Çatalhöyük\'s skeletons show decay and infection too. The pattern is widespread, though not universal.',
          miss: 'Which evidence records the health of early farmers?',
        },
        {
          scholar: 'A sceptic',
          claim: 'People without domesticated crops or animals could never have settled down or raised great monuments.',
          mode: 'rebut',
          accept: ['e2-pillars', 'e2-cisterns'],
          win: 'At Göbekli Tepe, people whose food remains are wild raised carved pillars up to 5.5 m tall, and cisterns, house-like buildings and grinding tools suggest they lived there too.',
          miss: 'Find a place where monuments or settled life came before domestication.',
        },
        {
          scholar: 'Walter Scheidel',
          claim: 'Scale, farming and competition pushed early societies strongly towards hierarchy.',
          mode: 'rebut',
          accept: ['e2-catal-houses'],
          win: 'Çatalhöyük housed perhaps 3,500–8,000 farmers and herders, yet most houses were alike, no palace stands out and men and women ate similar diets. Here scale did not bring visible rank, though one town is one case.',
          miss: 'You need a large farming community that shows little sign of rank.',
        },
      ],
      synthesis: [
        'Most specialists now see the origins of farming as protracted, multi-centred and sometimes reversible: cultivation, herding and settled life combined in different orders and at different speeds, from the Yangzi to the Andes, over millennia.',
        'Whether that history was a gain or a loss depends on whose bodies and which centuries you measure. Evaluation is a separate step from reconstruction, and it needs its own evidence.',
      ],
      unlocks: ['c2-revolution'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have watched farming begin many times, slowly and at a price. Evidence without writing can say a great deal — if you ask each trace the question it can answer.' },
    { who: 'Minerva', text: 'Next, beside the great rivers, people begin pressing marks into clay, first to count grain and labour. The sources are about to start speaking — and arguing with you.' },
  ],

  codex: [
    {
      id: 'c2-domestication',
      title: 'How Domestication Is Recognised',
      body: [
        'Domestication is a change in a plant or animal brought about by living with people. In cereals the key sign is a tough rachis: domestic ears keep their grains until harvest, while wild ears shatter. Grains also tend to grow larger, and seeds lose their dormancy.',
        'Archaeobotanists measure the share of wild and domestic types among charred remains, site by site. In south-west Asia the domestic forms of wheat and barley took a thousand years or more to dominate — evidence that cultivation began long before domestication was complete.',
        'Animals are harder to read. Early herding often shows first in kill-off patterns — which ages and sexes were slaughtered — and only later in changes of body size. At Ganj Dareh in the Zagros mountains, goats were being managed by about 8000 BCE.',
      ],
    },
    {
      id: 'c2-centres',
      title: 'Many Centres, Many Paths',
      body: [
        'Farming was not invented once and then spread. It arose independently in at least seven regions — and, on broader definitions, many more. In south-west Asia: wheat, barley, lentils, peas and flax, then sheep, goats, cattle and pigs, from about 9500 BCE onwards.',
        'In China, rice was domesticated slowly in the Yangzi valley, and broomcorn and foxtail millet in the north, with cultivation under way by about 7000–6000 BCE. In the New Guinea highlands, taro, bananas and yams were grown in mounds at Kuk Swamp by about 5000 BCE.',
        'In Mesoamerica, teosinte — a wild grass with a few hard kernels — was transformed into maize, beginning about 9,000 years ago in the Balsas River valley; squash came earlier still. In the Andes, people domesticated squash, potatoes and quinoa, and later llamas and alpacas.',
        'In Africa, herding of cattle, sheep and goats spread across a then-green Sahara before crops such as sorghum and pearl millet were domesticated, between about 3500 and 2500 BCE. In eastern North America, squash, sunflower, marsh elder and goosefoot were domesticated by about 3000–1800 BCE.',
      ],
    },
    {
      id: 'c2-gobekli',
      title: 'Göbekli Tepe',
      body: [
        'On a hilltop near Şanlıurfa in south-eastern Türkiye, people of the tenth and ninth millennia BCE raised circles of T-shaped limestone pillars, the largest about 5.5 metres tall and weighing several tonnes, carved with animals and, on some, human arms and hands.',
        'Klaus Schmidt, who excavated from 1995 until his death in 2014, argued that hunter-gatherers gathered here for rituals and feasts, and that feeding them may have encouraged cultivation. His book\'s title put it plainly: "They Built the First Temples" (2006).',
        'Since then the German Archaeological Institute\'s team has found rainwater cisterns, buildings that look domestic and very large numbers of grinding tools. Many now see a settlement with monumental communal buildings. Nearby sites such as Karahan Tepe show it was not unique.',
        'The lesson is about samples: only a small part of the site has been excavated, and each new trench has shifted the interpretation.',
      ],
    },
    {
      id: 'c2-catal',
      title: 'Çatalhöyük',
      body: [
        'On the Konya Plain of central Türkiye, Çatalhöyük was occupied from about 7100 to 5950 BCE by perhaps 3,500–8,000 people. Its mud-brick houses were packed together without streets and entered by ladders through the roofs.',
        'James Mellaart, excavating in 1961–65, found wall paintings, plastered bulls\' horns and female figurines, and proposed a Mother Goddess cult. From 1993 to 2017 Ian Hodder\'s project re-excavated with new methods and read Mellaart\'s "shrines" as houses rich in ritual.',
        'Isotopes, tooth wear and skeletons suggest that men and women ate similar diets and shared much of the daily work — part of why Hodder argued for limited inequality. Skeletal studies published in 2019 also found crowding, infection and many healed head injuries.',
      ],
    },
    {
      id: 'c2-bodies',
      title: 'Bodies and Genes',
      body: [
        'In 1984 Mark Nathan Cohen and George Armelagos gathered studies from many regions showing that the shift to farming was often accompanied by more dental decay, enamel defects, infection and anaemia. The pattern is widespread but not universal.',
        'Fertility rose. Jean-Pierre Bocquet-Appel called this the Neolithic demographic transition: cemeteries of early farmers hold more young people relative to adults, implying more births — and, in time, far more people.',
        'Ancient DNA shows that the earliest farmers of the Levant, Anatolia and the Zagros were genetically distinct populations. Within south-west Asia, farming spread largely as knowledge and practice passed between different peoples.',
        'Into Europe, by contrast, farming came largely with migrants of Anatolian and Aegean ancestry from about 6500 BCE, who mixed with local hunter-gatherers to varying degrees. In Britain, around 4000 BCE, farming arrived with a large-scale turnover of ancestry.',
      ],
    },
    {
      id: 'c2-herds',
      title: 'Herds, Milk and Wool',
      body: [
        'Sheep, goats, cattle and pigs were domesticated in south-west Asia from around 8500 BCE. Elsewhere others followed: zebu cattle in South Asia, pigs again in East Asia, llamas and alpacas in the Andes, and possibly cattle in north-east Africa.',
        'In 1981 Andrew Sherratt proposed a "secondary products revolution": a later shift, from the fourth millennium BCE, to using living animals for milk, wool and traction, alongside the plough and the wheel.',
        'Science has complicated the timing. Milk fats in pottery show dairying in north-west Anatolia by the seventh millennium BCE, and at Takarkori in the Libyan Sahara by the fifth — long before most adults could digest fresh milk. Cheese and yoghurt contain less lactose.',
        'Pastoralism was not a "stage" before farming but a parallel, often mobile, way of life. In the Sahara, herders left rock art and stone monuments long before crops were domesticated there.',
      ],
    },
    {
      id: 'c2-revolution',
      title: 'The "Neolithic Revolution" Debate',
      body: [
        'V. Gordon Childe popularised the term "Neolithic Revolution" in Man Makes Himself (1936), modelled on the Industrial Revolution: a decisive shift producing surplus, population growth and, eventually, cities.',
        'Radiocarbon dating, archaeobotany and bioarchaeology broke the idea apart: domestication proved slow, multi-centred and costly. Jared Diamond\'s 1987 essay turned the costs into a provocation; James C. Scott\'s Against the Grain (2017) into a history of why people kept grain at arm\'s length.',
        'Graeber and Wengrow\'s The Dawn of Everything (2021) argued for conscious, reversible experiments in farming and social life. Critics such as Walter Scheidel accept much of the evidence but dispute how freely societies could choose. Tempo, cause and consequence are now debated separately.',
      ],
    },
  ],

  cards: [
    { id: 'd2-k1', q: 'What is a "tough rachis", and why does it matter?', a: 'A cereal ear that keeps its grains until harvest instead of shattering — the key sign of domestication in wheat and barley.' },
    { id: 'd2-k2', q: 'When were the pillars of Göbekli Tepe raised?', a: 'In the tenth and ninth millennia BCE (c. 9500–8000 BCE), before domesticated crops appear there.' },
    { id: 'd2-k3', q: 'Who began excavating Göbekli Tepe in 1995, and how did he interpret it?', a: 'Klaus Schmidt, who saw it as a ritual centre built by hunter-gatherers — a "temple" before farming.' },
    { id: 'd2-k4', q: 'What was grown at Kuk Swamp in New Guinea, and how do we know?', a: 'Taro, bananas and yams — identified from starch grains and phytoliths, since these crops leave few seeds.' },
    { id: 'd2-k5', q: 'From which wild plant was maize domesticated, and where?', a: 'From teosinte, in the Balsas River valley of south-western Mexico, beginning about 9,000 years ago.' },
    { id: 'd2-k6', q: 'When was Çatalhöyük occupied, and by roughly how many people?', a: 'About 7100–5950 BCE, by perhaps 3,500–8,000 people.' },
    { id: 'd2-k7', q: 'What did Cohen and Armelagos\'s 1984 volume show?', a: 'That the shift to farming was often accompanied by worse dental health, more childhood stress and more infection.' },
    { id: 'd2-k8', q: 'What is the "Neolithic demographic transition"?', a: 'Bocquet-Appel\'s term for the rise in births with farming, inferred from more young people in early farmers\' cemeteries.' },
    { id: 'd2-k9', q: 'What does ancient DNA show about how farming reached Europe?', a: 'It came largely with migrants of Anatolian and Aegean ancestry from c. 6500 BCE, who mixed with local hunter-gatherers.' },
    { id: 'd2-k10', q: 'What did Andrew Sherratt mean by the "secondary products revolution" (1981)?', a: 'A later shift to using living animals for milk, wool and traction — now known to have begun earlier, at least for milk.' },
    { id: 'd2-k11', q: 'Who popularised the term "Neolithic Revolution", and in which book?', a: 'V. Gordon Childe, in Man Makes Himself (1936).' },
    { id: 'd2-k12', q: 'What did Jared Diamond call agriculture in his 1987 essay, and why?', a: '"The worst mistake in the history of the human race" — he argued it brought disease, inequality and harder work.' },
  ],

  curiosities: [
    { id: 'q2-jiahu-flutes', title: 'Flutes of crane bone', text: 'At Jiahu in Henan, China, villagers of c. 7000–5700 BCE carved flutes from the wing bones of red-crowned cranes, with five to eight finger-holes. The best preserved can still be played.' },
    { id: 'q2-chinchorro', title: 'Mummy-makers of the Atacama', text: 'By c. 5000 BCE the Chinchorro, fishing people of the Atacama coast in today\'s Chile and Peru, were taking bodies apart, rebuilding them with sticks, reeds and clay, and painting them. Theirs were long counted as the oldest deliberate mummies on Earth.' },
    { id: 'q2-budj-bim', title: 'The eel traps of Budj Bim', text: 'In south-western Victoria, Australia, Gunditjmara people built stone channels, weirs and ponds to trap and hold eels. One channel has been dated to about 6,600 years ago: probably one of the oldest aquaculture systems on Earth.' },
  ],

  readings: [
    { author: 'Steven Mithen', title: 'After the Ice: A Global Human History, 20,000–5000 BC', year: 2003, level: 'start', note: 'An imaginative tour of the world as farming began, built on evidence from every continent.' },
    { author: 'David Graeber & David Wengrow', title: 'The Dawn of Everything: A New History of Humanity', year: 2021, level: 'start', note: 'Provocative and contested; read it with its critics.' },
    { author: 'James C. Scott', title: 'Against the Grain: A Deep History of the Earliest States', year: 2017, level: 'core', note: 'A political scientist\'s synthesis on settled life, grain and the delayed rise of states.' },
    { author: 'Graeme Barker', title: 'The Agricultural Revolution in Prehistory: Why Did Foragers Become Farmers?', year: 2006, level: 'core', note: 'A global, region-by-region archaeological survey.' },
    { author: 'Peter Bellwood', title: 'First Farmers: The Origins of Agricultural Societies', year: 2005, level: 'core', note: 'Links the spread of farming to migration and language families — an influential, debated model.' },
    { author: 'Ian Hodder', title: 'The Leopard\'s Tale: Revealing the Mysteries of Çatalhöyük', year: 2006, level: 'core', note: 'The excavation director\'s own account of the site and its interpretation.' },
    { author: 'Mark Nathan Cohen & George J. Armelagos (eds.)', title: 'Paleopathology at the Origins of Agriculture', year: 1984, level: 'deep', note: 'The founding comparative study of farming\'s health costs.' },
    { author: 'Andrew Sherratt', title: '"Plough and Pastoralism: Aspects of the Secondary Products Revolution", in Pattern of the Past', year: 1981, level: 'deep', note: 'The classic model of changing animal use, much tested since.' },
    { author: 'Betty J. Meggers', title: 'Amazonia: Man and Culture in a Counterfeit Paradise', year: 1971, level: 'core', note: 'The classic case for environmental limitation (revised 1996); read it to see what later work overturned.' },
    { author: 'Charles R. Clement et al.', title: '"The domestication of Amazonia before European conquest", Proceedings of the Royal Society B 282', year: 2015, level: 'deep', note: 'Domesticated plants and landscapes across the basin; read it with its critics, McMichael, Piperno and Bush.' },
  ],
};
