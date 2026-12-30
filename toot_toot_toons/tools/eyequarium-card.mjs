// The Eyequarium's card on the home globe, art/eyequarium-card.svg: three of its eyeballs under the brass sun.
// A light sinks, all of them watch it, one of them takes it, and for a moment there is a star in its eye; then
// another light, for another of them. The card is small there (some 60 to 140 dots wide), so everything in it is
// big and plain. It is one file with no script and no font, and it stands still for a reader who asks for that.
//
//   node tools/eyequarium-card.mjs            write the file
//   node tools/eyequarium-card.mjs --check    exit 1 if the file differs from what this would write
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { INK, PAINT } from "../aquarium/art.js";

export const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "art", "eyequarium-card.svg"), D = 10;
const W = 312, H = 470, STEP = .125, TAU = Math.PI * 2, SUN = { x:156, y:72 };
const n = x => String(+x.toFixed(2)), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), part = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const wave = (t, turns, phase = 0) => Math.sin(TAU * (t / D * turns + phase));      // whole turns in a round, so that its end is its beginning

/* ---- who is there, and what falls. `takes` is the light that one takes ---- */
const EYES = [
  { cap:2, r:46, x:100, y:206, sway:9, bob:9, turns:1, phase:.1, takes:0, side:1, blinks:[.6, 6.9] },
  { cap:4, r:31, x:244, y:156, sway:8, bob:10, turns:1, phase:.55, takes:1, side:-1, blinks:[1.5, 4.6] },
  { cap:0, r:26, x:232, y:252, sway:10, bob:7, turns:1, phase:.8, takes:-1, side:-1, blinks:[2.9, 9.1] },
];
const LIGHTS = [{ from:.4, taken:4 }, { from:5.3, taken:8.3 }];
const drift = (e, t) => ({ x:e.x + e.sway * wave(t, e.turns, e.phase), y:e.y + e.bob * wave(t, e.turns * 2, e.phase) });
// where each light is: down from the sun to the front of the one that takes it, and then into it
const goal = (i, t) => { const e = EYES.find(o => o.takes === i), p = drift(e, t); return { x:p.x + e.side * e.r * 1.75, y:p.y - e.r * 1.1 }; };
const light = (i, t) => { const { from, taken } = LIGHTS[i], a = { x:SUN.x, y:SUN.y + 34 }, b = goal(i, t), u = part(t, from, taken - .5), e = EYES.find(o => o.takes === i), p = drift(e, t), v = part(t, taken - .4, taken);
  const x = a.x + (b.x - a.x) * u + 7 * Math.sin(t * 3) * u * (1 - u) * 4, y = a.y + (b.y - a.y) * u; return { x:x + (p.x - x) * v, y:y + (p.y - y) * v, k:part(t, from, from + .4) * (1 - part(t, taken - .16, taken)) }; };
// everybody looks at the light that is falling, at the one that has just got it, and otherwise at you
function look(e, t){
  const p = drift(e, t); let x = 0, y = .12;
  LIGHTS.forEach((l, i) => { const on = part(t, l.from, l.from + .35) * (1 - part(t, l.taken + (e.takes === i ? 0 : .7), l.taken + (e.takes === i ? .3 : 1.1))); if (on > 0){ const q = t < l.taken - .3 ? light(i, t) : drift(EYES.find(o => o.takes === i), t), d = Math.hypot(q.x - p.x, q.y - p.y) || 1, far = e.takes === i && t > l.taken - .4 ? 1 - part(t, l.taken - .4, l.taken) : 1; x = x * (1 - on) + (q.x - p.x) / d * on * far; y = y * (1 - on) + (q.y - p.y) / d * on * far; } });
  return { x, y };
}
const pride = (e, t) => e.takes < 0 ? 0 : part(t, LIGHTS[e.takes].taken - .1, LIGHTS[e.takes].taken + .15) * (1 - part(t, LIGHTS[e.takes].taken + 1.1, LIGHTS[e.takes].taken + 1.5));

/* ---- moving pictures: a rule for each thing that moves, sampled over the round ---- */
const rules = [];
const moves = fn => { const name = "m" + rules.length; let s = "", last = null; const N = Math.round(D / STEP), at = Array.from({ length:N + 1 }, (_, i) => fn(i === N ? 0 : i * STEP)); at.forEach((v, i) => { if (v === last && v === at[i + 1]) return; last = v; s += `${n(i / N * 100)}%{${v}}`; }); rules.push(`@keyframes ${name}{${s}}.${name}{animation:${name} ${D}s linear infinite}`); return name; };
const g = (cls, inner, extra = "") => `<g${cls ? ` class="${cls}"` : ""}${extra}>${inner}</g>`, move = (x, y, more = "") => `transform:translate(${n(x)}px,${n(y)}px)${more}`;

