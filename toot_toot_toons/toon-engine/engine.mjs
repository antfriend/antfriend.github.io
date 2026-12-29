// toon-engine: runs any scene definition. No dependencies, no DOM.
// Scene state is plain data (JSON-safe). Scene definitions hold the functions.

export const TUNE = {
  startSal: 96, startConf: 64, tapSal: 96,
  gainSolo: 72, gainAssisted: 28, surprise: 6,
  settled: 150, understoodAt: 3, noise: 2048,
  gainHeard: 90, tipSal: 48,
  tapTire: 0, tapRest: 0,   // heed lost per tap, and regained per turn. 0: taps never tire anyone
};

export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n | 0));
export const eps = (sal, conf) => Math.trunc((sal * (255 - conf)) / 255);
// Scene state is plain data, so this does what structuredClone does, many times faster.
const copy = v => {
  if (v === null || typeof v !== 'object') return v;
  if (Array.isArray(v)) return v.map(copy);
  const out = {};
  for (const k in v) out[k] = copy(v[k]);
  return out;
};
const tuneOf = def => ({ ...TUNE, ...def.tune });
const keyOf = (action, ctx) => (ctx ? `${action}|${ctx}` : action);

// mulberry32. The state lives in the scene, so scenes can be copied and saved.
export function random(s) {
  const a = (s.rng = (s.rng + 0x6d2b79f5) >>> 0);
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return (t ^ (t >>> 14)) >>> 0;
}

// `carry` is the `learners` object from an earlier outcome(), or null.
export function createScene(def, seed = 1, carry = null) {
  const T = tuneOf(def), learners = {};
  for (const [id, L] of Object.entries(def.learners)) {
    const attention = {};
    for (const a of Object.keys(L.actions)) attention[a] = { sal: T.startSal, assisted: false };
    learners[id] = { heed: 255, attention, beliefs: copy(carry?.[id]?.beliefs ?? {}), claims: copy(carry?.[id]?.claims ?? {}) };
  }
  return {
    scene: def.id, rng: seed >>> 0, turn: 0, ending: null,
    world: def.world(), memory: def.memory?.() ?? {}, learners, percepts: [],
  };
}

// Whose turn it is. Learners take turns in the order they are defined.
export function actor(def, s) {
  const ids = Object.keys(def.learners);
  return ids[s.turn % ids.length];
}

// Read a belief without creating it.
export function belief(def, s, id, action) {
  const ctx = def.learners[id].actions[action].context?.(s.world) ?? '';
  const key = keyOf(action, ctx);
  const found = s.learners[id].beliefs[key];
  return { key, context: ctx, ...(found ?? { eff: 0, conf: tuneOf(def).startConf, rev: 0 }) };
}

// The player's only verb. Changes attention (`sal`, `assisted` and `heed`) and nothing else.
// A learner tapped too often heeds each tap less, until it has been left alone for a while.
// In a crew, a scene's `notices` rule can say who sees a tap: by default, everyone who has a use for it.
// A scene's `alone` rule can end the player's part: from then on nobody notices a tap.
// Returns true if the target exists, so the stage can show "I noticed that".
export function tap(def, s, target) {
  const T = tuneOf(def);
  let hit = false;
  if (s.ending || def.alone?.(s)) return hit;
  for (const [id, L] of Object.entries(def.learners)) {
    if (def.notices && !def.notices(s, id, target, actor(def, s))) continue;
    const me = s.learners[id], worth = Math.trunc((T.tapSal * me.heed) / 255);
    let mine = false;
    for (const [a, A] of Object.entries(L.actions)) {
      if (A.tap !== target) continue;
      const at = me.attention[a];
      at.sal = clamp(at.sal + worth, 0, 255);
      at.assisted = true;
      mine = hit = true;
    }
    if (mine) me.heed = clamp(me.heed - T.tapTire, 0, 255);
  }
  return hit;
}

