import test from 'node:test';
import assert from 'node:assert/strict';
import * as old from './legacy/toon-core.mjs';
import { createScene, tap, step, forecast, toTTDB, hear, strain, share, actor } from '../engine.mjs';
import lastCall, { makeLastCall, withoutContext } from '../scenes/last-call.mjs';

import hollowFord from '../scenes/hollow-ford.mjs';
import mapmaker from '../scenes/mapmaker.mjs';
import storm from '../scenes/eye-of-the-storm.mjs';
import lesson, { LESSON } from '../scenes/storm-lesson.mjs';
import song, { LESSON as SONGS, RIGHT as CUES } from '../scenes/last-call-lesson.mjs';
import crossing, { LESSON as LEAGUES, RIGHT as AIMS, RULES as SEA, MILES } from '../scenes/mapmaker-lesson.mjs';
import street, { LESSON as DOORS, RIGHT as DOES, RULES as TOWN, STREET } from '../scenes/hollow-ford-lesson.mjs';

const plain = withoutContext(makeLastCall());
const targets = ['velvet', 'rose', 'lamp', 'door', 'umbrella', 'smoke'];
const taps = {
  none: () => [],
  help: s => (s.turn % 3 ? [] : [s.world.lampLow ? 'rose' : 'lamp']),
  scattered: (s, i) => (s.turn % 3 ? [] : [targets[(s.turn * 7 + i) % 6]]),
};
const finish = (def, seed, f = () => []) => {
  const s = createScene(def, seed);
  while (!s.ending) { for (const t of f(s, seed)) tap(def, s, t); step(def, s); }
  return s;
};

for (const [name, f] of Object.entries(taps)) {
  test(`port matches the original core, seeds 1-2000, taps: ${name}`, () => {
    for (let i = 1; i <= 2000; i++) {
      const a = old.createScene(i), b = createScene(plain, i);
      while (!a.ending) {
        for (const t of f(a, i)) { old.tap(a, t); tap(plain, b, t); }
        const p = old.step(a);
        const { learner, context, ...q } = step(plain, b);
        assert.deepEqual(q, p);
      }
      assert.equal(b.ending, a.ending);
      for (const [k, v] of Object.entries(a.beliefs)) {
        const n = b.learners.lash.beliefs[k] ?? { eff: 0, conf: 64, rev: 0 };
        assert.deepEqual({ ...n, ...b.learners.lash.attention[k] }, v);
      }
    }
  });
}

test('port gives the same forecast as the original core', () => {
  for (let i = 1; i <= 10; i++) {
    const a = old.createScene(i), b = createScene(plain, i);
    while (!a.ending) {
      assert.deepEqual(forecast(plain, b, 50), old.forecast(a, 50));
      old.step(a); step(plain, b);
    }
  }
});

test('same seed and taps replay identically', () => {
  assert.deepEqual(finish(lastCall, 7, taps.help), finish(lastCall, 7, taps.help));
});

test('every ending is reachable, within the turn limit', () => {
  const seen = new Set();
  const smoke = s => (s.turn % 3 ? [] : ['smoke']);
  for (let i = 1; i <= 1000; i++) for (const s of [finish(lastCall, i), finish(lastCall, i, smoke)]) {
    assert.ok(s.turn <= lastCall.turns);
    seen.add(s.ending);
  }
  assert.deepEqual([...seen].sort(), [...lastCall.endings].sort());
});

test('tap changes only attention; unknown targets do nothing', () => {
  const s = createScene(lastCall, 3); step(lastCall, s);
  const before = structuredClone(s);
  assert.equal(tap(lastCall, s, 'chair'), false);
  assert.deepEqual(s, before);
  assert.equal(tap(lastCall, s, 'rose'), true);
  assert.notDeepEqual(s, before);
  s.learners.lash.attention = before.learners.lash.attention;
  s.learners.lash.heed = before.learners.lash.heed;
  assert.deepEqual(s, before);
});

test('constant tapping counts for less, and rest restores it', () => {
  const s = createScene(lastCall, 3), at = s.learners.lash.attention;
  const worth = t => { const a = t === 'rose' ? at.offer_rose : at.turn_lamp, was = a.sal; tap(lastCall, s, t); return a.sal - was; };
  const first = worth('rose'), second = worth('lamp');
  assert.ok(first > 0 && second < first);
  while (!s.ending && s.learners.lash.heed < 255) step(lastCall, s);
  assert.equal(s.learners.lash.heed, 255);
  assert.equal(createScene(plain, 3).learners.lash.heed, 255);
  const p = createScene(plain, 3);
  for (let i = 0; i < 9; i++) tap(plain, p, 'rose');
  assert.equal(p.learners.lash.heed, 255);          // off by default
});

