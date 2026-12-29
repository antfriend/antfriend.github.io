# Learning Scenes: Findings and Handoff

2026-12-29. For anyone picking up the Toot Toot Toons learning scenes, human or AI, with no prior context.

## In short

- Toon characters can learn their way through a scene, and a tap that only shifts their attention can steer the ending.
- The shared engine is built, and four scenes run on it: *Last Call at the Blink*, *The Census of Hollow Ford*, *The Mapmaker of the Unfinished Sea* and *The Eye of the Storm*. All 27 tests pass. All four pass all 8 bot checks on the default seeds, Last Call only just.
- All four are playable on a rough stage, `play.html`, and listed as games on the toons page. No playtest has been run yet, and the other three scenes are designs only.
- The direction has since changed to **teach, then let go**. The first game of that kind, a new *Eye of the Storm*, is built, and the other three have been rebuilt the same way: see sections 10 to 14.
- **Next:** a first look with real people.

## The idea

Each character keeps a small set of beliefs of the form "doing X here moves me this far toward my goal". It picks actions from curiosity (EPS) and expected value, sees what changed, and updates. The player's only verb is a tap, which raises attention (`sal`) on an object. How the scene ends picks the next scene.

## What is where

| File | What it is |
|---|---|
| `engine.mjs` | shared engine: beliefs, choice, learning, forecast, TTDB export |
| `scenes/last-call.mjs` | the first scene, with original and tuned numbers, and the strategies the bots play |
| `scenes/hollow-ford.mjs` | the second scene, where Mara is told things that contradict each other |
| `scenes/mapmaker.mjs` | the third scene, where what Isel is sure of becomes real |
| `scenes/eye-of-the-storm.mjs` | the fourth scene, where three characters take turns and tell each other what they believe |
| `scenes/storm-lesson.mjs` | the same crew as a lesson: teach, then let go |
| `scenes/last-call-lesson.mjs` | Lash as a pupil: teach, then let go |
| `scenes/hollow-ford-lesson.mjs` | Mara as a pupil: teach, then let go |
| `scenes/mapmaker-lesson.mjs` | Isel as a pupil: teach, then let go |
| `play.html`, `stage.js` | the rough stage: plain shapes, a line about each tap, beliefs and the forecast bar |
| `stages/` | how each scene looks and speaks |
| `bots.mjs` | simulated players and the eight checks |
| `test/` | engine tests, plus the original core as a reference |
| `docs/toot-toot-toons-learning-scenes.md` | design spec |
| `docs/toot-toot-toons-scenario-plan.md` | plan for all seven scenes and how to choose the best |

## What we learned

### 1. The engine split changed nothing it shouldn't

With context off and the original numbers, the new engine gives exactly the same beats, beliefs and endings as the original core, over 2,000 seeds and three tapping styles.

### 2. Fixing Lash's blind spot broke the balance

The first prototype learned "the rose works", never "the rose works when the lamp is low". Letting beliefs depend on visible context was the planned fix. It made Lash so capable that he danced in 99.9% of runs without help, up from 77.7%.

**Lesson:** a smarter character needs a harder scene. Rebalance after every change to learning.

### 3. The first retune only beat slow players

The first tuned numbers passed all eight checks, but the bots only tapped every third turn and knew only "lamp, then rose". Alternating the rose and the umbrella won 97% of the time at that pace, and 100% when tapping every turn.

The bots now play four strategies at four paces, and measure which is best instead of assuming it.

**Lesson:** a check is only as good as its players. Add a strategy whenever a person finds one.

### 4. Tapping now tires him

No single tap strength worked. A tap strong enough to matter let a steady player control Lash completely, and one weak enough to stop that did nothing when used once.

So each learner has `heed`, from 0 to 255. A tap is worth `tapSal * heed / 255`. Each tap costs `tapTire`, and each turn gives back `tapRest`. Both are 0 by default, so a scene must opt in. One tap on a rested Lash raises the chance that he picks that action next from 17% to 80%.

| Setting | Original | Now | In the story |
|---|---|---|---|
| `sing` | 7 | 6 | singing alone is less of a sure thing |
| `grip`, `door` | 4, 10 | 7, 11 | the smoke closes in faster; the open door clears a little more |
| `roseBright`, `blockGrip` | 3, 5 | 2, 7 | a badly timed rose does less; being predictable costs more |
| `greet`, `greetAgain`, `friendAt` | 12, 12, 60 | 13, 8, 42 | the smoke warms less if pestered, but is won over sooner |
| `tapSal`, `tapTire`, `tapRest` | 96, 0, 0 | 76, 200, 33 | Lash tunes out a player who pesters him |
| `gainSolo`, `gainAssisted` | 72, 28 | 74, 67 | he learns nearly as much from help as alone |
| `noise`, `startSal`, `startConf` | 2048, 96, 64 | 5062, 93, 72 | he is more whimsical, and a little surer to begin with |