// Testimony: `by` tells a learner a claim, one of `def.claims`. A new voice counts in full, the same
// voice again for a quarter. Hearing a claim never lowers the one it contradicts: both can be held.
// A claim may name an action it `points` to, which is then on the learner's mind.
export function hear(def, s, id, claim, by) {
  const T = tuneOf(def), L = s.learners[id];
  const c = (L.claims[claim] ??= { conf: 0, rev: 0, by: [] }), known = c.by.includes(by);
  c.conf = clamp(c.conf + Math.trunc(((255 - c.conf) * T.gainHeard) / (known ? 1024 : 256)), 0, 255);
  if (!known) { c.by.push(by); c.rev++; }
  const at = L.attention[def.claims[claim].points];
  if (at && !known) at.sal = clamp(at.sal + T.tipSal, 0, 255);
}

// How hard a learner's claims pull against each other, 0-255: the weaker side of the worst contradiction.
export function strain(def, s, id) {
  const held = s.learners[id].claims;
  return Math.max(0, ...Object.entries(def.claims ?? {}).map(([k, c]) =>
    Math.min(held[k]?.conf ?? 0, held[c.contradicts]?.conf ?? 0)));
}

// One learner says a belief aloud, and each of the others moves a quarter of the way toward it, right or wrong.
// `louder` also puts the action on their minds: attention only, as a tap does.
export function share(def, s, id, key, louder = 0) {
  const T = tuneOf(def), said = s.learners[id].beliefs[key], action = key.split('|')[0];
  if (!said) return;
  for (const [other, L] of Object.entries(s.learners)) {
    if (other === id || !L.attention[action]) continue;
    const b = L.beliefs[key] ?? { eff: 0, conf: T.startConf, rev: 0 };
    const eff = b.eff + Math.trunc((said.eff - b.eff) / 4);
    L.beliefs[key] = { eff, conf: clamp(b.conf + Math.trunc((said.conf - b.conf) / 4), 0, 255), rev: b.rev + (eff !== b.eff) };
    L.attention[action].sal = clamp(L.attention[action].sal + louder, 0, 255);
  }
}

export function choose(def, s, id) {
  const T = tuneOf(def);
  const urgency = Math.trunc((s.turn * 256) / def.turns);
  let best = null, bestScore = -1;
  for (const a of Object.keys(def.learners[id].actions)) {
    const b = belief(def, s, id, a);
    const curiosity = eps(s.learners[id].attention[a].sal, b.conf);
    const value = Math.trunc((Math.max(0, b.eff) * 8 * b.conf) / 255);
    const score = curiosity * (256 - urgency) + value * (128 + urgency)
                + (random(s) % T.noise);
    if (score > bestScore) { best = a; bestScore = score; }
  }
  return best;
}

function learn(T, L, action, b, delta) {
  const at = L.attention[action];
  const next = { eff: b.eff, conf: b.conf, rev: b.rev };
  const gain = at.assisted ? T.gainAssisted : T.gainSolo;
  if (Math.abs(delta - b.eff) <= T.surprise) next.conf += Math.trunc(((255 - b.conf) * gain) / 256);
  else next.conf -= Math.trunc(b.conf / 8);
  next.conf = clamp(next.conf, 0, 255);
  next.eff = b.eff + Math.trunc((delta - b.eff) / 2);
  if (next.eff !== b.eff) next.rev++;              // rev: substantive change only
  L.beliefs[b.key] = next;
  at.sal = clamp(at.sal - Math.trunc(at.sal / 3), 0, 255);
  at.assisted = false;
}

// A belief that settles can become part of the world, true or not, if the scene has a `becomes` rule.
// It happens once for each belief, after the learner has seen what its own action did.
function realize(def, s, id, action, b) {
  const L = s.learners[id], now = L.beliefs[b.key], real = (L.real ??= []);
  if (now.conf < tuneOf(def).settled || real.includes(b.key)) return null;
  real.push(b.key);
  return def.becomes(s.world, id, action, now, s) ?? null;
}

