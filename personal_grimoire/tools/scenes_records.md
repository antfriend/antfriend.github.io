@LAT96LON0 | created:1797206400 | updated:1797206400 | type:scene | relates:depends_on@LAT96LON1,depends_on@LAT96LON2,depends_on@LAT96LON3,depends_on@LAT96LON4,depends_on@LAT96LON5
[ew]
conf:150
rev:0
sal:96
touched:1797206400
[/ew]

**Scene — five scenes, one walk**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §5–§8

Start here. Press **play the scene** and this walk takes you through the five scenes beside
it, one after another, on this one page. Each part opens on its scene's own record, so the
panel tells you what that part shows while the globe goes where its steps send it. Press
**next** to turn a slide. Each step's caption, in the conversation beside the globe, says what
that step shows, and the walk's steps are listed under the globe with the one it is on marked.
Three of the steps run by themselves, flying the globe from one record to the next. One step
writes a sentence into this store, and the page asks you before it does. A hand on the globe,
a record you open or a question you ask pauses the walk; **resume** takes it back to where it
was, and **stop** ends it.

The store holds thirteen sayings about birds, Pixel (a cat), coffee and the weather. One thread runs
through all five parts: *Can an ostrich fly?* Your words say birds can fly and an ostrich is
a bird, so the store infers that an ostrich can fly. A reasonable reading of what was
said, yet it is wrong.

1. [Slides that follow your words](lat96lon1): every question is asked again each time a
   slide is shown.
2. [Going over your doubts](lat96lon2): steps that take their records from the store, so the
   scene has a different length each time.
3. [A write that asks first](lat96lon3): the walk corrects the ostrich, with your consent, and
   the new episode records which scene told it.
4. [Una escena en español](lat96lon4): Spanish acts, which Spanish never borrows from English.
5. [Pinned to an older grammar](lat96lon5): a scene the grammar has moved on from.

The walk keeps a log. At its end a card sums up what it asked and what it wrote. Play it twice
and the card, and this panel, name the slide that changed between the two playings, *ostrich: probably yes, inferred from your words → no, as you said*, because of what part three wrote the first
time.

```ttdb-scene
advance: hand
log: true

step: one     | do: select | target: @LAT96LON1 | caption: Part 1 of 5: slides that follow your words. The panel shows this part's scene; press next to ask its first question.
step: fly     | ask: Can penguins fly?    | expect: deny | caption: You said penguins do not fly, so this is a no you said yourself.
step: ostrich | ask: Can an ostrich fly? | caption: You never said. You said an ostrich is a bird and birds can fly, so the store infers yes. That is wrong, and part 3 corrects it.
step: why     | say: Light up that. | caption: The sayings that yes came from light up on the globe: an ostrich is a bird, and birds can fly.
step: two     | do: select | target: @LAT96LON2 | caption: Part 2 of 5: going over your doubts. After next, the stops play by themselves.
step: doubts  | each: contested  | do: select | max: 3 | advance: hold | hold_ms: 2200 | caption: The globe visits what your words disagree about: you (coffee) and Pixel (milk).
step: moved   | each: superseded | do: select | max: 3 | advance: hold | hold_ms: 2200 | caption: Then what your words have moved on from: the cloud (sky, then server) and Pixel (garden, then kitchen).
step: weight  | each: eps_top    | do: select | max: 3 | advance: hold | hold_ms: 1600 | caption: Then the terms that weigh most in your words right now.
step: three   | do: select | target: @LAT96LON3 | caption: Part 3 of 5: a write that asks first. The next step would add a sentence to your words, so the page will ask you.
step: fix     | tell: Ostriches do not fly. | caption: If you said yes, this is now an episode, marked as told by this walk. If your words already held it, from an earlier playing, nothing is written twice and you were not asked.
step: again   | ask: Can an ostrich fly?    | expect: deny | caption: The same question after the correction: now a no you said.
step: source  | say: Light up that. | caption: The new episode is among the sayings lit up. Open it from the reply to see which scene told it.
step: four    | do: select | target: @LAT96LON4 | caption: Part 4 of 5: the same kind of lesson, in Spanish.
step: gato    | say: Muestra a Pixel. | caption: “Muestra” is Spanish's own word for show, not a translation of the English one, and the globe turns to Pixel.
step: animal  | ask: ¿Es Pixel un animal? | caption: Asked in Spanish of sayings made in English. Pixel is a cat, cats are mammals and mammals are animals, so it is an inferred yes.
step: luz     | say: Ilumina eso. | caption: “Ilumina eso.” lights the sayings that answer came from.
step: five    | do: select | target: @LAT96LON5 | caption: Part 5 of 5: a scene pinned to an older grammar. Its panel says the pin is stale and which steps now read differently.
step: home    | say: Show me. | caption: Back to you, and the walk is over. The card below sums it up. Play it again and the card names the slide that changed: the ostrich, from an inferred yes to a no you said.
```

