// Two, three or four of them who have become one.
//
// In the class of the big eye (lab.mjs) they hear that two who belong together share what they eat, and that with two eyes one can tell how far away a thing is. So when two who
// both know that hold hands, they may draw together, and from then on they are one body with two eyes. A third one may come in, and a fourth. With five it is a great one, and that
// is another story (together.mjs).
//
// What a body is:
//
//   it has one stomach. What one of its eyes gets feeds all of them, and it needs less than they did each for itself
//   its eyes look together. Two look the same way, three or four of them look all around, and when one of them sees a light all of them turn to it. Then it does not miss
//   whether it is happy like that is a belief, and it is learned like every other one here (learn.mjs): by day what happens only goes into a log, every light and every
//   discovery for it (and a light from you counts four times as much as one from the sun) and every hungry hour against it, and at night they sleep on it. When it is sure of it in the morning, the body is steady, and then it does not grow old
//   some of them have a hard time with each other. One lives high up and the other one deep down, or one likes to be by itself, or they have nothing to tell each other. As long as
//   they are not sure, that shows every now and then: each of them looks its own way for a while, and that is a sad hour as well. Lights help, and what they find out helps more
//   if it has not become sure of it in three days they let go of each other again, and each of them is by itself. (But two who were sure of each other before a third one came in stay two)
//   one that is steady may want a child, and that is what makes it grow old. A few days later it goes up to the stars, all of it together. Unless it holds hands with others by then: if
//   there are five eyes that hold on to each other in the evening they are going to be a great one, and that one begins all over again
//
// Nobody decides that for them. You can introduce two of them to each other, as you always could, and feed them.
import { BEAT, DAY, STEP, WAYS, awake, between, clamp, current, dayOf, mix, rnd, say, set, turnTo, who } from "./sim.mjs"; import { FIRST, bear, christen, hand, nameOf, star } from "./family.mjs"; import { SURE, UNSURE, fold } from "./learn.mjs"; import { FIVE, busy, chainOf, drawn, free, holds, seats, together5 } from "./together.mjs"; import { ready, sees } from "./dock.mjs"; import { away } from "./deep.mjs"; import { goalOf, pairs } from "./lab.mjs"; import { carries, going, isIt, leaver, shape } from "./finds.mjs"; import { heads } from "./crawl.mjs";
const UP = -Math.PI / 2, { cos, sin, atan2, hypot, min, max, abs, exp, ceil, floor, sqrt } = Math, NONE = [], UPS = ["swim", "wind", "jet", "grab", "gulp"], far = (a, b) => hypot(a.x - b.x, a.y - b.y), beat = s => floor(s.t / BEAT + 1e-7);

export const MOST = 4, CROWD = 12, TRIES = 3, AGES = 3, LOW = 84, ARM = 62, EATS = .95, CHOOSES = .55;        // how many eyes it has at most; how many may live in the big tank before nobody has a child any more; for how many days they try it, and how many they have left when there is a child; how sad it is when they let go at once; how far its arms reach past its eyes; how full it may be and still take a light; and how likely it is that a steady one wants a child this evening

/* ---- who is part of what ---- */
export const bodies = s => s.lab ? s.lab.bodies : NONE, small = (s, e) => e && e.mode === "one" ? bodies(s).find(b => b.ids.includes(e.id)) || null : null;
export const bodyOf = (s, e) => !e || e.mode !== "one" ? null : s.one && s.one.ids.includes(e.id) ? s.one : small(s, e);           // the great one, or a small body, or nothing if it is by itself
export const people = (s, b) => b.ids.map(id => who(s, id)).filter(Boolean), at = (s, id) => { const e = who(s, id); return e ? bodyOf(s, e) || e : null; }, party = (s, e) => { const b = bodyOf(s, e); return b ? people(s, b) : [e]; };      // where somebody is to be found; and everybody who comes along with it
export const keyOf = (s, e) => { const b = bodyOf(s, e); return b === s.one && b ? "g" + b.no : b ? "b" + b.no : "e" + e.id; };
const now = (s, b, mode, secs = 1e9) => { b.mode = mode; b.since = s.t; b.till = s.t + secs; };

/* Where each of them sits in it. Two sit side by side, for that is how one sees how deep a thing is. With three the third one looks out over the other two, and that is a climber if there is one.
   With four they sit round their heart as in a great one */
