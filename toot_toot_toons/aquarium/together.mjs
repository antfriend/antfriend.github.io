// What they can be to each other. For a whole year each of them has eaten for itself. Then they find out that they can give.
//
// One that is hungry asks, and one that has plenty may give it a light. To ask is an action with a hope in it, like a look, and it is
// learned from in the same way (learn.mjs): by day what came of it only goes into a log, at night they sleep on it, and in the
// morning two who trust each other take hands. Two whom the player has introduced need not wait for that. Those who hold hands
// swim to one beat, what one of them eats feeds the others, and nobody who is held grows old.
//
// When five who are grown hold hands, the ring closes in the evening, and they wrap up together. What comes out in the morning is
// one creature that looks everywhere at once. From then on it is this that eats, sleeps, dreams and has children: the life
// that each of them has led begins again, one size up. Every night it dreams a story of whoever caught the most for all of
// them, and in the morning there is an egg in it with that story. When there are five it lays them on the stones and goes up
// among the stars, and there is a tank with five eggs at the bottom of it.
//
// That is how the first one ends. After it there is a dock, and with that comes another way of looking, and another way out (dock.mjs).
//
// In the big tank there are bodies of two, three and four eyes as well (bodies.mjs), and something at the bottom of it that one can talk to (lab.mjs).
//
// A tank in which nobody shares yet has `share` null, and then nothing in here does anything at all.
import { fit, BEAT, CONE, CRUMB, DAY, STEP, WAYS, awake, beatOf, between, clamp, current, dayOf, inTurn, mix, rnd, say, set, sight, turnTo, who } from "./sim.mjs";
import { FIRST, bear, christen, hand, nameOf, star } from "./family.mjs"; import { SURE, UNSURE, fold } from "./learn.mjs"; import { ASKS, BESIDE, CLOAK, ahead, berth, bubble, climbs, settled, way, docks, floats, learning, nearer, notices, on, ready, seams, sees, sewn, tether, thing, waits } from "./dock.mjs"; import { away, deepens, fresh as deeps, leads, sinks, teach } from "./deep.mjs"; import { alone, bodies, bodyOf, eats, hails, sits, small, swims, wanted } from "./bodies.mjs"; import { bigEye, downs, gazing, goalOf, labs, nook, steers, touch, wise } from "./lab.mjs"; import { going, look } from "./finds.mjs";
const TAU = Math.PI * 2, UP = -Math.PI / 2, { cos, sin, atan2, hypot, min, max, abs, exp } = Math;

export const FIVE = 5, EGGS = 5, GIFT = .2, NEED = .42, PLENTY = .54, HEAR = 340, GAP = 46, ROOM = 34;       // how many make a ring, and how many eggs; what a gift is worth; how hungry one must be to ask, and how full to be asked; how far a call goes; and how long two arms are that hold each other
export const THIRD = 3, SIZE = 2;                                                                      // which great one is the first to take its eggs along, and how many times as wide and as deep the tank is that it takes them to
export const LISTENS = 16, WHOLE = .35, ARMS = 95;                                                       // for how many beats one that was greeted waits to meet somebody; how full the great one must be to dream; how far its arms reach past its eyes
export const fresh = () => ({ share:null, gave:0, gaveAt:0, hello:null, deals:[], hands:[], one:null, eggs:[], great:[], cards:[], gift:null, dock:null, lab:null });

/* ---- who holds whom. A chain is a list, and each holds the hands of the one before it and the one after it ---- */
const far = (a, b) => hypot(a.x - b.x, a.y - b.y);
export const chainOf = (s, id) => s.hands.find(c => c.includes(id)), held = (s, e) => e.mode === "one" || s.hands.some(c => c.includes(e.id)) || bodies(s).some(b => b.guests.includes(e.id)), lead = (s, e) => { const c = s.hands.length && chainOf(s, e.id); return c && who(s, c[0]) || e; };
export const holds = (s, id) => { const c = chainOf(s, id); if (!c) return []; const i = c.indexOf(id); return [c[i - 1], c[i + 1]].filter(v => v !== undefined); };
const holding = (B, e, E) => !!B && B.guests.some(id => id === e.id || !!E && E.ids.includes(id)), related = (s, a, b) => { const c = chainOf(s, a.id), A = bodyOf(s, a), B = bodyOf(s, b); return !!c && c.includes(b.id) || !!A && A === B || holding(A, b, B) || holding(B, a, A); };
// two of them take hands. Whoever has none free lets go of one side, and the other one comes in between: so there is always room
export function link(s, a, b){
  if (related(s, a, b)) return; const kept = [a, b].filter(e => e.old && e.mode !== "one").map(e => { e.old = false; e.leave = dayOf(s) + 1; return e.id; });              // and an old one that is held need not go
  if (a.mode === "one" || b.mode === "one"){ const A = bodyOf(s, a), B = bodyOf(s, b), host = A && A === s.one || !B || A && B !== s.one && A.ids.length >= B.ids.length ? A : B, q = host === A ? b : a; host.guests.push(q.id); say(s, "hands", { id:q.id, to:(q === a ? b : a).id, n:0, kept }); return; }
  const A = chainOf(s, a.id), B = chainOf(s, b.id); if (!A && !B) s.hands.push([a.id, b.id]);
  else if (A && B){ const i = A.indexOf(a.id), at = i ? i + 1 : 0, first = at === 0 ? B.indexOf(b.id) >= B.length / 2 : B.indexOf(b.id) < B.length / 2; A.splice(at, 0, ...(first ? B : [...B].reverse())); s.hands.splice(s.hands.indexOf(B), 1); }
  else { const c = A || B, [old, id] = A ? [a.id, b.id] : [b.id, a.id], i = c.indexOf(old); c.splice(i ? i + 1 : 0, 0, id); }
  say(s, "hands", { id:a.id, to:b.id, n:chainOf(s, a.id).length, kept });
}
const tidy = s => { for (const c of s.hands) for (let i = c.length - 1; i >= 0; i--){ const e = who(s, c[i]); if (!e || e.mode === "rise" || e.mode === "one") c.splice(i, 1); } s.hands = s.hands.filter(c => c.length > 1); if (s.one) s.one.guests = s.one.guests.filter(id => { const e = who(s, id); return e && e.mode !== "rise" && (e.mode !== "one" || !!small(s, e)); }); };
// a child of two who hold hands is born between them, and holds both
export function cradle(s, c, a, b){ const q = s.share && chainOf(s, a.id); if (!q || !q.includes(b.id)) return; const i = q.indexOf(a.id); q.splice(q[i - 1] === b.id ? i : i + 1, 0, c.id); }

