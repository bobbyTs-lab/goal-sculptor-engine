/**
 * Curated catalogue metadata for the Classic Archive's primary sources.
 *
 * Every repository and collection named here is attested in the source's own
 * content: `attest` is a phrase that must occur in its provenance, origin,
 * kind or translation (catalogue.test.ts checks this), so the catalogue never
 * places a document anywhere the content does not.
 */
import { FUNCTIONS } from './vocab';
import type { Region } from './places';

export interface SourceMeta {
  repository?: { name: string; attest: string };
  collection?: { name: string; attest: string };
  docType: string;
  fn: string;
  regions: Region[];
}

export const SOURCE_META: Record<string, SourceMeta> = {
  'd1-drawing': {
    docType: 'Object or artwork',
    fn: FUNCTIONS.making,
    regions: ['Southern Africa'],
  },
  'd1-sulawesi': {
    repository: { name: 'In place (cave wall)', attest: 'cave painting' },
    docType: 'Object or artwork',
    fn: FUNCTIONS.making,
    regions: ['Southeast Asia'],
  },
  'd2-gobekli': {
    repository: {
      name: 'In place (World Heritage Site)',
      attest: 'UNESCO World Heritage Site',
    },
    docType: 'Site or monument',
    fn: FUNCTIONS.building,
    regions: ['West Asia'],
  },
  'd2-catal': {
    docType: 'Site or monument',
    fn: FUNCTIONS.household,
    regions: ['West Asia'],
  },
  'd3-hammurabi': {
    repository: { name: 'Louvre, Paris', attest: 'Now in the Louvre, Paris' },
    docType: 'Law or decree',
    fn: FUNCTIONS.law,
    regions: ['West Asia'],
  },
  'd3-oracle': {
    repository: {
      name: 'Institute of History and Philology, Academia Sinica, Taipei',
      attest: 'Institute of History and Philology of the Academia Sinica',
    },
    collection: {
      name: 'Bingbian (excavation catalogue)',
      attest: 'Catalogued as Bingbian',
    },
    docType: 'Inscription',
    fn: FUNCTIONS.divination,
    regions: ['East Asia'],
  },
  'd4-analects': {
    collection: {
      name: 'The Chinese Classics (Legge)',
      attest: 'The Chinese Classics',
    },
    docType: 'Sayings or teachings',
    fn: FUNCTIONS.teaching,
    regions: ['East Asia'],
  },
  'd4-pericles': {
    collection: {
      name: 'History of the Peloponnesian War',
      attest: 'History of the Peloponnesian War',
    },
    docType: 'Speech',
    fn: FUNCTIONS.history,
    regions: ['Mediterranean', 'Europe'],
  },
  'd5-ashoka': {
    repository: {
      name: 'In place (rock faces)',
      attest: 'Inscribed on rock faces',
    },
    collection: {
      name: 'The Edicts of King Asoka (Dhammika)',
      attest: 'The Edicts of King Asoka',
    },
    docType: 'Inscription',
    fn: FUNCTIONS.proclamation,
    regions: ['South Asia'],
  },
  'd5-calgacus': {
    collection: { name: 'Agricola (Tacitus)', attest: 'Agricola' },
    docType: 'Speech',
    fn: FUNCTIONS.history,
    regions: ['Europe'],
  },
  'd6-ibn-fadlan': {
    repository: {
      name: 'Shrine library, Mashhad',
      attest: 'shrine library at Mashhad',
    },
    docType: 'Report',
    fn: FUNCTIONS.diplomacy,
    regions: ['Central Asia and the steppe', 'West Asia'],
  },
  'd6-al-bakri': {
    collection: {
      name: 'Corpus of Early Arabic Sources for West African History',
      attest: 'Corpus of Early Arabic Sources for West African History',
    },
    docType: 'Geography or travel',
    fn: FUNCTIONS.geography,
    regions: ['West Africa', 'Europe'],
  },
  'd7-juvayni': {
    docType: 'Chronicle or history',
    fn: FUNCTIONS.history,
    regions: ['Central Asia and the steppe', 'West Asia'],
  },
  'd7-ordinance': {
    collection: {
      name: 'The Statutes of the Realm',
      attest: 'The Statutes of the Realm',
    },
    docType: 'Law or decree',
    fn: FUNCTIONS.law,
    regions: ['Europe'],
  },
  'd8-cortes': {
    collection: {
      name: 'Letters from Mexico (Pagden)',
      attest: 'Letters from Mexico',
    },
    docType: 'Letter',
    fn: FUNCTIONS.reporting,
    regions: ['Mesoamerica', 'Europe'],
  },
  'd8-florentine': {
    repository: {
      name: 'Biblioteca Medicea Laurenziana, Florence',
      attest: 'Biblioteca Medicea Laurenziana',
    },
    collection: { name: 'Florentine Codex', attest: 'Florentine Codex' },
    docType: 'Manuscript',
    fn: FUNCTIONS.ethnography,
    regions: ['Mesoamerica'],
  },
  'd9-afonso': {
    repository: {
      name: 'Portuguese royal archives',
      attest: 'Portuguese royal archives',
    },
    collection: {
      name: 'Monumenta Missionaria Africana',
      attest: 'Monumenta Missionaria Africana',
    },
    docType: 'Letter',
    fn: FUNCTIONS.diplomacy,
    regions: ['Central Africa', 'Atlantic world'],
  },
  'd9-busbecq': {
    collection: {
      name: 'The Life and Letters of Ogier Ghiselin de Busbecq',
      attest: 'The Life and Letters of Ogier Ghiselin de Busbecq',
    },
    docType: 'Letter',
    fn: FUNCTIONS.diplomacy,
    regions: ['West Asia', 'Europe'],
  },
  'd10-rights': {
    collection: {
      name: 'The Constitutions and Other Select Documents Illustrative of the History of France',
      attest: 'The Constitutions and Other Select Documents',
    },
    docType: 'Law or decree',
    fn: FUNCTIONS.law,
    regions: ['Europe'],
  },
  'd10-equiano': {
    docType: 'Autobiography or testimony',
    fn: FUNCTIONS.campaigning,
    regions: ['Europe', 'Atlantic world', 'West Africa'],
  },
  'd11-wannsee': {
    collection: {
      name: 'Captured German Foreign Office files',
      attest: 'captured Foreign Office files',
    },
    docType: 'Minutes or register',
    fn: FUNCTIONS.administration,
    regions: ['Europe'],
  },
  'd11-archive': {
    repository: {
      name: 'Jewish Historical Institute, Warsaw',
      attest: 'Jewish Historical Institute in Warsaw',
    },
    collection: {
      name: 'Oyneg Shabes Archive',
      attest: 'Oyneg Shabes Archive',
    },
    docType: 'Essay or article',
    fn: FUNCTIONS.documentation,
    regions: ['Europe'],
  },
  'd12-fukuyama': {
    collection: {
      name: 'The National Interest (journal)',
      attest: 'The National Interest',
    },
    docType: 'Essay or article',
    fn: FUNCTIONS.commentary,
    regions: ['North America', 'Global'],
  },
  'd12-anthropocene': {
    collection: {
      name: 'Global Change Newsletter',
      attest: 'Global Change Newsletter',
    },
    docType: 'Essay or article',
    fn: FUNCTIONS.scholarship,
    regions: ['Global'],
  },
};

