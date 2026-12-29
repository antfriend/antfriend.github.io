// What happens in the tank, and nothing about how it looks or sounds.
//
// Everything that happens to an eyeball by day may become a page of its story. At night it dreams the
// strongest thing of the day, and the page changes its body. With three pages it goes into a cocoon, and at
// sunrise it comes out as what its story made of it. (In TTDB-RFC-0008's words: the pages are its instars,
// the book is the imaginal seed, the cocoon is pupation and the sunrise is eclosion. Here nobody writes the
// seed first. It is what happened.)
//
// advance(s, seconds) moves the tank on in steps of 1/60 s and returns what happened, in order. The state is
// plain data: it can be saved as JSON, and the same seed and the same taps always give the same lives.
export const BPM = 90, BEAT = 60 / BPM, DAY = 64, TURN = 2 * DAY, STEP = 1 / 60;   // the sun is up for DAY beats, and then the moon
export const WAYS = ["up", "along", "down"], GIFTS = ["friend", "ride", "moon", "hungry", "you"], PAGES = 3;
export const SLOT = 12, GROW = 9, SOON = 4, ROUND = 22;                                       // a dream takes 12 beats, and changes the body at the ninth. It nods off 4 beats before
export const RANGE = 230, CONE = .38, CRUMB = 7, HOLDS = 3;                        // how far and how wide they see; how big a light is; what the feeder holds
const TAU = Math.PI * 2, UP = -Math.PI / 2, DOWN = Math.PI / 2;

