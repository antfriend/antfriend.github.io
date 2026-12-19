# ADDENDUM 1 to BUILD: Four loop stories

Apply this after `loop_stories_BUILD.md`. It adds three things:

- **A.** A score for the essay, so the essay gets focus mode too.
- **B.** An epilogue for any reader who holds all three of a story's tokens.
- **C.** *Tootle Go*, a tabletop collecting game for young readers. It uses no location and
  no camera.

---

## A. The essay's score

Add a `score` block to the `mmpdb` of `model_existence/narrative_ttdb.md`. It uses the same
song and measurements as the stories:

```yaml
score:
  song: ../sounds/hello_you_why.MP3
  bpm: 136
  offset_s: 0.511
  beats_per_bar: 4
  bars: 157
  sections: { act1: [0, 77], act2: [77, 137], return: [137, 149], loop: [149, 157] }
  pacing: exhibit
```

Add `bars:` to each step's `me-step`. The plan puts the essay's turns on the song's turns:

- The Lindenbaum split (step 11) closes the quiet section.
- The model made of names (step 12) arrives as the music lifts, at bar 77.
- The parser's refusal (step 22) hits the outro's peak, at bar 137.
- The loop line (step 24) plays over the fade.

| Step | Bars | Starts at bar | Moment |
| --- | --- | --- | --- |
| 1 | 13 | 0 | Prologue (a 1-bar pickup, then 12) |
| 2 | 6 | 13 | S1 |
| 3 | 7 | 19 | Ring walk |
| 4 | 7 | 26 | Line walk |
| 5 | 6 | 33 | Axioms |
| 6 | 6 | 39 | Witness c₁ |
| 7 | 7 | 45 | Witness chain walk |
| 8 | 6 | 52 | Γ₁ |
| 9 | 6 | 58 | Q(c₁) |
| 10 | 6 | 64 | ¬Q(c₁) refused |
| 11 | 7 | 70 | Split, end of act 1 |
| 12 | 6 | **77** | Term model, as the music lifts |
| 13–21 | 6 each | 83, 89, … 131 | Truth lemma through the template |
| 22 | 6 | **137** | Parser refuses, outro peak |
| 23 | 6 | 143 | c_G |
| 24 | 8 | **149** | Loop line, over the fade |

The total is 157 bars, which `scoreFit` checks.

**The `exhibit` pacing template:**

| Step length | Shots |
| --- | --- |
| 6 bars | record 3 (reveal by line) + globe 3 (frame) |
| 7 bars | globe 7, for walk and split steps, with hops on the beat |
| 8 bars | globe 8, wide, with the loop spin |
| 13 bars | record 8 + globe 5 |

**Additional rules:**

- In focus mode, a `walk` overlay hops **once per beat** (441 ms) instead of `HOP_MS`.
- `parser_reject` (step 22) uses record focus for the whole step.
- The `add_edge` in step 19 appears on the step's second downbeat, so the reader sees G
  before it is derived.

---

## B. Epilogues for holding all three tokens

**Mechanics:**

- Each story gets a step at `LAT9LON2` with `requires: all`. When the reader holds all three
  of the story's tokens, the endings' `next@` goes to `LAT9LON2` instead of `LAT9LON1`.
- The epilogue takes the loop's 8-bar slot (bars 149–157), so every path stays 157 bars.
- Shots: wide globe for 4 bars, then record for 4.
- `when: all` becomes a variant keyword, true when every token of the book is held. The
  opening step gets an `all` variant, and it wins over the single-token variants.
- The satchel shows a small star when all three tokens are held. Reset clears it.
- **Essay acknowledgement:** once epilogues have been reached in all four stories, step 24 of
  the essay gets one more variant line: *Four stories, every way each one could go. The
  loop is still open.*
  This is stored as `localStorage["me-epilogues"]`.

| Story | Epilogue step (`LAT9LON2`) | Opening variant (`when: all`) |
| --- | --- | --- |
| Hollow Ford · valley · LAT10LON2 | Mara's desk held a scrap, a pen, and a margin. The valley's register began with her name, unnumbered. That spring a boy came over the new ford, asking for work at the mill. | Hollow Ford was a town the way a sum is a number, and Mara knew every way to count it. |
| Tootle · fleet · LAT20LON1, wide | The spark, the lantern and the name hung together over the field like three small stars. Now every robot keeps one belief it isn't sure of, and the field is never dark. | Tootle believed everything once, most things twice, and three things not at all. Those were the stars. |
| Mapmaker · atlas · LAT90LON2 | With ink from the vial, Isel drew Ash's lighthouse in the margin, not on the chart. Her granddaughter took the boat east, carrying a name instead of a map. | Every island in the Ledger Sea was somebody's word first, and the lighthouse was somebody's name. |
| Weavers · village · LAT20LON1 | Their daughters wove the orchard both ways at once. Walk past it one way and it blooms; walk back and it's bare. The village hangs it in the hall and argues about it happily. | Their mother left them a loom and one instruction, and they had already followed it every way there was. |

