# Toot Toot Toons: Scenario Plan

Build all seven learning scenes in rough form, find out which play best, then tune those.

Companion to `toot-toot-toons-learning-scenes.md` ("the spec"), which holds the design rules, belief records, reference core and forecast bar.

**Status, 2026-12-28.** The engine split is done, and *Last Call at the Blink* runs on it with all bot checks passing, and has a rough playable stage (`play.html`). See `FINDINGS.md`. The other six are designs only: their numbers are starting guesses that have never been run. Episode facts come from the descriptions on the Toons page.

## 1. Approach

1. **Engine:** split the core into a shared engine plus one definition file per scene.
2. **Rough builds:** make all seven playable with plain shapes and placeholder sound.
3. **Bot tests:** simulated players catch broken scenes cheaply.
4. **Playtests:** people play every scene that passes.
5. **Pick:** choose about three to polish.
6. **Tune:** adjust numbers, then add final art and music.

No final art or music before step 5. It is the most expensive work, and it would bias the comparison.

## 2. Shared by every scene

- One verb: a tap raises `sal`, and nothing else.
- 24 turns at most, and the scene finishes with no taps.
- Three endings, decided by the final world state.
- A visible "I noticed that" reaction to every tap, because many taps barely move the forecast.
- The forecast bar, with undiscovered endings shown as a grey "?".
- Default to test: the first viewing is a plain cartoon, and the bar unlocks on replay.

## 3. Engine split

**Done.** A shortened scene file; `scenes/last-call.mjs` in `toon-engine` is the full example:

```js
export default {
  id: 'last-call',
  turns: 24,
  endings: ['umbrella_dance', 'smoke_takes_her', 'befriend_smoke'],
  best: 'umbrella_dance',               // used by the bot tests
  timeout: 'smoke_takes_her',
  world: () => ({ warmth: 0, grip: 0, kinship: 0, lampLow: false, doorOpen: false }),
  learners: {
    lash: {
      actions: {
        sing: { tap: 'velvet' },
        offer_rose: { tap: 'rose', context: w => (w.lampLow ? 'lamp-low' : 'lamp-bright') },
      },
      progress: (before, after) => 0,   // signed integer: this learner's own goal
    },
  },
  act(world, learner, action, scene) {},          // hidden rules; changes world
  ending(world, turn) { return null; },           // ending id, or null to continue
  strategies: { 'lamp first': scene => 'lamp' },  // tapping advice, for the bots
};
```

With context off, it matches the original core exactly for seeds 1 to 2000.

## 4. Build order

Each scene adds one new engine feature, so problems are easy to trace.

| # | Scene | Learners | New feature |
|---|---|---|---|
| 1 | Last Call at the Blink | Lash, plus the smoke's habit-guessing | context-keyed beliefs |
| 2 | The Census of Hollow Ford | Mara | testimony and `contradicts` edges |
| 3 | The Mapmaker of the Unfinished Sea | Isel | beliefs that change the world |
| 4 | The Eye of the Storm | Iris, Port, Starboard | learners sharing beliefs |
| 5 | The Two Weavers | Wren, Lark | same evidence, different beliefs |
| 6 | The Star in the Leviathan's Eye | star, Leviathan, robot | learners with different goals |
| 7 | Tootle and the Lantern Belief | Tootle | Dream Cycle |

## 5. Scenario cards

World values start at 0 unless a card says otherwise. Endings are checked in the order listed. The last one is also the result when time runs out.

### 5.1 Last Call at the Blink

Built. The rules are in the spec, section 4; the tuned numbers and results are in `FINDINGS.md`.

**Watch for:** players need to see that the lamp changes what the rose does.

### 5.2 The Census of Hollow Ford

**Since replaced on the toons page** by `scenes/hollow-ford-lesson.mjs`, where the player teaches and then lets go. See `FINDINGS.md`, section 13. This card describes the first version.

Built. The rules are in `scenes/hollow-ford.mjs`, and the results are in `FINDINGS.md`.

