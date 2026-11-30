/**
 * Controlled vocabularies for the catalogue's facets: subjects, document
 * types and administrative functions. Subjects are assigned by keyword rules
 * over a record's own text; they are finding aids, not claims about the past.
 */
import { fold } from './text';

export const SUBJECTS: { name: string; stems: string[] }[] = [
  {
    name: 'Trade and exchange',
    stems: [
      'trade',
      'trading',
      'trader',
      'merchant',
      'market',
      'commerce',
      'commercial',
      'pepper',
      'silk$',
      'silver',
      'cotton',
      'calico',
      'spice',
      'caravan',
      'cargo',
      'consignment',
      'partnership',
      'exchange',
      'tribute',
      'gold$',
    ],
  },
  {
    name: 'Religion and belief',
    stems: [
      'religio',
      'god$',
      'gods$',
      'divin',
      'ritual',
      'buddh',
      'christian',
      'islam',
      'muslim',
      'jewish',
      'jews',
      'synagogue',
      'church',
      'temple',
      'shrine',
      'priest',
      'monk',
      'faith',
      'sacred',
      'ancestor',
      'oracle',
      'missionar',
      'pope',
      'caliph',
      'quetzalcoatl',
      'renouncer',
      'zarathustra',
      'cross$',
    ],
  },
  {
    name: 'Law and justice',
    stems: ['law$', 'laws$', 'legal', 'court$', 'judge', 'justice', 'statute', 'ordinance', 'edict', 'punish', 'trial$', 'nuremberg', 'commission', 'rights'],
  },
  {
    name: 'States and empires',
    stems: [
      'empire',
      'emperor',
      'imperial',
      'king$',
      'kings$',
      'kingdom',
      'state$',
      'states$',
      'dynasty',
      'sultan',
      'monarch',
      'ruler$',
      'rulers$',
      'caliph',
      'mansa',
      'khan',
      'council',
      'government',
      'administration',
    ],
  },
  {
    name: 'War and violence',
    stems: ['war$', 'wars$', 'battle', 'army$', 'armies$', 'soldier', 'siege$', 'massacre', 'conquest', 'conquer', 'weapon', 'military', 'gun$', 'guns$', 'gunpowder', 'violence', 'wound'],
  },
  {
    name: 'Slavery and unfree labour',
    stems: ['slave', 'slavery', 'enslav', 'serf', 'bonded', 'apprentice', 'abolition', 'unfree', 'compensation'],
  },
  {
    name: 'Disease, death and demography',
    stems: [
      'plague',
      'disease',
      'epidemic',
      'pandemic',
      'mortality',
      'famine',
      'population',
      'census',
      'demograph',
      'death',
      'dying',
      'smallpox',
      'infection',
      'burial',
      'cemeter',
      'skeleton',
      'pestis',
    ],
  },
  {
    name: 'Environment and climate',
    stems: ['climate', 'drought', 'ice$', 'monsoon', 'volcan', 'tree ring', 'flood$', 'soil$', 'environment', 'anthropocene', 'el nino', 'rainfall', 'forest', 'sea level', 'geolog'],
  },
  {
    name: 'Farming and food',
    stems: ['farm$', 'farming', 'farmed', 'farmer', 'agricultur', 'crop$', 'cereal', 'rice$', 'maize', 'domesticat', 'herd$', 'milk$', 'grain', 'harvest', 'garden', 'food$', 'wage', 'rent$'],
  },
  {
    name: 'Writing, records and archives',
    stems: [
      'writing',
      'written',
      'script',
      'tablet',
      'archive',
      'record$',
      'records$',
      'manuscript',
      'scribe',
      'inscription',
      'literacy',
      'paper$',
      'printing',
      'printed',
      'catalogue',
      'letter$',
      'letters$',
      'codex',
      'minutes',
      'khipu',
      'translat',
    ],
  },
  {
    name: 'Science, technology and medicine',
    stems: ['science', 'scientific', 'technolog', 'compass', 'steam', 'industrial', 'medicine', 'physician', 'galen', 'dna$', 'genome', 'radiocarbon', 'luminescence', 'uranium', 'coal', 'machine'],
  },
  {
    name: 'Art and material culture',
    stems: ['art$', 'paint', 'painting', 'drawing', 'bead$', 'carv', 'ochre', 'symbol$', 'sculpt', 'ornament', 'pillar', 'pottery', 'pots$', 'brass', 'lienzo$', 'image$'],
  },
  {
    name: 'Ideas and philosophy',
    stems: ['philosoph', 'thought', 'virtue', 'ethic', 'axial', 'enlightenment', 'idea$', 'teaching', 'wisdom', 'confucius', 'kongzi', 'analects'],
  },
  {
    name: 'Economy and labour',
    stems: [
      'wage',
      'wages',
      'labour',
      'labourer',
      'rent$',
      'price$',
      'income',
      'economic',
      'economy',
      'industr',
      'capital',
      'money$',
      'coin$',
      'coins$',
      'tax$',
      'revenue',
      'loan$',
      'growth',
      'poverty',
      'cotton',
      'divergence',
    ],
  },
  {
    name: 'Revolution and political ideas',
    stems: ['revolution', 'citizen', 'democra', 'liberty', 'nation$', 'republic', 'independence', 'declaration', 'rights', 'rebellion', 'mutiny', 'liberal'],
  },
  {
    name: 'Genocide and mass violence',
    stems: ['genocide', 'holocaust', 'extermination', 'mass killing', 'atrocity', 'wannsee', 'ghetto', 'murder', 'killing'],
  },
  {
    name: 'Travel, encounter and migration',
    stems: ['travel', 'traveller', 'embassy', 'envoy', 'ambassador', 'migration', 'migrat', 'journey', 'encounter', 'voyage', 'diaspora', 'exile$', 'seafaring', 'crossing'],
  },
  {
    name: 'Women, gender and family',
    stems: ['women$', 'woman$', 'wife$', 'mother', 'childbirth', 'family', 'marriage', 'gender', 'girl$', 'lady$', 'queen$', 'birth$'],
  },
  {
    name: 'Memory and historiography',
    stems: ['memory', 'historiograph', 'historian', 'interpret', 'debate$', 'myth$', 'remember', 'testimony', 'silenc', 'objectiv', 'construct'],
  },
  {
    name: 'Cities and settlement',
    stems: ['city$', 'cities$', 'town$', 'urban', 'settlement', 'house$', 'houses$', 'capital', 'village', 'mound$', 'palace'],
  },
  {
    name: 'Colonialism and empire-building',
    stems: ['colonial', 'colony', 'colonies', 'colonis', 'settler', 'imperialism', 'decolonis', 'conquistador', 'terra nullius', 'company'],
  },
  {
    name: 'Human origins and deep time',
    stems: ['homo sapiens', 'neanderthal', 'denisovan', 'hominin', 'human evolution', 'fossil', 'behaviour', 'behavioural', 'stone age', 'sahul', 'bp$'],
  },
];

