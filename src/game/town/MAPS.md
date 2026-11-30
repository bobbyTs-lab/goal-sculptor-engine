# Town maps: the authoring guide

This guide covers building an explorable reconstruction for CHRONICLE's town engine (`src/game/town/`). Read it end to end once. After that, the checklists at the bottom are enough.

A map is one TypeScript file in `src/game/town/maps/` that default-exports a `TownMap` (types in `format.ts`). Maps are discovered automatically through `import.meta.glob('./maps/*.ts')`, so you register nothing. The engine paints every building, prop, character, light, sketch and water surface procedurally from the kit in `kit/`. A map is data only.

```bash
npx vitest run src/game/town        # validates EVERY map: anchors walkable + reachable, kinds known
npx tsc --noEmit -p tsconfig.app.json 2>&1 | grep src/game/town
npx eslint src/game/town
# walk it: start vite (see COMMON.md), then open
#   /src/game/town/dev.html?town=<map-id>[&spawn=<anchor>][&resolved=all][&reduce=1]
# keys: arrows/WASD move · Z interact · R resolve next sketch region · B reduced motion · C bubbles
# in the console: __town.town.__debug.teleport('<anchor>'), __town.resolveAll(), __town.stats
```

Worked examples: `maps/age06-fustat.ts` (night city, river, backdrop, terraces, sketch regions), `maps/archive.ts` (night interior, dais, beams), and `maps/kit-gallery.ts` (one plot per Age kit, at dusk; `?town=kit-gallery`, anchors `kit-<style>`).

---

## 1. Units and projection (read this first)

- **Tiles are 16 px** (`T`). The screen is 480×270 (30×17 tiles).
- **Anchors, props and footprints use tile coordinates.** An anchor `{x, y}` is the *centre* of tile (x, y). Fractions are allowed.
- **Building heights (`h`) are in pixels**: the facade height. One storey is about 26 px (each kit sets `storey`). Characters are about 26 px tall.
- The view is a **three-quarter oblique**: only **south faces** of buildings are visible. Each building is drawn as two parts:
  - the **roof plane**: the footprint (`d` tiles deep), shifted up by `h`;
  - the **facade**: `h` px tall, standing on the footprint's south edge.
- **Occlusion rule.** A building covers the ground up to **`h` px north of its footprint**. A 4-storey house (`h ≈ 104`) hides 6.5 rows behind it. Anything behind a tall building is invisible.
- Depth sorting uses the **ground line**:
  - buildings sort by their footprint's south edge;
  - props sort by their footprint's south edge;
  - people sort by their feet.
  - On ties: floor decals, then objects, then people.

### Composition rules that follow from this

1. **Tall facades go on the north side of open spaces.** Streets, squares and courtyards are seen in front of (south of) facades.
2. **Keep the south side of a space low** (≤ 40 px of facade), or plan for it to read as a rooftop skyline. In Fustat, the market's south side is the roofs of the tall row behind it, and that is intended.
3. **Leave at least `ceil(h/16)` rows clear in front of a building you want visible.** A space is visible for `rows − h_next/16`, where `h_next` is the facade height of the next building row south.
4. **Block hidden strips.** The rows a tall row hides (h/16 rows north of its footprint) cannot be seen. Add them to `collision.block`, leaving N–S lanes open, so nobody walks out of sight. Fustat does this for every row.
5. **N–S lanes are always visible.** They run between building columns and connect E–W spaces.
6. Do the screen arithmetic before you place anything. For a row with footprint top row `r` and facade `h`, its sprite covers rows `r − h/16` to `r + d`.

---

## 2. The TownMap fields