**Goal:** Mara completes the register before the bell.
**World:** `entries`, `trust` and `doubt`, each 0-100.
**Twist:** the register tells her every soul is in it, and the town tells her Tobiah Wren has always lived here. Those claims contradict each other, and she can hold both. `doubt` is how firmly she holds the weaker one.

| Tap | Action | Hidden rule |
|---|---|---|
| Register | `check_register` | entries +13 with new names to copy in, otherwise +3; says everyone is here |
| Door | `knock_door` | entries +5, trust +2, new names to copy in; before she meets him, her own count says everyone is here |
| Neighbour | `ask_townsfolk` | entries +3, trust +9; says Tobiah lives here, and puts the mill on her mind |
| Mill | `visit_mill` | meets him; trust +7 the first time, then +2; he says so himself |
| Pen | `write_him_in` | needs trust 22; entries +8, then +5; the number walks off and the ink stays wet |
| Eraser | `strike_him` | entries +16, trust -13; the elders say everyone is here |

| Ending | Condition |
|---|---|
| He writes his own line, in the margin | she has met him, doubt >= 63 and trust >= 37 |
| Line 213, and somebody else is missing | entries >= 100 or the bell, and he is written in |
| The book balances, without him | entries >= 100 or the bell, and he is not |

**Changed from the first card:** doubt comes from what she is told, not a counter. Meeting nobody also erases him. The register pays little unless there are new names, and neighbours supply a few, or she would never listen.

**Watch for:** players need to see that the two voices disagree, and that listening is not wasting the day.

### 5.3 The Mapmaker of the Unfinished Sea

**Since replaced on the toons page** by `scenes/mapmaker-lesson.mjs`, where the player teaches and then lets go. See `FINDINGS.md`, section 14. This card describes the first version.

Built. The rules are in `scenes/mapmaker.mjs`, and the results are in `FINDINGS.md`.

**Goal:** Isel reaches the island that is on no chart.
**World:** `distance` 100 falling to 0, `land` and `blur`, each 0-100, and `terrain`.
**Twist:** when a belief settles (`conf` 150) it becomes terrain, true or not. If she is sure something helps, it is a current from then on. If she is sure it does not, it is a reef.

| Tap | Action | Hidden rule |
|---|---|---|
| Boat | `sail` | distance -9, or -4 in a crowded sea (land 65 or more), or -1 past the last longitude (distance 52 or less) |
| Quill | `draw_coast` | land +15, blur +5 |
| Atlas | `read_atlas` | distance -2, land +8 |
| Fog | `enter_fog` | past the last longitude, distance -21 or +6, by chance; the odds are far better in a calm sea; blur +5 |
| Tomorrow's entry | `follow_entry` | distance -12, or -2 if followed twice running; blur +22 |
| Blank page | `leave_blank` | blur -16, land -6 |

Each new piece of terrain adds land 12. A current adds 3 to what its action does, and a reef takes 3 away. Being sure of two opposite things adds blur 23: naming against leaving blank, and the old atlas against tomorrow's entry.

| Ending | Condition |
|---|---|
| The page left blank | distance 0 and blur under 25 |
| A vast, blurred world | distance 0 |
| A small, safe sea | land >= 100, or time runs out |

**Changed from the first card:** sailing alone used to win the thoughtful ending. Now boats stall past the last longitude, as they do in the story, and only the fog leads on.

**Watch for:** players need to see that a certainty became real, and that a calm sea makes the fog kinder.

### 5.4 The Eye of the Storm

**Since replaced on the toons page** by `scenes/storm-lesson.mjs`, where the player teaches and then lets go. See `FINDINGS.md`, section 10. This card describes the first version.

Built. The rules are in `scenes/eye-of-the-storm.mjs`, and the results are in `FINDINGS.md`.

**Goal:** the crew agrees on a heading and gets home.
**World:** `home`, `damage`, `accord`, each 0-100. Accord starts at 50.
**Twist:** each sailor sees only part of the evidence: Port the waves, Starboard the stars, Iris the lighthouse and the crew. They take turns acting. After each turn whoever acted says one belief aloud, and the others move a quarter of the way toward it.

