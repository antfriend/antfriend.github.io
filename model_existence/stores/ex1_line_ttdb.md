# Exhibit 1b: the line

Five nodes joined by `east@` edges, left open as a line,
and one sentence, S1, to be judged true or false in this structure.

```mmpdb
db_id: me-line-001
db_name: "Exhibit 1b: the line"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: me-line
  role: structure
  perspective: "five nodes arranged as a line"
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

@LAT10LON5 | created:1797552000 | updated:1797552000 | relates:

## node 5

`¬∃y east(n5, y)`

Nothing lies east of node 5: the line ends here.

Wikipedia: [Structure (mathematical logic)](https://en.wikipedia.org/wiki/Structure_%28mathematical_logic%29) · [Existential quantification](https://en.wikipedia.org/wiki/Existential_quantification)

---

@LAT90LON1 | created:1797552000 | updated:1797552000 | relates:

## S1

`∀x ∃y east(x, y)`

Every node has a neighbour to its east.

Wikipedia: [Sentence (mathematical logic)](https://en.wikipedia.org/wiki/Sentence_%28mathematical_logic%29) · [Universal quantification](https://en.wikipedia.org/wiki/Universal_quantification) · [Structure (mathematical logic): the satisfaction relation](https://en.wikipedia.org/wiki/Structure_%28mathematical_logic%29#Satisfaction_relation)

---
