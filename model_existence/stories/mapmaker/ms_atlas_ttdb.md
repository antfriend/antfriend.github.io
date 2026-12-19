# The atlas of the Ledger Sea

An atlas whose islands exist because they were written down.

```mmpdb
db_id: ms-atlas-001
db_name: "The atlas of the Ledger Sea"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: ms-atlas
  role: scene
  perspective: "Isel's grandmother's atlas, and Isel's hand in it"
  scope: "the atlas of the Ledger Sea"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = islands, lat 50 = the entry, lat 90 = the pages' edges; lon = order drawn"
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
  "@LAT0LON1": "grandmother's atlas"
```

---

@LAT0LON1 | created:1797552000 | updated:1797552000 | relates: | tags:card

## grandmother's atlas

Vellum and sea-stained boards. The last page is torn out at the stitching.

```me-card
kind: artefact
glyph: "▦"
tag: "GRANDMOTHER'S"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:

## Thornwick

A rock with gulls on it, written yesterday.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:

## Saltmere

A low island of salt pans and herons.

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates:

## Gullscar

Cliffs, and a cove nobody has named yet.

---

@LAT50LON1 | created:1797552000 | updated:1797552000 | relates:echo@db:me-self-ref-001#LAT70LON7

## the entry in her own hand

*This island appears on no chart I will ever draw.* Dated tomorrow.

---

@LAT90LON1 | created:1797552000 | updated:1797552000 | relates: | tags:card

## the missing last page

Torn stitching, and the ghost of a margin on the board beneath.

```me-card
kind: artefact
glyph: "▯"
tag: "NEVER BOUND IN"
```

---

@LAT90LON2 | created:1797552000 | updated:1797552000 | relates:

## the first page's margin

A name in her grandmother's hand, written before any island.

---
