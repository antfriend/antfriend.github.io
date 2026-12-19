# The Ledger Sea

The sea, as far as anyone has numbered it.

```mmpdb
db_id: ms-sea-001
db_name: "The Ledger Sea"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: ms-sea
  role: scene
  perspective: "the water the atlas describes"
  scope: "the Ledger Sea"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = the harbour, lat 20 = the open sea; lon = longitude, numbered up to 9"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 32
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 18
  lon_offset: -80
  lat_scale: 0.85
```

```cursor
selected:
  - "@LAT10LON1"
preview:
  "@LAT10LON1": "the quay"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:

## the quay

Tarred bollards and a small boat, its oars shipped.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates: | tags:card

## Isel Varra

A mapmaker with a blank page and her grandmother's habit of naming things.

```me-card
kind: character
glyph: "⚓"
tag: "THE MAPMAKER"
```

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates:

## the fishing grounds

Where the boats go, and come back from.

---

@LAT20LON9 | created:1797552000 | updated:1797552000 | relates:

## the last numbered longitude

The edge of every chart. East of here the fishermen only say *fog*.

---
