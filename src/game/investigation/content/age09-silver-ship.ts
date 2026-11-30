/**
 * Age IX investigation: "The Silver Ship". Manila and Moon Harbour, a trading
 * season of the 1630s. The galleon, its register, the merchant's reckoning,
 * the customs receipts and every named character are composites and say so.
 * Real documents are paraphrased from Blair and Robertson's translation and
 * other editions, and flagged; scholarship is cited in the claims register.
 */
import type { Investigation } from '../types';

const FG95 = { author: 'Dennis O. Flynn and Arturo Giráldez', work: 'Born with a “Silver Spoon”: The Origin of World Trade in 1571', year: 1995, locator: 'Journal of World History 6.2' };
const FG04 = { author: 'Dennis O. Flynn and Arturo Giráldez', work: 'Path Dependence, Time Lags and the Birth of Globalisation: A Critique of O’Rourke and Williamson', year: 2004, locator: 'European Review of Economic History 8.1, 81–108' };
const OW02 = { author: 'Kevin H. O’Rourke and Jeffrey G. Williamson', work: 'When Did Globalisation Begin?', year: 2002, locator: 'European Review of Economic History 6.1, 23–50' };
const ATWELL = { author: 'William S. Atwell', work: 'International Bullion Flows and the Chinese Economy circa 1530–1650', year: 1982, locator: 'Past and Present 95, 68–90' };
const VG96 = { author: 'Richard von Glahn', work: 'Myth and Reality of China’s Seventeenth-Century Monetary Crisis', year: 1996, locator: 'Journal of Economic History 56.2, 429–454' };
const VG96B = { author: 'Richard von Glahn', work: 'Fountain of Fortune: Money and Monetary Policy in China, 1000–1700', year: 1996 };
const BR = (vol: number) => ({ author: 'Emma Helen Blair and James Alexander Robertson (eds and trans.)', work: 'The Philippine Islands, 1493–1898', year: 1903, locator: `vol. ${vol} (the 55 volumes appeared 1903–1909)` });
const WADE = { author: 'Geoff Wade (trans.)', work: 'Southeast Asia in the Ming Shi-lu: An Open Access Resource', year: 2005, locator: 'Wan-li, year 17, month 4, day 20 (2 June 1589); Shen-zong juan 210.6a' };
const SCHURZ = { author: 'William Lytle Schurz', work: 'The Manila Galleon', year: 1939 };
const SPACIFIC = { author: 'Christina H. Lee and Ricardo Padrón (eds)', work: 'The Spanish Pacific, 1521–1815: A Reader of Primary Sources', year: 2020, locator: 'Royal decree of Philip III regulating trade between the Philippines and New Spain, 1604' };
const TEPASKE = { author: 'John Jay TePaske', work: 'A New World of Gold and Silver', year: 2010 };
const ZHANG = { author: 'Zhang Xie', work: 'Dongxi yang kao (A Study of the Eastern and Western Oceans)', year: 1617 };

