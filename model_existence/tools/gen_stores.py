# Writes the model_existence TTDB stores: narrative_ttdb.md and stores/*.md.
# Run from anywhere: python model_existence/tools/gen_stores.py
# Each record's Wikipedia sources come from wikipedia_sources.py beside it.
import os, sys

sys.dont_write_bytecode = True  # keep __pycache__ out of the site
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

from wikipedia_sources import cite_line, cite_records  # noqa: E402
T = 1797552000  # 2026-12-18 UTC


def mmpdb(db_id, name, role, perspective, scope, mapping, display=None, max_nodes=32, constraints=(), extra=()):
    lines = [
        "```mmpdb",
        f"db_id: {db_id}",
        f'db_name: "{name}"',
        "coord_increment:",
        "  lat: 10",
        "  lon: 1",
        "collision_policy: reject",
        "timestamp_kind: unix",
        "umwelt:",
        f"  umwelt_id: {db_id.rsplit('-', 1)[0]}",
        f"  role: {role}",
        f'  perspective: "{perspective}"',
        f'  scope: "{scope}"',
        "  constraints:",
    ]
    for c in constraints or ("one exhibit of the essay The map that names itself",):
        lines.append(f'    - "{c}"')
    lines += [
        "  globe:",
        "    frame: rfc-grid",
        '    origin: "@LAT0LON0"',
        f'    mapping: "{mapping}"',
        "cursor_policy:",
        "  max_preview_chars: 256",
        f"  max_nodes: {max_nodes}",
        "typed_edges:",
        "  enabled: true",
        '  syntax: "type@LATxLONy"',
        '  note: "db:<db_id> and db:<db_id>#LATxLONy targets cross into another store"',
    ]
    if display:
        lines += ["display:"] + [f"  {k}: {v}" for k, v in display.items()]
    lines += list(extra)
    lines.append("```")
    return "\n".join(lines)


def cursor(sel, preview):
    return "\n".join([
        "```cursor",
        "selected:",
        f'  - "@{sel}"',
        "preview:",
        f'  "@{sel}": "{preview}"',
        "```",
    ])


def record(rid, edges=(), tags=None, ew=None, body="", header=None):
    if header is None:
        h = f"@{rid} | created:{T} | updated:{T} | relates:" + ",".join(edges)
        if tags:
            h += f" | tags:{tags}"
    else:
        h = header
    out = [h]
    if ew is not None:
        out += ["[ew]", f"conf:{ew[0]}", "rev:0", f"sal:{ew[1]}", f"touched:{T}", "[/ew]"]
    out.append("")
    out.append(body.strip("\n"))
    return "\n".join(out)


# The card deck (ADDENDUM 2, A.1): records that stand on the globe as SVG
# cards. Keyed by store file name, then record id. Each card gets
# `tags:card` and a fenced me-card block; the glyph is its face until
# hand-drawn art exists.
CARDS = {
    "ex1_ring": {"LAT90LON1": ("idea", "∀", "TRUE IN THE RING")},
    "ex2_henkin_theory": {"LAT30LON1": ("idea", "∃", "THE ONE WHO WAS NAMED")},
    "ex6_self_reference": {"LAT70LON7": ("idea", "↻", "IT SPEAKS OF ITSELF")},
    "ex7_off_the_globe": {"LAT30LON9": ("idea", "⌀", "A WITNESS, NO PROOF")},
    "hf_register": {"LAT0LON1": ("artefact", "▤", "EVERY NAME IN TOWN"),
                    "LAT30LON2": ("artefact", "▭", "THE EMPTY LINE")},
    "hf_town": {"LAT20LON1": ("character", "⚙", "THE MAN WITH NO LINE"),
                "LAT20LON2": ("character", "✍", "THE CENSUS-TAKER")},
    "tt_fleet": {"LAT10LON1": ("character", "◎", "A SMALL ROBOT"),
                 "LAT10LON2": ("character", "♪", "TOOTLE'S FRIEND"),
                 "LAT10LON3": ("character", "⚡", "TOOTLE'S OTHER FRIEND"),
                 "LAT20LON2": ("place", "⌁", "WHERE TOOTLE CHARGES")},
    "tt_mind": {"LAT50LON1": ("idea", "✺", "NOT SURE, AND THAT'S OK")},
    "ms_atlas": {"LAT0LON1": ("artefact", "▦", "GRANDMOTHER'S"),
                 "LAT90LON1": ("artefact", "▯", "NEVER BOUND IN")},
    "ms_fog": {"LAT10LON2": ("place", "✷", "A LIGHT IN THE FOG")},
    "ms_sea": {"LAT10LON2": ("character", "⚓", "THE MAPMAKER")},
    "tw_village": {"LAT10LON2": ("character", "✿", "WOVE BLOSSOM"),
                   "LAT10LON3": ("character", "❅", "WOVE BARE BRANCHES"),
                   "LAT20LON1": ("artefact", "▥", "THEIR MOTHER'S")},
    "bp_spec": {"LAT10LON2": ("character", "☞", "ONE THING AT A TIME")},
    "bp_globe": {"LAT30LON4": ("place", "⊹", "WHERE YOU STAND"),
                 "LAT80LON1": ("idea", "☾", "THE DREAM'S GUESS")},
    "bp_fleet": {"LAT10LON1": ("character", "♩", "FIRST UP, SO IT CONDUCTS")},
}