/* ---- asking and giving. A deal is between two of them: `a` was asked and `b` asked, or the player has introduced them, or they
   trust each other and are about to take hands. One after the other, for nobody can do two things at once ---- */
const has = (s, e) => (bodyOf(s, e) || e).energy, takes = (s, e, q) => { const b = bodyOf(s, e); if (b) b.energy = clamp(b.energy + q / b.ids.length, 0, 1); else e.energy = clamp(e.energy + q, 0, 1); };
export const free = (s, e) => !!e && e.mate === null && (awake(e) || e.mode === "one" && ["swim", "gulp"].includes(bodyOf(s, e)?.mode)), expected = (s, id) => !!s.lab && !!s.lab.me && !s.lab.exit && s.lab.me.id === id, busy = (s, id) => s.deals.some(d => d.a === id || d.b === id) || away(s, id) || expected(s, id);          // (and whoever knows that it is waited for somewhere else does not tie itself to anybody any more)
const trusts = (a, b) => a.trust[b.id] ?? UNSURE;
// instead of looking for food it asks somebody: whom it trusts, and who is near
export function asks(s, e, n){
  if (e.energy >= NEED || n < e.asked || busy(s, e.id)) return false; const all = s.eyes.filter(o => o !== e && free(s, o) && !busy(s, o.id) && !related(s, o, e) && has(s, o) > PLENTY && far(o, e) < HEAR); if (!all.length) return false;
  const o = all.sort((p, q) => (trusts(e, q) - trusts(e, p)) * 3 + far(p, e) - far(q, e))[0]; e.asked = n + 14; e.look = "at"; e.at = o.id; e.next = n + 3; s.deals.push({ a:o.id, b:e.id, kind:"ask", at:n, step:0 }); say(s, "ask", { id:e.id, to:o.id }); return true;
}
// you have said hello to one of them; and if you had just said it to another one, those two come together
export function hello(s, e){
  if (!s.share) return; if (s.lab && s.hello && (s.hello.key || s.hello.big) && beatOf(s) - s.hello.at < LISTENS){ const h = s.hello; s.hello = { id:e.id, at:beatOf(s) }; return h.key ? look(s, h.key) : touch(s); } if (s.big && s.hello && s.hello.elder && e.mode !== "one" && beatOf(s) - s.hello.at < LISTENS){ const no = s.hello.elder; s.hello = null; teach(s, e.id, no); return; } const h = s.hello, o = h && beatOf(s) - h.at < LISTENS && who(s, h.id); s.hello = { id:e.id, at:beatOf(s) }; if (!o || o === e || o.mode === "one" && bodyOf(s, o) === bodyOf(s, e)) return;
  if (alone(s, o) || alone(s, e)) return void say(s, "aloof", { id:alone(s, e) ? e.id : o.id, to:alone(s, e) ? o.id : e.id });          // there is one that is friendly to everybody and takes nobody's hand
  if (related(s, o, e)) return void say(s, "squeeze", { id:o.id, to:e.id }); if (s.deals.some(d => d.kind === "meet" && [d.a, d.b].includes(o.id) && [d.a, d.b].includes(e.id))) return; s.deals.push({ a:o.id, b:e.id, kind:"meet", at:0, step:-1 }); say(s, "meet", { id:o.id, to:e.id });
}
// or you have said hello to an elder: and if you had just said it to one of the small ones, that one goes there, to be taught. (A great one is not sent. It goes when it wants to: deep.mjs)
export function visit(s, no){ if (!s.share) return; const h = s.hello, q = h && h.id !== undefined && beatOf(s) - h.at < LISTENS && who(s, h.id), own = !!q && q.mode === "one" && bodyOf(s, q) === s.one, o = own || q && q.mode === "one" ? null : q; say(s, "elder", { no, alone:!o, ...(own ? { own } : {}) }); if (o){ s.hello = null; teach(s, o.id, no); } else s.hello = { elder:no, at:beatOf(s) }; }
function deal(s, d, n){
  const a = who(s, d.a), b = who(s, d.b), end = () => { d.done = true; for (const e of [a, b]) if (e && e.mode === "swim") e.next = n; }, weak = e => e && e.mode === "out" && d.kind === "meet", soon = e => free(s, e) || weak(e) || !!e && e.mode === "one" && ["wind", "jet", "grab", "emerge", "join"].includes(bodyOf(s, e)?.mode); if (!free(s, a) && !weak(a) || !free(s, b) && !weak(b)) return d.kind === "meet" && soon(a) && soon(b) && n < (d.at ||= n) + 40 ? undefined : end();       // the great one may be after a light just now
  if (d.step < 0){ if (s.deals.some(q => q !== d && !q.done && q.step >= 0 && [q.a, q.b].some(id => id === d.a || id === d.b))) return n > (d.at ||= n) + 60 ? end() : undefined; if (related(s, a, b)) return end(); d.step = 1; d.at = n; }        // it waits until both have time
  if (d.step === 0){                       // it was asked, and makes up its mind: whoever is kind says yes more often, and anybody to one that it trusts
    if (n < d.at + 2) return; if (has(s, a) < .45 || a.mode !== "one" && rnd(s) > clamp(.15 + .45 * a.nature.social + (trusts(a, b) - UNSURE) / 100, .05, 1)){ b.favours.push({ way:a.id, v:0 }); say(s, "refuse", { id:a.id, to:b.id }); return end(); } d.step = 1; d.at = n;
  }
  for (const [e, o] of [[a, b], [b, a]]) if (e.mode === "swim"){ e.look = "at"; e.at = o.id; e.next = n + 2; }
  if (d.step === 1){                       // they swim to each other, and one of them reaches out
    if (far(a, b) - a.r - b.r > 92 && n - d.at < 14) return; if (d.kind === "hands"){ link(s, a, b); return end(); }
    const [f, t] = d.kind === "meet" && has(s, b) > has(s, a) ? [b, a] : [a, b]; if (has(s, f) < .28 || d.kind === "meet" && t.mode !== "out" && has(s, t) > .9){ if (d.kind === "meet"){ friends(s, a, b); return end(); } say(s, "nothing", { id:f.id, to:t.id }); return end(); }          // two who have been introduced take hands in any case
    d.step = 2; d.at = n; d.from = f.id; d.to = t.id; d.much = min(GIFT, has(s, f) - .12); takes(s, f, -d.much); say(s, "give", { id:f.id, to:t.id }); return;
  }
  if (n < d.at + 3) return; const f = who(s, d.from), t = who(s, d.to); takes(s, t, d.much); t.favours.push({ way:f.id, v:1 }); f.favours.push({ way:t.id, v:1 }); if (!s.gave++){ s.gaveAt = s.t; s.gift = [f.id, t.id]; }          // the light has come, and it says thank you: that is something for both of them to sleep on
  if (t.mode === "out"){ set(s, t, "swim"); say(s, "revive", { id:t.id }); } say(s, "take", { id:t.id, to:f.id }); if (d.kind === "meet") friends(s, f, t); end();
}

