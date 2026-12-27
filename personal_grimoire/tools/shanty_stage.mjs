// The twelve shots of SHANTY, drawn: one animated SVG for each part of the song, and one of the cast,
// written into stage/shanty/. Eyeballs act them, and the song moves them: every hop, pupil and shout is
// timed from the notes of the chord sheet that part sings (engine/song_template.c in the Verbalizer).
//
//   node tools/shanty_stage.mjs            write the files
//   node tools/shanty_stage.mjs --check    exit 1 if any file differs from what this would write
//
// Animation is CSS alone, on one clock: --at (a negative time) says how far into the shot to begin and
// --play whether it runs, so a page can hold a shot to its song (README, "A scene can be a song").
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "stage", "shanty");
const W = 640, H = 360, INK = "#17142b";
const f = x => String(+(+x).toFixed(2)), f1 = x => String(+(+x).toFixed(1));

/* ---------- the music ---------------------------------------------------- */
const TUNE = {
  BOSUN:["0---0-3-7---7---", "5-3-2-3-0-------", "2---2-0-y---5---", "2---............", "7---7-5-3---7---", "a---8-7-5-3-....", "7-5-3-2-0---2---", "0---............"],
  TIDE:["7---5-3-0---3---", "7---7-a-7---3---", "5---2-y-2---5---", "0---............", "7---5-3-0---3---", "a---c-a-7---3---", "5---7-5-2---y---", "0---............"],
  ANCHOR:["0-0-3-5-7---3---", "5-5-9-7-5---0---", "3-3-2-0-3---7---", "5---............", "7-7-a-9-7---3---", "5-5-9-c-9---5---", "7---5-3-2---y---", "0---............"],
  HARBOR:["0---4-7-c---7---", "9---7-5-9---5---", "4---2-0-4---7---", "2---............", "7-7-4-7-c---9---", "9-9-5-9-c---9---", "7---4-2-z---2---", "0---............"],
  GALE:["c---a-8-7---3---", "8---7-3-0---3---", "2---5-7-5---2---", "0---............", "7-7-c-a-7---3---", "8-8-7-5-3---0---", "2---5-2-y---2---", "z---............"],
  LANTERN:["4---2-0-4---7---", "9---7-4-0---4---", "9---7-5-4---2---", "2---............", "4-4-7-9-c---9---", "9-9-7-4-0---4---", "5---9-7-5---4---", "2---............"],
};
const GROOVE = {
  DRIFT:[["1---------------", "5-----------a---"], "x-----------....", 0],
  CAPSTAN:[["1-------5-------", "1-------5---a---"], "....x-......x-..", 0],
  JIG:[["1---..5-1---..5-", "1---..5-8---..a-"], "..x-..x-..x-..x-", 4],
  HAUL:[["1-..5-..1-..5-..", "1-..5-..3-..a-.."], "..x...x...x...x.", 0],
  STORM:[["1-1-5-5-1-1-5-5-", "1-1-5-5-3-3-a-a-"], "..xx..xx..xx..xx", 0],
};
/* A part's notes in seconds from its shot's first moment: the lead, the crew, the bass, the crew's
   long answers in bars four and eight, and where each bar begins. */
function music(sheet, groove, bpm, lead = true, before = 0){
  const [bass, chop, swing] = GROOVE[groove], out = { lead:[], crew:[], bass:[], ho:[], bar:[] };
  let t = before;
  for (let b = 0; b < 8; b++){
    const q = 60 / (Array.isArray(bpm) ? bpm[b] : bpm);
    out.bar.push(t);
    const at = k => t + q * (Math.floor(k / 4) + (k % 4) / 4 + (k % 4 === 2 ? swing : k % 4 ? swing / 2 : 0) / 24);
    const held = b % 4 === 3;
    for (let k = 0; k < 16; k++){
      if (lead && !".-".includes(TUNE[sheet][b][k])) out.lead.push(at(k));
      if (!".-".includes(bass[b & 1][k])) out.bass.push(at(k));
      if (held ? k === 4 : chop[k] === "x") out.crew.push(at(k));
      if (held && k === 4) out.ho.push(at(k));
    }
    t += q * 4;
  }
  out.end = t;
  return out;
}