/* ---- an arm: three lengths, each hung on the one before, and each a little later in its swing ---- */
function arm(r, long, wide, bend, i, color, extra){
  const len = r * long / 3, link = k => { const w = wide * r * [1, .72, .46][k] + extra; return g("s", `<path d="M0 0H${n(len)}" stroke="${color}" stroke-width="${n(w)}"/>` + (k < 2 ? `<g transform="translate(${n(len)})">${link(k + 1)}</g>` : ""), ` style="--a:${n(bend - 13 - 4 * k)}deg;--b:${n(bend + 13 + 4 * k)}deg;animation-delay:-${n((i * .37 + 2.5 - k * .32) % 2.5)}s"`); };
  return link(0);
}
function creature(e, i){
  const P = PAINT[e.cap], r = e.r, ink = r * .1, back = Array.from({ length:7 }, (_, k) => ({ a:90 + (k - 3) * 27, bend:(k - 3) * -7, dark:k % 2 === 1 })).sort((a, b) => b.dark - a.dark);
  const arms = back.map((q, k) => `<g transform="rotate(${q.a}) translate(${n(r * .85)})">${arm(r, q.dark ? 1.35 : 1.6, .3, q.bend, k + i * 2, INK, ink * 2)}${arm(r, q.dark ? 1.35 : 1.6, .3, q.bend, k + i * 2, q.dark ? P.dark : P.skin, 0)}</g>`).join("");
  const iris = moves(t => { const v = look(e, t); return move(v.x * r * .37, v.y * r * .37); }), glint = moves(t => { const v = look(e, t); return move(v.x * r * .32, v.y * r * .32); });
  const lid = moves(t => { const b = Math.max(...e.blinks.map(a => { const d = Math.abs(t - a); return d < .13 ? 1 : 0; })); return `transform:scaleY(${b ? 1 : .001})`; });
  const star = moves(t => `transform:scale(${n(pride(e, t))}) rotate(${n(20 * Math.sin(t * 5))}deg)`), glow = moves(t => `opacity:${n(.12 + .88 * pride(e, t))}`), at = moves(t => { const p = drift(e, t); return move(p.x, p.y, ` rotate(${n(7 * wave(t, e.turns, e.phase + .25))}deg) scale(${n(1 + .07 * pride(e, t))})`); });
  const points = Array.from({ length:10 }, (_, k) => { const a = -TAU / 4 + k * TAU / 10, q = r * (k % 2 ? .17 : .4); return n(Math.cos(a) * q) + " " + n(Math.sin(a) * q); }).join("L");
  return g(at, `<circle class="${glow}" r="${n(r * 2.1)}" fill="url(#glow)"/>` + g("", arms, ' fill="none" stroke-linecap="round"')
    + `<circle r="${n(r * 1.2)}" fill="${P.skin}" stroke="${INK}" stroke-width="${n(ink)}"/><path d="M${n(-r * .92)} ${n(-r * .58)}A${n(r * 1.09)} ${n(r * 1.09)} 0 0 1 ${n(r * .3)} ${n(-r * 1.05)}" fill="none" stroke="${P.light}" stroke-width="${n(r * .09)}" stroke-linecap="round"/>`
    + `<circle r="${n(r)}" fill="#fffdf4"/><g clip-path="url(#ball${i})">` + g(iris, `<circle r="${n(r * .55)}" fill="${P.iris[3]}"/><circle r="${n(r * .49)}" fill="${P.iris[2]}"/><circle r="${n(r * .36)}" fill="${P.iris[1]}"/><circle r="${n(r * .27)}" fill="${INK}"/><path class="${star}" d="M${points}Z" fill="#fff36b" stroke="#fff" stroke-width="${n(r * .05)}"/>`)
    + g(glint, `<ellipse cx="${n(-r * .2)}" cy="${n(-r * .22)}" rx="${n(r * .15)}" ry="${n(r * .19)}" fill="#fff"/>`) + `<path d="M${n(-r)} 0A${n(r)} ${n(r)} 0 0 1 ${n(r)} 0C${n(r * .84)} ${n(-r * .95)} ${n(-r * .84)} ${n(-r * .95)} ${n(-r)} 0Z" fill="#4a3f8f" fill-opacity=".25"/>`
    + `<g transform="translate(0 ${n(-r)})"><rect class="${lid}" x="${n(-r)}" y="0" width="${n(2 * r)}" height="${n(2 * r)}" fill="${P.skin}"/></g></g><circle r="${n(r)}" fill="none" stroke="${INK}" stroke-width="${n(ink)}"/>`);
}

