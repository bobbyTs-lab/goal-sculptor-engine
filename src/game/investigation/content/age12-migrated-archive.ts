/**
 * Age XII investigation: "The Migrated Archive". London and Nairobi, 2011.
 * How did secret colonial files on the Mau Mau Emergency surface at Hanslope
 * Park, what do they show, what was destroyed, and what does the episode
 * teach about archives? Every named 2011 character is a composite; real
 * claimants, lawyers and historians appear only through public records and
 * published work. Abuse in detention is acknowledged, never depicted.
 */
import type { Investigation } from '../types';

const ELKINS = { author: 'Caroline Elkins', work: 'Imperial Reckoning: The Untold Story of Britain’s Gulag in Kenya', year: 2005, locator: 'published in Britain as Britain’s Gulag: The Brutal End of Empire in Kenya' };
const ELKINS15 = { author: 'Caroline Elkins', work: 'Looking beyond Mau Mau: Archiving Violence in the Era of Decolonization', year: 2015, locator: 'American Historical Review 120.3' };
const ANDERSON = { author: 'David Anderson', work: 'Histories of the Hanged: The Dirty War in Kenya and the End of Empire', year: 2005 };
const ANDERSON11 = { author: 'David M. Anderson', work: 'Mau Mau in the High Court and the “Lost” British Empire Archives: Colonial Conspiracy or Bureaucratic Bungle?', year: 2011, locator: 'Journal of Imperial and Commonwealth History 39.5' };
const BANTON = { author: 'Mandy Banton', work: 'Destroy? “Migrate”? Conceal? British Strategies for the Disposal of Sensitive Records of Colonial Administrations at Independence', year: 2012, locator: 'Journal of Imperial and Commonwealth History 40.2' };
const BLACKER = { author: 'John Blacker', work: 'The Demography of Mau Mau: Fertility and Mortality in Kenya in the 1950s: A Demographer’s Viewpoint', year: 2007, locator: 'African Affairs 106' };
const BENNETT = { author: 'Huw Bennett', work: 'Fighting the Mau Mau: The British Army and Counter-Insurgency in the Kenya Emergency', year: 2013 };
const BRANCH = { author: 'Daniel Branch', work: 'Defeating Mau Mau, Creating Kenya: Counterinsurgency, Civil War, and Decolonization', year: 2009 };
const COBAIN = { author: 'Ian Cobain', work: 'The History Thieves: Secrets, Lies and the Shaping of a Modern Nation', year: 2016 };
const TROUILLOT = { author: 'Michel-Rolph Trouillot', work: 'Silencing the Past: Power and the Production of History', year: 1995 };
const MUTUA11 = { author: 'High Court of Justice, Queen’s Bench Division', work: 'Mutua and Others v Foreign and Commonwealth Office', year: 2011, locator: '[2011] EWHC 1913 (QB)' };
const MUTUA12 = { author: 'High Court of Justice, Queen’s Bench Division', work: 'Mutua and Others v Foreign and Commonwealth Office', year: 2012, locator: '[2012] EWHC 2678 (QB)' };
const HAGUE13 = { author: 'William Hague, Foreign Secretary', work: 'Statement to Parliament on settlement of Mau Mau claims', year: 2013, locator: 'HC Deb 6 June 2013; published on gov.uk' };
const TNA141 = { author: 'The National Archives, Kew', work: 'FCO 141: Records of Former Colonial Administrations: Migrated Archives', year: 2012, locator: 'series FCO 141, released in tranches from 2012' };

