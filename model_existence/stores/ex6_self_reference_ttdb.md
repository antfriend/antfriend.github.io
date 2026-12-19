# Exhibit 6: self-reference

The coded store plus one record that talks about its own address.

```mmpdb
db_id: me-self-ref-001
db_name: "Exhibit 6: self-reference"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: me-self-ref
  role: incompleteness
  perspective: "a store that can talk about its own chains"
  scope: "arithmetic, a proof chain, the diagonal template and G"
  constraints:
    - "one exhibit of the essay The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 20 axioms, 40 chain, 70 self-reference; lon = order"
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
  "@LAT70LON7": "G: no chain ends here"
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

@LAT70LON6 | created:1797552000 | updated:1797552000 | relates:

## template

`Sub(n, m)`: put the code m into the free slot of formula n

Arithmetic has no word for "this", but it can substitute a formula's own code into itself.

```math
\vdash G \leftrightarrow \neg \mathrm{Prov}(\ulcorner G \urcorner)
```

Wikipedia: [Diagonal lemma](https://en.wikipedia.org/wiki/Diagonal_lemma) · [Gödel numbering](https://en.wikipedia.org/wiki/G%C3%B6del_numbering)

---

@LAT70LON7 | created:1797552000 | updated:1797552000 | relates:built_from@LAT70LON6 | tags:card
[ew]
conf:128
rev:0
sal:0
touched:1797552000
[/ew]

## G

No chain of derived_from edges in this store ends at @LAT70LON7.

A record about itself, made by the template. If no chain ends here, what it says is true.

Wikipedia: [Gödel's incompleteness theorems: the first theorem](https://en.wikipedia.org/wiki/G%C3%B6del%27s_incompleteness_theorems#First_incompleteness_theorem) · [Self-reference](https://en.wikipedia.org/wiki/Self-reference)

```me-card
kind: idea
glyph: "↻"
tag: "IT SPEAKS OF ITSELF"
```

---
