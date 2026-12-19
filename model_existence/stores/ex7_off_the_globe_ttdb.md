# Exhibit 7: off the globe

A model of arithmetic plus ¬G. Its proof of G runs off the edge of the map.

```mmpdb
db_id: me-off-globe-001
db_name: "Exhibit 7: off the globe"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: me-off-globe
  role: nonstandard-model
  perspective: "a model in which something proves G"
  scope: "arithmetic plus ¬G, and a chain that runs off the globe"
  constraints:
    - "one exhibit of the essay The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 20 axioms, 30 witnesses, 40 chain, 70 G; lon = order, past every numeral at the end"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 16
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 20
  lon_offset: -120
  lat_scale: 1
```

```cursor
selected:
  - "@LAT70LON7"
preview:
  "@LAT70LON7": "G, with a chain into it from off the globe"
```

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates: | tags:axiom

## arithmetic

`PA`

The ordinary axioms of arithmetic.

Wikipedia: [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms)

---

@LAT20LON2 | created:1797552000 | updated:1797552000 | relates: | tags:axiom

## ¬G

`¬G`

Added: G is false. Since G is unprovable, this is still consistent.

Wikipedia: [Gödel's incompleteness theorems: the first theorem](https://en.wikipedia.org/wiki/G%C3%B6del%27s_incompleteness_theorems#First_incompleteness_theorem) · [ω-consistent theory](https://en.wikipedia.org/wiki/%CE%A9-consistent_theory)

---

@LAT70LON7 | created:1797552000 | updated:1797552000 | relates:derived_from@LAT40LON9

## G

No chain of derived_from edges in this store ends at @LAT70LON7.

In this model a chain does end here, but it starts somewhere no numeral reaches.

Wikipedia: [Non-standard model of arithmetic](https://en.wikipedia.org/wiki/Non-standard_model_of_arithmetic) · [ω-consistent theory](https://en.wikipedia.org/wiki/%CE%A9-consistent_theory)

---

@LAT40LON9 | created:1797552000 | updated:1797552000 | relates:derived_from@LAT40LON8

## step

`… ⊢ G`

The last step of a proof of G.

Wikipedia: [Non-standard model of arithmetic](https://en.wikipedia.org/wiki/Non-standard_model_of_arithmetic) · [Formal proof](https://en.wikipedia.org/wiki/Formal_proof)

---

@LAT40LON8 | created:1797552000 | updated:1797552000 | relates:derived_from@LAT40LON…

## step

`… ⊢ …`

Its premise sits at a longitude no numeral reaches. The edge is reported, not dropped.

Wikipedia: [Non-standard model of arithmetic](https://en.wikipedia.org/wiki/Non-standard_model_of_arithmetic) · [Formal proof](https://en.wikipedia.org/wiki/Formal_proof)

---

@LAT40LON… | … | relates:proves@LAT70LON7

## the proof

A proof of G of nonstandard length: longer than every numeral.

Wikipedia: [Non-standard model of arithmetic](https://en.wikipedia.org/wiki/Non-standard_model_of_arithmetic) · [Formal proof](https://en.wikipedia.org/wiki/Formal_proof)

---

@LAT30LON9 | created:1797552000 | updated:1797552000 | relates:witness_for@LAT70LON7 | tags:card

## witness c_G

`c_G`

A Henkin name for the proof that has no coordinate, from the witness lane where the loop began.

Wikipedia: [Witness (mathematics)](https://en.wikipedia.org/wiki/Witness_%28mathematics%29) · [Non-standard model of arithmetic](https://en.wikipedia.org/wiki/Non-standard_model_of_arithmetic)

```me-card
kind: idea
glyph: "⌀"
tag: "A WITNESS, NO PROOF"
```

---
