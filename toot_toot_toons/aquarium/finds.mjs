// What lies in the sand, and who can find out what it is.
//
// When the big eye begins to teach there are things to be seen at the bottom of the big tank, half buried: instruments of brass and glass. Nobody knows who has lost them. Each of them
// is made for a certain kind of body, and to everybody else it is only a thing:
//
//   mirror    one eye, and it has to know enough about the world to see who that is in there. Whoever has seen itself does not grow old by itself any more
//   stereo    two eyes, for there are two holes to look through
//   prism     three eyes, for three are what it takes to see all the colours
//   box       four of them, for it has four handles. It plays
//   ring      a hole is what one blows bubbles through, so this is for those who have one in what they know (shape, below)
//   scope     the kaleidoscope. Everybody can look into it, and what one sees there is the shape of what one knows. No two shapes look alike, and nobody knows how many there are
//   note      a bottle that comes floating from the dock, with a picture in it. That is meant for one of them only
//
// They go and look by themselves, out of curiosity, when they are not hungry. Or you say hello to one of them, and then tap on the thing.
//
// The shape of what they know: each eye is a dot, with a ray for every kind of story that it knows. Two that know the same story are joined by a line, and three that all know it by a face. So three that have a story in common two
// by two, but none that all three of them know, are a ring with nothing in the middle. (A child that has one story from each of its parents is like that, if those two share another one that
// they did not tell it.) That is what TTDB-RFC-0009 calls the shape of what a group does not know. It is the nerve of their umwelts, for whoever wants to look it up.
// And it grows with what they learn and with what they tell each other: two who share three stories have another shape than they had with two. So there is no end to the shapes.
import { BEAT, DAY, STEP, TURN, awake, clamp, dayOf, mix, rnd, say, set, snap, who } from "./sim.mjs"; import { star } from "./family.mjs"; import { LISTENS, busy, free } from "./together.mjs"; import { FAR, pier } from "./dock.mjs"; import { bodies, bodyOf, gladden, keyOf, party, small } from "./bodies.mjs"; import { arrived, pairs } from "./lab.mjs";
const { cos, sin, hypot, min, max, abs, floor, PI } = Math, beat = s => floor(s.t / BEAT + 1e-7), soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

export const TOOLS = ["scope", "mirror", "stereo", "prism", "box", "ring"], KNOWS = 4, LOOKS = 6, GREEN = 3, EMBER = 1;      // how many kinds of story one has to know to see itself; for how long one looks; and whom the picture in the bottle shows: the colour and the eye of the one in the toon
const WHERE = { mirror:.178, scope:.243, stereo:.375, box:.44, prism:.765, ring:.828 };          // (to the right of the round buttons, which lie over the sand on the left)
export const FLOATS = 4;                                                                                                          // after how many classes the bottle comes
// where each of them is: on the stones, or for the bottle, at the top of the water
export function toolAt(s, k){ if (k !== "note") return WHERE[k] ? { x:s.W * WHERE[k], y:s.bed - 26 } : null; const l = s.lab; if (!l || l.bottle === undefined || l.bottle === null) return null; const u = soft((s.t - l.bottle) / (20 * BEAT)); return { x:mix(pier(s).left - 20, s.W * (.3 + .07 * sin(s.t * .05)), u), y:s.top + 12 + 3 * sin(s.t * 1.4), float:true }; }
export const there = (s, k) => !!s.lab && s.lab.wise !== null && (k !== "note" || !!toolAt(s, "note") && !s.lab.me), found = (s, k) => s.lab && s.lab.finds[k] || null;

