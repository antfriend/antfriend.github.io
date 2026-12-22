/* model_existence/stage/scenes/essay.js — the essay's stage: the loom of the walk.

   The essay has no actors. Its stage is a loom, and each step of the walk
   weaves one row of cloth, one shuttle pass a bar. Everything on the loom
   is read from the walk (stage/walk.js), not drawn by hand:

   - Provenance. Every Wikipedia page the walk cites is a spool on the
     creel, in its own colour, and thins as the walk uses it. A step's
     cited spools pay out into its row, so a row's colours are its sources.
     The breast beam names them, ticks on the selvedge mark the earlier rows
     spun from the same yarn, and opening the step's Sources lights them.
   - The weave. A record's edges are stitches back to the rows that showed
     their targets: extends and derived_from are running stitches, the
     witness edges knotted ones, an edge into another store leaves by the
     selvedge to that exhibit's badge, and an edge to a record the walk has
     not shown hangs as a tassel.
   - Cohesion. Each part of the essay hangs its sentences from the beam as
     warp threads, and their states come from the records: slack and grey
     while nothing settles them, taut and dyed when a record decides,
     satisfies or proves them, knotted gold when a witness names them,
     snagged when refused, cut where they fail, red where a step makes them
     derived and false, violet where their proof runs off the globe. Past
     parts leave their knots in the cloth.
   - The step's action has its motif: a walk is knotted along the row and
     loops, stops, anchors on an axiom or runs on; a window frames what the
     cursor sees; a code is punched on a card and woven; an added edge is a
     red alarm; fog covers what lies off the globe, and the parser's refusal
     hangs in it. The last step leads back to the first, so the cloth turns
     as a ring.
   - Feeling. The eye on the warp beam is the reader's. Its feeling is
     inferred from the same records and says so on the beam, with the
     evidence. It moves only the eye (gaze, lids, pupils): attention and
     valence move what is noticed, never what is believed (TTDB-RFC-0011). */

import { W, INK, SERIF, uid, esc, fogBanks } from "../kit.js";

const TOP = 30;        // under the warp beam
const BASE = 290;      // the breast beam: the first row sits on it
const CX0 = 132;       // the cloth's selvedges
const CX1 = 604;
const PITCH = 12;      // one warp end to the next
const TAG_Y = 35;      // the sentence tags hang here
const LINEN = "#e6dcc4";
const SLACK = "#a29e92";
const DYE = "#f0c75a";
const WGOLD = "#ffd36e";
const RED = "#ff5a4f";
const VIOLET = "#b79cff";
const CUT = "#c98a7e";
const LANE = { a: "#7cc7ff", b: "#ffb454" };
const WOOD = "#7a5232";
const SKIN = "#a97450";
const BAR_S = 60 / 136 * 4;
const WALK_COL = { east: "#9fe3ff", witnessed_by: WGOLD, derived_from: "#fbf3df" };

// The split's two cloths: walker A keeps the left half, B the right.
const TONGUE_A = { x0: CX0, x1: 362, off: 0, walker: "a" };
const TONGUE_B = { x0: 374, x1: CX1, off: 242, walker: "b" };
const WHOLE = { x0: CX0, x1: CX1, off: 0, walker: null };
// Woven on, the split row stays split: a slit between the two walkers' halves.
const SLIT_A = { x0: CX0, x1: 366, off: 0, walker: "a" };
const SLIT_B = { x0: 370, x1: CX1, off: 242, walker: "b" };

// Where a part's sentence threads hang, by how many it has.
const SLOTS = { 1: [222], 2: [186, 318], 3: [174, 246, 318], 4: [174, 222, 270, 318] };

const STRUCT = new Set(["extends", "derived_from", "built_from", "satisfies", "instance_of", "proves", "east"]);
const WITNESS = new Set(["witness_for", "witnessed_by", "named_by"]);

/* The sentences the Lindenbaum walk decides. Their states come from the
   records; only which record is which thread is said here. */
const HENKIN = "ex2_henkin_theory";
const SENTENCES = [
  { label: "Q(c₁)", rec: "LAT10LON4", x: 174 },
  { label: "¬Q(c₁)", rec: "LAT40LON3", x: 222 },
  { label: "P(c₂)", rec: "LAT40LON4", x: 270 },
  { label: "¬P(c₂)", rec: "LAT45LON4", x: 318 },
];

function yarn(order) {
  const h = Math.round((order * 137.508 + 18) % 360);
  return `hsl(${h}, 50%, 58%)`;
}

function n1(v) { return Math.round(v * 10) / 10; }

/* Several yarns seen from afar blend into one colour: the mean of their
   RGB, from the hsl() strings yarn() makes. Different hues average towards
   grey, so the band keeps the blend's hue but gets back most of a yarn's
   saturation, and a little more light. */
function blend(cols) {
  const rgb = cols.map((c) => {
    const m = /hsl\((\d+(?:\.\d+)?),\s*(\d+)%,\s*(\d+)%\)/.exec(c);
    if (!m) return [230, 220, 196];
    const h = Number(m[1]) / 360;
    const sat = Number(m[2]) / 100;
    const l = Number(m[3]) / 100;
    const q = l < 0.5 ? l * (1 + sat) : l + sat - l * sat;
    const p = 2 * l - q;
    const f = (t) => {
      const u = t < 0 ? t + 1 : t > 1 ? t - 1 : t;
      return u < 1 / 6 ? p + (q - p) * 6 * u : u < 1 / 2 ? q : u < 2 / 3 ? p + (q - p) * (2 / 3 - u) * 6 : p;
    };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => v * 255);
  });
  const [r, g, b] = [0, 1, 2].map((i) => rgb.reduce((n, c) => n + c[i], 0) / rgb.length / 255);
  const hi = Math.max(r, g, b);
  const lo = Math.min(r, g, b);
  const l = (hi + lo) / 2;
  const d = hi - lo;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  const h = d === 0 ? 0 : hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
  const sat = Math.min(56, s * 100 * 1.7);
  const lit = Math.min(68, l * 100 + 6);
  return `hsl(${Math.round(h * 60)}, ${Math.round(sat)}%, ${Math.round(lit)}%)`;
}
function bar(walk) { return walk.bar || BAR_S; }
function colourOf(walk, key) { const a = walk.articles.find((x) => x.key === key); return a ? yarn(a.order) : LINEN; }

/* "Γ₂ = Γ₁ ∪ {Q(c₁)}" -> "Γ₂"; "sentence Q(c₁)" -> "Q(c₁)". */
function short(title) {
  return String(title || "").replace(/^sentence\s+/i, "").replace(/\s+(?:=|refused\b|takes\b).*$/, "").replace(/:.*$/, "").trim();
}

/* A record's name without its kind: "Witness c₁" -> "c₁". */
function bare(title) { return short(title).replace(/^witness\s+/i, ""); }

function listed(items) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function confOf(r) { return r && r.ew ? r.ew.conf : null; }
function normId(v) { return String(v || "").replace(/^@/, "").toUpperCase(); }
function latOf(id) { const m = /^LAT(-?\d+)/.exec(id || ""); return m ? Number(m[1]) : NaN; }
function lonOf(id) { const m = /LON(-?\d+)$/.exec(id || ""); return m ? Number(m[1]) : NaN; }
/* Cantor's pairing: how a coordinate pair becomes one number. */
function cantor(a, b) { return (a + b) * (a + b + 1) / 2 + b; }

function storeOf(walk, stem) { return walk.stores ? walk.stores[stem] || null : null; }
function recIn(walk, stem, id) { const s = storeOf(walk, stem); return s ? s.records.find((r) => r.id === id) || null : null; }

/* ------------------------------------------------------------- geometry */

function layout(walk, cur) {
  const rows = cur + 1;
  const rh = Math.min(10, 170 / rows);
  const top = (k) => BASE - (k + 1) * rh;
  return { rh, top, mid: (k) => top(k) + rh / 2, fell: top(cur), heddle: n1(TOP + (top(cur) - TOP) * 0.46) };
}

function warpXs(t) {
  const xs = [];
  for (let x = t.x0 + 6; x <= t.x1 - 4; x += PITCH) xs.push(x);
  return xs;
}

/* A running stitch's place on the cloth: clear of the sentence threads. */
const STITCH_X = [398, 446, 494, 542, 590, 422, 470, 518, 566];
function stitchX(k, t) {
  if (t.walker) return t.x1 - 10;
  return STITCH_X[(k * 4) % STITCH_X.length];
}

/* ------------------------------------------------------------ the parts */

/* The part of the essay a row belongs to: an exhibit, with the Henkin
   theory's witnesses and its Lindenbaum walk as two parts. */
function sectionOf(row) {
  if (/^ex1_/.test(row.stem)) return "ex1";
  if (row.stem === HENKIN) return latOf(row.recordId) >= 40 ? "ex2L" : "ex2w";
  return row.stem;
}

function sectionRows(walk, sec, upto) {
  return walk.rows.filter((r) => r.i <= upto && sectionOf(r) === sec).map((r) => r.i);
}

/* A step's walk along one kind of edge, from the store itself: where it
   goes, and how it ends: in a loop, on an axiom, at a dead end, or on a
   witness lane that keeps growing. */
