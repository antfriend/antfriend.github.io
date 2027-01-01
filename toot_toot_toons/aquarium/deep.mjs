// The deep, and who teaches how to go there.
//
// The big tank is so deep that no light gets to the bottom of it. Down there it is dark by day as well, and something gleams. The
// great ones who have come over the dock live up there in the back, and they have seen a lot. This is how it is meant:
//
//   you say hello to somebody, and then to one of the elders, and it swims there. The elder tells it a story of its own life, and how to
//   make a light of its own. The first time an elder calls somebody by itself, or nobody would ever find out
//   that only goes into a log. At night it sleeps on it, and if it is sure enough in the morning, it can shine (TTDB-RFC-0012, learn.mjs)
//   what gleams down there is an old lamp. One that shines cannot look for it, for its own light is in its eyes. So it takes two: one
//   shines, and the other one looks. That is the same as with the glimmers (dock.mjs): one alone is not enough
//   a lamp that has been lit stays lit, and lets go of a light for the others now and then. There are five of them, and nothing hurries
//
// A great one is not sent to an elder. It goes there by itself, when it has eaten and nothing else is on its mind, and what one of its
// eyes has learned all of them know, for it is one. Then it can go down as well, if you tap a lamp and it is not hungry. And a child of somebody who shines
// has it from there.
//
// A tank that is not big has no `deep`, and then nothing in here does anything at all.
import { BEAT, DAY, STEP, awake, clamp, dayOf, mix, rnd, say, set, who } from "./sim.mjs"; import { SURE, UNSURE, fold } from "./learn.mjs"; import { needs } from "./dock.mjs"; import { at, bodyOf } from "./bodies.mjs"; import { engaged } from "./lab.mjs";
const { hypot, sin, max, min, floor, atan2 } = Math, soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, beat = s => floor(s.t / BEAT + 1e-7);

export const DARK = .73, LAMPS = [[.1, .88], [.3, .93], [.52, .86], [.7, .94], [.88, .87]], TELLS = 13, SWIMS = 26, KINDLES = 4, NEAR = 60, WELL = .5, EASY = .4;       // from how deep on it is dark; where the lamps are; for how many beats an elder tells, somebody swims to it at most, and two of them look at a lamp before it burns; how near they get; and how full a great one is when it goes down, and how little it may need food when it goes to an elder
export const fresh = () => ({ lamps:LAMPS.map(() => null), sure:{}, log:[], lesson:null, dive:null, down:{}, told:0, bright:null });
const deep = s => s.big ? s.deep ||= fresh() : null, home = (s, [u, v]) => [s.W * u, s.top + (s.bed - s.top) * v];
export const lampAt = (s, i) => home(s, LAMPS[i]), lit = s => s.deep ? s.deep.lamps.filter(q => q !== null).length : 0, shines = (s, id) => !!s.deep && (s.deep.sure[id] ?? UNSURE) >= SURE;
/* where the elders are: those who came before the eggs, and the one that brought them, which comes from the dock */
export function elders(s){
  if (!s.big) return []; const all = s.great.filter(g => g.here), last = all.find(g => g.carried), t = (s.t - (last ? last.at : 0)) / BEAT, k = soft((t - 1) / 9), out = all.filter(g => g !== last).slice(-2).map((g, i) => ({ no:g.no, name:g.name, g, R:60, x:s.W * (i ? .3 : .74), y:s.top + (s.bed - s.top) * .5 + 6 * sin(s.t * .9 + i) }));
  if (last) out.push({ no:last.no, name:last.name, g:last, R:74, x:mix(74 * 2.2, s.W * .47, k), y:mix(s.top + 74 * 1.6, s.top + (s.bed - s.top) * .54, k) + 6 * sin(s.t * .8) }); return out;
}
const great = s => s.one && ["swim", "gulp"].includes(s.one.mode) ? s.one : null, idle = (s, e) => !!e && (e.mode === "one" ? !!great(s) && bodyOf(s, e) === s.one : e.mode === "swim" && e.mate === null), mine = (s, id) => !!s.one && s.one.ids.includes(id);
// whoever is on such an errand has no time for anything else
export const away = (s, id) => { const d = s.deep; if (!d) return false; const l = d.lesson ? [d.lesson.id] : []; if (d.dive) l.push(...d.dive.ids); return l.includes(id) || mine(s, id) && l.some(q => mine(s, q)) || engaged(s, id); };

// and its mind is on that at once, or it would see a light in that very moment and swim after it
const minds = (s, id) => { const e = who(s, id); if (e && e.mode === "swim"){ e.look = "you"; e.next = beat(s) + 2; } };