/* ---- the shape of what they know ---- */
const sets = (N, m) => { const out = []; const go = (from, l) => { if (l.length === m) return void out.push(l); for (let i = from; i < N; i++) go(i + 1, [...l, i]); }; go(0, []); return out; };
// how many of these faces are not made of the others. (Each is a row of ones where it touches, and they are added without carrying)
function rank(rows){ let n = 0; const by = new Map(); for (let r of rows){ while (r){ const low = r & -r, q = by.get(low); if (q === undefined){ by.set(low, r); n++; break; } r ^= q; } } return n; }
export function shape(list){
  const N = list.length, tales = list.map(e => [...new Set(e.pages.map(p => p.no))]), know = list.map(e => [...new Set(e.pages.map(p => p.kind))]), all = is => tales[is[0]].filter(no => is.every(i => tales[i].includes(no))), F = [1, 2, 3, 4].map(m => sets(N, m).filter(is => m === 1 || all(is).length)), edge = d => F[d].map(is => is.reduce((a, _, i) => a | 1n << BigInt(F[d - 1].findIndex(q => q.join() === is.filter((_, j) => j !== i).join())), 0n)), r = [0, rank(edge(1)), rank(edge(2)), rank(edge(3))], by = new Map(); for (const no of tales.flat()) by.set(no, (by.get(no) || 0) + 1);
  const [n, lines, faces, solids] = F.map(f => f.length), degree = list.map((_, i) => F[1].filter(q => q.includes(i)).length).sort((a, b) => b - a), out = { n, lines, faces, solids, pieces:n - r[1], holes:lines - r[1] - r[2], voids:faces - r[2] - r[3], of:N === 1 ? know[0].length : [...by.values()].filter(k => k > 1).length };          // (`of` is how many kinds of story one of them knows, or else how many stories they are held together by)
  return { ...out, key:[n, lines, faces, solids, out.holes, out.voids, out.pieces, degree.join(""), out.of].join("."), title:titled(out, degree), know, joins:F[1].map(([a, b]) => [a, b, all([a, b]).length]), sails:F[2] };
}
const NUMBERS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"], many = n => (NUMBERS[n] || String(n)).toLowerCase();
const titled = (q, degree) => q.n === 1 ? q.of > 1 ? `the Star with ${NUMBERS[q.of] || q.of} Rays` : "the Dot" : q.lines ? `${figured(q, degree)} with ${many(q.of)} ${q.of > 1 ? "stories" : "story"}` : NUMBERS[q.n] + " Islands";
// the small ones have names, and of the others one says what there is of them
function figured({ n, lines, faces, solids, pieces, holes, voids }, degree){
  if (n === 2) return "the Bridge"; if (n === 3) return lines === 1 ? "the Bridge and the Island" : lines === 2 ? "the Bow" : faces ? "the Sail" : "the Ring";
  if (n === 4) return lines === 1 ? "the Bridge and Two Islands" : lines === 2 ? degree[0] === 2 ? "the Bow and the Island" : "Two Bridges" : lines === 3 ? pieces === 2 ? faces ? "the Sail and the Island" : "the Ring and the Island" : degree[0] === 3 ? "the Starfish" : "the Long Bow" : lines === 4 ? degree[0] === 2 ? "the Big Ring" : faces ? "the Flag" : "the Ring on a String" : lines === 5 ? ["Two Rings", "the Sail and the Ring", "the Kite"][faces] : solids ? "the Tent" : voids ? "the Ball" : ["the Cage", "the Cage with a Window", "the Open Tent", "the Tent without a Floor"][faces] || "the Cage";
  return (voids ? "the Ball" : holes > 1 ? "the Lace" : holes ? "the Crown" : pieces > 1 ? "the Islands" : "the Big Tent") + ` of ${many(n)} eyes`;
}
/* The book of shapes: every shape that has been seen in the kaleidoscope, and who it was that had it first */
function enter(s, e){
  const l = s.lab, list = party(s, e), q = shape(list), b = bodyOf(s, e), had = l.book.find(p => p.key === q.key), name = b ? b.name : e.name; if (had){ had.count++; return { page:had, again:true }; }
  const page = { key:q.key, title:q.title, n:q.n, of:q.of, lines:q.lines, faces:q.faces, holes:q.holes, voids:q.voids, pieces:q.pieces, know:q.know, joins:q.joins, sails:q.sails, name, eyes:list.map(snap), day:dayOf(s), count:1, no:l.book.length + 1 }; l.book.push(page); return { page, again:false };
}