def apply_cards(name, text):
    """Tag each carded record and close it with its me-card block."""
    deck = CARDS.get(name, {})
    for rid, (kind, glyph, tag) in deck.items():
        start = text.find(f"\n@{rid} |")
        assert start >= 0, (name, rid)
        line_end = text.index("\n", start + 1)
        header = text[start + 1:line_end]
        if " | tags:" in header:
            new = header.replace(" | tags:", " | tags:card,", 1)
        else:
            new = header + " | tags:card"
        text = text[:start + 1] + new + text[line_end:]
        end = text.find("\n\n---", start + 1)
        block = f'\n\n```me-card\nkind: {kind}\nglyph: "{glyph}"\ntag: "{tag}"\n```'
        text = text[:end] + block + text[end:]
    return text


def store(stem, title, intro, head, recs):
    recs = cite_records(stem, recs)
    text = f"# {title}\n\n{intro.strip()}\n\n{head}\n\n" + "\n\n---\n\n".join([""] + recs).lstrip("\n") + "\n\n---\n"
    text = text.replace("\n\n\n---", "\n\n---")
    text = apply_cards(os.path.basename(stem).replace("_ttdb", ""), text)
    path = os.path.join(ROOT, stem + ".md")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    print("wrote", path)


def heads(db_id, name, role, persp, scope, mapping, sel, preview, **kw):
    return mmpdb(db_id, name, role, persp, scope, mapping, **kw) + "\n\n" + cursor(sel, preview)


