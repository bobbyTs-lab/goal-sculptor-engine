/**
 * Age X investigation: "The Compensation Ledger". London and Jamaica,
 * 1834–1840s. Expands the v3 archive search (age10, station d10-ledger) and
 * keeps its safeguards: records sit with the body that made them; the
 * Commission named claimants; the enslaved received nothing; most were bound
 * as unpaid apprentices until 1838. The estate, the claim, the counterclaim,
 * the award, the payment entry and every named character are composites.
 */
import type { Investigation } from '../types';

const DRAPER = { author: 'Nicholas Draper', work: 'The Price of Emancipation: Slave-Ownership, Compensation and British Society at the End of Slavery', year: 2010 };
const HALL = { author: 'Catherine Hall, Nicholas Draper, Keith McClelland, Katie Donington and Rachel Lang', work: 'Legacies of British Slave-ownership: Colonial Slavery and the Formation of Victorian Britain', year: 2014 };
const EWILLIAMS = { author: 'Eric Williams', work: 'Capitalism and Slavery', year: 1944 };
const DRESCHER = { author: 'Seymour Drescher', work: 'Econocide: British Slavery in the Era of Abolition', year: 1977 };
const JWILLIAMS = { author: 'James Williams', work: 'A Narrative of Events, since the First of August, 1834, by James Williams, an Apprenticed Labourer in Jamaica', year: 1837 };
const PATON = { author: 'Diana Paton (ed.)', work: 'A Narrative of Events, since the First of August, 1834, by James Williams, an Apprenticed Labourer in Jamaica', year: 2001 };
const HOLT = { author: 'Thomas C. Holt', work: 'The Problem of Freedom: Race, Labor, and Politics in Jamaica and Britain, 1832–1938', year: 1992 };
const BUTLER = { author: 'Kathleen Mary Butler', work: 'The Economics of Emancipation: Jamaica and Barbados, 1823–1843', year: 1995 };
const TNA = { author: 'The National Archives, Kew', work: 'Records of the Slave Compensation Commission (series T 71) and of the National Debt Office (series NDO 4)', year: 1833, locator: 'T 71; NDO 4' };
const ACT = { author: 'Parliament of the United Kingdom', work: 'An Act for the Abolition of Slavery throughout the British Colonies (Slavery Abolition Act)', year: 1833, locator: '3 & 4 Will. IV, c. 73' };

