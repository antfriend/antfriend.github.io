# TTDB-RFC-0012: Learning from Action
### Expecting, Testifying, Reconciling and Giving Up, and the Milestone That Shows the Loop Is Closed

**Version:** 0.1.1
**Status:** Draft. All four rules run in one loop in one place, the Eyequarium, which is a game
and a simulation (§7, §8). Of the six claims of its registered trial four passed, one was
inconclusive (that K = 3 is too few), and one was falsified (that it beats remembering yesterday).
On hardware, Rules 1–3 run on the Cardputer, over predictions of links it does not control;
Rule 4 has run on no device. **Nothing in here moves `@LAT20LON3`** (§8).
**RFC Number:** 0012
**Project:** toot-toot-engineering
**Component:** Toot-Toot Database (TTDB)
**Depends on:** TTDB-RFC-0003 (Typed Edges), TTDB-RFC-0005 (TBEW: `conf`, `sal`, EPS),
TTDB-RFC-0007 (Dream Cycle, when Rule 3 runs; `contradiction_flag`), TTDB-RFC-0010 (lane
classes), TTDB-RFC-0011 (§3.4, the gain-scaled update)
**Relates to:** A32-RFC-0003 (Agent Loop), ARC-RFC-0001 (Dynamics Solver, `ABORT_K`),
TTDB-RFC-0006 (Experiential Perception), TTDB-RFC-0008 (Narrative Metamorphosis, the story the
Eyequarium tells)
**Author:** antfriend (drafted with Claude)
**Created:** 2026-12-29
**License:** CC0-1.0

This RFC gives a home to the four rules that `@LAT20LON3` in `agent-memory-system_ttdb.md` states
in one paragraph. It says how to choose the numbers in them, and what an implementation has to
show before it may say that it learns from what it does.

---

## 1. Abstract

An agent that acts can learn from what comes of it if four things are in place. It says what it
expects before it acts. It writes down what came of it, and changes no belief while it is acting.
When it rests, it works the outcomes into its beliefs. And it drops a plan that keeps failing.

This RFC makes those four rules normative (§3) and adds:

1. **How to choose the numbers** (§4). The steps of Rule 3 follow from how often a right action
   comes true, and so does K of Rule 4, which must also fit into a day.
2. **A milestone in three stages** (§5): the loop is *closed*, the agent has *learned*, and the
   learning *pays*. The first can be reached by luck, so it is never evidence of the second.
3. **A registered trial** in a simulation (§7), against agents that do not learn, agents that are
   taught by somebody else's outcomes, and a much simpler rule. Learning paid, but only a little.
   Rule 4 turned out to be an insurance: it costs something where nothing changes, and without it
   an agent in a changing world is better off not learning at all.

---

## 2. Motivation

### 2.1 Four rules without a home

`@LAT20LON3`, **Learning from Action**, is the highest-EPS record of the golden store: the least
settled thing in it that everything else leans on. Its nearest formal expansion is a solver for
puzzles (ARC-RFC-0001). The rules themselves have had no normative text, so every implementation
has had to decide for itself what they mean.

### 2.2 Numbers that were guesses

The record suggests `conf +2` for an expectation met, `−16` for one violated, and K = 3. The
fleet was the first to try them (`robot_team/docs/log/2026-08.md`, 2026-08-02):

- With `+2/−16` a belief keeps its level only if it is violated less often than one time in nine.
  The links of a node that moves about were violated 35.7 % and 32.4 % of the time, and their
  `conf` sank and did not come back. The log calls that "self-extinguishing".
- K = 3 would not have fired in any of three runs, not even when the peer was carried to another
  room and back: the longest streak was two. The log's conclusion: "K and the window length are not
  independent knobs."

§4 turns both findings into arithmetic.

### 2.3 A rule that had nothing to end

Rule 4 ends a plan. It needs an agent that chooses what to do, and the Cardputer only predicts
what its links will do. The fleet's draft on homeostatic needs (A32-RFC-0005, not yet in this
corpus) proposes the first such agent on hardware. Until then the only place in these projects
where all four rules can be tried together is a simulation.

---

## 3. The rules (normative)