// One beat. Returns the percept for the renderer to animate, or null when over.
export function step(def, s) {
  if (s.ending) return null;
  const id = actor(def, s), action = choose(def, s, id);
  const b = belief(def, s, id, action);            // context as seen before acting
  const assisted = s.learners[id].attention[action].assisted;
  const before = copy(s.world);
  const note = def.act(s.world, id, action, s) ?? {};
  const after = copy(s.world);
  const delta = def.learners[id].progress(before, after);
  const T = tuneOf(def);
  learn(T, s.learners[id], action, b, delta);
  const became = def.becomes ? realize(def, s, id, action, b) : null;
  // A crew's `shares` rule says which belief is spoken, and how loudly: { key, louder } or null.
  const said = def.shares?.(s, id, action, b.key, assisted) ?? null;
  if (said) share(def, s, id, said.key, said.louder);
  for (const L of Object.values(s.learners)) L.heed = clamp(L.heed + T.tapRest, 0, 255);
  s.turn++;
  s.ending = def.ending(s.world, s.turn) ?? (s.turn >= def.turns ? def.timeout : null);
  const percept = { turn: s.turn, learner: id, action, context: b.context,
                    before, after, delta, assisted, ...note, ...(became && { became }), ...(said && { said }) };
  s.percepts.push(percept);
  return percept;
}

// What the next scene or the branch logic reads.
export function outcome(def, s) {
  const T = tuneOf(def), settled = {};
  for (const [id, L] of Object.entries(s.learners)) {
    settled[id] = Object.values(L.beliefs).filter(b => b.conf >= T.settled).length;
  }
  return { ending: s.ending, turns: s.turn, settled,
           understood: Object.values(settled).every(n => n >= T.understoodAt),
           learners: copy(s.learners) };
}

// Plays hidden copies to the end, assuming no more taps. Never touches `s`.
export function forecast(def, s, runs = 200) {
  const odds = Object.fromEntries(def.endings.map(e => [e, 0]));
  if (s.ending) {
    odds[s.ending] = 100;
    return { odds, likely: s.ending, turnsLeft: 0, progress: 100 };
  }
  const { percepts, ...rest } = s;
  let left = 0;
  for (let i = 0; i < runs; i++) {
    const c = { ...copy(rest), percepts: [],
                rng: (Math.imul(i + 1, 0x9e3779b1) ^ s.turn) >>> 0 };
    while (!c.ending) step(def, c);
    odds[c.ending]++;
    left += c.turn - s.turn;
  }
  for (const k of def.endings) odds[k] = Math.round((odds[k] * 100) / runs);
  const likely = def.endings.reduce((a, b) => (odds[b] > odds[a] ? b : a));
  return { odds, likely, turnsLeft: Math.round(left / runs),
           progress: Math.round((s.turn * 100) / (s.turn + left / runs)) };
}

// Belief records only; add mmpdb and cursor blocks for a complete store.
// Each learner gets its own lane: 80, 81, 82... Up to eight fit below 88. What it has been told is in
// lane 60, 61, 62..., where two claims that cannot both be true are joined by `contradicts` edges.
export function toTTDB(def, s, now) {
  const T = tuneOf(def), out = [];
  Object.entries(s.learners).forEach(([id, L], lane) => {
    Object.entries(L.beliefs).forEach(([key, b], i) => {
      const [action, ctx] = key.split('|');
      const obj = Object.keys(def.learners[id].actions).indexOf(action) + 1;
      out.push(`@LAT${80 + lane}LON${i + 1} | created:${now} | updated:${now} | relates:depends_on@LAT10LON${obj}
[ew]
conf:${b.conf}
rev:${b.rev}
sal:${L.attention[action]?.sal ?? T.startSal}
touched:${now}
[/ew]
**${id} expects: ${action}${ctx ? ` when ${ctx}` : ''}**
src: scene:${def.id}
eff:${b.eff}${L.real?.includes(key) ? '\nterrain:true' : ''}`);
    });
    const ids = Object.keys(def.claims ?? {});
    for (const [k, c] of Object.entries(L.claims)) {
      const against = def.claims[k].contradicts;
      const edge = L.claims[against] ? `contradicts@LAT${60 + lane}LON${ids.indexOf(against) + 1}` : '';
      out.push(`@LAT${60 + lane}LON${ids.indexOf(k) + 1} | created:${now} | updated:${now} | relates:${edge}
[ew]
conf:${c.conf}
rev:${c.rev}
sal:${T.startSal}
touched:${now}
[/ew]
**${id} was told: ${def.claims[k].text}**
src: scene:${def.id}
by: ${c.by.join(', ')}`);
    }
  });
  return out.join('\n\n---\n\n');
}
