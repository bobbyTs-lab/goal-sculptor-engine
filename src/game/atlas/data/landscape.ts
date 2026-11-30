import type { AgriOrigin, EnvFeature, RegionId } from '../types';
import { bp } from '../types';

type AOpts = Partial<AgriOrigin> & { summary: string; sources: string[]; region: RegionId };

function A(id: string, name: string, from: number, when: string, lon: number, lat: number, r: number, crops: string[], independent: AgriOrigin['independent'], o: AOpts): AgriOrigin {
  return { id, layer: 'agriculture', name, naming: 'scholarly', from, to: 2025, when, lon, lat, radiusKm: r, crops, independent, status: 'consensus', ...o };
}

/**
 * Centres of domestication. Farming "arose independently in at least seven
 * regions — and, on broader definitions, many more" (Age II codex). Once
 * begun, a centre stays on the map in later periods.
 */
export const AGRICULTURE: AgriOrigin[] = [
  A('agri-sw-asia', 'South-west Asia (the "Fertile Crescent")', -9500, 'from c. 9500 BCE', 40, 35.5, 550, ['wheat', 'barley', 'lentils', 'peas', 'flax', 'sheep', 'goats', 'cattle', 'pigs'], 'yes', {
    region: 'west-asia', nameNote: '"Fertile Crescent" is a modern term, coined in 1916.',
    summary: 'Domestic forms of wheat and barley took a thousand years or more to dominate: cultivation began long before domestication was complete. Goats were managed at Ganj Dareh by about 8000 BCE.',
    sources: ['zeder', 'larson', 'bellwood'], nodes: ['kg-domestication', 'kg-gobekli'],
  }),
  A('agri-yangzi', 'Middle and lower Yangzi', -7000, 'cultivation by c. 7000–6000 BCE', 116, 30.5, 450, ['rice'], 'yes', {
    region: 'east-asia', summary: 'Rice was domesticated slowly in the Yangzi valley.', sources: ['larson', 'bellwood'], nodes: ['kg-domestication'],
  }),
  A('agri-yellow', 'Yellow River and northern China', -7000, 'cultivation by c. 7000–6000 BCE', 112, 36, 450, ['broomcorn millet', 'foxtail millet'], 'yes', {
    region: 'east-asia', summary: 'Broomcorn and foxtail millet were domesticated in the north.', sources: ['larson', 'bellwood'], nodes: ['kg-domestication'],
  }),
  A('agri-new-guinea', 'New Guinea highlands', -5000, 'by c. 5000 BCE', 144.3, -5.8, 250, ['taro', 'bananas', 'yams'], 'yes', {
    region: 'oceania', summary: 'Taro, bananas and yams were grown in mounds at Kuk Swamp by about 5000 BCE.',
    dispute: 'Some researchers argue for earlier cultivation at Kuk.', sources: ['denham', 'larson'], nodes: ['kg-domestication'],
  }),
  A('agri-mesoamerica', 'Mesoamerica', bp(9000), 'maize from c. 9,000 years ago; squash earlier', -100, 18.3, 350, ['maize', 'squash', 'beans'], 'yes', {
    region: 'americas', summary: 'Teosinte, a wild grass with a few hard kernels, was transformed into maize, beginning about 9,000 years ago in the Balsas River valley.', sources: ['piperno', 'larson'], nodes: ['kg-domestication', 'kg-mesoamerica'],
  }),
  A('agri-andes', 'The Andes', -7000, 'c. 7000–5000 BCE (dates debated)', -73, -13, 450, ['squash', 'potatoes', 'quinoa', 'llamas', 'alpacas'], 'yes', {
    region: 'americas', status: 'uncertain', summary: 'People domesticated squash, potatoes and quinoa, and later llamas and alpacas.',
    dispute: 'Early dates are scattered and contested.', sources: ['larson', 'bdsmith'], nodes: ['kg-domestication'],
  }),
  A('agri-amazonia', 'Amazonia', -6000, 'by several millennia BCE (debated)', -62, -8, 700, ['manioc', 'peach palm', 'cacao'], 'probable', {
    region: 'americas', status: 'uncertain', summary: 'People cultivated and reshaped the forest from early on, domesticating manioc and many tree crops.',
    dispute: 'Betty Meggers argued that poor soils kept Amazonia thinly peopled; later research overturned much of that view, though scale and dates remain debated.', sources: ['clement'], nodes: ['debate-d2-seminar'],
  }),
  A('agri-sahel-west', 'The western Sahel', -3500, 'c. 3500–2500 BCE', -2, 16, 500, ['pearl millet', 'African rice (later)'], 'yes', {
    region: 'africa', summary: 'In Africa, herding spread across a then-green Sahara before crops such as pearl millet were domesticated, between about 3500 and 2500 BCE.', sources: ['barker', 'larson'], nodes: ['kg-domestication', 'kg-green-sahara'],
  }),
  A('agri-sudan', 'The eastern Sahel', -3500, 'c. 3500–2500 BCE', 34, 14, 400, ['sorghum'], 'yes', {
    region: 'africa', summary: 'Sorghum was domesticated on the eastern side of the Sahel.', sources: ['barker', 'larson'], nodes: ['kg-domestication'],
  }),
  A('agri-ena', 'Eastern North America', -3000, 'by c. 3000–1800 BCE', -87, 37, 500, ['squash', 'sunflower', 'marsh elder', 'goosefoot'], 'yes', {
    region: 'americas', summary: 'An independent centre of plant domestication, long before maize arrived from Mesoamerica.', sources: ['bdsmithENA'], nodes: ['kg-domestication'],
  }),
  A('agri-south-asia', 'South Asia', -7000, 'from c. 7000 BCE', 69, 27, 400, ['zebu cattle', 'wheat and barley (from south-west Asia)'], 'debated', {
    region: 'south-asia', status: 'strong', summary: 'Mehrgarh grew south-west Asian crops, while zebu cattle were domesticated locally.',
    dispute: 'Whether other crops, such as some rice, were independently domesticated in South Asia is debated.', sources: ['possehl', 'larson'], nodes: ['kg-domestication', 'kg-indus'],
  }),
  A('agri-ne-africa-cattle', 'North-east Africa (cattle?)', -7000, 'debated', 30, 22, 400, ['cattle (possibly)'], 'debated', {
    region: 'africa', status: 'disputed', summary: 'Cattle were possibly domesticated in north-east Africa as well as in south-west Asia.',
    dispute: 'Genetic and archaeological evidence for a separate African domestication is contested.', sources: ['barker'], nodes: ['kg-green-sahara'],
  }),
];