/* ---- who can do what with which of them ---- */
export const isIt = e => e.cap === GREEN && e.iris === EMBER, kindsOf = e => new Set(e.pages.map(p => p.kind)).size, knowsItself = (s, e) => !!s.lab && s.lab.self[e.id] !== undefined;
// what comes of it if this one looks, or those that it is one with: "" if it is made for them, and else why it is not
export function fits(s, k, e){
  const b = bodyOf(s, e), N = b ? b.ids.length : 1; if (k === "scope") return ""; if (k === "mirror") return N > 1 ? "many" : knowsItself(s, e) ? "done" : kindsOf(e) < KNOWS ? "little" : ""; if (k === "stereo") return N === 2 ? "" : N < 2 ? "few" : "many"; if (k === "prism") return N === 3 ? "" : N < 3 ? "few" : "many"; if (k === "box") return N === 4 ? "" : N < 4 ? "few" : "many";
  if (k === "ring"){ if (N < 3) return "few"; const q = shape(party(s, e)); return q.holes > 0 ? "" : "full"; } return N > 1 ? "many" : !isIt(e) ? "other" : !knowsItself(s, e) ? "who" : "";
}

/* ---- curiosity ---- */
const able = (s, e) => e && free(s, e) && !busy(s, e.id) && e.mode !== "gulp" && !(small(s, e) && (small(s, e).mode !== "swim" || small(s, e).brooding)) && !(s.one && s.one.guests.includes(e.id));
// it has been there already, and nothing would come of it that did not come of it then. (Only the kaleidoscope is worth another look as soon as it knows something new)
const mark = (s, k, e) => k === "scope" ? shape(party(s, e)).key : fits(s, k, e) || "done", tried = (s, k, e) => { const q = s.lab.tried[keyOf(s, e)]; return !!q && q[k] !== undefined && (q[k] === "done" || q[k] === mark(s, k, e)); };
export const VISITS = 2, MAYBE = .34;           // how many of them may be on their way to look at something at a time; and how often one of them goes to what is not made for it
function curious(s, n, bt){
  const l = s.lab; if (bt < 12 || bt > DAY - 18 || bt % 6 !== 3 || l.class && l.class.at === null || l.errands.filter(q => q.what === "find").length >= VISITS) return; const list = [], seen = new Set();
  for (const e of s.eyes){ const b = bodyOf(s, e), key = keyOf(s, e); if (seen.has(key)) continue; seen.add(key); if (!able(s, e) || (b ? b.energy : e.energy) < .5 || !b && e.pages.length < 2) continue; if (b && b === s.one && (!["swim"].includes(b.mode) || b.drawn || dayOf(s) === b.day || s.eggs.length >= 5)) continue;
    for (const k of b && b === s.one ? ["scope"] : [...TOOLS, "note"]){ if (!there(s, k) || tried(s, k, e) || l.errands.some(q => q.key === k)) continue; const why = fits(s, k, e); if (why === "done") continue; list.push({ e, k, w:(why ? MAYBE * (found(s, k) ? .2 : 1) : found(s, k) ? .8 : 1.6) * (!why && (k === "note" || k === "mirror" && isIt(e)) ? 6 : 1) * (.4 + rnd(s)) }); } }          // (and the one that the picture is of would like to know who it is)
  const q = list.sort((a, b) => b.w - a.w)[0]; if (q) send(s, q.e, q.k, n, false);
}
function send(s, e, k, n, sent){ const l = s.lab, t = toolAt(s, k), o = bodyOf(s, e) || e; l.errands = l.errands.filter(q => !party(s, e).some(x => x.id === q.id)); l.errands.push({ id:e.id, what:"find", key:k, from:n, at:null, side:o.x < t.x ? -1 : 1 }); say(s, "curious", { id:e.id, key:k, sent }); }
// you have tapped on one of them: and if you had just said hello to somebody, that one goes there
export function look(s, k){
  if (!there(s, k)) return; const h = s.hello, e = h && h.id !== undefined && beat(s) - h.at < LISTENS ? who(s, h.id) : null, n = beat(s), bt = n % TURN; if (!e){ s.hello = { key:k, at:n }; return void say(s, "thing", { key:k, found:!!found(s, k) }); } s.hello = null;          // (or the thing first and then one of them: that is as good)
  const b = bodyOf(s, e);
  if (bt < 3 || bt > DAY - 12 || !able(s, e) && !s.lab.errands.some(q => party(s, e).some(x => x.id === q.id) && q.what === "find") || b && b === s.one && k !== "scope") return void say(s, "notnow", { id:e.id, key:k, night:bt > DAY - 12, dawn:bt < 3 }); send(s, e, k, n, true);
}
function visits(s, n){
  const l = s.lab; for (const q of [...l.errands]){ if (q.what !== "find") continue; const e = who(s, q.id), drop = () => { l.errands = l.errands.filter(p => p !== q); }; if (!e || !there(s, q.key)){ drop(); continue; }
    if (q.at === null){ if (arrived(s, q)){ q.at = n; say(s, "peers", { id:q.id, key:q.key, why:fits(s, q.key, e) }); } else if (n - q.from > 56) drop(); continue; } if (n - q.at < LOOKS) continue; drop(); const was = mark(s, q.key, e); sees(s, q.key, e); (l.tried[keyOf(s, e)] ||= {})[q.key] = was; }
}
// it lets go of everybody, and nobody has to wait for it
export function loose(s, id){ s.lab.errands = s.lab.errands.filter(q => q.id !== id); s.deals = s.deals.filter(d => d.a !== id && d.b !== id); s.hands = s.hands.map(c => c.filter(q => q !== id)).filter(c => c.length > 1); for (const b of bodies(s)) b.guests = b.guests.filter(q => q !== id); }
// and this is what comes of it
function sees(s, k, e){
  const l = s.lab, b = bodyOf(s, e), why = fits(s, k, e), ids = party(s, e).map(e => e.id), name = b ? b.name : e.name, more = { id:e.id, ids, name, key:k, ...(b ? { body:b.no } : {}) }; if (k === "note") l.seen = true; if (why) return void say(s, "shut", { ...more, why }); const first = !l.finds[k]; if (first && k !== "note") l.finds[k] = { day:dayOf(s), at:s.t, name, eyes:party(s, e).map(snap) };
  const glad = () => { if (b && b !== s.one) gladden(s, e); }; if (k === "scope"){ const { page, again } = enter(s, e); if (!again) glad(); return void say(s, "shape", { ...more, page, again, first }); } glad(); if (k === "mirror"){ l.self[e.id] = dayOf(s); e.leave = null; e.old = false; return void say(s, "self", { ...more, first }); }
  if (k === "note"){ l.finds.note = { day:dayOf(s), at:s.t, name, eyes:[snap(e)] }; l.me = { id:e.id, name:e.name, at:beat(s) }; loose(s, e.id); return void say(s, "me", { ...more, first }); } say(s, "find", { ...more, first });
}