| Word | Meaning here |
|---|---|
| **action** | something the agent does that it could have done otherwise, or not at all |
| **hope** | a KEY belief of the form *if I do this, that will come*. Its `conf` is how sure the agent is of it. 128 is no idea at all |
| **plan** | the hope that the agent acts on by preference, for the time being |
| **night** | consolidation: the Dream Cycle of TTDB-RFC-0007, whenever it runs |
| **baseline** | what the agent does without a plan. It MUST NOT be to do nothing |

### 3.1 Rule 1: expect

Every action that is to teach the agent something MUST carry an **expectation**: what it will
observe, within which window, and the `conf` of the hope it acts on. The expectation MUST be made
from the agent's state at that moment, and MUST be fixed before the outcome can be known.

An action without an expectation is a **reflex**. It MAY happen, and it MUST NOT be reconciled.

### 3.2 Rule 2: testify

What came of an action is appended to a log (EVIDENCE, TTDB-RFC-0010) with a verdict: `met`,
`violated` or `unobserved`. The entry MUST name the hope that was acted on, and MUST say whether
the action was taken because of a plan.

- While it is acting, the agent MUST NOT change any hope.
- `unobserved` is for an action that was cut short, or whose effect could not be read. It MUST
  NOT be counted as either of the others.
- What the agent only saw come of somebody else's action MAY be logged too. It MUST be marked as
  such, and weighs less (TTDB-RFC-0011 §6.4).

### 3.3 Rule 3: reconcile

At night, before anything else reads the hopes, the log is folded into them in order. `met` raises
a hope, `violated` lowers it.

- The result MUST be a function of the previous hopes and the log alone, so that anybody can work
  it out again.
- The steps SHOULD be those of TTDB-RFC-0011 §3.4, with one precision for `met` and another for
  `violated`, chosen as in §4.1. Fixed steps MAY be used where §4.1 allows them.
- A hope whose plan was given up (Rule 4) SHOULD be marked with `contradiction_flag`. The next `met`
  for the same action clears it, whoever's it is. §3.4 of TTDB-RFC-0011 sets that flag at every
  contradiction. Where even right actions mostly fail, that would flag every hope every night, so
  for hopes it is set by Rule 4 only.

### 3.4 Rule 4: give up

When K actions in a row that were taken because of one plan have been `violated`, the agent MUST
drop the plan and go back to its baseline, until the next night at least. `unobserved` neither
counts nor starts the count again.

The entry at which this happened MUST say so (`**ABORTED**`, §6). It is what sets the flag.

An agent MAY do without this rule only if its world is known to hold still. §7.3 has the price of
either choice.

### 3.5 Plans

At the end of the night the agent MAY make a plan of the hope with the highest `conf`, if that is

1. clearly above no idea (the reference implementation asks for 144),
2. above every other hope, and
3. not flagged. (This one MAY be left out: §7.3 did not find that it helps.)

A plan is a preference, not a route. It MUST leave a share of the actions to the baseline (the
reference implementation leaves 24 %), or nothing else could ever be found out.

**A plan MUST NOT be chosen by EPS.** EPS and the gain `G` of TTDB-RFC-0011 §3.5 pick what is
worth *finding out*, and are highest for what has failed a lot and matters. An agent that looked
for its food that way would keep going back to where there is none.

---

## 4. Choosing the numbers

`node tests/learning.mjs laws` prints the tables of this section from the reference
implementation.

### 4.1 The steps: what counts as working

Let a hope come true with the chance `p`, rise by `up` when it does and sink by `down` when it does
not. It stays where it is if `p·up = (1 − p)·down`, which is at

```
p* = down / (up + down)
```

Hopes that come true more often than that last, and the others sink. It is the only thing about
the two numbers that decides which ones do. So **`p*` MUST lie between how often a wrong action
comes true and how often a right one does**. (If a failure costs `c`, and a success brings `b` more
than it cost, then an action is worth it above `c / (b + c)`. With that for `p*`, a hope that lasts
is one that is worth acting on.)

| Steps | `p*` | Fits actions that, when right, come true |
|---|---|---|
| `+2 / −16` | 0.89 | nearly always |
| gain-scaled, with π = 128 for `met` and 4 for `violated`, at `conf` 128 | 0.09 | now and then |

With fixed steps a hope ends at the top or at the bottom of the scale. With gain-scaled ones `p*`
grows as `conf` does, so a hope settles at a level that says how often it comes true:

| Comes true | 5 % | 10 % | 15 % | 20 % | 25 % | 30 % | 50 % | 90 % |
|---|---|---|---|---|---|---|---|---|
| `conf` settles at, gain-scaled 128 : 4 | 27 | 147 | 187 | 207 | 219 | 227 | 243 | 251 |
| `conf` settles at, `+2 / −16` | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 253 |

### 4.2 K: when to stop believing in a plan

A plan that is right fails K times in a row, counted from any fresh start, with the chance

```
(1 − p)^K        so for a chance of α:  K = ln α / ln(1 − p)
```

| Comes true | 10 % | 25 % | 30 % | 50 % | 70 % | 90 % |
|---|---|---|---|---|---|---|
| given up though right, K = 3 | 73 % | 42 % | 34 % | 13 % | 3 % | 0 % |
| given up though right, K = 8 | 43 % | 10 % | 6 % | 0 % | 0 % | 0 % |
| K for one time in twenty | 29 | 11 | 9 | 5 | 3 | 2 |

- K = 3 keeps a right plan alive only where actions come true two times in three, or more often.
  ⚠ That does not make it a bad choice elsewhere. In the trial it gave up a right plan four times in
  ten, and did about as well as K = 8 all the same (LA-4). What a needless stop costs depends on how
  good the baseline is, and where the world turns, a small K is quick to drop what is stale.
- K MUST be well below the number of actions between two nights, or else the night comes first and
  the rule never fires. Nor does it fire if what it should notice is over before K actions are, and
  that is what the fleet saw: the peer had arrived somewhere and stopped within two windows of 60 s.
  If these demands cannot all be met, the day is too short, or the actions are too uncertain, for
  Rule 4 to be of use.
- Failures come in bunches, so the formula is a lower bound, but a close one (§7.3).

### 4.3 How long the world has to hold still

By Rule 3 alone, a hope that has settled at 219 takes 26 failures to sink below 144. In the tank
that is two days of looking at nothing. With Rule 4 it takes K failures, and then the agent still
has to find something better and to sleep on it. What changes faster than that cannot be learned
from action. An agent without Rule 4 that tries is worse off than one that does not (LA-3).

---

## 5. The milestone

| Stage | What it says | What has to be shown |
|---|---|---|
| **1. closed** | the four rules are connected | one chain of records: an outcome of its own → the night that raised the hope → the plan made of it → a later action taken because of that plan → its expectation `met` |
| **2. learned** | it is the pairing of actions with their outcomes that did it | over many actions, the planned ones come true more often than those of a **yoked control**: the same agent, given the outcomes that another one earned |
| **3. pays** | the agent is better off for it | what it needs goes up, against the same agent without learning, in a world that changes as fast as the real one |

An implementation that claims stage 1 MUST be able to print the chain (§6). One that claims stage 2
or 3 MUST name its control, and MUST have written down what would count as failure before it
looked.

**Stage 1 is not evidence of stage 2.** A plan that was made of somebody else's outcomes comes
true sooner or later as well, and from the inside that looks just the same. (Skinner's pigeons,
fed by a clock, kept doing whatever they had been doing when the food came.) In the trial 91 % of the
yoked reached stage 1 in the one world, and all of them in the other. What stage 1 does say is that
the loop is closed, and it is worth recording for that.

---

## 6. How it is written down

This RFC allocates no lanes. The sample uses those that the fleet uses for the same things, and its
line formats: `@LAT92` for outcomes, which is only ever appended to, and `@LAT91` for hopes, which
can be worked out from it. New are `from:plan`, `**ABORTED**` and `**MILESTONE**`.

These are five of the records of one eyeball in the trial's second world, as printed by
`node tests/learning.mjs record`. On day 1 it sees lights in all three directions. Its first plan is
to look down. That fails seven times in a row on day 2, and is given up. On day 3 it plans to look
up, and that comes true, which is stage 1. On day 6 summer turns to winter, the lights sink to the
floor, and after seven looks in vain it gives this plan up as well.

