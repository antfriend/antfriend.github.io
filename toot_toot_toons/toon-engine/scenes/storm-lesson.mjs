// The Eye of the Storm: teach, then let go. For the first half the player can point at things. Then the storm
// comes, nobody can hear, and the crew has to get home on what it has learned.
import { random, belief } from '../engine.mjs';
const cap = n => Math.max(0, Math.min(100, n));

// Balanced with `node bots.mjs storm-lesson`. Check any change there.
export const RULES = {
  light: 18, lightHigh: 5,                 // steering for the lighthouse, in low waves and across a high one
  sails: 6,                                // under short sail the ship still creeps along
  wave: 12, broadside: 6, reefed: 5,       // a high wave: what it does, how much worse with full sail, and how little with less
  cosy: 13,                                 // the lantern is warm, and gets nobody anywhere
  charm: 8, astray: 7,                     // the eye in the deep is lovely to follow, and leads away from home
  rough: 148,                              // the chance out of 256 that the next wave in the storm is a high one
  sure: 833,                               // how much trust, help times certainty, lights a badge
};
// A teacher who points is followed, so nobody tires of it: the stage takes one tap a turn.
export const LEARNING = { tapSal: 138, tapTire: 0, tapRest: 0, gainAssisted: 46, gainSolo: 101,
  noise: 3241, startSal: 93, startConf: 87, surprise: 11 };

export const LESSON = 12;                  // turns before the player has to let go
const SWELL = 'LHLHHLHLHLLH';              // the waves in the lesson: each sailor meets two of each, in no obvious rhythm
// What there is to teach, by the wave in front of the ship.
export const RIGHT = { low: 'steer_light', high: 'reef_sails' };

export function makeStormLesson(R = RULES, tune = LEARNING) {
  const wave = w => w.wave;
  const actions = {
    steer_light: { tap: 'lighthouse', context: wave },
    reef_sails:  { tap: 'sails',      context: wave },
    sit_close:   { tap: 'lantern' },
    follow_deep: { tap: 'deep' },
  };
  const sailor = { actions, progress: (b, a) => a.feel - b.feel };
  const def = {
  id: 'storm-lesson',
  turns: LESSON * 2,
  endings: ['home', 'adrift'],
  best: 'home',
  timeout: 'adrift',
  tune,

  // `feel` is how the voyage seems to the crew, which is not quite how it is going.
  world: () => ({ home: 0, damage: 0, wave: 'low', storm: false, feel: 0 }),
  learners: { iris: sailor, port: sailor, starboard: sailor },

  notices: (s, id, target, wheel) => id === wheel,
  alone: s => s.world.storm,

  // Hidden rules. The crew only knows how it felt.
  act(w, id, a, s) {
    const high = w.wave === 'high';
    let home = 0, damage = high ? R.wave : 0, feel = 0;
    if (a === 'steer_light') { home = high ? R.lightHigh : R.light; if (high) damage += R.broadside; }
    if (a === 'reef_sails') { home = R.sails; if (high) damage = R.reefed; }
    if (a === 'sit_close') feel = R.cosy;
    if (a === 'follow_deep') { home = -R.astray; feel = R.charm + R.astray; }
    w.home = cap(w.home + home);
    w.damage = cap(w.damage + damage);
    w.feel += feel + home - damage + (high ? R.wave : 0);      // against what a wave like that threatened to do
    // In the lesson there are as many of one as of the other. In the storm they come as they like.
    const next = s.turn + 1, breaks = next === LESSON;
    w.wave = (next < LESSON ? SWELL[next] === 'H' : random(s) % 256 < R.rough) ? 'high' : 'low';
    if (breaks) Object.assign(w, { storm: true, home: 0, damage: 0 });       // blown far out, in a ship made good
    return { high, home, damage, breaks };
  },

  // Whoever acted says what they now think of it, and the others half listen.
  shares: (s, id, action, key) => ({ key, louder: 0 }),

  ending(w) {
    if (!w.storm) return null;
    return w.home >= 100 ? 'home' : w.damage >= 100 ? 'adrift' : null;
  },

  // Whether a sailor has got it: in a wave like this, the right thing is what they trust most, and they have tried or heard of it.
  knows(s, id, wave) {
    const at = { ...s, world: { ...s.world, wave } };
    const trust = a => { const b = belief(def, at, id, a); return Math.max(0, b.eff) * b.conf; };
    const right = trust(RIGHT[wave]);
    return right >= R.sure && Object.keys(actions).every(a => a === RIGHT[wave] || trust(a) < right);
  },
  lessons: 6,
  badges: s => Object.keys(def.learners).flatMap(id => ['low', 'high'].filter(w => def.knows(s, id, w))).length,

  distractions: ['lantern', 'deep'],
  halves: ['lighthouse', 'sails'],
  // Used only by the bot tests. The first is what a sensible person would do.
  strategies: {
    'light when low, sails when high': s => (s.world.wave === 'high' ? 'sails' : 'lighthouse'),
    'only what they do not know yet': s => {
      const id = Object.keys(def.learners)[s.turn % 3];
      return def.knows(s, id, s.world.wave) ? null : s.world.wave === 'high' ? 'sails' : 'lighthouse';
    },
  },
  };
  return def;
}

export default makeStormLesson();
