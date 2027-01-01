# RFC Corpus TTDB

```mmpdb
db_id: rfc-corpus-001
db_name: RFC Corpus (semantic compression of RFCs/)
coord_increment:
  lat: 10
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: rfc-librarian
  role: spec-compression
  perspective: corpus-consolidator
  scope: governing specifications for robot_team and personal_grimoire
  constraints:
    - compress-alongside-never-in-place
    - every-record-names-its-expansion-source
  globe:
    frame: rfc-grid
    origin: "@LAT0LON0"
    mapping: "lat = RFC family lane (10 TTDB, 20 TTN, 30 TTCP, 40 A32, 50 ARC, 60 TTG, 98 beliefs), lon = RFC number within the family"
cursor_policy:
  max_preview_chars: 256
  max_nodes: 64
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "depends_on/amends/implements are free-form per TTDB-RFC-0003 §4; supports/contradicts/refines/derived_from follow the TTN-RFC-0002 knowledge-graph taxonomy"
librarian:
  enabled: false
  primitive_queries: []
```

```cursor
selected:
  - "@LAT0LON0"
preview:
  "@LAT0LON0": "Home: what this database is and how each record expands back to its full RFC"
agent_note: "First cut authored 2026-07-08 by semantic compression of the 28-file RFC corpus (~266 KB -> this file). Two-way sync with robot_team 2026-11-22, 42 -> 45 records: +@LAT98LON5-7 (fleet beliefs that had never been pushed here), robot_team's fuller @LAT10LON3 body and @LAT10LON8 generalized_by edge; @LAT98LON0 carries both checkouts' edges. sal and this front matter stay per-checkout by design. 2026-11-23: @LAT10LON3/4/5/7 and @LAT60LON2 updated for TTDB-RFC-0003 v1.2, -0004 v1.1, -0005 v1.1, -0007 v0.2, TTG-RFC-0002 1.1 (external review); synced to robot_team and the website the same day. Then @LAT60LON2 for TTG-RFC-0002 1.2: the personal_grimoire runtime now conforms to southeast_step. Then @LAT60LON1/2/3/5 for TTG-RFC-0001 1.1, -0002 1.3, -0003 1.1, -0005 1.1: the holds line linking a stance to what it holds (personal_grimoire PLAN.md phase 1); synced to the website the same day, not yet to robot_team. Then the same four for TTG-RFC-0001 1.2, -0002 1.4, -0003 1.2, -0005 1.2: verb frames counted in episodes, the grammar's gaps apart (personal_grimoire PLAN.md phase 2). Then @LAT60LON1-5 for TTG-RFC-0001 1.3, -0002 1.5, -0003 1.3, -0004 1.1, -0005 1.3: tense, hedges, and a change in the owner's tense (phase 3). Then @LAT60LON1/2/3/5 for TTG-RFC-0001 1.4, -0002 1.6, -0003 1.4, -0005 1.4: modifiers as subclasses (phase 4). Then @LAT60LON1/3/5 for TTG-RFC-0001 1.5, -0003 1.5, -0005 1.5: the parameters named, and questions with the verb first (phase 5). 2026-11-24: +@LAT60LON6 for TTG-RFC-0006 0.1, constructions, and @LAT60LON1/3 for TTG-RFC-0001 1.6, -0003 1.6 (phase 6). Then @LAT60LON1/6 for TTG-RFC-0001 1.7, -0006 0.2: inheritance between constructions. 2026-11-24: @LAT60LON1/6 for TTG-RFC-0001 1.8, -0006 0.3: several parents. 2026-11-24: @LAT60LON6 for TTG-RFC-0006 0.4: abstract constructions. 2026-11-24: @LAT60LON6 for TTG-RFC-0006 0.5: a verbish name tied to its verbs. 2026-11-24: @LAT60LON6 for TTG-RFC-0006 0.6: a nounish name tied to its things. 2026-11-24: @LAT60LON6 for TTG-RFC-0006 0.7: a Spanish construction. 2026-11-24: @LAT60LON3/6 for TTG-RFC-0003 1.7, -0006 0.8: questions read by constructions. 2026-11-24: @LAT60LON1/3/6 for TTG-RFC-0001 1.9, -0003 1.8, -0006 0.9: a question gap at the verb. 2026-11-24: @LAT60LON3/6 for TTG-RFC-0003 1.9, -0006 0.10: a verb gap with no thing. 2026-11-24: @LAT60LON3/6 for TTG-RFC-0003 1.10, -0006 0.11: inherited doings. 2026-11-24: @LAT60LON3/6 for TTG-RFC-0003 1.11, -0006 0.12: a preposition before the wh-word. 2026-11-25: @LAT60LON6 for TTG-RFC-0006 0.13: part of a clause. 2026-11-25: @LAT60LON6 for TTG-RFC-0006 0.14: a relative inside a stance's clause. 2026-11-25: @LAT60LON1 for TTG-RFC-0001 1.10: stem_restore. 2026-11-25: @LAT60LON3/6 for TTG-RFC-0003 1.12, -0006 0.15: a preposition with the copula. 2026-11-25: @LAT60LON6 for TTG-RFC-0006 0.16: moving from. 2026-11-25: @LAT60LON3 for TTG-RFC-0003 1.13: no subject after a preposition; one motion across languages. 2026-11-25: @LAT60LON3 for TTG-RFC-0003 1.14: the predicate's noun before the subject. 2026-11-25: @LAT60LON2/6 for TTG-RFC-0002 1.7, -0006 0.17: an adverbial clause, and phrases after a shape. 2026-11-25: @LAT60LON1/3/5 for TTG-RFC-0001 1.11, -0003 1.15, -0005 1.6: the shape of the sayings, and construction traffic (phase 7). 2026-11-25 (later): changelog dates repaired in all three checkouts; the TTG changelogs had dated each version one day after the last, out to 2026-12-13, where git dates them 2026-11-24 and -25; record timestamps after 1795564800 reset to it. Then from robot_team: @LAT60LON1/3/4 for TTG-RFC-0001 1.12, -0003 1.16 (the bounded-store profile) and -0004 1.2 (§4 implemented on the robot_team fleet; §4.9, the report); @LAT60LON4 conf 170 -> 210 now that §4.8 passed on hardware; 46 records still. 2026-11-26: @LAT60LON4 for TTG-RFC-0004 1.3 (the robot_team fleet names the observer in its link percepts on all six boards; changing a percept's form; 1.2's merged-belief claim corrected); 46 records still. 2026-11-27: +@LAT60LON7 for TTG-RFC-0007 0.1, acts and scenes (draft, not yet implemented); 47 records. 2026-11-27 (later): @LAT60LON1/3/5/7 and @LAT30LON2 for TTG-RFC-0001 1.13, -0003 1.17, -0005 1.7, -0007 0.2 and TTCP-RFC-0002 1.1: acts and scenes implemented by the personal_grimoire runtime (antfriend.github.io 23b5202); 47 records still. 2026-11-27 (later still): @LAT60LON1 and @LAT60LON7 for TTG-RFC-0001 1.14 and -0007 0.3, a rejected scene line said by `scene_reject_<cause>` (antfriend.github.io aba3f8d); 47 records still. 2026-12-27: @LAT60LON5 for TTG-RFC-0005 1.8, near misses and loose readings (antfriend.github.io 69de4d0); @LAT60LON1 for TTG-RFC-0001 1.15 to 1.18 and @LAT60LON7 for TTG-RFC-0007 0.4 to 0.9; 47 records still. 2026-12-27 (later): +@LAT60LON8 for TTG-RFC-0008 0.5, composition (draft, stage 1 implemented, antfriend.github.io 8270b5c), and @LAT60LON1 for TTG-RFC-0001 1.19; 48 records. 2026-12-27 (later still): @LAT60LON1/5/8 for TTG-RFC-0001 1.20, -0005 1.9 and -0008 0.6, denials that lose a modifier and stage 2 of composition (antfriend.github.io 6034ffd); 48 records still. 2026-12-27 (last): @LAT60LON1/3/8 for TTG-RFC-0001 1.21, -0003 1.18 and -0008 0.7, the composed reply (antfriend.github.io 713e94b); 48 records still. Then @LAT60LON3/8 for TTG-RFC-0003 1.19 and -0008 0.8, contested beliefs in every describe reply (antfriend.github.io 50290de); 48 records still. Then @LAT60LON3 for TTG-RFC-0003 1.20, which no limit drops (antfriend.github.io d452c47); 48 records still. Then @LAT60LON1/8 for TTG-RFC-0001 1.22 and -0008 0.9, the count of facts left out (antfriend.github.io df5c5c3); 48 records still. Then @LAT60LON1/3/8 for TTG-RFC-0001 1.23, -0003 1.21 and -0008 0.10, asking for the rest (antfriend.github.io 0cbccb2); 48 records still. Then @LAT60LON1/3 for TTG-RFC-0001 1.24 and -0003 1.22, the same in Spanish (antfriend.github.io 711bee1); 48 records still. Then @LAT60LON1/3/8 for TTG-RFC-0001 1.25, -0003 1.23 and -0008 0.11, lists cut short (antfriend.github.io 1088978); 48 records still. 2026-12-29: +@LAT10LON12 for TTDB-RFC-0012 0.1, learning from action (draft, run in the Eyequarium, antfriend.github.io toot_toot_toons/aquarium); 49 records. 2026-12-30: @LAT10LON11 for TTDB-RFC-0011 0.1.11, an implementation note on the ignition filter in the Eyequarium (antfriend.github.io e767458); 49 records still. Then @LAT10LON11 for 0.1.12, the first of its four divergences fixed; 49 records still. 2026-12-31: @LAT10LON11 for 0.1.13, §8.6 brought up to date with an Eyequarium in which nobody teaches the creature (antfriend.github.io 80055a7), two divergences added; 49 records still."
```

---

@LAT0LON0 | created:1783468800 | updated:1790035200 | relates:demonstrates@LAT20LON4

**Home — the corpus as an umwelt**

Each record on this globe compresses one RFC to its normative gist. The `src:` line
in every body is the deterministic expansion target — TTN-RFC-0004 §3 applied to the
corpus itself: this file is the token, the full RFC is the gateway expansion.
Lanes: lat 10 TTDB, lat 20 TTN, lat 30 TTCP, lat 40 A32, lat 50 ARC, lat 60 TTG (the
grammar; low sal, since no fleet work rests on it yet). Lane lat 98
holds beliefs — consolidated invariants and places where implemented reality diverges
from spec text (the Dream Cycle run over the documents, echoing the fleet's lat-98
BELIEF-ADOPTED lane). `[ew]` conf encodes status (implemented-on-device 240, stable
210, informational 190, experimental 160, draft 140, proposed 120; *experimental* =
mechanism live on-device but the claim it exists to test is unconfirmed — high sal +
this conf yields the high EPS that flags it for active sensing); sal encodes how
load-bearing the RFC is to current fleet work.