test('ranges hold, and rev changes only with eff', () => {
  for (let i = 1; i <= 300; i++) {
    const s = createScene(lastCall, i);
    while (!s.ending) {
      for (const t of taps.scattered(s, i)) tap(lastCall, s, t);
      const was = structuredClone(s.learners.lash.beliefs);
      step(lastCall, s);
      for (const [k, b] of Object.entries(s.learners.lash.beliefs)) {
        const w = was[k] ?? { eff: 0, rev: 0 };
        assert.ok(b.conf >= 0 && b.conf <= 255);
        assert.equal(b.rev !== w.rev, b.eff !== w.eff);
      }
      for (const a of Object.values(s.learners.lash.attention)) assert.ok(a.sal >= 0 && a.sal <= 255);
    }
  }
});

test('forecast leaves the scene and its future unchanged', () => {
  const a = createScene(lastCall, 11), b = createScene(lastCall, 11);
  while (!a.ending) {
    const before = structuredClone(a);
    forecast(lastCall, a, 20);
    assert.deepEqual(a, before);
    step(lastCall, a); step(lastCall, b);
  }
  assert.deepEqual(a, b);
});

test('a saved scene resumes exactly', () => {
  const a = createScene(lastCall, 5);
  for (let i = 0; i < 5; i++) step(lastCall, a);
  const b = JSON.parse(JSON.stringify(a));
  while (!a.ending) { step(lastCall, a); step(lastCall, b); }
  assert.deepEqual(a, b);
});

test('several learners take turns with separate beliefs', () => {
  const learner = { actions: { wait: { tap: 'x' } }, progress: (b, a) => a.n - b.n };
  const duo = { id: 'duo', turns: 6, endings: ['done'], best: 'done', timeout: 'done',
    world: () => ({ n: 0 }), learners: { a: learner, b: learner },
    act(w, id) { w.n += id === 'a' ? 2 : 4; }, ending: () => null };
  const s = finish(duo, 1);
  assert.deepEqual(s.percepts.map(p => p.learner), ['a', 'b', 'a', 'b', 'a', 'b']);
  assert.notDeepEqual(s.learners.a.beliefs, s.learners.b.beliefs);
  assert.match(toTTDB(duo, s, 0), /@LAT81LON1 /);
});

test('testimony: new voices count for more, and contradictory claims are both held', () => {
  const s = createScene(hollowFord, 1), L = s.learners.mara, conf = c => L.claims[c].conf;
  hear(hollowFord, s, 'mara', 'complete', 'the register');
  const book = conf('complete');
  assert.equal(strain(hollowFord, s, 'mara'), 0);          // one side only: no contradiction yet
  hear(hollowFord, s, 'mara', 'tobiah', 'the miller');
  const one = conf('tobiah');
  assert.equal(conf('complete'), book);                    // hearing one side does not lower the other
  assert.equal(strain(hollowFord, s, 'mara'), Math.min(book, one));
  hear(hollowFord, s, 'mara', 'tobiah', 'the miller');
  const again = conf('tobiah') - one, rev = L.claims.tobiah.rev;
  hear(hollowFord, s, 'mara', 'tobiah', 'the baker');
  assert.ok(conf('tobiah') - one - again > again);
  assert.equal(rev, 1); assert.equal(L.claims.tobiah.rev, 2);
  assert.deepEqual(L.claims.tobiah.by, ['the miller', 'the baker']);
  const out = toTTDB(hollowFord, s, 0);
  assert.match(out, /@LAT60LON1 .*relates:contradicts@LAT60LON2/);
  assert.match(out, /@LAT60LON2 .*relates:contradicts@LAT60LON1/);
});

test('Hollow Ford: endings mean what they say, and saved scenes resume', () => {
  const seen = new Set(), help = hollowFord.strategies['people, then book'];
  for (let i = 1; i <= 800; i++) {
    const s = finish(hollowFord, i, i % 2 ? () => [] : t => (t.turn % 3 ? [] : [help(t)])), w = s.world;
    seen.add(s.ending);
    assert.ok(s.turn <= hollowFord.turns);
    if (s.ending === 'margin') assert.ok(w.met);
    if (s.ending === 'line_213') assert.ok(w.written && !w.struck);
    if (s.ending === 'erased') assert.ok(!w.written);
  }
  assert.deepEqual([...seen].sort(), [...hollowFord.endings].sort());
  const a = createScene(hollowFord, 5);
  for (let i = 0; i < 6; i++) step(hollowFord, a);
  const b = JSON.parse(JSON.stringify(a));
  while (!a.ending) { step(hollowFord, a); step(hollowFord, b); }
  assert.deepEqual(a, b);
});

