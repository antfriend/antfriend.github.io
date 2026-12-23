/* Tootle Go — a tabletop collecting game for young readers.

   The room is a globe and the child stands at its centre: pointing the
   phone (or dragging) is looking out at that globe from inside. Belief
   sparks float around the room. Hold one in the ring and tap on the beat
   to help Tootle believe it. Each caught belief becomes a TTDB record whose
   coordinate is where it was found: lat is height from eye level, lon the
   compass heading. At bedtime Tootle dreams, and the dream tidies up.

   Hard rules (loop_stories_ADDENDUM_1.md, C.2): no location, no camera, no
   microphone, motion sensors only after a tap, no network past this page's
   own files, no other players, no scares. Everything lives in localStorage.

   Parsing, projection and sphere drawing come from ttdb_core.js, shared
   with the essay app. */

import {
  rad, deg, clamp, lerp, parseTtdb, projectPoint, orientationFor, unitVector, angleBetween,
  midpoint, drawGraticule, drawSphere, pickDeterministicNodeColor,
} from "../../../ttdb_core.js";

/* ------------------------------------------------------------ constants */

const SONG = "../../../../sounds/chip.MP3"; // this site's own file, Tootle's song
const BPM = 150.057;           // measured across the whole song: it never drifts
const OFFSET = 0.8;            // first downbeat, s (the first note is a sixteenth later)
const BEATS_PER_BAR = 4;
const BARS = 99;               // the loop: whole bars from the first downbeat, past the last note
const BEAT = 60 / BPM;         // 0.400 s
const BAR = BEAT * BEATS_PER_BAR;
const LOOP_START = OFFSET;
const LOOP_END = OFFSET + BARS * BAR; // 159.14 s: the tail rings out, then the beat runs on through the seam
const SURE_MS = 80;
const KIND_OF_MS = 160;
const RING_DEG = 8;            // the focus ring's angular radius
const FOV_DEG = 60;            // vertical field of view
const DRIFT_DEG = 6;           // how far a spark wanders from home
const CONF_CAP = 250;
const CONF_FLOOR = 60;
const MAX_SPARKS = 9;
const MIN_SPARKS = 5;
const KEY = "tootle-go:mind";
const SETTINGS_KEY = "tootle-go:settings";

const NAMES = ["Glim", "Wisp", "Pocket", "Hum", "Twinkle", "Ember", "Moss", "Button", "Pebble", "Sprout", "Nimbus", "Dewdrop",
  "Wobble", "Biscuit", "Lumen", "Fizz", "Marble", "Comet", "Puddle", "Tuft", "Nib", "Bramble", "Echo", "Flicker"];

const THEME_COLOR = { home: "#ffb36b", outside: "#7cd7ff", friends: "#ff9db0", wonder: "#c6a8ff", pair: "#9ff0c8", custom: "#fff0a0" };

const LINES = {
  firstCatch: [["pip", "You caught one! Tootle believes it now."]],
  firstLantern: [["bolt", "Two beliefs that can't both be right... that makes a lantern."], ["pip", "Lanterns can't be caught. Give it a name!"]],
  storm: [["pip", "A storm! Follow the lantern light home."], ["bolt", "Don't worry. Storms always pass."]],
  bedtime: [["bolt", "Time to dream, Tootle."], ["pip", "Night night!"]],
  charged: [["bolt", "Tootle is all charged up!"]],
};

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const reduceMotion = () => reduceMotionQuery.matches;

const $ = (id) => document.getElementById(id);
const els = {
  room: $("room"), mind: $("mind"), belief: $("belief"), tootle: $("tootle"), cast: $("cast"), toast: $("toast"),
  divider: $("divider"), look: $("lookAround"), tiltNote: $("tiltNote"), nameLantern: $("nameLantern"),
  customBelief: $("customBelief"), goodnight: $("goodnight"),
};
const rctx = els.room.getContext("2d");
const mctx = els.mind.getContext("2d");

/* -------------------------------------------------------------- storage */

function load(key, fallback) {
  try { const v = JSON.parse(window.localStorage.getItem(key) || "null"); return v === null ? fallback : v; } catch (e) { return fallback; }
}
function save(key, value) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode: nothing persists */ }
}

function randomId() {
  const a = new Uint32Array(2);
  crypto.getRandomValues(a);
  return a[0].toString(36) + a[1].toString(36).slice(0, 4);
}

function freshMind() {
  return {
    version: 1,
    dbId: "tootle-go-" + randomId(),
    created: unixNow(),
    beliefs: [],      // { id, deck, text, theme, custom, lat, lon, conf, rev, sal, touched, seenDay, firstDay }
    lanterns: [],     // { pair: [deckA, deckB], lat, lon, day, name }
    post: null,       // { lat, lon }
    chargedDay: "",
    days: [],         // play days, oldest first
    lastDreamDay: "",
    favour: null,     // { dreamDay, ids }: the next day these spawn twice as often
    lastStormDay: "",
    custom: [],       // { text, day }
    friend: null,     // { dbId, beliefs: [{ lat, lon, text, conf, custom }] }
    said: {},         // which of Pip and Bolt's lines have been said
  };
}

const settings = Object.assign({ timerMin: 20, volume: 0.7, allowCustom: false, assist: false }, load(SETTINGS_KEY, {}));
let mind = Object.assign(freshMind(), load(KEY, {}));

function saveMind() { save(KEY, mind); }
function saveSettings() { save(SETTINGS_KEY, settings); }

/* ----------------------------------------------------------------- days */

function unixNow() { return Math.floor(Date.now() / 1000); }

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

// mulberry32: a small seeded generator, so a day's room is stable.
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Where a belief floats today: seeded from the date and the belief, kept
   between lat -20 and +45 so nobody needs to look straight up. */
function homeFor(key, day) {
  const r = seeded(hashString(day + "|" + key));
  return { lat: lerp(-20, 45, r()), lon: r() * 360, phase: r() * Math.PI * 2, phase2: r() * Math.PI * 2 };
}

/* ---------------------------------------------------------------- deck */

let deck = [];           // { key, id, text, theme, pair }
let deckByKey = new Map();

async function loadDeck() {
  // This page's own static file; nothing else is fetched but the song.
  const res = await fetch("beliefs_ttdb.md");
  const store = parseTtdb(await res.text(), "deck");
  deck = store.records.map((r) => ({
    key: r.id,
    id: r.id,
    text: r.title,
    theme: r.tags[0] || "home",
    pair: (r.edges.find((e) => e.type === "contradicts" && e.kind === "local") || {}).target || null,
  }));
  deckByKey = new Map(deck.map((d) => [d.key, d]));
}

/* Today's pool: the deck, and custom beliefs from earlier days when
   grown-ups allow them. Yesterday's dream favours its top three. */
function pool() {
  const day = today();
  const out = deck.map((d) => ({ key: d.key, text: d.text, theme: d.theme, weight: 1 }));
  if (settings.allowCustom) {
    mind.custom.forEach((c, i) => {
      if (c.day < day) out.push({ key: "custom:" + i, text: c.text, theme: "custom", weight: 1, custom: true });
    });
  }
  if (mind.favour && mind.favour.dreamDay < day) {
    out.forEach((p) => { if (mind.favour.ids.includes(p.key)) p.weight = 2; });
  }
  return out;
}

function poolEntry(key) {
  if (deckByKey.has(key)) { const d = deckByKey.get(key); return { key, text: d.text, theme: d.theme }; }
  const m = String(key).match(/^custom:(\d+)$/);
  if (m && mind.custom[Number(m[1])]) return { key, text: mind.custom[Number(m[1])].text, theme: "custom", custom: true };
  return null;
}

/* ---------------------------------------------------------------- audio */

