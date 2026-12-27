@LAT26LON60 | created:1798329600 | updated:1798329600 | type:scene | relates:part_of@LAT60LON60,sings@LAT44LON60,sings@LAT36LON82,sings@LAT16LON82,sings@LAT8LON60,sings@LAT16LON38,sings@LAT36LON38,played_by@LAT26LON68,shows@LAT-6LON20,shows@LAT-11LON26,shows@LAT-6LON32,shows@LAT-11LON38,shows@LAT-6LON44,shows@LAT-11LON50,shows@LAT-6LON56,shows@LAT-11LON62,shows@LAT-6LON68,shows@LAT-11LON74,shows@LAT-6LON80,shows@LAT-11LON86
[ew]
conf:150
rev:0
sal:96
touched:1798329600
[/ew]

**LOUNGE**
src: engine/song_template.c in the [Verbalizer](https://antfriend.github.io/verbalizer/), arranged here at full length

Press **play the scene** to hear it: four minutes and twenty-two seconds, and the globe turns to
each part of the song as it is sung. Touch the globe and the song pauses with it; **resume** goes on
from the same note. You can also [open the recording by itself](../sounds/lounge.MP3).
The other songs are in [the song list](lat60lon60).

It is also a play. *Last Call at the Blink* is acted in twelve shots by [a cast of eyeballs](lat26lon68),
who move with the notes.

On the FM-1, LOUNGE is eight bars that go round until you change something. It comes with six
chord sheets, each with a tune of its own, and this version sings all six:

| | Sheet | What happens | Shot |
|---|---|---|---|
| 1 | [MOON](lat44lon60) | intro: the bass, then the choir | [The street](lat-6lon20) |
| 2 | MOON | first verse | [The crooner](lat-11lon26) |
| 3 | MOON | second verse, on other words | [Table five](lat-6lon32) |
| 4 | [VELVET](lat36lon82) | the bridge | [Velvet](lat-11lon38) |
| 5 | MOON | third verse | [The rose](lat-6lon44) |
| 6 | [NEON](lat8lon60) | scat | [The neon](lat-11lon50) |
| 7 | [MARTINI](lat16lon38) | scat, swung harder | [The martini](lat-6lon56) |
| 8 | [SMOKE](lat16lon82) | F minor | [The smoke](lat-11lon62) |
| 9 | [RAIN](lat36lon38) | back to F major | [The rain](lat-6lon68) |
| 10 | VELVET | the bridge, up a semitone at its end | [Under one umbrella](lat-11lon74) |
| 11 | MOON | last verse, in F sharp | [The rooftop](lat-6lon80) |
| 12 | VELVET | coda, slowing to a stop | [Last call](lat-11lon86) |

All four voices are the Verbalizer's own engine: a bass, a choir of two and a lead. Nothing was
added but two decibels of volume. The score is in [the next record](lat26lon52).

```ttdb-scene
advance: hold
audio_path: ../sounds/lounge.MP3

step: intro   | do: select | target: @LAT-6LON20  | hold_ms: 22058 | caption: Intro. The bass alone for four bars, then the choir comes in under it.
step: verse1  | do: select | target: @LAT-11LON26 | hold_ms: 21818 | caption: First verse: MOON, the tune LOUNGE opens with, in F.
step: verse2  | do: select | target: @LAT-6LON32  | hold_ms: 21819 | caption: Second verse: the same tune, sung on MAMA, OH and WHY.
step: bridge  | do: select | target: @LAT-11LON38 | hold_ms: 21818 | caption: The bridge: VELVET starts away from home, on G minor, and works its way back.
step: verse3  | do: select | target: @LAT-6LON44  | hold_ms: 21818 | caption: MOON again, with its first words.
step: scat1   | do: select | target: @LAT-11LON50 | hold_ms: 21818 | caption: The lead scats on LA and DOO, and the choir joins in on DOO.
step: scat2   | do: select | target: @LAT-6LON56  | hold_ms: 21818 | caption: The scat goes on over MARTINI, in the hardest swing LOUNGE has.
step: dark    | do: select | target: @LAT-11LON62 | hold_ms: 21818 | caption: SMOKE turns the key to F minor. The groove straightens and the echo deepens.
step: rain    | do: select | target: @LAT-6LON68  | hold_ms: 21819 | caption: RAIN brings the major key back, with an easy groove.
step: bridge2 | do: select | target: @LAT-11LON74 | hold_ms: 21818 | caption: The bridge once more. Its last bar moves up a semitone.
step: verse4  | do: select | target: @LAT-6LON80  | hold_ms: 21818 | caption: Last verse: MOON in F sharp, on a shuffle.
step: coda    | do: select | target: @LAT-11LON86 | hold_ms: 22260 | caption: Coda: VELVET slows down and stops on its home note.
```

---

@LAT26LON52 | created:1798329600 | updated:1798329600 | relates:refines@LAT26LON60
[ew]
conf:150
rev:0
sal:48
touched:1798329600
[/ew]

**LOUNGE: the score**
src: host/verbalize.c in the [Verbalizer's repository](https://github.com/antfriend/MVAVE-FM1-Verbalizer) says what each line does

This is what the recording was made from, line for line. Save the block as `lounge.txt` and, with
the Verbalizer's `verbalize` built, run:

```
verbalize lounge.txt lounge.wav 44100
ffmpeg -i lounge.wav -af volume=2dB -c:a libmp3lame -b:a 160k lounge.MP3
```

A `template` line turns one of LOUNGE's settings, as its knobs do on the FM-1, and `wait` lets the
song play for so many milliseconds. Eight bars at 88 beats a minute last 21,818. Each change is made
60 milliseconds before the bar line, so the new part is in place for its first note.

```verbalizer-score
wait 240

# 1. Intro: MOON's chords, the bass alone, then the choir
template lounge
template lead 0
template groove 1
mute 2 on
mute 3 on
arrange
wait 10849
mute 2 off
mute 3 off
wait 10909

# 2. Verse: MOON
template lead 1
template groove 2
wait 21818

# 3. Verse: MOON, other words
template lead 2
wait 21819

# 4. Bridge: VELVET
template chords 1
template lead 1
template groove 1
wait 21818

# 5. Verse: MOON
template chords 0
template groove 2
wait 21818

# 6. Scat: NEON, the choir on DOO
template chords 3
template lead 3
template groove 3
template backing 18
wait 21818

# 7. Scat: MARTINI
template chords 4
template groove 4
wait 21818

# 8. The dark part: SMOKE, in F minor, deeper echo
template lounge
template chords 2
template lead 2
template groove 0
template echo 5
wait 21818

# 9. RAIN: back to major
template chords 5
template lead 1
template groove 1
template echo 3
wait 21819

# 10. Bridge: VELVET, its last bar already up a semitone
template chords 1
template groove 2
wait 19091
template key 6
wait 2727

# 11. Last verse: MOON, in F sharp
template chords 0
template groove 3
wait 21818

# 12. Coda: VELVET, slowing, stopped on its tonic
template chords 1
template lead 2
template groove 1
wait 10909
tempo 82
wait 2927
tempo 74
wait 3243
tempo 60
wait 4060
mute 1 on
mute 2 on
mute 3 on
mute 4 on
wait 1200
arrange off
```

---

@LAT44LON60 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**MOON**
src: engine/song_template.c in the Verbalizer

LOUNGE's first sheet, and the one the song keeps coming home to: rounds 1, 2, 3, 5 and 11. The last
time, everything is a semitone higher.

```
FM7  Dm7  Gm7  C7
FM7  Dm7  Gm7  C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT36LON82 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**VELVET**
src: engine/song_template.c in the Verbalizer

The bridge, in rounds 4 and 10, and the coda. It starts on the second chord of the key and not the
first. Its tune comes to rest on the home note in bar seven, and that is where the song stops.
In round 10 the last chord is C♯7, which leads into F sharp.

```
Gm7  C7  FM7  FM7
Gm7  C7  FM7  C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT16LON82 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**SMOKE**
src: engine/song_template.c in the Verbalizer

The only sheet in a minor key, in round 8. The groove is straight and the echo is at its deepest
in the song.

```
Fm7   Bbm7  Eb7  AbM7
DbM7  Bbm7  C7   Fm7
```

Part of [LOUNGE](lat26lon60).

---

@LAT8LON60 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**NEON**
src: engine/song_template.c in the Verbalizer

Round 6, the first half of the scat. Eb7 and D7 come from outside the key.

```
FM7  Eb7  FM7  D7
Gm7  C7   FM7  C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT16LON38 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**MARTINI**
src: engine/song_template.c in the Verbalizer

Round 7, the second half of the scat: two chords rocking back and forth, then a walk home by
fourths.

```
FM7  BbM7  FM7  BbM7
Am7  D7    Gm7  C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT36LON38 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**RAIN**
src: engine/song_template.c in the Verbalizer

Round 9, straight after SMOKE. In its fourth bar the B flat chord turns minor.

```
FM7  Am7  BbM7  Bbm7
FM7  Dm7  Gm7   C7
```

Part of [LOUNGE](lat26lon60).

---

@LAT26LON68 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60
[ew]
conf:150
rev:0
sal:56
touched:1798329600
[/ew]

**Last Call at the Blink: the cast**
src: tools/lounge_stage.mjs

![The cast: Lash, Velvet, Ooh, Aah, Walker, Moon, Smoke, Neon, an Olive and Rain](stage/lounge/00-the-cast.svg)

LOUNGE is acted, in twelve shots, by the eyeballs of a small club called The Blink:

- **Lash**, the lead: a crooner, all pompadour and feeling.
- **Velvet**, who comes in with the sheet of the same name.
- **Ooh** and **Aah**, the choir.
- **Walker**, the bass, who walks everywhere.
- **Moon**, **Neon**, **the Olive**, **Smoke** and **Rain**, each named for a chord sheet. The Olive
  belongs to MARTINI.

They move with the notes. The singer's pupil widens on every note of the tune, the choir sway
until they sing, and Walker plucks a string for each note of the bass.

The story starts on [the street](lat-6lon20), or press play on [LOUNGE](lat26lon60). SHANTY has
[a cast of its own](lat26lon148).

---

@LAT-6LON20 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-11LON26
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 1: THE STREET**
src: tools/lounge_stage.mjs

![A city at night. The moon opens its eye, a neon sign stutters on, and a bass player walks to work](stage/lounge/01-the-street.svg)

```
EXT. A CITY, LONG AFTER DARK

One low note, then another. Somebody is walking to work.
Over the rooftops a big pale lid lifts. MOON.

A neon sign stutters. THE BL. THE BLINK. Dark again.

WALKER comes along the pavement, a double bass
at one shoulder, playing as they go.

OOH and AAH arrive, arm in arm, already singing.

They all look up at the sign. It makes up its mind.
```

Sung to [MOON](lat44lon60). Next: [THE CROONER](lat-11lon26).

---

@LAT-11LON26 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-6LON32
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 2: THE CROONER**
src: tools/lounge_stage.mjs

![The curtain parts on a single light, a microphone, and an eyeball in a bow tie](stage/lounge/02-the-crooner.svg)

```
INT. THE BLINK, NIGHT

A curtain. It parts. One light, one microphone,
one eyeball in a bow tie with its lid down.

The lid goes up. LASH.

    LASH
        Hello, you.

OOH and AAH blush at exactly the same time.

SLOW PUSH IN. Lash sings to the left side of the room.
Lash sings to the right side of the room.
```

Sung to [MOON](lat44lon60). Next: [TABLE FIVE](lat-6lon32).

---

@LAT-6LON32 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-11LON38
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 3: TABLE FIVE**
src: tools/lounge_stage.mjs

![He sings to an empty chair with a rose on the table, and the moon watches through the window](stage/lounge/03-table-five.svg)

```
INT. THE BLINK, THE SAME NIGHT

A second light, on a table for two. A candle. A rose.
A little card: RESERVED. The chair is empty.

    LASH
        (to the chair)
        Oh, why?

The chair does not say.

At the window, MOON has seen this before.
One tear in here. One tear out there.
```

Sung to [MOON](lat44lon60). Next: [VELVET](lat-11lon38).

---

@LAT-11LON38 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT36LON82,then@LAT-6LON44
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 4: VELVET**
src: tools/lounge_stage.mjs

![The door opens on a silhouette. The light comes up: long lashes, a rose, a velvet gown](stage/lounge/04-velvet.svg)

```
INT. THE BLINK, THE DOOR

The door is open. Light behind it. A SHAPE in the light.
A hand on a hip.

The light comes up. A rose. A gown. A lid like a stage curtain.

    VELVET
        (opening it, slowly)

SPLIT SCREEN: LASH, pupil the size of a pin.
OOH, pupil the size of a pin.

VELVET winks. Or blinks. With one eye, who can say?
```

Sung to [VELVET](lat36lon82). Next: [THE ROSE](lat-6lon44).

---

@LAT-6LON44 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-11LON50
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 5: THE ROSE**
src: tools/lounge_stage.mjs

![Lash sings across the table to Velvet, who looks away, then looks back, and takes the rose](stage/lounge/05-the-rose.svg)

```
INT. THE BLINK, TABLE FIVE

LASH, across the candles, holding out the rose. Sweating.

VELVET looks at the wall. The wall is fascinating.
VELVET looks at LASH. No: the wall.

    LASH
        Hello, you.

MOON leans in at the window.

VELVET takes the rose. Hearts, where the pupils were.
```

Sung to [MOON](lat44lon60). Next: [THE NEON](lat-11lon50).

---

@LAT-11LON50 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT8LON60,then@LAT-6LON56
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 6: THE NEON**
src: tools/lounge_stage.mjs

![The sign over the bar opens its eye, the floor lights up, and everybody scats](stage/lounge/06-the-neon.svg)

```
INT. THE BLINK, THE DANCE FLOOR

The sign over the bar OPENS ITS EYE. NEON.
The floor lights up. A new colour on every bar.

    OOH
        DOO!

    AAH
        LA!

Nobody is using words any more. Nobody misses them.
Stars in everyone. NEON's eye goes round and round.
```

Sung to [NEON](lat8lon60). Next: [THE MARTINI](lat-6lon56).

---

@LAT-6LON56 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT16LON38,then@LAT-11LON62
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 7: THE MARTINI**
src: tools/lounge_stage.mjs

![An olive with an eye goes round and round a glass, and the whole room begins to lean](stage/lounge/07-the-martini.svg)

```
INT. THE BLINK, THE BAR

A glass as tall as a door. In it, on a stick, THE OLIVE,
with a red eye, sliding from side to side.

The room leans left. The room leans right.
The bottles are managing. Only just.

    LASH
        Hic!

    VELVET
        (with dignity)
        Hic.

Three spirals, turning together.
```

Sung to [MARTINI](lat16lon38). Next: [THE SMOKE](lat-11lon62).

---

@LAT-11LON62 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT16LON82,then@LAT-6LON68
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 8: THE SMOKE**
src: tools/lounge_stage.mjs

![The lights go green. A coil of smoke with a jealous eye winds round Velvet and takes her out of the room](stage/lounge/08-the-smoke.svg)

```
INT. THE BLINK, LATER. THE LIGHT GOES GREEN

It comes in low, and it has an eye. SMOKE.
A ring of it closes round VELVET. Then another.

    LASH
        Why?

CUT-IN, SLASHED ACROSS THE FRAME: eye to eye.

LASH reaches. SMOKE is not a thing you can hold.
The ring drifts up and away, with VELVET in it.

One spotlight. One tear.
```

Sung to [SMOKE](lat16lon82). Next: [THE RAIN](lat-6lon68).

---

@LAT-6LON68 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT36LON38,then@LAT-11LON74
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 9: THE RAIN**
src: tools/lounge_stage.mjs

![Lash stands under a street lamp in the rain. The rain cloud weeps for him. Then, an umbrella](stage/lounge/09-the-rain.svg)

```
EXT. THE STREET, RAIN

LASH, under a lamp. No hat, no coat, no hurry.
Up above, a cloud is crying harder than Lash is. RAIN.

    LASH
        (eye shut)
        Hello, you.

The edge of something red slides into the picture.

It stops raining on LASH. Only on LASH.
LASH looks up. An umbrella. LASH looks along it.

VELVET.
```

Sung to [RAIN](lat36lon38). Next: [UNDER ONE UMBRELLA](lat-11lon74).

---

@LAT-11LON74 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT36LON82,then@LAT-6LON80
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 10: UNDER ONE UMBRELLA**
src: tools/lounge_stage.mjs

![The rain stops. They dance under one umbrella, and at the key change their feet leave the ground](stage/lounge/10-under-one-umbrella.svg)

```
EXT. THE STREET, THE RAIN OVER

Two eyeballs, one umbrella. They dance.
They change places. They change back.

Fireflies. MOON looks away, politely, and then does not.

The key goes up a semitone.
So does the umbrella.

    LASH and VELVET
        (looking down)
        Oh!

Their feet have left the ground.
```

Sung to [VELVET](lat36lon82). Next: [THE ROOFTOP](lat-6lon80).

---

@LAT-6LON80 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT44LON60,then@LAT-11LON86
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 11: THE ROOFTOP**
src: tools/lounge_stage.mjs

![The whole club sings on a rooftop in front of an enormous moon. Even the smoke has come to say sorry](stage/lounge/11-the-rooftop.svg)

```
EXT. THE ROOF OF THE BLINK, NIGHT

The largest MOON there has ever been, and in front of it,
in a line, everybody.

    OOH
        Ooh!

    AAH
        Aah!

Something curls out of the chimney. SMOKE,
very small now, and sorry. They make room.

A star falls. Another. MOON is not crying.
MOON has something in its eye.
```

Sung to [MOON](lat44lon60). Next: [LAST CALL](lat-11lon86).

---

@LAT-11LON86 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON60,sung_to@LAT36LON82
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 12: LAST CALL**
src: tools/lounge_stage.mjs

![The club closes, light by light. Two eyes at table five lean together and shut](stage/lounge/12-last-call.svg)

```
INT. THE BLINK, CLOSING TIME

Chairs up. WALKER tips along to the door, still playing.
The sign goes out.

Table five. The card is gone. One candle.

    LASH and VELVET
        (slower, and slower)

The lights go down. They lean, until they are leaning
on each other. One lid shuts. The other lid shuts.

At the window, MOON shuts too.

                                                GOOD NIGHT
```

Sung to [VELVET](lat36lon82). Back to [LOUNGE](lat26lon60).

---

@LAT26LON140 | created:1798329600 | updated:1798329600 | type:scene | relates:part_of@LAT60LON60,sings@LAT44LON140,sings@LAT36LON162,sings@LAT16LON162,sings@LAT8LON140,sings@LAT16LON118,sings@LAT36LON118,played_by@LAT26LON148,shows@LAT-6LON100,shows@LAT-10LON107,shows@LAT-5LON114,shows@LAT-10LON121,shows@LAT-5LON128,shows@LAT-10LON135,shows@LAT-5LON142,shows@LAT-10LON149,shows@LAT-5LON156,shows@LAT-10LON163,shows@LAT-5LON170,shows@LAT-10LON177
[ew]
conf:150
rev:0
sal:96
touched:1798329600
[/ew]

**SHANTY**
src: engine/song_template.c in the [Verbalizer](https://antfriend.github.io/verbalizer/), arranged here at full length

Press **play the scene** to hear it: three minutes and fifty-three seconds, and the globe turns to
each part of the song as it is sung. Touch the globe and the song pauses with it; **resume** goes on
from the same note. You can also [open the recording by itself](../sounds/shanty.MP3).
The other songs are in [the song list](lat60lon60).

It is also a play. *The Eye of the Storm* is acted in twelve shots by [a cast of eyeballs](lat26lon148),
who move with the notes.

SHANTY is what PLAY plays on a fresh FM-1: eight bars that go round until you change something. The
bass goes oom-pah, a crew of two chants HO, and the lead calls for three bars and lets the crew
answer in the fourth. This version sings all six of its chord sheets:

| | Sheet | What happens | Shot |
|---|---|---|---|
| 1 | [BOSUN](lat44lon140) | intro: the bass, then the crew | [Cold open](lat-6lon100) |
| 2 | BOSUN | first verse | [Heave ho](lat-10lon107) |
| 3 | [TIDE](lat36lon162) | second verse | [The swell](lat-5lon114) |
| 4 | BOSUN | third verse, other words | [Hello, you](lat-10lon121) |
| 5 | [HARBOR](lat8lon140) | the chorus, a jig in A major | [The jig](lat-5lon128) |
| 6 | [ANCHOR](lat16lon162) | hauling | [Haul](lat-10lon135) |
| 7 | BOSUN | fourth verse | [Something out there](lat-5lon142) |
| 8 | [GALE](lat16lon118) | the storm, faster | [The eye of the storm](lat-10lon149) |
| 9 | [LANTERN](lat36lon118) | the calm, slower | [The lantern](lat-5lon156) |
| 10 | HARBOR | the chorus | [Home light](lat-10lon163) |
| 11 | BOSUN | last verse, in B minor | [Into the sun](lat-5lon170) |
| 12 | TIDE | coda, slowing to a stop | [Iris out](lat-10lon177) |

All four voices are the Verbalizer's own engine. Nothing was added but 2.8 decibels of volume. The
score is in [the next record](lat26lon132).

```ttdb-scene
advance: hold
audio_path: ../sounds/shanty.MP3

step: intro   | do: select | target: @LAT-6LON100  | hold_ms: 19440 | caption: Intro. The bass alone for four bars, then the crew comes in under it.
step: verse1  | do: select | target: @LAT-10LON107 | hold_ms: 19200 | caption: First verse: BOSUN, the tune SHANTY opens with, in A minor. The lead calls HEAVE HO, AWAY, and in every fourth bar the crew answers.
step: verse2  | do: select | target: @LAT-5LON114  | hold_ms: 19200 | caption: Second verse: TIDE, the same call over chords that rise to C and fall back.
step: verse3  | do: select | target: @LAT-10LON121 | hold_ms: 19200 | caption: BOSUN again, on other words: HELLO, YOU and WHY.
step: chorus1 | do: select | target: @LAT-5LON128  | hold_ms: 19200 | caption: The chorus: HARBOR turns to A major, and the march becomes a jig.
step: haul    | do: select | target: @LAT-10LON135 | hold_ms: 19200 | caption: ANCHOR, for hauling: the crew sings on every off-beat.
step: verse4  | do: select | target: @LAT-5LON142  | hold_ms: 19200 | caption: BOSUN with its first words and its first groove.
step: storm   | do: select | target: @LAT-10LON149 | hold_ms: 17778 | caption: GALE, the storm: faster, the crew twice as busy, the echo deeper.
step: calm    | do: select | target: @LAT-5LON156  | hold_ms: 20869 | caption: LANTERN, the calm after it: slower, in A major, on LA and DOO.
step: chorus2 | do: select | target: @LAT-10LON163 | hold_ms: 19200 | caption: The chorus once more, back at the marching pace.
step: verse5  | do: select | target: @LAT-5LON170  | hold_ms: 18462 | caption: Last verse: BOSUN up a tone, in B minor, and a little quicker.
step: coda    | do: select | target: @LAT-10LON177 | hold_ms: 22151 | caption: Coda: TIDE slows down, and the crew's long chord ends it.
```

---

@LAT26LON132 | created:1798329600 | updated:1798329600 | relates:refines@LAT26LON140
[ew]
conf:150
rev:0
sal:48
touched:1798329600
[/ew]

**SHANTY: the score**
src: host/verbalize.c in the [Verbalizer's repository](https://github.com/antfriend/MVAVE-FM1-Verbalizer) says what each line does

What the recording was made from, line for line, as [LOUNGE's](lat26lon52) was. Save the block as
`shanty.txt` and run:

```
verbalize shanty.txt shanty.wav 44100
ffmpeg -i shanty.wav -af volume=2.8dB -c:a libmp3lame -b:a 160k shanty.MP3
```

Eight bars at 100 beats a minute last 19,200 milliseconds. The storm goes at 108, the calm at 92 and
the last verse at 104.

```verbalizer-score
wait 240

# 1. Intro: BOSUN's chords, the bass alone, then the crew
template shanty
template lead 0
template groove 0
mute 2 on
mute 3 on
arrange
wait 9540
mute 2 off
mute 3 off
wait 9600

# 2. Verse: BOSUN
template lead 1
template groove 1
wait 19200

# 3. Verse: TIDE
template chords 1
wait 19200

# 4. Verse: BOSUN, other words
template chords 0
template lead 2
wait 19200

# 5. Chorus: HARBOR, in A major, a jig
template chords 3
template lead 1
template groove 2
wait 19200

# 6. Hauling: ANCHOR
template chords 2
template lead 2
template groove 3
wait 19200

# 7. Verse: BOSUN
template chords 0
template lead 1
template groove 1
wait 19200

# 8. The storm: GALE, faster, deeper echo
template chords 4
template groove 4
template echo 5
tempo 108
wait 17778

# 9. The calm: LANTERN, slower, on LA and DOO
template chords 5
template lead 3
template groove 0
tempo 92
wait 20869

# 10. Chorus: HARBOR
template chords 3
template lead 1
template groove 2
template echo 3
tempo 100
wait 19200

# 11. Last verse: BOSUN, up a tone in B minor
template key 11
template chords 0
template groove 3
tempo 104
wait 18462

# 12. Coda: TIDE, slowing into the crew's last chord
template chords 1
template groove 1
tempo 100
wait 14400
tempo 84
wait 2857
tempo 66
wait 3696
mute 1 on
mute 2 on
mute 3 on
mute 4 on
wait 1200
arrange off
```

---

@LAT44LON140 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**BOSUN**
src: engine/song_template.c in the Verbalizer

SHANTY's first sheet, in rounds 1, 2, 4, 7 and 11. The last time, everything is a tone higher.

```
Am  Am  G   G
Am  Am  Em  Am
```

Part of [SHANTY](lat26lon140).

---

@LAT36LON162 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**TIDE**
src: engine/song_template.c in the Verbalizer

The second verse, in round 3, and the coda. The coda is in B minor, so its chords are Bm, D and A.

```
Am  C  G  Am
Am  C  G  Am
```

Part of [SHANTY](lat26lon140).

---

@LAT16LON162 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**ANCHOR**
src: engine/song_template.c in the Verbalizer

Round 6. The D is major, which brightens the minor key.

```
Am  D  Am  G
Am  D  Em  Am
```

Part of [SHANTY](lat26lon140).

---

@LAT8LON140 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**HARBOR**
src: engine/song_template.c in the Verbalizer

The chorus, in rounds 5 and 10: three major chords and the swing of a jig.

```
A  D  A  E
A  D  E  A
```

Part of [SHANTY](lat26lon140).

---

@LAT16LON118 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**GALE**
src: engine/song_template.c in the Verbalizer

The storm, in round 8. It ends on E, which wants to go home to A, and the calm is waiting there.

```
Am  F  G  Am
Am  F  G  E
```

Part of [SHANTY](lat26lon140).

---

@LAT36LON118 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:64
touched:1798329600
[/ew]

**LANTERN**
src: engine/song_template.c in the Verbalizer

The calm, in round 9: long bass notes, and the lead on LA and DOO.

```
A  F♯m  D  E
A  F♯m  D  E
```

Part of [SHANTY](lat26lon140).

---

@LAT26LON148 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140
[ew]
conf:150
rev:0
sal:56
touched:1798329600
[/ew]

**The Eye of the Storm: the cast**
src: tools/shanty_stage.mjs

![The cast of eyeballs: Iris, Port, Starboard, Fathom, Gale, Lantern and Harbor](stage/shanty/00-the-cast.svg)

SHANTY is acted, in twelve shots, by eyeballs. Each one belongs to a voice or a place in the song:

- **Captain Iris**, the lead: brave, loud, and easily moved.
- **Port** and **Starboard**, the crew: the two backing voices, sung on the left and on the right, with
  a red eye and a green one, as a ship's lamps are.
- **Fathom**, the bass, who lives underneath everything.
- **Harbor**, a lighthouse. **Gale**, a storm. **Lantern**, a lantern.

They move with the notes. The captain's pupil widens on every note of the tune, the crew hop when
they sing, and *HO!* goes up in the bars where they answer.

The story starts at [the cold open](lat-6lon100), or press play on [SHANTY](lat26lon140).

---

@LAT-6LON100 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-10LON107
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 1: COLD OPEN**
src: tools/shanty_stage.mjs

![Black water. One enormous blue eye opens, and two sailors pop up in front of it](stage/shanty/01-cold-open.svg)

```
EXT. THE DEEP, BEFORE DAWN

Black water. Bubbles. One low voice counts the beat.
An eyelid the size of a house drags itself open. FATHOM.
It looks left. It looks right. It looks at us.

PORT and STARBOARD pop up into frame, hopping.

    PORT and STARBOARD
        Ho. Ho. Ho.

They notice who is behind them.

SMASH ZOOM. All three pupils: tiny, tiny, ENORMOUS.
```

Sung to [BOSUN](lat44lon140). Next: [HEAVE HO](lat-10lon107).

---

@LAT-10LON107 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-5LON114
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 2: HEAVE HO**
src: tools/shanty_stage.mjs

![On deck at dawn the captain calls the time, and the two sailors shout the answer](stage/shanty/02-heave-ho.svg)

```
EXT. THE DECK, SUNRISE

CAPTAIN IRIS, brow like a drawn sword, points left, then right.

    CAPTAIN IRIS
        Heave, ho, away now! Heave, ho!

    PORT and STARBOARD
        (stars in their eyes)
        HO!

PUSH IN on the captain. Again, and louder.

    PORT and STARBOARD
        HO!
```

Sung to [BOSUN](lat44lon140). Next: [THE SWELL](lat-5lon114).

---

@LAT-5LON114 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT36LON162,then@LAT-10LON121
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 3: THE SWELL**
src: tools/shanty_stage.mjs

![The ship climbs and falls on long waves; the captain is moved, the sailors are seasick](stage/shanty/03-the-swell.svg)

```
EXT. OPEN SEA, DAY

The ship climbs a hill of water, and slides down the back of it.
The captain gazes at the horizon. One noble tear.
Behind: PORT and STARBOARD, pupils in spirals.

    PORT
        (green)
        ho...

    STARBOARD
        (greener)
        ho...

The captain has not noticed. The captain is having a moment.
```

Sung to [TIDE](lat36lon162). Next: [HELLO, YOU](lat-10lon121).

---

@LAT-10LON121 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-5LON128
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 4: HELLO, YOU**
src: tools/shanty_stage.mjs

![The captain leans over the rail and meets the eye in the deep; they look at each other](stage/shanty/04-hello-you.svg)

```
EXT. THE RAIL, A PINK EVENING

The captain leans out. Something is rising alongside.

    CAPTAIN IRIS
        Hello? You?

FATHOM breaks the surface. IMPACT LINES.

    CAPTAIN IRIS
        (pupil the size of a pin)
        WHY?!

Neither moves. Then both blink, at the same moment.
A tear. A heart. Another heart.
```

Sung to [BOSUN](lat44lon140). Next: [THE JIG](lat-5lon128).

---

@LAT-5LON128 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT8LON140,then@LAT-10LON135
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 5: THE JIG**
src: tools/shanty_stage.mjs

![A lighthouse with an eye for a lamp; the captain and the sailors dance a jig on the quay](stage/shanty/05-harbor-jig.svg)

```
EXT. THE QUAY, HIGH NOON

A lighthouse stands over the town, and its lamp is an eye.
HARBOR has seen every ship there is. HARBOR is delighted.

All three hit the stones dancing.

    PORT and STARBOARD
        HO!

HARBOR, who cannot dance, blushes, and beams.
```

Sung to [HARBOR](lat8lon140). Next: [HAUL](lat-10lon135).

---

@LAT-10LON135 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT16LON162,then@LAT-5LON142
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 6: HAUL**
src: tools/shanty_stage.mjs

![All three haul on one rope, straining, until the anchor breaks the water](stage/shanty/06-haul.svg)

```
EXT. THE DECK, LATE LIGHT

One rope. Three eyeballs. Something very heavy.

    CAPTAIN IRIS
        Hello, you! Why, why, no, now!

Sweat. A vein. SPEED LINES. The rope does not care.
The captain's pupil CATCHES FIRE.

    PORT and STARBOARD
        HO!

SPLASH. The anchor flies. Nobody can believe it.
```

Sung to [ANCHOR](lat16lon162). Next: [SOMETHING OUT THERE](lat-5lon142).

---

@LAT-5LON142 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-10LON149
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 7: SOMETHING OUT THERE**
src: tools/shanty_stage.mjs

![Night watch. The captain sees something past the edge of the picture; the sailors begin to shake](stage/shanty/07-something-out-there.svg)

```
EXT. THE DECK, NIGHT

Quiet. A thin moon. The captain's eye slides to the right,
and stays there.

SPLIT SCREEN: PORT, trembling. STARBOARD, trembling.

The stars at the edge of the sky are going out.
Lightning, a long way off, with no sound.

    CAPTAIN IRIS
        (narrow)
        Heave. Ho.

A flame lights in the captain's pupil.
```

Sung to [BOSUN](lat44lon140). Next: [THE EYE OF THE STORM](lat-10lon149).

---

@LAT-10LON149 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT16LON118,then@LAT-5LON156
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 8: THE EYE OF THE STORM**
src: tools/shanty_stage.mjs

![The storm has an eye. It glares down at the little ship, and the captain glares back](stage/shanty/08-gale.svg)

```
EXT. THE STORM

The clouds turn. The clouds have a middle.
The middle OPENS. GALE.

    PORT and STARBOARD
        NO!

The ship is a toy. The eye follows it, left, right.

CUT-IN, SLASHED ACROSS THE FRAME: the captain, burning.
Eye to eye. Nobody blinks. NOBODY BLINKS.

GALE's pupil shrinks. The great lid shakes. One tear falls.
It was only ever lonely.
```

Sung to [GALE](lat16lon118). Next: [THE LANTERN](lat-5lon156).

---

@LAT-5LON156 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT36LON118,then@LAT-10LON163
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 9: THE LANTERN**
src: tools/shanty_stage.mjs

![After the storm, a small flame with an eye keeps watch while the sailors sleep and the captain weeps](stage/shanty/09-the-lantern.svg)

```
EXT. THE DECK, STILL WATER

No wind. A lantern swings from the boom, and it is awake.
PORT and STARBOARD sleep where they fell.

LANTERN looks at one, then the other, then the captain.

    CAPTAIN IRIS
        (barely)
        La, la, doo.

And now that no one can see, the captain cries.
LANTERN sees. LANTERN says nothing, warmly.
```

Sung to [LANTERN](lat36lon118). Next: [HOME LIGHT](lat-10lon163).

---

@LAT-10LON163 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT8LON140,then@LAT-5LON170
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 10: HOME LIGHT**
src: tools/shanty_stage.mjs

![Fireworks over the harbor: the lighthouse sees them home, and the deep one comes to the party](stage/shanty/10-home-light.svg)

```
EXT. THE QUAY, NIGHT

HARBOR sweeps the black water, weeping with worry,
and the beam finds them. FIREWORKS.

The jig again, faster in the heart than in the feet.
FATHOM has come to the party and is taking up the whole bay.

    EVERYBODY
        HO!
```

Sung to [HARBOR](lat8lon140). Next: [INTO THE SUN](lat-5lon170).

---

@LAT-5LON170 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT44LON140,then@LAT-10LON177
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 11: INTO THE SUN**
src: tools/shanty_stage.mjs

![Sunrise. The captain charges at the camera with the crew at both shoulders](stage/shanty/11-into-the-sun.svg)

```
EXT. THE EDGE OF THE WORLD, SUNRISE

The key goes up a tone. So does everybody.

HERO SHOT. Cape. Sun. The captain RUNS AT THE CAMERA,
PORT at one shoulder, STARBOARD at the other.

    CAPTAIN IRIS
        Heave, ho, away now!

    PORT and STARBOARD
        HO!

Stars, flames, and tears, all in the same eye.
```

Sung to [BOSUN](lat44lon140). Next: [IRIS OUT](lat-10lon177).

---

@LAT-10LON177 | created:1798329600 | updated:1798329600 | relates:part_of@LAT26LON140,sung_to@LAT36LON162
[ew]
conf:150
rev:0
sal:60
touched:1798329600
[/ew]

**Shot 12: IRIS OUT**
src: tools/shanty_stage.mjs

![Sunset. Goodbyes, a long wave, and the picture closes down to the captain's eye, which closes too](stage/shanty/12-iris-out.svg)

```
EXT. THE DECK, SUNSET

FATHOM is going home. The captain waves,
and goes on waving after there is anyone to wave to.

The tune slows. PORT and STARBOARD lean in.

    PORT and STARBOARD
        (one long, soft note)
        Ho.

The dark closes to a circle, and the circle to an eye,
and the eye looks at us, and shuts.

                                                       FIN
```

Sung to [TIDE](lat36lon162). Back to [SHANTY](lat26lon140).

---

@LAT60LON60 | created:1798329600 | updated:1798329600 | relates:contains@LAT26LON60,contains@LAT26LON140
[ew]
conf:150
rev:0
sal:80
touched:1798329600
[/ew]

**Verbalizer songs**

Songs sung by [the Verbalizer](https://antfriend.github.io/verbalizer/), an instrument with a voice
and no other sound. Each song is a place on this globe, with its parts in a ring around it.

1. [LOUNGE](lat26lon60): a crooner's tune in seventh chords.
2. [SHANTY](lat26lon140): a sea shanty, with a crew that answers, acted by eyeballs.

To add a song, put its recording in `sounds/` and write its records in `tools/songs_records.md`:
the song as a scene whose `audio_path` is the recording, with one step for each part, held as long as
the part lasts, and a record for each part to turn to. Then list it here and run
`node tools/examples.mjs`.

---
