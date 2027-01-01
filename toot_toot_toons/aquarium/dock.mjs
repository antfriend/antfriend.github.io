// The dock, and what comes of it.
//
// In the night after the first great one has gone up there are noises, up there on the right, and in the end a boat dock falls
// into the water. Nobody knows who ordered it. The bubbles are caught under it and turn to foam, and somebody moves in: the
// glimmers. Each of them lives in a bubble of its own, and gleams. When there is a great one again, they come out to look at it.
//
// And that is the trouble, for a light gleams as well. To one eye the one looks like the other. Two eyes side by side see it from two
// sides, and that tells them: a gleam on a bubble is in another place for each of them, and a light is not. So the great one has
// to learn to look with two eyes. That is TTDB-RFC-0011, the Ignition Filter (ignite.mjs), and this is how it is meant here:
//
//   what one eye sees is not enough by itself. It wonders, and nobody else hears of it (§5.1)
//   the eye beside it can look too. If the two are known to see more than one of them does, what they say adds up, and all of it goes
//   after the light, with an arm from each of the two. If that is not known of them, two weigh no more than one (§3.6)
//   whether it is known is a belief about each two of them that sit side by side. By day what came of a look only goes into a log, and
//   at night they sleep on it (TTDB-RFC-0012, learn.mjs). A seam that has been slept on is sewn, and from then on the two look together
//   by themselves
//   one that is hungry goes after anything that gleams (§5.5). And asleep it notices nothing (§6.6)
//
// Nobody teaches it that. Now and then an eye that wonders asks the one beside it, and that makes both of them notice more, and not
// believe more (§5.4). But most of what it learns it learns at the bubble. The glimmers have blown one under the dock, and for every
// seam that is sewn they blow it a little bigger. One eye sees a bubble there. Two of them see how deep it is: room for one, for two, and
// in the end for all of them. That is what it is drawn to, the more the bigger it gets, and there two of its eyes practise, each time
// the two that are the least sure (§6.5). Whoever sits beside them sees how it is done, and that is evidence too, if not as good as their own.
//
// And it keeps itself in balance. Food is one thing that it needs, and the bubble is another. It goes after the one that it is
// further away from having, and when it has got that, there is time for the other (needs). All that you can do for it is to feed it.
//
// How good each single eye is, is not learned here (§4), for they are all alike. And nothing is kept out of the log (§6.2).
//
// The rest is a way out. When all of its seams are sewn there is room in the bubble for a great one, with its water, and it need not go
// up to the stars. It can climb out, arm by arm, and crawl along the dock to the next Eyequarium.
//
// A tank without a dock has `dock` null, and then nothing in here does anything at all.
import { BEAT, CONE, DAY, STEP, clamp, current, dayOf, mix, rnd, say, sight, turnTo, who } from "./sim.mjs"; import { SURE, UNSURE, fold } from "./learn.mjs"; import { bodies } from "./bodies.mjs"; import { HALF, PREC, admit, attention, buys, felt, fuse, heard, holds, ignites, surprise, threshold, weight } from "./ignite.mjs";
const TAU = Math.PI * 2, { cos, sin, atan2, hypot, min, max, abs, floor } = Math, soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, dist = (a, b) => hypot(a.x - b.x, a.y - b.y), beat = s => floor(s.t / BEAT + 1e-7);

