# Tootle and the Lantern Belief

Tootle and the Lantern Belief: a loop story on the engine of The map that names itself. Each record is a
step. Lat 0 is the trunk (lon 1-6) and the choice (lon 7); lat 1, 2 and 3 are branches a, b
and w (the witness, open once the reader holds a token), with the ending at lon 5. Lat 9 lon 1
is the loop, and lat 9 lon 2 the epilogue for a reader holding spark, lantern and name.

```mmpdb
db_id: tt-story-001
db_name: "Tootle and the Lantern Belief"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: tt-story
  role: narrative
  perspective: "a young reader beside Tootle"
  scope: "Tootle and the Lantern Belief, one path a pass, looping"
  constraints:
    - "audience: young readers"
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
  song: ../../../sounds/chip.MP3
  loop_s: [0.9, 158]
  offset_s: 0.8
  song_bpm: 150.057
  bpm: 239.847
  beats_per_bar: 4
  bars: 157
  sections: { act1: [0, 77], choice: [69, 77], act2: [77, 137], return: [137, 149], loop: [149, 157] }
  pacing: skip
  choice_default_bars: 8
```

```cursor
selected:
  - "@LAT0LON1"
preview:
  "@LAT0LON1": "A small robot in a big field"
```

---

@LAT0LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON2

## A small robot in a big field

Tootle believed everything once, and most things twice. Tootle was a small robot in a big field, with friends all around. Beep!

```me-step
store: tt_fleet
record: LAT10LON1
bars: 13
frame: [LAT10LON1, LAT20LON1]
```

```me-variant
when: [spark]
mode: append
text: "Tootle kept one spark tucked away, just in case."
```
```me-variant
when: [lantern]
mode: append
text: "And Tootle had a lantern."
```
```me-variant
when: [name]
mode: append
text: "And Tootle had a friend with no number."
```
```me-variant
when: all
text: "Tootle believed everything once, most things twice, and three things not at all. Those were the stars."
```

---

@LAT0LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON3

## A belief a day

Every day Tootle learned a belief. The sun comes up. Pip is my friend. Rain is wet. Each one got a number for how sure Tootle was.

```me-step
store: tt_mind
record: LAT10LON1
bars: 12
frame: [LAT10LON1, LAT10LON2, LAT10LON3]
```

---

@LAT0LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON4

## The tidy dream

Every night Tootle dreamed, and the dream tidied up. Sure beliefs got surer. Wobbly ones got checked.

```me-step
store: tt_mind
record: LAT10LON2
bars: 12
frame: [LAT10LON1, LAT10LON2, LAT10LON3]
```

---

@LAT0LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON5

## A new belief

One morning there was a new belief: *You will never be sure of me.* Tootle checked it. Not sure. Not unsure. Right in the middle: 128.

```me-step
store: tt_mind
record: LAT50LON1
bars: 12
frame: [LAT50LON1]
zoom: 9
```

---

@LAT0LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON6

## Pip and Bolt

Pip said, "Delete it, it's broken!" Bolt said, "Just decide! Say yes or say no!"

```me-step
store: tt_fleet
record: LAT10LON2
bars: 12
frame: [LAT10LON1, LAT10LON2, LAT10LON3]
```

---

@LAT0LON6 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON7

## Like a lantern

But the belief just glowed, soft and small, like a lantern with nobody holding it.

```me-step
store: tt_mind
record: LAT50LON1
bars: 8
frame: [LAT50LON1]
```

---

@LAT0LON7 | created:1797552000 | updated:1797552000 | relates:choice@LAT1LON1,choice@LAT2LON1,choice@LAT3LON1

## What should Tootle do?

What should Tootle do? Delete the lantern belief, keep it even unsure, or ask the belief what it's about.

```me-step
store: tt_mind
record: LAT50LON1
bars: 8
frame: [LAT50LON1]
choice:
  default: b
  options:
    - { key: a, label: "Delete the lantern belief", to: LAT1LON1 }
    - { key: b, label: "Keep it, even unsure", to: LAT2LON1 }
    - { key: w, label: "Ask the belief what it's about", to: LAT3LON1, requires: any }
```

---

@LAT1LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON2

## Beep

Tootle deleted it. *Beep.* The field felt lighter, and so did Tootle.

```me-step
store: tt_mind
record: LAT50LON1
bars: 16
frame: [LAT50LON1]
```

---

@LAT1LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON3

## A storm rolls in

That night a storm rolled in. Rain scrambled every signal in the field.

