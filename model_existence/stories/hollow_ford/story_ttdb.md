# The Census of Hollow Ford

The Census of Hollow Ford: a loop story on the engine of The map that names itself. Each record is a
step. Lat 0 is the trunk (lon 1-6) and the choice (lon 7); lat 1, 2 and 3 are branches a, b
and w (the witness, open once the reader holds a token), with the ending at lon 5. Lat 9 lon 1
is the loop, and lat 9 lon 2 the epilogue for a reader holding scrap, pen and margin.

```mmpdb
db_id: hf-story-001
db_name: "The Census of Hollow Ford"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: hf-story
  role: narrative
  perspective: "a reader beside the census-taker, Mara Quill"
  scope: "The Census of Hollow Ford, one path a pass, looping"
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
  song: ../../../sounds/folk.MP3
  loop_s: [1.375, 218]
  offset_s: 1.503
  song_bpm: 112.044
  bpm: 173.941
  beats_per_bar: 4
  bars: 157
  sections: { act1: [0, 77], choice: [69, 77], act2: [77, 137], return: [137, 149], loop: [149, 157] }
  pacing: ledger
  choice_default_bars: 8
```

```cursor
selected:
  - "@LAT0LON1"
preview:
  "@LAT0LON1": "The register"
```

---

@LAT0LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON2

## The register

Hollow Ford was a town the way a sum is a number. Every resident was a line in the register, and every line had a number.

```me-step
store: hf_register
record: LAT0LON1
bars: 13
frame: [LAT0LON1]
```

```me-variant
when: [scrap]
mode: append
text: "Every sum, Mara knew now, starts from a line that isn't counted."
```
```me-variant
when: [pen]
text: "Hollow Ford was a town the way a sum is a number. The pen in Mara's coat was older than the book."
```
```me-variant
when: [margin]
text: "Hollow Ford was a town the way a sum is a number. Mara had seen the margin. She opened the book anyway."
```
```me-variant
when: all
text: "Hollow Ford was a town the way a sum is a number, and Mara knew every way to count it."
```

---

@LAT0LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON3

## Over the ford

Mara Quill came over the ford with a satchel and an appointment: census-taker, after Abel Fenn, who had left the book open on the counter.

```me-step
store: hf_town
record: LAT20LON2
bars: 12
frame: [LAT10LON1, LAT20LON2]
```

---

@LAT0LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON4

## House by house

She counted house by house, and the book agreed with her: two hundred and twelve lines, two hundred and twelve souls. A town is easy to count when it holds still.

```me-step
store: hf_register
record: LAT30LON1
bars: 12
frame: [LAT10LON2, LAT20LON1, LAT30LON1]
```

---

@LAT0LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON5

## The man at the mill

At the mill a man was mending the wheel. Tobiah Wren, he said. She found no line for him, and everyone she asked swore he had always lived there.

```me-step
store: hf_town
record: LAT20LON1
bars: 12
frame: [LAT10LON2, LAT20LON1]
```

---

@LAT0LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON6

## Line 213

She wrote him in as line 213. By morning the number had walked off the page, and the ink of his name was still wet.

```me-step
store: hf_register
record: LAT30LON2
bars: 12
frame: [LAT30LON1, LAT30LON2]
```

---

@LAT0LON6 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON7

## Until the bell

The elders gave her until the bell. Strike his name and the book balances, or search the register back to its first page.

```me-step
store: hf_town
record: LAT10LON3
bars: 8
frame: [LAT10LON3, LAT20LON1, LAT20LON2]
```

---

@LAT0LON7 | created:1797552000 | updated:1797552000 | relates:choice@LAT1LON1,choice@LAT2LON1,choice@LAT3LON1

## What does the census-taker do?

What does the census-taker do? Strike his name, search to the first page, or ask him to write his own line.

```me-step
store: hf_town
record: LAT20LON1
bars: 8
frame: [LAT20LON1]
choice:
  default: b
  options:
    - { key: a, label: "Strike his name", to: LAT1LON1 }
    - { key: b, label: "Search to the first page", to: LAT2LON1 }
    - { key: w, label: "Ask him to write his own line", to: LAT3LON1, requires: any }
```

---

@LAT1LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON2

## One clean line

She drew one clean line through his name. The book balanced to the last digit, and it felt like closing a window.

```me-step
store: hf_register
record: LAT30LON2
bars: 16
frame: [LAT30LON2]
```

---

@LAT1LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON3

## The wheel stops

The next week the mill wheel stopped. No one in Hollow Ford remembered how to mend it, or anyone who had.