---

@LAT10LON1 | created:1773532800 | updated:1773532800 | relates:implemented_by@LAT40LON2
[ew]
conf:210
rev:0
sal:200
touched:1773532800
[/ew]

**TTDB-RFC-0001 — File Format and Sections** (Stable)
src: TTDB-RFC-0001-File-Format.md

A TTDB is Markdown (or LaTeX): title line, fenced `mmpdb` YAML block (db_id, db_name,
coord_increment, collision_policy, timestamp_kind, umwelt with globe, cursor_policy,
typed_edges, optional librarian), fenced `cursor` block, then records separated by
`---`. Record header: `@LATxLONy | created:<int> | updated:<int> | relates:<edges>`.
The globe is a subjective knowledge map — one umwelt per file, coordinates encode
what the librarian believes, projected via `umwelt.globe.mapping`. Parsers treat
unknown keys/sections as extensions; updates MUST preserve unknown content.

---

@LAT10LON2 | created:1773964800 | updated:1773964800 | relates:depends_on@LAT10LON1
[ew]
conf:210
rev:0
sal:90
touched:1773964800
[/ew]

**TTDB-RFC-0002 — Cursor Semantics and Selection Rules** (Stable)
src: TTDB-RFC-0002-Cursor-Semantics.md

The `cursor` block is YAML: `selected` (ordered list, first = primary) and `preview`
(map, one entry per selected record, truncated to `cursor_policy.max_preview_chars`)
are required; `agent_note`, `dot` (Graphviz fragment), `last_query`, `last_answer`,
`answer_records` optional. Ambiguous selection: ask, or take most-recently-updated
and note the assumption. Librarian-enabled DBs accept short tokenized primitive
queries (not free-form NL) and update the last_query/last_answer fields on reply.

---

@LAT10LON3 | created:1774396800 | updated:1795392000 | relates:depends_on@LAT10LON1,depends_on@LAT10LON2,aligns_with@LAT20LON2
[ew]
conf:210
rev:2
sal:130
touched:1795392000
[/ew]

**TTDB-RFC-0003 — Typed Edge Semantics** (Stable, v1.2)
src: TTDB-RFC-0003-Typed-Edges.md

Edges use the syntax declared in `mmpdb.typed_edges.syntax` (default
`<type>@<TARGET_ID>`). All edges are directional record→target; never infer reverse
edges. Multiple same-type edges allowed; dedupe at render. Types are free-form
tokens but SHOULD align with the TTN taxonomy (TTN-RFC-0002). An edge is the
librarian's subjective assertion inside its umwelt, not a global truth; reference
other worldviews explicitly (`db:<id>`, `umwelt:<id>`). Embedded node graphs in
bodies are render hints only — the header edge list is canonical.

v1.1 adds §7: a type MAY be **symmetric**, meaning both directions assert the same
thing — but §2 still holds, so the author MUST write both edges and no parser
infers the reverse. `opposes` is the first such type: symmetric **semantic
polarity**, two concepts at opposite ends of one dimension. Not `contradicts`,
which is epistemic — under `opposes` both endpoints may be true at once (*Joy*
and *Grief*), so a store holding both is not thereby inconsistent. Rationale:
polarity encoded positionally (e.g. latitude carrying valence) is invisible to a
consumer traversing the edge list, which is what implementations actually read.

v1.2 adds §7.3: `contradicts` is written once, by the record that raises the
conflict (direction = provenance), but conflict consumers MUST read it as symmetric
and validators MUST NOT demand the reverse edge.

---

@LAT10LON4 | created:1774828800 | updated:1795392000 | relates:depends_on@LAT10LON1,depends_on@LAT10LON3
[ew]
conf:210
rev:1
sal:110
touched:1795392000
[/ew]

**TTDB-RFC-0004 — Event ID Assignment and Collision Handling** (Stable, v1.1)
src: TTDB-RFC-0004-Event-ID-and-Collision.md

`@LATxLONy` IDs are assigned deterministically: from location when available, else a
stable hash, always projected through `umwelt.globe.mapping` (the globe is a knowledge
map, not necessarily geography). `southeast_step` collision policy: increment both lat
and lon by the step until unique — normative corpus-wide, and despite its name a
north-east step (`@LAT40LON0` → `@LAT41LON1`). Determinism holds only given the same
existing IDs, so two devices are not guaranteed the same address for one record;
identity is TTDB-RFC-0010 §4's `(node_id, lane, sid)`. Once assigned an ID never changes — a materially
changed umwelt gets a new record linked back with `revises@<old_id>`.

---

@LAT10LON5 | created:1776902400 | updated:1795392000 | relates:depends_on@LAT10LON1,depends_on@LAT10LON2,depends_on@LAT10LON3,implemented_by@LAT40LON5
[ew]
conf:210
rev:1
sal:150
touched:1795392000
[/ew]

**TTDB-RFC-0005 — Toot-Bit Epistemic Weight (TBEW)** (Stable, v1.1)
src: TTDB-RFC-0005-Epistemic-Weight.md

Optional `[ew]`…`[/ew]` block immediately after the record header: `conf` u8 (belief
settledness, default 128), `rev` u16 (substantive body changes only — never [ew]-only
writes), `sal` u8 (access count, SHOULD half-life-decay), `touched` u32 unix (any
write; superset of `updated`). Absent block = defaults. Lines are `key:value`, no
spaces, order-free; unknown keys skipped; out-of-range clamped, never fatal. Derived
attention signal: `EPS = sal × (255 − conf) / 255` — high EPS = load-bearing but
untrusted, the prime target for active sensing. A usage × doubt heuristic inspired
by active inference — v1.1 withdraws the claim that it approximates free energy,
and `sal` is usage, not epistemic value. No floats, human-legible, runs on a
microcontroller.

---

@LAT10LON6 | created:1777766400 | updated:1777766400 | relates:depends_on@LAT10LON1,depends_on@LAT10LON3,depends_on@LAT10LON5
[ew]
conf:190
rev:0
sal:80
touched:1777766400
[/ew]

**TTDB-RFC-0006 — Experiential Perception as Synthetic Model** (Informational)
src: TTDB-RFC-0006-Experiential-Perception-as-Synthetic-Model.md

The Locus foundation: perception is transition-detection, so the unit of experiential
knowledge is the `@PERCEPT:before` → `@PERCEPT:after` pair — non-negotiable for Locus
conformance. The edge is the datum; the nodes are its boundary (a 1-simplex, ∂[v0,v1]
= v1 − v0), making the TTDB a simplicial complex on the coordinate sphere. Alexander
duality follows: the topology of what the agent has NOT perceived is computable from
what it has. Agent context is mandatory (a transition without a perceiving subject is
propositional, not experiential). The umwelt bounds what is sign-worthy to encode —
TTDB aims for experiential sufficiency, not comprehensiveness.

---

@LAT10LON7 | created:1778803200 | updated:1795392000 | relates:depends_on@LAT10LON1,depends_on@LAT10LON3,depends_on@LAT10LON5,depends_on@LAT10LON6,propagated_by@LAT20LON9
[ew]
conf:200
rev:1
sal:170
touched:1795392000
[/ew]

**TTDB-RFC-0007 — Locus Point and Dream Cycle** (Draft v0.2; first instance live via reconcile + push)
src: TTDB-RFC-0007-Locus-Point-and-Dream-Cycle.md

Two-phase offline consolidation, idle-only, abortable at phase boundaries, < 650 ms
on ESP32-S3. Inspired by sleep consolidation, not a model of it. Phase 1 Replay:
sal-weighted random walks from recent records (not atemporal: recency enters via
the start set and sal decay) → co-occurrence clusters → candidate beliefs (mean
conf ≥ 128, and coverage above a degree-preserving shuffled-graph null). Phase 2 Projection:
walks seeded from boundaries of bounded unknown regions (the Alexander dual) →
hypotheses flagged `projection_flag`. Output: `@BELIEF:LATxLONy` Locus Point with
required `[lp]` block (wrap-aware centroid, confidence = walk coverage 0–255 — not
evidence and not comparable to TBEW conf — scope_lat/lon,
projection_flag, contradiction_flag, source_count). Compression: subsumed episodic
toot-bits are archived (NEVER deleted) and replaced by a `compresses>` edge. Sharing:
agents exchange whole `@BELIEF:` records; independently-formed overlapping compatible
beliefs merge with a +20 confidence bonus (heuristic, pending the held-out
falsifier DC-1, proposed and not run);
contradictions are flagged, not suppressed; ≥ 50 sources still contradicted → demote
to conf 0 as an explicit open problem.

---

@LAT10LON8 | created:1780704000 | updated:1785456000 | relates:depends_on@LAT10LON7,depends_on@LAT10LON6,depends_on@LAT10LON5,depends_on@LAT10LON1,applied_by@LAT50LON1,generalized_by@LAT10LON9
[ew]
conf:140
rev:0
sal:90
touched:1780704000
[/ew]

**TTDB-RFC-0008 — Narrative Metamorphosis** (Draft)
src: TTDB-RFC-0008-Narrative-Metamorphosis.md

Story-seeded life-stage transition from game-solving larva to orchestrating imago
(conductor). The Dream Cycle refines the same agent in place; metamorphosis changes
what kind of thing the system is. `@IMAGO:seed` holds the authored adult blueprint —
`[is]` block: imago_name, target_role, scene_sequence (ordered scene-record IDs,
definitive), eclosion_criteria, operator_role — plus a narrative body a human can
read; immutable once seeding completes (revise = new seed + `revises>` edge).
`@META:state` is the persistent checkpoint — `[ms]` block: current_instar /
total_instars, scene_pointer, pupation_status (none|seeding|active|quiescent|
complete|aborted), seeding_complete, timestamps. Scene records enact instars, each
gated by a post-state verifier; an incomplete instar MUST NOT advance the pointer.
Triggers: operator `[trigger:metamorphosis]` token (required support) or autonomous
belief-stability threshold (optional). Eclosion predicate activates the conductor.

---

@LAT10LON9 | created:1785456000 | updated:1785456000 | relates:generalizes@LAT10LON8,depends_on@LAT10LON7,depends_on@LAT10LON6,depends_on@LAT10LON5,depends_on@LAT10LON1,supports@LAT20LON11
[ew]
conf:120
rev:0
sal:120
touched:1785456000
[/ew]

