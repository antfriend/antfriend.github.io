# The field at night

The night the storm came, and passed.

```mmpdb
db_id: tt-storm-001
db_name: "The field at night"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: tt-storm
  role: scene
  perspective: "the fleet in the rain"
  scope: "the field at night"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = the storm, lat 20 = home; lon = order"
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
  "@LAT10LON1": "the storm"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:

## the storm

Rain, wind, and a sky full of static. It passes by morning.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:

## lost signals

Every robot's map, scrambled for a night.

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates:

## the home post

The charging post, somewhere out in the rain.

---

@LAT20LON2 | created:1797552000 | updated:1797552000 | relates:

## the lantern's glow

A small, steady light that doesn't say where anything is.

---
