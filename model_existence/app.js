/* model_existence/app.js — The map that names itself, as a walk, and four
   loop stories on the same engine.

   One page in three regions: an orbit of TTDB stores (top), one large
   advance button on a movable divider, and a record panel (bottom). Each
   book is a TTDB store whose records are the steps: the essay is a single
   next@ chain that loops; a story is a graph with a trunk, a choice,
   branches that end, and a loop step. Books with a `score` play in focus
   mode as a screenplay on their own clock, while the song loops.

   The parser, coordinates and sphere drawing live in ttdb_core.js, shared
   with Tootle Go; books, paths and shots live in books.js. Pieces of the
   site's two globe browsers are copied in rather than imported, because
   js/index.js and js/index-ttdb.js bind to DOM ids when they load. Each
   copied function says where it came from. */

import { renderLatex } from "../js/latex-renderer.js";
import {
  rad, clamp, lerp, angleDelta, easeInOutCubic, pickDeterministicNodeColor,
  normId, parseTtdb, missingStore, displayCoords, orientationFor,
  projectPoint as projectWith, unitVector, vectorToLatLon, cross, normalize, angleBetween,
  drawGraticule as drawGraticuleWith, drawSphere as drawSphereWith, drawArc as drawArcWith,
} from "./ttdb_core.js";
import {
  BOOKS, STORY_SLUGS, BONUS_SLUGS, storePaths, bookOfStem, buildBook, pathFor, optionsOf, requirementMet,
  scoreFit, narrationFor, shotsFor,
} from "./books.js";
import { cardSvg, badgeSvg, BOOK_ACCENT } from "./cards.js";
import { buildAwards, earnedIds, unlocksFor, progressFor, nextLocked, bookOpen, EVENT_AWARDS } from "./awards.js";
import { stageFor, sceneKey, hasStage, prefetchBook } from "./stage/stage.js";
import { walkOf } from "./stage/walk.js";

/* ------------------------------------------------------------ constants */

const STORE_PATHS = storePaths();

const CENTER = { cyFrac: 0.96, radiusFrac: 0.88, maxWidthFrac: 0.30, portraitWidthFrac: 0.44 };
const FOCUS_LAT_DEG = 38; // record rests 38° up the face, well clear of the button

// From js/index.js: the legacy side-globe size, a quarter of the centre globe.
const DB_SIDE_GLOBE_SCALE = 0.25;

const EASE = 0.14;          // per-frame share of the remaining turn, as on the main site
const EASE_COAST = 0.07;    // let go of a drag and glide the nearest record home
const HOP_MS = 600;         // one hop of a `walk` overlay
const SPIN_MS = 1500;       // the loop restart's extra full turn
const TWIN_SWAP_MS = 520;   // twin <-> centre cross-slide
const LANE_A = "#7cc7ff";
const LANE_B = "#ffb454";
const ALARM = "#ff5a4f";
const SOFT = "rgba(255, 214, 150, 0.85)"; // a child's beliefs from Tootle Go

const SPLIT_DEFAULT = 0.4;
const SPLIT_SNAPS = [0.25, 1 / 3, 0.75];
const ZOOM_MIN = 0.7;
const ZOOM_MAX = 24;
const ZOOM_DETAIL = 1.6;    // past this, side globes fade and every record is labelled
// Focus mode frames its records with the world around them: no shot zooms
// past FOCUS_ZOOM_MAX, which leaves most of the globe's near face in the
// pane. Its close shots still read as close: in focus mode the detail look
// (framed records haloed, every record labelled, side globes faded) starts
// at FOCUS_DETAIL, so a wide shot at zoom 1 keeps its side globes.
const FOCUS_ZOOM_MAX = 1.35;
const FOCUS_DETAIL = 1.2;

// The song loops from the reader's first press: browsers allow sound only
// after an interaction, and the walk is driven by presses anyway.
const SONG_PATH = "../sounds/hello_you_why.MP3";
const SONG_FADE_S = 4;      // the song fades out as a story ends in focus mode
const SONG_CUT_MS = 500;    // and more quickly when the reader starts one over

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
// Side by side: the globe left, the text right. Keep in step with app.css.
const WIDE_QUERY = window.matchMedia("(min-width: 1000px) and (min-aspect-ratio: 5/4)");
function isWide() { return WIDE_QUERY.matches; }
const SPLIT_DEFAULT_WIDE = 0.5;
function splitDefault() { return isWide() ? SPLIT_DEFAULT_WIDE : SPLIT_DEFAULT; }
function splitStorageKey() { return isWide() ? "me-split-wide" : "me-split"; }
function reduceMotion() { return reduceMotionQuery.matches; }

const params = new URLSearchParams(location.search);
const DEV = params.get("dev") === "1";

/* ---------------------------------------------------------------- state */

const els = {
  orbit: document.getElementById("orbit"),
  record: document.getElementById("recordView"),
  advance: document.getElementById("advance"),
  glyph: document.querySelector("#advance .glyph"),
  counter: document.querySelector("#advance .counter"),
  ring: document.querySelector("#advance .ring"),
  status: document.getElementById("status"),
  cardLayer: document.getElementById("cardLayer"),
  award: document.getElementById("award"),
  shelf: document.getElementById("shelf"),
  awardsButton: document.getElementById("awardsButton"),
  focus: document.getElementById("focusMode"),
  divider: document.getElementById("divider"),
  choices: document.getElementById("choices"),
  satchel: document.getElementById("satchel"),
  title: document.getElementById("bookPicker"),
};
const ctx = els.orbit.getContext("2d");

const state = {
  stores: new Map(),     // stem -> parsed store
  dbIds: new Map(),      // mmpdb.db_id -> stem
  models: new Map(),     // book slug -> buildBook()
  book: "essay",
  model: null,
  held: new Set(),       // tokens of the active book, plus `epilogues` on the essay
  choiceKey: null,       // this pass's pick at the choice
  storyChose: false,     // the window closed with no pick
  rejoin: null,          // { book, stepId } after following an echo out of a story
  steps: [],             // the reader's path: [{ step, start, end }]
  stepIndex: 0,
  activeStem: "narrative",
  selectedId: null,
  offWalk: false,
  width: 1,
  height: 1,
  rotLat: 0,
  rotLon: 0,
  targetLat: 0,
  targetLon: 0,
  ease: EASE,
  spin: null,            // { start, dur, linear }: extra longitude turn
  shift: null,           // orbit shift in flight
  shiftPx: 0,
  twinSwap: null,        // { start, dur, to }
  overlay: null,         // the current step's action, while it is on screen
  tempEdge: null,        // add_edge: { stem, from, edge, fromBar }
  dragging: false,
  dragMoved: false,
  dragX: 0,
  dragY: 0,
  hits: [],              // side and twin globe hit targets
  // Divider, camera and zoom.
  split: SPLIT_DEFAULT,
  splitAnim: null,       // { from, to, start, dur }
  sourcesOpen: false,    // the reader opened a Sources line
  cardFrame: [],         // this frame's carded records on the centre globe
  awards: [],            // the award registry (awards.js)
  awarded: {},           // award id -> unix time earned
  awardQueue: [],        // awards waiting for the next step boundary
  splash: null,          // the award splash on screen
  newCards: [],          // cards met since the last splash
  listen: null,          // an unbroken Focus-mode listen, for Heard Through
  readerSplit: false,    // the reader has moved the divider this visit
  zoom: 1,
  zoomTarget: 1,
  zoomRate: 400,         // ms time constant of the log-space zoom ease
  readerZoom: false,     // a wheel or pinch holds until the next shot
  camera: null,          // { stem, ids, zoom, wide }: what the globe frames
  focusLat: FOCUS_LAT_DEG,
  sideFade: 1,
  needResize: true,
  // Focus mode.
  focusOn: false,
  shotIndex: -1,
  shots: [],
  reveal: null,          // { mode, startBar }
  beat: 0,               // 0..1 phase of the current beat
  bar: 0,
};