| field | meaning |
|---|---|
| `id` | map id, e.g. `age07-cairo`. Must equal the investigation's `map`. |
| `name` | display name, e.g. `'Cairo, 1348'` |
| `w`, `h` | size in tiles. Typical sizes: 60–80 × 40–55 for towns, 40–50 × 30–40 for interiors. |
| `style` | default kit (`StyleId`, see §6) |
| `time` | `'night' \| 'dusk' \| 'day'`: palette, lit windows, shadows, light strength |
| `interior` | true for indoor maps: warm-dark ambient, no cast shadows, tighter DOF |
| `ground` | `h` strings of `w` characters (legend §3). Build them with `GroundGrid` (§3). |
| `legend` | extra characters → `GroundKind` |
| `terraces` | raised platforms baked into the ground (§5) |
| `stairs` | ramps between levels (§5) |
| `buildings` | `BuildingDef[]` (§4) |
| `props` | `PropDef[]` (§7) |
| `lights` | extra point lights `{x, y, z?, r, color, i?, flicker?}`. Tiles; `z` = height in px. |
| `beams` | light shafts `{x, y, w, len, slant?, color, i?}` (moonlight through high windows) |
| `anchors` | `id → {x, y, wander?}`. Every anchor the investigation lists, plus `spawn` and `archive-door`. `wander` is a tile rect that actors at this anchor stay inside. |
| `collision` | `{block?: Rect[], open?: Rect[]}` in tiles; `open` is applied last |
| `sketch` | `regionId → Rect[]` (tiles): the investigation's `sketchRegions` (§8) |
| `backdrop` | far sky and silhouettes beyond the map's top edge (§9) |
| `atmosphere` | `{particles?, density?, haze?, clouds?}` (§10) |
| `palette` | overrides: `ambient`, `grade`, `gradeAmt`, `lift`, `water: [deep, mid, light]`, `void` |
| `extras` | ambient people and animals (non-interactive) (§11) |
| `seed` | changes every procedural variation in the map |

---

## 3. Ground

```ts
const g = new GroundGrid(W, H, '.');   // fill
g.rows(0, 4, ' ');                     // full-width band
g.rect(12, 10, 30, 4, '#');            // rectangle
g.ragged(22, 3, 'd', 1, 7);            // band with a ragged top edge (worn path)
g.replace(x, y, w, h, '.', 'g');       // swap one kind for another inside a rect
const ground = g.build();
```

| char | kind | walk | notes |
|---|---|---|---|
| ` ` | sky | no | transparent: the backdrop shows through (top rows only) |
| `X` | void | no | interior: outside the building |
| `^` | walltop | no | interior: tops of thick walls, with a moulded rim where they meet floor |
| `~` | water | no | animated ripples, foam at the shore, reflections; depth-shaded automatically |
| `W` | deep | no | darker water |
| `\|` | reeds | no | shallow water with reed stalks |
| `:` | shore | yes | wet mud |
| `m` | mud | yes | |
| `.` | earth | yes | packed earth (Fustat: with potsherds) |
| `s` / `d` | sand / dust | yes | |
| `g` / `y` / `f` | grass / dry grass / field | yes | |
| `r` / `o` / `*` | rock / gravel / snow | yes | |
| `c` / `#` / `b` | cobble / flagstone / brick paving | yes | paved kinds get crisp kerbs |
| `p` / `t` | plaster floor or roof / glazed tile | yes | |
| `w` / `k` / `n` | parquet / carpet / polished stone | yes | interiors |
| `a` | asphalt | yes | 20th century |

Soft kinds blend into each other at tile edges with organic dithering. Paved kinds meet everything with a kerb. Land next to water gets a wet margin. Sherds, pebbles and grass blades are scattered automatically.

---

## 4. Buildings

```ts
{ id?: 'wakala', type: 'house', kit?: 'fustat', x, y, w, d, h, seed?, solid?: true, opts?: { ... } }
```
- `x, y, w, d`: footprint in tiles. Use **d = 2–3** for most houses. A deep `d` makes a big roof plane.
- `h`: facade height in px. Storeys = `round(h / kit.storey)` unless `opts.storeys`.
- `d: 0` is valid: a facade with no roof plane.
- Everything is seeded. Change `seed` to get a different window rhythm, plaster patches and roof clutter.

### Common options (`BuildingOpts`)
| option | effect |
|---|---|
| `door: n \| n[] \| 'none'` | door(s) at tile offsets from the left (default: the middle) |
| `passage: n[]` | open gateway(s) at tile offsets: walkable, drawn as an open arch you walk through |
| `lit: 0–1` | fraction of windows lit at night or dusk (default 0.62 at night, 0.45 at dusk) |
| `storeys` | override the storey count |
| `windows: 'dense' \| 'sparse' \| 'none'` | window spacing |
| `balcony: n[]` | projecting wooden lattice balcony on the top storey at tile offsets |
| `awning: [hex, hex]` | striped cloth awning over the ground floor |
| `lamps: true` | oil lamps on brackets beside each door (lights + flicker) |
| `band: true` | carved inscription band under the parapet (decorative, not legible) |
| `clutter: false` | no roof life (jars, laundry, rooftop rooms, wind catchers, light wells, pergolas) |
| `roof: RoofKind` | override: `flat`, `tile`, `han`, `thatch`, `slate`, `concrete`, `hide`, `none` |
| `gableFront: true` | gable end facing the street (port, industrial) |
| `wall`, `accent` | colour overrides (hex) |
| `elev: px` | draw the building raised (when it stands behind a terrace of that height, §5) |

