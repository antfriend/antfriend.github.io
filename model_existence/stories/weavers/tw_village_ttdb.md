# The village

Where the tapestries hang, and the seasons they show.

```mmpdb
db_id: tw-village-001
db_name: "The village"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: tw-village
  role: scene
  perspective: "the village that hangs one tapestry"
  scope: "the village"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = the hall and the sisters, lat 20 = the loom, lat 30 = the seasons; lon = order"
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
  "@LAT10LON1": "the hall"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:

## the hall

A long room with one wall kept bare for a tapestry.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates: | tags:card

## Wren

The elder sister. She begins at the bottom of things.

```me-card
kind: character
glyph: "✿"
tag: "WOVE BLOSSOM"
```

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates: | tags:card

## Lark

The younger. She begins at the top.

```me-card
kind: character
glyph: "❅"
tag: "WOVE BARE BRANCHES"
```

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates: | tags:card

## the mother's loom

An upright loom, warped and waiting, older than either sister.

```me-card
kind: artefact
glyph: "▥"
tag: "THEIR MOTHER'S"
```

---

@LAT30LON1 | created:1797552000 | updated:1797552000 | relates:

## winter

Bare branches, stacked wood, short days.

---

@LAT30LON2 | created:1797552000 | updated:1797552000 | relates:

## spring

Blossom, and picnics, and long light.

---
