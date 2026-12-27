# TTG-RFC-0005: Shapes — Alternating Segments, Lists, Mentions and Amendments

**Version:** 1.9
**Status:** Stable — implemented in the personal_grimoire reference runtime
**RFC Number:** 0005
**Project:** toot-toot-engineering
**Component:** Toot Toot Grammar (TTG)
**Depends on:** TTG-RFC-0001, TTG-RFC-0002, TTG-RFC-0003, TTDB-RFC-0001, TTDB-RFC-0004
**Author:** antfriend
**Created:** 2026-09-21

---

## 1. Abstract

TTG-RFC-0002 read a clause as one pattern, subject–verb–object, over single terms. This RFC
generalises it: a clause is **any alternating run of nounish and verbish segments** — `N`,
`V`, `N V`, `V N`, `N V N`, `N V N V N`, … — where a segment is a whole phrase or a list, and
each verbish segment relates the nounish segments either side of it. *Subject–verb–object is
still a shape; it is one of many.*

The result of reading a sentence is its **shape**, written into the episode beside the words
in the owner's own notation. Because every labelling of words into segments is a valid
shape, the owner can overrule any reading: mark a span nounish or verbish, set it aside, or
bind words into one term, before a sentence is written or after. A correction to a sentence already
said is an **amendment**: kept beside the episode, never in it.

A sentence of one segment is allowed. Said as a statement it is a **mention**: the term is
recorded and counted, and nothing is believed about it. An unknown lone word is nounish.

Clauses open inside the chain. A relative clause, with its antecedent as subject or as object,
closes at the next verb, which returns to the thing the clause was about — unless that verb is
bare and goes on with the relative's own chain. Not everything a sentence says is asserted:
what a list joined by *or* says, the clause a stance verb such as *doubt* or a stance noun
such as *idea* takes, a clause reported after a thing, and both readings of a sentence the
grammar can read two ways, are **held** — written with polarity `?`, or `?-` for a held
denial, seen and searched, never believed (§3). The two readings of one sentence are named,
so a reply and a question see one saying with two readings, and the owner may say which was
meant (§4). A hedge the
owner meant as fact is set aside, and what it held is said (§4). When the grammar changes,
the sentences it now reads differently are reported, never rewritten, each in the context the
sentences before it stand as, and the owner may take the grammar's new reading as an
amendment that names the grammar — one sentence, or all of them in order (§5.1).

A reading may also leave words out that nobody meant it to. A belief that rests only on such
sayings is **loose**: still believed, and said to be loose wherever a reply rests on it (§3).

---

## 2. Segments

Every token of a sentence receives one label:

| Label | Meaning |
|---|---|
| `N` | nounish: part of a nounish segment |
| `V` | verbish: part of a verbish segment |
| `L` | a link that ends a clause: punctuation other than `list_sep`, a `subord` word, a `filler` word, or a `conj` whose both sides are clauses (TTG-RFC-0002 §2) |
| `C` | a `conj` between a nounish segment and a verbish one: a new clause that **inherits the subject** (*cats chase mice and eat cheese*) |
| `R` | a `relative` word between a nounish segment and a verbish one (*mice that eat cheese*), or between a nounish segment and a phrase with a verb later in the clause (*the dog that the cat chased*): a link that opens a relative clause (§3). A word that is both `relative` and `subord` (*que*) is `R` there and `L` anywhere else. A relative word that is also a `det` opens the second kind only before a phrase starter, a `self` or an `anaphor` word, or a bare word with a verb straight after it when a thing comes before the relative word: *the dog that cats chase* opens one, *gave the dog that bone* and *Pixel and that cat* keep their determiner. A `relative` and `subord` word does the same (*el perro que gatos persiguen*), and after a `prep` that follows a `stance_noun` opens only this second kind (*la idea de que los gatos ladran*) |
| `A` | an **aside**: words inside the lexicon's `aside_marks`, left out of the reading altogether (§4) |

Within each clause, tokens are labelled left to right. The six predicate rules of
TTG-RFC-0002 §3 decide where a verbish segment **begins**, now applied at every position
rather than once per clause:

1. an `aux` or `modal` token begins one, and carries through a following `cop`, `hav` or
   content word;
2. a `cop` token begins one: a following progressive is its verb; else a declared `phrase:`
   after optional `det`/`quant` words, or a `prep`, joins it (*is part of*, *is in*);
3. a `hav` token begins one: a following participle or irregular form is its verb;
4. a content word whose verb lemma is a VECTOR term or a seed, once a nounish segment has
   begun, not straight after a phrase starter or `prep`;
5. under the same position rule, a content word straight before a phrase starter, or wearing
   `participle_ending`;
6. with no structural word in the clause at all, the middle of exactly three content words.

A verbish segment then **continues** through a `prep` that opens a noun phrase (the phrasal
verb, *live in houses*) and through an `infinitive` marker before a verb (*want to eat*). An
infinitive marker also *begins* one after a nounish segment (*taught me to bake*). The verb
after the marker must be followed by a thing, or be a verb the owner already uses, so *went
to work* stays `go_to | work`. In an object relative a `prep` with nothing after it — the
clause's end, or a verb — joins the verb too, and its thing is the gap: *the house that I
live in is big* is `[the house] that [i] {live in is} [big]`. An `object_mark` word never
joins a verb that is not a `motion` verb: *Pixel persigue a los ratones* is `[pixel]
{persigue} [a los ratones]`, *Pixel va a la tienda* is `[pixel] {va a} [la tienda]`.

**The alternation is the constraint.** A content word straight after a verbish segment is
nounish, however verb-like it is (*like fly fishing*). A second verbish segment in one clause
needs a cue — a `relative` word before it, a `conj`, a noun phrase after it, or a `stance`
verb before it (*I think cats bark*) — so *I had a good drink* is `[i] {had} [a good drink]`,
not a drink that does something.

A `stance` verb that opens its clause is verbish when a phrase starter, a `self` or
`anaphor` word, or a `subord` or `relative` word follows it: *Suppose it rains*, *Creo que…*.
Otherwise it is read like any other word, so *Hope is good* is about hope.

After the verb of a relative with a subject of its own, a verb straight after it begins the
next predicate: *the dog that the cat chased ran away* is `[the dog] that [the cat] {chased
ran} [away]`, and its two predicates are split at the second verb (§3). So does a `cop` or
`hav` after the relative's own `hav` or `cop` when no verb follows it: *the cheese that Pixel
has is old* splits `{has is}` at *is*, and *has been eating* stays one predicate.

After a relative's own verb, when the relative hangs on a thing before the clause's own verb
and the relative's verb does not take a thing (verb frames, below), a content word that is a
verb begins the clause's verb — unless another verb follows before the clause ends, a list
goes on or a new clause is joined: *cats that hunt eat mice* is `[cats] that {hunt eat}
[mice]`, while *birds that sing love songs are happy* keeps `[love songs]` a thing and *people
that like fly fishing are patient* keeps *fly* in it. The segment is split at the second verb
as an object relative's is (§3).

A content word the lexicon does not list that ends in a morphology `adverb_ending`, straight
after a thing and straight before a verb, is an `adverb` — unless the corpus knows it as a
term, `adverb_guard` lists it, or the owner marked it nounish: *the dog that the cat quickly
chased ran away* is `[the dog] that [the cat] {quickly chased ran} [away]`; *Pixel's family
eats fish* keeps *family*.

Where the morphology declares `self_ending` (a grammar that drops its subjects), a finite verb
may open its clause unless a verb follows it at once: *No como carne* is `{no como} [carne]`,
and *Como es tarde* leaves *como* to be read otherwise.

A `conj` or `list_sep` between two verbish segments makes one verbish **list** (*fly, swim
and sing*); between nounish ones, one nounish list (*cats, dogs and ferrets*). `neg` and
`adverb` words belong to the verb beside them, else to the thing after them.