Building-specific options are listed with each archetype below.

### Archetypes per kit (`type`)
Any kit accepts `house`, the generic facade driven by the kit spec. These have their own painters:

| kit | archetypes and their options |
|---|---|
| palaeo | `shelter` (overhanging rock with a dark mouth and ochre paintings), `tent` (hide tent on poles, lit flap at night), `windbreak` |
| neolithic | `house` (white plaster, no doors, roof hatch with ladder, ochre motifs: stack them side by side), `granary` |
| mesopotamia | `temple` (stepped platform, shrine with a glazed band), `gate` (glazed-brick gate with beast reliefs; `passage`), `wall`, `house` (beam ends, stepped merlons) |
| polis | `temple` (stylobate, columns, painted frieze, pediment), `stoa`, `house` (tile roof, shutters) |
| han | `hall`, `house` (red columns, white walls, bracket sets, grey tile roof), `tower` (multi-storey with intermediate eaves; `storeys`), `gate` |
| fustat | `house`, `wakala` (`portal: offset`, storeroom arcade, lodgings), `synagogue` (`genizaX: offset` for the high storeroom opening, `geniza: false`), `mosque-gate` (projecting portal, `minaret: 0–1` position, `minaretH: px`), `court` (lit loggia of keel arches with a dais), `wall` (`passage`, `crenel`, `lamps`), `shed` (palm-frond lean-to), `minaret` |
| sahel | `mosque` (buttresses with pinnacles, toron, central tower), `granary`, `house` (toron rows, pinnacled parapet) |
| andes | `temple` (fine ashlar, trapezoid niches, thatch), `storehouse` (round qollqa), `house` (polygonal masonry, thatch) |
| port | `house` and `warehouse` (gable front, stone ground floor, timber frame and jetties, shutters; the warehouse has a hoist beam) |
| industrial | `mill` (brick, sash windows, roller door, chimneys with smoke), `house` (brick terrace, slate) |
| civic20 | `civic` (stucco, lit arcade, pilasters, clock tower), `block` (concrete, pilotis, ribbon windows, brise-soleil) |
| archive | `shelves` (`gallery: px`, `ladders: [offsets]`), `wall` / `windows` (`windowsAt`, `sconces`, `frames` offsets; `wall` colour), `doors` (`kind: 'council' \| 'gallery'`), `board` (evidence board), `arch` (`passage` = the opening) |

Lit windows are emissive: they bloom and are not darkened by night. Each one casts a small warm light automatically, and so do lamps, doors left open and rooftop rooms. You rarely need extra `lights`.

---

## 5. Terraces, stairs and elevation

```ts
terraces: [{ x, y, w, d, h: 24, face: 'plaster', top: 'plaster', parapet: true, door: [3] }],
stairs:   [{ x, y, w: 1, d: 2, from: 0, to: 24, dir: 'n', material: 'brick' }],
```
- A terrace raises its tiles by `h` px.
  - The south face is painted with the `face` material (`stone | brick | plaster | wood | rock | mud`).
  - `door` paints doors on that face; plaster faces also get small windows.
  - `parapet` draws a low wall along the top edge.
- Movement may only change elevation by **6 px per step**. So you reach a terrace by **stairs**, and nobody can walk up its face.
- A stair ramps elevation from `from` to `to` in direction `dir` across its rect. It can sit inside a terrace's footprint (a notch cut into the platform), as in Fustat's roof terrace.
- Validation walks the continuous slope, so any stair works if each tile's change stays gentle. 24 px over 2 tiles is fine.
- **Terraces are baked into the ground layer.** Do not let anyone walk directly north of a tall terrace at a lower level (put it against a building or a wall). A low dais (`h ≤ 8`) is fine anywhere.
- A building standing on a terrace's north edge needs `opts.elev` equal to the terrace height, so its facade starts at terrace level. Example: Fustat's house behind the roof terrace.
- Props on terraces are raised automatically. `opts.z` lifts a prop further (candles on a table).

---

## 6. The twelve style kits

> **Verify before you rely on these notes.** Only the Age VI (Fustat) notes were checked with web search during the engine build. The other kits' notes are orientation summaries that guide the art. Before you build an Age map, check the specific forms for your site and date with WebSearch (COMMON.md). Record what you confirmed and what you inferred in a section like §13 for your map, and adjust the kit's `attested` / `inferred` text if you correct it.

