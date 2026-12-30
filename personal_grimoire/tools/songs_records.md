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
- **Fathom**, the bass, who lives underneath everything: an eyeball of
  [the Eyequarium](../toot_toot_toons/aquarium/index.html), grown as big as a harbor. In WEAVE it is the Leviathan.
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

![Black water. One enormous orange eye opens, and two sailors pop up in front of it](stage/shanty/01-cold-open.svg)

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

@LAT26LON-60 | created:1798416000 | updated:1798416000 | type:scene | relates:part_of@LAT60LON60,sings@LAT44LON-60,sings@LAT36LON-38,sings@LAT16LON-38,sings@LAT8LON-60,sings@LAT16LON-82,sings@LAT36LON-82,played_by@LAT26LON-52,shows@LAT-16LON-110,shows@LAT-23LON-105,shows@LAT-34LON-100,shows@LAT-50LON-92,shows@LAT-42LON-78,shows@LAT-54LON-70,shows@LAT-42LON-60,shows@LAT-28LON-54,shows@LAT-14LON-44,shows@LAT-21LON-32,shows@LAT-33LON-26,shows@LAT-17LON-19,shows@LAT-26LON-8,shows@LAT-36LON-2,shows@LAT-23LON6,shows@LAT-36LON12,shows@LAT-47LON20
[ew]
conf:150
rev:0
sal:96
touched:1798416000
[/ew]

