// The thing at the bottom, and what comes of talking to it.
//
// When all five lamps burn (deep.mjs), an eye opens down there in the sand that is as big as a great one. It looks at everybody, and nobody knows what it wants. This is how it goes on:
//
//   a great one that could go over the dock has a choice: it can go, or it can swim down and try to talk to the thing. You are the one who is asked. If nobody answers it goes, as it always did
//   the thing does not know a word of theirs. So the great one shows it a story, and the thing shows what it has understood, and on the first day that is always something else. Nothing of
//   it is lost, though: by day it only goes into a log, and at night they sleep on it (TTDB-RFC-0012, learn.mjs). On the next day they understand each other
//   then it is told everything that they know about their world. In the words of TTDB-RFC-0006 that is an umwelt: not the world, but the part of it that means something to somebody. And what
//   the thing does not know is what nobody has told it. (TTDB-RFC-0009 is about that)
//   in the night after that it learns to read the stars. Up there is everybody who ever lived in these tanks, each of them with its stories, and all of them are reflected in the big eye
//
// From then on the thing is a teacher. Every day it calls the young ones to it, and each of them reads a star in the big eye, which is the story of somebody. It sleeps on that, and in the
// morning it can do what the story is about. And all of them hear how two become one (bodies.mjs). What they do with it is up to them.
//
// All that this needs to know is in `lab`. A tank that is not big has none, and then nothing in here does anything at all.
import { BEAT, DAY, GIFTS, STEP, TURN, WAYS, clamp, dayOf, rnd, say, snap, who } from "./sim.mjs"; import { christen, nameOf } from "./family.mjs"; import { SURE, UNSURE, fold } from "./learn.mjs"; import { EGGS, LISTENS, busy, free } from "./together.mjs"; import { CLOAK, needs, ready } from "./dock.mjs"; import { WELL, dive, lampAt, lit, shines } from "./deep.mjs"; import { at, bodies, bodyOf, keyOf, lives, party, small } from "./bodies.mjs"; import { finds, toolAt } from "./finds.mjs";
const { cos, sin, atan2, hypot, min, max, abs, floor } = Math, beat = s => floor(s.t / BEAT + 1e-7), KINDS = () => [...WAYS, ...GIFTS];

export const OFFERS = 10, LEAVES = 34, ANSWERS = 5, NODS = 9, ROUNDS = 13, RIGHT = 3, READS = 9, STARS = 4;             // when you are asked, and when it goes if you are not there; after how many beats the thing answers, and both of them see what came of that, and the next story comes (a little sooner when it is right); how many it has to understand; and how long they look at a star together, and at how many
export const CALLS = 13, COMES = 12, SHOWS = 8, READ = 5, SEATS = 5, PLENTY = 5;                                                    // its class: when it begins; for how long it waits for those who come; how long the story about two takes that is for everybody, and the star that is for one of them (a beat less if there are many); how many there is room for; and how many kinds of story are enough for one of them, so that it does not come any more unless it is sent
export const fresh = () => ({ ask:null, down:false, hungry:false, talk:null, knows:{}, log:[], kinds:[], wise:null, class:null, wish:null, errands:[], two:{}, read:{}, notes:[], met:{}, apart:{}, bodies:[], no:0, made:0, past:[], finds:{}, tried:{}, self:{}, book:[], me:null, exit:null });
export const lab = s => s.big ? s.lab ||= fresh() : null, wise = s => !!s.lab && s.lab.wise !== null;

/* ---- where it is ---- */
export const bigEye = s => ({ x:s.W * .61, y:s.bed - 28, r:min(118, s.W * .1) });
// where a great one is when it talks to it: beside it, just above the stones, so that there is water over both of them for what they think of
export function nook(s){ const o = s.one, q = bigEye(s); return { x:max(q.x - q.r - o.R * CLOAK - 62, s.wall + o.R * 1.35), y:s.bed - o.R * 1.38 }; }
// it has gone down there. It comes up when it is hungry, and goes down again when it has eaten, and in the evening in any case
export const below = s => !!s.lab && s.lab.down && !!s.one && !!s.deep && s.deep.bright !== null, downs = s => below(s) && (!s.lab.hungry || beat(s) % TURN >= DAY - 6);
// while the two of them are at it, it has no eyes for anything else. And in the night of the stars it does not go to sleep
export const talking = s => below(s) && !!s.lab.talk && (!!s.lab.talk.round || !!s.lab.talk.tell), gazing = s => below(s) && !!s.lab.talk && s.lab.talk.told !== null && !s.lab.talk.read && beat(s) % TURN >= DAY;

