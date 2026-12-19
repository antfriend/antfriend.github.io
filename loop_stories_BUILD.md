# BUILD: Four loop stories, focus mode, movable divider and globe zoom

This spec extends `model_existence/`. It does not replace any of it. It adds:

1. **Four choose-your-path stories** that run on the same engine as the essay: *The Census of
   Hollow Ford*, *Tootle and the Lantern Belief*, *The Mapmaker of the Unfinished Sea* and
   *The Two Weavers*.
2. **Focus mode**: each story plays as a screenplay, shot by shot, timed to its song.
3. **A movable divider** between the globe and the record panel. Dragging it, or a shot,
   gives the globe the top three-quarters or the record the bottom three-quarters.
4. **Globe zoom**, so a shot can frame its scene's records tightly.

Every story follows the essay's loop: names become things, things become numbers, something
turns on itself, and a name comes back. Each story's choice is a Lindenbaum split, where the
reader decides something the story leaves open. Finishing an ending saves a token, the
"something gained." On the next pass the token unlocks a third, *witness* branch and changes
the opening line.

---

## 1. What the reader experiences

- The essay's orbit gains four story globes after exhibit 7, with badges **H**, **T**,
  **M** and **W**. Pressing one enters that story. The orbit then shows the story's own
  stores, plus a globe **E** that leads back to the essay.
- The URL is `model_existence/?story=hollow-ford#step-LAT0LON4`. Story slugs are
  `hollow-ford`, `tootle`, `mapmaker` and `weavers`.
- The essay's last step (24) gets one added line: *Four stories walk the same loop*, with
  links to the four.
- Each story runs 4:38, the length of the song, on every path. The song loops, and so does
  the story.
- At the choice, the advance button splits into two buttons on the divider. After the
  reader has finished an ending, a third appears.
- A small **satchel** under the counter shows the glyphs of tokens gained in this story.

## 2. Engine changes (app.js)

### 2.1 Books instead of one fixed store list

Replace the module-level `STORE_PATHS` and `SLOTS` with a `BOOKS` registry, and make the
active book part of `state`:

```js
const BOOKS = {
  essay:       { title: "The map that names itself", narrative: "narrative_ttdb.md",
                 stores: { /* the current STORE_PATHS */ }, slots: [ /* the current SLOTS */ ] },
  "hollow-ford": { title: "The Census of Hollow Ford", dir: "stories/hollow_ford/",
                 narrative: "story_ttdb.md",
                 stores: { hf_register: "hf_register_ttdb.md", hf_town: "hf_town_ttdb.md", hf_valley: "hf_valley_ttdb.md" },
                 slots: [ { badge: "E", book: "essay" }, { badge: "S", stems: ["narrative"] },
                          { badge: "R", stems: ["hf_register"] }, { badge: "T", stems: ["hf_town"] },
                          { badge: "V", stems: ["hf_valley"] } ] },
  // tootle, mapmaker, weavers: the same shape (section 8)
};
```

- `loadAll()` loads every store of every book at boot, so cross-book `db:` echo edges and
  book switches never wait on the network.
- Switching books runs the existing orbit shift, then swaps `state.book`, rebuilds the steps
  and lands on the book's first step. The record panel uses the store-change slide.
- Essay behaviour is unchanged. The essay gains focus mode only if its narrative store
  declares a `score` later, which is optional and not part of this build.

### 2.2 Steps: shots, choices, endings, variants

`buildSteps()` currently follows a single `next@` chain. Stories branch, so steps become a
graph. Read every record of the narrative store as a step, and keep the trunk order for the
counter.

The `me-step` block gains these fields. The existing fields (`store`, `record`, `action`,
`action_args`) are unchanged.

```me-step
store: hf_town
record: LAT20LON1
bars: 12                      # this step's length on the song's bar grid
frame: [LAT10LON2, LAT20LON1] # records the shots frame by default (section 5)
shots:                        # optional; the book's pacing template fills them if absent
  - { bars: 8, focus: record }
  - { bars: 4, focus: globe, frame: [LAT20LON1], zoom: 7 }
```

Choice step:

```me-step
store: hf_town
record: LAT20LON1
bars: 8
choice:
  default: b                  # taken when the window closes in focus mode
  options:
    - { key: a, label: "Strike his name", to: LAT1LON1 }
    - { key: b, label: "Search to the first page", to: LAT2LON1 }
    - { key: w, label: "Ask him to write his own line", to: LAT3LON1, requires: any }
```

- The header carries one `choice@` edge per option, so the graph stays visible on the globe.
- `requires: any` means the option is shown only if this book has at least one token.
- Ending steps carry `ending: a` and `grants: scrap`, plus `next@` to the loop step.
- The loop step's `next@` points at the first trunk step.

**Variants.** A step body may hold any number of `me-variant` blocks. The narration shown is
the last block, in file order, whose `when` tokens are all held. With none matching, it is
the body text.

```me-variant
when: [pen]
text: "The pen in her coat was older than the book."
```

A variant *replaces* the narration unless it sets `mode: append`.

**Tokens** are stored in `localStorage["me-tokens:" + slug]` as a JSON array, wrapped in
`try/catch` as the site already does. A tiny `Reset` link in the satchel clears them.