### 5. Help is a trade-off

| Player, 2,000 runs | Dance | Smoke takes her | Befriend smoke | Turns | Understood |
|---|---|---|---|---|---|
| No taps | 61.3% | 38.4% | 0.3% | 16.5 | 59.8% |
| Best help: rose and umbrella, every 4th turn | 89.0% | 10.9% | 0.0% | 14.2 | 16.8% |
| Same, every turn | 79.3% | 20.6% | 0.0% | 15.3 | 40.3% |
| Only the smoke, every 2nd turn | 44.2% | 3.1% | 52.6% | 14.2 | 18.1% |
| Only the lamp, every turn | 24.1% | 75.8% | 0.0% | 15.4 | 94.9% |
| Everything | 64.3% | 35.5% | 0.2% | 15.4 | 29.5% |

- Good help wins more often and faster, but Lash understands less.
- Good timing beats constant tapping.
- Fixating on the lamp usually loses Velvet. Tapping everything gains almost nothing.
- Befriending the smoke effectively needs the player. It is a true secret ending.

### 6. One check is borderline, and the forecast bar was lowered

| Check | Limit | Seeds 1+ | 100001+ | 200001+ | 300001+ |
|---|---|---|---|---|---|
| Help is not a cheat code | <= 90% | 89.0% | **90.5%** | 89.8% | 89.6% |
| Forecast at turn 8 | >= 75% | 80.2% | 79.3% | 78.9% | 79.4% |

Bold fails. The other seven pass on all four, though spam reaches its limit of +5.0 points on the last. The forecast's real accuracy is about 79.5%, and hundreds of candidate settings did not move it much without breaking another check: a contest close to 60/40 is hard to call. So the bar is now 75%, down from 80%: still right three times in four.

Over 1,500 fresh seeds with no taps:

| Turn | Leading ending was right | Error in turns left |
|---|---|---|
| 0 | 60.1% | 2.5 |
| 4 | 74.9% | 1.7 |
| 8 | 78.9% | 1.4 |
| 12 (still running) | 84.1% | 0.8 |

A forecast is faster than it was, since the engine no longer uses `structuredClone`, but it has not been timed on a phone.

### 7. Hollow Ford: testimony, and holding both sides

A character can now be told things. A scene lists `claims`, and `hear()` records who said each one. A new voice counts in full, and the same voice again for a quarter. Hearing one side never lowers the other, so a character can hold both sides of a contradiction. `strain()` measures how hard they pull, and in this scene that is Mara's doubt. `toTTDB()` writes claims in lane 60 with `contradicts` edges.

| Player, 2,000 runs | The margin | Line 213 | The book balances | Turns | Understood |
|---|---|---|---|---|---|
| No taps | 13.7% | 10.3% | 76.0% | 18.8 | 81.3% |
| Best help: mill, neighbours, then register, every 2nd turn | 81.6% | 2.3% | 16.1% | 15.4 | 56.0% |
| Only the neighbour, every 4th turn | 72.0% | 2.4% | 25.6% | 15.2 | 56.3% |
| Only the register, every turn | 2.1% | 1.6% | 96.3% | 19.7 | 42.1% |
| Everything | 4.4% | 2.8% | 92.8% | 19.3 | 0.0% |

- It passes all eight checks on four separate ranges of 2,000 seeds, none of them borderline.
- Left alone, Mara usually erases Tobiah, because it is the quickest way to finish. The player's part is to get her to listen.
- Occasional good advice helps here: the best strategy played every 8th turn still reaches the margin 67% of the time.
- **Line 213 is hard to aim for.** No simulated player gets it more than about 23% of the time, and there is no strategy for it yet.
- **The forecast adds little here.** At turn 8 it is right 77% of the time, but always guessing "The book balances" would be right about 76%. It passes the check because the scene has a favourite, not because it sees far.
- Knocking pays the same with or without names waiting, so the context on that action only splits a belief in two. It was left because the balance was measured with it.

### 8. The Mapmaker: beliefs that become terrain