const silverShip: Investigation = {
  id: 'silver-ship',
  title: 'The Silver Ship',
  age: 9,
  map: 'age09-silver-ship',
  setting: 'Manila, the Parián and Moon Harbour · a trading season of the 1630s',
  anchors: [
    { id: 'treasury-desk', describe: 'Inside the walled city: the counting room of the royal treasury, a long table under a crucifix, scales, a strongbox with three locks. The contador stands here.' },
    { id: 'strongroom', describe: 'An iron-bound chest in the treasury holding the galleon’s bound register, its pages ruled in columns of pesos.' },
    { id: 'decree-board', describe: 'A board by the treasury door where royal decrees are posted, the paper curling in the damp heat.' },
    { id: 'audiencia-chest', describe: 'A cedar document chest in the corridor of the royal court (Audiencia), stencilled with dates; old petitions inside.' },
    { id: 'riverbank', describe: 'Stone steps down to the Pasig river where flat-bottomed lighters tie up. Magdalena waits here with her boat.' },
    { id: 'lighter-steps', describe: 'A stack of empty silver chests and coils of rope at the foot of the river steps; one chest has no treasury mark.' },
    { id: 'factor-house', describe: 'A two-storey stone house with wooden shutters near the waterfront: the office of a factor for merchants in Mexico City. The factor stands at his door.' },
    { id: 'factor-desk', describe: 'The factor’s writing desk by an upstairs window, a sand-shaker, sealing wax and a half-answered letter.' },
    { id: 'silk-stall', describe: 'In the Parián, outside the walls: a shop open to the street, bolts of silk on shelves, a porcelain jar of tea. Tan Hong keeps it.' },
    { id: 'scale-shop', describe: 'A narrow Parián shop where silver is weighed and tested: a balance, a touchstone, a dish of cut coins.' },
    { id: 'bookseller', describe: 'A bookseller’s table under the arcade of the main square, devotional books beside a thick printed history of the islands.' },
    { id: 'junk-deck', describe: 'Across the stylised sea, the deck of an ocean junk moored at Moon Harbour (Yuegang) in Fujian: battened sails, painted eyes on the bow. Captain Ong stands here.' },
    { id: 'customs-house', describe: 'At Moon Harbour, a customs office with a tiled roof and a measuring rod for ships’ beams. Clerk Zheng sits inside.' },
    { id: 'tax-board', describe: 'A wooden board outside the Moon Harbour customs office on which the Archive has pinned a court record.' },
    { id: 'atlas-table', describe: 'In the Archive annex at the edge of the map: a table bearing Halvorsen’s Atlas, open at a page with two numbers circled in red.' },
    { id: 'lectern', describe: 'An Archive reading lectern beside the Atlas table, with journal offprints stacked under a brass weight.' },
  ],
  sketchRegions: ['caja-real', 'waterfront', 'parian', 'moon-harbour', 'ocean'],
  artDirection:
    'Late afternoon in the wet season, light the colour of brass. Manila is a walled Spanish city of grey stone and red tile, with a cathedral bell-tower and the treasury’s barred windows (region caja-real). Outside the walls the Parián is dense, Chinese-built and busy: lacquered signs, silk awnings, lanterns lit early, porcelain stacked in crates (region parian). The waterfront has the high-sterned galleon at anchor in the bay, lighters on the brown Pasig, nipa-palm huts on the far bank and men and women carrying loads (region waterfront). Across a narrow painted strait at the map’s eastern edge sits a smaller reconstruction of Moon Harbour in Fujian: junks with battened sails, a customs office, mudflats and green hills (region moon-harbour). A corner holds the Archive annex with a great Pacific chart on the floor, silver routes inked from Acapulco to Manila to Fujian (region ocean). People: Spanish officials in black with white collars, friars, Tagalog boatmen and market women, Chinese merchants and porters, Japanese and Mexican sailors. Sketch regions start in sepia line and fill with colour as they resolve.',
  premise: [
    { who: 'minerva', text: 'Brass light, Reader, and the smell of tar. This is Manila in the 1630s, where silver from the Americas meets silk from China.' },
    { who: 'okafor', text: 'Halvorsen left this page with two numbers circled. The galleon’s register: five hundred thousand pesos of silver. A Fujian merchant’s reckoning for the same season: roughly three times as much.' },
    { who: 'okafor', text: 'Same silver, same year, two oceans of difference. Follow the silver. Someone is wrong, or someone is lying, or both numbers are telling the truth about different things.' },
    { who: 'provost', text: 'The Council would like one number for the Canon’s chapter on the first global economy. Just one, Reader. People are tired of historians who cannot agree on anything.' },
    { who: 'minerva', text: 'The ship, its register and the merchant’s reckoning are composites modelled on real records. The laws, the court papers and the scholarship are real. Start at the treasury, where the register is kept.' },
  ],
  goals: [
    { text: 'Read the galleon’s silver register in the royal treasury', done: 's-silver-register' },
    { text: 'Find out what the register was allowed to say', done: 'b-silver-cap' },
    { text: 'Learn how silver left the ship before it was counted', done: 'b-silver-night' },
    { text: 'Weigh the Fujian reckoning against Ming records', done: 'b-silver-ledgers' },
    { text: 'Explain why silver flowed to China at all', done: 'b-silver-pull' },
    { text: 'State what the records can and cannot settle', done: 'b-silver-limits' },
    { text: 'Defend your account at the seminar', done: 'seminar' },
    { text: 'Try your method on a document you have not seen', done: 'transfer' },
  ],
  skills: ['comparison', 'sourcing', 'corroboration', 'causation', 'historiography'],

  /* ------------------------------------------------------------ claims */
  claims: [
    { id: 'c-silver-manila', text: 'Spanish Manila was founded in 1571, and galleons linked Manila and Acapulco until 1815.', status: 'consensus', sources: [FG95, SCHURZ] },
    { id: 'c-silver-yuegang', text: 'Haicheng county, which held the Fujian port of Yuegang (Moon Harbour), was created in 1567, when the Ming court allowed Chinese merchants to sail abroad from there; its trade with Manila grew after the Spanish settled in the Philippines.', status: 'consensus', sources: [VG96B] },
    { id: 'c-silver-caps', text: 'A royal decree of 1593 limited the Manila trade to two ships a year, with cargoes from Manila capped at 250,000 pesos and silver returns at 500,000 pesos; a decree of Philip III in 1604 restated these limits.', status: 'strong', sources: [SCHURZ, SPACIFIC], note: 'The value caps are well attested. Some modern accounts add a limit of 300 tons per ship; the tonnage detail is less securely sourced.' },
    { id: 'c-silver-1589', text: 'In 1589 the Fujian Grand Coordinator Zhou Cai proposed capping the number of ships licensed to trade overseas, and the Ministry of War proposed a limit of 44 ships for each of the Eastern and Western Oceans; ships for the Eastern Ocean paid 4 liang 2 qian of silver for each chi of beam and those for the Western Ocean 6 liang.', status: 'consensus', sources: [WADE], note: 'Zhou Cai took Luzon, close by sea, as his example for a quota. Search summaries of this translation give sixteen ships for Luzon, and a Ming record of Wan-li 45 (1617) gives sixteen licensed Luzon ships a year, but the 1589 entry could not be read directly in this build, so no 1589 figure for Luzon is given here.' },
    { id: 'c-silver-mandarins', text: 'In May 1603 three Ming officials came to Manila to investigate a report, made to the Wanli court by a Chinese informant, of a hill of gold at Cavite; the Spanish suspected them of spying.', status: 'consensus', sources: [BR(12)] },
    { id: 'c-silver-1603', text: 'In October 1603 the Chinese of Manila rose in fear of a massacre and were massacred by Spanish forces and their Japanese and Filipino allies. Estimates of the dead vary, many above 20,000.', status: 'strong', sources: [BR(12)], note: 'Death tolls come from Spanish and Chinese reports with their own purposes; the scale is not in doubt, the exact figure is.' },
    { id: 'c-silver-1639', text: 'In 1639 a rising of Chinese labourers forced into rice cultivation at Calamba was crushed, and estimates of the Chinese killed run from about 17,000 to over 20,000.', status: 'strong', sources: [BR(29)], note: 'Contemporary figures vary and some are probably exaggerated.' },
    { id: 'c-silver-annual', text: 'Chinese merchant ships usually reached Manila in February or March each year, in a normal year some thirty of them.', status: 'strong', sources: [BR(12)], note: 'From the fiscal’s report of 27 May 1603, which notes that in that year the ships were delayed until mid-May and only fourteen came. The usual number, thirty, was not re-checked against the volume in this build.' },
    { id: 'c-silver-whip', text: 'From the sixteenth century the Ming state increasingly commuted taxes and labour services into payments in silver (the “Single Whip” reforms), raising demand for silver.', status: 'consensus', sources: [VG96B, FG95] },
    { id: 'c-silver-ratio', text: 'Around 1600 silver was worth roughly twice as much, measured against gold, in China as in Spain, where gold exchanged for 12.5 to 14 times its weight in silver.', status: 'strong', sources: [FG95], note: 'Ratios varied by place and year; the gap, not a single figure, is what the evidence secures.' },
    { id: 'c-silver-1571', text: 'Flynn and Giráldez argued that world trade was born in 1571, when Manila linked the Americas to Asia, with Chinese demand for silver as the motor.', status: 'disputed', sources: [FG95] },
    { id: 'c-silver-ow', text: 'O’Rourke and Williamson argued that globalisation, defined as the integration of markets shown by converging prices, began with a “big bang” in the 1820s.', status: 'disputed', sources: [OW02] },
    { id: 'c-silver-definitions', text: 'Flynn and Giráldez replied that globalisation began in the sixteenth century if it is defined as sustained interaction among all the populous continents; nineteenth-century price convergence was a later phase.', status: 'disputed', sources: [FG04] },
    { id: 'c-silver-atwell', text: 'Atwell argued that interruptions in silver imports in the mid-seventeenth century disrupted the Chinese economy and weakened the Ming against rebellion and invasion.', status: 'disputed', sources: [ATWELL] },
    { id: 'c-silver-vonglahn', text: 'Von Glahn argued that China’s demand for silver varied with its own economy, rejected the assumption of constant demand, and denied a significant fall in silver imports around 1640.', status: 'disputed', sources: [VG96, VG96B] },
    { id: 'c-silver-contraband', text: 'Smuggling and under-registration were widespread in the galleon trade, so official registers understate the silver actually carried.', status: 'consensus', sources: [SCHURZ, BR(27), TEPASKE] },
    { id: 'c-silver-quiroga', text: 'In the mid-1630s the visitador Pedro de Quiroga y Moya inspected the galleon trade at Acapulco and in 1636 introduced measures against contraband; documents of 1636–37 printed by Blair and Robertson (vol. 27) debate the restrictions on the trade.', status: 'strong', sources: [BR(27), SCHURZ], note: 'The complaint paraphrased in this investigation, that silver travelled on behalf of powerful people who did not live in Manila, was not checked against the volume in this build, and its author is not confirmed; the volume’s main commercial document is the informatory memorial of Juan Grau y Monfalcón, procurator of the Philippines at court (Madrid, 1637).' },
    { id: 'c-silver-morga', text: 'Antonio de Morga’s Sucesos de las Islas Filipinas (1609) lists the Chinese goods sold at Manila, with silk of all kinds at their head.', status: 'consensus', sources: [BR(15), BR(16)], note: 'Morga’s text is in Blair and Robertson vols 15–16; the paraphrase of his list was not re-checked line by line against the volume in this build.' },
    { id: 'c-silver-peso', text: 'The piece of eight was a silver coin worth eight reals; Ming officials and merchants reckoned silver by weight in liang (taels).', status: 'consensus', sources: [BR(12), WADE] },
    { id: 'c-silver-zhangxie', text: 'Zhang Xie (1574–1640) described the countries and ports of the Ming maritime trade, Luzon among them, in his Dongxi yang kao of 1617–18.', status: 'consensus', sources: [ZHANG], note: 'Usually dated 1617 or 1618.' },
    { id: 'c-silver-fiction', text: 'The galleon, its register, the Fujian merchant’s reckoning, the Moon Harbour customs receipts, the factor’s letter, the boatwoman’s statement and all named characters are composites.', status: 'fiction', sources: [], note: 'Each is modelled on kinds of record and people attested in the sources above; none is a real document or person.' },
  ],

  /* ----------------------------------------------------------- sources */
  sources: [
    {
      id: 's-silver-register',
      title: 'The galleon’s register of silver',
      kind: 'record',
      authenticity: 'composite',
      creator: 'The royal officials of the treasury at Acapulco, copied at Manila',
      date: 'A trading season of the 1630s',
      place: 'Acapulco and Manila',
      audience: 'The crown’s treasury officials and the Council of the Indies',
      purpose: 'To record the silver lawfully laden, so that duties could be charged and the legal limit enforced',
      provenance: 'A bound copy kept in the Manila treasury strongbox. Registers like it were sent to Spain and many survive in the Archivo General de Indias, Seville.',
      translation: 'Composite teaching document modelled on the galleon registers and treasury accounts discussed by Schurz (1939) and in the documents printed by Blair and Robertson.',
      text: 'Register of the silver laden at the port of Acapulco on the galleon, on account of the citizens of Manila, within the permission granted by His Majesty: chest by chest, the owner’s name and the sum. Total: 500,000 pesos. Signed by the officials, the master and the notary.',
      probes: [
        { id: 'total', question: 'Is anything odd about the total?', answer: 'It is exactly the legal ceiling for silver returning to Manila. Real cargoes rarely land on a round number. A register that matches a limit to the last peso suggests declarations were fitted to the limit.', gives: ['k-silver-500k'] },
        { id: 'names', question: 'Whose names are in the columns?', answer: 'Only citizens of Manila, as the law required. That tells you whose names were used, not whose money it was.' },
      ],
      gives: ['k-silver-500k'],
      claims: ['c-silver-caps', 'c-silver-fiction'],
    },
    {
      id: 's-silver-decree',
      title: 'Royal decrees limiting the Manila trade (1593, restated 1604)',
      kind: 'legal',
      authenticity: 'authentic-paraphrase',
      creator: 'The Spanish crown (Philip II; restated under Philip III)',
      date: '1593; 1604',
      place: 'Madrid',
      audience: 'The viceroy of New Spain, the governor of the Philippines and the royal officials',
      purpose: 'To stop American silver draining to China and to protect the Seville trade and its merchants',
      provenance: 'Royal decrees issued in Spain and copied into colonial registers; the 1604 decree is translated in Lee and Padrón’s reader (2020).',
      translation: 'Paraphrase of the decrees as summarised by Schurz (1939) and translated in Lee and Padrón (eds), The Spanish Pacific, 1521–1815 (2020). Not a verbatim translation.',
      text: 'Paraphrase. Trade between the Philippines and New Spain shall be carried in two ships a year. The merchandise sent from Manila shall not exceed 250,000 pesos in value, and the return in silver shall not exceed 500,000 pesos. Only the citizens of the islands may lade goods.',
      probes: [
        { id: 'why', question: 'Why would a crown cap its own silver?', answer: 'Officials feared that silver leaving for China was silver lost to Seville and to the crown. A cap on legal returns does not cap demand; it moves the excess off the books.', gives: ['k-silver-permiso'] },
        { id: 'restate', question: 'What does it mean that the limits were restated in 1604?', answer: 'Laws are restated when they are not obeyed. The repetition is itself evidence that the caps were being exceeded.' },
      ],
      gives: ['k-silver-permiso'],
      claims: ['c-silver-caps'],
    },
    {
      id: 's-silver-fiscal',
      title: 'The fiscal’s report on three Chinese mandarins at Manila (May 1603)',
      kind: 'legal',
      authenticity: 'authentic-paraphrase',
      creator: 'Gerónimo de Salazar y Salcedo, fiscal (crown attorney) of the Audiencia of Manila',
      date: '27 May 1603',
      place: 'Manila',
      audience: 'The king and the Audiencia',
      purpose: 'To warn the crown that the visitors might be spies, and to have their conduct investigated',
      provenance: 'Spanish original in the Archivo General de Indias, Seville; English translation printed by Blair and Robertson.',
      translation: 'Paraphrase of “Three Chinese Mandarins at Manila”, in Blair and Robertson (eds and trans.), The Philippine Islands, 1493–1898, vol. 12. Not verbatim: the translation’s wording could not be re-checked in this build.',
      text: 'Paraphrase. Chinese merchant ships usually reach Manila in February or March, some thirty a year; this year they were held back until the middle of May, and only fourteen came. Three mandarins have now arrived, with their insignia of office and an escort. They say their king sent them to see whether there is a hill of gold at Cavite, as a Chinese informant had told him. The fiscal objects to their state and suspects them of spying.',
      probes: [
        { id: 'fear', question: 'What is the fiscal afraid of?', answer: 'Spies. He describes the visitors’ guards and ceremony in suspicious detail. Months later the Chinese of Manila rose in fear of a massacre and were massacred. Read his report knowing what came next.', gives: ['k-silver-fear', 'k-silver-1603'] },
        { id: 'duty', question: 'What does the mandarins’ errand tell you?', answer: 'That a story of a hill of gold at Cavite reached the Wanli court, and the court thought it worth sending officials to check. Beijing was curious about the wealth of Luzon; the Spanish read that curiosity as a threat.' },
      ],
      gives: ['k-silver-1603'],
      claims: ['c-silver-mandarins', 'c-silver-annual', 'c-silver-1603'],
    },
    {
      id: 's-silver-shilu',
      title: 'Veritable Records of the Ming: a Fujian proposal to cap the trading ships (1589)',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Ming court historians, summarising a memorial of Zhou Cai, Grand Coordinator of Fujian',
      date: '2 June 1589',
      place: 'Beijing, on business from Fujian',
      audience: 'The Wanli emperor and his ministries',
      purpose: 'To regulate and tax the licensed overseas trade from Fujian',
      provenance: 'Compiled into the Veritable Records (Shilu) after the reign; translated in Geoff Wade’s open-access Southeast Asia in the Ming Shi-lu.',
      translation: 'Paraphrase of Geoff Wade (trans.), Southeast Asia in the Ming Shi-lu (2005), Wan-li year 17, month 4, day 20. Not verbatim.',
      text: 'Paraphrase. Zhou Cai proposes limiting the number of trading ships: the old plan of fifty warrants, with two or three ships for each country, can no longer be kept. He takes Luzon, close by sea in the Eastern Ocean, as his example. Ships bound for the Western Ocean pay 6 liang of silver for each chi of their beam, those for the Eastern Ocean 4 liang 2 qian. He notes that both goods and ships are taxed, and proposes keeping the ship tax but adjusting cargo taxes to current prices. The Ministry of War proposes a limit of 44 ships for each of the Eastern and Western Oceans.',
      probes: [
        { id: 'counts', question: 'What does the Ming state count?', answer: 'Ships, their beams and the value of goods: what it taxed. It does not count the silver a ship brings home. A customs record built on these categories measures duties paid, not silver landed.', gives: ['k-silver-beam'] },
        { id: 'licences', question: 'What does a cap on licensed ships do?', answer: 'Like the Spanish cap, it rations a trade that both states wanted to tax and control. Licensed ships are not the same as all ships.' },
      ],
      gives: ['k-silver-beam'],
      claims: ['c-silver-1589', 'c-silver-yuegang', 'c-silver-peso'],
    },
    {
      id: 's-silver-quiroga',
      title: 'A complaint about unregistered cargo, after the visitador Quiroga (1630s)',
      kind: 'letter',
      authenticity: 'authentic-paraphrase',
      creator: 'A writer on Philippine affairs, in a document of 1636–37 printed by Blair and Robertson (author not confirmed in this build)',
      date: '1636–37',
      place: 'Acapulco, Mexico City and Madrid',
      audience: 'The king and the Council of the Indies',
      purpose: 'To argue over the trade’s regulation after the visitador’s inquiry',
      provenance: 'Printed in translation in Blair and Robertson’s collection, vol. 27, which covers 1636–37.',
      translation: 'Paraphrase of complaints in documents printed in Blair and Robertson (eds and trans.), The Philippine Islands, 1493–1898, vol. 27 (1636–37), whose main commercial document is Juan Grau y Monfalcón’s informatory memorial to the king (Madrid, 1637). This summary was not checked against the volume in this build, and its author is not confirmed: treat it as a summary, not a quotation.',
      text: 'Paraphrase. Ships have left with goods that were never registered and on which the king was paid no duties, as the visitador Pedro de Quiroga y Moya’s inquiry at Acapulco has shown. Much of the silver, it is said, was sent on behalf of powerful persons who do not live in Manila.',
      probes: [
        { id: 'interest', question: 'Who benefits from this account?', answer: 'An inquiry wants to find fraud, and the writers who cite it are arguing a case. But both sides of this quarrel accepted that unregistered cargo existed; they disagreed about what to do. And this is a summary whose author is not yet confirmed: check it against the volume before relying on its details.', gives: ['k-silver-king-duty'] },
        { id: 'who', question: 'Who were the “powerful persons” not living in Manila?', answer: 'Above all merchants in Mexico, who were not allowed to lade on the galleon in their own names. Their silver travelled under Manila names.' },
      ],
      gives: ['k-silver-king-duty'],
      claims: ['c-silver-quiroga', 'c-silver-contraband'],
    },
    {
      id: 's-silver-morga',
      title: 'Morga, Sucesos de las Islas Filipinas (1609), on the China trade',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Antonio de Morga, a royal official who had served in Manila',
      date: '1609',
      place: 'Printed in Mexico',
      audience: 'Spanish readers and officials',
      purpose: 'A history and description of the islands, written partly to defend its author’s record',
      provenance: 'Printed in 1609; translated in Blair and Robertson, vols 15–16.',
      translation: 'Paraphrase of Morga as translated in Blair and Robertson (eds and trans.), The Philippine Islands, 1493–1898, vols 15–16. Not verbatim.',
      text: 'Paraphrase. Each year ships come from China laden with goods to sell at Manila. Morga lists them at length: silk of all kinds first, raw and woven, then cloths, porcelain, metals, foodstuffs and curiosities. They are bought with silver, and much of it is reladen for New Spain.',
      probes: [
        { id: 'one-way', question: 'What does the list leave out?', answer: 'What the Chinese took home. The list is long because Manila had little else they wanted. Silver paid for nearly everything.' },
        { id: 'author', question: 'Why trust Morga on trade?', answer: 'He saw the trade as an official, and his list is the kind of thing an official knew well. On his own conduct he is less disinterested.' },
      ],
      claims: ['c-silver-morga'],
    },
    {
      id: 's-silver-lighter',
      title: 'What the boatwoman saw',
      kind: 'testimony',
      authenticity: 'composite',
      creator: 'Magdalena Dalisay, a Tagalog lighter-woman (composite)',
      date: 'The same season',
      place: 'The Pasig river, Manila',
      audience: 'The Reader, unofficially',
      purpose: 'Spoken to explain her night work, on condition her name is not given to the treasury',
      provenance: 'An imagined statement. People like her rarely appear in the records except as wages paid, or not paid.',
      translation: 'Composite teaching document modelled on the testimony of witnesses in Spanish colonial inquiries and on accounts of lightering in Manila bay.',
      text: '“Two nights before the officials came aboard to count, a boat from the Parián tied up on the seaward side. We were paid to row chests from the galleon to it. Heavy, iron-strapped, no treasury mark. Twelve chests on my boat alone. Then by day we carried the marked chests to the treasury steps, and the clerks counted those.”',
      probes: [
        { id: 'knows', question: 'What can she know, and what can she not?', answer: 'She knows how many chests she rowed, that they were heavy and unmarked, and when. She cannot know what was in them or whose they were.' },
        { id: 'motive', question: 'Why would she tell the truth, or not?', answer: 'She has nothing to gain and something to fear: the treasury could fine her and the Parián could stop hiring her. Testimony against one’s own interest deserves weight.' },
      ],
      gives: ['k-silver-lighters'],
      claims: ['c-silver-fiction'],
    },
    {
      id: 's-silver-factor',
      title: 'A letter from Mexico City to a Manila factor',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'A merchant of Mexico City, to his factor in Manila (composite)',
      date: 'The same season',
      place: 'Mexico City',
      audience: 'The factor alone',
      purpose: 'Private business instructions',
      provenance: 'Found on the factor’s desk. Merchants’ correspondence of this kind survives in notarial and court records when a dispute brought it to light.',
      translation: 'Composite teaching document modelled on merchant correspondence and on complaints about silver sent on behalf of people not living in Manila, such as those discussed by Schurz (1939).',
      text: '“Herewith the silver for the silks, in the names of the three citizens you know, so that it may go within the permission. What the permission will not hold goes as before, with the friends of the Parián, before the officials board. Register nothing more than the register will bear.”',
      probes: [
        { id: 'names', question: 'Why “in the names of three citizens”?', answer: 'Only Manila citizens could lade silver on the galleon. Mexican money borrowed their names, so the register records the names, not the owners.', gives: ['k-silver-mexico'] },
        { id: 'private', question: 'Why does a private letter carry weight here?', answer: 'It was never meant to be seen by officials. People are franker to their partners than to the king.' },
      ],
      claims: ['c-silver-quiroga', 'c-silver-fiction'],
    },
    {
      id: 's-silver-tally',
      title: 'Captain Ong’s reckoning for his partners',
      kind: 'record',
      authenticity: 'composite',
      creator: 'Ong Liang, junk captain of Moon Harbour (composite)',
      date: 'The same season',
      place: 'Moon Harbour (Yuegang), Fujian',
      audience: 'His partners in the voyage',
      purpose: 'To divide the profit of the season’s voyages to Luzon among the partners',
      provenance: 'An imagined private account book. Few Fujianese merchants’ books of this period survive.',
      translation: 'Composite teaching document modelled on the partnership accounts of Chinese maritime merchants and the Ming tax categories in the 1589 memorial.',
      text: 'Silver brought back from Luzon by the junks of our association this season, weighed on landing: about 1,050,000 liang (taels). Silks and porcelain sent, at cost. Gifts at the customs house. Shares due to each partner.',
      probes: [
        { id: 'units', question: 'Is “1,050,000 taels” the same kind of number as “500,000 pesos”?', answer: 'No. Pesos are coins counted; taels are weights of silver. Converting one into the other needs the coins’ weight and fineness, and coins were clipped, worn and tested. The comparison is already an estimate.', gives: ['k-silver-weight'] },
        { id: 'whole', question: 'Is this one galleon’s silver?', answer: 'It is the association’s silver from Luzon for the season. It may include silver from other ships, earlier years, or other routes. The Atlas set it against one register; that was Halvorsen’s question, not the captain’s.' },
        { id: 'partners', question: 'Why might he misstate it?', answer: 'An agent reporting to partners might shade a figure either way: down to keep a share, up to win investment. He did not write it for the state, which makes it franker about duties, not necessarily exact.' },
      ],
      claims: ['c-silver-fiction', 'c-silver-peso'],
    },
    {
      id: 's-silver-customs',
      title: 'Moon Harbour customs receipts for the Luzon junks',
      kind: 'record',
      authenticity: 'composite',
      creator: 'The maritime customs office of Haicheng county (composite)',
      date: 'The same season',
      place: 'Moon Harbour (Yuegang), Fujian',
      audience: 'The prefecture and the provincial treasury',
      purpose: 'To account for duties collected on licensed ships',
      provenance: 'An imagined register. Its categories follow the Ming taxes on ships’ beams and on cargo described in the 1589 memorial.',
      translation: 'Composite teaching document modelled on the Ming duties described in the Veritable Records (Wade trans.) and on Zhang Xie’s account of the Fujian maritime trade.',
      text: 'Ships returned from Luzon this season: eleven. Beam tax collected by the chi. Goods tax on declared cargo. Silver declared as cargo: a small sum. Total duties received, in liang.',
      probes: [
        { id: 'silver', question: 'How much silver does this record show arriving?', answer: 'Very little: only what was declared as cargo. The office taxed beams and goods; silver brought home as the proceeds of a sale was hardly its business, and captains had reasons to declare little.', gives: ['k-silver-ming-duty'] },
        { id: 'ships', question: 'Do eleven licensed ships mean eleven ships?', answer: 'Licensed and actual are not the same. Unlicensed voyages left no receipts here at all.' },
      ],
      claims: ['c-silver-1589', 'c-silver-fiction'],
    },
    {
      id: 's-silver-coin',
      title: 'A piece of eight from the scale shop',
      kind: 'object',
      authenticity: 'object',
      creator: 'Struck at a mint in the Spanish Americas',
      date: 'Early seventeenth century',
      place: 'Spanish America; found in the Parián',
      purpose: 'Money: a standard of weight and fineness under the king’s stamp',
      provenance: 'An object of the kind that crossed the Pacific in millions. Blair and Robertson’s notes explain that the piece of eight had the weight and value of eight silver reals, and the piece of four half that.',
      text: 'A thick, irregular silver coin, hand-struck, its stamp off-centre and partly worn. A small cut has been made in the edge, as if someone tested the metal beneath the surface.',
      probes: [
        { id: 'stamp', question: 'What does the stamp guarantee in Fujian?', answer: 'Nothing a Fujian merchant had to accept. There, silver was weighed and tested as metal. A peso was a lump of silver of roughly known weight, valued by the balance and the touchstone, not by the king’s face.', gives: ['k-silver-coin'] },
        { id: 'cut', question: 'Why cut a coin?', answer: 'To see whether it was silver through, or plated. Testing shows distrust, and it shows that the metal, not the stamp, was what moved.' },
      ],
      gives: ['k-silver-weight', 'k-silver-coin'],
      claims: ['c-silver-peso'],
    },
    {
      id: 's-silver-arbitrage',
      title: 'The arithmetic of silver: what the numbers say',
      kind: 'data',
      authenticity: 'scholarship',
      creator: 'Compiled by Dr Amara Okafor from Flynn and Giráldez (1995), the decrees of 1593 and 1604, and the Ming record of 1589',
      date: 'Figures for c. 1589–1604',
      place: 'Spain, Manila and Fujian',
      purpose: 'To put the incentives side by side',
      provenance: 'Okafor’s working table. Each figure carries its citation.',
      text: 'In Spain gold exchanged for 12.5 to 14 times its weight in silver; in China silver was worth about twice as much against gold (Flynn and Giráldez 1995). Legal silver returns to Manila: at most 500,000 pesos a year (decrees of 1593 and 1604). Ming duty on an Eastern Ocean ship: 4 liang 2 qian of silver per chi of beam (Wade, Ming Shi-lu, 1589).',
      probes: [
        { id: 'incentive', question: 'What do these figures predict?', answer: 'Silver bought far more in China than in Spain, so it would flow there, and a fixed legal cap would be overwhelmed. Arbitrage predicts smuggling.', gives: ['k-silver-twice'] },
        { id: 'limits', question: 'What can a ratio not tell you?', answer: 'How much silver actually moved, or whose it was. A price gap explains the direction of flow; it does not measure the flow.' },
      ],
      gives: ['k-silver-twice'],
      claims: ['c-silver-ratio', 'c-silver-caps', 'c-silver-1589'],
    },
    {
      id: 's-silver-fg',
      title: 'Flynn and Giráldez, “Born with a ‘Silver Spoon’” (1995)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Dennis O. Flynn and Arturo Giráldez',
      date: '1995',
      place: 'Journal of World History',
      purpose: 'To date the birth of world trade and to name its motor',
      provenance: 'A peer-reviewed article, widely debated.',
      text: 'World trade began in 1571, when the founding of Spanish Manila linked American silver to Asian markets and so connected all the populated continents. China’s demand for silver, which was worth far more there than in Europe, was the motor; Europeans acted as intermediaries in an Asian-centred trade.',
      probes: [
        { id: 'define', question: 'What do they mean by “world trade”?', answer: 'Sustained, direct exchange linking every populous continent. Define the term differently, as integrated markets with converging prices, and the date moves.', gives: ['k-silver-1571'] },
        { id: 'records', question: 'How do they handle smuggling?', answer: 'They treat official figures as minima. The argument rests on the direction and persistence of the flow, not on exact totals.' },
      ],
      gives: ['k-silver-demand', 'k-silver-1571'],
      claims: ['c-silver-1571', 'c-silver-whip'],
    },
    {
      id: 's-silver-ow',
      title: 'O’Rourke and Williamson, “When Did Globalisation Begin?” (2002)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Kevin H. O’Rourke and Jeffrey G. Williamson',
      date: '2002',
      place: 'European Review of Economic History',
      purpose: 'To test claims about early globalisation against price evidence',
      provenance: 'A peer-reviewed article; Flynn and Giráldez replied in the same journal in 2004.',
      text: 'If globalisation means the integration of markets, its test is converging prices for the same goods in different places. On that test there was no early-modern big bang; a very big one came in the 1820s.',
      probes: [
        { id: 'test', question: 'Is this a disagreement about facts or about words?', answer: 'Mostly about definitions and tests. Both sides accept that silver crossed the Pacific in quantity after 1571. They disagree on whether connection without price convergence counts as globalisation.', gives: ['k-silver-1820s'] },
      ],
      gives: ['k-silver-1820s'],
      claims: ['c-silver-ow', 'c-silver-definitions'],
    },
    {
      id: 's-silver-atwell',
      title: 'Atwell, “International Bullion Flows and the Chinese Economy” (1982)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'William S. Atwell',
      date: '1982',
      place: 'Past and Present',
      purpose: 'To connect the silver trade to the fall of the Ming',
      provenance: 'A peer-reviewed article, the basis of the “silver crisis” thesis.',
      text: 'China came to depend on imported silver. When imports were interrupted in the mid-seventeenth century, the disruption to the economy helped leave the Ming unable to resist rebellion and invasion; the dynasty fell in 1644.',
      probes: [
        { id: 'evidence', question: 'What would this thesis need to be true?', answer: 'Reliable series of silver imports showing a sharp fall around 1640, and evidence that the fall, not other causes, drove the crisis. Remember what you have learned about registers.', gives: ['k-silver-1640s'] },
      ],
      gives: ['k-silver-1640s'],
      claims: ['c-silver-atwell'],
    },
    {
      id: 's-silver-vonglahn',
      title: 'Von Glahn, “Myth and Reality of China’s Seventeenth-Century Monetary Crisis” (1996)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Richard von Glahn',
      date: '1996',
      place: 'Journal of Economic History',
      purpose: 'To test the silver-crisis thesis',
      provenance: 'A peer-reviewed article, published the same year as his book Fountain of Fortune.',
      text: 'The crisis theories assume that China’s demand for silver stayed constant for three centuries. It did not: demand rose and fell with China’s own economy. The evidence does not show a significant fall in silver imports around 1640.',
      probes: [
        { id: 'data', question: 'Why can two scholars read the silver data so differently?', answer: 'Because the series are reconstructed from registers, estimates and smuggling guesses, as you have seen. Different assumptions about the gaps give different curves.' },
      ],
      claims: ['c-silver-vonglahn'],
    },
  ],

  /* ------------------------------------------------------------- clues */
  clues: [
    { id: 'k-silver-500k', label: '500,000 pesos', category: 'quantity' },
    { id: 'k-silver-twice', label: 'about twice the value', category: 'quantity' },
    { id: 'k-silver-weight', label: 'silver by weight, in taels', category: 'quantity' },
    { id: 'k-silver-coin', label: 'silver by coin, in pesos', category: 'quantity' },
    { id: 'k-silver-permiso', label: 'the permiso (legal cap)', category: 'institution' },
    { id: 'k-silver-taxes', label: 'taxes paid in silver', category: 'institution' },
    { id: 'k-silver-audiencia', label: 'the royal court (Audiencia)', category: 'institution' },
    { id: 'k-silver-mexico', label: 'merchants of Mexico City', category: 'person' },
    { id: 'k-silver-sangleys', label: 'the Sangley shopkeepers', category: 'person' },
    { id: 'k-silver-lighters', label: 'lighters at night', category: 'thing' },
    { id: 'k-silver-beam', label: 'the width of a ship\'s beam', category: 'thing' },
    { id: 'k-silver-silk', label: 'bolts of silk', category: 'thing' },
    { id: 'k-silver-ming-duty', label: 'avoiding Ming duties', category: 'cause' },
    { id: 'k-silver-king-duty', label: 'avoiding the king\'s duties', category: 'cause' },
    { id: 'k-silver-demand', label: 'Chinese demand for silver', category: 'cause' },
    { id: 'k-silver-fear', label: 'fear of a rising', category: 'cause' },
    { id: 'k-silver-1603', label: '1603', category: 'time' },
    { id: 'k-silver-1571', label: '1571', category: 'time' },
    { id: 'k-silver-1640s', label: 'the 1640s', category: 'time' },
    { id: 'k-silver-1820s', label: 'the 1820s', category: 'time' },
  ],

  /* -------------------------------------------------------- characters */
  characters: [
    {
      id: 'p-silver-contador',
      name: 'Don Esteban de Larrea',
      role: 'Contador (accountant) of the royal treasury, Manila',
      composite: true,
      look: { skin: '#e8c4a0', robe: '#1a1a24', trim: '#e8e0d0', hair: '#3a2a1a', hat: 'brimmed', prop: 'book' },
      anchor: 'treasury-desk',
      brief: 'A careful, proud royal official in his fifties. He believes the register is the king’s truth and that his signature makes it so. He knows perfectly well that the permiso is exceeded every year; he has a modest venture of his own shipped under a cousin’s name. He fears the visitador’s inquiry in Acapulco and will not volunteer anything that suggests fraud on his watch. Shown evidence that he cannot deny, he retreats into legal precision: what the register says is lawful, what it does not say is not his office.',
      greeting: [
        { who: 'p-silver-contador', text: 'You are from the Archive? Then you will want the register. Every chest, every peso, counted before witnesses and signed. The king’s truth, señor or señora, is a matter of signatures.' },
      ],
      topics: [
        { id: 'register', label: 'The galleon\'s register', lines: [
          { who: 'p-silver-contador', text: 'Five hundred thousand pesos. You may count the entries yourself; they are in the strongroom. I signed them, the master signed them, the notary signed them.' },
          { who: 'player', text: 'Exactly five hundred thousand?' },
          { who: 'p-silver-contador', text: 'Exactly. We are very exact here.' },
        ], gives: ['s-silver-register'] },
        { id: 'permiso', label: 'The permiso', requires: ['s-silver-decree'], lines: [
          { who: 'p-silver-contador', text: 'His Majesty permits five hundred thousand pesos of silver to return to these islands each year. Not one real more. That is the permiso.' },
          { who: 'player', text: 'So the register could never show more than that.' },
          { who: 'p-silver-contador', text: 'A lawful register shows what is lawful. I am a contador, not a confessor.' },
        ], gives: ['k-silver-permiso'] },
        { id: 'visitador', label: 'The visitador at Acapulco', requires: ['b-silver-cap'], lines: [
          { who: 'p-silver-contador', text: 'Quiroga. Yes. He turns out every chest at Acapulco and writes to Madrid about ships leaving with goods never registered. He is making enemies in Mexico faster than the plague.' },
          { who: 'p-silver-contador', text: 'If you wish to read what is said of him, the memorial is in my copybook. Take it. I have nothing to fear from paper.' },
        ], gives: ['s-silver-quiroga'] },
        { id: 'names', label: 'Whose silver it is', requires: ['b-silver-night'], lines: [
          { who: 'p-silver-contador', text: 'The register names citizens of Manila. Whose money stands behind a name is between a man and his partners.' },
          { who: 'p-silver-contador', text: 'If you are asking whether I have a cousin who ships silver, I have several cousins. This is a small city.' },
        ] },
      ],
      present: [
        { source: 's-silver-lighter', lines: [
          { who: 'p-silver-contador', text: 'A boatwoman’s story? The Tagalogs will say anything for a real.' },
          { who: 'player', text: 'She risks a fine by telling it. What does she gain?' },
          { who: 'p-silver-contador', text: '… Whatever was rowed away before my officials boarded was never in my register. My register is correct.' },
        ] },
        { source: 's-silver-factor', lines: [
          { who: 'p-silver-contador', text: '“Register nothing more than the register will bear.” Well. That is a sentence I have heard in other mouths.' },
          { who: 'p-silver-contador', text: 'Write this in your Atlas: the register is a true account of what was lawful. It was never an account of what was carried.' },
        ], gives: ['k-silver-mexico'] },
        { source: 's-silver-tally', lines: [
          { who: 'p-silver-contador', text: 'Taels! They weigh their silver like cheese. You cannot set a Chinese weight against a royal count and call it a contradiction.' },
          { who: 'minerva', text: 'He is half right, Reader. Find out which half.' },
        ] },
        { source: 's-silver-decree', lines: [
          { who: 'p-silver-contador', text: 'Restated in 1604, and again since. A law that must be repeated is a law that is being tested.' },
        ] },
      ],
      shrug: 'That is not a treasury matter. I keep accounts, not gossip.',
      barks: ['Every peso signed.', 'The strongroom is open to the Archive.'],
    },
    {
      id: 'p-silver-boatwoman',
      name: 'Magdalena Dalisay',
      role: 'Lighter-woman on the Pasig river',
      composite: true,
      look: { skin: '#a87850', robe: '#c8a878', trim: '#7a5030', hair: '#141010', hat: 'scarf', prop: 'staff' },
      anchor: 'riverbank',
      brief: 'A Tagalog widow in her thirties who rows a lighter between ships and shore. She is quick, sardonic and protective of her children and her boat. Officials look straight through her, which is why she sees things. She knows how many chests she carried, when and where, but not what was in them or whose they were. She will not speak of the night transfers until she is sure the Reader is not from the treasury, and she never gives the Parián boatman’s name.',
      greeting: [
        { who: 'p-silver-boatwoman', text: 'You want a boat or you want questions? Questions cost more. The boat at least goes somewhere.' },
      ],
      topics: [
        { id: 'work', label: 'Her work on the river', lines: [
          { who: 'p-silver-boatwoman', text: 'When the galleon is in, we row from dawn. Chests to the treasury steps, crates to the Parián, sick sailors to the hospital. The officials stand on the steps and count. They count chests. They do not count us.' },
          { who: 'p-silver-boatwoman', text: 'Paid by the trip, when the paymaster remembers.' },
        ], gives: ['k-silver-lighters'] },
        { id: 'night', label: 'Work before the count', requires: ['k-silver-permiso'], lines: [
          { who: 'p-silver-boatwoman', text: 'So you know about the permiso. Then you know a ship carries the permiso and then carries more.' },
          { who: 'p-silver-boatwoman', text: 'I will tell you what I saw. Not who paid me. I have children, and the treasury has fines.' },
        ], gives: ['s-silver-lighter'] },
        { id: 'parian', label: 'The Parián boat', requires: ['b-silver-night'], lines: [
          { who: 'p-silver-boatwoman', text: 'The chests went to a Sangley boat and the Sangley boat went to a junk. The junks leave before the rains. Ask the silk-sellers where their silver sleeps. Or better, ask where it wakes up.' },
        ] },
      ],
      present: [
        { source: 's-silver-register', lines: [
          { who: 'p-silver-boatwoman', text: 'That paper counts the chests I carried by day. It is a very good paper about the day.' },
        ] },
        { source: 's-silver-coin', lines: [
          { who: 'p-silver-boatwoman', text: 'Half a real a trip, sometimes. The Castilians cut their coins and the Sangleys cut them again. By the time a piece reaches me it is a sliver.' },
        ] },
        { source: 's-silver-factor', lines: [
          { who: 'p-silver-boatwoman', text: '“Before the officials board.” So the Castilian in the stone house knows exactly what I rowed. And I am the one who must hide.' },
        ] },
      ],
      shrug: 'Paper. I row boats, I do not read them.',
      barks: ['Boat or questions?', 'The tide is turning.'],
    },
    {
      id: 'p-silver-factor',
      name: 'Don Martín Ibarra',
      role: 'Factor for merchants of Mexico City',
      composite: true,
      look: { skin: '#d8b090', robe: '#5a2a2a', trim: '#c8a040', hair: '#2a1a10', hat: 'brimmed', prop: 'scroll' },
      anchor: 'factor-house',
      brief: 'A genial, well-dressed agent in his forties who buys silks in Manila for merchants in Mexico City and ships their silver under the names of Manila citizens. He sees nothing wrong in it: the law is foolish, Seville’s merchants wrote it, and everybody does it. He is charming and evasive until shown his own correspondence, then frank and a little proud. He knows the Spanish side of the trick exactly; he knows nothing of what happens in Fujian and does not care.',
      greeting: [
        { who: 'p-silver-factor', text: 'A reader of history! Then you know that every great fortune begins with a stupid law. Wine? It came on the galleon, legally, I assure you.' },
      ],
      topics: [
        { id: 'business', label: 'His business', lines: [
          { who: 'p-silver-factor', text: 'I serve correspondents in Mexico. They want silks; Manila has them. I buy, I pack, I ship. The silver comes back to pay for the next season. Simple.' },
          { who: 'player', text: 'And whose names go in the register?' },
          { who: 'p-silver-factor', text: 'Good Manila names, naturally. The law is very fond of Manila names.' },
        ] },
        { id: 'law', label: 'The law of the permiso', lines: [
          { who: 'p-silver-factor', text: 'Who wrote the limits? Seville’s merchants, who want silver to cross the Atlantic, not the Pacific. They may write what they please. The Chinese pay better.' },
        ] },
        { id: 'names', label: 'Borrowed names', requires: ['b-silver-night'], lines: [
          { who: 'p-silver-factor', text: 'Very well. My principals are in Mexico City and may not lade in their own names. So their silver travels as the property of three Manila citizens who are paid for the courtesy. What the permiso cannot hold leaves the ship by other doors.' },
          { who: 'p-silver-factor', text: 'Put that in your Atlas if you like. Put my name in it and I shall sue the Atlas.' },
        ], gives: ['k-silver-mexico'] },
      ],
      present: [
        { source: 's-silver-lighter', lines: [
          { who: 'p-silver-factor', text: 'Boatwomen talk. Who listens to boatwomen?' },
          { who: 'player', text: 'I do. So did whoever paid her.' },
          { who: 'p-silver-factor', text: 'Touché. Please do not go upstairs. There is nothing upstairs. Certainly not my desk.' },
        ] },
        { source: 's-silver-factor', lines: [
          { who: 'p-silver-factor', text: 'You read my letters! Well. It is good prose, at least. Clear instructions. One cannot run a business on hints.' },
        ], gives: ['k-silver-mexico'] },
        { source: 's-silver-quiroga', lines: [
          { who: 'p-silver-factor', text: 'Quiroga will be recalled, you will see. A visitador who enforces the law ruins everybody, the king included. Who pays duties on a trade that has stopped?' },
        ] },
      ],
      shrug: 'Fascinating, I am sure. Not my concern; my concern is silk.',
      barks: ['Wine, Reader?', 'Silk waits for no one.'],
    },
    {
      id: 'p-silver-sangley',
      name: 'Tan Hong',
      role: 'Silk merchant of the Parián',
      composite: true,
      look: { skin: '#e0b890', robe: '#3a4a6a', trim: '#c8b070', hair: '#141414', hat: 'topknot', prop: 'scroll' },
      anchor: 'silk-stall',
      brief: 'A Hokkien merchant from Zhangzhou in his sixties who has traded in Manila for decades. Courteous, ironic, patient; his father died in the killings of 1603 and he never forgets that the Spanish need the Chinese and fear them. He explains Ming demand for silver plainly. He knows the silver goes home on junks and that at Moon Harbour captains declare as little as they can; he will not say so until the Reader understands what the Ming state taxed. He is wary of anything that could bring Spanish suspicion on the Parián.',
      greeting: [
        { who: 'p-silver-sangley', text: 'Welcome. Tea first; questions after. In the Parián we have learned that the Castilians ask questions quickly and listen slowly.' },
      ],
      topics: [
        { id: 'parian', label: 'Life in the Parián', lines: [
          { who: 'p-silver-sangley', text: 'They built the walls; we built the city outside them. Tailors, bakers, carpenters, silversmiths, all Sangleys. They need us, they fear us, and they tax us: a licence to stay, a licence to trade.' },
        ], gives: ['k-silver-sangleys'] },
        { id: 'silver', label: 'Why the Chinese want silver', lines: [
          { who: 'p-silver-sangley', text: 'At home the magistrate wants the taxes in silver now, not in grain or labour. Everyone who pays tax must find silver. So silver buys more in Zhangzhou than anywhere the Castilians have been.' },
          { who: 'p-silver-sangley', text: 'They think we sell silk for silver. We think we sell silver’s scarcity back to them, wrapped in silk.' },
        ], gives: ['k-silver-taxes', 'k-silver-silk'] },
        { id: '1603', label: 'The year 1603', requires: ['s-silver-fiscal'], lines: [
          { who: 'p-silver-sangley', text: 'Three officials came from home asking about a hill of gold. The Castilians thought they were spies. That autumn our people rose because they believed they would be killed, and then they were killed. My father was among them.' },
          { who: 'p-silver-sangley', text: 'Within a few years the Parián was full again. Silver forgets quickly. People do not.' },
        ] },
        { id: 'home', label: 'Where the silver goes', requires: ['b-silver-night'], lines: [
          { who: 'p-silver-sangley', text: 'The boat you heard of carries silver to my cousin’s junk. At Moon Harbour he will weigh it for his partners, and he will tell the customs clerk a smaller story. The Castilian register is small for the Castilian king. Our receipts are small for ours.' },
          { who: 'p-silver-sangley', text: 'Both states count what they can tax, Reader. Merchants count what they own.' },
        ], gives: ['k-silver-ming-duty'] },
      ],
      present: [
        { source: 's-silver-register', lines: [
          { who: 'p-silver-sangley', text: 'Five hundred thousand, to the peso. The Castilians are poets.' },
        ] },
        { source: 's-silver-arbitrage', lines: [
          { who: 'p-silver-sangley', text: 'Your scholar has written down what every porter in the Parián knows. Silver goes where it is loved.' },
        ] },
        { source: 's-silver-fiscal', lines: [
          { who: 'p-silver-sangley', text: 'I have not seen this paper. I was a boy. He writes of their insignia and their guards. He does not write that we were afraid too.' },
        ] },
      ],
      shrug: 'Forgive me. I sell silk; that is a matter for wiser heads.',
      barks: ['Tea first.', 'Fine Suzhou silk today.'],
    },
    {
      id: 'p-silver-captain',
      name: 'Captain Ong Liang',
      role: 'Junk captain of Moon Harbour (Yuegang)',
      composite: true,
      look: { skin: '#c89870', robe: '#6a5a3a', trim: '#a83a2a', hair: '#1a1a1a', hat: 'wrap', prop: 'staff' },
      anchor: 'junk-deck',
      brief: 'A weathered Fujianese captain and partner in a merchant association, blunt and practical. He keeps an honest reckoning for his partners because cheating partners ends careers; he keeps a less honest one for the customs house because duties end profits. He measures silver by weight and despises coins as Castilian vanity. He knows nothing of the Spanish register except that it is small.',
      greeting: [
        { who: 'p-silver-captain', text: 'Mind the ropes. If you are from the customs house, I am a poor man who carries pots. If you are not, sit down.' },
      ],
      topics: [
        { id: 'voyage', label: 'The Luzon voyage', lines: [
          { who: 'p-silver-captain', text: 'We sail to Luzon early in the year with silk, porcelain, iron, flour, anything the Castilians will pay for. We come back with silver. That is the whole voyage. The sea is the hard part; the selling is easy.' },
        ] },
        { id: 'reckoning', label: 'His reckoning for the partners', requires: ['k-silver-taxes'], lines: [
          { who: 'p-silver-captain', text: 'You understand why silver matters, at least. Here is what our association brought back this season, weighed on landing. My partners would hang me for a false tael.' },
        ], gives: ['s-silver-tally'] },
        { id: 'pesos', label: 'Coins and weights', requires: ['s-silver-tally'], lines: [
          { who: 'p-silver-captain', text: 'A Castilian coin is a lump with a face on it. We weigh it, we test it, sometimes we melt it. How many pesos is a thousand taels? Depends on the pesos. Worn ones, clipped ones, Peruvian ones of doubtful silver.' },
        ], gives: ['k-silver-weight'] },
      ],
      present: [
        { source: 's-silver-customs', lines: [
          { who: 'p-silver-captain', text: 'The customs house measures my beam with a rod and my cargo with its eyes. Silver I bring home is the price of what I sold, not cargo. If I called it cargo, I would pay on it.' },
          { who: 'p-silver-captain', text: 'So I do not call it cargo.' },
        ], gives: ['k-silver-ming-duty'] },
        { source: 's-silver-register', lines: [
          { who: 'p-silver-captain', text: 'The Castilians write what their king allows. Our clerks write what our ships pay. Neither writes what is in the hold.' },
        ] },
        { source: 's-silver-coin', lines: [
          { who: 'p-silver-captain', text: 'Cut, see? Somebody tested it. Good. I would cut it again.' },
        ] },
      ],
      shrug: 'That is landsmen’s business.',
      barks: ['Mind the ropes.', 'Weighed, not counted.'],
    },
    {
      id: 'p-silver-clerk',
      name: 'Clerk Zheng',
      role: 'Clerk of the maritime customs at Moon Harbour',
      composite: true,
      look: { skin: '#e0b890', robe: '#2a3a5a', trim: '#8a2a2a', hair: '#1a1a1a', hat: 'cap', prop: 'brush' },
      anchor: 'customs-house',
      brief: 'A junior clerk of the Haicheng maritime customs, punctilious, underpaid and quietly cynical. He keeps immaculate receipts of what the office collects and knows they bear little relation to the silver that lands. He lives partly on gifts from captains. He respects written regulations and quotes them. He will discuss the receipts readily, the gifts only once the Reader understands how the system works.',
      greeting: [
        { who: 'p-silver-clerk', text: 'Licence, beam, cargo. Those are the three questions of this office. You have none of them, so you must be a scholar.' },
      ],
      topics: [
        { id: 'duties', label: 'What the office taxes', lines: [
          { who: 'p-silver-clerk', text: 'Each licensed ship pays by the width of its beam, measured by the chi with this rod, and a duty on the goods it declares. The regulations are pinned outside. The Archive pinned something of its own there too.' },
        ] },
        { id: 'receipts', label: 'The receipts for the Luzon ships', requires: ['s-silver-tally'], lines: [
          { who: 'p-silver-clerk', text: 'The Luzon receipts? Eleven ships, beams measured, duties paid. You may copy them. They are correct.' },
          { who: 'player', text: 'They show almost no silver.' },
          { who: 'p-silver-clerk', text: 'They show the duties this office received. That is what receipts are for.' },
        ], gives: ['s-silver-customs'] },
        { id: 'gifts', label: 'How the office lives', requires: ['b-silver-ledgers'], lines: [
          { who: 'p-silver-clerk', text: 'My salary would not feed a cat. Captains are generous at the New Year. In exchange the rod is sometimes generous to captains.' },
          { who: 'p-silver-clerk', text: 'Write that the receipts are exact. Write also that exactness is not the same as truth. My superiors would not understand the second sentence.' },
        ] },
      ],
      present: [
        { source: 's-silver-fiscal', lines: [
          { who: 'p-silver-clerk', text: 'The hill of gold at Cavite! My teacher laughed about that for years. Somebody told the court of a mountain of gold, and the court sent men to look for it. They found a massacre.' },
        ] },
        { source: 's-silver-shilu', lines: [
          { who: 'p-silver-clerk', text: 'Grand Coordinator Zhou’s proposal. A cap on the ships, and the beam rates. You see? Beams, goods, licences. Nowhere does it say “count the silver”.' },
        ] },
        { source: 's-silver-tally', lines: [
          { who: 'p-silver-clerk', text: 'I did not see this. I cannot have seen this. Please put it away before my superior comes back from lunch.' },
        ] },
      ],
      shrug: 'There is no regulation concerning that.',
      barks: ['Licence, beam, cargo.', 'The receipts are correct.'],
    },
  ],

  /* ---------------------------------------------------------- hotspots */
  hotspots: [
    { anchor: 'atlas-table', label: 'Halvorsen\'s Atlas page', lines: [
      { who: 'narrator', text: 'The page shows a galleon in sepia line. Two numbers are circled: “500,000 pesos (register)” and “c. 3 times as much (Fujian reckoning)”.' },
      { who: 'halvorsen', text: 'In the margin, in green ink: “Do not average them. Ask what each was for.”' },
    ] },
    { anchor: 'strongroom', label: 'The treasury strongroom', lines: [
      { who: 'narrator', text: 'The register lies in the chest under three locks. Every page is ruled, signed and initialled. The last line gives the total in a confident hand.' },
    ], gives: ['s-silver-register'] },
    { anchor: 'decree-board', label: 'Posted royal decrees', lines: [
      { who: 'narrator', text: 'Royal decrees on the Philippine trade, posted and reposted. The oldest has been pasted over twice by newer ones saying the same thing.' },
    ], gives: ['s-silver-decree'] },
    { anchor: 'bookseller', label: 'The bookseller\'s table', lines: [
      { who: 'narrator', text: 'Among the devotional books lies a thick printed history of the islands by Antonio de Morga, with a long chapter on the China trade.' },
    ], gives: ['s-silver-morga'] },
    { anchor: 'lighter-steps', label: 'Empty chests at the river steps', lines: [
      { who: 'narrator', text: 'Iron-strapped silver chests, empty now, stacked for return. Most carry the treasury’s brand. One does not.' },
    ], gives: ['k-silver-lighters'] },
    { anchor: 'scale-shop', label: 'The Parián scale shop', lines: [
      { who: 'narrator', text: 'A silversmith weighs coins on a balance and draws them across a black touchstone. A dish holds coins cut through at the edge.' },
      { who: 'okafor', text: 'Look at the balance, not the faces. In Fujian this is all a peso is: a weight of silver.' },
    ], gives: ['s-silver-coin'] },
    { anchor: 'audiencia-chest', label: 'Old petitions in the Audiencia', requires: ['k-silver-taxes'], lines: [
      { who: 'narrator', text: 'Under the dates of thirty years ago, a copy of the fiscal’s report on three Chinese officials who came looking for a hill of gold.' },
    ], gives: ['s-silver-fiscal'] },
    { anchor: 'factor-desk', label: 'The factor\'s desk', requires: ['s-silver-lighter'], lines: [
      { who: 'narrator', text: 'A letter from Mexico City lies under the sand-shaker, half answered. The phrase “before the officials board” catches your eye.' },
      { who: 'minerva', text: 'A private letter. In the reconstruction it is a document; in life it was a man’s business. Read it as both.' },
    ], gives: ['s-silver-factor'] },
    { anchor: 'tax-board', label: 'The board outside the customs house', requires: ['s-silver-tally'], lines: [
      { who: 'narrator', text: 'Beside the rates for beams and goods, the Archive has pinned an entry from the Ming Veritable Records for 1589.' },
    ], gives: ['s-silver-shilu'] },
    { anchor: 'archive-door', label: 'Okafor\'s satchel', requires: ['b-silver-cap'], lines: [
      { who: 'okafor', text: 'You have seen that the register is a ceiling. Good. Now ask why there was always more silver pressing against it. Take these: a table of the incentives, and the article that made 1571 famous.' },
    ], gives: ['s-silver-arbitrage', 's-silver-fg'] },
    { anchor: 'lectern', label: 'Offprints on the lectern', requires: ['b-silver-ledgers'], lines: [
      { who: 'narrator', text: 'Three offprints under a brass weight, each annotated by Halvorsen. On one she has written: “Every curve of silver imports is built from records like the ones you have just read.”' },
    ], gives: ['s-silver-atwell', 's-silver-vonglahn', 's-silver-ow'] },
  ],

  /* -------------------------------------------------------- hypotheses */
  hypotheses: [
    { id: 'h-silver-register', statement: 'The register is accurate; the Fujian reckoning exaggerates.', heldBy: 'p-silver-contador' },
    { id: 'h-silver-smuggling', statement: 'Far more silver crossed than the register records: the surplus travelled unregistered.' },
    { id: 'h-silver-artefact', statement: 'The records count different things, so part of the gap is made by the records themselves.' },
    { id: 'h-silver-demand', statement: 'Chinese demand, with silver worth about twice as much in China, drove the flow and overwhelmed the caps.', heldBy: 'Flynn and Giráldez' },
  ],

  /* --------------------------------------------------------- relations */
  relations: [
    { a: 's-silver-decree', b: 's-silver-register', type: 'explains', why: 'The legal cap on silver returns was 500,000 pesos. A register that stops exactly there was fitted to the law.' },
    { a: 's-silver-register', b: 'h-silver-register', type: 'supports', why: 'Taken at face value, an official, signed, witnessed register is evidence for the official figure.' },
    { a: 's-silver-register', b: 's-silver-tally', type: 'contradicts', why: 'This is Halvorsen’s puzzle: the register and the merchant’s reckoning differ by a factor of about three.' },
    { a: 's-silver-lighter', b: 'h-silver-register', type: 'undermines', why: 'Unmarked chests left the ship before the officials boarded to count. The register cannot include them.' },
    { a: 's-silver-lighter', b: 's-silver-factor', type: 'corroborates', why: 'A boatwoman who saw the transfers and a merchant who ordered them, neither aware of the other’s account, describe the same practice.' },
    { a: 's-silver-factor', b: 'h-silver-smuggling', type: 'supports', why: 'Private instructions to ship silver above the permiso off the register, under borrowed names.' },
    { a: 's-silver-quiroga', b: 'h-silver-smuggling', type: 'supports', why: 'A royal inquiry found goods shipped unregistered and without duties; the complaint adds silver sent for people not living in Manila (a summary still to be checked against the volume).' },
    { a: 's-silver-quiroga', b: 's-silver-factor', type: 'corroborates', why: 'The complaint about powerful outsiders and the letter from Mexico City describe the same mechanism from opposite sides.' },
    { a: 's-silver-tally', b: 'h-silver-smuggling', type: 'supports', why: 'The partners’ reckoning, made for people who would punish a false tael, records far more silver than either state recorded.' },
    { a: 's-silver-shilu', b: 's-silver-customs', type: 'explains', why: 'The Ming taxed licences, beams and declared goods. Receipts built on those categories record duties, not silver landed.' },
    { a: 's-silver-customs', b: 's-silver-tally', type: 'contradicts', why: 'The customs receipts show almost no silver; the reckoning shows a great deal. Both states’ records are small for the same reason.' },
    { a: 's-silver-customs', b: 'h-silver-artefact', type: 'supports', why: 'A record of duties is not a record of silver. Part of the gap is the difference between what was taxed and what was carried.' },
    { a: 's-silver-coin', b: 's-silver-tally', type: 'explains', why: 'Pesos were counted in Manila but weighed as metal in Fujian. Comparing the two needs a conversion, itself an estimate.' },
    { a: 's-silver-coin', b: 'h-silver-artefact', type: 'supports', why: 'Coins and weights are different units. Some of the apparent gap may come from converting worn and varied coins into taels.' },
    { a: 's-silver-arbitrage', b: 'h-silver-demand', type: 'supports', why: 'Silver worth about twice as much in China, and Ming taxes payable in silver: the incentive to move it was enormous.' },
    { a: 's-silver-fg', b: 'h-silver-demand', type: 'supports', why: 'Flynn and Giráldez make Chinese demand the motor of the trade, with Europeans as intermediaries.' },
    { a: 's-silver-morga', b: 'h-silver-demand', type: 'supports', why: 'Morga’s long list of Chinese goods sold at Manila, paid for in silver, shows a trade with silver on one side and almost everything else on the other.' },
    { a: 's-silver-ow', b: 's-silver-fg', type: 'contradicts', why: 'On a price-convergence test there was no sixteenth-century globalisation; on a test of sustained connection there was. The dispute is over the definition.' },
    { a: 's-silver-atwell', b: 's-silver-vonglahn', type: 'contradicts', why: 'Atwell sees a fall in silver imports around 1640 helping to bring down the Ming; von Glahn finds no significant fall and rejects the constant-demand assumption.' },
  ],

  /* ----------------------------------------------------- breakthroughs */
  breakthroughs: [
    { id: 'b-silver-cap', title: 'The register is a ceiling, not a count', text: 'The register records what the law allowed, 500,000 pesos, and stops exactly there. It is evidence of the permiso, not of the hold.', when: ['s-silver-decree|s-silver-register|explains', 'k-silver-permiso'], resolves: ['caja-real'] },
    { id: 'b-silver-night', title: 'Silver left the ship before it was counted', text: 'A boatwoman who rowed the chests and a merchant who ordered them describe the same practice independently. Silver above the permiso left the galleon before the count, under borrowed names.', when: ['s-silver-lighter|s-silver-factor|corroborates'], resolves: ['waterfront'] },
    { id: 'b-silver-ledgers', title: 'Each record counts what its makers taxed', text: 'The Spanish register is small for the Spanish king and the Ming receipts are small for the Ming. Only the partners’ reckoning was made to count silver, and it counts by weight, not by coin.', when: ['s-silver-shilu|s-silver-customs|explains', 's-silver-customs|s-silver-tally|contradicts'], resolves: ['moon-harbour'] },
    { id: 'b-silver-pull', title: 'Demand pulled the silver', text: 'Silver bought about twice as much in China, where taxes had to be paid in it. The caps did not stop the flow; they moved it off the books.', when: ['s-silver-arbitrage|h-silver-demand|supports', 's-silver-fg|h-silver-demand|supports'], resolves: ['parian'] },
    { id: 'b-silver-limits', title: 'What the silver cannot tell us', text: 'The direction of the flow is secure; its size is a range; its consequences for the Ming are disputed, because every series of silver imports is built from records like these.', when: ['d-silver-register', 'd-silver-moon', 'd-silver-pull', 's-silver-atwell|s-silver-vonglahn|contradicts'], resolves: ['ocean'] },
  ],

  /* -------------------------------------------------------- deductions */
  deductions: [
    {
      id: 'd-silver-register',
      title: 'How the register was made',
      template: 'The register shows {0} because declarations were fitted to {1}. Silver above it belonged to {2}, travelling under borrowed names, and left the galleon by {3} before the count.',
      blanks: [
        { accept: ['k-silver-500k'], category: 'quantity' },
        { accept: ['k-silver-permiso'], category: 'institution' },
        { accept: ['k-silver-mexico'], category: 'person' },
        { accept: ['k-silver-lighters'], category: 'thing' },
      ],
      requires: ['b-silver-night'],
      solved: 'The register is a lawful fiction: true about the permiso and the names, silent about the hold. The silver beyond it was real.',
    },
    {
      id: 'd-silver-moon',
      title: 'Why the Fujian figures disagree with each other',
      template: 'At Moon Harbour the Ming taxed licences, {0} and declared goods, so captains declared little silver, {1}. Only the partners’ reckoning counted the silver itself, as {2}.',
      blanks: [
        { accept: ['k-silver-beam'], category: 'thing' },
        { accept: ['k-silver-ming-duty'], category: 'cause' },
        { accept: ['k-silver-weight'], category: 'quantity' },
      ],
      requires: ['b-silver-ledgers'],
      solved: 'Two states undercounted for the same reason, and the merchants counted in a different unit. The gap is partly smuggling and partly the shape of the records.',
    },
    {
      id: 'd-silver-pull',
      title: 'Why the silver flowed',
      template: 'Silver was worth {0} in China, where the state demanded {1}. {2} drew it across the Pacific faster than {3} could hold it back.',
      blanks: [
        { accept: ['k-silver-twice'], category: 'quantity' },
        { accept: ['k-silver-taxes'], category: 'institution' },
        { accept: ['k-silver-demand'], category: 'cause' },
        { accept: ['k-silver-permiso'], category: 'institution' },
      ],
      requires: ['b-silver-pull'],
      solved: 'Price gap, fiscal demand, legal cap: the incentive explains the direction of the flow and why the registers could never hold it.',
    },
  ],

  /* -------------------------------------------------------- judgements */
  judgements: [
    { id: 'j-silver-under', statement: 'Manila’s galleon registers in this period understate the silver actually shipped.', accept: ['established', 'strong'], why: 'Royal inquiries, repeated decrees and merchants’ own papers agree. Historians treat official figures as minima.' },
    { id: 'j-silver-cap', statement: 'The register’s total was shaped by the legal cap on silver returns.', accept: ['strong'], why: 'It stops at exactly the permiso, and the law allowed no more to be registered. Direct proof of each declaration is lacking, so strong, not established.' },
    { id: 'j-silver-receipts', statement: 'The Moon Harbour customs receipts measure the silver that arrived in Fujian.', accept: ['unsupported'], why: 'They record duties on licences, beams and declared goods. Silver brought home as proceeds was largely undeclared.' },
    { id: 'j-silver-amount', statement: 'The exact quantity of silver that reached Fujian that season can be worked out from these records.', accept: ['unsupported'], why: 'Every figure is either a legal ceiling, a tax record or an interested private estimate in another unit. A range is defensible; an exact figure is not.' },
    { id: 'j-silver-demand', statement: 'Silver’s higher value in China helps explain why it flowed there despite Spanish limits.', accept: ['established', 'strong'], why: 'The price gap is well documented and the flow persisted against the law for decades.' },
    { id: 'j-silver-ming', statement: 'A fall in silver imports in the 1640s brought down the Ming dynasty.', accept: ['uncertain'], why: 'Atwell argued it; von Glahn found no significant fall around 1640. The series are reconstructed from records with exactly the gaps you have studied.' },
  ],

  /* ----------------------------------------------------------- seminar */
  seminar: {
    id: 'sem-silver',
    title: 'Born with a Silver Spoon?',
    question: 'Did Chinese demand for silver create the first global economy in 1571, and what can the silver records establish?',
    briefing: [
      'From 1571 galleons carried American silver from Acapulco to Manila, where it bought Chinese silks and porcelain brought by junks from Fujian. The crown capped the trade in 1593; the caps were exceeded for decades.',
      'Flynn and Giráldez (1995) dated world trade from 1571 and made Chinese demand its motor. O’Rourke and Williamson (2002) replied that without converging prices there was no globalisation before the 1820s; Flynn and Giráldez (2004) answered that the two sides define the word differently.',
      'Atwell (1982) linked a fall in silver imports to the Ming collapse of 1644. Von Glahn (1996) rejected both the fall and the assumption of constant demand.',
    ],
    positions: [
      { id: 'pos-silver-yes', text: 'Yes: Chinese demand drove the Manila silver trade and linked every populous continent from 1571.', defensible: true, note: 'Defensible on Flynn and Giráldez’s definition, though it skates over the question of market integration.' },
      { id: 'pos-silver-qualified', text: 'Chinese demand drove a sustained, global flow of silver from 1571, but integrated world markets came later; the records secure the direction of the flow, not its size.', defensible: true, note: 'The strongest position: it distinguishes connection from integration and is honest about the records.' },
      { id: 'pos-silver-spain', text: 'No: Spain’s empire created the trade, and China merely received what Spanish policy sent.', defensible: false, note: 'Spanish policy tried to restrict the flow; it persisted because of Chinese demand.' },
      { id: 'pos-silver-nothing', text: 'The silver records are so corrupt that nothing can be said about the trade.', defensible: false, note: 'Corrupt records still constrain: their biases run in known directions, and independent records agree on the direction of the flow.' },
    ],
    rounds: [
      {
        by: 'okafor',
        objection: 'Your register is a legal fiction and your reckoning is a merchant’s guess. On what, exactly, do you rest the claim that demand drove anything?',
        evidence: 's-silver-arbitrage',
        responses: [
          { move: 'evidence', text: 'On prices rather than totals. Silver bought about twice as much in China, where taxes were paid in it, and that predicts a flow against the caps.', quality: 2, reply: 'Good. You moved from quantities you cannot trust to prices you can, and let the incentive explain the direction.' },
          { move: 'restate', text: 'On the fact that demand drove it: the silver went to China because the Chinese wanted it, and that is really all there is to say about it.', quality: 0, reply: 'That is the conclusion said again. What evidence makes it more than a tautology?' },
          { move: 'qualify', text: 'On the registers, mostly, while admitting that they understate the flow and that the true figure may be higher than anyone can know.', quality: 1, reply: 'Honest, but you rest a claim about causes on the weakest evidence you have. Where is a stronger foundation?' },
          { move: 'dismiss', text: 'On the consensus of the field: Flynn and Giráldez settled this in 1995, and their critics are economists who do not read Chinese sources.', quality: 0, reply: 'Authority and an insult are not evidence, and O’Rourke and Williamson deserve an answer, not a dismissal.' },
        ],
      },
      {
        by: 'vance',
        objection: 'O’Rourke and Williamson are right. No price convergence, no global economy. Silk was still dear in Mexico and silver still cheap in Potosí. 1571 is a romance.',
        evidence: 's-silver-ow',
        responses: [
          { move: 'distinguish', text: 'We mean different things: sustained contact between all the populous continents began around 1571, and integrated markets came later.', quality: 2, reply: 'Exactly the distinction Flynn and Giráldez drew in 2004. You can both be right about different questions.' },
          { move: 'concede', text: 'Then I concede the point entirely: nothing global happened in the sixteenth century, and the Manila trade was only a regional exchange.', quality: 0, reply: 'Too much. Silver crossing the Pacific every year for two centuries is not regional. Concede what the evidence demands, and no more.' },
          { move: 'counterexample', text: 'The gap between prices in China and Spain shows the markets were connected, because silver flowed precisely in order to exploit it.', quality: 1, reply: 'A price gap shows arbitrage, but persistent gaps are what O’Rourke and Williamson mean by markets not yet integrated. Careful.' },
          { move: 'dismiss', text: 'Price data for the sixteenth century are too thin to test anything, so their approach, however elegant, can be ignored here.', quality: 0, reply: 'Thin data are a reason for caution on both sides, not for ignoring an argument you dislike.' },
        ],
      },
      {
        by: 'tavernier',
        objection: 'You speak of demand as if it were weather. Two states wrote laws, caps, licences and taxes. Was the shape of this trade not made by institutions as much as by prices?',
        responses: [
          { move: 'qualify', text: 'Both: demand set the direction, while caps, licences and taxes decided the routes, the carriers and how little was recorded.', quality: 2, reply: 'That is a better account than the one you began with. Prices and institutions, each doing different work.', revise: 'pos-silver-qualified' },
          { move: 'restate', text: 'Institutions mattered little, in the end, because demand was strong enough to sweep aside every law that either state wrote.', quality: 0, reply: 'Then why did silver travel in borrowed names, at night, under licences? The laws shaped everything you investigated.' },
          { move: 'evidence', text: 'The 1589 proposals to cap licensed ships show the Ming regulating trade, so institutions on the Chinese side were real.', quality: 1, reply: 'True and relevant, but say what follows for your thesis. Does it change what drove the flow, or how it flowed?' },
          { move: 'clarify', text: 'By “demand” I meant something wider: every kind of pressure that made silver move, including the laws themselves.', quality: 0, reply: 'If demand means everything, it explains nothing. Keep the term sharp and add institutions alongside it.' },
        ],
      },
      {
        by: 'wren',
        objection: 'You say more silver crossed than was registered. How much more? If you cannot give a number, what exactly is your claim worth?',
        responses: [
          { move: 'clarify', text: 'Direction, not amount: independent sources show silver beyond the register, but the exact sum is lost and I will not invent one.', quality: 2, reply: 'Well calibrated. A secure direction and an honest range are worth more than a precise figure built on guesses.' },
          { move: 'restate', text: 'About three times as much, which is what the Fujian reckoning shows and what Halvorsen circled on the page of the Atlas.', quality: 0, reply: 'One interested estimate in another unit, set against one ceiling. You have turned a question into a number.' },
          { move: 'concede', text: 'Then I withdraw the claim: without an exact figure, we cannot say that any silver at all travelled off the register.', quality: 0, reply: 'Overcorrection. Independent witnesses and an inquiry agree that it did. Uncertainty about size is not uncertainty about existence.' },
          { move: 'evidence', text: 'The visitador’s inquiry, the factor’s letter and the boatwoman all show unregistered silver, so the claim does rest on more than one source.', quality: 1, reply: 'Good evidence for existence. Now say what it cannot show: the amount.' },
        ],
      },
      {
        by: 'sato',
        objection: 'Texts, texts. Here is a thing. This coin was cut to test it, and in Fujian it was weighed as metal. Your conversion from pesos to taels is a guess dressed as arithmetic.',
        evidence: 's-silver-coin',
        responses: [
          { move: 'concede', text: 'Agreed: conversions must be ranges, since coins varied in weight and fineness, but that widens the range without reversing the flow.', quality: 2, reply: 'Nicely done. You let the object correct the texts and kept what it does not touch.' },
          { move: 'dismiss', text: 'A single coin cannot tell us about millions of them, so the object is an anecdote and can be set aside in an argument about totals.', quality: 0, reply: 'One coin is an example of a whole practice: testing, cutting, weighing. That practice affects every conversion.' },
          { move: 'distinguish', text: 'The coin matters for the Fujian figure, which is in taels, but not for the Spanish register, which counted pesos and so needs no conversion.', quality: 1, reply: 'Partly true, but the comparison between them is exactly where conversion bites.' },
          { move: 'restate', text: 'The arithmetic is still sound: a peso has a standard weight set by law, so a tael can be converted into pesos without much difficulty.', quality: 0, reply: 'Standards in law, not in pockets. The cut edge says merchants did not trust the standard.' },
        ],
      },
    ],
    synthesis: [
      'Comparison: you set Spanish, Ming and merchant records side by side and asked what each was made to count.',
      'Sourcing: a register fitted to a legal cap and a receipt built on tax categories are evidence of law and tax, not of cargo.',
      'Historiography: the 1571 debate is largely about definitions; the Ming silver-crisis debate is about reconstructed data.',
    ],
    scholars: [
      { name: 'Dennis O. Flynn and Arturo Giráldez', work: 'Born with a “Silver Spoon”: The Origin of World Trade in 1571', year: 1995, position: 'World trade began in 1571 with Manila; Chinese demand for silver was the motor and Europeans were intermediaries.' },
      { name: 'Kevin H. O\'Rourke and Jeffrey G. Williamson', work: 'When Did Globalisation Begin?', year: 2002, position: 'Globalisation means market integration, shown by price convergence; its big bang came in the 1820s.' },
      { name: 'Dennis O. Flynn and Arturo Giráldez', work: 'Path Dependence, Time Lags and the Birth of Globalisation', year: 2004, position: 'Defined as sustained interaction of all populous continents, globalisation began in the sixteenth century; price convergence was a later phase.' },
      { name: 'William S. Atwell', work: 'International Bullion Flows and the Chinese Economy circa 1530–1650', year: 1982, position: 'Interrupted silver imports in the mid-seventeenth century helped bring down the Ming.' },
      { name: 'Richard von Glahn', work: 'Myth and Reality of China’s Seventeenth-Century Monetary Crisis', year: 1996, position: 'Chinese demand for silver varied; there was no significant fall in imports around 1640.' },
    ],
  },

  /* ---------------------------------------------------------- transfer */
  transfer: {
    id: 'tr-silver',
    title: 'A memorandum from the Council (1604)',
    source: {
      id: 's-silver-memo',
      title: 'Various memoranda on the Philippine trade',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Officials of the Spanish crown',
      date: 'c. 1604',
      place: 'Spain',
      audience: 'The king and his councillors',
      purpose: 'To list the questions still to be decided about the trade between the Philippines and New Spain',
      provenance: 'A Spanish original in the Archivo General de Indias; translated by Blair and Robertson.',
      translation: 'Paraphrase of “Various memoranda”, in Blair and Robertson (eds and trans.), The Philippine Islands, 1493–1898, vol. 12. Not verbatim: the wording, including the break in point (4), follows the text as transcribed for this build and was not re-checked against the volume.',
      text: 'Paraphrase. The limiting of the trade between the Philippines and Mexico has lately been discussed, and two points are settled: the trade should not go by way of India, and trade between Peru and New Spain should not be wholly prohibited. Five points remain to be decided: (1) how many ships shall sail in this trade; (2) how many tons shall be allowed; (3) who may take part in it; (4) whether those who go from Mexico to the Philippines shall be permitted to … [the point breaks off]; (5) whether the sending of Chinese (Sangleys) to Manila should be limited.',
      probes: [
        { id: 'gap', question: 'Why does point (4) break off?', answer: 'In the text used here the sentence is incomplete. Whether the gap is in the original or in a copy, it is a fact about the document, not a licence to guess: check the printed volume and any other copy.' },
      ],
    },
    judgements: [
      { id: 'tj-silver-debate', statement: 'Around 1604 royal officials were still debating how to restrict the Manila trade.', accept: ['established'], why: 'The memorandum says so directly and lists the open questions.' },
      { id: 'tj-silver-enforced', statement: 'The memorandum shows the limits on the trade were being enforced.', accept: ['unsupported'], why: 'It records questions still to be decided. Whether any rule was enforced is not something this document can show.' },
      { id: 'tj-silver-sangleys', statement: 'Officials treated the number of Chinese in Manila as part of the trade question.', accept: ['strong', 'established'], why: 'Point (5) puts it on the same list as ships and tonnage.' },
      { id: 'tj-silver-peru', statement: 'Officials were worried that silver from Peru was leaking into the Pacific trade.', accept: ['plausible'], why: 'They discussed trade between Peru and New Spain and decided not to prohibit it entirely, which suggests concern; the memorandum does not state their motive.' },
    ],
    nextStep: [
      { text: 'Find the decree issued after this memorandum and compare its answers with the registers and inquiries of later years.', best: true, feedback: 'Yes. A list of questions is best read against the rule that answered it, and the rule against what happened.' },
      { text: 'Count how many of the five open points concern ships and tonnage, and treat that share as the council’s main concern.', best: false, feedback: 'Counting the items in a list measures how the clerk organised it, not what worried the council most.' },
      { text: 'Fill in the broken fourth point from what such councils usually decided, so that the memorandum can be read as complete.', best: false, feedback: 'Never repair a source by guessing. Mark the gap, and look for another copy or the decree itself.' },
      { text: 'Look for the council’s letters to Manila’s merchants, to learn how they felt about the memorandum when it reached them.', best: false, feedback: 'Their reaction may be interesting, but it will not tell you what was decided or what was done.' },
    ],
  },

  /* ---------------------------------------------------------- epilogue */
  epilogue: [
    { who: 'okafor', text: 'So. One register fitted to a law, one receipt fitted to a tax, one reckoning fitted to partners. Silver beyond the register, certainly. How much? A range, honestly stated.' },
    { who: 'provost', text: 'And the Canon will print a range? Reader, I have spent thirty years watching the public stop listening to us. Every question answered with “it depends”. Every chapter a quarrel.' },
    { who: 'provost', text: 'I do not want a lie. I want something people can hold. You did this well. Help me write the chapter. Help me write the Canon, as its co-author.' },
    { who: 'okafor', text: 'It is a real offer, and she means it. Think about what you would have to leave out.' },
    { who: 'minerva', text: 'The Parián filled again after 1603. In 1639 another rising, from the rice fields of Calamba, ended in another massacre. The silver kept coming. The Atlas does not let you forget the people the silver passed through.' },
    { who: 'narrator', text: 'Turn the page. A ledger, London, 1835. In the margin, Halvorsen has crossed out a sentence of her own and written beneath it: “Wrong. Look again at who was paid.”' },
  ],

  apparatus: {
    established: [
      'Spanish Manila was founded in 1571; galleons linked it to Acapulco until 1815.',
      'Royal decrees of 1593 and 1604 capped silver returns to Manila at 500,000 pesos a year.',
      'In 1589 Fujian officials and the Ministry of War proposed caps on the ships licensed for overseas trade; ships were taxed by the width of their beam.',
      'In 1603 Ming officials came to Manila to investigate a reported hill of gold, and months later the Chinese of Manila were massacred.',
      'Silver was worth much more against gold in China than in Spain around 1600.',
      'Under-registration and smuggling were widespread in the galleon trade.',
    ],
    inferred: [
      'That the register stopped at the cap because declarations were fitted to it.',
      'That Ming customs receipts would record little of the silver brought home as proceeds of sales.',
      'That the Fujian figure, in taels, cannot be converted into pesos without a range of error.',
    ],
    disputed: [
      'Whether 1571 marks the birth of globalisation (Flynn and Giráldez against O’Rourke and Williamson).',
      'Whether a fall in silver imports helped bring down the Ming (Atwell against von Glahn).',
      'The scale of smuggled silver in any given year.',
    ],
    fictional: [
      'The galleon, its register, the merchant’s reckoning, the customs receipts, the factor’s letter and the boatwoman’s statement are composites.',
      'Every named character in Manila and Moon Harbour is a composite.',
      'Placing Moon Harbour on the same map as Manila is a device of the reconstruction.',
    ],
  },
};

export default silverShip;
