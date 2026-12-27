// The opening and the ending of every Toot Toot Toon, drawn: a record whose label turns out to be an
// eye. Three animated SVGs, written into art/: intro, the same opening cut tall for the home globe's
// card, and outro. Their times are in tools/timing.mjs, which the sounds (tools/sounds.mjs) share.
//
//   node tools/bumpers.mjs            write the files
//   node tools/bumpers.mjs --check    exit 1 if any file differs from what this would write
import path from "node:path"; import { fileURLToPath } from "node:url";
import { INTRO, OUTRO } from "./timing.mjs";
import { INK, f, f1, D, defs, R, kf, g, at, snap, glide, shown, eye, frame, run } from "../../personal_grimoire/tools/stage.mjs";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "art"), FPS = 12;
const CREAM = "#fff3d6", RED = "#e2231a", WHITE = "#fbf6e9", VINYL = "#17131c";
const CAST = { TOOT:{ iris:["#ff8a78", "#ff2a1f", "#e00f0f", "#5a0606"], irisR:48, skin:"#f3e6cc", sleeve:"#241c2a", hair:"#241c2a", boot:RED, brow:false } };

/* ---------- time, as a hand turns it ------------------------------------------ */
// a new drawing twelve times a second, and none in between
const twos = (fn, a = 0, b = D) => { const fr = [[0, fn(a)]]; for (let i = Math.ceil(a * FPS); i / FPS <= b; i++) fr.push([i / FPS, fn(i / FPS)]); fr.push([D, fn(b)]); return kf(fr, D, "step-end"); };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => x * x * (3 - 2 * x), part = (t, a, b) => ease(clamp((t - a) / (b - a)));
const spring = (t, k = 7, w = 17) => t <= 0 ? 0 : 1 - Math.exp(-k * t) * Math.cos(w * t);    // 0, past 1, and back to it
// degrees turned by `t`: up to speed over `up` seconds, with a surge on every turn of the crank
const turned = (t, up = 1.3, speed = 210) => speed * (t < up ? t * t / (2 * up) : t - up / 2) + 9 * Math.sin(t * 11) * clamp(t / up);

/* The camera: one slow move through the whole scene, closer or wider and across, that never stops at a
   key. Keys are [time, how close, x, y], (x, y) what it looks at. Smooth, where everything else is on twos. */
function camera(keys, inner){
  const slope = (i, j) => i === 0 || i === keys.length - 1 ? 0 : (keys[i + 1][j] - keys[i - 1][j]) / (keys[i + 1][0] - keys[i - 1][0]);
  const look = t => { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const [a, b] = [keys[i], keys[i + 1]], d = b[0] - a[0], u = clamp((t - a[0]) / d), u2 = u * u, u3 = u2 * u;
    return [1, 2, 3].map(j => (2 * u3 - 3 * u2 + 1) * a[j] + (u3 - 2 * u2 + u) * d * slope(i, j) + (3 * u2 - 2 * u3) * b[j] + (u3 - u2) * d * slope(i + 1, j)); };
  const fr = []; for (let t = 0; t < D; t += .2) fr.push(t); fr.push(D);
  return g(kf(fr.map(t => { const [k, x, y] = look(t); return [t, `transform:scale(${f(k)}) translate(${f1(-x)}px,${f1(-y)}px)`]; })), inner);
}