Two segments of one kind side by side are one segment. So **any labelling is a valid
shape**, which is what lets the owner relabel freely (§4).

A sentence whose only content word the corpus knows as a VECTOR and not as a THING is
verbish; any other lone word is nounish.

---

## 3. Reading a Shape

A clause is a sequence of segments `S0 S1 … Sk`. Each verbish segment `Si` reads its
neighbours:

- **subject**: the members of `S(i−1)` if it is nounish; for the first verbish segment of a
  `C` clause, the subject inherited; otherwise **unstated**, written `-`;
- **object**: the members of `S(i+1)` if it is nounish; otherwise none, written `-`.

So `N1 V1 N2 V2 N3` is the chain `(N1 V1 N2)` and `(N2 V2 N3)`: *I saw the man eat cheese*
is `self see man` and `man eat cheese`. This is TTDB-RFC-0006's before→after transition read
literally, one link per verb.

**Members.** A nounish segment is read with the noun phrases of TTG-RFC-0002 §3. Before the
first verbish segment every non-prepositional phrase is a member (a subject list); after it,
the leading run of phrases is (an object list), and a segment that opens with a `prep`
phrase has none — except an `object_mark` phrase straight after a verbish segment, which is
the verb's object like any other (*a los ratones* is `ratón`). Prepositional phrases are **adjuncts**: each is a `comention` of the
segment's first member, or of the subject if it has none. A member's head is its last word,
or its first where the lexicon declares `head: first`; a `premod` word opens a phrase like a
determiner and is never its head (*dos gatos* is `gato`). Its term is the head's noun lemma,
and it keeps its own quantifier and its own `neg` (*I like cats but not dogs* is `self like
cat +` and `self like dog -`).

**Modifiers.** A member's other content words — every one but its head, before it under
`head: last` and after it under `head: first` — are its **modifiers**. What they do is the
lexicon's `modifier`:

- `drop`, or absent: they are dropped, and the member's term is its head's (*black cats* is
  `cat`).
- `subclass`: the member's term is its words' noun lemmas joined by `phrasal_join` in the
  phrase's own order (*black cats* is `black_cat`, *los gatos negros* `gato_negro`), and the
  clause it is read in also says, once per such term, `<term> | <class_of> | <head> | + | -`
  and, for each modifier, `<term> | <property> | <modifier> | + | -`. These are said
  whatever the clause's polarity or holding: a phrase names its subclass, it does not assert
  it. A modifier listed in the lexicon's `privative` makes no `class_of` percept (*a fake gun*
  is not a gun). A member with more modifiers than `modifier_max_words` is read as under
  `drop`. A clause with no verbish segment says no subclass (a mention says nothing).

A subclass is a term like any other, so a later phrase that names it is bound unmarked
(§4) and says no new `class_of`, and a longer phrase is a subclass of it (*the big old black
cat* is `big_old_black_cat | is_a | black_cat`). Specificity (TTG-RFC-0003 §3) does the rest:
a subclass inherits from its head, never the reverse. A question never checks the percepts a
phrase says of its subclass: *Do black cats bite dogs?* checks only `black_cat bite dog`.

**Denials that lose a modifier.** Under `drop`, a member that lost a modifier names something narrower
than its term, and denying the narrower thing does not deny the wider: *I don't like bad dogs* does not
say that the speaker does not like dogs, nor *Dogs are not wild animals* that dogs are not animals. Where
the lexicon says `modifier_denied: hold`, a percept that would be denied is held as `?-` if its subject or
its object is **narrowed**: a member with two or more content words, and with neither a `det` that is not
a `generic_det` nor a `poss`. Those name one particular thing, and *I don't like the old bridge* and *I
don't like my new boss* are denied as said. The rule holds in the clause a construction reads as in any
other. Another member of the same list is judged alone: *I don't like bad dogs or cats* denies cats. A
tell whose percepts were held for this says which phrase was narrower (`noted_narrowed`).

Absent, such a denial is believed of the term, as before 1.9. Under `subclass` nothing is lost and the key
does nothing. A saying that is not denied is read as before, so *Black cats bark* still says that cats bark
(§8.13).

**Predicates.** A verbish segment is a list of items split at `conj` and `list_sep`; every
item takes the segment's subject and object. An item is a sequence of predicates, split
where an `aux`, `modal`, `cop` or `hav` follows a verb (*cats that hunt are fast* is `cat hunt
-` and `cat has_property fast`), and, in a relative's own verbish segment or an object
relative's, where a content word follows one (*hunt eat*); `neg` and `adverb` words between
the two go with the second (*cats that hunt never eat mice* denies the eating). Only the last
predicate takes the object. A predicate's
vector is, in order:

1. a declared `phrase:` after a `cop` (and optional `det`/`quant`) → its vector;
2. `cop` + `prep` → the prep;
3. `cop` alone → `class_of` or `property` per object, as in TTG-RFC-0002 §4;
4. `hav` alone → the `possession` role; `hav` before a `cop` is read from the `cop` (*has been
   happy* is a property, *has been sleeping* is `sleep`);
5. otherwise its content words, as verb lemmas, and its particles (`prep`, `infinitive`) after
   the first, joined by `phrasal_join`: `sleep_in`, `move_to`, `want_to_eat`. `aux`, `modal`,
   `neg` and `adverb` words never name a vector.

Polarity is `-` when the predicate, the subject member or the object member carries a `neg`,
or the subject a `quant_none`; the quantifier is the subject member's. A held percept keeps
that polarity behind its `?` (below).

**Clauses inside the chain.** Reading left to right keeps a stack of open clauses: the
sentence's own, and any relative or stance clause opened inside it. Each remembers its last
nounish segment, which is the next verb's subject, and its last verb.

- A **relative** opens at an `R` link. Straight before a verbish segment, its verb takes the
  antecedent as subject (*mice that eat cheese*). Before a nounish segment, that segment is
  its subject, and its verb's first predicate, if it has no object of its own, takes the
  antecedent as object (the **gap**) — a verb or possession, never a copula: *the dog that the
  cat chased ran away* is `cat chase dog`. In that verbish segment a content word straight
  after a content word begins a new predicate.
- **Where the gap is filled.** A verb takes the gap for possession, or for a vector that
  takes a thing (*I like the dog that the cat chased*, once *cats chase mice* is said). What
  a verb takes is learned from every saying that stands, held as well as said — whether a
  verb takes a thing is a fact about the words, not the world — except a percept of one
  reading of two (below), which is the grammar's guess, and is counted as the verb's
  **frames** (below). The gap is **sure** before the clause's own first verb — the antecedent is
  a subject, and only an object relative can follow it — when a finite verb is still to
  come for the clause the relative hangs in (*I think the man that the cat chased is fast*),
  and after any verb that is not a stance verb, which cannot hear a clause (*I like the dog
  that the cat bit* is `cat bite dog`). Where it is sure, any other verb takes the gap too,
  unless it is **lone**: it does not take a thing, and the grammar lists it `intransitive` or
  the corpus has its vector without an object (*the rule that cats bark is old* holds `cat bark`; *the day that
  the cat ran was hot* is not `cat run day` once *Pixel runs* is said, nor *the rule that dogs
  bite is old* `dog bite rule` once *I doubt dogs bite* is). The list speaks only for verbs
  the corpus has not met; a verb that takes a thing takes one, listed or not. A verb ending on a preposition with nothing after it takes the gap as
  that preposition's thing (*I like the house that I live in* is `self live_in house`),
  unless the relative hangs on a stance verb's first thing, where it may be the clause the
  stance hears (*I told the man that the cat came in* holds `cat come_in`). A verb whose own
  object follows the preposition joined to it gives the preposition up when its stem would
  take the gap, and that object becomes an adjunct of the antecedent: *the cat that I saw in
  the garden sleeps* is `self see cat` and `cat with garden`.
