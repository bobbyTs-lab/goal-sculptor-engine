import type { Age } from '../types';

export const age04: Age = {
  id: 'axial',
  num: 4,
  title: 'The Axial Age',
  subtitle: 'Teachers, empires and the making of a period',
  span: 'c. 800 – 200 BCE',
  focus: { lon: 116.99, lat: 35.6, label: 'Qufu, state of Lu' },
  scene: 'misty-mountains',
  skill: 'contextualization',

  intro: [
    { who: 'Minerva', text: 'Between about 800 and 200 BCE, teachers from the Yellow River to the Aegean asked what makes a person good and a ruler just. Some of their words are still recited every day.' },
    { who: 'Minerva', text: 'In 1949 the philosopher Karl Jaspers called this the "Axial Age", a turning point for humanity. Whether there was such an age is one of the arguments of this memory.' },
    { who: 'Minerva', text: 'Your skill is contextualisation: reading every text in the world that made it, not the world that reads it.' },
  ],

  lesson: {
    title: 'Context: The World Around the Words',
    lines: [
      { who: 'Minerva', text: 'A text is an answer to a question asked in its own time. Contextualising means recovering that question.' },
      { who: 'Minerva', text: 'First, the immediate occasion. Who was speaking, to whom, at what event — a lesson, a funeral, a royal court, a victory?' },
      { who: 'Minerva', text: 'Next, the wider world. Was there war, a new empire, growing cities, new money? Ideas respond to pressures like these, though rarely in simple ways.' },
      { who: 'Minerva', text: 'Then, the meaning of words at the time. "Democracy", "virtue", "law" and "the people" did not mean then what they mean to you now.' },
      { who: 'Minerva', text: 'Beware anachronism. Never credit the past with our institutions, inventions or values — or condemn it for lacking them without first asking why.' },
      { who: 'Minerva', text: 'Lastly, contextualise the frame. "The Axial Age" was itself built in a particular moment, in 1949. The historian\'s present is part of the context too.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd4-follower',
      name: 'Follower of Kongzi',
      role: 'Imagined echo · State of Lu, Shandong · c. 479 BCE',
      imagined: true,
      look: { skin: '#d9b48c', robe: '#4a5a6a', trim: '#b89a5a', hair: '#141010', hat: 'topknot', prop: 'scroll' },
      lines: [
        { text: 'Our teacher, Kong Qiu, has died. He spent years travelling from state to state, seeking a ruler who would put his teaching into practice, and was mostly disappointed.' },
        { text: 'He taught that order begins with conduct: ren, humaneness, and li, the rites that give each relationship its proper form — ruler and minister, father and son.' },
        { text: 'He looked back to the founders of the Zhou, more than five centuries ago, when he believed the rites were whole. Now the Zhou king is a figurehead, and great families fight over the states.' },
        { who: 'Minerva', text: 'We call him Confucius, a Latin form spread by Jesuit missionaries from the late 16th century. The Analects, sayings of Kongzi and his circle, were compiled by later followers over several generations.' },
        { who: 'Minerva', text: 'So each saying is evidence of what a tradition remembered and valued, not a recording. And a teacher who praises the past is usually judging the present: nostalgia is often an argument.' },
      ],
      question: {
        id: 'd4-follower-q',
        prompt: 'Kongzi praised the early Zhou kings. What context best explains a teacher idealising the past around 500 BCE?',
        options: [
          { text: 'Zhou royal power had fragmented among rival states; invoking the founders was a way to judge present rulers.', correct: true, feedback: 'Yes. Appeals to a golden age are usually about the present. Context reveals the target of the praise.' },
          { text: 'Life under the early Zhou kings really had been peaceful and just, as the records of the dynasty show.', feedback: 'Early Zhou rule rested on conquest and warfare too, and a dynasty\'s own records tend to praise it. The ideal tells us more about the teacher\'s present.' },
          { text: 'The Zhou king employed him as a court adviser, charged with restoring loyalty to the dynasty among the rival states.', feedback: 'By then the Zhou king had little real power, and Kongzi sought office from the rulers of states. His praise was not royal propaganda.' },
          { text: 'Everyone in antiquity assumed the past was better, so his praise of the Zhou tells us nothing in particular.', feedback: 'Even if nostalgia was common, its content — rites, roles, virtuous rulers — shows what this teacher valued and what he attacked.' },
        ],
        explanation: 'Ask what problem a text was answering in its own time. Praise of the past is often criticism of the present.',
        skill: 'contextualization',
      },
      unlocks: ['c4-china'],
      evidence: [
        { id: 'e4-zhou-ideal', title: 'Praising the Zhou founders', kind: 'testimony', origin: 'State of Lu · Kongzi, trad. 551–479 BCE', text: 'Kongzi travelled between states seeking a ruler who would adopt his teaching, and held up the early Zhou founders as a model: a way of judging the rulers of his own fractured day.', caveat: 'Known through sayings his followers compiled over generations: what a tradition remembered, not a recording.' },
      ],
    },
    {
      kind: 'source',
      id: 'd4-analects',
      source: {
        title: 'The Analects (Lunyu), 2.3 and 12.11',
        creator: 'Followers of Kongzi (Confucius)',
        date: 'Compiled over the 5th–2nd centuries BCE (dating debated)',
        origin: 'Lu and neighbouring states, north China',
        kind: 'Collection of sayings and dialogues',
        translation: 'James Legge, The Chinese Classics, vol. 1 (1861; revised 1893)',
        excerpt:
          'The Master said, "If the people be led by laws, and uniformity sought to be given them by punishments, they will try to avoid the punishment, but have no sense of shame. If they be led by virtue, and uniformity sought to be given them by the rules of propriety, they will have the sense of shame, and moreover will become good." … Confucius replied, "There is government, when the prince is prince, and the minister is minister; when the father is father, and the son is son."',
        provenance:
          'Transmitted in manuscript and print for over two thousand years; the earliest surviving manuscript copies date from the Han dynasty. Legge, a Scottish missionary who later became Oxford\'s first professor of Chinese, published this translation in Hong Kong.',
        context:
          'Kongzi (trad. 551–479 BCE) lived as Zhou royal authority dissolved into competing states, some of whose rulers began to govern through written penal laws: Zheng had its penal laws cast in bronze in 536 BCE. In 12.11 he answers Duke Jing of Qi, a state where powerful ministerial families were gaining ground on the ruler.',
      },
      questions: [
        {
          id: 'd4-analects-q1',
          prompt: 'Read 2.3 in its context. What is Kongzi arguing against?',
          options: [
            { text: 'Rulers who govern mainly by written laws and punishments, as some states were beginning to do.', correct: true, feedback: 'Yes. In context, 2.3 is a position in a live debate about how to govern — one that later Legalist thinkers would answer.' },
            { text: 'The very idea of having laws and punishments, which he wanted abolished in favour of virtue alone.', feedback: 'Too strong. He ranks virtue and ritual above punishment; he does not abolish law. The comparison is about emphasis.' },
            { text: 'Popular movements in Lu demanding that the people, not hereditary rulers, should govern the states.', feedback: 'Anachronism. There was no democratic movement in the Chinese states to oppose; the debate was about ways of ruling subjects.' },
            { text: 'Buddhist monks from India who urged people to abandon their families and their duties to the ruler.', feedback: 'Buddhism reached China only around the 1st century CE, long after the Analects took shape.' },
          ],
          explanation: 'A text\'s claims sharpen when you know its opponents. Reconstruct the debate a source was taking part in.',
          skill: 'contextualization',
        },
        {
          id: 'd4-analects-q2',
          prompt: 'Saying 12.11 — "when the prince is prince … the son is son" — is often called conservative. What does context add?',
          options: [
            { text: 'At a court overshadowed by ambitious ministers, telling a ruler to rule was also a demand on the powerful.', correct: true, feedback: 'Yes. The saying binds ruler as well as ruled. Context restores an edge that a modern label can blunt.' },
            { text: 'Spoken to a weak duke, it shows that Kongzi wanted ruler and minister to share power on equal terms at court.', feedback: 'No — it assumes hierarchy. The point is that each role carries duties, not that the roles are equal.' },
            { text: 'It states a timeless truth about social order, so its original setting adds nothing to its meaning.', feedback: 'Claims of timelessness are themselves historical. The saying answered a particular duke in a particular situation.' },
            { text: 'It proves that Chinese political culture has always been authoritarian, from Kongzi to the present.', feedback: 'One saying cannot carry a civilisation, and Chinese thinkers argued fiercely about hierarchy and resistance.' },
          ],
          explanation: 'Labels like "conservative" or "radical" belong to our politics. Ask what a statement meant to its first audience.',
          skill: 'contextualization',
        },
        {
          id: 'd4-analects-q3',
          prompt: 'Legge renders li as "the rules of propriety". Why should that matter to a reader?',
          options: [
            { text: 'Translation is interpretation: "propriety" can make li sound like Victorian manners, not ritual order.', correct: true, feedback: 'Yes. Translations have contexts too. Many modern translators prefer "ritual" or "the rites".' },
            { text: 'It does not matter: a scholar of Legge\'s standing gives a neutral, exact English equivalent for each term.', feedback: 'No translation is neutral, however learned the translator. Word choices import the translator\'s world.' },
            { text: 'Because Legge, as a missionary, invented the passage to make Kongzi sound more like a Christian moralist.', feedback: 'The passage is genuine. The issue is how its key terms are rendered.' },
            { text: 'Because li really means "law", so the rendering hides the fact that Kongzi is praising a legal code.', feedback: 'In this passage li is contrasted with law and punishment. It means the rites, or ritual propriety.' },
          ],
          explanation: 'Contextualise the translation as well as the text. The words you read passed through another world on their way to you.',
          skill: 'contextualization',
        },
      ],
      evidence: [
        { id: 'e4-analects', title: 'Virtue above punishment', kind: 'text', origin: 'Lu, north China · compiled 5th–2nd c. BCE', text: '"If they be led by virtue … they will have the sense of shame": Kongzi ranks ritual and virtue above laws and punishments, as states such as Zheng cast penal laws in bronze (536 BCE).', caveat: 'A compilation by later followers, read here through Legge\'s Victorian rendering of li as "the rules of propriety".' },
      ],
    },
    {
      kind: 'npc',
      id: 'd4-renouncer',
      name: 'Wandering renouncer',
      role: 'Imagined echo · Kingdom of Magadha, Ganges valley · c. 420 BCE',
      imagined: true,
      look: { skin: '#7a4a2c', robe: '#c8762e', trim: '#a35a22', hair: '#141010', hat: 'none', prop: 'staff', elder: true },
      lines: [
        { text: 'I left my household to seek release. On the roads between the new walled cities — Rajagriha, Shravasti, Kaushambi — you meet many like me.' },
        { text: 'Some follow the sage of the Shakyas, called the Buddha, the awakened one. Others follow Mahavira, revered by the Jains, who taught that no living being may be harmed. The Ajivikas say that all is fated.' },
        { text: 'Brahmin teachers speak of atman, the self, and brahman, the reality behind all things. We all argue about karma, rebirth and how to escape the cycle. Kings patronise us; merchants feed us.' },
        { who: 'Minerva', text: 'The texts about these teachers were written down long afterwards: the Pali Buddhist canon in Sri Lanka in the 1st century BCE, Jain scriptures later still. Even the Buddha\'s dates are uncertain.' },
        { who: 'Minerva', text: 'The long chronology, from the Sri Lankan chronicles, puts his death in 486 or 483 BCE; many specialists now prefer about 400 BCE. Shift that date, and his supposed "contemporaries" shift too.' },
      ],
      question: {
        id: 'd4-renouncer-q',
        prompt: 'Why does the dating debate over the Buddha matter for the idea of an "Axial Age"?',
        options: [
          { text: 'The Axial Age rests partly on teachers being contemporaries; uncertain dates can make or break that.', correct: true, feedback: 'Yes. A pattern built on dates is only as solid as the dates. Chronology is part of context.' },
          { text: 'It does not matter: the Buddha\'s ideas would have been the same whichever century he happened to live in.', feedback: 'Ideas respond to conditions — cities, states, money. When he lived changes what he was responding to.' },
          { text: 'Because the Buddha met Kongzi on his travels, and the date tells us when their meeting took place.', feedback: 'There is no evidence they met, or knew of each other. The parallel is drawn by modern scholars.' },
          { text: 'Because the Buddha wrote his teachings down himself, so his date fixes the date of the earliest texts.', feedback: 'He did not. The teachings were transmitted orally and written down centuries after his death.' },
        ],
        explanation: 'Grand patterns are built from small dates. Before admiring a synchronism, check how firm each date is.',
        skill: 'contextualization',
      },
      unlocks: ['c4-india'],
      evidence: [
        { id: 'e4-buddha-dates', title: 'The Buddha\'s moving dates', kind: 'scholarship', origin: 'Ganges valley · d. 486/483 BCE (long chronology) or c. 400 BCE', text: 'The long chronology puts the Buddha\'s death in 486 or 483 BCE; many specialists now prefer about 400 BCE. His teachings were first written down in Sri Lanka in the 1st century BCE.', caveat: 'The question remains open; shift his date and his supposed "contemporaries" in other lands shift too.' },
        { id: 'e4-renouncers', title: 'Renouncers among new cities', kind: 'scholarship', origin: 'Ganges valley · from c. 6th century BCE', text: 'As new walled cities and kingdoms grew and Magadha rose to power, Buddhist, Jain and Ajivika renouncers left their households to seek release from the cycle of rebirth.', caveat: 'The texts about them were written down centuries later; they show what traditions remembered.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd4-anachronism',
      challenge: {
        type: 'anachronism',
        title: 'A Traveller\'s Tale, c. 500 BCE',
        prompt: 'This imagined journey is set around 500 BCE. The route is fanciful, but most details fit the period. Find the anachronisms: details that could not be true at that date.',
        segments: [
          { text: 'In the year we call 500 BCE, a Greek merchant leaves Miletus, a city then ruled by the Persian king Darius. ' },
          { text: 'At Sardis he pays a toll in stamped coins, an invention of the Lydians about a century before. ' },
          { text: 'Along the royal roads towards Persepolis, officials record his travel rations on clay tablets in the Elamite language. ' },
          { text: 'In Gandhara, a province of the empire, he visits a great stone stupa raised by the emperor Ashoka. ', flaw: 'Ashoka ruled c. 268–232 BCE, more than two centuries later.' },
          { text: 'He then joins a caravan heading east along the Silk Road. ', flaw: '"Silk Road" was coined by Ferdinand von Richthofen in 1877, and the Han-era routes it names took shape only after Zhang Qian\'s journeys in the 2nd century BCE.' },
          { text: 'In the state of Lu he listens to a teacher named Kong Qiu, said to have held office under the duke. ' },
          { text: 'That night he writes up his journey on sheets of paper. ', flaw: 'The earliest known paper, from China, dates to the 2nd century BCE. Around 500 BCE Chinese texts were written on bamboo, wood or silk.' },
          { text: 'News reaches him that the king of Qin has united all the Chinese states. ', flaw: 'Qin completed its conquest of the other states in 221 BCE.' },
          { text: 'Home in Miletus, he tells the whole tale to the philosopher Socrates.', flaw: 'Socrates was born in Athens c. 470 BCE, decades after this journey.' },
        ],
        explanation:
          'Contextualising means checking that every detail belongs to its moment. Coins, Elamite ration tablets and Kong Qiu fit c. 500 BCE; Ashoka, the "Silk Road", paper, Qin\'s empire and Socrates do not.',
        skill: 'contextualization',
      },
      unlocks: ['c4-coins'],
      evidence: [
        { id: 'e4-coins', title: 'Coins across Eurasia', kind: 'artefact', origin: 'Lydia, China and South Asia · 7th–4th c. BCE', text: 'Electrum coins in Lydia from the late 7th century BCE; bronze spade and knife money in China from the 6th–5th; punch-marked silver in South Asia from the 6th–4th. Money, markets and cities spread together.', caveat: 'Links between coinage and new kinds of thought are suggestive, not proven: a context, not a cause.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd4-curator',
      name: 'Museum curator',
      role: 'Imagined echo · A museum gallery, London · 2010s',
      imagined: true,
      look: { skin: '#8a5a3c', robe: '#2e3a4a', trim: '#c9b27a', hair: '#3a2a20', hat: 'none', prop: 'tablet' },
      lines: [
        { text: 'This clay barrel is the Cyrus Cylinder. Hormuzd Rassam excavated it at Babylon in 1879. It is written in Akkadian cuneiform, the language of Babylonian scribes.' },
        { text: 'It was made after Cyrus of Persia took Babylon in 539 BCE. It says the god Marduk chose Cyrus to replace the impious king Nabonidus, and that Cyrus returned displaced gods and peoples to their homes.' },
        { text: 'In 1971 the Shah of Iran hailed it as the first charter of human rights, and a replica was presented to the United Nations. You will still see it described that way.' },
        { who: 'Minerva', text: 'Context tells another story. The cylinder follows the conventions of Mesopotamian royal building inscriptions — it even names an earlier Assyrian king, Ashurbanipal. Conquerors had long claimed to be the chosen of a city\'s god.' },
        { who: 'Minerva', text: 'The Hebrew Bible separately remembers Cyrus as the king who let exiles return to Jerusalem; the Book of Isaiah calls him the Lord\'s "anointed". The cylinder itself does not mention the Judeans.' },
      ],
      question: {
        id: 'd4-curator-q',
        prompt: 'Why is it anachronistic to call the Cyrus Cylinder "the first charter of human rights"?',
        options: [
          { text: 'It is royal propaganda in an old genre, a conqueror claiming divine favour; "human rights" is a far later idea.', correct: true, feedback: 'Yes. The policies it describes may have been real and even humane, but universal individual rights belong to modern history.' },
          { text: 'Because Cyrus never in fact took Babylon: the cylinder invents a peaceful conquest to flatter the king.', feedback: 'He did, in 539 BCE; Babylonian chronicles record it. The problem is the label, not the event.' },
          { text: 'Because the cylinder is a modern forgery, made to support Iranian claims after it surfaced in 1971.', feedback: 'It is genuine: Rassam excavated it at Babylon in 1879, and parts of its text appear on clay tablets. Its interpretation is the issue.' },
          { text: 'Because the Persians had no writing of their own, so the text must be a later Babylonian invention.', feedback: 'Persian kings used Elamite, Akkadian and Aramaic, and Old Persian cuneiform from Darius\' time. This text is Akkadian, for a Babylonian audience.' },
        ],
        explanation: 'Modern uses of an old text are part of its story, but they are not its context. Read a source within its genre and its world first.',
        skill: 'contextualization',
      },
      unlocks: ['c4-persia'],
      evidence: [
        { id: 'e4-cyrus', title: 'The Cyrus Cylinder', kind: 'artefact', origin: 'Babylon · after 539 BCE (excavated 1879)', text: 'In Akkadian and in Babylonian royal style, it says Marduk chose Cyrus to replace the impious Nabonidus, and that Cyrus returned displaced gods and peoples to their homes.', caveat: 'A conqueror\'s propaganda in an old genre; it never mentions the Judeans, and "human rights" is a modern label, made famous in 1971.' },
        { id: 'e4-zarathustra', title: 'Zarathustra\'s disputed date', kind: 'scholarship', origin: 'Iran · estimates c. 1500–500 BCE', text: 'Estimates for when Zarathustra lived run from about 1500 to about 500 BCE; many specialists favour the earlier range, because the language of his hymns, the Gathas, is close to the Rigveda\'s.', caveat: 'Dated by language, not by inscriptions or datable events, and the range spans a thousand years.' },
      ],
    },
    {
      kind: 'source',
      id: 'd4-pericles',
      source: {
        title: 'The Funeral Oration of Pericles',
        creator: 'Thucydides, reporting a speech by Pericles',
        date: 'Speech of winter 431/430 BCE; written down c. 430–400 BCE',
        origin: 'Athens',
        kind: 'Speech within a history',
        translation: 'Richard Crawley (1874)',
        excerpt:
          'Our constitution does not copy the laws of neighbouring states; we are rather a pattern to others than imitators ourselves. Its administration favours the many instead of the few; this is why it is called a democracy. If we look to the laws, they afford equal justice to all in their private differences … On the other hand, if I must say anything on the subject of female excellence to those of you who will now be in widowhood, it will be all comprised in this brief exhortation. Great will be your glory in not falling short of your natural character; and greatest will be hers who is least talked of among the men whether for good or for bad.',
        provenance:
          'Thucydides\' History of the Peloponnesian War survives in medieval Greek manuscripts. He states that he composed speeches as he thought the occasion demanded, keeping as close as he could to the general sense of what was actually said.',
        context:
          'Delivered at the public funeral for Athenians killed in the first year of war with Sparta. Only adult male citizens voted — perhaps 30,000–60,000 men, on varying estimates — in a population including women, resident foreigners and tens of thousands of enslaved people. Since 451/450 BCE citizenship required two Athenian parents.',
      },
      questions: [
        {
          id: 'd4-pericles-q1',
          prompt: 'Pericles says power lies with "the many". Who were "the many" in 431 BCE?',
          options: [
            { text: 'Adult male citizens with two Athenian parents — not women, resident foreigners or the enslaved.', correct: true, feedback: 'Yes. Athenian democracy was radical for its time and exclusive by ours. Context makes both statements true.' },
            { text: 'All free adults living in Athens and Attica, citizens and resident foreigners alike, men and women.', feedback: 'Women and metics (resident foreigners) had no vote, nor did the enslaved — together most of the population.' },
            { text: 'Only the wealthy landowning families, who could afford to leave their estates and sit in the Assembly.', feedback: 'Poorer citizens voted, sat on juries and, from Pericles\' time, were paid for jury service. That is what critics of democracy disliked.' },
            { text: 'Every free man in the Athenian empire, since allied cities sent their own voters to the Assembly.', feedback: 'Athens ruled allied cities whose people had no say in Athenian decisions — a point its critics made at the time.' },
          ],
          explanation: 'Words like "democracy" and "the many" must be filled with their period meaning. Ask who was included, and who was not.',
          skill: 'contextualization',
        },
        {
          id: 'd4-pericles-q2',
          prompt: 'This is praise of Athens at a wartime funeral, written up by Thucydides. What follows?',
          options: [
            { text: 'It is an idealised portrait for a patriotic occasion, filtered through a historian who admits shaping his speeches.', correct: true, feedback: 'Yes. Genre (funeral oration), occasion (the war dead) and transmission (Thucydides) all push towards idealisation.' },
            { text: 'It is a neutral description of how Athens worked, since Thucydides prided himself on strict accuracy above all.', feedback: 'A funeral speech exists to praise. Thucydides himself goes straight on to describe the plague and the city\'s later failures.' },
            { text: 'It is a word-for-word transcript of what Pericles said, taken down by Thucydides as he stood among the mourners.', feedback: 'There were no stenographers. Thucydides says he gave speakers what the occasion seemed to demand.' },
            { text: 'It is worthless as historical evidence, because a patriotic speech at a state funeral can only mislead us.', feedback: 'It is powerful evidence of Athenian ideals and self-image — exactly what such a speech was meant to project.' },
          ],
          explanation: 'Occasion and genre are context. A eulogy is evidence of ideals; to learn practice, look elsewhere.',
          skill: 'contextualization',
        },
        {
          id: 'd4-pericles-q3',
          prompt: 'Kongzi grounds order in hierarchy; Pericles boasts of rule by the many. What does reading them together show?',
          options: [
            { text: 'Both voice male elites and assume excluded groups; neither "hierarchy" nor "democracy" meant what we expect.', correct: true, feedback: 'Yes. The Athenian ideal excluded most residents; the Confucian one bound rulers to duties. Context unsettles both easy labels.' },
            { text: 'That Greece had invented political freedom while China was ruled by unquestioning obedience to hierarchy.', feedback: 'That is a Eurocentric contrast. Both societies were hierarchical, and both had internal critics.' },
            { text: 'That the two traditions influenced each other, carried by traders along the long routes between Greece and China.', feedback: 'There is no evidence of contact. Comparison is a historian\'s tool, not a claim of connection.' },
            { text: 'That neither text can teach us anything now, since both were bound to societies so unlike our own.', feedback: 'Both remain powerful. Context does not dismiss them; it lets us see what they meant.' },
          ],
          explanation: 'Comparing contexts protects against flattering one tradition and flattening another.',
          skill: 'contextualization',
        },
      ],
      unlocks: ['c4-greece'],
      evidence: [
        { id: 'e4-pericles', title: 'Pericles\' funeral speech', kind: 'text', origin: 'Athens · 431/430 BCE, written up by Thucydides', text: 'Athens is "a pattern to others", its administration favouring "the many instead of the few"; yet war widows are told their glory lies in being least talked of among men.', caveat: 'An idealised wartime eulogy, composed by Thucydides as he thought the occasion demanded.' },
        { id: 'e4-citizens', title: 'Who counted as "the many"', kind: 'data', origin: 'Athens · 5th century BCE', text: 'Only adult male citizens voted, perhaps 30,000–60,000 men, and from 451/450 BCE they needed two Athenian parents. Women, resident foreigners and tens of thousands of enslaved people had no vote.', caveat: 'Population figures are estimates and vary widely.' },
      ],
    },
    {
      kind: 'seminar',
      id: 'd4-seminar',
      title: 'When Did the Buddha Live?',
      region: 'South Asia',
      question: 'Did the Buddha die in the 480s BCE, as a corrected Sri Lankan chronology implies, or nearer 400 BCE or later?',
      briefing: [
        'Every date for the Buddha counts back from Ashoka, whose reign (c. 268–232 BCE) is anchored because one of his edicts names five Hellenistic kings. The Sri Lankan chronicles, the Dipavamsa and Mahavamsa, compiled in about the 4th and 5th centuries CE, put the death 218 years before Ashoka\'s consecration. Theravada tradition dates it to 544/543 BCE; re-anchored on Ashoka\'s modern dates, the 218 years give c. 486 or 483 BCE.',
        'That "corrected long chronology" held for decades. Northern Buddhist sources in Sanskrit and Chinese put only about 100 years between the death and Ashoka: c. 368 BCE, the "short chronology". In 1988 Heinz Bechert convened a symposium near Göttingen, published from 1991. He argued that the death fell considerably later than c. 480 BCE, in the 4th century, but denied that 368 was a historical date.',
        'Richard Gombrich read the Dipavamsa\'s own figures for its succession of Vinaya masters, the monks who kept the monastic rules, as implying 136 years, not 218: a death c. 404 BCE. Archaeology cannot date a person directly. But at Lumbini, which an Ashokan pillar marks as the birthplace, Robin Coningham\'s team found a timber structure beneath Ashoka\'s brick temple, dated to the 6th century BCE.',
      ],
      scholars: [
        { name: 'Wilhelm Geiger', work: 'The Mahāvaṃsa or the Great Chronicle of Ceylon', year: 1912, position: 'Translating the chronicle, he trusted its interval of 218 years between the Buddha\'s death and Ashoka\'s consecration but re-anchored it on modern dates for Ashoka: the death probably fell in 483 BCE.' },
        { name: 'Heinz Bechert (ed.)', work: 'The Dating of the Historical Buddha / Die Datierung des historischen Buddha, Part 1', year: 1991, position: 'The corrected long chronology cannot be upheld: the death fell considerably later, probably in the 4th century BCE. Yet no exact date can be fixed, and 368 BCE has no historical basis.' },
        { name: 'Richard Gombrich', work: '"Dating the Buddha: a red herring revealed", in Bechert (ed.), The Dating of the Historical Buddha, Part 2', year: 1992, position: 'The Dipavamsa\'s own figures for its lineage of Vinaya masters imply 136 years, not 218, from the death to Ashoka\'s consecration: the Buddha died c. 404 BCE, within a few years.' },
        { name: 'Robin Coningham and colleagues', work: '"The earliest Buddhist shrine: excavating the birthplace of the Buddha, Lumbini (Nepal)", Antiquity', year: 2013, position: 'Postholes of a timber structure beneath Ashoka\'s brick temple, dated by radiocarbon and luminescence to the 6th century BCE, may mark the earliest Buddhist shrine and support an earlier date for the Buddha.' },
      ],
      questions: [
        {
          id: 'd4-seminar-q1',
          prompt: 'Why do the long and short chronologies differ by more than a century?',
          options: [
            { text: 'Both count back from Ashoka, but the Sri Lankan chronicles put 218 years between them, the northern sources only about 100.', correct: true, feedback: 'Yes. The anchor is shared; the interval is not. The debate is over which tradition\'s number to trust, and how those numbers were built.' },
            { text: 'The two traditions disagree about Ashoka\'s own reign, which one places in the 4th century BCE and the other in the 3rd.', feedback: 'No. Both are re-anchored on the same Ashoka, c. 268–232 BCE, fixed by the Hellenistic kings in his edicts. They differ over the interval.' },
            { text: 'The long chronology rests on radiocarbon dates from Lumbini, while the short one rests on the testimony of texts.', feedback: 'No. Both chronologies come from Buddhist texts. The Lumbini dates were published only in 2013, long after both were formulated.' },
            { text: 'The Sri Lankan chronicles count from Greek kings and the northern sources from Chinese dynasties, so their calendars clash.', feedback: 'No. Both count years from the Buddha\'s death to Ashoka. The Greek kings are a modern way of fixing Ashoka himself.' },
          ],
          explanation: 'A relative chronology is only as good as its anchor and its intervals. Ask which part of a date is fixed, and which is borrowed from tradition.',
          skill: 'chronology',
        },
        {
          id: 'd4-seminar-q2',
          prompt: 'What did the Göttingen symposium change?',
          options: [
            { text: 'It broke the long acceptance of a death c. 480 BCE: many arguments now pointed later, though no new date won agreement.', correct: true, feedback: 'Yes. Bechert said plainly that no new chronology would satisfy most experts. The symposium shifted the burden of proof rather than settling it.' },
            { text: 'It settled the question: its participants agreed that the Buddha died in 368 BCE, exactly as the short chronology holds.', feedback: 'No. Bechert, its organiser, denied that 368 BCE was a historical date, and the papers offered a range of later dates.' },
            { text: 'It confirmed the Theravada date of 544/543 BCE by checking the Sri Lankan chronicles against the archaeology of Lumbini.', feedback: 'No. The symposium moved scholarship away from early dates, and the Lumbini excavation was published only in 2013.' },
            { text: 'It concluded that the Buddha was probably a legend, so the attempt to date his life was largely abandoned afterwards.', feedback: 'No. The debate was about when he lived, not whether. Gombrich and others went on dating him from the same sources.' },
          ],
          explanation: 'A field can reject an old consensus without agreeing on a new one. Report that state honestly rather than choosing a date that merely sounds precise.',
          skill: 'historiography',
        },
        {
          id: 'd4-seminar-q3',
          prompt: 'What can the Lumbini excavation tell us about the Buddha\'s dates?',
          options: [
            { text: 'It dates a structure at a place Ashoka honoured as the birthplace; tying it to the Buddha\'s own lifetime is an inference.', correct: true, feedback: 'Yes. Archaeology dates timber, not a person. The link to the Buddha runs through a tradition already strong by Ashoka\'s time.' },
            { text: 'It fixes his birth in the 6th century BCE, because radiocarbon dated the wood of a shrine built by his own family.', feedback: 'Over-claim. Nothing identifies the builders, and an early shrine at a sacred place need not date the teacher it was later linked to.' },
            { text: 'It tells us nothing, because the site was identified as the Buddha\'s birthplace only by modern archaeologists.', feedback: 'No. An Ashokan pillar of the 3rd century BCE marks it as the birthplace. The question is what that tradition can tell us.' },
            { text: 'It supports the short chronology, since the timber shrine was probably built later than about 368 BCE.', feedback: 'No. The timber structure was dated to the 6th century BCE, which is why its excavators took it to favour an earlier date.' },
          ],
          explanation: 'Contextualise a find before attaching it to a famous name. Ask what was dated, how it is linked to the person, and who first made that link.',
          skill: 'contextualization',
        },
      ],
      synthesis: [
        'No date commands agreement. Many specialists now place the death around 400 BCE, give or take a few decades; Lance Cousins, reviewing the Göttingen volumes, favoured such a median chronology. Others still defend c. 480 BCE, and Theravada Buddhists keep their own era, whose 2,500th year was celebrated in 1956. Outside specialists greeted the Lumbini dates with caution.',
        'The method is the lesson. Each date is Ashoka plus an interval taken from a tradition written down centuries later, so the argument is really about how those traditions were built. Archaeology can date cities, coins and shrines, and test whether the urban world of the texts fits one century better than another, but it cannot by itself give the year a teacher died.',
      ],
      evidence: [
        { id: 'e4-ashoka-anchor', title: 'Counting back from Ashoka', kind: 'text', origin: 'Sri Lankan and northern Buddhist traditions · intervals from Ashoka (r. c. 268–232 BCE)', text: 'Every date for the Buddha is Ashoka plus an interval: 218 years in the Sri Lankan chronicles (c. 486/483 BCE once re-anchored), about 100 in northern sources (c. 368 BCE), 136 in Gombrich\'s reading (c. 404 BCE).', caveat: 'The intervals come from traditions written down centuries later; Ashoka\'s own date rests on the Hellenistic kings named in his edicts.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd4-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining a popular history',
        prompt: 'A popular world history testifies about the age of the sages. Press each statement, then present the evidence that breaks it. Some statements hold up.',
        witness: 'A popular world history (imagined composite of 20th-century views)',
        witnessLook: { skin: '#d8b090', robe: '#2a3448', trim: '#c8b070', hair: '#3a2a20', hat: 'none', prop: 'book' },
        statements: [
          {
            text: 'We can be sure that the Buddha and Kongzi were contemporaries, and that Zarathustra lived in the same age.',
            contradicts: ['e4-buddha-dates', 'e4-zarathustra'],
            press: 'A synchronism is only as firm as its dates. How securely is each teacher dated, and by what kind of evidence?',
            reveal: 'The long chronology put the Buddha\'s death in 486 or 483 BCE, but many specialists now prefer about 400 BCE; estimates for Zarathustra run from about 1500 to 500 BCE. "We can be sure" outruns the evidence.',
          },
          {
            text: 'Kongzi grounded order in hierarchy: prince and minister, father and son, each keeping to his role.',
            press: 'This holds: "when the prince is prince … the son is son". But ask whom the saying binds. Spoken to a duke whose court was overshadowed by ministers, it was a demand on the ruler too.',
          },
          {
            text: 'He was a defender of whoever held power, and passed no judgement on the rulers of his day.',
            contradicts: ['e4-zhou-ideal', 'e4-analects'],
            press: 'A label from our politics. Read him in his own context: what did he say about how the rulers of his day governed?',
            reveal: 'Kongzi held up the early Zhou founders as a model by which to judge the rulers of his fractured day, and ranked virtue and ritual above laws and punishments just as states such as Zheng cast penal laws in bronze.',
          },
          {
            text: 'The Buddha\'s India was a timeless land of forest hermits, untouched by cities, kings or money.',
            contradicts: ['e4-renouncers', 'e4-coins'],
            press: '"Timeless" is a warning word. What was changing in the Ganges valley when the renouncers set out?',
            reveal: 'Renouncers left their households as new walled cities and kingdoms grew and Magadha rose to power, and South Asia had punch-marked silver coins, dated variously from the 6th to the 4th century BCE.',
          },
          {
            text: 'Cyrus of Persia took Babylon in 539 BCE, and his cylinder says that he returned displaced gods and peoples to their homes.',
            press: 'This holds: Babylonian chronicles record the conquest, and the cylinder does say this. But what a text says is not yet what it means. Ask what kind of text it is.',
          },
          {
            text: 'The Cyrus Cylinder is the world\'s first charter of human rights.',
            contradicts: ['e4-cyrus'],
            press: 'A modern label on an ancient object. Read it within its own genre first: who made it, in what style, and to say what?',
            reveal: 'Written in Akkadian in Babylonian royal style, it says Marduk chose Cyrus to replace the impious Nabonidus: a conqueror\'s propaganda in an old genre. "Human rights" is a modern label, made famous in 1971.',
          },
          {
            text: 'Athens gave power to all who lived there: its democracy was the same as ours.',
            contradicts: ['e4-citizens', 'e4-pericles'],
            press: 'Fill the word with its period meaning. Who exactly could vote in Pericles\' Athens?',
            reveal: 'Only adult male citizens voted, perhaps 30,000–60,000 men; women, resident foreigners and tens of thousands of enslaved people had no vote. Pericles himself tells war widows to be least talked of among men.',
          },
        ],
        explanation: 'Popular histories read the past through their own present: human rights, democracy, timeless sages. Put each claim back into its own world and its own dates, and say plainly where it survives.',
        skill: 'contextualization',
      },
    },
    {
      kind: 'debate',
      id: 'd4-gate',
      title: 'Was There an Axial Age?',
      question: 'Did a single "axial" breakthrough transform thought across Eurasia between 800 and 200 BCE — or is it a pattern that scholars imposed?',
      briefing: [
        'In 1949, in the aftermath of the Second World War, Karl Jaspers argued that between about 800 and 200 BCE thinkers in China, India, Iran, Israel and Greece independently laid the spiritual foundations on which humanity still stands. He called it the Achsenzeit, the Axial Age.',
        'Sociologists such as Shmuel Eisenstadt (1986) and Robert Bellah (2011) refined the idea: a new tension between a transcendent order and the everyday world, voiced by intellectuals who could criticise rulers.',
        'Critics asked why Egypt, Mesopotamia, Africa and the Americas were left out; whether the dates of Zarathustra and the Buddha really fit; and whether "axiality" is a modern European philosophical ideal projected backwards.',
        'Recent work tests the idea with data. Baumard and colleagues (2015) linked moralising religions to rising affluence; Mullins and colleagues (2018), using the Seshat databank, found "axial" features spread over a longer period and wider area than the theory claims.',
      ],
      scholars: [
        { name: 'Karl Jaspers', work: 'Vom Ursprung und Ziel der Geschichte (The Origin and Goal of History)', year: 1949, position: 'Between c. 800 and 200 BCE, parallel breakthroughs in several regions created the reflective, universal thought on which humanity still draws.' },
        { name: 'S. N. Eisenstadt (ed.)', work: 'The Origins and Diversity of Axial Age Civilizations', year: 1986, position: 'Axial civilisations institutionalised a tension between transcendental and mundane orders, carried by autonomous intellectual elites — with diverse outcomes.' },
        { name: 'Robert N. Bellah', work: 'Religion in Human Evolution: From the Paleolithic to the Axial Age', year: 2011, position: 'The Axial Age saw "theoretic" culture — reflection on myth and ritual — emerge in four cases: ancient Israel, Greece, China and India.' },
        { name: 'Nicolas Baumard, Alexandre Hyafil, Ian Morris & Pascal Boyer', work: '"Increased Affluence Explains the Emergence of Ascetic Wisdoms and Moralizing Religions", Current Biology', year: 2015, position: 'Ascetic, moralising doctrines appeared where energy capture per person passed a threshold, as rising affluence shifted human motivations.' },
        { name: 'Daniel Austin Mullins et al.', work: '"A Systematic Assessment of \'Axial Age\' Proposals Using Global Comparative Historical Evidence", American Sociological Review', year: 2018, position: 'Seshat data show traits claimed as "axial" appearing at different times, some centuries or millennia before 800 BCE; the authors suggest growing social complexity may explain the pattern better than a single age.' },
      ],
      questions: [
        {
          id: 'd4-gate-q1',
          prompt: 'Why might the Axial Age idea have appealed so strongly to Jaspers in 1949?',
          options: [
            { text: 'After world war and genocide, it offered humanity a shared moral origin, neither Christian nor purely Western.', correct: true, feedback: 'Yes. Jaspers sought a universal history that could unite humanity. Context explains a theory\'s appeal — not its truth.' },
            { text: 'New excavations had just revealed contacts and borrowings between the five traditions that he went on to compare.', feedback: 'No such discoveries prompted it. The idea came from comparing texts long known to scholars.' },
            { text: 'As a specialist in Chinese and Indian languages, he could read the founding texts in the original.', feedback: 'He was a psychiatrist turned philosopher who relied on translations — one reason specialists later probed his claims.' },
            { text: 'He wanted to show that Greek reason and Hebrew prophecy had surpassed the thought of every other civilisation.', feedback: 'Rather the opposite: he set China and India beside Greece and Israel. Critics still found European assumptions in his criteria.' },
          ],
          explanation: 'Contextualise the scholar as well as the source. Ideas about the past answer questions from the historian\'s present.',
          skill: 'contextualization',
        },
        {
          id: 'd4-gate-q2',
          prompt: 'Which finding most directly challenges a distinct Axial Age?',
          options: [
            { text: 'Comparative data showing "axial" traits, such as moralising norms, appearing centuries or millennia before 800 BCE.', correct: true, feedback: 'Yes. If the traits appear far outside the supposed age, the "age" may be an artefact of the cases chosen.' },
            { text: 'The fact that the thinkers never met or read one another, so no single movement can have linked them across Eurasia.', feedback: 'Jaspers stressed independent, parallel development, so lack of contact is part of his theory, not a challenge to it.' },
            { text: 'Evidence that Kongzi was a historical teacher, not a figure invented by later compilers of the Analects.', feedback: 'His historicity is broadly accepted and is not what the debate is about.' },
            { text: 'The wide popularity of Axial Age books today, which shows the idea answers modern rather than ancient needs.', feedback: 'Popularity is not evidence either way about the ancient past, whatever it says about modern tastes.' },
          ],
          explanation: 'A pattern drawn from chosen cases must survive a test against all cases. Systematic comparison is how historians check a grand synthesis.',
          skill: 'historiography',
        },
        {
          id: 'd4-gate-q3',
          prompt: 'What move do the affluence hypothesis and the Seshat study share?',
          options: [
            { text: 'Both look to material and social conditions, not a simultaneous awakening, to explain changes in thought.', correct: true, feedback: 'Yes. Baumard\'s team points to affluence; Mullins\'s team suggests social complexity. Both contextualise ideas in economies and societies.' },
            { text: 'Both confirm Jaspers\'s dates of 800–200 BCE exactly, while offering a new material explanation for them.', feedback: 'Neither does. The Seshat study in particular finds traits well outside 800–200 BCE.' },
            { text: 'Both rely on close reading of the ancient texts themselves, rather than on Jaspers\'s broad generalisations.', feedback: 'Both use large comparative datasets, which raises its own questions about how texts and societies are coded.' },
            { text: 'Both prove that religion and philosophy have no effect on how societies develop, only the other way round.', feedback: 'Neither claims that. They ask which conditions made certain ideas likely to take hold.' },
          ],
          explanation: 'Explanations shift between ideas, material conditions and data. Each method brings new evidence — and new blind spots.',
          skill: 'historiography',
        },
      ],
      duel: [
        {
          scholar: 'Karl Jaspers',
          claim: 'Sages in several lands were contemporaries: their parallel breakthroughs fall together between 800 and 200 BCE.',
          mode: 'rebut',
          accept: ['e4-buddha-dates', 'e4-zarathustra'],
          win: 'The Buddha may have died in 486 or about 400 BCE, which changes who his "contemporaries" were, and Zarathustra may have lived as early as 1500 BCE. A synchronism is only as firm as the dates beneath it.',
          miss: 'Test the dates that the synchronism rests on.',
        },
        {
          scholar: 'S. N. Eisenstadt (ed.)',
          claim: 'A new kind of intellectual arose who could judge rulers against a higher order.',
          mode: 'support',
          accept: ['e4-zhou-ideal', 'e4-analects'],
          win: 'Kongzi measured the rulers of his day against the Zhou founders, and ranked virtue and ritual above government by punishment just as states began casting penal laws in bronze.',
          miss: 'Which teacher held rulers to a standard above their own commands?',
        },
        {
          scholar: 'Nicolas Baumard, Alexandre Hyafil, Ian Morris & Pascal Boyer',
          claim: 'Ascetic, moralising teachings took hold where societies were growing richer.',
          mode: 'support',
          accept: ['e4-coins'],
          win: 'Coined money and markets spread through Lydia, China and South Asia in the same centuries as the new teachings: a sign of new commercial wealth. Baumard\'s team measured energy use per person; coins are context, not proof.',
          miss: 'Look for signs of wealth itself, not just of bigger cities and states.',
        },
        {
          scholar: 'A sceptic',
          claim: 'Pericles\' Athens was a democracy in our sense: power lay with all its people.',
          mode: 'rebut',
          accept: ['e4-pericles', 'e4-citizens'],
          win: 'Only adult male citizens with two Athenian parents voted, amid women, resident foreigners and tens of thousands of enslaved people. Pericles himself tells widows to be least talked of among men.',
          miss: 'Ask who was included in "the many", and who was not.',
        },
      ],
      synthesis: [
        'Few specialists now accept a single, simultaneous Axial breakthrough. Many still find the concept useful as a comparative question: why did reflective, universalising and ethically demanding traditions take hold in several societies as cities, states and money grew?',
        'The debate is a lesson in context at two levels: the texts belong to their worlds, and the frame that groups them belongs to Jaspers\'s 1949. Every period label is an argument.',
      ],
      unlocks: ['c4-axial', 'c4-beyond'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have read sages and statesmen in their own worlds. Context does not shrink them; it lets you hear what they were actually saying.' },
    { who: 'Minerva', text: 'In 221 BCE Qin unites the Chinese states, and across Afro-Eurasia great empires take shape. Their histories, inscriptions and coins will often disagree — and you must learn to weigh one witness against another.' },
  ],

  codex: [
    {
      id: 'c4-china',
      title: 'The Hundred Schools and the Warring States',
      body: [
        'As Zhou royal power faded, rival states fought through the Spring and Autumn (770–476 BCE) and Warring States (475–221 BCE) periods. Rulers recruited advisers, and competing teachings — later called the Hundred Schools — offered recipes for order.',
        'Kongzi (trad. 551–479 BCE) stressed ritual and humaneness; Mozi argued for impartial care and against wars of aggression; Mencius and Xunzi debated whether human nature is good or bad.',
        'Texts later grouped as Daoist, the Daodejing and the Zhuangzi, questioned striving and convention. The earliest known Daodejing material, on bamboo slips from a tomb at Guodian sealed around 300 BCE, was excavated in 1993.',
        'Legalist statesmen such as Shang Yang reshaped Qin around law, rewards and punishments, and households of farmers and soldiers. In 221 BCE Qin conquered its rivals; its First Emperor standardised script, weights, measures and coinage. The dynasty fell in 206 BCE.',
      ],
    },
    {
      id: 'c4-india',
      title: 'Renouncers of the Ganges',
      body: [
        'From around the 6th century BCE new cities and kingdoms grew in the Ganges valley, and Magadha became the most powerful of them. In this world, renouncers left their households to seek release from the cycle of rebirth.',
        'The oldest Upanishads, probably composed before the Buddha, explored the identity of atman, the self, with brahman, ultimate reality. The Buddha taught the Middle Way and the Four Noble Truths; Mahavira, revered by Jains, taught strict non-harm (ahimsa) and asceticism.',
        'Our sources are late: Buddhist teachings were transmitted orally and written down in Sri Lanka in the 1st century BCE. The long-chronology dates for the Buddha\'s death (486 or 483 BCE), derived from the Sri Lankan chronicles, have been widely revised to about 400 BCE, though the question remains open.',
      ],
    },
    {
      id: 'c4-persia',
      title: 'Persia, Exile and Return',
      body: [
        'Cyrus II founded the Achaemenid Persian empire, taking Media, Lydia and, in 539 BCE, Babylon. Under Darius I (r. 522–486 BCE) it stretched from the Aegean and Egypt to the Indus — the largest state the world had yet seen. Thousands of Elamite tablets from Persepolis record its rations and travel.',
        'Achaemenid kings invoked Ahuramazda, the Wise Lord of Zoroastrian tradition. When Zarathustra lived is fiercely debated: estimates run from about 1500 to about 500 BCE, and many specialists favour the earlier range because the language of his hymns, the Gathas, is close to that of the Rigveda.',
        'Prophets such as Amos and Isaiah in the 8th century BCE condemned injustice in Israel and Judah. Assyria destroyed the kingdom of Israel in 722 BCE; Babylon destroyed Jerusalem and its temple in 587/586 BCE and deported much of Judah\'s elite.',
        'In and after the exile much of the Hebrew Bible was edited into the forms we know, and the worship of one God without images took clearer shape. Like the Analects and the Buddhist canon, these are layered texts: ask when each layer was written and what crisis it answered.',
      ],
    },
    {
      id: 'c4-greece',
      title: 'Athens: Philosophy and Democracy',
      body: [
        'Greek thinkers from Thales (6th century BCE) to Aristotle (384–322 BCE) sought natural explanations and argued about ethics and politics. Socrates (c. 470–399 BCE) wrote nothing; we know him through Plato, Xenophon and the comic playwright Aristophanes.',
        'Athenian democracy, from the reforms of Cleisthenes in 508/507 BCE, let adult male citizens vote in the Assembly and serve on large juries chosen by lot. Pericles\' law of 451/450 BCE restricted citizenship to those with two Athenian parents.',
        'Women, resident foreigners and enslaved people were excluded; tens of thousands of the enslaved worked in households, workshops and the silver mines at Laurion. The same democracy ruled allied cities, and in 416 BCE it killed the men of Melos and enslaved the women and children.',
      ],
    },
    {
      id: 'c4-coins',
      title: 'Coins and Cities',
      body: [
        'Coins — pieces of metal of standard weight stamped by an authority — appeared in Lydia in western Anatolia in the late 7th century BCE, struck in electrum, an alloy of gold and silver. Greek cities and the Persian kings soon issued their own.',
        'In China, bronze money shaped like spades and knives circulated from around the 6th–5th centuries BCE. In South Asia, punch-marked silver coins are dated variously from the 6th to the 4th century BCE.',
        'Money, markets and cities spread together. Some scholars, such as Richard Seaford, link coinage to new kinds of abstract thought; others warn that such links are suggestive, not proven — a context, not a cause.',
      ],
    },
    {
      id: 'c4-beyond',
      title: 'Beyond the "Axis"',
      body: [
        'Jaspers\'s map left out much of the world. In north-east Africa, kings of Kush ruled Egypt as its 25th Dynasty (c. 744–656 BCE). Later, at Meroë, Kushites worked iron and wrote in Meroitic, a script whose signs can be read but whose language is still poorly understood.',
        'In West Africa the Nok culture of central Nigeria made striking terracotta sculptures and worked iron in the first millennium BCE. In the Andes, Chavín de Huántar, at its height in the first millennium BCE, drew pilgrims to stone galleries carved with powerful hybrid beings. In Mesoamerica, Olmec and early Maya centres built monuments, and writing appeared.',
        'Leaving these out was partly a matter of sources: Jaspers drew on texts that European scholars had long studied. Whether any of these societies showed "axial" features is a fair question; assuming they could not is not.',
      ],
    },
    {
      id: 'c4-axial',
      title: 'The Axial Age Debate',
      body: [
        'Karl Jaspers proposed the Axial Age in Vom Ursprung und Ziel der Geschichte (1949). Nineteenth-century writers had already noticed the synchronism; Jaspers turned it into a theory of world history.',
        'Eisenstadt and Bellah gave it sociological form. The Egyptologist Jan Assmann called it a "myth": what matters, he argued, is how later traditions remembered and canonised these texts, not a single breakthrough. Other critics objected that it treats a long, uneven process as one event.',
        'Data-driven studies — Baumard and colleagues (2015) on affluence, Mullins and colleagues (2018) on Seshat\'s global sample — moved the argument from philosophy to testing. The concept survives best as a question rather than an answer.',
      ],
    },
  ],

  cards: [
    { id: 'd4-k1', q: 'Who coined the term "Axial Age", and when?', a: 'The philosopher Karl Jaspers, in 1949, for roughly 800–200 BCE.' },
    { id: 'd4-k2', q: 'What did Kongzi mean by li and ren?', a: 'Li: the rites and ritual propriety that shape relationships. Ren: humaneness, the virtue of the good person.' },
    { id: 'd4-k3', q: 'Name two societies of this period left out of Jaspers\'s Axial Age.', a: 'For example Kush, whose kings ruled Egypt c. 744–656 BCE, and the Andean pilgrimage centre of Chavín de Huántar.' },
    { id: 'd4-k4', q: 'Why are the Buddha\'s dates uncertain?', a: 'His teachings were written down centuries later; many specialists now place his death c. 400 BCE rather than 483/486 BCE.' },
    { id: 'd4-k5', q: 'What did Mahavira teach?', a: 'Revered by Jains, he taught strict non-harm (ahimsa) and ascetic discipline to free the soul from karma.' },
    { id: 'd4-k6', q: 'What does the Cyrus Cylinder say about Cyrus?', a: 'In Babylonian royal style: that Marduk chose him to replace Nabonidus, and that he restored gods and peoples to their homes.' },
    { id: 'd4-k7', q: 'Why is calling the Cyrus Cylinder a "charter of human rights" anachronistic?', a: 'It is royal propaganda in an old Mesopotamian genre; "human rights" is a modern concept, a label promoted by the last Shah\'s government and made famous in 1971.' },
    { id: 'd4-k8', q: 'When did Babylon destroy Jerusalem, and what followed?', a: 'In 587/586 BCE. Judah\'s elite were deported, and much of the Hebrew Bible took shape during and after the exile.' },
    { id: 'd4-k9', q: 'Who could vote in Pericles\' Athens?', a: 'Only adult male citizens with two Athenian parents — not women, resident foreigners or enslaved people.' },
    { id: 'd4-k10', q: 'Where and when did coins first appear?', a: 'In Lydia, western Anatolia, in the late 7th century BCE, struck in electrum.' },
    { id: 'd4-k11', q: 'What happened in 221 BCE?', a: 'Qin conquered the last rival states, unifying China under its First Emperor.' },
    { id: 'd4-k12', q: 'What did Mullins and colleagues (2018) find about the Axial Age?', a: 'Using Seshat data, that traits claimed as "axial" often appeared centuries or millennia before 800 BCE, undercutting a single "age".' },
  ],

  curiosities: [
    { id: 'q4-pazyryk', title: 'A carpet kept by the ice', text: 'In a frozen burial mound at Pazyryk in the Altai mountains of Siberia, excavated by Sergei Rudenko in 1949, lay the oldest known knotted-pile carpet. Proposed dates run from the 5th to the 3rd century BCE, and where it was woven is still debated.' },
    { id: 'q4-jenne-jeno', title: 'A city on the inland Niger', text: 'Jenné-jeno, on the inland Niger delta in Mali, was settled from c. 250 BCE and became one of West Africa\'s oldest known cities. Digging from 1977, Susan and Roderick McIntosh argued that it grew through regional trade, before Arab merchants crossed the Sahara.' },
    { id: 'q4-lapita', title: 'Into the empty ocean', text: 'By c. 850 BCE, seafarers who made finely stamped Lapita pottery had sailed east from island Melanesia across open ocean to Fiji and Tonga, islands no humans had reached. Samoa soon followed, and Polynesian culture took shape among their descendants.' },
  ],

  readings: [
    { author: 'Karen Armstrong', title: 'The Great Transformation: The Beginning of Our Religious Traditions', year: 2006, level: 'start', note: 'A readable narrative built on Jaspers\'s idea; read it alongside the critics.' },
    { author: 'Paul Cartledge', title: 'Democracy: A Life', year: 2016, level: 'start', note: 'Ancient democracy in its own terms, exclusions included.' },
    { author: 'Benjamin I. Schwartz', title: 'The World of Thought in Ancient China', year: 1985, level: 'core', note: 'A classic study of early Chinese thought in its political setting.' },
    { author: 'Pierre Briant', title: 'From Cyrus to Alexander: A History of the Persian Empire', year: 2002, level: 'core', note: 'The authoritative history of the Achaemenids (French original 1996).' },
    { author: 'Robert N. Bellah & Hans Joas (eds.)', title: 'The Axial Age and Its Consequences', year: 2012, level: 'core', note: 'Specialists for and against the concept, region by region.' },
    { author: 'Johannes Bronkhorst', title: 'Greater Magadha: Studies in the Culture of Early India', year: 2007, level: 'deep', note: 'Argues that the renouncer traditions arose in a distinct eastern Gangetic culture.' },
    { author: 'E. Bruce Brooks & A. Taeko Brooks', title: 'The Original Analects: Sayings of Confucius and His Successors', year: 1998, level: 'deep', note: 'A bold, much-debated theory that the Analects grew layer by layer over two centuries.' },
    { author: 'Irving Finkel (ed.)', title: 'The Cyrus Cylinder: The King of Persia\'s Proclamation from Ancient Babylon', year: 2013, level: 'deep', note: 'Text, translation, and the cylinder\'s ancient and modern contexts.' },
    { author: 'Heinz Bechert (ed.)', title: 'The Dating of the Historical Buddha / Die Datierung des historischen Buddha, Part 1', year: 1991, level: 'deep', note: 'Papers from the 1988 symposium that reopened the question; Gombrich\'s essay is in Part 2 (1992).' },
    { author: 'L. S. Cousins', title: '"The Dating of the Historical Buddha: A Review Article", Journal of the Royal Asiatic Society 6', year: 1996, level: 'core', note: 'A clear guide to the rival chronologies and to what the Göttingen volumes achieved.' },
  ],
};