test('a settled belief becomes terrain once, after the act that settled it', () => {
  let made = 0, clashes = 0;
  for (let i = 1; i <= 400; i++) {
    const s = createScene(mapmaker, i);
    while (!s.ending) {
      const was = structuredClone(s.learners.isel.real ?? []), p = step(mapmaker, s), L = s.learners.isel;
      const fresh = (L.real ?? []).filter(k => !was.includes(k));
      assert.equal(new Set(L.real ?? []).size, (L.real ?? []).length);
      for (const k of fresh) assert.ok(L.beliefs[k].conf >= mapmaker.tune.settled || L.beliefs[k].conf >= 150);
      if (!fresh.length) assert.equal(p.became, undefined);
      if (p.became) {
        made++; clashes += p.became.clash;
        assert.ok(p.action in s.world.terrain);
        assert.ok(!(p.action in p.after.terrain) || p.became.clash);   // the percept is what she saw, before it was real
      }
    }
  }
  assert.ok(made > 0 && clashes > 0);
  assert.equal(step(lastCall, createScene(lastCall, 1)).became, undefined);   // only in scenes that ask for it
});

test('Mapmaker: endings mean what they say, and saved scenes resume', () => {
  const seen = new Set(), help = mapmaker.strategies['sail, then fog'];
  for (let i = 1; i <= 800; i++) {
    const s = finish(mapmaker, i, i % 2 ? () => [] : t => (t.turn % 3 ? [] : [help(t)])), w = s.world;
    seen.add(s.ending);
    assert.ok(s.turn <= mapmaker.turns);
    assert.equal(s.ending === 'tiny_world', w.distance > 0);
  }
  assert.deepEqual([...seen].sort(), [...mapmaker.endings].sort());
  const a = createScene(mapmaker, 5);
  for (let i = 0; i < 8; i++) step(mapmaker, a);
  const b = JSON.parse(JSON.stringify(a));
  while (!a.ending) { step(mapmaker, a); step(mapmaker, b); }
  assert.deepEqual(a, b);
  assert.match(toTTDB(mapmaker, a, 0), /terrain:true/);
});

test('sharing moves the others a quarter of the way, and the speaker not at all', () => {
  const s = createScene(storm, 1), { iris, port, starboard } = s.learners;
  iris.beliefs.reef_sails = { eff: 12, conf: 200, rev: 3 };
  port.beliefs.reef_sails = { eff: -8, conf: 100, rev: 1 };
  const said = structuredClone(iris), sal = port.attention.reef_sails.sal;
  share(storm, s, 'iris', 'reef_sails', 20);
  assert.deepEqual(iris, said);
  assert.deepEqual(port.beliefs.reef_sails, { eff: -3, conf: 125, rev: 2 });
  assert.equal(starboard.beliefs.reef_sails.eff, 3);            // hearsay is enough to start a belief
  assert.equal(port.attention.reef_sails.sal, sal + 20);
  assert.equal(port.attention.reef_sails.assisted, false);
  const before = structuredClone(s);
  share(storm, s, 'iris', 'steer_eye');                         // nothing to say
  assert.deepEqual(s, before);
});

test('in a crew, the scenery is seen from the wheel, and a sailor sees who is pointed at', () => {
  const s = createScene(storm, 1), heeds = () => Object.values(s.learners).map(L => L.heed < 255);
  assert.equal(actor(storm, s), 'iris');
  assert.equal(tap(storm, s, 'sails'), true);
  assert.deepEqual(heeds(), [true, false, false]);
  assert.equal(tap(storm, s, 'starboard'), true);
  assert.deepEqual(heeds(), [true, false, true]);
  assert.equal(s.learners.starboard.attention.call.assisted, true);
  assert.equal(tap(storm, s, 'anchor'), false);
});

