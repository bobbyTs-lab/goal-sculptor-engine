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

Every chapter's investigation (`src/game/investigation/content/`) has its
own premise, played at the reconstruction, and its own epilogue. The story
scenes frame them from the Archive. A "before" scene sets the people and
the stakes without restating the case. An "after" scene reflects on what
the epilogue settled. The two layers are written to agree. The investigations
carry their own Halvorsen margin lines, and the story's notes are
additional.

| | Investigation | Before (Archive frame) | After (reflection) | Cast in focus | Key choice (flag) |
| --- | --- | --- | --- | --- | --- |
| Prologue | — | Rain; the register; the Atlas; the Provost announces the Canon; Vance arrives late; the note in the spine | — | Minerva, Abara, Vance | how you open the Atlas (`open`), Vance's race (`race`), who sees the note (`noteTo`) |
| I | Ardales, the red curtains | The first race: first chapter Sato cannot knock down wins | Vance filed first and wins the point fairly; your "probably" is in it | Vance, Sato | how you take it (`ch1`) |
| II | Göbekli Tepe | Population curve against skeletons; each right; a bet on the hill | A very small shared dinner; is farming a "revolution"? | Sato, Vance | the title (`ch2Title`) |
| III | Deir el-Medina, the tomb-builders' strike | Tavernier hands you Vance's Canon chapter | Vance took the flaw with grace; who hears first next time? | Tavernier, Vance | `ch3Raised` |
| IV | Xianyang, the burning of the books | The Provost defers her "word" until you have seen Xianyang | The seal is announced (epilogue); on the roof with Tavernier, your view of it, and whether the Axial Age is real | Abara, Tavernier | the seal (`ch4Seal`) |
| V | A Han county town: salt, iron and blame | Rome and Han side by side: lead in the ice against grain | Friendship: Vance's grandfather and the burned register | Vance, Okafor | `ch5Reason` |
| VI | Fustat, the pepper of Mangalore | The geniza: archive or midden; "something she had put down" | Halvorsen's notebook, kept where documents survive | Okafor, Tavernier | who sees the notebook (`notebook`) |
| VII | Cairo 1324: the gold that fell | Vance's model: calibrate on the gold shock, then measure the plague | The model pulled; you tell the Council where numbers stop; Wren stands up | Wren, Vance | `ch7` |
| VIII | Huánuco 1562: the knotted accounts | One narrative of conquest for the Americas; Mwangi counts the tellings | Vance confesses a second error, about Mexico, after the khipu | Abara, Wren | `ch8Plan`, `ch8Revise` |
| IX | Manila: the silver ship | Okafor and Raman on why societies become powerful | The Provost's sincere motive, then your answer to her offer (made in the epilogue) | Abara, Okafor | **co-authorship** (`coauthor`) |
| X | The compensation ledger, 1834–40s | Halvorsen's early hand: TAKE-OFF, crossed out; "the ledger is another" | The pencil rule was Tavernier's | Halvorsen (notes), Tavernier | the rule (`ch10Rule`) |
| XI | Amritsar, 1919: the contradictory witnesses | Page thirty-one: Amritsar omitted for "controversy" | Amritsar goes back in (epilogue); how you would argue it to the Council; the Provost listens | Wren, Abara | `ch11Argue` |
| XII | The migrated archive, 2011 | Vance will publish his own Atlas; the score | Two complete Atlases; the blank page; the Viva is convened | everyone | `blankPage` |
| Viva | — | The night before: everyone happens to be passing; Wren as your second | — | everyone | `vivaOpen` |
| Finale | — | The committee's observations, the decision, the letter to C., the epilogue, codas | — | committee | `letter` |

The prologue was cut after the version 4 review (it took 64–66 screens
before the reader could move): it now takes 23–25 screens, counted in a
browser run, and keeps the register, the Atlas, Halvorsen, the Canon, Vance,
the note and the three remembered choices. Chapter I's opening scene no
longer includes Vance in person (his race rules are taped to the desk), so
the Ardales premise is the one place he presents his draft; chapter XII's
opening likewise leaves "I publish next month" to the premise. A "before"
scene that has been seen is not offered again on re-entry (the Chapters
list can still replay it). The script runs to about 12,000 words, including
the hub conversations.

**The story responds to performance.** `story/performance.ts` reads each
chapter's saved investigation: *strong* (seminar and calibration both 0.7 or
better), *weak* (either below 0.5) or *fair* (otherwise, and for chapters not
yet played), and a certainty *lean* (over-claiming, under-claiming, well
calibrated, mixed). Scenes test this with the `did` condition
(`{ did: { age, standing, lean } }`) and compare score flags with `cmp`. In
chapter I Vance always wins a small point for filing first (the binding
beat), and a strong chapter also wins the reader the race point; chapters I,
III, VII and XII have calibration lines; the running score is computed from
the points actually awarded; the finale weighs average case calibration and
seminar scores.

**Hub conversations.** Between chapters, Minerva at the issue desk and
Vance at his desk each have a run of short conversations. Each one opens
after a given chapter (`HUB_ORDER` in `scenes/hub.ts`) and plays once.

