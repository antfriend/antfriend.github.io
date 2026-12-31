@LAT66LON-40 | created:1798675200 | updated:1798675200 | type:scene | relates:then@LAT50LON-157,says@LAT66LON-95,led_by@LAT66LON15
[ew]
conf:200
rev:0
sal:96
touched:1798675200
[/ew]

**Battle Hymn of the Republic**
src: Julia Ward Howe, The Atlantic Monthly, February 1862. The tune is older: a camp-meeting song that soldiers sang as "John Brown's Body"

Press **play the scene** and sing along: the globe turns to each line of [the words](lat66lon-95) as it is sung. It lasts 3:53.
Touch the globe and the song pauses with it; **resume** goes on from the same note. In
[Toot Toot Toons](https://antfriend.github.io/toot_toot_toons/?toon=battle-hymn) the same globe has [Dot](lat66lon15) on it, who
bounces on every syllable. You can also [open the recording by itself](../sounds/hymn.MP3).

The voices are all the Verbalizer's: a lead who sings the words, a choir that grows with each chorus, the bass,
the bugle and the field drum ([tools/hymn_song.mjs](https://github.com/antfriend/antfriend.github.io/blob/master/personal_grimoire/tools/hymn_song.mjs)).

```ttdb-scene
advance: hold
audio_path: ../sounds/hymn.MP3

step: title  | do: select | target: @LAT66LON-40  | hold_ms: 8040 | caption: Battle Hymn of the Republic
step: v1_1   | do: select | target: @LAT50LON-157 | hold_ms: 3100 | caption: Mine eyes have seen the glory
step: v1_2   | do: select | target: @LAT41LON-143 | hold_ms: 2400 | caption: of the coming of the Lord:
step: v1_3   | do: select | target: @LAT32LON-157 | hold_ms: 2400 | caption: He is trampling out the vintage
step: v1_4   | do: select | target: @LAT23LON-143 | hold_ms: 2400 | caption: where the grapes of wrath are stored;
step: v1_5   | do: select | target: @LAT14LON-157 | hold_ms: 2400 | caption: He hath loosed the fateful lightning
step: v1_6   | do: select | target: @LAT5LON-143  | hold_ms: 2400 | caption: of His terrible swift sword:
step: v1_7   | do: select | target: @LAT-4LON-157 | hold_ms: 4300 | caption: His truth is marching on.
step: c1_1   | do: select | target: @LAT-16LON-47 | hold_ms: 5900 | caption: Glory, glory, hallelujah!
step: c1_2   | do: select | target: @LAT-25LON-33 | hold_ms: 4800 | caption: Glory, glory, hallelujah!
step: c1_3   | do: select | target: @LAT-34LON-47 | hold_ms: 4200 | caption: Glory, glory, hallelujah!
step: c1_4   | do: select | target: @LAT-43LON-33 | hold_ms: 8500 | caption: His truth is marching on.
step: v2_1   | do: select | target: @LAT50LON-102 | hold_ms: 3500 | caption: I have seen Him in the watch-fires
step: v2_2   | do: select | target: @LAT41LON-88  | hold_ms: 2400 | caption: of a hundred circling camps,
step: v2_3   | do: select | target: @LAT32LON-102 | hold_ms: 2400 | caption: They have builded Him an altar
step: v2_4   | do: select | target: @LAT23LON-88  | hold_ms: 2400 | caption: in the evening dews and damps;
step: v2_5   | do: select | target: @LAT14LON-102 | hold_ms: 2400 | caption: I can read His righteous sentence
step: v2_6   | do: select | target: @LAT5LON-88   | hold_ms: 2400 | caption: by the dim and flaring lamps:
step: v2_7   | do: select | target: @LAT-4LON-102 | hold_ms: 4300 | caption: His day is marching on.
step: c2_1   | do: select | target: @LAT-16LON-47 | hold_ms: 5900 | caption: Glory, glory, hallelujah!
step: c2_2   | do: select | target: @LAT-25LON-33 | hold_ms: 4800 | caption: Glory, glory, hallelujah!
step: c2_3   | do: select | target: @LAT-34LON-47 | hold_ms: 4200 | caption: Glory, glory, hallelujah!
step: c2_4   | do: select | target: @LAT-43LON-33 | hold_ms: 8500 | caption: His truth is marching on.
step: v3_1   | do: select | target: @LAT50LON-47  | hold_ms: 3500 | caption: I have read a fiery gospel
step: v3_2   | do: select | target: @LAT41LON-33  | hold_ms: 2400 | caption: writ in burnished rows of steel:
step: v3_3   | do: select | target: @LAT32LON-47  | hold_ms: 2400 | caption: “As ye deal with my contemners,
step: v3_4   | do: select | target: @LAT23LON-33  | hold_ms: 2400 | caption: so with you my grace shall deal;
step: v3_5   | do: select | target: @LAT14LON-47  | hold_ms: 2400 | caption: Let the Hero, born of woman,
step: v3_6   | do: select | target: @LAT5LON-33   | hold_ms: 2400 | caption: crush the serpent with his heel,
step: v3_7   | do: select | target: @LAT-4LON-47  | hold_ms: 4300 | caption: Since God is marching on.”
step: c3_1   | do: select | target: @LAT-16LON-47 | hold_ms: 5900 | caption: Glory, glory, hallelujah!
step: c3_2   | do: select | target: @LAT-25LON-33 | hold_ms: 4800 | caption: Glory, glory, hallelujah!
step: c3_3   | do: select | target: @LAT-34LON-47 | hold_ms: 4200 | caption: Glory, glory, hallelujah!
step: c3_4   | do: select | target: @LAT-43LON-33 | hold_ms: 8500 | caption: His truth is marching on.
step: v4_1   | do: select | target: @LAT50LON8    | hold_ms: 3500 | caption: He has sounded forth the trumpet
step: v4_2   | do: select | target: @LAT41LON22   | hold_ms: 2400 | caption: that shall never call retreat;
step: v4_3   | do: select | target: @LAT32LON8    | hold_ms: 2800 | caption: He is sifting out the hearts of men
step: v4_4   | do: select | target: @LAT23LON22   | hold_ms: 2000 | caption: before His judgment-seat:
step: v4_5   | do: select | target: @LAT14LON8    | hold_ms: 2800 | caption: Oh, be swift, my soul, to answer Him!
step: v4_6   | do: select | target: @LAT5LON22    | hold_ms: 2000 | caption: be jubilant, my feet!
step: v4_7   | do: select | target: @LAT-4LON8    | hold_ms: 4300 | caption: Our God is marching on.
step: c4_1   | do: select | target: @LAT-16LON-47 | hold_ms: 5900 | caption: Glory, glory, hallelujah!
step: c4_2   | do: select | target: @LAT-25LON-33 | hold_ms: 4800 | caption: Glory, glory, hallelujah!
step: c4_3   | do: select | target: @LAT-34LON-47 | hold_ms: 4200 | caption: Glory, glory, hallelujah!
step: c4_4   | do: select | target: @LAT-43LON-33 | hold_ms: 8745 | caption: His truth is marching on.
step: v5_1   | do: select | target: @LAT50LON63   | hold_ms: 3925 | caption: In the beauty of the lilies
step: v5_2   | do: select | target: @LAT41LON77   | hold_ms: 2857 | caption: Christ was born across the sea,
step: v5_3   | do: select | target: @LAT32LON63   | hold_ms: 2857 | caption: With a glory in His bosom
step: v5_4   | do: select | target: @LAT23LON77   | hold_ms: 2858 | caption: that transfigures you and me:
step: v5_5   | do: select | target: @LAT14LON63   | hold_ms: 2857 | caption: As He died to make men holy,
step: v5_6   | do: select | target: @LAT5LON77    | hold_ms: 2857 | caption: let us die to make men free,
step: v5_7   | do: select | target: @LAT-4LON63   | hold_ms: 5328 | caption: While God is marching on.
step: c5_1   | do: select | target: @LAT-16LON-47 | hold_ms: 6100 | caption: Glory, glory, hallelujah!
step: c5_2   | do: select | target: @LAT-25LON-33 | hold_ms: 5000 | caption: Glory, glory, hallelujah!
step: c5_3   | do: select | target: @LAT-34LON-47 | hold_ms: 4457 | caption: Glory, glory, hallelujah!
step: c5_4   | do: select | target: @LAT-43LON-33 | hold_ms: 5310 | caption: His truth is marching on.
step: finis  | do: select | target: @LAT66LON-40  | hold_ms: 8173 | caption: Battle Hymn of the Republic
```

---

@LAT66LON-95 | created:1798675200 | updated:1798675200 | relates:part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:88
touched:1798675200
[/ew]

**The words**
src: Julia Ward Howe, The Atlantic Monthly, February 1862. In the public domain

I

Mine eyes have seen the glory of the coming of the Lord:  
He is trampling out the vintage where the grapes of wrath are stored;  
He hath loosed the fateful lightning of His terrible swift sword:  
His truth is marching on.

II

I have seen Him in the watch-fires of a hundred circling camps,  
They have builded Him an altar in the evening dews and damps;  
I can read His righteous sentence by the dim and flaring lamps:  
His day is marching on.

III

I have read a fiery gospel writ in burnished rows of steel:  
“As ye deal with my contemners, so with you my grace shall deal;  
Let the Hero, born of woman, crush the serpent with his heel,  
Since God is marching on.”

IV

He has sounded forth the trumpet that shall never call retreat;  
He is sifting out the hearts of men before His judgment-seat:  
Oh, be swift, my soul, to answer Him! be jubilant, my feet!  
Our God is marching on.

V

In the beauty of the lilies Christ was born across the sea,  
With a glory in His bosom that transfigures you and me:  
As He died to make men holy, let us die to make men free,  
While God is marching on.

Chorus, after each verse

Glory, glory, hallelujah!  
Glory, glory, hallelujah!  
Glory, glory, hallelujah!  
His truth is marching on.

The Atlantic printed the verses alone. The chorus is the one that is sung with them. Sing it from [the start](lat66lon-40).

---

@LAT66LON15 | created:1798675200 | updated:1798675200 | relates:leads@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Dot**
src: toot_toot_toons/globe.js

Dot is an eyeball, and has one job: to be where the word is. It lands as a syllable begins, bounces
on the spot, on the beat, while a note is held, and looks at the word it is going to next.
[Sing with it](lat66lon-40).

---

@LAT50LON-157 | created:1798675200 | updated:1798675200 | relates:then@LAT41LON-143,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Mine eyes have seen the glory**
src: Julia Ward Howe, 1862, verse I

Mine eyes have seen the glory

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT41LON-143 | created:1798675200 | updated:1798675200 | relates:then@LAT32LON-157,rhymes_with@LAT23LON-143,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**of the coming of the Lord:**
src: Julia Ward Howe, 1862, verse I

of the coming of the Lord:

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT32LON-157 | created:1798675200 | updated:1798675200 | relates:then@LAT23LON-143,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**He is trampling out the vintage**
src: Julia Ward Howe, 1862, verse I

He is trampling out the vintage

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT23LON-143 | created:1798675200 | updated:1798675200 | relates:then@LAT14LON-157,rhymes_with@LAT5LON-143,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**where the grapes of wrath are stored;**
src: Julia Ward Howe, 1862, verse I

where the grapes of wrath are stored;

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT14LON-157 | created:1798675200 | updated:1798675200 | relates:then@LAT5LON-143,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**He hath loosed the fateful lightning**
src: Julia Ward Howe, 1862, verse I

He hath loosed the fateful lightning

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT5LON-143 | created:1798675200 | updated:1798675200 | relates:then@LAT-4LON-157,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**of His terrible swift sword:**
src: Julia Ward Howe, 1862, verse I

of His terrible swift sword:

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT-4LON-157 | created:1798675200 | updated:1798675200 | relates:then@LAT-16LON-47,echoes@LAT-43LON-33,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**His truth is marching on.**
src: Julia Ward Howe, 1862, verse I

His truth is marching on.

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT-16LON-47 | created:1798675200 | updated:1798675200 | relates:then@LAT-25LON-33,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Glory, glory, hallelujah!**
src: the chorus, sung after each verse

Glory, glory, hallelujah!

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT-25LON-33 | created:1798675200 | updated:1798675200 | relates:then@LAT-34LON-47,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Glory, glory, hallelujah!**
src: the chorus, sung after each verse

Glory, glory, hallelujah!

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT-34LON-47 | created:1798675200 | updated:1798675200 | relates:then@LAT-43LON-33,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Glory, glory, hallelujah!**
src: the chorus, sung after each verse

Glory, glory, hallelujah!

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT-43LON-33 | created:1798675200 | updated:1798675200 | relates:then@LAT50LON-102,then@LAT50LON-47,then@LAT50LON8,then@LAT50LON63,echoes@LAT-4LON-102,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**His truth is marching on.**
src: the chorus, sung after each verse

His truth is marching on.

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT50LON-102 | created:1798675200 | updated:1798675200 | relates:then@LAT41LON-88,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**I have seen Him in the watch-fires**
src: Julia Ward Howe, 1862, verse II

I have seen Him in the watch-fires

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT41LON-88 | created:1798675200 | updated:1798675200 | relates:then@LAT32LON-102,rhymes_with@LAT23LON-88,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**of a hundred circling camps,**
src: Julia Ward Howe, 1862, verse II

of a hundred circling camps,

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT32LON-102 | created:1798675200 | updated:1798675200 | relates:then@LAT23LON-88,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**They have builded Him an altar**
src: Julia Ward Howe, 1862, verse II

They have builded Him an altar

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT23LON-88 | created:1798675200 | updated:1798675200 | relates:then@LAT14LON-102,rhymes_with@LAT5LON-88,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**in the evening dews and damps;**
src: Julia Ward Howe, 1862, verse II

in the evening dews and damps;

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT14LON-102 | created:1798675200 | updated:1798675200 | relates:then@LAT5LON-88,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**I can read His righteous sentence**
src: Julia Ward Howe, 1862, verse II

I can read His righteous sentence

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT5LON-88 | created:1798675200 | updated:1798675200 | relates:then@LAT-4LON-102,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**by the dim and flaring lamps:**
src: Julia Ward Howe, 1862, verse II

by the dim and flaring lamps:

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT-4LON-102 | created:1798675200 | updated:1798675200 | relates:then@LAT-16LON-47,echoes@LAT-4LON-47,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**His day is marching on.**
src: Julia Ward Howe, 1862, verse II

His day is marching on.

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT50LON-47 | created:1798675200 | updated:1798675200 | relates:then@LAT41LON-33,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**I have read a fiery gospel**
src: Julia Ward Howe, 1862, verse III

I have read a fiery gospel

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT41LON-33 | created:1798675200 | updated:1798675200 | relates:then@LAT32LON-47,rhymes_with@LAT23LON-33,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**writ in burnished rows of steel:**
src: Julia Ward Howe, 1862, verse III

writ in burnished rows of steel:

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT32LON-47 | created:1798675200 | updated:1798675200 | relates:then@LAT23LON-33,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**“As ye deal with my contemners,**
src: Julia Ward Howe, 1862, verse III

“As ye deal with my contemners,

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT23LON-33 | created:1798675200 | updated:1798675200 | relates:then@LAT14LON-47,rhymes_with@LAT5LON-33,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**so with you my grace shall deal;**
src: Julia Ward Howe, 1862, verse III

so with you my grace shall deal;

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT14LON-47 | created:1798675200 | updated:1798675200 | relates:then@LAT5LON-33,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Let the Hero, born of woman,**
src: Julia Ward Howe, 1862, verse III

Let the Hero, born of woman,

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT5LON-33 | created:1798675200 | updated:1798675200 | relates:then@LAT-4LON-47,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**crush the serpent with his heel,**
src: Julia Ward Howe, 1862, verse III

crush the serpent with his heel,

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT-4LON-47 | created:1798675200 | updated:1798675200 | relates:then@LAT-16LON-47,echoes@LAT-4LON8,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Since God is marching on.”**
src: Julia Ward Howe, 1862, verse III

Since God is marching on.”

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT50LON8 | created:1798675200 | updated:1798675200 | relates:then@LAT41LON22,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**He has sounded forth the trumpet**
src: Julia Ward Howe, 1862, verse IV

He has sounded forth the trumpet

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT41LON22 | created:1798675200 | updated:1798675200 | relates:then@LAT32LON8,rhymes_with@LAT23LON22,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**that shall never call retreat;**
src: Julia Ward Howe, 1862, verse IV

that shall never call retreat;

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT32LON8 | created:1798675200 | updated:1798675200 | relates:then@LAT23LON22,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**He is sifting out the hearts of men**
src: Julia Ward Howe, 1862, verse IV

He is sifting out the hearts of men

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT23LON22 | created:1798675200 | updated:1798675200 | relates:then@LAT14LON8,rhymes_with@LAT5LON22,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**before His judgment-seat:**
src: Julia Ward Howe, 1862, verse IV

before His judgment-seat:

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT14LON8 | created:1798675200 | updated:1798675200 | relates:then@LAT5LON22,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Oh, be swift, my soul, to answer Him!**
src: Julia Ward Howe, 1862, verse IV

Oh, be swift, my soul, to answer Him!

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT5LON22 | created:1798675200 | updated:1798675200 | relates:then@LAT-4LON8,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**be jubilant, my feet!**
src: Julia Ward Howe, 1862, verse IV

be jubilant, my feet!

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT-4LON8 | created:1798675200 | updated:1798675200 | relates:then@LAT-16LON-47,echoes@LAT-4LON63,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Our God is marching on.**
src: Julia Ward Howe, 1862, verse IV

Our God is marching on.

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT50LON63 | created:1798675200 | updated:1798675200 | relates:then@LAT41LON77,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**In the beauty of the lilies**
src: Julia Ward Howe, 1862, verse V

In the beauty of the lilies

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT41LON77 | created:1798675200 | updated:1798675200 | relates:then@LAT32LON63,rhymes_with@LAT23LON77,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**Christ was born across the sea,**
src: Julia Ward Howe, 1862, verse V

Christ was born across the sea,

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT32LON63 | created:1798675200 | updated:1798675200 | relates:then@LAT23LON77,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**With a glory in His bosom**
src: Julia Ward Howe, 1862, verse V

With a glory in His bosom

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT23LON77 | created:1798675200 | updated:1798675200 | relates:then@LAT14LON63,rhymes_with@LAT5LON77,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**that transfigures you and me:**
src: Julia Ward Howe, 1862, verse V

that transfigures you and me:

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT14LON63 | created:1798675200 | updated:1798675200 | relates:then@LAT5LON77,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**As He died to make men holy,**
src: Julia Ward Howe, 1862, verse V

As He died to make men holy,

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT5LON77 | created:1798675200 | updated:1798675200 | relates:then@LAT-4LON63,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**let us die to make men free,**
src: Julia Ward Howe, 1862, verse V

let us die to make men free,

Sung in the [Battle Hymn of the Republic](lat66lon-40).

---

@LAT-4LON63 | created:1798675200 | updated:1798675200 | relates:then@LAT-16LON-47,part_of@LAT66LON-40
[ew]
conf:200
rev:0
sal:60
touched:1798675200
[/ew]

**While God is marching on.**
src: Julia Ward Howe, 1862, verse V

While God is marching on.

Sung in the [Battle Hymn of the Republic](lat66lon-40).
