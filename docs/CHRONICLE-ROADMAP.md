# CHRONICLE — the road to 10/10

This document rates the current build as strictly as possible and sets out
what a true 10 means on each metric. It then gives the plan to get there.
It separates work that can be done in code from work that needs people:
playtesters, historians, artists and learners. Scores here are claims to
be tested, not marketing.

## Current honest ratings (version 4)

A fresh independent reviewer played version 4 in a browser (the opening from
the title screen, two full investigations, every other system briefly, a
phone viewport), wrote bots against the seminar and the Viva, and checked
about 20 historical claims. It was not shown any earlier ratings. No
self-rating was written down before the review arrived, so the independent
scores are adopted as they stand; where they are lower than version 3
(graphics), the lower score is adopted.

| Metric | Independent (v4) | Adopted | The single biggest thing holding it back |
|---|---|---|---|
| Fun | 5 | **5** | Witty writing and satisfying evidence work, but a slow opening, sources that give their weaknesses away on a click, and (at review time) a hub that was hard to navigate and a story that ignored performance. |
| Goal adherence | 4 | **4** | Real historian habits and real scholarship, but only 2 of 190 case sources are verbatim, most assessment is recognition, and written answers are checked by offline heuristics. First-year undergraduate in depth, not doctoral. |
| Design | 6 | **6** | Excellent case screens (journal, board, report, claim register); at review time wayfinding, the text-size setting and phone layout had real holes. |
| Graphics | 5 | **5** | Competent and sometimes atmospheric, but small sprites, noisy textures, low-contrast maps and (at review time) uneven pixels. Far from HD-2D. |
| Ambition | 8 | **8** | A great deal is built and working with no image files: 12 cases with towns, Atlas, knowledge graph, library, 10 labs, an 8-stage Viva, adaptive music. Depth is uneven. |

The adopted scores stay until another independent review has played the
fixed build. Fixes made after the review are listed below; they are claims
until someone else confirms them.

### Fixed after the version 4 review
- **Blocker: no menu inside a case.** Escape, the touch menu button and an
  on-screen Menu button open the menu in towns; J/B and a Journal button
  open the case journal.
- **Unreachable desk hotspots (found in a scripted play-through).** In Ages
  V–XII the scholarship and draft hotspots on the Archive door could never
  be read; the door now plays them first. Tested for every case.
- **Deductions crash.** Switching deductions with a blank selected crashed
  every later overlay; fixed, regression-tested, and an error boundary now
  catches any failing page.
- **M5 hidden and stuck in the hub.** An x-ray silhouette shows the player
  behind scenery; Vance's desk is in plain view; the gap behind the portal is
  blocked.
- **M6 wayfinding.** A "Next" line names the portal and the chapter; inside a
  case it shows the current lead. Prompts never overflow.
- **M7 (part).** A chapter's opening plays once per case.
- **M10 (part).** On portrait phones the rotate hint no longer collides with
  the HUD.
- **Minor.** The HUD no longer overlaps Skip controls or overlay frames; Tab
  moves focus; uneven pixels are gone (sharp-bilinear display); daylight maps
  get a final contrast grade; story choices accept Enter; exports use the
  viewer's downloads capability.
- **M1 seminar gameable by labels.** Replies show no move label until
  answered; the move made is then revealed and explained. The Viva's defence
  stage works the same way.
- **M2 seminar and transfer hard to find.** Their tabs appear when the stage
  opens; the lead says where to go, with a button.
- **M3 text size.** Every case screen scales (17px to 27.2px at 160%).
- **M4 Library mislabelled sources.** Every case document is classified as a
  primary source, scholarship, a composite or in-game fiction (102 / 63 / 55
  / 6), in the catalogue, citations and the research campaign.
- **M7 slow opening.** The prologue takes 23–25 screens before control (was
  64–66); chapter openings no longer repeat the premise.
- **M9 Viva.** Stage I credits only defensible links and checks that the
  writing engages with them; feedback on over- or under-claiming follows
  what the candidate actually chose. The reviewer's naive strategy now scores
  20–32% (was 41%).
- **M10 phone.** Case tabs wrap; the talk box no longer clips.
- **M11 story ignores performance.** After-chapter scenes read each case's
  grades: a strong chapter wins the race point; calibration is remarked on;
  the running score is computed; the finale weighs case results.
