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
  - "@LAT96LON0"
preview:
  "@LAT96LON0": "Scene — the grimoire answers aloud"
agent_note: "Seed store, 2026-09-13. The meridian carries the blueprint (north) and the English grammar (south). Eight demo episodes (lat 90) were fed through the page's own engine from tools/seed_corpus.txt: a small bestiary for inheritance and its exception (penguins), a pet for chains (Pixel), and one deliberate change of mind (coffee) that stands as a contested belief. Start empty to make the corpus your own. The cursor selects @LAT95LON0, the README record at lat 95, so a reader lands on the guide; it shows README.md itself rather than a copy of it."
last_query: "I do not like coffee."
last_answer: "Noted 1 percept from 1 sentence. [you said] self not_like coffee — “I do not like coffee.” (@LAT90LON5) [you have said both] self like coffee — “I like coffee.” (@LAT90LON4) “I do not like coffee.” (@LAT90LON5) This disagrees with something you said before."
answer_records: ["@LAT90LON5", "@LAT-7.4LON-174.2", "@LAT0.6LON5"]
```

---

@LAT0LON0 | created:1789257600 | updated:1797224400 | relates:
[ew]
conf:128
rev:7
sal:2
touched:1797224400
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
forms: self i
seen: 2
asked: 0
belief: like | coffee | ? | 1 1 | 128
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

@LAT-54.8LON172.6 | created:1797210000 | updated:1797217200 | relates:is_a@LAT-53.6LON175,fly@LAT-57.6LON-93.2
[ew]
conf:170
rev:1
sal:4
touched:1797217200
[/ew]

**bird**

```ttdb-term
class: thing
lemma: bird
forms: birds bird
seen: 4
asked: 0
belief: is_a | animal | + | 1 0 | 170
belief: fly | - | + | 1 0 | 170
```

---

@LAT-53.6LON175 | created:1797210000 | updated:1797210000 | relates:
[ew]
conf:128
rev:0
sal:0
touched:1797220800
[/ew]

**animal**

```ttdb-term
class: thing
lemma: animal
forms: animals
seen: 1
asked: 0
```

---

@LAT2.8LON-84.1 | created:1797210000 | updated:1797217200 | relates:
[ew]
conf:170
rev:0
sal:3
touched:1797217200
[/ew]

**is_a**

```ttdb-term
class: vector
lemma: is_a
forms: is_a
seen: 3
frames: 3 0 | 0 0
asked: 0
```

---

@LAT-57.6LON-93.2 | created:1797210000 | updated:1797213600 | relates:
[ew]
conf:170
rev:0
sal:1
touched:1797224400
[/ew]

**fly**

```ttdb-term
class: vector
lemma: fly
forms: fly
seen: 2
frames: 0 2 | 0 0
asked: 0
```

---

@LAT90LON1 | created:1797210000 | updated:1797210000 | relates:perceives@LAT-54.8LON172.6,perceives@LAT2.8LON-84.1,perceives@LAT-53.6LON175,perceives@LAT-57.6LON-93.2

**Episode 1 — typed**

```ttdb-episode
source: typed
at: 1797210000
said: 1 | Birds are animals.
said: 2 | Birds can fly.
shape: 1 | [birds] {are} [animals].
shape: 2 | [birds] {can fly}.
percept: 1 | bird | is_a | animal | + | -
percept: 2 | bird | fly | - | + | -
```

---

@LAT-53.6LON173.8 | created:1797213600 | updated:1797213600 | relates:is_a@LAT-54.8LON172.6,not_fly@LAT-57.6LON-93.2
[ew]
conf:170
rev:1
sal:1
touched:1797224400
[/ew]

**penguin**

```ttdb-term
class: thing
lemma: penguin
forms: penguin penguins
seen: 2
asked: 0
belief: is_a | bird | + | 1 0 | 170
belief: fly | - | - | 0 1 | 170
```

---

@LAT90LON2 | created:1797213600 | updated:1797213600 | relates:perceives@LAT-53.6LON173.8,perceives@LAT2.8LON-84.1,perceives@LAT-54.8LON172.6,perceives@LAT-57.6LON-93.2

**Episode 2 — typed**

```ttdb-episode
source: typed
at: 1797213600
said: 1 | A penguin is a bird.
said: 2 | Penguins do not fly.
shape: 1 | [a penguin] {is} [a bird].
shape: 2 | [penguins] {do not fly}.
percept: 1 | penguin | is_a | bird | + | *
percept: 2 | penguin | fly | - | - | -
```

---

@LAT-53LON174.6 | created:1797217200 | updated:1797217200 | relates:is_a@LAT-54.8LON172.6
[ew]
conf:170
rev:1
sal:1
touched:1797217200
[/ew]

**ostrich**

```ttdb-term
class: thing
lemma: ostrich
forms: ostrich
seen: 1
asked: 0
belief: is_a | bird | + | 1 0 | 170
```

---

@LAT90LON3 | created:1797217200 | updated:1797217200 | relates:perceives@LAT-53LON174.6,perceives@LAT2.8LON-84.1,perceives@LAT-54.8LON172.6

**Episode 3 — typed**

```ttdb-episode
source: typed
at: 1797217200
said: 1 | An ostrich is a bird.
shape: 1 | [an ostrich] {is} [a bird].
percept: 1 | ostrich | is_a | bird | + | *
```

---

@LAT0.6LON5 | created:1797220800 | updated:1797224400 | relates:
[ew]
conf:128
rev:0
sal:2
touched:1797224400
[/ew]

**coffee**

```ttdb-term
class: thing
lemma: coffee
forms: coffee
seen: 2
asked: 0
```

---

@LAT-7.4LON-174.2 | created:1797220800 | updated:1797224400 | relates:
[ew]
conf:128
rev:0
sal:2
touched:1797224400
[/ew]

**like**

```ttdb-term
class: vector
lemma: like
forms: like
seen: 2
frames: 2 0 | 0 0
asked: 0
```

---

@LAT90LON4 | created:1797220800 | updated:1797220800 | relates:perceives@LAT0LON0,perceives@LAT-7.4LON-174.2,perceives@LAT0.6LON5

**Episode 4 — typed**

```ttdb-episode
source: typed
at: 1797220800
said: 1 | I like coffee.
shape: 1 | [i] {like} [coffee].
percept: 1 | self | like | coffee | + | -
```

---

@LAT90LON5 | created:1797224400 | updated:1797224400 | relates:perceives@LAT0LON0,perceives@LAT-7.4LON-174.2,perceives@LAT0.6LON5

**Episode 5 — typed**

```ttdb-episode
source: typed
at: 1797224400
said: 1 | I do not like coffee.
shape: 1 | [i] {do not like} [coffee].
percept: 1 | self | like | coffee | - | -
```

---

@LAT96LON0 | created:1798329600 | updated:1798329600 | type:scene | relates:depends_on@LAT96LON1
[ew]
conf:110
rev:0
sal:96
touched:1798329600
[/ew]

**Scene — the grimoire answers aloud**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §3.1, §6.3

Four questions are asked of your words, and an FM-1 synthesizer says each answer. It must be
running [the Verbalizer](https://antfriend.github.io/verbalizer/), 1.5 or later.

1. Connect the FM-1 to this computer by USB, and close any page that updates its firmware:
   that page holds its MIDI port.
2. Press **play the scene**, in Chrome, Edge or Firefox. The page asks you before it makes the
   FM-1 speak, and the browser asks whether this page may use MIDI.

No answer is written in the scene. Each question branches on its verdict: a yes goes to the
step that says *yes*, a no to the one that says *no*, and anything your words leave open to
*oh, why*. Type *Ostriches do not fly.* and play it again: the FM-1 changes its mind.

With no FM-1 connected the scene still plays. Each step that would speak says what it lacks,
and the answers are in the conversation as always. A hand on the globe pauses the scene and
stops the word being said.

The words the FM-1 knows are in [the next record](lat96lon1). With the Verbalizer 1.7 or later it can
say any text: open [the scene that reads its answers](lat96lon2) and play that one.

```ttdb-scene
advance: hold