/* The song plays through an AudioContext, so its clock is the audio clock:
   tap timing is judged against what the child hears, not
   performance.now(). Until the song has decoded, the same clock keeps the
   beat silently. */
const audio = { ctx: null, gain: null, buffer: null, source: null, start: 0 };

function startAudio() {
  if (audio.ctx) { audio.ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  audio.ctx = new AC();
  audio.gain = audio.ctx.createGain();
  audio.gain.gain.value = settings.volume;
  audio.gain.connect(audio.ctx.destination);
  audio.start = audio.ctx.currentTime;
  fetch(SONG)
    .then((r) => r.arrayBuffer())
    .then((b) => new Promise((ok, no) => audio.ctx.decodeAudioData(b, ok, no)))
    .then((buffer) => {
      audio.buffer = buffer;
      playFrom(songPos());
    })
    .catch(() => { /* no song: the silent clock keeps the beat */ });
}

function playFrom(pos) {
  if (!audio.ctx) return;
  if (audio.source) { try { audio.source.stop(); } catch (e) { /* stopped */ } audio.source.disconnect(); }
  const p = loopPos(pos);
  audio.start = audio.ctx.currentTime - p;
  if (!audio.buffer) return;
  const src = audio.ctx.createBufferSource();
  src.buffer = audio.buffer;
  src.loop = true;
  src.loopStart = LOOP_START;
  src.loopEnd = LOOP_END;
  src.connect(audio.gain);
  src.start(0, p);
  audio.source = src;
}

/* Where t seconds of playing from the top have got to in the song: the
   first pass runs from the top (its lead-in is under a bar), and after
   that the song loops on whole bars, so the beat never skips. A moment
   just before the top maps to just before the loop's end, on the same
   beat. */
function loopPos(t) {
  if (t >= LOOP_END) return LOOP_START + ((t - LOOP_START) % (LOOP_END - LOOP_START));
  return t < 0 ? LOOP_END + t : t;
}

/* Song position in seconds, on the audio clock. */
function songPos(ctxTime) {
  if (!audio.ctx) return 0;
  return loopPos((ctxTime === undefined ? audio.ctx.currentTime : ctxTime) - audio.start);
}

function seekBar(bar) { playFrom(OFFSET + bar * BAR); }

/* A tap's time on the audio clock. getOutputTimestamp pairs the sample
   being heard with performance.now(), so a tap's event timestamp maps to
   the moment of the song the child heard as they tapped. */
function tapContextTime(eventTime) {
  const c = audio.ctx;
  if (!c) return 0;
  if (c.getOutputTimestamp) {
    const ts = c.getOutputTimestamp();
    if (ts && ts.performanceTime) return ts.contextTime + (eventTime - ts.performanceTime) / 1000;
  }
  return c.currentTime - (performance.now() - eventTime) / 1000 - (c.outputLatency || c.baseLatency || 0);
}

/* How far a song position is from its nearest beat, in ms. */
function beatOffsetMs(pos) {
  const b = (pos - OFFSET) / BEAT;
  return (b - Math.round(b)) * BEAT * 1000;
}

function beatPhase() {
  if (!audio.ctx) return 0;
  const heard = audio.ctx.currentTime - (audio.ctx.outputLatency || audio.ctx.baseLatency || 0);
  const b = (songPos(heard) - OFFSET) / BEAT;
  return ((b % 1) + 1) % 1;
}

function currentBar() { return (songPos() - OFFSET) / BAR; }

/* A happy chirp for *sure!*, a softer one for *kind of sure*, a low
   wobble for a spark that floats off. Synthesised: no extra files. */
function chirp(kind) {
  const c = audio.ctx;
  if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = kind === "wiggle" ? "triangle" : "sine";
  const [f0, f1, dur] = kind === "sure" ? [880, 1500, 0.16] : kind === "kind" ? [660, 990, 0.12] : kind === "charge" ? [520, 1560, 0.4] : [330, 250, 0.14];
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.25 * Math.max(0.05, settings.volume), t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.1);
}

/* ----------------------------------------------------------------- view */

const view = { lat: 5, lon: 0, tLat: 5, tLon: 0, tilt: false };
const game = {
  started: false,
  mode: "play",          // play | dream | storm | asleep | setup
  sparks: [],            // { key, text, theme, custom, home, born, leaving }
  cooldown: new Map(),   // key -> time it may float again
  lastSpawn: 0,
  session: 0,            // ms of visible play this session
  lastTick: performance.now(),
  postAway: false,        // the post has left the ring since play began
  sleepy: false,
  current: null,         // { kind: belief|lantern|friend, ref }
  storm: null,           // { startBar, endAt, found }
  dream: null,           // { start, top }
  stormPlannedAt: 0,
  glow: null,            // lantern glow: { lantern, until }
  pops: [],              // catch bursts: { lat, lon, until, kind }
};

function wrapLon(lon) { return ((lon % 360) + 360) % 360; }

/* The room's inside view: the camera sits at the centre looking along the
   view direction. projectPoint gives the point in the view frame, and
   points in front (z > 0) are projected perspectively. */
function roomProject(lat, lon) {
  const p = projectPoint(lat, lon, orientationFor(view.lat, view.lon));
  if (p[2] <= 0.04) return null;
  const H = els.room.clientHeight;
  const W = els.room.clientWidth;
  const F = (H / 2) / Math.tan(rad(FOV_DEG / 2));
  return { x: W / 2 + (F * p[0]) / p[2], y: H / 2 - (F * p[1]) / p[2], z: p[2], F };
}

/* Angular distance from the view's centre, in degrees. */
function fromCentre(lat, lon) {
  return deg(angleBetween(unitVector(lat, lon), unitVector(view.lat, view.lon)));
}

function bindLook() {
  const c = els.room;
  let down = null;
  c.addEventListener("pointerdown", (e) => {
    down = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId, moved: 0 };
    c.classList.add("is-dragging");
    try { c.setPointerCapture(e.pointerId); } catch (err) { /* no capture */ }
  });
  c.addEventListener("pointermove", (e) => {
    if (!down || e.pointerId !== down.id) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    down.moved += Math.abs(dx) + Math.abs(dy);
    down.x = e.clientX;
    down.y = e.clientY;
    if (view.tilt) return;
    // Grab the room: drag left to look right.
    const k = FOV_DEG / Math.max(200, c.clientHeight);
    view.tLon = view.tLon - dx * k;
    view.tLat = clamp(view.tLat + dy * k, -60, 75);
  });
  const end = (e) => {
    if (!down || e.pointerId !== down.id) return;
    c.classList.remove("is-dragging");
    const tap = down.moved < 12 && e.timeStamp - down.t < 450;
    const t = down.t;
    down = null;
    // Judged on release, timed from the press.
    if (tap) onTap(t);
  };
  c.addEventListener("pointerup", end);
  c.addEventListener("pointercancel", () => { down = null; c.classList.remove("is-dragging"); });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, select, textarea")) return;
    const step = 6;
    if (e.key === "ArrowLeft") view.tLon -= step;
    else if (e.key === "ArrowRight") view.tLon += step;
    else if (e.key === "ArrowUp") view.tLat = clamp(view.tLat + step, -60, 75);
    else if (e.key === "ArrowDown") view.tLat = clamp(view.tLat - step, -60, 75);
    else if (e.key === " " || e.key === "Enter") {
      if (e.target === document.body || e.target === els.room) { e.preventDefault(); onTap(e.timeStamp); }
      return;
    } else return;
    e.preventDefault();
  });
}

/* Motion sensors only after the child taps Look around, with one line
   saying why. On iOS that tap is what asks for permission; denied, or on
   a desktop, dragging still works. */
