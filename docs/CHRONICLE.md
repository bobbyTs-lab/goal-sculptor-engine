# CHRONICLE — a 16-bit history of the world

CHRONICLE is a full-screen pixel-art game at `/chronicle` in TELOS. You play
the Apprentice. Minerva, the owl of the Archive, guides you through twelve
"memories" of the world, from the first symbols in an African sea cave to
the present. Each Age:

- teaches one expert habit of the historian;
- has you practise that habit on real evidence;
- closes with a real historiographical debate at the Historian's Gate.

A spaced-retrieval Archive keeps what you learn. A final Viva examines you
across all twelve Ages.

## Playing

| Key | Action |
| --- | --- |
| ← → / A D | walk (or click/tap the ground) |
| Z / Enter / Space | talk, examine, advance text |
| X | finish the current text page |
| Esc | menu |
| C | codex |
| R | review due cards |
| M | mute |
| 1–4 | choose answers / grade recall |

On phones, on-screen buttons appear automatically. Progress is saved to
`localStorage` under `telos_chronicle`.

## The twelve Ages

| # | Age | Scene | Skill |
|---|-----|-------|-------|
| I | The Deep Past (c. 300,000–12,000 BP) | sea cave at dusk | Chronology |
| II | Seeds and Settlements (c. 10,000–3500 BCE) | Anatolian hills, morning | Evidence |
| III | Rivers and Kings (c. 3500–1150 BCE) | the Nile at Giza, sunset | Sourcing |
| IV | The Axial Age (c. 800–200 BCE) | karst mountains in mist | Contextualisation |
| V | Empires of the Classical World (c. 300 BCE–650 CE) | the Mediterranean, golden hour | Corroboration |
| VI | Crossroads of Faith and Trade (c. 600–1200) | caravan road under the Milky Way | Close reading |
| VII | The Mongol Storm and the Great Mortality (c. 1200–1400) | steppe before a storm | Causation |
| VIII | Empires of Sun and Stone (c. 1000–1550) | Lake Texcoco at dawn | Perspective |
| IX | The Great Convergence (c. 1450–1750) | a harbour where oceans meet | Comparison |
| X | Revolutions (c. 1750–1914) | a mill town by gaslight | Historiography |
| XI | The Age of Extremes (1914–1991) | a ruined city in winter | Ethics & memory |
| XII | The Present as History (1991–today) | the Archive itself | Argument |

Each Age has seven stations, in this order:

1. an echo (NPC)
2. a primary source
3. an echo
4. a challenge
5. an echo
6. a second source
7. the Historian's Gate

Challenges come in five types: timeline, causes, matching, anachronism-hunting
and "myth or history?". The Gate stays sealed until every other station is done.

## Why it is built this way

Research for this project combined peer-reviewed literature, with DOIs
verified via Scite, and community and practitioner sources. Reddit could not
be reached from the build environment, so community research relied on
other forums, practitioner blogs and department pages.