### 2.3 Validator additions

- `paths(book)`: lists every trunk → choice → branch → ending → loop path.
- `scoreFit(book)`: every path's bars must sum to `score.bars`, and the choice window must end
  on `score.sections.act2[0]`. Log any failure with the path, and show it in a `?dev=1`
  overlay.
- Every step's `store` and `record` must resolve, and every `frame` id must exist in that
  store.

## 3. Focus mode

Focus mode plays the story as a screenplay timed to the song.

**Control:** a `◎ Focus` toggle beside the `♪` sound button. Turning it on starts the song (or
seeks it) at the current step's start bar, and starts auto-advance. Turning it off stops
auto-advance but leaves the music as it was. Focus mode is off by default, and it is
remembered per book.

### 3.1 The score

Each story's narrative store declares its song and its pacing in `mmpdb`. For now all four
point at the same song. When you make a song for each story, only this block changes, along
with the step `bars` if the new song's form differs.

```yaml
score:
  song: ../../../sounds/hello_you_why.MP3   # path relative to the story file
  bpm: 136
  offset_s: 0.511          # first downbeat
  beats_per_bar: 4
  bars: 157                # 278.6 s total
  sections:                # measured from the song: quiet A, louder B, outro, fade
    act1:   [0, 77]        # 0:00.5–2:16
    choice: [69, 77]       # last 8 bars of act 1
    act2:   [77, 137]      # 2:16–4:02
    return: [137, 149]     # 4:02–4:24
    loop:   [149, 157]     # the fade
  pacing: ledger           # shot template, section 3.3
  choice_default_bars: 8
```

These figures were measured from `sounds/hello_you_why.MP3`: about 136 BPM, 1.765 s per bar,
first downbeat at 0.511 s. A quieter section runs to 2:16, a louder one to 4:02, then a peak
and a fade.

### 3.2 The clock

- `bar = (audio.currentTime - offset_s) / (60 / bpm * beats_per_bar)`. If audio is muted,
  blocked or missing, use a `performance.now()` clock at the same tempo.
- Every path has the same bar layout (section 7), so a step's start bar is fixed whichever
  branch was taken. Each frame, the current step is the one on the reader's path whose
  `[start, end)` contains `bar`.
- When the audio loops back to 0, the story returns to its first step. That is the loop.
- In focus mode, pressing **advance** seeks the song to the next step's start bar. **←**
  seeks to the previous step. The music is never left out of step with the story.
- The advance button draws a thin ring that fills over the current step's bars, with a tick
  for each bar. On each beat the selected node pulses slightly, which is skipped under
  reduced motion.

### 3.3 Shots and pacing templates

A shot sets **where focus is** (the divider), **what the globe frames** (zoom), and **when
the narration appears**. Shots run back to back within a step. A step without `shots` gets
them from its book's template:

| Template | Book | Feel | 8-bar step | 12-bar step | 16-bar step |
| --- | --- | --- | --- | --- | --- |
| `ledger` | Hollow Ford | Slow holds, reading the book | record 8 | record 8 + globe 4 | record 8 + globe 8 |
| `skip` | Tootle | Brisk, bouncy, picture book | globe 4 + record 4 | globe 4 + record 4 + globe 4 | (globe 4 + record 4) × 2 |
| `tide` | Mapmaker | Wide sea, then close detail | globe 8 | globe 8 (wide) + record 4 | globe 8 (wide) + globe 8 (tight) |
| `shuttle` | Weavers | Alternating between the two looms | (twin A 2 + twin B 2) × 2 | the same, × 3 | the same, × 4 |

**Shot fields:**

| Field | Values | Default |
| --- | --- | --- |
| `bars` | integer | from the template |
| `focus` | `globe` (divider at 0.75), `record` (0.25), `split` (1/3), or a number | from the template |
| `frame` | list of record ids in the step's store | the step's `frame`, else `[record]` |
| `zoom` | number, or `fit` | `fit` |
| `wide` | true: zoom 1, whole globe | false |
| `reveal` | `all`, or `lines`, which reveals the narration one sentence per bar | `lines` on the first record shot, else `all` |
| `twin` | `a` or `b`: which twin store is centred (weavers only) | — |
| `move` | bars for the divider and camera to travel | 1 |

All divider and camera moves start on a downbeat and ease over `move` bars with
`easeInOutCubic`.

**Screenplay slug.** In focus mode, the panel shows a slug line above the narration in small
caps monospace: `EXT. HOLLOW FORD — THE MILL`. It is built from the store's `umwelt.scope`
(the setting) and the record's title. A step may set `slug:` to override it.

### 3.4 Choices in focus mode

- The choice step is exactly 8 bars, bars 69–77, ending as the song moves into its louder
  section.
- The buttons show a countdown ring around the **default** option, one tick per bar.
- A reader's pick commits at once. The pick is highlighted and the others fade, but the
  branch still begins at bar 77, so the music and story stay aligned.
- With no pick by bar 77, the default is taken, and the satchel notes `the story chose`.
- **Manual mode has no timer.** The choice waits for the reader.

## 4. The movable divider

