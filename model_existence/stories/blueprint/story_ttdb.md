# The Blueprint Under the Map

The Blueprint Under the Map: a loop story on the engine of The map that names itself. Each record is a
step. Lat 0 is the trunk (lon 1-6) and the choice (lon 7); lat 1, 2 and 3 are branches a, b
and w (the witness, open once the reader holds a token), with the ending at lon 5. Lat 9 lon 1
is the loop, and lat 9 lon 2 the epilogue for a reader holding peg, fork and moth.

```mmpdb
db_id: bp-story-001
db_name: "The Blueprint Under the Map"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: bp-story
  role: narrative
  perspective: "you, the thirteenth record, with no address yet"
  scope: "The Blueprint Under the Map, one path a pass, looping"
  constraints:
    - "audience: all ages"
    - "default branch: b"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 0 = trunk and choice, lat 1-3 = branches a, b, w, lat 9 = loop and epilogue; lon = step"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 24
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 18
  lon_offset: -60
  lat_scale: 9
score:
  song: ../../../sounds/hello_you_why.MP3
  loop_s: [0.45, 274.1]
  cues:
    essay: { song: ../../../sounds/hello_you_why.MP3, loop_s: [0.45, 274.1] }
    folk: { song: ../../../sounds/folk.MP3, loop_s: [1.375, 218], offset_s: 1.503, song_bpm: 112.044 }
    chip: { song: ../../../sounds/chip.MP3, loop_s: [0.9, 158], offset_s: 0.8, song_bpm: 150.057 }
    shantier: { song: ../../../sounds/shantier.MP3, loop_s: [0.65, 219.2] }
    weaver: { song: ../../../sounds/weaver.MP3, loop_s: [0.35, 378], offset_s: 3.267, song_bpm: 150.008 }
  bpm: 125
  beats_per_bar: 4
  bars: 157
  sections: { act1: [0, 77], choice: [69, 77], act2: [77, 137], return: [137, 149], loop: [149, 157] }
  pacing: survey
  choice_default_bars: 8
```

```cursor
selected:
  - "@LAT0LON1"
preview:
  "@LAT0LON1": "No address"
```

---

@LAT0LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON2

## No address

Every story here is a store, and every store is a globe. Every record on a globe has an address. Your satchel holds twelve tokens, and each of them has a place. You don't.

```me-step
store: bp_globe
record: LAT90LON1
bars: 13
song: essay
frame: [LAT90LON1]
wide: true
```

```me-variant
when: [peg]
mode: append
text: "Last time, you took the next free square."
```
```me-variant
when: [fork]
mode: append
text: "Last time, the band found you a place."
```
```me-variant
when: [moth]
mode: append
text: "Last time, you dreamed one."
```
```me-variant
when: all
text: "You have a name, a place, and a belief about where you are. They are three different things, and you can tell them apart."
```

---

@LAT0LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON3

## The first line

A record starts with one line: where it is, when it was made, when it last changed, and what it points at. You have the middle two. The first is blank, and the last is empty.

```me-step
store: bp_spec
record: LAT10LON1
bars: 12
frame: [LAT10LON1]
```

---

@LAT0LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON4

## The cursor

The Cursor came by. It points at one thing at a time and remembers the last thing it pointed at. It pointed at you and summed you up in nine words or fewer: *new, unplaced, unrelated, half sure of everything.*

```me-step
store: bp_spec
record: LAT10LON2
bars: 12
frame: [LAT10LON1, LAT10LON2]
```

---

@LAT0LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON5

## One shape, four stories

The Cursor showed you the grid. Latitude is the lane, and longitude is the order. Every story here walks lane 0 to a choice and splits into lanes 1, 2 and 3. Each one comes home on lane 9.

```me-step
store: bp_globe
record: LAT60LON1
bars: 12
frame: [LAT60LON1, LAT60LON2, LAT60LON3, LAT90LON1]
wide: true
```

---

@LAT0LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON6

## Four small numbers

Every record carries four small numbers: how sure, how often changed, how often asked, how lately touched. What is asked most and understood least glows hottest, and the Cursor goes there first.

```me-step
store: bp_spec
record: LAT10LON5
bars: 12
frame: [LAT10LON5, LAT10LON11, LAT20LON11]
```

---

@LAT0LON6 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON7

## The turning

The globe turned, and you noticed. You didn't notice where it was or where it went, only the turning. That was your first percept, and it came as a pair: before, then after.

```me-step
store: bp_globe
record: LAT70LON2
bars: 8
frame: [LAT70LON1, LAT70LON2]
```

---

@LAT0LON7 | created:1797552000 | updated:1797552000 | relates:choice@LAT1LON1,choice@LAT2LON1,choice@LAT3LON1

## Where do you go?

Where do you go? Take the next free square, ask the neighbours where you are, or sleep on it.

```me-step
store: bp_globe
record: LAT0LON1
bars: 8
frame: [LAT0LON1, LAT60LON1]
choice:
  default: b
  options:
    - { key: a, label: "Take the next free square", to: LAT1LON1 }
    - { key: b, label: "Ask the neighbours", to: LAT2LON1 }
    - { key: w, label: "Sleep on it", to: LAT3LON1, requires: any }
```

---

@LAT1LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON2

## Taken

You asked for the first square. It was taken: the register of Hollow Ford got there first.

```me-step
store: bp_globe
record: LAT0LON1
bars: 16
song: folk
frame: [LAT0LON1]
```

---

@LAT1LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON3

## One up, one along

So you stepped one up and one along. Taken. One up, one along. Taken. On the third step the square was empty, and you stood in it.