**TTDB-RFC-0009 — Counter-Story and Narrative Morphospace** (Proposed; nothing run on hardware)
src: TTDB-RFC-0009-Counter-Story-and-Narrative-Morphospace.md

Generalizes scene-as-instar (@LAT10LON8) from an agent life-stage device to the claimed
storage format for *all* pattern targets: **C-4 — morphospace targets are stored as
traversal order, not as state tables, and the ending is where the stopping condition
lives.** C-5, the sharper claim: **a counter-story changes the topology of a store's
ignorance; a corroborating story only changes its volume.** Governing rule — more nodes
add capability only when the nodes differ; N identical co-located sensors are one node
with √N confidence, so skepticism cannot change the shape of ignorance but a different
sensor can. Instrument (MUST NOT be a dashboard): the **residual high-EPS coordinate set**
`R(S,θ) = { c : EPS(c) ≥ θ }` with EPS per @LAT10LON5, compared by **Jaccard distance**
pre/post injection; `θ` fixed before the run; Δ mean `conf` reported but never as the
headline; newly-high-EPS coordinates reported by coordinate, not count; failure to halt
reported `∞`, never a large number. Construction: paired narrative (ordered traversal)
vs. assertional (order removed) stores at **matched toot-bits, not record count**, both on
paired `@PERCEPT:before`/`after` (@LAT10LON6); order smuggled back as `depends_on` chains
invalidates the run. Procedure: excise + Dream Cycle (@LAT10LON7) ≥5 sites — byte-identical
restoration is a backup, so **low path divergence is a negative result** — then two
*separate* injection sessions, corroborating (duplicate modality) vs. counter-story
(divergent modality that disagrees), matched in toot-bits. Precondition: the heterogeneity
gate (EXP-01); on a homogeneous mesh the experiment silently becomes its own control.
Fleet modality classes, ablated per class and never per node: acoustic/motion (Cardputer
ADV `0x300` — ES8311 mic @LAT94, BMI270 accel+gyro @LAT95), link (Heltec V4 RSSI/LoRa),
gnss (T-Deck), entity, interoceptive. Normative: **die temperature MUST NOT stand in for
ambient** — it is interoceptive and would look like a faithful port of the K10-era design
while injecting a node-internal confound. Expected to be partly blocked by Learning from
Action; a blockage MUST be logged as a result at the coordinate that blocked, not
engineered around. Companion: `replicate/TTX-0004-counter-story.md`.

---

@LAT10LON10 | created:1786060800 | updated:1786060800 | relates:depends_on@LAT10LON1,depends_on@LAT10LON3,depends_on@LAT10LON4,depends_on@LAT10LON5
[ew]
conf:140
rev:0
sal:150
touched:1786060800
[/ew]

**TTDB-RFC-0010 — Stigmergic Fields, Lane Discipline, and Stable Record Identity** (Draft; nothing implemented — §3 classifies what exists, §§4-6 describe a mechanism no node has run)
src: TTDB-RFC-0010-Stigmergic-Fields-and-Record-Identity.md

Two memory disciplines may coexist in a TTDB and every lane MUST declare which it is:
**EVIDENCE** (append-only, citable, prunable only wholesale and only with a boundary),
**FIELD** (a trace that decays and is reinforced, reclaimable in place), **PROVENANCE**
(an account of the store itself; never reclaimed). A reader that cannot tell MUST assume
EVIDENCE — guessing FIELD licenses discarding an observation. §3 registers every lane the
fleet uses: `lat<90` + 91-97 evidence, 90/98/99/100 provenance, **no FIELD lane exists**,
and the first one MUST be new at `@LAT101+` (converting a lane retroactively reclassifies
the archives; `@LAT89` and below renders as a place on the globe).

Decay is the computation, not housekeeping: it is what turns an accumulating log into a
gradient a reader evaluates locally. But it **rewrites history by design**, so §6 fences
it — no measured constant from a FIELD lane (a medium that removes its own data on a rule
correlated with the measurement is not a sample), no `derived_from` targeting a trace, and
the acceptance test that the system must still be correct with the field **empty**: if
emptying it changes an answer rather than a latency, the lane is misclassified.

§4 is the gate. A reclaimable record MUST NOT be named by its ordinal position, per
TTDB-RFC-0004 §2 (stable hash) and §4 (an id MUST NOT change for the same record) — the
divergence is recorded as a belief at lat 98 lon 6. `sid:<8 hex>` joins the header, the
**coordinate stays the address and the sid becomes the identity** so navigation and every
index keep working, and a citation MAY carry
`#sid`, resolving `stale` when it does not match what is now at that coordinate. Both forms
stay permanently live. Decay is evaluated **on read, never written** (only reinforcement
writes), and computed from a local `millis()` delta because a stream clock is a ratchet —
correct for recency, wrong for a duration.

---

@LAT10LON11 | created:1795305600 | updated:1798675200 | relates:depends_on@LAT10LON5,depends_on@LAT10LON6,depends_on@LAT10LON7,depends_on@LAT10LON10,refines@LAT10LON5
[ew]
conf:120
rev:0
sal:130
touched:1795305600
[/ew]

**TTDB-RFC-0011 — Precision Weighting and the Ignition Filter** (Proposed; stage-2 replays PW-1, PW-2 and PW-4 passed as pre-registered, PW-3 falsified the §6.3 broadcast gate as specified, PW-1b re-derived `pe_span` and was INCONCLUSIVE, §8.1-§8.4; stage 1 readers implemented; stage 3 passed on the Cardputer on its third run, under a gate tool corrected after the run, §8.5: `@LAT108` written there, observed not used; `@LAT109` unwritten; a game, the Eyequarium, implements the filter in part, reported with six divergences in §8.6 (one fixed since), not a result)
src: TTDB-RFC-0011-Precision-Weighting-and-the-Ignition-Filter.md

