# Toot Toot Toons: Learning Scenes

Design spec and reference core, draft 3, 2026-12-28

Characters pursue a scene goal on their own, using a small TTDB store of beliefs. The player can only tap to direct attention. How the scene ends selects the next one.

**Update.** The core in section 5 was the first prototype. The `toon-engine` package replaces it, and `FINDINGS.md` has current numbers. Sections 5 to 8 describe the prototype.

**Provenance.** TTDB syntax and the EPS formula follow `RFCs/rfc.ttdb.md` in `toot-toot-engineering`. Episode facts come from the descriptions on the Toons page; the toons repo and its renderer were not inspected. Everything marked *(proposed)* is new here and not in an RFC.

## 1. Rules

1. **A tap changes what a character notices, never what it does.** It raises `sal`. It must not set `conf`, choose an action or alter the world.
2. **Every scene finishes with zero taps.** Untouched, it is still a cartoon.
3. **Help is faster but shallower.** A tapped discovery earns less `conf` than a solo one.
4. **Characters see only before and after.** They never read the scene's rules or another character's beliefs.
5. **The branch comes from the final world state.** There is no choice menu.
6. **Same seed and same taps give the same scene.** This makes replay, tests and shared links possible.

## 2. The loop

```
tap (optional) -> sal rises
      |
      v
choose action by EPS + expected value
      |
      v
act -> @PERCEPT:before / @PERCEPT:after -> delta
      ^                                      |
      |                                      v
      +------------- update eff, conf, sal, rev
```

`EPS = sal * (255 - conf) / 255`, integer math only. High EPS means "matters, but not yet trusted", so it drives curiosity. As closing time nears, the weight shifts from curiosity to what already works.

This loop is a small, testable case of Learning from Action (`@LAT20LON3`).

## 3. Belief records

One belief per action. In-memory fields:

| Field | Range | Meaning |
|---|---|---|
| `eff` *(proposed)* | signed int | expected progress toward the goal |
| `conf` | 0-255 | how settled the belief is, not how good the action is |
| `sal` | 0-255 | attention; raised by taps, decays on use |
| `rev` | u16 | increases only when `eff` changes |
| `assisted` *(proposed)* | bool | tapped since the last try; runtime only |

Example, as written by `toTTDB()`:

```
@LAT80LON1 | created:1798416000 | updated:1798416000 | relates:depends_on@LAT10LON1
[ew]
conf:155
rev:2
sal:43
touched:1798416000
[/ew]
**Lash expects: sing**
src: scene:last-call
eff:3
```

These are records only. A complete store also needs the `mmpdb` and `cursor` header blocks. `eff` sits in the body because it is not a TBEW field.

Scene-local lanes *(proposed, except 90 and 98)*:

| Lane | Contents |
|---|---|
| 10 | scene objects |
| 80 | working beliefs during play |
| 90 | percepts |
| 98 | beliefs consolidated by the Dream Cycle, which require an `[lp]` block under TTDB-RFC-0007 |

## 4. First scene: Last Call at the Blink

**Goal:** Lash and Velvet dance before closing (24 turns).
**Agents:** Lash learns what works. The smoke learns Lash's habits. Velvet reacts; she becomes a learner in milestone 4.

| Tap target | Action | Hidden rule |
|---|---|---|
| Velvet | `sing` | steady small warmth |
| Rose | `offer_rose` | strong only when the lamp is low |
| Lamp | `turn_lamp` | toggles low and bright |
| Door | `open_door` | toggles; opening thins the smoke and lets in rain |
| Umbrella | `open_umbrella` | works only while the door is open |
| Smoke | `greet_smoke` | no visible progress, but builds kinship |

The smoke guesses Lash's most frequent action. If the guess is right, the action's warmth is halved and the smoke gains extra grip. Repeating one trick stops working.

| Ending | Condition, checked in this order | Leads to |
|---|---|---|
| `befriend_smoke` | kinship >= 60 | the smoke joins the band |
| `umbrella_dance` | warmth >= 100 | the duet |
| `smoke_takes_her` | grip >= 100, or time runs out | the search in the rain |

`understood` is true when at least three beliefs reach `conf` 150. It is a second branch axis: in the duet, a Lash who does not understand why it worked can lose the beat.

## 5. Reference core

Save as `toon-core.mjs`.

