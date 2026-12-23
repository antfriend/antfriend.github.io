# The band

Small devices past the edge of the stores, keeping one tempo. Each says what it hears.

```mmpdb
db_id: bp-fleet-001
db_name: "The band"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: bp-fleet
  role: scene
  perspective: "you, listening"
  scope: "a band of small devices keeping time"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = the conductor and four nodes, lat 20 = the frame, lat 30 = your place; lon = boot order"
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
  "@LAT10LON1": "the conductor"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:trusted_by@LAT10LON2,trusted_by@LAT10LON3,trusted_by@LAT10LON4,trusted_by@LAT10LON5 | tags:card

## the conductor

First up, so it conducts. It knows where it is, and says so once, when asked.

```me-card
kind: character
glyph: "♩"
tag: "FIRST UP, SO IT CONDUCTS"
```

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:seen_near@LAT10LON3,seen_near@LAT10LON5

## a node from the ford

Hears: water over stones, the mill wheel, a bell at noon.

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates:seen_near@LAT10LON2,seen_near@LAT10LON4,seen_near@LAT10LON5

## a node from the field

Hears: a beep from a small robot, wind from the west, a bell at noon.

---

@LAT10LON4 | created:1797552000 | updated:1797552000 | relates:seen_near@LAT10LON3,seen_near@LAT10LON5

## a node from the sea

Hears: gulls, wind from the west, a foghorn.

---

@LAT10LON5 | created:1797552000 | updated:1797552000 | relates:seen_near@LAT10LON2,seen_near@LAT10LON3,seen_near@LAT10LON4

## a node from the loom

Hears: a shuttle going back and forth, the mill wheel, wind from the west.

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates:complement_of@LAT20LON2

## 0xA5

Start of frame: `1010 0101`. Every toot on the wire opens with it.

---

@LAT20LON2 | created:1797552000 | updated:1797552000 | relates:complement_of@LAT20LON1

## 0x5A

End of frame: `0101 1010`, the start with every bit flipped.

---

@LAT30LON1 | created:1797552000 | updated:1797552000 | relates:seen_near@LAT10LON3,fixed_by@LAT10LON1

## your place

Where the springs settled, nearest the node from the field, turned and fixed by one anchor. Found, not given.

---
