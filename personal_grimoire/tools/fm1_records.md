@LAT96LON0 | created:1798329600 | updated:1798329600 | type:scene | relates:depends_on@LAT96LON1
[ew]
conf:110
rev:0
sal:96
touched:1798329600
[/ew]

**Scene — the grimoire answers aloud**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §3.1, §6.3

Four questions are asked of your words, and an FM-1 synthesizer says each answer. It must be
running [the Verbalizer](https://antfriend.github.io/verbalizer/), 1.5 or later.

1. Connect the FM-1 to this computer by USB, and close any page that updates its firmware:
   that page holds its MIDI port.
2. Press **play the scene**, in Chrome, Edge or Firefox. The page asks you before it makes the
   FM-1 speak, and the browser asks whether this page may use MIDI.

No answer is written in the scene. Each question branches on its verdict: a yes goes to the
step that says *yes*, a no to the one that says *no*, and anything your words leave open to
*oh, why*. Type *Ostriches do not fly.* and play it again: the FM-1 changes its mind.

With no FM-1 connected the scene still plays. Each step that would speak says what it lacks,
and the answers are in the conversation as always. A hand on the globe pauses the scene and
stops the word being said.

The words the FM-1 knows are in [the next record](lat96lon1). With the Verbalizer 1.7 or later it can
say any text: open [the scene that reads its answers](lat96lon2) and play that one.

```ttdb-scene
advance: hold

step: hello   | do: fm1 | text: hello you | hold_ms: 2200 | caption: The FM-1 says hello.
step: bird    | ask: Can birds fly? | hold_ms: 1600 | on_deny: bird_n | on_deny_inferred: bird_n | on_deny_superseded: bird_n | on_contest: bird_o | on_unknown: bird_o | on_nothing_found: bird_o | caption: You said birds can fly, so the FM-1 will say yes.
step: bird_y  | do: fm1 | text: yes | next: penguin | caption: Yes, as you said.
step: bird_n  | do: fm1 | text: no | next: penguin | caption: No.
step: bird_o  | do: fm1 | text: oh why | next: penguin | caption: Your words leave this open.
step: penguin | ask: Can penguins fly? | hold_ms: 1600 | on_affirm: peng_y | on_affirm_inferred: peng_y | on_contest: peng_o | on_unknown: peng_o | on_nothing_found: peng_o | caption: You said penguins do not fly.
step: peng_n  | do: fm1 | text: no no | next: ostrich | caption: No, as you said.
step: peng_y  | do: fm1 | text: yes | next: ostrich | caption: Yes.
step: peng_o  | do: fm1 | text: oh why | next: ostrich | caption: Your words leave this open.
step: ostrich | ask: Can an ostrich fly? | hold_ms: 1600 | on_deny: ost_n | on_deny_inferred: ost_n | on_deny_superseded: ost_n | on_contest: ost_o | on_unknown: ost_o | on_nothing_found: ost_o | caption: You never said. An ostrich is a bird and birds can fly, so the store infers yes.
step: ost_y   | do: fm1 | text: really yes | next: coffee | caption: Yes, but only inferred. Say that ostriches do not fly, and this answer changes.
step: ost_n   | do: fm1 | text: no | next: coffee | caption: No: your words settle it now.
step: ost_o   | do: fm1 | text: oh why | next: coffee | caption: Your words leave this open.
step: coffee  | ask: Do I like coffee? | hold_ms: 1600 | on_affirm: cof_y | on_affirm_inferred: cof_y | on_deny: cof_n | on_deny_inferred: cof_n | on_deny_superseded: cof_n | caption: You have said both.
step: cof_o   | do: fm1 | text: oh why you | next: bye | caption: Your words disagree, so the FM-1 will not choose.
step: cof_y   | do: fm1 | text: yes | next: bye | caption: Yes.
step: cof_n   | do: fm1 | text: no | next: bye | caption: No.
step: bye     | do: fm1 | text: amen robot | hold_ms: 2200 | caption: The FM-1 has the last word.
```

---

@LAT96LON1 | created:1798329600 | updated:1798329600 | relates:refines@LAT96LON0
[ew]
conf:110
rev:0
sal:64
touched:1798329600
[/ew]

**The words the FM-1 knows**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §3.1

This record gives the store its voice. The `ttdb-actuators` block adds one actuator to the
contract, `fm1`, of class `device`: it acts outside the page, so a scene that uses it asks
first. It takes:

- `text`: what to say. The Verbalizer 1.7 or later says any text, by the rules in
  [the speech record](lat96lon3); an earlier one says the words in the list below, one after
  another. `answer` stands for the last reply;
- `note`: the MIDI note to say them on, 20 to 83;
- `ms`: the time from one of the listed words to the next, on an earlier Verbalizer.

The `ttdb-fm1` block is what the page needs to know of the instrument. A `port:` line is part
of the name of a MIDI port to look for, tried in order. Each `word:` line is a word and its
number on the Verbalizer's WORD knob. `absent` and `unknown` are what the page says when no FM-1
is there, or when a step asks for a word the instrument does not have, and `older` when only a
later Verbalizer could say it. `replies` stands for the answers in the question the page asks first.

To make it speak in a store of your own, copy this record and the speech record there and write a step such as
`step: hi | do: fm1 | text: hello mama`. An earlier Verbalizer is put on its Words
page and its WORD knob is turned; a later one keeps its page. Nothing saved on it is changed.

```ttdb-actuators
actuator: fm1 | text: sentence | note: int? | ms: int? | class: device
```

```ttdb-fm1
port: USB-Midi
port: FM1 Community
note: 48
ms: 800
absent: Not said: no FM-1 answered. Connect one that is running the Verbalizer by USB, close any other page that uses it, and allow MIDI in Chrome, Edge or Firefox.
unknown: Not said: the FM-1 has no word for {words}.
older: Not said: {words}. To say any text the FM-1 needs the Verbalizer 1.7 or later, and the browser's leave to send it messages. Without them it says only its 24 built-in words.
replies: the answer to each question
word: blah | 0
word: yeah | 1
word: wow | 2
word: why | 3
word: you | 4
word: oh | 5
word: la | 6
word: ah-oo | 7
word: really | 8
word: mama | 9
word: no | 10
word: now | 11
word: one | 12
word: amen | 13
word: yes | 14
word: hello | 15
word: robot | 16
word: seven | 17
word: doo | 18
word: sound-system | 19
word: chant | 20
word: heave | 21
word: ho | 22
word: away | 23
```

---

@LAT96LON2 | created:1798329600 | updated:1798329600 | type:scene | relates:depends_on@LAT96LON3,depends_on@LAT96LON1
[ew]
conf:110
rev:0
sal:96
touched:1798329600
[/ew]

**Scene — the grimoire reads its answers**
src: RFCs/TTG-RFC-0007-Acts-and-Scenes.md §3.1, §6.3

The same four questions, and the FM-1 says each answer in full: the verdict, then the sayings of
yours it rests on. This needs the Verbalizer 1.7 or later on the FM-1, because an earlier one
knows only its own 24 words, and the browser asks once more, whether the page may send the
instrument messages of its own.

No answer is written here either: a step with `text: answer` says the last reply. Tell the
grimoire something new, or change its mind, and play the scene again.

How the letters become sounds is in [the next record](lat96lon3).

```ttdb-scene
advance: hold

step: hello     | do: fm1 | text: I am your grimoire. I say only what you have said. | caption: The FM-1 introduces itself.
step: bird      | ask: Can birds fly? | hold_ms: 1200
step: bird_a    | do: fm1 | text: answer | hold_ms: 1200 | caption: The verdict, and the saying it rests on.
step: penguin   | ask: Can penguins fly? | hold_ms: 1200
step: penguin_a | do: fm1 | text: answer | hold_ms: 1200
step: ostrich   | ask: Can an ostrich fly? | hold_ms: 1200
step: ostrich_a | do: fm1 | text: answer | hold_ms: 1200 | caption: You never said, so it gives both sayings it reasoned from.
step: coffee    | ask: Do I like coffee? | hold_ms: 1200
step: coffee_a  | do: fm1 | text: answer | hold_ms: 1200 | caption: You have said both, so it repeats both.
step: bye       | do: fm1 | text: Tell me something new, and ask me again. | caption: Your turn.
```

---

@LAT96LON3 | created:1798329600 | updated:1798329600 | relates:refines@LAT96LON1
[ew]
conf:90
rev:0
sal:64
touched:1798329600
[/ew]

**How English is spoken**
src: NRL Report 7948 (Elovitz and others, 1976), letter-to-sound rules, in the public domain; adapted

The `ttdb-speech` block turns text into the sounds of the FM-1's voice. It is read top to bottom:

- `sound:` a sound of the Verbalizer's and its number, as its `engine/phonemes.ttdb.md` has it;
- `phone:` a speech sound as steps, each a sound and the milliseconds to glide there. A `*` time
  stretches with stress and at the end of a phrase; `weak` is a vowel that never takes the stress;
- `class:` what a sign in a rule stands for. Besides these, `_` is the word's edge, `^` one letter
  that is no vowel, `:` any number of those, and `%` an ending that closes the word;
- `rule:` letters in brackets, what must stand beside them, and what they sound like (`-`: nothing).
  The first rule that fits is taken;
- `word:` words the rules get wrong, with a 1 on the stressed vowel, and `tail:` endings such a word
  of three letters or more may take, unless it ends in one of the phones listed. `letter:` the letters' names, for a word with no vowel in it. `weak:` words said lightly;
- `mark:` the pause a sign makes in milliseconds, how far the tune turns before it, in quarters
  of a semitone, and whether it ends the phrase;
- the melody: `note` the MIDI note, `opening` and `closing` how the pitch drifts over a phrase, `stress`
  how far a stressed vowel rises. `limit` is the steps one message to the instrument may carry.

Numbers are said digit by digit. Another language, spoken with this block, is read as if it were English.
To correct a word, add a `word:` line.

The `word:` lines come from the CMU Pronouncing Dictionary, Copyright (C) 1993-2015 Carnegie Mellon
University, all rights reserved. Redistribution and use, with or without modification, are permitted
provided that this notice, this condition and the following disclaimer are kept: THIS SOFTWARE IS
PROVIDED BY CARNEGIE MELLON UNIVERSITY "AS IS" AND ANY EXPRESSED OR IMPLIED WARRANTIES, INCLUDING, BUT
NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL CARNEGIE MELLON UNIVERSITY NOR ITS EMPLOYEES BE LIABLE FOR ANY DIRECT,
INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF
ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

```ttdb-speech
note: 45
opening: 5
closing: -5
stress: 6
short: 0.6
last: 1.35
limit: 336

mark: . | 330 | -14 | ends
mark: ! | 330 | -16 | ends
mark: ? | 330 | 16 | ends
mark: … | 450 | -6 | ends
mark: ,;:—()“”" | 160 | 3

sound: M | 0
sound: N | 1
sound: NG | 2
sound: W | 3
sound: Y | 4
sound: H | 5
sound: F | 6
sound: S | 7
sound: SH | 8
sound: V | 9
sound: Z | 10
sound: B | 11
sound: D | 12
sound: G | 13
sound: QUIET | 14
sound: T | 15
sound: EE | 16
sound: IH | 17
sound: EH | 18
sound: AE | 19
sound: AH | 20
sound: OH | 21
sound: OO | 22
sound: R | 23
sound: L | 24
sound: UH | 25
sound: AO | 26
sound: RR | 27
sound: UU | 28
sound: PP | 29
sound: KK | 30
sound: TH | 31
sound: DH | 32
sound: ZH | 33

phone: AA | AH 60 ; AH 100* | vowel
phone: AE | AE 60 ; AE 110* | vowel
phone: AH | UH 60 ; UH 75* | vowel
phone: AX | UH 45 ; UH 25* | vowel | weak
phone: AO | AO 60 ; AO 110* | vowel
phone: AW | AH 60 ; AH 60* ; UU 95* | vowel
phone: AY | AH 60 ; AH 70* ; IH 95* | vowel
phone: EH | EH 55 ; EH 80* | vowel
phone: ER | RR 70 ; RR 90* | vowel
phone: EY | EH 55 ; EH 45* ; EE 95* | vowel
phone: IX | IH 45 ; IH 30* | vowel | weak
phone: IH | IH 55 ; IH 60* | vowel
phone: IY | EE 60 ; EE 95* | vowel
phone: OW | OH 60 ; OH 70* ; UU 80* | vowel
phone: OY | AO 60 ; AO 60* ; IH 95* | vowel
phone: UH | UU 55 ; UU 70* | vowel
phone: UW | OO 60 ; OO 95* | vowel
phone: W | W 45 ; W 10
phone: Y | Y 40
phone: R | R 50
phone: L | L 45 ; L 20
phone: M | M 30 ; M 45
phone: N | N 30 ; N 40
phone: NG | NG 35 ; NG 45
phone: F | F 30 ; F 55
phone: S | S 25 ; S 70
phone: SH | SH 25 ; SH 65
phone: TH | TH 25 ; TH 55
phone: V | V 25 ; V 30
phone: Z | Z 25 ; Z 45
phone: DH | DH 25 ; DH 25
phone: ZH | ZH 25 ; ZH 45
phone: HH | H 25 ; H 40
phone: B | B 25 ; B 35
phone: D | D 25 ; D 25
phone: G | G 25 ; G 30
phone: P | QUIET 12 ; QUIET 48 ; PP 8 ; H 18
phone: T | QUIET 12 ; QUIET 43 ; T 7 ; H 14
phone: K | QUIET 12 ; QUIET 45 ; KK 10 ; H 16
phone: CH | QUIET 12 ; QUIET 38 ; T 7 ; SH 10 ; SH 45
phone: JH | D 20 ; D 25 ; ZH 10 ; ZH 40

class: # | a e i o u y
class: . | b d v g j l m n r w z
class: + | e i y
class: & | s c g z x j ch sh
class: @ | t s r d l z n j th ch sh
class: % | er e es ed ely ing

rule: qu[a]l | AA
rule: _[a]cc | AX
rule: _[a]pp | AX
rule: _[a]tt | AX
rule: _[a]ss | AX
rule: _[a]nn | AX
rule: _[a]mo | AX
rule: _[a]meri | AX
rule: _[add]i | AX D
rule: _[a]ll#w | AX
rule: _[a]cr | AX
rule: _[a]gree | AX
rule: _[a]n#th | AX
rule: [all]% | AO L
rule: [all]_ | AO L
rule: [alls]_ | AO L Z
rule: [al]l# | AE L
rule: [al]t | AO L
rule: [al]s | AO L
rule: [al]w | AO L
rule: [al]d | AO L
rule: [al]f | AE
rule: [al]ve | AE
rule: [a]tional | AE
rule: #:^[ar]_ | ER
rule: #:^[ars]_ | ER Z
rule: #:^[a]_ | AX
rule: _[a]_ | AX
rule: _[are]_ | AA R
rule: _[a]b# | AX
rule: _[ar]o | AX R
rule: [ar]# | EH R
rule: [a]wa | AX
rule: [aw] | AO
rule: _:[any] | EH N IY
rule: [a]^+# | EY
rule: _[al]# | AX L
rule: [again] | AX G EH N
rule: #:[age]_ | IH JH
rule: #:[ages]_ | IH JH AX Z
rule: [a]^+:# | AE
rule: _:[a]^+_ | EY
rule: [a]^% | EY
rule: [arr] | AX R
rule: [ar]_ | AA R
rule: #:[ard]_ | AX R D
rule: [ar] | AA R
rule: [air] | EH R
rule: [ai] | EY
rule: [ay] | EY
rule: [au] | AO
rule: #:[al]_ | AX L
rule: [alk] | AO K
rule: [alm] | AA M
rule: _:[able] | EY B AX L
rule: [able] | AX B AX L
rule: [ang]+ | EY N JH
rule: [a]ste_ | EY
rule: w[a]s | AA
rule: w[a]t | AO
rule: w[a]n | AA
rule: #:[a]_ | AX
rule: #:[an]_ | AX N
rule: #:[ant] | AX N T
rule: #:[ance] | AX N S
rule: [a] | AE
rule: _[be]tw | B IX
rule: _[be]gin | B IX
rule: _[be]^# | B IX
rule: [being] | B IY IH NG
rule: _[both]_ | B OW TH
rule: _[bus]# | B IH Z
rule: m[b]_ | -
rule: [bt]_ | T
rule: [buil] | B IH L
rule: [bb] | B
rule: [b] | B
rule: _[con]^ | K AX N
rule: _[comp]l | K AX M P
rule: _[comp]u | K AX M P
rule: _[comp]ar | K AX M P
rule: _[comm]# | K AX M
rule: _[coll]ec | K AX L
rule: r[ch]i | K
rule: _[ch]^ | K
rule: ^e[ch] | K
rule: [cht] | T
rule: [ch] | CH
rule: _s[ci]# | AY
rule: [ci]a | SH
rule: [ci]o | SH
rule: [ci]en | SH
rule: s[c]+ | -
rule: [cc]+ | K S
rule: [cc] | K
rule: [c]+ | S
rule: [ck] | K
rule: [com]% | K AH M
rule: [c] | K
rule: #:[ded]_ | D IH D
rule: .e[d]_ | D
rule: #:^e[d]_ | T
rule: _[de]^# | D IX
rule: _[do]_ | D UW
rule: _[does] | D AH Z
rule: _[doing] | D UW IH NG
rule: _[dow] | D AW
rule: [dge] | JH
rule: [dg] | JH
rule: [du]a | JH UW
rule: [dd] | D
rule: [d] | D
rule: _[every] | EH V R IY
rule: _[ever] | EH V ER
rule: b[eau]t | Y UW
rule: _[even]_ | IY V AX N
rule: _[even]ing | IY V N
rule: [ealth] | EH L TH
rule: [easure] | EH ZH ER
rule: [eav]y | EH V
rule: h[ear]t | AA R
rule: s[ear]ch | ER
rule: l[ear] | ER
rule: [err]# | EH R
rule: #:^[em]_ | AX M
rule: #:^[ems]_ | AX M Z
rule: _[e]x^ | IX
rule: _[e]ff | IX
rule: _[e]l# | IX
rule: _[e]v# | IX
rule: _[e]n^# | EH
rule: k[ey] | IY
rule: #:^[er]e | ER
rule: #:[e]_ | -
rule: _:[e]_ | IY
rule: #[ed]_ | D
rule: t[ed]_ | IH D
rule: d[ed]_ | IH D
rule: #:[e]d_ | -
rule: [ev]er | EH V
rule: [eri]# | IH R IY
rule: [eri] | EH R IH
rule: #:[er]# | ER
rule: [ere]_ | IH R
rule: [er]# | EH R
rule: [er] | ER
rule: #:[e]w | -
rule: @[ew] | UW
rule: [ew] | Y UW
rule: _[e]xa | IX
rule: [e]o | IY
rule: #:&[es]_ | IH Z
rule: #:[e]s_ | -
rule: #:[ely]_ | L IY
rule: [eful] | F UH L
rule: [ee] | IY
rule: [earn] | ER N
rule: _[ear]^ | ER
rule: [earl] | ER L
rule: [eard] | ER D
rule: [ead] | EH D
rule: [eath]_ | EH TH
rule: [eather] | EH DH ER
rule: #:[ea]_ | IY AX
rule: [ea]su | EH
rule: [ear] | IH R
rule: [ea] | IY
rule: [eigh] | EY
rule: [ei] | IY
rule: _[eye] | AY
rule: #:[ey]_ | IY
rule: [ey] | EY
rule: [eu] | Y UW
rule: #:[en]_ | AX N
rule: #:[ens]_ | AX N Z
rule: #:[ent]_ | AX N T
rule: #:[ence] | AX N S
rule: #:[el]_ | AX L
rule: _:[e]^e_ | IY
rule: #:[et]_ | IH T
rule: #:[ess]_ | AX S
rule: [e] | EH
rule: [ful]_ | F AX L
rule: [ff] | F
rule: [f] | F
rule: _[g]et | G
rule: _[gi]v | G IH
rule: [gir] | G ER
rule: _[gen] | JH EH N
rule: [give] | G IH V
rule: _[g]i^ | G
rule: [ge]t | G EH
rule: su[gges] | G JH EH S
rule: [gg] | G
rule: _b#[g] | G
rule: n[g]e_ | JH
rule: _:#n[g]er | G
rule: [g]+ | JH
rule: [great] | G R EY T
rule: #[gh] | -
rule: [gh] | G
rule: _[gn] | N
rule: [gn]_ | N
rule: [gue]_ | G
rule: [gu]+ | G
rule: [g] | G
rule: _[hav] | HH AE V
rule: _[here] | HH IH R
rule: _[hour] | AW ER
rule: [how] | HH AW
rule: _[hon]e | AA N
rule: [h]# | HH
rule: [h] | -
rule: fr[ie]nd | EH
rule: _:l[i]v# | IH
rule: _:[i]^e_ | AY
rule: [ious] | IY AX S
rule: [ial]_ | IY AX L
rule: _[i]_ | AY
rule: _[i]' | AY
rule: _[in] | IH N
rule: [in]d_ | AY N
rule: [in]ds_ | AY N
rule: [i]ld_ | AY
rule: #:r[ied] | IY D
rule: #:[ied]_ | IY D
rule: _:[ied]_ | AY D
rule: #:[ies]_ | IY Z
rule: _:[ies]_ | AY Z
rule: [ien]ce | AY AX N
rule: [ien] | IY AX N
rule: [ie]t | AY AX
rule: _:[ie]_ | AY
rule: [ie] | IY
rule: [i]ble_ | AX
rule: [igh] | AY
rule: [ign]_ | AY N
rule: [ign]^ | AY N
rule: [igu] | IH G Y UW
rule: #:[ity]_ | AX T IY
rule: #:[ities]_ | AX T IY Z
rule: #:[ive]_ | IH V
rule: #:[ine]_ | IY N
rule: #:[ice]_ | IH S
rule: #:[ite]_ | AX T
rule: [ique] | IY K
rule: [ir]# | AY R
rule: #:[ism]_ | IH Z AX M
rule: [iz]% | AY Z
rule: [is]% | AY Z
rule: _:[i]^es_ | AY
rule: _:[i]^ed_ | AY
rule: _:[i]^ing_ | AY
rule: _:[i]^er_ | AY
rule: [ir] | ER
rule: [i]a | IY
rule: #:[i]o | IY
rule: _:[i]o | AY
rule: _:[i]_ | AY
rule: #:[i]_ | IY
rule: [i]^% | AY
rule: [i] | IH
rule: [j] | JH
rule: _[k]n | -
rule: [kk] | K
rule: [k] | K
rule: [lo]c# | L OW
rule: l[l] | -
rule: #:^[le]_ | AX L
rule: #:^[les]_ | AX L Z
rule: #:^[l]ed_ | AX L
rule: #:^[l]ing_ | L
rule: [lead] | L IY D
rule: [l] | L
rule: [ment] | M AX N T
rule: [mov] | M UW V
rule: [mm] | M
rule: [m] | M
rule: [n]c^ | NG
rule: [n]q | NG
rule: e[ng]+ | N JH
rule: [ng]r | NG G
rule: [ng]l | NG G
rule: [ng]# | NG G
rule: [ng] | NG
rule: [nk] | NG K
rule: [nx] | NG K S
rule: _[now]_ | N AW
rule: [nn] | N
rule: m[n]_ | -
rule: [n] | N
rule: [oar] | AO R
rule: f[oo]d_ | UW
rule: #^[or]ds_ | ER
rule: _t[o]d | AX
rule: _t[o]g | AX
rule: _t[o]m | AX
rule: st[or]y | AO R
rule: #^[or]y_ | ER
rule: _int[o]_ | UW
rule: _[off] | AO F
rule: [o]ff | AO
rule: [or]ies_ | ER
rule: c[o]st | AO
rule: l[o]st | AO
rule: fr[o]st | AO
rule: [o]st_ | OW
rule: [o]st% | OW
rule: [o]sts_ | OW
rule: _[ow]n | OW
rule: kn[ow] | OW
rule: sh[ow] | OW
rule: gr[ow] | OW
rule: thr[ow] | OW
rule: bl[ow] | OW
rule: sl[ow] | OW
rule: sn[ow] | OW
rule: fl[ow]_ | OW
rule: l[ow]_ | OW
rule: b[ow]l | OW
rule: n[ow]_ | AW
rule: h[ow] | AW
rule: c[ow] | AW
rule: w[ow] | AW
rule: #:^[ow]_ | OW
rule: #^[ow] | OW
rule: r[ow]_ | OW
rule: m[o]n^ | AH
rule: m[o]ney | AH
rule: m[o]th | AH
rule: fr[o]nt | AH
rule: n[o]th | AH
rule: d[o]ne | AH
rule: n[o]ne | AH
rule: s[o]n_ | AH
rule: w[o]n_ | AH
rule: l[o]v | AH
rule: ab[o]ve | AH
rule: c[o]ver | AH
rule: c[o]lor | AH
rule: pr[o]ve | UW
rule: _pr[o]v | AX
rule: c[ou]ntr | AH
rule: c[ou]nt | AW
rule: y[ou]ng | AH
rule: sh[oe] | UW
rule: [t]t | -
rule: cen[tre] | T ER
rule: _[to]_ | T UW
rule: [o]_ | OW
rule: [o]s_ | OW
rule: [o]^ic | AA
rule: _:[o]^y_ | AA
rule: _:[o]^ies_ | AA
rule: _b[o]d | AA
rule: _m[o]d | AA
rule: _pr[o]d | AA
rule: _pr[o]j | AA
rule: _pr[o]b | AA
rule: _pr[o]p | AA
rule: _pr[o]m | AA
rule: _pr[o]c | AA
rule: _pr[o]t | AX
rule: _pr[o]f | AX
rule: _p[o]p | AA
rule: _p[o]li | AA
rule: _v[o]l | AA
rule: _h[o]l | AA
rule: _h[o]n | AA
rule: #^[o]d_ | AX
rule: #^[o]ds_ | AX
rule: #^[o]nd_ | AX
rule: #^[o]m_ | AX
rule: [of]_ | AH V
rule: #:[orough] | ER OW
rule: #:[or]_ | ER
rule: #:[ors]_ | ER Z
rule: [oor] | AO R
rule: [or]# | AO R
rule: w[or]^ | ER
rule: [or] | AO R
rule: _[one] | W AH N
rule: #:[ow]_ | OW
rule: [ow]el | AW
rule: [ow]er | AW
rule: [ow]s_ | OW
rule: [ow] | AW
rule: _[over] | OW V ER
rule: [ought] | AO T
rule: [ough] | AH F
rule: _[ou] | AW
rule: h[ou]s# | AW
rule: #:[ous] | AX S
rule: _:[ous] | AW S
rule: [our]^ | AO R
rule: _f[our] | AO R
rule: [our] | AW ER
rule: [ould] | UH D
rule: ^[ou]^l | AH
rule: [oup] | UW P
rule: [ou] | AW
rule: [oy] | OY
rule: [oing] | OW IH NG
rule: [oi] | OY
rule: [ook] | UH K
rule: [ood]_ | UH D
rule: f[oo]d | UW
rule: [oo] | UW
rule: [o]e_ | OW
rule: [oes]_ | OW Z
rule: [oa] | OW
rule: _[only] | OW N L IY
rule: _[once] | W AH N S
rule: [on]'t | OW N
rule: c[o]n | AA
rule: [o]ng | AO
rule: _:^[o]n_ | AH
rule: i[on] | AX N
rule: #:[on]_ | AX N
rule: #^[on] | AX N
rule: [other] | AH DH ER
rule: [oss]_ | AO S
rule: #:^[om] | AX M
rule: [o]ld | OW
rule: [ol]k | OW
rule: [o]ll_ | OW
rule: [o]^% | OW
rule: [o]^en | OW
rule: [o]^i# | OW
rule: _:[o]^# | OW
rule: [o] | AA
rule: [ph] | F
rule: [peop] | P IY P
rule: [pow] | P AW
rule: [put]_ | P UH T
rule: _[ps] | S
rule: [pp] | P
rule: [p] | P
rule: [quar] | K W AO R
rule: [que]_ | K
rule: [qu] | K W
rule: [q] | K
rule: _[re]^# | R IX
rule: [rr] | R
rule: [rh] | R
rule: [r] | R
rule: [ssion] | SH AX N
rule: [ss]% | S
rule: o[s]_ | Z
rule: [s]c+ | S
rule: a[s]e_ | S
rule: n[s]e | S
rule: r[s]e | S
rule: l[s]e | S
rule: [sh] | SH
rule: #[sion] | ZH AX N
rule: [some] | S AH M
rule: #[sur]# | ZH ER
rule: [sur]# | SH ER
rule: #[su]# | ZH UW
rule: #[ssu]# | SH UW
rule: ^[sion] | SH AX N
rule: #[sed]_ | Z D
rule: #[s]# | Z
rule: [said] | S EH D
rule: [ss] | S
rule: .[s]_ | Z
rule: #:.e[s]_ | Z
rule: #:^#[s]_ | S
rule: u[s]_ | S
rule: _:#[s]_ | Z
rule: _[sch] | S K
rule: #[sm] | Z M
rule: #[sn]' | Z AX N
rule: [stle] | S AX L
rule: [st]en_ | S
rule: [s] | S
rule: _[the]_ | DH AX
rule: [that]_ | DH AE T
rule: _[this]_ | DH IH S
rule: _[they] | DH EY
rule: _[there] | DH EH R
rule: [ther] | DH ER
rule: [their] | DH EH R
rule: _[than]_ | DH AE N
rule: _[them]_ | DH EH M
rule: _[these]_ | DH IY Z
rule: _[then] | DH EH N
rule: [through] | TH R UW
rule: _[those] | DH OW Z
rule: [though]_ | DH OW
rule: _[thus] | DH AH S
rule: [the]_ | DH
rule: [thing] | TH IH NG
rule: [th] | TH
rule: #:[ted]_ | T IH D
rule: s[ti]#n | CH
rule: [ti]o | SH
rule: [ti]a | SH
rule: [tien] | SH AX N
rule: [tur]# | CH ER
rule: [tu]a | CH UW
rule: _[two] | T UW
rule: [tch] | CH
rule: [t] | T
rule: [u]^y_ | AH
rule: [u]^ie | AH
rule: [urr] | ER
rule: [u]n^ | AH
rule: _[us]_ | AH S
rule: _[up] | AH P
rule: _m[u]ch | AH
rule: s[u]pp | AX
rule: _[un]i | Y UW N
rule: _[un] | AH N
rule: @[ur]# | UH R
rule: [ur]# | Y UH R
rule: [ur] | ER
rule: [u]^_ | AH
rule: [u]^^ | AH
rule: [uy] | AY
rule: _g[u]# | -
rule: g[u]% | -
rule: g[u]# | W
rule: @[ue]_ | UW
rule: [ue]_ | Y UW
rule: @[ui] | UW
rule: #n[u] | Y UW
rule: @[u] | UW
rule: [u] | Y UW
rule: [view] | V Y UW
rule: [vv] | V
rule: [v] | V
rule: [ware] | W EH R
rule: _[were] | W ER
rule: [wa]s | W AA
rule: [wa]t | W AO
rule: [where] | W EH R
rule: [what] | W AH T
rule: [whol] | HH OW L
rule: [who] | HH UW
rule: [wh] | W
rule: [war] | W AO R
rule: [wor]^ | W ER
rule: [wr] | R
rule: [w] | W
rule: _[x] | Z
rule: _e[x]# | G Z
rule: [x]c+ | K
rule: [x] | K S
rule: _:[y]^e | AY
rule: #:^[y]^ | IH
rule: [young] | Y AH NG
rule: _[you] | Y UW
rule: _[yes] | Y EH S
rule: _[y] | Y
rule: #:^[y]_ | IY
rule: #:^[y]i | IY
rule: _:[y]_ | AY
rule: _:[y]# | AY
rule: _:[y]^+:# | IH
rule: _:[y]^# | AY
rule: [y] | IH
rule: [zz] | Z
rule: [z] | Z
rule: &e['s]_ | IH Z
rule: &['s]_ | IH Z
rule: t['s]_ | S
rule: k['s]_ | S
rule: ['s]_ | Z
rule: ['] | -

tail: 's | Z | S Z SH ZH CH JH T P K F TH
tail: 's | S | S Z SH ZH CH JH
tail: s | Z | S Z SH ZH CH JH T P K F TH
tail: s | S | S Z SH ZH CH JH
tail: ing | IH NG

letter: a | EY
letter: b | B IY
letter: c | S IY
letter: d | D IY
letter: e | IY
letter: f | EH F
letter: g | JH IY
letter: h | EY CH
letter: i | AY
letter: j | JH EY
letter: k | K EY
letter: l | EH L
letter: m | EH M
letter: n | EH N
letter: o | OW
letter: p | P IY
letter: q | K Y UW
letter: r | AA R
letter: s | EH S
letter: t | T IY
letter: u | Y UW
letter: v | V IY
letter: w | D AH1 B AX L Y UW
letter: x | EH K S
letter: y | W AY
letter: z | Z IY

weak: a an the of to and or but in on at by for from with as is am are was were be been it its
weak: i he she they we you me him her them us my your his their our that this than if so do does did
weak: have has had can could would should will shall may might must not

word: % | P ER S EH1 N T
word: & | AE N D
word: + | P L AH1 S
word: 0 | Z IH1 R OW
word: 1 | W AH1 N
word: 2 | T UW1
word: 3 | TH R IY1
word: 4 | F AO1 R
word: 5 | F AY1 V
word: 6 | S IH1 K S
word: 7 | S EH1 V AX N
word: 8 | EY1 T
word: 9 | N AY1 N
word: = | IY1 K W AX L Z
word: a | AX
word: aba | EY B IY EY1
word: academic | AE K AX D EH1 M IH K
word: access | AE1 K S EH S
word: accessories | AE K S EH1 S ER IY Z
word: accommodation | AX K AA M AX D EY1 SH AX N
word: actually | AE1 K CH UW AX L IY
word: actuator | AE1 K T Y UW EY T ER
word: address | AE1 D R EH S
word: admit | AX D M IH1 T
word: ado | AX D UW1
word: advance | AX D V AE1 N S
word: advanced | AX D V AE1 N S T
word: advice | AE D V AY1 S
word: affirm | AX F ER1 M
word: afraid | AX F R EY1 D
word: agency | EY1 JH AX N S IY
word: agent | EY1 JH AX N T
word: ago | AX G OW1
word: ah | AA1
word: alive | AX L AY1 V
word: allow | AX L AW1
word: allows | AX L AW1 Z
word: ally | AE1 L AY
word: almost | AO1 L M OW S T
word: already | AO L R EH1 D IY
word: alternative | AO L T ER1 N AX T IH V
word: always | AO1 L W EY Z
word: amar | AX M AA1 R
word: amazon | AE1 M AX Z AA N
word: amen | EY M EH1 N
word: amend | AX M EH1 N D
word: amendment | AX M EH1 N D M AX N T
word: amendments | AX M EH1 N D M AX N T S
word: amends | AX M EH1 N D Z
word: amos | EY1 M AX S
word: analysis | AX N AE1 L AX S AX S
word: animals | AE1 N AX M AX L Z
word: annual | AE1 N Y UW AX L
word: anomaly | AX N AA1 M AX L IY
word: answer | AE1 N S ER
word: answered | AE1 N S ER D
word: answers | AE1 N S ER Z
word: antes | AE1 N T IY Z
word: anybody | EH1 N IY B AX D IY
word: anyone | EH1 N IY W AH N
word: anything | EH1 N IY TH IH NG
word: apple | AE1 P AX L
word: apples | AE1 P AX L Z
word: application | AE P L AX K EY1 SH AX N
word: applications | AE P L AX K EY1 SH AX N Z
word: apply | AX P L AY1
word: appropriate | AX P R OW1 P R IY AX T
word: april | EY1 P R AX L
word: archive | AA1 R K AY V
word: areas | EH1 R IY AX Z
word: aron | EH1 R AX N
word: arrive | ER AY1 V
word: asia | EY1 ZH AX
word: asian | EY1 ZH AX N
word: associated | AX S OW1 S IY EY T IH D
word: association | AX S OW S IY EY1 SH AX N
word: assure | AX SH UH1 R
word: australia | AO S T R EY1 L Y AX
word: authority | AX TH AO1 R AX T IY
word: aux | OW1
word: availability | AX V EY L AX B IH1 L AX T IY
word: available | AX V EY1 L AX B AX L
word: avoid | AX V OY1 D
word: banana | B AX N AE1 N AX
word: based | B EY1 S T
word: basic | B EY1 S IH K
word: basis | B EY1 S AX S
word: bear | B EH1 R
word: bears | B EH1 R Z
word: beber | B IY1 B ER
word: been | B IH1 N
word: began | B IH G AE1 N
word: benefits | B EH1 N AX F IH T S
word: beside | B IH S AY1 D
word: beyond | B IH AA1 N D
word: bien | B IY1 N
word: blah | B L AA1
word: blueprint | B L UW1 P R IH N T
word: bough | B AW1
word: break | B R EY1 K
word: breakfast | B R EH1 K F AX S T
word: browse | B R AW1 Z
word: browser | B R AW1 Z ER
word: budget | B AH1 JH IH T
word: bueno | B W EY1 N OW
word: business | B IH1 Z N AX S
word: butterfly | B AH1 T ER F L AY
word: cada | K AA1 D AX
word: calendar | K AE1 L AX N D ER
word: california | K AE L AX F AO1 R N Y AX
word: cameras | K AE1 M ER AX Z
word: canada | K AE1 N AX D AX
word: canadian | K AX N EY1 D IY AX N
word: capitals | K AE1 P AX T AX L Z
word: career | K ER IH1 R
word: carolina | K EH R AX L AY1 N AX
word: carries | K AE1 R IY Z
word: carry | K AE1 R IY
word: casa | K AA1 S AX
word: cases | K EY1 S AX Z
word: casino | K AX S IY1 N OW
word: catalog | K AE1 T AX L AO G
word: categories | K AE1 T AX G AO R IY Z
word: category | K AE1 T AX G AO R IY
word: certain | S ER1 T AX N
word: certainly | S ER1 T AX N L IY
word: chaos | K EY1 AA S
word: ches | CH EH1 S
word: chicago | SH AX K AA1 G OW
word: china | CH AY1 N AX
word: chinese | CH AY N IY1 Z
word: chocolate | CH AO1 K L AX T
word: christmas | K R IH1 S M AX S
word: cinco | S IH1 NG K OW
word: client | K L AY1 AX N T
word: climb | K L AY1 M
word: closest | K L OW1 S AX S T
word: clothing | K L OW1 DH IH NG
word: cnet | S IY1 N EH T
word: college | K AA1 L IH JH
word: comment | K AA1 M EH N T
word: comments | K AA1 M EH N T S
word: common | K AA1 M AX N
word: companies | K AH1 M P AX N IY Z
word: company | K AH1 M P AX N IY
word: complete | K AX M P L IY1 T
word: completed | K AX M P L IY1 T AX D
word: components | K AX M P OW1 N AX N T S
word: conference | K AA1 N F ER AX N S
word: connect | K AX N EH1 K T
word: connection | K AX N EH1 K SH AX N
word: consider | K AX N S IH1 D ER
word: contact | K AA1 N T AE K T
word: content | K AA1 N T EH N T
word: contra | K AA1 N T R AX
word: contradiction | K AA N T R AX D IH1 K SH AX N
word: control | K AX N T R OW1 L
word: copyright | K AA1 P IY R AY T
word: corporate | K AO1 R P ER AX T
word: corporation | K AO R P ER EY1 SH AX N
word: corrected | K ER EH1 K T AX D
word: correction | K ER EH1 K SH AX N
word: corrects | K ER EH1 K T S
word: cosa | K OW1 S AA
word: cough | K AA1 F
word: cousin | K AH1 Z AX N
word: create | K R IY EY1 T
word: created | K R IY EY1 T AX D
word: crisis | K R AY1 S AX S
word: currently | K ER1 AX N T L IY
word: database | D EY1 T AX B EY S
word: david | D EY1 V IH D
word: debo | D IY1 B OW
word: declare | D IH K L EH1 R
word: define | D IH F AY1 N
word: degree | D IH G R IY1
word: demo | D EH1 M OW
word: deny | D IH N AY1
word: des | D EH1 S
word: describe | D IH S K R AY1 B
word: description | D IH S K R IH1 P SH AX N
word: designed | D IH Z AY1 N D
word: develop | D IH V EH1 L AX P
word: developed | D IH V EH1 L AX P T
word: development | D IH V EH1 L AX P M AX N T
word: device | D IH V AY1 S
word: devil | D EH1 V AX L
word: diez | D AY1 AX Z
word: directly | D ER EH1 K T L IY
word: directory | D ER EH1 K T ER IY
word: disagree | D IH S AX G R IY1
word: disagreement | D IH S AX G R IY1 M AX N T
word: disagrees | D IH S AX G R IY1 Z
word: disease | D IH Z IY1 Z
word: document | D AA1 K Y AX M EH N T
word: documents | D AA1 K Y AX M AX N T S
word: dos | D AO1 S
word: doubts | D AW1 T S
word: dr | D AA1 K T ER
word: durante | D UH R AA1 N T IY
word: earlier | ER1 L IY ER
word: economic | EH K AX N AA1 M IH K
word: edition | AX D IH1 SH AX N
word: education | EH JH AX K EY1 SH AX N
word: educational | EH JH AX K EY1 SH AX N AX L
word: elephant | EH1 L AX F AX N T
word: email | IY M EY1 L
word: employees | EH M P L OY1 IY Z
word: engine | EH1 N JH AX N
word: england | IH1 NG G L AX N D
word: english | IH1 NG G L IH SH
word: enough | IH N AH1 F
word: entire | IH N T AY1 ER
word: entre | AA1 N T R EY
word: environment | IH N V AY1 R AX N M AX N T
word: environmental | IH N V AY R AX N M EH1 N T AX L
word: episode | EH1 P AX S OW D
word: episodes | EH1 P AX S OW D Z
word: equals | IY1 K W AX L Z
word: equipment | IH K W IH1 P M AX N T
word: es | EH1 S
word: especially | AX S P EH1 SH L IY
word: estate | IH S T EY1 T
word: este | EH1 S T EY
word: europe | Y UH1 R AX P
word: european | Y UH R AX P IY1 AX N
word: event | IH V EH1 N T
word: everyone | EH1 V R IY W AH N
word: evidence | EH1 V AX D AX N S
word: excellent | EH1 K S AX L AX N T
word: exclusive | IH K S K L UW1 S IH V
word: executive | IH G Z EH1 K Y AX T IH V
word: exist | IH G Z IH1 S T
word: existing | IH G Z IH1 S T IH NG
word: express | IH K S P R EH1 S
word: extra | EH1 K S T R AX
word: facilities | F AX S IH1 L AX T IY Z
word: fallen | F AA1 L AX N
word: father | F AA1 DH ER
word: favorite | F EY1 V ER IH T
word: female | F IY1 M EY L
word: figure | F IH1 G Y ER
word: final | F AY1 N AX L
word: finance | F AX N AE1 N S
word: firefox | F AY1 ER F AO K S
word: fixed | F IH1 K S T
word: flown | F L OW1 N
word: following | F AA1 L OW IH NG
word: foot | F UH1 T
word: football | F UH1 T B AO L
word: foreign | F AO1 R AX N
word: forest | F AO1 R AX S T
word: forward | F AO1 R W ER D
word: frase | F R EY1 Z
word: french | F R EH1 N CH
word: friday | F R AY1 D IY
word: from | F R AH1 M
word: gas | G AE1 S
word: geese | G IY1 S
word: george | JH AO1 R JH
word: germany | JH ER1 M AX N IY
word: gina | JH IY1 N AX
word: gone | G AO1 N
word: goose | G UW1 S
word: government | G AH1 V ER M AX N T
word: gracias | G R AA1 S IY AX Z
word: grandfather | G R AE1 N D F AA DH ER
word: grimoire | G R IH M W AA1 R
word: grimoires | G R IH M W AA1 R Z
word: guard | G AA1 R D
word: guardado | G AA R D AA1 D OW
word: guess | G EH1 S
word: ha | HH AA1
word: heaven | HH EH1 V AX N
word: history | HH IH1 S T ER IY
word: hmm | HH AX M
word: hola | HH OW1 L AX
word: hold | HH OW1 L D
word: holds | HH OW1 L D Z
word: homepage | HH OW1 M P EY JH
word: honey | HH AH1 N IY
word: hotel | HH OW T EH1 L
word: house | HH AW1 S
word: humans | HH Y UW1 M AX N Z
word: hunch | HH AH1 N CH
word: hundred | HH AH1 N D R AX D
word: i | AY
word: idea | AY D IY1 AX
word: ideas | AY D IY1 AX Z
word: ido | IY1 D OW
word: imagine | IH M AE1 JH AX N
word: imply | IH M P L AY1
word: inc | IH1 NG K
word: independent | IH N D IH P EH1 N D AX N T
word: individual | IH N D AX V IH1 JH AX W AX L
word: inferred | IH N F ER1 D
word: ing | IH1 NG
word: inn | IH1 N
word: interest | IH1 N T R AX S T
word: internet | IH1 N T ER N EH T
word: introduction | IH N T R AX D AH1 K SH AX N
word: iraq | IH R AA1 K
word: ireland | AY1 ER L AX N D
word: iron | AY1 ER N
word: island | AY1 L AX N D
word: islands | AY1 L AX N D Z
word: issues | IH1 SH UW Z
word: it's | IH1 T S
word: italy | IH1 T AX L IY
word: item | AY1 T AX M
word: items | AY1 T AX M Z
word: japan | JH AX P AE1 N
word: java | JH AA1 V AX
word: jewelry | JH UW1 AX L R IY
word: journal | JH ER1 N AX L
word: july | JH UW L AY1
word: knowledge | N AA1 L AX JH
word: la | L AA1
word: label | L EY1 B AX L
word: las | L AA1 S
word: latest | L EY1 T AX S T
word: laugh | L AE1 F
word: le | L AX
word: legal | L IY1 G AX L
word: les | L EH1 S
word: lesbian | L EH1 Z B IY AX N
word: let's | L EH1 T S
word: levels | L EH1 V AX L Z
word: library | L AY1 B R EH R IY
word: license | L AY1 S AX N S
word: limited | L IH1 M AX T AX D
word: llama | L AA1 M AX
word: login | L AO1 G IH N
word: lon | L AA1 N
word: london | L AH1 N D AX N
word: los | L OW1 S
word: lose | L UW1 Z
word: lower | L OW1 ER
word: lunch | L AH1 N CH
word: lyrics | L IH1 R IH K S
word: machine | M AX SH IY1 N
word: magazine | M AE1 G AX Z IY N
word: major | M EY1 JH ER
word: malformed | M AE L F AO1 R M D
word: mama | M AA1 M AX
word: mammals | M AE1 M AX L Z
word: management | M AE1 N AX JH M AX N T
word: manager | M AE1 N AX JH ER
word: manufacturer | M AE N Y AX F AE1 K CH ER ER
word: marketing | M AA1 R K AX T IH NG
word: material | M AX T IH1 R IY AX L
word: materials | M AX T IH1 R IY AX L Z
word: mathematics | M AE TH AX M AE1 T IH K S
word: mature | M AX CH UH1 R
word: maybe | M EY1 B IY
word: meant | M EH1 N T
word: media | M IY1 D IY AX
word: medicine | M EH1 D AX S AX N
word: mente | M EH1 N T
word: mention | M EH1 N SH AX N
word: mentioned | M EH1 N SH AX N D
word: mentions | M EH1 N SH AX N Z
word: menudo | M AX N Y UW1 D OW
word: meridian | M ER IH1 D IY AX N
word: mesa | M EY1 S AX
word: method | M EH1 TH AX D
word: methods | M EH1 TH AX D Z
word: mi | M IY1
word: michael | M AY1 K AX L
word: microsoft | M AY1 K R OW S AO1 F T
word: midi | M IY1 D IY
word: million | M IH1 L Y AX N
word: minutes | M IH1 N AX T S
word: mis | M IH1 S
word: mm | M M
word: mobile | M OW1 B AX L
word: modal | M OW1 D AX L
word: mode | M OW1 D
word: models | M AA1 D AX L Z
word: mon | M OW1 N
word: morphology | M AO R F AA1 L AX JH IY
word: mortgage | M AO1 R G AX JH
word: mountain | M AW1 N T AX N
word: mountains | M AW1 N T AX N Z
word: mr | M IH1 S T ER
word: mrs | M IH1 S IH Z
word: mucho | M UW1 CH OW
word: myself | M AY S EH1 L F
word: nada | N AA1 D AA
word: nature | N EY1 CH ER
word: necessary | N EH1 S AX S EH R IY
word: negation | N AX G EY1 SH AX N
word: nes | N EH1 S
word: newsletter | N UW1 Z L EH T ER
word: ni | N IY1
word: nineteen | N AY1 N T IY1 N
word: ninety | N AY1 N T IY
word: non | N AA1 N
word: notice | N OW1 T AX S
word: nowhere | N OW1 W EH R
word: nuevo | N W EY1 V OW
word: ocean | OW1 SH AX N
word: official | AX F IH1 SH AX L
word: oh | OW1
word: ok | OW1 K EY1
word: onion | AH1 N Y AX N
word: online | AO1 N L AY N
word: onto | AA1 N T UW
word: opened | OW1 P AX N D
word: operating | AA1 P ER EY T IH NG
word: operation | AA P ER EY1 SH AX N
word: operations | AA P ER EY1 SH AX N Z
word: opinion | AX P IH1 N Y AX N
word: opportunities | AA P ER T UW1 N AX T IY Z
word: opportunity | AA P ER T UW1 N AX T IY
word: opposes | AX P OW1 Z IH Z
word: opposite | AA1 P AX Z AX T
word: orange | AO1 R AX N JH
word: organization | AO R G AX N AX Z EY1 SH AX N
word: organizations | AO R G AX N AX Z EY1 SH AX N Z
word: original | ER IH1 JH AX N AX L
word: pacific | P AX S IH1 F IH K
word: page's | P EY1 JH IH Z
word: parents | P EH1 R AX N T S
word: part's | P AA1 R T S
word: particular | P ER T IH1 K Y AX L ER
word: paso | P AE1 S OW
word: percent | P ER S EH1 N T
word: period | P IH1 R IY AX D
word: pero | P ER1 OW
word: person's | P ER1 S AX N Z
word: personal | P ER1 S IH N AX L
word: persuade | P ER S W EY1 D
word: peter | P IY1 T ER
word: photography | F AX T AA1 G R AX F IY
word: physics | F IH1 Z IH K S
word: pigeon | P IH1 JH AX N
word: pintar | P IY N T AA1 R
word: please | P L IY1 Z
word: police | P AX L IY1 S
word: political | P AX L IH1 T AX K AX L
word: popular | P AA1 P Y AX L ER
word: population | P AA P Y AX L EY1 SH AX N
word: position | P AX Z IH1 SH AX N
word: positive | P AA1 Z AX T IH V
word: possession | P AX Z EH1 SH AX N
word: potato | P AX T EY1 T OW
word: potential | P AX T EH1 N SH AX L
word: prefer | P R AX F ER1
word: prefix | P R IY1 F IH K S
word: pretend | P R IY T EH1 N D
word: previous | P R IY1 V IY AX S
word: primary | P R AY1 M EH R IY
word: princess | P R IH1 N S EH S
word: privacy | P R AY1 V AX S IY
word: private | P R AY1 V AX T
word: probably | P R AA1 B AX B L IY
word: process | P R AA1 S EH S
word: produce | P R AX D UW1 S
word: production | P R AX D AH1 K SH AX N
word: profile | P R OW1 F AY L
word: program | P R OW1 G R AE M
word: programme | P R OW1 G R AE M
word: programs | P R OW1 G R AE M Z
word: promise | P R AA1 M AX S
word: proposed | P R AX P OW1 Z D
word: protein | P R OW1 T IY N
word: purchase | P ER1 CH AX S
word: purpose | P ER1 P AX S
word: qu | K UW1
word: quant | K W AE1 N T
word: que | K Y UW1
word: queries | K W IH1 R IY Z
word: qui | K IY1
word: quite | K W AY1 T
word: ratings | R EY1 T IH NG Z
word: reader | R IY1 D ER
word: readings | R IY1 D IH NG Z
word: reads | R IY1 D Z
word: recently | R IY1 S AX N T L IY
word: record | R AX K AO1 R D
word: records | R AX K AO1 R D Z
word: reference | R EH1 F ER AX N S
word: region | R IY1 JH AX N
word: regional | R IY1 JH AX N AX L
word: register | R EH1 JH IH S T ER
word: registered | R EH1 JH IH S T ER D
word: registration | R EH JH IH S T R EY1 SH AX N
word: regular | R EH1 G Y AX L ER
word: relative | R EH1 L AX T IH V
word: releases | R IH L IY1 S IH Z
word: rentals | R EH1 N T AX L Z
word: replaces | R IH P L EY1 S IH Z
word: reply | R IH P L AY1
word: requirements | R IH K W AY1 R M AX N T S
word: reread | R IY1 R IY1 D
word: res | R EY1 Z
word: research | R IY S ER1 CH
word: resolution | R EH Z AX L UW1 SH AX N
word: resource | R IY1 S AO R S
word: resources | R IY1 S AO R S IH Z
word: response | R IH S P AA1 N S
word: responses | R IH S P AA1 N S IH Z
word: responsibility | R IY S P AA N S AX B IH1 L AX T IY
word: responsible | R IY S P AA1 N S AX B AX L
word: restaurants | R EH1 S T ER AA N T S
word: river | R IH1 V ER
word: robert | R AA1 B ER T
word: rumour | R UW1 M ER
word: safety | S EY1 F T IY
word: salad | S AE1 L AX D
word: saturday | S AE1 T ER D IY
word: says | S EH1 Z
word: scenes | S IY1 N Z
word: schedule | S K EH1 JH UH L
word: se | S EY1
word: secret | S IY1 K R AX T
word: secure | S IH K Y UH1 R
word: security | S IH K Y UH1 R AX T IY
word: seis | S IY1 S
word: select | S AX L EH1 K T
word: selected | S AX L EH1 K T IH D
word: selection | S AX L EH1 K SH AX N
word: selects | S AX L EH1 K T S
word: semantic | S IH M AE1 N T IH K
word: senior | S IY1 N Y ER
word: sentences | S EH1 N T AX N S AX Z
word: series | S IH1 R IY Z
word: services | S ER1 V AX S AX Z
word: seventeen | S EH1 V AX N T IY1 N
word: seventy | S EH1 V AX N T IY
word: shall | SH AE1 L
word: shoulder | SH OW1 L D ER
word: si | S IY1
word: smooth | S M UW1 DH
word: society | S AX S AY1 AX T IY
word: solution | S AX L UW1 SH AX N
word: solutions | S AX L UW1 SH AX N Z
word: someone | S AH1 M W AH N
word: sony | S OW1 N IY
word: soul | S OW1 L
word: species | S P IY1 SH IY Z
word: specific | S P AX S IH1 F IH K
word: spirit | S P IH1 R AX T
word: sponsored | S P AA1 N S ER D
word: standards | S T AE1 N D ER D Z
word: statement | S T EY1 T M AX N T
word: statistics | S T AX T IH1 S T IH K S
word: stomach | S T AH1 M AX K
word: stories | S T AO1 R IY Z
word: strategy | S T R AE1 T AX JH IY
word: students | S T UW1 D AX N T S
word: success | S AX K S EH1 S
word: sugar | SH UH1 G ER
word: suggest | S AX JH EH1 S T
word: summary | S AH1 M ER IY
word: superseded | S UW P ER S IY1 D IH D
word: supplies | S AX P L AY1 Z
word: supply | S AX P L AY1
word: surface | S ER1 F AX S
word: survey | S ER V EY1
word: synthesizer | S IH1 N TH AX S AY Z ER
word: taken | T EY1 K AX N
word: target | T AA1 R G AX T
word: technologies | T EH K N AA1 L AX JH IY Z
word: technology | T EH K N AA1 L AX JH IY
word: telephone | T EH1 L AX F OW N
word: texas | T EH1 K S AX S
word: that's | DH AE1 T S
word: the | DH AX
word: themselves | DH EH M S EH1 L V Z
word: theory | TH IH1 R IY
word: thomas | T AA1 M AX S
word: thorough | TH ER1 OW
word: thousand | TH AW1 Z AX N D
word: thursday | TH ER1 Z D EY
word: ti | T IY1
word: tickets | T IH1 K AX T S
word: tiger | T AY1 G ER
word: timeline | T AY1 M L AY N
word: tipo | T IY1 P OW
word: tired | T AY1 ER D
word: title | T AY1 T AX L
word: toda | T OW1 D AX
word: todo | T UW D UW1
word: todos | T UW D UW1 Z
word: tomato | T AX M EY1 T OW
word: tomorrow | T AX M AA1 R OW
word: tongue | T AH1 NG
word: tonight | T AX N AY1 T
word: tour | T UH1 R
word: toward | T AX W AO1 R D
word: towards | T AX W AO1 R D Z
word: traer | T R EH1 R
word: transportation | T R AE N S P ER T EY1 SH AX N
word: trial | T R AY1 AX L
word: truth | T R UW1 TH
word: tuesday | T UW1 Z D IY
word: una | UW1 N AX
word: union | Y UW1 N Y AX N
word: unknown | AX N N OW1 N
word: unless | AX N L EH1 S
word: unos | UW1 N OW Z
word: upon | AX P AA1 N
word: useful | Y UW1 S F AX L
word: usually | Y UW1 ZH AX W AX L IY
word: vacation | V EY K EY1 SH AX N
word: values | V AE1 L Y UW Z
word: vamos | V AA1 M OW Z
word: vehicle | V IY1 HH IH K AX L
word: verbalizer | V ER1 B AX L AY Z ER
word: version | V ER1 ZH AX N
word: virginia | V ER JH IH1 N Y AX
word: wear | W EH1 R
word: website | W EH1 B S AY T
word: wednesday | W EH1 N Z D IY
word: what's | W AH1 T S
word: whereas | W EH R AE1 Z
word: william | W IH1 L Y AX M
word: wireless | W AY1 R L IH S
word: wolf | W UH1 L F
word: wolves | W UH1 L V Z
word: woman | W UH1 M AX N
word: women | W IH1 M AX N
word: wonder | W AH1 N D ER
word: worn | W AO1 R N
word: worry | W ER1 IY
word: y | W AY1
word: ya | Y AA1
word: yeah | Y AE1
word: yet | Y EH1 T
word: your | Y AO1 R
word: yourself | Y ER S EH1 L F
word: zero | Z IH1 R OW
```

---
