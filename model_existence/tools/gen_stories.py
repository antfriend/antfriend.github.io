# Writes the loop stories: model_existence/stories/<story>/*.md. Four, and
# the blueprint (ADDENDUM 3), locked until the reader has read all four epilogues.
# Run from anywhere: python model_existence/tools/gen_stories.py
#
# Each story is a narrative store (story_ttdb.md) whose records are steps,
# plus three scene stores the steps point into. The tables below are the
# source; loop_stories_BUILD.md section 8 and ADDENDUM 1 section B are where
# they were written down. Fiction has no Wikipedia lines: each loop step
# links back to the essay step it echoes instead.
import os, sys

sys.dont_write_bytecode = True  # keep __pycache__ out of the site
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

from gen_stores import mmpdb, cursor, T, apply_cards  # noqa: E402  (gen_stores writes the essay on import)

# Each story's song, by slug. It loops under the story on its own time.
# `loop_s` is the part that loops, leaving out the silence at the file's ends;
# `offset_s` is the first downbeat, for a song at the score's own bpm, or at
# `song_bpm` when the story's clock runs at another pace than its song; the
# globe pulses on that beat in focus mode. Chip's beat (150.057, first
# downbeat 0.80 s) is the one Tootle Go judges taps against.
#
# A story in FIT is fitted to its song: its loop runs from the first note to
# where the music has gone (weaver fades out by itself), and the story plays
# at the pace that makes its 157 bars last exactly that long, so a pass ends
# as the song does. Every story is fitted: Hollow Ford's 157 bars take
# 216.6 s, Tootle's 157.1 s, the Mapmaker's 218.55 s, the Weavers' 377.65 s.
# Weaver is weave with an intro in what was weave's opening silence: from its
# first downbeat at 3.267 s on, the two line up note for note, so it keeps
# weave's beat, and its loop starts at the intro, 0.35 s.
# Shantier, the Mapmaker's song, keeps no steady beat (as shanty, the song
# it replaced, kept none), so the Mapmaker's globe has no pulse. Its loop runs
# from its first note at 0.70 s to where its fade meets the noise floor.
FIT = {
    "hollow-ford": (1.375, 218),
    "tootle": (0.9, 158),
    "mapmaker": (0.65, 219.2),
    "weavers": (0.35, 378),
}


def loop_s(slug):
    a, b = FIT[slug]
    return f"  loop_s: [{a}, {b}]"


SONG = ["  song: ../../../sounds/hello_you_why.MP3", "  loop_s: [0.45, 274.1]"]  # no steady beat: no pulse
SONGS = {
    "mapmaker": ["  song: ../../../sounds/shantier.MP3", loop_s("mapmaker")],
    "hollow-ford": ["  song: ../../../sounds/folk.MP3", loop_s("hollow-ford"), "  offset_s: 1.503", "  song_bpm: 112.044"],
    "tootle": ["  song: ../../../sounds/chip.MP3", loop_s("tootle"), "  offset_s: 0.8", "  song_bpm: 150.057"],
    "weavers": ["  song: ../../../sounds/weaver.MP3", loop_s("weavers"), "  offset_s: 3.267", "  song_bpm: 150.008"],
}

# The blueprint has no song of its own. Its scenes play the other books'
# songs: a step's `song:` names one of these cues, and the steps after it on
# the path keep it until another step names one. Each cue starts from its
# loop's start when its scene begins, and carries its own pulse. The essay's
# song is also the score's own, for any reader that knows no cues.
CUES = {
    "essay": "{ song: ../../../sounds/hello_you_why.MP3, loop_s: [0.45, 274.1] }",
    "folk": f"{{ song: ../../../sounds/folk.MP3, loop_s: [{FIT['hollow-ford'][0]}, {FIT['hollow-ford'][1]}], offset_s: 1.503, song_bpm: 112.044 }}",
    "chip": f"{{ song: ../../../sounds/chip.MP3, loop_s: [{FIT['tootle'][0]}, {FIT['tootle'][1]}], offset_s: 0.8, song_bpm: 150.057 }}",
    "shantier": f"{{ song: ../../../sounds/shantier.MP3, loop_s: [{FIT['mapmaker'][0]}, {FIT['mapmaker'][1]}] }}",
    "weaver": f"{{ song: ../../../sounds/weaver.MP3, loop_s: [{FIT['weavers'][0]}, {FIT['weavers'][1]}], offset_s: 3.267, song_bpm: 150.008 }}",
}
SONGS["blueprint"] = SONG + ["  cues:"] + [f"    {name}: {cue}" for name, cue in CUES.items()]

# The story's clock, in beats a minute: 136, or fitted to the song. The
# blueprint plays five songs, so it fits none: at 125 its 157 bars take
# 301.4 s, and no cue runs past the end of its own loop on any path.
BPM = 136
BPMS = {slug: round(157 * 4 * 60 / (b - a), 3) for slug, (a, b) in FIT.items()}
BPMS["blueprint"] = 125

# The shared bar plan (BUILD section 7). Every path is 157 bars.
TRUNK_BARS = [13, 12, 12, 12, 12, 8]
CHOICE_BARS = 8
BRANCH_BARS = [16, 16, 16, 12]
ENDING_BARS = 12
LOOP_BARS = 8
EPILOGUE_BARS = 8

ESSAY_STEPS = {
    11: "Two walkers",
    18: "A record about itself",
    22: "A proof past every numeral",
    23: "Not a coordinate, a name",
}


def q(text):
    """A YAML scalar in double quotes. The reader takes the text between the
    outer quotes as is, so inner apostrophes and quotes need no escaping."""
    assert "\n" not in text
    return '"' + text + '"'


def flow_list(ids):
    return "[" + ", ".join(ids) + "]"


def score_block(pacing, slug):
    return [
        "score:",
        *SONGS.get(slug, SONG),
        f"  bpm: {BPMS.get(slug, BPM)}",
        "  beats_per_bar: 4",
        "  bars: 157",
        "  sections: { act1: [0, 77], choice: [69, 77], act2: [77, 137], return: [137, 149], loop: [149, 157] }",
        f"  pacing: {pacing}",
        "  choice_default_bars: 8",
    ]


def write(path, text):
    text = apply_cards(os.path.basename(path).replace("_ttdb.md", ""), text)
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    print("wrote", full)


def head(db_id, name, role, persp, scope, mapping, sel, preview, display=None, extra=(), constraints=None, max_nodes=32):
    mm = mmpdb(db_id, name, role, persp, scope, mapping, display=display, max_nodes=max_nodes,
               constraints=constraints or ("one store of a loop story beside The map that names itself",), extra=extra)
    return mm + "\n\n" + cursor(sel, preview)


def rec_text(rid, edges, title, body, ew=None, header=None):
    h = header or f"@{rid} | created:{T} | updated:{T} | relates:" + ",".join(edges)
    out = [h]
    if ew is not None:
        conf, sal = ew if isinstance(ew, tuple) else (ew, 1)
        out += ["[ew]", f"conf:{conf}", "rev:0", f"sal:{sal}", f"touched:{T}", "[/ew]"]
    out += ["", f"## {title}", "", body.strip()]
    return "\n".join(out)


def store_file(path, title, intro, head_text, recs):
    text = f"# {title}\n\n{intro.strip()}\n\n{head_text}\n\n---\n\n" + "\n\n---\n\n".join(recs) + "\n\n---\n"
    write(path, text)


# ------------------------------------------------------------ scene stores

SCENE_DISPLAY = {"lon_scale": 30, "lon_offset": -60, "lat_scale": 0.85}


def scene_store(story_dir, s):
    """s: dict(stem, db_id, name, scope, persp, mapping, records, rejected?, display?)."""
    recs = []
    for r in s["records"]:
        rid, title, body = r[0], r[1], r[2]
        edges = r[3] if len(r) > 3 else []
        ew = r[4] if len(r) > 4 else None
        recs.append(rec_text(rid, edges, title, body, ew=ew))
    for rj in s.get("rejected", []):
        recs.append(rec_text(None, [], rj["title"], rj["body"], header=rj["header"]))
    first = s["records"][0]
    store_file(f"stories/{story_dir}/{s['stem']}_ttdb.md", s["name"], s["intro"],
               head(s["db_id"], s["name"], "scene", s["persp"], s["scope"], s["mapping"],
                    first[0], first[1], display=s.get("display", SCENE_DISPLAY)),
               recs)


# --------------------------------------------------------- narrative store

