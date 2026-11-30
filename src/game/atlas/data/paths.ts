import type { PathFeature, RegionId, Pt } from '../types';
import { bp } from '../types';

type Opts = Partial<PathFeature> & { summary: string; sources: string[]; region: RegionId };

function F(layer: PathFeature['layer'], id: string, name: string, from: number, to: number, when: string, kind: PathFeature['kind'], confidence: PathFeature['confidence'], path: Pt[], o: Opts): PathFeature {
  return { id, layer, name, naming: 'period', from, to, when, kind, confidence, path, status: 'consensus', ...o };
}

/* Longitudes beyond ±180 continue a line across the Pacific. */
const W = (lon: number) => lon - 360;

/* --------------------------------- routes --------------------------------- */

export const ROUTES: PathFeature[] = [
  F('routes', 'route-uruk', 'The Uruk expansion', -3600, -3100, 'c. 3600–3100 BCE', 'river', 'medium', [[45.6, 31.3], [44, 33], [41, 34.5], [38.2, 36], [38.4, 37.4]], {
    naming: 'scholarly', region: 'west-asia', status: 'disputed',
    summary: 'Settlements in the style of southern Mesopotamia appeared far up the Euphrates, on routes for timber, metal and stone.',
    dispute: 'Whether this was colonisation, trade or emulation is debated; Algaze\'s "world system" model has many critics.',
    sources: ['algaze', 'algaze08'], nodes: ['kg-uruk'],
  }),
  F('routes', 'route-meluhha', 'Gulf sea trade with Meluhha', -2500, -1900, 'c. 2500–1900 BCE', 'sea', 'medium', [[46.5, 30.5], [48.8, 29.3], [50.6, 26.2], [56.3, 26.5], [58.5, 23.6], [62, 25], [66.5, 24.8], [67.5, 24.2], [72.2, 22.5]], {
    region: 'west-asia', status: 'strong',
    summary: 'Mesopotamian texts name Dilmun, Magan and Meluhha, probably Bahrain, Oman and the Indus region. Indus seals and beads turn up in Mesopotamia.',
    sources: ['ratnagar', 'kenoyer'], nodes: ['kg-indus'],
  }),
  F('routes', 'route-lba-med', 'Late Bronze Age sea lanes', -1450, -1180, 'c. 1450–1180 BCE', 'sea', 'high', [[31, 31.5], [34.5, 32], [35.8, 35.6], [33.5, 35], [30.5, 36.2], [25, 35.4], [22.8, 37.7]], {
    region: 'west-asia',
    summary: 'Copper, tin, glass and grain moved between Egypt, the Levant, Cyprus, Crete and Mycenaean Greece; their kings exchanged letters and gifts.',
    sources: ['cline'], nodes: ['kg-bronze-collapse'],
  }),
  F('routes', 'route-phoenician', 'Phoenician sea routes', -900, -550, 'c. 900–550 BCE', 'sea', 'medium', [[35.2, 33.3], [33.5, 34.8], [25, 35], [15.5, 37], [10.3, 36.9], [3, 37.5], [-6.3, 36.5]], {
    region: 'europe',
    summary: 'Tyre and its daughter cities, Carthage among them, traded across the Mediterranean to Gadir (Cádiz) beyond the strait.',
    sources: ['aubet'], nodes: ['kg-phoenicians'],
  }),
  F('routes', 'route-silk-overland', 'The overland Silk Roads', -130, 1450, 'c. 130 BCE–1450 CE', 'land', 'high', [[108.9, 34.3], [103.8, 36], [98.5, 39.7], [94.7, 40.1], [89.2, 42.9], [83, 41.7], [76, 39.5], [71.5, 40.5], [67, 39.6], [62, 37.6], [54.4, 36.2], [51.4, 35.7], [44.4, 33.3], [40, 35], [36.2, 36.2]], {
    naming: 'scholarly', nameNote: 'The phrase "Silk Road" (Seidenstraße) was coined by Ferdinand von Richthofen in 1877.', region: 'central-asia',
    branches: [[[94.7, 40.1], [88, 39], [80, 37.1], [76, 39.5]]],
    summary: 'Networks, not a road: caravan routes through oasis cities that carried silk, horses, glass, paper, religions and diseases. Few travellers went the whole way.',
    sources: ['hansenSilk'], nodes: ['kg-silk-roads'],
  }),
  F('routes', 'route-red-sea-india', 'Monsoon sailing: Red Sea to India', -100, 300, 'c. 100 BCE–300 CE', 'sea', 'high', [[34.2, 26.2], [35.5, 23.9], [38.5, 19], [43.3, 12.7], [45, 12.8], [52, 13.5], [60, 16], [68, 20], [72.6, 21.7]], {
    region: 'south-asia', branches: [[[52, 13.5], [62, 12], [72, 10.5], [76.2, 10.2]]],
    summary: 'Ships timed to the monsoon linked Egypt\'s Red Sea ports to India; the Greek Periplus of the Erythraean Sea lists their markets. Roman coins in southern India attest the trade.',
    sources: ['casson', 'hansenSilk'], nodes: ['kg-monsoon-trade'],
  }),
  F('routes', 'route-periplus-africa', 'To Rhapta: the East African coast', -1, 300, '1st–3rd centuries CE', 'sea', 'medium', [[43.3, 12.5], [51, 11.8], [49, 6], [45.3, 2], [42.5, -0.5], [40.5, -2.5], [39.3, -6]], {
    region: 'africa', status: 'strong',
    summary: 'The Periplus names Rhapta as the last market town on the East African coast known to its author, exporting ivory and tortoiseshell.',
    dispute: 'Rhapta\'s site, probably in Tanzania, is still unconfirmed.', sources: ['casson'], nodes: ['kg-monsoon-trade'],
  }),
  F('routes', 'route-io-west', 'Monsoon routes of the western Indian Ocean', 800, 1500, 'c. 800–1500', 'sea', 'high', [[39.5, -8.9], [40.5, -2.3], [45.3, 2], [51, 11.8], [45, 12.8], [53, 14.5], [58.5, 22], [56.3, 26.9]], {
    region: 'africa', branches: [[[58.5, 22], [66, 23], [70, 21.5], [72.8, 19], [74.5, 15], [75.8, 11.25]], [[45, 12.8], [40, 16], [38, 20], [35.3, 26]]],
    summary: 'Kilwa, Aden, Hormuz, Gujarat and Malabar were linked by monsoon sailing; Fustat\'s traders wrote letters along these routes.',
    sources: ['chaudhuri', 'abuLughod', 'hortonMiddleton'], nodes: ['kg-monsoon-trade', 'kg-geniza', 'kg-swahili'],
  }),
  F('routes', 'route-io-east', 'Monsoon routes of the eastern seas', 800, 1500, 'c. 800–1500', 'sea', 'high', [[75.8, 11.25], [78, 8], [80.5, 6.5], [87, 6], [95.5, 5.8], [98.5, 3.5], [102.2, 2.2], [104, 1.3], [106, 5], [109.2, 11], [110, 18], [113.3, 22.5], [118.6, 24.9]], {
    region: 'southeast-asia',
    summary: 'From Malabar and Sri Lanka through the Strait of Melaka to Guangzhou and Quanzhou. The Belitung wreck, an Arab-type ship carrying Chinese ceramics (one bowl dated 826), shows how far the routes reached.',
    sources: ['chaudhuri', 'abuLughod', 'hansen1000'], nodes: ['kg-monsoon-trade'],
  }),
  F('routes', 'route-saharan-west', 'Trans-Saharan routes (west)', 750, 1600, 'c. 750–1600', 'land', 'medium', [[-4.3, 31.3], [-6.5, 27], [-9, 22], [-10.4, 17.7], [-8, 15.8]], {
    region: 'africa', branches: [[[-4.3, 31.3], [-5, 26], [-5, 23.6], [-3, 16.8]]],
    summary: 'Camels made regular crossings possible: salt and North African goods went south, gold north from the upper Senegal and Niger.',
    sources: ['austen', 'levtzion'], nodes: ['kg-trans-saharan', 'kg-ghana', 'kg-mali'],
  }),
  F('routes', 'route-saharan-east', 'Trans-Saharan routes (east)', 800, 1600, 'c. 800–1600', 'land', 'low', [[0, 16.3], [1.5, 19], [5, 24], [9.5, 30.1], [13.2, 32.9]], {
    region: 'africa', branches: [[[14.2, 13.1], [15, 19], [14.4, 25.9], [13.2, 32.9]], [[13, 27], [20, 28], [25.5, 29.2], [31.2, 30]]],
    summary: 'Routes from Gao and the Lake Chad region to Tripoli and Egypt.',
    dispute: 'Exact tracks shifted with wells, security and politics; these are indicative.', status: 'uncertain', sources: ['austen'], nodes: ['kg-trans-saharan'],
  }),
  F('routes', 'route-rus-rivers', 'Rūs river routes', 800, 1050, 'c. 800–1050', 'river', 'high', [[17.5, 59.3], [24, 59.5], [29, 60], [32, 60.5], [36, 58], [40.5, 57], [44, 56.3], [49.1, 54.9], [48, 50], [47.9, 46.4], [50, 43]], {
    region: 'europe', branches: [[[32, 60.5], [31.3, 58.5], [31, 54.5], [30.5, 50.45], [33.5, 47], [32, 46.6], [31, 44.5], [29, 41]]],
    summary: 'Rūs traders sailed the rivers to Constantinople and the Caspian, exchanging furs and captives for Islamic silver. Ibn Faḍlān met them on the Volga in 922.',
    sources: ['franklinShepard'], nodes: ['kg-rus', 'source-d6-ibn-fadlan'],
  }),
  F('routes', 'route-europe-circuit', 'Champagne fairs and Italian ports', 1150, 1350, 'c. 1150–1350', 'land', 'medium', [[3.2, 51.2], [3.1, 50.6], [4.07, 48.3], [4.8, 45.8], [6.1, 46.2], [8.9, 44.4]], {
    region: 'europe', branches: [[[4.07, 48.3], [7.6, 47.6], [9.2, 45.5], [12.3, 45.4]]],
    summary: 'In Abu-Lughod\'s world system of c. 1250–1350, the European circuit joined Flemish cloth towns to the fairs of Champagne and the ports of Genoa and Venice.',
    sources: ['abuLughod'], nodes: ['kg-world-system'],
  }),
  F('routes', 'route-med-1300', 'Mediterranean routes to the Levant', 1100, 1450, 'c. 1100–1450', 'sea', 'high', [[12.3, 45.4], [15, 42], [18.5, 40], [21.5, 37], [25.2, 35.3], [29.9, 31.2]], {
    region: 'europe', branches: [[[25.2, 35.3], [32, 34.5], [35, 32.9]], [[21.5, 37], [24, 38.5], [26, 40], [29, 41], [35.4, 45]], [[8.9, 44.4], [9.5, 41], [12, 38], [21.5, 37]]],
    summary: 'Venice and Genoa traded through Alexandria, Acre, Constantinople and Caffa on the Black Sea.',
    sources: ['abuLughod'], nodes: ['kg-world-system', 'kg-black-death'],
  }),
  F('routes', 'route-mongol-overland', 'Routes across the Mongol empire', 1250, 1360, 'c. 1250–1360', 'land', 'high', [[35.4, 45], [44.5, 48.7], [47.9, 46.6], [52, 46], [60, 45], [68, 43], [76.5, 43], [87.6, 43.8], [96, 43], [102.8, 47.2], [110, 43], [116.4, 39.9]], {
    region: 'central-asia',
    summary: 'Mongol rule protected merchants, envoys and missionaries on the overland routes from the Black Sea to Khanbaliq (Beijing). The same roads carried armies, tribute and, probably, plague.',
    sources: ['abuLughod', 'allsen', 'may'], nodes: ['kg-mongol-empire', 'kg-world-system'],
  }),
  F('routes', 'route-cape', 'The Portuguese Cape route', 1498, 1700, '1498–1700', 'sea', 'high', [[-9.1, 38.7], [-16, 28], [-23.5, 15], [-28, -2], [-30, -15], [-20, -28], [0, -35], [18.5, -34.6], [28, -33], [35.5, -24], [40.7, -15], [40.1, -3.2], [55, 8], [70, 13.5], [73.8, 15.5]], {
    region: 'global',
    summary: 'The annual India fleets of the Carreira da Índia, swinging wide into the South Atlantic to catch the winds round the Cape.',
    sources: ['boxerPort', 'subrahmanyam'], nodes: ['kg-da-gama'],
  }),
  F('routes', 'route-carrera', 'The Spanish fleets to the Indies', 1560, 1780, 'c. 1560–1780', 'sea', 'high', [[-6.3, 36.5], [-15.5, 28], [-40, 18], [-61, 15], [-75.5, 10.4], [-82.4, 23.1], [-79.8, 26.5], [-65, 34], [-28, 38.6], [-9, 37]], {
    region: 'americas', branches: [[[-82.4, 23.1], [-90, 22.5], [-96.1, 19.2]]],
    summary: 'Convoys carried American silver to Seville and European goods to Veracruz and Cartagena.',
    sources: ['elliott', 'lane'], nodes: ['kg-silver'],
  }),
  F('routes', 'route-manila-galleon', 'The Manila galleons', 1565, 1815, '1565–1815', 'sea', 'high', [[-99.9, 16.85], [-120, 14], [-150, 13.5], [-180, 13.4], [W(144.8), 13.4], [W(121), 14.6]], {
    region: 'global', branches: [[[W(121), 14.6], [W(132), 25], [W(145), 35], [-180, 38], [-145, 38], [-124, 36], [-112, 24], [-99.9, 16.85]]],
    summary: 'Galleons carried silver west from Acapulco to Manila, by way of Guam, and silks and porcelain back on a northern route. Flynn and Giráldez argued that this permanently linked all the populated continents.',
    sources: ['schurz', 'flynn'], nodes: ['kg-silver'],
  }),
  F('routes', 'route-voc', 'The Dutch route to Batavia', 1611, 1795, '1611–1795', 'sea', 'high', [[4.9, 52.4], [-5, 49], [-20, 25], [-25, 0], [-15, -25], [18.4, -33.9], [40, -38.5], [80, -38.5], [105, -30], [110, -15], [105.8, -6], [106.8, -6.1]], {
    region: 'global',
    summary: 'VOC ships ran east before the westerlies of the southern ocean, then north to the Sunda Strait: faster than hugging the coasts.',
    sources: ['boxerDutch'],
  }),
  F('routes', 'route-opium', 'The opium trade to Canton', 1780, 1910, 'c. 1780–1910', 'sea', 'high', [[88.3, 22], [92, 17], [96, 9], [98.5, 4], [103.8, 1.3], [106, 6], [110, 14], [113.3, 22.5]], {
    region: 'east-asia',
    summary: 'Britain balanced its trade with Qing China by selling opium grown in British India. In 1839 Lin Zexu destroyed more than 20,000 chests of it at Humen.',
    sources: ['bayly', 'osterhammel'], nodes: ['kg-opium-wars'],
  }),
  F('routes', 'route-suez-steam', 'Steamships through Suez', 1869, 1914, '1869–1914', 'sea', 'high', [[-0.1, 51.5], [-5, 48.5], [-9.5, 39], [-5.6, 36], [5, 37.5], [14.5, 35.9], [32.3, 31.3], [32.55, 29.95], [43.3, 12.7], [45, 12.8], [60, 16], [72.8, 18.9]], {
    region: 'global',
    summary: 'Coal-fired ships and the canal cut the voyage from Britain to India by weeks.', what: 'shipping',
    sources: ['headrick', 'osterhammel'], nodes: ['kg-steam-and-wire'],
  }),
  F('routes', 'route-container', 'Container shipping: East Asia to Europe', 1966, 2025, 'from the 1960s', 'sea', 'high', [[121.5, 31.2], [114.2, 22.3], [110, 12], [103.8, 1.3], [96, 6], [80, 5.8], [60, 12.5], [43.3, 12.7], [38, 21], [32.55, 29.95], [32.3, 31.3], [20, 34.5], [10, 37.5], [-5.6, 36], [-9.5, 40], [-5, 48.5], [2, 51], [4.4, 51.9]], {
    region: 'global', what: 'shipping',
    branches: [[[121.5, 31.2], [140, 33], [-180, 38], [-140, 36], [-118.3, 33.7]]],
    summary: 'Standard steel boxes, moved by crane between ship, train and lorry, made long-distance shipping so cheap that production could spread across the world.',
    sources: ['levinson', 'baldwin'], nodes: ['kg-globalisation'],
  }),
];