/* ---- the lesson ---- */
// who could go to an elder now, the nearest first: awake, with nothing else to do, and neither shining nor about to sleep on it
export function pupils(s){ const d = s.deep, o = elders(s).at(-1), bt = beat(s) % (2 * DAY); if (!d || !o || d.lesson || bt < 3 || bt > DAY - 26) return []; return s.eyes.filter(e => e.mode === "swim" && idle(s, e) && learns(s, e.id) && !away(s, e.id) && !s.deals.some(q => q.a === e.id || q.b === e.id)).sort((a, b) => hypot(a.x - o.x, a.y - o.y) - hypot(b.x - o.x, b.y - o.y)); }
export const learns = (s, id) => !!s.deep && !shines(s, id) && !s.deep.log.some(q => q.way === id);
// you have said hello to one of them, and then to an elder. False if it cannot come just now
export function teach(s, id, no, called = false, own = false){          // (or an elder has called it, or it is a great one that goes there of its own accord)
  const d = deep(s), e = who(s, id), o = elders(s).find(q => q.no === no); if (!d || !e || !o) return false; if (shines(s, id)){ say(s, "knows", { id, no, name:o.name }); return false; } const bt = beat(s) % (2 * DAY), why = d.lesson ? "one" : bt < 3 || bt > DAY - 20 || e.mode === "sleep" ? "night" : away(s, id) || !idle(s, e) || s.deals.some(q => q.a === id || q.b === id) ? "busy" : null;
  if (why){ say(s, "later", { id, no, name:o.name, why }); return false; }
  d.lesson = { id, no, from:beat(s), at:null, page:null }; minds(s, id); say(s, "pupil", { id, no, name:o.name, called, ...(own ? { own } : {}) }); return true;
}
function lesson(s, d, n){
  const l = d.lesson, e = at(s, l.id), o = elders(s).find(q => q.no === l.no), w = who(s, l.id); if (!e || !o || !idle(s, w) && !(w.mode === "one" && s.one && ["wind", "jet", "grab"].includes(s.one.mode)) || n - l.from > 60) return void (d.lesson = null);
  if (l.at === null){ if (hypot(e.x - o.x, e.y - o.y) > o.R + (e.R || e.r) + NEAR + 12 && n - l.from < SWIMS) return; const list = o.g.ids.map(id => s.gone.find(q => q.id === id)).filter(q => q && q.pages.length), who_ = list[floor(rnd(s) * list.length)]; l.at = n; l.page = who_ ? who_.pages[floor(rnd(s) * who_.pages.length)] : null; return void say(s, "lesson", { id:l.id, no:l.no, name:o.name, page:l.page, x:o.x, y:o.y }); }
  if (n - l.at < TELLS) return; for (const id of w.mode === "one" ? s.one.ids : [l.id]) d.log.push({ n, way:id, hope:d.sure[id] ?? UNSURE, plan:false, v:1, got:l.no }); d.told++; d.last = dayOf(s); d.lesson = null; say(s, "taught", { id:l.id, no:l.no, name:o.name });
}
// in the morning
function slept(s, d){
  const had = new Set(s.eyes.filter(e => shines(s, e.id)).map(e => e.id)), h = {}; for (const q of d.log) h[q.way] = d.sure[q.way] ?? UNSURE; Object.assign(d.sure, fold(h, d.log)); d.log = [];
  for (const e of s.eyes) if (d.sure[e.id] === undefined && (e.from || []).some(id => (d.sure[id] ?? UNSURE) >= SURE)) d.sure[e.id] = SURE;
  const now = s.eyes.filter(e => shines(s, e.id) && !had.has(e.id) && e.mode !== "egg").map(e => e.id); for (const id in d.sure) if (!who(s, +id) && !s.eyes.some(e => (e.from || []).includes(+id))) delete d.sure[id]; if (now.length) say(s, "shine", { ids:now });
}

