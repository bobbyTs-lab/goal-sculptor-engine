import type { Age } from '../types';

export const age08: Age = {
  id: 'sun-and-stone',
  num: 8,
  title: 'Empires of Sun and Stone',
  subtitle: 'Lake cities, mountain roads and the view from every shore',
  span: 'c. 1000 – 1550 CE',
  focus: { lon: -99.13, lat: 19.43, label: 'Tenochtitlan, Lake Texcoco' },
  scene: 'lake-city',
  skill: 'perspective',

  intro: [
    { who: 'Minerva', text: 'Dawn on Lake Texcoco, Apprentice. Before you rises Mexico-Tenochtitlan, island city of the Mexica, founded — by their own tradition — around 1325.' },
    { who: 'Minerva', text: 'This memory spans five centuries and four continents: Andean roads, West African bronze-casters, a Ming fleet off the Swahili coast, cannon at the walls of Constantinople.' },
    { who: 'Minerva', text: 'Your skill is perspective. The same event looks different from each shore — and the shore you cannot see may be the one whose voice did not survive.' },
  ],

  lesson: {
    title: 'Perspective',
    lines: [
      { who: 'Minerva', text: 'Perspective means recovering how people saw their own world, in their own categories — and noticing whose view each source gives you.' },
      { who: 'Minerva', text: 'Step one: locate the viewer. Who is speaking, from which community, rank and gender, and with what stake in the story?' },
      { who: 'Minerva', text: 'Step two: name things their way — Mexica, not "Aztecs"; Tawantinsuyu as well as "the Inca Empire". Outsiders\' names often carry outsiders\' frames.' },
      { who: 'Minerva', text: 'Step three: read across sides. Put an invader\'s letter beside the accounts of the invaded and of their allies. Agreement can be strong evidence; disagreement reveals each frame.' },
      { who: 'Minerva', text: 'Step four: date the memory. An account recorded thirty years after a conquest, by survivors under a missionary, is a view of the past from a new present.' },
      { who: 'Minerva', text: 'Step five: understand without excusing. Recovering why the Mexica sacrificed captives, or why Tlaxcala fought beside Cortés, is not approval. It is the precondition for judgement.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd8-chinampa',
      name: 'Chinampa farmer',
      role: 'Imagined echo · Tenochtitlan · c. 1510',
      imagined: true,
      look: { skin: '#9a6640', robe: '#e6dcc4', trim: '#2a7a8a', hair: '#100c0a', hat: 'none', prop: 'basket' },
      lines: [
        { text: 'We are Mexica. Our ancestors came from Aztlan in the north and built on this island in the lake where the eagle showed them the place.' },
        { text: 'I farm a chinampa: a raised bed of lake mud and reeds, anchored by willows in the shallows. It gives maize, beans, squash and flowers in several harvests a year.' },
        { text: 'Canoes bring tribute into the city — cotton cloaks, cacao, feathers, warriors\' suits — from towns the Triple Alliance has conquered.' },
        { text: 'At the great temple, captives are given to the sun and to Huitzilopochtli. The gods gave their own blood to make this world move; we must repay the debt.' },
        { who: 'Minerva', text: 'The details rest on sources: tribute lists in the Codex Mendoza, Nahua accounts recorded after the conquest, and excavation. Since 2015 archaeologists have uncovered the Huei Tzompantli, a skull rack and tower holding hundreds of skulls.' },
        { who: 'Minerva', text: 'Her words are imagined. Notice that she speaks of sacrifice as a duty. Recovering that view is not approving it; it lets us ask better questions about religion, power and fear.' },
      ],
      question: {
        id: 'd8-chinampa-q',
        prompt: 'Why does the Archive call her people "Mexica" rather than "Aztecs"?',
        options: [
          { text: '"Mexica" is what they called themselves, while "Aztec", from their legendary homeland Aztlan, was popularised by later writers.', correct: true, feedback: 'Yes. "Aztec" spread through later scholarship, notably William Prescott\'s history of 1843. Using a people\'s own name is a first step towards their perspective.' },
          { text: '"Aztec" was a slur coined by the Spanish conquerors, so historians avoid it out of respect for the people it insulted.', feedback: 'Not quite. It was not a conquest-era insult but a later scholarly label, built from the Nahuatl place-name Aztlan.' },
          { text: 'There is no real difference: they called themselves both, and "Aztec" is simply the older form of the same name.', feedback: 'Their sources speak of Mexica, Tenochca and other city peoples; "Azteca" names, at most, the ancestors in Aztlan. The modern label lumps together many rival altepetl.' },
          { text: '"Mexica" was their name for the Nahuatl-speaking peoples of central Mexico as a whole; "Aztec" meant the people of Tenochtitlan.', feedback: 'Reversed. "Mexica" names one people, the founders of Tenochtitlan; Nahua peoples such as the Tlaxcalans were their rivals and enemies.' },
        ],
        explanation: 'Names carry viewpoints. Use a people\'s own name where you can, and explain the labels others gave them.',
        skill: 'perspective',
      },
      unlocks: ['c8-tenochtitlan'],
      evidence: [
        { id: 'e8-tzompantli', title: 'The Huei Tzompantli', kind: 'site', origin: 'Tenochtitlan, by the Templo Mayor · excavated since 2015', text: 'A skull rack and tower that has yielded hundreds of human skulls, including those of women and children. With Nahua and Spanish texts, it confirms that Mexica sacrifice was large-scale.', caveat: 'It confirms the practice, not the contested totals of later chroniclers, such as 80,400 victims in 1487.' },
        { id: 'e8-tribute', title: 'Tribute of the Triple Alliance', kind: 'text', origin: 'Codex Mendoza · c. 1541', text: 'Copies of pictorial tribute lists: conquered altepetl kept their own rulers but sent goods such as cotton cloaks, cacao, feathers and warriors\' suits to the Alliance.', caveat: 'A copy made some twenty years after the conquest; it records what was demanded, not how subject towns felt about paying.' },
      ],
    },
    {
      kind: 'source',
      id: 'd8-cortes',
      source: {
        title: 'Second Letter to Charles V: Motecuhzoma\'s Speech',
        creator: 'Hernán Cortés',
        date: '30 October 1520',
        origin: 'Segura de la Frontera (Tepeaca), central Mexico; addressed to Charles V, king of Castile and Holy Roman Emperor',
        kind: 'Letter-report (carta de relación), printed in Seville in 1522',
        translation: 'Close paraphrase based on Anthony Pagden (trans.), Hernán Cortés: Letters from Mexico (Yale University Press, 1986)',
        isParaphrase: true,
        excerpt:
          'Mutezuma spoke to me thus: "For a long time we have known from the writings of our ancestors that neither I nor any of those who dwell in this land are natives of it, but foreigners who came from very distant parts. We know that a lord brought our people here and then returned to his own land. We have always believed that those descended from him would come to subjugate this land and us as his vassals. Because of the direction from which you say you come, where the sun rises, we believe that your great king is our natural lord. So be assured that we shall obey you and hold you as lord in place of that great lord."',
        provenance:
          'Cortés wrote five long letters to Charles V between 1519 and 1526. The second was printed in Seville in 1522 and soon translated into other European languages; it shaped European views of the conquest for centuries.',
        context:
          'Cortés had sailed in 1519 in defiance of the governor of Cuba, Diego Velázquez, so in law he was a rebel who needed royal approval. Motecuhzoma had been his captive from November 1519. By the time Cortés wrote, the Spaniards had been driven out of Tenochtitlan (June–July 1520) and Motecuhzoma was dead.',
      },
      questions: [
        {
          id: 'd8-cortes-q1',
          prompt: 'Why might Cortés present Motecuhzoma as voluntarily handing his realm to Charles V?',
          options: [
            { text: 'A voluntary transfer made his unauthorised expedition look lawful, and recast later Mexica resistance as rebellion.', correct: true, feedback: 'Exactly. Matthew Restall and others read the speech as a legal device in Castilian terms, aimed at the king who would judge Cortés.' },
            { text: 'He was a careful reporter who set down Motecuhzoma\'s words as his interpreters gave them, with no reason to alter them.', feedback: 'Cortés was a rebel needing royal approval. The words passed through interpreters, and he wrote a year later with every reason to shape them.' },
            { text: 'Motecuhzoma believed Cortés was the returning god Quetzalcoatl, and so handed over his realm to the god\'s own king.', feedback: 'Notice that the letter says nothing about gods. Cortés claims political recognition of his king; the returning-god story appears in later sources.' },
            { text: 'To honour the Mexica before Spanish readers, showing their ruler as a wise statesman who chose peace over a hopeless war.', feedback: 'The letter was aimed at Charles V, who would judge Cortés, not at honouring the Mexica. Ask what the author needed his audience to believe.' },
          ],
          explanation: 'A source\'s claims are shaped by what its author needed the audience to believe. Identify the audience and the stakes before you weigh the words.',
          skill: 'perspective',
        },
        {
          id: 'd8-cortes-q2',
          prompt: 'The speech passed from Motecuhzoma through the interpreters Malintzin and Jerónimo de Aguilar, then into Castilian prose a year later. What does that chain mean?',
          options: [
            { text: 'We hear Motecuhzoma only through interpreters and an interested author, and formal Nahua courtesy could easily be recast as surrender.', correct: true, feedback: 'Yes. Elaborate self-abasement was a convention of Nahua elite speech. Rendered into Castilian legal language, politeness can read as abdication.' },
            { text: 'Very little: Malintzin and Aguilar were skilled and trusted interpreters, so the meaning reached Cortés\'s page essentially intact.', feedback: 'Skill does not remove choice. With two languages between speaker and writer, a year\'s delay and an interested author, the room for change is large.' },
            { text: 'Malintzin, who had her own reasons to please Cortés, must have invented the speech of surrender she claimed to translate.', feedback: 'There is no evidence for that. Her interpreting was skilled and essential; the shaping we can see is Cortés\'s, in writing.' },
            { text: 'The speech is too distorted to be of use; historians should set it aside as evidence of what was said or meant.', feedback: 'Not worthless: it is excellent evidence of what Cortés wanted Charles V to believe, and perhaps of a real meeting with real speeches.' },
          ],
          explanation: 'Count the links between a speaker and the page. Each interpreter, delay and genre convention is a place where perspective enters.',
          skill: 'perspective',
        },
      ],
      evidence: [
        { id: 'e8-cortes', title: 'Cortés\'s Second Letter', kind: 'text', origin: 'Segura de la Frontera, to Charles V · 1520', text: 'Cortés has Motecuhzoma accept Charles V as the Mexica\'s "natural lord" and promise obedience. The letter, printed in 1522, says nothing of Cortés being taken for a god.', caveat: 'A rebel needing royal approval, writing a year later through two interpreters: it shows what Cortés wanted the king to believe.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd8-khipu',
      name: 'Khipukamayuq',
      role: 'Imagined echo · Cusco, Tawantinsuyu · c. 1500',
      imagined: true,
      look: { skin: '#8a5a3a', robe: '#8a2a2a', trim: '#e0c060', hair: '#0e0a0a', hat: 'wrap', prop: 'none' },
      lines: [
        { text: 'My cords keep the count of the realm: households, llamas, storehouses, labour owed. The kind of knot, its place on the cord and the colour of the thread all carry meaning.' },
        { text: 'We call our land Tawantinsuyu, the Four Parts Together. The royal road, the Qhapaq Ñan, joins them, with runners, bridges and storehouses along the way.' },
        { text: 'No one here pays in coin. Each household owes turns of labour, mit\'a, to the state — in fields, on roads, in war. In return the state feasts its people and fills the storehouses.' },
        { who: 'Minerva', text: 'Khipu are real, and hundreds survive, mostly in museums. Their base-ten number system was worked out in the twentieth century; whether some khipu also recorded names or narratives is still being researched.' },
        { who: 'Minerva', text: 'The roads ran some 30,000 km or more. The familiar chronology of Pachacuti\'s conquests from about 1438 comes from Spanish chronicles; some radiocarbon studies suggest imperial expansion began decades earlier.' },
        { who: 'Minerva', text: 'The khipu-keeper is imagined. Spanish observers often wrote that Andean peoples "had no writing". Khipu ask whether letters are the only way a state can remember.' },
      ],
      question: {
        id: 'd8-khipu-q',
        prompt: 'Sixteenth-century Spanish writers often said Andean peoples "had no writing". Why is that judgement itself a perspective?',
        options: [
          { text: 'It measures Andean records against alphabetic script, though khipu held census and tribute data that colonial courts accepted.', correct: true, feedback: 'Yes. Colonial officials heard khipu-based testimony in legal disputes. "No writing" says more about the observers\' yardstick than about Andean capacity.' },
          { text: 'It was simply accurate: the Inca state ran on memory and spoken command, and kept no lasting records of its census or tribute.', feedback: 'They kept extensive records on khipu. The census, labour and storehouse systems depended on them.' },
          { text: 'It was fair, because khipu were decorative cords, a kind of mnemonic jewellery holding no information a reader could recover.', feedback: 'No. Knot type and position encode numbers in base ten, and colonial accounts describe khipukamayuq reading them aloud.' },
          { text: 'It hid the truth: the Inca had an alphabetic script of their own, which Spanish priests deliberately destroyed after 1532.', feedback: 'There is no evidence of alphabetic writing. Correcting a prejudice with an invention is no better.' },
        ],
        explanation: 'Judgements such as "without writing" or "primitive" reveal the observer\'s yardstick. Ask what the society used, on its own terms.',
        skill: 'perspective',
      },
      unlocks: ['c8-tawantinsuyu'],
      evidence: [
        { id: 'e8-khipu', title: 'Khipu: knotted records', kind: 'artefact', origin: 'Tawantinsuyu · before 1532', text: 'Hundreds survive. Knot type and position encode base-ten numbers, and thread colour carries meaning too; they kept counts of households, labour and storehouses, and early colonial courts heard testimony read from khipu.', caveat: 'Whether some khipu also recorded names or narratives is still being researched.' },
        { id: 'e8-cajamarca', title: 'A realm already shaken', kind: 'scholarship', origin: 'Tawantinsuyu · 1532', text: 'When Pizarro\'s small force seized Atahualpa at Cajamarca in 1532, civil war between Atahualpa and Huascar, and probably epidemics that had spread ahead of the Spaniards, had shaken the state.', caveat: 'The epidemics are only probable, and the card cannot weigh disease against civil war.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd8-myths',
      challenge: {
        type: 'myth',
        title: 'Myth or History? Sun and Stone',
        prompt: 'Judge each claim: a myth, supported by the evidence, or contested among specialists.',
        claims: [
          { text: 'Motecuhzoma believed that Cortés was the god Quetzalcoatl returning.', verdict: 'myth', note: 'No source from 1519–21, Cortés\'s letters included, says so. The story appears decades later, as in the Florentine Codex; Restall and Townsend treat it as a post-conquest invention.' },
          { text: 'A few hundred Spaniards conquered the Mexica empire on their own.', verdict: 'myth', note: 'Tens of thousands of Indigenous allies, Tlaxcalans above all, fought the Mexica. The siege of 1521 was largely an Indigenous war in which Spaniards were a small minority.' },
          { text: 'The Mexica practised large-scale human sacrifice.', verdict: 'supported', note: 'Nahua and Spanish texts agree and archaeology confirms it: the Huei Tzompantli has yielded hundreds of skulls. Scale and meaning are debated; the practice is not.' },
          { text: 'At the rededication of the Templo Mayor in 1487, 80,400 people were sacrificed.', verdict: 'contested', note: 'The figure comes from later chroniclers such as Diego Durán. Some scholars accept a very large toll; many think 80,400 impossible. The true number is unknown and estimates vary enormously.' },
          { text: 'The Inca had no way of keeping records.', verdict: 'myth', note: 'Khipu recorded census, tribute and other information, and early colonial courts accepted testimony from khipu specialists.' },
          { text: 'Zheng He\'s largest treasure ships were well over 100 metres long.', verdict: 'contested', note: 'Ming texts give lengths of 44 zhang, over 120 m. Many naval historians doubt wooden ships that large could sail and propose much smaller figures.' },
          { text: 'Great Zimbabwe was built by Phoenicians or other outsiders.', verdict: 'myth', note: 'Excavations by David Randall-MacIver (1905) and Gertrude Caton-Thompson (1929) showed African builders and a medieval date; later work links them to ancestors of the Shona. Colonial Rhodesia promoted the myth.' },
          { text: 'Ottoman forces used giant cannon at the siege of Constantinople in 1453.', verdict: 'supported', note: 'Accounts from both sides describe huge bombards, one cast by a founder named Orban. Guns mattered, but so did numbers, ships and Byzantine weakness.' },
        ],
        explanation: 'Myths survive because they flatter a perspective — the conqueror\'s, the coloniser\'s, the nation\'s. Ask whom a story serves before testing it against the evidence.',
        skill: 'perspective',
      },
      unlocks: ['c8-africa', 'c8-ottomans'],
      evidence: [
        { id: 'e8-allies', title: 'An Indigenous war', kind: 'scholarship', origin: 'Central Mexico · 1519–21', text: 'Tens of thousands of Indigenous allies, Tlaxcalans above all, fought the Mexica. The siege of 1521 was largely an Indigenous war in which Spaniards were a small minority.', caveat: '"Tens of thousands" is an estimate, and the allies were many altepetl, each with its own interests.' },
        { id: 'e8-quetzalcoatl', title: 'Quetzalcoatl: a late story', kind: 'scholarship', origin: 'Sources of 1519–21 and after', text: 'No source from 1519–21, Cortés\'s letters included, says Motecuhzoma took Cortés for the returning god Quetzalcoatl. The story appears decades later, as in the Florentine Codex.', caveat: 'An argument from silence, but a strong one: Cortés would have gained from saying he was thought divine.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd8-malindi',
      name: 'Swahili merchant',
      role: 'Imagined echo · Malindi, East African coast · c. 1418',
      imagined: true,
      look: { skin: '#5a3422', robe: '#f0ead8', trim: '#8a2a3a', hair: '#0e0a08', hat: 'cap', prop: 'scroll' },
      lines: [
        { text: 'The great ships of the Ming came to our coast, more and larger than any we had seen. Their admiral, Zheng He, sailed for the Yongle emperor.' },
        { text: 'Our ruler sent envoys back with them, and a giraffe as a gift. They tell me that in China the beast was hailed as a qilin, a sign of heaven\'s favour on the emperor.' },
        { text: 'We of the coast are Swahili: African towns of coral-stone mosques and houses, Muslim and Bantu-speaking, trading ivory and gold from the interior for cloth and porcelain from across the sea.' },
        { who: 'Minerva', text: 'Zheng He led seven voyages between 1405 and 1433, reaching the Swahili coast on the later ones. Giraffes reached the Ming court in 1414 (the first via Bengal) and 1415, and court artists painted one as a qilin.' },
        { who: 'Minerva', text: 'Almost everything we know of the exchange comes from Chinese records, which call foreign gifts "tribute". No account from Malindi survives. The merchant\'s view is imagined — and that silence is itself evidence.' },
        { who: 'Minerva', text: 'Further south, Kilwa minted its own coins and grew rich on gold from the Zimbabwe plateau. Ibn Baṭṭūṭa, visiting around 1331, called it one of the most beautiful towns in the world.' },
      ],
      question: {
        id: 'd8-malindi-q',
        prompt: 'Ming records list the giraffe as "tribute" from a distant king. What is the careful reading?',
        options: [
          { text: '"Tribute" is the Ming court\'s category: for Malindi\'s ruler the gift may have meant diplomacy and trade, not submission.', correct: true, feedback: 'Yes. The tribute system was a Chinese way of describing the world with the emperor at its centre. Its vocabulary gives the court\'s view, not the giver\'s.' },
          { text: 'Malindi had accepted Chinese overlordship; it became a vassal state that the Ming fleet protected and in effect governed.', feedback: 'No. The Ming never ruled East Africa. Ritual language of submission did not mean administration.' },
          { text: 'The record is fanciful: court artists painted the giraffe as a mythical qilin, so the whole embassy is probably a later legend.', feedback: 'The gifts are well attested: giraffes reached the court in 1414 and 1415. Calling one a qilin is a fact about court culture, not a fiction.' },
          { text: 'Ming records are too biased to be of use, so historians should rely instead on East African accounts of Zheng He\'s voyages.', feedback: 'No account from Malindi survives, and Ming records are invaluable for dates, routes and gifts. Read their categories critically.' },
        ],
        explanation: 'An exchange recorded by only one side is seen through that side\'s categories. Name the category, and imagine the missing view only as a hypothesis.',
        skill: 'perspective',
      },
      unlocks: ['c8-indian-ocean'],
      evidence: [
        { id: 'e8-giraffe', title: 'A giraffe as "tribute"', kind: 'text', origin: 'Ming court records · 1414–15', text: 'Giraffes reached the Ming court in 1414 (the first via Bengal) and 1415. Court artists painted one as a qilin, a sign of heaven\'s favour, and Ming records list such gifts as "tribute".', caveat: 'Only Chinese records survive: "tribute" is the court\'s category, and Malindi\'s own view is lost.' },
      ],
    },
    {
      kind: 'source',
      id: 'd8-florentine',
      source: {
        title: 'Florentine Codex, Book 12: The Meeting on the Causeway',
        creator: 'Nahua elders of Tlatelolco, with Nahua scholars and the Franciscan Bernardino de Sahagún',
        date: 'Nahuatl account compiled c. 1555; manuscript completed c. 1575–77',
        origin: 'Tlatelolco, New Spain (Mexico City)',
        kind: 'Illustrated manuscript in Nahuatl and Spanish',
        translation: 'Close paraphrase based on Arthur J. O. Anderson & Charles E. Dibble (trans.), Florentine Codex, Book 12: The Conquest of Mexico (1955; revised 1975)',
        isParaphrase: true,
        excerpt:
          'When the first reports of the strangers reached him, Motecuhzoma thought that it was Topiltzin Quetzalcoatl who had come back to land, and he sent the god\'s finery to the shore. … Later, on the causeway, he hung necklaces of flowers and gold upon the Captain and said: "O our lord, you have suffered fatigue, you have endured weariness. You have come to your city, Mexico; you have come to sit upon your mat, your seat, which I have guarded for you a little while. The rulers who went before me guarded it for you. … So they foretold, that you would come to your city." … Then Motecuhzoma was seized and held, and the people were afraid.',
        provenance:
          'From the 1540s Sahagún worked with Nahua elders and with trilingual Nahua scholars trained at the college of Santa Cruz in Tlatelolco. The Nahuatl account of the conquest was compiled around 1555; the illustrated bilingual manuscript, now in the Biblioteca Medicea Laurenziana in Florence, was finished in the late 1570s.',
        context:
          'Book 12 gives the memory of Tlatelolco, Tenochtitlan\'s sister city, recorded more than thirty years after the conquest under a missionary\'s direction. It blames Motecuhzoma\'s weakness, praises Tlatelolco\'s resistance and frames events through omens and gods. Miguel León-Portilla\'s Visión de los vencidos (1959) brought it to a wide public.',
      },
      questions: [
        {
          id: 'd8-florentine-q1',
          prompt: 'Both Cortés and Book 12 have Motecuhzoma speak as if yielding his throne. Does that agreement prove he surrendered?',
          options: [
            { text: 'No. Cortés needed legal title, the Tlatelolcan elders wanted to blame Tenochtitlan\'s ruler, and both may recast a formal welcome.', correct: true, feedback: 'Yes. Agreement counts only when sources are independent and lack a shared motive. Here both perspectives gain from a weak, yielding Motecuhzoma.' },
            { text: 'Yes: a conqueror and the people he conquered tell the same story independently; their agreement settles the matter.', feedback: 'Agreement is strong only if the sources are independent and have no shared interest. These overlap in motive, and Book 12 was made decades later under Spanish rule.' },
            { text: 'No, because Nahua memories recorded under a missionary decades later cannot be trusted on anything that happened in 1519.', feedback: 'That is a prejudice, not a method. Book 12 is invaluable; read it as a perspective, just as you read Cortés.' },
            { text: 'Yes, because Book 12 preserves the Indigenous view, which must outweigh a conqueror\'s self-serving letter to his king.', feedback: 'An Indigenous source is not automatically neutral. Tlatelolco had its own quarrel with Tenochtitlan.' },
          ],
          explanation: 'Agreement between sides can rest on shared interests. Before treating it as proof, ask whether each source had its own reason to tell the same story.',
          skill: 'perspective',
        },
        {
          id: 'd8-florentine-q2',
          prompt: 'Only Book 12 has Motecuhzoma think the strangers might be Quetzalcoatl. What best explains the difference?',
          options: [
            { text: 'Book 12 took shape decades later, when the story could explain defeat as destiny. Cortés in 1520 never mentions it.', correct: true, feedback: 'Yes. Restall and Townsend argue that the returning-god story grew after the conquest. Its absence from the earliest sources is the key clue.' },
            { text: 'Cortés knew the Mexica took him for a god but left it out, fearing that his king would think him presumptuous or impious.', feedback: 'Being thought divine would have strengthened his case, not harmed it. His silence is better read as the story\'s absence in 1520.' },
            { text: 'The Tlatelolcan elders remembered it exactly as it happened, since some of them had heard their ruler\'s fears at first hand.', feedback: 'Memory is shaped by later knowledge. Decades on, survivors knew the outcome and lived under Spanish rule and missionary teaching.' },
            { text: 'It reflects the Mexica\'s credulity: an omen-haunted people took the strangers for gods, and their descendants remembered it.', feedback: 'That is the colonial stereotype the myth served. Motecuhzoma\'s intelligence-gathering and diplomacy suggest a calculating ruler.' },
          ],
          explanation: 'When a striking detail appears only in later sources, ask what had changed by then that made the story useful or meaningful.',
          skill: 'perspective',
        },
        {
          id: 'd8-florentine-q3',
          prompt: 'Whose perspective on the conquest is least represented in both texts?',
          options: [
            { text: 'Indigenous allies such as the Tlaxcalans, who saw the war as their victory, and commoners and women on every side.', correct: true, feedback: 'Yes. Tlaxcala\'s own records, such as the Lienzo de Tlaxcala, present Tlaxcalans as conquerors and loyal partners of the Crown.' },
            { text: 'The Spanish Crown\'s: Charles V wrote nothing about the conquest himself, so his concerns appear in neither text.', feedback: 'Cortés wrote to the Crown, and Book 12 was produced under Spanish authority. The Crown\'s concerns are everywhere in the background.' },
            { text: 'The Mexica nobility\'s, since Book 12 records the memories of ordinary commoners and Cortés reports only his own deeds.', feedback: 'Book 12 records elite Nahua memories, and Cortés reports Motecuhzoma\'s speeches. The nobility are present, if filtered.' },
            { text: 'No one\'s: a conqueror\'s letter and a memory of the conquered, taken together, cover every side of the war of 1519–21.', feedback: 'Two sources never cover every side. Dozens of altepetl, each with its own interests, were drawn into the war of 1519–21.' },
          ],
          explanation: 'Even opposed sources leave gaps. List the groups involved and ask which have no voice in what you are reading.',
          skill: 'perspective',
        },
      ],
      evidence: [
        { id: 'e8-book12', title: 'Tlatelolco remembers', kind: 'text', origin: 'Florentine Codex, Book 12 · compiled c. 1555', text: 'Tlatelolcan elders, working with Sahagún, recall Motecuhzoma welcoming Cortés to the seat he had guarded for him; then he is seized, and the people are afraid. They blame his weakness.', caveat: 'Recorded more than thirty years after the conquest, under a missionary\'s direction; it also praises Tlatelolco\'s own resistance.' },
        { id: 'e8-lienzo', title: 'The Tlaxcalan view', kind: 'artefact', origin: 'Tlaxcala · after 1521', text: 'Tlaxcala\'s own records, such as the Lienzo de Tlaxcala, present Tlaxcalans as conquerors of the Mexica and loyal partners of the Spanish Crown.', caveat: 'It casts Tlaxcala as the Crown\'s loyal partner, so it argues Tlaxcala\'s case as surely as Cortés argued his.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd8-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining a conqueror\'s history',
        prompt: 'An old history of the conquest testifies, leaning on Cortés\'s letters as such histories long did. Read it against Nahua and Tlaxcalan evidence: press each statement, then present the evidence that breaks it. Some statements hold up.',
        witness: 'An old history of the conquest (imagined composite of 16th- to 19th-century views)',
        witnessLook: { skin: '#ecccaa', robe: '#2a1e1a', trim: '#b8903a', hair: '#7a7a7a', hat: 'none', prop: 'book', elder: true },
        statements: [
          {
            text: 'Motecuhzoma ruled his empire as a European monarch rules his provinces, with his own governors set over every conquered town.',
            contradicts: ['e8-tribute'],
            press: 'A European category laid over a Mesoamerican state. How did the Triple Alliance actually hold the towns it conquered?',
            reveal: 'The Codex Mendoza\'s tribute lists show that conquered altepetl kept their own rulers and sent goods — cotton cloaks, cacao, feathers, warriors\' suits — to the Alliance. It was a tributary empire.',
          },
          {
            text: 'At the great temple the Mexica sacrificed captives, and on a great scale.',
            press: 'True: the Huei Tzompantli has yielded hundreds of skulls, including those of women and children, and Nahua and Spanish texts agree. Totals such as 80,400 in 1487 are contested. Ask, too, what a conqueror\'s history wants the fact to prove.',
          },
          {
            text: 'Cortés told Charles V that Motecuhzoma had accepted the king as the Mexica\'s natural lord and promised obedience.',
            press: 'True: the Second Letter says exactly this. But a true report of what a source says is not proof of what happened. Ask why a rebel who needed royal approval would write it.',
          },
          {
            text: 'And Cortés gives us Motecuhzoma\'s speech word for word, just as it was spoken.',
            contradicts: ['e8-cortes'],
            press: 'Count the links between the speaker and the page. What language did Motecuhzoma speak, who carried his words, and when were they written down?',
            reveal: 'Cortés spoke no Nahuatl. The speech passed through two interpreters, Malintzin and Jerónimo de Aguilar, and he wrote it down a year later. We read his Castilian rendering, shaped for the king.',
          },
          {
            text: 'Motecuhzoma then lived among the Spaniards as an honoured guest, and his people were content.',
            contradicts: ['e8-book12'],
            press: 'A peaceful picture of what followed the welcome. What do the Tlatelolcan elders remember happening to their ruler, and to the people?',
            reveal: 'Book 12 remembers the welcome — and then Motecuhzoma seized and held, and the people afraid. He was Cortés\'s captive from November 1519. The elders, recording decades later, also blamed his weakness.',
          },
          {
            text: 'So Mexico passed to the Crown by its ruler\'s free gift, not by war.',
            contradicts: ['e8-allies', 'e8-lienzo', 'e8-book12'],
            press: 'The claim Cortés\'s letter needed the king to accept. Do not only doubt the letter: what does other evidence show about how Tenochtitlan fell?',
            reveal: 'Its ruler was seized, and in 1521 Tenochtitlan fell to a siege that was largely an Indigenous war: tens of thousands of allies, Tlaxcalans above all, fought the Mexica. Tlaxcala remembered itself as their conqueror.',
          },
          {
            text: 'In Peru, too, a few bold Spaniards struck down a mighty, united empire at a single blow.',
            contradicts: ['e8-cajamarca'],
            press: 'Daring is a story told about the conquerors. Name the state as its people did, Tawantinsuyu: what condition was it in when Pizarro reached Cajamarca?',
            reveal: 'When Pizarro\'s small force seized Atahualpa in 1532, civil war between Atahualpa and Huascar, and probably epidemics that had spread ahead of the Spaniards, had already shaken the state. It was not united.',
          },
        ],
        explanation: 'A conqueror\'s account can be accurate about what it says and wrong about what happened. Read it beside the invaded and their allies, ask whose "we" it speaks for, and say plainly where it holds.',
        skill: 'perspective',
      },
    },
    {
      kind: 'debate',
      id: 'd8-gate',
      title: 'The Fall of Tenochtitlan',
      question: 'Why did the Mexica empire fall in 1519–21?',
      briefing: [
        'For William H. Prescott (1843), the conquest was an epic of Spanish daring and genius: Cortés against an exotic and doomed civilisation.',
        'In 1959 Miguel León-Portilla\'s Visión de los vencidos (in English, The Broken Spears, 1962) gave a mass readership the Nahua accounts, turning attention to the experience of the defeated.',
        'Jared Diamond (1997) explained European conquests through proximate causes — guns, steel, horses, epidemic disease, writing — rooted in ultimate geographical advantages.',
        'Matthew Restall (2003) and Camilla Townsend (2019) shifted the frame again: an Indigenous coalition led by Tlaxcala, with Spanish participants, defeated the Mexica amid smallpox and political divisions, and Nahua people remained actors throughout.',
      ],
      scholars: [
        { name: 'William H. Prescott', work: 'History of the Conquest of Mexico', year: 1843, position: 'A romantic epic: Spanish courage, leadership and civilisation triumphing over a doomed, superstitious empire.' },
        { name: 'Miguel León-Portilla', work: 'Visión de los vencidos (The Broken Spears)', year: 1959, position: 'Recovered the Nahua accounts, presenting the conquest as trauma and loss from the perspective of the defeated.' },
        { name: 'Jared Diamond', work: 'Guns, Germs, and Steel', year: 1997, position: 'Steel weapons, horses and Eurasian epidemic diseases, rooted in continental geography and domestication, explain European conquest of the Americas.' },
        { name: 'Matthew Restall', work: 'Seven Myths of the Spanish Conquest', year: 2003, position: 'The war was fought mainly by Indigenous allies; tales of a handful of geniuses, technological supremacy and native desolation are myths.' },
        { name: 'Camilla Townsend', work: 'Fifth Sun: A New History of the Aztecs', year: 2019, position: 'Using Nahuatl-language annals, presents the Mexica as political actors whose choices, alliances and divisions shaped the war and its aftermath.' },
      ],
      questions: [
        {
          id: 'd8-gate-q1',
          prompt: 'What was the most important shift between Prescott and Restall?',
          options: [
            { text: 'From a story of Spanish heroes to one of Indigenous allies and Mexica politics, built from sources on many sides.', correct: true, feedback: 'Yes. The change came largely from reading Nahua, Tlaxcalan and other Indigenous sources beside Spanish ones — a change of perspective as much as of evidence.' },
            { text: 'Restall argued that there was no conquest in 1521 at all, only a slow merger of Spanish and Mexica elites.', feedback: 'No. Restall accepts that Tenochtitlan fell in 1521 and Spanish rule followed. He challenges how, and by whom, the war was won.' },
            { text: 'Prescott relied on legend and hearsay, while Restall was the first to read the Spanish documents in the archives.', feedback: 'Prescott read widely in Spanish documents. His problem was his perspective — romantic and Eurocentric — not a lack of evidence.' },
            { text: 'From Spanish genius to Eurasian germs: allies helped, but Restall argued that smallpox decided the fate of Tenochtitlan.', feedback: 'Disease is one factor in his account, not the whole. He stresses allies and Mexica divisions.' },
          ],
          explanation: 'Interpretations change when historians ask whose perspective is missing — and go and find the sources that carry it.',
          skill: 'historiography',
        },
        {
          id: 'd8-gate-q2',
          prompt: 'How would Restall or Townsend respond to Diamond\'s "guns, germs and steel"?',
          options: [
            { text: 'Steel and smallpox mattered, but Indigenous allies and the Mexica\'s own politics did more to decide this war.', correct: true, feedback: 'Yes. The smallpox of 1520 was devastating, but the Spanish contingent alone could not take a city of well over 100,000. Allies supplied most fighters, food and canoes.' },
            { text: 'Allies helped, but Spanish steel, horses and guns gave the small Spanish force the decisive edge in battle after battle.', feedback: 'Restall counts technological supremacy among the myths. Guns were few, powder was scarce, and allies supplied most of the fighters.' },
            { text: 'They would deny that disease played any real part, since the Mexica held out for months after the smallpox struck.', feedback: 'Smallpox swept Tenochtitlan in late 1520 and killed the new ruler, Cuitlahuac. Neither historian denies its impact.' },
            { text: 'They would reject geography as irrelevant to history, and explain the war by individual personalities alone.', feedback: 'Neither rejects geography. Their point is that a long-run explanation skips the political decisions that decided this particular war.' },
          ],
          explanation: 'Long-run structural explanations and close, event-level ones answer different questions. A good account says which question it is answering.',
          skill: 'causation',
        },
        {
          id: 'd8-gate-q3',
          prompt: 'Why does Townsend lean on Nahuatl-language annals in particular?',
          options: [
            { text: 'Because they show how Nahua communities recorded and argued about events in their own language and genres, not through Spanish eyes.', correct: true, feedback: 'Yes. Annals written by Nahua authors in the alphabet they learned after the conquest let her reconstruct Mexica politics from the inside.' },
            { text: 'Because the Spanish chronicles of the conquest have been shown to be later forgeries, unusable for the war itself.', feedback: 'They are not. Townsend uses Spanish sources too, reading them alongside Nahua ones.' },
            { text: 'Because the annals were painted before 1519, so they record Mexica politics untouched by any later knowledge of the conquest and its outcome.', feedback: 'Most were written after the conquest in the Latin alphabet, often drawing on older pictorial records and oral tradition.' },
            { text: 'Because they confirm the returning-god story, showing how Motecuhzoma\'s beliefs about Quetzalcoatl shaped his choices.', feedback: 'Townsend argues the returning-god story is a later invention; the annals give a more political picture of Mexica choices.' },
          ],
          explanation: 'Recovering a perspective means finding sources in that community\'s own language and forms — then reading them as critically as any other.',
          skill: 'perspective',
        },
      ],
      duel: [
        {
          scholar: 'William H. Prescott',
          claim: 'The conquest was an epic of Spanish daring: Cortés\'s courage and leadership won Mexico from a doomed empire.',
          mode: 'rebut',
          accept: ['e8-allies', 'e8-lienzo'],
          win: 'Tens of thousands of Indigenous allies, Tlaxcalans above all, fought the Mexica, and Tlaxcala remembered itself as a conqueror. The siege of 1521 was largely an Indigenous war, not a Spanish epic.',
          miss: 'Who else fought against the Mexica, and in what numbers?',
        },
        {
          scholar: 'Miguel León-Portilla',
          claim: 'The Nahua accounts let us see the conquest as the defeated experienced it: as trauma and loss.',
          mode: 'support',
          accept: ['e8-book12'],
          win: 'Book 12 keeps the memory of Tlatelolco\'s elders: a ruler seized, a people afraid. It is the view from the defeated side, though recorded decades later under Spanish rule.',
          miss: 'Find an account told by the conquered themselves.',
        },
        {
          scholar: 'Jared Diamond',
          claim: 'Epidemic diseases from Eurasia, rooted in geography and domestication, smoothed the way for European conquest in the Americas.',
          mode: 'support',
          accept: ['e8-cajamarca'],
          win: 'Before Pizarro seized Atahualpa in 1532, epidemics had probably spread ahead of the Spaniards and shaken Tawantinsuyu. Disease mattered, though the same card shows a civil war at work.',
          miss: 'Look for disease at work before the conquerors arrived.',
        },
        {
          scholar: 'A sceptic',
          claim: 'Motecuhzoma gave way because he believed Cortés was the god Quetzalcoatl, returning as foretold.',
          mode: 'rebut',
          accept: ['e8-quetzalcoatl', 'e8-cortes'],
          win: 'Cortés\'s letter of 1520 claims a political submission and never mentions a god, though divinity would have helped his case. The returning-god story appears only decades later.',
          miss: 'Check what the earliest sources say, and what they leave out.',
        },
      ],
      synthesis: [
        'Most specialists now see the fall of Tenochtitlan as the outcome of many forces: Tlaxcalan and other allies who saw the Mexica as oppressors, the smallpox epidemic of 1520, Spanish weapons and brigantines, divisions within the Triple Alliance, and decisions on every side. The siege ended on 13 August 1521.',
        'You have practised perspective by reading one war from Castile, Tlatelolco and Tlaxcala. The lesson is not that every view is equally right, but that the truth of such an event can only be approached through many of them.',
      ],
      unlocks: ['c8-conquest'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have seen one meeting on a causeway told from three directions, and stone cities from Zimbabwe to Cusco described by outsiders and remembered by their heirs.' },
    { who: 'Minerva', text: 'Next, the oceans join. Silver, sugar, microbes and captive people will cross them in vast numbers. To understand that world you must learn to compare without ranking.' },
  ],

  codex: [
    {
      id: 'c8-tenochtitlan',
      title: 'Mexico-Tenochtitlan and the Triple Alliance',
      body: [
        'By their own histories, the Mexica migrated from Aztlan and founded Tenochtitlan on an island in Lake Texcoco around 1325 (a traditional date). In 1428 Tenochtitlan, Texcoco and Tlacopan defeated their overlord Azcapotzalco and formed the Triple Alliance, which dominated much of central Mexico by 1519.',
        'The Alliance was a tributary empire: conquered altepetl (city-states) kept their own rulers but sent goods, recorded in pictorial lists later copied into the Codex Mendoza (c. 1541). Tenochtitlan and its sister city Tlatelolco, fed partly by chinampa farming, may have held 150,000–200,000 people or more; estimates vary.',
        'Human sacrifice was central to Mexica religion and politics: the gods had sacrificed themselves to set the Fifth Sun in motion, and human blood repaid that debt. Excavations of the Huei Tzompantli since 2015 have recovered hundreds of skulls, including those of women and children. Chroniclers\' numbers are contested; the practice is not.',
        'Tlaxcala, a confederation the Alliance never conquered, fought the Mexica in recurrent "flowery wars" and became Cortés\'s indispensable ally.',
      ],
    },
    {
      id: 'c8-tawantinsuyu',
      title: 'Tawantinsuyu',
      body: [
        'From Cusco, Inca rulers built within about a century the largest state of the pre-Columbian Americas, stretching some 4,000 km from today\'s Ecuador to central Chile. Its name, Tawantinsuyu, means "the four parts together". Spanish chronicles date its expansion from Pachacuti\'s accession around 1438, a date now questioned.',
        'The state ran without money or markets in the European sense. Households owed rotating labour (mit\'a); whole communities of colonists (mitmaqkuna) were moved across the empire; storehouses held cloth, food and weapons. The Qhapaq Ñan, a road network of some 30,000 km or more, carried armies, officials and relay runners (chaskis).',
        'Records were kept on khipu, knotted cords using a base-ten system. Specialists still debate whether some khipu encoded words or narratives.',
        'Civil war between Atahualpa and Huascar, and probably epidemics that had spread ahead of the Spaniards, had shaken Tawantinsuyu when Francisco Pizarro\'s small force seized Atahualpa at Cajamarca in 1532.',
      ],
    },
    {
      id: 'c8-north-america',
      title: 'Mounds, Great Houses and the Great Law',
      body: [
        'Cahokia, the largest city north of Mexico, flourished around 1050–1200 and was largely abandoned by about 1350, perhaps after floods, drought and political strife. Its Mississippian world of mound centres extended across the south-east of today\'s United States.',
        'In Chaco Canyon (New Mexico), Ancestral Puebloan communities built multi-storey "great houses" such as Pueblo Bonito between about 850 and 1150, linked by roads and by exchange reaching Mesoamerica: traces of cacao have been identified in Chaco vessels.',
        'Around the eastern Great Lakes, five nations — Mohawk, Oneida, Onondaga, Cayuga and Seneca — formed the Haudenosaunee Confederacy under the Great Law of Peace. Its founding date is debated, with proposals ranging from the twelfth to the sixteenth century.',
      ],
    },
    {
      id: 'c8-africa',
      title: 'Kingdoms of Bronze, Stone and Rock',
      body: [
        'Benin, in the forest of today\'s southern Nigeria, was ruled by obas from a walled capital. Its guild of brass-casters made plaques and heads for royal shrines. In 1897 a British punitive expedition sacked the city and looted thousands of these works, now at the centre of debates over restitution.',
        'Kongo, south of the Congo river mouth, met Portuguese ships in 1483. Its king Nzinga a Nkuwu was baptised in 1491, and his son Afonso I (r. 1509–42) made Catholicism a royal religion on Kongo\'s own terms.',
        'Great Zimbabwe (c. 1100–1450) was the stone capital of a gold-trading state on the plateau between the Zambezi and Limpopo. Colonial writers credited Phoenicians or the Queen of Sheba; even in the 1970s the Rhodesian regime pressed archaeologists to deny its African origins.',
        'In the Ethiopian highlands, churches cut down into solid rock at Lalibela are attributed by tradition to King Lalibela of the Zagwe dynasty (c. 1200); archaeologists debate whether some are earlier. From 1270 the Solomonic dynasty claimed descent from Solomon and the Queen of Sheba.',
      ],
    },
    {
      id: 'c8-indian-ocean',
      title: 'The Swahili Coast and the Ming Fleets',
      body: [
        'Swahili towns from Mogadishu to Kilwa were African, Muslim and Bantu-speaking, linked by the monsoon to Arabia, India and China. Kilwa minted copper coins and controlled gold exports from the Zimbabwe plateau through Sofala; Ibn Baṭṭūṭa visited around 1331.',
        'Between 1405 and 1433 the Ming admiral Zheng He, a Muslim eunuch from Yunnan, led seven voyages with tens of thousands of men to South-east Asia, India, Arabia and East Africa. They projected imperial prestige, enrolled "tributaries" and fought rivals; they were not voyages of discovery or colonisation.',
        'The voyages ended after 1433 for reasons of cost, court politics and northern defence. The old claim that Ming China then "turned its back on the sea" is overstated: private trade, legal and illegal, continued to boom.',
      ],
    },
    {
      id: 'c8-ottomans',
      title: 'Constantinople, 1453',
      body: [
        'On 29 May 1453 the Ottoman sultan Mehmed II took Constantinople after a siege of nearly two months, using huge bombards and hauling ships overland into the Golden Horn. The last emperor, Constantine XI, died in the fighting.',
        'Ottoman writers celebrated a long-promised conquest; Greek historians such as Doukas lamented it, while Kritoboulos wrote in praise of Mehmed. The sultan claimed the title Kayser-i Rum, "Caesar of Rome", and made the city his capital.',
        'The idea that 1453 "ended the Middle Ages" or first sent Greek learning westward is a European periodisation. Greek scholars had been teaching in Italy for decades, and for the Ottomans 1453 was a beginning.',
      ],
    },
    {
      id: 'c8-conquest',
      title: 'The War for Tenochtitlan, 1519–21',
      body: [
        'Cortés landed in 1519, allied with the Totonacs of Cempoala and, after hard fighting, with Tlaxcala. The Spaniards and their allies massacred many people at Cholula and entered Tenochtitlan in November 1519, where Motecuhzoma was taken captive.',
        'In May 1520 Pedro de Alvarado\'s men massacred Mexica nobles at the festival of Toxcatl. Motecuhzoma died soon after, and the Spaniards were driven out in the "Night of Sorrows" (June–July 1520). Smallpox then swept the region; the new ruler Cuitlahuac died of it.',
        'In 1521 a coalition of Tlaxcalans, Texcocans and others, with several hundred Spaniards and thirteen brigantines, besieged Tenochtitlan for about three months. Cuauhtemoc was captured on 13 August 1521. The city was razed and rebuilt as Spanish Mexico City.',
        'The sources — Cortés\'s letters, Bernal Díaz\'s memoir written decades later, Book 12 of the Florentine Codex, Tlaxcalan petitions and the Lienzo de Tlaxcala — tell different stories. Reading them together is the only way to approach the war.',
      ],
    },
  ],

  cards: [
    { id: 'd8-k1', q: 'When was the Triple Alliance formed, and by which cities?', a: 'In 1428, by Tenochtitlan, Texcoco and Tlacopan.' },
    { id: 'd8-k2', q: 'What is a chinampa?', a: 'A raised field built from lake mud and vegetation in shallow water, giving several harvests a year.' },
    { id: 'd8-k3', q: 'What is the Huei Tzompantli?', a: 'A Mexica skull rack and tower near the Templo Mayor, excavated since 2015, holding hundreds of human skulls.' },
    { id: 'd8-k4', q: 'What does "Tawantinsuyu" mean?', a: '"The four parts together" — the Inca name for their state.' },
    { id: 'd8-k5', q: 'What was mit\'a in Tawantinsuyu?', a: 'Rotating labour service owed by households to the state.' },
    { id: 'd8-k6', q: 'What did Cortés claim Motecuhzoma said, in his Second Letter (1520)?', a: 'That the Mexica descended from newcomers and accepted Charles V as their "natural lord" — a claim that served Cortés\'s legal needs.' },
    { id: 'd8-k7', q: 'Who produced Book 12 of the Florentine Codex, and when?', a: 'Nahua elders and scholars of Tlatelolco working with the Franciscan Bernardino de Sahagún, c. 1555–77.' },
    { id: 'd8-k8', q: 'Why do Restall and Townsend reject the "Cortés as Quetzalcoatl" story?', a: 'No source from 1519–21 mentions it; it appears in post-conquest accounts written decades later.' },
    { id: 'd8-k9', q: 'When did Tenochtitlan fall?', a: 'On 13 August 1521, when Cuauhtemoc was captured after a siege of about three months.' },
    { id: 'd8-k10', q: 'How many voyages did Zheng He lead, and between which years?', a: 'Seven, between 1405 and 1433.' },
    { id: 'd8-k11', q: 'Who built Great Zimbabwe?', a: 'Ancestors of the Shona-speaking peoples, c. 1100–1450; theories of outside builders were colonial myths.' },
    { id: 'd8-k12', q: 'When did Constantinople fall to the Ottomans, and to whom?', a: 'On 29 May 1453, to Sultan Mehmed II.' },
  ],

  curiosities: [
    { id: 'q8-nan-madol', title: 'A city of basalt islets', text: 'Off Pohnpei in Micronesia lie the ruins of Nan Madol: nearly a hundred artificial islets walled with stacked basalt columns. Coral dates show monumental building under way by c. 1200, perhaps earlier; by local tradition it was the seat of the Saudeleur rulers.' },
    { id: 'q8-vijayanagara', title: 'As large as Rome', text: 'Vijayanagara, capital of a south Indian empire founded c. 1336, was probably one of the largest cities in the world around 1500. Domingo Paes, a Portuguese visitor c. 1520, wrote that what he saw from a hill seemed as large as Rome, and very beautiful.' },
    { id: 'q8-hangul', title: 'An alphabet for everyone', text: 'King Sejong of Joseon completed a new alphabet, now called Hangul, in 1443 and promulgated it in 1446, so that commoners who could not master Chinese characters could write Korean. Its 1446 commentary says the basic consonants picture the speech organs.' },
  ],

  readings: [
    { author: 'Camilla Townsend', title: 'Fifth Sun: A New History of the Aztecs', year: 2019, level: 'start', note: 'The Mexica told through their own annals.' },
    { author: 'Miguel León-Portilla (ed.)', title: 'The Broken Spears: The Aztec Account of the Conquest of Mexico', year: 1962, level: 'start', note: 'The Nahua accounts in English; a landmark of "history from the other side".' },
    { author: 'Charles C. Mann', title: '1491: New Revelations of the Americas Before Columbus', year: 2005, level: 'start', note: 'A journalist\'s lively survey of recent scholarship on the pre-1492 Americas.' },
    { author: 'Matthew Restall', title: 'Seven Myths of the Spanish Conquest', year: 2003, level: 'core', note: 'The essential myth-busting account.' },
    { author: 'Ross Hassig', title: 'Mexico and the Spanish Conquest', year: 1994, level: 'core', note: 'A military historian on Mesoamerican warfare and the alliances that decided the war.' },
    { author: 'Terence N. D\'Altroy', title: 'The Incas', year: 2002, level: 'core', note: 'A standard archaeological and historical synthesis of Tawantinsuyu.' },
    { author: 'James Lockhart', title: 'The Nahuas After the Conquest', year: 1992, level: 'deep', note: 'Nahuatl-language documents and the social history of colonial central Mexico.' },
    { author: 'Peter S. Garlake', title: 'Great Zimbabwe', year: 1973, level: 'deep', note: 'The archaeologist whose work the Rhodesian regime tried to silence.' },
  ],
};