/* ---------- letters: only the ones that are needed, so no font is -------------- */
const GLYPH = {
  T:"M-15-20H15M0-20V21", O:"M0-21C-20-21-20 21 0 21C20 21 20-21 0-21Z", N:"M-14 21V-20L14 21V-20", S:"M14-13Q10-22 0-22Q-14-22-14-11Q-14-2 0 0Q15 2 15 12Q15 22 0 22Q-12 22-15 13",
  H:"M-14-21V21M14-21V21M-14 0H14", A:"M-16 21L0-21L16 21M-9 7H9", L:"M-11-21V21H13", "'":"M1-22L-1-11", ",":"M2 19L-4 31", "!":"M0-22V5M0 21V21.4",
};
const WIDE = { "'":17, ",":19, "!":22, " ":22, L:38 };
function letters(text, spots){
  const w = [...text].map(c => WIDE[c] || 41), total = w.reduce((a, b) => a + b, 0); let x = -total / 2, d = "";
  [...text].forEach((c, i) => { const cx = spots ? spots[i] : x + w[i] / 2; x += w[i]; if (GLYPH[c]) d += `<path d="${GLYPH[c]}" transform="translate(${f1(cx)} ${i % 2 ? 1.5 : -1.5}) rotate(${i % 2 ? 2 : -2})"/>`; });
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="${INK}" stroke-width="19"><g transform="translate(3 5)">${d}</g>${d}</g><g stroke="#ffb02e" stroke-width="11.5">${d}</g><g stroke="${CREAM}" stroke-width="8.5" transform="translate(-.8 -1.4)">${d}</g></g>`;
}

/* ---------- the record ---------------------------------------------------------- */
function vinyl(turn){
  let grooves = "", marks = "";
  for (let r = 148; r < 372; r += 5.5) grooves += `<circle r="${f1(r)}" stroke="${r % 44 < 5.5 ? "#060408" : "#332b3b"}" stroke-width="${r % 44 < 5.5 ? 4 : 1.3}"/>`;
  for (let i = 0; i < 16; i++){ const r = R(152, 360), a = R(0, 6.28), b = a + R(.12, .5); marks += `M${f1(r * Math.cos(a))} ${f1(r * Math.sin(a))}A${f1(r)} ${f1(r)} 0 0 1 ${f1(r * Math.cos(b))} ${f1(r * Math.sin(b))}`; }
  const wedge = (a, b, o) => [a, a + 180].map(d => { const p = q => { const t = q * Math.PI / 180; return f1(380 * Math.cos(t)) + " " + f1(380 * Math.sin(t)); }; return `<path d="M0 0L${p(d)}L${p(d + b)}Z" fill="#cbb8e6" opacity="${o}"/>`; }).join("");
  return `<circle r="378" fill="${VINYL}"/><g fill="none">${grooves}</g>` + g(turn, `<path d="${marks}" fill="none" stroke="#8d7fa0" stroke-width="2" opacity=".7"/><path d="M150-10L372-30M-160 40L-372 78" stroke="#8d7fa0" stroke-width="1.6" opacity=".6"/>`) + wedge(-52, 26, .09) + wedge(-46, 13, .13) + wedge(30, 12, .06);
}
/* The label: white, red and a hole, each on its own scale, since they are also an eyeball, an iris and a pupil. */
function label(turn, sc){
  defs.push(`<path id="round" d="M-121 0A121 121 0 1 1 121 0A121 121 0 1 1-121 0"/>`);
  return g(sc.white, `<circle r="138" fill="${WHITE}" stroke="${INK}" stroke-width="5"/>` + g(sc.print || "", g(turn, `<text font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="14" fill="${INK}"><textPath href="#round" textLength="748">TOOT TOOT ENGINEERING ★ 78 R.P.M. ★ VERBALIZER SOUND ★ 78 R.P.M. ★ </textPath></text>`))) +
    g(sc.red, `<circle r="110" fill="${RED}" stroke="${INK}" stroke-width="4"/>` + g(turn, `<path d="M-98 0A98 98 0 0 1-40-89M98 0A98 98 0 0 1 40 89" fill="none" stroke="#ff7a63" stroke-width="4" stroke-linecap="round"/>`)) +
    g(sc.hole, `<circle r="10" fill="#050306"/>`) + (sc.shine ? g(sc.shine, `<ellipse cx="-34" cy="-38" rx="19" ry="23" fill="#fff"/>`) : "");
}
/* The arm, pivoted at the top right. `turn` is its angle from where it plays; `lift` its height off the record. */
function arm(turn, lift){
  const body = `<path d="M0 0C10 90-14 190 0 282" fill="none" stroke-linecap="round"`;
  const head = `<path d="M-13 276H13L10 330H-10Z"/>`;
  const place = inner => at(285, -150, `<g transform="rotate(33)">${g(turn, inner)}</g>`);
  return g(lift, place(`${body} stroke="#000" stroke-width="17"/><g fill="#000">${head}</g>`), 'opacity=".34"') +
    place(`${body} stroke="${INK}" stroke-width="19"/>${body} stroke="#d9c79a" stroke-width="11"/><path d="M-3 6C7 90-17 190-3 276" fill="none" stroke="#fff6da" stroke-width="3" stroke-linecap="round"/><g fill="#b98a3c" stroke="${INK}" stroke-width="5" stroke-linejoin="round">${head}<rect x="-15" y="262" width="30" height="16" rx="5"/></g><path d="M0 330V341" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-5 288H5M-5 298H5" stroke="${INK}" stroke-width="3"/><path d="M-20-44H20V-8H-20Z" fill="#8d6a35" stroke="${INK}" stroke-width="5"/>`) +
    at(285, -150, `<circle r="31" fill="#b98a3c" stroke="${INK}" stroke-width="6"/><circle r="17" fill="#e8cf90" stroke="${INK}" stroke-width="4"/>`);
}
const glove = `<path d="M-15 8Q-24-4-17-15Q-10-25 0-19Q4-29 13-23Q25-21 22-8Q28 4 17 12Q4 24-15 8Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-4-8L-2 3M7-10L7 1" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
const crank = (slide, turn) => at(-252, 112, g(slide, `<circle r="37" fill="#8d6a35" stroke="${INK}" stroke-width="6"/>` + g(turn, `<path d="${Array.from({ length:10 }, (_, i) => { const a = i * Math.PI / 5; return `M${f1(30 * Math.cos(a))} ${f1(30 * Math.sin(a))}L${f1(43 * Math.cos(a))} ${f1(43 * Math.sin(a))}`; }).join("")}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M0 0H56" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M0 0H56" stroke="#d9c79a" stroke-width="10" stroke-linecap="round"/><circle r="10" fill="#e8cf90" stroke="${INK}" stroke-width="4"/>` + at(58, 0, glove))));