/* ------------------------------- migrations ------------------------------- */

export const MIGRATIONS: PathFeature[] = [
  F('migrations', 'mig-early-levant', 'Early movements into the Levant', bp(200000), bp(90000), 'c. 200,000–90,000 BP', 'land', 'low', [[36, 9], [37, 16], [34, 24], [33, 29.5], [35, 32.6]], {
    region: 'west-asia', status: 'strong',
    summary: 'Before the major dispersal, smaller groups of Homo sapiens moved into the Levant and left traces there, without lasting descendants on most readings.',
    dispute: 'Dates, routes and whether these groups contributed to later populations are debated.', sources: ['stringer', 'reich'], nodes: ['kg-african-origin'],
  }),
  F('migrations', 'mig-out-of-africa', 'Out of Africa', bp(70000), bp(45000), 'c. 70,000–45,000 BP', 'mixed', 'medium', [[38, 8], [43.3, 12.6], [48, 15], [56, 20], [62, 25], [70, 22], [78, 15], [88, 21], [96, 15], [103, 3], [112, -7], [123, -9], [131, -12]], {
    region: 'global', status: 'strong',
    branches: [[[35, 31], [36, 35], [33, 38.5], [28, 41], [22, 44], [12, 47]]],
    summary: 'Genetic evidence points to a major dispersal out of Africa around 70,000–50,000 years ago, reaching Sahul by sea by at least 50,000 years ago and Europe by about 45,000.',
    dispute: 'Routes and timing are debated; earlier, smaller movements (for example into the Levant) also left traces.',
    sources: ['reich', 'stringer', 'clarkson'], nodes: ['kg-peopling', 'kg-african-origin'],
  }),
  F('migrations', 'mig-americas', 'Peopling the Americas', bp(26000), bp(14000), 'by c. 16,000 BP, perhaps by 23,000 BP', 'mixed', 'low', [[-168, 64], [-152, 60], [-138, 57], [-129, 52], [-124.5, 45], [-120, 36], [-110, 30], [-104, 24], [-95, 16], [-82, 8], [-79.5, -2], [-76, -15], [-72, -30], [-73.1, -41.5]], {
    region: 'americas', status: 'disputed',
    summary: 'Long thought to date from about 13,000 years ago (the makers of "Clovis" points); Monte Verde in Chile and the White Sands footprints have pushed the date earlier.',
    dispute: 'Whether people first came down the Pacific coast or through an ice-free corridor, and when, is fiercely debated.',
    sources: ['waters', 'bennett'], nodes: ['kg-peopling'],
  }),
  F('migrations', 'mig-anatolian-farmers', 'Farmers into Europe', -6500, -4000, 'from c. 6500 BCE', 'mixed', 'high', [[32.8, 37.7], [27, 40], [23, 41], [21, 44], [19, 46.5], [15, 48.5], [10, 49.5], [4, 50.5]], {
    region: 'europe', branches: [[[23, 38], [17, 40], [10, 42.5], [3, 42], [-3, 40]]],
    summary: 'Ancient DNA shows that farming came to Europe largely with migrants of Anatolian and Aegean ancestry, who mixed with local hunter-gatherers to varying degrees.',
    sources: ['haak', 'reich', 'bellwood'], nodes: ['kg-farming-spread'],
  }),
  F('migrations', 'mig-steppe', 'Steppe herders move west and east', -3000, -2300, 'c. 3000–2300 BCE', 'land', 'medium', [[45, 47], [38, 47.5], [30, 47.5], [24, 49], [17, 50.5], [11, 51]], {
    region: 'europe', status: 'strong', branches: [[[45, 47], [60, 49], [75, 50], [87, 50.5]]],
    summary: 'Ancient genomes show a large movement of people with steppe ancestry into central Europe around 4,500 years ago.',
    dispute: 'Whether these movements carried the Indo-European languages is debated; Renfrew argued for an older spread with Anatolian farmers.',
    sources: ['haak', 'anthony', 'renfrew'], nodes: ['kg-horse'],
  }),
  F('migrations', 'mig-bantu', 'The spread of Bantu-speaking peoples', -3000, 500, 'over some 3,000 years, beginning perhaps 5,000–4,000 years ago', 'land', 'medium', [[10, 6], [12, 2], [14, -3], [15, -8], [17, -14], [22, -20], [28, -26]], {
    region: 'africa', status: 'strong', branches: [[[12, 2], [18, 3.5], [25, 2], [30, -1], [33, -3], [37, -6], [35, -14], [32, -20]]],
    summary: 'Over millennia, speakers of Bantu languages spread from the borderlands of today\'s Nigeria and Cameroon across much of central, eastern and southern Africa, bringing farming and, later, iron.',
    dispute: 'Routes, timing and how far this was migration rather than language shift are debated; one study argues that habitat shaped the route.',
    sources: ['vansina', 'grollemund', 'bellwood'], nodes: ['kg-bantu'],
  }),
  F('migrations', 'mig-austronesian', 'Out of Taiwan: Austronesian speakers', -3200, -1000, 'from c. 3000 BCE', 'sea', 'medium', [[121, 23.7], [121.2, 18], [123, 11], [124.5, 5], [121, -1], [115, -6]], {
    region: 'southeast-asia', status: 'strong', branches: [[[124.5, 5], [131, 0], [138, -2], [146, -5], [150, -4]]],
    summary: 'Language phylogenies suggest Austronesian languages spread from Taiwan through island South-East Asia in pulses and pauses.',
    dispute: 'How far this was a movement of people rather than of languages is debated.', sources: ['gray', 'bellwood'], nodes: ['kg-austronesian'],
  }),
  F('migrations', 'mig-madagascar', 'Austronesian voyagers reach Madagascar', 1, 1000, 'first millennium CE', 'sea', 'low', [[105.8, -6.5], [95, -8], [80, -9], [65, -11], [55, -14], [47, -17]], {
    region: 'africa', status: 'uncertain',
    summary: 'Malagasy is an Austronesian language, closest to languages of Borneo: voyagers crossed the Indian Ocean and settled Madagascar alongside people from East Africa.',
    dispute: 'When, and by what route, is uncertain: the line shows the connection, not a known voyage.', sources: ['bellwood'], nodes: ['kg-austronesian'],
  }),
  F('migrations', 'mig-roman-west', 'Peoples move into the Roman west', 376, 568, '376–568', 'land', 'medium', [[29, 46], [25, 44], [20, 44.8], [14, 46], [10, 44.5], [4, 44], [-1, 41.5], [-5.5, 36.5], [5, 36.8], [10.2, 36.8]], {
    region: 'europe', status: 'disputed',
    summary: 'Goths crossed the Danube in 376; Rome was sacked in 410; the Vandals took Carthage in 439.',
    dispute: 'Historians debate the scale and nature of these movements: mass migration, small armies, or accommodation within the Roman system.',
    sources: ['halsall', 'heather'], nodes: ['kg-rome', 'debate-d5-gate'],
  }),
  F('migrations', 'mig-turkic', 'Turkic peoples move west', 950, 1100, 'c. 950–1100', 'land', 'medium', [[70, 45], [62, 41], [57, 38], [52, 36], [45, 38], [38, 39], [32, 39.5]], {
    region: 'west-asia', status: 'strong',
    summary: 'Oghuz Turks, led by the Seljuk family, moved from the steppe into Iran and Anatolia.',
    sources: ['golden'], nodes: ['kg-caliphate'],
  }),
  F('migrations', 'mig-atlantic-slave', 'The transatlantic slave trade', 1501, 1866, '1501–1866', 'sea', 'high', [[13.2, -8.8], [5, -11], [-10, -13], [-25, -14], [-38.5, -13]], {
    region: 'global',
    branches: [
      [[2.1, 6.4], [-5, 2], [-20, -4], [-34, -9], [-38.5, -13]],
      [[-1.2, 5.1], [-15, 9], [-35, 12], [-55, 13], [-59.6, 13.1], [-70, 16], [-76.8, 18]],
      [[-16.5, 14.5], [-30, 18], [-50, 22], [-65, 27], [-75, 31], [-79.9, 32.8]],
      [[13.2, -8.8], [-5, -20], [-30, -24], [-43.2, -22.9]],
    ],
    summary: 'About 12.5 million Africans were forced aboard ships bound for the Americas, and about 10.7 million survived the Middle Passage. Most were transported after 1700; Brazil and the Caribbean received the largest numbers. The lines show main flows, not individual voyages.',
    sources: ['eltisAtlas', 'thornton'], nodes: ['kg-atlantic-slave-trade', 'source-d9-afonso', 'source-d10-equiano'],
  }),
  F('migrations', 'mig-indenture', 'Indian indentured labour', 1834, 1917, '1834–1917', 'sea', 'high', [[88.3, 22], [85, 15], [80.3, 9], [70, 0], [60, -15], [57.5, -20.2]], {
    region: 'global', branches: [[[80.3, 9], [70, -20], [45, -32], [31, -29.9]], [[57.5, -20.2], [30, -36], [18, -36], [0, -15], [-30, 0], [-50, 8], [-61.5, 10.6]], [[88.3, 22], [95, 5], [110, -10], [140, -12], [165, -15], [178.4, -18.1]]],
    summary: 'After the abolition of slavery in British colonies, hundreds of thousands of Indians went under indenture to Mauritius, Natal, the Caribbean and Fiji. Hugh Tinker called it "a new system of slavery".',
    dispute: 'How far indenture resembled slavery is debated.', sources: ['tinker'], nodes: ['kg-mass-migration'],
  }),
  F('migrations', 'mig-europe-americas', 'Mass migration across the Atlantic', 1846, 1914, 'c. 1846–1914', 'sea', 'high', [[-8.5, 51.9], [-30, 48], [-55, 43], [-74, 40.7]], {
    region: 'global', branches: [[[8.8, 53.1], [0, 50], [-30, 45], [-74, 40.7]], [[13.5, 43.6], [8, 40], [-6, 36], [-20, 20], [-35, -10], [-58.4, -34.6]]],
    summary: 'Tens of millions of Europeans emigrated to the Americas; other great streams ran from China and India into South-East Asia and from Russia into Siberia.',
    sources: ['mckeown', 'orourke'], nodes: ['kg-mass-migration'],
  }),
  F('migrations', 'mig-chinese', 'Chinese emigration', 1850, 1940, 'c. 1850–1940', 'sea', 'high', [[118.1, 24.5], [114, 20], [108, 12], [103.8, 1.3]], {
    region: 'east-asia', branches: [[[113.3, 22.5], [130, 28], [160, 32], [-160, 33], [-122.4, 37.8]], [[118.1, 24.5], [121, 14.6]]],
    summary: 'Millions left southern China for South-East Asia and, in smaller numbers, the Americas and Australia.',
    sources: ['kuhn', 'mckeown'], nodes: ['kg-mass-migration'],
  }),
  F('migrations', 'mig-partition', 'Partition, 1947', 1947, 1948, '1947–48', 'land', 'high', [[74.3, 31.5], [75.5, 31], [77.2, 28.6]], {
    region: 'south-asia', branches: [[[77.2, 28.6], [75.8, 30.9], [74.3, 31.5]], [[88.4, 22.6], [89.5, 23.3], [90.4, 23.8]], [[90.4, 23.8], [89.3, 23.1], [88.4, 22.6]]],
    summary: 'Partition displaced perhaps 10–20 million people and killed between about 200,000 and 2 million. Oral historians recovered the experiences of women, including the tens of thousands abducted.',
    sources: ['butalia', 'khanPartition'], nodes: ['kg-partition'],
  }),
  F('migrations', 'mig-great-migration', 'The Great Migration (United States)', 1910, 1970, 'c. 1910–1970', 'land', 'high', [[-90, 32.3], [-89.5, 36], [-88, 40], [-87.6, 41.9]], {
    region: 'americas', branches: [[[-84.4, 33.7], [-83.5, 38], [-83, 42.3]], [[-80, 33], [-77, 38.9], [-75.2, 40], [-74, 40.7]]],
    summary: 'Some six million African Americans left the segregated South for cities of the North and West.',
    sources: ['wilkerson'],
  }),
];