const friends = (s, a, b) => { for (const [e, o] of [[a, b], [b, a]]) e.trust[o.id] = max(trusts(e, o), SURE); link(s, a, b); wanted(s, a, b); };

/* ---- each beat ---- */
export function social(s, n, bt){
  tidy(s); if (bt === 1) for (const e of s.eyes){ if (e.favours.length){ const t = {}; for (const q of e.favours) t[q.way] = trusts(e, { id:q.way }); Object.assign(e.trust, fold(t, e.favours)); e.favours = []; } for (const id in e.trust) if (!who(s, +id)) delete e.trust[id]; }          // they have slept on it
  for (const d of [...s.deals]) if (!d.done) deal(s, d, n); s.deals = s.deals.filter(d => !d.done);
  if (bt > 7 && bt < DAY - 18 && bt % 4 === 2 && s.deals.length < 2){        // those who trust each other take hands
    let best = null, top = 0; for (const a of s.eyes) for (const b of s.eyes) if (a.id < b.id && free(s, a) && free(s, b) && !busy(s, a.id) && !busy(s, b.id) && !related(s, a, b) && trusts(a, b) >= SURE && trusts(b, a) >= SURE && open(s, a) && open(s, b)){ const q = trusts(a, b) + trusts(b, a) - far(a, b) / 9; if (q > top){ top = q; best = [a, b]; } }
    if (best) s.deals.push({ a:best[0].id, b:best[1].id, kind:"hands", at:n, step:1 });
  }
  if (!s.gave && bt >= 18 && bt < DAY - 20 && !s.deals.length) findOut(s, n); if (s.great.length) docks(s, n, bt); if (s.big){ shines(s, n, bt); deepens(s, n, bt); labs(s, n, bt); } if (s.one) grows(s, n, bt);
}
// (a small body that is happy as it is does not look for anybody else. One that has grown old does, and so does one that does not know yet. And where there is a big eye that teaches, nobody runs after a great one)
const open = (s, e) => { const b = small(s, e); return b ? b.sure === null || b.leave !== null : !alone(s, e) && !(wise(s) && e.mode === "one"); };
// somebody has to be the first. It is the emptiest of them, and the one near it that has the most
function findOut(s, n){
  const up = s.eyes.filter(e => free(s, e) && (e.mode === "swim" || e.mode === "one")), b = up.sort((p, q) => p.energy - q.energy)[0], a = b && up.filter(o => o.energy > b.energy + .08 && o.energy > .4).sort((p, q) => far(p, b) - 500 * p.energy - far(q, b) + 500 * q.energy)[0]; if (!a) return;
  b.look = "at"; b.at = a.id; b.next = n + 3; s.deals.push({ a:a.id, b:b.id, kind:"ask", at:n, step:1 }); say(s, "ask", { id:b.id, to:a.id });
}

/* ---- each step ---- */
const pull = (s, e, x, y) => { if (e.mode === "one"){ const b = small(s, e); if (b && b.mode !== "exit" && b.mode !== "go"){ b.vx += x / b.ids.length; b.vy += y / b.ids.length; } } else if (e.mode !== "out" && e.mode !== "cocoon"){ e.vx += x; e.vy += y; } };
export function together(s){
  for (const d of s.deals){ if (d.step < 1) continue; const a = who(s, d.a), b = who(s, d.b); if (!a || !b) continue; const dx = b.x - a.x, dy = b.y - a.y, q = hypot(dx, dy) || 1, v = clamp((q - a.r - b.r - GAP) * 1.7, -60, 170), k = STEP * 2.6; for (const [e, z] of [[a, 1], [b, -1]]){ const o = small(s, e); if (o) { o.vx += (z * dx / q * v - o.vx) * k; o.vy += (z * dy / q * v - o.vy) * k; } else if (e.mode === "swim") pull(s, e, (z * dx / q * v - e.vx) * k, (z * dy / q * v - e.vy) * k); } }
  for (const c of s.hands) for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) if (!away(s, c[i]) && !away(s, c[j])) (j === i + 1 ? tie : room)(s, who(s, c[i]), who(s, c[j])); if (s.dock) floats(s); if (s.big) sinks(s); if (s.lab){ steers(s); for (const b of bodies(s)) for (const id of b.guests){ const e = who(s, id), o = e && b.ids.map(id => who(s, id)).filter(Boolean).sort((p, q) => far(p, e) - far(q, e))[0]; if (o && !away(s, id) && !away(s, o.id)) tie(s, o, e); } swims(s); } if (!s.one) return;
  for (const id of s.one.guests){ const e = who(s, id); if (e) tie(s, nearest(s, e), e); } goes(s);
}
// two arms that hold each other: they give a little, and what there is to eat goes from the full one to the empty one
function tie(s, a, b){
  if (!a || !b) return; const dx = b.x - a.x, dy = b.y - a.y, d = hypot(dx, dy) || 1, nx = dx / d, ny = dy / d, x = d - a.r - b.r - GAP, near = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny, f = clamp(x * (x > 0 ? 5 : 8), -340, 460) + near * (x > 0 ? 1.7 : 3), k = f * STEP * .5;
  pull(s, a, nx * k * (a.mode === "jet" ? .35 : 1), ny * k * (a.mode === "jet" ? .35 : 1)); pull(s, b, -nx * k * (b.mode === "jet" ? .35 : 1), -ny * k * (b.mode === "jet" ? .35 : 1));
  if (still(a) || still(b)) return; const q = (has(s, a) - has(s, b)) * .16 * STEP; takes(s, a, -q); takes(s, b, q);
}
// and the others in the same chain leave each other room
function room(s, a, b){ if (!a || !b) return; const dx = b.x - a.x, dy = b.y - a.y, d = hypot(dx, dy) || 1, x = d - a.r - b.r - ROOM; if (x > 0) return; const near = (b.vx - a.vx) * dx / d + (b.vy - a.vy) * dy / d, k = (x * 8 + min(0, near) * 3) * STEP * .5; pull(s, a, dx / d * k, dy / d * k); pull(s, b, -dx / d * k, -dy / d * k); }
const still = e => e.mode === "cocoon" || e.mode === "egg" || e.mode === "emerge" || e.mode === "out";

