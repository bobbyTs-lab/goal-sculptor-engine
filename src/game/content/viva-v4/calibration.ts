import type { CalibrationForm } from './types';

/**
 * Stage VIII: uncertainty calibration on a five-rung ladder. Statements are
 * drawn from verified v3 content; `accept` gives the defensible rung(s).
 * One rung away earns half. Accepted rungs are SECURE and never shown.
 */

const v3 = 'v3-content' as const;

export const LADDER: { id: import('./types').Certainty; label: string; what: string }[] = [
  { id: 'established', label: 'Established', what: 'Beyond reasonable doubt on current evidence.' },
  { id: 'strong', label: 'Strongly supported', what: 'Most specialists accept it; some uncertainty remains.' },
  { id: 'plausible', label: 'Plausible', what: 'Some good evidence; a live possibility, not settled.' },
  { id: 'uncertain', label: 'Open', what: 'The evidence is thin, conflicting or fiercely debated.' },
  { id: 'unsupported', label: 'Unsupported', what: 'The evidence is against it, or there is none.' },
];

export const CALIBRATION: CalibrationForm[] = [
  {
    stage: 'calibration',
    id: 'cal-a',
    theme: 'mixed',
    statements: [
      { id: 'a1', text: 'Norse people cut wood at L\'Anse aux Meadows in Newfoundland in 1021 CE.', accept: ['established', 'strong'] },
      { id: 'a2', text: 'The Black Death killed somewhere between about 30 and 60 per cent of Europe\'s people.', accept: ['strong', 'established'] },
      { id: 'a3', text: 'Motecuhzoma took Cortés for the returning god Quetzalcoatl.', accept: ['unsupported'] },
      { id: 'a4', text: 'Disrupted silver imports in the 1630s–40s brought down the Ming.', accept: ['plausible', 'uncertain'] },
      { id: 'a5', text: 'Great Zimbabwe was built by ancestors of Shona-speaking peoples.', accept: ['established'] },
      { id: 'a6', text: 'Forest regrowth after the Great Dying in the Americas helped cool the climate around 1610.', accept: ['plausible', 'uncertain'] },
      { id: 'a7', text: 'The Almoravids conquered Ghana in 1076.', accept: ['uncertain'] },
      { id: 'a8', text: 'The Indus signs encoded language, at least in part.', accept: ['plausible'] },
    ],
    claims: [
      { text: 'L\'Anse aux Meadows wood cut in 1021 (Kuitems et al. 2021); Black Death 30–60 per cent; Quetzalcoatl story appears decades later; silver and the Ming disputed; Great Zimbabwe builders not in doubt; Koch et al. (2019) debated; Conrad and Fisher (1982) on the Almoravid "conquest"; most specialists think the Indus signs encoded language, no accepted decipherment.', status: 'strong', basis: v3, sources: [{ author: 'Alexander Koch, Chris Brierley, Mark Maslin et al.', work: '"Earth system impacts of the European arrival and Great Dying in the Americas after 1492", Quaternary Science Reviews', year: 2019 }, { author: 'Matthew Restall', work: 'Seven Myths of the Spanish Conquest', year: 2003 }] },
    ],
  },
  {
    stage: 'calibration',
    id: 'cal-b',
    theme: 'mixed',
    statements: [
      { id: 'b1', text: 'Fossils from Jebel Irhoud, about 315,000 years old, are the oldest currently assigned to Homo sapiens.', accept: ['established', 'strong'] },
      { id: 'b2', text: 'People first reached Sahul, the Ice Age continent of Australia and New Guinea, about 65,000 years ago.', accept: ['plausible', 'uncertain'] },
      { id: 'b3', text: 'People had reached Sahul by at least 50,000 years ago.', accept: ['strong', 'established'] },
      { id: 'b4', text: 'The Taiping war killed exactly 20 million people.', accept: ['unsupported'] },
      { id: 'b5', text: 'The rising of 1857 in India was a planned national war of independence.', accept: ['unsupported', 'uncertain'] },
      { id: 'b6', text: 'Paper was already in use around Samarkand before the battle of Talas in 751.', accept: ['strong', 'plausible'] },
      { id: 'b7', text: 'Chinese prisoners taken at Talas taught the Arabs to make paper.', accept: ['unsupported'] },
      { id: 'b8', text: 'The Antonine Plague killed a quarter of the Roman empire\'s population.', accept: ['uncertain'] },
    ],
    claims: [
      { text: 'Jebel Irhoud c. 315,000 years; Sahul 65,000 contested, 50,000 widely accepted; Taiping estimates 20–30 million, no census allows precision; few now argue 1857 was a planned national war; Bloom (2001) on paper before Talas; the Talas story a later legend; Antonine Plague estimates from a few per cent to a quarter or more.', status: 'strong', basis: v3, sources: [{ author: 'Jonathan M. Bloom', work: 'Paper Before Print: The History and Impact of Paper in the Islamic World', year: 2001 }, { author: 'Chris Clarkson et al.', work: '"Human occupation of northern Australia by 65,000 years ago", Nature 547', year: 2017 }] },
    ],
  },
  {
    stage: 'calibration',
    id: 'cal-c',
    theme: 'mixed',
    statements: [
      { id: 'c1', text: 'Japan banned Christianity in 1614 and expelled the Portuguese in the 1630s.', accept: ['established'] },
      { id: 'c2', text: 'From the 1630s Japan was a "closed country" with no foreign trade.', accept: ['unsupported'] },
      { id: 'c3', text: 'Smallpox killed the Mexica ruler Cuitlahuac in 1520.', accept: ['established', 'strong'] },
      { id: 'c4', text: 'China\'s famine of 1958–61 killed about 30 million people.', accept: ['plausible'] },
      { id: 'c5', text: 'The Donation of Constantine was forged between about 750 and 850.', accept: ['strong', 'plausible'] },
      { id: 'c6', text: 'Marco Polo never reached China.', accept: ['unsupported', 'uncertain'] },
      { id: 'c7', text: 'Some 10 million people died in the Congo Free State.', accept: ['uncertain', 'plausible'] },
      { id: 'c8', text: 'Ramesses III claimed to have defeated the "Sea Peoples" around 1177 BCE.', accept: ['established', 'strong'] },
    ],
    claims: [
      { text: 'Christianity banned 1614, Portuguese expelled 1630s, "sakoku" coined 1801 and regulated trade continued; Cuitlahuac died of smallpox; famine estimates under 20 to 45+ million, many reconstructions near 30 million; Donation probably c. 750–850; Wood (1995) and Vogel (2013) on Polo; Congo toll disputed, Hochschild at the high end; Ramesses III\'s claim c. 1177 BCE.', status: 'strong', basis: v3, sources: [{ author: 'Basil Ashton, Kenneth Hill, Alan Piazza & Robin Zeitz', work: '"Famine in China, 1958–61", Population and Development Review', year: 1984 }] },
    ],
  },
];
