# CHRONICLE v4 laboratories

Three playable laboratories behind the Archive's reading room, plus a hub:

| Overlay id | What                                              | Props                                                         |
| ---------- | ------------------------------------------------- | ------------------------------------------------------------- |
| `labs`     | The hub: every lab, with "For this chapter" first | `age?: number`                                                |
| `lab-dig`  | An excavation season                              | `site: 'shelter' \| 'tell' \| 'zimbabwe'`                     |
| `lab-sim`  | A simulation                                      | `model: 'grain' \| 'plague' \| 'industrial'`                  |
| `lab-data` | A dataset investigation                           | `dataset: 'divergence' \| 'medieval' \| 'wrecks' \| 'prices'` |

Code: `src/game/labs/`. Tests: `npx vitest run src/game/labs`.

## Integration

1. Add `import './labs';` to `src/game/modules.ts` (integration-owned). Importing
   `src/game/labs/index.ts` registers the four overlays and loads `ui/labs.css`.
2. Open the hub: `game.openOverlay({ kind: 'module', id: 'labs', props: { age } })`.
3. Surface labs in a chapter: `labsForAge(n)` returns
   `{ kind, id, title, blurb, overlay }[]`; open one with `game.openOverlay(entry.overlay)`.
4. Learning events: `onLabEvent(fn)` returns an unsubscribe function. Event types:
   `open`, `judgement` (with `ok` and a v3 `SkillId`), `calibration` (certainty against an
   evidence-weighted band), `prediction`, `writing` (free text), `context-loss`
   (`mis-dig` or `looted`), `stage`, `complete` (score 0–1).
5. Saves: `getExt(save, 'labs', …)` holds `{ v: 1, dig, sim, data }`, one slice per site,
   model and dataset (`progress.ts`). Every change calls `game.persist()`.

Chapter mapping (`ages` on each item): shelter I; tell II–III; Great Zimbabwe VII–VIII;
grain V; plague VII; industrialisation IX–X; divergence IX–X; medieval GDP VII;
shipwrecks V; prices IX.

## Labels, and what is real

Every item carries an on-screen label, enforced by the validator:

- **Teaching reconstruction**: the three dig sites. Units, contexts, finds, lab numbers,
  faunal, pollen and phytolith counts are invented. Periods, find types, methods,
  chronologies and the histories of the sites are real and cited.
- **Simplified model**: the three simulations. All numbers are illustrative indices.
- **Real data**: two subsets of the Maddison Project Database 2020 (CC BY 4.0).
- **Simulated data**: the shipwreck catalogue and the prices-and-wages town.

Real calibration curves (IntCal20 and SHCal20, CC BY 4.0) power radiocarbon calibration.
The looted objects in the shelter and the tell are composite; the Zimbabwe birds are a real
case, given with press sources.

## 1. The dig (`lab-dig`)

A season has ten stages; each unlocks the next.

1. **Brief.** Dr Hana Sato's three rules: the trowel deletes; dig the latest first; no find
   means anything without its context.
2. **Survey.** Buy survey layers with days: surface collection (free), topography and
   geophysics. Read hints at five candidate places and open two units beside the fixed
   Unit A. Good and poor choices are built in: a canal spoil bank with the richest
   scatter, a roof-fall block, a clearance spoil heap. Unopened units later make some
   questions impossible to judge.
3. **Excavate.** Each unit shows a pixel section; contexts in the ground are hatched,
   and their boundaries are hidden until exposed. The plan list shows what is exposed.
   - _Order matters._ A cut does not hide the layer it cuts, so a pit fill and the layer
     around it show at once. Dig the earlier one first and the later one is **lost
     without record**: its finds are bagged with the wrong context and its relations
     cannot enter the matrix (`dig/session.ts`).
   - _Record sheet_ for every context: colour (Munsell-style chips), texture by feel
     test, compaction, inclusions, interpretation, and its relations to contexts
     already dug (lay over / cut / filled / abutted). Dr Sato checks it field by field.
   - _Conservation decisions_ (one per site), with extra days, gains, losses and
     consequences: lift the calcite crust over a painted mark, sample it, or leave it;
     dismantle an Early Dynastic wall, sound beside it, or stop; take down part of a
     Great Zimbabwe wall, dig beside it with a conservator, or stop and consult. Choices
     preserve contexts, block deeper ones and remove samples.
   - The season has a day budget, so not everything can be dug.
