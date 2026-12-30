// What happens in the tank, and nothing about how it looks or sounds.
//
// Everything that happens to an eyeball by day may become a page of its story. At night it dreams the
// strongest thing of the day, and the page changes its body. With three pages it goes into a cocoon, and at
// sunrise it comes out as what its story made of it. (In TTDB-RFC-0008's words: the pages are its instars,
// the book is the imaginal seed, the cocoon is pupation and the sunrise is eclosion. Here nobody writes the
// seed first. It is what happened.)
//
// Where it looks for its food it learns from its own looking (learn.mjs): by day it hopes, looks, and keeps count,
// and at night it sleeps on it. When all five have grown up they have children (family.mjs), and when they have lived
// through a year they find out what they can be to each other (together.mjs).
//
// advance(s, seconds) moves the tank on in steps of 1/60 s and returns what happened, in order. The state is
// plain data: it can be saved as JSON, and the same seed and the same taps always give the same lives.
import { UNSURE, testimony, fold, doubts, planOf, shares } from "./learn.mjs"; import { BIRTH, BUD, CALM, CAP, FULL, LIFE, SEED, SINK, SPARE, bear, founder, gift, hand, leaving, opens, pairs, settle, star, sunrise } from "./family.mjs"; import { asks, busy, carry, closes, cradle, dreamOfAll, feast, fresh, greet, hatches, hello, lead, part, social, throbs, together, tonight } from "./together.mjs";
export const BPM = 90, BEAT = 60 / BPM, DAY = 64, TURN = 2 * DAY, STEP = 1 / 60;   // the sun is up for DAY beats, and then the moon
export const WAYS = ["up", "along", "down"], GIFTS = ["friend", "ride", "moon", "hungry", "you"], PAGES = 3;
export const SLOT = 12, GROW = 9, SOON = 4, ROUND = 22;                                       // a dream takes 12 beats, and changes the body at the ninth. It nods off 4 beats before
export const RANGE = 230, CONE = .38, CRUMB = 7, HOLDS = 3;                        // how far and how wide they see; how big a light is; what the feeder holds
const LIVES = { up:.34, along:.47, down:.68 }, HOLD = 34;                                  // how deep each kind of body lives, from where its own way of looking sees most; and how well it holds its place against the water
const TAU = Math.PI * 2, UP = -Math.PI / 2, DOWN = Math.PI / 2;