function walkPath(walk, row) {
  if (row.action !== "walk") return null;
  const st = storeOf(walk, row.stem);
  if (!st) return null;
  const type = String(row.args.type || "");
  const byId = new Map(st.records.map((r) => [r.id, r]));
  const nodes = [];
  const seen = new Set();
  let id = normId(row.args.from);
  let loop = false;
  while (id && byId.has(id) && nodes.length < 8) {
    if (seen.has(id)) { loop = true; break; }
    seen.add(id);
    const r = byId.get(id);
    nodes.push(r);
    const e = r.edges.find((x) => x.type === type && x.kind === "local");
    id = e ? e.target : null;
  }
  if (!nodes.length) return null;
  const end = nodes[nodes.length - 1];
  const how = loop ? "loop" : end.tags.includes("axiom") ? "anchor" : /witness/.test(type) ? "lane" : "stop";
  return { type, nodes, how, start: nodes[0], end };
}

/* ∀x ∃y R(x, y), on the structure a walk walks: every node on the walk's
   latitude has an R edge. */
function holdsEverywhere(walk, row) {
  const st = storeOf(walk, row.stem);
  const lat = latOf(normId(row.args.from));
  const nodes = st ? st.records.filter((r) => r.lat === lat) : [];
  return nodes.length > 0 && nodes.every((n) => n.edges.some((e) => e.type === row.args.type));
}

/* Where a Lindenbaum sentence stands after row `upto`, for a walker: open,
   taut (a conf-255 record decides it or is it), or refused (tried at conf
   128 against what is settled). */
function sentenceState(walk, s, upto, walker) {
  for (let k = 0; k <= upto; k++) {
    const row = walk.rows[k];
    if (row.stem !== HENKIN) continue;
    const r = row.alt && walker === "b" ? row.alt : row.record;
    if (!r) continue;
    const conf = confOf(r);
    if (r.id === s.rec) {
      if (conf === 255) return { kind: "taut", row: k, by: r };
      const contra = r.edges.find((e) => e.type === "contradicts");
      if (contra) return { kind: "refused", row: k, by: r, edge: contra };
    }
    const dec = r.edges.find((e) => e.type === "decides" && e.target === s.rec);
    if (dec && conf === 255) return { kind: "taut", row: k, by: r, tie: true };
  }
  return { kind: "open", row: -1, conf128: true };
}

/* A part's sentence threads after row `upto`. A thread: its label, its
   kind (open, taut, named, refused, false, alarm, fog, beyond), the row
   that settled it, and what to say about it. */
function threadsAt(walk, sec, upto, walker) {
  const ks = sectionRows(walk, sec, upto);
  if (!ks.length) return [];
  const rowAt = (k) => walk.rows[k];
  if (sec === "ex1") {
    const s1 = ks.map((k) => rowAt(k).record).find((r) => r && /^S\d/.test(r.title));
    const name = s1 ? s1.title : "S1";
    const walked = ks.filter((k) => rowAt(k).action === "walk");
    if (!walked.length) {
      const rec = s1 ? recIn(walk, rowAt(ks[0]).stem, s1.id) : null;
      return [{ key: name, label: name, kind: "open", row: -1, why: `${name} is not true or false until a structure is walked`, tip: `${name}: ${rec ? rec.code : ""} · not yet walked in a structure` }];
    }
    return walked.map((k) => {
      const row = rowAt(k);
      const holds = holdsEverywhere(walk, row);
      const where = row.stem.replace(/^ex\d+_/, "");
      return { key: name + row.stem, label: `${name} · ${where}`, kind: holds ? "taut" : "false", row: k, why: `${name} ${holds ? "holds" : "fails"} in the ${where}`, tip: `${name} ${holds ? "holds" : "fails"} in the ${where}: ${holds ? "every" : "not every"} node has a${/^[aeiou]/.test(row.args.type) ? "n" : ""} ${row.args.type} edge` };
    });
  }
  if (sec === "ex2w") {
    const ids = [];
    const add = (id) => { if (id && !ids.includes(id)) ids.push(id); };
    ks.forEach((k) => {
      const row = rowAt(k);
      const r = row.record;
      if (!r) return;
      if (r.edges.some((e) => e.type === "witnessed_by")) add(r.id);
      r.edges.forEach((e) => { if (e.type === "witness_for" && e.kind === "local") add(e.target); });
      if (row.action === "walk" && /witness/.test(String(row.args.type || ""))) add(normId(row.args.from));
    });
    return ids.slice(0, 4).map((id) => {
      const rec = recIn(walk, HENKIN, id);
      const k = ks.find((j) => rowAt(j).record && rowAt(j).record.edges.some((e) => e.type === "witness_for" && e.target === id));
      const by = k === undefined ? null : rowAt(k).record;
      return { key: id, label: (rec && rec.code) || short(rec ? rec.title : id), kind: by ? "named" : "open", row: by ? k : -1, tip: `${rec ? rec.title : id}${by ? ` · ${by.title} is witness_for it` : " · it promises a witness the walk has not named"}` };
    });
  }
  if (sec === "ex2L") {
    return SENTENCES.map((s) => {
      const st = sentenceState(walk, s, upto, walker);
      const what = st.kind === "taut" ? `settled at conf 255 by ${short(st.by.title)}` : st.kind === "refused" ? `refused: it contradicts ${short(st.edge.title)}` : "undecided, at conf 128";
      return Object.assign({ key: s.rec, label: s.label, x: s.x, tip: `${s.label} · ${what}` }, st);
    });
  }
  if (sec === "ex3_term_model") {
    const out = [];
    ks.forEach((k) => {
      const r = rowAt(k).record;
      if (!r) return;
      r.edges.forEach((e) => {
        if (e.kind !== "db") return;
        if (e.type === "named_by") out.push({ key: "n" + r.id, label: short(r.title), kind: "named", row: k, tip: `${r.title} is named_by ${e.title} (${e.store})` });
        else if (e.type === "satisfied_in" && e.title) out.push({ key: "s" + e.target, label: short(e.title), kind: "taut", row: k, tip: `${e.title} (${e.store}) holds in ${rowAt(k).store}` });
      });
    });
    return out.slice(0, 4);
  }
  if (sec === "ex4_finite_window") {
    const gen = rowAt(ks[0]).record;
    const st = storeOf(walk, sec);
    if (!gen || !st) return [];
    const inst = st.records.filter((r) => r.edges.some((e) => e.type === "instance_of" && e.target === gen.id)).sort((a, b) => a.lon - b.lon).slice(0, 9);
    const winK = ks.find((k) => rowAt(k).action === "window");
    const win = winK === undefined ? 0 : Number(rowAt(winK).args.max_nodes) || 0;
    const satK = ks.find((k) => rowAt(k).record && rowAt(k).record.edges.some((e) => e.type === "satisfies" && e.target === gen.id));
    const out = inst.map((r, i) => {
      const inWin = i < win;
      const row = inWin ? winK : satK !== undefined ? satK : -1;
      return { key: r.id, label: r.code.replace(/\s+/g, ""), x: 162 + 36 * i, small: true, kind: row >= 0 ? "taut" : "open", row, tip: `${r.title}${inWin ? " · inside the window: the window has a model" : satK !== undefined ? " · the nonstandard c satisfies it" : " · outside the window"}` };
    });
    if (satK !== undefined) {
      const c = rowAt(satK).record;
      out.push({ key: c.id, label: c.title.split(",")[0], x: 558, small: true, kind: "beyond", row: satK, tip: `${c.title}: it satisfies every instance, so it is larger than every numeral` });
    }
    return out;
  }
  if (sec === "ex5_coded_store") {
    const out = [];
    ks.forEach((k) => {
      const p = walkPath(walk, rowAt(k));
      if (!p || p.type !== "derived_from") return;
      const proved = p.how === "anchor";
      out.push({ key: "t" + p.start.id, label: short(p.start.title), kind: proved ? "taut" : "open", row: proved ? k : -1, tip: `${p.start.title}: ${p.start.code}${proved ? ` · derived from ${p.end.title} in ${p.nodes.length - 1} links` : ""}` });
    });
    return out;
  }
  if (sec === "ex6_self_reference") {
    const gK = ks.find((k) => confOf(rowAt(k).record) === 128);
    if (gK === undefined) return [];
    const g = rowAt(gK).record;
    const last = rowAt(upto);
    const added = last.action === "add_edge" && normId(last.args.from) === g.id;
    const tmpl = g.edges.find((e) => e.type === "built_from");
    return [{
      key: g.id, label: short(g.title), kind: added ? "alarm" : "open", row: added ? upto : -1, conf128: !added,
      self: Boolean(tmpl), sub: Boolean(tmpl && last.record && last.record.id === tmpl.target),
      tip: added ? `${g.title}: a ${last.args.type} chain now ends at it · derived and false` : `${g.title}: conf 128 · no derived_from chain ends at it${tmpl ? ` · built_from ${short(tmpl.title)}` : ""}`,
    }];
  }
  if (sec === "ex7_off_the_globe") {
    const st = storeOf(walk, sec);
    const g = rowAt(ks[0]).record;
    if (!st || !g) return [];
    const byId = new Map(st.records.map((r) => [r.id, r]));
    const neg = st.records.find((r) => r.tags.includes("axiom") && r.code === "¬" + short(g.title));
    // G's derivation, followed back: off the globe where the store has no such record.
    let id = g.id;
    let off = false;
    const seen = new Set();
    while (id && !seen.has(id)) {
      seen.add(id);
      const r = byId.get(id);
      if (!r) { off = true; break; }
      const e = r.edges.find((x) => x.type === "derived_from");
      id = e ? normId(e.target) : null;
    }
    const wK = ks.find((k) => rowAt(k).record && rowAt(k).record.edges.some((e) => e.type === "witness_for" && e.target === g.id));
    const out = [];
    if (neg) out.push({ key: neg.id, label: neg.code, kind: "taut", row: ks[0], tip: `${neg.code}: an axiom of ${st.name}` });
    out.push({
      key: g.id, label: short(g.title), kind: off ? "fog" : "taut", row: ks[0], witness: wK === undefined ? -1 : wK,
      tip: `${g.title}: derived_from a chain that ${off ? "runs off the globe" : "ends in the store"}${wK !== undefined ? ` · ${rowAt(wK).record.title} is witness_for it` : ""}`,
    });
    return out;
  }
  return [];
}

