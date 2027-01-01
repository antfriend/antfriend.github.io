// Players that are not people, for the Eyequarium: they show whether the tank can be raised, whether care makes
// a difference, and whether the lives come out different. They say nothing about whether it is fun, or clear.
//
//   node tests/tank-bots.mjs [how many tanks each]                  until all five are grown
//   node tests/tank-bots.mjs together [how many tanks each] [days]  whole lives, and what they become once they can share
import { newTank, advance, feed, poke, dayOf, sunUp, beatOf, inTurn, turnTo, lookAngle, awake, bodyFor, clamp, who, WAYS, STEP, TURN, DAY, BEAT } from "../aquarium/sim.mjs"; import { settle } from "../aquarium/family.mjs"; import { chainOf, visit } from "../aquarium/together.mjs"; import { dive, divers, elders, shines } from "../aquarium/deep.mjs"; import { MOST, party, small } from "../aquarium/bodies.mjs"; import { choose, choosing, pairs, touch, wise } from "../aquarium/lab.mjs"; import { KNOWS, TOOLS, isIt, kindsOf, knowsItself, look, there } from "../aquarium/finds.mjs"; import { fileURLToPath } from "node:url"; import { execFile } from "node:child_process";

const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const BOTS = {
  // nobody at the glass
  nobody:() => () => {},
  // taps the water anywhere, as fast as the feeder fills
  anywhere:r => { let at = 3; return s => { if (s.t < at) return; at = s.t + 2 + 2 * r(); feed(s, s.W * r(), s.top + (s.bed - s.top) * r()); }; },
  // sees one looking somewhere, takes half a second to a second to act, and is a little off
  carer:(r, ways = WAYS, whom = () => null, idle = 0) => { let at = 4, plan = null; return s => { const mine = whom(s) || (() => true);
    if (plan && s.t >= plan.when){ const e = who(s, plan.id) || s.eyes[0], d = e.r + 75 + 40 * r(); if (e.mode === "swim") feed(s, e.x + Math.cos(e.g) * d + 50 * (r() - .5), e.y + Math.sin(e.g) * d + 50 * (r() - .5)); plan = null; at = s.t + 1.2 + 1.5 * r() + idle * (1 + r()); }
    if (plan || s.t < at || !s.feeder.have) return;
    const c = s.eyes.filter(e => e.mode === "swim" && mine(e) && e.energy < .72 && ways.includes(e.look) && e.next - beatOf(s) > 1.6 && Math.abs(turnTo(e.g, lookAngle(s, e))) < .25).sort((a, b) => a.energy - b.energy)[0];
    if (c) plan = { id:c.id, when:s.t + .5 + .5 * r() }; }; },
  // the same, but not in a hurry: about one light every ten seconds
  casual:r => BOTS.carer(r, WAYS, () => null, 5),
  // wants climbers, and feeds only those that are looking up; and one that wants divers
  upward:r => BOTS.carer(r, ["up"]), downward:r => BOTS.carer(r, ["down"]),
  // has a favourite among the first five, and feeds only those who have a story of that one in them, as long as there are any
  fan:(r, ways, id) => { const star = id ?? Math.floor(5 * r()), has = e => e.pages.some(p => p.by && p.by.id === star) || e.id === star; return BOTS.carer(r, WAYS, s => s.fam && s.eyes.some(has) ? has : null); },
  // the same as the carer, and taps on them as well
  friend:r => { const care = BOTS.carer(r); let at = 8; return s => { care(s); if (s.t < at) return; at = s.t + 6 + 8 * r(); const e = s.eyes[Math.floor(5 * r())]; poke(s, e.id, e.x + e.r * (r() - .5), e.y + e.r * (r() - .5)); }; },
  // the carer, who also introduces two of them to each other now and then, for as long as there are some who do not hold hands
  host:(r, idle = 0) => { const care = BOTS.carer(r, WAYS, () => null, idle); let at = 0, next = null; return s => { care(s); if (!s.share || s.t < at) return; const say = e => poke(s, e.id, e.x + e.r * (r() - .5), e.y + e.r * (r() - .5)); if (next !== null){ const e = who(s, next); next = null; if (e && awake(e)) say(e); at = s.t + 14 + 20 * r(); return; } const here = s.eyes.filter(awake), a = here[Math.floor(r() * here.length)], b = a && here.filter(e => e !== a && !(chainOf(s, a.id) || []).includes(e.id))[0]; if (!b){ at = s.t + 5; return; } say(a); next = b.id; at = s.t + 1 + 1.5 * r(); }; },
  // the host, who also keeps the great one fed: a light before one of its eyes every four to seven seconds, unless it has enough. Nothing else can be done for it, for what it learns it learns by itself
  keeper:(r, idle = 0) => { const host = BOTS.host(r, idle); let at = 0; return s => { host(s); const o = s.one; if (!o || s.t < at || !["swim", "gulp"].includes(o.mode) || o.energy > .82 || inTurn(s) > DAY - 6 || !s.feeder.have) return; at = s.t + 4 + 3 * r(); const e = who(s, o.ids[Math.floor(r() * o.ids.length)]), d = e.r + 90 + 50 * r(); feed(s, clamp(e.x + Math.cos(e.g) * d, 20, s.W - 20), clamp(e.y + Math.sin(e.g) * d, s.top + 20, s.bed - 10)); }; },
  // and in the big tank sends one of the small ones to an elder now and then, and two who shine to what gleams in the dark
  diver:(r, idle = 0) => { const help = BOTS.keeper(r, idle); let next = 0, turn = 0; return s => { help(s); if (!s.big || !s.deep || !sunUp(s) || s.t < next) return; next = s.t + 7 + 4 * r(); if (turn++ % 2){ const k = s.deep.lamps.indexOf(null); if (k >= 0 && divers(s).length > 1) dive(s, k); return; } if (s.deep.lesson) return; const l = s.eyes.filter(e => awake(e) && !shines(s, e.id)), e = l[Math.floor(r() * l.length)]; if (e){ poke(s, e.id, e.x + 3, e.y); visit(s, elders(s).at(-1).no); } }; },
  // the diver, who would rather have the great one talk to the big eye than leave, and then tries everything: sends somebody to what lies in the sand or to the big eye, or introduces two of them to each other, whoever it is
  tinker:(r, idle = 0) => { const help = BOTS.diver(r, idle); let at = 0, next = null; return s => { help(s); if (choosing(s)) choose(s, true); if (!wise(s) || !sunUp(s) || s.t < at) return; if (next){ next(s); next = null; at = s.t + 7 + 8 * r(); return; }
    const hello = (s, id) => { const e = who(s, id); if (e) poke(s, id, e.x + 3, e.y + 2); }, any = l => l[Math.floor(r() * l.length)], here = s.eyes.filter(e => awake(e) || small(s, e)), e = any(here); at = s.t + 1 + r(); if (!e) return; const k = r(), o = any(here.filter(o => !party(s, e).includes(o))), key = any([...TOOLS, "note"].filter(k => there(s, k))); hello(s, e.id); next = k < .5 ? s => look(s, key) : k < .62 || !o ? touch : s => hello(s, o.id); }; },
  // and one who knows whom the picture in the bottle is of: brings those together who could have such a child, and when there is one, sends it to the big eye, to the mirror and to the bottle, and to nobody else
  breeder:(r, idle = 0) => { const care = BOTS.carer(r, WAYS, () => null, idle); let at = 0, next = null; return s => { care(s); if (choosing(s)) choose(s, true); if (!wise(s) || s.lab.me || s.t < at) return; if (next){ next(s); next = null; at = s.t + 6 + 6 * r(); return; }
    const hello = (s, id) => { const e = who(s, id); if (e) poke(s, id, e.x + 3, e.y + 2); }, here = s.eyes.filter(e => awake(e) || small(s, e)), it = here.find(e => isIt(e) && e.mode !== "one"), go = (e, f) => { hello(s, e.id); next = f; at = s.t + 1.2; }; if (it){ at = s.t + 8; if (!s.lab.errands.some(q => q.id === it.id)){ if (!knowsItself(s, it)) go(it, kindsOf(it) < KNOWS ? touch : s => look(s, "mirror")); else if (there(s, "note")) go(it, s => look(s, "note")); } return; }
    for (const a of here) for (const b of here) if (a !== b && a.cap === 3 && b.iris === 1 && a.adult && b.adult && !party(s, a).includes(b) && party(s, a).length + party(s, b).length <= MOST && pairs(s, a.id) && pairs(s, b.id)) return go(a, s => hello(s, b.id)); at = s.t + 8; }; },
};
// five who were looked after until they were grown, on the morning on which they find out that they can share. (The year in between is left out)
export function year(seed, { W, H } = {}){ const s = newTank({ seed, W, H }), bot = BOTS.carer(rng(seed * 7919 + 13)); while (!(s.done && inTurn(s) > TURN - 5)){ bot(s); advance(s, .1); } settle(s); s.fam.years = 1; s.said = []; return s; }
export function raise(name, seed, { W, H, days = 12 } = {}){
  const s = newTank({ seed, W, H }), bot = BOTS[name](rng(seed * 7919 + 13)), n = {}, grown = {}; let done = 0;
  while (dayOf(s) <= days && !done){ bot(s); for (const e of advance(s, .1)){ n[e.type] = (n[e.type] || 0) + 1; if (e.type === "emerge") grown[e.id] = dayOf(s); if (e.type === "all") done = s.t; } }
  return { s, n, grown, done };
}
const alone = process.argv[1] === fileURLToPath(import.meta.url), mid = a => [...a].sort((x, y) => x - y)[a.length >> 1], SIZES = [{ W:1041, H:595 }, { W:498, H:803 }];
if (alone && process.argv[2] === "together"){
  const N = Number(process.argv[3]) || 6, days = Number(process.argv[4]) || 42, one = process.argv[5], jobs = ["keeper", "host", "carer", "casual", "nobody"].flatMap(b => SIZES.map((_, i) => i + ":" + b));
  if (!one){ const said = {}, todo = [...jobs]; await Promise.all(Array.from({ length:5 }, async () => { while (todo.length){ const j = todo.shift(); said[j] = await new Promise(y => execFile(process.execPath, [process.argv[1], "together", String(N), String(days), j], (e, out, err) => y(out + err))); } })); for (const j of jobs) process.stdout.write(said[j]); process.exit(); }
  const [i, name] = one.split(":"), size = SIZES[i], n = {}, first = { share:[], hands:[], gather:[], egg:[], ring:[], crossed:[] }, lives = [], ends = {}, colours = [], left = []; let least = 9, most = 0, all = 0, still = 0;
  for (let seed = 1; seed <= N; seed++){ const r = rng(seed * 7919 + 13), begin = BOTS.carer(r), bot = name === "nobody" ? begin : BOTS[name](r), s = newTank({ seed, ...size }), at = {}; let from = null, kids = 0;
    while (dayOf(s) < days){ if (!s.fam) begin(s); else if (name !== "nobody") bot(s); for (const e of advance(s, .1)){ if (!s.share && e.type !== "sunrise") continue; n[e.type] = (n[e.type] || 0) + 1; at[e.type] ??= dayOf(s) - (s.share || dayOf(s)) + 1; if (e.type === "whole") from = [dayOf(s), e.ids.length]; if (["ring", "crossed", "apart"].includes(e.type)){ lives.push(dayOf(s) - from[0] + 1); ends[e.type] = (ends[e.type] || 0) + 1; if (e.type !== "apart"){ colours.push(new Set(s.great.at(-1).kids.map(id => who(s, id).cap)).size); kids++; } } }
      if (s.share){ all++; const h = s.eyes.filter(e => e.mode !== "rise").length; least = Math.min(least, h); most = Math.max(most, h); } }
    for (const k in first) first[k].push(k === "share" ? s.share || 99 : at[k] ?? 99); left.push(s.eyes.length); if (!kids && name !== "nobody") still++; }
  const spread = a => { const q = [...a].sort((x, y) => x - y); return q[0] + "/" + mid(q) + "/" + q.at(-1); }, per = k => ((n[k] || 0) / (n.sunrise || 1)).toFixed(1);
  console.log(`${size.W}x${size.H} ${name.padEnd(7)} share on day ${spread(first.share)}; then hands on day ${spread(first.hands)}, a ring ${spread(first.gather)}, an egg ${spread(first.egg)}, in the sky ${spread(first.ring)}, over the dock ${spread(first.crossed)}`);
  console.log(`    ends ${JSON.stringify(ends)}, it lives ${lives.length ? spread(lives) : "-"} days, ${colours.length ? spread(colours) : "-"} colours among the five; never yet ${still} of ${N}; living ${least} to ${most}, at the end ${spread(left)}`);
  console.log(`    a day: ask ${per("ask")} refuse ${per("refuse")} give ${per("give")} hands ${per("hands")} born ${per("born")} out ${per("out")} bump ${per("bump")} eat ${per("eat")}`); process.exit();
}
if (alone){
  const N = Number(process.argv[2]) || 60, one = process.argv[3], jobs = SIZES.flatMap((_, i) => Object.keys(BOTS).map(b => i + ":" + b));
  if (!one){              // each kind of player in a process of its own, four at a time
    const said = {}, todo = [...jobs]; await Promise.all(Array.from({ length:4 }, async () => { while (todo.length){ const j = todo.shift(); said[j] = await new Promise(y => execFile(process.execPath, [process.argv[1], String(N), j], (e, out, err) => y(out + err))); } }));
    for (const j of jobs) process.stdout.write(said[j]); process.exit();
  }
  { const size = SIZES[one.split(":")[0]], name = one.split(":")[1];
    const runs = Array.from({ length:N }, (_, i) => raise(name, i + 1, size)), eyes = runs.flatMap(r => r.s.eyes), pages = {}, ways = {}, forms = new Set(); let books = 0;
    for (const e of eyes) if (e.adult){ books++; const w = bodyFor(e); ways[w] = (ways[w] || 0) + 1; for (const p of e.pages) pages[p.kind] = (pages[p.kind] || 0) + 1; forms.add(w + "+" + e.pages.map(p => p.kind + (p.kind === "friend" ? p.who : "")).filter(k => k !== w).sort().join("+")); }
    const pc = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + " " + Math.round(100 * v / Math.max(books, 1)) + "%").join(", "), per = k => (runs.reduce((a, r) => a + (r.n[k] || 0) / dayOf(r.s), 0) / N).toFixed(1);
    console.log(`${size.W}x${size.H} ${name.padEnd(9)} all grown ${runs.filter(r => r.done).length}/${N}, median day ${mid(runs.map(r => r.done ? Math.floor(r.done / BEAT / TURN) + 1 : 99))} (${mid(runs.map(r => r.done || 9999)).toFixed(0)} s); adults ${books}; forms ${forms.size}`);
    console.log(`    a day: eat ${per("eat")} miss ${per("miss")} lost ${per("lost")} bump ${per("bump")} whee ${per("whee")} out ${per("out")} look ${per("look")} | ways ${pc(ways)} | pages ${pc(pages)}`);
  }
}