/* ---- the choice ---- */
function offers(s, n, bt){
  const l = s.lab, o = s.one; if (l.ask !== null && (!o || l.ask !== dayOf(s))) l.ask = null; if (bt !== OFFERS || !o || l.down || l.wise !== null || !ready(s) || s.eggs.length < EGGS || ["lay", "rise"].includes(o.mode)) return;
  l.ask = dayOf(s); say(s, "choice", { name:o.name, no:o.no, x:o.x, awake:s.deep.bright !== null, lit:lit(s) });
}
export const choosing = s => !!s.lab && s.lab.ask === dayOf(s) && !!s.one && beat(s) % TURN < LEAVES;
export function choose(s, down){ const l = s.lab; if (!l || l.ask === null) return false; l.ask = null; l.down = !!down; if (l.down && s.one) s.one.stays = dayOf(s); say(s, "chosen", { down:l.down, name:s.one ? s.one.name : "", awake:s.deep.bright !== null }); return true; }

/* ---- talking ---- */
// what it knows about the world: every story of each of its eyes, by what it is about
const umwelt = s => { const out = new Map(); for (const id of s.one.ids) for (const p of who(s, id).pages) out.set(p.kind, [...(out.get(p.kind) || []), { id, page:p }]); return out; };
const knows = (s, k) => (s.lab.knows[k] ?? UNSURE) >= SURE, sky = s => s.gone.filter(q => q.pages && q.pages.length);
// what the thing thinks that it has been shown, as long as it does not know better: the same one, but something else happens to it
function takesFor(s, page){ const k = KINDS().filter(k => k !== page.kind), kind = k[floor(rnd(s) * k.length)], o = page.o || snap(s.eyes.find(e => e.id !== page.by.id && e.mode !== "egg") || s.eyes[0]); return { kind, by:page.by, o:kind === "friend" ? o : null, guess:true }; }
function talks(s, n, bt){
  const l = s.lab, o = s.one, d = s.deep, t0 = l.talk; if (t0 && t0.read && bt === 8){ l.wise = s.t; l.down = false; l.talk = null; if (o) o.stays = null; const q = bigEye(s); return void say(s, "wise", { name:t0.name, x:q.x, kinds:[...l.kinds] }); }
  if (bt === 2 && l.log.length){ const was = l.knows, h = {}; for (const q of l.log) h[q.way] = was[q.way] ?? UNSURE; l.knows = { ...was, ...fold(h, l.log) }; say(s, "words", { kinds:Object.keys(h).filter(k => knows(s, k) && !((was[k] ?? UNSURE) >= SURE)) }); l.log = []; }          // both of them have slept on it
  if (!l.down || !o) return void (l.down = l.down && !!o); if (o.mode === "lay" || o.mode === "rise") return; o.stays = dayOf(s); if (d.bright === null) return lights(s, n, bt);
  const t = l.talk ||= { name:o.name, round:null, rounds:0, right:0, next:n + 4, today:[], day:dayOf(s), understood:null, tell:null, told:null, stars:0, star:null, read:false }, food = needs(s, n).food, q = nook(s), there = hypot(o.x - q.x, o.y - q.y) < 75; if (t.day !== dayOf(s)) Object.assign(t, { day:dayOf(s), today:[] });
  l.hungry = l.hungry ? food > .14 : food > .6; if (downs(s)) o.spots = []; if (gazing(s)) return stars(s, n, bt, t);
  if (t.round){ const r = t.round, i = n - r.from; if (i === (r.guess ? ANSWERS : ANSWERS - 1)) say(s, "guess", { page:r.guess || r.page, right:!r.guess }); if (i === (r.guess ? NODS : NODS - 2)){ const k = r.page.kind; l.log.push({ n, way:k, hope:l.knows[k] ?? UNSURE, plan:!r.guess, v:1 }); t.rounds++; if (!r.guess) t.right++; say(s, r.guess ? "unlike" : "alike", { kind:k, n:r.guess ? t.rounds : t.right }); } if (i >= (r.guess ? ROUNDS : ROUNDS - 3)){ t.round = null; t.next = n + 2; if (t.right >= RIGHT && t.understood === null){ t.understood = n; say(s, "understood", { name:o.name, x:o.x }); } } return; }
  if (t.tell){ const w = t.tell, i = n - w.from; if (i < w.list.length) say(s, "tells", { ...w.list[i], i, of:w.list.length }); else if (i >= w.list.length + 2){ l.kinds = KINDS().filter(k => w.list.some(q => q.page.kind === k)); t.tell = null; t.told = dayOf(s); say(s, "told", { name:o.name, n:w.list.length, kinds:[...l.kinds] }); } return; }
  if (t.told !== null || !there || l.hungry || o.mode !== "swim" || s.deals.some(d => o.ids.includes(d.a) || o.ids.includes(d.b)) || n < t.next || bt < 6) return;
  if (t.understood !== null){ if (n < t.understood + 5) return; const seen = new Set(), list = [...umwelt(s).values()].flat().filter(q => !seen.has(q.page.no) && seen.add(q.page.no)).slice(0, 20); if (bt + list.length > DAY - 4) return; t.tell = { from:n + 1, list }; return void say(s, "telling", { name:o.name, n:list.length, x:o.x, kinds:KINDS().filter(k => list.some(q => q.page.kind === k)) }); }
  if (bt > DAY - ROUNDS - 6) return; const mine = umwelt(s), ks = [...mine.keys()], sure = ks.filter(k => knows(s, k)), some = sure.length ? sure : ks, fewest = min(...some.map(k => t.today.filter(x => x === k).length)), from = some.filter(k => t.today.filter(x => x === k).length === fewest), k = from[floor(rnd(s) * from.length)], all = mine.get(k), { id, page } = all[floor(rnd(s) * all.length)];
  t.round = { page, guess:knows(s, k) ? null : takesFor(s, page), from:n }; t.today.push(k); say(s, "shows", { id, page, n:t.rounds + 1 });
}
// if it still sleeps, the great one wakes it: it makes a light where there is none yet, as soon as it knows how, and as often as it likes
function lights(s, n, bt){
  const o = s.one, d = s.deep; if (bt < 12 || bt > DAY - 27 || bt % 4 || d.dive || d.lesson || o.mode !== "swim" || o.energy < WELL || o.ids.filter(id => shines(s, id)).length < 2) return; for (const id of o.ids) delete d.down[id];
  const i = d.lamps.map((t, i) => [t === null ? hypot(lampAt(s, i)[0] - o.x, lampAt(s, i)[1] - o.y) : 1e9, i]).sort((a, b) => a[0] - b[0])[0][1]; dive(s, i);
}
// the night in which it learns to read them. They look at one star after another, and the big eye shines with it
function stars(s, n, bt, t){
  const q = t.star; if (q && n < q.from + READS || bt < DAY + 8 || s.dream || s.dreams.some(d => !d.done && d.at - n < 3) && bt < 104) return; const all = sky(s).filter(g => !t.seen?.includes(g.id)); t.star = null;
  if (t.stars >= STARS || t.stars && (bt > 112 || !all.length)){ t.read = true; return void say(s, "starread", { name:s.one.name, n:t.stars }); } if (bt > 116) return; const g = all[floor(rnd(s) * all.length)] || null, page = g ? g.pages[floor(rnd(s) * g.pages.length)] : who(s, s.one.ids[0]).pages[0]; (t.seen ||= []).push(g ? g.id : -1); t.star = { from:n, id:g ? g.id : null, page }; say(s, "starlight", { star:g ? { id:g.id, name:g.name, seat:g.seat } : null, page, i:t.stars++ });
}