const ledger: Investigation = {
  id: 'compensation-ledger',
  title: 'The Compensation Ledger',
  age: 10,
  map: 'age10-compensation-ledger',
  setting: 'London and Jamaica · 1834–1840s',
  anchors: [
    { id: 'commons-gallery', describe: 'Westminster: the public gallery of the House of Commons, a printed copy of the 1833 Act on the rail.' },
    { id: 'commission-office', describe: 'The office of the Slave Compensation Commission in London: high desks, ledgers, pigeonholes labelled by colony. Mr Pell stands at the counter.' },
    { id: 'claims-shelves', describe: 'Tall shelves of bound claim registers in the Commission office, one volume per colony, Jamaica the thickest.' },
    { id: 'waiting-bench', describe: 'A wooden bench outside the Commission’s hearing room where claimants and their agents wait. Mrs Ashby sits here.' },
    { id: 'ndo-counter', describe: 'The City: the counter of the National Debt Office, brass grilles, a clock, clerks with ledgers. Mr Venn works here.' },
    { id: 'payment-ledger', describe: 'A great bound register of payments on a sloping desk behind the National Debt Office counter.' },
    { id: 'merchant-house', describe: 'A merchant house in the City with a brass plate, “Thorne, Bligh and Co., West India Merchants”. Mr Thorne stands in the doorway.' },
    { id: 'loan-room', describe: 'A panelled Treasury room with a long table; on it, the contract for the loan of 1835 under a glass weight.' },
    { id: 'attorney-office', describe: 'Jamaica: a planter’s attorney’s office in a timber house with jalousie shutters, estate maps pinned to the walls. Mr Fraser sits at his desk.' },
    { id: 'provision-ground', describe: 'Jamaica: hillside provision grounds above the cane, yams and plantains, a thatched house. Eliza Burke works here.' },
    { id: 'estate-book', describe: 'A plantation book open on a table on the great house veranda, columns of names and valuations.' },
    { id: 'magistrate-court', describe: 'A whitewashed courthouse with a bench and a table where a special magistrate hears complaints. Captain Roe sits here.' },
    { id: 'treadmill', describe: 'The yard of a house of correction: a long wooden treadmill under a roof, a bar to hold, a driver’s stool.' },
    { id: 'chapel-steps', describe: 'The steps of a mission chapel; a London pamphlet, much handled, lies on the bench.' },
    { id: 'atlas-table', describe: 'The Archive annex: Halvorsen’s Atlas open at a page headed “1835”, one line crossed out in green ink.' },
    { id: 'lectern', describe: 'An Archive lectern with a stack of books under a brass weight, slips of Halvorsen’s notes between the pages.' },
  ],
  sketchRegions: ['westminster', 'city', 'estate', 'workhouse', 'atlas'],
  artDirection:
    'Two halves joined by a painted Atlantic. London (regions westminster and city) is grey and gaslit, wet stone, soot, stovepipe hats, clerks under green lamps, the dome of St Paul’s through fog; the National Debt Office and the merchant house sit in narrow City streets, the Commission office in Westminster near the river. Jamaica (regions estate and workhouse) is hot green and gold: cane pieces, a sugar works with a chimney, a great house on a rise, provision grounds on steep hills, thatched houses, a whitewashed courthouse, and the stone yard of a house of correction with its treadmill under a shed roof. Afternoon light in both, rain in London, heat haze in Jamaica. People: clerks, merchants, a widow in mourning grey in London; in Jamaica, apprentices in osnaburg cloth and head-wraps, a Scottish attorney, a special magistrate in a blue coat, mission congregants. The Archive annex (region atlas) is a quiet corner with Halvorsen’s Atlas. Sketch regions start in sepia and fill with colour as they resolve.',
  premise: [
    { who: 'minerva', text: 'Gaslight and ledger dust, Reader. London, 1835. Two years ago Parliament abolished slavery in most of Britain’s colonies and voted twenty million pounds in compensation.' },
    { who: 'tavernier', text: 'The Council’s draft for the Canon reads: “Britain paid twenty million pounds to free the slaves.” A handsome sentence. My task, and now yours, is to see whether it survives the records.' },
    { who: 'tavernier', text: 'Halvorsen tried before us. Look at her page. She wrote, “The twenty million went to the planters of Jamaica,” and then struck it through. Beneath, in a later ink: “Wrong. Look again at who was paid.”' },
    { who: 'minerva', text: 'The estate, the claim and the people you will meet are composites modelled on real records. The Act, the loan, the Commission, the National Debt Office and the Narrative of James Williams are real.' },
    { who: 'tavernier', text: 'Records sit with the body that made them. Begin where the money was promised: Westminster.' },
  ],
  goals: [
    { text: 'Read what the 1833 Act promised, and to whom', done: 's-ledger-act' },
    { text: 'Separate the four bodies: Parliament, Treasury, Commission, Debt Office', done: 'b-ledger-layers' },
    { text: 'Follow one estate’s award to the person who was paid', done: 'b-ledger-creditor' },
    { text: 'Test Halvorsen’s correction against the whole record', done: 'b-ledger-britain' },
    { text: 'Find out what “free” meant on the estate after 1834', done: 'b-ledger-apprentice' },
    { text: 'Revise the Canon’s sentence, and say what the records cannot show', done: 'b-ledger-revision' },
    { text: 'Defend your account at the seminar', done: 'seminar' },
    { text: 'Try your method on a document you have not seen', done: 'transfer' },
  ],
  skills: ['historiography', 'sourcing', 'evidence', 'perspective', 'ethics'],

  /* ------------------------------------------------------------ claims */
  claims: [
    { id: 'c-ledger-act', text: 'The Abolition Act of 1833 ended slavery in most British colonies from 1 August 1834.', status: 'consensus', sources: [ACT, DRAPER] },
    { id: 'c-ledger-apprentice', text: 'Most of the formerly enslaved were bound as unpaid “apprentices” to their former owners for much of the week; the system ended in 1838.', status: 'consensus', sources: [ACT, HOLT] },
    { id: 'c-ledger-20m', text: 'Parliament voted £20 million to compensate slave-owners for the loss of the people they held as property. The enslaved received nothing.', status: 'consensus', sources: [ACT, DRAPER] },
    { id: 'c-ledger-loan', text: 'In 1835 the Treasury raised £15 million of the compensation through a loan underwritten by a syndicate led by Nathan Mayer Rothschild and Moses Montefiore.', status: 'consensus', sources: [DRAPER] },
    { id: 'c-ledger-commission', text: 'The Slave Compensation Commission, set up under the Act, valued the enslaved people held in each colony, heard claims and counterclaims, and awarded the money.', status: 'consensus', sources: [DRAPER, TNA] },
    { id: 'c-ledger-ndo', text: 'The National Debt Office paid the awards; its registers record the payee and the sum, often with a London agent or bank receiving on the payee’s behalf.', status: 'consensus', sources: [TNA, DRAPER] },
    { id: 'c-ledger-census', text: 'The Commission’s claims form a near-complete census of slave-ownership in the British colonies in the 1830s.', status: 'strong', sources: [DRAPER, HALL], note: 'Near-complete, not complete: it records claimants, who were not always the people who ultimately benefited.' },
    { id: 'c-ledger-creditors', text: 'Creditors, especially merchants and bankers in Britain who had lent on mortgages, counterclaimed against owners and often received awards.', status: 'consensus', sources: [DRAPER, BUTLER] },
    { id: 'c-ledger-half', text: 'Roughly half the compensation went to people living in Britain, absentee owners and creditors among them; the rest went to residents of the colonies.', status: 'strong', sources: [DRAPER, HALL], note: 'The share depends on how residence and beneficial ownership are classified.' },
    { id: 'c-ledger-agents', text: 'Many awards were collected in London by agents, who charged a commission.', status: 'strong', sources: [DRAPER] },
    { id: 'c-ledger-diversity', text: 'Claimants ranged from great absentee proprietors to small owners in the colonies, and included many women.', status: 'strong', sources: [DRAPER, HALL] },
    { id: 'c-ledger-lbs', text: 'Historians at University College London built the Legacies of British Slavery database from the Commission’s records.', status: 'consensus', sources: [HALL] },
    { id: 'c-ledger-jwilliams', text: 'James Williams, an apprentice in Jamaica, described punishments under apprenticeship, including flogging and the treadmill in a house of correction, in a Narrative published in London in 1837 by abolitionists.', status: 'consensus', sources: [JWILLIAMS, PATON] },
    { id: 'c-ledger-magistrates', text: 'Special magistrates, many sent from Britain, were appointed to oversee apprenticeship and to hear complaints and order punishments.', status: 'consensus', sources: [HOLT, PATON] },
    { id: 'c-ledger-williams-thesis', text: 'Eric Williams argued that slavery’s profits aided British industrialisation and that abolition followed slavery’s economic decline.', status: 'disputed', sources: [EWILLIAMS] },
    { id: 'c-ledger-drescher', text: 'Seymour Drescher showed that the British slave economy was still expanding when the trade was abolished, and stressed popular mobilisation.', status: 'disputed', sources: [DRESCHER] },
    { id: 'c-ledger-hall', text: 'Hall and her colleagues argue that slave-ownership and compensation were woven into the commercial, political and cultural formation of Victorian Britain.', status: 'disputed', sources: [HALL], note: 'A strong interpretation, debated chiefly over the scale of the economic effects.' },
    { id: 'c-ledger-holt', text: 'Holt traced how freedom after 1834 was contested in Jamaica, as planters and the state sought to keep the formerly enslaved working on the estates.', status: 'strong', sources: [HOLT] },
    { id: 'c-ledger-butler', text: 'Butler found that in Jamaica and Barbados much compensation money went to settle planters’ debts to merchants.', status: 'strong', sources: [BUTLER] },
    { id: 'c-ledger-records', text: 'The Commission’s papers survive at The National Archives, Kew, in series T 71, and the Debt Office’s payment registers in series NDO 4.', status: 'consensus', sources: [TNA] },
    { id: 'c-ledger-fiction', text: 'The Mount Concord estate, its claim, the counterclaim, the award, the payment entry, the attorney’s letter and every named character are composites.', status: 'fiction', sources: [], note: 'Each is modelled on the kinds of record described by Draper and Hall and on the people the records show.' },
  ],

  /* ----------------------------------------------------------- sources */
  sources: [
    {
      id: 's-ledger-act',
      title: 'The Slavery Abolition Act (1833)',
      kind: 'legal',
      authenticity: 'authentic-paraphrase',
      creator: 'The Parliament of the United Kingdom',
      date: 'August 1833',
      place: 'Westminster',
      audience: 'The colonies, their governors and courts, and the British public',
      purpose: 'To end colonial slavery on terms Parliament and the slave-owning interest would accept',
      provenance: 'A public Act, printed and distributed; text in the statute books (3 & 4 Will. IV, c. 73).',
      translation: 'Paraphrase of the Act’s main provisions. Not verbatim.',
      text: 'Paraphrase. From 1 August 1834 slavery is abolished throughout most of the British colonies. Persons formerly enslaved shall become apprenticed labourers, bound to work for their former owners for a term of years. A sum of £20 million shall be granted to compensate the persons entitled to the enslaved, to be apportioned among the colonies and among claimants by commissioners appointed for the purpose.',
      probes: [
        { id: 'whom', question: 'Who is compensated, in the Act’s words?', answer: '“The persons entitled”: owners, and anyone with a legal interest in the enslaved as property. The people freed are not among them.', gives: ['k-ledger-parliament'] },
        { id: 'free', question: 'Does the Act make people free on 1 August 1834?', answer: 'It abolishes slavery and in the same breath makes most of the formerly enslaved apprentices, bound to unpaid work. The word “abolition” and the condition of the people diverge on the first day.', gives: ['k-ledger-apprentices'] },
      ],
      gives: ['k-ledger-parliament', 'k-ledger-20m'],
      claims: ['c-ledger-act', 'c-ledger-apprentice', 'c-ledger-20m'],
    },
    {
      id: 's-ledger-loan',
      title: 'The contract for the loan of £15 million (1835)',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'HM Treasury and a syndicate led by Nathan Mayer Rothschild and Moses Montefiore',
      date: '1835',
      place: 'London',
      audience: 'The Treasury, the contractors and investors in government stock',
      purpose: 'To raise most of the compensation money by issuing new government securities',
      provenance: 'Treasury papers on the loan; the terms were reported to Parliament and in the press.',
      translation: 'Paraphrase of the loan’s terms as summarised by Draper (2010). Not verbatim.',
      text: 'Paraphrase. The contractors undertake to subscribe £15 million for new government stock, paying in by instalments on fixed dates, to fund the compensation granted under the Act of 1833.',
      probes: [
        { id: 'direction', question: 'Does this tell you who received the money?', answer: 'No. It tells you where most of the money came from. The lenders were paid interest; the payees are recorded by the Commission and the Debt Office.', gives: ['k-ledger-treasury'] },
        { id: 'cost', question: 'Who bore the cost in the end?', answer: 'Taxpayers, through the interest on the debt. That is a fact about funding, not about who was compensated.' },
      ],
      gives: ['k-ledger-treasury'],
      claims: ['c-ledger-loan'],
    },
    {
      id: 's-ledger-claim',
      title: 'Claim No. 312, Jamaica, St Ann: Mount Concord estate',
      kind: 'record',
      authenticity: 'composite',
      creator: 'Duncan Fraser, attorney, for the proprietor (composite)',
      date: '1834–35',
      place: 'Jamaica, lodged with the Commission',
      audience: 'The Slave Compensation Commission',
      purpose: 'To obtain the compensation for the people on the estate',
      provenance: 'A claim of the kind bound into the Commission’s colony registers, now at The National Archives in series T 71.',
      translation: 'Composite teaching document modelled on Jamaican claims in the Commission’s registers as described by Draper (2010) and Hall et al. (2014).',
      text: 'Claim for 214 enslaved persons attached to Mount Concord estate, parish of St Ann, as returned in the last registration. Claimant: George Lyle, proprietor, resident at Mount Concord. Classed by the Commission’s categories of labour and valued accordingly.',
      probes: [
        { id: 'claimant', question: 'Is the claimant the person who will be paid?', answer: 'Not necessarily. A claim names who claims. Others with a legal interest could counterclaim, and the Commission decided between them.', gives: ['k-ledger-planter'] },
        { id: 'people', question: 'What does the claim say about the 214 people?', answer: 'Their number, their classes of labour and their value as property. It says nothing of their names here, their families or their lives. The record was made to price them.', gives: ['k-ledger-valuation'] },
      ],
      gives: ['k-ledger-valuation'],
      claims: ['c-ledger-commission', 'c-ledger-census', 'c-ledger-fiction'],
    },
    {
      id: 's-ledger-counter',
      title: 'Counterclaim of Thorne, Bligh and Co. on Mount Concord',
      kind: 'legal',
      authenticity: 'composite',
      creator: 'Thorne, Bligh and Co., West India merchants of London (composite)',
      date: '1835',
      place: 'London',
      audience: 'The Slave Compensation Commission',
      purpose: 'To be paid the award ahead of the owner, as mortgagees of the estate',
      provenance: 'Counterclaims were filed and adjudicated by the Commission; papers survive with its records.',
      translation: 'Composite teaching document modelled on counterclaims by mortgagees described by Draper (2010) and Butler (1995).',
      text: 'The counterclaimants hold a mortgage on Mount Concord estate and its enslaved people for advances of money and supplies over many years, now amounting to more than the estate’s probable award. They claim the compensation in priority to the proprietor. A second counterclaim, by Mrs Harriet Ashby of Bath, for an annuity charged on the estate, is noted.',
      probes: [
        { id: 'debt', question: 'Why did merchants hold mortgages on people?', answer: 'Planters borrowed from their London merchants against the estate, enslaved people included, and shipped sugar to them. When slavery ended, the security for the debt became a claim on the compensation.', gives: ['k-ledger-mortgage'] },
        { id: 'widow', question: 'Who else has an interest?', answer: 'A widow in Bath, paid an annuity out of the estate’s income. Slave-ownership ran through British families who never saw Jamaica.', gives: ['k-ledger-widow'] },
      ],
      gives: ['k-ledger-merchants', 'k-ledger-mortgage'],
      claims: ['c-ledger-creditors', 'c-ledger-diversity', 'c-ledger-fiction'],
    },
    {
      id: 's-ledger-award',
      title: 'The Commission’s adjudication on Mount Concord',
      kind: 'legal',
      authenticity: 'composite',
      creator: 'The Commissioners of Slave Compensation (composite)',
      date: '1836',
      place: 'London',
      audience: 'The parties and the National Debt Office',
      purpose: 'To decide who was entitled to the award and to certify the sum',
      provenance: 'Adjudications were entered in the Commission’s registers and certified to the Debt Office for payment.',
      translation: 'Composite teaching document modelled on the Commission’s adjudications of contested claims as described by Draper (2010).',
      text: 'Claim No. 312. Award: £4,038. The counterclaim of Thorne, Bligh and Co. as mortgagees is allowed in priority. The annuity of Mrs Ashby is to be satisfied from any residue. The proprietor’s claim is postponed. Certified for payment.',
      probes: [
        { id: 'residue', question: 'Will Mrs Ashby or Mr Lyle see anything?', answer: 'Only if anything is left after the mortgage. On this estate, probably nothing. The order of priority mattered more than the name on the claim.' },
        { id: 'valuation', question: 'How was £4,038 arrived at?', answer: 'From the Commission’s valuation of the people by colony and class of labour. It is a price for human beings set by a board in London.', gives: ['k-ledger-commission'] },
      ],
      gives: ['k-ledger-commission'],
      claims: ['c-ledger-commission', 'c-ledger-creditors', 'c-ledger-fiction'],
    },
    {
      id: 's-ledger-ndo',
      title: 'National Debt Office: register of payments, Jamaica awards',
      kind: 'record',
      authenticity: 'composite',
      creator: 'Clerks of the National Debt Office (composite entry)',
      date: '1836',
      place: 'London',
      audience: 'The office itself and the Treasury',
      purpose: 'To record each payment made on the Commission’s certificates',
      provenance: 'A register of the kind preserved at The National Archives in series NDO 4.',
      translation: 'Composite teaching document modelled on the Debt Office payment registers (NDO 4) as described in the Commission’s records and by Draper (2010).',
      text: 'Jamaica, No. 312, Mount Concord. £4,038. Paid to Thorne, Bligh and Co., by their agent, Mr J. Marsh, receiving. Signed for.',
      probes: [
        { id: 'payee', question: 'Who actually received the money?', answer: 'The mortgagees, through an agent in London. The money never crossed the Atlantic.', gives: ['k-ledger-london', 'k-ledger-agent'] },
        { id: 'silence', question: 'What does this register not record?', answer: 'Anything about the estate, its people or what the merchants did with the money. A payment register proves a payment and nothing more.' },
      ],
      gives: ['k-ledger-ndo', 'k-ledger-london', 'k-ledger-agent'],
      claims: ['c-ledger-ndo', 'c-ledger-agents', 'c-ledger-records', 'c-ledger-fiction'],
    },
    {
      id: 's-ledger-return',
      title: 'The return of awards printed for Parliament (1838)',
      kind: 'data',
      authenticity: 'authentic-paraphrase',
      creator: 'The Commissioners of Slave Compensation, for the House of Commons',
      date: 'Ordered to be printed 16 March 1838',
      place: 'London',
      audience: 'Members of Parliament and the public',
      purpose: 'To account to Parliament for the money awarded',
      provenance: 'House of Commons Parliamentary Papers 1837–38 (215), vol. 48, “Accounts of slave compensation claims”; historians have used it with the Commission’s registers to trace awardees.',
      translation: 'Paraphrase of the form of the printed return. Not verbatim.',
      text: 'Paraphrase. Colony by colony, and for Jamaica parish by parish, numbered claims with the name of each awardee and the sum awarded, uncontested and contested claims listed separately. Many names recur, as owners, creditors, executors or trustees of several estates.',
      probes: [
        { id: 'names', question: 'Is an awardee the same as an owner?', answer: 'No. An awardee could be a creditor, a trustee, an annuitant or an agent. To know what a name means you must go back to the claim and the counterclaims.' },
        { id: 'scale', question: 'What could one do with all of these names?', answer: 'Trace every awardee, as the Legacies of British Slavery project did. A list made to account to Parliament became, much later, a map of slave-ownership in British society.' },
      ],
      claims: ['c-ledger-half', 'c-ledger-lbs'],
    },
    {
      id: 's-ledger-attorney',
      title: 'Letter from the attorney to the absentee proprietor’s family',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Duncan Fraser, planter’s attorney, Jamaica (composite)',
      date: '1835',
      place: 'Jamaica',
      audience: 'The Lyle family in Scotland',
      purpose: 'To report on the claim and on the apprentices',
      provenance: 'Letters like it survive in family and estate papers in British county record offices.',
      translation: 'Composite teaching document modelled on attorneys’ letters in family estate papers of the kind used by Draper (2010) and Holt (1992).',
      text: '“The claim is lodged, though I fear Thorne’s people will be beforehand with us, the mortgage being what it is. The apprentices are idle and insolent and must be brought before the magistrate weekly. They speak of the first of August as if it had made them free. I have told them it did not.”',
      probes: [
        { id: 'bias', question: 'What can you trust in this letter, and what not?', answer: 'Trust it on the claim and the mortgage, which he knew and had no reason to misstate to his employers. Distrust it on the apprentices: “idle and insolent” is an employer’s word for people refusing unpaid work.', gives: ['k-ledger-planter'] },
        { id: 'free', question: 'What does his last sentence reveal?', answer: 'That the apprentices understood 1 August 1834 as freedom, and that he worked to persuade them otherwise. Two meanings of the same day.' },
      ],
      claims: ['c-ledger-holt', 'c-ledger-fiction'],
    },
    {
      id: 's-ledger-jwilliams',
      title: 'James Williams, A Narrative of Events since the First of August, 1834 (1837)',
      kind: 'testimony',
      authenticity: 'authentic-paraphrase',
      creator: 'James Williams, an apprenticed labourer in Jamaica, as published by abolitionists in London',
      date: '1837',
      place: 'Jamaica; published in London',
      audience: 'The British public and Parliament',
      purpose: 'To expose the cruelty of the apprenticeship system and press for its end',
      provenance: 'Published as a pamphlet in London in 1837; a modern edition with commentary by Diana Paton appeared in 2001.',
      translation: 'Paraphrase of the Narrative’s main account, following Paton’s edition (2001). Not verbatim.',
      text: 'Paraphrase. Williams, a young apprentice, tells how after 1 August 1834 he and others were repeatedly sent by the special magistrates to the house of correction, flogged, and made to dance the treadmill, where those who could not keep step were beaten. He describes women punished in the same way. He says that for many apprentices things were worse than before.',
      probes: [
        { id: 'made', question: 'How was this testimony made?', answer: 'Spoken by Williams and written down for publication by abolitionists, who wanted to end apprenticeship. Ask what was selected and shaped, and what the campaigners needed it to show.' },
        { id: 'tested', question: 'Was it tested at the time?', answer: 'Yes: it caused enough of a scandal to prompt an official inquiry in Jamaica, which Paton discusses. An account made for a cause can still be tested against others.' },
      ],
      gives: ['k-ledger-apprentices'],
      claims: ['c-ledger-jwilliams', 'c-ledger-magistrates', 'c-ledger-apprentice'],
    },
    {
      id: 's-ledger-engraving',
      title: '“An Interior View of a Jamaica House of Correction” (c. 1837)',
      kind: 'image',
      authenticity: 'object',
      creator: 'An engraver for London campaigners against apprenticeship',
      date: 'c. 1837',
      place: 'London',
      purpose: 'To show the British public what apprenticeship meant',
      provenance: 'A steel engraving associated with James Williams’s Narrative (1837); copies are held by Royal Museums Greenwich and the National Library of Jamaica. Its maker is unrecorded. The Archive’s copy is a reproduction.',
      text: 'An engraving: a treadmill under a roof, men and women in a row gripping a bar above the turning steps. Drivers stand by with whips. The scene is drawn to be read at a glance by people who would never see Jamaica.',
      probes: [
        { id: 'witness', question: 'Is this a picture of something the engraver saw?', answer: 'Probably not directly. It illustrates what witnesses described. It is evidence of what campaigners wanted Britain to see, and corroborates testimony rather than replacing it.' },
      ],
      claims: ['c-ledger-jwilliams'],
    },
    {
      id: 's-ledger-magjournal',
      title: 'A special magistrate’s journal',
      kind: 'record',
      authenticity: 'composite',
      creator: 'Captain Edmund Roe, special magistrate (composite)',
      date: '1835–37',
      place: 'Jamaica',
      audience: 'The governor, through periodic reports',
      purpose: 'To record cases heard and punishments ordered under apprenticeship',
      provenance: 'Magistrates’ reports were sent to the governor and on to the Colonial Office.',
      translation: 'Composite teaching document modelled on special magistrates’ reports discussed by Holt (1992) and Paton (2001).',
      text: 'Mount Concord. Complaint of the attorney against six apprentices for insolence and neglect of work. Four to the house of correction, seven days, the treadmill. Eliza Burke, for refusing extra labour on her own time: admonished. Complaint of apprentices that their provision-ground days were taken: deferred.',
      probes: [
        { id: 'pattern', question: 'Whose complaints are acted on?', answer: 'The attorney’s, at once; the apprentices’, deferred. The magistrate is meant to stand between them. His own record shows which way he leaned.', gives: ['k-ledger-1838'] },
        { id: 'limits', question: 'What does a magistrate not see?', answer: 'Whatever happened on the estate without a complaint, and whatever was done in the house of correction after he signed the order.' },
      ],
      claims: ['c-ledger-magistrates', 'c-ledger-fiction'],
    },
    {
      id: 's-ledger-lbs',
      title: 'What the claims show, taken together',
      kind: 'data',
      authenticity: 'scholarship',
      creator: 'Compiled by Prof. Lucien Tavernier from Draper (2010) and Hall et al. (2014)',
      date: 'Research published 2010–14',
      place: 'University College London',
      purpose: 'To set the single estate against the whole record',
      provenance: 'Summary of the findings of the Legacies of British Slavery research, built from the Commission’s records.',
      text: 'Total voted: £20 million, of which £15 million was raised by the loan of 1835. Roughly half the money went to people living in Britain: absentee owners, merchants and bankers holding mortgages, annuitants and trustees. The rest went to residents of the colonies, from great planters to small owners. The claims form a near-complete census of slave-ownership in the 1830s. The enslaved received nothing.',
      probes: [
        { id: 'half', question: '“Roughly half”: half of what, counted how?', answer: 'Of the money, classified by where the awardee lived. A London agent collecting for a resident planter, or a mortgagee who was also an owner, makes the sorting a matter of judgement. Hence “roughly”.' },
        { id: 'census', question: 'A census of what, exactly?', answer: 'Of claimants and awardees: people with a legal interest. It is a census of ownership seen through the law, not of the people owned.' },
      ],
      claims: ['c-ledger-half', 'c-ledger-census', 'c-ledger-lbs', 'c-ledger-loan', 'c-ledger-diversity'],
    },
    {
      id: 's-ledger-ewilliams',
      title: 'Eric Williams, Capitalism and Slavery (1944)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Eric Williams',
      date: '1944',
      place: 'Chapel Hill',
      purpose: 'To explain abolition by economics rather than humanitarianism',
      provenance: 'A book that began as an Oxford doctoral thesis; Williams later became Trinidad and Tobago’s first prime minister.',
      text: 'Slavery’s profits helped finance British industrialisation. When the slave system declined economically, the interests that had defended it gave way; economic change, more than humanitarianism, ended it.',
      probes: [
        { id: 'compensation', question: 'How does compensation bear on Williams?', answer: 'It reopens his first question: where did slavery’s wealth go in Britain? The claims let historians follow capital into British society. They do not settle his second claim, about why abolition happened.' },
      ],
      claims: ['c-ledger-williams-thesis'],
    },
    {
      id: 's-ledger-drescher',
      title: 'Seymour Drescher, Econocide (1977)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Seymour Drescher',
      date: '1977',
      place: 'Pittsburgh',
      purpose: 'To test the decline thesis against trade data',
      provenance: 'A monograph that turned the debate on the economics of abolition.',
      text: 'The British slave economy was still expanding when the slave trade was abolished. Abolition was not a response to decline; it was, in economic terms, a kind of self-inflicted damage, driven by popular mobilisation.',
      probes: [
        { id: 'both', question: 'Can Drescher and the compensation evidence both be right?', answer: 'Yes. Abolition can have been driven by popular pressure, and still have been bought from owners at a price that moved great wealth into British hands.' },
      ],
      claims: ['c-ledger-drescher'],
    },
  ],

  /* ------------------------------------------------------------- clues */
  clues: [
    { id: 'k-ledger-parliament', label: 'Parliament', category: 'institution' },
    { id: 'k-ledger-treasury', label: 'the Treasury', category: 'institution' },
    { id: 'k-ledger-commission', label: 'the Compensation Commission', category: 'institution' },
    { id: 'k-ledger-ndo', label: 'the National Debt Office', category: 'institution' },
    { id: 'k-ledger-colonial', label: 'the Colonial Office', category: 'institution' },
    { id: 'k-ledger-merchants', label: 'the London merchant house', category: 'person' },
    { id: 'k-ledger-planter', label: 'the resident proprietor', category: 'person' },
    { id: 'k-ledger-widow', label: 'the widow in Bath', category: 'person' },
    { id: 'k-ledger-agent', label: 'their London agent', category: 'person' },
    { id: 'k-ledger-apprentices', label: 'unpaid apprentices', category: 'person' },
    { id: 'k-ledger-mortgage', label: 'a mortgage', category: 'thing' },
    { id: 'k-ledger-annuity', label: 'an annuity', category: 'thing' },
    { id: 'k-ledger-london', label: 'London', category: 'place' },
    { id: 'k-ledger-jamaica', label: 'Jamaica', category: 'place' },
    { id: 'k-ledger-valuation', label: 'a valuation in pounds', category: 'quantity' },
    { id: 'k-ledger-nothing', label: 'nothing', category: 'quantity' },
    { id: 'k-ledger-20m', label: '£20 million', category: 'quantity' },
    { id: 'k-ledger-1834', label: '1 August 1834', category: 'time' },
    { id: 'k-ledger-1838', label: '1838', category: 'time' },
  ],

  /* -------------------------------------------------------- characters */
  characters: [
    {
      id: 'p-ledger-pell',
      name: 'Mr Josiah Pell',
      role: 'Clerk to the Slave Compensation Commission',
      composite: true,
      look: { skin: '#ecc8a8', robe: '#2a2a30', trim: '#e8e0d0', hair: '#7a6a5a', hat: 'none', prop: 'quill' },
      anchor: 'commission-office',
      brief: 'A meticulous, tired clerk of about forty who has copied thousands of claims. He takes pride in procedure and dislikes the word “slaves” in the office, preferring “the property claimed for”, a habit he has not examined. He knows the difference between a claim, a counterclaim and an award by heart, and he knows that names on claims are not always the people paid. He is not hiding anything, but he answers only the question asked.',
      greeting: [
        { who: 'p-ledger-pell', text: 'Claims to the left, counterclaims to the right, awards in the presses. The Commission is not a place for opinions, only for the forms. Which colony?' },
      ],
      topics: [
        { id: 'procedure', label: 'How a claim becomes a payment', lines: [
          { who: 'p-ledger-pell', text: 'A claim is lodged for the people on an estate, by number and class. Anyone with an interest may counterclaim. The Commissioners adjudicate and certify the award. The National Debt Office pays. We never touch a shilling.' },
        ], gives: ['k-ledger-commission'] },
        { id: 'jamaica', label: 'The Jamaica registers', lines: [
          { who: 'p-ledger-pell', text: 'Jamaica fills that whole shelf. Help yourself to the registers; the Archive has been granted access. Mount Concord? Claim three hundred and twelve, I believe. A contested one.' },
        ], gives: ['s-ledger-claim'] },
        { id: 'contested', label: 'The contested claim', requires: ['s-ledger-claim'], lines: [
          { who: 'p-ledger-pell', text: 'The proprietor claims, the mortgagees counterclaim, a lady in Bath has an annuity on it. Three names, one award. Here is the counterclaim. The adjudication is in the presses.' },
        ], gives: ['s-ledger-counter', 's-ledger-award'] },
        { id: 'names', label: 'Names on claims', requires: ['b-ledger-creditor'], lines: [
          { who: 'p-ledger-pell', text: 'You have noticed, then. The name on a claim is who asked. The name on an award is who won. And the name at the Debt Office is who signed for the money. Three different registers, sometimes three different men.' },
        ] },
      ],
      present: [
        { source: 's-ledger-act', lines: [
          { who: 'p-ledger-pell', text: '“The persons entitled.” Precisely. The Act asks who is entitled to the property, and we answer it. It does not ask us anything else.' },
        ] },
        { source: 's-ledger-jwilliams', lines: [
          { who: 'p-ledger-pell', text: 'I have read it. Everyone in London has read it. It is not a matter for this office.' },
          { who: 'p-ledger-pell', text: '… The forms do not have a column for that. I have sometimes thought they should.' },
        ] },
        { source: 's-ledger-ndo', lines: [
          { who: 'p-ledger-pell', text: 'Paid to the mortgagees’ agent. Yes. That is usual where there is a mortgage. In Jamaica there is nearly always a mortgage.' },
        ], gives: ['k-ledger-mortgage'] },
      ],
      shrug: 'That is not a form this office keeps.',
      barks: ['Which colony?', 'Counterclaims to the right.'],
    },
    {
      id: 'p-ledger-venn',
      name: 'Mr Hartley Venn',
      role: 'Clerk at the National Debt Office',
      composite: true,
      look: { skin: '#e8c0a0', robe: '#3a3a44', trim: '#d8d0c0', hair: '#4a3a2a', hat: 'none', prop: 'book' },
      anchor: 'ndo-counter',
      brief: 'A brisk young clerk of the National Debt Office, proud of his speed and of the office’s reputation for exactness. He knows only payments: certificate in, money out, signature. He is cheerfully ignorant of Jamaica and of the people the money was paid for, and slightly embarrassed when made to think about them. He hands over entries readily once given a claim number.',
      greeting: [
        { who: 'p-ledger-venn', text: 'Certificate number, please, or the colony and claim. We pay what the Commission certifies, to whoever presents the proper authority. Quick as you like.' },
      ],
      topics: [
        { id: 'payments', label: 'How the office pays', lines: [
          { who: 'p-ledger-venn', text: 'The Commission sends a certificate. The payee, or his agent with a power of attorney, presents himself. We pay and he signs. Half the awards for the West Indies are collected by City agents; they know the forms better than the owners.' },
        ], gives: ['k-ledger-ndo'] },
        { id: 'entry', label: 'The Mount Concord payment', requires: ['s-ledger-award'], lines: [
          { who: 'p-ledger-venn', text: 'Jamaica, three-twelve. Here we are. Look for yourself; it is on the desk behind me.' },
        ], gives: ['s-ledger-ndo'] },
        { id: 'agents', label: 'The agents', requires: ['s-ledger-ndo'], lines: [
          { who: 'p-ledger-venn', text: 'Mr Marsh collects for a dozen houses. Charges them a commission, naturally. Some days the queue at this counter is all agents and not a planter among them.' },
        ], gives: ['k-ledger-agent'] },
      ],
      present: [
        { source: 's-ledger-claim', lines: [
          { who: 'p-ledger-venn', text: 'A claim? We do not keep claims. Find the award, and I shall find you the payment.' },
        ] },
        { source: 's-ledger-loan', lines: [
          { who: 'p-ledger-venn', text: 'Rothschild and Montefiore’s loan. The money comes in by instalments and goes out on certificates. In one door and out of the other, and we write down both.' },
        ] },
        { source: 's-ledger-engraving', lines: [
          { who: 'p-ledger-venn', text: 'Is that Jamaica? I thought it was over there. I mean, I thought it was finished.' },
        ] },
      ],
      shrug: 'No certificate, no entry, I am afraid.',
      barks: ['Certificate, please.', 'Quick as you like.'],
    },
    {
      id: 'p-ledger-thorne',
      name: 'Mr Augustus Thorne',
      role: 'Partner, Thorne, Bligh and Co., West India merchants',
      composite: true,
      look: { skin: '#e8c4a4', robe: '#1e2a3a', trim: '#c8b080', hair: '#b0a090', hat: 'tophat', prop: 'staff', elder: true },
      anchor: 'merchant-house',
      brief: 'A courteous, self-assured City merchant in his sixties whose firm lent money and supplies to Jamaican planters for decades and took their sugar. He regards the compensation as simple justice for creditors who lent in good faith under the law. He supported abolition in public, late and cautiously. He is open about the mortgage, evasive about how many estates the firm holds, and offended by any suggestion that his money came from people.',
      greeting: [
        { who: 'p-ledger-thorne', text: 'The Archive! Do sit. You will find nothing irregular here; everything we do is under the law. We lent, the planters borrowed, and Parliament has seen fit to make good the security.' },
      ],
      topics: [
        { id: 'trade', label: 'The West India trade', lines: [
          { who: 'p-ledger-thorne', text: 'We advance supplies and money to the estates and take their sugar to sell here. A planter who cannot pay gives us a mortgage. That is commerce, not cruelty.' },
        ] },
        { id: 'abolition', label: 'His view of abolition', lines: [
          { who: 'p-ledger-thorne', text: 'I signed the petition in the end. One could not hold out against the whole country. But to abolish without compensation would have been to ruin every creditor in the City. Property is property.' },
        ] },
        { id: 'estates', label: 'How many estates the firm holds', requires: ['b-ledger-creditor'], lines: [
          { who: 'p-ledger-thorne', text: 'Mount Concord is one of several. I would rather not say how many. Our names are on the awards, of course; the Commission is very public about awards.' },
          { who: 'p-ledger-thorne', text: 'And the money is already lent again. Railways, I am told, are the coming thing.' },
        ] },
      ],
      present: [
        { source: 's-ledger-counter', lines: [
          { who: 'p-ledger-thorne', text: 'Our counterclaim. Perfectly proper. The mortgage predates the Act by fifteen years. If the law takes away the security, the law must stand in its place.' },
        ], gives: ['k-ledger-merchants'] },
        { source: 's-ledger-jwilliams', lines: [
          { who: 'p-ledger-thorne', text: 'Abolitionist pamphlets. Every one of them a tragedy and none of them a balance sheet.' },
          { who: 'player', text: 'He was apprenticed on an estate like yours.' },
          { who: 'p-ledger-thorne', text: 'Not mine. I have never been to Jamaica. That is rather the point of an agent.' },
        ] },
        { source: 's-ledger-ndo', lines: [
          { who: 'p-ledger-thorne', text: 'Marsh collected it. Saves one a morning at the Debt Office.' },
        ] },
      ],
      shrug: 'I am a merchant, not a philosopher.',
      barks: ['Property is property.', 'Do sit.'],
    },
    {
      id: 'p-ledger-ashby',
      name: 'Mrs Harriet Ashby',
      role: 'A widow of Bath, annuitant on Mount Concord',
      composite: true,
      look: { skin: '#f0d0b8', robe: '#6a6a72', trim: '#2a2a30', hair: '#9a8a7a', hat: 'veil', prop: 'book', elder: true },
      anchor: 'waiting-bench',
      brief: 'A gentlewoman in her fifties, widowed, living on an annuity left by her husband and charged on the income of a Jamaican estate she has never seen. She is anxious, polite and genuinely frightened of poverty. She has never thought of the annuity as coming from enslaved people, and is distressed when shown that it did. She knows the order of priority will probably leave her nothing, and resents the merchants for it.',
      greeting: [
        { who: 'p-ledger-ashby', text: 'Are you with the Commission? No? Then you are waiting too. I have been waiting since Michaelmas. My late husband left me a little income from an estate in Jamaica, and now I am told it is a claim.' },
      ],
      topics: [
        { id: 'annuity', label: 'Her annuity', lines: [
          { who: 'p-ledger-ashby', text: 'Two hundred a year, paid by the estate. It was my husband’s settlement. I have never seen Jamaica; I have never wished to. I only know the money came on quarter day.' },
        ], gives: ['k-ledger-annuity', 'k-ledger-widow'] },
        { id: 'merchants', label: 'The merchants\' counterclaim', requires: ['s-ledger-counter'], lines: [
          { who: 'p-ledger-ashby', text: 'Thorne’s people have a mortgage, and they come first. My solicitor says I shall be lucky to receive a quarter’s worth. Gentlemen in the City always come first.' },
        ] },
        { id: 'people', label: 'The people on the estate', requires: ['s-ledger-claim'], lines: [
          { who: 'p-ledger-ashby', text: 'Two hundred and fourteen. I had not known the number. One does not think of it as … as people, exactly. One thinks of it as the estate.' },
          { who: 'p-ledger-ashby', text: 'I suppose I ought to have thought.' },
        ] },
      ],
      present: [
        { source: 's-ledger-award', lines: [
          { who: 'p-ledger-ashby', text: '“Satisfied from any residue.” There will be no residue. I knew it. Thank you for telling me plainly; nobody else has.' },
        ] },
        { source: 's-ledger-jwilliams', lines: [
          { who: 'p-ledger-ashby', text: 'I read of this in the newspaper. I did not connect it with my income. That was very convenient of me, was it not?' },
        ] },
      ],
      shrug: 'I am afraid I know nothing of that. My husband dealt with business.',
      barks: ['Since Michaelmas.', 'Are you with the Commission?'],
    },
    {
      id: 'p-ledger-fraser',
      name: 'Mr Duncan Fraser',
      role: 'Planter’s attorney, Jamaica',
      composite: true,
      look: { skin: '#e8b898', robe: '#d8d0b8', trim: '#5a4a3a', hair: '#a85a3a', hat: 'brimmed', prop: 'scroll' },
      anchor: 'attorney-office',
      brief: 'A Scottish attorney in his forties who manages several estates for proprietors and filed the Mount Concord claim. Harried, contemptuous of the apprentices, bitter about the mortgagees and the Commission’s valuations. He knows the estate’s debts exactly and expects the merchants to win. He insists the apprentices are idle; pressed with the magistrate’s journal, he admits they are refusing work outside their hours and demanding pay.',
      greeting: [
        { who: 'p-ledger-fraser', text: 'If you are another gentleman from the Anti-Slavery people, the door is there. If you are from the Commission, you are a year late. Which is it?' },
      ],
      topics: [
        { id: 'claim', label: 'The Mount Concord claim', lines: [
          { who: 'p-ledger-fraser', text: 'I lodged it myself: two hundred and fourteen on the last return, every one classed. Not that it matters. Thorne holds the mortgage and Thorne will be paid. Old Lyle will get nothing but the estate and its debts.' },
        ], gives: ['k-ledger-planter'] },
        { id: 'letters', label: 'His letters home', requires: ['s-ledger-claim'], lines: [
          { who: 'p-ledger-fraser', text: 'I write to the family every packet. You may see my last if you must; I have nothing to hide from my employers.' },
        ], gives: ['s-ledger-attorney'] },
        { id: 'apprentices', label: 'The apprentices', lines: [
          { who: 'p-ledger-fraser', text: 'They will not work a minute past the hours the Act allows us. They want wages for anything more. They want their own days for their grounds. They think the first of August made them free. It did not.' },
        ], gives: ['k-ledger-1834'] },
      ],
      present: [
        { source: 's-ledger-magjournal', lines: [
          { who: 'p-ledger-fraser', text: 'Roe sends them to the treadmill when I ask and not always then. He is soft.' },
          { who: 'player', text: 'Their complaint was that you took their provision-ground days.' },
          { who: 'p-ledger-fraser', text: 'Crop time. Everyone does it. Very well: they are not idle; they will not work for nothing. Write that if it pleases you.' },
        ], gives: ['k-ledger-apprentices'] },
        { source: 's-ledger-counter', lines: [
          { who: 'p-ledger-fraser', text: 'There it is. Fifteen years of supplies at Thorne’s prices and sugar sold at Thorne’s prices. The estate was always going to belong to the City in the end.' },
        ] },
      ],
      shrug: 'I have crop to take off. Ask the Commission.',
      barks: ['Crop time.', 'Which is it?'],
    },
    {
      id: 'p-ledger-eliza',
      name: 'Eliza Burke',
      role: 'Apprentice on Mount Concord estate',
      composite: true,
      look: { skin: '#5a3a24', robe: '#c8b89a', trim: '#8a3a2a', hair: '#141010', hat: 'wrap', prop: 'basket' },
      anchor: 'provision-ground',
      brief: 'A woman in her late twenties, a field labourer formerly enslaved on Mount Concord, now an apprentice. She is shrewd, guarded and dryly funny, with a fierce attachment to her provision ground and her two children. She knows the hours the law gives her, the magistrate’s habits, the treadmill’s reputation and what the people on the estate say of the first of August. She knows nothing of claims, mortgages or London, and when told that money was paid for her she responds with a cold precision the Reader will not forget. She withholds that she has been saving to buy out the rest of her apprenticeship.',
      greeting: [
        { who: 'p-ledger-eliza', text: 'You are standing in my yams. Stand there. Now, what do you want? Buckra does not come up this hill to talk.' },
      ],
      topics: [
        { id: 'august', label: 'The first of August', lines: [
          { who: 'p-ledger-eliza', text: 'They read us the paper at the works. Free, they said. Then they said: free, but you must work for massa most of the week, for nothing, for years yet. People laughed, then people cried, then people sat down and would not work. They called the soldiers.' },
        ], gives: ['k-ledger-1834'] },
        { id: 'hours', label: 'The hours and the ground', lines: [
          { who: 'p-ledger-eliza', text: 'The law gives massa his hours. The rest is mine, for this ground and my children. In crop he takes my own day and says crop is crop. I went to the magistrate. He said “admonished”. I still do not know what it means, but I know it means I lost.' },
        ], gives: ['k-ledger-apprentices'] },
        { id: 'treadmill', label: 'The house of correction', requires: ['s-ledger-magjournal'], lines: [
          { who: 'p-ledger-eliza', text: 'Four from our gang went down for seven days. They came back with their feet cut and their backs worse. One will not talk about it. I will not talk about it for him.' },
        ] },
        { id: 'money', label: 'The compensation', requires: ['b-ledger-creditor'], lines: [
          { who: 'player', text: 'In London a merchant house was paid four thousand and thirty-eight pounds for the people on this estate.' },
          { who: 'p-ledger-eliza', text: 'For us. Paid for us. And to us?' },
          { who: 'player', text: 'Nothing.' },
          { who: 'p-ledger-eliza', text: 'So. Massa sold us one last time, and the buyer was the King in England.' },
          { who: 'minerva', text: 'Strictly, Parliament voted the money and the Debt Office paid it. Her point survives the correction.' },
        ], gives: ['k-ledger-nothing'] },
      ],
      present: [
        { source: 's-ledger-claim', lines: [
          { who: 'p-ledger-eliza', text: 'Two hundred and fourteen. Is my name in it? No? Then it is not about me. It is about my price.' },
        ], gives: ['k-ledger-valuation'] },
        { source: 's-ledger-jwilliams', lines: [
          { who: 'p-ledger-eliza', text: 'A boy from over the hill told this to the English? Good. They will not believe it. But good.' },
        ] },
        { source: 's-ledger-attorney', lines: [
          { who: 'p-ledger-eliza', text: '“Idle and insolent.” I carry cane from dark to dark in crop. Idle is what you call someone who will not work for you for nothing.' },
        ] },
      ],
      shrug: 'Paper again. Paper never once fed me.',
      barks: ['Mind the yams.', 'My own day.'],
    },
    {
      id: 'p-ledger-roe',
      name: 'Captain Edmund Roe',
      role: 'Special magistrate, Jamaica',
      composite: true,
      look: { skin: '#e4b896', robe: '#2a3a6a', trim: '#c8a040', hair: '#6a5a4a', hat: 'brimmed', prop: 'book' },
      anchor: 'magistrate-court',
      brief: 'A former army officer appointed from Britain as a special magistrate to oversee apprenticeship. Conscientious, out of his depth, dependent on the planters for his horse and his dinner. He believes he is protecting the apprentices and orders punishments that his own journal shows he could have refused. He knows the end date set for apprenticeship and suspects the system will not last that long. He is defensive about the treadmill and ashamed of it.',
      greeting: [
        { who: 'p-ledger-roe', text: 'I am here to see fair play between master and apprentice, sir or madam. It is not easy. Neither side likes me, which I take as a sign I am doing it right.' },
      ],
      topics: [
        { id: 'duty', label: 'His duty', lines: [
          { who: 'p-ledger-roe', text: 'I hear complaints. Masters complain of idleness and insolence, apprentices of lost time and hard usage. I may order the house of correction or the lash for apprentices; for masters I may fine. You see the difficulty.' },
        ] },
        { id: 'journal', label: 'His journal', lines: [
          { who: 'p-ledger-roe', text: 'I keep a full journal for the governor. Read it. You will find me fair.' },
        ], gives: ['s-ledger-magjournal'] },
        { id: 'end', label: 'How long it will last', requires: ['s-ledger-jwilliams'], lines: [
          { who: 'p-ledger-roe', text: 'Since that pamphlet, the House of Commons is in a fury. The Act set dates for the end of apprenticeship. I doubt it will last to them. Everyone here says 1838.' },
        ], gives: ['k-ledger-1838'] },
      ],
      present: [
        { source: 's-ledger-jwilliams', lines: [
          { who: 'p-ledger-roe', text: 'I have read it. Not my district. But I have signed orders to the same house of correction.' },
          { who: 'p-ledger-roe', text: 'I did not go and watch. I suppose that is the confession, is it not?' },
        ] },
        { source: 's-ledger-engraving', lines: [
          { who: 'p-ledger-roe', text: 'Somebody signed the order that sent them there. The engraver did not draw him. He did not need to: it was someone like me.' },
        ] },
        { source: 's-ledger-attorney', lines: [
          { who: 'p-ledger-roe', text: 'Fraser writes that I am soft. The apprentices say I am his creature. One of them is wrong. Possibly both are right.' },
        ] },
      ],
      shrug: 'That is outside my commission.',
      barks: ['Fair play.', 'Next complaint.'],
    },
  ],

  /* ---------------------------------------------------------- hotspots */
  hotspots: [
    { anchor: 'atlas-table', label: 'Halvorsen\'s Atlas page, 1835', lines: [
      { who: 'narrator', text: 'In Halvorsen’s early hand: “The twenty million went to the planters of Jamaica.” A firm line through it.' },
      { who: 'halvorsen', text: 'Beneath, in green ink, written later: “Wrong. Look again at who was paid.”' },
    ] },
    { anchor: 'commons-gallery', label: 'The 1833 Act on the gallery rail', lines: [
      { who: 'narrator', text: 'A printed copy of the Act, much thumbed. Someone has underlined “compensation” twice and “apprenticed labourers” not at all.' },
      { who: 'tavernier', text: 'Legislation promises. It does not pay. Note which body the Act charges with each task.' },
    ], gives: ['s-ledger-act'] },
    { anchor: 'loan-room', label: 'The loan contract', requires: ['s-ledger-act'], lines: [
      { who: 'narrator', text: 'Under a glass weight, the contract for the loan of 1835, with the names of the contractors at the head.' },
    ], gives: ['s-ledger-loan'] },
    { anchor: 'claims-shelves', label: 'The Jamaica claim registers', lines: [
      { who: 'narrator', text: 'Volume after volume of claims, estate by estate, each a number, a name, a count of people and their classes. The sheer weight of it is a kind of evidence.' },
    ], gives: ['s-ledger-claim'] },
    { anchor: 'payment-ledger', label: 'The register of payments', requires: ['s-ledger-award'], lines: [
      { who: 'narrator', text: 'Columns of payments in a clerk’s copperplate. Many lines end with the same few agents’ names.' },
    ], gives: ['s-ledger-ndo'] },
    { anchor: 'estate-book', label: 'The plantation book', requires: ['s-ledger-claim'], lines: [
      { who: 'narrator', text: 'The estate’s own book lists people by first name with ages, work and value. Beside “Eliza, 27, field” someone has written “troublesome”. Beside a child’s name, a later hand has written “free”.' },
      { who: 'minerva', text: 'Here the people have names, given by those who owned them. Even this record speaks with the owner’s voice.' },
    ], gives: ['k-ledger-valuation'] },
    { anchor: 'chapel-steps', label: 'A pamphlet on the chapel bench', lines: [
      { who: 'narrator', text: 'A London pamphlet, the cover soft from handling: James Williams’s Narrative. Someone has been reading it aloud.' },
    ], gives: ['s-ledger-jwilliams'] },
    { anchor: 'treadmill', label: 'The treadmill yard', requires: ['s-ledger-jwilliams'], lines: [
      { who: 'narrator', text: 'The wooden steps are worn hollow. The bar above them is polished by hands. On the wall of the Archive’s reconstruction hangs a London engraving of a yard like this one.' },
      { who: 'minerva', text: 'We do not reconstruct what happened here in detail. The testimony says enough.' },
    ], gives: ['s-ledger-engraving'] },
    { anchor: 'lectern', label: 'Tavernier\'s working table', requires: ['b-ledger-creditor'], lines: [
      { who: 'tavernier', text: 'One estate is an anecdote. Here is the whole record, summarised from the research at University College, and two older books on the economics of abolition. Test Halvorsen against all of it.' },
    ], gives: ['s-ledger-lbs', 's-ledger-return', 's-ledger-ewilliams', 's-ledger-drescher'] },
    { anchor: 'archive-door', label: 'A second note from Halvorsen', requires: ['b-ledger-britain'], lines: [
      { who: 'narrator', text: 'Tucked into the Atlas binding, a slip in green ink.' },
      { who: 'halvorsen', text: '“I corrected ‘planters of Jamaica’ to ‘London’. Too tidy again. About half, and a widow in Bath is not a bank. Correct the correction.”' },
      { who: 'tavernier', text: 'She revised twice. That is not weakness; that is the method.' },
    ] },
  ],

  /* -------------------------------------------------------- hypotheses */
  hypotheses: [
    { id: 'h-ledger-planters', statement: 'The compensation went to the planters living in the colonies.', heldBy: 'Halvorsen, in her first note' },
    { id: 'h-ledger-freedom', statement: 'The £20 million bought the freedom of the enslaved in 1834.', heldBy: 'The Council’s draft for the Canon' },
    { id: 'h-ledger-creditors', statement: 'Much of the money went to people in Britain: absentee owners, merchants and other creditors, annuitants and agents.' },
    { id: 'h-ledger-legacies', statement: 'Slave-ownership and its compensation were woven into the making of Victorian Britain.', heldBy: 'Hall and colleagues (2014)' },
  ],

  /* --------------------------------------------------------- relations */
  relations: [
    { a: 's-ledger-act', b: 's-ledger-loan', type: 'explains', why: 'The Act promised £20 million; the Treasury had to find it, and borrowed most of it in 1835.' },
    { a: 's-ledger-award', b: 's-ledger-ndo', type: 'explains', why: 'The Commission certified the award; the Debt Office paid on the certificate. Each body recorded only its own step.' },
    { a: 's-ledger-act', b: 'h-ledger-freedom', type: 'undermines', why: 'The same Act that abolished slavery bound most of the formerly enslaved as unpaid apprentices. The money compensated owners; it bought no one’s freedom.' },
    { a: 's-ledger-claim', b: 'h-ledger-planters', type: 'supports', why: 'The claim was lodged in the name of the resident proprietor. On its own it looks like money for a planter.' },
    { a: 's-ledger-counter', b: 's-ledger-award', type: 'explains', why: 'The mortgage gave the merchants priority, so the Commission awarded them the money ahead of the proprietor.' },
    { a: 's-ledger-ndo', b: 's-ledger-award', type: 'corroborates', why: 'The payment register confirms the award was paid to the mortgagees, by their London agent.' },
    { a: 's-ledger-ndo', b: 'h-ledger-planters', type: 'undermines', why: 'The money was signed for in London by an agent for a City firm. It never reached the planter.' },
    { a: 's-ledger-attorney', b: 's-ledger-counter', type: 'corroborates', why: 'The attorney, writing privately to his employers, expected the mortgagees to be paid first.' },
    { a: 's-ledger-lbs', b: 'h-ledger-creditors', type: 'supports', why: 'Across the whole record roughly half the money went to people living in Britain, many of them creditors.' },
    { a: 's-ledger-lbs', b: 'h-ledger-planters', type: 'undermines', why: 'Colonial residents received only part of the money, and many of them were small owners, not great planters.' },
    { a: 's-ledger-return', b: 's-ledger-ndo', type: 'corroborates', why: 'The printed return names the same awardees and sums that the payment registers show being paid.' },
    { a: 's-ledger-counter', b: 'h-ledger-creditors', type: 'supports', why: 'A London merchant house and a widow in Bath both claimed on one Jamaican estate.' },
    { a: 's-ledger-jwilliams', b: 'h-ledger-freedom', type: 'undermines', why: 'An apprentice describes floggings and the treadmill after 1 August 1834. Abolition in law was not freedom on the estate.' },
    { a: 's-ledger-engraving', b: 's-ledger-jwilliams', type: 'corroborates', why: 'The image illustrates the treadmill punishment Williams describes. It shows what campaigners wanted seen, and it agrees with the testimony.' },
    { a: 's-ledger-magjournal', b: 's-ledger-jwilliams', type: 'corroborates', why: 'A magistrate’s own journal records apprentices sent to the treadmill on a planter’s complaint, as Williams says happened.' },
    { a: 's-ledger-attorney', b: 's-ledger-magjournal', type: 'contradicts', why: 'The attorney calls the apprentices idle; the journal shows they were refusing work outside their hours and complaining that their own days were taken.' },
    { a: 's-ledger-ewilliams', b: 'h-ledger-legacies', type: 'supports', why: 'Williams’s first claim, that slavery’s wealth flowed into British development, is the question the compensation records reopen.' },
    { a: 's-ledger-drescher', b: 's-ledger-ewilliams', type: 'contradicts', why: 'Drescher found the slave economy expanding, not declining, at abolition, against Williams’s second claim.' },
    { a: 's-ledger-lbs', b: 'h-ledger-legacies', type: 'supports', why: 'The census of awardees lets historians follow slave-ownership into British families, firms and institutions.' },
  ],

  /* ----------------------------------------------------- breakthroughs */
  breakthroughs: [
    { id: 'b-ledger-layers', title: 'Four bodies, four records', text: 'Parliament promised, the Treasury borrowed, the Commission adjudicated and the Debt Office paid. No single record tells the story; each tells its own step.', when: ['s-ledger-act|s-ledger-loan|explains', 's-ledger-award|s-ledger-ndo|explains'], resolves: ['westminster'] },
    { id: 'b-ledger-creditor', title: 'The name on the claim was not the person paid', text: 'Mount Concord was claimed by its proprietor and paid to his creditors, a City merchant house, through their London agent. The money never crossed the Atlantic.', when: ['s-ledger-counter|s-ledger-award|explains', 's-ledger-ndo|s-ledger-award|corroborates'], resolves: ['city'] },
    { id: 'b-ledger-britain', title: 'Halvorsen corrected, and corrected again', text: 'Roughly half the money went to people living in Britain. Not “the planters of Jamaica”; not simply “London” either. The record is mixed, and the honest sentence says so.', when: ['s-ledger-lbs|h-ledger-creditors|supports', 's-ledger-return|s-ledger-ndo|corroborates'], resolves: ['atlas'] },
    { id: 'b-ledger-apprentice', title: 'Abolished in law, bound in fact', text: 'An apprentice’s testimony, a magistrate’s journal and a campaigners’ engraving agree: after 1 August 1834 people were still forced to work unpaid and punished on the treadmill.', when: ['s-ledger-magjournal|s-ledger-jwilliams|corroborates', 's-ledger-engraving|s-ledger-jwilliams|corroborates'], resolves: ['estate'] },
    { id: 'b-ledger-revision', resolves: ['workhouse'], title: 'A better sentence for the Canon', text: 'Not “Britain paid £20 million to free the slaves”, but: Parliament paid £20 million to slave-owners and their creditors, about half of them in Britain, while the people freed in law were bound to unpaid labour until 1838 and received nothing.', when: ['d-ledger-path', 'd-ledger-counter', 'd-ledger-people'] },
  ],

  /* -------------------------------------------------------- deductions */
  deductions: [
    {
      id: 'd-ledger-path',
      title: 'The path of the money',
      template: '{0} voted the money in 1833. {1} raised most of it by a loan in 1835. {2} decided who should be paid, and {3} paid them.',
      blanks: [
        { accept: ['k-ledger-parliament'], category: 'institution' },
        { accept: ['k-ledger-treasury'], category: 'institution' },
        { accept: ['k-ledger-commission'], category: 'institution' },
        { accept: ['k-ledger-ndo'], category: 'institution' },
      ],
      requires: ['b-ledger-layers'],
      solved: 'Records sit with the body that made them. To find who was paid, go to the body that paid.',
    },
    {
      id: 'd-ledger-counter',
      title: 'Who was paid for Mount Concord',
      template: 'The proprietor claimed, but {0} counterclaimed as holders of {1}. The Commission ruled for the creditors, and the award was paid in {2} to {3}.',
      blanks: [
        { accept: ['k-ledger-merchants'], category: 'person' },
        { accept: ['k-ledger-mortgage'], category: 'thing' },
        { accept: ['k-ledger-london'], category: 'place' },
        { accept: ['k-ledger-agent'], category: 'person' },
      ],
      requires: ['b-ledger-creditor'],
      solved: 'The name on a claim is who asked; the name on an award is who won; the name in the payment register is who signed.',
    },
    {
      id: 'd-ledger-people',
      title: 'What the records say of the people',
      template: 'The 214 people of Mount Concord appear in the claim only as {0}. From 1834 they were bound as {1} until {2}, and for the money paid for them they received {3}.',
      blanks: [
        { accept: ['k-ledger-valuation'], category: 'quantity' },
        { accept: ['k-ledger-apprentices'], category: 'person' },
        { accept: ['k-ledger-1838'], category: 'time' },
        { accept: ['k-ledger-nothing'], category: 'quantity' },
      ],
      requires: ['b-ledger-apprentice'],
      solved: 'The compensation records are a census of ownership. The people owned speak elsewhere: in testimony, in complaints, in what they refused to do.',
    },
  ],

  /* -------------------------------------------------------- judgements */
  judgements: [
    { id: 'j-ledger-owners', statement: 'The £20 million was paid to slave-owners and their creditors, not to the enslaved.', accept: ['established'], why: 'The Act, the claims, the awards and the payments all agree. The enslaved received nothing.' },
    { id: 'j-ledger-half', statement: 'Roughly half the compensation went to people living in Britain.', accept: ['strong'], why: 'The Legacies of British Slavery research reached this from the whole record; “roughly” reflects real difficulties in classifying residence and agency.' },
    { id: 'j-ledger-claimant', statement: 'The name on a claim tells you who received the money.', accept: ['unsupported'], why: 'Counterclaims, priorities and agents mean you must follow the award and the payment register.' },
    { id: 'j-ledger-apprentice', statement: 'Apprentices in Jamaica were punished on the treadmill after 1834.', accept: ['established', 'strong'], why: 'Williams’s testimony, magistrates’ records and the official inquiry his Narrative provoked agree.' },
    { id: 'j-ledger-uses', statement: 'Most compensation received in Britain was invested in railways and industry.', accept: ['uncertain'], why: 'Some was; tracing what each recipient did with the money is the hard, unfinished part of the research. The payment registers stop at the payment.' },
    { id: 'j-ledger-motive', statement: 'Parliament abolished slavery because slavery had stopped being profitable.', accept: ['unsupported', 'uncertain'], why: 'Drescher showed the slave economy still expanding; compensation shows owners were paid for valuable property. The decline thesis is not supported for 1833.' },
  ],

  /* ----------------------------------------------------------- seminar */
  seminar: {
    id: 'sem-ledger',
    title: 'The Price of Emancipation',
    question: 'What do the compensation records tell us about British abolition, and what can they not tell us?',
    briefing: [
      'The 1833 Act ended slavery in most British colonies from 1 August 1834, bound most of the formerly enslaved as unpaid apprentices until 1838, and paid £20 million to owners and their creditors. The Commission’s claims form a near-complete census of slave-ownership.',
      'Eric Williams (1944) argued that slavery’s profits aided British industrialisation and that abolition followed decline. Drescher (1977) found the slave economy expanding at abolition. Draper (2010) and Hall et al. (2014), using the compensation records, traced slave-ownership deep into British society.',
      'Holt (1992) studied what freedom meant in Jamaica after 1834; Paton’s edition of James Williams’s Narrative (2001) restores an apprentice’s voice.',
    ],
    positions: [
      { id: 'pos-ledger-celebrate', text: 'The compensation was the price Britain paid for a great moral act: the freeing of the slaves.', defensible: false, note: 'It was paid to owners, not the enslaved, and freedom was deferred by apprenticeship. The moral campaign was real; the money was not its price for the enslaved.' },
      { id: 'pos-ledger-owners', text: 'The records show a settlement with property: owners and creditors, about half in Britain, were paid, and the enslaved received nothing.', defensible: true, note: 'Well supported, though it says little on its own about why abolition happened.' },
      { id: 'pos-ledger-both', text: 'Abolition was won by popular pressure and by the enslaved themselves, but it was bought from owners on terms that moved great wealth into British hands; the records show the second, not the first.', defensible: true, note: 'The strongest: it keeps causes and consequences apart and is clear about what this archive can show.' },
      { id: 'pos-ledger-useless', text: 'Records made by and for owners cannot tell us anything reliable about slavery.', defensible: false, note: 'They are reliable on ownership and payment; they are silent on the lives of the enslaved, which other sources must supply.' },
    ],
    rounds: [
      {
        by: 'tavernier',
        objection: 'You speak of “paying slave-owners” as if it were a scandal. Parliament could not have passed abolition without compensation. Was the money not the price of getting the Act at all?',
        responses: [
          { move: 'distinguish', text: 'That explains why owners were paid; it does not change who was paid. The bargain bought the Act from owners; it bought nothing for the people freed.', quality: 2, reply: 'A precise distinction. The political necessity is an explanation, not a defence of the distribution.' },
          { move: 'dismiss', text: 'Political necessity is the excuse of every compromise, and a historian should simply refuse to accept it as an argument here.', quality: 0, reply: 'Refusing an argument is not answering it. The bargain is a historical fact you must explain.' },
          { move: 'concede', text: 'Then the money was justified, since without it there would have been no Act and the enslaved would have stayed in slavery longer.', quality: 0, reply: 'A counterfactual you cannot test, and a judgement of justice smuggled in as a historical claim.' },
          { move: 'qualify', text: 'Perhaps compensation was necessary, but the terms, including apprenticeship, were set by the owners’ lobby rather than by any need of the state.', quality: 1, reply: 'Plausible and interesting, but you would need the parliamentary evidence to show who set the terms.' },
        ],
      },
      {
        by: 'okafor',
        objection: 'Follow the money further. Half went to Britain, you say. Then into what? If you cannot show what it built, is the compensation story only about bookkeeping?',
        evidence: 's-ledger-lbs',
        responses: [
          { move: 'concede', text: 'The registers stop at the payment, so where the money went next must be traced recipient by recipient, and much of that work is unfinished.', quality: 2, reply: 'Honest, and correct about the limits of the source. The census of awardees is where that tracing starts, not where it ends.' },
          { move: 'restate', text: 'It built Victorian Britain, as Hall and her colleagues have shown, so the money obviously went into British industry and the railways.', quality: 0, reply: 'You have turned a research programme into a conclusion. Which recipients, which investments, how much?' },
          { move: 'evidence', text: 'Thorne said the money was already lent again, to railways, so we have at least one case of compensation flowing into industry.', quality: 1, reply: 'A composite character’s remark is not evidence of a pattern, even inside the reconstruction. You need many traced cases.' },
          { move: 'dismiss', text: 'What the money built is a question for economists; a historian of the records need only establish who received each payment.', quality: 0, reply: 'Historians of the records are exactly the people who can follow payees into the next archive.' },
        ],
      },
      {
        by: 'wren',
        objection: 'You call the claims a census of ownership. A census of claimants, surely? A mortgagee is not an owner, a trustee is not a beneficiary, an agent is neither.',
        responses: [
          { move: 'qualify', text: 'Fair: it records legal interests in people as property, and owners, creditors, trustees and agents must be told apart claim by claim.', quality: 2, reply: 'Better. “Ownership” was a bundle of legal interests, and the records show the bundle.', revise: 'pos-ledger-both' },
          { move: 'restate', text: 'Historians have called it a near-complete census of slave-ownership, so the description is accurate and needs no qualification, here or anywhere.', quality: 0, reply: 'Quoting the description back is not defending it. What does “ownership” mean in these papers?' },
          { move: 'clarify', text: 'By ownership I meant only that the names belong to people connected with slavery, which they all are, in one way or another.', quality: 0, reply: 'Too loose. A widow’s annuity and a planter’s estate are different kinds of connection, and the difference matters.' },
          { move: 'counterexample', text: 'Mount Concord shows the difference: the claimant was the proprietor, the award went to the mortgagee, and the payee was an agent.', quality: 1, reply: 'A good example. Now say what follows for the whole census.' },
        ],
      },
      {
        by: 'sato',
        objection: 'Two hundred and fourteen people, priced and paid for, and not one name in your London papers. You have written the owners’ history again. Where are the people?',
        evidence: 's-ledger-jwilliams',
        responses: [
          { move: 'evidence', text: 'In other records, such as Williams’s Narrative, the magistrate’s journal and the estate book, and in what apprentices refused to do.', quality: 2, reply: 'Yes. You did not ask the ledger for what it cannot give; you went to other sources and read them with the same care.' },
          { move: 'dismiss', text: 'The records simply do not contain them, so a responsible historian must stay silent on their lives rather than speculate about them.', quality: 0, reply: 'They do not appear in these records. They appear in others. Silence here is not silence everywhere.' },
          { move: 'concede', text: 'You are right, and so the compensation records are worthless for the history of slavery and should be set aside by serious historians.', quality: 0, reply: 'Too far. They are invaluable for ownership and payment. Use each record for what it can do.' },
          { move: 'distinguish', text: 'The investigation’s question was who was paid, not who was enslaved, so the people belong to a different question.', quality: 1, reply: 'True of the question, but the Canon’s sentence was about freeing people. You cannot answer that from the ledger alone.' },
        ],
      },
      {
        by: 'vance',
        objection: 'With a near-complete census we can be exact. Draper’s “roughly half” is lazy. Give the Council the precise British share and be done with it.',
        responses: [
          { move: 'clarify', text: 'The share depends on classification, such as where awardees lived and whether agents count, so “roughly half” is the precise answer.', quality: 2, reply: 'Well put. Precision about the method is better than false precision in the number.' },
          { move: 'concede', text: 'You are right; a census allows an exact share, and I should have calculated it, from the returns, before reaching any conclusion.', quality: 0, reply: 'A complete list of names is not a complete classification of them. The judgement calls do not vanish.' },
          { move: 'evidence', text: 'The payment registers name London agents for many awards, so counting those agents would give a reliable British share.', quality: 1, reply: 'Agents help, but an agent’s office is not the beneficiary’s home. Say what the count would and would not measure.' },
          { move: 'dismiss', text: 'Quantification flattens moral questions into numbers, so the precise share is not a question worth answering at all.', quality: 0, reply: 'The number matters: it overturned Halvorsen’s first note. The issue is how to state it honestly.' },
        ],
      },
    ],
    synthesis: [
      'Historiography: you set Williams, Drescher and the compensation research against each other and kept causes and consequences apart.',
      'Sourcing: you followed records to the body that made them, and read a claim, an award and a payment as three different acts.',
      'Revision: like Halvorsen, you corrected a first answer and then corrected the overcorrection.',
    ],
    scholars: [
      { name: 'Eric Williams', work: 'Capitalism and Slavery', year: 1944, position: 'Slavery’s profits aided British industrialisation; economic change more than humanitarianism ended it.' },
      { name: 'Seymour Drescher', work: 'Econocide: British Slavery in the Era of Abolition', year: 1977, position: 'The slave economy was still expanding at abolition, which was driven by popular mobilisation.' },
      { name: 'Nicholas Draper', work: 'The Price of Emancipation', year: 2010, position: 'The compensation records reveal a slave-owning class reaching deep into British society; roughly half the money went to people in Britain.' },
      { name: 'Catherine Hall et al.', work: 'Legacies of British Slave-ownership', year: 2014, position: 'Slave-ownership shaped the commercial, political and cultural making of Victorian Britain.' },
      { name: 'Thomas C. Holt', work: 'The Problem of Freedom', year: 1992, position: 'Freedom after 1834 was contested as planters and the state sought to keep the formerly enslaved on the estates.' },
    ],
  },

  /* ---------------------------------------------------------- transfer */
  transfer: {
    id: 'tr-ledger',
    title: 'Another compensation: France and Haiti (1825)',
    source: {
      id: 's-ledger-haiti',
      title: 'The French royal ordinance on Saint-Domingue (1825)',
      kind: 'legal',
      authenticity: 'authentic-paraphrase',
      creator: 'Charles X, King of France',
      date: '17 April 1825',
      place: 'Paris',
      audience: 'The government of Haiti and the former French colonists',
      purpose: 'To grant recognition of Haiti’s independence on conditions',
      provenance: 'A royal ordinance, carried to Haiti by a French envoy, Baron de Mackau, and accepted by President Boyer in July 1825; printed in French official collections.',
      translation: 'Paraphrase of the ordinance’s main terms. Not verbatim.',
      text: 'Paraphrase. The king concedes to the inhabitants of the French part of Saint-Domingue the full independence of their government, on condition that they pay 150 million francs, in five equal annual instalments, the first due at the end of 1825, to compensate the former colonists, and that French ships pay only half the duties charged to others.',
      probes: [
        { id: 'later', question: 'Was the sum ever changed?', answer: 'Yes: the indemnity was later reduced to 90 million francs. A later reduction tells you the first sum was not the last word, and that the document alone cannot tell you what was paid.' },
      ],
    },
    judgements: [
      { id: 'tj-ledger-condition', statement: 'France made recognition of Haiti’s independence conditional on payment.', accept: ['established'], why: 'The ordinance sets the payment as the condition.' },
      { id: 'tj-ledger-who', statement: 'The indemnity compensated people who had been enslaved in Saint-Domingue.', accept: ['unsupported'], why: 'It compensated the former colonists, the owners. The pattern you found in the British records recurs.' },
      { id: 'tj-ledger-burden', statement: 'The indemnity burdened Haiti’s finances for generations.', accept: ['strong', 'established'], why: 'Historians agree it weighed on Haiti for many decades, though this ordinance cannot show that: it is known from later records.' },
      { id: 'tj-ledger-free', statement: 'Haiti’s government accepted these terms freely.', accept: ['uncertain'], why: 'The ordinance records France’s terms, not the circumstances of acceptance. You would need Haitian and diplomatic sources.' },
    ],
    nextStep: [
      { text: 'Find Haitian state accounts and the loans raised to pay the instalments, to learn what was actually paid, when and to whom.', best: true, feedback: 'Yes. As in London, the body that paid recorded the payments. Follow the money to its records.' },
      { text: 'Read the debates in the French chambers about the ordinance, to learn how deputies justified the size of the indemnity.', best: false, feedback: 'Useful for motives in France, but it will not tell you what Haiti paid or what it cost.' },
      { text: 'Compare 150 million francs with the British £20 million, converting the currencies to decide which was the heavier burden.', best: false, feedback: 'A conversion without the payers’ resources means little. Two different states, economies and terms.' },
      { text: 'Search for memoirs of former colonists who received payments, to see how they described their losses after 1825.', best: false, feedback: 'Interesting for the colonists’ view, but it starts from the payees’ side and will not show the burden on Haiti.' },
    ],
  },

  /* ---------------------------------------------------------- epilogue */
  epilogue: [
    { who: 'tavernier', text: 'So the Canon’s handsome sentence falls. In its place: Parliament paid twenty million pounds to owners and creditors, about half of them in Britain; the people freed in law were bound to unpaid labour until 1838 and received nothing.' },
    { who: 'tavernier', text: 'Halvorsen got it wrong, then got it less wrong, then wrote down that she might still be wrong. I have read many great scholars. Few kept their errors on the page.' },
    { who: 'minerva', text: 'She could have rubbed the first line out. She drew a line through it instead, so that whoever came next could see how she got from there to here.' },
    { who: 'provost', text: 'The Council has your revision. It is longer than the old sentence. I admit it is better. I also admit I do not know how to put it on a commemorative plaque.' },
    { who: 'narrator', text: 'Turn the page. A walled garden in Amritsar, 1919. Halvorsen has written three different numbers in the margin and circled none of them. Beneath: “Who is speaking, and what could each of them see?”' },
  ],

  apparatus: {
    established: [
      'The 1833 Act ended slavery in most British colonies from 1 August 1834 and paid £20 million to owners and their creditors.',
      'Most of the formerly enslaved were bound as unpaid apprentices until 1838; they received no compensation.',
      'The Treasury raised £15 million by a loan in 1835 through a syndicate led by Rothschild and Montefiore.',
      'The Commission heard claims and counterclaims and awarded the money; the National Debt Office paid it.',
      'Creditors in Britain often received awards; roughly half the money went to people living in Britain.',
      'James Williams’s Narrative (1837) described punishments of apprentices in Jamaica.',
    ],
    inferred: [
      'That the payment registers stop at the payment, so later uses of the money must be traced in other records.',
      'That “roughly half” reflects judgements about residence, agency and mixed claims.',
    ],
    disputed: [
      'Why abolition happened: Williams’s economic decline thesis against Drescher’s popular mobilisation.',
      'How far compensation money shaped British economic development.',
    ],
    fictional: [
      'Mount Concord estate, its claim, counterclaims, award and payment entry are composites.',
      'Every named character, including Eliza Burke, Mr Thorne and Mrs Ashby, is a composite.',
      'Halvorsen’s notes belong to the Archive’s story.',
    ],
  },
};

export default ledger;