| Design choice | Evidence |
| --- | --- |
| Sources must be *sourced before they are read* (reveal who/when/where/what first). | Expert historians source, contextualise and corroborate; novices read for content (Wineburg 1991, doi:10.1037/0022-0663.83.1.73). Document-based curricula improve historical thinking (Reisman 2012, doi:10.1080/07370008.2011.634081; Nokes et al. 2007, doi:10.1037/0022-0663.99.3.492). |
| One named skill per Age, modelled then practised. | Discrete, scaffolded heuristics work best (Wilson et al. 2023, doi:10.14324/HERJ.20.1.09). |
| Every option has its own elaborated feedback; lures are plausible misconceptions; options are shuffled. | Elaborated feedback g≈0.49 vs right/wrong ≈0.05 (Van der Kleij et al. 2015, doi:10.3102/0034654314564881). Feedback removes the multiple-choice lure effect (Butler & Roediger 2008, doi:10.3758/MC.36.3.604). Competitive lures exercise retrieval (Little et al. 2012, doi:10.1177/0956797612443370). |
| Constructed actions (ordering, span selection, classifying causes, building a thesis) as well as multiple choice. | Multiple-choice history items rarely elicit historical thinking (Smith 2017, doi:10.3102/0002831217717949). |
| The Archive: recall-first cards (type, then reveal), self-graded, spaced and interleaved; a Memory Gate before each new Age. | Testing effect (Roediger & Karpicke 2006, doi:10.1111/j.1467-9280.2006.01693.x; Rowland 2014, doi:10.1037/a0037559). Spacing (Cepeda et al. 2006, doi:10.1037/0033-2909.132.3.354; 2008, doi:10.1111/j.1467-9280.2008.02209.x). Interleaving (Brunmair & Richter 2019, doi:10.1037/bul0000209). Personalised review (Lindsey et al. 2014, doi:10.1177/0956797613504302). |
| Thin narrative, many short sessions, no leaderboards. | Clark, Tanner-Smith & Killingsworth 2016 (doi:10.3102/0034654315582065): multiple sessions g=0.44 vs single 0.08; medium narrative adds nothing; competition hurts. |
| Stylised art, warm palettes, expressive sprites; animation pauses while you read. | Emotional design helps retention (Wong & Adesope 2021, doi:10.1007/s10648-020-09545-x). Persistent seductive details hurt (Sundararajan & Adesope 2020, doi:10.1007/s10648-020-09522-4). |
| Imagined voices are labelled IMAGINED ECHO; quotations are verbatim from named translations or flagged as paraphrase. | Modelling the line between evidence and imagination is itself a historian's skill. |

**Scheduler.** The scheduler is FSRS-inspired. It uses the power forgetting
curve R = (1 + t/9S)⁻¹ and targets 90% recall. Its parameters are hand-tuned,
not fitted to data. Published FSRS benchmarks are community work, not
peer-reviewed. See `src/game/state/srs.ts` and its tests.

**What a game cannot do.** A history doctorate typically takes 7+ years. It
involves comprehensive examinations on large reading lists (often 60–100
works for a major field and 30–50 for each minor field), research languages,
archival work and an original contribution. CHRONICLE cannot confer any of
that. What it aims for is three things:

- a durable map of world history;
- fluency in the field's major debates;
- practised expert habits.

That is roughly the foundation of a strong history graduate. The per-Age
reading lists (Start → Core → Specialist) are the bridge to the rest. The
game says this openly, in About and on the diploma.

## Making it beautiful

All art is generated procedurally in code; there are no image files. The
rules come from SNES-era practice and from pixel-art guides such as
Slynyrd, Lospec and Pixel Parmesan.

**Palette**

- Every colour is snapped to the SNES's 15-bit BGR555 space.
- Material ramps are hue-shifted: shadows drift toward blue-violet,
  highlights toward warm yellow (`engine/color.ts`).

**Skies**

- Skies use HDMA-style banded gradients.
- Ordered (Bayer 4×4) dithering appears only in narrow seams between
  bands, never across whole surfaces.

**Depth**

- Each scene has 3–4 parallax layers.
- Layers fade toward a haze colour with distance (atmospheric
  perspective).
- Rim light lands on slopes that face that scene's sun.

**Water and effects**

- Water mirrors the sky with a sine offset per scanline (the Chrono Trigger
  raster trick), plus sun glitter.
- Additive "colour math" handles light rays, fire glow, lamps and
  searchlights.

**Sprites**

- Sprites are about 16×24, built from parametric parts.
- Light comes from one direction, and outlines are selective: each outline
  pixel is a deep shade of the colour it borders, not black.
- Walking uses a 3-frame cycle played as a 4-beat loop, and the
  Apprentice's scarf flutters.

**Type and transitions**

- A hand-built proportional bitmap font draws diacritics as pixel marks, so
  Çatalhöyük and Ibn Baṭṭūṭa render correctly.
- Screens change with an iris-wipe transition.

**Globe**

- A rotating pixel Earth is rasterised from lon/lat continent polygons,
  with biomes, drifting clouds and an atmosphere rim.
- City lights appear on the night side in the modern Ages.