/* ---------- the animator ------------------------------------------------- */
let css, defs, D, uid, seed;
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
 *   tear, sweat, vein, blush                                              */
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
  const iris = `<circle r="${big}" fill="url(#${id}i)" stroke="${c.iris[3]}" stroke-width="5"/><path d="${rays}" stroke="${c.iris[3]}" stroke-width="3" opacity=".4"/>` +
    `<path d="M${-big * .62} ${big * .38}A${big * .74} ${big * .74} 0 0 0 ${big * .62} ${big * .38}" fill="none" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/>` +
    (plain.length ? g(shown(plain), g(snap(each(p => p.pupil), s => `transform:scale(${f(s)})`), g(sing.length ? pulse(sing, "transform:scale(1)", "transform:scale(1.22)") : "", pupil))) : "") +
    when(p => p.fx === "star", g(loop("transform:scale(.9) rotate(-8deg)", "transform:scale(1.12) rotate(8deg)", .6), `<path d="${starPath(5, 46, 20)}" fill="#fff36b" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`)) +
    when(p => p.fx === "heart", g(loop("transform:scale(.95)", "transform:scale(1.25)", .6), `<path d="${HEART}" fill="#ff4f86" stroke="#fff" stroke-width="4"/>`)) +
    when(p => p.fx === "swirl", `<circle r="${big - 4}" fill="#f4f1e4"/>` + g(kf([[0, "transform:rotate(0deg)"], [1.2, "transform:rotate(360deg)"]], 1.2), `<path d="${SPIRAL}" fill="none" stroke="${INK}" stroke-width="7"/>`)) +
    when(p => p.fx === "flame", g(loop("transform:scale(1,.86)", "transform:scale(.94,1.14)", .3), `<path d="M0 42C-38 38-36 4-18-10C-18 2-8 4-8-6C-10-26 2-38 10-48C8-28 34-14 32 12C31 32 16 42 0 42Z" fill="#ff7a1a" stroke="#ffd34d" stroke-width="5"/><path d="M2 36C-14 32-12 14 0 4C4 14 18 18 14 28C12 34 8 36 2 36Z" fill="#fff2a8"/>`)) +
    `<ellipse cx="${f1(-big * .36)}" cy="${f1(-big * .42)}" rx="${f1(big * .28)}" ry="${f1(big * .35)}" fill="#fff"/><circle cx="${f1(big * .4)}" cy="${f1(big * .38)}" r="${f1(big * .13)}" fill="#fff" opacity=".9"/>`;
  // two half lids on one hinge: raised at the ends they glare, dropped they grieve
  const half = s => `<path d="M${s * -3} -460V2Q${s * 70} -2 ${s * 210} -22V-460Z" fill="${c.skin}"/>`, edge = s => `<path d="M0 0Q${s * 70} -4 ${s * 210} -24" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  const slant = (s, k) => same(p => p.mood) ? [null, `rotate(${f(-s * k * keys[0][1].mood)})`] : [snap(each(p => p.mood), m => `transform:rotate(${f(-s * k * m)}deg)`), ""];
  const tilt = (s, k, inner) => { const [cl, tr] = slant(s, k); return g(cl || "", inner, tr ? `transform="${tr}"` : ""); };
  const blinks = o.blinks || (() => { const b = []; for (let t = R(1, 2.6); t < D - .4; t += R(2.2, 4.4)) b.push(t); return b; })();
  const blink = kf([[0, "transform:translateY(0)"], ...blinks.flatMap(t => [[t, "transform:translateY(0)"], [t + .07, "transform:translateY(190px)"], [t + .11, "transform:translateY(190px)"], [t + .2, "transform:translateY(0)"]]), [D, "transform:translateY(0)"]]);
  const lids = g(snap(each(p => p.low), v => `transform:translateY(${f1(120 - 112 * v)}px)`), `<path d="M-160 300V26Q0 -52 160 26V300Z" fill="${c.skin}" stroke="${INK}" stroke-width="8"/>`) +
    g(snap(each(p => p.lid), v => `transform:translateY(${f1(-116 + 186 * v)}px)`), g(blink, [half, edge].map(h => tilt(-1, .8, h(-1)) + tilt(1, .8, h(1))).join("")));
  const ball = `<circle r="100" fill="#fffdf4"/><g clip-path="url(#${id})">` +
    `<path d="M-100 20C-76 24-70 14-58 22M-94 44C-78 40-72 50-62 46M100 10C80 16 74 4 60 12M92 48C78 42 72 52 64 46" stroke="#ff8d8d" stroke-width="3" fill="none" opacity=".7"/>` +
    g(snap(each(p => p.look), (a, b) => `transform:translate(${f1(a * 40)}px,${f1(b * 34)}px)`, .16), iris) +
    `<path d="M-100 0A100 100 0 0 1 100 0A104 78 0 0 0-100 0Z" fill="#4a3f8f" opacity=".22"/><path d="M100 0A100 100 0 0 1-70 72A104 104 0 0 0 100 0Z" fill="#4a3f8f" opacity=".16"/>` +
    lids + `</g><circle r="100" fill="none" stroke="${INK}" stroke-width="8"/>`;
  const brow = c.brow === false ? "" : at(0, c.browY || -76, g(snap(each(p => p.mood), m => `transform:translateY(${f1(m * .5)}px)`),
    [-1, 1].map(s => tilt(s, 1, `<path d="M${s * 5} 0Q${s * 34} -12 ${s * 66} -2" fill="none" stroke="${c.hair}" stroke-width="17" stroke-linecap="round"/>`)).join("")));
  const limb = (d, w = 9) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 9}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.skin}" stroke-width="${w}" stroke-linecap="round"/>`;
  const arm = (s, i) => c.limbs === false || o.limbs === false ? "" : `<g transform="translate(${s * 88} 34) scale(${s} 1)">` +
    g(snap(each(p => p.arms[i]), a => `transform:rotate(${f1(a)}deg)`), g(sing.length ? pulse(sing, "transform:rotate(0deg)", "transform:rotate(-9deg)") : "", limb("M0 0Q34 12 66 0") + `<circle cx="76" cy="-2" r="16" fill="#fff" stroke="${INK}" stroke-width="7"/>`)) + `</g>`;
  const leg = s => c.limbs === false || o.limbs === false ? "" : at(s * 34, 88, g(o.jig ? loop(`transform:rotate(${s * -4}deg)`, `transform:rotate(${s > 0 ? -34 : 34}deg)`, o.jig * 2, "steps(1,end)") : "", limb("M0 0V40") + `<path d="M${s > 0 ? -14 : -30} 56Q${s > 0 ? -14 : -30} 36 ${s * 4} 36Q${s > 0 ? 30 : 14} 38 ${s > 0 ? 30 : 14} 56Z" fill="${c.boot || "#3b2a4a"}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`));
  const marks =
    when(p => p.blush, `<g fill="#ff7d9c" opacity=".75"><ellipse cx="-66" cy="52" rx="17" ry="9"/><ellipse cx="66" cy="52" rx="17" ry="9"/></g>`) +
    when(p => p.vein, at(74, -72, g(loop("transform:scale(.85)", "transform:scale(1.2)", .3), `<path d="M-6-22Q-4-6-22-6M6-22Q4-6 22-6M-6 22Q-4 6-22 6M6 22Q4 6 22 6" fill="none" stroke="#e8202e" stroke-width="8" stroke-linecap="round"/>`))) +
    when(p => p.sweat, at(104, -58, g(kf([[0, "transform:translateY(-6px);opacity:1"], [.7, "transform:translateY(26px);opacity:1"], [.9, "transform:translateY(34px);opacity:0"]], .9), `<path d="${DROP}" fill="#9be4ff" stroke="${INK}" stroke-width="5"/>`))) +
    when(p => p.tear, [-34, 38].map((tx, i) => at(tx, 74, g(kf([[0, "transform:translateY(0) scale(.2);opacity:1"], [.5, "transform:translateY(4px) scale(1);opacity:1"], [1.3 + i * .3, "transform:translateY(95px) scale(1);opacity:0"]], 1.3 + i * .3), `<path d="${DROP}" fill="#a9ecff" stroke="#3a86c8" stroke-width="4"/>`))).join(""));
  const hop = o.hop == null ? 14 : o.hop;
  const body = arm(-1, 0) + arm(1, 1) + leg(-1) + leg(1) + (c.behind || "") + ball + brow + (c.wear || "") + marks;
  const dance = sing.length ? pulse(sing, "transform:translateY(0) scale(1,1)", `transform:translateY(${-hop}px) scale(${f(1 - hop * .003)},${f(1 + hop * .005)})`) : loop("transform:scale(1,1)", "transform:translateY(-3px) scale(.985,1.02)", 2.4);
  return at(x, y, g(o.move || "", at(0, 0, g(dance, body), ` scale(${f(r / 100 * (o.flip ? -1 : 1))} ${f(r / 100)})`)));
}
const bandana = (a, b) => `<path d="M-97 -34A103 103 0 0 1 97 -34Q0 -84-97 -34Z" fill="${a}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><g fill="${b}"><circle cx="-46" cy="-72" r="7"/><circle cx="0" cy="-84" r="7"/><circle cx="46" cy="-72" r="7"/></g><path d="M92-38Q132-52 138-26Q118-22 94-32Q124-12 118 10Q98-4 90-30Z" fill="${a}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
const barnacle = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a9b9c9" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r * .4}" fill="#43566e"/>`;
const CAST = {
  IRIS:{ iris:["#ffe08a", "#ff9a2e", "#d6411e", "#7a1a12"], skin:"#f08a6c", hair:"#5a1f2e", boot:"#2b2352",
    wear:`<path d="M-104 -70Q-112 -96-88 -98Q-50 -168 0 -172Q50 -168 88 -98Q112 -96 104 -70Q0 -122-104 -70Z" fill="#2b3a8c" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-98 -76Q0 -126 98 -76" fill="none" stroke="#ffd34d" stroke-width="8"/><g transform="translate(0 -134)" stroke="#ffd34d" stroke-width="6" fill="none" stroke-linecap="round"><circle cy="-15" r="5"/><path d="M0-9V17M-10-2H10M-16 6Q-12 18 0 18Q12 18 16 6"/></g>` },
  PORT:{ iris:["#ffb3a0", "#ff4d4d", "#b3122e", "#5e0a1c"], skin:"#ffb08f", hair:"#7a2a1a", browY:-56, wear:bandana("#e2293f", "#fff") },
  STARBOARD:{ iris:["#d8ff9e", "#4fd36a", "#0f8a55", "#064a35"], skin:"#d9a06f", hair:"#3a2a1a", browY:-56, wear:bandana("#17a05e", "#fff") },
  FATHOM:{ iris:["#b8fff4", "#38c6e8", "#1b5bbd", "#0a2260"], irisR:58, slit:[34, 20], skin:"#33508a", hair:"#1a2c58", limbs:false, brow:false,
    behind:`<path d="M-250 160C-240 -20-150 -150 0 -150C150 -150 240 -20 250 160Z" fill="#33508a" stroke="${INK}" stroke-width="8"/><path d="M-128 -20Q-96 -120 0 -124Q96 -120 128 -20" fill="none" stroke="#22386a" stroke-width="10" stroke-linecap="round"/>` + barnacle(-168, 30, 15) + barnacle(-150, 66, 10) + barnacle(172, 20, 13) + barnacle(150, -40, 9) },
  GALE:{ iris:["#fffbd0", "#ffe23d", "#e08a00", "#5a2c00"], irisR:58, slit:[11, 46], skin:"#3b3560", hair:"#1d1838", limbs:false, brow:false },
  LANTERN:{ iris:["#fff8d8", "#ffd873", "#e8973a", "#8a4a10"], skin:"#f7d9a8", hair:"#8a5a20", limbs:false, brow:false },
  HARBOR:{ iris:["#e8fbff", "#7fd4ff", "#3a8fe0", "#123f80"], skin:"#f4f4f8", hair:"#d8344a", limbs:false, browY:-84 },
};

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
function lighthouse(x, y, s, poses, m, night){
  const beam = g(kf([[0, "transform:rotate(-14deg)"], [2.4, "transform:rotate(14deg)"], [4.8, "transform:rotate(-14deg)"]], 4.8, "ease-in-out"), `<path d="M0 0L-620-120V120Z" fill="#fff6b0" opacity="${night ? .42 : .3}"/>`);
  return at(x, y, beam + `<path d="M-40 46L-60 250H60L40 46Z" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-44 86L-49 134H49L44 86ZM-54 182L-59 230H59L54 182Z" fill="#e2293f"/><path d="M-56 46H56V58H-56Z" fill="#3b3560" stroke="${INK}" stroke-width="4"/>` +
    eye("HARBOR", 0, 0, 44, poses, { sing:m.bass, hop:4 }) + `<path d="M-46-32Q0-94 46-32Q0-52-46-32Z" fill="#e2293f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cy="-70" r="6" fill="#ffd34d" stroke="${INK}" stroke-width="3"/>`, ` scale(${s})`);
}

