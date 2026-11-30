# CHRONICLE v4: the historical atlas and the knowledge graph

Two overlays built for the v4 Archive. Both are registered through
`src/game/ui/registry.ts`:

| Overlay id | Props | Code |
|---|---|---|
| `atlas` | `focusAge?: number`, `feature?: string`, `question?: string`, `view?: string` | `src/game/atlas/` |
| `knowledge` | `focus?: string`, `from?: 'atlas'`, `reveal?: boolean` (QA preview of every node) | `src/game/knowledge/` |

Open one with `game.openOverlay({ kind: 'module', id: 'atlas', props: { focusAge: 6 } })`.

## The atlas

### What it shows

An equirectangular world map, drawn in pixels on parchment, for **17
periods** from about 300,000 BP to today. Each period belongs to one of the
twelve Ages (`src/game/atlas/periods.ts`). A period has a **snapshot year**
(polities shown are those alive then) and a **window** (routes, migrations,
diffusion and voyages shown are those active during it; cities shown are those
alive during it).

Nine toggleable layers, 291 features in all:

| Layer | Count | Drawn as |
|---|---|---|
| Polities and regions | 141 | soft dithered fields with an uncertainty halo; language regions dotted, religious worlds lined |
| Cities | 41 | squares sized by population; a dotted ring when the range is wide; hollow when no estimate is defensible |
| Trade routes | 22 | dashed (land), dotted (sea), blue (river) |
| Migrations | 16 | broad red arrows, forced and free |
| Diffusion | 23 | violet arrows with a letter badge (T technology, R religion, C crop, D disease, I idea, W writing) |
| Farming origins | 12 | wheat-ear markers, bright when the origin falls in the period |
| Voyages and journeys | 13 | red dashed tracks |
| Infrastructure | 13 | roads with ticks, crenellated walls, double-line canals, dotted cables |
| Ice, sea and climate | 10 | drawn into the base map: ice sheets, exposed shelves, the green Sahara |

The base map changes with the period: sea level (exposed Beringia, Sundaland,
Sahul, Doggerland and a dry Persian Gulf in glacial periods), ice sheets at the
Last Glacial Maximum and c. 11,000 BP, a green Sahara with a larger Lake Chad in
the African Humid Period, and a colour tint per period.

### Rules the data follows

- **No crisp borders.** Polities are a centre, a radius, a few optional lobes
  and an uncertainty halo. There is no polygon field and no code path that
  strokes a region's edge. The validator fails any feature with a border,
  polygon or outline field, and any polity whose halo is too thin.
- **Dates on everything.** Every feature has `from`, `to` and a display `when`.
- **Sources on everything.** Every feature cites keys in the shared
  bibliography (`src/game/atlas/bib.ts`); each city estimate cites its own.
- **Uncertainty is visible.** Features whose status is `disputed`,
  `uncertain` or `minority` are hatched on the map, flagged in the list, and
  explained in the detail card. Low-confidence lines carry a `?`.
- **Names are labelled.** `naming` is `period` (used at the time), `later`
  ("the region later called…") or `scholarly` (a modern label such as
  "Harappan", "Byzantine" or "Beringia"). The map marks the last two with `*`;
  the detail card explains them. Cities change name over time (Constantinople
  and Istanbul, Edo and Tokyo, Mexico-Tenochtitlan and Mexico City).
- **Population figures are ranges.** Before censuses they are deliberately
  wide envelopes of published estimates, not counts. Where no figure is
  defensible (Anyang, Athens, Pataliputra, Tikal, Jenné-jeno, Vijayanagara,
  Timbuktu, Karakorum), the city says so and why.

### Questions

Eight set questions arrange the atlas (periods, layers, highlights, view) and
read it with the player, each with a caution against the trap it invites:
which societies urbanised at the same time; how routes changed between 1000
and 1500; how technologies moved; political versus cultural and linguistic
regions; whether farming spread or arose; who was connected to whom c. 1300;
how people reached every continent; what 1492 changed.

### Using it

- Drag to pan, wheel or `+`/`−` to zoom, arrow keys to pan the focused map.
- `[` and `]` step through periods; the slider groups periods by Age.
- **Compare**: pick a second period to show both, stacked, over the same
  view; `F` flips between them.
- The **feature list** beside the map is the accessible route through the
  data: search (accent-insensitive), filter by region or by disputed status;
  arrow keys move through the list. Selecting a feature opens a detail card
  with names, dates, status, estimates, sources, links to knowledge-graph nodes
  and the other periods it appears in.

## The knowledge graph

**222 nodes** across the twelve Ages: 172 hand-authored (people, events,
institutions, technologies, ideas, economic systems, religious traditions,
regions, movements and cultures) and 50 derived from the v3 Classic Archive
(its 24 debates, with their scholars as citations, and 26 primary sources).
**366 typed edges**: intellectual 117, thematic 109, geographical 51,
chronological 49 and causal 40, of which 27 are marked contested.

Every edge has a one-line justification and a strength from 1 to 3. **Causal
edges must cite sources**, say whether the causation is contested, and carry a
caution when it is. The interface repeats: *links are not all causes*; only
orange arrows claim causation, and dashed ones are contested.

