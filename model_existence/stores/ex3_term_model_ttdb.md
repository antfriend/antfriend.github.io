# Exhibit 3: the model made of names

The term model: its things are the Henkin names of exhibit 2.

```mmpdb
db_id: me-henkin-model-001
db_name: "Exhibit 3: the model made of names"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: me-henkin-model
  role: model
  perspective: "a structure built from the theory's own names"
  scope: "the term model and its truth lemma"
  constraints:
    - "one exhibit of the essay The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = things (names), lon = name index; lat 90 = lemmas"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 8
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 40
  lon_offset: -60
  lat_scale: 1
```

```cursor
selected:
  - "@LAT10LON1"
preview:
  "@LAT10LON1": "c₁: the first name, now a thing"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:named_by@db:me-henkin-theory-001#LAT30LON1

## c₁

`P(c₁), Q(c₁)`

The first thing in the model is the name c₁ itself. It is powered and listening.

Wikipedia: [Term algebra](https://en.wikipedia.org/wiki/Term_algebra) · [Herbrand structure](https://en.wikipedia.org/wiki/Herbrand_structure)

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:named_by@db:me-henkin-theory-001#LAT30LON2

## c₂

`east(c₁, c₂)`

The second thing is the name c₂, and east(c₁, c₂) holds.

Wikipedia: [Term algebra](https://en.wikipedia.org/wiki/Term_algebra) · [Herbrand structure](https://en.wikipedia.org/wiki/Herbrand_structure)

---

@LAT90LON1 | created:1797552000 | updated:1797552000 | relates:satisfied_in@db:me-henkin-theory-001#LAT20LON1,satisfied_in@db:me-henkin-theory-001#LAT20LON2,satisfied_in@db:me-henkin-theory-001#LAT40LON2

## truth lemma

```math
\mathcal{M} \models \varphi \iff \varphi \in \Gamma^{*}
```

A sentence is true in the model of names exactly when the completed theory contains it.

Wikipedia: [Gödel's completeness theorem: the model existence theorem](https://en.wikipedia.org/wiki/G%C3%B6del%27s_completeness_theorem#Model_existence_theorem) · [Term algebra](https://en.wikipedia.org/wiki/Term_algebra)

---
