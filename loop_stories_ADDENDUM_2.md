# ADDENDUM 2 to BUILD: Cards, badges, and the award splash

Apply this after `loop_stories_ADDENDUM_1.md`. It adds four things:

- **A.** SVG cards for special entities, standing on the globes in place of their dots.
- **B.** Badges and medals for endings and other major milestones.
- **C.** A splash that presents each award and says exactly what it unlocked, or that it
  unlocked nothing.
- **D.** A shelf where the reader can see every award, earned or still locked.

The data mostly exists already. Endings grant tokens (`grants:`). Choices and variants
read those tokens (`requires: any`, `when: [scrap]`). Epilogues need all three tokens
(`requires: all`). `me-epilogues` lists finished stories. This addendum gives that data a
face and a moment.

---

## A. Entity cards on the globes

### A.1 What gets a card

A record gets a card when its header carries `tags:card` and its body has a fenced
`me-card` block:

```me-card
kind: character        # character | artefact | place | idea
glyph: "✎"             # shown when there is no art yet
art: cards/tobiah_wren.svg   # optional, relative to the store's folder
tag: THE MAN WITH NO LINE    # small caps under the name
```

The first deck below has 4–5 cards per story, plus 3 for the essay. That is enough for
cards to feel special without turning the globe into a hand of cards.

| Book | Cards |
| --- | --- |
| Essay | S1 (Ex 1a), witness c₁ (Ex 2), the sentence G (Ex 6), witness c_G (Ex 7) |
| Hollow Ford | Tobiah Wren, Mara Quill, the register, line 213 (blank) |
| Tootle | Tootle, Pip, Bolt, the lantern belief, the charging post |
| Mapmaker | Isel Varra, grandmother's atlas, the lighthouse, the missing last page |
| Weavers | Wren, Lark, the mother's loom |

That is 20 cards. Ash the keeper and Exhibit 7's off-globe proof are the parser's
rejected records, with no coordinate, so they cannot stand on a globe.

The deck is one `CARDS` table in `tools/gen_stores.py`. `apply_cards` writes the tags
and blocks into each store as both generators write it.

### A.2 The card itself

The card uses the same 118 × 178 frame as the home globe's cards (`cardSvg` in
`js/index-ttdb.js`), so the two pages feel related. Top to bottom:

- **Top:** the coordinate.
- **Face:** the art, or the glyph on the hatch pattern.
- **Name:** in bold.
- **Tag line:** in small caps.
- **Pips:** one per card in that store, with this card's pip lit.

Each book has an accent colour, used for the frame, hatch and pips: Hollow Ford ink gold
`#d9b46a`, Tootle mint `#8fe6d2`, Mapmaker sea blue `#7cc7ff`, Weavers madder
`#e0896f`, and the essay its usual accent.

Hand-drawn art can come later. A file in `stories/<book>/cards/` replaces the glyph and
changes nothing else. Art rules:

- 118 × 178 viewBox, with the face area at y 30–120
- line drawing with a 2 px stroke in the book's accent
- no text in the art
- no external images or fonts

### A.3 How the cards sit on the globe

The globe is a canvas, so cards go on a DOM layer above it (`#cardLayer`), just as
`placeCards` does on the home page. Each frame, for the centre globe only:

- **Position:** `projectPoint` places the card at the record's projected point.
- **Size:** the scale runs from 0.4 at the limb to 1.6 facing the reader. When the globe
  is zoomed past `ZOOM_DETAIL`, the scale goes up to 2.2.
- **Back of the globe:** cards on the far side fade out and stop taking clicks.
- **Replaces the dot:** a carded record skips its canvas dot and label, and keeps its
  selection ring.
- **Selected record:** if it has a card, the card lifts slightly (a gold rim and a 4 px
  shadow).

Side globes and twin globes stay plain dots, because cards would be unreadable at that
size. A store with cards gets a small gold notch on its side globe's rim, as a hint
that something is there.

### A.4 Locked until met

A card first shows as a silhouette: hatch only, a "?" in place of the glyph, and the name
hidden. It turns over to its full face the first time a step shows that record. The turn
is a 400 ms flip, or a fade under reduced motion. The `me-met:<book>` key in
localStorage stores the record ids already met. This turns the cards into a quiet
collection, and the shelf (D) can count them.

### A.5 Clicking a card

A click does what a click on the dot does now: it selects the record, and the panel
slides to it. Cards are buttons with `aria-label="Tobiah Wren, character card"`, or
`"Unmet card"` while still locked.

---

## B. Badges and medals

### B.1 Milestones

