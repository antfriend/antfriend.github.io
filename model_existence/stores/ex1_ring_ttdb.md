# Exhibit 1a: the ring

Five nodes joined by `east@` edges, closed into a ring,
and one sentence, S1, to be judged true or false in this structure.

```mmpdb
db_id: me-ring-001
db_name: "Exhibit 1a: the ring"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: me-ring
  role: structure
  perspective: "five nodes arranged as a ring"
  scope: "one structure for the sentence S1"
  constraints:
    - "one exhibit of the essay The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = nodes, lon = node number; lat 90 = sentences"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 8
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 60
  lon_offset: -180
  lat_scale: 1
```

```cursor
selected:
  - "@LAT90LON1"
preview:
  "@LAT90LON1": "S1: every node has a neighbour to its east"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:east@LAT10LON2

## node 1

`east(n1, n2)`

Its eastern neighbour is node 2.

Wikipedia: [Structure (mathematical logic)](https://en.wikipedia.org/wiki/Structure_%28mathematical_logic%29) · [Binary relation](https://en.wikipedia.org/wiki/Binary_relation)

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:east@LAT10LON3

## node 2

`east(n2, n3)`

Its eastern neighbour is node 3.

Wikipedia: [Structure (mathematical logic)](https://en.wikipedia.org/wiki/Structure_%28mathematical_logic%29) · [Binary relation](https://en.wikipedia.org/wiki/Binary_relation)

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates:east@LAT10LON4

## node 3

`east(n3, n4)`

Its eastern neighbour is node 4.

Wikipedia: [Structure (mathematical logic)](https://en.wikipedia.org/wiki/Structure_%28mathematical_logic%29) · [Binary relation](https://en.wikipedia.org/wiki/Binary_relation)

---

@LAT10LON4 | created:1797552000 | updated:1797552000 | relates:east@LAT10LON5

## node 4

`east(n4, n5)`

Its eastern neighbour is node 5.

Wikipedia: [Structure (mathematical logic)](https://en.wikipedia.org/wiki/Structure_%28mathematical_logic%29) · [Binary relation](https://en.wikipedia.org/wiki/Binary_relation)

---

@LAT10LON5 | created:1797552000 | updated:1797552000 | relates:east@LAT10LON1

## node 5

`east(n5, n1)`

Its eastern neighbour is node 1: the ring closes.

Wikipedia: [Structure (mathematical logic)](https://en.wikipedia.org/wiki/Structure_%28mathematical_logic%29) · [Binary relation](https://en.wikipedia.org/wiki/Binary_relation)

---

@LAT90LON1 | created:1797552000 | updated:1797552000 | relates: | tags:card

## S1

`∀x ∃y east(x, y)`

Every node has a neighbour to its east.

Wikipedia: [Sentence (mathematical logic)](https://en.wikipedia.org/wiki/Sentence_%28mathematical_logic%29) · [Universal quantification](https://en.wikipedia.org/wiki/Universal_quantification) · [Structure (mathematical logic): the satisfaction relation](https://en.wikipedia.org/wiki/Structure_%28mathematical_logic%29#Satisfaction_relation)

```me-card
kind: idea
glyph: "∀"
tag: "TRUE IN THE RING"
```

---
