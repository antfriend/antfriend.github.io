// The music, which nobody plays: what is heard when something happens in the tank. Every sound has a body in there.
// The clock ticks, the pump is the bass, and each eyeball swims to a syllable of its own name, in its own time and on a
// note of the hour's chord. When the pump stops, the sleepers hum. In a dream the sounds of the day come back.
//
// A note is { s (which sound), t (seconds after the event), n (the pitch, if it is moved to one), v (how loud), x (left
// -1 to right 1), air (above the water), far (in a dream), slow (seconds to come in), cut (seconds until it is let go) }.
import { BEAT, DAY, TURN, beatOf, inTurn } from "./sim.mjs"; import { TIMES } from "./sound-times.js";

export const HOME = [0, 1, 2, 3, 4].map(i => TIMES["name" + i][2]);                      // each one's own note
// [the bass, the notes of the chord], eight beats each
const CHORDS = { day:[[48, [0, 4, 7, 9]], [45, [9, 0, 4, 7]], [41, [5, 9, 0, 4]], [43, [7, 11, 2, 9]], [48, [0, 4, 7, 2]], [40, [4, 7, 11, 2]], [41, [5, 9, 0, 7]], [43, [7, 0, 2, 9]]],
  night:[[45, [9, 0, 4, 7]], [41, [5, 9, 0, 4]], [48, [0, 4, 7, 11]], [43, [7, 11, 2, 4]], [45, [9, 0, 4, 2]], [50, [2, 5, 9, 0]], [41, [5, 9, 0, 4]], [43, [7, 0, 2, 5]]] };
export const chordAt = bt => CHORDS[bt < DAY ? "day" : "night"][Math.floor((bt % DAY) / 8)];
export function near(note, tones){ let best = note, far = 99; for (let n = note - 6; n <= note + 6; n++) if (tones.includes((n % 12 + 12) % 12) && Math.abs(n - note) < far){ far = Math.abs(n - note); best = n; } return best; }
const PENTA = [0, 2, 4, 7, 9], deg = (root, d) => root + PENTA[(d % 5 + 5) % 5] + 12 * Math.floor(d / 5);

/* A song: each page of the story is a turn of four notes or so, and the name comes last. [beat, step of the scale, beats] */
const TUNES = { up:[[0, 0, .5], [.5, 1, .5], [1, 2, .5], [1.5, 4, .5]], along:[[0, 2, .75], [.75, 3, .25], [1, 2, .75], [1.75, 1, .25]], down:[[0, 4, .5], [.5, 2, .5], [1, 1, .5], [1.5, 0, .5]],
  friend:[[0, 2, .4], [.5, 2, .4], [1, 4, .4], [1.5, 4, .5]], ride:[[0, 0, .25], [.25, 1, .25], [.5, 2, .25], [.75, 3, .25], [1, 5, 1]], moon:[[0, 3, 1.5], [1.5, 2, .5]], hungry:[[0, 2, 1], [1.25, 1, .75]], you:[[0, 4, .25], [.5, 4, .25], [1, 2, .5], [1.5, 3, .5]] };
export function songOf(e){ const root = 12 * Math.round((HOME[e.id] - 4) / 12), out = []; e.pages.slice(0, 3).forEach((p, i) => { for (const [at, d, len] of TUNES[p.kind]) out.push({ at:2 * i + at, n:deg(root, d), len }); }); return { notes:out, beats:2 * Math.min(3, e.pages.length) }; }
const sung = (e, v, x, t0 = 0, more = {}) => { const { notes, beats } = songOf(e); return [...notes.map(q => ({ s:"sing" + e.id, t:t0 + q.at * BEAT, n:q.n, v, x, cut:q.len * BEAT * .95, ...more })), { s:"name" + e.id, t:t0 + beats * BEAT, v:v * 1.3, x, ...more }]; };

