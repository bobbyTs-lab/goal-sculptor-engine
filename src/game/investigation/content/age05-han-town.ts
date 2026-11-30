/**
 * CHRONICLE v4 · Age V · "Salt, Iron and Blame".
 *
 * A Han county town in the spring of 81 BCE, the year the court debated the
 * salt and iron monopolies. Salt prices have doubled; the magistrate blames a
 * merchant, a local scholar blames the monopolies. The town, its people and its
 * documents are composites; the debate, the policies and the scholarship are real.
 */
import type { Investigation } from '../types';

const GALE = { author: 'Esson M. Gale (trans.)', work: 'Discourses on Salt and Iron: A Debate on State Control of Commerce and Industry in Ancient China, Chapters I–XIX', year: 1931 };
const LOEWE = { author: 'Michael Loewe', work: 'Crisis and Conflict in Han China, 104 BC to AD 9', year: 1974, locator: 'ch. 3, “The Grand Inquest – 81 BC”' };
const WAGNER = { author: 'Donald B. Wagner', work: 'The State and the Iron Industry in Han China', year: 2001 };
const VG = { author: 'Richard von Glahn', work: 'The Economic History of China: From Antiquity to the Nineteenth Century', year: 2016 };
const WATSON = { author: 'Burton Watson (trans.)', work: 'Records of the Grand Historian of China', year: 1961 };
const SWANN = { author: 'Nancy Lee Swann (trans.)', work: 'Food and Money in Ancient China: The Earliest Economic History of China to A.D. 25', year: 1950 };

