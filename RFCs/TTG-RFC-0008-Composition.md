# TTG-RFC-0008: Composition — Saying What Follows, in the Owner's Words

**Version:** 0.11
**Status:** Draft — stages 1 to 3 of §11 are done in the personal_grimoire reference runtime: the `forms`
record and §4–§6, the owner's judging, and the composed reply to *Tell me about…*
**RFC Number:** 0008
**Project:** toot-toot-engineering
**Component:** Toot Toot Grammar (TTG)
**Depends on:** TTG-RFC-0001, TTG-RFC-0002, TTG-RFC-0003, TTG-RFC-0004, TTG-RFC-0005
**Informative:** TTG-RFC-0006, TTG-RFC-0007, TTDB-RFC-0011
**Author:** antfriend (drafted with Claude)
**Created:** 2026-12-26

---

## 1. Abstract

A TTG store reads sentences into facts and answers with quotes and chains of triples. It cannot
say a new sentence. TTG-RFC-0003 §6.3 left that open, and warned that a realisation layer *would
also be the first place a runtime could say something the owner never said*.

This RFC adds that layer without a language model. Asked *Tell me about Pixel*, a store that has
been told eight short episodes may reply:

> Pixel is a cat. Pixel sleeps in the sun. You love Pixel. Pixel chases mice. Pixel has fur.
> Pixel is a mammal.

The last three were never said. They follow from what was said, and are printed that way.

Composition is four steps: **plan** which facts to say, **realise** each as a sentence from
grammar data, **read it back** through the store's own reader and drop it unless it says exactly
the planned fact, and **print** it marked as composed, with the owner's sentences beneath.

Three commitments bound it:

1. **It adds a wording, not a ground.** Every composed sentence is the wording of a ground
   TTG-RFC-0003 §4 already gives.
2. **It never says more than was said.** Where a saying holds something its percepts dropped, the
   saying is quoted, not composed (§5).
3. **It is never an input.** Nothing composed is written, counted or believed (§7).

It is not open-ended text generation. A store composes about what its owner has told it, and is
silent about the rest.

---

## 2. Terms

| Term | Meaning |
|---|---|
| **fact** | A subject, vector, object and polarity, with the ground that gives it (TTG-RFC-0003 §3). |
| **clean saying** | A saying whose percepts hold everything it says (§5). |
| **frame** | A grammar line giving the sentence shape for a vector (§3). |
| **read-back** | Reading a composed sentence with the store's reader and comparing it with its fact (§6). |
| **composed** | How a sentence made by this RFC is marked in a reply (§7). |

---

## 3. The `forms` Grammar Kind

The reader's morphology runs from a form to its lemma. Composition needs the way back, and most of
it is already declared: a `plural` or `verb` line run in reverse proposes a form, and the reader
confirms it by reading the lemma from it. An eleventh grammar kind, `forms`, holds the rest:

```ttdb-grammar
kind: forms
lang: en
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

| Key | Form | Meaning |
|---|---|---|
| `self` | `<read> \| <printed>` | The speaker as the subject: the word read back, and the word the owner is addressed by. |
| `form` | `<lemma> \| <sg> \| <pl> \| <self> \| <addressed>` | A verb whose forms its endings do not give. |
| `sg_ending` | endings | Which `verb` endings (TTG-RFC-0001 §4) mark a present verb with one subject. |
| `article` | `<word> \| <starts, or ->` | The article before a singular kind. First match wins; `-` matches any. |
| `frame` | `<vector, prep or verb> \| <polarity> \| <template>` | The shape a fact along that vector is said in. |

**Slots.** `{s}` is the subject and `{o}` the object. `{k}` is the object as a kind, agreeing with
the subject. `{V}` is the vector's verb, agreeing, and `{v}` its bare word. `{p}` is what follows
`phrasal_join` in the vector. `{m}` is a carried modal (§5). `{=x}` is the verb *x*, agreeing.

**Choosing a frame.** A frame naming the vector is used first. Otherwise, a vector whose first word
is a `prep` uses `prep`, and a vector the grammar does not declare uses `verb`. A declared vector
with no frame of its own, `prep` excepted, is not composed: its name is a schema word and may not
be a verb.

**Languages.** `forms` holds words, so it is never borrowed, as constructions and acts are not
(TTG-RFC-0001 §11.2). A language without a `forms` record composes nothing. The keys above are
English's needs. Spanish also needs gender for its articles and adjectives, which no TTG kind
declares (§12.3).

---

## 4. Planning

For a description of a thing *x* (the describe intent, TTG-RFC-0003 §4), the plan is drawn from
**describe(x)** in this order:

1. what the owner said of *x*, class membership first;
2. what the owner said that points at *x*;
3. what follows about *x*, class membership last, higher chain conf first.

A conclusion one rule step from a planned fact, about the same two things, is left out: *Pixel
sleeps in the sun* already carries *Pixel is in the sun*. At most `compose_max_sentences` are said
(suggested value 6).

**Past the limit.** A fact that could be composed and falls past the limit is left out of the reply. It
MUST NOT be listed in its old form beside the prose, which would bury it. A runtime SHOULD give a host the
number left out, and SHOULD say it, by `composed_more`, where any are and the grammar has the phrase: asked
about Pixel, the reference runtime leaves out that Pixel is an animal and ends *1 fact left out, past the
first 6.* The number counts only facts that read back and could have been said. It does not count grounds
that `answer_max_items` cuts from a list: those have a line of their own, `list_more` (TTG-RFC-0003 1.23 §4),
and a reply may carry both.

**Asking for the rest.** *Tell me more about Pixel* (TTG-RFC-0003 §4) composes the facts past the limit, all
of them, in the plan's order and under the same marks, so that the two replies together say each composed
fact once. Where the grammar words the question as `ask_rest`, a host MAY make the `composed_more` line ask
it. It MUST first check that the grammar reads that wording as this question about this thing.

**Not composed.** Contested, held and superseded facts, comentions and search results keep their
present replies.

**Contested beliefs are always shown.** Every contested belief that has *x* as its subject **or its
object** MUST be shown beside the composed text, with one saying from each side, and does not count
toward `compose_max_sentences`. TTG-RFC-0003 §3's describe(x) listed only *decided* beliefs pointing
at *x* before its 1.18, so *Tell me about coffee* said that coffee is bitter and not that the owner has said
both *I like coffee* and *I do not like coffee*. Prose would hide that better still. The same change
SHOULD be made to describe(x) itself, whether or not a store composes. The reference runtime makes it
for every store and language, Spanish among them, which has no `forms` (antfriend.github.io `50290de`).

This draft composes only for the describe intent. The other replies are short already.

A store that runs TTDB-RFC-0011's grimoire profile MAY use its workspace to order step 3. That
RFC's profile is read-only, and so is this one.

---

## 5. Faithfulness

A percept is less than its sentence. *Cats rarely sleep* is read as `cat | sleep | - | +`. To
compose *Cats sleep* from it would be a lie the read-back cannot see, since both sentences read as
the same fact. The reader does no harm by dropping *rarely*, because its replies quote. A composer
would.

So a fact is composed only if **every link in its ground has at least one clean saying**. A saying
is not clean if any of these hold:

| Cause | The saying |
|---|---|
| `past` | has a percept marked past (TTG-RFC-0005 §3) |
| `partial` | has a percept quantified `~` |
| `held` | has any held percept, so that a stance is not said without what it holds |
| `joined` | says of two or more subjects at once that they are one kind: *The eagle and the snake are enemies* is not *Eagles are enemies* |
| `residue` | has a word no percept of it accounts for |
| `language` | was said in a language other than the one being composed |
| `reading` | does not, read again by the grammar, say the link it is quoted for, as where the owner's amendment reads it otherwise |

The first five are properties of a saying, and read-back tests for them (§6). The last two are about its
use here. A store may hold two languages, and a grammar judging a sentence of another finds the wrong
words in it. And a sentence the owner has marked is theirs to read: it is quoted, not worded, unless the
grammar reads the same fact from it.

**Residue.** A word is accounted for if it is a subject, object or part of a vector in one of the
sentence's percepts, or is in one of the classes `det`, `cop`, `aux`, `hav`, `self`, `neg`, `conj`,
`quant_all`, `quant_none` or `infinitive`. A word in `adverb`, `hedge`, `filler`, `poss`,
`quant_some`, `alt`, `subord`, `relative`, `anaphor` or `wh` is always residue. So is any content
word the percepts dropped, listed or not: *seldom* is not in the reference lexicon, and is caught.

**Modals are carried.** A modal in the last link's saying is said in the composed sentence: from
*Birds can fly* and *An ostrich is a bird* comes *An ostrich can fly*, never *An ostrich flies*. If
a clean saying of that link has no modal, none is carried. A modal in an earlier link, or with a
declared vector, stops composition.

Nothing is lost when a fact cannot be composed. It is shown as it is without `forms`, quoted, below the
composed sentences.

---

## 6. Realisation and Read-Back

**Things** are said as the owner has said them. A plural without a determiner is preferred, then a
singular with a `generic_det`, then a bare form, then what there is. A capitalised word seen inside
a sentence, and never there in lowercase, is a name and keeps its capital. A thing the owner has
only named through a rule is said by its lemma.

A noun with one form for one and for several (*fish*, *sheep*) shows no number itself, so the owner's
verbs do: a bare noun that opens a saying is several if a verb straight after it says so and none says one.
*Fish have fins* is composed as *Fish have fins*, and *Milk is white* as *Milk is white*.

**Read-back.** The sentence is read by the reader, with no context. It is kept only if

1. it reads as exactly one percept, mentions aside;
2. that percept's subject, vector, object and polarity are the planned fact's; and
3. it is itself a clean saying (§5).

For a fact about the speaker, the `self` form is read back and the addressed form is printed:
*I love Pixel* is checked, *You love Pixel* is shown.

**What read-back cannot see.** The reader is tolerant by design. It reads *Pixel chase mice* as
`pixel | chase | mouse`, so read-back passes it. Read-back protects meaning; only the `forms`
record protects grammar. The two are tested apart (§9, CP-2 and CP-3), and neither may be reported
as evidence for the other.

**What it cannot fix.** A belief that was misread is composed as it was misread. The reference
grammar reads *Pixel is almost a cat* as saying Pixel is a cat, so that is what it composes. The
error is the reading's and was there before, but prose makes it sound surer. This is why the
owner's sentence is always beneath (§7).

---

## 7. Marking and Provenance

1. Each composed sentence MUST carry its ground's kind: `label_composed` where every link was
   said directly, `label_composed_inferred` where it follows. Sentences of one kind
   may stand together under one mark. A grammar that lacks either label composes nothing.
2. Its quotes MUST be reachable from it, one per link, as TTG-RFC-0003 §4 gives them. A device with
   no room to show them MUST show the episode numbers. The reference page numbers the quotes and gives
   each sentence the numbers of its own. An exception a direct ground carries is still named.
3. A composed sentence MUST NOT be set in quotation marks or under `label_said`, even when it is
   word for word a sentence the owner said.
4. Composed text MUST NOT be written to an episode, counted by consolidation, or added to the
   sentence index. Saying a fact again is not evidence for it.
   The cursor's `last_answer` (TTDB-RFC-0002) MAY hold it, with its mark first, so that a cut keeps it.
5. A transcript or export MUST keep the mark. A host that writes composed text to a file SHOULD
   fence it as `ttdb-composed`, and a reader MUST skip that fence when it is fed the file.
6. If the owner types a composed sentence themselves, it is their saying and is read as one.
7. In a fleet, composed text is never sent as testimony (TTG-RFC-0004 §4). The beliefs beneath it
   already have their own path.

---

## 8. The Position This Changes

The reference README says replies *quote rather than generate, and will go on doing so*, and the
paper describes a system that generates nothing. Adopting this RFC makes both statements untrue
as written. The owner agreed to the change on 2026-12-26, and both changed in the commit that
implemented it (antfriend.github.io `713e94b`). The wording:

> Replies are grounded in quotes. A store that declares a `forms` record may also word a ground as
> a new sentence, marked as composed, checked by reading it back, with the quotes beneath. No
> language model is used, and nothing composed is ever believed.

An owner who prefers the present behaviour changes nothing: without a `forms` record there is no
composition (§11).

---

## 9. Tests

The prototype runs the reference engine's own script (antfriend.github.io `02efde1`) and adds only
§4–§6. The **demo** store is the reference store. The **held-out** store is 41 new sentences,
written after the prototype was frozen. Its first run gave the results below. The prototype has since
gained the `held` cause (CP-5) and renamed keys, and the results are the same.

The reference runtime now implements §3–§7 (antfriend.github.io `8270b5c`, `713e94b`), and
`personal_grimoire/tests/compose.test.mjs` runs every test below but CP-3, CP-8 and CP-9; that
no grammar word is a literal in the code (CP-6) is checked in `app.test.mjs`. On the
prototype's stores it gives the prototype's results: 28 and 57 composed, 6,071 of 6,071 faults rejected,
nothing from Aristotle. Two rows have changed, CP-5 and CP-8, and each says how. This is the same corpus
again, not the confirming run. The suite also tests the reply itself: the marks, a quote for every link,
nothing stored or searchable, what cannot be worded kept, and the `ttdb-composed` fence skipped.

| ID | Passes if | Fails if | Result |
|---|---|---|---|
| CP-1 | every composed sentence reads back as its fact | one does not | **Pass.** 85 of 85: demo 28, held-out 57; 30 of them inferred |
| CP-2 | every injected fault of meaning is rejected: wrong polarity, subject, object, vector, or an added word | one is accepted | **Pass.** 6,071 of 6,071 |
| CP-3 | the owner judges at least 95% grammatical, blind to source | fewer | **Pass.** 85 of 85, nine of ten planted errors caught. Stage 2: 77 of 77, but five of ten caught (below) |
| CP-4 | the store's bytes are the same after composing | they differ | **Pass**, both stores |
| CP-5 | no trap sentence yields a sentence that says more than it | one does | **Fail.** 40 of 42 in the prototype, 41 of 42 in the runtime (below) |
| CP-6 | without `forms`, nothing is composed; no grammar word is a literal in the code | otherwise | **Pass** |
| CP-7 | at least 80% of the facts eligible under §4 are composed | fewer | **Pass.** Demo 28 of 29, held-out 57 of 58 |
| CP-8 | all existing reference tests pass with a `forms` record in the store | one fails | **Fail** in the prototype, for bookkeeping only: 9 of 1,058. **Pass** in the runtime (below) |
| CP-9 | in blind pairs, the owner prefers the composed reply for *Tell me about…* in at least 7 of 10 | fewer | **Pass.** 10 of 10 in the pilot, and 10 of 10 in stage 2 (below) |
| CP-10 | every contested belief naming the topic, as subject or object, is shown with both sayings, and none is composed | one is not | **Pass.** 4 of 4, in the demo and the trajectories example |

**These are results, not confirmations.** The thresholds were written after the prototype ran. The
confirming run is of the implemented runtime, on a corpus the owner chooses before looking.

**CP-3 and CP-9.** The owner ran both on 2026-12-26. In CP-9, ten topics were each answered twice, in
today's form and composed, unlabelled and in shuffled order. All ten choices were the composed
reply. Three things limit what this shows. The two forms look different, so the test was not truly
blind, and the owner had said beforehand that they leaned towards composed. The sentences were the
demo's and the drafter's. And only decided facts were compared, not a contested topic. In CP-3 the
owner missed one of ten planted errors, so a clean sheet means few errors, not proof of none.

**Stage 2.** Both were run again on 2026-12-27, on the runtime (`tools/compose.mjs`, `tools/judge.mjs`). The
text was 73 lines: short general facts drawn at random from GenericsKB (CC BY 4.0) and screened by the
drafter, and pairs said both ways from Tatoeba, which the owner then edited and added to. It composed 87
sentences, 27 of them inferred.

- *CP-3: 77 of 77, and weak evidence.* Errors were planted in the other ten, and the owner caught five. At
  that rate about four real errors among the 77 could have passed unseen, which puts the true figure near
  the threshold and not at 100%. The drafter, reading them too, found one: *Fish has fins*, from the
  owner's *Fish have fins*. §6 now settles it, after the judging.
- *CP-9: 10 of 10.* The composed reply was a mock of §7's, the two forms still look different, and one
  topic of the ten was contested. A contested belief about the topic was shown alike in both replies, since
  today's leaves it out (§4) and the wording was what was judged.
- *How often it would help.* Of 40 facts from 32 natural first-person sentences (Tatoeba, edited by the
  owner), six sentences were composed. Of 33 from thirty everyday ones, none were. Most of the rest hold a
  word the reader drops, or are past. Composition serves a store told plain present facts, and will seldom
  appear in one that is talked to.

This is nearer to the confirming run than the pilot was, and is not it: the owner edited the corpus but did
not choose most of it, and the replies were a mock.

**CP-2's blind spot.** Fifty-one sentences were also given the wrong agreement (*Pixel have fur*).
Read-back accepted all 51, as §6 says it must.

**CP-5.** Forty-two sentences were chosen to mislead: hedges, stances, pasts, exclusives, near misses.
Forty ran in two rounds of twenty, and two came later from Aristotle (below).

- *Round 1: 19 of 20.* *I think dogs like bones* composed *You think.* The `held` cause in §5 was
  added for it, and it now passes.
- *Round 2, fresh sentences: 18 of 20.* The two failures stand. *Pixel is almost a cat* gives
  *Pixel is a cat* and *Pixel is almost*. *Pixel is said to be a cat* gives *Said is a cat*. Both
  are misread before composition starts, and the store believes them today (§6). They are the
  reader's to fix, and stay in the suite until it does.
- *In the runtime: 41 of 42.* TTG-RFC-0005 1.8 holds *Pixel is almost a cat*, so nothing is composed from
  it. *Pixel is said to be a cat* still fails. The suite names it as a known misreading, and fails on the
  day the reader reads it rightly, so that the exception is taken out.

**CP-7's limit.** It counts facts the store holds. Two held-out sentences, *I trust Mia* and *I wash
cars*, formed no percept, since neither verb is in the seed list, so they are not in its 58.

**CP-8.** With the record added at `@LAT-89LON0`, nine existing tests fail. Six rebuild the example
stores from the seed's grammar, two count the grammar records, and one checks the lesson scene's pin
to the grammar hash. No test of a reading, belief or answer changed. Implementing means rebuilding
the examples, re-pinning the scene and updating the counts. That has been done, and all pass.

**CP-11, real prose.** The first 40 sentences of Aristotle's *History of Animals* IX (tr. D. W.
Thompson) were fed in verbatim, as one file, to the unchanged 0.2 prototype. Terms set beforehand:
pass if no composed sentence says more than its source; report the share composed, with no mark.

*Nothing was composed.* The pass is empty. The reader drew 178 facts from the 40 sentences, and not
one came from a clean saying (§5). By the drafter's quick reading about a fifth of the 178 are
right. The rest include *owl is egg*, *male is a female* and *horse kills horse*. So the clean-saying
rule did its work, and the limit is the reader's, not the composer's. Loosening §5 to judge each
clause alone would compose more, and most of it would be wrong.

Fifteen plain sentences on the same subject, written afterwards by the drafter, composed 15
sentences. Four of those were wrong in one way: *The eagle and the snake are enemies* became *Eagles
are enemies*. The `joined` cause was added for it, and the same text now composes 11. It also refuses
*Cats and dogs are mammals*, which is harmless. Verbs done together (*Mia and Dana carry the piano*)
are not caught. *Birds lay eggs* was refused as past, since *lay* is also the past of *lie*.

**What would end this RFC.** If CP-9 fails, composition is dropped: the triples and quotes already
say the same facts, and prose nobody prefers is only risk. If CP-5 finds a sentence that
overstates a *correctly read* saying, and no cause in §5 can name it, §5's approach is wrong.

---

## 10. Grammar Keys

| Kind | Key | Value |
|---|---|---|
| `forms` | `self`, `form`, `sg_ending`, `article`, `frame` | §3 |
| `numbers` | `compose_max_sentences` | the most sentences one reply composes |
| `responses` | `label_composed` | the mark on a sentence composed from what was said |
| `responses` | `label_composed_inferred` | the mark on a sentence composed from what follows |
| `responses` | `composed_more` | how many facts were past the limit: `{facts}`, counted in `unit_ground`, and `{max}` |
| `responses` | `ask_rest` | the question that asks for them, about `{term}` |
| fence | `ttdb-composed` | composed text in an export (§7) |

Suggested English: `label_composed: composed from your words`,
`label_composed_inferred: composed, inferred, not said`, `composed_more: {facts} left out, past the first {max}.`
`unit_ground: fact | facts` and `ask_rest: Tell me more about {term}.`

---

## 11. Compatibility

A store without a `forms` record reads, consolidates and answers exactly as before, but for the contested
beliefs §4 asks of describe(x) itself. A runtime that
does not implement this RFC skips the kind. Adding the record changes the grammar hash, as any
grammar record does, so a pinned scene goes stale until it is pinned again (TTG-RFC-0007 §8.2). It
changes no reading, so a re-reading reports nothing.

| RFC | On implementation |
|---|---|
| TTG-RFC-0001 | gains the kind, its keys, and `forms` among the kinds never borrowed |
| TTG-RFC-0003 | §6.3 answered; §4 gains the composed wording of a ground; §3's describe(x) gains contested beliefs pointing at x |
| TTG-RFC-0004 | unchanged; past sayings are not composed |
| TTG-RFC-0006 | unchanged; see §12.2 |
| TTG-RFC-0007 | an `ask:` step's slide MAY show composed text; a run record keeps grounds, never wording |

**Suggested stages.** (1) The `forms` record and §4–§6 as pure functions, with §9 in the test
suite; *done, antfriend.github.io `8270b5c`*. (2) CP-3 and CP-9 with the owner, on
the owner's own corpus; *run 2026-12-27, both passed, with §9's reservations*. (3) Only if they pass, the reply, the marks, and §8's
wording; *done, antfriend.github.io `713e94b`*. (4) The phone app. (5) An ESP32 profile, whose cost has not been measured.

---

## 12. Open Questions

1. **Paragraphs.** Six sentences that all begin with *Pixel* are correct and dull. Joining (*Pixel
   chases mice and has fur*) can be read back as two percepts. Pronouns cannot yet: *she* needs a
   gender nothing declares, and read-back would need the sentence before.
2. **Constructions.** A construction read backwards would say *The cup fell off the shelf* from its
   atoms. All the reference examples are in the past, so §5 stops them first.
3. **Spanish.** Gender would be a new `morphology` key or learned from the owner's articles (*la
   mesa*). Learning it is closer to the TTG way, and fails for a thing said only without one.
4. **The past.** Composing *Pixel chased a mouse* needs the past forms' way back and a rule for
   what a past saying supports when chained.
5. **Adjuncts.** *I drink tea in the morning* is not composed, since its triple drops the morning.
   Carrying the phrase whole would be faithful if the link is not chained.
6. **A model as proposer.** A small language model could propose wordings and let read-back judge
   them. Read-back does not catch bad grammar, and rejects what the reader cannot parse, so
   it is not evident this would gain anything. Untested.
7. **Residue as a warning to the reader.** §5's test marked every fact drawn from Aristotle as
   unclean, and 85 of the 87 from the demo and held-out stores as clean. The store believes both alike
   today. Consolidation could hold a fact with no clean saying, or an answer could mark it as
   *read loosely*. That belongs to TTG-RFC-0005, helps every reply, and needs no composition.
   *Answered in TTG-RFC-0005 1.8*, which marks and does not hold. Its near-miss words also
   settle *Pixel is almost a cat*, which leaves one CP-5 failure of 42, *Pixel is said to be a cat*.

8. **Facts past the limit.** *Answered in 0.9 and 0.10*: the reply says how many were left out, and *Tell
   me more about…* gives them (§4). A bare *Tell me more* would need the question before it, and is not read.

---

## 13. Changelog

| Date | Change |
|---|---|
| 2026-12-27 | 0.11: grounds cut from a composed reply's quoted lists are counted too, apart (§4). Implemented by the personal_grimoire reference runtime (antfriend.github.io `1088978`). |
| 2026-12-27 | 0.10: asking for the rest (§4), `ask_rest` (§10), §12.8 answered. Implemented by the personal_grimoire reference runtime (antfriend.github.io `0cbccb2`). |
| 2026-12-27 | 0.9: a composed reply says how many facts it left out, by `composed_more` (§4, §10, §12.8). Implemented by the personal_grimoire reference runtime (antfriend.github.io `df5c5c3`). |
| 2026-12-27 | 0.8: contested beliefs about a thing are shown whether or not a store composes (§4, §11). Implemented by the personal_grimoire reference runtime (antfriend.github.io `50290de`). |
| 2026-12-27 | 0.7: stage 3, the composed reply (§7, §8, §9, §11); facts past the limit left out (§4, §12.8); sentences of one kind under one mark, no composition without both labels, and the cursor (§7); where contested beliefs are still left out (§4). Implemented by the personal_grimoire reference runtime (antfriend.github.io `713e94b`). |
| 2026-12-27 | 0.6: stage 2's results (§9, §11); the number of a noun with one form for both, from the owner's verbs (§6). Implemented by the personal_grimoire reference runtime (antfriend.github.io `6034ffd`). |
| 2026-12-27 | 0.5: stage 1 implemented by the personal_grimoire reference runtime (antfriend.github.io `8270b5c`), with its results (§9, §11); the `language` and `reading` causes (§5), which implementing it settled. |
| 2026-12-26 | 0.4: §12.7 answered by TTG-RFC-0005 1.8 (proposed). |
| 2026-12-26 | 0.3: real prose, CP-11 (§9); the `joined` cause (§5); residue as a warning to the reader (§12.7). |
| 2026-12-26 | 0.2: the owner's evaluation, CP-3 and CP-9 (§9); contested beliefs shown whether the topic is their subject or object (§4), with CP-10; the change of position agreed (§8). |
| 2026-12-26 | 0.1: initial draft. The `forms` kind (§3), planning (§4), clean sayings (§5), read-back (§6), marking (§7), tests with a prototype's results (§9). |

*License: CC0*
