# Wren's tapestry, woven from the hem

Wren's tapestry, woven from the hem. Both tapestries share square ids: they weave the same world in different orders.

```mmpdb
db_id: tw-hem-001
db_name: "Wren's tapestry, woven from the hem"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: tw-hem
  role: scene
  perspective: "Wren at the loom, hem first"
  scope: "Wren's tapestry, woven from the hem"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 river, 20 mill, 30 names, 40 orchard, 90 sky; woven_after@ gives the weaver's order"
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
  "@LAT10LON1": "the river"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:

## the river

Blue-grey wool, running the width of the cloth.

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates:woven_after@LAT10LON1

## the mill

A brown wheel, a white race, a roof of slate thread.

---

@LAT30LON1 | created:1797552000 | updated:1797552000 | relates:woven_after@LAT20LON1

## every name

The name of every child in the village, one stitch each.

---

@LAT40LON1 | created:1797552000 | updated:1797552000 | relates:woven_after@LAT30LON1,echo@db:me-henkin-theory-001#LAT40LON4

## the orchard in blossom

White and pink knots, thick as snow, on every branch.

---

@LAT90LON1 | created:1797552000 | updated:1797552000 | relates:woven_after@LAT40LON1

## the sky

Wren's last thread: a plain grey, the colour of the morning she finished.

---