function placeThreads(threads, t) {
  const slots = SLOTS[threads.length] || threads.map((_, i) => 174 + 48 * i);
  return threads.map((th, i) => Object.assign({}, th, { x: (th.x !== undefined ? th.x : slots[i]) + t.off }));
}

/* ------------------------------------------------------------ the loom */

function loomFrame() {
  const id = uid("lf");
  return `<defs>` +
    `<linearGradient id="po${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2414"/><stop offset="0.45" stop-color="#7a5232"/><stop offset="1" stop-color="#2e1c10"/></linearGradient>` +
    `<linearGradient id="bm${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6c42"/><stop offset="0.35" stop-color="#6e4628"/><stop offset="1" stop-color="#2e1c10"/></linearGradient>` +
    `</defs>` +
    `<rect x="-6" y="-6" width="30" height="340" fill="url(#po${id})" stroke="${INK}" stroke-width="1.5"/>` +
    `<rect x="${W - 24}" y="-6" width="30" height="340" fill="url(#po${id})" stroke="${INK}" stroke-width="1.5"/>` +
    // The warp beam, with the plaque the reader's feeling is painted on.
    `<rect x="-6" y="0" width="${W + 12}" height="${TOP}" fill="url(#bm${id})" stroke="${INK}" stroke-width="1.5"/>` +
    `<rect x="100" y="3.5" width="${W - 130}" height="${TOP - 7}" rx="4" fill="#24160c" opacity="0.6" stroke="#c9a46a" stroke-opacity="0.35"/>` +
    // The breast beam the cloth winds onto.
    `<rect x="-6" y="${BASE}" width="${W + 12}" height="36" fill="url(#bm${id})" stroke="${INK}" stroke-width="1.5"/>` +
    `<path d="M${CX0} ${BASE + 1.5} H${CX1}" stroke="${LINEN}" stroke-width="3" opacity="0.28"/>` +
    [12, W - 12].map((x) => `<circle cx="${x}" cy="15" r="6" fill="#4a2e18" stroke="${INK}" stroke-width="1.2"/><circle cx="${x}" cy="${BASE + 15}" r="6" fill="#4a2e18" stroke="${INK}" stroke-width="1.2"/>`).join("");
}

function wall() {
  const id = uid("wl");
  return `<defs><radialGradient id="lamp${id}" cx="0.5" cy="0.05" r="0.9"><stop offset="0" stop-color="#5a3c22" stop-opacity="0.85"/><stop offset="1" stop-color="#140d08" stop-opacity="0"/></radialGradient></defs>` +
    `<rect x="-10" y="-10" width="${W + 20}" height="340" fill="#1a110b"/>` +
    `<rect x="-10" y="-10" width="${W + 20}" height="340" fill="url(#lamp${id})"/>` +
    [140, 260, 380, 500].map((x) => `<path d="M${x} 0 V320" stroke="#000" stroke-opacity="0.25" stroke-width="2"/>`).join("");
}

/* The creel: one spool per page cited so far, in first-cited order. */
function creel(walk, cur, lay) {
  const arts = walk.articles.filter((a) => a.uses[0] <= cur);
  const per = Math.ceil(arts.length / 2);
  const gap = Math.min(26, (280 - 62) / Math.max(1, per));
  const size = Math.min(1, gap / 22);
  const pos = (i) => ({ x: i % 2 ? 96 : 52, y: n1(62 + Math.floor(i / 2) * gap) });
  const now = new Set(walk.rows[cur].cites);
  const guide = { x: CX0 - 5, y: n1(lay.mid(cur)) };
  const timing = `--bar:${bar(walk)}s;--n:${walk.rows[cur].bars || 6}`;
  let feeds = "";
  let spools = "";
  arts.forEach((a, i) => {
    const p = pos(i);
    const on = now.has(a.key);
    const total = a.uses.length;
    const used = a.uses.filter((u) => u <= cur).length;
    const before = a.uses.filter((u) => u < cur).length;
    const hh = 8.5 * size * (1 - 0.72 * used / total);
    const was = 8.5 * size * (1 - 0.72 * before / total);
    const fl = n1(10 * size);
    const col = yarn(a.order);
    const steps = a.uses.map((u) => walk.rows[u].i + 1).join(", ");
    if (on) {
      feeds += `<path class="feed" d="M${p.x + 15} ${p.y} C${p.x + 40} ${p.y}, ${guide.x - 24} ${guide.y}, ${guide.x} ${guide.y}" fill="none" stroke="${col}" stroke-width="1.5" style="${timing}"/>`;
    }
    spools += `<g class="spool${on ? " spool-on" : ""}${a.uses[0] === cur ? " spool-new" : ""}"><title>${esc(a.title)} · cited at step${a.uses.length > 1 ? "s" : ""} ${steps}</title>` +
      `<circle class="halo" cx="${p.x}" cy="${p.y}" r="17" fill="${col}" opacity="0"/>` +
      `<path d="M${p.x - 19} ${p.y} H${p.x + 19}" stroke="#4a2e18" stroke-width="2"/>` +
      `<rect x="${p.x - 16}" y="${p.y - 1.6}" width="32" height="3.2" fill="#d8c8a6" stroke="${INK}" stroke-width="0.6"/>` +
      `<rect class="wound" x="${p.x - 13}" y="${n1(p.y - hh)}" width="26" height="${n1(hh * 2)}" rx="${n1(Math.min(hh, 4))}" fill="${col}" stroke="${INK}" stroke-width="0.8"${on ? ` style="--from:${n1(was / hh)};${timing}"` : ""}/>` +
      (on ? `<rect class="wrap" x="${p.x - 12}" y="${n1(p.y - hh + 1)}" width="24" height="1.6" fill="#fff" opacity="0.45" style="--h:${n1(hh * 2 - 3)}px"/>` : "") +
      `<rect x="${p.x - 17}" y="${n1(p.y - fl)}" width="4" height="${n1(fl * 2)}" rx="1.5" fill="${WOOD}" stroke="${INK}" stroke-width="0.9"/>` +
      `<rect x="${p.x + 13}" y="${n1(p.y - fl)}" width="4" height="${n1(fl * 2)}" rx="1.5" fill="${WOOD}" stroke="${INK}" stroke-width="0.9"/>` +
      `</g>`;
  });
  const rack = `<path d="M30 46 V284 M118 46 V284" stroke="#3a2414" stroke-width="3"/>`;
  const eye = `<circle cx="${guide.x}" cy="${guide.y}" r="3" fill="none" stroke="#c9b48a" stroke-width="1.4"/>`;
  return rack + feeds + spools + eye;
}

/* One row of cloth: a pick of each source's yarn, in plain weave. A row
   settled at conf 255 is beaten in tight; one at 128 lies loose and grey.
   A row whose step turns a number into a card is woven in its bits. */
