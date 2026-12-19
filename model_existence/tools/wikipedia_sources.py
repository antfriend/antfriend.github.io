# Wikipedia sources for the model_existence stores, used by gen_stores.py.
# CITES: the 24 walk steps, by step number. EX_CITES: every exhibit record,
# by store and record id; gen_stores.py stops if an exhibit record has none.
# Each line names the article, and the section after a colon where it has one.
W = "https://en.wikipedia.org/wiki/"
GN = ("Gödel numbering", W + "G%C3%B6del_numbering")
GIT = ("Gödel's incompleteness theorems", W + "G%C3%B6del%27s_incompleteness_theorems")
GIT1 = ("Gödel's incompleteness theorems: the first theorem", W + "G%C3%B6del%27s_incompleteness_theorems#First_incompleteness_theorem")
GIT2 = ("Gödel's incompleteness theorems: the second theorem", W + "G%C3%B6del%27s_incompleteness_theorems#Second_incompleteness_theorem")
GCT = ("Gödel's completeness theorem", W + "G%C3%B6del%27s_completeness_theorem")
GCT_ME = ("Gödel's completeness theorem: the model existence theorem", W + "G%C3%B6del%27s_completeness_theorem#Model_existence_theorem")
GCT_P = ("Gödel's completeness theorem: Henkin's proof", W + "G%C3%B6del%27s_completeness_theorem#Proofs")
GCT_INC = ("Gödel's completeness theorem: relationship to the incompleteness theorems", W + "G%C3%B6del%27s_completeness_theorem#Relationship_to_the_incompleteness_theorems")
STR = ("Structure (mathematical logic)", W + "Structure_%28mathematical_logic%29")
SAT_REL = ("Structure (mathematical logic): the satisfaction relation", W + "Structure_%28mathematical_logic%29#Satisfaction_relation")
MT = ("Model theory", W + "Model_theory")
SAT = ("Satisfiability", W + "Satisfiability")
TH = ("Theory (mathematical logic)", W + "Theory_%28mathematical_logic%29")
EQ = ("Existential quantification", W + "Existential_quantification")
LH = ("Leon Henkin", W + "Leon_Henkin")
WIT = ("Witness (mathematics)", W + "Witness_%28mathematics%29")
LL = ("Lindenbaum's lemma", W + "Lindenbaum%27s_lemma")
CON = ("Consistency", W + "Consistency")
CT = ("Complete theory", W + "Complete_theory")
TA = ("Term algebra", W + "Term_algebra")
CPT = ("Compactness theorem", W + "Compactness_theorem")
NSA = ("Non-standard model of arithmetic", W + "Non-standard_model_of_arithmetic")
CPF = ("Pairing function: the Cantor pairing function", W + "Pairing_function#Cantor_pairing_function")
PRF = ("Primitive recursive function", W + "Primitive_recursive_function")
SND = ("Soundness", W + "Soundness")
DL = ("Diagonal lemma", W + "Diagonal_lemma")
OMEGA = ("ω-consistent theory", W + "%CE%A9-consistent_theory")
SR = ("Self-reference", W + "Self-reference")

CITES = {
    1: [GN, GIT],
    2: [STR, MT],
    3: [SAT_REL],
    4: [SAT_REL, SAT],
    5: [TH, EQ],
    6: [GCT_P, LH],
    7: [WIT, GCT_P],
    8: [LL],
    9: [LL, CT],
    10: [CON, LL],
    11: [CT, LL],
    12: [TA, GCT_P],
    13: [GCT_ME, GCT],
    14: [CPT],
    15: [CPT, NSA],
    16: [CPF, GN],
    17: [GN, PRF],
    18: [GIT1, SR],
    19: [SND, GIT1],
    20: [DL, GIT1],
    21: [GCT, NSA, OMEGA],
    22: [NSA, OMEGA],
    23: [WIT, NSA],
    24: [GCT_INC, GIT2],
}