| Tap | Action | Hidden rule |
|---|---|---|
| Lighthouse | `steer_light` | home +10 at accord 40 or more, otherwise +6 |
| Sails | `reef_sails` | damage -19, home +4 |
| Storm's eye | `steer_eye` | damage -24, home -4 |
| The deep | `follow_deep` | accord -11, home +8 |
| Any sailor | `call` | accord +26; says the belief that sailor trusts most, and puts it on the others' minds, twice as strongly if tapped |

Every turn adds damage 10 and takes accord 1. A change of heading takes accord 2 more. Only the sailor at the wheel sees a tap on the scenery.

| Ending | Condition |
|---|---|
| Home by the lighthouse | home >= 100 |
| A split crew | accord 0 after turn 6 |
| Sheltering in the storm's eye | damage >= 100, or time runs out |

**Changed from the first card:** damage could not reach 100 before time ran out, and now it can. Accord also wears away, so calling out matters. A tapped call is louder, which raises attention only, and never doubles its effect.

**Watch for:** whether players can tell whose turn it is, and whether they nag the captain.

### 5.5 The Two Weavers

**Goal:** finish the cloth from shared threads.
**World:** `hem`, `collar`, `tension`, each 0-100.
**Twist:** Wren and Lark see the same threads, but start with different leanings: Wren toward blossom, Lark toward bare.

| Tap | Action | Hidden rule |
|---|---|---|
| Plain thread | `weave_plain` | own side +8 |
| Blossom thread | `weave_blossom` | own side +12; tension +10 if the other sister wove bare last |
| Bare thread | `weave_bare` | own side +12; tension +10 if the other wove blossom last |
| Other sister | `look_across` | tension -10; the watcher moves a quarter of the way toward her sister's belief |
| Seam | `mend_seam` | tension -15 |

| Ending | Condition |
|---|---|
| A torn seam | tension >= 100 |
| One cloth | both sides >= 100 and tension < 30 |
| Two valid cloths | both sides >= 100, or time runs out |

**Watch for:** two valid cloths should feel like a real ending, not a consolation. The valence field's frustration score could replace `tension` later; start with the simple counter.

### 5.6 The Star in the Leviathan's Eye

**Goals:** the star wants to be seen, the Leviathan wants to reach the light, and the robot wants a photo.
**World:** `glow`, `rise`, `alarm`, `focus`, each 0-100.

| Learner | Tap | Action | Hidden rule |
|---|---|---|---|
| Star | Star | `sing` | glow +10 |
| Star | Clouds | `part_clouds` | glow +14, alarm +4 |
| Leviathan | Waves | `rise_up` | rise +12 if glow is above 30, otherwise +3 |
| Leviathan | Deep | `sink_back` | rise -8, alarm -12 |
| Robot | Telescope | `extend` | focus +12, alarm +10 |
| Robot | Crater | `hold_still` | focus +5, alarm -5 |

| Ending | Condition |
|---|---|
| Leviathan flees | alarm >= 100 |
| They meet | rise >= 100 and glow >= 60 |
| A false record is kept | focus >= 100, or time runs out |

**Watch for:** the robot's goal works against the others. Check that players can tell whose turn it is and who wants what.

### 5.7 Tootle and the Lantern Belief

**Goal:** settle the day's beliefs during the night.
**World:** `order`, `strain`, `lanterns`, each 0-100. Lanterns start at 40.
**Twist:** a short day gathers beliefs, then a dream replays them. Lit lanterns are replayed first.

| Tap | Action | Hidden rule |
|---|---|---|
| Lantern | `replay` | order +8, lanterns +5 |
| Shelf | `file_away` | order +12; strain +10 if used on the unsettled belief |
| Window | `let_go` | order +6, lanterns -10 |
| Unsettled lantern | `sit_with_it` | strain -10, lanterns +12; order does not change |
| Bed | `rest` | strain -8 |

| Ending | Condition |
|---|---|
| Forced, and something cracks | strain >= 100 |
| Carried, still glowing | lanterns >= 80 and order >= 50 |
| Discarded, tidy but dimmer | order >= 100, or time runs out |

**Watch for:** this one is for young readers, so it needs the fewest words and the gentlest failure. Start with a simplified dream (replay the highest `sal` beliefs) before the full Dream Cycle.