/* ---------------------------------------------------------------- utils */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function storage(key, value) {
  try {
    if (value === undefined) return window.localStorage.getItem(key);
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch (e) { /* private mode: nothing persists */ }
  return null;
}

function readJson(key, fallback) {
  try { const v = JSON.parse(storage(key) || "null"); return v === null ? fallback : v; } catch (e) { return fallback; }
}

function book() { return BOOKS[state.book]; }
function storeFor(stem) { return state.stores.get(stem); }
function activeStore() { return storeFor(state.activeStem); }
function resolveDb(dbId) { return state.dbIds.get(dbId) || null; }
function slots() { return book().slots; }

/* The step's store and, for twin pairs, its partner: a shot may centre
   either, and the panel still counts both as on the walk. */
function twinOf(stem) {
  const slot = slots().find((s) => s.stems && s.stems.length === 2 && s.stems.includes(stem));
  return slot ? slot.stems.find((s) => s !== stem) : null;
}
function stepStems(step) {
  const t = twinOf(step.stem);
  return t ? [step.stem, t] : [step.stem];
}

/* Shown edges, including a temporary add_edge while its step is on screen.
   In focus mode the added edge appears on the step's second downbeat, so
   the reader sees the record before it is derived. */
function edgesOf(store, rec) {
  const edges = rec.edges.slice();
  const t = state.tempEdge;
  if (t && t.stem === store.stem && t.from === rec.id && (!state.focusOn || state.bar >= t.fromBar)) edges.push(t.edge);
  return edges;
}

/* ----------------------------------------------------------- coordinates */

function focusVector() {
  const f = rad(state.focusLat);
  return { y: Math.sin(f), z: Math.cos(f) };
}

/* The rotation that brings a point to the focus point, focusLat up the
   visible face: y1 = sin(la - rotLat) = sin(focusLat). */
function rotationFor(lat, lon) {
  const o = orientationFor(lat, lon);
  return { lat: o.lat - rad(state.focusLat), lon: o.lon };
}

function focusRotation(stem, id) {
  const [lat, lon] = displayCoords(storeFor(stem), id);
  return rotationFor(lat, lon);
}

function spinOffset() {
  if (!state.spin) return 0;
  const t = (performance.now() - state.spin.start) / state.spin.dur;
  if (t >= 1) { state.spin = null; return 0; }
  return Math.PI * 2 * (1 - (state.spin.linear ? t : easeInOutCubic(t)));
}

function currentRot() { return { lat: state.rotLat, lon: state.rotLon + spinOffset() }; }

// From js/index.js: projectPoint, with the loop spin when no rotation is given.
function projectPoint(lat, lon, rot) { return projectWith(lat, lon, rot || currentRot()); }

/* How squarely a projected point faces the focus point, 1 dead on. */
function facing(p) {
  const F = focusVector();
  return p[1] * F.y + p[2] * F.z;
}

/* How far the divider gives the globe room: 0 at the default third, 1 with
   the globe at three quarters. */
function splitT() { return isWide() ? 1 : clamp((state.split - 1 / 3) / (0.75 - 1 / 3), 0, 1); }

/* The centre globe at zoom 1. Globe geometry follows the split: as the
   globe gets the room, it rises to the middle and the focus point drops to
   its centre, so a full globe frames its record at the centre. */
function baseGeometry() {
  const H = state.height;
  const W = state.width;
  const widthFrac = W < H * 1.2 ? CENTER.portraitWidthFrac : CENTER.maxWidthFrac;
  const r0 = Math.max(30, Math.min(H * CENTER.radiusFrac, W * widthFrac));
  if (isWide()) {
    // Side by side: a whole globe, a little above centre, with the row of
    // side globes beneath it.
    return { cx: W / 2 + state.shiftPx, cy: H * 0.45, radius: Math.max(30, Math.min(H * 0.36, W * 0.4)) };
  }
  const t = splitT();
  const r1 = Math.max(30, Math.min(H * 0.44, W * 0.42));
  return { cx: W / 2 + state.shiftPx, cy: H * lerp(CENTER.cyFrac, 0.5, t), radius: lerp(r0, r1, t) };
}

function buttonSize() {
  return els.advance.offsetWidth || 96;
}

/* The orbit canvas above the divider, less a clear zone over the button. */
function visibleBox() {
  const clear = buttonSize() * 0.6;
  // Side by side the button hangs off the right edge, at mid-height.
  if (isWide()) return { cx: (state.width - clear) / 2, cy: state.height / 2, w: Math.max(40, state.width - clear), h: state.height };
  return { cx: state.width / 2, cy: (state.height - clear) / 2, w: state.width, h: Math.max(40, state.height - clear) };
}

/* The drawn globe. Zoomed, it grows about the focus point, which moves
   toward the middle of the visible box so framed records clear the button. */
function geometry() {
  const b = baseGeometry();
  const z = state.zoom;
  const f = rad(state.focusLat);
  const fx = b.cx;
  const fy = b.cy - b.radius * Math.sin(f);
  const vis = visibleBox();
  const s = clamp((z - 1) / 0.6, 0, 1);
  const ax = lerp(fx, vis.cx + state.shiftPx, s);
  const ay = lerp(fy, vis.cy, s);
  const R = b.radius * z;
  return { cx: ax, cy: ay + R * Math.sin(f), radius: R, base: b };
}

/* frameRecords (BUILD section 5): the centroid of the framed records on
   the sphere, and the zoom that fits them in the visible box. */
function frameRecords(stem, ids) {
  const store = storeFor(stem);
  const vs = ids.filter((id) => store && store.byId.has(id)).map((id) => unitVector(...displayCoords(store, id)));
  if (!vs.length) return null;
  const c = normalize(vs.reduce((a, v) => [a[0] + v[0], a[1] + v[1], a[2] + v[2]], [0, 0, 0]));
  const alpha = Math.max(rad(2), ...vs.map((v) => angleBetween(c, v)));
  const vis = visibleBox();
  const R = baseGeometry().radius;
  const zoom = clamp((0.42 * Math.min(vis.w, vis.h)) / (R * Math.sin(Math.min(alpha, Math.PI / 2))), 1, ZOOM_MAX);
  return { point: vectorToLatLon(c), zoom };
}

/* -------------------------------------------------------------- validator */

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
    out.push({ id: rec.id, about, claimTrue: !chainTo, derived: Boolean(derived), flag: derived && chainTo ? "derived and false" : "" });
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

/* ============================================================== books */

function tokenKey(slug) { return "me-tokens:" + slug; }

/* The essay's step 24 reads the epilogues as if they were tokens: one for
   all four stories', and one for the blueprint's. They are never saved. */
const PSEUDO_TOKENS = ["epilogues", ...BONUS_SLUGS];

function loadHeld(slug) {
  const held = new Set(readJson(tokenKey(slug), []).map(String));
  if (slug === "essay") {
    const seen = readJson("me-epilogues", []);
    if (STORY_SLUGS.every((s) => seen.includes(s))) held.add("epilogues");
    BONUS_SLUGS.forEach((s) => { if (seen.includes(s)) held.add(s); });
  }
  return held;
}

function saveHeld() {
  const tokens = Array.from(state.held).filter((t) => !PSEUDO_TOKENS.includes(t));
  storage(tokenKey(state.book), JSON.stringify(tokens));
}

/* A locked book opens with its award and nothing else: not a link, not a
   reload. */
function isOpen(slug) {
  return bookOpen(slug, new Set(Object.keys(state.awarded || {})));
}

/* The reader's path for this pass, recomputed whenever a pick or a token
   changes what comes next. The prefix already walked never changes, so the
   step index stays good. */
function recomputePath() {
  if (!state.model) { state.steps = []; return; }
  state.steps = pathFor(state.model, { choice: state.choiceKey, held: state.held });
  if (state.stepIndex >= state.steps.length) state.stepIndex = state.steps.length - 1;
}

function setBook(slug) {
  state.book = slug;
  state.model = state.models.get(slug) || null;
  state.held = loadHeld(slug);
  state.choiceKey = null;
  state.storyChose = false;
  state.stepIndex = 0;
  recomputePath();
  // Focus mode is off by default and remembered per book. The story
  // runs either way; the song waits for the first press.
  state.focusOn = state.model && state.model.score ? storage("me-focus:" + slug) === "1" : false;
  document.documentElement.dataset.book = slug;
  if (els.title) {
    els.title.value = slug;
    els.title.parentElement.style.setProperty("--book-accent", BOOK_ACCENT[slug] || "");
  }
  document.title = `${book().title} — Toot Toot Engineering`;
  prefetchBook(slug);
  syncSongSource();
  syncFocusButton();
}

/* A new pass begins at the first step: the pick is forgotten, tokens are
   not. */
function newPass() {
  state.choiceKey = null;
  state.storyChose = false;
  state.held = loadHeld(state.book);
  recomputePath();
}

function currentEntry() { return state.steps[state.stepIndex]; }
function currentStep() { const e = currentEntry(); return e ? e.step : null; }

function firstStepFor(stem) {
  return state.steps.findIndex((e) => e.step.stem === stem);
}

function slotOf(stem) {
  return slots().findIndex((slot) => slot.stems && slot.stems.includes(stem));
}

function slotOfBook(slug) {
  return slots().findIndex((slot) => slot.book === slug);
}

/* Entering a step may grant a token (an ending) or mark an epilogue. */
function onEnterStep(step) {
  if (step.grants && !state.held.has(step.grants)) {
    const before = new Set(state.held);
    state.held.add(step.grants);
    saveHeld();
    recomputePath();
    // An ending's badge (and, on the third, the story's medal), with what
    // the new token opened, worked out before and after.
    const fresh = recordAwards();
    const rows = unlocksFor(state.model, before, state.held).map((r) => Object.assign({ book: state.book }, r));
    queueAwards(fresh, rows);
  }
  if (step.requires === "all" && step.loop) {
    const seen = readJson("me-epilogues", []);
    if (!seen.includes(state.book)) {
      seen.push(state.book);
      storage("me-epilogues", JSON.stringify(seen));
      // The fourth epilogue: the grand award, the essay's new line, and
      // the book that award opens.
      const fresh = recordAwards();
      const essay = state.models.get("essay");
      const rows = [];
      if (fresh.some((a) => a.tier === "grand")) {
        if (essay) unlocksFor(essay, new Set(), new Set(["epilogues"])).forEach((r) => rows.push(Object.assign({ book: "essay" }, r)));
        BONUS_SLUGS.filter((slug) => BOOKS[slug].locked === "site:grand" && state.models.has(slug)).forEach((slug) => {
          rows.push({ kind: "book", book: slug, stepId: state.models.get(slug).first, text: `A fifth story is open: “${BOOKS[slug].title}”` });
        });
        fillBookPicker();
      }
      queueAwards(fresh, rows);
    }
  }
  // Once Around: the essay's last step.
  if (state.book === "essay" && state.steps.length && step.id === state.steps[state.steps.length - 1].step.id) {
    grantEvent(EVENT_AWARDS.onceAround);
  }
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
   legTo measures to the focus-adjusted rotation, or the panel would arrive
   before the record reaches the focus. A framed shot may aim the globe a
   little off the record; the leg then lands when the globe settles. */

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
  // A store-change transition runs on its own clock; leave it be.
  if (!panel.track || panel.cross) return;
  const target = panel.target ? panel.slides.get(panel.target) : null;
  const t = target ? panel.t : 0;
  const endH = target ? target.el.offsetHeight : panel.startH; // read before writing
  const sx = target ? target.x * t : 0;
  const sy = target ? target.y * t : 0;
  panel.slides.forEach(function (slide) {
    slide.el.style.transform =
      "translate3d(" + (slide.x - sx).toFixed(2) + "px, " + (slide.y - sy).toFixed(2) + "px, 0)";
  });
  if (isMoving()) panel.track.style.height = (panel.startH + (endH - panel.startH) * t).toFixed(1) + "px";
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

/* The screenplay slug above the narration in focus mode, from the store's
   umwelt.scope (the setting) and the record's title. The essay's exhibits
   are not places, so they use the store's name. */
function slugLine(step, store, rec) {
  if (step.slug) return step.slug;
  if (state.book === "essay") return `${store.name.split(":")[0]} — ${rec.title}`.toUpperCase();
  const inside = /^(inside|in)\b/i.test(store.scope || "") || /register|atlas|tapestry/i.test(store.scope || "");
  const scope = String(store.scope || store.name).replace(/^(inside|in)\s+/i, "").replace(/^the\s+/i, "");
  return `${inside ? "INT." : "EXT."} ${scope.toUpperCase()} — ${rec.title.toUpperCase()}`;
}

/* The toy-theatre stage for a story's step. A slide re-drawn on the same
   step, holding the same tokens, keeps the stage it has, so its actors do
   not make their entrances twice. */
function stageForStep(step, old) {
  if (!hasStage(state.book)) return null;
  const key = sceneKey(state.book, step.id, state.held);
  if (old && old.dataset.scene === key) return old;
  return stageFor(state.book, step.id, state.held, stageData());
}

/* The essay's stage is a loom that weaves the reader's walk, a row a step:
   it reads the path, the stores and the score. Built once per path. */
let walkCache = { steps: null, walk: null };
function stageData() {
  if (state.book !== "essay") return null;
  if (walkCache.steps !== state.steps) {
    const walk = walkOf(state.steps.map((e) => e.step), storeFor, resolveDb);
    walk.bar = score() ? barSeconds() : 60 / 136 * 4;
    walkCache = { steps: state.steps, walk };
  }
  return walkCache.walk;
}

function fillSlide(slideEl, key) {
  const { stem, id } = splitKey(key);
  const store = storeFor(stem);
  const oldStage = slideEl.querySelector(".stage");
  slideEl.replaceChildren();
  slideEl.dataset.key = key;
  const step = currentStep();
  const onStep = step && !state.offWalk && stepStems(step).includes(stem) &&
    (step.recordId === id || (state.camera && state.camera.ids && state.camera.ids.includes(id) && state.selectedId === id));
  const rec = store && store.ok ? store.byId.get(id) : null;

  const narration = el("div", "narration");
  if (onStep) {
    const tag = el("p", "step-tag", `Step ${state.stepIndex + 1} · ${step.title}`);
    if (state.focusOn && rec) tag.appendChild(el("span", "slug", slugLine(step, store, rec)));
    narration.appendChild(tag);
    const stage = stageForStep(step, oldStage);
    if (stage) {
      stage.classList.toggle("sources-open", state.sourcesOpen);
      narration.appendChild(stage);
    }
    const text = narrationFor(state.model, step, state.held);
    if (state.focusOn) {
      narration.appendChild(renderLines(text));
      slideEl.classList.add("reveal");
    } else {
      narration.appendChild(renderMarkdown(text));
      slideEl.classList.remove("reveal");
    }
    markSources(narration);
    if (step.action === "window") {
      const n = Number(step.args.max_nodes) || store.maxNodes;
      narration.appendChild(el("p", "window-note", `window: ${n} of ∞`));
    }
    if (state.book === "tootle" && (step.ending || (step.loop && step.requires === "all"))) {
      const go = el("a", "play-go", "Play Tootle Go");
      go.href = BOOKS.tootle.slots.find((s) => s.href).href;
      narration.appendChild(go);
    }
  } else if (step) {
    const next = (state.stepIndex + 1) % state.steps.length;
    const msg = state.rejoin ? "Off the story · press ▶ to rejoin" : `Off the walk · press ▶ to rejoin at step ${next + 1}`;
    narration.appendChild(el("p", "off-walk", msg));
  }
  slideEl.appendChild(narration);

  if (!store || !store.ok) {
    const err = el("div", "record-frame is-error");
    err.appendChild(el("p", "record-header", `${STORE_PATHS[stem] || stem}`));
    err.appendChild(el("p", "", `This store did not load: ${store ? store.error : "unknown store"}.`));
    slideEl.appendChild(err);
    return;
  }
  if (!rec) {
    slideEl.appendChild(el("p", "muted", `@${id} is not in ${store.name}.`));
    return;
  }
  if (rec.card) markMet(stem, rec);
  slideEl.appendChild(buildRecordFrame(store, rec));
  if (onStep && step.action === "parser_reject" && store.rejected[0]) {
    slideEl.appendChild(buildRejectedFrame(store.rejected[0]));
  }
  gatherSources(slideEl);
}

/* The step's and the record's Wikipedia lines, folded into one small
   "Sources" line under the record, so the text the reader came for sits
   higher. Opening it once keeps it open on the next slides. */
function gatherSources(slideEl) {
  const lines = [...slideEl.querySelectorAll("p.sources")].filter((p) => /^Wikipedia:/.test(p.textContent.trim()));
  if (!lines.length) return;
  const box = el("details", "sources-box");
  box.open = state.sourcesOpen;
  const count = lines.reduce((n, p) => n + p.querySelectorAll("a").length, 0);
  box.appendChild(el("summary", "", `Sources · ${count} Wikipedia article${count === 1 ? "" : "s"}`));
  lines.forEach((p) => {
    const line = p;
    // Drop the "Wikipedia:" word: the summary already says it.
    const first = line.firstChild && line.firstChild.firstChild ? line.firstChild : line;
    const textNode = [...first.childNodes].find((n) => n.nodeType === 3);
    if (textNode) textNode.textContent = textNode.textContent.replace(/^\s*Wikipedia:\s*/, "");
    box.appendChild(line);
  });
  box.addEventListener("toggle", () => {
    state.sourcesOpen = box.open;
    // The essay's loom lights the spools this step's yarn comes from.
    const stage = slideEl.querySelector(".stage");
    if (stage) stage.classList.toggle("sources-open", box.open);
  });
  slideEl.appendChild(box);
}

/* Every step and every exhibit record ends with a "Wikipedia:" line
   naming its sources, and every loop step with its echo of the essay; they
   are set smaller than the text they cite. */
function markSources(root) {
  root.querySelectorAll("p").forEach((p) => {
    if (/^(Wikipedia:|Echoes the essay:|Four stories walk)/.test(p.textContent)) p.classList.add("sources");
  });
}

/* Narration for focus mode: each sentence its own span, so a `lines` shot
   can reveal one per bar. */
function renderLines(text) {
  const fragment = document.createDocumentFragment();
  text.split(/\n\s*\n/).forEach((para) => {
    const p = document.createElement("p");
    const trailer = /^(Wikipedia:|Echoes the essay:|Four stories walk)/.test(para.trim());
    const parts = trailer ? [para.trim()] : para.trim().split(/(?<=[.!?…]["”’*)]*)\s+(?=["“*(A-Z])/);
    parts.forEach((sentence, i) => {
      const span = el("span", "line");
      appendInline(span, sentence);
      p.appendChild(span);
      if (i < parts.length - 1) p.appendChild(document.createTextNode(" "));
    });
    fragment.appendChild(p);
  });
  return fragment;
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

function isNarrativeStem(stem) {
  return Object.values(BOOKS).some((b) => b.narrativeStem === stem);
}

/* After buildRecordFrame in js/index.js: the header line exactly as in the
   file, the validator's verdict, [ew] chips, the body, then the edges.
   Echo edges are set apart, as a line naming what they echo. */
function buildRecordFrame(store, rec) {
  const frame = el("article", "record-frame");
  frame.dataset.recordId = rec.id;
  const verdict = verdictFor(store, rec);
  if (verdict.text) frame.appendChild(el("p", "verdict" + (verdict.alarm ? " is-alarm" : ""), verdict.text));
  if (rec.ew) frame.appendChild(buildEpistemicWeightEl(rec.ew));
  let body = rec.body;
  if (isNarrativeStem(store.stem)) {
    // The narration is already above the frame; the frame keeps the rest.
    const own = rec.body.replace(/^##\s+.*$/m, "").replace(/```me-step[\s\S]*?```/m, "").replace(/```me-variant[\s\S]*?```/gm, "").trim();
    body = rec.body.replace(own, "");
  }
  body = body.replace(/```me-card[\s\S]*?```/m, "").trim();
  const bodyEl = el("div", "record-body");
  bodyEl.appendChild(renderMarkdown(body));
  markSources(bodyEl);
  frame.insertBefore(bodyEl, frame.firstChild);
  const edges = edgesOf(store, rec);
  const echoes = edges.filter((e) => e.type === "echo" && e.kind === "db");
  const rest = edges.filter((e) => !(e.type === "echo" && e.kind === "db"));
  if (echoes.length) frame.appendChild(buildEchoes(echoes));
  if (rest.length) frame.appendChild(buildEdgeList(store, rest));
  frame.appendChild(buildRecordFoot(rec.header, store.name));
  return frame;
}

/* The header line exactly as in the file, under the record: one line,
   cut short on a narrow screen until the reader taps it open. */
function buildRecordFoot(header, label) {
  const foot = el("div", "record-head record-foot");
  const code = el("code", "record-header", header);
  code.title = header;
  code.tabIndex = 0;
  code.setAttribute("role", "button");
  code.setAttribute("aria-label", "Record header: " + header + ". Press to show it whole.");
  const toggle = () => code.classList.toggle("is-open");
  code.addEventListener("click", toggle);
  code.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); toggle(); } });
  foot.append(code, el("span", "record-store", label));
  return foot;
}

/* "Echoes: Exhibit 7, witness c_G". Following one leaves the story for the
   essay; the satchel then says how to rejoin. */
function buildEchoes(echoes) {
  const p = el("p", "echoes");
  p.appendChild(el("em", "", "Echoes: "));
  echoes.forEach((edge, i) => {
    const stem = resolveDb(edge.db);
    const target = stem && storeFor(stem);
    if (i) p.appendChild(document.createTextNode(" · "));
    if (target && target.ok) {
      const label = `${target.name.split(":")[0]}${edge.target ? ", " + titleIn(target, edge.target) : ""}`;
      const a = el("a", "edge is-db", label);
      a.href = "#";
      a.dataset.gotoStem = stem;
      a.dataset.gotoId = edge.target || cursorRecord(target);
      p.appendChild(a);
    } else {
      p.appendChild(el("span", "muted", edge.raw));
    }
  });
  return p;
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
   js/index.js: `code`, **bold**, *emphasis*, [label](href), and
   \( inline math \). A `?story=` link switches books in place. */
function appendInline(parent, text) {
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\(([^)\s]+)\)|\\\(([\s\S]*?)\\\)/g;
  let last = 0;
  let m = pattern.exec(text);
  while (m) {
    if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)));
    if (m[1] !== undefined) parent.appendChild(el("code", "", m[1]));
    else if (m[2] !== undefined) parent.appendChild(el("strong", "", m[2]));
    else if (m[3] !== undefined) parent.appendChild(el("em", "", m[3]));
    else if (m[4] !== undefined) {
      const href = m[5];
      const local = href.match(/^lat(-?\d+)lon(-?\d+)$/i);
      const a = el("a", "", m[4]);
      if (local) {
        a.href = "#";
        a.dataset.gotoLocal = "LAT" + Number(local[1]) + "LON" + Number(local[2]);
      } else if (!/^javascript:/i.test(href)) {
        a.href = href;
        const story = href.match(/^\?story=([\w-]+)(#step-([\w-]+))?$/);
        if (story) {
          a.dataset.gotoBook = story[1];
          if (story[3]) a.dataset.gotoStep = story[3];
        }
        // Off-site sources open beside the walk, not in place of it.
        if (/^https?:/i.test(href) || /(^|\/)RFCs\//.test(href)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
      }
      parent.appendChild(a);
    } else if (m[6] !== undefined) {
      const span = el("span", "math-inline");
      try { renderLatex(span, m[6].trim(), { displayMode: false }); } catch (e) { span.textContent = m[6]; }
      parent.appendChild(span);
    }
    last = m.index + m[0].length;
    m = pattern.exec(text);
  }
  if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
}

/* ======================================================== the orbit */

/* After buildDbSideGlobes in js/index.js: the other slots alternate right
   and left by rank around the active one, with the slot's badge, on
   y = orbitH * 0.5. Changed: the row starts outside the centre globe's
   limb, neighbours no longer overlap, a twin globe takes the first place on
   the left, and the whole row shrinks to fit a narrow screen instead of
   running off its edges. A slot may lead to another book or off the page. */
function buildDbSideGlobes(cx, mainRadius) {
  const all = slots();
  const total = all.length;
  const activeIndex = slotOf(state.activeStem);
  if (total < 2 || activeIndex < 0) return { globes: [], twin: null };

  const H = state.height;
  const b = baseGeometry();
  let s = Math.max(8, Math.min(mainRadius * DB_SIDE_GLOBE_SCALE, H * 0.17));
  if (isWide()) s = Math.max(8, Math.min(s, H * 0.055));
  const y = isWide() ? Math.min(H - s - 14, b.cy + b.radius + s + 18) : H * 0.5;
  const dy = (b.cy - (y + s)) / mainRadius;
  const limb = Math.abs(dy) < 1 ? mainRadius * Math.sqrt(1 - dy * dy) : 0;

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
  const twinStem = all[activeIndex].stems.length === 2
    ? all[activeIndex].stems.find((st) => st !== state.activeStem) : null;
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
  // Side by side, the row stops short of the button on the right edge.
  const room = state.width / 2 - (isWide() ? buttonSize() * 0.6 : 4);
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
      twin = { stem: twinStem, x: cx + offsetX, y, radius: r, offsetX, label: (all[activeIndex].labels || {})[twinStem] || "" };
      return;
    }
    const slot = all[e.slot];
    let missing = false;
    if (slot.stems) { const st = storeFor(slot.stems[0]); missing = !st || !st.ok; }
    if (slot.book) missing = !state.models.get(slot.book);
    const locked = Boolean(slot.book) && !missing && !isOpen(slot.book);
    globes.push({
      slot: e.slot,
      stem: slot.stems ? slot.stems[0] : null,
      book: slot.book || null,
      href: slot.href || null,
      side: e.side,
      rank: e.rank,
      offsetX,
      x: cx + offsetX,
      y,
      radius: r,
      badge: slot.badge,
      kind: slot.book ? "book" : slot.href ? "href" : "store",
      missing,
      locked,
    });
  }));
  return { globes, twin };
}

