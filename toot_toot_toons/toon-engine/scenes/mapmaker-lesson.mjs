// The Mapmaker of the Unfinished Sea: teach, then let go. What Isel draws comes true, and she has a lighthouse to reach.
// For the first miles the player can point at things. Then she has to cross on her own before the lamp burns out.
import { random, belief } from '../engine.mjs';

// Balanced with `node bots.mjs mapmaker-lesson`. Check any change there.
export const RULES = {
  good: 19, slip: 9,                       // a mile nearer, and a mistake she notices
  safe: 10, old: 9,                        // an anchor feels safe, and so does the old atlas; neither gets her anywhere
  clear: 98, tired: 81,                    // the chances out of 256 that the next mile is clear, or that she is tired
  trust: 850,                              // how much trust, help times certainty, lights a badge: two good tries
  oil: 11,                                 // how many turns the lamp burns on the crossing
};
export const LEARNING = { tapSal: 200, tapTire: 0, tapRest: 0, gainAssisted: 68, gainSolo: 119,
  noise: 2048, startSal: 62, startConf: 85, surprise: 9 };

const CUES = ['clear', 'tired', 'fog', 'tired', 'clear', 'fog', 'clear', 'fog', 'tired'];   // the miles in the lesson
export const LESSON = CUES.length, MILES = 8;                       // and how many there are on the crossing
export const RIGHT = { clear: 'row', tired: 'draw_island', fog: 'leave_blank' };

export function makeMapmakerLesson(R = RULES, tune = LEARNING) {
  const cue = w => w.cue;
  const actions = {
    row:         { tap: 'oars',  context: cue },
    draw_island: { tap: 'quill', context: cue },
    leave_blank: { tap: 'page',  context: cue },
    drop_anchor: { tap: 'anchor' },
    read_atlas:  { tap: 'atlas' },
  };
  const def = {
  id: 'mapmaker-lesson',
  turns: LESSON + R.oil,
  endings: ['light_on', 'light_out'],
  best: 'light_on',
  timeout: 'light_out',
  tune,

  // `drawn` is how many islands she has made: they stay in the sea. `feel` is how it seems to Isel, not how it is going.
  world: () => ({ miles: 0, drawn: 0, cue: CUES[0], last: false, feel: 0 }),
  learners: { isel: { actions, progress: (b, a) => a.feel - b.feel } },
  alone: s => s.world.last,

  // Hidden rules. Isel only knows how it felt.
  act(w, id, a, s) {
    const now = w.cue, right = a === RIGHT[now], next = s.turn + 1, breaks = next === LESSON, luck = random(s) % 256;
    const drift = w.last && !right && w.miles > 0;                  // on the crossing, a mistake costs a mile
    w.feel += right ? R.good : a === 'drop_anchor' ? R.safe : a === 'read_atlas' ? R.old : -R.slip;
    if (right) w.miles++; else if (drift) w.miles--;
    if (right && a === 'draw_island') w.drawn++;
    if (breaks) Object.assign(w, { last: true, miles: 0 });
    w.cue = !w.last ? CUES[next] : luck < R.clear ? 'clear' : luck < R.clear + R.tired ? 'tired' : 'fog';
    return { cue: now, right, breaks, drift };
  },

  ending: w => (w.last && w.miles >= MILES ? 'light_on' : null),

  // Whether she has got it: at a moment like this, the right thing is what she trusts most.
  knows(s, cue) {
    const at = { ...s, world: { ...s.world, cue } };
    const trust = a => { const b = belief(def, at, 'isel', a); return Math.max(0, b.eff) * b.conf; };
    const right = trust(RIGHT[cue]);
    return right >= R.trust && Object.keys(actions).every(a => a === RIGHT[cue] || trust(a) < right);
  },
  lessons: 3,
  badges: s => Object.keys(RIGHT).filter(c => def.knows(s, c)).length,

  distractions: ['anchor', 'atlas'],
  halves: ['oars', 'quill', 'page'],
  // Used only by the bot tests. The first is what a sensible person would do.
  strategies: {
    'the right thing at sea': s => actions[RIGHT[s.world.cue]].tap,
    'only what she does not know yet': s => (def.knows(s, s.world.cue) ? null : actions[RIGHT[s.world.cue]].tap),
  },
  };
  return def;
}

export default makeMapmakerLesson();