/* ---------- the shots ------------------------------------------------------- */
const BAR = 2.4;
const dancers = (m, night) => { const b = m.bar, up = [-60, -60], q = BAR / 4;
  const swing = (off, base) => { const k = [[0, { ...base }]]; for (let i = 0; i < 32; i++) k.push([Math.max(.01, i * q * 1 + .001), { arms:(i + off) % 2 ? [-70, 40] : [40, -70], ...(i % 16 === 12 ? { fx:"star", low:.2, arms:up } : i % 16 === 0 ? { fx:"", low:.5 } : {}) }]); return k; };
  return eye("PORT", 150, 246, 44, swing(0, { lid:.05, low:.5, blush:1, look:[.6, 0] }), { sing:m.crew, hop:30, jig:q, move:loop("transform:translateX(-14px)", "transform:translateX(18px)", BAR) }) +
    eye("STARBOARD", 420, 246, 44, swing(1, { lid:.05, low:.5, blush:1, look:[-.6, 0] }), { sing:m.crew, hop:30, jig:q, move:loop("transform:translateX(18px)", "transform:translateX(-14px)", BAR) }) +
    eye("IRIS", 285, 222, 58, swing(1, { lid:0, low:.5, blush:1, look:[0, -.1] }), { sing:m.lead, hop:24, jig:q, move:loop("transform:rotate(-5deg)", "transform:rotate(5deg)", BAR) }); };

