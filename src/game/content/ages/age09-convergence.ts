import type { Age } from '../types';

export const age09: Age = {
  id: 'convergence',
  num: 9,
  title: 'The Great Convergence',
  subtitle: 'Silver, sugar and the comparing of empires',
  span: 'c. 1450 – 1750 CE',
  focus: { lon: 120.98, lat: 14.6, label: 'Manila Bay' },
  scene: 'harbor',
  skill: 'comparison',

  intro: [
    { who: 'Minerva', text: 'Sea air and silver, Apprentice. This is Manila, where from 1571 Spanish galleons from Acapulco met junks from Fujian. For the first time, regular trade circled the whole globe.' },
    { who: 'Minerva', text: 'The same centuries brought catastrophe: epidemics and conquest in the Americas, and the forced transport of millions of Africans across the Atlantic.' },
    { who: 'Minerva', text: 'Your skill is comparison. Hold two societies side by side — not to rank them, but to see what each problem, choice and outcome really was.' },
  ],

  lesson: {
    title: 'Comparison',
    lines: [
      { who: 'Minerva', text: 'Comparison is how historians test explanations. If a cause is real, it should matter wherever its conditions recur.' },
      { who: 'Minerva', text: 'Step one: choose a shared question, not a scoreboard. "How did empires pay their soldiers?" can be compared; "Which empire was best?" cannot.' },
      { who: 'Minerva', text: 'Step two: check that your categories fit both cases. Words such as "empire", "feudal" or "gunpowder state" may describe one case well and distort another.' },
      { who: 'Minerva', text: 'Step three: look for similarity and difference. Similar outcomes from different causes, or different outcomes from similar causes, are where explanations are made.' },
      { who: 'Minerva', text: 'Step four: trace connections. In this age societies were not sealed test tubes; silver, people, crops and ideas moved between them. Comparison and connection belong together.' },
      { who: 'Minerva', text: 'Step five: watch the comparer. A contemporary who compares his own society with another is often making an argument about home.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd9-sangley',
      name: 'Sangley merchant',
      role: 'Imagined echo · The Parián, Manila · c. 1600',
      imagined: true,
      look: { skin: '#d4ab80', robe: '#2e4a6a', trim: '#b03a2a', hair: '#141010', hat: 'cap', prop: 'scroll' },
      lines: [
        { text: 'Each spring our junks sail from Fujian with silk, porcelain and cotton cloth. Each summer the galleon from Acapulco brings silver — Mexican and Peruvian silver — and we carry it home.' },
        { text: 'The Spaniards call us Sangleys and make us live outside their walls, in the Parián. They need us, they fear us, and they tax us.' },
        { text: 'At home the emperor\'s officials now want taxes paid in silver. In China silver buys more gold than it does in Europe, so silver flows to us from half the world.' },
        { who: 'Minerva', text: 'Spanish Manila was founded in 1571, and the galleons sailed until 1815. Dennis Flynn and Arturo Giráldez (1995) argued that 1571 marks the birth of truly global trade, with China as the decisive market for silver.' },
        { who: 'Minerva', text: 'Behind the silver lay Potosí, where Indigenous men conscripted under the colonial mita mined and refined ore in lethal conditions. A comparison of markets must include the people who paid.' },
        { who: 'Minerva', text: 'The merchant is imagined; the fear was real. In 1603 Spanish forces and their allies killed many thousands of Manila\'s Chinese residents; estimates of the dead vary, many near 20,000.' },
      ],
      question: {
        id: 'd9-sangley-q',
        prompt: 'Why did so much American silver end up in China? Which explanation fits the evidence best?',
        options: [
          { text: 'A vast Chinese economy taxed in silver valued it more than Europe or the Americas did, so merchants profited by shipping it east.', correct: true, feedback: 'Yes. Comparing silver\'s value across markets explains the direction of the flow. Chinese demand, not European initiative alone, drove the trade.' },
          { text: 'Portuguese and Spanish warships forced Ming China to open its ports and to accept American silver in payment for silk and porcelain.', feedback: 'No. Ming China was not coerced. Chinese merchants and officials sought silver; Europeans were intermediaries in an Asian-centred trade.' },
          { text: 'China had no other supplier, so every ounce of silver that its economy needed had to come from the mines of the Americas.', feedback: 'China also imported vast quantities from Japan in this period. The issue was relative value and demand, not total absence.' },
          { text: 'Chinese elites hoarded silver as jewellery and ornament, so demand for it was a luxury fashion, not a need of the economy.', feedback: 'Silver was money: it paid taxes and wages and settled trade. That is why demand was so large.' },
        ],
        explanation: 'Comparing prices across markets can explain flows of goods. Ask where something was worth more, and why.',
        skill: 'comparison',
      },
      unlocks: ['c9-silver'],
      evidence: [
        { id: 'e9-silver', title: 'Silver flows to China', kind: 'scholarship', origin: 'Manila · from 1571', text: 'Galleons from Acapulco met junks from Fujian. Silver was worth more in China than in Europe. Flynn and Giráldez saw Chinese demand as the motor; Europeans acted as intermediaries in an Asian-centred trade.', caveat: 'A story of markets: it leaves out the Indigenous men forced under the mita to mine Potosí\'s silver in lethal conditions.' },
      ],
    },
    {
      kind: 'source',
      id: 'd9-afonso',
      source: {
        title: 'Letter to King João III of Portugal',
        creator: 'Afonso I (Mvemba a Nzinga), king of Kongo',
        date: '1526',
        origin: 'Mbanza Kongo, Kingdom of Kongo (in today\'s northern Angola)',
        kind: 'Royal letter in Portuguese, written by the king\'s secretaries',
        translation: 'Close paraphrase based on the Portuguese text in António Brásio (ed.), Monumenta Missionaria Africana, vol. 1 (Lisbon, 1952), and published English translations',
        isParaphrase: true,
        excerpt:
          'Sir, Your Highness should know how our kingdom is being lost in many ways. Merchants come with goods our people covet, and spread them through the land so that our vassals no longer obey us. And every day they seize our people — free men, sons of our nobles and vassals, even members of our own family — and sell them. So great is this corruption that our land is being emptied of its people. … We ask Your Highness to send us only priests and people to teach in schools, and no more merchandise, for it is our will that in these kingdoms there should be no trade in slaves nor any outlet for them.',
        provenance:
          'Afonso\'s letters survive in Portuguese royal archives and were published by António Brásio from 1952. They were written in Portuguese by royal secretaries, some of them Kongolese educated by missionaries.',
        context:
          'Afonso (r. 1509–42) was a Catholic king who built churches, sent his son Henrique to study in Portugal (he was named a bishop in 1518) and corresponded with Lisbon as a fellow monarch. He did not oppose slavery as such — Kongo had its own forms of slavery — but uncontrolled Portuguese trading undermined royal authority. Within months he instead set up officials to check that people sold had been lawfully enslaved.',
      },
      questions: [
        {
          id: 'd9-afonso-q1',
          prompt: 'What does Afonso actually ask the Portuguese king to do?',
          options: [
            { text: 'Restore royal control: stop uncontrolled merchants seizing free people, and send priests and teachers instead.', correct: true, feedback: 'Yes. His complaint is lost authority and the enslavement of free subjects, nobles included. He soon accepted a trade regulated under royal supervision.' },
            { text: 'Abolish slavery and the slave trade everywhere, on the principle that no human being may rightly be owned by any other.', feedback: 'That projects later abolitionism onto him. Kongo had its own slavery; Afonso objected to the uncontrolled enslavement of his free subjects.' },
            { text: 'Withdraw every Portuguese subject from Kongo, priests included, and end the alliance between the two Christian crowns.', feedback: 'No. He asks for priests and teachers, and writes as a Christian ally and fellow king seeking help within the relationship.' },
            { text: 'Send more merchants and goods, so that competition among traders would raise the prices Kongo was paid for captives.', feedback: 'The reverse: he asks for no more merchandise, because the merchants\' trade dissolves his vassals\' loyalty to the crown.' },
          ],
          explanation: 'Read for the specific request. Resist turning a sixteenth-century ruler into a modern hero or villain; locate his concerns in his own world.',
          skill: 'close-reading',
        },
        {
          id: 'd9-afonso-q2',
          prompt: 'Compare Afonso\'s position with that of the Ming court facing European traders in the same century. What is the most useful comparison?',
          options: [
            { text: 'Both sought royal control of foreign trade, but Kongo\'s exports were increasingly people, which made the trade a solvent of the state.', correct: true, feedback: 'Yes. A shared question — "Who controls foreign trade?" — exposes a crucial difference: what was exported. Silk and porcelain did not depopulate China.' },
            { text: 'Both faced European traders, but China was an advanced civilisation and Kongo a backward one, which explains why outcomes differed.', feedback: 'Ranking explains nothing. Afonso ran a literate Christian court with ties to Lisbon and Rome. The difference lay in the structure of the trade.' },
            { text: 'There is little to compare: the two kingdoms had no connection, so any likeness between them is pure coincidence.', feedback: 'They were connected: American silver, mined partly by enslaved Africans and conscripted Indigenous workers, flowed to China. Comparison and connection meet here.' },
            { text: 'Both kingdoms fell under Portuguese rule within the century, so the useful comparison is between their two conquests.', feedback: 'Neither did. Portugal later held footholds at Macau and Luanda, but never ruled Ming China or the kingdom of Kongo.' },
          ],
          explanation: 'Good comparisons ask the same question of different cases and let the answers differ. Explain differences by structures, not by ranking peoples.',
          skill: 'comparison',
        },
        {
          id: 'd9-afonso-q3',
          prompt: 'The letter was written in Portuguese by royal secretaries for a Portuguese king. How should that shape your reading?',
          options: [
            { text: 'It is a diplomatic letter in the Christian, royal language Portugal respected: that framing is itself evidence of Kongolese statecraft.', correct: true, feedback: 'Exactly. Afonso spoke his correspondent\'s language, literally and rhetorically. Rhetoric aimed at a reader is a skill, not a weakness.' },
            { text: 'It cannot represent Kongolese views at all, because it is written in Portuguese, by secretaries whom missionaries had educated.', feedback: 'The language of composition does not erase authorship. Kongolese elites used Portuguese literacy for their own ends.' },
            { text: 'The secretaries probably wrote it on their own initiative, so it tells us about missionary views rather than the king\'s.', feedback: 'There is no evidence of that. The letters fit a consistent royal policy over many years.' },
            { text: 'It is a plain, factual report on the slave trade; a Christian king writing to his ally had no reason to exaggerate the harm he describes.', feedback: 'It is an argument. It describes the trade in order to persuade João III to act, and the king had every reason to stress the harm.' },
          ],
          explanation: 'Diplomatic letters are performances for a reader. Ask what the writer needed the reader to feel and do.',
          skill: 'sourcing',
        },
      ],
      unlocks: ['c9-atlantic'],
      evidence: [
        { id: 'e9-afonso', title: 'Afonso I writes to Lisbon', kind: 'text', origin: 'Mbanza Kongo · 1526', text: 'Writing as a Christian king to a fellow monarch, Afonso complains that uncontrolled Portuguese merchants undermine his authority and enslave free subjects, even his kin; he asks for priests and teachers.', caveat: 'Composed by royal secretaries for a Portuguese reader; Afonso sought to regulate the slave trade, not to end slavery.' },
        { id: 'e9-middle-passage', title: 'The Middle Passage in numbers', kind: 'data', origin: 'SlaveVoyages database · 1501–1866', text: 'About 12.5 million Africans were forced aboard ships bound for the Americas, and about 10.7 million survived the Middle Passage to disembark. Most were transported after 1700.', caveat: 'Estimates from voyage records: they count people carried, not the lives, resistance and loss behind each number.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd9-mughal',
      name: 'Revenue clerk',
      role: 'Imagined echo · Fatehpur Sikri, Mughal India · c. 1580',
      imagined: true,
      look: { skin: '#9a6a44', robe: '#f0e6d0', trim: '#b04a2a', hair: '#141010', hat: 'turban', prop: 'book' },
      lines: [
        { text: 'Our emperor Akbar\'s grandfather Babur won Hindustan at Panipat in 1526 with cannon and matchlocks behind a line of carts — a method learned from the Ottomans.' },
        { text: 'But guns do not pay soldiers. My work is the land survey: every field measured, its yields averaged over ten years, and the revenue fixed in cash.' },
        { text: 'Every officer holds a numbered rank, a mansab, and must keep horsemen to match it. Rajputs and Persians, Turks and Indian Muslims all serve the throne.' },
        { who: 'Minerva', text: 'Marshall Hodgson, in The Venture of Islam (1974), and William H. McNeill grouped the Ottomans, Safavids and Mughals as "gunpowder empires". The label stuck.' },
        { who: 'Minerva', text: 'Critics note that firearms did not create these states. The early Safavids rose on cavalry and religious devotion; revenue, the incorporation of elites and legitimacy mattered at least as much as guns.' },
        { who: 'Minerva', text: 'The clerk is imagined. The survey, the mansab ranks and Panipat are recorded in Mughal sources such as Babur\'s memoirs and Abu\'l-Fazl\'s Akbarnāma.' },
      ],
      question: {
        id: 'd9-mughal-q',
        prompt: 'Why is "gunpowder empire" a risky comparative label?',
        options: [
          { text: 'Because it picks one shared technology and implies that it explains the empires, whose rise rested on many factors that differed.', correct: true, feedback: 'Yes. A label built on one trait can become a hidden causal claim. Compare institutions, revenue and legitimacy too.' },
          { text: 'Because these empires made little real use of gunpowder weapons, and won their wars with cavalry and mounted archers instead.', feedback: 'They used guns extensively: Chaldiran (1514) and Panipat (1526) show it. The question is how much guns explain.' },
          { text: 'Because only European states mastered effective firearms, so the label credits Islamic empires with a European technology.', feedback: 'Gunpowder was a Chinese invention, and the Ottomans were among the leading gun-founders of the age.' },
          { text: 'Because it lumps together three Islamic empires that were bitter rivals, and comparing rival states with one another can only mislead.', feedback: 'Comparison is valuable, rivals included. The risk is a label that decides in advance the answer the comparison is meant to test.' },
        ],
        explanation: 'Comparative labels are hypotheses. Test whether the shared feature in the name really explains the shared outcome.',
        skill: 'comparison',
      },
      unlocks: ['c9-gunpowder'],
      evidence: [
        { id: 'e9-panipat', title: 'Guns at Chaldiran and Panipat', kind: 'text', origin: 'Chaldiran and Panipat · 1514–26', text: 'Ottoman guns defeated the Safavids at Chaldiran in 1514. At Panipat in 1526 Babur won Hindustan with cannon and matchlocks behind a line of carts, a method learned from the Ottomans.', caveat: 'Panipat is known through Mughal sources such as Babur\'s own memoirs: the victor\'s telling of his victory.' },
        { id: 'e9-mughal-revenue', title: 'Akbar\'s survey and ranks', kind: 'text', origin: 'Mughal India · c. 1580', text: 'Fields were measured, yields averaged over ten years and revenue fixed in cash. Every officer held a numbered rank, a mansab, obliging him to keep a set number of horsemen.', caveat: 'Known from court sources such as Abu\'l-Fazl\'s Akbarnāma: the view from the throne, not from the villages surveyed.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd9-match',
      challenge: {
        type: 'match',
        title: 'Same Problems, Different Solutions',
        prompt: 'Every early modern state had to bind its elites, raise revenue and secure loyalty. Match each state to one of its distinctive solutions.',
        pairs: [
          { left: 'Ottoman empire', right: 'Devşirme: levying Christian boys to be converted and trained as soldiers and officials loyal only to the sultan' },
          { left: 'Safavid Iran', right: 'Proclaiming Twelver Shiʿism the faith of the realm from 1501' },
          { left: 'Mughal India', right: 'Mansabdari: numbered ranks obliging officers to maintain set numbers of cavalry' },
          { left: 'Ming China', right: 'The "Single Whip" reforms, folding taxes and labour dues into payments in silver' },
          { left: 'Tokugawa Japan', right: 'Alternate attendance (sankin-kōtai): lords spent alternate years in Edo and kept their families there' },
          { left: 'Spanish Peru', right: 'Turning the Andean mit\'a into a forced labour draft for the Potosí mines' },
          { left: 'Kingdom of Kongo', right: 'A Catholic church and royal cult under the Kongolese king\'s patronage' },
        ],
        explanation: 'Comparing solutions to a shared problem reveals both common pressures and real choices. None was a rung on a single ladder of progress.',
        skill: 'comparison',
      },
      unlocks: ['c9-east-asia'],
      evidence: [
        { id: 'e9-solutions', title: 'Same problems, different solutions', kind: 'scholarship', origin: 'Early modern states · c. 1450–1750', text: 'To bind elites, raise revenue and secure loyalty, states built distinct institutions: the Ottoman devşirme, Mughal mansab ranks, the Ming "Single Whip" in silver, Tokugawa alternate attendance.', caveat: 'A comparison of designs: it shows shared pressures and real choices, not which state was "best".' },
        { id: 'e9-japan', title: 'Japan sets the terms', kind: 'scholarship', origin: 'Tokugawa Japan · 1614–1630s', text: 'The shogunate banned Christianity in 1614 and in the 1630s expelled the Portuguese, keeping regulated trade: Dutch and Chinese at Nagasaki, Korea via Tsushima, Ryukyu via Satsuma.', caveat: '"Closed country" (sakoku) is a label coined only in 1801: Japan regulated contact rather than ending it.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd9-dying',
      name: 'Historian of the Americas',
      role: 'Imagined echo · A university archive · 2010s',
      imagined: true,
      look: { skin: '#7a4a2e', robe: '#3a4a3a', trim: '#c8b080', hair: '#1e1410', hat: 'none', prop: 'book' },
      lines: [
        { text: 'In 1972 Alfred Crosby named it the Columbian Exchange: maize, potatoes and cassava went east; wheat, horses, cattle and sugar cane went west — and so did smallpox, measles and influenza.' },
        { text: 'For the peoples of the Americas the result was catastrophe. Many estimates suggest the Indigenous population fell by something like 80 to 90 per cent in the century after 1492, though the starting figure is fiercely debated.' },
        { text: 'We once blamed "virgin-soil" epidemics alone. Now we stress how war, enslavement, forced labour, displacement and famine made people far more vulnerable to disease.' },
        { text: 'Andrés Reséndez (2016) estimated that between 2.5 and 5 million Indigenous people were enslaved in the Americas between 1492 and 1900 — "the other slavery".' },
        { who: 'Minerva', text: 'The historian is imagined; the scholarship is real. Alexander Koch and colleagues (2019) estimated about 60 million people in the Americas in 1492 and a loss of some 90 per cent by 1600 — one estimate among many.' },
      ],
      question: {
        id: 'd9-dying-q',
        prompt: 'Compare the Black Death in Europe (1346–53) with the catastrophe in the Americas after 1492. Which statement is best supported?',
        options: [
          { text: 'Both began with new diseases, but in the Americas repeated epidemics, conquest and enslavement deepened the collapse and blocked recovery.', correct: true, feedback: 'Yes. Comparison isolates the difference: after 1350 Europeans kept control of their land and labour; Indigenous Americans were losing both.' },
          { text: 'Both struck people with no immunity, but in each case disease alone explains the death toll; conquest added little.', feedback: 'The comparison shows the opposite. Similar biological shocks had different outcomes because the political and social contexts differed.' },
          { text: 'The Black Death was the deadlier: it killed a third to a half of all Europeans, while the Americas lost a smaller share of their peoples overall.', feedback: 'Most estimates for the Americas, roughly 80–90 per cent over a century, exceed even high estimates of 30–60 per cent for the Black Death.' },
          { text: 'Indigenous Americans died in far greater numbers because they were genetically weaker than Europeans, as older histories claimed.', feedback: 'An old, discredited idea. Lack of prior exposure mattered, but war, enslavement, famine and disruption greatly increased vulnerability.' },
        ],
        explanation: 'Comparison helps separate a shared cause from the context that shaped its effects. Ask what differed between the cases besides the trigger.',
        skill: 'comparison',
      },
      unlocks: ['c9-exchange'],
      evidence: [
        { id: 'e9-great-dying', title: 'The Great Dying', kind: 'data', origin: 'The Americas · 1492–1600', text: 'Smallpox, measles and influenza, compounded by war, enslavement, forced labour and famine: many estimates suggest Indigenous populations fell by some 80–90 per cent in the century after 1492.', caveat: 'The 1492 figure is fiercely debated, from about 8 million to over 100 million; Koch et al. (2019) proposed about 60 million.' },
        { id: 'e9-other-slavery', title: '"The other slavery"', kind: 'scholarship', origin: 'Andrés Reséndez · 2016', text: 'Reséndez estimated that between 2.5 and 5 million Indigenous people were enslaved in the Americas between 1492 and 1900, by colonists of several empires and by Native slavers.', caveat: 'A broad range for enslavement that was both legal and illegal, carried out by many hands over four centuries.' },
      ],
    },
    {
      kind: 'source',
      id: 'd9-busbecq',
      source: {
        title: 'Turkish Letters: Merit and Birth',
        creator: 'Ogier Ghiselin de Busbecq',
        date: 'Written c. 1555–62; printed in Latin in the 1580s',
        origin: 'Constantinople and Amasya, Ottoman empire; by the Habsburg ambassador',
        kind: 'Latin letters addressed to a friend, later published',
        translation: 'C. T. Forster & F. H. B. Daniell (trans.), The Life and Letters of Ogier Ghiselin de Busbecq, vol. 1 (London, 1881)',
        excerpt:
          'No distinction is attached to birth among the Turks; the deference to be paid to a man is measured by the position he holds in the public service. … In making his appointments the Sultan pays no regard to any pretensions on the score of wealth or rank … Those who receive the highest offices from the Sultan are for the most part the sons of shepherds or herdsmen … These are not our ideas, with us there is no opening left for merit; birth is the standard for everything …',
        provenance:
          'Busbecq served Ferdinand I of Habsburg as ambassador to Süleyman the Magnificent from the mid-1550s to 1562. His four long Latin letters circulated widely in print and were translated into many languages.',
        context:
          'The Habsburgs and Ottomans were rivals for Hungary and the Mediterranean. Busbecq praised Ottoman discipline in order to warn and shame Christian Europe. Many high Ottoman officials did rise from humble origins, often through the devşirme, which took Christian boys from their families as the sultan\'s slaves (kul). He overstates the case: birth and patronage counted too.',
      },
      questions: [
        {
          id: 'd9-busbecq-q1',
          prompt: 'Busbecq compares Ottoman merit with European birth. What is the main purpose of his comparison?',
          options: [
            { text: 'To criticise his own society: Ottoman merit served to warn Christian Europe that aristocratic privilege made it weak.', correct: true, feedback: 'Yes. Comparisons by contemporaries are often arguments about home. The Ottomans here are partly a mirror held up to Habsburg readers.' },
            { text: 'To give an envoy\'s neutral, factual survey of how Ottoman officials were chosen, for the use of Habsburg policy-makers.', feedback: 'Nothing here is counted or neutral. "For the most part" and "no opening left for merit" are rhetorical sweeps.' },
            { text: 'To praise Islam itself, hinting to his Christian readers that the sultan\'s faith produced better government than theirs.', feedback: 'No. Busbecq remained a Catholic in Habsburg service; he admired Ottoman institutions to sharpen Christian resolve.' },
            { text: 'To expose the Ottomans as upstarts: a state run by the sons of shepherds was, to a noble reader, plainly barbarous.', feedback: 'Quite the reverse in this passage. Busbecq is unusually admiring, and says of his own world that there is "no opening left for merit".' },
          ],
          explanation: 'When a source compares two societies, ask which one it is really about. The comparison may serve an argument at home.',
          skill: 'comparison',
        },
        {
          id: 'd9-busbecq-q2',
          prompt: 'What does the context add to "the sons of shepherds or herdsmen" rising to high office?',
          options: [
            { text: 'Many rose through the devşirme, which made Christian boys the sultan\'s slaves: "merit" worked inside coerced recruitment.', correct: true, feedback: 'Yes. Careers open to talent and enslavement were two sides of one institution. Busbecq\'s comparison with European "birth" leaves that out.' },
            { text: 'They rose through open competition, with posts filled by examinations like those that selected officials in Ming China.', feedback: 'No. Advancement came through the palace system, patronage and the sultan\'s favour, not through public examinations.' },
            { text: 'They rose by buying their offices, the usual route to high rank in sixteenth-century states, Ottoman and European alike.', feedback: 'Sale of office was a feature of some European states, France above all. Busbecq\'s point is a contrast, though patronage mattered in both.' },
            { text: 'The phrase is literally true: every high official began as a shepherd\'s son, because the sultan barred the well-born.', feedback: 'Busbecq generalises: "for the most part". Many officials came from established families, and some offices passed within households.' },
          ],
          explanation: 'Before accepting a comparison, check what each side of it leaves out. Here "merit" hides the coercion of the devşirme.',
          skill: 'comparison',
        },
        {
          id: 'd9-busbecq-q3',
          prompt: 'Afonso and Busbecq both wrote across a cultural boundary for a European court. What do the two letters together teach about comparison?',
          options: [
            { text: 'Each serves a purpose: Afonso sets Portugal\'s Christian promises against its traders\' deeds, while Busbecq sets merit against birth.', correct: true, feedback: 'Yes. Read each comparison as an argument with a purpose. Then build your own on a question you choose and evidence you can test.' },
            { text: 'Together they show that Europeans judged every other society as inferior to their own, whether in Africa or in the Ottoman lands.', feedback: 'Neither does. One shows an African king holding Portugal to its own standards; the other a European praising Ottoman government.' },
            { text: 'They show that every comparison made by an interested party is biased, and so should be excluded from historical work.', feedback: 'Bias makes a comparison evidence of a viewpoint; it does not make comparing useless. Historians compare with explicit questions and evidence.' },
            { text: 'They show that comparison was rare before modern social science, which is why both letters seemed so striking to readers at the time.', feedback: 'They compared constantly. Travel accounts, diplomatic reports and histories were full of comparisons.' },
          ],
          explanation: 'Contemporaries\' comparisons are sources, not conclusions. Your own need a stated question, categories that fit both cases, and evidence from each.',
          skill: 'comparison',
        },
      ],
      evidence: [
        { id: 'e9-busbecq', title: 'Busbecq on merit and birth', kind: 'text', origin: 'Constantinople and Amasya · c. 1555–62', text: 'The Habsburg envoy writes that among the Turks "no distinction is attached to birth": the highest officers are mostly "sons of shepherds or herdsmen", while at home "birth is the standard for everything".', caveat: 'A rival\'s envoy praising Ottoman merit to shame Christian Europe; he leaves out the coerced devşirme behind many careers.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd9-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining a "rise of the West" history',
        prompt: 'An old history of "the rise of the West" testifies about the age when the oceans joined. Its statements touch conquest and slavery: press each one with care, then present the evidence that breaks it. Some statements hold up.',
        witness: 'A "rise of the West" history (imagined composite of 19th- and 20th-century views)',
        witnessLook: { skin: '#f0d4b6', robe: '#1e2a3a', trim: '#c0a060', hair: '#8a8a8a', hat: 'none', prop: 'book', elder: true },
        statements: [
          {
            text: 'From 1571 Spanish galleons carried American silver across the Pacific to Manila, where it met the junks of Fujian.',
            press: 'True: Manila linked Acapulco and Fujian from 1571. The question is not whether the trade ran, but who and what drove it.',
          },
          {
            text: 'That trade was Europe\'s doing: European enterprise pushed the silver east, and Chinese demand counted for little.',
            contradicts: ['e9-silver', 'e9-solutions'],
            press: 'A comparison of markets told as the story of one actor. Where was silver worth more, and why did China want it?',
            reveal: 'Silver was worth more in China than in Europe, and the Ming "Single Whip" folded taxes into payments in silver. Flynn and Giráldez saw Chinese demand as the motor; Europeans were intermediaries in an Asian-centred trade.',
          },
          {
            text: 'Japan, meanwhile, shut its doors on the world and traded with no one.',
            contradicts: ['e9-japan'],
            press: 'A famous label, "closed country". When was it coined, and did Japan really trade with no one?',
            reveal: 'The shogunate banned Christianity and expelled the Portuguese, but kept regulated trade: Dutch and Chinese at Nagasaki, Korea via Tsushima, Ryukyu via Satsuma. "Sakoku" was coined only in 1801.',
          },
          {
            text: 'At Panipat in 1526 Babur won Hindustan with cannon and matchlocks.',
            press: 'True: Babur\'s own memoirs tell it, and the method was learned from the Ottomans. But one battle does not explain an empire: the Mughals also needed a land survey and ranks to pay and bind their officers.',
          },
          {
            text: 'Among the Turks, as the envoy Busbecq reported, birth counted for nothing: shepherds\' sons rose freely, on merit alone, to the highest offices.',
            contradicts: ['e9-busbecq', 'e9-solutions'],
            press: 'A contemporary\'s comparison taken at face value. Why was a Habsburg envoy praising Ottoman merit, and how did many of those officials begin their careers?',
            reveal: 'Busbecq praised Ottoman merit to shame Christian Europe. Many high officials rose through the devşirme, a forced levy of Christian boys made the sultan\'s slaves, and birth and patronage counted too. Not "freely".',
          },
          {
            text: 'In Africa, kings sold their own people freely; European traders merely bought what they were offered.',
            contradicts: ['e9-afonso'],
            press: 'A claim that moves responsibility from buyers to sellers. African rulers and merchants did sell captives, often taken in war; but whose demand drove the trade, and what did one African king write to Lisbon?',
            reveal: 'In 1526 Afonso I of Kongo protested that uncontrolled Portuguese merchants were seizing and selling free people, nobles and his own kin among them, and undermining his authority. He sought to regulate the trade, not to end slavery.',
          },
          {
            text: 'In the Americas, slavery meant Africans: the Indigenous peoples were never enslaved.',
            contradicts: ['e9-other-slavery', 'e9-great-dying'],
            press: 'A sweeping "never". Set the two slaveries side by side: what do the estimates for Indigenous people show?',
            reveal: 'Reséndez estimated that between 2.5 and 5 million Indigenous people were enslaved in the Americas between 1492 and 1900, by colonists of several empires and by Native slavers. Enslavement also compounded the epidemics of the Great Dying.',
          },
        ],
        explanation: 'Grand comparisons can hide rankings and missing actors. Ask the same question of each society, check who set the terms and who paid, and keep only the claims that survive the evidence.',
        skill: 'comparison',
      },
    },
    {
      kind: 'debate',
      id: 'd9-gate',
      title: 'The Military Revolution',
      question: 'Did a European "military revolution" explain the rise of the West?',
      briefing: [
        'In a lecture of 1955, published in 1956, Michael Roberts argued that between 1560 and 1660 new infantry tactics, drill and much larger armies transformed European states — a "military revolution".',
        'Geoffrey Parker (1988) widened it: gunpowder weapons, the artillery fortress (trace italienne) and armed sailing ships gave Europeans an edge that helped them control about a third of the world\'s land by 1800.',
        'Critics such as Jeremy Black questioned its timing and scale. Tonio Andrade (2016) argued that China kept pace in gunpowder warfare for centuries and fell behind only in the eighteenth century, during a long peace.',
        'J. C. Sharman (2019) went further: early European expansion succeeded mostly through deference to strong Asian states and through local alliances, not through military superiority.',
      ],
      scholars: [
        { name: 'Michael Roberts', work: 'The Military Revolution, 1560–1660', year: 1956, position: 'Tactical reforms in the Netherlands and Sweden — drill, linear tactics, larger permanent armies — transformed warfare and drove state-building.' },
        { name: 'Geoffrey Parker', work: 'The Military Revolution: Military Innovation and the Rise of the West, 1500–1800', year: 1988, position: 'Gunpowder, artillery fortresses and broadside-armed ships created a European military edge that underpinned global expansion.' },
        { name: 'Jeremy Black', work: 'A Military Revolution? Military Change and European Society, 1550–1800', year: 1991, position: 'The decisive changes came later, after 1660, and were driven by state capacity; the "revolution" compresses a longer evolution.' },
        { name: 'Tonio Andrade', work: 'The Gunpowder Age: China, Military Innovation, and the Rise of the West in World History', year: 2016, position: 'China and Europe innovated in parallel for centuries; a "Great Military Divergence" opened only in the eighteenth century.' },
        { name: 'J. C. Sharman', work: 'Empires of the Weak: The Real Story of European Expansion and the Creation of the New World Order', year: 2019, position: 'Europeans were usually weaker than the great Asian empires on land and expanded through deference, alliances and maritime niches.' },
      ],
      questions: [
        {
          id: 'd9-gate-q1',
          prompt: 'What kind of argument did Parker make that Roberts had not?',
          options: [
            { text: 'A global one: he linked European military change to the rise of Western power across the world.', correct: true, feedback: 'Yes. Roberts\'s revolution concerned European states; Parker turned it into an explanation of global power — which invited global comparison.' },
            { text: 'A sceptical one: he doubted that any real military change had taken place in early modern Europe.', feedback: 'No. Parker strengthened and extended the revolution thesis; it was later critics who questioned its timing and scale.' },
            { text: 'A narrower one: he confined the revolution to the drill and linear tactics of the Dutch and Swedish armies.', feedback: 'That was nearer Roberts\'s starting point. Parker ranged from Italian fortresses to Asian and African warfare.' },
            { text: 'An epidemiological one: he argued that disease, not weapons, explained European success overseas.', feedback: 'Disease belongs to other debates. Parker\'s argument centred on military technology and organisation.' },
          ],
          explanation: 'When a regional thesis becomes a global one, it must survive comparison with every region it claims to explain.',
          skill: 'historiography',
        },
        {
          id: 'd9-gate-q2',
          prompt: 'How did Andrade\'s comparison with China challenge the thesis?',
          options: [
            { text: 'By showing that China kept pace in gunpowder warfare for centuries, so Europe\'s edge was late and contingent, not inherent.', correct: true, feedback: 'Yes. If China kept pace until the eighteenth century, an early-modern "revolution" cannot explain a gap that opened later.' },
            { text: 'By showing that China, though it invented gunpowder, never adopted guns, so the West\'s lead was there from the start.', feedback: 'Andrade shows the opposite: gunpowder weapons were invented in China and used there for centuries.' },
            { text: 'By showing that European guns were too crude to matter, so that Europe\'s expansion owed nothing to military change.', feedback: 'Europeans did develop powerful guns and fortresses. The point is timing and comparison, not denial.' },
            { text: 'By showing that Chinese civilisation was the more advanced, so that Europe\'s later rise was a mere fluke of the eighteenth century.', feedback: 'Andrade compares military practice, not civilisations; ranking is not his method, and he does not call Europe\'s later lead a fluke.' },
          ],
          explanation: 'A comparative test can move a supposed cause in time. Ask when a difference actually appeared before using it to explain an outcome.',
          skill: 'comparison',
        },
        {
          id: 'd9-gate-q3',
          prompt: 'Which conclusion best fits the debate now?',
          options: [
            { text: 'Military change was real, but early expansion relied on allies, local divisions, disease and maritime niches, and decisive superiority came mainly after c. 1750.', correct: true, feedback: 'Yes. That synthesis takes Parker\'s evidence, Andrade\'s chronology and Sharman\'s stress on deference and alliance seriously.' },
            { text: 'Allies and disease played a part, but from 1500 onward European guns, artillery fortresses and broadside ships explain European expansion overseas.', feedback: 'Few now accept that guns won the world from 1500: Ottomans, Mughals and Qing defeated or contained Europeans for centuries, and the edge came later.' },
            { text: 'Roberts\'s critics have won: early modern Europe saw no real military change at all, only a slow growth in the size of armies that every state shared.', feedback: 'Armies grew, fortifications changed and states expanded to pay for war. The debate is over meaning and scale, not existence.' },
            { text: 'Military history has proved a dead end for global history: trade, disease and alliances, not war, decided where empires rose and fell after 1500.', feedback: 'War shaped empires, states and trade everywhere. The question is how, and that requires comparison.' },
          ],
          explanation: 'A strong conclusion combines what each side established. Comparative debates advance by narrowing claims, not by declaring winners.',
          skill: 'comparison',
        },
      ],
      duel: [
        {
          scholar: 'A sceptic',
          claim: 'Gunpowder was Europe\'s secret: firearms gave the West an edge that the great Asian empires lacked.',
          mode: 'rebut',
          accept: ['e9-panipat'],
          win: 'Ottoman guns won at Chaldiran in 1514, and Babur\'s cannon and matchlocks, used on an Ottoman model, won Panipat in 1526. The Ottomans were among the leading gun-founders of the age.',
          miss: 'Find gunpowder weapons in Asian hands.',
        },
        {
          scholar: 'Jeremy Black',
          claim: 'Military power grew out of state capacity: how states raised revenue and bound their elites mattered more than any single weapon.',
          mode: 'support',
          accept: ['e9-mughal-revenue', 'e9-solutions', 'e9-busbecq'],
          win: 'Akbar\'s land survey paid for mansab ranks that kept horsemen in the field; the devşirme and the Single Whip met the same needs of loyalty and revenue. Armies rested on administration.',
          miss: 'Look for how a state paid and bound its soldiers.',
        },
        {
          scholar: 'A sceptic',
          claim: 'In the Americas, at least, European weapons alone explain the conquests.',
          mode: 'rebut',
          accept: ['e9-great-dying'],
          win: 'Smallpox, measles and influenza, with war, enslavement and famine, cut Indigenous populations by perhaps 80–90 per cent. Conquest moved through a demographic catastrophe, not on weapons alone.',
          miss: 'What else devastated the peoples of the Americas after 1492?',
        },
        {
          scholar: 'J. C. Sharman',
          claim: 'In Asia, Europeans were usually weaker than the great states and prospered by deference, trading on those states\' terms.',
          mode: 'support',
          accept: ['e9-japan', 'e9-silver'],
          win: 'Tokugawa Japan expelled the Portuguese and let the Dutch trade only at Nagasaki; at Manila, Europeans served Chinese demand for silver as intermediaries in an Asian-centred trade.',
          miss: 'Find a case where an Asian state, or Asian demand, set the terms.',
        },
      ],
      synthesis: [
        'Few historians now accept a story in which European guns conquered the world from 1500. Europeans were formidable at sea and in fortress warfare, but on land in Asia they were often weak, and in the Americas conquest depended on Indigenous allies and epidemics.',
        'You have seen how comparison tests a causal claim: by asking whether the supposed cause was really unique, whether it came at the right time, and whether it explains the cases it claims to explain.',
      ],
      unlocks: ['c9-military'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have compared silver markets, empires and catastrophes without ranking them. Remember: comparison and connection are partners — these societies were changing one another.' },
    { who: 'Minerva', text: 'Next come revolutions: in politics, in production, and in how history itself was written. You will need everything you have learned to read the historians of the modern age.' },
  ],

  codex: [
    {
      id: 'c9-exchange',
      title: 'The Columbian Exchange and the Great Dying',
      body: [
        'Alfred Crosby\'s The Columbian Exchange (1972) traced the movement of plants, animals and microbes after 1492. American crops — maize, potatoes, cassava, chillies — later fed population growth from China to Africa; Eurasian livestock and sugar cane transformed the Americas.',
        'Smallpox, measles, influenza and other diseases, together with conquest, enslavement and displacement, devastated Indigenous peoples. Estimates of the population of the Americas in 1492 range from about 8 million to over 100 million; many scholars now favour roughly 50–60 million, with losses of around 90 per cent by 1600.',
        'Koch and colleagues (2019) argued that forest regrowth on abandoned fields helped lower atmospheric carbon dioxide around 1610, contributing to the cold of the "Little Ice Age". The claim is debated.',
        'Andrés Reséndez\'s The Other Slavery (2016) showed how the enslavement of Indigenous people — legal and illegal, by colonists of several empires and by Native slavers — ran alongside African slavery for centuries.',
      ],
    },
    {
      id: 'c9-silver',
      title: 'Silver: Potosí to Beijing',
      body: [
        'In 1545 vast silver deposits were found at the Cerro Rico of Potosí, high in the Andes. In the 1570s Viceroy Francisco de Toledo turned the Andean mit\'a into a draft that forced thousands of Indigenous men each year into the mines, and mercury amalgamation, using mercury from Huancavelica, multiplied output.',
        'Potosí became one of the largest cities in the Americas, perhaps over 100,000 people around 1600 (estimates vary). Mining killed and maimed many workers, and mercury poisoned refiners. Mexican mines such as Zacatecas also produced enormous quantities.',
        'Silver crossed the Atlantic to Seville and the Pacific to Manila; the galleons\' route passed Guam, where Spanish conquest from 1668 brought war and epidemics that devastated the Chamorro people. Flynn and Giráldez (1995) argued that Manila\'s founding in 1571 permanently linked all the populated continents, with Chinese demand as the motor.',
        'Japan was also a great exporter of silver to China in the sixteenth and seventeenth centuries. Silver tied distant fortunes together: some historians have blamed disrupted silver imports in the 1630s–40s for the fall of the Ming, a claim others dispute.',
      ],
    },
    {
      id: 'c9-atlantic',
      title: 'The Transatlantic Slave Trade',
      body: [
        'Between 1501 and 1866 about 12.5 million Africans were forced aboard ships bound for the Americas, and about 10.7 million survived the Middle Passage to disembark (estimates from the SlaveVoyages database). Most were transported after 1700; Brazil and the Caribbean received the largest numbers.',
        'Sugar plantations, first on Atlantic islands such as Madeira and São Tomé and then in Brazil and the Caribbean, consumed enslaved lives at terrible rates. African rulers and merchants sold captives, often taken in war, for cloth, metals, guns and cowries; that participation does not diminish the responsibility of the European and colonial buyers whose demand drove the trade.',
        'Kongo\'s Afonso I protested the uncontrolled trade in 1526 but sought to regulate rather than end it; later, Kongo\'s civil wars fed captives into the trade. Enslaved Africans resisted throughout: by revolt at sea and on land, by flight to maroon communities such as Palmares in Brazil, and by keeping languages and faiths alive.',
      ],
    },
    {
      id: 'c9-gunpowder',
      title: 'Ottomans, Safavids and Mughals',
      body: [
        'Under Süleyman (r. 1520–66) the Ottomans ruled from Hungary to Iraq and Egypt. The Safavids, founded by Ismaʿil I in 1501, made Twelver Shiʿism the faith of Iran; Ottoman guns defeated them at Chaldiran in 1514. The Mughals, after Babur\'s victory at Panipat in 1526, ruled most of South Asia by 1700.',
        'Marshall Hodgson\'s The Venture of Islam (1974) and William H. McNeill\'s The Age of Gunpowder Empires (1989) grouped the three as "gunpowder empires". Douglas Streusand (2011) and others keep the comparison but treat guns as one factor among many.',
        'Their comparative interest lies in how they held together diverse elites and faiths: Ottoman arrangements for Christian and Jewish communities and the kul system; Safavid reliance on Qizilbash and on Georgian and Armenian converts; Akbar\'s policy of sulh-i kull ("peace with all") and his Rajput alliances.',
      ],
    },
    {
      id: 'c9-east-asia',
      title: 'Ming, Qing and Tokugawa',
      body: [
        'Geoffrey Parker\'s Global Crisis (2013) places seventeenth-century East Asia within a worldwide wave of war, revolt and famine, worsened by the cold of the Little Ice Age. In 1644 the rebel Li Zicheng took Beijing, the last Ming emperor took his own life, and the Manchu Qing seized the capital.',
        'The Qing conquest of China took decades and cost millions of lives. By about 1760 the Qing ruled an empire far larger than the Ming, including Taiwan, Mongolia and Xinjiang, with Tibet as a protectorate.',
        'In Japan, Tokugawa Ieyasu won at Sekigahara in 1600 and became shogun in 1603. Having banned Christianity in 1614, in the 1630s the shogunate forbade Japanese to go abroad and expelled the Portuguese. The term sakoku, "closed country", was coined only in 1801; Japan kept regulated trade through Nagasaki (Dutch and Chinese), Tsushima (Korea), Satsuma (Ryukyu) and Matsumae (the Ainu).',
      ],
    },
    {
      id: 'c9-europe',
      title: 'Reformation and Scientific Revolution',
      body: [
        'In 1517 Martin Luther\'s theses against indulgences began a split in Latin Christianity that printing spread with unprecedented speed. Protestant and Catholic reformations remade churches and states and fed wars from France to the Holy Roman Empire, culminating in the Thirty Years\' War (1618–48).',
        'Steven Shapin\'s The Scientific Revolution (1996) opens: "There was no such thing as the Scientific Revolution, and this is a book about it." The label implies one coherent event; the changes in astronomy, mechanics and experiment were plural, contested and embedded in society.',
        'Global historians add that European natural knowledge drew on information gathered across the world through trade and empire — plants, maps, observations and practical skills — and that rich traditions of astronomy, medicine and mathematics flourished in the Ottoman, Mughal and Chinese worlds.',
      ],
    },
    {
      id: 'c9-military',
      title: 'The Military Revolution Debate',
      body: [
        'Michael Roberts (1956) coined the "military revolution" for changes in European warfare between 1560 and 1660. Geoffrey Parker (1988) made it a global explanation of Western ascendancy, stressing the artillery fortress, gunpowder infantry and armed ships.',
        'Critics questioned the chronology (Jeremy Black, 1991), proposed a longer series of revolutions (Clifford Rogers, ed., The Military Revolution Debate, 1995), and tested the thesis against Asia: Tonio Andrade (2016) found Chinese gunpowder warfare highly innovative until the eighteenth century.',
        'J. C. Sharman (2019) argued that in Asia Europeans usually acted as deferential junior partners of powerful states, and that in the Americas and Africa they depended on local allies, overturning the idea of early European military dominance.',
      ],
    },
  ],

  cards: [
    { id: 'd9-k1', q: 'What did Alfred Crosby call the transfer of plants, animals and diseases after 1492?', a: 'The Columbian Exchange (book, 1972).' },
    { id: 'd9-k2', q: 'Roughly how many Africans were embarked, and how many disembarked, in the transatlantic slave trade?', a: 'About 12.5 million embarked and 10.7 million disembarked, 1501–1866 (SlaveVoyages estimates).' },
    { id: 'd9-k3', q: 'What did Afonso I of Kongo complain of in 1526?', a: 'That uncontrolled Portuguese trade undermined his authority and enslaved free Kongolese, nobles included.' },
    { id: 'd9-k4', q: 'Why did Flynn and Giráldez date the birth of global trade to 1571?', a: 'Spanish Manila was founded then, linking American silver to Asian markets and connecting all the populated continents.' },
    { id: 'd9-k5', q: 'When was the silver of Potosí found, and who reorganised the mita to work it?', a: 'In 1545; Viceroy Francisco de Toledo turned the Andean mit\'a into a mining draft in the 1570s.' },
    { id: 'd9-k6', q: 'Who grouped the Ottomans, Safavids and Mughals as "gunpowder empires"?', a: 'Marshall Hodgson (The Venture of Islam, 1974) and William H. McNeill.' },
    { id: 'd9-k7', q: 'What was the devşirme?', a: 'The Ottoman levy of Christian boys, converted and trained as the sultan\'s slave soldiers and officials.' },
    { id: 'd9-k8', q: 'What happened in Beijing in 1644?', a: 'Li Zicheng\'s rebels took the city, the last Ming emperor took his own life, and the Qing seized the capital.' },
    { id: 'd9-k9', q: 'Why is "sakoku" (closed country) misleading for Tokugawa Japan?', a: 'The term dates from 1801, and Japan kept regulated trade through Nagasaki, Tsushima, Satsuma and Matsumae.' },
    { id: 'd9-k10', q: 'How does Steven Shapin\'s The Scientific Revolution (1996) begin?', a: '"There was no such thing as the Scientific Revolution, and this is a book about it."' },
    { id: 'd9-k11', q: 'Who coined the "military revolution", and for which period?', a: 'Michael Roberts, in a lecture of 1955 published in 1956, for Europe c. 1560–1660.' },
    { id: 'd9-k12', q: 'What did J. C. Sharman argue in Empires of the Weak (2019)?', a: 'That early European expansion relied on deference to strong Asian states and on local alliances, not on military superiority.' },
  ],

  curiosities: [
    { id: 'q9-ahmad-baba', title: 'A scholar in exile', text: 'In 1591 a Moroccan army armed with firearms crushed Songhay at Tondibi. In 1593–94 leading scholars of Timbuktu were deported to Marrakesh, among them the jurist Ahmad Baba, who reportedly lost some 1,600 books. He returned home in 1608.' },
    { id: 'q9-trepang', title: 'Sea cucumbers for China', text: 'Fleets from Makassar in Sulawesi sailed each year to Arnhem Land in northern Australia to gather and cure trepang (sea cucumber) for Chinese markets; when they began is debated. Yolngu people traded with them, and Makassarese words entered their languages.' },
    { id: 'q9-sor-juana', title: 'A nun defends learning', text: 'In 1691 Sor Juana Inés de la Cruz, a nun and poet in Mexico City, answered a bishop\'s rebuke, written as "Sister Filotea", with a Reply defending women\'s right to study. Largely self-taught, she had a large library, which by tradition she later gave up.' },
  ],

  readings: [
    { author: 'Charles C. Mann', title: '1493: Uncovering the New World Columbus Created', year: 2011, level: 'start', note: 'A vivid global tour of the Columbian Exchange and the silver trade.' },
    { author: 'Steven Shapin', title: 'The Scientific Revolution', year: 1996, level: 'start', note: 'Short, provocative and historiographically sharp.' },
    { author: 'Alfred W. Crosby', title: 'The Columbian Exchange: Biological and Cultural Consequences of 1492', year: 1972, level: 'core', note: 'The founding work of global environmental history.' },
    { author: 'John Thornton', title: 'Africa and Africans in the Making of the Atlantic World, 1400–1680', year: 1992, level: 'core', note: 'African states and people as actors in the Atlantic world, Kongo included.' },
    { author: 'Andrés Reséndez', title: 'The Other Slavery: The Uncovered Story of Indian Enslavement in America', year: 2016, level: 'core', note: 'The enslavement of Indigenous Americans, from Columbus to the twentieth century.' },
    { author: 'Geoffrey Parker', title: 'Global Crisis: War, Climate Change and Catastrophe in the Seventeenth Century', year: 2013, level: 'core', note: 'A worldwide comparative history of the seventeenth-century crisis.' },
    { author: 'Dennis O. Flynn & Arturo Giráldez', title: '"Born with a \'Silver Spoon\': The Origin of World Trade in 1571", Journal of World History 6', year: 1995, level: 'deep', note: 'The classic argument that China\'s demand for silver created global trade.' },
    { author: 'Tonio Andrade', title: 'The Gunpowder Age: China, Military Innovation, and the Rise of the West in World History', year: 2016, level: 'deep', note: 'The comparative challenge to the military revolution thesis.' },
  ],
};