## 6. Bot tests

Run each scene over 2,000 seeds with these players: no taps, each of the scene's `strategies`, one target only, scattered, and tap everything. All but the first and last tap every turn and every 2nd, 3rd and 4th turn. "Best-known help" is whichever strategy and pace wins most often, with the worst of any near-tie. Thresholds are starting points.

| Check | Pass |
|---|---|
| Always finishes | 100% within 24 turns |
| No ending dominates unaided | none above 85% |
| Every ending is reachable | each at 5% or more for at least one player type |
| Help helps | best-known help is at least 10% shorter |
| Help is not a cheat code | no player type gets one ending above 90% |
| Understanding survives help | at least 10% understood with best-known help |
| Spamming fails | tapping everything reaches the best ending no more than 5 points above no taps |
| Forecast is honest | at turn 8, leading ending right at least 75% of the time |

**Last Call today** passes all eight on seeds 1 to 2000, but the cheat-code check is borderline and can fail on other seeds (see `FINDINGS.md`). The original numbers failed three once context was on, so expect to rebalance every scene.

A failing scene gets one round of fixes before playtesting. If it still fails, park it with a note on why.

## 7. Playtests

Aim for five or more people, a mix of ages, on phones. Rotate the scene order so the first one played has no advantage. Do not explain the tap. Each person plays a scene once without the bar, then replays with it.

**Record what they do:**

- Started another replay without being asked
- Number of endings found
- Can say what a tap does
- Can say why the ending happened
- Where they stopped watching the character and watched the bar

**Then score 1-5:**

| Measure | Weight |
|---|---|
| Wants to replay | x3 |
| Cares about the character | x2 |
| Taps felt meaningful | x2 |
| Understood what happened | x2 |
| Worth watching with no taps | x1 |

Maximum 50. With so few testers, treat gaps under about 5 points as a tie, and break ties by replays that nobody asked for.

## 8. Choosing

- **Polish:** the top three, if they score 35 or more.
- **Rework once:** any scene with a strong moment but a clear, fixable flaw.
- **Park:** the rest stay as the cartoons they already are. Nothing is lost.

If two finalists feel alike, take the one that differs most from the others.

## 9. Tuning

Change one thing at a time, rerun the bots, and log the result. Work in this order:

1. **Scene rules:** effect sizes and ending thresholds
2. **Help strength:** `tapSal`, `tapTire`, `tapRest`, `gainAssisted`
3. **Learning speed:** `gainSolo`, `surprise`, `startConf`
4. **Pacing:** `turns`, one step per musical phrase
5. **Presentation:** reactions, forecast style, sound

Repeat the playtest with new people, since earlier testers already know the secrets.

| Date | Scene | Change | Bots | Playtest | Keep? |
|---|---|---|---|---|---|
| | | | | | |

## 10. Checklist

| Scene | Rules coded | Bots pass | Rough build | Playtested | Score | Decision |
|---|---|---|---|---|---|---|
| Last Call | yes | 8 of 8, one borderline | yes | | | |
| Hollow Ford | yes | 8 of 8 | yes | | | |
| Mapmaker | yes | 8 of 8 | yes | | | |
| Eye of the Storm | yes | 8 of 8 | yes | | | |
| Two Weavers | | | | | | |
| Leviathan's Eye | | | | | | |
| Tootle | | | | | | |

- [x] Engine split, with Last Call results unchanged
- [x] Bot tests run on any scene file with one command
- [ ] Shared rough-build stage: tappable shapes, belief panel, forecast bar

## 11. Risks

- **Seven scenes is a lot.** If time runs short, stop after scene 4. The first four cover a rival, testimony, a changing world and teamwork.
- **Rough builds undersell mood.** Last Call and the Leviathan lean on music and atmosphere, so use each toon's existing song as placeholder sound.
- **Good numbers are not fun.** Bots can only show that a scene is broken. People decide what is best.

## 12. Open decisions

- Who are the playtesters, and does Tootle need its own young group?
- Do endings in one toon affect another, or does each stand alone? This plan assumes they stand alone.
- Do players see beliefs always, on long press, or only in a debug view?
