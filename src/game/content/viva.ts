import type { Viva } from './types';

/**
 * The v3 Viva's multiple-choice bank. Since v4 the Viva overlay
 * (src/game/ui/Viva.tsx) examines through constructed stages and alternate
 * forms in ./viva-v4 and does not draw on these items. They stay because
 * the game's VIVA entry and the guessing guard (guessing.test.ts) use them.
 */

export const viva: Viva = {
  intro: [
    { who: 'Minerva', text: 'The Archive has one last room: a long table, three chairs, and on the table every notebook you have filled. The examiners are echoes too — but their questions are real.' },
    { who: 'First examiner', text: 'I work on Africa and the Atlantic world. We will not ask you to recite dates. We will ask you to connect them.' },
    { who: 'Second examiner', text: 'I work on East and South Asia. Expect cases you have not seen, and Ages you thought you had finished with.' },
    { who: 'Third examiner', text: 'I work on historical method. At the end you will defend a thesis: choose it, choose your evidence, and answer the best objection. Begin.' },
  ],

  questions: [
    {
      id: 'v-q1',
      prompt: 'The "Human Revolution" model (Age 1) and Eurocentric accounts of the Great Divergence (Age 10) were both revised. What common error did the revisions correct?',
      options: [
        { text: 'Treating the best-studied region as the template, so that thin research elsewhere looked like absence of achievement.', correct: true, feedback: 'Yes. In both fields evidence from Africa and Asia was under-collected; once it was gathered and dated, the old narratives weakened.' },
        { text: 'Relying on quantitative data, such as wage series and site dates, which lent a false precision to two sweeping narratives.', feedback: 'Not the shared problem. Better numbers helped revise the Divergence debate; better dating revised the Human Revolution.' },
        { text: 'Neglecting European evidence, so that the Upper Palaeolithic of France and the economy of England were too little studied.', feedback: 'The reverse: both older models were built largely from European evidence — French caves, English output — and treated it as the norm.' },
        { text: 'Trusting written sources too much, so that peoples without writing in Africa and Asia were assumed to have no history.', feedback: 'The Human Revolution debate concerns a period with no writing at all. The shared issue is where research was done.' },
      ],
      explanation: 'A pattern in the evidence can be a pattern in the research. Always ask where scholars looked — and where they did not.',
      skill: 'historiography',
    },
    {
      id: 'v-q2',
      prompt: 'V. Gordon Childe\'s "Neolithic Revolution" (1936) and Arnold Toynbee\'s "Industrial Revolution" (1884) were both later recast as slower, uneven transitions. What does this suggest?',
      options: [
        { text: 'That "revolution" is a periodising argument which compresses change for emphasis — finer evidence often reveals longer, regionally varied processes.', correct: true, feedback: 'Yes. The label can survive if it is redefined — but it should be argued, not assumed.' },
        { text: 'That neither change really happened: both were constructions by scholars who wanted dramatic turning points, sudden and datable, to organise their narratives.', feedback: 'Both transformations were real and profound. The revisions concern their tempo and geography, not whether they happened.' },
        { text: 'That historians should drop the word "revolution" for any transition that took longer than a single generation; the evidence suggests both did.', feedback: 'The word can be useful; the point is to know what it claims about the speed and depth of change, and to argue for it.' },
      ],
      explanation: 'Labels are compressed arguments. Unpack what a label claims about speed, scale and place, then test it.',
      skill: 'historiography',
    },
    {
      id: 'v-q3',
      prompt: 'The Black Death (Age 7) and the 1918 influenza (Age 11) each killed tens of millions. Why is the first far more often called a structural turning point?',
      options: [
        { text: 'Because it killed perhaps a third to a half in many regions and recurred for generations, reshaping land and labour; 1918 killed perhaps 1 to 3 per cent of humanity.', correct: true, feedback: 'Yes. Proportion and recurrence matter more than absolute totals for structural change.' },
        { text: 'Because one was bacterial and the other viral; a bacterial plague strikes harder at working adults, the very people on whom an agrarian economy depends.', feedback: 'The pathogen matters medically, but nothing about bacteria singles out workers; the 1918 flu itself killed many young adults. The difference is the share killed, and recurrence.' },
        { text: 'Because the 1918 pandemic left almost no sources: wartime censorship suppressed reporting, so historians cannot measure its effects on society.', feedback: 'It left plenty. Its neglect in memory, overshadowed by the war, is a separate puzzle (Age 11).' },
        { text: 'Because medieval people, lacking any medical explanation for the disease, were far more fearful, and their panic transformed society more deeply than any death toll.', feedback: 'Unmeasurable and condescending. The difference lies in the share of the population killed and in recurrence.' },
      ],
      explanation: 'Compare like with like: proportions, not just totals, and duration, not just intensity, decide whether a shock reshapes a society.',
      skill: 'causation',
    },
    {
      id: 'v-q4',
      prompt: 'Hammurabi\'s law stele (Age 3) and the Wannsee minutes (Age 11) were both made by states. Which sourcing question matters most for both?',
      options: [
        { text: 'What was it made to do, and for whom? A public stele advertises royal justice, while secret minutes coordinate insiders in euphemism.', correct: true, feedback: 'Yes. Purpose and audience shape content — in a king\'s monument and a bureaucrat\'s minutes alike. Neither simply records "what happened".' },
        { text: 'How old is the material of the stele or the minutes? Is the surviving object a later copy, or the original that the state itself made?', feedback: 'Dating and authenticity matter, but neither document\'s date is seriously in doubt. The interpretive problem is purpose and audience.' },
        { text: 'Were the makers of the stele and the minutes good people, whose word can be trusted, or criminals whose statements should be presumed false?', feedback: 'Moral judgement of authors is not sourcing. Even a criminal\'s document is evidence; ask what it was designed to achieve.' },
      ],
      explanation: 'Sourcing travels across millennia: author, audience, purpose and genre shape every text.',
      skill: 'sourcing',
    },
    {
      id: 'v-q5',
      prompt: 'Equiano\'s Africa chapters (Age 10) and the Nahua accounts in Book 12 of the Florentine Codex (Age 8), compiled decades after 1521, both present experience at a distance. What method suits both?',
      options: [
        { text: 'Reconstruct who remembered and who recorded both texts, when and for what purpose, and test their details against independent evidence.', correct: true, feedback: 'Yes. Distance and mediation do not destroy a text\'s value; they define what kind of evidence it is.' },
        { text: 'Reject both as too late to be reliable: memory fades, editors intervene, and documents written at the time by officials on the spot are safer evidence.', feedback: 'Later testimony can preserve real memory, and officials\' documents have purposes of their own. Rejecting it throws away some of the only voices we have.' },
        { text: 'Accept both as eyewitness records — each claims to speak for people who lived through the events — and quote them as such.', feedback: 'Both are mediated — by memory, by collaborators, by purpose. Treat them as such; a claim to speak for witnesses must itself be tested.' },
        { text: 'Read both as literature, for what they reveal of their compilers\' imaginations and fears, since their factual claims can no longer be checked against anything else.', feedback: 'Many of their details can be checked against independent evidence. Mediated texts are still evidence, of events as well as of memory.' },
      ],
      explanation: 'Ask how a text came to exist before deciding what it can prove.',
      skill: 'corroboration',
    },
    {
      id: 'v-q6',
      prompt: 'Alfred Cobban challenged the "bourgeois revolution" (Age 10); Sally McBrearty and Alison Brooks challenged the "Human Revolution" (Age 1). What move did they share?',
      options: [
        { text: 'Each tested a sweeping model against its detailed predictions — who the revolutionaries were, when and where behaviours appear — and found them wrong.', correct: true, feedback: 'Exactly. Grand models make specific predictions; checking them is the historian\'s lever.' },
        { text: 'Both rejected Marxism, arguing that class and economic change — the engines of the older models — had been given far too much weight.', feedback: 'Only Cobban was attacking a Marxist interpretation. The shared move is methodological.' },
        { text: 'Both argued that little really changed: there was no revolution in 1789 and no sudden new human behaviour, just a long continuity.', feedback: 'Neither did. Each argued that change happened differently from the model\'s claim, not that it did not happen.' },
        { text: 'Both replaced European evidence with evidence from Africa, showing that the decisive changes had happened outside Europe first.', feedback: 'True of McBrearty and Brooks, who drew on African evidence, but not of Cobban, whose case was about France. The shared move is testing predictions.' },
      ],
      explanation: 'To test a big interpretation, work out what it predicts in detail — then go and look.',
      skill: 'historiography',
    },
    {
      id: 'v-q7',
      prompt: 'Apply R. Bin Wong\'s "reciprocal comparison" (Age 10) to Rome and Han China (Age 5). What does it require?',
      options: [
        { text: 'Judging Rome by Han categories as well as Han by Roman ones, rather than treating one as the norm and the other\'s differences as failures.', correct: true, feedback: 'Yes. Ask why Rome had no Confucian-trained officialdom as readily as why Han China had no Roman-style citizenship.' },
        { text: 'Ranking the two empires on agreed measures — size, wealth, longevity — to establish which was the more advanced civilisation.', feedback: 'Ranking is what reciprocal comparison avoids. Compare to explain, not to grade.' },
        { text: 'Studying the trade and contacts between them, such as the silk that reached Rome, rather than treating them as separate cases.', feedback: 'Connections matter too, but reciprocal comparison is about asking symmetrical questions of each case.' },
        { text: 'Asking why Han China failed to develop Roman-style citizenship and law, since Rome supplies the classic model of what an ancient empire should be.', feedback: 'That is the very asymmetry reciprocal comparison corrects. Ask too why Rome had no Confucian-trained officialdom.' },
      ],
      explanation: 'Ask each comparative question in both directions. Asymmetric questions smuggle in a norm.',
      skill: 'comparison',
    },
    {
      id: 'v-q8',
      prompt: 'Some historians, such as Jürgen Zimmerer, trace links from the genocide of the Herero and Nama (Age 10) to Nazi violence (Age 11). What is the responsible way to assess this continuity thesis?',
      options: [
        { text: 'Treat continuity as a hypothesis about connections, testing specific links in people, ideas of race and "living space" and practices, while noting differences.', correct: true, feedback: 'Yes. Specialists still debate how strong the links are; the method is to trace mechanisms, not analogies. Continuity does not mean the events were the same.' },
        { text: 'Reject it outright, because setting the Holocaust beside a colonial war in Africa risks diminishing its uniqueness, and so the suffering of its victims.', feedback: 'Careful comparison diminishes no victim. Refusing to compare would block real questions about colonial violence.' },
        { text: 'Accept it, since both were carried out by German forces within forty years of each other — so continuity is evident from the record.', feedback: 'Shared nationality is not a mechanism. A continuity claim needs specific, documented connections.' },
        { text: 'Treat it as settled, since Germany acknowledged the Herero and Nama killings as genocide in 2021 and so accepted the link.', feedback: 'The 2021 acknowledgement concerned the killings themselves, not their links to Nazi violence, which specialists still debate.' },
      ],
      explanation: 'Compare atrocities to understand them, never to rank suffering. Demand mechanisms, not resemblances.',
      skill: 'ethics',
    },
    {
      id: 'v-q9',
      prompt: 'A student argues: "Empires fall when they become decadent", citing Rome (Age 5), the Mexica (Age 8) and the Qing (Age 10). What is the main weakness?',
      options: [
        { text: '"Decadence" is a moral label and not a mechanism: it resists testing, and the three empires ended for different reasons.', correct: true, feedback: 'Yes: invasion and fiscal strain in the western Roman empire; conquest with Indigenous allies and epidemic; war, rebellion and revolution in 1911–12.' },
        { text: 'It uses too few examples: three empires, however well chosen, cannot support a general law; a dozen cases from several continents would be needed.', feedback: 'More examples would not help while the key term cannot be measured.' },
        { text: 'It is too specific, tying a general pattern of imperial decline to three named empires rather than stating a universal rule.', feedback: 'The opposite: it is so broad that almost any evidence could be made to fit.' },
        { text: 'It misdates the cases: the Mexica and the Qing fell near the height of their power, before decadence had time to set in.', feedback: 'This keeps the flawed term and argues over when it applied — and the Qing of 1911 was far from its height. The weakness is that "decadence" cannot be tested.' },
      ],
      explanation: 'If a key term cannot be defined so that evidence could contradict it, the thesis is not yet testable.',
      skill: 'argument',
    },
    {
      id: 'v-q10',
      prompt: 'Karl Jaspers named the "Axial Age" in 1949 (Age 4); Francis Fukuyama announced "the end of history" in 1989 (Age 12). What does dating these concepts add?',
      options: [
        { text: 'Each answered its moment, Jaspers seeking a shared human origin after 1945 and Fukuyama reading the Cold War\'s end: a reason to test them, not dismiss them.', correct: true, feedback: 'Yes. Context explains a concept\'s appeal; evidence decides its usefulness.' },
        { text: 'It shows both concepts are false, since each projects its author\'s own moment — post-war Europe, the late Cold War — onto the whole of human history.', feedback: 'The genetic fallacy: where an idea comes from does not decide whether it is true.' },
        { text: 'Very little, since concepts are tools, and a good one works equally well whoever coined it and whenever it was coined.', feedback: 'Historical concepts have authors and dates, like any other source; knowing them shows what a concept was built to do.' },
        { text: 'It shows both are true, since each concept was confirmed by the events of its own moment, 1945 and 1989, which its author lived through and observed.', feedback: 'Context explains a concept\'s appeal, not its truth. The events of 1945 cannot confirm a claim about c. 800–200 BCE.' },
      ],
      explanation: 'Historicise concepts as you would sources: who coined them, when, and to answer what?',
      skill: 'contextualization',
    },
    {
      id: 'v-q11',
      prompt: 'Radiocarbon\'s "present" is 1950 (Age 1), and the proposed Anthropocene boundary was also c. 1950 (Age 12). Why did fallout from nuclear tests appeal to geologists as a marker?',
      options: [
        { text: 'Because it left a near-simultaneous worldwide signal in sediments and ice, the kind of synchronous marker a boundary needs.', correct: true, feedback: 'Yes. Stratigraphers look for markers that appear across the globe at almost the same moment; artificial radionuclides fit.' },
        { text: 'Because 1950 matched radiocarbon\'s "present", so both dating systems could share one convenient, round-number starting point.', feedback: 'A coincidence, not the reason. The marker must be physical, global and datable; convenience plays no part.' },
        { text: 'Because nuclear weapons were the main cause of the environmental changes the Anthropocene describes, so the new epoch should begin with them.', feedback: 'They were not. Fallout was proposed as a timestamp, not as the cause of environmental change.' },
        { text: 'Because fallout was found at a single undisturbed site, Crawford Lake in Canada, whose layers could be dated to the year.', feedback: 'Crawford Lake was the proposed reference site, but fallout\'s value is that it is worldwide. A signal found in one place could not define a global boundary.' },
      ],
      explanation: 'A boundary marker need not be the cause of a change; it must be datable, global and near-simultaneous.',
      skill: 'chronology',
    },
    {
      id: 'v-q12',
      prompt: 'Ranajit Guha read colonial counter-insurgency records "against the grain" to recover peasant politics (Age 12). Which earlier case would that method most directly illuminate?',
      options: [
        { text: 'The 1857 uprising in India (Age 10), known largely through British records, many written by those who set out to crush it.', correct: true, feedback: 'Yes. The rebels\' aims can be read through their enemies\' fears, orders and descriptions.' },
        { text: 'The Meiji Constitution of 1889 (Age 10), drafted by a new elite, mostly former samurai, after the old domains were abolished.', feedback: 'An elite state document, to be read for what it says. Useful, but not the kind of case the method was designed for.' },
        { text: 'The General Act of the Berlin Conference (Age 10), which set rules, in 1885, for European claims to territory on the African coasts.', feedback: 'A diplomatic text agreed among European states — precisely the view from above.' },
        { text: 'Equiano\'s Narrative (Age 10), a first-person account of capture and enslavement by a formerly enslaved abolitionist.', feedback: 'Equiano wrote in his own voice, so his book needs sourcing, not reading against the grain of hostile records such as Britain\'s on 1857.' },
      ],
      explanation: 'Reading against the grain means using a source for what its makers did not mean to reveal — especially the voices they were trying to control.',
      skill: 'perspective',
    },
    {
      id: 'v-q13',
      prompt: 'Trouillot (1995) located silences in four moments: making sources, making archives, making narratives, and making history in the final instance. Which did the removal and destruction of colonial files (Age 11) most directly affect?',
      options: [
        { text: 'The making of archives — what was assembled, kept and made available.', correct: true, feedback: 'Yes. The sources had existed; officials decided which would enter, or leave, the archive.' },
        { text: 'The making of sources — the records, minutes and files officials created at the time.', feedback: 'The files had already been created; the silence was imposed afterwards.' },
        { text: 'The making of narratives — the histories that historians wrote, later, from surviving files.', feedback: 'Narratives were affected later, but the direct intervention was in the archive itself.' },
        { text: 'The final instance — deciding, in the end, what the Mau Mau Emergency signified.', feedback: 'Significance was affected in the end, but the officials acted on the records themselves, removing and destroying files.' },
      ],
      explanation: 'Locate a silence precisely — in creation, collection, narration or significance. Each needs a different remedy.',
      skill: 'historiography',
    },
    {
      id: 'v-q14',
      prompt: 'Lynn Hunt warned against presentism (Age 11); Dipesh Chakrabarty argued that climate change must change how history is written (Age 12). How can a historian honour both?',
      options: [
        { text: 'Let present concerns about energy, climate and disease raise new questions, but answer them with evidence read in its own context.', correct: true, feedback: 'Yes. The present may choose the question; it must not choose the answer.' },
        { text: 'Keep the present out, taking questions from concerns that past people themselves recorded: their context, not ours, sets the agenda.', feedback: 'Impossible and undesirable: questions always come from somewhere. Hunt\'s target is distortion, not relevance.' },
        { text: 'Use the evidence of today\'s climate science to judge past societies, holding them responsible for the emissions and clearances that began the crisis.', feedback: 'That is presentism: blaming people for not knowing what they could not have known.' },
        { text: 'Treat the two as incompatible and choose: present concerns about a changing climate require abandoning the old rule against presentism.', feedback: 'They can be reconciled: the present may suggest the questions while the past\'s own context governs the answers.' },
      ],
      explanation: 'Present-minded questions, past-minded answers: a sound formula for ethical history.',
      skill: 'ethics',
    },
    {
      id: 'v-q15',
      prompt: 'Some economic historians link high wages in north-western Europe after the Black Death (Age 7) to the high-wage economy Robert Allen invokes for industrialisation (Age 10). How should such a long causal chain be treated?',
      options: [
        { text: 'As a hypothesis to test link by link, from mortality and wages to their persistence and later technology, weighing rival explanations at each step.', correct: true, feedback: 'Yes. Long chains multiply uncertainty; each link needs its own evidence.' },
        { text: 'As established: wages rose after the plague and were high again when machines were adopted, so the two steps plainly connect across the intervening centuries.', feedback: 'A shared variable is not a demonstrated chain — and in much of southern and eastern Europe wages later fell back.' },
        { text: 'As impossible, because a cause cannot act across four centuries; each period has to be explained by the conditions of its own time.', feedback: 'Long-run causes can work, for example through institutions; they simply need careful demonstration.' },
        { text: 'As a question for economists rather than historians, since econometric models, not documents, can test a causal chain this long.', feedback: 'Models help, but each link — wages, persistence, technology — needs evidence from the sources too. Method, not discipline, is the issue.' },
      ],
      explanation: 'The longer the causal chain, the more each link must be shown. Ask where it could break.',
      skill: 'causation',
    },
    {
      id: 'v-q16',
      prompt: 'Dennis Flynn and Arturo Giráldez dated the "birth" of world trade to 1571, when Manila linked American silver to China (Age 9). What does this imply for claims that globalisation began in the 1990s (Age 12)?',
      options: [
        { text: 'That sustained world trade is centuries old; what is new since the 1990s is its scale, its speed and the fragmentation of production.', correct: true, feedback: 'Yes. The comparison pins down what is genuinely new instead of declaring everything new.' },
        { text: 'That recent globalisation is not really new: the Manila galleons already linked the Americas, Asia and Europe, so 1991 marks no real change.', feedback: 'Overcorrection. Container shipping, the internet and global supply chains are new in kind as well as degree.' },
        { text: 'That globalisation was a Spanish creation; the silver of Potosí and the galleons that carried it to Manila were Spain\'s, and so was the system.', feedback: 'The Manila trade joined Chinese demand, American mines, Spanish shipping and Asian merchants — no single owner.' },
      ],
      explanation: 'Use earlier cases to locate novelty precisely: what is old, what is new, and what is new only in degree.',
      skill: 'comparison',
    },
    {
      id: 'v-q17',
      prompt: 'Which version of "The Mongols created a world system" (Age 7) is the most defensible thesis?',
      options: [
        { text: 'Under Mongol rule in the 13th and 14th centuries, exchange of goods, people, knowledge and disease intensified across a connected space from China to Persia and Russia.', correct: true, feedback: 'Yes: scoped in time and place and testable against trade, diplomatic and epidemiological evidence. Janet Abu-Lughod\'s world system of 1250–1350 is a classic version.' },
        { text: 'The Mongol conquests changed everything about Eurasian history, from trade and warfare to religion, art, medicine and the course of the Black Death.', feedback: 'Too broad to test: "everything" admits no counter-evidence.' },
        { text: 'Chinggis Khan and his heirs were destined to unite Eurasia, and from 1206 their empire fulfilled the long historical mission of the steppe.', feedback: 'Unfalsifiable and teleological: no evidence could count against destiny.' },
        { text: 'The Mongols were a pastoral people of the steppe who, after Temüjin was proclaimed Chinggis Khan in 1206, conquered lands from northern China and Korea to Iran and Russia.', feedback: 'True, but descriptive: it argues nothing about exchange or a world system.' },
      ],
      explanation: 'Turn a slogan into a thesis by adding scope — when, where, what exactly — and evidence that could test it.',
      skill: 'argument',
    },
    {
      id: 'v-q18',
      prompt: 'A post from Tahrir Square in 2011 (Age 12) and a medieval chronicler\'s account of the plague (Age 7) share which problem of survival?',
      options: [
        { text: 'What survives was chosen by keepers with their own priorities: monasteries that copied texts, and platforms and archives that keep or delete posts.', correct: true, feedback: 'Yes. In both cases what survives has been filtered by keepers whose aims were not ours.' },
        { text: 'Both are often forgeries or later fabrications, made to serve a cause — so neither can be used until its authenticity is established beyond doubt.', feedback: 'Neither is typically forged; authenticity is checked as for any source. The issue is selective survival.' },
        { text: 'Neither can be dated with confidence: undated posts and much-copied chronicles leave historians unsure when, or by whom, they were written.', feedback: 'Both can often be dated precisely. Survival, not dating, is the shared problem.' },
        { text: 'Both survive in such abundance that historians have to sample them, since no one could read each post or each copy of a chronicle.', feedback: 'Abundance is a problem for posts, not for most medieval chronicles. The shared problem is that keepers filtered what survives.' },
      ],
      explanation: 'Ask of any source not only who made it, but who kept it — and what they threw away.',
      skill: 'sourcing',
    },
    {
      id: 'v-q19',
      prompt: 'Rhodesian authorities promoted claims that Great Zimbabwe was not built by Africans; in 1980 the new state took its name. What does Pierre Nora\'s idea of a "site of memory" (Age 11) help explain?',
      options: [
        { text: 'Why the meaning of a site is fought over, as memory, to legitimise political communities, even where archaeology has settled who built it.', correct: true, feedback: 'Yes. Archaeologists had shown African builders, ancestors of the Shona; the struggle was over what the site should mean.' },
        { text: 'That the archaeology of the site remains uncertain, so the rival claims about who built it, African or foreign, are equally legitimate positions.', feedback: 'The evidence that ancestors of the Shona built it is strong. The dispute was political.' },
        { text: 'That memory and history are the same thing, since the name a nation chooses for a site becomes the historical truth about it.', feedback: 'Nora\'s point is that they differ: memory serves identity; history tests claims.' },
      ],
      explanation: 'Separate the factual question (who built it?) from the memory question (what does it mean, and to whom?). Both are historical.',
      skill: 'ethics',
    },
    {
      id: 'v-q20',
      prompt: 'Apply the scheme used for the July Crisis (Age 11) — structural, contingent, trigger — to the fall of Tenochtitlan in 1521 (Age 8). Which is the best sorting?',
      options: [
        { text: 'Structural: a tributary empire with resentful subjects and rivals; contingent: Tlaxcalan and other alliances, the smallpox of 1520; trigger: the Spanish arrival in 1519.', correct: true, feedback: 'A defensible sorting. You could argue the epidemic was structural — Old World disease meeting unexposed populations — if you say why.' },
        { text: 'Structural: Motecuhzoma\'s belief that Cortés was the returning god Quetzalcoatl; contingent: Spanish horses, guns and steel; trigger: the Spanish landing on the coast in 1519.', feedback: 'That story is a post-conquest construction, as Matthew Restall and Camilla Townsend have shown — not a cause.' },
        { text: 'Structural: European superiority in guns and steel; contingent: the leadership of Cortés; trigger: Mexica human sacrifice provoking a Spanish war.', feedback: 'Tech-tree thinking; and sacrifice did not trigger the war of 1519–21 — it featured later in Spanish justifications. Alliances and smallpox are missing.' },
      ],
      explanation: 'Causal schemes travel. The test is whether each factor is placed by an argument you can state.',
      skill: 'causation',
    },
    {
      id: 'v-q21',
      prompt: 'Professional history is often dated to Ranke\'s 19th-century seminars. Why, then, do historians study Sima Qian\'s Shiji (c. 100 BCE) and Ibn Khaldun\'s Muqaddimah (1377) as historical thought?',
      options: [
        { text: 'Because critical reflection on sources and causes is much older than Ranke: what the nineteenth century added was the university and archival profession.', correct: true, feedback: 'Yes. Ibn Khaldun analysed why historians err and how dynasties rise and fall; Sima Qian weighed conflicting records.' },
        { text: 'Because they are old and famous: they are studied as monuments of their civilisations, not for any method a historian could use.', feedback: 'Age and fame alone would not justify studying them as historical thought; their methods — weighing records, analysing error — do.' },
        { text: 'Because they anticipated Ranke\'s method exactly, with critical seminars, state archives and footnotes, centuries before European universities developed them.', feedback: 'They had their own methods in their own contexts. Calling them proto-Ranke is anachronism.' },
      ],
      explanation: 'Beware a single origin story for any practice — including history itself.',
      skill: 'historiography',
    },
    {
      id: 'v-q22',
      prompt: 'A proposal reads: "This dissertation will examine world history from 1750 to 1914." What is the examiner\'s first objection?',
      options: [
        { text: 'It names a topic, world history, and asks no question: it needs a bounded problem and a claim its sources could fail to support.', correct: true, feedback: 'Yes. A dissertation is an argument with limits, not a survey.' },
        { text: 'It covers too few years to show long-run change: a world history needs a span of five centuries, from 1500 to the present, to say anything.', feedback: 'Length is not the issue; the absence of a question is. More years would make the problem worse.' },
        { text: 'World history is not a real field for a dissertation, which has to be grounded in one nation\'s archives, sources and language.', feedback: 'It is a real and thriving field. The problem is the proposal\'s lack of focus.' },
        { text: 'Its dates are wrong: 1750 to 1914 is not a period historians recognise, so the chosen span itself is the main flaw.', feedback: 'The span is a familiar one — Age 10 of this Archive uses it. The problem is not the dates but the absence of a question.' },
      ],
      explanation: 'Scope is the first test of an argument: what exactly, where, when — and why it matters.',
      skill: 'argument',
    },
    {
      id: 'v-q23',
      prompt: 'Partition oral histories (Age 11) and Aboriginal Australian histories held in Country, story and song (Age 1) are both archives. What principle applies to both?',
      options: [
        { text: 'They have their own rules of transmission and authority — engage them on their terms and with consent, not as mines of "facts" for outsiders.', correct: true, feedback: 'Yes. Here ethics and accuracy coincide: understanding how knowledge is held is part of reading it correctly.' },
        { text: 'They are less reliable than written records, so use them where a document confirms them, and do not let them stand as the sole source.', feedback: 'Writing guarantees nothing. Each kind of source has its own strengths and failure modes.' },
        { text: 'Record them in writing as fully as possible; then treat the transcripts like any other documents in an archive, with the usual checks.', feedback: 'Recording can preserve them, but stripping away context and protocol loses meaning — and may breach trust.' },
        { text: 'Leave them to their own communities: outsiders have no right to use them in any form, so historians should not draw on them, even with permission.', feedback: 'Overcorrection. Engagement on their terms and with consent is possible; refusing all use would leave them out of history again.' },
      ],
      explanation: 'Every archive has rules. Learn them before you use what it holds.',
      skill: 'perspective',
    },
    {
      id: 'v-q24',
      prompt: 'The Taiping war (Age 10) killed tens of millions, yet long received little space in Western survey courses. Which explanation fits best?',
      options: [
        { text: 'Western survey courses reflected the languages and archives of those who built them, centring Europe\'s wars: a silence of significance.', correct: true, feedback: 'Yes — Trouillot\'s final moment, deciding what matters. Work by Stephen Platt, Tobie Meyer-Fong and others has begun to redress it.' },
        { text: 'Its death toll is so uncertain — 20 to 30 million, or far more — that historians could not responsibly give it a place in a survey.', feedback: 'Uncertain numbers have not stopped the study of other wars. The silence lay in what surveys deemed significant.' },
        { text: 'It had little wider significance: a religious rebellion within China, it left the Qing state and China\'s later history largely unchanged.', feedback: 'It reshaped the late Qing state, foreign intervention and later revolutionaries\' memory. Its significance was underrated, not absent.' },
      ],
      explanation: 'What a curriculum includes is itself an argument about significance. Ask who decided.',
      skill: 'historiography',
    },
  ],

  dissertations: [
    {
      id: 'v-d1',
      question: 'Why did industrialisation begin in Britain?',
      theses: [
        { text: 'Britain mechanised first because high wages relative to very cheap coal made labour-saving, energy-using machines profitable there, while Atlantic markets and Indian competition made cotton the industry that led.', correct: true, feedback: 'Specific, arguable and defensible: it names a mechanism, can be tested against wage and price data, and says what else it needs.' },
        { text: 'Britain industrialised first through a combination of many factors — coal, capital, empire, science, institutions, markets and culture — each of which played its own part as the eighteenth century went on, so that no single cause can be ranked above the rest.', feedback: 'Too broad. Every outcome has many factors; a thesis must say which matter most, and how, so that evidence could tell against it.' },
        { text: 'Britain industrialised first because of the unique inventive genius of the British people, seen in Hargreaves, Arkwright, Crompton and Watt, which flowered there as nowhere else.', feedback: 'Unfalsifiable and chauvinist: naming inventors does not explain why their machines were developed and adopted in Britain, and no evidence could count against "genius".' },
        { text: 'Britain was the first country to industrialise, beginning with cotton spinning and steam power in the late eighteenth century; by the 1840s Lancashire cloth was flooding Indian markets and British output led the world in textiles and iron.', feedback: 'Descriptive. It says what happened, and when, in some detail — but not why.' },
      ],
      evidence: [
        { text: 'Robert Allen\'s comparisons: builders\' wages in London far above those in Delhi or Beijing, and coal near Newcastle among the cheapest energy anywhere', strong: true, note: 'Directly tests the mechanism the thesis proposes. Check how the wage series were built.' },
        { text: 'The Calico Acts of 1700 and 1721 restricting Indian cotton cloth, and British efforts to imitate it', strong: true, note: 'Supports the claim that Indian competition shaped which industry mechanised first (Parthasarathi).' },
        { text: 'By the 1830s most of Lancashire\'s raw cotton came from slave plantations in the American South', strong: true, note: 'Strong evidence for how cotton expanded so fast; it bears on scaling up more than on why mechanisation began.' },
        { text: 'Jane Humphries and Benjamin Schneider (2019): hand-spinners\' earnings were low and their labour plentiful', strong: false, note: 'Important, but it cuts against the thesis rather than supporting it: it challenges the high-wage premise. A good dissertation must answer it, not cite it as support.' },
        { text: 'Britain\'s island position and long coastline, features it shared in the eighteenth century with Japan and Ireland', strong: false, note: 'Weak: Japan and Ireland are islands with long coastlines too, and did not mechanise first; a coastline alone explains nothing about machines.' },
        { text: 'James Watt\'s 1769 patent for a separate condenser, and the nineteenth-century cult of Watt as a lone inventive genius', strong: false, note: 'Weak: individuals matter, but the question is why such inventions were developed and adopted in Britain. The later cult of Watt is evidence of memory, not of cause.' },
        { text: 'Max Weber\'s The Protestant Ethic and the Spirit of Capitalism (1904–05), linking Protestant discipline to enterprise', strong: false, note: 'Weak: an interpretation, not evidence for this case — and the Protestant Dutch Republic, Prussia and Scandinavia did not lead in the same way.' },
        { text: 'British cotton and iron output leading the world by the 1840s, taken as proof that Britain had the right conditions', strong: false, note: 'Circular: it uses the outcome to prove the conditions that should explain it.' },
      ],
      counter: [
        { text: 'On the Dutch objection: concede that Dutch wages were high, then demonstrate that Dutch energy from peat and imported coal was dearer than British coal, so the ratio of wages to energy prices still singles out Britain.', correct: true, feedback: 'Best: it accepts the fact, sharpens the mechanism and shows why the counter-example fits.' },
        { text: 'On the Dutch objection: dismiss it, since the Dutch Republic was too small, and too dependent on trade and finance rather than manufacture, to be a fair test of a thesis about machines.', feedback: 'Dismissive. Size and trade are not the issue: the counter-example tests the mechanism directly and must be met with evidence.' },
        { text: 'On the Dutch objection: concede it in full and abandon the wage argument, putting Mokyr\'s "Industrial Enlightenment" of science and craft skill in its place as the main explanation.', feedback: 'Over-concession. The objection calls for refinement, not surrender.' },
        { text: 'On the Dutch objection: answer that the Dutch, despite their high wages, lacked the inventiveness and restless spirit of enterprise that drove British makers to mechanise, as their slower record of invention shows.', feedback: 'Unfalsifiable and false: the Dutch Republic was a centre of science and technology.' },
      ],
      explanation: 'The committee objected that the Dutch had even higher wages yet did not lead. Strong dissertations name a mechanism and answer counter-examples by refining it.',
    },
    {
      id: 'v-d2',
      question: 'Was the Black Death a turning point?',
      theses: [
        { text: 'In England and much of western Europe, mortality of perhaps a third to a half from 1348 raised survivors\' bargaining power and hastened the end of serfdom; in parts of eastern Europe lords tightened control, so outcomes depended on existing power.', correct: true, feedback: 'Specific, arguable and defensible: it sets a scope, names a mechanism and builds in the comparison that tests it.' },
        { text: 'The Black Death changed everything about the medieval world, from its economy and religion to its art, medicine and family life, and no part of European life after 1351 can be understood without reference to it.', feedback: 'Too broad: "everything" cannot be tested, and a claim that no part of life after 1351 makes sense without it is a slogan, not a thesis.' },
        { text: 'The Black Death came as a judgement meant to purge a sinful age, as many who lived through 1348 believed, and its real turning point was the spiritual renewal that followed the great dying in penitent processions and new devotions.', feedback: 'Unfalsifiable: a providential claim no evidence could test — though it is evidence of how some contemporaries thought.' },
        { text: 'The Black Death killed a large share of Europe\'s population between 1347 and 1351, perhaps a third to a half in many regions, and plague returned again and again in the centuries that followed, until its last great western European outbreaks in the early eighteenth century.', feedback: 'Descriptive: true, but it does not say whether, or how, the deaths made a turning point.' },
      ],
      evidence: [
        { text: 'Real-wage series for English labourers rising markedly in the decades after 1350', strong: true, note: 'Directly supports the bargaining-power mechanism.' },
        { text: 'The Ordinance (1349) and Statute (1351) of Labourers trying to hold wages at pre-plague levels', strong: true, note: 'Strong: the Crown legislated against exactly the pressure the thesis describes.' },
        { text: 'The English Peasants\' Revolt of 1381, with the rebels\' demand at Mile End for an end to serfdom', strong: true, note: 'Supports rising expectations and conflict, though its immediate causes, including the poll tax, need care.' },
        { text: 'The tightening of serfdom in parts of eastern Europe in later centuries', strong: true, note: 'Essential for the comparative claim: the same shock produced different outcomes.' },
        { text: 'England\'s population did not regain its pre-plague level until the 16th or 17th century', strong: true, note: 'Supports persistence: the shock was not quickly undone.' },
        { text: 'Ancient DNA from the East Smithfield burials in London (Bos et al., 2011) identifying Yersinia pestis', strong: false, note: 'Strong evidence about the cause of the pandemic — but irrelevant to whether it was a turning point.' },
        { text: 'Boccaccio\'s account in the Decameron of plague in Florence in 1348, with its mass graves', strong: false, note: 'Powerful evidence of experience in one city; weak evidence for long-term structural change.' },
      ],
      counter: [
        { text: 'On the "trend already under way" objection: accept the strain before 1347, but argue that plague\'s scale and recurrence turned a slow trend into a break — one whose results differed between east and west.', correct: true, feedback: 'Best: it concedes the strongest point and uses the thesis\'s own comparison to answer it.' },
        { text: 'On the "trend already under way" objection: deny it, arguing from the evidence of rising population and trade that Europe\'s economy was growing steadily before 1347 and faced no crisis for plague to deepen.', feedback: 'False: the Great Famine of 1315–17 and earlier strains are well documented.' },
        { text: 'On the "trend already under way" objection: agree that plague after 1348 merely sped up changes that were coming anyway, and drop the claim that it was a turning point, keeping it as an accelerant.', feedback: 'Over-concession. Acceleration on this scale can itself be a turning point; argue it.' },
        { text: 'On the "trend already under way" objection: reply that economic historians, being too materialist, cannot judge a turning point, which has to be shown in culture, religion and art as well as in wages.', feedback: 'Attacking the critic is not answering the evidence — and the thesis itself makes an economic claim.' },
      ],
      explanation: 'The committee objected that demographic and economic strain predated 1347. A turning-point claim concedes prior trends, then shows what the shock changed — and where it did not.',
    },
    {
      id: 'v-d3',
      question: 'Why did the Mexica empire fall?',
      theses: [
        { text: 'Tenochtitlan fell in 1521 chiefly because Tlaxcala and other Indigenous polities, seeking to end Mexica rule, supplied most of the besiegers while the smallpox of 1520 devastated the city: Spanish arms mattered within an Indigenous war.', correct: true, feedback: 'Specific, arguable and defensible, and consistent with recent scholarship such as Restall\'s and Townsend\'s. It ranks causes and can be tested against the sources.' },
        { text: 'The Spanish won because Europeans were more advanced: their guns, steel armour, horses and ships gave a few hundred men a decisive edge over Mexica armies many times their size, as Cortés\'s victories in open battle in 1519 seemed to show.', feedback: 'Too broad, and tech-tree thinking: it ignores alliances, disease and the Mexica\'s own formidable military.' },
        { text: 'The Mexica empire fell because it was destined to fall: omens and prophecies had foretold its end to Motecuhzoma, and the arrival of the Spaniards from the sea in 1519 fulfilled them.', feedback: 'Unfalsifiable: no evidence could count against destiny — and the omen stories come from sources compiled after the conquest.' },
        { text: 'Cortés landed in 1519, the Spaniards were driven from the city in 1520, smallpox struck that year, and after a long siege by land and lake, with thirteen brigantines on Lake Texcoco, Tenochtitlan fell on 13 August 1521.', feedback: 'Descriptive: an accurate sequence of dates, not an explanation.' },
      ],
      evidence: [
        { text: 'The Lienzo de Tlaxcala (c. 1550s), depicting Tlaxcalan warriors as co-conquerors', strong: true, note: 'Strong for the alliance argument — and a source with its own purpose: Tlaxcala sought privileges from the Crown.' },
        { text: 'Cortés\'s own letters to Charles V (1519–26) mentioning very large allied forces', strong: true, note: 'Strong precisely because Cortés had every reason to magnify Spanish deeds, yet still records the allies.' },
        { text: 'Book 12 of the Florentine Codex describing the smallpox epidemic of 1520 in Tenochtitlan', strong: true, note: 'Strong Nahua testimony on the epidemic, compiled decades later — weigh its distance.' },
        { text: 'Thirteen brigantines, built with Indigenous labour, controlling Lake Texcoco during the siege', strong: true, note: 'Relevant: Spanish technique working through Indigenous labour and alliance.' },
        { text: 'Post-1521 Spanish and Nahua accounts of Motecuhzoma taking Cortés for the god Quetzalcoatl', strong: false, note: 'Weak: the story appears in post-conquest sources and is now seen as a later construction (Restall, Townsend).' },
        { text: 'The huey tzompantli skull rack excavated near the Templo Mayor, attesting mass human sacrifice', strong: false, note: 'True and well attested, but irrelevant to the military outcome; sacrifice mattered later in Spanish justifications.' },
        { text: 'Jared Diamond\'s Guns, Germs, and Steel (1997) on Pizarro\'s capture of Atahuallpa at Cajamarca', strong: false, note: 'A synthesis, not evidence, built on a different case (Peru, 1532); its stress on guns and steel is questioned for Tenochtitlan.' },
      ],
      counter: [
        { text: 'On the "Spaniards still won" objection: concede that Spanish leadership, steel and ships were necessary, then argue they were not sufficient, as the Spaniards\' rout from the city in 1520 reveals.', correct: true, feedback: 'Best: it separates necessary from sufficient causes and uses evidence to rank them.' },
        { text: 'On the "Spaniards still won" objection: deny that the Spanish played an important role; Tlaxcalan and other allied warriors did most of the fighting and dying, which makes the Spaniards a sideshow in their own campaign.', feedback: 'Overcorrection. The thesis does not need, and the evidence does not support, erasing the Spanish.' },
        { text: 'On the "Spaniards still won" objection: accept it, abandon the alliance argument and return to Spanish arms, ships and leadership as the main cause of the city\'s fall in 1521.', feedback: 'Over-concession. The objection can be met by distinguishing necessary from sufficient causes.' },
        { text: 'On the "Spaniards still won" objection: say that the Spanish sources, starting with Cortés\'s letters to Charles V, are self-serving and so cannot show who won or how the city fell.', feedback: 'Blanket rejection of a type of source is not method — and Cortés\'s letters even support the alliance case.' },
      ],
      explanation: 'The committee objected that the Spaniards still led and won. Distinguish necessary from sufficient causes, then show with evidence what each contributed.',
    },
  ],

  outro: [
    { who: 'Third examiner', text: 'You may leave the table. You have shown habits of mind — sourcing, corroborating, weighing, arguing — and you carry a map of the field and its great debates.' },
    { who: 'Minerva', text: 'Be honest about what that means. The Archive cannot give you a doctorate. A real one takes years: reading monographs in depth, learning the languages your sources demand, archival work, and an original contribution others can test.' },
    { who: 'Minerva', text: 'So begin there. Every Age holds a reading list, from first steps to specialist debates. Read the deep works, follow their footnotes, and look for the question no one has yet answered.' },
    { who: 'Minerva', text: 'Hegel\'s owl flies at dusk. Yours has only just left the branch.' },
  ],
};