const CLOSE = { 1:1, 2:.86, 3:.82 };
export function sitting(list){
  const N = list.length; if (N > 3) return seats(list); const two = v => Math.round(v * 100) / 100, r = list.map(e => e.r * CLOSE[N]); if (N === 1) return { seats:[{ x:0, y:0, r:two(r[0]) }], heart:{ x:0, y:two(r[0] * .6) }, R:two(r[0]) };
  const top = N === 3 ? max(0, list.findIndex(e => e.form === "up")) || (list[0].form === "up" ? 0 : 2) : -1, [i, j] = [0, 1, 2].filter(k => k < N && k !== top), P = []; P[i] = { x:-r[j] - 2, y:0 }; P[j] = { x:r[i] + 2, y:0 };
  if (N === 3){ const d = P[j].x - P[i].x, p = r[i] + r[top] + 3, q = r[j] + r[top] + 3, u = (p * p - q * q + d * d) / (2 * d); P[top] = { x:P[i].x + u, y:-sqrt(max(0, p * p - u * u)) }; }
  const mid = k => (min(...P.map((p, n) => p[k] - r[n])) + max(...P.map((p, n) => p[k] + r[n]))) / 2, cx = mid("x"), cy = mid("y"), heart = N === 2 ? { x:r[i] - r[j] - cx, y:min(...r) * .62 - cy } : { x:P.reduce((a, p) => a + p.x, 0) / 3 - cx, y:P.reduce((a, p) => a + p.y, 0) / 3 - cy };
  return { seats:P.map((p, n) => ({ x:two(p.x - cx), y:two(p.y - cy), r:two(r[n]) })), heart:{ x:two(heart.x), y:two(heart.y) }, R:two(max(...P.map((p, n) => hypot(p.x - cx, p.y - cy) + r[n]))) };
}
// its name is the first half of each of theirs, one after the other
const nameBody = list => { const t = list.map(e => FIRST[e.cap]).join(""); return t[0] + t.slice(1).toLowerCase(); };

