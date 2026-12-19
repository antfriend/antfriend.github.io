# The Mapmaker of the Unfinished Sea

The Mapmaker of the Unfinished Sea: a loop story on the engine of The map that names itself. Each record is a
step. Lat 0 is the trunk (lon 1-6) and the choice (lon 7); lat 1, 2 and 3 are branches a, b
and w (the witness, open once the reader holds a token), with the ending at lon 5. Lat 9 lon 1
is the loop, and lat 9 lon 2 the epilogue for a reader holding vial, light and ring.

```mmpdb
db_id: ms-story-001
db_name: "The Mapmaker of the Unfinished Sea"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: ms-story
  role: narrative
  perspective: "a reader beside the mapmaker, Isel Varra"
  scope: "The Mapmaker of the Unfinished Sea, one path a pass, looping with the song"
  constraints:
    - "audience: adult"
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
  bpm: 136
  offset_s: 0.511
  beats_per_bar: 4
  bars: 157
  sections: { act1: [0, 77], choice: [69, 77], act2: [77, 137], return: [137, 149], loop: [149, 157] }
  pacing: tide
  choice_default_bars: 8
```

```cursor
selected:
  - "@LAT0LON1"
preview:
  "@LAT0LON1": "Grandmother's atlas"
```

---

@LAT0LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON2

## Grandmother's atlas

Every island in the Ledger Sea was somebody's word first. Isel Varra's grandmother left her an atlas with its last page missing.

```me-step
store: ms_atlas
record: LAT0LON1
bars: 13
frame: [LAT0LON1]
```

```me-variant
when: [vial]
mode: append
text: "On her desk, a vial of scraped ink caught the light."
```
```me-variant
when: [light]
mode: append
text: "In the margin of the last page was a name."
```
```me-variant
when: [ring]
text: "Every island in the Ledger Sea was somebody's word first. Isel knew the sea was a ring."
```
```me-variant
when: all
text: "Every island in the Ledger Sea was somebody's word first, and the lighthouse was somebody's name."
```

---

@LAT0LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON3

## Thornwick

Isel wrote a name, *Thornwick*, and by morning gulls were nesting on it.

```me-step
store: ms_atlas
record: LAT10LON1
bars: 12
frame: [LAT10LON1]
zoom: 8
```

---

@LAT0LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON4

## A ledger of the world

She gave every island two numbers, a latitude and a longitude, and the atlas became a ledger of the world.

```me-step
store: ms_atlas
record: LAT10LON2
bars: 12
frame: [LAT10LON1, LAT10LON2, LAT10LON3]
```

---

@LAT0LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON5

## Dated tomorrow

Among her entries she found one in her own hand, dated tomorrow: *This island appears on no chart I will ever draw.*

```me-step
store: ms_atlas
record: LAT50LON1
bars: 12
frame: [LAT50LON1]
zoom: 12
```

---

@LAT0LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON6

## East of the last longitude

The fishermen said there was only fog east of the last longitude, and that boats which went in came back facing the way they had left.

```me-step
store: ms_sea
record: LAT20LON9
bars: 12
frame: [LAT20LON1, LAT20LON9]
```

---

@LAT0LON6 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON7

## On the quay

Isel stood on the quay with a small boat and a blank page.

```me-step
store: ms_sea
record: LAT10LON1
bars: 8
frame: [LAT10LON1, LAT10LON2]
```

---

@LAT0LON7 | created:1797552000 | updated:1797552000 | relates:choice@LAT1LON1,choice@LAT2LON1,choice@LAT3LON1

## What does the mapmaker do?

What does the mapmaker do? Draw the island anyway, sail east into the fog, or call out across the water.

```me-step
store: ms_sea
record: LAT10LON2
bars: 8
frame: [LAT10LON2]
choice:
  default: b
  options:
    - { key: a, label: "Draw the island anyway", to: LAT1LON1 }
    - { key: b, label: "Sail east into the fog", to: LAT2LON1 }
    - { key: w, label: "Call out across the water", to: LAT3LON1, requires: any }
```

---

@LAT1LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON2

## There it was

She drew the island at a careful coordinate. In the morning, there it was.

```me-step
store: ms_atlas
record: LAT50LON1
bars: 16
frame: [LAT50LON1]
```

---

@LAT1LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON3

## Made untrue

But the entry still read *appears on no chart I will ever draw*. The atlas now held a sentence it had made untrue.