**WEAVE**
src: engine/song_template.c in the [Verbalizer](https://antfriend.github.io/verbalizer/), arranged here at full length

Press **play the scene** to hear it: four minutes and forty-seven seconds, and the globe turns to
each part of the song as it is sung. Touch the globe and the song pauses with it; **resume** goes on
from the same note. You can also [open the recording by itself](../sounds/weave.MP3).
The other songs are in [the song list](lat60lon60).

It is also a space opera. *The Star in the Leviathan's Eye* is acted in seventeen shots by
[a cast of eyeballs](lat26lon-52). It has three ways of looking: from outside, face to face, and through
somebody's own eyes. When it changes from one to another, the globe turns from one record to the next.
[Toot Toot Toons](https://antfriend.github.io/toot_toot_toons/?toon=star-opera) shows it on a screen of its own.

On the FM-1, WEAVE is eight slow bars with a thread from each of the other songs in them. This version
goes through all six of its chord sheets and all five of its grooves:

| | Sheet | Groove | Beats a minute | Shots |
|---|---|---|---|---|
| 1 | [QUILT](lat36lon-82) | BRAID | 66 | [Star](lat-16lon-110), [Pulling back](lat-23lon-105) |
| 2 | [WARP](lat44lon-60) | THREAD | 66 | [Down](lat-34lon-100), [The Leviathan](lat-50lon-92) |
| 3 | [WEFT](lat36lon-38) | BRAID | 66 | [Through the water](lat-42lon-78), [Longing](lat-54lon-70) |
| 4 | [SHUTTLE](lat16lon-38) | KNOT | 80 | [The rising](lat-42lon-60), [Atop the waves](lat-28lon-54) |
| 5 | [SKEIN](lat16lon-82) | SWAY | 72 | [The crater](lat-14lon-44), [Astonishment](lat-21lon-32) |
| 6 | WARP | THREAD | 60 | [The snapshot](lat-33lon-26), [Down the tube](lat-17lon-19) |
| 7 | [LOOM](lat8lon-60) | SWAY | 72 | [The giant robot](lat-26lon-8), [The laboratory](lat-36lon-2) |
| 8 | QUILT | LACE | 76 | [The Homunculus](lat-23lon6) |
| 9 | SKEIN | BRAID | 66 | [The record](lat-36lon12) |
| 10 | QUILT | THREAD | 66 to 42 | [Into the eye](lat-47lon20) |

Every sound is the Verbalizer's: the four voices of the song, and over them a choir, four themes, the
sea, the thunder, the telescope, the camera, the toots and the Homunculus. They share one echo, and some
of the bass was taken out. The score is in [the next record](lat26lon-68).

```ttdb-scene
advance: hold
audio_path: ../sounds/weave.MP3

step: star              | do: select | target: @LAT-16LON-110 | hold_ms: 14785 | caption: QUILT, in A major. The Star's theme goes up a chord and stays at the top.
step: pulling_back      | do: select | target: @LAT-23LON-105 | hold_ms: 14545 | caption: QUILT goes on. The Moon goes by, and the first waves come in under the choir.
step: down              | do: select | target: @LAT-34LON-100 | hold_ms: 14545 | caption: WARP, in A minor. A splash, bubbles, and a ping that comes back lower.
step: leviathan         | do: select | target: @LAT-50LON-92  | hold_ms: 14545 | duration_ms: 1400 | caption: The Leviathan's theme, from the sea bed up: a fifth, an octave, and no hurry.
step: through_the_water | do: select | target: @LAT-42LON-78  | hold_ms: 14545 | duration_ms: 1400 | caption: WEFT turns to the major key. A heart beats twice in every bar, and the Star's theme is a long way off.
step: longing           | do: select | target: @LAT-54LON-70  | hold_ms: 14545 | duration_ms: 1400 | caption: The Leviathan answers it, an octave and a half down.
step: the_rising        | do: select | target: @LAT-42LON-60  | hold_ms: 12000 | duration_ms: 1200 | caption: SHUTTLE, faster. The choir charges.
step: atop_the_waves    | do: select | target: @LAT-28LON-54  | hold_ms: 12000 | duration_ms: 1200 | caption: It breaks the surface. The charge again, louder, and the Leviathan's theme under it.
step: the_crater        | do: select | target: @LAT-14LON-44  | hold_ms: 13333 | duration_ms: 1400 | caption: SKEIN. Three slides, three clanks, and an eye on a spring.
step: astonishment      | do: select | target: @LAT-21LON-32  | hold_ms: 13333 | duration_ms: 1400 | caption: The eye hunts, on a small motor. Then a breath in, and a WOW.
step: the_snapshot      | do: select | target: @LAT-33LON-26  | hold_ms: 16000 | duration_ms: 1400 | caption: WARP, at a walk. The song falls silent for the camera.
step: down_the_tube     | do: select | target: @LAT-17LON-19  | hold_ms: 16000 | duration_ms: 1400 | caption: The three slides again, downwards, and rings of brass going by.
step: the_giant_robot   | do: select | target: @LAT-26LON-8   | hold_ms: 13333 | duration_ms: 1400 | caption: LOOM, up a tone in B. The nearest thing to an organ that a voice can be, and three toots.
step: the_laboratory    | do: select | target: @LAT-36LON-2   | hold_ms: 13333 | duration_ms: 1400 | caption: LOOM goes on, among flasks, dials and a scratching pen.
step: the_homunculus    | do: select | target: @LAT-23LON6    | hold_ms: 25263 | duration_ms: 1200 | caption: QUILT again, on LACE. He says what he saw, and then plays both themes, hand over hand.
step: the_record        | do: select | target: @LAT-36LON12   | hold_ms: 29091 | duration_ms: 1400 | caption: SKEIN, back in A. The globe ticks round, slows and stops.
step: into_the_eye      | do: select | target: @LAT-47LON20   | hold_ms: 36294 | caption: QUILT, slowing for eight bars, to the chord it started on.
```

---

@LAT26LON-68 | created:1798416000 | updated:1798416000 | relates:refines@LAT26LON-60
[ew]
conf:150
rev:0
sal:48
touched:1798416000
[/ew]

**WEAVE: the score**
src: host/verbalize.c in the [Verbalizer's repository](https://github.com/antfriend/MVAVE-FM1-Verbalizer) says what each line does

The song under the opera, line for line, as [SHANTY's](lat26lon132) is. The choir, the themes and the
effects are lines of speech sounds in [tools/weave_song.mjs](https://github.com/antfriend/antfriend.github.io/blob/master/personal_grimoire/tools/weave_song.mjs),
which renders all of it and mixes it:

```
node tools/weave_song.mjs verbalize.wasm
```

A camera, for one, is `KK 22 ; _ 20 ; SH 30 ; KK 18 ; T 22 ; S 40`: each sound the voice makes, and for how
many milliseconds.

```verbalizer-score
wait 240

# 1. Star: QUILT, BRAID
template weave
template chords 5
template groove 1
template lead 3
template echo 7
arrange
wait 29031

# 2. Down: WARP, THREAD
template chords 0
template groove 0
template lead 2
wait 29091

# 3. Looking up: WEFT, BRAID
template chords 1
template groove 1
template lead 1
wait 29091

# 4. The rising: SHUTTLE, KNOT
template chords 2
template groove 3
template lead 2
template echo 5
tempo 80
wait 24000

# 5. The moon: SKEIN, SWAY
template chords 4
template groove 2
template lead 3
tempo 72
wait 26666

# 6. The snapshot: WARP, THREAD
template chords 0
template groove 0
template lead 2
template echo 7
tempo 60
wait 32000

# 7. The giant: LOOM, SWAY
template chords 3
template groove 2
template key 11
template lead 1
tempo 72
wait 26667

# 8. The laboratory: QUILT, LACE
template chords 5
template groove 4
template lead 3
template echo 4
tempo 76
wait 25263

# 9. The record: SKEIN, BRAID
template chords 4
template groove 1
template key 9
template lead 1
template echo 6
tempo 66
wait 29091

# 10. Into the eye: QUILT, THREAD
template chords 5
template groove 0
template lead 3
template echo 7
wait 7273
tempo 64
wait 3750
tempo 62
wait 3871
tempo 60
wait 4000
tempo 56
wait 4286
tempo 50
wait 4800
tempo 42
wait 5774
mute 1 on
mute 2 on
mute 3 on
mute 4 on
wait 2600
arrange off
```

---

@LAT44LON-60 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**WARP**
src: engine/song_template.c in the Verbalizer

A chord from each of the other songs. It goes down with the picture in round 2, and stands nearly still in round 6 while the picture is taken.

```
Am  FM7  C   G
Am  Dm7  E7  Am
```

Part of [WEAVE](lat26lon-60).

---

@LAT36LON-38 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**WEFT**
src: engine/song_template.c in the Verbalizer

The major key, in round 3: the light, seen from underneath.

```
AM7  F♯m7  DM7  E7
AM7  F♯m7  DM7  E7
```

Part of [WEAVE](lat26lon-60).

---

@LAT16LON-38 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**SHUTTLE**
src: engine/song_template.c in the Verbalizer

Four steps down, over and over, while the Leviathan goes up. The choir's charge in round 4 is sung on these chords.

```
Am  G  F  E
Am  G  F  E7
```

Part of [WEAVE](lat26lon-60).

---

@LAT8LON-60 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**LOOM**
src: engine/song_template.c in the Verbalizer

Round 7, for the giant, a whole tone higher than it is written here, in B.

```
A    C♯m  DM7  Dm7
AM7  Bm7  E7   A
```

Part of [WEAVE](lat26lon-60).

---

@LAT16LON-82 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**SKEIN**
src: engine/song_template.c in the Verbalizer

Sevenths, for things that slide and turn: the telescope in round 5, and the globe in round 9.

```
Am7  D7  FM7  E7
Am7  D7  FM7  E7
```

Part of [WEAVE](lat26lon-60).

---

@LAT36LON-82 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:64
touched:1798416000
[/ew]

**QUILT**
src: engine/song_template.c in the Verbalizer

The Star's own sheet, and the only one that ends at home. It opens the song, plays under the Homunculus in round 8, and closes it.

```
A   E   F♯m  D
A   E   D    A
```

Part of [WEAVE](lat26lon-60).

---

@LAT26LON-52 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60
[ew]
conf:150
rev:0
sal:56
touched:1798416000
[/ew]

**The Star in the Leviathan's Eye: the cast**
src: tools/weave_stage.mjs

![The cast: the Star, the Leviathan, the Toot Toot Moon Lab Giant Robot, its telescope and the Homunculus](stage/weave/00-the-cast.svg)

WEAVE is acted by eyeballs, and every iris is red but one:

- **The Star**, the lead. She shines, and that is singing.
- **The Leviathan**, the bass. It has been in the deep since [The Eye of the Storm](lat26lon148), where it was
  called Fathom. It turns out to be an eyeball of [the Eyequarium](../toot_toot_toons/aquarium/index.html),
  a diver, grown as big as a harbor, and mostly tentacles.
- **The Toot Toot Moon Lab Giant Robot**, who lives in the Moon. Its head is a cube, and its iris is a
  window of stained glass. The eye in the wide end of the telescope is its eye; the narrow end is in the
  Moon, which is only a moon.
- **The Homunculus**, who lives in the robot, in the Toot Toot Laboratory, and writes everything down.
  A small eyeball of the Eyequarium, green, with the same eye as the Leviathan.

The story starts at [the Star](lat-16lon-110), or press play on [WEAVE](lat26lon-60).

---

@LAT-16LON-110 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-82,then@LAT-23LON-105
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 1: STAR**
src: tools/weave_stage.mjs

![A star with a great red eye floats in the dark, singing for the joy of giving light](stage/weave/01-star.svg)

```
EXT. SPACE

Dark. One light in it. STAR.

She sings because she is shining, and shines because
she is singing. Every note goes out as a ring of light.

    STAR
        La. La. Doo. La.

Nobody has ever told her that anybody can see it.
```

Seen facing. Sung to [QUILT](lat36lon-82). Next: [PULLING BACK](lat-23lon-105).

---

@LAT-23LON-105 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-82,then@LAT-34LON-100
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 2: PULLING BACK**
src: tools/weave_stage.mjs

![The picture draws back from the Star: the Moon drifts in, and the sea comes up below](stage/weave/02-pulling-back.svg)

```
EXT. SPACE, FARTHER OFF

We draw back. She does not stop singing.

The MOON drifts in from the left, plaster and craters.
Nobody seems to be in.

Below, a line of water comes up, and it is the sea.
```

Seen from outside. Sung to [QUILT](lat36lon-82). Next: [DOWN](lat-34lon-100).

---

@LAT-34LON-100 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT44LON-60,then@LAT-50LON-92
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 3: DOWN**
src: tools/weave_stage.mjs

![Down through the waves, past the light and the fish, to where something enormous is asleep](stage/weave/03-down.svg)

```
EXT. THE SEA. THEN UNDER IT

We do not stop. SPLASH.

Light in long planks. Fish with somewhere to be.
Then no fish. Then no light. Something goes PING.

At the bottom there is a hill, with something waving on it.

The hill is breathing.
```

Seen from outside. Sung to [WARP](lat44lon-60). Next: [THE LEVIATHAN](lat-50lon-92).

---

@LAT-50LON-92 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT44LON-60,then@LAT-42LON-78
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 4: THE LEVIATHAN**
src: tools/weave_stage.mjs

![The Leviathan, face to face. A lid the size of a house drags itself open on an eye like an ember](stage/weave/04-leviathan.svg)

```
THE DEEP. CLOSE

An eyelid. It is the size of a house, and it opens like
a drawbridge.

BOOM.

LEVIATHAN. It looks left. It looks right. Nothing, as usual.

    LEVIATHAN
        Mmmmoh.

It looks up.
```

Seen facing. Sung to [WARP](lat44lon-60). Next: [THROUGH THE WATER](lat-42lon-78).

---

@LAT-42LON-78 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-38,then@LAT-54LON-70
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 5: THROUGH THE WATER**
src: tools/weave_stage.mjs

![Through the Leviathan's own eyes: the underside of the sea, and a star breaking up and joining again in it](stage/weave/05-through-the-water.svg)

```
THE LEVIATHAN'S OWN EYES

Our own lids, heavy, at the top and the bottom of everything.
A slow heart.

Up there, on the underside of the sea, there is something in
pieces. Gold. It breaks up. It joins. It breaks up.

We blink. We keep still. We have been here a long time and
are good at keeping still.

It is a star.
```

Seen through the Leviathan's eyes. Sung to [WEFT](lat36lon-38). Next: [LONGING](lat-54lon-70).

---

@LAT-54LON-70 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-38,then@LAT-42LON-60
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 6: LONGING**
src: tools/weave_stage.mjs

![The Leviathan's face, close. It has seen the light, it is moved, and it begins to rise](stage/weave/06-longing.svg)

```
THE LEVIATHAN'S FACE

Oh.

Its eye fills, which at this depth nobody would notice.

    LEVIATHAN
        Ohhh. Ohhhhh.

It shuts its eye. It opens it. It has decided.
```

Seen facing. Sung to [WEFT](lat36lon-38). Next: [THE RISING](lat-42lon-60).

---

@LAT-42LON-60 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-38,then@LAT-28LON-54
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 7: THE RISING**
src: tools/weave_stage.mjs

![From far off: the Leviathan charges up out of the dark with everything it has](stage/weave/07-the-rising.svg)

```
THE SEA, FROM FAR OFF

    CHOIR
        Ho-yo-HO! HO! Ho-yo-HO! HO!

Up out of the black, with every arm it has behind it,
and it has eight or nine, eye on fire: THE LEVIATHAN RIDES.

Thunder, for no reason but that it is that kind of song.
```

Seen from outside. Sung to [SHUTTLE](lat16lon-38). Next: [ATOP THE WAVES](lat-28lon-54).

---

@LAT-28LON-54 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-38,then@LAT-14LON-44
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 8: ATOP THE WAVES**
src: tools/weave_stage.mjs

![It breaks the surface in thunder and spray, and comes to rest atop the waves, with nothing now between it and the Star](stage/weave/08-atop-the-waves.svg)

```
EXT. THE SEA, NIGHT

The sea goes up in the air, and the Leviathan with it.

    CHOIR
        HO!

Lightning. It comes down. The waves hold it.

Nothing between them now. No water. No pieces.
She is whole, and so, for the moment, is it.
```

Seen from outside. Sung to [SHUTTLE](lat16lon-38). Next: [THE CRATER](lat-14lon-44).

---

@LAT-14LON-44 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-82,then@LAT-21LON-32
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 9: THE CRATER**
src: tools/weave_stage.mjs

![The Moon in close-up. From one of its craters a brass telescope slides out, one tube after another](stage/weave/09-the-crater.svg)

```
EXT. THE MOON. CLOSE

Craters. Nobody in.

Then, in one of the craters, a CLICK. A wide tube of brass
comes up out of it.

CLACK. A narrower one behind it.

CLUNK. One narrower still, with its foot down in the Moon.

And in the wide end, on a spring, an eye.
```

Seen from outside. Sung to [SKEIN](lat16lon-82). Next: [ASTONISHMENT](lat-21lon-32).

---

@LAT-21LON-32 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-82,then@LAT-33LON-26
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 10: ASTONISHMENT**
src: tools/weave_stage.mjs

![The eye at the end of the telescope, face to face: it hunts this way and that, and then it sees](stage/weave/10-astonishment.svg)

```
THE EYE ON THE END OF THE TELESCOPE

It looks left. Nothing. It looks right. Nothing. It looks
down, for form's sake.

It blinks.

It has seen the eye of the LEVIATHAN.

    THE EYE
        (inhales) WOW.
```

Seen facing. Sung to [SKEIN](lat16lon-82). Next: [THE SNAPSHOT](lat-33lon-26).

---

@LAT-33LON-26 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT44LON-60,then@LAT-17LON-19
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 11: THE SNAPSHOT**
src: tools/weave_stage.mjs

![Through the telescope: the Leviathan on the water, gazing at the Star. A click, a blink, and the moment is kept](stage/weave/11-the-snapshot.svg)

```
THROUGH THE TELESCOPE

A round piece of night. The Star. Down, down, and there:
the Leviathan on the water, looking at her.

Nobody has seen this before. The song stops to look.

The shutter is wound.

KA-CHICK.

A blink. It lasts for ever.
```

Seen through the telescope's eye. Sung to [WARP](lat44lon-60). Next: [DOWN THE TUBE](lat-17lon-19).

---

@LAT-17LON-19 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT44LON-60,then@LAT-26LON-8
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 12: DOWN THE TUBE**
src: tools/weave_stage.mjs

![The telescope folds back into the Moon, and we go in after it, down the brass, towards coloured light](stage/weave/12-down-the-tube.svg)

```
EXT. THE MOON. THEN INSIDE IT

CLUNK. CLACK. CLICK. The telescope folds itself away.

We are not finished with that eye, so we go in after it.
Ring after ring of brass. At the far end, something coloured.
```

Seen from outside, then through our own eyes. Sung to [WARP](lat44lon-60). Next: [THE GIANT ROBOT](lat-26lon-8).

---

@LAT-26LON-8 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT8LON-60,then@LAT-36LON-2
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 13: THE GIANT ROBOT**
src: tools/weave_stage.mjs

![The tube closes into a head like a great iron cube, its whole face one eye, its iris a stained-glass window. The Toot Toot Moon Lab Giant Robot](stage/weave/13-the-giant-robot.svg)

```
INT. THE MOON. A CAVERN

The last tube slides home into a head.

CLANG.

The head is a cube of iron. All of its face is one eye, and
all of the iris is a window of stained glass, and now it is lit.

THE TOOT TOOT MOON LAB GIANT ROBOT.

    ROBOT
        TOOT. TOOT. TOOOOOT.
```

Seen facing. Sung to [LOOM](lat8lon-60). Next: [THE LABORATORY](lat-36lon-2).

---

@LAT-36LON-2 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT8LON-60,then@LAT-23LON6
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 14: THE LABORATORY**
src: tools/weave_stage.mjs

![Inside the giant: the Toot Toot Laboratory, lit by the back of his great glass eye. The Homunculus writes in a little Personal Grimoire](stage/weave/14-the-laboratory.svg)

```
INT. THE GIANT

The other side of the window. Its colours go all over the
floor. Flasks. Dials. A thing that goes bip.

This is THE TOOT TOOT LABORATORY, and everything in the giant
that thinks is about so high. THE HOMUNCULUS.

He is hopping. He finds a pen. He writes, very fast, in a
little globe that glows blue. It is a Personal Grimoire.
```

Seen from outside. Sung to [LOOM](lat8lon-60). Next: [THE HOMUNCULUS](lat-23lon6).

---

@LAT-23LON6 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-82,then@LAT-36LON12
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 15: THE HOMUNCULUS**
src: tools/weave_stage.mjs

![The Homunculus, face to face, tells us what he saw, and plays it on a little Verbalizer](stage/weave/15-the-homunculus.svg)

```
THE HOMUNCULUS. CLOSE

    HOMUNCULUS
        I saw star light reflected
        in the eye of the Leviathan!

He would like to say it better than that. So he turns to his
little Verbalizer, which also glows blue, and plays it.
```

Seen facing. Sung to [QUILT](lat36lon-82). Next: [THE RECORD](lat-36lon12).

---

@LAT-36LON12 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT16LON-82,then@LAT-47LON20
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 16: THE RECORD**
src: tools/weave_stage.mjs

![Through the Homunculus's own eyes: his arms turn the grimoire, it stops at one record, and the record opens on the picture](stage/weave/16-the-record.svg)

```
THE HOMUNCULUS'S OWN EYES

Our own green arms, and the globe between them.

We turn it. Records go by. Tick, tick, tick, and tick, and
there.

It opens. The note, in red ink. Under the note, the picture.
We lean in, to see it better.
```

Seen through the Homunculus's eyes. Sung to [SKEIN](lat16lon-82). Next: [INTO THE EYE](lat-47lon20).

---

@LAT-47LON20 | created:1798416000 | updated:1798416000 | relates:part_of@LAT26LON-60,sung_to@LAT36LON-82
[ew]
conf:150
rev:0
sal:60
touched:1798416000
[/ew]

**Shot 17: INTO THE EYE**
src: tools/weave_stage.mjs

![The picture comes alive. In a twinkle of the Leviathan's eye the Star is there, singing, and we go in and in until there is nothing else](stage/weave/17-into-the-eye.svg)

```
THE PICTURE

It is not a picture any more. The waves move.

A twinkle, in the Leviathan's eye.

Closer. There is someone in it. Closer.
She is singing.

Closer, until there is no eye, and no sea, and no edge.

EXT. SPACE

Dark. One light in it.

                                                       FIN
```

Seen facing. Sung to [QUILT](lat36lon-82). Back to [WEAVE](lat26lon-60).

---

@LAT60LON60 | created:1798329600 | updated:1798329600 | relates:contains@LAT26LON60,contains@LAT26LON140,contains@LAT26LON-60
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
3. [WEAVE](lat26lon-60): slow threads from the other songs, and a space opera.

To add a song, put its recording in `sounds/` and write its records in `tools/songs_records.md`:
the song as a scene whose `audio_path` is the recording, with one step for each part, held as long as
the part lasts, and a record for each part to turn to. Then list it here and run
`node tools/examples.mjs`.

---