// A stem ending in "$" must match a whole word (optionally plural); others match word prefixes.
const stemRe = (x: string) => (x.endsWith('$') ? `${x.slice(0, -1)}s?\\b` : x).replace(/ /g, '\\s+');
const SUBJECT_RES = SUBJECTS.map((s) => ({
  name: s.name,
  re: new RegExp(`\\b(?:${s.stems.map(stemRe).join('|')})`, 'g'),
}));

/**
 * Up to `max` subjects: a subject counts if its stems occur in the heading
 * (title and summary), or at least twice in the body.
 */
export function subjectsFor(head: string, body: string, max = 4): string[] {
  const h = fold(head);
  const b = fold(body);
  const scored: { name: string; score: number }[] = [];
  for (const s of SUBJECT_RES) {
    const hn = (h.match(s.re) || []).length;
    const bn = (b.match(s.re) || []).length;
    const score = hn * 3 + bn;
    if (hn > 0 || bn >= 2) scored.push({ name: s.name, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map((s) => s.name);
}

/** Document types: one controlled label per record. */
export const DOC_TYPES = [
  'Law or decree',
  'Inscription',
  'Letter',
  'Report',
  'Chronicle or history',
  'Speech',
  'Minutes or register',
  'Autobiography or testimony',
  'Essay or article',
  'Geography or travel',
  'Sayings or teachings',
  'Manuscript',
  'Object or artwork',
  'Site or monument',
  'Data or measurement',
  'Text extract',
  'Scholarly finding',
  'Book',
  'Article or chapter',
  'Biography',
  'Reference article',
  'Method guide',
  'Claim',
  'Case file',
  'Legal record',
  'Map or image',
] as const;

/** For investigation sources, whose kinds come from a fixed list. */
export function docTypeOfSourceKind(kind: string): string {
  switch (kind) {
    case 'letter':
      return 'Letter';
    case 'record':
      return 'Minutes or register';
    case 'legal':
      return 'Legal record';
    case 'inscription':
      return 'Inscription';
    case 'object':
      return 'Object or artwork';
    case 'testimony':
      return 'Autobiography or testimony';
    case 'map':
    case 'image':
      return 'Map or image';
    case 'data':
      return 'Data or measurement';
    case 'scholarship':
      return 'Scholarly finding';
    default:
      return 'Text extract';
  }
}

export function docTypeOfEvidence(kind: string): string {
  switch (kind) {
    case 'artefact':
      return 'Object or artwork';
    case 'site':
      return 'Site or monument';
    case 'data':
      return 'Data or measurement';
    case 'testimony':
      return 'Autobiography or testimony';
    case 'scholarship':
      return 'Scholarly finding';
    default:
      return 'Text extract';
  }
}

/**
 * Administrative functions: what activity produced a record. Archivists
 * describe records by the function that created them because the same
 * subject can appear in records of many functions.
 */
export const FUNCTIONS = {
  law: 'Law-making and decree',
  justice: 'Courts and legal process',
  divination: 'Divination and ritual',
  diplomacy: 'Diplomacy and embassy',
  proclamation: 'Royal proclamation',
  administration: 'Government administration',
  commerce: 'Commerce and private business',
  history: 'History-writing',
  geography: 'Geography and travel writing',
  teaching: 'Teaching and moral instruction',
  testimony: 'Testimony and witness',
  campaigning: 'Campaigning and advocacy',
  documentation: 'Documentation under persecution',
  scholarship: 'Scholarship and science',
  commentary: 'Political commentary',
  ethnography: 'Missionary ethnography',
  reporting: 'Reporting to a ruler',
  building: 'Building and monument-making',
  household: 'Household and burial',
  making: 'Making marks and images',
  measurement: 'Measurement and survey',
  reference: 'Reference and teaching',
} as const;

export function functionOfSourceDoc(kind: string, purpose = '', creator = ''): string {
  const p = fold(`${purpose} ${creator}`);
  if (kind === 'legal') return FUNCTIONS.justice;
  if (kind === 'letter' && /merchant|partner|trade|agent|cargo|consign|sale|price|business/.test(p)) return FUNCTIONS.commerce;
  if (kind === 'letter') return /king|sultan|caliph|governor|ambassador|envoy/.test(p) ? FUNCTIONS.diplomacy : FUNCTIONS.commerce;
  if (kind === 'record') return /court|judge|qadi|deposition/.test(p) ? FUNCTIONS.justice : FUNCTIONS.administration;
  if (kind === 'testimony') return FUNCTIONS.testimony;
  if (kind === 'inscription') return FUNCTIONS.proclamation;
  if (kind === 'data' || kind === 'map') return FUNCTIONS.measurement;
  if (kind === 'scholarship') return FUNCTIONS.scholarship;
  if (kind === 'object' || kind === 'image') return FUNCTIONS.making;
  return FUNCTIONS.administration;
}