```me-step
store: ms_atlas
record: LAT50LON1
bars: 16
frame: [LAT50LON1]
action: add_edge
action_args: { from: LAT50LON1, type: drawn_at, to: LAT10LON3 }
```

---

@LAT1LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON4

## Blurring

The other islands began to blur at their edges. The sea was forgetting which words to keep.

```me-step
store: ms_atlas
record: LAT10LON2
bars: 16
frame: [LAT10LON1, LAT10LON2, LAT10LON3]
wide: true
```

---

@LAT1LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON5

## Scraped off

She scraped the island off the page. The sea steadied, and she swept the scrapings into a glass vial.

```me-step
store: ms_atlas
record: LAT50LON1
bars: 12
frame: [LAT50LON1]
```

---

@LAT1LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## Blank on purpose

She kept the vial beside the missing page. Some pages, she knew now, keep the sea alive by staying blank.

```me-step
store: ms_atlas
record: LAT90LON1
bars: 12
frame: [LAT90LON1]
ending: a
grants: vial
```

---

@LAT2LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON2

## Past the last longitude

She rowed past the last longitude anyone had numbered. The compass kept counting, into numbers she did not know.

```me-step
store: ms_sea
record: LAT20LON9
bars: 16
frame: [LAT20LON1, LAT20LON9]
```

---

@LAT2LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON3

## Every direction east

The fog closed behind her. Every direction looked like east.

```me-step
store: ms_fog
record: LAT10LON1
bars: 16
frame: [LAT10LON1]
wide: true
action: fog
```

---

@LAT2LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON4

## Ash

A lighthouse stood in the fog. Its keeper gave his name, Ash, but no chart in her satchel could take his position.

```me-step
store: ms_fog
record: LAT10LON2
bars: 16
frame: [LAT10LON2]
action: parser_reject
```

---

@LAT2LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON5

## Lighter than a coordinate

He had kept the light for every mapmaker who turned back. He could not come with her. "A name," he said, "travels lighter than a coordinate."

```me-step
store: ms_fog
record: LAT10LON2
bars: 12
frame: [LAT10LON2]
zoom: 10
```

---

@LAT2LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## One word in the margin

She sailed home and left the last page blank on purpose. In its margin she wrote one word: *Ash*.

```me-step
store: ms_atlas
record: LAT90LON1
bars: 12
frame: [LAT90LON1]
ending: b
grants: light
```

---

@LAT3LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON2

## Across the water

She called across the water instead of sailing it.

```me-step
store: ms_sea
record: LAT10LON1
bars: 16
frame: [LAT10LON1, LAT20LON9]
wide: true
```

---

@LAT3LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON3

## A voice with a name

A voice answered from the fog with a name: the one her grandmother had written in the margin of the first page.

```me-step
store: ms_fog
record: LAT10LON2
bars: 16
frame: [LAT10LON2]
action: parser_reject
```

---

@LAT3LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON4

## The sea was a ring

Isel turned back to the atlas. The first page and the missing last page were meant to touch. The sea was a ring.

```me-step
store: ms_atlas
record: LAT90LON2
bars: 16
frame: [LAT90LON1, LAT90LON2]
```

---

@LAT3LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON5

## Nothing was missing

Nothing was missing. The atlas had been finished the whole time, with a margin where the last page would go.

```me-step
store: ms_atlas
record: LAT0LON1
bars: 12
frame: [LAT0LON1]
wide: true
```

---

@LAT3LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## The margin full

Years later she gave the atlas to her granddaughter, the last page blank and the margin full.

```me-step
store: ms_atlas
record: LAT0LON1
bars: 12
frame: [LAT0LON1]
ending: w
grants: ring
```

---

@LAT9LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## The first page

Her granddaughter opened the atlas to the first page. Every island in the Ledger Sea was somebody's word first.

Echoes the essay: [step 22, A proof past every numeral](?story=essay#step-22)

```me-step
store: ms_atlas
record: LAT0LON1
bars: 8
frame: [LAT0LON1]
loop: true
```

```me-variant
when: [light]
mode: append
text: "And one was somebody's name."
```
```me-variant
when: [ring]
mode: append
text: "She read the margin first."
```

---

@LAT9LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## A name instead of a map

With ink from the vial, Isel drew Ash's lighthouse in the margin, not on the chart. Her granddaughter took the boat east, carrying a name instead of a map.

```me-step
store: ms_atlas
record: LAT90LON2
bars: 8
frame: [LAT90LON2]
loop: true
requires: all
shots:
  - { bars: 4, focus: globe, wide: true }
  - { bars: 4, focus: record }
```

---
