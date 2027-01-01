// The Ignition Filter: when what one eye sees is enough to set all of them going, and when it is not.
//
// This is TTDB-RFC-0011, as much of it as a creature with several eyes has a use for. Every rule names its section there, and the
// numbers are that text's own reference values. dock.mjs is where they are put to work.
//
//   an eye is a channel. What it sees surprises it more or less (`pe`), and how far it is to be trusted is its precision (`prec`).
//   Nobody has ever found out how good any of these eyes is, so all of them have the 128 that stands for that
//   what it says weighs pe × prec. If that is a lot, all of them hear of it: it ignites. If it is not, it stays with the one eye
//   two eyes weigh as much as both of them only if the second can see what the first cannot. If they fail together, they
//   weigh no more than one, however many they are
//   what has ignited is held in mind for a while. There is room for seven things in there, and they fade
//
// Whole numbers from 0 to 255, and what is divided is cut off, not rounded (§3). `n` is the beat, wherever there is one.
// Nothing here knows about the tank. What is left out, and why, is said in dock.mjs.
const { floor, abs, min, max } = Math;
export const PREC = 128, IGNITES = 96, FADES = 64, UNITY = 64, HEED = 128, MOOD = 32, ROOM = 7;      // prec_default, theta_ign, theta_off, unity gain, a_max, valence_theta_max, workspace_w
export const HALF = 24, CALLED = 12;                                                                // the two half-lives, in beats: of what is held in mind, and of being called. The text has two minutes for the first, but a whole day here is shorter than that

export const surprise = (seen, expected, span = 255) => min(255, floor(abs(seen - expected) * 255 / span));                       // §3.2, the scalar form: how far off the expectation was
export const gain = (prec, conf) => prec + conf ? floor(255 * prec / (prec + conf)) : 128;                                         // §3.3
export const weight = (pe, prec) => floor(pe * prec / 255);                                                                        // §3.5, ε
export const heard = (claimed, trust) => min(claimed, trust);                                                                      // §6.4: nobody counts for more than they are trusted, whatever they say of themselves
/* §6.5, where to look: G, what a look would buy. That is the more, the more there is to see (`sal`), and the less sure one is of it so far (`conf`). The best of all looks is taken, if it is worth one. If not, it rests */
export const buys = (sal, conf, prec) => weight(weight(sal, 255 - conf), prec);
/* §3.6: several of them about one thing, [{ pe, prec }, …]. `apart` is whether they have been shown to see more than one of them does (TTDB-RFC-0009, §5.2) */
export function fuse(list, apart){ const all = list.reduce((a, q) => a + q.prec, 0), prec = apart ? min(255, all) : max(...list.map(q => q.prec)), pe = all ? floor(list.reduce((a, q) => a + q.pe * q.prec, 0) / all) : 0; return { pe, prec, eps:weight(pe, prec) }; }
/* §5.4: to be called makes it notice more, for a while. It does not make it believe more: this goes into nothing but `ignites` */
export const attention = since => since < 0 ? UNITY : UNITY + floor((HEED - UNITY) * 2 ** (-since / CALLED));
/* §5.5: whoever is hungry notices more, too. `mood` is from 0 to 1, and it moves the threshold and nothing else */
export const threshold = mood => IGNITES - floor(MOOD * max(0, min(1, mood)));
export const felt = (eps, a = UNITY) => floor(eps * a / UNITY), ignites = (eps, a, theta = IGNITES) => felt(eps, a) >= theta;                 // §5.1

/* §5.2 and §5.3: what is held in mind, [{ key, strength, last, … }, …]. How much of it is left is worked out when somebody asks, and is never written down */
export const left = (q, n) => floor(q.strength * 2 ** (-max(0, n - q.last) / HALF));
export const holds = (list, n) => list.filter(q => left(q, n) >= FADES).sort((a, b) => left(b, n) - left(a, n) || b.last - a.last);
// something has ignited. If it was there already it is there again. If there is no room, the faintest one makes some, unless that is still stronger. True if it is in
export function admit(list, item, n){
  const had = list.find(q => q.key === item.key); if (had){ Object.assign(had, item, { strength:max(left(had, n), item.eps), last:n, times:had.times + 1 }); return true; }
  if (list.length >= ROOM){ const faint = [...list].sort((a, b) => left(a, n) - left(b, n) || a.last - b.last)[0]; if (left(faint, n) >= item.eps) return false; list.splice(list.indexOf(faint), 1); } list.push({ ...item, strength:item.eps, last:n, times:1 }); return true;
}
