# The blueprint globe

The grid every story here is drawn on, and the squares a new record tries.

```mmpdb
db_id: bp-globe-001
db_name: "The blueprint globe"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: bp-globe
  role: scene
  perspective: "the Cursor, pointing at one thing at a time"
  scope: "the grid under every story here"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 0-30 = the first square and the stair north-east of it, lat 60 = the lanes, lat 70 = the turning, lat 80 = the gaps, lat 90 = the shape; lon = order"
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
  - "@LAT0LON1"
preview:
  "@LAT0LON1": "the first square"
```

---

@LAT0LON1 | created:1797552000 | updated:1797552000 | relates:echo@db:hf-register-001#LAT0LON1

## the first square

Taken. The register of Hollow Ford stands here, and has since its first page.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:stepped_from@LAT0LON1,echo@db:tt-mind-001#LAT50LON1

## one up, one along

Taken. A lantern belief glows here, 128 of 255 sure.

---

@LAT20LON3 | created:1797552000 | updated:1797552000 | relates:stepped_from@LAT10LON2,echo@db:ms-atlas-001#LAT0LON1

## one up, one along, again

Taken. A grandmother's atlas lies open here, its last page torn out.

---

@LAT30LON4 | created:1797552000 | updated:1797552000 | relates:stepped_from@LAT20LON3 | tags:card

## your square

Empty until you stood in it: three steps north-east of the first square. Nothing points here yet.

```me-card
kind: place
glyph: "⊹"
tag: "WHERE YOU STAND"
```

---

@LAT60LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT60LON2

## lane 0

The trunk. Every story walks it to a choice on the seventh step.

---

@LAT60LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT60LON3

## lanes 1, 2 and 3

The branches. Each one ends on its fifth step with a token.

---

@LAT60LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT60LON1

## lane 9

Home: the loop, or for a reader holding all three tokens, the epilogue. Its next step is the first.

---

@LAT70LON1 | created:1797552000 | updated:1797552000 | relates:then@LAT70LON2

## the globe, before

Facing you, at rest, the prime meridian toward you.

---

@LAT70LON2 | created:1797552000 | updated:1797552000 | relates:

## the globe, after

Turned. What you perceived is the edge from the last record to this one.

---

@LAT80LON1 | created:1797552000 | updated:1797552000 | relates: | tags:card
[ew]
conf:96
rev:0
sal:8
touched:1797552000
[/ew]

## a gap

No record had ever been written here. This one is the dream's guess, marked *projected*.

```me-card
kind: idea
glyph: "☾"
tag: "THE DREAM'S GUESS"
```

---

@LAT80LON2 | created:1797552000 | updated:1797552000 | relates:

## the edge of the written squares

Past here, nobody has written anything yet.

---

@LAT90LON1 | created:1797552000 | updated:1797552000 | relates:echo@db:hf-story-001#LAT0LON7,echo@db:tt-story-001#LAT0LON7,echo@db:ms-story-001#LAT0LON7,echo@db:tw-story-001#LAT0LON7

## the shape under every story

Lane 0 to a choice, three lanes out, lane 9 home. Five stories, one shape.

---