```
@LAT92LON7 | created:0 | updated:0 | relates:testifies_about@LAT91LON0,senses@LAT0LON0

**OUTCOME** day:1 beat:50 agent:Zeezo acting:@LAT91LON0
**EXPECTED** look:up light:1 conf:128 from:no_plan
**OBSERVED** look:up light:1 verdict:met
**PROVENANCE** rule:LearningFromAction/Rule1 src:@LAT20LON3

---

@LAT91LON0 | created:0 | updated:0 | relates:believes_about@LAT0LON0,reconciles@LAT92LON12
[ew]
conf:171
rev:0
sal:0
touched:0
[/ew]

**HOPE** agent:Zeezo look:up shows:light night:2 conf_was:155
**TALLY** met:2 violated:5 unobserved:2 baseline_conf:128 rule:gain/128:4 contradiction:0
**PROVENANCE** rule:LearningFromAction/Rule3 src:@LAT20LON3 recomputed_from:@LAT92 last:@LAT92LON28 records:5 method:sequential_fold

---

@LAT92LON35 | created:0 | updated:0 | relates:testifies_about@LAT91LON0,senses@LAT0LON0

**OUTCOME** day:3 beat:38 agent:Zeezo acting:@LAT91LON0
**EXPECTED** look:up light:1 conf:171 from:plan
**OBSERVED** look:up light:1 verdict:met
**MILESTONE** learning_from_action:closed chain:@LAT92LON7>@LAT91LON0>@LAT92LON35
**PROVENANCE** rule:LearningFromAction/Rule1 src:@LAT20LON3

---

@LAT92LON98 | created:0 | updated:0 | relates:testifies_about@LAT91LON0,senses@LAT0LON0

**OUTCOME** day:6 beat:32 agent:Zeezo acting:@LAT91LON0
**EXPECTED** look:up light:1 conf:243 from:plan
**OBSERVED** look:up light:0 verdict:violated
**ABORTED** streak:7 back_to:baseline
**PROVENANCE** rule:LearningFromAction/Rule1 src:@LAT20LON3

---

@LAT91LON0 | created:0 | updated:0 | relates:believes_about@LAT0LON0,reconciles@LAT92LON90
[ew]
conf:213
rev:0
sal:0
touched:0
[/ew]

**HOPE** agent:Zeezo look:up shows:light night:6 conf_was:243
**TALLY** met:22 violated:43 unobserved:3 baseline_conf:128 rule:gain/128:4 contradiction:1
**PROVENANCE** rule:LearningFromAction/Rule3 src:@LAT20LON3 recomputed_from:@LAT92 last:@LAT92LON105 records:12 method:sequential_fold
```

The tank keeps no salience, so `sal` is 0 here. An implementation that keeps it adds 8 for each
`violated`, as the record says.

---

## 7. The trial

### 7.1 What was tried

The Eyequarium is a tank of eyeballs that eat the lights they look at. In the trial each has a tank
to itself. Nobody feeds it, it is always equally hungry and it never grows up, so what it catches is
what it finds, and all that learning can change is where it looks: up, along or down. There are two
worlds.

- **still**: summer for good, when the lights float and up is right, or winter for good, when
  they sink and down is right. 12 days, counted from day 3.
- **turning**: summer and winter by turns, five days each. 25 days, counted from day 6.

A day has 17 or 18 looks. A look the right way shows a light about one time in four, any other
about one time in twelve. Each of nine ways to learn, or not to, was given the same 200 eyeballs in
each world:

| Name | How it learns |
|---|---|
| `born` | not at all: it looks where it was born to look |
| `yoked` | as `tank`, but what came of its looks is what came of another one's |
| `yesterday` | it looks where it saw most yesterday, and remembers nothing else |
| `written` | as `@LAT20LON3` has it: `+2/−16`, K = 3, flags. Its plan is the highest hope however low that is, because under these steps none of them lasts |
| `tank` | the reference implementation: gain-scaled 128 : 4, K = 6 to 10 as each was born, flags |
| `three` | `tank` with K = 3 |
| `sure` | `tank` without the flag: what was given up is planned again the next morning |
| `stubborn` | `tank` without Rule 4 |
| `told` | not at all, but it is told the right way every morning: the most that a plan can bring |

Everything was chosen by looking at other tanks, the last of them the eyeballs 5001 to 5060. The
claims below, and what decides them, were written into `tests/learning.mjs` before any of the 200
(70001 to 70200) had been run, and the tool prints a fingerprint of itself and of the code it tries:
`6c6832b8b8b915bf`. ⚠ There is no commit to prove the order. The trial, its tool and this text were
committed together.

