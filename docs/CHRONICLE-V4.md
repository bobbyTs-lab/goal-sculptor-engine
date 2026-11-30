# CHRONICLE v4: the transformation

This is the production record for v4. It lists what was decided, what is
built, and what is not built yet. Update it as work lands. Do not mark a
planned feature as implemented.

## Baseline (protected)

- Code: commit `c78affc` on `claude/16bit-history-game-pn8i0x`, the last v3 commit.
- Build: version 4 of the published artifact. Its version history keeps it.
- The twelve v3 Ages stay playable throughout, as the **Classic Archive**.
  v4 content is added alongside them, never by deleting working content.

## Audit: why v3 feels like an educational product

1. **The loop is walk, read, answer.** Every Age is a corridor of stations,
   and every station is a text panel with a question.
2. **Knowledge is not progression.** Progress comes from finishing stations.
   Understanding something never opens anything.
3. **No mystery, no stakes, no people.** NPCs are lecturers. Nobody wants
   anything or hides anything, and nobody is wrong in an interesting way.
4. **Assessment is recognition.** Even after the anti-guessing work, nearly
   every judgement is a multiple-choice pick.
5. **The art is backdrops.** The side-scrolling parallax scenes are lovely,
   but you cannot inhabit them, and the characters are tiny tokens.

### What v3 does well (keep)

- Rigorous, global content: 106 real scholarly positions, verified facts, and
  twelve non-European seminars.
- The anti-guessing guard (`guessing.ts`).
- The procedural art and music engine, which needs no image files.
- Spaced review.
- The Claude-backed examiner, which is optional.
- Accessibility work.
- The content validator.

## The new identity

**Premise.** You are a new reader at the **Archive**, an institution that
builds walkable reconstructions of past places from evidence. You inherit the
**Unfinished Atlas** of Dr Yusra Halvorsen, a reconstruction scholar who died
before finishing it. Its pages are full of contradictions she refused to
smooth over, and marginal notes addressed to whoever came next.

The Archive's Council wants the Atlas completed as one authoritative
**Canon** for the Archive's centenary: a single, settled story of humanity.
Halvorsen's last note reads: *"Finish it. Not the way they want."*

**Signature mechanic: reconstructions are only as good as their evidence.**
Parts of every place first appear as sepia sketches. Gathering and linking
evidence resolves them into full colour. Wrong or unsupported conclusions
leave them unresolved. The art makes the epistemology visible.

**The central conflict is intellectual, not villainous.** Can history be one
story? The Council is not evil. It wants clarity, funding and a public that
trusts historians. The rival, **Teodor Vance**, is brilliant, generous and
fast, and wants to write the Canon's chapters first. Sometimes he is right
and the player is wrong. The final Viva is the player's defence of their own
Atlas before a committee of the Archive's schools.

### Recurring cast (fictional)

| Character | School | Voice |
|---|---|---|
| Minerva | the Archive's owl, keeper of the reading room | dry, kind, precise |
| Dr Yusra Halvorsen | the late author of the Atlas, present through marginalia | wry, restless, generous |
| Teodor Vance | rival reader; quantitative, decisive | quick, charming, competitive |
| Dr Amara Okafor | economic history: prices, wages, material conditions | "Follow the grain." |
| Prof. Lucien Tavernier | institutional and political history | courtly, exacting |
| Dr Hana Sato | archaeology, sceptical of texts | blunt, funny, empirical |
| Tobias Wren | method and uncertainty, the Archive's sceptic | quiet, deadly questions |
| Provost Celestine Abara | head of the Council and of the Canon project | persuasive, sincere |

## The chapter arc (prologue, twelve chapters, the Viva)

Each Age is a chapter with one authored investigation in its own
reconstruction. Between chapters the player returns to the Archive hub. The
story beats below are fixed. Content writers must hit them and must not
contradict them.

| Ch. | Age | Story beat (Archive frame) | Recurring cast in focus |
|---|---|---|---|
| Prologue | — | The Atlas arrives. The Provost announces the Canon. Vance is introduced, warm and quick. Halvorsen's note: "Finish it. Not the way they want." | Minerva, Provost, Vance |
| 1 | I | First reconstruction, first race with Vance. He wins a small point fairly. Halvorsen's margin: "Deep time resists a single story." | Vance, Sato |
| 2 | II | Sato's archaeology versus Vance's numbers. Each is right about something. | Sato, Vance |
| 3 | III | The Council asks the player to check a Canon chapter by Vance. The player finds a sourcing flaw; Vance takes it with grace. | Tavernier, Vance |
| 4 | IV | Stakes: the Council will *seal* contested reconstructions once the Canon is published. | Provost, Tavernier |
| 5 | V | The player and Vance investigate together; friendship. | Vance, Okafor |
| 6 | VI | In the Fustat geniza the player finds Halvorsen's hidden notebook: she kept her doubts where documents survive. | Okafor, Tavernier |
| 7 | VII | Vance's plague model overclaims, and the player shows its limits. Wren steps forward. | Wren, Vance |
| 8 | VIII | The Council wants one narrative of conquest; the player must hold several perspectives. Vance revises a view. | Provost, Wren |
| 9 | IX | The Provost's sincere motive: public trust eroded by endless dispute. She offers the player co-authorship of the Canon. | Provost, Okafor |
| 10 | X | Halvorsen was wrong about something, and corrected herself in the margins. The lesson is revision. | Halvorsen (notes), Tavernier |
| 11 | XI | The Canon draft omits a contested atrocity to avoid controversy. The player argues, with care, for its inclusion. | Wren, Provost |
| 12 | XII | The player's Atlas is complete; Vance publishes his. The Council convenes the Viva. | everyone |
| Finale | — | The Viva: the player defends their Atlas. The epilogue varies with how well the player calibrated, conceded and argued. | committee |