function weaveRow(walk, k, t, lay, o = {}) {
  const row = walk.rows[k];
  const r = o.rec || row.record;
  const cols = row.cites.length ? row.cites.map((key) => colourOf(walk, key)) : [LINEN];
  const conf = confOf(r);
  const y0 = lay.top(k);
  const h = Math.max(2, lay.rh - 1.2);
  const ph = h / cols.length;
  const x1 = o.x1 || t.x1;
  const xs = warpXs({ x0: t.x0, x1 });
  let picks = "";
  let weave = "";
  cols.forEach((col, j) => {
    const y = y0 + j * ph;
    if (conf === 128) {
      let d = `M${t.x0} ${n1(y + ph / 2)}`;
      for (let x = t.x0, i = 0; x < x1; x += PITCH, i++) d += ` Q${x + PITCH / 2} ${n1(y + ph / 2 + ((i + j) % 2 ? 1.5 : -1.5))} ${Math.min(x + PITCH, x1)} ${n1(y + ph / 2)}`;
      picks += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${n1(ph)}" opacity="0.7"/>`;
    } else {
      picks += `<rect x="${t.x0}" y="${n1(y)}" width="${x1 - t.x0}" height="${n1(ph + 0.3)}" fill="${col}"/>`;
    }
    let ticks = "";
    xs.forEach((x, i) => {
      const over = o.bits ? o.bits[(i + j) % o.bits.length] === "1" : (i + j + k) % 2 === 0;
      if (over) ticks += `M${x} ${n1(y)}v${n1(ph)}`;
    });
    weave += `<path d="${ticks}" stroke="${LINEN}" stroke-width="${o.bits ? 3 : 2.2}" stroke-opacity="${o.bits ? 0.75 : 0.5}"/>`;
  });
  // On a narrow stage an older row is drawn as one band, its yarns blended.
  const band = `<rect class="band" x="${t.x0}" y="${n1(y0)}" width="${x1 - t.x0}" height="${n1(h)}" fill="${blend(cols)}"${conf === 128 ? ` opacity="0.85"` : ""}/>`;
  const cites = row.cites.map((key) => (walk.articles.find((a) => a.key === key) || { title: key }).title).join(" · ");
  const tip = `Step ${row.i + 1} · ${row.title}${r ? ` — ${r.title}` : ""}${conf !== null ? ` · conf ${conf}` : ""}\nyarn: ${cites}`;
  const edge = conf === 255
    ? `<path d="M${t.x0} ${n1(y0 + 0.4)} H${x1}" stroke="#fff" stroke-opacity="0.6" stroke-width="0.9"/>`
    : conf === 128
      ? `<rect class="slack" x="${t.x0}" y="${n1(y0)}" width="${x1 - t.x0}" height="${n1(h)}" fill="#8a8a80" opacity="0.3"/>`
      : "";
  const shade = k % 2 ? `<rect class="shade" x="${t.x0}" y="${n1(y0)}" width="${x1 - t.x0}" height="${n1(h)}" fill="#000" opacity="0.08"/>` : "";
  const now = o.current ? ` row-weave" style="--bar:${bar(walk)}s` : "";
  return `<g class="row${conf === 128 ? " row-slack" : ""}${now}"><title>${esc(tip)}</title><g class="plies">${picks}</g><g class="weave">${weave}</g>${band}${shade}${edge}</g>`;
}

/* The open warp above the fell: the plain ends, heddles and the beater. */
function openWarp(t, lay, walk, cur, skip, parked) {
  const xs = warpXs(t);
  const hy = lay.heddle;
  let lines = "";
  xs.forEach((x) => {
    if (skip.has(x)) return;
    lines += `M${x} ${TOP} V${n1(lay.fell)} `;
  });
  const eyes = xs.map((x) => `<rect x="${x - 1.3}" y="${hy - 3}" width="2.6" height="6" fill="none" stroke="#c9b48a" stroke-width="0.7"/>`).join("");
  const heddle = `<path d="M${t.x0 - 2} ${hy - 4} H${t.x1 + 2} M${t.x0 - 2} ${hy + 4} H${t.x1 + 2}" stroke="#6e4628" stroke-width="2"/><g class="eyes">${eyes}</g>`;
  const by = n1(lay.fell - 7);
  let dents = "";
  for (let x = t.x0; x <= t.x1; x += 4) dents += `M${x} ${by - 3} V${by + 3} `;
  const beater = `<g class="beater${parked ? " parked" : ""}" style="--bar:${bar(walk)}s;--n:${walk.rows[cur].bars || 6}">` +
    `<path class="dents" d="${dents}" stroke="#c9b48a" stroke-width="0.6" opacity="0.8"/>` +
    `<rect x="${t.x0 - 4}" y="${by - 5}" width="${t.x1 - t.x0 + 8}" height="2.6" rx="1" fill="${WOOD}" stroke="${INK}" stroke-width="0.6"/>` +
    `<rect x="${t.x0 - 4}" y="${by + 3}" width="${t.x1 - t.x0 + 8}" height="2.6" rx="1" fill="${WOOD}" stroke="${INK}" stroke-width="0.6"/></g>`;
  return `<path class="warps" d="${lines}" stroke="${LINEN}" stroke-opacity="0.5" stroke-width="1"/>` + heddle + beater;
}

function shuttle(t, lay, walk, cur, lane, o = {}) {
  const row = walk.rows[cur];
  const cols = row.cites.map((key) => colourOf(walk, key));
  const y = n1(lay.mid(cur));
  const run = (o.x1 || t.x1) - t.x0;
  const bob = cols.map((c, i) => `<rect x="${n1(-8 + (16 / cols.length) * i)}" y="-2.2" width="${n1(16 / cols.length)}" height="4.4" fill="${c}"/>`).join("");
  return `<g class="shuttle${o.parked ? " parked" : ""}" style="--run:${run}px;--bar:${bar(walk)}s;--n:${row.bars || 6}">` +
    `<g transform="translate(${t.x0} ${y})">` +
    `<path d="M-18 0 Q-9 -5.5 0 -5.5 Q9 -5.5 18 0 Q9 5.5 0 5.5 Q-9 5.5 -18 0Z" fill="#9a6a3a" stroke="${lane || INK}" stroke-width="${lane ? 1.8 : 1.1}"/>` +
    bob + `<rect x="-8" y="-2.2" width="16" height="4.4" rx="1.5" fill="none" stroke="${INK}" stroke-width="0.6"/>` +
    `</g></g>`;
}

/* ------------------------------------------------------------ threads */

const KIND = {
  open: { line: SLACK, tag: SLACK, fill: "#231a12", text: "#d8cfbe" },
  taut: { line: DYE, tag: DYE, fill: "#3a2c10", text: DYE },
  named: { line: WGOLD, tag: WGOLD, fill: "#3a2c10", text: WGOLD },
  refused: { line: SLACK, tag: RED, fill: "#231a12", text: "#d8cfbe" },
  false: { line: CUT, tag: CUT, fill: "#2e1a16", text: "#e6b8ae" },
  alarm: { line: RED, tag: RED, fill: "#3a1512", text: "#ffb0a8" },
  fog: { line: VIOLET, tag: VIOLET, fill: "#2a2140", text: "#dccfff" },
  beyond: { line: VIOLET, tag: VIOLET, fill: "#2a2140", text: "#dccfff" },
};

function tagOf(th) {
  const k = KIND[th.kind] || KIND.open;
  const fs = th.small ? 11 : 13;
  const w = Math.max(th.small ? 28 : 40, Math.round(th.label.length * fs * 0.48 + 10));
  const h = th.small ? 15 : 17;
  return `<g class="tag"><title>${esc(th.tip || th.label)}</title>` +
    `<path d="M${th.x} ${TOP} V${TAG_Y}" stroke="${LINEN}" stroke-width="1"/>` +
    `<rect x="${n1(th.x - w / 2)}" y="${TAG_Y}" width="${w}" height="${h}" rx="3" fill="${k.fill}" stroke="${k.tag}" stroke-width="1"/>` +
    `<text x="${th.x}" y="${TAG_Y + h - 4}" text-anchor="middle" font-family="${SERIF}" font-size="${fs}" fill="${k.text}">${esc(th.label)}</text></g>`;
}

/* The mark a thread leaves on the row that settled it. */
function markOf(th, y, now, walk) {
  const x = th.x;
  const st = ` style="--bar:${bar(walk)}s"`;
  const cls = now ? "tie-in" : "";
  if (th.kind === "refused") {
    return `<path class="snag${now ? " snag-in" : ""}"${st} d="M${x - 5} ${y} Q${x - 4} ${y - 9} ${x + 1} ${y - 8} Q${x + 7} ${y - 6} ${x + 5} ${y}" fill="none" stroke="${RED}" stroke-width="1.8"/>`;
  }
  if (th.kind === "false") {
    return `<g class="${now ? "cut-down" : ""}"${st}><path d="M${x - 3} ${y - 5} l3 4 l3 -4 M${x} ${y - 1} V${y + 3}" fill="none" stroke="${CUT}" stroke-width="1.6"/></g>`;
  }
  if (th.kind === "named") {
    return `<g class="${cls}"${st}><circle cx="${x}" cy="${y}" r="3.6" fill="none" stroke="${WGOLD}" stroke-width="1.7"/><circle cx="${x}" cy="${y}" r="1.4" fill="${WGOLD}"/></g>`;
  }
  if (th.kind === "beyond") {
    return `<path class="${cls}"${st} d="M${x} ${y - 5} L${x + 1.5} ${y - 1.5} L${x + 5} ${y} L${x + 1.5} ${y + 1.5} L${x} ${y + 5} L${x - 1.5} ${y + 1.5} L${x - 5} ${y} L${x - 1.5} ${y - 1.5}Z" fill="${VIOLET}" stroke="${INK}" stroke-width="0.7"/>`;
  }
  const col = th.kind === "alarm" ? RED : th.kind === "fog" ? VIOLET : DYE;
  if (th.tie) {
    return `<g class="${cls}"${st}><circle cx="${x}" cy="${y}" r="3.6" fill="${col}" stroke="${INK}" stroke-width="1"/><path d="M${x - 2} ${y + 2} l-4 5 M${x + 2} ${y + 2} l4 5" stroke="${col}" stroke-width="1.6"/></g>`;
  }
  return `<circle class="${cls}"${st} cx="${x}" cy="${y}" r="${th.small ? 2.2 : 2.8}" fill="${col}" stroke="${INK}" stroke-width="0.8"/>`;
}

