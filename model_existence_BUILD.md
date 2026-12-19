# BUILD: The map that names itself — interactive essay app

Build spec for a new one-page app at `model_existence/` in the antfriend.github.io site.
It walks a reader through the essay *The map that names itself*: Model Existence,
Completeness, Compactness, Gödel numbering, the First Incompleteness Theorem,
nonstandard models, and back. The reader moves through the walk with one large button,
and the walk loops.

Source essay: https://claude.ai/artifact/ANFWDYem2gbZ1PCNnGx7aJ (the narration below is
condensed from it; the essay is the reference if a passage needs more).

---

## 1. Ground rules

- No dependencies and no build step, the same as the rest of the site. Plain HTML, CSS and
  one ES module.
- Do **not** import `js/index.js` or `js/index-ttdb.js`. Both bind to DOM ids when they load.
  Copy the named functions listed below into `model_existence/app.js` instead, and keep a
  comment above each one saying where it came from.
- You may import `../js/latex-renderer.js` (`renderLatex`) for the formulas, as
  `js/index.js` does.
- Every store is a valid TTDB file per TTDB-RFC-0001: title line, `mmpdb` block, `cursor`
  block, then records separated by `---`.
- Respect `prefers-reduced-motion`: no slides or spins, just instant swaps and a crossfade.

## 2. Files

```
model_existence/
  index.html               one page, three regions (orbit, button, record panel)
  app.css
  app.js                   ES module
  narrative_ttdb.md        the walk itself, as a TTDB store (section 6)
  stores/
    ex1_ring_ttdb.md
    ex1_line_ttdb.md
    ex2_henkin_theory_ttdb.md
    ex3_term_model_ttdb.md
    ex4_finite_window_ttdb.md
    ex5_coded_store_ttdb.md
    ex6_self_reference_ttdb.md
    ex7_off_the_globe_ttdb.md
```

Add one record to `index_ttdb.md` later, once the app works. That isn't part of this build.

## 3. Layout

```
+--------------------------------------------------+
|  (o)  (o) (O)  [  CENTER GLOBE  ]  (O) (o)  (o)  |   top third: orbit of TTDBs
|               [ upper face shows ]               |
|---------------------( >> )-----------------------|   divider + advance button
|                                                  |
|        record panel: narration + record          |   bottom two thirds
|        (slides in the globe's direction)         |
|                                                  |
+--------------------------------------------------+
```

- `body` is a full-viewport CSS grid: `grid-template-rows: 1fr 2fr`. Use `100dvh`, and don't
  let the page scroll. The record panel scrolls inside itself.
- **Orbit region** (row 1): one `<canvas id="orbit">` filling the row.
- **Record region** (row 2): `<section id="recordView">` holding `.record-track`. This is the
  same structure as the main site's `#recordView`.
- **Advance button**: `<button id="advance">`, absolutely positioned at the divider's centre
  (`left: 50%; top: 33.333%; transform: translate(-50%, -50%)`). Diameter
  `clamp(72px, 12vmin, 128px)`, `z-index` above both regions. It is a circle with an arrow
  glyph and a small step counter under the glyph (`7 / 24`). Its `aria-label` is
  `Next: <title of next step>`.
- Portrait and mobile use the same thirds. Only the sizes change.

## 4. Top third: the orbit of TTDBs

Port the legacy multi-globe browser from `js/index.js`:

| Port this | From `js/index.js` | Change |
| --- | --- | --- |
| Side globes | `buildDbSideGlobes`, `drawDbSideGlobes` | The badge is the exhibit number (`1`–`7`, `N` for the narrative store). Side globes sit on `y = orbitH * 0.5`. |
| Store switch animation | `easeInOutCubic`, `animateDbShift`, `startDbShiftAndLoad` | On arrival, load the next store from cache rather than calling `loadDb` (section 7). |
| Globe rotation | `projectPoint`, `angleDelta`, `animateGlobe`, `drawGraticule`, `drawVisibleLine` | Unchanged. |
| Centring | `centerOnSelected` | Replaced by `focusOnSelected` (below). |

The order of the orbit is: `N, 1, 2, 3, 4, 5, 6, 7`, where exhibit 1 is the ring/line pair
(see below). Clicking a side globe jumps the narrative to the first step that uses that
store.

**Centre globe geometry.** The centre globe is larger than the strip it sits in, and its
lower part is hidden behind the record panel:

```js
const CENTER = { cyFrac: 0.96, radiusFrac: 0.88, maxWidthFrac: 0.30 };
// cy = orbitH * 0.96 (just above the divider), r = min(orbitH * 0.88, width * 0.30)
```

So the button sits over the bottom of the globe's visible face, and the reader sees roughly
its upper half.

**Focus on the upper face.** The selected record should come to rest on the visible upper
part of the globe, not at the hidden centre. `focusOnSelected` turns the globe so the record
sits `FOCUS_LAT_DEG` above the globe's centre:

```js
const FOCUS_LAT_DEG = 38; // record rests 38° up the face, well clear of the button

function focusOnSelected() {
  const [lat, lon] = displayCoords(state.selectedId);  // section 5
  const o = orientationFor(lat, lon);                  // as in index-ttdb.js
  state.globeTargetLat = o.lat - rad(FOCUS_LAT_DEG);   // y1 = sin(la - rotLat) = sin(38°)
  state.globeTargetLon = o.lon;
  startGlobeAnimation();
}
```

Everything that measured "facing the centre" in the main site measures facing the **focus
point** here: the panel's leg progress (section 5), node size and label fade. The facing
vector is `(0, sin 38°, cos 38°)` rather than `(0, 0, 1)`.

**On the centre globe, draw:**

- every record as a node, using the deterministic colour from `pickDeterministicNodeColor`;
- every in-store typed edge as a great-circle arc on the front face (dimmed on the back);
- the selected node with a ring;
- step overlays (section 6, `action`).

**Exhibit 1 has two stores.** The ring and the line occupy one orbit slot: the centre slot
shows `ex1_ring`, and a small twin globe beside it shows `ex1_line`. A step that selects the
line swaps the two with a short cross-slide.

## 5. Bottom two thirds: the record panel

Port the main site's slide panel from `js/index-ttdb.js`, with its geometry and comments:
`panel`, `globeRotation`, `legTo`, `legProgress`, `makeSlide`, `dropSlide`, `restOn`, `bake`,
`pruneHidden`, `clearance`, `beginLeg`, `layoutSlides`, `updatePanel`, plus the
`.record-track` and `.record-slide` rules from `css/index-ttdb.css`.

- **Same store:** the incoming slide enters from the direction the globe is turning, and its
  progress is tied to the globe's actual rotation. That is exactly the main site's
  behaviour. `legTo` must use the focus-adjusted orientation from section 4, or the panel
  will think it has arrived before the record reaches the focus point.
- **Store change:** there is no shared globe, so use the legacy `queueRecordTransition` and
  `describeRecordTransitionVisuals` ("slide" style). The direction is the orbit's shift
  direction (`dirX = sign(offsetX)`, `dirY = 0`), and the duration matches `animateDbShift`.
- **Loop restart** (last step → first): use the legacy "twist" style, and spin the centre
  globe one full extra turn in longitude while it travels.

**One slide holds:**

1. **Narration**: the step's text (section 6), in the essay's voice, 1–3 sentences, set
   larger than the record.
2. **Record frame**, built like `buildRecordFrame` in `js/index.js`:
   - the header line in monospace, exactly as it is in the file;
   - `[ew]` values as chips (`buildEpistemicWeightEl`), with `conf:128` labelled
     `undecided`, `conf:255` labelled `decided`, and EPS computed and shown;
   - the body through `renderMarkdown`, with LaTeX blocks through `renderLatex`;
   - edges as links. An in-store edge selects that record **without** advancing the
     narrative. A `db:` edge switches store (section 7). The narration area then shows
     `Off the walk · press ▶ to rejoin at step N`.

**Coordinates.** The exhibit stores use the essay's RFC-style ids (`@LAT30LON1`). Those
cluster badly if drawn raw, because lon only runs from 0 to 9. Each store's `mmpdb` may
carry a display extension, and parsers ignore unknown keys:

```yaml
display:
  lon_scale: 20     # displayed lon = lon * 20 + lon_offset
  lon_offset: -80
  lat_scale: 1
```

`displayCoords(id)` applies it and falls back to the raw coordinates when it is absent.
Record ids, links and header lines always show the true coordinates.

**Parser.** Start from `parseTtdb` in `js/index-ttdb.js`, with three changes:

- Accept both edge syntaxes: `type@LATxLONy` (RFC) and `type>target` (main site).
- Parse `db:<db_id>` and `db:<db_id>#LATxLONy` targets as cross-store edges. Resolve `db_id`
  through a map built from every loaded store's `mmpdb.db_id`.