// From js/index.js: drawDbSideGlobes. A store that failed to load is drawn
// hollow and labelled `missing`. Another book's globe is gold, and a globe
// that leaves the page is mint; all of them fade while the globe is zoomed.
function drawDbSideGlobes(sideGlobes) {
  if (!sideGlobes.length || state.sideFade < 0.02) return;
  const drawOrder = [...sideGlobes].sort((a, b) => b.rank - a.rank);
  drawOrder.forEach((entry) => {
    const depthFade = Math.max(0.34, 0.62 - (entry.rank - 1) * 0.08);
    const haloAlpha = Math.max(0.2, 0.56 - (entry.rank - 1) * 0.1);
    const { x, y, radius } = entry;

    ctx.save();
    ctx.globalAlpha = state.sideFade;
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
    if (entry.locked) {
      // A book not open yet: a dim, hatched ring with a keyhole, and the
      // badge it will wear.
      ctx.save();
      ctx.globalAlpha = state.sideFade * depthFade;
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = "rgba(160, 176, 184, 0.7)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(160, 176, 184, 0.55)";
      ctx.beginPath();
      ctx.arc(x, y - radius * 0.08, radius * 0.13, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - radius * 0.07, y - radius * 0.02);
      ctx.lineTo(x + radius * 0.07, y - radius * 0.02);
      ctx.lineTo(x + radius * 0.11, y + radius * 0.26);
      ctx.lineTo(x - radius * 0.11, y + radius * 0.26);
      ctx.closePath();
      ctx.fill();
      ctx.font = `600 ${Math.max(7, Math.floor(radius * 0.26))}px Trebuchet MS`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(entry.badge, x, y - radius * 0.52);
      ctx.restore();
      return;
    }
    const rim = entry.kind === "book" ? "255, 233, 168" : entry.kind === "href" ? "143, 230, 210" : "124, 199, 255";
    ctx.fillStyle = `rgba(7, 10, 18, ${Math.min(0.95, 0.7 + depthFade * 0.2)})`;
    ctx.strokeStyle = `rgba(${rim}, ${0.4 * depthFade + 0.1})`;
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

    ctx.fillStyle = `rgba(${rim}, ${haloAlpha * 0.44})`;
    ctx.beginPath();
    ctx.arc(x - radius * 0.16, y - radius * 0.18, radius * 0.33, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(233, 246, 255, ${0.82 * depthFade + 0.1})`;
    ctx.font = `700 ${Math.max(8, Math.floor(radius * 0.5))}px Trebuchet MS`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(entry.badge, x, y);
    ctx.restore();
    // A store with cards on it wears a small gold notch.
    if (entry.stem && storeHasCards(entry.stem)) {
      ctx.save();
      ctx.globalAlpha = state.sideFade;
      ctx.fillStyle = "#ffe9a8";
      ctx.beginPath();
      ctx.arc(x + radius * 0.72, y - radius * 0.72, Math.max(2, radius * 0.13), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
}

/* From js/index.js: animateDbShift and startDbShiftAndLoad. On arrival the
   next store comes from the cache instead of loadDb, the globe is placed
   on its record, and the panel slides in from the side the orbit moved. A
   press mid-shift retargets the shift from where it stands. A shift may
   carry a book switch, done on arrival. */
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
  const transition = { dirX: Math.sign(animation.offsetX) || 1, durationMs: animation.durationMs };
  if (animation.onArrive) animation.onArrive(transition);
  else arriveInStore(animation.stem, animation.recordId, transition);
}

function shiftTo(slotIndex, plan) {
  const cx = state.width / 2;
  const targets = buildDbSideGlobes(cx, baseGeometry().radius).globes;
  const target = targets.find((t) => t.slot === slotIndex);
  const offsetX = target ? target.offsetX : 0;
  const from = state.shiftPx;
  const to = -offsetX;
  const distance = Math.abs(to - from);
  const durationMs = reduceMotion() ? 0 : Math.round(Math.max(220, Math.min(760, 260 + distance * 0.35)));
  if (state.shift) {
    Object.assign(state.shift, { from, to, start: performance.now(), durationMs, offsetX }, plan);
    return;
  }
  finishCross();
  state.shift = Object.assign({ from, to, start: performance.now(), durationMs, offsetX, onArrive: null }, plan);
  requestAnimationFrame(animateDbShift);
}

function startDbShiftAndLoad(stem, recordId) {
  shiftTo(slotOf(stem), { stem, recordId, onArrive: null });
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

/* Twin stores share a slot: the twin globe and the centre swap places with
   a short cross-slide. */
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

function drawGraticule(cx, cy, radius, rot) {
  drawGraticuleWith(ctx, cx, cy, radius, rot || currentRot(), inDetail() ? 0.05 : 0.10);
}

function drawArc(g, a, b, style) {
  return drawArcWith(ctx, { cx: g.cx, cy: g.cy, radius: g.radius, rot: g.rot || currentRot() }, a, b, style);
}

/* The beliefs a child caught in Tootle Go, if any are stored here. */
function goBeliefs() {
  const mind = readJson("tootle-go:mind", null);
  return mind && Array.isArray(mind.beliefs) ? mind.beliefs : [];
}

/* The whole globe of one store, at any position and size, so twins can
   share it. With `clip`, the globe is drawn zoomed inside a small circle. */
function drawStoreGlobe(stem, cx, cy, radius, opts = {}) {
  const store = storeFor(stem);
  const rot = opts.rot || currentRot();
  const g = { cx, cy, radius, rot };
  const clip = opts.clip || null;
  if (clip) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(clip.x, clip.y, clip.r, 0, Math.PI * 2);
    ctx.clip();
  }
  drawSphereWith(ctx, cx, cy, radius, !store || !store.ok);
  if (!store || !store.ok) {
    ctx.save();
    ctx.fillStyle = "rgba(255, 160, 150, 0.9)";
    ctx.font = `600 ${Math.max(11, radius * 0.1)}px Trebuchet MS`;
    ctx.textAlign = "center";
    ctx.fillText("missing", cx, cy - radius * 0.55);
    ctx.restore();
    if (clip) ctx.restore();
    return;
  }
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  drawGraticule(cx, cy, radius, rot);
  ctx.restore();

  const overlay = state.overlay && state.overlay.stems.includes(stem) ? state.overlay : null;
  const ownOverlay = overlay && opts.main ? overlay : null;
  const lit = ownOverlay ? litEdges(ownOverlay) : new Set();
  // The split colours lane a on the step's own store and lane b on its twin.
  let lanes = null;
  if (overlay && overlay.action === "split") {
    const a = Number(overlay.args.a);
    const b = Number(overlay.args.b);
    lanes = stem === overlay.stem ? { a, b: a === b ? null : b } : { a: null, b };
  }

  if (ownOverlay && ownOverlay.action === "window") drawWindow(g, store, ownOverlay);

  // Edges first, under the nodes.
  store.records.forEach((rec) => {
    edgesOf(store, rec).forEach((edge) => {
      if (edge.kind !== "local" || !store.byId.has(edge.target)) return;
      const a = displayCoords(store, rec.id);
      const b = displayCoords(store, edge.target);
      const key = rec.id + ">" + edge.target;
      let style = { color: "rgba(180, 220, 255, 1)", alpha: 0.32, width: 1.2 };
      if (lanes) {
        const tgt = store.byId.get(edge.target);
        if (rec.lat === lanes.a || (tgt && tgt.lat === lanes.a && rec.lat === lanes.a)) style = { color: LANE_A, alpha: 0.9, width: 2.2 };
        if (rec.lat === lanes.b) style = { color: LANE_B, alpha: 0.95, width: 2.2 };
      }
      if (lit.has(key)) style = { color: "#ffe9a8", alpha: 1, width: 2.6 };
      if (edge.temp) style = { color: ALARM, alpha: 1, width: 2.4, dash: [6, 5] };
      drawArc(g, a, b, style);
    });
  });

  if (ownOverlay && (ownOverlay.action === "fog" || ownOverlay.action === "parser_reject")) drawFog(g, store, lit);

  // A child's caught beliefs from Tootle Go, at the room coordinates where
  // they were found, in a soft second colour: the story's Tootle and the
  // child's Tootle share one head.
  if (stem === "tt_mind") {
    goBeliefs().forEach((b) => {
      const p = projectPoint(Number(b.lat) || 0, Number(b.lon) || 0, rot);
      if (p[2] <= 0) return;
      ctx.save();
      ctx.globalAlpha = 0.35 + 0.5 * ((Number(b.conf) || 128) / 255);
      ctx.fillStyle = SOFT;
      ctx.beginPath();
      ctx.arc(cx + p[0] * radius, cy - p[1] * radius, Math.max(2.5, radius / 55), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  // Nodes, sized and faded by how squarely they face the focus point.
  const selected = opts.main ? state.selectedId : null;
  const framed = opts.main && state.camera && state.camera.stem === stem && inDetail() ? new Set(state.camera.ids || []) : null;
  const nodes = store.records.map((rec) => {
    const [lat, lon] = displayCoords(store, rec.id);
    const p = projectPoint(lat, lon, rot);
    return { rec, p, x: cx + p[0] * radius, y: cy - p[1] * radius };
  }).sort((a, b) => a.p[2] - b.p[2]);

  const pulse = opts.main && state.focusOn && !reduceMotion() ? Math.pow(1 - state.beat, 3) * 3 : 0;
  const detail = opts.main && inDetail();
  const labels = [];
  nodes.forEach(({ rec, p, x, y }) => {
    const f = Math.max(0, facing(p));
    const front = p[2] > 0;
    // A carded record stands on the centre globe as its card (ADDENDUM 2):
    // no dot, no label; placeCards puts the card here after the frame.
    if (opts.main && rec.card) {
      state.cardFrame.push({ stem, rec, x, y, z: p[2], f, store });
      return;
    }
    const scale = Math.min(radius, baseGeometry().radius * 1.6) / 220;
    let r = Math.max(2, (2.4 + 5.5 * f * f) * Math.max(0.55, Math.min(1.4, scale)));
    let color = pickDeterministicNodeColor(store.dbId + rec.id);
    if (lanes) {
      if (rec.lat === lanes.a) color = LANE_A;
      else if (rec.lat === lanes.b) color = LANE_B;
    }
    ctx.save();
    if (framed && framed.has(rec.id) && front) {
      const halo = ctx.createRadialGradient(x, y, r, x, y, r * 4.5);
      halo.addColorStop(0, "rgba(255, 233, 168, 0.35)");
      halo.addColorStop(1, "rgba(255, 233, 168, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, r * 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (rec.id === selected) r += pulse;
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
    const onScreen = x > -20 && x < state.width + 20 && y > -20 && y < state.height + 20;
    if (opts.labels && front && (f > 0.55 || (detail && onScreen))) labels.push({ rec, f: detail ? Math.max(f, 0.86) : f, x, y, r });
    ctx.restore();
  });
  if (opts.labels) drawLabels(labels, selected, Math.min(radius, baseGeometry().radius * 1.4));
  if (clip) ctx.restore();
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
  if (!step || state.offWalk || !stepStems(step).includes(state.activeStem) || !step.action) {
    state.overlay = null;
    return;
  }
  if (state.overlay && state.overlay.stepIndex === state.stepIndex && state.overlay.book === state.book) return;
  const store = storeFor(step.stem);
  const entry = currentEntry();
  const overlay = {
    book: state.book,
    stepIndex: state.stepIndex,
    stem: step.stem,
    stems: stepStems(step),
    action: step.action,
    args: step.args,
    start: performance.now(),
    startBar: entry ? entry.start : 0,
  };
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

/* Which edges a walk has lit by now: one hop per HOP_MS, or in focus mode
   one hop per beat. A loop keeps going round; a chain stays lit once it
   ends. */
function litEdges(overlay) {
  const lit = new Set();
  const layers = overlay.layers;
  if (!layers || !layers.hops.length) return lit;
  const n = layers.hops.length;
  const score = state.model && state.model.score;
  const elapsed = state.focusOn && score
    ? Math.max(0, Math.floor((state.bar - overlay.startBar) * (Number(score.beats_per_bar) || 4))) + 1
    : Math.floor((performance.now() - overlay.start) / HOP_MS) + 1;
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
    return angleBetween(unitVector(la, lo), vc);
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
  ctx.font = `600 ${Math.max(10, Math.min(22, Math.round(g.radius / 20)))}px Trebuchet MS`;
  ctx.textAlign = "center";
  ctx.fillText("past every numeral", g.cx + g.radius * 1.02, g.cy - g.radius * 0.72);
  ctx.restore();
}

/* ------------------------------------------------------------- render */

function render() {
  state.cardFrame = [];
  renderGlobes();
  placeCards();
}

function renderGlobes() {
  const W = state.width;
  const H = state.height;
  ctx.clearRect(0, 0, W, H);
  const g = geometry();
  const base = g.base;

  const layout = buildDbSideGlobes(base.cx, base.radius);
  state.hits = state.sideFade > 0.3
    ? layout.globes.map((sg) => ({ kind: sg.kind, slot: sg.slot, stem: sg.stem, book: sg.book, href: sg.href, x: sg.x, y: sg.y, r: sg.radius }))
    : [];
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
    // Twins zoom together: the twin shows the same zoom inside its circle.
    const z = Math.max(1, state.zoom);
    const tr = twin.radius * z;
    const tcy = twin.y + (tr - twin.radius) * Math.sin(rad(state.focusLat));
    drawStoreGlobe(twin.stem, twin.x, tcy, tr, { main: false, clip: z > 1 ? { x: twin.x, y: twin.y, r: twin.radius } : null });
    if (z > 1) {
      ctx.save();
      ctx.strokeStyle = "rgba(124, 199, 255, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(twin.x, twin.y, twin.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (twin.label) {
      ctx.save();
      ctx.fillStyle = "rgba(220, 236, 255, 0.85)";
      ctx.font = `600 ${Math.max(10, Math.min(13, Math.round(twin.radius * 0.24)))}px Trebuchet MS`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(twin.label, twin.x, twin.y + twin.radius + 5);
      ctx.restore();
    }
    state.hits.push({ kind: "twin", stem: twin.stem, x: twin.x, y: twin.y, r: twin.radius });
    return;
  }
  drawStoreGlobe(state.activeStem, g.cx, g.cy, g.radius, { main: true, labels: true });
}

/* The camera: what the globe aims at. A framed shot aims at the centroid of
   its records, otherwise the globe faces the selected record. Recomputed
   every frame, so a moving divider keeps the frame in place. */
function aimTarget() {
  if (state.dragging) return;
  const cam = state.camera;
  let o = null;
  if (cam && cam.stem === state.activeStem && cam.point) o = rotationFor(cam.point[0], cam.point[1]);
  else if (state.selectedId && storeFor(state.activeStem)) o = focusRotation(state.activeStem, state.selectedId);
  if (!o) return;
  state.targetLat = o.lat;
  state.targetLon = o.lon;
}

/* Past this zoom the globe is in detail: see ZOOM_DETAIL and FOCUS_DETAIL. */
function inDetail() {
  return state.zoom > (state.focusOn ? FOCUS_DETAIL : ZOOM_DETAIL);
}

/* The zoom the camera asks for: a number, the fit of its records, or 1.
   In focus mode it stands back (FOCUS_ZOOM_MAX). */
function desiredZoom() {
  if (state.readerZoom) return state.zoomTarget;
  const cam = state.camera;
  if (!cam || cam.stem !== state.activeStem) return 1;
  if (cam.wide) return 1;
  const fit = typeof cam.zoom === "number" ? null : frameRecords(cam.stem, cam.ids);
  const z = typeof cam.zoom === "number" ? clamp(cam.zoom, ZOOM_MIN, ZOOM_MAX) : fit ? fit.zoom : 1;
  return state.focusOn ? Math.min(z, FOCUS_ZOOM_MAX) : z;
}

let lastFrame = performance.now();

function frame(now) {
  const dt = Math.min(100, Math.max(0, now - lastFrame));
  lastFrame = now;
  if (state.needResize) { state.needResize = false; resize(); }

  if (state.focusOn) tickFocus(now);
  tickSong(dt);
  updateSplit(now);

  // Zoom eases in log space; the side globes fade out past ZOOM_DETAIL.
  const want = desiredZoom();
  if (!state.readerZoom) state.zoomTarget = want;
  if (reduceMotion()) state.zoom = state.zoomTarget;
  else {
    const k = 1 - Math.exp(-dt / Math.max(60, state.zoomRate));
    state.zoom = Math.exp(lerp(Math.log(state.zoom), Math.log(state.zoomTarget), k));
    if (Math.abs(state.zoom - state.zoomTarget) < 0.002) state.zoom = state.zoomTarget;
  }
  const fadeTo = inDetail() ? 0 : 1;
  state.sideFade = reduceMotion() ? fadeTo : clamp(state.sideFade + Math.sign(fadeTo - state.sideFade) * (dt / 300), 0, 1);

  aimTarget();
  const dLat = angleDelta(state.targetLat, state.rotLat);
  const dLon = angleDelta(state.targetLon, state.rotLon);
  let settled = false;
  if (!state.dragging) {
    // In focus mode the camera eases over the shot's move, about a bar.
    const ease = state.focusOn ? 1 - Math.exp(-dt / Math.max(80, state.zoomRate)) : state.ease;
    if (reduceMotion()) {
      state.rotLat = state.targetLat;
      state.rotLon = state.targetLon;
      settled = true;
    } else if (Math.abs(dLat) > 0.0005 || Math.abs(dLon) > 0.0005) {
      state.rotLat += dLat * ease;
      state.rotLon += dLon * ease;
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
  updateReveal();
  updateRing();
  requestAnimationFrame(frame);
}

/* ========================================================== the divider */

/* The split between globe and record, 0.2..0.8 of what the footer leaves.
   Only the reader moves it: shots frame the globe with the camera instead,
   so the text never jumps. The reader's choice is remembered. */
function setSplit(v) {
  const s = clamp(v, 0.2, 0.8);
  if (Math.abs(s - state.split) < 1e-4) return;
  state.split = s;
  document.documentElement.style.setProperty("--split", s.toFixed(4));
  state.focusLat = lerp(FOCUS_LAT_DEG, 0, splitT());
  if (els.divider) els.divider.setAttribute("aria-valuenow", String(Math.round(s * 100)));
  state.needResize = true;
  layoutSlides();
}

function animateSplit(to, durMs) {
  if (reduceMotion() || durMs <= 0) { state.splitAnim = null; setSplit(to); return; }
  if (Math.abs(to - state.split) < 1e-3) { state.splitAnim = null; return; }
  state.splitAnim = { from: state.split, to, start: performance.now(), dur: durMs };
}

function updateSplit(now) {
  const a = state.splitAnim;
  if (!a) return;
  const t = (now - a.start) / a.dur;
  setSplit(lerp(a.from, a.to, easeInOutCubic(t)));
  if (t >= 1) state.splitAnim = null;
}

function snapSplit(v) {
  const near = SPLIT_SNAPS.find((s) => Math.abs(s - v) <= 0.04);
  return near === undefined ? v : near;
}

/* A reader's move of the divider: it holds against the shots until the
   next step begins. */
function readerSetSplit(v, animate) {
  state.readerSplit = true;
  if (animate) animateSplit(v, 320);
  else { state.splitAnim = null; setSplit(v); }
  const s = clamp(v, 0.2, 0.8);
  try { window.localStorage.setItem(splitStorageKey(), s.toFixed(3)); } catch (e) { /* private mode */ }
}

/* Stacked and side by side each remember their own split. */
function savedSplit() {
  const v = Number(storage(splitStorageKey()));
  return v >= 0.2 && v <= 0.8 ? v : splitDefault();
}

function syncDividerOrientation() {
  if (!els.divider) return;
  els.divider.setAttribute("aria-orientation", isWide() ? "vertical" : "horizontal");
  els.divider.setAttribute("aria-label", isWide()
    ? "Divider between the globe and the record. Drag, or use the left and right arrows; G gives the globe the room, R the record, D the default."
    : "Divider between the globe and the record. Drag, or use the up and down arrows; G gives the globe the room, R the record, D the default.");
}

function bindDivider() {
  const grip = els.divider;
  if (!grip) return;
  let dragging = false;
  const toSplit = (e) => {
    if (isWide()) return e.clientX / Math.max(1, window.innerWidth);
    const foot = parseFloat(getComputedStyle(document.body).getPropertyValue("--foot")) || 0;
    return e.clientY / Math.max(1, window.innerHeight - foot);
  };
  grip.addEventListener("pointerdown", (e) => {
    dragging = true;
    grip.classList.add("is-dragging");
    try { grip.setPointerCapture(e.pointerId); } catch (err) { /* no capture */ }
    e.preventDefault();
  });
  grip.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    readerSetSplit(toSplit(e), false);
  });
  const end = (e) => {
    if (!dragging) return;
    dragging = false;
    grip.classList.remove("is-dragging");
    readerSetSplit(snapSplit(state.split), true);
    try { grip.releasePointerCapture(e.pointerId); } catch (err) { /* released */ }
  };
  grip.addEventListener("pointerup", end);
  grip.addEventListener("pointercancel", end);
  // Double-click cycles split, globe, record.
  grip.addEventListener("dblclick", () => {
    const order = [splitDefault(), 0.75, 0.25];
    const i = order.findIndex((s) => Math.abs(s - state.split) < 0.02);
    readerSetSplit(order[(i + 1) % order.length], true);
  });
  grip.addEventListener("keydown", (e) => {
    const less = isWide() ? "ArrowLeft" : "ArrowUp";
    const more = isWide() ? "ArrowRight" : "ArrowDown";
    if (e.key === less) { e.preventDefault(); e.stopPropagation(); readerSetSplit(state.split - 0.05, true); }
    else if (e.key === more) { e.preventDefault(); e.stopPropagation(); readerSetSplit(state.split + 0.05, true); }
  });
  syncDividerOrientation();
  WIDE_QUERY.addEventListener && WIDE_QUERY.addEventListener("change", () => {
    // Crossing between stacked and side by side: take that layout's split.
    state.splitAnim = null;
    setSplit(savedSplit());
    syncDividerOrientation();
    state.needResize = true;
  });
}

/* ============================================================ focus mode */

// `cue` is the song loaded now (a score's own, or one of its cues); `next`,
// one waiting for the old to fade; `rise`, the fade-in after a change.
const song = { audio: null, playing: false, src: "", restart: false, cue: null, next: null, rise: 1 };
const clock = { origin: performance.now() }; // performance.now() at the story's bar 0

function score() { return state.model && state.model.score; }
function barSeconds() { const s = score(); return (60 / Number(s.bpm)) * (Number(s.beats_per_bar) || 4); }

/* Seconds into the story. The story keeps its own time, at its score's bpm,
   and loops when its bars run out. The music neither sets it nor follows it. */
function storyTime() {
  const len = Number(score().bars) * barSeconds();
  return (((performance.now() - clock.origin) / 1000) % len + len) % len;
}

function seekBar(bar) {
  if (!score()) return;
  clock.origin = performance.now() - (Math.max(0, bar) * barSeconds() + 0.004) * 1000;
  state.bar = bar;
}

/* Where the song is in its beat, 0 to 1, for the pulse on the globe. A song
   whose first downbeat isn't in the score has no pulse. The beat is the
   song's own: `song_bpm` where the story's clock runs at another pace. */
function songBeat() {
  const s = score();
  const c = song.cue;
  if (!song.playing || !c || c.offset_s === undefined) return 1;
  const beats = (song.audio.currentTime - Number(c.offset_s)) * Number(c.song_bpm || s.bpm) / 60;
  return ((beats % 1) + 1) % 1;
}

/* Which entry of the path holds this bar. */
function indexForBar(bar) {
  const steps = state.steps;
  if (bar < 0) return 0;
  for (let i = 0; i < steps.length; i += 1) if (bar < steps[i].end) return i;
  return steps.length - 1;
}

/* Each frame in focus mode: the clock decides the step and the shot. */
function tickFocus() {
  const s = score();
  if (!s || !state.steps.length) return;
  const bar = storyTime() / barSeconds();
  state.bar = bar;
  trackListen(bar);
  // In Focus mode the splash closes itself when its step ends.
  if (state.splash && state.splash.closeAtBar !== null && bar >= state.splash.closeAtBar) closeSplash();
  state.beat = songBeat();

  // add_edge appears on its step's second downbeat, in the list as well.
  if (state.tempEdge && !state.tempEdge.shown && bar >= state.tempEdge.fromBar) {
    state.tempEdge.shown = true;
    refreshSlides();
  }
  const i = indexForBar(bar);
  // The bars ran out, or advance sought past the end: the story loops.
  if (i === 0 && state.steps.length > 1 && state.stepIndex === state.steps.length - 1) {
    goToStep(0, { loop: true, fromClock: true });
    return;
  }
  if (i !== state.stepIndex) {
    const step = currentStep();
    if (i > state.stepIndex && step && step.choice && !state.choiceKey) {
      // The window closed with no pick: the story takes its default.
      state.choiceKey = step.choice.default;
      state.storyChose = true;
      recomputePath();
    }
    goToStep(i, { fromClock: true });
    return;
  }
  const entry = currentEntry();
  const within = bar - entry.start;
  let k = 0;
  while (k < state.shots.length - 1 && within >= state.shots[k + 1].start) k += 1;
  if (k !== state.shotIndex) applyShot(k);
}

/* A shot sets where focus is (the divider), what the globe frames (zoom),
   and when the narration appears. Moves ease over `move` bars. */
function applyShot(k) {
  state.shotIndex = k;
  const shot = state.shots[k];
  const step = currentStep();
  const entry = currentEntry();
  if (!shot || !step) return;
  const moveMs = shot.move * barSeconds() * 1000;
  state.zoomRate = moveMs / 4;
  state.readerZoom = false;

  // Twins: shot a centres the step's store (or the book's loom a), shot b
  // its partner, each framing its own list.
  const twins = book().twins;
  let stem = step.stem;
  let ids = shot.frame || null;
  const partner = twinOf(step.stem);
  if (shot.twin && partner) {
    const a = twins ? twins.a : step.stem;
    const b = twins ? twins.b : partner;
    stem = shot.twin === "a" ? a : b;
    const own = shot.twin === "a" ? step.frameA : step.frameB;
    ids = ids || (own.length ? own : (step.frame.length ? step.frame : [step.recordId]));
  } else if (shot.twin === "b") {
    // A shuttle on a store with no twin passes from the frame to the record.
    ids = ids || [step.recordId];
  }
  ids = ids || defaultFrame(step);
  const id = ids.includes(step.recordId) ? step.recordId : ids[0];
  if (stem !== state.activeStem && !state.shift && !state.offWalk) {
    if (slotOf(stem) === slotOf(state.activeStem)) startTwinSwap(stem, id);
  } else if (stem === state.activeStem && id !== state.selectedId && !state.offWalk) {
    state.selectedId = id;
    beginLeg(keyOf(stem, id));
  }
  const wide = shot.wide || (step.wide && shot.zoom === null && shot.focus !== "record" && !shot.frame);
  const zoom = typeof shot.zoom === "number" ? shot.zoom : (typeof step.zoom === "number" && !wide ? step.zoom : null);
  setCamera(stem, ids, zoom, wide);
  if (shot.spin && !reduceMotion()) state.spin = { start: performance.now(), dur: shot.bars * barSeconds() * 1000, linear: true };
  state.reveal = { mode: shot.reveal, startBar: entry.start + shot.start };
}

function setCamera(stem, ids, zoom, wide) {
  const fit = frameRecords(stem, ids);
  state.camera = { stem, ids, zoom, wide, point: fit ? fit.point : null };
}

/* The records a step frames when it names none: its own record, or on the
   essay the record and its neighbours, so an exhibit keeps its context. */
function defaultFrame(step) {
  if (step.frame.length) return step.frame;
  if (book().defaultFrame !== "neighbours") return [step.recordId];
  const store = storeFor(step.stem);
  if (!store || !store.byId.has(step.recordId)) return [step.recordId];
  const ids = new Set([step.recordId]);
  edgesOf(store, store.byId.get(step.recordId)).forEach((e) => { if (e.kind === "local" && store.byId.has(e.target)) ids.add(e.target); });
  store.records.forEach((r) => { if (r.edges.some((e) => e.kind === "local" && e.target === step.recordId)) ids.add(r.id); });
  return Array.from(ids);
}

/* Outside focus mode a story still frames its step (no divider moves); the
   essay stays as it always was, the record at the focus point. */
function applyManualCamera(step) {
  state.readerZoom = false;
  state.zoomRate = 400;
  if (state.book === "essay") { state.camera = null; return; }
  const ids = step.frame.length ? step.frame : [step.recordId];
  // Read at the reader's pace, a single record keeps some of its context.
  const fit = frameRecords(step.stem, ids);
  const zoom = typeof step.zoom === "number" ? step.zoom : fit ? Math.min(fit.zoom, 3) : null;
  setCamera(step.stem, ids, zoom, step.wide);
}

/* Sentences appear one per bar on a `lines` shot. */
function updateReveal() {
  if (!panel.track) return;
  const slides = panel.track.querySelectorAll(".record-slide.reveal");
  if (!slides.length) return;
  const r = state.reveal;
  const count = !state.focusOn || !r || r.mode !== "lines" ? Infinity : Math.max(1, Math.floor(state.bar - r.startBar) + 1);
  slides.forEach((slide) => {
    const lines = slide.querySelectorAll(".narration .line");
    lines.forEach((line, i) => line.classList.toggle("is-shown", i < count));
  });
}

/* The advance button's ring fills over the step's bars, a tick per bar. */
function updateRing() {
  const ring = els.ring;
  if (!ring) return;
  const entry = currentEntry();
  if (!state.focusOn || !entry) { ring.classList.remove("is-on"); return; }
  ring.classList.add("is-on");
  const bars = entry.end - entry.start;
  const p = clamp((state.bar - entry.start) / bars, 0, 1);
  const fill = ring.querySelector(".ring-fill");
  const C = 2 * Math.PI * 46;
  fill.style.strokeDasharray = `${(C * p).toFixed(2)} ${C.toFixed(2)}`;
  const ticks = ring.querySelector(".ring-ticks");
  if (ticks.dataset.bars !== String(bars)) {
    ticks.dataset.bars = String(bars);
    ticks.replaceChildren();
    for (let i = 0; i < bars; i += 1) {
      const a = (i / bars) * Math.PI * 2 - Math.PI / 2;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", (50 + Math.cos(a) * 42).toFixed(2));
      line.setAttribute("y1", (50 + Math.sin(a) * 42).toFixed(2));
      line.setAttribute("x2", (50 + Math.cos(a) * 49).toFixed(2));
      line.setAttribute("y2", (50 + Math.sin(a) * 49).toFixed(2));
      ticks.appendChild(line);
    }
  }
  // The choice countdown ring around the default option, a tick per bar.
  const countdown = els.choices && els.choices.querySelector(".countdown .ring-fill");
  if (countdown) countdown.style.strokeDasharray = `${(C * (1 - p)).toFixed(2)} ${C.toFixed(2)}`;
}

function setFocus(on) {
  if (!score()) on = false;
  state.focusOn = on;
  storage("me-focus:" + state.book, on ? "1" : "0");
  if (on) {
    if (!song.playing) playSong();
    const entry = currentEntry();
    // Played from its first step, the story begins here, and so does the song.
    if (!entry || entry.start === 0) restartSong();
    seekBar(entry ? entry.start : 0);
    state.shotIndex = -1;
    state.shots = shotsFor(state.model, currentStep());
  } else {
    state.reveal = null;
    state.splitAnim = null;
    const step = currentStep();
    if (step) applyManualCamera(step);
  }
  refreshSlides();
  syncFocusButton();
  syncChoices();
}

function syncFocusButton() {
  const b = els.focus;
  if (!b) return;
  const can = Boolean(score());
  b.hidden = !can;
  b.setAttribute("aria-pressed", String(state.focusOn));
  const label = state.focusOn ? "Focus: on, playing as a screenplay. Press to stop" : "Focus: play as a screenplay";
  b.setAttribute("aria-label", label);
  b.title = label;
  document.documentElement.classList.toggle("is-focus", state.focusOn);
}

/* Re-render what is on screen with the current context. */
function refreshSlides() {
  panel.slides.forEach((slide, key) => fillSlide(slide.el, key));
}

/* ========================================================= navigation */

function leaveStep() {
  // add_edge is undone when its step is left.
  if (state.tempEdge) state.tempEdge = null;
  state.overlay = null;
}

function enterStepAction(step, entry) {
  if (step.action === "add_edge") {
    const a = step.args;
    state.tempEdge = {
      stem: step.stem,
      from: normId(String(a.from)),
      edge: { type: String(a.type), kind: "local", target: normId(String(a.to)), raw: `${a.type}@${a.to}`, temp: true },
      fromBar: (entry ? entry.start : 0) + 1,
    };
  }
}

function goToStep(index, opts = {}) {
  let total = state.steps.length;
  if (!total) return;
  const wrapped = index >= total || opts.loop;
  if (wrapped) { newPass(); restartSong(); }
  total = state.steps.length;
  const i = ((index % total) + total) % total;
  const loop = Boolean(opts.loop) || (wrapped && i === 0);
  leaveStep();
  state.stepIndex = i;
  state.offWalk = false;
  state.readerZoom = false;
  const step = currentStep();
  // At the choice, the pick is open again, however the reader got there.
  if (step.choice) { state.choiceKey = null; state.storyChose = false; recomputePath(); }
  onEnterStep(step);
  syncCue();
  const entry = currentEntry();
  enterStepAction(step, entry);
  state.shots = state.model && state.model.score ? shotsFor(state.model, step) : [];
  state.shotIndex = -1;
  if (state.focusOn) {
    if (!opts.fromClock) seekBar(entry.start);
    state.bar = Math.max(state.bar, entry.start);
  } else {
    applyManualCamera(step);
  }
  syncButton();
  syncChoices();
  syncSatchel();
  els.record.scrollTop = 0;
  writeUrl();
  presentQueuedAwards();
  if (opts.instant) {
    placeInstantly(step.stem, step.recordId);
    startOverlay();
    return;
  }
  if (opts.transition) {
    arriveInStore(step.stem, step.recordId, opts.transition);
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
    if (!state.shift && slotOf(stem) >= 0 && slotOf(stem) === slotOf(state.activeStem)) {
      startTwinSwap(stem, id);
      return;
    }
    if (state.shift && stem === destination && !state.shift.onArrive) {
      state.shift.recordId = id;
      return;
    }
    if (slotOf(stem) < 0) { arriveInStore(stem, id, { dirX: 1, durationMs: 420 }); return; }
    startDbShiftAndLoad(stem, id);
    return;
  }
  selectRecord(id, undefined, true);
}

function selectRecord(id, ease, keepCamera) {
  state.selectedId = id;
  if (!keepCamera) state.camera = null;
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

function advance() {
  if (state.rejoin) { rejoin(); return; }
  const step = currentStep();
  if (state.focusOn) {
    // Advance moves the story's clock; the song plays on.
    const next = state.stepIndex + 1;
    if (next >= state.steps.length) seekBar(0);
    else seekBar(state.steps[next].start);
    return;
  }
  if (step && step.choice && !state.offWalk) {
    const first = els.choices.querySelector("button");
    if (first) first.focus();
    return;
  }
  goToStep(state.stepIndex + 1, { loop: state.stepIndex === state.steps.length - 1 });
}

function back() {
  if (state.focusOn) {
    const prev = Math.max(0, state.stepIndex - 1);
    seekBar(state.steps[prev].start);
    if (state.stepIndex > 0) goToStep(prev, { fromClock: true });
    return;
  }
  goToStep(state.stepIndex - 1);
}

/* Leaving the walk: an edge link, a drag, a db: hop. The narration then
   says how to rejoin, and the step's overlay comes off. */
function noteOffWalk(id, quiet) {
  const step = currentStep();
  if (step && stepStems(step).includes(state.activeStem) && step.recordId === id && !state.offWalk) return;
  if (!state.offWalk) {
    state.offWalk = true;
    state.overlay = null;
    if (state.tempEdge) state.tempEdge = null;
  }
  state.camera = null;
  state.selectedId = id;
  if (!quiet) syncButton();
}

function goLocal(id) {
  noteOffWalk(id);
  selectRecord(id);
}

/* A db: hop. Into another book (an echo from a story into the essay), it
   switches books and leaves a way back in the satchel. */
function goDb(stem, id) {
  const store = storeFor(stem);
  if (!store || !store.ok) return;
  const recId = store.byId.has(id) ? id : cursorRecord(store);
  const other = bookOfStem(stem);
  if (other && other.slug !== state.book) {
    if (other.slug === "essay") grantEvent(EVENT_AWARDS.acrossTheMap);
    const step = currentStep();
    const from = { book: state.book, stepId: step ? step.id : null, choiceKey: state.choiceKey };
    switchBook(other.slug, { stem, recordId: recId, offWalk: true, rejoin: from });
    return;
  }
  if (!state.offWalk) {
    state.offWalk = true;
    state.overlay = null;
    state.tempEdge = null;
  }
  state.camera = null;
  navigate(stem, recId);
}

function rejoin() {
  const r = state.rejoin;
  state.rejoin = null;
  switchBook(r.book, { stepId: r.stepId, choiceKey: r.choiceKey });
}

/* Switching books runs the orbit shift toward the book's globe, then swaps
   the book, rebuilds the steps and lands on its first step (or the one
   asked for). The record panel uses the store-change slide. */
function switchBook(slug, opts = {}) {
  if (!BOOKS[slug] || !state.models.get(slug)) return;
  if (!isOpen(slug)) { showLock(); return; }
  const land = (transition) => {
    setBook(slug);
    state.rejoin = opts.rejoin || null;
    if (opts.choiceKey) { state.choiceKey = opts.choiceKey; recomputePath(); }
    if (opts.offWalk) {
      // Off the walk in another book: the satchel says how to get back.
      leaveStep();
      state.offWalk = true;
      state.camera = null;
      syncButton();
      syncChoices();
      syncSatchel();
      writeUrl();
      arriveInStore(opts.stem, opts.recordId, transition);
      return;
    }
    let index = 0;
    if (opts.stepId) index = indexForStepId(opts.stepId);
    else if (opts.stepNumber) index = clamp(opts.stepNumber - 1, 0, state.steps.length - 1);
    if (index === 0) restartSong();
    goToStep(index, { transition });
  };
  const slot = slotOfBook(slug);
  if (slot >= 0 && !reduceMotion()) shiftTo(slot, { stem: null, recordId: null, onArrive: land });
  else land({ dirX: 1, durationMs: 420 });
}

/* A step id may sit on a branch: take the pick that puts it on the path. */
function indexForStepId(id) {
  let i = state.steps.findIndex((e) => e.step.id === id);
  if (i >= 0) return i;
  const choice = Array.from(state.model.steps.values()).find((s) => s.choice);
  if (choice) {
    for (const o of choice.choice.options) {
      const p = pathFor(state.model, { choice: o.key, held: state.held });
      if (p.some((e) => e.step.id === id)) {
        state.choiceKey = o.key;
        recomputePath();
        i = state.steps.findIndex((e) => e.step.id === id);
        if (i >= 0) return i;
      }
    }
  }
  // An epilogue the reader has not earned lands on the loop instead.
  return Math.max(0, state.steps.findIndex((e) => e.step.loop));
}

function writeUrl() {
  const step = currentStep();
  if (!step) return;
  const q = new URLSearchParams(location.search);
  if (state.book === "essay") q.delete("story");
  else q.set("story", state.book);
  const qs = q.toString();
  const hash = state.book === "essay" ? "#step-" + (state.stepIndex + 1) : "#step-" + step.id;
  history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + hash);
}

function syncButton() {
  const total = state.steps.length;
  if (!total) {
    els.advance.disabled = true;
    return;
  }
  const last = state.stepIndex === total - 1;
  const next = state.steps[(state.stepIndex + 1) % total].step;
  els.glyph.textContent = state.rejoin ? "↩" : last ? "↻" : "▶";
  els.counter.textContent = `${state.stepIndex + 1} / ${total}`;
  const label = state.rejoin ? `Rejoin ${BOOKS[state.rejoin.book].title}` : last ? `Again: ${next.title.split(":")[0]}` : `Next: ${next.title}`;
  els.advance.setAttribute("aria-label", label);
  els.advance.title = label;
  els.advance.classList.toggle("is-loop", last && !state.rejoin);
  if (els.status) els.status.textContent = `Step ${state.stepIndex + 1} of ${total}: ${currentStep().title}`;
}

/* ------------------------------------------------------------- choices */

/* At the choice the advance button splits into buttons on the divider. In
   focus mode a countdown ring runs round the default; a pick commits at
   once, but the branch still begins at bar 77. Manual mode has no timer. */
function syncChoices() {
  const box = els.choices;
  if (!box) return;
  const step = currentStep();
  const show = step && step.choice && !state.offWalk && !state.rejoin;
  box.hidden = !show;
  els.advance.hidden = Boolean(show);
  document.documentElement.classList.toggle("is-choosing", Boolean(show));
  if (!show) { box.replaceChildren(); return; }
  const options = optionsOf(state.model, step, state.held);
  box.replaceChildren();
  options.forEach((o) => {
    const b = el("button", "choice");
    b.type = "button";
    b.dataset.key = o.key;
    if (o.key === "w") b.classList.add("is-witness");
    if (state.choiceKey === o.key) b.classList.add("is-picked");
    else if (state.choiceKey) b.classList.add("is-faded");
    b.appendChild(el("span", "choice-key", o.key));
    b.appendChild(el("span", "choice-label", o.label));
    if (state.focusOn && o.key === step.choice.default && !state.choiceKey) {
      const ring = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      ring.setAttribute("viewBox", "0 0 100 100");
      ring.setAttribute("class", "countdown");
      ring.setAttribute("aria-hidden", "true");
      ring.innerHTML = '<circle class="ring-track" cx="50" cy="50" r="46"/><circle class="ring-fill" cx="50" cy="50" r="46"/>';
      b.appendChild(ring);
      b.setAttribute("aria-label", `${o.label} (the story takes this one if you don't choose)`);
    }
    b.addEventListener("click", () => pick(o.key));
    box.appendChild(b);
  });
}

function pick(key) {
  state.choiceKey = key;
  state.storyChose = false;
  recomputePath();
  if (state.focusOn) {
    syncChoices();
    syncSatchel();
    return;
  }
  goToStep(state.stepIndex + 1);
}

/* ------------------------------------------------------------- satchel */

/* Under the counter: the tokens gained in this story, each drawn as its
   stage item on a small parchment disc (the glyph if the drawing fails), a
   star once all three are held, and small notes. Reset clears the tokens. */
let satchelSeen = null; // { book, tokens }: what the satchel last showed

function satchelToken(t, glyph, item) {
  const g = el("span", "token");
  g.title = t;
  if (!item) {
    g.textContent = glyph || "•";
    return g;
  }
  g.classList.add("item");
  const img = el("img");
  img.alt = "";
  img.decoding = "async";
  img.src = new URL(`./stage/art/${item}.svg`, import.meta.url).href;
  img.addEventListener("error", () => {
    g.classList.remove("item");
    g.textContent = glyph || "•";
  }, { once: true });
  g.appendChild(img);
  return g;
}

function syncSatchel() {
  const box = els.satchel;
  if (!box) return;
  box.replaceChildren();
  const glyphs = book().glyphs || {};
  const items = book().items || {};
  const model = state.model;
  const tokens = model ? model.tokens.filter((t) => state.held.has(t)) : [];
  // A token gained since the satchel last showed this story pops in.
  const before = satchelSeen && satchelSeen.book === state.book ? satchelSeen.tokens : null;
  satchelSeen = { book: state.book, tokens: new Set(tokens) };
  if (state.rejoin) {
    box.appendChild(el("span", "note", "Off the story · press ▶ to rejoin"));
  } else if (state.book !== "essay") {
    const bag = el("button", "tokens");
    bag.type = "button";
    bag.title = "Your awards";
    bag.setAttribute("aria-label", (tokens.length ? `Satchel: ${tokens.join(", ")}` : "Satchel: empty") + ". Open your awards.");
    bag.addEventListener("click", openShelf);
    tokens.forEach((t) => {
      const g = satchelToken(t, glyphs[t], items[t]);
      if (before && !before.has(t)) g.classList.add("is-new");
      bag.appendChild(g);
    });
    if (model && requirementMet(model, "all", state.held)) {
      const star = el("span", "token star", "★");
      star.title = "every way this story could go";
      bag.appendChild(star);
    }
    if (!tokens.length) bag.appendChild(el("span", "empty", "satchel"));
    box.appendChild(bag);
    if (state.storyChose) box.appendChild(el("span", "note", "the story chose"));
    if (tokens.length) {
      const reset = el("button", "reset", "Reset");
      reset.type = "button";
      reset.title = "Forget the tokens gained in this story";
      reset.addEventListener("click", () => {
        storage(tokenKey(state.book), null);
        // The story's badges and medal go with its tokens.
        Object.keys(state.awarded).forEach((id) => { if (id.startsWith(state.book + ":")) delete state.awarded[id]; });
        storage("me-awards", JSON.stringify(state.awarded));
        state.held = loadHeld(state.book);
        recomputePath();
        syncSatchel();
        syncChoices();
        refreshSlides();
      });
      box.appendChild(reset);
    }
  }
  box.hidden = !box.childNodes.length;
  document.documentElement.classList.toggle("has-satchel", !box.hidden);
}

/* --------------------------------------------------------- interaction */

function bindInput() {
  els.advance.addEventListener("click", advance);
  if (els.focus) els.focus.addEventListener("click", () => setFocus(!state.focusOn));

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest && event.target.closest("input, textarea, select")) return;
    const onButton = event.target === els.advance;
    const onControl = event.target.closest && event.target.closest("a, button, [role=separator]");
    if (event.key === " " || event.key === "Spacebar") {
      if (onButton || onControl) return; // the control's own handler has it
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
      if (state.focusOn) seekBar(0);
      else goToStep(0);
    } else if (event.key === "g" || event.key === "G") {
      readerSetSplit(0.75, true);
    } else if (event.key === "r" || event.key === "R") {
      readerSetSplit(0.25, true);
    } else if (event.key === "d" || event.key === "D") {
      readerSetSplit(splitDefault(), true);
    } else if (event.key === "f" || event.key === "F") {
      if (score()) setFocus(!state.focusOn);
    }
  });

  document.addEventListener("click", (event) => {
    const a = event.target.closest ? event.target.closest("a[data-goto-local], a[data-goto-stem], a[data-goto-book]") : null;
    if (!a) return;
    event.preventDefault();
    if (a.dataset.gotoBook) {
      const slug = a.dataset.gotoBook;
      const stepRef = a.dataset.gotoStep || "";
      const n = /^\d+$/.test(stepRef) ? Number(stepRef) : null;
      if (slug === state.book) {
        if (n) goToStep(n - 1);
        else if (stepRef) goToStep(indexForStepId(normId(stepRef)));
        else goToStep(0);
      } else {
        switchBook(slug, n ? { stepNumber: n } : stepRef ? { stepId: normId(stepRef) } : {});
      }
    } else if (a.dataset.gotoLocal) goLocal(a.dataset.gotoLocal);
    else goDb(a.dataset.gotoStem, a.dataset.gotoId);
  });

  window.addEventListener("hashchange", () => {
    const n = stepFromHash();
    if (n !== null && n !== state.stepIndex) goToStep(n);
  });

  bindGlobeDrag();
  bindDivider();
}

