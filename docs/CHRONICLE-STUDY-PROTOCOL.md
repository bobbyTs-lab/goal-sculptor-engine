# CHRONICLE: a protocol for a future study of learning

**Status: a protocol only.** No study has been run, and no results exist.
Nothing in the game or in this repository should be read as evidence that
CHRONICLE improves learning until a study like this one has been done and
reported. The in-game instruments described here record what players do.
They do not, on their own, show that the game teaches.

This document is for a research team planning a first evaluation. It
describes:

- the design;
- the measures and the parallel forms;
- how to separate familiarity with the interface from learning;
- ethics and consent;
- the analysis plan.

It also says how to use the instrumentation already built into the game
(`src/game/learning/`).

## 1. Questions

1. **Learning.** Does playing CHRONICLE v4 improve historical thinking
   (sourcing, corroboration, causal reasoning, chronology, comparison and
   calibrated judgement) more than an active comparison with the same
   content and time?
2. **Retention.** Is the gain still there one week later, and optionally
   four weeks later?
3. **Transfer.** Does it carry over to documents and topics the player has
   never met?
4. **Calibration.** Do players' stated certainties come to match their
   accuracy more closely?
5. **Validity of the in-game model.** Do the mastery estimates and tiers
   predict performance on an external test? If they do not, the Ledger is
   describing the interface rather than the learner.

## 2. Design

A randomised controlled trial with a pretest, an immediate posttest and a
delayed posttest.

| Arm | What participants do | Why it is there |
|---|---|---|
| A. CHRONICLE | Play v4 (Archive hub, investigations, recollections, checks). | The intervention. |
| B. Active comparison | Work through the same historical content as a document-based packet: the same sources, the same questions and the same elaborated feedback, in a plain web page, for the same time. | Separates the game from its content. A passive control would flatter any intervention. |
| C. Interface control (recommended) | Use CHRONICLE's task widgets (ordering, classifying, certainty, typed recall) on neutral, non-historical content for the same time, then read a short neutral text. | Separates familiarity with the interface from learning (see section 5). |

**Schedule.** Several short sessions beat one long one: the v3 evidence
base (Clark, Tanner-Smith and Killingsworth 2016) found larger effects
with multiple sessions. Suggested schedule:

| When | What | Format |
|---|---|---|
| Day 0 | Consent, neutral warm-up, pretest | Outside the game |
| Days 1–10 | Four sessions of 30–40 minutes | Arm activity |
| Day 11 | Immediate posttest | Outside the game |
| Day 18 | Delayed posttest | Outside the game |
| Day 39 (optional) | Second delayed posttest | Outside the game |

**Forms.** Pretest, posttest and delayed posttest use forms A, B and C,
counterbalanced by a Latin square, so that form difficulty is orthogonal
to time and to arm. The game already assigns each player one of three
orders (`FORM_ORDERS` in `evaluation/study.ts`).

**Pre-registration.** Register the hypotheses, primary outcome, analysis
model, exclusions and sample size before recruiting.

## 3. Participants and sample size

- **Population.** Choose one and say so. For example: first-year
  undergraduates, or students aged 16–18 in history classes.
- **Exclusions.** State them before recruiting. For example: previous play
  of CHRONICLE, or a degree in history.
- **Recruitment.** Use a channel that does not depend on enthusiasm for
  games, for example whole classes or a participant pool. Report the
  uptake rate.

**Sample size.** Detecting d = 0.4 between two arms, with 80% power and a
two-sided α of 0.05, needs about 98 participants per arm. A pretest that
correlates with the posttest at about r = 0.5, used as a covariate,
reduces this by a factor of about 1 − r² to about 74 per arm. Allowing
for about 20% attrition, recruit **about 90 per arm**. Choose the
smallest effect of interest (for example d = 0.2) at pre-registration,
and report against it.

## 4. Measures

### Primary outcome: the historical-thinking test (outside the game)

Administer it in the same neutral format for every arm: a plain web form
or paper, never the game's interface. Each of forms A, B and C contains:

- **Unfamiliar evidence (constructed response).** A document or object
  the participant has not seen, with the question "What can this
  establish, and what can it not?" Scoring: a 0–3 rubric covering what
  the evidence shows, a specific limit, what would corroborate it, and
  certainty matched to the evidence.
- **Corroboration and sourcing judgements**, each with a stated certainty.
- **Causal classification**: structural, contingent, trigger or red
  herring.
- **Chronology ordering**, across periods.
- **Comparative reasoning.** Classify each statement as comparing,
  connecting, or measuring one society by another's yardstick.
- **A short writing sample**, scored blind by two raters.

**The primary-outcome items must be held out of the game.** The
in-game bank reuses v3 content that players meet in play. Its sources,
cards and questions would give arm A a practice advantage. Commission a
held-out pool for the external test:

- new documents and statements, at the same level and covering the same
  constructs;
- reviewed by a historian;
- checked against the guessing guard (`src/game/content/guessing.ts`)
  wherever an item is multiple choice.

### Secondary outcomes

