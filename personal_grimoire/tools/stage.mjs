// What the songs' animated drawings are made with: the notes of the Verbalizer's chord sheets, an
// animator that writes CSS keyframes, the eyeballs, and scenery. A show (tools/shanty_stage.mjs,
// tools/lounge_stage.mjs) brings its cast and its shots.
//
// Animation is CSS alone, on one clock: --at (a negative time) says how far into the shot to begin and
// --play whether it runs, so a page can hold a shot to its song (README, "A scene can be a song").
import fs from "node:fs";
import path from "node:path";

const W = 640, H = 360, INK = "#17142b";
const f = x => String(+(+x).toFixed(2)), f1 = x => String(+(+x).toFixed(1));

/* ---------- the music ---------------------------------------------------- */
const TUNE = {
  // LOUNGE
  MOON:["7-----4-7-------", "9-----7-4-------", "5---4-5-9-------", "7-----------....", "7-----b-c-------", "b---9-7-4-------", "5-4-2-4-5---9---", "b-----7---......"],
  VELVET:["..9-b-9-5-------", "..7-9-7-2-------", "..4-7-b-9---7---", "4-----------....", "..9-c-9-5-------", "..7-b-7-5---2---", "4---2-0---------", "....z---2---5---"],
  SMOKE:["..7-8-7-3-------", "..8-a-8-5-------", "..5-7-5-2-------", "7-----------....", "..c-a-8-7-------", "..8-7-5-3-------", "2---5-3-2---z---", "0-----------...."],
  NEON:["0-4-7-----4-7---", "8-----5-2-----..", "0-4-7-----9-b---", "7---4-1-----....", "2-5-9-----7-5---", "b-----9-7-------", "7---4-2-0-------", "z-------2---...."],
  MARTINI:["..b---9-7-------", "..9---7-4-----..", "..b---9-7---c---", "9-----------....", "..b---7-4---2---", "1-----4-7-----..", "..9---7-5---4---", "2-----------...."],
  RAIN:["7-------..4-5-7-", "b-------7-----..", "9-------..5-7-9-", "c-------8-----..", "b---c-b-7-------", "9---7-4-0-------", "2---4-5-9---7---", "5---2-------...."],
  // WEAVE
  WARP:["7-------3---0---", "8-------7---3---", "a-------7---3---", "5-------........", "0---3---7-------", "8-------5---3---", "b---7---5---2---", "0-------........"],
  WEFT:["4-------7---b---", "c-------9---4---", "9-------5---4---", "b-------........", "7-------4---0---", "4-------7---9---", "5---4---2---z---", "2-------........"],
  SHUTTLE:["c-------7---3---", "a-------5---2---", "8-------3---0---", "7---b---........", "0---3---7---c---", "a---7---5---2---", "8---7---5---3---", "b-------........"],
  LOOM:["0-------4---7---", "b-------7---4---", "9-------5---4---", "8-------........", "7-------4---b---", "9-------5---2---", "7---5---2---z---", "0-------........"],
  SKEIN:["a-------7---3---", "9-------5---3---", "7-------3---0---", "2---5---........", "0---3---7---a---", "c---9---5---3---", "c---8---7---3---", "b-------........"],
  QUILT:["4-------7---4---", "2-------b---7---", "0-------9---4---", "9-------........", "4---7---c---7---", "b---7---2---7---", "9---5---0---5---", "4-------........"],
  // SHANTY
  BOSUN:["0---0-3-7---7---", "5-3-2-3-0-------", "2---2-0-y---5---", "2---............", "7---7-5-3---7---", "a---8-7-5-3-....", "7-5-3-2-0---2---", "0---............"],
  TIDE:["7---5-3-0---3---", "7---7-a-7---3---", "5---2-y-2---5---", "0---............", "7---5-3-0---3---", "a---c-a-7---3---", "5---7-5-2---y---", "0---............"],
  ANCHOR:["0-0-3-5-7---3---", "5-5-9-7-5---0---", "3-3-2-0-3---7---", "5---............", "7-7-a-9-7---3---", "5-5-9-c-9---5---", "7---5-3-2---y---", "0---............"],
  HARBOR:["0---4-7-c---7---", "9---7-5-9---5---", "4---2-0-4---7---", "2---............", "7-7-4-7-c---9---", "9-9-5-9-c---9---", "7---4-2-z---2---", "0---............"],
  GALE:["c---a-8-7---3---", "8---7-3-0---3---", "2---5-7-5---2---", "0---............", "7-7-c-a-7---3---", "8-8-7-5-3---0---", "2---5-2-y---2---", "z---............"],
  LANTERN:["4---2-0-4---7---", "9---7-4-0---4---", "9---7-5-4---2---", "2---............", "4-4-7-9-c---9---", "9-9-7-4-0---4---", "5---9-7-5---4---", "2---............"],
};
const GROOVE = {
  STRAIGHT:[["1-----5-5-----1-", "1-----5-5-----a-"], "x---..x-----x---", 0],
  EASY:[["1-------5-------", "1-------5---a---"], "x-------------..", 2],
  SWING:[["1---3---5---a---", "1---5---3---a---"], "x-------..x-----", 4],
  SHUFFLE:[["1---1-3-5---7-a-", "1---5-7-8---5-a-"], "..x---x-..x---x-", 4],
  HARD:[["1-1-3---5-5-a-a-", "1-1-5---3-3-a-a-"], "x-..x-..x-x-....", 6],
  // WEAVE
  THREAD:[["1---------------", "5---------------"], "x---------------", 0],
  BRAID:[["1-------5-------", "1-------3---a---"], "1---3---5---3---", 0],
  SWAY:[["1-----5-----8---", "1-----5-----a---"], "x-----x-----x---", 2],
  KNOT:[["1---3---5---7---", "8---5---3---a---"], "....x-......x-..", 2],
  LACE:[["1---..5-1---..5-", "1---..5-8---..a-"], "1-3-5-7-5-3-1-3-", 4],
  // SHANTY
  DRIFT:[["1---------------", "5-----------a---"], "x-----------....", 0],
  CAPSTAN:[["1-------5-------", "1-------5---a---"], "....x-......x-..", 0],
  JIG:[["1---..5-1---..5-", "1---..5-8---..a-"], "..x-..x-..x-..x-", 4],
  HAUL:[["1-..5-..1-..5-..", "1-..5-..3-..a-.."], "..x...x...x...x.", 0],
  STORM:[["1-1-5-5-1-1-5-5-", "1-1-5-5-3-3-a-a-"], "..xx..xx..xx..xx", 0],
};
/* A part's notes in seconds from its shot's first moment: the lead, the crew, the bass, the crew's
   long answers in bars four and eight, and where each bar begins. */
