import type { Age } from '../types';

export const age11: Age = {
  id: 'extremes',
  num: 11,
  title: 'The Age of Extremes',
  subtitle: 'World wars, genocide, decolonisation and the Cold War',
  span: '1914 – 1991',
  focus: { lon: 13.4, lat: 52.52, label: 'Berlin' },
  scene: 'winter-ruins',
  skill: 'ethics',

  intro: [
    { who: 'Minerva', text: 'Berlin, in winter. This city held the whole century: the Kaiser\'s capital, a fragile republic, Hitler\'s chancellery, a divided city — and, in November 1989, crowds pulling down a wall.' },
    { who: 'Minerva', text: 'Eric Hobsbawm called 1914–1991 the Age of Extremes (1994). This memory contains world wars, genocide and famine. We will name what happened precisely — without spectacle and without euphemism.' },
    { who: 'Minerva', text: 'Your skill here is ethics and memory: how to judge the past responsibly, and how societies decide what to remember and what to forget.' },
  ],

  lesson: {
    title: 'Ethics & Memory: Judging Without Distorting',
    lines: [
      { who: 'Minerva', text: 'Historians cannot avoid judgement, but judgement comes last. First reconstruct what people knew, believed and could choose.' },
      { who: 'Minerva', text: 'Beware presentism. In 2002 Lynn Hunt warned against reading the past only through present moral and political concerns. Understand a past world on its own terms before you judge it.' },
      { who: 'Minerva', text: 'Yet context is not an alibi. Ask what alternatives existed and who objected at the time. Refusers, critics and victims show that other choices were possible.' },
      { who: 'Minerva', text: 'Separate explanation from excuse. Showing how ordinary people came to kill does not make them less responsible; it shows how they used the choices they had.' },
      { who: 'Minerva', text: 'Memory is not history. Pierre Nora contrasted living memory with history\'s critical reconstruction; memorials, anniversaries and textbooks are "sites of memory" that fix what a society chooses to recall.' },
      { who: 'Minerva', text: 'Some questions have no two sides. Where evidence is overwhelming — as for the Holocaust — denial is not an interpretation but a falsification, and a historian says so plainly.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd11-sepoy',
      name: 'Sepoy',
      role: 'Imagined echo · Indian Corps, Flanders · 1915',
      imagined: true,
      look: { skin: '#8a5a38', robe: '#7a6e48', trim: '#4f4129', hair: '#141010', hat: 'turban', prop: 'scroll' },
      lines: [
        { text: 'We crossed the black water to France in 1914, two divisions of us, and went into the line before winter. The cold here is like nothing in the Punjab.' },
        { text: 'I cannot write, so a comrade writes my letters home. We choose our words carefully: everyone knows the censor reads them.' },
        { who: 'Minerva', text: 'The censor of Indian mails copied and translated extracts to watch morale. Those translations survive in London and are among our best sources for these men — filtered twice, by the scribe and by the censor.' },
        { who: 'Minerva', text: 'Well over a million Indians served as soldiers and labourers in the war. Roughly 200,000 West Africans were recruited into France\'s army, and some 140,000 Chinese labourers worked behind the Western Front.' },
        { who: 'Minerva', text: 'In East Africa hundreds of thousands of African porters were conscripted, and very many died. Then the influenza of 1918–19 killed somewhere between about 17 and 50 million people — probably more than the war.' },
        { who: 'Minerva', text: 'This sepoy is a composite. His crossing, the cold and the censor are documented; his feelings are my reconstruction from censored letters, which tell us what men chose to say, not all they felt.' },
      ],
      question: {
        id: 'd11-sepoy-q',
        prompt: 'For decades colonial soldiers barely featured in European commemoration of 1914–18. What best explains this?',
        options: [
          { text: 'States and veterans\' groups built commemoration as national story, and imperial racial hierarchies shaped whose sacrifice was honoured.', correct: true, feedback: 'Yes. Memory is made, not given. Since the centenary of 2014–18, museums and memorials have begun to include these men.' },
          { text: 'Their part was small: colonial troops were mostly kept in reserve or in labour units, far from the decisive fighting on the Western Front.', feedback: 'Indian divisions went into the line in France in 1914, and more than a million Indians and hundreds of thousands of Africans served. Memory did not match their part.' },
          { text: 'Almost no records of them survive: most could not write, and the armies kept few files on colonial troops, so historians had little to use.', feedback: 'Many survive: the censor\'s translated letters, war diaries, photographs, pension files. The question is who chose to use them.' },
          { text: 'The veterans themselves wished to be forgotten, seeing service for the empire as shameful once nationalism grew.', feedback: 'There is no evidence of this. Veterans in India, Senegal and elsewhere campaigned for recognition and pensions.' },
        ],
        explanation: 'Ask of any memorial or national story: who is included, who is left out, and who decided?',
        skill: 'ethics',
      },
      unlocks: ['c11-great-war'],
      evidence: [
        { id: 'e11-censor', title: 'Censored Indian letters', kind: 'text', origin: 'Censor of Indian mails, France · 1914–18', text: 'The censor copied and translated extracts from Indian soldiers\' letters to watch morale. The translations survive in London and are among the best sources for these men.', caveat: 'Filtered twice: by the comrade who wrote for men who could not, and by the censor every writer knew would read it.' },
        { id: 'e11-empire', title: 'An imperial war effort', kind: 'data', origin: 'British and French empires · 1914–18', text: 'Well over a million Indians served as soldiers and labourers; roughly 200,000 West Africans were recruited into France\'s army; some 140,000 Chinese labourers worked behind the Western Front.', caveat: 'Counts of service from imperial records: they cannot say what the war meant to these men, or how freely each one went.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd11-amritsar',
      challenge: {
        type: 'perspective',
        title: 'Four accounts of Amritsar',
        prompt: 'On 13 April 1919, at the Jallianwala Bagh in Amritsar, troops under Brigadier-General Reginald Dyer fired on a crowd gathered in defiance of a ban on meetings. Hear each account, then judge them point by point.',
        event: 'The Jallianwala Bagh, Amritsar · 13 April 1919',
        witnesses: [
          {
            name: 'Reginald Dyer',
            role: 'The brigadier-general who gave the order: his report to his superiors (August 1919) and his evidence to the official inquiry (November 1919)',
            look: { skin: '#f0c8a0', robe: '#8a7a50', trim: '#c8a040', hair: '#c8c4c0', hat: 'cap', prop: 'none', elder: true },
            account: 'I entered the Bagh with some fifty riflemen and opened fire at once, without warning. About 1,650 rounds were fired. It was no longer a question of merely dispersing the crowd, but of producing a sufficient "moral effect" throughout the Punjab.',
            isParaphrase: true,
          },
          {
            name: 'Survivors in the crowd',
            role: 'A composite of the statements gathered in 1919–20 by the Indian National Congress\'s own inquiry, which published hundreds of them',
            account: 'There was no warning. The soldiers took up position and began to fire. People ran for the few narrow ways out and tried to climb the walls; some jumped into the well. The firing went on while the crowd was fleeing.',
            isParaphrase: true,
          },
          {
            name: 'The Hunter Committee',
            role: 'The government\'s Disorders Inquiry Committee, 1919–20: five British and three Indian members, who split into majority and minority reports',
            look: { skin: '#e0b48f', robe: '#2a2a3a', trim: '#e8e0d0', hair: '#4a3020', hat: 'none', prop: 'book' },
            account: 'The official figure is 379 dead, with many more wounded. The crowd was unarmed. General Dyer fired without warning, and went on firing after the crowd had begun to disperse; both acts are open to criticism.',
            isParaphrase: true,
          },
          {
            name: 'Ratan Devi',
            role: 'A widow of Amritsar whose husband died in the Bagh: her statement to the Congress inquiry',
            look: { skin: '#a87050', robe: '#e8e0d0', trim: '#d8c8a8', hair: '#1a1418', hat: 'veil', prop: 'none' },
            account: 'When I heard the firing I went to the Bagh to look for my husband. I found him among the dead. No one came to help. I stayed by his body all night, keeping the dogs away with a bamboo stick. It is hard to describe what happened to me that night in the Bagh.',
            isParaphrase: true,
          },
        ],
        points: [
          {
            question: 'Was the crowd warned before the troops fired?',
            answer: 'agree',
            why: 'They corroborate. Dyer, who had every reason to claim he gave a warning, admits he did not, and the survivors say the same. When witnesses with opposite interests agree, the point is secure.',
            miss: 'Look at what more than one witness says here, and at which of them had a reason to say otherwise.',
          },
          {
            question: 'How many people died?',
            answer: 'unknown',
            why: 'No one counted that night. The official 379 is widely thought too low; the Congress inquiry judged that 1,000 was "by no means an exaggerated calculation". The sources fix a range, not a number.',
            miss: 'Is any of these a full count made at the time? An official figure is still a source, made by someone, in some way.',
          },
          {
            question: 'What did Dyer mean the firing to achieve?',
            answer: 0,
            why: 'Dyer. A person\'s own statement is the best evidence of the purpose they avowed: he wrote of a "moral effect" across the Punjab, not mere dispersal, and his actions, firing for about ten minutes, fit his words.',
            miss: 'Intentions are inward. Who alone could tell us what the order was meant to do, and do his actions match his words?',
          },
          {
            question: 'What was the night after like for the families of the dead?',
            answer: 3,
            why: 'Ratan Devi. She was there through that night, and her testimony keeps what reports and counts leave out: grief, fear, and the dead left lying in the Bagh.',
            miss: 'Which of these voices was in the Bagh after the soldiers had gone?',
          },
        ],
        reconstructions: [
          {
            text: 'Soldiers opened fire without warning on an unarmed crowd to make an example across the Punjab. Hundreds died, perhaps over 1,000, and the bodies lay in the Bagh all night.',
            correct: true,
            feedback: 'Yes. It rests on Dyer\'s own admissions, the survivors\' agreement with them, a death toll given honestly as a range, and Ratan Devi\'s account of the night.',
          },
          {
            text: 'The official figure of 379 dead came from the government\'s own inquiry, which heard General Dyer himself; as an official finding, made after long hearings, it settles the toll.',
            feedback: 'An official figure is still a source. No one counted that night, 379 is widely thought too low, and the Congress inquiry judged a thousand no exaggeration.',
          },
          {
            text: 'Dyer\'s account should be set aside, since a perpetrator cannot be trusted. The survivors and Ratan Devi, who were in the Bagh, can tell us what happened there and how many died.',
            feedback: 'No. Dyer\'s admissions against his own interest, that he gave no warning and what he meant to achieve, are among the strongest evidence we have.',
          },
          {
            text: 'A nervous officer, fearing a rising, fired in a moment of panic. The terrible toll — an accident of the crowded, walled ground — was not something anyone had intended.',
            feedback: 'Dyer\'s own words rule this out: he fired for about ten minutes, without warning, to produce a "moral effect" across the Punjab. That was a decision, not panic.',
          },
        ],
        explanation: 'Perspective is not relativism. Witnesses are placed to know different things: the commander his purpose, the crowd the firing, the bereaved the night. Weigh each account on the point where it is strong.',
        skill: 'perspective',
      },
      evidence: [
        { id: 'e11-dyer', title: 'Dyer\'s admissions', kind: 'testimony', origin: 'Before the Hunter Committee · November 1919', text: 'Dyer told the official inquiry that he fired on the crowd in the Jallianwala Bagh without warning, and wrote that his aim was a "moral effect" across the Punjab, not merely to disperse it.', caveat: 'A perpetrator explaining himself: strong on what he admits and intended, but neither a count of the dead nor a view from the crowd.' },
      ],
    },
    {
      kind: 'source',
      id: 'd11-wannsee',
      source: {
        title: 'Minutes of the Wannsee Conference',
        creator: 'Reich Security Main Office (drafted by Adolf Eichmann for Reinhard Heydrich)',
        date: '20 January 1942',
        origin: 'Villa at Am Großen Wannsee 56–58, Berlin',
        kind: 'Typed minutes, stamped secret',
        translation: 'Close paraphrase of the English translation prepared for the Nuremberg war-crimes trials',
        isParaphrase: true,
        excerpt:
          'Heydrich announced that he had been charged with preparing the "final solution of the Jewish question" in Europe. Emigration, he said, had now been replaced, with the Führer\'s prior approval, by the evacuation of the Jews to the East. A table counted some eleven million Jews, including those of Britain and neutral states. In the course of the final solution, Jews fit for work would be taken east in large labour columns, separated by sex, to build roads, and a large part would doubtless fall away through natural diminution. Any final remnant — being the most resistant — would have to be treated accordingly, lest it become the seed of a Jewish revival.',
        provenance:
          'Thirty copies were made. Only one is known to survive — copy no. 16, sent to Martin Luther of the Foreign Office. It came to light among captured Foreign Office files in 1947 and was used as evidence at Nuremberg. The villa is now a memorial and education centre.',
        context:
          'Fifteen senior SS, Party and government officials attended. Mass shootings of Jews in the occupied Soviet Union had begun in June 1941, and gassings at Chełmno in December 1941. The meeting coordinated and extended a genocide already under way; it did not begin it.',
      },
      questions: [
        {
          id: 'd11-wannsee-q1',
          prompt: 'The minutes speak of "evacuation", "natural diminution" and a remnant to be "treated accordingly". How should a historian read this language?',
          options: [
            { text: 'As bureaucratic euphemism for genocide — decoded by context and by participants\' later testimony — and in itself a sign of a wish to conceal.', correct: true, feedback: 'Yes. At his trial in 1961 Eichmann testified that the talk had been blunter than the edited minutes. Euphemism is evidence, not innocence.' },
            { text: 'Literally, as plans for resettlement and forced labour in the East; mass murder came later, when deportation proved impractical in wartime.', feedback: 'Read in context — shootings and gassings already under way since 1941, a remnant to be "treated accordingly" — the literal reading collapses.' },
            { text: 'As too ambiguous to stand as evidence on their own: without explicit words for killing, the minutes cannot show an intent to murder.', feedback: 'The vagueness was deliberate, but historians read documents in series and against other evidence. Together they leave no real doubt.' },
            { text: 'As one note-taker\'s private gloss: Eichmann\'s phrasing reflects his own views, not the policy that the officials agreed at the table.', feedback: 'These were official minutes, drafted for Heydrich and circulated to the participants\' ministries — an institutional record, not a private gloss.' },
          ],
          explanation: 'Perpetrators rarely name their crimes. Read euphemism in context and against other sources; the effort to disguise is itself evidence.',
          skill: 'ethics',
        },
        {
          id: 'd11-wannsee-q2',
          prompt: 'Did the Wannsee Conference "decide" on the Holocaust?',
          options: [
            { text: 'No. Shootings and gassings began in 1941, and the meeting organised their spread across the continent; when the decision took shape is debated.', correct: true, feedback: 'Right. Most historians see a series of escalating decisions in 1941, with Wannsee coordinating a policy already being carried out.' },
            { text: 'Yes. It was the moment the Holocaust was decided: the officials agreed there to murder Europe\'s Jews — the "final solution" — and set it in motion.', feedback: 'A common belief, but the shootings in the Soviet Union from June 1941 and the gassings at Chełmno in December came first.' },
            { text: 'No. The record shows the killing was not centrally coordinated; it grew from local initiatives in the East, and Berlin learned of it afterwards.', feedback: 'Local initiative mattered, but this very meeting is evidence of central coordination between the SS, the Party and the ministries.' },
          ],
          explanation: 'Distinguish decision, coordination and implementation. A famous document is not always the turning point it is taken to be.',
          skill: 'historiography',
        },
        {
          id: 'd11-wannsee-q3',
          prompt: 'Deniers make much of the absence of a single signed order from Hitler. How do historians answer?',
          options: [
            { text: 'With converging independent evidence, as in Irving v Lipstadt: minutes like these, perpetrators\' and survivors\' testimony, demography, the camps.', correct: true, feedback: 'Yes. History rests on many sources that corroborate one another, not on one "smoking gun". The judge found that Irving had distorted evidence.' },
            { text: 'By arguing that a written order must once have existed and was destroyed in 1945 — so that its absence is itself the evidence of a cover-up.', feedback: 'An argument from silence proves nothing either way. Historians need no lost order: the case rests on many surviving sources that corroborate one another.' },
            { text: 'By conceding that, without a signed order, Hitler\'s own part remains unproven; the guilt of the SS, and of the officials who met at Wannsee, is clear.', feedback: 'No. Few events rest on one document. Hitler\'s part is shown by many converging sources; the minutes themselves cite the Führer\'s prior approval.' },
            { text: 'By declining to debate deniers on the evidence, since engaging their arguments, in court or in print, lends them a legitimacy they lack.', feedback: 'Historians do not treat denial as a legitimate view, but they can and do show exactly how it falsifies the evidence — as in court against Irving.' },
          ],
          explanation: 'Corroboration answers denial: many independent sources, made for different purposes, all pointing the same way.',
          skill: 'ethics',
        },
      ],
      unlocks: ['c11-holocaust'],
      evidence: [
        { id: 'e11-wannsee', title: 'The Wannsee minutes', kind: 'text', origin: 'Am Großen Wannsee, Berlin · 20 January 1942', text: 'Fifteen senior SS, Party and ministry officials met; Heydrich said he had been charged with the "final solution". The minutes, drafted by Eichmann and sent to the ministries, disguise murder as "evacuation".', caveat: 'Euphemistic by design and edited for circulation. Of thirty copies only one, no. 16, is known to survive, found among Foreign Office files in 1947.' },
        { id: 'e11-before', title: 'Killing before Wannsee', kind: 'site', origin: 'Occupied Soviet Union; Chełmno, occupied Poland · 1941', text: 'Mass shootings of Jews in the occupied Soviet Union began in June 1941, and gassing at Chełmno in December 1941 — before the officials met at Wannsee.', caveat: 'Shows the genocide was under way before the meeting; it does not by itself date when or how the decision for total murder took shape.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd11-accra',
      name: 'History teacher',
      role: 'Imagined echo · Accra, Ghana · March 1957',
      imagined: true,
      look: { skin: '#4a2a1a', robe: '#d9a53a', trim: '#2f7a4a', hair: '#121010', hat: 'none', prop: 'book' },
      lines: [
        { text: 'At midnight Kwame Nkrumah stood before the crowd at the Old Polo Ground and told us that the battle had ended and Ghana was free for ever.' },
        { text: 'The new state took its name from ancient Ghana, the West African empire of Wagadu. My pupils now ask about Asante and the Akan states, not only about British governors.' },
        { who: 'Minerva', text: 'Ghana\'s independence became a symbol across Africa and its diaspora. In 1960 alone seventeen African states became independent. At Bandung in 1955, Asian and African states had met to claim a voice outside the Cold War blocs.' },
        { who: 'Minerva', text: 'Decolonisation was also war. In Algeria (1954–62) French forces used torture and mass internment; estimates of Algerian deaths run from a few hundred thousand to the official Algerian figure of 1.5 million.' },
        { who: 'Minerva', text: 'In Kenya\'s Mau Mau Emergency (1952–60) Britain detained tens of thousands without trial. In 2011 a lawsuit by Kenyan survivors forced the release of colonial files secretly kept at Hanslope Park. Others had been destroyed.' },
        { who: 'Minerva', text: 'The teacher is a composite; the ceremony, the name and the files are documented. Notice how the missing files once made colonial violence look smaller than it was.' },
      ],
      question: {
        id: 'd11-accra-q',
        prompt: 'What is the chief lesson of these "migrated archives" for historians?',
        options: [
          { text: 'Silence in an archive can be manufactured: states hide and destroy records, so gaps must be investigated rather than read as absence.', correct: true, feedback: 'Yes. Historians such as Caroline Elkins and David Anderson had relied on survivors and scattered records; the files corroborated much of their work.' },
          { text: 'Official archives are complete if you search long enough: the Hanslope files, kept since independence, were waiting all along for a historian to ask.', feedback: 'The files were secretly kept from researchers, and others were destroyed at independence. It took a lawsuit by survivors to force their release.' },
          { text: 'Survivors\' testimony counts for little until documents confirm it; the Mau Mau claims became history when the files were released.', feedback: 'Survivors pointed to abuses that the files later confirmed. Testimony and documents test each other.' },
          { text: 'Historians of the Emergency had exaggerated colonial violence, and the released files, from Hanslope Park, revised their figures downwards.', feedback: 'The released files tended to confirm, not weaken, accounts of systematic abuse in the detention camps.' },
        ],
        explanation: 'Ask of every archive who made it, who kept it and what was removed. Absence of evidence is not evidence of absence — least of all when someone had reasons to destroy it.',
        skill: 'ethics',
      },
      unlocks: ['c11-decolonisation'],
      evidence: [
        { id: 'e11-migrated', title: 'The migrated archives', kind: 'text', origin: 'Hanslope Park, England · revealed 2011', text: 'A lawsuit by Kenyan survivors of the Mau Mau Emergency forced Britain to release colonial files secretly kept at Hanslope Park. They tended to confirm survivors\' accounts of systematic abuse in detention.', caveat: 'Other files were destroyed at independence, so even the released archive is a selection made by the officials it records.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd11-july',
      challenge: {
        type: 'causes',
        title: 'Why August 1914?',
        prompt: 'Sort each factor in the outbreak of the First World War: structural, contingent, trigger — or red herring.',
        factors: [
          { text: 'Two armed alliance blocs: Germany and Austria-Hungary against France and Russia, with Britain tied by ententes', role: 'structural', note: 'Alliances helped turn a Balkan quarrel into a continental war, but did not make war inevitable: Italy, allied to Germany, stayed out in 1914.' },
          { text: 'War plans demanding rapid mobilisation, such as Germany\'s plan to defeat France first by marching through Belgium', role: 'structural', note: 'Military timetables compressed decision-making and made mobilisation look like war itself.' },
          { text: 'Balkan nationalism, and Austria-Hungary\'s fear for its survival after the Balkan Wars of 1912–13', role: 'structural', note: 'Serbia\'s growth alarmed Vienna; South Slav nationalism threatened a multinational empire.' },
          { text: 'Germany\'s "blank cheque" of unconditional support to Austria-Hungary, 5–6 July 1914', role: 'contingent', note: 'A choice made in Berlin, central to Fritz Fischer\'s case for German responsibility.' },
          { text: 'Austria-Hungary\'s ultimatum to Serbia on 23 July, framed to be hard to accept', role: 'contingent', note: 'Vienna chose a confrontation that risked Russian intervention.' },
          { text: 'Russia\'s general mobilisation on 30 July', role: 'contingent', accept: ['trigger'], note: 'A decision Christopher Clark weighs heavily; it set off German mobilisation and war plans. Calling it the trigger of the continental war is also defensible.' },
          { text: 'The assassination of Archduke Franz Ferdinand by Gavrilo Princip at Sarajevo, 28 June 1914', role: 'trigger', note: 'The spark. Without it the July Crisis would not have happened then — but earlier Balkan crises had passed without war.' },
          { text: 'Anglo-German rivalry over the Berlin–Baghdad railway, largely settled by terms initialled in June 1914', role: 'red-herring', note: 'Old textbooks filed it under imperialism, but Britain and Germany had just settled this quarrel. Rivalry outside Europe was easing; the war came out of a Balkan crisis.' },
          { text: 'The assassination of the French socialist leader Jean Jaurès in Paris, 31 July 1914', role: 'red-herring', note: 'An assassination in July, but not a trigger. Jaurès, a voice for peace, was shot after Russia\'s general mobilisation; his death changed no government\'s decision, and French socialists rallied to the war.' },
        ],
        explanation: 'Causes are not blame. Fischer (1961) stressed German aims; Clark (2012) spread responsibility across capitals. Sorting causes is an argument; judging guilt is a further step.',
        skill: 'ethics',
      },
      evidence: [
        { id: 'e11-july', title: 'Choices in July 1914', kind: 'scholarship', origin: 'The July Crisis, Europe · 1914', text: 'Alliances and war plans were structures, but war came through choices: Germany\'s "blank cheque", Vienna\'s ultimatum, Russia\'s general mobilisation. Italy, Germany\'s ally, stayed out in 1914.', caveat: 'Sorting causes is an argument, and causes are not blame: Fischer stressed Berlin\'s aims, Clark spread responsibility across capitals.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd11-partition',
      name: 'Oral historian',
      role: 'Imagined echo · Delhi and Lahore · 1990s',
      imagined: true,
      look: { skin: '#a8744d', robe: '#7a2e3a', trim: '#e0c070', hair: '#2a1a14', hat: 'none', prop: 'tablet' },
      lines: [
        { text: 'For fifty years Partition was told as high politics: Mountbatten, Nehru, Jinnah, and a boundary drawn by Cyril Radcliffe in about five weeks.' },
        { text: 'So I sat with families in Delhi and in Lahore and asked what happened to them in 1947. Many had never told their own children.' },
        { who: 'Minerva', text: 'Partition displaced perhaps 10 to 20 million people. Estimates of the dead range from about 200,000 to 2 million; the uncertainty is itself a product of chaos and of what states chose to count.' },
        { who: 'Minerva', text: 'Women were targeted. Commonly cited estimates put abductions at around 75,000–100,000, and some women were killed by their own families in the name of "honour". Survivors often kept silent for decades.' },
        { who: 'Minerva', text: 'Oral history recovered what the files left out. Urvashi Butalia\'s The Other Side of Silence (1998), and work by Ritu Menon and Kamla Bhasin, made women\'s experiences central.' },
        { who: 'Minerva', text: 'This interviewer is a composite. Testimony given fifty years on is evidence of memory as well as events; Alessandro Portelli argued that is a strength. Corroborate the facts; respect the meanings.' },
      ],
      question: {
        id: 'd11-partition-q',
        prompt: 'An elderly witness dates her family\'s flight to a month that does not match the official record. What should the oral historian do?',
        options: [
          { text: 'Compare her dating with other accounts, note the mismatch, and treat her story as a window on experience and on remembering.', correct: true, feedback: 'Yes. A misremembered date does not cancel a memory of violence; it shows how memory works. Corroborate, record and interpret.' },
          { text: 'Set the testimony aside: given fifty years on, it is evidence of memory, not of events, and a wrong date shows it.', feedback: 'Memory is evidence of events as well, and its slips can be studied. A wrong date does not cancel a memory of violence; written records contain errors too.' },
          { text: 'Correct the date in the transcript to match the official record, so that readers are not distracted from the substance of her story.', feedback: 'Never alter testimony. Record what was said and annotate it; the discrepancy may itself be evidence of how memory works.' },
          { text: 'Trust her date over the files, which left out so much: records of 1947 were made amid chaos by states with reasons to distort.', feedback: 'The record may be wrong — but test both. Distrust of the state is no reason simply to reverse your trust.' },
        ],
        explanation: 'Oral history is a source like any other: corroborate where you can, preserve what was said, and treat memory itself as historical evidence.',
        skill: 'ethics',
      },
      unlocks: ['c11-memory'],
      evidence: [
        { id: 'e11-partition', title: 'Partition testimony', kind: 'testimony', origin: 'India and Pakistan · recorded decades after 1947', text: 'Oral historians such as Urvashi Butalia, Ritu Menon and Kamla Bhasin recorded survivors, many of whom had never told their own children, recovering women\'s experiences that the files left out.', caveat: 'Testimony given fifty years on is evidence of memory as well as of events: corroborate the facts, and respect the meanings.' },
      ],
    },
    {
      kind: 'source',
      id: 'd11-archive',
      source: {
        title: 'The Oyneg Shabes Archive: Ringelblum on its aims',
        creator: 'Emanuel Ringelblum (1900–1944), historian',
        date: 'Warsaw ghetto, c. 1942–43',
        origin: 'Warsaw, German-occupied Poland',
        kind: 'Essay (in Yiddish) describing a clandestine archive',
        translation: 'Close paraphrase based on the English translations quoted in Samuel D. Kassow, Who Will Write Our History? (2007)',
        isParaphrase: true,
        excerpt:
          'We tried to gather material on every side of Jewish life in the war, and to see the same events through the eyes of many people — workers and intellectuals, religious and secular, adults and children. Comprehensiveness was the first principle of our work; objectivity the second. We wanted to convey the whole truth, however bitter, in faithful and unadorned pictures.',
        provenance:
          'The archive — diaries, essays, surveys, children\'s writing, posters, ration cards, German decrees — was buried in metal boxes and milk cans in 1942–43. Two caches were recovered from the ruins after the war; a third has never been found. It is held by the Jewish Historical Institute in Warsaw.',
        context:
          'From 1940 Ringelblum led a secret group, code-named Oyneg Shabes ("Joy of the Sabbath"), that documented the ghetto as it was being destroyed. Most of its members were murdered; Ringelblum was killed in 1944. Its records are among the most important testimony created by the victims of the Holocaust.',
      },
      questions: [
        {
          id: 'd11-archive-q1',
          prompt: 'The Wannsee minutes and the Oyneg Shabes archive concern the same genocide. Why does a historian need both?',
          options: [
            { text: 'Perpetrators\' papers show the planning, victims\' records experience, agency and meaning. A history from killers\' paperwork alone repeats their view.', correct: true, feedback: 'Yes. Saul Friedländer called for an "integrated history" that brings victims\' voices into the account of policy.' },
            { text: 'The perpetrators\' documents are the more objective, being official records made at the time for no outside audience; victims\' writings come second.', feedback: 'Perpetrator records were written in euphemism for bureaucratic ends and edited for circulation. No kind of source is objective by default.' },
            { text: 'The victims\' records are more truthful, so the perpetrators\' euphemistic minutes can be set aside now that the ghetto\'s own testimony has been recovered.', feedback: 'Victims\' testimony is indispensable, but decisions and machinery must also be traced in the perpetrators\' records.' },
          ],
          explanation: 'Ask whose sources a history is built from. Including the persecuted is a matter of accuracy as well as of ethics.',
          skill: 'ethics',
        },
        {
          id: 'd11-archive-q2',
          prompt: 'Ringelblum demanded comprehensiveness and objectivity while his community was being murdered. What does this suggest about objectivity?',
          options: [
            { text: 'That being objective can mean fidelity to the facts and breadth of witness, not indifference, so commitment and rigour can go well together.', correct: true, feedback: 'Yes. He was not neutral about Nazism; he was determined that the record be accurate and full enough to be believed.' },
            { text: 'That he set his own feelings aside, recording the destruction of his community with an outsider\'s detachment — "faithful and unadorned".', feedback: 'He and his colleagues risked and lost their lives for the archive. Objectivity here was a discipline of method, not detachment.' },
            { text: 'That objectivity is impossible for victims; the archive is best read as moving testimony of suffering, not as evidence.', feedback: 'The archive is itself a counter-example: a deliberate and largely successful pursuit of a truthful record under the worst conditions.' },
          ],
          explanation: 'Objectivity is not neutrality. A historian can hold strong moral convictions and still be bound by the evidence.',
          skill: 'ethics',
        },
        {
          id: 'd11-archive-q3',
          prompt: 'Parts of the archive were damaged by water before recovery, and the third cache is lost. How should this shape historians\' claims?',
          options: [
            { text: 'State what is missing, do not treat what survived as the whole picture, and make the gaps part of the archive\'s history.', correct: true, feedback: 'Right. Survival is itself an event to be explained.' },
            { text: 'Treat what survives as representative: the caches were gathered on the same principles, so the lost third probably held similar material.', feedback: 'There is no reason to assume so. Shared aims do not guarantee similar contents; the lost cache may have held quite different material.' },
            { text: 'Draw no firm conclusions until the third cache is found, since what it holds may overturn them.', feedback: 'Historians always work with incomplete records. The task is to make claims proportionate to what survives.' },
          ],
          explanation: 'Every archive is a survivor. Say what is missing and why, and fit the strength of your claim to the record.',
          skill: 'evidence',
        },
      ],
      evidence: [
        { id: 'e11-oyneg', title: 'The Oyneg Shabes archive', kind: 'text', origin: 'Warsaw ghetto · 1940–43', text: 'Ringelblum\'s secret group gathered diaries, essays, surveys and children\'s writing to record the ghetto through many eyes as it was being destroyed, aiming at comprehensiveness and objectivity.', caveat: 'Buried in boxes and milk cans: two caches were recovered, parts damaged by water, and a third has never been found.' },
      ],
    },
    {
      kind: 'seminar',
      id: 'd11-seminar',
      title: 'Counting the Great Famine',
      region: 'East Asia',
      question: 'How many died in China\'s Great Leap famine, how do we know, and was it mass killing or a catastrophic failure of policy?',
      briefing: [
        'From 1958 Mao\'s Great Leap Forward drove China\'s peasants into communes, backyard steel-making and huge water works, while officials, afraid to fall short, reported impossible harvests. The state procured grain on those figures and went on exporting it. At Lushan in 1959 Marshal Peng Dehuai criticised the Leap; Mao purged him, and a campaign against "right deviation" made the truth more dangerous to tell.',
        'No reliable count was published at the time. After China released its 1982 census and figures from the census of 1964, demographers rebuilt the population\'s history: Basil Ashton and colleagues (1984) found almost 30 million excess deaths in 1958–61, and Judith Banister (1987) also about 30 million. Some Chinese demographers have given lower totals, under 20 million. Each total depends heavily on the "normal" death rate assumed.',
        'Research in Party archives, more open from the 1990s, led to higher figures. Yang Jisheng, a Xinhua journalist whose father starved in 1959, estimated some 36 million deaths (Tombstone, Hong Kong, 2008). Frank Dikötter (2010) put the toll at no fewer than 45 million and saw coercion, terror and violence as the Leap\'s foundation. Cormac Ó Gráda judged his baseline death rate implausibly low; Felix Wemheuer rejected his intentionalist reading.',
      ],
      scholars: [
        { name: 'Basil Ashton, Kenneth Hill, Alan Piazza & Robin Zeitz', work: '"Famine in China, 1958–61", Population and Development Review', year: 1984, position: 'Reconstructed from census and registration data, the famine caused almost 30 million excess deaths and some 33 million lost or postponed births.' },
        { name: 'Yang Jisheng', work: 'Mubei (Tombstone)', year: 2008, position: 'A man-made catastrophe produced by a system in which no one dared tell the truth: some 36 million died, and the system Mao led bears the responsibility, not nature or the Soviet Union.' },
        { name: 'Frank Dikötter', work: 'Mao\'s Great Famine: The History of China\'s Most Devastating Catastrophe, 1958–62', year: 2010, position: 'At least 45 million died prematurely; coercion, terror and systematic violence were the foundation of the Leap, and leaders who knew of the starvation pressed on.' },
        { name: 'Felix Wemheuer', work: 'Famine Politics in Maoist China and the Soviet Union', year: 2014, position: 'Against intentionalist readings: the famine grew from conflicts over food between peasants, cities and a state that made the countryside pay for industry. Culpable policy, not a plan to kill.' },
      ],
      questions: [
        {
          id: 'd11-seminar-q1',
          prompt: 'Why do serious estimates of the famine\'s death toll run from under 20 million to 45 million?',
          options: [
            { text: 'The low figures come from the Party\'s own statisticians and the high ones from its foreign critics; the gap reflects their politics, not their method.', feedback: 'Tempting, but Western demographers such as Ashton and Banister found about 30 million, and critics of Dikötter attack his method, not his politics.' },
            { text: 'Excess deaths are a counterfactual: every total turns on the "normal" death rate assumed, the corrections for unregistered deaths and the sources trusted.', correct: true, feedback: 'Yes. No reliable count exists; every figure compares the deaths recorded or reconstructed with the deaths that would have occurred anyway.' },
            { text: 'China published no census between 1953 and 1990, so each estimate of the toll is a guess with no demographic data behind it.', feedback: 'No. The censuses of 1964 and 1982 are the basis of the demographic reconstructions; the dispute is over how to read them.' },
            { text: 'Some estimates count just 1960, the worst year, while others count the whole Leap; once the years are aligned, the figures largely agree.', feedback: 'The leading estimates cover 1958–61 or 1958–62. The gap between 30 and 45 million comes from baselines and sources, not from the years chosen.' },
          ],
          explanation: 'A death toll for a famine is an estimate against a counterfactual. Ask what baseline it assumes and what sources it trusts before comparing it with another.',
          skill: 'evidence',
        },
        {
          id: 'd11-seminar-q2',
          prompt: 'Dikötter and Wemheuer agree that the regime caused mass death. Where exactly do they divide?',
          options: [
            { text: 'Over the facts of procurement: Wemheuer showed that the state took no more grain than usual; the deaths followed from drought and from flood.', feedback: 'No. Neither makes the weather the main cause; Wemheuer\'s subject is the conflict over food that the state\'s demands created.' },
            { text: 'Over the archives: Wemheuer argued that the Party files Dikötter used were forgeries — a dispute about the authenticity of the sources.', feedback: 'No. Critics question how Dikötter sampled and read the archives, and his baselines, not whether the documents are genuine.' },
            { text: 'Over the scale: Wemheuer accepted 45 million, but he denied that Mao knew, and blamed local officials for the deaths in the villages.', feedback: 'Wemheuer thought 45 million higher than other estimates, and his account is of the state\'s choices, not of local officials alone.' },
            { text: 'Over intent: for Dikötter terror was the Leap\'s core; for Wemheuer a state made peasants pay for industry, culpably but with no plan to kill.', correct: true, feedback: 'Yes. Both assign responsibility to the regime; they differ on whether mass death was a means, or the foreseeable price of policies pursued regardless.' },
          ],
          explanation: 'Responsibility does not require intent. Separate what happened, who caused it and what they meant, and judge each with its own evidence.',
          skill: 'ethics',
        },
        {
          id: 'd11-seminar-q3',
          prompt: 'Yang Jisheng was a journalist at the state news agency, his father died in the famine, and his book was published in Hong Kong and never legally sold on the mainland. How should these facts shape a reading of Tombstone?',
          options: [
            { text: 'They explain his motive and access, so check his numbers and papers as you would any author\'s: neither grief nor censorship makes them true.', correct: true, feedback: 'Yes. Sourcing tells you what to check, not what to conclude. His documents and figures stand or fall on scrutiny.' },
            { text: 'His personal loss makes the book a memoir, not a history; his death toll should be set aside in favour of the demographers\' work.', feedback: 'A personal stake is a reason to check, not to dismiss. Tombstone rests on years of archival work as well as memory.' },
            { text: 'His career inside Xinhua, the state news agency, makes him a Party loyalist, so the book probably understates the famine to protect the system.', feedback: 'The reverse: Yang blames the system itself. Access gained inside the state let him reach records outsiders could not.' },
            { text: 'The ban on the mainland is evidence that his figures are accurate, since a state suppresses those books it cannot refute.', feedback: 'States suppress books for many reasons. A ban is evidence of political sensitivity, not of a book\'s accuracy.' },
          ],
          explanation: 'Who wrote a history, and why, tells you what to test. It never settles by itself whether the history is right.',
          skill: 'sourcing',
        },
      ],
      synthesis: [
        'There is no agreed figure. Estimates run from under 20 million to 45 million or more, and many demographic reconstructions cluster near 30 million; archival historians argue for 36 to 45 million, and their critics question baselines and sampling. Any number is an estimate of deaths that would not otherwise have happened, and should be quoted with its source.',
        'Few scholars doubt that the famine was made by policy: procurement on false figures, continued exports, the communes and the silencing of critics after Lushan. Chris Bramall\'s county data for Sichuan (2011) found that weather played a minor role and central zealotry added greatly to the toll, while differences between counties pointed to how local cadres responded. The open question is intent: mass killing, or catastrophic and culpable failure.',
        'The sources are themselves political. Access to the provincial and county archives that Yang and Dikötter used has since become harder, and official histories in China have long blamed natural disasters and the withdrawal of Soviet experts as well as policy mistakes.',
      ],
      evidence: [
        { id: 'e11-census', title: 'Reconstructing the famine\'s toll', kind: 'data', origin: 'China, 1958–61 · reconstruction published 1984', text: 'Using the 1964 and 1982 censuses and registration data, Ashton and colleagues estimated almost 30 million excess deaths in 1958–61 and some 33 million lost or postponed births.', caveat: 'Every total depends on the "normal" death rate assumed and on corrections for unregistered deaths. It measures loss, not who was to blame.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd11-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining an imperial history',
        prompt: 'A school history written as the empires ended testifies about the century. Its statements touch real suffering: press each one with care, then present the evidence that breaks it. Some statements hold up.',
        witness: 'An imperial school history (imagined composite of mid-20th-century views)',
        witnessLook: { skin: '#ecd0b4', robe: '#4a4632', trim: '#a8904a', hair: '#8a8a8a', hat: 'none', prop: 'book', elder: true },
        statements: [
          {
            text: 'The assassination of Archduke Franz Ferdinand at Sarajevo on 28 June 1914 set off the crisis that ended in war.',
            press: 'True: Sarajevo was the spark of the July Crisis. But a spark explains when a fire starts, not why it spreads. Ask what came next.',
          },
          {
            text: 'From that moment war was inevitable: the alliances bound every ally to march, and no one could have chosen otherwise.',
            contradicts: ['e11-july'],
            press: 'Inevitability is a comfortable claim: if no one could choose, no one is answerable. Did every ally march, and were there decisions in July?',
            reveal: 'Italy, Germany\'s ally, stayed out in 1914. Alliances and war plans were structures, but war came through choices: Germany\'s "blank cheque", Vienna\'s ultimatum, Russia\'s general mobilisation.',
          },
          {
            text: 'The Great War was Europe\'s war, fought by Europeans; the peoples of the empires barely figured in it.',
            contradicts: ['e11-empire', 'e11-censor'],
            press: 'A claim about who fought, and about whose war it is remembered as. Who served, and in what numbers?',
            reveal: 'Well over a million Indians served as soldiers and labourers, roughly 200,000 West Africans were recruited into France\'s army, and some 140,000 Chinese labourers worked behind the Western Front. A censor read Indian soldiers\' letters in France.',
          },
          {
            text: 'Indian soldiers\' own letters, read by the censor, prove that the men felt nothing but loyal contentment.',
            contradicts: ['e11-censor'],
            press: 'An argument from a source. Who wrote these letters, who else read them, and could a writer say everything he felt?',
            reveal: 'The letters were filtered twice: by comrades who wrote for men who could not, and by a censor every writer knew would read them. They show what men chose to say, not all they felt.',
          },
          {
            text: 'India\'s independence in 1947 was an orderly transfer of power, settled by statesmen around a table.',
            contradicts: ['e11-partition'],
            press: 'A story told as high politics: Mountbatten, Nehru, Jinnah and Radcliffe\'s line. Whose experience of 1947 does it leave out?',
            reveal: 'Partition displaced perhaps 10 to 20 million people and killed between about 200,000 and 2 million; women were targeted. Survivors\' testimony, recorded decades later, recovered what the files left out.',
          },
          {
            text: 'Ghana became independent in March 1957, and in 1960 alone seventeen African states followed.',
            press: 'True: the dates are documented. Notice the framing, though. Is independence told as a gift handed down or as something won — and was it peaceful everywhere?',
          },
          {
            text: 'Britain\'s records of the Kenya Emergency are complete, and they show no systematic abuse in the camps.',
            contradicts: ['e11-migrated'],
            press: 'An argument from silence in an archive. Who kept these records, and what might they have removed?',
            reveal: 'Officials secretly kept files at Hanslope Park and destroyed others at independence. Released in 2011 after a lawsuit by Kenyan survivors, the files tended to confirm accounts of systematic abuse in detention.',
          },
        ],
        explanation: 'Comfortable histories work by leaving things out: colonial soldiers, choices, victims, missing files. Ask who is absent and who decided, test each claim against the evidence, and say plainly where it holds.',
        skill: 'ethics',
      },
    },
    {
      kind: 'debate',
      id: 'd11-gate',
      title: 'Ordinary Men?',
      question: 'How did ordinary people come to take part in genocide — and can explaining it go together with judging it?',
      briefing: [
        'Raul Hilberg\'s The Destruction of the European Jews (1961) reconstructed the Holocaust as a vast administrative process involving ministries, railways and firms. Hannah Arendt\'s report on the Eichmann trial (1963) spoke of "the banality of evil" — though later research shows Eichmann was a committed antisemite, not a thoughtless clerk.',
        'For decades historians divided between "intentionalists", who stressed Hitler\'s long-held aim of annihilation, and "functionalists", who stressed competing agencies and "cumulative radicalisation". Most now combine them: ideology set the goal; initiative from below and the course of the war shaped how and when.',
        'In Ordinary Men (1992) Christopher Browning studied Reserve Police Battalion 101, middle-aged men from Hamburg who shot and deported tens of thousands of Jews in Poland. From post-war judicial interrogations he concluded that most complied through conformity, deference and careerism, amid war and racism; a minority refused, and none was seriously punished for it.',
        'In Hitler\'s Willing Executioners (1996) Daniel Goldhagen used the same records to argue that a distinctively German "eliminationist antisemitism" made such men willing killers. Specialists criticised his use of evidence and his single cause; the book was a sensation with the public, especially in Germany.',
      ],
      scholars: [
        { name: 'Raul Hilberg', work: 'The Destruction of the European Jews', year: 1961, position: 'The genocide was carried out by a bureaucratic machine in which many officials each performed a part.' },
        { name: 'Hannah Arendt', work: 'Eichmann in Jerusalem: A Report on the Banality of Evil', year: 1963, position: 'Great crimes can be committed by people who fail to think about what they are doing; evil need not be demonic.' },
        { name: 'Christopher R. Browning', work: 'Ordinary Men: Reserve Police Battalion 101 and the Final Solution in Poland', year: 1992, position: 'Situational and social pressures, in a setting of war and racism, turned ordinary men into killers; choice remained, as the refusers show.' },
        { name: 'Daniel Jonah Goldhagen', work: 'Hitler\'s Willing Executioners: Ordinary Germans and the Holocaust', year: 1996, position: 'A pervasive German "eliminationist antisemitism" made ordinary Germans willing executioners.' },
        { name: 'Saul Friedländer', work: 'Nazi Germany and the Jews, vol. 1: The Years of Persecution, 1933–1939', year: 1997, position: 'An "integrated history" must join policy, society and the voices of the victims.' },
      ],
      questions: [
        {
          id: 'd11-gate-q1',
          prompt: 'Browning and Goldhagen used the same interrogation records. Why did they reach such different conclusions?',
          options: [
            { text: 'They asked different questions and weighed the files differently: Browning stressed situation and refusers, Goldhagen a uniquely German antisemitism.', correct: true, feedback: 'Yes. Same sources, different frameworks. Critics argued that Goldhagen read the records selectively; Browning answered him in later editions.' },
            { text: 'One of them misused the evidence outright — specialists showed that quotations in his book had been invented, so the whole dispute turned on fabrication.', feedback: 'No. Critics argued that Goldhagen read the records selectively, but the dispute was over interpretation and method, not fabrication.' },
            { text: 'The records were too thin and fragmentary to decide anything; each historian filled the gaps with the theory that he had brought to them.', feedback: 'They were rich — interrogations of many former members in the 1960s. The difficulty is reading self-serving testimony critically, not a lack of it.' },
          ],
          explanation: 'Evidence does not interpret itself. Compare how historians select, weigh and read the same sources.',
          skill: 'historiography',
        },
        {
          id: 'd11-gate-q2',
          prompt: 'Browning wrote that "explaining is not excusing; understanding is not forgiving". What does this mean for a historian?',
          options: [
            { text: 'A historian can account for how the killing happened and still hold the killers answerable: the refusers prove the men had a choice.', correct: true, feedback: 'Yes. Explanation maps the pressures; judgement asks what people did with the freedom they still had.' },
            { text: 'Historians should explain and leave judgement to courts and readers; moral verdicts have no place in a work of history.', feedback: 'Browning does judge. His point is that judgement should follow understanding, not be replaced by it.' },
            { text: 'Understanding how ordinary people came to kill means entering their outlook, and so feeling some sympathy for them.', feedback: 'Understanding is an intellectual act — reconstructing motives and conditions. It requires no sympathy and implies none.' },
            { text: 'If conformity, deference and war explain how ordinary men came to kill, the killers are excused: anyone in their place would have done the same.', feedback: 'Not anyone: a minority refused, and none was seriously punished for it. Neither situation nor ideology excuses the choices people made.' },
          ],
          explanation: 'Explanation and moral judgement are different tasks. Do the first rigorously so that the second can be just.',
          skill: 'ethics',
        },
        {
          id: 'd11-gate-q3',
          prompt: 'Why is this debate not a matter of "both sides" about the Holocaust?',
          options: [
            { text: 'Because both historians accept the facts of the genocide and differ over its explanation; denial is falsification, not interpretation.', correct: true, feedback: 'Exactly. Legitimate debate is about why and how. Whether it happened is settled by overwhelming evidence.' },
            { text: 'Because specialists rejected Goldhagen\'s use of evidence, Browning\'s side has won the debate, and there is no longer a second side to balance.', feedback: 'Specialists criticised Goldhagen, but debate over ideology and situation goes on. The point is what the debate is about: explanation, not fact.' },
            { text: 'Because the two historians reached the same conclusion in the end — their disagreement was over emphasis and wording, not substance.', feedback: 'They did not: Browning stressed situation, Goldhagen a uniquely German antisemitism. They disagree about explanation, not about whether it happened.' },
            { text: 'Because the Holocaust is too terrible to be debated, so historians should not let its causes become a matter of argument.', feedback: 'Its causes and dynamics are debated intensely. What is not open is the fact of the genocide itself.' },
          ],
          explanation: 'Distinguish disagreement over interpretation, which is the life of history, from denial of established fact, which is its negation.',
          skill: 'ethics',
        },
      ],
      duel: [
        {
          scholar: 'Raul Hilberg',
          claim: 'The destruction was carried out by a bureaucratic machine, in which officials across many agencies each performed a part.',
          mode: 'support',
          accept: ['e11-wannsee'],
          win: 'Senior SS, Party and ministry officials met to coordinate deportations from across Europe, and the minutes went back to their ministries. The division of labour Hilberg described is visible on the page.',
          miss: 'Find a document produced by officials of several agencies working together.',
        },
        {
          scholar: 'A sceptic',
          claim: 'The Holocaust was ordered at the Wannsee Conference: that is where the decision to murder Europe\'s Jews was taken.',
          mode: 'rebut',
          accept: ['e11-before', 'e11-wannsee'],
          win: 'Mass shootings of Jews in the occupied Soviet Union began in June 1941 and gassing at Chełmno in December, before the meeting; Heydrich spoke of a task already entrusted to him. Wannsee coordinated a genocide already under way.',
          miss: 'Check the dates: what was already happening before January 1942?',
        },
        {
          scholar: 'Saul Friedländer',
          claim: 'A history of the Holocaust built only from the perpetrators\' paperwork repeats their point of view; the victims\' own voices belong in it.',
          mode: 'support',
          accept: ['e11-oyneg'],
          win: 'Ringelblum\'s archive recorded the ghetto through the eyes of workers, intellectuals and children as it was destroyed. It holds the experience and meaning that the perpetrators\' euphemistic files leave out.',
          miss: 'Which record did the Holocaust\'s victims create themselves, as it happened?',
        },
        {
          scholar: 'A sceptic',
          claim: 'Testimony given years after the events is too unreliable to build a history on.',
          mode: 'rebut',
          accept: ['e11-partition', 'e11-migrated'],
          win: 'Released Kenyan files confirmed much of what survivors had said, and Partition testimony recovered what the files left out. Late testimony is corroborated and interpreted, not discarded, as Browning\'s sources demanded.',
          miss: 'Find a case where later testimony was checked against other evidence.',
        },
      ],
      synthesis: [
        'Most historians now combine Browning\'s attention to situational pressures with close study of ideology, antisemitism and the racial war in the East, while rejecting Goldhagen\'s claim of a uniquely German, long-standing mindset. The perpetrators were many and their motives varied; their choices were their own.',
        'You have practised the ethics of history: reconstruct before you judge, distinguish explaining from excusing, bring in the victims\' voices, and refuse the false balance that treats denial as a "side".',
      ],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'On 9 November 1989 the Berlin Wall opened; in December 1991 the Soviet Union dissolved. Hobsbawm\'s short twentieth century was over.' },
    { who: 'Minerva', text: 'The last memory is the present itself — a history still being written, in which you are not only a reader but a witness.' },
  ],

  codex: [
    {
      id: 'c11-great-war',
      title: 'A World War',
      body: [
        'The war of 1914–18 began in the Balkans and was fought across Europe, the Middle East, Africa, Asia and the oceans. Around 9 to 11 million soldiers died, along with millions of civilians. Empires mobilised their colonies: well over a million Indians, hundreds of thousands of Africans and some 140,000 Chinese labourers served.',
        'The question of responsibility began at once: Article 231 of the Treaty of Versailles (1919) assigned it to Germany and its allies. Fritz Fischer\'s Griff nach der Weltmacht (1961) revived the case for German responsibility from German archives, provoking fierce controversy in West Germany. Christopher Clark\'s The Sleepwalkers (2012) gave weight to decisions in Vienna, Belgrade, St Petersburg, Paris and London as well as Berlin.',
        'The influenza pandemic of 1918–19 killed somewhere between about 17 and 50 million people, possibly more; the width of the range reflects poor records, especially in Asia and Africa. India, on most estimates, suffered the largest number of deaths. Its memory was long overshadowed by the war — a striking case of selective remembrance.',
      ],
    },
    {
      id: 'c11-interwar',
      title: 'Revolution, Depression and Fascism',
      body: [
        'In 1917 the Russian Empire collapsed: the February Revolution ended the monarchy and the Bolsheviks seized power in October. Civil war, famine and terror followed. The Soviet state claimed to lead a world revolution and inspired communist parties from China to Latin America.',
        'The Wall Street crash of October 1929 opened the Great Depression. World trade collapsed; unemployment reached about a quarter of the workforce in the United States and more than six million in Germany; commodity-exporting economies in Latin America, Africa and Asia were devastated.',
        'Fascism — Mussolini\'s regime from 1922, Hitler\'s from 1933 — promised national rebirth through violence, dictatorship and the exclusion of "enemies within". Imperial Japan seized Manchuria in 1931 and invaded China in 1937; Italy invaded Ethiopia in 1935. Robert Paxton\'s The Anatomy of Fascism (2004) studies fascism by what fascists did rather than what they said.',
      ],
    },
    {
      id: 'c11-holocaust',
      title: 'The Holocaust: Evidence and Interpretation',
      body: [
        'Nazi Germany and its collaborators murdered about six million Jews — some two-thirds of Europe\'s pre-war Jewish population — by mass shooting, gassing, starvation and forced labour. Roma and Sinti, disabled people, Soviet prisoners of war, Poles and others were also persecuted and murdered in great numbers.',
        'The killing escalated through 1941: mass shootings in the occupied Soviet Union from June, systematic gassing at Chełmno from December. The Wannsee Conference (January 1942) coordinated deportations from across Europe; Bełżec, Sobibór, Treblinka and Auschwitz-Birkenau became centres of murder.',
        'Tim Mason named the divide between "intentionalists" (such as Lucy Dawidowicz, 1975) and "functionalists" (such as Martin Broszat and Hans Mommsen). Ian Kershaw\'s idea of "working towards the Führer" joined them: officials competed to realise what they took to be Hitler\'s wishes. Saul Friedländer insisted on integrating the victims\' voices.',
        'In 2000 David Irving lost the libel case he had brought against Deborah Lipstadt, who had called him a Holocaust denier. Richard J. Evans and other expert witnesses showed how Irving had misrepresented his sources, and Mr Justice Gray found that he had persistently and deliberately misrepresented and manipulated historical evidence.',
      ],
    },
    {
      id: 'c11-second-war',
      title: 'Total War and the Bomb',
      body: [
        'The Second World War killed something like 70–85 million people, most of them civilians. The Soviet Union lost about 27 million; China, at war with Japan from 1937, at least 14 million on most estimates, and possibly far more. Famine in Bengal in 1943, worsened by wartime policy, killed some 2–3 million.',
        'Imperial Japan committed mass atrocities, including the massacre at Nanjing in 1937–38 and the forced sexual slavery of the so-called "comfort women". Germany\'s war in the East was a war of racial annihilation. Allied strategic bombing killed hundreds of thousands of civilians in German and Japanese cities.',
        'The atomic bombs dropped on Hiroshima (6 August 1945) and Nagasaki (9 August) killed, on commonly cited estimates, about 140,000 and some 70,000 people respectively by the end of 1945, among them many Koreans, some of them forced labourers. The Soviet Union declared war on Japan on 8 August; Japan announced its surrender on 15 August.',
        'Henry Stimson\'s 1947 article defended the bombs as the alternative to a costly invasion. Gar Alperovitz\'s Atomic Diplomacy (1965) argued they were aimed partly at the USSR. J. Samuel Walker and Tsuyoshi Hasegawa — the latter stressing the shock of the Soviet entry in Racing the Enemy (2005) — complicated both views. In 1995 a planned Smithsonian exhibition of the Enola Gay was cancelled after protests — a war over memory.',
      ],
    },
    {
      id: 'c11-decolonisation',
      title: 'Decolonisation and Partition',
      body: [
        'Between 1945 and the mid-1970s most of Asia and Africa won independence: India and Pakistan in 1947, Indonesia (declared 1945, recognised 1949), Ghana in 1957 and seventeen African states in 1960. Portugal\'s colonial wars in Africa ended only after its own revolution of 1974.',
        'Partition in August 1947 displaced perhaps 10–20 million people and killed between about 200,000 and 2 million. Oral historians such as Urvashi Butalia, Ritu Menon and Kamla Bhasin recovered the experiences of women, including the tens of thousands abducted, which official histories had left out.',
        'Decolonisation was often violent. In Algeria (1954–62), in Kenya during the Mau Mau Emergency (1952–60), in Indochina and elsewhere, colonial powers used detention, torture and collective punishment. In 2011 the revelation of Britain\'s "migrated archives" showed that officials had hidden or destroyed records at independence.',
        'At Bandung in 1955 Asian and African states met in a moment of anticolonial solidarity; the Non-Aligned Movement followed in 1961. Historians such as Frederick Cooper now study decolonisation as a contest of possible futures — federation, nation, pan-Africanism — not a single march to the nation-state.',
      ],
    },
    {
      id: 'c11-cold-war',
      title: 'A Global Cold War',
      body: [
        'The rivalry between the United States and the Soviet Union, from the late 1940s to 1991, was "cold" in Europe but hot across much of the world: Korea (1950–53), Vietnam, Afghanistan, southern Africa, Central America. Odd Arne Westad\'s The Global Cold War (2005) put the Third World at its centre. In Indonesia in 1965–66, army-led killings of alleged communists claimed perhaps 500,000 to a million lives.',
        'The Chinese Communist Party proclaimed the People\'s Republic on 1 October 1949. Mao\'s Great Leap Forward (1958–62) produced the deadliest famine on record, worst in 1959–61. Estimates of excess deaths range from under 20 million to 45 million or more; many demographic reconstructions cluster around 30 million.',
        'Sources shape the numbers: demographers worked from the 1982 census and later surveys; Yang Jisheng (Tombstone, 2008) and Frank Dikötter (Mao\'s Great Famine, 2010) used Party archives and interviews, Dikötter estimating at least 45 million. Access to many such archives has since become harder — itself a historical fact.',
        'In the United States the civil rights movement — the Montgomery bus boycott (1955–56), the Civil Rights Act (1964), the Voting Rights Act (1965) — was linked to struggles against colonialism and apartheid. In 1989 communist regimes fell across Eastern Europe while the army crushed the Tiananmen protests in Beijing; the Soviet Union dissolved in December 1991.',
      ],
    },
    {
      id: 'c11-memory',
      title: 'Memory, Testimony and Judgement',
      body: [
        'Maurice Halbwachs, who died in Buchenwald in 1945, argued in 1925 that memory is collective: groups shape what individuals remember. Pierre Nora\'s Les Lieux de mémoire (1984–92) catalogued France\'s "sites of memory" — monuments, anthems, textbooks — formed as living memory faded.',
        'Oral history grew from the 1960s and 1970s. Paul Thompson\'s The Voice of the Past (1978) and Alessandro Portelli\'s The Death of Luigi Trastulli (1991) argued that testimony reveals meanings as well as events; its errors and silences are themselves evidence.',
        'Lynn Hunt\'s "Against Presentism" (2002) warned against judging the past only by present concerns; others reply that historians\' questions always come from the present. A responsible path is to let present concerns prompt questions, then answer them with evidence understood in its own context.',
        'Judgement is sometimes public and unavoidable: in truth commissions (Argentina\'s Nunca Más report, 1984), in courts (Irving v Lipstadt, 2000), in debates over statues and apologies. Historians contribute expertise about evidence; they should not hand down verdicts the evidence cannot bear.',
      ],
    },
  ],

  cards: [
    { id: 'd11-k1', q: 'Who called 1914–1991 "the Age of Extremes", and when?', a: 'Eric Hobsbawm, in The Age of Extremes: The Short Twentieth Century, 1914–1991 (1994).' },
    { id: 'd11-k2', q: 'What did Fritz Fischer argue in Griff nach der Weltmacht (1961)?', a: 'That Germany\'s leaders bore the main responsibility for war in 1914, pursuing expansionist war aims.' },
    { id: 'd11-k3', q: 'How does Christopher Clark\'s The Sleepwalkers (2012) treat responsibility for 1914?', a: 'As shared: decisions in Vienna, Belgrade, St Petersburg, Paris and London mattered alongside Berlin\'s.' },
    { id: 'd11-k4', q: 'What range of deaths is usually given for the 1918–19 influenza pandemic?', a: 'About 17 to 50 million, possibly more; the range reflects poor records, especially outside Europe.' },
    { id: 'd11-k5', q: 'What happened at the Wannsee Conference on 20 January 1942?', a: 'Senior officials chaired by Heydrich coordinated the deportation and murder of Europe\'s Jews — a genocide already under way.' },
    { id: 'd11-k6', q: 'How many Jews were murdered in the Holocaust, and what share of European Jewry was that?', a: 'About six million — some two-thirds of Europe\'s pre-war Jewish population.' },
    { id: 'd11-k7', q: 'Distinguish intentionalist and functionalist interpretations of the Holocaust.', a: 'Intentionalists stress Hitler\'s long-held aim; functionalists stress rival agencies and cumulative radicalisation.' },
    { id: 'd11-k8', q: 'What did Christopher Browning conclude in Ordinary Men (1992)?', a: 'Most of the policemen killed through conformity, deference and careerism amid war and racism; a minority refused.' },
    { id: 'd11-k9', q: 'What did the court find in Irving v Penguin Books and Lipstadt (2000)?', a: 'That Irving had deliberately distorted historical evidence; Lipstadt\'s description of him as a denier was justified.' },
    { id: 'd11-k10', q: 'What ranges are estimated for deaths and displacement in the Partition of 1947?', a: 'About 200,000 to 2 million dead; perhaps 10–20 million displaced.' },
    { id: 'd11-k11', q: 'What range of excess deaths is estimated for the Great Leap famine of 1959–61?', a: 'From under 20 million to 45 million or more; many demographic reconstructions cluster around 30 million.' },
    { id: 'd11-k12', q: 'What is a lieu de mémoire, in Pierre Nora\'s sense?', a: 'A "site of memory" — monument, ritual, text or place — where a group fixes its memory of the past.' },
  ],

  curiosities: [
    { id: 'q11-youth-pledge', title: 'The Youth Pledge', text: 'On 28 October 1928 a youth congress in Batavia (now Jakarta) pledged one motherland and one nation, Indonesia, and to uphold a language of unity, Indonesian: a form of Malay, a lingua franca of trade, not Javanese, the largest group\'s tongue.' },
    { id: 'q11-costa-rica', title: 'A country without an army', text: 'On 1 December 1948, after a short civil war, José Figueres struck a wall of the Bellavista barracks in San José to mark the abolition of Costa Rica\'s army. Article 12 of the 1949 constitution bans a standing army; the barracks now house the National Museum.' },
    { id: 'q11-referendum', title: 'What the 1967 vote changed', text: 'In 1967 almost 91 per cent of Australian voters approved letting the Commonwealth make laws for Aboriginal people and include them in official population counts. Contrary to a common belief, it did not grant citizenship or the vote.' },
  ],

  readings: [
    { author: 'Christopher Clark', title: 'The Sleepwalkers: How Europe Went to War in 1914', year: 2012, level: 'start', note: 'A vivid, archive-based account of the July Crisis that spreads responsibility across Europe.' },
    { author: 'Urvashi Butalia', title: 'The Other Side of Silence: Voices from the Partition of India', year: 1998, level: 'start', note: 'Oral history that brought women\'s experiences of Partition to the centre.' },
    { author: 'Eric Hobsbawm', title: 'The Age of Extremes: The Short Twentieth Century, 1914–1991', year: 1994, level: 'core', note: 'The classic one-volume interpretation, by a historian who lived through it.' },
    { author: 'Christopher R. Browning', title: 'Ordinary Men: Reserve Police Battalion 101 and the Final Solution in Poland', year: 1992, level: 'core', note: 'A model of how to explain perpetrators without excusing them.' },
    { author: 'Samuel D. Kassow', title: 'Who Will Write Our History? Emanuel Ringelblum, the Warsaw Ghetto, and the Oyneg Shabes Archive', year: 2007, level: 'core', note: 'The story of the victims who became the historians of their own destruction.' },
    { author: 'Odd Arne Westad', title: 'The Global Cold War: Third World Interventions and the Making of Our Times', year: 2005, level: 'core', note: 'Moves the Cold War\'s centre of gravity to Asia, Africa and Latin America.' },
    { author: 'Yang Jisheng', title: 'Tombstone: The Great Chinese Famine, 1958–1962', year: 2012, level: 'core', note: 'Abridged translation of the Hong Kong edition of 2008: archives, statistics and testimony from inside the system.' },
    { author: 'Saul Friedländer', title: 'The Years of Extermination: Nazi Germany and the Jews, 1939–1945', year: 2007, level: 'deep', note: 'An "integrated history" weaving policy together with victims\' diaries and letters.' },
    { author: 'Pierre Nora', title: '"Between Memory and History: Les Lieux de Mémoire", Representations 26', year: 1989, level: 'deep', note: 'The English-language statement of Nora\'s distinction between memory and history.' },
    { author: 'Felix Wemheuer', title: 'Famine Politics in Maoist China and the Soviet Union', year: 2014, level: 'deep', note: 'Compares the Chinese and Soviet famines and challenges intentionalist readings of China\'s.' },
  ],
};