def cite_line(i):
    return "Wikipedia: " + " · ".join(f"[{label}]({url})" for label, url in CITES[i])

# ------------------------------------------------------------ exhibits
BIN = ("Binary relation", W + "Binary_relation")
SENT = ("Sentence (mathematical logic)", W + "Sentence_%28mathematical_logic%29")
UQ = ("Universal quantification", W + "Universal_quantification")
SIG = ("Signature (logic)", W + "Signature_%28logic%29")
PRED = ("Predicate (logic)", W + "Predicate_%28logic%29")
LC = ("Logical consequence", W + "Logical_consequence")
HS = ("Herbrand structure", W + "Herbrand_structure")
AXS = ("Axiom schema", W + "Axiom_schema")
PA = ("Peano axioms", W + "Peano_axioms")
RA = ("Robinson arithmetic", W + "Robinson_arithmetic")
FP = ("Formal proof", W + "Formal_proof")

def _ex1(ring):
    d = {f"LAT10LON{k}": [STR, BIN] for k in range(1, 5)}
    d["LAT10LON5"] = [STR, BIN] if ring else [STR, EQ]
    d["LAT90LON1"] = [SENT, UQ, SAT_REL]
    return d

_ARITH = {
    "LAT20LON1": [PA, RA], "LAT20LON2": [PA, RA], "LAT20LON3": [PA, RA],
    "LAT40LON1": [FP, PA], "LAT40LON2": [FP, PA], "LAT40LON3": [FP, PA], "LAT40LON4": [FP, PA],
}

EX_CITES = {
    "stores/ex1_ring_ttdb": _ex1(True),
    "stores/ex1_line_ttdb": _ex1(False),
    "stores/ex2_henkin_theory_ttdb": {
        "LAT10LON1": [SIG, PRED], "LAT10LON2": [SIG, PRED], "LAT10LON3": [SIG, BIN],
        "LAT10LON4": [SENT, LL],
        "LAT20LON1": [TH, EQ], "LAT20LON2": [TH, UQ],
        "LAT20LON3": [WIT, GCT_P], "LAT30LON1": [WIT, GCT_P], "LAT30LON2": [WIT, GCT_P],
        "LAT40LON1": [LL, GCT_P], "LAT40LON2": [LL, LC], "LAT40LON3": [CON, LL],
        "LAT40LON4": [CT, LL], "LAT45LON4": [CT, LL],
    },
    "stores/ex3_term_model_ttdb": {
        "LAT10LON1": [TA, HS], "LAT10LON2": [TA, HS], "LAT90LON1": [GCT_ME, TA],
    },
    "stores/ex4_finite_window_ttdb": dict(
        [("LAT20LON0", [CPT, AXS])] + [(f"LAT20LON{k}", [CPT, AXS]) for k in range(1, 10)]
        + [("LAT50LON1", [NSA, CPT])]),
    "stores/ex5_coded_store_ttdb": {**_ARITH, "LAT70LON7": [CPF, GN]},
    "stores/ex6_self_reference_ttdb": {**_ARITH, "LAT70LON6": [DL, GN], "LAT70LON7": [GIT1, SR]},
    "stores/ex7_off_the_globe_ttdb": {
        "LAT20LON1": [PA], "LAT20LON2": [GIT1, OMEGA], "LAT70LON7": [NSA, OMEGA],
        "LAT40LON9": [NSA, FP], "LAT40LON8": [NSA, FP], "LAT40LON…": [NSA, FP],
        "LAT30LON9": [WIT, NSA],
    },
}

def cite_records(stem, recs):
    table = EX_CITES.get(stem)
    if not table:
        return recs
    out = []
    for r in recs:
        rid = r.split(" ", 1)[0].lstrip("@")
        cites = table.pop(rid, None)
        if cites:
            r = r.rstrip("\n") + "\n\nWikipedia: " + " · ".join(f"[{l}]({u})" for l, u in cites)
        out.append(r)
    assert not table, (stem, "uncited ids", list(table))
    return out
