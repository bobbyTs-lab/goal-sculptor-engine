# CHRONICLE — the road to 10/10

This document rates the current build as strictly as possible and sets out
what a true 10 means on each metric. It then gives the plan to get there.
It separates work that can be done in code from work that needs people:
playtesters, historians, artists and learners. Scores here are claims to
be tested, not marketing.

## Current honest ratings (version 2.2)

| Metric | Score | The single biggest thing holding it back |
|---|---|---|
| Fun | **5** | Every Age has the same seven-station walk, and the game is still mostly reading. Duels, curiosities, stars and streaks help. But there are no bespoke mechanics, no choices with consequences, and no playtesting. |
| Goal adherence (doctoral sophistication, seamlessly) | **4** | It now trains the right moves: historiography recall, the comprehensive-exam drill, written arguments, an oral defence and reading seminars. But the depth is still survey level, roughly 15 hours. Outside the Claude viewer, assessment is mostly multiple choice. No learning outcome has been measured, and no expert historian has reviewed the content. |
| Design | **7** | The pedagogy is evidence-based and the systems fit together. But the canvas and DOM UI are split, the menu keeps growing, onboarding is thin, nothing adapts to the learner's skill, and no usability test has been run. |
| Graphics | **6.5** | The procedural backdrops are genuinely strong. Characters are small, generated and lightly animated; there is no bespoke key art; the UI is styled in CSS rather than drawn as pixel art. |
| Ambition | **9** | It spans the whole world from origins to the present: research-based pedagogy, Claude as examiner, spaced memory, a procedural art and music engine, and a Viva. |

**The honest ceiling on goal adherence.** No game can confer doctoral
sophistication. A doctorate means command of hundreds of monographs,
research languages, archival work, and an original contribution judged by
experts. For this metric, a 10 means the best doctoral preparation a game
can give. It must also be shown by measurement, not asserted.

## Independent review (version 2.2)

A fresh reviewer, with no access to the ratings above, played the build in
a browser and measured the content with scripts.

| Metric | Self | Independent | Adopted (the harsher) |
|---|---|---|---|
| Fun | 5 | 4 | **4** |
| Goal adherence | 4 | 3 | **3** |
| Design | 7 | 5 | **5** |
| Graphics | 6.5 | 7 | **6.5** |
| Ambition | 9 | 8 | **8** |

Its findings, and what was done:

- **P0: guessable assessment.** In 165 of 166 multiple-choice questions
  the correct answer was the longest option, and a bot that always picked
  the longest option passed the Viva with 97%.
  - Fix: a validator rule on option length, plus a rewrite of every
    question so the lures are as long, specific and tempting as the
    answer. *(In progress.)*
- **No stakes.** Each Gate now awards a grade from A to D. The Viva
  requires a C or better at every Gate, and a Gate can be re-attempted to
  raise its grade. *(Done.)*
- **Sourcing was a "reveal all" click.** Reading a source now requires a
  written prediction, which Minerva can compare with the text. *(Done.)*
- **Writing was optional and only worked in the Claude viewer.** It is now
  required at every Gate. In the Claude viewer an AI examiner scores it;
  elsewhere the learner self-assesses against the same rubric. *(Done.)*
- **Bugs.** The map text overlap and input leaking through screen
  transitions are fixed. *(Done.)*
- **Too thin, and too European.** The debates lean towards Europe (Rome,
  feudalism, the Brenner debate, the Military Revolution).
  - Next: a second debate in every Age, centred on Asia, Africa, the
    Americas or Oceania.
  - Next: more timeline challenges, and harder anachronisms.
- **The art is hidden behind generic panels.** Next: overlays styled to
  match each Age's art, sources drawn as pixel images (tablets, bones,
  scrolls, photographs), and bigger animated characters.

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
| 1 | Cross-examination and Excavation mechanics; a third source per Age; the Archive hub; the tutorial; adaptive hints | Yes |
| 2 | Perspective-shift and Archive-search mechanics; a second debate per Age; a character overhaul; key art for title cards | Yes |
| 3 | Rubric scoring of written source analyses; reading tracker; research-skills modules; the capstone | Yes, using the Claude viewer |
| 4 | Playtests, historian review, a usability study and a learning-outcome study | Needs people |
| 5 | Professional art and music pass; group seminars; teacher mode | Partly |

Re-rate honestly after every phase. No score above 8 is credible for Fun,
Design or Graphics without the human testing in phase 4, and none above
the ceiling described above for goal adherence.