- **The grammar's gaps.** A percept whose object, or lack of one, the grammar decided at a
  gap is the grammar's reading, not the owner's words: a gap a verb took (*the dog that the
  cat bit* is `cat bite dog`), a stranded preposition's (*the house that I live in*), and a
  gap no verb took, whose verb then has no object (*I emailed the man that the cat sleeps*
  holds `cat sleep`). A percept whose object follows its verb in the owner's words is not,
  and neither is one the owner chose between two readings (`reading:`, §5). The grammar's
  readings are written beside the percepts, one line per sentence, after any holds lines:

  ```
  gap: <sentence> | <percept ordinals, space separated>
  ```

  Ordinals count the sentence's `percept:` lines from 1, as for holds lines. A consumer MUST
  skip, count and report a malformed gap line — not two columns, a sentence that is not an
  integer, no ordinal, or an ordinal that is not a percept line of that sentence — which
  marks nothing.
- **Verb frames.** A vector's frames are the episodes whose standing percepts give it a thing
  and those that give it none, each counted once per episode, the episodes in which only the
  grammar's readings (above) do so apart. With the `numbers` keys:

  | Key | Meaning | Absent |
  |---|---|---|
  | `frame_grammar_weight` | What an episode counts for when only the grammar's readings give the frame | it counts in full |
  | `frame_min_episodes` | The weighed count of episodes with a thing a vector needs to take one | any count above 0 |
  | `frame_preempt_ratio` | Above 0: a vector whose weighed episodes without a thing reach this many times those with one takes none | no preemption |

  So a vector **takes a thing** when its weighed episodes with one are above 0 and reach
  `frame_min_episodes`, unless it is preempted. The reference values, 1, 1 and 0, reproduce
  a store that declares none: any episode with a thing is enough. A vector's record shows its
  frames (TTG-RFC-0002 §5.2).
- **A reported clause.** An object relative whose gap no verb takes was never one: after a
  verb's object the relative word began a clause reported to that thing, and every percept
  in it is held: *I emailed the man that the cat sleeps* is `self email man +` and `cat sleep
  ?`; *I emailed the man that the cat chased the mouse* holds `cat chase mouse`. After a
  stance verb's first thing this is the same rule, not a second one: the stance keeps its
  thing, and the clause is a relative when its verb takes the gap (*I told the man that the
  cat chased* is `cat chase man`) and reported when it is lone (*I told the man that the cat
  sleeps* holds `cat sleep`). A verb that is neither — one the corpus has not met, and the
  grammar does not list — could be either, and both readings are held: *I told the man that
  the cat bit* holds `cat bite - ? a`, the bite reported, and `cat bite man ? b`, the man
  bitten. Once the owner says the verb with a thing, a re-reading (§5.1) offers the relative. After a **stance noun** — a `stance_noun`, whose clause says
  what the noun holds — it is always reported: *the idea that cats bark is silly* holds `cat
  bark` and says `idea has_property silly`.
- A **relative closes** when a verb arrives after its own verb — the next predicate or the
  next verbish segment — unless that verb is bare and goes on (below). Every relative it
  holds closes with it, back to the clause the outermost one hangs in, and that verb takes
  that clause's last nounish segment — the antecedent: *cats that chase mice are fast* is
  `cat chase mouse` and `cat has_property fast`; *cats that chase mice that eat cheese are
  fast* is about cats; *cats that chase mice eat cheese* is `cat eat cheese`.
- **A bare verb goes on.** A verb in the form its lemma is written in (*eat*, *comer*), or
  wearing a `progressive_ending` with nothing before it, is **bare**: not finite. A bare verb
  after a relative's own verb stays in the relative — its subject is the relative's last
  thing, or the gap when the verb before it took the gap — while the clause the relative
  hangs in is still waiting for its verb and a finite verb is still to come outside any
  later relative: *the man that saw the cat eat cheese is tall* is `man see cat`, `cat eat
  cheese` and `man has_property tall`; *the cat that I saw eat cheese is fat* is about the
  cat. It stays, too, when the bare form cannot be finite for the thing it would close back
  to: the morphology's `bare_finite` lists the subjects a bare form is finite for (`plural`,
  `self`; `-` for none, as in Spanish, whose bare form is the infinitive), so *the man that
  saw the cat eat cheese.* is the cat eating, and *the men that saw the cats eat cheese.* is
  the men. Where the morphology declares `bare_ending`, a bare form also wears one, so a
  finite form the lemmatiser misses (*cazaron*) is not taken for bare. When the bare form
  agrees with the thing it would close back to, the relative's verb is a chain verb, and no
  finite verb is to come, the sentence reads either way — *the men that saw the cats eat
  cheese.* is the cats seen eating, or the men eating — and **both are held**: `cat eat cheese
  ? a` and `man eat cheese ? b`, beside the said `man see cat`. If both readings give the verb
  the same subject (*the cats that I saw eat cheese.*), there is nothing to hold. Where that
  clause already has its verb, the bare verb stays only after a **chain**
  verb, one that takes a thing and then a bare verb the thing does (*see*, *make*, *let*):
  *I like the man that saw the cat eat cheese* is `cat eat cheese`, while *I saw the cat
  that chased the mouse run away* is `cat run away`.
- **Chain verbs are learned.** A chain verb is one the grammar lists `chain`, or one the
  owner's own words show: a clause no relative holds, in which the verb's thing is followed
  by a bare verb that cannot be finite for that thing. *I spied the cat eat fish* makes *spy*
  a chain verb — *the cat eat* is no clause, so the cat is the one eating — and then *I like
  the man that spied the cat eat cheese* is `cat eat cheese`. One such saying is enough,
  because the bare form rules out every other reading; *I spied the cats eat fish* teaches
  nothing, because *the cats eat* could be a clause, and neither does a relative's own chain,
  which may be read either way. It is learned from the shapes that stand — an amendment's,
  else the episode's — so the owner's reading of a sentence decides what it teaches. Chain
  verbs are not weighed as frames are: the bare verb is in the owner's words, not a guess at
  a gap.
- A **stance clause** opens when a verb arrives straight after a stance verb's first thing,
  or when a relative closes back onto that thing (below).

**Two readings.** A verb straight after a relative's own verb (above) that the corpus also
knows as a thing may instead begin the relative's object: *birds that sing love songs*, once
*love* is a thing, says `bird sing -` — true on either reading — and holds `bird love song ?
a` (*sing | love songs*) and `bird sing song ? b` (*sing [love songs]*). What both readings
of a sentence share is said; what only one of them says is held, and **named**: at the first
place in a sentence the grammar reads two ways its readings are `a` and `b`, at the second
`c` and `d`, and so on in reading order. At each kind of place, `a` is the same reading: the
bare verb stays in its relative, the relative word reports a clause, the thing-word is a
verb. A named percept carries its letter in a seventh column
(TTG-RFC-0002 §4) and is always held.

So a sentence the grammar reads two ways is **one saying with two readings**, not two held
sayings. A tell's reply names the readings together (`noted_readings`, each pair through
`reading_pair`), not as a choice or a stance. A question whose grounds cannot answer it
names each held saying it meets as a note, never as a ground, and the verdict is unchanged:
*Do men eat cheese?*, after *the men that saw the cats eat cheese*, is `unknown`, with
`asked_readings` naming the sentence and both its readings; after *I doubt dogs bark*, *Do
dogs bark?* is `unknown` with `asked_held`. A question the grounds do answer is answered by
them alone.