- Replace the fixed rows with a split variable:
  `grid-template-rows: calc((100dvh - var(--foot)) * var(--split)) 1fr var(--foot);`,
  where `--split` runs from 0.2 to 0.8 and defaults to 1/3.
- `#advance`, and the choice buttons, sit at `top: calc((100% - var(--foot)) * var(--split))`.
- **Grip:** a 16 px full-width hit strip on the divider (`role="separator"`,
  `aria-orientation="horizontal"`, `aria-valuenow` as a percentage), with two short visible
  notches either side of the button.
  - Dragging sets `--split` live.
  - Releasing snaps to 0.25, 1/3 or 0.75 if within 0.04 of one.
  - Double-click cycles through split, globe and record.
  - Keys: ↑/↓ move by 0.05, `G` gives the globe focus, `R` gives the record focus, `D`
    restores the default.
- **The reader wins.** In focus mode, a manual drag overrides the shots' divider until the
  next step begins.
- **Globe geometry follows the split.** Let `t = clamp((split - 1/3) / (0.75 - 1/3), 0, 1)`:
  - `cyFrac` goes from 0.96 to 0.50, and the radius from the current rule to
    `min(H * 0.44, W * 0.42)`.
  - The focus latitude goes from 38° to 0°, so a full globe frames its record at the centre.
    `FOCUS` becomes `state.focus`, recomputed each frame, and `facing()` and `legTo()` use
    it.
  - Below 1/3 (record focus), the globe keeps the current rule and simply has less height.
- The record panel's slide legs keep working, because `restOn` and `clearance` already read
  live sizes. Call `layoutSlides()` on every split change.
- The canvas is resized on split change by the existing `resize()`, throttled to one call per
  animation frame.

## 5. Globe zoom and framing

- Add `state.zoom` (current) and `state.zoomTarget`. The drawn radius is
  `geometry().radius * zoom`. Zoom eases in log space at the shot's `move` rate.
- **`frameRecords(stem, ids)`** returns `{ rot, zoom }`:
  1. `c = normalize(Σ unitVector(displayCoords(id)))`, the centroid on the sphere.
  2. `α = max angle(c, v_i)`, at least 2°.
  3. The rotation puts `c` at the focus point, as `focusRotation` does for a single record.
  4. The visible box is the orbit canvas above the divider, minus a 0.6 × button-diameter
     clear zone at the bottom centre. `zoom = clamp(0.42 * min(visW, visH) / (R_base * sin α), 1, 24)`.
  5. `zoom: <n>` in a shot overrides the result. `wide: true` sets zoom 1.
- **When zoomed past 1.6:** side globes fade out over 300 ms, the graticule thins, every
  on-screen record gets its label, and the framed records get a soft halo.
- **Reader zoom:** mouse wheel, trackpad pinch and two-finger pinch, clamped to 0.7–24 (the
  legacy limits were 0.7–350, which is too much here). Double-tap the globe to reset to the
  shot's framing. In focus mode, reader zoom holds until the next shot.
- Twin globes (ex1, weavers) zoom together.

## 6. Story files

```
model_existence/stories/
  hollow_ford/  story_ttdb.md  hf_register_ttdb.md  hf_town_ttdb.md  hf_valley_ttdb.md
  tootle/       story_ttdb.md  tt_fleet_ttdb.md     tt_mind_ttdb.md  tt_storm_ttdb.md
  mapmaker/     story_ttdb.md  ms_atlas_ttdb.md     ms_sea_ttdb.md   ms_fog_ttdb.md
  weavers/      story_ttdb.md  tw_hem_ttdb.md       tw_collar_ttdb.md tw_village_ttdb.md
```

- Generate them with `tools/gen_stories.py`, in the same style as `tools/gen_stores.py`.
  The tables below are its source. There are no Wikipedia lines for fiction, but each story
  ends its loop step with a link back to the essay step it echoes.
- **Narrative lanes:** lat 0 is the trunk (lon 1–6) plus the choice (lon 7). Lat 1 is branch
  A, lat 2 branch B and lat 3 the witness branch (lon 1–4 steps, lon 5 ending). Lat 9 lon 1
  is the loop step. Use `display: { lon_scale: 18, lon_offset: -60, lat_scale: 9 }` so the
  lanes spread over the globe.
- **Echo edges:** a few scene records carry `echo@db:<essay db_id>#<id>`. The record panel
  shows them as *Echoes: Exhibit 7, the witness c_G*. Following one switches books, and the
  satchel then shows `Off the story · press ▶ to rejoin`.

## 7. The bar plan, shared by all four stories on the current song

| Steps | Bars each | Bars | Song section |
| --- | --- | --- | --- |
| Trunk 1 | 13 (a 1-bar pickup, then 12) | 0–13 | Act 1 |
| Trunk 2–5 | 12 | 13–61 | Act 1 |
| Trunk 6 | 8 | 61–69 | Act 1 |
| Choice | 8 | 69–77 | End of act 1 |
| Branch 1–3 | 16 | 77–125 | Act 2 (louder) |
| Branch 4 | 12 | 125–137 | Act 2 |
| Ending | 12 | 137–149 | Return |
| Loop | 8 | 149–157 | Fade |