## Vertical slice: "The Pepper of Mangalore" (Age VI, Fustat, c. 1140)

- **Where.** Fustat (Old Cairo) at night under the late Fatimid caliphate. Multi-storey
  houses, a merchants' warehouse, the synagogue whose storeroom (the *geniza*)
  kept papers for centuries, a court, the spice market, and the Nile with
  Roda's Nilometer across the water.
- **Mystery.** A partner's consignment of pepper, sent from India by way of
  Aden, never reached Fustat. The agent's letter says "the sea took it". Did
  it? Letters cross, monsoons set the sailing calendar, prices diverge between
  Aden and Fustat, and a partnership's instructions allow discretion. Who is
  telling the truth, and what can the documents establish?
- **History taught.**
  - Indian Ocean trade and its institutions: partnership, agency, letters, courts.
  - Source criticism: survival bias in the Geniza, composite and partial testimony.
  - Calibrated judgement.
- **Seminar.** How did long-distance traders enforce trust? Greif's
  reputation coalition, against Edwards and Ogilvie's and Goldberg's evidence
  for courts, law and formal mechanisms.
- **Transfer.** A held-out letter about a different lost cargo, judged with
  calibrated certainty.

## Systems (status as of the latest commit)

| System | Where | Status |
|---|---|---|
| Investigation schema, controller, validator with solvability simulation | `src/game/investigation/` | **built**, tested |
| Twelve authored investigations (one per Age), each with a claim register | `src/game/investigation/content/` | **built**; fact-checked once with WebSearch and Scite; historian review pending |
| Investigation UI: talk/present, sources and probes, journal, evidence board, deductions, certainty ladder, Socratic seminar with revision, transfer task, case report | `src/game/investigation/ui/` | **built**, tested with mouse and keyboard |
| Town engine: HD-2D-style Canvas renderer, twelve Age style kits, sketch-to-colour regions | `src/game/town/` | **built**; 60 fps measured headless |
| Maps: the Archive hub and one reconstruction per Age (twelve), each with every anchor and sketch region its investigation needs | `src/game/town/maps/` | **built**; checked by `src/game/integration.test.ts` |
| Establishing cinematics (one per map) | `src/game/town/cinematics.ts` | **built**; skippable with Enter or Escape |
| Director: hub, portals, story triggers, routing, music and ambience | `src/game/director.ts` | **built** |
| Story: cast, prologue, interludes for 12 chapters, marginalia, the Viva eve, five endings | `src/game/story/` | **built** |
| Learning engine: mastery, calibration, tiers, recollections, evaluation framework | `src/game/learning/` | **built** |
| Viva: eight stages, alternate forms, held-out sources, rubrics, diagnostics, no cooldown | `src/game/ui/Viva.tsx`, `src/game/content/viva-v4/` | **built**; some held-out claims tagged unverified |
| Atlas: time-dependent world map with uncertainty | `src/game/atlas/` | **built**; some city figures await checking against print sources |
| Knowledge graph: typed connections unlocked by play | `src/game/knowledge/` | **built** |
| Library, notebook, research campaign, inaccuracy reports | `src/game/library/` | **built** |
| Adaptive music and soundscapes | `src/game/engine/music/`, `soundscape.ts` | **built**; measured, not yet heard on speakers |
| Labs: three excavations, three simulations, four datasets, feeding the learning engine | `src/game/labs/` | **built**, tested |
| Claim register (generated) | `docs/CHRONICLE-CLAIMS.md` | **built** |
| Guessing guard (277 items, 20 bots plus a held-out classifier) | `src/game/content/guessing.ts` | **built** |
| Save export, import and daily backup; text size; density setting | `src/game/state/save.ts`, Settings | **built**; exports use the viewer's `downloads` capability inside claude.ai |
| Robustness: an error boundary around every overlay; menu and journal reachable from towns (Escape, J, on-screen buttons) | `src/game/ui/ChronicleApp.tsx` | **built** |

## Not yet built, or not yet verified (honest list)

- **Human playtesting.** No person outside development has played v4. All
  play-throughs so far are scripted (Playwright) or by AI reviewers.
- **Historian review.** Content was fact-checked by AI agents with WebSearch
  and Scite; items they could not confirm are hedged or flagged in the claim
  register. No historian has reviewed it.
- **Measured learning.** `docs/CHRONICLE-STUDY-PROTOCOL.md` is a protocol; no
  study has been run, so no learning gain is claimed.
- **Composed music.** The score is procedural and adaptive, written in code;
  it has been measured but not heard on speakers or composed by a musician.
- **Pixel art by an artist.** All art is procedural. The style kits lack some
  subjects (llama, ox, horse, galleon, junk rig, a Mamluk minaret top).
- **Browsers.** Tested in headless Chromium only; the depth-of-field fallback
  in Safari and Firefox is untested.
- **Voice.** No voiced dialogue.

AI reviews are not a substitute for players or historians.