- **Citations.** Ardales: the 2018 *Science* comment has four authors
  (corrected). Silver ship: an unverifiable 1589 "sixteen ships for Luzon"
  figure was removed.
- **Minor items** 2–7, 9 and 12–17: Atlas labels, settings contrast,
  menu fit, About page, the Skip key, region ids, source notes, report
  grades and name, truncation, Tab, the dev route. Toasts were invisible in
  towns (now shown); "Academic detail" did nothing (it now opens each
  source's claim-register entries).

### Still open after the version 4 review (honest)
- **Source questions give the answer away (M8).** Each probe reveals the
  limitation instead of asking the player to diagnose it. A real fix needs a
  prediction step authored for each of roughly 500 probes; it is content
  work, not code, and has not been done.
- **Depth of primary-source reading.** Most case sources are paraphrases,
  composites or summaries of scholarship; very few are verbatim.
- **Assessment of writing.** Offline heuristics cannot judge argument
  quality; only the optional Claude examiner reads prose, and it has not
  been validated against human markers.
- **Little tension.** Wrong threads only lower a precision figure; the
  seminar and the Viva can be resat freely (by design, but it costs stakes).
- **Viva limits.** Spotting a mechanism in written answers is still a
  word-count stand-in (a fluent, wrong mechanism can pass); card names are
  matched by word lists; picking defence replies by "give-ground" wording
  finds the best one in 38% of rounds against 29% by chance.
- **Breadth.** Twelve cases, twelve classic Ages and a 671-record library
  are a curated sampler of world history, not coverage of it.
- **Research campaign.** A ten-step scaffold with rule-based checks; it opens
  only after Age XII.
- **People.** No human playtest, no historian review, no learning study, no
  pixel artist, no composer. These are the gates to every score above 6.

## Current honest ratings (version 3)

A fresh independent reviewer played version 3 in a browser, wrote bots
against its assessment, and checked 15 claims across all 12 Ages, without
seeing any earlier ratings. Self-ratings were written down before the
review arrived. The adopted score on each metric is the harsher of the two.

| Metric | Self (v3) | Independent (v3) | Adopted | The single biggest thing holding it back |
|---|---|---|---|---|
| Fun | 5 | 4 | **4** | A straight corridor of reading and answering. Every Age shares one layout. Little is at stake, and the player makes no choices. |
| Goal adherence | 4.5 | 4 | **4** | The writing is rigorous and global (106 real scholarly positions, 12 non-European seminars), but depth is survey level: about 2,300 words of primary text. Assessment is mostly recognition, and style cues let a bot pass the Viva (fix under way, below). |
| Design | 6 | 5 | **5** | Onboarding is a lecture. Some challenges were not keyboard-operable (fixed). The live region was silent outside dialogue (fixed). No usability test. |
| Graphics | 7 | 6 | **6** | Lovely procedural backdrops, but characters are tiny and generic, foregrounds empty, and some source art crude. |
| Ambition | 9 | 8 | **8** | Ambitious in scope; a 10 requires measured learning. |

**After the version 3 review**, every finding marked *Done* below was fixed
and verified by tests and in a browser. The adopted scores stay as they are
until a further independent review has played the fixed build. Self-estimates
are higher (Goal about 4.5, Design about 5.5), but they are not adopted until
someone else confirms them.

**The honest ceiling on goal adherence.** No game can confer doctoral
sophistication. A doctorate means command of hundreds of monographs,
research languages, archival work, and an original contribution judged by
experts. For this metric, a 10 means the best doctoral preparation a game
can give. It must also be shown by measurement, not asserted.

## Independent review (version 3): findings and responses

- **P0: style cues still let a bot pass the Viva.**
  - Answers were recognisable by clause punctuation, by avoiding absolutes and by echoing the station's text. A punctuation bot scored 46% overall and 63% on the Viva; a held-out style classifier scored 58% and 73%. In the browser a bot reached "Doctor of the Archive".
  - Response: `guessing.ts` now plays every item with 20 bots and a leave-one-Age-out style classifier.
  - All 209 items and the Viva were rewritten so that punctuation, absolutes, register and echo no longer point to the answer.
  - Result: no bot scores above 29% (chance is 26%). The classifier scores 22% overall and 23% on the Viva (it was 58% and 73%).
  - The guard now fails above 36% for any bot or 32% for the classifier. *(Done.)*
- **The dissertation evidence was listed strong-first.** It is now shuffled per attempt. *(Done.)*
- **Retakes leaked answers.**
  - Options now reshuffle per attempt. The exam and the dissertation reveal nothing until the verdict.
  - A failed attempt brings a 30-minute cooldown, and its dissertation topic is rested for the next attempt. *(Done.)*
  - Next: a larger pool of fresh Viva items.
- **Keyboard-only players were blocked** in Match, Anachronism and the comprehensive-exam drill. These now use role=button, tabindex and Enter/Space. *(Done.)*
- **Little at stake.**
  - Cross-examination no longer names the cards you are missing. *(Done.)*
  - Revealing a challenge's answer costs 15 insight. *(Done.)*
  - Next: failure states that matter, and choices with consequences.
- **Content defects.**
  - `d1-drawing-q3` now has one answer.
  - The two dated-out 1914 "causes" are replaced by real red herrings: the Baghdad railway terms initialled in June 1914, and Jaurès's assassination on 31 July. *(Done.)*
- **Repetition.**
  - The archive search's answer was guessable from a fonds name. It now has six fonds with four compensation-related leads (Treasury loan, National Debt Office payments, the Commission, Anti-Slavery Society papers), so the player must reason from provenance. *(Done.)*
  - Next: excavation, perspective and archive mechanics in more Ages, and Ages with different shapes.
- **Onboarding.** Each Age's six-box lecture is now one skimmable lesson card, which is also kept in the Toolkit. *(Done.)*
- **Polish.**
  - The tutorial overlap, the touch pad covering the ground, Reduce motion not reaching the canvas, and a silent live region are fixed. *(Done.)*
  - Next: text rendered at 2× for legibility.
- **Factual accuracy:** no errors in 15 web-verified checks across all 12 Ages.

## Done since version 2.2

- **Assessment:**
  - every multiple-choice item rebalanced: the longest-option bot fell from 97% to 2% on the Viva;
  - a guessing guard in the test suite;
  - no reveals and per-attempt shuffles in the Viva.
- **Signature mechanics:**
  - cross-examination in all 12 Ages;
  - excavation (Age I);
  - perspective shift at Amritsar, 1919 (Age XI);
  - archive search in the 1834 compensation records (Age X).
- **Breadth:** a seminar in every Age centred on Asia, Africa, the Americas or Oceania. Topics: Sahul, Amazonia, the Indus script, the Buddha's dates, Teotihuacan, the Tang–Song transition, Great Zimbabwe, the Inca economy, Rodney and Thornton, 1857, the Great Leap famine, and the East Asian miracle.
- **Feel:**
  - characters lit by each scene's light;
  - an establishing pan on title cards;
  - a "memory restored" summary at the end of each Age.
- **Fixes:**
  - a broken "fi" ligature across all text;
  - Enter skipping the scholars page at every Gate;
  - the Buddha's "traditional" date corrected.

## Independent review (version 2.2), for the record

| Metric | Self | Independent | Adopted |
|---|---|---|---|
| Fun | 5 | 4 | 4 |
| Goal adherence | 4 | 3 | 3 |
| Design | 7 | 5 | 5 |
| Graphics | 6.5 | 7 | 6.5 |
| Ambition | 9 | 8 | 8 |

## What a true 10 means: acceptance criteria

| Metric | A 10 requires |
|---|---|
| Fun | In blind playtests with 20 or more players, median fun is 8.5/10 or higher. At least 70% keep playing voluntarily past one hour. Players can name a favourite mechanic in at least 8 of the 12 Ages. |
| Goal | Pre- and post-tests use constructed-response historical-thinking assessments, such as Stanford's History Assessments of Thinking. Gains must be at least as large as a semester-long methods course, and retention is checked after 3 months. Expert historians grade mock comprehensive exams at a pass level. Two or more PhD historians per region review every Age and sign off. |
| Design | System Usability Scale of 85 or more. A WCAG 2.1 AA audit passes. First-time players finish onboarding without help. The game adapts to each learner's measured skill. |
| Graphics | A professional pixel artist's review and player aesthetic ratings of 9 or more. Every Age has bespoke characters, key art and animation. |
| Ambition | It already reaches high. A 10 means delivering all of the above, plus group seminars and a teacher mode. |

## The plan

### Fun → 10

1. **A signature mechanic in every Age**, built from four reusable systems so each Age plays differently:
   - *Excavation*: dig through stratified layers, place finds, choose a dating method (Ages I–III).
   - *Cross-examination*: press a source's statements and present evidence that contradicts them (Ages V–IX).
   - *Perspective shift*: replay one event through three eyes and reconcile them (Ages VIII and XI).
   - *Archive search*: use finding aids and catalogues to locate the right document (Ages X–XII).
2. **Vary the shape of each Age**: a different number and order of stations, optional side paths, and a Gate that plays like a boss fight with phases.
3. **Choices with consequences**: your thesis at one Gate changes how the scholars at the next one respond. A rival historian, an AI rival who keeps score, contests your positions across the game.
4. **A thin mystery frame**: someone is erasing the Archive. The curiosities and Casebook reveal who. It is clearly fictional and never alters history.
5. **Game feel**: composed music per Age in place of generative loops, plus weightier feedback.
6. **Playtests** with 5–8 players per round, iterating on drop-off points until the criteria above are met. *This needs people.*

### Goal adherence → 10 (the honest ceiling)

1. **Depth**: a third, conflicting source in every investigation; a second historiographical debate in every Age; regional deep-dive modules; and roughly 3× more content per Age.
2. **Constructed responses everywhere**: short written source analyses (document-based-question style) and causal arguments. They are scored by Claude against rubrics that are calibrated against human graders.
3. **A bridge to real reading**: a reading tracker built around a comprehensive-exam list (60–100 works in a major field, 30–50 per minor), a seminar check on every book, and a personal historiography map of who argued what.
4. **Research skills**:
   - finding-aid practice;
   - paleography and transcription with public-domain manuscript images;
   - quantitative-history exercises with real datasets;
   - citation practice;
   - primers in reading research languages.
5. **A capstone**: a guided research project with an AI adviser and optional human review.
6. **Expert review**: PhD historians for each region review and sign off every Age. *This needs people.*
7. **Measured learning**: pre- and post-tests, delayed retention tests, and comparison with university benchmarks. *This needs learners.*

### Design → 10

1. **A unified pixel-art UI**: 9-slice borders drawn as pixel art, a custom icon set and one consistent type system.
2. **A first-five-minutes tutorial** that teaches by doing.
3. **Adaptive scaffolding**: a per-skill mastery model sets hint availability, question difficulty and how fast scaffolds fade.
4. **One Archive hub** replacing the long menu, with tabs for Review, Casebook, Codex, Drill, Revisit and Seminars.
5. **A WCAG 2.1 AA pass**: screen-reader descriptions of scenes, focus order, captions for sounds, and a dyslexia-friendly font.
6. **Usability tests** to a System Usability Scale of 85. *This needs people.*

### Graphics → 10

1. **Characters**: 24×32 sprites with full walk, idle and talk animations; hand-tuned NPCs unique to each Age; and expressive portraits.
2. **Key art**: a bespoke illustrated vista for each Age's title card, and a flight across the globe between Ages.
3. **Living scenes**: weather and time-of-day variants, interiors, animated crowds, and characters lit by the scene's light.
4. **A pixel-art UI skin** (shared with Design, item 1).
5. **Review by a professional pixel artist.** *This needs people.*

### Ambition → 10

Deliver the above, plus:
- group seminars, using the shared real-time `room` capability;
- a teacher mode with class progress, using the shared `db` store;
- localisation;
- an open pipeline for adding content, guarded by the validator and expert review.

## Sequencing

| Phase | Work | Can be done in code? |
|---|---|---|
| 1 | Cross-examination and Excavation mechanics *(done)*; a third source per Age *(open)*; the Archive hub *(done)*; the tutorial *(done; to be made hands-on)*; adaptive hints *(done)* | Yes |
| 2 | Perspective-shift and Archive-search mechanics *(done, one Age each)*; a second debate per Age *(done: seminars)*; a character overhaul *(open; scene lighting done)*; key art for title cards *(establishing pan done)* | Yes |
| 3 | Rubric scoring of written source analyses; reading tracker; research-skills modules; the capstone | Yes, using the Claude viewer |
| 4 | Playtests, historian review, a usability study and a learning-outcome study | Needs people |
| 5 | Professional art and music pass; group seminars; teacher mode | Partly |

Re-rate honestly after every phase. No score above 8 is credible for Fun,
Design or Graphics without the human testing in phase 4, and none above
the ceiling described above for goal adherence.