TBEW has one precision (`conf`, the belief's); active inference needs two. `prec` (π) joins `[ew]`
as the precision of the channel that reported, and the gain `K = 255·π/(π+conf)` replaces
fixed confidence steps: reliable evidence against a shaky belief rewrites it; a contradiction
with `K < k_revise` only lowers `conf` and sets `contradiction_flag` — `rev` now counts
contradictions that won. Symbolic `pe` is the contradicted belief's `conf`, so the agent
notices what it declines to believe.

`ε = pe·π/255` ignites into a capacity-`W` workspace at `@LAT109` (FIELD, KEY, every
TTDB-RFC-0010 §5 rule) with hysteresis; the system MUST answer identically with it empty.
`π` is learned at `@LAT108` (EVIDENCE, KEY) from `@PERCEPT` residuals in Replay only.
Precisions sum only across heterogeneous channels (√N is the independent-error limit).
Every percept is logged whatever its `ε`. Received `π` is capped by local trust. Action picks
the look maximizing `EPS × π`. Attention and valence shift ignition, never `K` or `conf`.
Grimoire profile is read-only over `contradicts`/`supersedes` notes. Falsifier PW-1: if
learned `π` does not separate channels on the archive, stop.
Named for and inspired by Dehaene's global neuronal workspace: subliminal / preconscious /
conscious access (Dehaene et al. 2006) map to below-threshold / eligible-but-unadmitted /
ignited. Aim: synthesize ignition experimentally; PW-6 tests for the all-or-none signature.

---

@LAT10LON12 | created:1798502400 | updated:1798502400 | relates:depends_on@LAT10LON3,depends_on@LAT10LON5,depends_on@LAT10LON7,depends_on@LAT10LON10,depends_on@LAT10LON11
[ew]
conf:140
rev:0
sal:120
touched:1798502400
[/ew]

**TTDB-RFC-0012 — Learning from Action** (Draft; all four rules run in one loop in one place, the Eyequarium, a game and a simulation; in its registered trial LA-1, -2, -3 and -6 passed, LA-4 was INCONCLUSIVE and LA-5 FALSIFIED, §7; on the Cardputer Rules 1–3 run over links it does not control, and Rule 4 has run on no device; the spec store's Learning from Action record is not moved by any of it)
src: TTDB-RFC-0012-Learning-from-Action.md

The normative text of the spec store's four rules. **Expect:** an action that is to teach carries
an expectation, fixed before the outcome can be known; without one it is a reflex and MUST NOT be
reconciled. **Testify:** outcomes are appended (EVIDENCE) as met, violated or unobserved, and no
hope changes while the agent acts. **Reconcile:** at night the log is folded into the hopes (KEY
beliefs of the form *if I do this, that will come*), as a function of the previous hopes and the
log alone. **Give up:** K violations in a row under one plan drop it until the next night at least.
A plan is the highest hope, clearly above no idea, never chosen by EPS, and it leaves a share of
the actions to the baseline, which MUST NOT be to do nothing.

The numbers follow from how often a right action comes true. A hope lasts above
`p* = down/(up + down)`: `+2/−16` (0.89) fits what nearly always works, gain-scaled steps
(TTDB-RFC-0011 §3.4) what works now and then. A right plan is dropped with the chance
`(1 − p)^K`, and K must be well below the actions of a day.

The milestone has three stages: **closed** (one chain of records, outcome → night → plan → action
→ met), **learned** (planned actions come true more often than those of a yoked control, which is
given another one's outcomes) and **pays** (better off than without learning, in a world that
changes as fast as the real one). Stage 1 is no evidence of stage 2: 91 % and 100 % of the yoked
reached it. In the trial learning paid a little. Giving up cost something where the world held
still and saved more where it turned, and without it learning did harm there. Where the world held
still, remembering yesterday and nothing else did better.

---

@LAT20LON1 | created:1775001600 | updated:1775001600 | relates:default_log@LAT10LON1
[ew]
conf:210
rev:0
sal:120
touched:1775001600
[/ew]

**TTN-RFC-0001 — Core Semantic Mesh Specification** (Stable)
src: TTN-RFC-0001.md

Principles: meaning over messages; offline-first and partition-tolerant; local data
sovereignty; transport-agnostic; explicit AI invocation only. Required concepts:
stable cryptographic node ID, semantic ID, semantic event, typed edge, local TTDB as
default event log. Compliance levels TTN-Base / TTN-BBS / TTN-AI / TTN-Gateway.
Etiquette (load-bearing fleet law): no autonomous AI speech on mesh, no full-content
floods on low-bandwidth links, **all assertions must include provenance**, append-only
records preferred.

---

@LAT20LON2 | created:1775347200 | updated:1785542400 | relates:depends_on@LAT20LON1,depends_on@LAT10LON3
[ew]
conf:210
rev:1
sal:80
touched:1785542400
[/ew]

**TTN-RFC-0002 — Typed Edge Taxonomy** (Stable, v1.1)
src: TTN-RFC-0002-Typed-Edges.md

The shared edge vocabulary, seven groups: identity/topology (knows, seen_near,
routes_via, connected_over); conversation/BBS (board_contains, thread_root,
replies_to, mentions, moderates, supersedes); AI semantics (asks_ai, ai_summarizes,
ai_flags, ai_responds_to, ai_refuses, ai_confidence_low); sensors/actions
(reports_sensor, alerts, commands, acknowledges, escalates); knowledge graph
(supports, contradicts, refines, duplicates, derived_from); **semantic polarity
(opposes)**; moderation/trust (trusted_by, muted_by, blocked_by, flagged_as_spam,
quarantined). v1.1 added the semantic-polarity group: `opposes` is symmetric and
distinct from the epistemic `contradicts` — see TTDB-RFC-0003 §7.

---

@LAT20LON3 | created:1775779200 | updated:1775779200 | relates:depends_on@LAT20LON1,depends_on@LAT20LON2
[ew]
conf:210
rev:0
sal:40
touched:1775779200
[/ew]

**TTN-RFC-0003 — Reference Implementation Checklist** (Stable)
src: TTN-RFC-0003-Reference-Implementation.md

Minimal viable node: generate node ID, maintain node registry, emit presence, store
semantic events in TTDB by default, TTAI join/welcome for first contact, compact mesh
grammar. Platform profiles: Windows (full TTDB, MQTT gateway, monitor.html, optional
librarian), ESP32 (compact DB, sensor events, serial/web UI, store-and-forward),
Meshtastic (grammar-only, presence, BBS headers, @AI forwarding). Demo milestone:
3 heterogeneous nodes, BBS propagation, AI summary on request, rendered graph.

---

@LAT20LON4 | created:1775952000 | updated:1775952000 | relates:depends_on@LAT20LON1,depends_on@LAT20LON2
[ew]
conf:210
rev:0
sal:60
touched:1775952000
[/ew]

**TTN-RFC-0004 — Semantic Compression and Token Dictionary** (Stable)
src: TTN-RFC-0004-Semantic-Compression.md

Rich semantic events compress to ultra-low-bandwidth tokens for constrained
transports: core tokens P (presence), S? (status request), OK, ERR, SOS; sensor
tokens T:x / H:x / B:x. Goals: minimize airtime, preserve intent and priority, allow
**deterministic expansion off-mesh**, avoid ambiguity. Tokens MUST be context-free;
gateways MUST expand them into full semantic events; emergency preempts all traffic.
(This database is that principle applied to the RFC corpus: record = token, `src:`
file = expansion.)

---

@LAT20LON5 | created:1776124800 | updated:1776124800 | relates:depends_on@LAT20LON1,depends_on@LAT20LON2
[ew]
conf:210
rev:0
sal:30
touched:1776124800
[/ew]

**TTN-RFC-0005 — Trust, Reputation, and Social Gravity** (Stable)
src: TTN-RFC-0005-Trust-and-Reputation.md

Trust is local, subjective, non-global. Signals: seen frequency, edge corroboration,
signature validity, behavior history. Reputation gravity: nodes with more trusted
edges propagate further. Moderation edges: trusted_by, muted_by, blocked_by,
rehabilitated_by.

---

@LAT20LON6 | created:1776297600 | updated:1776297600 | relates:depends_on@LAT20LON1,depends_on@LAT20LON4
[ew]
conf:210
rev:0
sal:30
touched:1776297600
[/ew]

**TTN-RFC-0006 — Minimal LoRa Packet Framing** (Stable; unexercised — LoRa gated to Phase 4)
src: TTN-RFC-0006-LoRa-Packet-Framing.md

Transport-only framing for non-Meshtastic LoRa point-to-point/star: `SOF 0xA5 | VER
0x01 | FLAGS (bit0 ACK_REQUIRED, bit1 ACK_FRAME) | SRC u16 BE | DST u16 BE (0xFFFF
broadcast) | TYPE (01 TEXT, 02 TLV, 03 PING, 04 PONG) | SEQ u8 | LEN | payload ≤240 |
CRC16/CCITT-FALSE over VER..payload | EOF 0x5A`. ACK: PONG frame, matching SEQ, ≤2
retries with backoff. Semantic interpretation happens in the TTN bridge, which maps
SRC/DST to `node:<id>` entities.

---

@LAT20LON7 | created:1782086400 | updated:1782086400 | relates:depends_on@LAT20LON1
[ew]
conf:240
rev:0
sal:190
touched:1782086400
[/ew]

**TTN-RFC-0007 — Reliable Delivery** (Implemented ✅ on-device 2026-06-22)
src: TTN-RFC-0007-Reliable-Delivery.md

Two signals, never conflated: the ESP-NOW TX callback paces bursts but proves
nothing; only an end-to-end `ACK` toot (type 5; payload ack_src u32 + ack_seq u32 +
ack_chunk u8 + status u8) confirms delivery, and only for `FLAG_WANT_ACK` toots after
HMAC accept. Retransmission runs from `loop()` (never a callback): RTO0 150 ms one
hop / 500 ms via bridge, ×2 backoff, N = 4 attempts, then declared undelivered —
failure reported, never hidden. Retransmits reuse the original (src, seq, chunk).
**The re-ACK rule (§5, the single most important point):** a dedup-dropped `want_ack`
toot MUST be re-ACKed without re-processing the body — gate it in the radio recv
callback beside dedup, never in shared `handleToot`. Chunking: body > 208 B splits
into chunk_idx/chunk_total sharing one (src, seq); per-chunk ACK with
REASSEMBLY_PENDING; MAX_REASSEMBLIES 2, TTL 5 s. Never chunk the TTDB stream — it is
offset-addressed and idempotent by design; loss there is repaired by re-request.

---

@LAT20LON8 | created:1782086400 | updated:1782086400 | relates:depends_on@LAT20LON7,depends_on@LAT10LON1
[ew]
conf:240
rev:0
sal:160
touched:1782086400
[/ew]

**TTN-RFC-0008 — Fleet Time-Sync** (Implemented ✅ on-device 2026-06-22)
src: TTN-RFC-0008-Time-Sync.md

No RTC, no NTP: wall clock is `nowEpochMs() = millis() + gClockOffsetMs`. Types:
TIME_SYNC (9, broadcast want_ack, sync_id u32 + epoch_ms u64), TIME_REQ (10) /
TIME_RESP (11) probes. Precision rule: sample `millis()` in the recv callback and
compute the offset there; defer the TTDB flash append to `loop()`. **Exactly-once is
gated on monotonic `sync_id`, never transport dedup** — the bridge self-adopts over
the un-deduped USB link, and the dedup ring can evict. On adoption a node appends a
`**SYNC**` record in its `lat 99` lane (lon = count of existing lane records) and
re-indexes; the laptop appends the same event to its master TTDB, so "all three carry
the record" is literally checkable. Skew verification is NTP-lite: K = 5 probes, keep
min-RTT sample, skew = node_epoch − (t0 + rtt/2), pass |skew| ≤ 50 ms — measured,
not assumed. Small negative skew (one-way delivery delay) is expected and benign.

---

@LAT20LON9 | created:1782259200 | updated:1782259200 | relates:depends_on@LAT20LON7,depends_on@LAT20LON8,depends_on@LAT10LON7
[ew]
conf:240
rev:1
sal:160
touched:1782259200
[/ew]

**TTN-RFC-0009 — TTDB Push-Back (Belief Distribution)** (Implemented ✅ on-device 2026-06-24)
src: TTN-RFC-0009-TTDB-Push-Back.md

The propagation half of the Dream Cycle: `TTDB_PUT` (type 12) writes an
offset-addressed byte stream to a node — 22 B header (target_node_id, belief_id,
total_len, crc32 zlib/IEEE **in every slice**, offset, len) + ≤ 186 B data;
stop-and-wait want_ack in offset order. Receiver is idempotent: already-adopted →
re-ACK; offset < next → re-ACK, no rewrite; gap → drop WITHOUT ACK (forces
retransmit). CRC-verified completion → adopt exactly-once by monotonic `belief_id`
(independent of dedup, like sync_id) → append `**BELIEF-ADOPTED**` attestation in the
live TTDB's `lat 98` lane. The belief lands in a separate `/belief.md` — a push can
never destroy the node's self-authored log. The belief carries a `**DIRECTIVE**`
(sense_interval_ms, floored 100 ms) the node acts on and attests
(`applied:interval_ms`) — proof the belief changed behavior, not just storage.
Readback (`TTDB_REQ_BELIEF`) lets the companion verify the stored object
byte-for-byte, not just trust the CRC.

---

@LAT20LON10 | created:1782432000 | updated:1789344000 | relates:depends_on@LAT20LON8
[ew]
conf:240
rev:2
sal:170
touched:1789344000
[/ew]

**TTN-RFC-0010 — Fleet Pulse (Band Time-Base)** (Implemented ✅ end-to-end 2026-06-26 → 07-06)
src: TTN-RFC-0010-Fleet-Pulse.md

Share the tempo, glance at the conductor: the beat is computed, never received. Each
node keeps `gPulseOffsetMs` (independent of the laptop wall clock — the band survives
without the laptop) and derives beat_count/phase from the chart: downbeat_epoch u64,
beat_period_ms u16, meter_beats u8, era + conductor_id, and (v2) scene_id u16 — the
band's place in a multi-part song, on the chart so it survives conductor handoff; only
the conductor authors a scene, and a v1 28-byte payload still reads as scene 0.
`PULSE` (type 13, 30 B, broadcast, deliberately NOT want_ack — reliability is
repetition) is the only traffic, paced to measured drift (~1–2/min), zero per-beat
frames; a joiner gets an event-driven extra beacon on HELLO. Election: first-up conducts and keeps conducting;
a joiner falls into sync and never coups; id is only a tie-break, via the adoption
order (higher era, then lower conductor_id); conductor loss → timeout 4× resync
period, successor increments era and keeps the same grid so the beat never lurches.
±50 ms is swing (feel), not error. Parts/instruments split re-voices the band per
node; adoption may run in the recv callback (no flash write) but tones/LEDs are
played from `loop()`.

---

@LAT20LON11 | created:1783814400 | updated:1783814400 | relates:depends_on@LAT10LON1,depends_on@LAT10LON5,depends_on@LAT10LON6,depends_on@LAT10LON7,depends_on@LAT20LON8,propagated_by@LAT20LON9
[ew]
conf:160
rev:0
sal:190
touched:1783814400
[/ew]

**TTN-RFC-0011 — Semantic Positioning** (Experimental — under on-device validation; the formal half of the primary hypothesis — SP0 evidence live, hypothesis unconfirmed)
src: TTN-RFC-0011-Semantic-Positioning.md

Position is *recoverable from* the graph, not merely *assigned* to it: the
Semantic Positioning Hypothesis (SPH) says umwelt overlap `Ω(i,j)` is a monotone
decreasing function of physical distance for nodes with commensurable
Funktionskreise. `Ω` is a confidence-weighted Jaccard coefficient over shared
`@PERCEPT` records, weighted by TBEW `conf`/`sal` (so positional precision is
bounded by percept confidence — the method is honest about `sigma`). Positioning
is manifold recovery: convert `Ω` to a dissimilarity matrix and embed in 2-D by
MDS or fixed-point spring relaxation — the embedding **is** the map; it yields
*shape* for free (gauge-free up to rotation/translation/reflection), and one
anchor pins it to `@LATxLONy`, two (or one + a bearing) resolve the flip.
Embedding runs in the Dream Cycle Projection phase (TTDB-RFC-0007); outputs are
`@BELIEF:PROXIMITY`/`@BELIEF:POSITION` records propagated by Push-Back
(TTN-RFC-0009). Two normative failure modes: **spacetime entanglement** (§8.1 —
`before`/`after` pairs are temporal, so `Ω` measures 4-D proximity; MUST temporally
gate on `Δt` ≥ fleet skew or declare spacetime coords — the blocking open problem)
and **modal incommensurability** (§8.2 — nodes MUST declare their Funktionskreis;
disjoint-modality pairs are *unconstrained*, never *distant*). Falsifiable at zero
cost: rank-correlate `Ω` against LoRa RSSI over the V4-A/B/C spine — the
divergences are the finding. Engineering companion: `ttn-semantic-positioning.md`;
SP0 reference impl: `firmware/libraries/LinkPercept` (@LAT97 RSSI-histogram
records). Reconciled from a provisional `0009` draft (0009/0010 taken).

---

@LAT30LON1 | created:1777334400 | updated:1777334400 | relates:depends_on@LAT10LON1,depends_on@LAT10LON2,depends_on@LAT10LON3,depends_on@LAT10LON5
[ew]
conf:140
rev:0
sal:50
touched:1777334400
[/ew]

**TTCP-RFC-0001 — Record Rendering** (Draft)
src: TTCP-RFC-0001-Record-Rendering.md

A TTCP renderer fetches the TTDB no-store UTF-8, detects Markdown vs LaTeX, and
parses three ordered zones (mmpdb, cursor, records). Headers accept float coords,
long (`@LAT45.5LON-120.3`) or short (`@45.5x-120.3`) form, plus `type: record|scene`.
Latitude −90 marks special records (`ttdb-special`: tour_sound,
discovery_tour_off) — never navigable. Bodies render through a minimum Markdown
pipeline; `ttdb-record` blocks configure per-record audio and are stripped from
display. Lead media is extracted above the text (split layout on wide viewports).
`[ew]` fields MUST display (EPS bar) between title and body; `relates:` edges render
as a "Related records" section, unresolvable targets grayed out.

---

@LAT30LON2 | created:1777334400 | updated:1795737600 | relates:depends_on@LAT30LON1,depends_on@LAT10LON2,depends_on@LAT10LON3
[ew]
conf:140
rev:1
sal:50
touched:1795737600
[/ew]

**TTCP-RFC-0002 — Globe Visualization and Navigation** (Draft, 1.1)
src: TTCP-RFC-0002-Globe-and-Navigation.md

Records project onto a unit sphere (standard spherical→Cartesian); zoom [0.7, 350],
front-face culling with muted back-face hints. Node states: undiscovered (gray, no
label), discovered (deterministic HSL color from ID hash), selected (the eyeball:
sclera/iris/pupil/shine, iris looking inward). Edges touching the selection render
bright. Interaction: drag rotates (momentum, invert-Y option), pinch/scroll zooms,
tap selects (≥16 px pointer / 28 px touch), reduced-motion honored. Discovery
persists per-database in local storage; search covers discovered records only.
Guided tour auto-advances ~12 s/record with slow mode. Scene records (`ttdb-scene`)
define a directed transition graph (hold_ms, duration, travel, direction; slide/
bloom/twist styles) whose playback suppresses tour and record audio. Side globes
represent other databases; tapping one switches with an animated transition. 1.1:
TTG-RFC-0007 adds `step:` lines to `ttdb-scene` for a renderer that is also a TTG
runtime, acts in line order, which answers open question 2 for steps; edge scenes
unchanged.

---

@LAT30LON3 | created:1777334400 | updated:1777334400 | relates:depends_on@LAT30LON1,depends_on@LAT30LON2
[ew]
conf:140
rev:0
sal:50
touched:1777334400
[/ew]

**TTCP-RFC-0003 — Link System and Addressability** (Draft)
src: TTCP-RFC-0003-Link-System-and-Addressability.md

Every record is addressable: `toot://<db_alias>/<record_token>` where the token is
the lowercased coordinate (`lat45.5lon-120.3`). Four accepted link forms: toot URI
(preferred), legacy `@LAT…LON… [alias]`, path form `/lat…lon…?ttdb=alias`, and full
viewer URL (`?toot=&ttdb=`; `record`/`db` are synonyms). Alias resolution: exact path
→ basename → case-insensitive prefix; unresolvable links render non-interactive,
never as live anchors. Selection updates the URL via replaceState; on load, URL
params override the cursor block. Search: case-insensitive substring over discovered
records' title+header+body, ≤ 150 ms debounce, tour pauses while the input is
focused.

---

@LAT40LON1 | created:1776470400 | updated:1776470400 | relates:depends_on@LAT10LON1,depends_on@LAT10LON2,depends_on@LAT10LON3
[ew]
conf:210
rev:0
sal:140
touched:1776470400
[/ew]

**A32-RFC-0001 — Agent 32 Architecture Overview** (Stable)
src: A32-RFC-0001-Architecture.md

An A32 device reasons and acts fully offline: no cloud, no neural inference. The
TTDB *is* the model — firmware is a generic interpreter given purpose by the file;
knowledge stays human-readable Markdown, auditable in a text editor. Three layers:
TTDB (parse/query), Agent (sense-reason-act), Hardware (GPIO/I2C/SPI/comms
abstraction). Target ESP32-S3, 8 MB flash, PSRAM recommended; LittleFS support is
mandatory, SD optional (> 512 KB files). The umwelt is device identity: identical
hardware + different TTDB = different behavior, by design. Known gap:
store-and-forward buffering (TTN-RFC-0003 item) is undefined in A32.

---

@LAT40LON2 | created:1776643200 | updated:1776643200 | relates:depends_on@LAT40LON1,depends_on@LAT10LON1,depends_on@LAT10LON2,amended_by@LAT40LON5
[ew]
conf:210
rev:0
sal:150
touched:1776643200
[/ew]

**A32-RFC-0002 — TTDB Storage and Parsing on ESP32** (Stable)
src: A32-RFC-0002-TTDB-Storage.md

Never load the TTDB whole. Two-pass streaming: at boot, index every record header
into a flat 12-byte struct (int16 lat, int16 lon, u32 file_offset, u32 created, u32
updated), PSRAM if available; at runtime, seek to the offset and read to the next
`---`. The mmpdb block gets a purpose-built minimal YAML-subset parser (strings,
ints, bools, one nesting level, string lists) — never a full YAML library. Cursor
state lives in RAM; runtime movement doesn't write back unless requested. Librarian
primitive queries map string keys to handler functions, replies bounded by
max_reply_chars. Budget: ~3 KB overhead + 12 B/record index.

---

@LAT40LON3 | created:1776816000 | updated:1776816000 | relates:depends_on@LAT40LON1,depends_on@LAT40LON2,depends_on@LAT10LON3
[ew]
conf:210
rev:0
sal:130
touched:1776816000
[/ew]

**A32-RFC-0003 — Agent Loop and Hardware Abstraction** (Stable)
src: A32-RFC-0003-Agent-Loop.md

SENSE → REASON → ACT → WAIT (default 1000 ms, configurable). Sensors register with a
read fn + TTDB coordinate mapping + range; each cycle produces a fixed-size
StateSnapshot. Reasoning is deterministic graph traversal: quantize readings via
coord_increment, match the nearest indexed node (within threshold, else hold
position), then act on the node's edges — `triggers` (actuate), `navigates_to`
(move cursor), `inhibits`, `requires` (gate), `logs`. Actions drain through a
priority queue; conflicts resolve to highest priority. Observation logs are an
append-only side channel carrying db_id + umwelt_id provenance (TTN-RFC-0001 §5);
the TTDB itself is not modified at runtime. MUST feed the watchdog (`yield()` in
long scans); FreeRTOS dual-core split optional.

---

@LAT40LON4 | created:1776988800 | updated:1776988800 | relates:depends_on@LAT40LON1
[ew]
conf:210
rev:0
sal:40
touched:1776988800
[/ew]

**A32-RFC-0004 — Claude Code Project Setup** (Stable; build tooling superseded in robot_team — see @LAT98LON0)
src: A32-RFC-0004-Claude-Code-Setup.md

Reference project scaffolding: concise CLAUDE.md onboarding the agent into embedded
constraints (stream the TTDB, feed the watchdog, LittleFS not SPIFFS, int16 coords,
char[] over String), `data/ttdb.md`, `lib/TTDB` + `lib/Agent32`, PlatformIO configs
for ESP32-S3 and WROOM, and a `native` env with mock sensors for desktop testing.
Firmware and TTDB are versioned independently — either updates without the other.

---

@LAT40LON5 | created:1776902400 | updated:1776902400 | relates:amends@LAT40LON2,implements@LAT10LON5
[ew]
conf:210
rev:0
sal:80
touched:1776902400
[/ew]

**A32-RFC-0002 Amendment A — TBEW Parser Extension** (Stable)
src: A32-RFC-0002-Amendment-A-TBEW.md

The C++ side of TTDB-RFC-0005: insert EW_OPEN / EW_FIELD / EW_CLOSE states between
COORD_READ and BODY in the line parser (`[ew]` anywhere else is body text).
`TootBitEW` struct carries conf/rev/sal/touched with an integer `eps()`;
`parseEWField` splits on the colon and clamps ranges. The writer omits an all-default
block to keep fresh entries clean; `rev` never increments on [ew]-only changes.
Malformed blocks are warnings — clamp, default, or skip the entry; never crash an
embedded parser. Note: its examples use a simplified un-piped header (Form A); the
robot_team fleet uses the full piped TTDB-RFC-0001 header instead (see @LAT98LON3).

---

@LAT50LON1 | created:1781568000 | updated:1781568000 | relates:derived_from@LAT10LON7,derived_from@LAT10LON8
[ew]
conf:120
rev:0
sal:60
touched:1781568000
[/ew]

**ARC-RFC-0001 — Dynamics Solver Architecture** (Proposed)
src: ARC-RFC-0001-Dynamics-Solver-Architecture.md

An additive, recognition-gated, abortable solver layer over the general explorer —
the disciplined form of per-instance solving that the 0.08 detectors got wrong. The
`Dynamic` protocol: `recognize` (0..1 structural fingerprint, precision-first),
`next_action` (re-derive from THIS frame every call, never a precomputed route,
returning an action + an `expect` predicate for the next frame). Dispatch requires
top confidence ≥ RECOG_HI with a uniqueness margin, else the explorer keeps control.
The supervisor keeps the explorer floor warm every frame (observe/propose/commit
split) and aborts to it after ABORT_K expectation failures, latching off for the
level. Guarantee: with an empty library the SupervisedAgent measures byte-identical
to the goal agent — no regression by construction. Each solved game ≈ +0.04 mean
score; de-risk tests (confusion matrix, within-dynamic generalization, abort safety,
composite) gate every addition.

---

@LAT60LON1 | created:1789257600 | updated:1798329600 | relates:depends_on@LAT10LON1,depends_on@LAT30LON1
[ew]
conf:210
rev:22
sal:90
touched:1798329600
[/ew]

**TTG-RFC-0001 — Grammar in the Store** (Stable, 1.25)
src: TTG-RFC-0001-Grammar-in-the-Store.md

A language's grammar is data in the same TTDB as the corpus it reads: `ttdb-grammar`
blocks of nine kinds (lexicon, morphology, seed, vectors, questions, responses,
numbers, rules, constructions) and a `ttdb-sphere` block of lanes and roles. The runtime contract:
the interpreter holds no natural-language word, reply phrase or tuning number —
delete the grammar records and it sees only word order and has no words of its own;
a test greps the runtime for every word the grammar lists. A second language is more
records tagged `lang:`; each sentence picks the grammar that recognises most of its
words, and later languages borrow the numbers, rules and vector algebra. §10 is the
embedding surface: the engine/page divide, the boot gate, and the calls a host makes.
1.1 adds `asked_holds` to the reply keys the runtime emits; 1.2 the three frame numbers; 1.3 `past_form`, `past_ending` and `changed_tense`; 1.4 `modifier`, `privative` and
`modifier_max_words`. 1.5 the parameters table (§11.6), `question_order` and
`plural_verb_ending`. 1.6 the ninth kind, `constructions` (TTG-RFC-0006), never borrowed,
with `construction_max_words` and `read_by`. 1.7 `read_by_is_a`; 1.8 `construction_contested`; 1.9 `pro_verb`,
`pro_verb_object` and `vectors_head`. 1.10 `stem_restore`: the stem endings no lemma ends
bare on (*shoved* is *shove*). 1.11 `trajectory_crossing`, `trajectory_alternation`, the
`episode` unit, `trajectory_min_episodes` and `trajectory_hold`. 1.12 `label_carried`, for a
bounded store only (TTG-RFC-0003 §2.1). 1.13: the tenth kind, `acts`, a language's words
bound to actuators (TTG-RFC-0007), never borrowed, with its reply keys, three scene
numbers and `run_lane`. 1.14: `scene_reject_<cause>` among the reply keys.
1.15 `outcome_<key>`; 1.16 the consent and
end-of-run keys; 1.17 `tell_already`, `scene_end_already` and `drift_grounds`; 1.18
`noted_loose`, `read_loosely`, `ingested_loose` and `loose_min_words` (TTG-RFC-0005 1.8).
1.19 the eleventh kind, `forms` (TTG-RFC-0008), never borrowed, and `compose_max_sentences`.
1.20 `modifier_denied` and `noted_narrowed` (TTG-RFC-0005 1.9).
1.21 `label_composed` and `label_composed_inferred` (TTG-RFC-0008 0.7).
1.22 `composed_more` and the unit `ground` (TTG-RFC-0008 0.9).
1.23 the question words `rest`, with `ask_rest`, `describe_rest` and `describe_rest_none`.
1.24 `rest` may name prepositions that stand for the `about` word (Spanish *de*).
1.25 `list_more`.

---

@LAT60LON2 | created:1789257600 | updated:1795564800 | relates:depends_on@LAT60LON1,depends_on@LAT10LON1,depends_on@LAT10LON3,depends_on@LAT10LON4,depends_on@LAT10LON5,depends_on@LAT10LON6
[ew]
conf:210
rev:7
sal:80
touched:1795564800
[/ew]

**TTG-RFC-0002 — Semantic Percepts, Episodes and Terms** (Stable, 1.7)
src: TTG-RFC-0002-Semantic-Percepts.md

A sentence becomes percepts: `percept: n | subject | vector | object or - | polarity |
quantifier`, with polarity `+`, `-`, or held `?` / `?-`, and an optional seventh column
naming one reading of two. Episodes on the episode lane hold the owner's words —
`said:`, `shape:`, `percept:`, `holds:`, `gap:` and `tense:` lines — written once and never modified; a block of
the same tag anywhere else is checked, never believed. THING and VECTOR terms are
records placed on the grammar sphere beside the terms that introduced them.
Malformed percept lines are skipped, counted and reported; write-back is byte-stable.
Stated divergence from TTDB-RFC-0006: the pair is subject→object, not before→after.
Collisions use TTDB-RFC-0004's `southeast_step` (1.1; 1.0 had stepped latitude down;
the reference runtime conforms since 1.2). 1.3: a `holds:` line links a stance percept
to the held percepts it takes, by ordinal; malformed ones are skipped and counted. 1.4: a
`gap:` line marks the percepts the grammar read at a gap, and a vector's record shows its
`frames:`. 1.5: a `tense:` line marks the percepts said in the past. 1.6: the modifiers open question
narrowed. 1.7: a clause a `subord` word opens ends at its last comma before a clause (*When
Pixel slept, the dog barked*).

---

@LAT60LON3 | created:1789257600 | updated:1798329600 | relates:depends_on@LAT60LON1,depends_on@LAT60LON2,depends_on@LAT10LON2,depends_on@LAT10LON5,depends_on@LAT10LON7
[ew]
conf:210
rev:23
sal:80
touched:1798329600
[/ew]

**TTG-RFC-0003 — Beliefs, Vector Reasoning and Grounded Response** (Stable, 1.23)
src: TTG-RFC-0003-Beliefs-Reasoning-Response.md

Beliefs are derived from episodes, never written by hand: per triple, episodes (not
sentences) vote, the rule of succession over the store's priors gives conf, and a
belief is decided above `belief_conf_threshold`; held sayings and mentions count for
neither side. Reasoning walks the vector algebra (transitive, symmetric, inverse,
inheritance with decay), Datalog-style rules derived to a fixpoint in memory, and
specificity — the nearest ancestor overrides. Intent comes from the input's shape. A
reply is a verdict, then grounds of one kind each — said (quoted), inferred (the
chain), contested (both sayings), superseded — never printed alike; what was held is
a note, never a ground. 1.1: a question after a stance (*What do I doubt?*) names what
the stance holds, as a note (`asked_holds`). 1.2: the frame numbers' reference values. 1.3: a saying changed by a later present one is
not counted, and the reply names the change (`changed_tense`). 1.4: `modifier_max_words`. 1.5: questions with the verb before its subject, under
`question_order: verb_subject`. 1.6: a place question asks along the verb's phrasal vectors. 1.7: questions a construction
reads (TTG-RFC-0006 §7). 1.8: a question about the verb, answered by the vectors relating
subject and thing. 1.9: with no thing, everything the subject does. 1.10: and what it
inherits. 1.11: a preposition before the wh-word moved to the statement's end. 1.12: and with the
copula, a stranded preposition before the place vector (*Where is Pixel from?*). 1.13: no
subject behind its verb after a preposition; rules linking one motion (`go_off`, `salir_de`
=> `leave`). 1.14: the predicate's noun before the subject (*¿De qué es parte la rueda?*).
1.15: the shape of the sayings — a yes/no answer notes one crossing or an alternation in a
triple's per-episode signs, never changing the verdict; Appendix A, trajectories (after Haylett
and Takens). 1.16: §2.1, the bounded-store profile, from the robot_team fleet — evict the oldest
episodes after folding their sums into a carried tally committed with its horizon; recompute
over retained plus carried; a fully folded belief is grounded as `carried`, never as
said. 1.17: the `act` intent, the *done* kind, and a reply's `key` (TTG-RFC-0007).
1.18: a describe reply may word a ground as a new, marked sentence (TTG-RFC-0008), and
should show contested beliefs that point at the thing as well as those about it.
1.19: the reference runtime shows them in every describe reply, composed or not.
1.20: a limit on the reply's lists counts only what is settled, and drops no contested belief.
1.21: *Tell me more about…* gives all that a describe reply's limits left out, and only that.
1.22: and *Cuéntame más de…*, by a preposition the grammar names.
1.23: a list `answer_max_items` cuts says how many grounds it left out (`list_more`).