# --------------------------------------------------------------- narrative
STEPS = [
    ("Prologue: an address with three lives", "narrative", "LAT0LON1", None, None,
     "Every record opens with an address, `@LAT0LON1`. It is a place on a globe, a line of text, and a pair of numbers. Follow that triple life once around and you meet Gödel twice."),
    ("Truth lives in a structure", "ex1_ring", "LAT90LON1", None, None,
     "A sentence is never just true. It is true in a structure. Here is one: every node has a neighbour to its east."),
    ("The ring", "ex1_ring", "LAT10LON1", "walk", "{ from: LAT10LON1, type: east }",
     "In the ring, the walk east never ends. S1 is true here."),
    ("The line", "ex1_line", "LAT10LON5", "walk", "{ from: LAT10LON1, type: east }",
     "Same sentence, different umwelt. In the line, the walk stops at the fifth node, and S1 is false."),
    ("A theory with a promise", "ex2_henkin_theory", "LAT20LON1", None, None,
     "A theory: some node is powered, and every powered node is listening. It promises a powered node but names none."),
    ("Henkin's trick", "ex2_henkin_theory", "LAT30LON1", None, None,
     "Henkin's trick: invent a name. If anything is powered, c₁ is. A fresh name can't break a consistent theory."),
    ("Names breed names", "ex2_henkin_theory", "LAT30LON2", "walk", "{ from: LAT20LON3, type: witnessed_by }",
     "Names breed names. A sentence about c₁ asks for c₂, and the witness lane never stops growing."),
    ("The Lindenbaum walk", "ex2_henkin_theory", "LAT40LON1", None, None,
     "Now decide every sentence in turn. Each step of the Lindenbaum walk is a record; undecided sentences sit at conf 128."),
    ("Q(c₁) goes in", "ex2_henkin_theory", "LAT40LON2", None, None,
     "Q(c₁) goes in. The axioms force it, and its conf rises to 255."),
    ("¬Q(c₁) is refused", "ex2_henkin_theory", "LAT40LON3", None, None,
     "¬Q(c₁) is refused. It stays at 128 and points at the step that ruled it out."),
    ("Two walkers", "ex2_henkin_theory", "LAT40LON4", "split", "{ a: 40, b: 45 }",
     "Nothing settles P(c₂). Two walkers with different orders choose differently, and both stay consistent. Remember this split."),
    ("A model made of names", "ex3_term_model", "LAT10LON1", None, None,
     "Build the model from the names themselves. Its things are c₁, c₂, and so on."),
    ("The truth lemma", "ex3_term_model", "LAT90LON1", None, None,
     "The truth lemma: a sentence is true in this model exactly when it is in the theory. That is Model Existence, and Completeness follows."),
    ("Every finite window", "ex4_finite_window", "LAT20LON0", "window", "{ max_nodes: 6 }",
     "The cursor never sees the whole store. Every finite window here has a model."),
    ("A nonstandard number", "ex4_finite_window", "LAT50LON1", "window", "{ max_nodes: 6 }",
     "So the whole infinite list has one, and in it c is larger than every numeral. A nonstandard number."),
    ("Coordinates are numbers", "ex5_coded_store", "LAT70LON7", None, None,
     "Turn the map around: coordinates are numbers. ⟨70, 7⟩ = 3010. Text becomes arithmetic."),
    ("A proof is a number", "ex5_coded_store", "LAT40LON4", "walk", "{ from: LAT40LON4, type: derived_from }",
     "A proof is a chain of records, and its code is a number. Checking it is pure bookkeeping."),
    ("A record about itself", "ex6_self_reference", "LAT70LON7", None, None,
     "Now a record about itself. No chain ends here, so what it says is true."),
    ("Derived and false", "ex6_self_reference", "LAT70LON7", "add_edge", "{ from: LAT70LON7, type: derived_from, to: LAT40LON4 }",
     "Add a chain into it, and G is derived and false. A sound store can never derive G."),
    ("Self-reference from substitution", "ex6_self_reference", "LAT70LON6", None, None,
     "Arithmetic has no word for \"this\". Gödel built self-reference from substitution, and the sentence is neither provable nor refutable."),
    ("Arithmetic plus ¬G", "ex7_off_the_globe", "LAT70LON7", "fog", None,
     "So arithmetic plus ¬G is consistent and has a model. In it, something proves G."),
    ("A proof past every numeral", "ex7_off_the_globe", "LAT40LON9", "parser_reject", None,
     "That proof sits at a longitude past every numeral. The parser refuses to read it, and that refusal is the ordinary numbers speaking."),
    ("Not a coordinate, a name", "ex7_off_the_globe", "LAT30LON9", None, None,
     "It has a name after all: a Henkin witness, c_G, from the lane where the loop began. Not a coordinate, a name."),
    ("Epilogue: no store vouches for itself", "narrative", "LAT0LON24", None, None,
     "Completeness belongs to the logic, incompleteness to the theory. No store can vouch for itself. Once more around?"),
]

# The essay's score (loop_stories_ADDENDUM_1.md, section A). The bars pace
# the steps in focus mode. Like the four stories (gen_stories.py, FIT), the
# essay is fitted to its song: the loop runs from the first note to the
# last, and the bars are paced so all 157 last exactly that long, so a pass
# ends as the song does. The song keeps no steady beat, so the score gives
# no first downbeat and the globe does not pulse.
STEP_BARS = [13, 6, 7, 7, 6, 6, 7, 6, 6, 6, 7] + [6] * 12 + [8]
assert len(STEP_BARS) == len(STEPS) and sum(STEP_BARS) == 157
LOOP = (0.45, 274.1)
SCORE = [
    "score:",
    "  song: ../sounds/hello_you_why.MP3",
    f"  loop_s: [{LOOP[0]}, {LOOP[1]}]",
    f"  bpm: {round(157 * 4 * 60 / (LOOP[1] - LOOP[0]), 3)}",
    "  beats_per_bar: 4",
    "  bars: 157",
    "  sections: { act1: [0, 77], act2: [77, 137], return: [137, 149], loop: [149, 157] }",
    "  pacing: exhibit",
]
# The parser's refusal is read, not watched: record focus for the whole step.
STEP_SHOTS = {22: ["{ bars: 6, focus: record, reveal: lines }"]}
STORY_LINKS = ("Four stories walk the same loop: [The Census of Hollow Ford](?story=hollow-ford) · "
               "[Tootle and the Lantern Belief](?story=tootle) · "
               "[The Mapmaker of the Unfinished Sea](?story=mapmaker) · [The Two Weavers](?story=weavers)")
