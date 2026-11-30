# CHRONICLE audio: the score, the soundscapes and the sound effects

Everything you hear in CHRONICLE is synthesised in the browser with the Web
Audio API. There are no recordings or sample files. Plucked strings, bells,
drums and footsteps are computed in JavaScript as sample buffers when the game
first needs them; sustained instruments are oscillators with custom
waveforms. This page records the musical language, the reasoning behind each
timbral choice, the adaptive system, the ambiences, how it is verified, and
how to integrate it.

**The score does not reconstruct historical music.** Each Age's palette is
*inspired by* instruments associated with a place and period, stylised and
played in a shared harmonic language. Where we name a historical instrument,
it is to say where an idea came from, not to claim we reproduce how it was
played.

## Contents

1. [Code map and API](#code-map-and-api)
2. [The musical language](#the-musical-language)
3. [Motifs](#motifs)
4. [Palettes by Age](#palettes-by-age)
5. [Adaptive arrangement: moods](#adaptive-arrangement-moods)
6. [Stings](#stings)
7. [Soundscapes](#soundscapes)
8. [Footsteps and UI sounds](#footsteps-and-ui-sounds)
9. [Mixing, volume, mute and performance](#mixing-volume-mute-and-performance)
10. [Verification](#verification)
11. [Integration](#integration)
12. [Limits and unfinished work](#limits-and-unfinished-work)

## Code map and API

| File | Role |
|---|---|
| `src/game/engine/audio.ts` | The host: AudioContext, volume buses (music, sound effects, ambience), shared hall reverb, compressor and limiter, UI sounds, footsteps. Keeps the v3 API. |
| `src/game/engine/music/index.ts` | `music`, the adaptive score (the same object as `audio.music`). |
| `src/game/engine/music/theory.ts` | Pure: degrees to pitches, motif transforms, diatonic chords, voice leading. |
| `src/game/engine/music/motifs.ts` | Pure: the motif library and cadences. |
| `src/game/engine/music/palettes.ts` | Pure: key, mode, tempo, progressions and instruments for each Age, the Archive and the Viva. |
| `src/game/engine/music/moods.ts` | Pure: what each mood plays (stems, gains, colour, cadence, crossfade length). |
| `src/game/engine/music/patterns.ts` | Pure: turns a bar's harmony and the motifs into notes for each stem style. |
| `src/game/engine/music/conductor.ts` | Pure: sections, bars, mood transitions, crossfades. |
| `src/game/engine/music/stings.ts` | Pure: the stings, voiced in whatever key is sounding. |
| `src/game/engine/music/dsp.ts` | Pure: buffer synthesis (Karplus–Strong, modal synthesis, additive piano, drums, footsteps, noise, impulse responses). |
| `src/game/engine/music/voices.ts` | Web Audio: the synthesised instruments and the buffer cache. |
| `src/game/engine/music/engine.ts` | Web Audio: renders the conductor's bars, owns stems, beds, ducking and the polyphony budget. |
| `src/game/engine/soundscape.ts` | `soundscape`: ambiences, acoustic spaces and point emitters. |
| `src/game/engine/music/qa.ts` | Dev only: offline renders, signal metrics and WAV export for verification. |

```ts
import { audio } from './engine/audio';
import { music } from './engine/music';
import { soundscape } from './engine/soundscape';

// v3 API, unchanged
audio.ensure(); audio.setVolumes(music, sfx); audio.toggleMute(); audio.play(spec, seed); audio.stop(); audio.sfx('select');

// v4
audio.setVolumes(music, sfx, ambience);  // ambience optional; without it, ambience follows music
audio.setAmbienceVolume(v); audio.setMuted(b);
audio.footstep('cobble', { gain: 0.6, pan: 0 });
audio.sfx('link');                       // new UI names listed below
music.setMood('investigate', { age: 6, intensity: 0.5 });
music.setMood('breakthrough');           // sting, then explore
music.sting('discovery');                // see Stings
music.setExpertise(2);                   // 0 new reader … 4 doctor
music.setIntensity(0.8); music.stop();
soundscape.set('port', { intensity: 0.6, night: true });
soundscape.update({ intensity: 0.3 });   // same place, new options
soundscape.place([{ id: 'f1', type: 'fountain', x: 12, y: 8 }]);
soundscape.listen(playerX, playerY);     // positional emphasis
soundscape.stop();
```

`audio.play(spec, seed)` still works for the Classic Archive: a v3 scene's
music spec is recognised and played as mood `explore` in that Age's palette
(or mood `archive` for the Archive map, seed 999). Any other spec falls back
to the original v3 generator.

`age` accepts an Age number (1–12), an Age id (`'crossroads'`), a v3 scene id
(`'desert-night'`), a Roman numeral (`'VI'`), `'fustat'` or `'archive'`.

## The musical language

The Archive's music is **modal, open and suspended**. It is built to sound
like inquiry: it rarely closes, and when it does, it means something.

**Harmony.**

- Chords are built *diatonically in each Age's mode* by aiming for intervals
  (a third, a fifth, a ninth) and snapping each to the nearest scale tone. A
  "triad" is therefore minor in Dorian, major in Lydian, and quartal in a
  pentatonic Age. Every Age speaks the same grammar in its own scale.
- The house sonority is the **open "Archive chord"**: root, fifth and ninth,
  with the third added only in fuller statements (`add9`, `six9`).
- **Suspensions are the sound of thinking.** Investigation and the evidence
  board use `sus2`, `sus4` and quartal chords; a held counter-line ties a note
  over each chord change and resolves it a step down late.
- **Cadences are plagal (IV–I) or modal (♭VII–I).** Phrase endings in
  investigation and on the board use the *Uncertainty cadence* (below), which
  resolves only partly.
- **The perfect cadence is withheld.** No dominant seventh with a raised
  leading note resolves to the tonic anywhere in the score except the
  Viva-pass sting, where it arrives with a major third (a Picardy third in the
  Viva's minor key). The first full resolution in the game is the player's
  doctorate.
- **Lydian light for discovery.** The Discovery sting raises the fourth for a
  moment, a brightening rather than an arrival.

**Voicing.** Pads are voiced between about G3 and F5 with minimal voice
leading (each new chord is the rotation and octave that moves least from the
last one), with a penalty for muddy close intervals in the low register. The
bass takes chord roots, a pedal, a walking line or an ostinato depending on
the mood. Leads sit in each palette's own range.

**Orchestration.** Every Age shares the same layers (stems):

| Stem | Typical voices | Job |
|---|---|---|
| pad | strings, choir, hummed voice, glass, analogue pad, drone | harmony; wide stereo |
| bass | bowed bass, plucked bass, cello, analogue bass, drone | roots, pedals, ostinati |
| pulse | the Age's plucked or struck voice (lute, lyre, zither, bronze bells, slit drum, guitar, piano, analogue arpeggio) | motion |
| lead | the Age's melodic voice (flutes, reeds, bowed fiddle, theremin, analogue lead) | motifs |
| counter | flute, piano, cello, gong-chime | expertise motif, replies, canons, suspensions |
| perc | the Age's kit | rhythm |
| texture | bells, glass, celesta | sparkle and shimmer |

Synthesis per family:

- *Strings, cello, choir, drones*: two detuned oscillators with custom
  harmonic spectra, a filter and vibrato written as a detune curve (no extra
  nodes).
- *Woodwinds* (flutes, ney-like, ocarina-like, panpipe-like, reeds): custom
  spectra plus band-passed breath noise; reeds through a fixed formant band;
  the paired reed (aulos-like) beats two pipes against each other.
- *Plucked* (lute, harp, lyre, zither, qanun-like, guitar, harpsichord-like,
  pizzicato, bass): Karplus–Strong strings with pluck position, brightness,
  body resonance and an optional buzz. Slides on the zither, the bowed fiddle,
  the ney and the theremin are pitch glides.
- *Struck* (piano, bells, celesta, glockenspiel, bronze bells, gongs,
  lithophone, marimba, slit drum, timpani): modal synthesis (sums of decaying
  partials with measured-style ratios and beating pairs); the piano is
  additive with inharmonic partials, two-stage decay and a hammer thump.
- *Percussion*: circular-membrane modes with a pitch drop and skin noise
  (frame drum strokes in the centre and at the rim, hand drums, a large
  drum), noise grains (shakers, rattles, jingles, brushes) and short modal
  clicks (stones, clock, woodblock, anvil).
- *Analogue colours*: band-limited saws through resonant low-pass envelopes.

## Motifs

Motifs are cells of scale degrees (0 = tonic) and durations in eighth notes,
so they can be realised in any mode and transformed. Transforms in
`theory.ts`: transpose (diatonic), invert, retrograde, augment, diminish,
fragment, sequence, displace, fit, and ornament (passing tones, turns,
anticipations, which keep the skeleton and the length).

| Motif | Degrees (durations) | Meaning and use |
|---|---|---|
| **Discovery** | 1 5 6 (1 1 2) | A question: up a fifth, then a step that does not come home. Leads in explore (bars 5–6 of each phrase), fragments in investigate, the Discovery sting, and the `discover` UI sound. |
| **The Archive** | 5 4 3 1 2 (2 1 1 2 4) | Descends to the tonic and steps past it to the second: the institution's theme never closes, like the Unfinished Atlas. Archive and title moods; the bells echo its head in bar 6; Archive sting. |
| **Intellectual Breakthrough** | 1 5 6 8 (1 1 1 3) | Discovery answered: the same opening carried on to the octave, harmonised ♭VI–♭VII–I with the third present. The breakthrough sting, then the first phrase of explore broadens it. |
| **Historical Uncertainty** | 1 4 2 (2 2 4), over sus4 → open fifth with added second | The bass resolves to the tonic but the top voice settles on the second and there is no third. Ends every investigate and board phrase; the uncertainty and viva-fail stings. |
| **Each Age** | see palettes | 3–6 notes built on the mode's characteristic interval (the Phrygian ♭2, Lydian ♯4, the augmented second of a Hijaz-like mode, pentatonic leaps...). Stated, sequenced, inverted, retrograded and augmented through each A–A′–B–A″ phrase cycle. |
| **Expertise** | tier 0: 1 3 → tier 4: ornamented, answered by its inversion, sequenced, closing on the octave | Grows with the player's tier (`music.setExpertise`): more notes, rhythmic values and ornaments, then an inverted answer. Heard in the counter-line at the end of explore and archive phrases, and the expertise sting. Unit tests check complexity rises with each tier. |
| **The Final Examination** | 5 4 3 (augmented) + 1 4 2 | The Archive's descent, broadened, then Uncertainty. The viva lead; the final sting. Only the viva-pass sting finally closes 5-4-3-2-1 over a perfect cadence. |

Phrase plans (8 bars) in `patterns.ts` decide where each motif appears:
for example, explore's A section is cell / cell sequenced up a third /
Discovery (ornamented by intensity) / cell head and an open or closed tail;
the B section is the cell retrograded and transposed / a breathing bar / the
cell augmented / Discovery inverted.

## Palettes by Age

Keys, modes and tempi extend the v3 scene music so the Classic Archive keeps
its character. "After" means *inspired by*; none of this claims historical
accuracy.

| Age | Mode, tempo, metre | Voices | Inspired by (and the caveats) |
|---|---|---|---|
| I The Deep Past | A Dorian, 66, 4/4 | breathy end-blown "bone flute", struck stone (lithophone), hummed pad, drone; stones and shaker | The Palaeolithic bird-bone and mammoth-ivory flutes of the Swabian Jura (Hohle Fels, Geissenklösterle), dated roughly 35,000–40,000+ years ago and among the oldest known instruments; the dates are debated. They are from Europe, not Blombos Cave: we use the flute as a nod to the earliest *surviving* instruments, not to any Deep Past people's music. The voice leaves no archaeological trace, hence the hum. |
| II Seeds and Settlements | D Mixolydian, 76 | reed pipe, marimba-like wood, strings and hum, drone; frame drum and seed rattle | Nothing is known of Neolithic music at Göbekli Tepe or Çatalhöyük. We chose a simple reed pipe and frame drum because both are easy to make and widely attested later in south-west Asia, and a seed rattle for the Age's theme. |
| III Rivers and Kings | C Phrygian, 70 | lyre lead, harp arpeggios, paired reed, drone; sistrum-like jingles and hand drum | The Lyres of Ur (Early Dynastic III, c. 2550–2450 BCE) and Egyptian arched harps, attested from the Old Kingdom; the sistrum, a sacred rattle (naos type in the Old Kingdom). The Phrygian ♭2 is a modern stylisation, not a claim about ancient tuning. |
| IV The Axial Age | D pentatonic, 60 | plucked zither with slides, two-tone bronze bells, glass, flute; soft woodblock | The qin, associated with scholars and, by tradition, with Confucius; the bianzhong of Marquis Yi of Zeng (433 BCE), each bell sounding two pitches depending on where it is struck, which we render as bell pairs a minor third apart. The Age is global (Greece, India, China); the palette leans on the reconstruction's Warring States scene. |
| V Empires of the Classical World | E Ionian, 80 | paired double reed with beating pipes, plucked concert lyre, strings, organ-like pad; frame drum | The aulos (usually double-reeded, played in pairs) and the kithara, the concert lyre. The "reason versus madness" contrast often attached to them owes much to 19th-century interpretation, so we do not use it. The palette leans Mediterranean because the scene is the Middle Sea, although the Age also covers Han and Maurya. |
| VI Crossroads of Faith and Trade (Fustat) | B Hijaz-like (♭2, 3), 72 | ney-like breathy flute, oud-like lute with tremolo ornaments, qanun-like zither, drone; a doum–tek pattern on frame and goblet drums with jingles | The oud (short-necked, fretless; described by al-Kindi in the 9th century); the ney, an end-blown cane flute; the qanun, a plucked zither; the riq and darbuka of the takht ensemble. Real maqam practice uses intervals that equal temperament cannot hold; we did not fake quarter tones, so the mode is an equal-tempered approximation. The drum pattern is "in the spirit of" regional frame-drum playing, not a named rhythmic mode. |
| VII The Mongol Storm | A minor pentatonic, 88, swung | bowed fiddle with portamento, a drone whose filtered harmonics trace a melody, low strings; a stylised hoofbeat on hand drums | The morin khuur, the horse-head fiddle (UNESCO list, 2008), and khöömei overtone singing (UNESCO list, 2010), in which a singer holds a drone and shapes a melody from its harmonics. Our "overtone" voice is a resonant filter stepping through harmonics 6–12: an evocation, not a technique. The hoofbeat is ours, not a traditional rhythm. In the Great Mortality chapters the darker moods carry the weight; nothing is played for spectacle. |
| VIII Empires of Sun and Stone | D Lydian, 72 | clay-flute (ocarina-like) lead, two-tone slit drum, paired panpipes, glass and hum; upright drum and rattle | The teponaztli, a slit drum whose two tongues give two pitches (usually a third or fourth apart); the huehuetl, an upright drum, played together in Aztec ceremony; the Andean siku, whose two halves are played by two people who interlock the melody. We render the slit drum's tongues a fourth apart. The Lydian mode is a stylisation. |
| IX The Great Convergence (Manila) | C Mixolydian, 84, 3/4 | Iberian-style plucked guitar, bossed gong-chime counter-line, harpsichord-like sparkle, flute, strings; hand drum, clave and shaker | Iberian plucked strings (the guitar family) meeting the bossed gong-chimes of maritime Southeast Asia, such as the kulintang of the southern Philippines. This is a meeting of timbres, not a documented 16th-century ensemble; the origins of the kulintang are themselves debated. |
| X Revolutions (Manchester) | G Aeolian, 92 | cornet-like brass lead, parlour piano, strings, cello, harpsichord-like sparkle; a percussion ostinato shaped like machinery | The brass bands of northern English mill and colliery towns, which flourished as working-class music from the mid-19th century (their origins are debated, possibly the 1820s); the mass-produced piano; the rhythm of mills. |
| XI The Age of Extremes (Berlin) | A Aeolian, 58 | gliding theremin-like lead, sparse piano, choir, strings, cello; distant drum and brush | Early electronic instruments: the theremin (c. 1920; sources give 1919–1924) and the ondes Martenot (1928). Restraint is deliberate: this Age includes genocide and world war, and the music must never dramatise suffering. |
| XII The Present as History | C Dorian, 84 | analogue pad, arpeggiated analogue pluck, analogue lead and bass, glass, piano; soft electronic kit | Voltage-controlled synthesisers (Moog's modular from 1964) and the repeating, slowly changing cells of minimalism. |
| The Archive (hub) | D Dorian, 66 | choir, strings, celesta, piano, flute, bells; a clock | The house sound. |
| The Viva | D Aeolian, 72, tonic pedal | low string ostinato (3+3+2), timpani, choir, strings lead, piano | Tension without menace. |

Sources consulted for the table (via web search, November 2026): UNESCO
Intangible Cultural Heritage entries for the traditional music of the morin
khuur (00068) and the Mongolian traditional art of khöömei (00396); the
Metropolitan Museum of Art's collection notes on Egyptian arched harps,
sistra and the teponaztli; the Smithsonian's notes on the bianzhong;
Britannica and encyclopedic articles on the oud, the aulos, the qin, the
Lyres of Ur, the siku and the kulintang; the University of Salford and
University of Huddersfield theses on northern brass bands; histories of
electronic instruments for the theremin, ondes Martenot and Moog synthesiser.
Dates are given with the ranges and hedges those sources show.

## Adaptive arrangement: moods

`music.setMood(mood, { age?, intensity? })`. A mood is a set of stems. A
change takes effect **at the next bar line that has not been planned yet**
(the scheduler plans about 0.35 s ahead), then:

- stems the old and new moods share change level over the new mood's
  `fadeBars`;
- stems only in the old mood fade to silence over `fadeBars` and are then
  released (their nodes disconnected after their tails, about 4 s);
- stems only in the new mood fade in over `fadeBars`.

If the key or tempo changes (another Age, or the Archive or Viva palettes),
the change is a **segue**: the old section fades over two of its bars and the
new section begins one bar after the change, fading in over one bar. Anything
still fading from an earlier segue is cut short so at most two sections
overlap.

| Mood | Palette | Tempo | Chord every | Colour | Phrase ending | Fade | Bed low-pass | Stems |
|---|---|---|---|---|---|---|---|---|
| title | Archive | ×0.82 | 2 bars | hall | Archive (unfinished) | 2 | 14 kHz | choir swell, bowed-bass drone, harp arpeggio, piano Archive motto, held strings, celesta |
| archive | Archive | ×1 | 2 | hall | Archive | 2 | 12 kHz | choir, bass roots, celesta bells (with the Archive head), flute motto, expertise counter, clock, bell sparkle |
| explore | Age | ×1 | 2 | bright | alternates open, plagal and modal | 2 | 14 kHz | pad, bass roots, pulse arpeggio, lead theme, expertise counter, kit, sparkle |
| investigate | Age | ×1 | 2 | inquiry (sus, quartal) | Uncertainty | 2 | 9 kHz | pad, pedal bass, pizzicato pulse, lead fragments, soft kit, sparkle |
| dialogue | Age | ×1 | 2 | still (open fifths) | plagal | 1 | 2.6 kHz | pad, pedal, sparse pizzicato: sits under speech |
| board | Age | ×1 | 2 | process (quartal) | Uncertainty | 2 | 8 kHz | pad, pedal, additive-process ostinato (a cell that grows by one note each phrase), canon of motif cells, clock, glass shimmer |
| breakthrough | current | — | — | — | — | — | — | the breakthrough sting (ducks the bed), then explore enters on the bar line after the sting's tonic, on a fresh phrase whose lead is the Breakthrough motif broadened; entry fade 1 bar |
| seminar | Age | ×0.88 | 2 | chamber (sevenths) | plagal | 2 | 7 kHz | quartet strings, walking cello, lead states the cell and the piano replies with its inversion, pizzicato |
| viva | Viva | ×1 | 2 | tension, tonic pedal | sus4 → open fifth | 2 | 12 kHz | choir swell, 3+3+2 ostinato, ticking pizzicato, Final Examination lead, suspensions, timpani with rolls into phrase ends |

`intensity` (0–1, default 0.6) scales note density and the level of the
percussion, pulse and texture stems, and ornamentation of the lead. Each
stem has an intensity weight; percussion is fully weighted, pads hardly.

Determinism: all choices come from seeded generators (one per section, bar
and stem), so the same seed renders the same music; offline renders are
identical to float rounding.

## Stings

`music.sting(name, { age?, tier? })` plays at the next eighth note of the
music that is sounding, in its key, and ducks the bed while it plays.

| Sting | Built from | Duck |
|---|---|---|
| discovery | Discovery on bells over a glass swell with a raised fourth | 0.6 |
| breakthrough | harp glissando, strings ♭VI–♭VII–I, Breakthrough motif on bells and strings, timpani roll and hit, choir on the tonic | 0.22 |
| uncertainty | Uncertainty on piano over the partial cadence | 0.5 |
| archive | the Archive motif on celesta over strings | 0.5 |
| contradiction | a semitone rub, a tritone, then an open fifth; a drum stroke | 0.6 |
| resolved | a harp glissando into a glass six-nine chord (a sketch resolving to colour) | 0.7 |
| expertise | the expertise motif at the current tier, echoed on piano | 0.5 |
| chapter | the Archive head, the Age cell, a plagal cadence with choir | 0.3 |
| age | the Age cell in its lead voice over a drone (chapter openings) | 0.4 |
| final | the Final Examination motif on cello, choir, timpani | 0.3 |
| viva-pass | the only perfect cadence: V7 with a raised leading note → I with a major third; the Archive motif closes 5-4-3-2-1 on bells | 0.15 |
| viva-fail | Uncertainty, gently: "not yet" | 0.5 |
| sealed | the Archive head descending on low strings, a large drum | 0.4 |

## Soundscapes

`soundscape.set(kind, { intensity, night, fade })` crossfades (2.5 s by
default) to a new place. Each kind is: **beds** (continuous, looped noise
through filters, opened and closed by slow random modulators so they never
loop audibly), **events** (scheduled as Poisson arrivals at a rate per
minute, or at a steady period for clocks, with a random distance and pan),
and an **acoustic space** (a generated stereo impulse response with early
reflections, a damped tail and, in caves, flutter echo).

Distance is the main cue to scale: an event *d* metres away is attenuated
(1 / (1 + d/6)), low-passed (air absorption, 18 kHz × e^(−d/45), not below
900 Hz) and sent more to the reverb. Halls ring for seconds, rooms for about
a second, open air hardly at all.

| Kind | Beds | Events | Space | What it should tell the player |
|---|---|---|---|---|
| port | water lapping, sea, wind, quay crowd (day) | gulls (day), rigging creaks, hull slaps, a distant ship's bell, vendor calls, footsteps | open air, 0.7 s, slap echoes | Open air by deep water: lapping and hull slaps close, rigging creaking, gulls far off, a working crowd along the quay. |
| market | dense crowd babble, light wind | vendor calls (fewer at night), coins, carts, footsteps, birds and doves (day) | between walls, 0.9 s | A dense, close crowd between walls. |
| workshop | room air, forge fire | anvil hammering in bursts, file rasping, fire crackle, a chair, footsteps | small wooden room, 0.75 s | A small room full of work; the walls are near. |
| library | room air | page turns, pen scratches, a chair, a clock across the room, footsteps, a door | book-lined room, 1.1 s, damped | A hushed room; soft surfaces damp the echo. |
| factory | two machinery rhythms at different tempi (2.2 and 1.47 cycles a second), steam, room | piston cycles (thump, clack, hiss), steam bursts, distant hammering | brick hall, 2.3 s | A huge hall of machines, overlapping rhythms near and far. |
| countryside | gusty wind, leaves, cicadas (day) | birds at many distances (day), crickets and an owl (night), wings | open field, almost dry | Open fields with nothing to echo from. |
| temple | room air, a faint fountain | distant footsteps, a small bell, water drops, a door, doves (day) | stone, 3.4 s | A vast stone interior where every small sound hangs. |
| courtyard | fountain, wind, voices from rooms (day) | doves and birds (day), crickets (night), footsteps, splashes, a small bell | open-roofed stone court, 1.8 s | An open court with a fountain at its centre. |
| desert-night | low wind, sand hiss, a campfire | crickets, very distant caravan bells, crackle, an owl | open, almost dry | An empty plain at night: space without walls. |
| cave | resonant room tone, muffled sea | drips, pebbles, wings | dense rock, 2.4 s, flutter echo | Enclosed rock: drips ringing in a fluttering echo. |
| city-street | traffic hum, crowd (day), wind | passing cars with a Doppler drop, trams (rumble, wheel squeal, bell), distant horns (day), footsteps, pigeons | street canyon, 1.0 s | A twentieth-century street: hum, cars, trams in the distance. |
| archive-hall | room air, a faint hum tuned to the score's D, distant readers | far footsteps, pages, doors, a great slow clock (every 2 s), chairs | enormous hall, 4.6 s | An enormous reading hall whose walls return every sound. |

**Positional emphasis.** `soundscape.place(emitters)` adds point sources:
`fountain`, `forge` (fire bed and hammer events), `machine`, `water`,
`crowd`, `drip`, `fire`, `clock`. `soundscape.listen(x, y)` updates each
emitter's gain (3 / (3 + max(0, d − 1)), d in metres) and pan (dx / 10,
clamped to ±0.85). Positions are in map units; set `soundscape.scale` to map
units per metre (default 1, so one tile is about a metre). The cost is a gain
and a panner per emitter.

**Day and night** change which beds and events exist (birds give way to
crickets and owls; markets thin out; gulls go quiet). Changing `night`
rebuilds the place with a 3-second crossfade; changing `intensity` only
moves levels and rates.

## Footsteps and UI sounds

`audio.footstep(surface, { gain, pan, rate })`. Surfaces: stone, cobble,
paving, marble, tile, wood, boards (hollow, with a ring), sand, earth, grass,
gravel, snow, rock, water (splash and bubbles), carpet, metal (with a ring),
reed (matting). The v3 scene ground kinds (`grass`, `sand`, `rock`, `snow`,
`cobble`, `wood`, `paving`, `earth`, `tile`) map directly; `surfaceFor(kind)`
does it. Each step is a heel and a toe strike (band-passed noise and a body
thump) plus surface-specific grains, rings or splashes; four variants per
surface are synthesised once and played with small pitch and level changes.
Steps closer than 60 ms are ignored.

`audio.sfx(name)`: the v3 names (`blip`, `select`, `confirm`, `cancel`,
`correct`, `wrong`, `page`, `discover`, `unlock`, `portal`, `step`) keep
working, now voiced with the score's instruments and **in the key that is
sounding**, so a correct answer chimes in the chord of the moment. New
names: `hover`, `open`, `close`, `link` (a rising fifth), `unlink`,
`contradiction` (a semitone rub), `pin`, `present` (presenting evidence: a
rising lyre figure), `stamp`, `write`, `tick` (calibration sliders), `error`,
`reveal` (a sketch resolving), `coin`. `wrong` is a soft unresolved rub,
never a buzzer. Every sound accompanies visible feedback; none carries
information on its own.

## Mixing, volume, mute and performance

**Signal flow.** Instruments → stem (panners, gain) → near or far bed (duck,
tone low-pass, make-up gain) → music bus → master → compressor (−14 dB, 3:1)
→ limiter (−3 dB, 20:1, 2 ms attack) → output → speakers. The music and
sound-effect buses each feed the shared hall reverb through a send that
tracks their volume. Ambience has its own bus; each place has its own
convolver whose return passes through the place's fade and the ambience bus.

**Volume.** `setVolumes(music, sfx)` is unchanged. A third argument sets the
ambience volume; until it is given, ambience follows the music volume.
`setAmbienceVolume(v)` is a shorthand. Calibrated levels at the default
volumes are in the verification section.

**Mute.** `toggleMute()` and `setMuted()` silence the master. While muted,
the score keeps time but creates no notes, soundscape events are not fired,
UI sounds and footsteps are skipped, so muting also saves CPU.

**Performance and leaks.**

- Sustained notes cost 2–5 nodes, buffer notes 2. Vibrato is a detune curve,
  not an LFO node; filters, panners and reverbs are per stem, bed or place,
  not per note.
- A polyphony budget caps the score at 40 simultaneous notes (48 for pads,
  bass and lead; 32 for percussion and texture); the soundscape caps events
  at 14.
- Buffers are synthesised lazily at half the context rate and cached under a
  24 MB budget (6 MB for UI sounds), with a root every 2–5 semitones repitched
  by playback rate. Percussion has three variants per piece.
- Stems are created when a mood needs them and disconnected after their
  fade; retired places are disposed after their reverb tail; emitters are
  released when removed. The verification churns through 40 mood changes and
  checks the counts stay bounded and return to the resting set.
- The scheduler runs every 50 ms with a 0.35 s look-ahead (1.6 s when the tab
  is hidden), and skips bars that have already passed after a stall instead
  of playing them late.

## Verification

Unit tests (`npx vitest run src/game/engine/music`, 50 tests) cover the pure
logic: degree and chord arithmetic, every motif transform keeping length and
skeleton, the motif relationships (Breakthrough extends Discovery, the
Archive ends on the second, the Final Examination joins Archive and
Uncertainty), expertise complexity rising with tier, the Uncertainty cadence
resolving only partly in five modes, voice-leading bounds, mood transitions
landing on bar lines and crossfading over exactly `fadeBars`, segues,
breakthrough timing and phrase restart, stem bounds over 60 mood changes,
determinism, events staying inside their bars, intensity raising density,
stop and revival after stop, every created stem being released, no drift into the future under rapid requests, every sting in every palette, the Viva-pass perfect cadence and the
Viva-fail's missing third, the voice budget, DSP buffers (Karplus–Strong pitch
accuracy and decay, finite and normalised output, footsteps for every
surface, impulse-response energy), soundscape specs and scheduling (rates,
night and day, intensity, slicing, distance and emitter maths).

Browser verification: `verify.js` (Playwright with Chromium, kept in the
session scratchpad under `v4/audio/`) loads the dev server and

1. plays every mood and every soundscape on a real `AudioContext`, measuring
   the output with an `AnalyserNode` (RMS, peak, spectral centroid and its
   spread, spectral flux), and records music plus ambience through a
   `MediaStreamDestination` and `MediaRecorder`, decoding the recording to
   confirm the capture;
2. churns through 40 mood changes and checks stems and voices stay bounded
   and settle; checks mute silences the output; checks halving the music
   volume lowers the level by about 6 dB and that ambience volume 0 removes
   the ambience; checks no stems remain after `stop()`;
3. renders every mood, every Age's explore, every soundscape (and night
   variants), three transitions, all stings, all footsteps and all UI sounds
   with `OfflineAudioContext` at 48 kHz, checks for clipping, level, spectral
   movement and determinism, and saves WAVs and spectrograms.

### Measured results (Chromium 158 headless, 30 November 2026)

Default volumes (music 0.5, sound effects 0.6, ambience following music).
Live figures are 4-second AnalyserNode windows on the real output after each
crossfade had finished; offline figures are 16-second (moods) or 12-second
renders at 48 kHz, skipping the fade-in. dBFS; "centroid" is the spectral
centroid and its standard deviation over time (spectral movement).

| Mood (Age VI where it applies) | Live RMS | Live peak | Offline RMS | Offline peak | Centroid (offline) |
|---|---|---|---|---|---|
| title | −23.5 | −10.0 | −24.2 | −9.9 | 897 ± 213 Hz |
| archive | −23.1 | −11.4 | −23.6 | −9.4 | 791 ± 150 Hz |
| explore | −22.9 | −5.9 | −22.3 | −2.9 | 1128 ± 606 Hz |
| investigate | −26.1 | −13.0 | −26.3 | −9.0 | 683 ± 447 Hz |
| dialogue | −28.7 | −15.1 | −28.4 | −14.3 | 509 ± 185 Hz |
| board | −19.8 | −10.3 | −21.5 | −8.5 | 1100 ± 530 Hz |
| breakthrough (sting window) | −20.2 | −2.9 | — | — | — |
| seminar | −22.4 | −11.5 | −21.5 | −5.9 | 1033 ± 126 Hz |
| viva | −19.5 | −7.7 | −21.1 | −6.6 | 855 ± 377 Hz |

Explore in every Age, offline: RMS between −24.6 dB (Age III) and −20.2 dB
(Age I); peaks −3.4 to −8.5 dB; centroids from 547 Hz (Age VIII) to
1588 Hz (Age X). Dialogue sits about 6 dB under explore, so speech and text
blips stay clear.

| Soundscape | Live RMS | Offline RMS | Offline peak | Centroid (offline) |
|---|---|---|---|---|
| port | −29.5 | −26.8 | −12.0 | 2226 Hz |
| market | −30.3 | −26.8 | −12.4 | 1922 Hz |
| workshop | −32.7 | −29.3 | −13.8 | 886 Hz |
| library | −37.4 | −34.4 | −20.9 | 999 Hz |
| factory | −29.6 | −27.1 | −7.0 | 4092 Hz |
| countryside | −33.7 | −30.1 | −15.2 | 4727 Hz |
| temple | −38.0 | −35.1 | −21.3 | 3813 Hz |
| courtyard | −32.8 | −29.9 | −16.1 | 4140 Hz |
| desert-night | −37.2 | −34.5 | −20.3 | 4012 Hz |
| cave | −37.0 | −33.8 | −20.6 | 502 Hz |
| city-street | −29.3 | −26.9 | −13.8 | 1335 Hz |
| archive-hall | −36.4 | −34.5 | −20.9 | 1163 Hz |

Busy places sit 5–8 dB under the score, quiet ones 12–15 dB under it. (The
live soundscape figures read about 3 dB lower because the AnalyserNode mixes
to mono and the ambiences' two channels are decorrelated (correlation about
0), which halves the measured power; the score's channels are 84–98%
correlated, so its live and offline figures agree.) Night variants: port −27.0,
countryside −30.4, market −26.8 dB.

- **Clipping:** none in any render (0 samples at or above 0.999). Loudest
  peak in any mood or Age: −2.9 dBFS. Stings over a quiet Archive bed peak
  between −4.5 (breakthrough) and −10.4 dB (discovery), and rise 6–13 dB
  over the bed while it ducks.
- **Footsteps:** every surface peaks at about −20 dB; their centroids range
  from 1159 Hz (carpet) and 1201 Hz (hollow boards) to 4456 Hz (marble) and
  4713 Hz (gravel).
- **UI sounds:** peaks from −44 dB (hover) and −39 dB (text blip) to −19 dB
  (unlock) and −13 dB (stamp).
- **Transitions (offline envelopes, 0.5 s windows):** explore → dialogue
  requested at 8 s holds until the bar line at 10.1 s, then falls over one
  bar from about −21 to −29 dB; board → breakthrough ducks the board, plays
  the sting, and explore enters on the following bar line with no silent gap
  (a dip of about 4 dB at the hand-over);
  explore (Age IV) → archive segues over two old bars with the new section
  entering a bar later.
- **Positional:** a fountain emitter 6 m to the listener's left is 4.3 dB
  louder in the left channel and 5.2 dB louder overall than at 40 m.
- **Volume:** halving the music volume on identical offline content lowers
  it by 6.02 dB; ambience volume 0 silences the ambience (−120 dB) while the
  music plays on; live, the music bus reads exactly 0.1375 at volume 0.25.
- **Mute:** −120 dB live; no notes are created while muted.
- **Capture:** MediaRecorder (Opus/WebM) of explore plus market, decoded:
  −21.8 dB RMS, −5.8 dB peak.
- **Determinism:** the same seed renders the same signal to within 1.3e-7
  (float rounding, about −137 dB); another seed differs.
- **Leaks and load:** 40 rapid mood changes peaked at 11 stems and 32 live
  notes and settled back to the 7 stems of one mood; after `stop()`, 0
  stems, 0 sections and the scheduler timer off. Mean scheduler cost 0.14 ms
  per 50 ms tick (including buffer synthesis). The buffer cache held at its
  24 MB budget after visiting all twelve palettes.

Artefacts (in the session scratchpad, `v4/audio/`): `report.json`,
`verify-output.txt`, spectrogram PNGs, and `wav/` with 14-second renders of
every mood, 12-second renders of every Age and soundscape (and night
variants), the three transitions, four stings, all footsteps, all UI
sounds over the Archive bed, and the live MediaRecorder capture.

## Integration

Exact calls for the integration owner. None of these files are mine; the
code below is what to add.

**Places (director.ts).**

```ts
import { music } from './engine/music';
import { soundscape } from './engine/soundscape';

// enterArchive()
music.setMood('archive');
soundscape.set('archive-hall', { intensity: 0.4 });

// enterInvestigation(questId)
music.setMood('explore', { age: q.age });
soundscape.set(SOUNDSCAPE_FOR_MAP[q.map] ?? 'courtyard', { intensity: 0.5, night: q.map === 'fustat' });
if (first) music.sting('age', { age: q.age });

// leaveTown()
soundscape.stop();
```

Town map → soundscape kind (base), with regions if the town engine can report
them:

| Map or region | Kind | Options |
|---|---|---|
| `archive` (hub) | `archive-hall` | intensity 0.4 |
| `fustat` (base, c. 1140, at night) | `market` | night: true, intensity 0.35 |
| Fustat: the Nile bank, Roda and the Nilometer | `port` | night: true |
| Fustat: the spice market | `market` | night: true, intensity 0.5 |
| Fustat: the synagogue | `temple` | night: true |
| Fustat: the geniza storeroom | `library` | intensity 0.3 |
| Fustat: the court | `courtyard` | night: true |
| Fustat: the merchants' warehouse | `workshop` | intensity 0.3 |
| Fustat: houses and lanes | `courtyard` | night: true, intensity 0.3 |
| Classic Age I scene (sea cave) | `cave` | |
| Classic Age II (Anatolian hills) | `countryside` | |
| Classic Age III (the Nile at Giza) | `port` | intensity 0.3 |
| Classic Age IV (mountains) | `countryside` | intensity 0.3 |
| Classic Age V (the Middle Sea) | `port` | |
| Classic Age VI (caravan road at night) | `desert-night` | |
| Classic Age VII (steppe before a storm) | `countryside` | intensity 0.9 (wind) |
| Classic Age VIII (Lake Texcoco at dawn) | `countryside` | |
| Classic Age IX (harbour) | `port` | intensity 0.7 |
| Classic Age X (mill town by gaslight) | `factory` | night: true |
| Classic Age XI (ruined city, winter) | `city-street` | intensity 0.15, night: true |
| Classic Age XII and the Archive map | `archive-hall` | |

For regions, the simplest hook is a `TownCallbacks.onRegion?(regionId)` that
the director answers with `soundscape.set(kind, opts)`; the crossfade handles
the rest. Emitters from map data: `soundscape.place([{ id, type, x, y }])` on
`setup`, and `soundscape.listen(player.x, player.y)` each frame (cheap) or
on each step.

**Overlays → moods (Game.openOverlay / closeOverlay).**

| Overlay | Mood |
|---|---|
| `inv-talk`, `narration`, `story-scene`, `ask` | `dialogue` |
| `inv-board`, `labs` | `board` |
| `inv-seminar`, classic `seminar`, `debate` | `seminar` |
| classic `question`, `source`, `challenge`, `lesson`, `review` | `investigate` |
| `atlas`, `library`, `notebook`, `progress`, `codex`, `casebook` | `investigate` (in towns) or leave `archive` (in the hub) |
| `viva` | `music.sting('final')`, then `music.setMood('viva')` |
| `menu`, `settings`, `about` | no change |
| on close | return to the place's mood: `explore` with the quest's Age in a town, `archive` in the hub |

**Investigation events (controller or session).**

| Event | Call |
|---|---|
| a new source or clue learned | `music.sting('discovery')` (or `audio.sfx('discover')` for minor finds) |
| a board link or deduction produces a breakthrough | `music.setMood('breakthrough', { age })` if the overlay closes into the town; `music.sting('breakthrough')` if the board stays open |
| a contradiction flagged | `music.sting('contradiction')` or `audio.sfx('contradiction')` |
| a region resolves from sketch to colour | `music.sting('resolved')` and `audio.sfx('reveal')` |
| a conclusion calibrated as uncertain | `music.sting('uncertainty')` |
| evidence linked or unlinked on the board | `audio.sfx('link')` / `audio.sfx('unlink')`; pinning: `audio.sfx('pin')` |
| presenting evidence in dialogue | `audio.sfx('present')` |
| calibration slider moves | `audio.sfx('tick')` |
| chapter finished | `music.sting('chapter')` |
| rank rises | `music.setExpertise(tier); music.sting('expertise', { tier })`, with tier = index of the rank in `RANKS` (0–3) and 4 once the Viva is passed |
| the Council seals a reconstruction (chapter IV beat) | `music.sting('sealed')` |
| Viva passed / failed | `music.sting('viva-pass')` / `music.sting('viva-fail')` |

**Footsteps.** In the town engine, on each step:
`audio.footstep(surfaceAt(x, y), { gain: running ? 1 : 0.6 })`, where the map
supplies the surface (tile kind → one of the surface names). This needs a
hook such as `TownCallbacks.onStep?(surface: string)` unless the engine
calls `audio` directly. In the classic side-scroller (`Game.updateWorld`),
call `audio.footstep(surfaceFor(SCENES[age.scene].ground.kind))` about every
0.38 s while walking.

**Settings (save.ts and the settings overlay).** Add `ambience: number` to
`Settings` (default 0.5) and call `audio.setVolumes(s.music, s.sfx,
s.ambience)` wherever `setVolumes` is called now (`Game` constructor and
`Library.tsx`). Until then, ambience follows the music slider.

**Lifecycle.** In `Game.destroy()`, add `soundscape.stop(0.3)` beside
`audio.stop()`.

## Limits and unfinished work

- Nobody has listened to this on speakers with a composer's or
  ethnomusicologist's ear. The palettes are researched and hedged, but they
  are stylisations made with synthesis, and they would benefit from review
  by musicians who know these traditions.
- Quarter tones and non-equal temperaments are not used; the Hijaz-like and
  other modes are equal-tempered approximations.
- Vendor calls, gulls, birds, owls and doves are approximations from
  oscillators and filters, recognisable in context rather than realistic.
- The town engine does not yet report regions or steps, so region-based
  soundscapes and town footsteps need the hooks described above.
- Headless verification measures signals; it cannot judge taste. The saved
  WAVs and spectrograms are there for a human to audition.