/* ---- how they become one, and how they come apart ---- */
// they draw together. Whoever held one of them by the hand goes on holding it
export function unite(s, list, n = beat(s)){
  const l = s.lab, olds = [...new Set(list.map(e => small(s, e)).filter(Boolean))], all = [...new Set(list.flatMap(e => party(s, e)))].sort((a, b) => a.x - b.x), N = all.length, day = dayOf(s), mid = k => all.reduce((a, e) => a + e[k], 0) / N, kids = olds.flatMap(b => b.kids), leave = olds.map(b => b.leave).filter(v => v !== null), ends = [...new Set([...olds.flatMap(b => b.guests), ...all.flatMap(e => holds(s, e.id))])].filter(id => !all.some(e => e.id === id)), r = rnd(s);
  const b = { no:++l.no, name:christen(s, nameBody(all)), ids:all.map(e => e.id), guests:ends, mode:"join", since:s.t, till:s.t + 5 * BEAT, x:mid("x"), y:mid("y"), vx:0, vy:0, a:UP, w:0, ...sitting(all), energy:all.reduce((a, e) => a + (small(s, e) ? small(s, e).energy : e.energy), 0) / N, crumb:null, eater:null, side:rnd(s) < .5 ? -1 : 1, pulse:s.t - 9, push:0, look:0,
    joy:olds.length ? Math.round(olds.reduce((a, b) => a + b.joy, 0) / olds.length) : UNSURE, log:olds.flatMap(b => b.log), sure:null, day, from:min(day, ...olds.map(b => b.from)), kids, leave:leave.length ? min(...leave) : null, last:false, most:max(N, r < .6 ? 2 : r < .84 ? 3 : 4, ...olds.map(b => b.most)), fed:0, was:olds.map(b => b.name),
    why:{}, odd:null, core:olds.flatMap(b => b.sure ? [{ no:b.no, name:b.name, ids:b.ids, from:b.from, kids:b.kids, leave:b.leave, most:b.most, was:b.was }] : b.core) };          // (what it was that made it sad; what it is just now; and who of them was sure of each other before the others came)
  l.bodies = l.bodies.filter(q => !olds.includes(q)); l.bodies.push(b); for (const e of all){ e.act = null; e.crumb = null; e.old = false; e.leave = null; e.look = "at"; if (e.mode !== "one") set(s, e, "one"); } s.deals = s.deals.filter(d => !b.ids.includes(d.a) && !b.ids.includes(d.b)); l.errands = l.errands.filter(q => !b.ids.includes(q.id)); for (const q of l.bodies) if (q !== b && q.guests.some(id => b.ids.includes(id))) q.guests = [...new Set(q.guests.map(id => b.ids.includes(id) ? b.ids[0] : id))];
  l.made = (l.made || 0) + 1; say(s, "unite", { ids:[...b.ids], name:b.name, no:b.no, n:N, was:b.was }); return b;
}
// they let go of each other, and each of them swims by itself again. But those who were sure of each other before they let the others in hold on to each other, unless it was hunger
export function release(s, b, apart = false){
  const l = s.lab, n = beat(s), day = dayOf(s), [why] = Object.entries(b.why).sort((a, b) => b[1] - a[1])[0] || [""], stay = apart && why !== "hungry" ? b.core.filter(q => q.ids.every(id => who(s, id))) : [], with_ = id => stay.find(q => q.ids.includes(id)), one = why === "alone" ? people(s, b).find(e => loner(s, e)) : null; l.bodies = l.bodies.filter(q => q !== b); l.errands = l.errands.filter(q => !b.ids.includes(q.id)); for (const e of people(s, b)){ set(s, e, "swim"); e.energy = max(.16, b.energy); e.next = n + 1; e.look = "along"; e.at = null; e.leave = dayOf(s) + 2; if (!apart) continue; const d = hypot(e.x - b.x, e.y - b.y) || 1; e.vx = (e.x - b.x) / d * 110; e.vy = (e.y - b.y) / d * 110; }
  if (b.brooding) for (const id of [b.brooding.child]){ const c = id === null ? null : who(s, id); if (c){ c.mate = null; c.next = n; } } b.brooding = null; if (apart){ for (const x of b.ids) for (const y of b.ids) if (x < y && !(with_(x) && with_(x) === with_(y))) l.apart[x + "-" + y] = day; s.hands = s.hands.filter(c => !c.some(id => b.ids.includes(id))); l.past.push(past(s, b, "apart", why)); say(s, "parted", { ids:[...b.ids], name:b.name, no:b.no, x:b.x, y:b.y, why, ...(one ? { one:one.id } : {}), stay:stay.map(q => q.name), go:b.ids.filter(id => !with_(id)) }); }
  for (const q of stay){ const list = people(s, q), mid = k => list.reduce((a, e) => a + e[k], 0) / list.length; for (const e of list){ e.leave = null; set(s, e, "one"); } l.bodies.push({ ...b, ...q, ...sitting(list), mode:"swim", since:s.t, till:s.t + 1e9, x:mid("x"), y:mid("y"), guests:[], crumb:null, eater:null, joy:SURE, log:[], sure:day, day, last:false, why:{}, odd:null, core:[] }); }
}
const past = (s, b, end, why) => ({ no:b.no, name:b.name, ids:[...b.ids], from:b.from, to:dayOf(s), kids:[...b.kids], end, ...(why ? { why } : {}) });
// who may become one with somebody else just now. Some of them like to be by themselves, but not if you have introduced them to each other
const may = (s, e) => free(s, e) && e.adult && pairs(s, e.id) && !busy(s, e.id) && !(s.one && [...s.one.ids, ...s.one.guests].includes(e.id)), mark = (a, b) => min(a, b) + "-" + max(a, b);
export const SHY = .72, alone = (s, e) => e.mode !== "one" && isIt(e) && !!s.lab && s.lab.wise !== null && !(s.lab.exit && s.lab.exit.gone);          // (and there is one who feels that it belongs somewhere else: finds.mjs)
function unions(s, n, bt){
  const l = s.lab; if (bt % 2 || bt < 5 || bt > DAY - 12) return; const shy = (a, b) => !l.met[mark(a.id, b.id)] && (alone(s, a) || alone(s, b) || min(a.nature.social, b.nature.social) < SHY || dayOf(s) - (l.apart[mark(a.id, b.id)] ?? -99) < 4);
  for (const b of l.bodies) if (b.mode === "swim" || b.mode === "gulp") for (const id of b.guests){ const e = who(s, id), N = e ? party(s, e).length : 9; if (e && may(s, e) && !busy(s, b.ids[0]) && b.ids.length + N <= b.most && (!small(s, e) || small(s, e).most >= b.ids.length + N) && far(b, at(s, id)) < b.R + 170) return void unite(s, [who(s, b.ids[0]), e], n); }
  // (but five who hold hands are going to be one great one, as soon as the sun has gone down)
  for (const c of s.hands) if (s.one || together5(s, c).length < FIVE) for (let i = 1; i < c.length; i++){ const a = who(s, c[i - 1]), b = who(s, c[i]); if (a && b && may(s, a) && may(s, b) && !shy(a, b) && far(a, b) < 170) return void unite(s, [a, b], n); }
}
// you have introduced two of them to each other, and they have taken hands. So this is what they want now
export function wanted(s, a, b){ const l = s.lab; if (!l) return; l.met[mark(a.id, b.id)] = dayOf(s); const N = party(s, a).length + party(s, b).length; for (const q of [small(s, a), small(s, b)]) if (q) if (N <= MOST) q.most = max(q.most, N); else q.joins = true; }