**Dropped subjects.** In a grammar that declares `self_ending` or `self_form`, a predicate
with no subject whose verb is in the speaker's own form — ending in a `self_ending`, and not
its lemma, or listed in `self_form` — has the speaker as its subject: *No como carne* is
`self comer carne -`, *Vi al gato* `self ver gato`, *Tengo dos gatos* `self has gato`. Any
other subjectless predicate is still a mention. A question whose verb is in the speaker's own
form, with nothing after it, already has its subject: *¿Qué dudo?* asks what the speaker
doubts (TTG-RFC-0003 §4).

**Stance.** A seed record may list `stance:` verbs: those whose complement is a clause the
speaker does not assert (*think*, *doubt*, *hope*, *say*, *email*), and `stance_noun:`
nouns, whose clause is held the same way (*the idea that…*, above). When a verb arrives straight after
a stance verb's first thing — or a relative on that thing closes and returns to it — the
stance verb takes the clause, not the thing: its own percept has no object, and every percept
inside the clause it opens is held, including a relative on its subject. *I doubt cats like
fish* is `self doubt - +` and `cat like fish ?`; *I think the cat that chased the mouse is
fast* holds both. The stance clause closes with the relative it sits in: *the man that says
cats bark is tall* is `man say - +`, `cat bark ?` and `man has_property tall +`. A clause
that ends on a stance verb holds the clause after it when a `subord` word joins them: *I
wonder if cats bark*. A stance verb with only a thing after it is an ordinary verb (*I believe
you*, *I believe the man that fixed the car*).

**Alternatives.** A list joined by an `alt` word (*or*) says one of its members, not each.
Every percept whose subject list, object list or verb list contains one is held, and so is
every percept of the clauses either side of an `alt` word that joins clauses: *Pixel is a cat
or a dog* is `pixel is_a cat ?` and `pixel is_a dog ?`. Subjects carry this into a clause
that inherits them.

**A denied alternative is neither.** When the predicate carries a `neg` and the alternative
is in its object or verb list, each member is denied, not held: *Pixel is not a cat or a dog*
is `pixel is_a cat -` and `pixel is_a dog -`; *birds do not fly or swim* denies both, the
`neg` of the first verb covering the list. An alternative of subjects stays held, and negated
it is a held denial (*cats or dogs do not bark* holds `cat bark ?-`).

**Hedges.** A clause with a `hedge` word in it (*maybe*, *perhaps*, *might*, *quizás*) is held
whole, as a stance's clause is: *Maybe cats bark* holds `cat bark ?`, and *I might like opera*
holds `self like opera ?`. A hedge holds no link (§3, what holds it): no percept says it. A
hedge the owner sets aside (§4) is out of the reading, so *(maybe) cats purr* says `cat purr`.

**Near misses.** *Almost*, *nearly*, *hardly*, *barely*, *scarcely*, *seldom* and *rarely* say that
something falls short of so. The reference lexicon lists them as `hedge` and `adverb`, so *Pixel is
almost a cat* holds `pixel is_a cat` and believes nothing. Before 1.8 it believed that Pixel is a cat.

A hedge that is one of a construction's own words (TTG-RFC-0006 §2) does not hold the clause that
construction reads: in a store that declares *almost off* as a shape, what it means is what the
construction says. Any other hedge in that clause still holds it.

**Tense.** A predicate is **past** when one of its words is a `past_form` (*was*, *did*,
*went*, *fue*), or when a content word among them wears a `past_ending` and is not its own verb
lemma (*moved*, but not *need*) — except after a `hav` word that is not itself a `past_form`,
so the present perfect (*has moved*) is not past. A percept takes its predicate's tense. Only
the past is marked, one line per sentence, after any gap line:

```
tense: <sentence> | <percept ordinals, space separated>
```

Ordinals count the sentence's `percept:` lines from 1, as for holds and gap lines, and a
malformed tense line is skipped, counted and reported as a malformed gap line is, and marks
nothing. A past percept is believed like any other; what its tense changes is how a later
saying of the opposite reads (TTG-RFC-0004 §3.7). A grammar that declares neither key marks
nothing past.

**Held.** A percept with polarity `?` or `?-` is **held**: said, and not asserted. `?-` is a
held denial: *I doubt cats don't bark* holds `cat bark ?-`, and a reply names it with the
negation prefix. A runtime that knows only `?` skips `?-` as malformed, so neither is ever
believed by mistake. Like a mention it
names terms, creates them if new, counts toward `seen` and is searchable; it never
consolidates into a belief, never contradicts one, and a reply names it apart from the
grounds (`noted_held`). A question still checks it: *Is Pixel a cat or a dog?* asks after
both; and a question the grounds cannot answer names the held sayings it meets (above).

**What holds it.** A held percept that a stance takes is linked to that stance. Its
**holder** is the nearest of these, from the clause it is read in outwards:

1. a stance clause: the stance verb whose clause it is (*I doubt* — *cats like fish*);
2. a clause after a `subord` word, when the clause before it ends on a stance verb: that verb
   (*I wonder* — *if dogs bark*);
3. a stance noun's clause: the stance noun (*the idea that* — *cats bark*);
4. a reported clause: the stance verb whose first thing it hangs on, else the verb before the
   relative word (*I told the man that* — *the cat sleeps*);
5. a relative hanging on a stance verb's first thing, once that thing became the clause's
   subject: that stance verb.

A percept held only because an `alt` word joins it, or only because it is one reading of two,
has no holder. The **stance percept** is the first of the sentence's percepts, not itself
held by the same holder, whose verbish segment is the holder; for a stance noun, the first
whose subject members, else whose object members, contain it. Where no percept is the stance
percept, no link is written.

A link is written beside the percepts, one line per stance percept, in the order of the first
percept each one holds:

```
holds: <sentence> | <stance percept ordinal> | <held percept ordinals, space separated>
```

Ordinals count that sentence's `percept:` lines from 1, in the block they are written in, so
comentions and mentions are counted too:

```
percept: 1 | self | think | - | + | -        I think you doubt cats bark.
percept: 1 | you | doubt | - | ? | -
percept: 1 | cat | bark | - | ? | -
holds: 1 | 1 | 2
holds: 1 | 2 | 3
```

A stance inside a stance holds its own clause, and is itself held by the outer one. A holds
line names; it never asserts. What it links stays held, is never believed and never
contradicts, and the stance percept is believed or not exactly as before.

A consumer MUST skip, count and report a malformed holds line: one that does not have three
columns; whose sentence is not an integer; whose stance ordinal is not a percept line of that
sentence, or names one with an empty vector or a vector of `-`; or whose held ordinals are
empty, name a line that is not a percept line of that sentence, name the stance percept, or
name a percept that is not held. A malformed holds line links nothing; the percepts it names
are read as if it were absent.

**A question after a stance.** An objects question (TTG-RFC-0003 §4) whose subject and vector
are a stance percept's names, for each holds line of that stance percept, what it holds, with
its saying (`asked_holds`), as a note and never as a ground: after *I doubt cats like fish*,
*What do I doubt?* names `cat like fish` as held, with *I doubt cats like fish.*

**Mentions.** A percept whose subject or vector is `-` is a **mention**:

```
percept: 1 | coffee | - | - | + | -         Coffee.
percept: 1 | - | swim | - | + | -           Swim.
percept: 1 | - | feed | cat | + | -         Feed the cat.
```

A mention counts toward `seen` for the terms it names, creates them if new, and is
searchable; it never consolidates into a belief, and a question never checks one. A sentence
that forms no percept and no comention, and names exactly one thing, is a mention of that
thing. This extends TTG-RFC-0002 §5.1: `-` is a well-formed subject or vector.

**Loose readings.** A reader that takes a triple from a sentence may find no place for some of its
words. *Lee stopped drinking soda two years ago* is read as `lee | stop | ago`, and *drinking*,
*soda*, *two* and *years* are in no percept. Where the grammar declares `loose_min_words` above 0, a
consumer finds these words for each sentence of the episode lane:

1. A **content word** (TTG-RFC-0001 §3) is **placed** if, as said or by its noun or verb lemma, it is
   a subject, an object or a vector of one of the sentence's percepts, comentions and mentions
   included, or a part of one that `phrasal_join` joins. The words of a `phrase` whose vector is
   among the percepts are placed. So are a construction's own words and ties, where a vector of its
   atoms is.
2. An unplaced word is a **dropped modifier**, and not counted, if it stands in a run of at most
   `modifier_max_words` unplaced content words straight before a placed thing, and no word of the
   run is a seed or a term the store holds. *The old bridge* loses *old* by design (§3, modifiers).
3. Any other unplaced word counts, unless it is in an aside (§4).
4. A sentence with at least `loose_min_words` such words is **read loosely**.

A sentence the owner has amended with marks of their own is never loose: the reading is theirs. An
amendment that carries a `grammar:` line took the grammar's reading, and is examined as any other.

A belief is **loose** while every saying that counts for its polarity was read loosely. One saying
read whole clears it. A loose belief keeps its polarity, its `conf` and its place in every rule and
chain, and no verdict changes. Its replies say so:

- a reply whose grounds rest on a loose belief, in any link, names each such saying once, with the
  words that found no place (`read_loosely`);
- a tell names them for what was just said (`noted_loose`), or, past `answer_max_items` sentences,
  gives the count (`ingested_loose`), as feeding a file always does.

Nothing is written. The words come from the `said`, `shape` and `percept` lines an episode already
has, so an old store is examined as it stands, and a tool can recompute the result.

*What this is not.* It finds words that were lost, not readings that were wrong. *Soup tastes better
the next day* is misread as `soup | taste | day` with every word placed or excused. A reading that is
not loose is not thereby right (Appendix A).

---

## 4. The Owner's Reading

**Shape notation.** A shape is the sentence's tokens (lowercased, contractions expanded, as
tokenised) with each nounish segment inside the lexicon's `nounish_marks`, each verbish one
inside its `verbish_marks` and each aside inside its `aside_marks`; links stand bare:

```
[cats] {chase} [mice] but [they] {do not eat} [grass].
[pixel] {chases} [mice] that {eat} [cheese].
[birds] {fly, swim and sing}.
(i think) [cats] {bark}.
```

The marks are declared per language, two characters each, open then close; they do not nest.
A store that declares no nounish and verbish marks writes no shapes. The reference store uses
`[ ]` and `{ }` — angle brackets would be stripped from fed files as HTML (TTG-RFC-0002 §2) —
and `( )` for asides.

**Marks in input.** Marks typed into the input force the tokens between them nounish or
verbish; the parser labels everything else. Nounish and verbish marks never reach the
`said:` line.

**Asides.** Words inside `aside_marks` are left out of the reading: the segments around them
are labelled and read as if they were not there, and they form no percept. This is how the
owner says a hedge was meant as fact: *I think cats bark* holds `cat bark`; `(i think) [cats]
{bark}.` says it. Because the reference store's aside marks are parentheses, a parenthesis the
owner types is an aside too (*Pixel (my old cat) purrs*), and, being ordinary punctuation, it
stays in the `said:` line.

**Binding.** Two words joined by `phrasal_join` (`ice_cream`) are one token, and so one term.
A run of up to `phrase_max_words` unmarked content words that already names a term — a THING
whose lemma contains the join, or a VECTOR — is bound the same way, so once the owner has
bound *ice cream* the words find it unmarked. Inside marks the owner's reading stands and
only an explicit join binds; that is what makes a shape read back to itself. In a `said:`
line a join between two words is written as a space.

**Round trip.** Reading a sentence's shape as input, with its reading letters if it has any
(below), MUST reproduce the same shape and the same percepts. A runtime SHOULD test this over
its parse cases.

**Choosing a reading.** Where the grammar reads a sentence two ways (§3), a shape cannot always
say which is meant: *the men that saw the cats eat cheese* has one shape whether the men eat
or the cats do. The owner chooses by letter. A sentence read with a choice takes the chosen
reading at each named place and is read as the grammar would read that reading alone — said,
or held for a reason of its own: chosen `a`, *the men that saw the cats eat cheese* says `cat
eat cheese`; chosen `b`, *I told the man that the cat bit* says `cat bite man`; chosen `a`, it
holds `cat bite -`, for a reported clause is held in any case. Letters for a place the sentence
does not have are dropped. A choice is made on a sentence already said, as an amendment (§5).

**Before a sentence is written**, the owner may relabel its shape: a host passes one shape
per sentence with the text, the percepts come from those shapes, and the episode records
them. **After**, a relabelled shape is an amendment (§5).

**Episode records.** An episode written under this RFC carries one line per sentence that
has a shape, between its `said:` and `percept:` lines:

```
said: 1 | Birds can fly and swim.
shape: 1 | [birds] {can fly and swim}.
percept: 1 | bird | fly | - | + | -
percept: 1 | bird | swim | - | + | -
```

An episode written before it has none; its shapes are recomputed from the words when needed.

---

## 5. Amendments

An episode is never rewritten (TTG-RFC-0002 §5.1). A correction to how one of its sentences
was read is an **amendment**:

```
@LAT<amend_lane>LON<episode ordinal> | created | updated | relates:<amend_edge>@<episode>

**<amend_title>**

```ttdb-amend
shape: <n> | <shape>
grammar: <n> | <grammar hash>                  only when the owner took the grammar's reading
reading: <n> | <letters>                       only when the owner chose between readings
percept: <n> | <subject> | <vector> | <object or -> | <+, -, ? or ?-> | <quantifier> [| <reading>]
holds: <n> | <stance percept ordinal> | <held percept ordinals>     where the reading links a stance (§3)
gap: <n> | <percept ordinals>                                     where the grammar read a gap (§3)
tense: <n> | <percept ordinals>                                   where a percept is in the past (§3)
```
```

- **One record per episode**, on `amend_lane` at the episode's longitude, so `@LAT91LON7`
  amends `@LAT90LON7`. It holds, for each sentence it amends, the shape that stands, the
  reading chosen, if any, the percepts they read as, and the holds, gap and tense lines that mark them (§3),
  whose ordinals count the amendment's own percept lines for that sentence. It is managed: amending again rewrites it in place and
  advances `updated`. Reading a sentence back the episode's own way — the same shape, the
  same percepts, the same holds lines and the same gap and tense lines — removes its entry; an amendment with no entries is
  deleted.
- **Consolidation** takes an amended sentence's percepts from the amendment instead of the
  episode, attributed to the episode and sentence they amend. Counting (episodes, not
  sentences), order (TTG-RFC-0004 §2) and quotes are therefore the saying's own. A malformed
  amendment line is skipped and counted like an episode's, and still stands in for the
  sentence it amends.
- **Context.** The sentence is re-read after the sentences before it in the episode, each as
  it now stands — its amendment with any reading chosen, else its episode's reading — so its
  pronouns resolve as they did.
- **Start empty** deletes the amend lane with the episode lane.
- New terms an amendment names are placed as a tell's are. Terms it no longer names keep
  their records, with the lower `seen` the replay gives them.

An amendment answers as a tell does: the `amended` verdict, then the grounds its percepts
form, then anything it disagrees with or retires.

### 5.1 Re-reading

Episodes are read under the grammar of their day, and grammars, runtimes and corpora
change — a verb the owner comes to use with a thing, a phrase the owner binds. A
**re-reading** reads every sentence of every episode again from its words under the grammar
and corpus the store holds now, each in the context the sentences before it **stand** as —
their amendments, else their episodes' readings — which is the context an amendment is made in
(§5), so what a report offers for a sentence is exactly what taking it would write. It
reports each sentence whose shape, percepts, holds lines, gap line or tense line differ from what its episode wrote: the
episode, the sentence, both readings, whether the owner has amended it, and a hash of the
grammar records it was read under. A sentence where the owner chose between two readings is
read with that choice.