function music(sheet, groove, bpm, lead = true, before = 0, hold = 4){
  const [bass, chop, swing] = GROOVE[groove], out = { lead:[], crew:[], bass:[], ho:[], bar:[] };
  let t = before;
  for (let b = 0; b < (Array.isArray(bpm) ? bpm.length : 8); b++){
    const q = 60 / (Array.isArray(bpm) ? bpm[b] : bpm);
    out.bar.push(t);
    const at = k => t + q * (Math.floor(k / 4) + (k % 4) / 4 + (k % 4 === 2 ? swing : k % 4 ? swing / 2 : 0) / 24);
    const held = b % 4 === 3;
    for (let k = 0; k < 16; k++){
      if (lead && !".-".includes(TUNE[sheet][b][k])) out.lead.push(at(k));
      if (!".-".includes(bass[b & 1][k])) out.bass.push(at(k));
      if (held ? k === hold : !".-".includes(chop[k])) out.crew.push(at(k));
      if (held && k === hold) out.ho.push(at(k));
    }
    t += q * 4;
  }
  out.end = t;
  return out;
}

/* ---------- the animator ------------------------------------------------- */
let css, defs, D, uid, seed, CAST;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const R = (a, b) => a + rnd() * (b - a);
function kf(frames, dur = D, ease = "linear", soft = false){
  const name = "k" + (++uid), at = new Map();
  for (const [t, s] of frames) at.set(f(Math.min(100, Math.max(0, 100 * t / dur))), s);
  css.push(`@keyframes ${name}{${[...at].sort((a, b) => a[0] - b[0]).map(([p, s]) => p + "%{" + s + "}").join("")}}` +
    `.${name}{animation:${name} ${f(dur)}s ${ease} infinite;animation-delay:var(--at,0s);animation-play-state:var(--play,running)}`);
  if (soft) css.push(`@media (prefers-reduced-motion:reduce){.${name}{animation:none}}`);
  return name;
}
const g = (cls, inner, attr = "") => `<g${cls ? ` class="${cls}"` : ""}${attr ? " " + attr : ""}>${inner}</g>`;
const at = (x, y, inner, more = "") => `<g transform="translate(${f(x)} ${f(y)})${more}">${inner}</g>`;
const list = v => Array.isArray(v) ? v : [v];
/* Hold a pose, then snap to the next with a little overshoot, as limited animation does. */
function snap(keys, fmt, quick = .2){
  const fr = [[0, fmt(...list(keys[0][1]))]];
  for (let i = 1; i < keys.length; i++){
    const [t, v] = keys[i], a = list(keys[i - 1][1]), b = list(v);
    if (String(a) === String(b)) continue;
    fr.push([t, fmt(...a)], [t + quick * .6, fmt(...b.map((x, j) => x + (x - a[j]) * .14))], [t + quick, fmt(...b)]);
  }
  fr.push([D, fmt(...list(keys[keys.length - 1][1]))]);
  return kf(fr);
}
// from key to key without stopping
const glide = (keys, fmt) => kf([[0, keys[0][1]], ...keys, [D, keys[keys.length - 1][1]]].map(([t, v]) => [t, fmt(...list(v))]), D, "ease-in-out");
/* On at some times and off at others: [from, to] pairs. */
function shown(spans, on = "opacity:1", off = "opacity:0", fade = .08){
  const fr = [[0, spans[0] && spans[0][0] <= 0 ? on : off]];
  for (const [a, b] of spans){ if (a > 0) fr.push([a, off], [a + fade, on]); if (b < D) fr.push([b - fade, on], [b, off]); }
  fr.push([D, spans.length && spans[spans.length - 1][1] >= D ? on : off]);
  return kf(fr);
}
/* Something done on every note: up to `hit` as it starts, back to `rest` before the next. */
function pulse(notes, rest, hit, fall = .34){
  const fr = [[0, rest]];
  notes.forEach((t, i) => {
    const next = i + 1 < notes.length ? notes[i + 1] : D;
    fr.push([Math.max(0, t - .04), rest], [t + .06, hit], [Math.min(next - .05, t + fall), rest]);
  });
  fr.push([D, rest]);
  return kf(fr);
}
const loop = (a, b, dur, ease = "ease-in-out") => kf([[0, a], [dur / 2, b], [dur, a]], dur, ease);

