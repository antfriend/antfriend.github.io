// Five round windows in brass, on the card at the end of the first year (main.js). Their shutters open a crack, one after the other, and snap shut again. Behind them is what comes later. One can see that there is
// something, and that is all: each of them shuts just before one would know what it is. Whoever taps on one of them may have another look.
//
// What is behind them, from the left: what they can be to each other, what becomes of five of them, somebody who is at work at night, somebody at the bottom of the big tank, and where one of them goes in the end
import { INK, PAINT, ball } from "./art.js"; import { luna } from "./robot.js"; import { make } from "./sky.js";
const TAU = Math.PI * 2, { sin, cos, min, max, floor, hypot, sqrt, exp } = Math, mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

export const ASKS = ["What are all those arms for?", "Who is that?", "Who is at work at night?", "What sleeps down there?", "And who made that light?"];
// the first of them opens after so many seconds, then the next one, and so on; how long each of them is open; and how long it takes until all of it begins again
export const FIRST = 1.2, NEXT = 1.5, OPEN = 1.7, AGAIN = ASKS.length * NEXT + 1.6;
const R = 41, NIGHT = [[-26, -24, 1.1], [-9, -33, .8], [20, -30, 1.2], [31, -12, .8], [-34, -4, .7], [30, 20, 1], [-28, 22, .9], [6, 33, .8]];
const disc = (c, x, y, r, fill, w = 0, edge = INK) => { c.beginPath(); c.arc(x, y, max(0, r), 0, TAU); if (fill){ c.fillStyle = fill; c.fill(); } if (w){ c.lineWidth = w; c.strokeStyle = edge; c.stroke(); } }, wash = (c, ...stops) => { const g = c.createLinearGradient(0, -R, 0, R); stops.forEach((q, i) => g.addColorStop(i / (stops.length - 1), q)); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); };
// what one sees through it. `u` is for how many seconds it has been open, and `eyes` are the colours of those who live in this tank
const SEEN = [
  // two arms that feel for each other
  (c, u, t, eyes) => {
    wash(c, "#2f8f9c", "#123a5a"); const near = soft(u / OPEN), arm = (from, by, to, P, side) => { const at = k => [(1 - k) ** 2 * from[0] + 2 * k * (1 - k) * by[0] + k * k * to[0], (1 - k) ** 2 * from[1] + 2 * k * (1 - k) * by[1] + k * k * to[1]]; for (const [more, fill] of [[2, INK], [0, P.skin]]) for (let k = 0; k <= 1; k += .03){ const [x, y] = at(k); disc(c, x, y, mix(11, 3.4, k) + more, fill); } for (let k = .1; k < .95; k += .13){ const [x, y] = at(k); disc(c, x + side * 1.5, y + side * mix(5, 1.4, k), mix(2.5, 1, k), P.light); } }, gap = mix(19, 2.6, near) + sin(t * 9) * .7;
    arm([-44, 30], [-24, -6 + 5 * sin(t * 2)], [-gap, 1 + 2 * sin(t * 3)], PAINT[eyes[0].cap], 1); arm([44, -30], [26, 8 + 5 * sin(t * 2.3)], [gap, -1 - 2 * sin(t * 2.6)], PAINT[eyes[1].cap], -1);
  },
  // something big, and one eye after the other opens in it
  (c, u, t, eyes) => {
    wash(c, "#2b3f8c", "#0d1238"); c.fillStyle = "#0a0c24"; c.beginPath(); c.moveTo(-60, 60); for (let i = 0; i <= 24; i++){ const a = Math.PI + i * Math.PI / 24; c.lineTo(cos(a) * (37 + 2 * sin(t * 2 + i)), 8 + sin(a) * (36 + 2 * sin(t * 1.7 + i * 1.3))); } c.lineTo(60, 60); c.closePath(); c.fill();
    for (let i = 0; i < 5; i++){ const q = clamp((u - .12 - .24 * i) / .16, 0, 1), a = -Math.PI / 2 + [0, 2, 4, 1, 3][i] * TAU / 5, e = eyes[i % eyes.length]; if (q <= 0) continue; c.save(); c.translate(cos(a) * 18.5, 5 + sin(a) * 18.5); c.scale(1, q); ball(c, { cap:e.cap, iris:e.iris, r:8.6, t, gaze:-Math.PI / 2, out:u > 1.2 ? 1 : .35 + .2 * i % 1, pupil:u > 1.2 ? 1.5 : .9 }); c.restore(); }
  },
  // somebody is hammering by the light of a lantern, and one sees no more than a shadow on the wall
  (c, u, t) => {
    const blow = [.3, .72, 1.14].reduce((a, q) => u > q ? u - q : a, 9), down = blow < .3 ? exp(-blow * 9) : [.3, .72, 1.14].some(q => q - u > 0 && q - u < .09) ? .7 : 0, sway = .22 * sin(t * 2.4), g = c.createRadialGradient(-16, -12, 2, -16, -12, 62); g.addColorStop(0, "#ffd98a"); g.addColorStop(.35, "#b8703a"); g.addColorStop(1, "#24142c"); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R);
    c.lineWidth = 1.6; c.strokeStyle = "rgba(30,14,26,.75)"; c.beginPath(); for (const y of [-27, -9, 9, 27]){ c.moveTo(-R, y + (down > .3 ? 1.2 : 0)); c.lineTo(R, y); } c.stroke();
    c.save(); c.translate(36, 34); c.rotate(mix(-.35, -1.05, down)); c.fillStyle = "rgba(22,10,24,.86)"; c.fillRect(-3.4, -52, 6.8, 60); c.fillRect(-17, -60, 31, 14); c.beginPath(); c.arc(0, 10, 17, 0, TAU); c.fill(); c.restore(); if (blow < .3) for (let i = 0; i < 6; i++){ const a = -2.9 + i * .5, r = 6 + 60 * blow; disc(c, -14 + cos(a) * r, 10 + sin(a) * r, 2 * (1 - blow / .3), "#fff3c0"); }
    c.save(); c.translate(-16, -42); c.rotate(sway); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 20); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.roundRect(-7, 20, 14, 18, 3); c.fillStyle = "#fff0b4"; c.fill(); c.lineWidth = 2.6; c.stroke(); c.restore();
  },
  // somebody very big who is asleep, or not quite
  (c, u, t) => {
    wash(c, "#0b0a24", "#1d1440"); const wake = soft((u - .35) / .5) * 13, W = 52, lid = (y, dir) => { c.beginPath(); c.moveTo(-W, 4); c.quadraticCurveTo(0, 4 + y * 2, W, 4); c.lineTo(W, 4 + dir * 60); c.lineTo(-W, 4 + dir * 60); c.closePath(); };
    c.save(); c.beginPath(); c.moveTo(-W, 4); c.quadraticCurveTo(0, 4 - wake * 2, W, 4); c.quadraticCurveTo(0, 4 + wake, -W, 4); c.clip(); c.fillStyle = "#fff6dc"; c.fillRect(-W, -R, 2 * W, 2 * R); const x = 9 * sin(t * 1.3), g = c.createRadialGradient(x, 2, 6, x, 2, 24); g.addColorStop(0, "#7a2410"); g.addColorStop(.5, "#ffb05f"); g.addColorStop(1, "#e2622e"); disc(c, x, 2, 23, g, 2); disc(c, x, 2, 9.5, INK); disc(c, x - 6, -5, 3, "#fff"); c.restore();
    lid(-wake, -1); c.fillStyle = "#3a2c6c"; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); lid(wake / 2, 1); c.fillStyle = "#2c2158"; c.fill(); c.stroke(); c.lineWidth = 2; c.strokeStyle = "rgba(150,128,220,.45)"; for (const y of [-15, -23]){ c.beginPath(); c.moveTo(-34, y + 9); c.quadraticCurveTo(0, y - wake * 1.2, 34, y + 9); c.stroke(); }
    for (let i = 0; i < 4; i++){ const k = (t * .35 + i * .27) % 1; disc(c, -24 + 15 * i + 3 * sin(t * 2 + i), 38 - 76 * k, 1.5 + i % 2, null, 1, `rgba(200,210,255,${.6 * (1 - k)})`); }
  },
  // and a light goes on where nobody lives
  (c, u, t) => {
    wash(c, "#0a0b22", "#17142b"); for (const [x, y, r] of NIGHT) disc(c, x, y, r * (.8 + .3 * sin(t * 3 + x)), "#fff6d8"); const on = u < .5 ? 0 : u < .95 ? .5 + .5 * sin((u - .5) * 40) : 1; c.save(); c.translate(-9, 9); c.scale(.17, .17); luna(c, () => { c.globalAlpha = on; c.fillStyle = "#ffc45e"; c.fillRect(-60, -60, 120, 120); c.globalAlpha = 1; }); c.restore();
    if (on > 0){ const g = c.createRadialGradient(7, 12, 2, 7, 12, 26); g.addColorStop(0, `rgba(255,214,120,${.65 * on})`); g.addColorStop(1, "rgba(255,190,90,0)"); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); }
  },
];
/* ---- the window itself. Its shutter is like that of a camera: seven blades, and a hole between them that is `a` of it all ---- */
function shutter(c, a){
  const N = 7, r = max(.03, a) * R * 1.12, rot = .4 + 1.5 * (1 - a), V = Array.from({ length:N }, (_, k) => [cos(rot + k * TAU / N) * r, sin(rot + k * TAU / N) * r]); if (a > .97) return;
  c.beginPath(); c.arc(0, 0, R + 1, 0, TAU); V.forEach(([x, y], k) => c[k ? "lineTo" : "moveTo"](x, y)); c.closePath(); const g = c.createLinearGradient(-R, -R, R, R); g.addColorStop(0, "#c08f49"); g.addColorStop(.5, "#8a6232"); g.addColorStop(1, "#5f4124"); c.fillStyle = g; c.fill("evenodd");
  // the edge of each of them runs from one corner of the hole past the next one, and on to the rim
  c.beginPath(); V.forEach(([x, y], k) => { const [x1, y1] = V[(k + 1) % N], l = hypot(x1 - x, y1 - y), dx = (x1 - x) / l, dy = (y1 - y) / l, p = x * dx + y * dy, far = -p + sqrt(max(0, p * p - r * r + R * R)); c.moveTo(x, y); c.lineTo(x + dx * far, y + dy * far); }); c.lineWidth = 1.8; c.strokeStyle = INK; c.stroke();
}
function frame(c){
  c.beginPath(); c.arc(0, 0, 49, 0, TAU); c.arc(0, 0, R, 0, TAU, true); const g = c.createLinearGradient(-40, -45, 40, 45); g.addColorStop(0, "#ffe7a4"); g.addColorStop(.45, "#d6a94e"); g.addColorStop(1, "#8d6a35"); c.fillStyle = g; c.fill(); disc(c, 0, 0, 48.5, null, 2.4); disc(c, 0, 0, R, null, 2.4); for (let i = 0; i < 8; i++) disc(c, cos((i + .5) * TAU / 8) * 44.8, sin((i + .5) * TAU / 8) * 44.8, 1.9, "#fff3cf", 1);
  c.beginPath(); c.arc(0, 0, 35, 3.55, 4.5); c.lineWidth = 3; c.lineCap = "round"; c.strokeStyle = "rgba(255,255,255,.34)"; c.stroke();
}
// how far it is open so many seconds after it has begun to open
const gap = u => u < 0 || u > OPEN + .25 ? 0 : soft(u / .22) * (1 - soft((u - OPEN) / .2));