const salt: Investigation = {
  id: 'age05-salt',
  title: 'Salt, Iron and Blame',
  age: 5,
  map: 'age05-han-town',
  setting: 'A Han county town on the Yellow River plain · spring, 81 BCE (composite)',
  anchors: [
    { id: 'gate', describe: 'The south gate of a rammed-earth town wall, with a timber gate-tower, a posted notice board and a guard leaning on a halberd.' },
    { id: 'market', describe: 'The walled market square: rows of stalls under thatch, salt sold by measure from a counter, iron tools hung on racks, a crowd.' },
    { id: 'market-tower', describe: 'The market office: a two-storey timber tower with a drum, where a clerk chalks prices on a board.' },
    { id: 'salt-office', describe: 'The salt office: a tiled hall with a counter, measuring buckets, stacked sacks under a sealed door, and the clerk Fan at a low desk.' },
    { id: 'iron-office', describe: 'The iron office’s sale-room inside the walls: cast-iron ploughshares, hoes and spades laid out in rows, each the same size.' },
    { id: 'foundry', describe: 'The iron office’s works a few hundred paces outside the wall: a tall furnace, bellows, clay moulds, slag heaps, labourers in smoke.' },
    { id: 'yamen', describe: 'The county office: a walled compound with a gate, a raised hall and the magistrate Du at a lacquered table.' },
    { id: 'lockup', describe: 'A barred room by the county office where the carter Zhuang Lü is held, sitting on straw.' },
    { id: 'storeroom', describe: 'Zhuang’s storeroom: a mud-walled barn sealed with the magistrate’s strip, sacks of salt inside, each tied and stamped with a clay seal.' },
    { id: 'cart-yard', describe: 'Zhuang’s cart yard: empty sheds, wheel ruts, a single lame ox, harness hanging unused.' },
    { id: 'school', describe: 'A small teaching hall: bamboo books in bundles, a brazier, Master Hou drafting at a writing table.' },
    { id: 'post-station', describe: 'The post-station on the road: a stable, a runners’ bench, a rack of tied document bundles.' },
    { id: 'granary', describe: 'The county granary: round thatched bins on raised floors, half empty, a tally-keeper dozing.' },
    { id: 'fields', describe: 'Fields outside the gate: narrow strips of winter wheat and millet stubble, a farmhouse, Mother Liang with an old hoe.' },
    { id: 'shrine', describe: 'A small earth-god altar under an old tree, with offerings of millet and a clay figure.' },
    { id: 'inn', describe: 'A roadside inn with a hanging sign, travellers eating at low tables, a dog asleep in the doorway.' },
  ],
  sketchRegions: ['market', 'salt-office', 'foundry', 'post-station'],
  artDirection:
    'A Western Han county town in early spring: rammed-earth walls the colour of loess, timber gate-towers with tiled roofs and upturned eaves, thatched market stalls, grey-tiled offices with red-lacquered pillars. Low winter sun, dust, cold blue shadows; smoke from the iron works beyond the wall glowing orange at dusk. People in hemp tunics and leggings, officials in dark robes with sashes and caps, scholars with topknots under small caps, a few oxen and handcarts. Bamboo document bundles, clay seals, strings of round coins with square holes. Sketch regions begin as ink line drawings on silk and resolve into colour.',

  premise: [
    { who: 'minerva', text: 'Spring, 81 BCE. In the capital, officials and scholars are about to argue over the state’s salt and iron monopolies. Out here, a county town has a more immediate problem.' },
    { who: 'okafor', text: 'Salt has doubled in price since autumn. Farmers are refusing the iron office’s new ploughshares. The magistrate has arrested a merchant for hoarding. A local scholar says the monopolies are to blame.' },
    { who: 'vance', text: 'Okafor asked us to do this one together. I said I work faster alone. She said that was the point. So: partners?' },
    { who: 'okafor', text: 'Follow the grain, both of you. And the salt. And the carts. Prices are where everyone’s story meets everyone else’s.' },
    { who: 'minerva', text: 'The town and its people are composites. The debate, the policies and the arguments are real. Find out why salt doubled, and what the famous debate can and cannot tell you.' },
  ],
  goals: [
    { text: 'Read the magistrate’s arrest report.', done: 's-salt-arrest' },
    { text: 'Find out what was really in Zhuang’s storeroom.', done: 'b-salt-seal' },
    { text: 'Date the rise in the price of salt.', done: 'b-salt-carts' },
    { text: 'Learn why farmers refuse the new ploughshares.', done: 'b-salt-tools' },
    { text: 'Weigh the monopoly’s own part in the price.', done: 'b-salt-price' },
    { text: 'Decide what kind of text the Discourses are.', done: 'd-salt-text' },
    { text: 'Defend your account in the seminar.', done: 'seminar' },
    { text: 'Try the method on a document you have never seen.', done: 'transfer' },
  ],
  skills: ['corroboration', 'sourcing', 'causation', 'contextualization', 'historiography'],

  claims: [
    { id: 'c-salt-monopoly', text: 'Under Emperor Wu the Han state made the production and sale of salt and iron state monopolies, approved around 117 BCE, to raise revenue.', status: 'consensus', sources: [WAGNER, VG], note: 'Some accounts date the decision to 119 BCE.' },
    { id: 'c-salt-sang', text: 'Sang Hongyang, from a merchant family of Luoyang, rose through the monopolies to direct Han fiscal policy, became Imperial Counsellor in 87 BCE and was executed in 80 BCE after an alleged plot against the regent Huo Guang.', status: 'consensus', sources: [LOEWE] },
    { id: 'c-salt-junshu', text: 'Sang Hongyang’s “equable transport” moved tribute goods to where they fetched higher prices, using the state’s own transport, and a “balanced standard” was meant to check speculation in prices.', status: 'strong', sources: [LOEWE, VG, WATSON], note: 'How these offices worked in practice, and how widely, is less clear than their purpose.' },
    { id: 'c-salt-wars', text: 'Emperor Wu’s wars against the Xiongnu and other campaigns strained Han finances, the background to the monopolies.', status: 'consensus', sources: [WATSON, LOEWE] },
    { id: 'c-salt-debate', text: 'In 81 BCE an edict ordered the chancellor and imperial secretaries to confer with scholars recommended as “Worthies” and “Literati” about the grievances of the people; the monopolies were the main issue.', status: 'consensus', sources: [GALE, LOEWE] },
    { id: 'c-salt-sides', text: 'The Literati argued that the monopolies made the state compete with the people for profit and drew them from farming to trade; the Imperial Counsellor’s side argued that they paid for frontier defence and kept goods and prices steady.', status: 'consensus', sources: [GALE, LOEWE] },
    { id: 'c-salt-tools', text: 'In the Discourses, critics complain that state-made iron implements were crude, brittle and unsuited to farmers’ needs, and that buyers could not choose between good and bad.', status: 'consensus', sources: [WAGNER], note: 'Cited here from Wagner’s translation and discussion; Gale’s 1931 translation covers only the first nineteen chapters.' },
    { id: 'c-salt-outcome', text: 'After the debate the liquor monopoly was abolished, but the salt and iron monopolies were largely kept.', status: 'consensus', sources: [LOEWE, VG] },
    { id: 'c-salt-repeal', text: 'The salt and iron monopolies were briefly abolished in 44–41 BCE and then restored.', status: 'strong', sources: [VG] },
    { id: 'c-salt-huankuan', text: 'The Discourses on Salt and Iron were compiled by Huan Kuan decades after the debate, in the reign of Emperor Xuan, from records of it, in a form sympathetic to the Literati; they are a literary work, not minutes.', status: 'strong', sources: [GALE, LOEWE], note: 'The exact date of compilation is not known. How closely Huan Kuan followed any official record cannot now be checked.' },
    { id: 'c-salt-gale', text: 'E. M. Gale’s English translation of chapters 1–19 was published at Leiden in 1931; a further part followed in 1934.', status: 'consensus', sources: [GALE] },
    { id: 'c-salt-loewe', text: 'Michael Loewe described the factions of later Western Han politics as “Modernists”, who backed state power and the monopolies, and “Reformists”, who opposed them.', status: 'consensus', sources: [LOEWE] },
    { id: 'c-salt-ironworks', text: 'Monopoly-era ironworks were large-scale blast-furnace works, generally built close to cities.', status: 'strong', sources: [WAGNER], note: 'Wagner suggests that siting works near cities may have made it easier to control large numbers of convict labourers. The works’ exact distance from the walls in this reconstruction is invented.' },
    { id: 'c-salt-labour', text: 'Han state ironworks relied heavily on convict labour, alongside conscripted labourers; critics in the Discourses complained that the convicts were driven hard but their work was wasted.', status: 'strong', sources: [WAGNER], note: 'Proportions of convicts and conscripts varied and are poorly documented.' },
    { id: 'c-salt-marks', text: 'Some Han cast-iron objects carry cast inscriptions naming a commandery, which scholars associate with state iron offices.', status: 'strong', sources: [WAGNER] },
    { id: 'c-salt-small', text: 'Whether the monopoly drove out small-scale iron production is debated; Wagner suggests the state prohibition, not competition, ended some older techniques, while recent excavations of small workshops complicate the picture.', status: 'disputed', sources: [WAGNER] },
    { id: 'c-salt-shiji', text: 'Sima Qian (c. 145–c. 86 BCE) described Emperor Wu’s fiscal measures in the “Treatise on the Balanced Standard” (Shiji chapter 30), and Ban Gu’s Han history, finished in the first century CE, treats them in its “Treatise on Food and Money” (Hanshu chapter 24).', status: 'consensus', sources: [WATSON, SWANN] },
    { id: 'c-salt-state', text: 'Richard von Glahn argues that the state’s role in China’s economic history has been underweighted.', status: 'strong', sources: [VG] },
    { id: 'c-salt-tax', text: 'Han households owed a poll tax, usually paid in coin, as well as labour service, so farmers needed cash and many sold grain or other produce at market to get it.', status: 'strong', sources: [VG, LOEWE], note: 'That the poll tax was normally collected in coin is well attested; rates and practice changed over the dynasty, and how far farmers sold grain to meet it is inferred rather than measured.' },
    { id: 'c-salt-town', text: 'The county town, Magistrate Du, Zhuang Lü, Clerk Fan, Mother Liang, Master Hou, Runner Xiao, Black Ox and all the town’s documents and figures are invented.', status: 'fiction', sources: [] },
  ],

  sources: [
    {
      id: 's-salt-arrest',
      title: 'The magistrate’s arrest report',
      kind: 'legal',
      authenticity: 'composite',
      creator: 'County Magistrate Du (composite)',
      date: 'Second month, 81 BCE',
      place: 'The county office',
      audience: 'The commandery governor and his inspector',
      purpose: 'To explain the price of salt before the inspector arrives.',
      provenance: 'A draft on bamboo slips, still on the magistrate’s table.',
      translation: 'Composite teaching document modelled on Han administrative reports on wooden and bamboo slips.',
      text: 'Your servant reports: the price of salt in the county market has doubled since the tenth month. On inquiry, the merchant Zhuang Lü was found with many sacks of salt in his storeroom, withheld from sale. He has been detained for hoarding to raise prices. The storeroom is sealed. Your servant awaits instructions.',
      gives: ['k-salt-zhuang', 'k-salt-hoard', 'k-salt-doubled'],
      probes: [
        { id: 'motive', question: 'What does the magistrate need this report to do?', answer: 'Give the inspector a culprit. A hoarding merchant is a familiar villain, and blaming him blames nobody in the county office.' },
        { id: 'checked', question: 'Did anyone look at the sacks?', answer: 'The report says “many sacks”. It does not say whose seal they bore, who put them there, or why. Nobody asked.' },
      ],
    },
    {
      id: 's-salt-ledger',
      title: 'The salt office ledger',
      kind: 'record',
      authenticity: 'composite',
      creator: 'Clerk Fan of the salt office (composite)',
      date: 'Ninth month 82 BCE to second month 81 BCE',
      place: 'The salt office',
      audience: 'The commandery salt officials',
      purpose: 'To account for salt received, stored and sold, and its price.',
      provenance: 'Kept in the office; Fan produces it when asked about the seals.',
      translation: 'Composite teaching document modelled on Han office accounts and inventories on wooden slips.',
      text: 'Ninth month: received forty cartloads; sold at the fixed price. Tenth month: received twelve cartloads; carts for the remainder taken by the commandery. Placed in storage with the carter Zhuang Lü, under office seal, sixty sacks awaiting carts to the outlying markets. Eleventh month: received none. First month: by commandery order, the price raised to meet the year’s quota.',
      gives: ['k-salt-price-order', 'k-salt-monopoly'],
      probes: [
        { id: 'seal', question: 'Whose salt was in Zhuang’s storeroom?', answer: 'The office’s own: sixty sacks under office seal, stored with Zhuang because he had the space and, until the tenth month, the carts.' },
        { id: 'order', question: 'Why did the price rise in the first month?', answer: 'By order from the commandery, to meet a revenue quota. The monopoly set the price; nobody hoarded anything to do it.' },
      ],
    },
    {
      id: 's-salt-requisition',
      title: 'The commandery’s requisition order',
      kind: 'legal',
      authenticity: 'composite',
      creator: 'The commandery governor’s office (composite)',
      date: 'Tenth month, 82 BCE',
      place: 'The commandery seat',
      audience: 'All county offices',
      purpose: 'To gather carts and oxen to carry grain north under equable transport.',
      provenance: 'A copy kept in the post-station’s bundle of passed documents.',
      translation: 'Composite teaching document modelled on Han administrative orders and on the equable transport system described in the Discourses and the Shiji.',
      text: 'To the counties: under the equable transport, grain is to be carried to the northern frontier commanderies before the roads freeze. Each county is to provide carts, oxen and drivers in proportion to its households. Owners of carts are to deliver them to the commandery seat by the end of the month. Delay will be punished.',
      gives: ['k-salt-carts', 'k-salt-junshu', 'k-salt-tenth-month', 'k-salt-frontier'],
      probes: [
        { id: 'whose-carts', question: 'Whose carts were taken?', answer: 'Every private cart the county could find, including Zhuang’s. The same carts had carried salt from the office to the outlying markets.' },
        { id: 'purpose', question: 'Was the order unreasonable?', answer: 'Not from the commandery’s side: the frontier garrisons had to eat. The cost simply landed somewhere nobody in the commandery was looking.' },
      ],
    },
    {
      id: 's-salt-price-board',
      title: 'The market price board',
      kind: 'data',
      authenticity: 'composite',
      creator: 'The market office (composite)',
      date: 'Eighth month 82 BCE to second month 81 BCE',
      place: 'The county market',
      purpose: 'To record prices in the market by month.',
      provenance: 'Copied by the market clerk onto slips each month.',
      translation: 'Composite teaching document modelled on price records in Han administrative documents.',
      text: 'Salt, per measure: eighth month, steady; ninth, steady; tenth, rising; eleventh, twice the autumn price; first, twice and a little more. Millet: cheap at harvest, rising since winter, as every year. Iron ploughshares: fixed by the iron office, unchanged.',
      gives: ['k-salt-market'],
      probes: [
        { id: 'grain', question: 'Is the rise in salt like the rise in millet?', answer: 'No. Millet rises every winter, as stores run down; the board says so. Salt held steady through autumn and jumped in the tenth month. Something happened then.' },
        { id: 'measure', question: 'Does a price board tell you why?', answer: 'Never. It tells you when, and how much. Why is the historian’s job.' },
      ],
    },
    {
      id: 's-salt-petition',
      title: 'The villagers’ petition',
      kind: 'testimony',
      authenticity: 'composite',
      creator: 'Households of an outlying village, written for them by a hired scribe (composite)',
      date: 'First month, 81 BCE',
      place: 'Outside the county town',
      audience: 'The county magistrate',
      purpose: 'To ask for relief from salt prices and from the forced purchase of ploughshares.',
      provenance: 'Delivered to the county office, where it lies unanswered.',
      translation: 'Composite teaching document modelled on grievances reported in the Discourses on Salt and Iron and in Han documents.',
      text: 'We are poor households with no oxen. Salt comes no more to our village, and in the town it costs twice what it did. The iron office’s men say each household must take a new ploughshare at the office price, but the share is made for an ox team and too heavy for a man. We cannot use it and we cannot pay for it. We beg relief.',
      gives: ['k-salt-fixed-price'],
      probes: [
        { id: 'writer', question: 'Whose words are these?', answer: 'Partly the scribe’s: villagers paid someone who knew the forms. The grievances are theirs; the polish is his.' },
        { id: 'village', question: 'Why did salt stop coming to the village?', answer: 'The petition does not know. It knows only that the salt stopped. Its writers saw the effect, not the cause.' },
      ],
    },
    {
      id: 's-salt-memorial',
      title: 'Master Hou’s draft memorial',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Master Hou, local scholar recommended to court (composite)',
      date: 'Second month, 81 BCE',
      place: 'The county town',
      audience: 'The court, if he is allowed to speak',
      purpose: 'To argue for abolishing the monopolies.',
      provenance: 'Drafts on his writing table, much corrected.',
      translation: 'Composite teaching document modelled on the Literati’s arguments in the Discourses on Salt and Iron.',
      text: 'The ancients honoured farming as the root and despised trade as the branch. Now the state itself trades in salt and iron and competes with the people for profit. In my own county salt has doubled and farmers are forced to buy useless tools. Abolish the salt and iron offices and the equable transport, and the people will return to the root.',
      probes: [
        { id: 'evidence', question: 'How does he know why salt doubled?', answer: 'He assumes it. The doubling fits his argument, so he files it under the monopolies without asking about carts, seals or orders.' },
        { id: 'stake', question: 'Does he have interests of his own?', answer: 'His family owns land and tenants, and once did well from local trade. A critic of state trade can have interests of his own. That does not make him wrong; it makes him a witness with a view.' },
      ],
    },
    {
      id: 's-salt-ytl-opening',
      title: 'The Discourses: an edict and two sides',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Huan Kuan, compiler, from the debate of 81 BCE',
      date: 'Debate 81 BCE; compiled decades later, under Emperor Xuan',
      place: 'Chang’an',
      audience: 'Readers at court and among scholars',
      purpose: 'To record, and to shape the memory of, the great debate.',
      provenance: 'Transmitted as the Yantie lun (Discourses on Salt and Iron) in sixty chapters; chapters 1–19 translated by E. M. Gale (1931).',
      translation: 'Flagged paraphrase of the opening chapter, summarising arguments as reported by Loewe (1974) and Wagner (2001); not a quotation from Gale’s translation (1931).',
      text: 'In 81 BCE an edict orders the chancellor and imperial secretaries to confer with the recommended Worthies and Literati and ask them about the people’s grievances. The Literati answer that the salt, iron and liquor monopolies and the equable transport should be abolished: they set the state competing with the people for profit and turn people from farming to trade. The Imperial Counsellor replies that they pay for the defence of the frontier.',
      gives: ['k-salt-literati', 'k-salt-sang'],
      claims: ['c-salt-debate', 'c-salt-sides', 'c-salt-huankuan'],
      probes: [
        { id: 'who', question: 'Who wrote this down, and when?', answer: 'Huan Kuan, decades after the debate, in the reign of Emperor Xuan, working from records of it and openly sympathetic to the Literati. It reads like minutes; it was composed as an argument.', gives: ['k-salt-huankuan', 'k-salt-decades', 'k-salt-constructed'] },
        { id: 'local', question: 'Does it describe towns like this one?', answer: 'In general terms. The speakers argue about the empire. A single county’s salt price is beneath the dignity of the debate, and above its evidence.' },
      ],
    },
    {
      id: 's-salt-ytl-tools',
      title: 'The Discourses: crude tools',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Huan Kuan, compiler, voicing the Literati',
      date: 'Debate 81 BCE; compiled decades later, under Emperor Xuan',
      place: 'Chang’an',
      provenance: 'Yantie lun; the passage on state iron implements is discussed and translated in Wagner (2001).',
      translation: 'Flagged paraphrase following the sense of the passage as translated and discussed by Donald B. Wagner (2001); not a quotation.',
      text: 'The critics say that when families made iron tools privately, they took pride in their work and made what farmers needed. Now the state’s implements are mostly crude and coarse, hard and brittle, made to fill quotas, and buyers have no way to choose good from bad. Tools are scarce, and dear.',
      gives: ['k-salt-quota'],
      claims: ['c-salt-tools'],
      probes: [
        { id: 'measured', question: 'Did anyone measure the tools?', answer: 'No. These are complaints made in a debate by one side, written up by its sympathiser. They are evidence of what critics said, and plausibly of what some farmers felt.' },
      ],
    },
    {
      id: 's-salt-ytl-secretary',
      title: 'The Discourses: the Counsellor’s case',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Huan Kuan, compiler, voicing the Imperial Counsellor Sang Hongyang',
      date: 'Debate 81 BCE; compiled decades later, under Emperor Xuan',
      place: 'Chang’an',
      provenance: 'Yantie lun; arguments summarised in Loewe (1974) and Gale (1931).',
      translation: 'Flagged paraphrase of the Counsellor’s arguments as summarised by Loewe (1974); not a quotation.',
      text: 'The Counsellor answers that the frontier must be defended against the Xiongnu, and armies cost money. Before the monopolies, great families boiled salt and smelted iron, grew rich as lords and defied officials. The monopolies and the equable transport move goods to where they are needed, steady prices, and keep the profit for the state rather than for magnates.',
      gives: ['k-salt-frontier'],
      claims: ['c-salt-sides', 'c-salt-wars'],
      probes: [
        { id: 'voice', question: 'Is this how Sang Hongyang argued?', answer: 'It is how Huan Kuan made him argue. He is given strong points, but the Literati are given the moral high ground and often the last word. Sang was executed the year after the debate; he did not edit his lines.' },
      ],
    },
    {
      id: 's-salt-shiji',
      title: 'Sima Qian on the Balanced Standard',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Sima Qian, Grand Historian',
      date: 'Completed c. 90s BCE',
      place: 'Chang’an',
      provenance: 'Shiji chapter 30, “Treatise on the Balanced Standard”; translated by Burton Watson (1961).',
      translation: 'Flagged paraphrase of the treatise’s argument, following Watson’s translation (1961); not a quotation.',
      text: 'Sima Qian tells how the Han inherited a land exhausted by Qin, recovered under thrifty rulers until granaries and treasuries overflowed, and then spent it all on Emperor Wu’s wars and works. To refill the treasury the state sold ranks, debased and reformed coinage, took over salt and iron, and set up the equable transport and the balanced standard under Sang Hongyang. His account is pointedly unenthusiastic.',
      claims: ['c-salt-shiji', 'c-salt-wars', 'c-salt-junshu'],
      probes: [
        { id: 'bias', question: 'Was Sima Qian neutral?', answer: 'No historian is. He served Emperor Wu and suffered under him, and his treatise lets the policies condemn themselves. Read it as a contemporary’s critical judgement, not a ledger.' },
      ],
    },
    {
      id: 's-salt-hanshu',
      title: 'Ban Gu’s Treatise on Food and Money',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Ban Gu and his family, historians of the Han',
      date: 'First century CE',
      place: 'Luoyang',
      provenance: 'Hanshu chapter 24; translated by Nancy Lee Swann (1950).',
      translation: 'Flagged paraphrase of the treatise’s account, following Swann’s translation (1950); not a quotation.',
      text: 'A century and more after the debate, Ban Gu’s history surveys Han economic policy: the monopolies of Emperor Wu, Sang Hongyang’s measures, the debate of 81 BCE and what followed, when the liquor monopoly was abandoned while salt and iron stayed in state hands.',
      claims: ['c-salt-shiji', 'c-salt-outcome'],
      probes: [
        { id: 'distance', question: 'How close was Ban Gu to the events?', answer: 'Not close: he wrote over a century later, using court records and earlier histories, Sima Qian’s among them. Agreement between Ban Gu and Sima Qian is not always independent corroboration.' },
      ],
    },
    {
      id: 's-salt-implement',
      title: 'A cast-iron ploughshare',
      kind: 'object',
      authenticity: 'object',
      creator: 'A Han state iron office',
      date: 'Western Han, after c. 117 BCE',
      place: 'Northern China',
      provenance: 'Type known from excavated Han ironworks and burials; some such pieces carry cast marks naming a commandery.',
      text: 'A V-shaped cast-iron share, made to cap the wooden blade of a plough, heavy and broad: a tool for a plough drawn by oxen. It was cast in a reusable mould, one of thousands of the same shape and size. A raised mark on its face names the commandery of the office that made it.',
      gives: ['k-salt-ox-teams'],
      claims: ['c-salt-marks', 'c-salt-ironworks'],
      probes: [
        { id: 'quality', question: 'Does the object show it was crude or brittle?', answer: 'Not by looking. Cast iron is hard and can be brittle; quality varied by works and by batch. One share cannot settle a complaint about thousands.', gives: ['k-salt-fixed-price'] },
        { id: 'user', question: 'Who could use it?', answer: 'A household with an ox, or a team, and a plough to fit. A household with a hoe and two hands had little use for it.' },
      ],
    },
    {
      id: 's-salt-loewe',
      title: 'Loewe: Modernists and Reformists',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Michael Loewe',
      date: '1974',
      place: 'London',
      provenance: 'Crisis and Conflict in Han China, 104 BC to AD 9 (1974), chapter 3, “The Grand Inquest – 81 BC”.',
      text: 'Loewe described later Western Han politics as a long contest between “Modernists”, who backed strong central government, active fiscal policy and the monopolies, and “Reformists”, who appealed to the moral example of antiquity and wanted the state to step back. He treated the debate of 81 BCE as a set piece in that contest.',
      claims: ['c-salt-loewe', 'c-salt-debate'],
      probes: [
        { id: 'labels', question: 'Are the labels Han labels?', answer: 'No. “Modernist” and “Reformist” are Loewe’s terms, not Han ones. Useful handles for Han factions; modern ones.' },
      ],
    },
    {
      id: 's-salt-wagner',
      title: 'Wagner: the state and the iron industry',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Donald B. Wagner',
      date: '2001',
      place: 'Copenhagen',
      provenance: 'The State and the Iron Industry in Han China (2001).',
      text: 'Wagner combined texts and archaeology. Monopoly ironworks were large blast-furnace works near cities, run largely with convict labour, casting standard implements in quantity. He asks why the monopoly was set up, and why it provoked such strong and lasting opposition.',
      claims: ['c-salt-ironworks', 'c-salt-labour', 'c-salt-small'],
      probes: [
        { id: 'limits', question: 'Can archaeology prove the tools were worse?', answer: 'Not directly. It shows scale, method and standardisation. Whether a farmer found a share worse than the old local one is a question about use, not metal.' },
      ],
    },
  ],

  clues: [
    { id: 'k-salt-zhuang', label: 'Zhuang the carter', category: 'person' },
    { id: 'k-salt-huankuan', label: 'Huan Kuan', category: 'person' },
    { id: 'k-salt-literati', label: 'the Literati', category: 'person' },
    { id: 'k-salt-sang', label: 'Sang Hongyang', category: 'person' },
    { id: 'k-salt-market', label: 'the county market', category: 'place' },
    { id: 'k-salt-frontier', label: 'the northern frontier', category: 'place' },
    { id: 'k-salt-tenth-month', label: 'the tenth month', category: 'time' },
    { id: 'k-salt-decades', label: 'decades after the debate', category: 'time' },
    { id: 'k-salt-seal', label: 'the salt office’s own seal', category: 'thing' },
    { id: 'k-salt-carts', label: 'the carts and oxen', category: 'thing' },
    { id: 'k-salt-ox-teams', label: 'ox teams', category: 'thing' },
    { id: 'k-salt-hoard', label: 'hoarding', category: 'action' },
    { id: 'k-salt-quota', label: 'cast in standard sizes, to quota', category: 'action' },
    { id: 'k-salt-junshu', label: 'the equable transport', category: 'institution' },
    { id: 'k-salt-monopoly', label: 'the salt monopoly', category: 'institution' },
    { id: 'k-salt-doubled', label: 'a doubled salt price', category: 'quantity' },
    { id: 'k-salt-fixed-price', label: 'a fixed official price', category: 'quantity' },
    { id: 'k-salt-price-order', label: 'a price raised by order', category: 'cause' },
    { id: 'k-salt-constructed', label: 'an argument composed afterwards', category: 'cause' },
  ],

  characters: [
    {
      id: 'p-salt-du',
      name: 'Magistrate Du',
      role: 'County magistrate',
      composite: true,
      look: { skin: '#d9b48a', robe: '#2a2a3a', trim: '#8a2a2a', hair: '#1a1a1a', hat: 'cap', prop: 'scroll' },
      anchor: 'yamen',
      brief: 'Forties, conscientious, nervous, ambitious. The commandery inspector arrives in days and salt prices are the talk of the market. Arrested Zhuang because a hoarding merchant is a story everyone believes. Forwarded the commandery’s requisition order himself and has not connected it to salt. Embarrassed, then helpful, when shown it.',
      greeting: [
        { who: 'p-salt-du', text: 'Ah, the inspector’s people? No? Then you are the other kind of trouble. Sit. Everyone in this county has an opinion about salt, and I have to write mine down.' },
      ],
      topics: [
        { id: 'report', label: 'The arrest', lines: [
          { who: 'p-salt-du', text: 'Salt doubles, and a merchant has a barn full of salt. I am not a sage, but I can add. Zhuang is held, the barn is sealed, the report is drafted.' },
          { who: 'p-salt-du', text: 'The Counsellor at court says merchants corner goods and the state must stop them. Who am I to disagree with the Counsellor?' },
          { who: 'vance', text: 'Neat. Too neat? I’ll look at the barn. You look at the paperwork. Meet in the middle and pretend we both thought of it.' },
        ], gives: ['s-salt-arrest'] },
        { id: 'inspector', label: 'The inspector', lines: [
          { who: 'p-salt-du', text: 'He comes to see whether the county is orderly. Disorder is a price. A price needs a culprit. I would prefer the culprit not to be me.' },
        ] },
      ],
      present: [
        { source: 's-salt-requisition', lines: [
          { who: 'p-salt-du', text: 'That order came through this office. I sent the runners out with it myself. Every cart in the county went north in the tenth month.' },
          { who: 'p-salt-du', text: '… And the salt went to the outlying markets on those carts. Heaven help me, I arrested the man for not owning the carts I took from him.' },
        ] },
        { source: 's-salt-ledger', lines: [
          { who: 'p-salt-du', text: 'The office’s own seal on the sacks? Then the hoard is the state’s hoard. I cannot report that the state was hoarding. Can I? What does one write?' },
        ] },
        { source: 's-salt-petition', lines: [
          { who: 'p-salt-du', text: 'Yes, yes, the petition. I have not answered it because I do not know what to say. “The salt will come back when the carts do” is not a sentence that wins promotions.' },
        ] },
      ],
      shrug: 'Very interesting. It does not help me with the inspector.',
      barks: ['A price needs a culprit.'],
    },
    {
      id: 'p-salt-zhuang',
      name: 'Zhuang Lu',
      role: 'Carter and storekeeper, under arrest',
      composite: true,
      look: { skin: '#c99a6a', robe: '#6a5a3a', trim: '#3a2a1a', hair: '#2a2a2a', hat: 'wrap', prop: 'none' },
      anchor: 'lockup',
      brief: 'Fifties, a carter with a barn and, until autumn, four carts and eight oxen. Rented his barn to the salt office for its sacks awaiting carts. His carts were requisitioned in the tenth month. Not a saint: he did well carrying for anyone who paid, and resents officials. Says the sacks are not his but cannot prove it from a cell until shown the office’s ledger.',
      greeting: [
        { who: 'p-salt-zhuang', text: 'Come to look at the hoarder? Here I am, hoarding straw. Very profitable. The rats are my partners.' },
      ],
      topics: [
        { id: 'sacks', label: 'The sacks in your barn', lines: [
          { who: 'p-salt-zhuang', text: 'Not mine. Never were. The salt office pays me to keep them dry until they can be carted out. Look at the seals, if anyone ever bothers to look at anything.' },
        ] },
        { id: 'carts', label: 'Your carts', lines: [
          { who: 'p-salt-zhuang', text: 'Gone north in the tenth month, oxen and all, for the equable transport. The frontier eats grain, and my oxen eat my profits on the way.' },
          { who: 'p-salt-zhuang', text: 'I used to carry the office’s salt to the villages. No carts, no salt in the villages. Any child could tell you. Nobody asks children either.' },
        ], gives: ['k-salt-carts'] },
      ],
      present: [
        { source: 's-salt-ledger', lines: [
          { who: 'p-salt-zhuang', text: 'There. “Under office seal, sixty sacks.” Read that to the magistrate, slowly, in a loud voice.' },
        ] },
        { source: 's-salt-memorial', lines: [
          { who: 'p-salt-zhuang', text: 'Master Hou wants the offices abolished so the great families can boil salt again. His uncle’s family boiled salt before the monopoly. Fine people. Charged what they liked.' },
        ] },
        { source: 's-salt-ytl-secretary', lines: [
          { who: 'p-salt-zhuang', text: '“Merchants corner goods.” Some do. I cornered rats. If the state wanted fair prices it could start by giving me back my oxen.' },
        ] },
      ],
      shrug: 'I am a carter in a cell. That means nothing to me.',
      barks: ['The rats are my partners.'],
    },
    {
      id: 'p-salt-fan',
      name: 'Clerk Fan',
      role: 'Clerk of the salt office',
      composite: true,
      look: { skin: '#d4ad80', robe: '#3a4a3a', trim: '#a08a5a', hair: '#1a1a1a', hat: 'cap', prop: 'brush' },
      anchor: 'salt-office',
      brief: 'Thirties, careful, defensive about the office, loyal to procedure. Knows deliveries collapsed in the tenth month, that sixty sacks wait in Zhuang’s barn under office seal, and that the commandery ordered a higher price in the first month to meet its quota. Shows the ledger once the player knows about the seals; admits the price order only reluctantly.',
      greeting: [
        { who: 'p-salt-fan', text: 'The office sells salt at the price set by the office. If you have come to complain about the price, the office regrets the price. Next.' },
      ],
      topics: [
        { id: 'office', label: 'How the office works', lines: [
          { who: 'p-salt-fan', text: 'Salt comes from the works in carts, we store it, we sell it at the fixed price, we send the money up. Private boiling is forbidden. The state takes the profit the great families used to take.' },
          { who: 'p-salt-fan', text: 'Is that bad? The frontier is defended with it. Ask the soldiers whether they prefer salt cheap or the Xiongnu here.' },
        ], gives: ['k-salt-monopoly'] },
        { id: 'seals', label: 'The sealed sacks', requires: ['k-salt-seal'], lines: [
          { who: 'p-salt-fan', text: 'Those are ours. Of course they are ours. Sixty sacks, waiting for carts that the commandery took. Here, the ledger. Do not smudge it.' },
          { who: 'vance', text: 'I told you the seals mattered. You told me the dates mattered. We are both insufferable and both right.' },
        ], gives: ['s-salt-ledger'] },
      ],
      present: [
        { source: 's-salt-price-board', lines: [
          { who: 'p-salt-fan', text: 'Twice the autumn price in the eleventh month: that is scarcity, not us. No carts, no salt on the counter, people pay what they must to the few who have any.' },
          { who: 'p-salt-fan', text: 'The first month … that was us. The commandery ordered a higher price to make the year’s quota. I did not write the order. I only obeyed it.' },
        ], gives: ['k-salt-price-order'] },
        { source: 's-salt-petition', lines: [
          { who: 'p-salt-fan', text: 'Ploughshares are the iron office, not mine. But the salt part is true. The villages have had nothing since the carts went.' },
        ] },
      ],
      shrug: 'That is not a matter for the salt office.',
      barks: ['Next.', 'Do not smudge it.'],
    },
    {
      id: 'p-salt-ox',
      name: 'Black Ox',
      role: 'Conscript labourer at the iron works',
      composite: true,
      look: { skin: '#a87a50', robe: '#4a3a2a', trim: '#2a2a2a', hair: '#1a1a1a', hat: 'wrap', prop: 'pick' },
      anchor: 'foundry',
      brief: 'Twenty-five, serving a term of labour at the iron works; a farmer’s son, sooty, sardonic, strong. Explains the moulds, the quotas, the standard sizes and that the shares are made for ox-drawn ploughs on big estates and state farms. Sympathises with farmers; has no love for the works. Nickname from his size and his temper.',
      greeting: [
        { who: 'p-salt-ox', text: 'Don’t stand there, the slag spits. You’re not a foreman. Good. Foremen don’t ask questions; they count.' },
      ],
      topics: [
        { id: 'moulds', label: 'How the shares are made', lines: [
          { who: 'p-salt-ox', text: 'One mould, one shape, a thousand times. The office sets the quota, we pour until we hit it. Nobody asks what a farmer needs. The mould doesn’t know there are farmers.' },
          { who: 'minerva', text: 'A historian has studied exactly this: the monopoly’s large works, their labour and their standard products. Here is his account.' },
        ], gives: ['k-salt-quota', 's-salt-wagner'] },
        { id: 'who', label: 'Who uses them', lines: [
          { who: 'p-salt-ox', text: 'Big shares for big ploughs, and big ploughs need oxen. Fine for an estate with teams. My father has two hands and a hoe; give him one of these and he’d use it as a doorstop.' },
        ], gives: ['k-salt-ox-teams'] },
      ],
      present: [
        { source: 's-salt-ytl-tools', lines: [
          { who: 'p-salt-ox', text: '“Crude and coarse, made to fill quotas.” Some scholar said that at court? He’s been here, then. Or his tenants told him.' },
        ] },
        { source: 's-salt-implement', lines: [
          { who: 'p-salt-ox', text: 'That’s ours. Look, the mark of the commandery. Good iron, mostly. Wrong tool for half the people who are made to buy it.' },
        ] },
      ],
      shrug: 'Can’t eat it, can’t pour it. Don’t know.',
      barks: ['The slag spits.'],
    },
    {
      id: 'p-salt-liang',
      name: 'Mother Liang',
      role: 'Farmer, head of a household without an ox',
      composite: true,
      look: { skin: '#b8885a', robe: '#7a6a4a', trim: '#4a5a3a', hair: '#5a5a5a', hat: 'scarf', prop: 'sickle', elder: true },
      anchor: 'fields',
      brief: 'Fifties, widowed, farms with her son and daughter-in-law. Pays the poll tax in coin, so sells grain cheap at harvest and buys dear later. No ox. Was told by the village head that each household must take an iron office ploughshare. Practical, funny, unsentimental. Carries the village petition. Withholds that the iron office’s men threatened the village head until shown the ploughshare itself.',
      greeting: [
        { who: 'p-salt-liang', text: 'If you have come to sell me something, I have nothing. If you have come to buy something, I have less. Sit on that stone, it’s the comfortable one.' },
      ],
      topics: [
        { id: 'salt', label: 'Salt', lines: [
          { who: 'p-salt-liang', text: 'Salt used to come to the village on a cart. Since winter, no cart. So I walk to town and pay double, and lose a day, and my pickles sulk.' },
          { who: 'p-salt-liang', text: 'Here. The village paid a scribe to write this. He charged us as if it were poetry.' },
        ], gives: ['s-salt-petition'] },
        { id: 'tax', label: 'Money', lines: [
          { who: 'p-salt-liang', text: 'The tax wants coin, so at harvest I sell millet when everyone sells millet, cheap. In spring I buy back what I need, dear. Prices go up every spring. That is not news. Salt doubling is news.' },
        ] },
      ],
      present: [
        { source: 's-salt-implement', lines: [
          { who: 'p-salt-liang', text: 'That thing. The iron office’s men came with the village head and said every household takes one, at the office price. The head said no, at first. Then he said yes, very quickly.' },
          { who: 'p-salt-liang', text: 'We have no ox. It sits behind the door. My son calls it the official.' },
        ] },
        { source: 's-salt-memorial', lines: [
          { who: 'p-salt-liang', text: 'Master Hou writes about the root and the branch. I am the root. Nobody asked the root.' },
        ] },
      ],
      shrug: 'Paper. Can you eat it? Then I can’t help you with it.',
      barks: ['My pickles sulk.', 'Nobody asked the root.'],
    },
    {
      id: 'p-salt-hou',
      name: 'Master Hou',
      role: 'Local scholar, recommended as a Literatus',
      composite: true,
      look: { skin: '#dbb890', robe: '#5a3a5a', trim: '#d0c090', hair: '#2a2a2a', hat: 'topknot', prop: 'book' },
      anchor: 'school',
      brief: 'Thirties, learned, earnest, eloquent, from a landed family. Has been recommended to the capital and is drafting a memorial blaming the monopolies for everything, including this county’s salt. Sincere about farmers’ suffering, blind to logistics. Concedes the immediate cause when shown the requisition, but keeps his principle.',
      greeting: [
        { who: 'p-salt-hou', text: 'You come at a good moment. I am explaining to the bamboo why the state should not be a merchant. The bamboo agrees. It is very easy to persuade.' },
      ],
      topics: [
        { id: 'memorial', label: 'Your memorial', lines: [
          { who: 'p-salt-hou', text: 'Farming is the root, trade the branch. When the state trades in salt and iron it waters the branch and starves the root. Look at this county: salt doubled, farmers forced to buy useless tools.' },
        ], gives: ['s-salt-memorial'] },
        { id: 'debate', label: 'The debate at court', lines: [
          { who: 'p-salt-hou', text: 'The Counsellor will say the frontier needs money. We will say virtue needs no frontier. One of us will be thought wise by posterity. I have hopes.' },
          { who: 'minerva', text: 'Posterity did keep a version of the debate, the Discourses on Salt and Iron. Here are two passages, one for each side. Ask who wrote them down.' },
        ], gives: ['s-salt-ytl-tools', 's-salt-ytl-secretary'] },
      ],
      present: [
        { source: 's-salt-requisition', lines: [
          { who: 'p-salt-hou', text: 'The carts went north in the tenth month … and the salt doubled in the tenth month. I see. My memorial blames the right system for the wrong week.' },
          { who: 'p-salt-hou', text: 'But who sends the carts north? The equable transport. The state trading again. I shall revise my facts and keep my conclusion.' },
        ] },
        { source: 's-salt-ytl-opening', lines: [
          { who: 'p-salt-hou', text: 'A record of the debate, written decades later by a friend of my side? Then I may yet win the argument after losing it. That is the advantage of having friends who write.' },
        ] },
      ],
      shrug: 'The classics are silent on that, and so am I.',
      barks: ['The root and the branch.'],
    },
    {
      id: 'p-salt-xiao',
      name: 'Runner Xiao',
      role: 'Runner at the post-station',
      composite: true,
      look: { skin: '#c8956a', robe: '#8a6a3a', trim: '#3a3a3a', hair: '#1a1a1a', hat: 'wrap', prop: 'staff' },
      anchor: 'post-station',
      brief: 'Nineteen, fast, chatty, proud of knowing what every document says without being allowed to read it. Carries orders between commandery and counties. Keeps the post-station’s bundle of passed documents. Remembers that the requisition order came through in the tenth month and that every cart went north.',
      greeting: [
        { who: 'p-salt-xiao', text: 'Whatever it is, I ran it here. Orders, reports, a love letter once, very badly sealed. What do you need?' },
      ],
      topics: [
        { id: 'news', label: 'News from the capital', lines: [
          { who: 'p-salt-xiao', text: 'They say the Counsellor Sang will argue with the scholars in front of the whole court. Bets at the inn say he wins on points and loses on manners.' },
        ], gives: ['k-salt-sang'] },
        { id: 'orders', label: 'Orders about carts', requires: ['k-salt-carts'], lines: [
          { who: 'p-salt-xiao', text: 'Carts? The requisition. Tenth month, for the equable transport, grain to the frontier before the frost. I ran it to every county. Here is our copy.' },
          { who: 'okafor', text: 'There it is. Follow the grain: it went north on the salt’s carts.' },
        ], gives: ['s-salt-requisition'] },
      ],
      present: [
        { source: 's-salt-arrest', lines: [
          { who: 'p-salt-xiao', text: 'The magistrate wants me to run that to the commandery tomorrow. Shall I run slowly?' },
        ] },
      ],
      shrug: 'I just run things. Never ran that.',
      barks: ['Shall I run slowly?'],
    },
  ],

  hotspots: [
    { anchor: 'gate', label: 'An edict at the gate', lines: [
      { who: 'narrator', text: 'A copy of an imperial edict, posted by the gate: the court will hear the Worthies and Literati on the grievances of the people.' },
      { who: 'minerva', text: 'The debate it announced was later written up as the Discourses on Salt and Iron. Here is how that text opens.' },
    ], gives: ['s-salt-ytl-opening'] },
    { anchor: 'market-tower', label: 'The price board', lines: [
      { who: 'narrator', text: 'The market clerk chalks prices on a board under the drum. He copies them onto slips at the end of each month, and grumbles about it.' },
    ], gives: ['s-salt-price-board'] },
    { anchor: 'storeroom', label: 'Sealed sacks', lines: [
      { who: 'narrator', text: 'Through a gap in the barn wall: sacks of salt, tied and stamped with clay seals.' },
      { who: 'vance', text: 'Look at the seals. That isn’t a merchant’s mark. That’s an office seal. Whose office?' },
    ], gives: ['k-salt-seal'] },
    { anchor: 'cart-yard', label: 'Empty cart sheds', lines: [
      { who: 'narrator', text: 'Four empty sheds, deep ruts, harness gathering dust, one lame ox who looks at you as if you are the reason.' },
    ], gives: ['k-salt-carts'] },
    { anchor: 'iron-office', label: 'Ploughshares in rows', lines: [
      { who: 'narrator', text: 'Rows of identical cast-iron shares, each with a raised mark. An official dozes beside a sign: price fixed by the office.' },
    ], gives: ['s-salt-implement'] },
    { anchor: 'granary', label: 'Half-empty granary', lines: [
      { who: 'narrator', text: 'Half the bins are empty. The tally-keeper wakes long enough to say the county’s grain went north with the carts in the tenth month.' },
    ], gives: ['k-salt-frontier'] },
    { anchor: 'shrine', label: 'The earth-god altar', lines: [
      { who: 'narrator', text: 'Millet offerings, a clay figure, a scrap of cloth tied to the tree. Someone has added a pinch of salt: an expensive prayer.' },
      { who: 'minerva', text: 'Ordinary people rarely wrote. Their concerns reach us through officials, scholars and objects like this. Remember who is speaking for whom.' },
    ] },
    { anchor: 'inn', label: 'Gossip at the inn', lines: [
      { who: 'narrator', text: 'Travellers argue over the debate at court. One says Sang Hongyang is a genius; another says he is a merchant’s son and it shows. A third says the noodles are cold.' },
    ], gives: ['k-salt-sang'] },
    { anchor: 'archive-door', label: 'The Archive’s reading desk', requires: ['b-salt-carts'], lines: [
      { who: 'minerva', text: 'Two Han histories and a modern historian, set out for you. Sima Qian lived through these policies; Ban Gu looked back on them; Michael Loewe named the sides.' },
    ], gives: ['s-salt-shiji', 's-salt-hanshu', 's-salt-loewe'] },
  ],

  hypotheses: [
    { id: 'h-salt-hoard', statement: 'A merchant hoarded salt to force up the price.', heldBy: 'p-salt-du' },
    { id: 'h-salt-monopoly', statement: 'The state monopoly, by its nature, caused the rise in price.', heldBy: 'p-salt-hou' },
    { id: 'h-salt-transport', statement: 'Requisitioning carts for the equable transport stalled salt deliveries and drove the price up.' },
    { id: 'h-salt-frontier', statement: 'The monopolies were a defensible way to pay for frontier defence.', heldBy: 'p-salt-fan' },
    { id: 'h-salt-transcript', statement: 'The Discourses on Salt and Iron record what was actually said at court in 81 BCE.' },
  ],

  relations: [
    { a: 's-salt-arrest', b: 'h-salt-hoard', type: 'supports', why: 'A merchant’s barn full of salt while prices double looks like hoarding, which is why the magistrate wrote it up that way.' },
    { a: 's-salt-ledger', b: 's-salt-arrest', type: 'explains', why: 'The sacks in Zhuang’s barn were the salt office’s own, stored under office seal while they waited for carts.' },
    { a: 's-salt-ledger', b: 'h-salt-hoard', type: 'undermines', why: 'The “hoard” belonged to the state and was waiting for transport, not withheld by a merchant.' },
    { a: 's-salt-requisition', b: 's-salt-price-board', type: 'dates', why: 'The carts were taken in the tenth month, exactly when salt began to rise after a steady autumn.' },
    { a: 's-salt-requisition', b: 'h-salt-transport', type: 'supports', why: 'Every private cart in the county went north for the equable transport, including those that carried salt.' },
    { a: 's-salt-ledger', b: 'h-salt-transport', type: 'supports', why: 'Deliveries fell from forty cartloads to twelve, then none, “carts taken by the commandery”.' },
    { a: 's-salt-ledger', b: 'h-salt-monopoly', type: 'supports', why: 'In the first month the office raised the price by commandery order to meet its quota: the monopoly’s own pricing added to the rise.' },
    { a: 's-salt-petition', b: 'h-salt-monopoly', type: 'supports', why: 'Villagers complain of dear salt and forced purchase of the iron office’s ploughshares.' },
    { a: 's-salt-price-board', b: 's-salt-petition', type: 'corroborates', why: 'The market board independently records salt at twice the autumn price, as the villagers say.' },
    { a: 's-salt-ytl-tools', b: 's-salt-petition', type: 'corroborates', why: 'The critics at court made the same complaints about state tools, from a different place and a different kind of source.' },
    { a: 's-salt-implement', b: 's-salt-petition', type: 'explains', why: 'A heavy share made for ox-drawn ploughs is of little use to a household with no ox.' },
    { a: 's-salt-wagner', b: 's-salt-implement', type: 'explains', why: 'Monopoly works cast standard implements in quantity, in reusable moulds, to quotas set by the office.' },
    { a: 's-salt-memorial', b: 'h-salt-monopoly', type: 'supports', why: 'Master Hou attributes the doubling to the monopolies, though he never asks about carts or seals.' },
    { a: 's-salt-ytl-secretary', b: 'h-salt-frontier', type: 'supports', why: 'The Counsellor argues that the monopolies pay for the armies on the frontier and keep profit from magnates.' },
    { a: 's-salt-shiji', b: 'h-salt-frontier', type: 'supports', why: 'Sima Qian, no admirer, still shows the fiscal need: wars and works had emptied the treasury before the monopolies.' },
    { a: 's-salt-loewe', b: 'h-salt-frontier', type: 'explains', why: 'Loewe’s “Modernists” defended the monopolies as instruments of state power and frontier policy, not as profiteering.' },
    { a: 's-salt-ytl-opening', b: 'h-salt-transcript', type: 'supports', why: 'It opens like a record: a dated edict, named sides, speeches in turn.' },
    { a: 's-salt-ytl-secretary', b: 'h-salt-transcript', type: 'undermines', why: 'The speeches are polished and balanced, with the Literati given the moral high ground: the shape of an argument composed afterwards by their sympathiser.' },
  ],

  breakthroughs: [
    {
      id: 'b-salt-seal',
      title: 'The state’s own hoard',
      text: 'The sacks in Zhuang’s barn bore the salt office’s seal. They were the office’s stock, waiting for carts. The merchant hoarded nothing.',
      when: ['s-salt-ledger|s-salt-arrest|explains', 'k-salt-seal'],
      resolves: ['market'],
    },
    {
      id: 'b-salt-carts',
      title: 'The carts went north',
      text: 'Salt held steady until the tenth month, when the commandery took every cart for the equable transport. The price rose with the requisition, not with any hoard.',
      when: ['s-salt-requisition|s-salt-price-board|dates'],
      resolves: ['post-station'],
    },
    {
      id: 'b-salt-tools',
      title: 'The wrong tool',
      text: 'The iron office cast heavy shares for ox teams, to quota, at a fixed price, and pressed them on households without oxen. The critics at court described the same grievance.',
      when: ['s-salt-implement|s-salt-petition|explains', 's-salt-ytl-tools|s-salt-petition|corroborates'],
      resolves: ['foundry'],
    },
    {
      id: 'b-salt-price',
      title: 'Two causes, one price',
      text: 'Scarcity from the requisition doubled the price; then the monopoly raised its own price by order. Logistics and policy, together, not merchants.',
      when: ['s-salt-ledger|h-salt-monopoly|supports', 's-salt-requisition|h-salt-transport|supports'],
      resolves: ['salt-office'],
    },
    {
      id: 'b-salt-verdict',
      title: 'A defensible account',
      text: 'You can explain the town’s prices, and you know what the famous debate is: a powerful argument, written later by one side’s friend, that cannot measure what the monopolies did to towns like this one.',
      when: ['d-salt-sacks', 'd-salt-tools', 'd-salt-text'],
    },
  ],

  deductions: [
    {
      id: 'd-salt-sacks',
      title: 'What was in the barn',
      template: 'The sacks in Zhuang’s barn bore {0}. They were waiting for {1}, which the commandery had taken in {2} for {3}.',
      blanks: [
        { accept: ['k-salt-seal'], category: 'thing' },
        { accept: ['k-salt-carts'], category: 'thing' },
        { accept: ['k-salt-tenth-month'], category: 'time' },
        { accept: ['k-salt-junshu'], category: 'institution' },
      ],
      requires: ['b-salt-seal', 'b-salt-carts'],
      solved: 'The salt was the state’s own, stuck in a barn because the state had taken the carts to feed the frontier. The magistrate arrested the man whose carts he had requisitioned.',
    },
    {
      id: 'd-salt-tools',
      title: 'Why the ploughshares sit behind doors',
      template: 'Farmers refused the new shares because they were {0}, for {1}, and sold at {2}.',
      blanks: [
        { accept: ['k-salt-quota'], category: 'action' },
        { accept: ['k-salt-ox-teams'], category: 'thing' },
        { accept: ['k-salt-fixed-price'], category: 'quantity' },
      ],
      requires: ['b-salt-tools'],
      solved: 'Standard tools for estates with oxen, sold at a set price to households that had none: a real grievance, whatever the quality of the iron.',
    },
    {
      id: 'd-salt-text',
      title: 'What kind of text the Discourses are',
      template: 'The Discourses were compiled by {0}, {1}, in sympathy with {2}. They are {3}, not a transcript.',
      blanks: [
        { accept: ['k-salt-huankuan'], category: 'person' },
        { accept: ['k-salt-decades'], category: 'time' },
        { accept: ['k-salt-literati'], category: 'person' },
        { accept: ['k-salt-constructed'], category: 'cause' },
      ],
      requires: ['s-salt-ytl-opening', 's-salt-ytl-secretary'],
      solved: 'Huan Kuan wrote up the debate decades later, from records, as a literary argument that favours the Literati. It is superb evidence for what each side could say, and weak evidence for what happened in any one county.',
    },
  ],

  judgements: [
    { id: 'j-salt-hoard', statement: 'Zhuang hoarded salt to raise the price.', accept: ['unsupported'], why: 'The sacks were the office’s, under office seal, stored with him while they waited for carts.' },
    { id: 'j-salt-carts', statement: 'The requisition of carts was a main cause of the rise.', accept: ['strong'], why: 'The timing matches, the ledger records the fall in deliveries, and three independent witnesses describe the carts going north.' },
    { id: 'j-salt-order', statement: 'The monopoly’s own pricing added to the rise in the first month.', accept: ['strong', 'established'], why: 'The office ledger records the price raised by commandery order. One document, but an internal one with no reason to invent it.' },
    { id: 'j-salt-empire', statement: 'The monopolies raised the price of salt across the empire.', accept: ['uncertain', 'plausible'], why: 'Critics said so, and monopoly pricing makes it plausible, but the Discourses are rhetoric and our town is one composite case.' },
    { id: 'j-salt-transcript', statement: 'The Discourses record the words spoken at court.', accept: ['unsupported'], why: 'They were compiled decades later by a sympathiser of one side, as a literary work.' },
    { id: 'j-salt-purpose', statement: 'The monopolies were introduced chiefly to raise revenue for the state.', accept: ['established', 'strong'], why: 'Both sides of the debate, Sima Qian and modern historians agree on the fiscal purpose; they disagree about its costs.' },
  ],

  seminar: {
    id: 'sem-salt',
    title: 'Seminar: did the monopolies impoverish the people?',
    question: 'Did the Han salt and iron monopolies impoverish ordinary people, or were they a defensible way to pay for the state?',
    briefing: [
      'In 81 BCE Literati summoned to court attacked the monopolies; the Imperial Counsellor Sang Hongyang defended them. The liquor monopoly fell; salt and iron stayed. Huan Kuan’s Discourses on Salt and Iron, compiled decades later, preserve the arguments; E. M. Gale translated the first nineteen chapters in 1931.',
      'Michael Loewe (1974) read the debate as a set piece between “Modernists” and “Reformists”. Donald Wagner (2001) studied the iron monopoly through texts and archaeology. Richard von Glahn (2016) argues that the state’s economic role has been underweighted, and notes that the monopolies, briefly repealed in 44–41 BCE, came back.',
      'Your town gives you a local case. Use it, and remember what it cannot represent.',
    ],
    positions: [
      { id: 'pos-impoverish', text: 'The monopolies impoverished ordinary people, as the Literati said, and the revenue they raised did not justify that cost.', defensible: false, note: 'Rests heavily on one side’s rhetoric, written up by its sympathiser, and ignores the fiscal case.' },
      { id: 'pos-necessity', text: 'The monopolies were a fiscal necessity for a state at war, and the complaints made against them were mostly scholarly prejudice.', defensible: false, note: 'Dismisses real grievances that your town documents, such as forced purchase of unsuitable tools.' },
      { id: 'pos-both', text: 'They paid for real needs, while their costs fell unevenly on households like Liang’s; the sources cannot measure the net effect.', defensible: true, note: 'Matches both the town’s evidence and the limits of the Discourses.' },
      { id: 'pos-local', text: 'Their effects varied by place and season; in our town, logistics more than doctrine drove the spike.', defensible: true, note: 'Defensible for the town, but it must not quietly become a claim about the empire.' },
    ],
    rounds: [
      {
        by: 'okafor',
        objection: 'Who paid? A doubled salt price falls on every household. Does it matter to Mother Liang whether the profit went to the state or to a merchant?',
        responses: [
          { move: 'distinguish', text: 'To her purse, little. To the explanation, a lot: lost carts caused the first doubling and an order the second, and each needs its own remedy.', quality: 2, reply: 'Yes. Incidence and cause are separate questions, and you kept them apart.' },
          { move: 'concede', text: 'You are right that it makes no real difference to her purse; for the people who paid, the question of cause hardly matters in the end.', quality: 1, reply: 'It matters to anyone who wants to fix it. Concede the hardship, not the analysis.' },
          { move: 'dismiss', text: 'Salt was only a small part of what a farming household spent in a year, so even a doubled price cannot really have hurt anyone.', quality: 0, reply: 'Ask Mother Liang. Salt is small until it is unaffordable, and the petition says it was.' },
        ],
      },
      {
        by: 'vance',
        evidence: 's-salt-shiji',
        objection: 'Sima Qian, who disliked these policies, still shows the treasury empty after Emperor Wu’s wars. Without the monopolies, what pays for the frontier?',
        responses: [
          { move: 'concede', text: 'Granted: the revenue was real and so was the frontier. My point is narrower: the costs were real too, and they fell on people who were not asked.', quality: 2, reply: 'That is a concession that strengthens you. I will steal it for my Canon draft.' },
          { move: 'counterexample', text: 'The liquor monopoly was abolished after the debate and the frontier still held, so the other monopolies were clearly not essential to its defence either.', quality: 1, reply: 'Liquor went; salt and iron, the big earners, stayed. Your example cuts both ways.' },
          { move: 'restate', text: 'The monopolies harmed ordinary people: that remains the main thing the evidence shows, whatever the treasury needed.', quality: 0, reply: 'Saying it again is not answering my question about who pays for the armies.' },
        ],
      },
      {
        by: 'wren',
        evidence: 's-salt-ytl-opening',
        objection: 'Your evidence for the people’s suffering is largely a debate written up some thirty years later by a friend of the Literati. What is that evidence of?',
        responses: [
          { move: 'qualify', text: 'Of what critics could argue, and perhaps of grievances they heard. For what happened, I rely on the town’s records and claim less about the empire.', quality: 2, reply: 'Good. You have narrowed your claim to what your sources can carry, and changed position to do it.', revise: 'pos-both' },
          { move: 'evidence', text: 'The villagers’ petition makes the same complaints as the Literati, so the Discourses are confirmed by an independent source from the countryside.', quality: 1, reply: 'Similar complaints are welcome, but one composite county is not the empire, and petitions have their own scribes.' },
          { move: 'dismiss', text: 'It is the only detailed account of the debate that survives; historians have no real choice but to take it at its word on these points.', quality: 0, reply: 'Having only one source is a reason for more caution, not less.' },
        ],
      },
      {
        by: 'sato',
        objection: 'Texts say state tools were crude. Do you know the tools were worse, or only that critics said so? What would the ground have to show?',
        responses: [
          { move: 'clarify', text: 'Only that critics said so, and that the shares suited ox teams. Proving “worse” needs tools from before and after the monopoly, tested for wear.', quality: 2, reply: 'Now you are designing a study instead of quoting a speech. Good.' },
          { move: 'evidence', text: 'Excavated monopoly works were large and standardised, which supports the complaint that tools were made to quota and so were worse than those made before.', quality: 1, reply: 'Standardised, yes. Worse is another claim. Large works can make good iron.' },
          { move: 'restate', text: 'Both the Discourses and the villagers’ petition say the tools were crude, and two sources that agree with each other ought to be enough.', quality: 0, reply: 'Two sources that share a viewpoint are an echo, not a measurement.' },
        ],
      },
    ],
    synthesis: [
      'The strongest answers separated who paid, what caused the price, and what the state bought with it.',
      'The Discourses are superb evidence for arguments, weak evidence for outcomes; your town’s documents carried the local case.',
      'Claims about the whole empire needed more humility than claims about one county.',
    ],
    scholars: [
      { name: 'Esson M. Gale', work: 'Discourses on Salt and Iron: A Debate on State Control of Commerce and Industry in Ancient China, Chapters I–XIX', year: 1931, position: 'Translated the first nineteen chapters, presenting the work as a debate over state control of commerce and industry.' },
      { name: 'Michael Loewe', work: 'Crisis and Conflict in Han China, 104 BC to AD 9', year: 1974, position: 'Read Han politics as a contest between “Modernists”, who backed state power and the monopolies, and “Reformists”, who opposed them.' },
      { name: 'Donald B. Wagner', work: 'The State and the Iron Industry in Han China', year: 2001, position: 'Studied the iron monopoly through texts and archaeology: large state works, why the monopoly was set up, and the strong opposition it provoked.' },
      { name: 'Richard von Glahn', work: 'The Economic History of China: From Antiquity to the Nineteenth Century', year: 2016, position: 'The state’s role in China’s economy has been underweighted; the monopolies were central fiscal tools, restored after a brief repeal.' },
    ],
  },

  transfer: {
    id: 'tr-salt',
    title: 'Held-out document: a frontier report',
    source: {
      id: 's-salt-transfer',
      title: 'A report from a frontier commandery',
      kind: 'legal',
      authenticity: 'composite',
      creator: 'An official of a northern frontier commandery (composite)',
      date: '82 BCE',
      place: 'A northern frontier commandery',
      audience: 'The court',
      purpose: 'To ask for more grain shipments.',
      provenance: 'A single report, surviving in a later compilation; no reply survives.',
      translation: 'Composite teaching document modelled on Han frontier administrative reports.',
      text: 'Your servant reports: grain at the garrisons now costs three times the price of the interior. Merchants who bring grain demand ruinous prices. Unless more carts are sent under the equable transport before the frost, the soldiers will go hungry and the frontier will be weakened.',
      probes: [
        { id: 'want', question: 'What does the writer want?', answer: 'More carts and grain. Reports that ask for resources have reasons to make shortages sound severe and to blame someone other than the office.' },
      ],
    },
    judgements: [
      { id: 'tj-salt-triple', statement: 'Grain at the garrisons cost three times the interior price.', accept: ['uncertain', 'plausible'], why: 'Frontier prices were surely higher, but one interested official’s round figure needs checking.' },
      { id: 'tj-salt-merchants', statement: 'Merchants caused the high frontier prices.', accept: ['unsupported'], why: 'The report blames merchants without evidence; distance, season and demand explain high frontier prices without villains.' },
      { id: 'tj-salt-need', statement: 'The frontier garrisons depended on grain carried from the interior.', accept: ['strong', 'established'], why: 'This is the premise of the equable transport and of both sides’ arguments in the debate.' },
    ],
    nextStep: [
      { text: 'Look for the garrisons’ own grain-issue records, and for prices noted in other documents from that commandery.', best: true, feedback: 'Yes. Independent local records can test the figure and the blame, as the market board and ledger did in your town.' },
      { text: 'Accept the figure as it stands, since an official reporting to the court would not have risked inventing his numbers.', best: false, feedback: 'Officials reporting upwards had every reason to shape numbers. Check before you accept.' },
      { text: 'Read what the Literati said about merchants in the Discourses, and use their account to decide who was really to blame.', best: false, feedback: 'You would be answering one interested source with another. Neither was at the garrison.' },
      { text: 'Calculate how many carts the frontier really needed, using the soldiers’ rations and numbers given in the report itself.', best: false, feedback: 'A useful exercise later, but it builds on the report’s own claims before you have tested them.' },
    ],
  },

  epilogue: [
    { who: 'okafor', text: 'Carts, seals, an order and a mould. Not a villain in sight, and still a family pays double for salt. That is what economic history usually looks like.' },
    { who: 'vance', text: 'I found the seals; you found the dates. I want that in writing, in the Canon, in a footnote. A large one.' },
    { who: 'vance', text: 'Seriously, though. I’d have filed it as “monopoly bad” or “merchant bad” by lunch. Working with you is slower. It is also better. Partners again?' },
    { who: 'minerva', text: 'Huan Kuan made a debate into literature, and literature outlived the carts. Reading it well means remembering what it was built to do.' },
    { who: 'narrator', text: 'In Halvorsen’s Atlas, beside the Han page, a note: “Merchants kept letters too. In Fustat they kept everything. Go and see how traders trusted one another when no state could make them.”' },
  ],

  apparatus: {
    established: [
      'The salt and iron monopolies under Emperor Wu, Sang Hongyang’s career and execution, and the equable transport.',
      'The debate of 81 BCE, its two sides and its outcome: liquor abolished, salt and iron kept.',
      'The Discourses as a later compilation by Huan Kuan, and the critics’ complaints about state tools.',
      'Large state ironworks casting standard implements, worked largely by convicts.',
    ],
    inferred: [
      'That requisitions for the equable transport could disrupt local distribution of other goods: plausible from how the system worked, but not documented for a particular county here.',
      'The layout and life of the county town, drawn from Han towns in general.',
    ],
    disputed: [
      'Whether the monopolies impoverished ordinary people or were a defensible fiscal measure.',
      'Whether state iron tools were worse than private ones, and whether the monopoly drove out small producers.',
      'How closely the Discourses follow what was said.',
    ],
    fictional: [
      'The county town and all its people: Magistrate Du, Zhuang Lu, Clerk Fan, Black Ox, Mother Liang, Master Hou and Runner Xiao.',
      'All the town’s documents and their figures: arrest report, ledger, requisition, price board, petition, memorial.',
      'Vance, Okafor, Minerva and the Archive frame.',
    ],
  },
};

export default salt;