---

## C. Tootle Go (tabletop mode)

### C.1 The idea

The room is a globe, and the child stands at its centre. Pointing the phone is looking out
at that globe from inside. Belief sparks float around the room. The child finds a spark,
holds it in the focus ring, and taps on the beat to help Tootle believe it. Each caught
belief becomes a TTDB record whose coordinate is **where it was found in the room**:
latitude is height above or below eye level, and longitude is compass heading. Seeing a
belief again makes Tootle surer of it. At bedtime Tootle dreams, and the dream tidies the
beliefs. Lanterns can't be caught at all. They can only be named.

### C.2 Hard rules (young readers)

- **No location.** Never call the Geolocation API.
- **No camera and no microphone.** The view is a drawn room-sphere, not a camera feed.
- **Motion sensors only after a tap**, with a one-line explanation: *Tootle uses your phone's
  tilt to look around.* That covers `DeviceOrientationEvent.requestPermission()` on iOS. If
  permission is denied, or on a desktop, the child drags to look around, the same as the
  globe drag.
- **No network** beyond loading the page's own static files. Everything is stored in
  `localStorage` on the device.
- **No other players** and no chat. Sharing is a file a grown-up exports and sends (C.8).
- **No scares.** Storms always pass, and nothing is ever lost permanently.
- **Session timer.** It defaults to 20 minutes. Then Tootle yawns and asks to go to sleep,
  which starts the dream (C.6). Grown-ups can change the time.
- **Grown-up panel**, opened by a 3-second press on Tootle plus a simple addition question.
  It holds: the timer, the volume, *Reset Tootle*, *Allow custom beliefs* (off by default),
  *Assist catching* (C.4), and *Export*.

### C.3 Where it lives and what it reuses

```
model_existence/stories/tootle/go/
  index.html
  go.js
  go.css
  beliefs_ttdb.md      the belief deck (C.5), a valid TTDB store
model_existence/ttdb_core.js   parser, displayCoords, projection, sphere drawing,
                               extracted from app.js and imported by both pages
```

- **Entry points:** a **Play Tootle Go** button on Tootle's endings and epilogue, and a `G`
  globe in Tootle's orbit.
- **Layout:** the same divider as the main app.
  - **Top 2/3, the room:** the inside view of the room-sphere, with a faint floor line at
    lat −30, a ceiling hint at lat +60, a soft graticule, sparks, and the focus ring at the
    centre.
  - **Bottom 1/3, Tootle's mind:** a small outside view of the mind globe showing every
    caught belief at its room coordinate, plus the current belief's record frame with conf
    chips, rendered the way the essay renders records.
  - The divider snaps to ¼, ⅓ and ¾, as in the main app.

**Inside view.** The camera sits at the centre looking along the view direction, with a
60° vertical field of view. A spark at `(lat, lon)` is drawn when it is inside the frame.
`projectPoint` from `ttdb_core.js` takes the view rotation, and points with `z > 0` are
projected perspectively.

### C.4 Catching on the beat

- Sparks drift slowly, about 2° per second, and bob with the beat.
- The song is `../../../../sounds/hello_you_why.MP3` at 136 BPM. The focus ring pulses on every beat.
- **Catch:** hold a spark inside the ring and tap the screen.

| Tap timing (nearest beat) | Result |
| --- | --- |
| within ±80 ms | **sure!** conf +40, with a happy chirp |
| within ±160 ms | **kind of sure** conf +20 |
| otherwise | The spark wiggles and floats off. There is no penalty, and it comes back later. |

- **Assist catching** (grown-up toggle): any tap catches with *kind of sure*, for children
  who can't time taps yet.
- A **first catch** creates a mind record at the spark's coordinate, rounded to whole degrees:
  `[ew] conf:<128 + gain>, rev:0, sal:1`.
- A **repeat catch** of the same belief adds +1 to `rev`, adds the gain to `conf` (capped at
  250), adds +1 to `sal`, and updates `touched`. The coordinate stays where the belief was
  first found.
- There are 5–9 sparks around the room at once. Spawn directions are seeded from the date,
  so a day's room is stable, and kept within lat −20 to +45 so nobody needs to look straight
  up.

### C.5 The belief deck (`beliefs_ttdb.md`)

There are 32 beliefs in four themes, written for children and true of nobody in particular.
Eight of them are **opposite pairs**, joined by `contradicts@` in both directions (lanterns
grow from these):

- **Home:** Socks come in pairs · The fridge hums when it's happy · The stairs have the same
  number of steps every day · Blankets are warmer on Sundays
- **Outside:** The sun comes up · Rain is wet · Clouds are slow · The moon follows the car
- **Friends:** Pip is my friend · Bolt likes puzzles · Friends share snacks · A wave means
  hello
- **Wonder:** Every star has a name · Shadows are shy at noon · Puddles are tiny skies ·
  Echoes answer back