type EOpts = Partial<EnvFeature> & { summary: string; sources: string[]; region: RegionId };

function V(id: string, name: string, env: EnvFeature['env'], periods: string[], from: number, to: number, when: string, lon: number, lat: number, r: number, u: number, o: EOpts): EnvFeature {
  return { id, layer: 'environment', name, naming: 'scholarly', env, periods, from, to, when, lon, lat, radiusKm: r, uncertaintyKm: u, status: 'strong', ...o };
}

/** Environmental features drawn into the base map in particular periods. */
export const ENVIRONMENT: EnvFeature[] = [
  V('env-laurentide', 'Laurentide and Cordilleran ice sheets', 'ice', ['p03'], bp(26000), bp(19000), 'c. 26,000–19,000 BP', -95, 58, 2000, 400, {
    region: 'americas', summary: 'At the Last Glacial Maximum ice covered much of North America. Its southern edge is drawn approximately.', sources: ['clarkLGM'], nodes: ['kg-ice-age'],
  }),
  V('env-eurasian-ice', 'Eurasian ice sheets', 'ice', ['p03'], bp(26000), bp(19000), 'c. 26,000–19,000 BP', 25, 64, 1600, 400, {
    region: 'europe', summary: 'Ice covered Scandinavia, much of Britain and Ireland, and the Barents and Kara Seas.', sources: ['hughes', 'clarkLGM'], nodes: ['kg-ice-age'],
  }),
  V('env-late-ice', 'Retreating ice sheets', 'ice', ['p04'], bp(13000), bp(9000), 'c. 11,000 years ago', -95, 60, 1300, 500, {
    region: 'global', status: 'uncertain', summary: 'After the Younger Dryas (about 12,900–11,700 years ago) the remaining ice sheets over Canada and Scandinavia shrank fast.', sources: ['hughes', 'lambeck'], nodes: ['kg-ice-age'],
  }),
  V('env-beringia', 'Beringia', 'shelf', ['p02', 'p03'], bp(70000), bp(11000), 'during much of the last glacial', -170, 64, 900, 300, {
    region: 'americas', nameNote: 'A modern scholarly name, after Vitus Bering.', summary: 'With the sea some 120 metres lower at the glacial maximum, a land bridge joined Siberia and Alaska.', sources: ['clarkLGM', 'lambeck'], nodes: ['kg-ice-age', 'kg-peopling'],
  }),
  V('env-sunda', 'Sundaland', 'shelf', ['p02', 'p03'], bp(70000), bp(10000), 'during much of the last glacial', 108, 2, 1200, 400, {
    region: 'southeast-asia', summary: 'The Malay peninsula, Sumatra, Java and Borneo were joined as one landmass when the sea was low.', sources: ['lambeck'], nodes: ['kg-ice-age'],
  }),
  V('env-sahul', 'Sahul', 'shelf', ['p02', 'p03', 'p04'], bp(70000), bp(8000), 'during much of the last glacial', 138, -12, 1000, 300, {
    region: 'oceania', summary: 'Australia and New Guinea (and Tasmania) formed one continent; even so, reaching it from Asia needed open-sea crossings.', sources: ['lambeck', 'oconnell'], nodes: ['kg-sahul'],
  }),
  V('env-doggerland', 'Doggerland', 'shelf', ['p03', 'p04'], bp(26000), bp(8000), 'until c. 8,000 years ago', 3, 54, 450, 200, {
    region: 'europe', summary: 'Land joined Britain to the continent; it drowned as the ice melted. Its drowned landscape is now mapped from seismic surveys.', sources: ['gaffney'], nodes: ['kg-ice-age'],
  }),
  V('env-gulf', 'The dry Persian Gulf', 'shelf', ['p03', 'p04'], bp(26000), bp(8000), 'during the glacial maximum', 51, 27, 450, 200, {
    region: 'west-asia', status: 'uncertain', summary: 'The shallow Gulf was largely dry land when the sea stood lowest.', sources: ['lambeck'], nodes: ['kg-ice-age'],
  }),
  V('env-green-sahara', 'The green Sahara', 'green', ['p04', 'p05'], bp(11000), bp(5500), 'c. 11,000–5,500 years ago', 8, 21, 2000, 500, {
    region: 'africa', naming: 'scholarly', summary: 'During the African Humid Period grassland, lakes and rivers spread across what is now desert; it ended within centuries rather than millennia.',
    dispute: 'How abrupt the end was, and whether it differed from region to region, is debated.', sources: ['demenocal'], nodes: ['kg-green-sahara'],
  }),
  V('env-mega-chad', 'A much larger Lake Chad', 'lake', ['p04', 'p05'], bp(11000), bp(5500), 'c. 11,000–5,500 years ago', 16, 15, 450, 300, {
    region: 'africa', status: 'uncertain', summary: 'Lake Chad was far larger in the humid period; its outline here is approximate.', sources: ['demenocal'], nodes: ['kg-green-sahara'],
  }),
];