```js
// toon-core.mjs: deterministic, integer-only, no dependencies, no DOM.
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n | 0));
export const eps = (sal, conf) => Math.trunc((sal * (255 - conf)) / 255);

export const ACTIONS = {
  sing:          { target: 'velvet',   lon: 1 },
  offer_rose:    { target: 'rose',     lon: 2 },
  turn_lamp:     { target: 'lamp',     lon: 3 },
  open_door:     { target: 'door',     lon: 4 },
  open_umbrella: { target: 'umbrella', lon: 5 },
  greet_smoke:   { target: 'smoke',    lon: 6 },
};
export const TUNE = {
  turns: 24, startSal: 96, startConf: 64, tapSal: 96,
  gainSolo: 72, gainAssisted: 28, surprise: 6, settled: 150,
};

function rng(seed) {                      // mulberry32, integer output
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (t ^ (t >>> 14)) >>> 0;
  };
}

// `carry` is the beliefs object from an earlier scene, or null.
export function createScene(seed = 1, carry = null) {
  const beliefs = {};
  for (const a of Object.keys(ACTIONS)) {
    const old = carry?.[a];
    beliefs[a] = {
      eff: old?.eff ?? 0, conf: old?.conf ?? TUNE.startConf,
      sal: TUNE.startSal, rev: old?.rev ?? 0, assisted: false,
    };
  }
  return {
    rand: rng(seed), turn: 0, ending: null, beliefs, percepts: [], habits: {},
    world: { warmth: 0, grip: 0, kinship: 0, lampLow: false, doorOpen: false },
  };
}

// The player's only verb. It changes salience and nothing else.
export function tap(s, target) {
  for (const [a, def] of Object.entries(ACTIONS)) {
    if (def.target !== target) continue;
    const b = s.beliefs[a];
    b.sal = clamp(b.sal + TUNE.tapSal, 0, 255);
    b.assisted = true;
  }
}

export function choose(s) {
  const urgency = Math.trunc((s.turn * 256) / TUNE.turns);  // 0..255
  let best = null, bestScore = -1;
  for (const [a, b] of Object.entries(s.beliefs)) {
    const curiosity = eps(b.sal, b.conf);
    const value = Math.trunc((Math.max(0, b.eff) * 8 * b.conf) / 255);
    const score = curiosity * (256 - urgency) + value * (128 + urgency)
                + (s.rand() % 2048);
    if (score > bestScore) { best = a; bestScore = score; }
  }
  return best;
}

// Scene rules. Characters never read these; they only see before/after.
function act(s, a) {
  const w = s.world;
  let warmth = 0, grip = 4, kinship = 0;
  if (a === 'sing') warmth = 7;
  if (a === 'offer_rose') warmth = w.lampLow ? 16 : 3;
  if (a === 'turn_lamp') { w.lampLow = !w.lampLow; warmth = w.lampLow ? 4 : 0; }
  if (a === 'open_door') { w.doorOpen = !w.doorOpen; if (w.doorOpen) grip = -10; }
  if (a === 'open_umbrella') warmth = w.doorOpen ? 14 : 0;
  if (a === 'greet_smoke') { kinship = 12; grip = 0; }

  // The smoke learns too: it guesses Lash's most frequent action so far.
  const guess = Object.entries(s.habits).sort((x, y) => y[1] - x[1])[0];
  const blocked = a !== 'greet_smoke' && guess && guess[1] >= 2 && guess[0] === a;
  if (blocked) { warmth = Math.trunc(warmth / 2); grip += 5; }
  s.habits[a] = (s.habits[a] ?? 0) + 1;

  w.warmth = clamp(w.warmth + warmth, 0, 100);
  w.grip = clamp(w.grip + grip, 0, 100);
  w.kinship = clamp(w.kinship + kinship, 0, 100);
  return !!blocked;
}

function learn(b, delta) {
  const error = Math.abs(delta - b.eff);
  const gain = b.assisted ? TUNE.gainAssisted : TUNE.gainSolo;
  if (error <= TUNE.surprise) b.conf += Math.trunc(((255 - b.conf) * gain) / 256);
  else b.conf -= Math.trunc(b.conf / 8);
  b.conf = clamp(b.conf, 0, 255);
  const next = b.eff + Math.trunc((delta - b.eff) / 2);
  if (next !== b.eff) { b.eff = next; b.rev++; }   // rev: substantive change only
  b.sal = clamp(b.sal - Math.trunc(b.sal / 3), 0, 255);
  b.assisted = false;
}

export function step(s) {
  if (s.ending) return null;
  const action = choose(s), before = { ...s.world };
  const assisted = s.beliefs[action].assisted;
  const blocked = act(s, action);
  const after = { ...s.world };
  const delta = (after.warmth - before.warmth)
              - Math.trunc((after.grip - before.grip) / 2);
  learn(s.beliefs[action], delta);
  s.turn++;
  if (after.kinship >= 60) s.ending = 'befriend_smoke';
  else if (after.warmth >= 100) s.ending = 'umbrella_dance';
  else if (after.grip >= 100 || s.turn >= TUNE.turns) s.ending = 'smoke_takes_her';
  const percept = { turn: s.turn, action, before, after, delta, assisted, blocked };
  s.percepts.push(percept);
  return percept;                                  // the renderer animates this
}

// What the next scene inherits.
export function outcome(s) {
  const settled = Object.values(s.beliefs).filter(b => b.conf >= TUNE.settled).length;
  return { ending: s.ending, turns: s.turn, settled,
           understood: settled >= 3, beliefs: s.beliefs };
}

export function toTTDB(s, now) {
  return Object.entries(s.beliefs).map(([a, b]) => {
    const lon = ACTIONS[a].lon;
    return `@LAT80LON${lon} | created:${now} | updated:${now} | relates:depends_on@LAT10LON${lon}
