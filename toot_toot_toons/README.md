# Toot Toot Toons

The home of Toot Toot Engineering's musical cartoons: [open it](https://antfriend.github.io/toot_toot_toons/),
choose one, press play. `index.html?toon=last-call` opens on a toon by its `slug`, and without it on the
first in `toons.js`. Below the toons are the games: the Eyequarium, which is a page of its own in `aquarium/`, and
scenes of `toon-engine/`, on its rough stage.

Every toon plays between the same opening and the same ending. The player adds them, so a toon cannot be
shown without them. The toon fades to black over its last second, and the stage stays empty for a beat
before the ending. The opening also plays on this folder's card on the home page's globe.

| File | What it is |
|---|---|
| `toons.js` | What is on: one entry for each toon, and one for each game |
| `player.js`, `index.html`, `toons.css` | The player |
| `globe.js` | The grimoire's globe and Dot, for the Battle Hymn |
| `theatre.css` | Laid over a `model_existence` story while it plays here, so its stage fills the screen |
| `art/`, `sounds/` | The opening and the ending. Generated: do not edit |
| `ui.js`, `ui-times.js` | The sounds the pages make when something is pressed. The second is generated |
| `llms.txt` | What is here, in plain text for language models. Generated |
| `tools/meta.mjs` | Writes `llms.txt`, the metadata and the plain list in `index.html`, and the metadata of `aquarium/index.html`, from `toons.js` |
| `toon-engine/` | The games, and [how they work](toon-engine/README.md) |
| `aquarium/` | The Eyequarium: see below |
| `tools/game-stills.mjs` | Takes the games' pictures, `art/game-*.jpg`, and the Eyequarium's card for shared links and its icon |
| `tools/card.mjs` | Draws `art/card.jpg`, the picture a shared link shows |
| `tools/timing.mjs` | When everything in the opening and the ending happens |
| `tools/bumpers.mjs` | Draws them |
| `tools/eyequarium-card.mjs` | Draws `art/eyequarium-card.svg`, the Eyequarium's animated card on the home globe |
| `tools/sounds.mjs` | Voices them, on the [Verbalizer](../verbalizer/index.html) |
| `tools/ui-sounds.mjs` | Voices the buttons, the bar, the links and everything that can be tapped in the games |
| `tools/aquarium-sounds.mjs` | Voices the Eyequarium |
| `tools/sprite.mjs` | Puts many short sounds in one file, for the last two |

## Adding a toon

Add an entry to `toons.js`. There are two kinds:

- `film`: a scene in a TTDB store that plays a recording and turns to records with drawings in them, such
  as the songs in the personal grimoire. The drawings and their times are read from the store.
- `globe`: such a scene without drawings. `globe.js` draws the grimoire's own globe, in the colours and by the rules of the
  grimoire's page, with every relation in the store, the phrase that is sung enlarged in the middle, and one eyeball that bounces on the syllables. Its pupil and shape follow the feeling of the song (`eyeAt`), which the voice sings by as well. It is made for the Battle Hymn:
  the times are in `personal_grimoire/tools/hymn_times.mjs`. If the page's globe changes its looks, change `globe.js` as well.
- `story`: a story in `model_existence` with a score, which plays itself in Focus mode.

Then run `node toot_toot_toons/tools/meta.mjs` and `node toot_toot_toons/tests/toons.test.mjs`. To put
somebody from the toon on the shared picture, add them to `PLACES` in `tools/card.mjs` and run it (it
needs Edge or Chrome, and ffmpeg).

## Adding a game

Build the scene and its stage in `toon-engine/`, add an entry to `GAMES` in `toons.js`, and run
`node toot_toot_toons/tools/game-stills.mjs` (it needs Edge or Chrome, and ffmpeg), then `meta.mjs` and the tests.
A game with a page of its own says where in `page`.

## The Eyequarium

