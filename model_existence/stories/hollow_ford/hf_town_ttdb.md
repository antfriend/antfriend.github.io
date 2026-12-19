# Hollow Ford

The town the register counts.

```mmpdb
db_id: hf-town-001
db_name: "Hollow Ford"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: hf-town
  role: scene
  perspective: "the town as Mara walks it"
  scope: "Hollow Ford"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = places, lat 20 = people, lat 30 = the flood; lon = order met"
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
  "@LAT10LON1": "the ford"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:

## the ford

Flat stones under fast water. Everyone who comes to Hollow Ford comes over it.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:

## the mill and its wheel

An undershot wheel that turns the town's grain, and in a wet year the town's luck.

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates:

## the elders' hall

A long room with a bell above it. The elders meet when the bell says so.

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates:mends@LAT10LON2 | tags:card

## Tobiah Wren

A man mending the wheel. Everyone swears he has always lived here. The register has no line for him.

```me-card
kind: character
glyph: "⚙"
tag: "THE MAN WITH NO LINE"
```

---

@LAT20LON2 | created:1797552000 | updated:1797552000 | relates: | tags:card

## Mara Quill

Census-taker, newly appointed, after Abel Fenn. A satchel, an appointment, and a habit of counting twice.

```me-card
kind: character
glyph: "✍"
tag: "THE CENSUS-TAKER"
```

---

@LAT30LON1 | created:1797552000 | updated:1797552000 | relates:

## the flood line

A tide mark on the lower houses, a hand's width above the doorsteps.

---