- **Never drop a record silently.** A section whose header starts with `@LAT` but fails the
  id regex goes into `store.rejected[]` with its raw text and the reason. Exhibit 8 depends
  on this (`parser_reject` below).

## 6. The narrative store and the button

The walk is itself a TTDB store, `narrative_ttdb.md`. It also appears in the orbit as globe
`N`, which is the prologue's point: a map that carries its own coordinates. Steps are records
on lane 0, joined by `next@` edges, and the last step's `next@` points back at the first. The
button follows `next@`, so the loop is data, not code.

Each step record carries a fenced `me-step` block (YAML):

```me-step
store: ex6_self_reference      # file stem under stores/, or "narrative"
record: LAT70LON7              # record to select and focus
action: add_edge               # optional, see below
action_args: { from: LAT70LON7, type: derived_from, to: LAT40LON4 }
```

**Actions** (keep to this set):

| `action` | Effect on the globe and panel |
| --- | --- |
| `walk` | Animate along a chain of `args.type` edges from `args.from`, one hop per 600 ms, lighting each arc, then settle on `record`. Stops early if the chain ends. |
| `window` | Draw a translucent cap covering `args.max_nodes` records around the focus. The narration shows `window: n of ∞`. |
| `split` | Show two Lindenbaum walkers: lanes `args.a` and `args.b` drawn in two accent colours, diverging at `record`. |
| `add_edge` | Add `args` as a temporary edge, draw it, and re-run the soundness check (section 8). Undone when leaving the step. |
| `parser_reject` | Show `store.rejected[0]` as a record frame with a red header and the parser's reason, and draw fog past the globe's eastern limb with the chain running into it. |
| `fog` | The fog alone, without the rejected frame. |

**Button behaviour:**

- Click, `Space` or `→` advances along `next@`. `←` steps back. There is no back button,
  because the narrative only moves forward. `Home` returns to step 1.
- Pressing again mid-transition retargets, using the main site's `bake` logic. Never queue
  presses.
- `#step-12` in the URL deep-links to a step, and every advance updates the hash with
  `history.replaceState`.
- The counter shows `n / total`. On the last step, the glyph changes to `↻` and the label to
  `Again: Prologue`.
- No idle tour. The reader drives.

## 7. Loading

Fetch all nine stores at boot with `Promise.all`, parse them, and cache them. Store switches
never wait on the network. If a fetch fails, the orbit globe for that store is drawn hollow
and labelled `missing`, and steps that use it show the error in the panel.

## 8. Validator, in the browser

`app.js` includes a small `validate(store)` with checks the steps rely on:

- `missingWitnesses(store)`: records whose body contains `∃` and that have no
  `witnessed_by@` edge. Used in step 7.
- `proofChain(store, id)`: follows `derived_from@` edges back to records tagged `axiom`, and
  returns the chain or `null`. Used in steps 17–19.
- `soundness(store)`: for each record whose body claims "no chain … ends at @X", compare the
  claim with `proofChain`. A record that is derived and false at once gets flagged
  `derived and false`. Used in step 19.
- `cantor(lat, lon)`: `(x + y)(x + y + 1) / 2 + y`, shown beside headers in `ex5`. For
  `@LAT70LON7` it is 3010.

The record frame shows the results as a one-line verdict under the header.

## 9. The stores

Records are listed as `id · title · edges · body gist`. Every store has `mmpdb` with
`db_id` (given below), `umwelt.role`, and the `display` extension where noted. The record
bodies are short: a title line, the formal line, and one plain sentence.

**`narrative` (db_id `me-narrative-001`)**: steps 1–24 at `LAT0LON1` … `LAT0LON24`; see
section 10. `display.lon_scale: 14, lon_offset: -168`.

**`ex1_ring` (`me-ring-001`) and `ex1_line` (`me-line-001`)**: nodes at `LAT10LON1`–`LAT10LON5`
joined by `east@` edges. In the ring `LAT10LON5 east@LAT10LON1`; in the line `LAT10LON5` has
no edge. Both have the sentence record `LAT90LON1 · S1 · — · ∀x ∃y east(x, y)`.
`display.lon_scale: 60, lon_offset: -180`.

**`ex2_henkin_theory` (`me-henkin-theory-001`)**, `display.lon_scale: 18, lon_offset: -60`:

| id | title | edges | body |
| --- | --- | --- | --- |
| LAT10LON1–3 | symbols P, Q, east | — | signature |
| LAT10LON4 | sentence Q(c₁) | — | — |
| LAT20LON1 | A1 | `witnessed_by@LAT30LON1` | ∃x P(x), axiom |
| LAT20LON2 | A2 | — | ∀x (P(x) → Q(x)), axiom |
| LAT30LON1 | Witness c₁ | `witness_for@LAT20LON1` | ∃x P(x) → P(c₁) |
| LAT30LON2 | Witness c₂ | `witness_for@LAT20LON3` | ∃y east(c₁, y) → east(c₁, c₂) |
| LAT20LON3 | added: ∃y east(c₁, y) | `witnessed_by@LAT30LON2` | the sentence that forces c₂ |
| LAT40LON1 | Γ₁ | `extends@LAT20LON1` | axioms + witnesses |
| LAT40LON2 | Γ₂ = Γ₁ ∪ {Q(c₁)} | `extends@LAT40LON1, decides@LAT10LON4` | forced by A1, A2, c₁; conf 255 |
| LAT40LON3 | ¬Q(c₁) refused | `contradicts@LAT40LON2` | conf 128 |
| LAT40LON4 | walker A takes P(c₂) | `extends@LAT40LON2` | conf 255 |
| LAT45LON4 | walker B takes ¬P(c₂) | `extends@LAT40LON2` | conf 255, other order |

**`ex3_term_model` (`me-henkin-model-001`)**: `LAT10LON1 · c₁ · named_by@db:me-henkin-theory-001#LAT30LON1 · P, Q`;
`LAT10LON2 · c₂ · named_by@db:me-henkin-theory-001#LAT30LON2 · east(c₁, c₂) holds`; and
`LAT90LON1 · truth lemma` with `satisfied_in` edges back to `LAT20LON1`, `LAT20LON2` and `LAT40LON2`.
In `ex2`, add `satisfied_in@db:me-henkin-model-001` to `LAT20LON1`, `LAT20LON2` and `LAT40LON2`.

**`ex4_finite_window` (`me-window-001`)**: `LAT20LON0 · generator · axioms c > n for every n`;
`LAT20LON1`…`LAT20LON9 · c > 1 … c > 9` (the first nine instances, written out);
`LAT50LON1 · c, nonstandard · a number above every numeral`. `cursor_policy.max_nodes: 6`.

**`ex5_coded_store` (`me-coded-001`)**: three axioms tagged `axiom` at `LAT20LON1–3`; a
four-step chain `LAT40LON1–4`, each `derived_from@` the previous, ending at
`LAT40LON4 · theorem`; and `LAT70LON7 · Cantor code · ⟨70, 7⟩ = 3010`. A LaTeX block holds
the pairing formula.

**`ex6_self_reference` (`me-self-ref-001`)**: the axioms and the chain from `ex5`, plus
`LAT70LON6 · template` (the substitution recipe, diagonal lemma in LaTeX) and
`LAT70LON7 · G · conf:128 · No chain of derived_from edges in this store ends at @LAT70LON7.`

**`ex7_off_the_globe` (`me-off-globe-001`)**: the model of arithmetic plus ¬G. `LAT70LON7 · G`
with `derived_from@LAT40LON9`; `LAT40LON9 · step · derived_from@LAT40LON8`;
`LAT40LON8 · step · derived_from@LAT40LON…` (an edge the parser cannot resolve, reported,
not dropped); the rejected section with header `@LAT40LON… | … | relates:proves@LAT70LON7`;
and `LAT30LON9 · witness c_G · witness_for@LAT70LON7`. The `walk` and `fog` overlays follow
this chain backward into the fog.

## 10. The walk (24 steps, looping)

