# The register of Hollow Ford

Every resident of Hollow Ford is a numbered line. The margin is not numbered.

```mmpdb
db_id: hf-register-001
db_name: "The register of Hollow Ford"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: hf-register
  role: scene
  perspective: "the book on the census counter"
  scope: "the register of Hollow Ford"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10-30 = lines by age, lat 90 = the margin; lon = order on the page"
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
  "@LAT0LON1": "the register"
```

---

@LAT0LON1 | created:1797552000 | updated:1797552000 | relates: | tags:card

## the register

A ledger bound in green cloth, its spine cracked at the same page for years. *The Register of Hollow Ford.*

```me-card
kind: artefact
glyph: "▤"
tag: "EVERY NAME IN TOWN"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:written_by@db:hf-town-001#LAT20LON1

## line 1, faded ink

The first line, in ink gone brown. No number stands beside it: the town's name, and under it, a man's.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:older@LAT10LON1

## line 2, the miller's house

`2` · the miller's house, by the wheel. The hand is careful and old.

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates:older@LAT10LON2

## line 106, the ford-keeper

`106` · the ford-keeper and his family, three names in one line.

---

@LAT30LON1 | created:1797552000 | updated:1797552000 | relates:older@LAT20LON1

## line 212, Abel Fenn

`212` · Abel Fenn, census-taker (retired). The last line in his hand.

---

@LAT30LON2 | created:1797552000 | updated:1797552000 | relates:older@LAT30LON1,echo@db:me-off-globe-001#LAT30LON9 | tags:card

## line 213, blank

`213` · the number that walks off. A name in wet ink, and beside it no number at all.

```me-card
kind: artefact
glyph: "▭"
tag: "THE EMPTY LINE"
```

---

@LAT90LON1 | created:1797552000 | updated:1797552000 | relates:

## the margin

A column down the edge of every page, full of names in different hands. None is numbered.

---
