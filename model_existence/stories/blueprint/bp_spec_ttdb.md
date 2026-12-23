# The spec shelf

One record for each RFC the blueprint walks through. Each links to the RFC itself.

```mmpdb
db_id: bp-spec-001
db_name: "The spec shelf"
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: bp-spec
  role: scene
  perspective: "the RFCs, one record each, in plain words"
  scope: "the RFCs this collection is built on"
  constraints:
    - "one store of a loop story beside The map that names itself"
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat 10 = the record (TTDB), 20 = the wire (TTN), 30 = the device (A32), 40 = the page (TTCP), 50 = the grammar (TTG); lon = RFC number"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 32
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"
display:
  lon_scale: 30
  lon_offset: -60
  lat_scale: 0.85
```

```cursor
selected:
  - "@LAT10LON1"
preview:
  "@LAT10LON1": "The first line"
```

---

@LAT10LON1 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:230
rev:0
sal:1
touched:1797552000
[/ew]

## The first line

A store is a Markdown file: a title, an mmpdb block, a cursor block, then records between rules. Each record opens with one line: `@LATxLONy | created | updated | relates:`.

[TTDB-RFC-0001](../RFCs/index.html?rfc=TTDB-RFC-0001)

---

@LAT10LON2 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON1 | tags:card
[ew]
conf:230
rev:0
sal:1
touched:1797552000
[/ew]

## The cursor

What is selected, the first one first, with a short preview of each. Questions and answers come in short tokens, small enough for a chip.

[TTDB-RFC-0002](../RFCs/index.html?rfc=TTDB-RFC-0002)

```me-card
kind: character
glyph: "☞"
tag: "ONE THING AT A TIME"
```

---

@LAT10LON3 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON1
[ew]
conf:230
rev:0
sal:1
touched:1797552000
[/ew]

## Edges point one way

`type@TARGET`, from this record to that one, and no reverse implied. A symmetric type is written on both records.

[TTDB-RFC-0003](../RFCs/index.html?rfc=TTDB-RFC-0003)

---

@LAT10LON4 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON1
[ew]
conf:230
rev:0
sal:1
touched:1797552000
[/ew]

## One up, one along

An address is worked out, never handed out. On a collision, `southeast_step` raises lat and lon together until the square is free, which on this globe is a step north-east. An address never moves: a revision is a new record with `revises@`.

[TTDB-RFC-0004](../RFCs/index.html?rfc=TTDB-RFC-0004)

---

@LAT10LON5 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON1
[ew]
conf:220
rev:0
sal:1
touched:1797552000
[/ew]

## Four small numbers

`[ew]`: conf, rev, sal, touched. EPS = sal × (255 − conf) / 255, asked a lot and understood a little.

[TTDB-RFC-0005](../RFCs/index.html?rfc=TTDB-RFC-0005)

---

@LAT10LON6 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON3
[ew]
conf:160
rev:0
sal:1
touched:1797552000
[/ew]

## The datum is the change

A percept is a pair, before and after, and the edge between them is what was perceived.

[TTDB-RFC-0006](../RFCs/index.html?rfc=TTDB-RFC-0006)

---

@LAT10LON7 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON5
[ew]
conf:150
rev:0
sal:1
touched:1797552000
[/ew]

## Replay and projection

While idle, a store dreams. A hundred walks of twenty steps, weighted by salience, find what keeps recurring, and those clusters become Locus Points: `@BELIEF:` records. Then walks step off into the gaps and guess, each guess marked `projection_flag`.

[TTDB-RFC-0007](../RFCs/index.html?rfc=TTDB-RFC-0007)

---

@LAT10LON8 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON7
[ew]
conf:150
rev:0
sal:1
touched:1797552000
[/ew]

## Instars

A change of life stage, seeded by a story. `@IMAGO:seed` holds the blueprint and `@META:state` the checkpoint. One instar at a time, each one checked; the old loop is archived, never deleted.

[TTDB-RFC-0008](../RFCs/index.html?rfc=TTDB-RFC-0008)

