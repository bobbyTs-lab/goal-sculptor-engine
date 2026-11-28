import type { Age } from '../types';

export const age05: Age = {
  id: 'classical-empires',
  num: 5,
  title: 'Empires of the Classical World',
  subtitle: 'Rome, Han, Maurya and the worlds between',
  span: 'c. 300 BCE – 650 CE',
  focus: { lon: 12.5, lat: 41.9, label: 'Rome' },
  scene: 'mediterranean',
  skill: 'corroboration',

  intro: [
    { who: 'Minerva', text: 'Welcome to an age of empires, Apprentice: Maurya and Gupta India, Han China, Rome, Parthian and Sasanian Iran, the Kushans, Aksum — and, across the ocean, Teotihuacan and the Maya kingdoms.' },
    { who: 'Minerva', text: 'Empires wrote a great deal about themselves. Now there are often several witnesses to one event: an emperor\'s inscription, a rival\'s chronicle, a coin, a skeleton, a layer of ice.' },
    { who: 'Minerva', text: 'Your skill is corroboration: testing one account against others before you trust it.' },
  ],

  lesson: {
    title: 'Corroboration: Many Witnesses',
    lines: [
      { who: 'Minerva', text: 'One witness is a story; independent witnesses who agree are evidence. Corroboration means testing an account against others.' },
      { who: 'Minerva', text: 'First, find everything else that speaks to the same event: other texts, inscriptions, coins, archaeology, scientific data.' },
      { who: 'Minerva', text: 'Second, check independence. Two histories copying the same lost source are one witness, not two.' },
      { who: 'Minerva', text: 'Third, weigh agreement and disagreement. When hostile and friendly witnesses agree, take note. When they differ, ask what each wanted and what each could know.' },
      { who: 'Minerva', text: 'Fourth, treat silence carefully. Lack of corroboration weakens a claim but does not disprove it — unless we would expect a record to exist.' },
      { who: 'Minerva', text: 'Finally, corroborate across kinds of evidence. When an inscription, a rival chronicle and the archaeology point the same way, you stand on firmer ground.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd5-freedwoman',
      name: 'Freedwoman',
      role: 'Imagined echo · Rome · c. 215 CE',
      imagined: true,
      look: { skin: '#a87652', robe: '#8a6a4a', trim: '#7a2a3a', hair: '#2a1a12', hat: 'scarf', prop: 'basket' },
      lines: [
        { text: 'I was born enslaved in a household on the Esquiline. My mistress freed me before a magistrate, and so I became a Roman citizen — though freed people carry the mark of slavery all their lives.' },
        { text: 'Three years ago the emperor Antoninus — Caracalla, people call him — made almost every free person in the empire a citizen. My neighbours from Syria and Egypt are now Romans like me.' },
        { text: 'Many took the emperor\'s family name, Aurelius. The enslaved gained nothing. In this city they are everywhere: in kitchens, workshops, brothels, mines and fields.' },
        { who: 'Minerva', text: 'Enslaved people may have been around one in ten of the empire\'s inhabitants, and more in Roman Italy; estimates vary widely. Many were war captives; others were born into slavery, abandoned as infants or sold.' },
        { who: 'Minerva', text: 'Why did Caracalla act? The senator Cassius Dio, who loathed him, says it was to raise revenue, since only citizens paid certain taxes. A damaged papyrus, probably a copy of the edict, speaks instead of thanks to the gods.' },
      ],
      question: {
        id: 'd5-freedwoman-q',
        prompt: 'Dio says Caracalla extended citizenship to raise taxes; the edict speaks of thanking the gods. How should a historian weigh them?',
        options: [
          { text: 'Ask what a senator who loathed him and an emperor shaping his image each wanted, then test both: motives can combine.', correct: true, feedback: 'Yes. Corroboration is not picking a side. Motives can combine, and each source is evidence of a perspective.' },
          { text: 'Trust the edict: an emperor\'s own words, copied on papyrus at the time, are the surest evidence of why he made the grant.', feedback: 'Official documents present rulers as they wish to be seen. They are evidence of claims, not proof of motives.' },
          { text: 'Trust Dio: a hostile witness who lived through the reign is likely to be right, since citizens paid certain taxes.', feedback: 'Being contemporary helps, but Dio hated Caracalla. A hostile witness is not automatically wrong — or right.' },
          { text: 'Dismiss both: a hostile senator and an emperor\'s own edict are each biased, so neither account can tell us why.', feedback: 'Disagreement is information. It shows two ways the measure was presented and understood.' },
        ],
        explanation: 'When sources conflict, ask what each author wanted and could know, then look for independent tests — tax records, names, later practice.',
        skill: 'corroboration',
      },
      unlocks: ['c5-rome'],
      evidence: [
        { id: 'e5-dio', title: 'Cassius Dio on the edict', kind: 'text', origin: 'Rome · early 3rd century CE', text: 'The senator Cassius Dio says Caracalla made almost all free inhabitants citizens to raise revenue, since only citizens paid certain taxes.', caveat: 'A contemporary who loathed Caracalla: a hostile witness is not automatically wrong, or right.' },
        { id: 'e5-giessen', title: 'A papyrus copy of the edict', kind: 'text', origin: 'Papyrus now in Giessen · copy of an edict of 212 CE', text: 'A damaged papyrus, probably a copy of Caracalla\'s edict, presents the grant of citizenship as thanks to the gods.', caveat: 'Damaged, and the emperor\'s own self-presentation: evidence of a claimed motive, not proof of a real one.' },
      ],
    },
    {
      kind: 'source',
      id: 'd5-ashoka',
      source: {
        title: 'Rock Edict XIII of Ashoka',
        creator: 'Ashoka, Maurya emperor ("Devanampiya Piyadasi")',
        date: 'Mid-3rd century BCE, some years after the Kalinga war (c. 261/260 BCE)',
        origin: 'Inscribed on rock faces across the Maurya empire, for example at Kalsi and Shahbazgarhi',
        kind: 'Rock inscription in Prakrit',
        translation: 'Ven. S. Dhammika, The Edicts of King Asoka (1993)',
        excerpt:
          'Beloved-of-the-Gods, King Piyadasi, conquered the Kalingas eight years after his coronation. One hundred and fifty thousand were deported, one hundred thousand were killed and many more died (from other causes). After the Kalingas had been conquered, Beloved-of-the-Gods came to feel a strong inclination towards the Dhamma, a love for the Dhamma and for instruction in Dhamma. Now Beloved-of-the-Gods feels deep remorse for having conquered the Kalingas. … Even the forest people, who live in Beloved-of-the-Gods\' domain, are entreated and reasoned with to act properly. They are told that despite his remorse Beloved-of-the-Gods has the power to punish them if necessary, so that they should be ashamed of their wrong and not be killed.',
        provenance:
          'Versions survive at several sites; James Prinsep deciphered the Brahmi script in 1837. At Dhauli and Jaugada, inside Kalinga itself, this edict was left out and two "Separate Edicts" were carved instead. A Greek version of parts of it was found at Kandahar in Afghanistan.',
        context:
          'Ashoka (r. c. 268–232 BCE) ruled most of the subcontinent. The edicts call him Devanampiya Piyadasi; his identity with the Ashoka of Buddhist tradition was confirmed when an edict naming "Asoka" was found at Maski in 1915. Kalinga lay on the east coast, in modern Odisha.',
      },
      questions: [
        {
          id: 'd5-ashoka-q1',
          prompt: 'This edict of remorse was not carved at the two sites inside Kalinga. What is the most careful reading?',
          options: [
            { text: 'The message was tailored to its audience: remorse was proclaimed elsewhere, while the conquered were addressed differently.', correct: true, feedback: 'Yes. Comparing versions of the "same" text across sites is a powerful kind of corroboration — it reveals intention.' },
            { text: 'Maurya rule in Kalinga had lapsed, so no officials were there to carve it: the Separate Edicts came from later kings.', feedback: 'The Separate Edicts at Dhauli and Jaugada are Ashoka\'s own and show Maurya rule there. The question is what he chose to say to whom.' },
            { text: 'The Kalinga copies of this edict weathered away over the centuries, as rock inscriptions do, while the Separate Edicts survived.', feedback: 'Other edicts survive at those sites; this one was replaced by different texts. That is a choice, not an accident.' },
            { text: 'It shows that Ashoka felt no remorse for Kalinga: the edict carved far from the conquered was a lie told to distant subjects.', feedback: 'We cannot read his heart. We can see that public remorse was not the message carved for the conquered.' },
          ],
          explanation: 'Corroborate a text against its own variants. Where a ruler said something — and where he did not — is evidence of purpose.',
          skill: 'corroboration',
        },
        {
          id: 'd5-ashoka-q2',
          prompt: 'Later in this edict Ashoka names five Greek kings, including Antiochos, Ptolemy and Antigonos. Why do historians prize this passage?',
          options: [
            { text: 'Greek sources date those kings independently, so the names anchor Ashoka\'s reign to an external chronology.', correct: true, feedback: 'Yes. This is how the edicts are dated to the mid-3rd century BCE: two independent traditions meeting at one point.' },
            { text: 'It shows that Ashoka\'s envoys converted the Greek kings of the west, and many of their subjects, to Buddhism.', feedback: 'It shows only that Ashoka claimed a "conquest by Dhamma" there. No Greek source records any such conversion.' },
            { text: 'It shows that Ashoka wrote to the Hellenistic kings in Greek, as the version found at Kandahar suggests.', feedback: 'The kings are named in Prakrit. Greek versions such as Kandahar\'s were made for Greek-speaking subjects in the north-west.' },
            { text: 'Not as chronology: it matters as diplomacy, showing whom Ashoka knew, for the edicts are dated by their own regnal years.', feedback: 'Regnal years give only internal order. The Greek kings, dated independently, are the key anchor for dating the Maurya edicts.' },
          ],
          explanation: 'The strongest corroboration links independent traditions. One synchronism between Indian inscriptions and Greek chronology outweighs many internal claims.',
          skill: 'corroboration',
        },
        {
          id: 'd5-ashoka-q3',
          prompt: 'Can the figures — 100,000 killed, 150,000 deported — be corroborated?',
          options: [
            { text: 'Not directly: no other source records the war, so the figures are the emperor\'s own, plausible but unverifiable.', correct: true, feedback: 'Yes. Say what the figure is — a royal statement — and neither accept nor dismiss it without evidence.' },
            { text: 'Yes: Greek writers at the Seleucid court, whose sources reached India, report similar figures for the Kalinga war.', feedback: 'No surviving Greek or other source describes the Kalinga war.' },
            { text: 'Not by texts, but excavations at Dhauli, inside Kalinga, have uncovered mass graves on roughly the scale the edict describes.', feedback: 'No such archaeological confirmation exists. Never invent corroboration.' },
            { text: 'No, and an uncorroborated war of that size is likely fictional, invented to dramatise his turn to the Dhamma.', feedback: 'Uncorroborated is not false. Maurya rule in Kalinga is confirmed; only the numbers stand alone.' },
          ],
          explanation: 'Mark the status of every number: corroborated, plausible but single-source, or doubtful. Never let one source\'s figure pass as established fact.',
          skill: 'corroboration',
        },
      ],
      unlocks: ['c5-maurya'],
      evidence: [
        { id: 'e5-edict13', title: 'Rock Edict XIII', kind: 'text', origin: 'Maurya empire, e.g. Kalsi · mid-3rd century BCE', text: 'Ashoka proclaims remorse for conquering Kalinga, where he says 100,000 were killed and 150,000 deported, and names five Greek kings whom Greek sources date independently.', caveat: 'Left out at the two sites inside Kalinga, and no other source records the war or its figures.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd5-archivist',
      name: 'Court archivist',
      role: 'Imagined echo · Luoyang, Han capital · c. 170 CE',
      imagined: true,
      look: { skin: '#d6b08a', robe: '#2e3d5a', trim: '#b33a2a', hair: '#141010', hat: 'cap', prop: 'brush' },
      lines: [
        { text: 'My archive keeps the records of the court. Every historian here bows to the Grand Historian, Sima Qian, who completed his Shiji under Emperor Wu, well over two centuries ago.' },
        { text: 'He was condemned for defending a defeated general. He accepted castration rather than an honourable death, he wrote, so that he could finish the history his father had begun.' },
        { text: 'Four years ago men arrived by sea through Rinan, our far southern frontier, saying they came from Andun, king of Da Qin, the great realm in the far west. They brought ivory, rhinoceros horn and tortoiseshell.' },
        { who: 'Minerva', text: 'This record survives in the Hou Hanshu, compiled by Fan Ye in the 5th century CE from earlier documents. "Andun" is usually read as Marcus Aurelius Antoninus, emperor 161–180, and Da Qin as the Roman empire.' },
        { who: 'Minerva', text: 'No Roman source mentions an embassy to China, and these gifts could be bought in Africa, India or South-East Asia. Many historians think the "envoys" were merchants from the Roman east, presenting themselves as ambassadors.' },
      ],
      question: {
        id: 'd5-archivist-q',
        prompt: 'No Roman source records this "embassy" of 166 CE. What is the best inference?',
        options: [
          { text: 'Contact by sea is real, but an embassy sent by the emperor himself is doubtful: traders posing as envoys fits the evidence best.', correct: true, feedback: 'Yes. Weigh what silence would mean: Roman writers might well have mentioned an embassy to so distant a power.' },
          { text: 'The Chinese record is likely an invention: a real embassy from Rome would surely appear in Roman sources, and it does not.', feedback: 'Silence on one side does not cancel testimony on the other. Indian Ocean trade linking the two worlds is well attested.' },
          { text: 'Marcus Aurelius sent the embassy: the Chinese court named him, Andun, and Roman writers failed to record the mission.', feedback: 'That outruns the evidence. Only one tradition records it, and its gifts point to southern seas, not to Rome.' },
          { text: 'Roman silence carries little weight here, because Romans recorded their wars with distant peoples, not their embassies or trade.', feedback: 'Roman writers did record distant embassies: Augustus boasted of envoys from Indian kings. That is why Roman silence is worth weighing here.' },
        ],
        explanation: 'Silence counts as evidence only if we would expect a record. Ask what each side would have noticed, and why.',
        skill: 'corroboration',
      },
      unlocks: ['c5-han', 'c5-silk'],
      evidence: [
        { id: 'e5-envoys', title: 'Envoys from Da Qin, 166 CE', kind: 'text', origin: 'Hou Hanshu, compiled 5th century CE · records 166 CE', text: 'Men arriving by sea through Rinan said they came from Andun, king of Da Qin (usually read as Marcus Aurelius and Rome), bringing ivory, rhinoceros horn and tortoiseshell.', caveat: 'No Roman source mentions it, and the gifts could be bought in southern seas; many suspect merchants posing as envoys.' },
        { id: 'e5-aksum', title: 'Aksum turns to the cross', kind: 'artefact', origin: 'Aksum, north-east Africa · 4th century CE', text: 'Aksum controlled Red Sea trade through Adulis and minted its own coins. Under King Ezana it adopted Christianity, and his coins replaced the crescent and disc with the cross.', caveat: 'Coins show the symbols a king chose to display, not how far his subjects shared the new faith.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd5-causes',
      challenge: {
        type: 'causes',
        title: 'Why Did the West Break Apart?',
        prompt: 'In the 5th century the western Roman empire fragmented, while the eastern empire survived for another thousand years. Sort each factor: structural, contingent, trigger — or red herring.',
        factors: [
          { text: 'The eastern provinces were richer, more urban and easier to defend, with Constantinople protected by walls and water.', role: 'structural', note: 'A long-term difference in resources and geography that made the east more resilient to the same shocks.' },
          { text: 'The western government depended on taxes from a few rich regions: North Africa, Gaul and Spain.', role: 'structural', note: 'This made the western state fragile: lose a key province, and you lose the money to pay the army.' },
          { text: 'In 376 Gothic refugees fleeing the Huns were admitted across the Danube.', role: 'trigger', note: 'The crossing set off a chain of conflicts that the western state never fully resolved.' },
          { text: 'The emperor Valens and much of his army were killed by the Goths at Adrianople in 378.', role: 'contingent', note: 'A battle that could have gone otherwise; its outcome left an undefeated Gothic army inside the empire.' },
          { text: 'The Vandals captured Carthage in 439, cutting the western court off from African taxes and grain.', role: 'contingent', note: 'A specific, avoidable event whose fiscal consequences for the west were devastating.' },
          { text: 'Lead in water pipes and wine poisoned the Roman elite.', role: 'red-herring', note: 'A 20th-century theory with weak evidence. It also cannot explain why the east, with similar habits, survived.' },
          { text: 'Christianity sapped the empire\'s martial spirit.', role: 'red-herring', note: 'Gibbon argued something like this, but the east was at least as Christian and survived. It cannot explain the difference.' },
          { text: 'The Justinianic Plague emptied the western provinces.', role: 'red-herring', note: 'Wrong century: the plague struck from 541, after the western empire had already fragmented — though it shaped what came next.' },
        ],
        explanation:
          'Good causal arguments explain a difference. A factor shared by east and west cannot by itself explain why only the west broke apart.',
        skill: 'causation',
      },
      unlocks: ['c5-fall'],
      evidence: [
        { id: 'e5-east', title: 'Why the east survived', kind: 'scholarship', origin: 'Eastern Roman empire · 5th century CE to 1453', text: 'The eastern provinces were richer, more urban and easier to defend, with Constantinople behind walls and water. At least as Christian as the west, the eastern empire endured until 1453.', caveat: 'A structural contrast explains resilience; it cannot by itself say which events broke the west.' },
        { id: 'e5-blows', title: 'Adrianople and Carthage', kind: 'scholarship', origin: 'Adrianople and Carthage · 378 and 439 CE', text: 'Goths admitted across the Danube in 376 killed the emperor Valens and much of his army at Adrianople in 378. In 439 the Vandals took Carthage, cutting the west off from African taxes and grain.', caveat: 'Contingent events that could have gone otherwise: they show how the west broke, not that its fall was inevitable.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd5-tikal',
      name: 'Scribe',
      role: 'Imagined echo · Tikal, Maya lowlands · c. 450 CE',
      imagined: true,
      look: { skin: '#8a5a36', robe: '#e8dcc0', trim: '#2f7f6f', hair: '#141010', hat: 'feather', prop: 'brush' },
      lines: [
        { text: 'I paint and carve the words of my lords. Our monuments count the days from the beginning of this world, so that every deed has its exact place in time.' },
        { text: 'Our king\'s new stela tells how, in the year you would call 378, a lord named Sihyaj K\'ahk\' arrived from the west — and on that same day the old king of Tikal died.' },
        { text: 'Soon a new line ruled here, descended from a western lord whose name glyph shows an owl with a spear-thrower.' },
        { who: 'Minerva', text: 'Stela 31 was dedicated in 445 CE, two generations later, by a king descended from the newcomers. Monuments at other Maya cities, such as Uaxactun, also record Sihyaj K\'ahk\' and the year 378.' },
        { who: 'Minerva', text: 'Archaeology adds Teotihuacan-style objects and buildings and green obsidian from central Mexico. Yet almost all the texts are Maya. Teotihuacan\'s own writing is barely understood — even its name is a later Nahuatl one.' },
      ],
      question: {
        id: 'd5-tikal-q',
        prompt: 'Maya texts at several cities and Teotihuacan-style finds point the same way. What does this corroboration establish?',
        options: [
          { text: 'That a Teotihuacan-linked intervention in 378 changed Tikal\'s dynasty, but not whether by conquest, alliance or both.', correct: true, feedback: 'Yes. Agreement among sources confirms what they share. It cannot settle what none of them says.' },
          { text: 'That Teotihuacan conquered the Maya lowlands in 378, and went on ruling Tikal, Uaxactun and their neighbours from central Mexico.', feedback: 'Too broad. The evidence concerns particular cities and decades; Maya kingdoms remained independent players.' },
          { text: 'Very little, since every inscription was carved by Maya scribes two generations later and probably shares a single viewpoint.', feedback: 'Texts from different cities and decades, plus independent archaeology, are not a single witness. A shared viewpoint is a limit, not a nullity.' },
          { text: 'That the arrival of 378 was invented by Tikal\'s new kings, descended from the newcomers, to give their line a foreign origin.', feedback: 'Nothing suggests invention: Uaxactun records it too, and archaeology backs it. The descendants\' bias is to be weighed, not proof of fiction.' },
        ],
        explanation: 'Corroboration confirms the overlap between witnesses. Note what all your sources share — including their point of view — before claiming more.',
        skill: 'corroboration',
      },
      unlocks: ['c5-americas'],
      evidence: [
        { id: 'e5-stela31', title: 'Stela 31 and its witnesses', kind: 'text', origin: 'Tikal, Maya lowlands · dedicated 445 CE', text: 'Records that in 378 Sihyaj K\'ahk\' arrived from the west and Tikal\'s king died that day. Monuments at Uaxactun also record him, and Teotihuacan-style objects and green obsidian back the story.', caveat: 'Carved two generations later by a descendant of the newcomers; nearly all the texts are Maya, so Teotihuacan\'s view is missing.' },
        { id: 'e5-maya', title: 'Classic Maya kingdoms', kind: 'site', origin: 'Maya lowlands · c. 250–900 CE', text: 'Kingdoms such as Tikal, Calakmul, Copán and Palenque raised dated monuments recording wars and alliances, in a script largely deciphered between the 1950s and the 1990s.', caveat: 'Royal monuments record what kings wished remembered; their claims must be checked across rival cities.' },
      ],
    },
    {
      kind: 'source',
      id: 'd5-calgacus',
      source: {
        title: 'The speech of Calgacus, from the Agricola',
        creator: 'Tacitus, Roman senator and historian',
        date: 'Written c. 98 CE, describing events of 83 or 84 CE',
        origin: 'Rome',
        kind: 'Speech within a biography',
        translation: 'Alfred John Church & William Jackson Brodribb (1877)',
        excerpt:
          'Robbers of the world, having by their universal plunder exhausted the land, they rifle the deep. If the enemy be rich, they are rapacious; if he be poor, they lust for dominion; neither the east nor the west has been able to satisfy them. Alone among men they covet with equal eagerness poverty and riches. To robbery, slaughter, plunder, they give the lying name of empire; they make a solitude and call it peace.',
        provenance:
          'The Agricola reached the Renaissance through a single medieval manuscript tradition. The battle it describes, at Mons Graupius in northern Scotland, has never been securely located.',
        context:
          'Tacitus wrote this life of his father-in-law Agricola, governor of Britain, soon after the death of the emperor Domitian. He gives the Caledonian leader Calgacus, known from no other source, a speech before the battle. Ancient historians routinely composed such speeches.',
      },
      questions: [
        {
          id: 'd5-calgacus-q1',
          prompt: 'Is there any independent evidence that Calgacus gave this speech?',
          options: [
            { text: 'No. Calgacus is known only from Tacitus, and the speech, in Roman rhetorical style, is Tacitus\'s own composition.', correct: true, feedback: 'Yes. The speech is evidence of what a Roman could imagine an enemy saying — not of a Caledonian\'s words.' },
            { text: 'Yes: an inscription from a Roman fort names Calgacus, the Caledonian leader, and records his words before the battle.', feedback: 'No Caledonian writing of this period survives, and no inscription mentions Calgacus.' },
            { text: 'Yes: Agricola heard it reported by prisoners and passed it to Tacitus, his son-in-law, who preserved it.', feedback: 'Nothing suggests this. Even if a speech was made, no one in the Roman army could have recorded it word for word.' },
            { text: 'No need: ancient historians always reported speeches accurately, as their readers expected, so Tacitus is his own witness.', feedback: 'Ancient readers knew historians composed speeches, and judged them by plausibility and art, not as transcripts.' },
          ],
          explanation: 'Before asking whether a source agrees with others, ask whether there are any others. An uncorroborated speech tells you about its author.',
          skill: 'corroboration',
        },
        {
          id: 'd5-calgacus-q2',
          prompt: 'Why might a Roman senator put so fierce an indictment of empire into an enemy\'s mouth?',
          options: [
            { text: 'To dramatise the stakes, display his own art, and criticise Roman power and Domitian from a safe distance.', correct: true, feedback: 'Yes. Tacitus was critical of imperial autocracy; an enemy\'s voice let him say hard things while praising Agricola.' },
            { text: 'Because he backed the Britons\' struggle for national independence, and wanted Rome, under Domitian, to leave the island.', feedback: 'Anachronism: national independence is not his frame. The biography celebrates Agricola\'s conquests.' },
            { text: 'Because he had interviewed Calgacus, a captive at Rome after the battle, and was recording the chieftain\'s own views.', feedback: 'There is no evidence of this. Calgacus vanishes from the record after the battle.' },
            { text: 'To mislead readers into thinking that the Caledonians, not Agricola, won the battle at Mons Graupius.', feedback: 'Tacitus reports a Roman victory. The speech heightens the drama; it does not change the outcome.' },
          ],
          explanation: 'An invented speech is still evidence — of its author\'s purposes and his audience\'s expectations.',
          skill: 'sourcing',
        },
        {
          id: 'd5-calgacus-q3',
          prompt: 'Ashoka condemns his own conquest; Tacitus condemns Rome through an enemy\'s voice. What does reading them together teach?',
          options: [
            { text: 'That empires could voice doubt about conquest for their own ends; the conquered speak in neither text.', correct: true, feedback: 'Yes. Ashoka still warns the forest peoples; Tacitus still celebrates Agricola. The words of the conquered do not survive.' },
            { text: 'That both empires renounced conquest once their critics were heard; each text marks the end of its wars.', feedback: 'Both texts exist because of violent conquest; they reflect on it, they do not deny it. Ashoka still warns the forest people.' },
            { text: 'That Tacitus knew of Ashoka\'s edicts, perhaps through the Greek versions carved at Kandahar in the north-west.', feedback: 'There is no evidence of any such contact. Comparison is the historian\'s tool, not a claim of influence.' },
            { text: 'That critiques of empire from within are sincere, and so are the best guide to how the conquered felt.', feedback: 'Sincerity is hard to test. Both texts also served their authors — legitimating Dhamma rule, honouring Agricola.' },
          ],
          explanation: 'Corroboration also means comparing perspectives. Ask whose voice is present — and whose is missing from every source.',
          skill: 'perspective',
        },
      ],
      evidence: [
        { id: 'e5-calgacus', title: 'The speech of Calgacus', kind: 'text', origin: 'Tacitus, Rome · written c. 98 CE', text: 'A Caledonian leader denounces Rome before battle: "they make a solitude and call it peace." The words were composed by a Roman senator for an enemy.', caveat: 'Calgacus appears in no other source; the speech shows a Roman\'s view of empire, not a Caledonian\'s.' },
      ],
    },
    {
      kind: 'seminar',
      id: 'd5-seminar',
      title: 'Who Ruled Teotihuacan?',
      region: 'Mesoamerica',
      question: 'Was Teotihuacan ruled by kings, by a council of co-rulers, or by a mix of the two that changed over time?',
      briefing: [
        'Teotihuacan housed perhaps 100,000 people (estimates vary) in some 2,300 apartment compounds, and its builders raised vast pyramids. Yet no royal tomb has been securely identified, its murals and sculpture show no portraits of named rulers, and its own signs are barely read. Maya cities, which carved their kings everywhere, make the silence stark.',
        'Esther Pasztory (1997) read the anonymous art as a deliberate image of an integrated community. Linda Manzanilla, who excavated the Xalla palace compound, argues for co-rulers: perhaps four lords drawn from four districts of the city. Annabeth Headrick (2007) argues for real kings, allied with military orders against the heads of powerful lineages, who appear in art only through the insignia of office.',
        'At the building of the Feathered Serpent Pyramid (c. 150–250 CE), more than a hundred people were sacrificed, many dressed as warriors and probably in the city\'s own service. About a century later its façade was buried behind a new platform. A tunnel beneath the pyramid, explored since 2003, has yielded rich offerings but no royal tomb.',
      ],
      scholars: [
        { name: 'Esther Pasztory', work: 'Teotihuacan: An Experiment in Living', year: 1997, position: 'An art historian\'s reading: the city\'s art refrained from glorifying rulers and projected an orderly, integrated community, a deliberately collective ideology.' },
        { name: 'Annabeth Headrick', work: 'The Teotihuacan Trinity: The Sociopolitical Structure of an Ancient Mesoamerican City', year: 2007, position: 'Powerful kings existed but were shown only through the insignia of their office. They allied with military orders to hold their own against the heads of kin-based groups.' },
        { name: 'Linda R. Manzanilla', work: '"Cooperation and tensions in multiethnic corporate societies using Teotihuacan, Central Mexico, as a case study", PNAS 112', year: 2015, position: 'A corporate society governed by co-rulers, perhaps four lords from the four districts. Competing neighbourhood elites in between bred tensions that set the stage for the city\'s collapse.' },
        { name: 'George L. Cowgill', work: 'Ancient Teotihuacan: Early Urbanism in Central Mexico', year: 2015, position: 'A cautious synthesis: the vast early monuments point to powerful rulers, but government may have become more collective later, with real limits on rulers\' power.' },
      ],
      questions: [
        {
          id: 'd5-seminar-q1',
          prompt: 'Why can archaeologists not name Teotihuacan\'s rulers, as Maya inscriptions let them name Tikal\'s?',
          options: [
            { text: 'A royal tomb has yet to be securely identified, no portrait names a ruler and the city\'s own signs are barely understood.', correct: true, feedback: 'Yes. Three silences combine: no securely identified royal burial, no named portraits, and a sign system that is barely understood.' },
            { text: 'A royal tomb was identified in the tunnel beneath the Feathered Serpent Pyramid, but its signs are barely read.', feedback: 'No. No royal tomb has been securely identified; the tunnel under the Feathered Serpent Pyramid yielded offerings, not a king.' },
            { text: 'Its palace compounds lie under the modern town, so the residences of its elite have not yet been excavated.', feedback: 'No. Palace compounds such as Xalla have been excavated, and they are central to Manzanilla\'s case for co-rulers.' },
            { text: 'No rulers existed to be named: the apartment compounds and the anonymous art show a city of equals without an elite.', feedback: 'Too far. Palaces, mass sacrifice and rich offerings show a powerful elite. Anonymous art is not evidence of equality.' },
          ],
          explanation: 'An absence of evidence must be explained before it can be used. Ask what you would expect to find, and whether it would have survived.',
          skill: 'evidence',
        },
        {
          id: 'd5-seminar-q2',
          prompt: 'Manzanilla and Headrick face the same faceless art. How do their readings of it differ?',
          options: [
            { text: 'Manzanilla sees a council of co-rulers; Headrick, real kings depicted only through the insignia of office.', correct: true, feedback: 'Yes. One absence supports opposite readings: collective rule made visible as anonymity, or kingship deliberately depersonalised.' },
            { text: 'Headrick sees a council of four co-rulers; Manzanilla, a single dynasty allied with the city\'s military orders.', feedback: 'Reversed. Manzanilla argues for co-rulers drawn from the city\'s districts; Headrick for kings allied with military orders.' },
            { text: 'Both see powerful kings shown only by the insignia of office; they differ over whether those kings came from Oaxaca.', feedback: 'No. Neither argues for a foreign dynasty, and Manzanilla argues for co-rulers, not kings.' },
            { text: 'Manzanilla sees priests ruling without lords; Headrick sees heads of kin-based lineages ruling against military orders.', feedback: 'No. Manzanilla\'s co-rulers were lords, not a priesthood, and Headrick argues that powerful kings existed.' },
          ],
          explanation: 'When one absence supports opposite theories, it cannot decide between them. Look for evidence that one theory predicts and the other does not.',
          skill: 'argument',
        },
        {
          id: 'd5-seminar-q3',
          prompt: 'What does the Feathered Serpent Pyramid contribute, on a cautious reading such as Cowgill\'s?',
          options: [
            { text: 'Mass sacrifice at its building suggests strong early rulers, and burying its façade later may mark a change of regime.', correct: true, feedback: 'Yes. Cowgill sees powerful early rulers and perhaps more collective government later. The façade\'s burial may also have been a ritual act.' },
            { text: 'A royal tomb in the tunnel beneath it named an early king, and the find has largely settled the debate in favour of kings.', feedback: 'No. The tunnel, explored since 2003, yielded rich offerings but no royal tomb. The question remains open.' },
            { text: 'Its victims were foreign captives, so it shows a conquest state ruled by its generals rather than by kings or a council.', feedback: 'No. Many were dressed as warriors, probably in the city\'s own service. Their deaths point to a strong central authority.' },
            { text: 'Thousands of citizens built it together, which shows a city governed collectively by a council of co-rulers from its founding.', feedback: 'Collective labour shows organisation, not who gave the orders. The sacrifices point rather to powerful early rulers.' },
          ],
          explanation: 'One monument can witness a change of regime, but read it with care: a single act, such as burying a façade, can carry more than one meaning.',
          skill: 'evidence',
        },
      ],
      synthesis: [
        'Most specialists agree that Teotihuacan had a powerful state, able to plan a city, raise vast pyramids and stage mass sacrifice. What remains open is its form. Many, with Cowgill, suspect strong early rulers and more collective government later; Manzanilla argues for co-rulers, Headrick for kings who chose anonymity.',
        'The debate turns on how to read an absence. No tomb and no portrait may mean no kings, kings who chose not to be portrayed, or tombs not yet found. Maya texts at Tikal name a lord, Spearthrower Owl, whom David Stuart reads as a ruler of Teotihuacan: if so, the city had a named king, seen through foreign eyes. That reading is still debated.',
      ],
      evidence: [
        { id: 'e5-feathered-serpent', title: 'The Feathered Serpent Pyramid', kind: 'site', origin: 'Teotihuacan, Basin of Mexico · c. 150–250 CE', text: 'More than a hundred people, many dressed as warriors, were sacrificed at its building. About a century later its façade was buried behind a new platform; a tunnel beneath, explored since 2003, has found no royal tomb.', caveat: 'Burying the façade may mark a change of regime or a respectful ritual act; a royal tomb may yet be found, or may have been emptied in antiquity.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd5-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining a universal history',
        prompt: 'An old universal history testifies about the classical empires. Press each statement, then present the evidence that breaks it. Some statements hold up.',
        witness: 'An old universal history (imagined composite of 18th- and 19th-century views)',
        witnessLook: { skin: '#f0d4b4', robe: '#3a2228', trim: '#d0b060', hair: '#b0b0b0', hat: 'none', prop: 'book', elder: true },
        statements: [
          {
            text: 'Tacitus preserves the very words that the Caledonian leader Calgacus spoke before his battle with Rome.',
            contradicts: ['e5-calgacus'],
            press: 'A claim about a speech. Is there any other witness that Calgacus said these words, or even that he lived?',
            reveal: 'Calgacus appears in no other source. Tacitus, a Roman senator, composed the speech for an enemy, as ancient historians routinely did: it shows a Roman\'s view of empire, not a Caledonian\'s words.',
          },
          {
            text: 'In 212 CE Caracalla made almost all the free inhabitants of the empire Roman citizens.',
            press: 'This holds, and it is corroborated: a hostile senator, Cassius Dio, and a papyrus that probably copies the edict agree on what was done. Where they part is why.',
          },
          {
            text: 'He did it purely to raise taxes, and no surviving source gives any other motive.',
            contradicts: ['e5-giessen'],
            press: 'Two claims: a motive, and a silence. Is the silence real? Look for another witness to the edict.',
            reveal: 'A damaged papyrus, probably a copy of the edict, presents the grant as thanks to the gods. That is the emperor\'s claimed motive, not proof of his real one, but the silence is broken, and motives can combine.',
          },
          {
            text: 'Ashoka proclaimed his remorse for Kalinga across his whole empire, even to the conquered Kalingas.',
            contradicts: ['e5-edict13'],
            press: 'Corroborate the text against its own copies. Was the same message carved everywhere?',
            reveal: 'At the two sites inside Kalinga itself, Edict XIII was left out and two Separate Edicts were carved instead. Remorse was proclaimed elsewhere; the conquered were addressed differently.',
          },
          {
            text: 'Chinese records prove that in 166 CE the emperor Marcus Aurelius sent ambassadors to China.',
            contradicts: ['e5-envoys'],
            press: 'One tradition records it. Would we expect Roman writers to mention an embassy to so distant a power? And where do the gifts point?',
            reveal: 'Only the Hou Hanshu, compiled in the 5th century, records the visit. No Roman source mentions it, and ivory, rhinoceros horn and tortoiseshell could be bought in southern seas. Many suspect merchants posing as envoys.',
          },
          {
            text: 'The western empire\'s end was violent: an emperor died in battle at Adrianople, and the Vandals took Carthage.',
            press: 'This holds: Valens and much of his army were killed by the Goths in 378, and the loss of Carthage in 439 cut the west off from African taxes and grain. An old history can be right about events and still wrong about their meaning.',
          },
          {
            text: 'When Rome fell in 476, the light of civilisation went out across the world.',
            contradicts: ['e5-east', 'e5-maya'],
            press: '"Across the world" is a large claim. Which worlds, Roman and otherwise, carried on after 476?',
            reveal: 'The eastern Roman empire endured until 1453, and Classic Maya kingdoms such as Tikal and Copán kept raising dated monuments until about 900. 476 marks a western change, not a global one.',
          },
        ],
        explanation: 'An old history is one witness among many. Test each claim against others — copies, rival records, silences, archaeology — and where independent witnesses agree, let even an old account stand.',
        skill: 'corroboration',
      },
    },
    {
      kind: 'debate',
      id: 'd5-gate',
      title: 'Did Rome Fall?',
      question: 'Did the western Roman empire "fall" in catastrophe — or transform into something new?',
      briefing: [
        'Edward Gibbon\'s Decline and Fall (1776–1788) told of "the triumph of barbarism and religion". For Henri Pirenne, writing in the 1920s and 1930s, the decisive break came later, when the Arab conquests divided the Mediterranean in the 7th century.',
        'From 1971 Peter Brown made "Late Antiquity" a field of its own: an age of religious creativity and transformation, not just decay. Walter Goffart (1980) argued that barbarian groups were accommodated through Roman tax arrangements rather than mass seizures of land.',
        'In 2005 Bryan Ward-Perkins answered with archaeology: pottery, roof tiles, coins — even cattle — became scarcer or smaller in the post-Roman west, a real fall in living standards. Guy Halsall (2007) stressed Roman politics in the making of the barbarian kingdoms.',
        'Kyle Harper (2017) added climate and pathogens: the Antonine and Justinianic plagues, and the cold decades after 536 CE.',
      ],
      scholars: [
        { name: 'Edward Gibbon', work: 'The History of the Decline and Fall of the Roman Empire', year: 1776, position: 'A long decline from 2nd-century prosperity, driven by lost civic virtue, imperial despotism, Christianity and barbarian pressure.' },
        { name: 'Peter Brown', work: 'The World of Late Antiquity, AD 150–750', year: 1971, position: 'Transformation, not fall: a vibrant late antique world of new religious and cultural forms stretching from the Atlantic to Iran.' },
        { name: 'Walter Goffart', work: 'Barbarians and Romans, A.D. 418–584: The Techniques of Accommodation', year: 1980, position: 'Barbarian groups were settled through Roman administrative and fiscal arrangements; the transition was more negotiated than catastrophic.' },
        { name: 'Bryan Ward-Perkins', work: 'The Fall of Rome and the End of Civilization', year: 2005, position: 'Archaeology shows a dramatic collapse of economic complexity and living standards in the 5th- and 6th-century west; the fall was violent and real.' },
        { name: 'Kyle Harper', work: 'The Fate of Rome: Climate, Disease, and the End of an Empire', year: 2017, position: 'Pandemics and climate change, interacting with imperial systems, were central forces in Rome\'s long unravelling.' },
      ],
      questions: [
        {
          id: 'd5-gate-q1',
          prompt: 'Brown and Ward-Perkins study overlapping centuries and reach different verdicts. What mainly explains this?',
          options: [
            { text: 'They weigh different evidence: Brown religion and culture, Ward-Perkins the economy, measured in its material remains.', correct: true, feedback: 'Yes. Choice of evidence frames the question. Both can be partly right because they measure different things.' },
            { text: 'Brown wrote before the archaeology of pottery, roof tiles and coins had anything useful to say about late antiquity.', feedback: 'Both are evidence-based, and archaeology of the period was well established. They disagree about which evidence matters most.' },
            { text: 'Brown studied only the eastern empire and Iran, which flourished, while Ward-Perkins studied the west, where living standards fell.', feedback: 'Both treat the west; Brown\'s canvas also takes in the eastern empire and Iran.' },
            { text: 'Newer excavations, of pottery and roof tiles, have shown Brown to be wrong, and he is read today as a historical curiosity.', feedback: 'Archaeology strengthened the case for economic decline, but it does not refute cultural vitality. The views overlap.' },
          ],
          explanation: 'When good historians disagree, look at what each is measuring. Corroborate across kinds of evidence, not only within one.',
          skill: 'corroboration',
        },
        {
          id: 'd5-gate-q2',
          prompt: 'Why did "transformation" language spread in the 1990s, and why did Ward-Perkins push back?',
          options: [
            { text: 'It reflected historians\' turn to continuity and culture, which he argued hid a reluctance to describe violence and material loss.', correct: true, feedback: 'Yes. He also suggested that the "transformation" framing suited the politics of 1990s European integration. Interpretations have contexts.' },
            { text: 'New tax documents, found by Goffart, revealed peaceful settlements, and he argued that they had been misdated.', feedback: 'No such documents appeared: Goffart reread known texts. The change was mainly one of emphasis and framing, and Ward-Perkins answered with archaeology.' },
            { text: 'Historians, having forgotten Gibbon, wanted a new story, and Ward-Perkins hoped to restore his religious explanation of the fall.', feedback: 'Gibbon remained widely read, and Ward-Perkins argued from archaeology, not from Christianity. The newer framing argued against Gibbon.' },
            { text: 'Historians had not yet used archaeology, so his evidence of pottery, roof tiles and coins was new to the debate.', feedback: 'They used it, but Ward-Perkins argued its economic implications had been under-weighted.' },
          ],
          explanation: 'Interpretive vocabularies have contexts. Ask what a framing lets historians see — and what it makes harder to say.',
          skill: 'historiography',
        },
        {
          id: 'd5-gate-q3',
          prompt: 'Harper adds climate and disease. What should a careful historian do with such scientific evidence?',
          options: [
            { text: 'Integrate it with texts and archaeology, and test its scale and timing, since the Justinianic Plague\'s toll is contested.', correct: true, feedback: 'Yes. Science is powerful corroboration, but it needs source criticism too. In 2019 Lee Mordechai and Merle Eisenberg contested the plague\'s scale.' },
            { text: 'Accept it as decisive: ice cores and ancient DNA, unlike texts written by elites, are objective witnesses to the past.', feedback: 'Scientific data also need interpretation: dating, sampling and scale can all be contested.' },
            { text: 'Set it aside, because historians should judge the past by written sources and leave the data to scientists.', feedback: 'Ancient DNA confirmed that Yersinia pestis caused the Justinianic Plague. Ignoring such evidence would be a choice, not a method.' },
            { text: 'Let it largely replace political explanations, since the Antonine and Justinianic plagues and the cold decades would break any empire.', feedback: 'Environmental shocks interacted with institutions. Harper himself frames them that way.' },
          ],
          explanation: 'New kinds of evidence join the conversation as further witnesses. Corroborate them — and source them too.',
          skill: 'corroboration',
        },
      ],
      duel: [
        {
          scholar: 'Edward Gibbon',
          claim: 'Christianity sapped the empire\'s martial spirit and helped bring on its fall.',
          mode: 'rebut',
          accept: ['e5-east'],
          win: 'The eastern empire was at least as Christian as the west, yet it endured until 1453. A factor shared by east and west cannot by itself explain why only the west broke apart.',
          miss: 'Compare the half of the empire that survived.',
        },
        {
          scholar: 'Peter Brown',
          claim: 'Late antiquity was an age of religious creativity, as peoples and rulers took up new faiths, not just an age of decay.',
          mode: 'support',
          accept: ['e5-aksum'],
          win: 'In the 4th century Aksum, a Red Sea trading power, adopted Christianity under Ezana and put the cross on its coins. New religious worlds were taking shape well beyond Rome.',
          miss: 'Find a society taking up a new faith in these centuries.',
        },
        {
          scholar: 'Bryan Ward-Perkins',
          claim: 'The end of the western empire was violent and real: a fall, not a gentle transformation.',
          mode: 'support',
          accept: ['e5-blows'],
          win: 'An emperor and much of his army died at Adrianople, and the Vandal capture of Carthage cut the western court off from its African taxes and grain. These were violent blows with real costs.',
          miss: 'Which evidence shows force and loss in the western empire\'s last century?',
        },
        {
          scholar: 'A sceptic',
          claim: 'The fall of Rome in 476 was a turning point for the whole world.',
          mode: 'rebut',
          accept: ['e5-east', 'e5-maya'],
          win: 'The eastern Roman empire endured until 1453, and Classic Maya kingdoms went on raising dated monuments until about 900. 476 is a western date, not a global one.',
          miss: 'Look for worlds, Roman and otherwise, that carried on long after 476.',
        },
      ],
      synthesis: [
        'Most historians now hold that the western empire\'s political structure did break apart in the 5th century, with real violence and, in many regions, steep material decline — while Roman law, Latin, Christianity and much else continued and changed.',
        '"Fall" and "transformation" describe different things, measured by different evidence. The eastern empire, Sasanian Iran and the wider late antique world are reminders that 476 is a western date, not a global one.',
      ],
      unlocks: ['c5-plague'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have weighed emperors against rivals, inscriptions against chronicles, and texts against bones, ice and tree rings. No witness was enough on its own.' },
    { who: 'Minerva', text: 'Next, a new faith rises in Arabia, and within a century its caliphs rule from Spain to Central Asia. In Baghdad, scholars will gather the world\'s books — and argue over every word.' },
  ],

  codex: [
    {
      id: 'c5-rome',
      title: 'Rome: Citizens and Slaves',
      body: [
        'Rome grew from a city-state into an empire around the Mediterranean, ruled by emperors from Augustus (27 BCE). By the 2nd century CE it held perhaps 60–75 million people, though estimates vary.',
        'Citizenship spread in stages, culminating in Caracalla\'s edict of 212 CE (the Constitutio Antoniniana), which made almost all free inhabitants citizens. Cassius Dio claimed a fiscal motive; a papyrus now in Giessen preserves part of what is probably the edict itself.',
        'Slavery was everywhere: in households, farms, mines and workshops. Enslaved people may have made up around a tenth of the empire\'s population and more in Italy, though estimates are uncertain. War captives, children of enslaved mothers, abandoned infants and trafficked people fed the system.',
        'Slaves freed by citizens could become citizens, and some prospered. But manumission did not undo the violence of enslavement, and the revolt led by Spartacus (73–71 BCE) ended in mass crucifixion along the Appian Way.',
      ],
    },
    {
      id: 'c5-maurya',
      title: 'Maurya and Gupta India',
      body: [
        'Chandragupta Maurya (r. c. 321–297 BCE) built an empire across northern India. His grandson Ashoka (r. c. 268–232 BCE) extended it and then, after the Kalinga war, proclaimed a policy of Dhamma — moral conduct, tolerance and non-violence — on rocks and pillars.',
        'The edicts became readable again only after James Prinsep deciphered Brahmi in 1837, and "Piyadasi" was securely identified with Ashoka only after the Maski find of 1915. The Greek envoy Megasthenes\' account of Maurya India survives only in fragments quoted by later writers.',
        'The Gupta dynasty (c. 320–550 CE) ruled much of northern India. Its era saw Kalidasa\'s Sanskrit plays and Aryabhata\'s astronomy (499 CE). Calling it a "golden age" owes much to colonial-era and nationalist historians, and is debated.',
      ],
    },
    {
      id: 'c5-han',
      title: 'Han China and the Grand Historian',
      body: [
        'The Han dynasty (206 BCE–220 CE, with an interruption in 9–23 CE) consolidated the unified empire founded by Qin. Its census of 2 CE counted almost 58 million people.',
        'Sima Qian (c. 145–c. 86 BCE) completed the Shiji (Records of the Grand Historian) in 130 chapters, from legendary sages to his own day. Its blend of annals, tables, treatises and biographies became the model for later dynastic histories.',
        'His Letter to Ren An explains why he accepted castration rather than death after defending the general Li Ling: to finish his work. Later histories — Ban Gu\'s Han shu, Fan Ye\'s Hou Hanshu — built on his model and his records.',
        'Oracle bones excavated since 1899 corroborated much of Sima Qian\'s Shang king list, compiled a thousand years after the Shang. Excavated Qin and Han legal texts, such as the Shuihudi bamboo slips found in 1975, now let historians test the histories against documents.',
      ],
    },
    {
      id: 'c5-silk',
      title: 'Silk Roads, Sea Lanes and the Empires Between',
      body: [
        'The phrase "Silk Road" (Seidenstraße) was coined by the German geographer Ferdinand von Richthofen in 1877. It names networks, not a road: overland and maritime routes carrying silk, but also horses, glass, spices, metals, religions — and diseases.',
        'The Parthians (c. 247 BCE–224 CE) and then the Sasanians (224–651 CE) ruled Iran and Mesopotamia as Rome\'s great rivals; in 260 the Sasanian king Shapur I captured the emperor Valerian and proclaimed it in a trilingual inscription. The Kushans (1st–3rd centuries CE) ruled from Bactria into northern India and patronised Buddhism.',
        'Sea lanes timed to the monsoon linked Egypt, Arabia, East Africa, India and South-East Asia. Aksum, in north-east Africa, controlled Red Sea trade through the port of Adulis, exported ivory, minted its own coins and, under King Ezana in the 4th century, adopted Christianity. Roman coins in southern India attest the same trade.',
        'Chinese sources knew Da Qin, the great western realm, mostly at second hand: in 97 CE the Han envoy Gan Ying set out towards it but turned back. The "embassy" of 166 CE, recorded only in the Hou Hanshu, remains uncorroborated.',
      ],
    },
    {
      id: 'c5-americas',
      title: 'Teotihuacan and the Classic Maya',
      body: [
        'Teotihuacan, in the Basin of Mexico, was among the largest cities in the world in the first half of the first millennium CE, with perhaps 100,000 inhabitants (estimates vary) living in apartment compounds, some in neighbourhoods of migrants from Oaxaca and the Gulf coast.',
        'Its Pyramids of the Sun and Moon flank the avenue later called the Street of the Dead. Its own name is unknown: "Teotihuacan" is Nahuatl, given by the Mexica centuries after its central precinct burned in the 6th century.',
        'In the Maya lowlands, Classic kingdoms (c. 250–900 CE) such as Tikal, Calakmul, Copán and Palenque raised dated monuments in a script combining word signs and syllables, largely deciphered between the 1950s and the 1990s.',
        'Maya inscriptions record wars, alliances and the arrival of Teotihuacan-linked lords at Tikal in 378 CE. Read alongside archaeology, they let historians corroborate dynastic claims across rival cities.',
      ],
    },
    {
      id: 'c5-plague',
      title: 'Plagues, Volcanoes and the Year 536',
      body: [
        'The Antonine Plague, from 165 CE, was probably smallpox, judging from the physician Galen\'s descriptions. Its death toll is fiercely debated: estimates range from a few per cent to a quarter or more of the empire\'s population.',
        'The Justinianic Plague reached Constantinople in 542 CE and recurred until around 750. Ancient DNA from burials has confirmed its cause as Yersinia pestis, the bacterium of bubonic plague. How many died, and with what consequences, is contested.',
        'In 536 CE writers from Constantinople to Italy described a dimmed sun for many months. Ice cores and tree rings point to volcanic eruptions in 536 and around 540, opening a cold period some call the Late Antique Little Ice Age (c. 536–660).',
      ],
    },
    {
      id: 'c5-fall',
      title: 'The Fall of Rome Debate',
      body: [
        'Conventional landmarks: Goths cross the Danube (376); Adrianople (378); Rome sacked by the Visigoths (410); the Vandals take Carthage (439); Odoacer deposes the last western emperor, Romulus Augustulus (476). The eastern empire endured until 1453.',
        'Interpretations run from Gibbon\'s decline, through Pirenne\'s later break and Brown\'s "Late Antiquity", to Ward-Perkins\'s and Peter Heather\'s return to violence and collapse, and Harper\'s climate and disease. Each reflects new evidence and new questions.',
      ],
    },
  ],

  cards: [
    { id: 'd5-k1', q: 'What did Caracalla\'s edict of 212 CE do?', a: 'It granted Roman citizenship to almost all free inhabitants of the empire (the Constitutio Antoniniana).' },
    { id: 'd5-k2', q: 'Why is Rock Edict XIII missing at Dhauli and Jaugada?', a: 'In Kalinga itself Ashoka replaced it with two Separate Edicts; the remorse was proclaimed elsewhere.' },
    { id: 'd5-k3', q: 'How are Ashoka\'s edicts dated?', a: 'By synchronism: Edict XIII names Hellenistic kings — Antiochos, Ptolemy, Antigonos, Magas, Alexander — dated by Greek sources.' },
    { id: 'd5-k4', q: 'Who was Sima Qian?', a: 'The Han Grand Historian (c. 145–c. 86 BCE), whose Shiji became the model for Chinese dynastic histories.' },
    { id: 'd5-k5', q: 'What does the Hou Hanshu report for 166 CE?', a: 'Envoys from "Andun, king of Da Qin" (probably Rome) arriving by sea — an event no Roman source corroborates.' },
    { id: 'd5-k6', q: 'Who coined the term "Silk Road", and when?', a: 'Ferdinand von Richthofen, a German geographer, in 1877.' },
    { id: 'd5-k7', q: 'What happened at Tikal in 378 CE?', a: 'Sihyaj K\'ahk\', a lord linked to Teotihuacan, arrived; Tikal\'s king died the same day, and a new dynasty followed.' },
    { id: 'd5-k8', q: 'Why is the speech of Calgacus not evidence of what a Caledonian said?', a: 'Tacitus composed it, and Calgacus appears in no other source. It shows Roman views of empire voiced through an enemy.' },
    { id: 'd5-k9', q: 'Which Aksumite king adopted Christianity, and when?', a: 'Ezana, in the 4th century CE; his coins replaced the crescent and disc with the cross.' },
    { id: 'd5-k10', q: 'What caused the Justinianic Plague, and how do we know?', a: 'Yersinia pestis — identified in ancient DNA from 6th-century burials.' },
    { id: 'd5-k11', q: 'What happened in 536 CE?', a: 'Volcanic eruptions dimmed the sun and began a cold period, recorded in texts, ice cores and tree rings.' },
    { id: 'd5-k12', q: 'What did Bryan Ward-Perkins argue in 2005?', a: 'That archaeology shows a real, violent collapse of the western Roman economy and living standards — not a gentle transformation.' },
  ],

  curiosities: [
    { id: 'q5-rhapta', title: 'The lost port of Rhapta', text: 'The Periplus of the Erythraean Sea, a Greek sailing guide of the 1st century CE, names Rhapta as the last market town on the East African coast known to its author, exporting ivory and tortoiseshell. Its site, probably in Tanzania, is still unconfirmed.' },
    { id: 'q5-daisen', title: 'A tomb shaped like a keyhole', text: 'In Sakai, near Osaka, the Daisen Kofun, built c. 5th century CE and traditionally assigned to the emperor Nintoku, is a keyhole-shaped mound about 486 m long, among the largest tombs on Earth. Access is restricted, so who lies there is uncertain.' },
    { id: 'q5-hopewell', title: 'Obsidian from Yellowstone', text: 'Between c. 1 and 400 CE, Hopewell communities in the Ohio valley built vast geometric earthworks and buried offerings from across the continent: obsidian from the Yellowstone region, copper from the Great Lakes, shells from the Gulf coast.' },
  ],

  readings: [
    { author: 'Mary Beard', title: 'SPQR: A History of Ancient Rome', year: 2015, level: 'start', note: 'A vivid, sceptical history of Rome, ending with Caracalla\'s edict of 212 CE.' },
    { author: 'Valerie Hansen', title: 'The Silk Road: A New History', year: 2012, level: 'start', note: 'Built on excavated documents rather than romance.' },
    { author: 'Walter Scheidel (ed.)', title: 'Rome and China: Comparative Perspectives on Ancient World Empires', year: 2009, level: 'core', note: 'Specialists compare the two great empires theme by theme.' },
    { author: 'Mark Edward Lewis', title: 'The Early Chinese Empires: Qin and Han', year: 2007, level: 'core', note: 'A clear, authoritative survey of the first unified Chinese empires.' },
    { author: 'Romila Thapar', title: 'Aśoka and the Decline of the Mauryas', year: 1961, level: 'core', note: 'The classic study of Ashoka and his edicts, by India\'s leading ancient historian.' },
    { author: 'Simon Martin & Nikolai Grube', title: 'Chronicle of the Maya Kings and Queens', year: 2000, level: 'core', note: 'Dynastic histories of the Classic Maya reconstructed from the inscriptions.' },
    { author: 'Touraj Daryaee', title: 'Sasanian Persia: The Rise and Fall of an Empire', year: 2009, level: 'deep', note: 'Rome\'s great rival seen from Iran.' },
    { author: 'Stuart Munro-Hay', title: 'Aksum: An African Civilisation of Late Antiquity', year: 1991, level: 'deep', note: 'The standard account of Aksum from its coins, inscriptions and archaeology.' },
    { author: 'George L. Cowgill', title: 'Ancient Teotihuacan: Early Urbanism in Central Mexico', year: 2015, level: 'core', note: 'The standard synthesis, by an archaeologist who worked on the city for over four decades.' },
    { author: 'Annabeth Headrick', title: 'The Teotihuacan Trinity: The Sociopolitical Structure of an Ancient Mesoamerican City', year: 2007, level: 'deep', note: 'An art historian\'s case for hidden kings, kin groups and military orders.' },
  ],
};
