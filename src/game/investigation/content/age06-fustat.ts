/**
 * CHRONICLE v4 · Age VI · "The Pepper of Mangalore" (vertical slice).
 *
 * Fustat, c. 1140. A partner's pepper, sent from India by way of Aden, never
 * reached Fustat, and the agent's letter says "the sea took it". The case and
 * its people are composites; the institutions, routes, prices and documentary
 * habits are drawn from the Cairo Geniza and the scholarship on it (see claims).
 */
import type { Investigation } from '../types';

const G08 = { author: 'S. D. Goitein and Mordechai A. Friedman', work: 'India Traders of the Middle Ages: Documents from the Cairo Geniza (“India Book”)', year: 2008 };
const GOI67 = { author: 'S. D. Goitein', work: 'A Mediterranean Society, vol. 1: Economic Foundations', year: 1967 };
const MAR07 = { author: 'Roxani Eleni Margariti', work: 'Aden and the Indian Ocean Trade: 150 Years in the Life of a Medieval Arabian Port', year: 2007 };
const RUS20 = { author: 'Marina Rustow', work: 'The Lost Archive: Traces of a Caliphate in a Cairo Synagogue', year: 2020 };
const GOL12 = { author: 'Jessica L. Goldberg', work: 'Trade and Institutions in the Medieval Mediterranean: The Geniza Merchants and their Business World', year: 2012 };
const GRE89 = { author: 'Avner Greif', work: 'Reputation and Coalitions in Medieval Trade: Evidence on the Maghribi Traders', year: 1989, locator: 'Journal of Economic History 49 (4), 857–882' };
const GRE06 = { author: 'Avner Greif', work: 'Institutions and the Path to the Modern Economy: Lessons from Medieval Trade', year: 2006 };
const EO12 = { author: 'Jeremy Edwards and Sheilagh Ogilvie', work: 'Contract enforcement, institutions, and social capital: the Maghribi traders reappraised', year: 2012, locator: 'Economic History Review 65 (2), 421–444' };
const PGP = { author: 'Princeton Geniza Project', work: 'Princeton Geniza Project database (document descriptions for the India Book letters)', year: 2024, locator: 'geniza.princeton.edu' };

