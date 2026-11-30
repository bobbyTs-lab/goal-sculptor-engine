/**
 * Research-methodology guides and catalogue lessons.
 *
 * Guides cite only works on the Library's shelves (the Ages' reading lists
 * and debates) or works whose details were verified for this module. Worked
 * examples point to catalogue records, so every factual step can be checked
 * against the content it comes from.
 */

export interface GuideReading {
  author: string;
  title: string;
  year?: number;
  note: string;
}

export interface Guide {
  id: string;
  title: string;
  kicker: string;
  intro: string;
  steps: { head: string; text: string }[];
  example: { title: string; text: string; records: string[] };
  pitfalls: string[];
  reading: GuideReading[];
}

export const GUIDES: Guide[] = [
  {
    id: 'g-sourcing',
    title: 'Sourcing: interrogate before you read',
    kicker: 'Method guide 1',
    intro:
      "Expert historians ask who made a document, when, where, for whom and why, before they read what it says. Wineburg's study of historians reading documents found that experts source first, while novices read for content. Sourcing does not tell you whether a source is true; it tells you what kind of truth it can carry.",
    steps: [
      {
        head: 'Who made it?',
        text: "Name the creator, and the institution behind them. A law stele speaks for a king and his scribes; a ship-owner's letter speaks for a firm.",
      },
      {
        head: 'When, relative to the events?',
        text: 'Note the gap between event and record. A chronicle written forty years later is closer to memory than to observation.',
      },
      {
        head: 'For whom?',
        text: 'Every document has an audience. A report to a caliph, a letter to an emperor and a petition to Parliament each shape what is said.',
      },
      {
        head: 'Why?',
        text: 'Ask what the maker wanted: to command, persuade, record, remember, or hide. Purpose explains selection.',
      },
      {
        head: 'How did it reach us?',
        text: 'Trace its custody: a single manuscript, a copy made centuries later, a cache in a storeroom. The route shapes what survived.',
      },
      {
        head: 'Only then, read',
        text: 'Now read for content, holding the answers to these questions in mind. Write down what the source can and cannot show.',
      },
    ],
    example: {
      title: 'Ibn Faḍlān among the Rūs',
      text: 'The envoy writes "I saw the Rūs", so he was present. He wrote for the ʿAbbāsid court, so his similes ("like palm trees") were chosen for readers in Baghdad, and every example of "filth" measures the Rūs against Islamic ritual washing. The fullest text survives in one manuscript found at Mashhad in 1923. Sourcing turns an insult into evidence about the observer as well as the observed.',
      records: ['src:d6-ibn-fadlan', 'ev:e6-ibn-fadlan', 'ev:e6-rus'],
    },
    pitfalls: [
      'Treating "primary" as "reliable". Closeness gives access, not honesty.',
      'Dismissing a biased source. A hostile witness may still be right about what it had no reason to invent.',
      'Forgetting the translator. A translation is a second creator, with its own date and vocabulary.',
    ],
    reading: [
      {
        author: 'Sam Wineburg',
        title:
          'Historical Problem Solving: A Study of the Cognitive Processes Used in the Evaluation of Documentary and Pictorial Evidence (Journal of Educational Psychology 83; doi:10.1037/0022-0663.83.1.73)',
        year: 1991,
        note: 'The study behind the sourcing heuristic.',
      },
      {
        author: 'Marc Bloch',
        title: "The Historian's Craft",
        year: 1953,
        note: 'A classic on interrogating witnesses, written by a historian who was later shot by the Gestapo.',
      },
    ],
  },
  {
    id: 'g-corroboration',
    title: 'Corroboration: many witnesses',
    kicker: 'Method guide 2',
    intro:
      'One source is a claim; two independent sources that agree are evidence. Corroboration means testing accounts against each other and asking whether their agreement is real, that is, whether they are independent, and what their disagreements reveal.',
    steps: [
      {
        head: 'Check independence',
        text: 'Did one witness copy another, or both copy a third? Copies and borrowings repeat a claim; they do not confirm it.',
      },
      {
        head: 'Weigh different interests',
        text: 'Agreement between witnesses with opposed interests is stronger than agreement between allies.',
      },
      {
        head: 'Mix kinds of evidence',
        text: 'A text confirmed by objects, layers or data is stronger than a text confirmed by another text of the same kind.',
      },
      {
        head: 'Map the disagreement',
        text: 'Note exactly where accounts diverge. Divergence often marks where interests bite.',
      },
      {
        head: 'State what is settled',
        text: 'Say which points are corroborated, which rest on one witness, and which cannot be settled from these sources.',
      },
    ],
    example: {
      title: 'Stela 31 and its witnesses',
      text: "Tikal's Stela 31 records that in 378 Sihyaj K'ahk' arrived from the west and Tikal's king died that day. Monuments at Uaxactun also record him, and Teotihuacan-style objects and green obsidian back the story. Yet the stela was carved two generations later by a descendant of the newcomers: corroboration by objects matters precisely because the text had reasons to tell it this way.",
      records: ['ev:e5-stela31', 'ev:e5-dio', 'ev:e5-giessen'],
    },
    pitfalls: [
      'Counting sources instead of weighing them. Ten copies of one chronicle are one witness.',
      'Assuming agreement means truth. Shared prejudice can make witnesses agree.',
      'Throwing out a source because it disagrees. The outlier may be the best placed.',
    ],
    reading: [
      {
        author: 'Richard J. Evans',
        title: 'In Defence of History',
        year: 1997,
        note: 'How historians test claims against evidence, and why it matters.',
      },
      {
        author: 'E. H. Carr',
        title: 'What Is History?',
        year: 1961,
        note: 'On how facts become historical facts.',
      },
    ],
  },
  {
    id: 'g-numbers',
    title: 'Quantitative caution: reading numbers',
    kicker: 'Method guide 3',
    intro:
      "Numbers persuade because they look exact. A historian asks who counted, what they counted, why, and what was left uncounted, then asks what the number is being compared with. Hudson's History by Numbers teaches these methods to historians without assuming a background in statistics.",
    steps: [
      {
        head: 'Who counted, and why?',
        text: 'Censuses, tax lists and registers count what their makers needed. Their categories are part of the evidence.',
      },
      {
        head: 'Find the denominator',
        text: 'A number of deaths, ships or coins means little until you know out of how many, over what period.',
      },
      {
        head: 'Estimate or count?',
        text: 'Many famous figures are reconstructions. Report the range and the method, not a single number.',
      },
      {
        head: 'Check the sample',
        text: 'Do the surviving records represent the whole? A database of known voyages is not every voyage.',
      },
      {
        head: 'Correlation is not causation',
        text: 'Two series moving together may share a third cause. A mechanism must be argued, not assumed.',
      },
      {
        head: 'Keep the people',
        text: 'Behind every figure are lives. Numbers measure scale; testimony gives meaning. Use both.',
      },
    ],
    example: {
      title: 'Counting the dead and the displaced',
      text: "Estimates of the Americas' population in 1492 range from about 8 million to over 100 million, so a percentage fall depends on which base you choose. Ashton and colleagues (1984) reconstructed the toll of China's Great Leap famine from the 1964 and 1982 censuses: every total depends on the \"normal\" death rate assumed. Fogel and Engerman's Time on the Cross (1974) used plantation records to argue about slavery; Gutman's Slavery and the Numbers Game (1975) attacked its evidence and methods. Numbers are arguments too.",
      records: ['ev:e9-great-dying', 'ev:e11-census', 'ev:e9-middle-passage', 'cx:c9-atlantic'],
    },
    pitfalls: ['Quoting a single figure where scholars give a range.', 'Treating a modern database as a complete record.', 'Comparing totals across places of very different size.'],
    reading: [
      {
        author: 'Pat Hudson',
        title: 'History by Numbers: An Introduction to Quantitative Approaches',
        year: 2000,
        note: 'An introduction for historians, from tables and graphs to regression and sampling.',
      },
      {
        author: 'Herbert G. Gutman',
        title: 'Slavery and the Numbers Game',
        year: 1975,
        note: 'A critique of the evidence and methods of Time on the Cross.',
      },
      {
        author: 'Robert William Fogel & Stanley L. Engerman',
        title: 'Time on the Cross: The Economics of American Negro Slavery',
        year: 1974,
        note: 'The book that provoked the debate; read it beside Gutman.',
      },
    ],
  },
  {
    id: 'g-oral',
    title: 'Oral history: ethics and evidence',
    kicker: 'Method guide 4',
    intro:
      'Oral history records people speaking about their own lives; oral tradition carries knowledge across generations. Both are evidence of events and of meaning. Interviewing living people also brings duties that documents do not: consent, care and honesty about how their words will be used.',
    steps: [
      {
        head: 'Consent first',
        text: "Explain the purpose, the uses and who will have access before you record. Narrators may decline a question or withdraw. The Oral History Association's guidance treats documented informed consent as essential.",
      },
      {
        head: 'Agree how it will be kept',
        text: 'Settle preservation, access and any anonymity in advance, usually with a signed release or a recorded statement.',
      },
      {
        head: 'Share authority',
        text: "Frisch argued that narrator and interviewer make the meaning of an interview together. Listen for the narrator's own frame.",
      },
      {
        head: 'Read errors as evidence',
        text: 'Portelli showed that a misremembered date can reveal what an event meant. Ask why a memory takes the shape it does.',
      },
      {
        head: "Know the tradition's rules",
        text: 'Oral traditions have performers, audiences and forms. Vansina treated them as historical sources with their own methods of criticism.',
      },
      {
        head: 'Do no harm',
        text: 'Testimony about violence can retraumatise. Proceed with care, offer pauses, and never use suffering as spectacle.',
      },
    ],
    example: {
      title: 'Partition testimony and the Sunjata epic',
      text: "Testimonies of the 1947 Partition were mostly recorded decades later; their silences and emphases are part of what they tell. The Mande epic of Sunjata reaches us through performers and through written versions such as Niane's of 1960: each telling is shaped by its teller and audience.",
      records: ['ev:e11-partition', 'ev:e7-sunjata', 'cx:c11-memory'],
    },
    pitfalls: [
      'Treating a transcript as the interview. Tone, pauses and setting are lost.',
      'Recording first and asking permission later.',
      "Correcting a narrator's memory instead of asking what it means.",
    ],
    reading: [
      {
        author: 'Paul Thompson',
        title: 'The Voice of the Past',
        year: 1978,
        note: 'The classic introduction to oral history.',
      },
      {
        author: 'Alessandro Portelli',
        title: 'The Death of Luigi Trastulli and Other Stories: Form and Meaning in Oral History',
        year: 1991,
        note: 'Memory\'s "errors" as evidence of meaning.',
      },
      {
        author: 'Michael Frisch',
        title: 'A Shared Authority: Essays on the Craft and Meaning of Oral and Public History',
        year: 1990,
        note: 'Who makes the meaning of an interview.',
      },
      {
        author: 'Jan Vansina',
        title: 'Oral Tradition as History',
        year: 1985,
        note: 'Method for oral traditions, revised from his work of 1961.',
      },
      {
        author: 'Oral History Association',
        title: 'Principles and Best Practices',
        year: 2009,
        note: 'Guidance on consent, release and access; replaced by a revision adopted in 2018.',
      },
    ],
  },
  {
    id: 'g-provenance',
    title: 'Archive provenance: records live with their makers',
    kicker: 'Method guide 5',
    intro:
      'Archives are arranged by provenance: records stay with the person or body that created them, in the order they kept them. To find a record, ask who would have made it in the course of their work, not what subject it is about. The Dutch manual of 1898 by Muller, Feith and Fruin set out these principles; archivists still use them.',
    steps: [
      {
        head: 'Ask who acted',
        text: 'Which body paid, judged, counted, taxed or wrote? Its records will hold the trace of that act.',
      },
      {
        head: 'Read the finding aid top-down',
        text: 'Fonds (the creator), then series (an activity), then files and items.',
      },
      {
        head: 'Read scope notes, not just titles',
        text: 'A series titled after your subject may hold debate about it, not the record of it. A dull title may hold the answer.',
      },
      {
        head: 'Distrust collection names',
        text: 'Collections assembled by editors or collectors are named by them. "Missionary" or "West African" in a title tells you about the assembler.',
      },
      {
        head: 'Trace custody',
        text: "How did the record move from its maker to today's repository? Losses, removals and copies happen on the way.",
      },
      {
        head: 'Ask what is missing',
        text: 'Some voices were never recorded; some records were destroyed or removed. Trouillot showed that power shapes silences at every stage.',
      },
    ],
    example: {
      title: 'Who was paid for freedom?',
      text: "The records of Britain's 1833 compensation sit with the Slave Compensation Commission, the body that heard claims and made awards; the campaigners' papers record the debate, not the payees. The Wannsee minutes survive in one copy, which came to light among captured Foreign Office files. Afonso I's letters, written by royal secretaries, survive in Portuguese royal archives and were published in a collection called Monumenta Missionaria Africana.",
      records: ['ev:e10-compensation', 'src:d11-wannsee', 'src:d9-afonso', 'ev:e11-migrated'],
    },
    pitfalls: [
      'Searching by subject alone. Archives were not arranged for your question.',
      'Assuming the repository is where the record was made.',
      'Reading absence as evidence that nothing happened.',
    ],
    reading: [
      {
        author: 'Samuel Muller, Johan Feith & Robert Fruin',
        title: 'Manual for the Arrangement and Description of Archives (Dutch original 1898; English translation by Arthur H. Leavitt, 1940)',
        year: 1898,
        note: 'The "Dutch manual": the foundation of arrangement by provenance.',
      },
      {
        author: 'Michel-Rolph Trouillot',
        title: 'Silencing the Past: Power and the Production of History',
        year: 1995,
        note: 'How silences enter history at every stage.',
      },
      {
        author: 'Ann Laura Stoler',
        title: 'Along the Archival Grain: Epistemic Anxieties and Colonial Common Sense',
        year: 2009,
        note: 'Reading colonial archives as acts of governance.',
      },
      {
        author: 'Society of American Archivists',
        title: 'Dictionary of Archives Terminology (online reference)',
        note: 'Definitions of provenance, respect des fonds, original order, custodial history and more.',
      },
    ],
  },
];

