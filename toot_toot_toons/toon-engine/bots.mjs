// Usage: node bots.mjs [scene ...] [--runs=2000] [--from=1] [--no-context] [--original]
import fs from 'node:fs';
import { createScene, tap, step, outcome, forecast } from './engine.mjs';

const targets = def => [...new Set(Object.values(def.learners)
  .flatMap(L => Object.values(L.actions).map(A => A.tap)))];

// Paces: one tap every turn, every 2nd, 3rd or 4th turn.
const PACES = [1, 2, 3, 4];

export function players(def) {
  const all = targets(def), out = { 'no taps': { tap: () => [] } };
  const add = (name, f, help = false) => {
    for (const p of PACES) out[`${name} /${p}`] = { help, tap: (s, i) => (s.turn % p ? [] : [f(s, i)]) };
  };
  for (const [name, f] of Object.entries(def.strategies)) add(name, f, true);
  for (const t of all) add(`only ${t}`, () => t);
  add('scattered', (s, i) => all[(s.turn * 7 + i) % all.length]);
  out.everything = { tap: () => all };
  return out;
}

export function run(def, player, runs, from = 1) {
  const r = { ends: Object.fromEntries(def.endings.map(e => [e, 0])), turns: 0, understood: 0, late: 0 };
  for (let i = from; i < from + runs; i++) {
    const s = createScene(def, i);
    while (!s.ending) { for (const t of player.tap(s, i)) tap(def, s, t); step(def, s); }
    const o = outcome(def, s);
    r.ends[o.ending]++; r.turns += o.turns; r.understood += o.understood;
    if (o.turns > def.turns) r.late++;
  }
  for (const e of def.endings) r.ends[e] = (r.ends[e] * 100) / runs;
  r.turns /= runs; r.understood = (r.understood * 100) / runs;
  return r;
}

function forecastHit(def, runs, from) {
  let ok = 0, n = 0;
  for (let i = from; i < from + runs; i++) {
    const s = createScene(def, i);
    while (!s.ending && s.turn < 8) step(def, s);
    if (s.ending) continue;
    const { likely } = forecast(def, s, 60);
    while (!s.ending) step(def, s);
    n++; ok += likely === s.ending;
  }
  return n ? (ok * 100) / n : 0;
}

export function report(def, runs = 2000, from = 1) {
  const who = players(def);
  const rows = Object.fromEntries(Object.entries(who).map(([n, p]) => [n, run(def, p, runs, from)]));
  const none = rows['no taps'], all = Object.values(rows);
  // Best help is measured, not assumed: the strategy and pace that wins most often, and any
  // within 3 points of it. A check on best help takes the worst of them, so a tie is not luck.
  const helpers = Object.keys(who).filter(n => who[n].help);
  const most = Math.max(...helpers.map(n => rows[n].ends[def.best]));
  const bests = helpers.filter(n => rows[n].ends[def.best] >= most - 3);
  const slowest = bests.reduce((a, b) => (rows[b].turns > rows[a].turns ? b : a));
  const dimmest = bests.reduce((a, b) => (rows[b].understood < rows[a].understood ? b : a));
  const top = Math.max(...Object.values(none.ends));
  const reach = Math.min(...def.endings.map(e => Math.max(...all.map(r => r.ends[e]))));
  // Losing on purpose is not a cheat, so the timeout ending does not count.
  const [cheat, cheater] = Object.entries(rows).filter(([n]) => n !== 'no taps')
    .flatMap(([n, r]) => def.endings.filter(e => e !== def.timeout).map(e => [r.ends[e], n]))
    .reduce((a, b) => (b[0] > a[0] ? b : a));
  const shorter = 100 - (rows[slowest].turns * 100) / none.turns;
  const spam = rows.everything.ends[def.best] - none.ends[def.best];
  const hit = forecastHit(def, Math.min(3000, runs * 2), from);
  const checks = [
    ['Always finishes', all.every(r => !r.late), `limit ${def.turns} turns`],
    ['No ending dominates unaided (<= 85%)', top <= 85, `${top.toFixed(1)}%`],
    ['Every ending reachable (>= 5%)', reach >= 5, `${reach.toFixed(1)}%`],
    ['Help helps (>= 10% shorter)', shorter >= 10, `${shorter.toFixed(1)}%, ${slowest}`],
    ['Help is not a cheat code (<= 90%)', cheat <= 90, `${cheat.toFixed(1)}%, ${cheater}`],
    ['Understanding survives help (>= 10%)', rows[dimmest].understood >= 10, `${rows[dimmest].understood.toFixed(1)}%, ${dimmest}`],
    ['Spamming fails (<= +5 points)', spam <= 5, `${spam.toFixed(1)}`],
    ['Forecast honest at turn 8 (>= 75%)', hit >= 75, `${hit.toFixed(1)}%`],
  ];
  return { rows, checks };
}

if (process.argv[1] && import.meta.url === new URL(`file://${fs.realpathSync(process.argv[1])}`).href) {
  const args = process.argv.slice(2);
  const runs = Number(args.find(a => a.startsWith('--runs='))?.slice(7) ?? 2000);
  const from = Number(args.find(a => a.startsWith('--from='))?.slice(7) ?? 1);
  let names = args.filter(a => !a.startsWith('--'));
  if (!names.length) names = fs.readdirSync(new URL('./scenes/', import.meta.url))
    .filter(f => f.endsWith('.mjs')).map(f => f.slice(0, -4));
  let failed = 0;
  for (const name of names) {
    const mod = await import(new URL(`./scenes/${name}.mjs`, import.meta.url));
    let def = mod.default;
    // Last Call only: the untuned numbers, and the same rules without context.
    if (args.includes('--original') && mod.makeLastCall) def = mod.makeLastCall();
    if (args.includes('--no-context') && mod.withoutContext) def = mod.withoutContext(def);
    const { rows, checks } = report(def, runs, from);
    console.log(`\n${def.id}  (${runs} runs per player)\n`);
    console.log(['player'.padEnd(22), ...def.endings.map(e => e.padStart(16)), '   turns', 'understood'].join(' '));
    for (const [n, r] of Object.entries(rows)) console.log([n.padEnd(22),
      ...def.endings.map(e => `${r.ends[e].toFixed(1)}%`.padStart(16)),
      r.turns.toFixed(1).padStart(8), `${r.understood.toFixed(1)}%`.padStart(10)].join(' '));
    console.log();
    for (const [n, ok, v] of checks) { console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}: ${v}`); failed += !ok; }
  }
  process.exitCode = failed ? 1 : 0;
}