- **In-game checks.** The post-chapter and delayed retention checks are
  logged per item, with correctness, stated certainty, response time and
  whether the item's source was met in play (`seen`). They are available
  for arm A only, so analyse them within arm.
- **Calibration**, computed on the external test's certainty-tagged items:
  - the Brier score (Brier 1950);
  - bias (mean confidence minus accuracy);
  - the Murphy (1973) reliability and resolution components.
- **Writing samples**, rated blind against the rubric by two raters.
- **Mastery-model estimates.** The per-cell knowledge-tracing estimates
  (Corbett and Anderson 1994) and the tier, from the anonymised export.
- **Engagement and enjoyment.** Use a brief validated scale chosen at
  pre-registration. Report it, but do not treat it as learning.
- **Fidelity.** Record time played, chapters finished, and the number of
  recollections accepted and declined.

### Interface familiarity

All arms do a short **interface skill task** at pretest and posttest. It
uses the game's widgets on neutral content: ordering numbers, classifying
colours, and typing then self-checking a word. Record its time and errors.
See section 5.

## 5. Separating interface familiarity from learning

A player who scores better on in-game tasks may simply have learned the
widgets. Five safeguards keep this apart from learning history:

1. **The primary outcome is measured outside the game**, in a neutral
   format identical for all arms.
2. **Everyone has a neutral warm-up before the pretest.** This uses the
   same widgets on non-historical content, so first-contact learning of
   the interface is not counted as a gain.
3. **Arm C** gets the same exposure to the interface with no history in
   it. The test of learning is A versus C on the history items. Neutral
   interface skill should rise in both A and C.
4. **The interface skill task is a covariate.** If adjusting for it
   removes arm A's advantage, the "gain" was interface fluency.
5. **Transfer items are in new formats.** For example, a paper
   constructed response with no widget equivalent. A real gain should
   carry across formats; an interface gain should not.

Within the game, the log's `seen` flag separates items met in play
(practised) from items not met (unpractised). Report gains on the two
sets separately.

## 6. Parallel forms

**How the in-game forms are built.** See `src/game/learning/evaluation/items.ts`.

- **Grouping.** Within each group (Age × item type), items are sorted by
  a hash of their id and dealt to forms A, B and C in turn. The forms
  therefore match in size, Age and type; the tests check that per-Age
  counts differ by at most one item.
- **v3 pools.**
  - Single-answer multiple-choice questions, already guessing-guarded.
  - Archive cards, used for typed recall with a self-check.
  - Myth-or-history claims and causal factors, used for classification.
  - Evidence cards, used for unfamiliar-evidence and writing tasks.
- **New items.** There are nine chronology orderings and three
  comparative-reasoning classifications. Every statement in them restates
  an Archive or evidence card, cited by id, so no new historical claim
  enters the game.
- **No new multiple choice.** On each form, every test-wise bot in
  `guessing.ts` scores 36% or less (the ceiling v3 applies), against
  chance of about 26%. The worst bot at the time of writing scored 31% on
  form A, 29% on B and 32% on C.

**Before the main study:**

1. **Pilot the forms** with 30–50 people who are not in the main sample,
   to estimate each item's difficulty and discrimination. Drop or revise
   items that are too easy, too hard or negatively discriminating.
2. **Check that the forms are equivalent.** Compare form means and
   variances. If they differ, the counterbalancing still protects the
   comparison between arms. Also report linearly equated scores as a
   sensitivity analysis.
3. **Reliability.**
   - Report internal consistency per form (McDonald's ω or Cronbach's α).
     Aim for 0.7 or more on the primary outcome.
   - For constructed responses, report inter-rater agreement (weighted κ
     or ICC), with raters blind to arm and time.
   - Resolve disagreements by discussion and record them.

**Item exposure.** The game never repeats an evaluation item across its
own sittings (`taken` in the study state). The starting check shows no
answers for ordering, judgement and classification. Self-checked tasks
must show a model answer, so those items are spent once they are used.

## 7. Ethics and consent

- **Approval.** Obtain approval from the relevant research-ethics
  committee or IRB before recruiting.
- **Informed consent.**
  - Give a plain-language information sheet: what participants will do,
    for how long, what is recorded, who sees it, and how long it is kept.
  - Taking part is voluntary. Participants may withdraw at any time
    without penalty, and their data can be deleted until the anonymised
    dataset is locked.
- **Minors.** Get parental consent and the child's own assent. In
  schools, participation must never affect marks, and an alternative
  activity must be offered.
- **No deception.** Tell participants that the game's tiers are
  descriptions of work shown in the game, not qualifications. The game
  says this wherever tiers appear.
- **Difficult content.** Some chapters deal with atrocity (for example,
  Age XI). Give a content note at consent and allow participants to skip
  it.
- **Data minimisation, as built into the game:**
  - in-game logging is off by default, opt-in, and local to the device;
  - the export holds a random participant id, times as days since
    enrolment (no calendar dates), item results and a model snapshot;
  - free text (writing samples, typed answers) is exported only with a
    separate opt-in;
  - participants export the file themselves and choose whether to share
    it;
  - withdrawal in the game deletes the log.
