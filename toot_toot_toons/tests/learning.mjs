// Does it do one of them any good to learn from what it does? The trial of TTDB-RFC-0012, §7.
//
//   node tests/learning.mjs               as registered: 200 eyeballs for each way of learning, in two worlds. Three or four minutes
//   node tests/learning.mjs try [n]       the same with others, to try things out. Those never count
//   node tests/learning.mjs laws          what the numbers in learn.mjs mean: §4 there
//   node tests/learning.mjs record        what one of them hoped, saw and came to believe, as records for a TTDB: §6 there
//
// It is the tank of the game, with one eyeball in it that nobody feeds. It is always equally hungry, never grows up, and the
// season is the one the trial asks for. So what it catches is what it finds for itself, and all that learning can change is
// where it looks.
import { execFile } from "node:child_process"; import { createHash } from "node:crypto"; import { readFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
import { newTank, advance, dayOf, inTurn, WAYS, DAY } from "../aquarium/sim.mjs"; import { RULES, SURE, UNSURE, breakEven, fooled } from "../aquarium/learn.mjs";
const HERE = fileURLToPath(import.meta.url), SIZES = [{ W:1041, H:595 }, { W:498, H:803 }], { sqrt, floor } = Math, NEVER = 1e9;

/* ---- the two worlds. In summer the lights float, and up is the right way to look. In winter they sink, and it is down ---- */
const AFTER = { summer:0, winter:6 }, RIGHT = { summer:"up", winter:"down" }, first = i => i % 4 < 2, SPAN = 5;
export const WORLDS = {
  still:{ says:"one season for good, summer for half of them and winter for the others; 12 days, counted from day 3", days:12, from:3, season:(d, i) => first(i) ? "summer" : "winter", since:() => 0 },
  turning:{ says:"summer and winter by turns, five days each; 25 days, counted from day 6", days:25, from:6, season:(d, i) => first(i) === (floor((d - 1) / SPAN) % 2 === 0) ? "summer" : "winter", since:d => (d - 1) % SPAN + 1 },
};

/* ---- the ways of learning. `plan` is asked in the morning, where it is not the tank's own way of making one ---- */
const best = m => { const [a, b] = [...WAYS].sort((x, y) => m[y] - m[x]); return m[a] > m[b] ? a : null; };
export const ARMS = {
  born:{ says:"does not learn", trial:{ rule:"none", patience:NEVER } },
  yoked:{ says:"the tank's, but what came of its looks is what came of another one's", trial:{ rule:"gain" }, yoked:"tank" },
  yesterday:{ says:"looks where it saw most yesterday, and remembers nothing else", trial:{ rule:"none", patience:NEVER }, plan:(e, log) => best(Object.fromEntries(WAYS.map(w => [w, log.filter(q => q.way === w && q.v === 1).length]))) },
  written:{ says:"+2 and -16, K = 3, doubts; its plan is the highest hope, however low that is", trial:{ rule:"steps", patience:3 }, plan:e => best(Object.fromEntries(WAYS.map(w => [w, e.doubt[w] ? -1 : e.hope[w]]))) },
  tank:{ says:"the tank's: steps scaled by gain, K is its own patience (6 to 10), doubts", trial:{ rule:"gain" } },
  three:{ says:"the tank's with K = 3", trial:{ rule:"gain", patience:3 } },
  sure:{ says:"the tank's without doubts: what was given up is planned again next morning", trial:{ rule:"gain" }, sure:true },
  stubborn:{ says:"the tank's without giving up", trial:{ rule:"gain", patience:NEVER } },
  told:{ says:"does not learn, but is told the right way every morning", trial:{ rule:"none", patience:NEVER }, plan:(e, log, season) => RIGHT[season] },
};

/* ---- what is claimed, and what decides it. This was written down before anybody had looked at the 200, and nothing in the tank was
   chosen by looking at them: that was done with the ones that `try` takes ----
   In lights caught a day, each one against itself in the same tank. PASS: every 95 % interval is above nothing. FALSIFIED: some
   mean is not. INCONCLUSIVE: anything else */
export const TRIAL = { from:70001, n:200 }, CLAIMS = [
  { id:"LA-1", says:"where the world holds still learning pays, and it is the pairing of a look with what came of it that pays", more:[["still", "tank", "born"], ["still", "tank", "yoked"]] },
  { id:"LA-2", says:"it still pays where the world turns every five days", more:[["turning", "tank", "born"]] },
  { id:"LA-3", says:"but not without giving up: where the world turns, learning without Rule 4 is worse than not learning", more:[["turning", "born", "stubborn"]] },
  { id:"LA-4", says:"where a right look comes true only one time in four, K = 3 is too few", more:[["still", "tank", "three"]] },
  { id:"LA-5", says:"it is better than to remember yesterday and nothing else", more:[["still", "tank", "yesterday"], ["turning", "tank", "yesterday"]] },
  { id:"LA-6", says:"a hope that has come true once proves nothing: the yoked get that far too. (PASS: at least 80 % of them in both worlds. FALSIFIED: under 50 % in one)", reach:"yoked" },
];

/* One of them, from its first day to its last */
export function run(seed, i, world, arm, hear){
  const W = WORLDS[world], A = ARMS[arm], s = newTank({ seed, ...SIZES[i % 2] }), e = s.eyes[floor(i / 4) % 5], want = d => W.season(d, i), days = new Map(), at = d => days.get(d) || days.set(d, { looks:0, saw:0, right:0, ate:0, plan:0, good:0, planned:0, came:0, starts:0, quit:0, rightPlanned:0 }).get(d);
  const dealt = A.yoked ? run(seed + 5e5, i, world, A.yoked).verdicts : null, verdicts = []; let log = [], met = 0;
  s.eyes = [e]; s.fam = { day:-AFTER[want(1)], years:0 };
  s.trial = { ...A.trial, deal:q => {                            // a look is over: what came of it is counted here, before the yoked one is told something else
    if (q.v < 0) return; const t = at(dayOf(s)), way = RIGHT[want(dayOf(s))]; t.looks++; t.saw += q.v; if (q.way === way) t.right++; if (q.plan){ t.planned++; t.came += q.v; if (q.way === way){ t.rightPlanned++; t.starts += q.v; } } verdicts.push(q.v); if (dealt && dealt.length) q.v = dealt[(verdicts.length - 1) % dealt.length];
  } };
  while (dayOf(s) <= W.days){
    if (inTurn(s) > DAY) s.fam.day = dayOf(s) - AFTER[want(dayOf(s) + 1)];                       // so that tomorrow is what the trial asks for
    e.energy = .5; for (const ev of advance(s, .1)){
      const d = dayOf(s); hear?.(ev, e); if (ev.type === "eat") at(d).ate++; if (ev.type === "learnt") met = d; if (ev.type === "giveup" && ev.way === RIGHT[want(d)]) at(d).quit++; if (ev.type === "fold") log.push(...ev.log);
      if (ev.type === "sunrise" && d > 1){                                                              // its stories are forgotten, so it does not grow up
        e.pages = []; if (A.plan) e.plan = A.plan(e, log, want(d)); if (A.sure){ const h = best(e.hope); if (!e.plan && h && e.hope[h] >= 144) e.plan = h; } log = []; const t = at(d); if (e.plan){ t.plan++; if (e.plan === RIGHT[want(d)]){ t.good++; t.starts++; } }
      }
    }
  }
  if (e.adult) throw new Error("it grew up");
  const all = [...days].filter(([d]) => d >= W.from && d <= W.days), sum = (k, of = all) => of.reduce((a, [, t]) => a + t[k], 0), n = all.length, turn = all.filter(([d]) => W.since(d) && W.since(d) <= 2), way = RIGHT[want(W.days)];
  return { verdicts, met, lights:sum("ate") / n, right:sum("right") / sum("looks"), looks:sum("looks") / n, plan:sum("plan") / n, good:sum("good") / n, soon:turn.length ? sum("right", turn) / sum("looks", turn) : 0, planned:sum("planned"), came:sum("came"), other:sum("looks") - sum("planned"), otherCame:sum("saw") - sum("came"), starts:sum("starts"), quit:sum("quit"), rightPlanned:sum("rightPlanned"), rightCame:sum("starts") - sum("good"), hopeRight:e.hope[way], hopeOther:WAYS.reduce((a, w) => a + (w === way ? 0 : e.hope[w] / 2), 0),
    by:[1, 2, 3, 4, 5].map(k => { const of = all.filter(([d]) => W.since(d) === k); return of.length ? [sum("right", of), sum("looks", of), sum("ate", of) / of.length] : null; }) };
}

/* ---- what is compared: always the same eyeballs in the same tanks, so each is measured against itself ---- */
const T = n => 1.96 + 2.4 / (n - 1) + 2.9 / (n - 1) ** 2;                                                    // Student's t for 95 %, near enough from 8 on
export function against(a, b, k){ const d = a.map((q, i) => q[k] - b[i][k]), n = d.length, m = d.reduce((x, y) => x + y, 0) / n, e = T(n) * sqrt(d.reduce((x, y) => x + (y - m) ** 2, 0) / (n - 1) / n); return { m, lo:m - e, hi:m + e }; }
export const mean = (a, k) => a.reduce((x, q) => x + q[k], 0) / a.length;

async function all(from, n, worlds = Object.keys(WORLDS), arms = Object.keys(ARMS)){
  const part = 20, cost = j => WORLDS[j[0]].days * (ARMS[j[1]].yoked ? 2 : 1), jobs = worlds.flatMap(w => arms.flatMap(a => Array.from({ length:Math.ceil(n / part) }, (_, k) => [w, a, from, k * part, Math.min(n, k * part + part)]))).sort((a, b) => cost(b) - cost(a)), out = {};
  for (const w of worlds){ out[w] = {}; for (const a of arms) out[w][a] = []; }
  await Promise.all(Array.from({ length:12 }, async () => { for (let j; j = jobs.shift();){ const got = JSON.parse(await new Promise((yes, no) => execFile(process.execPath, [HERE, "part", ...j.map(String)], { maxBuffer:1e8 }, (e, o, err) => e ? no(new Error(err || e)) : yes(o)))); got.forEach((q, i) => { out[j[0]][j[1]][j[3] + i] = q; }); } }));
  return out;
}
const pc = v => (100 * v).toFixed(0).padStart(3) + "%", num = v => (v < 0 ? "-" : "+") + Math.abs(v).toFixed(2), sums = (r, k) => r.reduce((x, q) => x + q[k], 0), diff = d => `${num(d.m)} (${num(d.lo)} to ${num(d.hi)})`;
function table(R){
  for (const w in R){
    console.log(`\n${w}: ${WORLDS[w].says}\n  ${"".padEnd(10)} lights   more than "born"           the right  a plan in the  the right  looks that came true:       how sure at the end:   hoped, and\n  ${"".padEnd(10)} a day    (95 %)                      way        morning        plan       planned  not planned     right way  others       it came true`);
    for (const a in R[w]){ const r = R[w][a], met = r.filter(q => q.met).map(q => q.met).sort((x, y) => x - y);
      console.log(`  ${a.padEnd(10)} ${mean(r, "lights").toFixed(2)}     ${(a === "born" || !R[w].born ? "" : diff(against(r, R[w].born, "lights"))).padEnd(24)}    ${pc(mean(r, "right"))}       ${pc(mean(r, "plan"))}           ${pc(mean(r, "good"))}       ${sums(r, "planned") ? pc(sums(r, "came") / sums(r, "planned")) : "   -"}     ${pc(sums(r, "otherCame") / sums(r, "other"))}            ${mean(r, "hopeRight").toFixed(0).padStart(3)}        ${mean(r, "hopeOther").toFixed(0).padStart(3)}          ${met.length ? `${pc(met.length / r.length)}, day ${met[floor(met.length / 2)]}` : "   -"}`); }
    if (w === "turning"){ console.log(`  on days 1 to 5 after a turn: the right way, and lights a day`); for (const a in R[w]){ const by = [0, 1, 2, 3, 4].map(k => R[w][a].map(q => q.by[k])); console.log(`  ${a.padEnd(10)} ${by.map(l => pc(sum2(l, 0) / sum2(l, 1))).join(" ")}     ${by.map(l => (sum2(l, 2) / l.length).toFixed(1)).join("  ")}`); } }
  }
  console.log("\nsome differences in lights a day (95 %)"); for (const w in R) for (const [a, b, why] of [["tank", "yoked", ""], ["tank", "stubborn", "what giving up is worth"], ["tank", "sure", "what doubting is worth"], ["three", "written", "gain against +2/-16, both with K = 3"], ["tank", "written", ""], ["tank", "three", ""], ["tank", "yesterday", ""], ["told", "tank", "what is left to be gained"]]) if (R[w][a] && R[w][b]) console.log(`  ${w.padEnd(8)} ${(a + " - " + b).padEnd(18)} ${diff(against(R[w][a], R[w][b], "lights"))}  ${why}`);
  console.log("\nhow often a plan that was right was given up, for every time that it began afresh, and what (1 - p)^K says"); for (const w in R) for (const [a, K] of [["tank", 8], ["three", 3]]) if (R[w][a]){ const r = R[w][a], p = sums(r, "rightCame") / sums(r, "rightPlanned"); console.log(`  ${w.padEnd(8)} ${a.padEnd(6)} ${pc(sums(r, "quit") / sums(r, "starts"))} of ${sums(r, "starts")}; p = ${p.toFixed(2)}, K = ${K}: ${pc(fooled(p, K))}`); }
}
const sum2 = (l, k) => l.reduce((x, q) => x + q[k], 0);
function verdicts(R){
  console.log("\nthe claims"); for (const c of CLAIMS){ let says, how; if (c.more){ const d = c.more.map(([w, a, b]) => against(R[w][a], R[w][b], "lights")); says = d.every(q => q.lo > 0) ? "PASS" : d.some(q => q.m <= 0) ? "FALSIFIED" : "INCONCLUSIVE"; how = c.more.map(([w, a, b], i) => `${w}, ${a} - ${b}: ${diff(d[i])}`).join("; "); }
    else { const got = Object.keys(R).map(w => R[w][c.reach].filter(q => q.met).length / R[w][c.reach].length); says = got.every(v => v >= .8) ? "PASS" : got.some(v => v < .5) ? "FALSIFIED" : "INCONCLUSIVE"; how = Object.keys(R).map((w, i) => `${w}: ${pc(got[i]).trim()}`).join("; "); }
    console.log(`  ${c.id}  ${says.padEnd(12)}  ${c.says}\n        ${how}`); }
}
// what was tried, so that one can see whether it is still the same: this file, and everything in the tank that has a say in it
const print = () => { const h = createHash("sha256"); for (const f of ["./learning.mjs", "../aquarium/learn.mjs", "../aquarium/sim.mjs", "../aquarium/family.mjs"]) h.update(readFileSync(new URL(f, import.meta.url), "utf8").replace(/\r/g, "")); return h.digest("hex").slice(0, 16); };

/* ---- §4: what the numbers mean ---- */
function laws(){
  const { gain, steps } = RULES, settle = (rule, p) => { let lo = 0, hi = 255; for (let c = 0; c <= 255; c++) if (p * (rule.met(c) - c) >= (1 - p) * (c - rule.vain(c))) lo = c; return lo; }, fall = c => { let n = 0; while (c >= SURE && n < 999){ c = gain.vain(c); n++; } return n; }, up = gain.met(UNSURE) - UNSURE, down = UNSURE - gain.vain(UNSURE);
  console.log(`a hope that is no idea at all (${UNSURE}) goes up by ${up} for a light and down by ${down} for none. So it stays where it is if one look in ${(1 / breakEven(up, down)).toFixed(0)} comes true (${breakEven(up, down).toFixed(2)}). With +2 and -16 that is ${breakEven(2, 16).toFixed(2)}\n`);
  console.log("comes true   hope settles at   in vain, until it is no plan   with +2/-16   given up though right: K = 3   K = 8   K for 1 in 20"); for (const p of [.05, .1, .15, .2, .25, .3, .5, .7, .9]) console.log(`  ${pc(p)}         ${String(settle(gain, p)).padStart(3)}               ${settle(gain, p) >= SURE ? String(fall(settle(gain, p))).padStart(3) : "  -"}                           ${String(settle(steps, p)).padStart(3)}                              ${pc(fooled(p, 3))}    ${pc(fooled(p, 8))}   ${Math.ceil(Math.log(.05) / Math.log(1 - p))}`);
}

/* ---- §6: how one of them got there, as records. The lanes are those that the robots use for the same things: 92 for what came of an
   action, which is only ever added to, and 91 for what is believed, which can be worked out from it ---- */
function records(i){
  const out = [], beliefs = [], ways = { up:0, along:1, down:2 }, count = { up:[0, 0, 0], along:[0, 0, 0], down:[0, 0, 0] }; let goal = null, who = "", night = 0, vain = [];
  run(5001 + i, i, "turning", "tank", (ev, e) => {
    who = e.name; if (ev.type === "learnt") goal = e.act.n; if (ev.type === "giveup") vain.push(ev); if (ev.type !== "fold") return; night++;
    for (const q of ev.log){ count[q.way][q.v > 0 ? 0 : q.v < 0 ? 2 : 1]++; out.push({ ...q, night }); } for (const w of WAYS) beliefs.push({ night, w, conf:e.hope[w], was:ev.was[w], tally:[...count[w]], doubt:e.doubt[w] ? 1 : 0 });
  });
  const met = out.findIndex(q => q.n === goal), way = out[met].way, seen = out.findIndex(q => q.way === way && q.v > 0), planned = beliefs.filter(b => b.w === way && b.night < out[met].night).pop(), quit = out.findIndex((q, k) => k > met && q.quit), streak = vain[out.filter((q, k) => q.quit && k < quit).length].n, after = beliefs.find(b => b.w === out[quit].way && b.night === out[quit].night), id = k => "@LAT92LON" + k, on = w => "@LAT91LON" + ways[w], verdict = v => v > 0 ? "met" : v < 0 ? "unobserved" : "violated";
  const look = (k, more = "") => { const q = out[k]; return `${id(k)} | created:0 | updated:0 | relates:testifies_about${on(q.way)},senses@LAT0LON0\n\n**OUTCOME** day:${floor(q.n / 128) + 1} beat:${q.n % 128} agent:${who} acting:${on(q.way)}\n**EXPECTED** look:${q.way} light:1 conf:${q.hope} from:${q.plan ? "plan" : "no_plan"}\n**OBSERVED** look:${q.way} light:${q.v > 0 ? 1 : 0} verdict:${verdict(q.v)}\n${more}**PROVENANCE** rule:LearningFromAction/Rule1 src:@LAT20LON3`; };
  const hope = b => { const from = out.map((q, k) => [q, k]).filter(([q]) => q.way === b.w && q.night === b.night).map(([, k]) => k); return `${on(b.w)} | created:0 | updated:0 | relates:believes_about@LAT0LON0,reconciles${id(from[0])}\n[ew]\nconf:${b.conf}\nrev:0\nsal:0\ntouched:0\n[/ew]\n\n**HOPE** agent:${who} look:${b.w} shows:light night:${b.night} conf_was:${b.was}\n**TALLY** met:${b.tally[0]} violated:${b.tally[1]} unobserved:${b.tally[2]} baseline_conf:128 rule:gain/128:4 contradiction:${b.doubt}\n**PROVENANCE** rule:LearningFromAction/Rule3 src:@LAT20LON3 recomputed_from:@LAT92 last:${id(from[from.length - 1])} records:${from.length} method:sequential_fold`; };
  console.log([look(seen), hope(planned), look(met, `**MILESTONE** learning_from_action:closed chain:${id(seen)}>${on(way)}>${id(met)}\n`), look(quit, `**ABORTED** streak:${streak} back_to:baseline\n`), hope(after)].join("\n\n---\n\n"));
}

const [mode = "all", ...rest] = process.argv[1] === HERE ? process.argv.slice(2) : ["import"];
if (mode === "part"){ const [w, a, from, lo, hi] = [rest[0], rest[1], +rest[2], +rest[3], +rest[4]], out = []; for (let i = lo; i < hi; i++){ const q = run(from + i, i, w, a); delete q.verdicts; out.push(q); } process.stdout.write(JSON.stringify(out)); }
if (mode === "all" || mode === "try"){
  const t = Date.now(), { from, n } = mode === "all" ? TRIAL : { from:+(process.env.FROM || 5001), n:+rest[0] || 60 }; console.log(`${mode === "all" ? "the trial" : "just trying"}: eyeballs ${from} to ${from + n - 1}, Node ${process.versions.node}, fingerprint ${print()}`);
  const R = await all(from, n); table(R); verdicts(R); console.log(`\n${((Date.now() - t) / 1000).toFixed(0)} s`);
}
if (mode === "laws") laws(); if (mode === "record") records(+(rest[0] ?? 12));          // number 12, because all four rules can be seen in it within six days
if (mode === "print") console.log(print());