test('Eye of the Storm: endings mean what they say, and saved scenes resume', () => {
  const seen = new Set(), help = storm.strategies['light, and mind the sails'];
  let battered = 0;
  for (let i = 1; i <= 800; i++) {
    const s = finish(storm, i, i % 2 ? () => [] : t => (t.turn % 2 ? [] : [help(t)])), w = s.world;
    seen.add(s.ending); battered += w.damage >= 100;
    assert.ok(s.turn <= storm.turns);
    assert.equal(s.ending === 'lighthouse', w.home >= 100);
    if (s.ending === 'split_crew') assert.ok(w.accord <= 0 && s.turn > 6);
    if (s.ending === 'shelter') assert.ok(w.damage >= 100 || s.turn === storm.turns);
  }
  assert.ok(battered > 0);                                      // the first card's storm could never do this
  assert.deepEqual([...seen].sort(), [...storm.endings].sort());
  const a = createScene(storm, 5);
  for (let i = 0; i < 6; i++) step(storm, a);
  const b = JSON.parse(JSON.stringify(a));
  while (!a.ending) { step(storm, a); step(storm, b); }
  assert.deepEqual(a, b);
  assert.match(toTTDB(storm, a, 0), /@LAT82LON1 /);
});

test('a lesson: taps work until the storm, then nobody hears, and what was learned is kept', () => {
  const s = createScene(lesson, 1), teach = lesson.strategies['light when low, sails when high'];
  while (!s.world.storm) {
    assert.equal(tap(lesson, s, teach(s)), true);
    const p = step(lesson, s);
    assert.equal(!!p.breaks, s.turn === LESSON);
    assert.equal(s.ending, null);
  }
  assert.deepEqual([s.turn, s.world.home, s.world.damage], [LESSON, 0, 0]);
  assert.ok(Object.values(s.learners).every(L => Object.keys(L.beliefs).length));
  const before = structuredClone(s);
  assert.equal(tap(lesson, s, 'lighthouse'), false);
  assert.deepEqual(s, before);
});

test('the lesson: teaching decides it, and endings mean what they say', () => {
  const teach = lesson.strategies['light when low, sails when high'], home = { taught: 0, alone: 0 };
  for (let i = 1; i <= 400; i++) for (const how of ['taught', 'alone']) {
    const s = finish(lesson, i, how === 'taught' ? t => [teach(t)] : () => []), w = s.world;
    home[how] += s.ending === 'home';
    assert.ok(s.turn <= lesson.turns && s.turn > LESSON);
    assert.equal(s.ending === 'home', w.home >= 100);
    if (s.ending === 'adrift') assert.ok(w.damage >= 100 || s.turn === lesson.turns);
  }
  assert.ok(home.taught > home.alone * 3, JSON.stringify(home));
  const a = createScene(lesson, 5);
  for (let i = 0; i < 13; i++) step(lesson, a);
  const b = JSON.parse(JSON.stringify(a));
  while (!a.ending) { step(lesson, a); step(lesson, b); }
  assert.deepEqual(a, b);
});

test('Last Call as a lesson: every kind of moment is taught, and each one matters', () => {
  const teach = song.strategies['the right thing at the moment'], won = f => {
    let n = 0;
    for (let i = 1; i <= 400; i++) {
      const s = finish(song, i, f), w = s.world;
      n += s.ending === 'dance';
      assert.ok(s.turn > SONGS && s.turn <= song.turns);
      assert.equal(s.ending === 'dance', w.warmth >= 100);
      if (s.ending === 'closing_time') assert.ok(w.smoke >= 100 || s.turn === song.turns);
    }
    return n / 4;
  };
  const all = won(s => [teach(s)]), none = won(() => []);
  assert.ok(all > 85 && none < 20, `${all} ${none}`);
  for (const cue of Object.keys(CUES)) assert.ok(won(s => (s.world.cue === cue ? [] : [teach(s)])) < all - 10, cue);
  const s = createScene(song, 1);
  while (!song.alone(s)) { assert.equal(tap(song, s, teach(s)), true); step(song, s); }
  assert.deepEqual([s.turn, s.world.warmth, s.world.smoke, song.badges(s)], [SONGS, 0, 0, 3]);
  assert.equal(tap(song, s, 'rose'), false);
});

test('Last Call as a lesson: a badge takes two good tries, not one and not three', () => {
  const teach = song.strategies['the right thing at the moment'];
  for (let i = 1; i <= 100; i++) {
    const s = createScene(song, i), tries = {};
    while (!song.alone(s)) {
      const { cue } = s.world;
      tap(song, s, teach(s));
      if (step(song, s).action !== CUES[cue]) break;           // he had another idea: not this test's business
      tries[cue] = (tries[cue] ?? 0) + 1;
      assert.equal(song.knows(s, cue), tries[cue] >= 2, `seed ${i}: ${cue}, try ${tries[cue]}`);
    }
  }
});