// for how many seconds the window `i` has been open, and how far it is open, `t` seconds after the card has come. `mine` is how long ago somebody has tapped on it. Then it opens wider, and if it was its turn
// to open just then, it leaves that out
export const opened = (i, t, mine = Infinity) => { const q = t - FIRST - i * NEXT, u = q < 0 ? -1 : q % AGAIN, rest = mine - OPEN - .3; return rest < 0 ? { u:mine, a:.86 * gap(mine) } : { u, a:u > rest ? 0 : .62 * gap(u) }; };
// one of them, in a space that goes from -50 to 50
export function peep(c, i, { u, a }, t, eyes){
  c.save(); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.clip(); if (a > .02){ c.save(); SEEN[i](c, u, t, eyes); c.restore(); } else { c.fillStyle = "#0a0716"; c.fillRect(-R, -R, 2 * R, 2 * R); } shutter(c, .07 + a); c.restore(); frame(c);
}
// for those who do not want anything to move all of them stand half open
export const STILL = { u:1, a:.62 };

/* `eyes` are those who live in the tank, for the arms and the eyes that one sees are theirs. `calm` is for those who do not want anything to move. And `said` is told which one has just opened, so that one can
   hear it. What comes back is what belongs on the card, and something that draws it. A mouse that only lies there when the card comes does not open anything before it is its turn */
