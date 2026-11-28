import type { Age } from '../types';

export const age03: Age = {
  id: 'rivers-kings',
  num: 3,
  title: 'Rivers and Kings',
  subtitle: 'Cities, scribes and the first states',
  span: 'c. 3500 – 1150 BCE',
  focus: { lon: 31.13, lat: 29.98, label: 'Giza, Lower Egypt' },
  scene: 'nile-sunset',
  skill: 'sourcing',

  intro: [
    { who: 'Minerva', text: 'Welcome to the river valleys, Apprentice: the Tigris and Euphrates, the Nile, the Indus, the Yellow River — and a desert coast in Peru where monuments rose with no great river kingdom at all.' },
    { who: 'Minerva', text: 'Here people begin to write. That changes everything for a historian: now the sources speak — and every one of them was made by someone, for someone, for a reason.' },
    { who: 'Minerva', text: 'Your skill is sourcing: before you believe a text, ask who made it, when, for whom and why.' },
  ],

  lesson: {
    title: 'Sourcing: Interrogate Before You Read',
    lines: [
      { who: 'Minerva', text: 'With writing comes a new danger: texts that tell you what to think. Sourcing means questioning a document before you believe a word of it.' },
      { who: 'Minerva', text: 'Ask who made it. A king, a scribe, a temple, a merchant? Most early writing was made by and for institutions — the palace and the temple.' },
      { who: 'Minerva', text: 'Ask when and where, and how close the maker stood to the events. An inscription carved two generations later is not an eyewitness.' },
      { who: 'Minerva', text: 'Ask for whom and why. A victory stele addresses gods, subjects and posterity; an account tablet addresses an auditor. Each audience bends a text differently.' },
      { who: 'Minerva', text: 'Ask what kind of text it is. A law collection says what should happen — it is prescriptive. A receipt or a court record shows what did happen.' },
      { who: 'Minerva', text: 'Finally, ask what the source could not know, or would not say. Silence is part of a source\'s testimony too.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd3-scribe',
      name: 'Temple accountant',
      role: 'Imagined echo · Uruk, southern Mesopotamia · c. 3200 BCE',
      imagined: true,
      look: { skin: '#b07a52', robe: '#d8cfb8', trim: '#7a5a3a', hair: '#1a1410', hat: 'none', prop: 'tablet' },
      lines: [
        { text: 'I press a reed into damp clay: a sign for barley, marks for how much, a sign for the workers who received it. The great temple household of Uruk feeds many mouths, and someone must keep count.' },
        { text: 'Many of my signs are pictures — a jar, an ox head, a sheaf of grain. But my tablets are not stories. They are receipts, rations, lists of fields and herds.' },
        { text: 'Young scribes learn by copying lists — of officials, of vessels, of animals — the same lists, generation after generation.' },
        { who: 'Minerva', text: 'About five thousand archaic tablets survive from Uruk, from c. 3300–3000 BCE. Most — on usual counts some 85 per cent — are administrative; most of the rest are lexical lists like the ones the scribe describes.' },
        { who: 'Minerva', text: 'Note what is missing: no royal boasts, no myths, no letters. In Mesopotamia writing began as a tool of institutions; literature came centuries later. A source\'s genre tells you which questions it can answer.' },
      ],
      question: {
        id: 'd3-scribe-q',
        prompt: 'Most of the earliest Mesopotamian writing is accounts. What does that suggest about why writing appeared there?',
        options: [
          { text: 'It was developed first as a tool for large institutions to track goods, land and labour.', correct: true, feedback: 'Yes. In Mesopotamia, at least, writing grew out of administration. Literature and royal propaganda followed later.' },
          { text: 'It was invented to preserve myths, hymns and poems that had until then been passed down orally.', feedback: 'Literary texts appear centuries later, around 2600 BCE. The earliest tablets are lists and accounts.' },
          { text: 'It was invented so that kings could publish their laws and judgements to the people of the city.', feedback: 'Law collections come a thousand years after the first tablets — and, as you will see, were not simple rulebooks.' },
          { text: 'It was developed so that ordinary families could send letters and keep their own private records.', feedback: 'Very few people could write. Scribal training was long, and early writing served temples and palaces, not private correspondence.' },
        ],
        explanation: 'The genre of the earliest surviving texts reveals the purposes of the people who made them — and warns you what those texts cannot tell you.',
        skill: 'sourcing',
      },
      unlocks: ['c3-writing'],
      evidence: [
        { id: 'e3-uruk', title: 'Archaic tablets of Uruk', kind: 'text', origin: 'Uruk, southern Mesopotamia · c. 3300–3000 BCE', text: 'About five thousand early tablets survive. Most, some 85% on usual counts, record rations, fields, herds and labour for temple households; most of the rest are word lists for trainee scribes.', caveat: 'Made by and for institutions: they show what a temple needed to count, not what anyone believed or felt.' },
      ],
    },
    {
      kind: 'source',
      id: 'd3-hammurabi',
      source: {
        title: 'The Laws of Hammurabi: from the prologue and the laws',
        creator: 'Scribes of Hammurabi, king of Babylon',
        date: 'c. 1755–1750 BCE, late in his reign',
        origin: 'Babylonia; the surviving stele probably first stood at Sippar',
        kind: 'Law stele (basalt), with a relief of the king before the sun god Shamash',
        translation: 'L. W. King (1910)',
        excerpt:
          '… then Anu and Bel called by name me, Hammurabi, the exalted prince, who feared God, to bring about the rule of righteousness in the land, to destroy the wicked and the evil-doers; so that the strong should not harm the weak; so that I should rule over the black-headed people like Shamash, and enlighten the land, to further the well-being of mankind. … 196. If a man put out the eye of another man, his eye shall be put out. … 199. If he put out the eye of a man\'s slave, or break the bone of a man\'s slave, he shall pay one-half of its value.',
        provenance:
          'Found at Susa in south-western Iran in 1901–02 by a French expedition under Jacques de Morgan. The Elamite king Shutruk-Nahhunte had carried it there as booty in the 12th century BCE. Now in the Louvre, Paris. Scribes copied the laws onto clay tablets for over a thousand years.',
        context:
          'Hammurabi (r. c. 1792–1750 BCE) made Babylon the centre of a large kingdom. The stele carries about 282 laws between a prologue and an epilogue praising the king. The laws distinguish the awīlum (full free person), the muškēnum (commoner or dependant) and the wardum (slave).',
      },
      questions: [
        {
          id: 'd3-hammurabi-q1',
          prompt: 'Who is the prologue written for, and what does it want them to believe?',
          options: [
            { text: 'Gods, subjects and future kings: it casts Hammurabi as god-chosen to bring justice and protect the weak.', correct: true, feedback: 'Yes. It is royal self-presentation. The stele legitimates his rule — evidence of what he claimed, not proof that the claims were true.' },
            { text: 'Babylonian judges: it is a neutral technical manual telling them which penalty fits which offence in court.', feedback: 'A technical manual would not open with the king\'s divine election. The framing reveals a political purpose.' },
            { text: 'Ordinary farmers and labourers: it sets out, in plain words, the rights they could claim against the strong.', feedback: 'Few could read, and the text speaks in the king\'s voice, not theirs.' },
            { text: 'Later chroniclers: it is a factual record of the conquests and building works of his reign.', feedback: 'It mentions cities and conquests only to glorify the king. It was addressed to gods and posterity, not written as a chronicle.' },
          ],
          explanation: 'Royal inscriptions are arguments for royal power. Read them as evidence of what rulers claimed and wanted believed.',
          skill: 'sourcing',
        },
        {
          id: 'd3-hammurabi-q2',
          prompt: 'No surviving Babylonian court record cites these laws. What follows for using them as evidence?',
          options: [
            { text: 'They show norms the king wished to be seen upholding, not proof of how cases were decided.', correct: true, feedback: 'Yes. A law collection is prescriptive. To learn practice, historians turn to contracts, letters and records of lawsuits.' },
            { text: 'The laws were kept secret by the palace, so judges and litigants never knew their contents.', feedback: 'The stele was public, and scribes copied the text for centuries. It was known — it just was not cited in court records.' },
            { text: 'They prove that Babylon had no working courts, and that the king settled every dispute himself.', feedback: 'Thousands of contracts and lawsuit records show a working legal system. It simply did not quote this text.' },
            { text: 'They must be a later forgery, carved centuries after Hammurabi to lend his name to newer laws.', feedback: 'Nothing supports this. Copies on clay from Hammurabi\'s era and later match the stele.' },
          ],
          explanation: 'Prescriptive sources — laws, rules, sermons — say what someone thought should happen. Look for descriptive sources to learn what did.',
          skill: 'sourcing',
        },
        {
          id: 'd3-hammurabi-q3',
          prompt: 'Compare laws 196 and 199. What does the difference reveal?',
          options: [
            { text: 'Penalties followed the victim\'s status: a free man\'s eye meant retaliation, a slave\'s meant payment to the owner.', correct: true, feedback: 'Yes. The compensation goes to the owner. The enslaved person is treated as property whose value has been damaged.' },
            { text: 'Slaves were better protected than free men, since their injuries were paid for in silver instead of being avenged.', feedback: 'The reverse. The slave\'s injury is compensated as a loss to the owner, at half the slave\'s value.' },
            { text: 'The laws applied equally to everyone; 196 and 199 simply set penalties for two different kinds of injury.', feedback: 'Babylonian law openly distinguished free persons, commoners and slaves. Equality before the law was not an ancient assumption.' },
            { text: 'Law 199 is a later addition by a modern translator, filling a gap where the stele is damaged.', feedback: 'It is on the stele. Translations differ in wording, not in whether the law exists.' },
          ],
          explanation: 'Read laws for the society they assume. Who counts as a person, who as property, and who receives compensation?',
          skill: 'contextualization',
        },
      ],
      unlocks: ['c3-mesopotamia'],
      evidence: [
        { id: 'e3-prologue', title: 'Hammurabi\'s prologue', kind: 'text', origin: 'Babylonia · c. 1755–1750 BCE', text: 'The king says the gods called him "to bring about the rule of righteousness in the land … so that the strong should not harm the weak."', caveat: 'Royal self-presentation for gods, subjects and posterity: evidence of what he claimed, not that justice was done.' },
        { id: 'e3-laws', title: 'Laws 196 and 199', kind: 'text', origin: 'Babylonia · c. 1755–1750 BCE', text: 'Putting out a free man\'s eye is punished by putting out an eye; injuring a slave brings payment of half the slave\'s value, as compensation for the owner\'s loss.', caveat: 'Prescriptive: no surviving court record cites these laws, so they show norms, not how cases were decided.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd3-merer',
      name: 'Merer',
      role: 'Inspector of a work crew · Tura and Giza · c. 2560 BCE',
      look: { skin: '#8a5a3a', robe: '#ece6d6', trim: '#c9a44a', hair: '#141010', hat: 'none', prop: 'scroll' },
      lines: [
        { text: 'I am Merer, an inspector. Through the months of high water my crew and I ferry limestone blocks from the quarries of Tura to Giza, to Akhet-Khufu, the "Horizon of Khufu".' },
        { text: 'I keep a daily log: where we loaded, where we sailed, where we spent the night. One crossing after another, until the flood recedes.' },
        { text: 'Our work answers to the noble Ankhhaf, who oversees the harbour basin near the pyramid.' },
        { who: 'Minerva', text: 'Merer\'s logbook was found in 2013 at Wadi al-Jarf on the Red Sea coast by Pierre Tallet\'s team. Dated to about the 26th or 27th year of Khufu\'s reign, it is among the oldest inscribed papyri ever found.' },
        { who: 'Minerva', text: 'These lines paraphrase his entries; the voice is ours. His log is no royal boast but a working record, kept to account for a crew\'s time — and it shows organised state labour, not slave gangs.' },
      ],
      question: {
        id: 'd3-merer-q',
        prompt: 'Why is Merer\'s logbook especially valuable for understanding how the pyramids were built?',
        options: [
          { text: 'It is an everyday administrative record, made to account for work, not to impress gods or subjects.', correct: true, feedback: 'Yes. Documents with a mundane purpose have less reason to exaggerate — though they record only what an official needed to know.' },
          { text: 'It describes, step by step, how the blocks were hauled up ramps and set in place on the pyramid.', feedback: 'It does not. It records transport by water from Tura to Giza. How the blocks were raised is still debated.' },
          { text: 'It was dictated by Khufu himself, giving the king\'s own account of the work on his pyramid.', feedback: 'Merer was a middle-ranking inspector. That is precisely what makes his record unusual.' },
          { text: 'It proves that the crews were free, well-paid labourers who were content with their work for the king.', feedback: 'It shows organisation, not feelings. Labour was owed to the state; "free", "well paid" and "content" go far beyond the evidence.' },
        ],
        explanation: 'Weigh a source by its purpose. Routine records made for internal use are often more reliable on details than texts made to persuade.',
        skill: 'sourcing',
      },
      unlocks: ['c3-egypt'],
      evidence: [
        { id: 'e3-merer', title: 'Merer\'s logbook', kind: 'text', origin: 'Wadi al-Jarf, Egypt · Khufu\'s 26th or 27th year, c. 2560 BCE', text: 'An inspector\'s daily log of ferrying limestone from Tura to Giza with his crew: among the oldest inscribed papyri, and a working record of organised state labour.', caveat: 'Records what an official needed to account for; silent on how the blocks were raised or how the workers felt.' },
        { id: 'e3-giza-town', title: 'The builders\' town at Giza', kind: 'site', origin: 'Giza, Egypt · c. 2560 BCE', text: 'Near the pyramids lie a builders\' settlement with bakeries and, found from 1990, the workers\' own tombs: crews housed, fed and buried close to the king\'s monument.', caveat: 'Shows organised, provisioned labour; service was still obligatory and owed to the state, not freely chosen.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd3-myth',
      challenge: {
        type: 'myth',
        title: 'Myth or History? The River Kingdoms',
        prompt: 'Judge each claim: a myth, supported by the evidence, or genuinely contested among specialists?',
        claims: [
          { text: 'The Giza pyramids were built by slaves.', verdict: 'myth', note: 'Builders\' settlements, bakeries and tombs near the pyramids, and records like Merer\'s, point to organised crews and compulsory rotating labour — hard and obligatory, but not chattel slavery.' },
          { text: 'Writing in Mesopotamia began chiefly as a tool for keeping accounts.', verdict: 'supported', note: 'The great majority of the earliest Uruk tablets record goods, land and labour; most of the others are word lists for training scribes.' },
          { text: 'Hammurabi\'s laws are the oldest known law collection.', verdict: 'myth', note: 'The laws of Ur-Namma (c. 2100 BCE) and of Lipit-Ishtar (c. 1930 BCE) are older. Hammurabi\'s is the best preserved, not the first.' },
          { text: 'The Indus script records a spoken language.', verdict: 'contested', note: 'Most specialists assume so, but the inscriptions are short and undeciphered. In 2004 Farmer, Sproat and Witzel argued the signs were not writing; statistical rebuttals followed from 2009.' },
          { text: 'Invading Aryans massacred the people of the Indus cities.', verdict: 'myth', note: 'Mortimer Wheeler\'s 1940s theory. George Dales (1964) showed the "massacre" skeletons were not from one event; the cities declined gradually from c. 1900 BCE.' },
          { text: 'Drought was the main cause of the Late Bronze Age collapse.', verdict: 'contested', note: 'Pollen and sediment cores show a dry period around 1200 BCE. Whether it was decisive, or one stress among many in a "systems collapse", is debated.' },
          { text: 'The Americas had no monumental centres until long after Egypt\'s pyramids.', verdict: 'myth', note: 'At Caral, in Peru\'s Supe valley, people were raising platform mounds by around 2600 BCE — roughly when Khufu\'s pyramid was built.' },
          { text: 'Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid.', verdict: 'supported', note: 'Cleopatra VII died in 30 BCE: about 2,500 years after the Great Pyramid, and about 2,000 years before 1969.' },
        ],
        explanation:
          'Sort claims by evidence, not by how familiar they sound. "Contested" is an honest verdict: it means informed specialists still disagree, for good reasons.',
        skill: 'sourcing',
      },
      unlocks: ['c3-collapse'],
      evidence: [
        { id: 'e3-caral', title: 'Platform mounds at Caral', kind: 'site', origin: 'Supe valley, Peru · by c. 2600 BCE', text: 'A large planned centre of platform mounds and sunken circular plazas, raised roughly when Khufu\'s pyramid was built, without pottery or any known writing.', caveat: 'Without texts, how Caral was governed and who directed the building remain open questions.' },
        { id: 'e3-collapse', title: 'The palace world breaks apart', kind: 'site', origin: 'Eastern Mediterranean · c. 1200–1150 BCE', text: 'Hattusa was abandoned, Ugarit destroyed and Mycenaean palaces burned, while pollen and sediment cores show a dry period around 1200 BCE.', caveat: 'Destruction layers show that palaces fell, not why; whether drought was decisive or one stress among many is debated.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd3-indus',
      name: 'Seal-carver',
      role: 'Imagined echo · Mohenjo-daro, Indus valley · c. 2300 BCE',
      imagined: true,
      look: { skin: '#7a4a2c', robe: '#e0d4b8', trim: '#b5473a', hair: '#141010', hat: 'none', prop: 'none' },
      lines: [
        { text: 'I carve small square seals from soft stone: a bull with a single horn, a short row of signs above it. Then I fire the seal until it is hard and white.' },
        { text: 'Traders press these seals into clay to mark bundles of goods. Some of our seals have travelled far to the west, to the cities between the two rivers.' },
        { text: 'Our streets run straight, our baked bricks share the same proportions, and our cubic stone weights follow one standard from the mountains to the sea.' },
        { who: 'Minerva', text: 'All attested for the Mature Harappan cities, c. 2600–1900 BCE. Mesopotamian texts speak of a land called Meluhha, very probably the Indus region — so we know these people partly through others\' words.' },
        { who: 'Minerva', text: 'No one can read the signs. The inscriptions are short, usually around five signs, and no bilingual text has been found. We cannot source a single Harappan text: we do not know who wrote, or in what language.' },
        { who: 'Minerva', text: 'Nor have archaeologists identified palaces, royal tombs or images of conquering kings. That does not prove there were no rulers — only that power, if concentrated, was not displayed as in Egypt or Mesopotamia.' },
      ],
      question: {
        id: 'd3-indus-q',
        prompt: 'No palaces or royal monuments have been identified in the Indus cities. What is the most careful conclusion?',
        options: [
          { text: 'Power may have been organised or shown differently; no royal display does not mean no rulers.', correct: true, feedback: 'Yes. Weigh absence against what we would expect to find — and against the texts we cannot yet read.' },
          { text: 'The Indus cities were peaceful, egalitarian democracies in which citizens governed themselves.', feedback: 'That projects a modern ideal onto silent evidence. We have no basis for naming their political system.' },
          { text: 'A powerful king\'s palace must lie undiscovered, since cities this large always had a royal centre.', feedback: 'Possible, but it assumes Egyptian or Mesopotamian patterns were universal. Decades of excavation have not supported it.' },
          { text: 'The cities had no government at all: each household ran its own affairs without any wider authority.', feedback: 'Standard weights, bricks and town planning imply coordination. The question is what form it took.' },
        ],
        explanation: 'When a society cannot speak for itself, do not fill the silence with models from elsewhere. State what the evidence shows, and what it leaves open.',
        skill: 'evidence',
      },
      unlocks: ['c3-indus-caral'],
      evidence: [
        { id: 'e3-indus', title: 'Cities without royal display', kind: 'site', origin: 'Mohenjo-daro and Harappa · c. 2600–1900 BCE', text: 'Planned streets, baked bricks of shared proportions and cubic stone weights on one standard, yet no identified palaces, royal tombs or images of conquering kings.', caveat: 'Absence of display does not prove there were no rulers, and the undeciphered script cannot tell us who governed.' },
      ],
    },
    {
      kind: 'source',
      id: 'd3-oracle',
      source: {
        title: 'Divination about Lady Hao\'s childbirth',
        creator: 'Diviners and scribes of the Shang king Wu Ding',
        date: 'Reign of Wu Ding, c. 1250–1190 BCE (dates approximate)',
        origin: 'Anyang (Yinxu), the late Shang capital, Henan, China',
        kind: 'Oracle-bone inscription on a turtle plastron',
        translation: 'Paraphrased after the translation in David N. Keightley, Sources of Shang History (1978)',
        isParaphrase: true,
        excerpt:
          'Crack-making on day jiashen, Que divined: "Lady Hao will give birth; it will be good." The king read the cracks and said: "If she gives birth on a ding day, it will be good; if on a geng day, it will be greatly auspicious." On the thirty-first day, jiayin, she gave birth. It was not good: it was a girl.',
        provenance:
          'Excavated in 1936 from storage pit YH127 at Xiaotun, Anyang, by the Institute of History and Philology of the Academia Sinica, and now in the Institute\'s museum in Taipei. Catalogued as Bingbian 247.',
        context:
          'Shang kings asked ancestors and spirits about harvests, war, illness and births. Diviners heated hollows cut in bone or shell and read the cracks; scribes then carved the question, the king\'s forecast and sometimes the outcome. Lady Hao (Fu Hao) was a consort of Wu Ding.',
      },
      questions: [
        {
          id: 'd3-oracle-q1',
          prompt: 'Who made this record, and for whom?',
          options: [
            { text: 'Royal diviners and scribes, for the king and his ancestors — a ritual archive, not a public monument.', correct: true, feedback: 'Yes. It was stored with thousands of others in pits at the capital. Its audience was the court and the spirits, not the public.' },
            { text: 'Lady Hao herself, keeping a private record of her own pregnancy and of the prayers made on her behalf.', feedback: 'The voices are the diviner\'s and the king\'s. Lady Hao is the subject of the record, not its author.' },
            { text: 'Later Zhou or Han historians, writing up the Shang court\'s history a thousand years afterwards.', feedback: 'It is contemporary: carved by Shang scribes on the shell itself, soon after the divination.' },
            { text: 'Ordinary villagers around Anyang, who paid local fortune-tellers to divine their family affairs.', feedback: 'The inscribed oracle bones of Anyang are overwhelmingly royal. They tell us about the court.' },
          ],
          explanation: 'Identify maker and audience first. A record made for a king\'s ritual use reflects royal concerns, not those of society as a whole.',
          skill: 'sourcing',
        },
        {
          id: 'd3-oracle-q2',
          prompt: 'The record ends: "It was not good: it was a girl." What can a historian responsibly infer?',
          options: [
            { text: 'That at the Shang court a daughter\'s birth could be judged inauspicious: an elite value, in its own words.', correct: true, feedback: 'Yes. Unintended evidence — what a source reveals without trying to — is often the most valuable. Keep the inference to the court.' },
            { text: 'That all Shang families, rich and poor alike, regarded the birth of a daughter as a misfortune for the household.', feedback: 'The record is royal. It tells us about one court\'s concerns, perhaps about succession, not about every family.' },
            { text: 'That Lady Hao had no power of her own, valued at court only for the sons she might bear.', feedback: 'Other inscriptions show Fu Hao leading military campaigns and conducting rituals. One birth record does not define her.' },
            { text: 'Nothing reliable, because a record of superstitious divination cannot be treated as historical evidence.', feedback: 'Whatever one thinks of divination, the record is real evidence of what the Shang elite feared, hoped and valued.' },
          ],
          explanation: 'Sources answer questions their makers never asked. Read for unintended evidence — but keep the inference within the source\'s reach.',
          skill: 'sourcing',
        },
        {
          id: 'd3-oracle-q3',
          prompt: 'Hammurabi\'s stele was made to be seen; this shell was made for a king and his spirits. Why read them together?',
          options: [
            { text: 'Both are royal: a public text beside an internal one shows how audience shapes what a court records.', correct: true, feedback: 'Yes. Comparing genres from the same kind of maker sharpens sourcing: what is proclaimed in public, and what is kept for insiders.' },
            { text: 'Because both come from the same Bronze Age civilisation, so each one fills gaps in the record of the other.', feedback: 'They do not: Babylon and Shang China were separate worlds, centuries and thousands of kilometres apart.' },
            { text: 'Because both are records of royal judgements, laying down what the king decreed should happen.', feedback: 'Only the stele sets out laws. The oracle bone records a divination, not a rule or a judgement.' },
            { text: 'Because the internal record is always truthful, it lets us check whether the public stele is honest.', feedback: 'Not always. Specialists note that recorded outcomes are selective: verifications tend to show the king\'s forecasts coming true.' },
          ],
          explanation: 'Sourcing is comparative. Put a public and a private document side by side, and each reveals the other\'s purpose.',
          skill: 'sourcing',
        },
      ],
      unlocks: ['c3-shang'],
      evidence: [
        { id: 'e3-oracle', title: 'The king reads the cracks', kind: 'text', origin: 'Anyang, China · reign of Wu Ding, c. 1250–1190 BCE', text: 'A diviner puts Lady Hao\'s childbirth to the spirits, the king himself reads the cracks and forecasts, and scribes carve the outcome: "It was not good: it was a girl."', caveat: 'A royal ritual archive for the court and its ancestors; recorded outcomes are selective and tend to favour the king.' },
      ],
    },
    {
      kind: 'seminar',
      id: 'd3-seminar',
      title: 'Was the Indus Script Writing?',
      region: 'South Asia',
      question: 'Do the Indus signs record a spoken language, or were they a system of symbols that encoded no speech at all?',
      briefing: [
        'The Indus cities of c. 2600–1900 BCE left several thousand inscriptions, mostly on seals and tablets, using around 400 different signs. Most run to about five signs, and no bilingual text has been found. Most specialists have read them as writing. Asko Parpola (1994) argued for a logo-syllabic script, of the same type as Sumerian cuneiform, writing an early Dravidian language through rebus puns.',
        'In 2004 Steve Farmer, Richard Sproat and Michael Witzel argued that the signs were not writing. The texts are short, about a quarter of the signs occur only once, and signs seldom repeat within a text as they do in true scripts. They rejected the idea that longer texts were lost on perishable materials. In 2009 Rajesh Rao and colleagues answered with statistics; Sproat replied that such tests do not work as published.',
        'The stakes are political too. A reading could make the Harappans ancestors of today\'s Dravidian speakers, or of the Vedic Indo-Aryans. In 2000 Witzel and Farmer showed that a "horse seal", offered as proof of a horse-using Vedic Harappa, was a manipulated image of a bull seal. In 2025 the government of Tamil Nadu offered a prize of $1 million for a decipherment.',
      ],
      scholars: [
        { name: 'Asko Parpola', work: 'Deciphering the Indus Script', year: 1994, position: 'The signs form a logo-syllabic script for a Proto-Dravidian language. By rebus, the fish sign reads mīn, a word meaning both "fish" and "star", and so can mark the divine.' },
        { name: 'Steve Farmer, Richard Sproat & Michael Witzel', work: '"The Collapse of the Indus-Script Thesis: The Myth of a Literate Harappan Civilization", Electronic Journal of Vedic Studies', year: 2004, position: 'The inscriptions are too short, with too many one-off signs and too little repetition, to encode speech: they were non-linguistic symbols, and Harappan literacy is a myth.' },
        { name: 'Rajesh P. N. Rao and colleagues', work: '"Entropic Evidence for Linguistic Structure in the Indus Script", Science', year: 2009, position: 'How predictable each sign is from the one before (conditional entropy) puts Indus texts closer to Sumerian, Old Tamil or English than to DNA or Fortran code: support for writing, not proof.' },
        { name: 'Richard Sproat', work: '"A statistical comparison of written language and nonlinguistic symbol systems", Language', year: 2014, position: 'Tested on many more symbol systems, from Mesopotamian boundary stones to totem poles, the proposed measures fail as published; by his tests the Indus signs class as non-linguistic.' },
      ],
      questions: [
        {
          id: 'd3-seminar-q1',
          prompt: 'Why can no proposed reading of the Indus signs, Parpola\'s included, yet be confirmed?',
          options: [
            { text: 'No bilingual text exists, and the inscriptions are too short to test a reading for consistency across many texts.', correct: true, feedback: 'Yes. Other decipherments were checked against bilinguals or long texts. Without either, a reading can be elegant and still unprovable.' },
            { text: 'The signs have not been catalogued, so scholars still cannot agree even roughly how many different signs the script used.', feedback: 'They have been catalogued many times: sign lists run to around 400 signs. The problem is reading them, not counting them.' },
            { text: 'Too few inscriptions survive: fewer than a hundred inscribed objects are known, far too small a sample for any method.', feedback: 'Several thousand inscriptions survive. The difficulty is that each is so short, and that none comes with a translation.' },
            { text: 'The script was read in the 1990s, but political quarrels in South Asia have largely kept the decipherment from acceptance.', feedback: 'No decipherment has won general acceptance on the evidence. Politics colours the debate; it is not what blocks an agreed reading.' },
          ],
          explanation: 'A decipherment is a hypothesis that must make testable predictions. Ask what independent evidence could show it to be wrong.',
          skill: 'evidence',
        },
        {
          id: 'd3-seminar-q2',
          prompt: 'Rao and colleagues found Indus sign sequences closer to languages than to their non-linguistic samples. Why did that not settle the question?',
          options: [
            { text: 'Tested on more symbol systems, such measures failed to tell writing from non-writing, and Rao\'s team claimed support, short of proof.', correct: true, feedback: 'Yes. One statistic can resemble language by accident. Sproat\'s wider comparison, and the authors\' own caution, kept the question open.' },
            { text: 'Their test compared the signs with Sanskrit alone, so it could not show they were closer to Dravidian or any other language.', feedback: 'No. They compared Sumerian, Old Tamil and English, among others. The objection was to the measure itself, not to a narrow sample.' },
            { text: 'It largely settled it: since 2009 most specialists have accepted that the signs are a deciphered script for early Tamil.', feedback: 'No. The script is undeciphered. A statistical resemblance says nothing about which language, if any, the signs wrote.' },
            { text: 'The study found the signs closest to DNA and to Fortran code, which made a linguistic reading harder rather than easier.', feedback: 'The reverse: they found the signs closer to languages than to DNA or Fortran. The dispute was over whether that result means anything.' },
          ],
          explanation: 'One resemblance is weak evidence. A test means something only once it has been shown to separate the very cases it claims to separate.',
          skill: 'argument',
        },
        {
          id: 'd3-seminar-q3',
          prompt: 'Why is the debate over the Indus script politically charged in modern South Asia?',
          options: [
            { text: 'A reading could make the Harappans ancestors of Dravidian speakers or of Vedic Indo-Aryans, claims tied to identity today.', correct: true, feedback: 'Yes. That is why a doctored "horse seal" mattered, and why Tamil Nadu offered a prize. Historians must keep such hopes out of the evidence.' },
            { text: 'A seal of a horse proved that Harappa was Vedic, and Farmer and Witzel campaigned to keep the find out of the textbooks.', feedback: 'Reversed. Witzel and Farmer showed that the "horse seal" was a manipulated image of a bull seal, offered as evidence for a Vedic Harappa.' },
            { text: 'The non-linguistic thesis was devised by Indian nationalists who wished to deny that foreign scholars could read the script.', feedback: 'No. Its authors were Western-based scholars, and Witzel and Farmer had earlier exposed a nationalist hoax. Motives must be shown, not assumed.' },
            { text: 'It is not charged: the dispute is a technical one among statisticians, with no bearing on who the Harappans were.', feedback: 'Statistics are only part of it. A reading could make the Harappans ancestors of Dravidian or Indo-Aryan speakers, and that matters today.' },
          ],
          explanation: 'Ask who wants the past to say what, and why. Political hopes can manufacture evidence, as with the "horse seal", and colour how fair arguments are heard.',
          skill: 'perspective',
        },
      ],
      synthesis: [
        'Most specialists still think the signs encoded language, at least in part, but no decipherment has won general acceptance, and the non-linguistic case has serious defenders. Statistics have sharpened the question without settling it: Rao\'s group itself argued that, short of a decipherment, neither thesis can be proved.',
        'What would settle it is new evidence: a bilingual inscription, perhaps from Mesopotamia, where Indus seals have been found, or a much longer text. Until then, say what the signs\' distribution shows, keep every reading provisional, and do not let modern hopes supply what the inscriptions cannot.',
      ],
      evidence: [
        { id: 'e3-indus-signs', title: 'Short texts, many rare signs', kind: 'data', origin: 'Indus cities · c. 2600–1900 BCE', text: 'Several thousand inscriptions, mostly on seals and tablets, use around 400 signs. Most run to about five signs, about a quarter of the signs occur only once, and no bilingual text is known.', caveat: 'Counts depend on how signs and variants are sorted; longer texts on perishable materials, if any existed, would not survive.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd3-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining an old history',
        prompt: 'An old popular history of the ancient world testifies. Press each statement, then present the evidence that breaks it. Some statements hold up.',
        witness: 'An old popular history (imagined composite of 19th-century views)',
        witnessLook: { skin: '#f0d0b0', robe: '#2a2630', trim: '#c0a060', hair: '#8a8a8a', hat: 'none', prop: 'book', elder: true },
        statements: [
          {
            text: 'Writing was invented to record the glorious deeds of kings and the hymns of priests.',
            contradicts: ['e3-uruk'],
            press: 'A claim about origins. What do the earliest tablets actually record?',
            reveal: 'Most archaic tablets from Uruk record rations, fields, herds and labour; most of the rest are word lists for scribes. Writing began as bookkeeping, not praise.',
          },
          {
            text: 'Hammurabi presented himself as a king sent by the gods to protect the weak.',
            press: 'True: his prologue says so. The question is not whether he said it but why, and for whom. Self-presentation is evidence of ideals, not of practice.',
          },
          {
            text: 'His laws show us how justice was actually done in the courts of Babylon.',
            contradicts: ['e3-laws'],
            press: 'Does a law code describe practice, or prescribe it?',
            reveal: 'The code is prescriptive. No surviving court record cites it, so it shows royal ideals and categories, not what judges actually did.',
          },
          {
            text: 'The pyramids were raised by vast gangs of slaves driven by the lash.',
            contradicts: ['e3-giza-town', 'e3-merer'],
            press: 'A vivid image. What does the evidence from the building site show about the workers?',
            reveal: 'Builders were housed, fed and buried beside the king\'s monument, and Merer\'s logbook records organised, provisioned crews. Compelled labour, perhaps, but not slave gangs under the lash.',
          },
          {
            text: 'Every great early civilisation was ruled by god-kings who covered their cities with monuments to their conquests.',
            contradicts: ['e3-indus'],
            press: '"Every" is a large word. Is there a great early urban society without royal display?',
            reveal: 'The Indus cities had planned streets and shared standards, but no identified palaces, royal tombs or images of conquering kings.',
          },
          {
            text: 'No civilisation can arise without writing.',
            contradicts: ['e3-caral'],
            press: 'What counts as evidence of a complex society? Is writing the only test?',
            reveal: 'Caral raised a large planned centre of platform mounds around 2600 BCE with no known writing. Complex societies do not all leave texts.',
          },
          {
            text: 'Around 1200 BCE many palaces of the eastern Mediterranean fell within a few generations.',
            press: 'This holds: Hattusa, Ugarit and the Mycenaean palaces fell. What the evidence cannot show by itself is why.',
          },
        ],
        explanation: 'Old histories are sources too: they reveal the assumptions of their authors. Test each claim against specific evidence, and say plainly where a claim survives the test.',
        skill: 'sourcing',
      },
    },
    {
      kind: 'debate',
      id: 'd3-gate',
      title: 'Why the State?',
      question: 'Why did the first states form — water, war, surplus, grain, or no single reason at all?',
      briefing: [
        'In 1950 V. Gordon Childe described an "Urban Revolution": farming surpluses supported full-time specialists, priests and rulers, writing and monumental building. He set out ten traits of the first cities.',
        'Karl Wittfogel (1957) argued that great irrigation works demanded managers and so produced despotic "hydraulic" states. Critics such as Robert McC. Adams found that in Mesopotamia large-scale irrigation came after cities and states, not before.',
        'Robert Carneiro (1970) proposed that where farmland was hemmed in by desert, mountains or sea, warfare forced the defeated into subordination — the circumscription theory.',
        'Norman Yoffee (2005) attacked the very idea of a single "archaic state" type, and James C. Scott (2017) argued that early states rested on taxable grain and coerced labour — and were fragile.',
      ],
      scholars: [
        { name: 'V. Gordon Childe', work: '"The Urban Revolution", Town Planning Review', year: 1950, position: 'Agricultural surplus supported specialists, rulers, writing and cities; ten criteria distinguished the first cities from villages.' },
        { name: 'Karl A. Wittfogel', work: 'Oriental Despotism: A Comparative Study of Total Power', year: 1957, position: 'Large-scale irrigation required centralised management, producing bureaucratic despotisms — a "hydraulic" theory sharpened by Cold War politics.' },
        { name: 'Robert L. Carneiro', work: '"A Theory of the Origin of the State", Science', year: 1970, position: 'States arose where war over circumscribed farmland let victors subordinate the defeated, as in the narrow valleys of coastal Peru.' },
        { name: 'Norman Yoffee', work: 'Myths of the Archaic State', year: 2005, position: 'There was no single "archaic state" or evolutionary ladder; cities and states formed in diverse ways, with ideology and legitimacy as important as economics.' },
        { name: 'James C. Scott', work: 'Against the Grain: A Deep History of the Earliest States', year: 2017, position: 'Early states were built on visible, taxable cereals and on coerced labour, including slaves; they were fragile and often collapsed.' },
      ],
      questions: [
        {
          id: 'd3-gate-q1',
          prompt: 'What weakened Wittfogel\'s hydraulic theory for Mesopotamia?',
          options: [
            { text: 'Survey evidence that large canal systems were built after cities and states had already formed.', correct: true, feedback: 'Yes. If the effect (states) comes before the supposed cause (great irrigation works), that cause cannot explain the origin.' },
            { text: 'Proof that Mesopotamian farmers relied on rainfall alone and built no irrigation canals at all.', feedback: 'Irrigation was essential there. The issue was its scale and timing, not its existence.' },
            { text: 'The exposure of Wittfogel\'s Cold War anti-communism, which showed his theory to be mere propaganda.', feedback: 'A scholar\'s politics can explain why a theory appealed, but it does not refute it. Evidence does that.' },
            { text: 'The discovery that irrigation began first in Egypt and only later spread to the Tigris and Euphrates.', feedback: 'Where irrigation began is a separate question. The test is whether large works came before states.' },
          ],
          explanation: 'Test causal theories by sequence and by cases. A cause must come before its effect — and should work in more than one place.',
          skill: 'historiography',
        },
        {
          id: 'd3-gate-q2',
          prompt: 'Why might Childe\'s ten-trait checklist fit Caral or the Indus cities poorly?',
          options: [
            { text: 'It was built on Mesopotamia; Caral lacked writing and pottery, the Indus clear palaces, yet both were large planned centres.', correct: true, feedback: 'Yes. A checklist built on one case turns other cases into "incomplete" versions of it. Yoffee\'s critique starts here.' },
            { text: 'Caral and the Indus cities were too small and too short-lived to count as true cities by Childe\'s ten measures.', feedback: 'Caral raised large platform mounds and lasted centuries; Mohenjo-daro was among the largest cities of its age. Size is not the problem.' },
            { text: 'Both had writing systems more advanced than cuneiform, which a checklist modelled on Mesopotamia could not recognise.', feedback: 'Caral has no known writing, and the Indus script is undeciphered. Neither claim can be made.' },
            { text: 'Both had simply copied Mesopotamian institutions through trade, so they are not independent cases for any checklist.', feedback: 'Caral was far beyond any contact with Mesopotamia, and the Indus cities, though they traded west, had their own distinct traditions.' },
          ],
          explanation: 'Definitions carry a home case inside them. Ask where a model was built before applying it elsewhere.',
          skill: 'historiography',
        },
        {
          id: 'd3-gate-q3',
          prompt: 'Which is the strongest current position on state origins?',
          options: [
            { text: 'Many pathways: surplus, war, ideology, trade and coercion mixed differently by region; states were often fragile.', correct: true, feedback: 'Yes. Most specialists now compare regional trajectories rather than seek a single prime mover.' },
            { text: 'Large-scale irrigation explains every early state: wherever great canals were dug, their managers became despotic rulers.', feedback: 'Single-cause theories have repeatedly failed the test of comparison — and in Mesopotamia big canals came after states.' },
            { text: 'People everywhere agreed to be ruled of their own free will, trading their liberty for a king\'s protection.', feedback: 'Social-contract stories have little archaeological support. Coercion and inequality appear in the evidence too.' },
            { text: 'Without texts from the moment states formed, the question cannot be studied with real evidence at all.', feedback: 'It can — through comparison, dating and regional survey. It just has no one-line answer.' },
          ],
          explanation: 'Historiography has moved from prime movers to pathways. That is not vagueness; it fits more of the evidence.',
          skill: 'causation',
        },
      ],
      duel: [
        {
          scholar: 'A sceptic',
          claim: 'The Giza pyramids were built by gangs of chattel slaves.',
          mode: 'rebut',
          accept: ['e3-merer', 'e3-giza-town'],
          win: 'Merer\'s log shows organised crews ferrying stone in state service, and the builders\' town had bakeries and its own tombs beside the pyramids. The labour was obligatory, but it was not chattel slavery.',
          miss: 'Find a record or a site left by the pyramid builders themselves.',
        },
        {
          scholar: 'V. Gordon Childe',
          claim: 'The first cities share one checklist of traits, writing and a ruling class among them.',
          mode: 'rebut',
          accept: ['e3-caral', 'e3-indus'],
          win: 'Caral raised monumental mounds without pottery or known writing, and the Indus cities were planned and standardised without identified palaces or royal monuments. A checklist built on Mesopotamia fits them poorly.',
          miss: 'Look for large, planned centres that lack one of the "required" traits.',
        },
        {
          scholar: 'Norman Yoffee',
          claim: 'Ideology and legitimacy mattered as much as economics: kings rested their power on ties to gods and ancestors.',
          mode: 'support',
          accept: ['e3-prologue', 'e3-oracle'],
          win: 'Hammurabi presents his rule as a calling from the gods, and the Shang king himself reads the cracks that carry the spirits\' answers. Royal power was grounded in the sacred, not in grain alone.',
          miss: 'Which sources show a king presenting his power as sacred?',
        },
        {
          scholar: 'James C. Scott',
          claim: 'Early states were fragile creations that often fell apart.',
          mode: 'support',
          accept: ['e3-collapse'],
          win: 'Between about 1200 and 1150 BCE Hattusa was abandoned, Ugarit destroyed and Mycenaean palaces burned. Even a connected world of palaces could unravel within half a century.',
          miss: 'Find evidence of states and palaces that did not last.',
        },
      ],
      synthesis: [
        'Theories of state formation have moved from single prime movers — irrigation, war, surplus — towards comparing regional pathways, and towards seeing early states as fragile, contested and often short-lived.',
        'Notice how each theory reflected its moment: Childe\'s Marxist interest in production, Wittfogel\'s Cold War, Scott\'s sympathy for anarchism. Sourcing applies to scholars too: ask who wrote, when, and why.',
      ],
      unlocks: ['c3-states'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have read kings who wrote to be believed and clerks who wrote to be accurate. Neither wrote for you; both can be made to testify.' },
    { who: 'Minerva', text: 'Around 1200 BCE the palace world of the eastern Mediterranean breaks apart. In the centuries that follow, across Eurasia, teachers begin to ask what a good life and a just ruler should be.' },
  ],

  codex: [
    {
      id: 'c3-writing',
      title: 'Writing and Its Uses',
      body: [
        'Writing was invented independently at least three times: in Mesopotamia (c. 3300–3200 BCE), in China (attested on Shang oracle bones from c. 1250 BCE) and in Mesoamerica (by the later first millennium BCE). Egyptian hieroglyphs, from c. 3250–3100 BCE, were probably a separate invention too.',
        'At Uruk about five thousand archaic tablets of c. 3300–3000 BCE survive. Most record rations, fields, livestock and labour for temple households; most of the rest are lexical lists, copied by trainee scribes for centuries.',
        'Denise Schmandt-Besserat argued that writing grew out of clay counting tokens used since the Neolithic. The idea is influential but debated: tokens may have fed numerical notation more than writing as a whole.',
        'Early writing was the craft of a tiny elite. Every early text is therefore an elite source, made for institutions. Before you read it, ask whose purposes it served.',
      ],
    },
    {
      id: 'c3-mesopotamia',
      title: 'Akkad and Babylon',
      body: [
        'Around 2300 BCE Sargon of Akkad united the cities of Sumer and beyond under one dynasty — often called the first empire, though the word carries later baggage. His daughter Enheduanna, high priestess at Ur, is credited with hymns that make her one of the earliest named authors.',
        'His grandson Naram-Sin had himself called a god. Royal inscriptions celebrated conquest; later Mesopotamian tradition remembered the dynasty\'s fall as divine punishment — a reminder that memory is shaped by later purposes.',
        'Hammurabi of Babylon (r. c. 1792–1750 BCE) built a kingdom across Mesopotamia. His laws followed older collections, such as those of Ur-Namma (c. 2100 BCE) and Lipit-Ishtar (c. 1930 BCE).',
        'Mesopotamian dates are uncertain: depending on how ancient astronomical records are read, the conventional "middle chronology" may be decades too high or too low. Always check which chronology a book uses.',
      ],
    },
    {
      id: 'c3-egypt',
      title: 'Egypt from Narmer to the Pyramids',
      body: [
        'The Narmer Palette (c. 3100 BCE), found at Hierakonpolis in 1897–98, shows a king wearing the crowns later linked with Upper and Lower Egypt and smiting an enemy. Long read as a record of unification, it is now often seen as a ritual image of kingship; unification was a longer process.',
        'In the Old Kingdom (c. 2686–2160 BCE) kings poured resources into pyramids. Khufu\'s at Giza (c. 2560 BCE) stood about 146 metres tall. Its builders lived in a nearby settlement with bakeries; their tombs, found from 1990, lie close to the pyramids.',
        'Labour was organised in crews and divisions: rotating, obligatory service alongside permanent skilled workers. Estimates of the peak workforce run from a few thousand to some 20,000–30,000. Herodotus\' figure of 100,000, written two thousand years later, is not evidence.',
        'Obligatory labour for the state was not freedom: it was owed, enforced and sometimes dangerous. But it was not the chattel slavery of film epics, and the evidence does not support that picture.',
      ],
    },
    {
      id: 'c3-indus-caral',
      title: 'Where Are the Kings? The Indus and Caral',
      body: [
        'The Mature Harappan civilisation (c. 2600–1900 BCE) extended over a larger area than Egypt and Mesopotamia combined, with cities such as Mohenjo-daro and Harappa, standardised bricks and weights, and drains along planned streets.',
        'Its script, on seals and tablets, remains undeciphered. Most inscriptions are very short, and there is no bilingual text. Mesopotamian texts refer to trade with Meluhha, probably the Indus region.',
        'On the Peruvian coast, Caral in the Supe valley (c. 3000–1800 BCE), studied by Ruth Shady Solís since the 1990s, raised platform mounds and sunken circular plazas without pottery. Its economy linked inland crops, including cotton for fishing nets, to coastal fisheries.',
        'Both cases unsettle models built on Egypt and Mesopotamia. Large, planned, long-lived centres could exist without obvious royal display — or, at Caral, without any known writing.',
      ],
    },
    {
      id: 'c3-shang',
      title: 'Shang China and the Oracle Bones',
      body: [
        'The late Shang kings ruled from Anyang (c. 1250–1046 BCE). Their diviners heated cattle shoulder blades and turtle shells, read the cracks, and had questions and answers carved on them; well over 100,000 inscribed fragments have been recovered.',
        'Scholars recognised inscribed "dragon bones", sold as medicine, in 1899; scientific excavation at Anyang began in 1928. The inscriptions confirmed much of the Shang king list in Sima Qian\'s history, written a thousand years later — a famous case of corroboration.',
        'The inscriptions record war, harvests, illness, childbirth and sacrifice, including the ritual killing of captives, many of them Qiang people; thousands of victims are recorded. The tomb of Lady Hao, found intact in 1976, held hundreds of bronzes and jades, and sacrificed humans.',
      ],
    },
    {
      id: 'c3-collapse',
      title: 'The Late Bronze Age Collapse',
      body: [
        'In the 14th and 13th centuries BCE the eastern Mediterranean was a connected world of palaces. Egypt, the Hittites, Babylon, Assyria, Mycenaean Greece, Cyprus and cities such as Ugarit traded copper, tin, glass and grain, and their kings wrote to one another as "brothers".',
        'Between about 1200 and 1150 BCE much of this system broke apart. Hattusa was abandoned, Ugarit destroyed and Mycenaean palaces burned. Ramesses III claimed to have defeated the "Sea Peoples" in his eighth year, around 1177 BCE.',
        'Eric Cline (1177 B.C., 2014) argues for a "systems collapse": drought, famine, earthquakes, migration, raiding, rebellion and broken trade links interacting. Single causes fit the evidence poorly. Egypt survived, diminished; elsewhere new polities, and the alphabet, spread in the aftermath.',
      ],
    },
    {
      id: 'c3-states',
      title: 'Theories of the State',
      body: [
        'Childe (1950): surplus produces specialists and cities. Wittfogel (1957): irrigation produces despots. Carneiro (1970): war over circumscribed land produces subordination. Each was tested against regional evidence, and none works everywhere.',
        'Norman Yoffee\'s Myths of the Archaic State (2005) rejected evolutionary ladders of band, tribe, chiefdom and state. James C. Scott\'s Against the Grain (2017) emphasised taxable grain, coerced labour and fragility. Comparative work now traces many pathways.',
      ],
    },
  ],

  cards: [
    { id: 'd3-k1', q: 'What were most of the earliest Uruk tablets used for?', a: 'Administration — rations, fields, livestock and labour. Most of the rest are lexical lists for training scribes.' },
    { id: 'd3-k2', q: 'Where and when was the stele of Hammurabi found?', a: 'At Susa in Iran, in 1901–02, where an Elamite king had carried it as booty in the 12th century BCE.' },
    { id: 'd3-k3', q: 'Why are Hammurabi\'s laws called prescriptive rather than descriptive?', a: 'They state what should happen; no surviving court record cites them, so they do not show how cases were decided.' },
    { id: 'd3-k4', q: 'Name two law collections older than Hammurabi\'s.', a: 'The laws of Ur-Namma (c. 2100 BCE) and of Lipit-Ishtar (c. 1930 BCE).' },
    { id: 'd3-k5', q: 'Who was Merer, and why does his logbook matter?', a: 'An inspector under Khufu whose papyrus log, found in 2013, records ferrying limestone from Tura to Giza — a working record of pyramid building.' },
    { id: 'd3-k6', q: 'Who built the Giza pyramids?', a: 'Organised crews of skilled workers and obligatory rotating labourers, housed and fed nearby — not slaves.' },
    { id: 'd3-k7', q: 'What is the Narmer Palette, and how is it now read?', a: 'A carved stone palette (c. 3100 BCE) from Hierakonpolis, once read as a record of unification, now often as ritual royal imagery.' },
    { id: 'd3-k8', q: 'Why can no Harappan text be sourced?', a: 'The Indus script is undeciphered: we cannot tell who wrote, to whom, or in what language.' },
    { id: 'd3-k9', q: 'What are oracle bones?', a: 'Late Shang divination records (c. 1250–1046 BCE): questions to ancestors, carved on bone or shell after reading heat-cracks.' },
    { id: 'd3-k10', q: 'What is distinctive about Caral in Peru?', a: 'A monumental centre of c. 3000–1800 BCE, contemporary with Old Kingdom Egypt, built without pottery or known writing.' },
    { id: 'd3-k11', q: 'What did Robert Carneiro\'s circumscription theory (1970) propose?', a: 'That states formed where war over land hemmed in by desert, mountains or sea forced the defeated into subordination.' },
    { id: 'd3-k12', q: 'What does Eric Cline mean by a "systems collapse" around 1200 BCE?', a: 'Many stresses — drought, earthquakes, migration, raiding, rebellion, broken trade — interacting to bring down a connected palace world.' },
  ],

  curiosities: [
    { id: 'q3-kerma', title: 'The great deffufa of Kerma', text: 'At Kerma in northern Sudan, a centre from c. 2500 BCE and later capital of the kingdom Egyptians called Kush, a mud-brick temple, the Western Deffufa, still stands about 18 m high. Kush rivalled Egypt until New Kingdom armies conquered it c. 1500–1450 BCE.' },
    { id: 'q3-poverty-point', title: 'Earthworks without farms', text: 'At Poverty Point in Louisiana, c. 1700–1100 BCE, hunter-fisher-gatherers heaped up large mounds and concentric earthen ridges, and brought in stone and minerals from hundreds of kilometres away.' },
    { id: 'q3-xiaohe-cheese', title: 'Cheese for the afterlife', text: 'At the Xiaohe cemetery in the Tarim Basin, north-west China, people of c. 1600 BCE were buried with lumps of cheese around their necks. Ancient DNA shows it was made with a kefir-type culture: probably the oldest surviving cheese yet found.' },
  ],

  readings: [
    { author: 'Eric H. Cline', title: '1177 B.C.: The Year Civilization Collapsed', year: 2014, level: 'start', note: 'A lively account of the Late Bronze Age world and its fall (revised edition 2021).' },
    { author: 'Pierre Tallet & Mark Lehner', title: 'The Red Sea Scrolls: How Ancient Papyri Reveal the Secrets of the Pyramids', year: 2021, level: 'start', note: 'Merer\'s logbook and the Giza workforce, by the excavators.' },
    { author: 'Marc Van De Mieroop', title: 'A History of the Ancient Near East, ca. 3000–323 BC', year: 2004, level: 'core', note: 'The standard textbook, alert to the biases of royal sources.' },
    { author: 'Bruce G. Trigger', title: 'Understanding Early Civilizations: A Comparative Study', year: 2003, level: 'core', note: 'Compares seven early civilisations, from Egypt and Shang China to the Yoruba and the Inka.' },
    { author: 'Jonathan Mark Kenoyer', title: 'Ancient Cities of the Indus Valley Civilization', year: 1998, level: 'core', note: 'An illustrated synthesis by a leading excavator of Harappa.' },
    { author: 'Hans J. Nissen, Peter Damerow & Robert K. Englund', title: 'Archaic Bookkeeping: Early Writing and Techniques of Economic Administration in the Ancient Near East', year: 1993, level: 'deep', note: 'How proto-cuneiform worked, and why accounting came first.' },
    { author: 'David N. Keightley', title: 'Sources of Shang History: The Oracle-Bone Inscriptions of Bronze Age China', year: 1978, level: 'deep', note: 'The foundational Western guide to reading oracle bones as historical sources.' },
    { author: 'Martha T. Roth', title: 'Law Collections from Mesopotamia and Asia Minor', year: 1995, level: 'deep', note: 'Modern translations of the law collections, with notes on their nature and use.' },
    { author: 'Asko Parpola', title: 'Deciphering the Indus Script', year: 1994, level: 'core', note: 'The fullest guide to the script and the Dravidian hypothesis, by its leading specialist.' },
    { author: 'Steve Farmer, Richard Sproat & Michael Witzel', title: '"The Collapse of the Indus-Script Thesis: The Myth of a Literate Harappan Civilization", Electronic Journal of Vedic Studies 11', year: 2004, level: 'deep', note: 'The provocative case that the signs were not writing; read it with Rao et al. (2009) and Parpola\'s replies.' },
  ],
};