/* A thread of the part being woven: its tag on the beam, its line through
   the open warp, and where it was settled in the cloth. */
function threadFull(th, lay, cur, walk) {
  const x = th.x;
  const y0 = TAG_Y + (th.small ? 15 : 17);
  const fell = n1(lay.fell);
  const mid = n1((y0 + fell) / 2);
  const st = ` style="--bar:${bar(walk)}s"`;
  const now = th.row === cur;
  const slack = (cls) => `<path class="warp-slack${cls}" d="M${x} ${y0} Q${x + (th.small ? 9 : 14)} ${mid} ${x} ${fell}" fill="none" stroke="${SLACK}" stroke-width="${th.small ? 1.6 : 2.2}" stroke-dasharray="4 3"/>`;
  const w = th.small ? 2 : 2.6;
  let out = "";
  if (th.kind === "open") {
    out += slack(" warp-sway");
  } else if (th.kind === "refused") {
    const y1 = n1(lay.mid(th.row));
    out += slack(now ? " warp-jerk" : " warp-sway");
    if (now) out += `<path class="warp-try"${st} d="M${x} ${y0} V${y1}" stroke="${RED}" stroke-width="2.4"/>`;
    out += markOf(th, y1, now, walk);
  } else if (th.kind === "false") {
    const y1 = n1(lay.mid(th.row));
    const cy = n1((y0 + fell) / 2);
    if (now) out += `<path class="warp-snap"${st} d="M${x} ${y0} V${y1}" stroke="${DYE}" stroke-width="${w}"/>`;
    // Cut: two loose ends, curling away from each other.
    out += `<g class="${now ? "cut-up" : ""}"${st}><title>${esc(th.tip)}</title><path d="M${x} ${y0} V${cy - 12} q0 7 6 9" fill="none" stroke="${CUT}" stroke-width="2" stroke-linecap="round"/></g>`;
    out += `<g class="${now ? "cut-down" : ""}"${st}><path d="M${x} ${y1} V${cy + 14} q0 -7 -6 -9" fill="none" stroke="${CUT}" stroke-width="2" stroke-linecap="round"/></g>`;
    out += markOf(th, y1, false, walk);
  } else {
    const k = KIND[th.kind];
    const y1 = n1(lay.mid(th.row));
    if (now) out += slack(" warp-loosen");
    const cls = `warp-taut${now ? " warp-tighten" : ""}${th.kind === "alarm" ? " warp-alarm" : ""}`;
    out += `<path class="${cls}"${st} d="M${x} ${y0} V${y1}" stroke="${k.line}" stroke-width="${w}"${th.kind === "fog" ? ` stroke-dasharray="7 3"` : ""}/>`;
    out += markOf(th, y1, now, walk);
    if (th.witness >= 0) out += markOf({ x, kind: "named" }, n1(lay.mid(th.witness)), th.witness === cur, walk);
  }
  if (th.self) {
    // A sentence about itself: its thread loops back through its own end.
    out += `<path class="self-loop" d="M${x} ${y0 + 3} c17 1 17 23 0 23 c-12 0 -12 -15 0 -12" fill="none" stroke="${th.kind === "alarm" ? RED : SLACK}" stroke-width="1.8"><title>${esc(`${th.label} is about itself`)}</title></path>`;
  }
  if (th.sub) {
    const hy = lay.heddle;
    out += `<g class="frame-in"><rect x="${x - 5}" y="${hy - 6}" width="10" height="12" rx="2" fill="none" stroke="${DYE}" stroke-width="1.6"/>` +
      `<text x="${x + 9}" y="${hy + 4}" font-family="${SERIF}" font-size="11.5" fill="${DYE}" stroke="#1a110b" stroke-width="3" paint-order="stroke">Sub(n, m)</text></g>`;
  }
  return out + tagOf(th);
}

/* The red thread from a refused sentence to the decision it contradicts. */
function contraThread(th, threads, lay, cur, walk) {
  if (th.kind !== "refused" || !th.edge) return "";
  const y = n1(lay.mid(th.row) - 8);
  const target = threads.find((o) => o.kind === "taut" && o.by && o.by.id === th.edge.target);
  const tx = target ? target.x : th.x;
  const ty = n1(lay.mid(th.edge.row >= 0 ? th.edge.row : th.row) - 3);
  return `<path class="contra${th.row === cur ? " contra-in" : ""}" pathLength="100" d="M${th.x} ${y} C${th.x} ${y - 40}, ${tx} ${ty - 40}, ${tx} ${ty}" fill="none" stroke="${RED}" stroke-width="1.6" style="--bar:${bar(walk)}s"><title>contradicts ${esc(short(th.edge.title))}</title></path>`;
}

/* A row's edges as stitches, tassels and selvedge threads. */
function stitches(walk, k, t, lay, cur, r, badges, over, still) {
  if (!r) return "";
  const now = k === cur && !still;
  let out = "";
  const sentRecs = new Set(SENTENCES.map((s) => s.rec));
  let tassels = 0;
  r.edges.forEach((e) => {
    if (e.type === "decides" && sentRecs.has(e.target)) return;
    if (e.type === "contradicts" && sentRecs.has(r.id)) return;
    const cls = now ? " stitch-in" : "";
    const style = ` style="--bar:${bar(walk)}s"`;
    if (e.kind === "local" && e.row >= 0 && e.row <= cur && e.row !== k) {
      const x = stitchX(k, t);
      const y1 = n1(lay.mid(k));
      const y2 = n1(lay.mid(e.row));
      const tip = `<title>${esc(`${e.type} → ${short(e.title)} (step ${walk.rows[e.row].i + 1})`)}</title>`;
      if (WITNESS.has(e.type)) {
        out += `<g class="stitch${cls}"${style}>${tip}<path d="M${x} ${y1} V${y2}" stroke="${WGOLD}" stroke-width="1.8"/><circle cx="${x}" cy="${y2}" r="2.8" fill="${WGOLD}" stroke="${INK}" stroke-width="0.8"/><circle cx="${x}" cy="${y1}" r="1.6" fill="${WGOLD}"/></g>`;
      } else if (e.type === "contradicts") {
        out += `<g class="stitch${cls}"${style}>${tip}<path d="M${x} ${y1} V${y2}" stroke="${RED}" stroke-width="1.8" stroke-dasharray="2 2"/></g>`;
      } else {
        out += `<g class="stitch${cls}"${style}>${tip}<path d="M${x} ${y1} V${y2}" stroke="#fbf3df" stroke-width="1.8" stroke-dasharray="3.2 2.4"/>` +
          `<path d="M${x - 2.5} ${y1 - 2.5} l5 5 M${x + 2.5} ${y1 - 2.5} l-5 5 M${x - 2.5} ${y2 - 2.5} l5 5 M${x + 2.5} ${y2 - 2.5} l-5 5" stroke="#fbf3df" stroke-width="1.1"/></g>`;
      }
    } else if (e.kind === "db") {
      if (!over) return;
      const y = n1(lay.mid(k));
      const num = (String(e.store).match(/Exhibit\s+(\d+)/) || [])[1] || String(e.store).slice(0, 1);
      over.push(`<path class="selvedge${cls}" d="M${t.x1} ${y} C${t.x1 + 8} ${y - 3}, ${W - 26} ${y - 2}, ${W - 13} ${y}" fill="none" stroke="#9fd0ff" stroke-width="1.4"${style}><title>${esc(`${e.type} → ${e.title ? e.title + " in " : ""}${e.store}`)}</title></path>`);
      const key = `${num}@${Math.round(y)}`;
      if (!badges.has(key)) {
        badges.add(key);
        over.push(`<g class="badge${cls}"${style}><title>${esc(e.store)}</title><circle cx="${W - 12}" cy="${y}" r="6.5" fill="#12324a" stroke="#9fd0ff" stroke-width="1.2"/><text x="${W - 12}" y="${n1(y + 3.4)}" text-anchor="middle" font-family="${SERIF}" font-size="9.5" fill="#cfe8ff">${esc(num)}</text></g>`);
      }
    } else if (e.kind === "local") {
      // Its target is not on the cloth yet: a tassel off the left selvedge.
      const y = n1(lay.mid(k));
      const x = t.x0 - 1 - tassels * 4;
      tassels += 1;
      out += `<g class="tassel${cls}"${style}><title>${esc(`${e.type} → ${short(e.title)} (not on the walk yet)`)}</title><path d="M${x} ${y} Q${x - 5} ${y + 5} ${x - 3} ${y + 13}" fill="none" stroke="${WGOLD}" stroke-width="1.3"/><circle cx="${x - 3}" cy="${y + 14}" r="1.8" fill="${WGOLD}"/></g>`;
    }
  });
  return out;
}