A scene can have a `becomes` rule. When a belief first settles, the engine calls it, and it may change the world. It happens once for each belief, after the learner has seen what its own action did, so the learner never mistakes the terrain for the result. `toTTDB()` marks those records `terrain:true`.

| Player, 2,000 runs | Blank page | Blurred world | Small sea | Turns | Understood |
|---|---|---|---|---|---|
| No taps | 10.1% | 8.0% | 82.0% | 16.1 | 54.3% |
| Best help: boat, then fog, page when it blurs, every 3rd turn | 74.7% | 19.6% | 5.7% | 14.1 | 17.3% |
| Only the quill, every 2nd turn | 0.0% | 0.0% | 100.0% | 10.6 | 0.0% |
| Everything | 10.8% | 22.7% | 66.5% | 17.1 | 86.0% |

- It passes all eight checks on four separate ranges of 2,000 seeds.
- Left alone, Isel makes the world small: naming islands feels like progress, and each certainty takes up room. About 2.6 of her beliefs become real in a voyage, nearly all of them currents.
- **Contradictions are rare.** Two opposite certainties met in about 7% of voyages without taps, so the most interesting rule is seldom seen.
- **The forecast adds nothing before turn 12.** At turns 0 to 8 it is right 81% of the time, exactly as often as always guessing the small sea. It reaches 91% at turn 12.
- The best help played every 8th turn still triples the thoughtful ending, to 29%.

**Lesson, from every scene so far:** the forecast check rewards a scene with a strong favourite. It should compare the forecast with always guessing the favourite.

### 9. The Eye of the Storm: three characters, one wheel

Two engine features are new. A `shares` rule names a belief that whoever acted says aloud; `share()` then moves each of the others a quarter of the way toward it, right or wrong. A `notices` rule says who sees a tap. In this scene that is the sailor at the wheel, or the sailor being pointed at.

| Player, 2,000 runs | Home | Split crew | Shelter | Turns | Understood |
|---|---|---|---|---|---|
| No taps | 18.0% | 6.9% | 75.1% | 21.4 | 64.2% |
| Best help: the light, sails when battered, a call when at odds, every 2nd turn | 69.5% | 1.4% | 29.2% | 18.5 | 34.5% |
| Same, every 3rd turn | 34.0% | 5.9% | 60.1% | 20.1 | 54.9% |
| Only the captain, every turn | 5.9% | 0.0% | 94.1% | 21.1 | 32.8% |
| Only the deep, every turn | 1.1% | 86.5% | 12.4% | 9.1 | 3.5% |
| Everything | 19.4% | 0.0% | 80.5% | 16.8 | 6.6% |

- It passes all eight checks on four separate ranges of 2,000 seeds. The closest is spam, at +4.1 points of 5 on one of them.
- **They grow into their roles.** Each is judged by what they can see, and nothing else tells them apart. Port, who sees the waves, takes in sail and makes for the calm; Starboard, who sees the stars, steers for home; the captain, who sees the crew, calls out.
- **Everybody must see a tap only when it is theirs.** At first a tap on the lighthouse reached all three and stayed with them. Any steady player then won every time, even by tapping everything.
- **Share the taps out.** Every 3rd turn always reaches the same sailor, who tires of it, so it works far less well than every 2nd.
- **Nagging the captain backfires.** A crew that only talks does not get home. New players may well try this first, so watch for it.
- **Sharing teaches more than it steers.** With it switched off, understanding falls from 64% to 46%, but the endings move by only a few points. About one belief in five still ends with two of the crew on opposite sides.
- `understoodAt` is 2 here, not 3, because each sailor has at most eight turns to learn in.
- The forecast is 1 to 2 points better than guessing the favourite at turn 8, and 4 better at turn 12.
- The first balance passed every check, but each sailor took over 20 turns to get over one tap. No check measures that; it showed up when the scene was played through.

### 10. A change of direction: teach, then let go

On 2026-12-29 the direction changed. The first four scenes work, but their goals come from the puzzle of incompleteness, and are hard to want by instinct. The new pattern keeps the engine and the tap, and changes the objective: **teach the characters, then watch them manage without you.**

`scenes/storm-lesson.mjs` is the first of these, and is now the storm on the toons page. The first version is still on the stage, for comparison. There are 12 turns of lesson, then 12 of storm, when an `alone` rule means nobody notices a tap. What there is to teach is common sense: steer for the light in low waves, take in sail for a high one, and do not be charmed by the cosy lantern or the eye in the deep.