/* -------------------------------- diffusion -------------------------------- */

export const DIFFUSION: PathFeature[] = [
  F('diffusion', 'dif-horse', 'Horses and chariots', -2000, -1200, 'c. 2000–1200 BCE', 'land', 'medium', [[59, 52.5], [60, 45], [56, 38], [46, 36], [37, 34]], {
    region: 'central-asia', what: 'technology', status: 'strong', branches: [[[59, 52.5], [78, 47], [94, 42], [104, 37], [114.3, 36.1]]],
    summary: 'Spoked-wheel chariots appear on the steppe around 2000 BCE; horse-drawn chariots reached south-west Asia within centuries and Shang China by about 1200 BCE.',
    dispute: 'Where horses were first domesticated, and by which routes chariots spread, is debated.', sources: ['anthony'], nodes: ['kg-horse'],
  }),
  F('diffusion', 'dif-alphabet', 'The alphabet spreads', -1050, -500, 'c. 1050–500 BCE', 'mixed', 'medium', [[35.6, 34.1], [30, 36.5], [25, 37.5], [23.7, 38]], {
    region: 'west-asia', what: 'writing', status: 'strong', branches: [[[23.7, 38], [18, 39.5], [12.5, 42.5]], [[35.6, 34.1], [40, 34.5], [44.5, 33], [52, 31]]],
    summary: 'In the aftermath of the Late Bronze Age collapse, Phoenician letters were adapted by Greeks and Italians, and Aramaic script spread east as a language of empire.',
    sources: ['daniels', 'cline'], nodes: ['kg-writing', 'kg-phoenicians'],
  }),
  F('diffusion', 'dif-coinage', 'Coinage from Lydia', -630, -450, 'late 7th–5th century BCE', 'land', 'medium', [[28, 38.5], [25, 38], [23.7, 38], [15, 37.5]], {
    region: 'west-asia', what: 'technology', branches: [[[28, 38.5], [36, 38], [44, 33], [52.9, 29.9]]],
    summary: 'Coins appeared in Lydia in the late 7th century BCE; Greek cities and the Persian kings soon issued their own. China and South Asia developed metal money separately.',
    sources: ['briant', 'hansenPolis'], nodes: ['kg-coinage'],
  }),
  F('diffusion', 'dif-buddhism', 'Buddhism travels east', -100, 600, 'c. 1st century BCE–600 CE', 'land', 'high', [[85, 24.7], [80, 27], [75, 31], [71.5, 34], [67, 37], [72, 38], [76, 39.5], [88, 39], [94.7, 40.1], [103.8, 36], [108.9, 34.3], [112.4, 34.6]], {
    region: 'central-asia', what: 'religion', branches: [[[112.4, 34.6], [119, 37], [125.7, 39], [127.4, 36.3], [130, 34.5], [135.8, 34.7]]],
    summary: 'Monks, merchants and Kushan patrons carried Buddhism along the overland routes to China, and from there to Korea and Japan; translation turned Indian texts into Chinese ones.',
    sources: ['zurcher', 'hansenSilk', 'sen'], nodes: ['kg-buddhism-spread', 'kg-buddha'],
  }),
  F('diffusion', 'dif-christianity', 'Early Christianity spreads', 30, 400, 'c. 30–400', 'mixed', 'high', [[35.2, 31.8], [36.2, 36.2], [33, 38.5], [29, 41], [23.7, 38], [12.5, 41.9]], {
    region: 'west-asia', what: 'religion', branches: [[[35.2, 31.8], [31.2, 30], [29.9, 31.2]], [[31.2, 30], [32.5, 24], [33, 19], [36, 15.5], [38.7, 14.1]], [[36.2, 36.2], [40, 38.5], [44.5, 40.2]]],
    summary: 'From Jerusalem to the cities of the eastern Mediterranean and Rome; Armenia and Aksum adopted Christianity as royal religions in the fourth century.',
    sources: ['maccullough'], nodes: ['kg-christianity', 'kg-aksum'],
  }),
  F('diffusion', 'dif-church-east', 'Syriac Christianity travels east', 400, 850, 'c. 400–850', 'land', 'medium', [[44, 36.5], [52, 35], [59, 36.3], [62, 37.6], [67, 39.6], [76, 39.5], [88, 39], [94.7, 40.1], [103.8, 36], [108.9, 34.3]], {
    region: 'central-asia', what: 'religion', branches: [[[52, 30], [60, 25], [70, 18], [76, 10]]],
    summary: 'The Church of the East carried Syriac Christianity across Iran and Central Asia to Tang China and to India.',
    sources: ['maccullough'], nodes: ['kg-christianity'],
  }),
  F('diffusion', 'dif-islam-west', 'Arab conquests to the west', 632, 732, '632–c. 730', 'land', 'high', [[39.8, 21.4], [38, 27], [35.5, 31], [31.2, 30], [25, 31.5], [13.2, 32.9], [10, 35.5], [3, 36.5], [-5.8, 35.8], [-5.4, 36.1], [-4.8, 37.9]], {
    region: 'africa', what: 'religion',
    summary: 'Within a century of Muḥammad\'s death in 632, caliphs ruled from Iberia to Central Asia.',
    dispute: 'Conquest is not conversion: for generations most subjects of the caliphs were Christians, Jews or Zoroastrians.', sources: ['kennedyConq', 'bulliet'], nodes: ['kg-islam-spread', 'kg-caliphate'],
  }),
  F('diffusion', 'dif-islam-east', 'Arab conquests to the east', 633, 751, '633–751', 'land', 'high', [[39.8, 21.4], [43, 26], [45.5, 31], [44.4, 33.3], [48, 34], [52, 35.5], [59, 36.3], [62, 37.6], [67, 39.6], [71, 41]], {
    region: 'west-asia', what: 'religion', branches: [[[52, 35.5], [58, 29], [63, 27], [68.4, 25.4]]],
    summary: 'Arab armies took the whole Sasanian empire within a generation; in 751 an ʿAbbāsid army defeated Tang forces at Talas in Central Asia.',
    dispute: 'Bulliet argued, from naming patterns, that Muslims became a majority in Iran only in the ninth century.', sources: ['kennedyConq', 'bulliet'], nodes: ['kg-islam-spread'],
  }),
  F('diffusion', 'dif-islam-sahel', 'Islam crosses the Sahara', 900, 1350, 'c. 900–1350', 'land', 'high', [[-4.3, 31.3], [-6, 24], [-8, 15.8], [-6, 13.5]], {
    region: 'africa', what: 'religion', branches: [[[-5, 23.6], [-3, 16.8], [0, 16.3]]],
    summary: 'Muslim merchants and scholars travelled with the caravans; rulers of the Sahel adopted Islam, often alongside older royal rituals. Mansa Musa\'s pilgrimage of 1324–25 made Mali famous in Cairo.',
    sources: ['levtzion', 'levtzionHopkins'], nodes: ['kg-islam-spread', 'kg-mali'],
  }),
  F('diffusion', 'dif-islam-ocean', 'Islam across the Indian Ocean', 800, 1500, 'c. 800–1500', 'sea', 'high', [[45, 12.8], [45.3, 2], [40.5, -2.3], [39.5, -8.9]], {
    region: 'southeast-asia', what: 'religion', branches: [[[56, 22], [66, 23], [72, 21], [76, 10], [82, 6], [95.5, 5.5], [97.1, 5.2], [102.2, 2.2]]],
    summary: 'Through trade and marriage rather than conquest, Islam took root on the Swahili coast, in Gujarat and Malabar, and in the ports of Sumatra and Melaka.',
    sources: ['hortonMiddleton', 'chaudhuri'], nodes: ['kg-islam-spread', 'kg-swahili'],
  }),
  F('diffusion', 'dif-paper', 'Paper travels west', 650, 1280, 'Central Asia by the 700s; Iberia and Italy by the 1100s–1200s', 'land', 'high', [[108.9, 34.3], [94.7, 40.1], [76, 39.5], [67, 39.65], [59, 36.3], [44.4, 33.3], [36.3, 33.5], [31.2, 30], [10.2, 36.8], [-0.5, 39], [12.9, 43.3]], {
    region: 'central-asia', what: 'technology',
    summary: 'Paper, invented in China, was probably made around Samarkand by the early eighth century and was common in Baghdad by the ninth. The tale that Chinese prisoners taken at Talas (751) taught papermaking is a later legend.',
    sources: ['bloom', 'tsien'], nodes: ['kg-paper', 'kg-translation'],
  }),
  F('diffusion', 'dif-numerals', 'Indian numerals travel west', 750, 1250, 'c. 750–1250', 'mixed', 'high', [[77, 23], [67, 25], [56, 27], [44.4, 33.3], [31.2, 30], [10.2, 36.8], [-4.8, 37.9]], {
    region: 'south-asia', what: 'idea', branches: [[[10.2, 36.8], [10.4, 43.7]]],
    summary: 'Place-value numerals with a zero, developed in India, were taken up by scholars writing in Arabic and later by Italian merchants, through works such as Fibonacci\'s Liber Abaci (1202).',
    sources: ['ifrah'], nodes: ['kg-translation'],
  }),
  F('diffusion', 'dif-translation', 'Arabic learning into Latin', 1080, 1280, 'c. 1080–1280', 'mixed', 'high', [[44.4, 33.3], [36.3, 33.5], [31.2, 30], [13.2, 32.9], [10.2, 36.8], [3, 37.5], [-4.02, 39.86], [2.35, 48.86]], {
    region: 'europe', what: 'idea', branches: [[[10.2, 36.8], [13.4, 38.1], [14.25, 40.85]]],
    summary: 'Scholars in Toledo, Sicily and southern Italy translated Arabic science and philosophy, including Arabic versions of Greek works, into Latin. This was not mere "preservation": the Arabic works were new science.',
    sources: ['gutas', 'bartlett'], nodes: ['kg-translation'],
  }),
  F('diffusion', 'dif-gunpowder', 'Gunpowder spreads west', 1040, 1350, 'c. 1040–1350', 'land', 'medium', [[114.3, 34.8], [108, 38], [102.8, 47.2], [87.6, 43.8], [76, 39.5], [62, 37.6], [51.4, 35.7], [44, 35], [33, 39], [25, 41], [14, 46], [8, 47], [2.35, 48.86]], {
    region: 'east-asia', what: 'technology', status: 'strong',
    summary: 'Gunpowder formulas are recorded in China by the eleventh century; guns appear in China, the Islamic world and Europe by the fourteenth.',
    dispute: 'The routes of transmission are inferred; the Mongol conquests are a likely carrier.', sources: ['andrade', 'needhamGun'], nodes: ['kg-gunpowder', 'debate-d9-gate'],
  }),
  F('diffusion', 'dif-printing-europe', 'Printing presses spread in Europe', 1450, 1500, 'c. 1450–1500', 'land', 'high', [[8.27, 50], [7.6, 47.6], [8.5, 45.5], [12.3, 45.4], [12.5, 41.9]], {
    region: 'europe', what: 'technology', branches: [[[8.27, 50], [4.4, 50.8], [2.35, 48.86], [-0.12, 51.51]], [[8.27, 50], [4.8, 45.8], [-1, 41.6], [-5.98, 37.4]]],
    summary: 'Movable-type printing spread from Mainz across Europe within fifty years. Woodblock printing was centuries older in China (a dated Diamond Sutra of 868), and Bi Sheng made movable clay type in the 1040s.',
    dispute: 'Whether European printing owed anything to East Asian printing is debated; no direct link is documented.',
    sources: ['eisenstein', 'tsien'], nodes: ['kg-printing'],
  }),
  F('diffusion', 'dif-sugar-islamic', 'Sugar cane moves west', 600, 1100, 'c. 600–1100', 'land', 'medium', [[85, 24], [70, 26], [60, 29], [48.5, 31.5], [36, 33], [31.2, 30], [14, 37.5], [-4, 37]], {
    region: 'west-asia', what: 'crop', status: 'disputed',
    summary: 'Sugar cane, long grown in South Asia, spread through the early Islamic world to Egypt, Sicily and al-Andalus.',
    dispute: 'Andrew Watson\'s "Arab agricultural revolution" thesis is influential and contested.', sources: ['watson', 'mintz'], nodes: ['kg-sugar'],
  }),
  F('diffusion', 'dif-sugar-atlantic', 'Sugar crosses the Atlantic', 1420, 1650, 'c. 1420–1650', 'sea', 'high', [[-16.9, 32.7], [-16, 20], [0, 5], [6.6, 0.3], [-15, -5], [-35, -9], [-38.5, -13]], {
    region: 'global', what: 'crop', branches: [[[-38.5, -13], [-45, -2], [-55, 8], [-59.6, 13.1]]],
    summary: 'Sugar plantations, first on Atlantic islands such as Madeira and São Tomé and then in Brazil and the Caribbean, consumed enslaved lives at terrible rates.',
    sources: ['mintz', 'eltisAtlas'], nodes: ['kg-sugar', 'kg-atlantic-slave-trade'],
  }),
  F('diffusion', 'dif-plague-justinian', 'The Justinianic Plague', 541, 750, '541–c. 750', 'sea', 'high', [[32.6, 31], [29.9, 31.2], [33, 33.5], [35, 34.5], [32, 36.2], [29, 41]], {
    region: 'west-asia', what: 'disease', branches: [[[29, 41], [22, 38], [16, 39], [12.5, 41.9]]],
    summary: 'Plague reached Constantinople in 542 and recurred until around 750. Ancient DNA has confirmed Yersinia pestis.',
    dispute: 'How many died, and with what consequences, is contested.', sources: ['harper', 'green'], nodes: ['kg-plague-justinian'],
  }),
  F('diffusion', 'dif-black-death', 'The Great Mortality', 1338, 1353, '1338–1353', 'mixed', 'medium', [[76.5, 42.5], [68, 44], [58, 46], [48, 46.4], [40, 46], [35.4, 45], [29, 41], [21, 38], [15.6, 38.2], [9, 41], [5.4, 43.3], [2.35, 48.86], [-0.12, 51.51]], {
    region: 'global', what: 'disease', status: 'strong',
    branches: [[[29, 41], [29.9, 31.2], [31.2, 30]], [[29.9, 31.2], [35, 33], [36.3, 33.5]], [[2.35, 48.86], [8, 50.5], [13.4, 52.5]]],
    summary: 'An ancestral strain is traced to burials of 1338–39 near Lake Issyk-Kul. The plague reached the Black Sea by 1346 and crossed most of Europe, North Africa and the Middle East by 1353.',
    dispute: 'The path from Central Eurasia to the Black Sea is inferred. Mortality estimates for Europe run from about 30 to 60 per cent.',
    sources: ['spyrou', 'green', 'dols'], nodes: ['kg-black-death', 'debate-d7-gate'],
  }),
  F('diffusion', 'dif-smallpox-americas', 'Smallpox in the Americas', 1518, 1530, '1518–c. 1530', 'mixed', 'medium', [[-70, 19], [-80, 21], [-90, 20.5], [-96.1, 19.2], [-99.1, 19.4]], {
    region: 'americas', what: 'disease', branches: [[[-99.1, 19.4], [-90, 14], [-80, 7], [-78.5, -1], [-72, -13.5]]],
    summary: 'Smallpox swept central Mexico in 1520; the Mexica ruler Cuitlahuac died of it. Epidemics had probably spread through the Andes ahead of the Spaniards.',
    sources: ['crosby', 'mcneill'], nodes: ['kg-columbian-exchange', 'debate-d8-gate'],
  }),
  F('diffusion', 'dif-american-crops', 'American crops travel the world', 1500, 1750, 'c. 1500–1750', 'sea', 'medium', [[-99, 19], [-80, 22], [-50, 30], [-20, 34], [-6, 37]], {
    region: 'global', what: 'crop', branches: [[[-38.5, -13], [-15, -10], [5, -8], [13.2, -8.8]], [[W(121), 14.6], [W(118.1), 24.5]]],
    summary: 'Maize, potatoes, cassava and chillies later fed population growth from China to Africa: part of what Crosby called the Columbian Exchange.',
    sources: ['crosby', 'mann1493'], nodes: ['kg-columbian-exchange'],
  }),
  F('diffusion', 'dif-revolutions', 'An age of Atlantic revolutions', 1776, 1826, 'c. 1776–1826', 'sea', 'medium', [[-75.2, 39.95], [-50, 45], [-20, 47], [2.35, 48.86]], {
    region: 'global', what: 'idea', status: 'disputed', branches: [[[2.35, 48.86], [-20, 35], [-50, 25], [-72.3, 19.7]], [[-4, 40.4], [-30, 25], [-60, 15], [-66.9, 10.5]], [[-4, 40.4], [-50, 25], [-99.1, 19.4]]],
    summary: 'Revolutions ran around the Atlantic: British North America, France, Saint-Domingue, Spanish America.',
    dispute: 'Whether this was one "Atlantic revolution" or connected but distinct revolutions is debated.', sources: ['hobsbawmRev', 'bayly'], nodes: ['kg-atlantic-revolutions', 'kg-haiti'],
  }),
  F('diffusion', 'dif-industrialisation', 'Industrialisation spreads', 1800, 1914, 'c. 1800–1914', 'mixed', 'high', [[-2.24, 53.48], [1, 52], [4.4, 50.8], [7, 51.4]], {
    region: 'global', what: 'technology', branches: [[[-2.24, 53.48], [-30, 50], [-60, 45], [-71.3, 42.6]], [[7, 51.4], [30, 50], [60, 45], [100, 40], [139.7, 35.7]]],
    summary: 'Machine spinning, steam power and railways spread from Britain to Belgium, the Ruhr, New England and, after 1868, Japan.',
    sources: ['allen', 'osterhammel'], nodes: ['kg-industrial-revolution', 'kg-meiji'],
  }),
];