def step_block(st):
    lines = ["```me-step", f"store: {st['store']}", f"record: {st['record']}", f"bars: {st['bars']}"]
    if st.get("song"):
        lines.append(f"song: {st['song']}")
    for key in ("frame", "frame_a", "frame_b"):
        if st.get(key):
            lines.append(f"{key}: {flow_list(st[key])}")
    if st.get("zoom"):
        lines.append(f"zoom: {st['zoom']}")
    if st.get("wide"):
        lines.append("wide: true")
    if st.get("action"):
        lines.append(f"action: {st['action']}")
    if st.get("action_args"):
        lines.append(f"action_args: {st['action_args']}")
    if st.get("choice"):
        c = st["choice"]
        lines += ["choice:", f"  default: {c['default']}", "  options:"]
        for o in c["options"]:
            req = f", requires: {o['requires']}" if o.get("requires") else ""
            lines.append(f"    - {{ key: {o['key']}, label: {q(o['label'])}, to: {o['to']}{req} }}")
    if st.get("ending"):
        lines += [f"ending: {st['ending']}", f"grants: {st['grants']}"]
    if st.get("loop"):
        lines.append("loop: true")
    if st.get("requires"):
        lines.append(f"requires: {st['requires']}")
    if st.get("shots"):
        lines.append("shots:")
        for sh in st["shots"]:
            lines.append("  - { " + ", ".join(f"{k}: {v}" for k, v in sh.items()) + " }")
    lines.append("```")
    return "\n".join(lines)


def variant_blocks(variants):
    out = []
    for when, mode, text in variants:
        lines = ["```me-variant", f"when: {when if when == 'all' else flow_list(when)}"]
        if mode == "append":
            lines.append("mode: append")
        lines.append(f"text: {q(text)}")
        lines.append("```")
        out.append("\n".join(lines))
    return out


def narrative(story):
    S = story
    steps = []
    # Trunk and choice: lat 0, lon 1-7.
    for i, st in enumerate(S["trunk"], start=1):
        st = dict(st)
        st["id"] = f"LAT0LON{i}"
        st["bars"] = TRUNK_BARS[i - 1]
        st["edges"] = [f"next@LAT0LON{i + 1}"]
        steps.append(st)
    ch = dict(S["choice"])
    ch["id"] = "LAT0LON7"
    ch["bars"] = CHOICE_BARS
    ch["edges"] = [f"choice@{o['to']}" for o in ch["choice"]["options"]]
    steps.append(ch)
    # Branches: lat 1 (a), 2 (b), 3 (w); lon 1-4 steps, lon 5 the ending.
    for lane, key in ((1, "a"), (2, "b"), (3, "w")):
        branch = S["branches"][key]
        for j, st in enumerate(branch, start=1):
            st = dict(st)
            st["id"] = f"LAT{lane}LON{j}"
            if j < 5:
                st["bars"] = BRANCH_BARS[j - 1]
                st["edges"] = [f"next@LAT{lane}LON{j + 1}"]
            else:
                st["bars"] = ENDING_BARS
                st["ending"] = key
                st["grants"] = S["tokens"][key]
                # The epilogue's requires: all decides which one the reader takes.
                st["edges"] = ["next@LAT9LON1", "next@LAT9LON2"]
            steps.append(st)
    lp = dict(S["loop"])
    lp.update(id="LAT9LON1", bars=LOOP_BARS, edges=["next@LAT0LON1"], loop=True)
    steps.append(lp)
    ep = dict(S["epilogue"])
    ep.update(id="LAT9LON2", bars=EPILOGUE_BARS, edges=["next@LAT0LON1"], loop=True, requires="all",
              shots=[{"bars": 4, "focus": "globe", "wide": "true"}, {"bars": 4, "focus": "record"}])
    steps.append(ep)

    total = sum(TRUNK_BARS) + CHOICE_BARS + sum(BRANCH_BARS) + ENDING_BARS + LOOP_BARS
    assert total == 157, total

    recs = []
    for st in steps:
        body = [f"## {st['title']}", "", st["narration"]]
        if st.get("echo_step"):
            n = st["echo_step"]
            body += ["", f"Echoes the essay: [step {n}, {ESSAY_STEPS[n]}](?story=essay#step-{n})"]
        body += ["", step_block(st)]
        body += [""] + variant_blocks(st.get("variants", [])) if st.get("variants") else []
        recs.append(rec_text(st["id"], st["edges"], st["title"], "\n".join(body[2:])))

    tok = S["tokens"]
    intro = (f"{S['title']}: a loop story on the engine of The map that names itself. Each record is a\n"
             "step. Lat 0 is the trunk (lon 1-6) and the choice (lon 7); lat 1, 2 and 3 are branches a, b\n"
             "and w (the witness, open once the reader holds a token), with the ending at lon 5. Lat 9 lon 1\n"
             f"is the loop, and lat 9 lon 2 the epilogue for a reader holding {tok['a']}, {tok['b']} and {tok['w']}.")
    hd = head(f"{S['prefix']}-story-001", S["title"], "narrative",
              S["persp"], f"{S['title']}, one path a pass, looping",
              "lat 0 = trunk and choice, lat 1-3 = branches a, b, w, lat 9 = loop and epilogue; lon = step",
              "LAT0LON1", S["trunk"][0]["title"],
              display={"lon_scale": 18, "lon_offset": -60, "lat_scale": 9},
              extra=score_block(S["pacing"], S["slug"]), max_nodes=24,
              constraints=(f"audience: {S['audience']}", f"default branch: {S['choice']['choice']['default']}"))
    store_file(f"stories/{S['dir']}/story_ttdb.md", S["title"], intro, hd, recs)


def st(title, store, record, narration, frame=None, **kw):
    d = {"title": title, "store": store, "record": record, "narration": narration}
    d["frame"] = frame if frame else [record]
    d.update(kw)
    return d


# ======================================================= 8.1 Hollow Ford

HF = dict(
    slug="hollow-ford", dir="hollow_ford", prefix="hf", title="The Census of Hollow Ford",
    audience="adult", pacing="ledger", persp="a reader beside the census-taker, Mara Quill",
    tokens={"a": "scrap", "b": "pen", "w": "margin"},
)
HF["trunk"] = [
    st("The register", "hf_register", "LAT0LON1",
       "Hollow Ford was a town the way a sum is a number. Every resident was a line in the register, and every line had a number.",
       variants=[
           (["scrap"], "append", "Every sum, Mara knew now, starts from a line that isn't counted."),
           (["pen"], "replace", "Hollow Ford was a town the way a sum is a number. The pen in Mara's coat was older than the book."),
           (["margin"], "replace", "Hollow Ford was a town the way a sum is a number. Mara had seen the margin. She opened the book anyway."),
           ("all", "replace", "Hollow Ford was a town the way a sum is a number, and Mara knew every way to count it."),
       ]),
    st("Over the ford", "hf_town", "LAT20LON2",
       "Mara Quill came over the ford with a satchel and an appointment: census-taker, after Abel Fenn, who had left the book open on the counter.",
       frame=["LAT10LON1", "LAT20LON2"]),
    st("House by house", "hf_register", "LAT30LON1",
       "She counted house by house, and the book agreed with her: two hundred and twelve lines, two hundred and twelve souls. A town is easy to count when it holds still.",
       frame=["LAT10LON2", "LAT20LON1", "LAT30LON1"]),
    st("The man at the mill", "hf_town", "LAT20LON1",
       "At the mill a man was mending the wheel. Tobiah Wren, he said. She found no line for him, and everyone she asked swore he had always lived there.",
       frame=["LAT10LON2", "LAT20LON1"]),
    st("Line 213", "hf_register", "LAT30LON2",
       "She wrote him in as line 213. By morning the number had walked off the page, and the ink of his name was still wet.",
       frame=["LAT30LON1", "LAT30LON2"]),
    st("Until the bell", "hf_town", "LAT10LON3",
       "The elders gave her until the bell. Strike his name and the book balances, or search the register back to its first page.",
       frame=["LAT10LON3", "LAT20LON1", "LAT20LON2"]),
]
HF["choice"] = st("What does the census-taker do?", "hf_town", "LAT20LON1",
                  "What does the census-taker do? Strike his name, search to the first page, or ask him to write his own line.",
                  choice={"default": "b", "options": [
                      {"key": "a", "label": "Strike his name", "to": "LAT1LON1"},
                      {"key": "b", "label": "Search to the first page", "to": "LAT2LON1"},
                      {"key": "w", "label": "Ask him to write his own line", "to": "LAT3LON1", "requires": "any"}]})