async function lookAround() {
  els.tiltNote.hidden = false;
  if (view.tilt) {
    view.tilt = false;
    window.removeEventListener("deviceorientation", onOrient);
    els.look.textContent = "Look around";
    return;
  }
  const D = window.DeviceOrientationEvent;
  if (!D || !("ontouchstart" in window)) { toast("Drag to look around"); return; }
  try {
    if (typeof D.requestPermission === "function") {
      const answer = await D.requestPermission();
      if (answer !== "granted") { toast("Drag to look around"); return; }
    }
  } catch (e) { toast("Drag to look around"); return; }
  view.tilt = true;
  els.look.textContent = "Drag instead";
  window.addEventListener("deviceorientation", onOrient);
}

function onOrient(e) {
  if (e.beta === null) return;
  const heading = typeof e.webkitCompassHeading === "number" ? e.webkitCompassHeading : 360 - (e.alpha || 0);
  // Upright phone (beta 90) looks at eye level.
  let pitch = e.beta - 90;
  const angle = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
  if (Math.abs(angle) === 90) pitch = (angle === 90 ? -1 : 1) * (e.gamma || 0) - (Math.sign(e.gamma || 1) * 90) * 0;
  view.tLat = clamp(pitch, -60, 75);
  // Unwrap, so a turn past north eases the short way.
  const d = ((heading - view.tLon) % 360 + 540) % 360 - 180;
  view.tLon += d;
}

/* --------------------------------------------------------------- sparks */

function spawnSpark(now) {
  const active = new Set(game.sparks.map((s) => s.key));
  const choices = pool().filter((p) => !active.has(p.key) && !(game.cooldown.get(p.key) > now));
  if (!choices.length) return;
  const r = Math.random() * choices.reduce((n, p) => n + p.weight, 0);
  let acc = 0;
  const pick = choices.find((p) => (acc += p.weight) >= r) || choices[0];
  game.sparks.push({ key: pick.key, text: pick.text, theme: pick.theme, custom: Boolean(pick.custom), home: homeFor(pick.key, today()), born: now, leaving: 0 });
}

/* The first sparks of the day, from the day's seed: 5 to 9 of them. */
function seedSparks(now) {
  game.sparks = [];
  const r = seeded(hashString("count|" + today()));
  const n = MIN_SPARKS + Math.floor(r() * (MAX_SPARKS - MIN_SPARKS + 1));
  for (let i = 0; i < n; i += 1) spawnSpark(now - 2000);
}

/* Where a spark is now: drifting about 2° a second round its home, bobbing
   with the beat. Under reduced motion it holds still. */
function sparkAt(s, now) {
  if (reduceMotion()) return { lat: s.home.lat, lon: s.home.lon };
  const t = now / 1000;
  const bob = Math.sin(beatPhase() * Math.PI * 2) * 0.9;
  const lat = s.home.lat + DRIFT_DEG * 0.8 * Math.sin(t * 0.21 + s.home.phase) + bob;
  const lon = s.home.lon + (DRIFT_DEG * Math.sin(t * 0.17 + s.home.phase2)) / Math.max(0.5, Math.cos(rad(s.home.lat)));
  return { lat: clamp(lat, -25, 52), lon };
}

function updateSparks(now) {
  game.sparks = game.sparks.filter((s) => !(s.leaving && now - s.leaving > 900));
  const want = MIN_SPARKS + (hashString("count|" + today()) % (MAX_SPARKS - MIN_SPARKS + 1));
  if (game.mode === "play" && game.sparks.filter((s) => !s.leaving).length < want && now - game.lastSpawn > 3500) {
    game.lastSpawn = now;
    spawnSpark(now);
  }
}

/* ------------------------------------------------------------- catching */

/* What sits in the ring: the nearest spark, else a lantern, else the post. */
function inRing(now) {
  let best = null;
  game.sparks.forEach((s) => {
    if (s.leaving) return;
    const p = sparkAt(s, now);
    const d = fromCentre(p.lat, p.lon);
    if (d <= RING_DEG && (!best || d < best.d)) best = { kind: "spark", spark: s, at: p, d };
  });
  if (best) return best;
  mind.lanterns.forEach((l) => {
    const d = fromCentre(l.lat, l.lon);
    if (d <= RING_DEG && (!best || d < best.d)) best = { kind: "lantern", lantern: l, d };
  });
  if (best) return best;
  if (mind.post && fromCentre(mind.post.lat, mind.post.lon) <= RING_DEG) return { kind: "post" };
  return null;
}

/* A tap: judged against the nearest beat on the audio clock. */
function judge(eventTime) {
  if (settings.assist) return { grade: "kind", gain: 20, ms: 0 };
  const ms = Math.abs(beatOffsetMs(songPos(tapContextTime(eventTime))));
  if (ms <= SURE_MS) return { grade: "sure", gain: 40, ms };
  if (ms <= KIND_OF_MS) return { grade: "kind", gain: 20, ms };
  return { grade: "miss", gain: 0, ms };
}

function onTap(eventTime) {
  if (!game.started || game.mode === "dream" || game.mode === "asleep" || game.mode === "setup") return;
  const now = performance.now();
  const hit = inRing(now);
  if (game.mode === "storm") return; // in a storm, finding the post is the game
  if (!hit) return;
  if (hit.kind === "spark") {
    const verdict = judge(eventTime);
    if (verdict.grade === "miss") {
      // It wiggles and floats off. No penalty: it comes back later.
      hit.spark.leaving = now;
      hit.spark.wiggle = true;
      game.cooldown.set(hit.spark.key, now + 20000);
      chirp("wiggle");
      return;
    }
    catchBelief(hit.spark, hit.at, verdict);
  } else if (hit.kind === "lantern") {
    // Even on the beat a lantern only glows. It can never be caught.
    game.glow = { lantern: hit.lantern, until: now + 2200 };
    toast("I'm not sure, and that's OK.");
    showCurrent({ kind: "lantern", ref: hit.lantern });
  } else if (hit.kind === "post") {
    charge();
  }
}

function catchBelief(spark, at, verdict) {
  const now = performance.now();
  const day = today();
  let b = mind.beliefs.find((x) => x.deck === spark.key);
  if (!b) {
    // A first catch: a record at the spark's coordinate, in whole degrees.
    let lat = Math.round(at.lat);
    let lon = Math.round(wrapLon(at.lon)) % 360;
    while (mind.beliefs.some((x) => x.lat === lat && x.lon === lon) || mind.lanterns.some((l) => Math.round(l.lat) === lat && Math.round(l.lon) === lon)) lon = (lon + 1) % 360;
    b = {
      id: `LAT${lat}LON${lon}`, deck: spark.key, text: spark.text, theme: spark.theme, custom: spark.custom,
      lat, lon, conf: 128 + verdict.gain, rev: 0, sal: 1, touched: unixNow(), seenDay: day, firstDay: day,
    };
    mind.beliefs.push(b);
    if (!mind.said.firstCatch) { mind.said.firstCatch = true; say("firstCatch"); }
  } else {
    // A repeat catch makes Tootle surer. The coordinate never moves.
    b.rev += 1;
    b.conf = Math.min(CONF_CAP, b.conf + verdict.gain);
    b.sal = Math.min(255, b.sal + 1);
    b.touched = unixNow();
    b.seenDay = day;
  }
  spark.leaving = now;
  game.cooldown.set(spark.key, now + 8000);
  game.pops.push({ lat: at.lat, lon: at.lon, until: now + 700, kind: verdict.grade });
  chirp(verdict.grade === "sure" ? "sure" : "kind");
  toast(verdict.grade === "sure" ? "sure!" : "kind of sure");
  checkLanterns();
  saveMind();
  showCurrent({ kind: "belief", ref: b });
}

/* --------------------------------------------------------------- lanterns */