| Award | Tier | Earned when | Count |
| --- | --- | --- | --- |
| Ending badge (one per token: ✂ ✒ ❘, ✦ ✺ ✎, ⚱ ☼ ◯, 〰 ∞ ▥) | badge | an ending step grants its token | 12 |
| Story medal: *The Census Kept*, *Three Small Stars*, *The Unfinished Sea*, *Both Ways at Once* | medal | all three of a story's tokens are held, which opens the epilogue | 4 |
| *Once Around* | medal | the essay reaches step 24 for the first time | 1 |
| *Heard Through* | badge | any book plays in Focus mode from bar 0 to bar 157 without a seek | 1 |
| *Across the Map* | badge | the reader follows an echo edge from a story into the essay | 1 |
| *The Loop Is Still Open* (grand award) | grand | every story's epilogue has been read (`me-epilogues`), the same condition as the essay's step-24 line | 1 |

That makes 20 awards. Each one is a row in an `AWARDS` registry in a new `awards.js`. The
registry is pure logic, built from `BOOKS` plus the built models, so a test can run it in
node:

```js
{ id: "hollow-ford:scrap", tier: "badge", book: "hollow-ford",
  title: "The Scrap", glyph: "✂",
  hint: "Another way through step 7",        // shown on the shelf while locked
  earned: (ctx) => ctx.tokens("hollow-ford").has("scrap") }
```

The `me-awards` key in localStorage stores `{ id: unixTime }`. On load, the app
backfills awards from tokens and epilogues that were earned before this addendum. Those
are recorded quietly, with no splash, so returning readers simply find them on the
shelf.

### B.2 Look

All awards come from one generated SVG function, `badgeSvg({ tier, glyph, accent, title,
locked })`, in a new `cards.js` that also holds `cardSvg`.

- **Badge (120 × 120):**
  - a round medallion with a notched rim and a 2 px inner ring, in the book's accent
  - the token glyph in the middle
  - the title around the lower rim on a `textPath`
- **Medal:** the badge at 1.25×, in gold `#ffe9a8` with a darker gold rim, and two ribbon
  tails in the book's accent. Its centre is the three token glyphs set in a small
  triangle.
- **Grand award:** a pearl rim with eight short rays. The centre is the four story
  glyphs (the ✂ ✦ ⚱ 〰 family heads) around a ★. It uses both ribbon colours.
- **Locked:** a dashed grey outline and a "?" in the middle. The title is replaced by the
  hint on the shelf and hidden on the badge itself.

Nothing is drawn with raster images. Everything scales crisply and fits in a few KB.

---

## C. The splash

### C.1 When it plays

- **After an ending, manual mode:** the reader presses ▶ on the ending step. The splash
  plays before the loop step appears, and holds until dismissed.
- **After an ending, Focus mode:** the splash plays over the loop step's 8 bars (about
  14 s), locked to the song. It closes itself at the loop step's last downbeat, or
  earlier on a press. The song never stops for it.
- **Other milestones:** the splash plays at the next step boundary, never in the middle
  of narration.
- **Several awards at once:** for example, the third ending badge plus the story medal.
  They play in one splash, smallest first, then a line reading "…and" and the bigger
  award.
- **Embedded on the home page:** no splash. Awards are still recorded, and the satchel
  updates.

### C.2 The sequence (4 bars, or about 3.5 s without the song)

| When | What happens |
| --- | --- |
| Bar 0 | The record panel and globe dim behind a 70% scrim. The camera pulls back to the whole globe and turns slowly. |
| Bar 0, beat 3 | The token glyph lifts off the ending record's spot on the globe and flies to the centre of the screen. |
| Bar 1 | The glyph swells into the badge. The rim draws itself on (stroke-dashoffset), the title writes around the rim, and a ring of short rays bursts once. |
| Bar 2 | The words appear under it, for example *Ending reached · "Her book no longer balanced"* above **The Scrap**. |
| Bar 3 | The **Unlocked** panel slides up (C.3). Continue takes focus. |

For a medal, the three token badges orbit in from the shelf's corner and merge into it,
and the ribbon unfurls. For the grand award, the four medals do the same. Under reduced
motion, nothing flies or bursts: the scrim fades in and everything appears at once.

There is an optional chime: a short Web Audio bell, synthesized with no file, about 12 dB
under the song. It is skipped when the music is off.

### C.3 "Unlocked": always say what changed

The panel lists concrete unlocks computed from the story data, never hand-written. Each
row has an icon, one sentence and, where it fits, a button:

| Source in the data | Row shown |
| --- | --- |
| A choice option with `requires: any` (or naming this token) that was closed before | **A new choice** at step 7: *"Ask him to write his own line"* · [Go there] |
| `me-variant` blocks whose `when` the reader now matches | **3 steps read differently** on your next pass: *Unnumbered*, *The margin*, … |
| An epilogue whose `requires: all` is now met | **The epilogue is open:** *Unnumbered* · [Read it] |
| The essay's step-24 `when: [epilogues]` variant | **The essay's last step has a new line** · [Read it] |
| A new card met (A.4) | **New card:** Tobiah Wren |

If the list is empty, it says so plainly: **Nothing new opens this time.** That is
followed by progress toward the next unlock, for example: *2 of 3 endings: one more opens
the epilogue.* The next award appears beside it as a locked silhouette. The reader is
never left wondering whether something changed.