/* From bindGlobeDrag in js/index-ttdb.js. A press on a side globe or the
   twin jumps the walk to the first step that uses that store (another
   book's globe switches books); a drag on the centre globe turns it, and
   the panel steers with it. The wheel and a two-finger pinch zoom the
   globe; a double tap puts the shot's framing back. */
function bindGlobeDrag() {
  const canvas = els.orbit;
  const pointers = new Map();
  let pinch = null;
  let lastTap = 0;

  const readerZoom = (z) => {
    state.readerZoom = true;
    state.zoomTarget = clamp(z, ZOOM_MIN, ZOOM_MAX);
    state.zoomRate = 90;
  };

  canvas.addEventListener("pointerdown", (event) => {
    const r = canvas.getBoundingClientRect();
    const x = event.clientX - r.left;
    const y = event.clientY - r.top;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2) {
      const [a, b] = Array.from(pointers.values());
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom: state.zoomTarget };
      state.dragging = false;
      return;
    }
    const hit = state.hits.slice().reverse().find((h) => Math.hypot(x - h.x, y - h.y) <= h.r);
    if (hit) {
      pressSlot(hit);
      return;
    }
    const g = geometry();
    if (Math.hypot(x - g.cx, y - g.cy) > g.radius || state.shift || panel.cross) return;
    const now = performance.now();
    if (now - lastTap < 320) {
      // Double tap: back to the shot's framing.
      lastTap = 0;
      state.readerZoom = false;
      state.zoomRate = 300;
      return;
    }
    lastTap = now;
    state.dragging = true;
    state.dragMoved = false;
    state.dragX = event.clientX;
    state.dragY = event.clientY;
    canvas.classList.add("is-dragging");
    try { canvas.setPointerCapture(event.pointerId); } catch (e) { /* no capture */ }
  });

  canvas.addEventListener("pointermove", (event) => {
    if (pointers.has(event.pointerId)) pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pinch && pointers.size === 2) {
      const [a, b] = Array.from(pointers.values());
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.d > 0) readerZoom(pinch.zoom * (d / pinch.d));
      return;
    }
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
    const k = 0.006 / Math.max(1, state.zoom);
    state.rotLon += dx * k;
    // Inverted Y: dragging down tips the globe's near face downward.
    state.rotLat = Math.max(-limit, Math.min(limit, state.rotLat + dy * k));
    state.targetLon = state.rotLon;
    state.targetLat = state.rotLat;
  });

  function end(event) {
    pointers.delete(event.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!state.dragging) return;
    state.dragging = false;
    canvas.classList.remove("is-dragging");
    if (canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
    if (!state.dragMoved) return;
    state.dragMoved = false;
    const id = nearestToFocus();
    noteOffWalk(id);
    selectRecord(id, EASE_COAST);
  }
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  canvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    const scale = event.deltaMode === 1 ? 40 : 1;
    readerZoom(state.zoomTarget * Math.exp(-event.deltaY * scale * 0.0015));
  }, { passive: false });
}