/* ---- the great one ---- */
const people = s => s.one.ids.map(id => who(s, id)), nearest = (s, c) => people(s).sort((p, q) => far(p, c) - p.r - far(q, c) + q.r)[0];
export const together5 = (s, c) => c.map(id => who(s, id)).filter(e => e && e.adult && (awake(e) || e.mode === "out"));
// what this evening is for: "ring", if enough of them hold hands, "lay", if it has all its eggs, or "" for the usual things. (But as long as somebody is about to leave for good, the ring does not close)
export const five = s => s.hands.some(c => together5(s, c).length >= FIVE), tonight = s => !s.share ? "" : s.one ? s.eggs.length >= EGGS && s.one.stays !== dayOf(s) || s.one.mode === "lay" || s.one.mode === "rise" ? "lay" : "" : !going(s) && five(s) ? "ring" : "";
// its name is made of theirs: the first half of each, one after the other
export const nameAll = list => { let t = "", was = null, n = 0; for (const e of list){ if (e.cap === was || n > 5) continue; t += FIRST[was = e.cap]; n++; } return t[0] + t.slice(1).toLowerCase(); };
/* Where each of them sits in it: climbers on top, divers below, drifters at the sides, and as close together as they fit round the heart. When there is one more of
   them, those who have sat side by side so far (`kept`, by their numbers in the list) go on doing so if they can: else what they have learned together would be lost */