---

@LAT60LON4 | created:1789344000 | updated:1795651200 | relates:depends_on@LAT60LON3,depends_on@LAT20LON10,depends_on@LAT10LON7,depends_on@LAT20LON7,depends_on@LAT20LON8,depends_on@LAT20LON9,depends_on@LAT10LON4
[ew]
conf:210
rev:3
sal:100
touched:1795651200
[/ew]

**TTG-RFC-0004 — Time: the Order of Sayings, Supersession, a Fleet's Shared Clock** (Stable §2–3, 1.3; §4 Draft, implemented by robot_team)
src: TTG-RFC-0004-Time-and-the-Fleet.md

Order is position, not a clock: a saying is later when its episode sits later on the
lane, then by sentence number, and `at:` is never compared. Along an `exclusive`
vector a subject holds one object at a time: a later saying, or a rule's conclusion,
retires an earlier one unless both lie on one chain, and the retired fact is kept in
memory as a `superseded` ground beside what retired it, never written. Consolidation
stays atemporal — a polarity flip is still contested, unless the owner's own tense says it
changed (1.1, §3.7: a past saying a later present one contradicts is kept, quoted and
uncounted). §4: a fleet of hearing agents orders sayings on the TTN-RFC-0010 pulse, stamps
carry drift bounds and their chart frame, a vector clock (`follows`) decides what clocks cannot,
overlapping bounds are contested, and a ten-minute bar gives every agent the same view without
coordinating; a split grammar is detected per bar. 1.2: §4 implemented on the robot_team
fleet's six boards, §4.8 items 1–5 passing (§4.9, the report), with its departures written back: frames,
`(agent, seq)` clocks, unbounded episodes in no bar view, the grammar hash beside the chart
rather than in `scene_id`, and the observer kept in the percept. 1.3: the robot_team
fleet names the observer on all six boards, reading old lines in the new form by their
record's author (§4.7, changing a percept's form); one observer so far.