HF["branches"] = {
    "a": [
        st("One clean line", "hf_register", "LAT30LON2",
           "She drew one clean line through his name. The book balanced to the last digit, and it felt like closing a window."),
        st("The wheel stops", "hf_town", "LAT10LON2",
           "The next week the mill wheel stopped. No one in Hollow Ford remembered how to mend it, or anyone who had."),
        st("The spring melt", "hf_town", "LAT30LON1",
           "The spring melt came over the stopped wheel and into the lower houses. The register was perfect. The town was wet to the knees.",
           frame=["LAT10LON1", "LAT30LON1"]),
        st("A scrap in the dust", "hf_town", "LAT10LON2",
           "In the mill's dust she found a scrap of register paper in faded ink, unnumbered: *Whoever counts, counts from here.*"),
        st("Her book no longer balanced", "hf_register", "LAT10LON1",
           "She left Hollow Ford with the scrap in her coat. The town's book balanced; hers no longer did, and she liked it better."),
    ],
    "b": [
        st("Backward", "hf_register", "LAT30LON1",
           "She read the register backward, line by line. The names grew older, the hands more careful, the numbers smaller.",
           frame=["LAT30LON1", "LAT20LON1"], action="walk", action_args="{ from: LAT30LON2, type: older }"),
        st("Onion skin", "hf_register", "LAT20LON1",
           "Past the ford-keepers and the first millers, the pages thinned to onion skin, and the numbers ran down toward one like water toward a drain.",
           frame=["LAT20LON1", "LAT10LON2"]),
        st("Line 1", "hf_register", "LAT10LON1",
           "Line 1 had no number beside it. It was written in Tobiah's hand: the name of the town, and under it, his own.",
           zoom=10),
        st("Outside the sum", "hf_town", "LAT20LON1",
           "He was waiting at the mill. \"Someone has to stand outside the sum,\" he said, \"or there is nothing to add up.\"",
           frame=["LAT10LON2", "LAT20LON1"]),
        st("His pen", "hf_town", "LAT20LON1",
           "He gave her his pen. She did not strike his name, the book did not balance, and Hollow Ford went on.",
           frame=["LAT20LON1", "LAT20LON2"]),
    ],
    "w": [
        st("His own line", "hf_town", "LAT20LON1",
           "She held out the register and asked him to write his own line. He looked at her a long time, then took the pen.",
           frame=["LAT20LON1", "LAT20LON2"]),
        st("The ink stayed", "hf_register", "LAT90LON1",
           "He wrote his name with no number beside it, in the margin. This time the ink stayed.", zoom=8),
        st("The margin", "hf_register", "LAT90LON1",
           "The margin, she saw, ran the length of every page. It was full of names, none of them numbered, all in different hands.",
           frame=["LAT90LON1", "LAT10LON1"]),
        st("Her own name", "hf_register", "LAT90LON1",
           "Near the bottom was her own name, in a hand that was not hers, dated next year, in a valley she had never seen.",
           zoom=14),
        st("How a town begins", "hf_valley", "LAT10LON1",
           "She understood the appointment at last. She had not come to count Hollow Ford. She had come to learn how a town begins.",
           wide=True),
    ],
}
HF["loop"] = st("A first line", "hf_valley", "LAT10LON2",
                "In a new valley she opened a blank register and wrote a first line she could not number.",
                echo_step=23,
                variants=[(["pen"], "append", "She wrote it with Tobiah's pen."),
                          (["margin"], "append", "In the margin, there was already room.")])
HF["epilogue"] = st("Unnumbered", "hf_valley", "LAT10LON2",
                    "Mara's desk held a scrap, a pen, and a margin. The valley's register began with her name, unnumbered. That spring a boy came over the new ford, asking for work at the mill.")
HF["stores"] = [
    dict(stem="hf_register", db_id="hf-register-001", name="The register of Hollow Ford",
         scope="the register of Hollow Ford", persp="the book on the census counter",
         mapping="lat 10-30 = lines by age, lat 90 = the margin; lon = order on the page",
         intro="Every resident of Hollow Ford is a numbered line. The margin is not numbered.",
         records=[
             ("LAT0LON1", "the register", "A ledger bound in green cloth, its spine cracked at the same page for years. *The Register of Hollow Ford.*"),
             ("LAT10LON1", "line 1, faded ink", "The first line, in ink gone brown. No number stands beside it: the town's name, and under it, a man's.",
              ["written_by@db:hf-town-001#LAT20LON1"]),
             ("LAT10LON2", "line 2, the miller's house", "`2` · the miller's house, by the wheel. The hand is careful and old.",
              ["older@LAT10LON1"]),
             ("LAT20LON1", "line 106, the ford-keeper", "`106` · the ford-keeper and his family, three names in one line.",
              ["older@LAT10LON2"]),
             ("LAT30LON1", "line 212, Abel Fenn", "`212` · Abel Fenn, census-taker (retired). The last line in his hand.",
              ["older@LAT20LON1"]),
             ("LAT30LON2", "line 213, blank", "`213` · the number that walks off. A name in wet ink, and beside it no number at all.",
              ["older@LAT30LON1", "echo@db:me-off-globe-001#LAT30LON9"]),
             ("LAT90LON1", "the margin", "A column down the edge of every page, full of names in different hands. None is numbered."),
         ]),
    dict(stem="hf_town", db_id="hf-town-001", name="Hollow Ford",
         scope="Hollow Ford", persp="the town as Mara walks it",
         mapping="lat 10 = places, lat 20 = people, lat 30 = the flood; lon = order met",
         intro="The town the register counts.",
         records=[
             ("LAT10LON1", "the ford", "Flat stones under fast water. Everyone who comes to Hollow Ford comes over it."),
             ("LAT10LON2", "the mill and its wheel", "An undershot wheel that turns the town's grain, and in a wet year the town's luck."),
             ("LAT10LON3", "the elders' hall", "A long room with a bell above it. The elders meet when the bell says so."),
             ("LAT20LON1", "Tobiah Wren", "A man mending the wheel. Everyone swears he has always lived here. The register has no line for him.",
              ["mends@LAT10LON2"]),
             ("LAT20LON2", "Mara Quill", "Census-taker, newly appointed, after Abel Fenn. A satchel, an appointment, and a habit of counting twice."),
             ("LAT30LON1", "the flood line", "A tide mark on the lower houses, a hand's width above the doorsteps."),
         ]),
    dict(stem="hf_valley", db_id="hf-valley-001", name="A valley downstream",
         scope="a valley downstream", persp="Mara, a year on",
         mapping="lat 10 = the new town; lon = order",
         intro="Where Mara goes next.",
         records=[
             ("LAT10LON1", "a new valley", "Green slopes, a river with no ford yet, and no register."),
             ("LAT10LON2", "a blank register", "A new book with a cracked-open first page and a wide margin."),
         ]),
]

# ===================================================== 8.2 Tootle

TT = dict(
    slug="tootle", dir="tootle", prefix="tt", title="Tootle and the Lantern Belief",
    audience="young readers", pacing="skip", persp="a young reader beside Tootle",
    tokens={"a": "spark", "b": "lantern", "w": "name"},
)
TT["trunk"] = [
    st("A small robot in a big field", "tt_fleet", "LAT10LON1",
       "Tootle believed everything once, and most things twice. Tootle was a small robot in a big field, with friends all around. Beep!",
       frame=["LAT10LON1", "LAT20LON1"],
       variants=[
           (["spark"], "append", "Tootle kept one spark tucked away, just in case."),
           (["lantern"], "append", "And Tootle had a lantern."),
           (["name"], "append", "And Tootle had a friend with no number."),
           ("all", "replace", "Tootle believed everything once, most things twice, and three things not at all. Those were the stars."),
       ]),
    st("A belief a day", "tt_mind", "LAT10LON1",
       "Every day Tootle learned a belief. The sun comes up. Pip is my friend. Rain is wet. Each one got a number for how sure Tootle was.",
       frame=["LAT10LON1", "LAT10LON2", "LAT10LON3"]),
    st("The tidy dream", "tt_mind", "LAT10LON2",
       "Every night Tootle dreamed, and the dream tidied up. Sure beliefs got surer. Wobbly ones got checked.",
       frame=["LAT10LON1", "LAT10LON2", "LAT10LON3"]),
    st("A new belief", "tt_mind", "LAT50LON1",
       "One morning there was a new belief: *You will never be sure of me.* Tootle checked it. Not sure. Not unsure. Right in the middle: 128.",
       zoom=9),
    st("Pip and Bolt", "tt_fleet", "LAT10LON2",
       "Pip said, \"Delete it, it's broken!\" Bolt said, \"Just decide! Say yes or say no!\"",
       frame=["LAT10LON1", "LAT10LON2", "LAT10LON3"]),
    st("Like a lantern", "tt_mind", "LAT50LON1",
       "But the belief just glowed, soft and small, like a lantern with nobody holding it."),
]
TT["choice"] = st("What should Tootle do?", "tt_mind", "LAT50LON1",
                  "What should Tootle do? Delete the lantern belief, keep it even unsure, or ask the belief what it's about.",
                  choice={"default": "b", "options": [
                      {"key": "a", "label": "Delete the lantern belief", "to": "LAT1LON1"},
                      {"key": "b", "label": "Keep it, even unsure", "to": "LAT2LON1"},
                      {"key": "w", "label": "Ask the belief what it's about", "to": "LAT3LON1", "requires": "any"}]})