| Age | id | kit | default roof · window · door | attested / inferred (summary) |
|---|---|---|---|---|
| 1 | `palaeo` | Palaeolithic rock-shelter camp | hide · none · curtain | **Attested:** Rock-shelter occupation with hearths, hide working and stone-tool debris is attested at many sites (e.g. Abri Pataud, Blombos). **Inferred:** Tent and windbreak forms are generic reconstructions; skins and poles rarely survive. |
| 2 | `neolithic` | Neolithic agglomerated mudbrick settlement | flat · none · none | **Attested:** Çatalhöyük: contiguous mudbrick houses entered through the roof by ladder, white-plastered walls, red ochre paintings (Mellaart; Hodder). **Inferred:** Exact roofline heights, rooftop clutter and wall-painting placement are illustrative. |
| 3 | `mesopotamia` | Mesopotamian mudbrick city | flat · slit · lintel | **Attested:** Mudbrick with niched-and-buttressed temple facades, stepped temple platforms (ziggurats), glazed-brick gate (Ishtar Gate, Neo-Babylonian). **Inferred:** Stepped crenellations on houses and protruding palm-log beam ends are plausible, not specifically attested for one site. |
| 4 | `polis` | Classical stone polis | tile · square · lintel | **Attested:** Ashlar temples with columns and pediments, terracotta roof tiles, stoas; houses of rubble or mudbrick on stone socles with small windows. **Inferred:** Painted accent colours on architecture are attested in traces; specific hues here are illustrative. |
| 5 | `han` | Han timber frame and tiled roofs | han · lattice · han | **Attested:** Han pottery tomb models (mingqi) show timber-framed houses, multi-storey watchtowers, bracket sets and tiled roofs; rammed-earth platforms. **Inferred:** Eave curvature is kept slight: strongly upturned eaves are mostly later. Colours are illustrative. |
| 6 | `fustat` | Medieval Islamic mudbrick city (Fatimid Fustat) | flat · lattice · keel | **Attested:** Multi-storey houses and rooftop gardens (Nasir-i Khusraw, 1047–50); courtyard houses, stairs and drains (Scanlon excavations); keel arches (Fatimid mosques, e.g. al-Azhar porticoes, 1129); the Mosque of ʿAmr; the Ben Ezra synagogue geniza reached by ladder through a high opening; the Nilometer on Roda (861). **Inferred:** Wooden lattice balconies: projecting turned-wood mashrabiya are mostly Mamluk/Ottoman, so the map uses simpler lattice screens (inferred). Wind catchers (malqaf) were used in medieval Egypt but are not confirmed for these houses. Shop awnings, colours and lamp brackets are illustrative. |
| 7 | `sahel` | Sahelian banco architecture | flat · triangle · plank | **Attested:** Banco (mud) building with protruding toron (palm-wood beams) and pinnacled buttresses in Sahelian mosques (Djinguereber, Timbuktu, 14th c.; Djenné tradition). **Inferred:** The present Great Mosque of Djenné dates from 1907; house facades and decoration here are generic Sahelian forms, not one dated site. |
| 8 | `andes` | Andean stone (Inca) | thatch · trapezoid · trapezoid | **Attested:** Fitted polygonal and coursed ashlar masonry, trapezoidal doors, niches and windows, steep thatched roofs (Cusco, Machu Picchu, Ollantaytambo). **Inferred:** Thatch thickness and roof pitch are reconstructed from later practice and surviving gable walls. |
| 9 | `port` | Early modern port (timber and stone) | tile · shutter · plank | **Attested:** Jettied timber-framed houses on stone ground floors, gabled warehouses with hoist beams and quay cranes in 16th–17th-century ports (e.g. Amsterdam, Lisbon, Seville views). **Inferred:** A composite north-European/Atlantic look, not one city. |
| 10 | `industrial` | Industrial brick | slate · sash · panel | **Attested:** Brick terraces with slate roofs and sash windows, multi-storey mills with regular windows and tall chimneys (Manchester, 19th c.). **Inferred:** Soot and colour levels are illustrative. |
| 11 | `civic20` | Twentieth-century concrete and colonial civic | tile · colonial · panel | **Attested:** Colonial civic buildings with arcades, pilasters and clock towers; modernist concrete blocks with ribbon windows, pilotis and brise-soleil (1930s–60s). **Inferred:** A composite; no single city is depicted. |
| 12 | `archive` | Modern archive interior | none · tall · panel | **Attested:** Fictional institution. **Inferred:** Fictional institution. |

The props that suit each kit are listed in `kit/styles.ts` (`props`) and in the `kits` column of §7. The full specs (wall texture and colours, socle, parapet, storey height, awning palettes, beam ends) are in `kit/styles.ts`. Add a palette variant there rather than overriding colours per building.

