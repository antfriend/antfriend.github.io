# Tootle Go: the belief deck

The beliefs that float around the room in Tootle Go. A caught belief becomes a record in
Tootle's mind at the room coordinate where it was found; this deck only says what can float.

```mmpdb
db_id: tootle-go-deck-001
db_name: "Tootle Go: the belief deck"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: tootle-go-deck
  role: deck
  perspective: "the beliefs a child can help Tootle catch"
  scope: "32 beliefs in four themes and eight opposite pairs"
  constraints:
    - "written for young readers"
    - "true of nobody in particular"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 home, 20 outside, 30 friends, 40 wonder, 50 opposite pairs; lon = order in the theme"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 32
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 22
  lon_offset: -100
  lat_scale: 1
```

```cursor
selected:
  - "@LAT20LON1"
preview:
  "@LAT20LON1": "The sun comes up"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates: | tags:home

## Socks come in pairs

A home belief.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates: | tags:home

## The fridge hums when it's happy

A home belief.

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates: | tags:home

## The stairs have the same number of steps every day

A home belief.

---

@LAT10LON4 | created:1797552000 | updated:1797552000 | relates: | tags:home

## Blankets are warmer on Sundays

A home belief.

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates: | tags:outside

## The sun comes up

A outside belief.

---

@LAT20LON2 | created:1797552000 | updated:1797552000 | relates: | tags:outside

## Rain is wet

A outside belief.

---

@LAT20LON3 | created:1797552000 | updated:1797552000 | relates: | tags:outside

## Clouds are slow

A outside belief.

---

@LAT20LON4 | created:1797552000 | updated:1797552000 | relates: | tags:outside

## The moon follows the car

A outside belief.

---

@LAT30LON1 | created:1797552000 | updated:1797552000 | relates: | tags:friends

## Pip is my friend

A friends belief.

---

@LAT30LON2 | created:1797552000 | updated:1797552000 | relates: | tags:friends

## Bolt likes puzzles

A friends belief.

---

@LAT30LON3 | created:1797552000 | updated:1797552000 | relates: | tags:friends

## Friends share snacks

A friends belief.

---

@LAT30LON4 | created:1797552000 | updated:1797552000 | relates: | tags:friends

## A wave means hello

A friends belief.

---

@LAT40LON1 | created:1797552000 | updated:1797552000 | relates: | tags:wonder

## Every star has a name

A wonder belief.

---

@LAT40LON2 | created:1797552000 | updated:1797552000 | relates: | tags:wonder

## Shadows are shy at noon

A wonder belief.

---

@LAT40LON3 | created:1797552000 | updated:1797552000 | relates: | tags:wonder

## Puddles are tiny skies

A wonder belief.

---

@LAT40LON4 | created:1797552000 | updated:1797552000 | relates: | tags:wonder

## Echoes answer back

A wonder belief.

---

@LAT50LON1 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON2 | tags:pair

## It will rain today

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON2 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON1 | tags:pair

## It won't rain today

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON3 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON4 | tags:pair

## The cat is asleep

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON4 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON3 | tags:pair

## The cat is awake

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON5 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON6 | tags:pair

## The door is open

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON6 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON5 | tags:pair

## The door is closed

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON7 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON8 | tags:pair

## Today is a quiet day

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON8 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON7 | tags:pair

## Today is a loud day

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON9 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON10 | tags:pair

## Lunch will be soup

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON10 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON9 | tags:pair

## Lunch will be noodles

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON11 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON12 | tags:pair

## The plant grew

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON12 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON11 | tags:pair

## The plant didn't grow

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON13 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON14 | tags:pair

## Pip is hiding

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON14 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON13 | tags:pair

## Pip isn't hiding

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON15 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON16 | tags:pair

## The light is on

One of an opposite pair. Hold both and a lantern grows between them.

---

@LAT50LON16 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT50LON15 | tags:pair

## The light is off

One of an opposite pair. Hold both and a lantern grows between them.

---