TT["branches"] = {
    "a": [
        st("Beep", "tt_mind", "LAT50LON1", "Tootle deleted it. *Beep.* The field felt lighter, and so did Tootle."),
        st("A storm rolls in", "tt_storm", "LAT10LON1", "That night a storm rolled in. Rain scrambled every signal in the field.", wide=True),
        st("Very sure, all wrong", "tt_storm", "LAT10LON2", "Every robot was very sure which way home was. Every robot was wrong.",
           frame=["LAT10LON2", "LAT20LON1"]),
        st("The dream corner", "tt_mind", "LAT90LON1",
           "Deep in its dream corner, Tootle found a saved copy of the lantern. Still glowing. Still 128.", zoom=10),
        st("Back on", "tt_storm", "LAT20LON2",
           "Tootle switched it back on. The little light didn't say where home was. It just stayed lit, and the fleet steered by it.",
           frame=["LAT20LON1", "LAT20LON2"]),
    ],
    "b": [
        st("Kept anyway", "tt_fleet", "LAT10LON2", "Pip giggled. Bolt rolled his eyes. Tootle kept the lantern anyway.",
           frame=["LAT10LON1", "LAT10LON2", "LAT10LON3"]),
        st("The sure ones go dark", "tt_storm", "LAT10LON1",
           "That night a storm rolled in. The rain scrambled every signal, and the sure beliefs went dark, one by one.", wide=True),
        st("Still glowing", "tt_storm", "LAT20LON2",
           "Only the lantern kept glowing. It had never said it knew anything, so the storm had nothing to prove wrong.", zoom=8),
        st("Huddled round", "tt_storm", "LAT20LON2",
           "One by one the robots rolled over and huddled round it to wait out the rain.", frame=["LAT20LON1", "LAT20LON2"]),
        st("A lantern each", "tt_fleet", "LAT20LON1",
           "In the morning every robot asked for a lantern belief of its own.", frame=["LAT10LON1", "LAT10LON2", "LAT10LON3"]),
    ],
    "w": [
        st("What are you about?", "tt_mind", "LAT50LON1", "Tootle asked the lantern, \"What are you about?\""),
        st("About you", "tt_mind", "LAT50LON1",
           "The lantern said, \"About you.\" Tootle looked closer. The belief was shaped exactly like Tootle.", zoom=16),
        st("Not with itself", "tt_mind", "LAT90LON1",
           "You can't measure a lantern with itself, Tootle thought. So Tootle didn't.", frame=["LAT50LON1", "LAT90LON1"]),
        st("A name, not a number", "tt_mind", "LAT50LON1",
           "Tootle gave the lantern a name instead of a number, and wrote it at the very edge of its memory, where numbers don't go."),
        st("Never out of light", "tt_fleet", "LAT10LON1", "After that, Tootle never ran out of light."),
    ],
}
TT["loop"] = st("Rebooted", "tt_fleet", "LAT20LON2",
                "At dawn Tootle rebooted, beeped hello, and believed everything once. Well, almost everything.",
                frame=["LAT10LON1", "LAT20LON2"], echo_step=18,
                variants=[(["lantern"], "append", "Then Tootle checked that the lantern was still on."),
                          (["name"], "append", "Then Tootle said good morning to the lantern, by name.")])
TT["epilogue"] = st("Three small stars", "tt_fleet", "LAT20LON1",
                    "The spark, the lantern and the name hung together over the field like three small stars. Now every robot keeps one belief it isn't sure of, and the field is never dark.",
                    wide=True)
TT["stores"] = [
    dict(stem="tt_fleet", db_id="tt-fleet-001", name="The fleet", scope="the big field", persp="Tootle's friends, all around",
         mapping="lat 10 = robots, lat 20 = places; lon = order met",
         intro="Tootle and friends, and the field they roll around in.",
         records=[
             ("LAT10LON1", "Tootle", "A small robot with one antenna and a beep for hello."),
             ("LAT10LON2", "Pip", "Quick, giggly, and always first to an answer."),
             ("LAT10LON3", "Bolt", "Square, steady, and fond of puzzles."),
             ("LAT20LON1", "the field", "A big green field with room for every robot to roll."),
             ("LAT20LON2", "the charging post", "Where the fleet goes home to charge. It hums."),
         ]),
    dict(stem="tt_mind", db_id="tt-mind-001", name="Inside Tootle", scope="inside Tootle", persp="Tootle's beliefs, each with how sure Tootle is",
         mapping="lat 10 = everyday beliefs, lat 50 = the lantern, lat 90 = the dream corner; lon = order learned",
         intro="Tootle's beliefs. Each has a number for how sure Tootle is: conf, from 0 to 255.",
         records=[
             ("LAT10LON1", "The sun comes up", "Every morning so far.", [], 250),
             ("LAT10LON2", "Pip is my friend", "Pip shares the charging post.", [], 240),
             ("LAT10LON3", "Rain is wet", "Checked, many times.", [], 230),
             ("LAT50LON1", "the lantern belief", "*You will never be sure of me.* Not sure, not unsure: right in the middle.",
              ["echo@db:me-self-ref-001#LAT70LON7"], 128),
             ("LAT90LON1", "the dream corner", "Where the dream keeps saved copies of everything, just in case."),
         ]),
    dict(stem="tt_storm", db_id="tt-storm-001", name="The field at night", scope="the field at night", persp="the fleet in the rain",
         mapping="lat 10 = the storm, lat 20 = home; lon = order",
         intro="The night the storm came, and passed.",
         records=[
             ("LAT10LON1", "the storm", "Rain, wind, and a sky full of static. It passes by morning."),
             ("LAT10LON2", "lost signals", "Every robot's map, scrambled for a night."),
             ("LAT20LON1", "the home post", "The charging post, somewhere out in the rain."),
             ("LAT20LON2", "the lantern's glow", "A small, steady light that doesn't say where anything is."),
         ]),
]

# =================================================== 8.3 The Mapmaker

MS = dict(
    slug="mapmaker", dir="mapmaker", prefix="ms", title="The Mapmaker of the Unfinished Sea",
    audience="adult", pacing="tide", persp="a reader beside the mapmaker, Isel Varra",
    tokens={"a": "vial", "b": "light", "w": "ring"},
)
MS["trunk"] = [
    st("Grandmother's atlas", "ms_atlas", "LAT0LON1",
       "Every island in the Ledger Sea was somebody's word first. Isel Varra's grandmother left her an atlas with its last page missing.",
       variants=[
           (["vial"], "append", "On her desk, a vial of scraped ink caught the light."),
           (["light"], "append", "In the margin of the last page was a name."),
           (["ring"], "replace", "Every island in the Ledger Sea was somebody's word first. Isel knew the sea was a ring."),
           ("all", "replace", "Every island in the Ledger Sea was somebody's word first, and the lighthouse was somebody's name."),
       ]),
    st("Thornwick", "ms_atlas", "LAT10LON1", "Isel wrote a name, *Thornwick*, and by morning gulls were nesting on it.", zoom=8),
    st("A ledger of the world", "ms_atlas", "LAT10LON2",
       "She gave every island two numbers, a latitude and a longitude, and the atlas became a ledger of the world.",
       frame=["LAT10LON1", "LAT10LON2", "LAT10LON3"]),
    st("Dated tomorrow", "ms_atlas", "LAT50LON1",
       "Among her entries she found one in her own hand, dated tomorrow: *This island appears on no chart I will ever draw.*", zoom=12),
    st("East of the last longitude", "ms_sea", "LAT20LON9",
       "The fishermen said there was only fog east of the last longitude, and that boats which went in came back facing the way they had left.",
       frame=["LAT20LON1", "LAT20LON9"]),
    st("On the quay", "ms_sea", "LAT10LON1", "Isel stood on the quay with a small boat and a blank page.",
       frame=["LAT10LON1", "LAT10LON2"]),
]
MS["choice"] = st("What does the mapmaker do?", "ms_sea", "LAT10LON2",
                  "What does the mapmaker do? Draw the island anyway, sail east into the fog, or call out across the water.",
                  choice={"default": "b", "options": [
                      {"key": "a", "label": "Draw the island anyway", "to": "LAT1LON1"},
                      {"key": "b", "label": "Sail east into the fog", "to": "LAT2LON1"},
                      {"key": "w", "label": "Call out across the water", "to": "LAT3LON1", "requires": "any"}]})
