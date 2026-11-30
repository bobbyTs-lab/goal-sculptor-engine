/**
 * CHRONICLE v4 · Age VII · "The Gold That Fell".
 *
 * Cairo, 1324. Mansa Musa of Mali camps outside the city on his way to Mecca,
 * and gold floods the markets. Some twelve years later al-ʿUmarī writes that
 * gold has stayed cheap ever since. Why did it fall, and for how long? The
 * reconstruction layers the visit (1324) over the chancery where the account was
 * written (1330s). Its Cairene and Malian people are composites; al-ʿUmarī’s
 * words are quoted from a named translation or flagged as paraphrase.
 */
import type { Investigation } from '../types';

const LH = { author: 'N. Levtzion and J. F. P. Hopkins (eds.); J. F. P. Hopkins (trans.)', work: 'Corpus of Early Arabic Sources for West African History', year: 1981, locator: 'pp. 269–273 (al-ʿUmarī on Mansa Musa in Cairo)' };
const SCH06 = { author: 'Warren C. Schultz', work: 'Mansa Musa’s Gold in Mamluk Cairo: A Reappraisal of a World Civilizations Anecdote', year: 2006, locator: 'in J. Pfeiffer and S. A. Quinn (eds.), History and Historiography of Post-Mongol Central Asia and the Middle East: Studies in Honor of John E. Woods' };
const SCH98 = { author: 'Warren C. Schultz', work: 'The monetary history of Egypt, 642–1517', year: 1998, locator: 'in C. F. Petry (ed.), The Cambridge History of Egypt, vol. 1' };
const JAC18 = { author: 'David Jacoby', work: 'Between Venice and Alexandria: Trade and the Movement of Precious Metals in the Early Mamluk Period', year: 2018, locator: 'Mamlūk Studies Review 21' };
const LEV73 = { author: 'Nehemia Levtzion', work: 'Ancient Ghana and Mali', year: 1973 };
const GOM18 = { author: 'Michael A. Gomez', work: 'African Dominion: A New History of Empire in Early and Medieval West Africa', year: 2018 };
const NIX11 = { author: 'Sam Nixon, Thilo Rehren and Maria Filomena Guerra', work: 'New light on the early Islamic West African gold trade: coin moulds from Tadmekka, Mali', year: 2011, locator: 'Antiquity' };
const DOLS = { author: 'Michael W. Dols', work: 'The Black Death in the Middle East', year: 1977 };

