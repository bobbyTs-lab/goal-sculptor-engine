import type { Polity, RegionId, Lobe } from '../types';
import { bp } from '../types';

type Opts = Partial<Polity> & { summary: string; sources: string[]; region: RegionId };

const L = (lon: number, lat: number, radiusKm: number): Lobe => ({ lon, lat, radiusKm });

function P(id: string, name: string, kind: Polity['kind'], from: number, to: number, when: string, lon: number, lat: number, r: number, u: number, o: Opts): Polity {
  return { id, layer: 'polities', name, naming: 'period', kind, from, to, when, lon, lat, radiusKm: r, uncertaintyKm: u, status: 'consensus', ...o };
}

/**
 * Polities, cultures, populations and language or religious regions.
 * Radii are rough: they say "about here, about this big", never "exactly
 * this far". Halos widen where the evidence for an edge is thin.
 */
export const POLITIES: Polity[] = [
  /* ------------------------------- Age I ------------------------------- */
  P('pop-early-sapiens', 'Early Homo sapiens', 'population', bp(330000), bp(60000), 'c. 315,000–60,000 BP', 15, 5, 1800, 1600, {
    naming: 'scholarly', region: 'africa', status: 'strong',
    lobes: [L(-8.9, 31.9, 700), L(35.9, 5.4, 900), L(26, -28.7, 800)],
    summary: 'Fossils from Jebel Irhoud (Morocco, c. 315,000 years ago), Omo Kibish (Ethiopia) and, more debatably, Florisbad (South Africa) suggest our species emerged across a network of African populations rather than in one cradle.',
    dispute: 'The pattern of mixing between African populations ("African multiregionalism") is a model, not a settled fact.',
    sources: ['hublin', 'stringer', 'reich'], nodes: ['kg-african-origin'],
  }),
  P('pop-neanderthals', 'Neanderthals', 'population', bp(400000), bp(40000), 'c. 400,000–40,000 BP', 18, 46, 1500, 800, {
    naming: 'scholarly', nameNote: 'Named after the Neander valley in Germany, where a skeleton was found in 1856.', region: 'europe', status: 'strong',
    lobes: [L(36, 33, 400), L(45, 40, 500), L(85, 51, 500)],
    summary: 'Humans of western Eurasia, from Iberia to the Altai. Living people outside Africa carry about 2% Neanderthal ancestry.',
    sources: ['stringer', 'reich'], nodes: ['kg-other-humans'],
  }),
  P('pop-erectus-java', 'Late Homo erectus (Java)', 'population', bp(1500000), bp(110000), 'to c. 110,000 BP', 111, -7, 500, 500, {
    naming: 'scholarly', region: 'southeast-asia', status: 'uncertain',
    summary: 'Homo erectus survived late on Java. Dates for its last appearance are debated.',
    dispute: 'Last-appearance dates for Javan Homo erectus have been revised repeatedly.',
    sources: ['stringer'], nodes: ['kg-other-humans'],
  }),
  P('pop-sapiens-50k', 'Homo sapiens', 'population', bp(60000), bp(40000), 'c. 60,000–40,000 BP', 20, 0, 2600, 1500, {
    naming: 'scholarly', region: 'global', status: 'strong',
    lobes: [L(36, 31, 500), L(52, 26, 700), L(78, 20, 900), L(105, 5, 700), L(135, -22, 1500)],
    summary: 'After a major dispersal out of Africa around 70,000–50,000 years ago, people crossed south Asia and, by open sea, reached Sahul by at least 50,000 years ago.',
    dispute: 'Whether people reached Sahul by 65,000 years ago or nearer 50,000 is debated.',
    sources: ['reich', 'clarkson', 'oconnell'], nodes: ['kg-peopling', 'kg-sahul'],
  }),
  P('pop-denisovans', 'Denisovans', 'population', bp(200000), bp(40000), 'c. 200,000–40,000 BP?', 95, 38, 1500, 1500, {
    naming: 'scholarly', nameNote: 'Named after Denisova Cave in the Altai, Siberia.', region: 'east-asia', status: 'uncertain',
    lobes: [L(85, 51, 400)],
    summary: 'Known mostly from DNA and a few fossils. Many Oceanian populations carry several per cent Denisovan ancestry, so their range probably reached far south-east of where their bones were found.',
    dispute: 'Their range is inferred largely from genetics: the halo is wide on purpose.',
    sources: ['reich'], nodes: ['kg-other-humans'],
  }),
  P('pop-floresiensis', 'Homo floresiensis', 'population', bp(100000), bp(50000), 'c. 100,000–50,000 BP', 120.5, -8.6, 120, 120, {
    naming: 'scholarly', region: 'southeast-asia', status: 'strong',
    summary: 'Small-bodied humans of the island of Flores.', sources: ['stringer'], nodes: ['kg-other-humans'],
  }),
  P('pop-lgm-refugia', 'Ice Age refuges of south-west Europe', 'population', bp(26000), bp(16000), 'c. 26,000–16,000 BP', 0, 42.5, 600, 400, {
    naming: 'scholarly', region: 'europe', status: 'strong',
    lobes: [L(-4, 43, 300), L(30, 47, 400)],
    summary: 'With ice over the north, people in Europe lived mainly in the south-west and around the Black Sea, re-expanding as the ice retreated.',
    sources: ['gamble', 'reich'], nodes: ['kg-ice-age'],
  }),
  P('pop-beringia', 'Beringian refuge (hypothesised)', 'population', bp(26000), bp(15000), 'c. 25,000–15,000 BP?', -168, 63, 700, 700, {
    naming: 'scholarly', region: 'americas', status: 'disputed',
    summary: 'Genetic studies suggest the ancestors of Native Americans were isolated for some millennia, perhaps on the Bering land bridge, before moving south.',
    dispute: 'The "Beringian standstill" is inferred from genetics; archaeological traces on the drowned shelf are lacking.',
    sources: ['reich', 'waters'], nodes: ['kg-peopling'],
  }),
  P('pop-white-sands', 'People at White Sands?', 'population', bp(23000), bp(15000), 'c. 23,000–21,000 BP', -106.3, 32.8, 150, 600, {
    region: 'americas', status: 'disputed', naming: 'later',
    summary: 'Human footprints at White Sands, New Mexico, dated to about 23,000–21,000 years ago, suggest people were in the Americas during the height of the Ice Age.',
    dispute: 'The dates rely on seeds and pollen in the footprint layers; some specialists still doubt them.',
    sources: ['bennett', 'waters'], nodes: ['kg-peopling'],
  }),
  P('lang-australia', 'Aboriginal and Torres Strait Islander nations', 'language', bp(49000), 2025, 'from at least 50,000 BP', 134, -24, 1900, 500, {
    region: 'oceania', status: 'consensus', lobes: [L(144, -6, 500)],
    summary: 'People have lived in Sahul for at least 50,000 years. At European contact Australia held some 250 or more languages: one of the oldest continuous cultural landscapes on Earth.',
    sources: ['clarkson', 'oconnell'], nodes: ['kg-sahul'],
  }),

  /* ------------------------------- Age II ------------------------------- */
  P('cult-ppn', 'Pre-Pottery Neolithic villages', 'culture', -10000, -6500, 'c. 10,000–6500 BCE', 39, 35, 450, 300, {
    naming: 'scholarly', region: 'west-asia', status: 'consensus',
    lobes: [L(38.9, 37.2, 250), L(35.5, 32, 250), L(46.5, 34.5, 300)],
    summary: 'From the Levant to the Zagros, people cultivated wild cereals, managed goats and built monuments such as Göbekli Tepe. The earliest farmers of the Levant, Anatolia and the Zagros were genetically distinct populations.',
    sources: ['zeder', 'barker', 'bellwood'], nodes: ['kg-gobekli', 'kg-domestication'],
  }),
  P('cult-jomon', 'Jōmon', 'culture', -14000, -300, 'c. 14,000–300 BCE', 138, 37, 550, 200, {
    naming: 'scholarly', nameNote: '"Cord-marked", a modern name taken from the decoration of its pottery.', region: 'east-asia', status: 'strong',
    summary: 'Foragers of the Japanese archipelago who made some of the earliest pottery in the world, long before farming.',
    sources: ['mithen', 'bellwood'],
  }),
  P('cult-green-sahara', 'Foragers and herders of the green Sahara', 'culture', -9000, -3500, 'c. 9000–3500 BCE', 10, 21, 1400, 600, {
    naming: 'scholarly', region: 'africa', status: 'strong',
    lobes: [L(-5, 22, 700), L(25, 20, 700)],
    summary: 'In the African Humid Period the Sahara held grassland and lakes. Herding of cattle, sheep and goats spread across it long before crops were domesticated there; herders left rock art and stone monuments.',
    sources: ['demenocal', 'barker'], nodes: ['kg-green-sahara'],
  }),
  P('cult-lbk', 'Linear Pottery culture', 'culture', -5500, -4500, 'c. 5500–4500 BCE', 14, 50, 550, 250, {
    naming: 'scholarly', nameNote: 'German Linearbandkeramik: named by archaeologists after its incised pottery.', region: 'europe', status: 'strong',
    lobes: [L(20, 48.5, 300), L(8, 50.5, 300)],
    summary: 'Early farmers of central Europe, descended largely from migrants of Anatolian and Aegean ancestry who mixed with local hunter-gatherers.',
    sources: ['bellwood', 'reich', 'haak'], nodes: ['kg-farming-spread'],
  }),
  P('cult-ubaid', 'Ubaid culture', 'culture', -6500, -3800, 'c. 6500–3800 BCE', 46, 31.5, 350, 250, {
    naming: 'scholarly', region: 'west-asia', status: 'strong',
    summary: 'Villages and temples of southern Mesopotamia, the ground on which Uruk and the first cities grew.',
    sources: ['algaze08'], nodes: ['kg-uruk'],
  }),
  P('cult-yangshao', 'Yangshao culture', 'culture', -5000, -3000, 'c. 5000–3000 BCE', 110, 34.7, 450, 250, {
    naming: 'scholarly', region: 'east-asia', status: 'strong',
    summary: 'Millet farmers of the middle Yellow River with painted pottery and large villages.',
    sources: ['camAncChina', 'bellwood'], nodes: ['kg-domestication'],
  }),
  P('cult-lower-yangzi', 'Rice cultivators of the lower Yangzi', 'culture', -6000, -3300, 'c. 6000–3300 BCE', 120.8, 30, 300, 200, {
    naming: 'scholarly', region: 'east-asia', status: 'strong',
    summary: 'Rice was domesticated slowly in the Yangzi valley, with cultivation under way by about 7000–6000 BCE.',
    sources: ['bellwood', 'larson'], nodes: ['kg-domestication'],
  }),
  P('cult-mehrgarh', 'Mehrgarh and early farmers of Baluchistan', 'culture', -7000, -2600, 'c. 7000–2600 BCE', 67.6, 29.4, 250, 200, {
    naming: 'later', region: 'south-asia', status: 'strong',
    summary: 'An early farming settlement at the edge of the Indus plain, with wheat, barley and cattle; it precedes the Harappan cities by millennia.',
    sources: ['possehl', 'bellwood'], nodes: ['kg-indus'],
  }),
  P('cult-chinchorro', 'Chinchorro', 'culture', -5500, -2000, 'c. 5000 BCE and after', -70.3, -18.5, 200, 150, {
    naming: 'scholarly', region: 'americas', status: 'strong',
    summary: 'Fishing people of the Atacama coast who, by about 5000 BCE, were taking bodies apart, rebuilding them with sticks, reeds and clay, and painting them: some of the oldest deliberately made mummies.',
    sources: ['mithen'],
  }),

  /* ------------------------------- Age III ------------------------------- */
  P('pol-sumer', 'Cities of Sumer', 'city-states', -3500, -2300, 'c. 3500–2300 BCE', 45.8, 31.3, 220, 120, {
    naming: 'scholarly', nameNote: 'Sumer is the Akkadian name; the Sumerians called the land ki-en-gi.', region: 'west-asia', status: 'consensus',
    summary: 'Uruk, Ur, Lagash and their rivals: walled cities with temple and palace households that kept accounts on clay.',
    sources: ['vandemieroop', 'algaze08'], nodes: ['kg-uruk', 'kg-writing'],
  }),
  P('pol-egypt-ok', 'Egypt (the Old Kingdom)', 'state', -2686, -2160, 'c. 2686–2160 BCE', 31.3, 28.5, 140, 80, {
    naming: 'scholarly', nameNote: 'Egyptians called their land Kemet, "the black land". "Old Kingdom" is a modern division.', region: 'africa',
    lobes: [L(31.2, 30.2, 150), L(31.6, 26.8, 140), L(32.7, 25.2, 130), L(32.9, 24.1, 110)],
    summary: 'Kings poured resources into pyramids; Khufu\'s at Giza stood about 146 metres tall. Labour came from rotating, obligatory crews alongside permanent skilled workers.',
    sources: ['shaw'], nodes: ['kg-pyramids'],
  }),
  P('pol-indus', 'Harappan (Indus) civilisation', 'culture', -2600, -1900, 'c. 2600–1900 BCE', 70.5, 27.5, 550, 250, {
    short: 'Harappan',
    naming: 'scholarly', nameNote: 'Named after Harappa, the first site excavated; what its people called themselves is unknown. Mesopotamian texts name a trading partner, Meluhha, probably this region.', region: 'south-asia', status: 'consensus',
    lobes: [L(68.1, 27.3, 300), L(72.9, 30.6, 300), L(70.2, 23.9, 250), L(76.1, 29.2, 220)],
    summary: 'Larger in area than Egypt and Mesopotamia combined: planned cities, standardised bricks and weights, drains, and a script that remains undeciphered.',
    sources: ['kenoyer', 'possehl'], nodes: ['kg-indus', 'debate-d3-seminar'],
  }),
  P('pol-caral', 'Caral and the Norte Chico centres', 'culture', -3000, -1800, 'c. 3000–1800 BCE', -77.5, -10.9, 110, 80, {
    naming: 'scholarly', region: 'americas', status: 'strong',
    summary: 'Platform mounds and sunken circular plazas built without pottery or known writing, linking inland cotton crops to coastal fisheries.',
    sources: ['shady'], nodes: ['kg-caral'],
  }),
  P('pol-kerma', 'Kerma (Kush)', 'state', -2500, -1450, 'c. 2500–1450 BCE', 30.4, 19.6, 230, 150, {
    nameNote: '"Kush" is the Egyptians\' name for the kingdom.', region: 'africa', status: 'strong',
    summary: 'A centre from c. 2500 BCE and later the capital of a kingdom that rivalled Egypt until New Kingdom armies conquered it c. 1500–1450 BCE.',
    sources: ['torok', 'shaw'], nodes: ['kg-kush'],
  }),
  P('pol-egypt-nk', 'Egypt (the New Kingdom)', 'empire', -1550, -1070, 'c. 1550–1070 BCE', 31.5, 27, 160, 100, {
    naming: 'scholarly', region: 'africa',
    lobes: [L(31.2, 30.2, 150), L(32.7, 25.2, 150), L(31.5, 21.5, 180), L(31.5, 19.2, 160), L(35.3, 32.5, 220)],
    summary: 'Pharaohs ruled Nubia and much of the Levant and corresponded with the kings of Hatti, Babylon and Assyria.',
    sources: ['shaw', 'cline'], nodes: ['kg-bronze-collapse'],
  }),
  P('pol-hatti', 'Hatti (the Hittite kingdom)', 'state', -1650, -1180, 'c. 1650–1180 BCE', 34.6, 39.5, 420, 220, {
    nameNote: 'Its kings called their land Hatti; "Hittite" comes from the Hebrew Bible.', region: 'west-asia',
    summary: 'A great power of Anatolia whose capital, Hattusa, was abandoned in the crisis around 1200 BCE.',
    sources: ['bryce', 'cline'], nodes: ['kg-bronze-collapse'],
  }),
  P('pol-mycenaean', 'Mycenaean palace states', 'city-states', -1600, -1180, 'c. 1600–1180 BCE', 22.5, 38, 230, 150, {
    naming: 'scholarly', region: 'europe', maritime: true,
    summary: 'Palaces that kept records in Linear B and traded across the Aegean; many burned in the collapse around 1200 BCE.',
    sources: ['cline'], nodes: ['kg-bronze-collapse'],
  }),
  P('pol-assyria-ma', 'Assyria', 'state', -1400, -1050, 'c. 1400–1050 BCE', 43.2, 36, 280, 150, {
    region: 'west-asia', summary: 'A kingdom of the upper Tigris whose kings joined the "brotherhood" of great kings.', sources: ['vandemieroop'],
  }),
  P('pol-babylon-k', 'Babylonia (under the Kassite kings)', 'state', -1595, -1155, 'c. 1595–1155 BCE', 44.5, 32.3, 280, 150, {
    region: 'west-asia', summary: 'A long-lived kingdom of southern Mesopotamia; its kings wrote to the pharaohs as equals.', sources: ['vandemieroop'],
  }),
  P('pol-shang', 'Shang (ruling from Anyang)', 'state', -1250, -1046, 'c. 1250–1046 BCE', 114.3, 36.1, 420, 280, {
    region: 'east-asia', status: 'strong',
    summary: 'Late Shang kings divined on bone and shell; over 100,000 inscribed fragments survive. Their reach beyond the capital is uncertain.',
    dispute: 'How far Shang authority extended is debated: the halo is wide.',
    sources: ['keightley', 'camAncChina'], nodes: ['kg-oracle-bones', 'kg-writing'],
  }),
  P('pol-olmec', 'Olmec centres', 'culture', -1400, -400, 'c. 1400–400 BCE', -94.5, 18, 230, 150, {
    naming: 'scholarly', nameNote: '"Olmec" is a Nahuatl name applied by modern scholars; the builders\' own name is unknown.', region: 'americas', status: 'strong',
    summary: 'Centres such as San Lorenzo and La Venta on the Gulf coast raised colossal stone heads and earthen platforms.',
    sources: ['diehl'], nodes: ['kg-mesoamerica'],
  }),

  /* ------------------------------- Age IV ------------------------------- */
  P('pol-achaemenid', 'The Achaemenid Persian empire', 'empire', -550, -330, 'c. 550–330 BCE', 53, 31.5, 900, 300, {
    naming: 'scholarly', nameNote: 'Named after its ruling house, the Achaemenids.', region: 'west-asia',
    lobes: [L(32, 39, 450), L(31, 28.5, 280), L(44, 33, 350), L(67, 37, 420), L(70, 30, 320), L(37, 34, 250)],
    summary: 'Under Darius I (r. 522–486 BCE) it stretched from the Aegean and Egypt to the Indus, the largest state the world had yet seen. Elamite tablets from Persepolis record its rations and travel.',
    sources: ['briant'], nodes: ['kg-persia', 'kg-royal-road'],
  }),
  P('pol-greek-poleis', 'Greek city-states', 'city-states', -800, -146, 'c. 800–146 BCE', 23, 38, 260, 150, {
    region: 'europe', maritime: true,
    lobes: [L(27.3, 38.5, 160), L(14.5, 37.5, 140), L(16.5, 40, 120), L(33, 44.5, 150)],
    summary: 'Hundreds of self-governing cities around the Aegean and, through settlement, Sicily, southern Italy and the Black Sea. Athens\' democracy excluded women, foreigners and the enslaved.',
    sources: ['hansenPolis', 'cartledge'], nodes: ['kg-athens-democracy'],
  }),
  P('pol-carthage', 'Carthage', 'empire', -650, -146, 'c. 650–146 BCE', 10.3, 36.8, 230, 150, {
    nameNote: 'Phoenician Qart-hadasht, "new city".', region: 'africa', maritime: true,
    lobes: [L(12.6, 37.9, 110), L(9, 39.5, 120), L(1, 38.9, 90)],
    summary: 'A Phoenician foundation that became the leading sea power of the western Mediterranean until Rome destroyed it.',
    sources: ['aubet'], nodes: ['kg-phoenicians'],
  }),
  P('pol-zhou-states', 'The states of the Zhou world', 'confederation', -770, -221, '770–221 BCE', 114, 35, 750, 300, {
    naming: 'scholarly', region: 'east-asia',
    lobes: [L(108.9, 34.3, 300), L(117, 36, 300), L(113, 30.5, 350)],
    summary: 'As Zhou royal power faded, rival states fought through the Spring and Autumn and Warring States periods, and teachers of the Hundred Schools offered recipes for order.',
    sources: ['camAncChina', 'schwartz'], nodes: ['kg-kongzi', 'kg-hundred-schools'],
  }),
  P('pol-magadha', 'Magadha', 'state', -600, -321, 'c. 600–321 BCE', 85.5, 25.3, 380, 250, {
    region: 'south-asia', status: 'strong',
    summary: 'The most powerful of the new kingdoms of the Ganges valley, where renouncers such as the Buddha and Mahavira taught.',
    sources: ['schwartzberg', 'thapar'], nodes: ['kg-buddha', 'kg-renouncers'],
  }),
  P('pol-kush-meroe', 'Kush (Napata and Meroë)', 'state', -800, 350, 'c. 800 BCE–350 CE', 33, 18, 380, 220, {
    region: 'africa', status: 'consensus',
    summary: 'Kings of Kush ruled Egypt as its 25th Dynasty (c. 744–656 BCE). At Meroë, Kushites worked iron and wrote Meroitic, a script whose signs can be read but whose language is still poorly understood.',
    sources: ['torok'], nodes: ['kg-kush'],
  }),
  P('cult-nok', 'Nok culture', 'culture', -900, 1, 'first millennium BCE', 8, 9.5, 230, 200, {
    naming: 'scholarly', nameNote: 'Named after the village where the first terracotta was found.', region: 'africa', status: 'strong',
    summary: 'Makers of striking terracotta sculptures who worked iron in the first millennium BCE in central Nigeria.',
    dispute: 'Its dates and extent are still being refined by excavation.',
    sources: ['ajayi'],
  }),
  P('cult-chavin', 'Chavín', 'culture', -900, -200, 'first millennium BCE', -77.2, -9.6, 150, 200, {
    naming: 'later', region: 'americas', status: 'strong',
    summary: 'Chavín de Huántar drew pilgrims to stone galleries carved with powerful hybrid beings.', sources: ['burger'],
  }),
  P('pol-steppe-saka', 'Scythian and Saka horse peoples', 'confederation', -800, -200, 'c. 800–200 BCE', 60, 47, 1300, 600, {
    naming: 'scholarly', nameNote: 'Greek "Scythians" and Persian "Saka": outsiders\' names for many peoples.', region: 'central-asia', status: 'strong',
    lobes: [L(36, 47, 500), L(87, 50, 500)],
    summary: 'Mounted pastoralists of the steppe, rich in gold work and horse burials, who traded and fought with Persia, the Greeks and China.',
    sources: ['briant', 'anthony'],
  }),

  /* ------------------------------- Age V ------------------------------- */
  P('pol-rome', 'The Roman empire', 'empire', -27, 476, '27 BCE–476 CE (in the west)', 12.5, 42, 380, 220, {
    region: 'europe',
    lobes: [L(2.5, 46.5, 430), L(-4, 40, 430), L(-1.5, 52.5, 230), L(8, 34.5, 330), L(31, 28.5, 280), L(32, 39, 430), L(37, 34, 250), L(22, 43, 400)],
    summary: 'By the 2nd century CE perhaps 60–75 million people, though estimates vary. In 212 CE Caracalla made almost all free inhabitants citizens; slavery was everywhere.',
    sources: ['beard', 'barrington'], nodes: ['kg-rome', 'debate-d5-gate'],
  }),
  P('pol-parthia', 'Parthia', 'empire', -247, 224, 'c. 247 BCE–224 CE', 54, 34, 750, 350, {
    region: 'west-asia', lobes: [L(44.5, 33, 300), L(61, 37, 350)],
    summary: 'Rome\'s great rival, ruling Iran and Mesopotamia and taxing the overland trade.', sources: ['daryaee', 'hansenSilk'], nodes: ['kg-silk-roads'],
  }),
  P('pol-kushan', 'The Kushans', 'empire', 30, 375, '1st–3rd centuries CE', 70, 34, 600, 400, {
    region: 'central-asia', status: 'strong', lobes: [L(67, 37, 350), L(78, 28, 400)],
    summary: 'Rulers from Bactria into northern India who patronised Buddhism and sat astride the overland routes.',
    sources: ['hansenSilk'], nodes: ['kg-silk-roads', 'kg-buddhism-spread'],
  }),
  P('pol-han', 'Han China', 'empire', -206, 220, '206 BCE–220 CE', 112, 33, 1000, 350, {
    region: 'east-asia', lobes: [L(98, 40, 300), L(113, 24.5, 400), L(125.5, 39, 180)],
    summary: 'The Han consolidated the empire Qin had founded; its census of 2 CE counted almost 58 million people.',
    sources: ['lewisHan', 'tan'], nodes: ['kg-han', 'kg-sima-qian'],
  }),
  P('pol-satavahana', 'The Satavahanas', 'state', -100, 220, 'c. 1st century BCE–3rd century CE', 77, 18, 480, 320, {
    region: 'south-asia', status: 'strong', summary: 'A Deccan kingdom whose ports traded across the Arabian Sea.', sources: ['schwartzberg'],
  }),
  P('pol-aksum', 'Aksum', 'state', 100, 700, 'c. 100–700 CE', 38.7, 14.1, 280, 200, {
    region: 'africa', lobes: [L(39.7, 15.3, 120)],
    summary: 'Controlled Red Sea trade through the port of Adulis, minted its own coins and, under King Ezana in the 4th century, adopted Christianity.',
    sources: ['munrohay'], nodes: ['kg-aksum'],
  }),
  P('pol-teotihuacan', 'Teotihuacan', 'state', -100, 550, 'c. 100 BCE–550 CE', -98.8, 19.7, 220, 300, {
    naming: 'later', nameNote: 'Its own name is unknown: "Teotihuacan" is Nahuatl, given by the Mexica centuries later.', region: 'americas', status: 'strong',
    summary: 'One of the largest cities in the world in the first half of the first millennium CE. Its political reach is debated; Teotihuacan-linked lords arrived at Tikal in 378 CE.',
    dispute: 'How far Teotihuacan ruled, rather than influenced, is debated.',
    sources: ['cowgill'], nodes: ['kg-teotihuacan', 'debate-d5-seminar'],
  }),

  /* ------------------------------- Age VI ------------------------------- */
  P('pol-abbasid', 'The ʿAbbāsid caliphate', 'empire', 750, 945, '750–945 (in power)', 48, 31, 950, 400, {
    region: 'west-asia',
    lobes: [L(31, 28.5, 330), L(37, 34.5, 300), L(59, 36, 450), L(66, 40, 300), L(9, 35, 250), L(42, 23, 400)],
    summary: 'In 762 al-Manṣūr founded Baghdad, a round city on the Tigris. For generations most subjects were Christians, Jews or Zoroastrians; conversion was gradual.',
    sources: ['kennedyCourt', 'brice'], nodes: ['kg-baghdad', 'kg-translation', 'kg-caliphate'],
  }),
  P('pol-cordoba', 'The Umayyads of Córdoba', 'state', 756, 1031, '756–1031', -4.5, 39, 430, 200, {
    region: 'europe', summary: 'A surviving Umayyad prince founded an emirate at Córdoba in 756; his successors claimed the caliphate from 929.', sources: ['brice', 'wickham'], nodes: ['kg-caliphate'],
  }),
  P('pol-tang', 'Tang China', 'empire', 618, 907, '618–907', 110, 33, 1000, 400, {
    region: 'east-asia', lobes: [L(98, 39.5, 300), L(113, 25, 400)],
    summary: 'A cosmopolitan empire whose capital, Chang\'an, may have held a million people. After the An Lushan rebellion (755) it lost the far west.',
    sources: ['lewisTang', 'tan'], nodes: ['kg-tang'],
  }),
  P('pol-tibet', 'The Tibetan empire', 'empire', 618, 842, 'c. 618–842', 88, 32, 800, 500, {
    region: 'east-asia', status: 'strong', lobes: [L(99, 36, 400)],
    summary: 'A great power of the plateau that fought the Tang for the Silk Road oases.', sources: ['beckwith'],
  }),
  P('pol-carolingian', 'The Carolingian empire', 'empire', 751, 888, '751–888', 6, 48.5, 520, 250, {
    naming: 'scholarly', nameNote: 'Named after Charlemagne (Carolus); contemporaries spoke of the kingdom of the Franks.', region: 'europe',
    lobes: [L(11, 45, 250), L(9.5, 52, 250)],
    summary: 'Charlemagne was crowned emperor by Pope Leo III on Christmas Day 800.', sources: ['wickham'], nodes: ['kg-charlemagne'],
  }),
  P('pol-byz-800', 'Eastern Roman (Byzantine) empire', 'empire', 641, 1000, 'c. 641–1000', 31, 39, 480, 200, {
    naming: 'scholarly', nameNote: 'They called themselves Romans (Rhōmaioi); the label "Byzantine" was popularised by Hieronymus Wolf in 1557.', region: 'europe',
    lobes: [L(23, 39, 220), L(16, 39, 150)],
    summary: 'Rome\'s eastern half survived the loss of Syria and Egypt in the 630s–640s and Arab sieges of Constantinople.',
    sources: ['herrin'], nodes: ['kg-byzantium'],
  }),
  P('pol-srivijaya', 'Srivijaya', 'state', 680, 1275, 'late 7th–13th century', 104.7, -3, 450, 400, {
    region: 'southeast-asia', maritime: true, status: 'strong', lobes: [L(101, 4, 300)],
    summary: 'A maritime power centred on Palembang in Sumatra that controlled the Strait of Melaka.',
    sources: ['wolters'], nodes: ['kg-monsoon-trade'],
  }),
  P('pol-ghana', 'Ghana (Wagadu)', 'state', 700, 1200, 'by c. 750 – c. 1200', -8, 15.5, 420, 350, {
    nameNote: 'Arabic writers called it Ghana, a royal title; Soninke traditions remember Wagadu.', region: 'africa', status: 'strong',
    summary: 'By the late eighth century Arabic writers knew Ghana as a "land of gold"; its kings controlled trade between the gold fields and Saharan merchants.',
    dispute: 'Its extent and its end are uncertain: the "Almoravid conquest" of 1076 may never have happened.',
    sources: ['levtzion', 'levtzionHopkins'], nodes: ['kg-ghana', 'kg-trans-saharan'],
  }),
  P('pol-maya-classic', 'Classic Maya kingdoms', 'city-states', 250, 950, 'c. 250–950', -89.6, 17.2, 280, 150, {
    naming: 'scholarly', region: 'americas',
    summary: 'Dozens of rival kingdoms whose "holy lords" recorded their deeds in a full writing system. Between c. 750 and c. 950 most southern lowland cities lost their kings and much of their population.',
    sources: ['martinGrube'], nodes: ['kg-maya'],
  }),
  P('pol-tiwanaku', 'Tiwanaku', 'state', 500, 1000, 'c. 500–1000', -68.7, -16.6, 280, 250, {
    region: 'americas', status: 'strong', summary: 'A city some 3,800 metres up near Lake Titicaca, fed by raised fields that probably helped protect crops from frost.', sources: ['kolata'],
  }),
  P('pol-pala', 'The Pala kings of Bengal', 'state', 750, 1160, 'c. 750–1160', 87, 25, 420, 250, {
    region: 'south-asia', status: 'strong', summary: 'Patrons of the great Buddhist monastic universities of eastern India.', sources: ['schwartzberg'], nodes: ['kg-buddhism-spread'],
  }),
  P('pol-khazars', 'The Khazar khaganate', 'empire', 650, 969, 'c. 650–969', 46, 46, 550, 400, {
    region: 'central-asia', status: 'strong', summary: 'A Turkic power between the Caspian and the Black Sea, astride the river routes north.', sources: ['golden'],
  }),
  P('pol-makuria', 'Makuria', 'state', 600, 1400, 'c. 600–1400', 30.7, 18.2, 330, 200, {
    region: 'africa', status: 'strong',
    summary: 'A Christian Nubian kingdom. After its archers held Dongola in 652 it agreed the baqt with the rulers of Egypt, an arrangement that lasted some six centuries.',
    sources: ['ajayi'],
  }),
  P('pol-swahili', 'Swahili towns', 'city-states', 800, 1500, 'c. 800–1500', 40, -4, 180, 150, {
    naming: 'later', region: 'africa', maritime: true,
    lobes: [L(40.9, -2.3, 140), L(39.4, -6.1, 130), L(39.5, -8.9, 130), L(45.3, 2, 130)],
    summary: 'African, Bantu-speaking, Muslim towns from Mogadishu to Kilwa, linked by the monsoon to Arabia, India and China.',
    sources: ['hortonMiddleton'], nodes: ['kg-swahili', 'kg-monsoon-trade'],
  }),
  P('rel-islam-800', 'The Islamic world (dār al-islām), c. 800', 'religion', 700, 1000, 'c. 700–1000', 30, 30, 1600, 700, {
    region: 'west-asia',
    lobes: [L(-4, 39, 400), L(0, 33, 500), L(45, 31, 700), L(58, 35, 600), L(66, 40, 300), L(68.5, 25.5, 200), L(43, 23, 450)],
    summary: 'A religious and legal world larger than any one state: Córdoba and Baghdad were rival dynasties within it. Within it, Muslims were still a minority in many places.',
    dispute: 'Conversion was gradual; Bulliet argued that Muslims became a majority in Iran only in the ninth century.',
    sources: ['hodgson', 'bulliet'], nodes: ['kg-caliphate', 'kg-islam-spread'],
  }),
  P('rel-latin-800', 'Latin Christendom, c. 800', 'religion', 700, 1000, 'c. 700–1000', 4, 49, 900, 400, {
    region: 'europe', naming: 'scholarly', lobes: [L(-7, 53, 300), L(12, 43, 300), L(-4, 43, 200)],
    summary: 'Churches that used Latin and looked to Rome, spanning several kingdoms; the Carolingian empire was only part of it.',
    sources: ['wickham', 'bartlett'], nodes: ['kg-charlemagne'],
  }),
  P('lang-sinitic', 'Literary Chinese, a shared written language', 'language', 600, 1900, 'c. 600–1900', 115, 33, 1200, 500, {
    naming: 'scholarly', region: 'east-asia', lobes: [L(127.5, 37, 300), L(136, 35, 450), L(105.8, 21, 250)],
    summary: 'Officials and scholars in Korea, Japan and Vietnam wrote in literary Chinese, sharing texts across states that never shared a ruler.',
    sources: ['lewisTang'], nodes: ['kg-tang'],
  }),
  P('lang-sanskrit', 'The Sanskrit cosmopolis', 'language', 300, 1300, 'c. 300–1300', 80, 20, 1100, 500, {
    naming: 'scholarly', nameNote: 'Sheldon Pollock\'s term for the world in which Sanskrit was the language of political expression.', region: 'south-asia', status: 'strong',
    lobes: [L(104, 13, 350), L(110, -7.5, 300), L(108.5, 14, 150), L(80.7, 7.8, 150)],
    summary: 'From the Indus to Java, rulers proclaimed their power in Sanskrit, a shared language of kingship that no single empire imposed.',
    dispute: 'Pollock\'s model is influential and debated, especially on how vernacular languages rose.',
    sources: ['pollock'], nodes: ['kg-sanskrit-cosmopolis'],
  }),

  /* c. 1100 */
  P('pol-song', 'Song China', 'empire', 960, 1279, '960–1279 (after 1127 only in the south)', 113, 30, 850, 300, {
    region: 'east-asia', lobes: [L(114.3, 34.8, 300), L(113, 24, 400)],
    summary: 'New rice strains, canals, printing and paper money; a population that probably passed 100 million around 1100.',
    sources: ['kuhnSong', 'elvin'], nodes: ['kg-song', 'debate-d6-seminar'],
  }),
  P('pol-liao', 'The Liao (Khitan) empire', 'empire', 916, 1125, '916–1125', 118, 43, 750, 400, {
    region: 'east-asia', status: 'strong', summary: 'A Khitan dynasty of the north that drew tribute from the Song.', sources: ['tan', 'kuhnSong'],
  }),
  P('pol-xixia', 'Xi Xia (the Tangut state)', 'state', 1038, 1227, '1038–1227', 105, 38.5, 420, 250, {
    region: 'east-asia', status: 'strong', summary: 'A Tangut kingdom of the Gansu corridor, attacked by Chinggis Khan from 1209.', sources: ['tan', 'may'],
  }),
  P('pol-seljuk', 'The Seljuk sultans', 'empire', 1040, 1194, 'c. 1040–1194', 52, 35, 850, 400, {
    region: 'west-asia', lobes: [L(33, 39, 330), L(44, 33, 300)],
    summary: 'Turkish sultans who took real power in Baghdad from 1055, leaving the ʿAbbāsid caliph largely a figurehead.', sources: ['brice'], nodes: ['kg-caliphate'],
  }),
  P('pol-fatimid', 'The Fāṭimid caliphate', 'empire', 909, 1171, '909–1171', 31, 28, 420, 250, {
    region: 'africa', lobes: [L(35.5, 32, 150), L(39.8, 21.4, 230)],
    summary: 'Ismāʿīlī caliphs who ruled from Cairo from 969; Fustat, beside it, was a hub of Indian Ocean and Mediterranean trade.',
    sources: ['brice'], nodes: ['kg-geniza', 'kg-caliphate'],
  }),
  P('pol-chola', 'The Chola kings', 'state', 850, 1279, 'c. 850–1279', 79, 11, 420, 250, {
    region: 'south-asia', status: 'strong', lobes: [L(80.5, 8.5, 150)],
    summary: 'Builders of the great temple at Thanjavur (c. 1010), who sent a naval expedition against Srivijayan ports in 1025.', sources: ['schwartzberg'], nodes: ['kg-monsoon-trade'],
  }),
  P('pol-angkor', 'The Khmer kingdom of Angkor', 'state', 802, 1431, '802–1431', 104, 14, 480, 300, {
    nameNote: 'Its people called the realm Kambuja.', region: 'southeast-asia', status: 'strong',
    summary: 'By tradition Jayavarman II was consecrated universal ruler in 802; Angkor Wat was built under Suryavarman II in the early twelfth century.',
    sources: ['coe', 'klassen'], nodes: ['kg-angkor'],
  }),
  P('pol-rus', 'Kyivan Rus\'', 'state', 880, 1240, 'c. 880–1240', 32, 53, 650, 350, {
    naming: 'scholarly', nameNote: 'The term "Kievan Rus\'" is a modern historians\' label.', region: 'europe', status: 'strong',
    summary: 'River princedoms where Rūs traders and Slavic communities met Byzantium; Kyiv\'s ruler accepted Christianity from Constantinople in the late tenth century.',
    sources: ['franklinShepard'], nodes: ['kg-rus'],
  }),
  P('pol-hre', 'The Holy Roman Empire', 'empire', 962, 1806, '962–1806', 10, 50, 480, 250, {
    naming: 'later', nameNote: 'The full title "Holy Roman Empire" came into use only from the thirteenth century.', region: 'europe', lobes: [L(10.5, 45.3, 200)],
    summary: 'A loose empire of princes, bishops and cities; never a unified state.', sources: ['bartlett'],
  }),
  P('pol-byz-1100', 'Eastern Roman (Byzantine) empire', 'empire', 1000, 1204, 'c. 1000–1204', 26, 40, 450, 220, {
    naming: 'scholarly', nameNote: 'They called themselves Romans (Rhōmaioi).', region: 'europe', lobes: [L(22, 41, 300)],
    summary: 'Revived under Basil II (r. 976–1025), it lost much of Anatolia after 1071 and called on Latin help, with unexpected results.',
    sources: ['herrin'], nodes: ['kg-byzantium', 'kg-crusades'],
  }),
  P('pol-almoravid', 'The Almoravids', 'empire', 1040, 1147, 'c. 1040–1147', -6, 30.5, 600, 300, {
    region: 'africa', lobes: [L(-4.5, 38, 300)],
    summary: 'A Saharan Muslim reform movement that built an empire from the desert edge to al-Andalus.', sources: ['levtzion', 'brice'], nodes: ['kg-ghana'],
  }),
  P('cult-mississippian', 'The Mississippian world', 'culture', 1000, 1500, 'c. 1000–1500', -89.5, 35.5, 600, 400, {
    naming: 'scholarly', region: 'americas', status: 'strong',
    summary: 'Mound centres across the south-east of today\'s United States; Cahokia, rebuilt around 1050 as a planned city, was the largest.',
    sources: ['pauketat'], nodes: ['kg-cahokia'],
  }),
  P('cult-chaco', 'Chaco Canyon great houses', 'culture', 850, 1150, 'c. 850–1150', -107.9, 36.1, 180, 150, {
    naming: 'later', region: 'americas', status: 'strong',
    summary: 'Ancestral Puebloan communities built multi-storey great houses linked by roads; traces of cacao in Chaco vessels show exchange reaching Mesoamerica.',
    sources: ['lekson'], nodes: ['kg-cahokia'],
  }),
  P('pol-zagwe', 'Zagwe Ethiopia', 'state', 1100, 1270, 'c. 1100–1270', 39, 12, 330, 250, {
    region: 'africa', status: 'uncertain',
    summary: 'By tradition King Lalibela had churches cut down into the solid rock; archaeologists debate whether some are earlier.',
    dispute: 'Zagwe chronology is poorly fixed.', sources: ['taddesse'],
  }),

  /* ------------------------------- Age VII ------------------------------- */
  P('pol-yuan', 'The Yuan (Mongol rule in China)', 'empire', 1271, 1368, '1271–1368', 110, 36, 1100, 400, {
    region: 'east-asia', lobes: [L(103, 47, 600), L(101, 25, 350), L(118, 28, 400)],
    summary: 'Qubilai proclaimed the Yuan dynasty in 1271. Floods, famine and rebellion shattered Mongol rule before the Ming founder took Beijing in 1368.',
    sources: ['may', 'brook'], nodes: ['kg-mongol-empire'],
  }),
  P('pol-ilkhanate', 'The Ilkhanate', 'empire', 1256, 1335, '1256–1335', 51, 35, 800, 300, {
    region: 'west-asia', lobes: [L(40, 39, 300), L(44, 33, 300)],
    summary: 'Hülegü\'s khanate in Iran; in 1258 he sacked Baghdad and executed the last ʿAbbāsid caliph there.', sources: ['may', 'allsen'], nodes: ['kg-mongol-empire'],
  }),
  P('pol-golden-horde', 'The Golden Horde (the Jochid ulus)', 'empire', 1242, 1502, 'c. 1242–1502', 50, 48, 1100, 500, {
    naming: 'later', nameNote: '"Golden Horde" is a later Russian name; historians also say the Jochid ulus.', region: 'central-asia',
    summary: 'The western khanate of the steppe, overlord of the Rus\' princes.', sources: ['may'], nodes: ['kg-mongol-empire'],
  }),
  P('pol-chagatai', 'The Chagatai khanate', 'empire', 1225, 1370, 'c. 1225–1370', 75, 42, 700, 400, {
    region: 'central-asia', summary: 'The Mongol khanate of Central Asia.', sources: ['may'], nodes: ['kg-mongol-empire'],
  }),
  P('pol-mamluk', 'The Mamluk sultanate', 'state', 1250, 1517, '1250–1517', 32, 29, 430, 250, {
    region: 'africa', lobes: [L(37, 34.5, 300), L(39.8, 21.4, 230)],
    summary: 'In 1260 the Mamluks of Egypt defeated a Mongol army at ʿAyn Jālūt, halting the advance towards Egypt.', sources: ['brice', 'dols'], nodes: ['kg-black-death'],
  }),
  P('pol-delhi', 'The Delhi Sultanate', 'state', 1206, 1526, '1206–1526', 78, 26, 650, 350, {
    region: 'south-asia', summary: 'It repelled repeated Mongol invasions around 1300 and absorbed scholars and refugees fleeing the Mongols.', sources: ['jackson'], nodes: ['kg-ibn-battuta'],
  }),
  P('pol-mali', 'Mali', 'empire', 1230, 1600, '13th–16th centuries', -6, 13.5, 750, 400, {
    region: 'africa', status: 'strong',
    summary: 'Its mansas controlled gold from Bambuk and Bure and the routes north. Mansa Musa\'s pilgrimage of 1324–25 dazzled Cairo.',
    sources: ['levtzion'], nodes: ['kg-mali', 'kg-trans-saharan'],
  }),
  P('pol-great-zimbabwe', 'The Great Zimbabwe state', 'state', 1100, 1450, 'c. 1100–1450', 30.9, -20.3, 330, 250, {
    region: 'africa', status: 'strong',
    summary: 'A gold-trading state whose dry-stone capital was built by ancestors of the Shona-speaking peoples; its peak was probably in the fourteenth century.',
    sources: ['pikirayi', 'chirikure'], nodes: ['kg-great-zimbabwe', 'debate-d7-seminar'],
  }),
  P('pol-byz-1300', 'Eastern Roman (Byzantine) empire', 'empire', 1261, 1453, '1261–1453', 26, 40.5, 250, 150, {
    naming: 'scholarly', nameNote: 'They called themselves Romans (Rhōmaioi).', region: 'europe',
    summary: 'Restored in Constantinople in 1261 after the Latin conquest of 1204, it shrank to the city and a few territories before 1453.', sources: ['herrin'], nodes: ['kg-byzantium', 'kg-fall-constantinople'],
  }),
  P('pol-ott-1300', 'The early Ottoman beylik', 'state', 1299, 1400, 'c. 1300–1400', 30, 40, 160, 150, {
    region: 'west-asia', status: 'strong', summary: 'One of several Turkish principalities in Anatolia; by tradition founded by Osman around 1300.', sources: ['finkel'], nodes: ['kg-ottomans'],
  }),
  P('pol-ethiopia', 'Solomonic Ethiopia', 'state', 1270, 1974, '1270–1974', 38.5, 10.5, 430, 250, {
    region: 'africa', status: 'consensus', summary: 'From 1270 the Solomonic dynasty claimed descent from Solomon and the Queen of Sheba. Under Menelik II Ethiopia defeated Italy at Adwa in 1896.',
    sources: ['taddesse', 'pakenham'],
  }),
  P('pol-france', 'The kingdom of France', 'state', 987, 1792, '987–1792', 2.5, 47, 430, 200, {
    region: 'europe', summary: 'A kingdom built outward from the Île-de-France over centuries.', sources: ['bartlett'],
  }),
  P('rel-islam-1300', 'The Islamic world, c. 1300', 'religion', 1250, 1450, 'c. 1250–1450', 40, 28, 1700, 700, {
    region: 'west-asia',
    lobes: [L(-6, 33, 500), L(-5, 14, 600), L(40, -4, 300), L(78, 26, 700), L(100, 3, 300), L(60, 40, 700), L(33, 39, 350)],
    summary: 'Islam now stretched from the Sahel and the Swahili coast to the Delhi Sultanate and the Strait of Melaka, carried by trade, scholars and conquest. Ibn Baṭṭūṭa travelled through much of it.',
    sources: ['hodgson', 'dunn'], nodes: ['kg-islam-spread', 'kg-ibn-battuta'],
  }),

  /* ------------------------------- Age VIII ------------------------------- */
  P('pol-inca', 'Tawantinsuyu (the Inca empire)', 'empire', 1438, 1533, 'c. 1438–1533', -72, -13.5, 450, 250, {
    nameNote: 'Tawantinsuyu means "the four parts together"; "Inca" was the ruler\'s title.', region: 'americas',
    lobes: [L(-78.5, -1, 330), L(-76, -7, 300), L(-68.5, -17, 330), L(-69.5, -24, 300), L(-70.5, -31, 300), L(-66, -25, 230)],
    summary: 'Built within about a century into the largest state of the pre-Columbian Americas, some 4,000 km long, run without money or markets in the European sense.',
    dispute: 'The traditional start of expansion, Pachacuti\'s accession around 1438, comes from Spanish chronicles and is now questioned.',
    sources: ['daltroy', 'hyslop'], nodes: ['kg-inca', 'kg-khipu', 'debate-d8-seminar'],
  }),
  P('pol-triple-alliance', 'The Triple Alliance (the "Aztec" empire)', 'empire', 1428, 1521, '1428–1521', -99, 19, 320, 200, {
    nameNote: 'Tenochtitlan, Texcoco and Tlacopan; "Aztec" became common only much later. The Mexica were the people of Tenochtitlan.', region: 'americas',
    lobes: [L(-96.5, 19, 200), L(-99.5, 17.5, 200), L(-93, 15.5, 160)],
    summary: 'A tributary empire: conquered altepetl kept their own rulers but sent goods, recorded in pictorial lists later copied into the Codex Mendoza.',
    sources: ['townsend', 'hassig'], nodes: ['kg-tenochtitlan', 'debate-d8-gate'],
  }),
  P('pol-tlaxcala', 'Tlaxcala', 'confederation', 1300, 1521, 'to 1521', -98.2, 19.3, 60, 50, {
    region: 'americas', summary: 'A confederation the Triple Alliance never conquered, which became Cortés\'s indispensable ally.', sources: ['townsend', 'restall'], nodes: ['kg-tenochtitlan'],
  }),
  P('pol-ming', 'Ming China', 'empire', 1368, 1644, '1368–1644', 112, 31, 1000, 350, {
    region: 'east-asia', lobes: [L(116.4, 39.5, 300), L(101, 25, 300)],
    summary: 'Founded by Zhu Yuanzhang, a former monk and rebel. Between 1405 and 1433 Zheng He\'s fleets sailed to Africa.', sources: ['brook'], nodes: ['kg-zheng-he'],
  }),
  P('pol-ott-1500', 'The Ottoman empire', 'empire', 1453, 1600, '1453–1600', 30, 40, 550, 250, {
    region: 'west-asia', lobes: [L(22, 42.5, 350), L(37, 35, 250)],
    summary: 'Mehmed II took Constantinople in 1453 and made it his capital; under Süleyman the empire ruled from Hungary to Iraq and Egypt.', sources: ['finkel'], nodes: ['kg-ottomans', 'kg-fall-constantinople'],
  }),
  P('pol-songhay', 'Songhay', 'empire', 1464, 1591, 'c. 1464–1591', -1, 16, 650, 350, {
    region: 'africa', summary: 'The great state of the middle Niger after Mali, with Gao and Timbuktu among its cities, until a Moroccan army invaded in 1591.', sources: ['hunwick'], nodes: ['kg-timbuktu'],
  }),
  P('pol-vijayanagara', 'Vijayanagara', 'empire', 1336, 1646, 'c. 1336–1646', 77, 14.5, 480, 250, {
    region: 'south-asia', summary: 'A south Indian empire whose capital was probably one of the largest cities in the world around 1500.', sources: ['stein'],
  }),
  P('pol-benin', 'Benin', 'state', 1300, 1897, 'to 1897', 5.6, 6.6, 190, 150, {
    region: 'africa', status: 'strong',
    summary: 'Ruled by obas from a walled capital, with a guild of brass-casters. In 1897 a British punitive expedition sacked the city and looted thousands of works.',
    sources: ['ajayi'], nodes: ['kg-benin'],
  }),
  P('pol-kongo', 'Kongo', 'state', 1400, 1914, 'c. 1400–1914', 14.5, -6, 300, 200, {
    region: 'africa', status: 'strong',
    summary: 'Met Portuguese ships in 1483; Afonso I (r. 1509–42) made Catholicism a royal religion on Kongo\'s own terms, and protested the uncontrolled slave trade in 1526.',
    sources: ['thornton'], nodes: ['kg-kongo', 'source-d9-afonso'],
  }),
  P('pol-joseon', 'Joseon Korea', 'state', 1392, 1897, '1392–1897', 127.5, 37.5, 300, 150, {
    region: 'east-asia', summary: 'King Sejong completed a new alphabet, now called Hangul, in 1443.', sources: ['times'],
  }),
  P('pol-haudenosaunee', 'The Haudenosaunee Confederacy', 'confederation', 1450, 1800, 'founding debated', -75.5, 42.8, 230, 200, {
    nameNote: 'Five nations: Mohawk, Oneida, Onondaga, Cayuga and Seneca.', region: 'americas', status: 'disputed',
    summary: 'Five nations around the eastern Great Lakes united under the Great Law of Peace.',
    dispute: 'Its founding date is debated, with proposals from the twelfth to the sixteenth century.', sources: ['times'], nodes: ['kg-cahokia'],
  }),
  P('lang-nahuatl', 'Nahuatl, a lingua franca', 'language', 1400, 1700, 'c. 1400–1700', -99, 19.5, 600, 400, {
    region: 'americas', lobes: [L(-91, 14.5, 300)],
    summary: 'Spoken far beyond the Triple Alliance\'s rule, and kept by Spanish friars and Nahua scribes as a written language of record after the conquest.',
    sources: ['lockhart'], nodes: ['kg-tenochtitlan'],
  }),
  P('lang-quechua', 'Quechua (runasimi) in the Andes', 'language', 1450, 1700, 'c. 1450–1700', -73, -12, 900, 400, {
    region: 'americas',
    summary: 'A language used across the Andes for administration and, after the conquest, for Christian teaching; its spread was older than, and outlasted, the Inca state.',
    sources: ['daltroy'], nodes: ['kg-inca'],
  }),
  P('lang-persianate', 'The Persianate world', 'language', 1000, 1850, 'c. 1000–1850', 62, 33, 1500, 600, {
    naming: 'scholarly', nameNote: 'Marshall Hodgson\'s word for cultures shaped by Persian as a language of rule and letters.', region: 'west-asia',
    lobes: [L(33, 39, 400), L(78, 25, 800), L(66, 40, 400)],
    summary: 'From Anatolia to Bengal, Persian was the language of courts, poetry and administration, even where rulers spoke Turkish.',
    sources: ['hodgson'], nodes: ['kg-gunpowder-empires'],
  }),

  /* ------------------------------- Age IX ------------------------------- */
  P('pol-qing-1700', 'Qing China', 'empire', 1644, 1759, '1644–1759', 113, 33, 1050, 350, {
    region: 'east-asia', lobes: [L(126, 45, 450), L(121, 23.7, 150), L(110, 43, 350)],
    summary: 'The Manchu Qing seized Beijing in 1644; their conquest of China took decades and cost millions of lives.', sources: ['rowe', 'perdue'], nodes: ['kg-qing'],
  }),
  P('pol-mughal', 'The Mughal empire', 'empire', 1526, 1857, '1526–1857', 78, 23, 950, 350, {
    region: 'south-asia', summary: 'After Babur\'s victory at Panipat in 1526 the Mughals ruled most of South Asia by 1700; Akbar pursued sulh-i kull, "peace with all".', sources: ['richards'], nodes: ['kg-gunpowder-empires'],
  }),
  P('pol-ott-1700', 'The Ottoman empire', 'empire', 1600, 1800, '1600–1800', 33, 36, 650, 300, {
    region: 'west-asia', lobes: [L(23, 43, 400), L(31, 28, 300), L(44, 33, 300), L(3, 36.5, 220), L(10, 35, 200), L(39.8, 21.4, 230)],
    summary: 'A vast, diverse empire with arrangements for its Christian and Jewish communities.', sources: ['finkel'], nodes: ['kg-ottomans', 'kg-gunpowder-empires'],
  }),
  P('pol-safavid', 'Safavid Iran', 'empire', 1501, 1736, '1501–1736', 53, 33, 750, 300, {
    region: 'west-asia', summary: 'Founded by Ismāʿīl I in 1501, it made Twelver Shiʿism the faith of Iran.', sources: ['hodgson'], nodes: ['kg-gunpowder-empires'],
  }),
  P('pol-tokugawa', 'Tokugawa Japan', 'state', 1603, 1868, '1603–1868', 137, 36, 480, 150, {
    region: 'east-asia', summary: 'Regulated trade through Nagasaki, Tsushima, Satsuma and Matsumae; the term sakoku, "closed country", was coined only in 1801.', sources: ['parker', 'rozman'],
  }),
  P('pol-russia', 'Russia (tsardom, then empire)', 'empire', 1547, 1917, '1547–1917', 60, 58, 1300, 600, {
    region: 'europe', lobes: [L(100, 60, 1400), L(135, 62, 800), L(40, 55, 600)],
    summary: 'Expanding across Siberia to the Pacific through the fur trade, forts and tribute from Indigenous peoples.', sources: ['perdue'],
    dispute: 'In Siberia, claims ran far ahead of control: the halo is wide.',
  }),
  P('pol-spanish-america', 'The Spanish monarchy in the Americas', 'empire', 1521, 1825, 'c. 1521–1825', -100, 21, 700, 450, {
    region: 'americas', lobes: [L(-75, -10, 650), L(-74, 5, 450), L(-62, -30, 500), L(-79, 22, 250), L(121, 14, 300)],
    summary: 'Viceroyalties of New Spain and Peru, with Manila across the Pacific. Silver from Potosí and Zacatecas flowed to Seville and to China.',
    dispute: 'Claimed territory far exceeded effective control; many Indigenous peoples remained independent for centuries.', status: 'strong',
    sources: ['elliott', 'lane'], nodes: ['kg-silver', 'kg-columbian-exchange'],
  }),
  P('pol-brazil-colonial', 'Portuguese Brazil', 'empire', 1530, 1822, 'c. 1530–1822', -40, -12, 600, 450, {
    region: 'americas', lobes: [L(-45, -22, 450), L(-48, -3, 400)],
    summary: 'Sugar plantations worked by enslaved Africans; Brazil received more captives than any other destination.', status: 'strong',
    dispute: 'Colonial claims reached far beyond the coastal settlements.', sources: ['boxerPort', 'eltisAtlas'], nodes: ['kg-atlantic-slave-trade'],
  }),
  P('pol-voc', 'Dutch East India Company (VOC) posts', 'empire', 1602, 1799, '1602–1799', 106.8, -6.2, 180, 150, {
    naming: 'period', region: 'southeast-asia', maritime: true, lobes: [L(128, -3.5, 220), L(18.4, -33.9, 150), L(80, 7, 150)],
    summary: 'A chartered company with its own armies and forts, from Batavia to the Moluccas, Ceylon and the Cape.', sources: ['boxerDutch'],
  }),
  P('pol-asante', 'Asante', 'state', 1700, 1902, 'c. 1700–1902', -1.6, 6.7, 200, 150, {
    region: 'africa', summary: 'A forest kingdom centred on Kumasi, rich in gold, deeply engaged in Atlantic trade, and conquered by Britain only in 1900–02.', sources: ['wilks'],
  }),
  P('pol-british-na', 'British colonies of the Atlantic seaboard', 'empire', 1607, 1776, '1607–1776', -75, 40, 450, 250, {
    region: 'americas', lobes: [L(-71.5, 43, 280), L(-79, 35, 330)],
    summary: 'Settler colonies whose expansion displaced Native nations; slavery was legal in all of them.', sources: ['elliott'],
  }),

  /* ------------------------------- Age X ------------------------------- */
  P('pol-british-empire', 'The British empire', 'empire', 1815, 1947, 'c. 1815–1947', -2, 54, 330, 200, {
    region: 'global',
    lobes: [L(78, 22, 1200), L(-100, 56, 1600), L(134, -25, 1600), L(174, -41, 330), L(31, 28, 330), L(30, 14, 550), L(8, 9, 450), L(-1, 7.5, 230), L(36, 0, 450), L(24, -30, 450), L(102, 4, 250), L(96, 21, 380)],
    summary: 'At its height the largest empire in history, ruling India through the Crown after 1858 and much of Africa after the 1880s.',
    dispute: 'Forms of rule varied enormously, from settler dominions to protectorates and occupation.',
    sources: ['bayly', 'pakenham', 'osterhammel'], nodes: ['kg-new-imperialism', 'kg-1857'],
  }),
  P('pol-french-empire', 'The French empire', 'empire', 1830, 1962, 'c. 1830–1962', 2.5, 46.5, 380, 200, {
    region: 'global', lobes: [L(3, 32, 550), L(-5, 14, 1000), L(106, 16, 430), L(46.8, -19, 380), L(15, 0, 500)],
    summary: 'From the invasion of Algeria (1830) to West and Equatorial Africa, Madagascar and Indochina.', sources: ['pakenham', 'osterhammel'], nodes: ['kg-new-imperialism'],
  }),
  P('pol-russia-1900', 'The Russian empire (Central Asia and the Caucasus)', 'empire', 1860, 1917, 'c. 1860–1917', 65, 42, 650, 300, {
    region: 'central-asia', lobes: [L(44, 42, 250)],
    summary: 'Conquests in the Caucasus and Central Asia; the Trans-Siberian railway was begun in 1891.', sources: ['marks', 'osterhammel'],
  }),
  P('pol-qing-1900', 'Qing China', 'empire', 1760, 1912, '1760–1912', 110, 33, 1050, 350, {
    region: 'east-asia', lobes: [L(85, 41, 600), L(88, 32, 650), L(103, 47, 650), L(126, 45, 450)],
    summary: 'By about 1760 the Qing ruled an empire far larger than the Ming, with Tibet as a protectorate. After 1839 it faced the Opium Wars and the Taiping war.',
    sources: ['rowe', 'perdue'], nodes: ['kg-qing', 'kg-opium-wars'],
  }),
  P('pol-ott-1900', 'The Ottoman empire', 'empire', 1800, 1922, '1800–1922', 35, 37, 550, 250, {
    region: 'west-asia', lobes: [L(44, 33, 300), L(39.8, 21.4, 250), L(14, 30, 300), L(25, 41.5, 150)],
    summary: 'Reforming, shrinking and contested from within and without until its defeat in the First World War.', sources: ['finkel', 'osterhammel'], nodes: ['kg-ottomans'],
  }),
  P('pol-japan-meiji', 'Imperial Japan', 'empire', 1868, 1947, '1868–1947', 137, 36, 480, 150, {
    region: 'east-asia', lobes: [L(121, 23.7, 150), L(127.5, 37.5, 250)],
    summary: 'After the Meiji Restoration of 1868 a new elite built a conscript army and railways; by 1910 Japan ruled Taiwan and Korea.', sources: ['osterhammel'], nodes: ['kg-meiji'],
  }),
  P('pol-usa', 'The United States', 'state', 1776, 2025, 'from 1776', -98, 39, 1600, 300, {
    region: 'americas', lobes: [L(-150, 63, 550)],
    summary: 'A republic that expanded across the continent by purchase, war and the dispossession of Native nations; slavery was abolished in 1865.', sources: ['osterhammel', 'wpp'],
  }),
  P('pol-congo-free-state', 'The Congo Free State', 'state', 1885, 1908, '1885–1908', 23, -3, 850, 300, {
    region: 'africa',
    summary: 'King Leopold II\'s personal colony, where agents forced people to gather wild rubber through hostage-taking, mutilation and killing. The death toll is disputed; no reliable census exists.',
    sources: ['pakenham'], nodes: ['kg-new-imperialism'],
  }),
  P('pol-german-africa', 'German colonies in Africa', 'empire', 1884, 1919, '1884–1919', 17, -22, 550, 250, {
    region: 'africa', lobes: [L(35, -6, 550), L(12, 5, 380), L(1, 8, 150)],
    summary: 'In South West Africa (1904–08) German forces waged a war of annihilation against the Herero and Nama; Germany acknowledged the killings as genocide in 2021.', sources: ['pakenham'], nodes: ['kg-new-imperialism'],
  }),
  P('pol-portuguese-africa', 'Portuguese Angola and Mozambique', 'empire', 1575, 1975, 'to 1975', 17.5, -12, 650, 300, {
    region: 'africa', lobes: [L(35, -18, 550)],
    summary: 'Coastal footholds for centuries, extended inland after the 1880s; Portugal\'s colonial wars ended only after its own revolution of 1974.',
    dispute: 'Effective control inland came late: the halo is wide.', sources: ['boxerPort', 'pakenham'],
  }),
  P('pol-dutch-indies', 'The Netherlands East Indies', 'empire', 1800, 1949, '1800–1949', 113, -3, 1300, 400, {
    region: 'southeast-asia', summary: 'Dutch colonial rule, extended across the archipelago in the nineteenth century; Indonesia declared independence in 1945.', sources: ['osterhammel'],
  }),
  P('pol-siam', 'Siam', 'state', 1782, 2025, 'from 1782', 101, 15, 420, 200, {
    region: 'southeast-asia', summary: 'A kingdom that kept its independence between British and French empires.', sources: ['osterhammel'],
  }),
  P('pol-qajar', 'Qajar Iran', 'state', 1789, 1925, '1789–1925', 53, 33, 750, 300, {
    region: 'west-asia', summary: 'Squeezed between Russian and British power.', sources: ['osterhammel'],
  }),
  P('pol-brazil', 'Brazil (empire, then republic)', 'state', 1822, 2025, 'from 1822', -52, -11, 1500, 400, {
    region: 'americas', summary: 'Independent in 1822; the last country in the Americas to abolish slavery, in 1888.', sources: ['osterhammel', 'wpp'],
  }),

  /* ------------------------------- Age XI ------------------------------- */
  P('pol-ussr', 'The Soviet Union', 'state', 1922, 1991, '1922–1991', 60, 58, 1300, 400, {
    region: 'europe', lobes: [L(100, 60, 1400), L(135, 60, 800), L(65, 42, 600), L(30, 52, 500)],
    summary: 'Born of revolution and civil war; dissolved in December 1991.', sources: ['hobsbawm', 'westad'], nodes: ['kg-cold-war'],
  }),
  P('pol-prc', 'The People\'s Republic of China', 'state', 1949, 2025, 'from 1949', 105, 35, 1200, 350, {
    region: 'east-asia', lobes: [L(85, 41, 600), L(88, 32, 600), L(126, 45, 400), L(113, 25, 400)],
    summary: 'Proclaimed on 1 October 1949. The Great Leap famine of 1959–61 was the deadliest on record; in recent decades China became the world\'s leading manufacturer.',
    sources: ['westad', 'wpp'], nodes: ['kg-great-leap', 'kg-cold-war'],
  }),
  P('pol-nato', 'NATO members', 'confederation', 1949, 1991, '1949–1991 (shown)', -40, 45, 2000, 600, {
    naming: 'period', region: 'global', lobes: [L(-98, 40, 1600), L(5, 49, 700), L(35, 39, 450), L(-100, 57, 1300)],
    summary: 'A military alliance led by the United States.', sources: ['westad', 'hobsbawm'], nodes: ['kg-cold-war'],
  }),
  P('pol-warsaw', 'Warsaw Pact members', 'confederation', 1955, 1991, '1955–1991', 22, 50, 550, 250, {
    region: 'europe', summary: 'A Soviet-led alliance of eastern European states.', sources: ['westad', 'hobsbawm'], nodes: ['kg-cold-war'],
  }),
  P('pol-india', 'The Republic of India', 'state', 1947, 2025, 'from 1947', 79, 22, 1050, 300, {
    region: 'south-asia', summary: 'Independent in August 1947, amid a Partition that displaced perhaps 10–20 million people.', sources: ['khanPartition', 'wpp'], nodes: ['kg-partition', 'kg-decolonisation'],
  }),
  P('pol-pakistan', 'Pakistan', 'state', 1947, 2025, 'from 1947 (East Pakistan to 1971)', 69, 29.5, 550, 250, {
    region: 'south-asia', lobes: [L(90, 24, 230)], summary: 'Created at Partition in two wings; the eastern wing became Bangladesh in 1971.', sources: ['khanPartition'], nodes: ['kg-partition'],
  }),
  P('pol-indonesia', 'Indonesia', 'state', 1945, 2025, 'from 1945', 115, -2, 1400, 400, {
    region: 'southeast-asia', summary: 'Independence declared in 1945 and recognised in 1949. In 1965–66 army-led killings of alleged communists claimed perhaps 500,000 to a million lives.', sources: ['westad', 'wpp'], nodes: ['kg-decolonisation'],
  }),
  P('pol-ghana-1957', 'Ghana', 'state', 1957, 2025, 'from 1957', -1.2, 7.9, 230, 120, {
    region: 'africa', nameNote: 'Named after the medieval empire of Ghana, far to the north-west.', summary: 'Independent in 1957 under Kwame Nkrumah, early in the wave of African decolonisation.', sources: ['hobsbawm', 'westad'], nodes: ['kg-decolonisation', 'kg-ghana'],
  }),
  P('pol-nigeria', 'Nigeria', 'state', 1960, 2025, 'from 1960', 8, 9.5, 480, 200, {
    region: 'africa', summary: 'One of seventeen African states independent in 1960; today Africa\'s most populous country.', sources: ['westad', 'wpp'], nodes: ['kg-decolonisation'],
  }),
  P('pol-algeria', 'Algeria', 'state', 1962, 2025, 'from 1962', 3, 28, 800, 300, {
    region: 'africa', summary: 'Independent in 1962 after a war (1954–62) in which France used detention and torture.', sources: ['westad'], nodes: ['kg-decolonisation'],
  }),
];