/* ---------- the picture house ----------------------------------------------------- */
const RINGS = [[378, "#6d0f12"], [326, "#97160f"], [274, "#c22413"], [222, "#e24a1b"], [170, "#f5832a"], [124, "#ffbd45"], [86, "#1d2150"]];
const rings = scale => RINGS.map(([r, c], i) => g(scale(i), `<circle r="${r}" fill="${c}" stroke="${INK}" stroke-width="3"/>`)).join("");
/* Old film: it jumps in the gate, flickers, and has been through a projector or two. */
const weave = inner => g(twos(t => { const i = Math.round(t * FPS); return `transform:translate(${f1(Math.sin(i * 2.4) * .9)}px,${f1(Math.sin(i * 1.7) * 1.3 + (i % 41 === 0 ? 5 : 0))}px)`; }), inner);
function film(){
  let dust = ""; for (let i = 0; i < 9; i++){ const t0 = R(0, D - .3); dust += at(R(-300, 300), R(-170, 170), g(shown([[t0, t0 + .1]], "opacity:.8", "opacity:0", .001), i % 3 ? `<circle r="${f1(R(1.5, 4))}" fill="#120c10"/>` : `<path d="M0 0q9-14 18 2t14 5" fill="none" stroke="#120c10" stroke-width="2"/>`)); }
  defs.push(`<radialGradient id="vig" r=".62"><stop offset=".55" stop-color="#1a0c04" stop-opacity="0"/><stop offset="1" stop-color="#1a0c04" stop-opacity=".72"/></radialGradient>`);
  return dust + g(twos(t => { const i = Math.round(t * FPS); return `transform:translateX(${f1(Math.sin(i * .61) * 210)}px);opacity:${i % 7 < 3 ? .34 : 0}`; }), `<path d="M0-190V190" stroke="#fff6da" stroke-width="1.2"/><path d="M7-190V40" stroke="#120c10" stroke-width="1"/>`) +
    `<rect x="-330" y="-190" width="660" height="380" fill="#ffcf8a" opacity=".07"/><rect x="-330" y="-190" width="660" height="380" fill="url(#vig)"/>` + g(twos(t => `opacity:${[.02, .08, 0, .05, .1, .01, .06][Math.round(t * FPS) % 7]}`), `<rect x="-330" y="-190" width="660" height="380" fill="#1a0c04"/>`);
}
// the picture opens from the middle by `open`, and closes to it by `shut`
const iris = (open, close, shut) => g(twos(t => { const k = t < close ? part(t, 0, open) : 1 - part(t, close, shut); return `transform:scale(${f(.45 + 21 * k * k)})`; }), `<path fill-rule="evenodd" d="M-1000-1000H1000V1000H-1000ZM20 0A20 20 0 1 0-20 0A20 20 0 1 0 20 0Z" fill="#050306"/>`) +
  g(kf([[0, "opacity:1"], [.09, "opacity:0"], [shut, "opacity:1"], [D, "opacity:1"]], D, "step-end"), `<rect x="-400" y="-300" width="800" height="700" fill="#050306"/>`);