/* ------------------------------ exploration ------------------------------ */

export const EXPLORATION: PathFeature[] = [
  F('exploration', 'exp-pytheas', 'Pytheas sails north', -330, -320, 'c. 325 BCE', 'sea', 'low', [[5.4, 43.3], [-1, 45.5], [-4.5, 48.4], [-5.7, 50.1], [-5, 54], [-3, 58.5], [-6.8, 62]], {
    region: 'europe', status: 'uncertain',
    summary: 'A Greek of Massalia (Marseille) described Britain and a northern land he called Thule.',
    dispute: 'His account survives only in fragments quoted by others; where Thule was is unknown.', sources: ['cunliffe'],
  }),
  F('exploration', 'exp-lapita', 'Lapita voyagers into the empty ocean', -1200, -800, 'by c. 850 BCE', 'sea', 'high', [[150, -4], [156, -7], [161, -10], [167, -15], [166, -21], [178, -17.8], [184.8, -21.2], [188.2, -13.8]], {
    naming: 'scholarly', region: 'oceania',
    summary: 'Seafarers who made finely stamped Lapita pottery sailed east from island Melanesia across open ocean to Fiji and Tonga, islands no humans had reached. Polynesian culture took shape among their descendants.',
    sources: ['kirch', 'gray'], nodes: ['kg-austronesian', 'kg-polynesia'],
  }),
  F('exploration', 'exp-east-polynesia', 'Voyagers settle East Polynesia', 1000, 1300, 'c. 1000–1300', 'sea', 'medium', [[188.2, -13.8], [200, -16], [210.6, -17.6], [205, 0], [204.4, 19.6]], {
    region: 'oceania', branches: [[[210.6, -17.6], [230, -22], [250.6, -27.1]], [[210.6, -17.6], [200.2, -21.2], [185, -32], [174.8, -38]]],
    summary: 'Radiocarbon dating suggests voyagers settled East Polynesia between about 1000 and 1300, reaching Rapa Nui, Hawai\'i and finally Aotearoa New Zealand.',
    dispute: 'Earlier chronologies proposed much older dates; the tracks are reconstructions, not logged voyages.', status: 'strong',
    sources: ['wilmshurst', 'kirch'], nodes: ['kg-polynesia'],
  }),
  F('exploration', 'exp-xuanzang', 'Xuanzang\'s pilgrimage to India', 629, 645, '629–645', 'land', 'high', [[108.9, 34.3], [98.5, 39.7], [94.7, 40.1], [89.2, 42.9], [82, 41.5], [77, 42.4], [69.3, 41.3], [67, 39.65], [67, 36.7], [71.5, 34], [77, 29], [85.4, 25.1]], {
    region: 'central-asia',
    summary: 'A Chinese monk walked to India to study and collect Buddhist texts, returning after sixteen years.', sources: ['sen'], nodes: ['kg-buddhism-spread'],
  }),
  F('exploration', 'exp-norse', 'Norse voyages to Vinland', 870, 1021, 'c. 870–1021', 'sea', 'high', [[5.3, 60.4], [-1.5, 60.3], [-6.8, 62], [-21.9, 64.1], [-35, 63], [-45, 61], [-52, 56], [-55.5, 51.6]], {
    region: 'americas',
    summary: 'Scandinavians settled Iceland and Greenland and reached Newfoundland, where wood at L\'Anse aux Meadows was cut in 1021.',
    sources: ['kuitems', 'hansen1000'], nodes: ['kg-norse'],
  }),
  F('exploration', 'exp-rabban-sauma', 'Rabban Ṣawma travels west', 1275, 1288, 'c. 1275–1288', 'land', 'high', [[116.4, 39.9], [98.5, 39.7], [94.7, 40.1], [76, 39.5], [62, 37.6], [46.2, 37.4], [40, 39], [29, 41], [15, 40.8], [12.5, 41.9], [2.35, 48.86], [-0.6, 44.8]], {
    region: 'central-asia',
    summary: 'A Christian monk from Khanbaliq travelled to the Ilkhanate and, as its envoy, to Constantinople, Rome and Paris: "Marco Polo in reverse".',
    sources: ['rossabi'], nodes: ['kg-mongol-empire'],
  }),
  F('exploration', 'exp-mansa-musa', 'Mansa Musa\'s pilgrimage', 1324, 1325, '1324–25', 'land', 'low', [[-8.4, 11.4], [-6, 14], [-3, 16.8], [0.3, 27.9], [10, 27], [20, 28.5], [31.2, 30], [33.5, 28], [39.8, 21.4]], {
    region: 'africa', status: 'strong',
    summary: 'The ruler of Mali travelled to Mecca by way of Cairo; al-ʿUmarī reported that the gold spent and given away there lowered its value for years.',
    dispute: 'His exact route across the Sahara is not recorded.', sources: ['levtzion', 'levtzionHopkins'], nodes: ['kg-mali'],
  }),
  F('exploration', 'exp-ibn-battuta', 'Ibn Baṭṭūṭa\'s travels', 1325, 1354, '1325–1354', 'mixed', 'medium', [[-5.8, 35.8], [3, 36.7], [10.2, 36.8], [20, 32], [31.2, 30], [36.3, 33.5], [39.6, 24.5], [39.8, 21.4], [44.4, 33.3], [32.8, 39.9], [45, 46.5], [62, 37.6], [69.2, 34.5], [77.2, 28.6], [75.8, 11.25], [73.5, 4.2], [80, 7]], {
    region: 'global', status: 'disputed', branches: [[[-5.8, 35.8], [-4.3, 31.3], [-5, 23.6], [-6, 15.5], [-8.4, 11.4], [-3, 16.8]]],
    summary: 'He left Tangier in 1325 and travelled for nearly thirty years, ending in Mali. His Riḥla was dictated to Ibn Juzayy, who shaped the text and borrowed from earlier writers.',
    dispute: 'Scholars doubt some journeys, notably parts of the China section, which is not drawn.', sources: ['dunn'], nodes: ['kg-ibn-battuta'],
  }),
  F('exploration', 'exp-zheng-he', 'Zheng He\'s fleets', 1405, 1433, '1405–1433', 'sea', 'high', [[118.8, 32], [121.5, 25], [114, 18], [109.2, 13.8], [104, 5], [102.2, 2.2], [95.3, 5.5], [80, 6], [75.8, 11.25], [65, 18], [56.3, 27.1]], {
    region: 'global', branches: [[[75.8, 11.25], [60, 13], [45, 12.8]], [[60, 13], [50, 6], [45.3, 2], [40.1, -3.2]]],
    summary: 'Seven voyages with tens of thousands of men to South-East Asia, India, Arabia and East Africa: projecting imperial prestige and enrolling "tributaries", not discovering or colonising.',
    sources: ['dreyer', 'brook'], nodes: ['kg-zheng-he'],
  }),
  F('exploration', 'exp-columbus', 'Columbus crosses the Atlantic', 1492, 1493, '1492–93', 'sea', 'high', [[-6.9, 37.2], [-13, 32], [-17.1, 28.1], [-30, 27], [-50, 26], [-65, 25], [-74.5, 24], [-77, 21.5], [-72.5, 19.8]], {
    region: 'americas',
    summary: 'Sailing for Castile, Columbus reached the Bahamas, Cuba and Hispaniola, beginning lasting contact between the hemispheres.',
    sources: ['fernandezCol', 'crosby'], nodes: ['kg-columbian-exchange'],
  }),
  F('exploration', 'exp-da-gama', 'Vasco da Gama reaches India', 1497, 1499, '1497–99', 'sea', 'high', [[-9.1, 38.7], [-16, 28], [-23.5, 15], [-28, -2], [-30, -15], [-20, -28], [0, -35], [18.5, -34.6], [28, -33], [35.5, -24], [40.7, -15], [40.1, -3.2], [55, 8], [70, 11], [75.8, 11.25]], {
    region: 'global',
    summary: 'A Portuguese fleet rounded the Cape and, with a pilot engaged at Malindi, crossed to Calicut.', sources: ['subrahmanyam'], nodes: ['kg-da-gama'],
  }),
  F('exploration', 'exp-magellan', 'Magellan and Elcano: around the world', 1519, 1522, '1519–22', 'sea', 'high', [[-6, 37.4], [-15, 28], [-30, 0], [-43.2, -22.9], [-58, -35], [-67.5, -49.3], [-70.9, -53.3], [-76, -52], [-82, -40], [-100, -20], [-140, -8], [-180, 5], [W(144.8), 13.4], [W(123.9), 10.3], [W(127.4), 0.8], [W(125), -9], [W(100), -20], [W(40), -35], [W(18.5), -34.6], [W(10), -20], [W(-15), 0], [W(-20), 25], [W(-6), 37.4]], {
    region: 'global',
    summary: 'A Spanish expedition crossed the Pacific; Magellan was killed at Mactan in the Philippines in 1521, and Juan Sebastián Elcano brought one ship home in 1522.',
    sources: ['fernandezPath'], nodes: ['kg-silver'],
  }),
  F('exploration', 'exp-cook', 'Cook\'s first Pacific voyage', 1768, 1771, '1768–71', 'sea', 'high', [[-4.1, 50.4], [-17, 28], [-43.2, -22.9], [-67, -56.5], [-110, -40], [-149.4, -17.6], [W(178), -38.7], [W(172), -41], [W(151.2), -34], [W(146), -18], [W(142.5), -10.6], [W(106.8), -6.1], [W(60), -30], [W(18.5), -34.4], [W(-5), 0], [W(-15), 30], [W(-4.1), 50.4]], {
    region: 'oceania',
    summary: 'James Cook observed the transit of Venus from Tahiti in 1769, then charted New Zealand and the east coast of Australia, claiming it for Britain without the consent of its peoples.',
    sources: ['beaglehole'], nodes: ['kg-polynesia'],
  }),
];