/* ---------- the eyeballs -------------------------------------------------- *
 * Drawn at a radius of 100 about the origin. A pose is any of:
 *   lid 0 open .. 1 shut      low 0 .. 1, the lower lid, up in a smile
 *   mood -30 sad .. 30 angry  look [x, y], -1..1     pupil its size
 *   arms [left, right], degrees from straight out, up is negative
 *   fx star | heart | swirl | flame in place of the pupil
 *   tear, sweat, vein, blush
 * And how it is drawn, in `o`: still (it does not breathe), matte (no highlight), glint (something
 * in the pupil, drawn there at the eye's own scale). A cast member may bring `art`, an iris of its own. */
// a character: iris four colours, skin its lids, hair its brow, and what it wears or has behind it
const POSE = { lid:.12, low:0, mood:0, look:[0, 0], pupil:1, arms:[35, 35], fx:"", tear:0, sweat:0, vein:0, blush:0 };
const starPath = (n, r1, r2, turn = -90) => Array.from({ length:2 * n }, (_, i) => {
  const a = (turn + 180 * i / n) * Math.PI / 180, r = i % 2 ? r2 : r1; return (i ? "L" : "M") + f1(r * Math.cos(a)) + " " + f1(r * Math.sin(a)); }).join("") + "Z";
const HEART = "M0 30C-46 0-34-34-14-30C-5-28 0-20 0-14C0-20 5-28 14-30C34-34 46 0 0 30Z";
const DROP = "M0-20C9-5 12 2 12 9A12 12 0 0 1-12 9C-12 2-9-5 0-20Z";
const SPIRAL = "M" + Array.from({ length:60 }, (_, i) => f1(i * .62 * Math.cos(i * .33)) + " " + f1(i * .62 * Math.sin(i * .33))).join("L");