[ew]
conf:${b.conf}
rev:${b.rev}
sal:${b.sal}
touched:${now}
[/ew]
**Lash expects: ${a}**
src: scene:last-call
eff:${b.eff}`;
  }).join('\n\n---\n\n');
}

// Play hidden copies to the end, assuming no more taps, and count the endings.
// Copies get their own random streams, so the real scene is never touched or
// spoiled. Same scene state gives the same forecast.
export function forecast(s, runs = 200) {
  const odds = { umbrella_dance: 0, smoke_takes_her: 0, befriend_smoke: 0 };
  if (s.ending) {
    odds[s.ending] = 100;
    return { odds, likely: s.ending, turnsLeft: 0, progress: 100 };
  }
  let left = 0;
  for (let i = 0; i < runs; i++) {
    const c = {
      rand: rng(Math.imul(i + 1, 0x9e3779b1) ^ s.turn), turn: s.turn, ending: null,
      beliefs: structuredClone(s.beliefs), habits: { ...s.habits },
      world: { ...s.world }, percepts: [],
    };
    while (!c.ending) step(c);
    odds[c.ending]++;
    left += c.turn - s.turn;
  }
  for (const k of Object.keys(odds)) odds[k] = Math.round((odds[k] * 100) / runs);
  const likely = Object.keys(odds).reduce((a, b) => (odds[b] > odds[a] ? b : a));
  const turnsLeft = Math.round(left / runs);
  const progress = Math.round((s.turn * 100) / (s.turn + left / runs));
  return { odds, likely, turnsLeft, progress };
}
```

### Hooking up a renderer

```js
import { createScene, tap, step, outcome, forecast } from './toon-core.mjs';

const scene = createScene(seed);
stage.addEventListener('pointerdown', e => {
  const el = e.target.closest('[data-tap]');
  if (el) tap(scene, el.dataset.tap);      // "rose", "lamp", ...
});

while (!scene.ending) {
  await animate(step(scene));              // your code; resolves when the beat ends
  drawBar(forecast(scene));                // your code; see section 7
}
playNext(outcome(scene));                  // your code
```

Run one `step` per musical phrase, so decisions land on the beat. Pass `outcome(scene).beliefs` as the second argument of `createScene` to carry learning into a scene with the same actions.

## 6. Measured behavior

This core was run with 2,000 seeds per tapping style. "Every 3 turns" means one tap on turns 0, 3, 6 and so on.

| Player | Dance | Smoke takes her | Befriend smoke | Mean turns | Understood |
|---|---|---|---|---|---|
| No taps | 77.7% | 20.9% | 1.4% | 16.7 | 42.9% |
| Lamp, then rose, every 3 turns | 100.0% | 0.0% | 0.0% | 13.0 | 0.0% |
| Smoke, every 3 turns | 0.0% | 0.0% | 100.0% | 10.0 | 0.0% |
| Scattered, every 3 turns | 72.4% | 14.6% | 13.0% | 17.5 | 33.4% |
| Everything, every turn | 79.5% | 20.1% | 0.4% | 17.8 | 0.0% |

What this shows:

- Good help shortens the scene, and costs understanding, as intended.
- Tapping everything is no better than not tapping, so spamming is not a strategy.
- Befriending the smoke is rare unaided. It works as a secret ending that the player must notice.
- Expert help is currently too strong: it always wins and never leaves Lash understanding. Tune `tapSal` and `gainAssisted` in `TUNE` first.

These are simulated tappers, not people. Pacing and fun still need playtests.

## 7. Forecast bar

