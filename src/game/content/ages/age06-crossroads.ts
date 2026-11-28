import type { Age } from '../types';

export const age06: Age = {
  id: 'crossroads',
  num: 6,
  title: 'Crossroads of Faith and Trade',
  subtitle: 'Caliphs, monsoons and the words we read them with',
  span: 'c. 600 – 1200 CE',
  focus: { lon: 44.36, lat: 33.31, label: 'Baghdad, the Round City' },
  scene: 'desert-night',
  skill: 'close-reading',

  intro: [
    { who: 'Minerva', text: 'Night over the Tigris, Apprentice. This is Baghdad, founded in 762 by the caliph al-Manṣūr as Madīnat al-Salām, the City of Peace.' },
    { who: 'Minerva', text: 'Between about 600 and 1200, faiths, goods and books moved further than ever before: along the Silk Roads, across the Sahara, and on the monsoon winds of the Indian Ocean.' },
    { who: 'Minerva', text: 'Your skill in this memory is close reading. Almost every source here was written in one language and reaches you in another. Watch the words.' },
  ],

  lesson: {
    title: 'Close Reading',
    lines: [
      { who: 'Minerva', text: 'Close reading means slowing down. Before you ask what a text tells you about the past, ask exactly what it says, in which words, and in what kind of text.' },
      { who: 'Minerva', text: 'Step one: genre. A report to a caliph, a legal charter, a chronicle and an epic follow different rules. Learn the rules before you judge the content.' },
      { who: 'Minerva', text: 'Step two: translation. Find out who translated your text and when. Look for the original term behind any word that carries weight — "slave", "king", "idol", "feudal".' },
      { who: 'Minerva', text: 'Step three: loaded words. Similes, insults, praise formulas and conventions tell you first about the writer\'s own norms, and only then about the people described.' },
      { who: 'Minerva', text: 'Step four: anachronism. Words, titles and place-names have birth dates. One that did not yet exist can expose a forgery — or a modern assumption hiding in your own reading.' },
      { who: 'Minerva', text: 'Step five: read the historians too. Labels such as "Byzantine", "crusade" and "Dark Ages" were coined by someone, at some date, for some purpose.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd6-translator',
      name: 'Translator',
      role: 'Imagined echo · Baghdad · c. 850',
      imagined: true,
      look: { skin: '#b07a52', robe: '#e9e1cf', trim: '#2f4a6b', hair: '#2a1c14', hat: 'turban', prop: 'book' },
      lines: [
        { text: 'I translate Galen the physician. My patrons pay well, but only for Arabic they can trust, so first I gather every Greek copy I can find and compare them.' },
        { text: 'The older translators went word by word, matching each Greek word with an Arabic one. I take the whole sentence, grasp its sense, and say it as an Arab would.' },
        { text: 'Many of us are Christians who think in Syriac. A book often travels from Greek into Syriac, and only then into Arabic.' },
        { who: 'Minerva', text: 'This echo is a composite, but the method is documented. Ḥunayn ibn Isḥāq (809–873), a Christian of the Church of the East, describes in his own letter how he collated manuscripts of Galen.' },
        { who: 'Minerva', text: 'The neat contrast between "word by word" and "sense for sense" comes from a much later writer, al-Ṣafadī, in the fourteenth century. It is a judgement about translators, not a neutral description.' },
        { who: 'Minerva', text: 'And the famous "House of Wisdom"? Dimitri Gutas (1998) argued that no surviving report of a Greek-to-Arabic translation mentions it. It was most likely a palace library, not a translation academy.' },
      ],
      question: {
        id: 'd6-translator-q',
        prompt: 'A popular book says scholars "worked side by side at the House of Wisdom, Baghdad\'s great translation academy". What does close reading of the sources suggest?',
        options: [
          { text: 'The Arabic sources speak of a library (bayt or khizānat al-ḥikma); the "academy" is a modern image the evidence does not support.', correct: true, feedback: 'Yes. Gutas found the term in reports of a palace library, never in accounts of Greek translation. "Academy" imports a European institution.' },
          { text: 'The translation movement therefore never happened.', feedback: 'No. Hundreds of translations survive, and translators such as Ḥunayn describe their work. Only the institutional story is in doubt.' },
          { text: 'It was like a modern university, with degrees and faculties.', feedback: 'That is the anachronism to avoid. Teaching here happened in circles around individual masters, in mosques and households, not in chartered universities.' },
          { text: 'The Mongols destroyed all the evidence in 1258, so nothing can be said.', feedback: 'The sack of 1258 destroyed a great deal, but many texts survive in copies made elsewhere. The answer comes from reading what survives closely.' },
        ],
        explanation: 'An evocative name can carry a whole imagined institution. Check what the original word meant in its own sources before you build on the translation.',
        skill: 'close-reading',
      },
      unlocks: ['c6-caliphates', 'c6-translation'],
      evidence: [
        { id: 'e6-hunayn', title: 'Ḥunayn\'s own account', kind: 'testimony', origin: 'Baghdad · 9th century', text: 'Ḥunayn ibn Isḥāq (809–873), a Christian of the Church of the East, describes in his own letter how he collated Greek manuscripts of Galen. Many works passed from Greek into Syriac, then Arabic.', caveat: 'One translator describing his own method: it shows how he worked, not how every translator did.' },
        { id: 'e6-house-wisdom', title: 'The "House of Wisdom"', kind: 'scholarship', origin: 'Dimitri Gutas, Greek Thought, Arabic Culture · 1998', text: 'No surviving report of a Greek-to-Arabic translation mentions the bayt al-ḥikma. The sources point to a palace library; the "translation academy" is a modern image.', caveat: 'Argued from the reports that survive; much was lost in 1258, though many texts survive in copies made elsewhere.' },
      ],
    },
    {
      kind: 'source',
      id: 'd6-ibn-fadlan',
      source: {
        title: 'Risāla: the Rūs on the Volga',
        creator: 'Aḥmad ibn Faḍlān',
        date: 'Written after 922 CE (embassy of 921–22)',
        origin: 'Lands of the Volga Bulghars; written for the ʿAbbāsid court in Baghdad',
        kind: 'Report (risāla) by a member of a caliphal embassy',
        translation: 'Close paraphrase based on James E. Montgomery, "Ibn Faḍlān and the Rūsiyyah", Journal of Arabic and Islamic Studies 3 (2000), and Paul Lunde & Caroline Stone, Ibn Fadlan and the Land of Darkness (Penguin, 2012)',
        isParaphrase: true,
        excerpt:
          'I saw the Rūs when they came on their trading voyages and camped by the river Itil. I have never seen bodies more perfect than theirs: they are like palm trees, fair and ruddy. Each man carries an axe, a sword and a knife and is never without them. … They are the filthiest of God\'s creatures. They do not clean themselves after relieving themselves, nor wash after intercourse, nor wash their hands after eating. … Each morning a slave girl brings a large basin of water to her master. He washes his face and hair in it, blows his nose and spits into it, and she carries it to the next man, until all have used it.',
        provenance:
          'The fullest text survives in a single manuscript found in 1923 in the shrine library at Mashhad, Iran, by the scholar Ahmed Zeki Validi Togan. Before that it was known mainly from extracts quoted by the geographer Yāqūt (d. 1229).',
        context:
          'In 921 the caliph al-Muqtadir sent an embassy to the king of the Volga Bulghars, who had asked for religious instruction and help to build a fort. Ibn Faḍlān was its religious expert. The Rūs he met were long-distance traders in furs and enslaved people, most likely of Scandinavian origin. He also describes a chieftain\'s funeral at which an enslaved young woman was subjected to sexual violence and killed — one of the most harrowing passages in any medieval source.',
      },
      questions: [
        {
          id: 'd6-ibn-fadlan-q1',
          prompt: 'Ibn Faḍlān calls the Rūs "the filthiest of God\'s creatures". What does close reading of his examples reveal?',
          options: [
            { text: 'His standard is Islamic ritual purity: washing after the toilet, after sex and around meals. He judges them by norms his readers shared.', correct: true, feedback: 'Exactly. Every example concerns ritual washing (ṭahāra). The insult tells us precisely what he was measuring — and so tells us about him.' },
            { text: 'The Rūs were unusually dirty by the standards of their own society.', feedback: 'The text cannot show that. It records an outsider\'s verdict against his own norms; Scandinavian standards are not in view.' },
            { text: 'He is simply reporting facts, so the description can be accepted as it stands.', feedback: 'His observations may be accurate, but the selection and framing are his. "Filthiest" is a verdict, not an observation.' },
            { text: 'The insult proves he never really met the Rūs.', feedback: 'No. His detail on weapons, tattoos, trade and burial suggests close observation. Prejudice and eyewitness knowledge often coexist.' },
          ],
          explanation: 'Insults and praise are evidence of the writer\'s categories. Ask what standard a loaded word measures against before you treat it as description.',
          skill: 'close-reading',
        },
        {
          id: 'd6-ibn-fadlan-q2',
          prompt: '"They are like palm trees." How should we read this comparison?',
          options: [
            { text: 'As an image chosen for readers in Iraq, for whom the date palm was the obvious measure of tall, straight stature.', correct: true, feedback: 'Yes. A simile is aimed at its audience. In Baghdad the palm was the natural yardstick of height; it is praise framed in the reader\'s world.' },
            { text: 'As proof that the Rūs came from a land of palm trees.', feedback: 'No. The comparison is the writer\'s, made for readers in Baghdad. It is not a clue to where the Rūs lived.' },
            { text: 'As sarcasm meant to mock them.', feedback: 'Nothing signals irony: he admires their bodies before condemning their habits. Reading sarcasm in needs evidence.' },
            { text: 'As a later scribe\'s addition.', feedback: 'There is no sign of interpolation here. Suspect a passage when the manuscripts or style give you a reason, not because it surprises you.' },
          ],
          explanation: 'A comparison is aimed at a reader. Ask what image would make sense to the original audience before deciding what it tells you.',
          skill: 'close-reading',
        },
        {
          id: 'd6-ibn-fadlan-q3',
          prompt: '"Rūs" is the source\'s own word. What is the most careful way to use it?',
          options: [
            { text: 'Keep the source\'s term, explain that most scholars think these Rūs were traders of mainly Scandinavian origin, and say that this is an argument.', correct: true, feedback: 'Right. Rūs is an outsiders\' name that shifted over time and later named the people of Kyivan Rus\'. Translating it hides that history.' },
            { text: 'Translate it as "Russians", since the name Russia comes from it.', feedback: 'That projects a later people and state backwards. In 922 there was no Russia; the word\'s later history is what we must not assume.' },
            { text: 'Translate it as "Vikings", which means the same thing.', feedback: '"Viking" described seaborne raiding, not a people, and these Rūs were trading on a river. The swap brings the wrong picture.' },
            { text: 'Ignore the name; it does not affect the history.', feedback: 'Names are where later states fight over the past: the "Normanist" controversy over Rūs origins has run since the eighteenth century.' },
          ],
          explanation: 'Ethnic names in sources are not modern nationalities. Keep the source\'s term, define it, and say what is argued rather than known.',
          skill: 'close-reading',
        },
      ],
      evidence: [
        { id: 'e6-ibn-fadlan', title: 'Ibn Faḍlān among the Rūs', kind: 'text', origin: 'The Volga, for the ʿAbbāsid court · after 922', text: 'An envoy who met the Rūs admires their bodies, "like palm trees", then calls them "the filthiest of God\'s creatures". Every example he gives measures them against Islamic ritual washing.', caveat: 'Close observation framed by his own norms; the fullest text survives in a single manuscript, found at Mashhad in 1923.' },
        { id: 'e6-rus', title: 'The name "Rūs"', kind: 'text', origin: 'Ibn Faḍlān\'s Risāla · 921–22', text: 'The source\'s own word for river traders in furs and enslaved people, most likely of Scandinavian origin. An outsiders\' name, it shifted over time and later named the people of Kyivan Rus\'.', caveat: 'Their origin is argued, not known: the "Normanist" controversy over it has run since the eighteenth century.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd6-quanzhou',
      name: 'Ship-owner',
      role: 'Imagined echo · Quanzhou, Song China · c. 1120',
      imagined: true,
      look: { skin: '#d9b48a', robe: '#3d5a7a', trim: '#c9a24a', hair: '#1a1410', hat: 'cap', prop: 'scroll' },
      lines: [
        { text: 'The winter monsoon carries my junks south to Srivijaya and on towards the ports of the Cholas; the summer wind brings them home. A merchant lives by the calendar of the winds.' },
        { text: 'At the Maritime Trade Office I declare my cargo — silk, porcelain, iron — and the officials take their share. I return with pepper, incense and cotton cloth.' },
        { text: 'In the cities they print books by the thousand, and in Sichuan the government has issued paper money for a hundred years.' },
        { text: 'My pilots steer by the stars, and in cloudy weather by a needle that points to the south.' },
        { who: 'Minerva', text: 'The details are attested in Song sources: maritime trade offices, printing, paper money and the mariner\'s compass. Song China probably held 100 million people or more by 1100, though estimates vary.' },
        { who: 'Minerva', text: 'Be wary of the phrases historians wrap around them. Mark Elvin (1973) called this a "medieval economic revolution". Both words are borrowed from European history, and each carries assumptions.' },
      ],
      question: {
        id: 'd6-quanzhou-q',
        prompt: 'Some books call Song China "on the brink of an industrial revolution" that never came. What is wrong with that phrase?',
        options: [
          { text: 'It measures Song China against a later British story, as if its history were a failed attempt to become eighteenth-century England.', correct: true, feedback: 'Yes. "On the brink" assumes a destination. Historians\' metaphors are texts too, and they can smuggle in a whole theory of history.' },
          { text: 'Nothing: the Song economy was identical to eighteenth-century Britain.', feedback: 'No. There were striking parallels, such as large-scale iron production, but deep differences in energy, institutions and markets.' },
          { text: 'It overstates Song achievements; the Song economy was stagnant.', feedback: 'The opposite error. Commercial growth, cities, paper money and printing are well documented. The problem is the framing.' },
          { text: 'It is fine, because every society eventually industrialises.', feedback: 'That is the "tech-tree" view of history this Archive rejects. Industrialisation was a specific, contingent process, not a stage everyone must reach.' },
        ],
        explanation: 'Read historians\' language closely: words such as "brink", "failed" or "backward" assume a destination the people of the past did not know.',
        skill: 'close-reading',
      },
      unlocks: ['c6-song'],
      evidence: [
        { id: 'e6-elvin', title: '"Medieval economic revolution"', kind: 'scholarship', origin: 'Historians of Song China · from 1973', text: 'Mark Elvin (1973) called Song growth a "medieval economic revolution"; some books put Song China "on the brink" of an industrial revolution. Both phrases measure it with European yardsticks.', caveat: 'The growth itself is attested in Song sources: trade offices, printing, paper money, the compass. What is at issue is the frame.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd6-donation',
      challenge: {
        type: 'anachronism',
        title: 'The Emperor\'s Gift',
        prompt: 'It is 1440. Like the humanist Lorenzo Valla, you are reading the Donation of Constantine, which claims that Emperor Constantine (r. 306–337) handed the western empire to Pope Sylvester I. The passage below paraphrases its claims. Select the phrases that betray a later author.',
        segments: [
          { text: 'I, Constantine, emperor, ' },
          { text: 'struck down by leprosy and healed when Pope Sylvester baptised me in Rome, ', flaw: 'Eusebius, who knew Constantine, says he was baptised only on his deathbed in 337, near Nicomedia. The leprosy cure comes from a later legend, the Acts of Sylvester.' },
          { text: 'together with all our satraps, the whole Senate and the people of Rome, ', flaw: '"Satraps" were Persian provincial governors. No Roman emperor called his officials satraps; Valla seized on the word as proof that the author lived long after Constantine.' },
          { text: 'grant to the Roman Church primacy over the four great sees of Antioch, Alexandria, Constantinople and Jerusalem, ', flaw: 'The document itself says Constantine\'s new city is still to be built. Constantinople was dedicated only in 330 and could not yet be a leading see of the Church.' },
          { text: 'and give to Sylvester and his successors our palace of the Lateran, ' },
          { text: 'the city of Rome and all the provinces of Italy and the western regions. ' },
          { text: 'For it is not right that an earthly emperor should rule where the heavenly Emperor has placed the head of the Christian religion; ' },
          { text: 'therefore we move our empire to the East, to a city to be built in our name at Byzantium.' },
        ],
        explanation: 'Words have birth dates. Valla showed that a text\'s vocabulary and internal contradictions can date it better than its own claims. The Donation was probably forged between c. 750 and c. 850.',
        skill: 'close-reading',
      },
      unlocks: ['c6-north'],
      evidence: [
        { id: 'e6-donation', title: 'The Donation\'s telltale words', kind: 'text', origin: 'Latin West · probably c. 750–850', text: 'Claiming to be Constantine\'s own grant, it calls his officials "satraps", a Persian title, and ranks Constantinople among the great sees before the city was built. Valla exposed it in 1440.', caveat: 'Its words show a later author, not exactly when or where; Johannes Fried (2007) argued it was written in the Frankish realm.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd6-maya',
      name: 'Scribe',
      role: 'Imagined echo · Southern Maya lowlands · c. 830',
      imagined: true,
      look: { skin: '#8a5634', robe: '#e6d8b8', trim: '#2e7a6a', hair: '#0e0a08', hat: 'feather', prop: 'brush' },
      lines: [
        { text: 'I paint the deeds of our holy lord on bark-paper and carve them in stone: his birth, his accession, the captives he took, each date counted in days from the creation of this world.' },
        { text: 'For three generations the kings have warred more and more. Now the rains fail, the fields are tired, and each year fewer stones are raised.' },
        { who: 'Minerva', text: 'For decades many scholars pictured the Classic Maya as peaceful astronomer-priests whose glyphs recorded only calendars and gods. Reading the texts changed that.' },
        { who: 'Minerva', text: 'Yuri Knorozov (1952) showed that the script recorded sounds; Tatiana Proskouriakoff (1960) showed that inscriptions at Piedras Negras traced the lives of real rulers. The texts were dynastic history, full of war.' },
        { who: 'Minerva', text: 'Lake sediments record severe droughts in the ninth and tenth centuries: Evans et al. (2018) estimated falls in rainfall of about 41–54 per cent. Drought, war and political strain emptied many southern cities; the Maya did not vanish.' },
        { who: 'Minerva', text: 'The scribe is imagined. The glyphs, the wars and the drought are real; the last known Long Count date, from Toniná, corresponds to 909 CE.' },
      ],
      question: {
        id: 'd6-maya-q',
        prompt: 'Why did deciphering Maya texts overturn the picture of "peaceful astronomer-priests"?',
        options: [
          { text: 'Once read, the inscriptions turned out to record royal births, accessions, wars and captives; the old image rested on texts no one could read.', correct: true, feedback: 'Yes. An unread text is a mirror for its interpreters. Reading the words themselves replaced a romantic projection with dynastic politics.' },
          { text: 'Archaeologists found weapons, which proved the texts were lying.', feedback: 'The archaeology of war mattered too, but the decisive shift came from reading the inscriptions themselves.' },
          { text: 'The Spanish destroyed every Maya book, so the old view was the only one possible.', feedback: 'Spanish clergy burned many books, as at Maní in 1562, but four codices and thousands of inscriptions survive. The obstacle was reading them.' },
          { text: 'The Maya calendar predicted the end of the world.', feedback: 'A modern myth (the "2012" craze). The Long Count simply completed a cycle; Maya texts even mention dates far in the future.' },
        ],
        explanation: 'An interpretation built on texts nobody can read reflects its builders. Until you can read the words, hold your conclusions lightly.',
        skill: 'close-reading',
      },
      unlocks: ['c6-forest-cities'],
      evidence: [
        { id: 'e6-maya-texts', title: 'Maya inscriptions read', kind: 'scholarship', origin: 'Classic Maya cities · read from the 1950s', text: 'For decades scholars pictured the Classic Maya as peaceful astronomer-priests. Once read, after Knorozov (1952) and Proskouriakoff (1960), the texts proved to record royal births, wars and captives.', caveat: 'Royal monuments give the view of kings and their scribes, not of everyone in the kingdom.' },
        { id: 'e6-maya-drought', title: 'Drought in the lake cores', kind: 'data', origin: 'Maya lowlands · 9th–10th centuries', text: 'Lake sediments record severe droughts; Evans et al. (2018) estimated falls in rainfall of about 41–54 per cent. Many southern cities emptied as drought, war and political strain combined.', caveat: 'Shows the climate stress, not how people met it; northern cities such as Chichén Itzá flourished, and the Maya did not vanish.' },
      ],
    },
    {
      kind: 'source',
      id: 'd6-al-bakri',
      source: {
        title: 'The Book of Routes and Realms: Ghana',
        creator: 'Abū ʿUbayd al-Bakrī',
        date: '1068 CE (460 AH)',
        origin: 'Al-Andalus — describing the kingdom of Ghana in the western Sahel',
        kind: 'Geographical compendium (Kitāb al-masālik wa-l-mamālik)',
        translation: 'Close paraphrase based on J. F. P. Hopkins\'s translation in N. Levtzion & J. F. P. Hopkins (eds.), Corpus of Early Arabic Sources for West African History (Cambridge, 1981)',
        isParaphrase: true,
        excerpt:
          'Ghāna is the title of their kings; the name of their land is Awkār. Their king today, Tunka Manin, came to power in the year 455 [1063 CE]. The city of Ghāna is two towns on a plain. The town of the Muslims is large, with twelve mosques, imams, muezzins, reciters, jurists and scholars. The king\'s town, six miles away, is called al-Ghāba, "the forest". Around it are domed buildings and groves where their sorcerers live, and where their idols and the tombs of their kings are kept. The king\'s interpreters, his treasurer and most of his ministers are Muslims. … The king adorns himself like a woman, with necklaces and bracelets, and wears a high cap decorated with gold, wrapped in a turban of fine cotton. … Nuggets of gold from the mines are reserved for the king; the people may keep the gold dust.',
        provenance:
          'Al-Bakrī lived in al-Andalus and, as far as we know, never crossed the Sahara. He compiled his account from earlier writings, including the lost work of Muḥammad ibn Yūsuf al-Warrāq (d. 973), and from merchants\' reports. The Ghana chapter was translated into French by MacGuckin de Slane in the 1850s.',
        context:
          'Ghana — Wagadu in Soninke tradition — lay in the Sahel of today\'s south-eastern Mauritania and western Mali, far north-west of the modern state of Ghana, which took the name at independence in 1957. Its kings taxed the trade that carried gold north and salt south across the Sahara.',
      },
      questions: [
        {
          id: 'd6-al-bakri-q1',
          prompt: '"The king adorns himself like a woman." What does this comparison tell us?',
          options: [
            { text: 'That gold jewellery on a man seemed unfamiliar or unmanly by the writer\'s Andalusian norms; it reports royal regalia through a foreign lens.', correct: true, feedback: 'Yes. Read the simile as data about al-Bakrī\'s categories. The regalia themselves — gold, a high cap, fine cotton — signal royal wealth and power.' },
            { text: 'That the king was a woman.', feedback: 'No. Al-Bakrī names a male king, Tunka Manin. The phrase is a comparison, not an identification.' },
            { text: 'That the people of Ghana thought their king effeminate.', feedback: 'Nothing suggests that. The judgement belongs to the writer and his readers, not to the king\'s subjects.' },
            { text: 'That al-Bakrī disliked Ghana and invented the description.', feedback: 'Much of his account is detailed and admiring, and archaeology at Koumbi Saleh fits a stone-built trading town. One loaded simile does not make a report false.' },
          ],
          explanation: 'A simile maps the unfamiliar onto the writer\'s own categories. Separate the observation (gold regalia) from the frame (unmanly) before you use it.',
          skill: 'close-reading',
        },
        {
          id: 'd6-al-bakri-q2',
          prompt: 'Al-Bakrī never went to Ghana; Ibn Faḍlān saw the Rūs himself. How should that change the way you read each?',
          options: [
            { text: 'Value Ibn Faḍlān\'s eyewitness detail but watch his personal reactions; read al-Bakrī as a compiler whose accuracy depends on informants we must try to identify.', correct: true, feedback: 'Right. Eyewitnesses add detail and bias; compilers add distance and layers of hearsay. Each needs its own questions.' },
            { text: 'Trust Ibn Faḍlān completely and discard al-Bakrī.', feedback: 'Too blunt. Al-Bakrī drew on merchants who knew Ghana, and his is the richest early description we have. Distance lowers certainty; it does not erase value.' },
            { text: 'Trust al-Bakrī more, because a scholar in a library is more objective.', feedback: 'Distance is not objectivity. Al-Bakrī inherited his informants\' assumptions as well as his own.' },
            { text: 'It makes no difference: both are Muslim writers, so their views are the same.', feedback: 'Shared religion is not a shared outlook. An envoy from Baghdad in 922 and an Andalusian scholar in 1068 wrote for different readers in different worlds.' },
          ],
          explanation: 'Ask how a writer knew what they wrote. Eyewitness, informant, compiler and copyist each add their own layer between you and the event.',
          skill: 'sourcing',
        },
        {
          id: 'd6-al-bakri-q3',
          prompt: '"Ghāna is the title of their kings." Why does this one sentence matter?',
          options: [
            { text: 'It shows that "Ghana" was a royal title that outsiders applied to the whole kingdom — a name the modern country later borrowed from a state far to its north-west.', correct: true, feedback: 'Exactly. Names travel. The medieval kingdom lay in today\'s Mauritania and Mali; the Gold Coast took the name Ghana in 1957 to claim a great African past.' },
            { text: 'It proves the people of Ghana had no name for their own land.', feedback: 'Al-Bakrī gives a land-name, Awkār, and Soninke tradition remembers Wagadu. Outsiders\' names often displace insiders\' ones in our sources.' },
            { text: 'It shows that al-Bakrī made an error.', feedback: 'Nothing suggests an error. Rulers\' titles often come to stand for whole realms in outsiders\' accounts; noticing that is close reading, not correction.' },
            { text: 'It is unimportant, since names do not affect interpretation.', feedback: 'Names shape maps, national histories and claims to the past. This sentence lies behind a modern country\'s name.' },
          ],
          explanation: 'Check whether a name is a place, a people, a title or an outsider\'s label. Names migrate across centuries and borders.',
          skill: 'close-reading',
        },
      ],
      unlocks: ['c6-ghana'],
      evidence: [
        { id: 'e6-al-bakri', title: 'Al-Bakrī\'s Ghana', kind: 'text', origin: 'Al-Andalus, describing the Sahel · 1068', text: 'Twin towns: a Muslim town with twelve mosques, and the king\'s town among groves, idols and royal tombs. Muslims serve as ministers, and the king "adorns himself like a woman" in gold.', caveat: 'A compiler who, as far as we know, never crossed the Sahara; he drew on earlier writings and merchants\' reports.' },
        { id: 'e6-ghana-title', title: '"Ghāna": a title, not a land', kind: 'text', origin: 'Al-Bakrī, Book of Routes and Realms · 1068', text: 'Al-Bakrī says Ghāna was the kings\' title and Awkār the name of their land; Soninke tradition remembers Wagadu. In 1957 the Gold Coast took the name Ghana for a state far to the south-east.', caveat: 'Outsiders\' names dominate the written record; the Soninke traditions of Wagadu were recorded much later.' },
      ],
    },
    {
      kind: 'debate',
      id: 'd6-gate',
      title: 'The Feudal Construct',
      question: 'Was there such a thing as "feudalism" — or did historians build it?',
      briefing: [
        'For generations, textbooks taught a tidy "feudal pyramid": kings granted land (fiefs) to lords, who owed military service as vassals and ruled peasants bound to the soil.',
        'Medieval Latin had feudum (fief) and vassus (vassal), but no word for a feudal "system". The abstract noun "feudalism" is a modern coinage, shaped by early-modern lawyers and eighteenth-century writers.',
        'Marc Bloch\'s Feudal Society (1939–40) described a whole social order; François-Louis Ganshof (1944) narrowed feudalism to the legal bonds of lord, vassal and fief.',
        'In 1974 Elizabeth A. R. Brown attacked the "tyranny" of the construct. In 1994 Susan Reynolds re-read the documents and argued that fiefs and vassalage, as historians defined them, were built from the writings of later academic lawyers.',
      ],
      scholars: [
        { name: 'Marc Bloch', work: 'La société féodale (Feudal Society)', year: 1939, position: 'Feudalism as a whole social structure — personal bonds of dependence, fragmented public power, a warrior aristocracy — best understood comparatively.' },
        { name: 'François-Louis Ganshof', work: 'Qu\'est-ce que la féodalité? (Feudalism)', year: 1944, position: 'A narrow legal definition: the institutions of homage, fealty and the fief linking lord and vassal, centred on the Frankish lands between Loire and Rhine.' },
        { name: 'Elizabeth A. R. Brown', work: '"The Tyranny of a Construct: Feudalism and Historians of Medieval Europe", American Historical Review 79', year: 1974, position: '"Feudalism" carries so many meanings that it distorts research; historians should describe specific relationships in specific places.' },
        { name: 'Susan Reynolds', work: 'Fiefs and Vassals: The Medieval Evidence Reinterpreted', year: 1994, position: 'Read without the model, the sources show varied property and service relations; the classic fief-and-vassal system was built by later lawyers and scholars.' },
      ],
      questions: [
        {
          id: 'd6-gate-q1',
          prompt: 'What was Elizabeth Brown\'s central complaint about "feudalism"?',
          options: [
            { text: 'The term had so many incompatible meanings that it pushed historians to force varied evidence into a single model.', correct: true, feedback: 'Yes. Her "tyranny" is the way a construct dictates what researchers look for, and how they read what they find.' },
            { text: 'That lords and vassals never existed.', feedback: 'No. Brown did not deny lordship or military service; she challenged the abstraction that bundled them into a system.' },
            { text: 'That Marxist historians had invented the word.', feedback: 'The word is older than Marx, and Brown\'s target was the whole field\'s habit of using it, Marxist or not.' },
            { text: 'That feudalism existed only in England.', feedback: 'Her argument was about the concept, not its geography. If anything, the classic model was drawn from northern France.' },
          ],
          explanation: 'A construct is a tool, not a finding. Ask whether it helps you see the evidence or tells you what to see.',
          skill: 'historiography',
        },
        {
          id: 'd6-gate-q2',
          prompt: 'How did Susan Reynolds make her case?',
          options: [
            { text: 'By close reading: tracing what words such as feudum and vassus meant in documents across regions and centuries, before the lawyers\' definitions.', correct: true, feedback: 'Exactly. The words shifted and varied; the systematic meanings came from twelfth-century academic law, such as the Libri Feudorum, and later scholarship.' },
            { text: 'By statistical analysis of medieval population.', feedback: 'Demography was not her method. Her evidence was the vocabulary and practice of property and obligation in documents.' },
            { text: 'By comparing Europe with Japan.', feedback: 'Wide comparison is more Bloch\'s style. Reynolds focused on reading European sources without the inherited model.' },
            { text: 'By arguing that medieval people lived in equality.', feedback: 'No. Reynolds stressed hierarchy and lordship; she denied only that they took the particular "feudal" form historians assumed.' },
          ],
          explanation: 'Close reading at scale: if a key word changes meaning between documents, a model built on one meaning will mislead.',
          skill: 'close-reading',
        },
        {
          id: 'd6-gate-q3',
          prompt: 'Many historians still use "feudal" today. What is the most defensible position?',
          options: [
            { text: 'Use the word only with an explicit definition — legal, social or economic — and test it against the sources of a particular place and time.', correct: true, feedback: 'Yes. That is the practical lesson most scholars drew from the debate. A definition is part of the argument.' },
            { text: 'Ban the word entirely; it is meaningless.', feedback: 'Some scholars would agree, but the concept still does work in comparative and Marxist history. Banning words is no substitute for defining them.' },
            { text: 'Keep the textbook pyramid; it is close enough.', feedback: 'The pyramid misrepresents how varied, regional and negotiated medieval relationships were. "Close enough" is where the tyranny begins.' },
            { text: 'Use it for any society with lords and peasants.', feedback: 'Then it explains nothing, since nearly every agrarian society had rulers and cultivators. A concept must exclude something to be useful.' },
          ],
          explanation: 'Historians argue through definitions. When a famous term is contested, define it, say whose definition you use, and test it.',
          skill: 'historiography',
        },
      ],
      duel: [
        {
          scholar: 'A sceptic',
          claim: 'The envoys and geographers who described distant peoples simply recorded what was there, without judging by their own standards.',
          mode: 'rebut',
          accept: ['e6-ibn-fadlan', 'e6-al-bakri'],
          win: 'Ibn Faḍlān\'s "filthiest" measures the Rūs against Islamic ritual washing; al-Bakrī\'s king who "adorns himself like a woman" is judged by Andalusian norms. Each verdict reveals its writer.',
          miss: 'Look for loaded words that reveal the writer\'s own norms.',
        },
        {
          scholar: 'Elizabeth A. R. Brown',
          claim: 'A grand label distorts research: it pushes historians to force varied evidence into one ready-made model, instead of describing specific relationships in specific places.',
          mode: 'support',
          accept: ['e6-house-wisdom', 'e6-elvin', 'e6-maya-texts'],
          win: 'An "academy" no translation report mentions; Song China bent into a European story; Maya kings recast as peaceful priests. Each time a ready-made picture told scholars what to see.',
          miss: 'Find a famous label or image that made people see what the sources do not show.',
        },
        {
          scholar: 'A sceptic',
          claim: 'A solemn old charter that names its own author and date can be taken at its word.',
          mode: 'rebut',
          accept: ['e6-donation'],
          win: 'The Donation claims to be Constantine\'s grant, yet calls his officials "satraps" and names a Constantinople not yet built. Its own vocabulary betrays a much later author.',
          miss: 'Find a document whose own words give away its real date.',
        },
        {
          scholar: 'Susan Reynolds',
          claim: 'Key words shift their meaning across places and centuries, so a later definition misleads when it is read back into earlier documents.',
          mode: 'support',
          accept: ['e6-house-wisdom', 'e6-rus', 'e6-ghana-title'],
          win: 'Bayt al-ḥikma named a library, not an academy; Rūs moved from river traders to the name of a later people; Ghāna moved from a royal title to a kingdom, then a modern state.',
          miss: 'Find a word whose meaning moved between the source and its later readers.',
        },
      ],
      synthesis: [
        'Few medievalists now teach the feudal pyramid. Many avoid "feudalism"; others keep it with explicit definitions — Ganshof\'s legal sense, Bloch\'s social one, or the Marxist "feudal mode of production". Arguments about a "feudal revolution" around the year 1000, from Georges Duby (1953) to Thomas Bisson (1994), continue.',
        'You have practised close reading on the historians themselves. The words we inherit for the past — "feudal", "Byzantine", "crusade", "Dark Ages" — are sources too, with authors, dates and purposes.',
      ],
      unlocks: ['c6-feudalism'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have read envoys, compilers, forgers and historians word by word. Remember: every translation is an interpretation, and every label has a birth date.' },
    { who: 'Minerva', text: 'Next, a storm rises on the steppe. A confederation of herders will build the largest land empire in history — and along its roads something deadlier than armies will travel.' },
  ],

  codex: [
    {
      id: 'c6-caliphates',
      title: 'From Mecca to Baghdad',
      body: [
        'Muḥammad\'s preaching in Mecca and Medina in the early seventh century gave rise to a new community of believers. After his death in 632, Arab armies took Byzantine Syria and Egypt and the whole Sasanian empire within a generation; within a century, caliphs ruled from Iberia to Central Asia.',
        'The Umayyad caliphs (661–750) ruled from Damascus. In 750 the ʿAbbāsids overthrew them with support from Khurasan in the east, and in 762 al-Manṣūr founded Baghdad, a round city on the Tigris near the old Sasanian capital Ctesiphon. A surviving Umayyad prince founded a separate emirate at Córdoba in 756.',
        'Conversion was gradual. For generations most subjects of the caliphs were Christians, Jews or Zoroastrians, who paid a poll tax (jizya) and kept their own communities. Richard Bulliet (1979), working from naming patterns, argued that Muslims became a majority in Iran only in the ninth century, with conversion continuing into the tenth.',
        'Political unity did not last. Rival caliphs ruled from Córdoba (from 929) and, from 969, from Cairo (the Fāṭimids, caliphs since 909). In Baghdad Buyid emirs (from 945) and then the Seljuk Turks (from 1055) held real power, leaving the ʿAbbāsid caliph largely a figurehead.',
      ],
    },
    {
      id: 'c6-translation',
      title: 'Translation and Paper',
      body: [
        'Between the eighth and tenth centuries, scholars in ʿAbbāsid Baghdad translated a large part of the Greek scientific and philosophical writing then available — Aristotle, Galen, Ptolemy, Euclid — together with Persian and Sanskrit works, often by way of Syriac.',
        'Dimitri Gutas\'s Greek Thought, Arabic Culture (1998) argued that the movement was driven by the needs and ideology of the ʿAbbāsid elite — medicine, astrology, administration and a claim to Persian imperial heritage — not by one institution. The "House of Wisdom" was most likely a palace library.',
        'Translators such as Ḥunayn ibn Isḥāq (809–873) compared manuscripts and revised earlier versions; his letter listing the works of Galen translated into Syriac and Arabic is a landmark of medieval scholarship. This was not mere "preservation" for Europe: the translations fed new Arabic science and philosophy.',
        'Paper, invented in China, was known, and probably made, in Central Asia by the early eighth century. The story that Chinese prisoners taken at the battle of Talas (751) taught papermaking to the Arabs is a later legend; Jonathan Bloom (2001) argued that paper was already in use around Samarkand. By the ninth century it was common in Baghdad.',
      ],
    },
    {
      id: 'c6-song',
      title: 'Song China and the Monsoon Seas',
      body: [
        'The Song dynasty (960–1279; after 1127 only in the south) presided over rapid commercial growth: new rice strains, canals, great cities such as Kaifeng and Hangzhou, and a population that probably passed 100 million around 1100. Mark Elvin (1973) called it a "medieval economic revolution"; estimates of its scale remain debated.',
        'Woodblock printing was older — a copy of the Diamond Sutra from Dunhuang is dated 868 — but under the Song it became routine for classics, examination aids and government documents. Shen Kuo recorded Bi Sheng\'s movable clay type of the 1040s. In Sichuan the state took over private paper notes (jiaozi) in 1023–24: the first government-issued paper money.',
        'Monsoon winds structured a sea trade from East Africa to China. Srivijaya, a maritime power centred on Palembang in Sumatra from the late seventh century, controlled the Strait of Melaka. The Chola kings of south India, builders of the great temple at Thanjavur (c. 1010), sent a naval expedition against Srivijayan ports in 1025.',
        'On the East African coast, towns such as Shanga, Manda and later Kilwa grew into the Swahili world: African, Bantu-speaking communities who adopted Islam and traded ivory, gold and enslaved people across the ocean. The Belitung wreck, an Arab-type ship wrecked off Belitung island in Indonesia with Chinese ceramics, one bowl dated 826, shows how far the routes reached.',
      ],
    },
    {
      id: 'c6-ghana',
      title: 'Ghana and the Saharan Roads',
      body: [
        'Camels made regular Saharan crossings possible. By the late eighth century Arabic writers knew Ghana as a "land of gold". Its kings controlled the trade between the gold-bearing regions of the upper Senegal and Niger and the Berber and Arab merchants who came from the north.',
        'Al-Bakrī\'s description of 1068 is the fullest early account. Excavations at Koumbi Saleh in south-eastern Mauritania, begun in the early twentieth century, uncovered a stone-built town with a mosque that many identify with the Muslim town of Ghana\'s capital; the king\'s town has not been found.',
        'Older histories said the Almoravids, a Saharan Muslim reform movement, conquered Ghana in 1076. In 1982 David Conrad and Humphrey Fisher re-read the Arabic sources and argued that the "conquest" may never have happened — a later tradition that hardened into textbook fact.',
        'Arabic sources see Ghana from outside. Soninke oral traditions of Wagadu, recorded much later, offer an inside memory, but with their own purposes and chronology. Neither is a transparent window.',
      ],
    },
    {
      id: 'c6-north',
      title: 'Rome\'s Heirs and the Northmen',
      body: [
        'The people we call "Byzantines" called themselves Romans (Rhōmaioi); the label "Byzantine" was popularised by the German scholar Hieronymus Wolf in 1557. Their empire survived the loss of Syria and Egypt in the 630s–640s and Arab sieges of Constantinople, and revived under emperors such as Basil II (r. 976–1025).',
        'In the Latin West, the Frankish king Charlemagne was crowned emperor by Pope Leo III on Christmas Day 800. Papal claims in Italy drew on the forged Donation of Constantine, probably composed between c. 750 and c. 850; Johannes Fried (2007) argued it was written in the Frankish realm, not at Rome. Lorenzo Valla exposed it in 1440.',
        'Scandinavian seafarers raided Lindisfarne in 793, settled from Dublin to Normandy and Iceland, and reached Newfoundland, where wood at L\'Anse aux Meadows was cut in 1021 (Kuitems et al., 2021). Eastward, Rūs traders sailed the rivers to Constantinople and the Caspian, exchanging furs and captives for Islamic silver.',
        'The Crusades look different from every side. Latin chroniclers wrote of pilgrimage and holy war; Hebrew chronicles mourn the Rhineland Jews massacred in 1096; Anna Komnene\'s Alexiad (c. 1148) saw dangerous allies; Arabic writers spoke of "Franks" (al-Ifranj) amid local rivalries. The noun "crusade" appears only from the thirteenth century, and the Arabic term for "the Crusades" only in the nineteenth.',
      ],
    },
    {
      id: 'c6-forest-cities',
      title: 'Cities of Forest, Floodplain and Ocean',
      body: [
        'In the Classic period (c. 250–900) the Maya lowlands held dozens of rival kingdoms whose "holy lords" recorded their deeds in a full writing system. Between c. 750 and c. 950 most southern lowland cities lost their kings and much of their population, through drought, war and political failure; northern cities such as Chichén Itzá flourished, and millions of Maya people live in the region today.',
        'In mainland South-east Asia, the Khmer king Jayavarman II was, by tradition, consecrated as universal ruler in 802. Angkor Wat was built under Suryavarman II in the early twelfth century. Airborne lidar surveys since 2012 revealed a vast, low-density urban landscape; Sarah Klassen and colleagues (2021) estimated a thirteenth-century peak of roughly 700,000–900,000 people.',
        'Near the Mississippi, around 1050, Cahokia was rapidly rebuilt as a planned city of plazas and earthen mounds — a "Big Bang", in Timothy Pauketat\'s phrase. Estimates of its peak population vary widely with the area counted; many fall between about 10,000 and 20,000.',
        'Across the Pacific, radiocarbon dating suggests that voyagers settled the islands of East Polynesia between about 1000 and 1300 CE, reaching Rapa Nui, Hawai\'i and finally Aotearoa New Zealand — some of the longest deliberate voyages of the age.',
      ],
    },
    {
      id: 'c6-feudalism',
      title: 'Feudalism and the "Dark Ages"',
      body: [
        'The "feudal pyramid" of textbooks — king, lords, vassals, serfs — was assembled by lawyers and historians long after the period. Medieval Latin had feudum (fief) and vassus (vassal), but those words meant different things in different places and centuries.',
        'Marc Bloch (1939–40) used "feudal society" for a whole social order; F.-L. Ganshof (1944) gave a narrow legal definition. Elizabeth A. R. Brown (1974) and Susan Reynolds (1994) argued that the construct distorted the evidence. Many historians now avoid the word or define it carefully.',
        'The "Dark Ages" has a similar history. In the fourteenth century Petrarch contrasted the light of classical antiquity with the darkness that followed; Theodor E. Mommsen traced the idea in a classic article (1942). Most historians now avoid the term for a period that produced Carolingian learning, Byzantine scholarship and the Baghdad translations.',
      ],
    },
  ],

  cards: [
    { id: 'd6-k1', q: 'When, and by whom, was Baghdad founded?', a: 'In 762, by the ʿAbbāsid caliph al-Manṣūr, as Madīnat al-Salām, "the City of Peace".' },
    { id: 'd6-k2', q: 'What did Dimitri Gutas (1998) argue about the "House of Wisdom"?', a: 'It was most likely a palace library, not a translation academy; no surviving report of a Greek translation mentions it.' },
    { id: 'd6-k3', q: 'Who was Ḥunayn ibn Isḥāq?', a: 'A ninth-century Christian physician in Baghdad who collated Greek manuscripts and translated Galen into Syriac and Arabic.' },
    { id: 'd6-k4', q: 'What is wrong with the story that papermaking reached the Islamic world through prisoners taken at Talas (751)?', a: 'Paper was already used around Samarkand before 751; the story is a later legend (Bloom, 2001).' },
    { id: 'd6-k5', q: 'Why did the caliph send Ibn Faḍlān\'s embassy in 921?', a: 'To answer the king of the Volga Bulghars, who had asked for religious instruction and help to build a fort.' },
    { id: 'd6-k6', q: 'Which word in the Donation of Constantine did Lorenzo Valla seize on as proof of forgery?', a: '"Satraps" — Persian governors, a title no Roman emperor used for his officials.' },
    { id: 'd6-k7', q: 'When was the Donation of Constantine probably forged, and when was it exposed?', a: 'Probably between c. 750 and c. 850; Lorenzo Valla demonstrated the forgery in 1440.' },
    { id: 'd6-k8', q: 'What does al-Bakrī say the word "Ghāna" was?', a: 'The title of the kings; outsiders used it for the kingdom, and the Gold Coast adopted it as a country name in 1957.' },
    { id: 'd6-k9', q: 'When did the Song state first issue paper money?', a: 'In 1023–24, when it took over the private jiaozi notes of Sichuan.' },
    { id: 'd6-k10', q: 'How did decipherment change the picture of the Classic Maya?', a: 'Knorozov (1952) and Proskouriakoff (1960) showed the texts record sounds and dynastic history, including war — not just calendars.' },
    { id: 'd6-k11', q: 'What did Elizabeth A. R. Brown call "feudalism" in 1974?', a: 'A construct whose "tyranny" forced varied medieval evidence into one misleading model.' },
    { id: 'd6-k12', q: 'What did the "Byzantines" call themselves?', a: 'Romans (Rhōmaioi). "Byzantine" is a later label, popularised by Hieronymus Wolf in 1557.' },
  ],

  curiosities: [
    { id: 'q6-baqt', title: 'A pact of some six centuries', text: 'After Nubian archers held Dongola against an Arab army in 652, Christian Makuria and the Arab rulers of Egypt agreed the baqt. In later Arabic accounts, which differ, Makuria sent enslaved people north each year and received grain and cloth.' },
    { id: 'q6-genji', title: 'A novel from the Heian court', text: 'In the early 1000s Murasaki Shikibu, a lady-in-waiting at the Heian court in Japan, wrote The Tale of Genji in kana, a phonetic script linked with women\'s writing, while men wrote official prose in Chinese. It is often called one of the first novels.' },
    { id: 'q6-tiwanaku', title: 'Fields that fought the frost', text: 'Near Lake Titicaca, some 3,800 metres up, the city of Tiwanaku flourished c. 500–1000. Farmers around the lake built raised fields between water-filled canals; the water stored the day\'s heat and probably helped protect crops from night frost.' },
  ],

  readings: [
    { author: 'Valerie Hansen', title: 'The Year 1000: When Explorers Connected the World — and Globalization Began', year: 2020, level: 'start', note: 'A lively global tour of the connections this Age explores.' },
    { author: 'Hugh Kennedy', title: 'The Court of the Caliphs: The Rise and Fall of Islam\'s Greatest Dynasty', year: 2004, level: 'start', note: 'Readable history of ʿAbbāsid Baghdad (US title: When Baghdad Ruled the Muslim World).' },
    { author: 'Chris Wickham', title: 'The Inheritance of Rome: A History of Europe from 400 to 1000', year: 2009, level: 'core', note: 'A non-teleological synthesis of early medieval Europe, Byzantium and its neighbours.' },
    { author: 'Jonathan M. Bloom', title: 'Paper Before Print: The History and Impact of Paper in the Islamic World', year: 2001, level: 'core', note: 'How paper spread, and why the Talas story is a legend.' },
    { author: 'Carole Hillenbrand', title: 'The Crusades: Islamic Perspectives', year: 1999, level: 'core', note: 'The Crusades read through Arabic and Persian sources.' },
    { author: 'Dimitri Gutas', title: 'Greek Thought, Arabic Culture', year: 1998, level: 'deep', note: 'The standard social history of the Graeco-Arabic translation movement.' },
    { author: 'Susan Reynolds', title: 'Fiefs and Vassals: The Medieval Evidence Reinterpreted', year: 1994, level: 'deep', note: 'The book that dismantled the fief-and-vassal model by re-reading the documents.' },
    { author: 'N. Levtzion & J. F. P. Hopkins (eds.)', title: 'Corpus of Early Arabic Sources for West African History', year: 1981, level: 'deep', note: 'The essential translated sources, al-Bakrī included.' },
  ],
};