/* ---- a day of it ---- */
const happy = (b, id) => b.log.push({ way:"joy", v:1, ...(id === undefined ? {} : { of:id }) }), sad = (b, n, why) => { b.why[why] = (b.why[why] || 0) + n; b.log.push({ way:"joy", v:0, n }); };          // (n: as if that had happened so many times)
export const gladden = (s, e) => { const b = small(s, e); if (b) for (let i = 0; i < 2; i++) happy(b); };          // it has found something out, and that is worth two lights from you
// in the morning it knows how happy it is. False if that was the end of it
function morning(s, b, day){
  if (b.log.length){ b.joy = fold({ joy:b.joy }, b.log.flatMap(q => Array(q.n || 1).fill(q))).joy; b.log = []; } const sure = b.joy >= SURE; if (sure && !b.sure){ b.sure = day; b.why = {}; say(s, "steady", { ids:[...b.ids], name:b.name, no:b.no }); } else if (!sure && b.sure){ b.sure = null; b.day = day; }
  if (b.joy < LOW && day > b.day + 1 || !sure && day - b.day >= TRIES){ release(s, b, true); return false; }
  if (b.leave !== null && day >= b.leave && !b.last && !(s.lab.me && !s.lab.exit)){ b.last = true; say(s, "aged", { ids:[...b.ids], name:b.name, no:b.no }); } if (b.last) for (const e of people(s, b)) e.old = true; return true;          // (if somebody else is going to leave for good today, it goes tomorrow: one farewell at a time)
}
/* What makes it hard for them. One of them lives high up and another one deep down, and the body that they have now is in the middle. Or one of them likes to be by itself: nobody of that kind looks for
   company, but you may have introduced it to somebody. Or there is not a single story that they know together, and then they have little to say to each other. (But in the evening one of them tells
   the others something, and so the shape of what they know, finds.mjs, is another one the next day.) As long as they are not sure of each other, one of these things comes up every now and then, when
   nothing else is on their mind, and for a few beats each of them looks its own way. When they are sure, they have got used to it */
export const TIFF = 5, OFTEN = 14, LONER = .64, HARD = { ways:22, alone:26, strange:16 };          // how long that takes; how many beats after one the next one may come; who likes to be by itself; and how sad it is: two or three lights from you make up for it. (If nobody cares for those who have it hard, two out of three part again, and if somebody feeds them, one out of six)
export const loner = (s, e) => e.nature.social < LONER || isIt(e) && !(s.lab.exit && s.lab.exit.gone);
export function odds(s, b){ const l = people(s, b); return [l.some(e => e.form === "up") && l.some(e => e.form === "down") && "ways", l.some(e => loner(s, e)) && "alone", shape(l).pieces > 1 && "strange"].filter(Boolean); }
export function whose(s, b, why){ const l = people(s, b), one = why === "ways" ? l.find(e => e.form === "up") : why === "alone" ? l.find(e => loner(s, e)) : l[0]; return [one, why === "ways" ? l.find(e => e.form === "down") : l.find(e => e !== one)]; }          // who it is, and who the other one is
function pulls(s, b, n, bt){
  if (b.odd && n >= b.odd.at + TIFF) b.odd = null; if (b.sure !== null || b.odd || bt < 5 || bt > DAY - 10 || b.mode !== "swim" || b.brooding || b.look > s.t || n < (b.calm ?? beat({ t:b.since }) + 6) || goalOf(s, b)) return; const l = odds(s, b); if (!l.length) return; b.calm = n + OFTEN; for (const why of l) sad(b, HARD[why], why); const why = l[b.odds = ((b.odds ?? -1) + 1) % l.length], [one, other] = whose(s, b, why);
  b.odd = { why, at:n, one:one.id, other:other.id }; say(s, "odds", { ids:[...b.ids], name:b.name, no:b.no, why, one:one.id, other:other.id, x:b.x });
}
// while it lasts: where this one looks, and which way it pulls. Up and down by turns, or away from the others
const own = (s, b, e) => { const q = b.odd; if (q.why === "ways" && e.id === q.one) return UP; if (q.why === "ways" && e.id === q.other) return -UP; const o = q.why === "alone" && e.id !== q.one ? who(s, q.one) : null; return o ? atan2(o.y - e.y, o.x - e.x) : atan2(e.y - b.y - .01, e.x - b.x); };
function strains(s, b){ const q = b.odd, k = (s.t / BEAT - q.at) % 2 < 1, e = who(s, q.why === "ways" && !k ? q.other : q.one); if (!e || q.why === "strange" || q.why === "alone" && !k) return; const a = own(s, b, e), f = 150 * sin((s.t / BEAT % 1) * Math.PI); b.vx += cos(a) * f * STEP; b.vy += sin(a) * f * STEP; }