const min = Math.min, side = (s, x) => (x / s.W * 2 - 1) * .7;
// while all five sing together, everything else keeps its voice down
export const hear = (e, s) => { const list = notesOf(e, s); return s.done && e.type !== "all" && beatOf(s) < s.party ? list.map(q => ({ ...q, v:q.v * .42 })) : list; };
function notesOf(e, s){
  const o = e.id !== undefined ? s.eyes[e.id] : null, x = o ? side(s, o.x) : e.x !== undefined ? side(s, e.x) : 0, tones = chordAt(inTurn(s))[1], id = e.id, own = o ? HOME[id] : 60, home = Math.round(60 + (own - 60) * .6), low = own - (o ? o.pages.length + (o.adult ? 4 : 0) : 0);      // `own` is for its own sounds and `home`, nearer to the middle, for those they share. A voice breaks as it grows
  switch (e.type){
    case "pulse": return [{ s:"swim" + id, n:near(low, tones), v:.1 + .13 * e.power, x }];
    case "look": return e.way === "up" ? [{ s:"see", n:home - 4, v:.045, x }] : e.way === "down" ? [{ s:"aww", n:home - 7, v:.045, x }] : [];
    case "see": return [{ s:"see", n:home + 2, v:.3, x }];
    case "jet": return [{ s:"jet", n:44 + home / 10, v:.2, x }];
    case "eat": return [{ s:"gulp", v:.5, x }, { s:"nyam", n:near(home - 3, tones), t:.15, v:.4, x }, ...(e.way ? [] : [{ s:"revive", n:home - 3, t:.6, v:.42, x }])];      // it had fainted, and is up again
    case "name": return [{ s:"name" + id, v:.5, x }];
    case "answer": { const to = HOME[e.to]; return [{ s:"name" + e.to, n:to + Math.max(-5, min(5, Math.round((own - to) * .5))), v:.3, x }]; }
    case "miss": return [{ s:"aww", n:home - 4, v:.22, x }];
    case "lost": return [{ s:"huh", n:home - 4, v:.22, x }];
    case "bonk": return [{ s:"bonk", v:min(.3, .08 + e.v / 300), x }];
    case "bump": return [{ s:"boing", n:near(52, tones), v:min(.5, .06 + e.v / 330), x:side(s, e.x) }];
    case "tunk": return [{ s:e.side === "floor" ? "dunk" : "tunk", v:min(.34, .03 + e.v / 360), x }];
    case "splash": return [{ s:"splash", v:min(.3, .06 + e.v / 600), x }];
    case "whee": return [{ s:"whee", n:home - 5, v:.42, x }];
    case "glint": return [{ s:"ting", n:deg(72, Math.round(4 * Math.sin(Math.PI * e.at))), v:.2, x }];
    case "plip": return [{ s:"plip", n:near(67, tones), v:.22, x }];
    case "feed": return [{ s:"servo", v:.13, x, air:true }];
    case "drop": return [{ s:"tup", v:.3, x }, { s:"plip", n:near(72, tones), t:.05, v:.18, x }];
    case "empty": return [{ s:"none", v:.4, air:true }];
    case "refill": return [{ s:"refill", n:64 + 3 * e.have, v:.09, air:true }];
    case "hungry": case "whimper": return [{ s:"whimper", n:home, v:.3, x }];
    case "out": return [{ s:"faint", n:home - 5, v:.4, x }];
    case "revive": return [{ s:"revive", n:home - 3, v:.4, x }];
    case "hatch": return [{ s:"pop", n:home, v:.45, x }, { s:"name" + id, t:.75 * BEAT, v:.55, x }];
    case "sleep": return [{ s:"yawn", n:home - 4, v:.2, x }];
    case "wake": return [{ s:"morning", n:home, v:.2, x }];
    case "hum": return [{ s:"hum" + id, n:near(TIMES["hum" + id][2], tones), v:.13, x, slow:.6 }];
    case "poke": return [{ s:"giggle", n:home, v:.42, x }];
    case "knock": return [{ s:"knock", v:.42, x }];
    case "murmur": return [{ s:"murmur", n:home - 5, v:.32, x }];
    case "sunrise": return [{ s:"toot", v:.4, air:true }];
    case "moonrise": return [{ s:"stop", v:.34, x:.6, air:true }];
    case "dream": return dreamt(e, s, o, x, home, own);
    case "grow": return [0, 2, 4, 5].map((d, i) => ({ s:"sing" + id, n:deg(12 * Math.round((own - 4) / 12), d), t:i * BEAT / 4, v:.24, x, cut:i < 3 ? .2 : .7 })).concat([{ s:"ting", n:84, t:BEAT, v:.16, x }]);
    case "cocoon": return [{ s:"wrap", v:.36, x }, { s:"hum" + id, t:.9, n:near(TIMES["hum" + id][2], tones), v:.18, x, slow:.4 }];
    case "emerge": return [{ s:"crack", v:.5, x }, { s:"tada", t:.36, v:.5, x:x * .4 }, ...sung(o, .34, x, 2.5 * BEAT)];
    case "song": return sung(o, .24, x);
    // all five at once, each a bar behind the one before: a round
    case "all": return s.eyes.flatMap((q, i) => sung(q, .42, side(s, q.x), 2 * i * BEAT)).concat([48, 55, 60, 64, 67].map((n, i) => ({ s:"sing" + [2, 1, 4, 0, 3][i], n, t:17 * BEAT, v:.4, x:(i - 2) * .3 })), [{ s:"toot", t:19 * BEAT, v:.4, air:true }]);
  }
  return [];
}
// bubbles going up, its own name in its sleep, and then what happened
function dreamt(e, s, o, x, home, own){
  const at = (b, s, v, n, more) => ({ s, t:b * BEAT, v, n, x, far:true, ...more }), up = [0, 2, 3, 5].map((d, i) => at(i * .25, "bloop" + (1 + i % 3), .16, deg(60, d))), p = e.page; if (!p) return up;
  const eats = b => [at(b, "gulp", .24), at(b + .25, "nyam", .2, home - 3)], who = [p.who, p.saw, p.rival, p.with].find(v => v !== null && v !== undefined);
  const what = { up:() => [at(3, "see", .2, home), ...eats(4)], along:() => [at(3, "swim" + o.id, .2, own), at(3.5, "swim" + o.id, .2, own + 2), ...eats(4)], down:() => [at(3, "dunk", .16), ...eats(4)], friend:() => [at(3, "boing", .22), at(3.75, "boing", .22, 55)], ride:() => [at(3, "whee", .22, home - 5), ...[0, 1, 2, 3, 5, 6].map((d, i) => at(3 + i * .25, "bloop" + (1 + i % 3), .12, deg(60, d)))],
    moon:() => [at(2.75, "hum" + o.id, .2, undefined, { slow:.5 }), at(4, "ting", .09, 76), at(6, "ting", .09, 79)], hungry:() => [at(3, "whimper", .2, home), ...(p.saved ? [at(5, "tup", .2), at(6, "revive", .22, home - 3)] : [])], you:() => [at(3, "knock", .24), at(3.5, "knock", .24), at(4.5, "giggle", .2, home)] }[p.kind]();
  return [...up, at(1.5, "name" + o.id, .22, own - 2), ...what, ...(who !== undefined && p.kind !== "ride" ? [at(5.5, "name" + who, .18, HOME[who] - 2)] : [])];
}
/* What goes on by itself: beat `n` since the start */
export function beat(n, s){
  const bt = n % TURN, bass = chordAt(bt)[0], out = [{ s:n % 2 ? "tock" : "tick", v:.075, x:-.1, air:true }];
  if (s.flow > .15 && bt < DAY){ out.push({ s:"chug", v:.1 * s.flow, x:.62, air:true }); if (bt % 4 === 0) out.push({ s:"bass", n:bass, v:.34 * s.flow, x:.2 }); if (bt % 4 === 2) out.push({ s:"bass", n:bass + 7 > 50 ? bass - 5 : bass + 7, v:.2 * s.flow, x:.2 }); if (bt % 8 === 7) out.push({ s:"bass", n:bass, t:BEAT / 2, v:.16 * s.flow, x:.2 }); }
  return out;
}
export const bloop = (x, r) => ({ s:"bloop" + (1 + Math.floor(Math.random() * 3)), n:deg(60, Math.round((12 - r) * .9 + Math.random() * 2)), v:.03 + .008 * r, x:x * 1.4 - .7 });