4. **Harris matrix.** Built from the player's relations, drawn latest-on-top with
   redundant links removed (`reduce`). Cycles are flagged as impossible. Scored against
   the true matrix by implied order relations, so redundant or differently routed links
   are not penalised (`compareMatrix`).
5. **Finds.** Classify material, type (site type series with spans), function, and
   whether each find is in place, residual or intrusive. Then pick each context's
   **terminus post quem**, setting intrusive finds aside. Each site has one residual and
   one intrusive trap; the validator checks the intrusive find really would move the TPQ.
6. **Dating.** Radiocarbon is calibrated against the real curve. The player reads the
   95.4% range off a calibration plot (curve band, measurement, calendar distribution,
   68.3% and 95.4% brackets), then says whether each result dates the deposit, gives a
   maximum age (old wood, a pot's firing, a floor below) or a minimum age (a crust above,
   a contaminated date). Luminescence and U-series ages are shown in calendar years.
   At Great Zimbabwe the player must first choose the southern-hemisphere curve.
7. **Analysis.** Environmental panels (pollen, phytoliths, animal bone; composite
   data, labelled) with statements to judge as supported, contradicted or undecidable;
   a reconstruction (refit a flint core; mend a bevel-rim bowl and a graphite-burnished
   bowl, then read the rim diameter off a rim chart and its EVE); a spatial comparison
   across opened units, with "same as" equivalences between trenches.
8. **Looted find.** An unprovenanced object goes through every tool. A two-column table
   shows what an excavated find told us against what the looted one can say.
9. **Write-up.** Competing interpretations, each given a calibrated certainty
   (0–100% with words), scored against evidence-weighted bands; a short write-up with a
   rough self-check (names a context, gives a date, says what would change your mind,
   admits a limit).
10. **Report.** Scores for record sheets, matrix, finds, dating, calibration and context
    kept intact; every survey verdict and conservation consequence.

### Sites

**The Vézère Shelter (Upper Palaeolithic).** Modelled on Abri Pataud-type sequences.
Topsoil, roof-fall, a Gravettian occupation with a hearth, sterile roof-fall, a burrow,
an Aurignacian occupation, basal sand; at the back wall a calcite crust sealing the upper
deposits and a red mark, over an older calcite floor. Dates: AMS on cut-marked bone
(event), an old unfiltered date that is too young (minimum), TL on burnt flint, OSL on
roof-fall, U-series on the crust (minimum for the mark) and on the floor (maximum).
Interpretation: who made the mark? A minimum age cannot decide between Gravettian,
Aurignacian or earlier makers; the Neanderthal-art claims are flagged as disputed.
Sources: Douka et al. 2020; Higham et al. 2011; Pike et al. 2012; Hoffmann et al. 2018;
White et al. 2020; Aitken 1998; Nelson et al. 2015; Harris 1979.

**Canal Mound (Mesopotamian tell).** Surface wash, mudbrick collapse, an Old Babylonian
floor with a school tablet, an Old Babylonian rubbish pit cutting the floors, an Early
Dynastic plano-convex wall and floor, an Uruk dump of bevel-rim bowls, an Ubaid level.
Units on the slope (flood silt for OSL), at a kiln found by magnetometry, on a dredging
spoil bank, and in looters' pits. Dates include charred barley (event) against a roof
beam (old wood, maximum). Interpretation: what were bevel-rim bowls for (rations, bread
moulds, offerings)? Sources: Postgate 1992; Rosen 1986; Delougaz 1933; Goulder 2010;
Stone 2008; Jacobsen and Adams 1958 (disputed, not tested).

**Great Zimbabwe: the Hill.** A surviving pocket against a wall. Topsoil, early-clearance
backfill and its cut (modern destruction as a context), a daga floor, daga collapse, a
dry-stone wall, a midden against it with celadon (the TPQ), Period III occupation with
Gumanye-type pottery under the foundation. Other units: a second pocket, a terrace
outside the walls, the clearance spoil heap, and the valley near the car park.
Radiocarbon uses SHCal20; an old structural timber is inverted (maximum); a TL date on a
sherd is a maximum for its midden; a late grass fire gives a minimum that calibrates to
several ranges. Chronology follows **Chirikure et al. 2013**: wall-building probably from
the late twelfth or early thirteenth century, peaking in the fourteenth and fifteenth,
occupation into the sixteenth and probably seventeenth; overlap with Mapungubwe and a
polycentric model (marked disputed). The valley settlement's late date follows Chirikure
et al. 2017. Interpretation options include the colonial foreign-builder claim, with a
0–1% band and the reason it persisted. The birds' removal (Posselt 1889, Bent 1891) and
returns (1981; a lower part from Germany in 2003) are from press sources; counts differ
between accounts.

