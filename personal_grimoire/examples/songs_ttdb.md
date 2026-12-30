# Personal Grimoire — a person as their words know them

```mmpdb
db_id: personal-grimoire-001
db_name: Personal Grimoire (a corpus of one person's words, and the rules that read it)
coord_increment:
  lat: 1
  lon: 1
collision_policy: southeast_step
timestamp_kind: unix
umwelt:
  umwelt_id: the-owner-as-said
  role: librarian
  perspective: one person described by the sum of the words they have given it, and by nothing they have not
  scope: every sentence the owner types or feeds in, the terms those sentences are made of, and the beliefs that consolidate out of them
  constraints:
    - every-belief-cites-the-percepts-it-came-from
    - a-said-percept-and-an-inferred-one-are-never-printed-alike
    - a-contradiction-is-kept-not-resolved
    - an-unknown-word-is-reported-not-guessed
    - mentions-are-not-evidence
    - every-word-the-runtime-matches-and-every-phrase-it-answers-with-is-read-from-this-file
  globe:
    frame: grammar-sphere
    origin: "@LAT0LON0"
    mapping: "A knowledge map, not the Earth. The origin is the speaker. The prime meridian is the grammar itself - the blueprint north of the origin, the language rules south of it - because the rule that decides which side a word falls on belongs on the line between the sides. A second language's grammar sits on the antimeridian, the other line between the sides. Nounish THING terms sit in the eastern hemisphere, verbish VECTOR terms in the western. A new term sits beside the term that first gave it meaning, or where its lemma hashes when nothing did. Lat 90 is the episode timeline (lon = ordinal), lat 91 the owner's amendments to how an episode was read (same lon), lat 95 the documents about the store, lat 98 holds beliefs about this design, lat 99 the fixture, lat -90 the special record."
    note: "Latitude lanes are available here because the globe is a knowledge map again - the mechanism global_models had to replace with a lane: field. See @LAT98LON2."
cursor_policy:
  max_preview_chars: 256
  max_nodes: 64
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "Term edges are typed by the owner's own vectors: chase@<mouse>, not_fly@<fly>. Episodes use perceives@. Design records use supports / refines / contradicts / derived_from."
librarian:
  enabled: true
  primitive_queries: ["describe <term>", "verify <s> <v> <o>", "objects <s> <v>", "subjects <v> <o>", "search <words>"]
  max_reply_chars: 480
  invocation_prefix: "?"
```

```cursor
selected:
  - "@LAT26LON60"
preview:
  "@LAT26LON60": "LOUNGE"
agent_note: "Seed store, 2026-09-13. The meridian carries the blueprint (north) and the English grammar (south). Eight demo episodes (lat 90) were fed through the page's own engine from tools/seed_corpus.txt: a small bestiary for inheritance and its exception (penguins), a pet for chains (Pixel), and one deliberate change of mind (coffee) that stands as a contested belief. Start empty to make the corpus your own. The cursor selects @LAT95LON0, the README record at lat 95, so a reader lands on the guide; it shows README.md itself rather than a copy of it."
last_query: "Weave has a star. Weave has a giant."
last_answer: "Noted 2 percepts from 2 sentences. [you said] weave has star — “Weave has a star.” (@LAT90LON10) [you said] weave has giant — “Weave has a giant.” (@LAT90LON10)"
answer_records: ["@LAT90LON10", "@LAT-26.9LON125.4"]
```

---

@LAT0LON0 | created:1789257600 | updated:1797206400 | relates:
[ew]
conf:128
rev:5
sal:0
touched:1797206400
[/ew]

**self**

**Home — the speaker.** This record is three things at once, and so is the file it sits in.

1. **The foundation.** It is the term the owner's first-person words resolve to — *I*, *me*,
   *my* — so everything they say about themselves hangs off the origin of the sphere.
