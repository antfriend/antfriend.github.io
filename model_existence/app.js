/* model_existence/app.js — The map that names itself, as a walk.

   One page in three regions: an orbit of TTDB stores (top third), one large
   advance button on the divider, and a record panel (bottom two thirds).
   The walk is itself a TTDB store, narrative_ttdb.md: its records are the
   steps, joined by next@ edges that loop, so the button follows data.

   Pieces of the site's two globe browsers are copied in rather than
   imported, because js/index.js and js/index-ttdb.js bind to DOM ids when
   they load. Each copied function says where it came from. */

import { renderLatex } from "../js/latex-renderer.js";

/* ------------------------------------------------------------ constants */

const NARRATIVE = "narrative";
const STORE_PATHS = {
  narrative: "narrative_ttdb.md",
  ex1_ring: "stores/ex1_ring_ttdb.md",
  ex1_line: "stores/ex1_line_ttdb.md",
  ex2_henkin_theory: "stores/ex2_henkin_theory_ttdb.md",
  ex3_term_model: "stores/ex3_term_model_ttdb.md",
  ex4_finite_window: "stores/ex4_finite_window_ttdb.md",
  ex5_coded_store: "stores/ex5_coded_store_ttdb.md",
  ex6_self_reference: "stores/ex6_self_reference_ttdb.md",
  ex7_off_the_globe: "stores/ex7_off_the_globe_ttdb.md",
};

/* The orbit, in order. Exhibit 1 is one slot holding two stores: the ring in
   the centre and the line on a small twin globe beside it. */
const SLOTS = [
  { badge: "N", stems: [NARRATIVE] },
  { badge: "1", stems: ["ex1_ring", "ex1_line"] },
  { badge: "2", stems: ["ex2_henkin_theory"] },
  { badge: "3", stems: ["ex3_term_model"] },
  { badge: "4", stems: ["ex4_finite_window"] },
  { badge: "5", stems: ["ex5_coded_store"] },
  { badge: "6", stems: ["ex6_self_reference"] },
  { badge: "7", stems: ["ex7_off_the_globe"] },
];

const CENTER = { cyFrac: 0.96, radiusFrac: 0.88, maxWidthFrac: 0.30, portraitWidthFrac: 0.44 };
const FOCUS_LAT_DEG = 38; // record rests 38° up the face, well clear of the button
const FOCUS = { y: Math.sin(rad(FOCUS_LAT_DEG)), z: Math.cos(rad(FOCUS_LAT_DEG)) };

// From js/index.js: the legacy side-globe size, a quarter of the centre globe.
const DB_SIDE_GLOBE_SCALE = 0.25;

const EASE = 0.14;          // per-frame share of the remaining turn, as on the main site
const EASE_COAST = 0.07;    // let go of a drag and glide the nearest record home
const HOP_MS = 600;         // one hop of a `walk` overlay
const SPIN_MS = 1500;       // the loop restart's extra full turn
const TWIN_SWAP_MS = 520;   // ring <-> line cross-slide
const LANE_A = "#7cc7ff";
const LANE_B = "#ffb454";
const ALARM = "#ff5a4f";

// The song loops from the reader's first press: browsers allow sound only
// after an interaction, and the walk is driven by presses anyway.
const SONG_PATH = "../sounds/hello_you_why.MP3";

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
function reduceMotion() { return reduceMotionQuery.matches; }

/* ---------------------------------------------------------------- state */

const els = {
  orbit: document.getElementById("orbit"),
  record: document.getElementById("recordView"),
  advance: document.getElementById("advance"),
  glyph: document.querySelector("#advance .glyph"),
  counter: document.querySelector("#advance .counter"),
  status: document.getElementById("status"),
};
const ctx = els.orbit.getContext("2d");

const state = {
  stores: new Map(),     // stem -> parsed store
  dbIds: new Map(),      // mmpdb.db_id -> stem
  steps: [],
  stepIndex: 0,
  activeStem: NARRATIVE,
  selectedId: null,
  offWalk: false,
  width: 1,
  height: 1,
  rotLat: 0,
  rotLon: 0,
  targetLat: 0,
  targetLon: 0,
  ease: EASE,
  spin: null,            // { start, dur }: extra longitude turn for the loop restart
  shift: null,           // orbit shift in flight
  shiftPx: 0,
  twinSwap: null,        // { start, dur, to }
  overlay: null,         // the current step's action, while it is on screen
  tempEdge: null,        // add_edge: { stem, from, edge }
  dragging: false,
  dragMoved: false,
  dragX: 0,
  dragY: 0,
  hits: [],              // side and twin globe hit targets
};

/* ---------------------------------------------------------------- utils */

function rad(deg) { return (deg * Math.PI) / 180; }

