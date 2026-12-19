# Exhibit 5: the coded store

Coordinates are numbers: every record, edge and chain can be coded in arithmetic.

```mmpdb
db_id: me-coded-001
db_name: "Exhibit 5: the coded store"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: me-coded
  role: arithmetization
  perspective: "a store read as arithmetic"
  scope: "three axioms, a four-step chain, and one Cantor code"
  constraints:
    - "one exhibit of the essay The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 20 axioms, 40 chain, 70 codes; lon = order"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 16
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 20
  lon_offset: -80
  lat_scale: 1
```

```cursor
selected:
  - "@LAT70LON7"
preview:
  "@LAT70LON7": "⟨70, 7⟩ = 3010"
```

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates: | tags:axiom

## axiom 1

`∀x ¬(S(x) = 0)`

Zero is no number's successor.

Wikipedia: [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms) · [Robinson arithmetic](https://en.wikipedia.org/wiki/Robinson_arithmetic)

---

@LAT20LON2 | created:1797552000 | updated:1797552000 | relates: | tags:axiom

## axiom 2

`∀x ∀y (S(x) = S(y) → x = y)`

Different numbers have different successors.

Wikipedia: [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms) · [Robinson arithmetic](https://en.wikipedia.org/wiki/Robinson_arithmetic)

---

@LAT20LON3 | created:1797552000 | updated:1797552000 | relates: | tags:axiom

## axiom 3

`∀x (x + 0 = x)`

Adding zero changes nothing.

Wikipedia: [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms) · [Robinson arithmetic](https://en.wikipedia.org/wiki/Robinson_arithmetic)

---

@LAT40LON1 | created:1797552000 | updated:1797552000 | relates:derived_from@LAT20LON3

## step 1

`0 + 0 = 0`

Axiom 3 at x = 0.

Wikipedia: [Formal proof](https://en.wikipedia.org/wiki/Formal_proof) · [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms)

---

@LAT40LON2 | created:1797552000 | updated:1797552000 | relates:derived_from@LAT40LON1

## step 2

`S(0 + 0) = S(0)`

Equals have equal successors.

Wikipedia: [Formal proof](https://en.wikipedia.org/wiki/Formal_proof) · [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms)

---

@LAT40LON3 | created:1797552000 | updated:1797552000 | relates:derived_from@LAT40LON2

## step 3

`S(0) + 0 = S(0)`

Axiom 3 again, at x = S(0).

Wikipedia: [Formal proof](https://en.wikipedia.org/wiki/Formal_proof) · [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms)

---

@LAT40LON4 | created:1797552000 | updated:1797552000 | relates:derived_from@LAT40LON3

## theorem

`S(0 + 0) = S(0) + 0`

The end of a four-step chain back to the axioms.

Wikipedia: [Formal proof](https://en.wikipedia.org/wiki/Formal_proof) · [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms)

---

@LAT70LON7 | created:1797552000 | updated:1797552000 | relates:

## Cantor code

`⟨70, 7⟩ = 3010`

This record's own coordinates, folded into one number.

```math
\langle x, y \rangle = \frac{(x + y)(x + y + 1)}{2} + y
```

Wikipedia: [Pairing function: the Cantor pairing function](https://en.wikipedia.org/wiki/Pairing_function#Cantor_pairing_function) · [Gödel numbering](https://en.wikipedia.org/wiki/G%C3%B6del_numbering)

---