---

## 7. Props

```ts
{ kind: 'stall', x, y, kit?, seed?, solid?, opts?: { goods: 'spice', awning: ['#a8382c', '#e4d4ac'] } }
```
- `(x, y)` is the tile the prop **stands on**.
- A footprint of `fw × fd` is centred on x (the extra tile goes to the right) and ends at row y. A 3×2 stall at (17, 21) occupies x 16–18, rows 20–21.
- Floor-layer props (rugs, mats, tufts) are baked into the ground. Overhead props (lantern strings, bunting) are drawn above everyone: give them `opts: {x2, y2, z, sag}`.
- Lights listed here are added automatically. At night they become flames that bloom and flicker.
- Generic options: `opts.z` (lift in px), `opts.w` / `opts.d` (rug size).

| kind | footprint | solid | layer | light | anim | notes | kits |
|---|---|---|---|---|---|---|---|
| `lamp-post` | 1×1 | yes | object | yes | flame | oil/gas lamp on a post | * |
| `lamp-bracket` | 1×1 | no | object | yes | flame | oil lamp on an iron bracket; place on the tile just in front of a facade | fustat,mesopotamia,polis,port |
| `torch` | 1×1 | yes | object | yes | flame | torch on a stake | * |
| `brazier` | 1×1 | yes | object | yes | flame | iron brazier with embers | * |
| `hearth` | 1×1 | yes | object | yes | flame | open hearth ringed with stones | palaeo,neolithic |
| `candles` | 1×1 | no | object | yes | flame | cluster of candles (on a table or floor) | archive,fustat,port |
| `candelabra` | 1×1 | yes | object | yes | flame | standing candelabrum | archive,polis |
| `floor-lamp` | 1×1 | yes | object | yes |  | reading lamp with a green shade | archive,civic20 |
| `paper-lantern` | 1×1 | yes | object | yes | flame | red paper lantern on a post | han |
| `gas-lamp` | 1×1 | yes | object | yes |  | cast-iron gas lamp | industrial,port |
| `street-lamp` | 1×1 | yes | object | yes |  | electric street lamp | civic20 |
| `lantern-string` | 1×1 | no | overhead |  |  | string of lanterns across a lane: opts {x2, y2, z} | * |
| `bunting` | 1×1 | no | overhead |  |  | cloth pennants across a lane: opts {x2, y2, z, colors} | * |
| `palm` | 1×1 | yes | object |  | sway | date palm | fustat,mesopotamia,sahel |
| `tree` | 1×1 | yes | object |  | sway | broadleaf tree | * |
| `cypress` | 1×1 | yes | object |  | sway | Mediterranean cypress | polis,port |
| `pine` | 1×1 | yes | object |  | sway | pine | han,palaeo |
| `baobab` | 2×1 | yes | object |  |  | baobab | sahel |
| `shrub` | 1×1 | yes | object |  | sway | shrub | * |
| `reeds` | 1×1 | no | object |  | sway | papyrus / reed clump at a waterline | fustat,mesopotamia,neolithic |
| `tuft` | 1×1 | no | floor |  |  | grass tuft (floor decal) | * |
| `flowers` | 1×1 | no | floor |  |  | flower patch (floor decal) | * |
| `pot-plant` | 1×1 | yes | object |  | sway | potted plant | * |
| `agave` | 1×1 | yes | object |  |  | agave | andes |
| `rock` | 1×1 | yes | object |  |  | rock | * |
| `boulder` | 2×1 | yes | object |  |  | boulder | palaeo,andes |
| `stall` | 3×2 | yes | object | yes |  | market stall: opts {goods: spice|cloth|pots|fruit|books|fish|bread, awning: [hex...], keeper: bool} | * |
| `sacks` | 1×1 | yes | object |  |  | open sacks of goods: opts {colors} | * |
| `jars` | 1×1 | yes | object |  |  | cluster of storage jars | * |
| `bale` | 1×1 | yes | object |  |  | corded bales of cloth/pepper | * |
| `crate` | 1×1 | yes | object |  |  | wooden crates | port,industrial,civic20,archive |
| `barrel` | 1×1 | yes | object |  |  | barrels | port,industrial |
| `basket` | 1×1 | no | object |  |  | basket | * |
| `scales` | 1×1 | yes | object |  |  | merchant balance on a stand | fustat,polis,port |
| `cart` | 2×1 | yes | object |  |  | hand cart | * |
| `bench` | 2×1 | yes | object |  |  | bench | * |
| `rug` | 3×2 | no | floor |  |  | patterned rug (floor): opts {color, w, d} | * |
| `mat` | 2×1 | no | floor |  |  | woven mat (floor) | * |
| `well` | 2×2 | yes | object |  |  | well with wellhead | * |
| `ladder` | 1×1 | no | object |  |  | ladder leaning on a wall: opts {h} | * |
| `scribe-stall` | 2×2 | yes | object |  |  | scribe at a low desk under a cloth shade | fustat |
| `mooring-post` | 1×1 | yes | object |  |  | mooring post | * |
| `boat` | 4×1 | yes | object |  |  | boat on water: opts {rig: lateen|skiff|junk|reed|square, flip} | * |
| `hide-rack` | 2×1 | yes | object |  |  | hides drying on a pole frame | palaeo |
| `bone-pile` | 1×1 | no | object |  |  | bones and antler | palaeo |
| `oven` | 1×1 | yes | object | yes |  | domed clay oven | neolithic,mesopotamia,sahel,fustat |
| `quern` | 1×1 | yes | object |  |  | saddle quern | neolithic,mesopotamia |
| `haystack` | 1×1 | yes | object |  |  | haystack | neolithic,port |
| `amphora` | 1×1 | yes | object |  |  | amphorae in a rack | polis |
| `herm` | 1×1 | yes | object |  |  | herm / statue on plinth | polis |
| `stone-lion` | 1×1 | yes | object |  |  | guardian lion | han |
| `crane` | 2×2 | yes | object |  |  | treadwheel quay crane | port |
| `pump` | 1×1 | yes | object |  |  | cast-iron water pump | industrial |
| `kiosk` | 2×1 | yes | object | yes |  | newspaper kiosk | civic20 |
| `flagpole` | 1×1 | yes | object |  | flag | flagpole: opts {color} | civic20,port |
| `bicycle` | 1×1 | yes | object |  |  | bicycle | civic20,industrial |
| `chimney` | 1×1 | yes | object |  | smoke | tall factory chimney | industrial |
| `bookcase` | 2×1 | yes | object |  |  | free-standing bookcase: opts {h} | archive |
| `desk` | 2×1 | yes | object |  |  | writing desk: opts {mess: tidy|messy|study} | archive,civic20 |
| `chair` | 1×1 | no | object |  |  | chair: opts {dir} | archive,civic20,port |
| `armchair` | 1×1 | yes | object |  |  | leather armchair | archive |
| `atlas-table` | 5×3 | yes | object | yes | globe | the great Atlas table with the glowing globe | archive |
| `lectern` | 1×1 | yes | object |  |  | lectern with an open book | archive |
| `chalkboard` | 2×1 | yes | object |  |  | chalkboard on an easel | archive |
| `perch` | 1×1 | yes | object |  | owl | Minerva's perch with the animated owl: opts {owl:false} for an empty perch | archive |
| `portal` | 3×1 | yes | object | yes | portal | arch of swirling light | archive |
| `book-stack` | 1×1 | yes | object |  |  | stacks of books | archive |
| `map-chest` | 2×1 | yes | object |  |  | plan chest with map drawers | archive |
| `bust` | 1×1 | yes | object |  |  | marble bust on a pedestal | archive,polis |
| `clock` | 1×1 | yes | object |  |  | longcase clock | archive |
| `lab-bench` | 3×1 | yes | object | yes |  | conservation bench: lightbox, microscope, jars | archive |
| `globe` | 1×1 | yes | object |  |  | small globe on a stand | archive |
| `column` | 1×1 | yes | object |  |  | column: opts {h} | archive,polis,fustat |
| `seminar-chairs` | 4×2 | yes | object |  |  | arc of seminar chairs around a low table | archive |
| `reading-table` | 3×1 | yes | object | yes |  | long reading table with green lamps | archive |

