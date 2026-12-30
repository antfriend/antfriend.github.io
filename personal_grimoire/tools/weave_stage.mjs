// The seventeen shots of WEAVE, drawn: "The Star in the Leviathan's Eye", a space opera, one animated SVG
// for each part of the song and one of the cast, written into stage/weave/. Their times, and the moments
// they share with the sound effects, are in tools/weave_times.mjs.
//
//   node tools/weave_stage.mjs            write the files
//   node tools/weave_stage.mjs --check    exit 1 if any file differs from what this would write
//
// Every iris is red, but the giant's, which is a stained-glass window. A shot with something in it that a
// player may make a link of says where it is in <metadata>: { links:[{ to, label, at:[[t, x, y, r], ...] }] }.
import path from "node:path"; import { fileURLToPath } from "node:url";
import { W, H, INK, f, f1, music, D, defs, R, kf, g, at, snap, glide, shown, pulse, loop, starPath, HEART, eye, grad, sky, sea, stars, focus, streaks, shout, flash, jolt, camera, frame, run } from "./stage.mjs";
import { PAINT } from "../../toot_toot_toons/aquarium/art.js";
import { ROUNDS, SHOTS as TIMES, CUE as Q } from "./weave_times.mjs";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "stage", "weave");
const ink = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const cos = (a, r = 1) => r * Math.cos(a * Math.PI / 180), sin = (a, r = 1) => r * Math.sin(a * Math.PI / 180);
const SEA = PAINT[1], LAB = PAINT[3];
const many = (n, fn) => Array.from({ length:n }, (_, i) => fn(i)).join("");

/* ---------- the glass ------------------------------------------------------------- */
const PANES = ["#e8344a", "#ffb52e", "#2f7de0", "#25b07a", "#8b45d6", "#ff7a2e", "#22b8cf", "#f0508f"];
// a rose window: petals round lights round a middle, leaded in ink
function rose(r, lead = r * .055){
  const petal = (n, a, b, off, k) => many(n, i => { const q = 360 / n, m = i * q + off, l = m - q / 2, h = m + q / 2, c = (a + b) / 2;
    return `<path d="M${f1(cos(m, a))} ${f1(sin(m, a))}Q${f1(cos(l, c))} ${f1(sin(l, c))} ${f1(cos(m - q * .3, b))} ${f1(sin(m - q * .3, b))}A${f1(q * b / 115)} ${f1(q * b / 115)} 0 0 1 ${f1(cos(m + q * .3, b))} ${f1(sin(m + q * .3, b))}Q${f1(cos(h, c))} ${f1(sin(h, c))} ${f1(cos(m, a))} ${f1(sin(m, a))}Z" fill="${PANES[(i * k + n) % 8]}"/>`; });
  return `<circle r="${f1(r)}" fill="#3a2a8a" stroke="${INK}" stroke-width="${f1(lead * 1.6)}"/><g stroke="${INK}" stroke-width="${f1(lead)}" stroke-linejoin="round">` + petal(12, r * .5, r * .84, 0, 1) + many(12, i => `<circle cx="${f1(cos(i * 30 + 15, r * .82))}" cy="${f1(sin(i * 30 + 15, r * .82))}" r="${f1(r * .085)}" fill="${PANES[(i * 3 + 1) % 8]}"/>`) +
    `<circle r="${f1(r * .55)}" fill="#5a1f6a"/>` + petal(8, r * .16, r * .47, 22.5, 3) + "</g>";
}

/* ---------- the cast -------------------------------------------------------------- */
// The Leviathan is an eyeball of the Eyequarium, a diver grown as big as it gets, in that game's own paint
const HULL = SEA.skin, BELLY = SEA.dark, CUP = SEA.light;
/* The frill round the neck of a ball of 100, `S` degrees to each side of straight down, in `n` scallops. */
function frill(P, n, S){
  const out = (a, k) => `${f1(sin(a, 100 * k))} ${f1(cos(a, 100 * k))}`, scallops = many(n, i => { const z = -S + 2 * S * (i + 1) / n; return `Q${out(z - S / n, 1.44)} ${out(z, 1.21)}`; });
  return g(loop("transform:scale(1)", "transform:scale(1.035)", 1.8), `<path d="M${out(-S - 5, .8)}L${out(-S, 1.21)}${scallops}L${out(S + 5, .8)}Z" fill="${P.skin}" ${ink(8)}/><path d="${many(n - 1, i => { const a = -S + 2 * S * (i + 1) / n; return `M${out(a, 1.05)}L${out(a, 1.17)}`; })}" ${ink(5)} style="stroke:${P.dark}"/>`);
}
/* What is behind its ball of 100: the ears it swims with, up, and the frill round its neck, down. As in
   toot_toot_toons/aquarium/art.js, but the frill goes further round, for here one looks it in the face. */