# Shown once a reader has reached the epilogue of all four stories.
EPILOGUES_SEEN = "Four stories, every way each one could go. The loop is still open."
# Shown once the blueprint's epilogue has been reached as well.
BLUEPRINT_SEEN = "Four stories, every way each one could go, and a fifth that was yours. The loop is still open."

recs = []
n = len(STEPS)
for i, (title, st, rec, action, args, narration) in enumerate(STEPS, start=1):
    nxt = i % n + 1
    block = ["```me-step", f"store: {'narrative' if st == 'narrative' else st}", f"record: {rec}",
             f"bars: {STEP_BARS[i - 1]}"]
    if action:
        block.append(f"action: {action}")
    if args:
        block.append(f"action_args: {args}")
    if i in STEP_SHOTS:
        block.append("shots:")
        block += [f"  - {shot}" for shot in STEP_SHOTS[i]]
    block.append("```")
    extra = ""
    variant = ""
    if i == n:
        extra = f"{STORY_LINKS}\n\n"
        variant = "\n\n" + "\n".join(["```me-variant", "when: [epilogues]", "mode: append",
                                         f'text: "{EPILOGUES_SEEN}"', "```"])
        # And once the blueprint's epilogue is read too (ADDENDUM 3).
        variant += "\n" + "\n".join(["```me-variant", "when: [epilogues, blueprint]", "mode: append",
                                     f'text: "{BLUEPRINT_SEEN}"', "```"])
    body = f"## {title}\n\n{narration}\n\n{extra}{cite_line(i)}\n\n" + "\n".join(block) + variant
    recs.append(record(f"LAT0LON{i}", [f"next@LAT0LON{nxt}"], body=body))

store("narrative_ttdb", "The map that names itself: the walk",
      "The walk through the essay as a TTDB store. Each record is one step on lane 0; its\n"
      "`me-step` block names the exhibit store and record to show. Steps are joined by\n"
      "`next@` edges and the last points back at the first, so the loop is data.",
      heads("me-narrative-001", "The map that names itself: the walk", "narrative",
            "a reader walking the essay one step at a time",
            "24 steps, one per beat of the essay, looping",
            "lat 0 = the walk, lon = step number",
            "LAT0LON1", "Prologue: an address with three lives",
            display={"lon_scale": 14, "lon_offset": -168, "lat_scale": 1}, max_nodes=24, extra=SCORE),
      recs)

# ------------------------------------------------------------- exhibit 1
def ring_or_line(ring):
    recs = []
    for k in range(1, 6):
        if k < 5:
            edges, line, sent = [f"east@LAT10LON{k + 1}"], f"east(n{k}, n{k + 1})", f"Its eastern neighbour is node {k + 1}."
        elif ring:
            edges, line, sent = ["east@LAT10LON1"], "east(n5, n1)", "Its eastern neighbour is node 1: the ring closes."
        else:
            edges, line, sent = [], "¬∃y east(n5, y)", "Nothing lies east of node 5: the line ends here."
        recs.append(record(f"LAT10LON{k}", edges, body=f"## node {k}\n\n`{line}`\n\n{sent}"))
    recs.append(record("LAT90LON1", [], body="## S1\n\n`∀x ∃y east(x, y)`\n\nEvery node has a neighbour to its east."))
    return recs

for ring in (True, False):
    stem = "stores/ex1_ring_ttdb" if ring else "stores/ex1_line_ttdb"
    shape = "ring" if ring else "line"
    store(stem, f"Exhibit 1{'a' if ring else 'b'}: the {shape}",
          f"Five nodes joined by `east@` edges, {'closed into a ring' if ring else 'left open as a line'},"
          "\nand one sentence, S1, to be judged true or false in this structure.",
          heads(f"me-{shape}-001", f"Exhibit 1{'a' if ring else 'b'}: the {shape}", "structure",
                f"five nodes arranged as a {shape}", "one structure for the sentence S1",
                "lat 10 = nodes, lon = node number; lat 90 = sentences",
                "LAT90LON1", "S1: every node has a neighbour to its east",
                display={"lon_scale": 60, "lon_offset": -180, "lat_scale": 1}, max_nodes=8),
          ring_or_line(ring))