const pepper: Investigation = {
  id: 'age06-pepper',
  title: 'The Pepper of Mangalore',
  age: 6,
  map: 'age06-fustat',
  setting: 'Fustat (Old Cairo) · c. 1140',
  anchors: [
    { id: 'quay', describe: 'The Nile quay of Fustat: river boats from Qus unloading bales, porters, a weighing beam, lamps on poles.' },
    { id: 'wakala', describe: 'The merchants’ warehouse (dar wakala): a vaulted hall with a ledger desk, scales and sealed bales, where the keeper Hatim sits.' },
    { id: 'wakala-yard', describe: 'The warehouse courtyard: stacked bales wrapped in matting, each painted with its owner’s mark; a camel kneeling.' },
    { id: 'synagogue', describe: 'The synagogue of Fustat: a stone hall with a carved wooden screen and hanging lamps; the beadle Amram keeps the door.' },
    { id: 'geniza', describe: 'The storeroom (geniza) high in the synagogue wall, reached by a ladder: a dusty chamber of discarded papers and parchment.' },
    { id: 'court', describe: 'The Jewish court (bet din): a bench under an arch, a clerk’s desk with ink, reed pens and folded depositions.' },
    { id: 'mosque', describe: 'The forecourt of the Mosque of ʿAmr: columns, notaries at small tables, people of every faith passing.' },
    { id: 'spice-market', describe: 'The spice market: sacks of pepper, ginger and cardamom, brass scales, the broker Abu l-Fadl calling prices.' },
    { id: 'scribe', describe: 'A copyist’s booth: a low desk, sheets of paper, a pot of oak-gall ink, drafts pinned up to dry.' },
    { id: 'house', describe: 'Barakat’s house: a tall mud-brick house with a carved wooden door, a reception room with cushions and a locked chest.' },
    { id: 'roof', describe: 'The roof of Barakat’s house: washing lines, a wind-catcher, a basket of letters, a view over Fustat at night.' },
    { id: 'nilometer-view', describe: 'A riverside terrace looking across to Roda island and its Nilometer: a stone pillar in a stepped well under a dome.' },
    { id: 'lane-1', describe: 'A narrow lane of overhanging upper storeys: a water-carrier with a goatskin, a camel driver resting.' },
    { id: 'lane-2', describe: 'A quieter lane with a closed door draped in a dark cloth: a household in mourning.' },
    { id: 'square', describe: 'A small square with a fountain: gossip, a news-crier, children chasing a goat.' },
  ],
  sketchRegions: ['wakala', 'quay', 'geniza', 'court'],
  artDirection:
    'Fustat at night under the late Fatimid caliphate. Tall mud-brick and fired-brick houses of four or five storeys with carved wooden screens and wind-catchers; lime-washed walls warm in lamplight; palm-trunk beams; the Nile black and silver with moonlight, lateen-rigged river boats at the quay; across the water the dome over the Nilometer on Roda island. Oil lamps in niches, braziers, a deep indigo sky. People: Jewish, Muslim and Christian merchants in turbans and long robes, porters in short tunics, women in wraps and veils on the roofs, children. Sketch regions start as sepia line drawings and resolve into colour.',

  premise: [
    { who: 'minerva', text: 'Fustat, around 1140. Old Cairo, beside the Nile, where a synagogue storeroom kept discarded writings for centuries.' },
    { who: 'okafor', text: 'A Fustat merchant put money into a voyage to India. The pepper was bought on the Malabar coast and shipped by way of Aden. It never arrived.' },
    { who: 'okafor', text: 'His travelling partner wrote three words that matter: “the sea took it”. The merchant says the man is a thief.' },
    { who: 'tavernier', text: 'Which makes this a question about institutions, my dear. Letters, partnerships, courts. How did anyone trust anyone across two seas and a desert?' },
    { who: 'minerva', text: 'The people here are composites, but every habit they follow is attested in real documents. Find out what happened to the pepper, and what the papers cannot tell you.' },
  ],
  goals: [
    { text: 'Read the letter that says the sea took the pepper.', done: 's-pepper-sea-letter' },
    { text: 'Work out when that letter could have been written.', done: 'b-pepper-calendar' },
    { text: 'Find the letter that crossed it.', done: 'b-pepper-crossed' },
    { text: 'Test the charge of theft against the court’s deposition.', done: 'b-pepper-sold' },
    { text: 'Decide what the partnership allowed the agent to do.', done: 'b-pepper-discretion' },
    { text: 'Reconstruct what happened to the pepper.', done: 'd-pepper-what' },
    { text: 'Find what Halvorsen left in the geniza.', done: 'k-pepper-notebook' },
    { text: 'Defend your account in the seminar.', done: 'seminar' },
  ],
  skills: ['close-reading', 'sourcing', 'corroboration', 'chronology', 'historiography'],

  claims: [
    { id: 'c-pepper-geniza', text: 'For centuries the Jewish community of Fustat placed worn-out books and discarded writings in a storeroom (geniza) of one of its synagogues, rather than destroying writing that might bear the name of God.', status: 'consensus', sources: [GOI67, RUS20] },
    { id: 'c-pepper-schechter', text: 'In 1896–97 Solomon Schechter, with the support of Charles Taylor, brought most of the storeroom’s contents to Cambridge; the Taylor-Schechter collection holds about 193,000 fragments, and the Geniza as a whole some 400,000, now in many libraries.', status: 'consensus', sources: [{ author: 'Stefan C. Reif', work: 'A Jewish Archive from Old Cairo: The History of Cambridge University’s Genizah Collection', year: 2000 }, { author: 'Adina Hoffman and Peter Cole', work: 'Sacred Trash: The Lost and Found World of the Cairo Geniza', year: 2011 }], note: 'Counts of fragments vary with how pieces are counted.' },
    { id: 'c-pepper-survival', text: 'Documents survived in the Geniza because they were discarded, and many were reused as scrap; what survives reflects what people chose to throw away there, not a planned archive.', status: 'consensus', sources: [RUS20, GOI67] },
    { id: 'c-pepper-fatimid', text: 'In the 1140s Egypt was ruled by the Fatimid caliphate (909–1171), whose seat was Cairo, beside the older city of Fustat.', status: 'consensus', sources: [RUS20] },
    { id: 'c-pepper-india-book', text: 'Several hundred Geniza documents concern Jewish merchants in the India trade of the eleventh and twelfth centuries; Goitein called the corpus the “India Book”, and it was edited with Mordechai Friedman.', status: 'consensus', sources: [G08] },
    { id: 'c-pepper-madmun', text: 'Maḍmūn b. Ḥasan was representative of the merchants in Aden; he was appointed nagid (head of the Jews of Yemen) around 1140 and died in 1151. Letters from him to Abraham Ben Yijū concern pepper, iron and copper.', status: 'consensus', sources: [G08, PGP] },
    { id: 'c-pepper-benyiju', text: 'Abraham Ben Yijū, a merchant from Ifriqiya, was living in Mangalore on the Malabar coast by 1132 and returned westward in 1149; his papers, carried back with him, account for many of the India Book letters.', status: 'consensus', sources: [G08, { author: 'Amitav Ghosh', work: 'In an Antique Land', year: 1992 }], note: 'Ghosh’s book is a literary narrative that stays close to the documents; it is cited for orientation, not as evidence.' },
    { id: 'c-pepper-copies', text: 'Indian Ocean traders often sent several copies of the same letter, because travel was precarious; fragments of several copies of one letter from Maḍmūn to Ben Yijū (1130s) survive.', status: 'consensus', sources: [G08, PGP, { author: 'Invisible East project, University of Oxford', work: 'Document of the Month 5/26: Trade Letters from the Indian Ocean', year: 2026 }] },
    { id: 'c-pepper-ships', text: 'That copies were sent by different ships is the usual inference from the practice, but individual letters seldom say so.', status: 'strong', sources: [G08], note: 'In this reconstruction the agent’s letter says it explicitly; that detail is invented.' },
    { id: 'c-pepper-route', text: 'Goods and letters between Fustat and India usually went up the Nile to Qus, by caravan across the desert to ʿAydhāb on the Red Sea, by ship to Aden, and on across the Indian Ocean.', status: 'consensus', sources: [G08, MAR07] },
    { id: 'c-pepper-monsoon', text: 'The monsoons set the sailing calendar: ships for the Malabar coast left Aden in late summer and autumn, at the end of the south-west monsoon and after, and ships from India reached Aden between winter and spring.', status: 'strong', sources: [MAR07], note: 'Exact months varied with route and year; the game uses the broad pattern only.' },
    { id: 'c-pepper-aden', text: 'Aden was an entrepôt whose growth in the eleventh to thirteenth centuries was driven by trade, with a harbour, customs house and markets where Indian and Mediterranean goods changed hands.', status: 'strong', sources: [MAR07] },
    { id: 'c-pepper-costs', text: 'Aden accounts in the Geniza record customs dues, freight charges, porters’ fees and charges for safekeeping on pepper and other goods.', status: 'consensus', sources: [G08, PGP] },
    { id: 'c-pepper-prices', text: 'Pepper prices recorded in India Book letters and accounts of the 1130s and 1140s vary widely: figures of 37 and 34 dinars a bahār appear, and Ben Yijū once sold pepper at 24 a bahār. The dinars used in Aden were worth less than Fatimid dinars.', status: 'strong', sources: [G08, PGP], note: 'These are scattered quotations for different purposes, not a price series. The range is supported by summaries of the edited documents; the exact date and context of each figure were not independently verified in this build.' },
    { id: 'c-pepper-discretion', text: 'Merchants commonly left their agents discretion: a letter from Aden to Ben Yijū (c. 1136–39) asks him to buy small quantities of iron, cardamom and borax “or whatever you consider proper”, and invokes the saying that the one present sees what the absent does not.', status: 'consensus', sources: [G08, PGP] },
    { id: 'c-pepper-partnership', text: 'Islamic law recognised partnership and the commenda (qirāḍ, muḍāraba), in which one party supplied capital and another travelled and traded with it, sharing profit; Jewish merchants used comparable forms.', status: 'consensus', sources: [{ author: 'Abraham L. Udovitch', work: 'Partnership and Profit in Medieval Islam', year: 1970 }, GOI67] },
    { id: 'c-pepper-friendship', text: 'Goitein described much Geniza commerce as resting on “formal friendship”: reciprocal services between merchants who were not formal partners.', status: 'strong', sources: [GOI67], note: 'Some scholars question how fixed or formal such ties were.' },
    { id: 'c-pepper-representative', text: 'In major ports a “representative of the merchants” (wakīl al-tujjār) acted for traders from elsewhere; his warehouse held their goods, and Maḍmūn’s house in Aden served the Jewish merchants as a post office.', status: 'strong', sources: [GOI67, MAR07, PGP], note: 'The warehouse and post-office functions are well attested; that representatives also held money on deposit for absent merchants is Goitein’s general description and was not independently verified in this build. How formal the post was varied.' },
    { id: 'c-pepper-courts', text: 'Geniza merchants used courts, Jewish and Muslim, and court testimony alongside letters, gossip and reputation to manage distant agents.', status: 'strong', sources: [GOL12, EO12] },
    { id: 'c-pepper-greif', text: 'Avner Greif argued that eleventh-century “Maghribi” traders enforced agency relations through a reputation-based coalition with collective punishment of cheats.', status: 'disputed', sources: [GRE89, GRE06] },
    { id: 'c-pepper-eo', text: 'Jeremy Edwards and Sheilagh Ogilvie argued that the evidence shows no such coalition, that the traders used formal legal mechanisms, and that their networks were neither exclusive nor clearly bounded.', status: 'disputed', sources: [EO12], note: 'Greif replied to the critique; the debate continues.' },
    { id: 'c-pepper-two-scripts', text: 'At least one letter sent from Yemen to India survives in two copies, one in Judaeo-Arabic (Arabic in Hebrew script) and one in Arabic script, which raises questions about who wrote merchants’ letters.', status: 'strong', sources: [{ author: 'Invisible East project, University of Oxford', work: 'Document of the Month 5/26: Trade Letters from the Indian Ocean', year: 2026 }] },
    { id: 'c-pepper-nilometer', text: 'The Nilometer on Roda island, ordered by the caliph al-Mutawakkil in 861, measured the height of the annual Nile flood.', status: 'consensus', sources: [{ author: 'K. A. C. Creswell', work: 'Early Muslim Architecture, vol. 2', year: 1940 }] },
    { id: 'c-pepper-amr', text: 'The Mosque of ʿAmr, founded in the 640s, was the congregational mosque of Fustat.', status: 'consensus', sources: [{ author: 'Doris Behrens-Abouseif', work: 'Islamic Architecture in Cairo: An Introduction', year: 1989 }] },
    { id: 'c-pepper-case', text: 'Barakat, his daughter, the agent Yaḥyā, the shipowner, the deposition and the letters of the case are invented composites.', status: 'fiction', sources: [] },
  ],

  sources: [
    {
      id: 's-pepper-sea-letter',
      title: '“The sea took it”',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Yaḥyā ibn Mubārak, travelling partner (composite)',
      date: 'Month of Shevat, c. 1139',
      place: 'Aden',
      audience: 'Barakat ibn Hillel, his partner in Fustat',
      purpose: 'To report news of the season’s cargoes.',
      provenance: 'Kept by Barakat in his chest; he brought it to the court as proof of fraud.',
      translation: 'Composite teaching document modelled on Judaeo-Arabic business letters in the India Book (Goitein and Friedman 2008).',
      text: 'In Your name, O Merciful. To my lord and partner Barakat, may God prolong his days. I write from Aden, in the month of Shevat, in sorrow. The pepper that was in the ship of the shipowner Fayrūz, the sea took it, near the coast, and nothing was saved but the timbers. We ask God for compensation. As for what is yours, I will write to you about it when the ships come in, God willing. Greetings to the household.',
      gives: ['k-pepper-yahya', 'k-pepper-aden', 'k-pepper-mangalore'],
      probes: [
        { id: 'whose', question: 'Whose pepper does it say was lost?', answer: 'Read slowly. It says “the pepper that was in the ship of Fayrūz” was lost. It never says that pepper was Barakat’s. Then: “As for what is yours, I will write when the ships come in.” Barakat read the first sentence and stopped.', gives: ['k-pepper-other-ship'] },
        { id: 'when', question: 'When was it written, and what had happened by then?', answer: 'Shevat falls in mid-winter. The letter itself implies that more ships were still expected. A historian asks what the writer could have known on that date.' },
      ],
    },
    {
      id: 's-pepper-instructions',
      title: 'Barakat’s standing instructions',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Barakat ibn Hillel, dictated to the scribe Yeshuʿa (composite)',
      date: 'c. 1136',
      place: 'Fustat',
      audience: 'Yaḥyā ibn Mubārak, setting out for India',
      purpose: 'To set the terms of the partnership’s trading.',
      provenance: 'The scribe’s draft copy, kept in his copy-book.',
      translation: 'Composite teaching document modelled on instructions to agents in Geniza letters (Goitein 1967; Goitein and Friedman 2008).',
      text: 'Take the copper and the cloth, sell them in Aden or in Malabar as God grants, and buy pepper with the proceeds. If the pepper fetches a good price in Aden, sell it there and keep the price for my account until my word reaches you; if not, send it on to me. Do whatever you see fit, for the one who is present sees what the absent does not. The profit between us as agreed; the loss upon the capital, God forbid.',
      gives: ['k-pepper-instructions'],
      probes: [
        { id: 'limits', question: 'Does it allow a sale in Aden?', answer: 'Plainly. It allows a sale in Aden if the price is good, and leaves “good” to the agent’s judgement. Barakat dictated this himself, three years ago, in a better mood.', gives: ['k-pepper-discretion'] },
        { id: 'proof', question: 'Is a draft in a copy-book proof of what was sent?', answer: 'Not quite. The scribe’s draft shows what Barakat dictated. Whether the fair copy said exactly the same, and whether it reached Yaḥyā, the draft cannot show.' },
      ],
    },
    {
      id: 's-pepper-damaged-copy',
      title: 'The water-stained copy',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Yaḥyā ibn Mubārak (composite)',
      date: 'Month of Iyyar, c. 1139',
      place: 'Aden',
      audience: 'Barakat ibn Hillel',
      purpose: 'To report the sale of Barakat’s pepper and ask his orders for the proceeds.',
      provenance: 'Reached Fustat soaked and half-legible; Barakat’s daughter gave it to the synagogue storeroom, as one does with writing that bears the divine name. Recovered from the geniza.',
      translation: 'Composite teaching document modelled on multi-copy reports from Aden in the India Book (Goitein and Friedman 2008).',
      text: '… [water damage] … the ships have come in, praise God. Your pepper, ten bahārs with your mark, came safe in the ship of al-Ḥājj Sālim. The price in Aden was high this season, thirty-four the bahār, because few ships came, so I sold it, as you instructed. The price is deposited for your account; write what you wish done with it. Of my own pepper and that of the house of Ibn Shuʿayb, which was in the ship of Fayrūz, I wrote to you before: the sea took it. This is the second of three copies I send, each by a different ship to ʿAydhāb … [illegible] …',
      gives: ['k-pepper-sale', 'k-pepper-proceeds', 'k-pepper-copies'],
      probes: [
        { id: 'proceeds', question: 'Where is the money now?', answer: '“Deposited for your account” in Aden, with someone unnamed: the name is under the stain. The letter asserts the deposit; nothing else in Fustat confirms it.' },
        { id: 'survive', question: 'Why did this copy survive when Barakat never read it?', answer: 'Because it was ruined. Unreadable but bearing the name of God, it went into the geniza instead of the fire. The decisive evidence survives precisely because it was thrown away.', gives: ['k-pepper-survival'] },
      ],
    },
    {
      id: 's-pepper-deposition',
      title: 'A deposition before the court',
      kind: 'testimony',
      authenticity: 'composite',
      creator: 'Clerk of the Jewish court of Fustat (composite)',
      date: 'Month of Elul, c. 1139',
      place: 'Fustat',
      audience: 'The court, and any court that might later need it',
      purpose: 'Barakat asked the court to take testimony from travellers returning from Aden.',
      provenance: 'Kept in the court’s bundle of depositions.',
      translation: 'Composite teaching document modelled on Geniza court records and depositions (Goldberg 2012).',
      text: 'Before us, the undersigned, appeared Ṭoviyya ibn Natan, returned from Aden, and testified: In the spring I was in the market of Aden and saw bales of pepper marked with the mark of Barakat ibn Hillel weighed and sold by Yaḥyā ibn Mubārak, at a good price. I asked him whose they were, and he said, “Barakat’s, and I sell by his instruction.” More than this I do not know. Witnessed and signed.',
      gives: ['k-pepper-court'],
      probes: [
        { id: 'saw', question: 'What did the witness actually see?', answer: 'Bales with Barakat’s mark, sold by Yaḥyā, in spring. He did not see the money, any deposit, or any letter. Barakat hears “sold my pepper”; the witness also reports “by his instruction”.' },
        { id: 'interest', question: 'Does the witness have a stake?', answer: 'He is not a party to the partnership, and a false deposition was a sin and a risk. But he testifies months later, from memory, about bales he glimpsed in a busy market.' },
      ],
    },
    {
      id: 's-pepper-register',
      title: 'The warehouse register',
      kind: 'record',
      authenticity: 'composite',
      creator: 'Hatim, keeper of the merchants’ warehouse (composite)',
      date: 'Summer, c. 1139',
      place: 'Fustat',
      audience: 'The keeper and the merchants who deposit goods',
      purpose: 'To record bales received, held and released, with their marks.',
      provenance: 'The keeper’s own book, never deposited anywhere: it survives only in this reconstruction.',
      translation: 'Composite teaching document modelled on Geniza accounts and lists of goods (Goitein 1967).',
      text: 'Received from the Qus boats: indigo, eleven bales, mark of Ibn al-Ṭayyib; lac, four bales; pepper, six bales, mark of the house of al-Ḥalabī. Nothing under the mark of Barakat ibn Hillel this season. Note: news by the Qus boats that the ship of Fayrūz foundered off Aden in the winter, with pepper aboard.',
      gives: ['k-pepper-wreck'],
      probes: [
        { id: 'silence', question: 'Does “nothing under Barakat’s mark” prove the pepper was lost?', answer: 'No. It proves only that none arrived at this warehouse. Pepper sold in Aden would never arrive here either.' },
      ],
    },
    {
      id: 's-pepper-bale-mark',
      title: 'Barakat’s bale mark',
      kind: 'object',
      authenticity: 'composite',
      creator: 'Painted on matting by Barakat’s household (composite)',
      date: 'c. 1138',
      place: 'Fustat',
      provenance: 'An old wrapper from a previous season, kept in the warehouse yard.',
      translation: 'Composite teaching document modelled on owners’ marks mentioned in Geniza letters and accounts (Goitein 1967).',
      text: 'A sheet of palm matting with a painted sign: two crossed strokes under a crescent, and the word “Barakat” in Hebrew letters. Merchants marked bales so that porters, warehouse keepers and agents who could not read every script could still tell whose goods were whose.',
      probes: [
        { id: 'copy', question: 'Could someone else use the mark?', answer: 'Anyone with a brush could paint it. Marks were a practical convenience, not a seal. They identify goods well enough for a market, not well enough for a judge without witnesses.' },
      ],
    },
    {
      id: 's-pepper-fustat-price',
      title: 'The broker’s price note',
      kind: 'data',
      authenticity: 'composite',
      creator: 'Abu l-Fadl, broker in the spice market (composite)',
      date: 'Summer, c. 1139',
      place: 'Fustat',
      audience: 'Clients of the broker',
      purpose: 'To quote current prices.',
      provenance: 'A scrap the broker pins to his post.',
      translation: 'Composite teaching document modelled on price reports in Geniza commercial letters (Goitein 1967).',
      text: 'Pepper in Fustat this summer: dear, about half as much again as Aden’s spring price, so the travellers say. Ginger steady. Lac falling. Indigo, ask me tomorrow.',
      probes: [
        { id: 'net', question: 'Does a higher Fustat price mean the agent cost Barakat money?', answer: 'Only if carrying the pepper here was free. Customs at Aden, tolls on the Red Sea road, camels from ʿAydhāb to Qus, the river freight, porters and brokers all came out of the difference, and the risk of loss with them.', gives: ['k-pepper-costs'] },
        { id: 'lag', question: 'When could the agent have known this price?', answer: 'Never in time. News of Fustat’s summer price could not reach Aden before the spring decision to sell. Agents judged prices they could see, against prices they could only guess.' },
      ],
    },
    {
      id: 's-pepper-gossip',
      title: 'Barakat’s letter to Aden',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Barakat ibn Hillel (composite)',
      date: 'Autumn, c. 1139',
      place: 'Fustat',
      audience: 'Merchants of his acquaintance in Aden',
      purpose: 'To warn them against his partner, and to pressure him.',
      provenance: 'A draft left in Barakat’s chest; the fair copy has gone with the autumn caravan.',
      translation: 'Composite teaching document modelled on Geniza letters that threaten to make a dispute known among merchants (Goldberg 2012).',
      text: 'Know that Yaḥyā ibn Mubārak has taken my pepper and written that the sea took it. I have had testimony taken before the court. Make this known among the merchants, that none may trust him with so much as a grain of salt until he renders account.',
      probes: [
        { id: 'harm', question: 'What can this letter do?', answer: 'Damage a reputation across a whole port, quickly and perhaps unjustly. It also shows Barakat using two tools at once: the court’s deposition and the merchants’ gossip.' },
      ],
    },
    {
      id: 's-pepper-madmun',
      title: 'Maḍmūn of Aden to Ben Yijū, on pepper',
      kind: 'letter',
      authenticity: 'authentic-paraphrase',
      creator: 'Maḍmūn b. Ḥasan, representative of the merchants in Aden (real person)',
      date: 'c. 1130s',
      place: 'Aden',
      audience: 'Abraham Ben Yijū, merchant in Mangalore',
      purpose: 'Business reports and accounts between associates.',
      provenance: 'Cairo Geniza; fragments of several copies of one letter survive, probably among Ben Yijū’s own papers, which he carried back from India. Edited in Goitein and Friedman, India Traders of the Middle Ages (2008).',
      translation: 'Flagged paraphrase of document descriptions and translations in Goitein and Friedman (2008) and the Princeton Geniza Project; not a quotation.',
      text: 'Maḍmūn reports that the pepper bought for his correspondent amounts to thirty bahārs, less a deduction for “the share”, as with all merchants who have pepper bought for them. Another letter of about 1135 deals mainly with copper and pepper, and itemises customs dues, freight charges, porters’ fees and charges for safekeeping.',
      claims: ['c-pepper-madmun', 'c-pepper-costs', 'c-pepper-copies'],
      probes: [
        { id: 'copies', question: 'Why do several copies of one letter survive?', answer: 'Because writers sent several copies, by different routes or ships, against the risk of loss. Fragments of several copies of one Maḍmūn letter are known.', gives: ['k-pepper-copies'] },
        { id: 'whose', question: 'Whose papers are these?', answer: 'Largely Ben Yijū’s: he brought his correspondence home and it reached Fustat, so we hear the Aden end of his business well. What his partners kept in Aden or India is mostly lost.', gives: ['k-pepper-survival'] },
      ],
    },
    {
      id: 's-pepper-joseph',
      title: '“Whatever you consider proper”',
      kind: 'letter',
      authenticity: 'authentic-paraphrase',
      creator: 'Joseph b. Abraham, merchant of Aden (real person)',
      date: 'c. 1136–39',
      place: 'Aden',
      audience: 'Abraham Ben Yijū in India',
      purpose: 'Instructions for purchases on the writer’s behalf.',
      provenance: 'Cairo Geniza; three contiguous fragments of one long letter, edited in Goitein and Friedman (2008).',
      translation: 'Flagged paraphrase of the edition in Goitein and Friedman (2008); the short phrase in quotation marks follows their translation.',
      text: 'Joseph asks his friend to use the proceeds to buy a small quantity of iron and cardamom and a little borax, “or whatever you consider proper”, and reminds him of the merchants’ saying that the one who is present sees what the absent cannot.',
      claims: ['c-pepper-discretion'],
      probes: [
        { id: 'meaning', question: 'What does this tell us about agents?', answer: 'That leaving judgement to the man on the spot was normal. Distant principals could not see prices, ships or markets; they bought discretion with trust.', gives: ['k-pepper-discretion'] },
        { id: 'typical', question: 'Is one letter enough to call it normal?', answer: 'Not alone. Goitein and later historians found the formula across many letters; this one is a clear, datable example, not the whole case.' },
      ],
    },
    {
      id: 's-pepper-prices',
      title: 'Pepper prices in Aden letters',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'Several Aden merchants (real documents)',
      date: '1130s–1140s',
      place: 'Aden',
      purpose: 'Prices quoted in letters and accounts for many different reasons.',
      provenance: 'Cairo Geniza; India Book documents as described in Goitein and Friedman (2008) and the Princeton Geniza Project.',
      translation: 'Flagged paraphrase of figures reported in Goitein and Friedman (2008) and the Princeton Geniza Project.',
      text: 'One document gives 37 dinars the bahār for pepper. Another trader sold at 34 a bahār. Ben Yijū himself once sold thirty-six bahārs at 24 each. The figures come from different years and writers, and Aden’s dinars were worth only about two-thirds of a Fatimid dinar.',
      gives: ['k-pepper-aden-price'],
      claims: ['c-pepper-prices'],
      probes: [
        { id: 'series', question: 'Can these figures be joined into a price series?', answer: 'No. They come from different years, writers and purposes, and even the dinars differ. They show how much prices could swing, not a trend.' },
      ],
    },
    {
      id: 's-pepper-two-scripts',
      title: 'One letter, two scripts',
      kind: 'letter',
      authenticity: 'authentic-paraphrase',
      creator: 'A merchant writing from Yemen to India (real document)',
      date: 'Twelfth century',
      place: 'Yemen',
      provenance: 'Cairo Geniza; discussed by the Invisible East project, University of Oxford.',
      translation: 'Flagged paraphrase of the Invisible East project’s description; not a quotation.',
      text: 'The same letter survives in two copies: one in Judaeo-Arabic, Arabic written in Hebrew letters, and one in Arabic script.',
      claims: ['c-pepper-two-scripts', 'c-pepper-copies'],
      probes: [
        { id: 'who', question: 'Who wrote the Arabic-script copy?', answer: 'Perhaps a Muslim scribe or clerk. It is debated. Either way, merchants’ letters passed through more hands than the signature suggests.' },
      ],
    },
    {
      id: 's-pepper-geniza',
      title: 'The storeroom of papers',
      kind: 'object',
      authenticity: 'object',
      creator: 'The Jewish community of Fustat, over centuries',
      date: 'Tenth to nineteenth centuries',
      place: 'Fustat',
      provenance: 'Emptied in the 1890s; most of it reached Cambridge with Solomon Schechter in 1896–97, the rest many other libraries.',
      text: 'A chamber high in the synagogue wall. Into it went worn-out prayer books, contracts, letters, accounts, children’s exercises, even pages of state paper reused on the back: anything that might bear the name of God, which should not be destroyed. Dry air did the rest. Some 400,000 fragments survive.',
      gives: ['k-pepper-geniza-practice'],
      claims: ['c-pepper-geniza', 'c-pepper-schechter', 'c-pepper-survival'],
      probes: [
        { id: 'bias', question: 'Whose voices does it overrepresent?', answer: 'Households of Fustat that discarded papers here; letters that reached Fustat rather than those kept in Aden or India; and papers that someone chose to throw away. Muslim merchants’ own archives rarely survive this way.', gives: ['k-pepper-survival'] },
        { id: 'archive', question: 'Is it an archive?', answer: 'No. An archive is kept to be found again. This was discard, and much of what survived did so by accident, or after being reused as scrap.' },
      ],
    },
    {
      id: 's-pepper-route-map',
      title: 'The road to Malabar',
      kind: 'map',
      authenticity: 'scholarship',
      creator: 'The Archive, after Goitein and Friedman (2008) and Margariti (2007)',
      date: 'Reconstruction',
      place: 'Fustat to the Malabar coast',
      provenance: 'Drawn by the Archive from the scholarship.',
      text: 'Fustat, up the Nile to Qus (weeks, slower when the river is low); by camel across the desert to ʿAydhāb; by ship down the Red Sea to Aden; across the ocean to Mangalore and the Malabar coast. Ships for Malabar leave Aden at the end of the summer monsoon and after; ships from India reach Aden between winter and spring. A cargo could take most of a year to come from Malabar to Fustat.',
      gives: ['k-pepper-monsoon', 'k-pepper-aydhab'],
      claims: ['c-pepper-route', 'c-pepper-monsoon', 'c-pepper-aden'],
      probes: [
        { id: 'fixed', question: 'Was the calendar fixed?', answer: 'The pattern was, the dates were not. Winds came early or late, ships sailed early or waited. Use the calendar to rule things out, not to date a letter to the week.' },
      ],
    },
    {
      id: 's-pepper-goitein',
      title: 'Goitein on “formal friendship”',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'S. D. Goitein',
      date: '1967',
      place: 'Princeton',
      provenance: 'A Mediterranean Society, vol. 1: Economic Foundations (1967); see also Letters of Medieval Jewish Traders (1973).',
      text: 'Goitein argued that much long-distance trade ran on “formal friendship”: merchants who were not partners performed services for one another, selling, buying and forwarding for one another in the expectation of the same in return. Formal partnerships and commendas existed beside it.',
      claims: ['c-pepper-friendship', 'c-pepper-partnership'],
      probes: [
        { id: 'how', question: 'Who checked that friends behaved?', answer: 'Other friends, mostly, through letters; and, when it went wrong, courts. Goitein described the practice; how it was enforced is what later scholars fought over.' },
      ],
    },
    {
      id: 's-pepper-greif',
      title: 'Greif: a coalition of traders',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Avner Greif',
      date: '1989; 2006',
      place: 'Journal of Economic History; Cambridge University Press',
      provenance: '“Reputation and Coalitions in Medieval Trade: Evidence on the Maghribi Traders” (1989); Institutions and the Path to the Modern Economy (2006).',
      text: 'Greif, an economist, read Geniza letters of eleventh-century “Maghribi” traders as evidence of a coalition: a closed group whose members hired one another as agents and collectively refused to deal with anyone who cheated a member. Reputation, not courts, made distant agents honest.',
      claims: ['c-pepper-greif'],
      probes: [
        { id: 'when', question: 'Which traders and which century?', answer: 'Eleventh-century Mediterranean traders, mostly. Applying the model to India traders of the 1140s is an extra step that needs its own evidence.' },
      ],
    },
    {
      id: 's-pepper-edwards-ogilvie',
      title: 'Edwards and Ogilvie: the coalition reappraised',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Jeremy Edwards and Sheilagh Ogilvie',
      date: '2012',
      place: 'Economic History Review',
      provenance: '“Contract enforcement, institutions, and social capital: the Maghribi traders reappraised” (2012).',
      text: 'Edwards and Ogilvie went back to the documents Greif cited and argued that none shows a coalition imposing collective punishment. The traders used courts and other formal legal mechanisms, and did business with people outside any closed group. Trusted networks existed, but they were not exclusive.',
      claims: ['c-pepper-eo'],
      probes: [
        { id: 'reply', question: 'Did Greif concede?', answer: 'No. He replied, defending his reading. The exchange is a real, unresolved scholarly dispute.' },
      ],
    },
    {
      id: 's-pepper-goldberg',
      title: 'Goldberg: gossip and law together',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Jessica L. Goldberg',
      date: '2012',
      place: 'Cambridge University Press',
      provenance: 'Trade and Institutions in the Medieval Mediterranean: The Geniza Merchants and their Business World (2012).',
      text: 'Goldberg reconstructed the merchants’ business world from letters, accounts and court testimony. She found traders managing far-flung agents with personal gossip and legal mechanisms together, and changing strategy as political risks changed.',
      claims: ['c-pepper-courts'],
      probes: [
        { id: 'scope', question: 'Does she cover the India trade?', answer: 'Her focus is the Mediterranean in the eleventh century. Her method, reading letters and court papers together, travels better than any single conclusion.' },
      ],
    },
  ],

  clues: [
    { id: 'k-pepper-yahya', label: 'Yahya the agent', category: 'person' },
    { id: 'k-pepper-barakat', label: 'Barakat the investor', category: 'person' },
    { id: 'k-pepper-representative', label: 'The representative of the merchants', category: 'person' },
    { id: 'k-pepper-mangalore', label: 'Mangalore', category: 'place' },
    { id: 'k-pepper-aden', label: 'Aden', category: 'place' },
    { id: 'k-pepper-aydhab', label: 'Aydhab', category: 'place' },
    { id: 'k-pepper-monsoon', label: 'the monsoon calendar', category: 'time' },
    { id: 'k-pepper-before-arrival', label: 'written in winter, before the last ships came in', category: 'time' },
    { id: 'k-pepper-copies', label: 'several copies by different ships', category: 'thing' },
    { id: 'k-pepper-other-ship', label: 'the pepper in Fayruz’s ship, not Barakat’s', category: 'thing' },
    { id: 'k-pepper-proceeds', label: 'the proceeds deposited in Aden', category: 'thing' },
    { id: 'k-pepper-notebook', label: 'Halvorsen’s notebook', category: 'thing' },
    { id: 'k-pepper-sale', label: 'sold', category: 'action' },
    { id: 'k-pepper-wreck', label: 'lost in a wreck', category: 'action' },
    { id: 'k-pepper-crossed', label: 'crossed on the road', category: 'action' },
    { id: 'k-pepper-aden-price', label: 'a high price in Aden', category: 'quantity' },
    { id: 'k-pepper-costs', label: 'the costs of carriage', category: 'quantity' },
    { id: 'k-pepper-instructions', label: 'standing instructions', category: 'institution' },
    { id: 'k-pepper-partnership', label: 'partnership (commenda)', category: 'institution' },
    { id: 'k-pepper-court', label: 'the court’s deposition', category: 'institution' },
    { id: 'k-pepper-discretion', label: 'the agent’s discretion', category: 'institution' },
    { id: 'k-pepper-geniza-practice', label: 'the custom of never destroying writing that bears the divine name', category: 'cause' },
    { id: 'k-pepper-survival', label: 'survival bias', category: 'cause' },
  ],

  characters: [
    {
      id: 'p-pepper-barakat',
      name: 'Barakat ibn Hillel',
      role: 'Merchant of Fustat, the investing partner',
      composite: true,
      look: { skin: '#b07a52', robe: '#3a4a6b', trim: '#c9a24a', hair: '#d8d8d8', hat: 'turban', prop: 'staff', elder: true },
      anchor: 'house',
      brief: 'Sixty, proud, honest by his own lights, frightened of losing face and capital in old age. Put copper and cloth into a partnership with Yahya three years ago. Read the “sea took it” letter, stopped at the first sentence, and decided he was robbed. Has had a deposition taken and has written to Aden to blacken Yahya’s name. Has forgotten, or will not remember, that his own standing instructions allowed a sale in Aden. Softens only when shown his own words.',
      greeting: [
        { who: 'p-pepper-barakat', text: 'Come in, come in, mind the step, it has broken better men than you. You have come about my pepper. My pepper that the sea took, which is to say, that Yahya took.' },
      ],
      topics: [
        { id: 'letter', label: 'The letter from Aden', lines: [
          { who: 'p-pepper-barakat', text: 'Read it. “The sea took it.” Three years of my capital, and the sea takes it, and the sea writes a very neat hand.' },
          { who: 'p-pepper-barakat', text: 'I have been forty years in this trade. When a man writes to you about the sea, look for his hand in your purse.' },
          { who: 'vance', text: 'Quick read: loss reported, then a witness sees the goods sold. Fraud. I’d bet on it. Shall we bet?' },
        ], gives: ['s-pepper-sea-letter', 'k-pepper-barakat'] },
        { id: 'partnership', label: 'The partnership', lines: [
          { who: 'p-pepper-barakat', text: 'I put in the copper and the cloth; he put in his legs and his years. He travels, he trades, we share the profit. The loss falls on my capital. That is the custom.' },
          { who: 'minerva', text: 'A commenda, in effect: Islamic law called it qirad or mudaraba, and Jewish merchants used comparable forms. One partner’s money, the other’s labour.' },
          { who: 'p-pepper-barakat', text: 'And a scribe wrote down my terms, very clearly, which is more than I can say for the sea.' },
        ], gives: ['k-pepper-partnership'] },
        { id: 'aden-letter', label: 'Your letter to Aden', requires: ['b-pepper-sold'], lines: [
          { who: 'p-pepper-barakat', text: 'Yes, I wrote to the merchants of Aden. Let them know what he is. If he is honest, he will render account and they will forgive him. If not, nobody will trust him with a grain of salt.' },
          { who: 'okafor', text: 'He has taken him to court and to the court of gossip in the same month. Notice that, for the seminar.' },
        ], gives: ['s-pepper-gossip'] },
      ],
      present: [
        { source: 's-pepper-instructions', lines: [
          { who: 'p-pepper-barakat', text: '… “If the pepper fetches a good price in Aden, sell it there.” I said that? I said that. In a better year, with better knees.' },
          { who: 'p-pepper-barakat', text: 'Very well. He was allowed to sell. That does not mean he was allowed to tell me the sea ate it.' },
        ] },
        { source: 's-pepper-deposition', lines: [
          { who: 'p-pepper-barakat', text: 'There. Sold, by his own hand, in Aden. A witness before the court. What more do you want, a confession carved on the Nilometer?' },
        ] },
        { source: 's-pepper-damaged-copy', lines: [
          { who: 'p-pepper-barakat', text: 'Where did this come from? The geniza? My daughter gave away a letter to me? … Thirty-four the bahar. Deposited for my account. God forgive me, I wrote to Aden that he is a thief.' },
          { who: 'p-pepper-barakat', text: 'But where is the money? “Deposited”, he says. With whom? The water has eaten the name. Find me the name.' },
        ] },
        { source: 's-pepper-fustat-price', lines: [
          { who: 'p-pepper-barakat', text: 'Half as much again here as in Aden! He sold cheap and cheated me of the difference.' },
          { who: 'okafor', text: 'Before customs, camels, river freight, porters and risk. Follow the costs, not just the price.' },
        ] },
      ],
      shrug: 'I am an old man with one question: where is my pepper? That paper does not answer it.',
      barks: ['The sea writes a neat hand.', 'Mind the step.'],
    },
    {
      id: 'p-pepper-sitt',
      name: 'Sitt al-Husn',
      role: 'Barakat’s daughter, keeper of the household’s letters',
      composite: true,
      look: { skin: '#b9845e', robe: '#7a3a4a', trim: '#e0c070', hair: '#2a1a12', hat: 'veil', prop: 'basket' },
      anchor: 'roof',
      brief: 'Thirty, a widow who runs her father’s household. Reads a little Hebrew script, enough for blessings and names, not a merchant’s fast hand. Receives the letters, notes when each arrives. A second, soaked letter came a month after the first; she could not read it past the opening blessing and, as was proper, gave it to the beadle for the geniza. She has not told her father, who would shout. Reveals it when the player shows they have read the first letter properly.',
      greeting: [
        { who: 'p-pepper-sitt', text: 'You found the roof. Everyone in this family comes up here to sulk, so you are in good company. My father has told you about the sea.' },
      ],
      topics: [
        { id: 'household', label: 'The household’s letters', lines: [
          { who: 'p-pepper-sitt', text: 'Letters come up the river with the Qus boats. I keep them in this basket, newest on top, and I keep my father from reading them before he has eaten.' },
          { who: 'p-pepper-sitt', text: 'I can read the blessings and the names. The merchants write fast, and in a hand that looks like ants after rain.' },
        ] },
        { id: 'father', label: 'Your father', lines: [
          { who: 'p-pepper-sitt', text: 'He is not cruel, he is frightened. He is old, and that copper was half of what we have. When he is frightened he shouts, and when he shouts he stops reading.' },
        ] },
      ],
      present: [
        { source: 's-pepper-sea-letter', lines: [
          { who: 'p-pepper-sitt', text: 'You read past the first line. Good. Then I will tell you. A second letter came, a month later, by another boat. Soaked through. I could read only the blessing.' },
          { who: 'p-pepper-sitt', text: 'It had the Name on it, so I could not burn it. I gave it to Amram the beadle, for the storeroom. Do not tell my father. Or do, but not before supper.' },
        ], gives: ['k-pepper-copies'] },
        { source: 's-pepper-madmun', lines: [
          { who: 'p-pepper-sitt', text: 'So merchants always send more than one copy. Then the wet one was not a muddle. It was a second copy of something.' },
        ] },
        { source: 's-pepper-gossip', lines: [
          { who: 'p-pepper-sitt', text: 'He sent that? To Aden? Then half the port thinks Yahya is a thief, and Yahya has a mother there. We will have to unsay it, and unsaying travels slower than saying.' },
        ] },
      ],
      shrug: 'I keep letters, not secrets about that. Ask me about the post.',
      barks: ['Newest on top.'],
    },
    {
      id: 'p-pepper-amram',
      name: 'Amram the beadle',
      role: 'Beadle of the synagogue, keeper of the storeroom',
      composite: true,
      look: { skin: '#a8754e', robe: '#5a4a3a', trim: '#b0a080', hair: '#6a6a6a', hat: 'cap', prop: 'lamp', elder: true },
      anchor: 'synagogue',
      brief: 'Elderly, devout, fussy, kind. Believes writing that may bear the name of God must not be destroyed, and puts discarded papers in the storeroom. Will not let strangers rummage until they understand why the papers are there. Knows Sitt al-Husn brought a soaked letter last month and remembers where he put it.',
      greeting: [
        { who: 'p-pepper-amram', text: 'Shoes, shoes. Thank you. You want the storeroom. Everybody wants the storeroom, and nobody wants to know why it is there.' },
      ],
      topics: [
        { id: 'storeroom', label: 'The storeroom', lines: [
          { who: 'p-pepper-amram', text: 'Writing that may bear the Name must not be thrown on a fire or a midden. So it comes here, up the ladder, into the dark, and the dark keeps it.' },
          { who: 'p-pepper-amram', text: 'Prayer books, marriage contracts, a boy’s spelling, a merchant’s angry letter. God does not ask whether a page is important before He forbids us to burn it.' },
          { who: 'minerva', text: 'Hold on to that. The papers survive because they were thrown away. Ask what that does to the evidence.' },
        ], gives: ['s-pepper-geniza'] },
        { id: 'wet-letter', label: 'A soaked letter from Barakat’s house', requires: ['k-pepper-copies'], lines: [
          { who: 'p-pepper-amram', text: 'Sitt al-Husn’s wet letter? Of course I remember. It dripped on my sleeve. Wait here. Do not touch the ladder. I said do not touch the ladder.' },
          { who: 'p-pepper-amram', text: 'Here. Dry now, and stiff as a fish. Read it here, and give it back. It belongs to the dark.' },
        ], gives: ['s-pepper-damaged-copy'] },
      ],
      present: [
        { source: 's-pepper-damaged-copy', lines: [
          { who: 'p-pepper-amram', text: 'You see? If she had burnt it, you would have nothing. Reverence is a very good archivist, even when it means to be a rubbish heap.' },
        ] },
        { source: 's-pepper-sea-letter', lines: [
          { who: 'p-pepper-amram', text: 'Barakat’s famous letter. He read it aloud in the courtyard. Twice. With gestures.' },
        ] },
      ],
      shrug: 'That is a matter for merchants. I keep the dark.',
      barks: ['Shoes!', 'Do not touch the ladder.'],
    },
    {
      id: 'p-pepper-hatim',
      name: 'Hatim the keeper',
      role: 'Keeper of the merchants’ warehouse',
      composite: true,
      look: { skin: '#9a6a44', robe: '#6b5a2e', trim: '#3a3a3a', hair: '#1a1a1a', hat: 'turban', prop: 'tablet' },
      anchor: 'wakala',
      brief: 'Forties, Muslim, precise, dry, unflappable. Keeps the register of bales received, held and released, and the merchants’ deposits. Trusts his book over any merchant. Knows no bale of Barakat’s arrived this season and that news came of the wreck of Fayruz’s ship. Explains the representative of the merchants and the costs between Aden and Fustat.',
      greeting: [
        { who: 'p-pepper-hatim', text: 'Peace upon you. If you are here to shout, the merchants’ hour is after noon. If you are here to read, sit.' },
      ],
      topics: [
        { id: 'register', label: 'This season’s bales', lines: [
          { who: 'p-pepper-hatim', text: 'The register does not lie. Only the men who speak to it. Here: the Qus boats, the bales, the marks. Nothing under Barakat’s mark this season.' },
          { who: 'p-pepper-hatim', text: 'Which tells you what arrived here. It tells you nothing about what never set out for here.' },
        ], gives: ['s-pepper-register'] },
        { id: 'representative', label: 'The representative of the merchants', lines: [
          { who: 'p-pepper-hatim', text: 'In every great port there is a man the foreign merchants trust: he keeps their goods in his warehouse, takes in and sends on their letters, and acts for them while they are far away.' },
          { who: 'minerva', text: 'In Aden in these years that post was held by Madmun b. Hasan, a real man. Real letters of his survive, and they itemise what it cost to move pepper.' },
          { who: 'p-pepper-hatim', text: 'Customs, freight, porters, safekeeping. The road eats a merchant one small coin at a time.' },
        ], gives: ['k-pepper-representative', 's-pepper-madmun'] },
      ],
      present: [
        { source: 's-pepper-bale-mark', lines: [
          { who: 'p-pepper-hatim', text: 'Barakat’s crescent and crossed strokes. Last year two bales came in under it, from Aydhab. This year, none.' },
        ] },
        { source: 's-pepper-deposition', lines: [
          { who: 'p-pepper-hatim', text: 'If a witness saw that mark in the market of Aden, then the bales stopped in Aden. Aden is the great scale: everything from Malabar is weighed there first.' },
        ] },
        { source: 's-pepper-damaged-copy', lines: [
          { who: 'p-pepper-hatim', text: '“Deposited for your account.” A deposit in Aden is a promise held by a trusted man. Promises do not show in my register. They show when someone asks for them back.' },
        ] },
      ],
      shrug: 'It is not in my register, so it is not my business.',
      barks: ['The register does not lie.'],
    },
    {
      id: 'p-pepper-abulfadl',
      name: 'Abu l-Fadl the broker',
      role: 'Broker in the spice market',
      composite: true,
      look: { skin: '#a06a40', robe: '#8a4a1a', trim: '#e0b040', hair: '#3a2a1a', hat: 'turban', prop: 'none' },
      anchor: 'spice-market',
      brief: 'Fifties, Muslim, cheerful, a gossip and a calculator. Earns a fee on every sale. Knows Fustat pepper is dear this summer and hears Aden prices from travellers. Enjoys showing that prices in two cities are not a simple sum.',
      greeting: [
        { who: 'p-pepper-abulfadl', text: 'Pepper! Ginger! Cardamom for the lovesick! Ah, a reader. Readers never buy. Sit anyway, the gossip is free.' },
      ],
      topics: [
        { id: 'fustat', label: 'Pepper in Fustat', lines: [
          { who: 'p-pepper-abulfadl', text: 'Dear this summer, very dear. The travellers say half as much again as Aden’s spring price. Barakat stands there doing sums with his eyebrows.' },
        ], gives: ['s-pepper-fustat-price'] },
        { id: 'aden', label: 'Prices in Aden', requires: ['k-pepper-aden'], lines: [
          { who: 'p-pepper-abulfadl', text: 'Aden? Aden goes up and down like a camel’s back. When few ships come from Malabar, Aden pays like a bridegroom. When many come, like a widower.' },
          { who: 'minerva', text: 'Real India Book documents bear him out: pepper at 37 dinars a bahar in one, 24 in another. Here are the figures, with their limits.' },
        ], gives: ['s-pepper-prices'] },
      ],
      present: [
        { source: 's-pepper-damaged-copy', lines: [
          { who: 'p-pepper-abulfadl', text: 'Thirty-four in Aden, in a thin year? Take off customs, the Red Sea road, the camels, the river, porters, and me. He did no worse than Fustat, and he carried no risk up the river. A wise sale. Or a lucky one.' },
        ], gives: ['k-pepper-costs'] },
        { source: 's-pepper-prices', lines: [
          { who: 'p-pepper-abulfadl', text: 'Thirty-seven, “the highest price anyone obtained”? Every merchant obtains the highest price anyone obtained. In his letters.' },
        ] },
      ],
      shrug: 'Interesting, but nobody pays a fee for that.',
      barks: ['Cardamom for the lovesick!'],
    },
    {
      id: 'p-pepper-bishr',
      name: 'Bishr the porter',
      role: 'Porter at the Nile quay',
      composite: true,
      look: { skin: '#6e4a2e', robe: '#a89a7a', trim: '#5a4a3a', hair: '#1a1a1a', hat: 'wrap', prop: 'basket' },
      anchor: 'quay',
      brief: 'Twenties, strong, cannot read, remembers every mark and every rumour that comes off the boats. Paid by the load; his back aches; funny about it. Heard from the Qus boatmen that Fayruz’s ship sank with pepper of Yahya and of the house of Ibn Shuayb. Nobody asks porters anything, so he is pleased to be asked.',
      greeting: [
        { who: 'p-pepper-bishr', text: 'Mind your feet, this bale is indigo and it bites. You want something? Nobody wants anything from a porter except his back.' },
      ],
      topics: [
        { id: 'boats', label: 'Boats from Qus', lines: [
          { who: 'p-pepper-bishr', text: 'Everything from the Red Sea comes this way. Camels to Qus from Aydhab, then down the river to me. The boatmen talk the whole way, and I listen the whole time I carry.' },
        ], gives: ['k-pepper-aydhab'] },
        { id: 'wreck', label: 'The wreck', requires: ['k-pepper-wreck'], lines: [
          { who: 'p-pepper-bishr', text: 'Fayruz’s ship? Went down off Aden in the winter. The boatmen said the pepper was Yahya ibn Mubarak’s and the house of Ibn Shuayb’s. Nothing about Barakat.' },
          { who: 'p-pepper-bishr', text: 'But who listens to a porter? I told Barakat’s man and he said, “Carry, don’t talk.” So I carried.' },
        ], gives: ['k-pepper-other-ship'] },
      ],
      present: [
        { source: 's-pepper-bale-mark', lines: [
          { who: 'p-pepper-bishr', text: 'Crescent and two sticks: Barakat. I can’t read, but I know every mark on this river. Haven’t lifted that one since last year.' },
        ] },
      ],
      shrug: 'I carry them, I don’t read them. Try me with a bale.',
      barks: ['This bale bites.', 'Carry, don’t talk.'],
    },
    {
      id: 'p-pepper-hayyim',
      name: 'Hayyim the clerk',
      role: 'Clerk of the Jewish court',
      composite: true,
      look: { skin: '#b5835a', robe: '#2e3a4a', trim: '#8a8a9a', hair: '#4a3a2a', hat: 'cap', prop: 'quill' },
      anchor: 'court',
      brief: 'Thirties, scrupulous, proud of his formulas. Took the deposition Barakat requested. Will not discuss a case with strangers until they show they know of it; then explains exactly what a deposition can and cannot do. Insists on the difference between “saw” and “knew”.',
      greeting: [
        { who: 'p-pepper-hayyim', text: 'The court is not sitting. If you have a matter, come on Monday. If you have a question, it will cost you patience.' },
      ],
      topics: [
        { id: 'depositions', label: 'How depositions work', lines: [
          { who: 'p-pepper-hayyim', text: 'A party asks us to take testimony while a witness is here. We write what he says he saw, in his words, and two of us sign. Later, any court may read it.' },
          { who: 'p-pepper-hayyim', text: 'Merchants live far apart. A deposition lets a fact travel when the man who saw it cannot.' },
        ], gives: ['k-pepper-court'] },
      ],
      present: [
        { source: 's-pepper-sea-letter', lines: [
          { who: 'p-pepper-hayyim', text: 'Ah. That letter. Barakat brought it here in Elul and asked us to take testimony from anyone back from Aden. One came. Here, I may show you the deposition; it is not secret.' },
        ], gives: ['s-pepper-deposition'] },
        { source: 's-pepper-deposition', lines: [
          { who: 'p-pepper-hayyim', text: 'Read the words, not the shouting. He saw bales sold. He heard “by his instruction”. He did not see money, nor theft. The court records what was seen.' },
        ] },
        { source: 's-pepper-gossip', lines: [
          { who: 'p-pepper-hayyim', text: 'He wrote to Aden calling the man a thief, on the strength of our deposition? The deposition does not say thief. Men read documents with their tempers.' },
        ] },
      ],
      shrug: 'That is not before the court.',
      barks: ['Saw is not knew.'],
    },
    {
      id: 'p-pepper-yeshua',
      name: 'Yeshua the scribe',
      role: 'Copyist and letter-writer',
      composite: true,
      look: { skin: '#a9784f', robe: '#4a5a3a', trim: '#c0b070', hair: '#2a2a2a', hat: 'turban', prop: 'quill' },
      anchor: 'scribe',
      brief: 'Forties, vain about his hand, generous with explanations. Writes and copies letters in Judaeo-Arabic for merchants and keeps drafts in a copy-book. Wrote Barakat’s standing instructions three years ago and remembers them, because Barakat argued over every word. Knows letters went in several copies, and that a Muslim colleague makes Arabic-script copies for some clients.',
      greeting: [
        { who: 'p-pepper-yeshua', text: 'Careful of the ink, it is oak-gall and it is permanent, unlike most promises. You need a letter? A copy? A copy of a copy?' },
      ],
      topics: [
        { id: 'copies', label: 'Copies and scripts', lines: [
          { who: 'p-pepper-yeshua', text: 'One letter, three ships. If one sinks, the second arrives; if the second is late, the third. Merchants pay me three times to say one thing.' },
          { who: 'p-pepper-yeshua', text: 'Some want an Arabic-script copy as well; my colleague by the mosque writes those. Do not tell him his hand is better than mine.' },
          { who: 'minerva', text: 'A real letter from Yemen to India survives in exactly those two forms. Here it is, as described by scholars.' },
        ], gives: ['s-pepper-two-scripts', 'k-pepper-copies'] },
        { id: 'instructions', label: 'Barakat’s instructions', requires: ['k-pepper-partnership'], lines: [
          { who: 'p-pepper-yeshua', text: 'Barakat’s terms? I remember them. He argued over every word for an afternoon, then said “write whatever you like” and left. Here is my draft.' },
          { who: 'p-pepper-yeshua', text: 'Every agent wants the same formula: do as you see fit, for the one who is present sees what the absent does not. Real letters say it too.' },
        ], gives: ['s-pepper-instructions', 's-pepper-joseph'] },
      ],
      present: [
        { source: 's-pepper-joseph', lines: [
          { who: 'p-pepper-yeshua', text: '“Whatever you consider proper.” Yes. That phrase has paid for my house.' },
        ] },
        { source: 's-pepper-damaged-copy', lines: [
          { who: 'p-pepper-yeshua', text: '“The second of three copies.” Then the first is in Barakat’s house or on a ship, and the third is somewhere between here and Aden, drying out.' },
        ] },
      ],
      shrug: 'Beautifully written, I am sure, but not by me.',
      barks: ['Oak-gall ink.', 'A copy of a copy?'],
    },
  ],

  hotspots: [
    { anchor: 'nilometer-view', label: 'The Nilometer across the water', lines: [
      { who: 'narrator', text: 'Across the black water, the dome over the Nilometer on Roda island. Every year the river is measured there, and taxes with it.' },
      { who: 'minerva', text: 'The Nile has its calendar, and the ocean has another. Here is the whole road from Malabar to this terrace, with the seasons that rule it.' },
    ], gives: ['s-pepper-route-map'] },
    { anchor: 'wakala-yard', label: 'Bales in the yard', lines: [
      { who: 'narrator', text: 'Bales wrapped in palm matting, each painted with a sign. A camel kneels among them and chews with great disapproval.' },
      { who: 'narrator', text: 'Under a stack, an old wrapper from last season: a crescent over two crossed strokes, and a name.' },
    ], gives: ['s-pepper-bale-mark'] },
    { anchor: 'square', label: 'News by the fountain', lines: [
      { who: 'narrator', text: 'A news-crier repeats what the Qus boats brought: a ship lost off Aden in the winter, the ship of Fayruz, with pepper.' },
      { who: 'narrator', text: 'Three listeners agree it was the Venetians, the djinn and the price of grain, respectively.' },
    ], gives: ['k-pepper-wreck'] },
    { anchor: 'lane-2', label: 'A house in mourning', requires: ['k-pepper-wreck'], lines: [
      { who: 'narrator', text: 'A dark cloth over the door of the house of Ibn Shuayb. A servant says the family is mourning its goods: their pepper went down with Fayruz’s ship.' },
      { who: 'narrator', text: '“Ours and Yahya ibn Mubarak’s,” she says. “Barakat’s? No, that was on another ship, people say.”' },
    ], gives: ['k-pepper-other-ship'] },
    { anchor: 'mosque', label: 'Notaries of the Mosque of Amr', lines: [
      { who: 'narrator', text: 'Notaries at small tables draw up contracts for anyone who pays: a Muslim cloth-seller, a Christian dyer, a Jewish merchant who wants a second court on his side.' },
      { who: 'minerva', text: 'Geniza merchants used the qadi’s courts as well as their own. Keep that in mind when someone tells you courts did not matter.' },
    ] },
    { anchor: 'lane-1', label: 'A camel driver resting', lines: [
      { who: 'narrator', text: 'A camel driver back from Qus rubs his feet. “Aydhab to Qus, Qus to here. Weeks and weeks. The pepper travels slower than the gossip, and arrives in a worse temper.”' },
    ], gives: ['k-pepper-aydhab'] },
    { anchor: 'archive-door', label: 'The Archive’s reading desk', requires: ['b-pepper-sold'], lines: [
      { who: 'minerva', text: 'Four books on the desk. Two economists who quarrel, a historian who read the court papers, and the scholar who first read the letters as a society.' },
      { who: 'tavernier', text: 'You will need them in the seminar. Read the footnotes. The footnotes are where scholars keep their knives.' },
    ], gives: ['s-pepper-goitein', 's-pepper-greif', 's-pepper-edwards-ogilvie', 's-pepper-goldberg'] },
    { anchor: 'geniza', label: 'A notebook behind the papers', requires: ['d-pepper-survival'], lines: [
      { who: 'narrator', text: 'Behind the reconstructed bundles, wrapped in archival tissue, something that is not of the twelfth century: a cloth-bound notebook. Dr Halvorsen’s.' },
      { who: 'narrator', text: 'On the first page, in her hand: “Everything here survived because someone threw it away. Remember that when they ask you for certainty.”' },
      { who: 'minerva', text: 'She kept her doubts where documents survive. Of course she did.' },
    ], gives: ['k-pepper-notebook'] },
  ],

  hypotheses: [
    { id: 'h-pepper-sea', statement: 'Barakat’s pepper was lost at sea, as the agent’s letter seems to say.' },
    { id: 'h-pepper-fraud', statement: 'The agent sold Barakat’s pepper and pretended the sea took it, to keep the money.', heldBy: 'p-pepper-barakat' },
    { id: 'h-pepper-sold', statement: 'The agent sold the pepper in Aden under standing instructions; the “sea” letter concerned another consignment, and the letters crossed.' },
    { id: 'h-pepper-coalition', statement: 'Barakat could get justice only by rousing a closed coalition of merchants to shun the agent.', heldBy: 'vance' },
  ],

  relations: [
    { a: 's-pepper-sea-letter', b: 'h-pepper-sea', type: 'supports', why: 'On a first reading the letter reports pepper lost at sea, and Barakat read it that way.' },
    { a: 's-pepper-route-map', b: 's-pepper-sea-letter', type: 'dates', why: 'Shevat is mid-winter. Ships from Malabar were still arriving in Aden until spring, so the letter was written before the season’s cargoes were all in.' },
    { a: 's-pepper-damaged-copy', b: 's-pepper-sea-letter', type: 'explains', why: 'The later letter names the lost pepper: the agent’s own and the house of Ibn Shuayb’s, in Fayruz’s ship. Barakat’s came in another ship.' },
    { a: 's-pepper-damaged-copy', b: 'h-pepper-sold', type: 'supports', why: 'The agent reports the sale in Aden, at a high price, as instructed, with the proceeds deposited for Barakat.' },
    { a: 's-pepper-deposition', b: 's-pepper-damaged-copy', type: 'corroborates', why: 'An independent witness saw the bales sold in Aden in spring, and heard “by his instruction”: the same event the copy reports.' },
    { a: 's-pepper-deposition', b: 'h-pepper-fraud', type: 'supports', why: 'Read alone, after a letter of loss, a sale in Aden looks like deceit. That is why Barakat went to court.' },
    { a: 's-pepper-instructions', b: 'h-pepper-fraud', type: 'undermines', why: 'Barakat’s own terms allowed a sale in Aden at a good price. Selling was not theft.' },
    { a: 's-pepper-instructions', b: 'h-pepper-sold', type: 'supports', why: 'The instructions authorise exactly what the copy and the witness describe.' },
    { a: 's-pepper-joseph', b: 's-pepper-instructions', type: 'corroborates', why: 'A real Aden letter gives an agent the same latitude, with the same proverb about the man on the spot.' },
    { a: 's-pepper-madmun', b: 's-pepper-damaged-copy', type: 'explains', why: 'Real merchants sent several copies of a letter; several copies of one of Madmun’s survive. A second copy arriving late, by another route, is normal.' },
    { a: 's-pepper-prices', b: 'h-pepper-sold', type: 'supports', why: 'Aden prices swung widely, up to the high thirties in some years. A thin year could make selling in Aden sensible.' },
    { a: 's-pepper-fustat-price', b: 'h-pepper-fraud', type: 'supports', why: 'Fustat paid more this summer, so on Barakat’s reckoning the sale in Aden cost him money, a motive he reads as bad faith.' },
    { a: 's-pepper-register', b: 's-pepper-sea-letter', type: 'corroborates', why: 'Independent news by the Qus boats confirms that Fayruz’s ship foundered off Aden in the winter, with pepper aboard.' },
    { a: 's-pepper-bale-mark', b: 's-pepper-deposition', type: 'corroborates', why: 'The witness described Barakat’s mark; the wrapper shows a distinctive mark the market would know.' },
    { a: 's-pepper-geniza', b: 's-pepper-damaged-copy', type: 'explains', why: 'The soaked letter survives because, bearing the divine name, it went to the storeroom rather than the fire.' },
    { a: 's-pepper-two-scripts', b: 's-pepper-madmun', type: 'corroborates', why: 'Both show merchants duplicating letters, in copies and even in two scripts, against the hazards of distance.' },
    { a: 's-pepper-goitein', b: 's-pepper-instructions', type: 'explains', why: 'Trade among friends and partners ran on loose mandates and trust; detailed orders from Fustat would have been useless in Aden.' },
    { a: 's-pepper-greif', b: 'h-pepper-coalition', type: 'supports', why: 'Greif argued that traders enforced honesty through a coalition that collectively shunned cheats.' },
    { a: 's-pepper-edwards-ogilvie', b: 'h-pepper-coalition', type: 'undermines', why: 'Edwards and Ogilvie found no document showing such a coalition at work, and much use of formal legal mechanisms.' },
    { a: 's-pepper-deposition', b: 'h-pepper-coalition', type: 'undermines', why: 'Barakat’s first move was to the court. Whatever else he did, he did not rely on merchants’ shunning alone.' },
    { a: 's-pepper-gossip', b: 'h-pepper-coalition', type: 'supports', why: 'Barakat asks merchants in Aden to refuse to trust the agent: reputation used as a sanction, as Greif described.' },
    { a: 's-pepper-goldberg', b: 's-pepper-deposition', type: 'explains', why: 'Goldberg shows merchants pairing court testimony with letters and gossip; the deposition is one tool among several.' },
  ],

  breakthroughs: [
    {
      id: 'b-pepper-calendar',
      title: 'The calendar of the sea',
      text: 'The “sea took it” letter was written in mid-winter, before the season’s ships from Malabar had all reached Aden. Its writer could not yet know the fate of every cargo.',
      when: ['s-pepper-route-map|s-pepper-sea-letter|dates'],
      gives: ['k-pepper-before-arrival'],
      resolves: ['quay'],
    },
    {
      id: 'b-pepper-crossed',
      title: 'Letters that crossed',
      text: 'The lost pepper was the agent’s own and another house’s, in Fayruz’s ship. A later letter, sent in copies, reported Barakat’s pepper sold. One copy came soaked and went to the geniza unread, while Barakat’s accusations travelled the other way.',
      when: ['s-pepper-damaged-copy|s-pepper-sea-letter|explains', 'k-pepper-other-ship'],
      gives: ['k-pepper-crossed'],
      resolves: ['geniza'],
    },
    {
      id: 'b-pepper-sold',
      title: 'Sold in Aden',
      text: 'Two independent sources, the agent’s copy and a witness before the court, agree that Barakat’s marked pepper was sold in Aden in spring. The pepper was not lost at sea.',
      when: ['s-pepper-deposition|s-pepper-damaged-copy|corroborates', 's-pepper-bale-mark|s-pepper-deposition|corroborates'],
      resolves: ['court'],
    },
    {
      id: 'b-pepper-discretion',
      title: 'Discretion, not deceit',
      text: 'Barakat’s own instructions, like real Aden letters, left the agent free to sell where the price was good. The sale was within his authority.',
      when: ['s-pepper-instructions|h-pepper-fraud|undermines', 's-pepper-joseph|s-pepper-instructions|corroborates'],
      resolves: ['wakala'],
    },
    {
      id: 'b-pepper-verdict',
      title: 'A defensible account',
      text: 'You can now say what happened to the pepper, why the letters disagreed, and where your account runs out: the proceeds and the agent’s intentions remain beyond the documents.',
      when: ['d-pepper-what', 'd-pepper-letters'],
    },
  ],

  deductions: [
    {
      id: 'd-pepper-what',
      title: 'What happened to the pepper',
      template: 'The pepper bought at {0} reached {1} safely. There it was {2}, as Barakat’s standing instructions allowed, because of {3}.',
      blanks: [
        { accept: ['k-pepper-mangalore'], category: 'place' },
        { accept: ['k-pepper-aden'], category: 'place' },
        { accept: ['k-pepper-sale'], category: 'action' },
        { accept: ['k-pepper-aden-price'], category: 'quantity' },
      ],
      requires: ['b-pepper-sold', 'b-pepper-discretion'],
      solved: 'Barakat’s pepper was bought on the Malabar coast, arrived in Aden in a thin year and was sold there at a high price, within the agent’s authority. The pepper the sea took was someone else’s.',
    },
    {
      id: 'd-pepper-letters',
      title: 'Why the letters disagreed',
      template: '“The sea took it” meant {0}. That letter was {1}. The news of the sale followed in {2}, and Barakat’s accusation and the agent’s report {3}.',
      blanks: [
        { accept: ['k-pepper-other-ship'], category: 'thing' },
        { accept: ['k-pepper-before-arrival'], category: 'time' },
        { accept: ['k-pepper-copies'], category: 'thing' },
        { accept: ['k-pepper-crossed'], category: 'action' },
      ],
      requires: ['b-pepper-calendar', 'b-pepper-crossed'],
      solved: 'The first letter reported another cargo’s loss, in winter, before Barakat’s ship came in. The report of the sale went in copies by later ships; one arrived ruined. Meanwhile Barakat’s anger went to court and to Aden.',
    },
    {
      id: 'd-pepper-survival',
      title: 'What the geniza keeps',
      template: 'We can read the decisive letter only because of {0}. What survives is shaped by {1}, so the geniza’s silence about {2} proves nothing either way.',
      blanks: [
        { accept: ['k-pepper-geniza-practice'], category: 'cause' },
        { accept: ['k-pepper-survival'], category: 'cause' },
        { accept: ['k-pepper-proceeds'], category: 'thing' },
      ],
      requires: ['b-pepper-crossed', 'k-pepper-survival'],
      solved: 'The soaked copy survived because writing bearing the divine name went to the storeroom. The geniza keeps what Fustat households discarded, so it cannot tell us whether the money deposited in Aden was ever paid.',
    },
  ],

  judgements: [
    { id: 'j-pepper-sea', statement: 'Barakat’s pepper was lost at sea.', accept: ['unsupported'], why: 'The only “loss” letter refers to pepper in Fayruz’s ship; a later copy and an independent witness place Barakat’s pepper in the Aden market.' },
    { id: 'j-pepper-sold', statement: 'Barakat’s pepper was sold in Aden.', accept: ['strong'], why: 'Two independent sources agree, the agent’s copy and a court deposition with a recognisable mark. Neither is beyond doubt, but together they are strong.' },
    { id: 'j-pepper-other', statement: 'The “sea took it” letter concerned a different consignment.', accept: ['strong', 'plausible'], why: 'The later copy says so, the house in mourning and the porter’s gossip agree, and the letter’s own wording never names Barakat’s pepper. Most of this comes through the agent himself, so “strong” is the ceiling.' },
    { id: 'j-pepper-authority', statement: 'Selling in Aden was within the agent’s authority.', accept: ['strong', 'established'], why: 'Barakat’s own instructions allowed it, and real letters show such discretion was normal. Only the draft survives, not the fair copy.' },
    { id: 'j-pepper-fraud', statement: 'The agent meant to defraud Barakat.', accept: ['unsupported', 'uncertain'], why: 'Nothing shows intent to deceive: he reported the sale and asked for orders. But we cannot see the deposit, so honest people may stop at “uncertain”.' },
    { id: 'j-pepper-proceeds', statement: 'The proceeds are safely deposited in Aden, as the copy says.', accept: ['uncertain'], why: 'Only the agent asserts it, and the depositary’s name is lost. No surviving source can check it.' },
    { id: 'j-pepper-courts', statement: 'Geniza merchants used courts as well as reputation to manage agents.', accept: ['strong', 'established'], why: 'Court records and letters show both in use; the dispute among scholars is about their relative weight, not whether courts were used.' },
  ],

  seminar: {
    id: 'sem-pepper',
    title: 'Seminar: how did distant traders trust each other?',
    question: 'Did merchants like Barakat enforce trust mainly through a reputational coalition, or through courts, law and other formal mechanisms?',
    briefing: [
      'In 1989 the economist Avner Greif read Geniza letters of eleventh-century “Maghribi” traders as evidence of a coalition: merchants hired one another as agents and collectively refused to deal with cheats. Reputation made courts unnecessary. He developed the argument in a book in 2006.',
      'In 2012 Jeremy Edwards and Sheilagh Ogilvie returned to the documents and found no case of such collective punishment, but much use of courts and formal legal mechanisms, and of partners outside any closed group. The same year Jessica Goldberg showed merchants combining gossip, letters and court testimony as circumstances changed.',
      'Behind them all stands S. D. Goitein, who in 1967 described trade among “formal friends” who performed services for one another. Your case is a single partnership of the 1140s. Use it carefully.',
    ],
    positions: [
      { id: 'pos-coalition', text: 'A closed coalition of merchants enforced honesty by collective shunning; courts mattered little.', defensible: false, note: 'Greif’s model is a real position, but no document shows the coalition acting, and Barakat went to court first.' },
      { id: 'pos-courts', text: 'Courts and law enforced honesty, and reputation and gossip were incidental to how these merchants managed agents.', defensible: false, note: 'An overcorrection: the letters are full of reputation, and Barakat used gossip as a weapon too.' },
      { id: 'pos-mixed', text: 'Merchants combined friendship, reputation and formal legal tools, choosing among them case by case.', defensible: true, note: 'Close to Goldberg’s reading, and to what this case shows.' },
      { id: 'pos-friendship', text: 'Trust rested chiefly on bilateral “formal friendship”, with gossip and courts as back-ups.', defensible: true, note: 'Defensible if it gives courts and reputation a real role; it describes practice better than enforcement.' },
    ],
    rounds: [
      {
        by: 'tavernier',
        objection: 'If merchants relied on courts, why do their letters spend so much ink on honour, rumour and shame? Greif read exactly that ink.',
        responses: [
          { move: 'distinguish', text: 'Honour and courts were not rivals. Barakat went to court and wrote to Aden in one month: the deposition fixed a fact, and gossip spread it.', quality: 2, reply: 'Good. You separate what each instrument did, instead of crowning one of them.' },
          { move: 'concede', text: 'That is fair; the letters are full of reputation and honour, so perhaps courts mattered rather less to these merchants than I first claimed.', quality: 1, reply: 'You concede the ink, but not what the ink was for. Ask what the court gave Barakat that gossip could not.' },
          { move: 'dismiss', text: 'Letters exaggerate everything, so what merchants wrote about honour, rumour and shame can safely be set aside by historians.', quality: 0, reply: 'Then you have thrown away most of your evidence. Exaggeration is something to read, not a reason to stop reading.' },
        ],
      },
      {
        by: 'okafor',
        evidence: 's-pepper-deposition',
        objection: 'Here is your court: one traveller’s deposition, months after the event. Did it enforce anything? Or did it simply give Barakat ammunition for gossip?',
        responses: [
          { move: 'qualify', text: 'Both. The deposition enforced nothing alone, but it turned rumour into a record a judge could use: courts and reputation worked together.', quality: 2, reply: 'Yes. And notice you have moved your position. That is allowed, and in this room it is admired.', revise: 'pos-mixed' },
          { move: 'evidence', text: 'It fixed the fact of the sale in a form any court could read later, which is the kind of testimony Goldberg finds merchants using with letters.', quality: 2, reply: 'Well grounded. You use the document for what it can do, not for what Barakat wanted it to do.' },
          { move: 'restate', text: 'Courts enforced contracts in the medieval Mediterranean; that is simply what courts were for, here as everywhere else in the period.', quality: 0, reply: 'That is a definition, not an answer. What did this court actually do in this case?' },
        ],
      },
      {
        by: 'vance',
        evidence: 's-pepper-gossip',
        objection: 'Barakat asks the merchants of Aden to refuse the man “so much as a grain of salt”. That is a coalition sanction. Greif predicted exactly this.',
        responses: [
          { move: 'distinguish', text: 'Reputation, not yet a coalition. Greif needs a closed group that punishes together; this is one angry man’s request, and nobody is seen acting on it.', quality: 2, reply: 'Fair hit. You conceded the mechanism and denied the institution. I may borrow that.' },
          { move: 'concede', text: 'Yes, I accept that this letter shows a coalition at work: Greif’s model fits the case rather better than I had first thought.', quality: 1, reply: 'Generous, but too quick. A threat is evidence of a hope, not of an institution that delivered.' },
          { move: 'counterexample', text: 'Barakat also went to court and to the Muslim notaries by the mosque, so the coalition, if there was one, plainly was not enough by itself.', quality: 1, reply: 'The court is real evidence. The notaries are your inference: we only saw them working, not working for Barakat.' },
        ],
      },
      {
        by: 'wren',
        objection: 'Every letter you cite survived because someone threw it away in a synagogue storeroom. Can a discard pile tell you how trust was usually enforced?',
        responses: [
          { move: 'qualify', text: 'Only with care: it overrepresents Fustat households and letters that reached Fustat. It shows which tools were used, not how often each one worked.', quality: 2, reply: 'That is the right size of claim. Keep it that size when the Council asks you to make it bigger.' },
          { move: 'dismiss', text: 'The geniza holds hundreds of thousands of fragments, so any bias in what happened to survive will simply average itself out across so large a collection.', quality: 0, reply: 'Size does not cure bias. A very large biased sample is a very confident mistake.' },
          { move: 'clarify', text: 'It depends what “usually” means. Among Fustat’s Jewish merchants, perhaps it can; for all the traders on these routes, we cannot say.', quality: 1, reply: 'Good instinct to define terms. Now say why: who is missing from the storeroom?' },
        ],
      },
      {
        by: 'tavernier',
        objection: 'Greif studied eleventh-century Mediterranean traders. Your case is an India partnership of the 1140s. Are you entitled to use either as evidence about the other?',
        responses: [
          { move: 'distinguish', text: 'Not directly: period, route and partners differ. One case can show a coalition was not needed here; it cannot overturn a model of another century.', quality: 2, reply: 'Precisely judged. A single case can embarrass a theory without refuting it.' },
          { move: 'evidence', text: 'The same Geniza holds both groups of letters, and both show agents being given discretion; the comparison is safe enough for now.', quality: 1, reply: 'Shared archive, shared habits: that helps. But “safe enough” is doing a lot of quiet work there.' },
          { move: 'restate', text: 'Medieval traders were medieval traders, and human nature does not change very much from one century to the next, so the comparison holds.', quality: 0, reply: 'Human nature is the historian’s least useful constant. Institutions change; that is the whole question.' },
        ],
      },
    ],
    synthesis: [
      'The best answers kept two questions apart: what tools merchants had, and which tool settled a given dispute.',
      'Barakat used a court deposition and a campaign of gossip together; your case fits Goldberg’s reading better than either pure model.',
      'The geniza’s survival bias limits every answer: it shows Fustat’s discards, not the whole trading world.',
    ],
    scholars: [
      { name: 'Avner Greif', work: 'Reputation and Coalitions in Medieval Trade: Evidence on the Maghribi Traders', year: 1989, position: 'A reputation-based coalition with collective punishment enforced agency relations among eleventh-century Maghribi traders.' },
      { name: 'Jeremy Edwards and Sheilagh Ogilvie', work: 'Contract enforcement, institutions, and social capital: the Maghribi traders reappraised', year: 2012, position: 'No document shows such a coalition; the traders used formal legal mechanisms and non-exclusive networks.' },
      { name: 'Jessica L. Goldberg', work: 'Trade and Institutions in the Medieval Mediterranean: The Geniza Merchants and their Business World', year: 2012, position: 'Merchants managed agents with gossip and legal mechanisms together, and shifted strategies as risks changed.' },
      { name: 'S. D. Goitein', work: 'A Mediterranean Society, vol. 1: Economic Foundations', year: 1967, position: 'Much trade ran on “formal friendship”: reciprocal services among merchants alongside formal partnerships.' },
    ],
  },

  transfer: {
    id: 'tr-pepper',
    title: 'Held-out letter: the copper on the desert road',
    source: {
      id: 's-pepper-transfer',
      title: 'A letter from Aydhab',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Faraj ibn Yaʿqūb, agent at ʿAydhāb (composite)',
      date: 'c. 1142',
      place: 'ʿAydhāb',
      audience: 'His principal in Fustat',
      purpose: 'To report a loss and ask for more capital.',
      provenance: 'One copy only, recovered from the geniza; no reply survives.',
      translation: 'Composite teaching document modelled on India Book letters reporting losses on the Red Sea road (Goitein and Friedman 2008).',
      text: 'I write in haste from ʿAydhāb. The camel men who came in yesterday say the caravan carrying your copper was attacked on the road from Qus, and the copper is gone. I have not seen the place myself. Send me fifty dinars more, so that I can buy goods before the ships leave for Aden, or the season is lost. Your brother-in-law, who travels with the next caravan, can tell you more.',
      probes: [
        { id: 'basis', question: 'How does the writer know?', answer: 'From camel men, by his own admission: he did not see it. He also needs money from the reader, which gives him a reason to make the loss sound certain and the request urgent.' },
      ],
    },
    judgements: [
      { id: 'tj-pepper-saw', statement: 'The writer witnessed the attack.', accept: ['unsupported'], why: 'He says he did not see the place and reports what camel men said.' },
      { id: 'tj-pepper-lost', statement: 'The copper was lost on the road.', accept: ['uncertain'], why: 'One copy, hearsay, from a writer with a stake. It may well be true, but nothing here checks it.' },
      { id: 'tj-pepper-lie', statement: 'The writer is lying to obtain more money.', accept: ['unsupported'], why: 'An interest is a reason for caution, not evidence of a lie.' },
      { id: 'tj-pepper-route', statement: 'The letter shows goods for India moving by the Qus to ʿAydhāb road.', accept: ['strong', 'established'], why: 'Its geography matches the well-attested route, whatever happened to the copper.' },
    ],
    nextStep: [
      { text: 'Look for other copies and for letters from others on that caravan, and ask the brother-in-law to testify before a court.', best: true, feedback: 'Yes. Independent reports and a deposition from someone who travelled the road could test a single hearsay letter.' },
      { text: 'Write the copper off as lost and send the fifty dinars at once, since agents usually report their losses honestly.', best: false, feedback: 'You would be trusting one hearsay report from someone who wants your money. Check first; the season can wait a few days.' },
      { text: 'Write to every merchant in Aden at once that the agent is a thief, so that nobody there will trust him with goods again.', best: false, feedback: 'That is Barakat’s mistake. Reputation is a weapon that wounds the innocent as easily as the guilty.' },
      { text: 'Compare the price of copper in Fustat and in Aden that year, to see whether the agent had a motive to sell it secretly.', best: false, feedback: 'Prices can suggest a motive, but they cannot tell you whether the caravan was attacked. Start with witnesses.' },
    ],
  },

  epilogue: [
    { who: 'okafor', text: 'Sold in Aden, at a good price, with the money waiting on a stained promise. Follow the grain, I always say. Today it was pepper, and it went exactly where the price told it to.' },
    { who: 'tavernier', text: 'And the institutions behaved like institutions: a deposition, an instruction, a rumour, each doing a little. No single mechanism. The Council will hate that.' },
    { who: 'narrator', text: 'In Halvorsen’s notebook, a page headed “Fustat”: “Barakat’s letter survived because he was angry. The agent’s survived because it was ruined. Neither survived because it was true.”' },
    { who: 'minerva', text: 'She kept her doubts where the documents are. The Council keeps its certainties somewhere else.' },
    { who: 'narrator', text: 'A later page, in a hurried hand: “Cairo, 1324. The gold that fell. Teodor will want a number. Give him the informants first.”' },
    { who: 'vance', text: 'Was that my name? In her notebook? … I am modelling Cairo next. Gold, then plague. Come and tell me I’m wrong. You will enjoy it.' },
  ],

  apparatus: {
    established: [
      'The Geniza practice of storing discarded writings, and the survival of some 400,000 fragments.',
      'The route Fustat, Qus, ʿAydhāb, Aden, Malabar, and the monsoon pattern that governed it.',
      'Multi-copy letters, agents’ discretion, Aden accounts of costs, and widely varying pepper prices, all in real India Book documents.',
      'Maḍmūn b. Ḥasan’s post in Aden and Abraham Ben Yijū’s years in Mangalore.',
      'The use of courts, testimony and reputation by Geniza merchants.',
    ],
    inferred: [
      'That copies were usually sent by different ships, inferred from the practice.',
      'The bustle of the quay, warehouse and spice market at night, drawn from descriptions of Fustat and its trades.',
    ],
    disputed: [
      'Whether a reputational coalition (Greif) or formal legal mechanisms (Edwards and Ogilvie; Goldberg) mattered more in enforcing agency.',
      'How official the “representative of the merchants” was.',
      'How fixed Goitein’s “formal friendship” really was.',
    ],
    fictional: [
      'Barakat, Sitt al-Husn, Yahya, Amram, Hatim, Abu l-Fadl, Bishr, Hayyim, Yeshua and the house of Ibn Shuayb.',
      'The partnership, the shipwreck, the deposition, the letters of the case and all their figures.',
      'Dr Halvorsen’s notebook and the Archive frame.',
    ],
  },
};

export default pepper;