export function seats(list, kept = []){
  const N = list.length, k = [.8, .8, .75, .71, .67][clamp(N - 4, 0, 4)], core = 15, round = v => Math.round(v * 100) / 100, count = { up:0, along:0, down:0 }, all = { up:0, along:0, down:0 }; for (const e of list) all[e.form || "along"]++; let best = null;
  const first = list.map(e => { const w = e.form || "along", i = count[w]++, m = i - (all[w] - 1) / 2; return w === "up" ? UP + m * .8 : w === "down" ? -UP - m * .8 : (i % 2 ? Math.PI : 0) + (i >> 1) * .7 * (i % 2 ? 1 : -1) + .06; });
  for (let go = 0; go < 14; go++){       // a few ways of sitting down, and the closest of them
    const P = list.map((e, i) => { const q = first[i] + .34 * sin(go * 2.3 + i * 1.7) * (go ? 1 : 0), d = 90 + 40 * cos(go * 1.9 + i * 2.6); return { x:cos(q) * d, y:sin(q) * d, r:e.r * k }; });
    for (let n = 0; n < 260; n++){ const step = n < 200 ? .9 : .25; for (const p of P){ const d = hypot(p.x, p.y) || 1; p.x -= p.x / d * step; p.y -= p.y / d * step; } for (let q = 0; q < 5; q++){ for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++){ const a = P[i], b = P[j], dx = b.x - a.x || .01 * (i + 1), dy = b.y - a.y || .01, d = hypot(dx, dy), gap = (a.r + b.r) * 1.05 + 3 - d; if (gap > 0){ const w = gap / d / 2; a.x -= dx * w; a.y -= dy * w; b.x += dx * w; b.y += dy * w; } } for (const p of P){ const d = hypot(p.x, p.y) || 1, out = p.r + core - d; if (out > 0){ p.x += p.x / d * out; p.y += p.y / d * out; } } } }
    const cx = (min(...P.map(p => p.x - p.r)) + max(...P.map(p => p.x + p.r))) / 2, cy = (min(...P.map(p => p.y - p.r)) + max(...P.map(p => p.y + p.r))) / 2, R = max(...P.map(p => hypot(p.x - cx, p.y - cy) + p.r)); const turn = kept.length ? P.map((p, i) => [atan2(p.y, p.x), i]).sort((a, b) => a[0] - b[0]).map(q => q[1]) : [], parted = kept.filter(([a, b]) => ![1, N - 1].includes(abs(turn.indexOf(a) - turn.indexOf(b)))).length, cost = R + 20 * parted; if (!best || cost < best.cost - .5) best = { cost, seats:P.map(p => ({ x:round(p.x - cx), y:round(p.y - cy), r:round(p.r) })), heart:{ x:round(-cx), y:round(-cy) }, R:round(R) };
  } delete best.cost; return best;
}
const now = (s, mode, secs = 1e9) => { const o = s.one; o.mode = mode; o.since = s.t; o.till = s.t + secs; };
// where it sleeps: so that there is room beside it for a dream, and if there is a bubble, next to that and not under it. Or beside the big eye, as long as it has to talk to that
export function rests(s){ if (downs(s)) return nook(s); const o = s.one, b = bubble(s), wide = s.W > s.H, y = s.top + (s.bed - s.top) * (wide ? .55 : .7); return { x:!wide ? s.W / 2 : o.x < s.W / 2 && (!b || s.big) ? s.W * .27 : b ? clamp(b.x - b.r - o.R * CLOAK - BESIDE, s.W * .5, s.W * .73) : s.W * .73, y }; }
// and where it wants to be while it is awake: at the bubble when it is drawn there, and in the evening where it is going to sleep. Or nowhere
const heads = s => !bubble(s) ? null : downs(s) ? nook(s) : s.one.drawn ? berth(s) : beatOf(s) % (2 * DAY) >= DAY - ASKS ? rests(s) : null;
const home = s => ({ x:clamp(s.one.x, s.wall + s.one.R * 1.45, s.W - s.wall - s.one.R * 1.45), y:s.top + (s.bed - s.top) * .53 });
export function closes(s, n){              // the ring closes
  const list = s.hands.map(c => together5(s, c)).sort((a, b) => b.length - a.length)[0].slice(0, 8), N = list.length, wide = list.reduce((a, e) => a + 2 * e.r + 34, 0) / TAU + 6, mid = k => list.reduce((a, e) => a + e[k], 0) / N, name = christen(s, nameAll(list)), knit = (s.lab && s.lab.knit || []).filter(q => q.every(id => list.some(e => e.id === id))), body = seats(list, knit.map(q => q.map(id => list.findIndex(e => e.id === id))));
  const o = s.one = { no:s.great.length + 1, name, ids:list.map(e => e.id), guests:[], mode:"ring", since:s.t, till:1e9, x:clamp(mid("x"), s.wall + wide + 70, s.W - s.wall - wide - 70), y:clamp(mid("y"), s.top + wide + 70, s.bed - wide - 60), vx:0, vy:0, a:UP, w:0, wide, turn:0, dir:1, ...body, energy:mid("energy"), day:null, crumb:null, eater:null, fed:{}, lead:list[0].id, side:1, pulse:s.t - 9, push:0, look:0 };
  let best = 1e18; for (const dir of [1, -1]) for (let k = 0; k < 32; k++){ const turn = k / 32 * TAU, cost = list.reduce((a, e, i) => a + (o.x + cos(turn + dir * i * TAU / N) * wide - e.x) ** 2 + (o.y + sin(turn + dir * i * TAU / N) * wide - e.y) ** 2, 0); if (cost < best){ best = cost; o.turn = turn; o.dir = dir; } }
  for (const e of list){ if (e.mode === "out") say(s, "revive", { id:e.id }); e.act = null; e.crumb = null; e.look = "at"; e.old = false; e.leave = null; set(s, e, "one"); } s.deals = []; tidy(s); o.from = n; if (s.lab) s.lab.knit = null; if (on(s)) for (const [a, b] of knit) s.dock.pairs[min(a, b) + "-" + max(a, b)] = SURE + 15; say(s, "gather", { ids:[...o.ids], name });
}
/* What it does, beat by beat */
function grows(s, n, bt){
  const o = s.one, N = o.ids.length, q = n - o.from;
  if (o.mode === "ring"){ if (q >= 5 && q < 5 + N) say(s, "syllable", { id:o.ids[q - 5], i:q - 5, n:N }); if (q === 7 + N){ now(s, "cocoon"); say(s, "wrapped", { ids:[...o.ids], name:o.name }); } return; }
  if (o.mode === "cocoon"){ if (bt === 8){ now(s, "emerge", 4 * BEAT); o.day = dayOf(s); o.out = s.t; o.energy = max(o.energy, .55); s.party = n + 20; say(s, "whole", { ids:[...o.ids], name:o.name, x:o.x, y:o.y }); } else if (n % 8 === 0) say(s, "stir", { ids:[...o.ids], x:o.x }); return; }
  if (bt === 1) o.fed = {}; if (bt === 2 && o.mode === "sleep") now(s, "swim"); if (bt >= DAY + 3 && ["swim", "wind", "jet", "grab", "gulp"].includes(o.mode) && !gazing(s)){ o.crumb = null; now(s, "sleep"); } if (o.mode === "sleep" && n % 8 === 0) say(s, "stir", { ids:[...o.ids], x:o.x });
  if (o.mode === "swim" && (n + 40) % 64 === 0) say(s, "choir", { ids:[...o.ids], x:o.x });
  if (bt === DAY - 7 && o.mode !== "lay" && o.mode !== "rise") joins(s);
  // when it has five, it lays them on the stones, one by one, and goes. If it can get up on the dock that takes longer, so it begins earlier
  // From the third one on it does not leave them behind: it takes them along, into a tank that is twice as wide and twice as deep (arrives)
  // (And as long as it has to talk to the big eye it does not go at all: lab.mjs.)
  // And if it has learned something today that it wants to sleep on, there will be one more seam tomorrow, and it stays for that: it is not going to leave when the bubble is nearly big enough
  const over = ready(s), takes = over && !s.big && o.no >= THIRD, due = bt === DAY - (over ? 30 : 18) && s.eggs.length >= EGGS && !(s.lab && (s.lab.down || s.lab.exit && !s.lab.exit.gone)); if (due && !over && learning(s)){ o.stays = dayOf(s); say(s, "linger", { name:o.name, x:o.x, n:sewn(s), of:N }); } else if (due){ o.crumb = null; o.guests = []; o.from = n; if (over) o.over = { n:-1, h:-1, x:0, y:0 }; if (takes) o.takes = true; now(s, "lay"); say(s, "laying", { name:o.name, x:o.x, ...(over ? { over } : {}), ...(takes ? { takes } : {}) }); }
  if (o.mode === "lay" && n - o.from >= 7 && (n - o.from) % 2 === 1){ const i = (n - o.from - 7) / 2, e = s.eggs[i]; if (e && o.takes) return; if (e){ e.x = o.x; e.y = o.y + o.R * .7; e.vx = 0; e.vy = 30; e.to = nest(s, i); say(s, "lay", { i, x:e.x, y:e.y, name:e.name, cap:e.cap, iris:e.iris }); } else if (i >= s.eggs.length && o.over){ now(s, "rise"); Object.assign(o.over, { x:o.x, y:o.y }); s.party = n + 32; say(s, "leaves", { ids:[...o.ids], name:o.name, x:o.x }); } else if (i >= s.eggs.length){ now(s, "rise", 13 * BEAT); say(s, "soar", { ids:[...o.ids], name:o.name, x:o.x }); } }
  if (o.over && o.mode === "rise" && o.x < s.W + o.R) for (const e of s.eyes) if (e.mode === "swim" && !e.owl && e.mate === null) Object.assign(e, { look:"at", at:o.ids[0], next:n + 2 });          // those who stay look after it
  if (on(s) && !away(s, o.ids[0])){ const w = notices(s, n, bt); if (w && !dealing(s)) after(s, w.key, w.by); }          // and what it goes after is what its eyes agree about
}
// where its eggs come to lie. When there is somebody at the bottom who looks after them, they lie round that
const nest = (s, i) => { const q = wise(s) && bigEye(s); return q ? q.x + [-1.5, 1.45, -1.95, 1.85, -2.4][i % 5] * q.r : s.W * (.17 + .15 * i); };
const dealing = s => s.deals.some(d => d.step > 0 && (s.one.ids.includes(d.a) || s.one.ids.includes(d.b)));
// there is something, and one or two of its eyes have seen it
function after(s, k, by){ s.one.crumb = k; if (on(s)) s.one.by = by; now(s, "wind", Math.ceil(beatOf(s) * 2 + .5) / 2 * BEAT - s.t); say(s, "spot", { id:by[0], crumb:k, by }); }
// whoever holds its hand in the evening, and is grown, is let in. But not when the bubble is just as big as all of those who are in it
function joins(s){
  if (ready(s)) return; const o = s.one, new5 = [...new Set(o.guests.flatMap(id => chainOf(s, id) || [id]))].map(id => who(s, id)).filter(e => e && e.adult && awake(e)).slice(0, 8 - o.ids.length); if (!new5.length) return; const kept = on(s) ? seams(o).map(q => q.map(id => o.ids.indexOf(id))) : [];
  for (const e of new5){ o.ids.push(e.id); e.act = null; e.crumb = null; e.old = false; e.leave = null; set(s, e, "one"); } Object.assign(o, seats(people(s), kept)); tidy(s); for (const e of new5) say(s, "join", { id:e.id, name:o.name });
}
// what all of them dream: a story of one of them. Whoever has caught the most today comes first, but nobody has a second egg before everybody has
// one: so five of them leave five, and with more of them, those who catch the least are left out. And an old story rather than a new one
export function dreamOfAll(s){
  const o = s.one; if (!o || o.day === null || !["swim", "wind", "jet", "grab", "gulp"].includes(o.mode) || s.eggs.length >= EGGS || o.energy < WHOLE) return null; const had = s.eggs.map(q => q.page.no), order = turns(s), most = max(...o.ids.map(id => o.fed[id] || 0));
  for (const id of order){ const e = who(s, id), pages = e.pages.filter(p => !had.includes(p.no)); if (!pages.length) continue; const old = p => (1 + (p.told || 0) + (p.kind === e.form)) * (s.eggs.some(q => q.cap === p.by.cap) ? 1 : 4); let r = rnd(s) * pages.reduce((a, p) => a + old(p), 0); return { id, most:(o.fed[id] || 0) === most, page:pages.find(p => (r -= old(p)) < 0) || pages[0], caught:o.fed[id] || 0, all:true }; } return null;
}
export const turns = s => { const o = s.one, eggs = id => s.eggs.filter(q => q.first === id).length; return [...o.ids].sort((a, b) => eggs(a) - eggs(b) || (o.fed[b] || 0) - (o.fed[a] || 0) || (b === o.lead) - (a === o.lead)); };
// and what comes of it. A story makes a body: the egg has the colour of whoever this happened to, even if that one has long been a star. So a
// colour that nobody has had for years comes back, as long as somebody has told its story. And it has the eye of the one that dreamed it, or of the next one
export function carry(s, d){ const o = s.one; if (!o) return; const a = who(s, d.id), i = o.ids.indexOf(d.id), b = who(s, o.ids[(i + 1 + s.eggs.length % (o.ids.length - 1)) % o.ids.length]), cap = d.page.by.cap, iris = d.page.by.id === a.id ? b.iris : a.iris, egg = { cap, iris, first:a.id, last:b.id, page:d.page, name:christen(s, nameOf(cap, iris)), at:s.t }; s.eggs.push(egg); say(s, "egg", { id:a.id, to:b.id, cap, iris, page:d.page, name:egg.name, n:s.eggs.length }); }

