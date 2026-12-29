// The Mapmaker of the Unfinished Sea. Isel Varra wants to reach the island past the last longitude.
// What she writes comes true, and so does what she is sure of: a settled belief becomes terrain.
import { random } from '../engine.mjs';
const cap = n => Math.max(0, Math.min(100, n));

// Balanced with `node bots.mjs mapmaker`. Check any change there.
export const RULES = {
  sail: 9, sailCrowded: 4, crowded: 65,   // how far the boat gets, in an open sea and in a crowded one
  edge: 52, sailPast: 1,                  // the last longitude: past it, boats come back facing the way they left
  draw: 15, drawBlur: 5,                  // land for each island named, and how much the sea blurs
  read: 2, readLand: 8,
  fogOn: 21, fogNear: 1, fogBack: 6, fogBlur: 5,   // fog carries her on or turns her round, by chance
  luckCalm: 210, luckBlur: 87,            // the chance out of 256, in a calm sea and in a blurred one
  entry: 12, entryAgain: 2, entryBlur: 22,   // tomorrow's entry: fast, untrue, and still dated tomorrow the next day
  blank: 16, blankLand: 6,                // what leaving the page blank clears away
  current: 3, terrainLand: 12, clash: 23,  // a settled belief: its pull, its shore, and the cost of a contradiction
  calmAt: 25, joy: 2, fret: 2,            // a calm sea; how little she cares for land, and for blur (higher is less)
};
export const LEARNING = { tapSal: 89, tapTire: 138, tapRest: 45, gainAssisted: 62, gainSolo: 93,
  noise: 6796, startSal: 106, startConf: 78 };

const ISLANDS = ['Thornwick', 'Saltmere', 'Gullscar'];
const AGAINST = { draw_coast: 'leave_blank', leave_blank: 'draw_coast', read_atlas: 'follow_entry', follow_entry: 'read_atlas' };

export function makeMapmaker(R = RULES, tune = LEARNING) { return {
  id: 'mapmaker',
  turns: 24,
  endings: ['blank_page', 'vast_world', 'tiny_world'],
  best: 'blank_page',
  timeout: 'tiny_world',
  tune,

  // `terrain` holds what her certainties have made: 1 for a current, -1 for a reef, by action.
  world: () => ({ distance: 100, land: 0, blur: 0, terrain: {} }),
  memory: () => ({ named: 0, last: null }),

  learners: {
    isel: {
      actions: {
        sail:         { tap: 'boat',  context: w => (w.distance <= R.edge ? 'past' : w.land >= R.crowded ? 'crowded' : 'open') },
        draw_coast:   { tap: 'quill' },
        read_atlas:   { tap: 'atlas' },
        enter_fog:    { tap: 'fog',   context: w => (w.distance <= R.edge ? 'past' : 'near') },
        follow_entry: { tap: 'entry' },
        leave_blank:  { tap: 'page',  context: w => (w.blur >= R.calmAt ? 'blurring' : 'steady') },
      },
      // She wants to get there, and she is a mapmaker: new land pleases her. Blur only nags.
      progress: (b, a) => (b.distance - a.distance) + Math.trunc((a.land - b.land) / R.joy)
                        - Math.trunc((a.blur - b.blur) / R.fret),
    },
  },

  // Hidden rules. Isel never reads these; she only sees before and after.
  act(w, id, a, s) {
    const pull = (w.terrain[a] ?? 0) * R.current, note = {};
    const past = w.distance <= R.edge;
    let on = 0, land = 0, blur = 0;
    if (a === 'sail') on = Math.max(0, (past ? R.sailPast : w.land >= R.crowded ? R.sailCrowded : R.sail) + pull);
    if (a === 'draw_coast') { land = R.draw + pull; blur = R.drawBlur; note.island = ISLANDS[s.memory.named++] ?? null; }
    if (a === 'read_atlas') { on = R.read + pull; land = R.readLand; }
    if (a === 'enter_fog') { note.through = random(s) % 256 < (w.blur < R.calmAt ? R.luckCalm : R.luckBlur); on = !note.through ? -R.fogBack : past ? R.fogOn + pull : R.fogNear; blur = R.fogBlur; }
    if (a === 'follow_entry') { note.again = s.memory.last === a; on = (note.again ? R.entryAgain : R.entry) + pull; blur = R.entryBlur; }
    if (a === 'leave_blank') { blur = -R.blank - pull; land = -R.blankLand; }
    s.memory.last = a;
    w.distance = cap(w.distance - on);
    w.land = cap(w.land + land);
    w.blur = cap(w.blur + blur);
    return note;
  },

  // She is sure of it now, so it is real. A second certainty that disagrees with the first blurs the sea.
  becomes(w, id, action, b) {
    const sign = b.eff > 0 ? 1 : -1, had = w.terrain[action], other = w.terrain[AGAINST[action]];
    const clash = had ? had !== sign : other === sign;
    if (!had) { w.terrain[action] = sign; w.land = cap(w.land + R.terrainLand); }
    if (clash) w.blur = cap(w.blur + R.clash);
    return had && !clash ? null : { action, sign, clash };
  },

  ending(w) {
    if (w.distance <= 0) return w.blur < R.calmAt ? 'blank_page' : 'vast_world';
    if (w.land >= 100) return 'tiny_world';
    return null;
  },

  // Used only by the bot tests: tapping advice from a player who knows the rules.
  strategies: {
    'sail, then fog': s => (s.world.blur >= R.calmAt - 6 ? 'page' : s.world.distance <= R.edge ? 'fog' : 'boat'),
    'boat, page, fog': s => (s.turn % 3 === 2 ? 'page' : s.world.distance <= R.edge ? 'fog' : 'boat'),
    'tomorrow, then blank': s => (s.world.blur >= R.calmAt - 6 ? 'page' : 'entry'),
    'fog and page': s => (s.world.blur >= R.calmAt - 6 ? 'page' : 'fog'),
  },
}; }

export default makeMapmaker();