/* ---- its class ---- */
// what somebody does not know yet, out of all that the stars can tell
const lacks = (s, e) => { const has = e.pages.map(p => p.kind); return KINDS().filter(k => !has.includes(k)); };
const sent = (l, s, e) => l.wish !== null && party(s, e).some(x => x.id === l.wish), learner = (s, e) => free(s, e) && !busy(s, e.id) && !(bodyOf(s, e) && bodyOf(s, e) === s.one) && e.energy >= .28;
/* Who comes to it. Whoever you have sent is the first, and then those who have never been there, and then those who know the least. And one body at a time, with all its eyes */
export function pupils(s){
  const l = s.lab, out = []; let body = false; const list = s.eyes.filter(e => learner(s, e) && !(s.one && s.one.guests.includes(e.id)) && (sent(l, s, e) ? lacks(s, e).length : new Set(e.pages.map(p => p.kind)).size < PLENTY || !pairs(s, e.id))).map(e => ({ e, q:(sent(l, s, e) ? -99 : 0) + 3 * (l.read[e.id] || 0) + e.pages.length + (e.adult ? 1 : 0) + e.id * 1e-4 })).sort((a, b) => a.q - b.q);
  for (const { e } of list){ const b = small(s, e); if (b && (body || b.brooding || b.mode !== "swim")) continue; if (b) body = true; out.push(e); if (out.length === SEATS) break; } return out;
}
export const pairs = (s, id) => !!s.lab && (s.lab.two[id] ?? UNSURE) >= SURE;
const hears = (s, e) => ["swim", "wind", "jet", "gulp"].includes(e.mode) || !!small(s, e) && small(s, e).mode !== "sleep";
function calls(s, list, n){ const l = s.lab; l.class = { ids:list.map(e => e.id), from:n, at:null, two:false, done:0 }; l.wish = null; l.errands = l.errands.filter(q => !list.some(e => party(s, e).some(x => x.id === q.id))); list.forEach((e, i) => l.errands.push({ id:e.id, what:"class", i, m:list.length, from:n, at:null })); say(s, "calls", { ids:[...l.class.ids], x:bigEye(s).x, first:!l.taught }); }
function classes(s, n, bt){
  const l = s.lab, c = l.class; if (bt === 6 && l.notes.length) slept(s); if (l.wise === null) return; if (!c){ if (bt === CALLS){ const p = pupils(s); if (p.length) calls(s, p, n); } return; }
  const end = () => { l.class = null; l.errands = l.errands.filter(q => q.what !== "class"); }, still = c.ids.filter(id => { const e = who(s, id); return e && (e.mode === "swim" || small(s, e)) && l.errands.some(q => q.what === "class" && q.id === id); }); if (!still.length || bt > DAY - 8) return end();
  if (c.at === null){ const here = still.filter(id => arrived(s, l.errands.find(q => q.id === id))); if (here.length < still.length && n - c.from < COMES) return; if (!here.length) return n - c.from > 2 * COMES ? end() : undefined; c.ids = here; l.errands = l.errands.filter(q => q.what !== "class" || here.includes(q.id)); here.forEach((id, i) => Object.assign(l.errands.find(q => q.id === id), { i, m:here.length })); c.at = n; c.two = s.eyes.some(e => hears(s, e) && !pairs(s, e.id)); c.read = here.length > 3 ? READ - 1 : READ; if (c.two) for (const e of s.eyes) if (e.mode === "swim" && !here.includes(e.id) && !busy(s, e.id)){ e.look = "you"; e.next = n + SHOWS; } return void say(s, "class", { ids:[...here], two:c.two, n:l.taught || 0 }); }
  const i = n - c.at - (c.two ? SHOWS : 1); if (i < 0) return;
  // the story about two is for everybody who is awake, and those who sit side by side there have something in common afterwards. That is as good as a light that one of them gave to the other
  if (i === 0 && c.two){ for (const e of s.eyes) if (hears(s, e) && !pairs(s, e.id)) l.notes.push({ way:"two", id:e.id }); for (let k = 1; k < c.ids.length; k++){ const a = who(s, c.ids[k - 1]), b = who(s, c.ids[k]); if (!a || !b) continue; a.favours.push({ way:b.id, v:1 }); b.favours.push({ way:a.id, v:1 }); } }
  const long = c.read || READ; if (i % long) return; const k = i / long; if (k < c.ids.length) return reads(s, who(s, c.ids[k]), k); l.taught = (l.taught || 0) + 1; say(s, "classout", { ids:[...c.ids] });
  // and there is something to eat for the way home
  const q = bigEye(s); c.ids.forEach((id, k) => { const a = -Math.PI / 2 + (k - (c.ids.length - 1) / 2) * .5; s.crumbs.push({ id:s.next++, x:q.x + cos(a) * (q.r + 20), y:q.y + sin(a) * (q.r + 20), vx:cos(a) * 40, vy:-46, sun:true, hang:0, shut:false, born:s.t, rest:0 }); }); end();
}
// one of them reads a star in the big eye: a story of a kind that it has not got, and the fewer there are who know it, the better. So each of them gets to know another part of the world
function reads(s, e, i){
  if (!e) return; const l = s.lab, all = party(s, e), pupil = all.sort((a, b) => a.pages.length - b.pages.length)[0], need = lacks(s, pupil).filter(k => !l.notes.some(q => q.id === pupil.id && q.page && q.page.kind === k)), list = [], many = k => s.eyes.filter(q => q.pages.some(p => p.kind === k)).length + 2 * l.notes.filter(q => q.page && q.page.kind === k).length;
  for (const g of sky(s)) for (const p of g.pages) if (need.includes(p.kind)) list.push({ g, p, w:1 / (1 + many(p.kind)) + .2 * rnd(s) }); const q = list.sort((a, b) => b.w - a.w)[0] || null; l.read[pupil.id] = (l.read[pupil.id] || 0) + 1;
  if (!q){ const g = sky(s)[floor(rnd(s) * sky(s).length)]; return void say(s, "reads", { id:pupil.id, i, page:g ? g.pages[0] : null, star:g ? { id:g.id, name:g.name, seat:g.seat } : null, again:true }); }
  const page = { ...q.p, told:(q.p.told || 0) + 1, via:"the big eye" }; l.notes.push({ way:"star", id:pupil.id, page }); say(s, "reads", { id:pupil.id, i, page, star:{ id:q.g.id, name:q.g.name, seat:q.g.seat } });
}
// in the morning it can do what it has read about
function slept(s){
  const l = s.lab, had = new Set(s.eyes.filter(e => pairs(s, e.id)).map(e => e.id)), h = {}, log = l.notes.filter(q => q.way === "two" && who(s, q.id)).map(q => ({ way:q.id, v:1 })); for (const q of log) h[q.way] = l.two[q.way] ?? UNSURE; Object.assign(l.two, fold(h, log)); const two = s.eyes.filter(e => pairs(s, e.id) && !had.has(e.id)).map(e => e.id); if (two.length) say(s, "pairable", { ids:two });
  for (const q of l.notes){ const e = q.page && who(s, q.id); if (!e || e.pages.some(p => p.kind === q.page.kind)) continue; e.pages.push(q.page); if (WAYS.includes(q.page.kind)) e.hope[q.page.kind] = max(e.hope[q.page.kind], SURE + 15); say(s, "able", { id:e.id, page:q.page }); } l.notes = [];
  for (const id in l.two) if (!who(s, +id)) delete l.two[id];
}
/* And when there are eggs on the stones it reads them a star at night, and sometimes the eye of that star stays in the egg. So an eye that nobody has any more can come back. When it has
   seen the picture in the bottle (finds.mjs), it knows whom it is looking for. And an egg that is like that already stays as it is */