const gold: Investigation = {
  id: 'age07-gold',
  title: 'The Gold That Fell',
  age: 7,
  map: 'age07-cairo',
  setting: 'Cairo · 1324, and the chancery where it was remembered, c. 1337',
  anchors: [
    { id: 'qarafa-camp', describe: 'The Malian camp in the Qarafa, Cairo’s great cemetery district below the hills: tents of white and indigo cloth, kneeling camels, guards with spears, scribes, cooks, the smell of millet porridge.' },
    { id: 'exchange', describe: 'The money-changers’ row: narrow shops with brass balances, touchstones, piles of silver dirhams and little cloth bags of gold dust, the money-changer Shams at the busiest one.' },
    { id: 'bazaar', describe: 'A vaulted cloth bazaar: bolts of linen, silk and brocade, robes hung on poles, the merchant Hajj Rashid calling to passers-by.' },
    { id: 'mint', describe: 'The mint: a courtyard workshop with a furnace, anvils, stacks of dies and an assay table where the clerk Butrus weighs metal.' },
    { id: 'citadel-view', describe: 'A terrace with a view of the Citadel on its rocky spur: walls, towers, the sultan’s palace and the green-tiled domes beyond.' },
    { id: 'chancery', describe: 'A chancery office of the 1330s: clerks at low desks, reed pens, stacks of drafts, a young clerk Khalil copying a long manuscript.' },
    { id: 'bakery', describe: 'A neighbourhood bakery: a domed oven, flat loaves on boards, a price slate, Umm Ali floured to the elbows.' },
    { id: 'river-quay', describe: 'Cairo’s Nile port: boats with lateen sails, porters, sacks of grain, a customs clerk under an awning.' },
    { id: 'caravan-gate', describe: 'A city gate where pilgrim caravans muster: litters, water-skins, banners, camels being loaded for the road to Mecca.' },
    { id: 'khan', describe: 'A caravanserai courtyard with arcades, merchants’ goods stacked under the arches and a fountain in the middle.' },
    { id: 'copy-desk', describe: 'A side desk in the chancery with a fair copy of a long manuscript open under a lamp, a line marked in red ink.' },
    { id: 'assay-stone', describe: 'A stone table at the end of the money-changers’ row with a touchstone, a balance and twists of cloth holding gold dust.' },
    { id: 'camp-fire', describe: 'A cooking fire at the edge of the Malian camp where the Archive projects images into the smoke.' },
    { id: 'square', describe: 'The open square beneath the Citadel: a horse market, storytellers, sherbet sellers, crowds staring at the Malian procession.' },
  ],
  sketchRegions: ['qarafa-camp', 'exchange', 'mint', 'chancery'],
  artDirection:
    'Mamluk Cairo in late summer, 1324: stone and brick, striped ablaq masonry, carved stucco, wooden mashrabiya screens, minarets with bulbous finials, the Citadel above the city. Hard bright light by day, gold lamplight by night. Crowds in Mamluk dress: emirs in coloured robes and tall caps, clerks in turbans, women in wraps. The Malian visitors in flowing white and indigo robes and turbans, with spears and banners, many camels, gold glinting in small bags and ornaments. The chancery layer is cooler and dimmer, a decade later: ink, paper and dust. Sketch regions begin as sepia drawings and resolve into colour.',

  premise: [
    { who: 'minerva', text: 'Cairo, 1324. The king of Mali, Mansa Musa, camps outside the city on his way to Mecca. His people spend gold as if it were water.' },
    { who: 'vance', text: 'And here’s my favourite fact in world history: gold fell from 25 dirhams the mithqal to 22, and stayed down for twelve years. Clean shock, clean decay. I’ve built a model on it.' },
    { who: 'vance', text: 'If the model recovers the gold shock, it can measure the plague in 1348. Canon chapter seven, nearly done. Come and admire it.' },
    { who: 'wren', text: 'Before anyone admires anything: where do the 25, the 22 and the twelve come from? Find out what the number is made of.' },
    { who: 'minerva', text: 'The Cairenes and Malians you will meet are composites. Al-ʿUmarī, who wrote the famous account, is real, and so are his words. Why did gold fall, and for how long?' },
  ],
  goals: [
    { text: 'Read Vance’s Canon draft.', done: 's-gold-vance' },
    { text: 'Find out what happened to gold during the visit.', done: 'b-gold-glut' },
    { text: 'Trace who told al-Umari what.', done: 'b-gold-chain' },
    { text: 'Learn where Mali’s gold came from.', done: 'b-gold-source' },
    { text: 'Ask what else could move the price of gold.', done: 'b-gold-ratio' },
    { text: 'Show the limits of Vance’s model.', done: 'b-gold-model' },
    { text: 'Defend your account in the seminar.', done: 'seminar' },
    { text: 'Try the method on a document you have never seen.', done: 'transfer' },
  ],
  skills: ['causation', 'sourcing', 'corroboration', 'contextualization', 'argument'],

  claims: [
    { id: 'c-gold-visit', text: 'Mansa Musa of Mali passed through Cairo in 1324 on pilgrimage to Mecca, and he and his followers spent and gave away large amounts of gold there.', status: 'consensus', sources: [LH, LEV73, SCH06] },
    { id: 'c-gold-umari', text: 'Ibn Faḍl Allāh al-ʿUmarī, a Mamluk chancery official, described the visit in his encyclopedic Masālik al-abṣār; his remark that about twelve years had passed since the visit places the Mali section around 1336–38. He died in Damascus in 1349.', status: 'strong', sources: [LH], note: 'The date of composition rests on that internal reference; scholars date the work as a whole variously.' },
    { id: 'c-gold-quote', text: 'Al-ʿUmarī wrote that the mithqal of gold had not gone below 25 dirhams before the visit but had since stayed at 22 or less, for about twelve years up to the time of writing, because of the gold the Malians brought and spent.', status: 'consensus', sources: [LH], note: 'That he wrote this is consensus; whether it is accurate is disputed. Paraphrased here: the passage’s exact wording in Hopkins’s translation was not re-checked in this build.' },
    { id: 'c-gold-informants', text: 'Musa stayed in the Qarafa district and befriended its governor, Ibn Amīr Ḥājib, who later told al-ʿUmarī about him; al-ʿUmarī also drew on merchants and others who had dealt with the Malians.', status: 'strong', sources: [LH, LEV73] },
    { id: 'c-gold-merchants', text: 'Cairo merchants told al-ʿUmarī of large profits from the Malians, such as garments sold for five dinars that were not worth one.', status: 'strong', sources: [LH], note: 'The five-dinar example is widely reproduced from translations of the passage; known here from published extracts.' },
    { id: 'c-gold-borrow', text: 'It is often reported that the Malians ran short of gold on their return journey and borrowed from Cairo merchants.', status: 'uncertain', sources: [LH], note: 'Not independently verified in this build: the report could not be checked against the translation, so whether al-ʿUmarī or another Mamluk writer is its source is not confirmed here.' },
    { id: 'c-gold-audience', text: 'Musa was reluctant to perform the prostration expected before the Mamluk sultan al-Nāṣir Muḥammad; in Hopkins’s translation he says he came “for the Pilgrimage and nothing else”.', status: 'strong', sources: [LH] },
    { id: 'c-gold-single', text: 'Al-ʿUmarī is the only Mamluk source to report a long-term fall in the value of gold after the visit; later chroniclers retell the visit without it.', status: 'strong', sources: [SCH06] },
    { id: 'c-gold-schultz', text: 'Warren Schultz argued from recorded exchange rates that a long-term disruption of Cairo’s gold market is not supportable, and that textbooks have repeated the anecdote uncritically.', status: 'disputed', sources: [SCH06] },
    { id: 'c-gold-ratio', text: 'In Mamluk Egypt gold, silver and copper coins circulated together, and their exchange rates were not fixed; changes in the supply of metal and in official issues moved them.', status: 'consensus', sources: [SCH98] },
    { id: 'c-gold-silver', text: 'Venetian and other European merchants carried silver and gold to Alexandria in the early Mamluk period, part of a flow of precious metals that affected Egyptian money.', status: 'strong', sources: [JAC18] },
    { id: 'c-gold-fields', text: 'Mali’s rulers drew wealth from gold produced in Bambuk and Bure and from the trade routes north across the Sahara, carried by Muslim Mande traders known in Arabic as Wangara.', status: 'consensus', sources: [LEV73, GOM18] },
    { id: 'c-gold-tadmekka', text: 'Clay moulds from Tadmekka (Mali) show gold being cast into standardised pieces, probably unmarked coin blanks, in the ninth to tenth centuries, for the caravan trade.', status: 'strong', sources: [NIX11] },
    { id: 'c-gold-atlas', text: 'The Catalan Atlas of c. 1375, made in Majorca, shows a crowned ruler of Mali holding a disc of gold.', status: 'consensus', sources: [{ author: 'Attributed to Abraham Cresques', work: 'Catalan Atlas', year: 1375, locator: 'Bibliothèque nationale de France' }, GOM18] },
    { id: 'c-gold-plague', text: 'The Black Death reached Egypt in 1347–48 and caused very heavy mortality in Cairo in 1348–49; estimates of the toll vary widely.', status: 'strong', sources: [DOLS] },
    { id: 'c-gold-myth', text: 'Popular claims that Musa’s spending “ruined” Egypt’s economy go well beyond the evidence, which concerns the exchange value of gold.', status: 'strong', sources: [SCH06] },
    { id: 'c-gold-takrur', text: 'Mamluk writers often called the rulers of Mali “kings of Takrur”, after an older kingdom on the Senegal river.', status: 'strong', sources: [LEV73, LH] },
    { id: 'c-gold-cast', text: 'Shams, Hajj Rashid, Sanba, Sunqur, Butrus, Umm Ali and Khalil, the money-changer’s day-book, the steward’s list, the baker’s slate, the porter’s story and Vance’s model are invented.', status: 'fiction', sources: [] },
  ],

  sources: [
    {
      id: 's-gold-vance',
      title: 'Vance’s Canon draft: the Cairo Shock',
      kind: 'data',
      authenticity: 'composite',
      creator: 'Teodor Vance (fictional)',
      date: 'The Archive, this year',
      place: 'The Archive',
      audience: 'The Council’s Canon committee',
      purpose: 'To calibrate a model of Cairo’s economy, then use it to measure the Black Death.',
      provenance: 'Left open on the Archive desk at the chancery door.',
      translation: 'Composite teaching document modelled on textbook and popular retellings of Mansa Musa’s effect on gold, the anecdote that Schultz (2006) reappraises.',
      text: 'CANON 7.2, THE CAIRO SHOCK. Inputs: gold fell 12% (25 to 22 dirhams the mithqal), lasting 12 years (al-ʿUmarī). Treat as a natural experiment in money supply. Fitted decay gives the sensitivity of Cairo prices to a monetary shock. Applied to 1348–49: plague mortality in Cairo estimated at a precise percentage, plus or minus two.',
      gives: ['k-gold-calibration'],
      claims: ['c-gold-quote', 'c-gold-plague'],
      probes: [
        { id: 'inputs', question: 'Where do the inputs come from?', answer: 'All three numbers, 25, 22 and 12, come from one passage by one writer, set down some twelve years after the visit.' },
        { id: 'prices', question: 'Is the price of the mithqal “Cairo prices”?', answer: 'No. It is an exchange rate between gold and silver. Bread, rent and wages were mostly paid in silver and copper. The model treats a ratio as a price level.' },
        { id: 'error', question: 'What is the “plus or minus two” based on?', answer: 'The model’s own arithmetic. It measures how well the curve fits the inputs, not how good the inputs are.' },
      ],
    },
    {
      id: 's-gold-umari-gifts',
      title: 'Al-ʿUmarī: “a load of gold”',
      kind: 'record',
      authenticity: 'authentic-verbatim',
      creator: 'Ibn Faḍl Allāh al-ʿUmarī',
      date: 'c. 1337–38, about the visit of 1324',
      place: 'Cairo',
      audience: 'Readers of his encyclopedia of the realms, Masālik al-abṣār',
      purpose: 'To describe the kingdoms of the world for the Mamluk court and its officials.',
      provenance: 'Masālik al-abṣār fī mamālik al-amṣār; manuscript tradition; French translation by Gaudefroy-Demombynes (1927).',
      translation: 'J. F. P. Hopkins, in N. Levtzion and J. F. P. Hopkins (eds.), Corpus of Early Arabic Sources for West African History (1981), pp. 269–273.',
      text: '“This man flooded Cairo with his benefactions. He left no court emir nor holder of a royal office without the gift of a load of gold.”',
      gives: ['k-gold-umari', 'k-gold-gifts'],
      claims: ['c-gold-visit', 'c-gold-umari'],
      probes: [
        { id: 'who', question: 'Who could tell al-ʿUmarī this?', answer: 'Emirs and office-holders who received gifts, and those around them. People remember gifts they were given, and sometimes improve them.', gives: ['k-gold-informants'] },
        { id: 'why', question: 'Why would a king give every emir gold?', answer: 'Diplomacy. A visiting ruler secured goodwill, passage and status. The gifts were policy, not mere extravagance.' },
      ],
    },
    {
      id: 's-gold-umari-price',
      title: 'Al-ʿUmarī: the price of the mithqal',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Ibn Faḍl Allāh al-ʿUmarī',
      date: 'c. 1336–38, about the years since 1324',
      place: 'Cairo',
      audience: 'Readers of Masālik al-abṣār',
      purpose: 'To show the scale of Mali’s wealth.',
      provenance: 'Masālik al-abṣār fī mamālik al-amṣār; the most quoted passage about the visit.',
      translation: 'Flagged paraphrase following the sense of J. F. P. Hopkins’s translation in N. Levtzion and J. F. P. Hopkins (eds.), Corpus of Early Arabic Sources for West African History (1981), pp. 269–273; the exact wording was not re-checked in this build, so it is not quoted.',
      text: 'Before the Malians came, al-ʿUmarī writes, the gold mithqal never went below 25 dirhams and was generally above it. From that time its value fell and it has stayed cheap: the mithqal now fetches 22 dirhams or less. So it has been, he says, for about twelve years up to the time of writing, because of the great amount of gold the Malians brought into Egypt and spent there.',
      gives: ['k-gold-25-22', 'k-gold-twelve', 'k-gold-mithqal', 'k-gold-dirham'],
      claims: ['c-gold-quote', 'c-gold-single'],
      probes: [
        { id: 'measure', question: 'What exactly does the passage measure?', answer: 'The price of a gold mithqal in silver dirhams: an exchange rate. It says nothing directly about bread, rents or wages.' },
        { id: 'numbers', question: 'How precise are 25, 22 and twelve?', answer: 'Round figures, hedged by the author himself: generally above 25, 22 or less, about twelve years. They are a memory of a trend, not a series of recorded rates.' },
        { id: 'cause', question: 'Who decides that Malian gold was the cause?', answer: 'Al-ʿUmarī does, a decade and more on. He reports the cause his informants gave him; he does not show that nothing else moved the rate.' },
      ],
    },
    {
      id: 's-gold-umari-merchants',
      title: 'Al-ʿUmarī: what the merchants said',
      kind: 'testimony',
      authenticity: 'authentic-paraphrase',
      creator: 'Ibn Faḍl Allāh al-ʿUmarī, reporting Cairo merchants',
      date: 'c. 1337–38',
      place: 'Cairo',
      provenance: 'Masālik al-abṣār; known here through published extracts and summaries of Hopkins’s translation.',
      translation: 'Flagged paraphrase of passages in Hopkins’s translation (Levtzion and Hopkins 1981) as reported in published extracts and summaries; not a quotation. The borrowing detail is widely repeated but was not verified against the translation in this build.',
      text: 'Merchants of Cairo told al-ʿUmarī how much they made from the Malians: one might buy a shirt, a cloak or a robe for five dinars when it was not worth one. It is often reported, too, that on the way home the Malians ran short and borrowed from Cairo merchants; that detail could not be checked against the translation.',
      gives: ['k-gold-informants', 'k-gold-borrowing'],
      claims: ['c-gold-merchants', 'c-gold-borrow', 'c-gold-informants'],
      probes: [
        { id: 'boast', question: 'What did these informants have reason to remember?', answer: 'Their own cleverness. Merchants boasting of fleecing foreigners tell a good story; the story enlarges the visitors’ gold and their naivety.' },
        { id: 'borrow', question: 'What would the borrowing do to the story of endless gold?', answer: 'If the report holds, it shows the gold was finite, and spent quickly. A flood that runs dry within months is harder to stretch over twelve years. Check where the report comes from before you lean on it.' },
      ],
    },
    {
      id: 's-gold-umari-audience',
      title: 'Al-ʿUmarī: the king before the sultan',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Ibn Faḍl Allāh al-ʿUmarī',
      date: 'c. 1337–38',
      place: 'Cairo',
      provenance: 'Masālik al-abṣār; informants included Ibn Amīr Ḥājib, governor of the district where Musa stayed.',
      translation: 'Flagged paraphrase of Hopkins’s translation (Levtzion and Hopkins 1981); the words in quotation marks are Hopkins’s.',
      text: 'Pressed to go up to the Citadel and prostrate himself before the sultan al-Nāṣir Muḥammad, Musa hesitated, saying he had come “for the Pilgrimage and nothing else”, before agreeing to the audience. The governor of the Qarafa, Ibn Amīr Ḥājib, befriended him and asked about his kingdom, and later passed on what he learned to al-ʿUmarī.',
      claims: ['c-gold-audience', 'c-gold-informants'],
      probes: [
        { id: 'chain', question: 'How many hands did this pass through?', answer: 'Musa, perhaps an interpreter, the governor, his memory over a decade, al-ʿUmarī’s pen. Each link is reasonable; together they are a long rope.' },
      ],
    },
    {
      id: 's-gold-ledger',
      title: 'Shams’s day-book',
      kind: 'data',
      authenticity: 'composite',
      creator: 'Shams, money-changer (composite)',
      date: 'Summer and autumn, 1324',
      place: 'Cairo, the money-changers’ row',
      purpose: 'To track the rate at which he buys gold and sells silver.',
      provenance: 'Kept in his shop; it ends when the caravan leaves.',
      translation: 'Composite teaching document modelled on the exchange rates reported in Mamluk sources and discussed by Schultz (1998).',
      text: 'Before the Malians: mithqal 25 and a little more. First week of the camp: 25. Second: 24, every porter in Cairo selling gold dust. Third: 23. At the height: 22, and I will not buy unassayed dust at all. The caravan leaves for the Hijaz: [the entries stop].',
      gives: ['k-gold-visit', 'k-gold-dust', 'k-gold-exchange'],
      probes: [
        { id: 'after', question: 'What happens after the caravan leaves?', answer: 'The day-book does not say. It records the fall during the visit, which matches al-ʿUmarī; it cannot tell you how long the low rate lasted.' },
        { id: 'invented', question: 'Can a composite day-book prove anything about 1324?', answer: 'No. It models what a money-changer would have seen if al-ʿUmarī is right about the visit. Real proof would need real recorded rates, which is what Schultz went looking for.' },
      ],
    },
    {
      id: 's-gold-gifts',
      title: 'The steward’s list',
      kind: 'record',
      authenticity: 'composite',
      creator: 'Sunqur, steward in the household of the host emir (composite)',
      date: '1324',
      place: 'Cairo',
      purpose: 'To record gifts received and given in the course of hospitality.',
      provenance: 'The household’s accounts, kept by the steward.',
      translation: 'Composite teaching document modelled on gift-giving between rulers described in Mamluk sources and in al-ʿUmarī (Levtzion and Hopkins 1981).',
      text: 'Received from the king of Takrur for our master: gold, a load. For the household: gold dust, in bags. Given in return: robes of honour, horses, provisions for the camp. Note: the king asked for camels and stores for the road, paid in gold.',
      claims: ['c-gold-visit', 'c-gold-takrur'],
      probes: [
        { id: 'takrur', question: 'Why does it say “king of Takrur”?', answer: 'Cairenes often called West African kings “of Takrur”, after an older kingdom on the Senegal river. Outsiders’ names travel further than insiders’ corrections.' },
      ],
    },
    {
      id: 's-gold-porter',
      title: 'The porter’s gold dust',
      kind: 'testimony',
      authenticity: 'composite',
      creator: 'Umm Ali’s nephew, a porter at the Malian camp (composite)',
      date: '1324',
      place: 'Cairo',
      provenance: 'Told to you at the bakery.',
      translation: 'Composite teaching document modelled on al-ʿUmarī’s report that Cairenes profited from the Malians in buying, selling and exchange (Levtzion and Hopkins 1981).',
      text: 'They paid me in gold dust for carrying water. A pinch in a twist of cloth! I ran to the money-changers. Everyone was running to the money-changers. By the time I got there, Shams gave me half what I hoped. Still, more than I make in a month.',
      probes: [
        { id: 'short', question: 'What does his story show, and not show?', answer: 'Many sellers of gold at once, in a short time: the market for gold in silver was swamped. It says nothing about next year.' },
      ],
    },
    {
      id: 's-gold-bread',
      title: 'The baker’s slate',
      kind: 'data',
      authenticity: 'composite',
      creator: 'Umm Ali, baker (composite)',
      date: '1324',
      place: 'Cairo',
      purpose: 'To show the day’s bread price in copper.',
      provenance: 'Chalked by the oven door.',
      translation: 'Composite teaching document modelled on bread prices in copper coin reported in Mamluk chronicles and discussed by Schultz (1998).',
      text: 'Loaves, in copper: same as last month. Same as the month before. Ask the Nile, not me: if the flood is poor, bread goes up; if the flood is good, it stays. Gold? Never held a dinar.',
      gives: ['k-gold-copper-price'],
      claims: ['c-gold-ratio'],
      probes: [
        { id: 'inflation', question: 'Does a falling gold price mean rising prices for everyone?', answer: 'Not necessarily. Most people bought bread in copper and silver. Cheap gold helped those who paid in gold and hurt those who were paid in it; bread followed the river.' },
      ],
    },
    {
      id: 's-gold-catalan',
      title: 'The Catalan Atlas: the king with a golden disc',
      kind: 'map',
      authenticity: 'object',
      creator: 'A Majorcan workshop, attributed to Abraham Cresques',
      date: 'c. 1375',
      place: 'Majorca',
      provenance: 'Bibliothèque nationale de France, Paris.',
      text: 'On a sheet of the world map, south of the Atlas mountains, a crowned ruler sits enthroned, holding up a disc of gold. The legend names him lord of the land of Mali. Fifty years after the pilgrimage, Mediterranean mapmakers still pictured Mali as gold.',
      claims: ['c-gold-atlas'],
      probes: [
        { id: 'knew', question: 'What did the mapmakers know?', answer: 'What traders told them in North African and Mediterranean ports. The map shows Mali’s reputation in Europe, not its accounts.' },
      ],
    },
    {
      id: 's-gold-tadmekka',
      title: 'Coin moulds from Tadmekka',
      kind: 'object',
      authenticity: 'scholarship',
      creator: 'Archaeologists at Essouk-Tadmekka, Mali (Nixon, Rehren and Guerra)',
      date: 'Objects of the 9th–10th centuries; published 2011',
      place: 'Tadmekka, in the Sahel of Mali',
      provenance: 'Excavated finds published in Antiquity (2011).',
      text: 'Small clay moulds with traces of gold, from a Saharan trading town, used to cast gold into standard pieces, probably unmarked coin blanks for the caravan trade, three centuries before Musa.',
      gives: ['k-gold-wangara'],
      claims: ['c-gold-tadmekka'],
      probes: [
        { id: 'meaning', question: 'What do they tell us about 1324?', answer: 'Not about 1324 directly. They show that West African gold had moved north in standard units for centuries: Musa’s gold came from an old system, not a sudden windfall.' },
      ],
    },
    {
      id: 's-gold-levtzion',
      title: 'Levtzion: the gold of Mali',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Nehemia Levtzion',
      date: '1973; Corpus 1981',
      place: 'London; Cambridge',
      provenance: 'Ancient Ghana and Mali (1973); with J. F. P. Hopkins, Corpus of Early Arabic Sources for West African History (1981).',
      text: 'Levtzion reconstructed Mali from Arabic writers and oral tradition. Its rulers drew wealth from gold produced in Bambuk and Bure and from the trade carried north by Muslim Mande merchants, the Wangara. With Hopkins he put the Arabic sources, al-ʿUmarī among them, into English.',
      gives: ['k-gold-bambuk', 'k-gold-wangara'],
      claims: ['c-gold-fields'],
      probes: [
        { id: 'outsiders', question: 'Whose view do the Arabic sources give?', answer: 'Mostly outsiders’: officials and travellers in Cairo or North Africa, writing for their own readers. Mali’s own memory survives mainly in oral tradition written down much later.' },
      ],
    },
    {
      id: 's-gold-schultz',
      title: 'Schultz: the anecdote reappraised',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Warren C. Schultz',
      date: '2006',
      place: 'Wiesbaden',
      provenance: '“Mansa Musa’s Gold in Mamluk Cairo: A Reappraisal of a World Civilizations Anecdote”, in a volume in honour of John E. Woods (2006).',
      text: 'Schultz, a historian of Mamluk money, noticed that the famous long slump rests on al-ʿUmarī alone; other Mamluk writers retell the visit without it. Checking exchange rates recorded in the sources, he argued that a long-term disruption is not supportable, and that textbooks had turned one sentence into a fact.',
      gives: ['k-gold-schultz'],
      claims: ['c-gold-schultz', 'c-gold-single'],
      probes: [
        { id: 'deny', question: 'Does Schultz deny that gold fell?', answer: 'No. The visit and the spending are not in dispute, nor a fall in gold’s value against silver. What he doubts is the length and the size of the effect.' },
      ],
    },
    {
      id: 's-gold-jacoby',
      title: 'Jacoby: silver from Venice',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'David Jacoby',
      date: '2018',
      place: 'Chicago',
      provenance: '“Between Venice and Alexandria: Trade and the Movement of Precious Metals in the Early Mamluk Period”, Mamlūk Studies Review 21 (2018).',
      text: 'Jacoby traced how Venetian merchants carried silver and gold to Alexandria in the early Mamluk period, buying spices and other goods. Egypt’s supply of each metal depended partly on these flows, and on what the mint did with them.',
      gives: ['k-gold-silver'],
      claims: ['c-gold-silver', 'c-gold-ratio'],
      probes: [
        { id: 'ratio', question: 'Why does silver matter to a story about gold?', answer: 'Because the mithqal was priced in silver dirhams. More silver, or less, moves the price of gold with no change in gold at all.' },
      ],
    },
  ],

  clues: [
    { id: 'k-gold-umari', label: 'al-Umari', category: 'person' },
    { id: 'k-gold-informants', label: 'an emir and merchants who had dealt with the Malians', category: 'person' },
    { id: 'k-gold-wangara', label: 'Wangara traders', category: 'person' },
    { id: 'k-gold-schultz', label: 'Warren Schultz', category: 'person' },
    { id: 'k-gold-bambuk', label: 'the gold fields of Bambuk and Bure', category: 'place' },
    { id: 'k-gold-exchange', label: 'the money-changers’ row', category: 'place' },
    { id: 'k-gold-visit', label: 'the months of the visit', category: 'time' },
    { id: 'k-gold-twelve', label: 'about twelve years', category: 'time' },
    { id: 'k-gold-mithqal', label: 'the gold mithqal', category: 'thing' },
    { id: 'k-gold-dirham', label: 'silver dirhams', category: 'thing' },
    { id: 'k-gold-dust', label: 'gold dust', category: 'thing' },
    { id: 'k-gold-calibration', label: 'Vance’s calibration', category: 'thing' },
    { id: 'k-gold-gifts', label: 'gifts to every emir', category: 'action' },
    { id: 'k-gold-borrowing', label: 'borrowing on the way home', category: 'action' },
    { id: 'k-gold-25-22', label: '25 down to 22 dirhams', category: 'quantity' },
    { id: 'k-gold-copper-price', label: 'bread priced in copper', category: 'quantity' },
    { id: 'k-gold-glut', label: 'a sudden glut of gold', category: 'cause' },
    { id: 'k-gold-silver', label: 'changes in the supply of silver', category: 'cause' },
  ],

  characters: [
    {
      id: 'p-gold-shams',
      name: 'Shams the money-changer',
      role: 'Money-changer on the exchange row',
      composite: true,
      look: { skin: '#b07a50', robe: '#2e4a5a', trim: '#d0b050', hair: '#2a1a12', hat: 'turban', prop: 'none' },
      anchor: 'exchange',
      brief: 'Forties, quick, shrewd, honest within the trade’s margins. Buys gold dust and unminted gold from the Malians and from everyone they paid, sells silver dirhams. Watched the rate fall week by week during the visit and profited. Knows rates move with silver, the mint and the season too. Will not speculate about years he has not lived; withholds that half the gold dust he sees is impure until shown the porter’s story.',
      greeting: [
        { who: 'p-gold-shams', text: 'Gold, silver, copper, advice: I exchange them all. The advice is free and worth exactly that. What are you selling?' },
      ],
      topics: [
        { id: 'rate', label: 'The rate this summer', lines: [
          { who: 'p-gold-shams', text: 'Before the Malians came, 25 dirhams the mithqal and a bit. Now? Every water-carrier in Cairo has a pinch of gold dust and wants silver for it. I buy at 22 and complain loudly to keep up appearances.' },
          { who: 'p-gold-shams', text: 'Here, my day-book. Read it and weep, or read it and buy gold. I recommend the second.' },
        ], gives: ['s-gold-ledger'] },
        { id: 'future', label: 'Will gold stay cheap?', lines: [
          { who: 'p-gold-shams', text: 'Ask me in a year. When the caravan leaves, gold stops pouring in. Then the price depends on silver, the mint, the Franks’ ships, the Nile, and whether the sultan needs money for a war. I am a money-changer, not an astrologer.' },
        ], gives: ['k-gold-silver'] },
      ],
      present: [
        { source: 's-gold-umari-price', lines: [
          { who: 'p-gold-shams', text: 'Twelve years? Someone wrote that? Then someone was not standing in my shop. Twelve years is a long time for one caravan to hold down a price.' },
          { who: 'wren', text: 'He cannot know the future either. But notice what he doubts: not the fall, the length.' },
        ] },
        { source: 's-gold-porter', lines: [
          { who: 'p-gold-shams', text: 'Your porter thinks I cheated him. Half that dust was sand and copper filings. I assay or I starve. Some of the “gold flood” was mud.' },
        ] },
        { source: 's-gold-vance', lines: [
          { who: 'p-gold-shams', text: 'He uses my rate as the price of everything? Bread is not priced in gold, my friend. Your scholar should buy a loaf.' },
        ] },
      ],
      shrug: 'I cannot weigh that. Bring me metal.',
      barks: ['Gold, silver, copper, advice.'],
    },
    {
      id: 'p-gold-rashid',
      name: 'Hajj Rashid',
      role: 'Cloth merchant in the bazaar',
      composite: true,
      look: { skin: '#a8724a', robe: '#7a2a3a', trim: '#e0c060', hair: '#4a4a4a', hat: 'turban', prop: 'none', elder: true },
      anchor: 'bazaar',
      brief: 'Sixties, genial braggart, the kind of merchant who told al-Umari’s generation about fleecing the Malians. Exaggerates every profit. Sold robes at absurd prices to some visitors and is telling the story already, improved. Withholds that most Malian buyers bargained hard and that he sold on credit until shown the merchants’ testimony.',
      greeting: [
        { who: 'p-gold-rashid', text: 'Welcome, welcome! Silk from Damascus, linen from the Delta, brocade fit for a king. I have sold to a king this very week. Well, to his people. Well, to one of his cooks.' },
      ],
      topics: [
        { id: 'profits', label: 'Your Malian customers', lines: [
          { who: 'p-gold-rashid', text: 'A shirt worth one dinar, I sold for five! They pay in gold as if it grows on their camels. By next year the story will be a cloak for ten. By the year after, a sleeve.' },
          { who: 'vance', text: 'That’s an informant. That’s exactly the kind of man al-Umari talked to. Oh no.' },
        ], gives: ['k-gold-informants'] },
      ],
      present: [
        { source: 's-gold-umari-merchants', lines: [
          { who: 'p-gold-rashid', text: '“Five dinars for a shirt not worth one.” Ha! That is my story! Or my cousin’s. Every merchant in this bazaar is telling it.' },
          { who: 'p-gold-rashid', text: 'Between us? Most of them haggled like Cairenes. A few greenhorns overpaid. I sold the rest on credit. But who remembers the dull sales?' },
        ] },
        { source: 's-gold-umari-gifts', lines: [
          { who: 'p-gold-rashid', text: 'A load of gold to every emir? I am not an emir. The emirs got loads; the bazaar got stories. Stories are cheaper to carry.' },
        ] },
      ],
      shrug: 'Fascinating. Would you like it in silk?',
      barks: ['Fit for a king!', 'Five dinars, I tell you!'],
    },
    {
      id: 'p-gold-sanba',
      name: 'Sanba',
      role: 'Wangara trader travelling with the Malian caravan',
      composite: true,
      look: { skin: '#4a2e1e', robe: '#e8e4d8', trim: '#2a3a6a', hair: '#1a1a1a', hat: 'turban', prop: 'staff' },
      anchor: 'qarafa-camp',
      brief: 'Forties, a Muslim Mande-speaking trader from the Niger, one of the merchants who travel with the pilgrimage. Proud, dry, observant, irritated by Cairo’s prices and condescension. Knows the gold comes from fields to the south-west, Bambuk and Bure, worked by local people and traded north by men like him over generations. Knows the caravan’s gold is finite and already running low; reveals the borrowing only when shown the day-book.',
      greeting: [
        { who: 'p-gold-sanba', text: 'Peace be upon you. You are not selling me a shirt? Then sit. In Cairo that makes you rare.' },
      ],
      topics: [
        { id: 'source', label: 'Where the gold comes from', lines: [
          { who: 'p-gold-sanba', text: 'Not from the mansa’s sleeve. From fields far to the south-west, Bambuk, Bure, where the people who dig it have dug it for longer than anyone remembers. Traders like me carry it north. My grandfather did. His grandfather did.' },
          { who: 'minerva', text: 'Scholars agree. Mali’s gold came from an old system of production and trade, not a sudden windfall. Here is the standard account.' },
        ], gives: ['k-gold-bambuk', 's-gold-levtzion'] },
        { id: 'pilgrimage', label: 'The pilgrimage', lines: [
          { who: 'p-gold-sanba', text: 'The mansa goes to Mecca as a Muslim king. He gives as a king gives. You Cairenes count the gold. We came for God, and to be seen coming for God.' },
        ] },
      ],
      present: [
        { source: 's-gold-ledger', lines: [
          { who: 'p-gold-sanba', text: 'Twenty-two. So you noticed. We noticed too: every day our gold buys less. Already some of the officers are asking Cairo merchants for loans for the road home.' },
          { who: 'p-gold-sanba', text: 'Write that in your books also. The gold is not a river. It is a well, and we have been drinking from it in the sun.' },
        ], gives: ['k-gold-borrowing'] },
        { source: 's-gold-gifts', lines: [
          { who: 'p-gold-sanba', text: '“King of Takrur.” Takrur! Tell your steward the name of our country is Mali. Cairo is very old and very sure of itself.' },
        ] },
        { source: 's-gold-catalan', lines: [
          { who: 'p-gold-sanba', text: 'A king holding a golden ball. Is that how they will remember us? Not the scholars of our cities, not the roads, only the gold? Then the gold has done its work too well.' },
        ] },
      ],
      shrug: 'That is a Cairo matter. Ask a Cairene; they enjoy answering.',
      barks: ['The gold is a well, not a river.'],
    },
    {
      id: 'p-gold-sunqur',
      name: 'Sunqur the steward',
      role: 'Steward in the household of the emir who hosts the Malian king',
      composite: true,
      look: { skin: '#c8a07a', robe: '#3a5a3a', trim: '#c0a040', hair: '#6a4a2a', hat: 'cap', prop: 'tablet' },
      anchor: 'citadel-view',
      brief: 'Thirties, a mamluk-household steward, proud of his master and of protocol. Keeps the household’s list of gifts received and given. Tells the story of the king’s reluctance to prostrate before the sultan with relish. Knows his master, the governor of the district, has befriended the king and asks him questions; does not know that this will make his master a famous informant.',
      greeting: [
        { who: 'p-gold-sunqur', text: 'You stand on the terrace of the most hospitable household in Cairo. My master hosts a king. You may admire the view, briefly.' },
      ],
      topics: [
        { id: 'gifts', label: 'Gifts', lines: [
          { who: 'p-gold-sunqur', text: 'A load of gold for my master, bags for the household, and we gave robes, horses and provisions in return. Hospitality is a ledger with two columns.' },
        ], gives: ['s-gold-gifts'] },
        { id: 'audience', label: 'The audience with the sultan', lines: [
          { who: 'p-gold-sunqur', text: 'The king would not prostrate himself before the sultan at first. He said he had come for the pilgrimage and nothing else. In the end he went up to the Citadel. My master talked of nothing else for a week.' },
          { who: 'minerva', text: 'That story reached al-Umari through this very household. Here is how he tells it.' },
        ], gives: ['s-gold-umari-audience'] },
      ],
      present: [
        { source: 's-gold-umari-gifts', lines: [
          { who: 'p-gold-sunqur', text: '“No court emir without a load of gold.” Well, every emir who mattered. I would not count the minor ones. Nobody counts the minor ones.' },
        ] },
        { source: 's-gold-vance', lines: [
          { who: 'p-gold-sunqur', text: 'A model of the whole city from my master’s dinner gossip? Your scholar flatters my master. I shall tell him.' },
        ] },
      ],
      shrug: 'That is beneath the notice of this household.',
      barks: ['Hospitality is a ledger.'],
    },
    {
      id: 'p-gold-butrus',
      name: 'Butrus the assayer',
      role: 'Coptic clerk and assayer at the mint',
      composite: true,
      look: { skin: '#a87850', robe: '#2a2a3a', trim: '#4a6a9a', hair: '#3a3a3a', hat: 'turban', prop: 'scroll', elder: true },
      anchor: 'mint',
      brief: 'Fifties, a Christian clerk at the mint; dry, exact, faintly amused by everyone who talks about money without weighing it. Explains that the mithqal is priced in silver, that silver comes and goes with Frankish ships at Alexandria and with the mint’s own policy, and that a ratio can move from either end.',
      greeting: [
        { who: 'p-gold-butrus', text: 'Do not touch the dies. Do not breathe on the scales. Otherwise, welcome to the only honest place in Cairo: here, metal is weighed, not described.' },
      ],
      topics: [
        { id: 'ratio', label: 'Gold against silver', lines: [
          { who: 'p-gold-butrus', text: 'People say “gold is cheap”. Cheap against what? Against silver. A ratio has two ends. Pour in gold, gold falls. Lose silver, gold rises. Gain silver, gold falls again, and no Malian in sight.' },
          { who: 'p-gold-butrus', text: 'Silver comes from the Franks’ ships at Alexandria, and leaves with them too. The mint changes the dirham when the sultan needs it changed. Any of these moves your famous mithqal.' },
          { who: 'minerva', text: 'A historian has traced those silver flows between Venice and Alexandria. Here is his work.' },
        ], gives: ['k-gold-silver', 's-gold-jacoby'] },
      ],
      present: [
        { source: 's-gold-umari-price', lines: [
          { who: 'p-gold-butrus', text: 'A secretary of the chancery explaining twelve years of exchange with one caravan. Secretaries love a single cause. It fits so neatly in a sentence.' },
        ] },
        { source: 's-gold-bread', lines: [
          { who: 'p-gold-butrus', text: 'Exactly. Bread is copper and the Nile. Gold is for emirs, dowries and big merchants. A fall in gold is news in the Citadel, not in the bakery.' },
        ] },
        { source: 's-gold-vance', lines: [
          { who: 'p-gold-butrus', text: 'He measures the plague with a ruler made of one sentence? I would not assay a ring that way.' },
        ] },
      ],
      shrug: 'It has no weight. I cannot help you.',
      barks: ['Weighed, not described.'],
    },
    {
      id: 'p-gold-ummali',
      name: 'Umm Ali',
      role: 'Baker',
      composite: true,
      look: { skin: '#9a6a40', robe: '#6a5a4a', trim: '#c0b0a0', hair: '#3a2a1a', hat: 'scarf', prop: 'basket' },
      anchor: 'bakery',
      brief: 'Forties, a neighbourhood baker, quick-tongued and warm. Sells bread for copper; her prices follow the Nile flood and the price of wheat, not gold. Her nephew carried water at the Malian camp and was paid in gold dust, which he sold too cheap. Has never held a dinar and finds the whole fuss funny.',
      greeting: [
        { who: 'p-gold-ummali', text: 'Bread’s hot, mind your fingers. You look like someone who has been talking about gold all day. Eat something. Gold is very bad for the stomach.' },
      ],
      topics: [
        { id: 'bread', label: 'The price of bread', lines: [
          { who: 'p-gold-ummali', text: 'Same as last month, in copper. The king of Mali could pave the Citadel in gold and my loaves would not care. Ask the Nile; the Nile sets my prices.' },
        ], gives: ['s-gold-bread'] },
        { id: 'nephew', label: 'Your nephew', lines: [
          { who: 'p-gold-ummali', text: 'My sister’s boy carried water for the Malians and they paid him in gold dust. He came home dancing. Then he went to the money-changers, and came home walking.' },
        ], gives: ['s-gold-porter'] },
      ],
      present: [
        { source: 's-gold-vance', lines: [
          { who: 'p-gold-ummali', text: 'Twelve per cent? On what? Not on my bread. Your clever friend should spend a day here. He can knead.' },
        ] },
        { source: 's-gold-umari-price', lines: [
          { who: 'p-gold-ummali', text: 'Gold cheap for twelve years. Good for people who have gold. I will tell my oven; it will be thrilled.' },
        ] },
      ],
      shrug: 'Never mind that. Have some bread.',
      barks: ['Gold is bad for the stomach.'],
    },
    {
      id: 'p-gold-khalil',
      name: 'Khalil the clerk',
      role: 'Young clerk of the chancery, c. 1337',
      composite: true,
      look: { skin: '#b8885e', robe: '#4a4a6a', trim: '#a0a0b0', hair: '#1a1a1a', hat: 'turban', prop: 'quill' },
      anchor: 'chancery',
      brief: 'Twenty, a copyist in the chancery in the later layer of the reconstruction, some twelve years after the visit. Admires al-Umari and is copying the Mali section. Knows the account was written years later, from what the governor and merchants told him. Eager, earnest, a little star-struck.',
      greeting: [
        { who: 'p-gold-khalil', text: 'Quiet, please, I am copying. It is the most marvellous thing: a whole chapter on the kingdom of Mali, by my master’s colleague. Everyone in Cairo remembers the gold.' },
      ],
      topics: [
        { id: 'writing', label: 'How the chapter was written', lines: [
          { who: 'p-gold-khalil', text: 'He wrote it years after the visit, from what people told him: the governor of the Qarafa, who hosted the king, and merchants who had traded with the Malians.' },
          { who: 'p-gold-khalil', text: 'Twelve years on, they still talk about it. Every year the robes get dearer and the gold heavier. It is a wonderful story.' },
          { who: 'wren', text: '“Every year the robes get dearer.” Write that on the inside of your eyelids.' },
        ], gives: ['k-gold-informants', 'k-gold-twelve'] },
        { id: 'scholar', label: 'Modern doubts', requires: ['b-gold-glut'], lines: [
          { who: 'minerva', text: 'Khalil cannot know this, but you may. A modern historian of Mamluk money checked the famous sentence against recorded exchange rates.' },
        ], gives: ['s-gold-schultz'] },
      ],
      present: [
        { source: 's-gold-umari-price', lines: [
          { who: 'p-gold-khalil', text: 'About twelve years, up to now. Yes, that is the very page. Up to now: that means now, while I am copying it.' },
        ] },
        { source: 's-gold-umari-merchants', lines: [
          { who: 'p-gold-khalil', text: 'The merchants told him that. They tell me too, if I buy anything. They are very proud of it.' },
        ] },
      ],
      shrug: 'That is not in the chapter. I only copy what is in the chapter.',
      barks: ['Quiet, I am copying.'],
    },
  ],

  hotspots: [
    { anchor: 'archive-door', label: 'Vance’s draft on the Archive desk', lines: [
      { who: 'narrator', text: 'A neat draft held down by a cup of cold coffee. Graphs, a curve, a number with a plus-or-minus.' },
      { who: 'vance', text: 'Go on. Find the hole. There isn’t one. Well, there might be one. Find it anyway.' },
    ], gives: ['s-gold-vance'] },
    { anchor: 'caravan-gate', label: 'The caravan musters', lines: [
      { who: 'narrator', text: 'Camels are loaded for the Hijaz. A Malian officer counts bags of gold dust twice, frowns, counts again.' },
    ], gives: ['k-gold-visit'] },
    { anchor: 'square', label: 'Crowds below the Citadel', lines: [
      { who: 'narrator', text: 'A storyteller has already turned the visit into an epic: the king’s camels carry mountains of gold, and the gold turns to sand at night. The crowd loves the second part.' },
    ], gives: ['k-gold-glut'] },
    { anchor: 'river-quay', label: 'Grain boats at the quay', lines: [
      { who: 'narrator', text: 'Wheat comes down the river from Upper Egypt. A customs clerk says this year’s flood was fair, so bread will hold.' },
      { who: 'minerva', text: 'Egypt’s cost of living followed the Nile and the harvest far more than the price of gold.' },
    ] },
    { anchor: 'khan', label: 'A sealed bale from Alexandria', lines: [
      { who: 'narrator', text: 'Under the arcade, a bale marked by a Venetian merchant: pepper bought in Alexandria, paid for, the porter says, in Frankish silver.' },
    ], gives: ['k-gold-silver'] },
    { anchor: 'copy-desk', label: 'The fair copy of the Mali chapter', requires: ['k-gold-informants'], lines: [
      { who: 'narrator', text: 'On a desk, a fair copy open at a famous passage. A line of red ink marks the place where the price of the mithqal is discussed.' },
    ], gives: ['s-gold-umari-price', 's-gold-umari-merchants'] },
    { anchor: 'assay-stone', label: 'Gold dust on the scales', lines: [
      { who: 'narrator', text: 'A twist of cloth opened on a touchstone: gold dust, some of it bright, some suspiciously dull. The money-changer rubs, squints, and quotes a low price.' },
    ], gives: ['s-gold-umari-gifts', 'k-gold-dust'] },
    { anchor: 'camp-fire', label: 'An atlas page in the Archive’s lamp', lines: [
      { who: 'narrator', text: 'The Archive projects two images over the camp: a Majorcan map of the 1370s, and a handful of clay moulds from the Sahara, centuries older.' },
      { who: 'minerva', text: 'One shows Mali’s fame in Europe; the other shows how old its gold trade was. Neither was made by Malians for Malians.' },
    ], gives: ['s-gold-catalan', 's-gold-tadmekka'] },
  ],

  hypotheses: [
    { id: 'h-gold-glut', statement: 'A sudden flood of gold during the visit lowered its price in silver.' },
    { id: 'h-gold-decade', statement: 'Musa’s gold kept gold cheap in Cairo for about twelve years, as al-Umari says.', heldBy: 'vance' },
    { id: 'h-gold-ruin', statement: 'Musa’s spending set off runaway inflation that wrecked Egypt’s economy for years.' },
    { id: 'h-gold-silver', statement: 'In the years after the visit, changes in silver and in the mint moved the gold–silver rate at least as much as Malian gold did.' },
  ],

  relations: [
    { a: 's-gold-umari-price', b: 'h-gold-decade', type: 'supports', why: 'Al-Umari says gold stayed at 22 or less for about twelve years because of the Malians’ gold.' },
    { a: 's-gold-umari-price', b: 'h-gold-glut', type: 'supports', why: 'He reports gold falling from at least 25 dirhams the mithqal once the Malians arrived.' },
    { a: 's-gold-umari-gifts', b: 'h-gold-glut', type: 'supports', why: 'Gifts of gold to every emir and office-holder put a great deal of gold into Cairo at once.' },
    { a: 's-gold-ledger', b: 's-gold-umari-price', type: 'corroborates', why: 'The money-changer’s week-by-week fall during the visit matches al-Umari’s account of the drop, though not his account of its length.' },
    { a: 's-gold-porter', b: 's-gold-ledger', type: 'corroborates', why: 'A porter paid in gold dust found every seller rushing to the exchange at once: the glut, seen from the street.' },
    { a: 's-gold-gifts', b: 's-gold-umari-gifts', type: 'corroborates', why: 'The host household records a load of gold received, as al-Umari says every emir received.' },
    { a: 's-gold-umari-merchants', b: 's-gold-umari-price', type: 'explains', why: 'Al-Umari’s information came from merchants and officials who profited from the visit and told the story for years, improving it.' },
    { a: 's-gold-umari-audience', b: 's-gold-umari-gifts', type: 'explains', why: 'The gifts were part of a ruler’s diplomacy in a delicate visit, not mere extravagance.' },
    { a: 's-gold-umari-merchants', b: 'h-gold-glut', type: 'supports', why: 'Cairenes sold dear and took gold in payment, adding to the gold seeking silver in the market.' },
    { a: 's-gold-schultz', b: 's-gold-umari-price', type: 'contradicts', why: 'Exchange rates recorded in other sources do not show the long slump al-Umari describes.' },
    { a: 's-gold-schultz', b: 'h-gold-decade', type: 'undermines', why: 'The twelve years rests on al-Umari alone, and other evidence does not support a lasting disruption.' },
    { a: 's-gold-jacoby', b: 'h-gold-silver', type: 'supports', why: 'Silver and gold flowed between Venice and Alexandria in these decades, so Egypt’s silver supply could change the rate independently of Mali.' },
    { a: 's-gold-bread', b: 'h-gold-ruin', type: 'undermines', why: 'Everyday prices in copper followed the Nile, not gold. A fall in gold’s exchange value is not general inflation.' },
    { a: 's-gold-vance', b: 'h-gold-decade', type: 'supports', why: 'Vance’s model takes the twelve-year slump as a measured fact and fits a curve to it.' },
    { a: 's-gold-vance', b: 'h-gold-ruin', type: 'supports', why: 'The model treats the gold–silver rate as the price level of the whole city, the same move the “ruined economy” myth makes.' },
    { a: 's-gold-levtzion', b: 's-gold-catalan', type: 'explains', why: 'The map’s golden king reflects what Mediterranean traders knew of Mali: its gold, drawn from Bambuk and Bure and carried north.' },
    { a: 's-gold-tadmekka', b: 's-gold-levtzion', type: 'corroborates', why: 'Gold was being cast into standard units in the Sahel centuries before Musa: an old system, as Levtzion describes.' },
  ],

  breakthroughs: [
    {
      id: 'b-gold-glut',
      title: 'A glut in the money-changers’ row',
      text: 'During the visit, gifts and purchases put a sudden mass of gold, much of it dust of uneven purity, into a market that priced it in silver. Gold fell. That much is well supported.',
      when: ['s-gold-ledger|s-gold-umari-price|corroborates', 's-gold-porter|s-gold-ledger|corroborates'],
      resolves: ['exchange'],
    },
    {
      id: 'b-gold-chain',
      title: 'One chain of memory',
      text: 'The 25, the 22 and the twelve years all come from al-Umari, writing in the chancery some twelve years later, from what an emir and boastful merchants told him.',
      when: ['s-gold-umari-merchants|s-gold-umari-price|explains', 'k-gold-informants'],
      resolves: ['chancery'],
    },
    {
      id: 'b-gold-source',
      title: 'An old river of gold',
      text: 'Musa’s gold came from fields in Bambuk and Bure and a trade carried north for centuries, not from a windfall. Cairo saw a few months of it; Mediterranean mapmakers remembered it for generations.',
      when: ['s-gold-levtzion|s-gold-catalan|explains', 's-gold-tadmekka|s-gold-levtzion|corroborates'],
      resolves: ['qarafa-camp'],
    },
    {
      id: 'b-gold-ratio',
      title: 'A ratio has two ends',
      text: 'The mithqal was priced in silver. Silver flows, the mint and the market could move the rate for years without any Malian gold. A modern check of recorded rates finds no long slump.',
      when: ['s-gold-jacoby|h-gold-silver|supports', 's-gold-schultz|s-gold-umari-price|contradicts'],
      resolves: ['mint'],
    },
    {
      id: 'b-gold-model',
      title: 'What the number is made of',
      text: 'Vance’s calibration rests on one remembered sentence about an exchange rate. A model cannot be firmer than its inputs, and this one cannot measure a plague.',
      when: ['d-gold-chain', 'd-gold-ratio'],
    },
  ],

  deductions: [
    {
      id: 'd-gold-short',
      title: 'What happened in 1324',
      template: 'During {0}, Malians and those they paid sold {1} in {2}, and {3} lowered the price of gold in silver.',
      blanks: [
        { accept: ['k-gold-visit'], category: 'time' },
        { accept: ['k-gold-dust'], category: 'thing' },
        { accept: ['k-gold-exchange'], category: 'place' },
        { accept: ['k-gold-glut'], category: 'cause' },
      ],
      requires: ['b-gold-glut'],
      solved: 'A short, sharp glut: many sellers of gold at once, in a market that measured gold in silver.',
    },
    {
      id: 'd-gold-chain',
      title: 'Where the numbers come from',
      template: 'The figures {0} and {1} both come from {2}, writing in the chancery years later and relying on {3}.',
      blanks: [
        { accept: ['k-gold-25-22'], category: 'quantity' },
        { accept: ['k-gold-twelve'], category: 'time' },
        { accept: ['k-gold-umari'], category: 'person' },
        { accept: ['k-gold-informants'], category: 'person' },
      ],
      requires: ['b-gold-chain'],
      solved: 'Every number in Vance’s model hangs from a single remembered passage. That does not make it false; it makes it one source.',
    },
    {
      id: 'd-gold-ratio',
      title: 'What else could move gold',
      template: 'The mithqal was priced in {0}, so {1} could move it with no Malian in town, which is one reason {2} doubted a long slump.',
      blanks: [
        { accept: ['k-gold-dirham'], category: 'thing' },
        { accept: ['k-gold-silver'], category: 'cause' },
        { accept: ['k-gold-schultz'], category: 'person' },
      ],
      requires: ['b-gold-ratio'],
      solved: 'An exchange rate has two ends. A lasting low gold price could be silver’s story as much as Mali’s, and the recorded rates do not show the slump.',
    },
  ],

  judgements: [
    { id: 'j-gold-fell', statement: 'Gold’s price in silver fell in Cairo during and soon after the visit.', accept: ['strong'], why: 'Al-Umari reports it, the circumstances make it likely, and modern critics do not dispute it. It still rests mainly on one writer.' },
    { id: 'j-gold-twelve', statement: 'The low price lasted about twelve years.', accept: ['uncertain'], why: 'Only al-Umari says so, from informants, and a modern check of recorded rates does not support a long slump. It cannot be ruled out; it cannot be relied on.' },
    { id: 'j-gold-size', statement: 'The mithqal fell from at least 25 to at most 22 dirhams.', accept: ['plausible', 'uncertain'], why: 'Round, hedged figures from memory; plausible as an order of magnitude, not as measurements.' },
    { id: 'j-gold-ruin', statement: 'Musa’s spending caused general inflation that ruined Egypt’s economy.', accept: ['unsupported'], why: 'The evidence concerns the exchange value of gold, not the cost of living, and nothing shows ruin.' },
    { id: 'j-gold-wealth', statement: 'Mali’s wealth rested on gold production and trade that long predated the pilgrimage.', accept: ['strong', 'established'], why: 'Arabic sources, archaeology at Tadmekka and modern scholarship agree that the gold trade was centuries old.' },
    { id: 'j-gold-model', statement: 'The gold episode can calibrate a precise estimate of plague mortality in Cairo.', accept: ['unsupported'], why: 'Its inputs are one remembered passage about an exchange rate. Precision in the output cannot exceed the quality of the input.' },
  ],

  seminar: {
    id: 'sem-gold',
    title: 'Seminar: how long did the gold stay cheap?',
    question: 'How long did Mansa Musa’s gold depress its value in Cairo, and how much weight can al-Umari’s report bear?',
    briefing: [
      'Al-Umari, a chancery official, wrote around 1337–38 that gold had not recovered since the visit of 1324. N. Levtzion and J. F. P. Hopkins put his account into English in 1981, and the sentence about twelve years has been quoted ever since.',
      'Warren Schultz (2006) noticed that no other Mamluk writer reports a long slump, and argued from recorded exchange rates that a lasting disruption is not supportable. David Jacoby (2018) has traced the silver and gold that moved between Venice and Alexandria in these decades.',
      'Historians of Mali, from Levtzion (1973) to Michael Gomez (2018), place the pilgrimage in a long history of West African empire and gold. The anecdote belongs to them too.',
    ],
    positions: [
      { id: 'pos-decade', text: 'Musa’s gold depressed gold in Cairo for about twelve years, as al-Umari says.', defensible: false, note: 'Rests on a single remembered passage, which other evidence does not support.' },
      { id: 'pos-short', text: 'A short-term fall during the visit is well supported; its length and size are uncertain.', defensible: true, note: 'Takes al-Umari seriously as a witness to the visit, and cautiously as a witness to the years after it.' },
      { id: 'pos-silver', text: 'Any lasting change after 1324 owed as much to silver and the mint as to Mali.', defensible: true, note: 'Defensible as a hypothesis; the evidence is suggestive, not decisive.' },
      { id: 'pos-nothing', text: 'With one source, nothing at all can be said about the effect of the visit.', defensible: false, note: 'Too sceptical: one interested source is still evidence, and its account of the visit is plausible.' },
    ],
    rounds: [
      {
        by: 'vance',
        objection: 'Al-Umari was a senior official in Cairo with the best informants in the city. He gives figures and a duration. Why not take his numbers?',
        responses: [
          { move: 'distinguish', text: 'He is a good witness to what Cairo remembered, not to twelve years of rates. His own figures are hedged: generally above, or less, about.', quality: 2, reply: 'Fair. I was reading his hedges as decimals. That is my habit, not his.' },
          { move: 'concede', text: 'You are right that he was very well placed in Cairo, so we should probably accept all of his figures unless something clearly contradicts them.', quality: 1, reply: 'Something does contradict them. You have stopped one step short of looking.' },
          { move: 'dismiss', text: 'Medieval writers routinely exaggerated numbers for effect; his figures for the mithqal and the twelve years can simply be thrown out.', quality: 0, reply: 'Then you have no evidence left at all. Weigh the witness; do not shoot him.' },
        ],
      },
      {
        by: 'wren',
        evidence: 's-gold-umari-merchants',
        objection: 'His informants were merchants boasting of fleecing the Malians and an emir who hosted the king. What did each have reason to remember?',
        responses: [
          { move: 'qualify', text: 'Merchants remembered their profits and the emir his royal guest; both enlarge the gold. I trust the fall during the visit, and doubt the twelve years.', quality: 2, reply: 'Good. You have narrowed your claim to what the chain can carry, and moved your position to do it.', revise: 'pos-short' },
          { move: 'evidence', text: 'If the reported borrowing on the way home is right, the gold ran out within months, which makes a twelve-year flood harder to believe.', quality: 2, reply: 'Yes, and you kept the condition: the borrowing is a report still to be traced. Evidence that strains the story, held at its proper weight.' },
          { move: 'restate', text: 'Al-Umari says the effect lasted twelve years, and he was a senior official in Cairo who knew the city and its markets very well.', quality: 0, reply: 'He wrote years later from what others told him. Restating his claim does not answer mine.' },
        ],
      },
      {
        by: 'okafor',
        evidence: 's-gold-jacoby',
        objection: 'A mithqal priced in dirhams is a ratio. Silver came and went with Venetian ships. Could your twelve years be silver’s story, not Mali’s?',
        responses: [
          { move: 'concede', text: 'It could. More silver would keep gold cheap in dirhams with no Malian gold at all, so his single cause is the weakest link in the account.', quality: 2, reply: 'Exactly. Follow the grain, and the silver, before you blame the caravan.' },
          { move: 'counterexample', text: 'Silver flows changed only slowly, while the fall in 1324 was sudden and sharp, so silver cannot explain any part of what happened afterwards.', quality: 1, reply: 'Silver may not explain the sudden fall, but it could explain why the rate stayed low, or did not. Keep the two periods apart.' },
          { move: 'dismiss', text: 'Venetian silver is a European story: it has no real place in a question about Mali’s king and the markets of Cairo.', quality: 0, reply: 'Cairo’s market did not care whose story it was. Money crossed seas; so must the historian.' },
        ],
      },
      {
        by: 'tavernier',
        objection: 'Al-Umari wrote an encyclopedia of the realms for the Mamluk court. How does the genre shape the anecdote?',
        responses: [
          { move: 'clarify', text: 'An encyclopedia of realms gives each kingdom a memorable mark; for Mali, gold. The twelve years makes that wealth vivid. Vividness, not measurement, is its job.', quality: 2, reply: 'Well put. A historian of institutions thanks you: genres are institutions too.' },
          { move: 'evidence', text: 'The Catalan Atlas shows the same golden image of Mali fifty years later, so the genre was simply reflecting a reality that everyone knew.', quality: 1, reply: 'It reflects a reputation, carried by traders. Two images of fame are not a measurement of exchange rates.' },
          { move: 'restate', text: 'He was a careful senior official, and a careful official would not have put inaccurate figures into a book written for the court.', quality: 0, reply: 'Officials write for audiences like anyone else. Careful is not the same as checked.' },
        ],
      },
    ],
    synthesis: [
      'The best answers separated the visit, which al-Umari’s informants saw, from the years after it, which they remembered and improved.',
      'An exchange rate has two ends; a single cause for twelve years of it was the weakest link in the story.',
      'Vance’s precision came from his arithmetic, not his evidence. Calibrated uncertainty was the stronger position.',
    ],
    scholars: [
      { name: 'N. Levtzion and J. F. P. Hopkins', work: 'Corpus of Early Arabic Sources for West African History', year: 1981, position: 'Edited and translated the Arabic sources for West Africa, including al-Umari’s account of the visit, making them available in English.' },
      { name: 'Warren C. Schultz', work: 'Mansa Musa’s Gold in Mamluk Cairo: A Reappraisal of a World Civilizations Anecdote', year: 2006, position: 'Only al-Umari reports a long-term fall, and recorded exchange rates do not support a lasting disruption; textbooks repeat the anecdote uncritically.' },
      { name: 'David Jacoby', work: 'Between Venice and Alexandria: Trade and the Movement of Precious Metals in the Early Mamluk Period', year: 2018, position: 'Traced the movement of silver and gold between Venice and Alexandria in the early Mamluk period, a flow that shaped Egypt’s supply of precious metals.' },
      { name: 'Michael A. Gomez', work: 'African Dominion: A New History of Empire in Early and Medieval West Africa', year: 2018, position: 'Situates Mali and Musa’s pilgrimage within a long history of West African empire, reading Arabic sources alongside oral and archaeological evidence.' },
    ],
  },

  transfer: {
    id: 'tr-gold',
    title: 'Held-out document: a Venetian letter from Alexandria',
    source: {
      id: 's-gold-transfer',
      title: 'A merchant’s letter from Alexandria',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'A Venetian merchant in Alexandria (composite)',
      date: '1325',
      place: 'Alexandria',
      audience: 'His partner in Venice',
      purpose: 'To advise on what to buy and how to pay.',
      provenance: 'A single letter in a family’s papers; no reply survives.',
      translation: 'Composite teaching document modelled on Venetian commercial letters from Alexandria discussed by Jacoby (2018).',
      text: 'Gold is cheap here this season, because the king of the blacks passed through Cairo and spent so much of it. Send silver, not gold: with our silver I can buy gold here and send it home at a profit. Pepper is dear. Write by the next galley.',
      probes: [
        { id: 'knew', question: 'How does he know why gold is cheap?', answer: 'He repeats what Alexandria is saying. He knows the price he sees; the cause he has from gossip, the same gossip that reached al-Umari’s informants.' },
      ],
    },
    judgements: [
      { id: 'tj-gold-cheap', statement: 'Gold was cheap in Alexandria in 1325.', accept: ['plausible'], why: 'A merchant reporting a price he is acting on is a fair witness, and it fits al-Umari; one letter is still one letter.' },
      { id: 'tj-gold-cause', statement: 'The writer establishes that Musa’s spending caused the low price.', accept: ['unsupported'], why: 'He reports the cause as common talk; he gives no evidence for it.' },
      { id: 'tj-gold-silver', statement: 'The letter is evidence that merchants moved silver into Egypt to buy gold.', accept: ['strong', 'plausible'], why: 'He plans exactly that, in line with the flows Jacoby describes; whether he did it, the letter alone cannot show.' },
    ],
    nextStep: [
      { text: 'Look for other merchants’ letters and price notes from Alexandria and Cairo in later years, to see whether cheap gold lasted.', best: true, feedback: 'Yes. Independent, dated prices from several writers can test both the low price and how long it lasted.' },
      { text: 'Treat this letter as confirming al-Umari’s twelve years, since a foreign merchant had no reason to repeat Cairene stories about it.', best: false, feedback: 'He wrote in 1325, so he cannot speak to the years after, and he is plainly repeating local talk.' },
      { text: 'Calculate the profit the merchant would make from his plan, using the prices al-Umari gives for the mithqal in those years.', best: false, feedback: 'That builds on unverified figures from another source. Test the prices before you do arithmetic with them.' },
      { text: 'Set the letter aside, since a Venetian visitor could not understand Egyptian money well enough to report on its prices.', best: false, feedback: 'Merchants understood the prices they traded at very well. Weigh him; do not dismiss him.' },
    ],
  },

  epilogue: [
    { who: 'vance', text: 'All right. My twelve years is one man’s memory, my shock is a ratio, and my plague estimate has error bars made of arithmetic. I’ll pull chapter seven. Don’t look so pleased. Actually, do. You earned it.' },
    { who: 'wren', text: 'I have watched three readers this year accept a number because it was precise. You asked what it was made of. That is rarer than it should be.' },
    { who: 'wren', text: 'When they convene the Viva, you will need a second, someone to ask you the hard questions before the committee does. I would like it to be me.' },
    { who: 'minerva', text: 'Al-Umari gave Cairo’s memory of a king. That is a real thing to have. It is just not a price series.' },
    { who: 'provost', text: 'Excellent work, and timely. The Council is drafting the chapter on the Americas next. We need one clear narrative of conquest. I trust you can give us that.' },
    { who: 'narrator', text: 'Halvorsen’s margin, beside the Andes: “Cords read aloud in a Spanish court. Who wrote down what the cords said, and who could not?”' },
  ],

  apparatus: {
    established: [
      'Mansa Musa’s passage through Cairo in 1324 and the gold spent and given there.',
      'Al-Umari’s account, written about a dozen years later from informants, as translated by Hopkins (quoted once, otherwise paraphrased).',
      'Mali’s gold from Bambuk and Bure and an ancient trans-Saharan trade, shown also by the Tadmekka moulds and the Catalan Atlas.',
      'Mamluk Egypt’s gold, silver and copper coinage, with floating rates between them.',
    ],
    inferred: [
      'The scene of the Malian camp, the money-changers’ row and the bakery, drawn from descriptions of Mamluk Cairo.',
      'That much of the gold reached the market as dust of uneven purity: plausible from how West African gold travelled.',
    ],
    disputed: [
      'How long and how far gold’s value fell after the visit.',
      'How much later movements in the rate owed to silver flows and mint policy.',
    ],
    fictional: [
      'Shams, Hajj Rashid, Sanba, Sunqur, Butrus, Umm Ali and Khalil.',
      'The money-changer’s day-book, the steward’s list, the baker’s slate and the porter’s story, with all their figures.',
      'Vance’s model, Wren, the Provost and the Archive frame.',
    ],
  },
};

export default gold;
