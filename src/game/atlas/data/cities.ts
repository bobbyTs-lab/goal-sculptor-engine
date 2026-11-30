import type { City, PopEstimate, RegionId } from '../types';

type Opts = Partial<City> & { summary: string; region: RegionId };

const E = (year: number, low: number, high: number, sources: string[], note?: string): PopEstimate => (note ? { year, low, high, sources, note } : { year, low, high, sources });

function C(id: string, name: string, from: number, to: number, when: string, lon: number, lat: number, estimates: PopEstimate[], o: Opts): City {
  // A city's sources are its own plus every source behind its estimates.
  const sources = [...new Set([...(o.sources || []), ...estimates.flatMap((e) => e.sources)])];
  return { id, layer: 'cities', name, naming: 'period', from, to, when, lon, lat, estimates, status: 'uncertain', ...o, sources };
}

const UN = 'Urban agglomeration, UN estimate for 2018.';

/**
 * Major cities. A city is shown in the periods when it was among the
 * notable cities of its region; its marker uses the estimate nearest the
 * snapshot (if it falls in the period), or a hollow marker when there is none.
 * Pre-census figures are wide on purpose: they are envelopes of published
 * estimates, not counts.
 */
export const CITIES: City[] = [
  C('city-catal', 'Çatalhöyük', -7100, -5950, 'c. 7100–5950 BCE', 32.83, 37.67, [E(-6500, 3500, 8000, ['hodder'], 'At its height, on the excavators\' estimates.')], {
    region: 'west-asia', status: 'strong', naming: 'later', nameNote: 'A modern Turkish name ("fork mound").',
    summary: 'Mud-brick houses packed together without streets, entered by ladders through the roofs. A large village or an early town: the label is itself a question.', nodes: ['kg-catal'],
  }),
  C('city-uruk', 'Uruk', -4000, 300, 'c. 4000 BCE–300 CE', 45.64, 31.32, [E(-2800, 40000, 80000, ['modelski', 'algaze08'], 'Modelski\'s compilation puts Uruk near 80,000 by about 2800 BCE; others are lower.')], {
    region: 'west-asia', status: 'uncertain', nameNote: 'Sumerian Unug; the modern site is Warka.',
    summary: 'About five thousand archaic tablets of c. 3300–3000 BCE survive here, most recording rations, fields, livestock and labour.', nodes: ['kg-uruk', 'kg-writing'],
  }),
  C('city-mohenjo', 'Mohenjo-daro', -2600, -1900, 'c. 2600–1900 BCE', 68.14, 27.33, [E(-2300, 20000, 40000, ['kenoyer', 'possehl'], 'Estimates depend on assumed house densities.')], {
    region: 'south-asia', naming: 'later', nameNote: 'A modern Sindhi name, often glossed "mound of the dead".',
    summary: 'A planned city of baked brick with drains along its streets and no obvious royal palace.', nodes: ['kg-indus'],
  }),
  C('city-anyang', 'Anyang (Yinxu)', -1250, -1046, 'c. 1250–1046 BCE', 114.31, 36.12, [], {
    region: 'east-asia', status: 'strong', naming: 'later', nameNote: 'Yinxu, "the ruins of Yin", is a later name.',
    noEstimate: 'The extent of the late Shang capital is still being mapped; population figures would be guesses.',
    summary: 'Capital of the late Shang kings and source of most oracle-bone inscriptions; the tomb of Lady Hao was found intact here in 1976.', sources: ['keightley'], nodes: ['kg-oracle-bones'],
  }),
  C('city-athens', 'Athens', -800, 400, 'c. 800 BCE–400 CE', 23.73, 37.98, [], {
    region: 'europe', status: 'strong',
    noEstimate: 'Only adult male citizens are roughly countable: perhaps 30,000–60,000 men around 430 BCE, in a population including women, resident foreigners and tens of thousands of enslaved people.',
    summary: 'A democracy for adult male citizens from 508/507 BCE; tens of thousands of enslaved people worked its households, workshops and silver mines.', sources: ['hansenPolis', 'cartledge'], nodes: ['kg-athens-democracy'],
  }),
  C('city-pataliputra', 'Pataliputra', -490, 500, 'c. 490 BCE–500 CE', 85.14, 25.6, [], {
    region: 'south-asia', status: 'strong', nameNote: 'Today\'s Patna.',
    noEstimate: 'Megasthenes described a vast walled city, but his account survives only in fragments quoted by later writers.',
    summary: 'Capital of Magadha and then of the Maurya emperors.', sources: ['thapar'], nodes: ['kg-ashoka'],
  }),
  C('city-rome', 'Rome', -500, 500, 'to c. 500 CE (as shown)', 12.48, 41.89, [E(100, 450000, 1000000, ['storey', 'beard'], 'The conventional figure is about a million; Glenn Storey (1997), working from housing densities, argued for about 450,000.')], {
    region: 'europe', status: 'disputed', dispute: '"Great Rome" and "little Rome" estimates differ by a factor of two.',
    summary: 'Capital of an empire of perhaps 60–75 million, fed by grain shipped from Egypt and North Africa.', nodes: ['kg-rome'],
  }),
  C('city-alexandria', 'Alexandria', -331, 700, '331 BCE–700 CE (as shown)', 29.92, 31.2, [E(100, 300000, 600000, ['modelski', 'chandler'], 'Diodorus, in the first century BCE, put its free population at 300,000; modern estimates vary.')], {
    region: 'africa', status: 'uncertain',
    summary: 'Founded by Alexander; the port through which Egypt\'s grain and India\'s goods reached the Mediterranean.', nodes: ['kg-monsoon-trade'],
  }),
  C('city-changan', 'Chang\'an', -202, 904, '202 BCE–904 CE', 108.94, 34.27, [
    E(2, 240000, 400000, ['lewisHan'], 'The Han census of 2 CE lists about 246,000 people for Chang\'an county; how much of the city that covers is debated.'),
    E(750, 800000, 1000000, ['lewisTang'], 'Within the walls; some estimates add a further million or more in the suburbs.'),
  ], {
    region: 'east-asia', nameNote: 'Renamed Xi\'an ("western peace") under the Ming.',
    summary: 'Capital of the Han and the Tang. Contemporaries around 750 called it a "million-man city".', nodes: ['kg-han', 'kg-tang', 'kg-silk-roads'],
  }),
  C('city-teotihuacan', 'Teotihuacan', -100, 550, 'c. 100 BCE–550 CE', -98.84, 19.69, [E(400, 75000, 125000, ['millon', 'cowgill'], 'René Millon\'s mapping project suggested about 125,000; George Cowgill favoured about 100,000.')], {
    region: 'americas', naming: 'later', nameNote: 'A Nahuatl name given by the Mexica centuries later; its own name is unknown.',
    summary: 'Some 2,300 apartment compounds, with neighbourhoods of migrants from Oaxaca and the Gulf coast.', nodes: ['kg-teotihuacan'],
  }),
  C('city-tikal', 'Tikal', 200, 900, 'c. 200–900', -89.62, 17.22, [], {
    region: 'americas', status: 'strong', nameNote: 'Its ancient name was probably Yax Mutul.',
    noEstimate: 'Estimates vary with the area counted; airborne lidar has revealed far denser surrounding settlement than once thought.',
    summary: 'A great Classic Maya city; inscriptions record the arrival of Teotihuacan-linked lords in 378 CE.', sources: ['martinGrube'], nodes: ['kg-maya'],
  }),
  C('city-jenne-jeno', 'Jenné-jeno', -250, 1400, 'c. 250 BCE–1400 CE', -4.55, 13.9, [], {
    region: 'africa', status: 'strong', naming: 'later', nameNote: '"Ancient Jenné", a modern name.',
    noEstimate: 'Surveys show a cluster of linked settlements; population figures are speculative.',
    summary: 'One of West Africa\'s oldest known cities. Its excavators argued that it grew through regional trade, before Arab merchants crossed the Sahara.', sources: ['mcintosh'], nodes: ['kg-trans-saharan'],
  }),
  C('city-constantinople', 'Constantinople', 330, 2025, 'from 330 CE', 28.97, 41.01, [
    E(500, 300000, 500000, ['chandler', 'herrin'], 'Estimates commonly range from about 300,000 to half a million.'),
    E(1450, 40000, 70000, ['finkel'], 'Much shrunken before the Ottoman conquest.'),
    E(1550, 400000, 700000, ['finkel', 'chandler'], 'Repopulated as the Ottoman capital; estimates vary.'),
    E(2018, 14500000, 15200000, ['wup'], UN),
  ], {
    region: 'europe', names: [{ until: 1453, name: 'Constantinople', note: 'Konstantinoupolis to its Greek-speaking inhabitants.' }, { until: 9999, name: 'Istanbul', note: 'Ottoman documents also called it Kostantiniyye.' }],
    summary: 'Capital of the eastern Roman empire for over a thousand years, then of the Ottomans.', nodes: ['kg-byzantium', 'kg-fall-constantinople'],
  }),
  C('city-baghdad', 'Baghdad', 762, 1500, '762–1500 (as shown)', 44.36, 33.31, [E(900, 200000, 1000000, ['chandler', 'modelski', 'lassner'], 'Published estimates differ by a factor of five; the standard compilations disagree sharply.')], {
    region: 'west-asia', status: 'disputed', nameNote: 'Officially Madīnat al-Salām, "the city of peace".',
    dispute: 'No census survives; every figure rests on assumptions about area and density.',
    summary: 'Founded by al-Manṣūr in 762 as a round city on the Tigris; a centre of translation and paper.', nodes: ['kg-baghdad', 'kg-translation'],
  }),
  C('city-cordoba', 'Córdoba', 756, 1236, '756–1236', -4.78, 37.88, [E(1000, 100000, 450000, ['chandler', 'brice'], 'High figures in older compilations are much disputed.')], {
    region: 'europe', status: 'disputed', dispute: 'Estimates range from about 100,000 to 450,000.',
    summary: 'Capital of the Umayyad emirate and, from 929, caliphate of al-Andalus.', nodes: ['kg-caliphate'],
  }),
  C('city-fustat', 'Fustat and Cairo', 641, 2025, 'from 641', 31.23, 30.03, [
    E(1340, 200000, 500000, ['dols', 'chandler'], 'Before the plague of 1348; estimates vary widely.'),
    E(2018, 19900000, 20200000, ['wup'], UN),
  ], {
    region: 'africa', names: [{ until: 969, name: 'Fustat', note: 'Founded as a garrison town after the Arab conquest.' }, { until: 1600, name: 'Fustat and Cairo', note: 'Cairo was founded beside Fustat by the Fāṭimids in 969.' }, { until: 9999, name: 'Cairo' }],
    summary: 'Fustat\'s synagogue storeroom, the Cairo Geniza, kept papers for centuries: letters of traders who sailed to India.', nodes: ['kg-geniza'],
  }),
  C('city-kaifeng', 'Kaifeng', 960, 1127, '960–1127 (as capital)', 114.31, 34.8, [E(1100, 500000, 1200000, ['kuhnSong', 'chandler'], 'Estimates for the Northern Song capital vary widely.')], {
    region: 'east-asia', summary: 'The Northern Song capital, a commercial city of canals and markets, taken by the Jurchen Jin in 1127.', nodes: ['kg-song'],
  }),
  C('city-hangzhou', 'Hangzhou (Lin\'an)', 1127, 1500, '1127–1500 (as shown)', 120.16, 30.27, [E(1270, 500000, 1500000, ['gernet', 'chandler'], 'Jacques Gernet\'s classic study suggested well over a million; estimates vary.')], {
    region: 'east-asia', nameNote: 'Lin\'an was its name as the Southern Song capital; Marco Polo\'s book calls it Quinsai.',
    summary: 'The Southern Song capital, perhaps the largest city in the world in the thirteenth century.', nodes: ['kg-song'],
  }),
  C('city-angkor', 'Angkor', 802, 1431, '802–1431', 103.87, 13.41, [E(1250, 700000, 900000, ['klassen'], 'For the 3,000 km² Greater Angkor Region: a vast, low-density urban landscape.')], {
    region: 'southeast-asia', status: 'strong',
    summary: 'Airborne lidar since 2012 revealed a low-density city of canals, reservoirs and neighbourhoods around the temples.', nodes: ['kg-angkor'],
  }),
  C('city-cahokia', 'Cahokia', 1050, 1350, 'c. 1050–1350', -90.06, 38.66, [E(1100, 8000, 20000, ['pauketat'], 'Many estimates fall between 10,000 and 20,000; some are lower, and higher ones count outlying towns.')], {
    region: 'americas', naming: 'later', nameNote: 'Named after the Cahokia, an Illinois people of a much later time.',
    summary: 'Rebuilt around 1050 as a planned city of plazas and earthen mounds, the largest north of Mexico.', nodes: ['kg-cahokia'],
  }),
  C('city-karakorum', 'Karakorum', 1220, 1388, 'c. 1220–1388', 102.83, 47.2, [], {
    region: 'central-asia', status: 'strong', noEstimate: 'A capital of tents and buildings whose population swelled and shrank with the court.',
    summary: 'The Mongol capital in the Orkhon valley, visited by envoys, merchants and missionaries from across Eurasia.', sources: ['may', 'allsen'], nodes: ['kg-mongol-empire'],
  }),
  C('city-paris', 'Paris', 1100, 1800, '1100–1800 (as shown)', 2.35, 48.86, [E(1328, 150000, 250000, ['chandler'], 'From a hearth count of 1328; the multipliers used are debated.')], {
    region: 'europe', summary: 'The largest city of Latin Christendom around 1300.', nodes: ['kg-black-death'],
  }),
  C('city-venice', 'Venice', 900, 1800, '900–1800 (as shown)', 12.34, 45.44, [E(1500, 100000, 150000, ['chandler'])], {
    region: 'europe', summary: 'A merchant republic that traded with Alexandria, Constantinople and the Black Sea.', nodes: ['kg-black-death'],
  }),
  C('city-great-zimbabwe', 'Great Zimbabwe', 1100, 1450, 'c. 1100–1450', 30.93, -20.27, [E(1350, 5000, 18000, ['chirikure', 'pikirayi'], 'A traditional estimate of about 18,000; Chirikure and colleagues (2017) argued for no more than 10,000.')], {
    region: 'africa', status: 'disputed', nameNote: 'From Shona dzimba dza mabwe, usually glossed "houses of stone".',
    summary: 'Dry-stone walls built by ancestors of the Shona-speaking peoples; colonial writers falsely credited foreigners.', nodes: ['kg-great-zimbabwe'],
  }),
  C('city-tenochtitlan', 'Mexico-Tenochtitlan', 1325, 2025, 'from c. 1325', -99.13, 19.43, [
    E(1519, 100000, 300000, ['townsend', 'chandler'], 'Most estimates exceed 150,000–200,000 (one survey arrives at about 212,500); a minority argue for under 100,000.'),
    E(2018, 21400000, 21700000, ['wup'], UN),
  ], {
    region: 'americas', status: 'disputed', names: [{ until: 1521, name: 'Mexico-Tenochtitlan', note: 'With its sister city Tlatelolco, on an island in Lake Texcoco.' }, { until: 9999, name: 'Mexico City', note: 'Razed in 1521 and rebuilt as Spanish Mexico City.' }],
    summary: 'Founded, by Mexica tradition, around 1325; fed partly by chinampa farming.', nodes: ['kg-tenochtitlan'],
  }),
  C('city-vijayanagara', 'Vijayanagara', 1336, 1565, 'c. 1336–1565', 76.47, 15.33, [], {
    region: 'south-asia', status: 'strong', noEstimate: 'Visitors such as Domingo Paes (c. 1520) compared it to Rome; modern estimates vary too widely to give.',
    summary: 'Capital of a south Indian empire, probably one of the largest cities in the world around 1500.', sources: ['stein'],
  }),
  C('city-timbuktu', 'Timbuktu', 1300, 1600, '1300–1600 (as shown)', -3.0, 16.77, [], {
    region: 'africa', status: 'strong', noEstimate: 'No reliable figures; its scholars and manuscripts are better documented than its population.',
    summary: 'A city of scholars and manuscripts on the Saharan routes; in 2012–13 librarians smuggled hundreds of thousands of manuscripts to safety.', sources: ['hunwick'], nodes: ['kg-timbuktu'],
  }),
  C('city-potosi', 'Potosí', 1545, 1800, '1545–1800 (as shown)', -65.75, -19.58, [E(1610, 100000, 160000, ['lane'], 'Perhaps over 100,000 around 1600; higher contemporary claims are debated.')], {
    region: 'americas', status: 'disputed',
    summary: 'A mining city at about 4,000 metres beneath the Cerro Rico, worked through the forced mit\'a draft.', nodes: ['kg-silver'],
  }),
  C('city-manila', 'Manila', 1571, 2025, 'from 1571', 120.98, 14.6, [E(2018, 13300000, 13600000, ['wup'], UN)], {
    region: 'southeast-asia', status: 'strong',
    summary: 'Founded as a Spanish city in 1571; Flynn and Giráldez argued that this permanently linked all the populated continents.', nodes: ['kg-silver'],
  }),
  C('city-edo', 'Edo', 1600, 2025, 'from c. 1600', 139.69, 35.69, [
    E(1720, 800000, 1300000, ['rozman'], 'Around a million, perhaps half of them in samurai households.'),
    E(2018, 37300000, 37600000, ['wup'], UN),
  ], {
    region: 'east-asia', status: 'strong', names: [{ until: 1868, name: 'Edo' }, { until: 9999, name: 'Tokyo', note: 'Renamed Tokyo, "eastern capital", in 1868.' }],
    summary: 'Seat of the Tokugawa shoguns; today the largest urban agglomeration in the world.', nodes: ['kg-meiji'],
  }),
  C('city-beijing', 'Beijing', 1421, 2025, 'from 1421 (as capital)', 116.4, 39.9, [
    E(1800, 700000, 1100000, ['rozman', 'chandler']),
    E(2018, 19500000, 19700000, ['wup'], UN),
  ], {
    region: 'east-asia', status: 'strong', summary: 'Capital of the Ming from 1421, then of the Qing.', nodes: ['kg-qing'],
  }),
  C('city-london', 'London', 1100, 2025, 'from 1100 (as shown)', -0.12, 51.51, [
    E(1801, 960000, 1100000, ['briggs', 'chandler'], 'The first census, 1801; the figure depends on where the boundary is drawn.'),
    E(1901, 4500000, 6500000, ['briggs'], 'About 4.5 million in the County of London; about 6.5 million in Greater London.'),
    E(2018, 8900000, 9100000, ['wup'], UN),
  ], {
    region: 'europe', status: 'consensus', summary: 'An imperial and financial capital whose growth Wrigley tied to the transformation of the English economy.', nodes: ['kg-industrial-revolution'],
  }),
  C('city-manchester', 'Manchester', 1750, 1914, '1750–1914 (as shown)', -2.24, 53.48, [E(1851, 300000, 400000, ['briggs'], 'About 300,000 in the borough at the census of 1851; more with Salford.')], {
    region: 'europe', status: 'consensus', summary: '"Cottonopolis": mills and warehouses that spun cotton grown by enslaved people in the American South.', nodes: ['kg-industrial-revolution', 'kg-cotton'],
  }),
  C('city-new-york', 'New York', 1625, 2025, 'from 1625', -74.0, 40.71, [
    E(1900, 3400000, 3500000, ['chandler'], 'Greater New York at the census of 1900.'),
    E(2018, 18700000, 18900000, ['wup'], 'New York–Newark urban agglomeration, UN estimate for 2018.'),
  ], {
    region: 'americas', status: 'consensus', names: [{ until: 1664, name: 'New Amsterdam' }, { until: 9999, name: 'New York' }],
    summary: 'A port of entry for millions of migrants between 1850 and 1914.', nodes: ['kg-mass-migration'],
  }),
  C('city-lagos', 'Lagos', 1950, 2025, 'from 1950 (as shown)', 3.38, 6.52, [E(2018, 13300000, 13600000, ['wup'], UN)], {
    region: 'africa', status: 'consensus', summary: 'One of the fastest-growing cities in the world.', nodes: ['kg-urban-majority'],
  }),
  C('city-kinshasa', 'Kinshasa', 1950, 2025, 'from 1950 (as shown)', 15.31, -4.32, [E(2018, 13000000, 13300000, ['wup'], UN)], {
    region: 'africa', status: 'consensus', names: [{ until: 1966, name: 'Léopoldville' }, { until: 9999, name: 'Kinshasa' }],
    summary: 'Founded as a colonial station named after Leopold II; renamed in 1966.', nodes: ['kg-urban-majority'],
  }),
  C('city-delhi', 'Delhi', 1950, 2025, 'from 1950 (as shown)', 77.21, 28.61, [E(2018, 28300000, 28700000, ['wup'], UN)], {
    region: 'south-asia', status: 'consensus', summary: 'The second-largest urban agglomeration in the world on UN estimates.', nodes: ['kg-urban-majority'],
  }),
  C('city-shanghai', 'Shanghai', 1850, 2025, 'from 1850 (as shown)', 121.47, 31.23, [E(2018, 25400000, 25800000, ['wup'], UN)], {
    region: 'east-asia', status: 'consensus', summary: 'Opened as a treaty port in 1842; today one of the largest cities in the world.', nodes: ['kg-opium-wars', 'kg-urban-majority'],
  }),
  C('city-sao-paulo', 'São Paulo', 1950, 2025, 'from 1950 (as shown)', -46.63, -23.55, [E(2018, 21500000, 21800000, ['wup'], UN)], {
    region: 'americas', status: 'consensus', summary: 'The largest city in the southern hemisphere.', nodes: ['kg-urban-majority'],
  }),
  C('city-dhaka', 'Dhaka', 1950, 2025, 'from 1950 (as shown)', 90.41, 23.81, [E(2018, 19400000, 19700000, ['wup'], UN)], {
    region: 'south-asia', status: 'consensus', summary: 'Capital of Bangladesh since 1971.', nodes: ['kg-urban-majority'],
  }),
  C('city-mumbai', 'Mumbai', 1950, 2025, 'from 1950 (as shown)', 72.88, 19.08, [E(2018, 19800000, 20100000, ['wup'], UN)], {
    region: 'south-asia', status: 'consensus', names: [{ until: 1995, name: 'Bombay' }, { until: 9999, name: 'Mumbai' }],
    summary: 'India\'s commercial capital.', nodes: ['kg-urban-majority'],
  }),
];