A re-reading **writes nothing**. An amendment is the owner's word about a reading; a
grammar's changed opinion is not, and writing it would print the grammar's reading as the
owner's. A re-read sentence stands only when the owner amends with it (§5), so a report under
one grammar hash is how a grammar revision (TTG-RFC-0001 §13.3) is audited before anyone
accepts it.

**Taking a re-reading.** When the owner takes the grammar's reading unchanged, the amendment
entry carries a `grammar:` line naming the hash it was offered under, so what the owner took
from a grammar is never printed as what the owner marked. A runtime MUST refuse the hash if
it is not the store's grammar now — the report is stale. A reading the owner marks, even one
that started from the grammar's, carries no `grammar:` line. A report names each sentence's
standing ruling: `amended` when the owner has one, `accepted` when it is this very reading —
the same shape, the same percepts, the same holds lines and the same gap and tense lines. An
episode written before holds, gap or tense lines has none, so a re-reading offers them for
each sentence that links a stance, reads a gap or is said in the past, with its percepts unchanged; taking it writes them in an
amendment.

A host SHOULD offer the grammar's reading beside the one that stands, with the percepts it
would form — a reading can change what a sentence says without changing its shape (*I like
the man that saw the cat eat cheese*: who eats is the chain's decision, not the segments').
**Taking every re-reading** under one hash at once MUST go in episode order and read each
sentence again just before taking it, after the ones before it have been taken, so each is
taken in the context they now stand as: taking *The ice cream melted* as `ice_cream melt`
changes what *It was sweet* after it says, and the pass takes that too. A sentence that
reads differently only because an earlier one was taken is the grammar's reading under the
same hash, and is taken with it; one the owner has amended is kept, never taken. The pass
goes once: what a take changes about a sentence already passed — a verb the corpus now has
with a thing, a term now bound — is left for the next report.

**Construction traffic.** Where the grammar declares constructions (TTG-RFC-0006), a re-reading
also reports, for each, how many sentences and episodes it reads under the grammar the store holds
now, an ancestor counting what its descendants read (TTG-RFC-0006 §8), and lists those that read
none; each sentence it reports names the constructions that read it now. Traffic counts every
sentence the grammar reads, amended or not, since it is the grammar's reading and not the owner's.
Episodes do not record which construction read them, so traffic belongs to one grammar hash: two
reports, before and after a grammar change, show which constructions gained sentences and which
lost them. It is a report and writes nothing; whether a construction that reads nothing should be
named to the owner, and after how many episodes, is open.

**Scenes.** Where a scene pins the grammar it was written under (TTG-RFC-0007 §8.2), a re-reading of
the whole store also reports, as `scenes`, each scene whose pin is not the store's grammar now, with
its `say:` and `ask:` steps as that grammar reads them. It writes nothing; the owner takes it by
pinning the scene again, which a hash that is not the store's now cannot do.

The reference runtime exposes `reread(S, episode?)` (with `traffic`, `scenes`, and `readBy` on each sentence
it reports), `takeRereads(S, hash, now)`, the optional
`grammar` and `reading` arguments of `amend` and `amendReply`, an episode panel that offers
each re-reading and each of two readings, a store-bar control that counts the re-readings the
owner has not ruled on and takes them all after asking, and `tools/reread.mjs` (which prints the
traffic) with `--accept <hash>`;
the reference store's eight demo episodes read today exactly as written.

---

## 6. Grammar Keys

| Kind | Key | Meaning |
|---|---|---|
| `lexicon` | `class: relative` | Words that link a nounish segment to the verbish one after it. |
| `lexicon` | `class: infinitive` | A marker that carries a verb on or begins one (*to*). |
| `lexicon` | `nounish_marks`, `verbish_marks` | Two characters each: open, close. |
| `lexicon` | `aside_marks` | Two characters: open, close. What they enclose is left out of the reading (§4). |
| `lexicon` | `class: alt` | Words that join alternatives (*or*); what they join is held. |
| `lexicon` | `class: premod` | Words that open a phrase and are never its head, for a head-first language (*dos*, *buen*). |
| `lexicon` | `head` | `last` (the default) or `first`: which word of a phrase is its head. |
| `seed` | `stance` | Verb lemmas whose clause is held; each is also a seed. |
| `seed` | `chain` | Verb lemmas that take a thing and then a bare verb that thing does (*see*, *make*, *let*); a relative's bare verb after one stays in the relative (§3). Each is also a seed. The owner's words add to the list (§3). |
| `seed` | `stance_noun` | Noun lemmas whose clause is held, as a stance verb's is (*idea*, *news*, *hecho*). Not seeds. |
| `seed` | `motion` | Verb lemmas that go somewhere; after one, an `object_mark` word is a preposition (*ir*, *volar*). Each is also a seed. |
| `seed` | `intransitive` | Verb lemmas that take no thing: never a relative's gap (*sleep*, *bark*, *dormir*). Each is also a seed. The owner's words outrank the list (§3). |
| `morphology` | `adverb_ending`, `adverb_guard` | An ending that makes an unlisted word between a thing and its verb an adverb (*ly*, *mente*), and the words it does not (*family*). |
| `morphology` | `self_ending`, `self_form` | The speaker's own verb endings and forms, in a grammar that drops subjects (*o é í*; *soy vi*). Their presence lets a finite verb open a clause. |
| `lexicon` | `object_mark` | Words that mark a verb's thing rather than a place (Spanish *a*). |
| `morphology` | `bare_finite` | The subjects a bare form is finite for: `plural`, `self`, or `-` for none. Absent: any. |
| `morphology` | `bare_ending` | Endings a bare form wears (*ar er ir*). Absent: a bare form is its lemma. |
| `vectors` | `role: amend_edge` | The header edge type from an amendment to its episode. |
| `numbers` | `phrase_max_words` | Longest run of words bound to a known term. |
| `lexicon` | `modifier` | `drop` (the default) or `subclass`: what a member's modifiers do (§3, modifiers). |
| `lexicon` | `privative` | Modifiers that make no `class_of` percept under `subclass` (*fake*, *toy*, *falso*). Words, not a class: a class word is not a content word, and would split the phrase. |
| `numbers` | `modifier_max_words` | The most modifiers a member may have and still make a subclass. |
| `lexicon` | `class: hedge` | Words that hold the clause they are in (§3, hedges). A hedge that is also an adverb (*maybe*) is listed in `adverb` too, so it is never a thing. |
| `morphology` | `past_form`, `past_ending` | The words that make a predicate past, and the endings that do on an inflected verb (§3, tense). |
| `responses` | `changed_tense` | A note naming a change in the owner's words (TTG-RFC-0004 §3.7): `{then}`, `{ep}`, `{now}`, `{ep_now}`. |
| `numbers` | `frame_min_episodes`, `frame_grammar_weight`, `frame_preempt_ratio` | How a vector's frames decide whether it takes a thing (§3). |
| `ttdb-sphere` | `amend_lane` | The latitude amendments sit on. |
| `lexicon` | `modifier_denied` | `hold`: a denial of a member that lost a modifier is held (§3). Absent: it is believed of the term. |
| `responses` | `noted_narrowed` | The note on such a denial: `{phrase}` and `{triples}`. |
| `numbers` | `loose_min_words` | How many words without a place make a reading loose (§3). Absent or 0: nothing is examined. Reference 1. |
| `responses` | `read_loosely`, `noted_loose`, `ingested_loose` | Notes on loose readings (§3): `{text}`, `{ep}` and `{words}`; `{words}`; `{loose}` and `{sentences}`. |
| `responses` | `noted_mention`, `amended`, `amend_title` | A mention's verdict, an amendment's verdict, an amendment's title. |
| `responses` | `noted_held` | A note naming what a tell held, `{triples}`. |
| `responses` | `noted_readings`, `reading_pair` | A note naming the readings of a sentence read two ways, `{readings}`; each pair of readings, `{a}` and `{b}`. |
| `responses` | `asked_holds` | A note naming what a stance holds, for a question after the stance (§3): `{s}`, `{v}`, `{triples}`, `{text}` and `{ep}`. |
| `responses` | `asked_held`, `asked_readings` | Notes naming a held saying a question meets, `{text}` and `{ep}`, and one read two ways, with `{readings}`. |