/**
 * Repositories recognised in free provenance text (used for investigation
 * sources, which are written after this file). A repository is assigned only
 * when one of its patterns occurs in the record's own provenance.
 */
export const REPOSITORY_PATTERNS: { name: string; re: RegExp }[] = [
  {
    name: 'Cambridge University Library',
    re: /Cambridge University Library|Taylor-Schechter/i,
  },
  { name: 'Bodleian Library, Oxford', re: /Bodleian/i },
  { name: 'British Library, London', re: /British Library/i },
  { name: 'British Museum, London', re: /British Museum/i },
  { name: 'The National Archives, Kew', re: /National Archives,? (at )?Kew/i },
  {
    name: 'Bibliothèque nationale de France',
    re: /Biblioth[eè]que nationale/i,
  },
  { name: 'John Rylands Library, Manchester', re: /John Rylands/i },
  {
    name: 'Jewish Theological Seminary, New York',
    re: /Jewish Theological Seminary/i,
  },
  { name: 'Louvre, Paris', re: /Louvre/i },
  {
    name: 'Jewish Historical Institute, Warsaw',
    re: /Jewish Historical Institute/i,
  },
  { name: 'Biblioteca Medicea Laurenziana, Florence', re: /Laurenziana/i },
  {
    name: 'Archivo General de Indias, Seville',
    re: /Archivo General de Indias/i,
  },
  { name: 'Library of Congress', re: /Library of Congress/i },
];

/**
 * Creators for evidence cards whose content names one. Each value must occur
 * in the card's own text, origin or caveat, or be the creator of the primary
 * source on the same station (checked in catalogue.test.ts).
 */
export const EVIDENCE_CREATORS: Record<string, string> = {
  'e1-drawing': 'Unknown Homo sapiens',
  'e1-karampuang': 'Unknown painters',
  'e2-pillars': 'Unknown builders',
  'e2-catal-houses': 'Unknown inhabitants',
  'e2-skeletons': 'Cohen & Armelagos (eds.)',
  'e3-laws': 'Scribes of Hammurabi, king of Babylon',
  'e3-merer': 'Merer',
  'e4-zhou-ideal': 'Kongzi',
  'e4-cyrus': 'Cyrus',
  'e5-dio': 'Cassius Dio',
  'e6-house-wisdom': 'Dimitri Gutas',
  'e6-elvin': 'Mark Elvin',
  'e6-epitaphs': 'Tackett',
  'e7-sunjata': 'Mande oral tradition',
  'e7-musa-gold': 'Al-ʿUmarī',
  'e9-middle-passage': 'SlaveVoyages database',
  'e9-other-slavery': 'Andrés Reséndez',
  'e9-nunn': 'Nathan Nunn',
  'e10-calico': 'Parliament',
  'e10-silencing': 'Michel-Rolph Trouillot',
  'e10-allen': 'Robert C. Allen',
  'e10-mokyr': 'Joel Mokyr',
  'e10-sen': 'Amartya Sen',
  'e10-compensation': 'Slave Compensation Commission',
  'e11-dyer': 'Dyer',
  'e12-fukuyama': 'Francis Fukuyama',
  'e12-mabo': 'High Court of Australia',
  'e12-poverty': 'World Bank',
  'e12-anthropocene': 'Crutzen and Stoermer',
  'e12-vote': "Geologists' subcommission and the IUGS",
  'e12-young': 'Alwyn Young',
};
