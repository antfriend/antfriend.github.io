// Last Call at the Blink. Lash wants a dance before closing.
const cap = n => Math.max(0, Math.min(100, n));

// The numbers of the first prototype. The port tests depend on them.
export const ORIGINAL = { sing: 7, roseLow: 16, umbrella: 14, grip: 4, door: 10,
  greet: 12, greetAgain: 12, danceAt: 100, friendAt: 60,
  roseBright: 3, lampDown: 4, blockAt: 2, blockGrip: 5 };

export function makeLastCall(R = ORIGINAL, tune = {}) { return {
  id: 'last-call',
  turns: 24,
  endings: ['umbrella_dance', 'smoke_takes_her', 'befriend_smoke'],
  best: 'umbrella_dance',
  timeout: 'smoke_takes_her',
  tune,

  world: () => ({ warmth: 0, grip: 0, kinship: 0, lampLow: false, doorOpen: false }),
  memory: () => ({ habits: {}, last: null }),

  learners: {
    lash: {
      // `context` is the visible fact that splits a belief in two.
      actions: {
        sing:          { tap: 'velvet' },
        offer_rose:    { tap: 'rose',     context: w => (w.lampLow ? 'lamp-low' : 'lamp-bright') },
        turn_lamp:     { tap: 'lamp',     context: w => (w.lampLow ? 'lamp-low' : 'lamp-bright') },
        open_door:     { tap: 'door',     context: w => (w.doorOpen ? 'door-open' : 'door-shut') },
        open_umbrella: { tap: 'umbrella', context: w => (w.doorOpen ? 'door-open' : 'door-shut') },
        greet_smoke:   { tap: 'smoke' },
      },
      progress: (b, a) => (a.warmth - b.warmth) - Math.trunc((a.grip - b.grip) / 2),
    },
  },

  // Hidden rules. Lash never reads these; he only sees before and after.
  act(w, id, a, s) {
    let warmth = 0, grip = R.grip, kinship = 0;
    if (a === 'sing') warmth = R.sing;
    if (a === 'offer_rose') warmth = w.lampLow ? R.roseLow : R.roseBright;
    if (a === 'turn_lamp') { w.lampLow = !w.lampLow; warmth = w.lampLow ? R.lampDown : 0; }
    if (a === 'open_door') { w.doorOpen = !w.doorOpen; if (w.doorOpen) grip = -R.door; }
    if (a === 'open_umbrella') warmth = w.doorOpen ? R.umbrella : 0;
    if (a === 'greet_smoke') { kinship = s.memory.last === a ? R.greetAgain : R.greet; grip = 0; }

    // The smoke guesses Lash's most frequent action so far.
    const { habits } = s.memory;
    const guess = Object.entries(habits).sort((x, y) => y[1] - x[1])[0];
    const blocked = a !== 'greet_smoke' && !!guess && guess[1] >= R.blockAt && guess[0] === a;
    if (blocked) { warmth = Math.trunc(warmth / 2); grip += R.blockGrip; }
    habits[a] = (habits[a] ?? 0) + 1;
    s.memory.last = a;

    w.warmth = cap(w.warmth + warmth);
    w.grip = cap(w.grip + grip);
    w.kinship = cap(w.kinship + kinship);
    return { blocked };
  },

  ending(w) {
    if (w.kinship >= R.friendAt) return 'befriend_smoke';
    if (w.warmth >= R.danceAt) return 'umbrella_dance';
    if (w.grip >= 100) return 'smoke_takes_her';
    return null;
  },

  // Used only by the bot tests: tapping advice from a player who knows the rules.
  strategies: {
    'lamp, rose': s => (s.world.lampLow ? 'rose' : 'lamp'),
    'door, umbrella': s => (s.world.doorOpen ? 'umbrella' : 'door'),
    'rose and umbrella': s => (!s.world.lampLow ? 'lamp' : !s.world.doorOpen ? 'door'
      : s.memory.last === 'offer_rose' ? 'umbrella' : 'rose'),
    'rose, umbrella, song': s => (!s.world.lampLow ? 'lamp' : !s.world.doorOpen ? 'door'
      : ({ offer_rose: 'umbrella', open_umbrella: 'velvet' })[s.memory.last] ?? 'rose'),
  },
}; }

// Balanced with context on. Check any change with `npm run bots`.
export const TUNED = { ...ORIGINAL, sing: 6, grip: 7, door: 11, greet: 13, greetAgain: 8,
  friendAt: 42, roseBright: 2, blockGrip: 7 };
export const TUNED_LEARNING = { tapSal: 76, tapTire: 200, tapRest: 33,
  gainAssisted: 67, gainSolo: 74, noise: 5062, startSal: 93, startConf: 72 };

export default makeLastCall(TUNED, TUNED_LEARNING);

// Same scene with context switched off: identical to the original core.
export function withoutContext(def) {
  const strip = L => ({ ...L, actions: Object.fromEntries(
    Object.entries(L.actions).map(([a, A]) => [a, { tap: A.tap }])) });
  return { ...def, learners: Object.fromEntries(
    Object.entries(def.learners).map(([id, L]) => [id, strip(L)])) };
}