const SHOTS = [
{ file:"01-cold-open", label:"Black water. One enormous blue eye opens, and two sailors pop up in front of it", D:19.44, draw(){
  const m = music("BOSUN", "DRIFT", 100, false, .24), b = m.bar, crew = m.crew.filter(t => t >= b[4] - .01);
  let bub = ""; for (let i = 0; i < 16; i++){ const d = R(4, 8); bub += at(R(20, 620), 380, g(kf([[0, "transform:translateY(0);opacity:0"], [d * .2, "transform:translateY(-70px);opacity:.8"], [d, "transform:translateY(-400px);opacity:0"]], d), `<circle r="${f1(R(3, 9))}" fill="none" stroke="#bff4ff" stroke-width="2.5"/>`)); }
  const pop = (x0, t) => kf([[0, "transform:translateY(230px)"], [t, "transform:translateY(230px)"], [t + .2, "transform:translateY(-22px)"], [t + .34, "transform:translateY(0)"], [D, "transform:translateY(0)"]]);
  return camera([[0, [1.18, 0, 0]], [b[4], [1, 0, 0]], [b[7], [1, 0, 0]], [b[7] + 1, [1.07, 0, 0]]],
    sky("#0b2a52", "#071a38", "#030a1c") + g(loop("opacity:.12", "opacity:.3", 5), `<path d="M120-20L40 380H190L230-20ZM330-20L300 380H430L400-20ZM520-20L560 380H680L590-20Z" fill="#7fd8ff"/>`) +
    eye("FATHOM", 320, 196, 142, [[0, { lid:1, low:.6 }], [b[1], { lid:.72, low:.2 }], [b[2], { lid:.45, low:0, look:[-.7, 0] }], [b[2] + 1.2, { look:[.7, 0] }], [b[3], { lid:.1, look:[0, 0], pupil:1.25 }], [b[4] + .5, { look:[-.7, .5], pupil:.8 }], [b[5], { look:[.7, .5] }], [b[6], { look:[0, .5], low:.25 }], [b[7] + .55, { lid:0, low:0, pupil:1.6 }]], { sing:m.bass, hop:5, blinks:[b[5] - .3, b[6] + 1.1] }) + bub +
    eye("PORT", 112, 292, 50, [[0, { look:[.8, -.5], arms:[30, 30] }], [b[5], { look:[1, 0] }], [b[6], { look:[.6, -1], sweat:1, mood:-14 }], [b[7] + .6, { lid:0, pupil:.35, arms:[-65, -65], sweat:1 }]], { sing:crew, hop:26, move:pop(0, b[4] - .12) }) +
    eye("STARBOARD", 528, 292, 50, [[0, { look:[-.8, -.5], arms:[30, 30] }], [b[5], { look:[-1, 0] }], [b[6], { look:[-.6, -1], sweat:1, mood:-14 }], [b[7] + .6, { lid:0, pupil:.35, arms:[-65, -65], sweat:1 }]], { sing:crew, hop:26, move:pop(0, b[4] + .05) })) +
    focus(320, 180, 210, "#fff", [[b[7] + .55, D]], .5) + shout(320, 74, .8, "!!", [b[7] + .6], 1.6, "#fff36b") + flash([b[3], b[7] + .55], "#bff4ff", .5); } },

{ file:"02-heave-ho", label:"On deck at dawn the captain calls the time, and the two sailors shout the answer", D:19.2, draw(){
  const m = music("BOSUN", "CAPSTAN", 100), b = m.bar, h = m.ho;
  const mate = s => [[0, { look:[s * .7, -.1], mood:6 }], [h[0], { fx:"star", arms:[-62, -62], lid:0, low:.3 }], [b[4], { fx:"", arms:[35, 35], low:0, lid:.12 }], [h[1], { fx:"star", arms:[-62, -62], lid:0, low:.3 }]];
  return camera([[0, [1, 0, 0]], [b[3], [1.05, 0, 0]], [b[4], [1.3, 0, 6]], [b[6], [1.36, 0, 4]], [b[7], [1, 0, 0]]], jolt(h,
    sky("#ff9a6b", "#ffc98a", "#ffe9b8") + sun(320, 214, 62, "#fff3c4", "#ffe9a8", 48) + cloud(110, 92, .9, "#fff3df") + cloud(540, 70, 1.1, "#fff3df", 24) + sea(212, "#2f8fb8", "#2479a6", "#1b5f8c", 10).slice(0, 2).join("") + rail(238) + deck(284) +
    eye("PORT", 118, 252, 46, mate(1), { sing:m.crew, hop:22 }) + eye("STARBOARD", 522, 252, 46, mate(-1), { sing:m.crew, hop:22 }) +
    eye("IRIS", 320, 214, 76, [[0, { mood:12, lid:.18, look:[0, 0], arms:[30, -55] }], [b[1], { look:[-.8, 0], arms:[-50, 30] }], [b[2], { look:[.8, 0], arms:[30, -55] }], [h[0], { low:.45, look:[0, 0], arms:[55, 55], mood:4, lid:.06 }], [b[4], { low:0, mood:22, lid:.26, arms:[-55, -55] }], [b[5], { look:[-.6, .1] }], [b[6], { look:[.6, .1] }], [h[1], { fx:"star", mood:10, lid:0, look:[0, 0], arms:[-70, -70], low:.3 }]], { sing:m.lead, hop:15 }), 6)) +
    focus(320, 190, 190, "#fff", h.map(t => [t, t + 1.5]), .7) + shout(118, 116, .72, "HO!", h, 1.5) + shout(522, 116, .72, "HO!", h.map(t => t + .07), 1.45, "#fff", "#17a05e", 8); } },

{ file:"03-the-swell", label:"The ship climbs and falls on long waves; the captain is moved, the sailors are seasick", D:19.2, draw(){
  const m = music("TIDE", "CAPSTAN", 100), b = m.bar, h = m.ho, s = sea(236, "#3a7fc4", "#2a66ac", "#1d4c8c", 30, .8);
  const ride = kf([[0, "transform:translateY(16px) rotate(-6deg)"], [BAR, "transform:translateY(-18px) rotate(5deg)"], [2 * BAR, "transform:translateY(16px) rotate(-6deg)"]], 2 * BAR, "ease-in-out");
  const ill = (d, s) => [[0, { look:[s * .5, -.2], lid:.25 }], [b[1] + d, { fx:"swirl", lid:.2, mood:-18, sweat:1, arms:[62, 62] }], [h[0], { fx:"", lid:0, pupil:.7, arms:[-40, -40], sweat:0 }], [b[4] + d, { fx:"swirl", lid:.3, mood:-22, sweat:1, arms:[62, 62], pupil:1 }], [h[1], { fx:"", lid:0, arms:[-55, -55], pupil:.7 }]];
  return sky("#5fb4e8", "#a8dcf4", "#fbe9c8") + cloud(130, 84, 1.2, "#fff", 26) + cloud(420, 60, .8, "#fff", 34) + cloud(560, 120, 1, "#fff", 20) + s[0] +
    at(320, 214, g(ride, `<path d="M8-10V-250" stroke="${INK}" stroke-width="20"/><path d="M8-10V-250" stroke="#8a4f2a" stroke-width="12"/><path d="M20-220Q210-170 176-36Q100-64 20-46Z" fill="#fff6df" stroke="${INK}" stroke-width="6"/>` +
      `<path d="M-300 34H300Q276 130 190 160H-190Q-276 132-300 34Z" fill="#9c5a30" stroke="${INK}" stroke-width="7"/><path d="M-284 66H284" stroke="#ffd34d" stroke-width="8"/>` +
      eye("PORT", -214, 2, 40, ill(0, 1), { sing:h, hop:26 }) + eye("STARBOARD", 214, 2, 40, ill(.5, -1), { sing:h, hop:26 }) +
      eye("IRIS", -48, -36, 64, [[0, { look:[.8, -.4], lid:.2, arms:[40, -30] }], [b[1], { look:[.9, .2], pupil:1.15 }], [b[2], { look:[.7, -.6], tear:1, mood:-10, low:.2, blush:1 }], [h[0], { look:[-1, .2], tear:0, mood:0, lid:0, low:0, pupil:.8 }], [b[4], { look:[.9, -.5], pupil:1.2, tear:1, mood:-14, low:.25 }], [b[6], { arms:[40, -64], look:[.9, -.7] }], [h[1], { low:.62, tear:0, lid:.1, look:[0, 0], arms:[-40, -64] }]], { sing:m.lead, hop:10 }))) +
    s[1] + s[2] + shout(96, 86, .62, "ho…", h, 1.4, "#d6f0c0", "#4a8a3a") + shout(560, 78, .62, "ho…", h.map(t => t + .1), 1.3, "#d6f0c0", "#4a8a3a", 9); } },

{ file:"04-hello-you", label:"The captain leans over the rail and meets the eye in the deep; they look at each other", D:19.2, draw(){
  const m = music("BOSUN", "CAPSTAN", 100), b = m.bar, h = m.ho, s = sea(250, "#2b5f9e", "#214c86", "#163a6c", 12, .7);
  const rise = glide([[0, 190], [b[1], 120], [b[2], 26], [b[7], 0], [D, 0]], y => `transform:translateY(${f1(y)}px)`);
  let hearts = ""; for (let i = 0; i < 9; i++) hearts += at(R(230, 420), R(150, 230), g(kf([[0, "transform:translateY(0) scale(0);opacity:0"], [b[5] + i * .35, "transform:translateY(0) scale(0);opacity:1"], [b[5] + i * .35 + .6, "transform:translateY(-34px) scale(.6);opacity:1"], [Math.min(D, b[5] + i * .35 + 2.6), "transform:translateY(-150px) scale(.8);opacity:0"], [D, "transform:translateY(-150px) scale(0);opacity:0"]]), `<path d="${HEART}" fill="#ff6f9c" stroke="#fff" stroke-width="4"/>`));
  return camera([[0, [1, 0, 0]], [b[3], [1.06, 10, 0]], [b[4], [1.18, 0, -8]], [D, [1.24, 0, -10]]],
    sky("#f7a9c4", "#ffd0b8", "#ffeccd") + cloud(330, 70, 1, "#fff2ee", 30) + s[0] +
    eye("FATHOM", 468, 214, 100, [[0, { lid:.6, look:[-.6, -.2] }], [b[2], { lid:.2, look:[-1, -.35] }], [h[0], { lid:0, pupil:1.5 }], [b[4], { look:[-1, -.3], pupil:1.3, lid:.15, low:.15 }], [b[5] + 1.2, { fx:"heart", low:.4 }], [h[1], { lid:.1, low:.66 }]], { sing:m.bass, hop:6, move:rise, blinks:[b[2] + 1.2, b[4] + 1.25] }) + s[1] +
    `<g transform="translate(-30 26) rotate(-3)"><path d="M-60 208H210Q230 300 190 400H-60Z" fill="#9c5a30" stroke="${INK}" stroke-width="7"/><path d="M-60 232H214" stroke="#ffd34d" stroke-width="8"/></g>` +
    eye("IRIS", 156, 168, 68, [[0, { look:[-.4, -.3], arms:[35, 35] }], [b[0] + 1.2, { look:[.9, .5], lid:.05 }], [b[1], { mood:-8, pupil:.8 }], [b[2], { lid:0, pupil:.4, sweat:1, arms:[-60, -60] }], [h[0], { pupil:.9, sweat:0, arms:[20, -40], look:[1, .3] }], [b[4], { pupil:1.35, mood:-14, tear:1, arms:[45, 0], look:[1, .25] }], [b[5] + .6, { fx:"heart", blush:1, tear:0, mood:0, low:.3 }], [h[1], { low:.66, arms:[-50, -50] }]], { sing:m.lead, hop:11, blinks:[b[4] + 1.25] }) + s[2] + hearts) +
    focus(320, 180, 240, "#fff", [[b[2], b[2] + 1.1]], .7) + shout(262, 66, .7, "?!", [b[2]], 1.3, "#fff36b"); } },

{ file:"05-harbor-jig", label:"A lighthouse with an eye for a lamp; the captain and the sailors dance a jig on the quay", D:19.2, draw(){
  const m = music("HARBOR", "JIG", 100), b = m.bar, h = m.ho;
  return camera([[0, [1.12, -20, 0]], [b[2], [1, 0, 0]], [b[4], [1.12, 20, 0]], [b[6], [1, 0, 0]]],
    sky("#46b6e6", "#9fe0f2", "#fff2c4") + sun(300, 210, 0, "#fff", "#fff7c0", 38) + cloud(120, 78, 1, "#fff", 22) + cloud(380, 54, .8, "#fff", 28) + sea(226, "#38a3c9", "#2c8fb8", "#2380a8", 8).slice(0, 2).join("") +
    lighthouse(558, 104, 1, [[0, { low:.4, look:[-.8, .4], blush:1 }], [h[0], { fx:"star", low:.1 }], [b[4], { fx:"", low:.5 }], [h[1], { fx:"heart", low:.2 }]], m) +
    `<path d="M-80 292H720V440H-80Z" fill="#c9bfae" stroke="${INK}" stroke-width="6"/><path d="M-80 318H720M40 292V318M170 292V318M300 292V318M430 292V318M560 292V318M100 318V360M240 318V360M380 318V360M500 318V360" stroke="#9c917f" stroke-width="4"/>` + dancers(m)) +
    notesUp(12, ["#e2293f", "#17a05e", "#2b3a8c", "#ff9a2e"]) + shout(150, 100, .7, "HO!", h, 1.5) + shout(420, 100, .7, "HO!", h.map(t => t + .07), 1.45, "#fff", "#17a05e", 8); } },

{ file:"06-haul", label:"All three haul on one rope, straining, until the anchor breaks the water", D:19.2, draw(){
  const m = music("ANCHOR", "HAUL", 100), b = m.bar, h = m.ho, s = sea(262, "#2d7f8f", "#226a7c", "#185466", 14, 1.3);
  const tug = pulse(m.crew, "transform:translateX(0) rotate(0deg)", "transform:translateX(-16px) rotate(-7deg)", .28);
  const strain = o => [[0, { mood:16, lid:.3, low:.2, look:[.8, .1], arms:[-160, -6], ...o }], [b[1], { sweat:1 }], [b[2], { vein:1, mood:26, lid:.38, low:.34 }], [h[0], { lid:0, low:0, pupil:.4, mood:-10, vein:0 }], [b[4], { mood:26, lid:.36, low:.36, pupil:1, vein:1 }], [b[6], { fx:"flame", lid:.12, low:.1, mood:30 }], [h[1], { fx:"star", mood:0, vein:0, sweat:0, low:.4, lid:0, arms:[-70, -70] }]];
  const anchor = kf([[0, "transform:translateY(190px)"], ...[1, 2, 3, 4, 5, 6].map(i => [b[i], `transform:translateY(${190 - i * 14}px)`]), [h[1] - .05, "transform:translateY(98px)"], [h[1] + .22, "transform:translateY(-52px)"], [h[1] + .5, "transform:translateY(-20px)"], [D, "transform:translateY(-20px)"]]);
  let splash = ""; for (let i = 0; i < 14; i++){ const a = R(-2.6, -.5), q = R(60, 150); splash += g(kf([[0, "transform:translate(0,0) scale(0)"], [h[1], "transform:translate(0,0) scale(0)"], [h[1] + .35, `transform:translate(${f1(q * Math.cos(a))}px,${f1(q * Math.sin(a))}px) scale(1.2)`], [h[1] + .9, `transform:translate(${f1(q * 1.3 * Math.cos(a))}px,60px) scale(.4)`], [h[1] + 1, "transform:translate(0,60px) scale(0)"], [D, "transform:translate(0,60px) scale(0)"]]), `<path d="${DROP}" fill="#d6f6ff" stroke="#2d7f8f" stroke-width="3"/>`); }
  return jolt([h[1]], sky("#ffb35c", "#ffcf7a", "#ffe9a8") + g(shown([[b[2], h[0]], [b[4], h[1]]]), streaks("#fff", .8)) + s[0] +
    at(556, 214, `<clipPath id="below"><path d="M-90-136H90V200H-90Z"/></clipPath>` + g("", g(anchor, `<path d="M0-400V0" stroke="${INK}" stroke-width="12"/><path d="M0-400V0" stroke="#d9a860" stroke-width="6"/><g fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"><circle cy="12" r="12"/><path d="M0 26V100M-26 44H26M-48 66Q-40 104 0 104Q40 104 48 66"/></g><g fill="none" stroke="#8fa0b8" stroke-width="11" stroke-linecap="round"><circle cy="12" r="12"/><path d="M0 26V100M-26 44H26M-48 66Q-40 104 0 104Q40 104 48 66"/></g>`), 'clip-path="url(#below)"') + at(0, 40, splash)) + s[1] +
    `<path d="M556 84V60" stroke="${INK}" stroke-width="16"/><path d="M430 72H590" stroke="${INK}" stroke-width="20"/><path d="M430 72H590" stroke="#8a4f2a" stroke-width="12"/><circle cx="556" cy="78" r="17" fill="#ffd34d" stroke="${INK}" stroke-width="6"/>` + deck(288) +
    `<path d="M40 262L380 224L556 80" fill="none" stroke="${INK}" stroke-width="13"/><path d="M40 262L380 224L556 80" fill="none" stroke="#d9a860" stroke-width="7"/>` +
    g(tug, eye("STARBOARD", 108, 236, 45, strain({}), { sing:m.crew, hop:6 }) + eye("PORT", 214, 230, 45, strain({}), { sing:m.crew, hop:6 }) + eye("IRIS", 338, 200, 64, strain({}), { sing:m.lead, hop:8 }))) +
    focus(330, 190, 220, "#fff", [[h[0], h[0] + 1.2], [h[1], D]], .75) + shout(190, 84, .72, "HO!", h, 1.6) + shout(470, 262, .6, "SPLASH", [h[1] + .1], 1.6, "#d6f6ff", "#2479a6", 6); } },

{ file:"07-something-out-there", label:"Night watch. The captain sees something past the edge of the picture; the sailors begin to shake", D:19.2, draw(){
  const m = music("BOSUN", "CAPSTAN", 100), b = m.bar, h = m.ho;
  const fear = s => [[0, { look:[s * .9, -.3], pupil:.3, lid:0, mood:-24, sweat:1 }]];
  const quake = inner => g(kf([[0, "transform:translateX(-2px)"], [.06, "transform:translateX(2px)"], [.12, "transform:translateX(-2px)"]], .12, "linear", true), inner);
  const dark = glide([[0, 330], [b[4], 200], [b[7], 0], [D, 0]], x => `transform:translateX(${f1(x)}px)`);
  return camera([[0, [1, 0, 0]], [b[2], [1.1, 20, 0]], [b[4], [1.3, 56, -14]], [b[6], [1.36, 60, -18]], [b[7], [1.5, -40, -16]], [D, [1.56, -40, -18]]],
    sky("#141a4a", "#2b2f74", "#5a4a8c") + stars(46) + at(116, 84, `<circle r="34" fill="#fff6d0"/><circle cx="13" cy="-7" r="29" fill="#1b2158"/>`) + sea(232, "#233a78", "#1b2d62", "#13214c", 10, .7).slice(0, 2).join("") +
    g(dark, cloud(560, 130, 2.4, "#120f28", 18) + cloud(470, 74, 2, "#1a1536", 14) + cloud(640, 210, 2.2, "#0d0a1e", 22) + g(kf([[0, "opacity:0"], [b[5], "opacity:0"], [b[5] + .06, "opacity:1"], [b[5] + .4, "opacity:0"], [b[6] + 1.2, "opacity:0"], [b[6] + 1.26, "opacity:1"], [b[6] + 1.7, "opacity:0"], [D, "opacity:0"]], D, "linear", true), `<path d="M520 96L486 160H514L478 236L560 146H528L560 96Z" fill="#fff36b" stroke="#fff" stroke-width="4"/>`)) + rail(236, "#4a2c3a") + deck(284, "#6b4340", "#4a2c30") +
    eye("IRIS", 280, 204, 78, [[0, { look:[0, 0], lid:.2, arms:[40, 40] }], [b[1], { look:[.6, -.1], mood:8 }], [b[2], { look:[1, -.1], lid:.34, mood:18 }], [h[0], { pupil:.7, lid:.2, low:.1 }], [b[4], { lid:.46, low:.32, mood:26, pupil:.7, arms:[40, -30] }], [b[5], { lid:0, low:0, pupil:.35, sweat:1, mood:-6 }], [b[6], { lid:.44, low:.3, mood:30, pupil:.8 }], [h[1], { fx:"flame", lid:.2, low:.16 }]], { sing:m.lead, hop:9 })) +
    cutIn("0,0 210,0 130,360 0,360", 0, 0, "#7a1230", quake(focus(80, 180, 90, "#ff9a9a", [[0, D]], .4) + eye("PORT", 82, 176, 72, fear(1), { limbs:false, hop:4 })), [[h[0] - .05, h[0] + 1.6], [h[1] - .05, D + .3]], -240) +
    cutIn("640,0 520,0 440,360 640,360", 0, 0, "#0b5a3a", quake(focus(560, 180, 90, "#a8ffce", [[0, D]], .4) + eye("STARBOARD", 562, 176, 72, fear(1), { limbs:false, hop:4 })), [[h[0] + .12, h[0] + 1.6], [h[1] + .12, D + .3]], 240) + flash([b[5], b[6] + 1.2], "#cfd8ff", .45); } },

{ file:"08-gale", label:"The storm has an eye. It glares down at the little ship, and the captain glares back", D:17.78, draw(){
  const m = music("GALE", "STORM", 108), b = m.bar, h = m.ho, s = sea(262, "#2a3560", "#1f284e", "#151b3a", 34, 2.2);
  const arcs = (n, r, w) => { let d = ""; for (let i = 0; i < n; i++){ const a = i * 2 * Math.PI / n; d += `M${f1(r * Math.cos(a))} ${f1(r * Math.sin(a))}A${r} ${r} 0 0 1 ${f1(r * Math.cos(a + 1.1))} ${f1(r * Math.sin(a + 1.1))}Q${f1(r * 1.25 * Math.cos(a + 1.3))} ${f1(r * 1.25 * Math.sin(a + 1.3))} ${f1(r * 1.5 * Math.cos(a + 1.1))} ${f1(r * 1.5 * Math.sin(a + 1.1))}`; } return `<path d="${d}" fill="none" stroke-width="${w}" stroke-linecap="round"/>`; };
  const spin = (dur, inner) => g(kf([[0, "transform:rotate(0deg)"], [dur, "transform:rotate(360deg)"]], dur), inner);
  const toss = kf([[0, "transform:translate(-20px,10px) rotate(-16deg)"], [.9, "transform:translate(10px,-34px) rotate(12deg)"], [1.6, "transform:translate(30px,4px) rotate(20deg)"], [2.22, "transform:translate(-20px,10px) rotate(-16deg)"]], 2.22, "ease-in-out");
  const bolt = (x, t, k) => g(kf([[0, "opacity:0"], [t, "opacity:0"], [t + .05, "opacity:1"], [t + .5, "opacity:0"], [D, "opacity:0"]], D, "linear", true), `<path d="M${x} 20l${-30 * k} 84h26l${-36 * k} 92l74-112h-28l34-64z" fill="#fff36b" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`);
  return jolt([b[0] + .05, h[0], b[4], b[6], h[1]], sky("#0d0b22", "#221c48", "#3b3560") +
    at(330, 128, spin(16, `<g stroke="#4a4478">${arcs(7, 190, 46)}</g>`) + spin(10, `<g stroke="#5d5690">${arcs(6, 142, 36)}</g>`) + spin(7, `<g stroke="#7a72b0">${arcs(5, 108, 18)}</g>`)) +
    eye("GALE", 330, 128, 84, [[0, { lid:1, low:.5, mood:30 }], [.35, { lid:.3, low:.2, look:[0, .6] }], [b[1], { look:[-.8, .7] }], [b[2], { look:[.8, .7] }], [h[0], { lid:.1, low:0, pupil:1.4, look:[0, .5] }], [b[4], { lid:.4, low:.3, pupil:1 }], [b[6], { lid:0, low:0, pupil:.5, look:[0, .7], mood:-6 }], [h[1], { lid:.2, mood:-26, tear:1, pupil:1.3 }]], { sing:m.bass, hop:6 }) + bolt(140, b[2], 1) + bolt(520, b[5], -1) + s[0] + at(330, 262, g(toss, ship(.82))) + s[1] + s[2], 9) + rain() +
    cutIn("-10,250 650,120 650,300 -10,372", 0, 0, "#7a1a12", focus(330, 240, 150, "#ffb03a", [[0, D]], .7) + eye("IRIS", 330, 268, 82, [[0, { mood:30, lid:.36, low:.3, look:[0, -.5], limbs:false }], [b[4] + 1.1, { fx:"flame", lid:.16, low:.12 }]], { sing:m.lead, hop:6, limbs:false, blinks:[] }), [[b[4] - .05, b[6]]], -680) +
    shout(112, 236, .66, "NO!", [h[0]], 1.3, "#fff36b", "#e2293f") + shout(540, 226, .8, "HO!!", [h[1]], 1.7) + flash([b[2], b[5], h[1]], "#eef", .55); } },

{ file:"09-the-lantern", label:"After the storm, a small flame with an eye keeps watch while the sailors sleep and the captain weeps", D:20.87, draw(){
  const m = music("LANTERN", "DRIFT", 92), b = m.bar, h = m.ho;
  const swing = kf([[0, "transform:rotate(-7deg)"], [2.61, "transform:rotate(7deg)"], [5.22, "transform:rotate(-7deg)"]], 5.22, "ease-in-out");
  const zzz = (x, y, d) => at(x, y, [0, 1, 2].map(i => g(kf([[0, "transform:translate(0,0) scale(.3);opacity:0"], [i * 1 + .01, "transform:translate(0,0) scale(.3);opacity:0"], [i * 1 + .5, "transform:translate(6px,-14px) scale(.7);opacity:1"], [i + 2.2, `transform:translate(${d * 26}px,-60px) scale(1.2);opacity:0`], [4.4, `transform:translate(${d * 26}px,-60px);opacity:0`]], 4.4), `<text font-family="Impact,'Arial Black',sans-serif" font-size="24" fill="#cfe4ff">z</text>`)).join(""));
  defs.push(`<radialGradient id="glow"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".85"/><stop offset=".4" stop-color="#ffc860" stop-opacity=".35"/><stop offset="1" stop-color="#ffc860" stop-opacity="0"/></radialGradient>`);
  return camera([[0, [1, 0, 0]], [b[3], [1.05, 0, 0]], [b[4], [1.1, 20, 10]], [D, [1.28, 30, 14]]],
    sky("#101a46", "#26346e", "#48558e") + stars(60) + `<path d="M0 214H640V252H0Z" fill="#1c2c62"/><path d="M250 224H390M276 234H364M296 244H344" stroke="#fff3c4" stroke-width="3" opacity=".6"/>` + waves(238, "#17244f", 4, 200, 12, "#ffffff33") + deck(282, "#553a4a", "#3c2836") +
    at(320, -30, g(swing, `<path d="M0 0V90" stroke="${INK}" stroke-width="7"/>` + at(0, 152, g(loop("transform:scale(.94)", "transform:scale(1.06)", 1.3), `<circle r="230" fill="url(#glow)"/>`) + `<path d="M-40-46H40L52 48H-52Z" fill="#ffe9a0" opacity=".5"/>` + eye("LANTERN", 0, 0, 40, [[0, { lid:.4, low:.2 }], [b[1], { look:[-.7, .5] }], [b[2], { look:[.7, .5] }], [h[0], { low:.55, blush:1, look:[0, .3] }], [b[4], { look:[.5, .7], low:.2, lid:.2 }], [b[6], { lid:.4, low:.4 }], [h[1], { lid:.9, low:.55 }]], { sing:m.bass, hop:6 }) + `<path d="M-46-50Q0-86 46-50ZM-56 48H56V62H-56Z" fill="#5a4630" stroke="${INK}" stroke-width="5"/><path d="M-40-48L-50 48M40-48L50 48" stroke="${INK}" stroke-width="6"/>`))) +
    eye("PORT", 104, 262, 42, [[0, { lid:1, low:.55, arms:[65, 65] }], [h[0], { lid:.6 }], [b[4], { lid:1 }]], { blinks:[], move:glide([[0, 8], [D, 8]], a => `transform:rotate(${a}deg)`) }) + eye("STARBOARD", 188, 268, 42, [[0, { lid:1, low:.55, arms:[65, 65] }]], { blinks:[], move:glide([[0, -10], [D, -10]], a => `transform:rotate(${a}deg)`) }) + zzz(88, 206, -1) + zzz(206, 210, 1) +
    eye("IRIS", 478, 224, 64, [[0, { look:[-.7, -.6], lid:.25, mood:-10, arms:[50, 50] }], [b[2], { tear:1, mood:-20, pupil:1.2, low:.2 }], [h[0], { low:.45, blush:1, mood:-8 }], [b[4], { look:[-.8, -.7], pupil:1.35, low:.1, mood:-24 }], [b[6], { low:.4, mood:-6, tear:0 }], [h[1], { lid:.95, low:.55, mood:0 }]], { sing:m.lead, hop:6 }) + fireflies(18)); } },

{ file:"10-home-light", label:"Fireworks over the harbor: the lighthouse sees them home, and the deep one comes to the party", D:19.2, draw(){
  const m = music("HARBOR", "JIG", 100), b = m.bar, h = m.ho, s = sea(226, "#24407e", "#1c3368", "#15274f", 8);
  return camera([[0, [1, 0, 0]], [b[3], [1.08, -10, 0]], [b[5], [1.16, -30, 0]], [b[7], [1, 0, 0]]],
    sky("#0f1440", "#2c2a72", "#7a4a8c") + stars(40) + firework(90, 84, "#ff6f9c", [b[0] + .1, b[3], b[6]]) + firework(250, 62, "#7fe0ff", [b[1], b[4], b[7]]) + firework(420, 88, "#fff36b", [b[2], b[5], h[1]]) + firework(330, 120, "#9cff9e", [h[0], b[6] + 1.2]) + s[0] +
    eye("FATHOM", 60, 238, 60, [[0, { look:[.8, -.2], low:.3 }], [h[0], { fx:"star" }], [b[4], { fx:"", low:.55 }], [h[1], { fx:"heart", low:.3 }]], { sing:m.bass, hop:16 }) + s[1] +
    lighthouse(558, 104, 1, [[0, { lid:0, tear:1, pupil:1.3, look:[-.8, .4] }], [b[2], { low:.4, tear:0, blush:1 }], [h[0], { fx:"heart", low:.2 }], [b[4], { fx:"", low:.5 }], [h[1], { fx:"star", low:.1 }]], m, true) +
    `<path d="M-80 292H720V440H-80Z" fill="#6f6a8c" stroke="${INK}" stroke-width="6"/><path d="M-80 318H720M40 292V318M170 292V318M300 292V318M430 292V318M560 292V318M100 318V360M240 318V360M380 318V360M500 318V360" stroke="#524d70" stroke-width="4"/>` + dancers(m, true)) +
    notesUp(12, ["#ff9ab0", "#a8ffce", "#bcd0ff", "#ffe58a"]) + shout(150, 100, .7, "HO!", h, 1.5) + shout(420, 100, .7, "HO!", h.map(t => t + .07), 1.45, "#fff", "#17a05e", 8); } },

{ file:"11-into-the-sun", label:"Sunrise. The captain charges at the camera with the crew at both shoulders", D:18.46, draw(){
  const m = music("BOSUN", "HAUL", 104), b = m.bar, h = m.ho, q = 60 / 104;
  const side = s => [[0, { mood:14, lid:.2, look:[s * .2, 0], arms:[-20, 50] }], [h[0], { fx:"star", lid:0, arms:[-70, -70] }], [b[4], { fx:"flame", lid:.14, arms:[-30, 40] }], [h[1], { fx:"star", tear:1, lid:0, low:.3, arms:[-75, -75] }]];
  const run = kf([[0, "transform:translateY(0) rotate(-3deg)"], [q / 2, "transform:translateY(-12px) rotate(0deg)"], [q, "transform:translateY(0) rotate(3deg)"], [q * 1.5, "transform:translateY(-12px) rotate(0deg)"], [q * 2, "transform:translateY(0) rotate(-3deg)"]], q * 2, "ease-in-out");
  const cape = kf([[0, "transform:skewX(-6deg) scaleY(1)"], [.3, "transform:skewX(7deg) scaleY(1.06)"], [.6, "transform:skewX(-6deg) scaleY(1)"]], .6, "ease-in-out");
  return jolt([b[0] + .02, h[0], b[4], h[1]], camera([[0, [1, 0, 0]], [b[3], [1.12, 0, 0]], [b[4], [1, 0, 0]], [b[7], [1.22, 0, -4]], [D, [1.26, 0, -4]]],
    sky("#ff5a4a", "#ff9a3c", "#ffe27a") + sun(320, 190, 120, "#fff6c8", "#fff0a0", 14) + sea(264, "#e8683a", "#c94f3a", "#a83c3c", 18, 2.4).join("") +
    eye("PORT", 118, 214, 54, side(1), { sing:m.crew, hop:14, jig:q / 2, move:run }) + eye("STARBOARD", 522, 214, 54, side(-1), { sing:m.crew, hop:14, jig:q / 2, move:run }) +
    at(320, 206, g(run, g(cape, `<path d="M-60-20Q-124 26-146 108Q-108 90-88 122Q-62 96-40 118L0 60L40 118Q62 96 88 122Q108 90 146 108Q124 26 60-20Z" fill="#c81f3a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`) +
      eye("IRIS", 0, -10, 84, [[0, { mood:26, lid:.28, look:[0, 0], arms:[-30, 40] }], [b[1], { arms:[40, -50] }], [b[2], { arms:[-50, 40], lid:.36, low:.2 }], [h[0], { fx:"star", lid:0, low:.1, arms:[-70, -70], mood:12 }], [b[4], { fx:"flame", mood:30, lid:.2, low:.12, arms:[-40, 30] }], [b[6], { fx:"", tear:1, mood:16, pupil:1.3, lid:.1 }], [h[1], { fx:"star", low:.42, mood:0, lid:0, arms:[-75, -75] }]], { sing:m.lead, hop:12, jig:q / 2 })))), 8) +
    focus(320, 190, 215, "#fff", [[0, D]], .6) + shout(104, 92, .7, "HO!", h, 1.5) + shout(536, 92, .7, "HO!", h.map(t => t + .07), 1.45, "#fff", "#17a05e", 8) + flash([h[0], h[1]], "#fff6c8", .6); } },

{ file:"12-iris-out", label:"Sunset. Goodbyes, a long wave, and the picture closes down to the captain's eye, which closes too", D:22.15, draw(){
  const m = music("TIDE", "CAPSTAN", [100, 100, 100, 100, 100, 100, 84, 66]), b = m.bar, h = m.ho, end = m.end;
  const s = sea(238, "#8a4a7c", "#6c3a70", "#4c2a5c", 14, .6), wave = [];
  for (let t = b[1]; t < b[3]; t += .6) wave.push([t, { arms:[-70, 40] }], [t + .3, { arms:[-40, 40] }]);
  const bye = s => [[0, { look:[-s * .9, -.1], mood:-8 }], [b[2], { tear:1, arms:s > 0 ? [35, -60] : [-60, 35] }], [h[0], { low:.4, arms:[-60, -60] }], [b[4], { look:[s * .8, 0], tear:0, low:.3, arms:[35, 35] }], [b[6], { lid:.4 }], [h[1], { lid:0, low:.62, arms:[-65, -65] }]];
  defs.push(`<mask id="out"><rect width="${W}" height="${H}" fill="#fff"/><g transform="translate(320 186)">${g(kf([[0, "transform:scale(1)"], [b[6], "transform:scale(1)"], [h[1], "transform:scale(.24)"], [end - .7, "transform:scale(.2)"], [end - .15, "transform:scale(0)"], [D, "transform:scale(0)"]], D, "ease-in-out"), `<circle r="400" fill="#000"/>`)}</g></mask>`);
  return camera([[0, [1, 0, 0]], [b[3], [1, 0, 0]], [b[5], [1.16, 0, 0]], [D, [1.3, 0, 4]]],
    sky("#5a3a8c", "#e8688c", "#ffc46b") + sun(320, 232, 74, "#fff0b8", "#ffd98a", 60) + cloud(120, 90, 1, "#f7a9b8", 30) + cloud(520, 72, 1.2, "#f7a9b8", 26) + s[0] +
    eye("FATHOM", 556, 220, 62, [[0, { look:[-.8, 0], low:.2 }], [b[2], { tear:1, low:.35 }], [b[3], { lid:.3 }]], { sing:m.bass, hop:8, move:glide([[0, 0], [b[3], 0], [b[5], 190], [D, 190]], y => `transform:translateY(${y}px)`) }) + s[1] + rail(238) + deck(284) +
    eye("PORT", 142, 246, 46, bye(1), { sing:m.crew, hop:14 }) + eye("STARBOARD", 498, 246, 46, bye(-1), { sing:m.crew, hop:14 }) +
    eye("IRIS", 320, 206, 74, [[0, { look:[.9, .1], mood:-12, pupil:1.2 }], ...wave, [b[3], { arms:[40, 40], tear:1, low:.3 }], [b[4], { look:[0, 0], tear:0, low:.2, mood:0 }], [b[5], { low:.45, blush:1, lid:.15 }], [b[6], { low:.2, lid:.4 }], [h[1], { lid:.66, low:.35 }], [h[1] + 1.3, { lid:1, low:.55 }]], { sing:m.lead, hop:10, blinks:[b[0] + 1, b[4] + .5] })) +
    `<rect width="${W}" height="${H}" fill="#0b0716" mask="url(#out)"/>` + g(kf([[0, "opacity:0"], [end - .2, "opacity:0"], [end + .1, "opacity:1"], [D, "opacity:1"]]), `<text x="320" y="196" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="40" fill="#fff0d0">fin</text>`); } },

{ file:"00-the-cast", label:"The cast of eyeballs: Iris, Port, Starboard, Fathom, Gale, Lantern and Harbor", D:9.6, draw(){
  const beats = Array.from({ length:16 }, (_, i) => i * .6), name = (x, y, t, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="17" fill="${c}" stroke="${INK}" stroke-width="4" paint-order="stroke">${t}</text>`;
  const mix = (a, b, c) => [[0, a], [2.4, b], [4.8, c], [7.2, a]];
  return sky("#ffd98a", "#ffb36b", "#f0846b") + sun(320, 180, 0, "#fff", "#ffe9b0", 30) +
    eye("GALE", 70, 86, 44, mix({ mood:28, lid:.3, low:.2 }, { look:[.8, .4] }, { lid:0, low:0, pupil:1.4 }), { sing:beats, hop:5 }) + eye("FATHOM", 212, 92, 32, mix({ lid:.4 }, { lid:.1, look:[-.8, .3] }, { fx:"heart", low:.4 }), { sing:beats, hop:5 }) + eye("LANTERN", 468, 86, 40, mix({ lid:.35, low:.2 }, { low:.6, blush:1 }, { lid:.1, tear:1 }), { sing:beats, hop:5 }) + eye("HARBOR", 574, 86, 40, mix({ look:[-.8, 0] }, { fx:"star" }, { fx:"", low:.5, blush:1 }), { sing:beats, hop:5 }) +
    eye("PORT", 150, 240, 50, mix({ look:[.8, 0], mood:8 }, { fx:"swirl", mood:-18, sweat:1 }, { fx:"star", mood:0, sweat:0, arms:[-65, -65] }), { sing:beats, hop:18 }) + eye("STARBOARD", 490, 240, 50, mix({ look:[-.8, 0], mood:8 }, { pupil:.35, lid:0, sweat:1, mood:-20 }, { pupil:1, fx:"star", mood:0, sweat:0, arms:[-65, -65] }), { sing:beats, hop:18 }) +
    eye("IRIS", 320, 228, 66, mix({ mood:20, lid:.25, arms:[30, -55] }, { fx:"flame", mood:30, vein:1 }, { fx:"", vein:0, mood:-20, tear:1, pupil:1.35 }), { sing:beats, hop:14 }) +
    name(70, 152, "GALE", "#ffe23d") + name(212, 160, "FATHOM", "#b8fff4") + name(468, 152, "LANTERN", "#fff2c0") + name(574, 152, "HARBOR", "#e8fbff") + name(150, 336, "PORT", "#ff9a9a") + name(320, 336, "CAPTAIN IRIS", "#ffe08a") + name(490, 336, "STARBOARD", "#a8ffb0"); } },
];

export function drawShot(shot){
  css = []; defs = []; uid = 0; D = shot.D; seed = 7 + SHOTS.indexOf(shot) * 7919;
  const body = shot.draw();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${shot.label.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">\n` +
    `<!-- GENERATED by tools/shanty_stage.mjs. Do not edit. -->\n<style>${css.join("\n")}</style>\n<defs>${defs.join("\n")}<clipPath id="frame"><rect width="${W}" height="${H}"/></clipPath></defs>\n` +
    `<g clip-path="url(#frame)">${body}\n<path d="M0 0H${W}V20H0ZM0 ${H - 20}H${W}V${H}H0Z" fill="#0b0716"/></g>\n</svg>\n`;
}
export { SHOTS };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)){
  fs.mkdirSync(OUT, { recursive:true });
  let stale = 0;
  for (const s of SHOTS){
    const file = path.join(OUT, s.file + ".svg"), text = drawShot(s);
    if (process.argv.includes("--check")){ if (!fs.existsSync(file) || fs.readFileSync(file, "utf8").replace(/\r\n?/g, "\n") !== text){ stale++; console.log("stale  " + s.file); } continue; }
    fs.writeFileSync(file, text); console.log(s.file + ".svg  " + Math.round(text.length / 1024) + " KB");
  }
  process.exit(stale ? 1 : 0);
}
