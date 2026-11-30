/**
 * CHRONICLE v4 — the recurring cast. Every character here is fictional
 * (`composite: true`): none is a real person, living or dead. Real
 * historians are only ever mentioned by the characters, never portrayed.
 */
import type { Look } from '../content/types';
import type { CastId, SpeakerId } from './types';

/** Extra marks drawn on top of `paintPortrait`, so faces read at a glance. */
export interface PortraitParams {
  /** 'owl' uses Minerva's own portrait; 'sepia' tints a portrait like an old photograph. */
  kind: 'human' | 'owl' | 'sepia';
  glasses?: 'round' | 'square' | 'half';
  /** A grey streak in the hair. */
  streak?: boolean;
  stubble?: boolean;
  earring?: string;
  /** Heavier brows read as sterner at rest. */
  brows?: 'fine' | 'heavy';
  /** A pen behind the ear, a pencil, a chain of office. */
  extra?: 'pen' | 'chain' | 'mud' | 'beads';
}

export interface CastMember {
  id: CastId;
  name: string;
  /** Shown on the name plate. */
  short: string;
  role: string;
  /** Intellectual school, in one line. */
  school: string;
  /** Always true: the cast is invented. */
  composite: true;
  /** Pixel look for sprites and portraits (Minerva has her own owl art). */
  look?: Look;
  portrait: PortraitParams;
  /** Name-plate colour. The name is always written too: colour is never the only signal. */
  accent: string;
  motto: string;
  personality: string;
  ambitions: string;
  flaws: string;
  humour: string;
  speech: string;
  /** How they change across the arc, stage by stage. */
  arc: string[];
  withPlayer: string;
  /** Where they first appear and which chapters lean on them. */
  chapters: number[];
}

