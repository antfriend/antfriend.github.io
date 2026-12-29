// The Eye of the Storm. Captain Iris, Port and Starboard want to get home, and take turns at the wheel.
// Each sees only part of what happens, and says one belief aloud after every turn. The others half listen.
const cap = n => Math.max(0, Math.min(100, n));

// Balanced with `node bots.mjs eye-of-the-storm`. Check any change there.
export const RULES = {
  swell: 10,                               // what the storm does to the ship every turn
  light: 10, lightApart: 6, agreed: 40,    // steering for the lighthouse, by a crew that agrees and one that does not
  reef: 19, reefHome: 4,
  eye: 24, eyeHome: 4,                     // the storm's own eye is calm, and the wrong way
  deep: 8, deepAccord: 11,                 // the eye in the deep leads on, and not everybody will follow
  fray: 1,                                 // tempers wear thin in a storm, every turn
  call: 26, veer: 2,                       // a call brings the crew together; a new heading pulls it apart
  louder: 38,                              // how far a call puts its belief on the others' minds; a tapped call, twice that
};
export const LEARNING = { tapSal: 55, tapTire: 189, tapRest: 26, gainAssisted: 73, gainSolo: 121,
  noise: 9622, startSal: 84, startConf: 97, understoodAt: 2 };

const HEADINGS = ['steer_light', 'steer_eye', 'follow_deep'];

export function makeEyeOfTheStorm(R = RULES, tune = LEARNING) {
  const actions = who => ({
    steer_light: { tap: 'lighthouse', context: w => (w.accord >= R.agreed ? 'together' : 'apart') },
    reef_sails:  { tap: 'sails' },
    steer_eye:   { tap: 'storm' },
    follow_deep: { tap: 'deep' },
    call:        { tap: who },
  });
  return {
  id: 'eye-of-the-storm',
  turns: 24,
  endings: ['lighthouse', 'split_crew', 'shelter'],
  best: 'lighthouse',
  timeout: 'shelter',
  tune,

  world: () => ({ home: 0, damage: 0, accord: 50 }),
  memory: () => ({ heading: null }),

  // The same five things to do, judged by what each of them can see.
  learners: {
    iris:      { actions: actions('iris'),      // the lighthouse, and the faces of the crew
      progress: (b, a) => Math.trunc((a.home - b.home + a.accord - b.accord) / 2) },
    port:      { actions: actions('port'),      // the waves
      progress: (b, a) => b.damage - a.damage },
    starboard: { actions: actions('starboard'), // the stars
      progress: (b, a) => a.home - b.home },
  },

  // Whoever is at the wheel sees what is pointed at. A sailor who is pointed at knows it, wheel or no wheel.
  notices: (s, id, target, wheel) => (s.learners[target] ? id === target : id === wheel),

  // Hidden rules. The crew never read these; each sees only their part of before and after.
  act(w, id, a, s) {
    let home = 0, damage = R.swell, accord = -R.fray;
    const together = w.accord >= R.agreed;
    if (a === 'steer_light') home = together ? R.light : R.lightApart;
    if (a === 'reef_sails') { damage -= R.reef; home = R.reefHome; }
    if (a === 'steer_eye') { damage -= R.eye; home = -R.eyeHome; }
    if (a === 'follow_deep') { home = R.deep; accord -= R.deepAccord; }
    if (a === 'call') accord += R.call;
    const veered = HEADINGS.includes(a) && !!s.memory.heading && s.memory.heading !== a;
    if (HEADINGS.includes(a)) s.memory.heading = a;
    if (veered) accord -= R.veer;
    w.home = cap(w.home + home);
    w.damage = cap(w.damage + damage);
    w.accord = cap(w.accord + accord);
    return { veered };
  },

  // Whoever acted says what they now think of it. A call is louder, and is about whatever they trust most.
  shares(s, id, action, key, assisted) {
    if (action !== 'call') return { key, louder: 0 };
    const trust = b => Math.max(0, b.eff) * b.conf;
    const [best] = Object.entries(s.learners[id].beliefs).filter(([k, b]) => k !== 'call' && trust(b) > 0)
      .sort((x, y) => trust(y[1]) - trust(x[1]));
    return best ? { key: best[0], louder: assisted ? R.louder * 2 : R.louder } : null;
  },

  ending(w, turn) {
    if (w.home >= 100) return 'lighthouse';
    if (w.accord <= 0 && turn > 6) return 'split_crew';
    if (w.damage >= 100) return 'shelter';
    return null;
  },

  // Used only by the bot tests: tapping advice from a player who knows the rules.
  strategies: {
    'agree, then the light': s => (s.world.accord < R.agreed + 5 ? Object.keys(s.learners)[s.turn % 3] : 'lighthouse'),
    'light, and mind the sails': s => (s.world.damage >= 60 ? 'sails' : s.world.accord < R.agreed ? Object.keys(s.learners)[s.turn % 3] : 'lighthouse'),
    'light, sails when battered': s => (s.world.damage >= 65 ? 'sails' : 'lighthouse'),
    'light, storm when battered': s => (s.world.damage >= 65 ? 'storm' : 'lighthouse'),
  },
}; }

export default makeEyeOfTheStorm();
