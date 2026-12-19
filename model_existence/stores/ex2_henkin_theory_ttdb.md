# Exhibit 2: a Henkin theory

A theory, its Henkin witnesses, and the Lindenbaum walk that decides every sentence.

```mmpdb
db_id: me-henkin-theory-001
db_name: "Exhibit 2: a Henkin theory"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: me-henkin-theory
  role: theory
  perspective: "a theory being completed one sentence at a time"
  scope: "signature, axioms, witnesses and the Lindenbaum walk"
  constraints:
    - "one exhibit of the essay The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 signature, 20 axioms, 30 witnesses, 40 walker A, 45 walker B; lon = order"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 16
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 18
  lon_offset: -60
  lat_scale: 1
```

```cursor
selected:
  - "@LAT20LON1"
preview:
  "@LAT20LON1": "A1: some node is powered"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:

## symbol P

`P(x)`: x is powered

A one-place predicate in the signature.

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:

## symbol Q

`Q(x)`: x is listening

A second one-place predicate.

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates:

## symbol east

`east(x, y)`

A two-place relation: y lies east of x.

---

@LAT10LON4 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:128
rev:0
sal:0
touched:1797552000
[/ew]

## sentence Q(c₁)

`Q(c₁)`

A sentence the walk will have to decide. Until it does, it sits at conf 128.

---

@LAT20LON1 | created:1797552000 | updated:1797552000 | relates:witnessed_by@LAT30LON1,satisfied_in@db:me-henkin-model-001 | tags:axiom

## A1

`∃x P(x)`

Some node is powered. An axiom that promises a thing without naming it.

---

@LAT20LON2 | created:1797552000 | updated:1797552000 | relates:satisfied_in@db:me-henkin-model-001 | tags:axiom

## A2

`∀x (P(x) → Q(x))`

Every powered node is listening. An axiom.

---

@LAT20LON3 | created:1797552000 | updated:1797552000 | relates:witnessed_by@LAT30LON2

## added: ∃y east(c₁, y)

`∃y east(c₁, y)`

A sentence about c₁, added along the way. It asks for a second name.

---

@LAT30LON1 | created:1797552000 | updated:1797552000 | relates:witness_for@LAT20LON1

## Witness c₁

`∃x P(x) → P(c₁)`

If anything is powered, c₁ is. A fresh name cannot make a consistent theory inconsistent.

---

@LAT30LON2 | created:1797552000 | updated:1797552000 | relates:witness_for@LAT20LON3

## Witness c₂

`∃y east(c₁, y) → east(c₁, c₂)`

The sentence about c₁ gets a name of its own: c₂.

---

@LAT40LON1 | created:1797552000 | updated:1797552000 | relates:extends@LAT20LON1

## Γ₁

`Γ₁ = {A1, A2} ∪ {witnesses}`

The axioms with their witnesses. The Lindenbaum walk starts here.

---

@LAT40LON2 | created:1797552000 | updated:1797552000 | relates:extends@LAT40LON1,decides@LAT10LON4,satisfied_in@db:me-henkin-model-001
[ew]
conf:255
rev:0
sal:0
touched:1797552000
[/ew]

## Γ₂ = Γ₁ ∪ {Q(c₁)}

`A1, A2, c₁ ⊢ Q(c₁)`

Forced by A1, A2 and the witness c₁, so it goes in at conf 255.

---

@LAT40LON3 | created:1797552000 | updated:1797552000 | relates:contradicts@LAT40LON2
[ew]
conf:128
rev:0
sal:0
touched:1797552000
[/ew]

## ¬Q(c₁) refused

`Γ₂ ∪ {¬Q(c₁)} ⊢ ⊥`

Adding it would contradict Γ₂, so it stays undecided at 128.

---

@LAT40LON4 | created:1797552000 | updated:1797552000 | relates:extends@LAT40LON2
[ew]
conf:255
rev:0
sal:0
touched:1797552000
[/ew]

## walker A takes P(c₂)

`Γ₃ᴬ = Γ₂ ∪ {P(c₂)}`

Nothing forces P(c₂) either way. Walker A, in its order, takes it.

---

@LAT45LON4 | created:1797552000 | updated:1797552000 | relates:extends@LAT40LON2
[ew]
conf:255
rev:0
sal:0
touched:1797552000
[/ew]

## walker B takes ¬P(c₂)

`Γ₃ᴮ = Γ₂ ∪ {¬P(c₂)}`

Walker B, in another order, takes the negation. Both stay consistent.

---
