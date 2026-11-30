/**
 * Age XI investigation: "The Contradictory Witnesses". Amritsar and the
 * inquiries of 1919–20. Expands the v3 perspective challenge (age11,
 * d11-amritsar) and keeps its safeguards: perspective is not relativism;
 * Dyer's admissions against interest are strong evidence; the official 379
 * is a source, not a settlement; the toll is a range. Violence is never shown;
 * the reconstruction stays with testimony, the ground and the counting.
 * Every named 1919 character is a composite; Ratan Devi and Dyer appear only
 * through their own recorded statements.
 */
import type { Investigation } from '../types';

const HUNTER = { author: 'Disorders Inquiry Committee (chairman Lord Hunter)', work: 'Report of the Committee Appointed by the Government of India to Investigate the Disturbances in the Punjab, etc.', year: 1920, locator: 'Cmd. 681; with volumes of evidence (Dyer’s examination of 19 November 1919 is in vol. 3)' };
const CONGRESS = { author: 'Indian National Congress, Punjab Sub-Committee', work: 'Report of the Commissioners Appointed by the Punjab Sub-Committee of the Indian National Congress', year: 1920 };
const WAGNER = { author: 'Kim A. Wagner', work: 'Amritsar 1919: An Empire of Fear and the Making of a Massacre', year: 2019 };
const COLLETT = { author: 'Nigel Collett', work: 'The Butcher of Amritsar: General Reginald Dyer', year: 2005 };
const SAYER = { author: 'Derek Sayer', work: 'British Reaction to the Amritsar Massacre 1919–1920', year: 1991, locator: 'Past and Present 131' };
const DATTA = { author: 'V. N. Datta', work: 'Jallianwala Bagh', year: 1969 };
const TAGORE = { author: 'Rabindranath Tagore', work: 'Letter to the Viceroy, Lord Chelmsford, renouncing his knighthood', year: 1919, locator: 'dated 30 May 1919 in most copies (31 May in some); printed in The Statesman, 3 June 1919' };