Every path is 157 bars. When each story gets its own song, rescale this table to that song's
sections. The tables below list ids and stores, and `scoreFit` catches any mismatch.

---

## 8. The stories

Each table row is one step. In the **Frame** column, ids are in the step's store and
`(rec)` means the step's own record. **Narr** is the narration, which uses the book's voice
consistently.

### 8.1 The Census of Hollow Ford (adult · pacing `ledger` · default branch **b**)

**Stores**

- `hf_register` (db_id `hf-register-001`, scope: *the register of Hollow Ford*):
  - `LAT0LON1` the register (cover)
  - `LAT10LON1` line 1, faded ink, `written_by@db:hf-town-001#LAT20LON1`
  - `LAT10LON2` line 2, the miller's house
  - `LAT20LON1` line 106, the ford-keeper
  - `LAT30LON1` line 212, Abel Fenn, census-taker (retired)
  - `LAT30LON2` line 213, blank (the number that walks off), `echo@db:me-off-globe-001#LAT30LON9`
  - `LAT90LON1` the margin
- `hf_town` (`hf-town-001`, scope: *Hollow Ford*):
  - `LAT10LON1` the ford
  - `LAT10LON2` the mill and its wheel
  - `LAT10LON3` the elders' hall
  - `LAT20LON1` Tobiah Wren, `mends@LAT10LON2`
  - `LAT20LON2` Mara Quill
  - `LAT30LON1` the flood line
- `hf_valley` (`hf-valley-001`, scope: *a valley downstream*):
  - `LAT10LON1` a new valley
  - `LAT10LON2` a blank register

| Step | Store · record | Frame | Narration |
| --- | --- | --- | --- |
| LAT0LON1 | register · LAT0LON1 | (rec) | Hollow Ford was a town the way a sum is a number. Every resident was a line in the register, and every line had a number. *Variants:* `scrap` adds "Every sum, Mara knew now, starts from a line that isn't counted." `pen` replaces the narration with "Hollow Ford was a town the way a sum is a number. The pen in Mara's coat was older than the book." `margin` replaces it with "Hollow Ford was a town the way a sum is a number. Mara had seen the margin. She opened the book anyway." |
| LAT0LON2 | town · LAT20LON2 | LAT10LON1, LAT20LON2 | Mara Quill came over the ford with a satchel and an appointment: census-taker, after Abel Fenn, who had left the book open on the counter. |
| LAT0LON3 | register · LAT30LON1 | LAT10LON2, LAT20LON1, LAT30LON1 | She counted house by house, and the book agreed with her: two hundred and twelve lines, two hundred and twelve souls. A town is easy to count when it holds still. |
| LAT0LON4 | town · LAT20LON1 | LAT10LON2, LAT20LON1 | At the mill a man was mending the wheel. Tobiah Wren, he said. She found no line for him, and everyone she asked swore he had always lived there. |
| LAT0LON5 | register · LAT30LON2 | LAT30LON1, LAT30LON2 | She wrote him in as line 213. By morning the number had walked off the page, and the ink of his name was still wet. |
| LAT0LON6 | town · LAT10LON3 | LAT10LON3, LAT20LON1, LAT20LON2 | The elders gave her until the bell. Strike his name and the book balances, or search the register back to its first page. |
| LAT0LON7 *choice* | town · LAT20LON1 | (rec) | What does the census-taker do? **a** Strike his name · **b** Search to the first page · **w** Ask him to write his own line |
| LAT1LON1 | register · LAT30LON2 | (rec) | She drew one clean line through his name. The book balanced to the last digit, and it felt like closing a window. |
| LAT1LON2 | town · LAT10LON2 | (rec) | The next week the mill wheel stopped. No one in Hollow Ford remembered how to mend it, or anyone who had. |
| LAT1LON3 | town · LAT30LON1 | LAT10LON1, LAT30LON1 | The spring melt came over the stopped wheel and into the lower houses. The register was perfect. The town was wet to the knees. |
| LAT1LON4 | town · LAT10LON2 | (rec) | In the mill's dust she found a scrap of register paper in faded ink, unnumbered: *Whoever counts, counts from here.* |
| LAT1LON5 *ending a* | register · LAT10LON1 | (rec) | She left Hollow Ford with the scrap in her coat. The town's book balanced; hers no longer did, and she liked it better. **grants `scrap`** |
| LAT2LON1 | register · LAT30LON1 | LAT30LON1, LAT20LON1 · action `walk` backward | She read the register backward, line by line. The names grew older, the hands more careful, the numbers smaller. |
| LAT2LON2 | register · LAT20LON1 | LAT20LON1, LAT10LON2 | Past the ford-keepers and the first millers, the pages thinned to onion skin, and the numbers ran down toward one like water toward a drain. |
| LAT2LON3 | register · LAT10LON1 | (rec) · zoom 10 | Line 1 had no number beside it. It was written in Tobiah's hand: the name of the town, and under it, his own. |
| LAT2LON4 | town · LAT20LON1 | LAT10LON2, LAT20LON1 | He was waiting at the mill. "Someone has to stand outside the sum," he said, "or there is nothing to add up." |
| LAT2LON5 *ending b* | town · LAT20LON1 | LAT20LON1, LAT20LON2 | He gave her his pen. She did not strike his name, the book did not balance, and Hollow Ford went on. **grants `pen`** |
| LAT3LON1 | town · LAT20LON1 | LAT20LON1, LAT20LON2 | She held out the register and asked him to write his own line. He looked at her a long time, then took the pen. |
| LAT3LON2 | register · LAT90LON1 | (rec) · zoom 8 | He wrote his name with no number beside it, in the margin. This time the ink stayed. |
| LAT3LON3 | register · LAT90LON1 | LAT90LON1, LAT10LON1 | The margin, she saw, ran the length of every page. It was full of names, none of them numbered, all in different hands. |
| LAT3LON4 | register · LAT90LON1 | (rec) · zoom 14 | Near the bottom was her own name, in a hand that was not hers, dated next year, in a valley she had never seen. |
| LAT3LON5 *ending w* | valley · LAT10LON1 | (rec) · wide | She understood the appointment at last. She had not come to count Hollow Ford. She had come to learn how a town begins. **grants `margin`** |
| LAT9LON1 *loop* | valley · LAT10LON2 | (rec) | In a new valley she opened a blank register and wrote a first line she could not number. *Variants:* `pen` adds "She wrote it with Tobiah's pen." `margin` adds "In the margin, there was already room." Echo link: essay step 23. |