step: hello   | do: fm1 | text: hello you | hold_ms: 2200 | caption: The FM-1 says hello.
step: bird    | ask: Can birds fly? | hold_ms: 1600 | on_deny: bird_n | on_deny_inferred: bird_n | on_deny_superseded: bird_n | on_contest: bird_o | on_unknown: bird_o | on_nothing_found: bird_o | caption: You said birds can fly, so the FM-1 will say yes.
step: bird_y  | do: fm1 | text: yes | next: penguin | caption: Yes, as you said.
step: bird_n  | do: fm1 | text: no | next: penguin | caption: No.
step: bird_o  | do: fm1 | text: oh why | next: penguin | caption: Your words leave this open.
step: penguin | ask: Can penguins fly? | hold_ms: 1600 | on_affirm: peng_y | on_affirm_inferred: peng_y | on_contest: peng_o | on_unknown: peng_o | on_nothing_found: peng_o | caption: You said penguins do not fly.
step: peng_n  | do: fm1 | text: no no | next: ostrich | caption: No, as you said.
step: peng_y  | do: fm1 | text: yes | next: ostrich | caption: Yes.
step: peng_o  | do: fm1 | text: oh why | next: ostrich | caption: Your words leave this open.
step: ostrich | ask: Can an ostrich fly? | hold_ms: 1600 | on_deny: ost_n | on_deny_inferred: ost_n | on_deny_superseded: ost_n | on_contest: ost_o | on_unknown: ost_o | on_nothing_found: ost_o | caption: You never said. An ostrich is a bird and birds can fly, so the store infers yes.
step: ost_y   | do: fm1 | text: really yes | next: coffee | caption: Yes, but only inferred. Say that ostriches do not fly, and this answer changes.
step: ost_n   | do: fm1 | text: no | next: coffee | caption: No: your words settle it now.
step: ost_o   | do: fm1 | text: oh why | next: coffee | caption: Your words leave this open.
step: coffee  | ask: Do I like coffee? | hold_ms: 1600 | on_affirm: cof_y | on_affirm_inferred: cof_y | on_deny: cof_n | on_deny_inferred: cof_n | on_deny_superseded: cof_n | caption: You have said both.
step: cof_o   | do: fm1 | text: oh why you | next: bye | caption: Your words disagree, so the FM-1 will not choose.
step: cof_y   | do: fm1 | text: yes | next: bye | caption: Yes.
step: cof_n   | do: fm1 | text: no | next: bye | caption: No.
step: bye     | do: fm1 | text: amen robot | hold_ms: 2200 | caption: The FM-1 has the last word.
```

---

@LAT96LON1 | created:1798329600 | updated:1798329600 | relates:refines@LAT96LON0
[ew]
conf:110
rev:0
sal:64
touched:1798329600
[/ew]

**The words the FM-1 knows**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §3.1

This record gives the store its voice. The `ttdb-actuators` block adds one actuator to the
contract, `fm1`, of class `device`: it acts outside the page, so a scene that uses it asks
first. It takes:

- `text`: what to say. The Verbalizer 1.7 or later says any text, by the rules in
  [the speech record](lat96lon3); an earlier one says the words in the list below, one after
  another. `answer` stands for the last reply;
- `note`: the MIDI note to say them on, 20 to 83;
- `ms`: the time from one of the listed words to the next, on an earlier Verbalizer.

The `ttdb-fm1` block is what the page needs to know of the instrument. A `port:` line is part
of the name of a MIDI port to look for, tried in order. Each `word:` line is a word and its
number on the Verbalizer's WORD knob. `absent` and `unknown` are what the page says when no FM-1
is there, or when a step asks for a word the instrument does not have, and `older` when only a
later Verbalizer could say it. `replies` stands for the answers in the question the page asks first.

To make it speak in a store of your own, copy this record and the speech record there and write a step such as
`step: hi | do: fm1 | text: hello mama`. An earlier Verbalizer is put on its Words
page and its WORD knob is turned; a later one keeps its page. Nothing saved on it is changed.

```ttdb-actuators
actuator: fm1 | text: sentence | note: int? | ms: int? | class: device
```

```ttdb-fm1
port: USB-Midi
port: FM1 Community
note: 48
ms: 800
absent: Not said: no FM-1 answered. Connect one that is running the Verbalizer by USB, close any other page that uses it, and allow MIDI in Chrome, Edge or Firefox.
unknown: Not said: the FM-1 has no word for {words}.
older: Not said: {words}. To say any text the FM-1 needs the Verbalizer 1.7 or later, and the browser's leave to send it messages. Without them it says only its 24 built-in words.
replies: the answer to each question
word: blah | 0
word: yeah | 1
word: wow | 2
word: why | 3
word: you | 4
word: oh | 5
word: la | 6
word: ah-oo | 7
word: really | 8
word: mama | 9
word: no | 10
word: now | 11
word: one | 12
word: amen | 13
word: yes | 14
word: hello | 15
word: robot | 16
word: seven | 17
word: doo | 18
word: sound-system | 19
word: chant | 20
word: heave | 21
word: ho | 22
word: away | 23
```

---

@LAT96LON2 | created:1798329600 | updated:1798329600 | type:scene | relates:depends_on@LAT96LON3,depends_on@LAT96LON1
[ew]
conf:110
rev:0
sal:96
touched:1798329600
[/ew]

**Scene — the grimoire reads its answers**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §3.1, §6.3

The same four questions, and the FM-1 says each answer in full: the verdict, then the sayings of
yours it rests on. This needs the Verbalizer 1.7 or later on the FM-1, because an earlier one
knows only its own 24 words, and the browser asks once more, whether the page may send the
instrument messages of its own.

No answer is written here either: a step with `text: answer` says the last reply. Tell the
grimoire something new, or change its mind, and play the scene again.

How the letters become sounds is in [the next record](lat96lon3).

```ttdb-scene
advance: hold

step: hello     | do: fm1 | text: I am your grimoire. I say only what you have said. | caption: The FM-1 introduces itself.
step: bird      | ask: Can birds fly? | hold_ms: 1200
step: bird_a    | do: fm1 | text: answer | hold_ms: 1200 | caption: The verdict, and the saying it rests on.
step: penguin   | ask: Can penguins fly? | hold_ms: 1200
step: penguin_a | do: fm1 | text: answer | hold_ms: 1200
step: ostrich   | ask: Can an ostrich fly? | hold_ms: 1200
step: ostrich_a | do: fm1 | text: answer | hold_ms: 1200 | caption: You never said, so it gives both sayings it reasoned from.
step: coffee    | ask: Do I like coffee? | hold_ms: 1200
step: coffee_a  | do: fm1 | text: answer | hold_ms: 1200 | caption: You have said both, so it repeats both.
step: bye       | do: fm1 | text: Tell me something new, and ask me again. | caption: Your turn.
```

---

@LAT96LON3 | created:1798329600 | updated:1798329600 | relates:refines@LAT96LON1
[ew]
conf:90
rev:0
sal:64
touched:1798329600
[/ew]

**How English is spoken**
src: NRL Report 7948 (Elovitz and others, 1976), letter-to-sound rules, in the public domain; adapted

The `ttdb-speech` block turns text into the sounds of the FM-1's voice. It is read top to bottom:

- `sound:` a sound of the Verbalizer's and its number, as its `engine/phonemes.ttdb.md` has it;
- `phone:` a speech sound as steps, each a sound and the milliseconds to glide there. A `*` time
  stretches with stress and at the end of a phrase; `weak` is a vowel that never takes the stress;
- `class:` what a sign in a rule stands for. Besides these, `_` is the word's edge, `^` one letter
  that is no vowel, `:` any number of those, and `%` an ending that closes the word;
- `rule:` letters in brackets, what must stand beside them, and what they sound like (`-`: nothing).
  The first rule that fits is taken;
- `word:` words the rules get wrong, with a 1 on the stressed vowel, and `tail:` endings such a word
  of three letters or more may take, unless it ends in one of the phones listed. `letter:` the letters' names, for a word with no vowel in it. `weak:` words said lightly;
- `mark:` the pause a sign makes in milliseconds, how far the tune turns before it, in quarters
  of a semitone, and whether it ends the phrase;
- the melody: `note` the MIDI note, `opening` and `closing` how the pitch drifts over a phrase, `stress`
  how far a stressed vowel rises. `limit` is the steps one message to the instrument may carry.

Numbers are said digit by digit. Another language, spoken with this block, is read as if it were English.
To correct a word, add a `word:` line.

The `word:` lines come from the CMU Pronouncing Dictionary, Copyright (C) 1993-2015 Carnegie Mellon
University, all rights reserved. Redistribution and use, with or without modification, are permitted
provided that this notice, this condition and the following disclaimer are kept: THIS SOFTWARE IS
PROVIDED BY CARNEGIE MELLON UNIVERSITY "AS IS" AND ANY EXPRESSED OR IMPLIED WARRANTIES, INCLUDING, BUT
NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL CARNEGIE MELLON UNIVERSITY NOR ITS EMPLOYEES BE LIABLE FOR ANY DIRECT,
INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF
ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

```ttdb-speech
note: 45
opening: 5
closing: -5
stress: 6
short: 0.6
last: 1.35
limit: 336

