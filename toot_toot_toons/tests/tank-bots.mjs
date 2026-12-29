// Players that are not people, for the Eyequarium: they show whether the tank can be raised, whether care makes
// a difference, and whether the lives come out different. They say nothing about whether it is fun, or clear.
//
//   node tests/tank-bots.mjs [how many tanks each]
import { newTank, advance, feed, poke, dayOf, sunUp, beatOf, turnTo, lookAngle, awake, bodyFor, who, WAYS, STEP, TURN, BEAT } from "../aquarium/sim.mjs"; import { fileURLToPath } from "node:url"; import { execFile } from "node:child_process";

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
};
export function raise(name, seed, { W, H, days = 12 } = {}){
  const s = newTank({ seed, W, H }), bot = BOTS[name](rng(seed * 7919 + 13)), n = {}, grown = {}; let done = 0;
  while (dayOf(s) <= days && !done){ bot(s); for (const e of advance(s, .1)){ n[e.type] = (n[e.type] || 0) + 1; if (e.type === "emerge") grown[e.id] = dayOf(s); if (e.type === "all") done = s.t; } }
  return { s, n, grown, done };
}
if (process.argv[1] === fileURLToPath(import.meta.url)){
  const N = Number(process.argv[2]) || 60, SIZES = [{ W:1041, H:595 }, { W:498, H:803 }], one = process.argv[3], jobs = SIZES.flatMap((_, i) => Object.keys(BOTS).map(b => i + ":" + b));
  if (!one){              // each kind of player in a process of its own, four at a time
    const said = {}, todo = [...jobs]; await Promise.all(Array.from({ length:4 }, async () => { while (todo.length){ const j = todo.shift(); said[j] = await new Promise(y => execFile(process.execPath, [process.argv[1], String(N), j], (e, out, err) => y(out + err))); } }));
    for (const j of jobs) process.stdout.write(said[j]); process.exit();
  }
  const mid = a => [...a].sort((x, y) => x - y)[a.length >> 1];
  { const size = SIZES[one.split(":")[0]], name = one.split(":")[1];
    const runs = Array.from({ length:N }, (_, i) => raise(name, i + 1, size)), eyes = runs.flatMap(r => r.s.eyes), pages = {}, ways = {}, forms = new Set(); let books = 0;
    for (const e of eyes) if (e.adult){ books++; const w = bodyFor(e); ways[w] = (ways[w] || 0) + 1; for (const p of e.pages) pages[p.kind] = (pages[p.kind] || 0) + 1; forms.add(w + "+" + e.pages.map(p => p.kind + (p.kind === "friend" ? p.who : "")).filter(k => k !== w).sort().join("+")); }
    const pc = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + " " + Math.round(100 * v / Math.max(books, 1)) + "%").join(", "), per = k => (runs.reduce((a, r) => a + (r.n[k] || 0) / dayOf(r.s), 0) / N).toFixed(1);
    console.log(`${size.W}x${size.H} ${name.padEnd(9)} all grown ${runs.filter(r => r.done).length}/${N}, median day ${mid(runs.map(r => r.done ? Math.floor(r.done / BEAT / TURN) + 1 : 99))} (${mid(runs.map(r => r.done || 9999)).toFixed(0)} s); adults ${books}; forms ${forms.size}`);
    console.log(`    a day: eat ${per("eat")} miss ${per("miss")} lost ${per("lost")} bump ${per("bump")} whee ${per("whee")} out ${per("out")} look ${per("look")} | ways ${pc(ways)} | pages ${pc(pages)}`);
  }
}