function pressSlot(hit) {
  // A locked book: the shelf says which award opens it.
  if (hit.kind === "book" && hit.locked) { showLock(); return; }
  if (hit.kind === "book") { switchBook(hit.book); return; }
  if (hit.kind === "href") { location.href = hit.href; return; }
  const stem = hit.kind === "twin" ? hit.stem : slots()[hit.slot].stems[0];
  const n = firstStepFor(stem);
  if (n >= 0) {
    if (state.focusOn) seekBar(state.steps[n].start);
    else goToStep(n);
    return;
  }
  // A store the path does not visit this pass: look around it off the walk.
  const store = storeFor(stem);
  if (store && store.ok) goDb(stem, cursorRecord(store));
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

const FIRST_EVENTS = ["pointerdown", "keydown"];

/* The song this step plays. A score may name cues (the blueprint's are the
   other books' songs) and a step its cue (me-step `song:`); the steps after
   it on the path keep that song until another step names one. Otherwise,
   the score's own song. A cue carries what a score does: song, loop_s,
   offset_s, song_bpm. */
function currentCue() {
  const s = score();
  if (!s) return null;
  const cues = s.cues && typeof s.cues === "object" ? s.cues : null;
  if (cues) {
    for (let i = Math.min(state.stepIndex, state.steps.length - 1); i >= 0; i -= 1) {
      const name = state.steps[i].step.song;
      if (name && cues[name]) return cues[name];
    }
  }
  return s;
}

/* A song's address, resolved against its narrative store's own path. */
function songUrl(cue = currentCue()) {
  const b = book();
  if (!cue || !cue.song) return new URL(SONG_PATH, location.href).href;
  return new URL(String(cue.song), new URL(b.dir + b.narrative, location.href)).href;
}

/* The part of the song that loops, in seconds: `loop_s` leaves out the
   silence at the ends of the file. It is the loaded song's, so a song
   fading out keeps its own loop while the next one waits. */
function songLoop(cue = song.cue || currentCue()) {
  const l = cue && Array.isArray(cue.loop_s) ? cue.loop_s.map(Number) : [];
  return { from: l[0] || 0, to: l[1] || Infinity };
}

/* A score can set its pace so that its bars last exactly as long as its
   song's loop (Tootle's does). Such a song ends with the story by itself,
   so it plays its own ending rather than fading out. */
function songFitsStory() {
  const s = score();
  const l = songLoop();
  return Boolean(s) && Number.isFinite(l.to) && Math.abs(l.to - l.from - Number(s.bars) * barSeconds()) < 0.25;
}

function cueSong(rise) {
  song.restart = false;
  song.audio.volume = rise ? 0 : 1;
  song.rise = rise ? 0 : 1;
  try { song.audio.currentTime = songLoop().from; } catch (e) { /* not seekable yet */ }
}

/* Load a song and start it from its loop's top; `rise` fades it in. */
function loadCue(cue, rise) {
  const url = songUrl(cue);
  song.cue = cue;
  song.next = null;
  if (song.src !== url) {
    song.audio.src = url;
    song.src = url;
  }
  cueSong(rise);
  if (song.playing) playSong();
}

/* A new book: its song, straight away. */
function syncSongSource() {
  if (!song.audio) return;
  const cue = currentCue();
  song.next = null;
  if (song.src === songUrl(cue)) { song.cue = cue; return; }
  loadCue(cue, false);
}

/* A new step: when it plays another song, the old one fades out and the
   new one comes in from its loop's top. A step that keeps the song keeps
   it playing. */
function syncCue() {
  if (!song.audio) return;
  const cue = currentCue();
  if (songUrl(cue) === song.src) { song.next = null; song.cue = cue; return; }
  if (!song.playing) { loadCue(cue, false); return; }
  song.restart = false;
  song.next = cue;
}

function playSong() {
  if (!song.audio) {
    song.cue = currentCue();
    song.src = songUrl(song.cue);
    song.audio = new Audio(song.src);
    song.audio.loop = true;
    song.audio.preload = "auto";
    song.audio.addEventListener("timeupdate", () => {
      const l = songLoop();
      if (song.audio.currentTime >= l.to) song.audio.currentTime = l.from;
    });
    cueSong();
  }
  const started = song.audio.play();
  song.playing = true;
  if (started && typeof started.catch === "function") {
    started.catch((e) => {
      // A new source interrupts the old play(); only a refusal means silence.
      if (e && e.name === "AbortError") return;
      song.playing = false;
      syncSoundButton();
    });
  }
  syncSoundButton();
}

/* The song meets the story in two places only: it starts from its top when
   a story starts, and fades out as one ends (a song that fits its story
   ends by itself). In between it just loops, unless a step names another
   song (the blueprint's cues, syncCue). */
function restartSong() {
  if (!song.audio || song.audio.currentTime < songLoop().from + 1) return;
  if (song.playing) song.restart = true; // tickSong fades, then cues
  else cueSong();
}

function tickSong(dt) {
  const a = song.audio;
  if (!a) return;
  if (song.next || song.restart) {
    const v = a.volume - dt / SONG_CUT_MS;
    if (v > 0.02 && song.playing) a.volume = v;
    else if (song.next) loadCue(song.next, true);
    else cueSong();
    return;
  }
  const entry = currentEntry();
  const ending = state.focusOn && entry && state.stepIndex === state.steps.length - 1 && !songFitsStory();
  let volume = ending ? clamp((entry.end - state.bar) * barSeconds() / SONG_FADE_S, 0, 1) : 1;
  if (song.rise < 1) {
    song.rise = Math.min(1, song.rise + dt / SONG_CUT_MS);
    volume = Math.min(volume, song.rise);
  }
  if (a.volume !== volume) a.volume = volume;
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
   record says plays>), so the embed stays quiet and hides its switches. It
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

/* ------------------------------------------------------------ dev overlay */

function devOverlay(fits) {
  const box = el("aside", "dev-overlay");
  box.setAttribute("aria-label", "Validator");
  box.appendChild(el("h2", "", "scoreFit"));
  fits.forEach(({ slug, fit }) => {
    const line = el("p", fit.ok ? "ok" : "bad", `${fit.ok ? "✓" : "✗"} ${slug}: ${fit.paths.length} paths · ${[...new Set(fit.paths.map((p) => p.bars))].join("/")} bars`);
    box.appendChild(line);
    fit.problems.forEach((p) => box.appendChild(el("p", "bad small", p)));
  });
  state.stores.forEach((s) => {
    if (s.ok && s.structure.length) box.appendChild(el("p", "bad small", `${s.stem}: ${s.structure.join(", ")}`));
    if (!s.ok) box.appendChild(el("p", "bad small", `${s.stem}: ${s.error}`));
  });
  const close = el("button", "", "×");
  close.type = "button";
  close.addEventListener("click", () => box.remove());
  box.prepend(close);
  document.body.appendChild(box);
}

/* ===================================================== cards and awards */

/* ADDENDUM 2. Carded records stand on the centre globe as SVG cards, on a
   DOM layer over the canvas, as on the home page. A card is a silhouette
   until the reader has met its record, then turns over once. Awards are
   recorded the moment they are earned and presented at the next step
   boundary, with what they unlocked. */

const CARD_FLIP_MS = 420;

function storeHasCards(stem) {
  const store = storeFor(stem);
  return Boolean(store && store.ok && store.records.some((r) => r.card));
}

function bookSlugOfStem(stem) {
  const b = bookOfStem(stem);
  return b ? b.slug : state.book;
}

function metKey(slug) { return "me-met:" + slug; }

function metSet(slug) { return new Set(readJson(metKey(slug), [])); }

function isMet(stem, id) { return metSet(bookSlugOfStem(stem)).has(`${stem}:${id}`); }

/* The record's slide is on screen: its card is met. */
function markMet(stem, rec) {
  const slug = bookSlugOfStem(stem);
  const met = metSet(slug);
  const key = `${stem}:${rec.id}`;
  if (met.has(key)) return;
  met.add(key);
  storage(metKey(slug), JSON.stringify([...met]));
  state.newCards.push({ slug, title: rec.title });
}

/* Every card in a book's stores, for the shelf's count. */
function cardsOfBook(slug) {
  const out = [];
  const b = BOOKS[slug];
  if (!b) return out;
  Object.keys(b.stores).forEach((stem) => {
    const store = storeFor(stem);
    if (store && store.ok) store.records.forEach((r) => { if (r.card) out.push(`${stem}:${r.id}`); });
  });
  return out;
}

function cardNode(entry) {
  const key = `${entry.stem}:${entry.rec.id}`;
  let node = els.cardLayer.querySelector(`[data-key="${CSS.escape(key)}"]`);
  if (!node) {
    node = el("button", "card-node");
    node.type = "button";
    node.dataset.key = key;
    node.addEventListener("click", () => {
      if (entry.stem !== state.activeStem || state.dragMoved) return;
      goLocal(entry.rec.id);
    });
    els.cardLayer.appendChild(node);
  }
  return node;
}

function paintCard(node, entry, met) {
  const store = entry.store;
  const carded = store.records.filter((r) => r.card);
  const accent = BOOK_ACCENT[bookSlugOfStem(entry.stem)] || BOOK_ACCENT.essay;
  node.innerHTML = cardSvg({
    title: entry.rec.title,
    lat: entry.rec.lat,
    lon: entry.rec.lon,
    glyph: entry.rec.card.glyph,
    tag: entry.rec.card.tag || entry.rec.card.kind,
    accent,
    locked: !met,
    pips: carded.length,
    index: carded.indexOf(entry.rec),
  });
  node.dataset.met = met ? "1" : "0";
  node.setAttribute("aria-label", met ? `${entry.rec.title}, ${entry.rec.card.kind || "card"} card` : "A card not yet met");
}

/* Each frame: put the centre globe's cards on their records. A card grows
   as it turns toward the reader and fades round the back. */
function placeCards() {
  const layer = els.cardLayer;
  if (!layer) return;
  const seen = new Set();
  const base = baseGeometry().radius;
  const width = clamp(base * 0.2, 30, 64);
  const zoomBoost = inDetail() ? 1.35 : 1;
  state.cardFrame.forEach((entry) => {
    const node = cardNode(entry);
    seen.add(node.dataset.key);
    const met = isMet(entry.stem, entry.rec.id);
    if (node.dataset.met !== (met ? "1" : "0")) {
      const flip = node.dataset.met === "0" && met && !reduceMotion();
      paintCard(node, entry, met);
      if (flip) {
        node.classList.remove("is-flipping");
        void node.offsetWidth;
        node.classList.add("is-flipping");
        setTimeout(() => node.classList.remove("is-flipping"), CARD_FLIP_MS + 40);
      }
    }
    const scale = (0.55 + 0.7 * entry.f) * zoomBoost;
    const alpha = clamp((entry.z + 0.15) / 0.4, 0, 1);
    node.style.width = `${width.toFixed(1)}px`;
    node.style.transform = `translate(${entry.x.toFixed(1)}px, ${entry.y.toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
    node.style.opacity = alpha.toFixed(3);
    node.style.zIndex = String(Math.round(100 + entry.z * 80));
    node.hidden = alpha < 0.02;
    node.classList.toggle("is-selected", entry.rec.id === state.selectedId && entry.stem === state.activeStem);
    node.tabIndex = alpha > 0.5 ? 0 : -1;
    node.style.pointerEvents = alpha > 0.5 && !state.dragging ? "auto" : "none";
  });
  layer.querySelectorAll(".card-node").forEach((node) => {
    if (!seen.has(node.dataset.key)) node.hidden = true;
  });
}

/* -------------------------------------------------------------- awards */

function awardById(id) { return state.awards.find((a) => a.id === id) || null; }

function tokensOf(slug) {
  if (slug === state.book) return new Set([...state.held].filter((t) => !PSEUDO_TOKENS.includes(t)));
  return new Set(readJson(tokenKey(slug), []).map(String));
}

function awardCtx() {
  return {
    models: state.models,
    tokens: tokensOf,
    recorded: new Set(Object.keys(state.awarded)),
    epilogues: readJson("me-epilogues", []),
  };
}

/* Record every award that now holds. Returns the ones new this time. */
function recordAwards() {
  const ids = earnedIds(state.awards, awardCtx());
  const fresh = [];
  const now = Math.floor(Date.now() / 1000);
  ids.forEach((id) => {
    if (state.awarded[id]) return;
    state.awarded[id] = now;
    const a = awardById(id);
    if (a) fresh.push(a);
  });
  if (fresh.length) storage("me-awards", JSON.stringify(state.awarded));
  return fresh;
}

function grantEvent(id) {
  if (state.awarded[id]) return;
  state.awarded[id] = Math.floor(Date.now() / 1000);
  storage("me-awards", JSON.stringify(state.awarded));
  const a = awardById(id);
  if (a) queueAwards([a], []);
}

/* Awards earned before this addendum (tokens, epilogues) are recorded
   quietly at boot. */
function backfillAwards() {
  state.awarded = readJson("me-awards", {}) || {};
  recordAwards();
}

/* Where on screen a record sits now, for the token's flight. */
function recordScreenPoint(stem, id) {
  const store = storeFor(stem);
  const rect = els.orbit.getBoundingClientRect();
  if (!store || !store.ok || !store.byId.has(id) || stem !== state.activeStem) {
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  const g = geometry();
  const [lat, lon] = displayCoords(store, id);
  const p = projectPoint(lat, lon);
  return { x: rect.left + g.cx + p[0] * g.radius, y: rect.top + g.cy - p[1] * g.radius };
}

/* Hold awards for the next step boundary, with the unlock rows worked out
   now, while the before-and-after is known. */
function queueAwards(awards, rows) {
  if (!awards.length) return;
  const step = currentStep();
  const from = recordScreenPoint(state.activeStem, state.selectedId);
  if (EMBEDDED) return; // inside the home card: recorded, never presented
  state.awardQueue.push({ awards, rows, book: state.book, fromStepId: step ? step.id : null, from });
}

/* After each step change: present what the step before earned. */
function presentQueuedAwards() {
  if (!state.awardQueue.length || state.splash) return;
  const step = currentStep();
  const ready = state.awardQueue.filter((q) => !step || q.fromStepId !== step.id || q.book !== state.book);
  if (!ready.length) return;
  state.awardQueue = state.awardQueue.filter((q) => !ready.includes(q));
  const merged = {
    awards: ready.flatMap((q) => q.awards),
    rows: ready.flatMap((q) => q.rows),
    from: ready[0].from,
    replay: false,
  };
  showSplash(merged);
}

/* The order awards are shown in: smallest first, the grand award last. */
const TIER_ORDER = { badge: 0, medal: 1, grand: 2 };

function badgeFor(a, locked) {
  return badgeSvg({ tier: a.tier, glyphs: a.glyphs, accent: a.accent, title: a.title, locked });
}

function kickerFor(a) {
  if (a.tier === "badge" && a.ending) return `Ending reached · “${a.ending}”`;
  if (a.tier === "medal" && a.book !== "essay") return `Every ending of ${BOOKS[a.book].title}`;
  if (a.id === EVENT_AWARDS.onceAround) return `${BOOKS.essay.title}, walked once around`;
  if (a.id === EVENT_AWARDS.heardThrough) return "The whole story, start to finish";
  if (a.id === EVENT_AWARDS.acrossTheMap) return "From a story into the essay";
  if (a.tier === "grand") return "Four stories, every way each one could go";
  return "";
}

function splashBarSeconds() {
  return state.focusOn && score() ? barSeconds() : 0.9;
}

/* The splash: dim, fly the token in, swell it into the badge, draw the
   rim, write the title, then list what opened. In Focus mode the bars are
   the story's bars and the splash closes itself when the step ends. */
function showSplash(data) {
  const dlg = els.award;
  if (!dlg || typeof dlg.showModal !== "function") return;
  const awards = data.awards.slice().sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier]);
  const bar = splashBarSeconds();
  dlg.replaceChildren();
  dlg.style.setProperty("--bar", `${bar.toFixed(3)}s`);
  dlg.classList.toggle("is-replay", Boolean(data.replay));
  const stage = el("div", "award-stage");
  const titleId = "award-title";
  dlg.setAttribute("aria-labelledby", titleId);

  awards.forEach((a, i) => {
    if (i > 0) stage.appendChild(el("p", "award-and", "…and"));
    const item = el("div", `award-item tier-${a.tier}`);
    item.style.setProperty("--delay", String(i * 2));
    const art = el("div", "award-art");
    art.innerHTML = badgeFor(a, false);
    item.appendChild(art);
    const kicker = kickerFor(a);
    if (kicker) item.appendChild(el("p", "award-kicker", kicker));
    const h = el("h2", "award-title", a.title);
    if (i === awards.length - 1) h.id = titleId;
    item.appendChild(h);
    stage.appendChild(item);
  });

  const unlocked = el("section", "award-unlocked");
  unlocked.style.setProperty("--delay", String((awards.length - 1) * 2));
  const announce = [`Award${awards.length > 1 ? "s" : ""}: ${awards.map((a) => a.title).join(", ")}.`];
  if (!data.replay) {
    unlocked.appendChild(el("h3", "", "Unlocked"));
    const cards = state.newCards.splice(0);
    const rows = data.rows.slice();
    if (cards.length) rows.push({ kind: "cards", text: `New card${cards.length > 1 ? "s" : ""} met: ${cards.map((c) => c.title).join(", ")}` });
    if (rows.length) {
      const list = el("ul", "unlock-list");
      rows.forEach((row) => {
        const li = el("li", `unlock is-${row.kind}`);
        li.appendChild(el("span", "unlock-icon", { choice: "⑂", epilogue: "★", variants: "✎", cards: "▯", book: "❖" }[row.kind] || "•"));
        li.appendChild(el("span", "unlock-text", row.text));
        if (row.stepId && row.kind !== "cards") {
          const go = el("button", "pill", row.kind === "epilogue" || row.kind === "variants" ? "Read it" : row.kind === "book" ? "Open it" : "Go there");
          go.type = "button";
          go.addEventListener("click", () => { closeSplash(); goToAwardStep(row.book || data.book || state.book, row.stepId); });
          li.appendChild(go);
        }
        list.appendChild(li);
      });
      unlocked.appendChild(list);
      announce.push(`Unlocked: ${rows.map((r) => r.text).join("; ")}.`);
    } else {
      unlocked.appendChild(el("p", "unlock-none", "Nothing new opens this time."));
      announce.push("Nothing new opens this time.");
    }
    const last = awards[awards.length - 1];
    const ids = new Set(Object.keys(state.awarded));
    const progress = progressFor(last, state.awards, ids, awardCtx());
    const next = nextLocked(last, state.awards, ids);
    if (progress || next) {
      const row = el("div", "award-next");
      if (next) {
        const mini = el("span", "award-mini");
        mini.innerHTML = badgeFor(next, true);
        row.appendChild(mini);
      }
      const words = el("p", "");
      if (progress) words.appendChild(el("strong", "", progress));
      const where = next && next.book !== last.book && BOOKS[next.book] ? `${BOOKS[next.book].title}: ` : "";
      if (next) words.appendChild(el("span", "", `${progress ? " · " : ""}Next: ${where}${next.hint}`));
      row.appendChild(words);
      unlocked.appendChild(row);
    }
  } else if (data.endingId) {
    const go = el("button", "pill", "Go to the ending");
    go.type = "button";
    go.addEventListener("click", () => { closeSplash(); goToAwardStep(data.book, data.endingId); });
    unlocked.appendChild(go);
  }
  stage.appendChild(unlocked);

  const actions = el("div", "award-actions");
  const go = el("button", "big", "Continue");
  go.type = "button";
  go.addEventListener("click", closeSplash);
  const shelfBtn = el("button", "pill", "See your awards");
  shelfBtn.type = "button";
  shelfBtn.addEventListener("click", () => { closeSplash(); openShelf(); });
  actions.append(go, shelfBtn);
  stage.appendChild(actions);
  dlg.appendChild(stage);

  const entry = currentEntry();
  state.splash = { closeAtBar: state.focusOn && entry ? entry.end - 0.05 : null };
  dlg.showModal();
  go.focus();
  if (els.status) els.status.textContent = announce.join(" ");
  if (!data.replay) flyToken(awards[0], data.from, bar);
  chime(awards[awards.length - 1].tier);
}

/* The first award's glyph lifts off its record and flies to the badge. */
function flyToken(a, from, bar) {
  if (reduceMotion() || !from || !a) return;
  const target = els.award.querySelector(".award-art");
  if (!target) return;
  const to = target.getBoundingClientRect();
  const flyer = el("span", "award-flyer", a.glyphs[0] + "\uFE0E");
  flyer.style.color = a.tier === "badge" ? a.accent : "#ffe9a8";
  els.award.appendChild(flyer);
  const dx = to.left + to.width / 2 - from.x;
  const dy = to.top + to.height / 2 - from.y;
  flyer.style.left = `${from.x}px`;
  flyer.style.top = `${from.y}px`;
  const beat = (bar * 1000) / 4;
  flyer.animate([
    { transform: "translate(-50%, -50%) scale(0.6)", opacity: 0 },
    { transform: "translate(-50%, -50%) scale(1)", opacity: 1, offset: 0.25 },
    { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(2.2)`, opacity: 1, offset: 0.85 },
    { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(2.6)`, opacity: 0 },
  ], { duration: beat * 4, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }).onfinish = () => flyer.remove();
}

/* A small bell under the song, only while the music plays. */
function chime(tier) {
  if (!song.playing || reduceMotion()) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    if (!state.chimeCtx) state.chimeCtx = new AC();
    const c = state.chimeCtx;
    const t = c.currentTime + 0.02;
    const notes = tier === "grand" ? [784, 988, 1175, 1568] : tier === "medal" ? [784, 988, 1319] : [988, 1319];
    notes.forEach((f, i) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.05, t + i * 0.09 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 1.1);
      o.connect(g).connect(c.destination);
      o.start(t + i * 0.09);
      o.stop(t + i * 0.09 + 1.2);
    });
  } catch (e) { /* no audio: the splash is silent */ }
}

function closeSplash() {
  if (!state.splash) return;
  state.splash = null;
  if (els.award.open) els.award.close();
  if (els.advance && !els.advance.hidden) els.advance.focus();
  // Another award may have queued meanwhile.
  setTimeout(presentQueuedAwards, 50);
}

function goToAwardStep(slug, stepId) {
  if (!stepId) return;
  if (slug && slug !== state.book) { switchBook(slug, { stepId }); return; }
  goToStep(indexForStepId(stepId));
}

/* --------------------------------------------------------------- shelf */

function openShelf() {
  const dlg = els.shelf;
  if (!dlg || typeof dlg.showModal !== "function") return;
  dlg.replaceChildren();
  const box = el("div", "shelf-box");
  const head = el("div", "shelf-head");
  head.appendChild(el("h2", "", "Your awards"));
  // A locked book's awards stay off the shelf, and out of its count.
  const shown = state.awards.filter((a) => !BOOKS[a.book] || isOpen(a.book));
  const earned = shown.filter((a) => state.awarded[a.id]).length;
  head.appendChild(el("p", "shelf-count", `${earned} of ${shown.length}`));
  const x = el("button", "shelf-close", "×");
  x.type = "button";
  x.setAttribute("aria-label", "Close");
  x.addEventListener("click", () => dlg.close());
  head.appendChild(x);
  box.appendChild(head);

  const rows = [...STORY_SLUGS, ...BONUS_SLUGS.filter(isOpen), "essay", "site"];
  rows.forEach((slug) => {
    const list = state.awards.filter((a) => a.book === slug);
    if (!list.length) return;
    const row = el("section", "shelf-row");
    const label = el("div", "shelf-label");
    label.appendChild(el("h3", "", slug === "site" ? "Across every story" : BOOKS[slug].title));
    if (BOOKS[slug]) {
      const all = cardsOfBook(slug);
      if (all.length) {
        const met = metSet(slug);
        label.appendChild(el("p", "shelf-cards", `Cards ${all.filter((k) => met.has(k)).length} / ${all.length}`));
      }
    }
    // An award that opens a book still locked says so, without its name.
    BONUS_SLUGS.filter((b) => !isOpen(b) && list.some((a) => a.id === BOOKS[b].locked)).forEach((b) => {
      const key = list.find((a) => a.id === BOOKS[b].locked);
      label.appendChild(el("p", "shelf-cards shelf-opens", `A fifth story opens with “${key.title}”`));
    });
    row.appendChild(label);
    const items = el("div", "shelf-items");
    list.forEach((a) => {
      const when = state.awarded[a.id];
      const item = el("button", `shelf-item tier-${a.tier}${when ? "" : " is-locked"}`);
      item.type = "button";
      const art = el("span", "shelf-art");
      art.innerHTML = badgeFor(a, !when);
      item.appendChild(art);
      item.appendChild(el("span", "shelf-name", when ? a.title : "Locked"));
      item.appendChild(el("span", "shelf-sub", when ? new Date(when * 1000).toLocaleDateString() : a.hint));
      item.setAttribute("aria-label", when ? `${a.title}, earned ${new Date(when * 1000).toLocaleDateString()}` : `Locked: ${a.hint}`);
      if (when) {
        item.addEventListener("click", () => {
          dlg.close();
          showSplash({ awards: [a], rows: [], replay: true, book: a.book, endingId: a.endingId });
        });
      } else {
        item.disabled = true;
      }
      items.appendChild(item);
    });
    row.appendChild(items);
    box.appendChild(row);
  });
  const foot = el("div", "shelf-foot");
  const reset = el("button", "reset", "Reset the site-wide awards");
  reset.type = "button";
  reset.addEventListener("click", () => {
    if (!window.confirm("Forget Once Around, Heard Through and Across the Map?")) return;
    Object.values(EVENT_AWARDS).forEach((id) => { delete state.awarded[id]; });
    storage("me-awards", JSON.stringify(state.awarded));
    openShelf();
  });
  foot.appendChild(reset);
  box.appendChild(foot);
  dlg.appendChild(box);
  if (!dlg.open) dlg.showModal();
  x.focus();
}

/* The shelf, at the line that says which award opens a locked book. */
function showLock() {
  openShelf();
  const line = els.shelf && els.shelf.querySelector(".shelf-opens");
  if (line) line.closest(".shelf-row").scrollIntoView({ block: "center" });
}

/* Heard Through: one Focus-mode listen from bar 0 to the last bar, with no
   seek. A seek or a book change starts it over. */
function trackListen(bar) {
  const s = score();
  if (!s) return;
  const total = Number(s.bars) || 0;
  const L = state.listen;
  if (!L || L.book !== state.book) {
    state.listen = bar < 0.5 ? { book: state.book, last: bar } : null;
    return;
  }
  if (bar < L.last - 0.25 || bar > L.last + 2) { state.listen = bar < 0.5 ? { book: state.book, last: bar } : null; return; }
  L.last = bar;
  if (total && bar >= total - 0.3) {
    state.listen = null;
    grantEvent(EVENT_AWARDS.heardThrough);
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
  const pw = Math.round(state.width * dpr);
  const ph = Math.round(state.height * dpr);
  if (els.orbit.width !== pw) els.orbit.width = pw;
  if (els.orbit.height !== ph) els.orbit.height = ph;
  els.orbit.style.width = state.width + "px";
  els.orbit.style.height = state.height + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function stepFromHash() {
  const m = location.hash.match(/^#step-([\w-]+)$/);
  if (!m) return null;
  if (/^\d+$/.test(m[1])) {
    const n = Number(m[1]) - 1;
    return n >= 0 && n < state.steps.length ? n : null;
  }
  const id = normId(m[1]);
  if (!state.model || !state.model.steps.has(id)) return null;
  return indexForStepId(id);
}

/* Every store of every book at boot, cached; a switch never waits on the
   network, and cross-book db: echo edges always resolve. A store that
   fails is kept as a hollow, `missing` globe. */
async function loadAll() {
  const entries = await Promise.all(Object.entries(STORE_PATHS).map(async ([stem, path]) => {
    try {
      const response = await fetch(path, { cache: "no-cache" });
      if (!response.ok) throw new Error(response.status + " " + response.statusText);
      return parseTtdb(await response.text(), stem);
    } catch (error) {
      return missingStore(stem, error.message);
    }
  }));
  entries.forEach((store) => {
    state.stores.set(store.stem, store);
    if (store.ok) state.dbIds.set(store.dbId, store.stem);
    if (store.ok && store.structure.length) console.warn(`${store.stem}: TTDB-RFC-0001 structure: ${store.structure.join(", ")}`);
  });
  Object.keys(BOOKS).forEach((slug) => {
    const model = buildBook(slug, state.stores);
    if (model) state.models.set(slug, model);
  });
}

/* The title at top right is a picker: the essay and every story that
   loaded. Choosing one switches books the same way a side globe does. */
function fillBookPicker() {
  const picker = els.title;
  if (!picker) return;
  picker.replaceChildren();
  ["essay", ...STORY_SLUGS, ...BONUS_SLUGS].filter((slug) => state.models.has(slug) && isOpen(slug)).forEach((slug) => {
    const option = document.createElement("option");
    option.value = slug;
    option.textContent = BOOKS[slug].title;
    picker.appendChild(option);
  });
  if (state.book) picker.value = state.book;
  if (picker.dataset.bound) return;
  picker.dataset.bound = "1";
  picker.addEventListener("change", () => {
    const slug = picker.value;
    if (slug === state.book) return;
    switchBook(slug);
    picker.blur();
  });
}

function bindAwards() {
  if (els.awardsButton) els.awardsButton.addEventListener("click", openShelf);
  if (els.award) {
    // Esc, or a press on the dim backdrop, closes the splash.
    els.award.addEventListener("cancel", (e) => { e.preventDefault(); closeSplash(); });
    els.award.addEventListener("click", (e) => { if (e.target === els.award) closeSplash(); });
  }
  if (els.shelf) els.shelf.addEventListener("click", (e) => { if (e.target === els.shelf) els.shelf.close(); });
}

async function boot() {
  bindMusic();
  resize();
  if (window.ResizeObserver) new ResizeObserver(() => { state.needResize = true; }).observe(els.orbit.parentElement);
  window.addEventListener("resize", () => { state.needResize = true; });
  reduceMotionQuery.addEventListener && reduceMotionQuery.addEventListener("change", () => setSplit(state.split));

  panel.track = el("div", "record-track");
  els.record.replaceChildren(panel.track);
  setSplit(savedSplit() + 1e-3);
  setSplit(savedSplit());

  await loadAll();
  const fits = [];
  state.models.forEach((model, slug) => {
    const fit = scoreFit(model, state.stores);
    fits.push({ slug, fit });
    if (!fit.ok) console.warn(`scoreFit ${slug}:`, fit.problems);
  });
  if (DEV) devOverlay(fits);

  const asked = params.get("story");
  let slug = asked && state.models.has(asked) ? asked : "essay";
  if (!state.models.has(slug)) {
    const narrative = storeFor(BOOKS.essay.narrativeStem);
    els.record.replaceChildren(el("p", "muted", `The walk did not load: ${narrative && narrative.error ? narrative.error : "no steps"}.`));
    syncButton();
    return;
  }
  state.awards = buildAwards(state.models);
  backfillAwards();
  // A link to a locked book lands on the essay's first step, and the shelf
  // says what opens it.
  const refused = !isOpen(slug);
  if (refused) slug = "essay";
  // After the awards: a locked book is listed once its award is held.
  fillBookPicker();
  bindAwards();
  setBook(slug);
  state.activeStem = currentStep().stem;
  bindInput();
  goToStep(refused ? 0 : stepFromHash() ?? 0, { instant: true });
  requestAnimationFrame(frame);
  if (refused) showLock();
}

// For the acceptance checks and anyone curious in the console.
window.modelExistence = {
  state, panel, song, BOOKS, validate, proofChain, soundness, missingWitnesses, cantor, storeFor, goToStep,
  switchBook, setFocus, seekBar, pick, scoreFit: (slug) => scoreFit(state.models.get(slug), state.stores),
  setSplit: (v) => readerSetSplit(v, false), geometry, frameRecords,
  openShelf, closeSplash, grantEvent, awards: () => state.awards, awarded: () => state.awarded,
};

boot();