/* ---- how it came: all in beats, from the first knock on ---- */
export const COMES = 88, NOISES = [[0, "knock"], [4, "knock"], [8, "saw"], [11, "saw"], [15, "hammer"], [20, "winch"], [23, "winch"], [27, "snap"], [28, "fall"], [32, "splash"], [36, "lamp"]];
export const on = s => !!s.dock && s.dock.fell !== null;
// where it is: its end in the water, how much of it is this side of the glass, and the top of its planks. The pump stands on it. `foam` is the middle of what is caught under it
export const pier = s => { const w = clamp(s.W * .27, 172, 250); return { left:s.W - w, w, y:s.top - 11, foam:[s.W - w * .56, s.top + 34] }; };
export const foamy = s => on(s) ? clamp(dayOf(s) - s.dock.day, 0, 3) : 0;                       // more of it every day, for three days
export const HOME = 5, OUT = 2;                                                              // how many glimmers live there, and how many of them are out at a time. (On its first day they let it look at the lights for a while)
function comes(s, n, bt){
  if (!s.dock){ if (bt !== COMES || !s.great.length) return; s.dock = { from:n, fell:null, day:null, W:s.W, H:s.H, glims:[], pairs:{}, log:[], sewing:[] }; }
  const d = s.dock, p = pier(s), x = p.left + p.w * .5; NOISES.forEach(([at, what], i) => { if (d.from + at !== n) return; if (what === "splash") falls(s, x); say(s, "noise", { what, i, x }); });
  if (on(s) && bt === 14 && dayOf(s) - d.day <= 3) say(s, "foam", { n:dayOf(s) - d.day, x:p.foam[0] });
}
// and in the tank next door there has always been one
export const settled = s => ({ from:-999, fell:s.t - 600, day:dayOf(s) - 9, W:s.W, H:s.H, glims:[], pairs:{}, log:[], sewing:[] });
// everything in the water gets a push from it, and what lies on the stones hops
function falls(s, x){
  s.dock.fell = s.t; s.dock.day = dayOf(s); const push = (q, hop) => { const dx = q.x - x, k = 1 / (1 + hypot(dx, q.y - s.top) / 300); q.vx += (dx < 0 ? -1 : 1) * 260 * k; q.vy += (hop ? -330 : 90) * k; };
  for (const e of s.eyes) if (e.mode !== "one" && e.mode !== "rise") push(e, e.mode === "egg"); for (const c of s.crumbs) if (!c.hang) push(c, !!c.rest); if (s.one) push(s.one, false);
}

