# Exhibit 4: the finite window

Compactness: the cursor only ever sees a finite window, and every finite window has a model.

```mmpdb
db_id: me-window-001
db_name: "Exhibit 4: the finite window"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: me-window
  role: compactness
  perspective: "a cursor that never sees more than six records"
  scope: "an infinite list of axioms, nine written out"
  constraints:
    - "one exhibit of the essay The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 20 = axioms c > n, lon = n; lat 50 = the nonstandard element"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 6
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 10
  lon_offset: -45
  lat_scale: 1
```

```cursor
selected:
  - "@LAT20LON0"
preview:
  "@LAT20LON0": "the generator: c > n for every n"
```

---

@LAT20LON0 | created:1797552000 | updated:1797552000 | relates:

## generator

`{ c > n : n ∈ ℕ }`

One axiom for every numeral: c > 0, c > 1, c > 2, and on without end.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates:instance_of@LAT20LON0

## c > 1

`c > 1`

Instance 1 of the generator, written out.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT20LON2 | created:1797552000 | updated:1797552000 | relates:instance_of@LAT20LON0

## c > 2

`c > 2`

Instance 2 of the generator, written out.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT20LON3 | created:1797552000 | updated:1797552000 | relates:instance_of@LAT20LON0

## c > 3

`c > 3`

Instance 3 of the generator, written out.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT20LON4 | created:1797552000 | updated:1797552000 | relates:instance_of@LAT20LON0

## c > 4

`c > 4`

Instance 4 of the generator, written out.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT20LON5 | created:1797552000 | updated:1797552000 | relates:instance_of@LAT20LON0

## c > 5

`c > 5`

Instance 5 of the generator, written out.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT20LON6 | created:1797552000 | updated:1797552000 | relates:instance_of@LAT20LON0

## c > 6

`c > 6`

Instance 6 of the generator, written out.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT20LON7 | created:1797552000 | updated:1797552000 | relates:instance_of@LAT20LON0

## c > 7

`c > 7`

Instance 7 of the generator, written out.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT20LON8 | created:1797552000 | updated:1797552000 | relates:instance_of@LAT20LON0

## c > 8

`c > 8`

Instance 8 of the generator, written out.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT20LON9 | created:1797552000 | updated:1797552000 | relates:instance_of@LAT20LON0

## c > 9

`c > 9`

Instance 9 of the generator, written out.

Wikipedia: [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem) · [Axiom schema](https://en.wikipedia.org/wiki/Axiom_schema)

---

@LAT50LON1 | created:1797552000 | updated:1797552000 | relates:satisfies@LAT20LON0

## c, nonstandard

`c > n` for every numeral n

A number above every numeral. No finite window rules it out, so the whole list has it.

Wikipedia: [Non-standard model of arithmetic](https://en.wikipedia.org/wiki/Non-standard_model_of_arithmetic) · [Compactness theorem](https://en.wikipedia.org/wiki/Compactness_theorem)

---
