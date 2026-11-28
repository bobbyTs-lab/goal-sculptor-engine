import type { Age } from '../types';

export const age07: Age = {
  id: 'mongol-storm',
  num: 7,
  title: 'The Mongol Storm and the Great Mortality',
  subtitle: 'Conquest, connection and catastrophe',
  span: 'c. 1200 – 1400 CE',
  focus: { lon: 102.83, lat: 47.2, label: 'Karakorum, Orkhon valley' },
  scene: 'steppe-storm',
  skill: 'causation',

  intro: [
    { who: 'Minerva', text: 'Wind over the grass, Apprentice. This is the Orkhon valley in Mongolia, where Chinggis Khan\'s son Ögödei built the imperial capital, Karakorum, in the 1230s.' },
    { who: 'Minerva', text: 'In this memory one people\'s conquests stitch Eurasia together — and then a bacterium travels along the stitches. In every station the question is the same: why?' },
    { who: 'Minerva', text: 'Your skill is causation. Huge events tempt us to name one huge cause. Resist the temptation, and sort.' },
  ],

  lesson: {
    title: 'Causation',
    lines: [
      { who: 'Minerva', text: 'Historians explain change by sorting causes, not by naming one. Begin by listing everything that might have mattered.' },
      { who: 'Minerva', text: 'Then sort. Structural causes are long-lasting conditions — ecology, economy, institutions. They make an outcome possible, never inevitable.' },
      { who: 'Minerva', text: 'Contingent causes are particular choices, accidents and coincidences: a leader who survives, a wet decade, a divided enemy. Change them and history could have gone otherwise.' },
      { who: 'Minerva', text: 'Triggers are the events that set a change in motion at a given moment. A trigger explains "why then", rarely "why at all".' },
      { who: 'Minerva', text: 'Test each candidate with a counterfactual: without it, would the outcome probably still have happened? Then weigh — and watch for red herrings, causes that sound right but fail the evidence.' },
      { who: 'Minerva', text: 'Finally, separate the actors\' explanations from yours. A chronicler who blames God\'s anger, or a law that blames greedy labourers, gives you evidence about their world, not a finished analysis.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd7-herder',
      name: 'Herder',
      role: 'Imagined echo · Mongolian plateau · c. 1215',
      imagined: true,
      look: { skin: '#c08a5c', robe: '#7a2e24', trim: '#d6b25a', hair: '#141010', hat: 'cap', prop: 'staff' },
      lines: [
        { text: 'These summers the rain comes and the grass stands high. Our horses fatten and the herds grow; a family can keep several mounts for every rider.' },
        { text: 'Nine winters ago the great assembly by the Onon raised Temüjin as Chinggis Khan. He broke the old clans into units of tens, hundreds and thousands, led by men loyal to him, not to their lineage.' },
        { text: 'When the khan rides out, every household sends riders. Plunder is shared by rule, and those who serve well rise.' },
        { who: 'Minerva', text: 'Tree rings from ancient Siberian pines in central Mongolia record an unusually wet spell of about fifteen years in the early thirteenth century, wetter than anything else in over a millennium of record (Pederson et al., 2014).' },
        { who: 'Minerva', text: 'But notice what climate evidence can and cannot do. The scientists themselves called it a contributing factor, not the cause. The rain fell on every herder; only one of them built an empire.' },
        { who: 'Minerva', text: 'Our main inside source, the Secret History of the Mongols, was composed in Mongolian in the thirteenth century and survives only in a later transcription in Chinese characters. The herder is imagined.' },
      ],
      question: {
        id: 'd7-herder-q',
        prompt: 'How should we use the wet spell of the early thirteenth century in explaining the Mongol conquests?',
        options: [
          { text: 'As an enabling condition: more grass fed more horses at a crucial moment, but leadership, organisation and politics made it conquest.', correct: true, feedback: 'Yes. The wet spell is a contingent condition that raised capacity. It cannot explain why Temüjin, rather than some rival, united the steppe.' },
          { text: 'As the main cause: leaders came and went, but a wetter, greener steppe made Mongol expansion inevitable, whoever led the clans.', feedback: 'That is environmental determinism. The researchers offered it as a contributing factor; rain does not choose leaders or plan campaigns.' },
          { text: 'As irrelevant: weather is only background, and a historian of conquest should explain the decisions of the people involved and nothing else.', feedback: 'Too narrow. Pastoral power rests on grass and animals; leaving out ecology leaves out the material base of steppe politics.' },
          { text: 'As confirming the old view that failing pastures and hunger pushed the Mongols out of their homeland and into conquest.', feedback: 'The tree rings show the reverse: a wet period during the rise. The old "drought pushed them out" story does not fit this evidence.' },
        ],
        explanation: 'Environmental evidence can show what was possible; it rarely explains what people did with the possibility. Ask how a condition worked, and through whom.',
        skill: 'causation',
      },
      unlocks: ['c7-chinggis'],
      evidence: [
        { id: 'e7-tree-rings', title: 'Tree rings of a wet spell', kind: 'data', origin: 'Siberian pines, central Mongolia · early 13th century', text: 'Ancient tree rings record an unusually wet spell of about fifteen years during the Mongol rise, wetter than anything else in over a millennium of record (Pederson et al., 2014).', caveat: 'The scientists called it a contributing factor, not the cause: the rain fell on every herder, but only one built an empire.' },
        { id: 'e7-decimal', title: 'Clans broken into tens', kind: 'scholarship', origin: 'Mongolian plateau · from 1206', text: 'Proclaimed Chinggis Khan in 1206, Temüjin reorganised his followers into units of tens, hundreds and thousands, led by commanders loyal to him rather than to their lineage.', caveat: 'A deliberate choice that built on older steppe precedent: an adaptation as much as an invention.' },
      ],
    },
    {
      kind: 'source',
      id: 'd7-juvayni',
      source: {
        title: 'History of the World-Conqueror: Otrar and Bukhara',
        creator: 'ʿAṭā Malik Juvaynī',
        date: 'Written c. 1252–60; describing 1218–20',
        origin: 'Persian court history by an official in Mongol service',
        kind: 'Chronicle (Tārīkh-i jahān-gushā), in Persian',
        translation: 'Close paraphrase based on J. A. Boyle (trans.), The History of the World-Conqueror (Manchester University Press, 1958)',
        isParaphrase: true,
        excerpt:
          'A caravan of Muslim merchants came from the Khan\'s lands to Otrar with gold, silver, silks and furs. The governor of Otrar coveted their goods. He sent word to the Sultan that they were spies, and with the Sultan\'s leave he put them to death and seized their wealth. … When the news reached Chinggis Khan he went alone to the top of a hill, bared his head, and for three days and nights prayed for the strength to take vengeance. … At Bukhara he climbed into the pulpit of the prayer-ground and addressed the people: "You have committed great sins, and your great men above all. If you ask what proof I have, it is this: I am the punishment of God. If you had not committed great sins, God would not have sent a punishment like me upon you."',
        provenance:
          'Juvaynī (1226–83) served the Mongols as an administrator and later governed Baghdad for the Ilkhans. He visited Karakorum in the early 1250s and began his history there. It survives in many Persian manuscripts.',
        context:
          'The Khwārazmshāh Muḥammad II ruled a large but recently assembled empire from Iran to Central Asia. After the killings at Otrar in 1218, Chinggis Khan sent envoys demanding the governor; the Shah had one killed and the others humiliated. The invasion of 1219–21 destroyed cities from Bukhara to Merv. Juvaynī was not born until six years after Bukhara fell in 1220.',
      },
      questions: [
        {
          id: 'd7-juvayni-q1',
          prompt: 'According to Juvaynī, what caused the invasion of Khwārazm?',
          options: [
            { text: 'A trigger — the massacre at Otrar and the killing of envoys — set inside a providential frame of sin and divine punishment.', correct: true, feedback: 'Yes. Juvaynī offers both a human trigger and an ultimate, religious cause. The historian has to separate the two kinds of explanation.' },
            { text: 'A long-laid Mongol plan to conquer the Islamic world, for which the killings at Otrar merely supplied a convenient excuse.', feedback: 'Juvaynī stresses provocation, not a master plan. Whether Chinggis already aimed westward is a modern debate this source does not settle.' },
            { text: 'Pressure on the steppe: as herds multiplied in a run of wet years, the Khan needed new pastures and plunder for his growing armies.', feedback: 'That is our kind of explanation, drawn from tree rings no medieval chronicler could see. Juvaynī\'s causes are Otrar and divine punishment.' },
            { text: 'The Khan\'s greed: Chinggis coveted the gold, silver and silks of Khwārazm and seized on Otrar as a pretext to take them.', feedback: 'In Juvaynī it is the governor of Otrar who covets the merchants\' goods. Greed appears, but on the other side.' },
          ],
          explanation: 'Distinguish the trigger a source names from the deeper causes it assumes. Then ask which causes you would add that its author could not see.',
          skill: 'causation',
        },
        {
          id: 'd7-juvayni-q2',
          prompt: '"I am the punishment of God." Juvaynī was a Muslim official serving the Mongols. Why might this framing suit him?',
          options: [
            { text: 'It makes a Muslim catastrophe God\'s will, so he can honour the faith, condemn the old rulers\' sins and still serve the conquerors.', correct: true, feedback: 'Exactly. Providential causation solved a real problem: how to narrate Muslim defeat without turning against his masters.' },
            { text: 'It presents Chinggis as a convert to Islam, so that a Muslim official could serve him as a ruler acting for the faith.', feedback: 'Chinggis was not a Muslim. Juvaynī\'s point is that God can use even unbelievers as His instrument.' },
            { text: 'It needs no explaining: he heard the speech at Bukhara himself and simply set down the Khan\'s words as they were spoken.', feedback: 'He was born in 1226, after Bukhara fell. Many historians doubt that the speech was ever given in this form.' },
            { text: 'It condemns the Mongols in coded terms: calling them God\'s punishment marks them as a scourge that pious Muslims should resist.', feedback: 'He served the Mongols for decades. The frame does not urge resistance: if God sent the Khan, serving him is easier to justify.' },
          ],
          explanation: 'An actor\'s explanation is evidence of their situation. Ask what a causal story allowed its teller to say — and to avoid saying.',
          skill: 'causation',
        },
        {
          id: 'd7-juvayni-q3',
          prompt: 'Juvaynī wrote thirty to forty years after the events. What is the best use of his account of 1218–20?',
          options: [
            { text: 'As a valuable but shaped narrative, to check against writers closer to the events, such as Ibn al-Athīr.', correct: true, feedback: 'Right. Juvaynī had Mongol informants and court knowledge, but he wrote with hindsight and under patronage. Corroborate where you can.' },
            { text: 'As an eyewitness record, since he served at the Mongol court and spoke with men who had taken part in the campaigns.', feedback: 'He was not an eyewitness to 1218–20: he was born in 1226. Informants help, but his vivid scenes are reconstructions.' },
            { text: 'As propaganda: his detail is vivid, but an official paid by the Mongols could not write honestly about their conquests.', feedback: 'Patronage shapes a source; it does not empty it. Juvaynī is indispensable precisely because he knew the Mongol court.' },
            { text: 'As the most authoritative account we have, because its polished Persian prose reflects the best-educated author of his day.', feedback: 'Literary polish is not accuracy. Fine prose can make a reconstruction more persuasive, not more true.' },
          ],
          explanation: 'Distance in time and dependence on patrons are not reasons to discard a source, but they tell you which claims need corroboration.',
          skill: 'sourcing',
        },
      ],
      evidence: [
        { id: 'e7-juvayni', title: 'Juvaynī on Otrar and Bukhara', kind: 'text', origin: 'Persian court history · c. 1252–60', text: 'The governor of Otrar kills the merchants of a caravan from the Khan\'s lands and seizes their goods (1218); at Bukhara, Chinggis tells the people that he is the punishment of God for their great sins.', caveat: 'Written decades later by an official in Mongol service, born after Bukhara fell: a shaped narrative to check against others.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd7-jeli',
      name: 'Jeli (griot)',
      role: 'Imagined echo · Mali, upper Niger · c. 1350',
      imagined: true,
      look: { skin: '#4a2a1a', robe: '#e8dcc0', trim: '#3a5a8a', hair: '#0e0a08', hat: 'wrap', prop: 'staff' },
      lines: [
        { text: 'I am the memory of the Keita. I tell how Sunjata, the boy who could not walk, came back from exile and defeated Sumanguru of Sosso at Kirina.' },
        { text: 'Under his heirs Mali grew rich on the gold of Bambuk and Bure, and on the caravans that carried it north across the desert.' },
        { text: 'Mansa Musa went to Mecca with so much gold, they say in Cairo, that its value there fell for years afterwards.' },
        { who: 'Minerva', text: 'Two very different archives meet here. The Sunjata epic was handed down orally by jeliw for centuries and written down only in the twentieth century — famously by D. T. Niane (1960).' },
        { who: 'Minerva', text: 'Arabic writers supply dates. Mansa Musa\'s pilgrimage passed through Cairo in 1324, and al-ʿUmarī, writing there some years later, reported its effect on the gold price. Ibn Baṭṭūṭa visited Mali in 1352–53.' },
        { who: 'Minerva', text: 'Kirina is usually placed around 1235, but that date is a reconstruction. Oral tradition preserves meaning and legitimacy more surely than chronology. The jeli\'s voice is imagined.' },
      ],
      question: {
        id: 'd7-jeli-q',
        prompt: 'Why did Mali become rich and powerful in the thirteenth and fourteenth centuries? Which explanation is strongest?',
        options: [
          { text: 'Gold fields, Niger river trade and North African demand, combined with leaders who united Mande chiefdoms after Sosso\'s defeat.', correct: true, feedback: 'Yes. Structure supplied the wealth; contingency — Sunjata\'s coalition and his heirs\' expansion — decided who would control it.' },
          { text: 'Sunjata\'s nyama, the occult power the epic gives him: it won Kirina and bound the Mande chiefs to his heirs for generations.', feedback: 'The epic\'s account of power (nyama) tells us how Mande people understood legitimacy. Historians treat it as testimony about values, not as a mechanism.' },
          { text: 'Mansa Musa\'s pilgrimage of 1324: the fame and diplomatic ties it won in Cairo drew merchants, scholars and their gold to Mali.', feedback: 'Fame followed wealth; it did not create it. Musa reached Cairo with gold already in hand: the hajj was an effect of Mali\'s power.' },
          { text: 'Conversion to Islam, which by itself opened Saharan trade, Arabic literacy and Muslim diplomacy to rulers who had lacked all three.', feedback: 'Islam mattered for trade, literacy and diplomacy, but rulers also drew on older Mande practice. A single cause flattens the story.' },
        ],
        explanation: 'Wealth and power usually need both: structures that create resources, and contingent politics that decide who commands them.',
        skill: 'causation',
      },
      unlocks: ['c7-africa', 'c7-travellers'],
      evidence: [
        { id: 'e7-sunjata', title: 'The Sunjata epic', kind: 'testimony', origin: 'Mande oral tradition · Niane\'s version, 1960', text: 'Handed down orally by jeliw for centuries, the epic tells how Sunjata came back from exile, defeated Sumanguru of Sosso at Kirina, and founded the power of Mali.', caveat: 'Oral tradition keeps meaning and legitimacy more surely than chronology; Kirina\'s usual date, c. 1235, is a reconstruction.' },
        { id: 'e7-musa-gold', title: 'Mansa Musa\'s gold in Cairo', kind: 'text', origin: 'Al-ʿUmarī, writing in Cairo · after 1324', text: 'Mansa Musa\'s pilgrimage passed through Cairo in 1324. Al-ʿUmarī, writing there some years later, reported that the gold spent and given away lowered its value for years.', caveat: 'Mali\'s wealth seen from Cairo: an outsider\'s report of an effect, written after the event.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd7-causes',
      challenge: {
        type: 'causes',
        title: 'Why the Mongols?',
        prompt: 'Between 1206 and 1260 the Mongols conquered from northern China and Korea to Iran, Iraq and the Russian principalities. Sort each factor: structural, contingent, trigger — or red herring.',
        factors: [
          { text: 'A pastoral economy that made most adult men mounted archers and supplied several horses per rider', role: 'structural', note: 'Long-term ecology and economy made steppe armies mobile and large for their population — but this had existed for some two thousand years without such an empire.' },
          { text: 'A long steppe tradition of imperial confederations, from the Xiongnu to the Türks and Uyghurs', role: 'structural', note: 'Steppe peoples had built empires before and knew how to extract wealth from settled neighbours. These models made Chinggis\'s project thinkable.' },
          { text: 'Temüjin\'s survival of captivity and defeat, and his victories over rival leaders before 1206', role: 'contingent', note: 'His career could have ended many times. Without his coalitions and victories, unification under one khan was far from certain.' },
          { text: 'Reorganising followers into decimal units under loyal commanders, cutting across clan lines', role: 'contingent', accept: ['structural'], note: 'A deliberate political choice, building on steppe precedent, that turned a confederation of clans into a disciplined, loyal force. Once created it became a lasting institution, so classing it as structural is also defensible.' },
          { text: 'An unusually wet period of about fifteen years in the early thirteenth century', role: 'contingent', note: 'A short-term environmental condition, not a permanent structure. It raised grassland productivity at a crucial moment (Pederson et al., 2014).' },
          { text: 'Divided neighbours: Jin, Xi Xia and Song in China, and a new, internally divided Khwārazmian empire', role: 'contingent', note: 'The political map of c. 1210–20 offered rich, rival targets. A united China or a secure Khwārazm might have changed the outcome.' },
          { text: 'The massacre of a Mongol-sponsored caravan at Otrar (1218) and the killing of an envoy', role: 'trigger', note: 'This explains why war with Khwārazm began in 1219 — not why the Mongols had the capacity to destroy it.' },
          { text: 'Overwhelming numerical superiority over every enemy', role: 'red-herring', note: 'Mongol field armies were often smaller than their opponents\' forces. Their edge lay in mobility, discipline, intelligence and the use of conquered engineers.' },
          { text: 'The Mongols\' invention of gunpowder weapons', role: 'red-herring', note: 'Gunpowder was invented in China centuries earlier. The Mongols employed Chinese and Muslim siege specialists, but did not invent these weapons.' },
        ],
        explanation: 'Structure made steppe power possible; contingency produced Chinggis Khan and his moment; a trigger started one particular war. Each answers a different "why".',
        skill: 'causation',
      },
      unlocks: ['c7-pax'],
      evidence: [
        { id: 'e7-armies', title: 'Smaller armies, sharper methods', kind: 'scholarship', origin: 'Mongol campaigns · 1206–60', text: 'Mongol field armies were often smaller than their opponents\' forces. Their edge lay in mobility, discipline, intelligence and the conquered engineers they employed.', caveat: 'Medieval casualty figures are often impossible, and army sizes are estimates too; "often smaller" is a pattern, not a rule.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd7-genomes',
      name: 'Palaeogeneticist',
      role: 'Imagined echo · An ancient-DNA laboratory · 2020s',
      imagined: true,
      look: { skin: '#e8c0a0', robe: '#e8e4da', trim: '#6a8a5a', hair: '#8a5a30', hat: 'none', prop: 'tablet' },
      lines: [
        { text: 'For decades some scholars doubted that the Black Death was plague at all. Its speed and death tolls seemed wrong for a disease of rodents and fleas.' },
        { text: 'Ancient DNA settled that question. From 2010 teams recovered Yersinia pestis from plague burials across Europe, and in 2011 reconstructed its genome from victims buried in London.' },
        { text: 'In 2022 we published plague DNA from people buried in 1338–39 near Lake Issyk-Kul, in today\'s Kyrgyzstan, where gravestones name "pestilence" as the cause of death. Their strain sits at the root of the Black Death lineages.' },
        { who: 'Minerva', text: 'That study (Spyrou et al., 2022) points to a source in the Tian Shan region, where marmots still carry related strains. Some scientists caution that the outbreak could have begun elsewhere in the wider region.' },
        { who: 'Minerva', text: 'Notice what genomes cannot tell you: how fast plague spread, through which hosts and fleas, or why one town lost a quarter of its people and another over half. Those are questions of ecology, society and documents.' },
        { who: 'Minerva', text: 'Mortality is debated. Many historians estimate that Europe lost between a third and a half of its people in 1346–53; Ole Benedictow argues for about 60 per cent. For Asia the evidence is far thinner. The scientist is imagined.' },
      ],
      question: {
        id: 'd7-genomes-q',
        prompt: 'Ancient DNA proved that Yersinia pestis infected Black Death victims. What does that establish about causation?',
        options: [
          { text: 'A necessary cause of the disease, but not a sufficient explanation of its spread, timing or uneven death tolls.', correct: true, feedback: 'Exactly. Identifying the pathogen is the start. Trade, rodents, fleas, climate, nutrition and crowding still have to explain what it did.' },
          { text: 'Almost everything: trade mattered too, but once the pathogen is known the spread and the death tolls follow from its biology.', feedback: 'That confuses agent with process. The same bacterium produced very different outbreaks in different places and centuries.' },
          { text: 'Very little, because ancient DNA from old burials is too easily contaminated to support firm conclusions about the past.', feedback: 'Contamination was a real problem in early work, which is why the field adopted strict protocols. Results replicated at many sites are now robust.' },
          { text: 'That the Mongols spread it deliberately as a weapon, as in the story of plague corpses hurled into besieged Caffa in 1346.', feedback: 'A genome says nothing about intent. One second-hand story of corpses hurled into Caffa in 1346 cannot carry the spread of a pandemic.' },
        ],
        explanation: 'A necessary cause is not a sufficient explanation. Once you identify an agent, ask what conditions let it do what it did.',
        skill: 'causation',
      },
      unlocks: ['c7-plague'],
      evidence: [
        { id: 'e7-ypestis', title: 'Plague DNA in the victims', kind: 'data', origin: 'Black Death burials in Europe · from 2010', text: 'From 2010 teams recovered Yersinia pestis DNA from Black Death burials across Europe, and in 2011 reconstructed its genome from victims buried in London.', caveat: 'Identifies the agent, not how fast it spread, through which hosts, or why death tolls differed from town to town.' },
        { id: 'e7-issyk-kul', title: 'The Issyk-Kul graves', kind: 'site', origin: 'Near Lake Issyk-Kul, Kyrgyzstan · 1338–39', text: 'Gravestones name "pestilence" as the cause of death. Plague DNA from these burials sits at the root of the Black Death lineages (Spyrou et al., 2022), pointing to the Tian Shan.', caveat: 'Some scientists caution that the outbreak could have begun elsewhere in the wider region.' },
      ],
    },
    {
      kind: 'source',
      id: 'd7-ordinance',
      source: {
        title: 'The Ordinance of Labourers',
        creator: 'Edward III of England and his council',
        date: '18 June 1349',
        origin: 'Westminster, England; sent to the sheriffs of every county',
        kind: 'Royal ordinance, issued in Latin',
        translation: 'English translation in The Statutes of the Realm, vol. 1 (London, 1810)',
        excerpt:
          'Because a great part of the people, and especially of workmen and servants, late died of the pestilence, many seeing the necessity of masters, and great scarcity of servants, will not serve unless they may receive excessive wages, and some rather willing to beg in idleness, than by labour to get their living … every man and woman of our realm of England, of what condition he be, free or bond, able in body, and within the age of threescore years …',
        provenance:
          'Issued by the king and council in June 1349, when Parliament could not meet because of the plague, and later enrolled among the statutes. Parliament reinforced it with the Statute of Labourers in 1351. Records of many prosecutions under these laws survive.',
        context:
          'The Black Death reached England in 1348. With perhaps 40 per cent or more of the population dead (estimates vary), surviving workers could demand more. The ordinance went on to bind the able-bodied to serve at the wages customary before the plague. Wages rose anyway, and the laws\' enforcement fed the grievances behind the Peasants\' Revolt of 1381.',
      },
      questions: [
        {
          id: 'd7-ordinance-q1',
          prompt: 'What does the ordinance give as the cause of the labour problem?',
          options: [
            { text: 'Mass death from the pestilence, and the greed and idleness of workers who exploited the scarcity.', correct: true, feedback: 'Yes. It accepts the demographic shock but frames the result as labourers\' moral failing — a causal story that justified coercion.' },
            { text: 'The pestilence alone: the workers are its victims, and the king seeks only to restore order.', feedback: 'Read again: servants "will not serve unless they may receive excessive wages", and some prefer "to beg in idleness". Blame is built into the wording.' },
            { text: 'The greed of employers, who bid against each other for scarce servants and so drove wages to excessive levels.', feedback: 'The law does penalise employers who pay too much, but the preamble\'s target is the labourers\' demands and idleness.' },
            { text: 'The flight of labourers to the towns, which emptied the countryside and left manors without hands to work them.', feedback: 'Nothing in the text says so. Stick to the causes the source itself names before adding your own.' },
          ],
          explanation: 'Laws argue about causes in their preambles. Ask what problem the lawmakers saw, whom they blamed, and whose interests the explanation served.',
          skill: 'causation',
        },
        {
          id: 'd7-ordinance-q2',
          prompt: 'Wages in England rose substantially after 1349 despite these laws. What does that suggest?',
          options: [
            { text: 'Scarcity exerted strong pressure, but the outcome was fought over: lords resisted through law and courts, and results varied by place.', correct: true, feedback: 'Yes — and that is exactly the issue at the Historian\'s Gate ahead. Population and power both shaped what the plague changed.' },
            { text: 'The laws were a dead letter: royal courts never enforced them, so employers simply paid whatever labourers demanded.', feedback: 'They were enforced; records of many prosecutions survive. Enforcement slowed the rise in wages but could not stop it.' },
            { text: 'The mortality must have been lower than chroniclers claimed, since the economy recovered fast enough to pay higher wages.', feedback: 'The reverse. Wages rose because so many workers had died: scarcity, not quick recovery, gave survivors their bargaining power.' },
            { text: 'Lords tried to resist, but wages simply followed supply and demand: with so few workers left, law and courts made no difference.', feedback: 'Too mechanical. Many were prosecuted, enforcement slowed the rise, and it fed the revolt of 1381. Power shaped how scarcity played out.' },
          ],
          explanation: 'An outcome that happens despite resistance reveals both the strength of a structural pressure and the power of those resisting it.',
          skill: 'causation',
        },
        {
          id: 'd7-ordinance-q3',
          prompt: 'Whose voice is missing from this source?',
          options: [
            { text: 'The labourers\': we hear them only through the words of those trying to control them.', correct: true, feedback: 'Yes. Court records of prosecutions and the rebels\' demands of 1381 give glimpses of labourers\' own views. The ordinance gives the employers\'.' },
            { text: 'The king\'s: issued by his council while Parliament could not meet, it speaks for the nobles, not for him.', feedback: 'The ordinance is issued in the king\'s name and by his council. His voice is precisely what we have.' },
            { text: 'Nobody\'s: a royal law speaks for the whole realm, so it is a neutral record of the crisis.', feedback: 'Laws are made by particular people for particular purposes. This one was drafted by a landholding elite in council.' },
            { text: 'The clergy\'s: the Church opposed the law, so the bishops were left out of the council that made it.', feedback: 'The ordinance claims the counsel of prelates as well as nobles. There is no sign of clerical opposition here.' },
          ],
          explanation: 'Sources of control speak for the controllers. Look for other records — court rolls, petitions, rebels\' demands — to hear the controlled.',
          skill: 'perspective',
        },
      ],
      unlocks: ['c7-aftermath'],
      evidence: [
        { id: 'e7-ordinance', title: 'The Ordinance of Labourers', kind: 'text', origin: 'Westminster, England · 18 June 1349', text: 'After the pestilence, the king\'s council complains of a "great scarcity of servants" who "will not serve unless they may receive excessive wages", and binds the able-bodied to serve at pre-plague wages.', caveat: 'The employers\' causal story: labourers are heard only through the words of those trying to control them.' },
        { id: 'e7-wages', title: 'Wages up, rents down', kind: 'data', origin: 'England · c. 1350–1450', text: 'In the century after the plague, real wages in England rose and rents fell. Many survivors gained.', caveat: 'One kingdom\'s trend: it shows what happened in England, not why outcomes differed elsewhere in Europe.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd7-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining a single-cause history',
        prompt: 'An old schoolroom history explains conquest and catastrophe one confident cause at a time. Press each statement, then present the evidence that breaks it. Some statements hold up.',
        witness: 'An old schoolroom history (imagined composite of 19th- and 20th-century views)',
        witnessLook: { skin: '#e4c4a0', robe: '#3a2a22', trim: '#a88a4a', hair: '#8a8a8a', hat: 'none', prop: 'book', elder: true },
        statements: [
          {
            text: 'Drought withered the Mongols\' pastures and drove them out of their homeland to conquer.',
            contradicts: ['e7-tree-rings'],
            press: 'One environmental cause, pushing from behind. What does the climate record of central Mongolia actually show for these years?',
            reveal: 'Tree rings record the reverse: an unusually wet spell of about fifteen years during the Mongol rise, wetter than anything else in over a millennium of record. Even so, the scientists called it a contributing factor, not the cause.',
          },
          {
            text: 'Their victories were the work of vast, undisciplined hordes that swamped every enemy by sheer numbers.',
            contradicts: ['e7-armies', 'e7-decimal'],
            press: 'The destruction from Bukhara to Merv was immense, and numbers are the easiest cause to imagine. Were Mongol armies larger than their enemies\', and how were they organised?',
            reveal: 'Mongol field armies were often smaller than their opponents\'. Temüjin had broken the clans into units of tens, hundreds and thousands under commanders loyal to him; mobility, discipline, intelligence and conquered engineers gave the edge.',
          },
          {
            text: 'The war with Khwārazm began after the governor of Otrar killed the merchants of a caravan from the Khan\'s lands, in 1218.',
            press: 'True: Juvaynī tells it so, and it explains why war began in 1219. But a trigger answers "why then", not "why at all". Ask what gave the Mongols the power to destroy an empire.',
          },
          {
            text: 'We know Chinggis\'s very words at Bukhara, where he called himself the punishment of God: a chronicler who heard him wrote them down.',
            contradicts: ['e7-juvayni'],
            press: 'A claim about how we know. Who recorded the speech, when, and while serving whom?',
            reveal: 'The speech comes from Juvaynī, an official in Mongol service born six years after Bukhara fell, writing decades later. Many historians doubt it was given in this form; its providential cause suited its teller.',
          },
          {
            text: 'Mali\'s greatness began with Mansa Musa\'s pilgrimage of 1324: the journey made the kingdom rich.',
            contradicts: ['e7-musa-gold', 'e7-sunjata'],
            press: 'A famous event taken for a cause. Did the wealth come before the journey or after it? Check the order.',
            reveal: 'Musa reached Cairo in 1324 with so much gold that al-ʿUmarī reported its value fell for years: the wealth came first. The Sunjata epic sets Mali\'s founding at Kirina, a battle usually placed, by reconstruction, around 1235.',
          },
          {
            text: 'With so many workers dead of the pestilence, England\'s surviving labourers could ask for more, and over the next century their wages rose.',
            press: 'True: the king\'s own council complained of servants demanding "excessive wages", and real wages rose as rents fell. Scarcity was a real pressure. Ask whether it worked alone.',
          },
          {
            text: 'So the plague alone decided the outcome: no lord and no law stood in the labourers\' way.',
            contradicts: ['e7-ordinance'],
            press: 'A shock turned into an automatic result. Did those who employed labour simply accept the new terms?',
            reveal: 'In June 1349 the king and council ordered the able-bodied to serve at the wages customary before the plague, and many were prosecuted. Wages rose anyway, but the outcome was fought over, not automatic.',
          },
        ],
        explanation: 'Single causes tempt because they are simple. Sort each claim — condition, choice or trigger — and test it against the evidence; a cause that survives the test may still be one among several.',
        skill: 'causation',
      },
    },
    {
      kind: 'debate',
      id: 'd7-gate',
      title: 'The Brenner Debate',
      question: 'After the Black Death, was it population or power that shaped Europe\'s future?',
      briefing: [
        'M. M. Postan argued that the medieval economy moved in long demographic cycles: population outran resources by about 1300, then famine and plague cut it, shifting the balance between land and labour.',
        'Emmanuel Le Roy Ladurie built a comparable "Malthusian" model for Languedoc. In this view, wages, rents and serfdom followed the number of people on the land.',
        'In 1976 Robert Brenner objected in Past and Present: the same demographic collapse produced opposite results — serfdom withered in western Europe but was later imposed more harshly in much of eastern Europe. Class power, not population, decided.',
        'Replies came from Postan and John Hatcher, Le Roy Ladurie, Guy Bois and others; the exchange was collected as The Brenner Debate (1985). More recently Bruce Campbell has written climate and disease into the model.',
      ],
      scholars: [
        { name: 'M. M. Postan', work: 'The Medieval Economy and Society', year: 1972, position: 'Long-run pressure of population on limited land, then collapse after 1348, explains the trends of wages, rents and serfdom.' },
        { name: 'Emmanuel Le Roy Ladurie', work: 'Les paysans de Languedoc (The Peasants of Languedoc)', year: 1966, position: 'Rural history moves in long cycles of population and resources, with social structures adjusting to them.' },
        { name: 'Robert Brenner', work: '"Agrarian Class Structure and Economic Development in Pre-Industrial Europe", Past and Present 70', year: 1976, position: 'The balance of power between lords and peasants, not demography, decided whether serfdom ended or intensified.' },
        { name: 'Guy Bois', work: 'Crise du féodalisme (The Crisis of Feudalism)', year: 1976, position: 'A Marxist study of eastern Normandy: falling seigneurial revenues expressed a structural crisis of the feudal system, within which demography operated.' },
        { name: 'Bruce M. S. Campbell', work: 'The Great Transition: Climate, Disease and Society in the Late-Medieval World', year: 2016, position: 'Climate change and pandemic disease interacted with commercial and social structures; nature was an active agent, not a backdrop.' },
      ],
      questions: [
        {
          id: 'd7-gate-q1',
          prompt: 'What was Brenner\'s strongest piece of evidence against the purely demographic model?',
          options: [
            { text: 'The divergence: plague hit all of Europe, yet serfdom declined in the west while lords in much of the east tightened it.', correct: true, feedback: 'Yes. If one cause produces opposite effects, it cannot be the whole explanation. Brenner turned to the relative power of lords and peasants.' },
            { text: 'New evidence that the Black Death had killed far fewer people than Postan assumed, so it could not have driven wages and rents.', feedback: 'Brenner accepted the mortality. His point was about what different societies did with the same shock.' },
            { text: 'Proof that most English peasants were already free before 1348, so plague cannot have ended their serfdom.', feedback: 'No. His argument depended on lords\' powers of coercion, which varied between regions. He did not deny serfdom before the plague.' },
            { text: 'Climate records showing that the cooling of the fourteenth century did more to shape the economy than either plague or class.', feedback: 'That is closer to Campbell\'s later work. Brenner\'s alternative was class structure, not climate.' },
          ],
          explanation: 'Comparison is a test of causation: when a shared cause meets different outcomes, look for the factor that differs.',
          skill: 'causation',
        },
        {
          id: 'd7-gate-q2',
          prompt: 'Why did the Brenner debate matter beyond medieval history?',
          options: [
            { text: 'It was really about the origins of capitalism: why agrarian change and sustained growth took hold first in England.', correct: true, feedback: 'Exactly. Brenner argued that English property relations pushed lords and tenants into market competition — the "agrarian origins of capitalism".' },
            { text: 'It showed that history obeys natural laws, so economic change can be predicted from population figures alone.', feedback: 'If anything, it showed how hard it is to reduce history to one law, demographic or Marxist.' },
            { text: 'It settled how many Europeans the plague had killed, ending a century of argument over the mortality.', feedback: 'Mortality figures were not the issue, and they are still debated. The debate concerned the mechanisms of long-run economic change.' },
            { text: 'It discredited Marxist history, whose class-based models could not survive Postan\'s demographic evidence.', feedback: 'Brenner and Bois both wrote within Marxist traditions. The debate reinvigorated, and divided, that tradition.' },
          ],
          explanation: 'Historiographical debates often carry larger stakes than their subject. Ask what bigger question each side was trying to answer.',
          skill: 'historiography',
        },
        {
          id: 'd7-gate-q3',
          prompt: 'Which position best reflects where the field has moved since?',
          options: [
            { text: 'Most historians combine them: shocks set the pressures, power and institutions shaped outcomes, and climate and disease now count as active causes.', correct: true, feedback: 'Yes. Single-cause models gave way to interaction: Campbell\'s nature-and-society approach and Scheidel\'s work on pandemics and inequality build on this.' },
            { text: 'Brenner won outright: class power is now the accepted explanation, and population has dropped out of the story of late-medieval change almost altogether.', feedback: 'Demography is still central. Hardly anyone explains post-plague wages without it.' },
            { text: 'Postan won outright: newer wage and rent series showed that population alone explains serfdom\'s fate in both east and west.', feedback: 'The east–west divergence still needs an institutional explanation. Population alone cannot supply it.' },
            { text: 'Historians have abandoned the question as unanswerable, since medieval records are too thin to test either model properly.', feedback: 'Manorial accounts, wage series and court rolls are rich. The problem was not thin evidence but competing models.' },
          ],
          explanation: 'Mature causal explanations describe interactions. The question becomes not "which cause?" but "how did the causes act on one another?"',
          skill: 'causation',
        },
      ],
      duel: [
        {
          scholar: 'A sceptic',
          claim: 'The Black Death cannot have been plague: it spread too fast, and killed too many, for a disease of rodents and fleas.',
          mode: 'rebut',
          accept: ['e7-ypestis', 'e7-issyk-kul'],
          win: 'Ancient DNA recovered Yersinia pestis from victims across Europe and from graves near Issyk-Kul marked "pestilence". The killer is identified; how it spread so fast is the question that remains.',
          miss: 'What could identify the killer inside the victims themselves?',
        },
        {
          scholar: 'Bruce M. S. Campbell',
          claim: 'Climate was an active agent, not a backdrop: a shift in the weather could change what a society was able to do.',
          mode: 'support',
          accept: ['e7-tree-rings'],
          win: 'Tree rings record a rare wet spell during the Mongol rise; more grass probably meant more horses and riders. Climate raised the steppe\'s capacity, though people decided what to do with it.',
          miss: 'Look for evidence of the weather itself.',
        },
        {
          scholar: 'M. M. Postan',
          claim: 'When plague cut the number of workers, labour grew scarce and dear: wages and rents followed the number of people on the land.',
          mode: 'support',
          accept: ['e7-ordinance', 'e7-wages'],
          win: 'The ordinance itself admits a "great scarcity of servants" demanding higher pay, and over the next century English wages rose and rents fell. Fewer people did shift the balance.',
          miss: 'Find evidence of what happened to labour and wages after 1348.',
        },
        {
          scholar: 'Robert Brenner',
          claim: 'Population did not decide the outcome by itself: lords used their power to hold labourers to the old terms, and that struggle shaped what followed.',
          mode: 'support',
          accept: ['e7-ordinance'],
          win: 'Faced with scarcity, a landholding council made it law that the able-bodied must serve at pre-plague wages, and many were prosecuted. The outcome was fought over, not automatic.',
          miss: 'Find lords using law or force against the effects of scarcity.',
        },
      ],
      synthesis: [
        'The Black Death killed perhaps a third to a half or more of Europe\'s people and devastated Egypt, Syria and other regions. Its consequences — higher wages for survivors, falling rents, revolts, the murder of Jewish communities — were real but not automatic.',
        'Brenner\'s challenge left a lasting lesson in causation: a massive shock is filtered through institutions and power. Today\'s models add climate and disease as actors and ask how all these causes worked on one another.',
      ],
      unlocks: ['c7-brenner'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have traced conquest to grass, organisation and revenge, and catastrophe to a microbe, a web of trade and the choices of lords and labourers. No single cause survived inspection.' },
    { who: 'Minerva', text: 'Next we cross an ocean. In the Americas, in Africa and on the Bosporus, great states of sun and stone are rising — and some of them will meet strangers from the sea.' },
  ],

  codex: [
    {
      id: 'c7-chinggis',
      title: 'The Rise of Chinggis Khan',
      body: [
        'Temüjin (born c. 1162; dates vary) rose from a precarious youth to unite the peoples of the Mongolian plateau. In 1206 an assembly (khuriltai) by the Onon river proclaimed him Chinggis Khan. He reorganised his followers into decimal units and an elite guard, and adopted the Uyghur script for writing Mongolian.',
        'Campaigns followed against the Xi Xia (from 1209), the Jin of northern China (from 1211) and the Khwārazmian empire (1219–21). The Mongols used terror deliberately: cities that resisted, such as Nishapur and Merv, were massacred, while those that surrendered were usually spared. Medieval casualty figures are often impossible, but the destruction was immense.',
        'Explanations combine structure (pastoral mobility, a long steppe imperial tradition), contingency (Temüjin\'s career, an unusually wet spell, divided neighbours) and triggers (Otrar, 1218). Historians also stress how much the Mongols learned from, and employed, the peoples they conquered.',
      ],
    },
    {
      id: 'c7-pax',
      title: 'The Mongol Empire and the "Pax Mongolica"',
      body: [
        'Under Chinggis\'s successors the empire reached its greatest extent, then split in the 1260s into four khanates: the Yuan in China (Qubilai proclaimed the Yuan dynasty in 1271), the Ilkhanate in Iran, the Chagatai khanate in Central Asia and the Golden Horde (the Jochid ulus) on the western steppe.',
        'In 1258 Hülegü sacked Baghdad and executed the last ʿAbbāsid caliph there. In 1260 the Mamluks of Egypt defeated a Mongol army at ʿAyn Jālūt in Palestine, halting the advance towards Egypt.',
        'Janet Abu-Lughod\'s Before European Hegemony (1989) argued that c. 1250–1350 saw an interlinked Eurasian "world system" of overlapping trade circuits with no single centre, in which Europe was one participant among several. Mongol rule protected merchants, envoys and missionaries on the overland routes.',
        'Connection had costs. The same roads carried armies, tribute and, probably, plague. "Pax" describes the conditions enjoyed by traders after conquest, not the experience of the conquered.',
      ],
    },
    {
      id: 'c7-africa',
      title: 'Mali and Great Zimbabwe',
      body: [
        'Mali emerged in the thirteenth century from Mande chiefdoms on the upper Niger. Its rulers (mansas) controlled gold from Bambuk and Bure and the routes north. The Sunjata epic, written down in the twentieth century, remembers its founding; Arabic writers, including Ibn Khaldūn, supply a list of kings.',
        'Mansa Musa\'s pilgrimage of 1324–25 dazzled Cairo; al-ʿUmarī reported that the gold spent and given away there lowered its value for years. The Catalan Atlas of c. 1375, made in Majorca, shows a crowned ruler of Mali holding a disc of gold — African wealth as seen by Mediterranean mapmakers.',
        'Far to the south-east, Great Zimbabwe, built in dry-stone masonry between about the twelfth and fifteenth centuries, was the capital of a state that traded gold and ivory to the Swahili coast; its peak was probably in the fourteenth century. It was built by ancestors of the Shona-speaking peoples.',
      ],
    },
    {
      id: 'c7-travellers',
      title: 'Travellers and Their Books',
      body: [
        'Ibn Baṭṭūṭa (1304–1368/9) left Tangier in 1325 and travelled for nearly thirty years: to Mecca, Anatolia, the Golden Horde, Delhi — where he served Sultan Muḥammad bin Tughluq as a judge — the Maldives, perhaps China, and finally Mali.',
        'His Riḥla is not a diary. Back in Morocco in the 1350s he dictated his memories to the court secretary Ibn Juzayy, who shaped the text and borrowed passages from earlier writers such as Ibn Jubayr. Scholars doubt some journeys, notably parts of the China section.',
        'Marco Polo\'s book was likewise co-written, with the romance-writer Rustichello da Pisa in a Genoese prison around 1298. Frances Wood (1995) asked whether Polo reached China at all, pointing to silences about tea and the Great Wall; Hans Ulrich Vogel (2013) replied with detailed evidence on Yuan currency, salt and revenues.',
        'The Delhi Sultanate, founded in 1206, repelled repeated Mongol invasions around 1300 and absorbed scholars, soldiers and refugees fleeing the Mongols from Central Asia and Iran.',
      ],
    },
    {
      id: 'c7-plague',
      title: 'The Great Mortality',
      body: [
        'The second plague pandemic began in Central Eurasia in the 1330s–40s, reached the Black Sea by 1346 and spread through the Mediterranean in 1347–48. By 1353 it had crossed most of Europe, North Africa and the Middle East. Contemporaries spoke of the great mortality or the pestilence; the name "Black Death" became common only centuries later.',
        'Ancient DNA confirmed Yersinia pestis in victims (from 2010; a full genome from London in 2011). Spyrou et al. (2022) traced an ancestral strain to burials of 1338–39 near Lake Issyk-Kul in the Tian Shan. Rodents and their fleas spread it; how much human fleas and lice also contributed is still debated.',
        'Mortality estimates for Europe run from about 30 to 60 per cent. Michael Dols\'s The Black Death in the Middle East (1977) documented comparable devastation in Egypt and Syria. For China and India the evidence is thin and contested.',
      ],
    },
    {
      id: 'c7-aftermath',
      title: 'After the Mortality',
      body: [
        'Many survivors gained. In England real wages rose and rents fell over the following century, despite the Ordinance (1349) and Statute (1351) of Labourers. Lords\' efforts to hold the line fed revolts such as the English Peasants\' Revolt of 1381.',
        'Fear turned to murder. Across the Holy Roman Empire and beyond, Jews were accused of poisoning wells and whole communities were killed; in Strasbourg in February 1349 hundreds of Jews were burned. Pope Clement VI issued bulls in 1348 condemning the accusations, pointing out that Jews died of plague too.',
        'In China, whether plague struck in the 1340s–50s is uncertain, but floods, famine and rebellion shattered Mongol rule. Zhu Yuanzhang, a former monk and Red Turban rebel, founded the Ming dynasty in 1368.',
      ],
    },
    {
      id: 'c7-brenner',
      title: 'The Brenner Debate',
      body: [
        'Robert Brenner\'s 1976 article in Past and Present challenged the dominant demographic ("neo-Malthusian") explanation of late-medieval change associated with M. M. Postan and Emmanuel Le Roy Ladurie.',
        'His key comparison: similar population collapse led towards peasant freedom in England and western Europe, but towards a harsher "second serfdom" in much of eastern Europe. The difference, he argued, lay in class relations — the organisation and power of lords and peasants.',
        'Critics accused Brenner of neglecting demography and simplifying regional evidence; admirers saw a model of comparative causation. The essays were collected in T. H. Aston and C. H. E. Philpin (eds.), The Brenner Debate (1985).',
      ],
    },
  ],

  cards: [
    { id: 'd7-k1', q: 'When and where was Temüjin proclaimed Chinggis Khan?', a: 'In 1206, at an assembly (khuriltai) by the Onon river.' },
    { id: 'd7-k2', q: 'What did Pederson et al. (2014) find in Mongolian tree rings?', a: 'An unusually wet spell during the early thirteenth-century Mongol rise, likely boosting grass and horses — a contributing factor.' },
    { id: 'd7-k3', q: 'What happened at Otrar in 1218?', a: 'Its governor had a Mongol-sponsored merchant caravan killed and robbed — the trigger of the war with Khwārazm.' },
    { id: 'd7-k4', q: 'Why is Juvaynī\'s "punishment of God" speech a lesson in causation?', a: 'It gives a providential explanation that suited a Muslim official serving the Mongols; actors\' causes are evidence, not analysis.' },
    { id: 'd7-k5', q: 'What happened in 1258 and in 1260?', a: 'Hülegü sacked Baghdad (1258); the Mamluks defeated a Mongol army at ʿAyn Jālūt (1260).' },
    { id: 'd7-k6', q: 'What did Janet Abu-Lughod argue in Before European Hegemony (1989)?', a: 'That c. 1250–1350 saw a multi-centred Eurasian world system, with Europe only one region among several.' },
    { id: 'd7-k7', q: 'When did Mansa Musa pass through Cairo, and what did al-ʿUmarī report?', a: 'In 1324, on his hajj; his lavish spending lowered the value of gold in Cairo for years.' },
    { id: 'd7-k8', q: 'How was Ibn Baṭṭūṭa\'s Riḥla produced?', a: 'He dictated it in Morocco in the 1350s to Ibn Juzayy, who shaped it and borrowed from earlier travel writing.' },
    { id: 'd7-k9', q: 'Who argued over whether Marco Polo reached China?', a: 'Frances Wood (1995) doubted it; Hans Ulrich Vogel (2013) defended it with evidence on Yuan currency, salt and revenues.' },
    { id: 'd7-k10', q: 'Where did Spyrou et al. (2022) find an ancestral Black Death strain?', a: 'In burials of 1338–39 near Lake Issyk-Kul in the Tian Shan, in today\'s Kyrgyzstan.' },
    { id: 'd7-k11', q: 'What did the Ordinance of Labourers (1349) try to do?', a: 'Hold wages to pre-plague levels and compel able-bodied people under sixty to work for whoever required them.' },
    { id: 'd7-k12', q: 'What was Robert Brenner\'s central argument (1976)?', a: 'Class relations, not population alone, explain why serfdom declined in the west but intensified in the east after the plague.' },
  ],

  curiosities: [
    { id: 'q7-tripitaka', title: 'Eighty thousand printing blocks', text: 'After Mongol invaders burned Korea\'s first set of Buddhist-canon printing blocks in 1232, the Goryeo court had a new set carved, c. 1236–51, partly as a plea for protection. More than 80,000 woodblocks survive at Haeinsa temple.' },
    { id: 'q7-bar-sauma', title: 'Marco Polo in reverse', text: 'In 1287–88 Rabban Bar Sauma, a monk of the Church of the East from near Khanbaliq (Beijing), travelled west as envoy of the Ilkhan Arghun, seeking allies against the Mamluks. He met the kings of France and England and the new pope; no alliance followed.' },
    { id: 'q7-majapahit', title: 'The invasion that made an empire', text: 'In 1293 a Mongol fleet landed in Java to punish King Kertanagara, who had mistreated Qubilai\'s envoy, but he was already dead. His son-in-law Raden Wijaya used the invaders to defeat the usurper, then drove them out and founded Majapahit.' },
  ],

  readings: [
    { author: 'Timothy May', title: 'The Mongol Conquests in World History', year: 2012, level: 'start', note: 'A clear, global account of the conquests and their consequences.' },
    { author: 'Ross E. Dunn', title: 'The Adventures of Ibn Battuta: A Muslim Traveler of the 14th Century', year: 1986, level: 'start', note: 'The Riḥla in context, with a sharp eye on how the text was made.' },
    { author: 'Janet L. Abu-Lughod', title: 'Before European Hegemony: The World System A.D. 1250–1350', year: 1989, level: 'core', note: 'The classic argument for a multi-centred thirteenth-century world economy.' },
    { author: 'Michael W. Dols', title: 'The Black Death in the Middle East', year: 1977, level: 'core', note: 'The plague beyond Europe, and how Muslim societies understood it.' },
    { author: 'David Herlihy', title: 'The Black Death and the Transformation of the West', year: 1997, level: 'core', note: 'Short, influential lectures on the plague\'s long-term consequences.' },
    { author: 'Monica H. Green (ed.)', title: 'Pandemic Disease in the Medieval World: Rethinking the Black Death', year: 2015, level: 'deep', note: 'How genetics, archaeology and history are rewriting the pandemic.' },
    { author: 'T. H. Aston & C. H. E. Philpin (eds.)', title: 'The Brenner Debate: Agrarian Class Structure and Economic Development in Pre-Industrial Europe', year: 1985, level: 'deep', note: 'The whole controversy in one volume.' },
    { author: 'Bruce M. S. Campbell', title: 'The Great Transition: Climate, Disease and Society in the Late-Medieval World', year: 2016, level: 'deep', note: 'Nature as an active cause in the fourteenth-century crisis.' },
  ],
};
