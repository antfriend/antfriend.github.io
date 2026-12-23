/* model_existence/books.js — books, steps, paths and the score.

   The essay and the four loop stories are books. A book is a narrative
   store whose records are steps, plus the scene stores the steps point
   into. Steps form a graph: a trunk, a choice, branches that end, and a
   loop step whose next@ closes the circle. Everything here is pure, so the
   validator can run in node as well as on the page. */

import { normId } from "./ttdb_core.js";

const ESSAY_STORES = {
  ex1_ring: "stores/ex1_ring_ttdb.md",
  ex1_line: "stores/ex1_line_ttdb.md",
  ex2_henkin_theory: "stores/ex2_henkin_theory_ttdb.md",
  ex3_term_model: "stores/ex3_term_model_ttdb.md",
  ex4_finite_window: "stores/ex4_finite_window_ttdb.md",
  ex5_coded_store: "stores/ex5_coded_store_ttdb.md",
  ex6_self_reference: "stores/ex6_self_reference_ttdb.md",
  ex7_off_the_globe: "stores/ex7_off_the_globe_ttdb.md",
};

export const STORY_SLUGS = ["hollow-ford", "tootle", "mapmaker", "weavers"];

/* Stories past the four (ADDENDUM 3). Each opens with the award its book's
   `locked` names, and none counts toward the grand award, which is what
   opens the blueprint: counting it would lock it behind itself. */
export const BONUS_SLUGS = ["blueprint"];

/* Paths are relative to model_existence/. A slot is a place in the orbit:
   `stems` are stores (two stems make a twin pair), `book` leads to another
   book, and `href` leaves the page. */
