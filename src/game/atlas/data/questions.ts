import type { AtlasQuestion } from '../types';

/** Set questions: each arranges the atlas (periods, layers, highlights) and reads it with the player. */
export const QUESTIONS: AtlasQuestion[] = [
  {
    id: 'q-urban-sync', title: 'Which societies urbanised at the same time?',
    prompt: 'Compare c. 2500 BCE with c. 150 CE. Where were the great centres, and which of them knew of one another?',
    periods: ['p06', 'p09'], layers: ['cities', 'polities', 'routes'], view: 'world',
    highlight: ['city-uruk', 'city-mohenjo', 'pol-sumer', 'pol-egypt-ok', 'pol-indus', 'pol-caral', 'pol-kerma', 'route-meluhha', 'city-rome', 'city-changan', 'city-teotihuacan', 'city-alexandria', 'city-jenne-jeno', 'route-red-sea-india', 'route-silk-overland'],
    reading: [
      'Around 2500 BCE large centres stood in southern Mesopotamia, on the Nile, along the Indus and on the coast of Peru. Mesopotamia and the Indus traded by sea; Caral had no contact with any of them.',
      'By about 150 CE Rome, Chang\'an, Alexandria and Teotihuacan were among the largest cities in the world. The first three were linked, at second hand, by trade; Teotihuacan was not.',
      'Pre-census city sizes are envelopes of estimates. Compare ranges, not single numbers.',
    ],
    caution: 'Simultaneity is not connection. Similar timing can come from parallel processes or from contact, and the map alone cannot tell you which.',
    sources: ['trigger', 'modelski', 'reba', 'shady'], nodes: ['kg-uruk', 'kg-indus', 'kg-caral', 'debate-d3-gate'],
  },
  {
    id: 'q-routes-1000-1500', title: 'How did routes change between 1000 and 1500?',
    prompt: 'Flip between c. 1100 and c. 1500. Which routes persisted, which appeared, and what joined the hemispheres?',
    periods: ['p11', 'p13'], layers: ['routes', 'exploration'], view: 'world',
    highlight: ['route-io-west', 'route-io-east', 'route-saharan-west', 'route-silk-overland', 'route-rus-rivers', 'route-med-1300', 'exp-norse', 'exp-zheng-he', 'exp-da-gama', 'exp-columbus', 'exp-east-polynesia'],
    reading: [
      'Around 1100 the busiest long-distance routes ran through the monsoon seas, the Sahara and Central Asia, and along the rivers of the Rus\'. Norse voyagers had briefly reached Newfoundland; Polynesian voyagers were settling the eastern Pacific.',
      'By 1500 the monsoon routes were as busy as ever, and Zheng He\'s fleets had sailed them. But in 1492 Columbus crossed the Atlantic, and in 1497–99 a Portuguese fleet rounded the Cape: oceanic routes would soon join the hemispheres.',
      'Abu-Lughod argued that around 1250–1350 an interlinked Eurasian system had no single centre; Europe was one participant among several.',
    ],
    caution: 'New routes did not replace old ones overnight: caravan and Indian Ocean trade kept booming after 1500.',
    sources: ['abuLughod', 'chaudhuri', 'hansen1000', 'subrahmanyam'], nodes: ['kg-world-system', 'kg-monsoon-trade', 'kg-zheng-he', 'kg-da-gama'],
  },
  {
    id: 'q-tech', title: 'How did technologies move?',
    prompt: 'Follow paper, numerals and gunpowder from c. 800 to c. 1300. What carried them, and how sure can we be of each step?',
    periods: ['p10', 'p12'], layers: ['diffusion', 'routes'], view: 'eurasia',
    highlight: ['dif-paper', 'dif-numerals', 'dif-translation', 'dif-gunpowder', 'dif-sugar-islamic', 'route-silk-overland', 'route-mongol-overland'],
    reading: [
      'Paper moved west from China through Central Asia to Baghdad, Cairo and Iberia over five centuries, carried by artisans, officials and trade. The tale of prisoners at Talas teaching the secret is a later legend.',
      'Gunpowder formulas are recorded in China by the eleventh century; by the fourteenth, guns were made in China, the Islamic world and Europe, with the Mongol conquests a likely carrier.',
      'Some "diffusions" are claims rather than findings: no documented link connects East Asian and European printing.',
    ],
    caution: 'An arrow is a hypothesis about contact. Ask what evidence shows each step: dated objects, texts, workshops, or only similarity?',
    sources: ['bloom', 'andrade', 'ifrah', 'eisenstein'], nodes: ['kg-paper', 'kg-gunpowder', 'kg-printing', 'kg-translation'],
  },
  {
    id: 'q-political-cultural', title: 'Political versus cultural and linguistic regions',
    prompt: 'Compare who ruled with how people wrote, worshipped and spoke, around 800 and around 1500.',
    periods: ['p10', 'p13'], layers: ['polities'], view: 'world',
    highlight: ['rel-islam-800', 'rel-latin-800', 'lang-sinitic', 'lang-sanskrit', 'pol-abbasid', 'pol-cordoba', 'pol-carolingian', 'pol-tang', 'lang-nahuatl', 'lang-quechua', 'lang-persianate', 'pol-triple-alliance', 'pol-inca', 'pol-ming', 'pol-ott-1500'],
    reading: [
      'Around 800 the Islamic world held rival dynasties at Córdoba and Baghdad; Latin Christendom was larger than the Carolingian empire; literary Chinese was written in Korea, Japan and Vietnam, which the Tang never ruled; Sanskrit was a language of kingship from the Indus to Java.',
      'Around 1500 Nahuatl and Quechua were spoken far beyond the reach of the Triple Alliance and the Inca state, and Persian was the language of courts from Anatolia to Bengal.',
      'Political maps show who claimed to rule; cultural maps show how people wrote, worshipped and spoke. They rarely coincide.',
    ],
    caution: 'Neither kind of region had crisp edges. Languages and faiths faded gradually into one another, and most people lived with several.',
    sources: ['pollock', 'hodgson', 'lockhart', 'lewisTang'], nodes: ['kg-sanskrit-cosmopolis', 'kg-islam-spread'],
  },
  {
    id: 'q-farming', title: 'Did farming spread, or arise?',
    prompt: 'Compare c. 9000 and c. 5000 BCE. Where did domestication begin independently, and where did farming arrive with migrants?',
    periods: ['p04', 'p05'], layers: ['agriculture', 'migrations', 'environment', 'polities'], view: 'world',
    highlight: ['agri-sw-asia', 'agri-yangzi', 'agri-yellow', 'agri-new-guinea', 'agri-mesoamerica', 'agri-andes', 'agri-amazonia', 'agri-south-asia', 'mig-anatolian-farmers', 'env-green-sahara', 'cult-lbk', 'cult-green-sahara', 'cult-ppn'],
    reading: [
      'Farming arose independently in at least seven regions, and on broader definitions many more. In each, domestication was slow: cultivation came long before the domestic forms dominated.',
      'Into Europe, ancient DNA shows, farming came largely with migrants of Anatolian and Aegean ancestry. Within south-west Asia it spread mainly as knowledge passed between different peoples.',
      'In the green Sahara, herding spread long before crops were domesticated there: sorghum and pearl millet (c. 3500–2500 BCE) and the plants of eastern North America (by c. 3000–1800 BCE) appear on the map in later periods.',
    ],
    caution: '"Spread" can mean people moving or practices moving. The two left different traces, and both happened.',
    sources: ['bellwood', 'larson', 'haak', 'reich'], nodes: ['kg-domestication', 'kg-farming-spread'],
  },
  {
    id: 'q-world-1300', title: 'Who was connected to whom, c. 1300?',
    prompt: 'Trace the circuits of the Mongol century. Who travelled them, and what else travelled with them?',
    periods: ['p12'], layers: ['routes', 'exploration', 'diffusion'], view: 'eurasia',
    highlight: ['route-mongol-overland', 'route-europe-circuit', 'route-med-1300', 'route-io-west', 'route-io-east', 'route-saharan-west', 'exp-ibn-battuta', 'exp-rabban-sauma', 'exp-mansa-musa', 'dif-black-death'],
    reading: [
      'Ibn Baṭṭūṭa, Rabban Ṣawma and Mansa Musa\'s caravan all moved through overlapping circuits that no single power controlled.',
      'Within decades the same routes carried plague: the Great Mortality reached the Black Sea by 1346 and most of Europe, North Africa and the Middle East by 1353.',
    ],
    caution: 'Connection had costs. "Pax Mongolica" describes conditions for traders after conquest, not the experience of the conquered.',
    sources: ['abuLughod', 'dunn', 'rossabi', 'spyrou'], nodes: ['kg-world-system', 'kg-black-death', 'kg-mongol-empire'],
  },
  {
    id: 'q-peopling', title: 'How did people reach every continent?',
    prompt: 'Compare c. 50,000 BP with the Last Glacial Maximum. How did sea level and ice shape the routes?',
    periods: ['p02', 'p03'], layers: ['migrations', 'environment', 'polities'], view: 'world',
    highlight: ['mig-out-of-africa', 'mig-americas', 'env-beringia', 'env-sahul', 'env-sunda', 'pop-white-sands', 'pop-beringia', 'pop-sapiens-50k'],
    reading: [
      'Even at the lowest sea levels, reaching Sahul meant a chain of open-sea crossings: among the earliest open-sea voyages anywhere.',
      'At the glacial maximum Beringia was dry land, but ice blocked much of the way south. When and how people entered the Americas remains one of archaeology\'s liveliest debates.',
    ],
    caution: 'Every date here has been contested. The pattern — new site, new method, old consensus defended, then revised — is itself the lesson.',
    sources: ['reich', 'clarkson', 'waters', 'bennett'], nodes: ['kg-peopling', 'kg-sahul', 'kg-ice-age'],
  },
  {
    id: 'q-columbian', title: 'What did 1492 change?',
    prompt: 'Compare c. 1500 with c. 1700. Follow the crops, the diseases, the silver and the people forced across the Atlantic.',
    periods: ['p13', 'p14'], layers: ['diffusion', 'migrations', 'routes'], view: 'world',
    highlight: ['dif-smallpox-americas', 'dif-american-crops', 'dif-sugar-atlantic', 'mig-atlantic-slave', 'route-manila-galleon', 'route-carrera', 'exp-columbus', 'exp-magellan'],
    reading: [
      'Diseases, together with conquest, enslavement and displacement, devastated Indigenous peoples; many scholars now estimate losses of around 90 per cent by 1600.',
      'American crops later fed population growth from China to Africa; sugar plantations consumed enslaved African lives; silver from Potosí reached China by way of Seville and Manila.',
    ],
    caution: 'Estimates of the population of the Americas in 1492 range from about 8 million to over 100 million: the catastrophe is certain, the numbers are not.',
    sources: ['crosby', 'mann1493', 'eltisAtlas', 'flynn'], nodes: ['kg-columbian-exchange', 'kg-atlantic-slave-trade', 'kg-silver'],
  },
];

/** Named map views: centre lon/lat and the span of longitude shown. */
export const VIEWS: Record<string, { label: string; lon: number; lat: number; span: number }> = {
  world: { label: 'World', lon: 25, lat: 12, span: 360 },
  eurasia: { label: 'Afro-Eurasia', lon: 60, lat: 30, span: 150 },
  europe: { label: 'Europe and the Mediterranean', lon: 15, lat: 44, span: 55 },
  'west-asia': { label: 'South-west Asia', lon: 45, lat: 32, span: 40 },
  africa: { label: 'Africa', lon: 18, lat: 5, span: 90 },
  'south-asia': { label: 'South Asia', lon: 78, lat: 22, span: 45 },
  'east-asia': { label: 'East Asia', lon: 115, lat: 35, span: 60 },
  'indian-ocean': { label: 'Indian Ocean', lon: 70, lat: 5, span: 100 },
  americas: { label: 'The Americas', lon: -80, lat: 10, span: 140 },
  mesoamerica: { label: 'Mesoamerica and the Andes', lon: -82, lat: 2, span: 60 },
  pacific: { label: 'The Pacific', lon: -170, lat: -5, span: 160 },
};
