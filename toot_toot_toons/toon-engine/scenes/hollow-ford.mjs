// The Census of Hollow Ford. Mara Quill wants a finished register before the bell.
// The book says every soul is in it. The town says Tobiah Wren has always lived here. She can hold both.
import { hear, strain } from '../engine.mjs';
const cap = n => Math.max(0, Math.min(100, n));

// Balanced with `node bots.mjs hollow-ford`. Check any change there.
export const RULES = {
  check: 3, checkFresh: 13,          // reading the book: little, unless there are new names to copy in
  knock: 5, knockFull: 5, knockTrust: 2,
  ask: 9, askNames: 3, mill: 7,      // trust earned by asking and by visiting, and the names a neighbour adds
  vouch: 22,                         // trust needed before anybody will witness his line
  write: 8, writeAgain: 5,
  strike: 16, strikeTrust: 13,       // the easy way: the elders are pleased, and nobody else is
  doubtAt: 63, trustAt: 37,          // the margin opens when she holds both, and the town trusts her
  fret: 4,                           // how little doubt bothers her: higher is calmer
};
export const LEARNING = { gainHeard: 157, tipSal: 26, tapSal: 83, tapTire: 199, tapRest: 25,
  gainAssisted: 48, gainSolo: 96, noise: 4318, startSal: 120, startConf: 58 };

const NEIGHBOURS = ['the miller', 'the ford-keeper', 'the baker', 'the bell-ringer'];

export function makeHollowFord(R = RULES, tune = LEARNING) {
  const standing = w => !w.met ? 'not-met' : w.written ? 'written' : w.trust >= R.vouch ? 'vouched' : 'alone';
  const def = {
    id: 'hollow-ford',
    turns: 24,
    endings: ['margin', 'line_213', 'erased'],
    best: 'margin',
    timeout: 'erased',
    tune,

    // `doubt` is read off her claims after every turn, as a percentage: see `strain` in the engine.
    world: () => ({ entries: 0, trust: 0, doubt: 0, fresh: false, met: false, written: false, struck: false }),
    memory: () => ({ asked: 0 }),

    claims: {
      complete: { text: 'Every soul in Hollow Ford is in the register', contradicts: 'tobiah' },
      tobiah: { text: 'Tobiah Wren has always lived here', contradicts: 'complete', points: 'visit_mill' },
    },

    learners: {
      mara: {
        actions: {
          check_register: { tap: 'register', context: w => (w.fresh ? 'new-names' : 'nothing-new') },
          knock_door:     { tap: 'door', context: w => (w.fresh ? 'new-names' : 'nothing-new') },
          ask_townsfolk:  { tap: 'neighbour' },
          visit_mill:     { tap: 'mill', context: w => (w.met ? 'met' : 'not-met') },
          write_him_in:   { tap: 'pen', context: standing },
          strike_him:     { tap: 'eraser', context: w => (!w.met ? 'not-met' : w.struck ? 'struck' : 'met') },
        },
        // She wants names in the book and a quiet mind. She does not notice that trust is worth anything.
        progress: (b, a) => (a.entries - b.entries) - Math.trunc((a.doubt - b.doubt) / R.fret),
      },
    },

    // Hidden rules. Mara never reads these; she sees before and after, and hears what she is told.
    act(w, id, a, s) {
      const said = [], says = (claim, by) => { hear(def, s, id, claim, by); said.push({ claim, by }); };
      let entries = 0, trust = 0, idle = false;
      if (a === 'check_register') { entries = w.fresh ? R.checkFresh : R.check; w.fresh = false; says('complete', 'the register'); }
      if (a === 'knock_door') {
        entries = w.fresh ? R.knockFull : R.knock; trust = R.knockTrust; w.fresh = true;
        if (!w.met) says('complete', 'her own count');
      }
      if (a === 'ask_townsfolk') { entries = R.askNames; trust = R.ask; says('tobiah', NEIGHBOURS[s.memory.asked++ % NEIGHBOURS.length]); }
      if (a === 'visit_mill') { trust = w.met ? 2 : R.mill; w.met = true; says('tobiah', 'Tobiah Wren'); }
      if (a === 'write_him_in') {
        if (!w.met || (!w.written && w.trust < R.vouch)) idle = true;
        else {                                       // by morning the number has walked off, and the ink is wet
          entries = w.written ? R.writeAgain : R.write;
          w.written = true; w.struck = false; says('tobiah', 'the wet ink');
        }
      }
      if (a === 'strike_him') {
        if (!w.met || w.struck) idle = true;
        else { entries = R.strike; trust = -R.strikeTrust; w.struck = true; w.written = false; says('complete', 'the elders'); }
      }
      w.entries = cap(w.entries + entries);
      w.trust = cap(w.trust + trust);
      w.doubt = Math.trunc((strain(def, s, id) * 100) / 255);
      return { said, idle };
    },

    ending(w, turn) {
      if (w.met && w.doubt >= R.doubtAt && w.trust >= R.trustAt) return 'margin';
      if (w.entries >= 100 || turn >= def.turns) return w.written ? 'line_213' : 'erased';
      return null;
    },

    // Used only by the bot tests: tapping advice from a player who knows the rules.
    strategies: {
      'both sides': s => {
        const c = s.learners.mara.claims, book = c.complete?.conf ?? 0, town = c.tobiah?.conf ?? 0;
        return !s.world.met && town ? 'mill' : book < town ? 'register' : 'neighbour';
      },
      'people, then book': s => (!s.world.met ? 'mill' : s.world.trust < R.trustAt ? 'neighbour' : 'register'),
      'door and neighbour': s => (!s.world.met && s.turn > 6 ? 'mill' : s.turn % 2 ? 'door' : 'neighbour'),
      'hear, then write': s => (!s.world.met ? 'mill' : s.world.trust < R.vouch ? 'neighbour' : s.world.written ? 'register' : 'pen'),
    },
  };
  return def;
}

export default makeHollowFord();
