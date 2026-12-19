# Inside Tootle

Tootle's beliefs. Each has a number for how sure Tootle is: conf, from 0 to 255.

```mmpdb
db_id: tt-mind-001
db_name: "Inside Tootle"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: tt-mind
  role: scene
  perspective: "Tootle's beliefs, each with how sure Tootle is"
  scope: "inside Tootle"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = everyday beliefs, lat 50 = the lantern, lat 90 = the dream corner; lon = order learned"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 32
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 30
  lon_offset: -60
  lat_scale: 0.85
```

```cursor
selected:
  - "@LAT10LON1"
preview:
  "@LAT10LON1": "The sun comes up"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:250
rev:0
sal:1
touched:1797552000
[/ew]

## The sun comes up

Every morning so far.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:240
rev:0
sal:1
touched:1797552000
[/ew]

## Pip is my friend

Pip shares the charging post.

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:230
rev:0
sal:1
touched:1797552000
[/ew]

## Rain is wet

Checked, many times.

---

@LAT50LON1 | created:1797552000 | updated:1797552000 | relates:echo@db:me-self-ref-001#LAT70LON7 | tags:card
[ew]
conf:128
rev:0
sal:1
touched:1797552000
[/ew]

## the lantern belief

*You will never be sure of me.* Not sure, not unsure: right in the middle.

```me-card
kind: idea
glyph: "✺"
tag: "NOT SURE, AND THAT'S OK"
```

---

@LAT90LON1 | created:1797552000 | updated:1797552000 | relates:

## the dream corner

Where the dream keeps saved copies of everything, just in case.

---