/* ----------------------------- infrastructure ----------------------------- */

export const INFRASTRUCTURE: PathFeature[] = [
  F('infrastructure', 'inf-royal-road', 'The Persian Royal Road', -520, -330, 'c. 500 BCE', 'land', 'medium', [[28.04, 38.49], [32.5, 39.5], [35.5, 38.7], [38.3, 37.3], [40.2, 37.9], [43.1, 36.4], [45, 34.5], [48.25, 32.19]], {
    region: 'west-asia', what: 'road',
    summary: 'Herodotus describes a road from Sardis to Susa with royal stations along it; the Persepolis tablets record travellers drawing rations on the roads.',
    dispute: 'Its exact course is reconstructed.', sources: ['briant'], nodes: ['kg-royal-road', 'kg-persia'],
  }),
  F('infrastructure', 'inf-roman-roads', 'Roman roads', -312, 450, '312 BCE–5th century CE', 'land', 'high', [[12.5, 41.9], [14, 41.2], [15.8, 41], [17.94, 40.63]], {
    region: 'europe', what: 'road',
    branches: [[[19.45, 41.32], [20.8, 41.1], [22.94, 40.64], [26, 40.9], [28.97, 41.01]], [[12.5, 41.9], [11, 43.7], [8.9, 44.4], [7, 43.7], [4.4, 43.8], [3, 43.2], [2.2, 41.4], [0.7, 41.1], [-0.4, 39.5]], [[12.5, 41.9], [12.2, 44], [11.3, 44.5], [9.2, 45.5], [6.1, 46.2], [4.8, 45.8], [2.35, 48.86], [1.9, 50.9]], [[1.3, 51.1], [-0.12, 51.51], [-1.5, 53], [-1.1, 54]]],
    summary: 'Built for armies and officials and used by everyone; the Via Appia was begun in 312 BCE. ORBIS models travel times across the network.',
    sources: ['barrington', 'orbis'], nodes: ['kg-rome'],
  }),
  F('infrastructure', 'inf-han-wall', 'Qin and Han walls', -214, 220, 'c. 214 BCE–220 CE', 'land', 'medium', [[94, 40.2], [98.5, 39.8], [103.5, 38], [106, 38.5], [110, 40.5], [114, 41], [118, 40.8], [122, 41.5]], {
    region: 'east-asia', what: 'wall',
    summary: 'Rammed-earth walls and beacon lines guarded the frontier and the Gansu corridor towards Dunhuang.',
    dispute: 'Arthur Waldron showed that the single, ancient "Great Wall" is a modern myth: many walls were built by different states at different times.', sources: ['waldron', 'lovell'], nodes: ['kg-han'],
  }),
  F('infrastructure', 'inf-grand-canal', 'The Grand Canal', 605, 1900, 'from the early 600s', 'river', 'high', [[120.16, 30.27], [120.3, 31.6], [119.4, 32.4], [118.4, 33.8], [116.5, 34.3], [114.3, 34.8], [112.45, 34.62]], {
    region: 'east-asia', what: 'canal', branches: [[[114.3, 34.8], [115.5, 37.5], [116.4, 39.9]]],
    summary: 'The Sui joined older canals into a network linking the rice of the Yangzi to the northern capitals; later dynasties rebuilt it towards Beijing.',
    sources: ['wright', 'elvin'], nodes: ['kg-tang', 'kg-song'],
  }),
  F('infrastructure', 'inf-qhapaq-nan', 'The Qhapaq Ñan (Inca roads)', 1438, 1533, 'c. 1438–1533', 'land', 'high', [[-78.5, -0.2], [-78.9, -2.9], [-78.5, -7.2], [-77.5, -9.5], [-75.2, -12], [-72, -13.5], [-69.5, -16], [-67, -20], [-65.5, -24.5], [-68.8, -32.9], [-70.6, -33.4]], {
    region: 'americas', what: 'road', branches: [[[-80.5, -5], [-79, -8], [-77, -12], [-76, -14], [-71, -17.5], [-70.3, -18.5]]],
    summary: 'A road network of some 30,000 km or more carried armies, officials and relay runners (chaskis).', sources: ['hyslop', 'daltroy'], nodes: ['kg-inca'],
  }),
  F('infrastructure', 'inf-ming-wall', 'Ming walls', 1449, 1644, 'mostly 16th century', 'land', 'high', [[98.2, 39.8], [103, 37.5], [106, 38.4], [110.5, 39.5], [114, 40.6], [116.5, 40.4], [119.8, 40]], {
    region: 'east-asia', what: 'wall',
    summary: 'The brick and stone walls most visitors see today were built mainly by the Ming, against Mongol raids.', sources: ['waldron', 'lovell'],
  }),
  F('infrastructure', 'inf-indian-rail', 'Railways in British India', 1853, 2025, 'from 1853', 'land', 'high', [[72.88, 19], [73.8, 18.5], [76, 17.5], [78.5, 17.4], [80.3, 13.1]], {
    region: 'south-asia', what: 'rail', branches: [[[72.88, 19], [75.8, 21], [79.9, 23.2], [82.9, 25.3], [88.36, 22.57]], [[88.36, 22.57], [83, 25.4], [80.3, 26.4], [77.2, 28.6], [74.3, 31.5]]],
    summary: 'Built from 1853 with guaranteed returns for British investors, for trade, troops and, during famines, grain exports as well as relief.', sources: ['kerr', 'davis'], nodes: ['kg-steam-and-wire', 'kg-1857'],
  }),
  F('infrastructure', 'inf-cable-1866', 'The Atlantic telegraph', 1866, 2025, 'from 1866', 'sea', 'high', [[-10.3, 51.9], [-25, 52], [-40, 51], [-53.37, 47.88]], {
    region: 'global', what: 'cable', branches: [[[-5.6, 36], [5, 37.5], [14.5, 35.9], [32.3, 31.3], [32.55, 29.95], [43.3, 12.7], [45, 12.8], [60, 16], [72.8, 18.9]]],
    summary: 'A lasting cable joined Ireland to Newfoundland in 1866; a line to India followed by 1870. Messages that had taken weeks took minutes.', sources: ['headrickWire'], nodes: ['kg-steam-and-wire'],
  }),
  F('infrastructure', 'inf-suez', 'The Suez Canal', 1869, 2025, 'from 1869', 'river', 'high', [[32.3, 31.26], [32.3, 30.6], [32.55, 29.97]], {
    region: 'africa', what: 'canal', summary: 'Opened in 1869, joining the Mediterranean to the Red Sea.', sources: ['headrick', 'osterhammel'], nodes: ['kg-steam-and-wire'],
  }),
  F('infrastructure', 'inf-us-rail', 'The first transcontinental railroad', 1869, 2025, 'from 1869', 'land', 'high', [[-95.9, 41.25], [-104.8, 41.1], [-112.5, 41.6], [-117, 40.8], [-121.5, 38.6]], {
    region: 'americas', what: 'rail', summary: 'Completed in 1869, largely by Chinese and Irish labourers, across lands of Native nations.', sources: ['osterhammel'],
  }),
  F('infrastructure', 'inf-trans-siberian', 'The Trans-Siberian railway', 1891, 2025, 'from 1891', 'land', 'high', [[37.6, 55.75], [49.1, 55.8], [61.4, 55.2], [73.4, 55], [82.9, 55], [92.9, 56], [104.3, 52.3], [113.5, 52], [127.5, 50.3], [132, 48.5], [131.9, 43.1]], {
    region: 'central-asia', what: 'rail', summary: 'Begun in 1891 to bind Siberia and the Pacific coast to European Russia and to encourage settlement.', sources: ['marks'], nodes: ['kg-steam-and-wire'],
  }),
  F('infrastructure', 'inf-panama', 'The Panama Canal', 1914, 2025, 'from 1914', 'river', 'high', [[-79.9, 9.35], [-79.7, 9.1], [-79.55, 8.95]], {
    region: 'americas', what: 'canal', summary: 'Opened in 1914 after a construction effort in which thousands of workers died.', sources: ['osterhammel'],
  }),
  F('infrastructure', 'inf-internet', 'Undersea data cables', 1988, 2025, 'from the late 1980s', 'sea', 'high', [[-74, 40.4], [-50, 44], [-25, 50], [-10, 51.8], [-5.5, 50.1]], {
    region: 'global', what: 'cable',
    branches: [[[-118.4, 33.9], [-140, 28], [-157.9, 21.3], [-180, 30], [W(139.8), 35]], [[103.8, 1.3], [90, 5], [80, 6], [72.9, 19], [60, 14], [43.3, 12.7], [38, 21], [32.55, 29.95], [32.3, 31.3], [20, 34], [5.4, 43.3]]],
    summary: 'Fibre-optic cables under the oceans carry almost all intercontinental internet traffic; the "cloud" lies on the seabed.', sources: ['blum'], nodes: ['kg-globalisation'],
  }),
];