const puffs = (x, y, times, n = 5) => { let s = ""; for (const t of times) for (let i = 0; i < n; i++){ const dx = (i - (n - 1) / 2) * 17 + R(-5, 5), up = R(34, 60), r = R(8, 14), a = t + i * .03; s += at(x, y, g(kf([[0, "transform:scale(0);opacity:0"], [a, "transform:scale(0);opacity:1"], [a + .22, `transform:translate(${f1(dx)}px,${f1(-up * .7)}px) scale(1);opacity:1`], [a + .75, `transform:translate(${f1(dx * 1.7)}px,${f1(-up)}px) scale(1.5);opacity:0`], [D, "transform:scale(0);opacity:0"]]), `<circle r="${f1(r)}" fill="#fff" stroke="${INK}" stroke-width="4"/>`)); } return s; };
const slam = (t, big = 1.55) => twos(q => { const k = q < t ? 0 : q < t + 1 / FPS ? big : q < t + 2 / FPS ? .9 : q < t + 3 / FPS ? 1.06 : 1; return `transform:scale(${k})`; });

/* ---------- the opening -------------------------------------------------------------- */
const I = INTRO, NOD = [35, 35];
// in close where the needle will land, back past the title, over to the crank, and out to the whole picture
const WIDE_MOVE = [[0, 1.85, 118, 62], [1.45, 1.62, 86, 34], [2.15, 1.48, 58, 3], [3.25, 1.38, 20, 3], [5.4, 1.26, -26, 7], [I.pop + .6, 1.17, -4, 0], [I.D, 1, 0, 0]];
// the card is narrow, so it stays nearer the middle
const TALL_MOVE = [[0, 1.5, 34, 26], [1.45, 1.34, 18, 8], [2.15, 1.27, 8, -8], [3.25, 1.2, 3, -5], [5.4, 1.1, -3, 4], [I.pop + .6, 1.03, 0, 0], [I.D, 1, 0, -9]];
function opening(move){
  const wound = t => part(t, I.wind, I.pop - .1), out = t => spring(t - I.pop), gone = t => t >= I.pop;
  const angle = t => t < I.wind ? turned(t) : t < I.pop ? turned(I.wind) - 420 * wound(t) ** 1.5 + (Math.floor(t * FPS) % 2 ? 6 : -4) : turned(I.wind);
  const turn = twos(t => `transform:rotate(${f1(angle(t) % 360)}deg)`), shake = (t, k) => (Math.round(t * FPS) % 2 ? k : -k);
  const only = twos(t => gone(t) ? "opacity:0" : "opacity:1");
  // the three lines strike, shiver, are wound in, and are thrown out to the edge
  const sh = t => I.sh.some((s, i) => t >= s && t < s + (i === 2 ? .4 : .17)) ? 1 : 0;
  const line = (t0, x0, y0, x1, y1, s1, inner) => g(twos(t => {
    const w = wound(t), o = out(t), e = gone(t) ? .8 + .2 * o : .8 * w, jig = t > I.pop + .9 ? Math.sin((t - I.pop) * 9 + y1) * 2 : 0;
    const x = x0 * (1 - e) + x1 * e, y = y0 * (1 - e) + (y1 + jig) * e, tr = sh(t) ? shake(t, 3) : w && !gone(t) ? shake(t, 2.4 * w) : 0;
    return `transform:translate(${f1(x + tr)}px,${f1(y)}px) rotate(${f1(gone(t) ? 0 : -4 * w)}deg) scale(${f(1 - e + s1 * e)})`;
  }), g(slam(t0, x0 ? 1.28 : 1.55), inner));   // the halves of the middle line keep clear of each other
  const title = line(I.t[0], 0, -70, 0, -101, 1.08, letters("TOOT")) + line(I.t[1], -57, 1, -111, 2, .84, letters("TO", [-20, 21])) + line(I.t[1], 57, 1, 111, 2, .84, letters("OT", [-21, 20])) + line(I.t[2], 0, 72, 0, 104, 1.08, letters("TOONS"));
  const armTurn = twos(t => { const a = part(t, ...I.arm); return `transform:rotate(${f1(t >= I.pop ? -74 * Math.min(1.12, spring(t - I.pop, 5, 12)) : -64 * (1 - a) + (t > I.drop ? 1.1 * Math.sin(t * 6) + (t - I.drop) * .8 : 0) + (wound(t) ? shake(t, wound(t)) : 0))}deg)`; });
  const armLift = twos(t => { const h = t < I.drop ? 1 : gone(t) ? 1.6 : .15; return `transform:translate(${f1(16 * h)}px,${f1(22 * h)}px)`; });
  const hop = snap([[0, [0, 0, 1, 1]], [I.toots[0] - .12, [0, 8, 1.1, .88]], [I.toots[0] + .05, [0, -16, .94, 1.08]], [I.toots[0] + .32, [0, 0, 1, 1]], [I.toots[1] - .1, [0, 8, 1.1, .88]], [I.toots[1] + .05, [0, -16, .94, 1.08]], [I.toots[1] + .3, [0, 0, 1, 1]], [I.toons - .1, [0, 10, 1.14, .84]], [I.toons + .05, [0, -20, .92, 1.12]], [I.toons + .4, [0, 0, 1, 1]]], (x, y, a, b) => `transform:translate(${f1(x)}px,${f1(y)}px) scale(${f(a)},${f(b)})`, .14);
  const eyeball = eye("TOOT", 0, -5, 54, [[0, { lid:0, pupil:.6, arms:[-60, -60] }], [I.pop + .5, { pupil:1, low:.34, blush:1, arms:NOD }], [I.toots[0] - .05, { arms:[35, -72], low:.5, look:[.1, -.3] }], [I.toots[0] + .28, { arms:NOD, low:.34 }], [I.toots[1] - .05, { arms:[-72, 35], low:.5, look:[-.1, -.3] }], [I.toots[1] + .28, { arms:NOD, low:.34, look:[0, 0] }], [I.toons, { arms:[-64, -64], low:.42, fx:"star" }], [I.iris - .42, { fx:"", arms:[-64, -30] }], [I.iris - .34, { lid:1, low:.5 }], [I.iris - .1, { lid:0, low:.4 }]], { blinks:[I.pop + .78] });
  // the coil it comes up on
  const coil = Array.from({ length:6 }, (_, i) => `M-17 ${-i * 12}Q0 ${-i * 12 + 9} 17 ${-i * 12 - 5}Q0 ${-i * 12 - 14}-17 ${-i * 12 - 12}`).join("");
  const eyes = g(twos(t => { const q = t - I.pop, k = gone(t) ? 1 + 1.15 * Math.exp(-6 * q) * Math.cos(15 * q) : 0; return `transform:translateY(${f1(gone(t) ? -52 * Math.exp(-4 * q) * Math.abs(Math.cos(9 * q)) : 0)}px) scale(${f(k)});opacity:${gone(t) ? 1 : 0}`; }), g(hop, eyeball));
  const springy = g(twos(t => { const q = t - I.pop; return `opacity:${q >= 0 && q < .95 ? 1 : 0};transform:translateY(52px) scale(1,${f(Math.max(.1, .2 + 1.2 * Math.exp(-4 * q) * Math.abs(Math.cos(9 * q))))})`; }), `<path d="${coil}" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="${coil}" fill="none" stroke="#e8cf90" stroke-width="5" stroke-linecap="round"/>`);
  // the label turning into an eye while it is wound
  const sc = {
    white:twos(t => { const w = wound(t); return `transform:scale(${f(1 - .4 * w)},${f(1 - .4 * w + (w ? shake(t, .02 * w) : 0))})`; }), print:twos(t => `opacity:${f(1 - clamp(wound(t) * 1.6))}`),
    red:twos(t => `transform:scale(${f(1 - .64 * wound(t))})`), hole:twos(t => `transform:scale(${f(1 + .95 * wound(t))})`), shine:twos(t => `opacity:${wound(t) > .55 ? .9 : 0};transform:translate(4px,4px) scale(.62)`),
  };
  const bump = twos(t => { const near = [I.drop, ...I.t].find(x => t >= x && t < x + 2 / FPS), pop = t >= I.pop && t < I.pop + .3; return `transform:translate(${near ? shake(t, 2.5) : pop ? shake(t, 6) : 0}px,${near ? 3 : pop ? shake(t, -5) : 0}px) scale(${f(1 + .05 * wound(t) * (gone(t) ? 0 : 1))})`; });
  const crankIn = twos(t => `transform:translate(${f1(gone(t) ? -260 * clamp((t - I.pop) * 3) : -200 * (1 - part(t, I.wind - .4, I.wind - .1)))}px,${f1(gone(t) ? 90 * clamp((t - I.pop) * 3) : 0)}px)`), crankTurn = twos(t => `transform:rotate(${f1((-1100 * wound(t) ** 1.4) % 360)}deg)`);
  return camera(move, weave(g(bump, vinyl(turn) + g(only, label(turn, sc)) + rings(i => twos(t => `transform:scale(${f(gone(t) ? Math.max(0, spring(t - I.pop - (6 - i) * .035, 8, 14)) * (1 + .012 * Math.sin(t * 7 + i)) : 0)})`)) + arm(armTurn, armLift) + springy + puffs(0, -48, I.toots) + puffs(0, -48, [I.toons], 7) + title + eyes + crank(crankIn, crankTurn)))) +
    g(kf([[0, "opacity:0"], [I.pop, "opacity:.85"], [I.pop + .09, "opacity:.35"], [I.pop + .17, "opacity:0"], [D, "opacity:0"]], D, "step-end"), `<rect x="-330" y="-300" width="660" height="700" fill="#fff6da"/>`) + film() + iris(.42, I.iris, I.D - .1);
}