/* ---- what they do once somebody has found out ---- */
function works(s, n, bt){
  const l = s.lab; if (!l.bottle && l.bottle !== 0 && l.taught >= FLOATS && bt === 9){ l.bottle = s.t; say(s, "bottle", { x:pier(s).left }); }
  // the prism: one light goes in and three come out of it
  if (l.finds.prism && bt < DAY - 8 && bt % 32 === 20){ const t = toolAt(s, "prism"); for (let i = 0; i < 3; i++) s.crumbs.push({ id:s.next++, x:t.x - 30 - 26 * i, y:t.y - 50 - 20 * i, vx:-50 - 20 * i, vy:-60 - 10 * i, sun:true, hang:0, shut:false, born:s.t, rest:0 }); say(s, "colours", { x:t.x, y:t.y }); }
  // the ring: now and then a bubble comes out of it that is big enough for one of them, and whoever is near goes up in it
  if (l.finds.ring && bt < DAY - 10 && bt % 16 === 12){ const t = toolAt(s, "ring"), e = s.eyes.filter(e => e.mode === "swim" && e.mate === null && !busy(s, e.id) && hypot(e.x - t.x, e.y - t.y) < 320).sort((a, b) => hypot(a.x - t.x, a.y - t.y) - hypot(b.x - t.x, b.y - t.y))[0]; if (e && !e.pages.some(p => p.kind === "ride")){ const page = { kind:"ride", n:1, part:"noon", day:dayOf(s), with:null, by:snap(e), o:null, told:0, no:++s.no, v:1 }; l.notes.push({ way:"star", id:e.id, page }); } if (e) e.vy = -260; say(s, "blows", { x:t.x, y:t.y - 20, id:e ? e.id : null }); }
  if (l.finds.box && (bt === 32 || bt === 52)) say(s, "plays", { x:toolAt(s, "box").x, k:n % 7 });
  for (const id in l.self) if (!who(s, +id)) delete l.self[id]; for (const k in l.tried) if (k[0] === "e" ? !who(s, +k.slice(1)) : k[0] === "b" ? !bodies(s).some(b => "b" + b.no === k) : !s.one || "g" + s.one.no !== k) delete l.tried[k];
  // whoever knows itself and has a child begins to grow old like anybody else
  for (const e of s.eyes) if (knowsItself(s, e) && e.adult && e.leave === null && e.mode !== "one" && e.kids.length > (l.had?.[e.id] ?? 0)){ (l.had ||= {})[e.id] = e.kids.length; if (!isIt(e)) e.leave = dayOf(s) + 3; }
}

