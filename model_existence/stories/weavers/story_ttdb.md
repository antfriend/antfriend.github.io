# The Two Weavers

The Two Weavers: a loop story on the engine of The map that names itself. Each record is a
step. Lat 0 is the trunk (lon 1-6) and the choice (lon 7); lat 1, 2 and 3 are branches a, b
and w (the witness, open once the reader holds a token), with the ending at lon 5. Lat 9 lon 1
is the loop, and lat 9 lon 2 the epilogue for a reader holding thread, knot and loom.

```mmpdb
db_id: tw-story-001
db_name: "The Two Weavers"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: tw-story
  role: narrative
  perspective: "a reader in the village hall"
  scope: "The Two Weavers, one path a pass, looping"
  constraints:
    - "audience: adult"
    - "default branch: a"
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
  song: ../../../sounds/weaver.MP3
  loop_s: [0.35, 378]
  offset_s: 3.267
  song_bpm: 150.008
  bpm: 99.775
  beats_per_bar: 4
  bars: 157
  sections: { act1: [0, 77], choice: [69, 77], act2: [77, 137], return: [137, 149], loop: [149, 157] }
  pacing: shuttle
  choice_default_bars: 8
```

```cursor
selected:
  - "@LAT0LON1"
preview:
  "@LAT0LON1": "A loom and one instruction"
```

---

@LAT0LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON2

## A loom and one instruction

Their mother left them a loom and one instruction: weave every thread of the world, in any order you like.

```me-step
store: tw_village
record: LAT20LON1
bars: 13
frame: [LAT20LON1]
```

```me-variant
when: [thread]
mode: append
text: "A spool of grey thread sat on the loom, matching both ends."
```
```me-variant
when: [knot]
mode: append
text: "A knot sat on the loom, tied from two ends."
```
```me-variant
when: [loom]
text: "Their mother left them a loom, already threaded, and one instruction: in any order you like."
```
```me-variant
when: all
text: "Their mother left them a loom and one instruction, and they had already followed it every way there was."
```

---

@LAT0LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON3

## Hem and collar

Wren began at the hem, with the river. Lark began at the collar, with the sky.

```me-step
store: tw_hem
record: LAT10LON1
bars: 12
frame: [LAT10LON1]
frame_a: [LAT10LON1]
frame_b: [LAT90LON1]
```

---

@LAT0LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON4

## For years they agreed

For years their tapestries agreed: the river, the mill, the name of every child in the village.

```me-step
store: tw_hem
record: LAT20LON1
bars: 12
frame: [LAT20LON1]
frame_a: [LAT10LON1, LAT20LON1, LAT30LON1]
frame_b: [LAT10LON1, LAT20LON1, LAT30LON1]
```

---

@LAT0LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON5

## The orchard

Then they reached the orchard. The world had never said whether it was in bloom. Wren wove blossom. Lark wove bare branches.

```me-step
store: tw_hem
record: LAT40LON1
bars: 12
frame: [LAT40LON1]
frame_a: [LAT40LON1]
frame_b: [LAT40LON1]
action: split
action_args: { a: 40, b: 40 }
```

---

@LAT0LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON6

## Only one could hang

Both were honest. The village wanted to know which was true, and only one tapestry could hang in the hall.

```me-step
store: tw_village
record: LAT10LON1
bars: 12
frame: [LAT10LON1, LAT10LON2, LAT10LON3]
```

---

@LAT0LON6 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON7

## In the hall

The sisters stood in the hall, each holding a finished world.

```me-step
store: tw_village
record: LAT10LON1
bars: 8
frame: [LAT10LON1, LAT10LON2, LAT10LON3]
```

---

@LAT0LON7 | created:1797552000 | updated:1797552000 | relates:choice@LAT1LON1,choice@LAT2LON1,choice@LAT3LON1

## Which world hangs in the hall?

Which world hangs in the hall? Wren's, in blossom; Lark's, bare; or both, edge to edge.

```me-step
store: tw_village
record: LAT10LON1
bars: 8
frame: [LAT10LON1]
choice:
  default: a
  options:
    - { key: a, label: "Wren's, in blossom", to: LAT1LON1 }
    - { key: b, label: "Lark's, bare", to: LAT2LON1 }
    - { key: w, label: "Both, edge to edge", to: LAT3LON1, requires: any }
```

---

@LAT1LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON2

## The hall bloomed

The hall bloomed. The village planned picnics.

