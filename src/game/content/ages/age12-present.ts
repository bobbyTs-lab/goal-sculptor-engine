import type { Age } from '../types';

export const age12: Age = {
  id: 'present',
  num: 12,
  title: 'The Present as History',
  subtitle: 'Globalisation, catastrophe and the historian\'s craft',
  span: '1991 – today',
  focus: { lon: 29.91, lat: 31.21, label: 'Bibliotheca Alexandrina, Alexandria' },
  scene: 'archive',
  skill: 'argument',

  intro: [
    { who: 'Minerva', text: 'The last room of the Archive: Alexandria, where the Ptolemies\' great library once stood and a new one opened in 2002. Its shelves hold books, manuscripts — and a copy of the early web.' },
    { who: 'Minerva', text: 'This memory runs from 1991 to today. Michel Foucault spoke of writing "the history of the present"; Timothy Garton Ash used the phrase to title his reports from the 1990s. Here the historian is also a witness.' },
    { who: 'Minerva', text: 'Your skill is argument: a thesis built from evidence, tested against the best objection and honest about its scope. Everything you have practised comes together here.' },
  ],

  lesson: {
    title: 'Argument: Thesis, Evidence, Objection, Scope',
    lines: [
      { who: 'Minerva', text: 'An argument is a claim a reasonable person could dispute, defended with evidence. "The world changed after 1991" is not an argument. "The end of the Cold War shifted conflict from ideology to identity" is — and it can be tested.' },
      { who: 'Minerva', text: 'Thesis: make it specific (what, where, when), arguable (someone could disagree) and defensible (evidence could support or undermine it). Beware theses that are too broad, unfalsifiable or merely descriptive.' },
      { who: 'Minerva', text: 'Evidence: choose items that bear directly on your claim. Ask of each: is it relevant, is it sufficient, where does it come from, and how strongly does it point?' },
      { who: 'Minerva', text: 'Counter-argument: state the strongest objection fairly — never a straw man. Then rebut it, concede part of it, or narrow your thesis.' },
      { who: 'Minerva', text: 'Scope: say where your argument stops. A claim about Egypt in 2011 need not explain Syria. Marking limits is a sign of strength, not weakness.' },
      { who: 'Minerva', text: 'Every skill you have learned feeds this one. Chronology, evidence, sourcing, context, corroboration, close reading, causation, perspective, comparison, historiography and ethics are the tools of argument.' },
    ],
  },

  stations: [
    {
      kind: 'npc',
      id: 'd12-library',
      name: 'Librarian',
      role: 'Imagined echo · Bibliotheca Alexandrina · 2011',
      imagined: true,
      look: { skin: '#b07c55', robe: '#2e4a6a', trim: '#d8c8a0', hair: '#1a1210', hat: 'scarf', prop: 'book' },
      lines: [
        { text: 'Our library opened in 2002, by the harbour where the ancient one is thought to have stood. Beside the books we keep a mirror of the Internet Archive — the early web, saved.' },
        { text: 'In June 2010 a young Alexandrian, Khaled Said, was beaten to death by police. A Facebook page, "We Are All Khaled Said", helped call the protests of 25 January 2011.' },
        { text: 'On 11 February Mubarak resigned. Much of what people saw that winter survives only as posts, videos and messages on platforms that can delete them.' },
        { who: 'Minerva', text: 'Born-digital sources are abundant and fragile. Links rot, platforms close, formats die: GeoCities, home to millions of early personal websites, shut in 2009. The archive of the present is being lost as it is made.' },
        { who: 'Minerva', text: 'This librarian is a composite. Khaled Said\'s death, the page and the dates are documented. Whether social media caused the uprising is not a fact but a thesis — and a thesis needs an argument.' },
      ],
      question: {
        id: 'd12-library-q',
        prompt: 'Which is the most defensible thesis about Egypt\'s uprising of 2011?',
        options: [
          { text: 'Long-standing grievances — police abuse, unemployment, rising prices, a closed political system — drove the protests; social media helped organise them but did not create them.', correct: true, feedback: 'Strong: specific, arguable and testable — for example against the labour strikes of 2006–08 and evidence of who mobilised whom.' },
          { text: 'Facebook caused the revolution: the "We Are All Khaled Said" page, set up after his death in June 2010, called the protests of 25 January 2011 that brought Mubarak down.', feedback: 'Too monocausal. A page calling protests shows mobilisation, not cause; it cannot explain why similar online activity elsewhere produced no uprising.' },
          { text: 'After decades of police abuse, unemployment, rising prices and a closed political system under Mubarak, a revolution in Egypt was bound to come sooner or later.', feedback: 'Unfalsifiable: no evidence could count against "bound to come". "Inevitable" usually means only that we know how it turned out — and it cannot explain why 2011.' },
          { text: 'Large crowds gathered in Cairo, Alexandria and other cities from 25 January 2011, and on 11 February, as the protests went on, Mubarak resigned.', feedback: 'True, but descriptive. A thesis must claim something a reasonable person could dispute — here, why it happened.' },
        ],
        explanation: 'A good thesis is specific, arguable and defensible. Watch for the three failures: too broad, unfalsifiable, merely descriptive.',
        skill: 'argument',
      },
      unlocks: ['c12-digital'],
      evidence: [
        { id: 'e12-khaled', title: '"We Are All Khaled Said"', kind: 'text', origin: 'Alexandria and online · 2010–11', text: 'After police beat Khaled Said to death in June 2010, a Facebook page in his name helped call the protests of 25 January 2011. On 11 February Mubarak resigned.', caveat: 'Shows that social media helped mobilise; it cannot show that it caused the uprising, since grievances and offline networks mattered too.' },
        { id: 'e12-link-rot', title: 'A vanishing web', kind: 'data', origin: 'The World Wide Web · 2009–2014', text: 'GeoCities, home to millions of early personal websites, shut in 2009, and a 2014 study found about half the links cited in US Supreme Court opinions no longer led to the material.', caveat: 'Particular losses, not a census of the whole web; archives such as the Wayback Machine save some of what platforms delete.' },
      ],
    },
    {
      kind: 'source',
      id: 'd12-fukuyama',
      source: {
        title: '"The End of History?"',
        creator: 'Francis Fukuyama',
        date: 'Summer 1989',
        origin: 'The National Interest, Washington, DC',
        kind: 'Essay in a foreign-policy journal',
        translation: 'Close paraphrase of the original English; "the end of history as such" is Fukuyama\'s own phrase',
        isParaphrase: true,
        excerpt:
          'What we may be witnessing, the essay suggests, is not merely the end of the Cold War or of a particular period of post-war history, but the end of history as such: the end point of humanity\'s ideological evolution, and the universalisation of Western liberal democracy as the final form of human government. Events will go on happening; what has ended is the contest between rival universal ideas of how societies should be governed. Liberalism\'s victory has come mainly in the realm of ideas and is still incomplete in the material world.',
        provenance:
          'Published months before the Berlin Wall fell, the essay provoked a worldwide debate and was expanded into a book, The End of History and the Last Man (1992), which dropped the question mark.',
        context:
          'Fukuyama, then a US State Department official, drew on Hegel as read by the philosopher Alexandre Kojève. "History" here means the development of ideas about legitimate government, not the flow of events. Samuel Huntington replied in 1993 with "The Clash of Civilizations?".',
      },
      questions: [
        {
          id: 'd12-fukuyama-q1',
          prompt: 'What exactly is Fukuyama\'s thesis?',
          options: [
            { text: 'That liberal democracy no longer faced a serious rival as a universal model of legitimate government.', correct: true, feedback: 'Yes. It is a claim about ideas and legitimacy, not about events or the conduct of every state.' },
            { text: 'That after the Cold War no events of real historical importance — wars, revolutions, crises — would happen.', feedback: 'The commonest misreading. He said explicitly that events would go on happening; "history" meant the contest of ideas.' },
            { text: 'That liberal democracy had already been established in practice in nearly every country of the world.', feedback: 'He acknowledged liberalism\'s victory was incomplete in the material world; the claim concerns its lack of ideological rivals.' },
            { text: 'That the United States, as the last superpower, would now shape and police a single world order.', feedback: 'The essay is about the triumph of an idea, not the power of one state.' },
          ],
          explanation: 'Before attacking a thesis, state it in its most accurate and strongest form. Many "refutations" of Fukuyama refute a claim he never made.',
          skill: 'argument',
        },
        {
          id: 'd12-fukuyama-q2',
          prompt: 'Which development would most seriously challenge the thesis — rather than merely embarrass it?',
          options: [
            { text: 'A durable alternative model — say, an authoritarian capitalism — that other societies adopt because they judge it superior.', correct: true, feedback: 'Yes. That would be a rival universal idea of legitimate government — exactly what the thesis says no longer exists.' },
            { text: 'A long and bloody war between states, or a wave of terrorist attacks on Western cities, in the decades after the essay appeared.', feedback: 'Wars and attacks are events, and the thesis expects events to continue. This embarrasses the title but not the claim.' },
            { text: 'A severe financial crisis in the leading democracies, such as the crash of 2008, followed by years of unemployment.', feedback: 'Relevant only if it led people to embrace a rival model. A crisis alone does not refute a claim about ideas.' },
            { text: 'Fukuyama himself later revising his views and warning that liberal democracies could decay from within.', feedback: 'An author\'s change of mind does not settle whether a thesis is true. Evaluate the argument, not the author.' },
          ],
          explanation: 'Ask what evidence could falsify a thesis. If nothing could, it is not yet an argument; if you know what would, you know what to look for.',
          skill: 'argument',
        },
        {
          id: 'd12-fukuyama-q3',
          prompt: 'Fukuyama wrote as communism was collapsing in Eastern Europe. What does placing the essay in that context add?',
          options: [
            { text: 'It explains why the thesis seemed so plausible then, and warns us to test it against later evidence rather than the mood of its moment.', correct: true, feedback: 'Yes. Context explains a thesis\'s appeal; it does not decide its truth. Both questions matter.' },
            { text: 'It shows the thesis was propaganda: a US State Department official had every reason to declare his own government\'s system the final one.', feedback: 'Context can reveal interests, but rejecting an argument because of its origin is the genetic fallacy. Test the claim itself.' },
            { text: 'Nothing that matters: an argument stands or falls by its logic alone, so the date and setting of an essay are beside the point.', feedback: 'Context helps us grasp what an author meant and why — essential for fair evaluation, even though it cannot decide truth.' },
            { text: 'It shows the thesis was true for its time: in 1989 no rival model was left standing, whatever later events may have changed.', feedback: 'Context explains a thesis\'s appeal; it does not decide its truth, then or now. Whether rivals existed in 1989 is itself a question for evidence.' },
          ],
          explanation: 'Context and validity are separate questions. Situate a thesis to understand it; test it against evidence to judge it.',
          skill: 'contextualization',
        },
      ],
      unlocks: ['c12-after-1991'],
      evidence: [
        { id: 'e12-fukuyama', title: '"The End of History?"', kind: 'text', origin: 'The National Interest, Washington · 1989', text: 'Written as communism was collapsing, the essay argued that liberal democracy had no serious rival as a universal idea of legitimate government. It said explicitly that events would go on happening.', caveat: 'Its moment explains why it seemed so plausible; context alone cannot decide whether the thesis is true.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd12-shenzhen',
      name: 'Assembly-line worker',
      role: 'Imagined echo · Shenzhen · 2005',
      imagined: true,
      look: { skin: '#e0b88e', robe: '#3d6fa8', trim: '#e8e8e8', hair: '#121212', hat: 'cap', prop: 'none' },
      lines: [
        { text: 'I came from a village in Sichuan at seventeen. On this line we assemble phones for buyers on every continent.' },
        { text: 'My household registration — the hukou — is still in the village. In the city I am a migrant: no city school for my son, no city pension. I send money home.' },
        { text: 'When my mother was a girl this was farmland and a small town on the border with Hong Kong. In 1980 it became a Special Economic Zone.' },
        { who: 'Minerva', text: 'China\'s reforms after 1978, Deng Xiaoping\'s "southern tour" of 1992 and entry to the World Trade Organization in 2001 drew hundreds of millions of rural people into factories and cities.' },
        { who: 'Minerva', text: 'The World Bank counts close to 800 million people in China lifted out of extreme poverty since 1978 — alongside sharp inequality, labour abuses and environmental damage.' },
        { who: 'Minerva', text: 'This worker is a composite drawn from sociological studies and workers\' own testimony; her hopes are my imagining. Some economists call this era a "Great Convergence" — Age 10\'s divergence in reverse.' },
      ],
      question: {
        id: 'd12-shenzhen-q',
        prompt: 'A commentator says: "China\'s growth proves that free markets alone create prosperity." What is the strongest counter-argument?',
        options: [
          { text: 'The record shows a state-directed path: the party-state controlled land, credit and key industries and designed the zones, opening markets selectively.', correct: true, feedback: 'Yes. It meets the claim on its own ground, with evidence, and narrows it to what the record supports.' },
          { text: 'The growth came with sharp inequality, labour abuses and environmental damage, so what China achieved since 1978 cannot be called prosperity at all.', feedback: 'The costs are real, but this changes the subject: the claim is about what caused the growth, and listing its costs does not answer that.' },
          { text: 'Free markets never create prosperity anywhere: China grew in spite of its reforms, and the market opening after 1978 brought only inequality and abuse.', feedback: 'An overreaching counter-thesis is as weak as the original. Meet a claim with evidence, not with its opposite.' },
          { text: 'The claim comes from a commentator with an ideological stake in free markets, so it can be set aside without engaging the evidence.', feedback: 'Bias may explain why someone argues something; it does not show they are wrong. Answer the argument.' },
        ],
        explanation: 'A good counter-argument engages the claim directly, uses evidence and offers a better-supported alternative — not a slogan in reverse.',
        skill: 'argument',
      },
      unlocks: ['c12-globalisation'],
      evidence: [
        { id: 'e12-poverty', title: 'Leaving extreme poverty', kind: 'data', origin: 'World Bank estimates · China, since 1978', text: 'The World Bank counts close to 800 million people in China lifted out of extreme poverty since 1978, as reforms drew rural migrants into factories, many without city rights under the hukou.', caveat: 'One headline number: it leaves out the sharp inequality, labour abuses and environmental damage that came with the growth.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd12-myth',
      challenge: {
        type: 'myth',
        title: 'Myths of the Present',
        prompt: 'Myth, supported — or genuinely contested? Judge each claim about the world since 1991.',
        claims: [
          { text: 'Fukuyama predicted that, after the Cold War, nothing historically important would happen.', verdict: 'myth', note: 'He argued that liberal democracy lacked ideological rivals, and said explicitly that events would continue.' },
          { text: 'The Anthropocene is now an officially ratified epoch of the geological time scale.', verdict: 'myth', note: 'In 2024 geologists rejected the formal proposal. The word remains in wide informal use across the sciences and humanities.' },
          { text: 'Globalisation is a phenomenon that began in the 1990s.', verdict: 'myth', note: 'Trade, capital and migration were already very high before 1914, and long-distance exchange is far older (Age 9). What changed was scale, speed and the splitting of production across borders.' },
          { text: 'Because so much is online, the record of our era will survive more completely than any before it.', verdict: 'myth', note: 'More traces are made than ever, but links rot and platforms vanish: one study found that half the links in US Supreme Court opinions no longer led to the material cited.' },
          { text: 'Social media caused the Arab Spring.', verdict: 'contested', note: 'Scholars agree it mattered for organising and publicity; they disagree over how much, compared with grievances, labour movements and the choices of armies.' },
          { text: 'China\'s rise is a "return" to the share of the world economy it held before 1800.', verdict: 'contested', note: 'Reconstructions such as Angus Maddison\'s give China a very large share c. 1820; critics question those figures and the idea of a natural "return".' },
          { text: 'The 2008 financial crisis began in the US mortgage market but spread through banks worldwide, especially in Europe.', verdict: 'supported', note: 'Adam Tooze\'s Crashed (2018) shows how tightly American and European banks were bound together.' },
          { text: 'In 1992 Australia\'s High Court rejected the doctrine that the continent had been terra nullius, "no one\'s land", when Britain claimed it.', verdict: 'supported', note: 'Mabo v Queensland (No. 2) recognised native title — history argued in court — and was followed by the Native Title Act of 1993.' },
        ],
        explanation: 'A myth is a story that does work for someone. Test claims against evidence, and keep "contested" for questions where the evidence genuinely divides specialists.',
        skill: 'argument',
      },
      evidence: [
        { id: 'e12-mabo', title: 'Mabo and terra nullius', kind: 'text', origin: 'High Court of Australia · 1992', text: 'In Mabo v Queensland (No. 2) the High Court rejected the doctrine that Australia had been terra nullius, "no one\'s land", when Britain claimed it, and recognised native title.', caveat: 'A court weighs history for legal ends and by legal rules; Australia\'s "History Wars" show that the argument did not end in 1992.' },
      ],
    },
    {
      kind: 'npc',
      id: 'd12-kigali',
      name: 'Genocide researcher',
      role: 'Imagined echo · Kigali · 2014',
      imagined: true,
      look: { skin: '#3c2418', robe: '#4a5a3a', trim: '#d0b070', hair: '#121010', hat: 'none', prop: 'tablet' },
      lines: [
        { text: 'From 7 April 1994, for about a hundred days, Hutu Power leaders, soldiers and militias — the Interahamwe — organised the killing of Rwanda\'s Tutsi, and of Hutu who opposed them.' },
        { text: 'Estimates of the dead range from about 500,000 to more than 800,000; the Rwandan government\'s own count exceeds one million. Many victims were killed by neighbours mobilised by local officials.' },
        { text: 'The organisation is documented: militias trained in advance, a radio station — RTLM — urging listeners to kill, administrators directing the killing in their communes.' },
        { who: 'Minerva', text: 'The categories had a history. Belgian rule fixed "Hutu", "Tutsi" and "Twa" on identity cards in the 1930s. Two weeks into the killing, the UN Security Council voted to cut its peacekeeping force from about 2,500 to a few hundred.' },
        { who: 'Minerva', text: 'This researcher is a composite. The evidence is real: survivors\' testimony, perpetrators\' confessions in the gacaca community courts, trials at the international tribunal in Arusha, UN and government archives.' },
        { who: 'Minerva', text: 'In Rwanda memory is also state policy, and scholars debate how freely the past can be discussed there. Note the limits of a record as carefully as its strengths.' },
      ],
      question: {
        id: 'd12-kigali-q',
        prompt: 'A student writes: "The genocide happened because Hutu and Tutsi had always hated each other." What is the strongest rebuttal?',
        options: [
          { text: 'Elites organised it through militias, RTLM radio and local officials, on categories fixed by colonial rule — timing and organisation "ancient hatred" cannot explain.', correct: true, feedback: 'Yes. It meets the claim with specific evidence and offers a better explanation of when, how and by whom.' },
          { text: 'Hutu and Tutsi are not real groups at all but inventions of Belgian rule in the 1930s, so any claim about hatred between them is meaningless from the start.', feedback: 'Belgian identity cards hardened fluid categories, but people lived them as real. The rebuttal needs evidence about 1994, not a denial of the categories.' },
          { text: 'The genocide was too terrible to be explained: any account of its causes risks making the killing seem understandable, and so in some way excusable.', feedback: 'Refusing to explain leaves the myth unchallenged. Explanation is how we answer it — and how prevention becomes thinkable.' },
          { text: 'It was caused by one event, the shooting down of President Habyarimana\'s plane on 6 April 1994, which set off a spontaneous wave of revenge killing.', feedback: 'The death of President Habyarimana was the trigger; the militias, the propaganda and the plans came before it. The killing was not spontaneous.' },
        ],
        explanation: 'Rebut a weak thesis by explaining more of the evidence — timing, organisation, actors — than it can. A better argument defeats a bad one.',
        skill: 'argument',
      },
      unlocks: ['c12-rwanda'],
      evidence: [
        { id: 'e12-rwanda', title: 'The organisation of genocide', kind: 'testimony', origin: 'Rwanda · April–July 1994', text: 'Militias trained in advance, RTLM radio urged listeners to kill, administrators directed killing in their communes: documented by survivors, gacaca confessions, the Arusha tribunal and UN archives.', caveat: 'Each record was made for a purpose — a trial, a confession, a report; their agreement, more than any one alone, carries the weight.' },
        { id: 'e12-id-cards', title: 'Colonial identity cards', kind: 'artefact', origin: 'Rwanda under Belgian rule · 1930s', text: 'Belgian rule fixed "Hutu", "Tutsi" and "Twa" on identity cards in the 1930s, hardening categories that had been historically fluid.', caveat: 'Shows that the categories had a colonial history; it cannot by itself explain who planned the killing in 1994, or why then.' },
      ],
    },
    {
      kind: 'source',
      id: 'd12-anthropocene',
      source: {
        title: '"The \'Anthropocene\'"',
        creator: 'Paul J. Crutzen and Eugene F. Stoermer',
        date: 'May 2000',
        origin: 'Global Change Newsletter 41, International Geosphere-Biosphere Programme, Stockholm',
        kind: 'Short scientific essay',
        translation: 'Close paraphrase of the original English',
        isParaphrase: true,
        excerpt:
          'Human activity has grown so large — in population, the burning of fossil fuels, the damming of rivers, the clearing of land, the extinction of species and the altered chemistry of the atmosphere — that humankind has become a major geological force. The authors therefore propose calling the current epoch the "Anthropocene", to stress humanity\'s central role in geology and ecology. For its start they suggest the late eighteenth century, when air trapped in polar ice begins to show rising carbon dioxide and methane — a date that coincides with James Watt\'s steam engine of 1784.',
        provenance:
          'A two-page essay in a scientific newsletter. Crutzen, a Dutch atmospheric chemist who shared the 1995 Nobel Prize in Chemistry for work on ozone, reportedly hit on the word independently at a meeting in 2000; Stoermer, an American biologist, had used it informally before.',
        context:
          'The term spread across the sciences and humanities. A working group of geologists later proposed a formal epoch beginning c. 1950, marked by plutonium fallout, with Crawford Lake in Canada as the reference site. In March 2024 the relevant subcommission voted the proposal down, and the International Union of Geological Sciences upheld the decision.',
      },
      questions: [
        {
          id: 'd12-anthropocene-q1',
          prompt: 'Crutzen and Stoermer chose the late 18th century; the working group chose c. 1950; others have argued for 1610 or for the origins of farming. What does this show?',
          options: [
            { text: 'Choosing a start date is choosing a thesis about what drove the change: fossil-fuelled industry, the post-1945 "Great Acceleration", colonial conquest or farming.', correct: true, feedback: 'Yes. Simon Lewis and Mark Maslin\'s 1610 date, for example, ties the epoch to the deaths of millions in the Americas after 1492 (Ages 8–9).' },
            { text: 'That the science is too unsettled to use: if experts cannot agree on a start date within thousands of years, the Anthropocene is not a real phenomenon at all.', feedback: 'They agree on the evidence of human impact; they disagree about which marker best defines a boundary — a classic argument about periodisation.' },
            { text: 'That the earliest proposed date, the origins of farming, must be the right one, since every later marker is only a distant consequence of that first change.', feedback: 'Earliest is not best, and a first cause is not a marker. Each date is judged by how well it captures a global, datable change.' },
            { text: 'That c. 1950 is simply correct, since plutonium fallout is a physical marker while the other dates rest on historians\' stories.', feedback: 'Every proposal rests on physical evidence, such as gases trapped in polar ice. And the 1950 proposal was itself voted down in 2024: the choice remains an argument.' },
          ],
          explanation: 'Periodisation is argument. Every boundary implies a cause and a story; ask what each proposed date commits you to.',
          skill: 'argument',
        },
        {
          id: 'd12-anthropocene-q2',
          prompt: 'Does the 2024 rejection of the formal epoch refute the claim that humans have become a planetary force?',
          options: [
            { text: 'No. It was a decision about a formal unit of the geological time scale and its markers, not about the evidence of human impact.', correct: true, feedback: 'Right. Several critics prefer to treat the Anthropocene as an ongoing "event" rather than an epoch with one start date. Know the scope of a ruling before citing it.' },
            { text: 'Yes. Geologists weighed the evidence for human impact on the planet and found it too slight to mark in the rock record.', feedback: 'That misreads the vote. The dispute was about stratigraphic definition and markers, not about whether human impacts are real.' },
            { text: 'Partly. The vote accepts that human impact is real but shows that it is still too recent and too local to count as a planetary force.', feedback: 'The vote ruled on a formal unit and its marker, not on the scale of human impact; it made no finding that the impact is local.' },
            { text: 'Yes, in effect: once the epoch was voted down, scholars and scientists should stop using the word "Anthropocene".', feedback: 'Formal and informal uses differ. The term remains widely used to describe the scale of human impact.' },
          ],
          explanation: 'Check the scope of a piece of evidence before you cite it. A ruling on a narrow question does not settle a broader one.',
          skill: 'argument',
        },
        {
          id: 'd12-anthropocene-q3',
          prompt: 'Dipesh Chakrabarty (2009) argued that climate change collapses the old distinction between natural history and human history. How does this sit beside Fukuyama\'s essay?',
          options: [
            { text: 'Both are claims about the shape of history at very different scales: Fukuyama saw it culminate in an idea; Chakrabarty sees it entangled with planetary time.', correct: true, feedback: 'Yes. Reading them together shows how much a thesis depends on what one counts as "history" in the first place.' },
            { text: 'They make the same argument in different words: both say that the old human story of progress, and its contests of ideas, has come to an end.', feedback: 'Fukuyama\'s history is the history of ideas of government; Chakrabarty\'s takes in geology and climate. Similar words, different subjects.' },
            { text: 'Chakrabarty refutes Fukuyama: climate change shows that liberal democracies cannot govern a warming planet, so liberalism now faces a serious rival after all.', feedback: 'Chakrabarty\'s essay is not about democracy\'s rivals; it asks what history must include once humans act as a geological force.' },
            { text: 'They cannot be compared: one is political philosophy and the other climate science, so neither can bear on the claims the other makes.', feedback: 'Both are arguments about what history is and includes. Comparing their scope is exactly how to see what each counts as "history".' },
          ],
          explanation: 'Compare theses by their scope and by how they define their subject. Many disagreements are really about what is being measured.',
          skill: 'historiography',
        },
      ],
      unlocks: ['c12-anthropocene'],
      evidence: [
        { id: 'e12-anthropocene', title: 'Where does the Anthropocene begin?', kind: 'scholarship', origin: 'Crutzen and Stoermer, and later proposals · from 2000', text: 'Crutzen and Stoermer dated it from the late 18th century, when polar ice shows rising greenhouse gases; a working group chose c. 1950; others argue for 1610 or for farming. Each date tells a different story.', caveat: 'All rest on the same evidence of human impact; the dispute is over which marker defines a boundary, not whether the impact is real.' },
        { id: 'e12-vote', title: 'The 2024 vote', kind: 'text', origin: 'Geologists\' subcommission and the IUGS · March 2024', text: 'Geologists voted down a formal Anthropocene epoch beginning c. 1950, marked by plutonium fallout at Crawford Lake in Canada, and the International Union of Geological Sciences upheld the decision.', caveat: 'A ruling on a formal unit of the geological time scale, not on whether humans have become a planetary force.' },
      ],
    },
    {
      kind: 'challenge',
      id: 'd12-crossexam',
      challenge: {
        type: 'crossexam',
        title: 'Cross-examining a confident commentator',
        prompt: 'A commentator sums up the world since 1991. Press each statement, then present the evidence that breaks it. Some statements hold up, but a true premise can still carry a false conclusion.',
        witness: 'A confident commentator (imagined composite of popular claims since 1991)',
        witnessLook: { skin: '#d9ab85', robe: '#2b3542', trim: '#c9ccd4', hair: '#33261c', hat: 'none', prop: 'tablet' },
        statements: [
          {
            text: 'Fukuyama claimed that after the Cold War nothing of historical importance would ever happen again.',
            contradicts: ['e12-fukuyama'],
            press: 'A summary of someone else\'s thesis. Before you attack it, check it: what did the essay actually say about events?',
            reveal: 'The essay said explicitly that events would go on happening. Its claim was that liberal democracy had no serious rival as a universal idea of legitimate government — a different thesis, and the one a critic must answer.',
          },
          {
            text: 'Australian law still holds that the continent was terra nullius, "no one\'s land", when Britain claimed it.',
            contradicts: ['e12-mabo'],
            press: 'A claim about the law as it stands. Has a court ruled on the doctrine since 1991?',
            reveal: 'In Mabo v Queensland (No. 2), 1992, the High Court rejected the doctrine of terra nullius and recognised native title. The argument over Australia\'s past did not end in 1992, but the doctrine fell.',
          },
          {
            text: 'The genocide against the Tutsi in Rwanda in 1994 was a spontaneous eruption of ancient tribal hatred.',
            contradicts: ['e12-rwanda', 'e12-id-cards'],
            press: 'An explanation that needs no planners and no history. Ask when, how and by whom the killing was organised, and how old the categories were.',
            reveal: 'Militias trained in advance, RTLM radio urged listeners to kill and administrators directed killing in their communes; Belgian rule had fixed the categories on identity cards in the 1930s. Organised, with a colonial history: neither spontaneous nor ancient.',
          },
          {
            text: 'On the World Bank\'s count, close to 800 million people in China have been lifted out of extreme poverty since 1978.',
            press: 'This holds: it is the World Bank\'s figure. Ask what one headline number leaves out — inequality, labour abuses, environmental damage — and what it can prove about causes.',
          },
          {
            text: 'Egypt\'s uprising of 2011 was a Facebook revolution: social media alone brought Mubarak down.',
            contradicts: ['e12-khaled'],
            press: 'A single-cause thesis. The page mattered; ask whether the evidence shows it was enough on its own.',
            reveal: 'The page helped call the protests of 25 January, but that shows mobilisation, not sole cause: grievances and offline networks mattered too. "Alone" claims more than the evidence can bear.',
          },
          {
            text: 'In March 2024 geologists voted down a formal Anthropocene epoch.',
            press: 'True: the subcommission voted the proposal down, and the IUGS upheld the decision. The question is what exactly they were voting on.',
          },
          {
            text: 'So science has ruled that humans have not really changed the planet.',
            contradicts: ['e12-vote', 'e12-anthropocene'],
            press: 'A true premise, then a leap. Does a vote on a formal unit of the time scale rule on human impact itself?',
            reveal: 'The vote concerned a formal unit of the geological time scale and its marker, not whether humans have become a planetary force. Every proposed start date rests on the same evidence of human impact.',
          },
        ],
        explanation: 'Popular claims fail in recognisable ways: a thesis misstated, a single cause, a ruling stretched beyond its scope. Concede what holds, and say exactly where, and why, the argument breaks.',
        skill: 'argument',
      },
    },
    {
      kind: 'debate',
      id: 'd12-gate',
      title: 'Can History Be Objective?',
      question: 'Can historians know the past as it really was — or is every history a story told from somewhere?',
      briefing: [
        'In 1824 Leopold von Ranke declined to judge the past or to instruct the present for the benefit of the future: he would show only "wie es eigentlich gewesen" — how it essentially was. His seminars and critical method became the model of professional history.',
        'In What Is History? (1961) E. H. Carr replied that facts do not speak for themselves; historians select them. "Study the historian before you begin to study the facts." History, he wrote, is "an unending dialogue between the present and the past".',
        'Hayden White\'s Metahistory (1973) argued that historians shape evidence into stories — romance, tragedy, comedy, satire — whose form carries meaning. Peter Novick\'s That Noble Dream (1988) traced how American historians\' ideal of objectivity shifted with politics and generations.',
        'Richard J. Evans\'s In Defence of History (1997) answered postmodern sceptics: evidence constrains what historians can say, and some accounts are demonstrably false. Three years later he showed it in court, as an expert witness against David Irving.',
      ],
      scholars: [
        { name: 'Leopold von Ranke', work: 'Geschichten der romanischen und germanischen Völker von 1494 bis 1514', year: 1824, position: 'Show the past "wie es eigentlich gewesen", from critically examined sources, rather than sitting in judgement on it.' },
        { name: 'E. H. Carr', work: 'What Is History?', year: 1961, position: 'Facts are selected and interpreted by historians formed by their own society; history is a dialogue, not a catalogue.' },
        { name: 'Hayden White', work: 'Metahistory: The Historical Imagination in Nineteenth-Century Europe', year: 1973, position: 'Historical works are narratives whose plots and tropes are chosen by the historian, not found in the evidence.' },
        { name: 'Peter Novick', work: 'That Noble Dream: The "Objectivity Question" and the American Historical Profession', year: 1988, position: 'The objectivity ideal has its own history: it meant different things to different generations and never commanded consensus.' },
        { name: 'Richard J. Evans', work: 'In Defence of History', year: 1997, position: 'Historians can reach reliable, if provisional, knowledge; sources constrain interpretation and expose falsehood.' },
      ],
      questions: [
        {
          id: 'd12-gate-q1',
          prompt: 'What did Ranke\'s "wie es eigentlich gewesen" mean in its own context?',
          options: [
            { text: 'A refusal to judge the past or instruct the present, and a commitment to critical use of sources; "eigentlich" can mean "essentially".', correct: true, feedback: 'Yes. Ranke was no naive fact-collector: he was a deeply religious thinker who sought the essential character of each age.' },
            { text: 'A claim that historians can be perfectly neutral recorders, gathering facts until the past speaks for itself without any interpretation.', feedback: 'That is how later "scientific" historians, especially in America, read him. Novick shows how the slogan was simplified.' },
            { text: 'A demand that history serve the Prussian nation, by showing Germans how their state had essentially come to be what it was in his day.', feedback: 'Ranke served the Prussian state, but this phrase rejects the task of instructing the present.' },
          ],
          explanation: 'Read famous slogans in their original setting. Historiography often begins by recovering what a founder actually meant.',
          skill: 'historiography',
        },
        {
          id: 'd12-gate-q2',
          prompt: 'Which position best survives this debate?',
          options: [
            { text: 'Historians cannot be neutral, but they can be objective in a disciplined sense: bound by evidence, open about perspective, answerable to critics.', correct: true, feedback: 'This is close to Thomas Haskell\'s "objectivity is not neutrality" (1990) and to much current practice.' },
            { text: 'With enough archives and rigorous source criticism, a historian can set aside every personal perspective and reach complete neutrality about the past.', feedback: 'Selection, language and questions always carry a perspective. More archives improve accuracy, not neutrality.' },
            { text: 'Since every history is a narrative shaped by the plot its author chose, all histories are equally valid stories about the past.', feedback: 'White\'s insight about narrative does not mean every account fits the evidence equally well. Irving\'s did not.' },
            { text: 'Objectivity was an ideal that changed with each generation, so what counts in the end is persuasion: the history that convinces most readers wins.', feedback: 'Novick traced the ideal\'s history; that does not make persuasion the test. Persuasion without evidence is propaganda.' },
          ],
          explanation: 'Distinguish neutrality (having no stance) from objectivity (accountability to evidence and to critics). The second is achievable; the first is not.',
          skill: 'argument',
        },
        {
          id: 'd12-gate-q3',
          prompt: 'How does the Irving v Lipstadt trial (2000) bear on the debate?',
          options: [
            { text: 'It showed that, though interpretations differ, some claims can be tested against sources and shown false: narrative does not license fabrication.', correct: true, feedback: 'Yes. Evans followed Irving\'s footnotes back to the documents and showed systematic distortion.' },
            { text: 'It proved that courts, not historians, are the final judges of historical truth, since only a judge\'s ruling could establish that Irving\'s account was false.', feedback: 'The court decided a libel claim. It relied on historians\' expertise about evidence; it did not replace historical method.' },
            { text: 'It showed that all history is political: the trial set one camp of historians against another, and the verdict reflected whose story the judge preferred.', feedback: 'The opposite: the case turned on demonstrable falsification of documents, which anyone could check against the sources.' },
          ],
          explanation: 'The test of objectivity is practical: can others check a claim against the sources? Where they can, some accounts fail.',
          skill: 'argument',
        },
      ],
      duel: [
        {
          scholar: 'A sceptic',
          claim: 'Our age saves everything online, so its future historians will have a complete record from which to read the truth.',
          mode: 'rebut',
          accept: ['e12-link-rot'],
          win: 'GeoCities closed in 2009, and a 2014 study found half the links in US Supreme Court opinions no longer led to the material cited. The digital record is shaped by loss, as every archive is: abundance is not completeness.',
          miss: 'Find evidence of what happens to the web over time.',
        },
        {
          scholar: 'E. H. Carr',
          claim: 'Study the historian before the facts: every interpretation bears the stamp of the present in which it was made.',
          mode: 'support',
          accept: ['e12-fukuyama'],
          win: 'Fukuyama wrote as communism was collapsing, and that moment explains why his thesis seemed so compelling. Carr\'s advice fits, though context explains an argument\'s appeal; only evidence can judge its truth.',
          miss: 'Which source in your Casebook is best understood through the moment it was written?',
        },
        {
          scholar: 'Hayden White',
          claim: 'The same evidence can be told as different stories: the shape of a history is chosen by the historian, not found in the sources.',
          mode: 'support',
          accept: ['e12-anthropocene'],
          win: 'The evidence of human impact is shared, yet each start date — farming, 1610, the steam age, 1950 — tells a different story of what drove the change. Choosing the beginning chooses the plot.',
          miss: 'Find one body of evidence that has been given several different beginnings.',
        },
        {
          scholar: 'A sceptic',
          claim: 'Every history is told from somewhere, so "ancient tribal hatred" explains Rwanda in 1994 as well as any other account.',
          mode: 'rebut',
          accept: ['e12-rwanda', 'e12-id-cards'],
          win: 'Trained militias, RTLM\'s broadcasts and killing directed by officials explain the timing and organisation; identity cards show the categories had a colonial history. Perspective is unavoidable; this account fails the evidence.',
          miss: 'Find evidence about when, how and by whom the killing was organised.',
        },
      ],
      synthesis: [
        'Few historians now defend a naive objectivity, and few accept that history is just another kind of fiction. Most hold a chastened position: perspective is unavoidable, but evidence, method and criticism discipline it — and some accounts are better than others because they explain more of the evidence, more honestly.',
        'That is the practical meaning of the argument skill. A thesis that states its scope, marshals its evidence and meets the strongest objection is as close to objectivity as the craft comes — and close enough to tell history from denial.',
      ],
      unlocks: ['c12-craft-1', 'c12-craft-2'],
    },
  ],

  outro: [
    { who: 'Minerva', text: 'You have walked from Blombos to the present. Every Age taught one skill; together they make the historian\'s craft.' },
    { who: 'Minerva', text: 'One door remains: the Viva. Three examiners wait to see whether you can connect the Ages — and argue.' },
  ],

  codex: [
    {
      id: 'c12-after-1991',
      title: 'After the Cold War',
      body: [
        'The Soviet Union dissolved in December 1991. Francis Fukuyama\'s "The End of History?" (1989) read the moment as the triumph of liberal democracy; Samuel Huntington\'s "The Clash of Civilizations?" (1993) predicted conflict along cultural lines; Jacques Derrida\'s Spectres de Marx (1993) attacked the triumphalism. Each was a thesis about the shape of the present.',
        'The 1990s brought new democracies and new wars. South Africa held its first democratic election in April 1994, and its Truth and Reconciliation Commission (1996–98) offered amnesty in exchange for full disclosure. Yugoslavia broke up in war; at Srebrenica in July 1995 Bosnian Serb forces murdered more than 8,000 Bosniak men and boys, a crime international courts have ruled genocide.',
        'On 11 September 2001 al-Qaeda attacks killed nearly 3,000 people in the United States. The US-led wars in Afghanistan (2001–21) and Iraq (from 2003) followed, with hundreds of thousands of deaths in the region on varying estimates.',
        'History went to court and to parliament. In Mabo (1992) Australia\'s High Court recognised native title; Keith Windschuttle\'s The Fabrication of Aboriginal History (2002) intensified Australia\'s "History Wars", answered by historians including Henry Reynolds and Lyndall Ryan. Footnotes became public battlegrounds.',
      ],
    },
    {
      id: 'c12-globalisation',
      title: 'Globalisation, China and the Crash',
      body: [
        'After 1991 trade, finance, migration and communication integrated the world at unprecedented speed — though not for the first time: the decades before 1914 were also an era of open markets and mass migration, as Kevin O\'Rourke and Jeffrey Williamson showed in Globalization and History (1999).',
        'China\'s reforms after 1978 — special economic zones from 1980, Deng Xiaoping\'s southern tour in 1992, WTO entry in 2001 — made it the world\'s leading manufacturer. India liberalised its economy in 1991. Richard Baldwin\'s The Great Convergence (2016) describes how information technology let production spread from the West to parts of Asia.',
        'In September 2008 the investment bank Lehman Brothers collapsed, and a crisis that began with US mortgage defaults spread through the banks of the Atlantic world. Adam Tooze\'s Crashed (2018) shows how central banks and states rescued the system — and how the politics of the 2010s grew from that rescue.',
      ],
    },
    {
      id: 'c12-rwanda',
      title: 'Rwanda, 1994, and the Work of Justice',
      body: [
        'The genocide against the Tutsi began on 7 April 1994, the day after the plane carrying President Juvénal Habyarimana was shot down. In about a hundred days, extremist leaders, the army and the Interahamwe militias, using radio propaganda and local administration, killed at least half a million people, mostly Tutsi, as well as Hutu who opposed them.',
        'Scholars reject "ancient tribal hatred". Mahmood Mamdani\'s When Victims Become Killers (2001) traced how colonial rule racialised the categories; Alison Des Forges\'s Leave None to Tell the Story (1999) documented the planning; Scott Straus\'s The Order of Genocide (2006) analysed how ordinary men were mobilised.',
        'Justice was pursued at several levels: the International Criminal Tribunal for Rwanda (1994–2015), whose Akayesu judgment (1998) was the first conviction for genocide by an international court and recognised rape as an act of genocide; national trials; and gacaca community courts, which heard close to two million cases.',
        'International failure is part of the record: UN peacekeepers were withdrawn rather than reinforced, and France had backed the Habyarimana regime. Rwanda\'s post-genocide government has shaped public memory strongly, and historians debate how much room this leaves for open inquiry.',
      ],
    },
    {
      id: 'c12-digital',
      title: 'The Born-Digital Archive',
      body: [
        'The World Wide Web, proposed by Tim Berners-Lee at CERN in 1989, went public in 1991. The Internet Archive, founded by Brewster Kahle in 1996, began saving web pages; its Wayback Machine opened to the public in 2001, and the Bibliotheca Alexandrina hosts a mirror of its collection.',
        'Roy Rosenzweig warned in 2003 that historians faced a shift from scarcity to abundance — and to new fragility. Formats become unreadable, platforms close and links rot: a 2014 study found that about half the links cited in US Supreme Court opinions no longer led to the original material. Ian Milligan\'s History in the Age of Abundance? (2019) explores how to work with web archives.',
        'Born-digital sources pose new sourcing questions: who owned the platform, which algorithm decided what people saw, what was deleted, and whose voices never went online. The Arab Spring of 2010–12, from Tunisia and Egypt to Libya, Yemen, Bahrain and Syria, was among the first revolutions documented largely on its participants\' phones.',
        'Writing the history of the present is both old and new. Thucydides wrote about a war he fought in; Michel Foucault described his work as a history of the present; France founded an Institute for the History of the Present Time in 1978. The challenge is to keep a historian\'s distance without the benefit of hindsight.',
      ],
    },
    {
      id: 'c12-anthropocene',
      title: 'Anthropocene, Climate and Pandemic',
      body: [
        'Paul Crutzen and Eugene Stoermer proposed the "Anthropocene" in 2000. Suggested starts include the spread of farming (William Ruddiman), 1610 (Simon Lewis and Mark Maslin\'s "Orbis spike" after the Columbian Exchange), the late 18th century (Crutzen) and the "Great Acceleration" after 1950. In 2024 geologists declined to make it a formal epoch.',
        'The Intergovernmental Panel on Climate Change reported in 2021 that it is "unequivocal" that human influence has warmed the atmosphere, ocean and land. Historians have responded with energy and environmental histories on a planetary scale — and, with Andreas Malm and others, by asking whether humanity in general or fossil capitalism is the real agent.',
        'Dipesh Chakrabarty\'s "The Climate of History: Four Theses" (2009) argued that climate change collapses the distinction between natural and human history and forces historians to think in geological as well as human time — while still attending to inequality between those who emit most and those who suffer most.',
        'COVID-19, first identified in Wuhan in December 2019, was declared a pandemic by the World Health Organization on 11 March 2020. The WHO estimated about 15 million excess deaths in 2020–21 alone (range roughly 13–17 million), far above reported deaths. The pandemic exposed both the reach of global connection and the persistence of inequality.',
      ],
    },
    {
      id: 'c12-craft-1',
      title: 'The Historian\'s Craft I: Sources, Facts and Time',
      body: [
        'Leopold von Ranke (1795–1886) made archival source criticism the core of professional history. Marc Bloch and Lucien Febvre founded the journal Annales in 1929, calling for a history joined to geography, economics and sociology. Bloch, a Resistance fighter, was shot by the Gestapo in 1944; his unfinished The Historian\'s Craft was published in 1949.',
        'Fernand Braudel\'s The Mediterranean (1949) layered three kinds of time: the near-motionless longue durée of geography, the slower rhythms of economies and societies, and the fast surface of events. His 1958 essay on the longue durée turned the phrase into a programme.',
        'E. H. Carr\'s What Is History? (1961) asked how facts become historical facts and argued that the historian\'s present shapes the past they write. Geoffrey Elton\'s The Practice of History (1967) defended the primacy of the sources against it; the exchange still frames debates about objectivity.',
      ],
    },
    {
      id: 'c12-craft-2',
      title: 'The Historian\'s Craft II: From Below, Within and Beyond',
      body: [
        'E. P. Thompson\'s The Making of the English Working Class (1963) set out to rescue weavers, croppers and artisans from "the enormous condescension of posterity". Carlo Ginzburg\'s The Cheese and the Worms (1976) reconstructed the cosmos of Menocchio, a Friulian miller tried by the Inquisition — a founding work of microhistory.',
        'Hayden White\'s Metahistory (1973) helped launch history\'s "linguistic turn", stressing narrative form. Joan Scott\'s "Gender: A Useful Category of Historical Analysis" (1986) argued that gender is a primary way of signifying relationships of power, to be analysed everywhere, not only in "women\'s history".',
        'Subaltern Studies, founded by Ranajit Guha in 1982, read colonial records against the grain to recover peasant politics in South Asia. Gayatri Chakravorty Spivak\'s "Can the Subaltern Speak?" (1988) asked whether such voices can be heard at all through others\' archives and theories. Dipesh Chakrabarty\'s Provincializing Europe (2000) questioned Europe as history\'s universal yardstick.',
        'Global history, surveyed in Sebastian Conrad\'s What Is Global History? (2016), studies connections, comparisons and integration across borders without making the nation or Europe the default unit. Michel-Rolph Trouillot\'s Silencing the Past (1995) reminds every global historian that power shapes which pasts become history.',
      ],
    },
  ],

  cards: [
    { id: 'd12-k1', q: 'What did Fukuyama mean by "the end of history" (1989)?', a: 'That liberal democracy had no serious rival as a universal idea of government — not that events would stop.' },
    { id: 'd12-k2', q: 'Who proposed the term "Anthropocene" in 2000, and what start date did they suggest?', a: 'Paul Crutzen and Eugene Stoermer; the late 18th century, when greenhouse gases in ice cores begin to rise.' },
    { id: 'd12-k3', q: 'What happened to the proposal for a formal Anthropocene epoch in 2024?', a: 'Geologists voted it down and the IUGS upheld the decision; the term remains in informal use.' },
    { id: 'd12-k4', q: 'When did the genocide against the Tutsi in Rwanda take place?', a: 'From 7 April 1994, for about a hundred days, until mid-July.' },
    { id: 'd12-k5', q: 'What did Ranke (1824) say history should show?', a: '"Wie es eigentlich gewesen" — how it essentially was — rather than judging the past or instructing the present.' },
    { id: 'd12-k6', q: 'How did E. H. Carr describe history in What Is History? (1961)?', a: 'As "an unending dialogue between the present and the past", in which historians select and interpret facts.' },
    { id: 'd12-k7', q: 'What are Braudel\'s three layers of historical time?', a: 'The longue durée of geography, the middle rhythms of economies and societies, and the short time of events.' },
    { id: 'd12-k8', q: 'Whom did E. P. Thompson (1963) set out to rescue from "the enormous condescension of posterity"?', a: 'Working people — stockingers, croppers, hand-loom weavers, artisans — as makers of their own history.' },
    { id: 'd12-k9', q: 'Who was Menocchio, and which historian made him famous?', a: 'A 16th-century miller from Friuli tried by the Inquisition; Carlo Ginzburg, in The Cheese and the Worms (1976).' },
    { id: 'd12-k10', q: 'What question did Gayatri Chakravorty Spivak pose in 1988?', a: '"Can the Subaltern Speak?" — whether the most marginalised can be heard through others\' archives and theories.' },
    { id: 'd12-k11', q: 'What three qualities make a good historical thesis?', a: 'It is specific (what, where, when), arguable (someone could disagree) and defensible (evidence could support or refute it).' },
    { id: 'd12-k12', q: 'What is the difference between objectivity and neutrality?', a: 'Neutrality is having no stance; objectivity is accountability to evidence and to critics (Thomas Haskell, 1990).' },
  ],

  curiosities: [
    { id: 'q12-timbuktu', title: 'The manuscripts of Timbuktu', text: 'In 2012–13, as armed groups held Timbuktu, in Mali, librarians and couriers smuggled manuscripts south to Bamako in trunks — over 300,000, by the organisers\' count. UNESCO counted 4,203 burned or stolen at the Ahmed Baba Institute; most collections survived.' },
    { id: 'q12-ecuador', title: 'Rights for nature', text: 'In 2008 Ecuador became the first country to write rights of nature into its constitution: nature, or Pacha Mama, has the right to respect for its existence and the regeneration of its life cycles. Courts there have since used it to protect rivers and forests.' },
    { id: 'q12-tuvalu', title: 'A nation\'s web address', text: 'Tuvalu, a Pacific nation of some 11,000 people, was assigned the internet domain .tv. Leasing it to companies since c. 2000 has earned millions of dollars a year — on reported figures, in some years close to a tenth of government revenue.' },
  ],

  readings: [
    { author: 'Marc Bloch', title: 'The Historian\'s Craft', year: 1953, level: 'start', note: 'Written in 1941–44 by a historian in the Resistance; English translation of the posthumous French edition of 1949.' },
    { author: 'E. H. Carr', title: 'What Is History?', year: 1961, level: 'start', note: 'Still the liveliest provocation about facts, historians and objectivity.' },
    { author: 'Richard J. Evans', title: 'In Defence of History', year: 1997, level: 'core', note: 'A robust answer to postmodern scepticism, by the expert witness in Irving v Lipstadt.' },
    { author: 'Sebastian Conrad', title: 'What Is Global History?', year: 2016, level: 'core', note: 'A clear guide to the methods and pitfalls of global history.' },
    { author: 'Adam Tooze', title: 'Crashed: How a Decade of Financial Crises Changed the World', year: 2018, level: 'core', note: 'A model of writing the history of the very recent past.' },
    { author: 'Peter Novick', title: 'That Noble Dream: The "Objectivity Question" and the American Historical Profession', year: 1988, level: 'deep', note: 'The history of the objectivity ideal itself.' },
    { author: 'Hayden White', title: 'Metahistory: The Historical Imagination in Nineteenth-Century Europe', year: 1973, level: 'deep', note: 'The founding text of narrativist theory of history.' },
    { author: 'Dipesh Chakrabarty', title: 'Provincializing Europe: Postcolonial Thought and Historical Difference', year: 2000, level: 'deep', note: 'A postcolonial challenge to Europe as the measure of history.' },
  ],
};