Characters (`TownActor.look`) are generated from the content `Look`: every hat and prop kind is supported. An actor whose id is `minerva` (or whose name contains Minerva) renders as the owl.

---

## 8. Sketch regions (the signature mechanic)

```ts
sketch: { quay: [{ x: 12, y: 8, w: 30, h: 6 }], wakala: [{ x: 43, y: 10, w: 20, h: 9 }] }
```
- Region ids must equal the investigation's `sketchRegions`. Validation checks this when you pass `regions`.
- Membership:
  - a **building** belongs to the region containing its footprint centre;
  - a **prop** belongs to the region containing its tile;
  - the **ground** is the region's rects (extended 40 px upward to catch terrace faces).
- Unresolved, the region is redrawn as **sepia ink-and-hatching line art on paper**. It has a torn edge and construction-grid pencil lines. Its lights and emissives are switched off. The drawing is composited unlit, so it reads as paper even at night.
- When `TownSetup.resolved` gains the id, a **diagonal sweep** with a gold front and sparks brings it into colour over 1.9 s. With reduced motion, it is a 0.5 s crossfade instead.
- Keep regions to the place they name: one building or complex plus its forecourt. People inside a sketch region still draw in colour.
- The player's current region is reported through `onRegion` for ambience.

---

## 9. Backdrops (maps with an open top edge)

