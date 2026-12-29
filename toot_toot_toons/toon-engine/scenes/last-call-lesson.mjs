// Last Call at the Blink: teach, then let go. Lash is shy. For the first songs the player can point at things.
// Then the last song starts, and he has to win the dance on what he has learned.
import { random, belief } from '../engine.mjs';
const cap = n => Math.max(0, Math.min(100, n));

// Balanced with `node bots.mjs last-call-lesson`. Check any change there.
export const RULES = {
  charm: 18, near: 3,                      // the right thing at the right moment, and singing when she is already looking
  miss: 6, chill: 1,                       // a rose she does not see, and a draught for no reason
  fumes: 34, cough: 2, clear: 26,          // smoke that is let in, what it costs, and what an open door clears
  relief: 20,                              // how good it feels to see the smoke go
  hide: 12, dark: 12,                       // it feels safe under an umbrella, or in the dark, and wins nobody
  smoky: 84, glance: 97,                   // the chances out of 256 that the next moment is smoke, or a look
  sure: 850,                               // how much trust, help times certainty, lights a badge: two good tries
};
export const LEARNING = { tapSal: 200, tapTire: 0, tapRest: 0, gainAssisted: 68, gainSolo: 80,
  noise: 2031, startSal: 97, startConf: 88, surprise: 8 };

const CUES = ['look', 'away', 'smoke', 'away', 'look', 'smoke', 'look', 'smoke', 'away'];   // the moments in the lesson
export const LESSON = CUES.length, SONG = 11;                                               // and how long the last song is
export const RIGHT = { look: 'offer_rose', away: 'sing', smoke: 'open_door' };

export function makeLastCallLesson(R = RULES, tune = LEARNING) {
  const cue = w => w.cue;
  const actions = {
    offer_rose: { tap: 'rose', context: cue },
    sing:       { tap: 'mic',  context: cue },
    open_door:  { tap: 'door', context: cue },
    hide:       { tap: 'umbrella' },
    dim_lamp:   { tap: 'lamp' },
  };
  const def = {
  id: 'last-call-lesson',
  turns: LESSON + SONG,
  endings: ['dance', 'closing_time'],
  best: 'dance',
  timeout: 'closing_time',
  tune,

  // `feel` is how the evening seems to Lash, which is not quite how it is going.
  world: () => ({ warmth: 0, smoke: 0, cue: CUES[0], last: false, feel: 0 }),
  learners: { lash: { actions, progress: (b, a) => a.feel - b.feel } },
  alone: s => s.world.last,

  // Hidden rules. Lash only knows how it felt.
  act(w, id, a, s) {
    const now = w.cue;
    let warmth = 0, smoke = 0, feel = 0;
    if (a === 'offer_rose') warmth = now === 'look' ? R.charm : -R.miss;
    if (a === 'sing') warmth = now === 'away' ? R.charm : now === 'look' ? R.near : 0;
    if (a === 'open_door') { if (now === 'smoke') { smoke = -R.clear; feel = R.relief; } else warmth = -R.chill; }
    if (a === 'hide') feel = R.hide;
    if (a === 'dim_lamp') feel = R.dark;
    if (now === 'smoke' && a !== 'open_door') { smoke = R.fumes; warmth -= R.cough; }
    w.warmth = cap(w.warmth + warmth);
    w.smoke = cap(w.smoke + smoke);
    w.feel += feel + warmth;
    const next = s.turn + 1, breaks = next === LESSON, luck = random(s) % 256;
    w.cue = next < LESSON ? CUES[next] : luck < R.smoky ? 'smoke' : luck < R.smoky + R.glance ? 'look' : 'away';
    if (breaks) Object.assign(w, { last: true, warmth: 0, smoke: 0, cue: 'away' });   // she is back at her table, with her back to him
    return { cue: now, warmth, smoke, breaks };
  },

  ending(w) {
    if (!w.last) return null;
    return w.warmth >= 100 ? 'dance' : w.smoke >= 100 ? 'closing_time' : null;
  },

  // Whether he has got it: at a moment like this, the right thing is what he trusts most.
  knows(s, cue) {
    const at = { ...s, world: { ...s.world, cue } };
    const trust = a => { const b = belief(def, at, 'lash', a); return Math.max(0, b.eff) * b.conf; };
    const right = trust(RIGHT[cue]);
    return right >= R.sure && Object.keys(actions).every(a => a === RIGHT[cue] || trust(a) < right);
  },
  lessons: 3,
  badges: s => Object.keys(RIGHT).filter(c => def.knows(s, c)).length,

  distractions: ['umbrella', 'lamp'],
  halves: ['rose', 'mic', 'door'],
  // Used only by the bot tests. The first is what a sensible person would do.
  strategies: {
    'the right thing at the moment': s => actions[RIGHT[s.world.cue]].tap,
    'only what he does not know yet': s => (def.knows(s, s.world.cue) ? null : actions[RIGHT[s.world.cue]].tap),
  },
  };
  return def;
}

export default makeLastCallLesson();