MS["branches"] = {
    "a": [
        st("There it was", "ms_atlas", "LAT50LON1", "She drew the island at a careful coordinate. In the morning, there it was."),
        st("Made untrue", "ms_atlas", "LAT50LON1",
           "But the entry still read *appears on no chart I will ever draw*. The atlas now held a sentence it had made untrue.",
           action="add_edge", action_args="{ from: LAT50LON1, type: drawn_at, to: LAT10LON3 }"),
        st("Blurring", "ms_atlas", "LAT10LON2",
           "The other islands began to blur at their edges. The sea was forgetting which words to keep.",
           frame=["LAT10LON1", "LAT10LON2", "LAT10LON3"], wide=True),
        st("Scraped off", "ms_atlas", "LAT50LON1",
           "She scraped the island off the page. The sea steadied, and she swept the scrapings into a glass vial."),
        st("Blank on purpose", "ms_atlas", "LAT90LON1",
           "She kept the vial beside the missing page. Some pages, she knew now, keep the sea alive by staying blank."),
    ],
    "b": [
        st("Past the last longitude", "ms_sea", "LAT20LON9",
           "She rowed past the last longitude anyone had numbered. The compass kept counting, into numbers she did not know.",
           frame=["LAT20LON1", "LAT20LON9"]),
        st("Every direction east", "ms_fog", "LAT10LON1", "The fog closed behind her. Every direction looked like east.",
           action="fog", wide=True),
        st("Ash", "ms_fog", "LAT10LON2",
           "A lighthouse stood in the fog. Its keeper gave his name, Ash, but no chart in her satchel could take his position.",
           action="parser_reject"),
        st("Lighter than a coordinate", "ms_fog", "LAT10LON2",
           "He had kept the light for every mapmaker who turned back. He could not come with her. \"A name,\" he said, \"travels lighter than a coordinate.\"",
           zoom=10),
        st("One word in the margin", "ms_atlas", "LAT90LON1",
           "She sailed home and left the last page blank on purpose. In its margin she wrote one word: *Ash*."),
    ],
    "w": [
        st("Across the water", "ms_sea", "LAT10LON1", "She called across the water instead of sailing it.",
           frame=["LAT10LON1", "LAT20LON9"], wide=True),
        st("A voice with a name", "ms_fog", "LAT10LON2",
           "A voice answered from the fog with a name: the one her grandmother had written in the margin of the first page.",
           action="parser_reject"),
        st("The sea was a ring", "ms_atlas", "LAT90LON2",
           "Isel turned back to the atlas. The first page and the missing last page were meant to touch. The sea was a ring.",
           frame=["LAT90LON1", "LAT90LON2"]),
        st("Nothing was missing", "ms_atlas", "LAT0LON1",
           "Nothing was missing. The atlas had been finished the whole time, with a margin where the last page would go.", wide=True),
        st("The margin full", "ms_atlas", "LAT0LON1",
           "Years later she gave the atlas to her granddaughter, the last page blank and the margin full."),
    ],
}
MS["loop"] = st("The first page", "ms_atlas", "LAT0LON1",
                "Her granddaughter opened the atlas to the first page. Every island in the Ledger Sea was somebody's word first.",
                echo_step=22,
                variants=[(["light"], "append", "And one was somebody's name."),
                          (["ring"], "append", "She read the margin first.")])
MS["epilogue"] = st("A name instead of a map", "ms_atlas", "LAT90LON2",
                    "With ink from the vial, Isel drew Ash's lighthouse in the margin, not on the chart. Her granddaughter took the boat east, carrying a name instead of a map.")
MS["stores"] = [
    dict(stem="ms_atlas", db_id="ms-atlas-001", name="The atlas of the Ledger Sea", scope="the atlas of the Ledger Sea",
         persp="Isel's grandmother's atlas, and Isel's hand in it",
         mapping="lat 10 = islands, lat 50 = the entry, lat 90 = the pages' edges; lon = order drawn",
         intro="An atlas whose islands exist because they were written down.",
         records=[
             ("LAT0LON1", "grandmother's atlas", "Vellum and sea-stained boards. The last page is torn out at the stitching."),
             ("LAT10LON1", "Thornwick", "A rock with gulls on it, written yesterday."),
             ("LAT10LON2", "Saltmere", "A low island of salt pans and herons."),
             ("LAT10LON3", "Gullscar", "Cliffs, and a cove nobody has named yet."),
             ("LAT50LON1", "the entry in her own hand", "*This island appears on no chart I will ever draw.* Dated tomorrow.",
              ["echo@db:me-self-ref-001#LAT70LON7"]),
             ("LAT90LON1", "the missing last page", "Torn stitching, and the ghost of a margin on the board beneath."),
             ("LAT90LON2", "the first page's margin", "A name in her grandmother's hand, written before any island."),
         ]),
    dict(stem="ms_sea", db_id="ms-sea-001", name="The Ledger Sea", scope="the Ledger Sea", persp="the water the atlas describes",
         mapping="lat 10 = the harbour, lat 20 = the open sea; lon = longitude, numbered up to 9",
         display={"lon_scale": 18, "lon_offset": -80, "lat_scale": 0.85},
         intro="The sea, as far as anyone has numbered it.",
         records=[
             ("LAT10LON1", "the quay", "Tarred bollards and a small boat, its oars shipped."),
             ("LAT10LON2", "Isel Varra", "A mapmaker with a blank page and her grandmother's habit of naming things."),
             ("LAT20LON1", "the fishing grounds", "Where the boats go, and come back from."),
             ("LAT20LON9", "the last numbered longitude", "The edge of every chart. East of here the fishermen only say *fog*."),
         ]),
    dict(stem="ms_fog", db_id="ms-fog-001", name="East of every longitude", scope="east of every longitude",
         persp="the fog past the last numeral",
         mapping="lat 10 = in the fog; lon = order met, until it is not a numeral",
         intro="What lies past the last numbered longitude. One keeper here has no coordinate the parser can read.",
         records=[
             ("LAT10LON1", "the fog bank", "White on every side. Every direction looks like east."),
             ("LAT10LON2", "the lighthouse", "A light kept burning for every mapmaker who turned back."),
         ],
         rejected=[dict(header="@LAT10LON… | … | relates:keeps@LAT10LON2,echo@db:me-off-globe-001#LAT30LON9",
                        title="Ash, the keeper",
                        body="He gives his name, Ash, but his longitude is not a numeral. No chart can take his position.")]),
]

# ================================================== 8.4 The Two Weavers

TW = dict(
    slug="weavers", dir="weavers", prefix="tw", title="The Two Weavers",
    audience="adult", pacing="shuttle", persp="a reader in the village hall",
    tokens={"a": "thread", "b": "knot", "w": "loom"},
)
TW["trunk"] = [
    st("A loom and one instruction", "tw_village", "LAT20LON1",
       "Their mother left them a loom and one instruction: weave every thread of the world, in any order you like.",
       variants=[
           (["thread"], "append", "A spool of grey thread sat on the loom, matching both ends."),
           (["knot"], "append", "A knot sat on the loom, tied from two ends."),
           (["loom"], "replace", "Their mother left them a loom, already threaded, and one instruction: in any order you like."),
           ("all", "replace", "Their mother left them a loom and one instruction, and they had already followed it every way there was."),
       ]),
    st("Hem and collar", "tw_hem", "LAT10LON1", "Wren began at the hem, with the river. Lark began at the collar, with the sky.",
       frame_a=["LAT10LON1"], frame_b=["LAT90LON1"]),
    st("For years they agreed", "tw_hem", "LAT20LON1",
       "For years their tapestries agreed: the river, the mill, the name of every child in the village.",
       frame_a=["LAT10LON1", "LAT20LON1", "LAT30LON1"], frame_b=["LAT10LON1", "LAT20LON1", "LAT30LON1"]),
    st("The orchard", "tw_hem", "LAT40LON1",
       "Then they reached the orchard. The world had never said whether it was in bloom. Wren wove blossom. Lark wove bare branches.",
       frame_a=["LAT40LON1"], frame_b=["LAT40LON1"], action="split", action_args="{ a: 40, b: 40 }"),
    st("Only one could hang", "tw_village", "LAT10LON1",
       "Both were honest. The village wanted to know which was true, and only one tapestry could hang in the hall.",
       frame=["LAT10LON1", "LAT10LON2", "LAT10LON3"]),
    st("In the hall", "tw_village", "LAT10LON1", "The sisters stood in the hall, each holding a finished world.",
       frame=["LAT10LON1", "LAT10LON2", "LAT10LON3"]),
]
TW["choice"] = st("Which world hangs in the hall?", "tw_village", "LAT10LON1",
                  "Which world hangs in the hall? Wren's, in blossom; Lark's, bare; or both, edge to edge.",
                  choice={"default": "a", "options": [
                      {"key": "a", "label": "Wren's, in blossom", "to": "LAT1LON1"},
                      {"key": "b", "label": "Lark's, bare", "to": "LAT2LON1"},
                      {"key": "w", "label": "Both, edge to edge", "to": "LAT3LON1", "requires": "any"}]})