| # | Store · record | Action | Narration |
| --- | --- | --- | --- |
| 1 | narrative · LAT0LON1 | — | Every record opens with an address, `@LAT0LON1`. It is a place on a globe, a line of text, and a pair of numbers. Follow that triple life once around and you meet Gödel twice. |
| 2 | ex1_ring · LAT90LON1 | — | A sentence is never just true. It is true in a structure. Here is one: every node has a neighbour to its east. |
| 3 | ex1_ring · LAT10LON1 | walk `east` from LAT10LON1 | In the ring, the walk east never ends. S1 is true here. |
| 4 | ex1_line · LAT10LON5 | walk `east` from LAT10LON1 | Same sentence, different umwelt. In the line, the walk stops at the fifth node, and S1 is false. |
| 5 | ex2 · LAT20LON1 | — | A theory: some node is powered, and every powered node is listening. It promises a powered node but names none. |
| 6 | ex2 · LAT30LON1 | — | Henkin's trick: invent a name. If anything is powered, c₁ is. A fresh name can't break a consistent theory. |
| 7 | ex2 · LAT30LON2 | walk `witnessed_by` from LAT20LON3 | Names breed names. A sentence about c₁ asks for c₂, and the witness lane never stops growing. |
| 8 | ex2 · LAT40LON1 | — | Now decide every sentence in turn. Each step of the Lindenbaum walk is a record; undecided sentences sit at conf 128. |
| 9 | ex2 · LAT40LON2 | — | Q(c₁) goes in. The axioms force it, and its conf rises to 255. |
| 10 | ex2 · LAT40LON3 | — | ¬Q(c₁) is refused. It stays at 128 and points at the step that ruled it out. |
| 11 | ex2 · LAT40LON4 | split `a: 40, b: 45` | Nothing settles P(c₂). Two walkers with different orders choose differently, and both stay consistent. Remember this split. |
| 12 | ex3 · LAT10LON1 | — | Build the model from the names themselves. Its things are c₁, c₂, and so on. |
| 13 | ex3 · LAT90LON1 | — | The truth lemma: a sentence is true in this model exactly when it is in the theory. That is Model Existence, and Completeness follows. |
| 14 | ex4 · LAT20LON0 | window `max_nodes: 6` | The cursor never sees the whole store. Every finite window here has a model. |
| 15 | ex4 · LAT50LON1 | window `max_nodes: 6` | So the whole infinite list has one, and in it c is larger than every numeral. A nonstandard number. |
| 16 | ex5 · LAT70LON7 | — | Turn the map around: coordinates are numbers. ⟨70, 7⟩ = 3010. Text becomes arithmetic. |
| 17 | ex5 · LAT40LON4 | walk `derived_from` from LAT40LON4 | A proof is a chain of records, and its code is a number. Checking it is pure bookkeeping. |
| 18 | ex6 · LAT70LON7 | — | Now a record about itself. No chain ends here, so what it says is true. |
| 19 | ex6 · LAT70LON7 | add_edge `LAT70LON7 derived_from@LAT40LON4` | Add a chain into it, and G is derived and false. A sound store can never derive G. |
| 20 | ex6 · LAT70LON6 | — | Arithmetic has no word for "this". Gödel built self-reference from substitution, and the sentence is neither provable nor refutable. |
| 21 | ex7 · LAT70LON7 | fog | So arithmetic plus ¬G is consistent and has a model. In it, something proves G. |
| 22 | ex7 · LAT40LON9 | parser_reject | That proof sits at a longitude past every numeral. The parser refuses to read it, and that refusal is the ordinary numbers speaking. |
| 23 | ex7 · LAT30LON9 | — | It has a name after all: a Henkin witness, c_G, from the lane where the loop began. Not a coordinate, a name. |
| 24 | narrative · LAT0LON24 | — | Completeness belongs to the logic, incompleteness to the theory. No store can vouch for itself. Once more around? |

## 11. Acceptance checks

1. The page has no vertical scroll at 1440×900, 1024×768 or 390×844, and the button is
   centred on the divider at all three sizes.
2. On every step, the selected node comes to rest at 38° up the centre globe's face and is
   never under the button.
3. Within one store, the record panel's slide direction and progress match the globe's
   turn. Dragging the globe steers the panel the same way as on the main site.
4. On a store change, the orbit shifts, then the panel slides in the shift's direction.
5. Pressing 24 times returns to step 1 with the twist transition and a full spin. Step 25
   is step 1.
6. Pressing quickly mid-transition never queues, double-renders or leaves an orphan slide.
7. `#step-19` loads directly into the `add_edge` state, and leaving step 19 removes the
   temporary edge.
8. Step 22 shows the rejected record with the parser's reason. No console error is thrown,
   and nothing is dropped silently.
9. With `prefers-reduced-motion`, everything still works with instant swaps.
10. Every store passes the TTDB-RFC-0001 structure check (title, `mmpdb`, `cursor`, records).

## 12. Open for the next pass

- The nonstandard header placeholder `@LAT40LON…`: is that the right look, or should it be
  `@LAT40LONω` (still rejected, but more legible)?
- Should the side globes ride a slow elliptical orbit around the centre rather than sit in
  the legacy row?
- Should the essay doc's sections and this narrative stay in sync automatically: one
  `narrative_ttdb.md` record per essay section, with the doc generated from the store?