- **Opposite pairs:** It will rain today / It won't rain today · The cat is asleep / The
  cat is awake · The door is open / The door is closed · Today is a quiet day / Today is a
  loud day · Lunch will be soup / Lunch will be noodles · The plant grew / The plant didn't
  grow · Pip is hiding / Pip isn't hiding · The light is on / The light is off

**Custom beliefs.** With *Allow custom beliefs* on, a child can type a belief of up to 40
characters, and it joins tomorrow's spawns. The text is never exported unless the grown-up
ticks *include custom beliefs* when exporting.

### C.6 Bedtime dream (the Dream Cycle)

Dreaming happens when the child presses **Goodnight, Tootle**, when the session timer ends,
or at the first open of a new day if no dream ran.

1. Halve `sal` for every belief.
2. Lower `conf` by 10 for any belief not seen today, to a floor of 60. Beliefs fade, but they
   never vanish.
3. Compute EPS = sal × (255 − conf) / 255 for every belief.
4. Show a 16-bar dream scene in focus mode. The mind globe turns slowly, sure beliefs settle
   into a calm glow, and the three highest-EPS beliefs pulse. Narration: *Tootle tidied up.
   Tomorrow, let's check these again.*
5. The next day, those three beliefs spawn twice as often. EPS becomes a gentle to-do list.

### C.7 Lanterns, the charging post, and storms

**Lanterns:**

- When both beliefs of an opposite pair are in Tootle's mind, a lantern appears in the room
  at the great-circle midpoint between where the two were found. There is at most one new
  lantern per day.
- A lantern is always conf 128. Tapping it, even on the beat, only makes it glow: *I'm not
  sure, and that's OK.* It can never be caught.
- The only action is **Give it a name**. The child picks from 24 friendly names (Glim, Wisp,
  Pocket, Hum…), or types one if custom text is on.
- A named lantern is written to the margin of the exported store, outside the numbered
  records, the same way the stories keep their witnesses. On screen it keeps glowing where
  it was found.

**Charging post:**

- On the first play, Tootle asks the child to point at something real in the room, such as
  a lamp or a window, and tap **Tootle's post goes here**. That direction is saved.
- Looking at the post once a day charges Tootle, which is a small celebration. The post
  marks Tootle's home direction for storms.

**Storms:**

- A storm comes at most once every 3 play days, and only once the child has at least one
  named lantern.
- The storm lasts 16 bars and uses the song's loudest section, so it seeks there. The room
  dims, sure beliefs fade out of view, and only named lanterns stay lit, with each one's
  glow leaning toward the post.
- The child follows lantern light back to the post. When the post is centred, the storm
  passes: *The fleet came home!* Every belief gets conf +10.
- If the child doesn't find the post, the storm still passes after 16 bars, with no
  penalty: *Storms always pass.*

**Pip and Bolt** appear at the screen edge with short pre-written lines: a first catch, a
first lantern, a storm, bedtime. The tone matches the story.

### C.8 Tootle's mind as a TTDB store

- The mind is serialized as a valid TTDB file (TTDB-RFC-0001) with
  `db_id: tootle-go-<random>`. Its umwelt has `role: tootle-go` and
  `globe.mapping: "lat = height in the room from eye level, lon = compass heading"`.
- Each belief is a record `@LAT<lat>LON<lon>` with an `[ew]` block. Opposite pairs carry
  `contradicts@` edges. Named lanterns sit in the margin section.
- **Export** (grown-up panel) downloads `tootle_mind_ttdb.md`. **Import** loads a friend's
  file as a read-only *friend's field*: their beliefs are shown in a second colour and can't
  be caught. Custom text from an import is hidden unless custom beliefs are allowed.
- **Back in the story:** if a mind is stored on this device, the Tootle story's `tt_mind`
  globe overlays the child's caught beliefs in a soft second colour. The story's Tootle and
  the child's Tootle share one head.

### C.9 Acceptance checks

1. Searching the code for `geolocation`, `getUserMedia` and `fetch(` finds no outside
   address.
2. On iOS, nothing asks for motion permission until the child taps *Look around*. Denying it
   falls back to drag-to-look.
3. Tap timing is measured against the audio clock, not `performance.now()`. A tap within
   ±80 ms of a beat scores *sure* on at least 9 of 10 test taps from a metronome.
4. A repeat catch never moves a belief. The coordinate is where it was first found.
5. Catching both beliefs of a pair spawns at most one lantern that day. A lantern can never
   be caught, only named.
6. The dream halves `sal`, applies the conf fade with its floor of 60, and the next day's
   spawns favour the top three by EPS.
7. A storm only happens with at least one named lantern, and it always ends within 16 bars.
8. The exported file passes the RFC-0001 structure check and opens in the main app's
   parser, with lanterns in the margin and nothing dropped.
9. The session timer ends play with the bedtime dream. The grown-up panel can't be opened by
   a single tap.
10. With reduced motion, nothing bobs or pulses. Beat timing is shown as a small filling
    bar.