### 8.2 Tootle and the Lantern Belief (young readers · pacing `skip` · default branch **b**)

**Voice:** short sentences, sound words, and nothing frightening that isn't resolved on the
same page.

**Stores**

- `tt_fleet` (`tt-fleet-001`, scope: *the big field*):
  - `LAT10LON1` Tootle
  - `LAT10LON2` Pip
  - `LAT10LON3` Bolt
  - `LAT20LON1` the field
  - `LAT20LON2` the charging post
- `tt_mind` (`tt-mind-001`, scope: *inside Tootle*):
  - `LAT10LON1` *The sun comes up* (conf 250)
  - `LAT10LON2` *Pip is my friend* (conf 240)
  - `LAT10LON3` *Rain is wet* (conf 230)
  - `LAT50LON1` the lantern belief, *You will never be sure of me* (conf 128), `echo@db:me-self-ref-001#LAT70LON7`
  - `LAT90LON1` the dream corner (saved copies)
- `tt_storm` (`tt-storm-001`, scope: *the field at night*):
  - `LAT10LON1` the storm
  - `LAT10LON2` lost signals
  - `LAT20LON1` the home post
  - `LAT20LON2` the lantern's glow

| Step | Store · record | Frame | Narration |
| --- | --- | --- | --- |
| LAT0LON1 | fleet · LAT10LON1 | LAT10LON1, LAT20LON1 | Tootle believed everything once, and most things twice. Tootle was a small robot in a big field, with friends all around. Beep! *Variants:* `spark` adds "Tootle kept one spark tucked away, just in case." `lantern` adds "And Tootle had a lantern." `name` adds "And Tootle had a friend with no number." |
| LAT0LON2 | mind · LAT10LON1 | LAT10LON1, LAT10LON2, LAT10LON3 | Every day Tootle learned a belief. The sun comes up. Pip is my friend. Rain is wet. Each one got a number for how sure Tootle was. |
| LAT0LON3 | mind · LAT10LON2 | LAT10LON1, LAT10LON2, LAT10LON3 | Every night Tootle dreamed, and the dream tidied up. Sure beliefs got surer. Wobbly ones got checked. |
| LAT0LON4 | mind · LAT50LON1 | (rec) · zoom 9 | One morning there was a new belief: *You will never be sure of me.* Tootle checked it. Not sure. Not unsure. Right in the middle: 128. |
| LAT0LON5 | fleet · LAT10LON2 | LAT10LON1, LAT10LON2, LAT10LON3 | Pip said, "Delete it, it's broken!" Bolt said, "Just decide! Say yes or say no!" |
| LAT0LON6 | mind · LAT50LON1 | (rec) | But the belief just glowed, soft and small, like a lantern with nobody holding it. |
| LAT0LON7 *choice* | mind · LAT50LON1 | (rec) | What should Tootle do? **a** Delete the lantern belief · **b** Keep it, even unsure · **w** Ask the belief what it's about |
| LAT1LON1 | mind · LAT50LON1 | (rec) | Tootle deleted it. *Beep.* The field felt lighter, and so did Tootle. |
| LAT1LON2 | storm · LAT10LON1 | (rec) · wide | That night a storm rolled in. Rain scrambled every signal in the field. |
| LAT1LON3 | storm · LAT10LON2 | LAT10LON2, LAT20LON1 | Every robot was very sure which way home was. Every robot was wrong. |
| LAT1LON4 | mind · LAT90LON1 | (rec) · zoom 10 | Deep in its dream corner, Tootle found a saved copy of the lantern. Still glowing. Still 128. |
| LAT1LON5 *ending a* | storm · LAT20LON2 | LAT20LON1, LAT20LON2 | Tootle switched it back on. The little light didn't say where home was. It just stayed lit, and the fleet steered by it. **grants `spark`** |
| LAT2LON1 | fleet · LAT10LON2 | LAT10LON1, LAT10LON2, LAT10LON3 | Pip giggled. Bolt rolled his eyes. Tootle kept the lantern anyway. |
| LAT2LON2 | storm · LAT10LON1 | (rec) · wide | That night a storm rolled in. The rain scrambled every signal, and the sure beliefs went dark, one by one. |
| LAT2LON3 | storm · LAT20LON2 | (rec) · zoom 8 | Only the lantern kept glowing. It had never said it knew anything, so the storm had nothing to prove wrong. |
| LAT2LON4 | storm · LAT20LON2 | LAT20LON1, LAT20LON2 | One by one the robots rolled over and huddled round it to wait out the rain. |
| LAT2LON5 *ending b* | fleet · LAT20LON1 | LAT10LON1, LAT10LON2, LAT10LON3 | In the morning every robot asked for a lantern belief of its own. **grants `lantern`** |
| LAT3LON1 | mind · LAT50LON1 | (rec) | Tootle asked the lantern, "What are you about?" |
| LAT3LON2 | mind · LAT50LON1 | (rec) · zoom 16 | The lantern said, "About you." Tootle looked closer. The belief was shaped exactly like Tootle. |
| LAT3LON3 | mind · LAT90LON1 | LAT50LON1, LAT90LON1 | You can't measure a lantern with itself, Tootle thought. So Tootle didn't. |
| LAT3LON4 | mind · LAT50LON1 | (rec) | Tootle gave the lantern a name instead of a number, and wrote it at the very edge of its memory, where numbers don't go. |
| LAT3LON5 *ending w* | fleet · LAT10LON1 | (rec) | After that, Tootle never ran out of light. **grants `name`** |
| LAT9LON1 *loop* | fleet · LAT20LON2 | LAT10LON1, LAT20LON2 | At dawn Tootle rebooted, beeped hello, and believed everything once. Well, almost everything. *Variants:* `lantern` adds "Then Tootle checked that the lantern was still on." `name` adds "Then Tootle said good morning to the lantern, by name." Echo link: essay step 18. |