---

@LAT10LON9 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON8
[ew]
conf:110
rev:0
sal:1
touched:1797552000
[/ew]

## The counter-story

An account from a truly different point of view changes the shape of what a store doesn't know. One that agrees only changes how much.

[TTDB-RFC-0009](../RFCs/index.html?rfc=TTDB-RFC-0009)

---

@LAT10LON10 | created:1797552000 | updated:1797552000 | relates:refines@LAT10LON4
[ew]
conf:200
rev:0
sal:1
touched:1797552000
[/ew]

## A name and a place

Identity is `sid:` and eight hex digits, a hash of the record. The coordinate is only the address.

[TTDB-RFC-0010](../RFCs/index.html?rfc=TTDB-RFC-0010)

---

@LAT10LON11 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON5
[ew]
conf:110
rev:0
sal:1
touched:1797552000
[/ew]

## Noticed, not believed

Precision decides what gets noticed. Attention and feeling move what is noticed, never what is believed.

[TTDB-RFC-0011](../RFCs/index.html?rfc=TTDB-RFC-0011)

---

@LAT20LON5 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:200
rev:0
sal:1
touched:1797552000
[/ew]

## Trust gravity

Trust is local. A node with more trusted edges pulls its events farther across the mesh.

[TTN-RFC-0005](../RFCs/index.html?rfc=TTN-RFC-0005)

---

@LAT20LON6 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:220
rev:0
sal:1
touched:1797552000
[/ew]

## The frame

A LoRa frame opens with `0xA5` and closes with `0x5A`, each the other with every bit flipped, and a CRC-16 just before the close.

[TTN-RFC-0006](../RFCs/index.html?rfc=TTN-RFC-0006)

---

@LAT20LON10 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:220
rev:0
sal:1
touched:1797552000
[/ew]

## Share the tempo

The beat is worked out, not sent. Nodes share a tempo and glance at the conductor to trim their drift, once or twice a minute. The wire carries the chart, never the click.

[TTN-RFC-0010](../RFCs/index.html?rfc=TTN-RFC-0010)

---

@LAT20LON11 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON6,builds_on@LAT20LON10
[ew]
conf:70
rev:0
sal:200
touched:1797552000
[/ew]

## Where you are, from what you hear

If two nodes perceive the same things, they are probably near each other. Springs turn the overlap into a shape, and one anchor fixes it to the globe. Experimental: the first field test came back partly negative.

[TTN-RFC-0011](../RFCs/index.html?rfc=TTN-RFC-0011)

---

@LAT30LON2 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT10LON1
[ew]
conf:230
rev:0
sal:1
touched:1797552000
[/ew]

## Read twice

On a five-dollar chip the parser reads the file twice: once at boot, to index every record in twelve bytes, then again to stream a record when it is asked for.

[A32-RFC-0002](../RFCs/index.html?rfc=A32-RFC-0002)

---

@LAT30LON3 | created:1797552000 | updated:1797552000 | relates:builds_on@LAT30LON2
[ew]
conf:230
rev:0
sal:1
touched:1797552000
[/ew]

## Sense, reason, act

Turn a reading into a coordinate, find the nearest record on the grid, and follow its edges.

[A32-RFC-0003](../RFCs/index.html?rfc=A32-RFC-0003)

---

@LAT40LON2 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:160
rev:0
sal:1
touched:1797552000
[/ew]

## The globe

`x = cos(lat)·sin(lon)`, `y = sin(lat)`, `z = cos(lat)·cos(lon)`. North is up, and the prime meridian faces you at rest.

[TTCP-RFC-0002](../RFCs/index.html?rfc=TTCP-RFC-0002)

---

@LAT50LON1 | created:1797552000 | updated:1797552000 | relates:
[ew]
conf:230
rev:0
sal:1
touched:1797552000
[/ew]

## The file is the grammar

Every rule, word list and reply lives in the store. The program that reads it holds no word of any language.

[TTG-RFC-0001](../RFCs/index.html?rfc=TTG-RFC-0001)

---