/* ---------- the ending --------------------------------------------------------------- */
const O = OUTRO;
function ending(){
  const fold = t => part(t, O.fold, O.fold + .55), back = t => t >= O.fold + .55;
  // the record again, running down once the arm is off it
  const run = t => t < O.lift + .15 ? 200 * t : 200 * (O.lift + .15) + 200 * .9 * (1 - Math.exp(-(t - O.lift - .15) / .9)), turn = twos(t => `transform:rotate(${f1(run(t) % 360)}deg)`);
  const line = (t0, y, inner) => g(twos(t => { const k = fold(t); return `transform:translateY(${f1(y * (1 - k) + Math.sin(t * 8 + y) * 1.6)}px) scale(${f(1 - k)});opacity:${t < O.fold + .5 ? 1 : 0}`; }), g(slam(t0), inner));
  const eyeball = eye("TOOT", 0, -5, 54, [[0, { low:.34, blush:1, arms:[35, 35] }], [O.says, { arms:[35, -40], look:[0, -.2] }], [O.says + .4, { arms:[35, -70] }], [O.toots, { arms:[-64, -64], low:.45, fx:"star" }], [2.35, { fx:"", arms:[35, -30] }], [2.5, { arms:[35, -72] }], [2.65, { arms:[35, -30] }], [2.8, { arms:[35, -72] }], [2.95, { arms:[35, -30] }], [3.1, { arms:[50, 50], lid:.3 }], [O.fold + .1, { lid:1, low:.5 }]], { blinks:[] });
  const eyes = g(twos(t => { const k = fold(t); return `transform:rotate(${f1(-360 * k)}deg) scale(${f(1 + .6 * k)});opacity:${back(t) ? 0 : 1}`; }), g(snap([[0, [0, 1, 1]], [O.toots - .1, [9, 1.13, .85]], [O.toots + .05, [-18, .93, 1.1]], [O.toots + .4, [0, 1, 1]]], (y, a, b) => `transform:translateY(${f1(y)}px) scale(${f(a)},${f(b)})`, .14), eyeball));
  const grown = t => back(t) ? 1 : 0, winks = t => t >= O.wink && t < O.wink + .26;
  const sc = { white:twos(t => `transform:scale(${f(back(t) ? .6 + .4 * spring(t - O.fold - .55, 9, 18) : 0)})`), print:twos(t => `opacity:${grown(t)}`), red:twos(t => `transform:scale(${f(back(t) ? .5 + .5 * spring(t - O.fold - .55, 9, 14) : 0)}${winks(t) ? "," + f(.06) : ""})`), hole:twos(t => `transform:scale(${winks(t) ? 0 : grown(t)})`) };
  const armTurn = twos(t => `transform:rotate(${f1(back(t) ? t < O.lift ? 0 : -64 * part(t, O.lift + .1, O.lift + 1) : -74 * (1 - part(t, O.fold, O.fold + .5)))}deg)`), armLift = twos(t => { const h = back(t) && t < O.lift ? .15 : 1; return `transform:translate(${f1(16 * h)}px,${f1(22 * h)}px)`; });
  // and in again, slowly, to look the label in the eye
  return camera([[0, 1, 0, 0], [O.toots + .8, 1.07, -5, 2], [O.fold + .6, 1.24, 14, 6], [O.lift + .6, 1.4, 20, 8], [O.wink, 1.72, 2, 0], [O.D, 1.95, 0, 0]], weave(vinyl(turn) + g(twos(t => back(t) ? "opacity:1" : "opacity:0"), label(turn, sc)) + rings(i => twos(t => `transform:scale(${f(back(t) ? 0 : (1 - part(t, O.fold + (i) * .04, O.fold + .3 + i * .04)) * (1 + .012 * Math.sin(t * 7 + i)))})`)) + arm(armTurn, armLift) + puffs(0, -48, [O.toots], 6) + line(O.says, -103, letters("THAT'S ALL,")) + line(O.toots, 106, letters("TOOTS!")) + eyes)) + film() + iris(.45, O.shut, O.D - .25);
}