const migrated: Investigation = {
  id: 'migrated-archive',
  title: 'The Migrated Archive',
  age: 12,
  map: 'age12-migrated-archive',
  setting: 'London, Hanslope Park and Nairobi · 2011',
  anchors: [
    { id: 'court-hall', describe: 'The Royal Courts of Justice, London: a Gothic hall, benches, barristers with trolleys of files. Ms Hart stands here.' },
    { id: 'judgment-board', describe: 'A board in a court corridor where printed judgments are posted, a fresh one pinned at the top.' },
    { id: 'whitehall-office', describe: 'A plain government office with grey filing cabinets and a window onto a courtyard. Mr Rudd, retired, has come back to help.' },
    { id: 'hanslope-gate', describe: 'The perimeter fence and gatehouse of Hanslope Park, a secure government site in the English countryside: wire, cameras, a barrier.' },
    { id: 'hanslope-shelves', describe: 'Inside a store at Hanslope Park: rows of metal shelving, grey archive boxes with typed labels, a strip light.' },
    { id: 'kew-desk', describe: 'The National Archives at Kew: a reading-room enquiry desk, document trolleys, a quiet hum. Dr Mehta works here.' },
    { id: 'kew-catalogue', describe: 'A catalogue terminal at Kew showing a new series, FCO 141, its entries in long lists.' },
    { id: 'file-table', describe: 'A reading-room table at Kew with foam book-supports and an open file in a buff cover.' },
    { id: 'garden-chair', describe: 'A garden in southern England, roses, a wicker chair. Mr Calloway, in his eighties, sits here.' },
    { id: 'nairobi-archives', describe: 'The Kenya National Archives, Nairobi: a domed building, a reading room with wooden tables. Mrs Achieng works here.' },
    { id: 'veterans-hall', describe: 'A community hall in Nairobi used by veterans of the Emergency, benches, a framed photograph of elders. Mzee Njoroge sits here.' },
    { id: 'hall-door', describe: 'The door of the veterans’ hall, where Wanjiru, his granddaughter, waits with a notebook.' },
    { id: 'statement-table', describe: 'A table in the veterans’ hall stacked with typed witness statements and an interpreter’s notes.' },
    { id: 'atlas-table', describe: 'The Archive annex: Halvorsen’s Atlas, now nearly complete, open at its last page, headed “2011”.' },
    { id: 'lectern', describe: 'An Archive lectern with journal offprints and two thick books on the Emergency.' },
  ],
  sketchRegions: ['court', 'hanslope', 'kew', 'nairobi', 'atlas'],
  artDirection:
    'Contemporary, quiet and exact: this is the present as history. London (region court) is grey stone and Gothic arches, wet pavements, barristers and journalists. Hanslope Park (region hanslope) is a fenced site among flat green fields under a white sky, with low brick buildings and rows of grey archive boxes under strip lights. The National Archives at Kew (region kew) is a modern concrete building beside a lake, its reading rooms calm, with trolleys and buff file covers. Nairobi (region nairobi) is warm and bright: jacaranda trees, red earth, the domed Kenya National Archives, a community hall with benches and elders in suits and hats, younger Kenyans with phones and notebooks. The Archive annex (region atlas) holds Halvorsen’s Atlas, nearly finished, and a long table where the recurring cast will gather. No depiction of violence: the Emergency appears only in documents, photographs of documents and the faces of the old. Sketch regions start in sepia and fill with colour as they resolve.',
  premise: [
    { who: 'minerva', text: 'The last page, Reader. London, 2011. The past you are about to investigate is not past for the people in it: they are alive, and some of them are in court.' },
    { who: 'okafor', text: 'Elderly Kenyans who were detained during the Mau Mau Emergency of 1952 to 1960 are suing the British government. For decades the government said the relevant colonial files were not to be found. Now there is talk of boxes at a place called Hanslope Park.' },
    { who: 'vance', text: 'I have already drafted my Canon chapter: “The Hanslope files vindicate the historians; the record is now complete.” I publish my Atlas next month. Race you to the last page?' },
    { who: 'wren', text: 'Three questions, then. How did the files surface? What do they show, and what was destroyed? And what does it mean that an archive can be hidden for fifty years?' },
    { who: 'minerva', text: 'The officials, the archivists, the lawyer, the veteran and his granddaughter are composites. The court judgments, the documents and the scholarship are real. We do not reconstruct the camps. The people who survived them are owed accuracy, not spectacle.' },
  ],
  goals: [
    { text: 'Find out how the hidden files came to light', done: 'b-archive-existence' },
    { text: 'Learn what was migrated and what was destroyed', done: 'b-archive-migrated' },
    { text: 'Test survivors’ testimony against the files', done: 'b-archive-corroboration' },
    { text: 'Weigh the historians’ debate on the Emergency', done: 'b-archive-debate' },
    { text: 'Complete the Atlas', done: 'b-archive-atlas' },
    { text: 'Defend your account at the seminar', done: 'seminar' },
    { text: 'Try your method on a document you have not seen', done: 'transfer' },
  ],
  skills: ['argument', 'ethics', 'sourcing', 'historiography', 'corroboration'],

  /* ------------------------------------------------------------ claims */
  claims: [
    { id: 'c-archive-emergency', text: 'Britain fought the Mau Mau rising in Kenya under a state of emergency from 1952 to 1960, and detained tens of thousands of Kenyans without trial.', status: 'consensus', sources: [ANDERSON, ELKINS, BRANCH] },
    { id: 'c-archive-lawsuit', text: 'In 2009 elderly Kenyans who had been detained sued the Foreign and Commonwealth Office in the High Court in London for torture and ill-treatment during the Emergency (Mutua and Others v FCO).', status: 'consensus', sources: [MUTUA11, ANDERSON11] },
    { id: 'c-archive-disclosure', text: 'In the course of the case, early in 2011, the government acknowledged that it held a cache of colonial files from Kenya, about 1,500 files in some 300 boxes, at Hanslope Park, files that had not been available to historians.', status: 'consensus', sources: [ANDERSON11, BANTON], note: 'Before the disclosure, officials had said that relevant records could not be found.' },
    { id: 'c-archive-migrated', text: 'The Hanslope files were part of a larger “migrated archive” removed from dozens of colonies at independence, put at about 8,800 files from 37 territories by the Foreign Office’s own review of 2011; they were transferred to The National Archives as series FCO 141 in tranches from 2012.', status: 'consensus', sources: [TNA141, BANTON, COBAIN], note: 'Counts differ with how files are reckoned; Banton puts the migrated archives at under 20,000 files. Hanslope also held far larger collections of other departmental records, revealed in 2013.' },
    { id: 'c-archive-destruction', text: 'At independence, colonial officials destroyed many records judged sensitive, and sent others to Britain; Kenya was among the colonies where this happened.', status: 'consensus', sources: [BANTON, ANDERSON11, COBAIN] },
    { id: 'c-archive-criteria', text: 'Instructions for disposal targeted records that might embarrass the British government, compromise sources, or be used unethically by the successor government, and restricted who could handle them.', status: 'strong', sources: [BANTON, COBAIN], note: 'The composite instruction in this investigation is modelled on these criteria, not quoted from a specific document.' },
    { id: 'c-archive-2011ruling', text: 'On 21 July 2011 the High Court held that the claims were arguable and rejected the government’s argument that liability had passed to Kenya at independence.', status: 'consensus', sources: [MUTUA11] },
    { id: 'c-archive-2012ruling', text: 'On 5 October 2012 the High Court allowed the lead claims to proceed despite the passage of time, finding that a fair trial was still possible, not least because of the extensive documentary record.', status: 'strong', sources: [MUTUA12] },
    { id: 'c-archive-settlement', text: 'On 6 June 2013 the British government settled the case: £19.9 million, including legal costs, for 5,228 Kenyan claimants, a statement of sincere regret for the abuses, and support for a memorial in Nairobi, while not accepting legal liability.', status: 'consensus', sources: [HAGUE13, COBAIN] },
    { id: 'c-archive-sin', text: 'In June 1957 Kenya’s Attorney General, Eric Griffith-Jones, wrote to the Governor, Sir Evelyn Baring, about the violent treatment of detainees, that “if we are going to sin, we must sin quietly”; Baring passed the memorandum to the Colonial Secretary, Alan Lennox-Boyd.', status: 'strong', sources: [ELKINS, ANDERSON11], note: 'The phrase is widely quoted from the colonial record; the surrounding wording of the memorandum was not checked in this build.' },
    { id: 'c-archive-hola', text: 'In March 1959 eleven detainees were beaten to death at Hola camp. The first official account attributed the deaths to drinking contaminated water; the inquest found they died of violence. The scandal reached Parliament.', status: 'consensus', sources: [ANDERSON, ELKINS] },
    { id: 'c-archive-confirm', text: 'The released files tended to confirm, rather than weaken, survivors’ and historians’ accounts of systematic abuse in detention.', status: 'strong', sources: [ANDERSON11, ELKINS15, BENNETT] },
    { id: 'c-archive-elkins', text: 'Elkins argued that Britain ran a vast system of detention camps in Kenya, a “gulag”, and that far more Kenyans were detained and died than official figures admitted.', status: 'disputed', sources: [ELKINS], note: 'Her account of systematic abuse is now widely accepted; her highest estimates of detention and death remain disputed.' },
    { id: 'c-archive-anderson', text: 'Anderson’s study of the Emergency trials showed that more than a thousand Kenyans were hanged under emergency regulations, and described a “dirty war” on both sides.', status: 'strong', sources: [ANDERSON] },
    { id: 'c-archive-blacker', text: 'The demographer John Blacker estimated excess deaths in the Kikuyu population during the Emergency at around 50,000, more than half of them children under ten, far below the highest figures proposed, and argued that estimates of hundreds of thousands were too high.', status: 'disputed', sources: [BLACKER], note: 'Blacker himself stressed wide margins of error; his figure is an order of magnitude, and others have challenged his method.' },
    { id: 'c-archive-witnesses', text: 'Historians including Elkins, Anderson and Bennett gave expert evidence in the Mutua case.', status: 'strong', sources: [ANDERSON11, BENNETT] },
    { id: 'c-archive-anderson11', text: 'Anderson asked whether the files’ long concealment was a colonial conspiracy or a bureaucratic bungle, and showed deliberate removal and destruction at independence followed by decades of institutional silence.', status: 'strong', sources: [ANDERSON11] },
    { id: 'c-archive-trouillot', text: 'Trouillot argued that silences enter history at every stage: in the making of sources, of archives, of narratives and of history in the final instance.', status: 'consensus', sources: [TROUILLOT] },
    { id: 'c-archive-civilwar', text: 'The Emergency was also a civil war among Kikuyu, between Mau Mau fighters and loyalists, which complicates any single narrative.', status: 'strong', sources: [BRANCH, ANDERSON] },
    { id: 'c-archive-fiction', text: 'Mr Rudd, Ms Hart, Dr Mehta, Mr Calloway, Mrs Achieng, Mzee Njoroge, Wanjiru, the witness statement, the district officer’s letter, the disposal instruction, the destruction certificate and the file cover are composites.', status: 'fiction', sources: [], note: 'They are modelled on the kinds of people and records the case and the released files brought to light.' },
  ],

  /* ----------------------------------------------------------- sources */
  sources: [
    {
      id: 's-archive-disclosure',
      title: 'The government’s disclosure of the Hanslope files (2011)',
      kind: 'legal',
      authenticity: 'authentic-paraphrase',
      creator: 'The Foreign and Commonwealth Office, through its lawyers in Mutua and Others v FCO',
      date: '2011',
      place: 'London',
      audience: 'The court and the claimants',
      purpose: 'To meet the government’s duty of disclosure in litigation',
      provenance: 'Reported in the court’s proceedings and in Anderson’s account of the case (2011).',
      translation: 'Paraphrase of the disclosure as described by Anderson (2011) and Banton (2012). Not verbatim.',
      text: 'Paraphrase. The government informs the court that a large collection of files from the colonial administration of Kenya, about 1,500 files in some 300 boxes, is held at Hanslope Park, a government site in Buckinghamshire. They were brought to Britain at independence and have not been open to the public.',
      probes: [
        { id: 'why-now', question: 'Why did this come out in 2011 and not before?', answer: 'Because a lawsuit compelled disclosure, and historians acting as expert witnesses pointed to references in the open record to files that should exist and could not be found. Pressure, not curiosity, opened the boxes.', gives: ['k-archive-claimants'] },
        { id: 'denials', question: 'What had officials said before?', answer: 'That the relevant records could not be found or had not survived. A denial is a document too: ask who made it, what they could have checked, and why they did not.' },
      ],
      gives: ['k-archive-hanslope'],
      claims: ['c-archive-disclosure', 'c-archive-lawsuit'],
    },
    {
      id: 's-archive-mutua11',
      title: 'Mutua v FCO: the High Court’s ruling (July 2011)',
      kind: 'legal',
      authenticity: 'authentic-paraphrase',
      creator: 'The High Court of Justice, Queen’s Bench Division',
      date: '21 July 2011',
      place: 'London',
      audience: 'The parties, and the public',
      purpose: 'To decide whether the claims could proceed',
      provenance: 'A published judgment: [2011] EWHC 1913 (QB).',
      translation: 'Paraphrase of the ruling’s effect. Not verbatim; read the judgment for its reasoning.',
      text: 'Paraphrase. The court holds that the claimants have arguable cases against the British government, and rejects the argument that any liability passed to the government of Kenya at independence. The claims may proceed.',
      probes: [
        { id: 'not', question: 'What does this ruling not decide?', answer: 'Whether the claimants were tortured, or by whom. It decides only that the case can be heard. Read a judgment for what it holds, not for what you hope it says.', gives: ['k-archive-court'] },
      ],
      claims: ['c-archive-2011ruling'],
    },
    {
      id: 's-archive-mutua12',
      title: 'Mutua v FCO: the ruling on time limits (October 2012)',
      kind: 'legal',
      authenticity: 'authentic-paraphrase',
      creator: 'The High Court of Justice, Queen’s Bench Division',
      date: '5 October 2012',
      place: 'London',
      audience: 'The parties, and the public',
      purpose: 'To decide whether claims about events over fifty years old could fairly be tried',
      provenance: 'A published judgment: [2012] EWHC 2678 (QB).',
      translation: 'Paraphrase of the ruling’s effect. Not verbatim.',
      text: 'Paraphrase. Despite the passage of time, the court allows the lead claims to proceed, finding that a fair trial remains possible, not least because an unusually extensive documentary record survives.',
      probes: [
        { id: 'irony', question: 'What is ironic about the court’s reasoning?', answer: 'The documents kept secret for decades are what made a fair trial possible after fifty years. Concealment preserved the evidence it was meant to bury.' },
      ],
      claims: ['c-archive-2012ruling'],
    },
    {
      id: 's-archive-watch',
      title: 'Instructions on the disposal of sensitive records at independence',
      kind: 'record',
      authenticity: 'composite',
      creator: 'The colonial government of Kenya (composite)',
      date: 'Early 1960s',
      place: 'Nairobi',
      audience: 'Senior officials only',
      purpose: 'To decide which records would be destroyed, which sent to Britain, and which left for the new government',
      provenance: 'Imagined, but modelled on instructions found among the migrated archive and described by Banton (2012) and Cobain (2016).',
      translation: 'Composite teaching document modelled on colonial instructions for the disposal of records at independence, as described by Banton (2012) and Cobain (2016).',
      text: 'Records which might embarrass Her Majesty’s Government, compromise sources of intelligence, or be used unethically by ministers of the successor government are to be removed. They are to be destroyed or returned to the United Kingdom. Only designated officers may handle such material. No reference to this procedure is to be left on file.',
      probes: [
        { id: 'criteria', question: 'Who decides what is “embarrassing”?', answer: 'The officials whose conduct the records described. The archive that survives was selected by the people with most to hide.', gives: ['k-archive-destroyed', 'k-archive-migrated'] },
        { id: 'trace', question: 'If no reference was to be left, how do we know?', answer: 'Because copies of instructions, lists and destruction certificates were themselves migrated. Bureaucracies document even their erasures.' },
      ],
      claims: ['c-archive-criteria', 'c-archive-destruction', 'c-archive-fiction'],
    },
    {
      id: 's-archive-certificate',
      title: 'A destruction certificate',
      kind: 'record',
      authenticity: 'composite',
      creator: 'A district office in Kenya (composite)',
      date: 'Early 1960s',
      place: 'Kenya',
      audience: 'The officials supervising disposal',
      purpose: 'To certify that listed files had been destroyed',
      provenance: 'Imagined, modelled on the certificates of destruction that survive in FCO 141.',
      translation: 'Composite teaching document modelled on destruction certificates in the migrated archive (FCO 141) as described by Banton (2012).',
      text: 'I certify that the files listed below, numbers 1 to 37, have been destroyed by burning. Signed, district officer. Witnessed. File titles: “Screening: detainee interrogations”, “Rehabilitation camps: complaints”, “Works camps: casualties”.',
      probes: [
        { id: 'titles', question: 'What survives of the destroyed files?', answer: 'Their titles. A list of what was burned tells you what existed and what someone wanted gone. It cannot tell you what the files said.', gives: ['k-archive-destroyed'] },
      ],
      claims: ['c-archive-destruction', 'c-archive-fiction'],
    },
    {
      id: 's-archive-catalogue',
      title: 'The National Archives catalogue: series FCO 141',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'The National Archives, Kew',
      date: 'From 2012',
      place: 'Kew',
      audience: 'Researchers and the public',
      purpose: 'To describe and open the migrated archives',
      provenance: 'The online catalogue of The National Archives.',
      translation: 'Paraphrase of the series description. Not verbatim.',
      text: 'Paraphrase. Records of former colonial administrations, removed to Britain at independence and held by the Foreign and Commonwealth Office until their transfer to The National Archives in a series of releases. The series covers many former territories, Kenya prominent among them.',
      probes: [
        { id: 'migrated', question: 'What does “migrated” conceal?', answer: 'A gentle word for removal. The files were made by colonial governments about colonised people, and taken away when those people became independent.', gives: ['k-archive-migrated'] },
        { id: 'kew', question: 'Is an open catalogue a complete one?', answer: 'It is complete for what reached Kew. What was destroyed, or kept elsewhere, leaves no entry. Read a catalogue for its edges.' },
      ],
      claims: ['c-archive-migrated'],
    },
    {
      id: 's-archive-sin',
      title: 'The Attorney General’s memorandum (June 1957)',
      kind: 'letter',
      authenticity: 'authentic-paraphrase',
      creator: 'Eric Griffith-Jones, Attorney General of Kenya',
      date: 'June 1957',
      place: 'Nairobi',
      audience: 'The Governor, Sir Evelyn Baring',
      purpose: 'To advise on the legality of force used against detainees to compel compliance',
      provenance: 'Part of the colonial record of the Emergency; widely cited by historians and in the litigation.',
      translation: 'Paraphrase of the memorandum’s argument, with its best-known phrase quoted. Not verbatim beyond that phrase.',
      text: 'Paraphrase. The Attorney General discusses the use of violence to force detainees to comply in the camps, warns of the legal and political risks if it became known, and advises strict secrecy. He writes: “If we are going to sin, we must sin quietly.”',
      probes: [
        { id: 'level', question: 'What does the author’s office tell you?', answer: 'That abuse was discussed, and its concealment advised, at the top of the colonial government, not only by guards in the camps.', gives: ['k-archive-sin-quietly'] },
        { id: 'cannot', question: 'What can this memo not tell you?', answer: 'How often violence was used, against how many people, or with what results. It shows knowledge and intent at the top. Scale needs other evidence.' },
      ],
      gives: ['k-archive-sin-quietly'],
      claims: ['c-archive-sin'],
    },
    {
      id: 's-archive-hola-statement',
      title: 'The first official statement on the deaths at Hola (March 1959)',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'The colonial government of Kenya',
      date: 'March 1959',
      place: 'Nairobi',
      audience: 'The press and the public',
      purpose: 'To account for the deaths of detainees at Hola camp',
      provenance: 'Reported in the press at the time; discussed by Anderson (2005) and Elkins (2005).',
      translation: 'Paraphrase of the statement. Not verbatim.',
      text: 'Paraphrase. Eleven detainees at Hola camp have died. The deaths appear to have followed the drinking of water from a water cart.',
      probes: [
        { id: 'purpose', question: 'What was this statement for?', answer: 'To close a story quickly. It offered a cause that blamed no one. Official statements made in the first hours are evidence of what officials wanted believed.' },
      ],
      claims: ['c-archive-hola'],
    },
    {
      id: 's-archive-hola-inquest',
      title: 'The findings on the Hola deaths (1959)',
      kind: 'legal',
      authenticity: 'authentic-paraphrase',
      creator: 'A magistrate’s inquest in Kenya',
      date: '1959',
      place: 'Kenya',
      audience: 'The government, and through the press the public',
      purpose: 'To establish the cause of the detainees’ deaths',
      provenance: 'Reported in the press and debated in Parliament; discussed by Anderson (2005) and Elkins (2005).',
      translation: 'Paraphrase of the inquest’s finding. Not verbatim.',
      text: 'Paraphrase. The detainees died from injuries caused by violence, having been beaten by guards while being forced to work.',
      probes: [
        { id: 'contrast', question: 'Why did the truth come out this time?', answer: 'Because a death count could not be hidden, a medical finding contradicted the statement, and the scandal reached Parliament. Contradictions inside the official record are among the best evidence there is.', gives: ['k-archive-abuse'] },
      ],
      gives: ['k-archive-abuse'],
      claims: ['c-archive-hola'],
    },
    {
      id: 's-archive-statement',
      title: 'A claimant’s witness statement',
      kind: 'testimony',
      authenticity: 'composite',
      creator: 'Joseph Njoroge, a former detainee (composite)',
      date: '2011',
      place: 'Nairobi; filed in London',
      audience: 'The High Court',
      purpose: 'To give evidence of his detention and treatment',
      provenance: 'Imagined, modelled on the witness statements filed in the Mutua case and the oral histories gathered by historians.',
      translation: 'Composite teaching document modelled on claimants’ witness statements in Mutua and Others v FCO and on oral testimony used by Elkins (2005).',
      text: '“I was taken from my village in 1954 and held in camps for six years without trial. I was moved from camp to camp. In the camps we were beaten to make us confess the oath. I will not describe what was done to me in the court; I have described it to my lawyer. When I came home my land had been given to others.”',
      probes: [
        { id: 'time', question: 'Testimony given more than fifty years later, in a compensation case: how should it be weighed?', answer: 'Carefully, and by corroboration: memory fades and money is at stake. But where the files independently record the camps, the methods and their concealment, the testimony and the documents strengthen each other.', gives: ['k-archive-survivors'] },
        { id: 'silence', question: 'Why does he refuse to describe some things?', answer: 'Dignity, pain, and his own judgement of what the court needs. A witness’s silence is not a gap in his credibility.' },
      ],
      claims: ['c-archive-emergency', 'c-archive-fiction'],
    },
    {
      id: 's-archive-do-letter',
      title: 'A former district officer’s letter to a newspaper (2011)',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Hugh Calloway, formerly a district officer in Kenya (composite)',
      date: '2011',
      place: 'England',
      audience: 'Newspaper readers',
      purpose: 'To defend the colonial administration against the lawsuit',
      provenance: 'Imagined, modelled on letters by former colonial officials published during the case.',
      translation: 'Composite teaching document modelled on public letters by former colonial officers during the Mutua litigation.',
      text: '“I served in Kenya throughout the Emergency. Mau Mau committed terrible atrocities against loyal Kikuyu and settlers alike. There were abuses, regrettably, by a few undisciplined men, but no policy of brutality. These claims, sixty years on, are a lawyers’ enterprise.”',
      probes: [
        { id: 'true', question: 'Is anything in this letter true?', answer: 'Yes: Mau Mau killed many people, most of them Kikuyu loyalists, and the Emergency was also a civil war. What the files contradict is “a few undisciplined men”: they show abuse discussed and concealed at a high level.', gives: ['k-archive-officials'] },
      ],
      claims: ['c-archive-civilwar', 'c-archive-fiction'],
    },
    {
      id: 's-archive-filecover',
      title: 'A file cover from the migrated archive',
      kind: 'object',
      authenticity: 'composite',
      creator: 'A colonial registry in Kenya (composite object)',
      date: '1950s, with later markings',
      place: 'Kenya; Hanslope Park; Kew',
      purpose: 'To hold and classify a file',
      provenance: 'Imagined, modelled on the covers of files in FCO 141, which carry the marks of their journey.',
      translation: 'Composite teaching object modelled on file covers in the migrated archive (FCO 141).',
      text: 'A buff card cover, foxed at the edges. A registry number. “SECRET” stamped twice. A later stamp in another ink, for its transfer. A pencil note on the inside flap listing papers removed. Inside, fewer pages than the list of enclosures says.',
      probes: [
        { id: 'biography', question: 'What does the cover tell you that the papers do not?', answer: 'The file’s biography: who classified it, who moved it, who weeded it. An archive is a history of handling, and a missing page is a fact about that history.', gives: ['k-archive-migrated'] },
      ],
      claims: ['c-archive-migrated', 'c-archive-fiction'],
    },
    {
      id: 's-archive-counts',
      title: 'Counting the Emergency',
      kind: 'data',
      authenticity: 'scholarship',
      creator: 'Compiled by Dr Amara Okafor from Anderson (2005), Elkins (2005) and Blacker (2007)',
      date: 'Research published 2005–07',
      place: 'The Archive',
      purpose: 'To set the figures side by side, with what each measures',
      provenance: 'Okafor’s working table. Each figure carries its source; all are disputed in detail.',
      text: 'Kenyans hanged under emergency regulations: more than 1,000 (Anderson 2005). Kenyans detained without trial: tens of thousands at least; Elkins (2005) argued for far higher totals than official figures. Excess deaths in the Kikuyu population, by demographic estimate: around 50,000 (Blacker 2007), against higher figures proposed by others.',
      probes: [
        { id: 'kinds', question: 'Are these numbers the same kind of thing?', answer: 'No. Hangings were recorded case by case; detention totals depend on what counts as detention; excess deaths come from comparing censuses with expected growth. Each method has its own error.', gives: ['k-archive-toll'] },
        { id: 'destroyed', question: 'Why can the files not settle the totals?', answer: 'Because the records most likely to bear on them were among those destroyed, and many deaths were never recorded at all.', gives: ['k-archive-50k'] },
      ],
      gives: ['k-archive-toll'],
      claims: ['c-archive-anderson', 'c-archive-elkins', 'c-archive-blacker'],
    },
    {
      id: 's-archive-elkins',
      title: 'Caroline Elkins, Imperial Reckoning (2005)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Caroline Elkins',
      date: '2005',
      place: 'New York',
      purpose: 'To recover the history of British detention in Kenya',
      provenance: 'A book built from survivors’ testimony and scattered archives, before the migrated files were known; published in Britain as Britain’s Gulag.',
      text: 'Elkins argues that Britain ran a vast system of detention camps and fortified villages in Kenya, a “gulag”, in which systematic violence was used to break Mau Mau adherents, and that far more Kenyans were detained and died than official figures admitted.',
      probes: [
        { id: 'critics', question: 'What did critics object to?', answer: 'Chiefly her highest estimates of detention and death, and her handling of some evidence. The released files later supported her account of systematic abuse; the numbers remain argued over.', gives: ['k-archive-gulag'] },
      ],
      gives: ['k-archive-gulag'],
      claims: ['c-archive-elkins', 'c-archive-confirm'],
    },
    {
      id: 's-archive-anderson',
      title: 'David Anderson, Histories of the Hanged (2005)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'David Anderson',
      date: '2005',
      place: 'London',
      purpose: 'To write the history of the Emergency through its trials',
      provenance: 'A book built on the records of the Emergency courts.',
      text: 'Anderson reconstructs the Emergency through the trials of Mau Mau suspects: more than a thousand were hanged. He describes a “dirty war” of atrocity on both sides, and a civil war among Kikuyu as well as a war against colonial rule.',
      probes: [
        { id: 'difference', question: 'How does Anderson differ from Elkins?', answer: 'In sources and emphasis: courts rather than camps, and the civil war among Kikuyu as well as colonial violence. On the reality of systematic abuse they agree.', gives: ['k-archive-trials'] },
      ],
      gives: ['k-archive-trials'],
      claims: ['c-archive-anderson', 'c-archive-civilwar'],
    },
    {
      id: 's-archive-blacker',
      title: 'John Blacker, “The Demography of Mau Mau” (2007)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'John Blacker',
      date: '2007',
      place: 'African Affairs',
      purpose: 'To estimate excess deaths during the Emergency from census evidence',
      provenance: 'A peer-reviewed article by a demographer.',
      text: 'Comparing Kenya’s censuses with expected growth, Blacker estimates excess deaths among the Kikuyu during the Emergency at around 50,000, many of them young children, and argues that estimates in the hundreds of thousands are not supported by the demographic evidence.',
      probes: [
        { id: 'method', question: 'What are the weak points of a demographic estimate?', answer: 'The quality of the censuses and the assumptions about expected growth, fertility and migration. It is independent of the colonial files, which is its strength.', gives: ['k-archive-blacker'] },
      ],
      gives: ['k-archive-blacker', 'k-archive-50k'],
      claims: ['c-archive-blacker'],
    },
    {
      id: 's-archive-anderson11',
      title: 'Anderson, “Mau Mau in the High Court and the ‘Lost’ British Empire Archives” (2011)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'David M. Anderson',
      date: '2011',
      place: 'Journal of Imperial and Commonwealth History',
      purpose: 'To explain how the files were lost and found',
      provenance: 'A peer-reviewed article by one of the expert witnesses in the case.',
      text: 'Anderson asks whether the files’ disappearance was colonial conspiracy or bureaucratic bungle. He traces deliberate removal and destruction at independence, then decades in which officials failed, or declined, to look.',
      probes: [
        { id: 'both', question: 'Conspiracy or bungle?', answer: 'Both, at different stages: a deliberate policy at independence, then institutional forgetting that suited the institution. The question’s two halves are not exclusive.', gives: ['k-archive-historians'] },
      ],
      claims: ['c-archive-anderson11', 'c-archive-witnesses', 'c-archive-disclosure'],
    },
    {
      id: 's-archive-trouillot',
      title: 'Michel-Rolph Trouillot, Silencing the Past (1995)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Michel-Rolph Trouillot',
      date: '1995',
      place: 'Boston',
      purpose: 'To show how power shapes what becomes history',
      provenance: 'A classic of historical theory, written from the history of Haiti.',
      text: 'Silences enter history at four moments: when sources are made, when archives are assembled, when narratives are written, and when history is made in the final instance. Power operates at each.',
      probes: [
        { id: 'apply', question: 'Where did the Kenya silence enter?', answer: 'At every moment: in what officials chose to record, in what was burned or migrated, in what historians could not see, and in what the public was told for fifty years.' },
      ],
      claims: ['c-archive-trouillot'],
    },
  ],

  /* ------------------------------------------------------------- clues */
  clues: [
    { id: 'k-archive-destroyed', label: 'destroyed', category: 'action' },
    { id: 'k-archive-migrated', label: 'migrated', category: 'action' },
    { id: 'k-archive-sin-quietly', label: 'sin quietly', category: 'action' },
    { id: 'k-archive-catalogued', label: 'catalogued', category: 'action' },
    { id: 'k-archive-hanslope', label: 'Hanslope Park', category: 'place' },
    { id: 'k-archive-kew', label: 'Kew', category: 'place' },
    { id: 'k-archive-claimants', label: 'the Kenyan claimants', category: 'person' },
    { id: 'k-archive-historians', label: 'historians in the archives', category: 'person' },
    { id: 'k-archive-officials', label: 'retired colonial officers', category: 'person' },
    { id: 'k-archive-survivors', label: 'survivors\' testimony', category: 'person' },
    { id: 'k-archive-blacker', label: 'John Blacker', category: 'person' },
    { id: 'k-archive-abuse', label: 'systematic abuse in detention', category: 'thing' },
    { id: 'k-archive-gulag', label: 'a “gulag” of camps', category: 'thing' },
    { id: 'k-archive-trials', label: 'the trials and hangings', category: 'thing' },
    { id: 'k-archive-toll', label: 'the death toll', category: 'quantity' },
    { id: 'k-archive-50k', label: 'around 50,000', category: 'quantity' },
    { id: 'k-archive-court', label: 'the High Court', category: 'institution' },
  ],

  /* -------------------------------------------------------- characters */
  characters: [
    {
      id: 'p-archive-hart',
      name: 'Ms Rachel Hart',
      role: 'Solicitor for the Kenyan claimants',
      composite: true,
      look: { skin: '#e8c0a0', robe: '#1e1e28', trim: '#e8e4d8', hair: '#5a3a2a', hat: 'none', prop: 'book' },
      anchor: 'court-hall',
      brief: 'A London solicitor in her forties who has worked on the case for years. Brisk, warm with clients, steely with the government. She knows the litigation’s history, the role of the historians as expert witnesses, and the government’s earlier denials. She is careful not to overstate what the files prove, because overstatement loses cases. She withholds strategy until the Reader shows they understand what the 2011 ruling did and did not decide.',
      greeting: [
        { who: 'p-archive-hart', text: 'Five minutes; I have a client conference. You are the historian? Good. We need more people who read the documents rather than the headlines.' },
      ],
      topics: [
        { id: 'case', label: 'The case', lines: [
          { who: 'p-archive-hart', text: 'Elderly Kenyans who were detained in the Emergency, suing the Foreign Office for what was done to them in the camps. The government said it was too long ago, that liability passed to Kenya, and that the records were not there. Then the records turned out to be there.' },
          { who: 'p-archive-hart', text: 'The disclosure note is on the board in the corridor. Read it first.' },
        ], gives: ['s-archive-disclosure'] },
        { id: 'ruling', label: 'The July 2011 ruling', requires: ['s-archive-disclosure'], lines: [
          { who: 'p-archive-hart', text: 'We won the first round: the claims are arguable and liability did not vanish at independence. That is all it decides. Do not let anyone tell you the court has found torture. Not yet.' },
        ], gives: ['s-archive-mutua11'] },
        { id: 'historians', label: 'The historians', requires: ['b-archive-existence'], lines: [
          { who: 'p-archive-hart', text: 'Our experts noticed references in the open files to papers that should exist and did not. They kept asking. Eventually someone in the Foreign Office had to answer properly.' },
        ] },
        { id: 'later', label: 'What happens next', requires: ['b-archive-corroboration'], lines: [
          { who: 'p-archive-hart', text: 'The government will argue time limits next: too old to try fairly. Our answer is the documents. They hid them for fifty years; now the documents are why a fair trial is possible.' },
          { who: 'minerva', text: 'In October 2012 the court agreed. In 2013 the government settled. She cannot know that yet.' },
        ], gives: ['s-archive-mutua12'] },
      ],
      present: [
        { source: 's-archive-sin', lines: [
          { who: 'p-archive-hart', text: 'That memo is the hinge of the case. It is not a guard losing his temper. It is the Attorney General advising the Governor to keep it quiet.' },
        ] },
        { source: 's-archive-do-letter', lines: [
          { who: 'p-archive-hart', text: '“A lawyers’ enterprise.” My clients are in their eighties. If this is an enterprise, it is a very slow one.' },
        ] },
        { source: 's-archive-counts', lines: [
          { who: 'p-archive-hart', text: 'We do not need the totals for the case; we need what happened to these claimants. Historians need the totals. Different questions, different burdens of proof.' },
        ] },
      ],
      shrug: 'That is not something I can comment on while the case is live.',
      barks: ['Five minutes.', 'Read the documents.'],
    },
    {
      id: 'p-archive-rudd',
      name: 'Mr Peter Rudd',
      role: 'Retired records officer, Foreign Office',
      composite: true,
      look: { skin: '#ecc8a8', robe: '#4a4a52', trim: '#c8c0b0', hair: '#c8c4c0', hat: 'none', prop: 'book', elder: true },
      anchor: 'whitehall-office',
      brief: 'A courteous retired civil servant in his late sixties who worked in departmental records. He knew there were boxes at Hanslope “from the colonies” but was never asked to look at them and did not think it his place to ask. He is embarrassed rather than guilty, and gradually honest. He knows how institutional forgetting works: no one decides to hide, everyone decides not to look.',
      greeting: [
        { who: 'p-archive-rudd', text: 'They asked me to come back and help, which is rather like asking the man who held the ladder to explain the burglary. Tea?' },
      ],
      topics: [
        { id: 'boxes', label: 'The boxes at Hanslope', lines: [
          { who: 'p-archive-rudd', text: 'Everyone in records knew there was colonial material at Hanslope. “The migrated archives”, we called them, when we called them anything. They were not catalogued for the public. Nobody asked me to look, and I did not ask.' },
        ], gives: ['k-archive-hanslope'] },
        { id: 'denials', label: 'Why researchers were told there was nothing', requires: ['s-archive-disclosure'], lines: [
          { who: 'p-archive-rudd', text: 'When a request came in, someone checked the obvious places and wrote back that nothing relevant could be found. Each reply was honest about where the writer had looked. None of them looked at Hanslope.' },
          { who: 'p-archive-rudd', text: 'It is not a conspiracy, you understand. It is worse, in a way. It is habit.' },
        ] },
        { id: 'independence', label: 'What happened at independence', requires: ['b-archive-existence'], lines: [
          { who: 'p-archive-rudd', text: 'Now that, I gather, was deliberate. Instructions went out before independence about what to destroy and what to bring home. The files that came home were the ones someone thought worth keeping from the new governments.' },
        ], gives: ['s-archive-watch'] },
      ],
      present: [
        { source: 's-archive-anderson11', lines: [
          { who: 'p-archive-rudd', text: '“Conspiracy or bungle.” He is too generous to us and too hard on us at the same time. It was a policy, then a habit. I was part of the habit.' },
        ] },
        { source: 's-archive-certificate', lines: [
          { who: 'p-archive-rudd', text: 'Destroyed by burning, witnessed and signed. We were always very good at paperwork. Even for this.' },
        ] },
      ],
      shrug: 'I am afraid that was never in my area.',
      barks: ['Tea?', 'Habit, not conspiracy.'],
    },
    {
      id: 'p-archive-mehta',
      name: 'Dr Sunil Mehta',
      role: 'Archivist at The National Archives, Kew',
      composite: true,
      look: { skin: '#a87a52', robe: '#3a4a5a', trim: '#e8e4d8', hair: '#2a2420', hat: 'none', prop: 'tablet' },
      anchor: 'kew-desk',
      brief: 'A reading-room archivist in his thirties preparing for the release of the migrated files as a new series. Precise, quietly passionate about provenance, wary of journalists who expect a smoking gun in every box. He knows how the series will be catalogued and released, what destruction certificates are, and that an open catalogue is not a complete one. He is excited and troubled in equal measure.',
      greeting: [
        { who: 'p-archive-mehta', text: 'Welcome to Kew. Pencils only, please, and no bags at the tables. You are here about the migrated files? So is everyone. Let me show you what an archive actually is.' },
      ],
      topics: [
        { id: 'series', label: 'The new series', lines: [
          { who: 'p-archive-mehta', text: 'They will come to us as a new series, FCO 141, in tranches. Each file keeps its colonial reference. The catalogue is on the terminal there, as far as it goes.' },
        ], gives: ['s-archive-catalogue'] },
        { id: 'gaps', label: 'What is missing', requires: ['s-archive-catalogue'], lines: [
          { who: 'p-archive-mehta', text: 'Look for the certificates of destruction. They list files that were burned before independence. A whole history is visible only as a list of titles.' },
        ], gives: ['s-archive-certificate'] },
        { id: 'cover', label: 'Reading a file', requires: ['s-archive-catalogue'], lines: [
          { who: 'p-archive-mehta', text: 'Before you read a page, read the cover. Stamps, registry numbers, notes of papers removed. A file is an object with a biography.' },
        ], gives: ['s-archive-filecover'] },
      ],
      present: [
        { source: 's-archive-watch', lines: [
          { who: 'p-archive-mehta', text: 'There it is: the selection rule. The archive that survives was chosen by the people it describes. Every historian who uses it must say so in the first footnote.' },
        ] },
        { source: 's-archive-trouillot', lines: [
          { who: 'p-archive-mehta', text: 'Trouillot! We keep a copy behind the desk. Silences at the making, the assembling, the narrating. This series has all of them.' },
        ] },
      ],
      shrug: 'That is outside the catalogue, I am afraid.',
      barks: ['Pencils only.', 'Read the cover first.'],
    },
    {
      id: 'p-archive-calloway',
      name: 'Mr Hugh Calloway',
      role: 'Former district officer in Kenya',
      composite: true,
      look: { skin: '#f0c8a8', robe: '#6a7a5a', trim: '#c8b080', hair: '#e8e4e0', hat: 'brimmed', prop: 'staff', elder: true },
      anchor: 'garden-chair',
      brief: 'A retired colonial officer in his eighties who served as a young district officer during the Emergency. Courteous, sincere and defensive; he remembers Mau Mau killings of loyalists vividly and genuinely believes there was no policy of abuse. He signed destruction certificates at independence on instructions and did not read what he burned. When shown the Attorney General’s memorandum he is shaken, and becomes, for a moment, honest about what he chose not to know.',
      greeting: [
        { who: 'p-archive-calloway', text: 'Come and sit in the shade. I suppose you have come about the court case. I wrote to the paper about it. Someone ought to speak for the men who served.' },
      ],
      topics: [
        { id: 'service', label: 'His service in Kenya', lines: [
          { who: 'p-archive-calloway', text: 'I was twenty-four. Mau Mau killed a headman in my district, and his family. Most of their victims were Kikuyu, you know, loyal Kikuyu. People forget that. It was a civil war as much as anything.' },
          { who: 'p-archive-calloway', text: 'My letter is on the table, if you want it.' },
        ], gives: ['s-archive-do-letter'] },
        { id: 'burning', label: 'Independence and the files', requires: ['s-archive-watch'], lines: [
          { who: 'p-archive-calloway', text: 'Yes. We were sent instructions. Certain files to be destroyed, a certificate to be signed. I did it in the yard behind the office, in an oil drum. I did not read them. One did not.' },
          { who: 'p-archive-calloway', text: 'I have not thought about that oil drum for fifty years.' },
        ], gives: ['k-archive-destroyed'] },
      ],
      present: [
        { source: 's-archive-sin', lines: [
          { who: 'p-archive-calloway', text: 'Griffith-Jones wrote that? To Baring? … Then it was not a few bad men.' },
          { who: 'p-archive-calloway', text: 'I wrote to the paper that there was no policy. I believed it. I see now that I was not in a position to know, and that someone made sure I was not.' },
        ], gives: ['k-archive-officials'] },
        { source: 's-archive-statement', lines: [
          { who: 'p-archive-calloway', text: 'Six years without trial. We called it rehabilitation. I did not visit the camps. I am not sure if that makes me innocent or only ignorant.' },
        ] },
        { source: 's-archive-hola-inquest', lines: [
          { who: 'p-archive-calloway', text: 'Hola. Everyone remembers Hola. We told ourselves it was the exception.' },
        ] },
      ],
      shrug: 'I really could not say. It was a long time ago.',
      barks: ['Sit in the shade.', 'Someone must speak for the men.'],
    },
    {
      id: 'p-archive-achieng',
      name: 'Mrs Grace Achieng',
      role: 'Archivist at the Kenya National Archives',
      composite: true,
      look: { skin: '#4a2e1e', robe: '#2a5a4a', trim: '#e8c060', hair: '#141010', hat: 'scarf', prop: 'book' },
      anchor: 'nairobi-archives',
      brief: 'A senior Kenyan archivist in her fifties, dignified and incisive. She regards the migrated files as Kenyan records taken from Kenya, and is pointed about the fact that historians in London will see them first. She also understands the ethical difficulty: the files name informers, loyalists and victims whose families still live side by side. She wants the files returned, opened carefully, and read alongside Kenyan memory.',
      greeting: [
        { who: 'p-archive-achieng', text: 'Karibu. You have come from London to ask a Kenyan archivist about Kenyan files that are in London. You will forgive me if I smile.' },
      ],
      topics: [
        { id: 'ownership', label: 'Whose files they are', lines: [
          { who: 'p-archive-achieng', text: 'They were made in Kenya, by the government of Kenya as it then was, about Kenyans. At independence they were taken away. Our new government inherited the shelves, not the files.' },
        ] },
        { id: 'ethics', label: 'Opening the files', requires: ['b-archive-migrated'], lines: [
          { who: 'p-archive-achieng', text: 'Open them, yes. But think. These files name men who informed, men who were loyalists, women who were abused. Their grandchildren live in the same villages. An archive is not only evidence. It is also other people’s secrets.' },
        ] },
        { id: 'memory', label: 'What Kenyans remember', lines: [
          { who: 'p-archive-achieng', text: 'For fifty years the official story in Britain was that the files did not exist, and in Kenya that we should not speak too much of the Emergency, because it divided families. The old people remembered anyway.' },
        ], gives: ['k-archive-survivors'] },
      ],
      present: [
        { source: 's-archive-catalogue', lines: [
          { who: 'p-archive-achieng', text: '“Migrated.” As though files grew wings. They were carried, in boxes, by people who knew what they were doing.' },
        ] },
        { source: 's-archive-watch', lines: [
          { who: 'p-archive-achieng', text: '“Used unethically by ministers of the successor government.” That is us. They decided we could not be trusted with our own history.' },
        ] },
        { source: 's-archive-anderson', lines: [
          { who: 'p-archive-achieng', text: 'Anderson reminds you it was also a Kikuyu civil war. That is true, and painful here. Do not let anyone use it to say the camps did not matter.' },
        ] },
      ],
      shrug: 'That I cannot help you with. Perhaps ask in London; they have the files.',
      barks: ['Karibu.', 'They were carried, not migrated.'],
    },
    {
      id: 'p-archive-njoroge',
      name: 'Mzee Joseph Njoroge',
      role: 'Veteran of the Emergency and a claimant',
      composite: true,
      look: { skin: '#4a2e1e', robe: '#4a4a52', trim: '#c8c0b0', hair: '#e0dcd8', hat: 'brimmed', prop: 'staff', elder: true },
      anchor: 'veterans-hall',
      brief: 'A Kikuyu elder in his eighties, detained without trial for six years in the 1950s, now one of many claimants. He speaks Kikuyu and some Swahili; his granddaughter interprets. He is formal, patient, sometimes wry, and does not describe what was done to him. What he wants is acknowledgement and the return of what was taken: years, land, name. He knows the camps from the inside and nothing about the archives; he was told for fifty years that the papers did not exist.',
      greeting: [
        { who: 'p-archive-njoroge', text: 'Through his granddaughter: “He greets you. He says many people come from England to look at him. He would like, this time, to be looked at properly.”' },
      ],
      topics: [
        { id: 'detention', label: 'His detention', lines: [
          { who: 'p-archive-njoroge', text: 'Through his granddaughter: “He was taken in 1954 and moved between camps for six years. He says the court has his statement and you may read it. He says he will not tell the worst of it again today. He has told it enough.”' },
        ], gives: ['s-archive-statement'] },
        { id: 'want', label: 'What he wants from the case', lines: [
          { who: 'p-archive-njoroge', text: 'Through his granddaughter: “He says: money is for his grandchildren. What he wants is for the government to say it happened. For fifty years they said there was no paper. Now there is paper.”' },
        ] },
        { id: 'files', label: 'The files', requires: ['b-archive-corroboration'], lines: [
          { who: 'p-archive-njoroge', text: 'Through his granddaughter: “He says the paper does not make it true. It was true in 1955. The paper only makes the English believe it.”' },
        ] },
      ],
      present: [
        { source: 's-archive-sin', lines: [
          { who: 'p-archive-njoroge', text: 'Through his granddaughter, after a long silence: “They wrote it down. He was told for fifty years that he imagined it. They wrote it down.”' },
        ], gives: ['k-archive-survivors'] },
        { source: 's-archive-do-letter', lines: [
          { who: 'p-archive-njoroge', text: 'Through his granddaughter: “He says Mau Mau also killed. He knows. His cousin was a loyalist. Both things are true. The Englishman wants only one.”' },
        ] },
      ],
      shrug: 'Through his granddaughter: “He says he does not know those things. He knows what happened to him.”',
      barks: ['He greets you.'],
    },
    {
      id: 'p-archive-wanjiru',
      name: 'Wanjiru Njoroge',
      role: 'Law student, interpreter for her grandfather',
      composite: true,
      look: { skin: '#5a3a24', robe: '#a83a3a', trim: '#e8e0d0', hair: '#141010', hat: 'none', prop: 'tablet' },
      anchor: 'hall-door',
      brief: 'A Nairobi law student of twenty-three who interprets for her grandfather and the other veterans. Sharp, impatient with condescension from anyone, British or Kenyan, and fiercely protective of the elders. She has read Elkins and Anderson and is sceptical of both for different reasons. She knows that the witness statements were taken carefully and that the elders were sometimes doubted for their age. She wants the files read with the elders, not about them.',
      greeting: [
        { who: 'p-archive-wanjiru', text: 'Another historian. Okay. Rule one: you talk to him, not to me. I only interpret. Rule two: if you ask him to describe the camps for your notes, I will refuse to translate.' },
      ],
      topics: [
        { id: 'statements', label: 'How the statements were taken', lines: [
          { who: 'p-archive-wanjiru', text: 'Slowly. In Kikuyu, with checking, dates against events everyone remembers. People say old men forget. They forget their glasses. They do not forget the camp at which they were held.' },
        ] },
        { id: 'historians', label: 'The historians', lines: [
          { who: 'p-archive-wanjiru', text: 'Elkins listened to the elders when nobody else did. Some of her numbers, I am not sure. Anderson knows the courts and reminds everyone it was a civil war too, which is true, and which my grandfather’s generation do not like to say aloud. Read both. Then come back and listen.' },
        ], gives: ['s-archive-elkins', 's-archive-anderson'] },
        { id: 'together', label: 'Files and elders together', requires: ['b-archive-corroboration'], lines: [
          { who: 'p-archive-wanjiru', text: 'The files say who ordered what. The elders say what it was like. Neither alone is the history. Write that in your Atlas, and spell his name right.' },
        ] },
      ],
      present: [
        { source: 's-archive-counts', lines: [
          { who: 'p-archive-wanjiru', text: 'Fifty thousand, or more, or less. My grandfather is not a decimal. But yes, the numbers matter. Get them right, and say how sure you are.' },
        ] },
        { source: 's-archive-mutua11', lines: [
          { who: 'p-archive-wanjiru', text: 'Arguable. A British court took fifty years to call my grandfather’s life arguable. I am a law student; I know it is a win. I also know it is an insult.' },
        ] },
      ],
      shrug: 'No idea. Ask him, not me.',
      barks: ['Talk to him, not me.', 'Spell his name right.'],
    },
  ],

  /* ---------------------------------------------------------- hotspots */
  hotspots: [
    { anchor: 'atlas-table', label: 'The last page of the Atlas', lines: [
      { who: 'narrator', text: 'The final page is headed “2011” and is almost blank. Halvorsen has drawn a grey box and labelled it “migrated”.' },
      { who: 'halvorsen', text: 'In the margin: “The silence was manufactured. Find out how.”' },
    ] },
    { anchor: 'judgment-board', label: 'Papers on the court board', lines: [
      { who: 'narrator', text: 'Notices of hearings, and a printed note on the government’s disclosure in Mutua and Others v Foreign and Commonwealth Office.' },
    ], gives: ['s-archive-disclosure'] },
    { anchor: 'hanslope-gate', label: 'The gate at Hanslope Park', lines: [
      { who: 'narrator', text: 'Wire, cameras and a barrier. A sign gives the site’s name and nothing else. Behind the fence, low buildings.' },
      { who: 'minerva', text: 'An archive no one can enter is not an archive. It is a store.' },
    ] },
    { anchor: 'hanslope-shelves', label: 'The boxes at Hanslope', requires: ['b-archive-existence'], lines: [
      { who: 'narrator', text: 'Grey boxes, typed labels: colony names and years. Dust undisturbed for decades. A box marked “Kenya: Emergency” sits beside one marked “Kenya: destruction”.' },
      { who: 'okafor', text: 'Follow the boxes. Who packed them, who shipped them, who signed for them, and who never asked.' },
    ], gives: ['s-archive-watch'] },
    { anchor: 'kew-catalogue', label: 'The FCO 141 catalogue', lines: [
      { who: 'narrator', text: 'A new series on the terminal: FCO 141. Long lists of file titles by territory, Kenya among the longest.' },
    ], gives: ['s-archive-catalogue'] },
    { anchor: 'file-table', label: 'An open file at Kew', requires: ['s-archive-catalogue'], lines: [
      { who: 'narrator', text: 'A buff file on foam supports. Inside, a carbon copy of a memorandum from the Attorney General of Kenya to the Governor, 1957.' },
    ], gives: ['s-archive-sin'] },
    { anchor: 'statement-table', label: 'Witness statements and press cuttings', requires: ['s-archive-statement'], lines: [
      { who: 'narrator', text: 'Typed statements in English with interpreters’ notes, and a folder of cuttings about Hola camp, 1959: a government statement, then an inquest.' },
    ], gives: ['s-archive-hola-statement', 's-archive-hola-inquest'] },
    { anchor: 'lectern', label: 'Offprints on the lectern', requires: ['b-archive-corroboration'], lines: [
      { who: 'narrator', text: 'Three offprints and a book: a demographer’s estimate, Anderson on the lost archives, and Trouillot on silences. Halvorsen’s slip in the Trouillot: “Every archive is a decision.”' },
    ], gives: ['s-archive-blacker', 's-archive-anderson11', 's-archive-trouillot'] },
    { anchor: 'archive-door', label: 'Okafor\'s table', requires: ['b-archive-migrated'], lines: [
      { who: 'okafor', text: 'Before anyone in the Council asks “how many?”, look at what each number is. I have put the figures side by side.' },
    ], gives: ['s-archive-counts'] },
  ],

  /* -------------------------------------------------------- hypotheses */
  hypotheses: [
    { id: 'h-archive-bungle', statement: 'The files were simply misplaced: a bureaucratic accident.' },
    { id: 'h-archive-concealment', statement: 'Officials deliberately destroyed, removed and concealed records at independence, and the silence was kept up afterwards.' },
    { id: 'h-archive-exaggerated', statement: 'Survivors and historians exaggerated the abuse, and the released files revise it downwards.', heldBy: 'p-archive-calloway' },
    { id: 'h-archive-complete', statement: 'With the release of the files, the record of the Emergency is now complete.', heldBy: 'vance' },
  ],

  /* --------------------------------------------------------- relations */
  relations: [
    { a: 's-archive-disclosure', b: 's-archive-anderson11', type: 'corroborates', why: 'The government’s own disclosure and an expert witness’s account agree that the files existed, were held at Hanslope, and had been closed to historians.' },
    { a: 's-archive-disclosure', b: 'h-archive-bungle', type: 'supports', why: 'On its own, a cache “found” in a government store looks like something mislaid.' },
    { a: 's-archive-watch', b: 's-archive-certificate', type: 'explains', why: 'The instructions set the criteria; the certificate shows them carried out, file by file.' },
    { a: 's-archive-watch', b: 'h-archive-bungle', type: 'undermines', why: 'Written instructions to destroy or remove embarrassing records, and to leave no trace, are policy, not accident.' },
    { a: 's-archive-watch', b: 'h-archive-concealment', type: 'supports', why: 'The selection rule: records that might embarrass the government were to be destroyed or brought to Britain.' },
    { a: 's-archive-anderson11', b: 'h-archive-concealment', type: 'supports', why: 'Anderson traces deliberate removal at independence followed by decades of institutional silence.' },
    { a: 's-archive-catalogue', b: 's-archive-filecover', type: 'explains', why: 'The series description tells you the files’ journey; the cover’s stamps and removal notes show it on one file.' },
    { a: 's-archive-sin', b: 's-archive-statement', type: 'corroborates', why: 'A survivor describes violence used to break detainees; the Attorney General’s memo shows such violence discussed, and its concealment advised, at the top.' },
    { a: 's-archive-sin', b: 'h-archive-exaggerated', type: 'undermines', why: 'The colonial government’s own law officer discussed the violence and urged secrecy. The files do not revise abuse downwards.' },
    { a: 's-archive-hola-inquest', b: 's-archive-hola-statement', type: 'contradicts', why: 'The first statement blamed contaminated water; the inquest found the detainees were beaten to death.' },
    { a: 's-archive-hola-inquest', b: 'h-archive-exaggerated', type: 'undermines', why: 'An official inquest found deaths from violence in a detention camp, contradicting the government’s first account.' },
    { a: 's-archive-do-letter', b: 'h-archive-exaggerated', type: 'supports', why: 'A former officer insists abuses were the work of a few undisciplined men, not policy.' },
    { a: 's-archive-elkins', b: 's-archive-sin', type: 'corroborates', why: 'Elkins, writing before the files were released, described systematic violence in the camps; the memo shows it known and concealed at the top.' },
    { a: 's-archive-blacker', b: 's-archive-elkins', type: 'contradicts', why: 'Blacker’s demographic estimate of around 50,000 excess deaths contradicts the highest totals associated with Elkins’s argument.' },
    { a: 's-archive-anderson', b: 's-archive-do-letter', type: 'corroborates', why: 'On one point only: Anderson also stresses Mau Mau’s killing of loyalists and the civil war among Kikuyu. He does not share the letter’s denial of policy.' },
    { a: 's-archive-certificate', b: 'h-archive-complete', type: 'undermines', why: 'Files listed as burned cannot be recovered. The released archive is what survived a selection.' },
    { a: 's-archive-counts', b: 'h-archive-complete', type: 'undermines', why: 'The totals of detention and death remain disputed precisely because the records that would settle them were destroyed or never made.' },
    { a: 's-archive-trouillot', b: 's-archive-watch', type: 'explains', why: 'Trouillot’s silences at the assembling of archives: here the assembling was done by the people the records accused.' },
    { a: 's-archive-mutua12', b: 's-archive-disclosure', type: 'explains', why: 'The court allowed the old claims to proceed largely because the disclosed documents made a fair trial possible.' },
  ],

  /* ----------------------------------------------------- breakthroughs */
  breakthroughs: [
    { id: 'b-archive-existence', title: 'The files existed all along', text: 'A lawsuit and persistent historians forced the government to disclose files it had held at Hanslope Park for decades. The silence was not an absence of evidence.', when: ['s-archive-disclosure|s-archive-anderson11|corroborates'], resolves: ['hanslope'] },
    { id: 'b-archive-migrated', title: 'Migrate or destroy', text: 'At independence, officials selected records by how much they might embarrass Britain: some burned, some carried home, none left for Kenya. The surviving archive is a selection made by the people it describes.', when: ['s-archive-watch|s-archive-certificate|explains', 's-archive-catalogue|s-archive-filecover|explains'], resolves: ['kew'] },
    { id: 'b-archive-corroboration', title: 'Files and survivors test each other', text: 'The Attorney General’s memo and the Hola inquest confirm, from inside the colonial record, what survivors had said for fifty years. The documents did not make it true; they made it undeniable.', when: ['s-archive-sin|s-archive-statement|corroborates', 's-archive-hola-inquest|s-archive-hola-statement|contradicts'], resolves: ['court'] },
    { id: 'b-archive-debate', title: 'What the files settle, and what they do not', text: 'The files settle that abuse was systematic and concealed at a high level. They do not settle how many were detained or died: on that, Elkins, Anderson and Blacker still differ, and the evidence that might decide it was burned.', when: ['s-archive-blacker|s-archive-elkins|contradicts', 's-archive-elkins|s-archive-sin|corroborates'], resolves: ['nairobi'] },
    { id: 'b-archive-atlas', title: 'The Atlas is complete', text: 'Every page now says what is known, what is inferred, what is disputed and what is invented, and the last page says how an archive can be made to fall silent.', when: ['d-archive-surfacing', 'd-archive-show', 'd-archive-debate', 's-archive-trouillot|s-archive-watch|explains'], resolves: ['atlas'] },
  ],

  /* -------------------------------------------------------- deductions */
  deductions: [
    {
      id: 'd-archive-surfacing',
      title: 'How the files surfaced',
      template: 'At independence officials {0} some files and {1} others to Britain. They lay at {2} until {3} forced their disclosure.',
      blanks: [
        { accept: ['k-archive-destroyed'], category: 'action' },
        { accept: ['k-archive-migrated'], category: 'action' },
        { accept: ['k-archive-hanslope'], category: 'place' },
        { accept: ['k-archive-claimants'], category: 'person' },
      ],
      requires: ['b-archive-existence'],
      solved: 'A silence in an archive can be manufactured, and kept up by habit long after the decision that made it.',
    },
    {
      id: 'd-archive-show',
      title: 'What the files show',
      template: 'The files corroborate {0} on {1}; a law officer advised that “if we are going to sin, we must {2}”. But they cannot settle {3}.',
      blanks: [
        { accept: ['k-archive-survivors'], category: 'person' },
        { accept: ['k-archive-abuse'], category: 'thing' },
        { accept: ['k-archive-sin-quietly'], category: 'action' },
        { accept: ['k-archive-toll'], category: 'quantity' },
      ],
      requires: ['b-archive-corroboration'],
      solved: 'Testimony and documents test each other. Each confirms the other where they meet, and each is silent where the other speaks.',
    },
    {
      id: 'd-archive-debate',
      title: 'The historians’ debate',
      template: 'Elkins argued for {0}; Anderson studied {1}; {2}, a demographer, put excess deaths at {3}.',
      blanks: [
        { accept: ['k-archive-gulag'], category: 'thing' },
        { accept: ['k-archive-trials'], category: 'thing' },
        { accept: ['k-archive-blacker'], category: 'person' },
        { accept: ['k-archive-50k'], category: 'quantity' },
      ],
      requires: ['b-archive-debate'],
      solved: 'Different sources, different methods, different numbers: the disagreement is about scale and emphasis, not about whether the abuse happened.',
    },
  ],

  /* -------------------------------------------------------- judgements */
  judgements: [
    { id: 'j-archive-held', statement: 'The British government held colonial files on the Emergency at Hanslope Park that had been closed to historians for decades.', accept: ['established'], why: 'The government disclosed them in court in 2011 and later transferred them to The National Archives.' },
    { id: 'j-archive-deliberate', statement: 'Records were deliberately destroyed or removed from Kenya at independence.', accept: ['established', 'strong'], why: 'Instructions and destruction certificates survive in the migrated archive itself.' },
    { id: 'j-archive-systematic', statement: 'Abuse of detainees during the Emergency was systematic and known at senior levels of the colonial government.', accept: ['strong'], why: 'The Attorney General’s memo, the Hola findings and the released files corroborate survivors and historians. “Systematic” is an interpretation, strongly supported.' },
    { id: 'j-archive-bungle', statement: 'The files’ long concealment after independence was purely accidental.', accept: ['unsupported'], why: 'The removal was deliberate; the later silence may owe much to habit, but “purely accidental” ignores the policy that put the files there.' },
    { id: 'j-archive-toll', statement: 'Deaths in the Emergency ran into the hundreds of thousands.', accept: ['uncertain'], why: 'Proposed by some, contradicted by Blacker’s demographic estimate; the records that might decide it were destroyed or never made.' },
    { id: 'j-archive-complete', statement: 'The released files now give a complete record of the Emergency.', accept: ['unsupported'], why: 'Destruction certificates list files that no longer exist, and many events were never recorded.' },
  ],

  /* ----------------------------------------------------------- seminar */
  seminar: {
    id: 'sem-archive',
    title: 'The Manufactured Silence',
    question: 'What do the migrated archives prove about the Kenya Emergency, and what do they teach about archives themselves?',
    briefing: [
      'From 1952 to 1960 Britain fought the Mau Mau rising under emergency rule and detained tens of thousands without trial. In 2011, during a lawsuit by Kenyan survivors, the government disclosed files held at Hanslope Park; they were released as FCO 141 from 2012.',
      'Elkins (2005), from survivors and scattered records, described a “gulag” of camps. Anderson (2005), from the trials, described a dirty war and a Kikuyu civil war. Blacker (2007) estimated excess deaths at around 50,000. Banton (2012) and Anderson (2011) studied how records were destroyed, migrated and concealed.',
      'Trouillot (1995) argued that silences enter history at every stage, from the making of sources to the making of history.',
    ],
    positions: [
      { id: 'pos-archive-vindicated', text: 'The files vindicate the historians completely: the record is now complete and the debate is over.', defensible: false, note: 'They confirm systematic abuse; they do not settle the numbers, and they are what survived a selection.' },
      { id: 'pos-archive-confirm', text: 'The files confirm systematic abuse and its concealment, settle that the silence was manufactured, and leave the scale disputed.', defensible: true, note: 'The strongest position: it states what is proven, what is not, and why.' },
      { id: 'pos-archive-routine', text: 'Weeding files at independence was routine records management, and the files add little to what was known.', defensible: false, note: 'The criteria were political, the concealment lasted decades, and the files changed a court case and a government’s position.' },
      { id: 'pos-archive-distrust', text: 'An archive selected by the perpetrators cannot be trusted at all; only survivors’ testimony should be used.', defensible: false, note: 'The archive’s bias runs in a known direction: what survives against the selectors’ interest is especially strong evidence.' },
    ],
    rounds: [
      {
        by: 'vance',
        objection: 'I have read the files. They prove Elkins right. I am publishing my chapter: the record is complete, the debate is over. Why are you still hedging?',
        evidence: 's-archive-sin',
        responses: [
          { move: 'distinguish', text: 'They prove systematic abuse and its concealment, as she argued, but not her largest numbers, and burned files can never be recovered.', quality: 2, reply: 'Fair, and I concede it. I will change “complete” to “transformed”. I am still publishing first.' },
          { move: 'concede', text: 'You are right; the files settle the matter, and continuing to hedge now would only give comfort to the deniers of colonial violence.', quality: 0, reply: 'Fear of misuse is not a reason to claim more than the evidence shows. Overclaiming gives deniers their best opening.' },
          { move: 'dismiss', text: 'Your chapter is quick and quantitative as usual, and the files are far too new for anyone to draw conclusions from them yet.', quality: 0, reply: 'Some conclusions are already secure. Refusing them all is as careless as claiming them all.' },
          { move: 'evidence', text: 'The destruction certificates list files that no longer exist, so the record cannot be complete, whatever the surviving files prove.', quality: 1, reply: 'Right about completeness. Now say what the files do prove, so you are not simply hedging.' },
        ],
      },
      {
        by: 'tavernier',
        objection: 'Every departing administration weeds its files. Is it not anachronistic to call routine records management at independence a “cover-up”?',
        evidence: 's-archive-watch',
        responses: [
          { move: 'evidence', text: 'Not when the criteria were embarrassment to Britain and distrust of the new government, with no trace to be left; that is policy.', quality: 2, reply: 'Well argued from the document. The criteria, not the act of weeding, make the difference.', revise: 'pos-archive-confirm' },
          { move: 'concede', text: 'Fair: weeding was normal practice, so we should describe what happened as records management rather than as concealment.', quality: 0, reply: 'You have accepted the routine framing without testing it against the instructions you hold.' },
          { move: 'restate', text: 'It was a cover-up because the files concerned abuses, and anything that hides abuses is a cover-up by definition.', quality: 0, reply: 'Circular. Show what made this disposal different from ordinary weeding.' },
          { move: 'qualify', text: 'It may have begun as routine, though the decades of silence afterwards look more like concealment than housekeeping.', quality: 1, reply: 'A fair point on the later silence, but the instructions themselves were not routine. Read them again.' },
        ],
      },
      {
        by: 'wren',
        objection: 'Testimony given sixty years on, in a compensation claim, by people with money at stake. How much weight can it bear?',
        evidence: 's-archive-statement',
        responses: [
          { move: 'evidence', text: 'As much as corroboration allows: where the memo, the Hola findings and the files meet it, the testimony stands.', quality: 2, reply: 'Yes. Not faith in witnesses, nor suspicion of them: tests.' },
          { move: 'dismiss', text: 'Questioning survivors’ testimony is itself a form of denial, so historians should simply accept what the claimants say.', quality: 0, reply: 'Testing testimony honours it. Untested, it is easier for deniers to dismiss.' },
          { move: 'concede', text: 'Very little, then; memory fades and money distorts, so the case should rest on documents alone and not on the witnesses.', quality: 0, reply: 'Documents chosen by the perpetrators, alone? Each kind of evidence needs the other.' },
          { move: 'distinguish', text: 'Memory is weak on dates and numbers but strong on experience, so we should use the statements for what detention was like.', quality: 1, reply: 'A useful distinction, but corroborated facts in testimony are usable too. Do not undersell it.' },
        ],
      },
      {
        by: 'okafor',
        objection: 'Follow the incentives. For fifty years officials told researchers nothing could be found. Conspiracy, or bungle? Which is it?',
        evidence: 's-archive-anderson11',
        responses: [
          { move: 'qualify', text: 'Both, at different stages: a deliberate removal at independence, then a habit of not looking that suited the institution.', quality: 2, reply: 'Good. You refused a false choice and gave each stage its own explanation.' },
          { move: 'restate', text: 'Conspiracy, plainly, since the files were hidden on purpose and the government repeatedly denied that they existed.', quality: 0, reply: 'Each denial may have been honest about where its writer looked. Show intent at each stage, not only the first.' },
          { move: 'concede', text: 'Bungle, then, since no document shows anyone deciding to hide the files after independence, only a failure to look.', quality: 0, reply: 'You have forgotten the decision that put them at Hanslope in the first place.' },
          { move: 'evidence', text: 'The disposal instructions show the removal was deliberate, which answers the question for the period around independence.', quality: 1, reply: 'Right for the first stage. Now explain the next fifty years.' },
        ],
      },
      {
        by: 'sato',
        objection: 'You want everything opened. These files name informers, loyalists and victims whose families still live side by side. Is total openness ethical?',
        responses: [
          { move: 'distinguish', text: 'Open them to Kenyans and researchers, with care over living people’s names and with Kenyan archivists involved.', quality: 2, reply: 'Thoughtful. An archive is evidence and also other people’s secrets; you held both.' },
          { move: 'dismiss', text: 'History must be open without exception, and any restriction on access is simply another form of the concealment we have exposed.', quality: 0, reply: 'Protecting a victim’s privacy is not the same as protecting a perpetrator. Distinguish them.' },
          { move: 'concede', text: 'Then the files should stay closed until everyone named in them has died, to protect the families who still live together.', quality: 0, reply: 'That would hand the selectors a second victory and deny survivors their acknowledgement.' },
          { move: 'clarify', text: 'By opening the files I meant releasing them to The National Archives in London, as the government is now doing.', quality: 1, reply: 'Release in London is a start. Ask who can reach Kew, and whose records these were.' },
        ],
      },
    ],
    synthesis: [
      'Argument: you stated what the files prove, what they do not, and why, and you refused false choices.',
      'Ethics: you treated survivors with respect, tested their testimony, and weighed openness against privacy.',
      'Historiography: you placed Elkins, Anderson and Blacker in a debate about scale, not about whether abuse happened, and read the archive itself as evidence.',
    ],
    scholars: [
      { name: 'Caroline Elkins', work: 'Imperial Reckoning: The Untold Story of Britain’s Gulag in Kenya', year: 2005, position: 'A vast detention system used systematic violence; far more were detained and died than official figures admit.' },
      { name: 'David Anderson', work: 'Histories of the Hanged', year: 2005, position: 'Through the trials: a dirty war on both sides and a Kikuyu civil war, with more than a thousand hanged.' },
      { name: 'John Blacker', work: 'The Demography of Mau Mau', year: 2007, position: 'Census evidence suggests around 50,000 excess deaths, far fewer than the highest estimates.' },
      { name: 'Mandy Banton', work: 'Destroy? “Migrate”? Conceal?', year: 2012, position: 'At independence Britain systematically destroyed, removed and concealed sensitive colonial records.' },
      { name: 'Michel-Rolph Trouillot', work: 'Silencing the Past', year: 1995, position: 'Silences enter history at the making of sources, archives, narratives and history itself.' },
    ],
  },

  /* ---------------------------------------------------------- transfer */
  transfer: {
    id: 'tr-archive',
    title: 'A statement to Parliament (June 2013)',
    source: {
      id: 's-archive-hague',
      title: 'The Foreign Secretary’s statement on the settlement of the Mau Mau claims',
      kind: 'testimony',
      authenticity: 'authentic-paraphrase',
      creator: 'William Hague, Foreign Secretary',
      date: '6 June 2013',
      place: 'House of Commons, London',
      audience: 'Parliament, Kenya and the public',
      purpose: 'To announce the settlement of the claims',
      provenance: 'Recorded in Hansard and published by the Foreign and Commonwealth Office.',
      translation: 'Paraphrase of the statement. Not verbatim; read Hansard for its exact terms.',
      text: 'Paraphrase. The government recognises that Kenyans were subjected to torture and other ill-treatment at the hands of the colonial administration, and sincerely regrets that these abuses took place. It will pay a settlement to 5,228 claimants, £19.9 million in all including costs, and support the construction of a memorial in Nairobi. It does not accept legal liability on behalf of the government or taxpayers today for the actions of the colonial administration.',
      probes: [
        { id: 'balance', question: 'What is the statement balancing?', answer: 'Acknowledgement and regret on one side, refusal of legal liability on the other. Read what it admits as carefully as what it declines.' },
      ],
    },
    judgements: [
      { id: 'tj-archive-recognised', statement: 'In 2013 the British government recognised that Kenyans were tortured by the colonial administration.', accept: ['established'], why: 'The statement says so in Parliament.' },
      { id: 'tj-archive-liability', statement: 'The statement accepted legal liability for the colonial administration’s actions.', accept: ['unsupported'], why: 'It explicitly declined legal liability.' },
      { id: 'tj-archive-all', statement: 'The settlement compensated all victims of abuse during the Emergency.', accept: ['unsupported'], why: 'It covered the claimants in the litigation, a few thousand people. Many victims had died or did not claim.' },
      { id: 'tj-archive-cause', statement: 'The litigation and the released files helped bring about the statement.', accept: ['strong'], why: 'The statement settled that litigation, which the files had strengthened; but governments rarely state all their reasons, so strong, not established.' },
    ],
    nextStep: [
      { text: 'Read the court judgments and the released files that the statement answers, to see what it concedes and what it leaves unsaid.', best: true, feedback: 'Yes. A statement of regret is best read against the evidence that compelled it.' },
      { text: 'Compare its wording with other governments’ apologies for colonial violence, in order to rank how far this one went.', best: false, feedback: 'Comparison can help later, but first establish what this statement responds to and concedes.' },
      { text: 'Treat the statement as the final official account of the Emergency, and use it to settle the remaining disputes.', best: false, feedback: 'A political statement settles a lawsuit, not a historical debate. It says nothing about numbers.' },
      { text: 'Survey public reactions in Britain and Kenya to the statement, to measure how far it changed views of the Emergency.', best: false, feedback: 'Reactions are worth studying, but they will not tell you what the statement itself admits or why.' },
    ],
  },

  /* ---------------------------------------------------------- epilogue */
  epilogue: [
    { who: 'wren', text: 'Abuse, systematic and concealed: secure. The silence: manufactured, then kept up by habit. The scale: still disputed, because the evidence that might settle it was burned. That is the last page.' },
    { who: 'vance', text: 'I changed “complete” to “transformed”. You were right about that and I was right to publish. My Atlas is out tomorrow. Yours, I hear, is finished too.' },
    { who: 'sato', text: 'Two Atlases. That is one more than the Council wanted, and one fewer than the truth deserves.' },
    { who: 'okafor', text: 'Twelve pages, Reader. Every one of them says what we know, how we know it, and where we stop knowing.' },
    { who: 'tavernier', text: 'Halvorsen asked us to finish it, and not the way they wanted. I believe that is what you have done.' },
    { who: 'provost', text: 'The Council has received two complete Atlases, and they do not agree. So be it. The Council will hear you both. It convenes the Viva.' },
    { who: 'minerva', text: 'You will defend your Atlas before the schools of the Archive: every certainty you claimed, every concession you made, every uncertainty you dared to leave on the page. Rest first. Then come to the seminar room.' },
  ],

  apparatus: {
    established: [
      'Britain fought the Mau Mau rising under emergency rule from 1952 to 1960 and detained tens of thousands without trial.',
      'In 2011, during litigation by Kenyan survivors, the government disclosed colonial files held at Hanslope Park.',
      'Records were destroyed and removed at independence; the surviving migrated files were released as FCO 141 from 2012.',
      'In 1959 eleven detainees were beaten to death at Hola; the first official account blamed contaminated water.',
      'The High Court allowed the claims to proceed in 2011 and 2012; the government settled in 2013 without accepting liability.',
    ],
    inferred: [
      'That the silence after independence owed much to institutional habit as well as to the original policy.',
      'That the destroyed files bore on the questions still disputed, such as the totals of detention and death.',
    ],
    disputed: [
      'The numbers detained and killed during the Emergency (Elkins, Anderson, Blacker and others).',
      'How far the Emergency should be told as a colonial war, a civil war, or both.',
      'How open the files should be, given the living people they name.',
    ],
    fictional: [
      'Ms Hart, Mr Rudd, Dr Mehta, Mr Calloway, Mrs Achieng, Mzee Njoroge and Wanjiru are composites.',
      'The witness statement, the district officer’s letter, the disposal instruction, the destruction certificate and the file cover are composites.',
      'Vance’s Atlas and the Council’s Viva belong to the Archive’s story.',
    ],
  },
};

export default migrated;