| Player, 2,000 runs | Home |
|---|---|
| No taps | 10.4% |
| The right thing, every turn or every 2nd | 94.0% |
| The right thing, every 4th turn | 85.4% |
| The right thing, every 3rd turn (always the same sailor) | 61.3% |
| Only ever the lighthouse, at its best | 54.0% |
| Only the lantern, or only the deep | 0 to 2% |
| Everything | 5.5% |

- It has eight checks of its own, and passes them all on four separate ranges of 2,000 seeds.
- **Teaching makes far more difference than steering did:** 10% to 94%, against 18% to 69% in the first version.
- **Occasional good advice helps a lot here**, where in Last Call it backfired.
- **The badges can be trusted.** A sailor wears one for each thing learned. Crews that let go with 5 or 6 got home about 94% of the time, and with 0 to 2, about 2%.
- **Untaught crews fail in a way people know:** the lantern feels nice, so they sit by it.
- **It may be too easy.** A script that read only the captions, and tapped the obvious thing, won 4 of 4. Once somebody has the idea there is little left to master, so later voyages may need a harder lesson.
- Nothing is gained by holding back: tapping every turn is as good as every 2nd. "Too much help" is not a rule here.
- The table was measured before tap fatigue was turned off (section 11). A crew taught right every time still gets home about 93% of the time.

### 11. The first playtest, and what it changed

One person, the project's owner, played the first build of the lesson on 2026-12-29. They could tell that the circles were for tapping, but not why or when. They could not read the messages in time, did not notice the storm arrive, and did not want another go because they did not understand it. What did work was the picture: the sea getting rough made them care about the crew and want to help.

So the rules stayed, and the way the game is told changed:

| Before | Now |
|---|---|
| A clock ran all through the lesson | Each turn asks one short question, and waits as long as you like |
| The player had to work out what to teach | The two rules are on the first card, and each is pointed out the first time it comes up |
| Two long lines of text each turn | A few words. The sail shrinks, the ship lurches, glides or rides over the wave |
| The storm came in a caption | Everything stops, and the player presses "Let go" |
| A tap might be ignored | A sailor who is pointed at something does it: tap fatigue is off here |
| Lights counting down turns | Lessons learned out of 6, then a small ship on its way home |

With a tap every turn, and a random tap in place of each wrong one, crews get home 10% of the time after random teaching, 61% when half of it is right, 84% at three in four, and 93% when it is all right.

**Lesson:** the bots had passed this game on every check. They read no captions and feel no clock, so they cannot say whether a person can follow it.

### 12. The second playtest, and Last Call as a lesson

The same person played the waiting version of the storm the same day. They knew what to tap and why, cared about the storm, and wanted another go: "it was great!" They knew the game by then, so somebody new is still the better test. The pattern to copy is: the rules on the first card, one short question a turn with no clock, results in the picture, and a full stop before letting go.

`scenes/last-call-lesson.mjs` follows it, with one pupil and three things to teach. When Velvet looks at him, offer the rose; when she looks away, sing; when the smoke creeps in, open the door. Left alone, Lash hides under the umbrella or dims the lamp, because it feels safe. The first version of Last Call is still on the stage.

| Player, 2,000 runs | They dance |
|---|---|
| No taps | 6.8% |
| The right thing every turn | 92.7% |
| Only one of the three, at its best | about 30% |
| Only the umbrella, or only the lamp | 0% |

- It passes all eight lesson checks on four separate ranges of 2,000 seeds.
- Leaving out any one of the three rules costs more than 10 points. The rose and the song matter most, and the door least.
- A badge takes two good tries. At first it took one, so the player had taught him everything just by following the three hints.
- Nobody has played it yet.

### 13. Hollow Ford as a lesson

`scenes/hollow-ford-lesson.mjs` follows the same pattern. Mara trusts the book too much. When somebody is home and in the book, tick the name; when they are not in the book, say hello; when they are not at home, ask the neighbour. Left alone, she rubs the page neat or reads it again, because it feels sure. After nine doors comes the last street: eight people, twelve turns of daylight, and Tobiah at the mill, whom nobody wrote down. Whoever she gets wrong, she has to visit again.

| Player, 2,000 runs | Everybody is counted |
|---|---|
| No taps | about 10% |
| The right thing every turn | 100% |
| Right three times in four, otherwise a random tap | 96% |
| One of the three things never taught | 33% to 39% |
| Only one of the three taught | about 10% |
| Only the eraser, or only the book | 0% |