```me-step
store: hf_town
record: LAT10LON2
bars: 16
frame: [LAT10LON2]
```

---

@LAT1LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON4

## The spring melt

The spring melt came over the stopped wheel and into the lower houses. The register was perfect. The town was wet to the knees.

```me-step
store: hf_town
record: LAT30LON1
bars: 16
frame: [LAT10LON1, LAT30LON1]
```

---

@LAT1LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON5

## A scrap in the dust

In the mill's dust she found a scrap of register paper in faded ink, unnumbered: *Whoever counts, counts from here.*

```me-step
store: hf_town
record: LAT10LON2
bars: 12
frame: [LAT10LON2]
```

---

@LAT1LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## Her book no longer balanced

She left Hollow Ford with the scrap in her coat. The town's book balanced; hers no longer did, and she liked it better.

```me-step
store: hf_register
record: LAT10LON1
bars: 12
frame: [LAT10LON1]
ending: a
grants: scrap
```

---

@LAT2LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON2

## Backward

She read the register backward, line by line. The names grew older, the hands more careful, the numbers smaller.

```me-step
store: hf_register
record: LAT30LON1
bars: 16
frame: [LAT30LON1, LAT20LON1]
action: walk
action_args: { from: LAT30LON2, type: older }
```

---

@LAT2LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON3

## Onion skin

Past the ford-keepers and the first millers, the pages thinned to onion skin, and the numbers ran down toward one like water toward a drain.

```me-step
store: hf_register
record: LAT20LON1
bars: 16
frame: [LAT20LON1, LAT10LON2]
```

---

@LAT2LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON4

## Line 1

Line 1 had no number beside it. It was written in Tobiah's hand: the name of the town, and under it, his own.

```me-step
store: hf_register
record: LAT10LON1
bars: 16
frame: [LAT10LON1]
zoom: 10
```

---

@LAT2LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON5

## Outside the sum

He was waiting at the mill. "Someone has to stand outside the sum," he said, "or there is nothing to add up."

```me-step
store: hf_town
record: LAT20LON1
bars: 12
frame: [LAT10LON2, LAT20LON1]
```

---

@LAT2LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## His pen

He gave her his pen. She did not strike his name, the book did not balance, and Hollow Ford went on.

```me-step
store: hf_town
record: LAT20LON1
bars: 12
frame: [LAT20LON1, LAT20LON2]
ending: b
grants: pen
```

---

@LAT3LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON2

## His own line

She held out the register and asked him to write his own line. He looked at her a long time, then took the pen.

```me-step
store: hf_town
record: LAT20LON1
bars: 16
frame: [LAT20LON1, LAT20LON2]
```

---

@LAT3LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON3

## The ink stayed

He wrote his name with no number beside it, in the margin. This time the ink stayed.

```me-step
store: hf_register
record: LAT90LON1
bars: 16
frame: [LAT90LON1]
zoom: 8
```

---

@LAT3LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON4

## The margin

The margin, she saw, ran the length of every page. It was full of names, none of them numbered, all in different hands.

```me-step
store: hf_register
record: LAT90LON1
bars: 16
frame: [LAT90LON1, LAT10LON1]
```

---

@LAT3LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON5

## Her own name

Near the bottom was her own name, in a hand that was not hers, dated next year, in a valley she had never seen.

```me-step
store: hf_register
record: LAT90LON1
bars: 12
frame: [LAT90LON1]
zoom: 14
```

---

@LAT3LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## How a town begins

She understood the appointment at last. She had not come to count Hollow Ford. She had come to learn how a town begins.

```me-step
store: hf_valley
record: LAT10LON1
bars: 12
frame: [LAT10LON1]
wide: true
ending: w
grants: margin
```

---

@LAT9LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## A first line

In a new valley she opened a blank register and wrote a first line she could not number.

Echoes the essay: [step 23, Not a coordinate, a name](?story=essay#step-23)

```me-step
store: hf_valley
record: LAT10LON2
bars: 8
frame: [LAT10LON2]
loop: true
```

```me-variant
when: [pen]
mode: append
text: "She wrote it with Tobiah's pen."
```
```me-variant
when: [margin]
mode: append
text: "In the margin, there was already room."
```

---

@LAT9LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## Unnumbered

Mara's desk held a scrap, a pen, and a margin. The valley's register began with her name, unnumbered. That spring a boy came over the new ford, asking for work at the mill.

```me-step
store: hf_valley
record: LAT10LON2
bars: 8
frame: [LAT10LON2]
loop: true
requires: all
shots:
  - { bars: 4, focus: globe, wide: true }
  - { bars: 4, focus: record }
```

---