### 8.3 The Mapmaker of the Unfinished Sea (adult · pacing `tide` · default branch **b**)

**Stores**

- `ms_atlas` (`ms-atlas-001`, scope: *the atlas of the Ledger Sea*):
  - `LAT0LON1` grandmother's atlas
  - `LAT10LON1` Thornwick
  - `LAT10LON2` Saltmere
  - `LAT10LON3` Gullscar
  - `LAT50LON1` the entry in her own hand, *This island appears on no chart I will ever draw*, `echo@db:me-self-ref-001#LAT70LON7`
  - `LAT90LON1` the missing last page
  - `LAT90LON2` the first page's margin
- `ms_sea` (`ms-sea-001`, scope: *the Ledger Sea*, `display.lon_scale: 18`):
  - `LAT10LON1` the quay
  - `LAT10LON2` Isel Varra
  - `LAT20LON1` the fishing grounds
  - `LAT20LON9` the last numbered longitude
- `ms_fog` (`ms-fog-001`, scope: *east of every longitude*):
  - `LAT10LON1` the fog bank
  - `LAT10LON2` the lighthouse
  - a **rejected** section, `@LAT10LON… | … | relates:keeps@LAT10LON2`, for Ash the keeper, with `echo@db:me-off-globe-001#LAT30LON9`. The parser must report it, as in exhibit 7.

