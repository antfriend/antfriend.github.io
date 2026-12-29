// The Census of Hollow Ford: teach, then let go. Mara trusts the book too much. For the first doors the player can
// point at things. Then comes the last street, and she has to count everybody on it before the sun goes down.
import { random, belief } from '../engine.mjs';

// Balanced with `node bots.mjs hollow-ford-lesson`. Check any change there.
export const RULES = {
  good: 19, slip: 9,                       // somebody counted, and a mistake she notices
  tidy: 10, sure: 9,                       // a clean page feels good, and so does reading the book again; neither counts anybody
  match: 98, missing: 81,                  // the chances out of 256 that the next door is somebody in the book, or somebody who is not
  trust: 850,                              // how much trust, help times certainty, lights a badge: two good tries
  sun: 12,                                 // how many turns of daylight there are on the last street
};
export const LEARNING = { tapSal: 200, tapTire: 0, tapRest: 0, gainAssisted: 68, gainSolo: 119,
  noise: 2048, startSal: 62, startConf: 85, surprise: 9 };

const CUES = ['match', 'missing', 'empty', 'missing', 'match', 'empty', 'match', 'empty', 'missing'];   // the doors in the lesson
export const LESSON = CUES.length, STREET = 8;                       // and how many live on the last street
export const RIGHT = { match: 'tick', missing: 'say_hello', empty: 'ask_neighbour' };

export function makeHollowFordLesson(R = RULES, tune = LEARNING) {
  const cue = w => w.cue;
  const actions = {
    tick:          { tap: 'pen',       context: cue },
    say_hello:     { tap: 'door',      context: cue },
    ask_neighbour: { tap: 'neighbour', context: cue },
    rub_out:       { tap: 'eraser' },
    read_book:     { tap: 'book' },
  };
  const def = {
  id: 'hollow-ford-lesson',
  turns: LESSON + R.sun,
  endings: ['everybody', 'left_out'],
  best: 'everybody',
  timeout: 'left_out',
  tune,

  // `door` is which door she is at, from the first of the lesson. `street` is who is still to be counted on the last one,
  // as [door, cue], the one she is at first. `feel` is how it seems to Mara, not how it is going.
  world: () => ({ counted: 0, door: 0, cue: CUES[0], last: false, street: [], feel: 0 }),
  learners: { mara: { actions, progress: (b, a) => a.feel - b.feel } },
  alone: s => s.world.last,

  // Hidden rules. Mara only knows how it felt.
  act(w, id, a, s) {
    const now = w.cue, right = a === RIGHT[now], next = s.turn + 1, breaks = next === LESSON;
    w.feel += right ? R.good : a === 'rub_out' ? R.tidy : a === 'read_book' ? R.sure : -R.slip;
    if (right) w.counted++;
    // Right or wrong, she moves on. On the last street, whoever was not counted has to be visited again, after the others.
    if (w.last) w.street = right ? w.street.slice(1) : [...w.street.slice(1), w.street[0]];
    if (breaks) {
      const luck = Array.from({ length: STREET - 1 }, () => random(s) % 256);
      const cues = luck.map(n => (n < R.match ? 'match' : n < R.match + R.missing ? 'missing' : 'empty'));
      Object.assign(w, { last: true, counted: 0, street: [...cues, 'missing'].map((c, i) => [LESSON + i, c]) });   // at the end is Tobiah, at the mill
    }
    if (!w.last) Object.assign(w, { door: next, cue: CUES[next] });
    else if (w.street.length) [w.door, w.cue] = w.street[0];
    return { cue: now, right, breaks };
  },

  ending: w => (w.last && w.counted >= STREET ? 'everybody' : null),

  // Whether she has got it: at a door like this, the right thing is what she trusts most.
  knows(s, cue) {
    const at = { ...s, world: { ...s.world, cue } };
    const trust = a => { const b = belief(def, at, 'mara', a); return Math.max(0, b.eff) * b.conf; };
    const right = trust(RIGHT[cue]);
    return right >= R.trust && Object.keys(actions).every(a => a === RIGHT[cue] || trust(a) < right);
  },
  lessons: 3,
  badges: s => Object.keys(RIGHT).filter(c => def.knows(s, c)).length,

  distractions: ['eraser', 'book'],
  halves: ['pen', 'door', 'neighbour'],
  // Used only by the bot tests. The first is what a sensible person would do.
  strategies: {
    'the right thing at the door': s => actions[RIGHT[s.world.cue]].tap,
    'only what she does not know yet': s => (def.knows(s, s.world.cue) ? null : actions[RIGHT[s.world.cue]].tap),
  },
  };
  return def;
}

export default makeHollowFordLesson();
