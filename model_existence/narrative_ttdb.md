# The map that names itself: the walk

The walk through the essay as a TTDB store. Each record is one step on lane 0; its
`me-step` block names the exhibit store and record to show. Steps are joined by
`next@` edges and the last points back at the first, so the loop is data.

```mmpdb
db_id: me-narrative-001
db_name: "The map that names itself: the walk"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: me-narrative
  role: narrative
  perspective: "a reader walking the essay one step at a time"
  scope: "24 steps, one per beat of the essay, looping"
  constraints:
    - "one exhibit of the essay The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 0 = the walk, lon = step number"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 24
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 14
  lon_offset: -168
  lat_scale: 1
```

```cursor
selected:
  - "@LAT0LON1"
preview:
  "@LAT0LON1": "Prologue: an address with three lives"
```

---

@LAT0LON1 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON2

## Prologue: an address with three lives

Every record opens with an address, `@LAT0LON1`. It is a place on a globe, a line of text, and a pair of numbers. Follow that triple life once around and you meet Gödel twice.

```me-step
store: narrative
record: LAT0LON1
```

---

@LAT0LON2 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON3

## Truth lives in a structure

A sentence is never just true. It is true in a structure. Here is one: every node has a neighbour to its east.

```me-step
store: ex1_ring
record: LAT90LON1
```

---

@LAT0LON3 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON4

## The ring

In the ring, the walk east never ends. S1 is true here.

```me-step
store: ex1_ring
record: LAT10LON1
action: walk
action_args: { from: LAT10LON1, type: east }
```

---

@LAT0LON4 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON5

## The line

Same sentence, different umwelt. In the line, the walk stops at the fifth node, and S1 is false.

```me-step
store: ex1_line
record: LAT10LON5
action: walk
action_args: { from: LAT10LON1, type: east }
```

---

@LAT0LON5 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON6

## A theory with a promise

A theory: some node is powered, and every powered node is listening. It promises a powered node but names none.

```me-step
store: ex2_henkin_theory
record: LAT20LON1
```

---

@LAT0LON6 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON7

## Henkin's trick

Henkin's trick: invent a name. If anything is powered, c₁ is. A fresh name can't break a consistent theory.

```me-step
store: ex2_henkin_theory
record: LAT30LON1
```

---

@LAT0LON7 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON8

## Names breed names

Names breed names. A sentence about c₁ asks for c₂, and the witness lane never stops growing.

```me-step
store: ex2_henkin_theory
record: LAT30LON2
action: walk
action_args: { from: LAT20LON3, type: witnessed_by }
```

---

@LAT0LON8 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON9

## The Lindenbaum walk

Now decide every sentence in turn. Each step of the Lindenbaum walk is a record; undecided sentences sit at conf 128.

```me-step
store: ex2_henkin_theory
record: LAT40LON1
```

---

@LAT0LON9 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON10

## Q(c₁) goes in

Q(c₁) goes in. The axioms force it, and its conf rises to 255.

```me-step
store: ex2_henkin_theory
record: LAT40LON2
```

---

@LAT0LON10 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON11

## ¬Q(c₁) is refused

¬Q(c₁) is refused. It stays at 128 and points at the step that ruled it out.

```me-step
store: ex2_henkin_theory
record: LAT40LON3
```

---

@LAT0LON11 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON12

## Two walkers

Nothing settles P(c₂). Two walkers with different orders choose differently, and both stay consistent. Remember this split.

```me-step
store: ex2_henkin_theory
record: LAT40LON4
action: split
action_args: { a: 40, b: 45 }
```

---

@LAT0LON12 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON13

## A model made of names

Build the model from the names themselves. Its things are c₁, c₂, and so on.

```me-step
store: ex3_term_model
record: LAT10LON1
```

---

@LAT0LON13 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON14

## The truth lemma

The truth lemma: a sentence is true in this model exactly when it is in the theory. That is Model Existence, and Completeness follows.

```me-step
store: ex3_term_model
record: LAT90LON1
```

---

@LAT0LON14 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON15

## Every finite window

The cursor never sees the whole store. Every finite window here has a model.

```me-step
store: ex4_finite_window
record: LAT20LON0
action: window
action_args: { max_nodes: 6 }
```

---

@LAT0LON15 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON16

## A nonstandard number

So the whole infinite list has one, and in it c is larger than every numeral. A nonstandard number.

```me-step
store: ex4_finite_window
record: LAT50LON1
action: window
action_args: { max_nodes: 6 }
```

---

@LAT0LON16 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON17

## Coordinates are numbers

Turn the map around: coordinates are numbers. ⟨70, 7⟩ = 3010. Text becomes arithmetic.

```me-step
store: ex5_coded_store
record: LAT70LON7
```

---

@LAT0LON17 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON18

## A proof is a number

A proof is a chain of records, and its code is a number. Checking it is pure bookkeeping.

```me-step
store: ex5_coded_store
record: LAT40LON4
action: walk
action_args: { from: LAT40LON4, type: derived_from }
```

---

@LAT0LON18 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON19

## A record about itself

Now a record about itself. No chain ends here, so what it says is true.

```me-step
store: ex6_self_reference
record: LAT70LON7
```

---

@LAT0LON19 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON20

## Derived and false

Add a chain into it, and G is derived and false. A sound store can never derive G.

```me-step
store: ex6_self_reference
record: LAT70LON7
action: add_edge
action_args: { from: LAT70LON7, type: derived_from, to: LAT40LON4 }
```

---

@LAT0LON20 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON21

## Self-reference from substitution

Arithmetic has no word for "this". Gödel built self-reference from substitution, and the sentence is neither provable nor refutable.

```me-step
store: ex6_self_reference
record: LAT70LON6
```

---

@LAT0LON21 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON22

## Arithmetic plus ¬G

So arithmetic plus ¬G is consistent and has a model. In it, something proves G.

```me-step
store: ex7_off_the_globe
record: LAT70LON7
action: fog
```

---

@LAT0LON22 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON23

## A proof past every numeral

That proof sits at a longitude past every numeral. The parser refuses to read it, and that refusal is the ordinary numbers speaking.

```me-step
store: ex7_off_the_globe
record: LAT40LON9
action: parser_reject
```

---

@LAT0LON23 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON24

## Not a coordinate, a name

It has a name after all: a Henkin witness, c_G, from the lane where the loop began. Not a coordinate, a name.

```me-step
store: ex7_off_the_globe
record: LAT30LON9
```

---

@LAT0LON24 | created:1797552000 | updated:1797552000 | relates:next@LAT0LON1

## Epilogue: no store vouches for itself

Completeness belongs to the logic, incompleteness to the theory. No store can vouch for itself. Once more around?

```me-step
store: narrative
record: LAT0LON24
```

---