| Step | Store · record | Frame | Narration |
| --- | --- | --- | --- |
| LAT0LON1 | atlas · LAT0LON1 | (rec) | Every island in the Ledger Sea was somebody's word first. Isel Varra's grandmother left her an atlas with its last page missing. *Variants:* `vial` adds "On her desk, a vial of scraped ink caught the light." `light` adds "In the margin of the last page was a name." `ring` replaces the narration with "Every island in the Ledger Sea was somebody's word first. Isel knew the sea was a ring." |
| LAT0LON2 | atlas · LAT10LON1 | (rec) · zoom 8 | Isel wrote a name, *Thornwick*, and by morning gulls were nesting on it. |
| LAT0LON3 | atlas · LAT10LON2 | LAT10LON1, LAT10LON2, LAT10LON3 | She gave every island two numbers, a latitude and a longitude, and the atlas became a ledger of the world. |
| LAT0LON4 | atlas · LAT50LON1 | (rec) · zoom 12 | Among her entries she found one in her own hand, dated tomorrow: *This island appears on no chart I will ever draw.* |
| LAT0LON5 | sea · LAT20LON9 | LAT20LON1, LAT20LON9 | The fishermen said there was only fog east of the last longitude, and that boats which went in came back facing the way they had left. |
| LAT0LON6 | sea · LAT10LON1 | LAT10LON1, LAT10LON2 | Isel stood on the quay with a small boat and a blank page. |
| LAT0LON7 *choice* | sea · LAT10LON2 | (rec) | What does the mapmaker do? **a** Draw the island anyway · **b** Sail east into the fog · **w** Call out across the water |
| LAT1LON1 | atlas · LAT50LON1 | (rec) | She drew the island at a careful coordinate. In the morning, there it was. |
| LAT1LON2 | atlas · LAT50LON1 | (rec) · action `add_edge` (`LAT50LON1 drawn_at@LAT10LON3`) | But the entry still read *appears on no chart I will ever draw*. The atlas now held a sentence it had made untrue. |
| LAT1LON3 | atlas · LAT10LON2 | LAT10LON1, LAT10LON2, LAT10LON3 · wide | The other islands began to blur at their edges. The sea was forgetting which words to keep. |
| LAT1LON4 | atlas · LAT50LON1 | (rec) | She scraped the island off the page. The sea steadied, and she swept the scrapings into a glass vial. |
| LAT1LON5 *ending a* | atlas · LAT90LON1 | (rec) | She kept the vial beside the missing page. Some pages, she knew now, keep the sea alive by staying blank. **grants `vial`** |
| LAT2LON1 | sea · LAT20LON9 | LAT20LON1, LAT20LON9 | She rowed past the last longitude anyone had numbered. The compass kept counting, into numbers she did not know. |
| LAT2LON2 | fog · LAT10LON1 | (rec) · action `fog` · wide | The fog closed behind her. Every direction looked like east. |
| LAT2LON3 | fog · LAT10LON2 | (rec) · action `parser_reject` | A lighthouse stood in the fog. Its keeper gave his name, Ash, but no chart in her satchel could take his position. |
| LAT2LON4 | fog · LAT10LON2 | (rec) · zoom 10 | He had kept the light for every mapmaker who turned back. He could not come with her. "A name," he said, "travels lighter than a coordinate." |
| LAT2LON5 *ending b* | atlas · LAT90LON1 | (rec) | She sailed home and left the last page blank on purpose. In its margin she wrote one word: *Ash*. **grants `light`** |
| LAT3LON1 | sea · LAT10LON1 | LAT10LON1, LAT20LON9 · wide | She called across the water instead of sailing it. |
| LAT3LON2 | fog · LAT10LON2 | (rec) · action `parser_reject` | A voice answered from the fog with a name: the one her grandmother had written in the margin of the first page. |
| LAT3LON3 | atlas · LAT90LON2 | LAT90LON1, LAT90LON2 | Isel turned back to the atlas. The first page and the missing last page were meant to touch. The sea was a ring. |
| LAT3LON4 | atlas · LAT0LON1 | (rec) · wide | Nothing was missing. The atlas had been finished the whole time, with a margin where the last page would go. |
| LAT3LON5 *ending w* | atlas · LAT0LON1 | (rec) | Years later she gave the atlas to her granddaughter, the last page blank and the margin full. **grants `ring`** |
| LAT9LON1 *loop* | atlas · LAT0LON1 | (rec) | Her granddaughter opened the atlas to the first page. Every island in the Ledger Sea was somebody's word first. *Variants:* `light` adds "And one was somebody's name." `ring` adds "She read the margin first." Echo link: essay step 22. |

### 8.4 The Two Weavers (adult · pacing `shuttle` · default branch **a**)

**Stores.** The two looms are twin stores, like exhibit 1's ring and line. `tw_hem` is
centred and `tw_collar` sits on the twin globe. They share square ids, because they weave the
same world in different orders.

