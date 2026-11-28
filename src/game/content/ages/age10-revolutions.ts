import type { Age } from '../types';

export const age10: Age = {
  id: 'revolutions',
  num: 10,
  title: 'Revolutions',
  subtitle: 'Rights, machines and empires',
  span: 'c. 1750 – 1914',
  focus: { lon: -2.24, lat: 53.48, label: 'Manchester, Lancashire' },
  scene: 'industrial-night',
  skill: 'historiography',

  intro: [
    { who: 'Minerva', text: 'Manchester, a winter night in 1842. Hundreds of chimneys, the thud of steam engines, gaslight on wet streets. Contemporaries called it Cottonopolis.' },
    { who: 'Minerva', text: 'This memory spans c. 1750 to 1914: revolutions in politics, in production and in empire, from Paris and Saint-Domingue to Canton, Delhi and the Congo.' },
    { who: 'Minerva', text: 'Your skill here is historiography. Every event in this Age has been fought over by historians — and the fights themselves have a history.' },
  ],

  lesson: {
    title: 'Historiography: Reading the Readers',
    lines: [
      { who: 'Minerva', text: 'Historiography is the history of interpretation: who argued what, when, from which evidence — and why the argument later changed.' },
      { who: 'Minerva', text: 'Step one: date the interpretation. Georges Lefebvre published his classic on 1789 in 1939, as France faced fascism; François Furet wrote in 1978, as French intellectuals turned against Soviet communism.' },
      { who: 'Minerva', text: 'Step two: find the question. "Why did Europe industrialise?" and "Why did China fail to?" are different questions, and the second assumes Europe was the norm.' },
      { who: 'Minerva', text: 'Step three: find the evidence base. New sources — wage series, plantation records, Haitian and Indian archives — have repeatedly overturned settled views.' },
      { who: 'Minerva', text: 'Step four: map the field as a conversation — classic thesis, revision, counter-revision — and ask what evidence could decide between the positions.' },
      { who: 'Minerva', text: 'Last: a revision is not right because it is new, nor an old view wrong because it is old. Judge interpretations by how much of the evidence they explain.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd10-weaver',
      name: 'Power-loom weaver',
      role: 'Imagined echo · Ancoats, Manchester · c. 1842',
      imagined: true,
      look: { skin: '#e6c09c', robe: '#5d5866', trim: '#d9d2c3', hair: '#4a3020', hat: 'scarf', prop: 'none' },
      lines: [
        { text: 'The bell rings at half past five. I mind four power looms, and the noise is such that we talk with our lips and our hands.' },
        { text: 'The raw cotton comes from the slave plantations of the American South. The cloth we weave goes out through Liverpool to India, China and South America.' },
        { who: 'Minerva', text: 'A reversal. Around 1700 Indian calicoes were so prized in Britain that Parliament passed laws against them in 1700 and 1721. By the 1840s Lancashire cloth was flooding Indian markets.' },
        { who: 'Minerva', text: 'In 1845 Friedrich Engels, who worked for his family\'s cotton firm here, described this city in The Condition of the Working Class in England. Factory inspectors, doctors and workers wrote about it too — each with an angle.' },
        { who: 'Minerva', text: 'This weaver is a composite. Her hours, the cotton\'s route and the city\'s markets are documented; her voice is my imagining, built from inspectors\' reports and workers\' memoirs.' },
      ],
      question: {
        id: 'd10-weaver-q',
        prompt: 'Arnold Toynbee\'s lectures (published 1884) popularised "the Industrial Revolution". Since the 1980s, estimates by Nick Crafts and Knick Harley have shown British growth was slower and steadier than once thought. What follows?',
        options: [
          { text: 'The term survives, but most historians now see a long, uneven transformation concentrated in particular sectors, such as cotton, and in particular regions.', correct: true, feedback: 'Yes. Revised estimates changed the shape of the story — gradual at national level, dramatic in cotton, iron and steam — without abolishing it.' },
          { text: 'There was no Industrial Revolution: the revised national figures show slow, gradual growth, so historians should drop the term as a Victorian myth.', feedback: 'Too far. Slow national averages hide rapid change in cotton, iron and steam, and output per head did eventually break with all earlier history.' },
          { text: 'Toynbee was right after all: the revisions lowered the averages, but the evidence still shows a sudden change felt across the economy at once.', feedback: 'The new estimates contradict this. Much of the British economy — farming, services, small workshops — changed slowly; rapid change was concentrated in a few sectors.' },
          { text: 'The national figures outweigh contemporary testimony: Manchester writers who described upheaval mistook local noise for national change.', feedback: 'Contemporaries\' experience is evidence too — of what change meant in places like Manchester, where it really was rapid. Averages and experience answer different questions.' },
        ],
        explanation: 'Big labels are interpretations. When new evidence changes the shape of a story, historians often keep the label but redefine what it means.',
        skill: 'historiography',
      },
      unlocks: ['c10-industrial'],
      evidence: [
        { id: 'e10-cotton', title: 'Cotton\'s world route', kind: 'data', origin: 'Manchester and Liverpool · 1840s', text: 'Lancashire\'s raw cotton came from slave plantations in the American South; the finished cloth went out through Liverpool to India, China and South America.', caveat: 'The route is documented, though the weaver is a composite; a trade route alone cannot measure how much Britain\'s growth depended on it.' },
        { id: 'e10-calico', title: 'Laws against Indian calicoes', kind: 'text', origin: 'Parliament, Westminster · 1700 and 1721', text: 'Indian calicoes set the standard British makers imitated, and were so prized that Parliament passed laws against them in 1700 and 1721. By the 1840s Lancashire cloth was flooding Indian markets.', caveat: 'Shows Indian competition and state protection; it cannot by itself show how far they pushed Britain to mechanise.' },
      ],
    },
    {
      kind: 'source',
      id: 'd10-rights',
      source: {
        title: 'Declaration of the Rights of Man and of the Citizen',
        creator: 'National Constituent Assembly of France',
        date: 'Adopted 26 August 1789',
        origin: 'Versailles, France',
        kind: 'Constitutional declaration (17 articles)',
        translation: 'Frank Maloy Anderson, The Constitutions and Other Select Documents Illustrative of the History of France, 1789–1907 (2nd edn, 1908)',
        excerpt:
          '1. Men are born and remain free and equal in rights. Social distinctions can be based only upon public utility. 2. The aim of every political association is the preservation of the natural and imprescriptible rights of man. These rights are liberty, property, security, and resistance to oppression. 3. The source of all sovereignty is essentially in the nation; no body, no individual can exercise authority that does not proceed from it in plain terms. … 6. Law is the expression of the general will. All citizens have the right to take part personally, or by their representatives, in its formation. … 17. Property being a sacred and inviolable right, no one can be deprived of it, unless a legally established public necessity evidently demands it, under the condition of a just and prior indemnity.',
        provenance:
          'Debated article by article in August 1789, six weeks after the fall of the Bastille, and later placed at the head of the Constitution of 1791. Printed copies circulated across France and the Atlantic world.',
        context:
          'Drafted by an assembly dominated by lawyers, office-holders and liberal nobles and clergy; Lafayette consulted Thomas Jefferson. Its language is universal, but its authors disagreed sharply about who counted as a full citizen.',
      },
      questions: [
        {
          id: 'd10-rights-q1',
          prompt: 'Article 1 says men are born free and equal in rights. Who was still denied full political rights in 1791?',
          options: [
            { text: 'Women, poorer "passive" citizens below a tax threshold, and the enslaved of Saint-Domingue and France\'s other colonies.', correct: true, feedback: 'Yes. Olympe de Gouges answered with a Declaration of the Rights of Woman (1791); slavery was abolished in 1794, restored in 1802 and ended only in 1848.' },
            { text: 'Women: the Constitution of 1791 gave the vote to adult men, rich or poor, in France and in its colonies alike.', feedback: 'Women were excluded, but so were poorer "passive" citizens below the tax threshold, and the colonies\' enslaved people remained in slavery until 1794.' },
            { text: 'The former nobility, whose hereditary titles were abolished in 1790 and who were then all barred from voting as a class.', feedback: 'Hereditary nobility was abolished in 1790, but former nobles could still be citizens. The exclusions fell on women, the poor and the enslaved.' },
            { text: 'Protestants and Jews, whom the Assembly left outside the nation when it made the Catholic faith a condition of citizenship.', feedback: 'Citizenship had no Catholic test: Protestants won equal rights in 1789 and Jews in 1790–91, after real struggles. The main exclusions by 1791 lay elsewhere.' },
          ],
          explanation: 'Universal language does not tell you how a text was applied. Ask who wrote it, whom it was meant to include, and who fought to be included.',
          skill: 'contextualization',
        },
        {
          id: 'd10-rights-q2',
          prompt: 'A Marxist historian such as Georges Lefebvre and a revisionist such as François Furet both read this Declaration. Which pairing fits their approaches?',
          options: [
            { text: 'Lefebvre: the programme of a bourgeoisie backed by peasants and crowds, with property in Article 17. Furet: a discourse of popular sovereignty driving the Revolution on.', correct: true, feedback: 'Right. One reads the text through social classes, the other through political language and culture.' },
            { text: 'Lefebvre: a statement of universal rights born of Enlightenment ideas and political language. Furet: the charter of a capitalist bourgeoisie — note Article 17 on property.', feedback: 'Reversed. Lefebvre read the Revolution through social classes, as a Marxist; Furet rejected that framework and stressed political culture and language.' },
            { text: 'Both: the programme of a capitalist class of merchants and manufacturers; Furet adds that its leaders spoke the language of popular sovereignty.', feedback: 'Furet rejected the class reading altogether, and Cobban had shown that the revolutionary "bourgeois" were mostly lawyers and office-holders, not capitalists.' },
            { text: 'Both: evidence that Enlightenment books caused the Revolution, since Article 6 echoes Rousseau\'s "general will" — the two differ mainly in emphasis.', feedback: 'Neither held a single-cause view. Lefebvre stressed social groups; Furet stressed political culture, which is far more than the reading of books.' },
          ],
          explanation: 'The same source supports different readings depending on the historian\'s question. Historiography tracks those questions — and what each reading can and cannot explain.',
          skill: 'historiography',
        },
        {
          id: 'd10-rights-q3',
          prompt: 'Free men of colour from Saint-Domingue, such as Julien Raimond and Vincent Ogé, invoked the Declaration to demand equal rights; planters\' lobbies insisted on property. What should a historian conclude?',
          options: [
            { text: 'Its meaning was made in use: the same Declaration armed opposing claims, so its reception matters as much as its drafters\' intent.', correct: true, feedback: 'Yes. Ogé led an armed revolt in 1790 and was executed in 1791; arguments over the Declaration\'s reach fed straight into the colonial crisis.' },
            { text: 'The planters read it correctly: Article 17 calls property sacred and inviolable, and in colonial law the enslaved were property, outside Article 1.', feedback: 'That takes one side\'s reading as the text\'s true meaning. Raimond and Ogé read the same words the other way; the historian must explain both uses.' },
            { text: 'The drafters\' intent settles it: the Assembly had France in mind, so the colonial claims were misreadings of a metropolitan text.', feedback: 'Intent is one question. Historians also study how people took up a text — and its reach to the colonies was debated intensely, in Paris and Saint-Domingue.' },
            { text: 'It had little to do with the colonies: the crisis in Saint-Domingue grew from planters\' feuds with Paris, and rights talk played no real part.', feedback: 'Its application to the colonies was debated intensely, and free men of colour such as Raimond and Ogé made it the basis of their claims.' },
          ],
          explanation: 'Read for reception as well as composition: who used a text, for what, and against whom.',
          skill: 'contextualization',
        },
      ],
      unlocks: ['c10-atlantic'],
      evidence: [
        { id: 'e10-declaration', title: 'Declaration of the Rights of Man', kind: 'text', origin: 'Versailles, France · 26 August 1789', text: 'Men are born and remain free and equal in rights; sovereignty lies in the nation; property is "a sacred and inviolable right". Free men of colour such as Raimond and Ogé invoked it to claim equal rights.', caveat: 'Universal words, limited reach: the 1791 constitution kept women and poorer "passive" citizens from the vote, and colonial slavery went on until 1794.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd10-haiti',
      name: 'Insurgent soldier',
      role: 'Imagined echo · Northern Plain, Saint-Domingue · 1802',
      imagined: true,
      look: { skin: '#3d2417', robe: '#2e3d6a', trim: '#b8342a', hair: '#110c0a', hat: 'wrap', prop: 'spear' },
      lines: [
        { text: 'In August 1791 the cane fields of the Northern Plain burned. We rose in our thousands — many of us born in Africa, many from West Central Africa and the Kongo.' },
        { text: 'In 1793 the French commissioner Sonthonax proclaimed freedom in the North. In February 1794 Paris abolished slavery in every colony. We had forced their hand.' },
        { text: 'Now, in 1802, Bonaparte\'s army has landed under Leclerc. In Guadeloupe they are restoring slavery. We will not go back.' },
        { who: 'Minerva', text: 'On 1 January 1804 Jean-Jacques Dessalines declared Haiti independent: the first state born of a successful revolution by enslaved people. In 1825 France made recognition conditional on an indemnity of 150 million francs.' },
        { who: 'Minerva', text: 'In 1938 C. L. R. James\'s The Black Jacobins made the enslaved the makers of their own revolution. In 1995 Michel-Rolph Trouillot showed how it had been silenced: "unthinkable even as it happened."' },
        { who: 'Minerva', text: 'This soldier is a composite. Few insurgents left writing; we know them mostly through planters\' letters, officials\' reports and court records — sources written in fear or hostility, to be read against the grain.' },
      ],
      question: {
        id: 'd10-haiti-q',
        prompt: 'Trouillot wrote that the Haitian Revolution was "unthinkable even as it happened". What did he mean?',
        options: [
          { text: 'Racial assumptions made a rising by enslaved Africans hard to conceive: it was explained away in the 1790s and then minimised in later histories.', correct: true, feedback: 'Yes. For Trouillot the silence was built into the categories of thought — and then into archives and narratives.' },
          { text: 'News travelled so slowly, and was so tightly censored, that Europe and the United States barely knew of the revolution until long after 1804.', feedback: 'It was widely reported and deeply feared; governments from Washington to Madrid reacted to it as it happened. The silence lay in how it was understood.' },
          { text: 'The insurgents left almost no writing of their own, so historians had no way to tell the revolution from their side and left it out.', feedback: 'Few insurgents wrote, but documents about the revolution are abundant. Trouillot\'s point is that categories of thought, not missing papers, made it unthinkable.' },
          { text: 'Its violence, including the killing of French colonists in 1804, was too shocking for later historians to write about, so they turned away.', feedback: 'Violence did not stop historians writing about the French Revolution and its Terror. Trouillot\'s point concerns power and categories, not squeamishness.' },
        ],
        explanation: 'Silences are produced: in what is recorded, archived, narrated and deemed significant. Ask who could imagine an event — and who wrote it down.',
        skill: 'historiography',
      },
      unlocks: ['c10-haiti'],
      evidence: [
        { id: 'e10-haiti', title: 'Haiti\'s revolution', kind: 'site', origin: 'Northern Plain, Saint-Domingue · 1791–1804', text: 'The rising of the enslaved in August 1791 became a revolution: slavery was abolished in 1793–94, Napoleon\'s army was defeated, and on 1 January 1804 Dessalines declared Haiti independent.', caveat: 'Few insurgents left writing; most records are planters\' letters, officials\' reports and court papers, written in fear or hostility.' },
        { id: 'e10-silencing', title: 'Silencing the Past', kind: 'scholarship', origin: 'Michel-Rolph Trouillot · 1995', text: 'Trouillot argued that the Haitian Revolution was "unthinkable even as it happened": racial assumptions made it hard to conceive, so it was explained away then and minimised in later histories.', caveat: 'An argument about how sources, archives and narratives are made; it tells historians where to look, not what happened.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd10-match',
      challenge: {
        type: 'match',
        title: 'Who Argued What?',
        prompt: 'Match each historian and work to the argument it made.',
        pairs: [
          { left: 'Georges Lefebvre, Quatre-vingt-neuf (1939)', right: 'Four converging revolutions in 1789 — aristocratic, bourgeois, popular and peasant' },
          { left: 'Alfred Cobban, The Social Interpretation of the French Revolution (1964)', right: 'The revolutionary "bourgeoisie" were mostly lawyers and office-holders, not capitalists' },
          { left: 'François Furet, Penser la Révolution française (1978)', right: 'Revolutionary political culture, not class conflict, drove the Revolution towards the Terror' },
          { left: 'C. L. R. James, The Black Jacobins (1938)', right: 'The enslaved of Saint-Domingue made the most radical revolution of the age' },
          { left: 'Eric Williams, Capitalism and Slavery (1944)', right: 'Slavery\'s profits aided British industry; economic interest, more than humanitarianism, ended it' },
          { left: 'Robert C. Allen, The British Industrial Revolution in Global Perspective (2009)', right: 'High wages and cheap coal made labour-saving machinery pay first in Britain' },
          { left: 'Joel Mokyr, The Enlightened Economy (2009)', right: 'An "Industrial Enlightenment" of useful knowledge made sustained invention possible' },
        ],
        explanation: 'Every interpretation has an author, a date and a question. Knowing who argued what, and when, is the first step to judging whether they were right.',
        skill: 'historiography',
      },
      evidence: [
        { id: 'e10-allen', title: 'High wages, cheap coal', kind: 'scholarship', origin: 'Robert C. Allen · 2009', text: 'Allen argues that British wages were high relative to the cost of capital and coal very cheap, so labour-saving, energy-using machines paid in Britain first.', caveat: 'A comparative argument from prices; Jane Humphries and others question how high British wages really were.' },
        { id: 'e10-mokyr', title: 'The Industrial Enlightenment', kind: 'scholarship', origin: 'Joel Mokyr · 2009', text: 'Mokyr argues that an "Industrial Enlightenment" linking science, craft skill and a culture of improvement made sustained invention possible.', caveat: 'Shows that ideas could matter; it is hard to measure how much they mattered beside prices, coal and empire.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd10-famine',
      name: 'Telegraph clerk',
      role: 'Imagined echo · Madras (Chennai) · 1877',
      imagined: true,
      look: { skin: '#76472b', robe: '#eee7d8', trim: '#3a5d88', hair: '#151010', hat: 'turban', prop: 'scroll' },
      lines: [
        { text: 'The wires bring two kinds of news. From Delhi: on the first day of 1877 the Viceroy, Lord Lytton, held a vast assembly to proclaim Queen Victoria Empress of India.' },
        { text: 'From the districts: the monsoon has failed again. Grain still moves by rail — towards the ports and the towns that can pay for it.' },
        { who: 'Minerva', text: 'Droughts linked to El Niño in 1876–79 and 1896–1902 struck India, northern China, north-eastern Brazil and other regions. Mike Davis\'s Late Victorian Holocausts (2001) estimated roughly 30 to 60 million deaths.' },
        { who: 'Minerva', text: 'Davis argued that imperial policy, laissez-faire relief and new world markets turned drought into mass death. Economic historians such as Tirthankar Roy dispute parts of his case; the debate is live.' },
        { who: 'Minerva', text: 'Amartya Sen\'s Poverty and Famines (1981) changed the question: people starve when they lose the means to obtain food — wages, crops, relief — not only when food runs out.' },
        { who: 'Minerva', text: 'The clerk is invented. The mortality figures come largely from colonial censuses and famine reports, compiled by the government whose policies are on trial. Read them with and against their makers.' },
      ],
      question: {
        id: 'd10-famine-q',
        prompt: 'Victorian officials often called these "natural" famines. Which best describes how historians\' interpretations have changed?',
        options: [
          { text: 'From drought as the cause to asking who lost access to food and why, bringing in prices, policy, markets and power alongside climate.', correct: true, feedback: 'Yes. Sen\'s entitlement approach and Davis\'s political ecology moved the debate from rainfall alone to the social distribution of hunger.' },
          { text: 'Historians now agree that climate played no real part: the monsoon failures were ordinary, and policy, relief and markets alone caused the deaths.', feedback: 'No. El Niño droughts were real triggers; the debate is about how states and markets turned drought into famine, not whether drought mattered.' },
          { text: 'Historians now agree, following Davis, that imperial officials deliberately planned the famines as a way to reduce colonial populations.', feedback: 'Davis stressed culpable ideology and policy, but historians — critics and many admirers alike — distinguish this from a plan to kill.' },
          { text: 'Historians now treat the death tolls, drawn from censuses and famine reports, as exaggerated, so the famines were far smaller than Davis claimed.', feedback: 'Exact numbers are uncertain and Davis\'s range is debated, but the scale of mortality is not seriously in doubt.' },
        ],
        explanation: 'Interpretations change when historians change the question — here, from "how much food was there?" to "who could get it, and why not?"',
        skill: 'historiography',
      },
      unlocks: ['c10-asia', 'c10-empire'],
      evidence: [
        { id: 'e10-famine', title: 'The El Niño famines', kind: 'data', origin: 'India, northern China, north-eastern Brazil · 1876–79 and 1896–1902', text: 'Droughts struck several continents. Mike Davis estimated roughly 30–60 million deaths and argued that imperial policy, laissez-faire relief and world markets turned drought into mass death.', caveat: 'The figures rest largely on colonial censuses and famine reports; Tirthankar Roy and others dispute parts of Davis\'s causal case.' },
        { id: 'e10-sen', title: 'Entitlement to food', kind: 'scholarship', origin: 'Amartya Sen, Poverty and Famines · 1981', text: 'Sen showed that people starve when they lose the means to obtain food — wages, crops, relief — not only when food runs out. Who could get grain mattered as much as how much there was.', caveat: 'A framework for explaining famine, not a measurement; each case must be tested against prices, wages and relief records.' },
      ],
    },
    {
      kind: 'source',
      id: 'd10-equiano',
      source: {
        title: 'The Interesting Narrative of the Life of Olaudah Equiano, or Gustavus Vassa, the African',
        creator: 'Olaudah Equiano (Gustavus Vassa), c. 1745–1797',
        date: 'First published 1789',
        origin: 'London',
        kind: 'Autobiography, published by subscription',
        translation: 'Original English; text of the ninth edition (London, 1794)',
        excerpt:
          'This kingdom is divided into many provinces or districts: in one of the most remote and fertile of which, I was born, in the year 1745, situated in a charming fruitful vale, named Essaka. … The first object which saluted my eyes when I arrived on the coast, was the sea, and a slave-ship, which was then riding at anchor, and waiting for its cargo. These filled me with astonishment, which was soon converted into terror… … A commercial intercourse with Africa opens an inexhaustible source of wealth to the manufacturing interests of Great Britain, and to all which the slave-trade is an objection.',
        provenance:
          'Published in London in 1789 and sold by subscription; Equiano revised it through nine British editions in his lifetime. Historians identify the region he describes with Igbo-speaking country in present-day south-eastern Nigeria.',
        context:
          'Equiano, enslaved as a child, bought his freedom in 1766 and became a leading Black abolitionist in London. His book appeared as Parliament first debated abolishing the slave trade. From 1999, and in his 2005 biography, Vincent Carretta reported a 1759 baptismal record and a 1773 naval muster roll giving his birthplace as Carolina.',
      },
      questions: [
        {
          id: 'd10-equiano-q1',
          prompt: 'Carretta\'s two records name Carolina; the Narrative names Essaka. What is the most careful response?',
          options: [
            { text: 'Weigh both: a clerk in 1759 or 1773 may have written down what he was told or assumed — the papers count, but the question stays open.', correct: true, feedback: 'Yes. Carretta argued for reasonable doubt, not proof; Paul Lovejoy (2006) and others defend an African birth. Say what each side rests on.' },
            { text: 'The official records settle it: two documents made years before the book, for no political purpose, outweigh a memoir written for a campaign.', feedback: 'Official records can be wrong too: a boy\'s answer to a clerk, or a clerk\'s assumption, is not automatically better than the man\'s own account.' },
            { text: 'His own account settles it: the Narrative\'s detailed picture of Essaka and Igbo life reads as memory, and clerks often erred, so the records fail.', feedback: 'Detail can come from others\' memories and from reading, and autobiographers shape their stories, especially in a campaign. The records still need explaining.' },
            { text: 'The dispute makes the book unusable: if the birthplace is in doubt, each chapter, his life in Britain included, has to be set aside.', feedback: 'No. Much of the Narrative is well corroborated, and even contested chapters are evidence of abolitionist argument and of shared memory.' },
          ],
          explanation: 'When sources conflict, explain how each was produced before choosing. Sometimes the honest conclusion is a reasoned uncertainty.',
          skill: 'corroboration',
        },
        {
          id: 'd10-equiano-q2',
          prompt: 'Why did the birthplace debate matter so much to historians after Carretta\'s findings?',
          options: [
            { text: 'His early chapters had been taught as rare first-hand testimony of Igbo life and of the slave ship; the question was what kind of source they are.', correct: true, feedback: 'Exactly. If he was Carolina-born, the Africa chapters become memory gathered from others and from reading — still evidence, but of a different kind.' },
            { text: 'It reopened whether the horrors of the Middle Passage had been exaggerated, since his Narrative had been the main evidence for conditions on slave ships.', feedback: 'No. The scale and horror of the trade rest on vast independent evidence, such as the voyage records of the Trans-Atlantic Slave Trade Database.' },
            { text: 'It cast doubt on his whole career: if he invented Essaka, his freedom, his London years and his abolitionist campaign might be invented too.', feedback: 'His freedom, his years in London and his campaigning are well documented. The dispute concerns his early years.' },
          ],
          explanation: 'Historiography asks not only "is it true?" but "what kind of evidence is this, and what has the field built on it?"',
          skill: 'historiography',
        },
        {
          id: 'd10-equiano-q3',
          prompt: 'The final sentence argues that abolition would enrich British manufacturers. Why make this argument in 1789?',
          options: [
            { text: 'To persuade a commercial nation weighing abolition, he joined moral outrage to economic interest — a link that Eric Williams would reopen in 1944.', correct: true, feedback: 'Yes. Abolitionists often paired Christian and humanitarian appeals with promises of profitable "legitimate" trade.' },
            { text: 'Because his real interest was commercial: he hoped to profit from trade with Africa, and opposed the slave trade chiefly as an obstacle to it.', feedback: 'His book is a sustained attack on slavery as a moral wrong. The economic case is a tactic of persuasion aimed at his readers, not the core of his position.' },
            { text: 'Because Britain\'s manufacturers already backed abolition as a body, and he was repeating their published case to win their subscriptions.', feedback: 'They were divided, and Liverpool and Bristol interests fought abolition hard. Equiano was trying to win commercial readers over.' },
            { text: 'Because the slave trade was already unprofitable by 1789, so abolition would cost Britain little — the decline Williams later described.', feedback: 'Drescher\'s Econocide (1977) showed the British slave economy still expanding when the trade was abolished. Equiano was making a case, not reporting a decline.' },
          ],
          explanation: 'A source is an act aimed at an audience. Ask what its author was trying to achieve, and why that argument suited that moment.',
          skill: 'contextualization',
        },
      ],
      unlocks: ['c10-slavery'],
      evidence: [
        { id: 'e10-equiano', title: 'Equiano\'s Narrative', kind: 'testimony', origin: 'London · 1789', text: 'A leading Black abolitionist describes his birth in Essaka, in Igbo-speaking country, and the terror of the slave ship, and argues that commerce with Africa, not the slave trade, would enrich British manufacturers.', caveat: 'Carretta found a 1759 baptism and a 1773 muster roll naming Carolina as his birthplace; whether the Africa chapters are his own memory is disputed.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd10-ledger',
      challenge: {
        type: 'archive',
        title: 'Who was paid for freedom?',
        prompt: 'Britain\'s Abolition Act of 1833 ended slavery in most of its colonies from 1 August 1834, though most of the formerly enslaved were bound as unpaid "apprentices" until 1838. Parliament voted £20 million in compensation. Find out from the records who received it.',
        question: 'Who received the £20 million paid when Britain abolished colonial slavery?',
        archive: 'An imagined reading room and catalogue, modelled on how the real records are kept. The Compensation Commission\'s papers survive at The National Archives, Kew, in series T 71.',
        slips: 4,
        need: 2,
        fonds: [
          {
            name: 'Colonial Office',
            creator: 'The ministry in London that dealt with colonial governors. It kept their dispatches, its own replies, and the petitions sent to it.',
            series: [
              {
                name: 'Governors\' dispatches',
                scope: 'Letters from colonial governors reporting on the state of their colonies.',
                items: [
                  {
                    title: 'Dispatch from the Governor of Jamaica on the apprenticeship',
                    dates: '1835',
                    reveals: 'The governor reports planters\' complaints and the hardships of the "apprentices": formerly enslaved people still bound to work unpaid for their former owners for much of the week.',
                    useful: false,
                    why: 'Valuable on what freedom meant on the estates, but governors did not pay the compensation, so this will not tell you who was paid.',
                  },
                ],
              },
              {
                name: 'Petitions and memorials',
                scope: 'Petitions received from interested parties.',
                items: [
                  {
                    title: 'Memorial of the West India planters and merchants',
                    dates: '1833',
                    reveals: 'Planters and merchants warn that emancipation without compensation would ruin them and their creditors, and ask Parliament for relief.',
                    useful: false,
                    why: 'This is the lobbying before the Act. A request for money is not a record of who received it.',
                  },
                ],
              },
            ],
          },
          {
            name: 'HM Treasury',
            creator: 'The finance ministry. It found the money: in 1835 it borrowed £15 million through a syndicate led by Nathan Mayer Rothschild and Moses Montefiore.',
            series: [
              {
                name: 'The compensation loan',
                scope: 'Papers on raising the loan of 1835: terms, contractors and the securities issued.',
                items: [
                  {
                    title: 'Contract for the loan of £15 million',
                    dates: '1835',
                    reveals: 'The terms on which the syndicate underwrote new government securities, and the dates for paying in the instalments.',
                    useful: false,
                    why: 'This tells you where the money came from, not where it went. The lenders were paid interest; the payees are recorded elsewhere.',
                  },
                ],
              },
            ],
          },
          {
            name: 'National Debt Office',
            creator: 'The office that managed government stock and, under the 1833 Act, made the compensation payments the Commission awarded.',
            series: [
              {
                name: 'Registers of compensation paid',
                scope: 'Payments made on awards, with the payee and the sum (the real series is NDO 4).',
                items: [
                  {
                    title: 'Register of payments: Jamaica awards',
                    dates: '1835–40',
                    reveals: 'Entry by entry: the claim number, the person paid, the sum, and often a London agent or bank receiving the money on the payee\'s behalf.',
                    useful: true,
                    why: 'The office that paid recorded whom it paid. With the Commission\'s awards, this shows the money reaching owners, creditors and their agents.',
                  },
                ],
              },
            ],
          },
          {
            name: 'Slave Compensation Commission',
            creator: 'Set up under the 1833 Act to value the enslaved people held by each owner, hear claims for them and award the money. Payment was made through the National Debt Office in London.',
            series: [
              {
                name: 'Minutes and administration',
                scope: 'The commissioners\' minutes on staff, offices and procedure.',
                items: [
                  {
                    title: 'Minutes of the commissioners\' meetings',
                    dates: '1833–42',
                    reveals: 'Decisions on clerks, rooms, forms and the order in which colonies\' claims would be heard.',
                    useful: false,
                    why: 'Right body, wrong series: these record how the Commission worked, not whom it paid. Read the scope note as well as the fonds.',
                  },
                ],
              },
              {
                name: 'Registers of claims',
                scope: 'Claims colony by colony, each giving the estate, the claimant and the number of enslaved people claimed for.',
                items: [
                  {
                    title: 'Register of claims: Jamaica',
                    dates: '1834–36',
                    reveals: 'Page after page of claims, each giving an estate, a claimant\'s name and the number of enslaved people claimed for, valued by the work they were made to do.',
                    useful: true,
                    why: 'The body that paid recorded who claimed. Historians call these records a near-complete census of slave-ownership in the British Empire in 1833.',
                  },
                ],
              },
              {
                name: 'Counterclaims and contested claims',
                scope: 'Papers on claims disputed by two or more parties, such as an owner and a creditor.',
                items: [
                  {
                    title: 'Counterclaim on a mortgaged estate',
                    dates: '1835–37',
                    reveals: 'A merchant house that had lent money on an estate claims the award ahead of the owner. The Commission rules on which of them will be paid.',
                    useful: true,
                    why: 'The money went to creditors as well as owners, many of them merchants and bankers in Britain. Contested claims show where it flowed.',
                  },
                ],
              },
              {
                name: 'Lists of awards',
                scope: 'Final awards, with the name of each awardee and the sum.',
                items: [
                  {
                    title: 'Awards: British Guiana',
                    dates: '1835–38',
                    reveals: 'Each entry names an awardee and the sum in pounds. Many awards were collected in London by agents, who charged a commission.',
                    useful: true,
                    why: 'The answer in its plainest form: names and sums. Historians found that about half the money went to people living in Britain.',
                  },
                ],
              },
            ],
          },
          {
            name: 'Anti-Slavery Society',
            creator: 'The campaigning society in London. It kept its minutes, correspondence and the pamphlets it printed against slavery and, later, against apprenticeship.',
            series: [
              {
                name: 'Papers on the compensation question',
                scope: 'Resolutions, pamphlets and letters about the £20 million and the apprenticeship system.',
                items: [
                  {
                    title: 'Pamphlets and resolutions on compensation',
                    dates: '1833–38',
                    reveals: 'Arguments over whether owners deserved payment at all, attacks on apprenticeship, and petitions for immediate and full emancipation.',
                    useful: false,
                    why: 'The campaigners argued about compensation but did not pay it. Their papers record the debate, not the payees: records sit with whoever made them.',
                  },
                ],
              },
            ],
          },
          {
            name: 'Papers of a landed family',
            creator: 'A family with a Caribbean estate kept its letters and accounts at its house in England; the papers were later given to a county record office.',
            series: [
              {
                name: 'Estate correspondence',
                scope: 'Letters from the estate\'s attorney and the family\'s London agent.',
                items: [
                  {
                    title: 'Letters from the estate\'s attorney',
                    dates: '1834–35',
                    reveals: 'The attorney reports that the family\'s claim has been lodged, and asks whether their London agent will collect the award.',
                    useful: false,
                    why: 'One family\'s claim, not the whole picture. Once the Commission\'s records have given you the names, papers like these show what the money meant.',
                  },
                ],
              },
            ],
          },
        ],
        explanation: 'Archives are arranged by provenance: by the body that made the records, not by subject. To learn who was paid, go to the body that paid. The Commission named every claimant; historians at UCL built the Legacies of British Slavery database from its records. The enslaved received nothing.',
        skill: 'sourcing',
      },
      evidence: [
        { id: 'e10-compensation', title: 'The compensation records', kind: 'data', origin: 'Slave Compensation Commission, London · 1833–42', text: 'Under the 1833 Act, £20 million was paid to slave-owners and their creditors for the loss of their human "property". The enslaved received nothing, and most were bound as unpaid apprentices until 1838.', caveat: 'Claims were made to get money from the state, so what they say of the people claimed for may differ greatly from life on the estates.' },
      ],
    },
    {
      kind: 'seminar',
      id: 'd10-seminar',
      title: 'Mutiny, Rebellion or War?',
      region: 'South Asia',
      question: 'Was the rising of 1857 a sepoy mutiny, a popular rebellion or a war of independence, and why has its name mattered so much?',
      briefing: [
        'In May 1857 sepoys of the Bengal Army mutinied at Meerut, rode to Delhi and proclaimed the aged Mughal emperor, Bahadur Shah Zafar, their leader. The revolt spread across the north: through Awadh, annexed by the East India Company in 1856, Rohilkhand, Bundelkhand and parts of Bihar. Punjab, Bengal and the south stayed largely quiet, and many Indian troops fought for the British.',
        'British writers called it the Indian Mutiny. In 1909 V. D. Savarkar\'s banned book recast it as a national war of independence. At the centenary in 1957 R. C. Majumdar judged it neither the first, nor national, nor a war of independence, while S. N. Sen\'s history, commissioned by the government, traced a mutiny over religion that grew in places into a political revolt to restore the old order.',
        'Later historians looked below the leaders. Rudrangshu Mukherjee (1984) found in Awadh a popular revolt in which landholders (taluqdars) and peasants rose together after annexation and a harsh revenue settlement. Eric Stokes, in a book published after his death (1986), stressed how much the revolt varied from district to district, and warned against seeking connections before local differences.',
      ],
      scholars: [
        { name: 'V. D. Savarkar', work: 'The Indian War of Independence of 1857', year: 1909, position: 'The rising was a national war of independence in which Hindus and Muslims fought together; the book was written to inspire revolutionaries against British rule, and was banned.' },
        { name: 'R. C. Majumdar', work: 'The Sepoy Mutiny and the Revolt of 1857', year: 1957, position: 'Neither the first, nor national, nor a war of independence: a mutiny of sepoys, joined in some regions by revolts of princes, landholders and others with grievances of their own.' },
        { name: 'Rudrangshu Mukherjee', work: 'Awadh in Revolt, 1857–1858: A Study of Popular Resistance', year: 1984, position: 'In Awadh sepoys, largely recruited there, sparked a popular revolt: taluqdars and peasants, bound together before annexation, rose together against the new revenue settlement and British rule.' },
        { name: 'Eric Stokes', work: 'The Peasant Armed: The Indian Revolt of 1857', year: 1986, position: 'The revolt was a patchwork of local risings; ecology, agrarian society and the choices of British officers and Indian leaders decided where it broke out, so explanation must begin with the district.' },
      ],
      questions: [
        {
          id: 'd10-seminar-q1',
          prompt: 'Savarkar in 1909 and Majumdar in 1957 reached opposite verdicts on what to call 1857. Why did the name matter so much?',
          options: [
            { text: 'Each name carried a verdict: "mutiny" made it a breach of discipline, "war of independence" the first battle of a nation\'s freedom struggle.', correct: true, feedback: 'Yes. A label is an interpretation. Savarkar wrote for revolutionaries; Majumdar, at the centenary, resisted reading a later nationalism back into 1857.' },
            { text: 'Savarkar had found new archival proof of a plot across India, and the historians of 1957 were divided over whether his documents were genuine.', feedback: 'No. Savarkar\'s book was a nationalist interpretation written to inspire, and banned; the dispute in 1957 was over meaning, not forged documents.' },
            { text: 'The British name, "Mutiny", was a neutral military term, so the dispute was in the end about how many sepoys took part, not about its character.', feedback: 'No name here is neutral. "Mutiny" confined the rising to soldiers breaking discipline and set aside the civilians who joined it.' },
            { text: 'Majumdar\'s verdict was the government\'s official line at the centenary, and Sen wrote his more cautious history independently in protest.', feedback: 'Reversed. Sen\'s history was the one the government commissioned; Majumdar published his own book on 1857 independently.' },
          ],
          explanation: 'Names for events are arguments in miniature. Ask who coined a label, when, and what it includes and leaves out.',
          skill: 'historiography',
        },
        {
          id: 'd10-seminar-q2',
          prompt: 'How did Mukherjee\'s study of Awadh challenge Stokes\'s approach?',
          options: [
            { text: 'He showed taluqdars and peasants in Awadh rising against each other after annexation, so that the revolt there was a class war, fought within rural society.', feedback: 'The opposite. Mukherjee found taluqdars and peasants bound together before annexation and rising together after it.' },
            { text: 'He showed that Awadh, annexed in 1856, stayed loyal to the Company, so the revolt there was confined to its sepoys and did not become a rural rising.', feedback: 'No. Awadh was the heart of the rising; Mukherjee\'s subject is the popular revolt that spread through its countryside.' },
            { text: 'Where Stokes split the revolt into districts, he found landholders and peasants in Awadh rising together: connections mattered as much as differences.', correct: true, feedback: 'Yes. Stokes urged historians to look at local differences before linkages; Mukherjee argued that in Awadh the linkages were the story.' },
            { text: 'He confirmed Stokes district by district: in Awadh too, the revolt varied with local differences, ecology and agrarian society.', feedback: 'Mukherjee set out to show the limits of a disaggregated view: in Awadh, annexation and the revenue settlement united the countryside.' },
          ],
          explanation: 'Scale shapes conclusions. A district-by-district view finds variety; a regional view can find solidarity. Ask what each scale can see.',
          skill: 'perspective',
        },
        {
          id: 'd10-seminar-q3',
          prompt: 'Which conclusion about 1857 best fits the work of the last half-century?',
          options: [
            { text: 'It began as a mutiny and grew across much of the north into a wide rebellion of soldiers, landholders, peasants and princes.', correct: true, feedback: 'Yes. That is why many historians now prefer "rebellion" or "uprising". Whether to call it national is still argued.' },
            { text: 'It was a sepoy mutiny and little more; civilians who joined did so mostly for plunder, and their part is largely a later nationalist invention.', feedback: 'The old British view. Studies such as Mukherjee\'s and Stokes\'s show landholders and peasants acting on real grievances of their own.' },
            { text: 'It was a national war of independence, planned in advance, fought across the subcontinent and backed in Punjab and Bengal as in Awadh.', feedback: 'Punjab, Bengal and the south stayed largely quiet, and many Indian troops fought for the British. The revolt was intense but regional.' },
            { text: 'It was mainly a peasant war against Indian landholders, in which the sepoys and the Mughal emperor, Bahadur Shah Zafar, played a minor part.', feedback: 'The sepoys started it and the emperor gave it a centre; in Awadh taluqdars and peasants rose together rather than against each other.' },
          ],
          explanation: 'A good conclusion keeps what each school established and names what is still disputed, rather than choosing one label and discarding the rest.',
          skill: 'argument',
        },
      ],
      synthesis: [
        'Many historians now speak of a rebellion or uprising. It began as a mutiny of the Bengal Army, but across much of the north it drew in landholders, peasants, princes and townspeople with grievances of their own; where it was strongest, as in Awadh, it was a popular revolt against British rule. Few now argue that it was a planned national war, and few reduce it to a mutiny.',
        'What remains open is how to weigh local grievance against wider connection, and how far rebels shared aims. The Azamgarh Proclamation of 1857, issued by a prince of the Mughal house, promised redress to zamindars, merchants, officials, artisans and religious men. The rebels left few records, and the victors wrote most of the history. The name is still a political choice: "First War of Independence" remains widely used in India.',
      ],
      evidence: [
        { id: 'e10-azamgarh', title: 'The Azamgarh Proclamation', kind: 'text', origin: 'North India · August 1857', text: 'Issued by a prince of the Mughal house, perhaps Firoz Shah, it appealed in turn to zamindars, merchants, public servants, artisans and religious men, promising each redress under a restored Mughal rule.', caveat: 'Its author and exact date are uncertain. A proclamation states a programme and an appeal; it cannot show how many people shared its aims.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd10-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining a Victorian history',
        prompt: 'A late-Victorian school history testifies about the age it lived through. Press each statement, then present the evidence that breaks it. Some statements hold up.',
        witness: 'A Victorian school history (imagined composite of 19th-century views)',
        witnessLook: { skin: '#efd2b4', robe: '#1e2433', trim: '#b8995a', hair: '#7a6a5a', hat: 'tophat', prop: 'book', elder: true },
        statements: [
          {
            text: 'In August 1789 the French Assembly declared that men are born and remain free and equal in rights.',
            press: 'True: that is Article 1. The question is not what the words said but to whom they were applied, and who had to fight to be included.',
          },
          {
            text: 'And so it was: from 1789 every person under French rule was free and equal in rights.',
            contradicts: ['e10-declaration', 'e10-haiti'],
            press: 'Universal words are not universal practice. Who still lacked rights in 1791, in France and in its colonies?',
            reveal: 'The 1791 constitution kept women and poorer "passive" citizens from the vote, and colonial slavery went on: the enslaved of Saint-Domingue rose in 1791, and abolition came only in 1793–94.',
          },
          {
            text: 'The rising in Saint-Domingue was a mere slave revolt, too slight to stand beside the great revolution in France.',
            contradicts: ['e10-haiti', 'e10-silencing'],
            press: 'A judgement of significance. What did the rising achieve — and why might a 19th-century writer find it hard to take seriously?',
            reveal: 'It became a revolution: slavery was abolished, Napoleon\'s army was defeated, and in 1804 Haiti declared independence. Trouillot argued that racial assumptions made it hard to conceive, so it was explained away then and minimised in later histories.',
          },
          {
            text: 'Asia had nothing to teach British industry: Indian cloth was always crude beside English work.',
            contradicts: ['e10-calico'],
            press: '"Always" invites a test of dates. What did British buyers and makers think of Indian cloth around 1700?',
            reveal: 'Indian calicoes set the standard British makers imitated, and were so prized that Parliament passed laws against them in 1700 and 1721. In cotton, Britain began as the follower.',
          },
          {
            text: 'By the 1840s Lancashire cloth was flooding the markets of India.',
            press: 'True: the reversal is documented. But a position reached by the 1840s says nothing about what came before it, or why it changed.',
          },
          {
            text: 'Lancashire\'s cotton owed nothing to slavery: it was the work of free English hands from first to last.',
            contradicts: ['e10-cotton'],
            press: 'A claim about the whole chain of production, not just the mill. Where did the raw cotton come from?',
            reveal: 'The looms were in Manchester, but the chain began in slavery: Lancashire\'s raw cotton came from slave plantations in the American South.',
          },
          {
            text: 'The Indian famines of the 1870s were acts of nature alone: the monsoon failed, the food ran out, and the people died.',
            contradicts: ['e10-famine', 'e10-sen'],
            press: 'Drought was real. But is a trigger the whole cause? Ask who could still obtain food, and what policy and markets did.',
            reveal: 'Sen showed that people starve when they lose the means to obtain food, not only when it runs out; Davis tied the toll to imperial policy, relief and markets. His case is disputed, but "nature alone" is not tenable.',
          },
        ],
        explanation: 'An old history is a source for its own age: date it, find the assumptions behind its questions, and test each claim against the evidence. A claim is not wrong because it is old, only when the evidence breaks it.',
        skill: 'historiography',
      },
    },
    {
      kind: 'debate',
      id: 'd10-gate',
      title: 'The Great Divergence',
      question: 'Why did north-western Europe\'s economies pull away from the rest of the world in the nineteenth century — and when did the gap really open?',
      briefing: [
        'For generations the answer was Europe\'s special qualities: Max Weber\'s Protestant ethic, secure property, science, competing states — Eric Jones\'s "European miracle" (1981). David Landes restated the case in 1998: culture and institutions made the difference.',
        'The "California school" turned the question round. R. Bin Wong (1997) compared China and Europe in both directions. Kenneth Pomeranz (2000) argued that around 1750 the Yangzi delta and England were broadly comparable, and that Britain escaped shared ecological limits through accessible coal and the land and resources of the Americas.',
        'Prasannan Parthasarathi (2011) brought India in: competition from Indian cotton cloth, shortages of wood and protective state policy pushed Britain to mechanise.',
        'Economic historians have since rebuilt wage and output series. Robert Allen\'s and Stephen Broadberry\'s teams found the leading European economies ahead of China and India before 1800 — earlier than Pomeranz argued, but far later than the old Eurocentric story. The data are themselves debated.',
      ],
      scholars: [
        { name: 'David S. Landes', work: 'The Wealth and Poverty of Nations', year: 1998, position: 'Europe\'s culture of work, inquiry and secure property, and its institutions, explain its lead; cultural explanation is unfashionable but necessary.' },
        { name: 'R. Bin Wong', work: 'China Transformed: Historical Change and the Limits of European Experience', year: 1997, position: 'Compare reciprocally — judge Europe by Chinese standards as well as China by European ones; both shared market-driven growth before industry.' },
        { name: 'Kenneth Pomeranz', work: 'The Great Divergence: China, Europe, and the Making of the Modern World Economy', year: 2000, position: 'The core regions of China and Europe were similar until c. 1750–1800; coal and colonial "ghost acres" let Britain break out of ecological constraints.' },
        { name: 'Prasannan Parthasarathi', work: 'Why Europe Grew Rich and Asia Did Not: Global Economic Divergence, 1600–1850', year: 2011, position: 'Advanced Asia and Europe were alike; Indian competition in cottons and wood scarcity, met by British state policy, drove divergence.' },
        { name: 'Stephen Broadberry, Hanhui Guan & David Daokui Li', work: '"China, Europe, and the Great Divergence", Journal of Economic History', year: 2018, position: 'Historical national accounts show China falling behind Europe\'s leaders before 1800 — earlier than the California school claims, later than Eurocentric accounts.' },
      ],
      questions: [
        {
          id: 'd10-gate-q1',
          prompt: 'What did the "California school" change about the question itself?',
          options: [
            { text: 'It stopped treating Europe as the norm and asking what others "lacked", and compared advanced regions on equal terms.', correct: true, feedback: 'Yes. "Why not China?" assumes China\'s path was a failure to become Europe; reciprocal comparison removes that assumption.' },
            { text: 'It showed that Asia stayed richer than Europe until about 1900, so the gap opened with the colonial rule of the late nineteenth century.', feedback: 'No one claims that. After c. 1800 the gap became enormous; the dispute is about whether it opened before then, and why.' },
            { text: 'It replaced economic explanation with cultural history, arguing that Confucian values, not coal or colonies, shaped China\'s separate path.', feedback: 'Rather the reverse: these scholars stressed ecology, resources and markets — coal and colonies above all — against cultural explanations like Landes\'s.' },
            { text: 'It moved the focus to China alone, setting Europe aside so that China\'s history could be studied on its own terms.', feedback: 'Its method was comparative by design: Wong compared China and Europe in both directions, and later work brought in India, Japan and the Ottoman world.' },
          ],
          explanation: 'The framing of a question carries assumptions. Changing the question can change the answer before any new data arrive.',
          skill: 'historiography',
        },
        {
          id: 'd10-gate-q2',
          prompt: 'Which evidence would most directly test Pomeranz\'s claim of rough parity around 1750?',
          options: [
            { text: 'Comparable series of real wages, prices and output per head for the Yangzi delta, England and other regions in about 1750.', correct: true, feedback: 'Yes — which is what Allen, Broadberry and others then built. A claim of parity is a quantitative claim.' },
            { text: 'European travellers\' accounts of the markets, cotton cloth and refinement of the Yangzi delta, set beside England\'s in the 1750s.', feedback: 'Impressions are evidence of perception, and the date fits, but they cannot measure living standards. A claim of parity is a quantitative claim.' },
            { text: 'A count of major inventions in China and Britain, from printing to the spinning jenny, to compare their levels of technology.', feedback: 'Inventions are not living standards, and many of China\'s famous ones long predate 1750. The claim concerns income and output c. 1750.' },
            { text: 'Maps of the British Empire and figures for world trade in 1900, showing how far Britain had pulled ahead of China and India.', feedback: 'That is the outcome to be explained, not evidence about conditions in 1750.' },
          ],
          explanation: 'Match the test to the claim. A quantitative claim needs comparable quantitative evidence — and scrutiny of how those numbers were made.',
          skill: 'evidence',
        },
        {
          id: 'd10-gate-q3',
          prompt: 'New national-accounts estimates put Europe\'s lead earlier than Pomeranz did. What is the best description of the debate now?',
          options: [
            { text: 'Not settled but narrowed — the gap probably opened before 1800, while coal, colonies and trade remain central to why it widened so fast.', correct: true, feedback: 'A fair summary. Numbers have moved the date; they have not removed the questions of energy, empire and markets.' },
            { text: 'Settled against Pomeranz: once Europe\'s lead is dated before 1800, coal and the Americas no longer matter, and the California school is refuted.', feedback: 'Too strong. Numbers moved the date, not the questions of energy and empire; his reframing shaped the whole field, his critics\' work included.' },
            { text: 'Settled in Landes\'s favour: an early lead shows that culture and institutions, fixed in Europe well before 1750, explain the divergence; the rest is detail.', feedback: 'No. Most specialists reject explanations resting on a fixed European culture, even when they date divergence earlier.' },
            { text: 'Beyond settling: reconstructed wages and national accounts are too uncertain to trust, so numbers cannot decide a question like this.', feedback: 'Reconstructed figures carry real uncertainty and are debated, but they have sharpened this debate a great deal — they moved the date of the gap.' },
          ],
          explanation: 'Debates rarely end with a winner. Ask what has been narrowed, what remains open, and what evidence would move it further.',
          skill: 'historiography',
        },
      ],
      duel: [
        {
          scholar: 'A sceptic',
          claim: 'Asia\'s economies were backward all along: before the machines, Britain had nothing to fear from them.',
          mode: 'rebut',
          accept: ['e10-calico'],
          win: 'Indian calicoes set the standard, and Parliament legislated against them in 1700 and 1721 while British makers imitated them. In cotton Britain began as the follower; the reversal came later.',
          miss: 'Look for a time when Britain had to shield itself from Asian goods.',
        },
        {
          scholar: 'Kenneth Pomeranz',
          claim: 'Accessible coal and the land and resources of the Americas let Britain escape ecological limits it shared with the Yangzi delta.',
          mode: 'support',
          accept: ['e10-cotton', 'e10-allen'],
          win: 'Lancashire spun cotton grown on American slave plantations, not on English fields, and Allen shows how very cheap coal made energy-hungry machines pay. Both fit an escape from limits set by land.',
          miss: 'What did Britain burn, and what did it spin, that its own fields could not supply?',
        },
        {
          scholar: 'David S. Landes',
          claim: 'Cultural explanation is unfashionable but necessary: Europe\'s habits of work and inquiry help explain its lead.',
          mode: 'support',
          accept: ['e10-mokyr'],
          win: 'Mokyr\'s "Industrial Enlightenment" of science, craft skill and improvement is a serious modern case that ideas mattered. Backing a cultural factor is not backing a fixed European culture, which most specialists reject.',
          miss: 'Which historian in your Casebook puts knowledge and culture at the centre?',
        },
        {
          scholar: 'A sceptic',
          claim: 'The great famines of India and China in the 1870s and 1890s were simply natural disasters: the rains failed, so people died.',
          mode: 'rebut',
          accept: ['e10-famine', 'e10-sen'],
          win: 'Drought was the trigger. But Sen showed that people starve when they lose the means to obtain food, and Davis tied the toll to imperial policy, relief and markets. His case is disputed; "simply" is not tenable.',
          miss: 'Find evidence that asks who could obtain food, not only whether the rain fell.',
        },
      ],
      synthesis: [
        'Most historians now see the Great Divergence as a question of both timing and mechanism. North-western Europe probably led in wages and output per head before 1800, but the explosive widening after 1800 depended on fossil energy, colonial land and labour, and global markets — including the coerced labour of the Atlantic world.',
        'You have practised historiography: dating interpretations, uncovering the questions they assumed, and testing each against the evidence it would require. Asking why we came to believe an account is the habit this Age was built to teach.',
      ],
      unlocks: ['c10-divergence'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'By 1914 European empires ruled most of Africa and much of Asia; railways, steamships and telegraphs bound the world together, and the nation had become the measure of politics.' },
    { who: 'Minerva', text: 'That August the great powers went to war with one another. The next memory is a century of extremes — and of the hardest judgements a historian must make.' },
  ],

  codex: [
    {
      id: 'c10-atlantic',
      title: 'The Atlantic Revolutions and Their Interpreters',
      body: [
        'Between the 1770s and the 1820s revolutions ran around the Atlantic: in British North America (1775–83), France (from 1789), Saint-Domingue (1791–1804) and Spanish America (c. 1808–26), with Brazil independent in 1822. R. R. Palmer and Jacques Godechot spoke of an "Atlantic" or "democratic" revolution; Eric Hobsbawm\'s The Age of Revolution (1962) paired French politics and British industry as a "dual revolution".',
        'For much of the 20th century the French Revolution was read through a Marxist "social interpretation": Georges Lefebvre and Albert Soboul saw a bourgeois revolution, driven also by peasants and the Parisian sans-culottes. From 1954 Alfred Cobban attacked this as a "myth", showing that many revolutionary "bourgeois" were lawyers and office-holders rather than capitalists.',
        'François Furet\'s Penser la Révolution française (1978) shifted attention to political culture: the language of popular sovereignty, conspiracy and "the people" as a motor of radicalisation. Since the 1980s historians such as Lynn Hunt have studied symbols, festivals and gender, and recent work places France within its empire and the Atlantic world.',
        'Spanish American independence followed Napoleon\'s invasion of Spain in 1808, which broke the monarchy\'s authority: from Miguel Hidalgo\'s rising in New Spain (1810) to the campaigns of Simón Bolívar and José de San Martín. Benedict Anderson\'s Imagined Communities (1983) argued that American "creole pioneers" imagined nations before Europe did; Partha Chatterjee objected that anticolonial nationalists did not simply copy such models.',
      ],
    },
    {
      id: 'c10-haiti',
      title: 'Haiti and the Silences of History',
      body: [
        'Saint-Domingue was the most profitable colony in the Americas, the world\'s leading producer of sugar and coffee, worked by roughly half a million enslaved people, many born in Africa. The insurrection that began on the Northern Plain in August 1791 became a revolution that outlasted British and Spanish invasions and defeated Napoleon\'s expedition of 1802–03.',
        'Its leaders — Toussaint Louverture, Jean-Jacques Dessalines, Henri Christophe and many others — navigated shifting alliances. Slavery was abolished in the colony in 1793–94; Napoleon\'s attempt to restore control led to a war of independence, declared on 1 January 1804. In 1804, on Dessalines\'s orders, thousands of the remaining French colonists were killed.',
        'Haiti\'s revolution unsettled slaveholding societies everywhere. France recognised its independence only in 1825, in exchange for an indemnity of 150 million francs (later reduced to 90 million) — compensation to former slaveholders that burdened Haiti for generations. The United States withheld recognition until 1862.',
        'C. L. R. James\'s The Black Jacobins (1938) put the enslaved at the centre of the age of revolution. Michel-Rolph Trouillot\'s Silencing the Past (1995) explained its marginality: silences enter history as sources are made, archives assembled, narratives told and significance assigned. Laurent Dubois, David Geggus, Ada Ferrer and others have since transformed the field.',
      ],
    },
    {
      id: 'c10-industrial',
      title: 'The Industrial Revolution and Its Revisions',
      body: [
        'Arnold Toynbee\'s Lectures on the Industrial Revolution in England (1884) fixed the phrase in English. Classic accounts stressed a burst of inventions — Hargreaves\'s spinning jenny, Arkwright\'s water frame, Crompton\'s mule, Watt\'s improved steam engine — and the rise of the factory.',
        'From the 1980s N. F. R. Crafts and C. Knick Harley showed that national growth was slower and more gradual than once thought, concentrated in cotton, iron, coal and transport. Maxine Berg and Pat Hudson replied that national averages hide rapid regional and sectoral change; E. A. Wrigley stressed the escape from an "organic economy" limited by land to one powered by coal.',
        'Why Britain? Robert Allen (2009) points to high wages relative to the cost of capital and very cheap coal, which made labour-saving, energy-using machines profitable there first. Joel Mokyr (2009) stresses an "Industrial Enlightenment" linking science, craft skill and a culture of improvement. Jane Humphries and others question how high British wages really were.',
        'Cotton was global from the start. Indian calicoes set the standard British makers imitated; raw cotton came increasingly from plantations worked by enslaved people in the American South; finished cloth flooded markets from India to Latin America. Sven Beckert\'s Empire of Cotton (2014) calls the coercive foundation of this system "war capitalism".',
      ],
    },
    {
      id: 'c10-slavery',
      title: 'Slavery, Abolition and Capitalism',
      body: [
        'On the estimates of the Trans-Atlantic Slave Trade Database, some 12.5 million Africans were forced aboard slave ships between the 16th and 19th centuries, and about 10.7 million survived the crossing. In the 18th century Britain was the leading carrier.',
        'Abolition came piecemeal: in Haiti through revolution; the British slave trade in 1807 and slavery in most British colonies by an Act of 1833 (effective 1834, with "apprenticeship" to 1838 and £20 million paid to slave-owners, not to the enslaved); France finally in 1848; the United States in 1865; Cuba in 1886; Brazil, the last in the Americas, in 1888. Russia freed its serfs in 1861.',
        'Eric Williams\'s Capitalism and Slavery (1944) argued that slavery\'s profits aided British industrialisation and that abolition followed slavery\'s economic decline. Seymour Drescher\'s Econocide (1977) showed the British slave economy was still expanding when the trade was abolished, stressing popular mobilisation. Recent work on compensation and on cotton has renewed Williams\'s questions.',
        'Black abolitionists shaped the campaign: Olaudah Equiano and Ottobah Cugoano in London, later Frederick Douglass in the United States. In Africa and Asia slavery often persisted long after 1888 — and European powers cited "anti-slavery" to justify conquest.',
      ],
    },
    {
      id: 'c10-asia',
      title: 'Opium, Rebellion and Restoration in Asia',
      body: [
        'Britain balanced its trade with Qing China by selling opium grown in British India. When the commissioner Lin Zexu destroyed more than 20,000 chests of it at Humen in 1839, Britain went to war. The Treaty of Nanjing (1842) opened treaty ports and ceded Hong Kong; a second war (1856–60) ended with Anglo-French looting and the British burning of the Summer Palace near Beijing.',
        'The Taiping war (1850–64), led by Hong Xiuquan, who believed himself the younger brother of Jesus, was among the deadliest conflicts of the century. Estimates commonly run from 20 to 30 million deaths, with some far higher, most from famine and disease. No census allows precision.',
        'In India the uprising that began at Meerut in May 1857 spread across the north. The British called it a "Mutiny"; V. D. Savarkar\'s banned book of 1909 called it a "War of Independence"; many historians now prefer "rebellion" or "uprising", recognising peasants, landholders and princes as well as sepoys. In 1858 the Crown took over from the East India Company.',
        'Japan, forced open by American warships in 1853–54, took another path. After the Meiji Restoration of 1868 a new elite abolished the domains, built a conscript army and railways and adopted a constitution (1889); by 1910 Japan ruled Taiwan and Korea. Whether Meiji was a "bourgeois revolution" divided Japanese Marxist historians in the 1920s and 1930s.',
      ],
    },
    {
      id: 'c10-empire',
      title: 'The New Imperialism: Africa, the Congo and Famine',
      body: [
        'In 1870 most of Africa was ruled by Africans; by 1914 only Ethiopia and Liberia remained independent. The Berlin Conference (November 1884 – February 1885) did not itself carve up the continent: it set rules for European claims, such as "effective occupation" of coasts, and recognised King Leopold II\'s Congo Free State. Most borders were drawn later, in bilateral treaties.',
        'In the Congo Free State (1885–1908) Leopold\'s agents and concession companies forced people to gather wild rubber through hostage-taking, mutilation and killing. George Washington Williams, Roger Casement, E. D. Morel and Congolese witnesses exposed it. The death toll is disputed: Adam Hochschild\'s estimate of some 10 million lies at the high end, and no reliable census exists.',
        'Africans resisted in many ways. Ethiopia under Menelik II defeated Italy at Adwa in 1896. In German South West Africa (1904–08) German forces waged a war of annihilation against the Herero and Nama; most historians estimate that around 80 per cent of the Herero and half of the Nama died. Germany acknowledged the killings as genocide in 2021.',
        'Empire also shaped famine. Mike Davis\'s Late Victorian Holocausts (2001) linked the El Niño droughts of 1876–79 and 1896–1902 to colonial policy and world markets, estimating roughly 30–60 million deaths in India, China, Brazil and elsewhere. Critics such as Tirthankar Roy dispute his causal claims; Amartya Sen\'s entitlement approach (1981) underlies much of the debate.',
      ],
    },
    {
      id: 'c10-divergence',
      title: 'The Great Divergence Debate',
      body: [
        'The phrase "Great Divergence" was popularised by Kenneth Pomeranz\'s book of 2000. It names the widening gap in income per head between north-western Europe (with its settler offshoots) and the rest of the world, which became enormous after 1800.',
        'Explanations fall into families: culture and institutions (Weber, Eric Jones, David Landes, later Daron Acemoglu and James Robinson); ecology and energy (Pomeranz, E. A. Wrigley); trade, empire and coercion (Eric Williams, Prasannan Parthasarathi, Sven Beckert); relative prices (Robert Allen); and knowledge (Joel Mokyr). Most serious accounts combine several.',
        'The "California school" — Pomeranz, R. Bin Wong, Jack Goldstone and others — insisted on comparing like with like: the Yangzi delta or Gujarat with England, not "China" with "Europe". Andre Gunder Frank\'s ReOrient (1998) went further, putting Asia at the centre of the early modern world economy.',
        'Quantitative work since the 2000s — real wages (Allen and colleagues), historical national accounts (Broadberry and colleagues) — suggests a "Little Divergence" within Europe from the 16th century and an earlier lead over China than Pomeranz proposed. Critics question how comparable such reconstructions are. The debate continues.',
      ],
    },
  ],

  cards: [
    { id: 'd10-k1', q: 'Who wrote The Black Jacobins (1938), and what did it argue?', a: 'C. L. R. James: the enslaved of Saint-Domingue made their own revolution, the most radical of the age.' },
    { id: 'd10-k2', q: 'What did Trouillot mean by calling the Haitian Revolution "unthinkable even as it happened"?', a: 'Contemporaries\' racial categories made it hard to conceive, so it was explained away and later silenced in histories.' },
    { id: 'd10-k3', q: 'When did Haiti declare independence, and what did France demand in 1825?', a: '1 January 1804; in 1825 France demanded an indemnity of 150 million francs (later reduced) for recognition.' },
    { id: 'd10-k4', q: 'What did Alfred Cobban argue in The Social Interpretation of the French Revolution (1964)?', a: 'That the revolutionary "bourgeoisie" were mostly lawyers and office-holders, not capitalists — the Marxist model was a myth.' },
    { id: 'd10-k5', q: 'Where did François Furet\'s Penser la Révolution française (1978) shift attention?', a: 'From class struggle to political culture: the discourse of popular sovereignty that drove radicalisation.' },
    { id: 'd10-k6', q: 'Which two factors does Robert Allen (2009) stress for Britain\'s industrial lead?', a: 'High wages and cheap coal, which made labour-saving, energy-using machines profitable there first.' },
    { id: 'd10-k7', q: 'What was Eric Williams\'s two-part thesis in Capitalism and Slavery (1944)?', a: 'Slavery\'s profits aided British industrialisation, and economic change more than humanitarianism ended slavery.' },
    { id: 'd10-k8', q: 'What did Kenneth Pomeranz argue in The Great Divergence (2000)?', a: 'Core regions of China and Europe were comparable c. 1750; coal and the Americas let Britain escape ecological limits.' },
    { id: 'd10-k9', q: 'What did Vincent Carretta report about Equiano (1999; biography 2005)?', a: 'A 1759 baptismal record and a 1773 muster roll giving his birthplace as Carolina — reopening where he was born.' },
    { id: 'd10-k10', q: 'What did the Berlin Conference of 1884–85 actually do?', a: 'Set rules for European claims, such as effective occupation of coasts, and recognised Leopold\'s Congo; it drew few borders itself.' },
    { id: 'd10-k11', q: 'Who called the 1857 uprising "The Indian War of Independence", and when?', a: 'V. D. Savarkar, in a book of 1909 that the British banned.' },
    { id: 'd10-k12', q: 'What does Mike Davis\'s Late Victorian Holocausts (2001) argue?', a: 'That colonial policy and world markets turned El Niño droughts into famines killing roughly 30–60 million people.' },
  ],

  curiosities: [
    { id: 'q10-asmau', title: 'A scholar-poet of Sokoto', text: 'Nana Asmaʾu (1793–1864), daughter of Usman dan Fodio, founder of the Sokoto Caliphate in what is now northern Nigeria, wrote poems in Arabic, Fulfulde and Hausa. From the 1830s she trained women teachers, jajis, who took her verse to secluded women at home.' },
    { id: 'q10-waitangi', title: 'One treaty, two texts', text: 'In 1840 some 540 rangatira (chiefs) signed the Treaty of Waitangi with the British Crown, all but 39 on the Māori text. That text grants kāwanatanga, governorship, and guarantees tino rangatiratanga, full chieftainship; the English text cedes sovereignty.' },
    { id: 'q10-sequoyah', title: 'Sequoyah\'s syllabary', text: 'Sequoyah, a Cherokee silversmith who could not read English, completed a syllabary of more than 80 signs c. 1821. It spread fast, and from 1828 the Cherokee Phoenix newspaper printed in both Cherokee and English.' },
  ],

  readings: [
    { author: 'Laurent Dubois', title: 'Avengers of the New World: The Story of the Haitian Revolution', year: 2004, level: 'start', note: 'The best modern narrative of the Haitian Revolution.' },
    { author: 'Sven Beckert', title: 'Empire of Cotton: A Global History', year: 2014, level: 'start', note: 'Industrialisation seen through one commodity, from Indian looms to Mississippi plantations.' },
    { author: 'C. A. Bayly', title: 'The Birth of the Modern World, 1780–1914: Global Connections and Comparisons', year: 2004, level: 'core', note: 'A landmark global history of the long nineteenth century.' },
    { author: 'C. L. R. James', title: 'The Black Jacobins: Toussaint L\'Ouverture and the San Domingo Revolution', year: 1938, level: 'core', note: 'A classic that put the enslaved at the centre of the age of revolution.' },
    { author: 'Robert C. Allen', title: 'The British Industrial Revolution in Global Perspective', year: 2009, level: 'core', note: 'The high-wage, cheap-energy explanation, argued with comparative data.' },
    { author: 'Rudrangshu Mukherjee', title: 'Awadh in Revolt, 1857–1858: A Study of Popular Resistance', year: 1984, level: 'core', note: 'The revolt in its heartland, read as a popular rising of landholders and peasants.' },
    { author: 'Kenneth Pomeranz', title: 'The Great Divergence: China, Europe, and the Making of the Modern World Economy', year: 2000, level: 'deep', note: 'The book that reframed the debate on why Europe pulled ahead.' },
    { author: 'Michel-Rolph Trouillot', title: 'Silencing the Past: Power and the Production of History', year: 1995, level: 'deep', note: 'How power shapes what becomes history; essential historiographical theory.' },
    { author: 'Jürgen Osterhammel', title: 'The Transformation of the World: A Global History of the Nineteenth Century', year: 2014, level: 'deep', note: 'A vast synthesis (German original 2009) organised by themes rather than nations.' },
    { author: 'Eric Stokes', title: 'The Peasant Armed: The Indian Revolt of 1857', year: 1986, level: 'deep', note: 'District-level analysis of the revolt, edited after Stokes\'s death by C. A. Bayly.' },
  ],
};