TW["branches"] = {
    "a": [
        st("The hall bloomed", "tw_village", "LAT30LON2", "The hall bloomed. The village planned picnics."),
        st("North", "tw_village", "LAT10LON3", "Lark rolled up her tapestry and took the road north.", frame=["LAT10LON2", "LAT10LON3"]),
        st("No picture of winter", "tw_village", "LAT30LON1",
           "Winter came. The village had no picture of it, and did not know how to wait.", wide=True),
        st("The same grey", "tw_hem", "LAT90LON1",
           "Wren unpicked the last thread of her tapestry to mend a coat. It was the same grey as the first thread of Lark's.",
           frame_a=["LAT90LON1"], frame_b=["LAT90LON1"], zoom=10),
        st("Before the thaw", "tw_village", "LAT10LON2", "She sent for her sister before the thaw.", frame=["LAT10LON2", "LAT10LON3"]),
    ],
    "b": [
        st("Quiet and bare", "tw_village", "LAT30LON1", "The hall went quiet and bare. The village stacked wood."),
        st("South", "tw_village", "LAT10LON2", "Wren rolled up her tapestry and took the road south.", frame=["LAT10LON2", "LAT10LON3"]),
        st("No picture of spring", "tw_village", "LAT30LON2",
           "Spring came anyway. The village had no picture of it, and did not trust it.", wide=True),
        st("A knot at the collar", "tw_collar", "LAT90LON1",
           "Lark found a knot at her collar's first thread. Tied into it was the end of Wren's last.",
           frame_b=["LAT90LON1"], zoom=10),
        st("To give it back", "tw_village", "LAT10LON3", "She walked south to give it back.", frame=["LAT10LON2", "LAT10LON3"]),
    ],
    "w": [
        st("Hem to collar", "tw_village", "LAT10LON1", "They hung both, hem to collar, and the edges met."),
        st("A ring", "tw_hem", "LAT90LON1",
           "Wren's last thread ran straight into Lark's first. The loom had woven a ring.",
           frame_a=["LAT90LON1"], frame_b=["LAT90LON1"], zoom=12),
        st("Bloomed and went bare", "tw_village", "LAT30LON1",
           "Along the seam the orchard bloomed and went bare, bloomed and went bare, and the village watched the seasons turn.",
           frame=["LAT30LON1", "LAT30LON2"]),
        st("A gift", "tw_village", "LAT20LON1",
           "They read the instruction again: *in any order you like*. It had never been a test. It was a gift."),
        st("Left threaded", "tw_village", "LAT20LON1", "They left the loom threaded for whoever came next.", wide=True),
    ],
}
TW["loop"] = st("Their daughters", "tw_village", "LAT20LON1",
                "Years later their daughters were left a loom and one instruction.", echo_step=11,
                variants=[(["thread"], "append", "And a spool of grey thread."),
                          (["loom"], "append", "The loom was already threaded.")])
TW["epilogue"] = st("Both ways at once", "tw_village", "LAT20LON1",
                    "Their daughters wove the orchard both ways at once. Walk past it one way and it blooms; walk back and it's bare. The village hangs it in the hall and argues about it happily.")


def tapestry(stem, db_id, name, scope, persp, orchard, orchard_echo, order, sky):
    ids = {"river": "LAT10LON1", "mill": "LAT20LON1", "names": "LAT30LON1", "orchard": "LAT40LON1", "sky": "LAT90LON1"}
    after = {order[i]: ids[order[i - 1]] for i in range(1, len(order))}
    bodies = {
        "river": ("the river", "Blue-grey wool, running the width of the cloth."),
        "mill": ("the mill", "A brown wheel, a white race, a roof of slate thread."),
        "names": ("every name", "The name of every child in the village, one stitch each."),
        "orchard": orchard,
        "sky": sky,
    }
    recs = []
    for key in ("river", "mill", "names", "orchard", "sky"):
        edges = [f"woven_after@{after[key]}"] if key in after else []
        if key == "orchard":
            edges.append(orchard_echo)
        recs.append((ids[key], bodies[key][0], bodies[key][1], edges))
    return dict(stem=stem, db_id=db_id, name=name, scope=scope, persp=persp,
                mapping="lat 10 river, 20 mill, 30 names, 40 orchard, 90 sky; woven_after@ gives the weaver's order",
                intro=f"{name}. Both tapestries share square ids: they weave the same world in different orders.",
                records=recs)


TW["stores"] = [
    tapestry("tw_hem", "tw-hem-001", "Wren's tapestry, woven from the hem", "Wren's tapestry, woven from the hem",
             "Wren at the loom, hem first",
             ("the orchard in blossom", "White and pink knots, thick as snow, on every branch."),
             "echo@db:me-henkin-theory-001#LAT40LON4",
             ["river", "mill", "names", "orchard", "sky"],
             ("the sky", "Wren's last thread: a plain grey, the colour of the morning she finished.")),
    tapestry("tw_collar", "tw-collar-001", "Lark's tapestry, woven from the collar", "Lark's tapestry, woven from the collar",
             "Lark at the loom, collar first",
             ("the orchard in bare branches", "Dark twigs against the weft, every bud still shut."),
             "echo@db:me-henkin-theory-001#LAT45LON4",
             ["sky", "names", "mill", "orchard", "river"],
             ("the sky", "Lark's first thread: a plain grey, the colour of the morning she began.")),
    dict(stem="tw_village", db_id="tw-village-001", name="The village", scope="the village", persp="the village that hangs one tapestry",
         mapping="lat 10 = the hall and the sisters, lat 20 = the loom, lat 30 = the seasons; lon = order",
         intro="Where the tapestries hang, and the seasons they show.",
         records=[
             ("LAT10LON1", "the hall", "A long room with one wall kept bare for a tapestry."),
             ("LAT10LON2", "Wren", "The elder sister. She begins at the bottom of things."),
             ("LAT10LON3", "Lark", "The younger. She begins at the top."),
             ("LAT20LON1", "the mother's loom", "An upright loom, warped and waiting, older than either sister."),
             ("LAT30LON1", "winter", "Bare branches, stacked wood, short days."),
             ("LAT30LON2", "spring", "Blossom, and picnics, and long light."),
         ]),
]

# ================================================= ADDENDUM 3: the blueprint

# The fifth story, locked until the grand award (all four epilogues read).
# The reader is the thirteenth record, written and dated, with no address;
# the three branches are the three ways a record finds its place in the RFCs
# this collection is built on: assigned (TTDB-RFC-0004), recovered from its
# neighbours (TTN-RFC-0010, -0011) and dreamed (TTDB-RFC-0007, -0008,
# -0009). Each lane plays the song of the book it echoes: the essay's on the
# trunk, folk where the register is, chip with the band, the shantier out in
# the voids and weaver for the other telling.
BP = dict(
    slug="blueprint", dir="blueprint", prefix="bp", title="The Blueprint Under the Map",
    audience="all ages", pacing="survey", persp="you, the thirteenth record, with no address yet",
    tokens={"a": "peg", "b": "fork", "w": "moth"},
)
BP["trunk"] = [
    st("No address", "bp_globe", "LAT90LON1",
       "Every story here is a store, and every store is a globe. Every record on a globe has an address. Your satchel holds twelve tokens, and each of them has a place. You don't.",
       wide=True, song="essay",
       variants=[
           (["peg"], "append", "Last time, you took the next free square."),
           (["fork"], "append", "Last time, the band found you a place."),
           (["moth"], "append", "Last time, you dreamed one."),
           ("all", "replace", "You have a name, a place, and a belief about where you are. They are three different things, and you can tell them apart."),
       ]),
    st("The first line", "bp_spec", "LAT10LON1",
       "A record starts with one line: where it is, when it was made, when it last changed, and what it points at. You have the middle two. The first is blank, and the last is empty."),
    st("The cursor", "bp_spec", "LAT10LON2",
       "The Cursor came by. It points at one thing at a time and remembers the last thing it pointed at. It pointed at you and summed you up in nine words or fewer: *new, unplaced, unrelated, half sure of everything.*",
       frame=["LAT10LON1", "LAT10LON2"]),
    st("One shape, four stories", "bp_globe", "LAT60LON1",
       "The Cursor showed you the grid. Latitude is the lane, and longitude is the order. Every story here walks lane 0 to a choice and splits into lanes 1, 2 and 3. Each one comes home on lane 9.",
       frame=["LAT60LON1", "LAT60LON2", "LAT60LON3", "LAT90LON1"], wide=True),
    st("Four small numbers", "bp_spec", "LAT10LON5",
       "Every record carries four small numbers: how sure, how often changed, how often asked, how lately touched. What is asked most and understood least glows hottest, and the Cursor goes there first.",
       frame=["LAT10LON5", "LAT10LON11", "LAT20LON11"]),
    st("The turning", "bp_globe", "LAT70LON2",
       "The globe turned, and you noticed. You didn't notice where it was or where it went, only the turning. That was your first percept, and it came as a pair: before, then after.",
       frame=["LAT70LON1", "LAT70LON2"]),
]
BP["choice"] = st("Where do you go?", "bp_globe", "LAT0LON1",
                  "Where do you go? Take the next free square, ask the neighbours where you are, or sleep on it.",
                  frame=["LAT0LON1", "LAT60LON1"],
                  choice={"default": "b", "options": [
                      {"key": "a", "label": "Take the next free square", "to": "LAT1LON1"},
                      {"key": "b", "label": "Ask the neighbours", "to": "LAT2LON1"},
                      {"key": "w", "label": "Sleep on it", "to": "LAT3LON1", "requires": "any"}]})