### Unlocking

Progress is stored with `getExt(save, 'knowledge', …)`. Three Age I nodes are
unlocked from the start. Exports from `src/game/knowledge/index.ts`:

| Export | Purpose |
|---|---|
| `syncKnowledge(game, persist?)` | Unlocks everything earned so far: codex entries, completed stations, completed Ages, and investigations in `ext.investigations` (finished investigations, plus mapped item ids). Both overlays call it on open. |
| `unlockForAge(game, ageNum)` | Unlocks every node of an Age. |
| `unlockIds(game, ids)` | Unlocks specific nodes. |
| `nodesForStation(id)`, `nodesForCodex(id)` | The v3 station and codex mappings (`STATION_NODES`, `CODEX_NODES`). |
| `unlockForInvestigation(game, qid, knownIds)` | Investigation unlocking. |
| `registerInvestigationLinks(map)` | Lets the integrator add investigation or item ids → node ids. All twelve current investigations are already mapped in `INVESTIGATION_NODES`. |

Connections deepen as more nodes unlock: each discovered node shows `+N`
hidden connections, its card names the Ages where they lead, and in focus mode
undiscovered neighbours appear as silhouettes.

### Using it

A canvas graph laid out by Age from left (deep past) to right (present), with
pixel icons whose shape as well as colour gives the node type. Pan, zoom,
click; arrow keys move between connected nodes; **Focus** shows one or two
steps around the selected node. The side panel has the node card, a list view
grouped by Age (with counts of undiscovered nodes) and filters by node and link
type.

## Sources and verification

- **Where facts come from.** Most statements reuse facts from the v3 codex,
  evidence cards and debates, which were verified for the Classic Archive.
  The rest come from standard works listed in `bib.ts`: atlases and
  compilations (Barraclough's *Times Atlas of World History*, 1978; Chandler,
  1987; Modelski, 2003; McEvedy and Jones, 1978; the Barrington, Schwartzberg,
  Ajayi and Crowder, Tan Qixiang and Brice atlases; Reba, Reitsma and Seto,
  2016), regional standard works, and the UN's *World Urbanization Prospects*
  (2018 revision) for present-day cities.
- **Checked by web search in this build.** Rome (Storey's c. 450,000 against
  the conventional million), Tang Chang'an (c. 800,000–1,000,000 within the
  walls), Tenochtitlan (most estimates above 150,000–200,000, with one survey
  at about 212,500 and a minority below 100,000), Cahokia (mostly
  10,000–20,000; Milner lower), Great Zimbabwe (a traditional 18,000–20,000;
  Chirikure and colleagues, 2017, no more than 10,000), Greater Angkor (Klassen
  and colleagues, 2021: 700,000–900,000), and Uruk (Modelski: about 80,000 by
  c. 2800 BCE).
- **Not individually checked.** The shared search budget ran out part-way
  through the build. Ranges attributed to Chandler and Modelski were not
  checked table by table. They are written as envelopes and hedged ("estimates
  vary"), but they should be checked against the books. Every bibliography
  entry is a real work cited with its first-publication year; the entries not
  re-checked online in this build are standard works.
- **Geography is approximate.** Coastlines are coarse polygons, adapted from
  the globe in `src/game/world/globe.ts` and roughened with noise. Ice-sheet and
  shelf outlines are schematic, after Clark et al. (2009), Hughes et al. (2016)
  and Lambeck et al. (2014). The Mega-Chad outline is indicative. Lines for
  routes and voyages show connections, not surveyed tracks.
- **Polity extents are rough by design.** Radii say "about here, about this
  big". Halos widen where frontiers are poorly known (the Shang, the
  Denisovans, Russian Siberia, Portuguese Angola). Colonial claims are
  distinguished from effective control in the detail cards.

## Validator

Run `npx vitest run src/game/atlas src/game/knowledge`. It checks the following:

- Every feature has a unique id, a valid date range, at least one period in
  which it appears, real bibliography keys, a valid region and status, and a
  canvas-safe name.
- No feature has a border, polygon or outline field, and every polity has a
  real halo.
- Path geometry is sound.
- City estimates are ranges with sources, or carry a no-estimate reason.
- Disputed features explain why.
- There are 15–18 ordered periods covering all twelve Ages.
- Questions reference real periods, features, sources and nodes.
- The graph has 150 or more nodes, every node type, and at least 8 nodes per
  Age. Every node has a source. Codex and station ids exist in the v3 Ages.
- Edges reference existing nodes and are justified. Causal edges cite sources
  and declare `contested`, with a caution when contested.
- No node is an orphan.
- Every investigation in `src/game/investigation/content/` is mapped.
- Unlocking behaves as specified.

## Adding data

1. Add the citation to `bib.ts` only after checking the author, title and
   first-publication year.
2. Add the feature to the right file in `src/game/atlas/data/`, with
   `status`, a `dispute` note when it is contested, and `nodes` links.
3. For the graph, add a node in `src/game/knowledge/nodes.ts` and at least one
   justified edge in `edges.ts`. A causal edge needs `sources`, `contested`
   and, if contested, a `caution`.
4. Run the validator.