Five eyeballs hatch in a clockwork tank, and the player helps them grow up. Nobody writes their stories. Whatever
happens to one by day is remembered, at night it dreams the strongest thing of the day, and the dream becomes a page of
its book and changes its body. With three pages it wraps itself up in a cocoon, and at sunrise it comes out as what its
story made of it. In the words of TTDB-RFC-0008 (narrative metamorphosis), a page is an instar, the cocoon is pupation and
the sunrise is eclosion, with one thing turned round: the imaginal seed is not written first and then lived. It is lived
first, and then read.

They eat only what they look at, and they learn where to look. By day each look carries a hope, and what came of it goes
into a log. At night they sleep on it, and only then do the hopes move. A plan that fails too often in a row is given up.
So what is fed becomes what is grown: fins from looking up, a bell from going along with the current, strong arms from
looking down. [TTDB-RFC-0012](../RFCs/TTDB-RFC-0012-Learning-from-Action.md) is about this, and `node tests/learning.mjs` is its trial.

When all five have grown up, the families begin. Two who have eaten well have a child. It gets its colour and half its name
from one of them, and its eye and the other half from the other. Each of them tells it one of their own stories, and the
third it lives itself. The old ones go up and become stars. Now the year turns as well, three days to a season: the
lights float in summer, hang in the water in autumn and sink in winter, so a body that is good for one is poor for another. Whoever eats well
has more children, and nobody chooses which stories last.

After their first year they find out that they can give. One that is hungry asks, and one that has plenty may hand it a light.
What came of asking goes into a log and is slept on, like what came of a look, so in time some of them trust each other, and
those take hands. They swim to one beat then, what one of them eats feeds the others, and nobody who is held grows old. The player
can also introduce two of them, by saying hello to one and then to the other.

When five who are grown hold hands, the ring closes in the evening, and they wrap themselves up together. What comes out at
sunrise is one great creature with all their eyes and a name made of theirs, and with it the life that each of them has led
begins again, one size up. It hunts for all of them. Every night they all dream a story of one of them, and in the morning there is
an egg in it, in the colour of whoever that story first happened to. When there are five it lays them on the stones and goes
up as a constellation, and there is a tank with five eggs at the bottom of it.

In the night after the first one has gone up there are noises: somebody knocks, saws, hammers and turns a winch, and then a boat dock
falls into the water on the right. On the next mornings foam gathers under it, and glimmers live in there. They shine almost like a light,
and there is nothing to eat in them. So from now on one eye of a great one is not enough. When it sees something it wonders, and an eye that
sits beside it has to look as well. What two of them have found out together is remembered as a seam between them, and by night the seams are sewn.

The player cannot teach it that, and need not. Under the front end of the dock hangs a bubble, and in it one sees the tank next door. For every seam
that is sewn the glimmers blow it a little bigger. One eye sees a bubble there, two of them see how deep it is, and so this is where the great one practises, by
itself, each time with the two eyes that are the least sure. It has two needs, food and the bubble, and it goes after the one that is further from where it should
be. The bigger the bubble gets, the more it is drawn there, and hunger draws it away again. All that the player can do for it is to feed it.

When all of the seams are sewn there is room in the bubble for all of its eyes. On the evening of its five eggs the great one does not go up then. It puts the bubble
on, climbs onto the dock and walks over to the next Eyequarium. If the seams are not all sewn by that evening, but it has learned something that day, it stays one
day longer and sleeps on it first. And if it has not learned anything either, it goes up as before.

From the third great one on, one that goes over the dock does not lay its eggs first. It takes them along, and the tank it gets to is twice as wide
and twice as deep. The game goes on in there. Whoever stayed behind has the first tank to itself, and those who went over the dock before are already in the
new one, in the back. More lights open in it, and the eyes of a great one see further, or they would go hungry in so much water.

