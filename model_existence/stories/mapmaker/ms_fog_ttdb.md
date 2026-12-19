# East of every longitude

What lies past the last numbered longitude. One keeper here has no coordinate the parser can read.

```mmpdb
db_id: ms-fog-001
db_name: "East of every longitude"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: ms-fog
  role: scene
  perspective: "the fog past the last numeral"
  scope: "east of every longitude"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = in the fog; lon = order met, until it is not a numeral"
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
  "@LAT10LON1": "the fog bank"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:

## the fog bank

White on every side. Every direction looks like east.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates: | tags:card

## the lighthouse

A light kept burning for every mapmaker who turned back.

```me-card
kind: place
glyph: "✷"
tag: "A LIGHT IN THE FOG"
```

---

@LAT10LON… | … | relates:keeps@LAT10LON2,echo@db:me-off-globe-001#LAT30LON9

## Ash, the keeper

He gives his name, Ash, but his longitude is not a numeral. No chart can take his position.

---