/* ------------------------------ catalogue lessons ------------------------------ */

export interface CatalogueLesson {
  id: string;
  title: string;
  principle: string;
  task: string;
  /** 'open': open a target record. 'answer': open a target, then type a short answer. */
  check: 'open' | 'answer';
  targets: string[];
  /** For 'answer': folded substrings, any of which counts. */
  accept?: string[];
  question?: string;
  hint: string;
  /** Feedback when a plausible wrong record is opened. */
  lures: Record<string, string>;
  debrief: string;
}

export const LESSONS: CatalogueLesson[] = [
  {
    id: 'l-creator',
    title: 'Records live with their creator',
    principle: 'Ask who acted, and so who would have made a record. Subjects scatter across many records; an act leaves its trace with the body that performed it.',
    task: 'After the plague of 1348–49, the English Crown tried to hold wages down. Find the record made by the body that gave the order.',
    check: 'open',
    targets: ['src:d7-ordinance'],
    hint: 'Search for the act ("labourers", "wages") and then look at the Creator of each result. Which one is the Crown itself?',
    lures: {
      'ev:e7-wages': 'A modern reconstruction of what happened to wages: useful, but made by historians, not by the body that gave the order.',
      'cx:c7-aftermath': 'The codex summarises the aftermath. It points to the order but is not its record.',
    },
    debrief:
      'The Ordinance of Labourers was issued by Edward III and his council in June 1349, when Parliament could not meet. A historian looking for the order goes to the records of the body that issued it, then to the records of courts that enforced it.',
  },
  {
    id: 'l-collection',
    title: 'Collection names can mislead',
    principle: 'Collections are named by those who assembled them. A title such as "Sources for West African History" describes the editors\' purpose, not where or by whom each text was written.',
    task: 'The Corpus of Early Arabic Sources for West African History holds a famous description of the kingdom of Ghana. Find that description and read its provenance.',
    check: 'answer',
    targets: ['src:d6-al-bakri'],
    question: 'Where did its author live?',
    accept: ['andalus', 'spain', 'iberia'],
    hint: 'Search "Ghana" and open the primary source. The Provenance section says where the author lived and whether he crossed the Sahara.',
    lures: {
      'ev:e6-ghana-title': 'This card restates one point from the source. Open the primary source itself for its provenance.',
      'cx:c6-ghana': 'The codex entry summarises Ghana; it is not the description in the Corpus.',
    },
    debrief:
      'Al-Bakrī lived in al-Andalus and, as far as we know, never crossed the Sahara. He compiled from earlier writings and merchants\' reports. The collection\'s name says "West African"; the provenance says "compiled at a distance". Another example on these shelves: a Kongo king\'s letters were published in a collection called Monumenta Missionaria Africana.',
  },
  {
    id: 'l-names',
    title: 'Names change: search the alternatives',
    principle:
      'Spellings, romanisations and names given by outsiders all change over time. A catalogue that knows only one form will hide records from you. Turn alternative terms off and on to see the difference.',
    task: 'An old textbook calls the Inka knotted-cord records "quipu". Find the catalogue\'s record of them.',
    check: 'open',
    targets: ['ev:e8-khipu'],
    hint: 'Search "quipu" with alternative terms switched on, then switch them off and search again.',
    lures: {
      'cx:c8-tawantinsuyu': 'Right empire, but this is the codex overview. Look for the evidence card on the cords themselves.',
    },
    debrief:
      '"Khipu" follows Quechua spelling; "quipu" is the older Spanish-based form. The same goes for Inka and Inca, Mexica and Aztec, Maurya and Mauryan, Kongzi and Confucius. When a search comes back empty, try the other names before you conclude there is nothing.',
  },
  {
    id: 'l-dates',
    title: 'A date can mean three things',
    principle:
      'A document has a date of the events it describes, a date of writing, and often a date of the copy that survives. The catalogue can filter by the period a record concerns or by the date it was made. Know which one you are asking for.',
    task: 'Find a history written in the 1250s that describes events of 1218–20. Use the date facet set to "date made".',
    check: 'open',
    targets: ['src:d7-juvayni'],
    hint: 'Set the date range to 1250–1260 and choose "date made", then limit to primary sources.',
    lures: {
      'src:d7-ordinance': 'Made in 1349, a century later than you are looking for.',
      'ev:e7-armies': 'This card concerns the campaigns of 1206–60; it is a summary of scholarship, not a history written in the 1250s.',
    },
    debrief:
      'Juvaynī wrote c. 1252–60 about events of 1218–20, as an official in Mongol service. The Florentine Codex was compiled from c. 1555 about 1519–21; Thucydides wrote up a speech of 431/430 BCE years later. Always record which date you mean.',
  },
  {
    id: 'l-voice',
    title: 'Being named is not having a voice',
    principle:
      'People appear in records as subjects far more often than as creators. Search the Creator facet to find whose words a record contains, and notice whom you can only meet through others.',
    task: 'Lady Hao (Fu Hao), a consort of the Shang king Wu Ding, appears in an oracle-bone inscription. Open it.',
    check: 'answer',
    targets: ['src:d3-oracle'],
    question: 'Who made the record?',
    accept: ['diviner', 'scribe'],
    hint: 'Open the record and read its Creator line: who actually made it, for whom?',
    lures: {
      'ev:e3-oracle': 'This card summarises the inscription; open the primary source for its creator.',
    },
    debrief:
      "The inscription was made by the king's diviners and scribes. Lady Hao is its subject: what we know of her comes through the court's questions about her childbirth. Ask the same of the Rūs in Ibn Faḍlān, or the people of Ghana in al-Bakrī.",
  },
  {
    id: 'l-survival',
    title: 'Survival shapes the shelf',
    principle:
      'What reaches a library is a fraction of what was made. Single manuscripts, lucky finds and deliberate preservation decide what we can read. Read every provenance note as a story of survival.',
    task: "Ibn Faḍlān's report of his embassy to the Volga survives in its fullest form in one manuscript. Find the report.",
    check: 'answer',
    targets: ['src:d6-ibn-fadlan'],
    question: 'In which city was that manuscript found, in 1923?',
    accept: ['mashhad', 'meshed'],
    hint: 'Open the source and read its Provenance.',
    lures: {
      'ev:e6-ibn-fadlan': 'This card notes the manuscript but the full provenance is on the source record.',
    },
    debrief:
      "The manuscript was found in the shrine library at Mashhad; before 1923 the text was known mainly from extracts in Yāqūt. Other survivals on these shelves: one copy of the Wannsee minutes out of thirty, and two of the three buried caches of the Warsaw ghetto's archive.",
  },
  {
    id: 'l-translator',
    title: 'The translator is a creator too',
    principle: 'A translation has its own date, vocabulary and purpose. Note who translated a text and when, and check a weighty word against a newer translation.',
    task: 'Open the Laws of Hammurabi.',
    check: 'answer',
    targets: ['src:d3-hammurabi'],
    question: 'In what year was the translation the Archive quotes published?',
    accept: ['1910'],
    hint: 'Look at the translation line on the record.',
    lures: {
      'ev:e3-laws': 'The card restates two laws; the translation is named on the source record.',
      'ev:e3-prologue': 'The card restates the prologue; the translation is named on the source record.',
    },
    debrief:
      "The Archive quotes L. W. King's translation of 1910. The reading list adds Martha T. Roth's Law Collections from Mesopotamia and Asia Minor (1995): compare how a century of scholarship changes the words.",
  },
];