The bottom of the big tank is dark, and something gleams in there. The great ones in the back are the teachers. On the first day one of them calls somebody by itself and
tells it a story out of its own life, and how one makes a light of one's own. Then the tank stops once and shows the two taps with which the player sends somebody: a tap on one of them, and then on an elder
(or the key E). A lesson only goes into the log, and whoever is sure enough after a night's sleep can shine, as in TTDB-RFC-0012. A child has it from its
parents, and what one eye of a great one learns, all of its eyes know. Nobody sends a great one to an elder. From its second day on it goes there of its own accord, when it has eaten and is
not drawn to the bubble. To go down takes two who shine, or a great one that has two such eyes and is not hungry. A tap on what gleams sends them, and
each can go once a day. What gleams is an old lamp. It burns from then on, and lets go of a light now and then. If nobody can go, the line under the tank says why. As long as fewer than
two can shine, an elder goes on calling somebody by itself, on every other day and whenever the player taps what gleams. Whoever is greeted has a dotted line to the elder that could teach it. When
all five lamps burn it is light down there, and somebody very big, who has been lying in the sand all the time, opens its eye. Who that is, is for a later stage.

This is [TTDB-RFC-0011](../RFCs/TTDB-RFC-0011-Precision-Weighting-and-the-Ignition-Filter.md), the ignition filter. What an eye sees weighs as much as it is
surprised, times how good it is (§3), and two add up only if they are known to see more than one does (§3.6). A light sets the whole creature going only if it
weighs enough (§5.1). When one eye asks the other, both of them notice more for a moment, and believe no more than before (§5.4). Hunger makes it take less (§5.5), and what
ignites has to find room in a small mind that forgets (§5.3). Which two eyes look into the bubble is a matter of what a look would buy (§6.5): the more, the less sure they are. Every look is in the log, noticed or not (§6.2), the second eye counts for no more than the first one trusts it
(§6.4), and nobody notices anything asleep (§6.6). Left out are a precision that each eye learns for itself (§4), and the gate of §6.3, which the RFC itself reports as falsified.

Four buttons on the stones, or the keys I, S, C and F: the instruments, which show the same tank as a grid of lamps or as a dial
for each of them; the sky, with everybody who has ever lived, which two fingers, the wheel or the two buttons bring nearer, and the numbers; the magnifying glass; and, once there are families, a clock that runs four times as fast.

The magnifying glass is there from the first day. It makes everything twice as big, and stays with whoever was said hello to last, or with the great one. In the big tank everything is half
as big, so the glass has one more step there, to four times. The keys + and − do the same. For what is to be seen as a whole (a dream, a birth, the dock when it comes, a great one
that leaves) the camera steps back by itself, and comes near again afterwards.

| File | What it is |
|---|---|
| `aquarium/sim.mjs` | What happens: the water, the bouncing, looking, eating, dreaming. No drawing and no sound. The same seed and the same taps always give the same lives |
| `aquarium/learn.mjs` | How a look, what came of it and a night's sleep become a hope and a plan |
| `aquarium/family.mjs` | Children, what is handed down to them, the seasons, and growing old |
| `aquarium/together.mjs` | Asking and giving, trust, holding hands, and the great one with its eggs |
| `aquarium/dock.mjs` | The dock: how it comes, the glimmers, looking with two eyes, the seams, the bubble, what a great one needs, and the way over |
| `aquarium/deep.mjs` | The deep in the big tank: the elders and their lessons, who can shine, going down in twos, and the lamps |
| `aquarium/ignite.mjs` | The ignition filter, as TTDB-RFC-0011 has it: what something weighs, what two of them make of it, and what stays in mind |
| `aquarium/story.mjs` | The words of the pages, the titles and the endings. A line may only say what its page knows to be true |
| `aquarium/caption.mjs` | What is said under the tank, and for how long: at least as long as it takes to read |
| `aquarium/score.mjs` | What each happening sounds like, and the songs |
| `aquarium/sound.js` | Plays that, in time with the clockwork |
| `aquarium/view.js`, `machine.js`, `art.js`, `dream.js` | The tank, the clockwork behind it, the eyeballs, and what they dream |
| `aquarium/company.js`, `great.js` | The same for what they do together, and for the great one |
| `aquarium/pier.js` | The same for the dock, for what lives under it, for the bubble with the tank next door in it, and for what there is outside |
| `aquarium/abyss.js` | The same for the deep: the dark, the lamps, whoever shines, and the elder's story |
| `aquarium/gauges.js` | The instruments. They read the tank, and the tank never reads them |
| `aquarium/sky.js` | The night sky, the numbers and the chart of a year |
| `aquarium/main.js`, `index.html`, `aquarium.css` | The page: taps, keys, cards, the round windows and the books |
| `tests/tank-bots.mjs` | Players that are not people: `node tests/tank-bots.mjs 20` raises 20 tanks with each, and `node tests/tank-bots.mjs together` follows some through all of their lives |
| `tests/learning.mjs` | What learning is worth to them, measured against others that do not learn |
| `tests/old-tanks.json` | Tanks that earlier versions of the game have saved, to see that they are still taken along |