---

@LAT96LON1 | created:1797206400 | updated:1797206400 | type:scene | relates:refines@LAT96LON0
[ew]
conf:150
rev:0
sal:96
touched:1797206400
[/ew]

**Scene — slides that follow your words**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §5.3, §8.4

A bird lesson in five slides that you turn yourself. None of its answers is written in the
scene. Each slide is a question asked of your words when it is shown, so the lesson changes
when your words do.

Today *Can penguins fly?* is a no that you said. *Can an ostrich fly?* is a yes the store
infers, and the next slide lights the records that inference came from. After the ostrich is
corrected ([part three](lat96lon3) does it, or type *Ostriches do not fly.* yourself), the
same question answers no. The scene then takes its other branch: it skips the lit-up
inference and shows the ostrich instead.

The scene keeps a log. Play it, correct the ostrich, then play it again: this panel names the
slide that changed and what it changed from and to. Each playing is a record on lat 97 that
holds the episode it was played after and the sayings behind each slide.

```ttdb-scene
advance: hand
log: true

step: penguin | say: Show the penguin.    | caption: An act: saying “Show the penguin.” turns the globe to it. Nothing is written.
step: fly     | ask: Can penguins fly?    | expect: deny | caption: A no you said yourself.
step: ostrich | ask: Can an ostrich fly?  | on_deny: fixed | caption: Your words imply yes. Once the ostrich is corrected the answer is no, and the lesson goes to the ostrich instead.
step: wrong   | say: Light up that.       | next: home | caption: The sayings the inferred yes came from: an ostrich is a bird, and birds can fly.
step: fixed   | say: Show the ostrich.    | caption: You reach this slide only after saying that ostriches do not fly.
step: home    | say: Show me.             | caption: Back to you.
```

---

@LAT96LON2 | created:1797206400 | updated:1797206400 | type:scene | relates:refines@LAT96LON0
[ew]
conf:150
rev:0
sal:96
touched:1797206400
[/ew]

**Scene — going over your doubts**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §5.4

A weekly review that plays itself. Press play and leave it: each step holds for a moment and
then moves on, and the globe flies to every record it names.

Three of its steps are generators: they take their records from the store when the scene
starts.

- `each: contested` visits everything your words disagree about. Here that is you (you said
  you like coffee, then that you don't) and Pixel (who does and doesn't like milk).
- `each: superseded` visits everything your words have moved on from: the cloud was in the
  sky and is now in the server, and Pixel was in the garden and is now in the kitchen.
- `each: eps_top` visits the terms that weigh most in your words right now.

So the scene has no fixed length. Settle a doubt by saying it again and that stop drops out;
contradict yourself and a new stop appears. `max` sets how many stops a generator can add.

```ttdb-scene
advance: hold

step: start  | say: Show me.                                   | hold_ms: 1800 | caption: A review that plays itself: each stop holds a moment, then moves on.
step: doubts | each: contested  | do: select | max: 5          | hold_ms: 2400 | caption: What your words disagree about: you (coffee) and Pixel (milk).
step: moved  | each: superseded | do: select | max: 3          | hold_ms: 2400 | caption: What your words have moved on from: where the cloud is, and where Pixel is.
step: weight | each: eps_top    | do: select | max: 3          | hold_ms: 1800 | caption: The terms that weigh most in your words right now.
step: home   | say: Show me.                                   | hold_ms: 1200 | caption: Back to you. Settle a doubt by saying it again, and its stop drops out next time.
```

---

@LAT96LON3 | created:1797206400 | updated:1797206400 | type:scene | relates:refines@LAT96LON0
[ew]
conf:150
rev:0
sal:96
touched:1797206400
[/ew]

**Scene — a write that asks first**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §6.3, §7, §8.3