```me-step
store: tw_village
record: LAT30LON2
bars: 16
frame: [LAT30LON2]
```

---

@LAT1LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON3

## North

Lark rolled up her tapestry and took the road north.

```me-step
store: tw_village
record: LAT10LON3
bars: 16
frame: [LAT10LON2, LAT10LON3]
```

---

@LAT1LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON4

## No picture of winter

Winter came. The village had no picture of it, and did not know how to wait.

```me-step
store: tw_village
record: LAT30LON1
bars: 16
frame: [LAT30LON1]
wide: true
```

---

@LAT1LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON5

## The same grey

Wren unpicked the last thread of her tapestry to mend a coat. It was the same grey as the first thread of Lark's.

```me-step
store: tw_hem
record: LAT90LON1
bars: 12
frame: [LAT90LON1]
frame_a: [LAT90LON1]
frame_b: [LAT90LON1]
zoom: 10
```

---

@LAT1LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## Before the thaw

She sent for her sister before the thaw.

```me-step
store: tw_village
record: LAT10LON2
bars: 12
frame: [LAT10LON2, LAT10LON3]
ending: a
grants: thread
```

---

@LAT2LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON2

## Quiet and bare

The hall went quiet and bare. The village stacked wood.

```me-step
store: tw_village
record: LAT30LON1
bars: 16
frame: [LAT30LON1]
```

---

@LAT2LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON3

## South

Wren rolled up her tapestry and took the road south.

```me-step
store: tw_village
record: LAT10LON2
bars: 16
frame: [LAT10LON2, LAT10LON3]
```

---

@LAT2LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON4

## No picture of spring

Spring came anyway. The village had no picture of it, and did not trust it.

```me-step
store: tw_village
record: LAT30LON2
bars: 16
frame: [LAT30LON2]
wide: true
```

---

@LAT2LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON5

## A knot at the collar

Lark found a knot at her collar's first thread. Tied into it was the end of Wren's last.

```me-step
store: tw_collar
record: LAT90LON1
bars: 12
frame: [LAT90LON1]
frame_b: [LAT90LON1]
zoom: 10
```

---

@LAT2LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## To give it back

She walked south to give it back.

```me-step
store: tw_village
record: LAT10LON3
bars: 12
frame: [LAT10LON2, LAT10LON3]
ending: b
grants: knot
```

---

@LAT3LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON2

## Hem to collar

They hung both, hem to collar, and the edges met.

```me-step
store: tw_village
record: LAT10LON1
bars: 16
frame: [LAT10LON1]
```

---

@LAT3LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON3

## A ring

Wren's last thread ran straight into Lark's first. The loom had woven a ring.

```me-step
store: tw_hem
record: LAT90LON1
bars: 16
frame: [LAT90LON1]
frame_a: [LAT90LON1]
frame_b: [LAT90LON1]
zoom: 12
```

---

@LAT3LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON4

## Bloomed and went bare

Along the seam the orchard bloomed and went bare, bloomed and went bare, and the village watched the seasons turn.

```me-step
store: tw_village
record: LAT30LON1
bars: 16
frame: [LAT30LON1, LAT30LON2]
```

---

@LAT3LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON5

## A gift

They read the instruction again: *in any order you like*. It had never been a test. It was a gift.

```me-step
store: tw_village
record: LAT20LON1
bars: 12
frame: [LAT20LON1]
```

---

@LAT3LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## Left threaded

They left the loom threaded for whoever came next.

```me-step
store: tw_village
record: LAT20LON1
bars: 12
frame: [LAT20LON1]
wide: true
ending: w
grants: loom
```

---

@LAT9LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## Their daughters

Years later their daughters were left a loom and one instruction.

Echoes the essay: [step 11, Two walkers](?story=essay#step-11)

```me-step
store: tw_village
record: LAT20LON1
bars: 8
frame: [LAT20LON1]
loop: true
```

```me-variant
when: [thread]
mode: append
text: "And a spool of grey thread."
```
```me-variant
when: [loom]
mode: append
text: "The loom was already threaded."
```

---

@LAT9LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## Both ways at once

Their daughters wove the orchard both ways at once. Walk past it one way and it blooms; walk back and it's bare. The village hangs it in the hall and argues about it happily.

```me-step
store: tw_village
record: LAT20LON1
bars: 8
frame: [LAT20LON1]
loop: true
requires: all
shots:
  - { bars: 4, focus: globe, wide: true }
  - { bars: 4, focus: record }
```

---