A day and a night are 128 beats at 90 to the minute. `aquarium/index.html?seed=7` always starts with the same five, and
`?grown=7` with five that have just grown up, so that the families begin at once. With `?together=7` they have a year behind them,
and can share from the next sunrise. `?dock=7` begins in the night in which the dock comes, `?second=7` on the morning of the second great one, `?third=7` on that of the third, and `?big=7` in the big tank.
All but the first leave the player's own tank alone. To try it before it is live, serve the
repo's root [the way the toon engine needs it](toon-engine/README.md).

Below the tank the page says in plain words what the game is, for whoever finds it by a search. That text and the metadata do not tell
what five of them can become. That is for the player to find out.

There is no music apart from what happens. The clock ticks, the pump is the bass and stops with the sunset, and each
eyeball swims to a syllable of its own name, in its own time, on a note of the hour's chord. After changing a sound, run

```
node tools/aquarium-sounds.mjs <verbalize.wasm> [folder]
node tests/aquarium.test.mjs
```

The test runs in parts, and the name of one (`together`, say) runs only that. `dock` and `over` are about the dock, `big` is about the big tank, `deep` about what is at the bottom of it, and `pictures` opens a tank
again at some hundreds of moments and draws it on a canvas that takes nothing that is not a number.

## Turning, and things to click

A film can turn from one drawing to the next the way the home page's globe turns between records. It is set in the
store, not here: a step with a `duration_ms` swings to its record over that long, in the direction the
globe goes from the last one, and a step without one cuts straight across.

A drawing can also have things in it to click. It lists them in its `<metadata>`: a name, a label, and a
circle for each time it moves. The player lays a link over each one, glowing blue, and green under the
mouse. Clicking opens the page in a new tab and pauses the toon. The names and their pages are `LINKS` in
`player.js`, so a drawing can only point at pages listed there.

## Changing the opening or the ending

The drawings and the sounds are both made to `tools/timing.mjs`, so after changing it run both:

```
node tools/bumpers.mjs
node tools/sounds.mjs <verbalize.wasm>
```

The sounds need ffmpeg, and the Verbalizer's `verbalize` compiled for WASI, from
[MVAVE-FM1-Verbalizer](https://github.com/antfriend/MVAVE-FM1-Verbalizer): `host/verbalize.c`,
`host/hostlib.c` and `engine/*.c`. Nothing else is used: the needle, the three keys, the crank, the
spring and the choir are all its voice, saying lines written in `tools/sounds.mjs`.

## The sounds of the buttons

Every press has a sound, also said by the Verbalizer: "toot!" for play, "shh" for pause, "uh-oh" when a toon will not
load, and one for each thing that can be tapped in a game. The games also say how a turn went ("yep", "uh-uh", "aha!"),
and every game listed here has a sound of its own, by the ending's name, for each way it can end. They are lines in `tools/ui-sounds.mjs`. After changing one, run

```
node tools/ui-sounds.mjs <verbalize.wasm> [folder]
```

and the tests, which check that everything that can be tapped has a sound. With a folder, each sound is also left there
to listen to. The ♪ beside the bar turns them off on this page, and in a game "Sound off" does.