| Conversation | Opens after |
| --- | --- |
| Minerva 1–7: "Ask One", "A Rumour in a Tie", "Grey Boxes", "Good Morning, Minerva", "Forty-One Years", "C.", "What Is It For?" | prologue, II, IV, VI, VIII, X, XII |
| Vance 1–6: "Catalogued Biscuits", "Invoices", "The Fence", "Slower", "Tuesdays", "Properly" | prologue, III, V, VII, IX, XI |

Minerva's "C." conversation waits until the reader can read the chapter IV
shorthand. Vance also has an idle line that changes with progress. When
Minerva has nothing new, `sceneFor('minerva')` returns undefined, and the
director falls back to the Ask overlay.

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

**Callbacks.** Prologue choices echo in chapters V, VI, IX, X and XII.
Other callbacks:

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

There are 53 notes in `notes.ts`: three for the prologue, four for each
chapter (five for VI), and two for the Viva and finale. Each chapter has four kinds:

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

- uranium-series minimum ages at Ardales;
- skeletal health under farming;
- ostraca at Deir el-Medina;
- Jaspers in 1949;
- the Greenland lead record and Ward-Perkins's material decline;
- the geniza;
- European plague mortality, with most figures from a few regions;
- the conquest as largely an Indigenous war, and the smallpox of 1520;
- Potosí silver and the Ming silver tax;
- the revised, slower growth figures of Crafts and Harley;
- Amritsar, where the event is secure and the toll a range;
- the Kenya migrated archives, which tended to confirm survivors' accounts
  of systematic abuse, while the numbers are still disputed;
- Ranke and Carr.

None of these restates a finding that an investigation leaves open.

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
| `noteTo` | abara, vance, kept | prologue | after-age-6, after-age-9, before-age-12 |
| `ch1` | conceded, contested, reframed | after-age-1 | viva-before |
| `ch1Approach` | dates, layers, falsify | before-age-1 | — |
| `ch2Lean` | vance, sato, both | before-age-2 | — |
| `ch2Title` | revolution, transition, who | after-age-2 | before-age-10 |
| `ch3Asked` | fair, what, archive | before-age-3 | — |
| `ch3Raised` | you-first, council, depends | after-age-3 | after-age-3, before-age-5 |
| `ch4Word` | now, wait, guessed | before-age-4 | — |
| `ch4Seal` | oppose, amend, accept | after-age-4 | after-age-4, after-age-11 |
| `ch4Axial` | part, lens, real | after-age-4 | — |
| `ch5Work` | split, together, grain | before-age-5 | — |
| `ch5Reason` | moved, distinguish, thanks | after-age-5 | before-age-12 |
| `ch5Rome` | fell, transformed, both | after-age-5 | — |
| `ch6Hint` | asked, pepper, falls | before-age-6 | after-age-6 |
| `notebook` | minerva, kept, abara | after-age-6 | after-age-9, before-age-10 |
| `ch7First` | open, worried | before-age-7 | — |
| `ch7` | limits, ranges, bin | after-age-7 | after-age-7 |
| `ch8Plan` | marked, several, people | before-age-8 | — |
| `ch8Revise` | praise, balance, whose | after-age-8 | — |
| `ch9Power` | resources, institutions, plural | before-age-9 | — |
| `coauthor` | true, false, deferred | after-age-9, after-age-12 | before-age-11, after-age-12, finale (and the ending) |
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
| `score-vance`, `score-you` | numbers (`inc`) | after-age-1; after-age-3, after-age-7 | shown in text via `{f:…}`; compared with `cmp` |
| `pt1`, `pt3`, `pt7` | vance, you, shared | after-age-1, after-age-3, after-age-7 | after-age-12 (the running score) |
| `ending`, `finCalibration`, `finArgument`, `finConcession`, `finThread`, `finStance` | computed | `prepareFinale` | finale |
| `letter` | given, kept | finale | — |

Flags marked "—" are recorded for later content and analytics. Their
consequence is immediate: a reply, a relationship change, or a profile
counter.

## API and integration

The director already calls `sceneFor(trigger, game)` and opens
`story-scene` with the scene's id. Its triggers are `prologue`,
`before-age-N`, `after-age-N`, `minerva` and `rival`. `sceneFor` has no
side effects. The overlay calls `prepareScene`, which deciphers newly legible
shorthand and, for the finale, decides the ending.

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
- `addStorySignals(fn)` lets the v4 Viva feed the finale with
  `{ calibration, argument }`, each from 0 to 1.
- The learning engine is read directly when present:
  - `tierOf` maps foundational and undergraduate to tier 1,
    advanced-undergraduate to 2, and graduate-preparation and
    research-preparation to 3;
  - `calibration` gives 1 − 2 × Brier once it has enough evidence.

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
- Feeding the v4 Viva's result into the finale through `addStorySignals`.
  Until that is wired, the finale uses the story's profile, the learning
  engine's calibration and the v3 save.
- Playing `viva-before` and `finale`: the director does not yet call them.