/* When both beliefs of an opposite pair are in Tootle's mind, a lantern
   appears at the great-circle midpoint of where the two were found. At
   most one new lantern a day. */
function checkLanterns() {
  const day = today();
  if (mind.lanterns.some((l) => l.day === day)) return;
  for (const d of deck) {
    if (!d.pair || d.key > d.pair) continue;
    const a = mind.beliefs.find((b) => b.deck === d.key);
    const b = mind.beliefs.find((x) => x.deck === d.pair);
    if (!a || !b) continue;
    if (mind.lanterns.some((l) => l.pair.includes(d.key))) continue;
    const [lat, lon] = midpoint([a.lat, a.lon], [b.lat, b.lon]);
    mind.lanterns.push({ pair: [d.key, d.pair], lat, lon: wrapLon(lon), day, name: "" });
    if (!mind.said.firstLantern) { mind.said.firstLantern = true; say("firstLantern"); }
    return;
  }
}

function openNames(lantern) {
  const grid = $("nameGrid");
  grid.replaceChildren();
  const taken = new Set(mind.lanterns.map((l) => l.name).filter(Boolean));
  NAMES.filter((n) => !taken.has(n)).forEach((n) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pill gold";
    b.textContent = n;
    b.addEventListener("click", () => nameLantern(lantern, n));
    grid.appendChild(b);
  });
  $("nameOwn").hidden = !settings.allowCustom;
  $("nameOwn").onsubmit = (e) => {
    e.preventDefault();
    const v = $("nameInput").value.trim().slice(0, 16);
    if (v) nameLantern(lantern, v, true);
  };
  open("names");
}

function nameLantern(lantern, name, custom) {
  lantern.name = name;
  lantern.custom = Boolean(custom);
  saveMind();
  close("names");
  toast(`Hello, ${name}!`);
  showCurrent({ kind: "lantern", ref: lantern });
}

/* -------------------------------------------------------- post and storms */

function charge() {
  const day = today();
  if (mind.chargedDay === day) { toast("Tootle is charged today."); return; }
  mind.chargedDay = day;
  saveMind();
  chirp("charge");
  els.tootle.classList.add("is-charged");
  toast("Tootle is all charged up!");
  say("charged");
}

function playDayIndex(day) { const i = mind.days.indexOf(day); return i < 0 ? mind.days.length : i; }

/* A storm comes at most once every three play days, and only once the
   child has a named lantern. */
function stormDue() {
  if (!mind.lanterns.some((l) => l.name) || !mind.post) return false;
  if (!mind.lastStormDay) return true;
  return playDayIndex(today()) - playDayIndex(mind.lastStormDay) >= 3;
}

function startStorm() {
  game.mode = "storm";
  mind.lastStormDay = today();
  saveMind();
  game.storm = { startBar: currentBar(), found: false };
  say("storm");
}

function updateStorm() {
  const s = game.storm;
  if (!s) return;
  if (!s.found && mind.post && fromCentre(mind.post.lat, mind.post.lon) <= RING_DEG) {
    s.found = true;
    mind.beliefs.forEach((b) => { b.conf = Math.min(CONF_CAP, b.conf + 10); });
    saveMind();
    endStorm("The fleet came home!");
    return;
  }
  // It always passes within 16 bars, even when the song loops during it.
  const elapsed = (currentBar() - s.startBar + BARS) % BARS;
  if (elapsed >= 16) endStorm("Storms always pass.");
}

function endStorm(msg) {
  game.storm = null;
  game.mode = "play";
  toast(msg);
  chirp("charge");
}

/* ----------------------------------------------------------------- dream */

/* The Dream Cycle. Halve sal; lower conf by 10, to a floor of 60, for every
   belief not seen today; then EPS = sal × (255 − conf) / 255, and the three
   highest pulse in the dream and float twice as often tomorrow. Beliefs
   fade, but they never vanish. */
function dreamTidy(day) {
  mind.beliefs.forEach((b) => {
    b.sal = Math.floor(b.sal / 2);
    if (b.seenDay !== day) b.conf = Math.max(CONF_FLOOR, b.conf - 10);
  });
  const ranked = mind.beliefs
    .map((b) => ({ b, eps: Math.round((b.sal * (255 - b.conf)) / 255) }))
    .sort((x, y) => y.eps - x.eps || y.b.touched - x.b.touched);
  const top = ranked.slice(0, 3).map((r) => r.b);
  mind.lastDreamDay = day;
  mind.favour = { dreamDay: day, ids: top.map((b) => b.deck) };
  saveMind();
  return top;
}

function startDream(day) {
  const top = dreamTidy(day || today());
  game.mode = "dream";
  game.sparks.forEach((s) => { s.leaving = performance.now(); });
  game.dream = { start: performance.now(), startBar: currentBar(), top: top.map((b) => b.id) };
  setSplit(0.75, true);
  showDreamText();
}

function updateDream() {
  const d = game.dream;
  if (!d) return;
  // Sixteen bars on the song's clock (or its silent twin).
  const bars = (performance.now() - d.start) / 1000 / BAR;
  if (bars >= 16) {
    game.dream = null;
    if (game.sleepy || d.thenSleep) {
      game.mode = "asleep";
      open("asleep");
    } else {
      game.mode = "play";
      setSplit(2 / 3, true);
      seedSparks(performance.now());
      showCurrent(game.current);
    }
  }
}

function goodnight() {
  close("bedtime");
  say("bedtime");
  startDream(today());
  game.dream.thenSleep = true;
}

/* ---------------------------------------------------------------- render */

function sizeCanvas(c, ctx) {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.max(1, c.clientWidth);
  const h = Math.max(1, c.clientHeight);
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w, h };
}