**Music**

- A generative score gives each Age its own mode, progression, tempo and
  lead voice.
- Instruments: pads, bass, arpeggios and hand percussion, through a
  feedback-delay reverb.

## Code map

```
src/game/
  content/      types.ts (schema) · ages/age01…age12 · viva.ts · validate.ts · CONTENT_GUIDE.md
  engine/       color · pixbuf · font · sprites · audio · input · ui · rng
  world/        scenes (12 scene definitions) · build (layer generation) · runtime (animation) · landmarks · globe
  state/        save (telos_chronicle) · srs (+ tests)
  ui/           ChronicleApp (page shell) · Shell/hooks · Learning (sources, challenges, Gate) · Library (review, codex, toolkit…) · Viva
  Game.ts       canvas state machine: title → globe → world, dialogue, stations, transitions
src/pages/Chronicle.tsx   lazy-loaded route, rendered outside AppLayout
```

`npx vitest run src/game` runs two kinds of check:

- the scheduler tests;
- the content validator. It enforces one correct answer per item, feedback
  on every option, distinct timeline years, unique ids, a debate as the last
  station of each Age, and font coverage of every character in every string.

To add or edit content, follow `src/game/content/CONTENT_GUIDE.md`.

## Published Artifact build

`npm run build:artifact` bundles the game into a single page,
`dist-artifact/chronicle.html`, for publishing as a claude.ai Artifact:

- React and ReactDOM 18.3.1 load from cdnjs as UMD globals.
- Everything else, including the curriculum, is inlined.
- The page loads Pixelify Sans from Google Fonts.

In that build, `src/game/state/cloud.ts` mirrors each signed-in player's
save to their private `data/users/<id>/chronicle` document through the
`db` and `user` capabilities, so progress follows them across devices.
Everywhere else, `localStorage` remains the save.

## Version 2: from interactive textbook to game

An honest self-review rated version 1 as follows:

| Fun | Goal adherence | Design | Graphics | Ambition |
| --- | --- | --- | --- | --- |
| 4 | 3 | 6 | 6 | 8 |

Version 2 targets the weaknesses that review found.

- **Evidence Casebook.** Every station adds evidence cards. Each card
  gives what the evidence shows and its limits.
  - Cards only restate evidence the Age already presents.
  - The validator checks every reference to a card.
- **Evidence duels at every Historian's Gate.** Real scholars' positions,
  fairly paraphrased, are put to you as claims. You present the card that
  rebuts or supports each one, with three marks of credibility at stake.
  - This trains claim–evidence reasoning as play, not multiple choice.
  - A hint costs 20 insight.
- **Written arguments with examiner feedback** (inside the claude.ai
  viewer, via the `sample` capability).
  - At each Gate you write your own position.
  - Claude, acting as a qualifying-exam examiner, scores four criteria:
    thesis, evidence, historiography and nuance.
  - It gives one revision to make and an example of a stronger thesis.
- **The Viva's oral defence.** The third examiner asks two follow-up
  questions tailored to your dissertation argument. Your typed answers are
  scored and count for 20% of the result.
- **Ask Minerva.** Ask free questions anywhere (Q, the menu, sources,
  Gates) and get answers that keep established facts, consensus and live
  debate apart. Every AI answer is labelled, with a reminder to check it
  against the readings.
- **Curiosities.** Three hidden discoveries per Age glint between
  stations; they reward exploring.
- **Stars and streaks.** Each Age awards three stars:
  1. completing the Age;
  2. finding all its curiosities;
  3. a flawless duel, or a written argument scoring 8/12 or more.

  First-try streaks are rewarded too.
- **Presentation**:
  - a letterboxed title card opens each Age;
  - NPCs' eyes follow you, and they gesture while speaking;
  - the Apprentice steps to a polite distance to talk;
  - tiny distant figures walk the far hills, banks and quays;
  - correct answers burst into confetti, and the duel uses stamps.

Every feature that uses Claude degrades cleanly. Outside the viewer, or if
the viewer declines, the game hides it and keeps its built-in assessments.