// From js/index.js: angleDelta, unchanged.
function angleDelta(target, current) {
  let delta = target - current;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

// From js/index.js: easeInOutCubic, unchanged.
function easeInOutCubic(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// From js/index.js: hashRecordId, unchanged.
function hashRecordId(recordId) {
  let hash = 2166136261;
  for (let i = 0; i < recordId.length; i += 1) {
    hash ^= recordId.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// From js/index.js: pickDeterministicNodeColor, unchanged.
function pickDeterministicNodeColor(recordId) {
  const hash = hashRecordId(recordId);
  const hue = hash % 360;
  const saturation = 62 + (Math.floor(hash / 360) % 22);
  const lightness = 48 + (Math.floor(hash / (360 * 22)) % 16);
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* -------------------------------------------------------- tiny YAML reader */

/* Enough YAML for mmpdb, cursor and me-step blocks: nested maps by indent,
   lists of scalars, quoted scalars and one-line flow maps `{ a: 1, b: x }`. */
function parseScalar(raw) {
  const v = raw.trim();
  if (v === "") return "";
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) return v.slice(1, -1);
  if (v.startsWith("{") && v.endsWith("}")) {
    const map = {};
    v.slice(1, -1).split(",").forEach((pair) => {
      const i = pair.indexOf(":");
      if (i > 0) map[pair.slice(0, i).trim()] = parseScalar(pair.slice(i + 1));
    });
    return map;
  }
  if (v === "[]") return [];
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  if (v === "true") return true;
  if (v === "false") return false;
  return v;
}

function parseYaml(text) {
  const root = {};
  const stack = [{ indent: -1, node: root }];
  let pendingKey = null; // { parent, key, indent } waiting to learn map vs list
  text.split(/\r?\n/).forEach((rawLine) => {
    if (!rawLine.trim() || rawLine.trim().startsWith("#")) return;
    const indent = rawLine.match(/^\s*/)[0].length;
    const line = rawLine.trim();
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) stack.pop();
    let parent = stack[stack.length - 1].node;
    if (line.startsWith("- ")) {
      if (pendingKey && !Array.isArray(pendingKey.parent[pendingKey.key])) {
        pendingKey.parent[pendingKey.key] = [];
        stack.push({ indent: pendingKey.indent, node: pendingKey.parent[pendingKey.key] });
        parent = pendingKey.parent[pendingKey.key];
      }
      if (Array.isArray(parent)) parent.push(parseScalar(line.slice(2)));
      return;
    }
    const i = line.indexOf(":");
    if (i <= 0 || Array.isArray(parent)) return;
    const key = line.slice(0, i).trim().replace(/^"|"$/g, "");
    const rest = line.slice(i + 1);
    if (rest.trim() === "") {
      parent[key] = {};
      pendingKey = { parent, key, indent };
      stack.push({ indent, node: parent[key] });
    } else {
      parent[key] = parseScalar(rest);
      pendingKey = null;
    }
  });
  return root;
}

function fencedBlock(text, lang) {
  const m = text.match(new RegExp("^```" + lang + "\\s*\\r?\\n([\\s\\S]*?)^```", "m"));
  return m ? m[1] : null;
}

/* ---------------------------------------------------------------- parser */

const ID_RE = /^LAT(-?\d+)LON(-?\d+)$/i;
const HEADER_RE = /^@LAT(-?\d+)LON(-?\d+)\s*(\|.*)?$/i;

/* Edges come in both syntaxes: `type@LATxLONy` (RFC) and `type>target`
   (main site). `db:<db_id>` and `db:<db_id>#LATxLONy` cross into another
   store. A target that is not a valid id is kept as `unresolved`, never
   dropped. */
function parseEdge(raw) {
  const m = raw.trim().match(/^([A-Za-z_][\w-]*)\s*(?:@|>)\s*(.+)$/);
  if (!m) return null;
  const type = m[1];
  let target = m[2].trim();
  if (/^db:/i.test(target)) {
    const [db, rec] = target.slice(3).split("#");
    const recId = rec ? rec.replace(/^@/, "") : null;
    return { type, kind: "db", db: db.trim(), target: recId && ID_RE.test(recId) ? normId(recId) : null, raw: raw.trim() };
  }
  target = target.replace(/^@/, "");
  if (ID_RE.test(target)) return { type, kind: "local", target: normId(target), raw: raw.trim() };
  return { type, kind: "unresolved", target, raw: raw.trim() };
}

function normId(token) {
  const m = token.match(ID_RE);
  return "LAT" + Number(m[1]) + "LON" + Number(m[2]);
}

// From js/index.js: parseEpistemicWeight, unchanged apart from taking lines.
function parseEpistemicWeight(lines) {
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (t === "") continue;
    if (t === "[ew]") { start = i; break; }
    break;
  }
  if (start < 0) return { ew: null, remaining: lines };
  let end = -1;
  for (let i = start + 1; i < lines.length; i++) {
    if (lines[i].trim() === "[/ew]") { end = i; break; }
  }
  if (end < 0) return { ew: null, remaining: lines };
  const ew = { conf: 128, rev: 0, sal: 0, touched: 0 };
  for (let i = start + 1; i < end; i++) {
    const m = lines[i].trim().match(/^([a-z]{1,16}):(\d+)$/);
    if (!m) continue;
    const k = m[1];
    const v = parseInt(m[2], 10);
    if (k === "conf") ew.conf = Math.min(255, Math.max(0, v));
    else if (k === "rev") ew.rev = Math.min(65535, Math.max(0, v));
    else if (k === "sal") ew.sal = Math.min(255, Math.max(0, v));
    else if (k === "touched") ew.touched = Math.min(4294967295, Math.max(0, v));
  }
  ew.eps = Math.round(ew.sal * (255 - ew.conf) / 255);
  return { ew, remaining: lines.slice(end + 1) };
}

/* Started from parseTtdb in js/index-ttdb.js, with three changes: both edge
   syntaxes, db: targets, and no silent drops — a section whose header starts
   with @LAT but fails the id pattern goes into store.rejected with its raw
   text and the reason. */
function parseTtdb(text, stem) {
  const store = {
    stem,
    ok: true,
    error: "",
    title: (text.match(/^#\s+(.+)$/m) || [])[1] || stem,
    meta: {},
    cursor: {},
    records: [],
    byId: new Map(),
    rejected: [],
    structure: [],
  };
  const mm = fencedBlock(text, "mmpdb");
  const cur = fencedBlock(text, "cursor");
  store.meta = mm ? parseYaml(mm) : {};
  store.cursor = cur ? parseYaml(cur) : {};
  store.dbId = store.meta.db_id || stem;
  store.name = store.meta.db_name || store.title;
  store.role = (store.meta.umwelt && store.meta.umwelt.role) || "";
  store.display = store.meta.display || null;
  store.maxNodes = Number((store.meta.cursor_policy || {}).max_nodes) || Infinity;
  store.structure = checkStructure(text, mm, cur);

  text.split(/^---\s*$/m).forEach((chunk) => {
    const lines = chunk.split(/\r?\n/);
    const headerIdx = lines.findIndex((l) => /^@LAT/i.test(l.trim()));
    if (headerIdx < 0) return;
    const headerLine = lines[headerIdx].trim();
    const m = headerLine.match(HEADER_RE);
    const fields = headerLine.split("|").map((s) => s.trim());
    if (!m) {
      const idToken = fields[0];
      store.rejected.push({
        raw: chunk.trim(),
        header: headerLine,
        id: idToken,
        reason: `${idToken} is not an address: the longitude "${idToken.replace(/^@LAT-?\d+LON/i, "")}" is not a numeral, so this section has no place on the globe.`,
        edges: edgesFrom(fields),
        title: titleFrom(lines.slice(headerIdx + 1)),
      });
      return;
    }
    const id = "LAT" + Number(m[1]) + "LON" + Number(m[2]);
    const attrs = {};
    fields.slice(1).forEach((f) => {
      const i = f.indexOf(":");
      if (i > 0) attrs[f.slice(0, i).trim()] = f.slice(i + 1).trim();
    });
    const { ew, remaining } = parseEpistemicWeight(lines.slice(headerIdx + 1));
    const rec = {
      id,
      lat: Number(m[1]),
      lon: Number(m[2]),
      header: headerLine,
      attrs,
      tags: (attrs.tags || "").split(/[\s,]+/).filter(Boolean),
      edges: edgesFrom(fields),
      ew,
      title: titleFrom(remaining) || id,
      body: remaining.join("\n").trim(),
      step: null,
    };
    const stepYaml = fencedBlock(rec.body, "me-step");
    if (stepYaml) rec.step = parseYaml(stepYaml);
    store.records.push(rec);
    store.byId.set(id, rec);
  });
  return store;
}

function edgesFrom(fields) {
  const rel = fields.find((f) => /^relates:/i.test(f));
  if (!rel) return [];
  return rel.replace(/^relates:/i, "").split(",").map(parseEdge).filter(Boolean);
}

function titleFrom(lines) {
  const line = lines.find((l) => /^##\s+/.test(l));
  return line ? line.replace(/^##\s+/, "").trim() : "";
}

/* TTDB-RFC-0001 §1: title line, fenced mmpdb, fenced cursor, then records
   separated by `---`, in that order. */
function checkStructure(text, mm, cur) {
  const problems = [];
  const title = text.search(/^#\s+\S/m);
  const mmAt = text.search(/^```mmpdb/m);
  const curAt = text.search(/^```cursor/m);
  const recAt = text.search(/^@LAT/m);
  if (title !== 0) problems.push("no title line first");
  if (!mm) problems.push("no mmpdb block");
  if (!cur) problems.push("no cursor block");
  if (recAt < 0) problems.push("no records");
  if (mm && cur && !(title < mmAt && mmAt < curAt && curAt < recAt)) problems.push("sections out of order");
  return problems;
}

function storeFor(stem) { return state.stores.get(stem); }
function activeStore() { return storeFor(state.activeStem); }

function resolveDb(dbId) { return state.dbIds.get(dbId) || null; }

/* Shown edges, including a temporary add_edge while its step is on screen. */
function edgesOf(store, rec) {
  const edges = rec.edges.slice();
  const t = state.tempEdge;
  if (t && t.stem === store.stem && t.from === rec.id) edges.push(t.edge);
  return edges;
}

/* ----------------------------------------------------------- coordinates */

/* The exhibits keep the essay's RFC-style ids, whose lon runs 0..9; drawn
   raw they would bunch up. An mmpdb `display` block spreads them; ids,
   links and headers always show the true coordinates. */
function displayCoords(store, id) {
  const rec = store && store.byId.get(id);
  if (!rec) return [0, 0];
  const d = store.display || {};
  const lat = rec.lat * (Number(d.lat_scale) || 1);
  const lon = rec.lon * (Number(d.lon_scale) || 1) + (Number(d.lon_offset) || 0);
  return [Math.max(-90, Math.min(90, lat)), lon];
}

// From js/index-ttdb.js: orientationFor, taking (lat, lon) in degrees.
function orientationFor(lat, lon) {
  const la = rad(lat);
  const lo = rad(lon);
  const x = Math.cos(la) * Math.sin(lo);
  const y = Math.sin(la);
  const z = Math.cos(la) * Math.cos(lo);
  return { lon: -Math.atan2(x, z), lat: Math.atan2(y, Math.hypot(x, z)) };
}

/* The rotation that brings a record to the focus point, FOCUS_LAT_DEG up
   the visible face: y1 = sin(la - rotLat) = sin(38°). */
function focusRotation(stem, id) {
  const store = storeFor(stem);
  const [lat, lon] = displayCoords(store, id);
  const o = orientationFor(lat, lon);
  return { lat: o.lat - rad(FOCUS_LAT_DEG), lon: o.lon };
}

function spinOffset() {
  if (!state.spin) return 0;
  const t = (performance.now() - state.spin.start) / state.spin.dur;
  if (t >= 1) { state.spin = null; return 0; }
  return Math.PI * 2 * (1 - easeInOutCubic(t));
}

// From js/index.js: projectPoint, unchanged apart from the loop spin.
function projectPoint(lat, lon, rot) {
  const r = rot || { lat: state.rotLat, lon: state.rotLon + spinOffset() };
  const latR = (lat * Math.PI) / 180;
  const lonR = (lon * Math.PI) / 180;
  const x = Math.cos(latR) * Math.sin(lonR);
  const y = Math.sin(latR);
  const z = Math.cos(latR) * Math.cos(lonR);

  const cosY = Math.cos(r.lon);
  const sinY = Math.sin(r.lon);
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;

  const cosX = Math.cos(r.lat);
  const sinX = Math.sin(r.lat);
  const y1 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  return [x1, y1, z2];
}

/* How squarely a projected point faces the focus point, 1 dead on. */
function facing(p) {
  return p[1] * FOCUS.y + p[2] * FOCUS.z;
}

function geometry() {
  const H = state.height;
  const W = state.width;
  const widthFrac = W < H * 1.2 ? CENTER.portraitWidthFrac : CENTER.maxWidthFrac;
  const radius = Math.max(30, Math.min(H * CENTER.radiusFrac, W * widthFrac));
  return { cx: W / 2 + state.shiftPx, cy: H * CENTER.cyFrac, radius };
}

/* ------------------------------------------------------------- validator */

function isAxiom(rec) { return rec.tags.includes("axiom"); }

/* Records whose body asserts ∃ and that have no witnessed_by@ edge.
   Witness records themselves (witness_for@) carry ∃ only in a premise. */
function missingWitnesses(store) {
  return store.records.filter((rec) =>
    rec.body.includes("∃") &&
    !rec.edges.some((e) => e.type === "witness_for") &&
    !rec.edges.some((e) => e.type === "witnessed_by"));
}

/* Follows derived_from@ edges back to records tagged axiom. Returns the
   chain from `id` to an axiom, or null when no chain gets there. */
function proofChain(store, id, seen = new Set()) {
  const rec = store.byId.get(id);
  if (!rec || seen.has(id)) return null;
  if (isAxiom(rec)) return [id];
  seen.add(id);
  for (const edge of edgesOf(store, rec)) {
    if (edge.type !== "derived_from" || edge.kind !== "local") continue;
    const rest = proofChain(store, edge.target, seen);
    if (rest) return [id].concat(rest);
  }
  return null;
}

/* A record whose body claims "no chain ... ends at @X" is checked against
   proofChain. Derived and false at once is the thing a sound store avoids. */
function soundness(store) {
  const out = [];
  store.records.forEach((rec) => {
    const m = rec.body.match(/no chain[^@]*ends at @(LAT-?\d+LON-?\d+)/i);
    if (!m) return;
    const about = normId(m[1]);
    const chainTo = proofChain(store, about);
    const derived = proofChain(store, rec.id);
    out.push({
      id: rec.id,
      about,
      claimTrue: !chainTo,
      derived: Boolean(derived),
      flag: derived && chainTo ? "derived and false" : "",
    });
  });
  return out;
}

// Cantor pairing: (x + y)(x + y + 1) / 2 + y. ⟨70, 7⟩ = 3010.
function cantor(lat, lon) {
  return ((lat + lon) * (lat + lon + 1)) / 2 + lon;
}

/* S1 = ∀x ∃y east(x, y), judged over the lane-10 nodes. */
function judgeS1(store) {
  const nodes = store.records.filter((r) => r.lat === 10);
  const stuck = nodes.find((r) => !r.edges.some((e) => e.type === "east" && e.kind === "local"));
  return { holds: !stuck, stuck };
}

function validate(store) {
  return {
    missing: missingWitnesses(store),
    sound: soundness(store),
    hasWitnesses: store.records.some((r) => r.edges.some((e) => /witness/.test(e.type))),
    hasAxioms: store.records.some(isAxiom),
  };
}

/* One line of verdicts under a record's header. */
function verdictFor(store, rec) {
  const v = validate(store);
  const parts = [];
  if (store.stem === "ex5_coded_store") parts.push(`⟨${rec.lat}, ${rec.lon}⟩ = ${cantor(rec.lat, rec.lon)}`);
  if (rec.title === "S1") {
    const s1 = judgeS1(store);
    parts.push(s1.holds ? "S1 holds: every node has an east neighbour" : `S1 fails: ${s1.stuck.title} has nothing to its east`);
  }
  if (v.hasWitnesses && rec.body.includes("∃") && !rec.edges.some((e) => e.type === "witness_for")) {
    const w = rec.edges.find((e) => e.type === "witnessed_by" && e.kind === "local");
    parts.push(w ? `∃ witnessed by ${titleIn(store, w.target)}` : "∃ with no witness");
    if (!v.missing.length) parts.push("every ∃ in the store has a witness");
  }
  if (v.hasAxioms) {
    if (isAxiom(rec)) parts.push("axiom");
    else if (edgesOf(store, rec).some((e) => e.type === "derived_from")) {
      const chain = proofChain(store, rec.id);
      parts.push(chain ? `derived: ${chain.length - 1} steps back to an axiom` : "no chain reaches an axiom");
    }
  }
  const claim = v.sound.find((s) => s.id === rec.id);
  if (claim) {
    if (claim.flag) parts.push("DERIVED AND FALSE");
    else if (!claim.claimTrue) parts.push("claim false: a chain ends here");
    else if (store.records.some((r) => r.edges.some((e) => e.kind === "unresolved"))) parts.push("claim true for every chain the parser can read");
    else parts.push("claim true: no chain ends here");
  }
  rec.edges.filter((e) => e.kind === "unresolved").forEach((e) => parts.push(`unreadable edge: ${e.raw}`));
  return { text: parts.join(" · "), alarm: Boolean(claim && claim.flag) };
}

function titleIn(store, id) {
  const rec = store.byId.get(id);
  return rec ? rec.title : id;
}

/* ------------------------------------------------------------- the walk */

/* Steps follow next@ from the narrative cursor's selection until the loop
   closes. The loop is data: the last step's next@ points at the first. */
function buildSteps() {
  const store = storeFor(NARRATIVE);
  if (!store || !store.ok || !store.records.length) return [];
  const sel = ((store.cursor.selected || [])[0] || "").replace(/^@/, "");
  let id = store.byId.has(sel) ? sel : store.records[0].id;
  const steps = [];
  const seen = new Set();
  while (id && !seen.has(id)) {
    seen.add(id);
    const rec = store.byId.get(id);
    if (!rec) break;
    const s = rec.step || {};
    const stem = s.store === NARRATIVE || !s.store ? NARRATIVE : String(s.store);
    steps.push({
      id,
      rec,
      stem,
      recordId: s.record ? normId(String(s.record)) : id,
      action: s.action || null,
      args: s.action_args || {},
      title: rec.title,
      narration: narrationOf(rec),
    });
    const next = rec.edges.find((e) => e.type === "next" && e.kind === "local");
    id = next ? next.target : null;
  }
  return steps;
}

/* Every step and every exhibit record ends with a "Wikipedia:" line
   naming its sources; it is set smaller than the text it cites. */
function markSources(root) {
  root.querySelectorAll("p").forEach((p) => {
    if (/^Wikipedia:/.test(p.textContent)) p.classList.add("sources");
  });
}

function narrationOf(rec) {
  return rec.body
    .replace(/^##\s+.*$/m, "")
    .replace(/```me-step[\s\S]*?```/m, "")
    .trim();
}

function currentStep() { return state.steps[state.stepIndex]; }

function firstStepFor(stem) {
  return state.steps.findIndex((s) => s.stem === stem);
}

function slotOf(stem) {
  return SLOTS.findIndex((slot) => slot.stems.includes(stem));
}

/* ======================================================= record panel */

/* From js/index-ttdb.js, with its geometry and comments: the record panel
   is a window onto a sheet of record slides, and the globe drives the
   sheet, not a clock. Each move to another record is a leg: it starts
   wherever the globe points and ends with the target record at the focus
   point. The target's slide is laid just outside the window along the
   leg's angle, the (lon, lat) step from start to target with lon to the
   right and lat up. Each frame, the sheet shifts by exactly the fraction of
   that rotation the globe has completed. A drag is a chain of legs toward
   whichever record the globe is being turned to.

   Changed here: slides are keyed "stem:id", because exhibits share ids, and
   legTo measures to the focus-adjusted rotation (section 4 of the build
   spec), or the panel would arrive before the record reaches the focus. */

const SLIDE_GAP = 24;       // px of clear panel between neighbouring slides
const DRAG_TAKEOVER = 0.12; // lead a rival record needs to take over a drag leg
const LEG_MIN = rad(0.5);   // a leg shorter than this has no direction
const DRAG_LEG_MIN = rad(10); // a drag never heads for the record it is already on

const panel = {
  track: null,
  slides: new Map(), // key -> { el, x, y }: slide offset at the leg's start, px
  target: null,      // key sliding in; null while nothing is
  from: null,        // globe rotation { lat, lon } where the leg began
  leg: null,         // rotation step { lat, lon } from `from` to the target
  startH: 0,         // track height when the leg began
  t: 0,              // fraction of the leg's rotation completed
  cross: null,       // a legacy store-change transition in flight
};

function keyOf(stem, id) { return stem + ":" + id; }
function splitKey(key) {
  const i = key.indexOf(":");
  return { stem: key.slice(0, i), id: key.slice(i + 1) };
}

function globeRotation() {
  return { lat: state.rotLat, lon: state.rotLon };
}

function legTo(key) {
  const { stem, id } = splitKey(key);
  const o = focusRotation(stem, id);
  return { lat: o.lat - panel.from.lat, lon: angleDelta(o.lon, panel.from.lon) };
}

/* How far the globe has turned along a leg: 0 at its start, 1 on arrival.
   The globe eases lat and lon by the same factor every frame, so an eased
   leg is a straight line in rotation space and this fraction is exact. Lon
   is unwrapped about the leg's midpoint, so a half-turn leg cannot flip
   sign as it crosses the far side. */
function legProgress(leg) {
  const len2 = leg.lat * leg.lat + leg.lon * leg.lon;
  if (len2 < LEG_MIN * LEG_MIN) return null;
  const mid = panel.from.lon + leg.lon / 2;
  const lon = leg.lon / 2 + angleDelta(state.rotLon, mid);
  const lat = state.rotLat - panel.from.lat;
  return (lat * leg.lat + lon * leg.lon) / len2;
}

function makeSlide(key) {
  const slideEl = document.createElement("div");
  slideEl.className = "record-slide";
  fillSlide(slideEl, key);
  panel.track.appendChild(slideEl);
  const slide = { el: slideEl, x: 0, y: 0 };
  panel.slides.set(key, slide);
  return slide;
}

function dropSlide(key) {
  const slide = panel.slides.get(key);
  if (!slide) return;
  slide.el.remove();
  panel.slides.delete(key);
}

function isMoving() {
  return panel.track.classList.contains("is-moving");
}

/* Only the selected record takes clicks and focus while slides are moving. */
function markActiveSlide() {
  const moving = isMoving();
  const activeKey = keyOf(state.activeStem, state.selectedId);
  panel.slides.forEach(function (slide, key) {
    const inert = moving && key !== activeKey;
    if (slide.el.inert !== inert) slide.el.inert = inert;
  });
}

/* Settle on one slide, back in normal flow and sizing the panel itself. */
function restOn(key) {
  Array.from(panel.slides.keys()).forEach(function (k) {
    if (k !== key) dropSlide(k);
  });
  const slide = panel.slides.get(key) || makeSlide(key);
  slide.x = 0;
  slide.y = 0;
  slide.el.style.transform = "";
  slide.el.style.transition = "";
  slide.el.style.opacity = "";
  slide.el.style.position = "";
  panel.track.classList.remove("is-moving");
  panel.track.style.height = "";
  panel.target = null;
  panel.leg = null;
  panel.t = 0;
  // A centred slide stands for the globe facing its record, so the next leg
  // is measured from the record itself, not from wherever the globe drifted.
  const { stem, id } = splitKey(key);
  panel.from = focusRotation(stem, id);
  markActiveSlide();
}

/* Freeze the leg where it stands: fold its progress into every slide's
   offset, so the next leg starts from exactly what is on screen. */
function bake(t) {
  const target = panel.slides.get(panel.target);
  if (target) {
    const sx = target.x * t;
    const sy = target.y * t;
    panel.startH += (target.el.offsetHeight - panel.startH) * t;
    panel.slides.forEach(function (slide) {
      slide.x -= sx;
      slide.y -= sy;
    });
  }
  panel.target = null;
  panel.leg = null;
  panel.t = 0;
}

/* Slides wholly outside the window will not be seen again on this leg. */
function pruneHidden(keepKey) {
  const w = panel.track.clientWidth;
  const h = panel.startH;
  Array.from(panel.slides.keys()).forEach(function (key) {
    if (key === keepKey) return;
    const s = panel.slides.get(key);
    const showing = s.x < w - 0.5 && s.x + w > 0.5 && s.y < h - 0.5 && s.y + s.el.offsetHeight > 0.5;
    if (!showing) dropSlide(key);
  });
}

/* How far along (ux, uy) a new slide of height newH must sit to clear the
   window and every other slide on the sheet. Two boxes are clear once they
   separate along either axis; the slide has to clear all of them. */
function clearance(ux, uy, newH, newKey) {
  const w = panel.track.clientWidth + SLIDE_GAP;
  const boxes = [{ x: 0, y: 0, h: panel.startH }];
  panel.slides.forEach(function (s, key) {
    if (key !== newKey) boxes.push({ x: s.x, y: s.y, h: s.el.offsetHeight });
  });
  let reach = 0;
  boxes.forEach(function (b) {
    const alongX = Math.abs(ux) > 1e-6 ? (w + Math.sign(ux) * b.x) / Math.abs(ux) : Infinity;
    let alongY = Infinity;
    if (uy > 1e-6) alongY = (b.y + b.h + SLIDE_GAP) / uy;
    else if (uy < -1e-6) alongY = (newH + SLIDE_GAP - b.y) / -uy;
    reach = Math.max(reach, Math.min(alongX, alongY));
  });
  return reach;
}

function beginLeg(key) {
  if (!panel.track) return;
  finishCross();
  if (!panel.slides.size) { restOn(key); return; }
  if (panel.target === key) return; // already on its way in
  const resting = panel.slides.get(key);
  if (!panel.target && panel.slides.size === 1 && resting && !resting.x && !resting.y) {
    fillSlide(resting.el, key); // same record, new context (a new step or off the walk)
    return;
  }

  if (panel.target) {
    // Retarget mid-leg: freeze what is on screen and measure on from here.
    bake(panel.t);
    panel.from = globeRotation();
  } else {
    // The sheet already stands for the globe at panel.from: the record it
    // rests on, or the start of a leg a drag backed out of.
    panel.startH = panel.track.offsetHeight;
  }
  const leg = legTo(key);
  const len = Math.hypot(leg.lat, leg.lon);
  if (len < LEG_MIN || reduceMotion()) { restOn(key); fadeIn(key); return; } // the globe is already there

  panel.track.style.height = panel.startH.toFixed(1) + "px";
  panel.track.classList.add("is-moving");
  pruneHidden(key);

  if (!panel.slides.has(key)) {
    // Screen x follows view lon (= -rotLon), screen y runs against lat.
    const ux = -leg.lon / len;
    const uy = -leg.lat / len;
    const slide = makeSlide(key);
    const reach = clearance(ux, uy, slide.el.offsetHeight, key);
    slide.x = ux * reach;
    slide.y = uy * reach;
  } else {
    fillSlide(panel.slides.get(key).el, key);
  }
  panel.target = key;
  panel.leg = leg;
  panel.t = 0;
  layoutSlides();
}

function layoutSlides() {
  const target = panel.target ? panel.slides.get(panel.target) : null;
  const t = target ? panel.t : 0;
  const endH = target ? target.el.offsetHeight : panel.startH; // read before writing
  const sx = target ? target.x * t : 0;
  const sy = target ? target.y * t : 0;
  panel.slides.forEach(function (slide) {
    slide.el.style.transform =
      "translate3d(" + (slide.x - sx).toFixed(2) + "px, " + (slide.y - sy).toFixed(2) + "px, 0)";
  });
  panel.track.style.height = (panel.startH + (endH - panel.startH) * t).toFixed(1) + "px";
  markActiveSlide();
}

/* While a hand holds the globe there is no destination, so the panel follows
   the record the globe is being turned toward: the one with the most
   progress from where the leg began. Passing it rests on it and starts a
   fresh leg; backing out past the start lets it go; a rival has to lead by a
   clear margin before it takes over, and the takeover freezes the sheet
   where it stands so nothing jumps. */
function steerDrag() {
  if (!panel.from) panel.from = globeRotation();
  const store = activeStore();
  let best = null;
  let bestT = 0;
  store.records.forEach(function (record) {
    const key = keyOf(store.stem, record.id);
    const leg = legTo(key);
    if (Math.hypot(leg.lat, leg.lon) < DRAG_LEG_MIN) return;
    const t = legProgress(leg);
    if (t > bestT) { best = key; bestT = t; }
  });

  if (panel.target) {
    const t = legProgress(panel.leg);
    if (t === null) return;
    if (t >= 1) {
      noteOffWalk(splitKey(panel.target).id);
      restOn(panel.target);
    } else if (t <= 0) {
      panel.t = 0;
      panel.target = null;
      panel.leg = null;
    } else if (best !== panel.target && bestT > t + DRAG_TAKEOVER) {
      bake(t);
      panel.from = globeRotation();
    }
    return;
  }
  // A clear lead first, so a one-pixel nudge does not load a record's frame.
  if (best && bestT > 0.01) {
    noteOffWalk(splitKey(best).id, true);
    beginLeg(best);
  }
}

function updatePanel(settled) {
  if (!panel.track || panel.cross || state.shift) return;
  if (state.dragging) steerDrag();
  if (!panel.target) {
    if (isMoving()) layoutSlides();
    return;
  }
  const progress = legProgress(panel.leg);
  const t = progress === null ? 1 : Math.max(0, Math.min(1, progress));
  if (!state.dragging && (settled || t > 0.9995)) {
    restOn(panel.target);
    return;
  }
  panel.t = t;
  layoutSlides();
}

/* A crossfade, the only motion left when the reader asks for less. */
function fadeIn(key) {
  const slide = panel.slides.get(key);
  if (!slide) return;
  slide.el.classList.remove("fade-in");
  void slide.el.offsetWidth;
  slide.el.classList.add("fade-in");
}

/* ------------------------------------------ legacy store-change transition */

// From js/index.js: describeRecordTransitionVisuals, the "slide" and "twist"
// styles (the custom-transform and "bloom" branches are not used here).
function describeRecordTransitionVisuals(transition, enterX, enterY, exitX, exitY) {
  const style = typeof transition.style === "string" ? transition.style.trim().toLowerCase() : "slide";
  if (style === "twist") {
    return {
      currentFromTransform: "translate(0px, 0px) scale(1) rotate(0deg)",
      currentToTransform: `translate(${exitX}px, ${exitY}px) scale(0.8) rotate(-18deg)`,
      incomingFromTransform: `translate(${enterX}px, ${enterY}px) scale(1.22) rotate(14deg)`,
      incomingToTransform: "translate(0px, 0px) scale(1) rotate(0deg)",
      incomingOpacityStart: 0.18,
      incomingOpacityEnd: 1,
      currentOpacityEnd: 0,
    };
  }
  return {
    currentFromTransform: "translate(0px, 0px)",
    currentToTransform: `translate(${exitX}px, ${exitY}px)`,
    incomingFromTransform: `translate(${enterX}px, ${enterY}px)`,
    incomingToTransform: "translate(0px, 0px)",
    incomingOpacityStart: null,
    incomingOpacityEnd: 1,
    currentOpacityEnd: 0,
  };
}

/* After queueRecordTransition and renderRecord in js/index.js: the outgoing
   slide leaves and the incoming one enters along (dirX, dirY), on a clock,
   because a store change has no shared globe to drive the sheet. The new
   slide comes from the side the orbit shifted toward. */
function queueRecordTransition(toKey, transition) {
  finishCross();
  if (panel.target) restOn(panel.target);
  const current = Array.from(panel.slides.entries()).find(([k]) => k !== toKey);
  if (!current || reduceMotion()) {
    restOn(toKey);
    fillSlide(panel.slides.get(toKey).el, toKey);
    fadeIn(toKey);
    return;
  }
  const [currentKey, currentSlide] = current;
  dropSlidesExcept(currentKey);
  const travel = Math.round(Math.min(panel.track.clientWidth, 72 + 300 * 0.6));
  const enterX = Math.round(transition.dirX * travel);
  const enterY = Math.round(transition.dirY * travel);
  const visuals = describeRecordTransitionVisuals(transition, enterX, enterY, -enterX, -enterY);
  const incoming = makeSlide(toKey);
  panel.startH = Math.max(currentSlide.el.offsetHeight, incoming.el.offsetHeight);
  panel.track.style.height = panel.startH + "px";
  panel.track.classList.add("is-moving");
  currentSlide.el.style.transform = visuals.currentFromTransform;
  incoming.el.style.transform = visuals.incomingFromTransform;
  incoming.el.style.opacity = String(visuals.incomingOpacityStart === null ? 0.06 : visuals.incomingOpacityStart);
  const token = {};
  panel.cross = { token, toKey, timer: 0 };
  markActiveSlide();
  requestAnimationFrame(() => {
    if (!panel.cross || panel.cross.token !== token) return;
    const alpha = Math.max(180, Math.round(transition.durationMs * 0.9));
    [currentSlide.el, incoming.el].forEach((node) => {
      node.style.transition = `transform ${transition.durationMs}ms linear, opacity ${alpha}ms linear`;
    });
    currentSlide.el.style.transform = visuals.currentToTransform;
    currentSlide.el.style.opacity = String(visuals.currentOpacityEnd);
    incoming.el.style.transform = visuals.incomingToTransform;
    incoming.el.style.opacity = String(visuals.incomingOpacityEnd);
  });
  panel.cross.timer = setTimeout(() => {
    if (panel.cross && panel.cross.token === token) finishCross();
  }, transition.durationMs + 80);
}

/* Land a store-change transition at once, so a new press never queues. */
function finishCross() {
  if (!panel.cross) return;
  const { toKey, timer } = panel.cross;
  clearTimeout(timer);
  panel.cross = null;
  restOn(toKey);
}

function dropSlidesExcept(key) {
  Array.from(panel.slides.keys()).forEach((k) => { if (k !== key) dropSlide(k); });
}

/* ---------------------------------------------------------- slide content */

function fillSlide(slideEl, key) {
  const { stem, id } = splitKey(key);
  const store = storeFor(stem);
  slideEl.replaceChildren();
  slideEl.dataset.key = key;
  const step = currentStep();
  const onStep = step && !state.offWalk && step.stem === stem && step.recordId === id;

  const narration = el("div", "narration");
  if (onStep) {
    narration.appendChild(el("p", "step-tag", `Step ${state.stepIndex + 1} · ${step.title}`));
    narration.appendChild(renderMarkdown(step.narration));
    markSources(narration);
    if (step.action === "window") {
      const n = Number(step.args.max_nodes) || store.maxNodes;
      narration.appendChild(el("p", "window-note", `window: ${n} of ∞`));
    }
  } else if (step) {
    const next = (state.stepIndex + 1) % state.steps.length;
    narration.appendChild(el("p", "off-walk", `Off the walk · press ▶ to rejoin at step ${next + 1}`));
  }
  slideEl.appendChild(narration);

  if (!store || !store.ok) {
    const err = el("div", "record-frame is-error");
    err.appendChild(el("p", "record-header", `${STORE_PATHS[stem] || stem}`));
    err.appendChild(el("p", "", `This store did not load: ${store ? store.error : "unknown store"}.`));
    slideEl.appendChild(err);
    return;
  }
  const rec = store.byId.get(id);
  if (!rec) {
    slideEl.appendChild(el("p", "muted", `@${id} is not in ${store.name}.`));
    return;
  }
  slideEl.appendChild(buildRecordFrame(store, rec));
  if (onStep && step.action === "parser_reject" && store.rejected[0]) {
    slideEl.appendChild(buildRejectedFrame(store.rejected[0]));
  }
}

// From js/index.js: buildEpistemicWeightEl, as chips, with conf 128 and 255
// named and EPS always shown.
function buildEpistemicWeightEl(ew) {
  const row = el("div", "record-ew");
  const confWord = ew.conf === 255 ? " · decided" : ew.conf === 128 ? " · undecided" : "";
  const conf = el("span", "chip chip-conf" + (ew.conf === 255 ? " is-decided" : ew.conf === 128 ? " is-undecided" : ""));
  const bar = el("span", "record-ew-conf-bar-bg");
  const fill = el("span", "record-ew-conf-bar-fill");
  fill.style.width = `${((ew.conf / 255) * 100).toFixed(1)}%`;
  bar.appendChild(fill);
  conf.appendChild(bar);
  conf.appendChild(document.createTextNode(`conf ${ew.conf}${confWord}`));
  row.appendChild(conf);
  row.appendChild(el("span", "chip", `rev ${ew.rev}`));
  row.appendChild(el("span", "chip", `sal ${ew.sal}`));
  row.appendChild(el("span", "chip chip-eps", `eps ${ew.eps}`));
  return row;
}

/* After buildRecordFrame in js/index.js: the header line exactly as in the
   file, the validator's verdict, [ew] chips, the body, then the edges. */
function buildRecordFrame(store, rec) {
  const frame = el("article", "record-frame");
  frame.dataset.recordId = rec.id;
  const head = el("div", "record-head");
  head.appendChild(el("code", "record-header", rec.header));
  head.appendChild(el("span", "record-store", store.name));
  frame.appendChild(head);
  const verdict = verdictFor(store, rec);
  if (verdict.text) frame.appendChild(el("p", "verdict" + (verdict.alarm ? " is-alarm" : ""), verdict.text));
  if (rec.ew) frame.appendChild(buildEpistemicWeightEl(rec.ew));
  const body = store.stem === NARRATIVE ? rec.body.replace(narrationOf(rec), "") : rec.body;
  const bodyEl = el("div", "record-body");
  bodyEl.appendChild(renderMarkdown(body));
  markSources(bodyEl);
  frame.appendChild(bodyEl);
  const edges = edgesOf(store, rec);
  if (edges.length) frame.appendChild(buildEdgeList(store, edges));
  return frame;
}

function buildEdgeList(store, edges) {
  const list = el("ul", "record-edges");
  edges.forEach((edge) => {
    const item = el("li");
    item.appendChild(el("em", "", edge.type.replace(/_/g, " ")));
    item.appendChild(document.createTextNode(" "));
    if (edge.kind === "local" && store.byId.has(edge.target)) {
      const a = el("a", "edge", titleIn(store, edge.target));
      a.href = "#";
      a.dataset.gotoLocal = edge.target;
      item.appendChild(a);
      item.appendChild(el("span", "edge-id", ` @${edge.target}`));
    } else if (edge.kind === "db") {
      const stem = resolveDb(edge.db);
      const target = stem && storeFor(stem);
      if (target && target.ok) {
        const recId = edge.target || cursorRecord(target);
        const a = el("a", "edge is-db", `${target.name}${edge.target ? " · " + titleIn(target, edge.target) : ""}`);
        a.href = "#";
        a.dataset.gotoStem = stem;
        a.dataset.gotoId = recId;
        item.appendChild(a);
        item.appendChild(el("span", "edge-id", ` db:${edge.db}${edge.target ? "#" + edge.target : ""}`));
      } else {
        item.appendChild(el("span", "muted", edge.raw));
      }
    } else {
      item.appendChild(el("span", "edge-unresolved", edge.raw));
      if (edge.kind === "unresolved") item.appendChild(el("span", "edge-id", " (not an address)"));
    }
    if (edge.temp) item.classList.add("is-temp");
    list.appendChild(item);
  });
  return list;
}

function buildRejectedFrame(rej) {
  const frame = el("article", "record-frame is-rejected");
  const head = el("div", "record-head");
  head.appendChild(el("code", "record-header", rej.header));
  head.appendChild(el("span", "record-store", "rejected by the parser"));
  frame.appendChild(head);
  frame.appendChild(el("p", "verdict is-alarm", rej.reason));
  const body = el("div", "record-body");
  body.appendChild(renderMarkdown(rej.raw.split(/\r?\n/).slice(1).join("\n").trim()));
  frame.appendChild(body);
  return frame;
}

function cursorRecord(store) {
  const sel = ((store.cursor.selected || [])[0] || "").replace(/^@/, "");
  return store.byId.has(sel) ? sel : (store.records[0] || {}).id;
}

/* ----------------------------------------------------------- markdown */

// From js/index.js: renderMarkdown, cut down to what the stores use
// (paragraphs, headings, lists, blockquotes, fenced code, math blocks).
function renderMarkdown(text) {
  const fragment = document.createDocumentFragment();
  let inCode = false;
  let codeBlock = null;
  let codeBlockLang = "";
  let list = null;
  const flushList = () => {
    if (list) {
      fragment.appendChild(list);
      list = null;
    }
  };
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/g, "");
    if (line.startsWith("```")) {
      if (!inCode) {
        flushList();
        inCode = true;
        codeBlock = document.createElement("pre");
        codeBlockLang = line.slice(3).trim().toLowerCase();
        if (codeBlockLang) codeBlock.dataset.lang = codeBlockLang;
      } else {
        const codeText = codeBlock.textContent || "";
        if (codeBlockLang === "math" || codeBlockLang === "latex") {
          const mathHost = el("div", "math");
          const tex = codeText.trim();
          if (tex) {
            try { renderLatex(mathHost, tex, { displayMode: true }); } catch (e) { mathHost.textContent = tex; }
          }
          fragment.appendChild(mathHost);
        } else {
          fragment.appendChild(codeBlock);
        }
        inCode = false;
        codeBlock = null;
        codeBlockLang = "";
      }
      continue;
    }
    if (inCode) {
      codeBlock.textContent += `${line}\n`;
      continue;
    }
    const headingMatch = line.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch) {
      flushList();
      const level = Math.min(4, headingMatch[1].length);
      const heading = document.createElement(level <= 2 ? "h3" : "h4");
      appendInline(heading, headingMatch[2]);
      fragment.appendChild(heading);
      continue;
    }
    if (/^\s*(-|\*|\d+\.)\s+/.test(line)) {
      if (!list) list = document.createElement("ul");
      const item = document.createElement("li");
      appendInline(item, line.replace(/^\s*(-|\*|\d+\.)\s+/, ""));
      list.appendChild(item);
      continue;
    }
    if (/^\s*>\s+/.test(line)) {
      flushList();
      const quote = document.createElement("blockquote");
      appendInline(quote, line.replace(/^\s*>\s+/, ""));
      fragment.appendChild(quote);
      continue;
    }
    if (!line.trim()) {
      flushList();
      continue;
    }
    flushList();
    const para = document.createElement("p");
    appendInline(para, line);
    fragment.appendChild(para);
  }
  flushList();
  return fragment;
}

/* After renderInlineMarkdownLinks and appendTextWithInlineLatex in
   js/index.js: `code`, **bold**, [label](href), and \( inline math \). */
function appendInline(parent, text) {
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\\\(([\s\S]*?)\\\)/g;
  let last = 0;
  let m = pattern.exec(text);
  while (m) {
    if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)));
    if (m[1] !== undefined) parent.appendChild(el("code", "", m[1]));
    else if (m[2] !== undefined) parent.appendChild(el("strong", "", m[2]));
    else if (m[3] !== undefined) {
      const href = m[4];
      const local = href.match(/^lat(-?\d+)lon(-?\d+)$/i);
      const a = el("a", "", m[3]);
      if (local) {
        a.href = "#";
        a.dataset.gotoLocal = "LAT" + Number(local[1]) + "LON" + Number(local[2]);
      } else if (!/^javascript:/i.test(href)) {
        a.href = href;
        // Off-site sources open beside the walk, not in place of it.
        if (/^https?:/i.test(href)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
      }
      parent.appendChild(a);
    } else if (m[5] !== undefined) {
      const span = el("span", "math-inline");
      try { renderLatex(span, m[5].trim(), { displayMode: false }); } catch (e) { span.textContent = m[5]; }
      parent.appendChild(span);
    }
    last = m.index + m[0].length;
    m = pattern.exec(text);
  }
  if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
}

/* ======================================================== the orbit */

/* After buildDbSideGlobes in js/index.js: the other slots alternate right
   and left by rank around the active one, with the exhibit number as the
   badge, on y = orbitH * 0.5. Changed: the row starts outside the centre
   globe's limb, neighbours no longer overlap, exhibit 1's twin globe takes
   the first place on the left, and the whole row shrinks to fit a narrow
   screen instead of running off its edges. */
function buildDbSideGlobes(cx, mainRadius) {
  const total = SLOTS.length;
  const activeIndex = slotOf(state.activeStem);
  if (total < 2 || activeIndex < 0) return { globes: [], twin: null };

  const H = state.height;
  let s = Math.max(8, Math.min(mainRadius * DB_SIDE_GLOBE_SCALE, H * 0.17));
  const y = H * 0.5;
  const dy = (H * CENTER.cyFrac - (y + s)) / mainRadius;
  const limb = dy < 1 ? mainRadius * Math.sqrt(1 - dy * dy) : 0;

  const right = [];
  const left = [];
  const seen = new Set([activeIndex]);
  for (let rank = 1; rank < total && seen.size < total; rank += 1) {
    const r = (activeIndex + rank) % total;
    if (!seen.has(r)) { seen.add(r); right.push({ slot: r, side: 1, rank }); }
    if (seen.size >= total) break;
    const l = (activeIndex - rank + total) % total;
    if (!seen.has(l)) { seen.add(l); left.push({ slot: l, side: -1, rank }); }
  }
  const twinStem = SLOTS[activeIndex].stems.length === 2
    ? SLOTS[activeIndex].stems.find((st) => st !== state.activeStem) : null;
  if (twinStem) left.unshift({ twin: true, side: -1, rank: 0, scale: 1.25 });

  const lead = () => s * 0.45;
  const gap = () => s * 0.32;
  const place = (list) => {
    let x = limb + lead();
    return list.map((e) => {
      const r = s * (e.scale || 1);
      x += r;
      const at = x;
      x += r + gap();
      return { e, at, r, end: x - gap() };
    });
  };
  const room = state.width / 2 - 4;
  const extent = (list) => (list.length ? place(list)[list.length - 1].end : 0);
  const need = Math.max(extent(left), extent(right));
  if (need > room) {
    // Radii, gaps and lead all scale with s; the limb does not.
    const k = Math.max(0.2, (room - limb) / Math.max(1, need - limb));
    s = Math.max(7, s * k);
  }

  const globes = [];
  let twin = null;
  [place(right), place(left)].forEach((row) => row.forEach(({ e, at, r }) => {
    const offsetX = e.side * at;
    if (e.twin) {
      twin = { stem: twinStem, x: cx + offsetX, y, radius: r, offsetX };
      return;
    }
    const stem = SLOTS[e.slot].stems[0];
    const store = storeFor(stem);
    globes.push({
      slot: e.slot,
      stem,
      side: e.side,
      rank: e.rank,
      offsetX,
      x: cx + offsetX,
      y,
      radius: r,
      badge: SLOTS[e.slot].badge,
      missing: !store || !store.ok,
    });
  }));
  return { globes, twin };
}

// From js/index.js: drawDbSideGlobes. A store that failed to load is drawn
// hollow and labelled `missing`.
function drawDbSideGlobes(sideGlobes) {
  if (!sideGlobes.length) return;
  const drawOrder = [...sideGlobes].sort((a, b) => b.rank - a.rank);
  drawOrder.forEach((entry) => {
    const depthFade = Math.max(0.34, 0.62 - (entry.rank - 1) * 0.08);
    const haloAlpha = Math.max(0.2, 0.56 - (entry.rank - 1) * 0.1);
    const { x, y, radius } = entry;

    ctx.save();
    if (entry.missing) {
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = `rgba(255, 90, 79, ${0.7 * depthFade + 0.2})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(255, 160, 150, 0.85)";
      ctx.font = `600 ${Math.max(8, Math.floor(radius * 0.3))}px Trebuchet MS`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(entry.badge, x, y - radius * 0.22);
      ctx.fillText("missing", x, y + radius * 0.25);
      ctx.restore();
      return;
    }
    ctx.fillStyle = `rgba(7, 10, 18, ${Math.min(0.95, 0.7 + depthFade * 0.2)})`;
    ctx.strokeStyle = `rgba(124, 199, 255, ${0.4 * depthFade + 0.1})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${0.22 * depthFade})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.84, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = `rgba(124, 199, 255, ${haloAlpha * 0.44})`;
    ctx.beginPath();
    ctx.arc(x - radius * 0.16, y - radius * 0.18, radius * 0.33, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(233, 246, 255, ${0.82 * depthFade + 0.1})`;
    ctx.font = `700 ${Math.max(8, Math.floor(radius * 0.5))}px Trebuchet MS`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(entry.badge, x, y);
    ctx.restore();
  });
}

/* From js/index.js: animateDbShift and startDbShiftAndLoad. On arrival the
   next store comes from the cache instead of loadDb, the globe is placed
   on its record, and the panel slides in from the side the orbit moved. A
   press mid-shift retargets the shift from where it stands. */
function animateDbShift(now) {
  const animation = state.shift;
  if (!animation) return;
  const elapsed = now - animation.start;
  const t = Math.max(0, Math.min(1, elapsed / animation.durationMs));
  const eased = easeInOutCubic(t);
  state.shiftPx = animation.from + (animation.to - animation.from) * eased;
  if (t < 1) {
    requestAnimationFrame(animateDbShift);
    return;
  }
  state.shift = null;
  state.shiftPx = 0;
  arriveInStore(animation.stem, animation.recordId, {
    dirX: Math.sign(animation.offsetX) || 1,
    durationMs: animation.durationMs,
  });
}

function startDbShiftAndLoad(stem, recordId) {
  const cx = state.width / 2;
  const g = geometry();
  const targets = buildDbSideGlobes(cx, g.radius).globes;
  const slot = slotOf(stem);
  const target = targets.find((t) => t.slot === slot);
  const offsetX = target ? target.offsetX : 0;
  const from = state.shiftPx;
  const to = -offsetX;
  const distance = Math.abs(to - from);
  const durationMs = reduceMotion() ? 0 : Math.round(Math.max(220, Math.min(760, 260 + distance * 0.35)));
  if (state.shift) {
    state.shift.from = from;
    state.shift.to = to;
    state.shift.start = performance.now();
    state.shift.durationMs = durationMs;
    state.shift.stem = stem;
    state.shift.recordId = recordId;
    state.shift.offsetX = offsetX;
    return;
  }
  finishCross();
  state.shift = { from, to, start: performance.now(), durationMs, stem, recordId, offsetX };
  requestAnimationFrame(animateDbShift);
}

/* A store becomes the centre globe: snap the rotation to its record (it
   turns in from a little upstream, so the arrival still reads as motion),
   then slide the panel in. */
function arriveInStore(stem, recordId, transition) {
  state.activeStem = stem;
  state.selectedId = recordId;
  const o = focusRotation(stem, recordId);
  state.targetLat = o.lat;
  state.targetLon = o.lon;
  state.rotLat = o.lat;
  state.rotLon = o.lon + (reduceMotion() ? 0 : (transition.dirX || 1) * 0.55);
  state.ease = EASE;
  queueRecordTransition(keyOf(stem, recordId), {
    dirX: transition.dirX || 1,
    dirY: transition.dirY || 0,
    durationMs: transition.durationMs || 520,
    style: transition.style || "slide",
  });
  startOverlay();
}

/* Exhibit 1's two stores share a slot: the twin globe and the centre swap
   places with a short cross-slide. */
function startTwinSwap(stem, recordId) {
  if (state.twinSwap) finishTwinSwap();
  const swap = { start: performance.now(), dur: reduceMotion() ? 0 : TWIN_SWAP_MS, to: stem, recordId };
  state.twinSwap = swap;
  if (!swap.dur) finishTwinSwap();
}

function finishTwinSwap() {
  const swap = state.twinSwap;
  if (!swap) return;
  state.twinSwap = null;
  arriveInStore(swap.to, swap.recordId, { dirX: -1, durationMs: 420 });
}

/* ------------------------------------------------------------- drawing */

// From js/index.js: drawGraticule and drawVisibleLine, with a colour for
// the dark orbit strip.
function drawGraticule(cx, cy, radius, rot) {
  ctx.strokeStyle = "rgba(124, 199, 255, 0.10)";
  ctx.lineWidth = 1;
  for (let lon = -150; lon < 180; lon += 30) {
    const points = [];
    for (let lat = -90; lat <= 90; lat += 6) {
      const [x, y, z] = projectPoint(lat, lon, rot);
      points.push(z > 0 ? [cx + x * radius, cy - y * radius, true] : [0, 0, false]);
    }
    drawVisibleLine(points);
  }
  for (let lat = -60; lat < 90; lat += 30) {
    const points = [];
    for (let lon = -180; lon <= 180; lon += 6) {
      const [x, y, z] = projectPoint(lat, lon, rot);
      points.push(z > 0 ? [cx + x * radius, cy - y * radius, true] : [0, 0, false]);
    }
    drawVisibleLine(points);
  }
}

function drawVisibleLine(points) {
  let segment = [];
  points.forEach(([px, py, visible]) => {
    if (visible) {
      segment.push([px, py]);
      return;
    }
    if (segment.length >= 2) {
      ctx.beginPath();
      ctx.moveTo(segment[0][0], segment[0][1]);
      segment.slice(1).forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.stroke();
    }
    segment = [];
  });
  if (segment.length >= 2) {
    ctx.beginPath();
    ctx.moveTo(segment[0][0], segment[0][1]);
    segment.slice(1).forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.stroke();
  }
}

function unitVector(lat, lon) {
  const la = rad(lat);
  const lo = rad(lon);
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
}

function vectorToLatLon(v) {
  return [Math.asin(Math.max(-1, Math.min(1, v[1]))) * 180 / Math.PI, Math.atan2(v[0], v[2]) * 180 / Math.PI];
}

/* Points along the great circle between two coordinates, by slerp. */
function greatCircle(a, b, steps = 28) {
  const va = unitVector(a[0], a[1]);
  const vb = unitVector(b[0], b[1]);
  const dot = Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const omega = Math.acos(dot);
  const out = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    let v;
    if (omega < 1e-4) v = va;
    else {
      const s1 = Math.sin((1 - t) * omega) / Math.sin(omega);
      const s2 = Math.sin(t * omega) / Math.sin(omega);
      v = [va[0] * s1 + vb[0] * s2, va[1] * s1 + vb[1] * s2, va[2] * s1 + vb[2] * s2];
    }
    out.push(vectorToLatLon(v));
  }
  return out;
}

/* An arc on the globe: bright on the front face, dim on the back. */
function drawArc(g, a, b, style) {
  const pts = greatCircle(a, b).map(([lat, lon]) => {
    const p = projectPoint(lat, lon, g.rot);
    return [g.cx + p[0] * g.radius, g.cy - p[1] * g.radius, p[2]];
  });
  ctx.save();
  ctx.lineWidth = style.width || 1.4;
  if (style.dash) ctx.setLineDash(style.dash);
  for (let i = 1; i < pts.length; i += 1) {
    const front = pts[i][2] > 0 && pts[i - 1][2] > 0;
    ctx.globalAlpha = front ? style.alpha ?? 0.7 : (style.backAlpha ?? 0.12);
    ctx.strokeStyle = style.color;
    ctx.beginPath();
    ctx.moveTo(pts[i - 1][0], pts[i - 1][1]);
    ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }
  ctx.restore();
  return pts;
}

function drawSphere(cx, cy, radius, hollow) {
  ctx.save();
  if (hollow) {
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "rgba(255, 90, 79, 0.75)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    return;
  }
  const grad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.45, radius * 0.1, cx, cy, radius);
  grad.addColorStop(0, "#14303a");
  grad.addColorStop(0.65, "#0a1820");
  grad.addColorStop(1, "#050b10");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(124, 199, 255, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

/* The whole centre globe of one store, at any position and size, so the
   ring/line twin can share it. */
function drawStoreGlobe(stem, cx, cy, radius, opts = {}) {
  const store = storeFor(stem);
  const g = { cx, cy, radius, rot: opts.rot };
  drawSphere(cx, cy, radius, !store || !store.ok);
  if (!store || !store.ok) {
    ctx.save();
    ctx.fillStyle = "rgba(255, 160, 150, 0.9)";
    ctx.font = `600 ${Math.max(11, radius * 0.1)}px Trebuchet MS`;
    ctx.textAlign = "center";
    ctx.fillText("missing", cx, cy - radius * 0.55);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  drawGraticule(cx, cy, radius, opts.rot);
  ctx.restore();

  const overlay = opts.main && state.overlay && state.overlay.stem === stem ? state.overlay : null;
  const lit = overlay ? litEdges(overlay) : new Set();
  const lanes = overlay && overlay.action === "split" ? overlay.args : null;

  if (overlay && overlay.action === "window") drawWindow(g, store, overlay);

  // Edges first, under the nodes.
  store.records.forEach((rec) => {
    edgesOf(store, rec).forEach((edge) => {
      if (edge.kind !== "local" || !store.byId.has(edge.target)) return;
      const a = displayCoords(store, rec.id);
      const b = displayCoords(store, edge.target);
      const key = rec.id + ">" + edge.target;
      let style = { color: "rgba(180, 220, 255, 1)", alpha: 0.32, width: 1.2 };
      if (lanes) {
        const la = Number(lanes.a);
        const lb = Number(lanes.b);
        const tgt = store.byId.get(edge.target);
        if (rec.lat === la || (tgt && tgt.lat === la && rec.lat === la)) style = { color: LANE_A, alpha: 0.9, width: 2.2 };
        if (rec.lat === lb) style = { color: LANE_B, alpha: 0.95, width: 2.2 };
      }
      if (lit.has(key)) style = { color: "#ffe9a8", alpha: 1, width: 2.6 };
      if (edge.temp) style = { color: ALARM, alpha: 1, width: 2.4, dash: [6, 5] };
      drawArc(g, a, b, style);
    });
  });

  if (overlay && (overlay.action === "fog" || overlay.action === "parser_reject")) drawFog(g, store, lit);

  // Nodes, sized and faded by how squarely they face the focus point.
  const selected = opts.main ? state.selectedId : null;
  const nodes = store.records.map((rec) => {
    const [lat, lon] = displayCoords(store, rec.id);
    const p = projectPoint(lat, lon, opts.rot);
    return { rec, p, x: cx + p[0] * radius, y: cy - p[1] * radius };
  }).sort((a, b) => a.p[2] - b.p[2]);

  const labels = [];
  nodes.forEach(({ rec, p, x, y }) => {
    const f = Math.max(0, facing(p));
    const front = p[2] > 0;
    const scale = radius / 220;
    const r = Math.max(2, (2.4 + 5.5 * f * f) * Math.max(0.55, Math.min(1.4, scale)));
    let color = pickDeterministicNodeColor(store.dbId + rec.id);
    if (lanes) {
      if (rec.lat === Number(lanes.a)) color = LANE_A;
      else if (rec.lat === Number(lanes.b)) color = LANE_B;
    }
    ctx.save();
    ctx.globalAlpha = front ? 0.35 + 0.65 * Math.min(1, f + 0.25) : 0.12;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (rec.id === selected) {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, r + 5, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (opts.labels && front && f > 0.55) labels.push({ rec, f, x, y, r });
    ctx.restore();
  });
  if (opts.labels) drawLabels(labels, selected, radius);
}

/* Labels fade in as a node turns toward the focus point. The selected
   record is labelled first, then the rest by how squarely they face it;
   a label that would overlap one already drawn is left out. */
function drawLabels(labels, selected, radius) {
  const size = Math.round(Math.max(10, Math.min(14, radius / 18)));
  const placed = [];
  labels.sort((a, b) => (b.rec.id === selected) - (a.rec.id === selected) || b.f - a.f);
  labels.forEach(({ rec, f, x, y, r }) => {
    const isSel = rec.id === selected;
    ctx.save();
    ctx.font = `${isSel ? 700 : 500} ${size}px Trebuchet MS`;
    const w = ctx.measureText(rec.title).width;
    const box = { x0: x + r + 4, x1: x + r + 8 + w, y0: y - size * 0.7, y1: y + size * 0.7 };
    const hit = placed.some((b) => box.x0 < b.x1 && box.x1 > b.x0 && box.y0 < b.y1 && box.y1 > b.y0);
    if (!hit || isSel) {
      placed.push(box);
      if (isSel) {
        ctx.fillStyle = "rgba(5, 10, 14, 0.72)";
        ctx.fillRect(box.x0 - 2, box.y0 - 1, box.x1 - box.x0 + 2, box.y1 - box.y0 + 2);
      }
      ctx.globalAlpha = Math.min(1, (f - 0.55) / 0.3 + (isSel ? 1 : 0)) * (isSel ? 1 : 0.78);
      ctx.fillStyle = "#e6f3ff";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(rec.title, x + r + 6, y);
    }
    ctx.restore();
  });
}

/* ------------------------------------------------------------ overlays */

function startOverlay() {
  const step = currentStep();
  if (!step || state.offWalk || step.stem !== state.activeStem || !step.action) {
    state.overlay = null;
    return;
  }
  if (state.overlay && state.overlay.stepIndex === state.stepIndex) return;
  const store = storeFor(step.stem);
  const overlay = { stepIndex: state.stepIndex, stem: step.stem, action: step.action, args: step.args, start: performance.now() };
  if (step.action === "walk") overlay.layers = walkLayers(store, String(step.args.from), String(step.args.type));
  if (step.action === "fog" || step.action === "parser_reject") overlay.layers = walkLayers(store, step.recordId, "derived_from");
  state.overlay = overlay;
}

/* Breadth-first hops along one edge type. A hop that returns to a visited
   record marks the walk as a loop, which then goes round for ever. */
function walkLayers(store, from, type) {
  if (!store || !store.byId.has(normId(from))) return { hops: [], loop: false };
  const start = normId(from);
  const seen = new Set([start]);
  let frontier = [start];
  const hops = [];
  let loop = false;
  while (frontier.length) {
    const hop = [];
    const next = [];
    frontier.forEach((id) => {
      edgesOf(store, store.byId.get(id)).forEach((e) => {
        if (e.type !== type) return;
        if (e.kind !== "local") { hop.push({ from: id, to: null, off: true }); return; }
        hop.push({ from: id, to: e.target });
        if (seen.has(e.target)) loop = true;
        else { seen.add(e.target); next.push(e.target); }
      });
    });
    if (!hop.length) break;
    hops.push(hop);
    frontier = next;
  }
  return { hops, loop };
}

/* Which edges a walk has lit by now: one hop per HOP_MS. A loop keeps going
   round; a chain stays lit once it ends. */
function litEdges(overlay) {
  const lit = new Set();
  const layers = overlay.layers;
  if (!layers || !layers.hops.length) return lit;
  const n = layers.hops.length;
  const elapsed = Math.floor((performance.now() - overlay.start) / HOP_MS) + 1;
  const count = layers.loop ? ((elapsed - 1) % (n + 1)) + 1 : Math.min(n, elapsed);
  overlay.offLit = false;
  for (let i = 0; i < Math.min(count, n); i += 1) {
    layers.hops[i].forEach((h) => {
      if (h.to) lit.add(h.from + ">" + h.to);
      else overlay.offLit = true;
    });
  }
  return lit;
}

/* The cursor's window: a translucent cap over the max_nodes records nearest
   the focus record. */
function drawWindow(g, store, overlay) {
  const step = currentStep();
  const centre = displayCoords(store, step.recordId);
  const vc = unitVector(centre[0], centre[1]);
  const n = Number(overlay.args.max_nodes) || store.maxNodes;
  const dists = store.records.map((rec) => {
    const [la, lo] = displayCoords(store, rec.id);
    const v = unitVector(la, lo);
    return Math.acos(Math.max(-1, Math.min(1, v[0] * vc[0] + v[1] * vc[1] + v[2] * vc[2])));
  }).sort((a, b) => a - b);
  const inside = dists[Math.min(n, dists.length) - 1] || 0;
  const outside = dists[n] !== undefined ? dists[n] : inside + rad(10);
  // Just past the last record inside, and never more than 6° past it.
  const capR = inside + Math.min((outside - inside) / 2, rad(6));
  // Build a small circle of angular radius capR about vc.
  const up = Math.abs(vc[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const u = normalize(cross(vc, up));
  const w = cross(vc, u);
  const pts = [];
  for (let i = 0; i <= 72; i += 1) {
    const a = (i / 72) * Math.PI * 2;
    const v = [0, 1, 2].map((k) => vc[k] * Math.cos(capR) + (u[k] * Math.cos(a) + w[k] * Math.sin(a)) * Math.sin(capR));
    const [la, lo] = vectorToLatLon(v);
    const p = projectPoint(la, lo, g.rot);
    pts.push([g.cx + p[0] * g.radius, g.cy - p[1] * g.radius, p[2]]);
  }
  ctx.save();
  ctx.fillStyle = "rgba(143, 230, 210, 0.13)";
  ctx.strokeStyle = "rgba(143, 230, 210, 0.85)";
  ctx.lineWidth = 1.6;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function normalize(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }

/* Fog past the globe's eastern limb, and every edge the parser could not
   resolve running into it. */
function drawFog(g, store, lit) {
  // Unresolved chain links: from their record out over the eastern limb.
  store.records.forEach((rec) => {
    rec.edges.filter((e) => e.kind === "unresolved").forEach(() => {
      const [la, lo] = displayCoords(store, rec.id);
      const p = projectPoint(la, lo, g.rot);
      const x = g.cx + p[0] * g.radius;
      const y = g.cy - p[1] * g.radius;
      const ex = g.cx + g.radius * 1.18;
      ctx.save();
      const grad = ctx.createLinearGradient(x, y, ex, y - g.radius * 0.1);
      grad.addColorStop(0, lit && state.overlay && state.overlay.offLit ? "rgba(255, 233, 168, 1)" : "rgba(255, 233, 168, 0.55)");
      grad.addColorStop(1, "rgba(255, 233, 168, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo((x + ex) / 2, y - g.radius * 0.18, ex, y - g.radius * 0.1);
      ctx.stroke();
      ctx.restore();
    });
  });
  const fx = g.cx + g.radius * 1.02;
  const fy = g.cy - g.radius * 0.5;
  const grad = ctx.createRadialGradient(fx, fy, g.radius * 0.05, fx, fy, g.radius * 0.75);
  grad.addColorStop(0, "rgba(205, 218, 228, 0.62)");
  grad.addColorStop(0.5, "rgba(205, 218, 228, 0.3)");
  grad.addColorStop(1, "rgba(205, 218, 228, 0)");
  ctx.save();
  ctx.fillStyle = grad;
  ctx.fillRect(fx - g.radius * 0.8, fy - g.radius * 0.8, g.radius * 1.6, g.radius * 1.6);
  ctx.fillStyle = "rgba(235, 242, 248, 0.8)";
  ctx.font = `600 ${Math.max(10, Math.round(g.radius / 20))}px Trebuchet MS`;
  ctx.textAlign = "center";
  ctx.fillText("past every numeral", g.cx + g.radius * 1.02, g.cy - g.radius * 0.72);
  ctx.restore();
}

/* ------------------------------------------------------------- render */

function render() {
  const W = state.width;
  const H = state.height;
  ctx.clearRect(0, 0, W, H);
  const g = geometry();

  const layout = buildDbSideGlobes(g.cx, g.radius);
  state.hits = layout.globes.map((sg) => ({ kind: "slot", slot: sg.slot, stem: sg.stem, x: sg.x, y: sg.y, r: sg.radius }));
  drawDbSideGlobes(layout.globes);

  const twin = layout.twin;
  if (twin) {
    const swap = state.twinSwap;
    if (swap) {
      const t = easeInOutCubic((performance.now() - swap.start) / swap.dur);
      if (t >= 1) {
        finishTwinSwap();
        return; // drawn next frame with the new centre
      }
      // The incoming store travels twin -> centre while the outgoing one goes centre -> twin.
      drawStoreGlobe(state.activeStem, lerp(g.cx, twin.x, t), lerp(g.cy, twin.y, t), lerp(g.radius, twin.radius, t), { main: false });
      drawStoreGlobe(swap.to, lerp(twin.x, g.cx, t), lerp(twin.y, g.cy, t), lerp(twin.radius, g.radius, t), { main: false });
      return;
    }
    drawStoreGlobe(state.activeStem, g.cx, g.cy, g.radius, { main: true, labels: true });
    drawStoreGlobe(twin.stem, twin.x, twin.y, twin.radius, { main: false });
    ctx.save();
    ctx.fillStyle = "rgba(220, 236, 255, 0.85)";
    ctx.font = `600 ${Math.max(10, Math.min(13, Math.round(twin.radius * 0.24)))}px Trebuchet MS`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(twin.stem === "ex1_line" ? "the line" : "the ring", twin.x, twin.y + twin.radius + 5);
    ctx.restore();
    state.hits.push({ kind: "twin", stem: twin.stem, x: twin.x, y: twin.y, r: twin.radius });
    return;
  }
  drawStoreGlobe(state.activeStem, g.cx, g.cy, g.radius, { main: true, labels: true });
}

function lerp(a, b, t) { return a + (b - a) * t; }

function frame() {
  const dLat = angleDelta(state.targetLat, state.rotLat);
  const dLon = angleDelta(state.targetLon, state.rotLon);
  let settled = false;
  if (!state.dragging) {
    if (reduceMotion()) {
      state.rotLat = state.targetLat;
      state.rotLon = state.targetLon;
      settled = true;
    } else if (Math.abs(dLat) > 0.0005 || Math.abs(dLon) > 0.0005) {
      state.rotLat += dLat * state.ease;
      state.rotLon += dLon * state.ease;
    } else {
      // Land exactly, so the record panel lands with the globe. Taking the
      // target's own value also drops any whole turn left by the loop spin.
      state.rotLat = state.targetLat;
      state.rotLon = state.targetLon;
      settled = true;
    }
  }
  render();
  updatePanel(settled);
  requestAnimationFrame(frame);
}

/* ========================================================= navigation */

function leaveStep() {
  // add_edge is undone when its step is left.
  if (state.tempEdge) state.tempEdge = null;
  state.overlay = null;
}

function enterStepAction(step) {
  if (step.action === "add_edge") {
    const a = step.args;
    state.tempEdge = {
      stem: step.stem,
      from: normId(String(a.from)),
      edge: { type: String(a.type), kind: "local", target: normId(String(a.to)), raw: `${a.type}@${a.to}`, temp: true },
    };
  }
}

function goToStep(index, opts = {}) {
  const total = state.steps.length;
  if (!total) return;
  const i = ((index % total) + total) % total;
  const loop = Boolean(opts.loop);
  leaveStep();
  state.stepIndex = i;
  state.offWalk = false;
  const step = currentStep();
  enterStepAction(step);
  syncButton();
  els.record.scrollTop = 0;
  history.replaceState(null, "", "#step-" + (i + 1));
  if (opts.instant) {
    placeInstantly(step.stem, step.recordId);
    startOverlay();
    return;
  }
  navigate(step.stem, step.recordId, { loop });
}

/* Where a record lives decides the motion: a leg on the same globe, a
   swap with the twin, an orbit shift, or the loop's twist and spin. */
function navigate(stem, id, opts = {}) {
  if (state.twinSwap) finishTwinSwap();
  const destination = state.shift ? state.shift.stem : state.activeStem;
  if (opts.loop && stem === state.activeStem && !state.shift) {
    state.selectedId = id;
    const o = focusRotation(stem, id);
    state.targetLat = o.lat;
    state.targetLon = o.lon;
    if (!reduceMotion()) state.spin = { start: performance.now(), dur: SPIN_MS };
    queueRecordTransition(keyOf(stem, id), { dirX: 1, dirY: 0, durationMs: 900, style: "twist" });
    startOverlay();
    return;
  }
  if (state.shift || stem !== state.activeStem) {
    if (!state.shift && slotOf(stem) === slotOf(state.activeStem)) {
      startTwinSwap(stem, id);
      return;
    }
    if (state.shift && stem === destination) {
      state.shift.recordId = id;
      return;
    }
    startDbShiftAndLoad(stem, id);
    return;
  }
  selectRecord(id);
}

function selectRecord(id, ease) {
  state.selectedId = id;
  const o = focusRotation(state.activeStem, id);
  state.targetLat = o.lat;
  state.targetLon = o.lon;
  state.ease = ease || EASE;
  beginLeg(keyOf(state.activeStem, id));
  startOverlay();
}

/* Boot and deep links land without travelling. */
function placeInstantly(stem, id) {
  state.shift = null;
  state.shiftPx = 0;
  state.activeStem = stem;
  state.selectedId = id;
  const o = focusRotation(stem, id);
  state.rotLat = state.targetLat = o.lat;
  state.rotLon = state.targetLon = o.lon;
  restOn(keyOf(stem, id));
}

function advance() { goToStep(state.stepIndex + 1, { loop: state.stepIndex === state.steps.length - 1 }); }
function back() { goToStep(state.stepIndex - 1); }

/* Leaving the walk: an edge link, a drag, a db: hop. The narration then
   says how to rejoin, and the step's overlay comes off. */
function noteOffWalk(id, quiet) {
  const step = currentStep();
  if (step && step.stem === state.activeStem && step.recordId === id && !state.offWalk) return;
  if (!state.offWalk) {
    state.offWalk = true;
    state.overlay = null;
    if (state.tempEdge) state.tempEdge = null;
  }
  state.selectedId = id;
  if (!quiet) syncButton();
}

function goLocal(id) {
  noteOffWalk(id);
  selectRecord(id);
}

function goDb(stem, id) {
  const store = storeFor(stem);
  if (!store || !store.ok) return;
  const recId = store.byId.has(id) ? id : cursorRecord(store);
  if (!state.offWalk) {
    state.offWalk = true;
    state.overlay = null;
    state.tempEdge = null;
  }
  navigate(stem, recId);
}

function syncButton() {
  const total = state.steps.length;
  if (!total) {
    els.advance.disabled = true;
    return;
  }
  const last = state.stepIndex === total - 1;
  const next = state.steps[(state.stepIndex + 1) % total];
  els.glyph.textContent = last ? "↻" : "▶";
  els.counter.textContent = `${state.stepIndex + 1} / ${total}`;
  const label = last ? `Again: ${next.title.split(":")[0]}` : `Next: ${next.title}`;
  els.advance.setAttribute("aria-label", label);
  els.advance.title = label;
  els.advance.classList.toggle("is-loop", last);
  if (els.status) els.status.textContent = `Step ${state.stepIndex + 1} of ${total}: ${currentStep().title}`;
}

/* --------------------------------------------------------- interaction */

function bindInput() {
  els.advance.addEventListener("click", advance);

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const onButton = event.target === els.advance;
    if (event.key === " " || event.key === "Spacebar") {
      if (onButton) return; // the button's own click handles it
      if (event.target.closest && event.target.closest("a, button, input, textarea")) return;
      event.preventDefault();
      advance();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      advance();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      back();
    } else if (event.key === "Home") {
      event.preventDefault();
      goToStep(0);
    }
  });

  els.record.addEventListener("click", (event) => {
    const a = event.target.closest ? event.target.closest("a[data-goto-local], a[data-goto-stem]") : null;
    if (!a) return;
    event.preventDefault();
    if (a.dataset.gotoLocal) goLocal(a.dataset.gotoLocal);
    else goDb(a.dataset.gotoStem, a.dataset.gotoId);
  });

  window.addEventListener("hashchange", () => {
    const n = stepFromHash();
    if (n !== null && n !== state.stepIndex) goToStep(n);
  });

  bindGlobeDrag();
}

/* From bindGlobeDrag in js/index-ttdb.js. A press on a side globe or the
   twin jumps the walk to the first step that uses that store; a drag on
   the centre globe turns it, and the panel steers with it. */
function bindGlobeDrag() {
  const canvas = els.orbit;

  canvas.addEventListener("pointerdown", (event) => {
    const r = canvas.getBoundingClientRect();
    const x = event.clientX - r.left;
    const y = event.clientY - r.top;
    const hit = state.hits.slice().reverse().find((h) => Math.hypot(x - h.x, y - h.y) <= h.r);
    if (hit) {
      const stem = hit.kind === "slot" ? SLOTS[hit.slot].stems[0] : hit.stem;
      const n = firstStepFor(stem);
      if (n >= 0) goToStep(n);
      return;
    }
    const g = geometry();
    if (Math.hypot(x - g.cx, y - g.cy) > g.radius || state.shift || panel.cross) return;
    state.dragging = true;
    state.dragMoved = false;
    state.dragX = event.clientX;
    state.dragY = event.clientY;
    canvas.classList.add("is-dragging");
    try { canvas.setPointerCapture(event.pointerId); } catch (e) { /* no capture */ }
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!state.dragging) {
      const r = canvas.getBoundingClientRect();
      const x = event.clientX - r.left;
      const y = event.clientY - r.top;
      const over = state.hits.some((h) => Math.hypot(x - h.x, y - h.y) <= h.r);
      canvas.style.cursor = over ? "pointer" : "";
      return;
    }
    const dx = event.clientX - state.dragX;
    const dy = event.clientY - state.dragY;
    if (Math.abs(dx) + Math.abs(dy) > 1) state.dragMoved = true;
    state.dragX = event.clientX;
    state.dragY = event.clientY;
    const limit = Math.PI / 2 - 0.08;
    state.rotLon += dx * 0.006;
    // Inverted Y: dragging down tips the globe's near face downward.
    state.rotLat = Math.max(-limit, Math.min(limit, state.rotLat + dy * 0.006));
    state.targetLon = state.rotLon;
    state.targetLat = state.rotLat;
  });

  function end(event) {
    if (!state.dragging) return;
    state.dragging = false;
    canvas.classList.remove("is-dragging");
    if (canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
    if (!state.dragMoved) {
      selectRecord(state.selectedId);
      return;
    }
    state.dragMoved = false;
    const id = nearestToFocus();
    noteOffWalk(id);
    selectRecord(id, EASE_COAST);
  }
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
}

/* After nearestRecordId in js/index-ttdb.js: the record that best faces
   the focus point rather than the globe's centre. */
function nearestToFocus() {
  const store = activeStore();
  let best = state.selectedId;
  let bestF = -Infinity;
  store.records.forEach((rec) => {
    const [lat, lon] = displayCoords(store, rec.id);
    const f = facing(projectPoint(lat, lon, { lat: state.rotLat, lon: state.rotLon }));
    if (f > bestF) { bestF = f; best = rec.id; }
  });
  return best;
}

/* ---------------------------------------------------------------- music */

const song = { audio: null, playing: false };
const FIRST_EVENTS = ["pointerdown", "keydown"];

function playSong() {
  if (!song.audio) {
    song.audio = new Audio(SONG_PATH);
    song.audio.loop = true;
    song.audio.preload = "auto";
  }
  const started = song.audio.play();
  song.playing = true;
  if (started && typeof started.catch === "function") {
    started.catch(() => { song.playing = false; syncSoundButton(); });
  }
  syncSoundButton();
}

function pauseSong() {
  if (song.audio) song.audio.pause();
  song.playing = false;
  syncSoundButton();
}

function syncSoundButton() {
  const button = document.getElementById("sound");
  if (!button) return;
  const label = song.playing ? "Music: playing, press to pause" : song.audio ? "Music: paused, press to play" : "Music: starts with your first press";
  button.setAttribute("aria-pressed", String(song.playing));
  button.setAttribute("aria-label", label);
  button.title = label;
}

/* The first press anywhere starts the song, unless it is a press on the
   switch itself, which then decides. */
function onFirstInteraction(event) {
  FIRST_EVENTS.forEach((type) => window.removeEventListener(type, onFirstInteraction, true));
  if (event.target && event.target.closest && event.target.closest("#sound")) return;
  playSong();
}

/* Inside the home globe's card, the page around it plays the song (its
   record says plays>), so the embed stays quiet and hides its switch. It
   passes on the reader's presses, so a press in here can start the song
   out there. */
const EMBEDDED = window.self !== window.top;

function bindMusic() {
  if (EMBEDDED) {
    document.documentElement.classList.add("is-embedded");
    const tell = () => {
      try { window.parent.postMessage({ type: "tte-song-gesture" }, location.origin); } catch (e) { /* not ours */ }
    };
    FIRST_EVENTS.forEach((type) => window.addEventListener(type, tell, true));
    return;
  }
  FIRST_EVENTS.forEach((type) => window.addEventListener(type, onFirstInteraction, true));
  const button = document.getElementById("sound");
  if (button) {
    button.addEventListener("click", () => {
      FIRST_EVENTS.forEach((type) => window.removeEventListener(type, onFirstInteraction, true));
      if (song.playing) pauseSong();
      else playSong();
    });
  }
}

/* ---------------------------------------------------------------- boot */

function resize() {
  const parent = els.orbit.parentElement;
  const w = parent.clientWidth;
  const h = parent.clientHeight;
  const dpr = window.devicePixelRatio || 1;
  state.width = Math.max(1, w);
  state.height = Math.max(1, h);
  els.orbit.width = Math.round(state.width * dpr);
  els.orbit.height = Math.round(state.height * dpr);
  els.orbit.style.width = state.width + "px";
  els.orbit.style.height = state.height + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function stepFromHash() {
  const m = location.hash.match(/^#step-(\d+)$/);
  if (!m) return null;
  const n = Number(m[1]) - 1;
  return n >= 0 && n < state.steps.length ? n : null;
}

/* All nine stores at boot, cached; a switch never waits on the network. A
   store that fails is kept as a hollow, `missing` globe. */
async function loadAll() {
  const entries = await Promise.all(Object.entries(STORE_PATHS).map(async ([stem, path]) => {
    try {
      const response = await fetch(path, { cache: "no-cache" });
      if (!response.ok) throw new Error(response.status + " " + response.statusText);
      return parseTtdb(await response.text(), stem);
    } catch (error) {
      return { stem, ok: false, error: error.message, records: [], byId: new Map(), rejected: [], cursor: {}, name: stem, dbId: stem, structure: [] };
    }
  }));
  entries.forEach((store) => {
    state.stores.set(store.stem, store);
    if (store.ok) state.dbIds.set(store.dbId, store.stem);
    if (store.ok && store.structure.length) console.warn(`${store.stem}: TTDB-RFC-0001 structure: ${store.structure.join(", ")}`);
  });
}

async function boot() {
  bindMusic();
  resize();
  if (window.ResizeObserver) new ResizeObserver(resize).observe(els.orbit.parentElement);
  window.addEventListener("resize", resize);

  panel.track = el("div", "record-track");
  els.record.replaceChildren(panel.track);

  await loadAll();
  state.steps = buildSteps();
  if (!state.steps.length) {
    const narrative = storeFor(NARRATIVE);
    els.record.replaceChildren(el("p", "muted", `The walk did not load: ${narrative && narrative.error ? narrative.error : "no steps"}.`));
    syncButton();
    return;
  }
  bindInput();
  goToStep(stepFromHash() ?? 0, { instant: true });
  requestAnimationFrame(frame);
}

// For the acceptance checks and anyone curious in the console.
window.modelExistence = { state, panel, song, validate, proofChain, soundness, missingWitnesses, cantor, storeFor, goToStep };

boot();
