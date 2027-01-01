// The music, which nobody plays: what is heard when something happens in the tank. Every sound has a body in there.
// The clock ticks, the pump is the bass, and each eyeball swims to a syllable of its own name, in its own time and on a
// note of the hour's chord. When the pump stops, the sleepers hum. In a dream the sounds of the day come back.
// A child has the first half of its name, its note and its way of swimming from one parent, and the last half and the
// voice it sings with from the other. Every page of a story is a tune, and a story is handed on by singing it.
//
// A note is { s (which sound), t (seconds after the event), n (the pitch, if it is moved to one), v (how loud), x (left
// -1 to right 1), air (above the water), far (in a dream), slow (seconds to come in), cut (seconds until it is let go) }.
import { BEAT, DAY, TURN, beatOf, inTurn, known } from "./sim.mjs";  import { TIMES } from "./sound-times.js"; import { BUBBLE } from "./dock.mjs"; import { voices } from "./voices.mjs";

export const HOME = [0, 1, 2, 3, 4].map(i => TIMES["name" + i + i][2]);                  // the note that goes with each colour
const called = e => "name" + e.cap + e.iris, tone = e => e.gen ? Math.round(-9 * Math.log2(e.big || 1)) + (e.adult ? 0 : 3) : 0, noteOf = e => HOME[e.cap] + tone(e);      // the small ones have high voices, and the first five are neither small nor big
const says = (e, v, x, more) => ({ s:called(e), ...(tone(e) ? { n:noteOf(e) } : {}), v, x, ...more });
// [the bass, the notes of the chord], eight beats each. Every season has its own way through the day
const CHORDS = { summer:[[48, [0, 4, 7, 9]], [41, [5, 9, 0, 4]], [43, [7, 11, 2, 4]], [48, [0, 4, 7, 2]], [41, [5, 9, 0, 7]], [50, [2, 5, 9, 0]], [43, [7, 11, 2, 9]], [48, [0, 4, 7, 9]]], autumn:[[45, [9, 0, 4, 7]], [50, [2, 5, 9, 0]], [43, [7, 11, 2, 4]], [48, [0, 4, 7, 11]], [41, [5, 9, 0, 4]], [50, [2, 5, 9, 4]], [40, [4, 7, 11, 2]], [45, [9, 0, 4, 2]]],
  winter:[[45, [9, 0, 4, 11]], [41, [5, 9, 0, 4]], [48, [0, 4, 7, 2]], [40, [4, 7, 11, 2]], [45, [9, 0, 4, 7]], [50, [2, 5, 9, 0]], [41, [5, 9, 0, 7]], [40, [4, 7, 11, 9]]], spring:[[48, [0, 4, 7, 9]], [45, [9, 0, 4, 7]], [41, [5, 9, 0, 4]], [43, [7, 11, 2, 9]], [48, [0, 4, 7, 2]], [40, [4, 7, 11, 2]], [41, [5, 9, 0, 7]], [43, [7, 0, 2, 9]]],
  night:[[45, [9, 0, 4, 7]], [41, [5, 9, 0, 4]], [48, [0, 4, 7, 11]], [43, [7, 11, 2, 4]], [45, [9, 0, 4, 2]], [50, [2, 5, 9, 0]], [41, [5, 9, 0, 4]], [43, [7, 0, 2, 5]]] };
export const chordAt = (bt, season = "spring") => CHORDS[bt < DAY ? season : "night"][Math.floor((bt % DAY) / 8)];
export function near(note, tones){ let best = note, far = 99; for (let n = note - 6; n <= note + 6; n++) if (tones.includes((n % 12 + 12) % 12) && Math.abs(n - note) < far){ far = Math.abs(n - note); best = n; } return best; }
const PENTA = [0, 2, 4, 7, 9], deg = (root, d) => root + PENTA[(d % 5 + 5) % 5] + 12 * Math.floor(d / 5);

/* A song: each page of the story is a turn of four notes or so, and the name comes last. [beat, step of the scale, beats] */
const TUNES = { up:[[0, 0, .5], [.5, 1, .5], [1, 2, .5], [1.5, 4, .5]], along:[[0, 2, .75], [.75, 3, .25], [1, 2, .75], [1.75, 1, .25]], down:[[0, 4, .5], [.5, 2, .5], [1, 1, .5], [1.5, 0, .5]],
  friend:[[0, 2, .4], [.5, 2, .4], [1, 4, .4], [1.5, 4, .5]], ride:[[0, 0, .25], [.25, 1, .25], [.5, 2, .25], [.75, 3, .25], [1, 5, 1]], moon:[[0, 3, 1.5], [1.5, 2, .5]], hungry:[[0, 2, 1], [1.25, 1, .75]], you:[[0, 4, .25], [.5, 4, .25], [1, 2, .5], [1.5, 3, .5]] };