# ------------------------------------------------------------- exhibit 2
M = "db:me-henkin-model-001"
ex2 = [
    record("LAT10LON1", [], body="## symbol P\n\n`P(x)`: x is powered\n\nA one-place predicate in the signature."),
    record("LAT10LON2", [], body="## symbol Q\n\n`Q(x)`: x is listening\n\nA second one-place predicate."),
    record("LAT10LON3", [], body="## symbol east\n\n`east(x, y)`\n\nA two-place relation: y lies east of x."),
    record("LAT10LON4", [], ew=(128, 0), body="## sentence Q(c₁)\n\n`Q(c₁)`\n\nA sentence the walk will have to decide. Until it does, it sits at conf 128."),
    record("LAT20LON1", ["witnessed_by@LAT30LON1", f"satisfied_in@{M}"], tags="axiom",
           body="## A1\n\n`∃x P(x)`\n\nSome node is powered. An axiom that promises a thing without naming it."),
    record("LAT20LON2", [f"satisfied_in@{M}"], tags="axiom",
           body="## A2\n\n`∀x (P(x) → Q(x))`\n\nEvery powered node is listening. An axiom."),
    record("LAT20LON3", ["witnessed_by@LAT30LON2"],
           body="## added: ∃y east(c₁, y)\n\n`∃y east(c₁, y)`\n\nA sentence about c₁, added along the way. It asks for a second name."),
    record("LAT30LON1", ["witness_for@LAT20LON1"],
           body="## Witness c₁\n\n`∃x P(x) → P(c₁)`\n\nIf anything is powered, c₁ is. A fresh name cannot make a consistent theory inconsistent."),
    record("LAT30LON2", ["witness_for@LAT20LON3"],
           body="## Witness c₂\n\n`∃y east(c₁, y) → east(c₁, c₂)`\n\nThe sentence about c₁ gets a name of its own: c₂."),
    record("LAT40LON1", ["extends@LAT20LON1"],
           body="## Γ₁\n\n`Γ₁ = {A1, A2} ∪ {witnesses}`\n\nThe axioms with their witnesses. The Lindenbaum walk starts here."),
    record("LAT40LON2", ["extends@LAT40LON1", "decides@LAT10LON4", f"satisfied_in@{M}"], ew=(255, 0),
           body="## Γ₂ = Γ₁ ∪ {Q(c₁)}\n\n`A1, A2, c₁ ⊢ Q(c₁)`\n\nForced by A1, A2 and the witness c₁, so it goes in at conf 255."),
    record("LAT40LON3", ["contradicts@LAT40LON2"], ew=(128, 0),
           body="## ¬Q(c₁) refused\n\n`Γ₂ ∪ {¬Q(c₁)} ⊢ ⊥`\n\nAdding it would contradict Γ₂, so it stays undecided at 128."),
    record("LAT40LON4", ["extends@LAT40LON2"], ew=(255, 0),
           body="## walker A takes P(c₂)\n\n`Γ₃ᴬ = Γ₂ ∪ {P(c₂)}`\n\nNothing forces P(c₂) either way. Walker A, in its order, takes it."),
    record("LAT45LON4", ["extends@LAT40LON2"], ew=(255, 0),
           body="## walker B takes ¬P(c₂)\n\n`Γ₃ᴮ = Γ₂ ∪ {¬P(c₂)}`\n\nWalker B, in another order, takes the negation. Both stay consistent."),
]
store("stores/ex2_henkin_theory_ttdb", "Exhibit 2: a Henkin theory",
      "A theory, its Henkin witnesses, and the Lindenbaum walk that decides every sentence.",
      heads("me-henkin-theory-001", "Exhibit 2: a Henkin theory", "theory",
            "a theory being completed one sentence at a time",
            "signature, axioms, witnesses and the Lindenbaum walk",
            "lat 10 signature, 20 axioms, 30 witnesses, 40 walker A, 45 walker B; lon = order",
            "LAT20LON1", "A1: some node is powered",
            display={"lon_scale": 18, "lon_offset": -60, "lat_scale": 1}, max_nodes=16),
      ex2)