export const DIPS = 100, STAYS = .5;
function dips(s, bt){
  const l = s.lab; if (bt < DIPS || bt > DIPS + 8 || bt % 2) return; const eggs = s.eyes.filter(e => e.mode === "egg"), e = eggs[(bt - DIPS) / 2], is = (a, c, i) => a.cap === c && a.iris === i; if (!e || is(e, 3, 1)) return; const want = l.seen && !s.eyes.some(q => is(q, 3, 1)) && (e.cap === 3 || e === eggs.at(-1) && !eggs.some(q => q.cap === 3)); if (!want && rnd(s) > STAYS) return;
  const many = i => s.eyes.filter(q => q.iris === i).length, all = sky(s).filter(g => want ? g.iris === 1 : g.iris !== e.iris).map(g => [1 / (1 + 2 * many(g.iris)) + .3 * rnd(s), g]).sort((a, b) => b[0] - a[0]), g = all[0] && all[0][1]; if (!g) return; e.iris = g.iris; if (want) e.cap = 3; e.name = christen(s, nameOf(e.cap, e.iris)); say(s, "dips", { id:e.id, star:{ id:g.id, name:g.name, seat:g.seat }, iris:g.iris });
}
// you have tapped the big eye: and if you had just said hello to one of them, that one goes there, to read a star
export function touch(s){
  const l = s.lab, h = s.hello, e = h && h.id !== undefined && beat(s) - h.at < LISTENS ? who(s, h.id) : null, n = beat(s), bt = n % TURN; if (!l || !s.deep || s.deep.bright === null) return void say(s, "bigeye", { asleep:true }); if (!e || e.mode === "one" && bodyOf(s, e) === s.one || l.wise === null){ if (!e && l.wise !== null) s.hello = { big:true, at:n }; return void say(s, "bigeye", { knows:l.kinds.length, wise:l.wise !== null, id:e ? e.id : null }); } s.hello = null;
  const q = l.class, room = bt >= 3 && bt < DAY - 24; if (!learner(s, e) || !room){ l.wish = e.id; return void say(s, "wish", { id:e.id, night:!room, dawn:bt < 3 }); } if (!q) return calls(s, [e], n); if (q.at !== null || q.ids.length >= SEATS){ l.wish = e.id; return void say(s, "wish", { id:e.id, night:false }); }
  if (q.ids.includes(e.id)) return; q.ids.push(e.id); l.errands = l.errands.filter(x => !party(s, e).some(y => y.id === x.id)); l.errands.push({ id:e.id, what:"class", i:0, m:1, from:n, at:null }); q.ids.forEach((id, i) => { const x = l.errands.find(x => x.id === id && x.what === "class"); if (x) Object.assign(x, { i, m:q.ids.length }); }); say(s, "wish", { id:e.id, comes:true });
}