/* The bell: 0 at rest, 1 drawn in. It closes fast and opens slowly */
export const drawn = (o, t) => { const p = t - o.pulse, u = clamp(p / .2, 0, 1); return o.push * (p < .2 ? u * u * (3 - 2 * u) : exp(-(p - .2) * 2.3)); };
const beats = (o, t, push) => { o.pulse = t; o.push = push; };
export function throbs(s, k){              // it swims on every fourth beat: to and fro, at the depth of whoever caught the last light. Or to the bubble when it is drawn there, and twice as fast if that is far
  const o = s.one; if (!o || k % 4 || !["swim", "gulp"].includes(o.mode) || waits(s)) return; const b = bubble(s) && berth(s), to = heads(s), far = to ? hypot(to.x - o.x, to.y - o.y) : 0; if (k % 8 && far < 240) return;
  const z = b ? tether(s) : 0, edge = s.wall + o.R * 1.6, left = b ? min(mix(edge, b.x, z), b.x) : edge, right = b ? max(b.x, left + 40) : s.W - edge; if (to) o.side = -1; if (o.x < left + 30) o.side = 1; else if (o.x > right - 30) o.side = -1; const x = to ? to.x : o.side > 0 ? right : left, y = to ? to.y : mix(depth(s), b ? b.y : 0, z);
  const v = !to ? 84 : far < 240 ? clamp(far, 16, 110) : min(170, far * .6), power = clamp(v / 105, .3, 1), a = atan2((y - o.y) * (to ? 1 : 1.4), x - o.x); o.vx += cos(a) * v; o.vy += sin(a) * v * .72 - 8 * power; beats(o, s.t, power); say(s, "throb", { ids:[...o.ids], power, x:o.x });
}
// at the depth of whoever caught the last light
const depth = s => s.top + (s.bed - s.top) * { up:.36, along:.52, down:.7 }[(who(s, s.one.lead) || {}).form || "along"];
const wayTo = a => abs(turnTo(a, UP)) < .8 ? "up" : abs(turnTo(a, -UP)) < .8 ? "down" : "along";
function goes(s){                          // where it goes, step by step
  const o = s.one, t = s.t, c = o.crumb && thing(s, o.crumb), up = ["swim", "wind", "jet", "grab", "gulp"].includes(o.mode), [cu, cv] = current(s, o.x, o.y), k = 1 - exp(-STEP * (o.mode === "jet" ? .7 : 1)); let tx = 0, ty = 0;
  if (o.mode === "emerge" && t >= o.till) now(s, "swim"); if (o.mode === "gulp" && t >= o.till) now(s, "swim"); if (["wind", "jet", "grab"].includes(o.mode) && (!c || o.mode !== "wind" && t >= o.till)){ o.crumb = null; now(s, "swim"); }
  if (o.mode === "swim" && o.energy < .95 && !on(s) && !dealing(s)) looks(s); const near = o.mode === "swim" && (s.big && (leads(s) || visits(s)) || nearer(s));
  if (o.mode === "wind" && t >= o.till){ const alone = on(s) && (!o.by || o.by.length < 2), d = hypot(c.x - o.x, c.y - o.y), v = clamp((d - o.R - ARMS * .5) * 1.7, 40, 330) * (alone ? between(s, .72, 1.2) : 1), a = atan2(c.y - o.y, c.x - o.x) + (alone ? between(s, -.18, .18) : 0);          // with one eye it cannot tell how far it is
    o.vx = cu + cos(a) * v; o.vy = cv + sin(a) * v; beats(o, t, 1.1); now(s, "jet", 1.9); say(s, "lunge", { ids:[...o.ids], power:v / 330, x:o.x }); }
  if (o.mode === "jet" && hypot(c.x - o.x, c.y - o.y) < o.R + ARMS){ o.eater = nearest(s, c).id; now(s, "grab", 2.6); }
  if (o.mode === "grab"){ const e = who(s, o.eater), dx = e.x - c.x, dy = e.y - c.y, d = hypot(dx, dy) || 1, w = STEP * 9; c.vx += (dx / d * 210 - c.vx) * w; c.vy += (dy / d * 210 - c.vy) * w; }

  // the ring turns, the cocoon hangs, and it sleeps where there is room for a dream beside it
  const H = home(s); if (o.mode === "ring") o.turn += o.dir * TAU / (18 * BEAT) * clamp((t - o.since) / 2, 0, 1) * STEP;
  if (o.mode === "cocoon" || o.mode === "emerge" || o.mode === "ring"){ tx = (H.x - o.x) * .5; ty = (H.y + (o.mode === "cocoon" ? 5 * sin(t * 1.4) : 0) - o.y) * .5; } else if (o.mode === "sleep"){ const q = rests(s), v = bubble(s) ? 1.8 : 1; tx = clamp((q.x - o.x) * .4 * v, -46 * v, 46 * v); ty = clamp((q.y - o.y) * .4 * v, -40 * v, 40 * v); } else if (o.mode === "lay"){ tx = clamp((s.W / 2 - o.x) * .9, -90, 90); ty = clamp((s.bed - o.R * 1.75 - o.y) * .9, -70, 70); }
  if (o.mode === "rise" && o.over){ if (climbs(s)) return goesUp(s); } else if (o.mode === "rise"){ o.vx += (12 * sin(t * 1.1) - o.vx) * STEP * 2; o.vy += (-(o.y + o.R * 3) / max(.3, o.till - t) - o.vy) * STEP * 2.4; if (t >= o.till) return goesUp(s); }
  else { const b = up && bubble(s) ? berth(s) : null, to = b && heads(s), y = to ? to.y : b ? mix(depth(s), b.y, tether(s)) : depth(s); o.vx += ((near ? near[0] : to ? cu * .15 + clamp((to.x - o.x) * .3, -22, 22) : up ? cu * .45 : tx) - o.vx) * k * (up ? 1 : 2.4); o.vy += ((near ? near[1] : up ? cv * .3 + clamp((y - o.y) * .35, -26, 26) : ty) - o.vy) * k * (up ? 1 : 2.4); }
  o.x += o.vx * STEP; o.y += o.vy * STEP;
  if (o.mode !== "rise"){ const m = s.wall + (o.mode === "ring" ? o.wide + 44 : o.R * 1.3), hi = s.top + (o.mode === "ring" ? o.wide + 40 : o.R * 1.62), lo = s.bed - o.R * 1.12; if (o.x < m){ o.x = m; o.vx = abs(o.vx) * .4; } if (o.x > s.W - m){ o.x = s.W - m; o.vx = -abs(o.vx) * .4; } if (o.y > lo){ o.y = lo; o.vy = -abs(o.vy) * .3; } if (o.y < hi){ o.y = hi; o.vy = abs(o.vy) * .3; } }
  o.w += (turnTo(o.a, UP + clamp(o.vx / 260, -.42, .42)) * 9 - o.w * 4.2) * STEP; o.a += o.w * STEP;

  // what it eats feeds all of them, and it needs less than they did each for itself
  if (up || o.mode === "sleep"){ const was = o.energy; o.energy -= (o.mode === "sleep" ? .4 : 1) * .0105 * .6 * STEP; if (was >= .3 && o.energy < .3) say(s, "starving", { name:o.name, x:o.x, ids:[...o.ids] }); if (o.energy <= 0) return apart(s); }
  for (const e of s.eggs) if (e.to !== undefined){ const w = STEP * 2.4; e.vx += ((e.to - e.x) * 1.1 - e.vx) * w; e.vy += (64 - e.vy) * w; e.x += e.vx * STEP; e.y = min(s.bed - 15, e.y + e.vy * STEP); }
}
// it has gone to have a look at something (finds.mjs)
function visits(s){ const o = s.one, q = goalOf(s, o); if (!q) return null; const dx = q[0] - o.x, dy = q[1] - o.y, d = hypot(dx, dy) || 1, v = min(170, d * 1.4); return [dx / d * v, dy / d * v]; }
// all its eyes look somewhere else, and one of them sees something
function looks(s){
  for (const e of people(s)) for (const c of s.crumbs){ if (c.hang || c.shut || !sees(s, e, c)) continue; return after(s, c.id, [e.id]); }
}
/* One of those it is made of: it sits in its place, and gives a little when the whole goes */
export function part(s, e){
  if (!s.one || !s.one.ids.includes(e.id)) return sits(s, e); const o = s.one, i = o.ids.indexOf(e.id), q = o.seats[i], t = o.a - UP, ring = o.mode === "ring", tight = o.mode === "cocoon" ? .55 : 1 - .11 * drawn(o, s.t), a = o.turn + o.dir * i * TAU / o.ids.length, x = o.x + (ring ? cos(a) * o.wide : (q.x * cos(t) - q.y * sin(t)) * tight), y = o.y + (ring ? sin(a) * o.wide : (q.x * sin(t) + q.y * cos(t)) * tight), K = ring ? 15 : 95, D = ring ? 6.4 : 9.5;
  e.vx += ((x - e.x) * K - (e.vx - o.vx) * D) * STEP; e.vy += ((y - e.y) * K - (e.vy - o.vy) * D) * STEP; e.x += e.vx * STEP; e.y += e.vy * STEP; if (!ring) e.r += (q.r - e.r) * STEP * 1.6; e.energy = o.energy; e.w = 0; e.a += turnTo(e.a, ring ? UP : o.a) * STEP * 5;
  const own = o.spots && o.spots.find(q => q.a === e.id || q.b === e.id), c = own && thing(s, own.k) || o.crumb && thing(s, o.crumb) || o.drawn && o.keen && o.keen.includes(e.id) && bubble(s),          // whoever knows what the bubble means has eyes for nothing else, when it is drawn there
     next = who(s, o.ids[(i + 1) % o.ids.length]), out = hypot(q.x, q.y) < 14 ? { up:UP, along:0, down:-UP }[e.form] : atan2(q.y, q.x) + t; let g = c ? atan2(c.y - e.y, c.x - e.x) : ring ? atan2(next.y - e.y, next.x - e.x) : out + .62 * sin(s.t * .7 + i * 2.1); if (["sleep", "rise", "cocoon"].includes(o.mode)) g = o.over ? ahead(s, o, e) + .3 * sin(s.t * .9 + i * 2.1) : UP; if (o.mode === "lay") g = -UP + .5 * cos(a);
  e.look = o.look > s.t || o.mode === "emerge" ? "you" : ring ? "at" : wayTo(g); e.at = ring ? next.id : null; e.g += clamp(turnTo(e.g, g), -8 * STEP, 8 * STEP);
}
// one of its eyes has a light, and all of them are fed. True if it took it
export function feast(s, e, c){
  if (!s.one || !s.one.ids.includes(e.id)) return eats(s, e, c); const o = s.one; if (c.shut || !o.over && (!["swim", "wind", "jet", "grab", "gulp"].includes(o.mode) || o.energy >= .95 && c.id !== o.crumb)) return false; const way = wayTo(atan2(c.y - e.y, c.x - e.x));          // (and on its way out over the dock it takes along whatever it touches)
  s.crumbs.splice(s.crumbs.indexOf(c), 1); o.energy = min(1, o.energy + .63 / o.ids.length); e.meals++; e.ate[way]++; o.fed[e.id] = (o.fed[e.id] || 0) + 1; o.lead = e.id; if (!o.over){ o.crumb = null; now(s, "gulp", .7); } say(s, "eat", { id:e.id, way, alone:c.sun, x:c.x, y:c.y, first:false, all:true }); return true;
}
export function greet(s, e, x, y){         // you say hello to one of its eyes, and all of them look
  if (!s.one || !s.one.ids.includes(e.id)) return hails(s, e, x, y); const o = s.one; if (o.mode === "ring" || o.mode === "cocoon" || o.mode === "emerge") return say(s, "knock", { id:e.id }); if (o.mode === "sleep") return say(s, "murmur", { id:e.id }); if (o.mode === "rise") return; const dx = o.x - x, dy = o.y - y, d = hypot(dx, dy) || 1; if (o.mode !== "lay"){ o.vx += dx / d * 46; o.vy += dy / d * 46; } o.look = s.t + 3 * BEAT; e.pokes++; say(s, "poke", { id:e.id, all:true });
}
// there was nothing left for any of them, and each has to look for itself again. They still hold hands
function apart(s){ const o = s.one, list = people(s); s.one = null; for (const e of list){ set(s, e, "swim"); e.energy = .16; e.next = Math.ceil(beatOf(s)) + 1; e.look = wayTo(e.g); e.leave = dayOf(s) + 2; const d = hypot(e.x - o.x, e.y - o.y) || 1; e.vx = (e.x - o.x) / d * 120; e.vy = (e.y - o.y) / d * 120; } s.hands.push(list.map(e => e.id)); say(s, "apart", { ids:list.map(e => e.id), name:o.name, x:o.x, y:o.y }); }
// a place in the sky where there is room for all of them, and each of them where it was in the great one: so they stay together up there
function figure(s, o, list){
  const there = [...s.gone, ...s.eyes.filter(e => !list.includes(e))].map(e => e.seat), k = max(.1, .17 - .015 * s.great.length) / o.R; let best = null, top = -1; for (let i = 0; i < 24; i++){ const u = between(s, .18, .82), v = between(s, .32, .68), P = o.seats.map(q => [u + q.x * k, v + q.y * k * 1.7]), gap = min(1, ...P.flatMap(([a, b]) => there.map(([x, y]) => hypot(a - x, (b - y) / 1.7)))); if (gap > top){ top = gap; best = P; } }
  list.forEach((e, i) => { e.seat = best[i].map(v => +clamp(v, .03, .97).toFixed(4)); });
}
const roomy = s => { const there = [...s.gone, ...s.eyes].map(e => e.seat); let best = null, top = -1; for (let i = 0; i < 24; i++){ const u = between(s, .05, .95), v = between(s, .08, .92), gap = min(1, ...there.map(([x, y]) => hypot(u - x, (v - y) / 1.7))); if (gap > top){ top = gap; best = [u, v]; } } return best.map(v => +v.toFixed(4)); };
// it has gone up. Each of them is a star, and together they are a picture; and there are five eggs on the stones
function goesUp(s){
  const o = s.one, list = people(s), day = dayOf(s), over = !!o.over, g = { no:o.no, name:o.name, ids:list.map(e => e.id), kids:[], from:o.day, to:day, at:s.t, ...(on(s) ? { sewn:sewn(s) } : {}), ...(over ? { over } : {}) }; s.one = null; s.great.push(g); if (!over) figure(s, o, list); for (const e of list){ e.one = o.no; star(s, e); if (over){ s.gone.at(-1).mode = "away"; s.said.pop(); } } if (s.dock) Object.assign(s.dock, { pairs:{}, log:[], sewing:[] });          // over the dock, and not up: then they are no stars, but somewhere else
  for (const q of s.eggs){ const a = list.find(e => e.id === q.first) || list[0], b = list.find(e => e.id === q.last) || list[1], c = bear(s, { first:a.id, last:b.id, name:q.name }, a, b); c.pages.push({ ...q.page, told:(q.page.told || 0) + 1, via:a.name }); if (WAYS.includes(q.page.kind)) c.hope[q.page.kind] = SURE + 15; hand(s, b, c); g.kids.push(c.id); Object.assign(c, { cap:q.cap, iris:q.iris, seat:roomy(s), mode:"egg", since:s.t, till:1e9, born:day + 1, x:q.x ?? s.W / 2, y:s.bed - 15, vx:0, vy:0, r:15, energy:between(s, .5, .6), mate:null, friend:null, look:"up", at:null }); }
  s.eggs = []; if (o.takes) arrives(s, o, g); say(s, over ? "crossed" : "ring", { ids:list.map(e => e.id), name:o.name, ...(o.takes ? { takes:true } : {}) });
}
/* The new tank. It is the one next door, where whoever went over the dock before has been living since then. The great one lets go of its
   eggs there, and they sink to the stones. Whoever stayed behind has the old tank to itself, and is not forgotten: it is in the sky's book */