The unlock rows come from a pure function `unlocksFor(award, model, heldBefore,
heldAfter)` in `awards.js`. It compares what `optionsOf`, `narrationFor` and
`requirementMet` return before and after the award, so the rows are true by
construction.

### C.4 Controls and accessibility

- **Dialog:** a `<dialog>` with `aria-labelledby` set to the award title, and focus
  trapped inside it.
- **Buttons:** **Continue** (the default), **See your awards** (opens the shelf), and
  Esc to close.
- **Announcement:** an `aria-live` line reads the award and its unlocks in one sentence,
  for example: *"Award: The Scrap. Unlocked: a new choice at step 7."*
- **Go-there buttons:** they close the splash and call `goToStep`, using the same path
  rules as deep links.

---

## D. The shelf

Pressing the satchel opens the shelf, a panel over the record area:

- **One row per book:** its three ending badges, its medal and its card count ("Cards
  4 / 5"). A locked badge shows its hint.
- **A row for the essay and the site-wide awards:** *Once Around*, *Heard Through*,
  *Across the Map* and the grand award.
- **Earned badges:** each shows the date it was earned. Pressing one replays its splash,
  with no unlock rows on a replay, plus a [Go to the ending] button.
- **Reset:** each book's existing Reset clears that book's tokens and awards, after a
  confirm. The site-wide awards keep their own Reset at the bottom.

The satchel's look outside the shelf stays as it is: glyphs, a ★, and the notes.

---

## E. Where the code goes

| File | Change |
| --- | --- |
| `model_existence/cards.js` (new) | `cardSvg`, `badgeSvg`, and the shared SVG defs. No DOM state. |
| `model_existence/awards.js` (new) | `AWARDS`, `earnedAwards(ctx)`, `newlyEarned(before, after)`, `unlocksFor(...)`. Pure, so node can test it. |
| `model_existence/ttdb_core.js` | Parse the `me-card` block into `rec.card`. |
| `model_existence/app.js` | The card layer (place, flip, click), award checks in `onEnterStep` and at step boundaries, the splash director (bar-locked in Focus mode), the shelf, and the backfill. |
| `model_existence/index.html` | `#cardLayer` over the orbit canvas, a `<dialog id="award">`, and `#shelf`. |
| `model_existence/app.css` | Card layer, splash scrim, keyframes (flight, rim draw, ray burst, ribbon), shelf, and reduced-motion rules. |
| `model_existence/tools/gen_stories.py`, `tools/gen_stores.py` | `tags:card` and `me-card` blocks for the deck in A.1. |
| `model_existence/tools/check_books.mjs` | The checks in F. |
| `model_existence/stories/<book>/cards/` | Hand-drawn art, added whenever it exists. |

---

## F. Acceptance checks

1. Every `me-card` parses. Every `art:` path exists, and an entry without one falls back
   to its glyph.
2. On the centre globe a carded record draws no dot. Its card tracks the record during
   drag, zoom and shot moves, and cards facing away take no clicks.
3. A card is a silhouette until its record is shown on a step, then flips once. The flip
   survives a reload.
4. Every award in `AWARDS` is earnable on some path. `check_books.mjs` walks the paths and
   proves it.
5. Reaching Hollow Ford's first ending plays the splash. Its Unlocked panel lists exactly
   the new choice at step 7 and the variant steps that now match. `unlocksFor` agrees
   with a before-and-after diff of `optionsOf` and `narrationFor`.
6. The third ending plays the badge, then "…and" the medal, and lists the open
   epilogue with a working [Read it].
7. An ending that unlocks nothing new says *Nothing new opens this time* and shows
   progress.
8. In Focus mode the splash steps land on downbeats within 50 ms. It closes by the loop
   step's last bar, and the song never pauses.
9. Under reduced motion there is no flight, burst or flip, and all text appears at once.
10. Embedded on the home page there is no splash, but the awards are still recorded.
11. Readers with tokens from before this addendum get their awards backfilled, with no
    splash.
12. Keyboard only: the splash takes focus, Esc closes it, focus returns to ▶, and the
    shelf can be operated by keyboard.

---

## G. Decisions (2026-12-19)

- Glyph faces first. Hand art can be dropped into `stories/<book>/cards/` later.
- Cards stay locked until met.
- Tootle Go milestones are not on the shelf.
- The chime plays only while the music is on.
- The award names are the placeholders above.

## H. Open questions (as first planned)

1. **Art:** start with glyph faces everywhere and add hand art later, or commission and
   draw the 20 character and artefact faces first?
2. **Locked cards:** keep the "locked until met" silhouettes, or show every card from
   the start?
3. **Tootle Go:** should Tootle Go milestones (first lantern named, first storm weathered)
   also earn badges on this shelf? Tootle Go keeps its data on the device, so it would
   only read `tootle-go:mind`, never send anything.
4. **Chime:** wanted, or silence beyond the song?
5. **Award names:** placeholders like *The Scrap* and *Three Small Stars* could be
   replaced with your own.