/* ---- the great one's eyes: who sits beside whom, going round its heart, and what is known of each two of them ---- */
export const round = o => o.ids.map((id, i) => [atan2(o.seats[i].y - o.heart.y, o.seats[i].x - o.heart.x), id]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
export const beside = (o, id) => { const l = round(o), i = l.indexOf(id), N = l.length; return [l[(i + N - 1) % N], l[(i + 1) % N]]; }, seams = o => round(o).map((id, i, l) => [id, l[(i + 1) % l.length]]), key = (a, b) => min(a, b) + "-" + max(a, b);
export const belief = (s, a, b) => s.dock.pairs[key(a, b)] ?? UNSURE, sure = (s, a, b) => belief(s, a, b) >= SURE;
export const sewn = s => on(s) && s.one ? seams(s.one).filter(([a, b]) => sure(s, a, b) && !s.dock.sewing.some(q => key(...q) === key(a, b))).length : 0, ready = s => on(s) && !!s.one && sewn(s) === s.one.ids.length;       // how many seams there are, and whether that is all of them
// is there something from today that it wants to sleep on? Then one more seam will be sewn tonight
export const learning = s => on(s) && !!s.one && seams(s.one).some(([a, b]) => !sure(s, a, b) && tomorrow(s, a, b) >= SURE);
const tomorrow = (s, a, b) => { const way = key(a, b); return fold({ [way]:belief(s, a, b) }, s.dock.log.filter(q => q.way === way))[way]; };          // what it will believe of these two when it has slept on today

/* ---- the bubble, and what that does to the great one ----
   For every seam that is sewn the glimmers blow it a little bigger, and in the end there is room in it for all of them. One eye sees a bubble there. Two of them see how
   deep it is. So this is where the great one practises, and nobody has to tell it to: the bigger the bubble is, the more it is drawn there */
export const BUBBLE = "bubble", TINY = 24, CLOAK = 1.42, BESIDE = 6;                               // how big it is before there is a seam; how far the cloak of a great one reaches, out of how far its eyes do; and how much water is left between that and the bubble
// where it hangs, caught under the front end of the dock. `k` is from 0 to 1, for no seam to all of them: then it is as big as the great one itself
export const hangs = (s, R, k) => { const r = mix(TINY, R * 1.05, k); return { x:pier(s).left + 20 - r * .42, y:s.top + 15 + r, r }; }, bubble = (s, k = s.one && s.one.air || 0) => on(s) && s.one && s.one.day !== null ? { id:BUBBLE, ...hangs(s, s.one.R, k), vx:0, vy:0 } : null;
// where it likes to be: beside the bubble, so that its cloak does not hide it, or under it if the tank is narrow. (The cloak is as good as round, and sits a little higher than its eyes)
export function berth(s){ const o = s.one, b = bubble(s), q = b.r + o.R * CLOAK + BESIDE, low = o.R * .25, m = s.wall + o.R * 1.3, hi = s.top + o.R * 1.62, lo = s.bed - o.R * 1.2; for (const a of [0, .2, .4, .6, .8, 1, 1.2, 1.4]){ const x = b.x - q * cos(a), y = b.y + q * sin(a) + low; if (x >= m && y >= hi && y <= lo) return { x, y }; } return { x:clamp(b.x - q * .3, m, s.W - m), y:clamp(b.y + q * .95 + low, hi, lo) }; }
/* What it needs, each of it from 0 to 1: how far off that is from where it should be. It goes after whatever is the furthest off, and getting it makes that less. This is all there is to it, and so it
   keeps itself in balance: when it has eaten it has time for the bubble, and when it is hungry it leaves the bubble alone and hunts. What it has seen of the bubble stays in its mind
   for a while, and the more of that has faded, the more it is drawn there again */
export const FED = .9, FAINT = .3, DRAWS = 110, MOST = .8, WORTH = 90, PEERS = 3;                      // how full it wants to be, and when it can think of nothing else; how much a tiny bubble draws it, out of 255, and how much a need for it can be at most; from what on it is worth going there; and for how many beats two of them look
// (When it has gone down to talk to the big eye, that is what it wants, and not the bubble: lab.mjs)
const elsewhere = s => !!s.lab && s.lab.down;
export const draws = (s, n) => s.one && on(s) && !elsewhere(s) ? floor((DRAWS + (255 - DRAWS) * (s.one.air || 0)) * (1 - 2 ** (-max(0, n - (s.one.peered ?? -999)) / HALF))) : 0;
export const needs = (s, n = beat(s)) => ({ food:clamp((FED - s.one.energy) / (FED - FAINT), 0, 1), room:MOST * draws(s, n) / 255 });
// and how far it goes away from it, when it is after nothing: from 0, wherever it likes, to 1, not at all. The bigger the bubble, the smaller is the water that it swims in; and if it is hungry, that is all of it again
export const tether = s => s.one && s.one.air && !elsewhere(s) ? .85 * s.one.air * (1 - needs(s).food) : 0;

/* ---- what gleams: the lights, and the glimmers, as long as nobody has seen through them ---- */
export const isLight = (s, id) => s.crumbs.some(c => c.id === id), thing = (s, id) => id === BUBBLE ? bubble(s) : s.crumbs.find(c => c.id === id) || s.dock && s.dock.glims.find(g => g.id === id) || undefined;
const gleams = s => [...s.crumbs.filter(c => !c.hang && !c.shut), ...s.dock.glims.filter(plain)], plain = c => !c.seen && !c.home, reach = (s, e) => sight(e, s.season === "autumn") * (s.big && e.mode === "one" ? 1.6 : 1) + e.r;          // in the big tank the eyes of a great one see further, or it would starve there
// (one that wonders goes on seeing as far as it did when it began, although it turns to the thing now)
export const range = (s, e) => { const q = e.mode === "one" && s.one && s.one.spots && s.one.spots.find(q => q.a === e.id || q.b === e.id); return q ? q.far : reach(s, e); };
export const sees = (s, e, c) => { const d = dist(c, e); return d <= reach(s, e) && (d <= e.r + 60 || abs(turnTo(e.g, atan2(c.y - e.y, c.x - e.x))) <= CONE + .4 * e.r / max(d, 1)); };
const bright = (e, c, far) => 215 - 90 * min(1, dist(e, c) / far), gone = (e, c, far) => dist(e, c) > far * 1.25;           // from 215, where it touches the eye, down to 125, where its sight ends. It expects dark water, so all of that is a surprise
const EDGE = 2, SIZE = 9, tells = (a, b, c) => SIZE * dist(a, b) / max(1, dist(c, a)) >= EDGE;        // from how far away two of them can tell. The gleam has to be in two places for them that are far enough apart
export const LOOKS = 2, NEARS = 5, ASKS = 5, WAITS = 8, CALM = 8, AGAIN = 36, CURIOUS = .5, MANY = 3;          // for how many beats two of them look before they know, and have time to get nearer, one of them waits, however hungry it gets, and goes on wondering, none of them wonders again, and the thing is left alone after that; how often it asks the one beside it, if it is not hungry; and how many things can be looked at at a time
const HUNTS = ["swim", "wind", "jet", "grab", "gulp"]; export const hunger = energy => clamp((.5 - energy) / .3, 0, 1);
// what is said about it, by one eye (§3.2, §3.5) and by two of them (§3.6). The second of them counts for as much as the first one trusts it (§6.4)
const one = (e, c, far) => { const pe = surprise(bright(e, c, far), 0); return { pe, prec:PREC, eps:weight(pe, PREC) }; }, two = (s, a, b, c, far) => fuse([one(a, c, far), { pe:one(b, c, far).pe, prec:heard(PREC, a.trust[b.id] ?? UNSURE) }], sure(s, a.id, b.id)), heed = (q, n) => attention(q.called === undefined ? -1 : n - q.called);
// and for the instruments: what it weighs just now, how much of it is felt, and how much it takes until all of them hear of it
export function weighs(s, q){ const c = thing(s, q.k), a = who(s, q.a), b = q.b === null ? null : who(s, q.b); if (!c || !a || q.b !== null && !b) return null; const { eps } = b ? two(s, a, b, c, q.far) : one(a, c, q.far); return { eps, felt:felt(eps, heed(q, beat(s))), theta:threshold(hunger(s.one.energy)), x:c.x, y:c.y }; }

/* A beat of it. What comes back is what it goes after now, if there is something: the strongest thing in its mind */
export function notices(s, n, bt){
  const o = s.one, d = s.dock; if (!HUNTS.includes(o.mode) || bt >= DAY){ o.spots = []; o.drawn = false; return null; } o.spots ||= []; o.aware ||= []; o.passed ||= {};
  const want = needs(s, n), was = o.drawn; if (o.mode === "swim") o.drawn = bt < DAY - ASKS && !(s.lab && s.lab.exit && !s.lab.exit.gone) && draws(s, n) >= WORTH && want.room > want.food + (was ? -.06 : .04);          // is it the bubble now, or food? (Once it is on its way it does not turn round for every little thing, and in the evening it goes to sleep. And when somebody else needs the bubbles, it makes room)
  if (o.drawn && !was) say(s, "lure", { ids:o.keen && o.keen.length ? [...o.keen] : [o.lead], air:o.air || 0, x:o.x });
  const theta = threshold(hunger(o.energy)), over = q => { o.spots.splice(o.spots.indexOf(q), 1); if (q.k === BUBBLE){ o.peered = n; return; } o.passed[q.k] = n; if (q.help) o.calm = n + CALM; };
  const note = (q, v, w, more) => d.log.push({ n, way:q.b === null ? null : key(q.a, q.b), ...(q.b === null ? { a:q.a } : { hope:belief(s, q.a, q.b), plan:q.by === "sure" }), v, pe:w.pe, eps:w.eps, ...more }), mind = (q, w, by) => admit(o.aware, { key:q.k, by, pe:w.pe, prec:w.prec, eps:w.eps }, n);
  // those who sit beside the two that looked have seen how it is done. That is evidence, so it must not hang on whether it ignites: else a call or hunger would decide what they learn (§5.4, §5.5)
  const shown = q => { for (const [x, y] of [[q.a, q.b], [q.b, q.a]]) for (const z of beside(o, x)) if (z !== y) d.log.push({ n, way:key(x, z), hope:belief(s, x, z), plan:false, v:1, of:q.a }); };
  for (const q of [...o.spots]){
    const c = thing(s, q.k), a = who(s, q.a), b = q.b === null ? null : who(s, q.b), by_a = c ? one(a, c, q.far) : null;
    if (q.k === BUBBLE){ if (n - q.m < PEERS) continue; note(q, 1, two(s, a, b, c, q.far), { room:true, by:q.by }); shown(q); over(q); say(s, "room", { id:q.a, to:q.b, by:q.by, x:c.x, y:c.y }); continue; }          // the two have seen how deep it is
    const far = !!c && (gone(a, c, q.far) || !!b && gone(b, c, q.far)); if (!c || !plain(c) || far && (!b || n - q.m > NEARS)){ if (c) note(q, b ? 0 : -1, by_a); over(q); say(s, "vanish", { id:q.a, to:q.b, k:q.k, there:!!c && plain(c) }); continue; }
    if (!b){                                  // it wonders. When it has waited and is hungry, or near enough, it does without anybody else. Or it asks the one beside it: of the two, the one with whom that is less sure (§6.5). To be asked makes both of them notice more (§5.4)
      if (n - q.at >= ASKS && !q.self && ignites(by_a.eps, undefined, theta)){ note(q, -1, by_a); over(q); mind(q, by_a, [q.a]); say(s, "alone", { id:q.a, k:q.k }); continue; }
      const near = beside(o, q.a).filter(id => !o.spots.some(p => p.a === id || p.b === id)).sort((x, y) => tomorrow(s, q.a, x) - tomorrow(s, q.a, y) || dist(who(s, x), c) - dist(who(s, y), c)), best = near.find(id => sure(s, q.a, id)), by = !near.length ? "" : best !== undefined ? "sure" : q.self && n >= q.self ? "self" : "";
      if (by){ q.b = by === "sure" ? best : near[0]; q.m = n; q.by = by; if (by === "self") q.called = n; say(s, "both", { id:q.a, to:q.b, k:q.k, by }); } else if (n - q.at >= WAITS){ note(q, -1, by_a); over(q); say(s, "unsure", { id:q.a, k:q.k }); } continue;
    }
    // two of them look at it. What they find out about it goes into the log, however little it weighs
    if (n - q.m < LOOKS) continue; if (far || !tells(a, b, c)){ if (n - q.m >= WAITS){ note(q, 0, by_a); over(q); say(s, "unsure", { id:q.a, to:q.b, k:q.k }); } continue; }
    const both = two(s, a, b, c, q.far), light = isLight(s, q.k), all = ignites(both.eps, heed(q, n), theta); note(q, 1, both, { light, by:q.by }); over(q); if (!light) c.seen = n;
    // and if it ignites, all of them know, and it can go after it
    if (all && light) mind(q, both, [q.a, q.b]); say(s, "verdict", { id:q.a, to:q.b, k:q.k, light, all, by:q.by, x:c.x, y:c.y });
  }
  // and who sees something new, that none of the others is after already. Two who know that they can do it look whenever they like, but one that has nobody wonders about one thing at a time, not before it has been seen what came of the last one, and not when the sun is about to go down
  const busy = id => o.spots.some(q => q.a === id || q.b === id), held = holds(o.aware, n), taken = c => c.id === o.crumb || s.eyes.some(e => e.crumb === c.id) || o.spots.some(q => q.k === c.id) || n - (o.passed[c.id] ?? -999) < AGAIN || held.some(q => q.key === c.id), can = id => beside(o, id).some(m => !busy(m) && sure(s, id, m)), list = [];
  for (const id of o.ids) if (!busy(id)) for (const c of gleams(s)) if (!taken(c) && sees(s, who(s, id), c)) list.push([one(who(s, id), c, reach(s, who(s, id))).pe, can(id), id, c.id]);
  for (const [pe, , id, k] of list.sort((x, y) => y[1] - x[1] || y[0] - x[0])){
    if (busy(id) || o.spots.length >= MANY || o.spots.some(q => q.k === k)) continue; const help = !can(id), once = ignites(weight(pe, PREC), undefined, theta); if (help && (o.spots.some(q => q.help) || !once && (o.mode !== "swim" || n < o.calm || bt >= DAY - ASKS))) continue;
    if (help && once){ const q = { a:id, b:null, k }, w = { pe, prec:PREC, eps:weight(pe, PREC) }; note(q, -1, w); mind(q, w, [id]); o.passed[k] = n; say(s, "alone", { id, k }); break; }          // it is so near, or it is so hungry, that it asks nobody
    const self = help && rnd(s) < CURIOUS * (.5 + who(s, id).nature.social) * (1 - want.food) ? n + 2 + floor(rnd(s) * 3) : 0;
    o.spots.push({ a:id, b:null, k, at:n, m:0, by:"", help, self, far:reach(s, who(s, id)) });
    if (!once) say(s, "wonder", { id, k, help });
  }
  for (const k in o.passed) if (n - o.passed[k] >= AGAIN) delete o.passed[k];
  if (o.drawn && o.mode === "swim" && o.peered !== n && o.spots.length < MANY && bt < DAY - ASKS) peers(s, n, busy);
  return o.mode !== "swim" || o.energy >= .95 ? null : holds(o.aware, n).find(q => { const c = thing(s, q.key); return c && plain(c); }) || null;
}
// it is beside the bubble. Two of them look at it, and of all the seams it takes the one with which that is worth the most (§6.5): the one that is the least sure, and of those the nearest
function peers(s, n, busy){
  const o = s.one, c = bubble(s); if (o.spots.some(q => q.k === BUBBLE) || hypot(c.x - o.x, c.y - o.y) > c.r + o.R * (CLOAK + .25) + BESIDE + 50) return; const sal = draws(s, n), list = seams(o).filter(([a, b]) => !busy(a) && !busy(b)).map(([a, b]) => { const p = dist(who(s, a), c), q = dist(who(s, b), c); return { a:p < q ? a : b, b:p < q ? b : a, g:buys(sal, tomorrow(s, a, b), PREC), d:p + q }; }).sort((x, y) => y.g - x.g || x.d - y.d), q = list[0]; if (!q) return;
  const { a, b, d } = q, by = sure(s, a, b) ? "sure" : "self"; o.spots.push({ a, b, k:BUBBLE, at:n, m:n, by, help:false, self:0, far:d }); say(s, "both", { id:a, to:b, k:BUBBLE, by });
}
// while one of them is about to ask another one it swims no further, and does not let that thing drift away either. And when two of them look at it, it goes a little nearer, until they can tell
export const waits = s => on(s) && !!s.one.spots && s.one.spots.some(q => q.self || q.b !== null);
export function nearer(s){
  const o = s.one, l = on(s) && o.spots ? o.spots.filter(q => q.k !== BUBBLE) : [], q = l.find(q => q.b !== null) || l.find(q => q.self), c = q && thing(s, q.k); if (!c) return null; const e = q.b === null ? who(s, q.a) : o, dx = c.x - e.x, dy = c.y - e.y, d = hypot(dx, dy) || 1;
  if (e !== o){ const k = clamp((d / q.far - .5) / .3, 0, 1); return [(c.vx + dx / d * 40) * k, (c.vy + dy / d * 40) * k]; } const v = clamp((d - o.R - 70) * .9, 0, 62) + max(0, (c.vx * dx + c.vy * dy) / d); return [dx / d * v, dy / d * v];
}

/* ---- you ---- */
// what you can do for it is to feed it, and to say hello. There is nothing here with which it could be taught. You can tap one of the glimmers, and that shows itself. That is a help, but nobody learns anything from it
export function tickle(s, id){ const g = s.dock && s.dock.glims.find(g => g.id === id); if (!g || !plain(g)) return false; g.seen = beat(s); say(s, "tickle", { k:id, x:g.x, y:g.y }); return true; }

/* ---- the night. They sleep on it, and what holds is sewn, one seam after the other, before the sun comes up ---- */
export const SEWS = 112;
function sleepOn(s, n, bt){
  const d = s.dock, o = s.one; if (bt === SEWS && d.log.length){ const was = d.pairs, log = d.log, all = { ...was }; for (const q of log) if (q.v >= 0) all[q.way] ??= UNSURE; d.pairs = fold(all, log); d.log = []; d.sewing = o ? seams(o).filter(([a, b]) => sure(s, a, b) && !((was[key(a, b)] ?? UNSURE) >= SURE)) : []; say(s, "slept", { was, log, pairs:[...d.sewing] }); }
  if (bt > SEWS && bt % 2 === 0 && d.sewing.length && o){ const [a, b] = d.sewing.shift(); say(s, "sewn", { id:a, to:b, n:sewn(s), of:o.ids.length }); } if (bt === 0) d.sewing = [];
}

/* ---- each beat, and each step ---- */
export function docks(s, n, bt){
  comes(s, n, bt); const d = s.dock, o = s.one; if (!on(s)) return; sleepOn(s, n, bt); const up = !!o && HUNTS.includes(o.mode); if (o){ o.air = sewn(s) / o.ids.length; o.keen = o.ids.filter(id => beside(o, id).some(m => sure(s, id, m))); }          // how big the bubble is, and which of its eyes know what that means
  if (up && bt > (o.day === dayOf(s) ? 28 : 5) && bt < DAY - 14 && n % 7 === 3 && d.glims.filter(g => !g.home).length < OUT){ const p = pier(s), g = { id:s.next++, x:p.left + p.w * (.25 + .5 * rnd(s)), y:s.top + 30, vx:-30, vy:30, r:10 + 2 * rnd(s), at:n, seen:0, home:false, bare:false, w:rnd(s) * TAU }; d.glims.push(g); say(s, "glim", { k:g.id, x:g.x, y:g.y }); }
  for (const g of d.glims) if (!g.home && !(up && bt < DAY && o.spots && o.spots.some(q => q.k === g.id)) && (!up || bt >= DAY - 8 || g.seen && n - g.seen > 6 || n - g.at > 60)) g.home = true;
}
// the window has changed (fit in sim.mjs)
export function refit(s){ const d = s.dock; if (!d || d.W === s.W && d.H === s.H) return; const k = (s.bed - s.top) / (d.H - s.H + s.bed - s.top); for (const g of [...d.glims, ...(s.one && s.one.over ? [s.one.over] : []), ...bodies(s)]){ g.x *= s.W / d.W; g.y = s.top + (g.y - s.top) * k; if (g.x0 !== undefined){ g.x0 *= s.W / d.W; g.y0 = s.top + (g.y0 - s.top) * k; } } d.W = s.W; d.H = s.H; }
export function floats(s){
  refit(s); const d = s.dock, o = s.one, f = pier(s).foam, k = 1 - Math.exp(-STEP * 2.6);
  for (const g of d.glims){
    g.w += STEP * 2.1; if (o && o.crumb === g.id && o.mode === "grab"){ g.x += g.vx * STEP; g.y += g.vy * STEP; const e = who(s, o.eater); if (e && dist(e, g) < e.r + g.r + 3) burst(s, g, e); continue; }
    let [tx, ty] = current(s, g.x, g.y); if (g.home){ const dx = f[0] - g.x, dy = f[1] - g.y, q = hypot(dx, dy) || 1, v = g.bare ? 210 : 95; tx = dx / q * v; ty = dy / q * v; if (q < 34) g.in = true; } else if (g.seen){ tx *= .2; ty = ty * .2 - 6; }
    else if (o){ const dx = o.x - g.x, dy = o.y - g.y, q = hypot(dx, dy) || 1, v = clamp((q - o.R - 118) * .5, -60, 46); tx = tx * .55 + dx / q * v; ty = ty * .55 + dy / q * v; }          // it keeps its distance, and looks
    g.vx += (tx + 9 * cos(g.w * .7) - g.vx) * k; g.vy += (ty + 13 * sin(g.w) - g.vy) * k; g.x += g.vx * STEP; g.y += g.vy * STEP;
    if (!g.home) for (const e of s.eyes){ const dx = g.x - e.x, dy = g.y - e.y, q = hypot(dx, dy) || 1; if (q < e.r + g.r){ g.x = e.x + dx / q * (e.r + g.r); g.y = e.y + dy / q * (e.r + g.r); } } g.x = clamp(g.x, s.wall + g.r, s.W - s.wall - g.r); g.y = clamp(g.y, s.top + g.r + 3, s.bed - g.r - 4);
  } if (d.glims.some(g => g.in)) d.glims = d.glims.filter(g => !g.in);
}
// it was no light. The bubble is gone, and whoever lived in it goes home as fast as it can
function burst(s, g, e){ const o = s.one; g.bare = g.home = true; g.seen = beat(s); g.vx = (g.x - e.x) * 6; g.vy = (g.y - e.y) * 6; Object.assign(o, { crumb:null, mode:"gulp", since:s.t, till:s.t + 1 }); say(s, "burst", { id:e.id, k:g.id, x:g.x, y:g.y }); }

/* ---- the other way out ----
   When it has laid its eggs it swims to the dock, takes hold of it, and heaves itself up, one heave for each of its eyes. Up there it
   wears the bubble, with its water in it. Then it crawls along the dock to the next Eyequarium, and jumps in */
export const REACH = 6, CLIMB = 12, CRAWL = 13, LEAP = 3, ALL = REACH + CLIMB + CRAWL + LEAP, FAR = 640, STAND = 1.56;       // how many beats each of them takes; how far it is from one tank to the next, and how high it stands on its arms
export function way(s, o){ const p = pier(s), R = o.R, y = p.y - R * STAND; return { hold:[p.left - R * .72, s.top + R * 1.42], deck:[p.left + R * 1.05, y], edge:[s.W + FAR - R * .8, y], into:[s.W + FAR + R * 2.2, s.top + R * 1.6] }; }
export const heaveAt = (o, b) => 2 * (b - REACH) / floor(2 * (CLIMB - 1) / o.ids.length);      // which heave it is at, and how far into it. Each begins on a beat, or halfway to the next
// where it is after so many beats. Every heave gets it a little further than it slips back afterwards
export function whereabouts(s, o, b){
  const P = way(s, o), N = o.ids.length, go = ([a, z], [c, d], k, m = k) => [mix(a, c, k), mix(z, d, m)]; if (b < REACH) return go([o.over.x, o.over.y], P.hold, soft(b / REACH));
  if (b < REACH + CLIMB){ const h = heaveAt(o, b), i = min(N - 1, floor(h)), q = h - i, up = q < .45 ? soft(q / .45) * 1.18 : 1.18 - .18 * soft((q - .45) / .4), k = b > REACH + CLIMB - 1 ? 1 : clamp((i + (i === N - 1 ? min(1, up) : up)) / N, 0, 1); return go(P.hold, P.deck, soft((k - .3) / .7), soft(k / .86)); }
  b -= REACH + CLIMB; if (b < CRAWL){ const k = b / CRAWL - .13 / CRAWL * sin(b * TAU), e = k < .12 ? k * k / .24 : k - .06, [x, y] = go(P.deck, P.edge, clamp(e / .94, 0, 1)); return [x, y - o.R * .05 * abs(sin(b * Math.PI))]; }
  const u = min(1, (b - CRAWL) / 2), [x, y] = go(P.edge, P.into, u, u * u); return [x, y - o.R * 4.8 * u * (1 - u)];
}
// where it looks: at the end of the dock, as long as it is in the water or halfway up, and then along it
export const ahead = (s, o, e) => { const p = pier(s); return (s.t - o.since) / BEAT < REACH + CLIMB - 3 ? atan2(p.y - e.y, p.left + o.R - e.x) : 0; };
// true when it has got there
export function climbs(s){
  const o = s.one, b = (s.t - o.since) / BEAT, [x, y] = whereabouts(s, o, b), n = floor(b + 1e-6), h = floor(heaveAt(o, b) + 1e-6), at = { x, y }; o.vx = (x - o.x) / STEP; o.vy = (y - o.y) / STEP;
  if (b >= REACH && h !== o.over.h && h < o.ids.length){ o.over.h = h; say(s, "heave", { id:round(o)[h], i:h, n:o.ids.length, ...at }); } if (n === o.over.n) return b >= ALL; o.over.n = n; const up = REACH + CLIMB;
  if (n === REACH) say(s, "hold", at); if (n === up){ o.look = s.t + 2.5 * BEAT; say(s, "upon", { ids:[...o.ids], name:o.name, ...at }); } if (n > up && n < up + CRAWL) say(s, "step", { i:n - up - 1, ...at }); if (n === up + CRAWL) say(s, "leap", at); if (n === up + CRAWL + 2) say(s, "plunge", { name:o.name, ...at }); return b >= ALL;
}