const witnesses: Investigation = {
  id: 'contradictory-witnesses',
  title: 'The Contradictory Witnesses',
  age: 11,
  map: 'age11-contradictory-witnesses',
  setting: 'Amritsar and the inquiries · April 1919 to 1920',
  anchors: [
    { id: 'lane-mouth', describe: 'The narrow lane between house walls that leads into the Jallianwala Bagh, barely wide enough for a cart.' },
    { id: 'raised-ground', describe: 'A low rise of ground just inside the entrance, looking across the open Bagh. Nothing stands on it now.' },
    { id: 'far-wall', describe: 'The far side of the Bagh: high, bare backs of houses and a wall, the brick marked and patched.' },
    { id: 'well', describe: 'A covered well at the edge of the ground, a low parapet, marigolds laid on it.' },
    { id: 'notice-board', describe: 'A board at a crossroads in the old city where official proclamations are pasted, layers of torn paper.' },
    { id: 'cloth-shop', describe: 'A cloth merchant’s shop in a lane near the Bagh, bolts of cotton, a low platform to sit on. Lala Gian Chand sits here.' },
    { id: 'temple-road', describe: 'The road towards the Golden Temple, a well-kept tank glinting at the end of it. Harnam Singh stands here.' },
    { id: 'relief-room', describe: 'An upstairs room used by a relief committee: a table of lists, ink, a lamp. Abdul Aziz works here.' },
    { id: 'courtyard-door', describe: 'The door of a small house in a courtyard off a lane. Bibi Fatima sits on the step.' },
    { id: 'inquiry-table', describe: 'The inquiry hall: a long table with a green cloth, chairs for eight members, a witness chair, a stenographer’s desk. Mr Pinnock sits here.' },
    { id: 'evidence-box', describe: 'A tin dispatch box beside the stenographer’s desk, holding typed transcripts of evidence.' },
    { id: 'congress-office', describe: 'A rented office where volunteers of the Congress inquiry sort signed statements into bundles.' },
    { id: 'club-veranda', describe: 'The veranda of a club in the civil lines, wicker chairs, newspapers from Lahore and London. Mr Hargreave sits here.' },
    { id: 'barracks-step', describe: 'The step of a barrack block in the cantonment, a rifle rack inside the door. A rifleman sits here, cleaning his kit.' },
    { id: 'atlas-table', describe: 'The Archive annex: Halvorsen’s Atlas open at a plan of the Bagh, three numbers written in the margin.' },
    { id: 'lectern', describe: 'An Archive lectern with books and a letter in a protective sleeve.' },
  ],
  sketchRegions: ['bagh-entrance', 'bagh-ground', 'city-lanes', 'inquiry-hall', 'memorial'],
  artDirection:
    'Late afternoon in spring, warm dust and long shadows, the light gentle and never lurid. The old city of Amritsar (region city-lanes): narrow brick lanes, carved wooden balconies, shop platforms, a glimpse of the Golden Temple’s gold and its tank. The Jallianwala Bagh (regions bagh-entrance and bagh-ground) is an irregular open ground enclosed by the backs of houses and walls, entered by a narrow lane; a well; scrubby grass; a few trees; no figures of violence, ever: the ground is shown empty, as a place of memory. The inquiry hall (region inquiry-hall) is a high-ceilinged colonial room with fans, a green-clothed table and stacks of typed evidence. The civil lines and cantonment are wide, tree-lined and orderly. The Archive annex (region memorial) is quiet, with a plain wall where names can be written. People: shopkeepers, Sikh, Hindu and Muslim townspeople and villagers, women in dupattas, British officials in white, Indian soldiers in khaki. Sketch regions start in sepia and fill with colour as they resolve; the Bagh resolves to a soft, respectful palette, not bright.',
  premise: [
    { who: 'minerva', text: 'Dust and evening light, Reader. Amritsar, 1919. On 13 April troops under Brigadier-General Reginald Dyer fired on a crowd in the Jallianwala Bagh, a walled ground near the Golden Temple.' },
    { who: 'provost', text: 'I will be frank. The Canon’s draft leaves Amritsar out. Every figure is disputed, every account is accused of bias, and the Council cannot be seen to take sides in a quarrel that is still raw.' },
    { who: 'wren', text: 'A disputed number is not a disputed event. But that is a claim, and claims need evidence. We had better find out exactly what is contested, and what is not.' },
    { who: 'wren', text: 'The witnesses contradict each other. Good. Contradiction is where we learn what each of them could see. Listen to who is speaking, and from where.' },
    { who: 'minerva', text: 'The townspeople, the clerk, the official and the rifleman are composites. Dyer’s words, the two inquiries, Ratan Devi’s statement and the scholarship are real. We will not show the killing. We will listen to those who lived through it, and count with care.' },
  ],
  goals: [
    { text: 'Hear a survivor’s account of 13 April', done: 's-witness-survivors' },
    { text: 'Find a point on which opposed witnesses agree', done: 'b-witness-admission' },
    { text: 'Read the ground itself', done: 'b-witness-ground' },
    { text: 'Find out why the counts of the dead differ', done: 'b-witness-count' },
    { text: 'Establish what the firing was meant to do', done: 'b-witness-intent' },
    { text: 'Make the case for the Canon', done: 'b-witness-canon' },
    { text: 'Defend your account at the seminar', done: 'seminar' },
    { text: 'Try your method on a document you have not seen', done: 'transfer' },
  ],
  skills: ['perspective', 'corroboration', 'evidence', 'ethics', 'argument'],

  /* ------------------------------------------------------------ claims */
  claims: [
    { id: 'c-witness-event', text: 'On 13 April 1919 troops under Brigadier-General Reginald Dyer fired on a crowd gathered in the Jallianwala Bagh, Amritsar, in defiance of a ban on meetings.', status: 'consensus', sources: [HUNTER, CONGRESS, WAGNER] },
    { id: 'c-witness-warning', text: 'Dyer opened fire without warning, as he himself told the official inquiry.', status: 'consensus', sources: [HUNTER, WAGNER] },
    { id: 'c-witness-rounds', text: 'About fifty riflemen fired some 1,650 rounds over roughly ten minutes.', status: 'consensus', sources: [HUNTER, WAGNER, COLLETT] },
    { id: 'c-witness-unarmed', text: 'The official inquiry found the crowd unarmed, and found that the firing continued after the crowd had begun to disperse.', status: 'consensus', sources: [HUNTER] },
    { id: 'c-witness-moral', text: 'In his report of August 1919 Dyer wrote that his aim was no longer merely to disperse the crowd but to produce a “moral effect” throughout the Punjab.', status: 'consensus', sources: [HUNTER, COLLETT] },
    { id: 'c-witness-hunter', text: 'The Disorders Inquiry Committee, chaired by Lord Hunter, had five British and three Indian members and divided into majority and minority reports, printed in the same volume. Both criticised Dyer’s handling of the Bagh; they differed more over the wider disturbances and martial law, which the Indian members judged more severely.', status: 'consensus', sources: [HUNTER, SAYER] },
    { id: 'c-witness-379', text: 'The official figure of the dead was 379, with many more wounded.', status: 'consensus', sources: [HUNTER], note: 'That this was the official figure is certain. That it was the true toll is widely doubted.' },
    { id: 'c-witness-congress', text: 'The Indian National Congress held its own inquiry, published hundreds of witness statements, and estimated the dead at about 1,000, far above the official figure.', status: 'consensus', sources: [CONGRESS], note: 'The estimate of about 1,000 is widely reported; the report’s own wording was not checked in this build, so it is not quoted.' },
    { id: 'c-witness-toll', text: 'No one counted the dead that night; the true toll is unknown and is best given as a range from the official 379 to over 1,000.', status: 'strong', sources: [WAGNER, DATTA, HUNTER, CONGRESS], note: 'Historians differ on where in the range the truth most likely lies.' },
    { id: 'c-witness-undercount', text: 'Many historians think the official count too low, because it rested on lists compiled afterwards under martial law, when some families were reluctant to come forward and visitors from outside the city were hard to trace.', status: 'strong', sources: [WAGNER, DATTA] },
    { id: 'c-witness-ground', text: 'The Bagh was an enclosed ground with few, narrow ways out; survivors described people running for the exits, trying to climb the walls and jumping into a well.', status: 'consensus', sources: [CONGRESS, HUNTER, WAGNER] },
    { id: 'c-witness-baisakhi', text: 'The day was Baisakhi, a spring festival, and many people in the crowd had come into the city for it; how many knew of the ban is uncertain.', status: 'strong', sources: [WAGNER, DATTA], note: 'The proportion who knew of the ban cannot be recovered.' },
    { id: 'c-witness-ratan', text: 'Ratan Devi, whose husband was killed in the Bagh, told the Congress inquiry that she found his body among the dead and stayed beside it through the night.', status: 'consensus', sources: [CONGRESS] },
    { id: 'c-witness-tagore', text: 'Rabindranath Tagore renounced his knighthood in a letter to the Viceroy at the end of May 1919 in protest at the government’s actions in the Punjab.', status: 'consensus', sources: [TAGORE, WAGNER], note: 'Most copies date the letter 30 May 1919; some give 31 May.' },
    { id: 'c-witness-support', text: 'Much British opinion supported Dyer; a newspaper fund raised large sums for him, and the House of Lords passed a motion in his favour.', status: 'strong', sources: [SAYER, COLLETT] },
    { id: 'c-witness-wagner', text: 'Wagner explains the massacre through a colonial culture of fear, in which officials, haunted by memories of 1857, read Indian protest as rebellion.', status: 'disputed', sources: [WAGNER], note: 'A strong interpretation; debate concerns how far fear explains a deliberate decision.' },
    { id: 'c-witness-collett', text: 'Collett’s biography places the massacre within Dyer’s career and the army’s culture, and examines how his accounts changed after the event.', status: 'strong', sources: [COLLETT] },
    { id: 'c-witness-fiction', text: 'Lala Gian Chand, Harnam Singh, Abdul Aziz, Bibi Fatima, Mr Pinnock, Mr Hargreave and the rifleman are composites, as are the survivors’ composite statement, the crier’s account, the relief committee’s list, the official’s letter and the rifleman’s statement.', status: 'fiction', sources: [], note: 'They are modelled on the kinds of witness heard by the two inquiries and described by historians.' },
  ],

  /* ----------------------------------------------------------- sources */
  sources: [
    {
      id: 's-witness-survivors',
      title: 'Survivors in the crowd: what they told the inquiries',
      kind: 'testimony',
      authenticity: 'composite',
      creator: 'A composite of statements by people who were in the Bagh',
      date: '1919–20',
      place: 'Amritsar',
      audience: 'The Congress inquiry and, for some, the official inquiry',
      purpose: 'To record what happened, and to establish responsibility',
      provenance: 'Modelled on the hundreds of statements published by the Congress inquiry and on evidence heard by the official committee.',
      translation: 'Composite teaching document modelled on survivors’ statements published by the Congress inquiry (1920) and summarised in the v3 Archive.',
      text: 'There was no warning. The soldiers took up position at the entrance and began to fire. People ran for the few narrow ways out and tried to climb the walls; some jumped into the well. The firing went on while the crowd was fleeing. Many of the wounded and the dead lay where they fell through the night; no help came.',
      probes: [
        { id: 'composite', question: 'Why is this a composite, and what does that cost?', answer: 'It joins what many witnesses said in common. That shows agreement, but it hides each witness’s position, interest and memory. To weigh testimony properly you must return to the individual statements.', gives: ['k-witness-survivors'] },
        { id: 'collected', question: 'Who collected the statements, and when?', answer: 'Mostly the Congress inquiry, months later, with a political purpose. That is a reason to test them, not to discard them: test them against witnesses with opposite interests.' },
      ],
      gives: ['k-witness-survivors', 'k-witness-fleeing'],
      claims: ['c-witness-ground', 'c-witness-congress', 'c-witness-fiction'],
    },
    {
      id: 's-witness-dyer-evidence',
      title: 'Dyer’s evidence before the official inquiry (November 1919)',
      kind: 'testimony',
      authenticity: 'authentic-paraphrase',
      creator: 'Brigadier-General Reginald Dyer, questioned by the Disorders Inquiry Committee',
      date: '19 November 1919',
      place: 'Lahore',
      audience: 'The committee, and through its published evidence the public',
      purpose: 'To answer for his actions under questioning',
      provenance: 'Taken down by stenographers and printed in the committee’s volumes of evidence (1920).',
      translation: 'Paraphrase of Dyer’s answers as printed in the evidence volumes of the Hunter Committee (1920; vol. 3) and discussed by Collett (2005) and Wagner (2019). Not verbatim. The question about the armoured cars was put by one of the Indian members, Sir Chimanlal Setalvad.',
      text: 'Paraphrase. Dyer said he entered the Bagh with some fifty riflemen and opened fire at once, without warning. About 1,650 rounds were fired, and he said he stopped when his ammunition was running low. Asked about the armoured cars that could not pass the lane, he said that if he could have got them in he would probably have used their machine guns. He said he did not regard the care of the wounded as his business.',
      probes: [
        { id: 'against', question: 'Why should a perpetrator’s account carry weight?', answer: 'Because on these points he speaks against his own interest. A commander has every reason to claim he warned a crowd. When he admits he did not, the admission is strong evidence.', gives: ['k-witness-no-warning'] },
        { id: 'limits', question: 'What could Dyer not tell the committee?', answer: 'How many died, or what it was like in the crowd. He stood at the entrance and left soon after. On those questions, other witnesses are better placed.', gives: ['k-witness-1650'] },
      ],
      gives: ['k-witness-dyer', 'k-witness-no-warning'],
      claims: ['c-witness-warning', 'c-witness-rounds'],
    },
    {
      id: 's-witness-dyer-report',
      title: 'Dyer’s report to the General Staff (August 1919)',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Brigadier-General Reginald Dyer',
      date: 'August 1919',
      place: 'India',
      audience: 'His military superiors',
      purpose: 'To explain and justify his actions at Amritsar',
      provenance: 'Submitted through military channels and later laid before the official inquiry.',
      translation: 'Paraphrase of Dyer’s report as summarised in the v3 Archive and in Collett (2005); the phrase “moral effect” is his own.',
      text: 'Paraphrase. Dyer wrote that once he had decided to fire, it was no longer a question of merely dispersing the crowd, but of producing a sufficient “moral effect” throughout the Punjab.',
      probes: [
        { id: 'purpose', question: 'What does “moral effect” mean here?', answer: 'An effect on people who were not in the Bagh: an example meant to deter the whole province. That is a purpose beyond dispersal, in his own words.', gives: ['k-witness-moral-effect'] },
        { id: 'audience', question: 'Who was he writing for, and why does that matter?', answer: 'His superiors, after the event. He was justifying himself, so he presented the action as deliberate and necessary. Ironically, that makes his statement of purpose more credible, not less.' },
      ],
      gives: ['k-witness-moral-effect'],
      claims: ['c-witness-moral'],
    },
    {
      id: 's-witness-hunter-majority',
      title: 'The official inquiry: majority report (1920)',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'The Disorders Inquiry Committee (majority: the British members)',
      date: '1920',
      place: 'India; published in London',
      audience: 'The Government of India, Parliament and the public',
      purpose: 'To investigate the disturbances in the Punjab and judge the conduct of the authorities',
      provenance: 'Published as a parliamentary paper with volumes of evidence.',
      translation: 'Paraphrase of the committee’s findings on the Jallianwala Bagh, as summarised in the v3 Archive. Not verbatim.',
      text: 'Paraphrase. The official figure is 379 dead, with many more wounded. The crowd was unarmed. General Dyer fired without warning, and went on firing after the crowd had begun to disperse; both acts are open to criticism.',
      probes: [
        { id: 'figure', question: 'Where does “379” come from?', answer: 'Not from a count made that night: no one counted. It came from lists of the dead compiled afterwards and verified by officials. An official figure is still a source, made by someone, in some way.', gives: ['k-witness-379'] },
        { id: 'members', question: 'Who were the committee?', answer: 'Five British and three Indian members. The Indian members wrote a minority report. A committee that splits shows you where judgement, not fact, divided them.' },
      ],
      gives: ['k-witness-379'],
      claims: ['c-witness-379', 'c-witness-unarmed', 'c-witness-hunter'],
    },
    {
      id: 's-witness-hunter-minority',
      title: 'The official inquiry: minority report of the Indian members (1920)',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'The three Indian members of the Disorders Inquiry Committee',
      date: '1920',
      place: 'India; published in London',
      audience: 'The Government of India, Parliament and the public',
      purpose: 'To record their disagreement with the majority’s judgements',
      provenance: 'Printed in the same volume as the majority report.',
      translation: 'Paraphrase of the minority report’s stance, following later summaries. Not verbatim; consult the report before quoting.',
      text: 'Paraphrase. The Indian members accepted much of the account of events, but dissented on the wider issues: they did not accept that the disturbances amounted to rebellion, and they judged the firing and the conduct of martial law more severely than their British colleagues.',
      probes: [
        { id: 'same', question: 'If they agreed on events, what did they disagree about?', answer: 'Judgement: how to characterise and condemn what all members accepted had happened. A split over judgement can coexist with agreement on facts.' },
      ],
      claims: ['c-witness-hunter'],
    },
    {
      id: 's-witness-congress',
      title: 'The Congress inquiry report (1920)',
      kind: 'record',
      authenticity: 'authentic-paraphrase',
      creator: 'Commissioners appointed by the Punjab Sub-Committee of the Indian National Congress',
      date: '1920',
      place: 'India',
      audience: 'The Indian public, the government and the world',
      purpose: 'To establish what happened in the Punjab and to hold the government to account',
      provenance: 'Published with hundreds of signed statements from witnesses.',
      translation: 'Paraphrase of the report’s findings on the dead. Not verbatim: its own wording was not checked in this build.',
      text: 'Paraphrase. Drawing on hundreds of statements, the commissioners put the dead at about 1,000, far more than the official figure. They printed survivors’ accounts of the firing, the closed exits and the night that followed.',
      probes: [
        { id: 'interest', question: 'Does the Congress inquiry have an interest?', answer: 'Yes: it set out to hold the government to account. So did the official inquiry have interests. Weigh each where it is strong: Congress on what the crowd experienced, Hunter on what Dyer admitted.', gives: ['k-witness-1000'] },
        { id: 'estimate', question: 'Is 1,000 a count?', answer: 'No. It is an estimate built from statements: a judgement that a higher figure is credible, not a list of a thousand names. Read the report’s own wording before you quote it.' },
      ],
      gives: ['k-witness-1000'],
      claims: ['c-witness-congress', 'c-witness-toll'],
    },
    {
      id: 's-witness-ratan',
      title: 'Ratan Devi’s statement to the Congress inquiry',
      kind: 'testimony',
      authenticity: 'authentic-paraphrase',
      creator: 'Ratan Devi, a widow of Amritsar whose husband was killed in the Bagh',
      date: '1919',
      place: 'Amritsar',
      audience: 'The Congress inquiry',
      purpose: 'To bear witness to her husband’s death and to the night that followed',
      provenance: 'Published among the statements in the Congress inquiry’s report.',
      translation: 'Paraphrase of her statement as given in the v3 Archive; read the published statement for her own words.',
      text: 'Paraphrase. When she heard the firing she went to the Bagh to look for her husband. She found him among the dead. No one came to help. She stayed by his body all night, keeping the dogs away with a bamboo stick. It was hard, she said, to describe what happened to her that night in the Bagh.',
      probes: [
        { id: 'what', question: 'What can her testimony establish that no other source can?', answer: 'The night: that the dead and wounded lay in the Bagh until morning without help, and what that meant for one family. Counts and reports leave this out.', gives: ['k-witness-night'] },
        { id: 'how', question: 'How should a historian use a statement like this?', answer: 'With care and with respect. Corroborate the facts it states; do not mine it for drama. Her grief is not evidence of a number, but it is evidence of what the event was.' },
      ],
      gives: ['k-witness-night'],
      claims: ['c-witness-ratan'],
    },
    {
      id: 's-witness-site',
      title: 'The Bagh itself',
      kind: 'object',
      authenticity: 'object',
      creator: 'The ground, its walls and buildings',
      date: 'As in 1919; later made a memorial',
      place: 'Amritsar',
      purpose: 'A place: an open ground used for gatherings',
      provenance: 'The site survives as a national memorial. It has been rebuilt and landscaped more than once, so what stands today is curated, not untouched.',
      text: 'An irregular open ground enclosed on all sides by the backs of houses and walls. The main way in is a narrow lane. There are few other ways out, all narrow. A well stands at one edge.',
      probes: [
        { id: 'reads', question: 'What does the ground explain?', answer: 'Why so many died: a crowd under fire in an enclosed space with few narrow exits had almost nowhere to go. The ground makes the survivors’ accounts physically intelligible.', gives: ['k-witness-walls', 'k-witness-exits'] },
        { id: 'altered', question: 'Can the memorial be read as 1919?', answer: 'Only with care. Memorials are rebuilt to remember, not to preserve evidence. Use photographs and plans from 1919–20 to check what you see.' },
      ],
      gives: ['k-witness-walls', 'k-witness-exits'],
      claims: ['c-witness-ground'],
    },
    {
      id: 's-witness-photo',
      title: 'A photograph of the Bagh, 1919–20',
      kind: 'image',
      authenticity: 'object',
      creator: 'An unidentified photographer',
      date: '1919 or 1920',
      place: 'Amritsar',
      purpose: 'To record the site, probably for the inquiries or the press',
      provenance: 'Photographs of the Bagh were taken in the months after the massacre and reproduced in reports and books. The Archive’s copy is a reproduction.',
      text: 'A black-and-white photograph: bare ground, a few trees, and the high, windowless backs of houses closing the space on every side. In one corner, the narrow mouth of the entrance lane.',
      probes: [
        { id: 'when', question: 'What can a photograph taken months later show?', answer: 'The layout: walls, exits, distances. Not the event, nor the crowd. Its value is that it predates the memorial’s rebuilding.' },
      ],
      claims: ['c-witness-ground'],
    },
    {
      id: 's-witness-crier',
      title: 'The crier’s account of the proclamation',
      kind: 'testimony',
      authenticity: 'composite',
      creator: 'A town crier who beat the drum for the proclamation (composite)',
      date: '1919',
      place: 'Amritsar',
      audience: 'The Reader',
      purpose: 'To say where the proclamation banning gatherings was read',
      provenance: 'Imagined, but modelled on evidence given to the inquiries about how and where the ban was announced.',
      translation: 'Composite teaching document modelled on evidence to the Hunter Committee and the Congress inquiry about the proclamation of 13 April 1919.',
      text: '“On the morning of the thirteenth I went with the soldiers and beat the drum at the places they named, and the order was read: no gatherings; any gathering would be dispersed by force. It was read at some crossroads and not at others. It was hot, and many people were at the Temple for Baisakhi.”',
      probes: [
        { id: 'knew', question: 'Does this show the crowd knew of the ban?', answer: 'It shows the ban was proclaimed, in some places, that morning. It cannot show how many in the Bagh had heard it, especially visitors from the villages.', gives: ['k-witness-dispersed'] },
      ],
      gives: ['k-witness-baisakhi'],
      claims: ['c-witness-baisakhi', 'c-witness-fiction'],
    },
    {
      id: 's-witness-list',
      title: 'The relief committee’s list of the dead',
      kind: 'record',
      authenticity: 'composite',
      creator: 'Volunteers of a relief committee in Amritsar (composite)',
      date: '1919',
      place: 'Amritsar',
      audience: 'The committee, families and the inquiries',
      purpose: 'To record the names of the dead and help their families',
      provenance: 'Imagined. Lists like it were compiled house by house after the massacre and checked by officials.',
      translation: 'Composite teaching document modelled on the lists of the dead compiled in Amritsar after April 1919 and discussed by Datta (1969) and Wagner (2019).',
      text: 'Names, fathers’ names, ages, lanes. Many entries read “from village …, came for Baisakhi”. Some read only “a man from outside, name unknown”. A note in the margin: “Several families would not give names. They fear the martial law courts.”',
      probes: [
        { id: 'gaps', question: 'Who is missing from a list like this?', answer: 'Visitors whose families lived far away, people with no one to report them, and families too afraid to come forward under martial law. Lists undercount for reasons you can name.', gives: ['k-witness-martial-law'] },
        { id: 'names', question: 'Why do the names matter, beyond the count?', answer: 'Because each is a person. A historian of a massacre owes the dead their names where they can be recovered, and an honest note where they cannot.' },
      ],
      claims: ['c-witness-undercount', 'c-witness-fiction'],
    },
    {
      id: 's-witness-counts',
      title: 'The counts of the dead, side by side',
      kind: 'data',
      authenticity: 'scholarship',
      creator: 'Compiled by Tobias Wren from the Hunter report (1920), the Congress report (1920) and later scholarship',
      date: '1920 to the present',
      place: 'The Archive',
      purpose: 'To show what each figure is, and how it was made',
      provenance: 'Wren’s working table. Each figure carries its source.',
      text: 'Official figure (Hunter Committee, 1920): 379 dead, many more wounded; built from lists compiled after the event and checked by officials. Congress inquiry (1920): about 1,000 dead; an estimate built from statements. Count made on the night: none. Historians today give a range and explain it.',
      probes: [
        { id: 'kinds', question: 'Are these the same kind of number?', answer: 'No. One is a verified minimum from lists; the other a reasoned judgement of plausibility. Neither is a count. The range between them is the honest answer.', gives: ['k-witness-range'] },
      ],
      gives: ['k-witness-range'],
      claims: ['c-witness-379', 'c-witness-congress', 'c-witness-toll'],
    },
    {
      id: 's-witness-rifleman',
      title: 'A rifleman’s statement',
      kind: 'testimony',
      authenticity: 'composite',
      creator: 'A rifleman of the firing party (composite)',
      date: 'Late 1919',
      place: 'Amritsar cantonment',
      audience: 'The Reader, unofficially',
      purpose: 'To say what he did and saw',
      provenance: 'Imagined. Indian soldiers in the firing party are almost silent in the records.',
      translation: 'Composite teaching document modelled on what is known of the firing party from the official evidence; no rifleman’s own statement is used.',
      text: '“We formed up on the high ground by the entrance. The order came and we fired. I fired until my pouches were nearly empty. I looked only at the ground in front of me. Afterwards we marched out. I do not talk about it in the barracks. No one does.”',
      probes: [
        { id: 'silence', question: 'What does his silence tell you?', answer: 'That the men who fired had no voice in either inquiry. Colonial soldiers obeying a British officer appear in the record as rounds expended, not as witnesses.', gives: ['k-witness-rifleman'] },
        { id: 'corroborate', question: 'Does he corroborate anyone?', answer: 'Dyer, on the position and on firing until ammunition ran low. A soldier with no interest in Dyer’s defence confirms the shape of what Dyer admitted.' },
      ],
      claims: ['c-witness-rounds', 'c-witness-fiction'],
    },
    {
      id: 's-witness-letter',
      title: 'A British official’s letter to a Lahore newspaper',
      kind: 'letter',
      authenticity: 'composite',
      creator: 'Lionel Hargreave, a British official at Amritsar (composite)',
      date: '1919',
      place: 'Amritsar',
      audience: 'British readers in India',
      purpose: 'To defend Dyer and the authorities',
      provenance: 'Imagined, modelled on letters and articles supporting Dyer that Sayer (1991) studied.',
      translation: 'Composite teaching document modelled on British defences of Dyer in 1919–20 as discussed by Sayer (1991).',
      text: '“Those who were not in Amritsar after the murders of the tenth cannot judge. A rising was imminent. General Dyer’s firmness saved the Punjab, and Europeans throughout the province owe their lives to it.”',
      probes: [
        { id: 'basis', question: 'What is “a rising was imminent” based on?', answer: 'Fear and the riots of 10 April, in which Europeans were killed. It is a claim about what would have happened, which no evidence can confirm. Note that he speaks with certainty about a counterfactual.', gives: ['k-witness-official'] },
      ],
      claims: ['c-witness-support', 'c-witness-fiction'],
    },
    {
      id: 's-witness-tagore',
      title: 'Tagore’s letter renouncing his knighthood (May 1919)',
      kind: 'letter',
      authenticity: 'authentic-paraphrase',
      creator: 'Rabindranath Tagore',
      date: '30 May 1919 (31 May in some copies)',
      place: 'Calcutta',
      audience: 'The Viceroy, Lord Chelmsford, and the public',
      purpose: 'To protest against the government’s actions in the Punjab',
      provenance: 'Sent to the Viceroy and published in the press, in The Statesman of 3 June 1919.',
      translation: 'Paraphrase of the letter’s argument. Not verbatim.',
      text: 'Paraphrase. Tagore writes that news of the sufferings and humiliations inflicted in the Punjab has reached him despite the silence imposed on the press. Badges of honour, he says, now make the shame glaring, and he asks to be relieved of his knighthood so that he may stand beside his countrymen.',
      probes: [
        { id: 'when', question: 'What does the date tell you?', answer: 'That within seven weeks, despite censorship, news of the Punjab had spread enough to move India’s most famous writer to a public protest, long before either inquiry reported.' },
      ],
      claims: ['c-witness-tagore'],
    },
    {
      id: 's-witness-wagner',
      title: 'Kim A. Wagner, Amritsar 1919 (2019)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Kim A. Wagner',
      date: '2019',
      place: 'New Haven and London',
      purpose: 'To reconstruct the massacre and explain how it came to happen',
      provenance: 'A centenary history drawing on the inquiries’ evidence and colonial archives.',
      text: 'Wagner reconstructs the events of April 1919 in close detail and explains the massacre through a colonial culture of fear: British officials, haunted by memories of 1857, read protest as rebellion. He rejects both imperial apologetics and the simplifications of later myth.',
      probes: [
        { id: 'excuse', question: 'Does explaining Dyer’s fear excuse him?', answer: 'No. Explaining how a decision became thinkable is not the same as excusing it. Dyer’s own words show a deliberate choice; the culture of fear explains why it seemed reasonable to him and his supporters.' },
      ],
      claims: ['c-witness-wagner', 'c-witness-toll'],
    },
    {
      id: 's-witness-sayer',
      title: 'Derek Sayer, “British Reaction to the Amritsar Massacre” (1991)',
      kind: 'scholarship',
      authenticity: 'scholarship',
      creator: 'Derek Sayer',
      date: '1991',
      place: 'Past and Present',
      purpose: 'To explain why so many Britons defended Dyer',
      provenance: 'A peer-reviewed article.',
      text: 'Sayer examines how British opinion divided over Dyer in 1919–20: how many defended him as the saviour of the Punjab, funds were raised for him and the House of Lords supported him, while the government and the Commons majority condemned his conduct.',
      probes: [
        { id: 'use', question: 'What does Sayer help you read?', answer: 'Defences of Dyer as evidence of British attitudes, not of what happened in the Bagh. A letter claiming he saved the Punjab tells you about its writer’s world.' },
      ],
      claims: ['c-witness-support'],
    },
  ],

  /* ------------------------------------------------------------- clues */
  clues: [
    { id: 'k-witness-dyer', label: 'General Dyer', category: 'person' },
    { id: 'k-witness-survivors', label: 'survivors in the crowd', category: 'person' },
    { id: 'k-witness-official', label: 'British officials of the city', category: 'person' },
    { id: 'k-witness-rifleman', label: 'the riflemen', category: 'person' },
    { id: 'k-witness-no-warning', label: 'fired without warning', category: 'action' },
    { id: 'k-witness-fleeing', label: 'kept firing as people fled', category: 'action' },
    { id: 'k-witness-dispersed', label: 'ordered the crowd to disperse', category: 'action' },
    { id: 'k-witness-walls', label: 'walls on every side', category: 'thing' },
    { id: 'k-witness-exits', label: 'a few narrow exits', category: 'thing' },
    { id: 'k-witness-well', label: 'the well', category: 'thing' },
    { id: 'k-witness-379', label: '379', category: 'quantity' },
    { id: 'k-witness-1000', label: 'about a thousand', category: 'quantity' },
    { id: 'k-witness-1650', label: 'about 1,650 rounds', category: 'quantity' },
    { id: 'k-witness-range', label: 'a range, not a number', category: 'quantity' },
    { id: 'k-witness-martial-law', label: 'fear under martial law', category: 'cause' },
    { id: 'k-witness-moral-effect', label: 'a “moral effect” across the Punjab', category: 'cause' },
    { id: 'k-witness-panic', label: 'panic', category: 'cause' },
    { id: 'k-witness-baisakhi', label: 'Baisakhi day', category: 'time' },
    { id: 'k-witness-night', label: 'the night after', category: 'time' },
  ],

  /* -------------------------------------------------------- characters */
  characters: [
    {
      id: 'p-witness-lala',
      name: 'Lala Gian Chand',
      role: 'Cloth merchant of Amritsar, a survivor',
      composite: true,
      look: { skin: '#b07a50', robe: '#e8e0cc', trim: '#8a6a3a', hair: '#3a3030', hat: 'turban', prop: 'none', elder: true },
      anchor: 'cloth-shop',
      brief: 'A Hindu cloth merchant in his fifties who went to the Bagh to hear the speeches and survived by lying flat against a wall. Measured, dignified, frightened of martial law courts. He knows what he saw from where he lay: the soldiers at the entrance, no warning, the firing going on as people ran. He withholds, until he trusts the Reader, that he had heard of the ban that morning and went anyway, because he fears prosecution. He does not know how many died and refuses to guess.',
      greeting: [
        { who: 'p-witness-lala', text: 'Sit, please. You are not from the police? Forgive me. This year one asks. What do you want to know about the Bagh?' },
      ],
      topics: [
        { id: 'day', label: 'What he saw on 13 April', lines: [
          { who: 'p-witness-lala', text: 'There were speeches. Thousands sitting on the ground, many from the villages, there for Baisakhi. Then soldiers came through the lane and knelt on the high ground. No one told us to go. They fired.' },
          { who: 'p-witness-lala', text: 'I lay flat by the wall. The firing went on while people ran to the gaps in the walls. I will not describe more than that. Others have told the inquiry; their statements are with the Congress volunteers.' },
        ], gives: ['s-witness-survivors'] },
        { id: 'ban', label: 'Whether he knew of the ban', requires: ['s-witness-crier'], lines: [
          { who: 'p-witness-lala', text: 'You have spoken to the crier. Then I will be honest. I heard the drum that morning, in the next street. I went anyway. I thought: they will not fire on a meeting.' },
          { who: 'p-witness-lala', text: 'Put that in your Atlas, but do not put my name. The martial law courts are still sitting.' },
        ] },
        { id: 'number', label: 'How many died', lines: [
          { who: 'p-witness-lala', text: 'I do not know. I could see only what was near me. Anyone who tells you a number from that day, ask them where they were standing.' },
        ] },
      ],
      present: [
        { source: 's-witness-dyer-evidence', lines: [
          { who: 'p-witness-lala', text: 'He says it himself? No warning? I had thought the government would deny it. If he admits that, then on that point at least no one can call us liars.' },
        ] },
        { source: 's-witness-letter', lines: [
          { who: 'p-witness-lala', text: '“Saved the Punjab.” From what? From me, lying by a wall?' },
        ] },
        { source: 's-witness-site', lines: [
          { who: 'p-witness-lala', text: 'Yes. That is the lane. That is the only way most of us knew. When it was filled with soldiers, there was nowhere.' },
        ] },
      ],
      shrug: 'I am a cloth merchant. I can tell you only what I saw.',
      barks: ['Sit, please.', 'Ask where they were standing.'],
    },
    {
      id: 'p-witness-harnam',
      name: 'Harnam Singh',
      role: 'A farmer from a village near Amritsar',
      composite: true,
      look: { skin: '#9a6a44', robe: '#d8d0b8', trim: '#2a3a6a', hair: '#2a2420', hat: 'turban', prop: 'staff' },
      anchor: 'temple-road',
      brief: 'A Sikh farmer in his forties who came to Amritsar for Baisakhi with his nephew, visited the Golden Temple, and rested in the Bagh in the afternoon. He had not heard of any ban. His nephew was killed. He is plain-spoken and bitter, and proud that his village sent many men to the army in the war. He knows nothing of the speeches or politics, and is certain only of what happened to him and his nephew.',
      greeting: [
        { who: 'p-witness-harnam', text: 'Sat Sri Akal. You are asking about the Bagh. Everyone asks now. In April nobody asked; they only shot.' },
      ],
      topics: [
        { id: 'festival', label: 'Why he was in the city', lines: [
          { who: 'p-witness-harnam', text: 'Baisakhi. We come every year: the Temple, the fair, cattle, sweets for the children. My nephew wanted to see the city. We went to the Bagh because there was shade and people. Who knew it was a meeting?' },
        ], gives: ['k-witness-baisakhi'] },
        { id: 'ban', label: 'The ban on meetings', lines: [
          { who: 'p-witness-harnam', text: 'Ban? Nobody beat a drum at the Temple. We came in from the village that morning. My village gave thirty men to the army in the war. Did they think we came to make a rebellion with sweets?' },
        ] },
        { id: 'nephew', label: 'His nephew', requires: ['s-witness-list'], lines: [
          { who: 'p-witness-harnam', text: 'He was nineteen. His name is on the volunteers’ list, I made sure. Many from the villages are not. Their families are far away, or afraid.' },
        ], gives: ['k-witness-martial-law'] },
      ],
      present: [
        { source: 's-witness-crier', lines: [
          { who: 'p-witness-harnam', text: '“Read at some crossroads.” Not at mine.' },
        ] },
        { source: 's-witness-dyer-report', lines: [
          { who: 'p-witness-harnam', text: 'A “moral effect”. On whom? On my nephew’s mother? That is what it had.' },
        ] },
        { source: 's-witness-counts', lines: [
          { who: 'p-witness-harnam', text: 'Three hundred and seventy-nine. Is my nephew in it? Then he is one. Someone else’s son is not in it. Then he is nothing, in your numbers.' },
        ] },
      ],
      shrug: 'I am a farmer. I know my fields and my family.',
      barks: ['Sat Sri Akal.', 'We came for Baisakhi.'],
    },
    {
      id: 'p-witness-aziz',
      name: 'Abdul Aziz',
      role: 'Volunteer compiling lists of the dead',
      composite: true,
      look: { skin: '#a87a52', robe: '#e8e4d8', trim: '#4a6a4a', hair: '#1a1414', hat: 'cap', prop: 'book' },
      anchor: 'relief-room',
      brief: 'A Muslim schoolteacher in his twenties who volunteered with a relief committee and has spent months going house to house compiling names of the dead. Methodical, sleepless, angry in a controlled way. He knows exactly how the lists were made and why they are incomplete: visitors from villages, families who fear martial law courts, people with no one left to report them. He will not inflate a figure, and he despises those who do as much as those who minimise.',
      greeting: [
        { who: 'p-witness-aziz', text: 'If you have come for a number, I will disappoint you. If you have come for names, sit down. I have more names than I know what to do with, and not as many as there should be.' },
      ],
      topics: [
        { id: 'lists', label: 'How the lists were made', lines: [
          { who: 'p-witness-aziz', text: 'House to house, lane by lane. A name, a father’s name, an age. Officials check them against their own inquiries. Here: the committee’s list. Read the margins as well as the columns.' },
        ], gives: ['s-witness-list'] },
        { id: 'fear', label: 'Why families stay silent', requires: ['s-witness-list'], lines: [
          { who: 'p-witness-aziz', text: 'Martial law. Men taken for questioning, whipped, tried in special courts. If your son died at an unlawful assembly, are you going to tell the government? Some families tell us and beg us not to pass the name on.' },
        ], gives: ['k-witness-martial-law'] },
        { id: 'numbers', label: 'The official figure and the higher ones', requires: ['b-witness-count'], lines: [
          { who: 'p-witness-aziz', text: 'Three hundred and seventy-nine is the names they could verify. That is a floor. A thousand is a judgement from what people saw. I believe the truth is above the floor. I cannot prove where.' },
          { who: 'p-witness-aziz', text: 'Write that down exactly like that. Do not round me up and do not round me down.' },
        ] },
      ],
      present: [
        { source: 's-witness-hunter-majority', lines: [
          { who: 'p-witness-aziz', text: 'Their 379 is built partly from our lists. Then they print it as though it were complete. A list is never complete. That is the first thing a list teaches you.' },
        ] },
        { source: 's-witness-congress', lines: [
          { who: 'p-witness-aziz', text: 'About a thousand, they say: an estimate, from statements. They did not say “we counted a thousand”. Good. I would have walked out if they had.' },
        ] },
      ],
      shrug: 'I keep lists of the dead. That is not on any of them.',
      barks: ['Names, not numbers.', 'Read the margins.'],
    },
    {
      id: 'p-witness-fatima',
      name: 'Bibi Fatima',
      role: 'A mother in a lane near the Bagh',
      composite: true,
      look: { skin: '#a8784e', robe: '#5a6a7a', trim: '#e8e0d0', hair: '#4a4040', hat: 'veil', prop: 'none', elder: true },
      anchor: 'courtyard-door',
      brief: 'A widow in her fifties whose only son went to the Bagh and never came home. She has not given his name to anyone, because men from the lane were taken for questioning under martial law and she fears for her remaining family. She speaks quietly, with long pauses, and does not want pity. She will speak of her son only when the Reader shows they understand why the lists are incomplete. She cannot say how he died; she knows only that he did not come back.',
      greeting: [
        { who: 'p-witness-fatima', text: 'You are kind to stop. There is nothing to see here. Only a door.' },
      ],
      topics: [
        { id: 'lane', label: 'The lane in April', lines: [
          { who: 'p-witness-fatima', text: 'That evening the whole lane was listening for footsteps. Some came home. Some came home carried. Some did not come home.' },
        ] },
        { id: 'son', label: 'Her son', requires: ['k-witness-martial-law'], lines: [
          { who: 'p-witness-fatima', text: 'You understand, then, why I have told no one. They took the neighbour’s boys for questioning. I have a daughter. I have her husband.' },
          { who: 'p-witness-fatima', text: 'My son was called Rahim. He was twenty-two and he sold fruit. He went to hear the speeches. He did not come back. Now his name is in your book, and in no other.' },
          { who: 'minerva', text: 'Rahim is a composite, standing for those whose deaths were never reported. The historian’s duty to such people is honesty about what cannot be counted.' },
        ] },
      ],
      present: [
        { source: 's-witness-list', lines: [
          { who: 'p-witness-fatima', text: '“Several families would not give names.” Yes. That is us.' },
        ] },
        { source: 's-witness-ratan', lines: [
          { who: 'p-witness-fatima', text: 'I have heard of her. She stayed all night. I did not even know where to go. Read me what she said. … Thank you. That is enough.' },
        ] },
      ],
      shrug: 'I do not know about such things. I know my door.',
      barks: ['Only a door.'],
    },
    {
      id: 'p-witness-pinnock',
      name: 'Mr Arthur Pinnock',
      role: 'Stenographer to the official inquiry',
      composite: true,
      look: { skin: '#ecc8a8', robe: '#e8e4d8', trim: '#3a3a44', hair: '#7a6040', hat: 'none', prop: 'book' },
      anchor: 'inquiry-table',
      brief: 'A British stenographer of thirty-five attached to the Disorders Inquiry Committee. Scrupulous, proud of his verbatim record, privately shaken by some of what he has taken down. He knows the committee’s procedure, its membership and the evidence volumes, and that many Indian witnesses chose to give their statements to the Congress inquiry instead. He withholds his own reaction to Dyer’s evidence until shown the report in which Dyer explained his purpose.',
      greeting: [
        { who: 'p-witness-pinnock', text: 'Everything said in this room goes into my notebook and from my notebook into print. That is my whole job: exactness. What would you like to read?' },
      ],
      topics: [
        { id: 'evidence', label: 'Dyer\'s evidence', lines: [
          { who: 'p-witness-pinnock', text: 'The General gave evidence for most of a day. He was very frank. The transcript is in the box; the Archive may read it. I would ask you to read all of it, not only the famous lines.' },
        ], gives: ['s-witness-dyer-evidence'] },
        { id: 'findings', label: 'The committee\'s findings', requires: ['s-witness-dyer-evidence'], lines: [
          { who: 'p-witness-pinnock', text: 'Eight members, five British and three Indian. They could not agree on the judgements, so there are two reports. Both are here.' },
        ], gives: ['s-witness-hunter-majority', 's-witness-hunter-minority'] },
        { id: 'report', label: 'Dyer\'s report to his superiors', requires: ['b-witness-admission'], lines: [
          { who: 'p-witness-pinnock', text: 'His written report was laid before the committee too. I typed the copy. It is shorter than his evidence, and in some ways more revealing.' },
        ], gives: ['s-witness-dyer-report'] },
        { id: 'boycott', label: 'Who did not testify here', requires: ['s-witness-hunter-majority'], lines: [
          { who: 'p-witness-pinnock', text: 'Many Indian witnesses gave their statements to the Congress inquiry instead. Their reasons were political, and not unreasonable. It means our record is thinner on the crowd than on the officials.' },
        ] },
      ],
      present: [
        { source: 's-witness-dyer-report', lines: [
          { who: 'p-witness-pinnock', text: '“Moral effect.” I have taken down a great many things in my career. I put my pen down after that one. Only for a moment. Then I picked it up again, because it is my job.' },
        ] },
        { source: 's-witness-congress', lines: [
          { who: 'p-witness-pinnock', text: 'The other inquiry. We are not supposed to read it. I have read it. Their statements fill in what our witnesses could not see.' },
        ] },
      ],
      shrug: 'That was not said in this room, so I have no record of it.',
      barks: ['Exactness.', 'Read all of it.'],
    },
    {
      id: 'p-witness-hargreave',
      name: 'Mr Lionel Hargreave',
      role: 'British civil official at Amritsar',
      composite: true,
      look: { skin: '#f0c8a8', robe: '#e8e4d8', trim: '#a08050', hair: '#a09080', hat: 'brimmed', prop: 'staff', elder: true },
      anchor: 'club-veranda',
      brief: 'A senior British civilian of fifty-five who was in Amritsar during the riots of 10 April, when Europeans were killed, and was badly frightened. He believes Dyer saved the province and writes to the papers saying so. He did not go to the Bagh and knows of it only from the military; when shown Dyer’s own words about warning and purpose, he grows uncomfortable and falls back on what might have happened. He is not a monster, which is the point: he shows how fear made the unthinkable seem reasonable.',
      greeting: [
        { who: 'p-witness-hargreave', text: 'The Archive, is it? Then I hope you will record the other side. You were not here on the tenth. Men I dined with were murdered in the street.' },
      ],
      topics: [
        { id: 'tenth', label: 'The riots of 10 April', lines: [
          { who: 'p-witness-hargreave', text: 'Two local leaders were arrested and sent away. Crowds came, there was firing at the bridges, and then the mobs went through the city. Europeans were killed. Banks burned. A missionary woman was attacked in a lane. One does not forget that.' },
        ] },
        { id: 'dyer', label: 'His view of Dyer', lines: [
          { who: 'p-witness-hargreave', text: 'Dyer did what had to be done. A rising was coming. If his men were rattled and fired too long, well, that is war. Here, I wrote to the paper. Read it.' },
        ], gives: ['s-witness-letter', 'k-witness-panic'] },
        { id: 'bagh', label: 'Whether he saw the Bagh', requires: ['b-witness-intent'], lines: [
          { who: 'p-witness-hargreave', text: 'No. I was at the fort. I heard the firing. I was told it was necessary, and I believed it, because I needed to.' },
        ] },
      ],
      present: [
        { source: 's-witness-dyer-report', lines: [
          { who: 'p-witness-hargreave', text: '“Moral effect throughout the Punjab.” He wrote that? Not panic, then. A decision.' },
          { who: 'p-witness-hargreave', text: 'I said rattled because I preferred it. I see that I preferred it.' },
        ] },
        { source: 's-witness-dyer-evidence', lines: [
          { who: 'p-witness-hargreave', text: 'No warning. Well. He was within his rights under martial law. I think. I am less sure than I was this morning.' },
        ] },
        { source: 's-witness-tagore', lines: [
          { who: 'p-witness-hargreave', text: 'Tagore! The Nobel man. Gave back his knighthood. Half my club called it theatre. I thought it rather brave, and said nothing.' },
        ] },
      ],
      shrug: 'Not my department, I am afraid.',
      barks: ['You were not here on the tenth.', 'Firmness, sir.'],
    },
    {
      id: 'p-witness-rifleman',
      name: 'Rifleman Dal Bahadur',
      role: 'A soldier of the firing party',
      composite: true,
      look: { skin: '#c89a70', robe: '#8a7a50', trim: '#3a3a2a', hair: '#141010', hat: 'brimmed', prop: 'none' },
      anchor: 'barracks-step',
      brief: 'A Gurkha rifleman in his twenties who was in the firing party. Quiet, disciplined, speaks briefly and looks at his boots. He obeyed orders and believes a soldier must; he also does not sleep well. He knows the position, the order, the rounds he fired and the view directly in front of him; he did not see the whole Bagh and never saw the dead counted. He will speak only after the Reader shows they understand that the purpose was decided by the general, not by him.',
      greeting: [
        { who: 'p-witness-rifleman', text: 'Sahib or memsahib. I am cleaning my rifle. I have nothing to say.' },
      ],
      topics: [
        { id: 'duty', label: 'Soldiering', lines: [
          { who: 'p-witness-rifleman', text: 'A soldier obeys. My father was a soldier. In the war we were in France. Here we are in the Punjab. Wherever they send us.' },
        ] },
        { id: 'day', label: 'The thirteenth', requires: ['b-witness-intent'], lines: [
          { who: 'p-witness-rifleman', text: 'You know already it was the general’s order and the general’s reason. Then I will tell you what I did. Not what I felt.' },
        ], gives: ['s-witness-rifleman'] },
      ],
      present: [
        { source: 's-witness-dyer-evidence', lines: [
          { who: 'p-witness-rifleman', text: 'Sixteen hundred and fifty. That is near enough what we carried, all of us. We fired until the pouches were light.' },
        ] },
        { source: 's-witness-site', lines: [
          { who: 'p-witness-rifleman', text: 'I do not go there.' },
        ] },
      ],
      shrug: 'I do not know about that.',
      barks: ['Nothing to say.'],
    },
  ],

  /* ---------------------------------------------------------- hotspots */
  hotspots: [
    { anchor: 'atlas-table', label: 'Halvorsen\'s plan of the Bagh', lines: [
      { who: 'narrator', text: 'A careful plan of the Bagh: walls, lane, well. In the margin, three numbers in Halvorsen’s hand: 379, 1,000, “?”. None is circled.' },
      { who: 'halvorsen', text: 'Beneath, in green ink: “Who is speaking, and what could each of them see?”' },
    ] },
    { anchor: 'lane-mouth', label: 'The entrance lane', lines: [
      { who: 'narrator', text: 'The lane is narrow enough to touch both walls with outstretched arms. It opens onto the ground through a gap no wider than a doorway and a half.' },
      { who: 'wren', text: 'Before you read a single statement, stand here. Every witness came through this lane, or failed to leave by it.' },
    ], gives: ['s-witness-site'] },
    { anchor: 'notice-board', label: 'Proclamations at the crossroads', lines: [
      { who: 'narrator', text: 'Layers of pasted orders, the newest in English and Urdu. A crier with his drum rests in the shade nearby and is willing to talk.' },
    ], gives: ['s-witness-crier'] },
    { anchor: 'well', label: 'The well', requires: ['s-witness-survivors'], lines: [
      { who: 'narrator', text: 'A low parapet. Marigolds. The Archive does not reconstruct what happened here.' },
      { who: 'minerva', text: 'Survivors said that some people jumped into the well to escape the firing. A plaque at the memorial gives a number for those taken from it. No count from 1919 confirms it. We can honour them without a number.' },
    ], gives: ['k-witness-well'] },
    { anchor: 'raised-ground', label: 'The rise by the entrance', requires: ['b-witness-admission'], lines: [
      { who: 'narrator', text: 'From the rise you can see the whole ground and the walls beyond. An Archive frame holds a photograph taken here in 1919 or 1920.' },
    ], gives: ['s-witness-photo'] },
    { anchor: 'far-wall', label: 'The far wall', requires: ['b-witness-ground'], lines: [
      { who: 'narrator', text: 'Patched brick. Whatever marks the wall once bore have been framed, restored or lost. The height is the thing to notice: too high to climb in a hurry.' },
    ] },
    { anchor: 'congress-office', label: 'The Congress inquiry\'s bundles', requires: ['s-witness-hunter-majority'], lines: [
      { who: 'narrator', text: 'Signed statements in bundles tied with tape, each with a name, an address and a thumbprint or signature. Volunteers are preparing the report for print.' },
    ], gives: ['s-witness-congress', 's-witness-ratan'] },
    { anchor: 'archive-door', label: 'Wren\'s working table', requires: ['s-witness-congress'], lines: [
      { who: 'wren', text: 'You have two figures from two inquiries. Before you pick one, look at what each is. I have set them out side by side.' },
    ], gives: ['s-witness-counts'] },
    { anchor: 'lectern', label: 'Books and a letter on the lectern', requires: ['b-witness-count'], lines: [
      { who: 'narrator', text: 'A centenary history, an article on British opinion, and in a sleeve a letter from Calcutta dated 30 May 1919.' },
    ], gives: ['s-witness-wagner', 's-witness-sayer', 's-witness-tagore'] },
  ],

  /* -------------------------------------------------------- hypotheses */
  hypotheses: [
    { id: 'h-witness-panic', statement: 'A nervous officer, fearing a rising, fired in panic; the toll was an accident of the walled ground.', heldBy: 'p-witness-hargreave' },
    { id: 'h-witness-example', statement: 'Dyer fired without warning, deliberately, to make an example across the Punjab.' },
    { id: 'h-witness-379', statement: 'The official figure of 379 settles the death toll.' },
    { id: 'h-witness-saved', statement: 'The firing saved the Punjab from rebellion.', heldBy: 'Dyer’s supporters in 1919–20' },
    { id: 'h-witness-fear', statement: 'The massacre grew out of a colonial culture of fear in which protest was read as rebellion.', heldBy: 'Kim A. Wagner (2019)' },
  ],

  /* --------------------------------------------------------- relations */
  relations: [
    { a: 's-witness-dyer-evidence', b: 's-witness-survivors', type: 'corroborates', why: 'Dyer, who had every reason to claim a warning, admits there was none; the survivors say the same. Witnesses with opposed interests agree.' },
    { a: 's-witness-dyer-evidence', b: 's-witness-hunter-majority', type: 'explains', why: 'The committee’s finding that he fired without warning rests on his own evidence.' },
    { a: 's-witness-site', b: 's-witness-survivors', type: 'corroborates', why: 'An enclosed ground with few narrow exits makes the survivors’ accounts of running for the gaps and trying to climb the walls physically plain.' },
    { a: 's-witness-photo', b: 's-witness-site', type: 'corroborates', why: 'A photograph from 1919–20, before later rebuilding, shows the same enclosure and narrow entrance.' },
    { a: 's-witness-ratan', b: 's-witness-survivors', type: 'corroborates', why: 'Ratan Devi’s night beside her husband’s body agrees with other accounts that the dead and wounded lay in the Bagh until morning without help.' },
    { a: 's-witness-rifleman', b: 's-witness-dyer-evidence', type: 'corroborates', why: 'A soldier with no stake in Dyer’s defence confirms the position and the firing until ammunition ran low.' },
    { a: 's-witness-crier', b: 's-witness-survivors', type: 'explains', why: 'The ban was proclaimed at some places that morning, while many in the crowd had come in for Baisakhi. Not everyone in the Bagh can have known of it.' },
    { a: 's-witness-list', b: 's-witness-counts', type: 'explains', why: 'The official figure was built from lists like this one, which miss visitors and families afraid of martial law. It is a floor.' },
    { a: 's-witness-congress', b: 's-witness-hunter-majority', type: 'contradicts', why: 'The official inquiry gives 379 dead; the Congress inquiry estimated about 1,000. Different methods, different interests, a real disagreement.' },
    { a: 's-witness-hunter-majority', b: 'h-witness-379', type: 'supports', why: 'It is the official figure, from the government’s own inquiry.' },
    { a: 's-witness-list', b: 'h-witness-379', type: 'undermines', why: 'The lists behind the official figure were incomplete for reasons that can be named. 379 is a minimum, not a count.' },
    { a: 's-witness-counts', b: 'h-witness-379', type: 'undermines', why: 'Set side by side, the figures show what each is: a verified floor and a reasoned estimate. Neither settles the toll.' },
    { a: 's-witness-dyer-report', b: 'h-witness-panic', type: 'undermines', why: 'Dyer wrote that his aim was a “moral effect” across the Punjab. That is a decision, not panic.' },
    { a: 's-witness-dyer-report', b: 'h-witness-example', type: 'supports', why: 'His own statement of purpose: not dispersal, but an example to the province.' },
    { a: 's-witness-dyer-evidence', b: 'h-witness-panic', type: 'undermines', why: 'Opening fire at once, without warning, and continuing until ammunition ran low is not the conduct of a man surprised into firing.' },
    { a: 's-witness-letter', b: 'h-witness-saved', type: 'supports', why: 'A contemporary British defence of Dyer: firmness prevented a rising.' },
    { a: 's-witness-sayer', b: 's-witness-letter', type: 'explains', why: 'Sayer shows how widely such defences circulated among Britons in 1919–20, and what they reveal about their writers.' },
    { a: 's-witness-wagner', b: 'h-witness-fear', type: 'supports', why: 'Wagner explains how fear shaped by memories of 1857 led officials to read protest as rebellion.' },
    { a: 's-witness-wagner', b: 'h-witness-saved', type: 'undermines', why: 'Wagner treats the imminent-rising story as a product of colonial fear, not a demonstrated fact.' },
    { a: 's-witness-hunter-minority', b: 's-witness-hunter-majority', type: 'contradicts', why: 'The two reports largely share an account of events but differ sharply in their judgement of it.' },
    { a: 's-witness-tagore', b: 's-witness-letter', type: 'contradicts', why: 'Within weeks, the same events were read as a national humiliation by Tagore and as salvation by British defenders of Dyer.' },
  ],

  /* ----------------------------------------------------- breakthroughs */
  breakthroughs: [
    { id: 'b-witness-admission', title: 'Opposed witnesses agree', text: 'Dyer admitted, against his own interest, that he gave no warning, and the survivors say the same. On this point the record is secure.', when: ['s-witness-dyer-evidence|s-witness-survivors|corroborates'], resolves: ['bagh-entrance'] },
    { id: 'b-witness-ground', title: 'The ground explains the toll', text: 'An enclosed space, few narrow exits, firing that went on as people fled. The site, a photograph of 1919–20 and the survivors tell one physical story.', when: ['s-witness-site|s-witness-survivors|corroborates', 's-witness-photo|s-witness-site|corroborates'], resolves: ['bagh-ground'] },
    { id: 'b-witness-count', title: 'A range, not a number', text: 'No one counted that night. 379 is a floor built from incomplete lists; 1,000 is a reasoned judgement. The honest answer is a range, with reasons.', when: ['s-witness-list|s-witness-counts|explains', 's-witness-congress|s-witness-hunter-majority|contradicts'], resolves: ['city-lanes'] },
    { id: 'b-witness-intent', title: 'A purpose, avowed', text: 'Dyer said what the firing was for: a “moral effect” across the Punjab. His conduct fits his words. This was a decision, not panic.', when: ['s-witness-dyer-report|h-witness-panic|undermines', 's-witness-dyer-report|h-witness-example|supports'], resolves: ['inquiry-hall'] },
    { id: 'b-witness-canon', title: 'Why it belongs in the Canon', text: 'What is disputed is the number, not the event. Warning, purpose, the ground and the night are secured by witnesses with opposed interests. Leaving it out would not be neutral; it would be a choice.', when: ['d-witness-warning', 'd-witness-toll', 'd-witness-intent', 's-witness-wagner|h-witness-fear|supports'], resolves: ['memorial'] },
  ],

  /* -------------------------------------------------------- deductions */
  deductions: [
    {
      id: 'd-witness-warning',
      title: 'Testimony against interest',
      template: '{0} had every reason to claim a warning, yet admitted he {1}; {2} say the same. When witnesses with opposed interests agree, the point is secure.',
      blanks: [
        { accept: ['k-witness-dyer'], category: 'person' },
        { accept: ['k-witness-no-warning'], category: 'action' },
        { accept: ['k-witness-survivors'], category: 'person' },
      ],
      requires: ['b-witness-admission'],
      solved: 'Perspective is not relativism. Each witness is strongest where they speak against their interest or from where they stood.',
    },
    {
      id: 'd-witness-toll',
      title: 'Counting the dead',
      template: 'The official {0} rests on lists made amid {1}; the Congress inquiry estimated {2}. Honest history gives {3}.',
      blanks: [
        { accept: ['k-witness-379'], category: 'quantity' },
        { accept: ['k-witness-martial-law'], category: 'cause' },
        { accept: ['k-witness-1000'], category: 'quantity' },
        { accept: ['k-witness-range'], category: 'quantity' },
      ],
      requires: ['b-witness-count'],
      solved: 'An official figure is still a source. The range is not a failure of history; it is history stated honestly.',
    },
    {
      id: 'd-witness-intent',
      title: 'What the firing was for',
      template: 'Dyer wrote that he sought {0}, not dispersal, and his men {1} in a ground enclosed by {2}. That rules out {3}.',
      blanks: [
        { accept: ['k-witness-moral-effect'], category: 'cause' },
        { accept: ['k-witness-fleeing'], category: 'action' },
        { accept: ['k-witness-walls'], category: 'thing' },
        { accept: ['k-witness-panic'], category: 'cause' },
      ],
      requires: ['b-witness-intent'],
      solved: 'Intentions are inward, but a person’s own avowal, matched by conduct, is the best evidence of a purpose we have.',
    },
  ],

  /* -------------------------------------------------------- judgements */
  judgements: [
    { id: 'j-witness-warning', statement: 'The troops opened fire without warning.', accept: ['established'], why: 'Dyer admitted it, against his interest, and survivors agree.' },
    { id: 'j-witness-unarmed', statement: 'The crowd in the Bagh was unarmed.', accept: ['established'], why: 'The official inquiry found it so, and no witness claimed otherwise.' },
    { id: 'j-witness-exact', statement: 'Exactly 379 people died.', accept: ['unsupported'], why: 'No one counted that night; 379 is a figure verified from incomplete lists.' },
    { id: 'j-witness-floor', statement: 'At least 379 people died, and the true toll was probably higher.', accept: ['strong'], why: 'The official figure is a verified minimum, and the reasons it undercounts are documented.' },
    { id: 'j-witness-purpose', statement: 'Dyer intended the firing to have an effect beyond dispersing the crowd.', accept: ['established', 'strong'], why: 'He said so in writing, and his conduct fits.' },
    { id: 'j-witness-ban', statement: 'Most of the crowd knew of the ban on meetings.', accept: ['uncertain'], why: 'The ban was proclaimed in some places that morning, and many were visitors for Baisakhi. The proportion cannot be recovered.' },
    { id: 'j-witness-saved', statement: 'The massacre prevented a rebellion in the Punjab.', accept: ['unsupported'], why: 'A counterfactual asserted by Dyer’s defenders. No evidence shows a rising was imminent on 13 April.' },
  ],

  /* ----------------------------------------------------------- seminar */
  seminar: {
    id: 'sem-witness',
    title: 'Contested Numbers, Settled Facts',
    question: 'What happened at the Jallianwala Bagh, and does a disputed death toll make the event too contested for a shared history?',
    briefing: [
      'On 13 April 1919 troops under Dyer fired without warning on an unarmed crowd in the enclosed Jallianwala Bagh. The official inquiry gave 379 dead; the Congress inquiry estimated about 1,000.',
      'The official committee split into majority and minority reports. Much British opinion defended Dyer (Sayer 1991). Datta (1969) wrote an early scholarly study; Collett (2005) a biography of Dyer; Wagner (2019) a centenary history explaining the massacre through colonial fear.',
      'The Canon’s draft omits the event. The Provost asks whether a history meant to be shared can include what remains disputed.',
    ],
    positions: [
      { id: 'pos-witness-omit', text: 'Because the death toll is disputed and the inquiries disagree, the event is too contested to include.', defensible: false, note: 'It confuses a disputed number with a disputed event. The core facts are secured by opposed witnesses.' },
      { id: 'pos-witness-official', text: 'Include it on the official inquiry’s terms, since a government committee that heard Dyer himself is the authoritative account.', defensible: false, note: 'An official finding is still a source, with its own limits, especially on the toll.' },
      { id: 'pos-witness-weigh', text: 'Include it: weigh each witness where they are strong, state the core facts as secure, and give the toll as a range with reasons.', defensible: true, note: 'The strongest position: calibrated, inclusive and explicit about what remains uncertain.' },
      { id: 'pos-witness-survivors', text: 'Include it on the survivors’ terms, setting Dyer’s account aside because a perpetrator cannot be trusted.', defensible: true, note: 'Defensible in its moral instinct, but it throws away Dyer’s admissions, which are among the strongest evidence.' },
    ],
    rounds: [
      {
        by: 'vance',
        objection: 'The only documented number is 379. Anything above it is advocacy. If you print a range, you are printing the Congress inquiry’s politics.',
        evidence: 's-witness-counts',
        responses: [
          { move: 'distinguish', text: '379 is a verified minimum, not a count, and the lists behind it were incomplete for reasons we can name; a range states that honestly.', quality: 2, reply: 'Good. You did not swap one number for another; you explained what each number is.' },
          { move: 'concede', text: 'Fair enough: we should print 379 alone, since it is the only figure that comes from a documented and checkable process.', quality: 0, reply: 'You have accepted a floor as if it were the total. Documented does not mean complete.' },
          { move: 'counterexample', text: 'The Congress inquiry gathered hundreds of signed statements, so its figure is documented too, in its own way and by its own method.', quality: 1, reply: 'True, but statements support a judgement of plausibility, not a count. Say what kind of documentation each figure has.' },
          { move: 'dismiss', text: 'Official figures from colonial governments always minimise, so 379 can be ignored entirely in favour of the higher estimate.', quality: 0, reply: 'Suspicion is not evidence. The official figure is a real floor; ignoring it is as careless as worshipping it.' },
        ],
      },
      {
        by: 'tavernier',
        objection: 'Two inquiries, two political interests, two verdicts. Why should the Canon trust either? Surely the neutral course is to report that they disagreed and move on.',
        responses: [
          { move: 'evidence', text: 'They disagree on the toll and on judgement, yet agree on no warning, an unarmed crowd and firing as people fled; that agreement is evidence.', quality: 2, reply: 'Precisely. You found where the disagreement lies and showed it does not reach the facts.', revise: 'pos-witness-weigh' },
          { move: 'restate', text: 'The neutral course is the right one: report the disagreement and let readers decide, since the Canon should not take sides.', quality: 0, reply: 'Reporting a disagreement as if everything were disputed misleads readers about what is known.' },
          { move: 'qualify', text: 'Perhaps trust the official inquiry more, since it heard evidence under questioning, while noting the Congress inquiry’s objections.', quality: 1, reply: 'Questioning matters, but many Indian witnesses chose not to appear before it. Each inquiry is strong on different things.' },
          { move: 'dismiss', text: 'Inquiries are political theatre, so neither should be used; the Canon should rest on the scholarship of later historians instead.', quality: 0, reply: 'Later historians rest on these inquiries. You cannot skip the sources by citing the people who read them.' },
        ],
      },
      {
        by: 'wren',
        objection: 'Your survivors’ statements were collected months later by an inquiry with a cause. Memory shifts; causes shape memory. How do you weigh testimony gathered for a purpose?',
        evidence: 's-witness-congress',
        responses: [
          { move: 'evidence', text: 'By testing it: Dyer confirms the warning, the site and photographs confirm the ground, and separate witnesses confirm the night.', quality: 2, reply: 'Yes. You did not ask whether the witnesses had a purpose; you asked whether independent evidence confirms them.' },
          { move: 'concede', text: 'Then the statements cannot be used, since testimony collected for a political purpose is always too shaped by it to be trusted.', quality: 0, reply: 'Every source has a purpose, including Dyer’s report. Discard all purposeful testimony and you have nothing.' },
          { move: 'restate', text: 'The survivors were there and the inquiry was not, so their testimony is reliable whatever the purpose of those who collected it.', quality: 0, reply: 'Presence gives access, not accuracy. Say how you test what they report.' },
          { move: 'qualify', text: 'Use the statements for experience, such as fear and grief, but not for facts like the warning or the duration of the firing.', quality: 1, reply: 'Too cautious: on the warning, the statements are confirmed by Dyer himself. Corroborated facts can be used.' },
        ],
      },
      {
        by: 'sato',
        objection: 'You keep citing “the ground”. The Bagh today is a memorial, rebuilt and landscaped. You are reading 1919 from a monument built to make you feel something.',
        evidence: 's-witness-photo',
        responses: [
          { move: 'concede', text: 'Agreed: the memorial is curated, so for the layout I rely on the photograph of 1919–20 and on the inquiries.', quality: 2, reply: 'Good. You let the objection sharpen your method instead of defending the monument.' },
          { move: 'dismiss', text: 'The walls are the same walls, so what has been rebuilt around them makes no difference to what the site can show us.', quality: 0, reply: 'You do not know which walls are the same without checking. That is exactly the archaeologist’s point.' },
          { move: 'distinguish', text: 'The memorial matters as evidence of memory, though not of 1919, so it belongs in a different part of the account.', quality: 1, reply: 'A useful distinction, but you still need a source for the 1919 layout. Name it.' },
          { move: 'restate', text: 'The survivors describe narrow exits and high walls, so the ground as I have described it must be accurate regardless.', quality: 0, reply: 'Circular: you are using the testimony to confirm the site you used to confirm the testimony.' },
        ],
      },
      {
        by: 'wren',
        objection: 'Wagner explains Dyer through colonial fear. Does that not let him off? If fear made it thinkable, where is the choice you say his report reveals?',
        evidence: 's-witness-wagner',
        responses: [
          { move: 'distinguish', text: 'Fear explains why the choice seemed reasonable to Dyer and his defenders, but it does not erase the choice his report states.', quality: 2, reply: 'Exactly the distinction a historian must hold: context makes an act intelligible without making it innocent.' },
          { move: 'concede', text: 'If fear explains it, then Dyer was a product of his time, and judging his choice is anachronistic and should be avoided.', quality: 0, reply: 'Many contemporaries, British and Indian, condemned him at the time. The judgement is not anachronistic.' },
          { move: 'dismiss', text: 'Cultural explanations are always excuses in disguise, so Wagner’s account should not appear in the Canon at all.', quality: 0, reply: 'Refusing an explanation because you fear its use is not an argument. Wagner condemns the massacre and explains it.' },
          { move: 'evidence', text: 'Dyer’s report speaks of a “moral effect” across the Punjab, which shows a deliberate decision whatever the culture behind it.', quality: 1, reply: 'Right on the decision, but answer the question: how do fear and choice fit together?' },
        ],
      },
    ],
    synthesis: [
      'Perspective: you placed each witness where they stood, and weighed them on the points where they were strong.',
      'Corroboration: you secured the core facts by agreement between witnesses with opposed interests, and gave the toll as a range.',
      'Ethics: you argued for inclusion without spectacle, and kept explanation distinct from excuse.',
    ],
    scholars: [
      { name: 'V. N. Datta', work: 'Jallianwala Bagh', year: 1969, position: 'An early scholarly study of the massacre built on the inquiries’ evidence.' },
      { name: 'Derek Sayer', work: 'British Reaction to the Amritsar Massacre 1919–1920', year: 1991, position: 'Much British opinion defended Dyer; the defences reveal colonial attitudes more than events.' },
      { name: 'Nigel Collett', work: 'The Butcher of Amritsar: General Reginald Dyer', year: 2005, position: 'A biography placing the massacre within Dyer’s career and the army’s culture, and examining how his accounts changed.' },
      { name: 'Kim A. Wagner', work: 'Amritsar 1919: An Empire of Fear and the Making of a Massacre', year: 2019, position: 'A colonial culture of fear, shaped by memories of 1857, made the massacre thinkable; both imperial excuses and later myths distort it.' },
    ],
  },

  /* ---------------------------------------------------------- transfer */
  transfer: {
    id: 'tr-witness',
    title: 'A speech in the House of Commons (July 1920)',
    source: {
      id: 's-witness-churchill',
      title: 'Winston Churchill on Amritsar, House of Commons',
      kind: 'testimony',
      authenticity: 'authentic-paraphrase',
      creator: 'Winston Churchill, Secretary of State for War',
      date: '8 July 1920',
      place: 'House of Commons, London',
      audience: 'Members of Parliament, and through the press the public',
      purpose: 'To defend the government’s decision to remove Dyer from his command',
      provenance: 'Recorded in Hansard: HC Deb 8 July 1920, vol. 131, cols 1705–1819, the debate on the Army Council and General Dyer.',
      translation: 'Paraphrase of the speech, with two of its phrases quoted. Not verbatim; consult Hansard before quoting further.',
      text: 'Paraphrase. Churchill calls the firing in the Jallianwala Bagh an episode without precedent or parallel in the modern history of the British Empire: “a monstrous event”, one that “stands in singular and sinister isolation”. He argues that the crowd was unarmed, that firing continued as people fled, and that such methods are not the British way of doing business.',
      probes: [
        { id: 'role', question: 'Why is Churchill speaking?', answer: 'As the minister responsible for the army, defending the government’s action against Dyer’s supporters. His condemnation is sincere and also serves a political purpose.' },
      ],
    },
    judgements: [
      { id: 'tj-witness-condemned', statement: 'A senior British minister condemned Dyer’s action in Parliament in 1920.', accept: ['established'], why: 'The speech is recorded in Hansard.' },
      { id: 'tj-witness-opinion', statement: 'The speech shows that British opinion had turned against Dyer.', accept: ['unsupported'], why: 'One speech shows one minister’s position. Sayer shows much British opinion supported Dyer, and the Lords voted in his favour.' },
      { id: 'tj-witness-isolation', statement: 'Amritsar was, as Churchill said, unique in the history of British rule.', accept: ['uncertain'], why: 'That is his claim, made for a purpose. Whether it was exceptional is a question historians of colonial violence debate; the speech cannot settle it.' },
      { id: 'tj-witness-facts', statement: 'Churchill’s account of the firing agrees with the official inquiry’s findings.', accept: ['strong'], why: 'He repeats the unarmed crowd and the continued firing, as the inquiry found; check the full text before calling it established.' },
    ],
    nextStep: [
      { text: 'Read the whole debate, with Dyer’s defenders and the vote, and then the Lords debate, to place this speech in British opinion.', best: true, feedback: 'Yes. A speech is one voice in a debate. Its meaning depends on what it answered and how the vote went.' },
      { text: 'Compare Churchill’s phrases with his later writings on India, to judge how sincere his condemnation of Dyer was in 1920.', best: false, feedback: 'Interesting for Churchill, but sincerity is hard to test, and it will not tell you how the debate stood in 1920.' },
      { text: 'Treat the speech as the government’s final verdict, and use it to settle the facts of the firing in place of the inquiries.', best: false, feedback: 'A minister’s speech draws on the inquiry; it does not replace it. Go to the evidence, not the summary.' },
      { text: 'Count how often the speech uses words of moral condemnation, to measure how strongly Parliament felt about Amritsar.', best: false, feedback: 'Counting one speaker’s words measures his rhetoric, not Parliament’s feeling. You need the whole debate and the vote.' },
    ],
  },

  /* ---------------------------------------------------------- epilogue */
  epilogue: [
    { who: 'wren', text: 'So. No warning, an unarmed crowd, a walled ground, firing as people fled, a purpose avowed in writing. Secure. The toll: at least 379, probably more, a range with reasons. That is not a quarrel. That is a finding.' },
    { who: 'provost', text: 'I wanted to leave it out because I thought the dispute would swallow everything else. You have shown me the dispute is narrower than the silence would be.' },
    { who: 'provost', text: 'It goes in. With the range, and with your note on why. I will defend it to the Council myself. I may lose.' },
    { who: 'wren', text: 'Leaving it out would not have been neutral. A silence in a Canon is read as an answer.' },
    { who: 'minerva', text: 'On the memorial wall in the Archive annex, the names Abdul Aziz gathered are written out. Below them, a space left blank, for those whose names were never given.' },
    { who: 'narrator', text: 'Turn the last page. A grey box, a government stamp, a word you have not seen before in the Atlas: “migrated”. Halvorsen’s final margin: “The silence was manufactured. Find out how.”' },
  ],

  apparatus: {
    established: [
      'On 13 April 1919 troops under Dyer fired without warning on an unarmed crowd in the Jallianwala Bagh.',
      'About fifty riflemen fired some 1,650 rounds over roughly ten minutes.',
      'Dyer wrote that his aim was a “moral effect” across the Punjab.',
      'The official figure was 379 dead; the Congress inquiry estimated about 1,000.',
      'The official committee had five British and three Indian members and produced majority and minority reports.',
      'Ratan Devi told the Congress inquiry that she stayed by her husband’s body all night.',
    ],
    inferred: [
      'That the official figure is a floor, because the lists behind it missed visitors and families afraid of martial law.',
      'That many in the crowd, visitors for Baisakhi, had not heard the ban.',
    ],
    disputed: [
      'The true death toll within the range.',
      'How far a culture of fear explains a deliberate decision.',
      'Whether Amritsar was exceptional in the history of British rule.',
    ],
    fictional: [
      'Lala Gian Chand, Harnam Singh, Abdul Aziz, Bibi Fatima and her son Rahim, Mr Pinnock, Mr Hargreave and the rifleman are composites.',
      'The survivors’ composite statement, the crier’s account, the relief committee’s list, the official’s letter and the rifleman’s statement are composites.',
      'No violence is reconstructed; the Bagh is shown empty by design.',
    ],
  },
};

export default witnesses;