# ------------------------------------------------------------- exhibit 3
H = "db:me-henkin-theory-001"
ex3 = [
    record("LAT10LON1", [f"named_by@{H}#LAT30LON1"],
           body="## c₁\n\n`P(c₁), Q(c₁)`\n\nThe first thing in the model is the name c₁ itself. It is powered and listening."),
    record("LAT10LON2", [f"named_by@{H}#LAT30LON2"],
           body="## c₂\n\n`east(c₁, c₂)`\n\nThe second thing is the name c₂, and east(c₁, c₂) holds."),
    record("LAT90LON1", [f"satisfied_in@{H}#LAT20LON1", f"satisfied_in@{H}#LAT20LON2", f"satisfied_in@{H}#LAT40LON2"],
           body="## truth lemma\n\n```math\n\\mathcal{M} \\models \\varphi \\iff \\varphi \\in \\Gamma^{*}\n```\n\n"
                "A sentence is true in the model of names exactly when the completed theory contains it."),
]
store("stores/ex3_term_model_ttdb", "Exhibit 3: the model made of names",
      "The term model: its things are the Henkin names of exhibit 2.",
      heads("me-henkin-model-001", "Exhibit 3: the model made of names", "model",
            "a structure built from the theory's own names",
            "the term model and its truth lemma",
            "lat 10 = things (names), lon = name index; lat 90 = lemmas",
            "LAT10LON1", "c₁: the first name, now a thing",
            display={"lon_scale": 40, "lon_offset": -60, "lat_scale": 1}, max_nodes=8),
      ex3)

# ------------------------------------------------------------- exhibit 4
ex4 = [record("LAT20LON0", [], body="## generator\n\n`{ c > n : n ∈ ℕ }`\n\nOne axiom for every numeral: c > 0, c > 1, c > 2, and on without end.")]
for k in range(1, 10):
    ex4.append(record(f"LAT20LON{k}", ["instance_of@LAT20LON0"],
                      body=f"## c > {k}\n\n`c > {k}`\n\nInstance {k} of the generator, written out."))
ex4.append(record("LAT50LON1", ["satisfies@LAT20LON0"],
                  body="## c, nonstandard\n\n`c > n` for every numeral n\n\nA number above every numeral. No finite window rules it out, so the whole list has it."))
store("stores/ex4_finite_window_ttdb", "Exhibit 4: the finite window",
      "Compactness: the cursor only ever sees a finite window, and every finite window has a model.",
      heads("me-window-001", "Exhibit 4: the finite window", "compactness",
            "a cursor that never sees more than six records",
            "an infinite list of axioms, nine written out",
            "lat 20 = axioms c > n, lon = n; lat 50 = the nonstandard element",
            "LAT20LON0", "the generator: c > n for every n",
            display={"lon_scale": 10, "lon_offset": -45, "lat_scale": 1}, max_nodes=6),
      ex4)

# --------------------------------------------------------- exhibits 5, 6
def arithmetic():
    return [
        record("LAT20LON1", [], tags="axiom", body="## axiom 1\n\n`∀x ¬(S(x) = 0)`\n\nZero is no number's successor."),
        record("LAT20LON2", [], tags="axiom", body="## axiom 2\n\n`∀x ∀y (S(x) = S(y) → x = y)`\n\nDifferent numbers have different successors."),
        record("LAT20LON3", [], tags="axiom", body="## axiom 3\n\n`∀x (x + 0 = x)`\n\nAdding zero changes nothing."),
        record("LAT40LON1", ["derived_from@LAT20LON3"], body="## step 1\n\n`0 + 0 = 0`\n\nAxiom 3 at x = 0."),
        record("LAT40LON2", ["derived_from@LAT40LON1"], body="## step 2\n\n`S(0 + 0) = S(0)`\n\nEquals have equal successors."),
        record("LAT40LON3", ["derived_from@LAT40LON2"], body="## step 3\n\n`S(0) + 0 = S(0)`\n\nAxiom 3 again, at x = S(0)."),
        record("LAT40LON4", ["derived_from@LAT40LON3"], body="## theorem\n\n`S(0 + 0) = S(0) + 0`\n\nThe end of a four-step chain back to the axioms."),
    ]

