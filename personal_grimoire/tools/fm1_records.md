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

The words the FM-1 knows are in [the next record](lat96lon1).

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

- `text`: the words to say, one after another, from the list below;
- `note`: the MIDI note to say them on, 20 to 83;
- `ms`: the time from one word to the next.

The `ttdb-fm1` block is what the page needs to know of the instrument. A `port:` line is part
of the name of a MIDI port to look for, tried in order. Each `word:` line is a word and its
number on the Verbalizer's WORD knob. `absent` and `unknown` are what the page says when no FM-1
is there, or when a step asks for a word the instrument does not have.

To make it speak in a store of your own, copy this record there and write a step such as
`step: hi | do: fm1 | text: hello mama`. The page puts the FM-1 on its Words page and turns its
WORD knob; nothing saved on it is changed.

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
