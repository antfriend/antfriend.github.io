# toon-engine

Learning-scene engine for Toot Toot Toons. Node 18 or later for the tools; the engine itself also runs in a browser. No dependencies.

```
npm test                 # 27 tests, including an exact match with the original core
npm run bots             # simulated players and pass/fail checks for every scene
node bots.mjs last-call --runs=500
npm run bots -- --from=100001            # different seeds
node bots.mjs last-call --original       # Last Call before tuning
```

`npm run bots` exits with an error code if any check fails, so it can gate a commit.

To play it, use the live site, or serve the repo's root and open `toot_toot_toons/toon-engine/play.html`. Modules do not
load from `file://`, and not from a plain `python -m http.server` either where Windows has `.mjs` down as plain text. This
says what they are:

```
python -c "import http.server as h; h.SimpleHTTPRequestHandler.extensions_map['.mjs']='text/javascript'; h.test(h.SimpleHTTPRequestHandler, port=8137, bind='127.0.0.1')"
```

The page takes
`?scene=hollow-ford`, `?scene=mapmaker`, `?scene=storm-lesson`, `?scene=last-call-lesson`, `?scene=hollow-ford-lesson`, `?scene=mapmaker-lesson` or `?scene=eye-of-the-storm` (Last Call if left out), `?seed=7`, `?beat=2500`
(ms per turn), `?bar=1` (forecast bar from the first play) and `?mind=1` (the characters' beliefs open).

```js
import { createScene, tap, step, forecast, outcome } from './engine.mjs';
import scene from './scenes/last-call.mjs';

const s = createScene(scene, seed);
tap(scene, s, 'rose');            // true if the target exists
const beat = step(scene, s);      // animate this
const f = forecast(scene, s);     // odds, likely, turnsLeft, progress
if (s.ending) outcome(scene, s);
```

To add a scene, copy `scenes/last-call.mjs`. `npm run bots` picks it up automatically. To show it on the rough stage,
add a view in `stages/` and its name to `SCENES` in `stage.js`. Everything that can be tapped needs a sound of the same
name in `../tools/ui-sounds.mjs`, and so does each ending of a game on the toons page; `../tests/toons.test.mjs` checks.
A view with `waits` also says whether a turn went `right`. For characters who are told things, see `claims` in
`scenes/hollow-ford.mjs`, and `hear` and `strain` in the engine. For beliefs that change the world, see `becomes` in `scenes/mapmaker.mjs`.
For several characters who take turns and tell each other things, see `shares` and `notices` in `scenes/eye-of-the-storm.mjs`,
and `crew` in its view. For a game where the player teaches and then has to let go, see `alone` in `scenes/storm-lesson.mjs`, `scenes/last-call-lesson.mjs`, `scenes/hollow-ford-lesson.mjs` and `scenes/mapmaker-lesson.mjs`:
the bots give those scenes checks of their own. A view with `waits` stops at each turn of the lesson until the player chooses.

Start with `docs/FINDINGS.md`.