2. **The blueprint.** North of here, up the prime meridian, nine records compress the whole
   machine: [Read](lat10lon0), [Classify](lat20lon0), [Percept](lat30lon0),
   [Terms on the sphere](lat40lon0), [Consolidate](lat50lon0), [Reason](lat60lon0),
   [Answer](lat70lon0), [Write back and make your own](lat80lon0), and
   [the runtime's surface](lat85lon0). A reader who has only this file should be able to build
   a new runtime from the first eight, and embed this one from the ninth.
3. **The data.** South of here, the language: [closed-class words](lat-10lon0),
   [morphology](lat-20lon0), [seed vectors](lat-30lon0), [vector algebra](lat-40lon0),
   [question forms](lat-50lon0), [replies](lat-60lon0), [the numbers](lat-70lon0),
   [the rules](lat-80lon0), [the constructions](lat-85lon0), [the acts](lat-88lon0) and
   [the forms](lat-89lon0). On the far side, the antimeridian, [a second language](lat-10lon180) — ask in Spanish and it
   reasons over what you said in English. East and west, the owner's own terms. Up at lat 90,
   every episode, verbatim; at lat 91, beside each, any reading of it the owner corrected;
   at lat 95, [the README](lat95lon0); at lat 96, [the scenes](lat96lon0); and at lat 97,
   what each scene that keeps a log showed when it was played.

**The runtime holds no words.** `index.html` knows how to split, match, strip a suffix, walk a
typed edge and fill a slot. It does not know that *the* is a determiner, that *mice* is the
plural of *mouse*, that *is a* is transitive, or how to say *yes*. Delete the lexicon record
and the parser finds no function words; delete the replies record and the librarian has
nothing to say. Swap the grammar records for another language's and the same page reads
that language — the test suite does exactly that with a small Spanish store.

Two corollaries of [global_models](https://github.com/antfriend/global_models) run through
everything: *a measurement and a model output are never printed alike* becomes **a thing
you said and a thing that follows from what you said are never printed alike**; and *the
file IS the model* becomes **the file IS the grammar**.

Specs: [the RFC corpus](../RFCs/index.html). Human guide: [the README](lat95lon0), which is
where the cursor starts.

```ttdb-sphere
thing_lon: 5 175
vector_lon: -175 -5
term_lat: -60 60
adjacent: 0.5 3
step: 0.1
episode_lane: 90
amend_lane: 91
run_lane: 97
self_lemma: self
sal_half_life: 3
```

```ttdb-term
class: thing
lemma: self
forms: self
seen: 0
asked: 0
```

---

@LAT10LON0 | created:1789257600 | updated:1797120000 | relates:refines@LAT0LON0

**Blueprint 1 — Read**
src: RFCs/TTG-RFC-0002-Semantic-Percepts.md §2

Input is a line typed into the one field, or a whole `.md` / `.txt` file. Both become one
**episode**. A file whose text contains an `mmpdb` fence is a store, not input, and is
offered as a store instead.

- **Clean** (files only, structural, no words): drop fenced code, inline code, images, HTML
  tags and URLs; a link keeps its label; heading marks, list bullets, emphasis and table pipes
  go. Headings, list items and table rows each end a sentence.
- **Sentences**: split after any `sentence_end` character from [lexicon](lat-10lon0) that is
  followed by whitespace, and at blank lines. Soft line wraps inside a paragraph join.
- **Tokens**: lowercase; runs of letters and digits with inner apostrophes. `whole:` entries
  replace a token outright (*can't* → *can not*); `contraction:` entries split a suffix off
  (*don't* → *do not*). A `list_sep` comma survives as a token because it separates
  the members of a list. The owner's marks (`nounish_marks`, `verbish_marks`) force the
  tokens between them, and a `phrasal_join` binds two words into one (`ice_cream`); a run of
  unmarked words that already names a term is bound the same way.
- **Language**: a store may hold several grammars, told apart by `lang:`. Each sentence is
  read by the one that recognises most of its words — closed-class words, seed verbs,
  irregular forms — with ties to the first; a question is answered in its own language. See
  [two languages, one sphere](lat98lon7).
- **Clauses**: split at `clause_break` characters and at `subord` words (*because*, *when*).
  A `conj` word (*and*, *but*) splits the clause **only** when both sides carry a predicate;
  straight before a verb it starts a clause that keeps the subject (*…and eat cheese*);
  otherwise it joins a list. A clause a `subord` word opens at the front ends at the last
  `list_sep` with a clause of its own after it, subject and predicate, so *When Pixel slept,
  the dog barked* is two clauses; a list before it stays a list.

Every sentence is kept verbatim in the episode as a `said:` line (cut at `said_max_chars`),
whether or not it yields a percept — the corpus is the sum of the words, not the sum of
what parsed.

---

@LAT20LON0 | created:1789257600 | updated:1795392000 | relates:refines@LAT0LON0,depends_on@LAT10LON0

**Blueprint 2 — Classify: nounish or verbish**
src: RFCs/TTG-RFC-0002-Semantic-Percepts.md §3
src: RFCs/TTG-RFC-0005-Shapes-and-Amendments.md §2

Every token is a **function word** (it belongs to a `class:` in [lexicon](lat-10lon0)) or a
**content word**. Every content word gets two lemmas from [morphology](lat-20lon0): a noun
lemma (plural rules) and a verb lemma (verb rules). Irregular tables win outright; a suffix
rule produces candidates, and **a candidate the corpus already knows wins**, then one in
[seed vectors](lat-30lon0), then the rule's default. The grammar is primitive and the
owner's words correct it: see [the lemmatizer belief](lat98lon4).

A clause is any alternating run of **nounish** and **verbish** segments — `N`, `V`, `N V`,
`N V N`, `N V N V N` … — each a whole phrase or a list. Read left to right, a verbish
segment begins where one of these rules fires:

1. an `aux` or `modal` (skipping `neg` and `adverb`), carrying through the `cop`, `hav` or
   content word after it → **verb**;
2. a `cop` (copula) word → if the next content word takes a verb rule ending in *-ing*, that is the
   verb (progressive); a declared `phrase:` or a `prep` after it joins it (*is part of*,
   *is in*); otherwise the segment is a **copula**;
3. a `hav` word with no participle after it → the `possession` vector;
4. a content word, after a nounish segment has begun, whose verb lemma is a known VECTOR term
   or a seed vector → **verb**;
5. a content word, after a nounish segment has begun, that runs straight into a `det`, `poss`
   or `quant` word, or whose verb rule is the `participle_ending` → **verb**;
6. exactly three content words and no function words at all → the middle one is the
   **verb**. Two bare content words are never a clause: *morning tea* is a search.

A verbish segment carries on through a `prep` that opens a noun phrase (*live in houses*)
and through an `infinitive` before a verb (*want to eat*). **The alternation is the
constraint**: a content word straight after a verbish segment is nounish (*like fly
fishing*), and a second verb in a clause needs a cue — a `relative` word before it (*mice
that eat*), a `conj`, or a noun phrase after it (*saw the man eat cheese*). A `conj` or
`list_sep` between two segments of one kind makes one list; two segments of one kind side by
side are one. So every labelling is a valid shape, and the owner may relabel any of it
([Percept](lat30lon0)).

Everything left is **nounish**. A sentence of one word is nounish unless the corpus knows the
word only as a verb. A noun phrase is an optional `det`/`poss`/`quant`, then
content words; its **head** is the last. A phrase introduced by a `prep` is a prepositional
phrase, never a subject or object. `self` words resolve to `self_lemma`; `anaphor` words
resolve to the most recent subject head in the same episode, or drop.

**Parameters.** What a second language changes is mostly a handful of switches, each a key
its grammar declares. The runtime holds the principle; the store sets the parameter, and a
key left out takes the value in *absent*. The test suite holds this table to the grammars.

| Parameter | Key | Absent | en | es |
|---|---|---|---|---|
| Which word heads a phrase | `head` | `last` | `last` | `first` |
| Where a question's verb stands | `question_order` | `subject_verb` | `subject_verb` | `verb_subject` |
| A subject told behind its verb by agreement | `plural_verb_ending` | — | — | `n` |
| The speaker's own subject dropped | `self_ending` | — | — | `o é í` |
| The subjects a bare verb is finite for | `bare_finite` | any | `plural self` | `-` |
| A word that marks a verb's object | `object_mark` | — | — | `a` |
| What a phrase's modifiers do | `modifier` | `drop` | `drop` | `drop` |
| What a denial of a phrase that lost some is | `modifier_denied` | believed | `hold` | `hold` |

---

@LAT30LON0 | created:1789257600 | updated:1796515200 | relates:refines@LAT0LON0,depends_on@LAT20LON0,derived_from@LAT98LON1

**Blueprint 3 — Percept: the unit of what was said**
src: RFCs/TTG-RFC-0002-Semantic-Percepts.md §4
src: RFCs/TTG-RFC-0005-Shapes-and-Amendments.md §3

A **percept** is one typed, directed claim: a THING, a VECTOR, and a THING or nothing.

```
percept: <sentence> | <subject> | <vector> | <object or -> | <+, -, ? or ?-> | <* all, ~ some, or -> [| <reading>]
```

- **Chain** → each verbish segment takes the nounish segment on its left as subject and the
  one on its right as object: `N1 V1 N2 V2 N3` is `(N1 V1 N2)` and `(N2 V2 N3)` — *I saw
  the man eat cheese* is `self see man` and `man eat cheese`. A relative clause closes at the
  next verb, which goes back to its antecedent: *cats that chase mice are fast* is about cats.
  A bare verb goes on with the relative instead while a finite verb is still to come, or
  after a chain verb: *the man that saw the cat eat cheese is tall* is `cat eat cheese` and
  a tall man. A chain verb is one the seed lists `chain`, or one the owner has said with a
  thing and then a bare verb that cannot be finite for it (*I spied the cat eat fish*). A relative with a subject of its own takes the antecedent as object (*the dog
  that the cat chased* is `cat chase dog`) when the verb takes a thing; when none does, it
  was a reported clause, and is held. A phrase's head is its last word or its first, as the
  lexicon's `head:` says.
- **Verb** → its verbs and particles joined by `phrasal_join`: *live in houses* →
  `live_in | house`, *want to eat cheese* → `want_to_eat | cheese`. No object → `-`.
- **Copula** → a `phrase:` from [vector algebra](lat-40lon0) at the start of the complement
  names the vector (*part of* → `part_of`); a `prep` names it directly (*is in the box* →
  `in`); otherwise the complement is a **class** (`class_of` role) when it carries a
  `det`/`quant`, when its plural rule changed it, or when it is already a THING with
  beliefs — and a **property** (`property` role) when it is a bare word.
- **Lists** distribute: *cats and dogs eat meat* is two percepts, *birds fly, swim and sing*
  three.
- **Polarity** is `-` when the verb, the subject or the object carries a `neg` word, or the
  subject a `quant_none`: *I like cats but not dogs* is `like cat +` and `like dog -`.
- **Quantifier**: `quant_some` → `~`; `quant_all`, or a `generic_det` (*a*, *an*), → `*`.
- A prepositional phrase after the object, or content words that formed no percept, add
  `comention` percepts between adjacent heads, at most `with_max_pairs` per sentence.
  [Mentions are not evidence](lat98lon6): they are searchable and never become beliefs.
- **Mention** → a subject or vector of `-`. *Coffee.* is `coffee | - | -`; *Feed the cat.*
  is `- | feed | cat`. Counted in `seen`, searchable, never a belief.
- **Held** → polarity `?`, or `?-` for a held denial: whatever a list or clause joined by an
  `alt` word says (*a cat or a dog*), the clause a `stance` verb or `stance_noun` takes (*I
  doubt* — *cats like fish*; *the idea that* — *cats bark*), and a clause a relative word reports (*I emailed the man that* — *the cat
  sleeps*). Said but not asserted: written and seen like a mention, never a belief, never a
  contradiction. A denied alternative is not held but denied, each member: *not a cat or a
  dog*.
- **Holds** → a held clause that a stance verb, a stance noun or a reporting verb takes is
  linked to that stance, by the ordinals of the sentence's percept lines:
  `holds: 1 | 1 | 2` says the first percept (`self | doubt | -`) holds the second
  (`cat | like | fish | ?`). So *What do I doubt?* names what you doubt, as held, with its
  sentence. An *or* is held by no stance and writes no holds line.
- **Gaps** → where a relative's gap decided a percept's object — the grammar filled it (*the
  dog that the cat bit* is `cat | bite | dog`), or no verb took it and the clause was reported
  (*the cat sleeps*) — the percept is the grammar's reading, not the owner's words:
  `gap: 1 | 2` names it by ordinal. What a verb takes is learned from both, but only the
  owner's words count in full (below).
- **Tense** → a percept whose predicate is in the past — a `past_form` among its words
  (*was*, *did*, *went*), or a `past_ending` on an inflected verb (*moved*), but not after a
  present *have* (*has moved*) — is marked `tense: 1 | 1`. Only the past is marked.
- **Hedges** → a `hedge` word in a clause (*maybe*, *might*, *quizás*) holds the clause, as a
  stance does: *I might like opera* is `self | like | opera | ?`. Set aside — *(maybe) cats
  purr* — it leaves a plain saying.
- **Modifiers** → a phrase's other content words are dropped (*black cats* is `cat`) while the
  lexicon says `modifier: drop`, as this store ships. A denial that lost one is held
  (`modifier_denied: hold`): *I don't like bad dogs* does not say you don't like dogs. *The old
  bridge* and *my new boss* are one thing each, and are denied as said. With `modifier: subclass` they make a
  subclass of the phrase's head, joined in the phrase's own order: *black cats bite dogs* is
  `black_cat | bite | dog`, `black_cat | is_a | cat` and `black_cat | has_property | black`, so
  black cats inherit what cats do and cats do not inherit what black cats do. A `privative`
  word (*fake*, *toy*) makes no `is_a`; a phrase with more than `modifier_max_words` modifiers
  is read as if dropped; and once the subclass is a term, the phrase finds it unmarked. A
  question never checks the `is_a` a phrase makes.
- **Constructions** → a clause whose words fit a shape the grammar declares is read by it
  instead of the chain (TTG-RFC-0006): `[X] {V} [Y] off [Z] => V X Y, go_off Y Z` reads *Pixel
  sneezed the napkin off the table* as a sneeze and the napkin going off the table. The shape
  covers the whole clause, or a stance's clause or a relative inside one, the most specific
  shape wins, and marks the owner writes overrule it. A construction can inherit from others (`| is_a caused motion`, once per parent), saying
  all its parents say and overriding what it says itself; what its parents disagree on is held. See [constructions](lat-85lon0).
- **Two readings** → where the grammar can read a sentence two ways, what both say is said and
  what only one says is held, **named** in a seventh column: `a` and `b` at the first such
  place, `c` and `d` at the next. *The men that saw the cats eat cheese* says `man see cat`
  and holds `cat eat cheese ? a` and `man eat cheese ? b` — one saying with two readings, which
  a reply and a question name together, until the owner says which was meant.

Percepts live in the episode that perceived them, beside the `said:` line they came from.
An episode is written once and **never rewritten**; it is the owner's episodic memory, and
it is how every belief proves where it came from.

```
@LAT90LON<n> | created | updated | relates:perceives@<term>,...
**Episode n — source**
ttdb-episode block: source:, at:, said: lines, shape: lines, percept: lines, holds: lines, gap: lines, tense: lines
```

**The owner's reading.** Each sentence's shape is written beside it in the lexicon's marks —
`shape: 1 | [birds] {can fly and swim}.` — and reads back to itself. Marks typed into the
input overrule the parser, an aside — `(i think) [cats] {bark}.` — is left out of the reading,
and a join (`ice_cream`) makes one term. A sentence already said
is re-read by an **amendment**: one record per episode at `@LAT91LON<n>`, beside
`@LAT90LON<n>`, holding the shape that stands and its percepts — and, where the owner chose
one of two readings, its letter (`reading: 1 | b`). Consolidation takes those in
place of the episode's own, still as that episode's saying, and the episode is never touched.

**Only the lane is the owner's words.** An episode is a `ttdb-episode` block at latitude
`episode_lane`. The same block anywhere else — [the fixture](lat99lon1) — is checked for
malformed lines and is never quoted, searched, counted or believed. *Start empty* deletes the
lane, so reading must draw the line in the same place deleting does.

---

@LAT40LON0 | created:1789257600 | updated:1795392000 | relates:refines@LAT0LON0,depends_on@LAT30LON0,derived_from@LAT98LON2

**Blueprint 4 — Terms on the sphere**
src: RFCs/TTG-RFC-0002-Semantic-Percepts.md §5

Every distinct lemma in a percept's subject or object is a **THING** record in the east;
every vector is a **VECTOR** record in the west. The constants are this record's neighbour
at the origin, in the `ttdb-sphere` block.

- **Placement** (once; IDs are immutable, TTDB-RFC-0004): a new THING whose percept partner
  already has a record sits `adjacent` degrees from it — so *pixel* lands beside *cat*, and
  the sphere clusters by meaning in the order meaning arrived. Otherwise FNV-1a of the lemma
  picks a spot inside `term_lat` × `thing_lon` (or `vector_lon`), in `step` increments.
- **Collision**: `southeast_step` as TTDB-RFC-0004 §3 defines it — one `step` north and one
  east (the name is historical) until the ID is free, wrapping inside the bands.
- **Record**: header, `[ew]`, the lemma in bold, any prose the owner adds (preserved
  verbatim), then a `ttdb-term` block:

```
class: thing | vector      lemma:      forms: every surface form seen
seen: percept mentions     asked: queries that found purchase here
frames: <with a thing> <without> | <of those, only at a gap: with> <without>     a vector's
belief: <vector> | <object or -> | <+ - ?> | <for> <against> | <conf>
```

- **Frames** (a vector's): what the verb takes, in **episodes** that use it — with a thing,
  and without one — and how many of each only the grammar read, at a gap. A verb takes a
  thing once its episodes with one reach `frame_min_episodes`, an episode only the grammar
  gave counting at `frame_grammar_weight`, unless `frame_preempt_ratio` is set above 0 and
  its episodes without a thing reach that many times as many. At 1, 1 and 0 (the
  [numbers](lat-70lon0)) any episode with a thing is enough. Chain verbs are not counted
  this way: one bare verb after the verb's thing rules out every other reading.

- **Header edges** are the decided beliefs, typed by the owner's vector: `chase@<mouse>`;
  a negative one takes the `negation_prefix`: `not_fly@<fly>`. An object-less belief points
  at the vector's own record. Contested beliefs get no edge — there is no direction to draw.
- **`[ew]`** (TTDB-RFC-0005): `conf` = mean belief conf (128 with none); `sal` = seen +
  asked, capped at 255; `rev` += 1 for each episode that changed the belief lines;
  `touched` = last write.

---

@LAT50LON0 | created:1789257600 | updated:1797206400 | relates:refines@LAT0LON0,depends_on@LAT40LON0,derived_from@LAT98LON6

**Blueprint 5 — Consolidate: from percepts to beliefs**
src: RFCs/TTG-RFC-0003-Beliefs-Reasoning-Response.md §2

A belief is the consolidation of every percept, in the episodes on the lane, with the same
subject, vector and object.
This is TTDB-RFC-0007's Dream Cycle made deterministic for text: replay is a count, not a
random walk, and the count runs over **episodes, not sentences** — saying a thing five times
in one breath is one episode's worth of saying it. A saying in the past that a later one in
the present contradicts is a **change**, not a contest: it is kept and quoted, and no longer
counts (*I liked tea*, then *I do not like tea*, is a belief that you do not).

- For each episode, a triple scores the largest weight of its `+` percepts and, separately,
  of its `-` percepts: 1, or `weight_partial` for a `~` (partial) percept. Sum across episodes:
  **for** and **against**.
- **Polarity**: `+` if for > against, `-` if against > for, `?` (contested) if equal.
- **conf** = round(255 × (max(for, against) + `prior_for`) ÷ (for + against + `prior_for` +
  `prior_against`)) — Laplace's rule of succession. No evidence reads 128, which is TBEW's
  default; one saying reads 170; a clean contradiction reads 128 again.
- A belief is **decided** when its polarity is not `?` and its conf exceeds
  `belief_conf_threshold` (TTDB-RFC-0007's 128). Only decided beliefs become edges.
- `comention` percepts never consolidate. [A contradiction is kept](lat98lon3): a `?`
  belief keeps both sayings and the librarian quotes both, with no verdict.
- **The shape of the sayings**, beside the verdict, never in it. Each episode that says a triple
  has a sign, which way it said it; runs of one sign give a shape. Two runs, the last holding for
  `trajectory_hold` episodes, is one crossing, and three or more an alternation. Asked, the
  librarian names either in a note (`trajectory_crossing`, `trajectory_alternation`), once the
  triple has `trajectory_min_episodes` episodes, so *I like tea* three times and then *I don't
  like tea* three times is still a contest, and the note says it turned once. Where the owner's
  tense already named the change, its own note stands alone. Without `trajectory_min_episodes`
  there is no note. `node tools/trajectories.mjs` lists every shape.
- **The pace of a term**, the slow-verb meter ([a noun is a slow verb](lat98lon10)). What you
  say of a term is the triples it is the subject or the vector of; a change is a **turn** (one
  of them switching sign between episodes, the runs above) or a **move** (along an `exclusive`
  vector, a later saying at another object). Pace is changes per episode that says anything of
  the term, read once `pace_min_episodes` episodes do: no change is **still**, under
  `pace_fast` **slow**, at or over it **fast**. *Tell me about* a term names it in a note
  (`pace_still`, `pace_slow`, `pace_fast`), the term's panel draws it as a bar, and the term
  list sorts by it. It decides nothing and writes nothing. `node tools/pace.mjs` lists every pace.

Beliefs are derived data and say so: `node tools/consolidate.mjs` replays every episode and
reports any belief line that has drifted from its percepts.

---

@LAT60LON0 | created:1789257600 | updated:1789257600 | relates:refines@LAT0LON0,depends_on@LAT50LON0,derived_from@LAT98LON3

**Blueprint 6 — Reason along the vectors**
src: RFCs/TTG-RFC-0003-Beliefs-Reasoning-Response.md §3

Beliefs are formed about THINGS; reasoning travels along VECTORS. The algebra is declared
per vector in [vector algebra](lat-40lon0) with five flags — `transitive`, `symmetric`,
`inherits`, `weak`, `exclusive` — and an optional inverse. Anything more is a [rule](lat-80lon0):
`not_fly X -, is_a X bird => has_property X flightless`. Rule conclusions are recomputed in
memory after every episode, until a round adds nothing; the algebra runs at answer time.
Nothing inferred is ever written, and everything inferred is labelled as inference.

To **verify** `(s, v, o)`, stop at the first step that answers:

1. **Said**: a belief `(s, v, o)` exists → its polarity, or both sayings if contested.
2. **Transitive**: `v` is transitive and a chain of decided `+` beliefs along `v` joins s
   to o within `max_hops`.
3. **Inverse / symmetric**: `(o, inverse(v), s)` or, for a symmetric `v`, `(o, v, s)`,
   tried by steps 1–2.
4. **Rule**: a rule concluded `(s, v, o)` → its polarity, shown with its proof and label.
5. **Inherited**: walk the `inherits` vector (`is_a`) up from s, nearest ancestor first;
   the first ancestor holding a decided belief or rule conclusion on `(v, o)` answers.
6. Otherwise **unknown** — and the words that found no purchase are named, not guessed.

An inferred conf is the product of the chain's confs (as fractions of 255) times
`inherit_decay` per hop beyond the first. **Specificity is the only defeasible rule**: a
said belief outranks any inference, and the nearest ancestor outranks a farther one — so
*penguins do not fly* stands against *birds fly*, and the answer says which ancestor was
overruled. `weak` vectors are never walked.

**Time enters in one place.** Along an `exclusive` vector (`in`) a subject holds one object at
a time, so a later saying, or a rule conclusion from one (*Mary moved to the garden*),
**retires** an earlier object unless the two lie on one chain (*the kitchen is in the house*).
Verify answers a retired triple before step 1 — *no longer*, quoting what was said and what
was said since — unless its belief is contested; no walk passes through it; nothing about it
is written. *Later* means later in the file: the episode's place on the lane, then the
sentence. Expansion: [TTG-RFC-0004](../RFCs/index.html?rfc=TTG-RFC-0004-Time-and-the-Fleet.md).

---

@LAT70LON0 | created:1789257600 | updated:1796774400 | relates:refines@LAT0LON0,depends_on@LAT60LON0

**Blueprint 7 — Purchase and answer**
src: RFCs/TTG-RFC-0003-Beliefs-Reasoning-Response.md §4

Input words **find purchase** when their lemma — either candidate — names a term. Words
that find none are listed back, never guessed at.

The intent comes from the shape of the input, using [question forms](lat-50lon0):

| Shape | Intent | Example |
|---|---|---|
| no `question_mark`, no leading `wh`/`aux`/`cop`/`modal`, has a predicate | **tell** — perceive and write an episode | *Pixel is a cat.* |
| leading `aux`/`cop`/`modal`, or a predicate with `?` | **verify** `(s, v, o)` | *Does Pixel chase mice?* |
| `wh_thing` + `aux`/`modal` + subject + verb | **objects** `(s, v, ?)` | *What do cats chase?* |
| `wh_thing` + verb + object | **subjects** `(?, v, o)` | *What eats cheese?* |
| `wh_place` | **objects** along the place vector | *Where does Pixel sleep?* |
| `wh` + `cop` + subject + a stranded `prep`, or `prep` + `wh` + `cop` + subject | **objects** along the preposition, the place vector never | *Where is Pixel from?*, *¿De dónde es Pingu?* |
| `wh_thing` + `cop` + noun phrase, an `about` word, or at most `describe_max_words` content words | **describe** | *Tell me about penguins.* |
| a `rest` word straight before an `about` word, or a preposition the `rest` line allows (Spanish *de*) | **describe**, only what that reply leaves out past its limits, all of it | *Tell me more about Pixel.*, *Cuéntame más de Pixel.* |
| `wh_reason` + a yes/no clause | **verify**, shown as its chain | *Why can't penguins fly?* |
| anything else with purchase | **search** the `said:` lines, ranked by the rarity of the matched lemmas | *morning tea* |

A reply is a **verdict** from [replies](lat-60lon0) followed by **grounds**, each one of
four kinds, printed four ways: `said` (the owner's sentence, quoted, with its episode),
`inferred` (the chain, never quoted as if said), `contested` (both sayings), `no longer` (a
retired fact, then what retired it). A held saying is never a ground: a tell names what it held
in a note, and a question its grounds cannot answer names each held saying it meets — with both
readings, where the grammar read it two ways. A **describe** in a language with
[forms](lat-89lon0) words the grounds it can as new sentences, `composed from your words` or
`composed, inferred, not said`, with the sayings beneath, and prints the rest as above. In any
language it shows both sides of every contested belief that names the thing, as subject or object;
`answer_max_items` limits the settled grounds of each list and never those. Wherever that limit cuts
a list of answers, the reply says how many it left out (`list_more`). Every answer
increments `asked` on the terms it found purchase on, and writes `last_query`,
`last_answer` and `answer_records` into the cursor (TTDB-RFC-0002). When a purchased term's
EPS reaches `suggest_eps_min`, the librarian asks the owner about it: the most-used,
least-settled thing is what it most needs to hear more about.

---

@LAT80LON0 | created:1789257600 | updated:1789257600 | relates:refines@LAT0LON0,depends_on@LAT70LON0

**Blueprint 8 — Write back, and make your own**
src: RFCs/TTG-RFC-0002-Semantic-Percepts.md §6

**Writing.** The page keeps the store in the browser (`localStorage`) after every change and
offers it back as a download; it can also open any store. On every write:

- every chunk the runtime does not manage is preserved **byte for byte** (TTDB-RFC-0001 §5)
  — the mmpdb block, this blueprint, the grammar, the belief lane, the fixture;
- in a managed term record only the header's `updated` and `relates`, the `[ew]` block and
  the `ttdb-term` fence are replaced; prose the owner wrote there stays;
- episodes are appended and never touched again; an amendment (lat 91) is the one record per
  episode that is rewritten in place, and is deleted when it amends nothing; new records go in
  before the first lane-98 record, in the order they were made;
- parsing a store and writing it back unchanged reproduces the file exactly.

**Making your own.** This file is the kit. To start a corpus of your own, keep everything on
the meridian and in lanes 98–99 and delete every lat-90 episode, every lat-91 amendment and every
east/west term record except Home (the page's *Start empty* does this). To make a grammar for another
language, rewrite the records south of the origin — lexicon, morphology, seed vectors,
algebra, questions, replies — and leave the runtime alone; the constraints in `mmpdb` say
what a runtime may and may not contain. To make a new runtime, the nine blueprint records
and the block formats above are the whole contract, and the five TTG RFCs are their
expansion. To put this runtime inside another app, read [the runtime's surface](lat85lon0).

---

@LAT85LON0 | created:1789257600 | updated:1797292800 | relates:refines@LAT0LON0,depends_on@LAT80LON0

**Blueprint 9 — The runtime's surface: embedding it**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §10

Blueprints 1–8 say what the machine does; this says how to hold it. It names the reference
runtime, `index.html`, so an agent pointed only at this file can lift the engine into another
app without reading the page.

**The engine and the page.** `index.html` has one classic `<script>`. Above the comment line
*The page. Everything below touches the DOM* is the engine: pure functions over strings, no
DOM, no clock, no storage, no network. It ends by defining the constant **`PG`**, the whole
public surface. The page below it runs only behind a **boot gate** — `boot()` is called if
`document` exists *and* an element `#app` exists — so the script loads silently anywhere else.
`PG` is a top-level `const`, not a `window` property: to capture it, evaluate the script text
with `;globalThis.<name> = PG;` appended (`tools/harness.mjs` does exactly this in Node).

**The lifecycle.** `now` is always unix seconds passed in; the engine never reads a clock.

| Call | Returns | Mutates `S` |
|---|---|---|
| `openStore(text)` | `S`, the open store | — |
| `answer(S, text, now, source?, shapes?)` | a reply (below) | tell: a new episode and its terms, read from `shapes` (one shape per sentence) where given. Every intent: `asked` on purchased terms, the cursor |
| `ingestFile(S, name, text, now)` | `{ ep, msg }`, or `null` for no sentences | one episode for the whole file, the cursor |
| `replyText(S, reply)` | the reply as plain text | — |
| `serializeStore(S.st)` | the store text — persist it yourself, after every call that mutates | — |
| `startEmpty(S, now)` | — | deletes the lane-90 episodes, the lane-91 amendments, the lane-97 runs and every term but `self_lemma` |
| `shapeOf(S, text, reading?)` | `{ shape, items, percepts, reading, lang }`: how the text reads — marks in it overrule the parser; `items` are `{ w, cls }`, `cls` `N`, `V` or empty. Where the grammar reads it two ways, a percept of one reading carries `reading` (a letter), and `reading`, the letters of an owner's choice, reads the chosen one alone | — |
| `shapeText(S, items)` | the shape those items make, in the grammar's marks | — |
| `readingsOf(S, episodeId)` | `[{ n, text, shape, amended, grammar, reading }]`: each sentence with the reading that stands; `grammar` is the hash a taken re-reading came from, `reading` the letters of an owner's choice between two readings | — |
| `amendReply(S, episodeId, n, shape, now, grammar?, reading?)` | a reply as for a tell, or `null` (also for a `grammar` hash that is not the store's now); `reading` chooses between two readings by letter; `amend(…)` returns the bare write | the episode's amendment record, terms, the cursor |
| `reread(S, episodeId?)` | `{ grammar, sentences, changed, traffic }`: each sentence (of every episode, or one) the grammar now reads differently from its episode, as `{ episode, n, text, amended, accepted, shape, reads, reading, was, now, readBy }` (`readBy`, the labels of the constructions that read it now) (`shape` is `null` for an episode written before shapes), under a hash of the grammar records, each read in the context the sentences before it stand as; `traffic`, for each construction of each language, `{ lang, label, abstract, sentences, episodes }` it reads now, an ancestor counting what its descendants read. To take one, `amendReply(S, episode, n, reads, now, grammar, reading)` | — |
| `takeRereads(S, grammar, now)` | `{ grammar, took, kept }`, or `null` for a hash that is not the store's now: every sentence not amended that reads differently, taken in episode order, each re-read just before it is taken; `kept` are the ones the owner has amended | amendment records, terms |
| `interpret(S, text)` | `{ intent, purchase, … }` without acting | — |
| `verify(S, s, v, o)`, `objectsOf(S, s, [v])`, `subjectsOf(S, v, o)`, `portrait(S, lemma)`, `searchSaid(S, [lemma])` | raw reasoning, lemmas in | — |

Intents are `perceive`, `verify`, `objectsOf`, `subjectsOf`, `portrait`, `search`. With more
than one language: `pickGrammar(S, text)` returns the grammar a text reads as, and
`withGrammar(S, G, fn)` runs `fn` under it — `answer`, `ingestFile` and `replyText` already
do both. Also on
`PG`, for tools and tests: `parseStore`, `parseRecord`, `parseBlock`, `records`, `epsOf`,
`epsTop`, `sceneOf`, `scenesOf`, `placeTerm`, `examplePath`, `trajectoryOf(S, belief, min, hold)` and the `TRAJ` codes
it returns its shape as (the series a belief's sayings make, TTG-RFC-0003 §4), `paceOf(S, lemma)`
(`{ lemma, episodes, turns, moves, changes, pace, band, triples, first, last }`, the slow-verb meter)
with the `PACE` codes it returns its band as, and `paceText(S, lemma)`, its reading in the grammar's words,
`loadGrammar`, `say`, `sentencesOf`, `tokenize`, `nounLemma`, `verbLemma`, `perceiveSentence`,
`perceive`, `consolidate`, `syncTerms`, `termState`, `markAsked`, and `SLOT` — the NUL
character that stands for the hole a question asks the corpus to fill.

**Composition.** `composeOf(S, lemma, max?)` words what the store holds of a thing as new sentences
(TTG-RFC-0008 §4-§6), from the [forms](lat-89lon0) of the grammar `S.G` names, and returns
`{ said, left, contested }`, or `null` where that grammar has none. Each of `said` is a fact with its
`kind`, `path` and `conf`, the `text` that was read back and the `print` the owner would see; each of
`left` says `why` it was not worded; `contested` has a saying from each side. `readsBack(S, fact, text)`
is the check itself. Both are pure. A portrait uses them where its grammar has forms and both labels,
`label_composed` and `label_composed_inferred`: it then carries `composed`, `{ said, more, contested,
direct, inferred, incoming, uses, cut }`. `said` is as above, each fact with its `quotes`; `more` counts the
facts past `compose_max_sentences`, which are not shown but counted by `composed_more`; `contested` is a ground for every contested
belief naming the thing, as subject or object; and the four lists are the grounds that could not be
worded. A host prints `composed` in place of the portrait's own lists, or ignores it and prints those.
A composed sentence is never the owner's words: always show its label, never set it in quotation
marks or under `label_said`, and do not store it, count it or tell it back. A host that writes one to
a file fences it as `ttdb-composed`, and feeding a file skips every fence.

**Weights, and what a bar is a share of.** Every record carries `eps`, the whole number
TTDB-RFC-0005 §3.3 defines, and `epsRaw`, the same score unrounded — a store of derived terms
crowds into the first few whole numbers, and the rounding that makes the number readable
would throw away the order inside them, so the number is the RFC's and the ranking is
`epsRaw`. `epsTop(S, rec)` gives the highest `epsRaw` among the records `rec` is measured
against: the map (|lat| < 90) is one population, the lanes beyond it another, whose weights
are written by hand and run an order of magnitude higher. A bar is a share of its own
population's top, never of 255, or every derived term would print at a fortieth of a bar.
Salience decays with `sal_half_life` in the `ttdb-sphere` block: it halves every that-many
episodes a term goes unmentioned, so `sal` reads as what the term is carrying now. The clock
is the episode lane, never the wall, so a store nobody has added to does not decay under its
own feet — and with no `sal_half_life` declared, nothing decays.

**Scenes.** `sceneOf(rec)` reads a record's `ttdb-scene` block (TTCP-RFC-0002 §10) into
`{ start, loop, edges }`, each edge `{ name, from, to, hold }`; `scenesOf(S.st)` lists the
records that have one. Parsing is the engine's because it is a block of text; walking is the
page's, because a walk needs a clock and the engine never reads one.

**Acts, and scenes that do.** This record's `ttdb-actuators` block is the actuator contract
(TTG-RFC-0007 §3): each key a capability the host makes, its parameters and its class, `view`,
`query`, `write` or `device`. `actuatorsOf(S, host?)` reads it as `{ list, errors }`, where `host`
is the host's own registry, `{ key: class }`: its class wins where it is higher, and a key it
lacks is missing, which blocks a call and is shown. The page also makes one of class `device`,
`fm1`, which this store does not declare and the FM-1 example store does: an FM-1 synthesizer
running the Verbalizer says a step's `text` over Web MIDI. `fm1Of(S)` reads that store's `ttdb-fm1` block, the
ports to look for, the instrument's words by number and what to say when it cannot speak, as
`{ ports, list, pitch, ms, absent, lacks, older, replies }`, or `null`. A later Verbalizer says any
text: `speechOf(S)` reads the store's `ttdb-speech` block, the instrument's sounds, the phones made of
them, letter-to-sound rules, the words that break them and the melody, or gives `null`;
`speechWord(speech, word)` gives one word's phones, a 1 on the stressed vowel; `speechPhrases(speech,
text)` gives the messages to send, `[{ text, steps, ms }]`; and `spokenOf(S, reply)` is a reply as it is
said, its verdict and up to three of the sayings it rests on, which a device step's `text: answer`
stands for. `actsOf(S, lang?)` gives a language's acts and
refs from its `acts` grammar record, longest first; `actOf(S, text, lang?)` reads one sentence as
an act, at its head and before the chain — `{ lang, actuator, args, targets, missing, error }` —
or `null`. `planOf(S, rec, host?)` compiles a scene into `{ calls, errors, cls, hash, stale, pin,
grammar, log, loop, advance, lang }`, each call `{ step, action, actuator, args, cls, hold, advance,
expect, branches, next, missing, unresolved, each, caption }`, an edge scene as the selects it
walks; the rejected steps are in `errors`, each `{ step, reason, cause, said }`, `cause` the reason or which
of `unsafe`'s three it is (`not_act`, `ask_tells`, `far_reach`); `rejectText(S, error)` says one
in the store's words, by the key `scene_reject_<cause>`, and `outcomeText(G, key)` says a verdict or
an outcome (`done`, `blocked`, `refused`, or `-` for a step never reached) by `outcome_<key>`, as
the expectation note and the drift report print them. `consentText(S, plan, class)` is the
question before a call of a class the run has not been allowed, by `scene_consent_<class>` with
every such step's sentence quoted by `scene_quote` (`scene_consent` where a store lacks the key).
`endOf(S, plan, run, i)` is what a run did, `{ scene, why, step, at, played, total, asks,
told, logged, first, drift }`, which the page prints as the card at a run's end by `scene_end_<why>`,
`scene_end_ask`, `scene_end_told`, `scene_end_already`, `scene_end_first` and `scene_end_same`.
The consent question, the card and the page's notes on a scene (a rejected line, a stale pin, a
drift) are said in the scene's language (`lang`), as its replies are, and in the store's first
language for a scene that names none; `rejectText(S, error, G?)` takes that grammar.
`saidAlready(S, text)` is whether the owner's words already hold every sentence of a text; a
tell step whose sentence they do writes nothing, needs no consent and has the outcome
`said_before` (`tell_already`). `driftText(G, drift)` says a drift report's steps, a verdict
that stayed the same but rests on other sayings by `drift_grounds`. A call's `caption` is its step's
`caption:` field, the author's line on what the step shows; the page prints it above what the
step says, and a generator's first step alone carries it. It is not in the plan's hash.
`nextCall(plan, i, key)` is where a run goes after a call whose reply had `key`, or -1. `runStart(S, plan)` begins a run;
`actCall(S, plan, run, i, now)` makes the calls that read or write the store — `ask`, `reread`,
`tell`, a told sentence an episode whose `source:` names the scene, the step and the run, with
an `act_edge` to the scene — and hands back every other as `host: true`, its arguments resolved;
`runNote(run, out)` adds a call's outcome to its run, as `playPlan(S, plan, now, consent?)` does
after each call when it plays a whole plan at once for tools and tests, host calls taken as done
and nothing past `consent`'s class made. `writeRun(S, plan, run, now)` writes the run on
`run_lane` when the scene says `log: true`; `runsOf(S, scene?)` lists runs in the order they were
played and `driftOf(S, a, b)` gives what two of them differ on, with the episodes since the first
that ground the second. `pinScene(S, scene, grammar, now)` pins a scene to the grammar the store
holds now, and `reread(S)` lists the scenes whose pin it has left behind as `scenes`. A reply
carries `key`, the reply key its verdict is said by, so a step can branch on it; an input every
sentence of which is an act is the `act` intent, whose `calls` are the host's to make and whose
`done` are the sentences it did.

```ttdb-actuators
actuator: select    | target: record   | class: view
actuator: highlight | records: records | class: view
actuator: hold      | ms: int          | class: view
actuator: play      | audio: path      | class: view
actuator: ask       | text: sentence   | class: query
actuator: reread    | episode: record? | class: query
actuator: tell      | text: sentence   | class: write
```

**The store object `S`.** `st` (parsed chunks; the source of truth, serialise this); `G`
(the grammar in use, normally the first language's) and `grammars` (one per `lang:`); `actuators` (the contract, as `actuatorsOf` reads it); `things` and `vectors` (Map lemma → `{ chunk, cls, lemma, forms,
asked }`); `episodes` (lane chunks) and `offLane` (other episode blocks, checked only);
`amends` (Map episode longitude → `{ chunk, entries }`, the amendment on `amend_lane`); `trips` (Map `"s|v|o"` → `{ s, v, o, pol, conf, fr, ag, decided, sources }`); `derived`
(Map `"s|v|o"` → a rule conclusion `{ s, v, o, pol, rule, proof }`, never written); `superseded` (Map
`"s|v|o"` → `{ fact, by }`, each `{ s, v, o, t, path }`: what an `exclusive` vector retired and the later
fact that retired it, never written); `said` (Map
episode ID → Map sentence number → sentence); `malformed` (`{ id, line }`); `usage` (Map vector →
`{ thing, lone }`, how many standing sayings, said or held, give it a thing or none); `held` (the
held sayings, `{ s, v, o, pol, ep, n, reading }`) and `heldIn` (Map `"<episode>#<n>"` → the percepts
of a sentence read two ways); `chainSaid` (Map language → the chain verbs the owner's words show). `PG.records(S.st)`
lists records as `{ id, key, lat, lon, title, body, edges, conf, sal, eps, … }`.

**A reply.** `{ intent, lang, query, verdict, head, items, portraits, search, notes, purchase:{
found, missing }, records, episode }`; after a tell, `episode` is `{ id, percepts, mentions, conflicts, superseded, … }`. Each item is a ground `{ kind, pol, path, quotes, … }`
where `kind` is `direct` (print with `label_said`), `inference` (`label_inferred`, and it
carries `via`) `conflict` (`label_contested`) or `superseded` (`label_superseded`, carrying `by`, a ground of
the first two kinds printed after `superseded_by`); `path` is the chain of beliefs; `quotes` are
`{ ep, n, text, pol }`. A portrait is `{ lemma, head, direct, inferred, incoming, uses, withs }`,
the four between head and withs lists of grounds, `cut`, how many grounds `answer_max_items` left out of
them (a reply carries its own `cut`, for `items`), and `composed` where they could be worded (below). Four kinds, printed four ways — [Blueprint 7](lat70lon0) —
is the host's job too. `records` are IDs to highlight; `search` is `{ ep, n, text, score, hit }`;
`replyText` shows one plain rendering of all of it.

**What a host replaces.** Every top-level `function` the page declares is a binding the
engine's own callers resolve when they call it, so replacing one changes what the page does
without touching its bytes. Two are meant to be replaced. `recordHtml(rec)` is the single
function every record render goes through, so it is where a host decorates records.
`includeUrl(file)` says where a `ttdb-include`'s file lives: the page asks for it beside
itself, which is right when the page and the store are served together, and a host serving
them apart returns its own URL — or returns nothing, and then no request is made at all and
the record body stands alone. `saveLocal()` is the third, for a host that keeps the store
somewhere other than this browser.

**The surfaces, and which are yours to leave out.** A host that takes the engine and wires its
own page needs to know what the page code reaches for. It reaches for these, and **for nothing
without finding it first**: an element you do not supply costs that surface and nothing else, so
you offer what you want and leave out the rest. The record view `#panel`; the globe's canvas
`#sphere`; the term list `#termlist` with `#filter`, `#sort` and `#filtermeta`; the composer
`#q` with `#preview`, `#mode` and the answer log `#log`; the store bar's `#storeinfo`,
`#rereads`, `#scene` and `#nudge`; `#files` for the file picker's confirmation; and `#err` for
the banner shown when the store cannot be fetched. Everything else the page names —
`#app`, `#askform`, `#dl`, `#reset`, `#empty`, `#openstore`, `#openstore2`, `#errdetail`,
`#lens`, `#web` — is touched only by `boot()`, which a host that wires its own page never calls.
`tests/embed.test.mjs` runs the engine as a host does, with each of these missing in turn, so
this list cannot drift from the code.

**`#panel` is a window, not a box**, and the host must size it. The page puts a `.slide-track`
in it and renders each record as a `.record-slide`, absolutely positioned and scrolling itself,
because moving between two records animates one slide out and the next in. So `#panel` wants
`position:relative; overflow:hidden; padding:0` and a height of its own; a slide is always the
window's size, and the window never changes height mid-leg. Every record render goes through
`recordHtml` — `makeSlide`, `select`'s refresh and `renderPanel`'s all call it — so that is the
one function to wrap to decorate records, and wrapping `renderPanel` catches only some paths.

**The page's conventions**, for a host that keeps the page. Any element with **`data-key`**
selects a record on click (one delegated listener); the value is `lat|lon` to four decimals.
One with **`data-send`** asks its value, as if typed: the count of facts a reply left out carries `ask_rest`.
**Every chrome string lives in a `data-*` attribute on the markup**, never in the script:
`#storeinfo[data-seed|data-local|data-opened]`, `#mode[data-<intent in kebab case>]`,
`#reset[data-confirm]`, `#empty[data-confirm]`, `#files[data-confirm-store]`, `#log[data-quota]`,
`#rereads[data-label|data-confirm|data-done]` (the store bar's count of re-readings not yet ruled on, `{n}` filled in),
`#scene[data-play|data-step|data-next|data-resume]` (shown when the record selected holds a `ttdb-scene` block, and while one is
being walked, with `{n}`, `{total}` and `{name}` filled in, `data-next` while a step waits for the reader's hand and
`data-resume` while the walk is paused; a hand on the globe, another record chosen or a question asked pauses a walk, and
this resumes it where it paused; a scene record's panel carries the same switch as a
button of its own, marked `data-scene` with the record's key and labelled from these two strings, so a walk can
be started where it is described and stopped from the bar, which is what stays in view once it has moved on),
`#scenestop` (shown while a walk plays or is paused, and ends it), `#steps[data-head|data-paused]` (while a scene with
steps plays, its steps under the globe: the step it is on marked and captioned, the ones played dimmed, `{scene}` in the
head and `{n}`, `{total}` in the paused note), `#lens[data-label]` and `#web[data-label]` (the two
readings of the sphere, each carrying `aria-pressed`), `#nudge[data-ask]` (the term of highest weight, `{term}`
filled in, carrying the `data-key` that selects it),
`#preview[data-nounish|data-verbish|data-aside|data-join|data-keep|data-amended|data-reread|data-accept|data-accepted|data-pick|data-reading]` — the labels of a reading's
controls, where each word is a button carrying `data-row`. The
store persists under `localStorage` key `personal_grimoire:store:v1`; `?seed` ignores that copy
and `?ask=<text>` asks on load. The page fetches `personal_grimoire_ttdb.md` beside itself, or, with
`?store=examples/<name>_ttdb.md`, that example store instead (`examplePath(p)` returns the path, or
null for any other): read fresh each time and never saved, so the local copy is untouched, and
*Reset* reads the example again. `#storeinfo[data-example]` labels it. `tools/examples.mjs`
builds the examples from the seed's grammar and their sayings.

**How the sphere reads.** Nodes are records; the colour is the kind, east and west and the
meridian. Typed edges are drawn between them as great circles — the path along the sphere,
not the chord through it — and only where both ends are on the map, which is what keeps the
episode lane's `perceives` edges off it. An edge of the record selected, or of anything the
last answer lit, is drawn bright and carries an arrow near its far end; a negative belief is
dashed and amber; every other relation is drawn only with `#web` pressed or from a zoom of 2,
because the whole web at once is a ball of wool. The chain an answer reasoned along travels
as a moving dash for a few seconds and then settles, and not at all for a reader who has
asked for less motion. Weight is a ring around each record, and under `#lens` it becomes the
whole reading: the kinds fall away and what stays lit is what the owner leans on and has not
settled.

**Embedding, in one line:** take the engine, `openStore` your copy of this file, `answer`
each input, render grounds by `kind`, and write `serializeStore(S.st)` wherever your app keeps
data. The grammar and every reply word come with the store; your app supplies only chrome.

---

@LAT-10LON0 | created:1789257600 | updated:1796169600 | relates:refines@LAT20LON0

**Grammar — closed-class words (English)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §3

The function words: everything the parser treats as structure rather than content. A word
may sit in several classes; each rule asks for the class it needs. `self` words resolve to
the speaker at the origin. Punctuation that ends sentences and clauses is declared here too,
because which marks do that is a fact about a language.

```ttdb-grammar
kind: lexicon
lang: en
class: det | a an the this that these those
class: poss | my your his her its our their
class: quant_all | all every each any
class: quant_some | some many most few several
class: quant_none | no
class: self | i me my mine myself
class: anaphor | it they them he him she
class: prep | in on at of to from by with for about into onto over under near between through after before during without within across against toward towards among inside outside behind beside beyond off
class: conj | and or but nor
class: alt | or
class: subord | because so if then than when while although though since unless whereas
class: relative | that which who
class: infinitive | to
class: aux | do does did
class: cop | am is are was were be been being
class: hav | has have had having
class: modal | can could will would shall should may might must
class: neg | not never nothing none nobody
class: wh | what who whom which where when why how whose
class: adverb | very really just also only even still quite too always often usually sometimes rarely already again here there now ever maybe perhaps possibly probably
class: hedge | might may could maybe perhaps possibly probably
class: adverb | almost nearly hardly barely scarcely seldom rarely
class: hedge | almost nearly hardly barely scarcely seldom rarely
class: filler | yes ok okay oh well please thanks hello hi
whole: can't | can not
whole: won't | will not
whole: cannot | can not
whole: it's | it is
whole: that's | that is
whole: what's | what is
whole: who's | who is
whole: where's | where is
whole: let's | let us
contraction: n't | not
contraction: 're | are
contraction: 'm | am
contraction: 've | have
contraction: 'll | will
contraction: 'd | would
contraction: 's |
sentence_end: . ! ?
clause_break: ; :
question_mark: ?
list_sep: ,
generic_det: a an
nounish_marks: [ ]
verbish_marks: { }
aside_marks: ( )
head: last
modifier: drop
modifier_denied: hold
question_order: subject_verb
pro_verb: do
pro_verb_object: to
privative: fake former false toy pretend
```

---

@LAT-20LON0 | created:1789257600 | updated:1796688000 | relates:refines@LAT20LON0,supports@LAT98LON4

**Grammar — morphology (English)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §4

How surface forms reduce to lemmas. Irregular tables are checked first. A suffix rule reads
`ending | replacement | alternatives`, where `-` is the empty string and `~` means *undouble
the last consonant*; rules are tried top to bottom and the first ending that matches (and
is not guarded) produces the candidates. Which candidate wins is decided in
[Classify](lat20lon0): known term, then seed vector, then default — and the default for `~`
is to undouble only when the stem really ends in a double consonant outside `double_keep`;
failing that, a stem that ends in one of `stem_restore`'s endings, which no English verb ends
bare on, takes back the `e` its rule offers: *shoved* is *shove*, *judged* *judge*, *argued*
*argue*, *gazed* *gaze*, before the owner has used any of them.
A verb in its lemma's own form is **bare**; `bare_finite` says which subjects that form is
also finite for — *cats eat*, *I eat*, never *the cat eat* — which is how a relative knows
that *the man that saw the cat eat cheese* is not the man eating. A word the lexicon does not
list that ends in `adverb_ending`, between a thing and its verb, is an adverb (*the cat
quickly chased*); `adverb_guard` names the words that only look like one.

```ttdb-grammar
kind: morphology
noun_irregular: mice | mouse
noun_irregular: children | child
noun_irregular: people | person
noun_irregular: men | man
noun_irregular: women | woman
noun_irregular: feet | foot
noun_irregular: teeth | tooth
noun_irregular: geese | goose
noun_irregular: wolves | wolf
noun_irregular: leaves | leaf
noun_irregular: knives | knife
noun_irregular: lives | life
noun_irregular: wives | wife
noun_irregular: halves | half
noun_irregular: shelves | shelf
noun_keep: news species series physics mathematics lens bus gas glass class grass kiss boss chaos iris this his is was has does yes always perhaps
plural: ies | y
plural: sses | ss
plural: shes | sh
plural: ches | ch
plural: xes | x
plural: zzes | zz
plural: oes | o
plural: s | -
plural_guard: ss us is
verb_irregular: am is are was were been being | be
verb_irregular: has had having | have
verb_irregular: does did done doing | do
verb_irregular: ate eaten | eat
verb_irregular: went gone goes | go
verb_irregular: saw seen | see
verb_irregular: made | make
verb_irregular: took taken | take
verb_irregular: gave given | give
verb_irregular: knew known | know
verb_irregular: thought | think
verb_irregular: found | find
verb_irregular: told | tell
verb_irregular: said | say
verb_irregular: got gotten | get
verb_irregular: came | come
verb_irregular: ran | run
verb_irregular: wrote written | write
verb_irregular: flew flown flies | fly
verb_irregular: grew grown | grow
verb_irregular: left | leave
verb_irregular: felt | feel
verb_irregular: kept | keep
verb_irregular: held | hold
verb_irregular: brought | bring
verb_irregular: bought | buy
verb_irregular: caught | catch
verb_irregular: taught | teach
verb_irregular: fought | fight
verb_irregular: built | build
verb_irregular: sent | send
verb_irregular: meant | mean
verb_irregular: lost | lose
verb_irregular: sat | sit
verb_irregular: stood | stand
verb_irregular: began begun | begin
verb_irregular: drank drunk | drink
verb_irregular: swam swum | swim
verb_irregular: sang sung | sing
verb_irregular: spoke spoken | speak
verb_irregular: broke broken | break
verb_irregular: chose chosen | choose
verb_irregular: drove driven | drive
verb_irregular: rode ridden | ride
verb_irregular: fell fallen | fall
verb_irregular: forgot forgotten | forget
verb_irregular: hid hidden | hide
verb_irregular: bit bitten | bite
verb_irregular: led | lead
verb_irregular: fed | feed
verb_irregular: met | meet
verb_irregular: slept | sleep
verb_irregular: won | win
verb_irregular: hung | hang
verb_irregular: woke woken | wake
verb_irregular: wore worn | wear
verb_irregular: threw thrown | throw
verb_irregular: drew drawn | draw
verb_irregular: became | become
verb_irregular: lay lain | lie
verb: ies | y
verb: sses | ss
verb: shes | sh
verb: ches | ch
verb: xes | x
verb: oes | o
verb: s | -
verb: ied | y
verb: ed | - | e ~
verb: ing | - | e ~
verb_guard: ss us is
progressive_ending: ing
participle_ending: ed
past_ending: ed
past_form: was were had did ate went saw made took gave knew thought found told said got came ran wrote flew grew left felt kept held brought bought caught taught fought built sent meant lost sat stood began drank swam sang spoke broke chose drove rode fell forgot hid bit led fed met slept won hung woke wore threw drew became lay
double_keep: l s f z
stem_restore: e | v c dg u az ez iz oz uz
min_stem: 2
bare_finite: plural self
adverb_ending: ly
adverb_guard: family belly jelly lily ally bully fly july italy assembly anomaly
```

---

@LAT-30LON0 | created:1789257600 | updated:1789257600 | relates:refines@LAT20LON0

**Grammar — seed vectors (English)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §5

Common verb lemmas, so the parser recognises a predicate before the owner has used it
twice. It is a head start and nothing more: once the owner uses a word as a verb it is a
VECTOR term, and the corpus recognises it without this list. Words here that are also
nouns (*fly*, *play*, *work*) are resolved by position, not by membership. `stance` verbs
take a clause the speaker does not assert; `chain` verbs take a thing and then a bare verb
that thing does (*saw the cat eat*), which is how a relative knows to keep such a verb
([TTG-RFC-0005 §3](../RFCs/index.html?rfc=TTG-RFC-0005-Shapes-and-Amendments.md)). `stance_noun` lists the
nouns whose clause is held the same way (*the idea that cats bark*); they are things, not
seeds. `intransitive` verbs take no thing, so a relative word before one never makes its
antecedent the verb's object (*the rule that cats bark*). Both lists are head starts too: the
owner's words outrank them. A verb the owner says with a thing takes one, a verb said or held
only without one takes none (*I doubt dogs bite*), and a verb said with a thing and then a bare
verb that cannot be finite for it is a chain verb (*I spied the cat eat fish*).

```ttdb-grammar
kind: seed
seed: eat drink like love hate want need know think believe see hear feel make give take get find keep hold bring buy sell use help build write read say tell call show teach learn play work move run walk swim fly climb jump sleep live grow chase hunt catch fight fear avoid protect cause produce create contain include carry own lose win change become follow lead open close start stop begin end enjoy prefer remember forget visit meet watch wear sing cook bake drive ride travel study speak mean seem hide bite kill save pay send cut draw paint dream wish hope miss plan try purr bark sneeze smell taste lay sit stand fall wake throw lie belong depend
stance: think believe doubt suppose guess hope wish wonder fear suspect imagine assume expect pretend dream say claim tell show warn remind promise convince persuade inform assure email text mention explain admit announce
chain: see hear watch feel notice make let help
stance_noun: fact idea news claim rumor rumour story belief hope fear feeling sense notion theory chance possibility proof sign thought suspicion hunch worry
intransitive: sleep purr bark arrive die laugh smile cry sit fall wake lie belong depend happen exist seem rest wait come go
```

---

@LAT-40LON0 | created:1789257600 | updated:1789257600 | relates:refines@LAT60LON0,refines@LAT30LON0

**Grammar — vector algebra and phrases (English)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §6

What the grammar's own vectors mean, and the multi-word phrases that name them. A `role:`
line tells the runtime which vector plays a structural part — the runtime asks for the
`class_of` role, never for a word. A `vector:` line reads
`name | flags | inverse | label`, where the label is how an answer prints the vector.
`exclusive` means one object at a time: *Mary is in the garden* retires *Mary is in the
kitchen* if it was said later, and the answer shows both. Owner vectors that are not
declared here have no algebra: they are said or not said, and they inherit down `is_a`
like everything else.

```ttdb-grammar
kind: vectors
role: class_of | is_a
role: property | has_property
role: possession | has
role: comention | with
role: episode_edge | perceives
role: negation_prefix | not_
role: phrasal_join | _
role: amend_edge | amends
role: act_edge | told_by
role: run_edge | runs
vector: is_a | transitive | - | is a
vector: has_property | - | - | is
vector: has | - | part_of | has
vector: part_of | transitive | has | is part of
vector: in | transitive exclusive | contains | is in
vector: contains | transitive | in | contains
vector: equals | symmetric transitive | - | is the same as
vector: opposes | symmetric | - | is the opposite of
vector: causes | transitive | - | causes
vector: with | symmetric weak | - | is mentioned with
inherits: is_a
phrase: part of | part_of
phrase: made of | made_of
phrase: kind of | is_a
phrase: type of | is_a
phrase: same as | equals
phrase: opposite of | opposes
phrase: full of | contains
```

---

@LAT-50LON0 | created:1789257600 | updated:1789257600 | relates:refines@LAT70LON0

**Grammar — question forms (English)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §7

Which words open which kind of question. The shapes themselves are in
[Purchase and answer](lat70lon0); this record only says which English words fill them.
`wh_place` names the vector a *where* question travels along, and a verb in that question
tries its own phrasal form first (*where does Pixel sleep* → `sleep_in`). A `rest` word straight
before an `about` word asks for what a description left out: *Tell me more about Pixel*.

```ttdb-grammar
kind: questions
wh_thing: what who whom which
wh_place: where | in
wh_reason: why
about: tell describe explain define about
rest: more else rest
describe_max_words: 2
```

---

@LAT-60LON0 | created:1789257600 | updated:1796169600 | relates:refines@LAT70LON0

**Grammar — replies (English)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §8

Every phrase the librarian can say. `{slots}` are filled by the runtime with terms, counts
and quotes; a `unit_` line gives the singular and plural of a counted noun. Translate this
record and the librarian speaks another language; delete it and the librarian can still
show grounds, but has no words of its own to put around them.

```ttdb-grammar
kind: responses
label_said: you said
label_inferred: inferred, not said
label_contested: you have said both
label_composed: composed from your words
label_composed_inferred: composed, inferred, not said
composed_more: {facts} left out, past the first {max}.
list_more: {facts} left out, past the first {max} of a list.
ask_rest: Tell me more about {term}.
affirm: Yes.
deny: No.
affirm_inferred: Probably — it follows from what you said.
deny_inferred: Probably not — it follows from what you said.
contest: Your words disagree, and neither is chosen.
unknown: Your words don't reach that yet.
exception: {term} is an exception — {via} would suggest otherwise.
no_purchase: No purchase: {words}.
noted: Noted {percepts} from {sentences}.
noted_nothing: Kept your words, but no percept formed — nothing to reason along yet.
noted_mention: Noted {terms} — named, with nothing said about it yet.
ingested_loose: Read loosely: {loose} of {sentences}. Answers from those will say so.
read_loosely: Read loosely: in “{text}” ({ep}) I found no place for: {words}.
noted_loose: I found no place for: {words}. The rest is noted, and marked as read loosely.
noted_held: Kept, not believed — you said it as a choice or a stance, not as fact: {triples}.
noted_narrowed: Kept, not believed — you denied it of “{phrase}”, which is narrower than what I would note: {triples}.
noted_readings: Kept, not believed — I can read that two ways, and hold both until you say which you meant: {readings}.
reading_pair: either {a}, or {b}
asked_held: You said it, but not as fact: “{text}” ({ep}).
asked_readings: You said “{text}” ({ep}), which reads two ways, and not which you meant: {readings}.
asked_holds: {s} {v}: {triples} — kept, not believed, from “{text}” ({ep}).
changed_tense: You said “{then}” ({ep}), and since then “{now}” ({ep_now}) — a change in your words, not a contradiction.
trajectory_crossing: You said it one way in {before}, then the other way in the {after} since — perhaps a change of mind. Both still count, so the answer stands.
trajectory_alternation: Your sayings go back and forth over {episodes}, turning {turns} times — a real disagreement, not one change of mind.
pace_still: Nothing you have said of {term} has turned in {episodes} — still: in your words it is a noun.
pace_slow: Slowly, what you say of {term} has turned {changes} in {episodes} — a slow verb, though it reads as a noun.
pace_fast: Fast enough to see: what you say of {term} has turned {changes} in {episodes} — in your words it moves like a verb.
read_by: Read by a construction: {label}. Its shape is in the episode, if you read it otherwise.
read_by_is_a: Read by a construction: {label}, a kind of {parents}. Its shape is in the episode, if you read it otherwise.
construction_contested: {parents} disagree about part of what {label} says, so that part is kept, not believed.
amended: Read again as you marked it: {percepts}.
amend_title: Amendment {n}
contradicts: This disagrees with something you said before.
supersedes: This replaces something you said before.
label_superseded: no longer
superseded_by: since
deny_superseded: No longer — you said something since.
describe_head: What your words hold about {term}.
describe_empty: {term} is in your words, but nothing has been said about it yet.
describe_rest: What else your words hold about {term}.
describe_rest_none: Nothing was left out about {term}.
points_here: What points at {term}
mentioned_with: mentioned with
objects_head: {s} {v} …
subjects_head: … {v} {o}
vectors_head: {s} … {o}
nothing_found: Nothing in your words fits.
search_head: The closest things you have said
suggest: You bring up {term} often, and your words about it are unsettled (EPS {eps}). Tell me more about {term}?
ingested: Read {file}: {sentences}, {percepts}, {terms} new.
episode_title: Episode {n} — {source}
source_typed: typed
store_opened: Opened a store instead of reading it as words: {file}.
unit_percept: percept | percepts
unit_sentence: sentence | sentences
unit_ground: fact | facts
unit_term: term | terms
unit_episode: episode | episodes
unit_turn: time | times
label_done: done
act_blocked: Not done: this page has no {actuator}.
act_no_target: Not done: nothing in your words is {words}.
act_not_done: Read as said, not done: {acts}
scene_consent: This scene would {class} with {steps}. Go on?
scene_quote: “{said}”
scene_consent_write: This scene would add to your words: {said} It is kept as an episode, marked as told by this scene; if you say no, the scene stops and nothing is written. Add it?
scene_consent_device: This scene would make this device act: {said} Go on?
scene_end_end: End of {scene}: {n} of its {total} steps played.
scene_end_hand: {scene} stopped at step {at} of {total}.
scene_end_refused: {scene} stopped at step {at} of {total}: you said no, so nothing was written.
scene_end_visits: {scene} stopped at step {at} of {total}: it had come back to that step too many times.
scene_end_ask: {said} — {outcome}
scene_end_told: Added to your words: {said}
scene_end_already: Already in your words, so not added again: {said}
scene_end_first: This playing is logged. Play the scene again and this card will say which slides changed.
scene_end_same: Every slide answered as it did the last time it was played.
scene_stale: The grammar has changed since this scene was pinned ({hash}); these steps read as it reads them now: {steps}
scene_expect: Step {step} expected “{expected}”, and the reply was “{got}”.
outcome_affirm: yes, as you said
outcome_deny: no, as you said
outcome_affirm_inferred: probably yes, inferred from your words
outcome_deny_inferred: probably not, inferred from your words
outcome_contest: your words disagree
outcome_unknown: your words don't reach it
outcome_deny_superseded: no longer, since you said otherwise
outcome_nothing_found: nothing in your words fits
outcome_done: done
outcome_blocked: could not be done
outcome_refused: not done, since you said no
outcome_said_before: already in your words, not added again
tell_already: Already in your words: “{said}” Nothing was added.
drift_grounds: {step}: still “{outcome}”, but from different sayings
outcome_unreached: not reached
scene_reject_shape: Step {step} was left out: its line is missing a part, or has one too many.
scene_reject_actuator: Step {step} was left out: it calls something this store does not declare.
scene_reject_class: The page does more with {step} than this store says it does, so the page's word stands.
scene_reject_name: Step {step} was left out: its name is used twice, or it goes to a step that is not there.
scene_reject_mixed: This scene cannot be played: it has both legs to walk and steps to take.
scene_reject_language: Step {step} was left out: this scene's language has no acts.
scene_reject_not_act: Step {step} was left out: “{said}” is not an act in this scene's language, so it would do nothing.
scene_reject_ask_tells: Step {step} was left out: “{said}” tells rather than asks, and a question never writes.
scene_reject_far_reach: Step {step} was left out: it reaches into another store, where a step may only show.
scene_reject_length: This scene cannot be played: it would take more than {max} steps.
drift_head: What changed in {scene} between two playings: {steps}
run_title: Run {n} — {scene}
```

---

@LAT-70LON0 | created:1789257600 | updated:1797206400 | relates:refines@LAT50LON0,refines@LAT60LON0,refines@LAT70LON0

**Grammar — the numbers**
src: RFCs/TTG-RFC-0003-Beliefs-Reasoning-Response.md §5

Every constant the consolidator, the reasoner and the librarian use. None of them is in the
runtime, and the test suite fails on any number here that the runtime never reads.
`trajectory_min_episodes` and `trajectory_hold` set when a reply names the shape a triple's
sayings make ([consolidate](lat50lon0)); remove the first and no reply names one.
`pace_min_episodes` and `pace_fast` set the slow-verb meter: how many episodes must say
something of a term before its pace is read, and the changes per episode at which it reads as
fast ([consolidate](lat50lon0)); remove the first and no term has a pace.
`scene_max_steps`, `scene_max_visits` and `scene_each_max` bound a scene: the most calls its plan
may have, the most times one of its steps may run in one playing, and the most steps a generator
may make (TTG-RFC-0007 §6).

```ttdb-grammar
kind: numbers
prior_for: 1
prior_against: 1
weight_partial: 0.5
belief_conf_threshold: 128
trajectory_min_episodes: 3
trajectory_hold: 2
pace_min_episodes: 3
pace_fast: 0.5
inherit_decay: 0.85
max_hops: 4
answer_max_items: 6
search_max_items: 5
suggest_eps_min: 40
with_max_pairs: 3
said_max_chars: 400
rule_max_body: 3
phrase_max_words: 4
frame_min_episodes: 1
frame_grammar_weight: 1
frame_preempt_ratio: 0
modifier_max_words: 2
construction_max_words: 8
loose_min_words: 1
scene_max_steps: 64
scene_max_visits: 4
scene_each_max: 8
compose_max_sentences: 6
```

---

@LAT-80LON0 | created:1789257600 | updated:1796947200 | relates:refines@LAT60LON0,refines@LAT-40LON0

**Grammar — rules**
src: RFCs/TTG-RFC-0003-Beliefs-Reasoning-Response.md §3

What follows from what, beyond the algebra's flags. A rule reads like a percept with
variables: `body atoms => head atom | label`, each atom `vector subject object`, capitals
for variables, `-` for no object. A `not_` vector matches something the owner denied, never
something they didn't say. Rules only relate terms the store already names, so inference
always finishes; their conclusions print as *inferred, not said* with the rule's label, and
anything the owner actually said outranks them. Every language borrows these, since they
name vectors, not words. Two link one motion across what the constructions write: going off a
thing (`go_off`, *caused motion*) and Spanish `salir_de` (*movimiento causado*) are both
`leave`, the vector *moving from* writes and a plain *left* says, so *What left the table?*
finds the napkin sneezed off it, and *Did the vaso leave the mesa?* is answered from Spanish.

```ttdb-grammar
kind: rules
rule: sleep_in X Y => in X Y | sleeping somewhere is being there
rule: not_fly X -, is_a X bird => has_property X flightless | a bird that does not fly
rule: cazar X Y => chase X Y | cazar is chase
rule: move_to X Y => in X Y | moving somewhere puts you there
rule: go_off X Y => leave X Y | going off a thing is leaving it
rule: salir_de X Y => leave X Y | salir de is leave
```

---

@LAT-85LON0 | created:1795478400 | updated:1797120000 | relates:refines@LAT30LON0,refines@LAT-80LON0

**Grammar — constructions**
src: RFCs/TTG-RFC-0006-Constructions.md §2

Meaning a pattern carries that none of its words do. A construction pairs a shape, written in
the owner's own marks, with the percepts a clause of that shape says: `[X]` is a nounish
segment and stands for its head, `{V}` a verbish one and stands for its verb, and the words
between them are themselves, as said. The atoms on the right are written as a rule's are.
*Pixel sneezed the napkin off the table* says `pixel | sneeze | napkin` and `napkin | go_off |
table`, so *Where did the napkin go?* finds the table. A clause the shape covers exactly is
read by it instead of the chain, and so is part of one: the clause a stance verb takes (*I
think Pixel knocked the cup off the shelf* holds what *knocking off* says) and a relative, its
antecedent standing where its gap is (*the cup that Pixel knocked off the shelf*), the clause
around it read by its words, a relative inside a stance's clause, all of it held, and a
clause that ends on prepositional phrases after what a shape covers, the phrases mentioned
beside the first thing of their segment (*…off the shelf in the kitchen*), keeping the verb's polarity and tense; the shape with the
most words of its own wins, ties to the first written. The reply names it, the shape line is
written as usual, and a clause the owner has marked is the owner's reading, never a
construction's. A construction may name a parent after its label (`| is_a caused motion`):
it then says everything its parent says, and its parent's parents, as well as its own atoms,
and an atom of its own with the same vector, subject and object overrides the inherited one —
a `not_` atom denies it — as a penguin overrides a bird. A construction is tried before any
of its ancestors. A construction may have several parents, one `| is_a` part each, and need add
nothing of its own: *caused motion onto* is *caused motion* and *motion onto* together, so
*Pixel knocked the cup off the shelf onto the floor* is a knock, the cup going off the shelf,
and the cup going onto the floor — the knock said once, though both parents say it. Where
parents disagree on an atom and the child does not settle it, the atom is held, never
believed, and the reply says so. A child's shape binds every name its inherited atoms use.
A construction with no shape is **abstract**: *acting on a thing* is never matched, but says
`V X Y` for each construction that inherits it, so both motions take the verb's own percept
from it, and *caused motion onto*, which inherits it twice, says it once. A verbish name can
be tied to the verbs it binds, by lemma: `{V=knock}` binds *knocked*, *knocks* and
*knocking*, and nothing else (`{V=knock,push}` binds either). So *knocking off*, a child of
*caused motion*, reads *Pixel knocked the cup off the shelf* as a knock, the cup going off the
shelf, and the cup falling off it, while *Pixel pushed the cup off the shelf* is only caused
motion. A nounish name is tied the same way, `[Y=day]`, binding a phrase whose head is that
thing, or a subclass a phrase made of it (a *black cat* is a cat; a *toy cat* is not). So an
idiom can say what none of its words do: *I took the day off* is `self | rest | day`, not a
taking, while *I took the cup off* is read by its words. And *from* is a motion only after a
verb that moves a thing, as Spanish *de* is: *Pixel pushed the cup from the shelf* is the cup
leaving the shelf (`leave`, the vector *What left the shelf?* asks with), while *I bought milk
from the shop* is read by its words. A tie counts as a word of the construction's own. Unlike rules, constructions hold words, so each language
declares its own; these are English, and Spanish declares [its own](lat-85lon180).
Constructions read questions too: *What did Pixel sneeze off the table?* is the shape with
nothing where `[Y]` stands, so it asks for what Pixel sneezed **and** what went off the table,
and an answer has to be both; *Did Pixel sneeze the cap off the table?* is yes only if every
atom is. A question can ask for the verb, too: the lexicon's `pro_verb` (*do*, *hacer*)
stands in the verb's place and its `pro_verb_object` (*to*, *a*) marks its thing, so *What did
Pixel do to the napkin?* asks for every verb your words relate Pixel to the napkin by, and
*What did Pixel do to the napkin off the table?* asks only if the napkin went off the table.
With no thing, *What did Pixel do?* asks for everything Pixel does, to anything or to nothing,
but not what Pixel is or where: the roles, a preposition's vector and a phrase's are relations.
What Pixel does by being a cat is answered too, as an inference through `is_a`, and the
nearest kind's word stands: Pingu, a penguin, swims and does not fly. A preposition before
the wh-word goes to the end of the statement, and the gap is its thing: *Off what did Pixel
sneeze the napkin?* is the table.

```ttdb-grammar
kind: constructions
construction: => V X Y | acting on a thing
construction: [X] {V} [Y] off [Z] => go_off Y Z | caused motion | is_a acting on a thing
construction: [X] {V=knock} [Y] off [Z] => fall_off Y Z | knocking off | is_a caused motion
construction: [X] {V} [Y] onto [W] => go_onto Y W | motion onto | is_a acting on a thing
construction: [X] {V} [Y] off [Z] onto [W] => | caused motion onto | is_a caused motion | is_a motion onto
construction: [X] {V=take} [Y=day,week,afternoon,morning] off => rest X Y | taking time off
construction: [X] {V=knock,push,pull,drop,throw,take,kick,lift} [Y] from [Z] => leave Y Z | moving from | is_a acting on a thing
```

---

@LAT-88LON0 | created:1797379200 | updated:1797379200 | relates:refines@LAT85LON0,refines@LAT-85LON0

**Grammar — acts (English)**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §4

Words that do. A sentence is a saying unless its first words are an act's: then it is done, and
nothing in it is believed. *Show Pixel.* selects Pixel's record; the chain would read it as a
mention of `pixel`, which is why an act is matched at the head of a sentence before the chain is
asked. A verb among the words is matched by its lemma, so *showing* is *show*. What follows the
act's words names its targets, each the record of its phrase's head; *me* straight after the act
is who it is for, so *Show me Pixel* is Pixel. A `ref:` line names words that stand for what the
last reply lit, or for the speaker. Each act names an actuator the contract in
[the runtime's surface](lat85lon0) declares. There is no act for *tell*: *Tell me about
penguins* is a question, and a sentence a scene tells is written in its own step. Acts hold words,
so a language never borrows them; Spanish declares [its own](lat-88lon180).

```ttdb-grammar
kind: acts
act: show | select
act: go to | select
act: take me to | select
act: light up | highlight
act: read again | reread
ref: it | answer
ref: that | answer
ref: them | answer
```

---

@LAT-89LON0 | created:1798329600 | updated:1798329600 | relates:refines@LAT-20LON0,refines@LAT-88LON0

**Grammar — forms (English)**
src: RFCs/TTG-RFC-0008-Composition.md §3

The way back. [Morphology](lat-20lon0) runs from a form to its lemma; this holds what running it
in reverse does not give, so a fact can be worded as a sentence. `self` is the speaker as read
back and as the owner is addressed; a `form` line is a verb's word for one, for several, for the
speaker and for the owner; `sg_ending` says which verb endings mark one subject; the first
`article` that fits a kind is used; and a `frame` is the sentence a fact along a vector is said
in, `prep` and `verb` standing for vectors with no frame of their own. A sentence made this way is
kept only if this grammar reads it back as the very fact it was made from. *Tell me about penguins*
is answered with such sentences, marked `label_composed` or `label_composed_inferred` and with your
sayings beneath; delete this record and the same reply lists triples instead. Forms are words, so a
language never borrows them, and one that declares none composes nothing.

```ttdb-grammar
kind: forms
self: I | you
form: be | is | are | am | are
form: have | has | have | have | have
form: do | does | do | do | do
sg_ending: ies shes ches xes oes s
article: an | a e i o u
article: a | -
frame: is_a | + | {s} {=be} {k}
frame: is_a | - | {s} {=be} not {k}
frame: has_property | + | {s} {=be} {o}
frame: has_property | - | {s} {=be} not {o}
frame: has | + | {s} {=have} {o}
frame: has | - | {s} {=do} not have {o}
frame: part_of | + | {s} {=be} part of {o}
frame: prep | + | {s} {=be} {v} {o}
frame: prep | - | {s} {=be} not {v} {o}
frame: verb | + | {s} {V} {p} {o}
frame: verb | - | {s} {=do} not {v} {p} {o}
frame: verb | +m | {s} {m} {v} {p} {o}
frame: verb | -m | {s} {m} not {v} {p} {o}
```

---

@LAT-10LON180 | created:1789257600 | updated:1796169600 | relates:translates@LAT-10LON0

**Gramática — palabras cerradas (español)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §3

A second language, on the antimeridian: the other line between things and vectors. Each
sentence is read by whichever grammar knows more of its words (TTG-RFC-0001 §11), so *a*,
*no* and *son* can mean one thing here and another at [the English lexicon](lat-10lon0).

```ttdb-grammar
kind: lexicon
lang: es
class: det | el la los las un una unos unas este esta estos estas ese esa esos esas
class: poss | mi mis su sus tu tus nuestro nuestra nuestros nuestras
class: quant_all | todo toda todos todas cada
class: quant_some | algún alguna algunos algunas muchos muchas pocos pocas varios varias
class: quant_none | ningún ninguno ninguna
class: self | yo me mi mis mí conmigo
class: anaphor | él ella ellos ellas
class: prep | en de a con por para sobre sin desde hasta entre hacia bajo contra durante
class: conj | y e o u pero ni
class: alt | o u
class: subord | porque cuando si aunque mientras que
class: relative | que
class: premod | dos tres cuatro cinco seis siete ocho nueve diez cien mil buen gran mal otro otra otros otras
class: aux | suele suelen
class: cop | es son soy eres somos está están estoy estás estamos era eran estaba estaban fue fueron ser estar
class: hav | tiene tienen tengo tienes tenemos
class: modal | puede pueden puedo puedes podemos debe deben debo
class: neg | no nunca jamás nada nadie
class: wh | qué quién quiénes cuál cuáles dónde cuándo cómo
class: adverb | muy también siempre ya aún todavía casi bastante mucho poco más menos tan quizás quizá acaso posiblemente probablemente
class: hedge | quizás quizá acaso posiblemente probablemente
class: filler | sí vale hola gracias bueno pues
whole: del | de el
whole: al | a el
sentence_end: . ! ?
clause_break: ; :
question_mark: ?
list_sep: ,
generic_det: un una
nounish_marks: [ ]
verbish_marks: { }
aside_marks: ( )
head: first
modifier: drop
modifier_denied: hold
question_order: verb_subject
pro_verb: hacer
pro_verb_object: a
privative: falso falsa falsos falsas
object_mark: a
```

---

@LAT-20LON180 | created:1789257600 | updated:1796169600 | relates:translates@LAT-20LON0

**Gramática — morfología (español)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §4

Stem-changing verbs are irregulars; everything else is a suffix rule, and the corpus corrects
the guesses as it does for English ([the lemmatizer belief](lat98lon4)). Spanish drops its
subjects: `self_ending` and `self_form` name the speaker's own verb forms, so *No como carne*
and *Vi al gato* are about the speaker, and a finite verb may open a clause.

```ttdb-grammar
kind: morphology
lang: es
noun_keep: lunes martes miércoles jueves viernes crisis tesis análisis virus
plural: ones | ón
plural: ces | z
plural: les | l | le
plural: res | r | re
plural: nes | n | ne
plural: des | d | de
plural: s | -
plural_verb_ending: n
verb_irregular: estoy estás está estamos están | estar
verb_irregular: tengo tienes tiene tenemos tienen | tener
verb_irregular: voy vas va vamos van | ir
verb_irregular: hago haces hace hacemos hacen hice hiciste hizo hicimos hicieron | hacer
verb_irregular: puedo puedes puede podemos pueden | poder
verb_irregular: quiero quieres quiere queremos quieren | querer
verb_irregular: duermo duermes duerme dormimos duermen | dormir
verb_irregular: vuelo vuelas vuela volamos vuelan | volar
verb_irregular: juego juegas juega jugamos juegan | jugar
verb_irregular: pienso piensas piensa pensamos piensan | pensar
verb_irregular: prefiero prefieres prefiere preferimos prefieren | preferir
verb_irregular: digo dices dice decimos dicen | decir
verb_irregular: sé sabes sabe sabemos saben | saber
verb_irregular: creo | creer
verb_irregular: persigo persigues persigue perseguimos persiguen | perseguir
verb_irregular: veo ves ve vemos ven vi viste vio vimos vieron | ver
verb: aron | ar
verb: ieron | er | ir
verb: aban | ar
verb: ían | er | ir
verb: aba | ar
verb: ía | er | ir
verb: ió | er | ir
verb: ó | ar
verb: é | ar
verb: í | er | ir
verb: ando | ar
verb: iendo | er | ir
verb: ado | ar
verb: ido | er | ir
verb: amos | ar
verb: emos | er
verb: imos | ir
verb: an | ar
verb: en | er | ir
verb: as | ar
verb: es | er | ir
verb: a | ar
verb: e | er | ir
verb: o | ar | er ir
progressive_ending: ando iendo
participle_ending: ado ido
min_stem: 2
bare_ending: ar er ir
bare_finite: -
adverb_ending: mente
self_ending: o é í
self_form: soy estoy voy doy sé vi fui
past_ending: ó ió aron ieron aba aban ía ían
past_form: era eran estaba estaban fue fueron fui vi viste vio vimos vieron tuvo tenía tenían
```

---

@LAT-30LON180 | created:1789257600 | updated:1795996800 | relates:translates@LAT-30LON0

**Gramática — verbos semilla (español)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §5

`motion` lists the verbs that go somewhere: after one, the object mark *a* is a preposition
of place (*va a Madrid*, `ir_a`); after any other it marks the verb's thing (*persigue a los
ratones*, `perseguir | ratón`).

```ttdb-grammar
kind: seed
lang: es
seed: comer beber gustar amar odiar querer necesitar saber conocer pensar creer ver oír sentir hacer dar tomar tener encontrar traer comprar vender usar ayudar construir escribir leer decir llamar enseñar aprender jugar trabajar correr caminar nadar volar saltar crecer cazar perseguir atrapar temer evitar proteger causar crear contener llevar perder ganar cambiar seguir abrir cerrar empezar terminar disfrutar preferir recordar olvidar visitar mirar cantar cocinar viajar estudiar hablar vivir dormir morder pagar dibujar pintar soñar esperar ronronear ladrar oler caer despertar pertenecer tirar empujar sacar echar quitar bajar
stance: creer pensar dudar suponer esperar desear temer sospechar imaginar soñar decir negar contar explicar mencionar
chain: ver oír mirar sentir hacer dejar ayudar
stance_noun: hecho idea noticia rumor creencia esperanza miedo sensación posibilidad prueba duda sospecha
motion: ir venir volver llegar viajar correr caminar volar nadar saltar subir bajar entrar salir
intransitive: dormir ronronear ladrar llegar morir reír llorar caer pertenecer existir ir venir
```

---

@LAT-40LON180 | created:1789257600 | updated:1789257600 | relates:translates@LAT-40LON0

**Gramática — nombres de los vectores (español)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §6

No algebra here, and no roles: a later language borrows [the first one's](lat-40lon0), so
*es un* and *is a* are one edge and a question in either language walks sayings in both.
It only names those vectors (`label:`) and says which phrases point at them.

```ttdb-grammar
kind: vectors
lang: es
label: is_a | es un
label: has_property | es
label: has | tiene
label: part_of | es parte de
label: in | está en
label: contains | contiene
label: equals | es lo mismo que
label: opposes | es lo contrario de
label: causes | causa
label: with | aparece con
phrase: parte de | part_of
phrase: hecho de | made_of
phrase: tipo de | is_a
phrase: clase de | is_a
phrase: lo mismo que | equals
phrase: lo contrario de | opposes
phrase: lleno de | contains
phrase: en | in
```

---

@LAT-50LON180 | created:1789257600 | updated:1789257600 | relates:translates@LAT-50LON0

**Gramática — preguntas (español)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §7

```ttdb-grammar
kind: questions
lang: es
wh_thing: qué quién quiénes cuál cuáles
wh_place: dónde | in | en
about: háblame cuéntame dime describe explica define sobre acerca
rest: más demás resto | de
describe_max_words: 2
```

---

@LAT-60LON180 | created:1789257600 | updated:1796169600 | relates:translates@LAT-60LON0

**Gramática — respuestas (español)**
src: RFCs/TTG-RFC-0001-Grammar-in-the-Store.md §8

The librarian answers in the language it was asked in, and quotes the owner in whatever
language they spoke.

```ttdb-grammar
kind: responses
lang: es
label_said: dijiste
label_inferred: inferido, no dicho
label_contested: has dicho ambas cosas
affirm: Sí.
deny: No.
affirm_inferred: Probablemente — se sigue de lo que dijiste.
deny_inferred: Probablemente no — se sigue de lo que dijiste.
contest: Tus palabras no coinciden, y no se elige ninguna.
unknown: Tus palabras todavía no llegan a eso.
exception: {term} es una excepción — {via} sugeriría lo contrario.
no_purchase: Sin agarre: {words}.
noted: Anotado: {percepts} de {sentences}.
noted_nothing: Guardé tus palabras, pero no se formó ninguna percepción.
noted_mention: Anotado {terms} — nombrado, sin que se diga nada de ello todavía.
ingested_loose: Leídas a medias: {loose} de {sentences}. Las respuestas que salgan de ellas lo dirán.
read_loosely: Leído a medias: en “{text}” ({ep}) no hallé lugar para: {words}.
noted_loose: No hallé lugar para: {words}. Lo demás queda anotado, y marcado como leído a medias.
noted_held: Guardado, no creído — lo dijiste como opción o postura, no como hecho: {triples}.
noted_narrowed: Guardado, no creído — lo negaste de “{phrase}”, que es más concreto que lo que yo anotaría: {triples}.
noted_readings: Guardado, no creído — puedo leerlo de dos maneras, y guardo ambas hasta que digas cuál querías decir: {readings}.
reading_pair: o bien {a}, o bien {b}
asked_held: Lo dijiste, pero no como hecho: “{text}” ({ep}).
asked_readings: Dijiste “{text}” ({ep}), que se lee de dos maneras, sin decir cuál querías decir: {readings}.
asked_holds: {s} {v}: {triples} — guardado, no creído, de “{text}” ({ep}).
changed_tense: Dijiste “{then}” ({ep}), y después “{now}” ({ep_now}) — un cambio en tus palabras, no una contradicción.
trajectory_crossing: Lo dijiste de un modo en {before} y del otro en los {after} siguientes — quizá un cambio de opinión. Ambos cuentan aún, así que la respuesta se mantiene.
trajectory_alternation: Tus dichos van y vienen a lo largo de {episodes}, y cambian {turns} veces — un desacuerdo real, no un solo cambio de opinión.
pace_still: Nada de lo que has dicho de {term} ha cambiado en {episodes} — quieto: en tus palabras es un sustantivo.
pace_slow: Despacio, lo que dices de {term} ha cambiado {changes} en {episodes} — un verbo lento, aunque se lee como sustantivo.
pace_fast: Lo bastante rápido para verse: lo que dices de {term} ha cambiado {changes} en {episodes} — en tus palabras se mueve como un verbo.
read_by: Leído por una construcción: {label}. Su forma está en el episodio, si lo lees de otro modo.
read_by_is_a: Leído por una construcción: {label}, una clase de {parents}. Su forma está en el episodio, si lo lees de otro modo.
construction_contested: {parents} no coinciden en parte de lo que dice {label}, así que esa parte se guarda, no se cree.
amended: Leído de nuevo como lo marcaste: {percepts}.
amend_title: Enmienda {n}
contradicts: Esto contradice algo que dijiste antes.
supersedes: Esto reemplaza algo que dijiste antes.
label_superseded: ya no
superseded_by: desde
deny_superseded: Ya no — dijiste otra cosa después.
describe_head: Lo que tus palabras dicen de {term}.
describe_empty: {term} está en tus palabras, pero aún no se ha dicho nada de ello.
list_more: {facts} sin mostrar, tras los primeros {max} de una lista.
ask_rest: Cuéntame más de {term}.
describe_rest: Qué más dicen tus palabras de {term}.
describe_rest_none: No quedó nada fuera sobre {term}.
points_here: Lo que apunta a {term}
mentioned_with: aparece con
objects_head: {s} {v} …
subjects_head: … {v} {o}
vectors_head: {s} … {o}
nothing_found: Nada en tus palabras encaja.
search_head: Lo más cercano que has dicho
suggest: Mencionas {term} a menudo y lo que dices de ello no está asentado (EPS {eps}). ¿Me cuentas más sobre {term}?
ingested: Leído {file}: {sentences}, {percepts}, {terms} nuevos.
episode_title: Episodio {n} — {source}
source_typed: escrito
store_opened: Se abrió un almacén en lugar de leerlo como palabras: {file}.
unit_percept: percepción | percepciones
unit_sentence: frase | frases
unit_ground: dato | datos
unit_term: término | términos
unit_episode: episodio | episodios
unit_turn: vez | veces
label_done: hecho
act_blocked: No hecho: esta página no tiene {actuator}.
act_no_target: No hecho: nada en tus palabras es {words}.
act_not_done: Leído como dicho, no hecho: {acts}
scene_consent: Esta escena haría {class} con {steps}. ¿Sigo?
scene_quote: «{said}»
scene_consent_write: Esta escena añadiría a tus palabras: {said} Se guarda como un episodio, marcado como dicho por esta escena; si dices que no, la escena se detiene y no se escribe nada. ¿Lo añado?
scene_consent_device: Esta escena haría actuar a este aparato: {said} ¿Sigo?
scene_end_end: Fin de {scene}: {n} de sus {total} pasos.
scene_end_hand: {scene} se detuvo en el paso {at} de {total}.
scene_end_refused: {scene} se detuvo en el paso {at} de {total}: dijiste que no, así que no se escribió nada.
scene_end_visits: {scene} se detuvo en el paso {at} de {total}: había vuelto a ese paso demasiadas veces.
scene_end_ask: {said} — {outcome}
scene_end_told: Añadido a tus palabras: {said}
scene_end_already: Ya estaba en tus palabras, así que no se añadió otra vez: {said}
scene_end_first: Esta vez queda registrada. Reprodúcela otra vez y esta tarjeta dirá qué diapositivas cambiaron.
scene_end_same: Cada diapositiva respondió como la última vez.
scene_stale: La gramática ha cambiado desde que se fijó esta escena ({hash}); estos pasos se leen como ella los lee ahora: {steps}
scene_expect: El paso {step} esperaba «{expected}», y la respuesta fue «{got}».
outcome_affirm: sí, como dijiste
outcome_deny: no, como dijiste
outcome_affirm_inferred: probablemente sí, se sigue de tus palabras
outcome_deny_inferred: probablemente no, se sigue de tus palabras
outcome_contest: tus palabras no coinciden
outcome_unknown: tus palabras no llegan a eso
outcome_deny_superseded: ya no, dijiste otra cosa después
outcome_nothing_found: nada en tus palabras encaja
outcome_done: hecho
outcome_blocked: no se pudo hacer
outcome_refused: no hecho, porque dijiste que no
outcome_said_before: ya en tus palabras, no se añade otra vez
tell_already: Ya está en tus palabras: «{said}» No se añadió nada.
drift_grounds: {step}: sigue siendo «{outcome}», pero a partir de otros dichos
outcome_unreached: no se llegó
scene_reject_shape: Se omitió el paso {step}: a su línea le falta una parte, o le sobra una.
scene_reject_actuator: Se omitió el paso {step}: llama a algo que este almacén no declara.
scene_reject_class: La página hace más con {step} de lo que este almacén dice, así que vale lo que dice la página.
scene_reject_name: Se omitió el paso {step}: su nombre se usa dos veces, o va a un paso que no existe.
scene_reject_mixed: Esta escena no se puede reproducir: tiene a la vez tramos que recorrer y pasos que dar.
scene_reject_language: Se omitió el paso {step}: el idioma de esta escena no tiene actos.
scene_reject_not_act: Se omitió el paso {step}: «{said}» no es un acto en el idioma de esta escena, así que no haría nada.
scene_reject_ask_tells: Se omitió el paso {step}: «{said}» afirma en vez de preguntar, y una pregunta nunca escribe.
scene_reject_far_reach: Se omitió el paso {step}: llega a otro almacén, donde un paso solo puede mostrar.
scene_reject_length: Esta escena no se puede reproducir: pasaría de {max} pasos.
drift_head: Lo que cambió en {scene} entre dos veces: {steps}
run_title: Pasada {n} — {scene}
```

---
@LAT-85LON180 | created:1795996800 | updated:1796428800 | relates:translates@LAT-85LON0

**Gramática — construcciones (español)**
src: RFCs/TTG-RFC-0006-Constructions.md §5

Constructions hold words, so Spanish declares its own and borrows none of English's. *de* is
both *off* and *of*: *el vaso de la mesa* is the table's glass after *vio* and the glass off
the table after *tiró*. So the shape is tied to the verbs that move a thing: *Pixel tiró el
vaso de la mesa* says the throw and `vaso | salir_de | mesa`, while *Pixel vio el vaso de la
mesa* is read by its words. Like English, the motion inherits the verb's own percept from an
abstract root. A question's preposition before its wh-word goes back where the statement has
it: *¿De dónde tiró Pixel el vaso?* is *Pixel tiró el vaso de* with nothing after *de*, so this
shape reads it and asks for what the glass left: the table.

```ttdb-grammar
kind: constructions
lang: es
construction: => V X Y | actuar sobre algo
construction: [X] {V=tirar,empujar,sacar,echar,quitar,bajar} [Y] de [Z] => salir_de Y Z | movimiento causado | is_a actuar sobre algo
```

---

@LAT-88LON180 | created:1797379200 | updated:1797379200 | relates:translates@LAT-88LON0

**Gramática — actos (español)**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §4

Spanish declares its own acts and borrows none of English's. The imperative is the act: *Muestra
a Pixel.* selects Pixel, the object mark *a* set aside as the lexicon sets it aside. *Muestro a
Pixel* is a saying, because *muestro* is no act word: the speaker's own verb form has a subject.

```ttdb-grammar
kind: acts
lang: es
act: muestra | select
act: muéstrame | select
act: ve a | select
act: llévame a | select
act: ilumina | highlight
act: vuelve a leer | reread
ref: eso | answer
ref: esto | answer
```

---

@LAT95LON0 | created:1790035200 | updated:1790035200 | relates:refines@LAT0LON0,supports@LAT85LON0
[ew]
conf:210
rev:0
sal:170
touched:1790035200
[/ew]

```ttdb-include
file: README.md
```

---

@LAT-30.2LON125.5 | created:1797210000 | updated:1797220800 | relates:is_a@LAT-29.1LON128,has@LAT38.1LON118.9,has@LAT18.7LON147.9
[ew]
conf:170
rev:2
sal:1
touched:1797242400
[/ew]

**lounge**

```ttdb-term
class: thing
lemma: lounge
forms: lounge
seen: 4
asked: 0
belief: is_a | song | + | 1 0 | 170
belief: has | verse | + | 1 0 | 170
belief: has | bridge | + | 1 0 | 170
```

---

@LAT-29.1LON128 | created:1797210000 | updated:1797235200 | relates:
[ew]
conf:128
rev:0
sal:3
touched:1797235200
[/ew]

**song**

```ttdb-term
class: thing
lemma: song
forms: song
seen: 3
asked: 0
```

---

@LAT2.8LON-84.1 | created:1797210000 | updated:1797235200 | relates:
[ew]
conf:170
rev:0
sal:5
touched:1797235200
[/ew]

**is_a**

```ttdb-term
class: vector
lemma: is_a
forms: is_a
seen: 5
frames: 4 0 | 0 0
asked: 0
```

---

@LAT90LON1 | created:1797210000 | updated:1797210000 | relates:perceives@LAT-30.2LON125.5,perceives@LAT2.8LON-84.1,perceives@LAT-29.1LON128

**Episode 1 — typed**

```ttdb-episode
source: typed
at: 1797210000
said: 1 | Lounge is a song.
shape: 1 | [lounge] {is} [a song].
percept: 1 | lounge | is_a | song | + | -
```

---

@LAT-33.2LON124.1 | created:1797213600 | updated:1797238800 | relates:sing@LAT-30.2LON125.5,sing@LAT-26.4LON130.9,sing@LAT-26.9LON125.4
[ew]
conf:170
rev:3
sal:3
touched:1797238800
[/ew]

**verbalizer**

```ttdb-term
class: thing
lemma: verbalizer
forms: verbalizer
seen: 3
asked: 0
belief: sing | lounge | + | 1 0 | 170
belief: sing | shanty | + | 1 0 | 170
belief: sing | weave | + | 1 0 | 170
```

---

@LAT6.6LON-92.7 | created:1797213600 | updated:1797238800 | relates:
[ew]
conf:170
rev:0
sal:3
touched:1797238800
[/ew]

**sing**

```ttdb-term
class: vector
lemma: sing
forms: sings
seen: 3
frames: 3 0 | 0 0
asked: 0
```

---

@LAT90LON2 | created:1797213600 | updated:1797213600 | relates:perceives@LAT-33.2LON124.1,perceives@LAT6.6LON-92.7,perceives@LAT-30.2LON125.5

**Episode 2 — typed**

```ttdb-episode
source: typed
at: 1797213600
said: 1 | The Verbalizer sings Lounge.
shape: 1 | [the verbalizer] {sings} [lounge].
percept: 1 | verbalizer | sing | lounge | + | -
```

---

@LAT35.8LON116.2 | created:1797217200 | updated:1797217200 | relates:is_a@LAT38.1LON118.9
[ew]
conf:170
rev:1
sal:0
touched:1797228000
[/ew]

**moon**

```ttdb-term
class: thing
lemma: moon
forms: moon
seen: 1
asked: 0
belief: is_a | verse | + | 1 0 | 170
```

---

@LAT38.1LON118.9 | created:1797217200 | updated:1797220800 | relates:
[ew]
conf:128
rev:0
sal:0
touched:1797242400
[/ew]

**verse**

```ttdb-term
class: thing
lemma: verse
forms: verse
seen: 2
asked: 0
```

---

@LAT19.2LON145.4 | created:1797217200 | updated:1797217200 | relates:is_a@LAT18.7LON147.9
[ew]
conf:170
rev:1
sal:0
touched:1797228000
[/ew]

**velvet**

```ttdb-term
class: thing
lemma: velvet
forms: velvet
seen: 1
asked: 0
belief: is_a | bridge | + | 1 0 | 170
```

---

@LAT18.7LON147.9 | created:1797217200 | updated:1797220800 | relates:
[ew]
conf:128
rev:0
sal:0
touched:1797242400
[/ew]

**bridge**

```ttdb-term
class: thing
lemma: bridge
forms: bridge
seen: 2
asked: 0
```

---

@LAT90LON3 | created:1797217200 | updated:1797217200 | relates:perceives@LAT35.8LON116.2,perceives@LAT2.8LON-84.1,perceives@LAT38.1LON118.9,perceives@LAT19.2LON145.4,perceives@LAT18.7LON147.9

**Episode 3 — typed**

```ttdb-episode
source: typed
at: 1797217200
said: 1 | Moon is a verse.
said: 2 | Velvet is a bridge.
shape: 1 | [moon] {is} [a verse].
shape: 2 | [velvet] {is} [a bridge].
percept: 1 | moon | is_a | verse | + | -
percept: 2 | velvet | is_a | bridge | + | -
```

---

@LAT-53.2LON-168.8 | created:1797220800 | updated:1797242400 | relates:
[ew]
conf:170
rev:0
sal:6
touched:1797242400
[/ew]

**has**

```ttdb-term
class: vector
lemma: has
forms: has
seen: 6
frames: 3 0 | 0 0
asked: 0
```

---

@LAT90LON4 | created:1797220800 | updated:1797220800 | relates:perceives@LAT-30.2LON125.5,perceives@LAT-53.2LON-168.8,perceives@LAT38.1LON118.9,perceives@LAT18.7LON147.9

**Episode 4 — typed**

```ttdb-episode
source: typed
at: 1797220800
said: 1 | Lounge has a verse.
said: 2 | Lounge has a bridge.
shape: 1 | [lounge] {has} [a verse].
shape: 2 | [lounge] {has} [a bridge].
percept: 1 | lounge | has | verse | + | -
percept: 2 | lounge | has | bridge | + | -
```

---

@LAT-26.4LON130.9 | created:1797224400 | updated:1797231600 | relates:is_a@LAT-29.1LON128,has@LAT-28LON132.7,has@LAT-28.3LON131.4
[ew]
conf:170
rev:2
sal:2
touched:1797242400
[/ew]

**shanty**

```ttdb-term
class: thing
lemma: shanty
forms: shanty
seen: 4
asked: 0
belief: is_a | song | + | 1 0 | 170
belief: has | chorus | + | 1 0 | 170
belief: has | storm | + | 1 0 | 170
```

---

@LAT90LON5 | created:1797224400 | updated:1797224400 | relates:perceives@LAT-26.4LON130.9,perceives@LAT2.8LON-84.1,perceives@LAT-29.1LON128

**Episode 5 — typed**

```ttdb-episode
source: typed
at: 1797224400
said: 1 | Shanty is a song.
shape: 1 | [shanty] {is} [a song].
percept: 1 | shanty | is_a | song | + | -
```

---

@LAT90LON6 | created:1797228000 | updated:1797228000 | relates:perceives@LAT-33.2LON124.1,perceives@LAT6.6LON-92.7,perceives@LAT-26.4LON130.9

**Episode 6 — typed**

```ttdb-episode
source: typed
at: 1797228000
said: 1 | The Verbalizer sings Shanty.
shape: 1 | [the verbalizer] {sings} [shanty].
percept: 1 | verbalizer | sing | shanty | + | -
```

---

@LAT-28LON132.7 | created:1797231600 | updated:1797231600 | relates:
[ew]
conf:128
rev:0
sal:0
touched:1797242400
[/ew]

**chorus**

```ttdb-term
class: thing
lemma: chorus
forms: chorus
seen: 1
asked: 0
```

---

@LAT-28.3LON131.4 | created:1797231600 | updated:1797231600 | relates:
[ew]
conf:128
rev:0
sal:0
touched:1797242400
[/ew]

**storm**

```ttdb-term
class: thing
lemma: storm
forms: storm
seen: 1
asked: 0
```

---

@LAT90LON7 | created:1797231600 | updated:1797231600 | relates:perceives@LAT-26.4LON130.9,perceives@LAT-53.2LON-168.8,perceives@LAT-28LON132.7,perceives@LAT-28.3LON131.4

**Episode 7 — typed**

```ttdb-episode
source: typed
at: 1797231600
said: 1 | Shanty has a chorus.
said: 2 | Shanty has a storm.
shape: 1 | [shanty] {has} [a chorus].
shape: 2 | [shanty] {has} [a storm].
percept: 1 | shanty | has | chorus | + | -
percept: 2 | shanty | has | storm | + | -
```

---

@LAT-26.9LON125.4 | created:1797235200 | updated:1797242400 | relates:is_a@LAT-29.1LON128,has@LAT-25.9LON123.2,has@LAT-26LON123.9
[ew]
conf:170
rev:2
sal:4
touched:1797242400
[/ew]

**weave**

```ttdb-term
class: thing
lemma: weave
forms: weave
seen: 4
asked: 0
belief: is_a | song | + | 1 0 | 170
belief: has | star | + | 1 0 | 170
belief: has | giant | + | 1 0 | 170
```

---

@LAT90LON8 | created:1797235200 | updated:1797235200 | relates:perceives@LAT-26.9LON125.4,perceives@LAT2.8LON-84.1,perceives@LAT-29.1LON128

**Episode 8 — typed**

```ttdb-episode
source: typed
at: 1797235200
said: 1 | Weave is a song.
shape: 1 | [weave] {is} [a song].
percept: 1 | weave | is_a | song | + | -
```

---

@LAT90LON9 | created:1797238800 | updated:1797238800 | relates:perceives@LAT-33.2LON124.1,perceives@LAT6.6LON-92.7,perceives@LAT-26.9LON125.4

**Episode 9 — typed**

```ttdb-episode
source: typed
at: 1797238800
said: 1 | The Verbalizer sings Weave.
shape: 1 | [the verbalizer] {sings} [weave].
percept: 1 | verbalizer | sing | weave | + | -
```

---

@LAT-25.9LON123.2 | created:1797242400 | updated:1797242400 | relates:
[ew]
conf:128
rev:0
sal:1
touched:1797242400
[/ew]

**star**

```ttdb-term
class: thing
lemma: star
forms: star
seen: 1
asked: 0
```

---

@LAT-26LON123.9 | created:1797242400 | updated:1797242400 | relates:
[ew]
conf:128
rev:0
sal:1
touched:1797242400
[/ew]

**giant**

```ttdb-term
class: thing
lemma: giant
forms: giant
seen: 1
asked: 0
```

---

@LAT90LON10 | created:1797242400 | updated:1797242400 | relates:perceives@LAT-26.9LON125.4,perceives@LAT-53.2LON-168.8,perceives@LAT-25.9LON123.2,perceives@LAT-26LON123.9

**Episode 10 — typed**

```ttdb-episode
source: typed
at: 1797242400
said: 1 | Weave has a star.
said: 2 | Weave has a giant.
shape: 1 | [weave] {has} [a star].
shape: 2 | [weave] {has} [a giant].
percept: 1 | weave | has | star | + | -
percept: 2 | weave | has | giant | + | -
```

---

@LAT26LON60 | created:1798329600 | updated:1798329600 | type:scene | relates:part_of@LAT60LON60,sings@LAT44LON60,sings@LAT36LON82,sings@LAT16LON82,sings@LAT8LON60,sings@LAT16LON38,sings@LAT36LON38,played_by@LAT26LON68,shows@LAT-6LON20,shows@LAT-11LON26,shows@LAT-6LON32,shows@LAT-11LON38,shows@LAT-6LON44,shows@LAT-11LON50,shows@LAT-6LON56,shows@LAT-11LON62,shows@LAT-6LON68,shows@LAT-11LON74,shows@LAT-6LON80,shows@LAT-11LON86
[ew]
conf:150
rev:0
sal:96
touched:1798329600
[/ew]

**LOUNGE**
src: engine/song_template.c in the [Verbalizer](https://antfriend.github.io/verbalizer/), arranged here at full length

Press **play the scene** to hear it: four minutes and twenty-two seconds, and the globe turns to
each part of the song as it is sung. Touch the globe and the song pauses with it; **resume** goes on
from the same note. You can also [open the recording by itself](../sounds/lounge.MP3).
The other songs are in [the song list](lat60lon60).

It is also a play. *Last Call at the Blink* is acted in twelve shots by [a cast of eyeballs](lat26lon68),
who move with the notes.

On the FM-1, LOUNGE is eight bars that go round until you change something. It comes with six
chord sheets, each with a tune of its own, and this version sings all six:

| | Sheet | What happens | Shot |
|---|---|---|---|
| 1 | [MOON](lat44lon60) | intro: the bass, then the choir | [The street](lat-6lon20) |
| 2 | MOON | first verse | [The crooner](lat-11lon26) |
| 3 | MOON | second verse, on other words | [Table five](lat-6lon32) |
| 4 | [VELVET](lat36lon82) | the bridge | [Velvet](lat-11lon38) |
| 5 | MOON | third verse | [The rose](lat-6lon44) |
| 6 | [NEON](lat8lon60) | scat | [The neon](lat-11lon50) |
| 7 | [MARTINI](lat16lon38) | scat, swung harder | [The martini](lat-6lon56) |
| 8 | [SMOKE](lat16lon82) | F minor | [The smoke](lat-11lon62) |
| 9 | [RAIN](lat36lon38) | back to F major | [The rain](lat-6lon68) |
| 10 | VELVET | the bridge, up a semitone at its end | [Under one umbrella](lat-11lon74) |
| 11 | MOON | last verse, in F sharp | [The rooftop](lat-6lon80) |
| 12 | VELVET | coda, slowing to a stop | [Last call](lat-11lon86) |

All four voices are the Verbalizer's own engine: a bass, a choir of two and a lead. Nothing was
added but two decibels of volume. The score is in [the next record](lat26lon52).

```ttdb-scene
advance: hold
audio_path: ../sounds/lounge.MP3

step: intro   | do: select | target: @LAT-6LON20  | hold_ms: 22058 | caption: Intro. The bass alone for four bars, then the choir comes in under it.
step: verse1  | do: select | target: @LAT-11LON26 | hold_ms: 21818 | caption: First verse: MOON, the tune LOUNGE opens with, in F.
step: verse2  | do: select | target: @LAT-6LON32  | hold_ms: 21819 | caption: Second verse: the same tune, sung on MAMA, OH and WHY.
step: bridge  | do: select | target: @LAT-11LON38 | hold_ms: 21818 | caption: The bridge: VELVET starts away from home, on G minor, and works its way back.
step: verse3  | do: select | target: @LAT-6LON44  | hold_ms: 21818 | caption: MOON again, with its first words.
step: scat1   | do: select | target: @LAT-11LON50 | hold_ms: 21818 | caption: The lead scats on LA and DOO, and the choir joins in on DOO.
step: scat2   | do: select | target: @LAT-6LON56  | hold_ms: 21818 | caption: The scat goes on over MARTINI, in the hardest swing LOUNGE has.
step: dark    | do: select | target: @LAT-11LON62 | hold_ms: 21818 | caption: SMOKE turns the key to F minor. The groove straightens and the echo deepens.
step: rain    | do: select | target: @LAT-6LON68  | hold_ms: 21819 | caption: RAIN brings the major key back, with an easy groove.
step: bridge2 | do: select | target: @LAT-11LON74 | hold_ms: 21818 | caption: The bridge once more. Its last bar moves up a semitone.
step: verse4  | do: select | target: @LAT-6LON80  | hold_ms: 21818 | caption: Last verse: MOON in F sharp, on a shuffle.
step: coda    | do: select | target: @LAT-11LON86 | hold_ms: 22260 | caption: Coda: VELVET slows down and stops on its home note.
```

---

@LAT26LON52 | created:1798329600 | updated:1798329600 | relates:refines@LAT26LON60
[ew]
conf:150
rev:0
sal:48
touched:1798329600
[/ew]

**LOUNGE: the score**
src: host/verbalize.c in the [Verbalizer's repository](https://github.com/antfriend/MVAVE-FM1-Verbalizer) says what each line does

This is what the recording was made from, line for line. Save the block as `lounge.txt` and, with
the Verbalizer's `verbalize` built, run:

```
verbalize lounge.txt lounge.wav 44100
ffmpeg -i lounge.wav -af volume=2dB -c:a libmp3lame -b:a 160k lounge.MP3
```

A `template` line turns one of LOUNGE's settings, as its knobs do on the FM-1, and `wait` lets the
song play for so many milliseconds. Eight bars at 88 beats a minute last 21,818. Each change is made
60 milliseconds before the bar line, so the new part is in place for its first note.

```verbalizer-score
wait 240

# 1. Intro: MOON's chords, the bass alone, then the choir
template lounge
template lead 0
template groove 1
mute 2 on
mute 3 on
arrange
wait 10849
mute 2 off
mute 3 off
wait 10909

# 2. Verse: MOON
template lead 1
template groove 2
wait 21818

# 3. Verse: MOON, other words
template lead 2
wait 21819

# 4. Bridge: VELVET
template chords 1
template lead 1
template groove 1
wait 21818

# 5. Verse: MOON
template chords 0
template groove 2
wait 21818

# 6. Scat: NEON, the choir on DOO
template chords 3
template lead 3
template groove 3
template backing 18
wait 21818

# 7. Scat: MARTINI
template chords 4
template groove 4
wait 21818

# 8. The dark part: SMOKE, in F minor, deeper echo
template lounge
template chords 2
template lead 2
template groove 0
template echo 5
wait 21818

# 9. RAIN: back to major
template chords 5
template lead 1
template groove 1
template echo 3
wait 21819

# 10. Bridge: VELVET, its last bar already up a semitone
template chords 1
template groove 2
wait 19091
template key 6
wait 2727

# 11. Last verse: MOON, in F sharp
template chords 0
template groove 3
wait 21818

# 12. Coda: VELVET, slowing, stopped on its tonic
template chords 1
template lead 2
template groove 1
wait 10909
tempo 82
wait 2927
tempo 74
wait 3243
tempo 60
wait 4060
mute 1 on
mute 2 on
mute 3 on
mute 4 on
wait 1200
arrange off
```

---

@LAT44LON60 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**MOON**
src: engine/song_template.c in the Verbalizer

LOUNGE's first sheet, and the one the song keeps coming home to: rounds 1, 2, 3, 5 and 11. The last
time, everything is a semitone higher.

```
FM7  Dm7  Gm7  C7
FM7  Dm7  Gm7  C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT36LON82 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**VELVET**
src: engine/song_template.c in the Verbalizer

The bridge, in rounds 4 and 10, and the coda. It starts on the second chord of the key and not the
first. Its tune comes to rest on the home note in bar seven, and that is where the song stops.
In round 10 the last chord is C♯7, which leads into F sharp.

```
Gm7  C7  FM7  FM7
Gm7  C7  FM7  C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT16LON82 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**SMOKE**
src: engine/song_template.c in the Verbalizer

The only sheet in a minor key, in round 8. The groove is straight and the echo is at its deepest
in the song.

```
Fm7   Bbm7  Eb7  AbM7
DbM7  Bbm7  C7   Fm7
```

Part of [LOUNGE](lat26lon60).

---

@LAT8LON60 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**NEON**
src: engine/song_template.c in the Verbalizer

Round 6, the first half of the scat. Eb7 and D7 come from outside the key.

```
FM7  Eb7  FM7  D7
Gm7  C7   FM7  C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT16LON38 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**MARTINI**
src: engine/song_template.c in the Verbalizer

Round 7, the second half of the scat: two chords rocking back and forth, then a walk home by
fourths.

```
FM7  BbM7  FM7  BbM7
Am7  D7    Gm7  C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT36LON38 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**RAIN**
src: engine/song_template.c in the Verbalizer

Round 9, straight after SMOKE. In its fourth bar the B flat chord turns minor.

```
FM7  Am7  BbM7  Bbm7
FM7  Dm7  Gm7   C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT26LON68 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:56
touched:1798329600
[/ew]

**Last Call at the Blink: the cast**
src: tools/lounge_stage.mjs

![The cast: Lash, Velvet, Ooh, Aah, Walker, Moon, Smoke, Neon, an Olive and Rain](stage/lounge/00-the-cast.svg)

LOUNGE is acted, in twelve shots, by the eyeballs of a small club called The Blink:

- **Lash**, the lead: a crooner, all pompadour and feeling.
- **Velvet**, who comes in with the sheet of the same name.
- **Ooh** and **Aah**, the choir.
- **Walker**, the bass, who walks everywhere.
- **Moon**, **Neon**, **the Olive**, **Smoke** and **Rain**, each named for a chord sheet. The Olive
  belongs to MARTINI.

They move with the notes. The singer's pupil widens on every note of the tune, the choir sway
until they sing, and Walker plucks a string for each note of the bass.

The story starts on [the street](lat-6lon20), or press play on [LOUNGE](lat26lon60). SHANTY has
[a cast of its own](lat26lon148).

---

@LAT-6LON20 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-11LON26
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 1: THE STREET**
src: tools/lounge_stage.mjs

![A city at night. The moon opens its eye, a neon sign stutters on, and a bass player walks to work](stage/lounge/01-the-street.svg)

```
EXT. A CITY, LONG AFTER DARK

One low note, then another. Somebody is walking to work.
Over the rooftops a big pale lid lifts. MOON.

A neon sign stutters. THE BL. THE BLINK. Dark again.

WALKER comes along the pavement, a double bass
at one shoulder, playing as they go.

OOH and AAH arrive, arm in arm, already singing.

They all look up at the sign. It makes up its mind.
```

Sung to [MOON](lat44lon60). Next: [THE CROONER](lat-11lon26).

---

@LAT-11LON26 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-6LON32
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 2: THE CROONER**
src: tools/lounge_stage.mjs

![The curtain parts on a single light, a microphone, and an eyeball in a bow tie](stage/lounge/02-the-crooner.svg)

```
INT. THE BLINK, NIGHT

A curtain. It parts. One light, one microphone,
one eyeball in a bow tie with its lid down.

The lid goes up. LASH.

    LASH
        Hello, you.

OOH and AAH blush at exactly the same time.

SLOW PUSH IN. Lash sings to the left side of the room.
Lash sings to the right side of the room.
```

Sung to [MOON](lat44lon60). Next: [TABLE FIVE](lat-6lon32).

---

@LAT-6LON32 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-11LON38
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 3: TABLE FIVE**
src: tools/lounge_stage.mjs

![He sings to an empty chair with a rose on the table, and the moon watches through the window](stage/lounge/03-table-five.svg)

```
INT. THE BLINK, THE SAME NIGHT

A second light, on a table for two. A candle. A rose.
A little card: RESERVED. The chair is empty.

    LASH
        (to the chair)
        Oh, why?

The chair does not say.

At the window, MOON has seen this before.
One tear in here. One tear out there.
```

Sung to [MOON](lat44lon60). Next: [VELVET](lat-11lon38).

---

@LAT-11LON38 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT36LON82,then@LAT-6LON44
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 4: VELVET**
src: tools/lounge_stage.mjs

![The door opens on a silhouette. The light comes up: long lashes, a rose, a velvet gown](stage/lounge/04-velvet.svg)

```
INT. THE BLINK, THE DOOR

The door is open. Light behind it. A SHAPE in the light.
A hand on a hip.

The light comes up. A rose. A gown. A lid like a stage curtain.

    VELVET
        (opening it, slowly)

SPLIT SCREEN: LASH, pupil the size of a pin.
OOH, pupil the size of a pin.

VELVET winks. Or blinks. With one eye, who can say?
```

Sung to [VELVET](lat36lon82). Next: [THE ROSE](lat-6lon44).

---

@LAT-6LON44 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-11LON50
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 5: THE ROSE**
src: tools/lounge_stage.mjs

![Lash sings across the table to Velvet, who looks away, then looks back, and takes the rose](stage/lounge/05-the-rose.svg)

```
INT. THE BLINK, TABLE FIVE

LASH, across the candles, holding out the rose. Sweating.

VELVET looks at the wall. The wall is fascinating.
VELVET looks at LASH. No: the wall.

    LASH
        Hello, you.

MOON leans in at the window.

VELVET takes the rose. Hearts, where the pupils were.
```

Sung to [MOON](lat44lon60). Next: [THE NEON](lat-11lon50).

---

@LAT-11LON50 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT8LON60,then@LAT-6LON56
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 6: THE NEON**
src: tools/lounge_stage.mjs

![The sign over the bar opens its eye, the floor lights up, and everybody scats](stage/lounge/06-the-neon.svg)

```
INT. THE BLINK, THE DANCE FLOOR

The sign over the bar OPENS ITS EYE. NEON.
The floor lights up. A new colour on every bar.

    OOH
        DOO!

    AAH
        LA!

Nobody is using words any more. Nobody misses them.
Stars in everyone. NEON's eye goes round and round.
```

Sung to [NEON](lat8lon60). Next: [THE MARTINI](lat-6lon56).

---

@LAT-6LON56 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT16LON38,then@LAT-11LON62
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 7: THE MARTINI**
src: tools/lounge_stage.mjs

![An olive with an eye goes round and round a glass, and the whole room begins to lean](stage/lounge/07-the-martini.svg)

```
INT. THE BLINK, THE BAR

A glass as tall as a door. In it, on a stick, THE OLIVE,
with a red eye, sliding from side to side.

The room leans left. The room leans right.
The bottles are managing. Only just.

    LASH
        Hic!

    VELVET
        (with dignity)
        Hic.

Three spirals, turning together.
```

Sung to [MARTINI](lat16lon38). Next: [THE SMOKE](lat-11lon62).

---

@LAT-11LON62 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT16LON82,then@LAT-6LON68
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 8: THE SMOKE**
src: tools/lounge_stage.mjs

![The lights go green. A coil of smoke with a jealous eye winds round Velvet and takes her out of the room](stage/lounge/08-the-smoke.svg)

```
INT. THE BLINK, LATER. THE LIGHT GOES GREEN

It comes in low, and it has an eye. SMOKE.
A ring of it closes round VELVET. Then another.

    LASH
        Why?

CUT-IN, SLASHED ACROSS THE FRAME: eye to eye.

LASH reaches. SMOKE is not a thing you can hold.
The ring drifts up and away, with VELVET in it.

One spotlight. One tear.
```

Sung to [SMOKE](lat16lon82). Next: [THE RAIN](lat-6lon68).

---

@LAT-6LON68 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT36LON38,then@LAT-11LON74
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 9: THE RAIN**
src: tools/lounge_stage.mjs

![Lash stands under a street lamp in the rain. The rain cloud weeps for him. Then, an umbrella](stage/lounge/09-the-rain.svg)

```
EXT. THE STREET, RAIN

LASH, under a lamp. No hat, no coat, no hurry.
Up above, a cloud is crying harder than Lash is. RAIN.

    LASH
        (eye shut)
        Hello, you.

The edge of something red slides into the picture.

It stops raining on LASH. Only on LASH.
LASH looks up. An umbrella. LASH looks along it.

VELVET.
```

Sung to [RAIN](lat36lon38). Next: [UNDER ONE UMBRELLA](lat-11lon74).

---

@LAT-11LON74 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT36LON82,then@LAT-6LON80
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 10: UNDER ONE UMBRELLA**
src: tools/lounge_stage.mjs

![The rain stops. They dance under one umbrella, and at the key change their feet leave the ground](stage/lounge/10-under-one-umbrella.svg)

```
EXT. THE STREET, THE RAIN OVER

Two eyeballs, one umbrella. They dance.
They change places. They change back.

Fireflies. MOON looks away, politely, and then does not.

The key goes up a semitone.
So does the umbrella.

    LASH and VELVET
        (looking down)
        Oh!

Their feet have left the ground.
```

Sung to [VELVET](lat36lon82). Next: [THE ROOFTOP](lat-6lon80).

---

@LAT-6LON80 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-11LON86
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 11: THE ROOFTOP**
src: tools/lounge_stage.mjs

![The whole club sings on a rooftop in front of an enormous moon. Even the smoke has come to say sorry](stage/lounge/11-the-rooftop.svg)

```
EXT. THE ROOF OF THE BLINK, NIGHT

The largest MOON there has ever been, and in front of it,
in a line, everybody.

    OOH
        Ooh!

    AAH
        Aah!

Something curls out of the chimney. SMOKE,
very small now, and sorry. They make room.

A star falls. Another. MOON is not crying.
MOON has something in its eye.
```

Sung to [MOON](lat44lon60). Next: [LAST CALL](lat-11lon86).

---

@LAT-11LON86 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT36LON82
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 12: LAST CALL**
src: tools/lounge_stage.mjs

![The club closes, light by light. Two eyes at table five lean together and shut](stage/lounge/12-last-call.svg)

```
INT. THE BLINK, CLOSING TIME

Chairs up. WALKER tips along to the door, still playing.
The sign goes out.

Table five. The card is gone. One candle.

    LASH and VELVET
        (slower, and slower)

The lights go down. They lean, until they are leaning
on each other. One lid shuts. The other lid shuts.

At the window, MOON shuts too.

                                                GOOD NIGHT
```

Sung to [VELVET](lat36lon82). Back to [LOUNGE](lat26lon60).

---

@LAT26LON140 | created:1798329600 | updated:1798329600 | type:scene | relates:part_of@LAT60LON60,sings@LAT44LON140,sings@LAT36LON162,sings@LAT16LON162,sings@LAT8LON140,sings@LAT16LON118,sings@LAT36LON118,played_by@LAT26LON148,shows@LAT-6LON100,shows@LAT-10LON107,shows@LAT-5LON114,shows@LAT-10LON121,shows@LAT-5LON128,shows@LAT-10LON135,shows@LAT-5LON142,shows@LAT-10LON149,shows@LAT-5LON156,shows@LAT-10LON163,shows@LAT-5LON170,shows@LAT-10LON177
[ew]
conf:150
rev:0
sal:96
touched:1798329600
[/ew]

**SHANTY**
src: engine/song_template.c in the [Verbalizer](https://antfriend.github.io/verbalizer/), arranged here at full length

Press **play the scene** to hear it: three minutes and fifty-three seconds, and the globe turns to
each part of the song as it is sung. Touch the globe and the song pauses with it; **resume** goes on
from the same note. You can also [open the recording by itself](../sounds/shanty.MP3).
The other songs are in [the song list](lat60lon60).

It is also a play. *The Eye of the Storm* is acted in twelve shots by [a cast of eyeballs](lat26lon148),
who move with the notes.

SHANTY is what PLAY plays on a fresh FM-1: eight bars that go round until you change something. The
bass goes oom-pah, a crew of two chants HO, and the lead calls for three bars and lets the crew
answer in the fourth. This version sings all six of its chord sheets:

| | Sheet | What happens | Shot |
|---|---|---|---|
| 1 | [BOSUN](lat44lon140) | intro: the bass, then the crew | [Cold open](lat-6lon100) |
| 2 | BOSUN | first verse | [Heave ho](lat-10lon107) |
| 3 | [TIDE](lat36lon162) | second verse | [The swell](lat-5lon114) |
| 4 | BOSUN | third verse, other words | [Hello, you](lat-10lon121) |
| 5 | [HARBOR](lat8lon140) | the chorus, a jig in A major | [The jig](lat-5lon128) |
| 6 | [ANCHOR](lat16lon162) | hauling | [Haul](lat-10lon135) |
| 7 | BOSUN | fourth verse | [Something out there](lat-5lon142) |
| 8 | [GALE](lat16lon118) | the storm, faster | [The eye of the storm](lat-10lon149) |
| 9 | [LANTERN](lat36lon118) | the calm, slower | [The lantern](lat-5lon156) |
| 10 | HARBOR | the chorus | [Home light](lat-10lon163) |
| 11 | BOSUN | last verse, in B minor | [Into the sun](lat-5lon170) |
| 12 | TIDE | coda, slowing to a stop | [Iris out](lat-10lon177) |

All four voices are the Verbalizer's own engine. Nothing was added but 2.8 decibels of volume. The
score is in [the next record](lat26lon132).

```ttdb-scene
advance: hold
audio_path: ../sounds/shanty.MP3

step: intro   | do: select | target: @LAT-6LON100  | hold_ms: 19440 | caption: Intro. The bass alone for four bars, then the crew comes in under it.
step: verse1  | do: select | target: @LAT-10LON107 | hold_ms: 19200 | caption: First verse: BOSUN, the tune SHANTY opens with, in A minor. The lead calls HEAVE HO, AWAY, and in every fourth bar the crew answers.
step: verse2  | do: select | target: @LAT-5LON114  | hold_ms: 19200 | caption: Second verse: TIDE, the same call over chords that rise to C and fall back.
step: verse3  | do: select | target: @LAT-10LON121 | hold_ms: 19200 | caption: BOSUN again, on other words: HELLO, YOU and WHY.
step: chorus1 | do: select | target: @LAT-5LON128  | hold_ms: 19200 | caption: The chorus: HARBOR turns to A major, and the march becomes a jig.
step: haul    | do: select | target: @LAT-10LON135 | hold_ms: 19200 | caption: ANCHOR, for hauling: the crew sings on every off-beat.
step: verse4  | do: select | target: @LAT-5LON142  | hold_ms: 19200 | caption: BOSUN with its first words and its first groove.
step: storm   | do: select | target: @LAT-10LON149 | hold_ms: 17778 | caption: GALE, the storm: faster, the crew twice as busy, the echo deeper.
step: calm    | do: select | target: @LAT-5LON156  | hold_ms: 20869 | caption: LANTERN, the calm after it: slower, in A major, on LA and DOO.
step: chorus2 | do: select | target: @LAT-10LON163 | hold_ms: 19200 | caption: The chorus once more, back at the marching pace.
step: verse5  | do: select | target: @LAT-5LON170  | hold_ms: 18462 | caption: Last verse: BOSUN up a tone, in B minor, and a little quicker.
step: coda    | do: select | target: @LAT-10LON177 | hold_ms: 22151 | caption: Coda: TIDE slows down, and the crew's long chord ends it.
```

---

@LAT26LON132 | created:1798329600 | updated:1798329600 | relates:refines@LAT26LON140
[ew]
conf:150
rev:0
sal:48
touched:1798329600
[/ew]

**SHANTY: the score**
src: host/verbalize.c in the [Verbalizer's repository](https://github.com/antfriend/MVAVE-FM1-Verbalizer) says what each line does

What the recording was made from, line for line, as [LOUNGE's](lat26lon52) was. Save the block as
`shanty.txt` and run:

```
verbalize shanty.txt shanty.wav 44100
ffmpeg -i shanty.wav -af volume=2.8dB -c:a libmp3lame -b:a 160k shanty.MP3
```

Eight bars at 100 beats a minute last 19,200 milliseconds. The storm goes at 108, the calm at 92 and
the last verse at 104.

```verbalizer-score
wait 240

# 1. Intro: BOSUN's chords, the bass alone, then the crew
template shanty
template lead 0
template groove 0
mute 2 on
mute 3 on
arrange
wait 9540
mute 2 off
mute 3 off
wait 9600

# 2. Verse: BOSUN
template lead 1
template groove 1
wait 19200

# 3. Verse: TIDE
template chords 1
wait 19200

# 4. Verse: BOSUN, other words
template chords 0
template lead 2
wait 19200

# 5. Chorus: HARBOR, in A major, a jig
template chords 3
template lead 1
template groove 2
wait 19200

# 6. Hauling: ANCHOR
template chords 2
template lead 2
template groove 3
wait 19200

# 7. Verse: BOSUN
template chords 0
template lead 1
template groove 1
wait 19200

# 8. The storm: GALE, faster, deeper echo
template chords 4
template groove 4
template echo 5
tempo 108
wait 17778

# 9. The calm: LANTERN, slower, on LA and DOO
template chords 5
template lead 3
template groove 0
tempo 92
wait 20869

# 10. Chorus: HARBOR
template chords 3
template lead 1
template groove 2
template echo 3
tempo 100
wait 19200

# 11. Last verse: BOSUN, up a tone in B minor
template key 11
template chords 0
template groove 3
tempo 104
wait 18462

# 12. Coda: TIDE, slowing into the crew's last chord
template chords 1
template groove 1
tempo 100
wait 14400
tempo 84
wait 2857
tempo 66
wait 3696
mute 1 on
mute 2 on
mute 3 on
mute 4 on
wait 1200
arrange off
```

---

@LAT44LON140 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**BOSUN**
src: engine/song_template.c in the Verbalizer

SHANTY's first sheet, in rounds 1, 2, 4, 7 and 11. The last time, everything is a tone higher.

```
Am  Am  G   G
Am  Am  Em  Am
```

Part of [SHANTY](lat26lon140).

---

@LAT36LON162 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**TIDE**
src: engine/song_template.c in the Verbalizer

The second verse, in round 3, and the coda. The coda is in B minor, so its chords are Bm, D and A.

```
Am  C  G  Am
Am  C  G  Am
```

Part of [SHANTY](lat26lon140).

---

@LAT16LON162 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**ANCHOR**
src: engine/song_template.c in the Verbalizer

Round 6. The D is major, which brightens the minor key.

```
Am  D  Am  G
Am  D  Em  Am
```

Part of [SHANTY](lat26lon140).

---

@LAT8LON140 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**HARBOR**
src: engine/song_template.c in the Verbalizer

The chorus, in rounds 5 and 10: three major chords and the swing of a jig.

```
A  D  A  E
A  D  E  A
```

Part of [SHANTY](lat26lon140).

---

@LAT16LON118 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**GALE**
src: engine/song_template.c in the Verbalizer

The storm, in round 8. It ends on E, which wants to go home to A, and the calm is waiting there.

```
Am  F  G  Am
Am  F  G  E
```

Part of [SHANTY](lat26lon140).

---

@LAT36LON118 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**LANTERN**
src: engine/song_template.c in the Verbalizer

The calm, in round 9: long bass notes, and the lead on LA and DOO.

```
A  F♯m  D  E
A  F♯m  D  E
```

Part of [SHANTY](lat26lon140).

---

@LAT26LON148 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:56
touched:1798329600
[/ew]

**The Eye of the Storm: the cast**
src: tools/shanty_stage.mjs

![The cast of eyeballs: Iris, Port, Starboard, Fathom, Gale, Lantern and Harbor](stage/shanty/00-the-cast.svg)

SHANTY is acted, in twelve shots, by eyeballs. Each one belongs to a voice or a place in the song:

- **Captain Iris**, the lead: brave, loud, and easily moved.
- **Port** and **Starboard**, the crew: the two backing voices, sung on the left and on the right, with
  a red eye and a green one, as a ship's lamps are.
- **Fathom**, the bass, who lives underneath everything: an eyeball of
  [the Eyequarium](../toot_toot_toons/aquarium/index.html), grown as big as a harbor. In WEAVE it is the Leviathan.
- **Harbor**, a lighthouse. **Gale**, a storm. **Lantern**, a lantern.

They move with the notes. The captain's pupil widens on every note of the tune, the crew hop when
they sing, and *HO!* goes up in the bars where they answer.

The story starts at [the cold open](lat-6lon100), or press play on [SHANTY](lat26lon140).

---

@LAT-6LON100 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-10LON107
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 1: COLD OPEN**
src: tools/shanty_stage.mjs

![Black water. One enormous orange eye opens, and two sailors pop up in front of it](stage/shanty/01-cold-open.svg)

```
EXT. THE DEEP, BEFORE DAWN

Black water. Bubbles. One low voice counts the beat.
An eyelid the size of a house drags itself open. FATHOM.
It looks left. It looks right. It looks at us.

PORT and STARBOARD pop up into frame, hopping.

    PORT and STARBOARD
        Ho. Ho. Ho.

They notice who is behind them.

SMASH ZOOM. All three pupils: tiny, tiny, ENORMOUS.
```

Sung to [BOSUN](lat44lon140). Next: [HEAVE HO](lat-10lon107).

---

@LAT-10LON107 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-5LON114
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 2: HEAVE HO**
src: tools/shanty_stage.mjs

![On deck at dawn the captain calls the time, and the two sailors shout the answer](stage/shanty/02-heave-ho.svg)

```
EXT. THE DECK, SUNRISE

CAPTAIN IRIS, brow like a drawn sword, points left, then right.

    CAPTAIN IRIS
        Heave, ho, away now! Heave, ho!

    PORT and STARBOARD
        (stars in their eyes)
        HO!

PUSH IN on the captain. Again, and louder.

    PORT and STARBOARD
        HO!
```

Sung to [BOSUN](lat44lon140). Next: [THE SWELL](lat-5lon114).

---

@LAT-5LON114 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT36LON162,then@LAT-10LON121
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 3: THE SWELL**
src: tools/shanty_stage.mjs

![The ship climbs and falls on long waves; the captain is moved, the sailors are seasick](stage/shanty/03-the-swell.svg)

```
EXT. OPEN SEA, DAY

The ship climbs a hill of water, and slides down the back of it.
The captain gazes at the horizon. One noble tear.
Behind: PORT and STARBOARD, pupils in spirals.

    PORT
        (green)
        ho...

    STARBOARD
        (greener)
        ho...

The captain has not noticed. The captain is having a moment.
```

Sung to [TIDE](lat36lon162). Next: [HELLO, YOU](lat-10lon121).

---

@LAT-10LON121 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-5LON128
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 4: HELLO, YOU**
src: tools/shanty_stage.mjs

![The captain leans over the rail and meets the eye in the deep; they look at each other](stage/shanty/04-hello-you.svg)

```
EXT. THE RAIL, A PINK EVENING

The captain leans out. Something is rising alongside.

    CAPTAIN IRIS
        Hello? You?

FATHOM breaks the surface. IMPACT LINES.

    CAPTAIN IRIS
        (pupil the size of a pin)
        WHY?!

Neither moves. Then both blink, at the same moment.
A tear. A heart. Another heart.
```

Sung to [BOSUN](lat44lon140). Next: [THE JIG](lat-5lon128).

---

@LAT-5LON128 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT8LON140,then@LAT-10LON135
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 5: THE JIG**
src: tools/shanty_stage.mjs

![A lighthouse with an eye for a lamp; the captain and the sailors dance a jig on the quay](stage/shanty/05-harbor-jig.svg)

```
EXT. THE QUAY, HIGH NOON

A lighthouse stands over the town, and its lamp is an eye.
HARBOR has seen every ship there is. HARBOR is delighted.

All three hit the stones dancing.

    PORT and STARBOARD
        HO!

HARBOR, who cannot dance, blushes, and beams.
```

Sung to [HARBOR](lat8lon140). Next: [HAUL](lat-10lon135).

---

@LAT-10LON135 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT16LON162,then@LAT-5LON142
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 6: HAUL**
src: tools/shanty_stage.mjs

![All three haul on one rope, straining, until the anchor breaks the water](stage/shanty/06-haul.svg)

```
EXT. THE DECK, LATE LIGHT

One rope. Three eyeballs. Something very heavy.

    CAPTAIN IRIS
        Hello, you! Why, why, no, now!

Sweat. A vein. SPEED LINES. The rope does not care.
The captain's pupil CATCHES FIRE.

    PORT and STARBOARD
        HO!

SPLASH. The anchor flies. Nobody can believe it.
```

Sung to [ANCHOR](lat16lon162). Next: [SOMETHING OUT THERE](lat-5lon142).

---

@LAT-5LON142 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-10LON149
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 7: SOMETHING OUT THERE**
src: tools/shanty_stage.mjs

![Night watch. The captain sees something past the edge of the picture; the sailors begin to shake](stage/shanty/07-something-out-there.svg)

```
EXT. THE DECK, NIGHT

Quiet. A thin moon. The captain's eye slides to the right,
and stays there.

SPLIT SCREEN: PORT, trembling. STARBOARD, trembling.

The stars at the edge of the sky are going out.
Lightning, a long way off, with no sound.

    CAPTAIN IRIS
        (narrow)
        Heave. Ho.

A flame lights in the captain's pupil.
```

Sung to [BOSUN](lat44lon140). Next: [THE EYE OF THE STORM](lat-10lon149).

---

@LAT-10LON149 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT16LON118,then@LAT-5LON156
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 8: THE EYE OF THE STORM**
src: tools/shanty_stage.mjs

![The storm has an eye. It glares down at the little ship, and the captain glares back](stage/shanty/08-gale.svg)

```
EXT. THE STORM

The clouds turn. The clouds have a middle.
The middle OPENS. GALE.

    PORT and STARBOARD
        NO!

The ship is a toy. The eye follows it, left, right.

CUT-IN, SLASHED ACROSS THE FRAME: the captain, burning.
Eye to eye. Nobody blinks. NOBODY BLINKS.

GALE's pupil shrinks. The great lid shakes. One tear falls.
It was only ever lonely.
```

Sung to [GALE](lat16lon118). Next: [THE LANTERN](lat-5lon156).

---

@LAT-5LON156 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT36LON118,then@LAT-10LON163
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 9: THE LANTERN**
src: tools/shanty_stage.mjs

![After the storm, a small flame with an eye keeps watch while the sailors sleep and the captain weeps](stage/shanty/09-the-lantern.svg)

```
EXT. THE DECK, STILL WATER

No wind. A lantern swings from the boom, and it is awake.
PORT and STARBOARD sleep where they fell.

LANTERN looks at one, then the other, then the captain.

    CAPTAIN IRIS
        (barely)
        La, la, doo.

And now that no one can see, the captain cries.
LANTERN sees. LANTERN says nothing, warmly.
```

Sung to [LANTERN](lat36lon118). Next: [HOME LIGHT](lat-10lon163).

---

@LAT-10LON163 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT8LON140,then@LAT-5LON170
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 10: HOME LIGHT**
src: tools/shanty_stage.mjs

![Fireworks over the harbor: the lighthouse sees them home, and the deep one comes to the party](stage/shanty/10-home-light.svg)

```
EXT. THE QUAY, NIGHT

HARBOR sweeps the black water, weeping with worry,
and the beam finds them. FIREWORKS.

The jig again, faster in the heart than in the feet.
FATHOM has come to the party and is taking up the whole bay.

    EVERYBODY
        HO!
```

Sung to [HARBOR](lat8lon140). Next: [INTO THE SUN](lat-5lon170).

---

@LAT-5LON170 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-10LON177
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 11: INTO THE SUN**
src: tools/shanty_stage.mjs

![Sunrise. The captain charges at the camera with the crew at both shoulders](stage/shanty/11-into-the-sun.svg)

```
EXT. THE EDGE OF THE WORLD, SUNRISE

The key goes up a tone. So does everybody.

HERO SHOT. Cape. Sun. The captain RUNS AT THE CAMERA,
PORT at one shoulder, STARBOARD at the other.

    CAPTAIN IRIS
        Heave, ho, away now!

    PORT and STARBOARD
        HO!

Stars, flames, and tears, all in the same eye.
```

Sung to [BOSUN](lat44lon140). Next: [IRIS OUT](lat-10lon177).

---

@LAT-10LON177 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT36LON162
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 12: IRIS OUT**
src: tools/shanty_stage.mjs

![Sunset. Goodbyes, a long wave, and the picture closes down to the captain's eye, which closes too](stage/shanty/12-iris-out.svg)

```
EXT. THE DECK, SUNSET

FATHOM is going home. The captain waves,
and goes on waving after there is anyone to wave to.

The tune slows. PORT and STARBOARD lean in.

    PORT and STARBOARD
        (one long, soft note)
        Ho.

The dark closes to a circle, and the circle to an eye,
and the eye looks at us, and shuts.

                                                       FIN
```

Sung to [TIDE](lat36lon162). Back to [SHANTY](lat26lon140).

---

@LAT26LON-60 | created:1798416000 | updated:1798416000 | type:scene | relates:part_of@LAT60LON60,sings@LAT44LON-60,sings@LAT36LON-38,sings@LAT16LON-38,sings@LAT8LON-60,sings@LAT16LON-82,sings@LAT36LON-82,played_by@LAT26LON-52,shows@LAT-16LON-110,shows@LAT-23LON-105,shows@LAT-34LON-100,shows@LAT-50LON-92,shows@LAT-42LON-78,shows@LAT-54LON-70,shows@LAT-42LON-60,shows@LAT-28LON-54,shows@LAT-14LON-44,shows@LAT-21LON-32,shows@LAT-33LON-26,shows@LAT-17LON-19,shows@LAT-26LON-8,shows@LAT-36LON-2,shows@LAT-23LON6,shows@LAT-36LON12,shows@LAT-47LON20
[ew]
conf:150
rev:0
sal:96
touched:1798416000
[/ew]

**WEAVE**
src: engine/song_template.c in the [Verbalizer](https://antfriend.github.io/verbalizer/), arranged here at full length

Press **play the scene** to hear it: four minutes and forty-seven seconds, and the globe turns to
each part of the song as it is sung. Touch the globe and the song pauses with it; **resume** goes on
from the same note. You can also [open the recording by itself](../sounds/weave.MP3).
The other songs are in [the song list](lat60lon60).

It is also a space opera. *The Star in the Leviathan's Eye* is acted in seventeen shots by
[a cast of eyeballs](lat26lon-52). It has three ways of looking: from outside, face to face, and through
somebody's own eyes. When it changes from one to another, the globe turns from one record to the next.
[Toot Toot Toons](https://antfriend.github.io/toot_toot_toons/?toon=star-opera) shows it on a screen of its own.

On the FM-1, WEAVE is eight slow bars with a thread from each of the other songs in them. This version
goes through all six of its chord sheets and all five of its grooves:

| | Sheet | Groove | Beats a minute | Shots |
|---|---|---|---|---|
| 1 | [QUILT](lat36lon-82) | BRAID | 66 | [Star](lat-16lon-110), [Pulling back](lat-23lon-105) |
| 2 | [WARP](lat44lon-60) | THREAD | 66 | [Down](lat-34lon-100), [The Leviathan](lat-50lon-92) |
| 3 | [WEFT](lat36lon-38) | BRAID | 66 | [Through the water](lat-42lon-78), [Longing](lat-54lon-70) |
| 4 | [SHUTTLE](lat16lon-38) | KNOT | 80 | [The rising](lat-42lon-60), [Atop the waves](lat-28lon-54) |
| 5 | [SKEIN](lat16lon-82) | SWAY | 72 | [The crater](lat-14lon-44), [Astonishment](lat-21lon-32) |
| 6 | WARP | THREAD | 60 | [The snapshot](lat-33lon-26), [Down the tube](lat-17lon-19) |
| 7 | [LOOM](lat8lon-60) | SWAY | 72 | [The giant robot](lat-26lon-8), [The laboratory](lat-36lon-2) |
| 8 | QUILT | LACE | 76 | [The Homunculus](lat-23lon6) |
| 9 | SKEIN | BRAID | 66 | [The record](lat-36lon12) |
| 10 | QUILT | THREAD | 66 to 42 | [Into the eye](lat-47lon20) |

Every sound is the Verbalizer's: the four voices of the song, and over them a choir, four themes, the
sea, the thunder, the telescope, the camera, the toots and the Homunculus. They share one echo, and some
of the bass was taken out. The score is in [the next record](lat26lon-68).

```ttdb-scene
advance: hold
audio_path: ../sounds/weave.MP3

step: star              | do: select | target: @LAT-16LON-110 | hold_ms: 14785 | caption: QUILT, in A major. The Star's theme goes up a chord and stays at the top.
step: pulling_back      | do: select | target: @LAT-23LON-105 | hold_ms: 14545 | caption: QUILT goes on. The Moon goes by, and the first waves come in under the choir.
step: down              | do: select | target: @LAT-34LON-100 | hold_ms: 14545 | caption: WARP, in A minor. A splash, bubbles, and a ping that comes back lower.
step: leviathan         | do: select | target: @LAT-50LON-92  | hold_ms: 14545 | duration_ms: 1400 | caption: The Leviathan's theme, from the sea bed up: a fifth, an octave, and no hurry.
step: through_the_water | do: select | target: @LAT-42LON-78  | hold_ms: 14545 | duration_ms: 1400 | caption: WEFT turns to the major key. A heart beats twice in every bar, and the Star's theme is a long way off.
step: longing           | do: select | target: @LAT-54LON-70  | hold_ms: 14545 | duration_ms: 1400 | caption: The Leviathan answers it, an octave and a half down.
step: the_rising        | do: select | target: @LAT-42LON-60  | hold_ms: 12000 | duration_ms: 1200 | caption: SHUTTLE, faster. The choir charges.
step: atop_the_waves    | do: select | target: @LAT-28LON-54  | hold_ms: 12000 | duration_ms: 1200 | caption: It breaks the surface. The charge again, louder, and the Leviathan's theme under it.
step: the_crater        | do: select | target: @LAT-14LON-44  | hold_ms: 13333 | duration_ms: 1400 | caption: SKEIN. Three slides, three clanks, and an eye on a spring.
step: astonishment      | do: select | target: @LAT-21LON-32  | hold_ms: 13333 | duration_ms: 1400 | caption: The eye hunts, on a small motor. Then a breath in, and a WOW.
step: the_snapshot      | do: select | target: @LAT-33LON-26  | hold_ms: 16000 | duration_ms: 1400 | caption: WARP, at a walk. The song falls silent for the camera.
step: down_the_tube     | do: select | target: @LAT-17LON-19  | hold_ms: 16000 | duration_ms: 1400 | caption: The three slides again, downwards, and rings of brass going by.
step: the_giant_robot   | do: select | target: @LAT-26LON-8   | hold_ms: 13333 | duration_ms: 1400 | caption: LOOM, up a tone in B. The nearest thing to an organ that a voice can be, and three toots.
step: the_laboratory    | do: select | target: @LAT-36LON-2   | hold_ms: 13333 | duration_ms: 1400 | caption: LOOM goes on, among flasks, dials and a scratching pen.
step: the_homunculus    | do: select | target: @LAT-23LON6    | hold_ms: 25263 | duration_ms: 1200 | caption: QUILT again, on LACE. He says what he saw, and then plays both themes, hand over hand.
step: the_record        | do: select | target: @LAT-36LON12   | hold_ms: 29091 | duration_ms: 1400 | caption: SKEIN, back in A. The globe ticks round, slows and stops.
step: into_the_eye      | do: select | target: @LAT-47LON20   | hold_ms: 36294 | caption: QUILT, slowing for eight bars, to the chord it started on.
```

---

@LAT26LON-68 | created:1798416000 | updated:1798416000 | relates:refines@LAT26LON-60
[ew]
conf:150
rev:0
sal:48
touched:1798416000
[/ew]

**WEAVE: the score**
src: host/verbalize.c in the [Verbalizer's repository](https://github.com/antfriend/MVAVE-FM1-Verbalizer) says what each line does

The song under the opera, line for line, as [SHANTY's](lat26lon132) is. The choir, the themes and the
effects are lines of speech sounds in [tools/weave_song.mjs](https://github.com/antfriend/antfriend.github.io/blob/master/personal_grimoire/tools/weave_song.mjs),
which renders all of it and mixes it:

```
node tools/weave_song.mjs verbalize.wasm
```

A camera, for one, is `KK 22 ; _ 20 ; SH 30 ; KK 18 ; T 22 ; S 40`: each sound the voice makes, and for how
many milliseconds.

```verbalizer-score
wait 240

# 1. Star: QUILT, BRAID
template weave
template chords 5
template groove 1
template lead 3
template echo 7
arrange
wait 29031

# 2. Down: WARP, THREAD
template chords 0
template groove 0
template lead 2
wait 29091

# 3. Looking up: WEFT, BRAID
template chords 1
template groove 1
template lead 1
wait 29091

# 4. The rising: SHUTTLE, KNOT
template chords 2
template groove 3
template lead 2
template echo 5
tempo 80
wait 24000

# 5. The moon: SKEIN, SWAY
template chords 4
template groove 2
template lead 3
tempo 72
wait 26666

# 6. The snapshot: WARP, THREAD
template chords 0
template groove 0
template lead 2
template echo 7
tempo 60
wait 32000

# 7. The giant: LOOM, SWAY
template chords 3
template groove 2
template key 11
template lead 1
tempo 72
wait 26667

# 8. The laboratory: QUILT, LACE
template chords 5
template groove 4
template lead 3
template echo 4
tempo 76
wait 25263

# 9. The record: SKEIN, BRAID
template chords 4
template groove 1
template key 9
template lead 1
template echo 6
tempo 66
wait 29091

# 10. Into the eye: QUILT, THREAD
template chords 5
template groove 0
template lead 3
template echo 7
wait 7273
tempo 64
wait 3750
tempo 62
wait 3871
tempo 60
wait 4000
tempo 56
wait 4286
tempo 50
wait 4800
tempo 42
wait 5774
mute 1 on
mute 2 on
mute 3 on
mute 4 on
wait 2600
arrange off
```

---

@LAT44LON-60 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**WARP**
src: engine/song_template.c in the Verbalizer

A chord from each of the other songs. It goes down with the picture in round 2, and stands nearly still in round 6 while the picture is taken.

```
Am  FM7  C   G
Am  Dm7  E7  Am
```

Part of [WEAVE](lat26lon-60).

---

@LAT36LON-38 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**WEFT**
src: engine/song_template.c in the Verbalizer

The major key, in round 3: the light, seen from underneath.

```
AM7  F♯m7  DM7  E7
AM7  F♯m7  DM7  E7
```

Part of [WEAVE](lat26lon-60).

---

@LAT16LON-38 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**SHUTTLE**
src: engine/song_template.c in the Verbalizer

Four steps down, over and over, while the Leviathan goes up. The choir's charge in round 4 is sung on these chords.

```
Am  G  F  E
Am  G  F  E7
```

Part of [WEAVE](lat26lon-60).

---

@LAT8LON-60 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**LOOM**
src: engine/song_template.c in the Verbalizer

Round 7, for the giant, a whole tone higher than it is written here, in B.

```
A    C♯m  DM7  Dm7
AM7  Bm7  E7   A
```

Part of [WEAVE](lat26lon-60).

---

@LAT16LON-82 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**SKEIN**
src: engine/song_template.c in the Verbalizer

Sevenths, for things that slide and turn: the telescope in round 5, and the globe in round 9.

```
Am7  D7  FM7  E7
Am7  D7  FM7  E7
```

Part of [WEAVE](lat26lon-60).

---

@LAT36LON-82 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**QUILT**
src: engine/song_template.c in the Verbalizer

The Star's own sheet, and the only one that ends at home. It opens the song, plays under the Homunculus in round 8, and closes it.

```
A   E   F♯m  D
A   E   D    A
```

Part of [WEAVE](lat26lon-60).

---

@LAT26LON-52 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:56
touched:1798416000
[/ew]

**The Star in the Leviathan's Eye: the cast**
src: tools/weave_stage.mjs

![The cast: the Star, the Leviathan, the Toot Toot Moon Lab Giant Robot, its telescope and the Homunculus](stage/weave/00-the-cast.svg)

WEAVE is acted by eyeballs, and every iris is red but one:

- **The Star**, the lead. She shines, and that is singing.
- **The Leviathan**, the bass. It has been in the deep since [The Eye of the Storm](lat26lon148), where it was
  called Fathom. It turns out to be an eyeball of [the Eyequarium](../toot_toot_toons/aquarium/index.html),
  a diver, grown as big as a harbor, and mostly tentacles.
- **The Toot Toot Moon Lab Giant Robot**, who lives in the Moon. Its head is a cube, and its iris is a
  window of stained glass. The eye in the wide end of the telescope is its eye; the narrow end is in the
  Moon, which is only a moon.
- **The Homunculus**, who lives in the robot, in the Toot Toot Laboratory, and writes everything down.
  A small eyeball of the Eyequarium, green, with the same eye as the Leviathan.

The story starts at [the Star](lat-16lon-110), or press play on [WEAVE](lat26lon-60).

---

@LAT-16LON-110 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-82,then@LAT-23LON-105
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 1: STAR**
src: tools/weave_stage.mjs

![A star with a great red eye floats in the dark, singing for the joy of giving light](stage/weave/01-star.svg)

```
EXT. SPACE

Dark. One light in it. STAR.

She sings because she is shining, and shines because
she is singing. Every note goes out as a ring of light.

    STAR
        La. La. Doo. La.

Nobody has ever told her that anybody can see it.
```

Seen facing. Sung to [QUILT](lat36lon-82). Next: [PULLING BACK](lat-23lon-105).

---

@LAT-23LON-105 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-82,then@LAT-34LON-100
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 2: PULLING BACK**
src: tools/weave_stage.mjs

![The picture draws back from the Star: the Moon drifts in, and the sea comes up below](stage/weave/02-pulling-back.svg)

```
EXT. SPACE, FARTHER OFF

We draw back. She does not stop singing.

The MOON drifts in from the left, plaster and craters.
Nobody seems to be in.

Below, a line of water comes up, and it is the sea.
```

Seen from outside. Sung to [QUILT](lat36lon-82). Next: [DOWN](lat-34lon-100).

---

@LAT-34LON-100 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT44LON-60,then@LAT-50LON-92
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 3: DOWN**
src: tools/weave_stage.mjs

![Down through the waves, past the light and the fish, to where something enormous is asleep](stage/weave/03-down.svg)

```
EXT. THE SEA. THEN UNDER IT

We do not stop. SPLASH.

Light in long planks. Fish with somewhere to be.
Then no fish. Then no light. Something goes PING.

At the bottom there is a hill, with something waving on it.

The hill is breathing.
```

Seen from outside. Sung to [WARP](lat44lon-60). Next: [THE LEVIATHAN](lat-50lon-92).

---

@LAT-50LON-92 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT44LON-60,then@LAT-42LON-78
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 4: THE LEVIATHAN**
src: tools/weave_stage.mjs

![The Leviathan, face to face. A lid the size of a house drags itself open on an eye like an ember](stage/weave/04-leviathan.svg)

```
THE DEEP. CLOSE

An eyelid. It is the size of a house, and it opens like
a drawbridge.

BOOM.

LEVIATHAN. It looks left. It looks right. Nothing, as usual.

    LEVIATHAN
        Mmmmoh.

It looks up.
```

Seen facing. Sung to [WARP](lat44lon-60). Next: [THROUGH THE WATER](lat-42lon-78).

---

@LAT-42LON-78 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-38,then@LAT-54LON-70
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 5: THROUGH THE WATER**
src: tools/weave_stage.mjs

![Through the Leviathan's own eyes: the underside of the sea, and a star breaking up and joining again in it](stage/weave/05-through-the-water.svg)

```
THE LEVIATHAN'S OWN EYES

Our own lids, heavy, at the top and the bottom of everything.
A slow heart.

Up there, on the underside of the sea, there is something in
pieces. Gold. It breaks up. It joins. It breaks up.

We blink. We keep still. We have been here a long time and
are good at keeping still.

It is a star.
```

Seen through the Leviathan's eyes. Sung to [WEFT](lat36lon-38). Next: [LONGING](lat-54lon-70).

---

@LAT-54LON-70 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-38,then@LAT-42LON-60
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 6: LONGING**
src: tools/weave_stage.mjs

![The Leviathan's face, close. It has seen the light, it is moved, and it begins to rise](stage/weave/06-longing.svg)

```
THE LEVIATHAN'S FACE

Oh.

Its eye fills, which at this depth nobody would notice.

    LEVIATHAN
        Ohhh. Ohhhhh.

It shuts its eye. It opens it. It has decided.
```

Seen facing. Sung to [WEFT](lat36lon-38). Next: [THE RISING](lat-42lon-60).

---

@LAT-42LON-60 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-38,then@LAT-28LON-54
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 7: THE RISING**
src: tools/weave_stage.mjs

![From far off: the Leviathan charges up out of the dark with everything it has](stage/weave/07-the-rising.svg)

```
THE SEA, FROM FAR OFF

    CHOIR
        Ho-yo-HO! HO! Ho-yo-HO! HO!

Up out of the black, with every arm it has behind it,
and it has eight or nine, eye on fire: THE LEVIATHAN RIDES.

Thunder, for no reason but that it is that kind of song.
```

Seen from outside. Sung to [SHUTTLE](lat16lon-38). Next: [ATOP THE WAVES](lat-28lon-54).

---

@LAT-28LON-54 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-38,then@LAT-14LON-44
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 8: ATOP THE WAVES**
src: tools/weave_stage.mjs

![It breaks the surface in thunder and spray, and comes to rest atop the waves, with nothing now between it and the Star](stage/weave/08-atop-the-waves.svg)

```
EXT. THE SEA, NIGHT

The sea goes up in the air, and the Leviathan with it.

    CHOIR
        HO!

Lightning. It comes down. The waves hold it.

Nothing between them now. No water. No pieces.
She is whole, and so, for the moment, is it.
```

Seen from outside. Sung to [SHUTTLE](lat16lon-38). Next: [THE CRATER](lat-14lon-44).

---

@LAT-14LON-44 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-82,then@LAT-21LON-32
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 9: THE CRATER**
src: tools/weave_stage.mjs

![The Moon in close-up. From one of its craters a brass telescope slides out, one tube after another](stage/weave/09-the-crater.svg)

```
EXT. THE MOON. CLOSE

Craters. Nobody in.

Then, in one of the craters, a CLICK. A wide tube of brass
comes up out of it.

CLACK. A narrower one behind it.

CLUNK. One narrower still, with its foot down in the Moon.

And in the wide end, on a spring, an eye.
```

Seen from outside. Sung to [SKEIN](lat16lon-82). Next: [ASTONISHMENT](lat-21lon-32).

---

@LAT-21LON-32 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-82,then@LAT-33LON-26
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 10: ASTONISHMENT**
src: tools/weave_stage.mjs

![The eye at the end of the telescope, face to face: it hunts this way and that, and then it sees](stage/weave/10-astonishment.svg)

```
THE EYE ON THE END OF THE TELESCOPE

It looks left. Nothing. It looks right. Nothing. It looks
down, for form's sake.

It blinks.

It has seen the eye of the LEVIATHAN.

    THE EYE
        (inhales) WOW.
```

Seen facing. Sung to [SKEIN](lat16lon-82). Next: [THE SNAPSHOT](lat-33lon-26).

---

@LAT-33LON-26 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT44LON-60,then@LAT-17LON-19
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 11: THE SNAPSHOT**
src: tools/weave_stage.mjs

![Through the telescope: the Leviathan on the water, gazing at the Star. A click, a blink, and the moment is kept](stage/weave/11-the-snapshot.svg)

```
THROUGH THE TELESCOPE

A round piece of night. The Star. Down, down, and there:
the Leviathan on the water, looking at her.

Nobody has seen this before. The song stops to look.

The shutter is wound.

KA-CHICK.

A blink. It lasts for ever.
```

Seen through the telescope's eye. Sung to [WARP](lat44lon-60). Next: [DOWN THE TUBE](lat-17lon-19).

---

@LAT-17LON-19 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT44LON-60,then@LAT-26LON-8
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 12: DOWN THE TUBE**
src: tools/weave_stage.mjs

![The telescope folds back into the Moon, and we go in after it, down the brass, towards coloured light](stage/weave/12-down-the-tube.svg)

```
EXT. THE MOON. THEN INSIDE IT

CLUNK. CLACK. CLICK. The telescope folds itself away.

We are not finished with that eye, so we go in after it.
Ring after ring of brass. At the far end, something coloured.
```

Seen from outside, then through our own eyes. Sung to [WARP](lat44lon-60). Next: [THE GIANT ROBOT](lat-26lon-8).

---

@LAT-26LON-8 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT8LON-60,then@LAT-36LON-2
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 13: THE GIANT ROBOT**
src: tools/weave_stage.mjs

![The tube closes into a head like a great iron cube, its whole face one eye, its iris a stained-glass window. The Toot Toot Moon Lab Giant Robot](stage/weave/13-the-giant-robot.svg)

```
INT. THE MOON. A CAVERN

The last tube slides home into a head.

CLANG.

The head is a cube of iron. All of its face is one eye, and
all of the iris is a window of stained glass, and now it is lit.

THE TOOT TOOT MOON LAB GIANT ROBOT.

    ROBOT
        TOOT. TOOT. TOOOOOT.
```

Seen facing. Sung to [LOOM](lat8lon-60). Next: [THE LABORATORY](lat-36lon-2).

---

@LAT-36LON-2 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT8LON-60,then@LAT-23LON6
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 14: THE LABORATORY**
src: tools/weave_stage.mjs

![Inside the giant: the Toot Toot Laboratory, lit by the back of his great glass eye. The Homunculus writes in a little Personal Grimoire](stage/weave/14-the-laboratory.svg)

```
INT. THE GIANT

The other side of the window. Its colours go all over the
floor. Flasks. Dials. A thing that goes bip.

This is THE TOOT TOOT LABORATORY, and everything in the giant
that thinks is about so high. THE HOMUNCULUS.

He is hopping. He finds a pen. He writes, very fast, in a
little globe that glows blue. It is a Personal Grimoire.
```

Seen from outside. Sung to [LOOM](lat8lon-60). Next: [THE HOMUNCULUS](lat-23lon6).

---

@LAT-23LON6 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-82,then@LAT-36LON12
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 15: THE HOMUNCULUS**
src: tools/weave_stage.mjs

![The Homunculus, face to face, tells us what he saw, and plays it on a little Verbalizer](stage/weave/15-the-homunculus.svg)

```
THE HOMUNCULUS. CLOSE

    HOMUNCULUS
        I saw star light reflected
        in the eye of the Leviathan!

He would like to say it better than that. So he turns to his
little Verbalizer, which also glows blue, and plays it.
```

Seen facing. Sung to [QUILT](lat36lon-82). Next: [THE RECORD](lat-36lon12).

---

@LAT-36LON12 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-82,then@LAT-47LON20
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 16: THE RECORD**
src: tools/weave_stage.mjs

![Through the Homunculus's own eyes: his arms turn the grimoire, it stops at one record, and the record opens on the picture](stage/weave/16-the-record.svg)

```
THE HOMUNCULUS'S OWN EYES

Our own green arms, and the globe between them.

We turn it. Records go by. Tick, tick, tick, and tick, and
there.

It opens. The note, in red ink. Under the note, the picture.
We lean in, to see it better.
```

Seen through the Homunculus's eyes. Sung to [SKEIN](lat16lon-82). Next: [INTO THE EYE](lat-47lon20).

---

@LAT-47LON20 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-82
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 17: INTO THE EYE**
src: tools/weave_stage.mjs

![The picture comes alive. In a twinkle of the Leviathan's eye the Star is there, singing, and we go in and in until there is nothing else](stage/weave/17-into-the-eye.svg)

```
THE PICTURE

It is not a picture any more. The waves move.

A twinkle, in the Leviathan's eye.

Closer. There is someone in it. Closer.
She is singing.

Closer, until there is no eye, and no sea, and no edge.

EXT. SPACE

Dark. One light in it.

                                                       FIN
```

Seen facing. Sung to [QUILT](lat36lon-82). Back to [WEAVE](lat26lon-60).

---

@LAT60LON60 | created:1798329600 | updated:1798329600 | relates:contains@LAT26LON60,contains@LAT26LON140,contains@LAT26LON-60
[ew]
conf:150
rev:0
sal:80
touched:1798329600
[/ew]

**Verbalizer songs**

Songs sung by [the Verbalizer](https://antfriend.github.io/verbalizer/), an instrument with a voice
and no other sound. Each song is a place on this globe, with its parts in a ring around it.

1. [LOUNGE](lat26lon60): a crooner's tune in seventh chords.
2. [SHANTY](lat26lon140): a sea shanty, with a crew that answers, acted by eyeballs.
3. [WEAVE](lat26lon-60): slow threads from the other songs, and a space opera.

To add a song, put its recording in `sounds/` and write its records in `tools/songs_records.md`:
the song as a scene whose `audio_path` is the recording, with one step for each part, held as long as
the part lasts, and a record for each part to turn to. Then list it here and run
`node tools/examples.mjs`.

---

@LAT98LON1 | created:1789257600 | updated:1789257600 | relates:supports@LAT30LON0,refines@LAT40LON0
[ew]
conf:200
rev:0
sal:180
touched:1789257600
[/ew]

**BELIEF — A verb is a vector, and the edge is the datum.**

TTDB-RFC-0006 makes the transition the unit of perception: the edge from before to after is
the claim, and the nodes are only its boundary. Language already has that shape. In *cats
chase mice* the verb is not a thing that exists somewhere; it is the directed relation
between two things, and it is the only part of the sentence that can be wrong in a way worth
reasoning about. So the owner's verbs become the store's **edge types** — `chase@<mouse>` —
and the western hemisphere is not a second list of words but the vocabulary the eastern one
is connected by.

Where this diverges from RFC-0006, and says so: a percept pairs a subject with an object, not
a before-state with an after-state, and an intransitive clause (*penguins swim*) has no
second endpoint. It is kept, with object `-`, and its edge points at the vector's own
record. Strictly, that is RFC-0006's non-conforming *orphaned percept*; the alternative was
to throw away every sentence without an object, which is most of what people say about
themselves. The agent context RFC-0006 §7.3 demands is present on every percept: the owner
is the umwelt, and every percept names the episode and sentence that carried it.

---

@LAT98LON2 | created:1789257600 | updated:1789257600 | relates:supports@LAT40LON0
[ew]
conf:230
rev:0
sal:60
touched:1789257600
[/ew]

**BELIEF — The lane mechanism global_models could not use is available again.**

global_models put the Earth on its globe with the identity projection, so there was no 98°N
to park beliefs on and it had to invent a `lane:` header field. This sphere is a knowledge
map, and latitude means whatever the umwelt says — so the corpus convention comes straight
back: **lat 90 is the timeline** (every episode, lon = its ordinal), **lat 98 is beliefs about
the design**, **lat 99 is the fixture**, and −90 stays TTCP-RFC-0001 §8's special record.
No header field is needed, and none is used.

What the constraint gave global_models — beliefs sitting *beside* their subjects — this store
gets a different way: the owner's beliefs live *inside* their subjects, as `belief:` lines in
the THING record, because a belief about a cat is part of what the store knows about the
cat. The lat-98 records here are the other kind of belief, about the machine rather than the
owner, and they keep the corpus lane.

---

@LAT98LON3 | created:1789257600 | updated:1795392000 | relates:supports@LAT60LON0,supports@LAT50LON0
[ew]
conf:190
rev:1
sal:200
touched:1789344000
[/ew]

**BELIEF — Said outranks inferred, the nearest ancestor outranks a farther one, and a contradiction is kept.**

These are the reasoner's three judgements about what to say, and each is a refusal to invent. A
said belief outranks an inference because the owner said it. The nearest ancestor outranks a
farther one because it is the more specific thing the owner said. And when the owner has
said a thing and its opposite equally often, the belief is **contested**: conf 128, no edge,
both sentences quoted, no verdict — the correlary of global_models drawing an undated
collapse as its two ends and no mean. A contested belief is not an error in the store; it is
the most interesting thing in it, and its EPS is how the librarian finds it again.

Consolidation still does not weigh *when* something was said. *I like coffee* on Monday and
*I do not like coffee* on Friday may be a change of mind, but the owner's words do not say
so, and the count is recency-neutral, as TTG-RFC-0003 §2 defines it. A recency rule would be
one line in the numbers record and a large claim about the owner, so it is not made. What the
owner's words *do* say is read: *I liked coffee*, then *I do not like coffee*, is a change in
the owner's own tense, so the past saying is kept and quoted and no longer counts. That is a
claim about the language, not about the owner, and two sayings in the same tense still
contest.

Time enters in one narrower place, as a claim about a relation rather than about the owner.
A vector the grammar declares `exclusive` holds one object at a time, so *Mary is in the
garden* **retires** an earlier *Mary is in the kitchen*. That is a fourth judgement, about
order, and it refuses to invent in the same way: the retired saying is still quoted beside
what replaced it, and a flip of polarity (*Kim is not in the garden*) is still a
contradiction ([TTG-RFC-0004](../RFCs/index.html?rfc=TTG-RFC-0004-Time-and-the-Fleet.md)).

---

@LAT98LON4 | created:1789257600 | updated:1789257600 | relates:supports@LAT20LON0,refines@LAT-20LON0
[ew]
conf:120
rev:0
sal:210
touched:1789257600
[/ew]

**BELIEF — The lemmatizer is a guess, and the corpus corrects it.**

Suffix stripping without a dictionary is wrong in predictable ways: *baked* strips to *bak*,
*lives* could be a plural or a verb, *leaves* is both. The morphology record does not pretend
otherwise. What it does is let the corpus break ties: when a rule offers candidates, the one
the owner has already used wins. So the grammar gets better at exactly the words this owner
uses, and at no others — which is the whole idea of a *personal* grammar, and also its
limit: a mistake made on the first use of a word becomes the known term that later uses are
matched against.

That is the load-bearing weakness of the whole pipeline, which is why its EPS is second only
to the parser's blind spots. Every merged form is visible on the term record's `forms:` line,
so a wrong merge can at least be seen.

---

@LAT98LON5 | created:1789257600 | updated:1797120000 | relates:supports@LAT20LON0,supports@LAT30LON0
[ew]
conf:70
rev:1
sal:190
touched:1790035200
[/ew]

**BELIEF — What the parser cannot see, and why that list is the roadmap.**

The highest EPS in the design, because every sentence goes through it and it is the least
settled thing here. Since [TTG-RFC-0005](../RFCs/index.html?rfc=TTG-RFC-0005-Shapes-and-Amendments.md) it reads
any alternating run of nounish and verbish segments, lists of either, relative words,
infinitives and one-word sentences — *mice that eat cheese*, *saw the man eat cheese*,
*fly, swim and sing*. Relative and stance clauses open inside the chain and close again:
*cats that chase mice are fast* is about cats, *the dog that the cat chased* is chased, and
*the man that says cats bark is tall* is a tall man. What a sentence says without asserting it
is **held**, written and never believed, keeping its own *not*: the members of an *or*,
unless it is denied (*not a cat or a dog* is neither), the clause after a stance verb (*I
doubt cats don't like fish*), and a clause reported after a thing (*I emailed the man that
the cat sleeps*); each such clause is linked to the stance that holds it, so *What do I
doubt?* names it. A bare verb goes on with a relative's chain while the sentence still waits
for its own (*the man that saw the cat eat cheese is tall* is a tall man), or after a chain
verb, which the owner's own sentences can teach it. An aside is left
out of a reading, so a hedge can be said as fact. A phrase's head is where the lexicon says:
last in English, first in Spanish. It still does not see:

- **One reading or two** — where the grammar can see both, it holds both, names them, and
  says only what they share, until the owner says which was meant (*the men that saw the
  cats eat cheese*); where it cannot, it picks the one that gives the sentence a verb
  (*birds that sing love songs*, until *love* is a thing).
- **Adverbs after a verb** — *she sings loudly* sings *loudly*; before a verb, *-ly* words
  are read right.
- **Modifiers** — *black cats* is *cats* as the store ships (`modifier: drop`). With
  `modifier: subclass` it is a `black_cat` that is a cat and black, which is right for *house
  cat* and wrong for a name (*New York* is not a kind of York) until the owner joins it.
- **Tense and modality** — *birds flew* is marked past and *birds might fly* is held, but
  only the past is told from the present: *birds will fly* and *birds can fly* read as
  *birds fly*, and an irregular past the morphology does not list is read as present.
- **Word order other than a chain**, and questions that invert it beyond the forms in
  [question forms](lat-50lon0).
- **Meaning no word carries** — *sneezed the napkin off the table* moves the napkin only
  because English declares that [construction](lat-85lon0); a pattern no construction names
  reads by its words, and so does a shape inside a clause anywhere but a stance's clause, a
  relative (or one inside a stance's clause), or before prepositional phrases that end it.
- **Numbers, dates and names with spaces** — *New York* is two things until the owner writes
  `new_york` once.

What changed is not only the list. Where the parser reads a sentence wrongly, the owner can
now say how it reads, and [that correction is kept](lat98lon9).

Each is a rule kind the grammar could declare and the runtime could learn to apply, and none
is a list of words. That is the test of whether a fix belongs here: if it needs English in
`index.html`, it is the wrong fix.

---

@LAT98LON6 | created:1789257600 | updated:1789257600 | relates:supports@LAT30LON0,supports@LAT50LON0
[ew]
conf:215
rev:0
sal:150
touched:1789257600
[/ew]

**BELIEF — Mentions are not evidence, and sentences are not episodes.**

A long file mentions its subject in hundreds of sentences, and a naive count would make the
file's vocabulary the owner's strongest beliefs. Two rules stop that. Things that merely
appear near each other get a `comention` percept, which is searchable, shows on the term
record, and never consolidates. And consolidation counts **episodes**, not sentences: a file
that says *tea is warm* forty times has said it once, as far as conf is concerned.

The cost is real: a file is one episode however long it is, so one long document can never
outvote two short typed remarks. That is a claim about what the owner means by feeding a
file in — *here is something I read* rather than *here is what I think* — and it is written
down because it is a claim.

---

@LAT98LON7 | created:1789257600 | updated:1796947200 | relates:supports@LAT10LON0,refines@LAT98LON5
[ew]
conf:100
rev:0
sal:140
touched:1789257600
[/ew]

**BELIEF — Two languages, one sphere.**

People rarely keep their words in one language, so the store reads a second beside the
first: [Spanish](lat-10lon180) on the antimeridian, chosen per sentence. What crosses is the
test.

- **Crosses:** every structural vector. *Un pingüino es un penguin* is the same `is_a` edge
  as *A penguin is a bird*, so *Háblame de los pingüinos* answers in Spanish with English
  sayings quoted as said — the penguin exception included.
- **Does not cross:** content words. `gato` and `cat` are two terms and `cazar` and `chase`
  two vectors until the owner links them: terms with `is_a`, vectors with a
  [rule](lat-80lon0) such as `cazar X Y => chase X Y` or `salir_de X Y => leave X Y`.
- **Why not one merged lexicon:** *a* is an article in one language and a preposition in the
  other, *no* a quantifier and a negation, and a phrase's head is its last word in one and its
  first in the other (*el gato negro*). Merged, they break 3 of the fifteen English parse
  cases; kept apart, none.
- **New blind spots:** an adjective that agrees in number (*son negros* reads as a class), a
  dropped subject other than the speaker's (*Come queso*), and a verb-first question whose
  subject's phrase goes on past its head (*¿Caza el gato negro ratones?*). Verb-first
  questions are read since `question_order: verb_subject`: *¿Dónde duerme Pixel?*, *¿Duerme
  Pixel en el sol?*, and *¿Qué dudo?*, whose verb names its own subject. The speaker's own is read: `self_ending` names its verb forms,
  so *No como carne* is `self comer carne -`. Each is a rule the grammar declares — never
  Spanish in `index.html`.

Try it: *Un gato es un cat.* then *¿Es un gato un animal?* A third language is another set of
records with its own `lang:`, and nothing in the runtime.

---

@LAT98LON8 | created:1789344000 | updated:1789344000 | relates:refines@LAT98LON3,supports@LAT60LON0
[ew]
conf:90
rev:0
sal:180
touched:1789344000
[/ew]

**BELIEF — Order, not clocks: a fleet shares a tempo, and orders only what it can show.**

A lone store knows what came later without a clock. Episodes are only appended, so the file is
the order, and [the step that retires](lat60lon0) *in the kitchen* when *in the garden* is said
later reads nothing else. What is not yet tested is what happens when several agents hear one
owner — a phone, a Pi, an ESP32 badge — and their episodes meet. No file order is shared, and
their clocks disagree.

The proposal borrows a band's answer, TTN-RFC-0010's fleet pulse: agree on the tempo, keep it
locally, and glance at the conductor only as often as drift requires. Each agent stamps an
episode with its pulse time **and a bound** — at 50 ppm, ±4 s for a day since the last beacon.
A saying is later only when a `follows@` edge shows its agent had already heard the other, or
when the bounds do not overlap. Inside the bound, as inside the band's ±50 ms swing, no order
is claimed: two places said at about the same time are **contested**, and neither silently
wins. The chart's `scene_id` becomes a hash of the grammar, because agents reading with
different grammars are a band playing different songs.

Low conf because none of it runs yet; high salience because it decides whether *personal* can
mean more than one device. Expansion: [TTG-RFC-0004 §4](../RFCs/index.html?rfc=TTG-RFC-0004-Time-and-the-Fleet.md).

---

@LAT98LON9 | created:1789948800 | updated:1790035200 | relates:supports@LAT30LON0,refines@LAT98LON5,refines@LAT98LON4
[ew]
conf:150
rev:0
sal:160
touched:1790035200
[/ew]

**BELIEF — A reading is the parser's guess, and the owner's correction is kept beside the words.**

[The lemmatizer belief](lat98lon4) says the corpus corrects the grammar one word at a time.
Shapes let the owner correct it one reading at a time, and the question is where a correction
lives. Not in the episode: an episode is the owner's words and is never rewritten, and the
first reading is itself a fact — what the grammar of the day made of them. Not in the grammar:
one sentence's reading is not a rule of the language. So beside the episode, on its own lane at
its own longitude: an **amendment** ([TTG-RFC-0005](../RFCs/index.html?rfc=TTG-RFC-0005-Shapes-and-Amendments.md) §5).

Two consequences are deliberate. An amended saying still counts, orders and quotes as the
saying it was: a correction is not a second saying, so it can outvote nothing. And a
correction can teach: once the owner binds *ice cream* into one term, the words find that term
unmarked ever after, the way a known lemma wins a tie. That is also the risk — a binding made
once applies everywhere, visibly on the term's `forms:` line but silently at parse time. Inside
marks it never applies, so any reading can still be written back exactly as the owner means it.

A correction can also take words out. What the reader holds rather than believes — the clause
after *I think* — the owner can say as fact by marking *I think* an aside: the parser's caution
is its default, and the owner's word overrules it, beside the episode like any other reading.

And a correction can choose. Some sentences read two ways that no labelling of their words
tells apart — *the men that saw the cats eat cheese* has one shape whether the men eat or the
cats do. The grammar holds both readings and names them; the owner says which was meant by its
letter, and the amendment keeps the choice beside the shape, so every later reading of that
sentence keeps it too.

Mid conf because the chain is new and flat; mid salience because every sentence has a reading
and most will never be touched.

---

@LAT98LON10 | created:1797292800 | updated:1797292800 | relates:supports@LAT50LON0,refines@LAT98LON3
[ew]
conf:110
rev:0
sal:150
touched:1797292800
[/ew]

**BELIEF — A noun is a slow verb: how fast your words about a thing change is a measurement.**

The grammar splits what you say into things and vectors, and the split is the sphere's first
line. But whether a word names a thing or a motion depends on how long it is watched for: a
stone is a noun because it weathers slower than anyone looks, and a cat moves from the garden
to the kitchen fast enough to be a verb. The store has its own window, its episodes, and it can
measure in it. The **pace** of a term is how often what you say of it changes per episode that
says anything of it: a triple of it turning sign, or a place along an `exclusive` vector given
up for another ([Blueprint 5](lat50lon0)).

What it is for: the meter names, from your own words, which of your nouns are really in motion —
*computer*, once a person and now a machine; *cloud*, once in the sky — and which have held.
It is a reading of the corpus, like a trajectory, and it decides nothing: a fast term's beliefs
count exactly as a still one's do.

What it does not see yet: a place reached by a rule (*moved to the kitchen*) is not a move,
only a saying of `in` is; a meaning that drifts by gaining objects, never giving one up, is
accumulation, not change; and one episode is one tick whatever the clock says. Low conf because
the thresholds are a first guess; mid salience because it is the first measurement the store
makes of its words rather than of the world they describe. Try it in the
[slow-verb example](examples/slow_verb_ttdb.md).

---

@LAT98LON11 | created:1797379200 | updated:1797379200 | relates:supports@LAT96LON1,refines@LAT98LON1,depends_on@LAT-88LON0
[ew]
conf:90
rev:0
sal:140
touched:1797379200
[/ew]

**BELIEF — A saying is claimed; an act is done, and is never printed as either.**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §1

Everything the store read before this was a saying: claimed, held, mentioned or denied, and
answered from. An act is the other thing a sentence can be. *Show Pixel* is not about Pixel; it
asks for something to happen, and once it has, nothing about Pixel is any truer. So an act writes
no percept, contests nothing and is printed as *done*, a fifth kind beside said, inferred,
contested and superseded — the corollary the whole store rests on, *what you said and what
follows from it are never printed alike*, carried one step further.

Three claims follow, and each is a test. **The runtime still holds no word:** an act's words are a
grammar record, and the runtime knows only actuator keys, which are schema, as block keys are.
**No saying is lost to an act:** an act matches only at a sentence's head, a sentence with a
subject is never one, and an input that mixes the two is read as said. **A slide is grounded:**
a scene's questions are answered from the corpus each time, printed the four ways, and a scene
that logs keeps the sayings that grounded each slide and the episode it was played after, so a
drift between two playings names the words that moved it. What is least settled is reading acts
at all: only the head of a sentence, only the words a grammar lists. *Could you show me Pixel?*
is a question, and *Let's look at Pixel* a saying, until a construction can name an act.

An act can now leave the page. The FM-1 example store declares an actuator of class `device`, and a
synthesizer says each verdict aloud. The first claim holds there too: which words the
instrument has is that store's to say, and the runtime knows only how to send a number. The same is true
of speech: how letters sound is a record of rules, and the runtime only follows them.

---

@LAT99LON1 | created:1789257600 | updated:1789257600 | x_fixture:preserve-me-verbatim | relates:refines@LAT0LON0,duplicates@LAT88.8LON179.9

**FIXTURE — Conformance test surfaces (deliberate).**

The record that exists to be mishandled. It carries:

1. An edge to **@LAT88.8LON179.9, which does not exist** — rendered dead, never a live
   link, never a crash (TTCP-RFC-0001 §12).
2. An **unknown header field**, `x_fixture` — preserved verbatim on every write
   (TTDB-RFC-0001 §5).
3. **No `[ew]` block** — weights read as defaults: conf 128, sal 0, **EPS 0**.
4. An **episode block with only malformed percept lines** — a missing vector, a
   non-numeric sentence, too few columns. A conforming consolidator skips all three, counts
   them, and forms no belief from this record.

```ttdb-episode
source: fixture
at: 1789257600
said: 1 | This sentence is here so the malformed lines below have something to point at.
percept: 1 | fixture | | thing | + | -
percept: x | fixture | is_a | thing | + | -
percept: 1 | fixture | is_a
```

---

@LAT-90LON0 | created:1789257600 | updated:1789257600 | relates:

**SPECIAL — a private corpus.**

Latitude exactly −90 is TTCP-RFC-0001 §8's special record: parsed for its `ttdb-special`
block, never shown as a navigable record. global_models used it to switch discovery **off**,
and said why: a public reference should show everything at once, while *for a store about
someone's inner landscape* discovery is right.

This is that store. It declares `kind: private_corpus`, which no viewer knows — so under
§8.1 it is silently ignored, and a generic viewer's discovery stays on, which is the
intended behaviour arrived at by declaring nothing it understands. The page itself has no
discovery system: the owner wrote every word in here and has nothing to discover.

```ttdb-special
kind: private_corpus
```