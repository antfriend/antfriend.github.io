@LAT26LON60 | created:1798329600 | updated:1798329600 | type:scene | relates:part_of@LAT60LON60,sings@LAT44LON60,sings@LAT36LON82,sings@LAT16LON82,sings@LAT8LON60,sings@LAT16LON38,sings@LAT36LON38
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

On the FM-1, LOUNGE is eight bars that go round until you change something. It comes with six
chord sheets, each with a tune of its own, and this version sings all six:

| | Sheet | What happens |
|---|---|---|
| 1 | [MOON](lat44lon60) | intro: the bass, then the choir |
| 2, 3 | MOON | two verses |
| 4 | [VELVET](lat36lon82) | the bridge |
| 5 | MOON | third verse |
| 6 | [NEON](lat8lon60) | scat |
| 7 | [MARTINI](lat16lon38) | scat, swung harder |
| 8 | [SMOKE](lat16lon82) | F minor |
| 9 | [RAIN](lat36lon38) | back to F major |
| 10 | VELVET | the bridge, up a semitone at its end |
| 11 | MOON | last verse, in F sharp |
| 12 | VELVET | coda, slowing to a stop |

All four voices are the Verbalizer's own engine: a bass, a choir of two and a lead. Nothing was
added but two decibels of volume. The score is in [the next record](lat26lon52).

```ttdb-scene
advance: hold
audio_path: ../sounds/lounge.MP3

step: intro   | do: select | target: @LAT44LON60 | hold_ms: 22058 | caption: Intro. The bass alone for four bars, then the choir comes in under it.
step: verse1  | do: select | target: @LAT44LON60 | hold_ms: 21818 | caption: First verse: MOON, the tune LOUNGE opens with, in F.
step: verse2  | do: select | target: @LAT44LON60 | hold_ms: 21819 | caption: Second verse: the same tune, sung on MAMA, OH and WHY.
step: bridge  | do: select | target: @LAT36LON82 | hold_ms: 21818 | caption: The bridge: VELVET starts away from home, on G minor, and works its way back.
step: verse3  | do: select | target: @LAT44LON60 | hold_ms: 21818 | caption: MOON again, with its first words.
step: scat1   | do: select | target: @LAT8LON60  | hold_ms: 21818 | caption: The lead scats on LA and DOO, and the choir joins in on DOO.
step: scat2   | do: select | target: @LAT16LON38 | hold_ms: 21818 | caption: The scat goes on over MARTINI, in the hardest swing LOUNGE has.
step: dark    | do: select | target: @LAT16LON82 | hold_ms: 21818 | caption: SMOKE turns the key to F minor. The groove straightens and the echo deepens.
step: rain    | do: select | target: @LAT36LON38 | hold_ms: 21819 | caption: RAIN brings the major key back, with an easy groove.
step: bridge2 | do: select | target: @LAT36LON82 | hold_ms: 21818 | caption: The bridge once more. Its last bar moves up a semitone.
step: verse4  | do: select | target: @LAT44LON60 | hold_ms: 21818 | caption: Last verse: MOON in F sharp, on a shuffle.
step: coda    | do: select | target: @LAT36LON82 | hold_ms: 22260 | caption: Coda: VELVET slows down and stops on its home note.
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

@LAT26LON140 | created:1798329600 | updated:1798329600 | type:scene | relates:part_of@LAT60LON60,sings@LAT44LON140,sings@LAT36LON162,sings@LAT16LON162,sings@LAT8LON140,sings@LAT16LON118,sings@LAT36LON118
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

SHANTY is what PLAY plays on a fresh FM-1: eight bars that go round until you change something. The
bass goes oom-pah, a crew of two chants HO, and the lead calls for three bars and lets the crew
answer in the fourth. This version sings all six of its chord sheets:

| | Sheet | What happens |
|---|---|---|
| 1 | [BOSUN](lat44lon140) | intro: the bass, then the crew |
| 2 | BOSUN | first verse |
| 3 | [TIDE](lat36lon162) | second verse |
| 4 | BOSUN | third verse, other words |
| 5 | [HARBOR](lat8lon140) | the chorus, a jig in A major |
| 6 | [ANCHOR](lat16lon162) | hauling |
| 7 | BOSUN | fourth verse |
| 8 | [GALE](lat16lon118) | the storm, faster |
| 9 | [LANTERN](lat36lon118) | the calm, slower |
| 10 | HARBOR | the chorus |
| 11 | BOSUN | last verse, in B minor |
| 12 | TIDE | coda, slowing to a stop |

All four voices are the Verbalizer's own engine. Nothing was added but 2.8 decibels of volume. The
score is in [the next record](lat26lon132).

```ttdb-scene
advance: hold
audio_path: ../sounds/shanty.MP3

step: intro   | do: select | target: @LAT44LON140 | hold_ms: 19440 | caption: Intro. The bass alone for four bars, then the crew comes in under it.
step: verse1  | do: select | target: @LAT44LON140 | hold_ms: 19200 | caption: First verse: BOSUN, the tune SHANTY opens with, in A minor. The lead calls HEAVE HO, AWAY, and in every fourth bar the crew answers.
step: verse2  | do: select | target: @LAT36LON162 | hold_ms: 19200 | caption: Second verse: TIDE, the same call over chords that rise to C and fall back.
step: verse3  | do: select | target: @LAT44LON140 | hold_ms: 19200 | caption: BOSUN again, on other words: HELLO, YOU and WHY.
step: chorus1 | do: select | target: @LAT8LON140  | hold_ms: 19200 | caption: The chorus: HARBOR turns to A major, and the march becomes a jig.
step: haul    | do: select | target: @LAT16LON162 | hold_ms: 19200 | caption: ANCHOR, for hauling: the crew sings on every off-beat.
step: verse4  | do: select | target: @LAT44LON140 | hold_ms: 19200 | caption: BOSUN with its first words and its first groove.
step: storm   | do: select | target: @LAT16LON118 | hold_ms: 17778 | caption: GALE, the storm: faster, the crew twice as busy, the echo deeper.
step: calm    | do: select | target: @LAT36LON118 | hold_ms: 20869 | caption: LANTERN, the calm after it: slower, in A major, on LA and DOO.
step: chorus2 | do: select | target: @LAT8LON140  | hold_ms: 19200 | caption: The chorus once more, back at the marching pace.
step: verse5  | do: select | target: @LAT44LON140 | hold_ms: 18462 | caption: Last verse: BOSUN up a tone, in B minor, and a little quicker.
step: coda    | do: select | target: @LAT36LON162 | hold_ms: 22151 | caption: Coda: TIDE slows down, and the crew's long chord ends it.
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
2. [SHANTY](lat26lon140): a sea shanty, with a crew that answers.

To add a song, put its recording in `sounds/` and write its records in `tools/songs_records.md`:
the song as a scene whose `audio_path` is the recording, with one step for each part, held as long as
the part lasts, and a record for each part to turn to. Then list it here and run
`node tools/examples.mjs`.

---