// who hatches: `every` and `off` are when each one pulses, in eighths, so that together they make a rhythm
export const CAST = [
  { name:"Loola", every:6, off:0 }, { name:"Beebo", every:8, off:2 }, { name:"Moowa", every:12, off:4 }, { name:"Zeezo", every:5, off:1 }, { name:"Nonny", every:10, off:3 },
];

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
export const turnTo = (a, b) => ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;   // the short way round from one angle to another
function rnd(s){ s.r = (s.r + 0x6D2B79F5) | 0; let t = Math.imul(s.r ^ s.r >>> 15, 1 | s.r); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const between = (s, a, b) => a + (b - a) * rnd(s);

export const beatOf = s => s.t / BEAT, dayOf = s => Math.floor(beatOf(s) / TURN) + 1, inTurn = s => beatOf(s) % TURN, sunUp = s => inTurn(s) < DAY;
const PARTS = [[18, "morning"], [44, "noon"], [DAY, "evening"], [TURN, "night"]], partOf = s => PARTS.find(([to]) => inTurn(s) < to)[1];
const say = (s, type, more) => s.said.push({ type, t:s.t, ...more });

function shape(s, W, H){ s.W = W; s.H = H; s.top = 96; s.bed = H - 58; s.wall = 12; s.horn = W - 66; }
export function newTank({ seed = 1, W = 960, H = 600 } = {}){
  const s = { v:1, seed, r:seed | 0, t:0, k:-1, flow:0, over:0, next:1, said:[], eyes:[], crumbs:[], feeder:{ have:HOLDS, drops:[] }, dreams:[], dream:null, sure:null, told:{}, done:false, party:0 };
  shape(s, W, H);
  CAST.forEach((c, id) => {
    const nature = { keen:between(s, .8, 1.25), strong:between(s, .88, 1.14), social:between(s, .5, 1.5), owl:between(s, 0, .16) }, lean = [rnd(s), rnd(s), rnd(s)];
    const mind = { up:.2 + .1 * lean[0], along:.44 + .1 * lean[1], down:.2 + .1 * lean[2] };
    s.eyes.push({ id, name:c.name, x:W * (.18 + .15 * id) + between(s, -20, 20), y:s.bed - 20, vx:0, vy:0, r:27 + between(s, -1.5, 1.5), a:UP, w:0, g:UP, side:rnd(s) < .5 ? -1 : 1,
      nature, mind:even(mind), aim:.3, energy:between(s, .5, .6), meals:0, mode:"egg", since:0, till:(4 + 2 * id) * BEAT, look:"up", at:null, tilt:0, next:0, crumb:null, way:null,
      today:[], pages:[], ate:{ up:0, along:0, down:0 }, bumps:{}, pokes:0, friend:null, rise:0, rode:0, low:false, owl:false, woken:false, missed:0, saw:null, adult:false, call:0, back:0, caller:null });
  });
  return s;
}
function even(m){ const all = m.up + m.along + m.down; for (const w of WAYS) m[w] /= all; return m; }
// the window changed: everybody keeps their place in the water
export function fit(s, W, H){
  if (s.W === W && s.H === H) return; const { W:w, top, bed } = s; shape(s, W, H);
  for (const o of [...s.eyes, ...s.crumbs]){ o.x *= W / w; o.y = s.top + (o.y - top) * (s.bed - s.top) / (bed - top); }
}

/* The water, driven by the bubbles on the right: up there, along the top to the left, down, and back along the
   floor. It neither piles up nor thins out anywhere, and at night it is still. */
export function current(s, x, y){
  if (s.flow < .002) return [0, 0];
  const D = s.bed - s.top, u = clamp(x / s.W, 0, 1), v = clamp((y - s.top) / D, 0, 1), q = 1.35, X = Math.PI * u ** q, U = 60 * s.flow * Math.min(1, 1.05 * s.W / D);
  const lift = Math.abs(x - s.horn) < 44 && y > s.top ? 40 * s.flow * (1 - ((x - s.horn) / 44) ** 2) : 0;
  return [-U * Math.cos(Math.PI * v) * Math.sin(X), U * D / s.W * q * u ** (q - 1) * Math.cos(X) * Math.sin(Math.PI * v) - lift];
}

export const awake = e => e.mode === "swim" || e.mode === "wind" || e.mode === "jet" || e.mode === "gulp";
export const wants = e => e.energy < .86;
const due = (s, e) => s.dreams.some(d => d.id === e.id && !d.done && d.at - beatOf(s) < SOON);      // its dream is on, or about to be
const set = (s, e, mode, secs = 1e9) => { e.mode = mode; e.since = s.t; e.till = s.t + secs; };

// Something happened to it today. The same thing twice is one memory, and the stronger. `more` is what the story may
// say about it (story.mjs), and nothing may be said that is not true
function live(s, e, kind, power, more){
  if (e.adult || e.mode === "cocoon") return;
  const had = e.today.find(m => m.kind === kind), part = partOf(s);
  if (!had) e.today.push({ kind, power, n:1, part, day:dayOf(s), ...more });
  else { had.n++; if (power > had.power) Object.assign(had, { power, part }, more); }
}

/* ---- the player ---- */
// a light, let go of just here: the feeder's arm takes a moment to come down
export function feed(s, x, y){
  const weak = s.eyes.find(e => e.mode === "out" && Math.hypot(e.x - x, e.y - y) < e.r + CRUMB); if (weak){ x = weak.x; y = weak.y - weak.r; }      // on its head, then
  if (!s.feeder.have){ say(s, "empty", { x, y }); return false; }
  s.feeder.have--; const m = s.wall + CRUMB, at = { x:clamp(x, m, s.W - m), y:clamp(y, s.top + 12, s.bed - CRUMB - 2), from:s.t, when:s.t + .24 };
  s.feeder.drops.push(at); say(s, "feed", { x:at.x, y:at.y }); return true;
}
// a tap on one of them: hello, and a small shove
export function poke(s, id, x, y){
  const e = s.eyes[id], dx = e.x - x, dy = e.y - y, d = Math.hypot(dx, dy), k = d > 3 ? 1 / d : 0;
  if (e.mode === "egg" || e.mode === "cocoon" || e.mode === "out" || e.mode === "emerge"){ e.vx += dx * k * 70; e.vy += dy * k * 70; e.w += (rnd(s) - .5) * 5; return say(s, "knock", { id }); }
  if (e.mode === "sleep"){ if (due(s, e)) return say(s, "murmur", { id }); e.owl = true; set(s, e, "swim"); }
  e.vx += (dx * k || Math.cos(e.a) * .7) * 125; e.vy += (dy * k || Math.sin(e.a) * .7) * 125;
  if (!sunUp(s)) e.woken = true;
  e.pokes++; if (e.pokes >= 2) live(s, e, "you", 3.1 + .35 * e.pokes, {});
  if (e.mode === "swim"){ e.look = "you"; e.next = Math.ceil(beatOf(s)) + 2; }
  say(s, "poke", { id });
}

/* ---- each eighth of a bar ---- */
function choose(s, e, n){                  // where to look next
  const o = e.friend !== null && s.eyes[e.friend], near = o && awake(o) && Math.hypot(o.x - e.x, o.y - e.y) < 330;
  if (near && rnd(s) < .16){ e.look = "at"; e.at = o.id; e.next = n + 2; return; }
  let r = rnd(s); const w = WAYS.find(w => (r -= e.mind[w]) < 0) || "along", was = e.look;
  e.look = w; e.at = null; e.tilt = between(s, -.3, .3); e.next = n + (e.adult ? 3 : w === "along" ? 3 : 4);
  if (w === "along" && !sunUp(s) && rnd(s) < .4) e.side = -e.side;
  if (w !== was) say(s, "look", { id:e.id, way:w });
}
export const lookAngle = (s, e) => {       // which way that is
  if (e.look === "up") return UP + e.tilt; if (e.look === "down") return DOWN + e.tilt;
  if (e.look === "at" && e.at !== null){ const o = s.eyes[e.at]; return Math.atan2(o.y - e.y, o.x - e.x); }
  const [u, v] = current(s, e.x, e.y); return Math.hypot(u, v) > 7 ? Math.atan2(v, u) + e.tilt * .5 : (e.side > 0 ? 0 : Math.PI) + e.tilt * .5;
};
export const ripe = e => !e.adult && e.pages.length >= PAGES && e.energy >= .4;    // it has a story, and the strength to change
const strongest = (e, all) => all.filter(m => !e.pages.some(p => p.kind === m.kind)).sort((a, b) => b.power - a.power)[0] || null;
export const soFar = e => e.adult ? null : strongest(e, e.today);                   // what it would dream of if night came now
function pageFor(s, e){                    // the strongest thing of the day that is not in its book yet
  const all = [...e.today];
  if (!awake(e) && e.mode !== "out" || e.energy < .3) { if (e.low) all.push({ kind:"hungry", power:4.2, n:1, part:"night", day:dayOf(s) }); }
  else if (awake(e)) all.push({ kind:"moon", power:5, n:1, part:"night", day:dayOf(s), woken:e.woken });
  if (e.mode === "out") all.push({ kind:"hungry", power:6, n:1, part:"night", day:dayOf(s), out:true });
  return strongest(e, all);
}
function eighth(s, k){
  const n = k / 2, bt = n % TURN, whole = k % 2 === 0;
  if (whole) beat(s, n, bt);
  for (const e of s.eyes){
    const c = CAST[e.id];
    if (e.mode === "swim" && (k - c.off) % c.every === 0) pulse(s, e);
    if (whole && e.mode === "swim" && n >= e.next) choose(s, e, n);
    if (whole && e.call && n >= e.call){ e.call = 0; if (awake(e)){ say(s, "name", { id:e.id }); const o = e.friend !== null && s.eyes[e.friend]; if (o && awake(o) && !o.call){ o.back = n + 1; o.caller = e.id; } } }
    if (whole && e.back && n >= e.back){ e.back = 0; if (awake(e)) say(s, "answer", { id:e.id, to:e.caller }); }
  }
}
function beat(s, n, bt){
  const day = dayOf(s);
  if (bt === 0){
    if (n) for (const e of s.eyes){ e.today = []; e.pokes = 0; e.bumps = {}; e.rode = 0; e.low = e.energy < .16; e.owl = e.woken = false; if (e.mode === "out"){ e.energy = .14; set(s, e, "swim"); say(s, "revive", { id:e.id }); } }
    s.eyes.filter(e => e.mode === "cocoon").forEach((e, i) => { e.till = s.t + (8 + 12 * i) * BEAT; });    // one at a time, so that each can be seen and read about
    s.dream = null; s.dreams = []; say(s, "sunrise", { day });
  }
  if (bt > 0 && bt < 8) for (const e of s.eyes) if (e.mode === "sleep" && bt >= 1 + e.id){ set(s, e, "swim"); e.next = n; say(s, "wake", { id:e.id }); }
  if (bt === DAY){ for (const e of s.eyes) e.owl = e.energy >= .3 && rnd(s) < e.nature.owl; say(s, "moonrise", { day }); }
  // to bed, all but the hungry and those who cannot sleep. And nobody, while there is something to sing about
  const grown = s.eyes.every(e => e.adult);
  if (bt > DAY && bt < DAY + 40 && n >= s.party && (s.done || !grown)) for (const e of s.eyes) if (e.mode === "swim" && !e.owl && e.energy >= .3 && bt >= DAY + 1 + (e.id * 3) % 5){ set(s, e, "sleep"); say(s, "sleep", { id:e.id }); }
  if (bt === DAY + 2){
    const who = s.eyes.filter(e => !e.adult && e.mode !== "cocoon" && e.mode !== "egg").map(e => ({ id:e.id, page:pageFor(s, e), power:0 })).filter(d => d.page || ripe(s.eyes[d.id]));
    who.sort((a, b) => (s.eyes[a.id].pages.length - s.eyes[b.id].pages.length) || (a.page ? a.page.power : 0) - (b.page ? b.page.power : 0));      // those who are about to change come last
    const calm = who.findIndex(d => ["swim", "sleep", "out"].includes(s.eyes[d.id].mode)); if (calm > 0) who.unshift(...who.splice(calm, 1));                       // and nobody first who is just jumping for a light
    s.dreams = who.map((d, i) => ({ id:d.id, at:n + i * SLOT, done:false }));
  }
  const d = s.dreams.find(d => !d.done && n >= d.at);
  if (d && !s.dream){ const e = s.eyes[d.id], had = pageFor(s, e), page = had && { ...had };      // a page is written once: what happens later does not change it
    s.dream = { id:d.id, page, from:d.at, grown:false }; say(s, "dream", { id:d.id, page }); }
  // whoever is still up nods off for its dream, and if it is hungry it goes on looking afterwards. Only the moon is seen with an open eye
  for (const d of s.dreams){ const e = s.eyes[d.id]; if (d.done || e.mode !== "swim" || n < d.at - SOON || n >= d.at + GROW) continue;
    const page = s.dream && s.dream.id === d.id ? s.dream.page : pageFor(s, e); if (!page || page.kind !== "moon"){ d.nod = true; set(s, e, "sleep"); say(s, "sleep", { id:e.id }); } }
  if (s.dream){
    const at = n - s.dream.from, e = s.eyes[s.dream.id];
    if (at >= GROW && !s.dream.grown){
      s.dream.grown = true; const p = s.dream.page;
      if (p){ delete p.power; p.v = s.told[p.kind] = (s.told[p.kind] ?? Math.abs(s.seed) % 5) + 1; e.pages.push(p); if (p.kind === "friend" && e.friend === null) e.friend = p.who; say(s, "grow", { id:e.id, page:p, n:e.pages.length }); }
      if (ripe(e)){ set(s, e, "cocoon"); say(s, "cocoon", { id:e.id }); }
    }
    if (at >= SLOT - 1){ const own = s.dreams.find(d => d.id === e.id && !d.done); own.done = true; say(s, "dreamt", { id:e.id }); if (own.nod && e.mode === "sleep" && e.energy < .3) set(s, e, "swim"); s.dream = null; }
  }
  // the sun lets go of a light every other bar. It forms at the surface first
  if (bt < DAY - 2 && bt % 8 === 4){ const x = clamp(s.W * (.1 + .8 * bt / DAY) + between(s, -60, 60), 40, s.W - 130); s.crumbs.push({ id:s.next++, x, y:s.top + 3, vx:0, vy:0, sun:true, hang:s.t + 2 * BEAT, born:s.t, rest:0 }); say(s, "glint", { x, at:bt / DAY }); }
  if (n % 4 === 0 && s.feeder.have < HOLDS){ s.feeder.have++; say(s, "refill", { have:s.feeder.have }); }
  for (const e of s.eyes){
    if ((n + e.id * 3) % 10 === 0 && awake(e) && e.energy < .24) say(s, "whimper", { id:e.id });
    if (e.adult && awake(e) && (n + e.id * 9) % 45 === 0) say(s, "song", { id:e.id });
    if (e.mode === "sleep" && (n + e.id) % 8 === 0) say(s, "hum", { id:e.id });
  }
  if (!s.done && grown && s.eyes.every(e => e.mode === "swim") && n >= s.party && bt % 4 === 0){ s.done = true; s.party = n + ROUND; say(s, "all", { day }); }
}
function pulse(s, e){
  // it goes the way it looks, but does not press against the top or the floor
  const room = e.look === "up" ? clamp((e.y - s.top - 95) / 90, .12, 1) : e.look === "down" ? clamp((s.bed - e.y - 80) / 90, .12, 1) : 1, v = 40 * e.nature.strong * room * (e.look === "you" ? .3 : 1);
  e.vx += Math.cos(e.g) * v; e.vy += Math.sin(e.g) * v; say(s, "pulse", { id:e.id, power:room });
}

/* ---- each step ---- */
// How far it sees. Going along with the water is a dreamy sort of looking, until it has learned that food comes that way
export const sight = e => RANGE * (e.adult ? 1.2 : 1) * (e.look === "along" ? mix(.6, 1, clamp((e.mind.along - .5) / .3, 0, 1)) : 1);
const inBeam = (s, e, c) => { const d = Math.hypot(c.x - e.x, c.y - e.y); return d < sight(e) + e.r && Math.abs(turnTo(e.g, Math.atan2(c.y - e.y, c.x - e.x))) < CONE + .4 * e.r / Math.max(d, 1); };
function seek(s, e){
  if (!wants(e) || e.look === "you" || due(s, e)) return;
  let best = null, near = 1e9; for (const c of s.crumbs){ if (c.hang) continue; const d = Math.hypot(c.x - e.x, c.y - e.y); if (d < near && inBeam(s, e, c)){ best = c; near = d; } }
  if (!best) return;
  e.crumb = best.id; e.way = WAYS.includes(e.look) ? e.look : "along";
  const b = beatOf(s) * 2, go = Math.ceil(b + .5) / 2 * BEAT; set(s, e, "wind", go - s.t); say(s, "see", { id:e.id, way:e.way, crumb:best.id });
}
function jet(s, e, c){
  const [cu, cv] = current(s, e.x, e.y), d = Math.hypot(c.x - e.x, c.y - e.y), secs = .25 + d / 230, sure = s.sure === e.id;
  const x = c.x + (c.vx - cu) * secs, y = c.y + (c.vy - cv) * secs, off = sure ? 0 : (rnd(s) - .5) * 2 * .34 * (1 - e.aim), a = Math.atan2(y - e.y, x - e.x) + off, v = clamp(70 + d * 1.3, 120, 340) * (sure ? 1 : e.nature.strong);
  e.vx = cu + Math.cos(a) * v; e.vy = cv + Math.sin(a) * v; e.g = a; set(s, e, "jet", 1.5); say(s, "jet", { id:e.id, power:v / 340 });
}
function eat(s, e, c){
  s.crumbs.splice(s.crumbs.indexOf(c), 1);
  const out = e.mode === "out", way = out ? null : e.way || (WAYS.includes(e.look) ? e.look : "along"), first = !e.meals;
  e.energy = Math.min(1, e.energy + .42); e.meals++; e.low = false; e.crumb = null; e.r += e.r < 41 ? .35 : 0; if (s.sure === e.id) s.sure = null;
  if (way){                                // it will look there again, and aim better
    const g = .2 * e.nature.keen; for (const w of WAYS) e.mind[w] *= 1 - g; e.mind[way] += g; e.aim += (1 - e.aim) * .22; e.ate[way]++;
    const rival = s.eyes.find(o => o !== e && o.crumb === c.id), saw = e.saw && e.saw.way === way && e.ate[way] === 1 ? e.saw.who : null;
    live(s, e, way, (first ? 6 : c.sun ? 3.4 : 2.2) + (rival ? .4 : 0) + (saw !== null ? .6 : 0) + (e.missed > 1 ? .3 : 0), { alone:c.sun, floor:!!c.rest, far:s.t - c.born > 22 * BEAT, missed:e.missed, rival:rival ? rival.id : null, saw });
    e.missed = 0;
  } else live(s, e, "hungry", 6.5, { out:true, saved:c.sun ? "sun" : "you" });
  set(s, e, "gulp", .6); e.call = Math.ceil(beatOf(s) + .6); say(s, "eat", { id:e.id, way, alone:c.sun, x:c.x, y:c.y, first });
  for (const o of s.eyes) if (o !== e && way && o.mode === "swim" && Math.hypot(o.x - e.x, o.y - e.y) < 250 && rnd(s) < .5 * o.nature.social){ // the others look, and a little of it rubs off
    o.look = "at"; o.at = e.id; o.next = Math.ceil(beatOf(s)) + 2; o.mind[way] += .035; even(o.mind); o.saw = { who:e.id, way }; say(s, "glance", { id:o.id, to:e.id });
  }
}
function move(s, e){
  const c = e.crumb && s.crumbs.find(c => c.id === e.crumb), now = s.t;
  if (e.mode === "egg" && now >= e.till){ set(s, e, "swim"); e.look = "you"; e.next = Math.ceil(beatOf(s)) + 3; e.vy = -95; say(s, "hatch", { id:e.id }); }
  if (e.mode === "cocoon" && now >= e.till){ e.adult = true; e.aim = Math.max(e.aim, .8); e.r += 7; set(s, e, "emerge", 3 * BEAT); s.party = Math.round(beatOf(s)) + SLOT; say(s, "emerge", { id:e.id }); }
  if (e.mode === "emerge" && now >= e.till){ set(s, e, "swim"); e.look = "you"; e.next = Math.ceil(beatOf(s)) + 3; }
  if (e.mode === "gulp" && now >= e.till) set(s, e, "swim");
  if (e.mode === "wind"){ if (!c){ set(s, e, "swim"); say(s, "lost", { id:e.id }); } else if (now >= e.till) jet(s, e, c); }
  if (e.mode === "jet" && now >= e.till){ const again = c && inBeam(s, e, c); set(s, e, "swim"); e.crumb = null; e.missed++; say(s, "miss", { id:e.id }); if (again) seek(s, e); }
  if (e.mode === "swim") seek(s, e);

  // where it looks, and how it is turned: the eye leads and the body comes after it
  const goal = c && (e.mode === "wind" || e.mode === "jet") ? Math.atan2(c.y - e.y, c.x - e.x) : e.mode === "swim" && e.look !== "you" ? lookAngle(s, e) : UP;
  const lean = turnTo(UP, goal), body = e.mode === "jet" ? goal : UP + lean * .7;
  e.w += (turnTo(e.a, body) * (e.mode === "jet" ? 60 : 15) - e.w * (e.mode === "jet" ? 13 : 6)) * STEP; e.a += e.w * STEP;
  const far = turnTo(e.a, goal), to = e.a + clamp(far, -1.32, 1.32); e.g += clamp(turnTo(e.g, to), -9 * STEP, 9 * STEP);

  // the water carries it
  const [u, v] = current(s, e.x, e.y), heavy = e.mode === "out" || e.mode === "egg" ? 46 : e.mode === "sleep" || e.mode === "cocoon" ? clamp((s.top + (s.bed - s.top) * (.5 + .09 * (e.id % 3)) - e.y) * .25, -9, 9) : 0, k = 1 - Math.exp(-STEP * (e.mode === "jet" ? .8 : 1.05));
  e.vx += (u - e.vx) * k; e.vy += (v + heavy - e.vy) * k; e.x += e.vx * STEP; e.y += e.vy * STEP;
  // glass, floor and the top of the water
  const hit = (v, side) => { if (v > 22) say(s, "tunk", { id:e.id, v, side }); };
  if (e.x < s.wall + e.r){ e.x = s.wall + e.r; if (e.vx < 0){ hit(-e.vx, "left"); e.vx *= -.84; e.w += e.vy * .012; e.side = 1; } }
  if (e.x > s.W - s.wall - e.r){ e.x = s.W - s.wall - e.r; if (e.vx > 0){ hit(e.vx, "right"); e.vx *= -.84; e.w -= e.vy * .012; e.side = -1; } }
  if (e.y > s.bed - e.r * .94){ e.y = s.bed - e.r * .94; if (e.vy > 0){ hit(e.vy, "floor"); e.vy *= -.5; } }
  if (e.y < s.top + e.r * .72){ e.y = s.top + e.r * .72; if (e.vy < 0){ if (e.vy < -40) say(s, "splash", { id:e.id, v:-e.vy }); e.vy *= -.45; } }
  // up on the bubbles
  if (awake(e) && s.flow > .5 && Math.abs(e.x - s.horn) < 34 && e.vy < -28){ e.rise -= e.vy * STEP; if (e.rise > .55 * (s.bed - s.top) && !e.rode){ e.rode = 1; const o = s.eyes.find(o => o !== e && awake(o) && Math.hypot(o.x - e.x, o.y - e.y) < 110); live(s, e, "ride", o ? 3.4 : 3, { with:o ? o.id : null }); say(s, "whee", { id:e.id }); } } else e.rise = Math.max(0, e.rise - 90 * STEP);

  // how hungry it is
  if (e.mode !== "egg" && e.mode !== "cocoon" && e.mode !== "emerge" && e.mode !== "out"){
    const was = e.energy; e.energy -= (e.mode === "sleep" ? .4 : 1) * .0105 * STEP * (e.adult ? .8 : 1);
    if (was >= .3 && e.energy < .3) say(s, "hungry", { id:e.id });
    if (was >= .12 && e.energy < .12){ e.low = true; live(s, e, "hungry", 4.2, {}); }
    if (e.energy <= 0){ e.energy = 0; e.crumb = null; set(s, e, "out"); say(s, "out", { id:e.id }); }
  }
}
function meet(s, a, b){                    // like balls on a table
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, gap = a.r + b.r - d; if (gap <= 0) return;
  const nx = dx / d, ny = dy / d, ma = a.r * a.r, mb = b.r * b.r, all = ma + mb; a.x -= nx * gap * mb / all; a.y -= ny * gap * mb / all; b.x += nx * gap * ma / all; b.y += ny * gap * ma / all;
  const v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny; if (v <= 0) return;
  const j = v * 1.92 / all; a.vx -= j * mb * nx; a.vy -= j * mb * ny; b.vx += j * ma * nx; b.vy += j * ma * ny;
  const slip = (a.vx - b.vx) * -ny + (a.vy - b.vy) * nx; a.w += slip * .014; b.w += slip * .014;
  if (v < 16) return; say(s, "bump", { a:a.id, b:b.id, v, x:a.x + nx * a.r, y:a.y + ny * a.r });
  if (!awake(a) || !awake(b)) return;
  for (const [e, o] of [[a, b], [b, a]]){ const n = e.bumps[o.id] = (e.bumps[o.id] || 0) + 1; if (n === 4 && e === a) say(s, "pals", { a:a.id, b:b.id }); if (n >= 4 || v > 165) live(s, e, "friend", 2.2 + .3 * Math.min(n, 6) + (v > 165 ? 1 : 0), { who:o.id, bumps:n }); }
}
function step(s){
  s.t += STEP; const k = Math.floor(beatOf(s) * 2 + 1e-6);
  while (s.k < k) eighth(s, ++s.k);
  s.flow += ((sunUp(s) ? 1 : 0) - s.flow) * (1 - Math.exp(-STEP / (sunUp(s) ? 1.1 : 1.3)));
  const f = s.feeder; while (f.drops.length && s.t >= f.drops[0].when){ const d = f.drops.shift(); s.crumbs.push({ id:s.next++, x:d.x, y:d.y, vx:0, vy:0, sun:false, hang:0, born:s.t, rest:0 }); say(s, "drop", { x:d.x, y:d.y }); }
  for (const c of s.crumbs){
    if (c.hang){ if (s.t < c.hang) continue; c.hang = 0; say(s, "plip", { x:c.x }); }
    const [u, v] = current(s, c.x, c.y), k = 1 - Math.exp(-STEP * 3);
    if (c.y >= s.bed - CRUMB){ c.y = s.bed - CRUMB; c.vx *= .9; c.vy = Math.min(0, c.vy); if (!c.rest){ c.rest = s.t; say(s, "settle", { x:c.x }); } } else { c.vx += (u - c.vx) * k; c.vy += (v + 23 - c.vy) * k; }
    // a light that somebody lets go of for one that has fainted finds its way to it
    if (!c.sun) for (const e of s.eyes){ const dx = e.x - c.x, dy = e.y - c.y, d = Math.hypot(dx, dy) || 1; if (e.mode === "out" && d < 170){ c.vx += (dx / d * 90 - c.vx) * k * 3; c.vy += (dy / d * 90 - c.vy) * k * 3; } }
    c.x = clamp(c.x + c.vx * STEP, s.wall + CRUMB, s.W - s.wall - CRUMB); c.y = Math.max(s.top + 4, c.y + c.vy * STEP);
  }
  const old = s.crumbs.filter(c => c.rest && s.t - c.rest > 60 * BEAT || s.t - c.born > 150 * BEAT); if (old.length){ s.crumbs = s.crumbs.filter(c => !old.includes(c)); for (const c of old) say(s, "fade", { x:c.x, y:c.y }); }
  for (const e of s.eyes) move(s, e);
  for (let i = 0; i < s.eyes.length; i++) for (let j = i + 1; j < s.eyes.length; j++) meet(s, s.eyes[i], s.eyes[j]);
  for (const e of s.eyes) for (const c of [...s.crumbs]){
    if (c.hang) continue; const dx = c.x - e.x, dy = c.y - e.y, d = Math.hypot(dx, dy) || .01; if (d > e.r + CRUMB) continue;
    // it only eats what it looks at. Anything else bounces off the side of its head
    if (e.mode === "out" || awake(e) && (c.id === e.crumb || wants(e) && e.look !== "you" && Math.abs(turnTo(e.g, Math.atan2(dy, dx))) < .95)){ eat(s, e, c); continue; }
    const nx = dx / d, ny = dy / d, v = (c.vx - e.vx) * nx + (c.vy - e.vy) * ny; c.x = e.x + nx * (e.r + CRUMB); c.y = Math.min(s.bed - CRUMB, e.y + ny * (e.r + CRUMB)); if (v < 0){ c.vx -= 1.6 * v * nx; c.vy -= 1.6 * v * ny; if (v < -14) say(s, "bonk", { id:e.id, v:-v }); }
  }
}
export function advance(s, seconds){
  s.over += seconds; while (s.over >= STEP - 1e-9){ s.over -= STEP; step(s); }
  const out = s.said; s.said = []; return out;
}
