# CHRONICLE: the Library

The Library is the Archive's reading room. It catalogues every source,
reading and scholar in the game, teaches searching by provenance, keeps the
player's notes, runs the Research Campaign, and collects reports of suspected
inaccuracies. Code lives in `src/game/library/`.

## Overlays

Importing `src/game/library/index.ts` registers four overlays. Open one with
`game.openOverlay({ kind: 'module', id, props })`.

| id | What it is | props |
| --- | --- | --- |
| `library` | The reading room: catalogue, reference shelves, catalogue lessons, notebook, reports | `tab?` (`catalogue`, `shelves`, `lessons`, `notebook`, `reports`), `record?` (a catalogue id), `query?` |
| `notebook` | The notebook on its own | `record?`, or `attach?: { kind: 'record' \| 'age' \| 'investigation', ref }` |
| `research` | The Research Campaign (practice mode always open) | `practice?` |
| `report` | Report a suspected inaccuracy | `ref?` or `record?` (catalogue id), `claim?` (`c-…`), `source?` (`s-…`), `station?` (`d6-…`), `evidence?` (`e6-…`) |

Every overlay also accepts `back: { id, props }` and returns there when closed.

### Integration

- Add `import './library';` to `src/game/modules.ts`.
- The Archive hub's `library` anchor should open `{ kind: 'module', id: 'library' }`.
- Investigation screens can link a document or claim to the Library or to a
  report, for example
  `{ kind: 'module', id: 'report', props: { claim: 'c-pepper-survival' } }` or
  `{ kind: 'module', id: 'library', props: { record: 'isrc:s-pepper-geniza' } }`.
- The Maps shelf shows "Open the Atlas" whenever `getOverlay('atlas')` is
  registered.

## The catalogue

`buildCatalogue(AGES, INVESTIGATIONS)` (`catalogue.ts`) builds one record per
item, from the content and nothing else:

| Record | Id | From |
| --- | --- | --- |
| Primary source | `src:<station>` | v3 source stations |
| Investigation document, classified by `classifySource()` as one of: **Primary source** (made at the time, or an object from it), **Scholarship (secondary)** (modern studies, including laboratory measurements), **Composite teaching document** (written for the game, modelled on real records) or **In-game fiction** (the Canon drafts and tallies of the Archive's world) | `isrc:<source>` | investigation sources and held-out transfer documents |
| Evidence card | `ev:<card>` | v3 Casebook cards |
| Scholarly work | `work:<surname>\|<year>\|<title words>` | Age readings, Gate and seminar scholars, investigation seminar scholars, claim citations |
| Historian | `sch:<name>` | Gate, seminar and investigation-seminar scholars |
| Codex and Toolkit | `cx:<id>`, `tk:<age>` | codex entries and each Age's skill lesson |
| Claim | `claim:<id>` | investigation claim registers |
| Case file | `case:<investigation>` | each investigation's premise |

Works are deduplicated by lead author's surname, year and the first words of
the title, so Clarkson and colleagues' 2017 *Nature* paper, which is both a
seminar position and a reading, is one record with two appearances. A work
cited by several claims is one record linked to each claim.

**Visibility.** Classic Archive records are open shelves. Investigation
documents appear once the player has found them (the investigations module's
`ext.investigations[id].known`), or when the case is finished. Held-out
transfer documents stay closed until the transfer task is done or the case is
finished. The Library reads that slice and never writes to it.

### Facets

Kind of record, Age, region, subject, document type, administrative function,
creator, repository, collection, alternative terms, and a date range that can
filter by **period concerned** or **date made**.

- **Repository and collection** are assigned only where the content attests
  them. `metadata.ts` gives each, for the 24 v3 sources, with an `attest`
  phrase that the test checks against the source's own provenance,
  translation or origin. For investigation documents, a repository is
  recognised only from known names in the document's own provenance.
- **Subjects** come from keyword rules over a record's own text; **regions**
  from a gazetteer of places the content names. Both are finding aids, not
  claims.
- **Dates** are parsed from the content's own date phrases (`dates.ts`): BCE,
  BP and "years ago" (counted from 1950), centuries and millennia, decades,
  regnal years (ignored) and AH years (ignored).

### Alternative terminology

`synonyms.ts` holds 70 groups: spellings and romanisations (geniza/genizah,
khipu/quipu, Kongzi/Confucius, Qin/Ch'in), old and new names
(Fustat/Old Cairo, Mbanza Kongo/São Salvador, Ceylon/Sri Lanka), outsiders'
names (Mexica/Aztec, Ghana/Wagadu), rival names for events (Sepoy
Mutiny/Indian Rebellion/War of Independence of 1857) and dating vocabulary
(BP, BCE/BC). Each group carries a note saying why the names differ. Search
expands any term to its group; the search slip says what else it searched,
and the player can switch alternatives off to see what a literal search
misses. Diacritics, ʿayn and case are ignored throughout.

## Catalogue lessons

Seven short lessons (`guides.ts`) send the player into the catalogue with a
task. The slip stays pinned while they search; opening a plausible wrong
record gives targeted feedback.

1. Records live with their creator.
2. Collection names can mislead (al-Bakrī in the *Corpus of Early Arabic
   Sources for West African History*, who lived in al-Andalus).
3. Names change: search the alternatives.
4. A date can mean three things.
5. Being named is not having a voice (Lady Hao and the Shang diviners).
6. Survival shapes the shelf.
7. The translator is a creator too.

The v3 lesson from the Age X archive search is kept as a test: no lesson's
answer may appear in the target record's collection name or in the task, and
no task names the record it asks for.

## Reference shelves

- **Primary-source collections**: sources grouped by attested published
  collection (Monumenta Missionaria Africana, The Statutes of the Realm,
  the Florentine Codex…), or by Age where none is named.
- **Chronologies**: one per Age, from every dated source, card and timeline
  event the player can see.
- **Historiographical essays**: one per Age, assembled from the Gate's and the
  seminar's own briefings and syntheses, with the historians in order of
  publication and the core readings.
- **Method guides**: sourcing, corroboration, quantitative caution, oral
  history (ethics and evidence) and archive provenance. Each has steps, a
  worked example linked to catalogue records, pitfalls and further reading.
- **Maps of the Ages**: the game's own pixel globe turned to each Age's focus;
  a link to the Atlas when it is registered.
- **Lives of the historians**: 100-plus short lives built only from what the
  catalogue records (debates, works, positions). They add no birth dates or
  other facts the content does not hold.
- **Recommended reading**: the Ages' reading lists by level, and the method
  guides' readings.
- **Glossary**: 193 terms. A term marked "from the Archive" occurs in the
  game's verified content (the test checks this) and its definition restates
  that content. Other terms name their reference: the Society of American
  Archivists' *Dictionary of Archives Terminology*, the Oral History
  Association's *Principles and Best Practices*, or a work on the shelves.
- **Alternative names**: the synonyms table, readable as a book.

## Notebook

Notes attach to any catalogue record, Age or investigation, take tags and
cite catalogue items. They are searchable by text and tag. Export as
Markdown, plain text, or a BibTeX-like bibliography (`.bib`) of the items the
notes cite. Every bibliography entry is a catalogue record, keyed by its
catalogue id; nothing can be cited that the catalogue does not hold.

## Research Campaign

Open after Age XII (`ageDone.present`, or a passed Viva); **practice mode is
always open**, with separate saved state. Ten steps:

1. Choose one of 13 fields (ancient state formation … social movements). Each
   field names the Gate and seminar debates whose positions become its
   competing explanations, and catalogue subjects that seed suggestions.
2. Ask a question, with a transparent checker: specific (place and time,
   narrow enough), answerable (not counterfactual, not a bare value
   judgement, open rather than yes-or-no, catalogue evidence exists) and
   significant (says why it matters, engages a debate, asks why or how).
3. Choose at least three sources, two of them primary, with reasons.
4. Assess at least two works of scholarship: supports, challenges or frames.
5. Build a bibliography: classify each entry primary, secondary or not a real
   source (composites and in-game fiction), then check; the step explains each
   answer and does not move on until every entry is filed correctly.
   Composites and fiction never count towards "two primary sources".
6. Weigh the field's competing explanations against named evidence.
7. Pin every card to a mini board: supports, complicates, context.
8. Write a provisional thesis (reason, qualification, scope) and state a
   certainty level.
9. Answer structured criticism from the Archive's scholars, generated from the
   dossier itself (one kind of record, no counter-evidence, overclaiming, a
   rival position, a long time span, reliance on paraphrase or composites).
   Each answer is a reasoning move with a written response and optional
   citation; offline feedback judges it.
10. The dossier: preview, export as Markdown or standalone HTML, add to the
    portfolio.

**AI feedback** appears only where the `sample` capability exists
(`src/game/ui/ai.ts`). It is labelled "AI feedback · Claude · not a
historian's review", its prompt lists the only catalogue items it may name,
and a post-check flags any quoted title not in the catalogue as unverified.

**Portfolio.** Exported as Markdown or standalone HTML: completed Ages with
Gate grades and written arguments, completed investigations with their
reports (from `InvestigationController.report()`, `seminarReport()` and
`transferReport()` over `ext.investigations`), research dossiers, completed
catalogue lessons, and the number of reports filed. It says plainly that it
is not an academic qualification.

## Reporting inaccuracies

Any record or claim can be reported from its catalogue card, or by opening
the `report` overlay with a content id. A report records the passage in
question, what seems wrong, a suggested correction, the reporter's evidence
and a severity. Reports stay on the device (`ext.library.reports`) and export
as JSON for the maintainers. The pane says that historian review is pending.

## Saved state

`getExt(save, 'library', initLibrary)` holds notes, reports, lesson progress,
recently opened records, the campaign and practice states, and dossiers.

## Accuracy

- The catalogue quotes only what the content quotes, under the content's
  stated translation, and labels paraphrases, descriptions and composites.
- Metadata (repositories, collections, evidence creators) is asserted only
  where the content's own text attests it; tests enforce this.
- The method guides cite works on the shelves or works verified for this
  module by web search: Wineburg (1991), Hudson (2000), Gutman (1975), Fogel
  and Engerman (1974), Thompson (1978), Portelli (1991), Frisch (1990),
  Vansina (1985), the OHA's *Principles and Best Practices* (2009, revised
  2018), Muller, Feith and Fruin (1898; English 1940), Trouillot (1995) and
  Stoler (2009).
- The synonyms' notes are kept to what is well established; a few were
  shortened where they could not be verified.
- Historian review has not happened.

## Tests

`npx vitest run src/game/library`:

- the catalogue builds from all content (and a fixture investigation) with no
  duplicate ids, and merges repeated works;
- no record lacks a creator or date where the content has them;
- repositories, collections and evidence creators are attested in the content;
- dates parse correctly;
- synonym search works (quipu → khipu, genizah → geniza, Old Cairo → Fustat,
  Mauryan → Maurya), ignores diacritics, and never loses results to a phrase;
- facets filter and count correctly;
- the notebook, dossier and portfolio export valid Markdown (structure,
  escaping) and HTML (parsed as XHTML), and the bibliography holds only
  catalogue items;
- the glossary has at least 150 terms, every content-based term occurs in the
  content, and every link resolves;
- research fields, the question and thesis checkers, criticisms and step
  gating behave; visibility hides undiscovered documents;
- catalogue lessons point at real records and never give the answer away.