BP["branches"] = {
    "a": [
        st("Taken", "bp_globe", "LAT0LON1",
           "You asked for the first square. It was taken: the register of Hollow Ford got there first.", song="folk"),
        st("One up, one along", "bp_globe", "LAT30LON4",
           "So you stepped one up and one along. Taken. One up, one along. Taken. On the third step the square was empty, and you stood in it.",
           frame=["LAT0LON1", "LAT10LON2", "LAT20LON3", "LAT30LON4"]),
        st("Never moved", "bp_spec", "LAT10LON4",
           "An address is never moved and never given to anyone else. When you change your mind, you don't rub anything out. You write a new record and point it back.",
           frame=["LAT10LON3", "LAT10LON4"]),
        st("A name and a place", "bp_spec", "LAT10LON10",
           "The Cursor stamped you with eight letters made from what you are. That is your name. The square is where you stand. Copy you to another globe and the name goes with you, but the square might not.",
           frame=["LAT10LON4", "LAT10LON10"]),
        st("A peg in the grid", "bp_globe", "LAT30LON4",
           "You were the thirteenth record, one step north-east of the twelfth, and nothing pointed at you yet. That was enough to be found.",
           wide=True),
    ],
    "b": [
        st("The band", "bp_fleet", "LAT10LON1",
           "Past the edge of the stores, a band of small devices kept time. Nobody sent them the click. They shared a tempo and looked up at the conductor once or twice a minute.",
           frame=["LAT10LON1", "LAT10LON2", "LAT10LON3", "LAT10LON4", "LAT10LON5"], wide=True, song="chip"),
        st("What do you hear?", "bp_fleet", "LAT10LON3",
           "Each one told you what it heard: wind from the west, a bell at noon, a beep from a small robot. You had heard some of the same things. The more you shared with one, the closer you must be.",
           frame=["LAT10LON2", "LAT10LON3", "LAT10LON4", "LAT10LON5"]),
        st("Springs", "bp_fleet", "LAT30LON1",
           "So you let go. Every shared thing pulled like a spring, and every stranger pushed. The band settled into a shape, but the shape had no north.",
           frame=["LAT10LON2", "LAT10LON3", "LAT10LON4", "LAT10LON5", "LAT30LON1"]),
        st("One anchor", "bp_fleet", "LAT10LON1",
           "Then the conductor said where it was, just once. The whole shape turned and locked, and there you were, in a place nobody had given you.",
           frame=["LAT10LON1", "LAT30LON1"]),
        st("In time, in place", "bp_fleet", "LAT30LON1",
           "You kept the tempo with the others after that, a beat behind and then not behind at all. The fork in your satchel still hums on the beat.",
           wide=True),
    ],
    "w": [
        st("Replay", "bp_spec", "LAT10LON7",
           "You slept. In the dream you walked the globe a hundred times, twenty steps each time, leaning toward what mattered. The paths you kept repeating wore into a shape.",
           frame=["LAT10LON5", "LAT10LON7"], song="shantier"),
        st("Into the gap", "bp_globe", "LAT80LON1",
           "Then the dream walked off the edges, into squares nobody had written, and guessed what was there. It marked every guess: *projected*.",
           frame=["LAT80LON1", "LAT80LON2"]),
        st("The other telling", "bp_spec", "LAT10LON9",
           "A second voice told the same night differently. It didn't add more of what you knew. It moved where your not-knowing was.",
           song="weaver"),
        st("Four mornings", "bp_spec", "LAT10LON8",
           "You woke a little changed, four mornings running, one change at a time, each one checked before the next. Nothing you had been was thrown away. It was folded into the back of the book.",
           frame=["LAT10LON7", "LAT10LON8"]),
        st("Eclosion", "bp_globe", "LAT80LON1",
           "On the last morning you stood in the gap the dream had guessed: a belief about a place, marked *sure enough*. A moth climbed out of the margin and flew there with you.",
           wide=True),
    ],
}
BP["loop"] = st("Written down", "bp_spec", "LAT30LON2",
                "By morning it was all written down: one file, plain words, small enough for a five-dollar chip to read twice. The first pass finds the places, and the second reads what is there. Then the first record of the day arrived, and asked where it should go.",
                frame=["LAT30LON2", "LAT50LON1"], echo_step=23,
                variants=[(["peg"], "append", "You pointed it one step north-east."),
                          (["fork"], "append", "You counted it in."),
                          (["moth"], "append", "You had dreamed it would.")])
BP["epilogue"] = st("The blueprint", "bp_globe", "LAT90LON1",
                    "A peg, a fork and a moth. One gave you a place, one found it, and one dreamed it. Under the map of every story here is the same small grid, and now you know its three ways in. The loop is still open: someone is always arriving without an address.",
                    frame=["LAT30LON4", "LAT80LON1", "LAT90LON1"], wide=True)


def rfc(rid, title, body, conf, sal=1, edges=()):
    """One record of the spec shelf, linking to its RFC in the reader."""
    link = f"[{rid}](../RFCs/index.html?rfc={rid})"
    return (SPEC_AT[rid], title, f"{body}\n\n{link}", list(edges), (conf, sal))


# lat 10 the record, 20 the wire, 30 the device, 40 the page, 50 the grammar;
# lon is the RFC's number. conf follows each RFC's own status: stable or
# implemented high, draft middling, proposed low, experimental lowest.
SPEC_AT = {
    **{f"TTDB-RFC-{n:04d}": f"LAT10LON{n}" for n in range(1, 12)},
    **{f"TTN-RFC-{n:04d}": f"LAT20LON{n}" for n in (5, 6, 10, 11)},
    **{f"A32-RFC-{n:04d}": f"LAT30LON{n}" for n in (2, 3)},
    "TTCP-RFC-0002": "LAT40LON2",
    "TTG-RFC-0001": "LAT50LON1",
}

