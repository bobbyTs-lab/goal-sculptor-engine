import type { Period } from './types';
import { bp } from './types';

/**
 * Seventeen snapshots from the first Homo sapiens to today, each belonging
 * to one of the twelve Ages. `year` is the snapshot; `from`–`to` is the
 * window for things that move (routes, migrations, diffusion, voyages).
 */
export const PERIODS: Period[] = [
  {
    id: 'p01', num: 1, age: 1, year: bp(300000), from: bp(330000), to: bp(130000), when: 'c. 300,000 BP',
    label: 'African origins',
    blurb: 'The oldest fossils assigned to Homo sapiens come from across Africa, from Morocco to Ethiopia. Other humans lived in Eurasia. Coastlines are drawn as today: sea level rose and fell many times in this long window.',
    sea: 'modern', ice: 'none', tint: '#c89858',
  },
  {
    id: 'p02', num: 2, age: 1, year: bp(50000), from: bp(80000), to: bp(40000), when: 'c. 50,000 BP',
    label: 'Out of Africa, across the sea',
    blurb: 'A major dispersal out of Africa; open-sea crossings to Sahul; Neanderthals and Denisovans still alive. Lower seas join Australia to New Guinea and widen the Sunda shelf.',
    sea: 'low', ice: 'none', tint: '#b89060',
  },
  {
    id: 'p03', num: 3, age: 1, year: bp(21000), from: bp(26000), to: bp(15000), when: 'c. 21,000 BP',
    label: 'The Last Glacial Maximum',
    blurb: 'Ice sheets cover much of North America and northern Europe; the sea stands some 120 metres lower. Beringia, Doggerland and Sahul are dry land.',
    sea: 'lgm', ice: 'lgm', tint: '#9aaccc',
  },
  {
    id: 'p04', num: 4, age: 2, year: -9000, from: -10500, to: -7500, when: 'c. 9000 BCE',
    label: 'First cultivators',
    blurb: 'Warming after the Younger Dryas. In south-west Asia people cultivate wild cereals and raise monuments; the ice sheets are retreating and a wetter Sahara turns green.',
    sea: 'early-holocene', ice: 'late-glacial', greenSahara: true, tint: '#a8b070',
  },
  {
    id: 'p05', num: 5, age: 2, year: -5000, from: -7000, to: -4000, when: 'c. 5000 BCE',
    label: 'Many roads to farming',
    blurb: 'Farming arises in several centres and spreads, often with migrating people. Herders cross a green Sahara; rice and millet are grown in China; taro in New Guinea.',
    sea: 'modern', ice: 'none', greenSahara: true, tint: '#98a860',
  },
  {
    id: 'p06', num: 6, age: 3, year: -2500, from: -3500, to: -2000, when: 'c. 2500 BCE',
    label: 'Cities on the rivers',
    blurb: 'Cities and early states in Mesopotamia, Egypt and the Indus; monumental centres at Caral on the Peruvian coast. Writing records temple and palace economies.',
    sea: 'modern', ice: 'none', tint: '#d0a860',
  },
  {
    id: 'p07', num: 7, age: 3, year: -1250, from: -1700, to: -1050, when: 'c. 1250 BCE',
    label: 'The Late Bronze Age',
    blurb: 'Kings of Egypt, Hatti, Babylon and Assyria write to one another as "brothers"; the Shang rule from Anyang; Olmec centres rise. Around 1200–1150 BCE much of the eastern Mediterranean system breaks apart.',
    sea: 'modern', ice: 'none', tint: '#c89850',
  },
  {
    id: 'p08', num: 8, age: 4, year: -450, from: -800, to: -200, when: 'c. 450 BCE',
    label: 'The age of teachers',
    blurb: 'The Achaemenid empire spans three continents; Greek cities, the Warring States of China and the kingdoms of the Ganges compete. Coinage spreads. Kush rules at Meroë.',
    sea: 'modern', ice: 'none', tint: '#c8a070',
  },
  {
    id: 'p09', num: 9, age: 5, year: 150, from: -200, to: 400, when: 'c. 150 CE',
    label: 'Classical empires',
    blurb: 'Rome, Parthia, the Kushans and the Han span Eurasia; Aksum controls the Red Sea; Teotihuacan is among the largest cities in the world. Monsoon sailing links Egypt and India.',
    sea: 'modern', ice: 'none', tint: '#d8a868',
  },
  {
    id: 'p10', num: 10, age: 6, year: 800, from: 600, to: 950, when: 'c. 800 CE',
    label: 'Caliphs and the Tang',
    blurb: 'The ʿAbbāsid caliphate rules from Baghdad; Tang China from Chang\'an; the Carolingians in the Latin West. Srivijaya holds the Strait of Melaka; Ghana trades gold across the Sahara.',
    sea: 'modern', ice: 'none', tint: '#c8b080',
  },
  {
    id: 'p11', num: 11, age: 6, year: 1100, from: 950, to: 1200, when: 'c. 1100 CE',
    label: 'Song, Seljuks and Angkor',
    blurb: 'Song China grows rich on commerce; Seljuks and Fāṭimids divide the Islamic heartlands; Angkor, the Cholas and Cahokia flourish; voyagers settle East Polynesia.',
    sea: 'modern', ice: 'none', tint: '#b8a880',
  },
  {
    id: 'p12', num: 12, age: 7, year: 1300, from: 1200, to: 1400, when: 'c. 1300 CE',
    label: 'The Mongol world',
    blurb: 'Four Mongol khanates span Eurasia; Mali controls the gold of the Sahel; Great Zimbabwe trades with the Swahili coast. Then, in the 1340s, plague.',
    sea: 'modern', ice: 'none', tint: '#c09868',
  },
  {
    id: 'p13', num: 13, age: 8, year: 1500, from: 1400, to: 1550, when: 'c. 1500 CE',
    label: 'Empires of sun and stone',
    blurb: 'Tawantinsuyu and the Triple Alliance dominate the Andes and central Mexico; the Ming, Ottomans, Songhay and Vijayanagara are at their height. Ships begin to join the oceans.',
    sea: 'modern', ice: 'none', tint: '#d0a058',
  },
  {
    id: 'p14', num: 14, age: 9, year: 1700, from: 1550, to: 1750, when: 'c. 1700 CE',
    label: 'The great convergence',
    blurb: 'Silver from Potosí and Japan flows to China; millions of Africans are forced across the Atlantic; Qing, Mughals, Ottomans and Safavids rule vast, diverse realms.',
    sea: 'modern', ice: 'none', tint: '#b8a078',
  },
  {
    id: 'p15', num: 15, age: 10, year: 1900, from: 1750, to: 1914, when: 'c. 1900 CE',
    label: 'Revolutions and empires',
    blurb: 'Steam, rail, cable and canal compress the world; European empires rule most of Africa and much of Asia; tens of millions migrate.',
    sea: 'modern', ice: 'none', tint: '#a8a8a0',
  },
  {
    id: 'p16', num: 16, age: 11, year: 1965, from: 1914, to: 1991, when: 'c. 1965 CE',
    label: 'Extremes and decolonisation',
    blurb: 'Two world wars, genocide and a global cold war; most of Asia and Africa wins independence; Partition displaces millions.',
    sea: 'modern', ice: 'none', tint: '#a0a8b8',
  },
  {
    id: 'p17', num: 17, age: 12, year: 2020, from: 1991, to: 2025, when: 'today',
    label: 'The present as history',
    blurb: 'More than half of humanity lives in cities; container ships and undersea cables bind the world; the climate is changing.',
    sea: 'modern', ice: 'none', tint: '#a8b8c0',
  },
];

export function periodById(id: string): Period | undefined {
  return PERIODS.find((p) => p.id === id);
}

/** The first period of an Age. */
export function periodForAge(age: number): Period {
  return PERIODS.find((p) => p.age === age) || PERIODS[0];
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
export const roman = (n: number) => ROMAN[n] || String(n);

/** "2500 BCE", "1100 CE", "21,000 BP" (for years before 10,000 BCE). */
export function fmtYear(y: number): string {
  if (y < -10000) return `${Math.round(1950 - y).toLocaleString('en-GB')} BP`;
  if (y < 0) return `${Math.abs(y)} BCE`;
  return `${y} CE`;
}