function body(turn = 0){
  const ear = s => `<g transform="translate(${s * 66} -58) scale(${s} 1)">` + g(loop("transform:rotate(12deg)", "transform:rotate(34deg)", 1.25), `<path d="M-8 18C16-56 88-88 112-50C126-16 80 34-8 36Z" fill="${HULL}" ${ink(8)}/><path d="M22 0Q46-42 86-44" fill="none" stroke="${CUP}" stroke-width="9" stroke-linecap="round" opacity=".75"/>`) + "</g>";
  return `<g transform="rotate(${turn})">` + ear(-1) + ear(1) + frill(SEA, 8, 112) + "</g>";
}
// the Homunculus is one too, a small one, green like one of its parents and with the eye of the other. Two of its arms are for work, and the rest hang down
const hang = () => [[-38, 40], [38, -40], [-20, 20], [20, -20], [0, 0]].map(([x, a], i) => at(x, 92, tentacle(5, 13, 26, 8, a > 0 ? -7 : a < 0 ? 7 : 0, 9, 2.4, i * .21, i % 2 ? 1 : -1, i < 2 ? LAB.dark : LAB.skin, LAB), ` rotate(${90 + a})`)).join("");
const WORKS = `<path d="M-6-17C30-14 54-2 80-14C92-20 88-34 102-34C118-33 118-10 100 3C70 24 30 20-6 17Z" fill="${LAB.skin}" ${ink(8)}/>` + [[36, 5, 6], [56, 5, 5], [76, 1, 4.2], [93, -8, 3.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${LAB.light}" stroke="${LAB.dark}" stroke-width="1.8"/>`).join("");
const SCOPE = { iris:["#fff", "#fff", "#fff", INK], irisR:60, art:rose(60), skin:"#c08a3e", hair:INK, limbs:false, brow:false };
const CAST = {
  STAR:{ iris:["#fff2e2", "#ff8d6e", "#ee3a2a", "#8a0f14"], skin:"#ffdc6a", hair:"#c8791a", limbs:false, brow:false,
    behind:`<path d="${starPath(5, 212, 128)}" fill="#ffe27a" stroke="#ffe27a" stroke-width="46" stroke-linejoin="round"/><path d="${starPath(5, 212, 128)}" fill="#ffc53d" stroke="#ffc53d" stroke-width="22" stroke-linejoin="round"/>` },
  LEVIATHAN:{ iris:SEA.iris, irisR:58, skin:HULL, hair:BELLY, limbs:false, brow:false, behind:() => body() },
  SIDE:{ iris:SEA.iris, irisR:58, skin:HULL, hair:BELLY, limbs:false, brow:false, behind:() => body(90) },
  SCOPE, ROBOT:{ ...SCOPE, skin:"#8f9bb0" },
  HOMUNCULUS:{ iris:SEA.iris, skin:LAB.skin, hair:"#e9e4f5", browY:-70, legs:false, arm:WORKS,
    behind:() => hang() + frill(LAB, 5, 60),
    wear:`<path d="M-92-46Q-134-60-128-96Q-150-120-112-134Q-104-170-66-150Q-44-186-14-158Q18-190 42-156Q80-172 92-136Q138-132 122-96Q138-62 92-46Q84-78 52-92Q0-112-52-92Q-84-78-92-46Z" fill="#e9e4f5" ${ink(7)}/><path d="M-78-112Q-60-134-36-122M14-132Q40-140 60-120" fill="none" stroke="#b9aede" stroke-width="7" stroke-linecap="round"/><path d="M-42 94L0 110L42 94Q48 116 40 138L0 120L-40 138Q-48 116-42 94Z" fill="#e2293f" ${ink(6)}/><circle cy="115" r="10" fill="#e2293f" ${ink(5)}/>` },
};

/* ---------- time ------------------------------------------------------------------ */
// the notes of a shot, in its own time
function tune(s){
  const r = ROUNDS[s.round], m = music(r.sheet, r.groove, Array.isArray(r.bpm) ? r.bpm : Array(8).fill(r.bpm), true, r.bars[0] - s.from, 8), out = {};
  for (const k of ["lead", "crew", "bass", "bar"]) out[k] = m[k].filter(t => t > -.05 && t < s.D - .3).map(t => Math.max(0, t));
  return out;
}
const smooth = x => x * x * (3 - 2 * x), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
// a move through keys [t, [values]], smooth from each to the next, and the same move as keyframes
const path_ = keys => t => { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const [a, x] = keys[i], [b, y] = keys[i + 1], u = smooth(clamp((t - a) / (b - a))); return x.map((v, j) => v + (y[j] - v) * u); };
const drawn = (fn, step = .2) => { const fr = []; for (let t = 0; t < D; t += step) fr.push([t, fn(t)]); fr.push([D, fn(D)]); return kf(fr.filter(([, v], i) => !i || i === fr.length - 1 || v !== fr[i - 1][1] || v !== fr[i + 1][1])); };
const p4 = x => String(+(+x).toFixed(4));
/* The camera: [how close, x, y], (x, y) what it looks at. `where` turns a point of the set into one of the picture. */
const look = (s, x, y) => `transform:translate(${W / 2}px,${H / 2}px) scale(${p4(s)}) translate(${p4(-x)}px,${p4(-y)}px)`;
const dolly = (keys, inner) => { const fn = path_(keys); return g(drawn(t => look(...fn(t))), inner); };
let LINKS = [];
const link = (to, label, keys, [x, y, r], from = 0, until = D) => { const fn = path_(keys), pts = []; const one = t => { const [s, cx, cy] = fn(t); pts.push([t, W / 2 + s * (x - cx), H / 2 + s * (y - cy), r * s].map(v => +v.toFixed(1))); }; for (let t = from; t < until; t += .5) one(t); one(until); LINKS.push({ to, label, at:pts }); };
// drawn as it is in its first moment, whatever the time
const ice = inner => `<g class="ice">${inner}</g>`;
// loops that come round whole at the end of the shot
const whole = d => D / Math.max(1, Math.round(D / d));

/* ---------- the sets --------------------------------------------------------------- */
// fixed stars: the same ones in every shot that looks at the sky
const SKY = (() => { let q = 4242; const u = () => (q = q * 16807 % 2147483647) / 2147483647; return Array.from({ length:80 }, () => { const a = u() * 360, r = Math.sqrt(u()); return [320 + cos(a, r * 306), 180 + sin(a, r * 168), .7 + u() * 1.5, .25 + u() * .6 * (1.15 - r)]; }); })();
const night = () => `<rect x="-900" y="-900" width="2440" height="2160" fill="${INK}"/>`;
const points = () => [0, 1].map(k => g(loop("opacity:1", "opacity:.45", whole(3 + k)), SKY.filter((_, i) => i % 2 === k).map(([x, y, r, o]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" opacity="${f(o)}"/>`).join(""), 'fill="#ffeede"')).join("");
const glow = (id, r, stops) => { if (!defs.some(d => d.includes(`id="${id}"`))) defs.push(`<radialGradient id="${id}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("")}</radialGradient>`); return `<circle r="${r}" fill="url(#${id})"/>`; };
const starlight = r => glow("starlight", r, [[0, "#ffe9a0", .85], [.35, "#ff9a5a", .38], [.7, "#c8406a", .13], [1, INK, 0]]);
// the Star, at a radius of `r` for the ball
const STAR0 = { lid:.1, low:.56, mood:-9, blush:1, look:[0, -.1], pupil:1.15 };
function star(x, y, r, poses, m, o = {}){
  const notes = m ? m.lead : [], k = r / 58;
  const rings = notes.map(t => g(kf([[0, "transform:scale(.4);opacity:0"], [t, "transform:scale(.4);opacity:0"], [t + .06, "transform:scale(.45);opacity:.8"], [Math.min(D, t + 1.5), "transform:scale(1);opacity:0"], [D, "transform:scale(1);opacity:0"]]), `<circle r="172" fill="none" stroke="#ffe9a0" stroke-width="4"/>`)).join("");
  const rays = g(kf([[0, "transform:rotate(0deg)"], [D, `transform:rotate(${Math.max(1, Math.round(D / 28)) * 90}deg)`]]), many(8, i => `<path d="M${f1(cos(i * 45 - 5, 62))} ${f1(sin(i * 45 - 5, 62))}L${f1(cos(i * 45, i % 2 ? 168 : 128))} ${f1(sin(i * 45, i % 2 ? 168 : 128))}L${f1(cos(i * 45 + 5, 62))} ${f1(sin(i * 45 + 5, 62))}Z"/>`), 'fill="#ffd968" opacity=".42"');
  return at(x, y, starlight(175) + rings + rays + eye("STAR", 0, 0, 58, poses, { sing:notes, hop:o.hop ?? 7, blinks:o.blinks || [], move:o.move }), ` scale(${p4(k)})`);
}
// the first picture, and the last
const firstPicture = (m, poses, o) => points() + star(320, 180, 58, poses, m, o);
const glint = (x, y, s = 1, tint = "#fff8d8") => at(x, y, g(loop("transform:scale(.7) rotate(0deg)", "transform:scale(1.15) rotate(20deg)", 1.1), `<path d="M0-26Q3-3 26 0Q3 3 0 26Q-3 3-26 0Q-3-3 0-26Z" fill="${tint}"/>`), ` scale(${f(s)})`);
// the Moon: plaster, craters, and no face. The only eye it ever has is the one that comes out of it.
const CRATERS = [[-96, -84, 22], [-134, 2, 17], [-70, 104, 28], [24, 138, 17], [22, -138, 19], [-30, -116, 9], [-38, 14, 34], [-76, -26, 11], [6, 84, 13], [-14, -58, 15], [-118, 62, 10], [92, -82, 12]];
const moon = (x, y, r) => at(x, y, glow("moonlight", 330, [[0, "#fff2c8", .5], [.55, "#e8c88a", .22], [1, INK, 0]]) + `<circle r="184" fill="#f1e6c0" ${ink(8)}/><path d="M184 0A184 184 0 0 1-120 140A200 200 0 0 0 150-106A184 184 0 0 1 184 0Z" fill="#c9b47e" opacity=".75"/>` +
  CRATERS.map(([a, b, c]) => `<ellipse cx="${a}" cy="${b}" rx="${c}" ry="${f1(c * .86)}" fill="#d3c090" stroke="#a8935c" stroke-width="5"/><path d="M${f1(a - c * .6)} ${f1(b - c * .1)}Q${f1(a - c * .3)} ${f1(b - c * .62)} ${f1(a + c * .35)} ${f1(b - c * .5)}" fill="none" stroke="#b7a26a" stroke-width="4" stroke-linecap="round"/>`).join(""), ` scale(${f(r / 184)})`);
/* The telescope stands in a crater on the Moon's right, at the Moon's own scale: three tubes, the narrowest
   with its foot down in the crater, each wider one sliding out along the one before, and the widest at the
   far end with the eye in it. `outs(t)` is how far each has slid, [the wide one out of the crater, along the
   middle one, along the narrow one], each 0 to 1. No foot is ever out of the crater: FOOT is past its edge. */
const MOUTH = [92, 20], FOOT = -52, PULL = 100, BORE = 40;
function telescope(outs, end){
  const tube = (from, to, h, c) => `<path d="M${from} ${-h}H${to}V${h}H${from}Z" fill="${c}" ${ink(5)}/><path d="M${from + 4} ${-h * .5}H${to - 7}" stroke="#fff6da" stroke-width="5" opacity=".7"/><path d="M${from + 4} ${h * .62}H${to - 7}" stroke="#5a3a1c" stroke-width="6" opacity=".28"/>`;
  const band = (x, h) => `<path d="M${x} ${-h - 4}V${h + 4}" ${ink(12)}/><path d="M${x} ${-h - 3}V${h + 3}" stroke="#8d6a35" stroke-width="6"/>`;
  const go = (n, inner) => g(drawn(t => { const o = outs(t), x = -150 * (1 - o[0]) + PULL * ((n > 1 ? o[1] : 0) + (n > 0 ? o[2] : 0)); return `transform:translateX(${f1(x)}px)`; }, .1), inner);
  const narrow = tube(FOOT, FOOT + PULL + 12, 17, "#e8cf90"), middle = tube(FOOT, FOOT + PULL + 12, 27, "#d6a94e") + band(FOOT + 7, 27);
  const wide = tube(FOOT, 44, BORE, "#b98a3c") + band(FOOT + 7, BORE) + `<ellipse cx="44" rx="24" ry="${BORE + 6}" fill="#8d6a35" ${ink(6)}/><ellipse cx="46" rx="17" ry="${BORE - 3}" fill="#1c120e" ${ink(3)}/>`;
  const hole = `<ellipse rx="44" ry="50"`, k = `translate(${MOUTH[0]} ${MOUTH[1]}) rotate(12)`;
  if (!defs.some(d => d.includes('id="out"'))) defs.push(`<clipPath id="out"><path d="M0-50A44 50 0 0 0 0 50V400H900V-400H0Z"/></clipPath><linearGradient id="deep"><stop offset=".1" stop-color="#140c0a"/><stop offset=".35" stop-color="#140c0a" stop-opacity=".7"/><stop offset=".8" stop-color="#140c0a" stop-opacity="0"/></linearGradient>`);
  return `<g transform="${k}"><ellipse rx="58" ry="65" fill="#d3c090" ${ink(6)}/><path d="M-46-22Q-30-58 6-58" fill="none" stroke="#fff6da" stroke-width="6" stroke-linecap="round"/>${hole} fill="#140c0a" ${ink(5)}/><g clip-path="url(#out)">` + go(0, narrow) + go(1, middle) + go(2, wide + at(54, 0, end)) + `${hole} fill="url(#deep)"/></g><path d="M0-50A44 50 0 0 0 0 50" fill="none" ${ink(6)}/></g>`;
}
// the eye in the wide end: the ball, outline and all, is smaller than the tube
const lens = (poses, o) => eye("SCOPE", 0, 0, 32, poses, { hop:1.5, ...o });
// deep water: what is above, light coming down through it, and what rises
const water = (...c) => sky(...c);
const shafts = (op = .3, tint = "#8fdcff") => g(loop(`opacity:${f(op * .4)}`, `opacity:${f(op)}`, 5), `<path d="M150-80L40 460H190L230-80ZM330-80L290 460H430L400-80ZM500-80L560 460H700L590-80Z" fill="${tint}"/>`);
const bubbles = (n, tint = "#ffd9cc", lo = 3, hi = 9) => many(n, () => { const d = R(3.4, 7), x = R(10, 630), p = R(0, .9); const y = u => 400 - 460 * u; const fr = []; for (let i = 0; i <= 8; i++){ const u = (i / 8 + p) % 1; fr.push([d * i / 8, `transform:translate(${f1(Math.sin(u * 9) * 9)}px,${f1(y(u))}px);opacity:${u < .08 || u > .92 ? 0 : .8}`]); }
  const wrap = d * (1 - p); fr.push([wrap - .01, `transform:translate(0px,${f1(y(1))}px);opacity:0`], [wrap, `transform:translate(0px,${f1(y(0))}px);opacity:0`]); return at(x, 0, g(kf(fr.sort((a, b) => a[0] - b[0]), d), `<circle r="${f1(R(lo, hi))}" fill="none" stroke="${tint}" stroke-width="2.5"/>`)); });
const spray = (x, y, t0, n, power = 1) => many(n, i => { const a = -90 + (i / (n - 1) - .5) * 120 + R(-5, 5), v = R(150, 330) * power, r = R(4, 13), fr = [[0, "transform:translate(0,0) scale(0)"], [t0, "transform:translate(0,0) scale(0)"]]; for (let k = 1; k <= 8; k++){ const q = k * .2; fr.push([t0 + q, `transform:translate(${f1(cos(a, v) * q)}px,${f1(sin(a, v) * q + 190 * q * q)}px) scale(${f(k > 7 ? 0 : 1)})`]); } fr.push([D, "transform:translate(0,0) scale(0)"]); return at(x + R(-60, 60), y, g(kf(fr), `<circle r="${f1(r)}" fill="#e8f7ff" stroke="${INK}" stroke-width="3"/>`)); });
const bolt = (x, times) => g(shown(times.map(t => [t, t + .34]), "opacity:1", "opacity:0", .03), `<path d="M${x} -20L${x - 34} 62L${x - 6} 58L${x - 44} 140L${x + 34} 44L${x + 8} 48L${x + 40} -20Z" fill="#fff2b0" ${ink(4)}/>`);
/* A tentacle from (0, 0) towards +x: `n` joints, each bending `bend` degrees more than the last and swaying
   `sway` about that, a wave going down it once in `T` seconds. Ink, then skin, then suckers, so that no
   joint shows. The suckers are along the side `side` (1 or -1). */
function tentacle(n, len, w0, w1, bend, sway, T, phase, side = 1, fill = HULL, P = SEA){
  const w = i => w0 + (w1 - w0) * i / n, moves = Array.from({ length:n }, (_, i) => kf(Array.from({ length:13 }, (_, j) => [T * j / 12, `transform:rotate(${f1((typeof bend === "function" ? bend(i) : bend) + sway * Math.sin((j / 12 - phase - i * .11) * 2 * Math.PI))}deg)`]), T));
  const limb = pass => { const e = pass ? 0 : 5.5, us = len > 26 ? [.2, .7] : [.5], piece = i => { const a = w(i) / 2 + e, b = w(i + 1) / 2 + e;
    return g(moves[i], (pass < 2 ? `<path d="M0 ${f1(-a)}L${len} ${f1(-b)}A${f1(b)} ${f1(b)} 0 0 1 ${len} ${f1(b)}L0 ${f1(a)}A${f1(a)} ${f1(a)} 0 0 1 0 ${f1(-a)}Z" fill="${pass ? fill : INK}"/>` : us.map(u => `<circle cx="${f1(len * u)}" cy="${f1(side * w(i + u) * .24)}" r="${f1(w(i + u) * .18)}" fill="${P.light}" stroke="${P.dark}" stroke-width="1.6"/>`).join("")) + (i + 1 < n ? `<g transform="translate(${len} 0)">${piece(i + 1)}</g>` : "")); }; return piece(0); };
  return limb(0) + limb(1) + limb(2);
}
/* The Leviathan from the side, jetting to the right, ears first, with its tentacles streaming out behind it. */
const swimmer = (poses, o = {}) => { const arm = (y, a, i, back) => at(-64 - (i % 3) * 8, y, tentacle(8, 36 - (i % 3) * 3, 40, 7, a > 0 ? 1.5 : -1.5, 11, 1.6, i * .17, i % 2 ? 1 : -1, back ? BELLY : HULL), ` rotate(${180 + a})`);
  return g(loop("transform:rotate(3deg)", "transform:rotate(-3deg)", 1.6), [[-46, 24], [-14, 10], [22, -8], [52, -24]].map(([y, a], i) => arm(y, a, i, true)).join("") + [[-58, 34], [-30, 15], [6, 1], [40, -16], [62, -36]].map(([y, a], i) => arm(y, a, i + 4)).join("") +
    eye("SIDE", 12, -4, 84, poses, { hop:2, ...o })); };
/* Its tentacles from the front, round a head whose ball is 100: some behind it, and some in front, which come
   up at both sides of the eye and curl over. */
const curl = (x, y, a, side, i, k = 1, T = 4.8) => at(x, y, tentacle(16, 17, 50, 8, j => side * (j < 5 ? -3 : 15), 2.8, T, i * .23, side), ` rotate(${a}) scale(${k})`);
const arms = (T = 4.8) => curl(-262, 130, -100, -1, 0, 1.05, T) + curl(290, 120, -72, 1, 1, .9, T);
const foreArms = (T = 4.8) => curl(-172, 120, -106, -1, 2, .92, T) + curl(182, 122, -76, 1, 3, .9, T);
const rise = (x, y, r, inner) => at(x, y, inner, ` scale(${f(r / 100)})`);

/* The picture the telescope takes: the Leviathan atop the waves, gazing at the Star. */
const GAZE = { lid:.1, low:.3, look:[.55, -.6], pupil:1.3 }, LEVI = [262, 214, 100], PUPIL = [LEVI[0] + 22, LEVI[1] - 20.4];
function portrait(m, o = {}){
  const s = sea(252, "#3a3f86", "#2c3274", "#1f2560", 12, .5), up = o.gaze || [[0, GAZE]];
  return `<rect x="-80" y="-80" width="800" height="520" fill="${grad("dusk" + (o.id || ""), "#1b1640", "#3a2360", "#8a3a62", "#e07a52")}"/>` + points() + at(498, 78, starlight(175), " scale(.8)") + star(498, 78, 24, [[0, STAR0]], m, { hop:4 }) +
    s[0] + rise(...LEVI, arms()) + eye("LEVIATHAN", ...LEVI, up, { still:true, matte:true, blinks:o.blinks || [], glint:o.glint }) + rise(...LEVI, foreArms()) + s[1] + s[2] + `<path d="M430 330h136M456 346h86M446 314h104" stroke="#ffd98a" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
}

/* ---------- the giant, and what is in him ------------------------------------------------ */
const rivets = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#d5dcea" ${ink(3)}/>`).join("");
const puff = (x, y, times, dir = -1) => many(times.length * 4, i => { const t = times[i >> 2] + (i & 3) * .07, r = 9 + (i & 3) * 4; return at(x, y, g(kf([[0, "transform:scale(0);opacity:0"], [t, "transform:scale(0);opacity:1"], [t + .25, `transform:translate(${dir * 26}px,-18px) scale(1);opacity:1`], [t + 1.1, `transform:translate(${dir * (60 + (i & 3) * 12)}px,-66px) scale(1.7);opacity:0`], [D, "transform:scale(0);opacity:0"]]), `<circle r="${r}" fill="#fff" ${ink(4)}/>`)); });
// a head that is a cube, its face one eye
function giant(face, m, toots = []){
  const horn = s => `<g transform="translate(${s * 178} -46) scale(${s} 1)">` + g(pulse(toots, "transform:scale(1)", "transform:scale(1.22)", .4), `<path d="M-16-14H26Q58-20 78-54V46Q58 12 26 8H-16Z" fill="#d6a94e" ${ink(7)}/><ellipse cx="78" cy="-4" rx="13" ry="50" fill="#8d6a35" ${ink(6)}/>`) + "</g>";
  return `<path d="M-330 420Q-320 226-180 206H190Q330 226 340 420Z" fill="#5d6a84" ${ink(8)}/><path d="M-120 232H130V420H-120Z" fill="#46506a" ${ink(6)}/><text x="5" y="262" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="22" fill="#ffd968" letter-spacing="1">TOOT TOOT MOON LAB</text>` +
    `<path d="M-70 160H80V214H-70Z" fill="#3a4258" ${ink(6)}/><path d="M-66 178H76M-66 196H76" stroke="#8f9bb0" stroke-width="6"/>` + horn(-1) + horn(1) +
    `<path d="M-154-154L-112-200H196L154-154Z" fill="#c3ccdd" ${ink(8)}/><path d="M154-154L196-200V118L154 158Z" fill="#66718b" ${ink(8)}/><rect x="-154" y="-154" width="308" height="312" rx="10" fill="#8f9bb0" ${ink(9)}/><rect x="-136" y="-136" width="272" height="276" rx="8" fill="none" stroke="#b9c3d6" stroke-width="6"/>` +
    rivets([[-126, -126], [126, -126], [-126, 130], [126, 130]]) + `<path d="M20-176V-226" ${ink(12)}/><path d="M20-176V-226" stroke="#8f9bb0" stroke-width="6"/>` + at(20, -236, g(pulse(m.bass, "opacity:.55", "opacity:1", .5), `<circle r="13" fill="#ff4a3a" ${ink(5)}/>`)) + `<circle r="131" fill="#3a4258" ${ink(7)}/>` + face;
}
const beams = (r1, r2, op) => g(kf([[0, "transform:rotate(0deg)"], [D, "transform:rotate(60deg)"]]), many(12, i => `<path d="M${f1(cos(i * 30 - 5, r1))} ${f1(sin(i * 30 - 5, r1))}L${f1(cos(i * 30 - 9, r2))} ${f1(sin(i * 30 - 9, r2))}L${f1(cos(i * 30 + 9, r2))} ${f1(sin(i * 30 + 9, r2))}L${f1(cos(i * 30 + 5, r1))} ${f1(sin(i * 30 + 5, r1))}Z" fill="${PANES[i % 8]}"/>`), `opacity="${op}"`);
const blue = r => glow("blue", r, [[0, "#6ab8ff", .95], [.45, "#3a86ff", .5], [1, "#2a5cff", 0]]), breathe = () => loop("opacity:.65;transform:scale(.95)", "opacity:1;transform:scale(1.08)", 2.2);
/* A little Personal Grimoire: a globe of records on a brass foot, turning, and glowing blue. `r` is 40. */
function grimoire(x, y, s){
  const dots = many(9, i => { const lat = [-38, 24, 2, -18, 40, -4, 30, -30, 12][i], lon = i * 40, T = 9, fr = []; for (let k = 0; k <= 18; k++){ const a = lon + k * 20; fr.push([T * k / 18, `transform:translate(${f1(sin(a, 37) * cos(lat))}px,${f1(-sin(lat, 37))}px);opacity:${cos(a) > .05 ? 1 : 0}`]); } return g(kf(fr, T), `<circle r="3.4" fill="${i % 3 ? "#fff3c4" : "#ff9a8a"}"/>`); });
  const lines = many(3, i => { const fr = []; for (let k = 0; k <= 12; k++) fr.push([3 * k / 12, `transform:scaleX(${f(cos(i * 60 + k * 5, 1))})`]); return g(kf(fr, 3), `<circle r="38" fill="none" stroke="#bfe0ff" stroke-width="1.6" vector-effect="non-scaling-stroke" opacity=".8"/>`); });
  return at(x, y, g(breathe(), blue(92)) + `<path d="M-26 62H26L16 48H-16Z" fill="#b98a3c" ${ink(4)}/><path d="M-46-14A48 48 0 0 0 34 34" fill="none" ${ink(9)}/><path d="M-46-14A48 48 0 0 0 34 34" fill="none" stroke="#e8cf90" stroke-width="4"/><circle r="40" fill="#1c4fb0" ${ink(4)}/><path d="M-38-12Q0 0 38-12M-38 12Q0 26 38 12M-26-29Q0-22 26-29" fill="none" stroke="#bfe0ff" stroke-width="1.6" opacity=".8"/>` + lines + dots + `<path d="M-26-22Q-14-36 2-34" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`, ` scale(${s})`);
}
/* A little Verbalizer: knobs, a screen with an eye on it, keys, and a horn to speak through. */
function verbalizer(x, y, s, notes = []){
  const key = i => `<rect x="${-48 + i * 12}" y="16" width="11" height="22" rx="2" fill="#fff8e6" ${ink(2.5)}/>`;
  return at(x, y, g(breathe(), blue(96)) + `<path d="M30-34Q34-62 60-70L82-88V-34L62-48Q50-46 48-34Z" fill="#e8cf90" ${ink(4)}/><rect x="-58" y="-36" width="116" height="80" rx="9" fill="#2a3350" ${ink(5)}/><rect x="-48" y="-27" width="44" height="32" rx="4" fill="#0d1730" ${ink(3)}/><circle cx="-26" cy="-11" r="12" fill="#fff"/><circle cx="-26" cy="-11" r="7" fill="#e2231a"/><circle cx="-26" cy="-11" r="3" fill="${INK}"/>` +
    [8, 26, 44].map((k, i) => at(k, -18, g(loop(`transform:rotate(${-50 + i * 30}deg)`, `transform:rotate(${60 - i * 20}deg)`, 1.4 + i * .5), `<circle r="7.5" fill="#ffb02e" ${ink(3)}/><path d="M0 0V-6" ${ink(3)}/>`))).join("") + `<path d="M4 2H50" stroke="#6ab8ff" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>` + many(8, key) + g(pulse(notes, "opacity:0", "opacity:1", .16), `<rect x="-36" y="16" width="11" height="22" rx="2" fill="#6ab8ff"/><rect x="12" y="16" width="11" height="22" rx="2" fill="#6ab8ff"/>`), ` scale(${s})`);
}
const flask = (x, y, c, s = 1) => at(x, y, `<path d="M-7-44H7V-22L24 10Q28 20 16 20H-16Q-28 20-24 10L-7-22Z" fill="#dff2ff" opacity=".55"/><path d="M-15-6H15L24 10Q28 20 16 20H-16Q-28 20-24 10Z" fill="${c}"/>` + many(3, i => g(kf([[0, `transform:translate(${i * 8 - 8}px,12px);opacity:1`], [1 + i * .3, `transform:translate(${i * 6 - 6}px,-46px);opacity:0`]], 1 + i * .3), `<circle r="${3 + i}" fill="#fff" opacity=".8"/>`)) + `<path d="M-10-44H10M-7-44V-22L-24 10Q-28 20-16 20H16Q28 20 24 10L7-22V-44" fill="none" ${ink(4)}/>`, ` scale(${s})`);
// the laboratory: behind it, the back of the eye
function laboratory(m, w = [320, 112, 104]){
  const [wx, wy, wr] = w, shelf = (x, y, n, cs) => `<path d="M${x} ${y}h${n * 44 + 10}v9h-${n * 44 + 10}z" fill="#7a4a2c" ${ink(4)}/>` + many(n, i => flask(x + 27 + i * 44, y - 18, cs[i], .82));
  return `<rect x="-80" y="-80" width="800" height="520" fill="${grad("lab", "#2b2350", "#3d2c62", "#5a3560")}"/>` + many(9, i => `<path d="M${-60 + i * 95} -80V300" stroke="#1f1a3c" stroke-width="7"/>`) + rivets([[34, 40], [130, 40], [510, 40], [606, 40], [34, 210], [606, 210]]) +
    `<path d="M-80 268H720V440H-80Z" fill="${grad("floor", "#6a4a78", "#2a1d40")}" ${ink(5)}/>` + at(wx, wy, beams(wr * .9, 560, .2)) +
    at(wx, 322, `<g transform="scale(2.7 .52)" opacity=".62">` + g(kf([[0, "transform:rotate(0deg)"], [D, "transform:rotate(45deg)"]]), rose(98, 2)) + "</g>") +
    at(wx, wy, `<circle r="${wr + 15}" fill="#8d6a35" ${ink(7)}/><circle r="${wr + 5}" fill="#3a4258" ${ink(4)}/>` + g(loop("opacity:1", "opacity:.86", 3), rose(wr)) + `<circle r="${f1(wr * .17)}" fill="#fff6d8" ${ink(4)}/>` + rivets(Array.from({ length:12 }, (_, i) => [f1(cos(i * 30, wr + 10)), f1(sin(i * 30, wr + 10))]))) +
    shelf(18, 118, 3, ["#ff6a5a", "#ffb52e", "#c04ae0"]) + shelf(18, 200, 3, ["#25b07a", "#ff7ab0", "#ff8a3a"]) + `<path d="M474 78H626V206H474Z" fill="#46506a" ${ink(5)}/>` + [[500, 106], [540, 106], [580, 106]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff3d6" ${ink(4)}/>` + at(x, y, g(loop("transform:rotate(-60deg)", "transform:rotate(70deg)", 1.1 + i * .6), `<path d="M0 3V-11" stroke="#c8102e" stroke-width="3.5" stroke-linecap="round"/>`))).join("") +
    many(10, i => g(loop("opacity:1", "opacity:.2", .7 + i * .23, "steps(1,end)"), `<rect x="${488 + (i % 5) * 25}" y="${138 + (i > 4 ? 26 : 0)}" width="16" height="16" rx="3" fill="${PANES[i % 8]}" ${ink(2.5)}/>`)) + `<path d="M474 230H400V300M626 190H690" fill="none" ${ink(15)}/><path d="M474 230H400V300M626 190H690" fill="none" stroke="#d6a94e" stroke-width="8"/>`;
}
const table = y => `<path d="M-90 ${y}H730V${y + 26}H-90Z" fill="#9c5a30" ${ink(6)}/><path d="M-90 ${y + 26}H730V460H-90Z" fill="#6b3a22" ${ink(5)}/>`;
const musicNotes = (x, y, times, tints = PANES) => times.map((t, i) => at(x, y, g(kf([[0, "transform:translate(0,0) scale(0);opacity:0"], [t, "transform:translate(0,0) scale(0);opacity:1"], [t + .15, "transform:translate(6px,-16px) scale(1);opacity:1"], [Math.min(D, t + 1.5), `transform:translate(${20 + (i * 37) % 80}px,-150px) scale(1.1) rotate(${i % 2 ? 18 : -18}deg);opacity:0`], [D, "transform:translate(0,0) scale(0);opacity:0"]]), `<path d="M0 0V-26L16-32V-6" fill="none" stroke="${tints[i % 8]}" stroke-width="4"/><ellipse cx="-5" rx="7" ry="5" fill="${tints[i % 8]}"/><ellipse cx="11" cy="-6" rx="7" ry="5" fill="${tints[i % 8]}"/>`))).join("");
const says = (x, y, w, h, lines, tail, spans, size = 23) => at(x, y, g(kf([[0, "transform:scale(0)"], ...spans.flatMap(([a, b]) => [[a, "transform:scale(0)"], [a + .12, "transform:scale(1.08)"], [a + .2, "transform:scale(1)"], [b - .1, "transform:scale(1)"], [b, "transform:scale(0)"]]), [D, "transform:scale(0)"]]), `<path d="${tail}" fill="#fffdf4" ${ink(6)}/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="24" fill="#fffdf4" ${ink(6)}/><path d="${tail}" fill="#fffdf4"/>` + lines.map((l, i) => `<text y="${f1((i - (lines.length - 1) / 2) * size * 1.2 + size * .35)}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${size}" fill="${INK}">${l}</text>`).join("")));

/* ---------- the shots ------------------------------------------------------------------- */
const ACTS = {
"star":["A star with a great red eye floats in the dark, singing for the joy of giving light", m => {
  const b = m.bar;
  return night() + firstPicture(m, [[0, STAR0], [b[1], { look:[-.4, -.35], low:.6 }], [b[2], { look:[.4, -.35], tear:1 }], [b[3], { lid:.3, low:.74, look:[0, 0], tear:0 }], [D - .7, STAR0]]) + many(3, i => at([92, 560, 520][i], [78, 100, 286][i], g(shown([[1.4 + i * 3.6, 2.4 + i * 3.6]], "opacity:1", "opacity:0", .3), glint(0, 0, .7)))); }],

"pulling-back":["The picture draws back from the Star: the Moon drifts in, and the sea comes up below", m => {
  const go = (a, b) => drawn(t => { const u = smooth(clamp(t / (D - .6))); const [x, y, s] = a.map((v, i) => i === 2 ? v * (b[i] / v) ** u : v + (b[i] - v) * u); return `transform:translate(${f1(x)}px,${f1(y)}px) scale(${p4(s)})`; });
  const s = sea(262, "#3a3f86", "#2c3274", "#1f2560", 10, .5), b = m.bar;
  return night() + g(go([0, 0, 1], [70, 26, .78]), points()) + g(kf([[0, "opacity:0"], [D * .35, "opacity:0"], [D * .9, "opacity:1"], [D, "opacity:1"]]), `<rect x="-80" y="-80" width="800" height="520" fill="${grad("dusk", "#1b1640", "#3a2360", "#8a3a62", "#e07a52")}"/>` + at(478, 84, starlight(175)) + points()) +
    g(go([320, 180, 1], [478, 84, .34]), star(0, 0, 58, [[0, STAR0], [b[1], { look:[.3, -.3] }], [b[2], { low:.66, look:[-.5, .4] }]], m)) + g(go([-800, 330, 2.3], [168, 128, .56]), moon(0, 0, 184)) +
    g(drawn(t => `transform:translateY(${f1(210 * (1 - smooth(clamp((t - 2.5) / (D - 3.4)))))}px)`), s.join("") + `<path d="M424 318h108M440 334h76M432 302h92" stroke="#ffd98a" stroke-width="4" stroke-linecap="round" opacity=".5"/>`); }],

"down":["Down through the waves, past the light and the fish, to where something enormous is asleep", m => {
  const y = path_([[0, [0]], [.35, [30]], [1.4, [330]], [D - 1.5, [1010]], [D, [1040]]]), s = sea(262, "#3a3f86", "#2c3274", "#1f2560", 10, .5);
  const fish = (x, yy, k, d, dir) => at(x, yy, g(kf([[0, `transform:translateX(${-dir * 260}px)`], [d, `transform:translateX(${dir * 420}px)`]], d), `<g transform="scale(${dir * k} ${k})"><path d="M-30 0L-52-15V15Z" fill="#e8734a" ${ink(4)}/><ellipse rx="34" ry="19" fill="#ff9a5a" ${ink(4)}/><circle cx="16" cy="-3" r="9" fill="#fff" ${ink(3)}/><circle cx="18" cy="-3" r="5" fill="#c8102e"/><circle cx="19" cy="-3" r="2" fill="${INK}"/></g>`));
  return g(drawn(t => `transform:translateY(${f1(-y(t)[0])}px)`, .15), `<rect x="-80" y="-80" width="800" height="520" fill="${grad("dusk", "#1b1640", "#3a2360", "#8a3a62", "#e07a52")}"/>` + points() + at(478, 84, starlight(175)) + star(478, 84, 19.7, [[0, { ...STAR0, low:.66, look:[-.5, .4] }]], m) + moon(168, 128, 103) + s[0] + s[1] + s[2] +
      `<rect x="-80" y="372" width="800" height="1240" fill="${grad("deepening", "#2a5a9a", "#1c4078", "#122a58", "#0c1838", "#090f26")}"/><path d="${many(9, i => `${i ? "" : "M-80 372"}q44-26 88 0`)}V390H-80Z" fill="#8fdcff" opacity=".45"/>` + g(loop("opacity:.14", "opacity:.34", 4), `<path d="M160 372L40 1000H190L240 372ZM340 372L300 1100H430L410 372ZM500 372L560 1000H680L590 372Z" fill="#8fdcff"/>`) +
      many(3, i => fish(300, 560 + i * 34, .8 - i * .12, 7 + i, 1)) + many(2, i => fish(320, 830 + i * 40, 1 - i * .3, 8 + i * 2, -1)) +
      at(150, 1240, tentacle(9, 38, 54, 9, j => j < 4 ? 5 : -24, 4, 5.5, .1, -1, "#16264c"), " rotate(196)") + at(500, 1236, tentacle(9, 40, 54, 9, j => j < 4 ? -6 : 24, 4, 5.5, .5, 1, "#16264c"), " rotate(-20)") + `<path d="M-80 1420V1300C20 1290 90 1190 240 1176C420 1160 520 1250 720 1290V1500H-80Z" fill="#16264c" ${ink(8)}/><path d="M120 1330Q300 1256 500 1330" fill="none" stroke="#0c1838" stroke-width="13" stroke-linecap="round"/>` + many(6, i => at(20 + i * 122, 1396, g(loop("transform:rotate(-7deg)", "transform:rotate(7deg)", 3 + i * .3), `<path d="M0 30Q-26-30 4-82Q28-126 6-168Q-26-118-22-76Q-46-30-14 30Z" fill="#7a2a4a" ${ink(5)}/>`)))) +
    g(shown([[.5, D]], "opacity:1", "opacity:0", .4), bubbles(26)) + g(kf([[0, "opacity:0"], [.32, "opacity:0"], [.42, "opacity:.9"], [1, "opacity:0"], [D, "opacity:0"]]), `<rect width="640" height="360" fill="#dff4ff"/>`); }],

"leviathan":["The Leviathan, face to face. A lid the size of a house drags itself open on an eye like an ember", m => {
  const b = m.bar, o = Q.opens;
  return camera([[0, [1.3, 0, 10]], [o, [1.22, 0, 8]], [b[2], [1, 0, 0]], [D, [1.05, 0, 0]]], jolt([o + 1.2], water("#142c5c", "#0c1a3c", "#070d22") + shafts(.2) +
    eye("LEVIATHAN", 320, 204, 138, [[0, { lid:1, low:.62 }], [o - 1.4, { lid:.9, low:.5 }], [o - .5, { lid:.72, low:.35 }], [o + .4, { lid:.5, low:.2, look:[-.6, .1] }], [o + 1.2, { lid:.14, low:0, look:[0, 0], pupil:.7 }], [b[2], { look:[-.8, .1], pupil:1 }], [b[2] + 1.6, { look:[.8, .1] }], [b[3], { look:[.25, -.9], lid:.04 }], [b[3] + 1.6, { pupil:1.5, mood:-14, lid:0 }]], { sing:m.bass, hop:4, blinks:[b[2] + .9, b[3] + .9] }) + g(glide([[0, 120], [o + 1.2, 110], [b[2] + 1, 0], [D, 0]], y => `transform:translateY(${f1(y)}px)`), rise(320, 204, 132, foreArms(D / 2))) + bubbles(18), 9)) + focus(320, 180, 250, "#ff9a8a", [[o + 1.2, o + 2.2]], .4) + shout(548, 74, .5, "?", [b[3] + .1], 2, "#ffe9a0"); }],

"through-the-water":["Through the Leviathan's own eyes: the underside of the sea, and a star breaking up and joining again in it", m => {
  const b = m.bar, clear = path_([[0, [1]], [b[1], [.9]], [b[2], [.45]], [b[3], [.12]], [D, [.05]]]);
  // the Star in slices, each going its own way with the water, until it nearly holds still
  const slices = many(11, i => { const y = -99 + i * 18; defs.push(`<clipPath id="sl${i}"><rect x="-200" y="${y}" width="400" height="18.6"/></clipPath>`); return g(drawn(t => { const c = clear(t)[0]; return `transform:translateX(${f1(Math.sin(t * 1.9 + i * .95) * 40 * c + Math.sin(t * 3.1 + i * 2.1) * 15 * c)}px) scaleX(${f(1 + c * .5 * Math.sin(t * 1.3 + i))})`; }, .15), `<g clip-path="url(#sl${i})"><path d="${starPath(5, 88, 46)}" fill="#ffe27a" stroke="#fff3c4" stroke-width="9" stroke-linejoin="round"/><circle r="36" fill="#fffdf4"/><circle r="20" fill="#ee3a2a"/><circle r="9" fill="${INK}"/></g>`); });
  const lid = (k, up) => g(snap(k, v => `transform:translateY(${f1(up ? -40 + 250 * v : 400 - 300 * v)}px)`, .28), up ? `<path d="M-120-260H760V20Q320 -120-120 20Z" fill="${HULL}" ${ink(10)}/><path d="M-60 -34Q320-160 700-34" fill="none" stroke="${BELLY}" stroke-width="12"/>` : `<path d="M-120 0Q320 132 760 0V300H-120Z" fill="${HULL}" ${ink(10)}/>`);
  const lids = [[0, .62], [.6, .24], [b[1] - .5, .24], [b[1] - .3, 1.1], [b[1], .2], [b[2] - .3, 1.1], [b[2], .1], [b[3], .02]];
  return g(loop("transform:translate(-7px,-4px) rotate(-.8deg)", "transform:translate(7px,5px) rotate(.8deg)", 6), water("#9fdcf0", "#4a9ac8", "#1f5a98", "#12306a") + at(320, 128, g(loop("transform:scale(1)", "transform:scale(1.12)", 1.82), glow("diffuse", 260, [[0, "#fff6d0", .95], [.3, "#ffd98a", .5], [1, "#ffd98a", 0]]))) +
      many(4, i => g(kf([[0, `transform:translateX(${-i * 30}px)`], [6 + i, `transform:translateX(${-i * 30 - 160}px)`]], 6 + i), `<path d="M-100 ${20 + i * 46}${many(12, () => "q40-16 80 0t80 0")}" fill="none" stroke="#fff" stroke-width="${7 - i}" opacity="${f(.5 - i * .1)}"/>`)) + g(loop("opacity:.2", "opacity:.45", 3.6), `<path d="M300 130L60 460H220ZM330 130L290 460H400ZM350 130L470 460H620Z" fill="#fff3c4"/>`) + at(320, 128, slices) +
      many(7, i => at(180 + i * 48, 90 + (i * 53) % 110, g(shown([[(i * 1.9) % (D - 1.5), (i * 1.9) % (D - 1.5) + 1.1]], "opacity:1", "opacity:0", .3), glint(0, 0, .6)))) + bubbles(14, "#ffffff", 4, 12)) + lid(lids, true) + lid(lids.map(([t, v]) => [t, v > 1 ? v : v * .8]), false); }],

"longing":["The Leviathan's face, close. It has seen the light, it is moved, and it begins to rise", m => {
  const b = m.bar;
  return camera([[0, [1.12, 0, 0]], [b[1], [1.32, 0, -6]], [b[2], [1.34, 0, -6]], [D, [1.02, 0, 0]]], water("#2f6aa4", "#1c4078", "#0c1a3c") + shafts(.42, "#ffe9b0") + at(320, -10, glow("above", 260, [[0, "#fff0b8", .7], [1, "#ffd98a", 0]])) +
    g(glide([[0, 0], [b[2] + 1, 0], [D, -22]], y => `transform:translateY(${f1(y)}px)`), eye("LEVIATHAN", 320, 214, 136, [[0, { lid:.05, look:[0, -.8], pupil:1.4 }], [b[0] + 2, { mood:-16, low:.2, tear:1 }], [b[1], { fx:"star", blush:1, tear:0, lid:.1 }], [b[1] + 2.2, { fx:"heart", low:.4 }], [b[2], { fx:"", pupil:1.5, mood:-20, tear:1, low:.28 }], [b[2] + 2.4, { tear:0, lid:.7, low:.5, mood:0 }], [b[2] + 3, { lid:0, low:0, mood:22, pupil:.9, look:[0, -.9] }]], { sing:m.lead, hop:5, blinks:[] }) + rise(320, 214, 132, foreArms(D / 3))) + glint(250, 118, .8) + glint(404, 134, .5) + g(shown([[b[2] + 2.6, D]], "opacity:1", "opacity:0", .5), bubbles(34, "#ffe9dc", 3, 12)) + bubbles(8)) + g(shown([[b[2] + 3, D]], "opacity:1", "opacity:0", .4), g("", streaks("#dff4ff", .35), 'transform="rotate(90 320 180) translate(0 0)"')); }],

"the-rising":["From far off: the Leviathan charges up out of the dark with everything it has", m => {
  const b = m.bar, up = [[0, [30, 352]], [b[1], [190, 268]], [b[2], [300, 206]], [b[3], [330, 176]], [D, [470, -60]]], fn = path_(up);
  return jolt(b, `<g>${water("#6ab8dc", "#2f78b4", "#1c4482", "#0c1a3c")}</g>` + g(glide([[0, .15], [D, 1]], o => `opacity:${f(o)}`), at(470, -20, glow("above", 330, [[0, "#fff6d0", .95], [.4, "#ffd98a", .45], [1, "#ffd98a", 0]]))) + shafts(.4, "#ffe9b0") + g("", streaks("#e8f8ff", .55, 30, .4), `transform="rotate(-38 320 180) scale(1.5) translate(-110 -60)"`) + bubbles(30, "#ffffff", 3, 11) +
    g(drawn(t => { const [x, y] = fn(t), [x2, y2] = fn(Math.min(D, t + .3)); return `transform:translate(${f1(x)}px,${f1(y)}px) rotate(${f1(-26 - 12 * smooth(clamp((t - b[3]) / 2)))}deg) scale(${f(.72 + .16 * Math.sin(t * .6))})`; }, .15), swimmer([[0, { mood:26, lid:.24, look:[.7, -.3] }], [b[1], { fx:"flame", lid:.1 }], [b[2], { fx:"", mood:30, vein:1, pupil:.8 }], [b[3], { fx:"star", vein:0, lid:0, mood:14 }]], { sing:m.crew }))) + focus(400, 90, 190, "#fff", [[b[1], b[1] + 1.2], [b[3], D]], .45) + g(shown([[D - .5, D]], "opacity:1", "opacity:0", .45), `<rect width="640" height="360" fill="#fff"/>`); }],

"atop-the-waves":["It breaks the surface in thunder and spray, and comes to rest atop the waves, with nothing now between it and the Star", m => {
  const b = m.bar, t0 = Q.breach, s = sea(258, "#3a3f86", "#2c3274", "#1f2560", 26, 1.2), T = [t0 + .1, 3.3, 6.3, 9.3];
  const ride = drawn(t => { const q = t - t0, y = q < 0 ? 330 : q < 1.7 ? 330 - 352 * Math.sin(Math.min(1, q / 1.05) * Math.PI / 2) + (q > .9 ? 32 * smooth((q - .9) / .8) : 0) : 10 + 13 * Math.sin((q - 1.7) * 1.7) + 26 * Math.exp(-(q - 1.7) * 1.6) * Math.cos((q - 1.7) * 6) - 26 * Math.exp(-(q - 1.7) * 9); return `transform:translateY(${f1(y)}px) rotate(${f1(q < 1.7 ? -5 * Math.sin(clamp(q / 1.7) * Math.PI) : 3.4 * Math.sin((q - 1.7) * 1.2))}deg)`; }, .1);
  return camera([[0, [1, 0, 0]], [b[1], [1, 0, 0]], [b[2], [1.14, 40, -26]], [D, [1.2, 50, -34]]], jolt([t0, t0 + .2, 3.3, 6.3], `<rect x="-80" y="-80" width="800" height="520" fill="${grad("dusk", "#120e30", "#3a2360", "#8a2f56", "#d8603c")}"/>` + points() + bolt(90, [T[0], T[2]]) + bolt(590, [T[1], T[3]]) + star(498, 78, 28, [[0, { lid:0, low:0, pupil:.5, look:[-.6, .6] }], [b[1], { ...STAR0, look:[-.7, .6] }], [b[2], { low:.62, blush:1 }]], m) +
    s[0] + at(262, 214, g(ride, rise(0, 0, 96, arms(D / 3)) + eye("LEVIATHAN", 0, 0, 96, [[0, { mood:30, lid:.2, fx:"star" }], [t0 + 1.8, { fx:"", mood:0, lid:0, pupil:.6, look:[.3, -.3] }], [b[1] + 1, { look:[.55, -.6], pupil:1.2 }], [b[2], { mood:-16, tear:1, pupil:1.45, low:.2 }], [b[3], { fx:"heart", blush:1, tear:0, low:.4, mood:0 }]], { sing:m.bass, hop:4, blinks:[b[1] + .6, b[2] + 1.6] }) + rise(0, 0, 96, foreArms(D / 3)))) + s[1] + spray(262, 262, t0, 34, 1.15) + spray(262, 250, t0 + 1.6, 16, .7) + s[2], 11)) + focus(262, 170, 200, "#fff", [[t0, t0 + 1.3]], .7) + flash(T, "#fff2d8", .6) + g(kf([[0, "opacity:1"], [.35, "opacity:0"], [D, "opacity:0"]]), `<rect width="640" height="360" fill="#fff"/>`); }],

"the-crater":["The Moon in close-up. From one of its craters a brass telescope slides out, one tube after another", m => {
  const S = Q.stages, pop = 9.3, outs = t => S.map(a => smooth(clamp((t - a) / 1.15)));
  // it springs out along the tube, and never swells past the end of it
  const end = g(drawn(t => { const q = t - pop; return `transform:translateX(${f1(q < 0 ? -14 : 16 * Math.exp(-3.4 * q) * Math.sin(15 * q))}px) scale(${f(q < 0 ? .01 : 1 - Math.exp(-14 * q))})`; }, .06), lens([[0, { lid:.1 }], [pop + .6, { look:[.8, .2] }], [pop + 1.7, { look:[-.6, -.6] }], [pop + 2.6, { look:[.7, .6] }]], { blinks:[pop + 1.4] }));
  return camera([[0, [1, -30, 0]], [S[1], [1, 0, 0]], [S[2], [1, 34, 8]], [pop, [1.12, 84, 24]], [D, [1.16, 96, 32]]], jolt(S.map(t => t + 1.2), night() + points() + stars(30) + star(560, 56, 17, [[0, STAR0]], m) + moon(196, 184, 214) + rise(196, 184, 100 * 214 / 184, telescope(outs, end)), 3) + S.map((t, i) => shout(404 + i * 52, 88 + i * 8, .42, ["CLICK", "CLACK", "CLUNK"][i], [t + 1.15], .9, "#fff36b")).join("")); }],

"astonishment":["The eye at the end of the telescope, face to face: it hunts this way and that, and then it sees", m => {
  const t0 = Q.sees;
  return camera([[0, [1, 0, 0]], [t0, [1.05, 0, 0]], [t0 + .3, [1.34, 0, 0]], [t0 + 3.4, [1.4, 0, 0]], [D, [1.12, 0, 0]]], jolt([t0 + .4], night() + points() + `<path d="M-80 352Q320 250 720 352V460H-80Z" fill="#f1e6c0" ${ink(8)}/><g fill="#d3c090" stroke="#a8935c" stroke-width="5"><ellipse cx="110" cy="332" rx="40" ry="12"/><ellipse cx="540" cy="336" rx="52" ry="13"/></g><ellipse cx="320" cy="322" rx="74" ry="17" fill="#d3c090" ${ink(6)}/><ellipse cx="320" cy="322" rx="56" ry="11" fill="#140c0a" ${ink(4)}/>` +
    g(drawn(t => { const q = t - t0, h = q > 0 && q < 4 ? 0 : 1; return `transform:translate(320px,324px) rotate(${p4(h * 10 * Math.sin(t * 1.5))}deg) translate(-320px,${f1(-324 + (q > .3 && q < 1.6 ? 3 * Math.sin(q * 60) : 0))}px)`; }, .08), `<path d="M303 326V296H337V326Q320 334 303 326Z" fill="#e8cf90" ${ink(6)}/><path d="M292 304L286 266H354L348 304Z" fill="#d6a94e" ${ink(6)}/><path d="M270 278L240 200H400L370 278Z" fill="#b98a3c" ${ink(7)}/><path d="M289 303H351" ${ink(12)}/><path d="M289 303H351" stroke="#8d6a35" stroke-width="5"/><circle cx="320" cy="156" r="122" fill="#8d6a35" ${ink(9)}/><circle cx="320" cy="156" r="107" fill="#1c120e" ${ink(6)}/>` + rivetsAt(320, 156, 114.5, 12) +
      eye("SCOPE", 320, 156, 95, [[0, { lid:.3, low:.2, look:[-.9, 0] }], [2, { look:[.9, -.2] }], [3.6, { look:[-.8, .5], lid:.45, mood:14 }], [5.1, { look:[.1, .5], lid:.3 }], [t0 - .5, { lid:.95 }], [t0 - .2, { lid:.3 }], [t0, { lid:0, low:0, pupil:.3, look:[0, .15], mood:0, sweat:1 }], [t0 + 1.6, { pupil:1.5 }], [t0 + 3, { sweat:0, tear:1, low:.24, blush:1 }], [11, { tear:0, lid:.4, low:.36, pupil:.8 }]], { hop:4, sing:[t0, t0 + .55], blinks:[] })) + `<path d="M264 322A56 11 0 0 0 376 322L394 322A74 17 0 0 1 246 322Z" fill="#d3c090"/><path d="M264 322A56 11 0 0 0 376 322M246 322A74 17 0 0 0 394 322" fill="none" ${ink(5)}/>`, 12)) + focus(320, 160, 200, "#fff", [[t0, t0 + 2.4]], .75) + shout(112, 82, .8, "!!", [t0 + .1], 2.4, "#fff36b") + shout(530, 84, .7, "WOW", [t0 + .6], 2.2, "#fff"); }],

"the-snapshot":["Through the telescope: the Leviathan on the water, gazing at the Star. A click, a blink, and the moment is kept", m => {
  const c = Q.click, bl = Q.blink, find = path_([[0, [1.7, 470, 110]], [2, [1.5, 470, 90]], [4.4, [1.35, 262, 206]], [6, [1.04, 320, 180]], [c, [1, 320, 180]], [D, [1, 320, 180]]]);
  const lids = snap([[0, 0], [bl, 1], [bl + .34, 0]], v => `transform:translateY(${f1(-250 + 252 * v)}px)`, .09), lids2 = snap([[0, 0], [bl, 1], [bl + .34, 0]], v => `transform:translateY(${f1(250 - 252 * v)}px)`, .09);
  defs.push(`<radialGradient id="tube" r=".5"><stop offset=".8" stop-color="#0b0716" stop-opacity="0"/><stop offset="1" stop-color="#0b0716" stop-opacity=".8"/></radialGradient>`);
  const print = `<rect x="-14" y="-14" width="668" height="430" rx="5" fill="#fffaf0" ${ink(6)}/><g clip-path="url(#frame)">${ice(portrait(null, { id:"b" }))}</g>`;
  const live = g(kf([[0, "opacity:1"], [bl + .1, "opacity:1"], [bl + .11, "opacity:0"], [D, "opacity:0"]]), g(drawn(t => look(...find(t))), portrait(m, { gaze:[[0, { ...GAZE, lid:.14 }], [5, { ...GAZE, low:.36 }]] })) + `<path fill-rule="evenodd" d="M-100-100H740V460H-100ZM320 6A174 174 0 1 0 320 354A174 174 0 1 0 320 6Z" fill="#0b0716"/><circle cx="320" cy="180" r="174" fill="url(#tube)"/><circle cx="320" cy="180" r="174" fill="none" stroke="#8d6a35" stroke-width="10"/><path d="M320 14V40M320 320V346M154 180H180M460 180H486M306 180H334M320 166V194" stroke="#ffd98a" stroke-width="3" opacity=".8"/>` + many(24, i => `<path d="M${f1(320 + cos(i * 15, 166))} ${f1(180 + sin(i * 15, 166))}L${f1(320 + cos(i * 15, i % 6 ? 159 : 152))} ${f1(180 + sin(i * 15, i % 6 ? 159 : 152))}" stroke="#ffd98a" stroke-width="2"/>`));
  return `<rect width="640" height="360" fill="#0b0716"/>` + g(kf([[0, "opacity:0"], [bl + .1, "opacity:0"], [bl + .11, "opacity:1"], [D, "opacity:1"]]), `<rect width="640" height="360" fill="#241a3c"/>` + points() + at(320, 172, g(drawn(t => `transform:scale(${f(.9 - .16 * smooth(clamp((t - bl) / 4)))}) rotate(${f1(-3 * smooth(clamp((t - bl) / 4)))}deg)`), at(-320, -190, print))) + many(16, i => at((i * 97) % 640, 30 + (i * 61) % 300, g(loop("opacity:.2;transform:translateY(0)", "opacity:.9;transform:translateY(-7px)", 3 + i % 4), `<circle r="${1.5 + i % 3}" fill="#ffe9a0"/>`)))) + live +
    g(lids, `<path d="M-60-60H700V180Q320 250-60 180Z" fill="#c08a3e" ${ink(9)}/>`) + g(lids2, `<path d="M-60 420H700V180Q320 250-60 180Z" fill="#a87630" ${ink(9)}/>`) + flash([c + .42], "#fffbe8", 1) + shout(120, 292, .62, "KA-CHICK", [c + .5], 1.7, "#fff36b", "#e2293f"); }],

"down-the-tube":["The telescope folds back into the Moon, and we go in after it, down the brass, towards coloured light", m => {
  const S = Q.slides, in_ = 7.6, k = 214 / 184, outs = t => [2, 1, 0].map(i => 1 - smooth(clamp((t - S[i]) / 1.15)));
  const end = lens([[0, { fx:"star", low:.4 }], [S[0], { fx:"", look:[-.8, 0], low:.3 }], [S[1], { low:.6, blush:1 }], [S[2], { look:[0, 0] }]]);
  const outside = night() + points() + moon(196, 184, 214) + rise(196, 184, 100 * k, telescope(outs, end));
  const mx = 196 + MOUTH[0] * k, my = 184 + MOUTH[1] * k, move = t => { const u = smooth(clamp((t - 1) / 5)), v = clamp((t - 5.8) / (in_ - 5.8)); return look((1.2 + .3 * u) * 14 ** (v * v), 410 + (mx - 410) * u, 206 + (my - 206) * u); };
  // rings of brass, coming at us and by
  const rings = many(12, i => { const T = 2.4, fr = []; for (let j = 0; j <= 16; j++){ const u = (j / 16 + i / 12) % 1; fr.push([T * j / 16, `transform:scale(${f(.05 * 60 ** u)});opacity:${u < .06 ? 0 : 1}`]); } const wrap = T * (1 - i / 12); if (i) fr.push([wrap - .004, "transform:scale(3);opacity:0"], [wrap, "transform:scale(.05);opacity:0"]); return g(kf(fr.sort((a, b) => a[0] - b[0]), T), `<circle r="150" fill="none" stroke="${INK}" stroke-width="26"/><circle r="150" fill="none" stroke="${["#b98a3c", "#8d6a35", "#d6a94e"][i % 3]}" stroke-width="13"/>`); });
  const inside = `<rect width="640" height="360" fill="#4a2f1c"/>` + at(320, 180, glow("bore", 420, [[0, "#0b0716", 1], [.25, "#2a1a14", 1], [1, "#8d6a35", .4]]) + rings + g(drawn(t => `transform:scale(${p4(.05 * 34 ** clamp((t - in_) / (D - in_)) ** 1.6)}) rotate(${f1(t * 9)}deg)`), glow("rosy", 190, [[0, "#ffe9a0", .9], [1, "#ff7ab0", 0]]) + rose(100)));
  return g(kf([[0, "opacity:1"], [in_, "opacity:1"], [in_ + .01, "opacity:0"], [D, "opacity:0"]]), g(drawn(move, .1), outside)) + g(kf([[0, "opacity:0"], [in_, "opacity:0"], [in_ + .01, "opacity:1"], [D, "opacity:1"]]), g(loop("transform:translate(-5px,4px)", "transform:translate(6px,-5px)", 1.3), inside)) + g(kf([[0, "opacity:0"], [in_ - .5, "opacity:0"], [in_, "opacity:1"], [in_ + .5, "opacity:0"], [D - .5, "opacity:0"], [D, "opacity:.9"]]), `<rect width="640" height="360" fill="#0b0716"/>`); }],

"the-giant-robot":["The tube closes into a head like a great iron cube, its whole face one eye, its iris a stained-glass window. The Toot Toot Moon Lab Giant Robot", m => {
  const h = Q.home, l = Q.lit, toots = [6.67, 7.5, 8.3];
  const face = g(drawn(t => `transform:scale(${f(t < h ? 1 + 1.5 * (1 - smooth(clamp((t - .3) / (h - .3)))) : 1 - .07 * Math.exp(-6 * (t - h)) * Math.cos(20 * (t - h)))})`, .08), g(shown([[0, h]], "opacity:1", "opacity:0", .05), `<circle r="132" fill="#8d6a35" ${ink(8)}/>`) + g(shown([[l, D]], "opacity:1", "opacity:0", .3), at(0, 0, beams(130, 620, .24))) + eye("ROBOT", 0, 0, 118, [[0, { lid:.2, pupil:.8 }], [h, { lid:.9, low:.5 }], [h + .5, { lid:.6, low:.3 }], [l, { lid:0, low:0, pupil:.7 }], [5, { look:[-.4, 0], low:.2 }], [toots[0], { look:[0, -.1], lid:.3, low:.46 }], [toots[1] - .1, { lid:.2 }], [toots[1], { lid:.34 }], [toots[2], { lid:.2, low:.6, blush:1 }], [10.6, { low:.4, look:[.1, .3], pupil:.9 }]], { still:true, blinks:[5.8, 11.4] }));
  return camera([[0, [1.5, 0, -14]], [h, [1.42, 0, -14]], [l + .5, [1.1, 0, -10]], [6.4, [.74, 0, -14]], [10, [.72, 0, -14]], [D, [1.06, 0, -10]]], jolt([h, ...toots], `<rect x="-300" y="-200" width="1240" height="900" fill="${grad("cave", "#241a3c", "#4a2f5a", "#7a4a4a")}"/><path d="M-300-200H940V-60L860-20L790-90L700 10L610-70L500-40L420-96L300-50L190-100L90 0L-10-80L-120 30L-210-60L-300 20Z" fill="#1a1230" ${ink(6)}/><path d="M-300 560V380L-190 300L-130 370L-60 330V560ZM940 560V360L850 290L770 372L700 340V560Z" fill="#1a1230" ${ink(6)}/>` + at(320, 170, giant(face, m, toots) + puff(-262, -56, toots, -1) + puff(262, -56, toots, 1)), 10)) + flash([l], "#ffe9d0", .8) + shout(84, 78, .56, "TOOT", [toots[0]], .75) + shout(556, 78, .56, "TOOT", [toots[1]], .75) + shout(320, 306, .6, "TOOOT!", [toots[2]], 1.9, "#fff36b"); }],

"the-laboratory":["Inside the giant: the Toot Toot Laboratory, lit by the back of his great glass eye. The Homunculus writes in a little Personal Grimoire", m => {
  const w = Q.writes, keys = [[0, [1, 320, 180]], [4, [1.04, 320, 186]], [D, [1.3, 316, 218]]], G = [214, 236], V = [430, 246];
  link("grimoire", "Open the Personal Grimoire", keys, [G[0], G[1], 46]); link("verbalizer", "Open the Verbalizer", keys, [V[0], V[1], 54]);
  const quill = g(drawn(t => t > w && t < w + 6.5 ? `transform:translate(${f1(8 * Math.sin(t * 17))}px,${f1(4 * Math.sin(t * 29) + 5 * Math.sin(t * 2))}px)` : "transform:translate(14px,-44px)", .06), `<path d="M0 0L16-26Q34-62 58-60Q56-30 24-20Z" fill="#fff" ${ink(4)}/><path d="M0 0L38-44" ${ink(2.5)}/>`);
  return dolly(keys, laboratory(m) + eye("HOMUNCULUS", 318, 216, 44, [[0, { fx:"star", arms:[-70, -70], low:.3 }], [1.6, { arms:[-30, -75] }], [2.6, { arms:[-75, -30] }], [w, { fx:"", mood:12, look:[-.9, .3], arms:[30, 30], lid:.2 }], [w + 3, { low:.3, look:[-.9, .4] }], [w + 6.5, { fx:"star", arms:[-70, -70], mood:0, blush:1 }]], { sing:[.8, 1.1, 1.4, 2.6, 2.9, 3.2, ...m.crew.filter(t => t > w + 6.4)], hop:24 }) + table(292) + grimoire(...G, 1) + verbalizer(...V, .92, m.crew) + at(246, 222, quill)); }],

"the-homunculus":["The Homunculus, face to face, tells us what he saw, and plays it on a little Verbalizer", m => {
  const s0 = Q.says, p = Q.plays, keys = [[0, [1, 320, 180]], [s0 + 5, [1.08, 316, 178]], [p, [1.1, 350, 196]], [D, [1, 320, 180]]], G = [112, 246], V = [528, 254], b = 240 / 76 / 16;
  const riff = Array.from({ length:42 }, (_, i) => p + i * b * 1.5).filter(t => t < D - .9);
  link("grimoire", "Open the Personal Grimoire", keys, [G[0], G[1], 64]); link("verbalizer", "Open the Verbalizer", keys, [V[0], V[1], 78]);
  const jab = riff.filter((_, i) => i % 4 === 0).map((t, i) => [t, { arms:i % 2 ? [40, 10] : [40, -18] }]);
  return dolly(keys, laboratory(m, [320, 96, 122]) + eye("HOMUNCULUS", 318, 214, 80, [[0, { look:[-.6, .2], low:.2, arms:[30, 30] }], [s0, { look:[0, 0], lid:0, low:0, arms:[-40, -70] }], [s0 + 1.1, { look:[.4, -.7], pupil:1.3, arms:[-70, -40] }], [s0 + 2.4, { look:[0, 0], pupil:.7, arms:[-30, -30] }], [s0 + 3.5, { arms:[-75, -75], fx:"star" }], [s0 + 5.6, { low:.5, blush:1 }], [s0 + 7, { fx:"heart" }], [s0 + 9, { fx:"", tear:1, mood:-12, look:[.3, -.6], arms:[40, 0], low:.4 }], [p - .5, { tear:0, mood:10, look:[.9, .5], lid:.2, blush:0 }], ...jab, [D - 1.6, { look:[-.8, .4], arms:[-50, 20], low:.5, mood:0 }]], { sing:[s0, s0 + .35, s0 + .8, s0 + 1.1, s0 + 1.8, s0 + 2.15, s0 + 2.7, s0 + 3.2, s0 + 3.7, s0 + 3.95, s0 + 4.2, s0 + 5.6, s0 + 5.85, s0 + 6.1, ...riff.filter((_, i) => i % 2 === 0)], hop:12 }) + table(300) + grimoire(...G, 1.4) + verbalizer(...V, 1.35, riff) + musicNotes(590, 150, riff.filter((_, i) => i % 3 === 0))) +
    says(318, 62, 470, 78, ["I saw star light reflected", "in the eye of the Leviathan!"], "M-18 30L4 74L26 30Z", [[s0, s0 + 9]], 25); }],

"the-record":["Through the Homunculus's own eyes: his arms turn the grimoire, it stops at one record, and the record opens on the picture", m => {
  const a = Q.spins, b = Q.finds, o = Q.opens2, e = Q.enters, C = [320, 176], RR = 138, turn = t => t < a ? 0 : t > b ? 1 : 1 - (1 - (t - a) / (b - a)) ** 1.7, lon0 = t => 640 * (1 - turn(t));
  link("grimoire", "Open the Personal Grimoire", [[0, [1, 320, 180]], [D, [1, 320, 180]]], [...C, RR], 0, o - .3);
  const recs = Array.from({ length:30 }, (_, i) => [i * 137.5 % 360, -56 + (i * 53) % 112]).filter(([l, q]) => Math.abs(q) > 9 || (l > 24 && l < 336)), dot = (l, q, inner) => g(drawn(t => { const x = l + lon0(t); return `transform:translate(${f1(sin(x, RR * .96) * cos(q))}px,${f1(-sin(q, RR * .96))}px) scale(${f(Math.max(.1, cos(x)))},1);opacity:${cos(x) > .04 ? 1 : 0}`; }, .16), inner);
  const card = (w, fill) => `<rect x="${-w}" y="${-w * .7}" width="${2 * w}" height="${f1(1.4 * w)}" rx="2.5" fill="${fill}" stroke="${INK}" stroke-width="1.8"/>`;
  const globe = at(...C, g(breathe(), blue(250)) + `<circle r="${RR}" fill="${grad("orb", "#3a86e8", "#1c4fb0", "#102a70")}" ${ink(7)}/>` + [-60, -30, 0, 30, 60].map(q => `<ellipse cy="${f1(-sin(q, RR))}" rx="${f1(cos(q, RR))}" ry="${f1(cos(q, RR) * .001 + 1)}" fill="none" stroke="#bfe0ff" stroke-width="1.6" opacity=".5"/>`).join("") + many(6, i => g(drawn(t => `transform:scaleX(${f(cos(i * 30 + lon0(t), 1))})`, .1), `<circle r="${RR}" fill="none" stroke="#bfe0ff" stroke-width="1.8" vector-effect="non-scaling-stroke" opacity=".55"/>`)) +
    recs.map(([l, q], i) => dot(l, q, card(9, i % 3 ? "#fff3d6" : "#ffc7ba"))).join("") + dot(0, 0, g(shown([[b, D]], "opacity:1", "opacity:0", .2), glow("found", 40, [[0, "#fff6c0", 1], [1, "#ffd968", 0]])) + card(13, "#ffe27a")) + `<path d="M-92-78Q-52-122 4-120" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".5"/>`);
  const hand = s => g(drawn(t => { const u = t > a && t < b ? Math.sin((t - a) * 3.1) * (1 - turn(t) * .8) : 0, away = smooth(clamp((t - b - 1.5) / 1.6)); return `transform:translate(${f1(320 + s * (196 + 150 * away) + u * 22 * s)}px,${f1(268 + away * 130 - u * 10)}px) rotate(${f1(s * (-24 + u * 14))}deg)`; }, .1), `<g transform="scale(${s} 1)"><path d="M96 210C84 124 44 62-14 42C-52 28-76-8-58-34C-44-52-18-42-24-22C-28-10-20-6-6-6C74 0 150 74 206 210Z" fill="${LAB.skin}" ${ink(8)}/>` + [[-47, -14, 6], [-37, 6, 7], [-18, 21, 8.5], [8, 33, 10], [36, 52, 11.5], [62, 80, 13], [84, 116, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${LAB.light}" stroke="${LAB.dark}" stroke-width="2.5"/>`).join("") + "</g>");
  // the record, in the globe's own page: its address, his note, and the picture, which fills the picture
  const PW = .5, PX = 160, PY = 122, grow = t => { const u = smooth(clamp((t - o + .2) / 2.4)), v = smooth(clamp((t - e + .4) / 4.6)); if (!v) return `transform:translate(${f1(C[0] + (320 - C[0]) * u)}px,${f1(C[1] + (180 - C[1]) * u)}px) scale(${p4(.04 * 25 ** u)}) translate(-320px,-180px)`;
    const s = (1 / PW) ** v; return `transform:translate(${p4(PX / (1 - PW) * (1 - s))}px,${p4(PY / (1 - PW) * (1 - s))}px) scale(${p4(s)})`; };   // about the one point that is where it should be all the way
  const page = `<rect x="70" y="26" width="500" height="308" rx="12" fill="#f6e8c4" ${ink(6)}/><text x="96" y="58" font-family="Consolas,monospace" font-size="15" fill="#8a5a2a">@LAT-33LON-26 | a sighting</text><text x="320" y="86" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-weight="700" font-size="20" fill="#5e0618">I saw star light reflected</text><text x="320" y="110" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-weight="700" font-size="20" fill="#5e0618">in the eye of the Leviathan!</text>` + `<rect x="${PX - 5}" y="${PY - 5}" width="${640 * PW + 10}" height="${360 * PW + 10}" fill="#fffaf0" ${ink(4)}/>` + at(PX, PY, `<g clip-path="url(#frame)">${ice(portrait(null))}</g>`, ` scale(${PW})`);
  return camera([[0, [1, 0, 0]], [b, [1, 0, 0]], [o, [1.16, 0, -4]], [o + 2.4, [1, 0, 0]], [D, [1, 0, 0]]], laboratory(m, [320, 60, 150]) + `<rect x="-80" y="-80" width="800" height="520" fill="${INK}" opacity=".45"/>` + globe + hand(-1) + hand(1)) + g(shown([[o - .2, D]], "opacity:1", "opacity:0", .12), g(drawn(grow, .1), page)); }],

"into-the-eye":["The picture comes alive. In a twinkle of the Leviathan's eye the Star is there, singing, and we go in and in until there is nothing else", m => {
  const K = .08, z0 = 6.6, z1 = D - 3.4, [px, py] = PUPIL, w = Q.twinkle;
  const P = [[0, STAR0], [12, { look:[-.4, -.35], low:.6 }], [18, { look:[.4, -.35], tear:1 }], [24, { lid:.3, low:.74, look:[0, 0], tear:0 }], [z1 - .6, STAR0]];
  // in the pupil, at the eye's own scale: the first picture, whole
  const inEye = g(kf([[0, "opacity:0"], [w, "opacity:0"], [w + .5, "opacity:1"], [D, "opacity:1"]]), `<g transform="scale(${p4(K * 100 / LEVI[2])}) translate(-320 -180)">` + firstPicture({ lead:m.lead.filter(t => t < D - 6) }, P) + "</g>");
  // there, nothing shows but the first picture, so it is drawn alone: the rest, twelve times its size, is a great deal to draw
  const until = (a, b) => kf([[0, `visibility:${a ? "hidden" : "visible"}`], ...(a ? [[a, "visibility:visible"]] : []), ...(b < D ? [[b, "visibility:hidden"]] : []), [D, `visibility:${b < D ? "hidden" : "visible"}`]], D, "step-end");
  const zoom = drawn(t => { const u = smooth(clamp((t - z0) / (z1 - z0))), s = (1 / K) ** u, v = (1 - 1 / s) / (1 - K); return look(s, 320 + (px - 320) * v, 180 + (py - 180) * v); }, .12);
  return `<rect width="640" height="360" fill="${INK}"/>` + g(until(0, z1 + .15), g(zoom, portrait({ lead:m.lead.filter(t => t < 14) }, { glint:inEye, gaze:[[0, GAZE], [w + .1, { ...GAZE, low:.36 }]], blinks:[2.4] }) + at(px, py, g(kf([[0, "transform:scale(0) rotate(0deg)"], [w - .1, "transform:scale(0) rotate(0deg)"], [w + .18, "transform:scale(1.5) rotate(30deg)"], [w + .5, "transform:scale(.7) rotate(50deg)"], [w + .8, "transform:scale(1.1) rotate(70deg)"], [w + 1.5, "transform:scale(0) rotate(110deg)"], [D, "transform:scale(0) rotate(110deg)"]]), `<path d="M0-44Q4-4 44 0Q4 4 0 44Q-4 4-44 0Q-4-4 0-44Z" fill="#fff8d8"/>`)))) +
    g(until(z1 + .1, D), night() + firstPicture({ lead:m.lead.filter(t => t < D - 6) }, P)); }],
};
function rivetsAt(x, y, r, n){ return rivets(Array.from({ length:n }, (_, i) => [f1(x + cos(i * 360 / n, r)), f1(y + sin(i * 360 / n, r))])); }

const SHOTS = [...TIMES.map(s => ({ file:s.file, label:ACTS[s.name][0], D:s.D, draw:() => ACTS[s.name][1](tune(s)) })),
{ file:"00-the-cast", label:"The cast: the Star, the Leviathan, the Toot Toot Moon Lab Giant Robot, its telescope and the Homunculus", D:9.6, draw(){
  const m = { lead:Array.from({ length:8 }, (_, i) => i * 1.2), bass:Array.from({ length:4 }, (_, i) => i * 2.4), crew:[] }, name = (x, y, t, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="16" fill="${c}" stroke="${INK}" stroke-width="4" paint-order="stroke">${t}</text>`;
  return night() + points() + star(108, 104, 34, [[0, STAR0], [4.8, { look:[.6, 0], low:.66 }], [7.2, STAR0]], m) + moon(560, 92, 58) + `<g transform="translate(560 92) scale(${f(-58 / 184)} ${f(58 / 184)})">${telescope(() => [1, 1, 1], lens([[0, { lid:.1 }], [2.4, { look:[.8, .2] }], [4.8, { look:[-.5, -.4], low:.3 }], [7.2, { look:[0, 0] }]]))}</g>` + sea(284, "#3a3f86", "#2c3274", "#1f2560", 8, .5)[0] + eye("LEVIATHAN", 118, 268, 46, [[0, { look:[-.2, -.8], lid:.1 }], [2.4, { fx:"heart", low:.4 }], [7.2, { fx:"", pupil:1.4 }]], { sing:m.bass, hop:4 }) + rise(118, 268, 46, foreArms()) + sea(284, "#3a3f86", "#2c3274", "#1f2560", 8, .5)[1] +
    at(322, 150, giant(eye("ROBOT", 0, 0, 118, [[0, { lid:.1 }], [2.4, { look:[-.5, .2], low:.3 }], [4.8, { look:[.5, .2] }], [7.2, { look:[0, 0], low:.5 }]], { still:true }), m, [2.4, 7.2]), " scale(.47)") + eye("HOMUNCULUS", 530, 252, 40, [[0, { arms:[-60, 20] }], [2.4, { fx:"star", arms:[-70, -70] }], [4.8, { fx:"", look:[-.8, 0], low:.4 }], [7.2, { arms:[20, -60], blush:1 }]], { sing:m.lead, hop:14 }) + name(108, 186, "THE STAR", "#ffe27a") + name(556, 178, "THE TELESCOPE", "#f1e6c0") + name(118, 335, "THE LEVIATHAN", "#a9d6ff") + name(320, 335, "THE GIANT ROBOT", "#d5dcea") + name(530, 335, "THE HOMUNCULUS", "#c4f0a4"); } }];

function drawShot(s){
  LINKS = [];
  const svg = frame(s, SHOTS.indexOf(s), CAST, "tools/weave_stage.mjs").replace("</style>", "\n.ice *{animation-play-state:paused!important;animation-delay:0s!important}</style>");
  return LINKS.length ? svg.replace(/<\/svg>\s*$/, `<metadata>${JSON.stringify({ links:LINKS })}</metadata>\n</svg>\n`) : svg;
}
export { SHOTS, drawShot, CAST };
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run(SHOTS, OUT, drawShot);