A later language may declare its own marks, classes, `head`, `stance`, `chain` and `motion`
and `intransitive` verbs, `stance_noun` nouns, `object_mark`, and the bare, adverb and self
keys; it borrows
the role, the number and the lane like the rest (TTG-RFC-0001 §11). Merging two lexicons
merges their `head` too, which is one more reason they are kept apart.

---

## 7. Compatibility

A store without the keys of §6 reads as before, except that the percept rules of §3 apply to
every clause. A runtime that predates this RFC MUST ignore `shape:` lines in episodes (unknown
block keys, TTG-RFC-0001 §12) and the `ttdb-amend` fence (TTCP-RFC-0001 §3), and will read a
mention as a belief about the term `-` and a held percept as malformed; stores carrying
mentions, held percepts or amendments need a runtime that implements this RFC. A runtime
implementing 0.3 or earlier skips a `?-` percept as malformed, which never believes it, and
one implementing 0.4 or earlier ignores an amendment's `grammar:` line. One implementing 0.6
or earlier ignores a percept's seventh column and an amendment's `reading:` line; a named
percept is still held, so it is still never believed, and a chosen reading's percepts are
read as written. One implementing 1.0 ignores `holds:` lines in episodes and amendments
(unknown block keys), so it reads every percept as before and only misses the links. One
implementing 1.1 ignores `gap:` lines and the `frames:` line of a vector's record, and counts
percept lines rather than weighed episodes; at the reference values of the frame numbers it
reads every sentence the same, but it never reads those numbers, which TTG-RFC-0001 §2 counts
as a conformance failure. One implementing 1.2 ignores `tense:` lines, `past_form`,
`past_ending` and `class: hedge`: it reads a hedged clause as said, and a change in tense as a
contest. One implementing 1.3 ignores `modifier`, `privative` and `modifier_max_words`,
so it reads as under `drop`: the same as this RFC for a store that ships `drop`, as the
reference store does. Held sayings now teach what a verb takes, which can change how a relative
is read in a store that holds some. The
published bAbI outcomes (tasks 1 and 15, every condition) are unchanged under the reference
runtime.

A store that does not declare `loose_min_words` answers as it did under 1.7. One implementing 1.7
ignores the key and gives no note. Adding the near-miss words changes the grammar hash and the reading
of any sentence that has one, which a re-reading reports (§5.1). The bAbI outcomes have not been run
again under 1.8.

A store that does not declare `modifier_denied` reads as it did under 1.8. Declaring it changes the reading
of any denial with a narrowed member, which a re-reading reports (§5.1).

---

## 8. Open Questions

1. **After the verb, an adverb or a name.** Only an *-ly* word between a thing and its verb is
   read as an adverb; after a verb it may be one (*sings loudly*) or a name (*met Emily*), so
   *she sings loudly* still makes *loudly* the thing sung.
2. **Subjects the grammar drops, other than the speaker.** Spanish verb forms name their
   person; only the speaker's are read (`self_ending`, `self_form`). *Come queso* has a
   subject — someone else's — that the store could only guess.
3. **A word the corpus has never met as a thing**, straight after a relative's verb, is the
   clause's verb: *birds that sing love songs.* believes the birds love songs until the
   owner has used *love* as a thing.
4. **A store learns from its own readings.** What a verb takes, and which verbs chain, are
   learned from the readings that stand. Since 1.2 a reading the grammar made at a gap is
   marked and weighed (`frame_grammar_weight`), but at the reference value it still teaches
   like one the owner marked, and the grammar's other decisions — where a relative closes,
   which reading of a chain stands — are not marked at all. A wrong reading of those still
   teaches a wrong fact about its verb until the owner amends it.
5. **A choice between readings names places by their order.** A grammar change that adds or
   removes a place before a chosen one moves the letters, so a kept choice can land on
   another place. Naming a place by what it is (the bare verb, the relative word) is open.
6. **A report's hash names the grammar, not the corpus.** Readings follow the corpus too, so
   `--accept <hash>` after new sayings takes readings the report never showed; they are
   printed as taken and carry the hash, but no record names the corpus they were read
   against.
7. **A question whose verb names its subject.** *Answered in 1.5:* a verb in the speaker's own
   form already has its subject (dropped subjects, above), so *¿Qué dudo?* now meets the holds
   line. As first written: the link is written in every language, but
   a question is read by its shape: *¿Qué dudo?* reads *qué* as the subject, so it asks for
   subjects and never meets the holds line *Dudo que los gatos ladran* wrote.
8. **Tense is the past, or not.** Only the past is marked. *Birds will fly* and *birds can
   fly* read as *birds fly*, an irregular past the morphology does not list reads as present,
   and a language whose past the lemmatiser does not reduce (*cazaron*) marks nothing for it.
9. **Names are not modifiers.** Under `subclass` a name the owner has not joined is a kind
   of its last word (*New York* is a subclass of *york*); the lexicon cannot tell a name from
   a modified noun, which is why `drop` is the default.
10. **Taking every re-reading passes once.** A take can change a sentence already passed; the
   next report offers it. Whether taking to a fixed point always ends is open.
11. **Misreadings that lose no word.** Most of what 1.8 misses is a word of time or place taken for
   the thing: *replaced the panel yesterday*, *cross the road every evening*. Listing *yesterday*,
   *twice* and *somewhere* as adverbs would settle some. *Every evening* needs a shape.
12. **Holding a loose reading.** Refusing to believe a sentence with many unplaced words was tried and
   left out (Appendix A): the count did not tell right facts from wrong ones.
13. **Modifiers lost from a saying.** *Black cats bark* is still believed of cats. The same argument
   applies where the member is the subject, but holding every such saying would hold a good part of
   ordinary speech, and what that costs has not been measured.
14. **A definite article for a kind.** Spanish says *los perros* for dogs in general, so *No me gustan los
   perros malos* is taken to name particular dogs and is believed of `perro`. It is marked loose (§3).

---

## 9. Changelog