/* ---- the tank ---- */
const gear = (R, teeth, deep) => { let d = ""; for (let i = 0; i < teeth; i++) for (const [u, q] of [[0, R], [.2, R + deep], [.5, R + deep], [.7, R]]){ const a = (i + u) / teeth * TAU; d += (d ? "L" : "M") + n(Math.cos(a) * q) + " " + n(Math.sin(a) * q); } return d + "Z"; };
const wheel = `<g transform="translate(156 268)" opacity=".5"><g class="slow"><path d="${gear(138, 30, 11)}M126 0A126 126 0 1 0 -126 0A126 126 0 1 0 126 0Z" fill="#d9bd62" fill-rule="evenodd" stroke="#6b5a2c" stroke-width="3"/><path d="M-126 0H126M0-126V126" stroke="#b59a4c" stroke-width="9"/><circle r="17" fill="#d9bd62" stroke="#6b5a2c" stroke-width="3"/></g></g>`;
const rays = Array.from({ length:12 }, (_, i) => `<path d="M-8-31L0-${i % 2 ? 46 : 55}L8-31Z" transform="rotate(${i * 30})" fill="${i % 2 ? "#ff9f3d" : "#ffd23f"}"/>`).join("");
const sun = `<circle cx="${SUN.x}" cy="${SUN.y}" r="150" fill="url(#shine)"/><path d="M156 0V48" stroke="#8a6a24" stroke-width="7"/><g transform="translate(${SUN.x} ${SUN.y})"><g class="slow" stroke="#8a5a12" stroke-width="3" stroke-linejoin="round">${rays}</g><circle r="32" fill="#ffe04a" stroke="#8a5a12" stroke-width="4"/><path d="M-20-10A23 23 0 0 1 2-23" fill="none" stroke="#fffbd8" stroke-width="5" stroke-linecap="round"/></g>`;
const beams = [[-46, 40, .2], [6, 34, .16], [52, 44, .18]].map(([x, w, o], i) => `<path class="beam" style="animation-delay:-${i * 1.7}s" d="M156 78L${156 + x * 4} 470H${156 + x * 4 + w * 3}Z" fill="#fff" fill-opacity="${o}"/>`).join("");
const weed = (x, h, c, i) => `<g transform="translate(${x} 424)"><path class="weed" style="animation-delay:-${n(i * .7)}s" d="M-9 0C-16 ${-h * .4} 7 ${-h * .6} 0 ${-h}C16 ${-h * .6} 2 ${-h * .35} 9 0Z" fill="${c}" stroke="${INK}" stroke-width="3"/></g>`;
const weeds = [[14, 128, "#8b4a7d"], [32, 88, "#2f9a68"], [282, 104, "#2f9a68"], [300, 146, "#8b4a7d"]].map((a, i) => weed(...a, i)).join("");
const floor = `<path d="M0 418Q80 402 156 414T312 410V470H0Z" fill="#d9a766" stroke="${INK}" stroke-width="4"/>` + [[36, 436], [88, 428], [140, 440], [190, 430], [246, 438], [288, 428]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${9 + i % 3 * 2}" ry="6" fill="${["#9c8fc9", "#e8c48c", "#c77f5a"][i % 3]}" stroke="${INK}" stroke-width="2"/>`).join("");
const bubbles = [[58, 4, 5.2, 0], [186, 6, 6.4, 2.2], [276, 4.5, 5.6, 3.9], [128, 3.5, 7, 5.1]].map(([x, r, d, o]) => `<circle class="bub" style="animation-duration:${d}s;animation-delay:-${o}s" cx="${x}" cy="400" r="${r}" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="2"/>`).join("");
const falling = () => LIGHTS.map((_, i) => g(moves(t => { const p = light(i, t); return move(p.x, p.y, ` scale(${n(Math.max(.001, p.k))})`); }), `<circle r="30" fill="url(#glow)"/><path d="M0-17C4-10 11-6 10 3C9 12-9 12-10 3C-11-6-4-10 0-17Z" fill="#ffd23f" stroke="#7a4a10" stroke-width="3.5" stroke-linejoin="round"/>`)).join("");

/* ---- the name, in letters drawn with a pen ---- */
const PEN = { T:"M-10-14H10M0-14V14", H:"M-9-14V14M9-14V14M-9 0H9", E:"M8-14H-7V14H8M-7 0H5", Y:"M-10-14L0 1L10-14M0 1V14", Q:"M0-14C-14-14-14 14 0 14C14 14 14-14 0-14ZM4 6L11 15", U:"M-9-14V4C-9 17 9 17 9 4V-14", A:"M-10 14L0-14L10 14M-6 5H6", R:"M-8 14V-14H1C12-14 12 1 1 1H-8M2 1L10 14", I:"M0-14V14", M:"M-11 14V-14L0 4L11-14V14" }, WIDE = { E:25.5, I:14, M:33, T:28, Q:33 };
function word(text, y, k, lift){ const w = [...text].map(c => WIDE[c] || 30), all = w.reduce((a, b) => a + b); let x = -all / 2; return `<g transform="translate(156 ${y}) scale(${k})">` + [...text].map((c, i) => { const cx = x + w[i] / 2; x += w[i]; return `<path d="${PEN[c]}" transform="translate(${n(cx)} ${n((i % 2 ? 1 : -1) * lift)})"/>`; }).join("") + "</g>"; }
const name = word("THE", 305, .62, 0) + word("EYEQUARIUM", 341, .98, 1.4), title = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="${INK}" stroke-width="17">${name}</g><g stroke="#e2231a" stroke-width="7.5" transform="translate(0 3.5)">${name}</g><g stroke="#fff3d6" stroke-width="7">${name}</g></g>`;

export function draw(){
  rules.length = 0; const eyes = EYES.map(creature), order = [eyes[2], eyes[1], eyes[0]].join(""), drops = falling();
  const css = rules.join("\n") + `
.s{animation:s 1.25s ease-in-out infinite alternate}@keyframes s{from{transform:rotate(var(--a))}to{transform:rotate(var(--b))}}
.slow{animation:slow 60s linear infinite}@keyframes slow{to{transform:rotate(360deg)}}
.beam{animation:beam 2.5s ease-in-out infinite alternate}@keyframes beam{from{opacity:.35}to{opacity:1}}
.weed{animation:weed 2.5s ease-in-out infinite alternate}@keyframes weed{from{transform:rotate(-5deg)}to{transform:rotate(6deg)}}
.bub{animation:bub 6s linear infinite}@keyframes bub{0%{transform:translate(0,0);opacity:0}8%{opacity:1}50%{transform:translate(9px,-170px)}90%{opacity:1}100%{transform:translate(0,-340px);opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation-play-state:paused!important}}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="The Eyequarium: three eyeballs with swaying arms swim under a brass sun. A light sinks, all of them watch it, and one of them takes it">
<!-- GENERATED by tools/eyequarium-card.mjs. Do not edit. -->
<style>${css}</style>
<defs><linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6f0"/><stop offset=".45" stop-color="#2f97cf"/><stop offset="1" stop-color="#164f92"/></linearGradient><radialGradient id="shine"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#e6fbff" stop-opacity=".6"/><stop offset="1" stop-color="#e6fbff" stop-opacity="0"/></radialGradient><radialGradient id="glow"><stop offset="0" stop-color="#fff2a8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffdc6a" stop-opacity=".5"/><stop offset="1" stop-color="#ffdc6a" stop-opacity="0"/></radialGradient>${EYES.map((e, i) => `<clipPath id="ball${i}"><circle r="${e.r}"/></clipPath>`).join("")}</defs>
<rect width="${W}" height="${H}" fill="url(#water)"/>
${wheel}${beams}${sun}${bubbles}${weeds}${floor}
${order}
${drops}
${title}
</svg>
`;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)){
  const now = draw(), same = fs.existsSync(FILE) && fs.readFileSync(FILE, "utf8").replace(/\r\n/g, "\n") === now;
  if (process.argv.includes("--check")){ console.log(same ? "eyequarium-card.svg is as drawn" : "eyequarium-card.svg differs"); process.exit(same ? 0 : 1); }
  fs.writeFileSync(FILE, now); console.log("eyequarium-card.svg", Math.round(now.length / 1024) + " KB");
}