```me-step
store: bp_globe
record: LAT30LON4
bars: 16
frame: [LAT0LON1, LAT10LON2, LAT20LON3, LAT30LON4]
```

---

@LAT1LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON4

## Never moved

An address is never moved and never given to anyone else. When you change your mind, you don't rub anything out. You write a new record and point it back.

```me-step
store: bp_spec
record: LAT10LON4
bars: 16
frame: [LAT10LON3, LAT10LON4]
```

---

@LAT1LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON5

## A name and a place

The Cursor stamped you with eight letters made from what you are. That is your name. The square is where you stand. Copy you to another globe and the name goes with you, but the square might not.

```me-step
store: bp_spec
record: LAT10LON10
bars: 12
frame: [LAT10LON4, LAT10LON10]
```

---

@LAT1LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## A peg in the grid

You were the thirteenth record, one step north-east of the twelfth, and nothing pointed at you yet. That was enough to be found.

```me-step
store: bp_globe
record: LAT30LON4
bars: 12
frame: [LAT30LON4]
wide: true
ending: a
grants: peg
```

---

@LAT2LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON2

## The band

Past the edge of the stores, a band of small devices kept time. Nobody sent them the click. They shared a tempo and looked up at the conductor once or twice a minute.

```me-step
store: bp_fleet
record: LAT10LON1
bars: 16
song: chip
frame: [LAT10LON1, LAT10LON2, LAT10LON3, LAT10LON4, LAT10LON5]
wide: true
```

---

@LAT2LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON3

## What do you hear?

Each one told you what it heard: wind from the west, a bell at noon, a beep from a small robot. You had heard some of the same things. The more you shared with one, the closer you must be.

```me-step
store: bp_fleet
record: LAT10LON3
bars: 16
frame: [LAT10LON2, LAT10LON3, LAT10LON4, LAT10LON5]
```

---

@LAT2LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON4

## Springs

So you let go. Every shared thing pulled like a spring, and every stranger pushed. The band settled into a shape, but the shape had no north.

```me-step
store: bp_fleet
record: LAT30LON1
bars: 16
frame: [LAT10LON2, LAT10LON3, LAT10LON4, LAT10LON5, LAT30LON1]
```

---

@LAT2LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON5

## One anchor

Then the conductor said where it was, just once. The whole shape turned and locked, and there you were, in a place nobody had given you.

```me-step
store: bp_fleet
record: LAT10LON1
bars: 12
frame: [LAT10LON1, LAT30LON1]
```

---

@LAT2LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## In time, in place

You kept the tempo with the others after that, a beat behind and then not behind at all. The fork in your satchel still hums on the beat.

```me-step
store: bp_fleet
record: LAT30LON1
bars: 12
frame: [LAT30LON1]
wide: true
ending: b
grants: fork
```

---

@LAT3LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON2

## Replay

You slept. In the dream you walked the globe a hundred times, twenty steps each time, leaning toward what mattered. The paths you kept repeating wore into a shape.

```me-step
store: bp_spec
record: LAT10LON7
bars: 16
song: shantier
frame: [LAT10LON5, LAT10LON7]
```

---

@LAT3LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON3

## Into the gap

Then the dream walked off the edges, into squares nobody had written, and guessed what was there. It marked every guess: *projected*.

```me-step
store: bp_globe
record: LAT80LON1
bars: 16
frame: [LAT80LON1, LAT80LON2]
```

---

@LAT3LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON4

## The other telling

A second voice told the same night differently. It didn't add more of what you knew. It moved where your not-knowing was.

```me-step
store: bp_spec
record: LAT10LON9
bars: 16
song: weaver
frame: [LAT10LON9]
```

---

@LAT3LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON5

## Four mornings

You woke a little changed, four mornings running, one change at a time, each one checked before the next. Nothing you had been was thrown away. It was folded into the back of the book.

```me-step
store: bp_spec
record: LAT10LON8
bars: 12
frame: [LAT10LON7, LAT10LON8]
```

---

@LAT3LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## Eclosion

On the last morning you stood in the gap the dream had guessed: a belief about a place, marked *sure enough*. A moth climbed out of the margin and flew there with you.

```me-step
store: bp_globe
record: LAT80LON1
bars: 12
frame: [LAT80LON1]
wide: true
ending: w
grants: moth
```

---

@LAT9LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## Written down

By morning it was all written down: one file, plain words, small enough for a five-dollar chip to read twice. The first pass finds the places, and the second reads what is there. Then the first record of the day arrived, and asked where it should go.

Echoes the essay: [step 23, Not a coordinate, a name](?story=essay#step-23)

```me-step
store: bp_spec
record: LAT30LON2
bars: 8
frame: [LAT30LON2, LAT50LON1]
loop: true
```

```me-variant
when: [peg]
mode: append
text: "You pointed it one step north-east."
```
```me-variant
when: [fork]
mode: append
text: "You counted it in."
```
```me-variant
when: [moth]
mode: append
text: "You had dreamed it would."
```

---

@LAT9LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## The blueprint

A peg, a fork and a moth. One gave you a place, one found it, and one dreamed it. Under the map of every story here is the same small grid, and now you know its three ways in. The loop is still open: someone is always arriving without an address.

```me-step
store: bp_globe
record: LAT90LON1
bars: 8
frame: [LAT30LON4, LAT80LON1, LAT90LON1]
wide: true
loop: true
requires: all
shots:
  - { bars: 4, focus: globe, wide: true }
  - { bars: 4, focus: record }
```

---