function eye(who, x, y, r, poses, o = {}){
  const id = "e" + (++uid), c = CAST[who];
  // each key keeps what the one before it said
  let was = POSE; const keys = poses.map(([t, p]) => [t, was = { ...was, ...p }]);
  const each = pick => keys.map(([t, p]) => [t, pick(p)]);
  const same = pick => new Set(keys.map(([, p]) => String(pick(p)))).size === 1;
  const spans = test => { const s = []; keys.forEach(([t, p], i) => { if (!test(p)) return; const to = i + 1 < keys.length ? keys[i + 1][0] : D; const l = s[s.length - 1]; if (l && Math.abs(l[1] - t) < .001) l[1] = to; else s.push([t, to]); }); return s; };
  const when = (test, inner) => { const s = spans(test); return s.length ? g(shown(s), inner) : ""; };
  defs.push(`<clipPath id="${id}"><circle r="97"/></clipPath>` +
    `<radialGradient id="${id}i" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="${c.iris[0]}"/><stop offset=".55" stop-color="${c.iris[1]}"/><stop offset="1" stop-color="${c.iris[2]}"/></radialGradient>`);
  const big = c.irisR || 52;
  let rays = "";
  for (let i = 0; i < 22; i++){ const a = i * Math.PI / 11 + .1; rays += `M${f1(big * .5 * Math.cos(a))} ${f1(big * .5 * Math.sin(a))}L${f1(big * .88 * Math.cos(a))} ${f1(big * .88 * Math.sin(a))}`; }
  const plain = spans(p => !p.fx);
  const pupil = c.slit ? `<ellipse rx="${c.slit[0]}" ry="${c.slit[1]}" fill="${INK}"/>` : `<circle r="${f1(big * .47)}" fill="${INK}"/>`;
  const sing = o.sing || [];
  const iris = (c.art || `<circle r="${big}" fill="url(#${id}i)" stroke="${c.iris[3]}" stroke-width="5"/><path d="${rays}" stroke="${c.iris[3]}" stroke-width="3" opacity=".4"/>`) +
    `<path d="M${-big * .62} ${big * .38}A${big * .74} ${big * .74} 0 0 0 ${big * .62} ${big * .38}" fill="none" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/>` +
    (plain.length ? g(shown(plain), g(snap(each(p => p.pupil), s => `transform:scale(${f(s)})`), g(sing.length ? pulse(sing, "transform:scale(1)", "transform:scale(1.22)") : "", pupil))) : "") +
    when(p => p.fx === "star", g(loop("transform:scale(.9) rotate(-8deg)", "transform:scale(1.12) rotate(8deg)", .6), `<path d="${starPath(5, 46, 20)}" fill="#fff36b" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`)) +
    when(p => p.fx === "heart", g(loop("transform:scale(.95)", "transform:scale(1.25)", .6), `<path d="${HEART}" fill="#ff4f86" stroke="#fff" stroke-width="4"/>`)) +
    when(p => p.fx === "swirl", `<circle r="${big - 4}" fill="#f4f1e4"/>` + g(kf([[0, "transform:rotate(0deg)"], [1.2, "transform:rotate(360deg)"]], 1.2), `<path d="${SPIRAL}" fill="none" stroke="${INK}" stroke-width="7"/>`)) +
    when(p => p.fx === "flame", g(loop("transform:scale(1,.86)", "transform:scale(.94,1.14)", .3), `<path d="M0 42C-38 38-36 4-18-10C-18 2-8 4-8-6C-10-26 2-38 10-48C8-28 34-14 32 12C31 32 16 42 0 42Z" fill="#ff7a1a" stroke="#ffd34d" stroke-width="5"/><path d="M2 36C-14 32-12 14 0 4C4 14 18 18 14 28C12 34 8 36 2 36Z" fill="#fff2a8"/>`)) +
    (o.glint || "") + (o.matte ? "" : `<ellipse cx="${f1(-big * .36)}" cy="${f1(-big * .42)}" rx="${f1(big * .28)}" ry="${f1(big * .35)}" fill="#fff"/><circle cx="${f1(big * .4)}" cy="${f1(big * .38)}" r="${f1(big * .13)}" fill="#fff" opacity=".9"/>`);
  // two half lids on one hinge: raised at the ends they glare, dropped they grieve, and a wedge of lid fills the gap above the hinge
  const half = s => `<path d="M${s * -3} -460V2Q${s * 70} -2 ${s * 210} -22V-460Z" fill="${c.skin}"/>`, edge = s => `<path d="M0 0Q${s * 70} -4 ${s * 210} -24" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  const slant = (s, k) => same(p => p.mood) ? [null, `rotate(${f(-s * k * keys[0][1].mood)})`] : [snap(each(p => p.mood), m => `transform:rotate(${f(-s * k * m)}deg)`), ""];
  const tilt = (s, k, inner) => { const [cl, tr] = slant(s, k); return g(cl || "", inner, tr ? `transform="${tr}"` : ""); };
  const blinks = o.blinks || (() => { const b = []; for (let t = R(1, 2.6); t < D - .4; t += R(2.2, 4.4)) b.push(t); return b; })();
  const blink = kf([[0, "transform:translateY(0)"], ...blinks.flatMap(t => [[t, "transform:translateY(0)"], [t + .07, "transform:translateY(190px)"], [t + .11, "transform:translateY(190px)"], [t + .2, "transform:translateY(0)"]]), [D, "transform:translateY(0)"]]);
  const lids = g(snap(each(p => p.low), v => `transform:translateY(${f1(120 - 112 * v)}px)`), `<path d="M-160 300V26Q0 -52 160 26V300Z" fill="${c.skin}" stroke="${INK}" stroke-width="8"/>`) +
    g(snap(each(p => p.lid), v => `transform:translateY(${f1(-116 + 186 * v)}px)`), g(blink, `<path d="M0 0L-210 -460H210Z" fill="${c.skin}"/>` + [half, edge].map(h => tilt(-1, .8, h(-1)) + tilt(1, .8, h(1))).join("")));
  const ball = `<circle r="100" fill="#fffdf4"/><g clip-path="url(#${id})">` +
    `<path d="M-100 20C-76 24-70 14-58 22M-94 44C-78 40-72 50-62 46M100 10C80 16 74 4 60 12M92 48C78 42 72 52 64 46" stroke="#ff8d8d" stroke-width="3" fill="none" opacity=".7"/>` +
    g(snap(each(p => p.look), (a, b) => `transform:translate(${f1(a * 40)}px,${f1(b * 34)}px)`, .16), iris) +
    `<path d="M-100 0A100 100 0 0 1 100 0A104 78 0 0 0-100 0Z" fill="#4a3f8f" opacity=".22"/><path d="M100 0A100 100 0 0 1-70 72A104 104 0 0 0 100 0Z" fill="#4a3f8f" opacity=".16"/>` +
    lids + `</g><circle r="100" fill="none" stroke="${INK}" stroke-width="8"/>`;
  const brow = c.brow === false ? "" : at(0, c.browY || -76, g(snap(each(p => p.mood), m => `transform:translateY(${f1(m * .5)}px)`),
    [-1, 1].map(s => tilt(s, 1, `<path d="M${s * 5} 0Q${s * 34} -12 ${s * 66} -2" fill="none" stroke="${c.hair}" stroke-width="17" stroke-linecap="round"/>`)).join("")));
  const limb = (d, w = 9) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 9}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.sleeve || c.skin}" stroke-width="${w}" stroke-linecap="round"/>`;
  const arm = (s, i) => c.limbs === false || o.limbs === false ? "" : `<g transform="translate(${s * 88} 34) scale(${s} 1)">` +
    g(snap(each(p => p.arms[i]), a => `transform:rotate(${f1(a)}deg)`), g(sing.length ? pulse(sing, "transform:rotate(0deg)", "transform:rotate(-9deg)") : "", c.arm || limb("M0 0Q34 12 66 0") + `<circle cx="76" cy="-2" r="16" fill="#fff" stroke="${INK}" stroke-width="7"/>`)) + `</g>`;
  const leg = s => c.legs === false || c.limbs === false || o.limbs === false ? "" : at(s * 34, 88, g(o.jig ? loop(`transform:rotate(${s * -4}deg)`, `transform:rotate(${s > 0 ? -34 : 34}deg)`, o.jig * 2, "steps(1,end)") : "", limb("M0 0V40") + `<path d="M${s > 0 ? -14 : -30} 56Q${s > 0 ? -14 : -30} 36 ${s * 4} 36Q${s > 0 ? 30 : 14} 38 ${s > 0 ? 30 : 14} 56Z" fill="${c.boot || "#3b2a4a"}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`));
  const marks =
    when(p => p.blush, `<g fill="#ff7d9c" opacity=".75"><ellipse cx="-66" cy="52" rx="17" ry="9"/><ellipse cx="66" cy="52" rx="17" ry="9"/></g>`) +
    when(p => p.vein, at(74, -72, g(loop("transform:scale(.85)", "transform:scale(1.2)", .3), `<path d="M-6-22Q-4-6-22-6M6-22Q4-6 22-6M-6 22Q-4 6-22 6M6 22Q4 6 22 6" fill="none" stroke="#e8202e" stroke-width="8" stroke-linecap="round"/>`))) +
    when(p => p.sweat, at(104, -58, g(kf([[0, "transform:translateY(-6px);opacity:1"], [.7, "transform:translateY(26px);opacity:1"], [.9, "transform:translateY(34px);opacity:0"]], .9), `<path d="${DROP}" fill="#9be4ff" stroke="${INK}" stroke-width="5"/>`))) +
    when(p => p.tear, [-34, 38].map((tx, i) => at(tx, 74, g(kf([[0, "transform:translateY(0) scale(.2);opacity:1"], [.5, "transform:translateY(4px) scale(1);opacity:1"], [1.3 + i * .3, "transform:translateY(95px) scale(1);opacity:0"]], 1.3 + i * .3), `<path d="${DROP}" fill="#a9ecff" stroke="#3a86c8" stroke-width="4"/>`))).join(""));
  const hop = o.hop == null ? 14 : o.hop;
  const body = arm(-1, 0) + arm(1, 1) + leg(-1) + leg(1) + (typeof c.behind === "function" ? c.behind() : c.behind || "") + ball + brow + (c.wear || "") + marks;
  const dance = o.still ? "" : sing.length ? pulse(sing, "transform:translateY(0) scale(1,1)", `transform:translateY(${-hop}px) scale(${f(1 - hop * .003)},${f(1 + hop * .005)})`) : loop("transform:scale(1,1)", "transform:translateY(-3px) scale(.985,1.02)", 2.4);
  return at(x, y, g(o.move || "", at(0, 0, g(dance, body), ` scale(${f(r / 100 * (o.flip ? -1 : 1))} ${f(r / 100)})`)));
}
/* ---------- the set -------------------------------------------------------- */
const grad = (id, ...stops) => { defs.push(`<linearGradient id="${id}" x2="0" y2="1">${stops.map((c, i) => `<stop offset="${f(i / (stops.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient>`); return `url(#${id})`; };
const sky = (...c) => `<rect x="-80" y="-80" width="${W + 160}" height="${H + 160}" fill="${grad("sky" + (++uid), ...c)}"/>`;
function waves(y, color, amp, len, dur, crest = "", back = false){
  let d = `M${-len * 2} ${y}`;
  for (let x = -len * 2; x < W + len * 2; x += len) d += `q${len / 4} ${-amp} ${len / 2} 0t${len / 2} 0`;
  return g(kf([[0, `transform:translateX(${back ? -len : 0}px)`], [dur, `transform:translateX(${back ? 0 : -len}px)`]], dur), `<path d="${d}V${H + 90}H${-len * 2}Z" fill="${color}"${crest ? ` stroke="${crest}" stroke-width="4"` : ""}/>`);
}
const sea = (y, a, b, c, amp = 16, pace = 1) => [waves(y, a, amp, 170, 6.4 / pace, "#ffffff55"), waves(y + 34, b, amp * 1.15, 230, 5.2 / pace, "#ffffff66", true), waves(y + 74, c, amp * 1.3, 290, 4.4 / pace, "#ffffff88")];
const stars = n => { let s = ""; for (let i = 0; i < n; i++) s += `<circle cx="${f1(R(0, W))}" cy="${f1(R(20, 190))}" r="${f1(R(.8, 2.2))}"/>`; return g(loop("opacity:.95", "opacity:.45", 3), s, `fill="#fff"`); };
const cloud = (x, y, s, fill, dur = 30, op = 1) => at(x, y, g(loop("transform:translateX(-22px)", "transform:translateX(22px)", dur), `<path d="M-70 20Q-92 18-86 0Q-82-16-60-14Q-54-40-24-36Q-6-58 22-42Q48-50 58-24Q86-26 88-4Q92 20 66 20Z" fill="${fill}" opacity="${op}"/>`), ` scale(${s})`);
// lines of force to a point, in two hands that take turns
function focus(cx, cy, r, color, spans, op = .6, n = 46){
  const set = () => { let d = ""; for (let i = 0; i < n; i++){ const a = (i + R(-.4, .4)) * 2 * Math.PI / n, w = R(.008, .03), q = r * R(.9, 1.35); d += `M${f1(cx + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))}L${f1(cx + 720 * Math.cos(a - w))} ${f1(cy + 720 * Math.sin(a - w))}L${f1(cx + 720 * Math.cos(a + w))} ${f1(cy + 720 * Math.sin(a + w))}Z`; } return `<path d="${d}"/>`; };
  return g(shown(spans), g("", g(loop("opacity:1", "opacity:.35", .5), set()) + g(loop("opacity:.35", "opacity:1", .5), set()), `fill="${color}" opacity="${op}"`));
}
function streaks(color, op = .5, n = 26, dur = .5){
  let a = ""; for (let i = 0; i < n; i++){ const y = R(10, H - 10), x = R(0, W), l = R(90, 300), w = R(1, 4); a += `<path d="M${f1(x)} ${f1(y)}h${f1(l)}M${f1(x + W)} ${f1(y)}h${f1(l)}" stroke-width="${f1(w)}"/>`; }
  return g(kf([[0, "transform:translateX(0)"], [dur, `transform:translateX(${-W}px)`]], dur, "linear", true), a, `stroke="${color}" opacity="${op}"`);
}
const sun = (cx, cy, r, a, b, turn = 24) => { let d = ""; for (let i = 0; i < 16; i++){ const t = i * Math.PI / 8; d += `M0 0L${f1(760 * Math.cos(t))} ${f1(760 * Math.sin(t))}L${f1(760 * Math.cos(t + .2))} ${f1(760 * Math.sin(t + .2))}Z`; }
  return at(cx, cy, g(kf([[0, "transform:rotate(0deg)"], [turn, "transform:rotate(360deg)"]], turn), `<path d="${d}" fill="${b}" opacity=".45"/>`) + `<circle r="${r}" fill="${a}"/>`); };
const shout = (x, y, s, text, times, len = 1.2, tint = "#fff", ink = "#e2293f", tilt = -8) => at(x, y, g(kf([[0, "transform:scale(0)"], ...times.flatMap(t => [[t, "transform:scale(0)"], [t + .09, "transform:scale(1.25)"], [t + .17, "transform:scale(1)"], [t + len - .1, "transform:scale(1.04)"], [t + len, "transform:scale(0)"]]), [D, "transform:scale(0)"]]),
  `<path d="${starPath(13, 78, 54)}" transform="scale(1.25 .8)" fill="${tint}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><text y="17" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="50" fill="${ink}" stroke="${INK}" stroke-width="2">${text}</text>`), ` rotate(${tilt}) scale(${s})`);
const flash = (times, color = "#fff", op = .8) => g(kf([[0, "opacity:0"], ...times.flatMap(t => [[t, "opacity:0"], [t + .05, `opacity:${op}`], [t + .4, "opacity:0"]]), [D, "opacity:0"]], D, "linear", true), `<rect x="-80" y="-80" width="${W + 160}" height="${H + 160}" fill="${color}"/>`);
const jolt = (times, inner, px = 7) => g(kf([[0, "transform:translate(0,0)"], ...times.flatMap(t => [[t, "transform:translate(0,0)"], [t + .05, `transform:translate(${px}px,${-px}px)`], [t + .12, `transform:translate(${-px}px,${px * .7}px)`], [t + .2, `transform:translate(${px * .5}px,${px * .4}px)`], [t + .3, "transform:translate(0,0)"]]), [D, "transform:translate(0,0)"]], D, "linear", true), inner);
const camera = (keys, inner) => g(glide(keys, (s, x, y) => `transform:translate(${f1(W / 2)}px,${f1(H / 2)}px) scale(${f(s)}) translate(${f1(-W / 2 - x)}px,${f1(-H / 2 - y)}px)`), inner);
const cutIn = (points, x, y, bg, inner, spans, from) => { const id = "c" + (++uid); defs.push(`<clipPath id="${id}"><polygon points="${points}"/></clipPath>`);
  const fr = [[0, `transform:translateX(${from}px)`]]; for (const [a, b] of spans) fr.push([a, `transform:translateX(${from}px)`], [a + .16, "transform:translateX(0)"], [b - .16, "transform:translateX(0)"], [b, `transform:translateX(${from}px)`]);
  fr.push([D, `transform:translateX(${from}px)`]);
  return g(kf(fr), `<g clip-path="url(#${id})"><rect width="${W}" height="${H}" fill="${bg}"/>${inner}</g><polygon points="${points}" fill="none" stroke="#fff" stroke-width="7"/><polygon points="${points}" fill="none" stroke="${INK}" stroke-width="3"/>`); };
const deck = (y, a = "#b9743e", b = "#8a4f2a") => `<path d="M-80 ${y}Q${W / 2} ${y + 26} ${W + 80} ${y}V${H + 80}H-80Z" fill="${a}" stroke="${INK}" stroke-width="5"/><path d="M-80 ${y + 34}Q320 ${y + 58} 720 ${y + 34}M-80 ${y + 70}Q320 ${y + 92} 720 ${y + 70}" fill="none" stroke="${b}" stroke-width="4"/>`;
const rail = (y, c = "#6b3a22") => { let p = ""; for (let x = -60; x < W + 80; x += 58) p += `<path d="M${x} ${y}v52" stroke="${INK}" stroke-width="15"/><path d="M${x} ${y}v52" stroke="${c}" stroke-width="8"/>`; return p + `<rect x="-80" y="${y - 12}" width="${W + 160}" height="15" rx="7" fill="${c}" stroke="${INK}" stroke-width="4"/>`; };
const ship = s => `<g transform="scale(${s})"><path d="M-6-8V-118M-52-8V-88M44-8V-94" stroke="${INK}" stroke-width="7"/><path d="M-2-114Q46-92 38-50Q18-58-2-52ZM-10-108Q-46-88-42-48Q-26-56-10-52ZM48-90Q78-72 72-40Q60-46 48-42ZM-56-84Q-84-68-80-38Q-68-44-56-40Z" fill="#fff6df" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-6-118l26 8l-26 9z" fill="#e2293f" stroke="${INK}" stroke-width="3"/><path d="M-98-14H96Q88 26 58 34H-58Q-88 28-98-14Z" fill="#8a4f2a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-90 4H88" stroke="#ffd34d" stroke-width="5"/></g>`;
const notesUp = (n, colors) => { let s = ""; for (let i = 0; i < n; i++){ const x = R(30, W - 30), d = R(2.6, 4.6), r = R(-22, 22); s += at(x, H + 20, g(kf([[0, "transform:translateY(0);opacity:0"], [d * .15, "transform:translateY(-60px);opacity:1"], [d * .8, "transform:translateY(-300px);opacity:1"], [d, "transform:translateY(-370px);opacity:0"]], d), `<path d="M0 0V-26L16-32V-6" fill="none" stroke="${colors[i % colors.length]}" stroke-width="4"/><ellipse cx="-5" rx="7" ry="5" fill="${colors[i % colors.length]}"/><ellipse cx="11" cy="-6" rx="7" ry="5" fill="${colors[i % colors.length]}"/>`), ` rotate(${f1(r)})`); } return s; };
function rain(n = 60){ let d = ""; for (let i = 0; i < n; i++){ const x = R(-60, W + 120), y = R(-H, H); for (const k of [0, H]) d += `M${f1(x)} ${f1(y + k)}l-9 34`; } return g(kf([[0, "transform:translate(0,0)"], [.55, `transform:translate(-95px,${H}px)`]], .55, "linear", true), `<path d="${d}" stroke="#cfe4ff" stroke-width="2" opacity=".55"/>`); }
const fireflies = (n, c = "#ffe58a") => { let s = ""; for (let i = 0; i < n; i++) s += at(R(20, W - 20), R(60, 300), g(loop(`transform:translate(0,0);opacity:.1`, `transform:translate(${f1(R(-34, 34))}px,${f1(R(-40, -8))}px);opacity:1`, R(3, 7)), `<circle r="${f1(R(2, 4))}" fill="${c}"/><circle r="9" fill="${c}" opacity=".25"/>`)); return s; };
const firework = (x, y, c, times) => at(x, y, g(kf([[0, "transform:scale(0);opacity:0"], ...times.flatMap(t => [[t, "transform:scale(0);opacity:1"], [t + .5, "transform:scale(1);opacity:1"], [t + 1.3, "transform:scale(1.15) translateY(10px);opacity:0"]]), [D, "transform:scale(0);opacity:0"]]), Array.from({ length:14 }, (_, i) => { const a = i * Math.PI / 7; return `<path d="M${f1(18 * Math.cos(a))} ${f1(18 * Math.sin(a))}L${f1(58 * Math.cos(a))} ${f1(58 * Math.sin(a))}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="${f1(70 * Math.cos(a))}" cy="${f1(70 * Math.sin(a))}" r="4" fill="#fff"/>`; }).join("")));

/* ---------- a shot, and a show ----------------------------------------------- */
/* One shot, whole (with `bars:false` it fills the frame, with no black bars above and below): `n` its place among its show's shots, `cast` who may be in it, `by` the script that draws it. */
function frame(shot, n, cast, by){
  CAST = cast; css = []; defs = []; uid = 0; D = shot.D; seed = 7 + n * 7919;
  const body = shot.draw();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${shot.label.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">\n` +
    `<!-- GENERATED by ${by}. Do not edit. -->\n<style>${css.join("\n")}</style>\n<defs>${defs.join("\n")}<clipPath id="frame"><rect width="${W}" height="${H}"/></clipPath></defs>\n` +
    `<g clip-path="url(#frame)">${body}\n${shot.bars === false ? "" : `<path d="M0 0H${W}V20H0ZM0 ${H - 20}H${W}V${H}H0Z" fill="#0b0716"/>`}</g>\n</svg>\n`;
}
// a show's own command: write its shots into `dir`, or with --check say which are not what it would draw
function run(shots, dir, draw){
  fs.mkdirSync(dir, { recursive:true });
  let stale = 0;
  for (const s of shots){
    const file = path.join(dir, s.file + ".svg"), text = draw(s);
    if (process.argv.includes("--check")){ if (!fs.existsSync(file) || fs.readFileSync(file, "utf8").replace(/\r\n?/g, "\n") !== text){ stale++; console.log("stale  " + s.file); } continue; }
    fs.writeFileSync(file, text); console.log(s.file + ".svg  " + Math.round(text.length / 1024) + " KB");
  }
  process.exit(stale ? 1 : 0);
}

export { W, H, INK, f, f1, music, D, defs, R, rnd, kf, g, at, list, snap, glide, shown, pulse, loop, starPath, HEART, DROP, eye, grad, sky, waves, sea, stars, cloud, focus, streaks, sun, shout, flash, jolt, camera, cutIn, deck, rail, ship, notesUp, rain, fireflies, firework, frame, run };