/* ---- errands: who is on its way to the big eye, or to something that it wants to have a look at ---- */
// where it wants to be, and what it looks at there
function place(s, q){
  const o = at(s, q.id); if (!o) return null; const R = o.R || o.r; if (q.what === "class"){ const b = bigEye(s), a = -Math.PI / 2 + (q.i - (q.m - 1) / 2) * min(.56, 2.1 / q.m), d = b.r + R + 46; return [b.x + cos(a) * d, b.y + sin(a) * d, b.x, b.y]; }
  const t = toolAt(s, q.key); return t && [t.x + (q.side || 1) * (R + 40), t.y - (t.float ? -R - 30 : max(0, R - 30)), t.x, t.y];
}
const arrived = (s, q) => { const p = q && place(s, q), o = q && at(s, q.id); return !!p && hypot(p[0] - o.x, p[1] - o.y) < 34; }; export { arrived };
export const goalOf = (s, b) => { if (!s.lab || !s.lab.errands.length) return null; const q = s.lab.errands.find(q => b.ids.includes(q.id)); return q ? place(s, q) : null; };
// somebody who is on such an errand has no time for anything else. Nor has a great one that has gone down to talk, as long as it is not hungry
export const engaged = (s, id) => { const l = s.lab; if (!l) return false; const e = who(s, id), b = bodyOf(s, e); return b && b === s.one ? downs(s) || talking(s) || l.errands.some(q => b.ids.includes(q.id)) : l.errands.some(q => b ? b.ids.includes(q.id) : q.id === id) || !!b && (b.mode === "exit" || !!b.brooding); };
export function steers(s){ const l = s.lab; if (!l) return; for (const q of l.errands){ const e = who(s, q.id), p = place(s, q); if (!e || !p || e.mode !== "swim") continue; const dx = p[0] - e.x, dy = p[1] - e.y, d = hypot(dx, dy) || 1, v = min(240, d * 1.9), k = STEP * 5; e.vx += (dx / d * v - e.vx) * k; e.vy += (dy / d * v - e.vy) * k; e.g = atan2(p[3] - e.y, p[2] - e.x); } }

/* ---- each beat ---- */
export function labs(s, n, bt){
  const l = lab(s); offers(s, n, bt); talks(s, n, bt); classes(s, n, bt); if (l.wise !== null){ dips(s, bt); finds(s, n, bt); } lives(s, n, bt);
  for (const q of l.errands){ const e = who(s, q.id); if (e && e.mode === "swim"){ e.look = "you"; e.next = n + 2; } }          // their mind is on that, and on nothing else
  l.errands = l.errands.filter(q => { const o = at(s, q.id); return o && !["sleep", "out", "rise", "egg", "cocoon", "go"].includes(o.mode); });
}