---

@LAT60LON5 | created:1789948800 | updated:1798329600 | relates:depends_on@LAT60LON1,depends_on@LAT60LON2,depends_on@LAT60LON3,depends_on@LAT10LON1,depends_on@LAT10LON4
[ew]
conf:210
rev:9
sal:70
touched:1798329600
[/ew]

**TTG-RFC-0005 — Shapes, Lists, Mentions and Amendments** (Stable, 1.9)
src: TTG-RFC-0005-Shapes-and-Amendments.md

A clause is any alternating run of nounish and verbish segments, each verb relating
its neighbours: `N1 V1 N2 V2 N3` is two percepts. Relative and stance clauses open
inside the chain and close at the next verb. What is said without being asserted is
held — an *or*, a stance verb's clause, a reported clause, and both readings of a
sentence the grammar reads two ways, named `a` / `b` so the owner can choose. A
one-segment sentence is a mention. The shape (`[things] {vectors}`) is written beside
each sentence and overrules the parser when typed; a correction to a said sentence is
an amendment beside its episode, never in it. A re-reading reports what a grammar or
corpus change reads differently and writes nothing until the owner takes it.
1.1: a held clause a stance takes is linked to its stance percept by a `holds:` line —
five holder rules, ordinals, malformed lines — carried by amendments and compared by
re-readings, so a question after the stance can name what it holds. 1.2: what a verb takes
is counted in episodes, the grammar's guesses at a gap marked (`gap:`) and weighed apart
from the owner's words, with optional preemption. 1.3: a hedge holds its clause, and a
`tense:` line marks the past. 1.4: with `modifier: subclass`, a modified phrase is a
subclass of its head (`black_cat is_a cat`); off by default. 1.5: a question whose verb is
in the speaker's own form already has its subject. 1.6: a re-reading reports construction
traffic, each construction's sentences under today's grammar. 1.7: a re-reading names
the scenes whose grammar pin it has left behind (TTG-RFC-0007 §8.2).
1.8: *almost* and its kin hold their clause, and a belief that rests only on sentences
with words no percept holds is loose, and said to be so wherever a reply rests on it.
1.9: with `modifier_denied: hold`, a denial of a phrase that lost a modifier is held (*I don't
like bad dogs* does not deny liking dogs), unless it names one particular thing.