export function teaser(eyes, { calm = false, said = () => {} } = {}){
  let from = null, told = -1; const again = ASKS.map(() => null), pages = ASKS.map(() => make("canvas", { "aria-hidden":"true" })), list = ASKS.map((q, i) => make("li", { class:calm ? "seen" : null, on:{ click:() => look(i), pointerenter:e => { if (e.pointerType === "mouse" && i <= told) look(i); } } }, pages[i], q)), node = make("ul", { class:"peeps" }, ...list);
  let clock = 0; function look(i){ if (calm || from === null || again[i] !== null && clock - again[i] < OPEN + .4) return; again[i] = clock; list[i].classList.add("seen"); said(i); }
  return { node, draw(now){
    clock = now; from ??= now; const t = now - from;
    pages.forEach((page, i) => {
      const k = min(3, devicePixelRatio || 1), w = Math.round((page.clientWidth || 90) * k), mine = again[i] === null ? Infinity : now - again[i], c = page.getContext("2d");
      if (!calm && i > told && t >= FIRST + i * NEXT){ told = i; list[i].classList.add("seen"); if (mine > OPEN) said(i); } if (page.width !== w) page.width = page.height = w;
      c.setTransform(w / 100, 0, 0, w / 100, w / 2, w / 2); c.clearRect(-50, -50, 100, 100); c.lineJoin = c.lineCap = "round"; peep(c, i, calm ? STILL : opened(i, t, mine), calm ? 1 : now, eyes);
    });
  } };
}
// what one hears behind them. It is far away
export const HEARD = [() => [{ s:"see", n:60, t:.7, v:.3 }], () => [{ s:"whoom", n:43, v:.4 }, ...[0, 1, 2, 3, 4].map(i => ({ s:"tock", n:57 + 3 * i, t:.12 + .24 * i, v:.2 }))], () => [.3, .72, 1.14].map(t => ({ s:"rap", n:50, t, v:.5 })), () => [{ s:"yawn", n:45, t:.25, v:.4 }], () => [{ s:"ting", n:76, t:.5, v:.2 }, { s:"toot", t:.95, v:.34 }]].map((f, i) => () => [{ s:"servo", n:52 + 2 * i, v:.16 }, ...f().map(q => ({ ...q, far:true }))]);