/* ------------------------------------------------------------- motifs */

/* A walk along one kind of edge, knotted along the row it is woven in. */
function walkMotif(p, lay, cur, walk) {
  const y = n1(lay.mid(cur));
  const col = WALK_COL[p.type] || "#fbf3df";
  const b = bar(walk);
  const xs = p.nodes.map((_, i) => 392 + i * 34);
  const last = xs[xs.length - 1];
  let out = `<path class="walk-draw" pathLength="100" d="M${xs[0]} ${y} H${last}" stroke="${col}" stroke-width="2" style="--bar:${b}s"/>`;
  if (p.how === "loop") {
    out += `<path class="walk-flow" d="M${last} ${y - 3} C${last + 26} ${y - 46}, ${xs[0] - 26} ${y - 46}, ${xs[0]} ${y - 3}" fill="none" stroke="${col}" stroke-width="1.8" style="--bar:${b}s"><title>${esc(`${p.type} leads from ${p.end.title} back to ${p.start.title}`)}</title></path>`;
  } else if (p.how === "stop") {
    out += `<g class="knot-in" style="animation-delay:${n1(b * 1.9)}s"><title>${esc(`${p.end.title} has no ${p.type} edge`)}</title><path d="M${last + 4} ${y} h10 M${last + 14} ${y} l4 -4 M${last + 14} ${y} l4 4 M${last + 14} ${y} h5" stroke="${col}" stroke-width="1.6" fill="none"/>` +
      `<path d="M${last + 25} ${y - 5} l8 8 M${last + 33} ${y - 5} l-8 8" stroke="${RED}" stroke-width="2"/></g>`;
  } else if (p.how === "lane") {
    out += [1, 2, 3].map((i) => `<circle class="knot-in" style="animation-delay:${n1(b * (1.3 + i * 0.2))}s" cx="${last + 12 + i * 12}" cy="${y}" r="${2.4 - i * 0.4}" fill="${col}" opacity="${1 - i * 0.25}"/>`).join("") +
      `<title>${esc("the witness lane keeps growing: every new name can be named again")}</title>`;
  }
  out += p.nodes.map((r, i) => {
    const anchor = p.how === "anchor" && i === p.nodes.length - 1;
    const d = n1(b * (1 + i * 0.18));
    const shape = anchor
      ? `<rect x="${xs[i] - 4.5}" y="${y - 4.5}" width="9" height="9" fill="${col}" stroke="${INK}" stroke-width="1"/>`
      : `<circle cx="${xs[i]}" cy="${y}" r="${i ? 3.4 : 4.4}" fill="${col}" stroke="${INK}" stroke-width="1"/>`;
    return `<g class="knot-in" style="animation-delay:${d}s"><title>${esc(`${r.title}${r.code ? ": " + r.code : ""}`)}</title>${shape}</g>`;
  }).join("");
  return out;
}

/* A window over the generator's instances: what the cursor sees. */
function windowMotif(threads, win, lay) {
  const inst = threads.filter((t) => t.small && t.kind !== "beyond");
  if (!inst.length || !win) return "";
  const xa = inst[0].x - 18;
  const xb = inst[Math.min(win, inst.length) - 1].x + 18;
  const yb = n1(lay.fell + 2);
  const lastX = inst[inst.length - 1].x;
  return `<g class="frame-in"><rect x="${xa}" y="${TAG_Y - 5}" width="${xb - xa}" height="${n1(yb - TAG_Y + 5)}" rx="5" fill="#fff4d8" fill-opacity="0.05" stroke="#e8d6a8" stroke-width="2.2"/>` +
    `<text x="${xa + 7}" y="${n1(yb - 18)}" font-family="${SERIF}" font-size="12" font-style="italic" fill="#f4e6c8" stroke="#1a110b" stroke-width="3" paint-order="stroke">window: ${win} of ∞</text></g>` +
    `<text x="${lastX + 34}" y="${TAG_Y + 12}" text-anchor="middle" font-family="${SERIF}" font-size="16" fill="#d8cfbe">…</text>`;
}

/* A coordinate pair punched on a card as one number, in binary. */
function codeCard(walk, row) {
  const rec = recIn(walk, row.stem, row.recordId);
  if (!rec) return null;
  const m = /⟨\s*(\d+)\s*,\s*(\d+)\s*⟩\s*=\s*(\d+)/.exec(rec.code);
  if (!m) return null;
  const a = Number(m[1]);
  const b = Number(m[2]);
  const n = cantor(a, b);
  if (n !== Number(m[3])) return null;
  return { a, b, n, bits: n.toString(2), id: rec.id, matches: a === latOf(rec.id) && b === lonOf(rec.id) };
}

function cardMotif(card, walk) {
  const x0 = 368;
  const w = 230;
  const y0 = 58;
  const step = (w - 20) / card.bits.length;
  const holes = card.bits.split("").map((bit, i) => {
    const cx = n1(x0 + 10 + step * (i + 0.5));
    return bit === "1"
      ? `<circle class="hole-in" style="animation-delay:${n1(bar(walk) * (0.3 + i * 0.07))}s" cx="${cx}" cy="${y0 + 26}" r="4" fill="#1a110b"/>`
      : `<circle cx="${cx}" cy="${y0 + 26}" r="4" fill="none" stroke="#b9a77e" stroke-width="0.8" stroke-dasharray="1.5 1.5"/>`;
  }).join("");
  return `<g class="card-in"><title>${esc(`@LAT${card.a}LON${card.b} is the pair ⟨${card.a}, ${card.b}⟩, and Cantor's pairing makes it one number: ${card.n}, ${card.bits} in binary. The row is woven in its bits.`)}</title>` +
    `<path d="M${x0 + 20} ${TOP} V${y0} M${x0 + w - 20} ${TOP} V${y0}" stroke="#c9b48a" stroke-width="1"/>` +
    `<rect x="${x0}" y="${y0}" width="${w}" height="38" rx="3" fill="#efe2c0" stroke="${INK}" stroke-width="1.2"/>` +
    `<text x="${x0 + 10}" y="${y0 + 13}" font-family="${SERIF}" font-size="11.5" fill="#3a2a1a">⟨${card.a}, ${card.b}⟩ = ${card.n} · binary ${card.bits}</text>` +
    holes + `</g>`;
}

/* The first row's address: a place, a line of text, a pair of numbers. */
function addressMotif(row, lay) {
  const id = row.recordId;
  const a = latOf(id);
  const b = lonOf(id);
  const x0 = 380;
  const y0 = 96;
  return `<g class="card-in"><path d="M${x0 + 110} ${y0 + 66} V${n1(lay.mid(0))}" stroke="${LINEN}" stroke-width="1" stroke-dasharray="2 2"/>` +
    `<rect x="${x0}" y="${y0}" width="220" height="66" rx="4" fill="#efe2c0" stroke="${INK}" stroke-width="1.2"/>` +
    `<text x="${x0 + 110}" y="${y0 + 22}" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="16" fill="#3a2a1a">@${esc(id)}</text>` +
    `<text x="${x0 + 110}" y="${y0 + 41}" text-anchor="middle" font-family="${SERIF}" font-size="12" fill="#5a4630">a place: ${a}° N, ${b}° E · a line of text</text>` +
    `<text x="${x0 + 110}" y="${y0 + 58}" text-anchor="middle" font-family="${SERIF}" font-size="12" fill="#5a4630">a pair of numbers: ⟨${a}, ${b}⟩ = ${cantor(a, b)}</text></g>`;
}

/* The step's added edge: a red alarm from the thread it ends at. */
function addedMotif(added, th, lay, walk) {
  const x = th.x;
  const y = n1(lay.fell - 4);
  const tx = 452;
  const ty = n1(Math.max(TAG_Y + 30, lay.fell - 52));
  return `<path class="added-in" pathLength="100" d="M${x} ${y} C${x + 40} ${y - 6}, ${tx - 60} ${ty + 4}, ${tx - 6} ${ty}" fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="100" style="--bar:${bar(walk)}s"/>` +
    `<g class="added-tag" style="animation-delay:${n1(bar(walk) * 1.6)}s"><title>${esc(`added for this step: ${added.from} ${added.type} ${added.to}, so a chain ends at ${th.label}`)}</title>` +
    `<rect x="${tx - 6}" y="${ty - 12}" width="${Math.round((added.type.length + added.title.length + 3) * 6.6 + 14)}" height="20" rx="3" fill="#3a1512" stroke="${RED}" stroke-width="1.2"/>` +
    `<text x="${tx + 2}" y="${ty + 2.5}" font-family="${SERIF}" font-size="12" fill="#ffb0a8">${esc(added.type)} → ${esc(added.title)}</text></g>`;
}