---

@LAT60LON6 | created:1795478400 | updated:1795564800 | relates:depends_on@LAT60LON1,depends_on@LAT60LON3,depends_on@LAT60LON5
[ew]
conf:140
rev:17
sal:60
touched:1795564800
[/ew]

**TTG-RFC-0006 — Constructions: Shapes That Carry Meaning** (Draft, 0.17)
src: TTG-RFC-0006-Constructions.md

A pattern can mean what none of its words do. A `constructions` grammar record pairs a
shape, written in the owner's segment marks (`[X] {V} [Y] off [Z]`), with atoms written
as a rule's are (`V X Y, go_off Y Z | caused motion`). A clause the shape covers
exactly is read by it instead of the chain: nounish names bind phrase heads, verbish
names the verb, other words match themselves; the most specific shape wins, ties to the
first written; the verb's denial, tense and hold carry to every atom; a clause the
owner marked is never read by one. The reply names it (`read_by`); a new construction
shows up as re-readings, never as silent rewrites. Each language declares its own and
borrows none. Unsafe, over-long (`construction_max_words`) or protected lines are
rejected and reported, as rules are. Place questions also ask along the verb's phrasal
vectors, so *Where did the napkin go?* reaches `go_off`. 0.2: constructions inherit — a
child names its parent (`| is_a caused motion`), says what its ancestors say, overrides an
inherited atom on the same vector and things (a `not_` atom denies), and is tried before
them. 0.3: several parents, one `is_a` part each; what they say alike is said once, and
what they dispute is held unless the child says it. 0.4: abstract constructions, with an
empty shape, never matched, only inherited from. 0.5: a verbish name tied to its verbs by
lemma (`{V=knock}`), so a one-verb child inherits `V X Y`. 0.6: a nounish name tied to its
things (`[Y=day]`), so an idiom can mean what its words don't (*I took the day off* is a
rest). 0.7: a Spanish construction — *de* read as *off* only after a tied verb that moves a
thing — and a dropped subject in the speaker's own form bound to the speaker. 0.8:
questions read by constructions — one name left as the gap, every atom answered. 0.9: a
gap at the verb, the lexicon's pro-verb in its place; inside a construction only a verb said
with its other atoms answers. 0.10: with no thing, everything the subject does; 0.11: and
what it inherits, the nearest kind's word standing. 0.12: a preposition before the
wh-word goes to the end, its thing the gap (*¿De dónde tiró Pixel el vaso?*). 0.13: part
of a clause — a stance's clause, held, and a relative, its antecedent at the gap; 0.14: a
relative inside a stance's clause; 0.15: a fronted preposition with the copula. 0.16: *from* as a motion after
the verbs that move a thing (`leave`). 0.17: phrases after a shape, mentioned. Draft:
implemented in the reference runtime; ties by meaning open.

---

@LAT60LON7 | created:1795737600 | updated:1798329600 | relates:depends_on@LAT60LON1,depends_on@LAT60LON3,depends_on@LAT60LON5,depends_on@LAT60LON6,depends_on@LAT30LON2,depends_on@LAT40LON3
[ew]
conf:90
rev:3
sal:60
touched:1798329600
[/ew]

**TTG-RFC-0007 — Acts and Scenes: Words That Do, and Sequences the Owner Can Run** (Draft, 0.9)
src: TTG-RFC-0007-Acts-and-Scenes.md