function arrives(s, o, g){
  const into = way(s, o).into[1], stay = s.eyes.filter(e => e.mode !== "egg"); for (const e of stay){ star(s, e); s.gone.at(-1).mode = "home"; s.said.pop(); } g.carried = true; g.stayed = stay.map(e => e.id); for (const q of s.great) if (q.over) q.here = true;
  Object.assign(s, { big:true, hands:[], deals:[], hello:null, crumbs:[], dream:null, dreams:[], births:[], lab:null }); fit(s, s.W * SIZE, s.H * SIZE); s.dock = settled(s); s.deep = deeps();
  s.eyes.forEach((e, i) => { e.x = o.R * 2.2 + 50 * i; e.y = into + 26 * (i % 2); e.vx = 60 + 55 * i; e.vy = 20; });
}
// there is four times as much water, so more lights open in it. They are in other places than the sun's own, and else like them
function shines(s, n, bt){ if (bt >= DAY - 2 || ![0, 2, 5, 6, 8, 10, 11, 13, 15].includes(bt % 16)) return; const x = between(s, 60, s.W - 130), own = s.crumbs.findLast(c => c.sun); s.crumbs.push({ id:s.next++, x, y:s.top + 3, vx:0, vy:0, sun:true, hang:s.t + 2 * BEAT, shut:!!own && own.shut, born:s.t, rest:0 }); say(s, "glint", { x, at:bt / DAY }); }
// the eggs hatch one by one, as they did the first time
export const hatches = s => s.eyes.filter(e => e.mode === "egg").forEach((e, i) => { e.till = s.t + (4 + 2 * i) * BEAT; });
// how one of them is to be looked at: whoever is part of the great one, or of a small body, does what that does
export const as = (s, e) => { if (e.mode !== "one") return e.mode; const b = bodyOf(s, e); return !b ? "swim" : { ring:"swim", cocoon:"cocoon", emerge:"emerge", grab:"jet", lay:"swim", join:"swim", go:"rise", exit:"swim" }[b.mode] || b.mode; };
