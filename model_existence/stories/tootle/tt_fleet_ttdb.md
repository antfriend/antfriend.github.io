# The fleet

Tootle and friends, and the field they roll around in.

```mmpdb
db_id: tt-fleet-001
db_name: "The fleet"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: tt-fleet
  role: scene
  perspective: "Tootle's friends, all around"
  scope: "the big field"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = robots, lat 20 = places; lon = order met"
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
  "@LAT10LON1": "Tootle"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates: | tags:card

## Tootle

A small robot with one antenna and a beep for hello.

```me-card
kind: character
glyph: "◎"
tag: "A SMALL ROBOT"
```

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates: | tags:card

## Pip

Quick, giggly, and always first to an answer.

```me-card
kind: character
glyph: "♪"
tag: "TOOTLE'S FRIEND"
```

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates: | tags:card

## Bolt

Square, steady, and fond of puzzles.

```me-card
kind: character
glyph: "⚡"
tag: "TOOTLE'S OTHER FRIEND"
```

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates:

## the field

A big green field with room for every robot to roll.

---

@LAT20LON2 | created:1797552000 | updated:1797552000 | relates: | tags:card

## the charging post

Where the fleet goes home to charge. It hums.

```me-card
kind: place
glyph: "⌁"
tag: "WHERE TOOTLE CHARGES"
```

---