A saying is claimed; an act is done. An **actuator** is a host capability named by a
schema key (`select`, `ask`, `tell`, a device's A32 actuator name) with a side-effect
class — view, query, write, device — declared in a `ttdb-actuators` contract block, the
host's registry the authority and the higher class winning. A tenth grammar kind,
`acts`, binds a language's words to an actuator (`act: show | select`, `act: muestra |
select`), never borrowed; it is matched at a sentence's head before the chain, because
the chain reads *Show Pixel.* as a mention today. An act is never a percept: it writes
no belief and prints as *done*. A sentence with a subject is never an act; an `ask`
never tells; a mixed composer input is read as sayings only. `ttdb-scene` gains `step:`
lines (`say:`, `ask:`, `tell:`, `do:`, `each:` generators such as `contested`) in line
order, held by `hold_ms`, the reader's hand (a slideshow) or the fleet's beat, branching
on reply verdicts (`on_unknown:`) and testable (`expect:`); edge-only scenes play as
before. A scene compiles to a plan, a pure function of the store with a hash; the host
runs it and asks consent before a write or device call. Provenance at five depths: the
scene's rev, a pinned grammar hash re-reading reports against, each slide's grounds, run
records on `run_lane` ordered by the episode they followed (never a clock) with drift
between runs, and cross-store targets with their `db_id`. Foreign scenes play view and
query only unless trusted (TTN-RFC-0005). 0.2: implemented in the reference runtime;
refs matched before determiners, the speaker after an act who it is for, act replies'
`calls` and `done`, a stale pin shown as read now since the pinned plan cannot be
recomputed, `run_title`; merged scenes not yet told apart. 0.3: a rejection's cause,
`unsafe`'s three told apart, said by `scene_reject_<cause>`.
0.4: a step's `caption`, and outcomes
said by `outcome_<key>`. 0.5: a hand pauses a run, and the plan's steps stay in view. 0.6:
consent asked about the words a write would add, and the card at a run's end. 0.7: a
`tell` of what is already said writes nothing, and drift of grounds alone is said as such.
0.8, 0.9: the card, the consent question and the host's notes in the scene's language.

---

@LAT60LON8 | created:1798329600 | updated:1798329600 | relates:depends_on@LAT60LON1,depends_on@LAT60LON2,depends_on@LAT60LON3,depends_on@LAT60LON4,depends_on@LAT60LON5
[ew]
conf:90
rev:7
sal:60
touched:1798329600
[/ew]

**TTG-RFC-0008 — Composition: Saying What Follows, in the Owner's Words** (Draft, 0.11)
src: TTG-RFC-0008-Composition.md

A ground worded as a new sentence, with no language model. It adds a wording, not a ground;
never says more than was said; and is never an input. An eleventh grammar kind, `forms`,
holds the way back: irregular forms, articles, and a `frame` per vector and polarity; it is
never borrowed. Four steps: **plan** (what the owner said of a thing, class first; what points
at it; what follows), **realise** from the frames, **read back** through the store's own reader,
keeping only a sentence that says exactly the planned fact, and **print** it marked as composed
with the quotes beneath. A fact is composed only if every link has a clean saying: not past,
partial, held or joined, no word its percepts dropped, in the language being composed. Read-back
guards meaning, not grammar. Contested beliefs are shown with both sayings, never composed.
0.5: the first stage (the record, planning, wording, read-back, tests) is in the reference
runtime.
0.6: the owner's judging: 77 of 77 sentences grammatical, though five of ten planted errors were
missed, and the composed reply preferred in 10 of 10. Natural sentences seldom compose.
0.7: *Tell me about…* replies are composed in the reference runtime, each kind under its mark with
the quotes beneath; what cannot be worded keeps its old form, and facts past the limit are left out.
0.8: contested beliefs about a thing are shown whether or not a store composes.
0.9: a composed reply says how many facts were left out past the limit (`composed_more`).
0.10: the facts past the limit can be asked for (*Tell me more about…*, `ask_rest`).
0.11: a composed reply counts what its quoted lists left out apart from what it could have said.

---

@LAT98LON0 | created:1783468800 | updated:1785542400 | relates:contradicts@LAT40LON4,refines@LAT40LON1

**BELIEF — Build system: the A32 RFCs say PlatformIO; robot_team uses arduino-cli.**

A deliberate project decision recorded in CLAUDE.md/companion.md, overriding the A32
RFC default. Sketches live at `firmware/<node>/<node>.ino` with shared libraries
supplied via `--libraries firmware/libraries`; on the Windows K10 machine the real
build path is `.vscode/tasks.json` (full-path arduino-cli), with PowerShell scripts
(`Upload-K10-FS.ps1`, `Upload-V4-FS.ps1`) doing the mklittlefs + esptool filesystem
uploads that arduino-cli cannot. Read A32-RFC-0004's `pio run` instructions as
historical, not operative.

---

@LAT98LON1 | created:1783468800 | updated:1783468800 | relates:supports@LAT20LON7,supports@LAT20LON8,supports@LAT20LON9

**BELIEF — Exactly-once is application-level; dedup is radio-only.**

A cross-RFC invariant, verified on-device: `(src, seq)` dedup gates only the
ESP-NOW/LoRa receive path (replay + forwarding-loop guard); the trusted USB-CDC link
is deliberately un-deduped so the laptop can retry. Consequently every
exactly-once guarantee rides its own monotonic application id — `sync_id`
(TTN-RFC-0008), `belief_id` (TTN-RFC-0009) — which survives both dedup-ring eviction
and the bridge's self-adoption over serial. The re-ACK rule (TTN-RFC-0007 §5) is the
companion piece that lets retransmission and dedup coexist.

---

@LAT98LON2 | created:1783468800 | updated:1783468800 | relates:refines@LAT20LON4,refines@LAT20LON6

**BELIEF — The wire reality is binary HMAC-signed toot frames, not TTN tokens or the LoRa framing.**

The fleet's actual transport is the toot frame (typed binary messages, HELLO through
PULSE = 13, every one HMAC-signed with the shared `RobotTeamConfig.h` /
`companion.py` NETWORK_KEY; native tests pin the SHA-256/HMAC vectors so firmware
and laptop authenticate identically). TTN-RFC-0004's text token dictionary and
TTN-RFC-0006's LoRa frame layout are unexercised: LoRa remains gated (`USE_LORA 0`)
until PLAN.md Phase 4, and when it arrives it will carry toot frames. Both RFCs
stand as design references, not descriptions of current traffic.

---

@LAT98LON3 | created:1783468800 | updated:1783468800 | relates:contradicts@LAT40LON5,supports@LAT10LON1

**BELIEF — Fleet TTDBs use the full piped header, not Amendment A's simplified Form A.**

A32-RFC-0002 Amendment A illustrates a simplified record header (`@LATxLONy slug`,
no pipes). Every robot_team TTDB on flash (K10, V4s, T-Deck, master copies) uses the
full TTDB-RFC-0001 pipe-delimited form
(`@LATxLONy | created:<s> | updated:<s> | relates:<edges>`), and the firmware's
streaming indexer and `appendRecord` depend on it. Follow TTDB-RFC-0001 §3 when
authoring or appending records; read Amendment A only for its `[ew]` parsing rules.

---

@LAT98LON4 | created:1783468800 | updated:1783468800 | relates:supports@LAT20LON7,supports@LAT20LON8,supports@LAT20LON10

**BELIEF — The defer-to-loop discipline is the fleet's load-bearing runtime rule.**

Receive callbacks do only the time-critical minimum (sample `millis()`, adopt an
offset, run dedup/re-ACK); everything heavy — flash appends, streamed multi-frame
replies, retransmission state machines, tones and LEDs — runs from `loop()`, and
multi-frame bursts are paced on the TX-complete callback or ESP-NOW drops frames.
Established in PLAN.md Phase 1b, then required by TTN-RFC-0007 §4, TTN-RFC-0008 §3,
TTN-RFC-0009 (bridge-relayed put), and TTN-RFC-0010 §4.1. Any new toot handler
should be written against this rule first.

---

@LAT98LON5 | created:1785456000 | updated:1786492800 | relates:refines@LAT20LON7,refines@LAT20LON8,refines@LAT20LON10,supports@LAT10LON9

**BELIEF (REVISED 2026-08-12) — The K10 is back on the roster. Read the fleet as V4-A/V4-B/V4-C/T-Deck/Cardputer/K10 — but read every K10 passage in the RFCs as history all the same.**

⚠ **This record said the opposite for twelve days and the belief it replaces was true when
written.** It is revised in place rather than contradicted by a second record because it is
a ROSTER, and a store that holds two rosters has none. The reasoning it carried about
*history vs roster* survives intact and is the part that was never about the K10.

The UNIHIKER K10 left the fleet on 2026-07-29 (v1 firmware, off the band roster, removed
from the T-Deck's mesh map). It rejoined on **2026-08-12** carrying its scored part
(`heroarc::kPercept`, which had been written on the day it left "so rejoining is a reflash,
not a rewrite"), `CMD_GET_INTERO`, `CMD_DUET`, a prune path, and two organs that had been on
the board unread since it arrived: an **SC7A20H accelerometer** (`@LAT95`/`@LAT93`) and an
**I2S microphone** (`@LAT94`).

Those two are the reason the return is not just a roster edit. Until now the Cardputer was
the fleet's ONLY ear and its ONLY stillness witness, and both facts were load-bearing
limitations: one microphone cannot measure a time difference of arrival (so Phase 3 TDoA was
unexercisable, not merely unexercised), and one accelerometer meant a single node deciding
alone whether anybody had held still — which is why authoring a belief was structurally
Cardputer-only.

What has NOT changed, and is still the useful half of this record:
TTN-RFC-0007/-0008/-0010 name the K10 as the node their acceptance tests ran on, and
TTN-RFC-0010 §7.1 assigns it the downbeat toot. Those passages are **correct as records of
runs that happened** and must not be rewritten — not to name the Cardputer then, and not to
re-lend them today's authority now that the board is back. A node returning does not
retroactively make a test from July a test of the firmware from August.

The sensor note also stands and is worth keeping precisely because the substitution was
never one-for-one: the K10 carries an AHT20 **ambient** thermometer, while the Cardputer's
only thermal channel is die temperature — an interoceptive signal that TTDB-RFC-0009 §5.5
forbids substituting for it. With the K10 back, the fleet has an ambient thermometer again.

⚠ One thing the K10 is NOT back on: the **mesh map** (`ttdb.md`). That globe is generated by
`companion.py fleetmap` from measured proximity, so a hand-written position for it would be
a fabricated measurement — exactly what spec 3 §1.2 calls asserting the pose and reporting
the assertion back as a result. It re-enters that map when it has been heard.

---

@LAT98LON6 | created:1786060800 | updated:1786060800 | relates:contradicts@LAT10LON4,supports@LAT10LON10

**BELIEF — The percept lanes name records by lane ORDINAL, which TTDB-RFC-0004 does not sanction. `@LAT100` is the workaround, and its budget is finite.**

TTDB-RFC-0004 §2 permits coordinates "derived from a stable hash" when location is
unavailable, and §4 requires that an id "MUST NOT change for the same record". The percept
lanes (`@LAT94`-`@LAT97`, and `@LAT90`/`@LAT92`) take neither option: `LON` is the record's
position in its lane, so emptying a lane reassigns every name in it to a different record
and every surviving citation (`derived_from@LAT97LON1`) silently resolves to the wrong
record — a live pointer to the wrong thing, worse than a dangling one. `@LAT100`
`**LANE-PRUNED**` boundaries make that legible and were verified on all five nodes
2026-08-03, so the divergence is **honest, not a defect**; the lanes must be prunable (a
capped lane means a blind node) and history must not be rewritten in silence.

What is new is that the workaround is **bounded and the bound has been reached in
practice**: `LANEGEN_MAX_LANE` is 32, `@LAT100` has no prune path of its own, and the
Cardputer stood at **28/32 on 2026-08-07** — one four-lane prune remaining, after which
`LaneGenNode.h` refuses (correctly and loudly) and the node can no longer clear its percept
lanes at all. The refusal arrives as a node that has stopped perceiving. So the ordinal
choice is not merely a spec divergence, it is a lifetime budget being spent per prune, and
TTDB-RFC-0010 §4 exists to retire it by applying the mechanism TTDB-RFC-0004 §2 already
allowed.

---

@LAT98LON7 | created:1790726400 | updated:1790726400 | relates:contradicts@LAT60LON3,supports@LAT60LON4,refines@LAT10LON10,refines@LAT20LON10

**BELIEF — TTG is stable spec and unimplemented here; the fleet's divergence from TTG-RFC-0003 §2 is bounded-store, and declared.**

The five TTG RFCs arrived in this corpus on 2026-09-30 as 1.0 Stable, implemented by
the `personal_grimoire` reference runtime. **No A32 node implements any of them**, so
their conf records spec status, not fleet status — which is what this lane is for.
Act III consolidates toward them (`ACT-III.md` Phase C).

One real divergence, stated rather than discovered later. TTG-RFC-0003 §2 requires
that a conforming implementation **MUST be able to recompute every belief line from
the episodes**. This fleet's memory is bounded and never refuses a write, so it
**evicts episodes**, folding each one's for/against contribution into its beliefs'
carried tallies first. Recomputability therefore holds over the retained window plus
those tallies, which is weaker than the MUST. What is lost is **provenance, not
belief**: the node can still say what it believes and how strongly, but not always
which saying taught it. That is the price of a memory instead of a log, and it is
declared in the manner TTG-RFC-0002 §4 sets the precedent for (*“Divergence from
TTDB-RFC-0006, stated”*). It is to be offered upstream as a **bounded-store profile**;
this fleet is the embedded end of the project and the only checkout with hardware to
motivate it.

Two notes on why this is not merely a shortfall. `PerceptLearn`'s existing asymmetric
`+2`/`−16` fold cannot satisfy the MUST **at all** — it is order-dependent in place —
so TTG-RFC-0003 §2's counting is a strict improvement even bounded. And TTG-RFC-0004
§4 is unimplemented *everywhere*: its own status line calls it proposed, it adopts
TTN-RFC-0010 (which is `Pulse` on these boards) unchanged, and its §4.8 item 4 — two
nodes holding the same episodes give identical answers without coordinating — is the
headline claim of the new hypothesis. Hence sal 220 on @LAT60LON4, the highest in this
corpus: it is the next load-bearing thing to build.