/* ---- the one that the picture is of ----
   It knows who it is, and that somebody is waiting for it, and it sleeps on that. In the morning it finds out how the bubbles under the dock can carry it: the first one bursts, and the
   second one does not. In that it goes up the post and rolls along the dock to the next tank */
export const WAITS = 8, STARTS = 14, SWIMS = 10, POPS = 15, WRAPS = 25, HOPS = 32, ROLLS = 47, LEAPS = 50, BALL = 1.72;
export const leaver = s => s.lab && s.lab.exit ? bodies(s).find(b => b.mode === "exit") || null : null;
// somebody knows that it is waited for, or is on its way already. Everybody looks at that one, and whatever else is as big as that waits until it has left
export const going = s => !!s.lab && (!!s.lab.me && !s.lab.exit || !!leaver(s));
function begins(s, n, bt){
  const l = s.lab; if (!l.me || l.exit) return; const e = who(s, l.me.id); if (!e){ l.me = null; delete l.finds.note; return; } if (n - l.me.at < 5 || bt < WAITS || bt > STARTS || !awake(e) || e.mate !== null || s.one && ["lay", "rise", "ring"].includes(s.one.mode)) return;
  if (e.mode !== "swim") return; loose(s, e.id); e.crumb = null; e.act = null;
  l.exit = { id:e.id, name:e.name, from:s.t, n:-1 }; l.bodies.push({ no:0, name:e.name, ids:[e.id], guests:[], mode:"exit", since:s.t, till:1e9, x:e.x, y:e.y, x0:e.x, y0:e.y, vx:0, vy:0, a:-PI / 2, w:0, seats:[{ x:0, y:0, r:e.r }], heart:{ x:0, y:0 }, R:e.r, energy:1, crumb:null, side:1, pulse:s.t - 9, push:0, look:0, joy:255, log:[], sure:1, day:dayOf(s), from:dayOf(s), kids:[], leave:null, last:false, most:1, fed:0, was:[] }); set(s, e, "one"); say(s, "exit", { id:e.id, name:e.name });
}
// where it is, after so many beats
export function onward(s, b, at){
  const p = pier(s), R = b.R * BALL, post = [p.left - R * .9, s.top + R * 1.5], up = [p.left + R * .8, p.y - R], end = [s.W + FAR - R * .6, p.y - R], into = [s.W + FAR + R * 3, s.top + R * 1.4], go = ([a, z], [c, d], k, m = k) => [mix(a, c, k), mix(z, d, m)];
  if (at < SWIMS) return go([b.x0, b.y0], [p.left - R * .4, s.top + R * 1.9], soft(at / SWIMS)); if (at < POPS){ const u = at - SWIMS, k = u < 3.4 ? soft(u / 3.4) * .6 : .6 - soft((u - 3.4) / 1.6) * .6; return go([p.left - R * .4, s.top + R * 1.9], [p.left - R * .8, s.top + R * .9], k); } if (at < WRAPS) return go([p.left - R * .4, s.top + R * 1.9], post, soft((at - POPS) / 7));
  if (at < HOPS){ const u = (at - WRAPS) / (HOPS - WRAPS); return u < .5 ? go(post, [post[0], up[1] - R * .5], soft(u * 2)) : go([post[0], up[1] - R * .5], up, soft(u * 2 - 1), soft(u * 2 - 1) ** 2); } if (at < ROLLS){ const u = (at - HOPS) / (ROLLS - HOPS), [x, y] = go(up, end, soft(u) * .35 + u * .65); return [x, y - R * .16 * abs(sin(at * PI))]; } const u = min(1, (at - ROLLS) / (LEAPS - ROLLS)), [x, y] = go(end, into, u, u * u); return [x, y - R * 5 * u * (1 - u)];
}
function exits(s, n){
  const l = s.lab, b = leaver(s); if (!b) return void (l.exit = l.exit && !l.exit.gone ? null : l.exit); const i = floor((s.t - l.exit.from) / BEAT + 1e-6), e = who(s, b.ids[0]), was = l.exit.n; if (i === was || !e) return; l.exit.n = i; const at = { id:e.id, name:e.name, x:b.x, y:b.y };
  if (i === SWIMS) say(s, "bubbles", at); if (i === SWIMS + 4) say(s, "pops", at); if (i === POPS) say(s, "wraps", at); if (i === WRAPS) say(s, "holds", at); if (i === HOPS) say(s, "rolls", at); if (i > HOPS && i < ROLLS) say(s, "roll", { ...at, i:i - HOPS }); if (i === ROLLS) say(s, "leaps", at);
  if (i >= LEAPS){ l.exit.gone = dayOf(s); l.exit.look = { cap:e.cap, iris:e.iris, mark:e.mark || 0, r:e.r }; l.bodies = l.bodies.filter(q => q !== b); star(s, e); s.said.pop(); s.gone.at(-1).mode = "moon"; say(s, "moon", at); }
}
export function carries(s){ const b = leaver(s); if (!b) return; const at = (s.t - s.lab.exit.from) / BEAT, [x, y] = onward(s, b, at); b.vx = (x - b.x) / STEP; b.vy = (y - b.y) / STEP; b.x = x; b.y = y; b.side = 1; b.a = -PI / 2; }

// and where it looks: at the bubbles, as long as it is in the water, and then along the dock
export const heads = (s, e) => { const p = pier(s), at = (s.t - s.lab.exit.from) / BEAT; return at < WRAPS ? Math.atan2(s.top + 34 - e.y, p.left + 30 - e.x) : 0; };

/* ---- each beat ---- */
export function finds(s, n, bt){ works(s, n, bt); visits(s, n); curious(s, n, bt); begins(s, n, bt); exits(s, n); }
