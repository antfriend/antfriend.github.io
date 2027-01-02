// How it sounds when somebody talks to the big eye, and what comes of it. The notes are written as in score.mjs, which lends this what it needs for that.
//
// A story is a tune (score.mjs), and that is how they talk to it: a great one sings a story, and the big eye sings back what it has understood, an octave below everybody else. So one can hear
// whether it was right. A star sings from far away. Those who are one sing at the same time, and the shape of what they know is played dot by dot, line by line and face by face
import { BEAT, known } from "./sim.mjs"; import { TIMES } from "./sound-times.js"; import { bigEye } from "./lab.mjs";

const DEEP = 36, CHORD = [0, 4, 7, 12];          // the note that the voice of the big eye begins on; and how those who are one sing together
const BOX = [[0, 2, 4, 2, 5, 4, 2, 0], [4, 2, 0, 2, 4, 7, 5, 4], [0, 4, 2, 5, 4, 7, 5, 9], [7, 5, 4, 2, 4, 2, 0, 2], [0, 0, 4, 4, 5, 5, 4, 2], [2, 4, 5, 7, 9, 7, 5, 4], [5, 4, 2, 0, 2, 0, 2, 4]];          // what is on the roller of the music box, a turn for each day
export function voices(e, s, H){
  const { o, x, own, home, tones, says, called, noteOf, near, deg, tuneOf, rootOf, sung, side } = H, B = bigEye(s), at = side(s, B.x), who = id => known(s, id), mid = (e, k = .6) => Math.round(60 + (noteOf(e) - 60) * k), all = ids => ids.map(who).filter(Boolean);
  const big = (page, t, v) => page ? tuneOf(page, DEEP, t).map(q => ({ ...q, s:"sing2", v, x:at })) : [], sings = (e, page, t, v, more = {}) => page ? tuneOf(page, rootOf(e), t).map(q => ({ ...q, s:"sing" + e.iris, v, x, ...more })) : [], bells = (list, t, v, gap = BEAT / 2, px = x) => list.map((d, i) => ({ s:"ting", n:deg(72, d), t:t + i * gap, v, x:px })), bubbles = (n, t, v, gap = .09) => Array.from({ length:n }, (_, i) => ({ s:"bloop" + (1 + i % 3), n:deg(60, i % 7), t:t + i * gap, v, x }));
  const hey = (v, t = 0) => ({ s:"hello", t, v, x:at }), together = (ids, v, long = 1.6) => all(ids).map((q, i) => ({ s:"sing" + q.iris, n:near(TIMES["sing" + q.iris][2] + CHORD[i % 4] - (i > 1 ? 12 : 0), tones), t:.03 * i, v, x, cut:long * BEAT }));
  switch (e.type){
    /* ---- the great one and the big eye ---- */
    case "choice": return [{ s:"morning", n:50, v:.34, x }, ...bells([0, 2, 4, 7], BEAT, .15)];
    case "chosen": return e.down ? [{ s:"whoom", n:43, v:.4, x }, { s:"yawn", n:TIMES.yawn[2] - 9, t:3 * BEAT, v:.3, x:at }] : [{ s:"tada", v:.34, x }];
    case "shows": return [...sings(o, e.page, BEAT, .34)];
    case "guess": return big(e.page, 0, .46);
    case "unlike": return [{ s:"hm", n:45, v:.5, x:at }, { s:"huh", n:home - 2, t:.5, v:.26, x }];
    case "alike": return [{ s:"aha", n:45, v:.5, x:at }, { s:"aha", n:home, t:.16, v:.34, x }, { s:"ting", n:79, t:.5, v:.16, x }];
    case "understood": return [{ s:"grand", v:.5, x:at * .5 }, ...bells([0, 2, 4, 5, 7], BEAT, .15, BEAT / 4)];
    case "tells": return [{ s:"sing" + o.iris, n:deg(rootOf(o), e.i * 2 % 7), v:.16, x, cut:.5 * BEAT }, { s:"ting", n:deg(67, e.i % 10), t:.5 * BEAT, v:.12, x:at }];
    case "told": return [{ s:"grand", t:.2, v:.44, x:at }, { s:"yawn", n:TIMES.yawn[2] - 9, t:4 * BEAT, v:.26, x:at }];
    case "starlight": { const g = e.star && who(e.star.id); return [...bells([5, 7], 0, .1, .2), ...(g ? sings(g, e.page, BEAT, .2, { far:true, x:0 }) : []), ...big(e.page, 4.5 * BEAT, .32)]; }
    case "starread": return [...bells([0, 2, 4, 5, 7, 9], 0, .14, BEAT / 4, at), { ...hey(.44, 2 * BEAT) }];
    case "wise": return [{ s:"grand", v:.5, x:at * .5 }, hey(.6, 4 * BEAT)];
    /* ---- its class ---- */
    case "calls": return [hey(e.first ? .6 : .36)];
    case "class": { if (!e.two) return []; const l = all(e.ids).slice(0, 2); if (l.length < 2) return [{ s:"sing2", n:DEEP + 7, t:BEAT, v:.3, x:at, cut:BEAT }, { s:"sing2", n:DEEP + 12, t:2 * BEAT, v:.3, x:at, cut:BEAT }]; return [...[0, 1].map(i => ({ s:"sing" + l[i].iris, n:near(TIMES["sing" + l[i].iris][2] + 4 * i, tones), t:(1 + i) * BEAT, v:.22, x:at + (i - .5) * .2, cut:.8 * BEAT })), ...[0, 1].map(i => ({ s:"sing" + l[i].iris, n:near(TIMES["sing" + l[i].iris][2] + 4 * i, tones), t:4 * BEAT + .03 * i, v:.26, x:at + (i - .5) * .2, cut:1.8 * BEAT })), { s:"mwah", n:60, t:6 * BEAT, v:.3, x:at }]; }
    case "reads": return e.again ? [{ s:"giggle", n:home, v:.28, x }] : [...bells([7], 0, .1, 0, at), ...big(e.page, .25 * BEAT, .24), ...sings(o, e.page, 2.25 * BEAT, .24)];
    case "classout": return [{ s:"mwah", n:48, v:.34, x:at }];
    case "able": return [{ s:"aha", n:home, t:.3 * (e.id % 4), v:.24, x }, { s:"ting", n:84, t:.3 * (e.id % 4) + .2, v:.1, x }];
    case "pairable": return bells([0, 4, 2, 5], 2 * BEAT, .12, BEAT / 2, at);
    case "bigeye": return e.asleep ? [{ s:"yawn", n:TIMES.yawn[2] - 9, v:.4, x:at }] : e.wise ? [hey(.5)] : [{ s:"hm", n:43, v:.5, x:at }];
    case "wish": return [says(o, .36, x), ...(e.comes ? [hey(.3, BEAT)] : [{ s:"hm", n:45, t:BEAT, v:.34, x:at }])];
    case "dips": return [...bells([9, 7, 5], 0, .09, BEAT / 4), { s:"sing" + e.iris, n:near(TIMES["sing" + e.iris][2], tones), t:BEAT, v:.14, x, far:true, cut:1.5 * BEAT }];
    /* ---- two who are one, or three, or four ---- */
    case "unite": return [{ s:"wrap", v:.3, x }, ...all(e.ids).map((q, i) => ({ s:called(q), n:near(noteOf(q), tones), half:0, t:(1.5 + i / 2) * BEAT, v:.46, x })), { s:"mwah", n:60, t:(2 + e.n / 2) * BEAT, v:.34, x }, ...bells([0, 2, 4, 7].slice(0, e.n), (2 + e.n / 2) * BEAT, .13, BEAT / 4)];
    case "odds": { const a = who(e.one), z = who(e.other); return e.why === "ways" ? [0, 1, 2, 3].map(i => ({ s:"hm", n:near(mid(i % 2 ? z : a) + (i % 2 ? -5 : 4), tones), t:i * BEAT, v:.22, x })) : e.why === "alone" ? [{ s:"aww", n:mid(a), v:.26, x }, { s:"huh", n:mid(z), t:2 * BEAT, v:.2, x }] : [{ s:"huh", n:mid(a), v:.22, x }, { s:"huh", n:mid(z) - 3, t:1.5 * BEAT, v:.2, x }]; }
    case "parted": return [{ s:"apart", v:.3, x }];
    case "steady": return [...together(e.ids, .24, 2.6), ...bells([0, 4, 7], BEAT, .11, BEAT / 4)];
    case "aged": return [{ s:"yawn", n:48, t:4 * BEAT, v:.24, x }];
    case "tug": return all(e.ids).map((q, i) => ({ s:"swim" + q.cap, n:near(noteOf(q) - 7, tones), t:.04 * i, v:.07, x }));
    case "hop": return [{ s:"jet", n:46, v:.16 + .1 * e.power, x }];
    case "duet": return all(e.ids).flatMap((q, i) => sung(q, .1, x, i % 2 * 2 * BEAT));
    case "brood": return [{ s:"bloop1", n:near(60, tones), v:.2, x }, { s:"bloop2", n:near(67, tones), t:BEAT / 2, v:.2, x }, { s:"giggle", n:62, t:BEAT, v:.3, x }];
    case "spotted": return all(e.ids).map((q, i) => ({ s:"see", n:near(mid(q) + 2, tones), t:.09 * i, v:.2, x }));
    case "pangs": return all(e.ids).slice(0, 3).map((q, i) => ({ s:"whimper", n:mid(q), t:i * .22, v:.24, x }));
    case "goes": return [{ s:"rise", v:.36, x }, ...all(e.ids).flatMap((q, i) => sung(q, .15, x, (1 + i % 2 * 2) * BEAT))];
    case "ascend": return bells([5, 7, 9, 10].slice(0, 2 + e.n % 3), 0, .13, BEAT / 2).map(q => ({ ...q, air:true }));
    /* ---- what lies in the sand ---- */
    case "bottle": return [{ s:"splash", v:.3, x }, { s:"plop", n:64, t:.3, v:.3, x }, ...bubbles(4, .6, .12)];
    case "curious": return [{ s:e.sent ? "aha" : "hm", n:home + 2, v:e.sent ? .32 : .22, x }];
    case "peers": return [{ s:"hm", n:home, v:.3, x }];
    case "thing": return [{ s:"open", n:e.found ? 72 : 62, v:.2, x:0 }];
    case "notnow": return [{ s:"huh", n:home - 4, v:.24, x }];
    case "shut": return [{ s:e.why === "little" || e.why === "who" ? "huh" : "aww", n:home - 4, v:.26, x }];
    case "find": return [{ s:"tada", v:e.first ? .5 : .24, x:x * .4 }, ...({ stereo:all(e.ids).map((q, i) => ({ s:"see", n:near(mid(q), tones), t:(2 + i / 4) * BEAT, v:.26, x })), prism:bells([0, 2, 4], 2 * BEAT, .18), ring:[{ s:"blow", n:58, t:2 * BEAT, v:.34, x }, ...bubbles(6, 2.8 * BEAT, .16)] }[e.key] || [])];
    case "plays": return BOX[e.k % BOX.length].flatMap((d, i) => [{ s:"ting", n:near(deg(72, d), tones), t:i * BEAT, v:.13, x }, ...(i % 2 ? [] : [{ s:"ting", n:near(deg(60, d - 2), tones), t:(i + .5) * BEAT, v:.09, x }])]);
    case "colours": return bells([0, 2, 4], 0, .16, BEAT / 4);
    case "blows": return [{ s:"blow", n:56, v:.3, x }, ...bubbles(5, .5, .14), ...(o ? [{ s:"whee", n:home - 5, t:BEAT, v:.3, x }] : [])];
    // it says who it is, and somebody in the mirror says the same
    case "self": return [{ s:"hm", n:home, v:.3, x }, { s:"aha", n:home, t:BEAT, v:.4, x }, says(o, .5, x, { t:2 * BEAT }), says(o, .3, x, { t:3.5 * BEAT, far:true }), ...(e.first ? bells([0, 2, 4, 5, 7], 4 * BEAT, .13, BEAT / 4) : [])];
    case "shape": { const q = e.page, v = e.again && !e.first ? .6 : 1, out = []; let t = .2; for (let i = 0; i < q.n; i++, t += .16) out.push({ s:"ting", n:deg(60, i), t, v:.2 * v, x }); for (let i = 0; i < Math.min(8, q.lines); i++, t += .12) out.push({ s:"ting", n:deg(67, i), t, v:.14 * v, x:x + .1 }); for (let i = 0; i < Math.min(8, q.faces); i++, t += .1) out.push({ s:"ting", n:deg(79, i), t, v:.1 * v, x:x - .1 }); return e.again ? out : [...out, { s:"see", n:home, t:t + .1, v:.34, x }, ...(q.holes ? [{ s:"blow", n:60, t:t + .4, v:.18, x }] : [])]; }
    // and when it is a picture of whoever looks at it, somebody far away blows a horn
    case "me": return [{ s:"see", n:home, v:.36, x }, says(o, .5, x, { t:1.5 * BEAT }), { s:"aha", n:home, t:3 * BEAT, v:.42, x }, { s:"toot", t:6 * BEAT, v:.3, far:true }];
    /* ---- the one who leaves ---- */
    case "exit": return [says(o, .5, x), { s:"aha", n:home, t:BEAT, v:.36, x }, ...sung(o, .22, x, 2 * BEAT)];
    case "bubbles": return bubbles(9, 0, .15, .22);
    case "pops": return [{ s:"pop", n:72, v:.46, x }, { s:"aww", n:home - 5, t:.5, v:.3, x }];
    case "wraps": return bubbles(14, .3, .15, .36);
    case "holds": return [{ s:"open", n:67, v:.34, x }, { s:"tada", t:.5, v:.4, x }, { s:"giggle", n:home, t:2.5 * BEAT, v:.3, x }];
    // first a hand that feels about, and then the other one. It pulls, and its hands slip
    case "reaches": return [{ s:"plip", n:67, v:.2, x:.3 }, { s:"hm", n:home, t:BEAT, v:.26, x:.3 }];
    case "slap": return [{ s:"slap", n:[50, 52, 53][e.i], v:.5, x:.3, air:true }, { s:"plip", n:near(70, tones), t:.16, v:.1, x:.3 }];
    case "peeps": return [{ s:"hup", n:near(50, tones), v:.5, x:.3, air:true }, { s:"see", n:home, t:1.2 * BEAT, v:.34, x:.3, air:true }];
    case "slips": return [{ s:"skid", v:.4, x:.3, air:true }, { s:"huh", n:home + 2, t:.2, v:.4, x:.3, air:true }]; case "falls": return [{ s:"splash", v:.46, x:.3 }, { s:"plop", n:50, t:.08, v:.34, x:.3 }, ...bubbles(8, .2, .14), { s:"hmpf", n:home, t:1.6 * BEAT, v:.4, x:.3 }];
    case "clings": return [{ s:"slap", n:55, v:.44, x:.3, air:true }, { s:"aha", n:home, t:.12, v:.3, x:.3, air:true }];
    case "haul": return [{ s:"hup", n:near(50 + 3 * e.i, tones), v:.6, x:.3, air:true }, { s:"slap", n:48 + 2 * e.i, t:.36, v:.34, x:.3, air:true }, { s:"bass", n:[43, 45, 48][e.i], v:.34, x:.1, air:true }];
    case "flops": return [{ s:"plop", n:48, v:.5, x:.25, air:true }, { s:"dunk", n:43, t:.03, v:.4, x:.25, air:true }, { s:"twang", n:45, t:.1, v:.3, x:.35, air:true }]; case "shakes": return [{ s:"brr", n:home, t:.05, v:.34, x:.2, air:true }, ...Array.from({ length:7 }, (_, i) => ({ s:"plip", n:near(60 + (i * 5) % 13, tones), t:.06 + i * .07, v:.13, x:.2 + .1 * (i % 3), air:true }))];
    // it calls its own name once more, and those who are awake call back
    case "waves": return [says(o, .4, .2, { t:.1, air:true }), ...all(e.ids).map((q, i) => says(q, .32, side(s, q.x), { t:(1.25 + .75 * i) * BEAT }))];
    case "pad": return [{ s:"slap", n:e.i % 2 ? 53 : 48, v:.3, x:.2, air:true }, { s:"bass", n:[43, 48, 50, 48][e.i % 4], v:.28, x:0, air:true }, { s:"hup", n:near(55 + 2 * (e.i % 2), tones), t:BEAT / 2, v:.14, x:.2, air:true }];
    case "rolls": return [{ s:"boing", n:55, v:.34, x:.2, air:true }, { s:"huh", n:home + 3, t:.12, v:.4, x:.2, air:true }]; case "runs": return [{ s:"giggle", n:home, v:.36, x:.2, air:true }, { s:"whee", n:home - 3, t:BEAT, v:.34, x:.2, air:true }];
    case "roll": return [{ s:"boing", n:near(52 + e.i % 4 * 2, tones), v:.17, x:.15, air:true }, { s:"bass", n:[43, 48, 50, 48][e.i % 4], v:.26, x:0, air:true }, ...(e.i === 2 ? [{ s:"toot", v:.4, x:.2, air:true }] : [])];
    case "leaps": return [{ s:"whee", n:home, v:.4, x:.1, air:true }, { s:"crash", n:57, t:2.6 * BEAT, v:.3, x:.1, air:true }];
  }
  return [];
}
