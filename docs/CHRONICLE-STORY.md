# CHRONICLE: the story layer

This is the narrative bible for CHRONICLE v4: the cast, the arc, the
marginalia, the endings and the flags. The premise and the binding chapter
beats are in `docs/CHRONICLE-V4.md`; this document never contradicts them.
The code is in `src/game/story/`.

Every character is fictional. No real living person appears or is
portrayed. Real historians are only ever mentioned by the characters, and
only with what the Classic Archive's verified content already says.

## The question

Can history be one story? The Archive's Council wants a single, settled
**Canon** for its centenary. Dr Halvorsen's **Unfinished Atlas** refuses to
smooth its contradictions. Nobody here is a villain:

- the Provost wants the public to trust historians again;
- Vance wants a clear record because a burned land register nearly cost his
  grandfather his farm;
- Halvorsen wanted one story once, and spent thirty years learning why she
  could not have it.

The game never answers the question. It asks it twelve times, through how
the characters argue.

**The recurring questions.** Each scene has a `theme`:

| Theme | Question | Chapters |
| --- | --- | --- |
| `who-writes` | Who writes history? | Prologue, III, VI, XI, finale |
| `patterns` | Are patterns real or imposed? | I, IV |
| `technology` | Is technology progress? | II, X |
| `collapse` | Why do societies collapse? | V |
| `decisions` | Does history help decisions? | VII, XII, Viva |
| `agency` | How much do individuals matter? | VIII |
| `power` | Why do societies become powerful? | IX |

## The cast

The full bibles are in `src/game/story/cast.ts`. Each covers:

- personality and school;
- ambitions and flaws;
- humour and speech patterns;
- the arc, stage by stage;
- the relationship with the player;
- a pixel `Look` and portrait marks.

| Character | School | Voice | Want | Flaw | Arc |
| --- | --- | --- | --- | --- | --- |
| **Minerva**, the owl | Provenance: "Where did you read that?" | Dry, exact, kind; no contractions; counts the rain | To see the Atlas read properly | Keeps other people's secrets and calls it discretion | Keeper, then tutor, then confidante (ch. 6), then colleague; she stops correcting you |
| **Dr Yusra Halvorsen** (marginalia) | Reconstruction: say what you saw, inferred and imagined | Fragments, dashes, initials, "you" | Once one story (the Concordance); later an Atlas that shows its working | Hid her doubts; left her student without an argument; wrong about take-off | Confident synthesist, then doubt, then the notebook, then a public mistake corrected in pencil, then a letter to C. |
| **Teodor Vance**, the rival | Quantitative: "If you can't count it, say why" | Short sentences, numbers, "Point to you." Keeps a score card | To write the Canon first and well; a trusted record as justice | Speed, overclaiming, precision mistaken for accuracy | Wins fairly (I); takes a correction with grace (III); friend (V); overclaims (VII); revises in public (VIII); publishes (XII) |
| **Dr Amara Okafor** | Economic history: "Follow the grain" | Concrete; prices in loaves; an aunt who may not exist | A wage series in every chapter | Reduces motives to interests | Learns from the geniza that reputation is material too (VI); backs you but sees the money (IX) |
| **Prof. Lucien Tavernier** | Institutions: "Procedure is how the weak are protected from the clever" | Courtly, long sentences, footnote jokes | A dignified centenary; to be remembered as fair | Defends rules past their purpose | Explains the seal with unease (IV); confesses the pencil rule was his (X); may amend it |
| **Dr Hana Sato** | Archaeology: "Show me the layer" | Blunt, earthy; calls you "Sketch" and Vance "Decimal" | Stratigraphy in the Canon | Overtrusts bones, dismisses texts | Backs Vance's error bars (I); she and Vance are each right (II); learns that texts are artefacts too |
| **Tobias Wren** | Method: "How would you know if you were wrong?" | Questions, pauses, very rare jokes | An Archive that states its uncertainty | Scepticism as a hiding place | Stands up at a review for the first time (VII); must commit (XI): "You were right to be sure" |
| **Provost Celestine Abara** | Public history; once Halvorsen's student, "C." | Rhetorical threes; "Let me be plain" | One book a child can carry; public trust; funding | Confuses authority with trust; would seal a dispute away | The seal (IV); her sincere motive and the offer of co-authorship (IX); listens (XI); decides (finale) |
| **Dr Priya Raman** (added) | Quantitative history done slowly | Conditionals; "Compared with what?" | Error bars in every chapter | Perfectionism | Sides with you against her own former student (VII); data and its limits (IX) |
| **Wanjiru Mwangi** (added) | Social and oral history: "Whose name is missing?" | Names and stories | A named ordinary person in every chapter | Can romanticise testimony | Counts the tellings of the conquest (VIII); one quiet line about her grandmother (XI) |