mark: . | 330 | -14 | ends
mark: ! | 330 | -16 | ends
mark: ? | 330 | 16 | ends
mark: … | 450 | -6 | ends
mark: ,;:—()“”" | 160 | 3

sound: M | 0
sound: N | 1
sound: NG | 2
sound: W | 3
sound: Y | 4
sound: H | 5
sound: F | 6
sound: S | 7
sound: SH | 8
sound: V | 9
sound: Z | 10
sound: B | 11
sound: D | 12
sound: G | 13
sound: QUIET | 14
sound: T | 15
sound: EE | 16
sound: IH | 17
sound: EH | 18
sound: AE | 19
sound: AH | 20
sound: OH | 21
sound: OO | 22
sound: R | 23
sound: L | 24
sound: UH | 25
sound: AO | 26
sound: RR | 27
sound: UU | 28
sound: PP | 29
sound: KK | 30
sound: TH | 31
sound: DH | 32
sound: ZH | 33

phone: AA | AH 60 ; AH 100* | vowel
phone: AE | AE 60 ; AE 110* | vowel
phone: AH | UH 60 ; UH 75* | vowel
phone: AX | UH 45 ; UH 25* | vowel | weak
phone: AO | AO 60 ; AO 110* | vowel
phone: AW | AH 60 ; AH 60* ; UU 95* | vowel
phone: AY | AH 60 ; AH 70* ; IH 95* | vowel
phone: EH | EH 55 ; EH 80* | vowel
phone: ER | RR 70 ; RR 90* | vowel
phone: EY | EH 55 ; EH 45* ; EE 95* | vowel
phone: IX | IH 45 ; IH 30* | vowel | weak
phone: IH | IH 55 ; IH 60* | vowel
phone: IY | EE 60 ; EE 95* | vowel
phone: OW | OH 60 ; OH 70* ; UU 80* | vowel
phone: OY | AO 60 ; AO 60* ; IH 95* | vowel
phone: UH | UU 55 ; UU 70* | vowel
phone: UW | OO 60 ; OO 95* | vowel
phone: W | W 45 ; W 10
phone: Y | Y 40
phone: R | R 50
phone: L | L 45 ; L 20
phone: M | M 30 ; M 45
phone: N | N 30 ; N 40
phone: NG | NG 35 ; NG 45
phone: F | F 30 ; F 55
phone: S | S 25 ; S 70
phone: SH | SH 25 ; SH 65
phone: TH | TH 25 ; TH 55
phone: V | V 25 ; V 30
phone: Z | Z 25 ; Z 45
phone: DH | DH 25 ; DH 25
phone: ZH | ZH 25 ; ZH 45
phone: HH | H 25 ; H 40
phone: B | B 25 ; B 35
phone: D | D 25 ; D 25
phone: G | G 25 ; G 30
phone: P | QUIET 12 ; QUIET 48 ; PP 8 ; H 18
phone: T | QUIET 12 ; QUIET 43 ; T 7 ; H 14
phone: K | QUIET 12 ; QUIET 45 ; KK 10 ; H 16
phone: CH | QUIET 12 ; QUIET 38 ; T 7 ; SH 10 ; SH 45
phone: JH | D 20 ; D 25 ; ZH 10 ; ZH 40

class: # | a e i o u y
class: . | b d v g j l m n r w z
class: + | e i y
class: & | s c g z x j ch sh
class: @ | t s r d l z n j th ch sh
class: % | er e es ed ely ing