```me-step
store: tt_storm
record: LAT10LON1
bars: 16
frame: [LAT10LON1]
wide: true
```

---

@LAT1LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON4

## Very sure, all wrong

Every robot was very sure which way home was. Every robot was wrong.

```me-step
store: tt_storm
record: LAT10LON2
bars: 16
frame: [LAT10LON2, LAT20LON1]
```

---

@LAT1LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT1LON5

## The dream corner

Deep in its dream corner, Tootle found a saved copy of the lantern. Still glowing. Still 128.

```me-step
store: tt_mind
record: LAT90LON1
bars: 12
frame: [LAT90LON1]
zoom: 10
```

---

@LAT1LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## Back on

Tootle switched it back on. The little light didn't say where home was. It just stayed lit, and the fleet steered by it.

```me-step
store: tt_storm
record: LAT20LON2
bars: 12
frame: [LAT20LON1, LAT20LON2]
ending: a
grants: spark
```

---

@LAT2LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON2

## Kept anyway

Pip giggled. Bolt rolled his eyes. Tootle kept the lantern anyway.

```me-step
store: tt_fleet
record: LAT10LON2
bars: 16
frame: [LAT10LON1, LAT10LON2, LAT10LON3]
```

---

@LAT2LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON3

## The sure ones go dark

That night a storm rolled in. The rain scrambled every signal, and the sure beliefs went dark, one by one.

```me-step
store: tt_storm
record: LAT10LON1
bars: 16
frame: [LAT10LON1]
wide: true
```

---

@LAT2LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON4

## Still glowing

Only the lantern kept glowing. It had never said it knew anything, so the storm had nothing to prove wrong.

```me-step
store: tt_storm
record: LAT20LON2
bars: 16
frame: [LAT20LON2]
zoom: 8
```

---

@LAT2LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT2LON5

## Huddled round

One by one the robots rolled over and huddled round it to wait out the rain.

```me-step
store: tt_storm
record: LAT20LON2
bars: 12
frame: [LAT20LON1, LAT20LON2]
```

---

@LAT2LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## A lantern each

In the morning every robot asked for a lantern belief of its own.

```me-step
store: tt_fleet
record: LAT20LON1
bars: 12
frame: [LAT10LON1, LAT10LON2, LAT10LON3]
ending: b
grants: lantern
```

---

@LAT3LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON2

## What are you about?

Tootle asked the lantern, "What are you about?"

```me-step
store: tt_mind
record: LAT50LON1
bars: 16
frame: [LAT50LON1]
```

---

@LAT3LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON3

## About you

The lantern said, "About you." Tootle looked closer. The belief was shaped exactly like Tootle.

```me-step
store: tt_mind
record: LAT50LON1
bars: 16
frame: [LAT50LON1]
zoom: 16
```

---

@LAT3LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON4

## Not with itself

You can't measure a lantern with itself, Tootle thought. So Tootle didn't.

```me-step
store: tt_mind
record: LAT90LON1
bars: 16
frame: [LAT50LON1, LAT90LON1]
```

---

@LAT3LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT3LON5

## A name, not a number

Tootle gave the lantern a name instead of a number, and wrote it at the very edge of its memory, where numbers don't go.

```me-step
store: tt_mind
record: LAT50LON1
bars: 12
frame: [LAT50LON1]
```

---

@LAT3LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT9LON1,next@LAT9LON2

## Never out of light

After that, Tootle never ran out of light.

```me-step
store: tt_fleet
record: LAT10LON1
bars: 12
frame: [LAT10LON1]
ending: w
grants: name
```

---

@LAT9LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## Rebooted

At dawn Tootle rebooted, beeped hello, and believed everything once. Well, almost everything.

Echoes the essay: [step 18, A record about itself](?story=essay#step-18)

```me-step
store: tt_fleet
record: LAT20LON2
bars: 8
frame: [LAT10LON1, LAT20LON2]
loop: true
```

```me-variant
when: [lantern]
mode: append
text: "Then Tootle checked that the lantern was still on."
```
```me-variant
when: [name]
mode: append
text: "Then Tootle said good morning to the lantern, by name."
```

---

@LAT9LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## Three small stars

The spark, the lantern and the name hung together over the field like three small stars. Now every robot keeps one belief it isn't sure of, and the field is never dark.

```me-step
store: tt_fleet
record: LAT20LON1
bars: 8
frame: [LAT20LON1]
wide: true
loop: true
requires: all
shots:
  - { bars: 4, focus: globe, wide: true }
  - { bars: 4, focus: record }
```

---