The game has grown since then, and the code of its tank with it: the eyeballs can now share their food
(§8). So the same tool prints `a0a9bf604fe18d71` today. The trial was run again with it, on the same 200
eyeballs, and every number came out as before. In the trial there is nobody to share with.

### 7.2 The claims

In lights caught a day, each eyeball against itself, with 95 % intervals. PASS: every interval
lies above zero. FALSIFIED: some mean does not. INCONCLUSIVE: anything else.

| ID | Claim | Measured | Verdict |
|---|---|---|---|
| **LA-1** | Where the world holds still learning pays, and it is the pairing of a look with what came of it that pays | still: `tank` − `born` +0.40 (0.18 to 0.62); `tank` − `yoked` +0.95 (0.66 to 1.23) | **PASS** |
| **LA-2** | It still pays where the world turns every five days | turning: `tank` − `born` +0.18 (0.04 to 0.32) | **PASS** |
| **LA-3** | But not without giving up: where the world turns, learning without Rule 4 is worse than not learning | turning: `born` − `stubborn` +0.43 (0.27 to 0.58) | **PASS** |
| **LA-4** | Where a right look comes true only one time in four, K = 3 is too few | still: `tank` − `three` +0.19 (−0.02 to 0.39) | **INCONCLUSIVE** |
| **LA-5** | It is better than to remember yesterday and nothing else | still: `tank` − `yesterday` −0.34 (−0.56 to −0.11); turning: +0.30 (0.15 to 0.44) | **FALSIFIED** |
| **LA-6** | A hope that has come true once proves nothing: at least 80 % of the yoked get that far too, in both worlds (falsified: under 50 % in one) | still 91 %; turning 100 % | **PASS** |

### 7.3 The rest of the numbers

Lights caught a day, against `born`, and how many of the looks went the right way:

| | still | against `born` | right way | turning | against `born` | right way |
|---|---|---|---|---|---|---|
| `born` | 6.11 | | 25 % | 6.15 | | 25 % |
| `yoked` | 5.57 | −0.54 (−0.80 to −0.29) | 26 % | 6.00 | −0.16 (−0.29 to −0.03) | 28 % |
| `yesterday` | 6.85 | +0.74 (0.51 to 0.97) | 50 % | 6.04 | −0.12 (−0.25 to 0.02) | 35 % |
| `written` | 6.08 | −0.04 (−0.21 to 0.14) | 29 % | 6.23 | +0.08 (−0.04 to 0.20) | 29 % |
| **`tank`** | 6.52 | +0.40 (0.18 to 0.62) | 49 % | 6.33 | +0.18 (0.04 to 0.32) | 37 % |
| `three` | 6.33 | +0.21 (0.00 to 0.43) | 34 % | 6.44 | +0.29 (0.16 to 0.42) | 31 % |
| `sure` | 6.50 | +0.39 (0.17 to 0.60) | 51 % | 6.30 | +0.14 (0.00 to 0.29) | 38 % |
| `stubborn` | 7.03 | +0.92 (0.69 to 1.15) | 62 % | 5.72 | −0.43 (−0.58 to −0.27) | 37 % |
| `told` | 7.40 | +1.28 (1.06 to 1.51) | 76 % | 7.45 | +1.30 (1.17 to 1.43) | 76 % |

What the parts are worth, in lights a day. These are not claims, and were not registered:

| | still | turning |
|---|---|---|
| giving up: `tank` − `stubborn` | **−0.52** (−0.73 to −0.30) | **+0.61** (0.46 to 0.76) |
| the flag: `tank` − `sure` | +0.02 (−0.08 to 0.11) | +0.04 (−0.07 to 0.14) |
| gain-scaled steps for `+2/−16`, both with K = 3: `three` − `written` | +0.25 (0.09 to 0.42) | +0.21 (0.09 to 0.33) |
| K of its own for K = 3: `tank` − `three` | +0.19 (−0.02 to 0.39) | −0.11 (−0.24 to 0.03) |
| what is left to be gained: `told` − `tank` | +0.88 (0.69 to 1.08) | +1.12 (1.00 to 1.24) |

Lights caught on each day after a turn, and with them the price of a stale plan:

| Day | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| `born` | 5.9 | 6.3 | 6.1 | 6.2 | 6.3 |
| `tank` | 5.1 | 6.4 | 6.6 | 6.8 | 6.7 |
| `stubborn` | 3.8 | 4.9 | 6.3 | 7.0 | 6.7 |

- **How often a right plan was given up**, for each fresh start, against `(1 − p)^K`: with K = 3,
  38 % and 39 % against 36 % and 37 %; with K = 6 to 10, 10 % and 11 % against 8 % and 9 % (for
  K = 8).
- **How sure they ended up**, of the right way and of the others, where the world held still: `tank`
  199 and 131, `yoked` 155 and 164, `written` 1 and 0.
- **How often a planned look came true**, which is what stage 2 asks for: where the world held still
  `tank` 22 % and `yoked` 10 %, a difference of 12.0 points (9.7 to 14.3). Where it turned 17 % and
  12 %, a difference of 4.2 points (3.0 to 5.4). The intervals were worked out afterwards, from the same
  eyeballs run again (10 000 resamples of whole eyeballs).

### 7.4 What it does and does not show

- **It is learning (stage 2).** The same agent, fed with somebody else's outcomes, had fewer of its
  planned looks come true, and did worse than one that does not learn. To act on a hope that has no
  ground costs something.
- **It pays (stage 3), but little**: a third of what a plan could bring where the world holds still,
  and a seventh where it turns.
- **Rule 4 is an insurance.** Where nothing changes it costs half a light a day, for right plans are
  given up too. Where the world turns it saves more than that, and without it learning does harm. The
  agent does not know which of the worlds it lives in.
- **More machinery is not better by itself** (LA-5). To remember yesterday and nothing else did better
  where the world held still. It is the premium of Rule 4 that made the difference: `stubborn`, with
  the same hopes and no Rule 4, was not behind. Where the world turned, `yesterday` gained nothing.
- **`+2/−16` can still steer**, for the order of the hopes says something even when all of them are at
  the bottom, but worse than steps that fit. What it cannot do here is to say how sure the agent is.
- ⚠ **Tuning flatters.** On the 60 eyeballs that were looked at last before the trial, `tank` gained
  +0.90 and +0.26. On the 200 it was +0.40 and +0.18.
- ⚠ **It is a simulation, by the hand that wrote the rules.** There are three actions, each look is
  over at once, and what came of it is never in doubt. Devices have slow effects, noisy readings and
  actions that get in each other's way. Nothing here says how the rules do there.
- ⚠ **It is not the game as it is played.** There the seasons last three days, five or more share the
  food, and somebody feeds them. What an eyeball hopes decides which body it grows into, and from then
  on it plans every morning what that body is made for, whatever it comes to hope. An early look at
  three-day seasons (8 tanks, not registered) found no gain from learning that could be told from
  none. What the eyeballs of the game learn from is mostly the hand that feeds them.
- Six claims were tested, each at 95 %, with no correction for there being six.

---

## 8. Where it runs

| Where | Rules | Stage | Note |
|---|---|---|---|
| **Eyequarium** (`antfriend.github.io/toot_toot_toons/aquarium/`, a game) | 1–4, in one loop | 3, in the two worlds of the trial. 1 in the game as it is played | `learn.mjs` is the reference implementation, some 45 lines. In the game itself, with a simulated player who feeds them now and then, 57 of 60 closed the loop before they were grown, most of them on day 2. It is written into the book of each, and the dials show it as ✓. Since 0.1.1 they also learn whom to ask for food, from who gave and who did not, with the same `fold`. That is Rules 2 and 3 without Rule 4, and nothing has been measured about it |
| **Cardputer** (`robot_team`) | 1–3 | none | over predictions of links, since 2026-08-02. It has no plan, so there is nothing for Rule 4 to end, and no action was ever chosen because of a hope |
| **ARC harness** (`companion_arcprize.md`) | 1 | none | `conf` rises only after validation; records are revised in place, against Rule 2 (`@LAT98LON5`) |

**`@LAT20LON3` stays at `conf:122 rev:1`.** By the fleet's own standard a simulation is not an
implementation, and only a tally from a device moves that record. What a simulation can do is to
say what to look for, and which numbers to begin with. For the first action that a node of the fleet
chooses for itself, that would be:

1. Count how often it comes true before choosing the steps, and put `p*` between that and how often
   the same thing happens without it.
2. Set K from the same count, and check that a day has several times as many actions.
3. Print the chain of stage 1, and claim no more than that until there is a control. The cheapest one
   is to let the same action run by the clock for as many windows. That tells whether the hope adds
   anything (stage 3).
4. If nothing in its world changes for days on end, expect Rule 4 to cost more than it saves.

---

## 9. Relationship to existing RFCs

| RFC | Relationship |
|---|---|
| TTDB-RFC-0005 | `conf` of a hope says how sure the agent is that acting on it will come true. Its fixed steps are one choice of §4.1. EPS is not used to choose a plan (§3.5) |
| TTDB-RFC-0006 | an expectation and its outcome are a `before` and an `after` |
| TTDB-RFC-0007 | Rule 3 is a phase of the Dream Cycle, ahead of Replay's other work. `contradiction_flag` is used as defined there |
| TTDB-RFC-0008 | in the Eyequarium the hopes decide which body a story grows into |
| TTDB-RFC-0010 | the log is EVIDENCE, a hope is a KEY belief. A trace in a FIELD lane is neither, and MUST NOT be reconciled |
| TTDB-RFC-0011 | §3.4 is the update used here. §6.5 there chooses one informative look, and does not plan. This RFC is about what comes after: acting on what was found |
| ARC-RFC-0001 | `ABORT_K` is Rule 4 for a plan that is checked at every frame |
| A32-RFC-0003 | the agent loop is where Rules 1, 2 and 4 live; Rule 3 lives outside it |

## 10. Open questions

1. **K from its own tally.** The agent has counted how often its hope comes true. Should K follow
   from that, and rise as the agent finds out that its food is rare?
2. **A cheaper insurance.** Counting failures in a row forgets everything at one success. A
   sequential test that weighs both (Wald 1945) should tell a stale plan from an unlucky one with
   fewer looks. To take a plan up again at the first `met`, instead of the next morning, did not
   help on the pilot's eyeballs (−0.11 and −0.09 a day, not registered).
3. **What does the flag buy?** Nothing that the trial could measure: less than 0.15 of a light a day,
   either way. It is kept because the record has it, and because it lets one see what an agent has
   come to doubt. Where a stale hope stands far above all the others it may matter.
4. **What is handed down.** In the game K is inherited, and a child believes what its parents tell it
   as if it had been there. What selection makes of either has not been measured.
5. **The first tally from a device.** The fleet's draft A32-RFC-0005 proposes an action that a node
   chooses for itself. With it Rule 4 would have something to end outside a simulation for the first
   time, and its tally can move `@LAT20LON3`.

## 11. References

- `agent-memory-system_ttdb.md`: `@LAT20LON3`, `@LAT98LON1`, `@LAT98LON2`, `@LAT98LON5`.
- `robot_team/docs/log/2026-08.md`: the runs of 2026-08-02, and what they said about `+2/−16` and K = 3.
- `antfriend.github.io/toot_toot_toons/`: `aquarium/learn.mjs`, `tests/learning.mjs`.
- Skinner, B. F. (1948). *"Superstition" in the pigeon.* Journal of Experimental Psychology 38(2), 168–172.
- Ferster, C. B., Skinner, B. F. (1957). *Schedules of Reinforcement.* (the yoked control)
- Church, R. M. (1964). *Systematic effect of random error in the yoked control design.* Psychological Bulletin 62(2), 122–131.
- Wald, A. (1945). *Sequential tests of statistical hypotheses.* Annals of Mathematical Statistics 16(2), 117–186.
- TTDB-RFC-0003, -0005, -0006, -0007, -0008, -0010, -0011; ARC-RFC-0001; A32-RFC-0003.

## 12. Changelog

| Date | Change |
|---|---|
| 2026-12-29 | 0.1: the four rules of `@LAT20LON3` made normative; §4, how to choose their numbers; §5, the milestone in three stages; §7, the first trial of all four in one loop, in a simulation |
| 2026-12-29 | 0.1.1: the trial was run again after the game had been given a further stage, with the same numbers. §7.1 gives the tool's new fingerprint, and §8 says what else the game uses the rules for. No rule and no claim has changed |

---

*This RFC is part of the toot-toot-engineering open-source project.*
*License: CC0*