function glowDot(ctx, x, y, r, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
  g.addColorStop(0, color);
  g.addColorStop(0.35, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.globalAlpha = alpha * 0.9;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function roomLine(ctx, points, style) {
  ctx.save();
  ctx.strokeStyle = style.color;
  ctx.lineWidth = style.width || 1;
  if (style.dash) ctx.setLineDash(style.dash);
  ctx.beginPath();
  let pen = false;
  points.forEach(([lat, lon]) => {
    const p = roomProject(lat, lon);
    if (!p) { pen = false; return; }
    if (!pen) { ctx.moveTo(p.x, p.y); pen = true; } else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();
  ctx.restore();
}

function drawRoom(now) {
  const { w, h } = sizeCanvas(els.room, rctx);
  const ctx = rctx;
  const storm = game.mode === "storm";
  if (game.mode === "dream") { drawDreamGlobe(ctx, w, h, now); return; }
  const bg = ctx.createRadialGradient(w / 2, h * 0.55, 10, w / 2, h * 0.55, Math.max(w, h));
  bg.addColorStop(0, storm ? "#0d1420" : "#14324a");
  bg.addColorStop(1, storm ? "#03060b" : "#06101a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // A soft graticule, the floor at lat -30 and a ceiling hint at +60.
  const fade = storm ? 0.35 : 1;
  for (let lon = 0; lon < 360; lon += 30) {
    const pts = [];
    for (let lat = -80; lat <= 80; lat += 4) pts.push([lat, lon]);
    roomLine(ctx, pts, { color: `rgba(124, 199, 255, ${0.07 * fade})` });
  }
  [[-30, `rgba(143, 230, 210, ${0.4 * fade})`, 2, null], [0, `rgba(124, 199, 255, ${0.1 * fade})`, 1, null], [30, `rgba(124, 199, 255, ${0.07 * fade})`, 1, null], [60, `rgba(255, 233, 168, ${0.25 * fade})`, 1.5, [6, 8]]].forEach(([lat, color, width, dash]) => {
    const pts = [];
    for (let lon = 0; lon <= 360; lon += 3) pts.push([lat, lon]);
    roomLine(ctx, pts, { color, width, dash });
  });
  // Compass letters at eye level, so the room has a north.
  ctx.save();
  ctx.font = "600 13px Trebuchet MS";
  ctx.textAlign = "center";
  [["N", 0], ["E", 90], ["S", 180], ["W", 270]].forEach(([t, lon]) => {
    const p = roomProject(-2, lon);
    if (p) { ctx.fillStyle = `rgba(149, 175, 185, ${0.6 * fade})`; ctx.fillText(t, p.x, p.y); }
  });
  ctx.restore();

  // The charging post.
  if (mind.post) {
    const p = roomProject(mind.post.lat, mind.post.lon);
    if (p) {
      ctx.save();
      ctx.globalAlpha = storm ? 0.35 : 0.9;
      ctx.fillStyle = "#9fe7ff";
      ctx.fillRect(p.x - 4, p.y - 14, 8, 22);
      ctx.fillStyle = mind.chargedDay === today() ? "#ffe9a8" : "#5b7d8c";
      ctx.beginPath();
      ctx.arc(p.x, p.y - 18, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "600 11px Trebuchet MS";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(228, 241, 246, 0.8)";
      ctx.fillText("post", p.x, p.y + 22);
      ctx.restore();
    }
  }

  // Caught beliefs stay where they were found, brighter the surer Tootle
  // is. In a storm they fade out of view.
  if (!storm) {
    mind.beliefs.forEach((b) => {
      const p = roomProject(b.lat, b.lon);
      if (!p) return;
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.55 * (b.conf / 255);
      ctx.fillStyle = THEME_COLOR[b.theme] || THEME_COLOR.home;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    // A friend's field, in a second colour; it can't be caught.
    (mind.friend ? mind.friend.beliefs : []).forEach((b) => {
      const p = roomProject(b.lat, b.lon);
      if (!p) return;
      ctx.save();
      ctx.strokeStyle = "rgba(255, 157, 176, 0.7)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
  }

  // Lanterns: always conf 128, always glowing. In a storm the named ones
  // are the only lights left, and each glow leans toward the post.
  const postP = mind.post ? roomProject(mind.post.lat, mind.post.lon) : null;
  mind.lanterns.forEach((l) => {
    if (storm && !l.name) return;
    const p = roomProject(l.lat, l.lon);
    if (!p) return;
    const lit = game.glow && game.glow.lantern === l && game.glow.until > now;
    glowDot(ctx, p.x, p.y, lit ? 12 : 8, "rgba(255, 214, 150, 0.95)", 1);
    if (storm && mind.post) {
      // Lean the glow toward the post, even when the post is off screen.
      const v = unitVector(mind.post.lat, mind.post.lon);
      const toward = roomProject(l.lat + (mind.post.lat - l.lat) * 0.15, l.lon + (((mind.post.lon - l.lon) % 360 + 540) % 360 - 180) * 0.15);
      if (toward) {
        const dx = toward.x - p.x;
        const dy = toward.y - p.y;
        const len = Math.hypot(dx, dy) || 1;
        const g = ctx.createLinearGradient(p.x, p.y, p.x + (dx / len) * 90, p.y + (dy / len) * 90);
        g.addColorStop(0, "rgba(255, 214, 150, 0.7)");
        g.addColorStop(1, "rgba(255, 214, 150, 0)");
        ctx.save();
        ctx.strokeStyle = g;
        ctx.lineWidth = 10;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + (dx / len) * 90, p.y + (dy / len) * 90);
        ctx.stroke();
        ctx.restore();
      }
      void v; void postP;
    }
    if (l.name) {
      ctx.save();
      ctx.font = "700 13px Trebuchet MS";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255, 233, 168, 0.95)";
      ctx.fillText(l.name, p.x, p.y - 20);
      ctx.restore();
    }
  });

  // Sparks.
  if (!storm) {
    game.sparks.forEach((s) => {
      const at = sparkAt(s, now);
      let lat = at.lat;
      let lon = at.lon;
      let alpha = Math.min(1, (now - s.born) / 700);
      if (s.leaving) {
        const k = (now - s.leaving) / 900;
        alpha *= 1 - k;
        if (s.wiggle && !reduceMotion()) lon += Math.sin(k * 30) * 2;
        lat += k * 8;
      }
      const p = roomProject(lat, lon);
      if (!p) return;
      glowDot(ctx, p.x, p.y, 5.5, THEME_COLOR[s.theme] || "#fff", alpha);
    });
  }

  // Catch bursts.
  game.pops = game.pops.filter((b) => b.until > now);
  game.pops.forEach((b) => {
    const p = roomProject(b.lat, b.lon);
    if (!p) return;
    const k = 1 - (b.until - now) / 700;
    ctx.save();
    ctx.globalAlpha = 1 - k;
    ctx.strokeStyle = b.kind === "sure" ? "#ffe9a8" : "#8fe6d2";
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(p.x + Math.cos(a) * 10 * (1 + k * 2), p.y + Math.sin(a) * 10 * (1 + k * 2));
      ctx.lineTo(p.x + Math.cos(a) * 16 * (1 + k * 2), p.y + Math.sin(a) * 16 * (1 + k * 2));
      ctx.stroke();
    }
    ctx.restore();
  });

  if (storm) {
    ctx.save();
    ctx.fillStyle = "rgba(2, 5, 10, 0.35)";
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  drawRing(ctx, w, h, now);
}

/* The focus ring at the centre, pulsing on every beat. Under reduced
   motion nothing pulses: a small bar fills over each beat instead. */
function drawRing(ctx, w, h, now) {
  const F = (h / 2) / Math.tan(rad(FOV_DEG / 2));
  const r = F * Math.tan(rad(RING_DEG));
  const phase = beatPhase();
  const hit = inRing(now);
  ctx.save();
  const pulse = reduceMotion() ? 0 : Math.pow(1 - phase, 3);
  ctx.strokeStyle = hit && hit.kind === "spark" ? "rgba(255, 233, 168, 0.95)" : hit ? "rgba(143, 230, 210, 0.9)" : "rgba(228, 241, 246, 0.7)";
  ctx.lineWidth = 2.5 + pulse * 2.5;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, r * (1 + pulse * 0.08), 0, Math.PI * 2);
  ctx.stroke();
  if (reduceMotion()) {
    const bw = Math.min(80, r * 1.4);
    ctx.fillStyle = "rgba(228, 241, 246, 0.18)";
    ctx.fillRect(w / 2 - bw / 2, h / 2 + r + 10, bw, 5);
    ctx.fillStyle = "rgba(255, 233, 168, 0.9)";
    ctx.fillRect(w / 2 - bw / 2, h / 2 + r + 10, bw * phase, 5);
  }
  ctx.restore();
}

/* Tootle's mind from outside: every caught belief at its room coordinate. */
function drawMindGlobe(ctx, cx, cy, radius, now, opts = {}) {
  const spin = reduceMotion() ? 0 : now / 1000 * (opts.fast ? 0.12 : 0.05);
  const focus = game.current && game.current.ref && typeof game.current.ref.lat === "number" && !opts.fast ? game.current.ref : null;
  const o = focus ? orientationFor(focus.lat, focus.lon) : { lat: rad(-12), lon: 0 };
  const rot = { lat: o.lat, lon: focus ? o.lon : o.lon + spin };
  drawSphere(ctx, cx, cy, radius, false);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  drawGraticule(ctx, cx, cy, radius, rot, 0.1);
  ctx.restore();
  const put = (lat, lon) => { const p = projectPoint(lat, lon, rot); return { x: cx + p[0] * radius, y: cy - p[1] * radius, front: p[2] > 0 }; };
  // Contradicts edges between the two halves of a pair.
  mind.beliefs.forEach((b) => {
    const d = deckByKey.get(b.deck);
    const other = d && d.pair ? mind.beliefs.find((x) => x.deck === d.pair) : null;
    if (!other || b.deck > other.deck) return;
    const a = put(b.lat, b.lon);
    const c = put(other.lat, other.lon);
    if (!a.front && !c.front) return;
    ctx.save();
    ctx.strokeStyle = "rgba(159, 240, 200, 0.35)";
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(c.x, c.y);
    ctx.stroke();
    ctx.restore();
  });
  (mind.friend ? mind.friend.beliefs : []).forEach((b) => {
    const p = put(b.lat, b.lon);
    ctx.save();
    ctx.globalAlpha = p.front ? 0.8 : 0.15;
    ctx.strokeStyle = "#ff9db0";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, Math.max(2, radius / 40), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });
  const top = game.dream ? game.dream.top : [];
  const phase = beatPhase();
  mind.beliefs.forEach((b) => {
    const p = put(b.lat, b.lon);
    const sure = b.conf >= 200;
    let r = Math.max(2.2, radius / 34) * (0.7 + b.conf / 255);
    if (top.includes(b.id) && !reduceMotion()) r *= 1 + 0.5 * Math.pow(1 - phase, 2);
    ctx.save();
    ctx.globalAlpha = p.front ? (opts.fast && sure ? 0.95 : 0.85) : 0.12;
    ctx.fillStyle = THEME_COLOR[b.theme] || "#fff";
    if (opts.fast && sure) { ctx.shadowColor = "rgba(255, 233, 168, 0.9)"; ctx.shadowBlur = 10; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    if (top.includes(b.id)) {
      ctx.strokeStyle = "#ffe9a8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (game.current && game.current.ref === b && !opts.fast) {
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  });
  mind.lanterns.forEach((l) => {
    const p = put(l.lat, l.lon);
    if (!p.front) return;
    glowDot(ctx, p.x, p.y, Math.max(3, radius / 26), "rgba(255, 214, 150, 0.95)", 0.95);
  });
  if (mind.post) {
    const p = put(mind.post.lat, mind.post.lon);
    if (p.front) { ctx.fillStyle = "#9fe7ff"; ctx.fillRect(p.x - 2.5, p.y - 6, 5, 10); }
  }
}

function drawMind(now) {
  const { w, h } = sizeCanvas(els.mind, mctx);
  mctx.clearRect(0, 0, w, h);
  const r = Math.max(20, Math.min(w, h) / 2 - 6);
  drawMindGlobe(mctx, w / 2, h / 2, r, now);
}

/* The dream: the mind globe large in the room's place, turning slowly; sure
   beliefs glow calmly and the three highest-EPS beliefs pulse. */
function drawDreamGlobe(ctx, w, h, now) {
  const bg = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h));
  bg.addColorStop(0, "#1a1440");
  bg.addColorStop(1, "#05060f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  // A few still stars.
  const r = seeded(7);
  ctx.fillStyle = "rgba(230, 230, 255, 0.5)";
  for (let i = 0; i < 60; i += 1) ctx.fillRect(r() * w, r() * h, 1.5, 1.5);
  drawMindGlobe(ctx, w / 2, h / 2, Math.min(w, h) * 0.36, now, { fast: true });
}

/* ------------------------------------------------------------------ text */

let toastTimer = 0;
function toast(text) {
  els.toast.textContent = text;
  els.toast.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("is-on"), 1700);
}

/* Pip and Bolt, at the edge of the screen with pre-written lines. */
let castTimer = 0;
function say(which) {
  const lines = LINES[which] || [];
  els.cast.replaceChildren();
  lines.forEach(([who, text], i) => {
    const f = document.createElement("div");
    f.className = "friend " + who;
    f.style.animationDelay = `${i * 600}ms`;
    const face = document.createElement("span");
    face.className = "face";
    face.textContent = who === "pip" ? "Pip" : "Bolt";
    const bubble = document.createElement("span");
    bubble.className = "bubble";
    bubble.textContent = text;
    f.append(face, bubble);
    els.cast.appendChild(f);
  });
  clearTimeout(castTimer);
  castTimer = setTimeout(() => els.cast.replaceChildren(), 6000);
}

function chip(text, cls) {
  const s = document.createElement("span");
  s.className = "chip" + (cls ? " " + cls : "");
  s.textContent = text;
  return s;
}

/* The current belief's record frame, with conf chips, rendered the way the
   essay renders records. */
function showCurrent(cur) {
  game.current = cur;
  const box = els.belief;
  box.replaceChildren();
  els.nameLantern.hidden = !(cur && cur.kind === "lantern" && !cur.ref.name);
  if (!cur || !cur.ref) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = mind.beliefs.length ? `Tootle believes ${mind.beliefs.length} thing${mind.beliefs.length === 1 ? "" : "s"}. Find a spark!` : "Find a spark, put it in the ring, and tap on the beat.";
    box.appendChild(p);
    return;
  }
  const frame = document.createElement("article");
  frame.className = "record-frame" + (cur.kind === "lantern" ? " is-lantern" : "");
  const head = document.createElement("code");
  head.className = "record-header";
  if (cur.kind === "belief") {
    const b = cur.ref;
    const edges = pairEdge(b);
    head.textContent = `@${b.id} | created:${b.touched} | updated:${b.touched} | relates:${edges}`;
    frame.appendChild(head);
    const row = document.createElement("div");
    row.className = "record-ew";
    const conf = chip("", "chip-conf");
    const bg = document.createElement("span");
    bg.className = "bar-bg";
    const fill = document.createElement("span");
    fill.className = "bar-fill";
    fill.style.width = `${((b.conf / 255) * 100).toFixed(1)}%`;
    bg.appendChild(fill);
    conf.append(bg, document.createTextNode(`conf ${b.conf}`));
    row.append(conf, chip(`rev ${b.rev}`), chip(`sal ${b.sal}`), chip(`eps ${Math.round((b.sal * (255 - b.conf)) / 255)}`, "chip-eps"));
    frame.appendChild(row);
    const t = document.createElement("h3");
    t.textContent = b.text;
    frame.appendChild(t);
    const sub = document.createElement("p");
    sub.className = "sub";
    sub.textContent = `Found ${heightWord(b.lat)}, facing ${compassWord(b.lon)}. ${b.rev ? `Seen again ${b.rev} time${b.rev === 1 ? "" : "s"}.` : "Caught once."}`;
    frame.appendChild(sub);
  } else if (cur.kind === "lantern") {
    const l = cur.ref;
    head.textContent = l.name ? `margin · ${l.name}` : "a lantern, between two beliefs";
    frame.appendChild(head);
    const row = document.createElement("div");
    row.className = "record-ew";
    row.appendChild(chip("conf 128 · not sure, and that's OK", "chip-conf is-undecided"));
    frame.appendChild(row);
    const t = document.createElement("h3");
    t.textContent = l.name || "A lantern with no name yet";
    frame.appendChild(t);
    const [a, b] = l.pair.map((k) => (deckByKey.get(k) || {}).text || k);
    const sub = document.createElement("p");
    sub.className = "sub";
    sub.textContent = `It glows between “${a}” and “${b}”.`;
    frame.appendChild(sub);
  }
  box.appendChild(frame);
}

function pairEdge(b) {
  const d = deckByKey.get(b.deck);
  const other = d && d.pair ? mind.beliefs.find((x) => x.deck === d.pair) : null;
  return other ? `contradicts@${other.id}` : "";
}

function heightWord(lat) { return lat > 25 ? "up high" : lat > 8 ? "a little up" : lat < -12 ? "down low" : "at eye level"; }
function compassWord(lon) { return ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"][Math.round(wrapLon(lon) / 45) % 8]; }

function showDreamText() {
  els.belief.replaceChildren();
  const p = document.createElement("p");
  p.className = "empty";
  p.textContent = "Tootle tidied up. Tomorrow, let's check these again.";
  els.belief.appendChild(p);
  const top = game.dream ? game.dream.top : [];
  top.forEach((id) => {
    const b = mind.beliefs.find((x) => x.id === id);
    if (!b) return;
    const q = document.createElement("p");
    q.className = "sub";
    q.textContent = "✦ " + b.text;
    els.belief.appendChild(q);
  });
}

/* ------------------------------------------------------------- overlays */

function open(id) { $(id).hidden = false; }
function close(id) { $(id).hidden = true; }

document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => { b.closest(".overlay").hidden = true; }));

/* The grown-up panel: a three-second press on Tootle, then a simple sum.
   A single tap only gets a beep. */
function bindGrownUps() {
  let holdStart = 0;
  let raf = 0;
  const t = els.tootle;
  const tick = () => {
    const k = Math.min(1, (performance.now() - holdStart) / 3000);
    t.style.setProperty("--hold", k.toFixed(3));
    if (k >= 1) { holdStart = 0; t.style.setProperty("--hold", "0"); askSum(); return; }
    raf = requestAnimationFrame(tick);
  };
  t.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    holdStart = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  });
  const stop = () => { holdStart = 0; cancelAnimationFrame(raf); t.style.setProperty("--hold", "0"); };
  t.addEventListener("pointerup", () => { if (holdStart) { stop(); chirp("kind"); } });
  t.addEventListener("pointerleave", stop);
  t.addEventListener("pointercancel", stop);
  t.addEventListener("contextmenu", (e) => e.preventDefault());

  let answer = 0;
  function askSum() {
    const a = 3 + Math.floor(Math.random() * 7);
    const b = 4 + Math.floor(Math.random() * 6);
    answer = a + b;
    $("gateQ").textContent = `What is ${a} + ${b}?`;
    $("gateA").value = "";
    open("gate");
    setTimeout(() => $("gateA").focus(), 50);
  }
  $("gateForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (Number($("gateA").value) === answer) { close("gate"); openPanel(); }
    else { $("gateA").value = ""; $("gateA").placeholder = "try again"; }
  });

  $("timer").addEventListener("change", (e) => { settings.timerMin = Number(e.target.value); saveSettings(); });
  $("volume").addEventListener("input", (e) => {
    settings.volume = Number(e.target.value);
    if (audio.gain) audio.gain.gain.value = settings.volume;
    saveSettings();
  });
  $("assist").addEventListener("change", (e) => { settings.assist = e.target.checked; saveSettings(); });
  $("allowCustom").addEventListener("change", (e) => { settings.allowCustom = e.target.checked; saveSettings(); syncCustom(); });
  $("export").addEventListener("click", exportMind);
  $("import").addEventListener("change", importFriend);
  $("clearFriend").addEventListener("click", () => { mind.friend = null; saveMind(); openPanel(); });
  $("wake").addEventListener("click", () => {
    game.session = 0;
    game.sleepy = false;
    els.tootle.classList.remove("is-sleepy");
    close("asleep");
    close("bedtime");
    if (game.mode === "asleep") { game.mode = "play"; setSplit(2 / 3, true); seedSparks(performance.now()); }
    close("panel");
  });
  $("reset").addEventListener("click", () => {
    if (!window.confirm("Reset Tootle? Every caught belief, lantern and the post are forgotten.")) return;
    mind = freshMind();
    mind.days = [today()];
    saveMind();
    close("panel");
    showCurrent(null);
    game.mode = "setup";
    open("postSetup");
  });
}

function openPanel() {
  $("timer").value = String(settings.timerMin);
  if (!$("timer").value) $("timer").value = "20";
  $("volume").value = String(settings.volume);
  $("assist").checked = settings.assist;
  $("allowCustom").checked = settings.allowCustom;
  $("clearFriend").hidden = !mind.friend;
  open("panel");
}

function syncCustom() {
  els.customBelief.hidden = !settings.allowCustom;
}

/* ----------------------------------------------------- the mind as TTDB */

/* Tootle's mind, serialized as a valid TTDB store (TTDB-RFC-0001): each
   belief a record at the room coordinate where it was found, opposite
   pairs joined by contradicts@, and named lanterns in the margin, outside
   the numbered records. Custom text goes only if the grown-up says so. */
export function serializeMind(m, opts = {}) {
  const now = unixNow();
  const beliefs = m.beliefs.filter((b) => !b.custom || opts.includeCustom);
  const sel = beliefs[0] ? beliefs[0].id : "LAT0LON0";
  const preview = beliefs[0] ? beliefs[0].text.replace(/"/g, "'") : "nothing caught yet";
  const lines = [
    "# Tootle's mind",
    "",
    "Beliefs a child helped Tootle catch in Tootle Go. Each record sits where the belief was first",
    "found in the room: lat is height from eye level, lon the compass heading. Nothing here is a place.",
    "",
    "```mmpdb",
    `db_id: ${m.dbId}`,
    'db_name: "Tootle\'s mind"',
    "coord_increment:",
    "  lat: 1",
    "  lon: 1",
    "collision_policy: reject",
    "timestamp_kind: unix",
    "umwelt:",
    "  umwelt_id: tootle-go",
    "  role: tootle-go",
    '  perspective: "Tootle, looking out from the middle of a room"',
    '  scope: "one room, one Tootle"',
    "  constraints:",
    '    - "no location: coordinates are directions in a room, never places"',
    "  globe:",
    "    frame: room-sphere",
    '    origin: "@LAT0LON0"',
    '    mapping: "lat = height in the room from eye level, lon = compass heading"',
    "cursor_policy:",
    "  max_preview_chars: 256",
    "  max_nodes: 64",
    "typed_edges:",
    "  enabled: true",
    '  syntax: "type@LATxLONy"',
    "```",
    "",
    "```cursor",
    "selected:",
    `  - "@${sel}"`,
    "preview:",
    `  "@${sel}": "${preview}"`,
    "```",
    "",
    "---",
    "",
  ];
  const byDeck = new Map(beliefs.map((b) => [b.deck, b]));
  const records = beliefs.map((b) => {
    const d = deckByKey.get(b.deck);
    const other = d && d.pair ? byDeck.get(d.pair) : null;
    const tags = [b.custom ? "custom" : b.theme].join(",");
    const created = b.firstDay ? Math.floor(new Date(b.firstDay + "T12:00:00").getTime() / 1000) : b.touched;
    return [
      `@${b.id} | created:${created} | updated:${b.touched} | relates:${other ? "contradicts@" + other.id : ""} | tags:${tags}`,
      "[ew]",
      `conf:${b.conf}`,
      `rev:${b.rev}`,
      `sal:${b.sal}`,
      `touched:${b.touched}`,
      "[/ew]",
      "",
      `## ${b.text}`,
      "",
      `First found ${heightWord(b.lat)}, facing ${compassWord(b.lon)}${b.firstDay ? `, on ${b.firstDay}` : ""}. Seen again ${b.rev} time${b.rev === 1 ? "" : "s"}.`,
    ].join("\n");
  });
  const margin = m.lanterns.filter((l) => l.name && (!l.custom || opts.includeCustom)).map((l) => {
    const [a, b] = l.pair.map((k) => byDeck.get(k));
    const label = (x, k) => (x ? `[${x.text}](${x.id.toLowerCase()})` : (deckByKey.get(k) || {}).text || k);
    return [
      `## Margin: ${l.name}`,
      "",
      `A lantern named ${l.name}, written in the margin because it has no number: conf 128, not sure, and that's OK.`,
      `It glows between ${label(a, l.pair[0])} and ${label(b, l.pair[1])}, at lat ${l.lat.toFixed(1)}, lon ${wrapLon(l.lon).toFixed(1)} in the room.`,
    ].join("\n");
  });
  void now;
  return lines.join("\n") + records.concat(margin).join("\n\n---\n\n") + "\n\n---\n";
}

function exportMind() {
  const text = serializeMind(mind, { includeCustom: $("includeCustom").checked });
  const blob = new Blob([text], { type: "text/markdown" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "tootle_mind_ttdb.md";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

/* A friend's file becomes a read-only field: their beliefs show in a
   second colour and can't be caught. Their custom text stays hidden unless
   custom beliefs are allowed here. */
export function friendFrom(text) {
  const store = parseTtdb(text, "friend");
  if (!store.records.length && !store.margin.length) throw new Error("no beliefs in that file");
  return {
    dbId: store.dbId,
    beliefs: store.records.filter((r) => r.ew).map((r) => ({
      lat: r.lat,
      lon: r.lon,
      conf: r.ew.conf,
      custom: r.tags.includes("custom"),
      text: r.tags.includes("custom") && !settings.allowCustom ? "a friend's own belief" : r.title,
    })),
    lanterns: store.margin.map((m) => m.title.replace(/^Margin:\s*/, "")),
  };
}

function importFriend(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  file.text().then((text) => {
    try {
      mind.friend = friendFrom(text);
      saveMind();
      toast(`A friend's field: ${mind.friend.beliefs.length} beliefs`);
      openPanel();
    } catch (err) {
      toast("That file isn't a Tootle mind.");
    }
  });
  e.target.value = "";
}

/* -------------------------------------------------------------- divider */

function setSplit(v, animate) {
  const s = clamp(v, 0.2, 0.8);
  const root = document.documentElement;
  if (animate && !reduceMotion()) {
    const from = parseFloat(getComputedStyle(root).getPropertyValue("--split")) || 2 / 3;
    const t0 = performance.now();
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / 500);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      root.style.setProperty("--split", (from + (s - from) * e).toFixed(4));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  } else root.style.setProperty("--split", s.toFixed(4));
  els.divider.setAttribute("aria-valuenow", String(Math.round(s * 100)));
}

function bindDivider() {
  const grip = els.divider;
  let drag = false;
  const snaps = [0.25, 1 / 3, 2 / 3, 0.75];
  const at = (y) => y / Math.max(1, window.innerHeight - 30);
  grip.addEventListener("pointerdown", (e) => { drag = true; grip.classList.add("is-dragging"); try { grip.setPointerCapture(e.pointerId); } catch (err) { /* no capture */ } });
  grip.addEventListener("pointermove", (e) => { if (drag) setSplit(at(e.clientY)); });
  const end = (e) => {
    if (!drag) return;
    drag = false;
    grip.classList.remove("is-dragging");
    const v = at(e.clientY);
    const near = snaps.find((s) => Math.abs(s - v) <= 0.04);
    setSplit(near === undefined ? v : near, true);
  };
  grip.addEventListener("pointerup", end);
  grip.addEventListener("pointercancel", end);
  grip.addEventListener("dblclick", () => {
    const cur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--split"));
    const i = snaps.findIndex((s) => Math.abs(s - cur) < 0.02);
    setSplit(snaps[(i + 1) % snaps.length], true);
  });
  grip.addEventListener("keydown", (e) => {
    const cur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--split"));
    if (e.key === "ArrowUp") { e.preventDefault(); setSplit(cur - 0.05); }
    if (e.key === "ArrowDown") { e.preventDefault(); setSplit(cur + 0.05); }
  });
}

/* ----------------------------------------------------------------- loop */

function frame(now) {
  const dt = Math.min(100, now - game.lastTick);
  game.lastTick = now;
  // Ease the view toward where the hand or the phone points.
  const k = reduceMotion() ? 1 : 1 - Math.exp(-dt / (view.tilt ? 90 : 60));
  view.lat += (view.tLat - view.lat) * k;
  view.lon += (view.tLon - view.lon) * k;

  if (game.started) {
    if (!document.hidden && (game.mode === "play" || game.mode === "storm")) game.session += dt;
    updateSparks(now);
    if (game.mode === "storm") updateStorm();
    if (game.mode === "dream") updateDream();
    // Charging: look at the post once a day.
    // (Only after looking away first, so placing the post isn't a charge.)
    if (mind.post && fromCentre(mind.post.lat, mind.post.lon) > RING_DEG * 2) game.postAway = true;
    if (game.mode === "play" && game.postAway && mind.post && mind.chargedDay !== today() && fromCentre(mind.post.lat, mind.post.lon) <= RING_DEG * 0.8) charge();
    // A storm, on a day it is due, a little way into play.
    if (game.mode === "play" && game.stormPlannedAt && game.session > game.stormPlannedAt) {
      game.stormPlannedAt = 0;
      if (stormDue()) startStorm();
    }
    // The session timer: Tootle yawns and asks to go to sleep.
    if (game.mode === "play" && !game.sleepy && game.session > settings.timerMin * 60000) {
      game.sleepy = true;
      els.tootle.classList.add("is-sleepy");
      open("bedtime");
    }
  }
  drawRoom(now);
  drawMind(now);
  requestAnimationFrame(frame);
}

/* ----------------------------------------------------------------- boot */

function beginPlay() {
  close("splash");
  startAudio();
  game.started = true;
  const day = today();
  const last = mind.days[mind.days.length - 1];
  if (last !== day) mind.days.push(day);
  saveMind();
  // The first open of a new day dreams for the last day, if no dream ran.
  if (last && last < day && mind.lastDreamDay < last && mind.beliefs.length) {
    startDream(last);
    game.dream.thenSleep = false;
  }
  if (!mind.post) {
    game.mode = game.mode === "dream" ? "dream" : "setup";
    if (game.mode === "setup") open("postSetup");
  } else if (game.mode !== "dream") {
    game.mode = "play";
  }
  seedSparks(performance.now());
  if (mind.chargedDay === day) els.tootle.classList.add("is-charged");
  if (stormDue()) game.stormPlannedAt = 90000 + (hashString("storm|" + day) % 60000);
}

function boot() {
  bindLook();
  bindDivider();
  bindGrownUps();
  syncCustom();
  setSplit(2 / 3);
  $("play").addEventListener("click", beginPlay);
  $("setPost").addEventListener("click", () => {
    mind.post = { lat: Math.round(view.lat), lon: Math.round(wrapLon(view.lon)) };
    saveMind();
    close("postSetup");
    game.mode = "play";
    toast("Tootle's post is there.");
  });
  els.look.addEventListener("click", lookAround);
  els.goodnight.addEventListener("click", () => { if (game.started && game.mode === "play") goodnight(); });
  $("toBed").addEventListener("click", goodnight);
  els.nameLantern.addEventListener("click", () => { if (game.current && game.current.kind === "lantern") openNames(game.current.ref); });
  els.customBelief.addEventListener("click", () => { $("ownInput").value = ""; open("own"); });
  $("ownForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("ownInput").value.trim().slice(0, 40);
    if (!text || !settings.allowCustom) return;
    mind.custom.push({ text, day: today() });
    saveMind();
    close("own");
    toast("It floats in tomorrow!");
  });
  showCurrent(null);
  loadDeck().then(() => requestAnimationFrame(frame)).catch(() => {
    els.belief.textContent = "The belief deck did not load.";
    requestAnimationFrame(frame);
  });
}

// For tests and the curious.
window.tootleGo = {
  get mind() { return mind; }, settings, game, view, audio,
  judge, beatOffsetMs, songPos, tapContextTime, catchBelief, checkLanterns, dreamTidy, startDream, startStorm,
  serializeMind, friendFrom, inRing, sparkAt, seekBar, currentBar,
};

boot();