## 2. Simulations (`lab-sim`)

Every model shows four cards that must stay apart: **What occurred** (stylised facts,
each with a status and citations, plus real data where available), **The model**
(its rules in words), **Counterfactuals** (flagged live whenever a lever is moved away
from a preset), and **Assumptions** (what it takes on trust). A scorecard tests the
current run against each stylised fact: consistent, inconsistent, or "the model cannot
say". The page says, repeatedly, that consistency is not proof.

Each has a guided investigation: question, prediction (judged by actually running the
model on each option), run, comparison with history, and reflection on limits.

**Industrialisation** (`sim/industrial.ts`, 1700–1850 in five-year steps). One industry
chooses the cheaper of a hand and a machine technique. Machine cost =
(wage × labour + delivered fuel × energy + capital × (interest + risk premium +
depreciation)) ÷ efficiency. Adoption spreads with the cost advantage, faster with secure
institutions and big markets, plus a trickle of experimenters. Efficiency improves by
learning by doing (more with adoption and market size) and a knowledge spillover. Raw
materials grow dearer as output presses on a land ceiling that colonial trade and coal
raise. Presets encode Allen (high wages, cheap coal), Mokyr (Industrial Enlightenment)
and Pomeranz (coal and colonies), each with Britain, Low Countries and Yangzi variants.
All three fit all four stylised facts: the lesson is equifinality. The record shows MPD
GDP per head for Britain, the Netherlands and China, 1700–1850. The assumptions name the
coerced and enslaved labour behind colonial cotton and sugar, which no slider shows.

**Grain and bread prices** (`sim/grain.ts`, 24 months). A harvest shortfall; holders
spread stocks to the next harvest and hold back when they sense rising prices; price
clears an inelastic demand (elasticity 0.5); merchants import next month if price beats
normal price plus carriage; tax in kind leaves the city or fills a state granary; the
granary rule is none, ever-normal (buy cheap, sell dear in proportion) or distribution
outside the market (annona style); money moves the price level slowly. Presets: an
inland town without stores; Rome with the annona; a Han ever-normal granary. Facts:
inelastic prices and costly land transport (Erdkamp 2005); frequent shortages, rare
famine (Garnsey 1988); Roman distributions from 123 BC, free from 58 BC, about 200,000
recipients under Augustus (ancient figures; estimates vary); Geng Shouchang's
ever-normal granaries under Emperor Xuan (Han shu 24, trans. Swann 1950); the Qing system
(Will and Wong 1991).

**Plague, demography and wages** (`sim/plague.ts`, 1300–1500). Population falls by the
first-wave mortality in 1348 and by later outbreaks at a chosen interval, recovering
between them. Market wage = (N₀/N)^α with α = 0.5 × crowding. Labour laws pull the wage
toward the pre-plague level with an enforcement that decays (τ = 20 years); lords capture
a share of the remaining gain. Presets: **Vance's** demography-only model (it cannot
produce the east–west divergence, which the Age VII story beat needs), England with
eroding labour laws, and **Brenner's** same-shock-different-power regions. Record: MPD
England GDP per head, 1290–1500, indexed to 1340–47. Facts: mortality estimates (Campbell
2016, marked uncertain), urban real wages up to doubling (Pamuk 2007), the Ordinance and
Statute of Labourers (Statutes of the Realm, vol. 1), the Brenner divergence (Brenner
1976; Aston and Philpin 1985), MPD figures, and the Middle East (Pamuk and Shatzmiller
2014).

## 3. Quantitative history (`lab-data`)

Each dataset has controls, a pixel chart with a data table, provenance and licence, and
an investigation: question, prediction (revealed later), explore and judge steps whose
statements are classified true / false / cannot tell, and a written reflection.