/* ---- and down ---- */
// who could go: two who shine, are awake, not too hungry, and have not been down today. Or the great one, with two of its eyes
export function divers(s, x = s.W / 2, y = s.bed){
  const d = s.deep, today = dayOf(s); if (!d) return []; const o = great(s), inn = o ? o.ids.filter(id => shines(s, id)) : [], fit = s.eyes.filter(e => e.mode !== "one" && shines(s, e.id) && awake(e) && idle(s, e) && !away(s, e.id) && e.energy >= .25 && d.down[e.id] !== today && !s.deals.some(q => q.a === e.id || q.b === e.id)).sort((a, b) => hypot(a.x - x, a.y - y) - hypot(b.x - x, b.y - y)).slice(0, 2).map(e => e.id);
  return fit.length > 1 ? fit : inn.length > 1 && d.down[inn[0]] !== today && o.energy >= WELL && !away(s, inn[0]) ? inn.slice(0, 2) : fit;
}
// you have tapped what gleams. If nobody can go it is said why
export function dive(s, i){
  const d = deep(s), bt = beat(s) % (2 * DAY); if (!d || d.lamps[i] !== null) return false; if (d.dive){ say(s, "nodive", { i, why:"gone" }); return false; } const [x, y] = lampAt(s, i), ids = divers(s, x, y), all = s.eyes.filter(e => shines(s, e.id) && e.mode !== "egg");
  const why = !all.length ? "none" : all.length < 2 ? "one" : bt < 3 || bt > DAY - 26 ? "night" : ids.length < 2 ? all.filter(e => e.mode !== "one" && e.energy >= .25).length < 2 && !(s.one && s.one.energy >= WELL) ? "hungry" : "rest" : null;
  // and if there are too few who shine, an elder sees to that at once
  if (why){ const e = (why === "none" || why === "one") && pupils(s)[0], calls = !!e; say(s, "nodive", { i, why, id:all[0]?.id, calls:calls ? e.id : null }); if (calls) teach(s, e.id, elders(s).at(-1).no, true); return false; }
  d.dive = { ids, i, from:beat(s), at:null }; for (const id of ids){ d.down[id] = dayOf(s); minds(s, id); } say(s, "dive", { ids, i, x, y, all:who(s, ids[0]).mode === "one" }); return true;
}
function goesOn(s, d, n){
  const q = d.dive, l = q.ids.map(id => at(s, id)), [x, y] = lampAt(s, q.i); if (l.some(e => !e) || q.ids.some(id => !["swim", "one"].includes(who(s, id).mode)) || n - q.from > 70 || n % (2 * DAY) >= DAY){ d.dive = null; return void say(s, "back", { ids:q.ids, i:q.i }); }
  if (q.at === null){ if (l.every(e => hypot(e.x - x, e.y - y) < NEAR + (e.R || e.r) + 44)) q.at = n; return; } if (n - q.at < KINDLES) return;
  d.lamps[q.i] = s.t; d.dive = null; for (const e of l) e.energy = max(.12, e.energy - .05); say(s, "kindle", { ids:q.ids, i:q.i, x, y, n:lit(s) }); if (lit(s) === LAMPS.length){ d.bright = s.t; say(s, "bright", { x:s.W / 2 }); }
}

/* ---- each beat, and each step ---- */
export function deepens(s, n, bt){
  const d = deep(s); if (bt === 6) slept(s, d); if (d.lesson) lesson(s, d, n); if (d.dive) goesOn(s, d, n);
  // nobody knows about it yet: so an elder calls whoever is nearest. And again on every other day, until there are two who shine
  if (bt >= 20 && bt % 4 === 0 && d.bright === null && (!d.told || dayOf(s) >= (d.last ?? 0) + 2 && s.eyes.filter(e => shines(s, e.id)).length < 2)){ const e = pupils(s)[0]; if (e) teach(s, e.id, elders(s).at(-1).no, true); }
  // and a great one goes by itself, from its second day on. It would like to know as well, but its food comes first, and so does the bubble
  const o = great(s); if (o && bt >= 12 && bt < DAY - 26 && bt % 4 === 0 && d.bright === null && !d.lesson && dayOf(s) > o.day && !o.drawn && needs(s, n).food < EASY && o.ids.filter(id => shines(s, id)).length < 2){ const id = o.ids.find(id => learns(s, id)); if (id !== undefined) teach(s, id, elders(s).at(-1).no, false, true); }
  if (bt < DAY - 6) d.lamps.forEach((t, i) => { if (t !== null && (n + 13 * i) % 64 === 0){ const [x, y] = lampAt(s, i); s.crumbs.push({ id:s.next++, x, y:y - 46, vx:0, vy:-30, sun:true, hang:0, shut:false, born:s.t, rest:0 }); say(s, "ember", { i, x, y:y - 46 }); } });
  // they look where they are going, and at nothing else
  for (const e of s.eyes) if (e.mode === "swim" && away(s, e.id)) minds(s, e.id);
}
const where = s => { const d = s.deep, out = []; if (d.lesson){ const o = elders(s).find(q => q.no === d.lesson.no), e = at(s, d.lesson.id); if (o && e) out.push([d.lesson.id, o.x + (e.x < o.x ? -1 : 1) * (o.R + (e.R || e.r) + 34), o.y - 10, o.x, o.y]); } if (d.dive){ const [x, y] = lampAt(s, d.dive.i); d.dive.ids.forEach((id, k) => { const e = at(s, id); if (e) out.push([id, x + (e.R ? 0 : k ? 62 : -62), y - (e.R ? e.R * 1.1 : 26), x, y]); }); } return out; };
export function sinks(s){
  if (!s.deep || !s.deep.lesson && !s.deep.dive) return; const k = STEP * 5; for (const [id, x, y, gx, gy] of where(s)){ const e = who(s, id); if (!e || e.mode !== "swim") continue; const dx = x - e.x, dy = y - e.y, q = hypot(dx, dy) || 1, v = min(250, q * 1.8); e.vx += (dx / q * v - e.vx) * k; e.vy += (dy / q * v - e.vy) * k; e.g = atan2(gy - e.y, gx - e.x); }
}
// the same for a great one: the way it swims now, or nothing if it has nowhere to go
export function leads(s){ if (!s.deep || !s.one) return null; const q = where(s).find(([id]) => mine(s, id)); if (!q) return null; const dx = q[1] - s.one.x, dy = q[2] - s.one.y, d = hypot(dx, dy) || 1, v = min(190, d * 1.4); return [dx / d * v, dy / d * v]; }