```ts
backdrop: { horizon: 64, sky: ['#04061a', '#0a1232', '#16204a', '#2a3060'], stars: true,
  moon: { x: 400, y: 46, r: 6 },
  layers: [ { kind: 'pyramids', parallax: 0.12, color: '#1c2248', x: 330, opts: { scale: 0.45 } },
            { kind: 'roda', parallax: 0.45, color: '#10152e', opts: { nilometer: 0.36 } } ] },
```
- Put `' '` (sky) in the top rows, with water or open land below.
- `horizon` is the map y (px) where silhouettes stand: the far edge of the water.
- Silhouettes scroll with `parallax` and are mirrored, rippling, into water below the horizon. Their windows are emissive, and their lamps streak on the water. The moon gets a shimmering column.
- Layer kinds:
  - `pyramids` (`opts.scale`);
  - `roda` (an island with palms, low buildings and the Nilometer pavilion; `opts.nilometer` = x fraction);
  - `hills`, `mountains`, `city` (skyline with lit windows), `trees`.
- The camera rises toward the horizon as the player nears the top of the map, so the far bank stays in view.
- Interiors and enclosed maps leave `backdrop` out. The void colour shows instead.

---

## 10. Light, time and atmosphere

- `time` picks a palette (`kit/pal.ts`):
  - **night**: deep blue ambient, lit windows, a warm light carried by the player;
  - **dusk**: warm low sun, long shadows to the east, some windows lit;
  - **day**: neutral, short shadows, no window light.
- Interiors at night use a warm-dark ambient.
- The frame is lit in this order:
  1. ambient multiply;
  2. additive lights (flicker per light), with a ground pool under raised lamps;
  3. emissive pass and bloom;
  4. light shafts;
  5. colour grade (shadow lift + soft-light tint);
  6. particles;
  7. tilt-shift depth of field in the top and bottom bands;
  8. vignette.
- `atmosphere.particles`:
  - `motes` (lamplit dust);
  - `embers` (rise from fires automatically);
  - `fireflies` (gather near palms, trees and reeds);
  - `dust`, `rain`, `snow`;
  - `duststorm` (streaks and an ochre haze);
  - chimneys emit smoke on their own.
- `density` scales particle counts. `clouds: true` adds slow cloud shadows. `haze: '#hex'` adds distance haze at the top of the screen.
- Reduced motion turns off camera drift, flicker, sway and heavy particles. Water stills and sweeps crossfade. Footstep audio still fires.

---

## 11. People and animals

- **Actors** come from the investigation (`TownSetup.actors`). They stand at their anchor and wander within `wander` tiles, or within the anchor's `wander` rect. They stop and face the player when the player is near. Actors with `bubble` show "…".
- **Extras** are decorative and non-interactive. Use few human extras (players will try to talk to them), and more animals:

```ts
extras: [{ kind: 'cat', x, y, wander: 3 }, { kind: 'pigeon', x, y, wander: 1 }, { kind: 'camel', x, y, dir: 'left' }]
```

Kinds: `person` (needs `look`), `cat`, `dog`, `pigeon`, `donkey`, `goat`, `camel` (kneeling). Small animals scatter from the player.

---

## 12. Engine contract notes (for integrators)

- `createTown(cb)` returns the `TownEngine` from `types.ts`, with its own 480×270 canvas. Scale it with `image-rendering: pixelated`.
- `setup(s)`:
  - on a new map: compiles it (about 0.1 s for the Archive, 0.5–0.7 s for Fustat; once per session, then cached; call the exported `compiled(id)` during a transition to preload) and places the player at `s.spawn ?? 'spawn'`;
  - on the same map: refreshes actors, spots and resolved regions, and keeps the player where they are.
