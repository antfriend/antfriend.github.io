// Who comes after whom. When all five are grown, those who eat well have children, and a year begins to turn.
//
// What is handed down here is stories. A child is told one by each of its parents, believes them as if it had been there,
// and lives one of its own; and what a story does to a body comes with it. Nobody chooses which stories last. The lights
// float in summer, hang in the water in autumn and sink in winter. Whoever finds them has something left over for a child,
// and the stories of whoever does not are told no more.
// (In TTDB-RFC-0008's words the imaginal seed is lived first and then read. From here on it is also handed on.)
import { DAY, WAYS, BEAT, CAST, clamp, mix, dayOf, rnd, between, say, set, sprout, even, bodyFor, snap, other } from "./sim.mjs"; import { RULES } from "./learn.mjs"; import { fresh, held, holds } from "./together.mjs";

export const CAP = 8, LIFE = 3, BUD = .7, FULL = 3, FEW = 4, SPARE = .6, GOES = 9, BIRTH = 20;    // how many there is room for; how many days a grown one has before its last; what a child costs each of its parents, for how many a grown one can put something by, and when there are so few that one parent is enough; how full one must be to have anything to spare; the beats it takes to become a star, and to be born and told two stories

/* ---- names. The first half goes with the colour and the voice it swims with, the second with the eye and the voice it sings with ---- */
export const FIRST = ["Loo", "Bee", "Moo", "Zee", "No"], LAST = ["la", "bo", "wa", "zo", "ny"], ODD = { "0,4":"Looni", "4,4":"Nonny" };
export const nameOf = (cap, iris) => ODD[[cap, iris]] || FIRST[cap] + LAST[iris];
const roman = n => { let out = ""; for (const [v, r] of [[50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]) while (n >= v){ out += r; n -= v; } return out; };
export const christen = (s, word) => { const n = s.names[word] = (s.names[word] || 0) + 1; return word + (n > 1 ? " " + roman(n) : ""); };          // no two have the same name

/* ---- the year. The sun's lights go down closed, like seeds, and open at the depth of the season: at the top in summer, halfway down
   in autumn, on the floor in winter and anywhere in spring. SINK is how fast an open one goes down in still water, `v` deep from 0 to 1 ---- */
export const YEAR = [["summer", 3], ["autumn", 3], ["winter", 3], ["spring", 3]], SINK = { spring:() => 23, summer:() => -30, autumn:v => clamp((HALF - v) * 170, -48, 48), winter:() => 90 }, OLD = .5, MADE = 2, HALF = .47, SEED = 78, CALM = .3;      // and in autumn the water is nearly still
export const opens = s => !s.fam ? 0 : s.season === "summer" ? 0 : s.season === "autumn" ? HALF + between(s, -.07, .07) : s.season === "winter" ? 1 : between(s, .04, 1);
export const LONG = YEAR.reduce((a, [, n]) => a + n, 0);
export function seasonOf(s, day = dayOf(s)){ if (!s.fam || day <= s.fam.day) return "spring"; let n = (day - s.fam.day - 1) % LONG; for (const [name, days] of YEAR){ if (n < days) return name; n -= days; } }

/* What a story is good for, once it is part of a body: 0, or 1 and more the longer it has been handed down */
export const gift = (e, k) => { if (!e.adult && !e.gen) return 0; const p = e.pages.find(p => p.kind === k); return p ? 1 + .12 * Math.min(4, p.told || 0) : 0; };

/* ---- the five have grown up ---- */
export function settle(s){
  const day = dayOf(s); s.fam = { day, years:0 };
  [...s.eyes].sort((a, b) => a.grew - b.grew || a.id - b.id).forEach((e, i) => { e.leave = day + [2, 3, 4, 4, 5][i % 5]; e.bud = between(s, .4, 1); });
  say(s, "families", {});
}
export function sunrise(s, day){
  const now = seasonOf(s, day); if (now !== s.season){ s.season = now; say(s, "season", { now }); if (now === "spring"){ s.fam.years++; say(s, "year", { n:s.fam.years }); } }
  for (const e of s.eyes) if (s.share && held(s, e)){ e.old = false; if (e.leave !== null) e.leave = Math.max(e.leave, day + 1); } else if (e.adult && !e.old && e.leave !== null && day >= e.leave){ e.old = true; say(s, "old", { id:e.id }); }
  s.past.push({ day, season:now, ...census(s) }); if (s.past.length > 400) s.past.shift();
}
// how many of each kind there are, by the bodies they have. The young are counted by what they are about to be
export function census(s){ const out = { up:0, along:0, down:0 }; for (const e of s.eyes) if (e.mode !== "rise") out[bodyFor(e)]++; return out; }

/* ---- the old go as the sun goes down, but they do not leave the tank empty ---- */
export function leaving(s, last){
  const old = s.eyes.filter(e => e.old && e.mode !== "rise" && !(s.share && held(s, e))).sort((a, b) => a.leave - b.leave || a.id - b.id), here = s.eyes.filter(e => e.mode !== "rise").length;
  if (!old.length || !last && old.length < 2) return; if (here <= 3){ if (last) say(s, "stays", { id:old[0].id }); return; }
  const e = old[0]; e.crumb = null; set(s, e, "rise", GOES * BEAT); say(s, "leave", { id:e.id });
}
export function star(s, e){
  s.eyes.splice(s.eyes.indexOf(e), 1); const { id, name, cap, iris, mark, big, gen, from, kids, pages, form, r, born, seat, every, hope, tally, learnt, one } = e;
  s.gone.push({ id, name, cap, iris, mark, big, gen, from, kids, pages, form, r, born, seat, every, hope, tally, learnt, adult:true, left:dayOf(s), mode:"star", ...(one ? { one } : {}) });
  if (s.gone.length > 160) s.gone.splice(s.gone.findIndex(g => g.gen), 1);       // the sky has room for so many, and always for the first five
  say(s, "star", { id, x:e.x, y:e.y });
}

/* ---- children ---- */
const related = (a, b) => (a.from || []).includes(b.id) || (b.from || []).includes(a.id) || (a.from || []).some(p => (b.from || []).includes(p));
// this evening: the one that has the most to spare, and somebody else who has something to spare, best of all a friend, or whoever it has
// been bumping into. When there are only a few left, one of the two is enough
export function pairs(s, room){
  const here = s.eyes.filter(e => e.mode !== "rise").length, free = e => e.adult && !["out", "rise", "one"].includes(e.mode), list = [], taken = e => list.some(p => p.a === e.id || p.b === e.id);
  for (const a of s.eyes.filter(e => free(e) && e.bud >= 1).sort((a, b) => b.bud - a.bud || a.id - b.id)){
    if (list.length >= room) break; if (taken(a)) continue;
    const b = s.eyes.filter(o => o !== a && free(o) && !taken(o) && (o.bud >= 1 || here <= FEW)).map(o => [o, 2 * o.bud + .5 * Math.min(6, a.bumps[o.id] || 0) + (a.friend === o.id ? 2.5 : 0) + (holds(s, a.id).includes(o.id) ? 3 : 0) + 3 * gift(o, "friend") - (related(a, o) ? 4 : 0) - Math.hypot(o.x - a.x, o.y - a.y) / 500 + 1.5 * rnd(s)]).sort((x, y) => y[1] - x[1])[0];
    if (!b) continue; const [f, l] = rnd(s) < .5 ? [a, b[0]] : [b[0], a], name = christen(s, nameOf(f.cap, l.iris));
    a.mate = b[0].id; b[0].mate = a.id; list.push({ a:a.id, b:b[0].id, first:f.id, last:l.id, name, child:null, at:0, done:false }); say(s, "court", { id:a.id, to:b[0].id });
  }
  return list;
}
// like its parents, and a little more or less
const wob = s => rnd(s) + rnd(s) - 1, near = (s, a, b, by, lo, hi) => clamp(mix(a, b, rnd(s)) * (1 + by * wob(s)), lo, hi);
const NATURE = { keen:[.1, .7, 1.4], strong:[.08, .8, 1.25], social:[.2, .3, 1.8], owl:[.3, 0, .3], patient:[.25, 4, 14] };
export function bear(s, p, a, b){
  const f = a.id === p.first ? a : b, l = f === a ? b : a, like = rnd(s) < .5 ? a : b, beats = [4, 5, 6, 8, 10, 12], every = rnd(s) < .12 ? beats[clamp(beats.indexOf(like.every) + (rnd(s) < .5 ? -1 : 1), 0, 5)] : like.every;
  const marks = [a.mark, b.mark].filter(Boolean); let mark = marks.length && rnd(s) < .3 + .25 * marks.length ? marks[Math.floor(rnd(s) * marks.length)] : 0; if (!mark && rnd(s) < .1) mark = 1 + Math.floor(rnd(s) * 4);
  const bias = {}, nature = {}; for (const w of WAYS) bias[w] = Math.max(.08, like.bias[w] + .06 * wob(s)); for (const k in NATURE) nature[k] = near(s, a.nature[k], b.nature[k], ...NATURE[k]); nature.patient = Math.round(nature.patient);
  const q = Math.atan2(b.y - a.y, b.x - a.x), c = sprout(s.ids++, { name:p.name, cap:f.cap, iris:l.iris, mark, big:near(s, a.big, b.big, .13, .72, 1.34), gen:Math.max(a.gen, b.gen) + 1, from:[f.id, l.id], born:dayOf(s), every, off:Math.floor(rnd(s) * every), bias:even(bias), nature,
    x:a.x + Math.cos(q) * (a.r + 12), y:clamp(a.y + Math.sin(q) * (a.r + 12), s.top + 14, s.bed - 14), vx:Math.cos(q) * 40, vy:Math.sin(q) * 40, r:12, side:rnd(s) < .5 ? -1 : 1, energy:.85, mode:"swim", since:s.t, till:1e9, next:1e9, look:"at", at:a.id, friend:a.id, mate:a.id, seat:seat(s, f) });
  s.eyes.push(c); for (const e of [a, b]){ e.kids.push(c.id); e.bud = Math.max(0, e.bud - 1); } p.child = c.id; return c;
}
// One of the stories a parent has, told to the child as if it had been there: most likely the one its own body is made of, and an old one
// rather than a new one, for those are the ones that everybody likes to tell. The light in it gets a little bigger every time. And
// a story about where the light comes from is believed: it counts as having seen it
export function hand(s, from, c){
  const mine = from.pages.filter(p => !c.pages.some(q => q.kind === p.kind)); if (!mine.length) return null;
  const old = p => (1 + OLD * Math.min(3, p.told || 0)) * (p.kind === from.form ? MADE : 1); let r = rnd(s) * mine.reduce((a, p) => a + old(p), 0); const p = mine.find(p => (r -= old(p)) < 0) || mine[0], page = { ...p, told:(p.told || 0) + 1, via:from.name }; c.pages.push(page); if (WAYS.includes(page.kind)) c.hope[page.kind] = RULES.gain.met(c.hope[page.kind]); return page;
}
// its place in the night sky, near the star of whoever its colour is from
const FIVE = [[.12, .34], [.31, .2], [.5, .4], [.69, .2], [.88, .34]];
function seat(s, f){
  const all = [...s.eyes, ...s.gone].map(e => e.seat); let best = null, top = -1; for (let i = 0; i < 16; i++){ const q = rnd(s) * Math.PI * 2, d = between(s, .07, .13), u = f.seat[0] + Math.cos(q) * d, v = f.seat[1] + Math.sin(q) * d * 1.7; if (u < .04 || u > .96 || v < .06 || v > .94) continue; const gap = Math.min(...all.map(([a, b]) => Math.hypot(a - u, (b - v) / 1.7))); if (gap > top){ top = gap; best = [u, v]; } }
  return (best || [rnd(s) * .9 + .05, rnd(s) * .86 + .07]).map(v => +v.toFixed(4));
}
export const founder = (id, c) => ({ name:c.name, cap:id, iris:id, every:c.every, off:c.off, seat:FIVE[id] });

/* ---- what a year has done ---- */
// the story that most of them have, and how many that is
export function told(s){
  const by = new Map(); for (const e of s.eyes) for (const p of e.pages) if (p.no){ const q = by.get(p.no) || { page:p, n:0 }; q.n++; if ((p.told || 0) > (q.page.told || 0)) q.page = p; by.set(p.no, q); }
  return [...by.values()].sort((a, b) => b.n - a.n || (b.page.told || 0) - (a.page.told || 0) || a.page.no - b.page.no)[0] || null;
}
// how many of those who live now have a story of each of the first five in them
export const lasting = s => CAST.map((c, id) => ({ id, name:c.name, n:s.eyes.filter(e => e.pages.some(p => p.by && p.by.id === id)).length }));

/* ---- a tank from before they could share; and one from before there were families, and before they slept on what they had seen ---- */
export function upgrade(s){
  if (s.v === 1) older(s); if (s.v === 2){ s.v = 3; Object.assign(s, fresh()); for (const e of s.eyes) Object.assign(e, { trust:{}, favours:[], asked:0 }); } return s.v === 3 ? s : null;
}
function older(s){
  s.v = 2; Object.assign(s, { ids:CAST.length, no:0, gone:[], births:[], names:Object.fromEntries(CAST.map(c => [c.name, 1])), season:"spring", fam:null, past:[] });
  s.eyes = s.eyes.map(e => { const c = sprout(e.id, { ...founder(e.id, CAST[e.id]), ...e, nature:{ patient:8, ...e.nature }, grew:e.adult ? e.id : 0 }), m = e.mind; if (m){ for (const w of WAYS) c.hope[w] = Math.round(clamp(128 + (m[w] - 1 / 3) * 200, 20, 235)); if (e.adult) c.form = WAYS.reduce((a, b) => m[b] > m[a] ? b : a); delete c.mind; } return c; });
  const own = (p, e) => { const o = other(p); p.by = snap(e); p.o = o === undefined ? null : snap(s.eyes[o]); p.told = 0; }; for (const e of s.eyes) for (const p of e.pages){ own(p, e); p.no = ++s.no; } if (s.dream && s.dream.page) own(s.dream.page, s.eyes[s.dream.id]);
}