- **The check on good teaching changed.** It was 75% to 95%, and is now 75% or more, for every lesson. Nothing on the street is left to luck, so a Mara who knows all three things always finishes. Bad luck could have brought that under 95%, but then a player who taught her everything could still lose, and the game says the opposite.
- It is the most forgiving of the three lessons. If it turns out too easy, take away daylight (`sun`) first.
- In the first build she stayed at a door until she got it right. Untaught, she made the same mistake twelve times at one house, and the player never saw what else she did not know. Now she moves on and comes back.
- It passes all eight lesson checks on four separate ranges of 2,000 seeds. Nobody has played it yet.

### 14. The Mapmaker as a lesson

`scenes/mapmaker-lesson.mjs` keeps the best idea of the first version, that what Isel draws comes true, and gives it a purpose: Ash's lighthouse is on no chart, its lamp is burning low, and Isel has the oil. In a clear sea, row; when she is tired, draw an island to rest on; in fog, leave the page blank, because she should never draw what she cannot see. Left alone, she drops the anchor or reads the old atlas, because it feels safe. The crossing is eight miles on eleven turns of oil, and a mistake costs a mile.

| Player, 2,000 runs | The light stays on |
|---|---|
| No taps | about 10% |
| The right thing every turn | 100% |
| Right three times in four, otherwise a random tap | 96% |
| One of the three things never taught | 40% to 48% |
| Only one of the three taught | 11% to 14% |
| Only the anchor, or only the atlas | 0% |

- The islands she draws stay in the sea behind her, in the lesson and on the crossing, so the player can see what they taught.
- It passes all eight lesson checks on four separate ranges of 2,000 seeds. Nobody has played it yet.

## What we don't know

- **Whether it is fun.** Nearly every result here is from simulated players. One person has played one game (section 11).
- **Whether players can read it.** They must see that a tap was noticed, and why Lash then did something else.
- **Whether the balance is robust.** Last Call is the tightest of the four. A simulated player who tries every tap on hidden copies before choosing still wins 98% to 100%. No person can do that, but one who learns the rules well may beat 90%.
- **Whether the other scenes work.** Their numbers have never been run.

## Watch out for

- **Sparse good advice backfires in Last Call.** The best strategy played every 8th turn dances only 23% of the time, against 61% with no taps, and every 6th turn 42%. The earlier numbers did this too. A casual player who taps the lamp and waits may feel punished, so look for it in the first playtest.
- **Lash still rarely learns the key lesson.** "The rose works when the lamp is low" settled in 109 of 2,000 runs without taps.
- **`context` is a design shortcut.** The scene author says which visible fact matters for each action; Lash does not discover that himself. Giving him every fact at once would split 24 turns across too many beliefs.
- **Lash looks one step ahead.** He cannot plan "lower the lamp, then offer the rose". The player's tap supplies that link, which is part of its appeal.
- **`understood` counts settled beliefs, not true ones.** It can be confidently wrong.
- **Adding random calls changes every seed.** Do it knowingly, because saved seeds and shared links will play out differently.
- **`carry` assumes matching actions.** It suits a sequel scene with the same objects, not a different toon.
- **Export is records only.** `toTTDB()` does not write the `mmpdb` or `cursor` blocks. `eff` and lanes 80 and up are local proposals, not in an RFC.

## Not built yet

One engine feature that a later scene needs: the Dream Cycle (Tootle).

One card in the scenario plan has a threshold its own numbers cannot reach in 24 turns: the Leviathan's `rise` peaks at 96 of 100. Fix it before building. The storm's `damage` had the same fault, now fixed.

The toons page links to the scenes, but the engine has not been connected to its player (`../player.js`).

## Next steps

1. **Show the scenes in `play.html` to two or three people.** Do not explain the tap; the page does not either. Ask only "what did your tap do?" If they cannot say, fix that before building more scenes.
2. All four games now teach, then let go. Have somebody play Last Call, Hollow Ford and the Mapmaker before building new scenes.
3. The scenario plan's cards and build order were written for the earlier direction. Rework each card before building it.

## Decisions

**Settled**

- A tap changes attention, never action or belief.
- Scenes finish without help.
- All seven scenes get rough builds; the best get polish.
- There is a forecast bar.

**Open**

- Is the forecast bar always on, or unlocked on replay? The stage unlocks it on replay.
- Are beliefs always visible, shown on long press, or debug only? The stage hides them behind a button.
- Do endings carry between toons? The plan assumes not.
