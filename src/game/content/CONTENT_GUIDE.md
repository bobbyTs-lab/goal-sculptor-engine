# CHRONICLE — Content Guide

This is the contract for every Age file in `src/game/content/ages/`. The schema
is `types.ts`; the reference implementation is `ages/age01-deep-past.ts` —
**match its tone, density, structure and rigour.** Run
`npx vitest run src/game/content` and
`npx tsc --noEmit -p tsconfig.app.json 2>&1 | grep src/game` before you finish;
the test must pass and the grep must print nothing (the repo has unrelated
pre-existing type errors outside `src/game`).

## The twelve Ages

| # | id | Title | Span | Scene | Skill | Focus (lon, lat) |
|---|----|-------|------|-------|-------|------------------|
| 1 | deep-past | The Deep Past | c. 300,000–12,000 BP | coast-cave | chronology | 21.2, -34.4 Blombos |
| 2 | first-farmers | Seeds and Settlements | c. 10,000–3500 BCE | neolithic-hills | evidence | 38.92, 37.22 Göbekli Tepe |
| 3 | rivers-kings | Rivers and Kings | c. 3500–1150 BCE | nile-sunset | sourcing | 31.13, 29.98 Giza |
| 4 | axial | The Axial Age | c. 800–200 BCE | misty-mountains | contextualization | 116.99, 35.6 Qufu |
| 5 | classical-empires | Empires of the Classical World | c. 300 BCE–650 CE | mediterranean | corroboration | 12.5, 41.9 Rome |
| 6 | crossroads | Crossroads of Faith and Trade | c. 600–1200 | desert-night | close-reading | 44.36, 33.31 Baghdad |
| 7 | mongol-storm | The Mongol Storm and the Great Mortality | c. 1200–1400 | steppe-storm | causation | 102.83, 47.2 Karakorum |
| 8 | sun-and-stone | Empires of Sun and Stone | c. 1000–1550 | lake-city | perspective | -99.13, 19.43 Tenochtitlan |
| 9 | convergence | The Great Convergence | c. 1450–1750 | harbor | comparison | 120.98, 14.6 Manila |
| 10 | revolutions | Revolutions | c. 1750–1914 | industrial-night | historiography | -2.24, 53.48 Manchester |
| 11 | extremes | The Age of Extremes | 1914–1991 | winter-ruins | ethics | 13.4, 52.52 Berlin |
| 12 | present | The Present as History | 1991–today | archive | argument | 29.91, 31.21 Alexandria |

Coverage must be **global**: every Age gives real weight to Africa, Asia, the
Americas, Oceania and Europe as the period allows. NPCs are "echoes" gathered
in a dream-archive, so a Song merchant and a Swahili trader can share a scene.

## Station pattern (the classic 7 stations, in this order; see v3 below for the variations)

