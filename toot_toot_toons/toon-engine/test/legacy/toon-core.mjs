// toon-core.mjs: deterministic, integer-only, no dependencies, no DOM.
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n | 0));
export const eps = (sal, conf) => Math.trunc((sal * (255 - conf)) / 255);

export const ACTIONS = {
  sing:          { target: 'velvet',   lon: 1 },
  offer_rose:    { target: 'rose',     lon: 2 },
  turn_lamp:     { target: 'lamp',     lon: 3 },
  open_door:     { target: 'door',     lon: 4 },
  open_umbrella: { target: 'umbrella', lon: 5 },
  greet_smoke:   { target: 'smoke',    lon: 6 },
};
export const TUNE = {
  turns: 24, startSal: 96, startConf: 64, tapSal: 96,
  gainSolo: 72, gainAssisted: 28, surprise: 6, settled: 150,
};

function rng(seed) {                      // mulberry32, integer output
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (t ^ (t >>> 14)) >>> 0;
  };
}

// `carry` is the beliefs object from an earlier scene, or null.
export function createScene(seed = 1, carry = null) {
  const beliefs = {};
  for (const a of Object.keys(ACTIONS)) {
    const old = carry?.[a];
    beliefs[a] = {
      eff: old?.eff ?? 0, conf: old?.conf ?? TUNE.startConf,
      sal: TUNE.startSal, rev: old?.rev ?? 0, assisted: false,
    };
  }
  return {
    rand: rng(seed), turn: 0, ending: null, beliefs, percepts: [], habits: {},
    world: { warmth: 0, grip: 0, kinship: 0, lampLow: false, doorOpen: false },
  };
}

// The player's only verb. It changes salience and nothing else.
export function tap(s, target) {
  for (const [a, def] of Object.entries(ACTIONS)) {
    if (def.target !== target) continue;
    const b = s.beliefs[a];
    b.sal = clamp(b.sal + TUNE.tapSal, 0, 255);
    b.assisted = true;
  }
}

export function choose(s) {
  const urgency = Math.trunc((s.turn * 256) / TUNE.turns);  // 0..255
  let best = null, bestScore = -1;
  for (const [a, b] of Object.entries(s.beliefs)) {
    const curiosity = eps(b.sal, b.conf);
    const value = Math.trunc((Math.max(0, b.eff) * 8 * b.conf) / 255);
    const score = curiosity * (256 - urgency) + value * (128 + urgency)
                + (s.rand() % 2048);
    if (score > bestScore) { best = a; bestScore = score; }
  }
  return best;
}

// Scene rules. Characters never read these; they only see before/after.
function act(s, a) {
  const w = s.world;
  let warmth = 0, grip = 4, kinship = 0;
  if (a === 'sing') warmth = 7;
  if (a === 'offer_rose') warmth = w.lampLow ? 16 : 3;
  if (a === 'turn_lamp') { w.lampLow = !w.lampLow; warmth = w.lampLow ? 4 : 0; }
  if (a === 'open_door') { w.doorOpen = !w.doorOpen; if (w.doorOpen) grip = -10; }
  if (a === 'open_umbrella') warmth = w.doorOpen ? 14 : 0;
  if (a === 'greet_smoke') { kinship = 12; grip = 0; }

  // The smoke learns too: it guesses Lash's most frequent action so far.
  const guess = Object.entries(s.habits).sort((x, y) => y[1] - x[1])[0];
  const blocked = a !== 'greet_smoke' && guess && guess[1] >= 2 && guess[0] === a;
  if (blocked) { warmth = Math.trunc(warmth / 2); grip += 5; }
  s.habits[a] = (s.habits[a] ?? 0) + 1;

  w.warmth = clamp(w.warmth + warmth, 0, 100);
  w.grip = clamp(w.grip + grip, 0, 100);
  w.kinship = clamp(w.kinship + kinship, 0, 100);
  return !!blocked;
}

function learn(b, delta) {
  const error = Math.abs(delta - b.eff);
  const gain = b.assisted ? TUNE.gainAssisted : TUNE.gainSolo;
  if (error <= TUNE.surprise) b.conf += Math.trunc(((255 - b.conf) * gain) / 256);
  else b.conf -= Math.trunc(b.conf / 8);
  b.conf = clamp(b.conf, 0, 255);
  const next = b.eff + Math.trunc((delta - b.eff) / 2);
  if (next !== b.eff) { b.eff = next; b.rev++; }   // rev: substantive change only
  b.sal = clamp(b.sal - Math.trunc(b.sal / 3), 0, 255);
  b.assisted = false;
}

export function step(s) {
  if (s.ending) return null;
  const action = choose(s), before = { ...s.world };
  const assisted = s.beliefs[action].assisted;
  const blocked = act(s, action);
  const after = { ...s.world };
  const delta = (after.warmth - before.warmth)
              - Math.trunc((after.grip - before.grip) / 2);
  learn(s.beliefs[action], delta);
  s.turn++;
  if (after.kinship >= 60) s.ending = 'befriend_smoke';
  else if (after.warmth >= 100) s.ending = 'umbrella_dance';
  else if (after.grip >= 100 || s.turn >= TUNE.turns) s.ending = 'smoke_takes_her';
  const percept = { turn: s.turn, action, before, after, delta, assisted, blocked };
  s.percepts.push(percept);
  return percept;                                  // the renderer animates this
}

// What the next scene inherits.
export function outcome(s) {
  const settled = Object.values(s.beliefs).filter(b => b.conf >= TUNE.settled).length;
  return { ending: s.ending, turns: s.turn, settled,
           understood: settled >= 3, beliefs: s.beliefs };
}

export function toTTDB(s, now) {
  return Object.entries(s.beliefs).map(([a, b]) => {
    const lon = ACTIONS[a].lon;
    return `@LAT80LON${lon} | created:${now} | updated:${now} | relates:depends_on@LAT10LON${lon}
[ew]
conf:${b.conf}
rev:${b.rev}
sal:${b.sal}
touched:${now}
[/ew]
**Lash expects: ${a}**
src: scene:last-call
eff:${b.eff}`;
  }).join('\n\n---\n\n');
}

// Play hidden copies to the end, assuming no more taps, and count the endings.
// Copies get their own random streams, so the real scene is never touched or
// spoiled. Same scene state gives the same forecast.
export function forecast(s, runs = 200) {
  const odds = { umbrella_dance: 0, smoke_takes_her: 0, befriend_smoke: 0 };
  if (s.ending) {
    odds[s.ending] = 100;
    return { odds, likely: s.ending, turnsLeft: 0, progress: 100 };
  }
  let left = 0;
  for (let i = 0; i < runs; i++) {
    const c = {
      rand: rng(Math.imul(i + 1, 0x9e3779b1) ^ s.turn), turn: s.turn, ending: null,
      beliefs: structuredClone(s.beliefs), habits: { ...s.habits },
      world: { ...s.world }, percepts: [],
    };
    while (!c.ending) step(c);
    odds[c.ending]++;
    left += c.turn - s.turn;
  }
  for (const k of Object.keys(odds)) odds[k] = Math.round((odds[k] * 100) / runs);
  const likely = Object.keys(odds).reduce((a, b) => (odds[b] > odds[a] ? b : a));
  const turnsLeft = Math.round(left / runs);
  const progress = Math.round((s.turn * 100) / (s.turn + left / runs));
  return { odds, likely, turnsLeft, progress };
}