- **Linking records.** If the researchers need to link the export to a
  consent form, keep the participant id and identity key separately and
  securely, and destroy the key when linkage is complete.
- **Writing samples** can identify their authors. Screen them before any
  open-data release.
- **Debriefing.** Explain the study's purpose. Offer the comparison and
  control arms access to CHRONICLE afterwards.
- **Honest reporting.** Report every pre-registered outcome, including
  null and negative results. Never present estimated or simulated
  results as measured.

## 8. Analysis plan

### Primary analysis

- **Model.** A linear mixed model on the external test score:

  > score ~ arm × time + pretest + form + (1 | participant)

  Here time is immediate or delayed. The primary contrast is A versus B
  at the immediate posttest.
- **Item-level analysis.** A mixed-effects logistic regression with
  crossed random effects for participants and items. This absorbs
  differences in item and form difficulty.
- **Effect sizes.** Report Hedges' g with 95% confidence intervals.
- **Population.** Analyse by intention to treat.

### Secondary analyses

All are pre-specified. Correct them with Holm's procedure, or label them
exploratory.

- **Retention:** the arm × time interaction (immediate versus delayed).
- **Transfer:** the same model on the unfamiliar-evidence and new-format
  items only.
- **Calibration:** change in the Brier score and in bias. Model with
  item-level squared error to keep power.
- **Writing:** rubric scores, averaged across the two raters.
- **Interface:** the A versus C contrast, with the interface skill task as
  a covariate (section 5).
- **Model validity:**
  - the correlation of each player's in-game estimates and tier with the
    external posttest;
  - the predictive accuracy (AUC) of the knowledge-tracing estimate for
    the next in-game response;
  - whether "secure" cells are in fact answered correctly on held-out
    items.

### Missing data and exclusions

- Mixed models under missing at random, with a sensitivity analysis
  (for example, multiple imputation, or pattern-mixture with plausible
  departures).
- Report attrition by arm.
- Pre-specify exclusions. For example, median response time under two
  seconds on more than half the items, or completing less than half the
  intervention.

### Exploratory

- Dose–response (time played against gain).
- Whether recollections offered at natural pauses predict retention
  beyond time played.

## 9. Using the in-game instrumentation

**Where it lives:** `src/game/learning/evaluation/`.

**Participant steps.** Open the Reader's Ledger, choose **Study and data**,
then **Export my log**. This produces `chronicle-study-<pid>.json` with
schema `chronicle-study/1`. Its fields:

| Field | Contents |
|---|---|
| `pid`, `counterbalance`, `forms` | Random id and the Latin-square order. |
| `consent` | Version, choices, and the day consent was given. |
| `diagnostic`, `checks` | Each sitting's form, day and totals. |
| `events[]` | One row per task or piece of evidence: `t` (days since enrolment), `phase` (`diagnostic`, `post`, `delayed`, `recollection`, `play`), `item`, `form`, `kind`, `age`, `discipline`, `level`, `ok`, `confidence`, `rt` (ms), `seen`, `self` (self-assessed against a model answer), `transfer`, `rubric`, `skipped`, and `text` only with the writing opt-in. |
| `snapshot` | The mastery cells (estimate, attempts, distinct successful situations, Ages), the tier, and calibration totals. |

**What the in-game data cannot do:**

- It cannot replace the external test.
- Arm B and arm C have no equivalent log.
- Self-assessed recall (`self: true`) is weaker evidence than an
  objectively scored item. Analyse the two separately.

## 10. Known limitations

- **In-game checks reuse practised material.** v3 questions and cards are
  met in play, so in-game checks partly measure retention of practised
  material. The `seen` flag makes this visible; it does not remove it.
- **The knowledge-tracing parameters are hand-set** (guess, slip, prior
  and learning rate per task type). Fit them to pilot data before using
  the estimates as outcomes.
- **The tiers are design judgements.** Their requirements are explicit
  and demonstrated across contexts, but they have not been validated
  against any external standard.
- **The starting check is short.** It is useful as a baseline for the
  Ledger, but it is too short and context-bound to serve as a research
  pretest. Use the external test for that.

## References

- Brier, G. W. (1950). Verification of forecasts expressed in terms of
  probability. *Monthly Weather Review*.
- Clark, D. B., Tanner-Smith, E. E., & Killingsworth, S. S. (2016).
  Digital games, design, and learning: a systematic review and
  meta-analysis. *Review of Educational Research*.
  doi:10.3102/0034654315582065.
- Corbett, A. T., & Anderson, J. R. (1994). Knowledge tracing: modeling
  the acquisition of procedural knowledge. *User Modeling and
  User-Adapted Interaction*.
- Murphy, A. H. (1973). A new vector partition of the probability score.
  *Journal of Applied Meteorology*.
- For the testing, spacing and interleaving evidence behind the game's
  retrieval design, see the references in `docs/CHRONICLE.md`.