test('Hollow Ford as a lesson: every kind of door is taught, each one matters, and the last is Tobiah', () => {
  const teach = street.strategies['the right thing at the door'], won = f => {
    let n = 0;
    for (let i = 1; i <= 400; i++) {
      const s = finish(street, i, f), w = s.world;
      n += s.ending === 'everybody';
      assert.equal(s.ending === 'everybody', w.counted === STREET);
      if (s.ending === 'left_out') assert.equal(s.turn, DOORS + TOWN.sun);
    }
    return n / 4;
  };
  const all = won(s => [teach(s)]), none = won(() => []);
  assert.ok(all > 85 && none < 20, `${all} ${none}`);
  for (const cue of Object.keys(DOES)) assert.ok(won(s => (s.world.cue === cue ? [] : [teach(s)])) < all - 10, cue);
  for (let i = 1; i <= 50; i++) {
    const s = createScene(street, i);
    while (!street.alone(s)) { assert.equal(tap(street, s, teach(s)), true); step(street, s); }
    assert.deepEqual([s.turn, s.world.counted, s.world.door, street.badges(s)], [DOORS, 0, DOORS, 3]);
    assert.equal(tap(street, s, 'pen'), false);
    assert.deepEqual([s.world.street.length, s.world.street.at(-1)], [STREET, [DOORS + STREET - 1, 'missing']]);   // Tobiah
    while (!s.ending) {                                         // whoever is not counted is visited again, after the others
      const { counted, street: [at, ...rest] } = s.world;
      assert.deepEqual(at, [s.world.door, s.world.cue]);
      const { right } = step(street, s);
      assert.deepEqual([s.world.street, s.world.counted], right ? [rest, counted + 1] : [[...rest, at], counted]);
    }
  }
});

test('Hollow Ford as a lesson: a badge takes two good tries, not one and not three', () => {
  const teach = street.strategies['the right thing at the door'];
  for (let i = 1; i <= 100; i++) {
    const s = createScene(street, i), tries = {};
    while (!street.alone(s)) {
      const { cue } = s.world;
      tap(street, s, teach(s));
      if (step(street, s).action !== DOES[cue]) break;          // she had another idea: not this test's business
      tries[cue] = (tries[cue] ?? 0) + 1;
      assert.equal(street.knows(s, cue), tries[cue] >= 2, `seed ${i}: ${cue}, try ${tries[cue]}`);
    }
  }
});

test('The Mapmaker as a lesson: every kind of mile is taught, each one matters, and a mistake costs a mile', () => {
  const teach = crossing.strategies['the right thing at sea'], won = f => {
    let n = 0;
    for (let i = 1; i <= 400; i++) {
      const s = finish(crossing, i, f), w = s.world;
      n += s.ending === 'light_on';
      assert.equal(s.ending === 'light_on', w.miles === MILES);
      if (s.ending === 'light_out') assert.equal(s.turn, LEAGUES + SEA.oil);
    }
    return n / 4;
  };
  const all = won(s => [teach(s)]), none = won(() => []);
  assert.ok(all > 85 && none < 20, `${all} ${none}`);
  for (const cue of Object.keys(AIMS)) assert.ok(won(s => (s.world.cue === cue ? [] : [teach(s)])) < all - 10, cue);
  for (let i = 1; i <= 50; i++) {
    const s = createScene(crossing, i), taught = i % 2;
    while (!crossing.alone(s)) { if (taught) assert.equal(tap(crossing, s, teach(s)), true); step(crossing, s); }
    assert.deepEqual([s.turn, s.world.miles], [LEAGUES, 0]);
    if (taught) assert.deepEqual([crossing.badges(s), s.world.drawn], [3, 3]);          // the islands stay in the sea
    assert.equal(tap(crossing, s, 'oars'), false);
    while (!s.ending) {
      const { miles } = s.world, { right, drift } = step(crossing, s);
      assert.equal(s.world.miles, right ? miles + 1 : Math.max(0, miles - 1));
      assert.equal(drift, !right && miles > 0);
    }
  }
});

test('The Mapmaker as a lesson: a badge takes two good tries, not one and not three', () => {
  const teach = crossing.strategies['the right thing at sea'];
  for (let i = 1; i <= 100; i++) {
    const s = createScene(crossing, i), tries = {};
    while (!crossing.alone(s)) {
      const { cue } = s.world;
      tap(crossing, s, teach(s));
      if (step(crossing, s).action !== AIMS[cue]) break;        // she had another idea: not this test's business
      tries[cue] = (tries[cue] ?? 0) + 1;
      assert.equal(crossing.knows(s, cue), tries[cue] >= 2, `seed ${i}: ${cue}, try ${tries[cue]}`);
    }
  }
});