**Why the additions earn their place.** Raman shows that quantitative history
done carefully is the opposite of Vance done quickly. This stops the story
falling into "numbers bad, stories good". Mwangi carries the voices of the
many, which matters most in the chapters about conquest and atrocity.

**Portraits.** `portraits.ts` repaints the engine's 32×32 `paintPortrait`.
It redraws the brows, eyes and mouth for 12 emotions, adds a talking frame,
and adds marks for each character:

- glasses, a grey streak, stubble or earrings;
- Tavernier's chain of office;
- Sato's mud;
- Halvorsen in sepia.

Minerva uses the owl portrait, with lids and pupils that change. The emotion
is also written on the name plate, so colour is never the only signal.

## The arc

| | Before | After | Cast in focus | Key choice (flag) |
| --- | --- | --- | --- | --- |
| Prologue | Rain; the register; the Atlas; the Provost announces the Canon; Vance arrives late; the note in the spine | — | Minerva, Abara, Vance | how you open the Atlas (`open`), Vance's race (`race`), who sees the note (`noteTo`) |
| I | First race: reconstruct the cave's sequence | Vance wins a small point fairly; "Deep time resists a single story" | Vance, Sato | how you take it (`ch1`) |
| II | Population curve against skeletons | Is farming a "revolution"? Each was right about something | Sato, Vance | the title (`ch2Title`) |
| III | Tavernier hands you Vance's Canon chapter | The king's wall: a sourcing flaw, taken with grace | Tavernier, Vance | how you raise it (`ch3Raised`) |
| IV | The seal: contested reconstructions closed once the Canon is out | On the roof: procedure and fear; is the Axial Age real? | Abara, Tavernier | your view of the seal (`ch4Seal`) |
| V | Working together: lead in the ice against grain | Friendship: Vance's grandfather and the burned register | Vance, Okafor | `ch5Reason`, `ch5Rome` |
| VI | Fustat: the geniza, the pepper "the sea took" | Halvorsen's hidden notebook, kept where documents survive | Okafor, Tavernier | who sees the notebook (`notebook`) |
| VII | Vance's plague model: one number for half a continent | You show where it stops; Wren stands up | Wren, Vance | how you show the limits (`ch7`) |
| VIII | The Council wants one narrative of conquest | Vance withdraws his favourite sentence | Abara, Wren | your plan (`ch8Plan`), your response (`ch8Revise`) |
| IX | The Provost's sincere motive, and her offer | Why do societies become powerful? Your answer to the offer | Abara, Okafor | **co-authorship** (`coauthor`) |
| X | Halvorsen's early hand: TAKE-OFF, crossed out | The pencil rule was Tavernier's | Halvorsen (notes), Tavernier | the rule (`ch10Rule`) |
| XI | Page thirty-one: an omitted atrocity | You argue, with care, for its inclusion; the Provost listens | Wren, Abara | how you argue (`ch11Argue`) |
| XII | Vance publishes his Canon; the final score | The Atlas is complete; the Council convenes the Viva | everyone | the blank last page (`blankPage`) |
| Viva | The night before: everyone happens to be passing | — | everyone | how you open (`vivaOpen`) |
| Finale | The committee's observations, the decision, the letter to C., the epilogue, codas | — | committee | give or keep the letter (`letter`) |

