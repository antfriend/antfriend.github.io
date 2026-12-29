// Learning from action: how one of them finds out where to look for its food, from nothing but what came of its own looks.
//
// The four rules are those of @LAT20LON3 in toot-toot-engineering's agent-memory-system_ttdb.md. TTDB-RFC-0012 is about
// them, this file is what it points at, and tests/learning.mjs is how they were tried.
//
//   1  a look carries an expectation: which way, and how sure it is that a light will come. A look without one (at a
//      friend, at you) is a reflex. It happens, and it teaches nothing
//   2  by day it only testifies. What it hoped for and what came goes into its log, and nothing that it believes changes
//   3  asleep it goes through the log, in order, and each hope moves by what came of it. A hope that failed it too often
//      is in doubt, and is not planned with until a light has shown there again
//   4  a plan that has failed too often in a row is given up, and for the rest of the day it just looks around
//
// A hope is a whole number from 0 to 255, like `conf` in TTDB-RFC-0005: how sure it is that looking there shows it a
// light. 128 is no idea at all. Nothing here knows about the tank, or about time.
const WAYS = ["up", "along", "down"], { floor, min, max } = Math;
export const UNSURE = 128, SURE = 144, KEEP = .76;              // sure enough to make a plan of it; and how much of its looking a plan takes up. The rest looks elsewhere, or it would never find out

// How much one look says, which is `prec` in TTDB-RFC-0011: a light is strong evidence, and a look in vain is weak. Most looks
// are in vain even where the food is. To have seen somebody else get one is worth a quarter of having seen it oneself
export const SAW = 128, TOLD = 32, VAIN = 4;
const surer = (c, p) => c + floor((255 - c) * p / 510), doubt = (c, p) => { const K = floor(255 * p / (p + c)); return K >= 160 ? p >> 1 : c - floor(c * K / 255); };      // §3.4 there, to the letter
export const RULES = {
  gain:{ met:(c, told) => surer(c, told ? TOLD : SAW), vain:c => doubt(c, VAIN) },
  steps:{ met:c => min(255, c + 2), vain:c => max(0, c - 16) },         // as @LAT20LON3 has it. It keeps a hope only if that comes true eight times in nine
  none:{ met:c => c, vain:c => c },                                     // and to have something to measure them against: whatever comes, it changes nothing
};
export const RULE = "gain";

/* A look that is over, as it is written down. `v` is the verdict: 1 a light came, 0 in vain, -1 it was cut short, which says nothing.
   (The tank adds `quit` to the one at which a plan was given up, and `of`, who it was, if it only saw somebody else get a light) */
export const testimony = (look, cut) => ({ n:look.n, way:look.way, hope:look.hope, plan:look.plan, v:look.saw ? 1 : cut ? -1 : 0, got:look.got });

/* The night: `hope` is what it was, and what comes back is what it is now. The same log always gives the same hopes, so anybody can check it */
export function fold(hope, log, rule = RULE){ const h = { ...hope }; for (const q of log) if (q.v >= 0) h[q.way] = q.v ? RULES[rule].met(h[q.way], q.of !== undefined) : RULES[rule].vain(h[q.way]); return h; }
export function doubts(doubt, log){ const d = { ...doubt }; for (const q of log) if (q.quit) d[q.way] = 1; else if (q.v > 0) delete d[q.way]; return d; }
/* In the morning: the hope to act on, if there is one that is not in doubt, and is better than the others and than no idea */
export function planOf(hope, doubt = {}){ const h = w => doubt[w] ? 0 : hope[w], [a, b] = [...WAYS].sort((a, b) => h(b) - h(a)); return h(a) >= SURE && h(a) > h(b) ? a : null; }
/* How its looks are shared out: by its plan, or else by how it was born to look around */
export function shares(plan, bias){ if (!plan) return bias; const rest = WAYS.reduce((a, w) => a + (w === plan ? 0 : bias[w]), 0), out = {}; for (const w of WAYS) out[w] = w === plan ? KEEP : (1 - KEEP) * bias[w] / rest; return out; }

/* Rule 3's constants and Rule 4's number follow from how often a right look comes true. (TTDB-RFC-0012, §4)
   breakEven: how often a hope must come true so as not to sink. fooled: how often a plan that is right is given up all the same, once it has begun to fail */
export const breakEven = (up, down) => down / (up + down), fooled = (often, patience) => (1 - often) ** patience;