// how deep it likes to be: between where each of them would be
const LIVES = { up:.34, along:.5, down:.72 }, depth = (s, b) => { const l = people(s, b); return s.top + (s.bed - s.top) * l.reduce((a, e) => a + LIVES[e.form || "along"], 0) / (l.length || 1); };
const beats = (b, t, push) => { b.pulse = t; b.push = push; };
function tug(s, b){          // it swims on every fourth beat, to and fro
  const edge = s.wall + b.R * 1.8; if (b.x < edge + 30) b.side = 1; else if (b.x > s.W - 90 - edge) b.side = -1; else if (rnd(s) < .09) b.side = -b.side; const a = atan2((depth(s, b) + 50 * sin(s.t * .21 + b.no) - b.y) * 1.3, b.side * 190), v = 66; b.vx += cos(a) * v; b.vy += sin(a) * v * .8; beats(b, s.t, .72); say(s, "tug", { ids:[...b.ids], no:b.no, x:b.x });
}
export function lives(s, n, bt){
  const l = s.lab, day = dayOf(s);
  for (const b of [...l.bodies]){
    if (b.mode === "exit") continue; if (people(s, b).length < b.ids.length){ release(s, b); continue; } b.guests = b.guests.filter(id => { const e = who(s, id); return e && !["rise", "egg", "cocoon"].includes(e.mode) && !b.ids.includes(id) && (!s.one || bodyOf(s, e) !== s.one); });
    if (b.mode === "go") continue; if (bt === 3 && !morning(s, b, day)) continue; if (b.mode === "sleep" && bt >= 2 + b.no % 3 && bt < DAY) now(s, b, "swim"); if (bt >= DAY + 3 + b.no % 3 && UPS.includes(b.mode)){ b.crumb = null; now(s, b, "sleep"); }
    if ((b.mode === "swim" || b.mode === "gulp") && (n + b.no) % 4 === 0 && !goalOf(s, b) && !b.brooding) tug(s, b); if (b.mode === "sleep" && (n + b.no) % 8 === 0) say(s, "hum", { id:b.ids[(n >> 3) % b.ids.length] }); if (b.mode === "swim" && (n + 7 * b.no) % 80 === 0) say(s, "duet", { ids:[...b.ids], no:b.no, x:b.x });
    pulls(s, b, n, bt); if (b.energy < .3 && UPS.includes(b.mode) && n % 8 === 0) sad(b, 2, "hungry");
  }
  unions(s, n, bt); tells(s, n, bt); broods(s, n, bt); if (bt === DAY - 8 && !going(s)) evening(s); if (bt === DAY - 6 && !leaver(s)) farewell(s, day);
}

/* ---- in the evening one of them tells another one a story ---- */
const TALKS = .7;
function tells(s, n, bt){
  const l = s.lab; for (const b of l.bodies) if (bt === DAY - 14 + 4 * (b.no % 3) && (b.mode === "swim" || b.mode === "gulp") && !b.brooding && !goalOf(s, b) && rnd(s) < TALKS){ const all = people(s, b), a = all[floor(rnd(s) * all.length)], z = all.filter(e => e !== a)[floor(rnd(s) * (all.length - 1))], page = hand(s, a, z); if (page) say(s, "tell", { id:a.id, to:z.id, page, body:b.no }); }
}

/* ---- a child ---- */
const here = s => s.eyes.filter(e => e.mode !== "rise").length;
function broods(s, n, bt){
  const l = s.lab; if ((bt === 10 || bt === DAY - 32) && here(s) < CROWD){ const list = l.bodies.filter(b => (b.mode === "swim" || b.mode === "gulp") && b.sure && !b.last && dayOf(s) > b.day && b.energy > .5 && b.kids.length < 3 && !goalOf(s, b) && !busy(s, b.ids[0]) && !b.brooding), b = list.filter(() => rnd(s) < CHOOSES).sort((a, b) => a.kids.length - b.kids.length)[0];
    // it has the colour of one of them and the eye of another one, and the next child has it the other way round
    if (b){ const k = b.kids.length, N = b.ids.length, x = b.ids[(k >> 1) % N], y = b.ids[((k >> 1) + 1) % N], [first, last] = k % 2 ? [y, x] : [x, y]; b.brooding = { from:n, first, last, child:null, name:christen(s, nameOf(who(s, first).cap, who(s, last).iris)) }; say(s, "brood", { ids:[...b.ids], name:b.name, no:b.no, first, last }); } }
  for (const b of l.bodies){ const q = b.brooding; if (!q) continue; const i = n - q.from, a = who(s, q.first), z = who(s, q.last), c = q.child === null ? null : who(s, q.child);
    if (i === 3 || i === 4) say(s, "half", { id:i === 3 ? q.first : q.last, part:i - 3, cap:a.cap, iris:z.iris });
    if (i === 5 && !c){ const c = bear(s, { first:q.first, last:q.last, name:q.name }, a, z); Object.assign(c, { x:b.x, y:b.y + b.R * .5, vx:0, vy:60 }); q.child = c.id; b.kids.push(c.id); s.lab.two[c.id] = SURE; for (const e of people(s, b)){ e.trust[c.id] = SURE; c.trust[e.id] = SURE; } happy(b); say(s, "born", { id:c.id, a:q.first, b:q.last, body:b.no }); }
    if (c && (i === 11 || i === 16)){ const from = i === 11 ? a : z, page = hand(s, from, c); if (page) say(s, "tell", { id:from.id, to:c.id, page }); }
    if (i >= 21){ if (c){ c.mate = null; c.next = n; } b.brooding = null; b.leave = min(b.leave ?? 1e9, dayOf(s) + AGES); } }
}