const tuneOf = (p, root, t0 = 0) => TUNES[p.kind].map(([at, d, len]) => ({ t:t0 + at * BEAT, n:deg(root, d), cut:len * BEAT * .95 })), rootOf = e => 12 * Math.round((TIMES["sing" + e.iris][2] - 4) / 12);          // a tune lies where the voice does that sings it
export function songOf(e){ const root = rootOf(e), out = []; e.pages.slice(0, 3).forEach((p, i) => { for (const [at, d, len] of TUNES[p.kind]) out.push({ at:2 * i + at, n:deg(root, d), len }); }); return { notes:out, beats:2 * Math.min(3, e.pages.length) }; }
const sung = (e, v, x, t0 = 0, more = {}) => { const { notes, beats } = songOf(e); return [...notes.map(q => ({ s:"sing" + e.iris, t:t0 + q.at * BEAT, n:q.n, v, x, cut:q.len * BEAT * .95, ...more })), says(e, v * 1.3, x, { t:t0 + beats * BEAT, ...more })]; };

const min = Math.min, crowd = s => s.eyes.length > 5 ? .6 : 1, side = (s, x) => x > s.W ? .1 : (x / s.W * 2 - 1) * .7;          // whoever is out there on the way is in the middle, for then one looks at nothing else
// while all five sing together, everything else keeps its voice down
export const hear = (e, s) => { const list = notesOf(e, s); return s.done && e.type !== "all" && beatOf(s) < s.party ? list.map(q => ({ ...q, v:q.v * .42 })) : list; };
function notesOf(e, s){
  const o = e.id !== undefined ? known(s, e.id) : null, x = o && o.x !== undefined ? side(s, o.x) : e.x !== undefined ? side(s, e.x) : 0, tones = chordAt(inTurn(s), s.season)[1], own = o ? noteOf(o) : 60, home = Math.round(60 + (own - 60) * .6), low = own - (o ? o.adult ? 7 : Math.min(3, o.pages.length) : 0);      // `own` is for its own sounds and `home`, nearer to the middle, for those they share. A voice breaks as it grows
  switch (e.type){
    case "pulse": return [{ s:"swim" + o.cap, n:near(low, tones), v:(.1 + .13 * e.power) * (s.eyes.length > 5 ? .8 : 1), x }];
    case "look": return e.way === "up" ? [{ s:"see", n:home - 4, v:.045, x }] : e.way === "down" ? [{ s:"aww", n:home - 7, v:.045, x }] : [];
    case "see": return [{ s:"see", n:home + 2, v:.3, x }];
    case "jet": return [{ s:"jet", n:44 + home / 10, v:.2, x }];
    case "eat": return [{ s:"gulp", v:.5, x }, { s:"nyam", n:near(home - 3, tones), t:.15, v:.4, x }, ...(e.all && s.one ? s.one.ids.filter(id => id !== e.id).map((id, i) => ({ s:"nyam", n:near(Math.round(57 + (noteOf(known(s, id)) - 60) * .6), tones), t:.5 + i * .09, v:.16, x })) : []), ...(e.way || e.all ? [] : [{ s:"revive", n:home - 3, t:.6, v:.42, x }])];      // it had fainted, and is up again
    case "name": return [says(o, .5, x)];
    case "answer": { const q = known(s, e.to); if (!q) return []; const to = noteOf(q); return [says(q, .3, x, { n:to + Math.max(-5, min(5, Math.round((own - to) * .5))) })]; }
    case "miss": return [{ s:"aww", n:home - 4, v:.22, x }];
    case "lost": return [{ s:"huh", n:home - 4, v:.22, x }];
    case "bonk": return [{ s:"bonk", v:crowd(s) * min(.3, .08 + e.v / 300), x }];
    case "bump": return [{ s:"boing", n:near(52, tones), v:crowd(s) * min(.5, .06 + e.v / 330), x:side(s, e.x) }];
    case "tunk": return [{ s:e.side === "floor" ? "dunk" : "tunk", v:crowd(s) * min(.34, .03 + e.v / 360), x }];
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
    case "hatch": return [{ s:"pop", n:home, v:.45, x }, says(o, .55, x, { t:.75 * BEAT })];
    case "sleep": return [{ s:"yawn", n:home - 4, v:.2, x }];
    case "wake": return [{ s:"morning", n:home, v:.2, x }];
    case "hum": return [{ s:"hum" + o.iris, n:near(TIMES["hum" + o.iris][2], tones), v:s.eyes.length > 5 ? .1 : .13, x, slow:.6 }];
    case "poke": return [{ s:"giggle", n:home, v:.42, x }];
    case "knock": return [{ s:"knock", v:.42, x }];
    case "murmur": return [{ s:"murmur", n:home - 5, v:.32, x }];
    case "sunrise": return [{ s:"toot", v:.4, air:true }];
    // a new season: bells and voices, as it is out there
    case "season": return { summer:[0, 2, 4, 5, 7, 9, 10].map((d, i) => ({ s:"ting", n:deg(72, d), t:(2 + i / 4) * BEAT, v:.17, x:i * .2 - .6 })), autumn:[7, 5, 4, 2, 1].map((d, i) => ({ s:"sing" + [0, 4, 1, 2, 2][i], n:deg(48, d), t:(2 + i) * BEAT, v:.2, x:.5 - i * .25, cut:BEAT * 1.1 })), winter:[10, 7, 9, 5].map((d, i) => ({ s:"ting", n:deg(72, d), t:(2 + 1.5 * i) * BEAT, v:.16, x:i % 2 ? .6 : -.6 })), spring:[0, 2, 1, 3, 2, 4, 5].map((d, i) => ({ s:"bloop" + (1 + i % 3), n:deg(60, d), t:(2 + i / 2) * BEAT, v:.2, x:i * .2 - .6 })) }[e.now];
    case "year": return [{ s:"tada", t:6 * BEAT, v:.4, air:true }];
    case "moonrise": return [{ s:"stop", v:.34, x:.6, air:true }];
    case "dream": return dreamt(e, s, o, x, home, own);
    case "grow": return [0, 2, 4, 5].map((d, i) => ({ s:"sing" + o.iris, n:deg(rootOf(o), d), t:i * BEAT / 4, v:.24, x, cut:i < 3 ? .2 : .7 })).concat([{ s:"ting", n:84, t:BEAT, v:.16, x }]);
    case "cocoon": return [{ s:"wrap", v:.36, x }, { s:"hum" + o.iris, t:.9, n:near(TIMES["hum" + o.iris][2], tones), v:.18, x, slow:.4 }];
    case "emerge": return [{ s:"crack", v:.5, x }, { s:"tada", t:.36, v:.5, x:x * .4 }, ...sung(o, .34, x, 2.5 * BEAT)];
    case "song": return sung(o, .24, x);
    // what it hoped for, and what it has had enough of hoping for
    case "learnt": return [{ s:"aha", n:home, t:.7, v:.36, x }];
    case "giveup": return [{ s:"hmpf", n:home - 5, v:.2, x }];
    // somebody asks, and the other says no, or gives it a light; and it says thank you, by name
    case "ask": return [{ s:"please", n:home, v:.32, x }];
    case "refuse": return [{ s:"hmpf", n:home - 3, v:.26, x }];
    case "nothing": return [{ s:"aww", n:home - 5, v:.24, x }];
    case "give": return [{ s:"here", n:home - 1, v:.32, x }, { s:"ting", n:79, t:BEAT / 2, v:.11, x }];
    case "take": { const q = known(s, e.to); return [{ s:"gulp", v:.32, x }, { s:"mwah", n:home, t:.2, v:.36, x }, ...(q ? [says(q, .3, x, { n:noteOf(q) + Math.max(-5, min(5, Math.round((own - noteOf(q)) * .5))), t:.62 })] : [])]; }
    // you have introduced them: each says who it is. And the more of them hold hands, the further up it goes
    case "meet": { const q = known(s, e.to); return [says(o, .42, x), says(q, .42, side(s, q.x), { t:BEAT })]; }
    case "squeeze": { const q = known(s, e.to); return [{ s:"giggle", n:home, v:.3, x }, { s:"giggle", n:Math.round(60 + (noteOf(q) - 60) * .6), t:BEAT / 2, v:.3, x:side(s, q.x) }]; }
    case "hands": { const q = known(s, e.to); return [{ s:"sing" + o.iris, n:near(TIMES["sing" + o.iris][2], tones), v:.24, x, cut:.8 * BEAT }, { s:"sing" + q.iris, n:near(TIMES["sing" + q.iris][2] + 4, tones), v:.24, x:side(s, q.x), cut:.8 * BEAT }, ...Array.from({ length:min(6, e.n || 6) }, (_, i) => ({ s:"ting", n:deg(67, i), t:BEAT / 2 + i * BEAT / 4, v:.15, x }))]; }
    // the ring closes, each says its part of a name, and they hum in the cocoon until morning
    case "gather": case "stir": return e.ids.map((id, i) => { const q = known(s, id), t = "hum" + q.iris; return { s:t, n:near(TIMES[t][2] + (i % 3) * 4 - 4, tones), t:i * .06, v:e.type === "stir" ? .07 : .15, x:e.type === "stir" ? x : side(s, q.x), slow:.5 }; });
    case "syllable": return [{ s:called(o), ...(tone(o) ? { n:own } : {}), half:0, v:.6, x }, { s:"ting", n:deg(72, e.i), v:.12, x }];
    case "wrapped": return [{ s:"wrap", v:.44, x }, { s:"wrap", t:BEAT, v:.34, x }];
    case "whole": return [{ s:"crack", v:.55, x }, { s:"grand", t:.4, v:.62, x:x * .3 }, ...e.ids.map((id, i) => ({ s:called(known(s, id)), n:near(noteOf(known(s, id)), tones), half:0, t:(4 + i / 2) * BEAT, v:.46, x }))];
    // it swims with one deep breath, and in it are the voices that all of them swim with
    case "throb": return [{ s:"whoom", n:near(48, tones), v:.3 * e.power, x }, ...e.ids.map((id, i) => ({ s:"swim" + known(s, id).cap, n:near(noteOf(known(s, id)) - 5, tones), t:.04 + i * .055, v:.05, x }))];
    case "spot": { const o = s.one, two = o && e.by.length > 1; return [{ s:"see", n:home + 2, v:.34, x }, ...(two ? o.ids.filter(id => !e.by.includes(id)).map((id, i) => ({ s:"see", n:near(Math.round(60 + (noteOf(known(s, id)) - 60) * .6), tones), t:.16 + .08 * i, v:.2, x })) : [])]; }          // if two of them are sure, all the others say ooh as well
    case "lunge": return [{ s:"jet", n:40, v:.3, x }, { s:"whoom", n:near(43, tones), v:.3, x }];
    case "choir": return e.ids.flatMap((id, i) => sung(known(s, id), .11, x, (i % 2) * 2 * BEAT));
    case "called": return e.ids.map((id, i) => ({ s:called(known(s, id)), n:near(noteOf(known(s, id)), [0, 2, 4, 7, 9]), half:0, t:i * BEAT / 2, v:.8, x:0 })).concat(e.ids.flatMap((id, i) => sung(known(s, id), .24, 0, (Math.ceil(e.ids.length / 2) + 1 + (i % 2) * 2) * BEAT)));
    case "join": return [{ s:"pop", n:home, v:.36, x }, says(o, .4, x, { t:BEAT / 2 })];
    case "starving": return e.ids.slice(0, 3).map((id, i) => ({ s:"whimper", n:Math.round(60 + (noteOf(known(s, id)) - 60) * .6), t:i * .22, v:.24, x }));
    case "apart": return [{ s:"apart", v:.46, x }];
    // its eggs, and how it goes: singing, all of it at once
    case "egg": return [0, 2, 4].map((d, i) => ({ s:"bloop" + (1 + i), n:deg(60, d), t:i * BEAT / 4, v:.24, x })).concat([{ s:"ting", n:84, t:BEAT, v:.16, x }, { s:"name" + e.cap + e.iris, n:HOME[e.cap] + 5, t:1.5 * BEAT, v:.3, x }]);
    case "laying": return [{ s:"morning", n:48, v:.34, x }];
    case "lay": return [{ s:"plop", n:near(57 + 2 * e.i, tones), v:.42, x }, { s:"name" + e.cap + e.iris, n:HOME[e.cap] + 5, t:BEAT / 2, v:.3, x }];
    case "soar": return [{ s:"rise", v:.44, x }, ...e.ids.flatMap((id, i) => sung(known(s, id), .13, x, (1 + 2 * (i % 2)) * BEAT))];
    case "ring": return e.ids.map((id, i) => ({ s:"ting", n:deg(67, 2 * i), t:i * BEAT / 2, v:.17, x:-.6 + 1.2 * i / e.ids.length, air:true }));
    // somebody is at work up there on the right. Knuckles, a saw, a hammer, a rope; and then the splash
    case "noise": return noise(e, s, tones);
    case "foam": return [...Array.from({ length:5 + 2 * e.n }, (_, i) => ({ s:"bloop" + (1 + i % 3), n:deg(60, i % 7), t:i * .13, v:.13, x:.4 + .05 * (i % 3) })), ...(e.n > 1 ? [{ s:"tee", t:1.6, n:76, v:.12 * e.n, x:.45 }] : []), ...(e.n > 2 ? [{ s:"tee", t:2.1, n:83, v:.26, x:.5 }, { s:"peek", t:2.7, v:.3, x:.42 }] : [])];
    // who lives in there; and what the eyes of the great one make of it: one asks, and the one beside it asks as well
    case "glim": return [{ s:"pop", n:72, v:.2, x }, { s:"peek", t:.24, n:76 + e.k % 3 * 2, v:.34, x }];
    case "tickle": return [{ s:"tee", v:.46, x }];
    case "wonder": return [{ s:"hm", n:home, v:e.help ? .5 : .2, x }];
    case "both": { const q = known(s, e.to); return q ? [{ s:"hm", n:Math.round(60 + (noteOf(q) - 60) * .6) + 2, v:e.k === BUBBLE ? .16 : e.by === "sure" ? .22 : .46, x:side(s, q.x) }] : []; }
    // the bubble: the bigger it is, the lower it sounds, and the more of its eyes say ooh. And when two of them have looked into it, they say so once more
    case "lure": return [{ s:"bloop3", n:near(Math.round(66 - 16 * e.air), tones), v:.2, x:.5 }, ...e.ids.slice(0, 8).map((id, i) => ({ s:"see", n:near(Math.round(57 + (noteOf(known(s, id)) - 60) * .6), tones), t:.2 + .11 * i, v:.2, x }))];
    case "room": { const q = known(s, e.to), air = s.one ? s.one.air || 0 : 0; return [{ s:"bloop2", n:near(Math.round(69 - 16 * air), tones), v:.24, x:.45 }, { s:"see", n:near(home, tones), t:.14, v:.22, x }, ...(q ? [{ s:"see", n:near(Math.round(60 + (noteOf(q) - 60) * .6) + 4, tones), t:.24, v:.2, x:side(s, q.x) }] : [])]; }
    case "linger": return [{ s:"morning", n:50, v:.32, x }, ...[0, 2, 4].map((d, i) => ({ s:"ting", n:deg(67, d), t:(1 + i / 2) * BEAT, v:.13, x }))];
    case "verdict": { const q = known(s, e.to), n = q ? Math.round(60 + (noteOf(q) - 60) * .6) : home; return e.light ? [{ s:"aha", n:near(home, tones), v:.36, x }, { s:"aha", n:near(n + 4, tones), t:.09, v:.32, x }, ...(e.all ? [{ s:"ting", n:79, t:.34, v:.14, x }] : [])] : [{ s:"tee", v:.44, x }, { s:"see", n:home - 3, t:.34, v:.2, x }, { s:"see", n:n - 3, t:.42, v:.18, x }]; }
    case "unsure": return [{ s:"hmpf", n:home - 5, v:.16, x }];
    case "vanish": return [{ s:"huh", n:home - 4, v:.16, x }];
    case "burst": return [{ s:"pop", n:72, v:.42, x }, { s:"tee", n:84, t:.1, v:.5, x }, { s:"aww", n:home - 6, t:.7, v:.24, x }];
    // two stitches for a seam, a note higher for each, and a breath of air for the bubble under the dock. With the last of them it is done
    case "sewn": return [{ s:"stitch", n:62, v:.3, x }, { s:"stitch", t:.2, v:.34, x }, { s:"ting", n:deg(67, e.n - 1), t:.42, v:.18, x }, { s:"blow", n:58 - e.n, t:.5, v:.26, x:.5 }, ...(e.n === e.of ? [{ s:"tada", t:BEAT * 2, v:.4, x:x * .4 }, ...[0, 2, 4, 5].map((d, i) => ({ s:"ting", n:deg(72, d), t:(2 + i / 4) * BEAT, v:.13, x }))] : [])];
    // out of the water: it takes hold, and up it goes, one hup for each of its eyes. Then it walks, and says its name to it
    case "leaves": return [{ s:"whoom", n:43, v:.42, x }, ...e.ids.flatMap((id, i) => sung(known(s, id), .13, x, (1 + 2 * (i % 2)) * BEAT))];
    case "hold": return [0, 1, 2].map(i => ({ s:"slap", n:50 - i, t:i * .13, v:.3 + .06 * i, x:.45, air:true }));
    case "heave": return [{ s:"hup", n:near(50 + 2 * e.i, tones), v:.62, x:.4, air:e.i > 1 }, { s:called(o), ...(tone(o) ? { n:own } : {}), half:0, t:.13, v:.34, x:.4, air:e.i > 1 }, { s:"slap", t:.34, v:.44, x:.42, air:true }, { s:"plip", n:near(67 + e.i, tones), t:.6, v:.1, x:.3 }];
    case "upon": return [{ s:"tada", v:.5, x:.2, air:true }, ...e.ids.slice(0, 4).map((id, i) => ({ s:"giggle", n:Math.round(60 + (noteOf(known(s, id)) - 60) * .6), t:(1 + i / 4) * BEAT, v:.24, x:.1 * i, air:true }))];
    case "step": { const l = s.one ? s.one.ids : [], q = l.length && known(s, l[e.i % l.length]), b = chordAt(inTurn(s))[0]; return [{ s:"slap", n:e.i % 2 ? 53 : 48, v:.36, x:e.i % 2 ? .2 : -.1, air:true }, { s:"bass", n:e.i % 2 ? b + (b > 43 ? -5 : 7) : b, v:.36, x:0, air:true }, ...(q ? [{ s:called(q), n:near(clampTo(HOME[q.cap], 55 + WALK[e.i % 12]), tones), half:0, v:.42, x:.1, air:true }] : [])]; }
    case "leap": return (s.one ? s.one.ids : []).slice(0, 3).map((id, i) => ({ s:"whee", n:[57, 62, 66][i] - 2, t:i * .05, v:.4 - .06 * i, x:.2 * i - .1, air:true }));
    case "plunge": return [{ s:"crash", n:54, v:.62, x:.1, air:true }, { s:"whoom", n:43, t:.2, v:.4, x:.1 }];
    case "crossed": return [{ s:"hello", v:.66, x:.1 }, ...[0, 1, 2].map(i => ({ s:"morning", n:55 + 5 * i, t:(2 + i / 2) * BEAT, v:.24, x:.3 - .3 * i })), ...e.ids.slice(0, 6).map((id, i) => ({ s:"ting", n:deg(67, 2 * i), t:(3 + i / 2) * BEAT, v:.13, x:.4 - .1 * i, air:true }))];
    // two of them have something to spare; each says its half of a name, and then somebody says all of it
    // the deep: an elder has a low voice. It sings what it tells, and whoever it tells it to sings the end of it
    case "elder": return [{ s:"hello", v:.4, x:0 }];
    case "pupil": return e.called ? [{ s:"hello", v:.5, x:0 }, says(o, .4, x, { t:2 * BEAT })] : [says(o, .4, x)];
    case "lesson": return e.page ? [...[0, 1].flatMap(k => tuneOf(e.page, rootOf({ iris:2 }), (1 + 2 * k) * BEAT).map(q => ({ ...q, s:"sing2", v:.3, x:0 }))), ...tuneOf(e.page, rootOf(o), 5 * BEAT).map(q => ({ ...q, s:"sing" + o.iris, v:.2, x }))] : [];
    case "taught": return [{ s:"aha", n:home, v:.36, x }, { s:"ting", n:84, t:.3, v:.14, x }]; case "knows": return [{ s:"giggle", n:home, v:.3, x }]; case "later": case "nodive": return [{ s:"huh", n:57, v:.24, x }];
    case "shine": return [0, 2, 4, 7].map((d, i) => ({ s:"ting", n:deg(72, d), t:(3 + i / 2) * BEAT, v:.16, x:(i - 1.5) * .2 }));
    case "dive": return [{ s:"whoom", n:43, v:.34, x }, ...e.ids.map((id, i) => says(known(s, id), .34, side(s, known(s, id).x), { t:(1 + i) * BEAT }))]; case "back": return [{ s:"aww", n:57, v:.24, x:0 }];
    case "kindle": return [{ s:"open", n:67, v:.34, x }, ...[0, 2, 4, 7].map((d, i) => ({ s:"ting", n:deg(67, d + e.n - 1), t:(1 + i / 2) * BEAT, v:.2, x })), { s:"morning", n:55, t:BEAT, v:.3, x }];
    case "bright": return [{ s:"grand", t:3 * BEAT, v:.5, x:0 }, { s:"yawn", n:TIMES.yawn[2] - 9, t:7 * BEAT, v:.5, x:-.1 }, { s:"hello", t:11 * BEAT, v:.5, x:-.1 }]; case "ember": return [{ s:"open", n:near(72, tones), v:.12, x }];
    case "swell": return [{ s:"bloop3", n:near(60, tones), v:.07, x }];
    case "bud": return [{ s:"bloop1", n:near(60, tones), v:.16, x }, { s:"bloop2", n:near(67, tones), t:BEAT / 2, v:.16, x }];
    case "court": return [{ s:"giggle", n:home - 2, v:.24, x }, { s:"giggle", n:Math.round(60 + (noteOf(known(s, e.to)) - 60) * .6), t:BEAT, v:.24, x }];
    case "half": return [{ s:called(e), n:HOME[e.cap] - 2, half:e.part, v:.5, x }];
    case "born": return [{ s:"pop", n:home + 7, v:.4, x }, { s:"ting", n:84, t:.1, v:.14, x }, says(o, .55, x, { t:BEAT })];
    // a story is a tune: it is sung to the child, and the child sings it back
    case "tell": { const c = known(s, e.to); return [...tuneOf(e.page, rootOf(o)).map(q => ({ ...q, s:"sing" + o.iris, v:.3, x })), ...tuneOf(e.page, rootOf(c), 2 * BEAT).map(q => ({ ...q, s:"sing" + c.iris, v:.17, x }))]; }
    // and one day it goes up, singing
    case "old": return [{ s:"yawn", n:home - 9, t:4 * BEAT, v:.22, x }];
    case "stays": return [{ s:"morning", n:home - 5, v:.3, x }];
    case "leave": return [{ s:"rise", v:.32, x }, ...sung(o, .2, x, BEAT)];
    case "star": return [5, 7, 9].map((d, i) => ({ s:"ting", n:deg(72, d), t:i * BEAT / 2, v:.13, x, air:true }));
    case "open": return [{ s:"open", n:near(72, tones), v:.17, x }];
    // all five at once, each a bar behind the one before: a round
    case "all": return s.eyes.flatMap((q, i) => sung(q, .42, side(s, q.x), 2 * i * BEAT)).concat([48, 55, 60, 64, 67].map((n, i) => ({ s:"sing" + [2, 1, 4, 0, 3][i], n, t:17 * BEAT, v:.4, x:(i - 2) * .3 })), [{ s:"toot", t:19 * BEAT, v:.4, air:true }]);
  }
  return s.lab ? voices(e, s, { o, x, own, home, tones, says, called, noteOf, near, deg, tuneOf, rootOf, sung, side }) : [];          // and everything that has to do with the big eye
}
// bubbles going up, its own name in its sleep, and then what happened
function dreamt(e, s, o, x, home, own){
  const at = (b, s, v, n, more) => ({ s, t:b * BEAT, v, n, x, far:true, ...more }), up = [0, 2, 3, 5].map((d, i) => at(i * .25, "bloop" + (1 + i % 3), .16, deg(60, d))), p = e.page; if (!p) return up;
  const eats = b => [at(b, "gulp", .24), at(b + .25, "nyam", .2, home - 3)], by = known(s, p.by.id) || p.by;
  const what = { up:() => [at(3, "see", .2, home), ...eats(4)], along:() => [at(3, "swim" + by.cap, .2, HOME[by.cap]), at(3.5, "swim" + by.cap, .2, HOME[by.cap] + 2), ...eats(4)], down:() => [at(3, "dunk", .16), ...eats(4)], friend:() => [at(3, "boing", .22), at(3.75, "boing", .22, 55)], ride:() => [at(3, "whee", .22, home - 5), ...[0, 1, 2, 3, 5, 6].map((d, i) => at(3 + i * .25, "bloop" + (1 + i % 3), .12, deg(60, d)))],
    moon:() => [at(2.75, "hum" + by.iris, .2, undefined, { slow:.5 }), at(4, "ting", .09, 76), at(6, "ting", .09, 79)], hungry:() => [at(3, "whimper", .2, home), ...(p.saved ? [at(5, "tup", .2), at(6, "revive", .22, home - 3)] : [])], you:() => [at(3, "knock", .24), at(3.5, "knock", .24), at(4.5, "giggle", .2, home)] }[p.kind]();
  return [...up, at(1.5, called(by), .22, noteOf(by) - 2), ...what, ...(p.o && p.kind !== "ride" ? [at(5.5, called(p.o), .18, noteOf(known(s, p.o.id) || p.o) - 2)] : [])];
}
// how it comes: what one hears of it up there, at the moments at which one can see something of it as well (pier.js). And whoever is asleep down there asks what that is
const WALK = [0, 0, 2, 5, 7, 7, 5, 2, 0, 2, 5, 9], clampTo = (own, to) => Math.max(own - 10, min(own + 10, to));
function noise(e, s, tones){
  const up = (s, t, v, n, more) => ({ s, t, v, ...(n === undefined ? {} : { n }), x:.6, air:true, ...more }), l = s.eyes, asks = (i, t, v) => { const q = l.length && l[i % l.length]; return q ? [{ s:"hm", n:Math.round(60 + (noteOf(q) - 60) * .5) + 2, t, v, x:side(s, q.x), far:true }] : []; };
  switch (e.what){
    case "knock": return [0, 1, 2].map(k => up("rap", .02 + k * BEAT / 2, .4 + .12 * (e.i ? 1 : 0) + .06 * k, 53 + 2 * k)).concat(asks(e.i, 2.4 * BEAT, .3), e.i ? asks(e.i + 1, 2.9 * BEAT, .26) : []);
    case "saw": return [up("saw", 0, .3)]; case "hammer": return [...[.02, .46, .9].map((t, i) => up("nail", t, .5, 56 + 4 * i)), up("plip", 1.5, .2, 72)];
    case "winch": return [up("winch", 0, .42)]; case "snap": return [up("snap", 0, .62)]; case "fall": return [up("fall", 4 * BEAT - TIMES.fall[1], .46)];
    // the pump gets a fright and comes down again; and all of them have woken up
    case "splash": return [up("crash", 0, .86, 47), { s:"crash", n:43, t:.14, v:.4, x:.5 }, up("boing", .1, .4, 57), up("dunk", .95, .5, 45), up("dunk", 1.35, .3, 47), ...l.slice(0, 5).map((q, i) => ({ s:"huh", n:Math.round(57 + (noteOf(q) - 60) * .5), t:1.7 + i * .16, v:.24, x:side(s, q.x) }))];
    case "lamp": return [up("open", 0, .3, 67), ...[79, 84, 88].map((n, i) => up("ting", (i + 1) * BEAT / 2, .2 - .03 * i, near(n, tones)))];
  } return [];
}
/* What goes on by itself: beat `n` since the start */
export function beat(n, s){
  const bt = n % TURN, bass = chordAt(bt, s.season)[0], out = [{ s:n % 2 ? "tock" : "tick", v:.075, x:-.1, air:true }];
  if (s.flow > .15 && bt < DAY){ out.push({ s:"chug", v:.1 * s.flow, x:.62, air:true }); if (bt % 4 === 0) out.push({ s:"bass", n:bass, v:.34 * s.flow, x:.2 }); if (bt % 4 === 2) out.push({ s:"bass", n:bass + 7 > 50 ? bass - 5 : bass + 7, v:.2 * s.flow, x:.2 }); if (bt % 8 === 7) out.push({ s:"bass", n:bass, t:BEAT / 2, v:.16 * s.flow, x:.2 }); }
  return out;
}
export const bloop = (x, r) => ({ s:"bloop" + (1 + Math.floor(Math.random() * 3)), n:deg(60, Math.round((12 - r) * .9 + Math.random() * 2)), v:.03 + .008 * r, x:x * 1.4 - .7 });