ex5 = arithmetic() + [record("LAT70LON7", [],
    body="## Cantor code\n\n`⟨70, 7⟩ = 3010`\n\nThis record's own coordinates, folded into one number.\n\n"
         "```math\n\\langle x, y \\rangle = \\frac{(x + y)(x + y + 1)}{2} + y\n```")]
store("stores/ex5_coded_store_ttdb", "Exhibit 5: the coded store",
      "Coordinates are numbers: every record, edge and chain can be coded in arithmetic.",
      heads("me-coded-001", "Exhibit 5: the coded store", "arithmetization",
            "a store read as arithmetic",
            "three axioms, a four-step chain, and one Cantor code",
            "lat 20 axioms, 40 chain, 70 codes; lon = order",
            "LAT70LON7", "⟨70, 7⟩ = 3010",
            display={"lon_scale": 20, "lon_offset": -80, "lat_scale": 1}, max_nodes=16),
      ex5)

ex6 = arithmetic() + [
    record("LAT70LON6", [],
           body="## template\n\n`Sub(n, m)`: put the code m into the free slot of formula n\n\n"
                "Arithmetic has no word for \"this\", but it can substitute a formula's own code into itself.\n\n"
                "```math\n\\vdash G \\leftrightarrow \\neg \\mathrm{Prov}(\\ulcorner G \\urcorner)\n```"),
    record("LAT70LON7", ["built_from@LAT70LON6"], ew=(128, 0),
           body="## G\n\nNo chain of derived_from edges in this store ends at @LAT70LON7.\n\n"
                "A record about itself, made by the template. If no chain ends here, what it says is true."),
]
store("stores/ex6_self_reference_ttdb", "Exhibit 6: self-reference",
      "The coded store plus one record that talks about its own address.",
      heads("me-self-ref-001", "Exhibit 6: self-reference", "incompleteness",
            "a store that can talk about its own chains",
            "arithmetic, a proof chain, the diagonal template and G",
            "lat 20 axioms, 40 chain, 70 self-reference; lon = order",
            "LAT70LON7", "G: no chain ends here",
            display={"lon_scale": 20, "lon_offset": -80, "lat_scale": 1}, max_nodes=16),
      ex6)

# ------------------------------------------------------------- exhibit 7
ex7 = [
    record("LAT20LON1", [], tags="axiom", body="## arithmetic\n\n`PA`\n\nThe ordinary axioms of arithmetic."),
    record("LAT20LON2", [], tags="axiom", body="## ¬G\n\n`¬G`\n\nAdded: G is false. Since G is unprovable, this is still consistent."),
    record("LAT70LON7", ["derived_from@LAT40LON9"],
           body="## G\n\nNo chain of derived_from edges in this store ends at @LAT70LON7.\n\n"
                "In this model a chain does end here, but it starts somewhere no numeral reaches."),
    record("LAT40LON9", ["derived_from@LAT40LON8"],
           body="## step\n\n`… ⊢ G`\n\nThe last step of a proof of G."),
    record("LAT40LON8", ["derived_from@LAT40LON…"],
           body="## step\n\n`… ⊢ …`\n\nIts premise sits at a longitude no numeral reaches. The edge is reported, not dropped."),
    record(None, header="@LAT40LON… | … | relates:proves@LAT70LON7",
           body="## the proof\n\nA proof of G of nonstandard length: longer than every numeral."),
    record("LAT30LON9", ["witness_for@LAT70LON7"],
           body="## witness c_G\n\n`c_G`\n\nA Henkin name for the proof that has no coordinate, from the witness lane where the loop began."),
]
store("stores/ex7_off_the_globe_ttdb", "Exhibit 7: off the globe",
      "A model of arithmetic plus ¬G. Its proof of G runs off the edge of the map.",
      heads("me-off-globe-001", "Exhibit 7: off the globe", "nonstandard-model",
            "a model in which something proves G",
            "arithmetic plus ¬G, and a chain that runs off the globe",
            "lat 20 axioms, 30 witnesses, 40 chain, 70 G; lon = order, past every numeral at the end",
            "LAT70LON7", "G, with a chain into it from off the globe",
            display={"lon_scale": 20, "lon_offset": -120, "lat_scale": 1}, max_nodes=16),
      ex7)