/* ---- the evening. Everybody who holds on to somebody is counted, and a body counts with all its eyes, if it has grown old, or if you have brought it together with the others. If there are five of them, they let go of what they were, and the ring
   closes round all of them (closes in together.mjs, a beat later) ---- */
function evening(s){
  const l = s.lab, can = e => { const b = small(s, e); return e.adult && (b ? UPS.includes(b.mode) && !b.brooding && (b.leave !== null || b.joins) : awake(e) || e.mode === "out"); };
  if (s.one){ if (ready(s)) return; for (const b of [...l.bodies]) if (UPS.includes(b.mode) && s.one.guests.some(id => b.ids.includes(id)) && s.one.ids.length + b.ids.length <= 8){ release(s, b); s.hands.push([...b.ids]); } return; }
  const root = {}, of = id => root[id] === id ? id : root[id] = of(root[id]), tie = (a, b) => { if (root[a] !== undefined && root[b] !== undefined) root[of(a)] = of(b); }; for (const e of s.eyes) root[e.id] = e.id; for (const c of s.hands) for (const id of c) tie(c[0], id); for (const b of l.bodies) for (const id of [...b.ids, ...b.guests]) tie(b.ids[0], id);
  const sets = new Map(); for (const e of s.eyes){ const k = of(e.id); sets.set(k, [...(sets.get(k) || []), e]); } const best = [...sets.values()].map(l => l.filter(can)).sort((a, b) => b.length - a.length)[0]; if (!best || best.length < 5) return;
  // whole bodies, and then the others, until there are enough of them. Whoever is left over stays what it is. And what the eyes of a body have learned together is not lost: in the great one they sit side by side again
  const ids = [], knit = [], take = l => { if (ids.length < 5 && ids.length + l.length <= 8 && !l.some(e => ids.includes(e.id))) ids.push(...l.map(e => e.id)); }; for (const e of best) if (small(s, e)) take(party(s, e)); for (const e of best) if (!small(s, e)) take([e]); if (ids.length < 5) return;
  for (const b of [...l.bodies]) if (b.ids.every(id => ids.includes(id))){ for (let i = 1; i < b.ids.length; i++) knit.push([b.ids[i - 1], b.ids[i]]); l.past.push(past(s, b, "great")); release(s, b); } l.knit = knit; s.hands = s.hands.map(c => c.filter(id => !ids.includes(id))).filter(c => c.length > 1); s.hands.push(ids);
}

/* ---- and those who have grown old go up, all of them together ---- */
function farewell(s, day){ for (const b of s.lab.bodies) if (b.last && UPS.includes(b.mode) && !b.brooding){ if (here(s) - b.ids.length < 3){ b.leave = day + 1; continue; } b.crumb = null; b.guests = []; now(s, b, "go", 13 * BEAT); say(s, "goes", { ids:[...b.ids], name:b.name, no:b.no, x:b.x }); return; } }
// a place in the sky where there is room for all of them, side by side as they were
function ascend(s, b){
  const list = people(s, b), there = [...s.gone, ...s.eyes.filter(e => !list.includes(e))].map(e => e.seat), k = .06 / b.R; let best = null, top = -1; for (let i = 0; i < 24; i++){ const u = between(s, .08, .92), v = between(s, .14, .86), P = b.seats.map(q => [u + q.x * k, v + q.y * k * 1.7]), gap = min(1, ...P.flatMap(([x, y]) => there.map(([a, z]) => hypot(x - a, (y - z) / 1.7)))); if (gap > top){ top = gap; best = P; } }
  list.forEach((e, i) => { e.seat = best[i].map(v => +clamp(v, .03, .97).toFixed(4)); star(s, e); s.said.pop(); s.gone.at(-1).body = b.name; }); s.lab.bodies = s.lab.bodies.filter(q => q !== b); s.lab.past.push(past(s, b, "stars")); say(s, "ascend", { ids:list.map(e => e.id), name:b.name, no:b.no, n:list.length, x:b.x });
}