// who hatches: `every` and `off` are when each one pulses, in eighths, so that together they make a rhythm
export const CAST = [
  { name:"Loola", every:6, off:0 }, { name:"Beebo", every:8, off:2 }, { name:"Moowa", every:12, off:4 }, { name:"Zeezo", every:5, off:1 }, { name:"Nonny", every:10, off:3 },
];

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
export const turnTo = (a, b) => ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;   // the short way round from one angle to another
export function rnd(s){ s.r = (s.r + 0x6D2B79F5) | 0; let t = Math.imul(s.r ^ s.r >>> 15, 1 | s.r); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
export const between = (s, a, b) => a + (b - a) * rnd(s);

// (so many small steps do not add up exactly, and a day must not begin a step late)
export const beatOf = s => s.t / BEAT + 1e-7, dayOf = s => Math.floor(beatOf(s) / TURN) + 1, inTurn = s => beatOf(s) % TURN, sunUp = s => inTurn(s) < DAY;
const PARTS = [[18, "morning"], [44, "noon"], [DAY, "evening"], [TURN, "night"]], partOf = s => PARTS.find(([to]) => inTurn(s) < to)[1];
export const say = (s, type, more) => s.said.push({ type, t:s.t, ...more });
// somebody in the tank, by number; and somebody who is in it, or was
export const who = (s, id) => s.eyes.find(e => e.id === id), known = (s, id) => who(s, id) || s.gone.find(e => e.id === id);
export const snap = e => ({ id:e.id, name:e.name, cap:e.cap, iris:e.iris }), other = p => [p.who, p.saw, p.rival, p.with].find(v => v !== null && v !== undefined);      // enough of one to tell a story about it when it is gone; and who else is in a story

/* One of them, with whatever is different about it. `cap` and `iris` are which of the five it has its colour and its eye from */
export const sprout = (id, more) => ({ id, name:"", cap:0, iris:0, mark:0, big:1, gen:0, from:null, kids:[], born:1, every:8, off:0, seat:[.5, .5], x:0, y:0, vx:0, vy:0, r:27, a:UP, w:0, g:UP, side:1,
  nature:{ keen:1, strong:1, social:1, owl:0, patient:8 }, bias:{ up:.28, along:.44, down:.28 }, hope:{ up:UNSURE, along:UNSURE, down:UNSURE }, doubt:{}, plan:null, vain:0, act:null, log:[], last:[], tally:{ up:[0, 0, 0], along:[0, 0, 0], down:[0, 0, 0] }, learnt:null,
  aim:.3, energy:.55, meals:0, mode:"egg", since:0, till:0, look:"up", at:null, tilt:0, next:0, crumb:null, way:null, today:[], pages:[], ate:{ up:0, along:0, down:0 }, bumps:{}, pokes:0, friend:null, rise:0, rode:0, low:false, owl:false, woken:false, missed:0, saw:null,
  adult:false, form:null, grew:0, leave:null, old:false, bud:0, mate:null, call:0, back:0, caller:null, trust:{}, favours:[], asked:0, ...more });

function shape(s, W, H){ s.W = W; s.H = H; s.top = 96; s.bed = H - 58; s.wall = 12; s.horn = W - 66; }
export function newTank({ seed = 1, W = 960, H = 600 } = {}){
  const s = { v:3, seed, r:seed | 0, t:0, k:-1, flow:0, over:0, next:1, ids:CAST.length, no:0, said:[], eyes:[], gone:[], crumbs:[], feeder:{ have:HOLDS, drops:[] }, births:[], dreams:[], dream:null, sure:null, told:{}, names:Object.fromEntries(CAST.map(c => [c.name, 1])), season:"spring", fam:null, past:[], done:false, party:0, ...fresh() };
  shape(s, W, H);
  CAST.forEach((c, id) => {
    const nature = { keen:between(s, .8, 1.25), strong:between(s, .88, 1.14), social:between(s, .5, 1.5), owl:between(s, 0, .16), patient:Math.floor(between(s, 6, 11)) }, lean = [rnd(s), rnd(s), rnd(s)];
    s.eyes.push(sprout(id, { ...founder(id, c), x:W * (.18 + .15 * id) + between(s, -20, 20), y:s.bed - 20, r:27 + between(s, -1.5, 1.5), side:rnd(s) < .5 ? -1 : 1, nature, bias:even({ up:.2 + .1 * lean[0], along:.44 + .1 * lean[1], down:.2 + .1 * lean[2] }), energy:between(s, .5, .6), till:(4 + 2 * id) * BEAT }));
  });
  return s;
}
export function even(m){ const all = m.up + m.along + m.down; for (const w of WAYS) m[w] /= all; return m; }
// the window changed: everybody keeps their place in the water
export function fit(s, W, H){
  if (s.W === W && s.H === H) return; const { W:w, top, bed } = s; shape(s, W, H);
  for (const o of [...s.eyes, ...s.crumbs, ...s.eggs, ...(s.one ? [s.one] : [])]){ if (o.x === undefined) continue; if (o.to) o.to *= W / w; o.x *= W / w; o.y = s.top + (o.y - top) * (s.bed - s.top) / (bed - top); }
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
export const set = (s, e, mode, secs = 1e9) => { e.mode = mode; e.since = s.t; e.till = s.t + secs; };

/* Which body its story makes: by where it hopes for its food, and by what the story says of it. What it was told counts for more
   than what it saw, for it was told that first */
const pull = (e, w) => { const p = e.pages.find(p => p.kind === w); return e.hope[w] / 255 + (p ? p.told ? .35 : .3 : 0); };
export const bodyFor = e => e.form || ["along", "up", "down"].reduce((a, b) => pull(e, b) > pull(e, a) ? b : a);

/* ---- learning: hope, look, keep count, sleep on it ---- */
// A look is over, and what came of it goes into the log. When a plan has failed too often in a row, that is enough of it for today
function close(s, e, cut = false){
  if (!e.act) return; const q = testimony(e.act, cut); e.act = null; s.trial?.deal(q); e.log.push(q); e.last.push([q.way, q.v]); if (e.last.length > 10) e.last.shift();
  if (!q.plan || e.plan !== q.way || q.v < 0) return; if (q.v) e.vain = 0; else if (++e.vain >= (s.trial?.patience ?? e.nature.patient)){ q.quit = true; say(s, "giveup", { id:e.id, way:e.plan, n:e.vain }); e.plan = null; e.vain = 0; }
}
function sleepOn(s, e){
  close(s, e, true); if (!e.log.length) return; const was = e.hope, had = e.doubt;
  e.hope = fold(was, e.log, s.trial?.rule); e.doubt = doubts(had, e.log); for (const q of e.log) if (q.of === undefined && q.v >= 0){ const t = e.tally[q.way]; t[0]++; t[1] += q.v; if (q.got){ t[2]++; e.aim += (1 - e.aim) * .22 * e.nature.keen; } }
  say(s, "fold", { id:e.id, was, had, log:e.log }); e.log = [];          // with the log, so that anybody can work it out again
}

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
  const e = who(s, id); if (!e || e.mode === "rise") return; if (awake(e) || e.mode === "out" || e.mode === "one") hello(s, e); if (e.mode === "one") return greet(s, e, x, y); const dx = e.x - x, dy = e.y - y, d = Math.hypot(dx, dy), k = d > 3 ? 1 / d : 0;
  if (e.mode === "egg" || e.mode === "cocoon" || e.mode === "out" || e.mode === "emerge"){ e.vx += dx * k * 70; e.vy += dy * k * 70; e.w += (rnd(s) - .5) * 5; return say(s, "knock", { id }); }
  if (e.mode === "sleep"){ if (due(s, e)) return say(s, "murmur", { id }); e.owl = true; set(s, e, "swim"); }
  e.vx += (dx * k || Math.cos(e.a) * .7) * 125; e.vy += (dy * k || Math.sin(e.a) * .7) * 125;
  if (!sunUp(s)) e.woken = true;
  e.pokes++; if (e.pokes >= 2) live(s, e, "you", 3.1 + .35 * e.pokes, {});
  if (e.mode === "swim" && e.mate === null){ close(s, e, true); e.look = "you"; e.next = Math.ceil(beatOf(s)) + 2; }
  say(s, "poke", { id });
}

/* ---- each eighth of a bar ---- */
function choose(s, e, n){                  // where to look next
  close(s, e); if (e.mate !== null){ e.look = "at"; e.at = e.mate; e.next = n + 2; return; } if (s.share && asks(s, e, n)) return;
  const o = e.friend !== null && who(s, e.friend), near = o && awake(o) && Math.hypot(o.x - e.x, o.y - e.y) < 330;
  if (near && rnd(s) < .16){ e.look = "at"; e.at = o.id; e.next = n + 2; return; }
  const part = shares(e.plan, e.bias), was = e.look; let r = rnd(s); const w = WAYS.find(w => (r -= part[w]) < 0) || "along";
  e.look = w; e.at = null; e.tilt = between(s, -.3, .3); e.next = n + (e.adult ? 3 : w === "along" ? 3 : 4); e.act = { way:w, n, hope:e.hope[w], plan:w === e.plan, saw:false, got:false };
  if (w === "along" && !sunUp(s) && rnd(s) < .4) e.side = -e.side;
  if (w !== was) say(s, "look", { id:e.id, way:w });
}
export const lookAngle = (s, e) => {       // which way that is
  if (e.look === "up") return UP + e.tilt; if (e.look === "down") return DOWN + e.tilt;
  const o = e.look === "at" && e.at !== null && who(s, e.at); if (o) return Math.atan2(o.y - e.y, o.x - e.x);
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
// a page is written once, and what happens later does not change it. It says who it was, for it may be told when they are gone
function write(s, e){ const had = pageFor(s, e); if (!had) return null; const o = other(had), q = o === undefined ? null : known(s, o); return { ...had, by:snap(e), o:q ? snap(q) : null, told:0 }; }
function eighth(s, k){
  const n = k / 2, bt = n % TURN, whole = k % 2 === 0;
  if (whole) beat(s, n, bt); if (s.one) throbs(s, k);
  for (const e of s.eyes){
    const q = s.hands.length ? lead(s, e) : e; if (e.mode === "swim" && (k - q.off) % q.every === 0) pulse(s, e);      // those who hold hands swim to one beat
    if (whole && e.mode === "swim" && n >= e.next) choose(s, e, n);
    if (whole && e.call && n >= e.call){ e.call = 0; if (awake(e)){ say(s, "name", { id:e.id }); const o = e.friend !== null && who(s, e.friend); if (o && awake(o) && !o.call){ o.back = n + 1; o.caller = e.id; } } }
    if (whole && e.back && n >= e.back){ e.back = 0; if (awake(e)) say(s, "answer", { id:e.id, to:e.caller }); }
  }
}
const toBed = (s, e) => { set(s, e, "sleep"); say(s, "sleep", { id:e.id }); sleepOn(s, e); };
function beat(s, n, bt){
  const day = dayOf(s);
  if (bt === 0){
    if (n) for (const e of s.eyes){ sleepOn(s, e); e.today = []; e.pokes = 0; e.bumps = {}; e.rode = 0; e.low = e.energy < .16; e.owl = e.woken = false; e.mate = null; e.plan = e.form || planOf(e.hope, e.doubt); e.vain = 0; if (e.mode === "out"){ e.energy = .14; set(s, e, "swim"); say(s, "revive", { id:e.id }); } }
    const all = s.one && s.one.mode === "cocoon" ? 20 : 0; s.eyes.filter(e => e.mode === "cocoon").forEach((e, i) => { e.till = s.t + (8 + all + 12 * i) * BEAT; }); if (n) hatches(s);    // one at a time, so that each can be seen and read about
    s.dream = null; s.dreams = []; s.births = []; if (s.done && !s.fam) settle(s); if (s.fam) sunrise(s, day); if (s.fam && s.fam.years && !s.share) s.share = day; say(s, "sunrise", { day });
  }
  if (bt > 0 && bt < 8) s.eyes.forEach((e, i) => { if (e.mode === "sleep" && bt >= 1 + i % 7){ set(s, e, "swim"); e.next = n; say(s, "wake", { id:e.id }); } });
  // in the evening the old go, and those who have something to spare find each other
  const what = tonight(s); if (what === "ring" && bt === DAY - 7) closes(s, n); if (s.fam && !what && (bt === DAY - 17 || bt === DAY - 8)) leaving(s, bt === DAY - 8);
  if (s.fam && !what && bt === DAY - 7){ const here = s.eyes.filter(e => e.mode !== "rise"), dreamers = here.filter(e => !e.adult && e.mode !== "cocoon").length + (s.one ? 1 : 0); s.births = pairs(s, Math.min(2, CAP - here.length, Math.floor((DAY - 2 - SLOT * dreamers) / BIRTH))); s.births.forEach((p, i) => { p.at = n + 9 + i * BIRTH; }); }
  if (bt === DAY){ for (const e of s.eyes) e.owl = e.energy >= .3 && rnd(s) < e.nature.owl + .5 * gift(e, "moon"); say(s, "moonrise", { day }); }
  // to bed, all but the hungry and those who cannot sleep. And nobody, while there is something to sing about
  const grown = s.eyes.every(e => e.adult);
  if (bt > DAY && bt < DAY + 40 && n >= s.party && (s.done || !grown)) for (const e of s.eyes) if (e.mode === "swim" && !e.owl && e.mate === null && e.energy >= .3 && bt >= DAY + 1 + (e.id * 3) % 5) toBed(s, e);
  if (bt === DAY + 2){
    const list = s.eyes.filter(e => !e.adult && e.mode !== "cocoon" && e.mode !== "egg").map(e => ({ id:e.id, page:pageFor(s, e), power:0 })).filter(d => d.page || ripe(who(s, d.id)));
    list.sort((a, b) => (who(s, a.id).pages.length - who(s, b.id).pages.length) || (a.page ? a.page.power : 0) - (b.page ? b.page.power : 0));      // those who are about to change come last
    const calm = list.findIndex(d => ["swim", "sleep", "out"].includes(who(s, d.id).mode)); if (calm > 0) list.unshift(...list.splice(calm, 1));                       // and nobody first who is just jumping for a light
    const all = s.one && dreamOfAll(s), wait = !s.one ? 0 : s.one.mode === "ring" ? 14 : s.one.mode === "rise" ? 20 : 0; if (all) list.push(all);
    s.dreams = list.map((d, i) => ({ id:d.id, at:n + wait + s.births.length * BIRTH + i * SLOT, done:false, ...(d.all ? { all:true, page:d.page, caught:d.caught, most:d.most } : {}) }));
  }
  const p = s.births.find(p => !p.done && n >= p.at); if (p) birth(s, p, n - p.at, n);
  const d = s.dreams.find(d => !d.done && n >= d.at);
  if (d && !s.dream){ const e = who(s, d.id), page = d.all ? d.page : write(s, e); s.dream = { id:d.id, page, from:d.at, grown:false, ...(d.all ? { all:true } : {}) }; say(s, "dream", { id:d.id, page, ...(d.all ? { all:true, caught:d.caught } : {}) }); }
  // whoever is still up nods off for its dream, and if it is hungry it goes on looking afterwards. Only the moon is seen with an open eye
  for (const d of s.dreams){ const e = who(s, d.id); if (d.done || e.mode !== "swim" || n < d.at - SOON || n >= d.at + GROW) continue;
    const page = s.dream && s.dream.id === d.id ? s.dream.page : pageFor(s, e); if (!page || page.kind !== "moon"){ d.nod = true; toBed(s, e); } }
  if (s.dream){
    const at = n - s.dream.from, e = who(s, s.dream.id);
    if (at >= GROW && !s.dream.grown){
      s.dream.grown = true; const p = s.dream.page;
      if (s.dream.all) carry(s, s.dream); else if (p){ delete p.power; p.no = ++s.no; p.v = s.told[p.kind] = (s.told[p.kind] ?? Math.abs(s.seed) % 5) + 1; e.pages.push(p); if (p.kind === "friend") e.friend = p.who; say(s, "grow", { id:e.id, page:p, n:e.pages.length }); }
      if (ripe(e)){ sleepOn(s, e); set(s, e, "cocoon"); say(s, "cocoon", { id:e.id }); }
    }
    if (at >= SLOT - 1){ const own = s.dreams.find(d => d.id === e.id && !d.done); own.done = true; say(s, "dreamt", { id:e.id }); if (own.nod && e.mode === "sleep" && e.energy < .3) set(s, e, "swim"); s.dream = null; }
  }
  // the sun lets go of a light every other bar, and more often when there are families to feed. It forms at the surface first
  if (bt < DAY - 2 && (s.fam ? bt % 16 === 4 || bt % 16 === 9 || bt % 16 === 14 : bt % 8 === 4)){ const x = clamp(s.W * (.1 + .8 * bt / DAY) + between(s, -60, 60), 40, s.W - 130); s.crumbs.push({ id:s.next++, x, y:s.top + 3, vx:0, vy:0, sun:true, hang:s.t + 2 * BEAT, shut:opens(s), born:s.t, rest:0 }); say(s, "glint", { x, at:bt / DAY }); }
  if (n % 4 === 0 && s.feeder.have < HOLDS){ s.feeder.have++; say(s, "refill", { have:s.feeder.have }); }
  for (const e of s.eyes){
    if ((n + e.id * 3) % 10 === 0 && awake(e) && e.energy < .24) say(s, "whimper", { id:e.id });
    if (e.adult && awake(e) && e.mate === null && (n + e.id * 9) % (s.fam ? 90 : 45) === 0) say(s, "song", { id:e.id });
    if (e.mode === "sleep" && (n + e.id) % 8 === 0) say(s, "hum", { id:e.id });
  }
  if (!s.done && grown && s.eyes.every(e => e.mode === "swim") && n >= s.party && bt % 4 === 0){ s.done = true; s.party = n + ROUND; say(s, "all", { day }); }
  if (s.share) social(s, n, bt);
}
// Two of them, and then three: one says the first half of the name and the other the second, the child says all of it, and is told a story by each
function birth(s, p, q, n){
  const a = who(s, p.a), b = who(s, p.b), c = p.child === null ? null : who(s, p.child), end = () => { p.done = true; for (const e of [a, b, c]) if (e){ e.mate = null; e.next = n; } };
  if (!a || !b || !c && (!awake(a) || !awake(b))) return end();
  if (q === 1 || q === 2) say(s, "half", { id:q === 1 ? p.first : p.last, part:q - 1, cap:who(s, p.first).cap, iris:who(s, p.last).iris });
  if (q === 3 && !c){ const c = bear(s, p, a, b); cradle(s, c, a, b); say(s, "born", { id:c.id, a:p.first, b:p.last }); }
  if (c && (q === 9 || q === 14)){ const from = who(s, q === 9 ? p.first : p.last), page = hand(s, from, c); if (page) say(s, "tell", { id:from.id, to:c.id, page }); }
  if (q >= BIRTH - 1) end();
}
function pulse(s, e){
  // it goes the way it looks, but does not press against the top or the floor
  const room = e.look === "up" ? clamp((e.y - s.top - 95) / 90, .12, 1) : e.look === "down" ? clamp((s.bed - e.y - 80) / 90, .12, 1) : 1, v = 40 * e.nature.strong * room * (e.look === "you" || e.mate !== null ? .3 : e.look === "up" ? 1 + .3 * gift(e, "ride") : 1);
  e.vx += Math.cos(e.g) * v; e.vy += Math.sin(e.g) * v; say(s, "pulse", { id:e.id, power:room });
}

/* ---- each step ---- */
// How far it sees. Going along with the water is a dreamy sort of looking, until it has learned that food comes that way, or when the
// water is still. A grown one sees best where its body was made for looking
const heeds = e => clamp((e.hope.along - UNSURE) / 64, 0, 1);
export const sight = (e, still = false, heed = heeds(e)) => RANGE * (e.adult ? 1.2 : 1) * (e.look === "along" && !still ? mix(.6, 1, heed) : 1) * (e.form ? e.form === e.look ? 1.25 : .8 : 1) * (1 + .18 * gift(e, "hungry")) * mix(1, e.big, .5);
const inBeam = (s, e, c) => { const d = Math.hypot(c.x - e.x, c.y - e.y); return d < sight(e, s.season === "autumn", s.trial ? 0 : undefined) + e.r && Math.abs(turnTo(e.g, Math.atan2(c.y - e.y, c.x - e.x))) < CONE + .4 * e.r / Math.max(d, 1); };
function seek(s, e){
  const hungry = wants(e); if (e.look === "you" || e.mate !== null || s.share && busy(s, e.id) || due(s, e) || !hungry && (!e.act || e.act.saw)) return;
  let best = null, near = 1e9; for (const c of s.crumbs){ if (c.hang || c.shut) continue; const d = Math.hypot(c.x - e.x, c.y - e.y); if (d < near && inBeam(s, e, c)){ best = c; near = d; } }
  if (!best) return; if (e.act) e.act.saw = true; if (!hungry) return;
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
  e.energy = Math.min(1, e.energy + .42); e.meals++; e.low = false; e.crumb = null; e.r += !e.gen && e.r < 41 ? .35 : 0; if (s.sure === e.id) s.sure = null;
  if (way){
    e.ate[way]++; const q = e.act; if (q){ q.saw = q.got = true; const t = e.tally[q.way]; if (!e.learnt && q.plan && t[1] >= 2){ e.learnt = { day:dayOf(s), way:q.way, n:t[0], saw:t[1] }; say(s, "learnt", { id:e.id, way:q.way }); } }      // it hoped for this, for it had slept on what it had seen, and here it is
    const rival = s.eyes.find(o => o !== e && o.crumb === c.id), saw = e.saw && e.saw.way === way && e.ate[way] === 1 ? e.saw.who : null;
    live(s, e, way, (first ? 6 : c.sun ? 3.4 : 2.2) + (rival ? .4 : 0) + (saw !== null ? .6 : 0) + (e.missed > 1 ? .3 : 0), { alone:c.sun, floor:!!c.rest, far:s.t - c.born > 22 * BEAT, missed:e.missed, rival:rival ? rival.id : null, saw });
    e.missed = 0;
  } else live(s, e, "hungry", 6.5, { out:true, saved:c.sun ? "sun" : "you" });
  set(s, e, "gulp", .6); e.call = Math.ceil(beatOf(s) + .6); say(s, "eat", { id:e.id, way, alone:c.sun, x:c.x, y:c.y, first });
  for (const o of s.eyes) if (o !== e && way && o.mode === "swim" && o.mate === null && Math.hypot(o.x - e.x, o.y - e.y) < 250 && rnd(s) < .5 * o.nature.social){ // the others look, and that is evidence too, if not as good as their own
    close(s, o, true); o.look = "at"; o.at = e.id; o.next = Math.ceil(beatOf(s)) + 2; o.saw = { who:e.id, way }; o.log.push({ n:Math.floor(beatOf(s)), way, hope:o.hope[way], plan:false, v:1, got:false, of:e.id }); say(s, "glance", { id:o.id, to:e.id });
  }
}
function move(s, e){
  const c = e.crumb && s.crumbs.find(c => c.id === e.crumb), now = s.t;
  if (e.mode === "rise") return away(s, e, now); if (e.mode === "one") return part(s, e);
  if (e.mode === "egg" && now >= e.till){ set(s, e, "swim"); e.look = "you"; e.next = Math.ceil(beatOf(s)) + 3; e.vy = -95; say(s, "hatch", { id:e.id }); }
  if (e.mode === "cocoon" && now >= e.till){ e.plan = e.form = bodyFor(e); e.adult = true; e.grew = beatOf(s); e.leave = s.fam ? dayOf(s) + LIFE : null; e.aim = Math.max(e.aim, .8); if (!e.gen) e.r += 7; set(s, e, "emerge", 3 * BEAT); s.party = Math.round(beatOf(s)) + SLOT; say(s, "emerge", { id:e.id }); }
  if (e.mode === "emerge" && now >= e.till){ set(s, e, "swim"); e.look = "you"; e.next = Math.ceil(beatOf(s)) + 3; }
  if (e.mode === "gulp" && now >= e.till) set(s, e, "swim");
  if (e.mode === "wind"){ if (!c){ set(s, e, "swim"); say(s, "lost", { id:e.id }); } else if (now >= e.till) jet(s, e, c); }
  if (e.mode === "jet" && now >= e.till){ const again = c && inBeam(s, e, c); set(s, e, "swim"); e.crumb = null; e.missed++; say(s, "miss", { id:e.id }); if (again) seek(s, e); }
  if (e.mode === "swim") seek(s, e);
  if (e.gen) e.r += ((e.adult ? 34 : e.born === dayOf(s) && !e.meals ? 15 : 23) * e.big + Math.min(4, e.meals * .35) - e.r) * STEP * (e.mode === "emerge" ? 1.6 : .12);      // the children start small

  // where it looks, and how it is turned: the eye leads and the body comes after it
  const goal = c && (e.mode === "wind" || e.mode === "jet") ? Math.atan2(c.y - e.y, c.x - e.x) : e.mode === "swim" && e.look !== "you" ? lookAngle(s, e) : UP;
  const lean = turnTo(UP, goal), body = e.mode === "jet" ? goal : UP + lean * .7;
  e.w += (turnTo(e.a, body) * (e.mode === "jet" ? 60 : 15) - e.w * (e.mode === "jet" ? 13 : 6)) * STEP; e.a += e.w * STEP;
  const far = turnTo(e.a, goal), to = e.a + clamp(far, -1.32, 1.32); e.g += clamp(turnTo(e.g, to), -9 * STEP, 9 * STEP);

  // the water carries it
  const [u, v] = current(s, e.x, e.y), heavy = e.mode === "out" || e.mode === "egg" ? 46 : e.mode === "sleep" || e.mode === "cocoon" ? clamp((s.top + (s.bed - s.top) * (.5 + .09 * (e.id % 3)) - e.y) * .25, -9, 9) : e.form && e.mate === null ? clamp((s.top + (s.bed - s.top) * LIVES[e.form] - e.y) * .4, -HOLD, HOLD) : 0, k = 1 - Math.exp(-STEP * (e.mode === "jet" ? .8 : 1.05));
  e.vx += (u - e.vx) * k; e.vy += (v + heavy - e.vy) * k; if (e.mate !== null) toward(s, e, who(s, e.mate)); e.x += e.vx * STEP; e.y += e.vy * STEP;
  // glass, floor and the top of the water
  const hit = (v, side) => { if (v > 22) say(s, "tunk", { id:e.id, v, side }); };
  if (e.x < s.wall + e.r){ e.x = s.wall + e.r; if (e.vx < 0){ hit(-e.vx, "left"); e.vx *= -.84; e.w += e.vy * .012; e.side = 1; } }
  if (e.x > s.W - s.wall - e.r){ e.x = s.W - s.wall - e.r; if (e.vx > 0){ hit(e.vx, "right"); e.vx *= -.84; e.w -= e.vy * .012; e.side = -1; } }
  if (e.y > s.bed - e.r * .94){ e.y = s.bed - e.r * .94; if (e.vy > 0){ hit(e.vy, "floor"); e.vy *= -.5; } }
  if (e.y < s.top + e.r * .72){ e.y = s.top + e.r * .72; if (e.vy < 0){ if (e.vy < -40) say(s, "splash", { id:e.id, v:-e.vy }); e.vy *= -.45; } }
  // up on the bubbles
  if (awake(e) && s.flow > .5 && Math.abs(e.x - s.horn) < 34 && e.vy < -28){ e.rise -= e.vy * STEP; if (e.rise > .55 * (s.bed - s.top) && !e.rode){ e.rode = 1; const o = s.eyes.find(o => o !== e && awake(o) && Math.hypot(o.x - e.x, o.y - e.y) < 110); live(s, e, "ride", o ? 3.4 : 3, { with:o ? o.id : null }); say(s, "whee", { id:e.id }); } } else e.rise = Math.max(0, e.rise - 90 * STEP);

  // how hungry it is. What a grown one has to spare goes into a bud
  if (e.mode !== "egg" && e.mode !== "cocoon" && e.mode !== "emerge" && e.mode !== "out"){
    const was = e.energy; e.energy -= (e.mode === "sleep" ? .4 : 1) * .0105 * STEP * (e.adult ? .8 : 1) * mix(1, e.big, .8);
    if (s.fam && e.adult && e.bud < FULL && e.energy > SPARE){ const d = Math.min(e.energy - SPARE, .05 * STEP), had = e.bud; e.energy -= d; e.bud = Math.min(FULL, e.bud + d / BUD); if (had < 1 && e.bud >= 1) say(s, "bud", { id:e.id }); else if (Math.floor(e.bud * 2) > Math.floor(had * 2)) say(s, "swell", { id:e.id }); }
    if (was >= .3 && e.energy < .3) say(s, "hungry", { id:e.id });
    if (was >= .12 && e.energy < .12){ e.low = true; live(s, e, "hungry", 4.2, {}); }
    if (e.energy <= 0){ close(s, e, true); e.energy = 0; e.crumb = null; set(s, e, "out"); say(s, "out", { id:e.id }); }
  }
}
// two who mean to have a child swim to each other, and leave room for it between them
function toward(s, e, o){ if (!o) return; const dx = o.x - e.x, dy = o.y - e.y, d = Math.hypot(dx, dy) || 1, gap = e.adult && o.adult ? 64 : 14, v = clamp((d - e.r - o.r - gap) * 1.6, -60, 150), k = STEP * 2.6; e.vx += (dx / d * v - e.vx) * k; e.vy += (dy / d * v - e.vy) * k; }
// an old one goes up: out of the water, past the wheel, and in among the stars
function away(s, e, now){ e.vx *= 1 - STEP; e.vy += (-(e.y + 120) / Math.max(.3, e.till - now) - e.vy) * STEP * 3; e.x += e.vx * STEP + Math.sin((now - e.since) * 1.7) * 14 * STEP; e.y += e.vy * STEP; e.w += (turnTo(e.a, UP) * 15 - e.w * 6) * STEP; e.a += e.w * STEP; e.g += clamp(turnTo(e.g, UP), -9 * STEP, 9 * STEP); if (now >= e.till) star(s, e); }
function meet(s, a, b){                    // like balls on a table
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, gap = a.r + b.r - d; if (gap <= 0 || a.mode === "rise" || b.mode === "rise" || a.mode === "one" && b.mode === "one") return;
  const nx = dx / d, ny = dy / d, ma = a.r * a.r, mb = b.r * b.r, all = ma + mb; a.x -= nx * gap * mb / all; a.y -= ny * gap * mb / all; b.x += nx * gap * ma / all; b.y += ny * gap * ma / all;
  const v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny; if (v <= 0) return;
  const j = v * 1.92 / all; a.vx -= j * mb * nx; a.vy -= j * mb * ny; b.vx += j * ma * nx; b.vy += j * ma * ny;
  const slip = (a.vx - b.vx) * -ny + (a.vy - b.vy) * nx; a.w += slip * .014; b.w += slip * .014;
  if (v < 16) return; say(s, "bump", { a:a.id, b:b.id, v, x:a.x + nx * a.r, y:a.y + ny * a.r });
  if (!awake(a) || !awake(b)) return;
  for (const [e, o] of [[a, b], [b, a]]){ const n = e.bumps[o.id] = (e.bumps[o.id] || 0) + 1; if (n === 4 && e === a) say(s, "pals", { a:a.id, b:b.id }); if (n >= 4 || v > 165) live(s, e, "friend", 2.2 + .3 * Math.min(n, 6) + (v > 165 ? 1 : 0), { who:o.id, bumps:n }); }
}
function step(s){
  s.t += STEP; const k = Math.floor(beatOf(s) * 2);
  while (s.k < k) eighth(s, ++s.k);
  s.flow += ((sunUp(s) ? s.season === "autumn" ? CALM : 1 : 0) - s.flow) * (1 - Math.exp(-STEP / (sunUp(s) ? 1.1 : 1.3)));
  const f = s.feeder; while (f.drops.length && s.t >= f.drops[0].when){ const d = f.drops.shift(); s.crumbs.push({ id:s.next++, x:d.x, y:d.y, vx:0, vy:0, sun:false, hang:0, shut:0, born:s.t, rest:0 }); say(s, "drop", { x:d.x, y:d.y }); }
  for (const c of s.crumbs){
    if (c.hang){ if (s.t < c.hang) continue; c.hang = 0; say(s, "plip", { x:c.x }); }
    const [u, v] = current(s, c.x, c.y), k = 1 - Math.exp(-STEP * 3), v0 = (c.y - s.top) / (s.bed - s.top), sink = c.shut ? SEED : SINK[s.season](v0);
    if (c.shut && (v0 >= c.shut || c.rest && s.t - c.rest > 3 * BEAT)){ c.shut = 0; c.rest = 0; say(s, "open", { x:c.x, y:c.y }); }
    if (c.y >= s.bed - CRUMB && sink > 0){ c.y = s.bed - CRUMB; c.vx *= .9; c.vy = Math.min(0, c.vy); if (!c.rest){ c.rest = s.t; say(s, "settle", { x:c.x }); } } else { c.rest = 0; c.vx += (u - c.vx) * k; c.vy += (v + sink - c.vy) * k; }
    // a light that somebody lets go of for one that has fainted finds its way to it; and a little of the way to one that has them at heart
    if (!c.sun) for (const e of s.eyes){ const heart = awake(e) && wants(e) ? gift(e, "you") : 0, out = e.mode === "out"; if (!out && !heart) continue; const dx = e.x - c.x, dy = e.y - c.y, d = Math.hypot(dx, dy) || 1, q = out ? 90 : 34 * heart; if (d < (out ? 170 : 240)){ c.vx += (dx / d * q - c.vx) * k * (out ? 3 : .7); c.vy += (dy / d * q - c.vy) * k * (out ? 3 : .7); } }
    c.x = clamp(c.x + c.vx * STEP, s.wall + CRUMB, s.W - s.wall - CRUMB); c.y = Math.max(s.top + 4, c.y + c.vy * STEP);
  }
  const old = s.crumbs.filter(c => c.rest && s.t - c.rest > 60 * BEAT || s.t - c.born > 150 * BEAT); if (old.length){ s.crumbs = s.crumbs.filter(c => !old.includes(c)); for (const c of old) say(s, "fade", { x:c.x, y:c.y }); }
  if (s.share) together(s); for (const e of [...s.eyes]) move(s, e);
  for (let i = 0; i < s.eyes.length; i++) for (let j = i + 1; j < s.eyes.length; j++) meet(s, s.eyes[i], s.eyes[j]);
  for (const e of s.eyes) for (const c of [...s.crumbs]){
    if (c.hang || e.mode === "rise") continue; const dx = c.x - e.x, dy = c.y - e.y, d = Math.hypot(dx, dy) || .01; if (d > e.r + CRUMB) continue;
    if (e.mode === "one" && feast(s, e, c)) continue;
    // it only eats what it looks at. Anything else bounces off the side of its head
    if (!c.shut && (e.mode === "out" || awake(e) && e.mate === null && (c.id === e.crumb || wants(e) && e.look !== "you" && Math.abs(turnTo(e.g, Math.atan2(dy, dx))) < .95))){ eat(s, e, c); continue; }
    const nx = dx / d, ny = dy / d, v = (c.vx - e.vx) * nx + (c.vy - e.vy) * ny; c.x = e.x + nx * (e.r + CRUMB); c.y = Math.min(s.bed - CRUMB, e.y + ny * (e.r + CRUMB)); if (v < 0){ c.vx -= 1.6 * v * nx; c.vy -= 1.6 * v * ny; if (v < -14) say(s, "bonk", { id:e.id, v:-v }); }
  }
}
export function advance(s, seconds){
  s.over += seconds; while (s.over >= STEP - 1e-9){ s.over -= STEP; step(s); }
  const out = s.said; s.said = []; return out;
}