const mid = draw => () => at(320, 180, draw());
const SHOTS = [
  { file:"intro", label:"Toot Toot Toons: a record turns, its arm comes down, and three words strike its label. Then the label winds itself up and springs out as an eyeball", D:I.D, bars:false, draw:mid(() => opening(WIDE_MOVE)) },
  { file:"outro", label:"That's all, Toots! The eyeball waves, folds itself back into the record's label, and winks", D:O.D, bars:false, draw:mid(ending) },
];
// the card's picture is the opening itself, seen through a taller window, and held still for a reader who asks for that
const CARD = "164 2 312 470";
function drawShot(s){
  if (s.file !== "intro-card") return frame(s, SHOTS.indexOf(s), CAST, "tools/bumpers.mjs");
  const [x, y, w, h] = CARD.split(" ").map(Number);
  return frame({ ...SHOTS[0], draw:mid(() => opening(TALL_MOVE)) }, 0, CAST, "tools/bumpers.mjs").replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${CARD}" width="${w}" height="${h}"`).replace(/(<clipPath id="frame"><rect )width="\d+" height="\d+"/, `$1x="${x}" y="${y}" width="${w}" height="${h}"`)
    .replaceAll('y="-190" width="660" height="380"', 'y="-190" width="660" height="520"').replace("</style>", `@media (prefers-reduced-motion:reduce){:root{--at:-${f(I.toons + .6)}s;--play:paused}}</style>`);
}
const ALL = [...SHOTS, { file:"intro-card" }];
export { ALL as SHOTS, drawShot };
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run(ALL, OUT, drawShot);