export const BOOKS = {
  essay: {
    slug: "essay",
    title: "The map that names itself",
    dir: "",
    narrative: "narrative_ttdb.md",
    narrativeStem: "narrative",
    stores: ESSAY_STORES,
    defaultFrame: "neighbours",
    slots: [
      { badge: "N", stems: ["narrative"] },
      { badge: "1", stems: ["ex1_ring", "ex1_line"], labels: { ex1_ring: "the ring", ex1_line: "the line" } },
      { badge: "2", stems: ["ex2_henkin_theory"] },
      { badge: "3", stems: ["ex3_term_model"] },
      { badge: "4", stems: ["ex4_finite_window"] },
      { badge: "5", stems: ["ex5_coded_store"] },
      { badge: "6", stems: ["ex6_self_reference"] },
      { badge: "7", stems: ["ex7_off_the_globe"] },
      { badge: "H", book: "hollow-ford" },
      { badge: "T", book: "tootle" },
      { badge: "M", book: "mapmaker" },
      { badge: "W", book: "weavers" },
      { badge: "B", book: "blueprint" },
    ],
  },
  "hollow-ford": {
    slug: "hollow-ford",
    title: "The Census of Hollow Ford",
    dir: "stories/hollow_ford/",
    narrative: "story_ttdb.md",
    narrativeStem: "hf_story",
    stores: { hf_register: "hf_register_ttdb.md", hf_town: "hf_town_ttdb.md", hf_valley: "hf_valley_ttdb.md" },
    glyphs: { scrap: "✂", pen: "✒", margin: "❘" },
    items: { scrap: "hf/scrap_item", pen: "hf/pen", margin: "hf/margin" },
    slots: [
      { badge: "E", book: "essay" },
      { badge: "S", stems: ["hf_story"] },
      { badge: "R", stems: ["hf_register"] },
      { badge: "T", stems: ["hf_town"] },
      { badge: "V", stems: ["hf_valley"] },
    ],
  },
  tootle: {
    slug: "tootle",
    title: "Tootle and the Lantern Belief",
    dir: "stories/tootle/",
    narrative: "story_ttdb.md",
    narrativeStem: "tt_story",
    stores: { tt_fleet: "tt_fleet_ttdb.md", tt_mind: "tt_mind_ttdb.md", tt_storm: "tt_storm_ttdb.md" },
    glyphs: { spark: "✦", lantern: "✺", name: "✎" },
    items: { spark: "tt/spark", lantern: "tt/lantern", name: "tt/name" },
    slots: [
      { badge: "E", book: "essay" },
      { badge: "S", stems: ["tt_story"] },
      { badge: "F", stems: ["tt_fleet"] },
      { badge: "M", stems: ["tt_mind"] },
      { badge: "N", stems: ["tt_storm"] },
      { badge: "G", href: "stories/tootle/go/index.html", label: "Tootle Go" },
    ],
  },
  mapmaker: {
    slug: "mapmaker",
    title: "The Mapmaker of the Unfinished Sea",
    dir: "stories/mapmaker/",
    narrative: "story_ttdb.md",
    narrativeStem: "ms_story",
    stores: { ms_atlas: "ms_atlas_ttdb.md", ms_sea: "ms_sea_ttdb.md", ms_fog: "ms_fog_ttdb.md" },
    glyphs: { vial: "⚱", light: "☼", ring: "◯" },
    items: { vial: "ms/vial", light: "ms/light", ring: "ms/ring" },
    slots: [
      { badge: "E", book: "essay" },
      { badge: "S", stems: ["ms_story"] },
      { badge: "A", stems: ["ms_atlas"] },
      { badge: "L", stems: ["ms_sea"] },
      { badge: "F", stems: ["ms_fog"] },
    ],
  },
  weavers: {
    slug: "weavers",
    title: "The Two Weavers",
    dir: "stories/weavers/",
    narrative: "story_ttdb.md",
    narrativeStem: "tw_story",
    stores: { tw_hem: "tw_hem_ttdb.md", tw_collar: "tw_collar_ttdb.md", tw_village: "tw_village_ttdb.md" },
    glyphs: { thread: "〰", knot: "∞", loom: "▥" },
    items: { thread: "tw/thread", knot: "tw/knot", loom: "tw/loom_item" },
    twins: { a: "tw_hem", b: "tw_collar" },
    slots: [
      { badge: "E", book: "essay" },
      { badge: "S", stems: ["tw_story"] },
      { badge: "L", stems: ["tw_hem", "tw_collar"], labels: { tw_hem: "from the hem", tw_collar: "from the collar" } },
      { badge: "V", stems: ["tw_village"] },
    ],
  },
  blueprint: {
    slug: "blueprint",
    title: "The Blueprint Under the Map",
    dir: "stories/blueprint/",
    narrative: "story_ttdb.md",
    narrativeStem: "bp_story",
    stores: { bp_globe: "bp_globe_ttdb.md", bp_spec: "bp_spec_ttdb.md", bp_fleet: "bp_fleet_ttdb.md" },
    glyphs: { peg: "⊹", fork: "♩", moth: "☾" },
    items: { peg: "bp/peg", fork: "bp/fork", moth: "bp/moth" },
    // Closed until the reader holds this award: the grand award, for
    // reading all four stories' epilogues.
    locked: "site:grand",
    slots: [
      { badge: "E", book: "essay" },
      { badge: "S", stems: ["bp_story"] },
      { badge: "G", stems: ["bp_globe"] },
      { badge: "R", stems: ["bp_spec"] },
      { badge: "F", stems: ["bp_fleet"] },
      { badge: "↗", href: "../RFCs/index.html", label: "The RFCs" },
    ],
  },
};

/* Every store of every book, stem -> path relative to model_existence/. */
export function storePaths() {
  const out = {};
  Object.values(BOOKS).forEach((book) => {
    out[book.narrativeStem] = book.dir + book.narrative;
    Object.entries(book.stores).forEach(([stem, path]) => { out[stem] = book.dir + path; });
  });
  return out;
}

export function bookOfStem(stem) {
  return Object.values(BOOKS).find((b) => b.narrativeStem === stem || Object.prototype.hasOwnProperty.call(b.stores, stem)) || null;
}

/* ------------------------------------------------------------- the steps */

function list(v) {
  if (v === undefined || v === null || v === "") return [];
  return (Array.isArray(v) ? v : [v]).map((x) => normId(String(x)));
}

/* The trailing lines of a narration that are not the story's own words:
   sources, echoes, and the essay's links to the stories. Variants replace
   the prose and keep these. */
