# ADDENDUM 3 to BUILD: The Blueprint Under the Map (sketch)

A sketch, not yet a build spec. Apply it after `loop_stories_ADDENDUM_2.md`. It adds a
fifth story and its song. The story is locked until the reader has read all four other
stories' epilogues. It walks the reader through the grid and the RFCs that every other
book here is built on.

- **A.** When it unlocks, and why there.
- **B.** The story: one blank record looking for its address.
- **C.** The song: *Share the Tempo*, written to the bar plan rather than fitted to it
  afterwards.
- **D.** Stage, cards and globe moments.
- **E.** Where the code goes.
- **F.** Open questions.

---

## A. The unlock

**When:** the grand award, *The Loop Is Still Open* (`site:grand`). It holds once the
reader has reached the epilogue of all four stories.

**Why there:** the award's title already makes the promise. Today its splash opens only
the essay's step-24 line. With this addendum it opens a door as well. The fifth story is
about arriving last, so it belongs after everything else.

- **Locked slot:** the essay's orbit gains a slot `{ badge: "B", book: "blueprint" }`.
  Until the award is earned it is drawn dim, with the locked-card hatch from ADDENDUM 2 A.4.
  Its hint reads *Read the epilogue of all four stories*.
- **Splash:** the grand award's splash gets a new row kind, `book`: *A fifth story is
  open: "The Blueprint Under the Map"*. This follows C.3: say what changed.
- **Not in `STORY_SLUGS`:** the grand award checks every story in `STORY_SLUGS`. Adding
  `blueprint` there would make the award need the very story it unlocks. The book carries
  `locked: "site:grand"` instead, and awards gets one more row for it (see E).
- **Dev escape hatch:** `?story=blueprint` still opens it while building, as the other
  books' URLs do.

---

## B. The story

### B.1 Premise

**The Blueprint Under the Map** · slug `blueprint` · prefix `bp` · all ages · pacing
`survey` (new, see D.3) · default branch **b**.

The story is told in the **second person**. The reader holds twelve tokens, and every one
of them has a place on some globe. The reader is the thirteenth record: written, dated,
and with no address yet. A **Cursor** guides them. It points at one thing at a time and
remembers the last thing it pointed at.

The choice is three ways a record can find its place:

- **a:** be assigned one (TTDB-RFC-0004).
- **b:** recover one from your neighbours (TTN-RFC-0010, TTN-RFC-0011).
- **w:** dream one (TTDB-RFC-0007, -0008, -0009).

Each ending leaves an object in the satchel.

| Branch | Token | Glyph | Item | Medal |
| --- | --- | --- | --- | --- |
| a | `peg` | ⊹ | a brass grid peg | — |
| b | `fork` | ♩ | a tuning fork that hums at 120 | — |
| w | `moth` | ☾ | a moth from the margin | — |
| all three | — | — | — | **Drawn to Spec** |

### B.2 Stores

