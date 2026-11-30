/**
 * CHRONICLE v4 · Age III · "Eighteen Days Hungry"
 * Deir el-Medina, year 29 of Ramesses III: why did the tomb-builders' rations
 * fail? Characters are imagined composites; sources are real documents and
 * publications unless marked as composite teaching documents.
 */
import type { Investigation } from '../types';

const q: Investigation = {
  id: 'deir-el-medina',
  title: 'Eighteen Days Hungry',
  age: 3,
  map: 'age03-deir-el-medina',
  setting: 'Deir el-Medina and western Thebes · year 29 of Ramesses III (c. 1157 BCE)',

  anchors: [
    { id: 'village-gate', describe: 'The north gate of the walled village of Deir el-Medina, in a dry desert valley on the west bank at Thebes: one narrow street of whitewashed mud-brick and stone houses, a donkey tethered by the gate.' },
    { id: 'canon-lectern', describe: 'An Archive reading lectern set just inside the gate, where Professor Tavernier has left Vance’s Canon chapter with a red ribbon in it.' },
    { id: 'vance-desk', describe: 'A camp table in the shade of the village wall where Teodor Vance sits with a stack of photocopied sourcebooks and a fan.' },
    { id: 'scribe-house', describe: 'A scribe’s house: baskets of inscribed limestone flakes, a reed palette, rolls of papyrus on a shelf, a lamp niche blackened by soot.' },
    { id: 'workman-bench', describe: 'A stone bench in the village street where off-duty workmen sit, sandals off, arguing.' },
    { id: 'workman-house', describe: 'The front room of a workman’s house: a raised brick platform with painted sides against one wall, a stool, a spindle, children’s sandals by the door.' },
    { id: 'storage-jars', describe: 'A row of tall grain jars in a back room of the same house, lids off, the bottoms visible.' },
    { id: 'grinding-room', describe: 'A cramped back room with a stone grinding emplacement set in the floor and a flour-dusted mat.' },
    { id: 'apprentice-step', describe: 'A doorstep where a boy sits with limestone flakes, a brush and a pot of red and black ink, drawing.' },
    { id: 'water-point', describe: 'The water jars by the village gate where the water-carrier unloads his donkey each morning.' },
    { id: 'ostraca-dump', describe: 'A rubbish slope outside the wall, thick with discarded limestone flakes covered in writing and sketches.' },
    { id: 'tomb-path', describe: 'The steep path over the western hill towards the Valley of the Kings, with the crew’s stone huts on the saddle.' },
    { id: 'guard-post', describe: 'A low stone wall and guard-post across the path where the necropolis is closed off: one of “the five walls”.' },
    { id: 'thutmose-temple', describe: 'The back wall of the mortuary temple of Menkheperre (Thutmose III) on the desert edge, where the crew sat down.' },
    { id: 'ramesseum-granary', describe: 'The long mud-brick vaulted storerooms behind the great temple of Usermaatre-Setepenre (the Ramesseum), with sealed doors.' },
    { id: 'medinet-habu', describe: 'The towering gate of Medinet Habu, the temple of the reigning king, carved with scenes of battles against Libyans and Sea Peoples.' },
    { id: 'mayor-office', describe: 'A shaded office court near Medinet Habu where a deputy of the mayor of western Thebes receives petitions.' },
    { id: 'archive-case', describe: 'An Archive vitrine near the temple gate holding a facsimile of the great Papyrus Harris, unrolled to a list of gifts to Amun.' },
    { id: 'lantern-niche', describe: 'A niche in the village wall with a hooded lantern and Halvorsen’s Atlas page for Deir el-Medina.' },
  ],

  sketchRegions: ['region-village', 'region-guard-posts', 'region-ramesseum', 'region-medinet-habu', 'region-riverbank', 'region-vizier-office'],

  artDirection:
    'Late winter on the west bank at Thebes, about 1157 BCE: hard light, long shadows, the limestone hills pale gold. A compact walled village of whitewashed houses with painted doorframes, flat roofs with jars and drying linen, a single street. Beyond, the green strip of fields and the Nile; along the desert edge, great temples of earlier kings with mud-brick storerooms. People in white linen kilts and dresses, some patched, children naked in the warmth of the day, donkeys with water jars. A sense of tight community and of waiting. The vizier’s office, far to the north, never resolves: it stays a sketch at the edge of the map, because the evidence cannot show what was decided there.',

  premise: [
    { who: 'tavernier', text: 'Reader. The Council has a request. Mr Vance’s Canon chapter on the tomb-builders’ protest goes to press next month. Check it. Not for style: for sources.' },
    { who: 'narrator', text: 'A village of the men who cut and painted the royal tombs, and of their families. In year 29 of Ramesses III their monthly grain did not come. The men walked out past the necropolis walls and sat down.' },
    { who: 'minerva', text: 'The best-recorded protest of the ancient world, written down by one of the village’s own scribes. A precious source, and a partisan one.' },
    { who: 'vance', text: 'Check away. It’s solid. I found a journal entry that explains everything: Libyans on the west bank, supply cut. Elegant, isn’t it?' },
    { who: 'tavernier', text: 'Elegant is not a source category. Begin at the village gate.' },
  ],

  goals: [
    { text: 'Read the Canon chapter Tavernier asked you to check', done: 's-dem-vance-chapter' },
    { text: 'Find out what the workmen were owed, and by whom', done: 'b-dem-wage' },
    { text: 'Test Vance’s key source', done: 'b-dem-flaw' },
    { text: 'Find out whether there was grain to be had', done: 'b-dem-granary' },
    { text: 'Trace the chain of supply above the village', done: 'b-dem-chain' },
    { text: 'Learn who went hungry first', done: 'b-dem-voices' },
    { text: 'Defend your explanation before the Archive’s scholars', done: 'seminar' },
    { text: 'Judge a letter you have never seen', done: 'transfer' },
  ],

  skills: ['sourcing', 'causation', 'chronology', 'perspective', 'argument'],

  /* ------------------------------- claims ------------------------------- */
  claims: [
    {
      id: 'c-dem-strike',
      text: 'In year 29 of Ramesses III (about 1157 BCE; chronologies differ by a few years), the necropolis workmen passed the guard posts of the Tomb, saying they were hungry, and sat down behind the mortuary temple of Thutmose III. The events are recorded in the Turin Strike Papyrus (P. Turin Cat. 1880).',
      status: 'consensus',
      sources: [
        { author: 'William F. Edgerton', work: 'The Strikes in Ramses III’s Twenty-Ninth Year', year: 1951, locator: 'Journal of Near Eastern Studies 10: 137–145' },
        { author: 'Pascal Vernus', work: 'Affaires et scandales sous les Ramsès. La crise des valeurs dans l’Égypte du Nouvel Empire', year: 1993 },
      ],
      note: 'The month is usually read as the second month of winter (peret); some summaries give other dates.',
    },
    {
      id: 'c-dem-speech',
      text: 'The workmen declared that hunger and thirst had brought them, that they had no clothing, ointment, fish or vegetables, and asked that Pharaoh and the vizier be written to so that provisions would be made.',
      status: 'strong',
      sources: [{ author: 'William F. Edgerton', work: 'The Strikes in Ramses III’s Twenty-Ninth Year', year: 1951, locator: 'Journal of Near Eastern Studies 10: 137–145' }],
      note: 'Paraphrased; wording differs between translations.',
    },
    {
      id: 'c-dem-later',
      text: 'Protests recurred during year 29, including a sit-in at the temple of Ramesses II (the Ramesseum); rations were delivered late and in part, and the record does not show a final settlement.',
      status: 'strong',
      sources: [
        { author: 'William F. Edgerton', work: 'The Strikes in Ramses III’s Twenty-Ninth Year', year: 1951, locator: 'Journal of Near Eastern Studies 10: 137–145' },
        { author: 'Jac. J. Janssen', work: 'Background information on the strikes of year 29 of Ramesses III', year: 1979, locator: 'Oriens Antiquus 18: 301–308' },
      ],
    },
    {
      id: 'c-dem-amennakht',
      text: 'The strike record was written by Amennakht son of Ipuy, a scribe of the Tomb.',
      status: 'strong',
      sources: [{ author: 'Benedict G. Davies', work: 'Who’s Who at Deir el-Medina: A Prosopographic Study of the Royal Workmen’s Community', year: 1999 }],
    },
    {
      id: 'c-dem-ration',
      text: 'A workman’s monthly grain ration was typically 4 khar of emmer and 1½ khar of barley, with more for the foremen and the scribe; figures vary between documents.',
      status: 'strong',
      sources: [
        { author: 'Jaroslav Černý', work: 'A Community of Workmen at Thebes in the Ramesside Period', year: 1973 },
        { author: 'Jac. J. Janssen', work: 'Commodity Prices from the Ramessid Period', year: 1975 },
      ],
    },
    {
      id: 'c-dem-guardposts',
      text: 'The “five walls” or guard posts closed off the royal necropolis; crossing them was itself significant. Their exact location is debated.',
      status: 'strong',
      sources: [
        { author: 'Paul John Frandsen', work: 'A Word for “Causeway” and the Location of “The Five Walls”', year: 1989, locator: 'Journal of Egyptian Archaeology 75: 113–123' },
        { author: 'Andreas Dorn', work: 'Die Lokalisation der “5 Mauern”/Wachposten', year: 2009, locator: 'Journal of Egyptian Archaeology 95: 263–268' },
      ],
    },
    {
      id: 'c-dem-absence',
      text: 'An ostracon in the British Museum (EA 5634), from year 40 of Ramesses II, records individual workmen’s absences with reasons such as illness, a scorpion sting, brewing beer and family matters.',
      status: 'strong',
      sources: [{ author: 'A. G. McDowell', work: 'Village Life in Ancient Egypt: Laundry Lists and Love Songs', year: 1999 }],
      note: 'The ostracon’s date and contents are confirmed by the British Museum’s published description; whether McDowell’s sourcebook translates this particular ostracon was not independently verified in this build.',
    },
    {
      id: 'c-dem-harris',
      text: 'Papyrus Harris I (British Museum EA 9999), issued in the name of Ramesses III at the accession of Ramesses IV, lists the king’s vast endowments to temples, above all to Amun of Thebes.',
      status: 'consensus',
      sources: [
        { author: 'Pierre Grandet', work: 'Le Papyrus Harris I (BM 9999)', year: 1994 },
        { author: 'James Henry Breasted', work: 'Ancient Records of Egypt, vol. IV: The Twentieth to the Twenty-Sixth Dynasties', year: 1906 },
      ],
    },
    {
      id: 'c-dem-mh',
      text: 'Ramesses III’s temple at Medinet Habu records wars against Libyans in his years 5 and 11 and against the Sea Peoples in year 8, presented as royal triumphs.',
      status: 'consensus',
      sources: [{ author: 'William F. Edgerton and John A. Wilson', work: 'Historical Records of Ramses III: The Texts in Medinet Habu, Volumes I and II', year: 1936 }],
    },
    {
      id: 'c-dem-late-libyans',
      text: 'In the later Twentieth Dynasty, from the reign of Ramesses IX onward, necropolis journals record work in the royal tombs suspended, at times because of “foreigners” or Libyan groups (Meshwesh) in western Thebes.',
      status: 'strong',
      sources: [{ author: 'Jaroslav Černý', work: 'Egypt from the Death of Ramesses III to the End of the Twenty-First Dynasty', year: 1975, locator: 'The Cambridge Ancient History, 3rd edn, vol. II, part 2, chapter XXXV' }],
      note: 'The journal extract in this investigation is a composite modelled on such entries, not a transcription of one. The pattern is confirmed by museum catalogues of Ramesses IX journals; the pages of Černý’s chapter were not independently checked in this build.',
    },
    {
      id: 'c-dem-elephantine',
      text: 'A papyrus in Turin (Cat. 1887) sets out accusations against personnel of the temple of Khnum at Elephantine, including the diversion of temple grain over several years, from the late reign of Ramesses III into that of Ramesses V.',
      status: 'strong',
      sources: [{ author: 'Pascal Vernus', work: 'Affaires et scandales sous les Ramsès. La crise des valeurs dans l’Égypte du Nouvel Empire', year: 1993 }],
    },
    {
      id: 'c-dem-vernus',
      text: 'Vernus treated five scandals of the later Ramesside period (tomb robbery, the workmen’s strikes, the crimes of the foreman Paneb, the Elephantine indictment and the harem conspiracy) as signs of a crisis of values and administration.',
      status: 'strong',
      sources: [{ author: 'Pascal Vernus', work: 'Affaires et scandales sous les Ramsès. La crise des valeurs dans l’Égypte du Nouvel Empire', year: 1993 }],
    },
    {
      id: 'c-dem-haring',
      text: 'The royal memorial temples of western Thebes, such as the Ramesseum and Medinet Habu, were major economic institutions with land, personnel and granaries.',
      status: 'strong',
      sources: [{ author: 'B. J. J. Haring', work: 'Divine Households: Administrative and Economic Aspects of the New Kingdom Royal Memorial Temples in Western Thebes', year: 1997 }],
    },
    {
      id: 'c-dem-admin',
      text: 'The necropolis was administered from outside the village by the vizier and other officials, with the scribes of the Tomb recording work and rations.',
      status: 'strong',
      sources: [
        { author: 'Sven Häggman', work: 'Directing Deir el-Medina: The External Administration of the Necropolis', year: 2002 },
        { author: 'Jaroslav Černý', work: 'A Community of Workmen at Thebes in the Ramesside Period', year: 1973 },
      ],
    },
    {
      id: 'c-dem-service',
      text: 'A service staff (smdt) of water-carriers, woodcutters, fishermen, washermen and others supplied the village, which grew no food of its own.',
      status: 'strong',
      sources: [{ author: 'Jaroslav Černý', work: 'A Community of Workmen at Thebes in the Ramesside Period', year: 1973 }],
      note: 'The service staff is widely described in the secondary literature; the relevant pages of Černý 1973 were not independently checked in this build.',
    },
    {
      id: 'c-dem-grinders',
      text: 'The administration supplied women servants who ground grain for the workmen’s households, assigned to each household for set days of service.',
      status: 'strong',
      sources: [{ author: 'Jaroslav Černý', work: 'A Community of Workmen at Thebes in the Ramesside Period', year: 1973 }],
      note: 'Their legal status (servants or enslaved) is debated; the game calls them dependent labourers. The arrangement is widely reported in the secondary literature; the relevant pages of Černý 1973 were not independently checked in this build.',
    },
    {
      id: 'c-dem-houses',
      text: 'The walled village held about seventy houses, typically a front room, a second room, a kitchen area at the back and access to the roof.',
      status: 'strong',
      sources: [{ author: 'Leonard H. Lesko (ed.)', work: 'Pharaoh’s Workers: The Villagers of Deir el Medina', year: 1994 }],
    },
    {
      id: 'c-dem-altars',
      text: 'The raised brick platforms in the front rooms of Deir el-Medina houses served as house altars.',
      status: 'strong',
      sources: [{ author: 'Lara Weiss', work: 'Personal Religious Practice: House Altars at Deir el-Medina', year: 2009, locator: 'Journal of Egyptian Archaeology 95: 193–208' }],
    },
    {
      id: 'c-dem-first',
      text: 'The year 29 protests are often called the earliest recorded strike; earlier labour disputes may simply not have been recorded or preserved.',
      status: 'strong',
      sources: [{ author: 'William F. Edgerton', work: 'The Strikes in Ramses III’s Twenty-Ninth Year', year: 1951, locator: 'Journal of Near Eastern Studies 10: 137–145' }],
    },
    {
      id: 'c-dem-lrl',
      text: 'The Late Ramesside Letters, from the reign of Ramesses XI, include correspondence of the necropolis scribe Dhutmose and his son Butehamun, some of it concerning grain and supplies.',
      status: 'strong',
      sources: [
        { author: 'Jaroslav Černý', work: 'Late Ramesside Letters', year: 1939 },
        { author: 'Edward F. Wente', work: 'Late Ramesside Letters', year: 1967 },
      ],
    },
    {
      id: 'c-dem-fiction',
      text: 'The junior scribe Hori, the stonecutter Pashed, Tamaket, the grinding-woman, the water-carrier, the deputy official and the apprentice are imagined composites. The ration list, the household letter, the late journal extract, Vance’s chapter and the transfer letter are composite teaching documents.',
      status: 'fiction',
      sources: [],
    },
  ],

  /* ------------------------------- sources ------------------------------ */
  sources: [
    {
      id: 's-dem-vance-chapter',
      title: 'Canon draft, chapter 3: “The First Strike”',
      kind: 'scholarship',
      authenticity: 'composite',
      creator: 'Teodor Vance, reader of the Archive (fictional)',
      date: 'This month',
      place: 'The Archive',
      audience: 'The Council’s Canon committee',
      purpose: 'A clear causal story for the Canon.',
      provenance: 'Left on the lectern by Professor Tavernier, with a red ribbon.',
      translation: 'Composite teaching document modelled on popular summaries of the Deir el-Medina strikes.',
      text: '“In year 29 of Ramesses III, Libyan raiders roamed western Thebes and cut the grain supply to the royal tomb-builders. Hungry, the workmen laid down their tools: history’s first strike. Source: the necropolis journal, which records ‘the crew idle because of the foreigners’.”',
      probes: [
        { id: 'cite', question: 'What exactly does the chapter cite?', answer: '“The necropolis journal”, with no date, no king, no document number. A citation you cannot check is not yet a citation.' },
        { id: 'first', question: 'Is “history’s first strike” the same as “first recorded strike”?', answer: 'No. The first one recorded and preserved is not necessarily the first one that happened.' },
      ],
      claims: ['c-dem-first', 'c-dem-fiction'],
    },
    {
      id: 's-dem-strike-papyrus',
      title: 'The Turin Strike Papyrus: the first days',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Amennakht, scribe of the Tomb',
      date: 'Year 29 of Ramesses III, second month of winter, from day 10',
      place: 'Western Thebes',
      audience: 'The administration of the Tomb; the scribe’s own record',
      purpose: 'To record events concerning the crew, day by day.',
      provenance: 'Papyrus now in the Museo Egizio, Turin (Cat. 1880), recto.',
      translation: 'Paraphrase, after W. F. Edgerton, “The Strikes in Ramses III’s Twenty-Ninth Year” (1951), and later translations.',
      text: 'Day 10: the crew passed the five guard posts of the Tomb, saying, “We are hungry”, eighteen days having passed in the month, and sat down behind the temple of Menkheperre. They said: it is hunger and thirst that brought us here; there is no clothing, no ointment, no fish, no vegetables. Write to Pharaoh, our good lord, and to the vizier, our superior, so that provisions may be made for us.',
      probes: [
        { id: 'author', question: 'Who is writing, and from where?', answer: 'Amennakht, a scribe of the Tomb: a senior man of the village, whose office kept the ration accounts. He writes as an insider, not a neutral observer.' },
        { id: 'blame', question: 'Whom do the workmen blame?', answer: 'Nobody by name. They ask for Pharaoh and the vizier to be told. They treat the problem as a failure further up the chain, not as theft at their door.' },
        { id: 'days', question: 'What does “eighteen days in the month” imply?', answer: 'That a monthly payment was expected and overdue. The workmen are counting days against a fixed entitlement.' },
      ],
      gives: ['k-dem-pharaoh', 'k-dem-vizier', 'k-dem-yr29'],
      claims: ['c-dem-strike', 'c-dem-speech', 'c-dem-amennakht'],
    },
    {
      id: 's-dem-papyrus-later',
      title: 'The Turin Strike Papyrus: the weeks after',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Amennakht, scribe of the Tomb',
      date: 'Year 29 of Ramesses III, following weeks',
      place: 'Western Thebes',
      purpose: 'To continue the record.',
      provenance: 'Same papyrus, Museo Egizio, Turin (Cat. 1880).',
      translation: 'Paraphrase, after Edgerton (1951) and later studies.',
      text: 'The crew sat down again, now at the temple of Usermaatre-Setepenre (the Ramesseum). Officials came, heard them and had grain brought: the rations owed for an earlier month. Protests recurred during the year. The record ends without a final settlement.',
      probes: [
        { id: 'where', question: 'Why sit at the temple of Usermaatre-Setepenre?', answer: 'It was a great institution with storerooms and officials, a place where grain was held and decisions could be made. Protest went to where the grain was.', gives: ['k-dem-granaries'] },
        { id: 'partial', question: 'Was the problem solved?', answer: 'Payments came late and in part. The record shows a system that could pay but did not pay on time.' },
      ],
      claims: ['c-dem-later'],
    },
    {
      id: 's-dem-ration',
      title: 'Ration list for one month',
      kind: 'record',
      authenticity: 'composite',
      creator: 'A scribe of the Tomb (imagined)',
      date: 'A month in the reign of Ramesses III',
      place: 'Deir el-Medina',
      audience: 'The administration of the Tomb',
      purpose: 'To record grain owed and paid to each member of the crew.',
      provenance: 'Composite limestone flake for this exercise.',
      translation: 'Composite teaching document modelled on Deir el-Medina ration ostraca. Rates follow published averages; names are invented.',
      text: 'Grain of the month, measured by the scribe of the Tomb. Each foreman: emmer 5½ khar, barley 2 khar. The scribe: the same. Each workman: emmer 4 khar, barley 1½ khar. The doorkeeper and the young men: less. Received: [blank]. Owing: all.',
      probes: [
        { id: 'blank', question: 'What does the empty “received” line tell you?', answer: 'That the scribe recorded entitlement even when nothing arrived. The administration knew exactly what it owed.' },
        { id: 'who', question: 'Who is missing from the list?', answer: 'Wives, children, the service staff and the grinding-women. They ate from these rations, but they are not on the list.' },
      ],
      gives: ['k-dem-four-khar', 'k-dem-one-half', 'k-dem-five-half', 'k-dem-scribe', 'k-dem-foreman'],
      claims: ['c-dem-ration', 'c-dem-grinders', 'c-dem-fiction'],
    },
    {
      id: 's-dem-absence',
      title: 'Register of absences (O. BM EA 5634)',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'A scribe of the Tomb',
      date: 'Year 40 of Ramesses II, about a century earlier',
      place: 'Deir el-Medina',
      purpose: 'To record which workmen missed work, on which days, and why.',
      provenance: 'Limestone ostracon in the British Museum (EA 5634).',
      translation: 'Paraphrase of the ostracon’s published contents (British Museum description and secondary literature).',
      text: 'Name by name and day by day: absent, ill; absent, stung by a scorpion; absent, brewing beer; absent, embalming a relative; absent, his wife or daughter unwell.',
      probes: [
        { id: 'when', question: 'Does this document come from year 29?', answer: 'No: from year 40 of Ramesses II, about a century earlier. It shows how carefully the crew’s days were recorded, not what happened in year 29.', gives: ['k-dem-yr40', 'k-dem-r2'] },
        { id: 'rights', question: 'What does it show about the workmen’s status?', answer: 'Absence for illness, family duties or brewing was recorded, not punished: these were named men in recognised employment, not gang slaves.' },
      ],
      claims: ['c-dem-absence'],
    },
    {
      id: 's-dem-harris',
      title: 'Papyrus Harris I: gifts to the gods',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Scribes of the royal administration, in the name of Ramesses III',
      date: 'Issued at the accession of Ramesses IV, a few years after year 29',
      place: 'Thebes',
      audience: 'The gods, the new king and the temples',
      purpose: 'To list the late king’s endowments and to support his successor.',
      provenance: 'A papyrus over 40 m long, now in the British Museum (EA 9999).',
      translation: 'Paraphrase, after Breasted (1906) and Grandet (1994).',
      text: 'Long lists of what the king gave to the temples, above all to Amun of Thebes: fields, people, cattle, ships, grain and precious goods, followed by a retrospect of his reign.',
      probes: [
        { id: 'strike', question: 'Does it mention the workmen’s protest?', answer: 'No. A royal record of piety does not record failures. Its silence is evidence of its purpose, not of calm.' },
        { id: 'relevance', question: 'Why does a list of temple gifts matter here?', answer: 'Because the temples held much of the land and grain. Payments to state workmen depended on deliveries through institutions like these.' },
      ],
      claims: ['c-dem-harris'],
    },
    {
      id: 's-dem-medinet-habu',
      title: 'Medinet Habu: the king’s wars',
      kind: 'inscription',
      authenticity: 'authentic-paraphrase',
      creator: 'Royal artists and scribes of Ramesses III',
      date: 'Carved during his reign',
      place: 'Medinet Habu, western Thebes',
      audience: 'Gods, priests and visitors to the temple',
      purpose: 'To celebrate the king as victor.',
      provenance: 'Reliefs and texts in situ on the temple walls.',
      translation: 'Paraphrase, after Edgerton and Wilson (1936).',
      text: 'Scenes and texts of triumph: Libyans defeated in the king’s fifth and eleventh years, the Sea Peoples routed in his eighth, captives counted and presented to Amun.',
      probes: [
        { id: 'year', question: 'Do the walls show Libyans in western Thebes in year 29?', answer: 'No. The Libyan wars here are of years 5 and 11, and they are victories. Nothing on these walls puts raiders on the west bank in year 29.' },
        { id: 'genre', question: 'What kind of source is a temple wall?', answer: 'Royal propaganda in stone. Excellent for what the king wished to be seen to do; weak for what went wrong.' },
      ],
      gives: ['k-dem-r3'],
      claims: ['c-dem-mh'],
    },
    {
      id: 's-dem-journal-late',
      title: 'Necropolis journal extract: “idle because of the foreigners”',
      kind: 'record',
      authenticity: 'composite',
      creator: 'A scribe of the Tomb, in a later reign',
      date: 'Under Ramesses IX, decades after year 29',
      place: 'Western Thebes',
      audience: 'The administration of the Tomb',
      purpose: 'To record why the crew did not work.',
      provenance: 'The extract Vance photocopied from a sourcebook.',
      translation: 'Composite teaching document modelled on later Twentieth Dynasty journal entries that record the crew idle because of “foreigners”.',
      text: 'Regnal year [of Neferkare-Setepenre, Ramesses IX], winter, day 21: the crew idle. The foreigners have come down to the west bank. Day 22: the crew idle, likewise.',
      probes: [
        { id: 'king', question: 'Which king is named in the date?', answer: 'Neferkare-Setepenre: Ramesses IX, who reigned decades after Ramesses III. Vance quoted the words and dropped the date.', gives: ['k-dem-r9'] },
        { id: 'pattern', question: 'Is the problem real?', answer: 'Yes, for its own time. Such entries become common in the later Twentieth Dynasty. They describe a later crisis, not the shortfall of year 29.' },
      ],
      claims: ['c-dem-late-libyans', 'c-dem-fiction'],
    },
    {
      id: 's-dem-elephantine',
      title: 'The Elephantine indictment (P. Turin Cat. 1887)',
      kind: 'legal',
      authenticity: 'authentic-paraphrase',
      creator: 'Accusers of temple personnel at Elephantine',
      date: 'Covering the late reign of Ramesses III into that of Ramesses V',
      place: 'Elephantine, at the First Cataract, far upstream',
      audience: 'Royal and judicial authorities',
      purpose: 'To lay charges of misconduct.',
      provenance: 'Papyrus in the Museo Egizio, Turin (Cat. 1887).',
      translation: 'Paraphrase, after the discussion in Vernus (1993).',
      text: 'A list of charges against personnel of the temple of Khnum, among them that grain belonging to the temple was diverted, year after year, and never reached its stores.',
      probes: [
        { id: 'where', question: 'Is this evidence of theft at Thebes in year 29?', answer: 'No. It is from Elephantine, hundreds of kilometres away. It shows that grain could be diverted in this period; it does not show that it was here.' },
        { id: 'charges', question: 'What kind of document is an accusation?', answer: 'One side of a case. Charges are evidence that someone alleged wrongdoing, not proof that it happened as alleged.' },
      ],
      claims: ['c-dem-elephantine'],
    },
    {
      id: 's-dem-house',
      title: 'A workman’s house',
      kind: 'object',
      authenticity: 'object',
      creator: 'The villagers of Deir el-Medina',
      date: 'New Kingdom',
      place: 'Deir el-Medina',
      purpose: 'Home to a workman’s household.',
      provenance: 'Excavated houses, recorded since the early twentieth century.',
      text: 'One of about seventy houses inside the wall: a front room with a raised, painted brick platform, a second room, a kitchen area with an oven and a grinding place at the back, stairs to the roof.',
      probes: [
        { id: 'platform', question: 'What was the platform for?', answer: 'A study of these platforms argues they were house altars: household religion, kept in the front room.' },
        { id: 'stores', question: 'Could a family store a year’s grain here?', answer: 'There was some storage, but the village grew nothing and depended on deliveries. When the monthly grain stopped, households felt it within weeks.' },
      ],
      claims: ['c-dem-houses', 'c-dem-altars', 'c-dem-service'],
    },
    {
      id: 's-dem-letter',
      title: 'A letter from Tamaket to her brother',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Tamaket, lady of the house (imagined), written for her by a boy of the village',
      date: 'Year 29, winter',
      place: 'Deir el-Medina',
      audience: 'Her brother, a doorkeeper of the Tomb',
      purpose: 'To ask for help.',
      provenance: 'Composite limestone flake for this exercise.',
      translation: 'Composite teaching document modelled on letters from Deir el-Medina in which women ask relatives for grain, oil and clothing.',
      text: '“To my brother. Life, prosperity, health. Send me barley, even a little, by the water-carrier. The jars are empty to the bottom. I have given my good linen for grain at the riverbank. The children ask when the month will come. Do not forget me.”',
      probes: [
        { id: 'month', question: 'What does “when the month will come” mean?', answer: 'The monthly rations. A whole household’s life was set by a payment owed to the men.' },
        { id: 'linen', question: 'What did the household do while it waited?', answer: 'Sold what it had and leaned on kin. The letter shows the shortage reaching people the ration list never names.' },
      ],
      claims: ['c-dem-fiction'],
    },
    {
      id: 's-dem-guard-posts',
      title: 'Where were “the five walls”?',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Paul John Frandsen (1989); Andreas Dorn (2009)',
      date: '1989 and 2009',
      place: 'Journal of Egyptian Archaeology 75 and 95',
      purpose: 'To locate the guard posts named in the strike record.',
      provenance: 'Published articles, paraphrased.',
      text: 'The “five walls” were guard posts that closed off the royal necropolis. Scholars disagree about where they stood, but agree on their purpose: to separate the necropolis, and its workmen, from the rest of western Thebes.',
      probes: [
        { id: 'meaning', question: 'Why does the location matter to the protest?', answer: 'Because crossing the posts was the protest. Leaving the closed zone, as a body, made the crew’s grievance visible to the wider administration.' },
      ],
      claims: ['c-dem-guardposts'],
    },
    {
      id: 's-dem-vernus',
      title: 'A crisis of values',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Pascal Vernus',
      date: '1993',
      place: 'Affaires et scandales sous les Ramsès',
      purpose: 'To read the period’s scandals together.',
      provenance: 'Published book, paraphrased.',
      text: 'The later Ramesside period produced a cluster of scandals: tomb robberies, the workmen’s strikes, the crimes of the foreman Paneb, the indictment of a priest at Elephantine, and a conspiracy in the royal harem. Read together, they show an administration whose values and controls were fraying.',
      probes: [
        { id: 'risk', question: 'What is the danger of reading scandals together?', answer: 'That a pattern across decades is used to explain a single month. A climate makes theft more likely; it does not show theft in year 29.' },
      ],
      claims: ['c-dem-vernus', 'c-dem-elephantine'],
    },
    {
      id: 's-dem-haring',
      title: 'Temples as granaries',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'B. J. J. Haring',
      date: '1997',
      place: 'Divine Households',
      purpose: 'To study the economy of the royal memorial temples of western Thebes.',
      provenance: 'Published book, paraphrased.',
      text: 'The memorial temples of western Thebes, among them the Ramesseum and Medinet Habu, were great economic institutions: they held land, employed staff and stored grain in large magazines. They were part of how the state moved food.',
      probes: [
        { id: 'protest', question: 'How does this explain where the crew protested?', answer: 'The temples were where grain and officials were. Sitting down there put the crew’s claim before people who could pay it.' },
      ],
      claims: ['c-dem-haring', 'c-dem-admin'],
    },
  ],

  /* -------------------------------- clues ------------------------------- */
  clues: [
    { id: 'k-dem-four-khar', label: '4 khar', category: 'quantity' },
    { id: 'k-dem-one-half', label: '1½ khar', category: 'quantity' },
    { id: 'k-dem-five-half', label: '5½ khar', category: 'quantity' },
    { id: 'k-dem-scribe', label: 'the scribe of the Tomb', category: 'person' },
    { id: 'k-dem-foreman', label: 'the foreman', category: 'person' },
    { id: 'k-dem-pharaoh', label: 'Pharaoh', category: 'person' },
    { id: 'k-dem-vizier', label: 'the vizier', category: 'person' },
    { id: 'k-dem-r2', label: 'Ramesses II', category: 'person' },
    { id: 'k-dem-r3', label: 'Ramesses III', category: 'person' },
    { id: 'k-dem-r9', label: 'Ramesses IX', category: 'person' },
    { id: 'k-dem-yr29', label: 'year 29 of Ramesses III', category: 'time' },
    { id: 'k-dem-yr40', label: 'year 40 of Ramesses II', category: 'time' },
    { id: 'k-dem-granaries', label: 'great granaries', category: 'thing' },
    { id: 'k-dem-tombs', label: 'royal tombs', category: 'thing' },
  ],

  /* ------------------------------ characters ---------------------------- */
  characters: [
    {
      id: 'p-dem-scribe',
      name: 'Hori',
      role: 'Junior scribe of the Tomb',
      composite: true,
      look: { skin: '#a8724a', robe: '#f0ead8', trim: '#c8b080', hair: '#1a1410', hat: 'none', prop: 'scroll' },
      anchor: 'scribe-house',
      brief: 'Works under the senior scribe Amennakht; copies, counts, measures out grain when there is grain. The scribes keep the ration accounts, so when the grain fails they are the first suspected. Precise, anxious, quietly proud of the record. He knows only his own time: he has never heard of later kings and does not call this a “strike”. Withholds that a small delivery came earlier and had to be divided, until shown the ration list.',
      greeting: [
        { who: 'p-dem-scribe', text: 'Life, prosperity, health. If you are from the vizier, I have the accounts. If you are from the crew, I do not have the grain. Either way, sit.' },
      ],
      topics: [
        {
          id: 'record',
          label: 'What happened on day 10?',
          lines: [
            { who: 'p-dem-scribe', text: 'The crew passed the walls. All of them, together, saying “We are hungry.” They sat behind the temple of Menkheperre. My master Amennakht wrote down every word.' },
            { who: 'p-dem-scribe', text: 'Here is his roll. Read it carefully: the scribe’s office is mentioned only as the office that writes. We are not the ones who failed.' },
          ],
          gives: ['s-dem-strike-papyrus'],
        },
        {
          id: 'owed',
          label: 'What were the men owed?',
          lines: [
            { who: 'p-dem-scribe', text: 'Grain every month, measured by rank. I keep the lists. Owed, owed, owed. The lists are very full this winter.' },
          ],
          gives: ['s-dem-ration'],
        },
        {
          id: 'after',
          label: 'What happened next?',
          requires: ['b-dem-wage'],
          lines: [
            { who: 'p-dem-scribe', text: 'They went to the temple of Usermaatre-Setepenre and sat inside the precinct. Officials came. Some grain came: an old month’s, late. Then they sat again.' },
          ],
          gives: ['s-dem-papyrus-later'],
        },
      ],
      present: [
        {
          source: 's-dem-ration',
          lines: [
            { who: 'p-dem-scribe', text: '(lowering his voice) There was a small delivery before the month ended. Barely a quarter. We divided it by rank, as the rule says. The foremen got theirs. The young men got almost nothing. That is when the shouting began.' },
          ],
        },
        {
          source: 's-dem-journal-late',
          lines: [
            { who: 'p-dem-scribe', text: 'The hand is a Tomb scribe’s, the formula is ours. But this king’s name: Neferkare-Setepenre? I do not know him. Our Pharaoh is Usermaatre-Meryamun. Where did you get this?' },
          ],
        },
        {
          source: 's-dem-elephantine',
          lines: [
            { who: 'p-dem-scribe', text: 'Elephantine is a month’s sailing upstream. What priests do with Khnum’s grain there is not what scribes do with Pharaoh’s grain here. I measure what comes. Nothing came.' },
          ],
        },
      ],
      shrug: 'That is not in any of my lists.',
      barks: ['Owed, owed, owed.', 'Life, prosperity, health.'],
    },
    {
      id: 'p-dem-workman',
      name: 'Pashed',
      role: 'Stonecutter of the crew',
      composite: true,
      look: { skin: '#9a623a', robe: '#e8e0c8', trim: '#a08060', hair: '#1a1410', hat: 'none', prop: 'pick' },
      anchor: 'workman-bench',
      brief: 'Cuts stone in the royal tomb; strong opinions, bad knees, a big family. Walked past the walls with the crew and sat down behind the temple. Suspects the scribes and the officials, loudly, without proof. Proud of the crew’s discipline. Withholds that he joined the later sit-in at the temple of Usermaatre-Setepenre, until shown the later papyrus.',
      greeting: [
        { who: 'p-dem-workman', text: 'Sit, sit. Not there, that is Penne’s bit of bench. Have you come to write down how hungry we are? We are very hungry. Write that twice.' },
      ],
      topics: [
        {
          id: 'walls',
          label: 'Why cross the walls?',
          lines: [
            { who: 'p-dem-workman', text: 'Because inside the walls nobody sees us. We cut Pharaoh’s house of eternity and we sit behind walls. Outside, everybody sees us: priests, officials, the whole west bank.' },
            { who: 'minerva', text: 'Where those walls stood is debated; that crossing them mattered is not. The Archive holds two studies of the question.' },
          ],
          gives: ['s-dem-guard-posts'],
        },
        {
          id: 'blame',
          label: 'Whose fault is it?',
          lines: [
            { who: 'p-dem-workman', text: 'Somebody is eating our grain. The scribes say it never came. The officials say it was sent. Grain does not walk. Somebody is lying, and it is never the man with the pick.' },
            { who: 'minerva', text: 'A grievance is evidence of a grievance. Note what he knows, and what he suspects.' },
          ],
        },
      ],
      present: [
        {
          source: 's-dem-papyrus-later',
          lines: [
            { who: 'p-dem-workman', text: '(grinning) The sit-in at the great temple? I was there. You should have seen the officials’ faces. A crew sitting by a full storeroom makes officials remember what they owe.' },
          ],
        },
        {
          source: 's-dem-vance-chapter',
          lines: [
            { who: 'p-dem-workman', text: '“Libyans”? I have walked to the Place of Truth every week of my life and seen no Libyans on this bank this year. Do not let your clever friend give our hunger to foreigners.' },
          ],
        },
        {
          source: 's-dem-absence',
          lines: [
            { who: 'p-dem-workman', text: 'Of course they write down when a man is stung by a scorpion. They write down when a man sneezes. That is why we know exactly how much they owe us.' },
          ],
        },
      ],
      shrug: 'Can I eat it? No? Then I do not care.',
      barks: ['Write that twice.', 'Grain does not walk.'],
    },
    {
      id: 'p-dem-wife',
      name: 'Tamaket',
      role: 'Lady of the house, a workman’s wife',
      composite: true,
      look: { skin: '#a86e46', robe: '#f4eee0', trim: '#3a7a8a', hair: '#141010', hat: 'none', prop: 'basket' },
      anchor: 'workman-house',
      brief: 'Runs a household of five on one man’s ration; trades at the riverbank; keeps the house altar. Practical, sharp, funny when tired. Knows exactly what is in every jar, who owes whom among the neighbours, and that the grinding-woman has no other food. Withholds that she sold her good linen for grain, until shown the ration list.',
      greeting: [
        { who: 'p-dem-wife', text: 'Shoes off, I swept today. Not that there is anything to drop crumbs from.' },
      ],
      topics: [
        {
          id: 'house',
          label: 'How does a household manage?',
          lines: [
            { who: 'p-dem-wife', text: 'In a good month: bread, beer, onions, fish from the service men. In a bad month: you borrow from your sister, and your sister borrows from her neighbour, and soon the whole street is lending the same sack.' },
            { who: 'p-dem-wife', text: 'I had the boy write to my brother. Read it, if you like. It is not elegant. Hunger is not elegant.' },
          ],
          gives: ['s-dem-letter'],
        },
        {
          id: 'altar',
          label: 'What is the painted platform?',
          lines: [
            { who: 'p-dem-wife', text: 'Where we leave a little bread for the gods of the house and ask them to keep the children safe. This month the gods are getting crumbs, like the rest of us.' },
          ],
        },
      ],
      present: [
        {
          source: 's-dem-ration',
          lines: [
            { who: 'p-dem-wife', text: 'Four khar of emmer. Owed. Can you bake “owed”? I sold my good linen at the riverbank for grain. Do not tell my husband; he thinks I am very clever with flour.' },
          ],
        },
        {
          source: 's-dem-strike-papyrus',
          lines: [
            { who: 'p-dem-wife', text: 'They wrote what the men said. Nobody wrote what we said. We said it louder.' },
          ],
        },
      ],
      shrug: 'That will not fill a jar.',
      barks: ['Shoes off.'],
    },
    {
      id: 'p-dem-grinder',
      name: 'Iset',
      role: 'Grinding-woman assigned by the administration',
      composite: true,
      look: { skin: '#7a4a2a', robe: '#d8d0b8', trim: '#8a7a5a', hair: '#141010', hat: 'wrap', prop: 'none' },
      anchor: 'grinding-room',
      brief: 'A dependent labourer, assigned by the administration to grind grain for workmen’s households in turn; not free to leave; fed from the households she serves. When no grain comes, she has no work and little food, and no one writes her name. Hears every argument in every kitchen. Withholds that Tamaket gave her the last of the flour, until the player hears the households’ side.',
      greeting: [
        { who: 'p-dem-grinder', text: 'There is nothing to grind. Sit if you want. I am sitting too.' },
      ],
      topics: [
        {
          id: 'work',
          label: 'Whose house do you work in?',
          lines: [
            { who: 'p-dem-grinder', text: 'Whichever house the scribe says, this day this house, that day that house. I grind their grain, they feed me. No grain, no grinding. No grinding, no bread for me.' },
            { who: 'minerva', text: 'Women like Iset appear in the records as an allocation, a number of days. Whether they were servants or enslaved is debated. The ration lists never give their names.' },
          ],
        },
        {
          id: 'hears',
          label: 'What do you hear in the kitchens?',
          requires: ['b-dem-wage'],
          lines: [
            { who: 'p-dem-grinder', text: 'The wives say the scribes. The scribes’ wives say the officials. Everyone says “up there”. Nobody says they have seen a thief.' },
          ],
        },
      ],
      present: [
        {
          source: 's-dem-letter',
          lines: [
            { who: 'p-dem-grinder', text: '(quietly) She gave me the last of her flour. Her own children were watching. Put that in your record, scribe-from-nowhere.' },
          ],
        },
        {
          source: 's-dem-ration',
          lines: [
            { who: 'p-dem-grinder', text: 'Foremen, scribe, workmen, doorkeeper. You see my name there? No. I eat from those numbers all the same.' },
          ],
        },
      ],
      shrug: 'I do not know about that. Nobody tells me things.',
    },
    {
      id: 'p-dem-water',
      name: 'Nakhy',
      role: 'Water-carrier of the service staff',
      composite: true,
      look: { skin: '#8a5a34', robe: '#c8b890', trim: '#6a5a3a', hair: '#2a2018', hat: 'cap', prop: 'staff' },
      anchor: 'water-point',
      brief: 'One of the service men who supply the village; brings water by donkey from the cultivation every morning; paid, like the crew, from the Tomb’s stores, and also unpaid this month. Sees the whole west bank: temple storerooms, boats, officials. Knows rumour from fact and says which is which. Withholds that he has been selling some water elsewhere to feed his own family.',
      greeting: [
        { who: 'p-dem-water', text: 'Water I have. The donkey has opinions. Grain, nobody has. Or so they tell us.' },
      ],
      topics: [
        {
          id: 'granaries',
          label: 'Is there grain on the west bank?',
          lines: [
            { who: 'p-dem-water', text: 'I pass the storerooms of the great temples every day. Sealed doors, guards with full bellies. Is there grain inside? The guards are not thin.' },
          ],
          gives: ['k-dem-granaries'],
        },
        {
          id: 'up',
          label: 'What do people say about the vizier?',
          requires: ['b-dem-granary'],
          lines: [
            { who: 'p-dem-water', text: 'That he is far away, that letters go north and wait. That is talk at the riverbank, mind. Talk is free. Grain is not.' },
            { who: 'minerva', text: 'Rumour, labelled as rumour. What happened in the vizier’s office, no surviving source tells us.' },
          ],
        },
      ],
      present: [
        {
          source: 's-dem-papyrus-later',
          lines: [
            { who: 'p-dem-water', text: 'They sat in the temple precinct and grain came out. So the grain was there. It just did not walk to the village by itself.' },
          ],
        },
        {
          source: 's-dem-letter',
          lines: [
            { who: 'p-dem-water', text: 'I carried that one. Her brother sent half a sack back with me. Half. Brothers.' },
          ],
        },
      ],
      shrug: 'Water, yes. That, no.',
      barks: ['The donkey has opinions.'],
    },
    {
      id: 'p-dem-official',
      name: 'Amenmose',
      role: 'Deputy at the office of the mayor of western Thebes',
      composite: true,
      look: { skin: '#b07a50', robe: '#faf6ea', trim: '#c8a040', hair: '#1a1410', hat: 'none', prop: 'staff' },
      anchor: 'mayor-office',
      brief: 'A middle-ranking official who receives petitions; insists the orders were sent; blames the treasury, the boats, the season. Wants the crew back at work and no blame on his office. Knows the temples hold great stores and that Pharaoh’s gifts to Amun are immense. Withholds that his office was told to wait for instructions from the north, until shown the strikers’ words.',
      greeting: [
        { who: 'p-dem-official', text: 'If this is about the crew: the matter is in hand. It has been in hand for some weeks. Hands are very busy at this time of year.' },
      ],
      topics: [
        {
          id: 'orders',
          label: 'Why has the grain not come?',
          lines: [
            { who: 'p-dem-official', text: 'The orders were sent. Grain must be released, loaded, carried. The treasury, the temples, the boats. Many hands. Not mine, you understand.' },
          ],
        },
        {
          id: 'temples',
          label: 'Do the temples have grain?',
          lines: [
            { who: 'p-dem-official', text: 'Our lord Usermaatre-Meryamun has given Amun fields beyond counting. The temples are rich. Rich is not the same as releasing. Releasing needs a word from above.' },
          ],
          gives: ['k-dem-tombs'],
        },
      ],
      present: [
        {
          source: 's-dem-strike-papyrus',
          lines: [
            { who: 'p-dem-official', text: '“Write to Pharaoh and to the vizier.” (a sigh) We did. My office was told to wait for instructions from the north. We waited. The crew did not.' },
          ],
        },
        {
          source: 's-dem-elephantine',
          lines: [
            { who: 'p-dem-official', text: 'Upstream scandals are upstream. My accounts are in order. Examine them if you like. Bring a lamp; there are many.' },
          ],
        },
      ],
      shrug: 'That is not a matter for this office.',
      barks: ['The matter is in hand.'],
    },
    {
      id: 'p-dem-boy',
      name: 'Kenna',
      role: 'Apprentice draughtsman, about twelve',
      composite: true,
      look: { skin: '#9a6a42', robe: '#f0ead8', trim: '#a83a2a', hair: '#141010', hat: 'none', prop: 'brush' },
      anchor: 'apprentice-step',
      brief: 'A workman’s son learning to draw and write on limestone flakes; hopes to join the crew as a draughtsman. Curious, cheeky, observant; draws everyone, including officials as cats. Wrote Tamaket’s letter for her. Knows what the grown-ups say when they think children are not listening. Withholds his cartoon of the deputy until shown the deputy’s own excuses.',
      greeting: [
        { who: 'p-dem-boy', text: 'Hold still. No, the other side. You have an interesting nose for a scribe.' },
      ],
      topics: [
        {
          id: 'flakes',
          label: 'What are you drawing on?',
          lines: [
            { who: 'p-dem-boy', text: 'Bits of the hill. When the crew cuts a tomb, the bits come home. You can write on them, draw on them, throw them away. There is a whole slope of them outside the wall.' },
          ],
        },
        {
          id: 'grownups',
          label: 'What do the grown-ups say?',
          lines: [
            { who: 'p-dem-boy', text: 'Father says the scribes. Mother says Father should not say the scribes so loudly because her brother is a doorkeeper. The foremen say wait. Nobody says Libyans. Who are Libyans?' },
          ],
        },
      ],
      present: [
        {
          source: 's-dem-letter',
          lines: [
            { who: 'p-dem-boy', text: 'I wrote that! She told me what to say and I made the signs. I put in “to the bottom” myself. Good, yes?' },
          ],
        },
        {
          source: 's-dem-medinet-habu',
          lines: [
            { who: 'p-dem-boy', text: 'The big temple pictures! Pharaoh hitting everyone. Father says those were long ago, when he was my age. Pharaoh is old now.' },
          ],
        },
      ],
      shrug: 'Can I draw it? No? Then I am busy.',
    },
  ],

  /* ------------------------------- hotspots ----------------------------- */
  hotspots: [
    {
      anchor: 'village-gate',
      label: 'The village gate',
      lines: [
        { who: 'narrator', text: 'One street, seventy-odd doors, a smell of dust and old smoke. Nobody is grinding. Nobody is baking. Everybody is talking.' },
      ],
    },
    {
      anchor: 'canon-lectern',
      label: 'Vance’s Canon chapter',
      lines: [
        { who: 'narrator', text: 'Tavernier’s red ribbon marks chapter three. In the margin, in Tavernier’s elegant hand: “Source?”' },
      ],
      gives: ['s-dem-vance-chapter'],
    },
    {
      anchor: 'vance-desk',
      label: 'Vance, under the wall',
      lines: [
        { who: 'vance', text: 'Here’s my photocopy: “the crew idle because of the foreigners”. Found it in a sourcebook, in the chapter on strikes. Cause, effect, done.' },
        { who: 'vance', text: 'Take it, check it. I’ve got two more chapters to draft before lunch.' },
      ],
      gives: ['s-dem-journal-late'],
    },
    {
      anchor: 'storage-jars',
      label: 'Empty grain jars',
      lines: [
        { who: 'narrator', text: 'Tall jars, lids leaning against the wall. You can see the bottoms. Someone has scraped the last of the grain into a neat little heap.' },
      ],
      gives: ['s-dem-house'],
    },
    {
      anchor: 'ostraca-dump',
      label: 'The slope of written flakes',
      lines: [
        { who: 'narrator', text: 'Thousands of limestone flakes: accounts, letters, school exercises, a cat herding geese. A village that wrote everything down, and threw it out here.' },
        { who: 'sato', text: '(over the link) Rubbish heaps are the most honest archives there are. Nobody edits what they throw away.' },
      ],
      gives: ['s-dem-absence'],
    },
    {
      anchor: 'tomb-path',
      label: 'The path to the Valley of the Kings',
      lines: [
        { who: 'narrator', text: 'Stone huts on the saddle where the crew slept during the working week. Empty now. The tools are still in the tomb.' },
      ],
    },
    {
      anchor: 'guard-post',
      label: 'A guard post: one of the five walls',
      requires: ['b-dem-wage'],
      lines: [
        { who: 'narrator', text: 'A low wall and a sentry’s shelter across the path. The crew walked past it together, which they were never supposed to do.' },
      ],
    },
    {
      anchor: 'thutmose-temple',
      label: 'Behind the temple of Menkheperre',
      requires: ['b-dem-wage'],
      lines: [
        { who: 'narrator', text: 'A strip of shade behind a temple wall. Footprints, a broken water jar, a scatter of date stones. The crew sat here.' },
      ],
    },
    {
      anchor: 'ramesseum-granary',
      label: 'Storerooms of the Ramesseum',
      requires: ['b-dem-wage'],
      lines: [
        { who: 'narrator', text: 'Long vaulted magazines of mud brick, doors sealed with clay stamped by officials. Whatever is inside is spoken for, by somebody.' },
      ],
      gives: ['s-dem-haring'],
    },
    {
      anchor: 'medinet-habu',
      label: 'The gate of Medinet Habu',
      lines: [
        { who: 'narrator', text: 'A giant king smites enemies in stone: Libyans with sidelocks, Sea Peoples in feathered caps. Every scene is a victory.' },
      ],
      gives: ['s-dem-medinet-habu'],
    },
    {
      anchor: 'archive-case',
      label: 'Papyrus Harris I (facsimile)',
      requires: ['b-dem-flaw'],
      lines: [
        { who: 'vance', text: '(arriving, out of breath) Ramesses IX. Decades too late. The sourcebook printed the entry under a heading about strikes; I checked the words and never checked the date. A beginner’s mistake, and I made it.' },
        { who: 'vance', text: 'Thank you. Truly. I’d rather you found it than the reviewers. Tell Tavernier I’m rewriting, and that I owe you a coffee and a footnote.' },
        { who: 'tavernier', text: 'Handsomely said. Now, reader: the great Harris papyrus, a dead king’s gifts to the gods, published by his successor. Read it for where the wealth of the reign went, not for what went wrong.' },
      ],
      gives: ['s-dem-harris', 's-dem-vernus', 's-dem-elephantine'],
    },
    {
      anchor: 'lantern-niche',
      label: 'Halvorsen’s Atlas page',
      lines: [
        { who: 'narrator', text: 'Halvorsen drew the village as a chain of arrows: fields, temples, granaries, boats, scribes, jars. One arrow, between the vizier and the granaries, she left blank.' },
        { who: 'halvorsen', text: '(margin) The scribe tells us what reached the village. Nobody tells us what left the granary.' },
      ],
    },
  ],

  /* ------------------------------ hypotheses ---------------------------- */
  hypotheses: [
    { id: 'h-dem-libyans', statement: 'Libyan raiders cut off the crew’s grain in year 29.', heldBy: 'Vance’s Canon draft' },
    { id: 'h-dem-famine', statement: 'Egypt had run out of grain: there was nothing to give.' },
    { id: 'h-dem-slaves', statement: 'The workmen were slaves rising against Pharaoh.' },
    { id: 'h-dem-corruption', statement: 'Officials or scribes stole the crew’s grain.', heldBy: 'Pashed, and many in the village' },
    { id: 'h-dem-system', statement: 'The supply chain from state and temple granaries stalled, under a strained administration late in a long reign.' },
  ],

  /* ------------------------------ relations ----------------------------- */
  relations: [
    { a: 's-dem-vance-chapter', b: 'h-dem-libyans', type: 'supports', why: 'Vance’s causal story rests on Libyans cutting the supply.' },
    { a: 's-dem-journal-late', b: 's-dem-vance-chapter', type: 'contradicts', why: 'The “idle because of the foreigners” entry carries the name of Ramesses IX, decades after year 29.' },
    { a: 's-dem-medinet-habu', b: 'h-dem-libyans', type: 'undermines', why: 'The reign’s Libyan wars are dated to years 5 and 11 and claimed as victories; nothing puts raiders on the west bank in year 29.' },
    { a: 's-dem-medinet-habu', b: 's-dem-vance-chapter', type: 'explains', why: 'Why Libyans came so easily to mind: the reign’s monuments are full of them.' },
    { a: 's-dem-strike-papyrus', b: 'h-dem-slaves', type: 'undermines', why: 'They petition through their scribe, call Pharaoh “our good lord” and claim provisions they are owed: workmen pressing a claim, not slaves in revolt.' },
    { a: 's-dem-ration', b: 'h-dem-slaves', type: 'undermines', why: 'Named men paid fixed monthly grain by rank: a salaried crew.' },
    { a: 's-dem-absence', b: 'h-dem-slaves', type: 'undermines', why: 'Absences for illness, family duties and brewing were recorded, not punished.' },
    { a: 's-dem-ration', b: 's-dem-strike-papyrus', type: 'explains', why: 'Why the crew counted days: rations were fixed and due monthly.' },
    { a: 's-dem-strike-papyrus', b: 'h-dem-system', type: 'supports', why: 'The workmen ask for Pharaoh and the vizier to be told: they locate the failure up the chain.' },
    { a: 's-dem-papyrus-later', b: 'h-dem-famine', type: 'undermines', why: 'Once officials acted, grain was found and paid: there was grain, elsewhere.' },
    { a: 's-dem-papyrus-later', b: 'h-dem-system', type: 'supports', why: 'Payments arrived late, in part, after protest: a system that could pay but did not pay on time.' },
    { a: 's-dem-haring', b: 's-dem-papyrus-later', type: 'explains', why: 'Memorial temples held great granaries and officials, which is why the crew sat there and why grain could come from there.' },
    { a: 's-dem-harris', b: 'h-dem-system', type: 'supports', why: 'The reign’s wealth flowed into temple estates; paying state workmen depended on deliveries through these institutions.' },
    { a: 's-dem-elephantine', b: 'h-dem-corruption', type: 'supports', why: 'In the same reign, temple grain at Elephantine was allegedly diverted for years: theft of grain was possible.' },
    { a: 's-dem-vernus', b: 's-dem-elephantine', type: 'explains', why: 'Vernus reads the Elephantine affair as part of a wider crisis of values and controls.' },
    { a: 's-dem-letter', b: 's-dem-strike-papyrus', type: 'corroborates', why: 'A household’s view of the same shortage: empty jars, linen sold, kin asked for help.' },
    { a: 's-dem-house', b: 's-dem-letter', type: 'explains', why: 'A village that grew nothing, in small houses, depended on monthly deliveries; weeks without grain reached every kitchen.' },
    { a: 's-dem-guard-posts', b: 's-dem-strike-papyrus', type: 'explains', why: 'Crossing the guard posts that closed off the necropolis was itself the act of protest.' },
  ],

  /* ---------------------------- breakthroughs --------------------------- */
  breakthroughs: [
    {
      id: 'b-dem-wage',
      title: 'Wages, not tribute',
      text: 'The crew were salaried state workmen, owed fixed monthly grain by rank and recorded name by name. Their protest was a claim for wages owed, made through the proper channels and then past them.',
      when: ['d-dem-ration', 's-dem-ration|h-dem-slaves|undermines'],
      resolves: ['region-village'],
    },
    {
      id: 'b-dem-flaw',
      title: 'The wrong king',
      text: 'Vance’s key entry names Ramesses IX. Libyan disruption is real, but it belongs to a later crisis. A quotation without its date is not evidence for a particular year.',
      when: ['d-dem-regnal', 's-dem-journal-late|s-dem-vance-chapter|contradicts'],
      resolves: ['region-guard-posts'],
    },
    {
      id: 'b-dem-granary',
      title: 'Grain, elsewhere',
      text: 'When officials acted, grain came from great institutional stores. The shortage was in delivery to the village, not in Egypt’s granaries.',
      when: ['s-dem-papyrus-later|h-dem-famine|undermines', 's-dem-haring|s-dem-papyrus-later|explains'],
      resolves: ['region-ramesseum'],
    },
    {
      id: 'b-dem-chain',
      title: 'The chain above them',
      text: 'The workmen appealed up a chain: scribe, officials, vizier, Pharaoh; grain sat in temple stores fed by royal endowments. The failure lay somewhere along that chain. Which link failed, and whether anyone stole, the sources cannot say.',
      when: ['d-dem-chain', 's-dem-harris|h-dem-system|supports'],
      resolves: ['region-medinet-habu'],
    },
    {
      id: 'b-dem-voices',
      title: 'Who went hungry first',
      text: 'The ration list names the men. The letter, the empty jars and the grinding-woman show who else ate from those rations: wives, children, servants, and the service men who supplied the village.',
      when: ['s-dem-letter|s-dem-strike-papyrus|corroborates', 's-dem-house|s-dem-letter|explains'],
      resolves: ['region-riverbank'],
    },
  ],

  /* ----------------------------- deductions ----------------------------- */
  deductions: [
    {
      id: 'd-dem-ration',
      title: 'What was owed',
      template: 'Each workman was owed {0} of emmer and {1} of barley each month, recorded by {2}.',
      blanks: [
        { accept: ['k-dem-four-khar'], category: 'quantity' },
        { accept: ['k-dem-one-half'], category: 'quantity' },
        { accept: ['k-dem-scribe'], category: 'person' },
      ],
      requires: ['s-dem-ration'],
      solved: 'A fixed, recorded entitlement. That is what turns hunger into a grievance: they knew what they were owed, and so did the state.',
    },
    {
      id: 'd-dem-regnal',
      title: 'Check the date',
      template: 'The “idle because of the foreigners” entry names {0} as king, not {1}, so it cannot explain the shortfall of {2}.',
      blanks: [
        { accept: ['k-dem-r9'], category: 'person' },
        { accept: ['k-dem-r3'], category: 'person' },
        { accept: ['k-dem-yr29'], category: 'time' },
      ],
      requires: ['s-dem-journal-late', 's-dem-strike-papyrus'],
      solved: 'Egyptian documents are dated by regnal years of a named king. Drop the name and a decades-later crisis can masquerade as a cause.',
    },
    {
      id: 'd-dem-chain',
      title: 'Up the chain',
      template: 'The crew asked that word be sent to {0} and to {1}, and took their protest to temples with {2}.',
      blanks: [
        { accept: ['k-dem-pharaoh'], category: 'person' },
        { accept: ['k-dem-vizier'], category: 'person' },
        { accept: ['k-dem-granaries'], category: 'thing' },
      ],
      requires: ['s-dem-papyrus-later'],
      solved: 'The workmen themselves mapped the chain of responsibility, and walked to where the grain was held.',
    },
  ],

  /* ----------------------------- judgements ----------------------------- */
  judgements: [
    { id: 'j-dem-arrears', statement: 'The crew’s grain rations were seriously in arrears in year 29.', accept: ['established'], why: 'The scribe’s day-by-day record, the workmen’s own words and the later partial payments agree.' },
    { id: 'j-dem-partial', statement: 'The protests won at least partial payment.', accept: ['strong'], why: 'The record shows officials hearing the crew and grain being delivered for an earlier month, though not a final settlement.' },
    { id: 'j-dem-famine', statement: 'Egypt as a whole had run out of grain in year 29.', accept: ['unsupported'], why: 'Grain was found and paid when officials acted, and the temples were richly endowed.' },
    { id: 'j-dem-libyans', statement: 'Libyan raids caused the year 29 shortfall.', accept: ['unsupported'], why: 'The evidence for Libyans disrupting work comes from later reigns.' },
    { id: 'j-dem-corruption', statement: 'Officials embezzled the crew’s grain.', accept: ['uncertain'], why: 'Diversion of grain is documented elsewhere in this period, and the villagers suspected it, but no source shows it at Thebes in year 29.' },
    { id: 'j-dem-strain', statement: 'Strain in the administration above the village contributed to the shortfall.', accept: ['plausible', 'strong'], why: 'Late, partial payments from well-stocked institutions point to a failing chain of delivery; which link failed is not recorded.' },
    { id: 'j-dem-first', statement: 'This was the first strike in history.', accept: ['uncertain'], why: 'It is the earliest well-recorded one we have. Whether earlier ones happened and went unrecorded, we cannot know.' },
  ],

  /* ------------------------------- seminar ------------------------------ */
  seminar: {
    id: 'sem-dem',
    title: 'Why did the grain fail?',
    question: 'What best explains the failure of the tomb-builders’ rations in year 29 of Ramesses III?',
    briefing: [
      'The crew were owed fixed monthly grain. In year 29 it did not come; they crossed the guard posts, sat down at temples and were paid late and in part.',
      'Our main witness is the village’s own scribe. The reign’s monuments celebrate victories; a later papyrus lists its gifts to the gods; a scandal upstream shows grain could be diverted.',
      'Choose an explanation and defend it. Your colleague Mr Vance has already changed his.',
    ],
    positions: [
      { id: 'pos-dem-libyans', text: 'Libyan raids cut the supply.', defensible: false, note: 'The evidence for Libyan disruption belongs to later reigns.' },
      { id: 'pos-dem-corrupt', text: 'Corrupt officials stole the grain.', defensible: false, note: 'Possible, but nothing in the year 29 record shows it; as a sole cause it outruns the evidence.' },
      { id: 'pos-dem-system', text: 'The supply chain above the village stalled: deliveries due from state and temple granaries came late, under a strained administration.', defensible: true, note: 'The best-supported explanation, if you keep it specific.' },
      { id: 'pos-dem-mixed', text: 'A stalled supply chain is the best-supported cause; local mismanagement may have made it worse; and our main witness belongs to the office that kept the accounts.', defensible: true, note: 'Calibrated, and alert to the source’s position.' },
    ],
    rounds: [
      {
        by: 'tavernier',
        objection: 'You blame “the system”. Name its parts. Who was responsible for paying these men?',
        responses: [
          { move: 'clarify', text: 'The vizier oversaw the necropolis; royal and temple stores held the grain; the Tomb’s scribes recorded it. The crew appealed up that chain.', quality: 2, reply: 'Precisely. An institution is a set of offices with duties. Now your explanation can be tested link by link.' },
          { move: 'restate', text: 'The responsible party was simply the state: one Pharaoh, one treasury, one order, so naming the lesser offices only scatters the blame for it.', quality: 0, reply: 'Pharaoh did not measure grain. The offices between him and the village are the explanation; without them “the state” is a fog.' },
          { move: 'concede', text: 'We cannot name them: the offices above the village left few records of their own, so any list of who was responsible for paying is guesswork.', quality: 1, reply: 'Less obscure than you think. The village documents its superiors rather well.' },
        ],
      },
      {
        by: 'okafor',
        objection: 'Follow the grain. Was there grain in Egypt that winter?',
        responses: [
          { move: 'evidence', text: 'Yes. When officials acted, grain came from institutional stores, and the temples were richly endowed. Nothing shows a general famine.', quality: 2, reply: 'Good. Scarcity at the end of a chain is not scarcity at its source.' },
          { move: 'concede', text: 'We cannot know: the village record shows only what reached the village, so whether Egypt had grain that winter is beyond the evidence.', quality: 1, reply: 'We know some was found as soon as people pushed. Use that.' },
          { move: 'restate', text: 'The workmen were hungry and the jars were empty, so there was plainly no grain to give that winter, on the west bank or anywhere else.', quality: 0, reply: 'Hungry people are evidence of grain that did not reach them, not of grain that did not exist.' },
        ],
      },
      {
        by: 'wren',
        evidence: 's-dem-elephantine',
        objection: 'In this very reign, temple grain at Elephantine was allegedly diverted for years. Why rule out theft at Thebes?',
        responses: [
          { move: 'qualify', text: 'I do not rule it out: it is possible and suspected, but undocumented here. And my main witness is a scribe whose office handled the grain.', quality: 2, reply: 'Good: you kept the possibility open, gave it its proper weight, and noticed who is speaking.', revise: 'pos-dem-mixed' },
          { move: 'dismiss', text: 'Elephantine lies hundreds of kilometres upstream, under quite different officials, so a scandal there probably tells us little about Thebes.', quality: 0, reply: 'Far away, yes. Irrelevant, no: it shows what this administration could do.' },
          { move: 'counterexample', text: 'The scribe’s record says plainly that nothing came, and it is our fullest source, so theft at Thebes in year 29 can safely be ruled out.', quality: 1, reply: 'The scribe would say that. Notice that you are trusting an interested party.' },
        ],
      },
      {
        by: 'sato',
        objection: 'Everything you have is text. What does the ground add?',
        responses: [
          { move: 'evidence', text: 'A walled village in a dry valley, no fields, water carried in: built to be supplied. A late delivery meant crisis within weeks.', quality: 2, reply: 'Yes. The site explains the vulnerability; the papyrus explains the event.' },
          { move: 'dismiss', text: 'Houses and rubbish heaps record daily routine over centuries, so they cannot speak to a single month’s protest in the twenty-ninth year.', quality: 0, reply: 'It can explain why people with no fields count the days.' },
          { move: 'concede', text: 'Very little: the village is famous for its writing, and the papyrus already tells us everything that the houses and rubbish could add.', quality: 1, reply: 'You gave up the houses too easily.' },
        ],
      },
      {
        by: 'vance',
        objection: 'All right, I owe you one. But “a strained chain” sounds like a non-answer. Can you do better than “somewhere up there”?',
        responses: [
          { move: 'distinguish', text: 'I can name each link and what the sources show of it. I cannot say which one broke. Saying exactly what is unknown is an answer.', quality: 2, reply: 'Hm. It is. It’s a less fun answer than Libyans, and it has the advantage of being true.' },
          { move: 'concede', text: 'You are right that it is a non-answer: the Canon needs a cause, so we should choose the likeliest link in the chain and name it plainly.', quality: 1, reply: 'Don’t give in to me. You did the work.' },
          { move: 'restate', text: 'It is an answer: the system failed, the crew went hungry, and that is all the record needs to say about it.', quality: 0, reply: 'That is a summary of the problem, not an explanation of it. Say more.' },
        ],
      },
    ],
    synthesis: [
      'Sourcing: you checked dates and asked who wrote, for whom, and why.',
      'Causation: you separated a fragile chain of supply from a single villain.',
      'Calibration: you held corruption open as uncertain instead of proving or dismissing it.',
    ],
    scholars: [
      { name: 'William F. Edgerton', work: 'The Strikes in Ramses III’s Twenty-Ninth Year', year: 1951, position: 'Translated and studied the year 29 records of the crew’s protests.' },
      { name: 'Jaroslav Černý', work: 'A Community of Workmen at Thebes in the Ramesside Period', year: 1973, position: 'The foundational study of the crew’s organisation, wages and administration.' },
      { name: 'Jac. J. Janssen', work: 'Background information on the strikes of year 29 of Ramesses III', year: 1979, position: 'Set the strikes against the documented supply of the crew.' },
      { name: 'Paul John Frandsen', work: 'A Word for “Causeway” and the Location of “The Five Walls”', year: 1989, position: 'Re-examined where the guard posts crossed in the protest stood.' },
      { name: 'Pascal Vernus', work: 'Affaires et scandales sous les Ramsès', year: 1993, position: 'Read the period’s scandals and protests as signs of a crisis of values and administration.' },
      { name: 'B. J. J. Haring', work: 'Divine Households', year: 1997, position: 'The memorial temples of western Thebes were major economic institutions with granaries.' },
      { name: 'Sven Häggman', work: 'Directing Deir el-Medina: The External Administration of the Necropolis', year: 2002, position: 'Studied the officials who ran the necropolis from outside the village.' },
    ],
  },

  /* ------------------------------- transfer ----------------------------- */
  transfer: {
    id: 't-dem',
    title: 'A letter about grain',
    source: {
      id: 's-dem-x-letter',
      title: 'A scribe of the necropolis writes to his son',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'A necropolis scribe (imagined)',
      date: 'Late in the Twentieth Dynasty, decades after year 29',
      place: 'Upper Egypt, sent to western Thebes',
      audience: 'His son, a scribe at home',
      purpose: 'To give instructions.',
      provenance: 'Composite letter for this exercise.',
      translation: 'Composite teaching document modelled on the Late Ramesside Letters (reign of Ramesses XI).',
      text: '“Do not neglect the grain. Go to the farmers of the district and collect what is owed to the crew’s rations before it is sold elsewhere. Write to me how much you obtain. Look after the children and the household. Do not let the crew go hungry.”',
      probes: [
        { id: 'who', question: 'Who is gathering the grain here?', answer: 'The necropolis scribes themselves, travelling to collect it. That is a different system from year 29, when grain was expected to arrive from above.' },
        { id: 'date', question: 'How would you date a real letter like this?', answer: 'By its correspondents and the events it mentions, compared with other letters in the same group.' },
      ],
      claims: ['c-dem-lrl', 'c-dem-fiction'],
    },
    judgements: [
      { id: 'tj-dem-role', statement: 'The writer was responsible for gathering grain for the crew.', accept: ['strong'], why: 'He gives instructions to collect what is owed to the crew’s rations and report the amount.' },
      { id: 'tj-dem-empty', statement: 'The letter shows that the state granaries were empty.', accept: ['unsupported'], why: 'It shows grain being collected from farmers. It says nothing about the granaries.' },
      { id: 'tj-dem-local', statement: 'By this time, feeding the crew depended on officials collecting grain locally.', accept: ['plausible'], why: 'One letter suggests it; a pattern across many letters would be needed to call it strong.' },
    ],
    nextStep: [
      { text: 'Find other letters between the same correspondents and date this one by the names and events they share.', best: true, feedback: 'Yes. Letters are dated by their network; one letter is a moment, a correspondence is a story.' },
      { text: 'Assume it dates to year 29, since it concerns the crew’s grain and year 29 is the best-documented shortage.', best: false, feedback: 'That is Vance’s mistake again: same subject, different decade.' },
      { text: 'Treat the son’s reply, if it is found, as more reliable, since he was at home and saw the village directly.', best: false, feedback: 'Every letter has a writer with interests. Weigh both sides.' },
      { text: 'Count how often “grain” and “rations” appear, and use the count to measure how severe the shortage had become.', best: false, feedback: 'Word counts in one letter measure the writer’s worries, not the size of a shortage.' },
    ],
  },

  /* ------------------------------- epilogue ----------------------------- */
  epilogue: [
    { who: 'narrator', text: 'The west bank fills with colour: the village, the guard posts, the temple storerooms. The vizier’s office in the north stays a sketch.' },
    { who: 'tavernier', text: 'A sourcing flaw, found and documented. Mr Vance has withdrawn the chapter and taken it with more grace than most professors I know. So have I, now and then.' },
    { who: 'vance', text: 'Rewritten. “The supply chain failed; we can name its links but not the one that broke.” Less cinematic. I put your name in the footnote.' },
    { who: 'provost', text: 'Good work, both of you. Reader, I would like a word next time. The Council has reached a decision about the Canon, and it concerns contested reconstructions like this one.' },
    { who: 'tavernier', text: 'Next, a capital in China and a famous fire. Pack your scepticism; you will need it for a chronicler you will also need to trust.' },
  ],

  apparatus: {
    established: [
      'In year 29 of Ramesses III the necropolis workmen, their rations in arrears, crossed the guard posts and sat down at temples on the west bank.',
      'The events are recorded by the scribe Amennakht in the Turin Strike Papyrus.',
      'The crew were paid fixed monthly grain rations by rank.',
      'Libyan wars are recorded at Medinet Habu for years 5 and 11.',
    ],
    inferred: [
      'The shortfall lay in delivery through the administration rather than in Egypt’s grain supply.',
      'The crew protested at temples because grain and officials were there.',
      'Households, servants and the service staff felt the shortage as much as the named workmen.',
    ],
    disputed: [
      'Whether local mismanagement or theft played a part in year 29.',
      'Where exactly the “five walls” stood.',
      'Whether to call the year 29 protest the first strike in history, or only the first well recorded.',
    ],
    fictional: [
      'All seven characters are imagined composites; their names are common New Kingdom names, not those of known individuals.',
      'The ration list, Tamaket’s letter, the late journal extract, Vance’s chapter and the transfer letter are composite teaching documents.',
      'The details of the scribe’s divided delivery, the official’s instructions and Pashed’s part in the later sit-in are invented.',
    ],
  },
};

export default q;