- Spots must name map anchors. Spots marked `fresh` glint.
- The prompt reads `Z  Talk to <name>` for actors, or the spot's label. `onNear(label)` fires when it changes.
- Confirm calls `onInteract({kind:'npc', id} | {kind:'anchor', id})`.
- `onStep(surface)` fires on each footstep:
  - `sand` (earth, sand, dust), `stone`, `wood`, `carpet`, `tile`, `grass`, `mud`, `water`, `gravel`, `snow`;
  - on stairs, `stone` (or `wood` when the stair's material is wood).
- `onRegion(id | null)` fires when the player crosses a sketch-region boundary.
- Dev and QA only, not part of the contract: `engine.__debug.teleport(anchor)`, `moveTo(x, y)`, `info()`. `dev.ts` exports `mountTownDev(container, mapId)`.

---

## 13. Fustat c. 1140: attested and inferred

Attested (sources consulted through web search during the build; verify before citing in content):
- Multi-storey houses and rooftop gardens: described by Nasir-i Khusraw, who visited Egypt 1047–50.
- Courtyard houses, stairs and drains: Scanlon's excavations at Fustat, 1964–80.
- The **keel arch** is characteristic of Fatimid architecture (e.g. al-Azhar's porticoes, refurbished 1129).
- The Mosque of ʿAmr had corner minarets in the Fatimid period and served as a place of justice. Its Fatimid-era appearance is not well documented, so the gate and minaret forms are inferred.
- The **Ben Ezra synagogue geniza** was a storeroom reached by ladder through a high opening. The opening is commonly placed in the end wall of the women's gallery (accounts vary). Showing it on the exterior wall, reached from the courtyard, is a **game simplification**.
- The **Nilometer on Roda** dates from 861. Its present conical dome is a 20th-century reconstruction (the earlier dome was lost around the French occupation), so the domed pavilion silhouette is **inferred**.
- The pyramids of Giza stand on the west bank, beyond the river from Fustat: geographically plausible.
- The lateen rig reached the Nile from the Mediterranean, with evidence from the Byzantine era. Lateen-rigged river boats in 1140 are **plausible**; rig details for Fatimid-period river craft are not confirmed.

Inferred (illustrative, not attested for this place and date):
- **Projecting wooden lattice balconies.** The turned-wood *mashrabiya* seen in Cairo today is mostly Mamluk and Ottoman; its earliest evidence "in its current form" is often dated to 12th-century Abbasid Baghdad. The map therefore uses simpler lattice screens and small wooden balconies.
- **Wind catchers (malqaf).** They were used in medieval Egypt but are not confirmed for these houses.
- Awning stripes, shop arrangement, lamp brackets, street lamps on posts, the well in the square, the plaster colours and the camel in the yard.
- The pseudo-Kufic bands are decorative and not legible text.
- The court is drawn as a generic loggia with a dais. The investigation treats it as the Jewish court (bet din). Its architecture is not attested.
- The layout is a composition, not a plan of Fustat. North on the map is west in reality: the river runs along the top.

---

## 14. Checklists

**Before you start**
- [ ] Read the investigation's `anchors`, `sketchRegions` and `artDirection`.
- [ ] Pick the kit and the time of day.
- [ ] Sketch the bands on paper:
  - backdrop and water (if any);
  - the first open space;
  - each building row with its `h`;
  - the next space;
  - the hidden strips.

**Layout**
- [ ] Tall facades are on the north side of spaces; south sides are low.
- [ ] There are ≥ `h/16` rows of clearance in front of each facade you want seen.
- [ ] Hidden strips are in `collision.block`, with N–S lanes left open.
- [ ] Every investigation anchor exists, plus `spawn` and `archive-door`. Anchors stand in visible spots, not behind roofs.
- [ ] Sketch regions use the investigation's ids and cover just their place.

**Richness (avoid cheap)**
- [ ] No bare ground stretch larger than about 6×4 tiles: add props, rugs, a worn path (`ragged`), sherds or mats.
- [ ] Heights, widths and seeds vary; at least one landmark breaks the roofline.
- [ ] Night: a light source every 6–8 tiles along walkways (lamps, braziers, lit stalls).
- [ ] Some balconies, awnings and lamps on facades; roof clutter on (it is the default).
- [ ] Animals or ambient extras; at least one overhead string (lanterns or bunting) in a busy space.

**Ship**
- [ ] `npx vitest run src/game/town` passes. It validates anchors (walkable and reachable from spawn), kinds and regions.
- [ ] tsc and eslint are clean for `src/game/town`.
- [ ] Screenshots of spawn, every anchor and a resolved sweep, all checked with `dev.html`.
- [ ] Performance budget:
  - ≤ about 160 objects and ≤ about 350 lights per map;
  - `__town.stats` shows average CPU per frame well under 16 ms.