The prologue runs to about 1,350 words, roughly five minutes. The script
runs to about 10,700 words.

**Tier branching.** Conversations grow more sophisticated as the player
learns. `storyTier(game)` uses the learning engine's `tierOf(game)` when
`src/game/learning` provides one. It also accepts `setTierSource(fn)`.
Otherwise it estimates a tier from the save, using chapters completed and
first-try accuracy. Tier-gated lines add the sharper exchange. Tier-gated
choices are marked "insight", so the player can see that understanding
opened them.

Branching includes:

- the Sato and Vance asides on behavioural modernity and bone reports;
- a choice about falsification;
- a choice about who chose the archive;
- Tavernier's "argue for a better procedure";
- the survival bias of the geniza;
- arguing with Halvorsen's own correction;
- "a dispute about magnitude is not evidence of absence".

**Callbacks.** Prologue choices echo in chapters VI, IX, X and XII. Other
callbacks:

| Choice | Echoed in |
| --- | --- |
| How you raised the flaw in III | V |
| Your farming title in II | X |
| Your distinction in V | XII (Vance's preface) |
| Your question in VI | VI (Tavernier) |
| Conceding in I | the Viva |
| A deferred co-authorship | chapter XII |
| Your view of the seal | XI |

## Halvorsen's marginalia

There are 52 notes in `notes.ts`: three for the prologue, four for each
chapter (five for VI) and one for the finale. Each chapter has four kinds:

- one note found in the before scene;
- one found in the after scene;
- one for the curious, through a choice or `collectNote(game, id)` from an
  investigation hotspot;
- one in her **shorthand**.

A shorthand note becomes legible once the player's tier reaches its
`shorthand` level (1 for chapters I–VIII, 2 for IX–XII) and its chapter has
been reached. The `atlas-notes` overlay and the after scenes decipher them
and announce it ("Your eye has sharpened").

**The hidden through-line.** The twelve shorthand notes tell the story of
the **Concordance**: Halvorsen's own, earlier attempt at one story, thirty
years ago, with her student "C.".

1. She wanted a chronology everyone could sign.
2. She let a beautiful, false arrow stand.
3. She agreed to "sealing" because it was tidy.
4. She found a witness the Concordance could keep only by calling her a liar.
5. She hid her doubts in the geniza.
6. She withdrew the book without explaining why.
7. C. left. C. became Provost.
8. Halvorsen began the Atlas.

So "Finish it. Not the way they want" also means *not the way I wanted at
forty-five*.

With eight or more thread notes, the after scene of chapter XII finds a
sealed envelope addressed to C. (flag `threadReady`). The finale then lets
the player give it to the Provost, who is C., or leave it in the Atlas.

**Accuracy.** Notes that touch the record say only what the Classic
Archive's verified content says, or hedge. That covers:

- the Blombos ochre;
- skeletal health under farming;
- Kadesh;
- Jaspers in 1949;
- the Greenland lead record and Ward-Perkins's material decline;
- the geniza;
- European plague mortality, with most figures from a few regions;
- the conquest as largely an Indigenous war, and the smallpox of 1520;
- Potosí silver and the Ming silver tax;
- the revised, slower growth figures of Crafts and Harley;
- the Kenya migrated archives, which tended to confirm survivors' accounts
  of systematic abuse, while the numbers are still disputed;
- Ranke and Carr.

## The finale

`prepareFinale(game)` reads four things:

- **calibration**: the `calibration` counter minus twice `overclaim`, blended
  with any external signal;
- **argument quality**: calibration, nerve, candour and care, blended with
  the Viva score, Gate scores and essays in the save, and with any signal
  added through `addStorySignals`;
- **concession style**: balanced, yielding, unyielding or quiet, from
  `candour` against `nerve`;
- **stance**: `plural` minus `canon`.

From these it picks the Council's decision:

| Ending | When | Gains | Costs |
| --- | --- | --- | --- |
| **The Open Atlas** | stance ≥ 3, argument ≥ 0.55 | No Canon and no seal; the Atlas opens to the public; the rain stops | The budget is cut by a fifth; the Provost steps down from the Canon project |
| **The Annotated Canon** | co-author, argument ≥ 0.45 | One Canon under two names, its disputes in the text; seal withdrawn | The Atlas's blanks and sepia trimmed to notes for print |
| **Two Books, One Shelf** | Vance relationship ≥ 3, argument ≥ 0.4 | Both books published, cross-referenced; no seal | No authority; "HISTORIANS STILL CANNOT AGREE" |
| **The Minority Report** | otherwise | The Canon, with your Atlas bound in as a minority report; its reconstructions stay open | Most readers never reach the back half |
| **The Canon Sealed, the Atlas Kept** | argument < 0.3 | The omitted chapter stays in; the Atlas stays in the reading room for any reader | The seal stands; the argument passes to the next reader, and you write in the margin yourself |

The committee's observations come before the decision. Raman speaks on
calibration, Sato or Okafor on concessions, Wren or Tavernier on argument,
and Mwangi when you let testimony carry chapter XI. After the decision come
the letter to C. (for thread readers), the epilogue, codas that depend on
relationships, Minerva's last words, and the weather, which differs for each
ending. No ending is the right one, and each is earned by a different
balance.

## Flags

The store is `getExt(save, 'story', freshStory)`: `{ flags, rel, counters,
notes, read, seen, name }`.

- `relationship(game, id)` returns −5 to +5.
- Counters are `candour`, `nerve`, `calibration`, `overclaim`, `plural`,
  `canon` and `care`.
- A scene plays on a working copy, which is committed only when the scene
  ends. Leaving half-way therefore never applies a choice twice, and a replay
  (`props.replay`) never rewrites past choices.

| Flag | Values | Set in | Read in |
| --- | --- | --- | --- |
| `open` | contents, falls, margins | prologue | before-age-6, before-age-10, before-age-12 |
| `race` | accepted, together, declined | prologue | after-age-5 |
| `noteTo` | abara, vance, kept | prologue | after-age-6, before-age-9, before-age-12 |
| `ch1` | conceded, contested, reframed | after-age-1 | viva-before |
| `ch1Approach` | dates, layers, falsify | before-age-1 | — |
| `ch2Lean` | vance, sato, both | before-age-2 | — |
| `ch2Title` | revolution, transition, who | after-age-2 | before-age-10 |
| `ch3Asked` | fair, what, archive | before-age-3 | — |
| `ch3Raised` | question, blunt, council | after-age-3 | after-age-3, before-age-5 |
| `ch4Seal` | oppose, amend, accept | before-age-4 | after-age-4, after-age-11 |
| `ch4Axial` | part, lens, real | after-age-4 | — |
| `ch5Work` | split, together, grain | before-age-5 | — |
| `ch5Reason` | moved, distinguish, thanks | after-age-5 | before-age-12 |
| `ch5Rome` | fell, transformed, both | after-age-5 | — |
| `ch6Hint` | asked, pepper, falls | before-age-6 | after-age-6 |
| `notebook` | minerva, kept, abara | after-age-6 | before-age-9, before-age-10 |
| `ch7First` | open, worried | before-age-7 | — |
| `ch7` | limits, ranges, bin | after-age-7 | after-age-7 |
| `ch8Plan` | marked, several, people | before-age-8 | — |
| `ch8Revise` | praise, balance, whose | after-age-8 | — |
| `ch9Offer` | considering, why, contradictions | before-age-9 | — |
| `ch9Power` | resources, institutions, plural | after-age-9 | — |
| `coauthor` | true, false, deferred | after-age-9, after-age-12 | before-age-11, after-age-12, finale (via the ending) |
| `coauthorTerms` | disputes, plain, late | after-age-9, after-age-12 | — |
| `ch10Why`, `ch10Legible`, `ch10Deeper` | true | before-age-10 | — |
| `ch10Rule` | amend, errata, hers | after-age-10 | finale |
| `ch11Plan` | evidence, who, testimony | before-age-11 | — |
| `ch11Argue` | evidence, principle, testimony | after-age-11 | finale |
| `abaraListened` | true | after-age-11 | finale |
| `ch12Vance` | congrats, choice, blanks | before-age-12 | — |
| `blankPage` | blank, doubts, dedication | after-age-12 | finale |
| `threadReady` | boolean (computed) | `sceneFor('after-age-12')` | after-age-12 |
| `hasCard` | true | viva-before | finale |
| `vivaOpen` | concede, strongest, question | viva-before | finale |
| `score-vance`, `score-you` | numbers (`inc`) | after-age-1; after-age-3, after-age-7 | shown in text via `{f:…}` |
| `ending`, `finCalibration`, `finArgument`, `finConcession`, `finThread`, `finStance` | computed | `prepareFinale` | finale |
| `letter` | given, kept | finale | — |

Flags marked "—" are recorded for later content and analytics. Their
consequence is immediate: a reply, a relationship change, or a profile
counter.

## API and integration

```ts
import { openStory, sceneFor, relationship, storyFlags, collectNote, addStorySignals } from './story';

openStory(game, 'prologue', then);         // first launch
openStory(game, `before-age-${n}`, then);  // before chapter n's investigation
openStory(game, `after-age-${n}`, then);   // after chapter n is completed
openStory(game, 'viva-before', then);      // before the Viva
openStory(game, 'finale', then);           // after the Viva
```

- `openStory` plays an unseen scene, then calls `then`. It calls `then`
  straight away if the scene has already been seen.
- The overlays are:
  - `story-scene` (`props.scene`, optional `props.replay`);
  - `atlas-notes` (optional `props.chapter`);
  - `chapters`.
- `collectNote(game, id)` lets an investigation hand over a "curious" note.
- `addStorySignals(fn)` lets the v4 Viva or the learning engine feed the
  finale with `{ calibration, argument }`, each from 0 to 1.

**The scene player.** It shows:

- a procedural backdrop and rain on the glass (static under reduced motion);
- portraits with emotion faces and a talking mouth;
- a name plate with the emotion in words;
- typed text, which is instant under reduced motion;
- choices on number keys;
- the register input;
- a backlog (L), skip to the next choice (S), and Leave.

Halvorsen's notes appear on paper in her hand. Every control is a real
button, each line is announced to screen readers in full, and the layout
works down to phone sizes.

## Tests

`src/game/story/story.test.ts` and `ui.test.tsx` check:

- every speaker is in the cast;
- every chapter has a before and an after scene, and every trigger resolves;
- every flag a condition reads is set somewhere, with a value that is set;
- there are no dead-end choices: every option reacts, every goto lands, and
  every choice line offers an option to every reader;
- every path through every scene ends, at every tier;
- lines stay lean;
- every theme and the binding cast of each chapter are covered;
- each chapter has three to five notes and the thread has twelve;
- the deciphering rules hold;
- every ending is reachable, and the finale branches on each;
- every portrait renders, and every emotion changes the face;
- the overlays play, commit, leave without committing, replay without
  rewriting, open the backlog, and gate insight choices.

## Not done

- Human playtesting.
- Historian review of the dialogue.
- Hooking the triggers into `Game`, which belongs to the integration owner.
- Feeding real calibration from the investigations: the finale uses the
  story's own profile plus the v3 save until `addStorySignals` is wired.