BP["stores"] = [
    dict(stem="bp_globe", db_id="bp-globe-001", name="The blueprint globe", scope="the grid under every story here",
         persp="the Cursor, pointing at one thing at a time",
         mapping="lat 0-30 = the first square and the stair north-east of it, lat 60 = the lanes, lat 70 = the turning, lat 80 = the gaps, lat 90 = the shape; lon = order",
         intro="The grid every story here is drawn on, and the squares a new record tries.",
         records=[
             ("LAT0LON1", "the first square", "Taken. The register of Hollow Ford stands here, and has since its first page.",
              ["echo@db:hf-register-001#LAT0LON1"]),
             ("LAT10LON2", "one up, one along", "Taken. A lantern belief glows here, 128 of 255 sure.",
              ["stepped_from@LAT0LON1", "echo@db:tt-mind-001#LAT50LON1"]),
             ("LAT20LON3", "one up, one along, again", "Taken. A grandmother's atlas lies open here, its last page torn out.",
              ["stepped_from@LAT10LON2", "echo@db:ms-atlas-001#LAT0LON1"]),
             ("LAT30LON4", "your square", "Empty until you stood in it: three steps north-east of the first square. Nothing points here yet.",
              ["stepped_from@LAT20LON3"]),
             ("LAT60LON1", "lane 0", "The trunk. Every story walks it to a choice on the seventh step.", ["next@LAT60LON2"]),
             ("LAT60LON2", "lanes 1, 2 and 3", "The branches. Each one ends on its fifth step with a token.", ["next@LAT60LON3"]),
             ("LAT60LON3", "lane 9", "Home: the loop, or for a reader holding all three tokens, the epilogue. Its next step is the first.",
              ["next@LAT60LON1"]),
             ("LAT70LON1", "the globe, before", "Facing you, at rest, the prime meridian toward you.", ["then@LAT70LON2"]),
             ("LAT70LON2", "the globe, after", "Turned. What you perceived is the edge from the last record to this one."),
             ("LAT80LON1", "a gap", "No record had ever been written here. This one is the dream's guess, marked *projected*.", [], (96, 8)),
             ("LAT80LON2", "the edge of the written squares", "Past here, nobody has written anything yet."),
             ("LAT90LON1", "the shape under every story", "Lane 0 to a choice, three lanes out, lane 9 home. Five stories, one shape.",
              ["echo@db:hf-story-001#LAT0LON7", "echo@db:tt-story-001#LAT0LON7",
               "echo@db:ms-story-001#LAT0LON7", "echo@db:tw-story-001#LAT0LON7"]),
         ]),
    dict(stem="bp_spec", db_id="bp-spec-001", name="The spec shelf", scope="the RFCs this collection is built on",
         persp="the RFCs, one record each, in plain words",
         mapping="lat 10 = the record (TTDB), 20 = the wire (TTN), 30 = the device (A32), 40 = the page (TTCP), 50 = the grammar (TTG); lon = RFC number",
         intro="One record for each RFC the blueprint walks through. Each links to the RFC itself.",
         records=[
             rfc("TTDB-RFC-0001", "The first line",
                 "A store is a Markdown file: a title, an mmpdb block, a cursor block, then records between rules. Each record opens with one line: `@LATxLONy | created | updated | relates:`.", 230),
             rfc("TTDB-RFC-0002", "The cursor",
                 "What is selected, the first one first, with a short preview of each. Questions and answers come in short tokens, small enough for a chip.", 230,
                 edges=["builds_on@LAT10LON1"]),
             rfc("TTDB-RFC-0003", "Edges point one way",
                 "`type@TARGET`, from this record to that one, and no reverse implied. A symmetric type is written on both records.", 230,
                 edges=["builds_on@LAT10LON1"]),
             rfc("TTDB-RFC-0004", "One up, one along",
                 "An address is worked out, never handed out. On a collision, `southeast_step` raises lat and lon together until the square is free, which on this globe is a step north-east. An address never moves: a revision is a new record with `revises@`.", 230,
                 edges=["builds_on@LAT10LON1"]),
             rfc("TTDB-RFC-0005", "Four small numbers",
                 "`[ew]`: conf, rev, sal, touched. EPS = sal × (255 − conf) / 255, asked a lot and understood a little.", 220,
                 edges=["builds_on@LAT10LON1"]),
             rfc("TTDB-RFC-0006", "The datum is the change",
                 "A percept is a pair, before and after, and the edge between them is what was perceived.", 160,
                 edges=["builds_on@LAT10LON3"]),
             rfc("TTDB-RFC-0007", "Replay and projection",
                 "While idle, a store dreams. A hundred walks of twenty steps, weighted by salience, find what keeps recurring, and those clusters become Locus Points: `@BELIEF:` records. Then walks step off into the gaps and guess, each guess marked `projection_flag`.", 150,
                 edges=["builds_on@LAT10LON5"]),
             rfc("TTDB-RFC-0008", "Instars",
                 "A change of life stage, seeded by a story. `@IMAGO:seed` holds the blueprint and `@META:state` the checkpoint. One instar at a time, each one checked; the old loop is archived, never deleted.", 150,
                 edges=["builds_on@LAT10LON7"]),
             rfc("TTDB-RFC-0009", "The counter-story",
                 "An account from a truly different point of view changes the shape of what a store doesn't know. One that agrees only changes how much.", 110,
                 edges=["builds_on@LAT10LON8"]),
             rfc("TTDB-RFC-0010", "A name and a place",
                 "Identity is `sid:` and eight hex digits, a hash of the record. The coordinate is only the address.", 200,
                 edges=["refines@LAT10LON4"]),
             rfc("TTDB-RFC-0011", "Noticed, not believed",
                 "Precision decides what gets noticed. Attention and feeling move what is noticed, never what is believed.", 110,
                 edges=["builds_on@LAT10LON5"]),
             rfc("TTN-RFC-0005", "Trust gravity",
                 "Trust is local. A node with more trusted edges pulls its events farther across the mesh.", 200),
             rfc("TTN-RFC-0006", "The frame",
                 "A LoRa frame opens with `0xA5` and closes with `0x5A`, each the other with every bit flipped, and a CRC-16 just before the close.", 220),
             rfc("TTN-RFC-0010", "Share the tempo",
                 "The beat is worked out, not sent. Nodes share a tempo and glance at the conductor to trim their drift, once or twice a minute. The wire carries the chart, never the click.", 220),
             rfc("TTN-RFC-0011", "Where you are, from what you hear",
                 "If two nodes perceive the same things, they are probably near each other. Springs turn the overlap into a shape, and one anchor fixes it to the globe. Experimental: the first field test came back partly negative.", 70, 200,
                 edges=["builds_on@LAT10LON6", "builds_on@LAT20LON10"]),
             rfc("A32-RFC-0002", "Read twice",
                 "On a five-dollar chip the parser reads the file twice: once at boot, to index every record in twelve bytes, then again to stream a record when it is asked for.", 230,
                 edges=["builds_on@LAT10LON1"]),
             rfc("A32-RFC-0003", "Sense, reason, act",
                 "Turn a reading into a coordinate, find the nearest record on the grid, and follow its edges.", 230,
                 edges=["builds_on@LAT30LON2"]),
             rfc("TTCP-RFC-0002", "The globe",
                 "`x = cos(lat)·sin(lon)`, `y = sin(lat)`, `z = cos(lat)·cos(lon)`. North is up, and the prime meridian faces you at rest.", 160),
             rfc("TTG-RFC-0001", "The file is the grammar",
                 "Every rule, word list and reply lives in the store. The program that reads it holds no word of any language.", 230),
         ]),
    dict(stem="bp_fleet", db_id="bp-fleet-001", name="The band", scope="a band of small devices keeping time",
         persp="you, listening",
         mapping="lat 10 = the conductor and four nodes, lat 20 = the frame, lat 30 = your place; lon = boot order",
         intro="Small devices past the edge of the stores, keeping one tempo. Each says what it hears.",
         records=[
             ("LAT10LON1", "the conductor", "First up, so it conducts. It knows where it is, and says so once, when asked.",
              ["trusted_by@LAT10LON2", "trusted_by@LAT10LON3", "trusted_by@LAT10LON4", "trusted_by@LAT10LON5"]),
             ("LAT10LON2", "a node from the ford", "Hears: water over stones, the mill wheel, a bell at noon.",
              ["seen_near@LAT10LON3", "seen_near@LAT10LON5"]),
             ("LAT10LON3", "a node from the field", "Hears: a beep from a small robot, wind from the west, a bell at noon.",
              ["seen_near@LAT10LON2", "seen_near@LAT10LON4", "seen_near@LAT10LON5"]),
             ("LAT10LON4", "a node from the sea", "Hears: gulls, wind from the west, a foghorn.",
              ["seen_near@LAT10LON3", "seen_near@LAT10LON5"]),
             ("LAT10LON5", "a node from the loom", "Hears: a shuttle going back and forth, the mill wheel, wind from the west.",
              ["seen_near@LAT10LON2", "seen_near@LAT10LON3", "seen_near@LAT10LON4"]),
             ("LAT20LON1", "0xA5", "Start of frame: `1010 0101`. Every toot on the wire opens with it.", ["complement_of@LAT20LON2"]),
             ("LAT20LON2", "0x5A", "End of frame: `0101 1010`, the start with every bit flipped.", ["complement_of@LAT20LON1"]),
             ("LAT30LON1", "your place", "Where the springs settled, nearest the node from the field, turned and fixed by one anchor. Found, not given.",
              ["seen_near@LAT10LON3", "fixed_by@LAT10LON1"]),
         ]),
]

STORIES = [HF, TT, MS, TW, BP]

# ========================================== Tootle Go: the belief deck (C.5)

# Written for children and true of nobody in particular. Lat is the theme;
# the opposite pairs sit on lat 50 and contradict each other both ways.
DECK_THEMES = [
    (10, "home", ["Socks come in pairs", "The fridge hums when it's happy",
                  "The stairs have the same number of steps every day", "Blankets are warmer on Sundays"]),
    (20, "outside", ["The sun comes up", "Rain is wet", "Clouds are slow", "The moon follows the car"]),
    (30, "friends", ["Pip is my friend", "Bolt likes puzzles", "Friends share snacks", "A wave means hello"]),
    (40, "wonder", ["Every star has a name", "Shadows are shy at noon", "Puddles are tiny skies", "Echoes answer back"]),
]
DECK_PAIRS = [
    ("It will rain today", "It won't rain today"),
    ("The cat is asleep", "The cat is awake"),
    ("The door is open", "The door is closed"),
    ("Today is a quiet day", "Today is a loud day"),
    ("Lunch will be soup", "Lunch will be noodles"),
    ("The plant grew", "The plant didn't grow"),
    ("Pip is hiding", "Pip isn't hiding"),
    ("The light is on", "The light is off"),
]


def go_deck():
    recs = []
    for lat, theme, beliefs in DECK_THEMES:
        for i, text in enumerate(beliefs, start=1):
            h = f"@LAT{lat}LON{i} | created:{T} | updated:{T} | relates: | tags:{theme}"
            recs.append(f"{h}\n\n## {text}\n\nA {theme} belief.")
    for j, (a, b) in enumerate(DECK_PAIRS):
        ia, ib = 2 * j + 1, 2 * j + 2
        for me, other, text in ((ia, ib, a), (ib, ia, b)):
            h = f"@LAT50LON{me} | created:{T} | updated:{T} | relates:contradicts@LAT50LON{other} | tags:pair"
            recs.append(f"{h}\n\n## {text}\n\nOne of an opposite pair. Hold both and a lantern grows between them.")
    assert len(recs) == 32
    hd = head("tootle-go-deck-001", "Tootle Go: the belief deck", "deck",
              "the beliefs a child can help Tootle catch", "32 beliefs in four themes and eight opposite pairs",
              "lat 10 home, 20 outside, 30 friends, 40 wonder, 50 opposite pairs; lon = order in the theme",
              "LAT20LON1", "The sun comes up",
              display={"lon_scale": 22, "lon_offset": -100, "lat_scale": 1},
              constraints=("written for young readers", "true of nobody in particular"), max_nodes=32)
    store_file("stories/tootle/go/beliefs_ttdb.md", "Tootle Go: the belief deck",
               "The beliefs that float around the room in Tootle Go. A caught belief becomes a record in\n"
               "Tootle's mind at the room coordinate where it was found; this deck only says what can float.",
               hd, recs)


if __name__ == "__main__":
    for S in STORIES:
        for s in S["stores"]:
            scene_store(S["dir"], s)
        narrative(S)
    go_deck()
