/**
 * Alternative terminology. Searching any term in a group also searches the
 * others. The first term is the form the catalogue prefers. Groups record
 * spellings, romanisations, older and newer names, and names given by
 * outsiders; the note says which, so the table teaches as well as finds.
 */
export interface SynonymGroup {
  key: string;
  terms: string[];
  note: string;
}

export const SYNONYMS: SynonymGroup[] = [
  // Spelling and romanisation
  {
    key: 'geniza',
    terms: ['geniza', 'genizah', 'Cairo Geniza'],
    note: 'Two romanisations of the Hebrew word for a storeroom of discarded writings. Cambridge University Library spells it "Genizah".',
  },
  {
    key: 'khipu',
    terms: ['khipu', 'quipu'],
    note: '"Khipu" follows Quechua spelling; "quipu" is the older Spanish-based spelling.',
  },
  {
    key: 'inka',
    terms: ['Inka', 'Inca'],
    note: '"Inka" follows Quechua spelling; "Inca" is the established English form.',
  },
  {
    key: 'tawantinsuyu',
    terms: ['Tawantinsuyu', 'Tahuantinsuyu', 'Inka empire', 'Inca empire'],
    note: 'The Quechua name of the Inka state, in modern and older spellings, and the English description.',
  },
  {
    key: 'cusco',
    terms: ['Cusco', 'Cuzco', 'Qusqu'],
    note: 'Spanish-based, older English and Quechua spellings of the Inka capital.',
  },
  {
    key: 'motecuhzoma',
    terms: ['Motecuhzoma', 'Moctezuma', 'Montezuma'],
    note: 'A Nahuatl name in a scholarly romanisation, the usual Spanish form, and the older English form.',
  },
  {
    key: 'mexica',
    terms: ['Mexica', 'Aztec', 'Aztecs'],
    note: "The people's own name, and the label later writers gave them.",
  },
  {
    key: 'nahuatl',
    terms: ['Nahuatl', 'Nahua'],
    note: 'The language, and the peoples who spoke it.',
  },
  {
    key: 'ashoka',
    terms: ['Ashoka', 'Asoka', 'Aśoka', 'Devanampiya Piyadasi'],
    note: "Two romanisations of the Maurya emperor's name, and the title his own edicts use.",
  },
  {
    key: 'maurya',
    terms: ['Maurya', 'Mauryan', 'Mauryas'],
    note: "The dynasty's name, and the adjective formed from it.",
  },
  {
    key: 'kongzi',
    terms: ['Kongzi', 'Confucius', 'Kong Fuzi'],
    note: 'The pinyin name, and the Latinised form long used in Europe.',
  },
  {
    key: 'analects',
    terms: ['Analects', 'Lunyu'],
    note: 'The English title, and the Chinese title in pinyin.',
  },
  {
    key: 'laozi',
    terms: ['Laozi', 'Lao-tzu', 'Lao Tzu'],
    note: 'Pinyin and Wade–Giles romanisations.',
  },
  {
    key: 'daodejing',
    terms: ['Daodejing', 'Tao Te Ching'],
    note: 'Pinyin and Wade–Giles romanisations.',
  },
  {
    key: 'chinggis',
    terms: ['Chinggis Khan', 'Genghis Khan', 'Chinggis', 'Genghis', 'Temujin'],
    note: 'A romanisation closer to Mongolian, the common English form, and his birth name.',
  },
  {
    key: 'qubilai',
    terms: ['Qubilai', 'Kublai', 'Khubilai'],
    note: "Romanisations of the same Mongol ruler's name.",
  },
  {
    key: 'juvayni',
    terms: ['Juvayni', 'Juwayni'],
    note: "Persian-style and Arabic-style romanisations of the historian's name.",
  },
  {
    key: 'ibn-battuta',
    terms: ['Ibn Battuta', 'Ibn Batuta'],
    note: "Spellings of the traveller's name with and without the doubled consonant.",
  },
  {
    key: 'ibn-fadlan',
    terms: ['Ibn Fadlan', 'Ahmad ibn Fadlan'],
    note: "Short and full forms of the envoy's name.",
  },
  {
    key: 'rus',
    terms: ['Rus', 'Rusiyyah'],
    note: "The source's word for the river traders, and the Arabic form Montgomery's translation discusses.",
  },
  {
    key: 'mughal',
    terms: ['Mughal', 'Moghul', 'Mogul'],
    note: "Variant English spellings of the dynasty's name.",
  },
  {
    key: 'suleyman',
    terms: ['Suleyman', 'Suleiman', 'Soliman'],
    note: 'Turkish, common English and older European spellings.',
  },
  {
    key: 'sunjata',
    terms: ['Sunjata', 'Sundiata'],
    note: "Spellings of the hero's name in different tellings and editions of the Mande epic.",
  },
  {
    key: 'mahavamsa',
    terms: ['Mahavamsa', 'Great Chronicle of Ceylon'],
    note: "The Pali title, and the English subtitle of Geiger's translation.",
  },
  {
    key: 'catalhoyuk',
    terms: ['Catalhoyuk', 'Catal Huyuk', 'Catal Hoyuk'],
    note: 'Spellings with and without Turkish letters; older literature writes "Çatal Hüyük".',
  },
  {
    key: 'gobekli',
    terms: ['Gobekli Tepe', 'Gobeklitepe'],
    note: 'Written as two words or as one.',
  },
  {
    key: 'teotihuacan',
    terms: ['Teotihuacan', 'Teotihuacán'],
    note: 'With and without the Spanish accent.',
  },
  {
    key: 'tenochtitlan',
    terms: ['Tenochtitlan', 'Mexico-Tenochtitlan'],
    note: 'Short and full names of the Mexica capital.',
  },
  {
    key: 'mbanza-kongo',
    terms: ['Mbanza Kongo', 'São Salvador', 'Sao Salvador', "M'banza Kongo"],
    note: 'The Kongo capital was renamed São Salvador by the later sixteenth century; the African name returned after Angolan independence.',
  },
  {
    key: 'afonso',
    terms: ['Afonso I', 'Mvemba a Nzinga', 'Nzinga Mbemba'],
    note: "The Kongo king's baptismal and Kikongo names.",
  },
  {
    key: 'ghana',
    terms: ['Ghana', 'Wagadu'],
    note: "Arabic writers' name for the Sahelian kingdom, and the name in Soninke oral traditions. Not the modern state of Ghana.",
  },
  {
    key: 'karakorum',
    terms: ['Karakorum', 'Qaraqorum', 'Kharkhorin'],
    note: 'The Mongol capital, an alternative romanisation, and the modern town beside its ruins.',
  },
  {
    key: 'oyneg-shabes',
    terms: ['Oyneg Shabes', 'Oneg Shabbat', 'Oneg Shabbos', 'Ringelblum Archive'],
    note: "Yiddish and Hebrew-based spellings of the group's name, and the name the archive is catalogued under.",
  },
  {
    key: 'equiano',
    terms: ['Olaudah Equiano', 'Gustavus Vassa'],
    note: 'Both names stand on the title page of his Narrative.',
  },
  {
    key: 'fustat',
    terms: ['Fustat', 'Fusṭāṭ', 'Old Cairo', 'Misr al-Qadima'],
    note: 'Fustat lies within the district now called Old Cairo (Misr al-Qadima).',
  },
  {
    key: 'mangalore',
    terms: ['Mangalore', 'Mangaluru'],
    note: "English and Kannada-based forms of the port's name.",
  },
  {
    key: 'yinxu',
    terms: ['Yinxu', 'Anyang', 'Ruins of Yin'],
    note: 'The late Shang capital, the modern city at the site, and the English meaning of "Yinxu".',
  },
  {
    key: 'sri-lanka',
    terms: ['Sri Lanka', 'Ceylon', 'Lanka'],
    note: 'The modern name, and the name used in colonial-era scholarship.',
  },
  {
    key: 'constantinople',
    terms: ['Constantinople', 'Istanbul', 'Byzantium'],
    note: 'One city under its Roman, modern Turkish and ancient Greek names. Choose the name of the period you study.',
  },
  {
    key: 'byzantine',
    terms: ['Byzantine', 'Eastern Roman', 'Rhomaioi'],
    note: 'A label popularised by a German scholar centuries later; the people called themselves Romans.',
  },
  {
    key: 'kyiv',
    terms: ['Kyiv', 'Kiev'],
    note: 'Ukrainian-based and older Russian-based romanisations.',
  },
  {
    key: 'beijing',
    terms: ['Beijing', 'Peking'],
    note: 'Pinyin and older postal romanisation.',
  },
  {
    key: 'guangzhou',
    terms: ['Guangzhou', 'Canton'],
    note: 'Pinyin, and the old European name.',
  },
  {
    key: 'qin',
    terms: ['Qin', "Ch'in"],
    note: 'Pinyin and Wade–Giles romanisations.',
  },
  {
    key: 'song-dynasty',
    terms: ['Song dynasty', 'Sung dynasty'],
    note: 'Pinyin and Wade–Giles romanisations.',
  },
  {
    key: 'tang-dynasty',
    terms: ['Tang dynasty', "T'ang dynasty"],
    note: 'Pinyin and Wade–Giles romanisations.',
  },
  {
    key: 'mao',
    terms: ['Mao Zedong', 'Mao Tse-tung'],
    note: 'Pinyin and Wade–Giles romanisations.',
  },
  // Names for events and periods
  {
    key: 'black-death',
    terms: ['Black Death', 'Great Mortality', 'second plague pandemic'],
    note: "A later name, a name used at the time, and the epidemiologists' description.",
  },
  {
    key: 'holocaust',
    terms: ['Holocaust', 'Shoah', 'Final Solution'],
    note: "The English term, the Hebrew term, and the perpetrators' euphemism, which should only appear in quotation marks.",
  },
  {
    key: '1857',
    terms: ['Sepoy Mutiny', 'Indian Rebellion of 1857', 'War of Independence of 1857', 'Revolt of 1857'],
    note: 'Rival names for the rising of 1857. Each implies an interpretation.',
  },
  {
    key: 'great-leap-famine',
    terms: ['Great Leap famine', 'Great Chinese Famine', 'Great Famine'],
    note: 'Names for the famine of 1958–61 in China.',
  },
  {
    key: 'neolithic-revolution',
    terms: ['Neolithic Revolution', 'agricultural revolution', 'origins of agriculture'],
    note: "Childe's phrase, and more neutral descriptions.",
  },
  {
    key: 'columbian-exchange',
    terms: ['Columbian Exchange', 'Great Dying'],
    note: "Crosby's term for the transfers after 1492, and the name for the demographic collapse they brought.",
  },
  {
    key: 'slave-trade',
    terms: ['slave trade', 'trade in enslaved people', 'Middle Passage', 'transatlantic slavery'],
    note: 'Older and newer phrasings. Many historians now prefer "enslaved people" to "slaves" because it names a condition imposed, not an identity.',
  },
  {
    key: 'enslaved',
    terms: ['enslaved', 'slave', 'slaves', 'slavery'],
    note: 'Search both: catalogues written at different times use different words.',
  },
  {
    key: 'feudalism',
    terms: ['feudalism', 'feudal system', 'fief', 'vassal'],
    note: 'The construct, and the medieval terms historians built it from.',
  },
  {
    key: 'axial',
    terms: ['Axial Age', 'Achsenzeit'],
    note: "English and Jaspers's German.",
  },
  {
    key: 'great-divergence',
    terms: ['Great Divergence', 'European miracle', 'rise of the West'],
    note: 'Labels for the same question, each with a different starting assumption.',
  },
  {
    key: 'anthropocene',
    terms: ['Anthropocene', 'Holocene'],
    note: 'The proposed epoch, and the epoch it would have followed.',
  },
  // Dating and method vocabulary
  {
    key: 'bp',
    terms: ['BP', 'before present', 'years ago'],
    note: 'BP counts back from 1950.',
  },
  {
    key: 'bce',
    terms: ['BCE', 'BC'],
    note: 'Before the Common Era, and Before Christ: the same years.',
  },
  {
    key: 'ce',
    terms: ['CE', 'AD'],
    note: 'Common Era, and Anno Domini: the same years.',
  },
  {
    key: 'osl',
    terms: ['optically stimulated luminescence', 'OSL', 'luminescence'],
    note: 'The method and its abbreviation.',
  },
  {
    key: 'radiocarbon',
    terms: ['radiocarbon', 'carbon-14', 'C14'],
    note: 'Names for the same dating method.',
  },
  {
    key: 'dna',
    terms: ['ancient DNA', 'aDNA', 'genome', 'genomes'],
    note: 'Ways the literature refers to genetic evidence from the dead.',
  },
  {
    key: 'stele',
    terms: ['stele', 'stela', 'stelae'],
    note: 'Greek and Latin forms of the word for an inscribed standing stone.',
  },
  {
    key: 'oracle-bone',
    terms: ['oracle bone', 'oracle-bone', 'plastron', 'scapula', 'jiaguwen'],
    note: 'The objects, the shells and bones used, and the Chinese term for the script.',
  },
  {
    key: 'cuneiform',
    terms: ['cuneiform', 'clay tablet'],
    note: 'The script, and the medium it was mostly written on.',
  },
  {
    key: 'risala',
    terms: ['risala', 'epistle', 'report'],
    note: 'The Arabic genre word, and its usual English renderings.',
  },
  {
    key: 'carta',
    terms: ['carta de relacion', 'letter-report'],
    note: 'The Spanish genre name, and its English rendering.',
  },
];

import { fold, words } from './text';

/** Each term as a folded word sequence, with its group. */
export const SYN_INDEX: { seq: string[]; group: SynonymGroup }[] = SYNONYMS.flatMap((g) => g.terms.map((t) => ({ seq: words(t), group: g })))
  .filter((x) => x.seq.length)
  .sort((a, b) => b.seq.length - a.seq.length);

export function groupOf(term: string): SynonymGroup | undefined {
  const f = fold(term).trim();
  return SYNONYMS.find((g) => g.terms.some((t) => fold(t) === f));
}