| Date | Change |
|---|---|
| 2026-09-21 | Initial draft, from the personal_grimoire reference implementation |
| 2026-09-21 | 0.2: relative clauses close at the next verb; `stance` verbs and `alt` lists hold what they introduce (polarity `?`); `head` and `premod` put a phrase's head where the language does; a `relative` word outranks `subord` in relative position. Open questions 1–4 of 0.1 answered or narrowed. |
| 2026-09-21 | 0.3: a stack of open clauses — object relatives (*the dog that the cat chased*), a stance clause inside a relative, a relative inside a stance clause; a denied alternative is a denial of each; `aside_marks` let the owner leave words out of a reading, so a hedge can be said as fact; after a stance verb's thing a relative word opens a reported clause, and clause-taking verbs join the reference stance list. 0.2's open questions answered; new ones listed. |
| 2026-09-22 | 0.4: a bare verb goes on with a relative's chain while a finite verb is still to come, or after a `chain` verb; an object relative whose gap no verb takes reports a held clause; a particle verb gives up its preposition for the gap, and a stranded preposition joins the verb; a determiner-relative before a bare thing and a verb opens an object relative; a held percept keeps its polarity (`?-`); `hav` before `cop` reads from the `cop`; §5.1 re-reading reports what a grammar now reads differently and writes nothing. 0.3's open questions answered; new ones listed. |
| 2026-09-22 | 0.5: a verb straight after a subject relative's own verb begins the clause's; `stance_noun` clauses are reported; `bare_finite` and `bare_ending` let agreement keep a bare verb in its relative; a stranded preposition takes the gap except after a stance verb's thing, where one rule now decides relative or report and a finite verb to come makes the gap sure; `object_mark` and `motion` read Spanish personal *a*; an amendment's `grammar:` line records a re-reading the owner took, offered in the page and by `--accept`. 0.4's open questions answered; new ones listed. |
| 2026-09-22 | 0.6: where the grammar can see two readings, both are held and what they share is said (a chain verb's bare verb that agrees; a thing-word straight after a relative's verb; a verb after a stance verb's thing that is neither known nor `intransitive`); `intransitive` verbs never take the gap, and after a verb that cannot hear a clause the gap is sure; `adverb_ending` and `adverb_guard`; `self_ending` and `self_form` read Spanish dropped subjects as the speaker; re-readings follow the corpus too, and the page takes them all from the store bar. 0.5's open questions answered; new ones listed. |
| 2026-09-22 | 0.7: the two readings of a sentence are named (`a`, `b`; a seventh percept column) and are one saying — a reply and a question name them together, a question the grounds cannot answer names any held saying it meets, and the owner may choose one (`reading:` in an amendment); what a verb takes is learned from held sayings too, and a chain verb from the owner's own chain; a re-reading's context is the sentences before it as they stand, and taking every re-reading re-reads each just before it is taken. 0.6's open questions 4–6 answered; 1–3 stand; new ones listed. |
| 2026-09-22 | 1.0: 0.7, stable. Implemented in full by the personal_grimoire reference runtime and checked by its tests; the open questions stand as open. |
| 2026-11-23 | 1.1: §3 **what holds it** — a held percept a stance takes is linked to its stance percept by a `holds:` line of percept ordinals; malformed holds lines are skipped and counted; an objects question after a stance names what it holds (`asked_holds`). §5 amendments carry holds lines, and reading back withdraws only when they match too; §5.1 re-reading compares them and offers them to older episodes; §6 `asked_holds`; §7 compatibility; §8.7 new. Implemented by the personal_grimoire reference runtime (antfriend.github.io `7071c80`), from its PLAN.md phase 1. |
| 2026-11-23 | 1.2: §3 **the grammar's gaps** — a percept whose object, or lack of one, the grammar decided at a gap is marked by a `gap:` line of percept ordinals; malformed gap lines are skipped and counted. §3 **verb frames** — what a verb takes is counted in episodes, the grammar's gaps apart, and weighed by `frame_min_episodes`, `frame_grammar_weight` and `frame_preempt_ratio` (reference 1, 1, 0, which read as a store declaring none); `lone` and the gap rules now say *takes a thing*. Chain verbs are not weighed. §5 amendments and §5.1 re-reading carry and compare gap lines; §6 keys; §7 compatibility; §8.4 narrowed. Implemented by the personal_grimoire reference runtime (antfriend.github.io `df9019d`), from its PLAN.md phase 2. |
| 2026-11-23 | 1.3: §3 **hedges** — a `hedge` word holds its clause; §3 **tense** — a predicate is past by a `past_form` or a `past_ending` on an inflected verb, not after a present `hav`, and past percepts are marked by a `tense:` line of ordinals, malformed ones skipped and counted. §5 and §5.1 carry and compare tense lines; §6 `class: hedge`, `past_form`, `past_ending`, `changed_tense`; §7 compatibility; §8.8 new. The change it makes to a later saying is TTG-RFC-0004 1.1 §3.7. Implemented by the personal_grimoire reference runtime (antfriend.github.io `64dcfc5`), from its PLAN.md phase 3. |
| 2026-11-23 | 1.4: §3 **modifiers** — with `modifier: subclass`, a member's modifiers join with its head into a subclass term, and the clause says its `class_of` (none for a `privative` modifier) and a `property` per modifier; over `modifier_max_words`, as under `drop`, which is the default; a question never checks the subclass percepts. §6 keys, §7 compatibility, §8.9 new. Implemented by the personal_grimoire reference runtime (antfriend.github.io `a5beef3`), from its PLAN.md phase 4; the reference store ships `drop`. |
| 2026-11-23 | 1.5: §3, a question whose verb is in the speaker's own form already has its subject; §8.7 answered. The question rows are TTG-RFC-0003 1.5 §4. Implemented by the personal_grimoire reference runtime (antfriend.github.io `bf261e8`), from its PLAN.md phase 5. |
| 2026-11-27 | 1.7: §5.1, a re-reading names the scenes whose grammar pin it has left behind (TTG-RFC-0007 §8.2). Implemented by the personal_grimoire reference runtime (antfriend.github.io `23b5202`). |
| 2026-11-25 | 1.6: §5.1, **construction traffic** — a re-reading reports how many sentences and episodes each construction reads under today's grammar, ancestors included, and which read none, and names the constructions that read each sentence it reports. Implemented by the personal_grimoire reference runtime (antfriend.github.io `e2e02bf`), from its PLAN.md phase 7. |
| 2026-12-27 | 1.9: §3 **denials that lose a modifier** are held where the lexicon says `modifier_denied: hold`; §6 the key and `noted_narrowed`; §7 compatibility; §8.13 and §8.14 new. Every figure in Appendix A is unchanged by it. Implemented by the personal_grimoire reference runtime (antfriend.github.io `6034ffd`). |
| 2026-12-26 | 1.8: §3 **near misses** — seven words listed as `hedge`, and a construction's own words never hold the clause it reads; §3 **loose readings** — a sentence with content words in no percept is read loosely, a belief that rests only on such sentences is loose, and replies say so; §6 `loose_min_words` and its reply keys; §7 compatibility; §8.11 and §8.12 new; Appendix A. Implemented by the personal_grimoire reference runtime (antfriend.github.io `69de4d0`). |

---

## Appendix A. What 1.8 Changes, Measured (Informative)

Each fact the reader drew was labelled right or wrong before any flag was computed. A fact that only
lost a modifier was labelled right. The drafter wrote most of the sentences and all of the labels, so
these figures want checking by someone else.

| Text | Right facts | Wrong before | Wrong after | Of those, flagged | Right facts flagged |
|---|---|---|---|---|---|
| 41 plain sentences | 39 | 0 | 0 | 0 | 0 |
| 30 everyday sentences | 25 | 10 | 8 | 4 | 1 |
| 30 more, unseen by the rule | 19 | 10 | 5 | 1 | 1 |
| 42 chosen to mislead | 34 | 14 | 8 | 1 | 0 |
| Aristotle, 60 sentences | 66 | 195 | 195 | 182 | 61 |

- **Near misses do most of the work on everyday sentences.** They remove all 13 of the wrong facts
  that seven words caused. The other 101 of those sentences that hold none of the seven read as before.
- **The loose mark is quiet but partial.** Over the three middle rows it flags 6 of the 21 wrong facts
  left, and 2 of 78 right ones.
- **On dense prose it marks nearly everything**, right and wrong alike. That is fair about the text and
  no use for telling its facts apart. Its use there is the count given when the file is fed.
- **The seven shipped stores** hold no loose reading, and every belief in them is unchanged.

Two things were tried and dropped. Counting every lost word, modifiers included, caught 9 of the 10
wrong facts in the second row and flagged 18 of its 25 right ones. Holding a sentence with three or
more unplaced words blocked 105 of 142 wrong facts in Aristotle's first 40 sentences and 24 of 36
right ones, so what stayed was little better than before.

The second row was used to refine the rule. The seven words were chosen after the third row was
written, by someone who had seen it.

*License: CC0*