- **When did the rich get richer?** (real). MPD 2020 GDP per head, 1000–1913, for
  Britain (England to 1700), the Netherlands (Holland to 1807), Italy (Centre-North to
  1871), China, India and Japan; total GDP at benchmark years. Lessons: missing data
  (join across gaps on and off), changing definitions (marked breaks; Holland's 1800–1820
  "fall"), an assumed uncertainty band and what survives it, unit of comparison
  (Pomeranz against Broadberry, Guan and Li).
- **Richer for the dead?** (real). Annual MPD GDP per head 1290–1500 for England,
  Holland, Centre-North Italy, Sweden and France. Lessons: noise and moving averages,
  endpoint sensitivity (1316 is a low year), per-head arithmetic, correlation against
  causation, same shock and different outcomes.
- **Counting wrecks** (simulated). A program draws sinkings from a hidden curve, then
  filters by cargo visibility, regional search effort and dating precision. Lessons:
  date-assignment sensitivity, biased filters, discovery bias, corroboration by an
  independent proxy (Greenland lead, McConnell et al. 2018), and, uniquely, the hidden
  truth revealed.
- **Pennies and bread** (simulated). A town's builders' wages and basket prices,
  1500–1650, with a debasement. Lessons: nominal against real, base years, whose basket,
  money measured in silver, and why a price series cannot settle Hamilton against
  Goldstone.

The Maddison subset was extracted from the CSV of MPD 2020 in Our World in Data's
`owid-datasets` repository; values are rounded to whole dollars and nothing is
interpolated (`data/mpd.ts`, generated). IntCal20 and SHCal20 come from the curve files
distributed with the `rintcal` R package, subsampled (`calib/curves.ts`, generated).

## Tests

`src/game/labs/labs.test.ts` (37 tests):

- **Validator** (`validate.ts`): labels on every item; at least four citations per site,
  three per model and two per dataset, with plausible years; every claim and fact cites
  a known key; stratigraphy has no cycles; finds, types and functions resolve; intrusive
  finds really move the TPQ; event dates respect superposition within their errors;
  each site has event, minimum and maximum samples; composite labels on environmental
  data; each env panel has an undecidable statement; models state all four things and
  warn that fit is not proof; predictions are judged by the model; real data has a
  licence and provenance; simulated data says so; each dataset has a "cannot tell" item.
- **Calibration**: probabilities sum to 1; nested ranges; known SHCal20 case; monotonic
  in age and error; no year 0.
- **Stratigraphy and session**: closure, reduction, cycles; the burrow trap; ordered
  digging loses nothing; dilemma preservation blocks deeper contexts; perfect sheets.
- **Model maths**: industrial adoption bounded; higher wages never delay take-off;
  dearer fuel never speeds it; innovation never lowers adoption; equifinality.
  Grain: worse harvests and costlier transport never lower average prices; granaries
  lower prices; hoarding raises the peak; money moves nominal not real prices.
  Plague: mortality raises and coercion lowers wages; laws and lords never lift wages
  above the market wage; shares bounded; Vance's preset fails and Brenner's passes the
  divergence fact.
- **Datasets**: spot values from MPD; helpers; wreck counts conserved; every control
  setting computes finite plots.

`src/game/css-collisions.test.ts` passes: every class in `ui/labs.css` is prefixed
`cx-lab-`; overrides of shared classes are scoped under `.cx-lab`.

## Accessibility

Every action is a real button, select, slider or textarea, operable by keyboard; charts
have aria summaries and a data table; series differ by marker shape and dash as well as
colour; bars use patterns; status words accompany every colour (✓ right / ✗ check);
certainty sliders announce words with numbers; map pins are labelled buttons.

## Assumptions and limits (honest list)

- All three dig sites are composites. Find-type spans are broad teaching spans, labelled
  as such in the type series.
- The calibration is a single-date calibration with a uniform prior and a subsampled
  curve; no reservoir offsets, no Bayesian sequence modelling (the lab says so).
- Model parameters are tuned so that presets behave like the interpretations they
  illustrate; they are not estimated.
- Some claims were verified only through abstracts and secondary summaries (the web
  search budget ran out during the build; Scite was used for the rest). Items I could
  not verify were left out, for example a specific rebuttal of the salinisation thesis
  and Huffman and Vogel's 1991 chronology, which is described only through Chirikure
  et al.'s characterisation.
- The write-up check is a rough heuristic, labelled "not a grade". The integrator could
  send `writing` events to the Claude examiner.
- Not yet done: human playtesting and historian review.