This scene corrects the ostrich. It asks the question, lights the inference that answered it,
and then reaches a `tell:` step. That step writes a sentence into your words, so the page asks
first. Whether a step asks is set by the actuator it calls, here `tell`, which is a write. The
scene's author cannot change that, so a scene someone else wrote cannot write into your store
without asking you.

If you say yes, *Ostriches do not fly.* becomes an episode like any other, with one difference
in its block: `source:` names this scene, this step and this playing, and a `told_by` edge
leads back here. The next slide asks the same question and gets a no you said. Its sources now
include the new episode, and you can open it from the reply to see which scene told it.

If you say no, the walk stops at that step and nothing is written.

```ttdb-scene
advance: hand
log: true

step: before | ask: Can an ostrich fly?    | caption: Your words imply yes.
step: why    | say: Light up that.         | caption: The sayings that yes came from.
step: fix    | tell: Ostriches do not fly. | caption: This step writes, so the page asked you first. If you said yes, the sentence is now an episode, marked as told by this scene.
step: after  | ask: Can an ostrich fly?    | expect: deny | caption: The same question now gets a no you said.
step: source | say: Light up that.         | caption: The new episode is among the sayings lit up. Open it from the reply to see which scene told it.
```

---

@LAT96LON4 | created:1797206400 | updated:1797206400 | type:scene | relates:refines@LAT96LON0
[ew]
conf:150
rev:0
sal:96
touched:1797206400
[/ew]

**Escena — una escena en español**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §4.1, §4.2

The same kind of lesson, written in Spanish. *Muestra*, *ilumina* and *muéstrame* are
Spanish's own act words in its acts record, not translations of the English ones. A language
can borrow some kinds of grammar from the first language, but it never borrows acts, just as
it never borrows constructions.

This scene says `lang: es`, so its steps are read with the Spanish grammar only. Its fifth
line is in English, *Show Pixel.*, and the Spanish grammar has no act for it. The step is
rejected, and the page shows the rejection instead of guessing at it. An act in the wrong
language does nothing, rather than doing something you didn't ask for.

The question is asked in Spanish of sayings made in English. *Pixel* and *animal* are
spelled the same in both languages, so the question reaches the same terms, and the answer
is the same inferred yes, with the same records behind it.

```ttdb-scene
advance: hand
lang: es

step: gato   | say: Muestra a Pixel.      | caption: «Muestra» es la palabra propia del español para mostrar, no una traducción de la inglesa, y el globo gira hacia Pixel.
step: animal | ask: ¿Es Pixel un animal?   | expect: affirm_inferred | caption: Se pregunta en español sobre dichos hechos en inglés. Pixel y animal se escriben igual en los dos idiomas, así que es el mismo sí inferido.
step: luz    | say: Ilumina eso.          | caption: «Ilumina eso.» ilumina los dichos de los que salió esa respuesta.
step: casa   | say: Muéstrame a mí.       | caption: «Muéstrame a mí.» te devuelve a ti.
step: show   | say: Show Pixel.
```

---

@LAT96LON5 | created:1797206400 | updated:1797206400 | type:scene | relates:refines@LAT96LON0
[ew]
conf:150
rev:0
sal:96
touched:1797206400
[/ew]

**Scene — pinned to an older grammar**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §8.2

A scene is made of sentences, and the grammar is what reads them, so a change to the grammar
can change what a saved scene does without anyone editing it. To prevent that, a scene can be
pinned. Its `grammar:` line is the hash of the grammar it was written under.

This one is pinned to `6892e5d7933fff1c`, the hash of the seed's grammar before it had acts. That
grammar would have read *Light up that.* as a mention instead of an act. The store's grammar
is different now, so this panel says the pin is stale and lists the steps the current
grammar reads differently from the pinned one, and a re-reading of the store names this
scene too. The scene still plays, with that
note at the start.

Pinning it again records that you accept the current reading. It is an edit to this scene,
and its revision goes up by one. In an example store the edit lasts only until you reload. In
your own store it is kept.

```ttdb-scene
advance: hand
grammar: 6892e5d7933fff1c

step: ostrich | ask: Can an ostrich fly? | caption: This scene is pinned to an older grammar. The note at its start says which steps now read differently.
step: why     | say: Light up that.      | caption: The older grammar read “Light up that.” as a mention. The current one reads it as an act, so it lights the sayings.
step: home    | say: Show me.            | caption: Back to you. Pin the scene to accept the current reading, or leave the pin to keep the warning.
```

---