1. `npc` — sets the scene; ends with a `question`
2. `source` — primary source, 2–3 `questions` (at least one on the Age's skill)
3. `npc` — a different region; ends with a `question`
4. `challenge` — one of `timeline`, `causes`, `match`, `anachronism`, `myth`
5. `npc` — a third region or perspective (often a modern scholar composite); ends with a `question`
6. `source` — second primary source, ideally *in tension* with the first
7. `debate` — the Historian's Gate: a real historiographical controversy, 3–5 real scholars, 3 questions, 2-paragraph synthesis

Across Ages 2–12, use each challenge type at least twice. Myth challenges
must include at least one `contested` verdict.

## Lengths

- Dialogue `lines`: 4–6 per NPC, each ≤ 240 characters (hard max 300). At least one line from `Minerva` that separates evidence from imagination.
- Options: 3–4 per question, each with `feedback` ≤ 200 characters. Lures must be *plausible* (common misconceptions are ideal) — never silly.
- `explanation`: ≤ 220 characters; states the transferable lesson.
- `lesson`: 5–6 Minerva lines teaching the Age's skill as a *procedure* the player can use.
- `intro` 2–3 lines; `outro` 2 lines (the outro of Age N foreshadows Age N+1).
- Codex: 5–7 entries, 2–4 paragraphs each, each paragraph ≤ 600 characters.
- Cards: 10–12, `q` ≤ 140 chars, `a` ≤ 180 chars. Recall-style questions (who/what/when/why), not yes/no.
- Readings: 6–8 real works mixing `start` (accessible), `core` (field standard), `deep` (specialist/historiographical).

## Accuracy rules (non-negotiable)

1. **No invented quotations.** A `source.excerpt` is verbatim from a named translation *only* if you are certain of the wording (prefer public-domain translations: L. W. King's Hammurabi 1910, Legge's Confucius 1861, Crawley's Thucydides 1874, Church & Brodribb's Tacitus, Dhammika's Ashoka edicts, etc.). Otherwise write a faithful close paraphrase and set `isParaphrase: true`, naming the translation you paraphrased in `translation`.
2. **No invented scholars, works or years.** Every scholar, title and year must be real. Verify with WebSearch when unsure.
3. **Numbers:** use the current scholarly consensus, with `c.` and ranges. Where estimates vary widely (population, mortality), give the range and say it is debated.
4. **Real historical figures** may appear as NPCs only if their lines paraphrase their own documented words or deeds; otherwise use composites ("Silk merchant · Samarkand · c. 750") flagged `imagined: true`.
5. Treat violence, slavery and genocide with gravity and precision; no gore, no "both sides" on atrocities, no euphemism.
6. Avoid exoticism and caricature. Name people's own terms (Tawantinsuyu, Mexica) and explain exonyms.
7. Avoid Whiggish "progress" framings, single-cause stories and tech-tree thinking. Show contingency and connection.
8. Use British spelling (as Age 1 does).

## Characters

Only characters the bitmap font supports (see `validate.ts`): printable ASCII,
Latin letters with common diacritics (é, ü, ç, ā, ḥ, ṣ …), em/en dashes, curly
quotes, `…`, `·`, `×`, `−`, `°`, `ʿ`, `ʾ`. **No CJK, Arabic, Devanagari or other
scripts** — use standard romanisations (pinyin without tone marks).

## IDs

Prefix every id with the Age number: stations `d{n}-slug`, question ids
`d{n}-slug-q1`, codex `c{n}-slug`, cards `d{n}-k1 … d{n}-k12`. All ids must be
globally unique. `unlocks` may only reference codex ids in the same Age
(any codex entry not unlocked by a station unlocks when the Age is completed).

## Looks (NPC sprites)

`look: { skin, robe, trim, hair, hat, prop, elder? }` — hex colours; `hat` and
`prop` from the unions in `types.ts`. Choose plausible clothing colours for the
person's world (undyed wool, indigo, madder red, etc.) and a full range of skin
tones appropriate to the region.

## Pedagogy (evidence base)

- Every option's feedback explains *why* (elaborated feedback beats right/wrong; Van der Kleij et al. 2015; Butler & Roediger 2008).
- Each Age models one heuristic, then practises it (Reisman 2012; Nokes et al. 2007).
- Sources should conflict or be read against each other (multiple-document instruction).
- Debates test **historiography** — who argued what, why it changed — which is what doctoral comprehensive exams actually examine.
- Narrative stays thin: the sources are the story (Clark et al. 2016).

## Useful "Myth or History?" material (verify before use)

"Dark Ages" (Petrarch's pejorative); medieval flat Earth (19th-c. myth; Russell 1991); Columbus vs. the size, not shape, of the Earth; Norse at L'Anse aux Meadows, wood cut 1021 CE (Kuitems et al., Nature 2021); horned Viking helmets (Doepler's 1876 Wagner costumes); pyramids built by paid/rotating labour, not slaves; Library of Alexandria's gradual decline; Aztecs believing Cortés was Quetzalcoatl (post-conquest story — Restall, Townsend); "pristine" pre-1492 Americas (Denevan 1992); Great Zimbabwe built by ancestors of the Shona (Rhodesian suppression); Ming "closing" after 1433; witch-hunts as early modern, c. 40–60,000 executions; Napoleon's height; "let them eat cake"; Nero fiddling; the 300 at Thermopylae; Rome "falling" in 476; Easter Island ecocide (**contested**).

## Evidence, duels and curiosities (v2)

See `ages/age01-deep-past.ts` for the reference implementation of all three.

**Evidence cards** (`evidence` on every non-debate station, 1–2 each, about 8–10 per Age).
When the station is completed, its cards go into the player's Casebook.
- A card summarises evidence the station *already presents*: its source, its NPC's attested facts, its codex unlocks or its challenge items. **Never introduce a fact that is not already in the Age file.** Cards are re-packaging, not new research.
- Fields: `id` (`e{n}-slug`), `title` (≤ 40 chars), `kind` (`artefact` | `text` | `data` | `testimony` | `scholarship` | `site`), `origin` ("Place · date"), `text` (≤ 220 chars: what it shows), `caveat` (≤ 160 chars: the limit of this evidence — the sourcing habit).
- Make cards *distinct*: each should be the best answer to a different kind of claim.

**Duel** (`duel` on the debate station, 4 rounds).
Before the Gate's questions, scholars make claims, and the player presents a Casebook card that rebuts (`mode: 'rebut'`) or supports (`mode: 'support'`) each one.
- `scholar` must be one of that debate's `scholars[].name`, or "A sceptic".
- A `claim` is a fair one-sentence paraphrase of that scholar's position (≤ 200 chars). **No invented quotations.**
- `accept` lists **every** card id in this Age that genuinely answers the claim, and no others. If a card arguably answers it, include it; never leave a defensible card out.
- `win` (≤ 230 chars) explains why the evidence answers the claim. `miss` (≤ 160 chars) is a hint that does not give the answer away.
- Mix modes: at least one `support` round. Cover different cards across rounds.

**Curiosities** (`curiosities` on the Age, exactly 3).
Hidden discoveries placed in the scene between stations; finding one is the reward for exploring.
- `id` `q{n}-slug`, `title` (≤ 40 chars), `text` (≤ 260 chars).
- Delightful, concrete and **well established**: widely documented in standard scholarship. Hedge anything uncertain ("probably", "c."). Choose facts not already covered by the Age, from regions the Age underserves where possible.

## Signature challenges and seminars (v3)

Ages now vary their shape. Besides the seven-station pattern, an Age may hold
up to 10 stations, exactly one `debate` (the Gate, always last) and at most
one `seminar`. The validator enforces these limits; see `validate.ts`.

**Cross-examination** (`type: 'crossexam'`; one per Age, before the Gate). A
witness testifies in 4–8 statements. At least 2 must be broken by Casebook
cards from this Age or an earlier one (`contradicts`), and at least 2 should
hold up: not every claim a biased source makes is false. Every statement needs
a `press` note; every contradicted one needs a `reveal`. Witnesses are usually
imagined composites of older histories. Label them as such.

**Excavation** (`type: 'excavation'`). 3–6 layers, youngest first, each with a
hex `soil` colour, a `find`, a dating `method`, `why` that method fits, and the
`date` it yields. Model it on how real sites are dated; label it a teaching
section if it is not one real site. Reference: `d1-dig`.

**Perspective shift** (`type: 'perspective'`). One event, 2–4 witnesses (each
`account` ≤ 420 characters; set `isParaphrase` unless it is verbatim), and 3–6
points. Each point's `answer` is the best-placed witness's index, `'agree'`
(independent accounts with different interests corroborate) or `'unknown'`
(these sources cannot settle it). Mix at least two kinds of answer. End with
one correct `reconstruction` among lures written to the rules below.
Reference: `d11-amritsar`.

**Archive search** (`type: 'archive'`). A research question, a finding aid of
2–5 `fonds` arranged by **provenance** (the body that created the records),
at least 6 items, `slips` ≥ `need` and fewer than the items. Useless items
teach as much as useful ones: give each a `why`. Catalogues are imagined but
modelled on real practice; say so in `archive`, and name the real series if it
exists. Reference: `d10-ledger`.

**Seminar** (`kind: 'seminar'`). A second, ungraded historiographical debate
centred on Asia, Africa, the Americas or Oceania, placed before the
cross-examination. It has a `region`, a one-sentence `question`, 2–3 `briefing`
paragraphs, 3–4 real `scholars` (exact titles and first-publication years), 3
questions, a 2–3 paragraph `synthesis`, 1 evidence card, and 2 entries added
to the Age's `readings`.

## Writing options that cannot be guessed (v3)

`guessing.ts` plays every question with "test-wise" bots that never read the
history. They pick the longest or shortest option, the most or least
punctuated, the one without absolutes, the hedged one, the one in a scholarly
register, the one that echoes the station's text, the one most or least like
the others, and combinations of these. A style classifier, trained on every
other Age and tested on the held-out one, combines all of these cues.
`guessing.test.ts` fails if any bot scores over 36% (chance is about 26%), if
the classifier scores over 32% (37% on the Viva), if the answer is the longest
option in over half of an Age's questions, or if any answer is over 1.6× its
longest lure. Two independent reviews found bots passing the Viva, first by
length, then by punctuation and register. For per-item diagnostics, run the
cue report (see `cues()` in `guessing.ts`).
- Make lures as long, specific and tempting as the answer. Aim for a ratio
  (answer length ÷ longest lure) of about 0.85–1.1. Sometimes make the answer
  the shortest.
- Don't let nuance give the answer away. Give some lures hedges ("largely",
  "partly", "but"), and make some answers plain assertions. Don't load every
  lure with "only", "never", "always", "entirely" or "proves".
- Keep sentence form parallel across options. If every lure begins "Because…",
  so does the answer.
- Match clause punctuation (commas, semicolons, colons, dashes) across options.
  Let lures speak in the station's own words and in historians' register too:
  the best lure is a plausible misreading of the text just read.
- Every lure stays clearly wrong on a careful reading. Never make a second
  defensible answer.