| Stem | Name | Mapping | Holds |
| --- | --- | --- | --- |
| `bp_globe` | The blueprint globe | lat = lane, lon = order: the grammar every story here uses (lat 0 trunk, lat 1–3 branches, lat 9 loop) | the origin, the graticule, the lanes, the voids, the far side, the reader's square (one per ending) |
| `bp_spec` | The spec shelf | lat 10 = the record (TTDB), lat 20 = the wire (TTN), lat 30 = the device (A32), lat 40 = the page (TTCP, TTG), lat 50 = the dream (-0007..-0011); lon = RFC number | one record per highlighted RFC; each `src:` points to its record in `RFCs/rfc.ttdb.md` |
| `bp_fleet` | The band | lat 10 = nodes, lat 20 = the frame; lon = boot order | the conductor and four nodes (one per story's palette), plus the frame bytes `0xA5 … 0x5A` |

Echoes (`echo@`) borrow the other books' records instead of copying them. For example,
branch a points at Hollow Ford's register, branch w points at the Mapmaker's missing last
page and at the Weavers' two tellings, and the loop step points at the essay's term model.

### B.3 Steps

The **Shows** column names the part of the blueprint each step puts on screen.
Narration is a first draft.

**Trunk** (lat 0, bars 0–69)

| # | Id | Title | Frame | Narration | Shows |
| --- | --- | --- | --- | --- | --- |
| 1 | LAT0LON1 | No address | bp_globe origin, wide | Every story here is a store, and every store is a globe. Every record on one has an address. Your satchel holds twelve tokens, and each of them has a place. You don't. | TTDB-RFC-0001 record header. The sphere at rest: north up, prime meridian facing (TTCP-RFC-0002 §2.1). |
| 2 | LAT0LON2 | The first line | bp_spec TTDB-0001 | A record starts with one line: where it is, when it was made, when it last changed, and what it points at. You have the middle two. The first is blank, and the last is empty. | `@LATxLONy \| created \| updated \| relates:`. Edges are `type@TARGET`, and they point one way only (TTDB-RFC-0003). |
| 3 | LAT0LON3 | The cursor | bp_globe origin, zoom | The Cursor came by. It pointed at you and summed you up in nine words or fewer: *new, unplaced, unrelated, half sure of everything.* | Cursor semantics: `selected`, a short `preview` (TTDB-RFC-0002). Default `[ew]` is conf 128, the same 128 as Tootle's lantern. |
| 4 | LAT0LON4 | One shape, four stories | bp_globe lanes, wide | The Cursor showed you the grid. Latitude is the lane, and longitude is the order. Every story here walks lane 0 to a choice and splits into lanes 1, 2 and 3. Each one comes home on lane 9. | All four books' paths drawn over each other on one globe: different words, one shape. `x = cos(lat)·sin(lon)` (TTCP-RFC-0002). |
| 5 | LAT0LON5 | Four small numbers | bp_spec TTDB-0005 | Every record carries four small numbers: how sure, how often changed, how often asked, how lately touched. What is asked most and understood least glows hottest, and the Cursor goes there first. | `[ew]`, with EPS = sal × (255 − conf) / 255. TTDB-RFC-0011: attention moves what is *noticed*, never what is *believed*. |
| 6 | LAT0LON6 | The turning | bp_globe, rotating | The globe turned, and you noticed. You didn't notice where it was or where it went, only the turning. That was your first percept, and it came as a pair: before, then after. | TTDB-RFC-0006: the edge between before and after is the datum. The globe's ease from `rot` to `target` (TTCP-RFC-0002 §2.2) is drawn as that edge. |

**Choice** (LAT0LON7, bars 69–77): *Where do you go?* Three ways to find a place: take
the next free square, ask the neighbours where you are, or sleep on it. The third option
`requires: any`, as in the other stories.

**Branch a: the next free square** (lat 1, bars 77–149)

| # | Id | Title | Frame | Narration | Shows |
| --- | --- | --- | --- | --- | --- |
| 8a | LAT1LON1 | Taken | bp_globe origin | You asked for the square at the origin. It was taken: Mara's register got there first. | Collision (TTDB-RFC-0004). Echo to Hollow Ford's register. |
| 9a | LAT1LON2 | One up, one along | bp_globe, staircase | So you stepped one up and one along. Taken. One up, one along. Taken. On the third step the square was empty, and you stood in it. | `southeast_step` raises lat and lon together, which on this globe is a step north-east. The RFC kept the old name (v1.1). The staircase is drawn on the sphere. |
| 10a | LAT1LON3 | Never moved | bp_globe, your square | An address is never moved and never given to anyone else. When you change your mind, you don't rub anything out. You write a new record and point it back. | IDs are immutable, and a revision is `revises@OLD`. Echo to Hollow Ford's line 213, the line the register never reused. |
| 11a | LAT1LON4 | A name and a place | bp_spec TTDB-0010 | The Cursor stamped you with eight letters made from what you are. That is your name. The square is where you stand. Copy you to another globe and the name goes with you, but the square might not. | `sid:<8 hex>` is identity, and the coordinate is only the address (TTDB-RFC-0010 §4). Addresses agree across devices only if the devices hold the same IDs (TTDB-RFC-0004 v1.1). |
| 12a | LAT1LON5 | A peg in the grid | bp_globe, your square, wide | You were the thirteenth record, one step north-east of the twelfth, and nothing pointed at you yet. That was enough to be found. **grants `peg`** | |

**Branch b: ask the neighbours** (lat 2, bars 77–149)

| # | Id | Title | Frame | Narration | Shows |
| --- | --- | --- | --- | --- | --- |
| 8b | LAT2LON1 | The band | bp_fleet, wide | Past the edge of the stores, a band of small devices kept time. Nobody sent them the click. They shared a tempo and looked up at the conductor once or twice a minute. | TTN-RFC-0010: *share the tempo, glance at the conductor; the wire carries the chart, never the click.* ±50 ms counts as swing. The globe's pulse drifts and is trimmed on screen. |
| 9b | LAT2LON2 | What do you hear? | bp_fleet nodes | Each one told you what it heard: wind from the west, a bell at noon, a beep from a small robot. You had heard some of the same things. The more you shared with one, the closer you must be. | Umwelt overlap Ω(i, j), weighted by conf and sal (TTN-RFC-0011). |
| 10b | LAT2LON3 | Springs | bp_fleet, relaxing | So you let go. Every shared thing pulled like a spring, and every stranger pushed. The band settled into a shape, but the shape had no north. | Spring relaxation gives the shape for free, but its turn and mirror are unknown. |
| 11b | LAT2LON4 | One anchor | bp_fleet conductor | Then the conductor said where it was, just once. The whole shape turned and locked, and there you were, in a place nobody had given you. | One anchor fixes the shape to the globe (TTN-RFC-0011). The band believes the conductor because the others do: trust gravity (TTN-RFC-0005). |
| 12b | LAT2LON5 | In time, in place | bp_globe, your square, wide | You kept the tempo with the others after that, a beat behind and then not behind at all. The fork in your satchel still hums at 120. **grants `fork`** | |

The narration lets Semantic Positioning work. The RFC's own status is experimental: the
RSSI leg came back partly negative. Record that honestly in the `bp_spec` record's `[ew]`
(low conf, high sal). The Cursor at step 5 is then drawn to it as a hot record.

**Branch w: sleep on it** (lat 3, bars 77–149)

| # | Id | Title | Frame | Narration | Shows |
| --- | --- | --- | --- | --- | --- |
| 8w | LAT3LON1 | Replay | bp_globe, walks | You slept. In the dream you walked the globe a hundred times, twenty steps each time, leaning toward what mattered. The paths you kept repeating wore into a shape. | Dream Cycle phase 1: N = 100 walks of L = 20, weighted by sal. Clusters become Locus Points (TTDB-RFC-0007). |
| 9w | LAT3LON2 | Into the gap | bp_globe voids | Then the dream walked off the edges, into squares nobody had written, and guessed what was there. It marked every guess: *projected*. | Phase 2: walks start next to the voids, and each guess gets `projection_flag: true`. Echo to the Mapmaker's missing last page. |
| 10w | LAT3LON3 | The other telling | bp_globe voids | A second voice told the same night differently. It didn't add more of what you knew. It moved where your not-knowing was. | Counter-story: a different umwelt changes the *topology* of the residual high-EPS set, not its *volume* (TTDB-RFC-0009). Echo to the Weavers. |
| 11w | LAT3LON4 | Four mornings | bp_spec TTDB-0008 | You woke a little changed, four mornings running, one change at a time, each one checked before the next. Nothing you had been was thrown away. It was folded into the back of the book. | Instars, each checkpointed in `@META:state`. The larval loop is archived, never deleted (TTDB-RFC-0008). |
| 12w | LAT3LON5 | Eclosion | bp_globe, your square, wide | On the last morning you stood in the gap the dream had guessed: a belief about a place, marked *sure enough*. A moth climbed out of the margin and flew there with you. **grants `moth`** | The reader's square becomes `@BELIEF:`. Ordinary parsers skip it, and the dreaming ones read it first. Compare the essay's off-globe ¬G. |

**Loop and epilogue** (lat 9, bars 149–157)

| # | Id | Title | Frame | Narration | Shows |
| --- | --- | --- | --- | --- | --- |
| 13 | LAT9LON1 | Written down | bp_spec A32-0002 | By morning it was all written down: one file, plain words, small enough for a five-dollar chip to read twice. The first pass finds the places, and the second reads what is there. Then the band counted in, and the first record of the day asked where it should go. | The A32 two-pass parser, with 12 bytes of index per record. The file is the grammar, and the runtime holds no word (TTG-RFC-0001). Echo to the essay's term model, where the names are the things. |
| E | LAT9LON2 | The blueprint (`requires: all`) | bp_globe, wide | A peg, a fork and a moth. One gave you a place, one found it, and one dreamed it. Under the map of every story here is the same small grid, and now you know its three ways in. The loop is still open: someone is always arriving without an address. | All five books' paths overlaid. The reader's three squares are lit at once. |

**Variants:**

- **Step 1 `when: all`:** *You have a name, a place, and a belief about where you are.
  They are three different things, and you can tell them apart.*
- **Loop step:**
  - `peg`: *It was standing in your old square.*
  - `fork`: *You counted in with them.*
  - `moth`: *You had dreamed it would.*
- **Essay step 24:** once the blueprint epilogue is reached, it gains one more line: *Five
  stories now, and one of them was yours.*

---

## C. The song: *Share the Tempo*

### C.1 Fixed facts

| | |
| --- | --- |
| File | `sounds/tempo.MP3` |
| Tempo | **120 bpm**, rock steady: no rubato, no ritardando. 120 is the tempo of the Fleet Pulse duet in TTN-RFC-0010. |
| Metre | 4/4, all 157 bars of the plan |
| Length | 157 × 2.000 s = **314.0 s (5:14)**, plus any lead-in before the first downbeat |
| Score | `bpm: 120`, `song_bpm: 120`, `offset_s:` the first downbeat, `loop_s: [offset, offset + 314]` |
| Pulse | yes: a soft felt kick on every beat, so the globe pulse has something to lock to |

This would be the first song written *to* the plan rather than fitted to it after. If the
track that comes back drifts or runs long, the existing method still works. Measure the
loop and set bpm = 157 · 240 / (loop_to − loop_from), as was done for the other four.

### C.2 Sections on the bar plan

| Bars | Steps | Part | Music |
| --- | --- | --- | --- |
| 0–1 | pickup | Count-in | The **SOF figure** alone on a woodblock (C.3). |
| 1–13 | 1 | Intro | Kick pulse and the **Cursor motif** on celesta: four notes that point, then wait. |
| 13–37 | 2–3 | Verse 1 | Plucked synth arpeggio enters, and the vocal comes in. |
| 37–49 | 4 | Chorus 1 | Full hook, *Share the tempo*. |
| 49–61 | 5 | Verse 2 | |
| 61–69 | 6 | Pre-chorus | The harmony turns, with a key lift at bar 65: *the turning* drawn in sound. |
| 69–77 | choice | Hold | A suspended chord and the pulse only. Nothing resolves until the reader chooses. |
| 77–93 | branch 1 | The band, part 1 | Banjo enters, from Hollow Ford's palette. |
| 93–109 | branch 2 | The band, part 2 | A square-wave lead joins, from Tootle's palette. |
| 109–125 | branch 3 | The band, part 3 | An accordion swell joins, from the Mapmaker's palette. |
| 125–137 | branch 4 | Chorus 2 | Two interlocking guitars join, from the Weavers' palette. Everyone plays the chorus together. |
| 137–149 | ending | Return | Drop to the pulse and the Cursor motif. Vocal bridge. |
| 149–157 | loop / epilogue | Outro | The **EOF figure** for seven bars, then the SOF figure in the last bar, so the seam is a frame boundary. |

Act 2 plays under whichever branch the reader took, so it cannot describe one branch.
Instead it gathers the band: each 16-bar branch step brings in one older story's
instruments. Whichever way the reader went, the other four stories join in by the end.

### C.3 The frame figures

The LoRa frame in TTN-RFC-0006 opens with `0xA5` and closes with `0x5A`. Read each byte
as eight eighth-notes, high bit first, where 1 is a hit:

```
SOF 0xA5  1 0 1 0 0 1 0 1   hits on 1, 2, 3&, 4&
EOF 0x5A  0 1 0 1 1 0 1 0   hits on 1&, 2&, 3, 4
```

The two bytes are bitwise complements (`0xA5 ^ 0x5A = 0xFF`), so the two figures
interlock exactly. In the outro, play EOF on one instrument and SOF on another and
together they fill every eighth. The song ends by closing a frame and opening the next.

### C.4 Lyrics (draft)

```
[Verse 1]
Every story here is a globe in a jar,
every line on it knows where its neighbours are.
I came in late with my first line blank:
made, and changed, and no place to stand.

[Chorus]
Share the tempo, glance at the conductor,
the wire never carries the click.
We each keep the count in our own small clock
and we only look up when we slip.

[Verse 2]
Four small numbers ride on my back:
how sure, how changed, how asked, how late.
What's asked the most and known the least
burns the brightest — that's where the cursor waits.

[Pre-chorus]
It isn't where you were, or where you've gone,
it's the turning in between that counts.

[Hold — no words]

[Chorus 2]  (as Chorus)

[Bridge]
I'm a step north-east of the one before,
I'm the shape the springs agreed,
I'm the gap the dreaming guessed at —
any one of these is me.

[Outro]
Written down in plain words,
small enough to read twice.
```

The bridge names all three endings, because the song is the same on every path.

### C.5 Style line, for any generator or session player

> 120 BPM, 4/4, warm folk-electronica, soft felt four-on-the-floor kick, celesta motif,
> plucked synth arpeggio, banjo, square-wave lead, accordion, two interlocking
> fingerpicked guitars, airy unhurried vocal, strictly steady tempo, no tempo changes,
> 5:14.

---

## D. Stage, cards and globe moments

### D.1 Cast (`stage/art/bp/`)

| Piece | Description |
| --- | --- |
| **The Cursor** | A brass pointing-hand on a compass pivot. It has no face. Its temper is a needle settling: overshoot, then come to rest. |
| **You** | The blank 118 × 178 card from ADDENDUM 2 A.2, with an empty coordinate line. The line fills in at each ending. |
| **The conductor** | A small node with one LED that blinks on the song's beat (`song_bpm`). |
| **Four nodes** | Each node is tinted with one story's accent colour. Their LEDs start off the beat, inside ±50 ms of swing, and lock to the conductor at 11b. |
| **Props** | The brass peg, the tuning fork, and the moth. The moth is an eclosion film: the case splits and the wings unfold. |

### D.2 Flats

- **Graticule arches:** the latitude and longitude wires stand as curved toy-theatre
  arches, in the same tipping style as the sea flats.
- **Springs:** coils that stretch and relax for 10b.
- **Voids:** empty grid squares drawn with dashed edges for 9w, and lit as guesses.

### D.3 Pacing `survey`

The new pacing template runs in three shots, cut on 4-bar phrases:

1. A wide globe.
2. A zoom to the record.
3. An edge trace: the line from this record to the next one draws itself.

### D.4 Globe moments

These play on the book's own globe, not the stage:

- **Step 4:** the five books' paths overlaid on one sphere.
- **Step 9a:** the north-east staircase.
- **Step 10b:** spring relaxation, settling into place.
- **Step 9w:** dashed projections into the voids.
- **The pulse:** the globe pulse runs at 120 throughout.

### D.5 Cards (`me-card`)

Four new cards: the Cursor, You (a blank card that fills in), the conductor, and the
moth.

---

## E. Where the code goes

| File | Change |
| --- | --- |
| `tools/gen_stories.py` | A `BP` definition beside `TT` and the others. Add `FIT["blueprint"]` once the song exists. Add a `SONGS` entry with `offset_s` and `song_bpm: 120`. |
| `books.js` | `BOOKS.blueprint` with `locked: "site:grand"`. Add the essay slot `B`. Leave `STORY_SLUGS` unchanged. |
| `awards.js` | Badges, and the medal **Drawn to Spec**, for blueprint. The grand award's `unlocksFor` emits the `book` row. |
| `app.js` | Refuse to switch to a locked book unless it is in `?story=` dev mode. Draw the locked slot. |
| `stage/scenes/bp.js`, `stage/art/bp/` | 24 stages, plus the cast in D.1. |
| `cards.js` | Add a blueprint accent colour. A cool blueprint cyan, `#9fd4ff`, sets this book apart from the other four. |
| `tools/check_books.mjs` | Validate the new book. The sweep should report 24 stages and no warnings. |

---

## F. Open questions

1. **The song:** will you make `tempo.MP3` from C.2–C.5, or should the plan be rescaled
   to fit a track you already have?
2. **Voice:** should the story stay in the second person, or should the record be a named
   character, as the other four have?
3. **Unlock point:** the grand award (chosen here), or earlier, such as after the first
   medal, with the grand award opening only its epilogue?
4. **A tabletop mode:** a *Tempo Go* where the reader conducts the four nodes into time
   would reuse Tootle Go's catch-on-the-beat code. Left for later.