rule: qu[a]l | AA
rule: _[a]cc | AX
rule: _[a]pp | AX
rule: _[a]tt | AX
rule: _[a]ss | AX
rule: _[a]nn | AX
rule: _[a]mo | AX
rule: _[a]meri | AX
rule: _[add]i | AX D
rule: _[a]ll#w | AX
rule: _[a]cr | AX
rule: _[a]gree | AX
rule: _[a]n#th | AX
rule: [all]% | AO L
rule: [all]_ | AO L
rule: [alls]_ | AO L Z
rule: [al]l# | AE L
rule: [al]t | AO L
rule: [al]s | AO L
rule: [al]w | AO L
rule: [al]d | AO L
rule: [al]f | AE
rule: [al]ve | AE
rule: [a]tional | AE
rule: #:^[ar]_ | ER
rule: #:^[ars]_ | ER Z
rule: #:^[a]_ | AX
rule: _[a]_ | AX
rule: _[are]_ | AA R
rule: _[a]b# | AX
rule: _[ar]o | AX R
rule: [ar]# | EH R
rule: [a]wa | AX
rule: [aw] | AO
rule: _:[any] | EH N IY
rule: [a]^+# | EY
rule: _[al]# | AX L
rule: [again] | AX G EH N
rule: #:[age]_ | IH JH
rule: #:[ages]_ | IH JH AX Z
rule: [a]^+:# | AE
rule: _:[a]^+_ | EY
rule: [a]^% | EY
rule: [arr] | AX R
rule: [ar]_ | AA R
rule: #:[ard]_ | AX R D
rule: [ar] | AA R
rule: [air] | EH R
rule: [ai] | EY
rule: [ay] | EY
rule: [au] | AO
rule: #:[al]_ | AX L
rule: [alk] | AO K
rule: [alm] | AA M
rule: _:[able] | EY B AX L
rule: [able] | AX B AX L
rule: [ang]+ | EY N JH
rule: [a]ste_ | EY
rule: w[a]s | AA
rule: w[a]t | AO
rule: w[a]n | AA
rule: #:[a]_ | AX
rule: #:[an]_ | AX N
rule: #:[ant] | AX N T
rule: #:[ance] | AX N S
rule: [a] | AE
rule: _[be]tw | B IX
rule: _[be]gin | B IX
rule: _[be]^# | B IX
rule: [being] | B IY IH NG
rule: _[both]_ | B OW TH
rule: _[bus]# | B IH Z
rule: m[b]_ | -
rule: [bt]_ | T
rule: [buil] | B IH L
rule: [bb] | B
rule: [b] | B
rule: _[con]^ | K AX N
rule: _[comp]l | K AX M P
rule: _[comp]u | K AX M P
rule: _[comp]ar | K AX M P
rule: _[comm]# | K AX M
rule: _[coll]ec | K AX L
rule: r[ch]i | K
rule: _[ch]^ | K
rule: ^e[ch] | K
rule: [cht] | T
rule: [ch] | CH
rule: _s[ci]# | AY
rule: [ci]a | SH
rule: [ci]o | SH
rule: [ci]en | SH
rule: s[c]+ | -
rule: [cc]+ | K S
rule: [cc] | K
rule: [c]+ | S
rule: [ck] | K
rule: [com]% | K AH M
rule: [c] | K
rule: #:[ded]_ | D IH D
rule: .e[d]_ | D
rule: #:^e[d]_ | T
rule: _[de]^# | D IX
rule: _[do]_ | D UW
rule: _[does] | D AH Z
rule: _[doing] | D UW IH NG
rule: _[dow] | D AW
rule: [dge] | JH
rule: [dg] | JH
rule: [du]a | JH UW
rule: [dd] | D
rule: [d] | D
rule: _[every] | EH V R IY
rule: _[ever] | EH V ER
rule: b[eau]t | Y UW
rule: _[even]_ | IY V AX N
rule: _[even]ing | IY V N
rule: [ealth] | EH L TH
rule: [easure] | EH ZH ER
rule: [eav]y | EH V
rule: h[ear]t | AA R
rule: s[ear]ch | ER
rule: l[ear] | ER
rule: [err]# | EH R
rule: #:^[em]_ | AX M
rule: #:^[ems]_ | AX M Z
rule: _[e]x^ | IX
rule: _[e]ff | IX
rule: _[e]l# | IX
rule: _[e]v# | IX
rule: _[e]n^# | EH
rule: k[ey] | IY
rule: #:^[er]e | ER
rule: #:[e]_ | -
rule: _:[e]_ | IY
rule: #[ed]_ | D
rule: t[ed]_ | IH D
rule: d[ed]_ | IH D
rule: #:[e]d_ | -
rule: [ev]er | EH V
rule: [eri]# | IH R IY
rule: [eri] | EH R IH
rule: #:[er]# | ER
rule: [ere]_ | IH R
rule: [er]# | EH R
rule: [er] | ER
rule: #:[e]w | -
rule: @[ew] | UW
rule: [ew] | Y UW
rule: _[e]xa | IX
rule: [e]o | IY
rule: #:&[es]_ | IH Z
rule: #:[e]s_ | -
rule: #:[ely]_ | L IY
rule: [eful] | F UH L
rule: [ee] | IY
rule: [earn] | ER N
rule: _[ear]^ | ER
rule: [earl] | ER L
rule: [eard] | ER D
rule: [ead] | EH D
rule: [eath]_ | EH TH
rule: [eather] | EH DH ER
rule: #:[ea]_ | IY AX
rule: [ea]su | EH
rule: [ear] | IH R
rule: [ea] | IY
rule: [eigh] | EY
rule: [ei] | IY
rule: _[eye] | AY
rule: #:[ey]_ | IY
rule: [ey] | EY
rule: [eu] | Y UW
rule: #:[en]_ | AX N
rule: #:[ens]_ | AX N Z
rule: #:[ent]_ | AX N T
rule: #:[ence] | AX N S
rule: #:[el]_ | AX L
rule: _:[e]^e_ | IY
rule: #:[et]_ | IH T
rule: #:[ess]_ | AX S
rule: [e] | EH
rule: [ful]_ | F AX L
rule: [ff] | F
rule: [f] | F
rule: _[g]et | G
rule: _[gi]v | G IH
rule: [gir] | G ER
rule: _[gen] | JH EH N
rule: [give] | G IH V
rule: _[g]i^ | G
rule: [ge]t | G EH
rule: su[gges] | G JH EH S
rule: [gg] | G
rule: _b#[g] | G
rule: n[g]e_ | JH
rule: _:#n[g]er | G
rule: [g]+ | JH
rule: [great] | G R EY T
rule: #[gh] | -
rule: [gh] | G
rule: _[gn] | N
rule: [gn]_ | N
rule: [gue]_ | G
rule: [gu]+ | G
rule: [g] | G
rule: _[hav] | HH AE V
rule: _[here] | HH IH R
rule: _[hour] | AW ER
rule: [how] | HH AW
rule: _[hon]e | AA N
rule: [h]# | HH
rule: [h] | -
rule: fr[ie]nd | EH
rule: _:l[i]v# | IH
rule: _:[i]^e_ | AY
rule: [ious] | IY AX S
rule: [ial]_ | IY AX L
rule: _[i]_ | AY
rule: _[i]' | AY
rule: _[in] | IH N
rule: [in]d_ | AY N
rule: [in]ds_ | AY N
rule: [i]ld_ | AY
rule: #:r[ied] | IY D
rule: #:[ied]_ | IY D
rule: _:[ied]_ | AY D
rule: #:[ies]_ | IY Z
rule: _:[ies]_ | AY Z
rule: [ien]ce | AY AX N
rule: [ien] | IY AX N
rule: [ie]t | AY AX
rule: _:[ie]_ | AY
rule: [ie] | IY
rule: [i]ble_ | AX
rule: [igh] | AY
rule: [ign]_ | AY N
rule: [ign]^ | AY N
rule: [igu] | IH G Y UW
rule: #:[ity]_ | AX T IY
rule: #:[ities]_ | AX T IY Z
rule: #:[ive]_ | IH V
rule: #:[ine]_ | IY N
rule: #:[ice]_ | IH S
rule: #:[ite]_ | AX T
rule: [ique] | IY K
rule: [ir]# | AY R
rule: #:[ism]_ | IH Z AX M
rule: [iz]% | AY Z
rule: [is]% | AY Z
rule: _:[i]^es_ | AY
rule: _:[i]^ed_ | AY
rule: _:[i]^ing_ | AY
rule: _:[i]^er_ | AY
rule: [ir] | ER
rule: [i]a | IY
rule: #:[i]o | IY
rule: _:[i]o | AY
rule: _:[i]_ | AY
rule: #:[i]_ | IY
rule: [i]^% | AY
rule: [i] | IH
rule: [j] | JH
rule: _[k]n | -
rule: [kk] | K
rule: [k] | K
rule: [lo]c# | L OW
rule: l[l] | -
rule: #:^[le]_ | AX L
rule: #:^[les]_ | AX L Z
rule: #:^[l]ed_ | AX L
rule: #:^[l]ing_ | L
rule: [lead] | L IY D
rule: [l] | L
rule: [ment] | M AX N T
rule: [mov] | M UW V
rule: [mm] | M
rule: [m] | M
rule: [n]c^ | NG
rule: [n]q | NG
rule: e[ng]+ | N JH
rule: [ng]r | NG G
rule: [ng]l | NG G
rule: [ng]# | NG G
rule: [ng] | NG
rule: [nk] | NG K
rule: [nx] | NG K S
rule: _[now]_ | N AW
rule: [nn] | N
rule: m[n]_ | -
rule: [n] | N
rule: [oar] | AO R
rule: f[oo]d_ | UW
rule: #^[or]ds_ | ER
rule: _t[o]d | AX
rule: _t[o]g | AX
rule: _t[o]m | AX
rule: st[or]y | AO R
rule: #^[or]y_ | ER
rule: _int[o]_ | UW
rule: _[off] | AO F
rule: [o]ff | AO
rule: [or]ies_ | ER
rule: c[o]st | AO
rule: l[o]st | AO
rule: fr[o]st | AO
rule: [o]st_ | OW
rule: [o]st% | OW
rule: [o]sts_ | OW
rule: _[ow]n | OW
rule: kn[ow] | OW
rule: sh[ow] | OW
rule: gr[ow] | OW
rule: thr[ow] | OW
rule: bl[ow] | OW
rule: sl[ow] | OW
rule: sn[ow] | OW
rule: fl[ow]_ | OW
rule: l[ow]_ | OW
rule: b[ow]l | OW
rule: n[ow]_ | AW
rule: h[ow] | AW
rule: c[ow] | AW
rule: w[ow] | AW
rule: #:^[ow]_ | OW
rule: #^[ow] | OW
rule: r[ow]_ | OW
rule: m[o]n^ | AH
rule: m[o]ney | AH
rule: m[o]th | AH
rule: fr[o]nt | AH
rule: n[o]th | AH
rule: d[o]ne | AH
rule: n[o]ne | AH
rule: s[o]n_ | AH
rule: w[o]n_ | AH
rule: l[o]v | AH
rule: ab[o]ve | AH
rule: c[o]ver | AH
rule: c[o]lor | AH
rule: pr[o]ve | UW
rule: _pr[o]v | AX
rule: c[ou]ntr | AH
rule: c[ou]nt | AW
rule: y[ou]ng | AH
rule: sh[oe] | UW
rule: [t]t | -
rule: cen[tre] | T ER
rule: _[to]_ | T UW
rule: [o]_ | OW
rule: [o]s_ | OW
rule: [o]^ic | AA
rule: _:[o]^y_ | AA
rule: _:[o]^ies_ | AA
rule: _b[o]d | AA
rule: _m[o]d | AA
rule: _pr[o]d | AA
rule: _pr[o]j | AA
rule: _pr[o]b | AA
rule: _pr[o]p | AA
rule: _pr[o]m | AA
rule: _pr[o]c | AA
rule: _pr[o]t | AX
rule: _pr[o]f | AX
rule: _p[o]p | AA
rule: _p[o]li | AA
rule: _v[o]l | AA
rule: _h[o]l | AA
rule: _h[o]n | AA
rule: #^[o]d_ | AX
rule: #^[o]ds_ | AX
rule: #^[o]nd_ | AX
rule: #^[o]m_ | AX
rule: [of]_ | AH V
rule: #:[orough] | ER OW
rule: #:[or]_ | ER
rule: #:[ors]_ | ER Z
rule: [oor] | AO R
rule: [or]# | AO R
rule: w[or]^ | ER
rule: [or] | AO R
rule: _[one] | W AH N
rule: #:[ow]_ | OW
rule: [ow]el | AW
rule: [ow]er | AW
rule: [ow]s_ | OW
rule: [ow] | AW
rule: _[over] | OW V ER
rule: [ought] | AO T
rule: [ough] | AH F
rule: _[ou] | AW
rule: h[ou]s# | AW
rule: #:[ous] | AX S
rule: _:[ous] | AW S
rule: [our]^ | AO R
rule: _f[our] | AO R
rule: [our] | AW ER
rule: [ould] | UH D
rule: ^[ou]^l | AH
rule: [oup] | UW P
rule: [ou] | AW
rule: [oy] | OY
rule: [oing] | OW IH NG
rule: [oi] | OY
rule: [ook] | UH K
rule: [ood]_ | UH D
rule: f[oo]d | UW
rule: [oo] | UW
rule: [o]e_ | OW
rule: [oes]_ | OW Z
rule: [oa] | OW
rule: _[only] | OW N L IY
rule: _[once] | W AH N S
rule: [on]'t | OW N
rule: c[o]n | AA
rule: [o]ng | AO
rule: _:^[o]n_ | AH
rule: i[on] | AX N
rule: #:[on]_ | AX N
rule: #^[on] | AX N
rule: [other] | AH DH ER
rule: [oss]_ | AO S
rule: #:^[om] | AX M
rule: [o]ld | OW
rule: [ol]k | OW
rule: [o]ll_ | OW
rule: [o]^% | OW
rule: [o]^en | OW
rule: [o]^i# | OW
rule: _:[o]^# | OW
rule: [o] | AA
rule: [ph] | F
rule: [peop] | P IY P
rule: [pow] | P AW
rule: [put]_ | P UH T
rule: _[ps] | S
rule: [pp] | P
rule: [p] | P
rule: [quar] | K W AO R
rule: [que]_ | K
rule: [qu] | K W
rule: [q] | K
rule: _[re]^# | R IX
rule: [rr] | R
rule: [rh] | R
rule: [r] | R
rule: [ssion] | SH AX N
rule: [ss]% | S
rule: o[s]_ | Z
rule: [s]c+ | S
rule: a[s]e_ | S
rule: n[s]e | S
rule: r[s]e | S
rule: l[s]e | S
rule: [sh] | SH
rule: #[sion] | ZH AX N
rule: [some] | S AH M
rule: #[sur]# | ZH ER
rule: [sur]# | SH ER
rule: #[su]# | ZH UW
rule: #[ssu]# | SH UW
rule: ^[sion] | SH AX N
rule: #[sed]_ | Z D
rule: #[s]# | Z
rule: [said] | S EH D
rule: [ss] | S
rule: .[s]_ | Z
rule: #:.e[s]_ | Z
rule: #:^#[s]_ | S
rule: u[s]_ | S
rule: _:#[s]_ | Z
rule: _[sch] | S K
rule: #[sm] | Z M
rule: #[sn]' | Z AX N
rule: [stle] | S AX L
rule: [st]en_ | S
rule: [s] | S
rule: _[the]_ | DH AX
rule: [that]_ | DH AE T
rule: _[this]_ | DH IH S
rule: _[they] | DH EY
rule: _[there] | DH EH R
rule: [ther] | DH ER
rule: [their] | DH EH R
rule: _[than]_ | DH AE N
rule: _[them]_ | DH EH M
rule: _[these]_ | DH IY Z
rule: _[then] | DH EH N
rule: [through] | TH R UW
rule: _[those] | DH OW Z
rule: [though]_ | DH OW
rule: _[thus] | DH AH S
rule: [the]_ | DH
rule: [thing] | TH IH NG
rule: [th] | TH
rule: #:[ted]_ | T IH D
rule: s[ti]#n | CH
rule: [ti]o | SH
rule: [ti]a | SH
rule: [tien] | SH AX N
rule: [tur]# | CH ER
rule: [tu]a | CH UW
rule: _[two] | T UW
rule: [tch] | CH
rule: [t] | T
rule: [u]^y_ | AH
rule: [u]^ie | AH
rule: [urr] | ER
rule: [u]n^ | AH
rule: _[us]_ | AH S
rule: _[up] | AH P
rule: _m[u]ch | AH
rule: s[u]pp | AX
rule: _[un]i | Y UW N
rule: _[un] | AH N
rule: @[ur]# | UH R
rule: [ur]# | Y UH R
rule: [ur] | ER
rule: [u]^_ | AH
rule: [u]^^ | AH
rule: [uy] | AY
rule: _g[u]# | -
rule: g[u]% | -
rule: g[u]# | W
rule: @[ue]_ | UW
rule: [ue]_ | Y UW
rule: @[ui] | UW
rule: #n[u] | Y UW
rule: @[u] | UW
rule: [u] | Y UW
rule: [view] | V Y UW
rule: [vv] | V
rule: [v] | V
rule: [ware] | W EH R
rule: _[were] | W ER
rule: [wa]s | W AA
rule: [wa]t | W AO
rule: [where] | W EH R
rule: [what] | W AH T
rule: [whol] | HH OW L
rule: [who] | HH UW
rule: [wh] | W
rule: [war] | W AO R
rule: [wor]^ | W ER
rule: [wr] | R
rule: [w] | W
rule: _[x] | Z
rule: _e[x]# | G Z
rule: [x]c+ | K
rule: [x] | K S
rule: _:[y]^e | AY
rule: #:^[y]^ | IH
rule: [young] | Y AH NG
rule: _[you] | Y UW
rule: _[yes] | Y EH S
rule: _[y] | Y
rule: #:^[y]_ | IY
rule: #:^[y]i | IY
rule: _:[y]_ | AY
rule: _:[y]# | AY
rule: _:[y]^+:# | IH
rule: _:[y]^# | AY
rule: [y] | IH
rule: [zz] | Z
rule: [z] | Z
rule: &e['s]_ | IH Z
rule: &['s]_ | IH Z
rule: t['s]_ | S
rule: k['s]_ | S
rule: ['s]_ | Z
rule: ['] | -

tail: 's | Z | S Z SH ZH CH JH T P K F TH
tail: 's | S | S Z SH ZH CH JH
tail: s | Z | S Z SH ZH CH JH T P K F TH
tail: s | S | S Z SH ZH CH JH
tail: ing | IH NG

letter: a | EY
letter: b | B IY
letter: c | S IY
letter: d | D IY
letter: e | IY
letter: f | EH F
letter: g | JH IY
letter: h | EY CH
letter: i | AY
letter: j | JH EY
letter: k | K EY
letter: l | EH L
letter: m | EH M
letter: n | EH N
letter: o | OW
letter: p | P IY
letter: q | K Y UW
letter: r | AA R
letter: s | EH S
letter: t | T IY
letter: u | Y UW
letter: v | V IY
letter: w | D AH1 B AX L Y UW
letter: x | EH K S
letter: y | W AY
letter: z | Z IY

weak: a an the of to and or but in on at by for from with as is am are was were be been it its
weak: i he she they we you me him her them us my your his their our that this than if so do does did
weak: have has had can could would should will shall may might must not

word: % | P ER S EH1 N T
word: & | AE N D
word: + | P L AH1 S
word: 0 | Z IH1 R OW
word: 1 | W AH1 N
word: 2 | T UW1
word: 3 | TH R IY1
word: 4 | F AO1 R
word: 5 | F AY1 V
word: 6 | S IH1 K S
word: 7 | S EH1 V AX N
word: 8 | EY1 T
word: 9 | N AY1 N
word: = | IY1 K W AX L Z
word: a | AX
word: aba | EY B IY EY1
word: academic | AE K AX D EH1 M IH K
word: access | AE1 K S EH S
word: accessories | AE K S EH1 S ER IY Z
word: accommodation | AX K AA M AX D EY1 SH AX N
word: actually | AE1 K CH UW AX L IY
word: actuator | AE1 K T Y UW EY T ER
word: address | AE1 D R EH S
word: admit | AX D M IH1 T
word: ado | AX D UW1
word: advance | AX D V AE1 N S
word: advanced | AX D V AE1 N S T
word: advice | AE D V AY1 S
word: affirm | AX F ER1 M
word: afraid | AX F R EY1 D
word: agency | EY1 JH AX N S IY
word: agent | EY1 JH AX N T
word: ago | AX G OW1
word: ah | AA1
word: alive | AX L AY1 V
word: allow | AX L AW1
word: allows | AX L AW1 Z
word: ally | AE1 L AY
word: almost | AO1 L M OW S T
word: already | AO L R EH1 D IY
word: alternative | AO L T ER1 N AX T IH V
word: always | AO1 L W EY Z
word: amar | AX M AA1 R
word: amazon | AE1 M AX Z AA N
word: amen | EY M EH1 N
word: amend | AX M EH1 N D
word: amendment | AX M EH1 N D M AX N T
word: amendments | AX M EH1 N D M AX N T S
word: amends | AX M EH1 N D Z
word: amos | EY1 M AX S
word: analysis | AX N AE1 L AX S AX S
word: animals | AE1 N AX M AX L Z
word: annual | AE1 N Y UW AX L
word: anomaly | AX N AA1 M AX L IY
word: answer | AE1 N S ER
word: answered | AE1 N S ER D
word: answers | AE1 N S ER Z
word: antes | AE1 N T IY Z
word: anybody | EH1 N IY B AX D IY
word: anyone | EH1 N IY W AH N
word: anything | EH1 N IY TH IH NG
word: apple | AE1 P AX L
word: apples | AE1 P AX L Z
word: application | AE P L AX K EY1 SH AX N
word: applications | AE P L AX K EY1 SH AX N Z
word: apply | AX P L AY1
word: appropriate | AX P R OW1 P R IY AX T
word: april | EY1 P R AX L
word: archive | AA1 R K AY V
word: areas | EH1 R IY AX Z
word: aron | EH1 R AX N
word: arrive | ER AY1 V
word: asia | EY1 ZH AX
word: asian | EY1 ZH AX N
word: associated | AX S OW1 S IY EY T IH D
word: association | AX S OW S IY EY1 SH AX N
word: assure | AX SH UH1 R
word: australia | AO S T R EY1 L Y AX
word: authority | AX TH AO1 R AX T IY
word: aux | OW1
word: availability | AX V EY L AX B IH1 L AX T IY
word: available | AX V EY1 L AX B AX L
word: avoid | AX V OY1 D
word: banana | B AX N AE1 N AX
word: based | B EY1 S T
word: basic | B EY1 S IH K
word: basis | B EY1 S AX S
word: bear | B EH1 R
word: bears | B EH1 R Z
word: beber | B IY1 B ER
word: been | B IH1 N
word: began | B IH G AE1 N
word: benefits | B EH1 N AX F IH T S
word: beside | B IH S AY1 D
word: beyond | B IH AA1 N D
word: bien | B IY1 N
word: blah | B L AA1
word: blueprint | B L UW1 P R IH N T
word: bough | B AW1
word: break | B R EY1 K
word: breakfast | B R EH1 K F AX S T
word: browse | B R AW1 Z
word: browser | B R AW1 Z ER
word: budget | B AH1 JH IH T
word: bueno | B W EY1 N OW
word: business | B IH1 Z N AX S
word: butterfly | B AH1 T ER F L AY
word: cada | K AA1 D AX
word: calendar | K AE1 L AX N D ER
word: california | K AE L AX F AO1 R N Y AX
word: cameras | K AE1 M ER AX Z
word: canada | K AE1 N AX D AX
word: canadian | K AX N EY1 D IY AX N
word: capitals | K AE1 P AX T AX L Z
word: career | K ER IH1 R
word: carolina | K EH R AX L AY1 N AX
word: carries | K AE1 R IY Z
word: carry | K AE1 R IY
word: casa | K AA1 S AX
word: cases | K EY1 S AX Z
word: casino | K AX S IY1 N OW
word: catalog | K AE1 T AX L AO G
word: categories | K AE1 T AX G AO R IY Z
word: category | K AE1 T AX G AO R IY
word: certain | S ER1 T AX N
word: certainly | S ER1 T AX N L IY
word: chaos | K EY1 AA S
word: ches | CH EH1 S
word: chicago | SH AX K AA1 G OW
word: china | CH AY1 N AX
word: chinese | CH AY N IY1 Z
word: chocolate | CH AO1 K L AX T
word: christmas | K R IH1 S M AX S
word: cinco | S IH1 NG K OW
word: client | K L AY1 AX N T
word: climb | K L AY1 M
word: closest | K L OW1 S AX S T
word: clothing | K L OW1 DH IH NG
word: cnet | S IY1 N EH T
word: college | K AA1 L IH JH
word: comment | K AA1 M EH N T
word: comments | K AA1 M EH N T S
word: common | K AA1 M AX N
word: companies | K AH1 M P AX N IY Z
word: company | K AH1 M P AX N IY
word: complete | K AX M P L IY1 T
word: completed | K AX M P L IY1 T AX D
word: components | K AX M P OW1 N AX N T S
word: conference | K AA1 N F ER AX N S
word: connect | K AX N EH1 K T
word: connection | K AX N EH1 K SH AX N
word: consider | K AX N S IH1 D ER
word: contact | K AA1 N T AE K T
word: content | K AA1 N T EH N T
word: contra | K AA1 N T R AX
word: contradiction | K AA N T R AX D IH1 K SH AX N
word: control | K AX N T R OW1 L
word: copyright | K AA1 P IY R AY T
word: corporate | K AO1 R P ER AX T
word: corporation | K AO R P ER EY1 SH AX N
word: corrected | K ER EH1 K T AX D
word: correction | K ER EH1 K SH AX N
word: corrects | K ER EH1 K T S
word: cosa | K OW1 S AA
word: cough | K AA1 F
word: cousin | K AH1 Z AX N
word: create | K R IY EY1 T
word: created | K R IY EY1 T AX D
word: crisis | K R AY1 S AX S
word: currently | K ER1 AX N T L IY
word: database | D EY1 T AX B EY S
word: david | D EY1 V IH D
word: debo | D IY1 B OW
word: declare | D IH K L EH1 R
word: define | D IH F AY1 N
word: degree | D IH G R IY1
word: demo | D EH1 M OW
word: deny | D IH N AY1
word: des | D EH1 S
word: describe | D IH S K R AY1 B
word: description | D IH S K R IH1 P SH AX N
word: designed | D IH Z AY1 N D
word: develop | D IH V EH1 L AX P
word: developed | D IH V EH1 L AX P T
word: development | D IH V EH1 L AX P M AX N T
word: device | D IH V AY1 S
word: devil | D EH1 V AX L
word: diez | D AY1 AX Z
word: directly | D ER EH1 K T L IY
word: directory | D ER EH1 K T ER IY
word: disagree | D IH S AX G R IY1
word: disagreement | D IH S AX G R IY1 M AX N T
word: disagrees | D IH S AX G R IY1 Z
word: disease | D IH Z IY1 Z
word: document | D AA1 K Y AX M EH N T
word: documents | D AA1 K Y AX M AX N T S
word: dos | D AO1 S
word: doubts | D AW1 T S
word: dr | D AA1 K T ER
word: durante | D UH R AA1 N T IY
word: earlier | ER1 L IY ER
word: economic | EH K AX N AA1 M IH K
word: edition | AX D IH1 SH AX N
word: education | EH JH AX K EY1 SH AX N
word: educational | EH JH AX K EY1 SH AX N AX L
word: elephant | EH1 L AX F AX N T
word: email | IY M EY1 L
word: employees | EH M P L OY1 IY Z
word: engine | EH1 N JH AX N
word: england | IH1 NG G L AX N D
word: english | IH1 NG G L IH SH
word: enough | IH N AH1 F
word: entire | IH N T AY1 ER
word: entre | AA1 N T R EY
word: environment | IH N V AY1 R AX N M AX N T
word: environmental | IH N V AY R AX N M EH1 N T AX L
word: episode | EH1 P AX S OW D
word: episodes | EH1 P AX S OW D Z
word: equals | IY1 K W AX L Z
word: equipment | IH K W IH1 P M AX N T
word: es | EH1 S
word: especially | AX S P EH1 SH L IY
word: estate | IH S T EY1 T
word: este | EH1 S T EY
word: europe | Y UH1 R AX P
word: european | Y UH R AX P IY1 AX N
word: event | IH V EH1 N T
word: everyone | EH1 V R IY W AH N
word: evidence | EH1 V AX D AX N S
word: excellent | EH1 K S AX L AX N T
word: exclusive | IH K S K L UW1 S IH V
word: executive | IH G Z EH1 K Y AX T IH V
word: exist | IH G Z IH1 S T
word: existing | IH G Z IH1 S T IH NG
word: express | IH K S P R EH1 S
word: extra | EH1 K S T R AX
word: facilities | F AX S IH1 L AX T IY Z
word: fallen | F AA1 L AX N
word: father | F AA1 DH ER
word: favorite | F EY1 V ER IH T
word: female | F IY1 M EY L
word: figure | F IH1 G Y ER
word: final | F AY1 N AX L
word: finance | F AX N AE1 N S
word: firefox | F AY1 ER F AO K S
word: fixed | F IH1 K S T
word: flown | F L OW1 N
word: following | F AA1 L OW IH NG
word: foot | F UH1 T
word: football | F UH1 T B AO L
word: foreign | F AO1 R AX N
word: forest | F AO1 R AX S T
word: forward | F AO1 R W ER D
word: frase | F R EY1 Z
word: french | F R EH1 N CH
word: friday | F R AY1 D IY
word: from | F R AH1 M
word: gas | G AE1 S
word: geese | G IY1 S
word: george | JH AO1 R JH
word: germany | JH ER1 M AX N IY
word: gina | JH IY1 N AX
word: gone | G AO1 N
word: goose | G UW1 S
word: government | G AH1 V ER M AX N T
word: gracias | G R AA1 S IY AX Z
word: grandfather | G R AE1 N D F AA DH ER
word: grimoire | G R IH M W AA1 R
word: grimoires | G R IH M W AA1 R Z
word: guard | G AA1 R D
word: guardado | G AA R D AA1 D OW
word: guess | G EH1 S
word: ha | HH AA1
word: heaven | HH EH1 V AX N
word: history | HH IH1 S T ER IY
word: hmm | HH AX M
word: hola | HH OW1 L AX
word: hold | HH OW1 L D
word: holds | HH OW1 L D Z
word: homepage | HH OW1 M P EY JH
word: honey | HH AH1 N IY
word: hotel | HH OW T EH1 L
word: house | HH AW1 S
word: humans | HH Y UW1 M AX N Z
word: hunch | HH AH1 N CH
word: hundred | HH AH1 N D R AX D
word: i | AY
word: idea | AY D IY1 AX
word: ideas | AY D IY1 AX Z
word: ido | IY1 D OW
word: imagine | IH M AE1 JH AX N
word: imply | IH M P L AY1
word: inc | IH1 NG K
word: independent | IH N D IH P EH1 N D AX N T
word: individual | IH N D AX V IH1 JH AX W AX L
word: inferred | IH N F ER1 D
word: ing | IH1 NG
word: inn | IH1 N
word: interest | IH1 N T R AX S T
word: internet | IH1 N T ER N EH T
word: introduction | IH N T R AX D AH1 K SH AX N
word: iraq | IH R AA1 K
word: ireland | AY1 ER L AX N D
word: iron | AY1 ER N
word: island | AY1 L AX N D
word: islands | AY1 L AX N D Z
word: issues | IH1 SH UW Z
word: it's | IH1 T S
word: italy | IH1 T AX L IY
word: item | AY1 T AX M
word: items | AY1 T AX M Z
word: japan | JH AX P AE1 N
word: java | JH AA1 V AX
word: jewelry | JH UW1 AX L R IY
word: journal | JH ER1 N AX L
word: july | JH UW L AY1
word: knowledge | N AA1 L AX JH
word: la | L AA1
word: label | L EY1 B AX L
word: las | L AA1 S
word: latest | L EY1 T AX S T
word: laugh | L AE1 F
word: le | L AX
word: legal | L IY1 G AX L
word: les | L EH1 S
word: lesbian | L EH1 Z B IY AX N
word: let's | L EH1 T S
word: levels | L EH1 V AX L Z
word: library | L AY1 B R EH R IY
word: license | L AY1 S AX N S
word: limited | L IH1 M AX T AX D
word: llama | L AA1 M AX
word: login | L AO1 G IH N
word: lon | L AA1 N
word: london | L AH1 N D AX N
word: los | L OW1 S
word: lose | L UW1 Z
word: lower | L OW1 ER
word: lunch | L AH1 N CH
word: lyrics | L IH1 R IH K S
word: machine | M AX SH IY1 N
word: magazine | M AE1 G AX Z IY N
word: major | M EY1 JH ER
word: malformed | M AE L F AO1 R M D
word: mama | M AA1 M AX
word: mammals | M AE1 M AX L Z
word: management | M AE1 N AX JH M AX N T
word: manager | M AE1 N AX JH ER
word: manufacturer | M AE N Y AX F AE1 K CH ER ER
word: marketing | M AA1 R K AX T IH NG
word: material | M AX T IH1 R IY AX L
word: materials | M AX T IH1 R IY AX L Z
word: mathematics | M AE TH AX M AE1 T IH K S
word: mature | M AX CH UH1 R
word: maybe | M EY1 B IY
word: meant | M EH1 N T
word: media | M IY1 D IY AX
word: medicine | M EH1 D AX S AX N
word: mente | M EH1 N T
word: mention | M EH1 N SH AX N
word: mentioned | M EH1 N SH AX N D
word: mentions | M EH1 N SH AX N Z
word: menudo | M AX N Y UW1 D OW
word: meridian | M ER IH1 D IY AX N
word: mesa | M EY1 S AX
word: method | M EH1 TH AX D
word: methods | M EH1 TH AX D Z
word: mi | M IY1
word: michael | M AY1 K AX L
word: microsoft | M AY1 K R OW S AO1 F T
word: midi | M IY1 D IY
word: million | M IH1 L Y AX N
word: minutes | M IH1 N AX T S
word: mis | M IH1 S
word: mm | M M
word: mobile | M OW1 B AX L
word: modal | M OW1 D AX L
word: mode | M OW1 D
word: models | M AA1 D AX L Z
word: mon | M OW1 N
word: morphology | M AO R F AA1 L AX JH IY
word: mortgage | M AO1 R G AX JH
word: mountain | M AW1 N T AX N
word: mountains | M AW1 N T AX N Z
word: mr | M IH1 S T ER
word: mrs | M IH1 S IH Z
word: mucho | M UW1 CH OW
word: myself | M AY S EH1 L F
word: nada | N AA1 D AA
word: nature | N EY1 CH ER
word: necessary | N EH1 S AX S EH R IY
word: negation | N AX G EY1 SH AX N
word: nes | N EH1 S
word: newsletter | N UW1 Z L EH T ER
word: ni | N IY1
word: nineteen | N AY1 N T IY1 N
word: ninety | N AY1 N T IY
word: non | N AA1 N
word: notice | N OW1 T AX S
word: nowhere | N OW1 W EH R
word: nuevo | N W EY1 V OW
word: ocean | OW1 SH AX N
word: official | AX F IH1 SH AX L
word: oh | OW1
word: ok | OW1 K EY1
word: onion | AH1 N Y AX N
word: online | AO1 N L AY N
word: onto | AA1 N T UW
word: opened | OW1 P AX N D
word: operating | AA1 P ER EY T IH NG
word: operation | AA P ER EY1 SH AX N
word: operations | AA P ER EY1 SH AX N Z
word: opinion | AX P IH1 N Y AX N
word: opportunities | AA P ER T UW1 N AX T IY Z
word: opportunity | AA P ER T UW1 N AX T IY
word: opposes | AX P OW1 Z IH Z
word: opposite | AA1 P AX Z AX T
word: orange | AO1 R AX N JH
word: organization | AO R G AX N AX Z EY1 SH AX N
word: organizations | AO R G AX N AX Z EY1 SH AX N Z
word: original | ER IH1 JH AX N AX L
word: pacific | P AX S IH1 F IH K
word: page's | P EY1 JH IH Z
word: parents | P EH1 R AX N T S
word: part's | P AA1 R T S
word: particular | P ER T IH1 K Y AX L ER
word: paso | P AE1 S OW
word: percent | P ER S EH1 N T
word: period | P IH1 R IY AX D
word: pero | P ER1 OW
word: person's | P ER1 S AX N Z
word: personal | P ER1 S IH N AX L
word: persuade | P ER S W EY1 D
word: peter | P IY1 T ER
word: photography | F AX T AA1 G R AX F IY
word: physics | F IH1 Z IH K S
word: pigeon | P IH1 JH AX N
word: pintar | P IY N T AA1 R
word: please | P L IY1 Z
word: police | P AX L IY1 S
word: political | P AX L IH1 T AX K AX L
word: popular | P AA1 P Y AX L ER
word: population | P AA P Y AX L EY1 SH AX N
word: position | P AX Z IH1 SH AX N
word: positive | P AA1 Z AX T IH V
word: possession | P AX Z EH1 SH AX N
word: potato | P AX T EY1 T OW
word: potential | P AX T EH1 N SH AX L
word: prefer | P R AX F ER1
word: prefix | P R IY1 F IH K S
word: pretend | P R IY T EH1 N D
word: previous | P R IY1 V IY AX S
word: primary | P R AY1 M EH R IY
word: princess | P R IH1 N S EH S
word: privacy | P R AY1 V AX S IY
word: private | P R AY1 V AX T
word: probably | P R AA1 B AX B L IY
word: process | P R AA1 S EH S
word: produce | P R AX D UW1 S
word: production | P R AX D AH1 K SH AX N
word: profile | P R OW1 F AY L
word: program | P R OW1 G R AE M
word: programme | P R OW1 G R AE M
word: programs | P R OW1 G R AE M Z
word: promise | P R AA1 M AX S
word: proposed | P R AX P OW1 Z D
word: protein | P R OW1 T IY N
word: purchase | P ER1 CH AX S
word: purpose | P ER1 P AX S
word: qu | K UW1
word: quant | K W AE1 N T
word: que | K Y UW1
word: queries | K W IH1 R IY Z
word: qui | K IY1
word: quite | K W AY1 T
word: ratings | R EY1 T IH NG Z
word: reader | R IY1 D ER
word: readings | R IY1 D IH NG Z
word: reads | R IY1 D Z
word: recently | R IY1 S AX N T L IY
word: record | R AX K AO1 R D
word: records | R AX K AO1 R D Z
word: reference | R EH1 F ER AX N S
word: region | R IY1 JH AX N
word: regional | R IY1 JH AX N AX L
word: register | R EH1 JH IH S T ER
word: registered | R EH1 JH IH S T ER D
word: registration | R EH JH IH S T R EY1 SH AX N
word: regular | R EH1 G Y AX L ER
word: relative | R EH1 L AX T IH V
word: releases | R IH L IY1 S IH Z
word: rentals | R EH1 N T AX L Z
word: replaces | R IH P L EY1 S IH Z
word: reply | R IH P L AY1
word: requirements | R IH K W AY1 R M AX N T S
word: reread | R IY1 R IY1 D
word: res | R EY1 Z
word: research | R IY S ER1 CH
word: resolution | R EH Z AX L UW1 SH AX N
word: resource | R IY1 S AO R S
word: resources | R IY1 S AO R S IH Z
word: response | R IH S P AA1 N S
word: responses | R IH S P AA1 N S IH Z
word: responsibility | R IY S P AA N S AX B IH1 L AX T IY
word: responsible | R IY S P AA1 N S AX B AX L
word: restaurants | R EH1 S T ER AA N T S
word: river | R IH1 V ER
word: robert | R AA1 B ER T
word: rumour | R UW1 M ER
word: safety | S EY1 F T IY
word: salad | S AE1 L AX D
word: saturday | S AE1 T ER D IY
word: says | S EH1 Z
word: scenes | S IY1 N Z
word: schedule | S K EH1 JH UH L
word: se | S EY1
word: secret | S IY1 K R AX T
word: secure | S IH K Y UH1 R
word: security | S IH K Y UH1 R AX T IY
word: seis | S IY1 S
word: select | S AX L EH1 K T
word: selected | S AX L EH1 K T IH D
word: selection | S AX L EH1 K SH AX N
word: selects | S AX L EH1 K T S
word: semantic | S IH M AE1 N T IH K
word: senior | S IY1 N Y ER
word: sentences | S EH1 N T AX N S AX Z
word: series | S IH1 R IY Z
word: services | S ER1 V AX S AX Z
word: seventeen | S EH1 V AX N T IY1 N
word: seventy | S EH1 V AX N T IY
word: shall | SH AE1 L
word: shoulder | SH OW1 L D ER
word: si | S IY1
word: smooth | S M UW1 DH
word: society | S AX S AY1 AX T IY
word: solution | S AX L UW1 SH AX N
word: solutions | S AX L UW1 SH AX N Z
word: someone | S AH1 M W AH N
word: sony | S OW1 N IY
word: soul | S OW1 L
word: species | S P IY1 SH IY Z
word: specific | S P AX S IH1 F IH K
word: spirit | S P IH1 R AX T
word: sponsored | S P AA1 N S ER D
word: standards | S T AE1 N D ER D Z
word: statement | S T EY1 T M AX N T
word: statistics | S T AX T IH1 S T IH K S
word: stomach | S T AH1 M AX K
word: stories | S T AO1 R IY Z
word: strategy | S T R AE1 T AX JH IY
word: students | S T UW1 D AX N T S
word: success | S AX K S EH1 S
word: sugar | SH UH1 G ER
word: suggest | S AX JH EH1 S T
word: summary | S AH1 M ER IY
word: superseded | S UW P ER S IY1 D IH D
word: supplies | S AX P L AY1 Z
word: supply | S AX P L AY1
word: surface | S ER1 F AX S
word: survey | S ER V EY1
word: synthesizer | S IH1 N TH AX S AY Z ER
word: taken | T EY1 K AX N
word: target | T AA1 R G AX T
word: technologies | T EH K N AA1 L AX JH IY Z
word: technology | T EH K N AA1 L AX JH IY
word: telephone | T EH1 L AX F OW N
word: texas | T EH1 K S AX S
word: that's | DH AE1 T S
word: the | DH AX
word: themselves | DH EH M S EH1 L V Z
word: theory | TH IH1 R IY
word: thomas | T AA1 M AX S
word: thorough | TH ER1 OW
word: thousand | TH AW1 Z AX N D
word: thursday | TH ER1 Z D EY
word: ti | T IY1
word: tickets | T IH1 K AX T S
word: tiger | T AY1 G ER
word: timeline | T AY1 M L AY N
word: tipo | T IY1 P OW
word: tired | T AY1 ER D
word: title | T AY1 T AX L
word: toda | T OW1 D AX
word: todo | T UW D UW1
word: todos | T UW D UW1 Z
word: tomato | T AX M EY1 T OW
word: tomorrow | T AX M AA1 R OW
word: tongue | T AH1 NG
word: tonight | T AX N AY1 T
word: tour | T UH1 R
word: toward | T AX W AO1 R D
word: towards | T AX W AO1 R D Z
word: traer | T R EH1 R
word: transportation | T R AE N S P ER T EY1 SH AX N
word: trial | T R AY1 AX L
word: truth | T R UW1 TH
word: tuesday | T UW1 Z D IY
word: una | UW1 N AX
word: union | Y UW1 N Y AX N
word: unknown | AX N N OW1 N
word: unless | AX N L EH1 S
word: unos | UW1 N OW Z
word: upon | AX P AA1 N
word: useful | Y UW1 S F AX L
word: usually | Y UW1 ZH AX W AX L IY
word: vacation | V EY K EY1 SH AX N
word: values | V AE1 L Y UW Z
word: vamos | V AA1 M OW Z
word: vehicle | V IY1 HH IH K AX L
word: verbalizer | V ER1 B AX L AY Z ER
word: version | V ER1 ZH AX N
word: virginia | V ER JH IH1 N Y AX
word: wear | W EH1 R
word: website | W EH1 B S AY T
word: wednesday | W EH1 N Z D IY
word: what's | W AH1 T S
word: whereas | W EH R AE1 Z
word: william | W IH1 L Y AX M
word: wireless | W AY1 R L IH S
word: wolf | W UH1 L F
word: wolves | W UH1 L V Z
word: woman | W UH1 M AX N
word: women | W IH1 M AX N
word: wonder | W AH1 N D ER
word: worn | W AO1 R N
word: worry | W ER1 IY
word: y | W AY1
word: ya | Y AA1
word: yeah | Y AE1
word: yet | Y EH1 T
word: your | Y AO1 R
word: yourself | Y ER S EH1 L F
word: zero | Z IH1 R OW
```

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