`forecast(scene)` answers two questions: how close is the end, and which ending is likely right now. It copies the scene 200 times, plays each copy out with no further taps, and counts the endings.

```js
const f = forecast(scene);
// f.odds      e.g. { umbrella_dance: 72, smoke_takes_her: 26, befriend_smoke: 2 }
// f.likely    the leading ending
// f.turnsLeft expected turns remaining
// f.progress  0-100, expected
```

Call it after each `step` and each `tap`. Draw one bar: its length is `progress`, and its fill is split into colored bands by `odds`.

Measured over 500 fresh seeds with no taps:

| At turn | Leading ending was right | Average error in turns left |
|---|---|---|
| 0 | 77% | 3.8 |
| 4 | 88% | 1.3 |
| 8 | 91% | 1.0 |
| 12 | 97% | 0.1 |

Turn 12 counts only scenes still running. The percentages can be taken at face value: endings forecast at 60-79% (71% on average) happened 73% of the time. A call took about 3 ms on the test machine; phones will be slower, so lower `runs` if it stutters.

A tap is not guaranteed to move the bar. In tests over 200 seeds, a tap at turn 0 always shifted some ending by 10 points or more; at turns 4 and 8 it did so only 27-45% of the time, depending on the object.

Rules for showing it:

- **Hide undiscovered endings.** Draw them as one grey "?" band, or the bar gives away the secret ending.
- **It is a forecast, not a promise.** It assumes no more taps, and progress occasionally steps backward. Animate the change; do not hide it.
- **It sits outside the story.** Characters must never read it, which would break rule 4.
- **Prefer something in the scene.** At the Blink, the club's neon sign can fill as closing time nears, colored gold for the dance, violet for the smoke and green for friendship.

## 8. Known limits

- **Beliefs ignore context.** Lash learns "the rose works", not "the rose works when the lamp is low". Key beliefs by action plus visible context to fix this. It is the most valuable next change.
- **Toggles confuse him.** Closing the door looks like the door failing. Context keys fix this too.
- **`understood` measures settledness, not truth.** A character can be confidently wrong.
- **No Dream Cycle yet.** Beliefs carry over raw.

## 9. Later scenes

| Toon | Goal | Tap | Branches |
|---|---|---|---|
| Eye of the Storm | crew agrees on a heading from partial maps | a sailor, to make the call louder | lighthouse; shelter in the storm's eye; split crew |
| Star in the Leviathan's Eye | star, Leviathan and robot want different things | clouds, waves, telescope | they meet; Leviathan flees; a false record is kept |
| Tootle | sort the day's beliefs in a dream | a lantern, to keep it lit | force, discard or carry the unsettled belief |
| Mapmaker | reach an island while confident beliefs become terrain | fog, to add doubt | tiny safe world; vast contradictory one; page left blank |
| Two Weavers | finish the cloth from shared threads | give one sister a thread | one cloth; two valid cloths; torn seam |
| Hollow Ford | complete the register | a townsperson, to prompt testimony | erase him; add him and find another; leave it incomplete |

Two Weavers could use the valence field's frustration score to pick its ending. In Mapmaker, "add doubt" lowers `conf`, which breaks rule 1; either raise the `sal` of a contradicting record instead, or declare the exception.

## 10. Milestones

1. **Core in the repo.** Done when the acceptance tests pass.
2. **Grey-box scene.** Six tappable shapes and a visible belief panel. Done when a new player can say what a tap does without being told.
3. **Real art and music.** One step per phrase, three endings, one follow-on scene.
4. **Context beliefs, and Velvet as a learner.** Rerun section 6 and compare.
5. **Dream Cycle between scenes.** Consolidate lane 80 and 90 into lane 98.

## 11. Acceptance tests

- [ ] Same seed and taps give identical percepts and beliefs.
- [ ] With no taps, every seed from 1 to 2000 ends within 24 turns.
- [ ] With no taps, all three endings occur across those seeds.
- [ ] Lamp-then-rose help lowers both mean turns and the understood rate against no taps.
- [ ] `tap()` changes only `sal` and `assisted`.
- [ ] `forecast()` leaves the scene unchanged, and calling it does not alter how the scene plays out.
- [ ] `conf` and `sal` stay within 0-255, and `rev` changes only with `eff`.

## 12. Open decisions

- Should the player see beliefs always, on long press, or only in a debug view?
- Is the forecast bar always on, or earned after a first viewing?
- Do beliefs persist between visits, or does each viewing start fresh?
- Should `eff` and `assisted` become an RFC, or stay local to the toons?