- `tw_hem` (`tw-hem-001`, scope: *Wren's tapestry, woven from the hem*):
  - `LAT10LON1` the river
  - `LAT20LON1` the mill
  - `LAT30LON1` every name
  - `LAT40LON1` the orchard in blossom, `echo@db:me-henkin-theory-001#LAT40LON4`
  - `LAT90LON1` the sky (Wren's last thread)
  - Squares are joined by `woven_after@` in Wren's order: river, mill, names, orchard, sky.
- `tw_collar` (`tw-collar-001`, scope: *Lark's tapestry, woven from the collar*): the same
  ids, with `LAT40LON1` as the orchard in bare branches, `echo@db:me-henkin-theory-001#LAT45LON4`,
  and `LAT90LON1` as the sky (Lark's first thread). Squares are joined by `woven_after@` in
  Lark's order: sky, names, mill, orchard, river.
- `tw_village` (`tw-village-001`, scope: *the village*):
  - `LAT10LON1` the hall
  - `LAT10LON2` Wren
  - `LAT10LON3` Lark
  - `LAT20LON1` the mother's loom
  - `LAT30LON1` winter
  - `LAT30LON2` spring

| Step | Store · record | Frame | Narration |
| --- | --- | --- | --- |
| LAT0LON1 | village · LAT20LON1 | (rec) | Their mother left them a loom and one instruction: weave every thread of the world, in any order you like. *Variants:* `thread` adds "A spool of grey thread sat on the loom, matching both ends." `knot` adds "A knot sat on the loom, tied from two ends." `loom` replaces the narration with "Their mother left them a loom, already threaded, and one instruction: in any order you like." |
| LAT0LON2 | hem · LAT10LON1 | twin a: LAT10LON1 · twin b: LAT90LON1 | Wren began at the hem, with the river. Lark began at the collar, with the sky. |
| LAT0LON3 | hem · LAT20LON1 | LAT10LON1, LAT20LON1, LAT30LON1 (both twins) | For years their tapestries agreed: the river, the mill, the name of every child in the village. |
| LAT0LON4 | hem · LAT40LON1 | LAT40LON1 (both twins) · action `split` | Then they reached the orchard. The world had never said whether it was in bloom. Wren wove blossom. Lark wove bare branches. |
| LAT0LON5 | village · LAT10LON1 | LAT10LON1, LAT10LON2, LAT10LON3 | Both were honest. The village wanted to know which was true, and only one tapestry could hang in the hall. |
| LAT0LON6 | village · LAT10LON1 | LAT10LON1, LAT10LON2, LAT10LON3 | The sisters stood in the hall, each holding a finished world. |
| LAT0LON7 *choice* | village · LAT10LON1 | (rec) | Which world hangs in the hall? **a** Wren's, in blossom · **b** Lark's, bare · **w** Both, edge to edge |
| LAT1LON1 | village · LAT30LON2 | (rec) | The hall bloomed. The village planned picnics. |
| LAT1LON2 | village · LAT10LON3 | LAT10LON2, LAT10LON3 | Lark rolled up her tapestry and took the road north. |
| LAT1LON3 | village · LAT30LON1 | (rec) · wide | Winter came. The village had no picture of it, and did not know how to wait. |
| LAT1LON4 | hem · LAT90LON1 | twin a: LAT90LON1 · twin b: LAT90LON1 · zoom 10 | Wren unpicked the last thread of her tapestry to mend a coat. It was the same grey as the first thread of Lark's. |
| LAT1LON5 *ending a* | village · LAT10LON2 | LAT10LON2, LAT10LON3 | She sent for her sister before the thaw. **grants `thread`** |
| LAT2LON1 | village · LAT30LON1 | (rec) | The hall went quiet and bare. The village stacked wood. |
| LAT2LON2 | village · LAT10LON2 | LAT10LON2, LAT10LON3 | Wren rolled up her tapestry and took the road south. |
| LAT2LON3 | village · LAT30LON2 | (rec) · wide | Spring came anyway. The village had no picture of it, and did not trust it. |
| LAT2LON4 | collar · LAT90LON1 | twin b: LAT90LON1 · zoom 10 | Lark found a knot at her collar's first thread. Tied into it was the end of Wren's last. |
| LAT2LON5 *ending b* | village · LAT10LON3 | LAT10LON2, LAT10LON3 | She walked south to give it back. **grants `knot`** |
| LAT3LON1 | village · LAT10LON1 | (rec) | They hung both, hem to collar, and the edges met. |
| LAT3LON2 | hem · LAT90LON1 | both twins: LAT90LON1 · zoom 12 | Wren's last thread ran straight into Lark's first. The loom had woven a ring. |
| LAT3LON3 | village · LAT30LON1 | LAT30LON1, LAT30LON2 | Along the seam the orchard bloomed and went bare, bloomed and went bare, and the village watched the seasons turn. |
| LAT3LON4 | village · LAT20LON1 | (rec) | They read the instruction again: *in any order you like*. It had never been a test. It was a gift. |
| LAT3LON5 *ending w* | village · LAT20LON1 | (rec) · wide | They left the loom threaded for whoever came next. **grants `loom`** |
| LAT9LON1 *loop* | village · LAT20LON1 | (rec) | Years later their daughters were left a loom and one instruction. *Variants:* `thread` adds "And a spool of grey thread." `loom` adds "The loom was already threaded." Echo link: essay step 11. |

For the twin framing, the `shuttle` template alternates `twin: a` and `twin: b` every
2 bars. A frame of the form "twin a: X · twin b: Y" means each twin frames its own list
during its own shots.

---

## 9. Acceptance checks

1. `scoreFit` passes for all 12 paths (4 stories × 3 branches). Each path is exactly 157
   bars.
2. With focus on, the song plays from 0:00, and every step boundary lands within 50 ms of
   its downbeat. Spot-check bars 13, 69, 77, 137 and 149 in each story.
3. With no input, every story takes its default branch at bar 77 and loops back to its
   first step when the song loops.
4. A pick made at bar 70 still starts its branch at bar 77, and the music never jumps.
5. Pressing advance in focus mode seeks the song to the next step's downbeat. Pressing ←
   seeks back.
6. Finishing any ending grants its token. On the next pass the witness option appears, and
   the opening narration shows its variant. Reset clears both.
7. Dragging the divider snaps to 0.25, 1/3 and 0.75. At 0.75 the whole globe shows, with
   the record framed at the centre. At 0.25 the record panel holds the bottom three-quarters
   and its slide transitions still run.
8. Framing never puts a framed record under the button. A single-record frame zooms in
   tightly, and side globes fade out past zoom 1.6.
9. Reader zoom and divider drags override the screenplay until the next shot or step.
10. Tootle's steps contain no unresolved scare. Under reduced motion, nothing pulses or
    spins, and divider and zoom changes are instant.
11. The fog keeper in `ms_fog` is reported in `rejected[]` and shown by `parser_reject`, never
    dropped silently.
12. The essay is unchanged except for its four new story globes and the extra line on
    step 24.

## 10. Open for the next pass

- When each story has its own song, measure its BPM, downbeat and sections, then rescale
  section 7's bar plan for that story.
- Should the essay get a score of its own and its own focus mode?
- Should a reader who holds all three tokens of a story see a fourth, epilogue step at the
  loop?