export const CAST: Record<CastId, CastMember> = {
  minerva: {
    id: 'minerva',
    name: 'Minerva',
    short: 'Minerva',
    role: 'The owl of the Archive, keeper of the reading room',
    school: 'Provenance. "Where did it come from, and who kept it?"',
    composite: true,
    portrait: { kind: 'owl' },
    accent: '#f8d060',
    motto: 'Where did you read that?',
    personality:
      'Dry, kind, precise. She has kept the reading room since before the catalogue and declines to give her age "on grounds of relevance". She tolerates no ink within a wingspan of vellum and has a soft spot for readers who say "I don\'t know".',
    ambitions: 'To see the Atlas read properly. Privately, to see Yusra Halvorsen understood, which is not the same as agreed with.',
    flaws:
      'She keeps secrets out of loyalty and calls it discretion. She knew about Halvorsen\'s Concordance for thirty years and said nothing. She can be a pedant, and enjoys it.',
    humour: 'Deadpan exactness pushed until it becomes absurd. She counts the rain.',
    speech:
      'Short, complete sentences, rarely a contraction. Exact numbers. She calls you "Reader" until you sign the register, then uses your name when it matters. She answers questions with questions about sources.',
    arc: [
      'Prologue: the keeper. She is formal, watchful, and reluctant to talk about Halvorsen.',
      'Chapters 1–5: the tutor. She corrects you, and you begin to correct yourself.',
      'Chapter 6: the confidante. She admits she knew a notebook existed but not where.',
      'Chapter 10: she shows you Halvorsen\'s early hand and tells you what she was like young.',
      'Finale: a colleague. She stops correcting you, and says so.',
    ],
    withPlayer: 'Mentor, then colleague. Her approval is rare and specific, which makes it worth having.',
    chapters: [0, 1, 4, 6, 10, 12, 13],
  },

  halvorsen: {
    id: 'halvorsen',
    name: 'Dr Yusra Halvorsen',
    short: 'Halvorsen',
    role: 'Reconstruction scholar, late author of the Unfinished Atlas',
    school: 'Reconstruction: evidence first, imagination second, and always say which is which.',
    composite: true,
    look: { skin: '#d8a880', robe: '#4a3a2a', trim: '#c8a060', hair: '#3a2a20', hat: 'none', prop: 'brush' },
    portrait: { kind: 'sepia', glasses: 'round', streak: true },
    accent: '#d8b078',
    motto: 'Finish it. Not the way they want.',
    personality:
      'Wry, restless, generous. She walked every place she rebuilt and refused to smooth over a contradiction to make a page tidy. She wrote in the margins to whoever came next, as if they were already in the room.',
    ambitions:
      'When young: one story everyone could share, the Concordance. When older: an Atlas that shows its working, contradictions and all, so that the public can trust the method rather than the author.',
    flaws:
      'Stubborn. She hid her doubts in a notebook instead of publishing them. She left her best student without an explanation. She was confidently wrong about at least one big thing, and corrected it only in pencil.',
    humour: 'Self-mocking marginal asides. "Coffee ring: mine. Conclusion: also mine, God help me."',
    speech: 'Fragments, dashes, initials and underlining. She addresses "you". She signs "Y.H." She asks questions she cannot answer and leaves them for you.',
    arc: [
      'Early notes: a confident synthesist building one story.',
      'Middle notes: doubt. A contradiction that could be resolved only by deleting someone.',
      'Chapter 6: the hidden notebook, kept where documents survive.',
      'Chapter 10: a public mistake, corrected privately in the margin.',
      'Last note: an apology, and an instruction, to C.',
    ],
    withPlayer: 'She never met you. She wrote for you anyway.',
    chapters: [0, 1, 6, 10, 12, 13],
  },

  vance: {
    id: 'vance',
    name: 'Teodor Vance',
    short: 'Vance',
    role: 'Reader of the Archive, your rival for the Canon',
    school: 'Quantitative history: series, models, estimates. "If you can\'t count it, say why."',
    composite: true,
    look: { skin: '#e8c0a0', robe: '#22304a', trim: '#4ab0a0', hair: '#5a2e1a', hat: 'none', prop: 'tablet' },
    portrait: { kind: 'human', stubble: true, extra: 'pen' },
    accent: '#5ad0c0',
    motto: 'Point to you.',
    personality:
      'Quick, charming, competitive and decent. Generous with credit, ungenerous with time. He reads indexes in lifts. He is often right, sometimes better than you, and always first.',
    ambitions:
      'To write the Canon\'s chapters first and well, and to be the historian people actually read. Underneath: his grandfather spent eleven years proving to a ministry that his farm had existed after the land register burned. Vance believes a clear, trusted record is a kind of justice.',
    flaws: 'Speed. He overclaims, and mistakes precision for accuracy. He keeps score, literally, on a card in his breast pocket.',
    humour: 'Bravado that he punctures himself. Commentary on his own performance. Bad puns about data, which he defends as "robust".',
    speech: 'Short sentences and numbers. "Fair." "Point to you." He concedes fast and cleanly, which is somehow more annoying than if he argued.',
    arc: [
      'Prologue: the charming rival. He proposes a race.',
      'Chapter 1: he wins a small point fairly.',
      'Chapter 3: you find a sourcing flaw in his chapter, and he takes it with grace.',
      'Chapter 5: you work together, and he becomes a friend.',
      'Chapter 7: his plague model overclaims, and you show where it stops.',
      'Chapter 8: he revises a view, in public, and it costs him.',
      'Chapter 12: he publishes his Canon. It is a different answer, not a betrayal.',
      'Finale: he stops keeping score, or he hands you the card.',
    ],
    withPlayer: 'A rivalry with real affection in it. When he is better than you he says so; when he is worse he says that too.',
    chapters: [0, 1, 2, 3, 5, 7, 8, 12, 13],
  },

  okafor: {
    id: 'okafor',
    name: 'Dr Amara Okafor',
    short: 'Okafor',
    role: 'Economic historian, Fellow of the Archive',
    school: 'Economic history: prices, wages and material conditions. "Follow the grain."',
    composite: true,
    look: { skin: '#7a4a30', robe: '#6a2a20', trim: '#2a8a7a', hair: '#1a1010', hat: 'wrap', prop: 'book' },
    portrait: { kind: 'human', glasses: 'half', earring: '#e8c050' },
    accent: '#f08a5a',
    motto: 'Follow the grain.',
    personality:
      'Precise, hospitable and impatient with abstraction. She always has food, and always knows what it cost. She will price your argument before she answers it.',
    ambitions: 'A wage series in every chapter of the Canon, so that the public can see ordinary budgets, not only kings.',
    flaws: 'She reduces motives to interests, and is suspicious of ideas as causes. Faith and honour bore her, and she misses things because of it.',
    humour: 'Domestic and concrete. Everything has a price in loaves. Proverbs she invents and attributes to an aunt who may not exist.',
    speech: 'Questions about who ate and who paid. Lists counted on her fingers. "My aunt used to say…"',
    arc: [
      'Prologue: a cameo, eating through the Provost\'s speech.',
      'Chapter 5: she shows you and Vance what a lead curve cannot tell you about bread.',
      'Chapter 6: the geniza letters teach her that trust and reputation are material too.',
      'Chapter 9: she backs you against the Canon, but sees the Provost\'s point about money.',
      'Finale: she votes on the evidence, not on loyalty.',
    ],
    withPlayer: 'A tough, warm senior colleague. She feeds you and tells you when you are being vague.',
    chapters: [0, 5, 6, 9, 12, 13],
  },

  tavernier: {
    id: 'tavernier',
    name: 'Prof. Lucien Tavernier',
    short: 'Tavernier',
    role: 'Historian of institutions, senior member of the Council',
    school: 'Institutional and political history: how rules, offices and archives shape what can be said.',
    composite: true,
    look: { skin: '#f0d0b0', robe: '#3a2a48', trim: '#d8c080', hair: '#c8c4c0', hat: 'none', prop: 'quill', elder: true },
    portrait: { kind: 'human', glasses: 'round', brows: 'heavy', extra: 'chain' },
    accent: '#c8a0f0',
    motto: 'Procedure is how the weak are protected from the clever.',
    personality:
      'Courtly, exacting, old school. He loves procedure as a form of fairness and is secretly romantic about institutions. He argued with Halvorsen for forty years and keeps a tally of who won.',
    ambitions: 'To see the Archive reach its centenary with its dignity intact, and to be remembered as fair.',
    flaws: 'Deference to institutions. He will defend a rule after it has stopped serving its purpose. Vain about his prose.',
    humour: 'Elaborate courtesy used as a weapon. Jokes that live in footnotes.',
    speech: 'Long, balanced sentences. "If I may." He corrects grammar during arguments and apologises for it, but not sincerely.',
    arc: [
      'Prologue: a cameo, correcting the Provost\'s Latin under his breath.',
      'Chapter 3: he gives you Vance\'s chapter to check, and watches how you do it.',
      'Chapter 4: he explains the seal, with loyalty and with unease.',
      'Chapter 6: he reads the geniza as an institution, not a heap.',
      'Chapter 10: he confesses that the rule which kept Halvorsen\'s correction in pencil was his.',
      'Finale: he moves to amend a rule, or he defends it with honour.',
    ],
    withPlayer: 'Courteous testing, then respect, expressed formally. "I should be honoured to be cited by you."',
    chapters: [0, 3, 4, 6, 10, 12, 13],
  },

  sato: {
    id: 'sato',
    name: 'Dr Hana Sato',
    short: 'Sato',
    role: 'Archaeologist, Keeper of the Archive\'s material collections',
    school: 'Archaeology, sceptical of texts. "Texts are what people wanted remembered. Rubbish is what they didn\'t bother to hide."',
    composite: true,
    look: { skin: '#f0c8a0', robe: '#5a6a3a', trim: '#c8a060', hair: '#1a1418', hat: 'brimmed', prop: 'pick' },
    portrait: { kind: 'human', extra: 'mud' },
    accent: '#a8d860',
    motto: 'Show me the layer.',
    personality: 'Blunt, funny and empirical, with mud under her nails. She trusts a midden over a monument and says so at dinner.',
    ambitions: 'To get stratigraphy into the Canon, and to stop historians using archaeology as illustrations for texts.',
    flaws: 'She dismisses texts and overtrusts physical data, though bones and soils can be misread too. Impatient.',
    humour: 'Earthy deadpan. Rubbish-pit jokes. Nicknames: Vance is "Decimal". You are "Sketch", because everything you make starts as one.',
    speech: 'Short, physical verbs. "Dig." "Show me." She asks where things were found before she asks what they say.',
    arc: [
      'Prologue: a cameo, arriving muddy.',
      'Chapter 1: she backs Vance\'s error bars, to your irritation.',
      'Chapter 2: she and Vance are each right about farming, and neither enjoys it.',
      'Chapter 6: she falls for the geniza: "a midden made of paper".',
      'Chapter 8: she learns to read a text as an artefact, too.',
      'Finale: she votes to keep the contradictions visible.',
    ],
    withPlayer: 'A teasing older colleague who approves of anyone who gets their hands dirty.',
    chapters: [0, 1, 2, 6, 8, 12, 13],
  },

  wren: {
    id: 'wren',
    name: 'Tobias Wren',
    short: 'Wren',
    role: 'Reader in Method, the Archive\'s sceptic',
    school: 'Method and uncertainty: source criticism, inference and calibration. "How would you know if you were wrong?"',
    composite: true,
    look: { skin: '#d8b090', robe: '#2a3038', trim: '#8a9aa8', hair: '#8a8478', hat: 'none', prop: 'none' },
    portrait: { kind: 'human', glasses: 'square', brows: 'fine' },
    accent: '#a8c0e0',
    motto: 'How would you know if you were wrong?',
    personality: 'Quiet. He asks questions that end conversations. Patient, uneasy in crowded rooms, and kind under the coldness.',
    ambitions: 'None that he admits. In truth: an Archive that states its uncertainty in public, and is trusted more for it.',
    flaws: 'Scepticism as a hiding place. He would rather be unrefuted than useful, and he speaks too late.',
    humour: 'Very dry, very rare, devastating.',
    speech: 'Questions. Very short. Pauses he does not apologise for. He never raises his voice.',
    arc: [
      'Prologue: a cameo, the one person not applauding.',
      'Chapter 7: he steps forward, publicly, against a model everyone liked.',
      'Chapter 8: he helps you hold several perspectives without averaging them.',
      'Chapter 11: he has to commit. Doubt about a number is not doubt about the thing.',
      'Finale: he asks the Viva\'s hardest question, and it is a fair one.',
    ],
    withPlayer: 'He tests you. Eventually he trusts you, and once tells you that you were right to be sure.',
    chapters: [0, 7, 8, 11, 12, 13],
  },

  abara: {
    id: 'abara',
    name: 'Provost Celestine Abara',
    short: 'Provost Abara',
    role: 'Provost of the Archive, chair of the Council and of the Canon',
    school: 'Public history. Once Halvorsen\'s student; now a historian of institutions who runs one.',
    composite: true,
    look: { skin: '#8a5a3a', robe: '#7a1a2a', trim: '#e8c050', hair: '#2a1a14', hat: 'none', prop: 'none' },
    portrait: { kind: 'human', streak: true, earring: '#e8c050', extra: 'chain' },
    accent: '#f07080',
    motto: 'One book a child can carry.',
    personality: 'Persuasive, sincere, warm and tireless. A superb speaker who means what she says, which makes her far more dangerous to argue with than a cynic.',
    ambitions: 'A Canon the public can trust and a child can carry; the Archive funded for another century; the endless quarrel of historians made useful at last.',
    flaws: 'She confuses authority with trust. She manages instead of listening. She would seal a dispute away rather than let it be seen.',
    humour: 'Self-deprecating about administration. "I used to read sources. Now I read budgets. Also fiction, mostly."',
    speech: 'Rhetorical threes. Direct, warm address. "Let me be plain." She remembers everyone\'s name.',
    arc: [
      'Prologue: she announces the Canon, and moves the room.',
      'Chapter 4: the seal. Contested reconstructions will be closed once the Canon is published.',
      'Chapter 8: she wants one narrative of conquest, for the schools.',
      'Chapter 9: her sincere motive, and an offer of co-authorship.',
      'Chapter 11: the Canon draft leaves out an atrocity, to avoid a fight. She listens.',
      'Finale: she decides. If you have read the thread, she reads Halvorsen\'s last note.',
    ],
    withPlayer: 'She wants you on her side, and respects you more when you are not.',
    chapters: [0, 4, 8, 9, 11, 12, 13],
  },

  raman: {
    id: 'raman',
    name: 'Dr Priya Raman',
    short: 'Raman',
    role: 'Quantitative historian; Vance\'s former doctoral supervisor',
    school: 'Quantitative history done slowly. "A model is a confession of what you assumed."',
    composite: true,
    look: { skin: '#a8744e', robe: '#2a4a6a', trim: '#e8dcc0', hair: '#1a1014', hat: 'none', prop: 'tablet' },
    portrait: { kind: 'human', glasses: 'half', streak: true },
    accent: '#80b0ff',
    motto: 'Under what assumptions?',
    personality: 'Exact, gently devastating, a generous teacher. She is proof that numbers done carefully are the opposite of Vance done quickly.',
    ambitions: 'To teach the Archive to publish its error bars, and to see one former student slow down.',
    flaws: 'Perfectionism. She publishes too little, and her caution can look like having no view.',
    humour: 'Deadpan statistics. "I would give that a confidence interval the width of the Indian Ocean."',
    speech: 'Conditionals. "Under what assumptions?" "Compared with what?" She never says "always".',
    arc: [
      'Chapter 7: she sides with you against her own student, then with him once he revises.',
      'Chapter 9: she brings the data to the convergence, and its limits.',
      'Finale: on the committee, she asks for your error bars, and means it kindly.',
    ],
    withPlayer: 'She respects careful uncertainty and has no patience for false modesty either.',
    chapters: [7, 9, 12, 13],
  },

  mwangi: {
    id: 'mwangi',
    name: 'Wanjiru Mwangi',
    short: 'Mwangi',
    role: 'Social and oral historian, Fellow of the Archive',
    school: 'Social history from below, and oral testimony. "Whose name is missing?"',
    composite: true,
    look: { skin: '#6a4028', robe: '#3a5a2a', trim: '#e0a040', hair: '#1a1010', hat: 'topknot', prop: 'book' },
    portrait: { kind: 'human', earring: '#e0a040', extra: 'beads' },
    accent: '#f0c060',
    motto: 'Whose name is missing?',
    personality: 'Warm, sharp and impatient with great men. She collects names the way Okafor collects prices.',
    ambitions: 'At least one named ordinary person in every chapter of the Canon.',
    flaws: 'She can romanticise testimony, and is impatient with numbers she has not counted herself.',
    humour: 'Teasing and conversational. She tells stories against herself.',
    speech: 'Names and stories. "Let me tell you about someone." She uses the second person to put you in the room.',
    arc: [
      'Chapter 8: she insists the conquest has more than two sides, and more than two hundred names.',
      'Chapter 11: a quiet personal stake, said once and not repeated.',
      'Finale: she asks the committee whose story the Canon leaves on the floor.',
    ],
    withPlayer: 'An ally who will still tell you when your sympathy has outrun your evidence.',
    chapters: [8, 11, 12, 13],
  },
};

export const CAST_IDS = Object.keys(CAST) as CastId[];

/** Speakers that are not cast members. */
export const NON_CAST: SpeakerId[] = ['narrator', 'note', 'player'];

export function isSpeaker(id: string): id is SpeakerId {
  return (CAST_IDS as string[]).includes(id) || (NON_CAST as string[]).includes(id);
}

export function displayName(id: SpeakerId, playerName?: string): string {
  if (id === 'player') return playerName || 'You';
  if (id === 'narrator') return '';
  if (id === 'note') return 'Halvorsen, in the margin';
  return CAST[id].short;
}