/* The parser's refusal, hanging in the fog. */
function rejectMotif(rej, lay, walk) {
  const x = 520;
  const y = n1(Math.max(TAG_Y + 40, (TAG_Y + lay.fell) / 2));
  const label = String(rej.id);
  const w = Math.round(label.length * 7.4 + 20);
  return `<g class="reject-in" style="--bar:${bar(walk)}s"><title>${esc(rej.reason)}</title>` +
    `<rect x="${x - w / 2}" y="${y - 12}" width="${w}" height="22" rx="3" fill="#2a2140" stroke="${RED}" stroke-width="1.2"/>` +
    `<text x="${x}" y="${y + 4}" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="12" fill="#dccfff">${esc(label)}</text>` +
    `<path d="M${x - w / 2 + 6} ${y - 1} H${x + w / 2 - 6}" stroke="${RED}" stroke-width="1.6"/>` +
    `<path d="M${x + w / 2 + 6} ${y - 6} l10 10 M${x + w / 2 + 16} ${y - 6} l-10 10" stroke="${RED}" stroke-width="2.2"/></g>`;
}

/* ------------------------------------------------------------- feeling */

/* The reader's feeling, from the records the step shows, with its
   evidence. It steers the eye only. */
function infer(walk, cur, threads, m) {
  const row = walk.rows[cur];
  const r = row.record;
  const nowT = threads.filter((t) => t.row === cur);
  if (m.ring) return { feel: "content", why: `step ${cur + 1} leads back to step 1 · the cloth is a ring` };
  if (cur === 0) return { feel: "curious", why: "an empty loom · this is its first row" };
  if (!r) return { feel: "curious", why: "a step with no record" };
  const conf = confOf(r);
  const contra = r.edges.find((e) => e.type === "contradicts");
  if (contra) return { feel: "surprised", why: `${short(r.title)} contradicts ${short(contra.title)} · it stays at conf ${conf === null ? "—" : conf}` };
  if (row.alt && conf === 255 && confOf(row.alt) === 255) {
    const base = r.edges.find((e) => STRUCT.has(e.type) && e.kind === "local");
    return { feel: "curious", between: true, why: `two walkers, both at conf 255, both extending ${short(base ? base.title : "the same theory")}` };
  }
  const dec = r.edges.find((e) => e.type === "decides");
  if (dec && conf === 255) return { feel: "content", why: `${short(r.title)} decides ${short(dec.title)} at conf 255` };
  if (m.added) return { feel: "afraid", why: `a ${m.added.type} chain ends at ${m.added.label} · derived and false` };
  if (m.reject) return { feel: "surprised", why: `${m.reject.id} is refused: “${String(m.reject.id).replace(/^@?LAT-?\d+LON/i, "")}” is not a numeral` };
  if (m.walk) {
    const p = m.walk;
    const t = nowT[0];
    if (p.how === "loop") return { feel: "content", why: `the ${p.type} walk returns to ${short(p.start.title)}${t && t.why ? ` · ${t.why}` : ""}` };
    if (p.how === "stop") return { feel: "surprised", why: `the ${p.type} walk stops at ${short(p.end.title)}${t && t.why ? ` · ${t.why}` : ""}` };
    if (p.how === "lane") return { feel: "wonder", why: `${bare(p.end.title)} names ${p.start.code || short(p.start.title)} · names breed names` };
    if (p.how === "anchor") return { feel: "resolved", why: `${short(p.start.title)} derives from ${short(p.end.title)} in ${p.nodes.length - 1} links` };
  }
  if (m.card) return { feel: "curious", why: `@LAT${m.card.a}LON${m.card.b} is also the number ${m.card.n}` };
  if (m.window) {
    const sat = r.edges.find((e) => e.type === "satisfies");
    if (sat) return { feel: "wonder", why: `${r.title.split(",")[0]} satisfies every instance · it is past every numeral` };
    return { feel: "curious", why: `the window holds ${m.window} instances · the list goes on` };
  }
  const sat = r.edges.filter((e) => e.kind === "db" && e.type === "satisfied_in" && e.title);
  if (sat.length >= 2) return { feel: "happy", why: `${listed(sat.map((e) => short(e.title)))} hold in this model` };
  const named = r.edges.find((e) => e.kind === "db" && e.type === "named_by");
  if (named) return { feel: "content", why: `${short(r.title)} is named_by ${named.title} in ${(String(named.store).match(/Exhibit\s+\d+/) || [named.store])[0]}` };
  const wf = r.edges.find((e) => e.type === "witness_for" && e.kind === "local" && e.row >= 0);
  if (wf) {
    // A witness spun from yarn the walk used long ago: the loop comes round.
    const back = walk.rows.find((x) => x.i < cur - 8 && x.cites.some((c) => row.cites.includes(c) && /Witness/.test(c)));
    if (back) return { feel: "happy", why: `${bare(r.title)} is witness_for ${short(wf.title)} · its yarn first ran at step ${back.i + 1}` };
    return { feel: "resolved", why: `${bare(r.title)} is witness_for ${short(wf.title)} · the promise has a name` };
  }
  const wb = r.edges.find((e) => e.type === "witnessed_by" && e.kind === "local" && (e.row < 0 || e.row > cur));
  if (wb) return { feel: "curious", why: `${short(r.title)} promises a witness · ${bare(wb.title)} is not on the walk yet` };
  if (conf === 128 && r.edges.some((e) => e.type === "built_from")) {
    const st = storeOf(walk, row.stem);
    const derived = st && st.records.some((x) => x.edges.some((e) => e.type === "derived_from" && e.target === r.id));
    if (!derived) return { feel: "wonder", why: `${short(r.title)} sits at conf 128 · no derived_from chain ends at it` };
  }
  const builder = walk.rows.slice(0, cur).map((x) => x.record).find((x) => x && x.edges.some((e) => e.type === "built_from" && e.target === r.id));
  if (builder) return { feel: "resolved", why: `${short(builder.title)} is built_from ${short(r.title)} · it stays at conf ${confOf(builder) === null ? "—" : confOf(builder)}` };
  const fogT = threads.find((t) => t.kind === "fog" && t.row === cur);
  if (fogT) return { feel: "doubtful", why: `${fogT.label} is derived_from a chain that runs off the globe` };
  const open = threads.filter((t) => t.kind === "open");
  if (open.length && open.every((t) => t.conf128)) return { feel: "doubtful", why: `${open.length} sentence${open.length > 1 ? "s" : ""} at conf 128 · none decided yet` };
  if (open.length && open[0].why) return { feel: "curious", why: open[0].why };
  return { feel: "content", why: `the row is woven from ${row.cites.length} source${row.cites.length === 1 ? "" : "s"}` };
}

/* The reader: a Toot Toot eye on the warp beam, looking at the focus. */
function readerEye(cx, cy, R, feel, focus, why, between) {
  const id = uid("re");
  const k = R / 10.5;
  const a = Math.atan2(focus.y - cy, focus.x - cx);
  const ox = n1(cx + Math.cos(a) * 2.6 * k);
  const oy = n1(cy + Math.sin(a) * 2.6 * k);
  const tip = `The reader · ${feel} ← ${why}. The feeling moves the eye, never the cloth: attention and valence move what is noticed, never what is believed (TTDB-RFC-0011).`;
  return `<g class="eyeball reader feel-${feel}${between ? " eye-between" : ""}" style="--eye:-2.3s" stroke="${INK}" stroke-width="1.4"><title>${esc(tip)}</title>` +
    `<circle cx="${cx}" cy="${cy}" r="${R + 3.5}" fill="#4a2e18"/>` +
    `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>` +
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff"/>` +
    `<g clip-path="url(#${id})">` +
    `<g transform="translate(${ox} ${oy}) scale(${n1(k * 100) / 100})"><g class="p-look"><circle r="5.25" fill="#f00" stroke="#000" stroke-width="0.8"/><circle class="p-pupil" r="2.6" fill="#000" stroke="none"/></g></g>` +
    `<circle cx="${n1(cx - 0.2 * R)}" cy="${n1(cy - 0.2 * R)}" r="${n1(0.22 * R)}" fill="#fff" fill-opacity="0.8" stroke="none"/>` +
    `<g transform="translate(${cx} ${cy}) scale(${n1(k * 100) / 100})" fill="${SKIN}" stroke-width="1.3"><path class="p-lid-low" d="M-13 15 Q0 12 13 15 V30 H-13Z"/><path class="p-lid" d="M-13 -15 Q0 -11 13 -15 V-30 H-13Z"/></g>` +
    `</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none"/></g>`;
}

/* ------------------------------------------------------------ the scene */