/* ---- each step ---- */
const nearest = (s, b, c) => people(s, b).sort((p, q) => far(p, c) - p.r - far(q, c) + q.r)[0];
// one of them sees a light, and if none of the others is after that, all of its eyes turn to it. The sun's lights are for when they are hungry. But those who do not know yet whether they are happy are glad of a light from you at any time
const given = c => !c.sun;
function looks(s, b){
  const full = b.energy >= EATS - .09; let best = null, by = null, near = 1e9; for (const e of people(s, b)) for (const c of s.crumbs){ if (c.hang || full && !given(c) || c.shut || s.one && s.one.crumb === c.id || bodies(s).some(q => q !== b && q.crumb === c.id)) continue; const d = far(c, b); if (d < near && sees(s, e, c)){ best = c; by = e; near = d; } }
  if (!best) return; b.crumb = best.id; now(s, b, "wind", ceil(s.t / BEAT * 2 + .5) / 2 * BEAT - s.t); say(s, "spotted", { id:by.id, no:b.no, ids:[...b.ids], crumb:best.id });
}
function goes(s, b){
  const t = s.t, c = b.crumb && s.crumbs.find(c => c.id === b.crumb), [cu, cv] = current(s, b.x, b.y), up = UPS.includes(b.mode); if (t >= b.till && (b.mode === "join" || b.mode === "gulp")) now(s, b, "swim"); if (b.mode === "go" && t >= b.till) return ascend(s, b); if (["wind", "jet", "grab"].includes(b.mode) && (!c || b.mode !== "wind" && t >= b.till)){ b.crumb = null; now(s, b, "swim"); }
  const goal = b.mode === "swim" || b.mode === "gulp" ? goalOf(s, b) : null; if (b.odd && b.mode === "swim" && !goal) strains(s, b); else if (b.mode === "swim" && !goal && !b.brooding && (b.energy < EATS - .09 || b.sure === null && s.crumbs.some(given)) && !busy(s, b.ids[0])) looks(s, b);          // (as long as each of them looks its own way, they do not see what is there for all of them)
  // with all its eyes on the light it knows how far that is, and where it is going to be
  if (b.mode === "wind" && c && t >= b.till){ const d = far(c, b), secs = .25 + max(0, d - b.R - ARM * .5) / 230, x = c.x + (c.vx - cu) * secs, y = c.y + (c.vy - cv) * secs, v = clamp((hypot(x - b.x, y - b.y) - b.R - ARM * .4) * 1.75, 50, 330), a = atan2(y - b.y, x - b.x); b.vx = cu + cos(a) * v; b.vy = cv + sin(a) * v; beats(b, t, 1.05); now(s, b, "jet", 1.8); say(s, "hop", { ids:[...b.ids], no:b.no, power:v / 330, x:b.x }); }
  if (b.mode === "jet" && c && far(c, b) < b.R + ARM){ b.eater = nearest(s, b, c).id; now(s, b, "grab", 2.2); } if (b.mode === "grab" && c){ const e = who(s, b.eater), dx = e.x - c.x, dy = e.y - c.y, d = hypot(dx, dy) || 1, w = STEP * 9; c.vx += (dx / d * 200 - c.vx) * w; c.vy += (dy / d * 200 - c.vy) * w; }
  const k = 1 - exp(-STEP * (b.mode === "jet" ? .7 : 1)); let tx = cu * .5, ty = cv * .3;
  if (goal){ const dx = goal[0] - b.x, dy = goal[1] - b.y, d = hypot(dx, dy) || 1, v = min(190, d * 1.5); b.vx += (dx / d * v - b.vx) * STEP * 4; b.vy += (dy / d * v - b.vy) * STEP * 4; }
  else if (b.mode === "go"){ b.vx += (11 * sin(t * 1.3) - b.vx) * STEP * 2; b.vy += (-(b.y + b.R * 3) / max(.3, b.till - t) - b.vy) * STEP * 2.6; }
  else { if (b.mode === "sleep"){ tx = 0; ty = clamp((s.top + (s.bed - s.top) * (.46 + .08 * (b.no % 4)) - b.y) * .25, -9, 9); } else if (b.brooding || b.mode === "join"){ tx = 0; ty = 0; } else if (up) ty += clamp((depth(s, b) - b.y) * .3, -22, 22); b.vx += (tx - b.vx) * k * (up ? 1 : 2); b.vy += (ty - b.vy) * k * (up ? 1 : 2); }
  b.x += b.vx * STEP; b.y += b.vy * STEP; if (b.mode !== "go"){ const m = s.wall + b.R * 1.15, hi = s.top + b.R * 1.3, lo = s.bed - b.R * 1.04; if (b.x < m){ b.x = m; b.vx = abs(b.vx) * .5; b.side = 1; } if (b.x > s.W - m){ b.x = s.W - m; b.vx = -abs(b.vx) * .5; b.side = -1; } if (b.y < hi){ b.y = hi; b.vy = abs(b.vy) * .4; } if (b.y > lo){ b.y = lo; b.vy = -abs(b.vy) * .4; } }
  b.w += (turnTo(b.a, UP + clamp(b.vx / 240, -.45, .45)) * 10 - b.w * 4.6) * STEP; b.a += b.w * STEP;
  if (up || b.mode === "sleep"){ const was = b.energy; b.energy -= (b.mode === "sleep" ? .4 : 1) * .0105 * .68 * STEP; if (was >= .3 && b.energy < .3){ sad(b, 4, "hungry"); say(s, "pangs", { ids:[...b.ids], name:b.name, no:b.no }); } if (b.energy <= 0){ b.energy = .16; b.why = { hungry:1 }; release(s, b, true); } }
}
export function swims(s){
  const l = bodies(s); if (!l.length) return; for (const b of [...l]) if (b.mode === "exit") carries(s); else goes(s, b);
  // they are soft, and leave each other room
  const all = [...(s.one && UPS.concat("sleep").includes(s.one.mode) ? [s.one] : []), ...bodies(s).filter(b => b.mode !== "go" && b.mode !== "exit")]; for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++){ const a = all[i], b = all[j], dx = b.x - a.x || .01, dy = b.y - a.y, d = hypot(dx, dy) || 1, gap = (a.R + b.R) * 1.28 + 14 - d; if (gap <= 0) continue; const f = min(gap, 60) * STEP * 9, u = a.R ** 2 + b.R ** 2; a.vx -= dx / d * f * b.R ** 2 / u; a.vy -= dy / d * f * b.R ** 2 / u; b.vx += dx / d * f * a.R ** 2 / u; b.vy += dy / d * f * a.R ** 2 / u; }
}
const wayTo = a => abs(turnTo(a, UP)) < .8 ? "up" : abs(turnTo(a, -UP)) < .8 ? "down" : "along";
/* One of those it is made of: it sits in its place, and looks where the others look */
export function sits(s, e){
  const b = small(s, e); if (!b){ set(s, e, "swim"); e.energy = max(.3, e.energy); e.next = beat(s) + 1; return; } const i = b.ids.indexOf(e.id), N = b.ids.length, q = b.seats[i], t = b.a - UP, tight = 1 - .1 * drawn(b, s.t) + (b.odd ? .09 : 0), x = b.x + (q.x * cos(t) - q.y * sin(t)) * tight, y = b.y + (q.x * sin(t) + q.y * cos(t)) * tight, u = b.mode === "join" ? clamp((s.t - b.since) / (4 * BEAT), 0, 1) ** 2 : 1, K = mix(8, 95, u), D = mix(5, 9.5, u);
  e.vx += ((x - e.x) * K - (e.vx - b.vx) * D) * STEP; e.vy += ((y - e.y) * K - (e.vy - b.vy) * D) * STEP; e.x += e.vx * STEP; e.y += e.vy * STEP; e.r += (q.r - e.r) * STEP * 1.6; e.energy = b.energy; e.w = 0; e.a += turnTo(e.a, b.a) * STEP * 5;
  const c = b.crumb && s.crumbs.find(c => c.id === b.crumb), goal = c ? [0, 0, c.x, c.y] : goalOf(s, b), odd = b.odd && !c && !goal && b.mode === "swim", kid = b.brooding && b.brooding.child !== null && who(s, b.brooding.child), to = b.mode === "join" || b.brooding && !kid ? [b.x, b.y] : kid ? [kid.x, kid.y] : goal ? [goal[2], goal[3]] : null, ahead = b.side > 0 ? 0 : Math.PI;
  let g = b.mode === "exit" ? heads(s, e, (s.t - s.lab.exit.from) / BEAT) : odd ? own(s, b, e) : to ? atan2(to[1] - e.y, to[0] - e.x) : N === 2 ? ahead + b.side * 1.15 * sin(s.t * .85 + b.no) : atan2(q.y - .01, q.x) + t + .6 * sin(s.t * .7 + i * 2.1); if (b.mode === "sleep" || b.mode === "go") g = UP;
  e.look = b.look > s.t ? "you" : b.mode === "join" ? "at" : wayTo(g); e.at = e.look === "at" ? b.ids[(i + 1) % N] : null; e.g += clamp(turnTo(e.g, g), -8 * STEP, 8 * STEP);
}
// one of its eyes has a light, and all of them are fed. True if it took it
export function eats(s, e, c){
  const b = small(s, e); if (!b || c.shut || !UPS.includes(b.mode) || b.energy >= EATS && c.id !== b.crumb && !(given(c) && b.sure === null)) return false; const way = wayTo(atan2(c.y - e.y, c.x - e.x)); s.crumbs.splice(s.crumbs.indexOf(c), 1); b.energy = min(1, b.energy + .63 / b.ids.length); b.fed++; b.crumb = null; if (!b.brooding) now(s, b, "gulp", .7); if (given(c)) happy(b); else happy(b, e.id); e.meals++; if (WAYS.includes(way)) e.ate[way]++; say(s, "eat", { id:e.id, way, alone:c.sun, x:c.x, y:c.y, first:false, body:b.no }); return true;
}
// you say hello to one of its eyes, and all of them look
export function hails(s, e, x, y){
  const b = small(s, e); if (!b || b.mode === "go" || b.mode === "exit") return; if (b.mode === "sleep") return say(s, "murmur", { id:e.id, body:b.no }); const dx = b.x - x, dy = b.y - y, d = hypot(dx, dy) || 1; if (!b.brooding){ b.vx += dx / d * 60; b.vy += dy / d * 60; } b.look = s.t + 3 * BEAT; e.pokes++; say(s, "poke", { id:e.id, body:b.no });
}