const TRAILER = /^(Wikipedia:|Echoes the essay:|Four stories walk)/;

export function narrationOf(rec) {
  return rec.body
    .replace(/^##\s+.*$/m, "")
    .replace(/```me-step[\s\S]*?```/m, "")
    .replace(/```me-variant[\s\S]*?```/gm, "")
    .trim();
}

function splitTrailer(text) {
  const paras = text.split(/\n\s*\n/);
  const prose = paras.filter((p) => !TRAILER.test(p.trim()));
  const trailer = paras.filter((p) => TRAILER.test(p.trim()));
  return { prose, trailer };
}

function makeStep(book, rec, store) {
  const s = rec.step || {};
  const stem = !s.store || s.store === "narrative" ? book.narrativeStem : String(s.store);
  const recordId = s.record ? normId(String(s.record)) : rec.id;
  const choice = s.choice && s.choice.options ? {
    default: String(s.choice.default || ""),
    options: (Array.isArray(s.choice.options) ? s.choice.options : []).map((o) => ({
      key: String(o.key),
      label: String(o.label),
      to: normId(String(o.to)),
      requires: o.requires ? String(o.requires) : "",
    })),
  } : null;
  return {
    id: rec.id,
    book: book.slug,
    rec,
    narrativeStem: store.stem,
    stem,
    recordId,
    title: rec.title,
    narration: narrationOf(rec),
    variants: rec.variants || [],
    action: s.action || null,
    args: s.action_args || {},
    bars: Number(s.bars) || 0,
    frame: list(s.frame),
    frameA: list(s.frame_a),
    frameB: list(s.frame_b),
    zoom: s.zoom === undefined ? null : s.zoom,
    wide: s.wide === true,
    shots: Array.isArray(s.shots) ? s.shots : null,
    choice,
    ending: s.ending ? String(s.ending) : "",
    grants: s.grants ? String(s.grants) : "",
    loop: s.loop === true,
    requires: s.requires ? String(s.requires) : "",
    slug: s.slug ? String(s.slug) : "",
    song: s.song ? String(s.song) : "",
    next: rec.edges.filter((e) => e.type === "next" && e.kind === "local").map((e) => e.target),
  };
}

/* A book's model: its steps by id, its first step, its score and the
   tokens its endings grant. */
export function buildBook(slug, stores) {
  const book = BOOKS[slug];
  const narrative = stores.get(book.narrativeStem);
  if (!narrative || !narrative.ok || !narrative.records.length) return null;
  const steps = new Map();
  narrative.records.forEach((rec) => steps.set(rec.id, makeStep(book, rec, narrative)));
  const sel = ((narrative.cursor.selected || [])[0] || "").replace(/^@/, "");
  const first = steps.has(sel) ? sel : narrative.records[0].id;
  const tokens = [];
  steps.forEach((st) => { if (st.grants && !tokens.includes(st.grants)) tokens.push(st.grants); });
  return { slug, book, narrative, steps, first, score: narrative.score || null, tokens };
}

/* `requires: any` needs one of the book's tokens; `all` needs every one. */
export function requirementMet(model, requires, held) {
  if (!requires) return true;
  if (requires === "any") return model.tokens.some((t) => held.has(t));
  if (requires === "all") return model.tokens.length > 0 && model.tokens.every((t) => held.has(t));
  return held.has(requires);
}

export function optionsOf(model, step, held) {
  if (!step.choice) return [];
  return step.choice.options.filter((o) => requirementMet(model, o.requires, held));
}

/* Of a step's next@ targets, those the reader may take, the most demanding
   first: an epilogue (requires: all) wins over the plain loop. */
export function nextOf(model, step, held) {
  const open = step.next
    .map((id) => model.steps.get(id))
    .filter((s) => s && requirementMet(model, s.requires, held));
  open.sort((a, b) => (b.requires ? 1 : 0) - (a.requires ? 1 : 0));
  return open[0] || null;
}

/* The reader's path for one pass: the trunk, the choice, the branch the
   choice key names (or the default), its ending, then the loop or the
   epilogue. Each entry carries its [start, end) on the bar grid. */
export function pathFor(model, opts = {}) {
  const held = opts.held || new Set();
  const out = [];
  const seen = new Set();
  let step = model.steps.get(model.first);
  let bar = 0;
  while (step && !seen.has(step.id)) {
    seen.add(step.id);
    out.push({ step, start: bar, end: bar + step.bars });
    bar += step.bars;
    if (step.choice) {
      const key = opts.choice || step.choice.default;
      const option = step.choice.options.find((o) => o.key === key) || step.choice.options.find((o) => o.key === step.choice.default);
      step = option ? model.steps.get(option.to) : null;
    } else {
      step = opts.forceNext ? opts.forceNext(step) : nextOf(model, step, held);
    }
    if (step && step.id === model.first) break;
  }
  return out;
}

/* Every trunk -> choice -> branch -> ending -> loop (or epilogue) path,
   whatever the reader holds, for the validator. */
export function paths(model) {
  const choiceStep = Array.from(model.steps.values()).find((s) => s.choice);
  const keys = choiceStep ? choiceStep.choice.options.map((o) => o.key) : [null];
  const out = [];
  keys.forEach((key) => {
    const afterEnding = new Set([""]);
    Array.from(model.steps.values()).forEach((s) => { if (s.ending && s.next.length > 1) s.next.forEach((n) => afterEnding.add(n)); });
    afterEnding.forEach((tail) => {
      if (tail === "" && afterEnding.size > 1) return;
      const forceNext = (step) => {
        if (step.ending && tail) return model.steps.get(tail);
        return model.steps.get(step.next.find((n) => !(model.steps.get(n) || {}).requires) || step.next[0]);
      };
      const p = pathFor(model, { choice: key, forceNext });
      out.push({
        label: (key ? `branch ${key}` : "the walk") + (tail ? ` → ${tail}` : ""),
        ids: p.map((e) => e.step.id),
        bars: p.reduce((n, e) => n + e.step.bars, 0),
        path: p,
      });
    });
  });
  return out;
}

/* Every path's bars must sum to score.bars, and the choice window must end
   where act 2 begins. Also checks that every step's store and record
   resolve, that frame ids exist, and that explicit shots fill their step. */
export function scoreFit(model, stores) {
  const problems = [];
  const score = model.score;
  model.steps.forEach((st) => {
    const store = stores.get(st.stem);
    if (!store || !store.ok) { problems.push(`${st.id}: store ${st.stem} does not resolve`); return; }
    if (!store.byId.has(st.recordId)) problems.push(`${st.id}: record ${st.recordId} is not in ${st.stem}`);
    [st.frame, st.frameA, st.frameB].forEach((frame, i) => {
      const stem = i === 2 && model.book.twins ? model.book.twins.b : i === 1 && model.book.twins ? model.book.twins.a : st.stem;
      const s = stores.get(stem);
      frame.forEach((id) => { if (s && !s.byId.has(id)) problems.push(`${st.id}: frame id ${id} is not in ${stem}`); });
    });
    if (st.shots) {
      const sum = st.shots.reduce((n, sh) => n + (Number(sh.bars) || 0), 0);
      if (score && sum !== st.bars) problems.push(`${st.id}: shots fill ${sum} of ${st.bars} bars`);
    }
    if (score && !st.bars) problems.push(`${st.id}: no bars`);
  });
  if (!score) return { ok: !problems.length, problems, paths: [] };
  const all = paths(model);
  all.forEach((p) => {
    if (p.bars !== Number(score.bars)) problems.push(`${p.label}: ${p.bars} bars, the score has ${score.bars} (${p.ids.join(" ")})`);
    const c = p.path.find((e) => e.step.choice);
    const act2 = score.sections && score.sections.act2 ? Number(score.sections.act2[0]) : null;
    if (c && act2 !== null && c.end !== act2) problems.push(`${p.label}: the choice ends at bar ${c.end}, act 2 begins at ${act2}`);
  });
  return { ok: !problems.length, problems, paths: all };
}

/* ------------------------------------------------------------- narration */

/* The narration shown is the last variant, in file order, whose `when`
   tokens are all held; `when: all` means every token of the book. A
   variant replaces the prose unless it says `mode: append`. */
export function narrationFor(model, step, held) {
  let chosen = null;
  step.variants.forEach((v) => {
    const when = v.when;
    const ok = when === "all"
      ? requirementMet(model, "all", held)
      : (Array.isArray(when) ? when : [when]).filter(Boolean).every((t) => held.has(String(t)));
    if (ok && when !== undefined) chosen = v;
  });
  if (!chosen || !chosen.text) return step.narration;
  const { prose, trailer } = splitTrailer(step.narration);
  const body = chosen.mode === "append" ? prose.concat([String(chosen.text)]) : [String(chosen.text)];
  return body.concat(trailer).join("\n\n");
}

/* ----------------------------------------------------------------- shots */

const g = (bars, extra) => Object.assign({ bars, focus: "globe" }, extra);
const r = (bars, extra) => Object.assign({ bars, focus: "record" }, extra);

/* The pacing templates (BUILD 3.3, ADDENDUM A). Keys are step lengths. */
export const PACING = {
  ledger: { 8: [r(8)], 12: [r(8), g(4)], 16: [r(8), g(8)] },
  skip: { 8: [g(4), r(4)], 12: [g(4), r(4), g(4)], 16: [g(4), r(4), g(4), r(4)] },
  tide: { 8: [g(8)], 12: [g(8, { wide: true }), r(4)], 16: [g(8, { wide: true }), g(8)] },
  shuttle: {
    8: shuttle(2), 12: shuttle(3), 16: shuttle(4),
  },
  // The blueprint: the whole globe, the record, then the globe on its frame.
  survey: { 8: [g(4, { wide: true }), r(4)], 12: [g(4, { wide: true }), r(4), g(4)], 16: [g(4, { wide: true }), r(8), g(4)] },
  exhibit: {
    6: [r(3, { reveal: "lines" }), g(3)],
    7: [g(7)],
    8: [g(8, { wide: true, spin: true })],
    13: [r(8), g(5)],
  },
};

function shuttle(n) {
  const out = [];
  for (let i = 0; i < n; i += 1) out.push({ bars: 2, focus: "split", twin: "a" }, { bars: 2, focus: "split", twin: "b" });
  return out;
}

/* A step's shots with their start bars, relative to the step. A step
   longer than its template by one bar (the 13-bar opening: a pickup, then
   12) gives the extra bar to its first shot. */
export function shotsFor(model, step) {
  const pacing = model.score ? String(model.score.pacing || "") : "";
  let shots = step.shots ? step.shots.map((s) => Object.assign({}, s)) : null;
  if (!shots) {
    const table = PACING[pacing] || {};
    let tpl = table[step.bars];
    if (!tpl && table[step.bars - 1]) {
      tpl = table[step.bars - 1].map((s) => Object.assign({}, s));
      tpl[0].bars += 1;
    }
    shots = tpl ? tpl.map((s) => Object.assign({}, s)) : [{ bars: step.bars || 8, focus: "split" }];
  }
  let at = 0;
  let firstRecord = true;
  return shots.map((s) => {
    const shot = {
      bars: Number(s.bars) || 1,
      focus: s.focus === undefined ? "split" : s.focus,
      frame: s.frame ? list(s.frame) : null,
      zoom: s.zoom === undefined ? null : s.zoom,
      wide: s.wide === true || s.wide === "true",
      spin: s.spin === true || s.spin === "true",
      twin: s.twin ? String(s.twin) : "",
      move: Number(s.move) || 1,
      reveal: s.reveal || "",
      start: at,
    };
    if (!shot.reveal) shot.reveal = shot.focus === "record" && firstRecord ? "lines" : "all";
    if (shot.focus === "record") firstRecord = false;
    at += shot.bars;
    return shot;
  });
}

/* The divider position a shot's focus asks for. */
export function splitFor(focus) {
  if (typeof focus === "number") return focus;
  if (focus === "globe") return 0.75;
  if (focus === "record") return 0.25;
  return 1 / 3;
}