function loom(c) {
  const walk = c.data;
  if (!walk || !walk.byId || !walk.byId.has(c.stepId)) return null;
  const cur = walk.byId.get(c.stepId);
  const row = walk.rows[cur];
  const lay = layout(walk, cur);
  const sec = sectionOf(row);
  const split = Boolean(row.alt);
  const tongues = split ? [TONGUE_A, TONGUE_B] : [WHOLE];
  const tonguesOf = (r) => (r.alt ? [TONGUE_A, TONGUE_B] : [WHOLE]);
  const b = bar(walk);

  // What the step's action shows.
  const m = {
    walk: walkPath(walk, row),
    card: codeCard(walk, row),
    ring: walk.loops && cur > 0 && cur === walk.rows.length - 1,
    window: row.action === "window" ? Number(row.args.max_nodes) || 0 : 0,
    reject: row.action === "parser_reject" ? (storeOf(walk, row.stem) || { rejected: [] }).rejected[0] || null : null,
    fog: sectionRows(walk, sec, cur).some((k) => walk.rows[k].action === "fog"),
    added: null,
  };

  // The part's threads, per walker.
  const placed = tongues.map((t) => ({ t, threads: placeThreads(threadsAt(walk, sec, cur, t.walker), t) }));
  const all = placed[0].threads;
  if (row.action === "add_edge") {
    const th = all.find((x) => x.kind === "alarm");
    const to = recIn(walk, row.stem, normId(row.args.to));
    if (th) m.added = { th, label: th.label, from: normId(row.args.from), type: String(row.args.type || ""), to: normId(row.args.to), title: to ? short(to.title) : normId(row.args.to) };
  }

  // The cloth so far, then this step's row. A split row stays split.
  const reject = m.reject ? 470 : 0;
  let cloth = "";
  for (let k = 0; k <= cur; k++) {
    const r = walk.rows[k];
    const now = k === cur && !m.ring;
    (r.alt && k < cur ? [SLIT_A, SLIT_B] : tonguesOf(r)).forEach((t) => {
      cloth += weaveRow(walk, k, t, lay, {
        current: now, rec: t.walker === "b" ? r.alt : r.record,
        x1: k === cur && reject ? reject : 0, bits: k === cur && m.card ? m.card.bits : "",
      });
    });
  }

  // The selvedge remembers this row's yarn: ticks where it ran before.
  let ticks = "";
  if (!m.ring) {
    for (let k = 0; k < cur; k++) {
      const shared = walk.rows[k].cites.find((x) => row.cites.includes(x));
      if (shared) ticks += `<rect class="ytick" x="${CX0 - 4}" y="${n1(lay.top(k) + 0.6)}" width="3.2" height="${n1(Math.max(2, lay.rh - 2.4))}" fill="${colourOf(walk, shared)}"><title>${esc(`step ${k + 1} is spun from the same yarn`)}</title></rect>`;
    }
  }

  // Earlier parts leave their knots, snags and cuts in the cloth.
  let marks = "";
  const seenSecs = [];
  walk.rows.slice(0, cur).forEach((r) => { const s = sectionOf(r); if (s !== sec && !seenSecs.includes(s)) seenSecs.push(s); });
  seenSecs.forEach((s) => {
    const ks = sectionRows(walk, s, cur);
    const last = ks[ks.length - 1];
    tonguesOf(walk.rows[last]).forEach((t) => {
      placeThreads(threadsAt(walk, s, last, t.walker), t).forEach((th) => {
        if (th.row >= 0) marks += markOf(th, n1(lay.mid(th.row)), false, walk);
        if (th.witness >= 0) marks += markOf({ x: th.x, kind: "named" }, n1(lay.mid(th.witness)), false, walk);
      });
    });
  });

  // Edges: each row's, and this row's per walker.
  const badges = new Set();
  const selvedge = [];
  let edges = "";
  for (let k = 0; k <= cur; k++) {
    const r = walk.rows[k];
    tonguesOf(r).forEach((t) => {
      edges += stitches(walk, k, t, lay, cur, t.walker === "b" ? r.alt : r.record, badges, m.ring ? null : selvedge, m.ring);
    });
  }

  // The open warp, the threads, the shuttles.
  let open = "";
  let threads = "";
  let contra = "";
  let shuttles = "";
  let lanes = "";
  placed.forEach(({ t, threads: ths }) => {
    open += openWarp(t, lay, walk, cur, new Set(ths.map((x) => x.x)), m.ring);
    ths.forEach((th) => {
      threads += threadFull(th, lay, cur, walk);
      contra += contraThread(th, ths, lay, cur, walk);
    });
    shuttles += shuttle(t, lay, walk, cur, t.walker ? LANE[t.walker] : null, { x1: reject, parked: m.ring });
    if (t.walker) {
      const lx = t.x0 + 10;
      const ly = n1(lay.fell - 22);
      lanes += `<g class="lane-in"><circle cx="${lx}" cy="${ly}" r="8" fill="#140d08" stroke="${LANE[t.walker]}" stroke-width="1.6"/><text x="${lx}" y="${n1(ly + 4)}" text-anchor="middle" font-family="${SERIF}" font-size="11" font-weight="bold" fill="${LANE[t.walker]}">${t.walker.toUpperCase()}</text></g>`;
    }
  });

  // The motifs.
  let motifs = "";
  let over = "";
  if (m.walk) motifs += walkMotif(m.walk, lay, cur, walk);
  if (m.window) over += windowMotif(all, m.window, lay);
  if (m.card) over += cardMotif(m.card, walk);
  if (cur === 0) over += addressMotif(row, lay);
  if (m.added) over += addedMotif(m.added, m.added.th, lay, walk);
  if (m.fog) over += `<g class="loom-fog">${fogBanks({ x0: 470, color: "#a99fcc", rows: [{ y: 34, o: 0.12 }, { y: n1(lay.fell - 64), o: 0.18 }, { y: n1(lay.fell - 4), o: 0.24 }] })}</g>`;
  if (m.reject) over += rejectMotif(m.reject, lay, walk);

  // The last step leads back to the first: the cloth turns as a ring.
  let body;
  if (m.ring) {
    const h = n1((cur + 1) * lay.rh);
    const cid = uid("rc");
    const seam = `<path d="M${CX0} ${n1(lay.fell)} H${CX1}" stroke="${DYE}" stroke-width="1.4" stroke-dasharray="5 3"><title>next@ from the last step to the first: the seam that makes the ring</title></path>`;
    const turn = cloth + `<g class="past">${marks}</g>` + edges + seam;
    body = [`<defs><clipPath id="${cid}"><rect x="100" y="${n1(lay.fell - 1)}" width="${W - 100}" height="${n1(BASE - lay.fell + 1)}"/></clipPath></defs>` +
      `<g clip-path="url(#${cid})"><g class="ring-turn" style="--h:${h}px;--dur:${n1((cur + 1) * b)}s">${turn}<g transform="translate(0 ${-h})">${turn}</g></g></g>`,
      threads, shuttles];
  } else {
    body = [cloth, ticks, `<g class="past">${marks}</g>`, edges, threads, contra, motifs, shuttles];
  }

  // The reader's feeling, and where its eye rests.
  const sense = infer(walk, cur, all, m);
  const nowT = all.find((t) => t.row === cur);
  let focus = { x: 246, y: (TOP + lay.fell) / 2 };
  if (m.ring) focus = { x: 368, y: (lay.fell + BASE) / 2 };
  else if (split) focus = { x: 368, y: lay.fell };
  else if (m.added) focus = { x: 452, y: lay.fell - 52 };
  else if (m.reject) focus = { x: 520, y: (TAG_Y + lay.fell) / 2 };
  else if (m.card) focus = { x: 483, y: 80 };
  else if (cur === 0) focus = { x: 490, y: 128 };
  else if (m.walk) focus = { x: 392 + (m.walk.nodes.length - 1) * 17, y: lay.mid(cur) };
  else if (nowT) focus = { x: nowT.x, y: lay.mid(cur) };
  const eye = readerEye(74, 26, 18, sense.feel, focus, sense.why, sense.between);

  const caption = `<text x="106" y="21" font-family="${SERIF}" font-size="17" fill="#f4e6c8"><tspan font-weight="bold">${esc(sense.feel)}</tspan><tspan fill="#c9b48a"> ← </tspan><tspan font-style="italic">${esc(sense.why)}</tspan></text>`;
  // The breast beam names the row's sources, without Wikipedia's
  // disambiguations, small enough to fit.
  const names = row.cites.map((key) => walk.articles.find((x) => x.key === key)).map((a) => ({ a, name: a.title.replace(/\s*\([^)]*\)\s*$/, "") }));
  const chars = 10 + names.reduce((n, x) => n + x.name.length + 5, 0);
  const fs = n1(Math.max(11, Math.min(15, 560 / (chars * 0.5))));
  const yarnLine = `<text x="40" y="${BASE + 21}" font-family="${SERIF}" font-size="${fs}" fill="#f4e6c8"><tspan fill="#c9b48a" font-style="italic">yarn from </tspan>` +
    names.map(({ a, name }, i) => `${i ? `<tspan fill="#c9b48a"> · </tspan>` : ""}<tspan fill="${yarn(a.order)}">●</tspan> ${esc(name)}`).join("") + `</text>`;

  return {
    set: wall(),
    // Past the Lindenbaum walk the cloth carries a lot of history: a narrow
    // stage shows less of it (stage.css).
    cls: ["loom", split ? "loom-split" : "", m.ring ? "loom-ring" : "", cur >= 11 ? "loom-dense" : ""].filter(Boolean),
    back: [creel(walk, cur, lay), open],
    body,
    over: [lanes, over],
    top: [selvedge.join(""), caption, yarnLine, eye],
  };
}

/* Every step of the essay is woven; the walk says what each one shows. */
const steps = {};
for (let n = 1; n <= 24; n++) steps[`LAT0LON${n}`] = loom;

export const essay = {
  tokens: [],
  accent: DYE,
  ground: "#1a110b",
  frame: loomFrame,
  steps,
};
