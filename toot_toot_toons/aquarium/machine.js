// What stands behind the tank: a toy theatre with a clockwork sky. One great wheel carries the sun on one end of a
// beam and the moon on the other. It ticks on once every beat, and by day it drives the pump.
import { INK, star } from "./art.js";
const TAU = Math.PI * 2, { sin, cos, min, max, floor } = Math, mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), blend = (a, b, k) => { a = hex(a); b = hex(b); return `rgb(${a.map((v, i) => Math.round(mix(v, b[i], k))).join(",")})`; };
const BRASS = "#d9a441", PALE = "#ffe08a", DARK = "#8f5a1e", EDGE = "#3d2413";

// the sky through a whole turn: [when, top, middle, horizon]
const SKY = [[0, "#3f4f9e", "#e88a86", "#ffc27a"], [.05, "#5a86cc", "#ffc3a0", "#ffe3a6"], [.13, "#46a9e0", "#a9e0ee", "#fff0c4"], [.25, "#3aa0e4", "#8fdcf4", "#e4fbf4"], [.38, "#4a9fdc", "#b4dfe6", "#ffeab4"], [.46, "#5c6fc0", "#ff9f7e", "#ffc55e"], [.51, "#3a357f", "#c4567e", "#ff8a50"], [.57, "#1d1c52", "#4a3580", "#8a4a86"], [.75, "#0c1036", "#1c2560", "#33468c"], [.93, "#171b52", "#3c3a80", "#7a5a90"], [1, "#3f4f9e", "#e88a86", "#ffc27a"]];
export function skyAt(u){ let i = 0; while (i < SKY.length - 2 && u >= SKY[i + 1][0]) i++; const a = SKY[i], b = SKY[i + 1], k = (u - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(j => blend(a[j], b[j], k)); }
// and the water in front of it, which takes the colour of the hour: [when, top, middle, deep, and how thick each is]
const WATER = [[0, "#a08cc8", "#7a7cc0", "#2b3f80", .2, .36, .74], [.05, "#8fb8dc", "#5a94c8", "#1c4c88", .18, .34, .72], [.13, "#46b0ce", "#1674ac", "#0b3c7c", .16, .32, .7], [.38, "#46b0ce", "#1670aa", "#0b3a7a", .16, .32, .7], [.46, "#a88cc0", "#7a62ac", "#2c2c70", .2, .36, .74], [.52, "#5a4696", "#352e78", "#151242", .34, .5, .8], [.6, "#13265f", "#0b174b", "#060c34", .4, .56, .82], [.9, "#13265f", "#0b174b", "#060c34", .4, .56, .82], [1, "#a08cc8", "#7a7cc0", "#2b3f80", .2, .36, .74]];
export function tint(u){ let i = 0; while (i < WATER.length - 2 && u >= WATER[i + 1][0]) i++; const a = WATER[i], b = WATER[i + 1], k = (u - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(j => blend(a[j], b[j], k).replace("rgb", "rgba").replace(")", "," + mix(a[j + 3], b[j + 3], k).toFixed(3) + ")")); }
// how light it is: 1 at noon, 0 in the night
export const dayLight = u => u < .5 ? smooth(sin(u * TAU) * 2.4) : 0, nightLight = u => u >= .5 ? smooth(sin((u - .5) * TAU) * 2) : 0;

export function place(s){                 // where the wheel stands
  const floorY = s.bed - 40, R = min(floorY - (s.top + 74), s.W / 2 - 40), spare = floorY - (s.top + 74 + R); return { x:s.W / 2, y:s.top + 74 + R + spare * .34, R, ball:max(36, R * .145) };
}
// the wheel goes on by a tick each beat, with a little bounce, like the hand of a clock
export const ticked = b => { const n = floor(b), u = min(1, (b - n) / .34), k = 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2; return n + k - 1; };

function gear(c, r, teeth, deep, turn){ c.beginPath(); for (let i = 0; i < teeth; i++){ const a = turn + i * TAU / teeth, w = TAU / teeth; c.lineTo(cos(a - w * .3) * r, sin(a - w * .3) * r); c.lineTo(cos(a - w * .16) * (r + deep), sin(a - w * .16) * (r + deep)); c.lineTo(cos(a + w * .16) * (r + deep), sin(a + w * .16) * (r + deep)); c.lineTo(cos(a + w * .3) * r, sin(a + w * .3) * r); } c.closePath(); }
export function wheel(c, r, turn, teeth = 14, holes = 5){ gear(c, r, teeth, r * .2, turn); for (let i = 0; i < holes; i++){ const a = turn + i * TAU / holes, x = cos(a) * r * .58, y = sin(a) * r * .58; c.moveTo(x + r * .2, y); c.arc(x, y, r * .2, 0, TAU, true); } c.fillStyle = BRASS; c.fill("evenodd"); c.lineWidth = max(1.6, r * .06); c.strokeStyle = EDGE; c.stroke(); c.beginPath(); c.arc(0, 0, r * .2, 0, TAU); c.fillStyle = PALE; c.fill(); c.stroke(); }

function sun(c, r, t){
  const h = c.createRadialGradient(0, 0, r * .8, 0, 0, r * 4.6); h.addColorStop(0, "rgba(255,236,150,.75)"); h.addColorStop(.35, "rgba(255,214,110,.26)"); h.addColorStop(1, "rgba(255,200,90,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = h; c.fillRect(-r * 4.6, -r * 4.6, r * 9.2, r * 9.2); c.globalCompositeOperation = "source-over";
  c.lineJoin = "round"; for (let i = 0; i < 16; i++){ c.save(); c.rotate(i * TAU / 16 + t * .12); const long = i % 2 === 0; c.beginPath(); c.moveTo(-r * .2, -r * .98); if (long) c.lineTo(0, -r * 1.72); else c.bezierCurveTo(-r * .26, -r * 1.24, r * .2, -r * 1.26, 0, -r * 1.56); c.lineTo(r * .2, -r * .98); c.closePath(); c.fillStyle = long ? "#ffb52e" : "#ff8a3a"; c.fill(); c.lineWidth = r * .06; c.strokeStyle = EDGE; c.stroke(); c.restore(); }
  const g = c.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r * 1.05); g.addColorStop(0, "#fffbe0"); g.addColorStop(.45, "#ffe063"); g.addColorStop(1, "#ffae2b"); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = g; c.fill(); c.lineWidth = r * .08; c.strokeStyle = EDGE; c.stroke();
  c.beginPath(); c.arc(0, 0, r * .74, 0, TAU); c.lineWidth = r * .05; c.strokeStyle = "rgba(180,95,20,.55)"; c.stroke(); c.fillStyle = DARK; for (let i = 0; i < 8; i++){ const a = i * TAU / 8 + .2; c.beginPath(); c.arc(cos(a) * r * .87, sin(a) * r * .87, r * .045, 0, TAU); c.fill(); }
}
// an enamelled plate with craters. It has no face
export function moon(c, r, glow = 1){
  if (glow > 0){ const h = c.createRadialGradient(0, 0, r * .8, 0, 0, r * 4.4); h.addColorStop(0, `rgba(190,212,255,${.5 * glow})`); h.addColorStop(.35, `rgba(160,190,255,${.16 * glow})`); h.addColorStop(1, "rgba(150,180,255,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = h; c.fillRect(-r * 4.4, -r * 4.4, r * 8.8, r * 8.8); c.globalCompositeOperation = "source-over"; }
  const g = c.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r * 1.05); g.addColorStop(0, "#fffdf0"); g.addColorStop(.6, "#ece6cf"); g.addColorStop(1, "#bfc1d8"); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = g; c.fill();
  for (const [x, y, k] of [[-.38, .3, .2], [.34, -.4, .15], [.42, .34, .24], [-.12, -.1, .12], [-.5, -.28, .1], [.06, .62, .1], [.1, -.68, .08]]){ c.beginPath(); c.arc(x * r, y * r, k * r, 0, TAU); c.fillStyle = "rgba(150,146,150,.42)"; c.fill(); c.beginPath(); c.arc(x * r, y * r, k * r, 2.6, 5.4); c.lineWidth = r * .035; c.strokeStyle = "rgba(90,86,110,.5)"; c.stroke(); }
  c.beginPath(); c.arc(0, 0, r, 0, TAU); c.lineWidth = r * .16; c.strokeStyle = "#8d93b8"; c.stroke(); c.lineWidth = r * .05; c.strokeStyle = EDGE; c.beginPath(); c.arc(0, 0, r * 1.08, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, 0, r * .92, 0, TAU); c.stroke(); c.fillStyle = "#e4e7f8"; for (let i = 0; i < 8; i++){ const a = i * TAU / 8 + .4; c.beginPath(); c.arc(cos(a) * r, sin(a) * r, r * .04, 0, TAU); c.fill(); }
}
function cloud(c, x, y, k, top, a){ c.save(); c.globalAlpha = a; c.strokeStyle = "rgba(61,36,19,.5)"; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 20 * k, top); c.lineTo(x - 20 * k, y); c.moveTo(x + 22 * k, top); c.lineTo(x + 22 * k, y); c.stroke(); c.translate(x, y); c.scale(k, k); c.beginPath(); c.moveTo(-52, 14); c.bezierCurveTo(-66, -2, -46, -16, -34, -10); c.bezierCurveTo(-28, -32, 4, -32, 8, -12); c.bezierCurveTo(24, -26, 46, -14, 42, 0); c.bezierCurveTo(58, 2, 58, 14, 48, 14); c.closePath(); c.fillStyle = "#fff8e8"; c.fill(); c.lineWidth = 3; c.strokeStyle = EDGE; c.stroke(); c.beginPath(); c.moveTo(-34, 4); c.quadraticCurveTo(-24, -6, -12, 2); c.moveTo(8, 2); c.quadraticCurveTo(18, -6, 28, 3); c.strokeStyle = "rgba(120,110,150,.6)"; c.lineWidth = 2.4; c.stroke(); c.restore(); }

function lamps(c, turn, R, ball, t, night){ for (const [k, what] of [[Math.PI, "sun"], [0, "moon"]]){ c.save(); c.translate(cos(turn + k) * R, sin(turn + k) * R); if (what === "sun") sun(c, ball, t); else moon(c, ball * .92, .25 + .75 * night); c.restore(); } }
// the sun and the moon again, as bright as they are: they shine through the water
export function shine(c, s, b, t){ const u = b / 128, { x, y, R, ball } = place(s), turn = ticked(b) / 128 * TAU, k = u < .5 ? Math.PI : 0, a = clamp(sin((u % .5) * TAU) * 3.2, 0, 1); if (a < .02) return; c.save(); c.translate(x + cos(turn + k) * R, y + sin(turn + k) * R); c.globalAlpha = a * (u < .5 ? .62 : .85); if (u < .5) sun(c, ball, t); else moon(c, ball * .92, 1); c.restore(); }

/* All of it. `b` is the beat within a turn, `t` runs on, `flow` is how hard the pump works */
export function backdrop(c, s, b, t, flow, drive){
  const u = b / 128, { x, y, R, ball } = place(s), [a, m, h] = skyAt(u), day = dayLight(u), night = nightLight(u);
  const g = c.createLinearGradient(0, 0, 0, y + 30); g.addColorStop(0, a); g.addColorStop(.6, m); g.addColorStop(1, h); c.fillStyle = g; c.fillRect(0, 0, s.W, s.H);
  if (night > .01){ c.fillStyle = "#fff"; for (let i = 0; i < 70; i++){ const px = (i * 379.7) % s.W, py = 8 + (i * 211.3) % (y - 60), k = .5 + .5 * sin(t * (1 + i % 3) + i); c.globalAlpha = night * (.35 + .55 * k); c.beginPath(); c.arc(px, py, .9 + (i % 4) * .45, 0, TAU); c.fill(); } c.globalAlpha = 1; }
  const wind = drive * 5; for (const [k, py, z] of [[0, .16, 1], [.42, .3, .72], [.75, .1, .85]]) cloud(c, ((k * (s.W + 200) + wind * z) % (s.W + 200)) - 100, s.top + 20 + py * (y - s.top), z, -4, .32 + .6 * day);

  // the wheel: rim, beam, rods and hub, ticking round
  const turn = ticked(b) / 128 * TAU; c.save(); c.translate(x, y); c.lineJoin = c.lineCap = "round";
  c.save(); c.globalAlpha = .82; gear(c, R + ball * .2, 64, 9, turn); c.arc(0, 0, R - ball * .16, 0, TAU, true); c.fillStyle = BRASS; c.fill("evenodd"); c.lineWidth = 2.2; c.strokeStyle = EDGE; c.stroke(); c.beginPath(); c.arc(0, 0, R + ball * .02, 0, TAU); c.lineWidth = 2; c.strokeStyle = PALE; c.stroke(); c.restore();
  c.save(); c.rotate(turn); const rod = (w, col) => { c.beginPath(); c.moveTo(-R, 0); c.lineTo(R, 0); c.lineWidth = w + 4; c.strokeStyle = EDGE; c.stroke(); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
  for (const q of [TAU / 8, TAU / 4, TAU * 3 / 8]){ c.save(); c.rotate(q); rod(3.4, q === TAU / 4 ? BRASS : DARK); c.restore(); }
  c.save(); c.rotate(TAU / 4); for (const e of [-1, 1]){ c.save(); c.translate(e * R, 0); c.rotate(-turn - TAU / 4 + sin(t * .8) * .1); star(c, 5, ball * .5, ball * .22); c.fillStyle = PALE; c.fill(); c.lineWidth = 3; c.strokeStyle = EDGE; c.stroke(); c.restore(); } c.restore();
  // the beam is a girder
  c.beginPath(); c.rect(-R, -9, 2 * R, 18); c.fillStyle = BRASS; c.fill(); c.lineWidth = 3; c.strokeStyle = EDGE; c.stroke(); c.beginPath(); const n = floor(R / 26); for (let i = -n; i < n; i++){ const px = i * R / n; c.moveTo(px, 8); c.lineTo(px + R / n / 2, -8); c.lineTo(px + R / n, 8); } c.lineWidth = 2.6; c.strokeStyle = DARK; c.stroke();
  c.restore(); wheel(c, ball * 1.1, -turn * 3, 16, 5); c.save(); c.rotate(turn); c.beginPath(); c.arc(0, 0, ball * .42, 0, TAU); c.fillStyle = PALE; c.fill(); c.lineWidth = 2.6; c.strokeStyle = EDGE; c.stroke(); c.beginPath(); c.moveTo(-ball * .26, 0); c.lineTo(ball * .26, 0); c.stroke(); c.restore();
  // a cog that meets the rim, and the belt from it to the pump
  { const q = -.62, cr = ball * .56, d = R + ball * .2 + 9 + cr, px = cos(q) * d, py = sin(q) * d, tx = s.W - 66 - x, ty = 52 - y; c.save(); c.globalAlpha = .9; c.strokeStyle = EDGE; c.lineWidth = 3; c.setLineDash([9, 5]); c.lineDashOffset = -drive * 9; for (const e of [-1, 1]){ c.beginPath(); c.moveTo(px + e * cr * .5, py); c.lineTo(tx + e * 15, ty); c.stroke(); } c.setLineDash([]); c.translate(px, py); wheel(c, cr, -ticked(b) / 128 * TAU * (R / cr) + .2, 12, 4); c.restore(); }
  // the sun and the moon stay upright
  lamps(c, turn, R, ball, t, night);
  c.restore();

  // the sea of the toy theatre: flats that rock on their cams while the pump runs
  const rows = max(2, Math.ceil((s.bed + 30 - y) / 38)); for (let i = 0; i < rows; i++){
    const py = y + 10 + i * 38, sway = sin(drive * 1.5 + i * 2.1) * 13 * (.25 + .75 * flow), k = (i + 1) / rows, w = 74; c.beginPath(); c.moveTo(-60, s.H); for (let px = -120 + (i % 2) * w / 2 + sway; px < s.W + 120; px += w){ c.lineTo(px, py + 9); c.quadraticCurveTo(px + w * .42, py - 21, px + w * .74, py - 3); c.quadraticCurveTo(px + w * .82, py + 7, px + w * .64, py + 5); c.quadraticCurveTo(px + w * .84, py + 17, px + w, py + 9); } c.lineTo(s.W + 60, s.H); c.closePath();
    c.fillStyle = blend(blend("#2f7fb0", "#1b4f86", k).replace(/rgb\((\d+),(\d+),(\d+)\)/, (_, r, g2, b2) => "#" + [r, g2, b2].map(v => Number(v).toString(16).padStart(2, "0")).join("")), "#121b4a", .15 + .6 * (1 - day)); c.fill(); c.lineWidth = 2.6; c.strokeStyle = `rgba(14,22,54,.75)`; c.stroke(); c.save(); c.translate(0, 7); c.lineWidth = 2; c.strokeStyle = `rgba(214,240,255,${.16 + .2 * day})`; c.stroke(); c.restore();
  }
}

/* The pump on the rim of the tank: a flywheel, and a piston that comes down once a beat */
export function pump(c, x, y, b, drive, flow){
  const p = sin(drive * TAU) * 6; c.save(); c.translate(x, y); c.lineJoin = c.lineCap = "round"; c.strokeStyle = INK;
  c.beginPath(); c.roundRect(-11, -33 + p * .7, 22, 19, 5); c.fillStyle = PALE; c.fill(); c.lineWidth = 3; c.stroke(); c.beginPath(); c.moveTo(0, -15 + p * .7); c.lineTo(0, 4); c.lineWidth = 7; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = "#fff3c8"; c.stroke(); c.strokeStyle = INK;
  c.beginPath(); c.roundRect(-36, 0, 72, 40, 8); c.fillStyle = "#b5432e"; c.fill(); c.lineWidth = 3.4; c.stroke(); c.beginPath(); c.roundRect(-30, 5, 60, 9, 4); c.fillStyle = "#df6a48"; c.fill(); c.fillStyle = PALE; for (const q of [-28, 28]) for (const w of [8, 32]){ c.beginPath(); c.arc(q, w, 2.4, 0, TAU); c.fill(); }
  c.save(); c.translate(-14, 21); wheel(c, 15, drive * TAU * .5, 10, 4); c.restore(); c.beginPath(); c.arc(18, 22, 10, 0, TAU); c.fillStyle = "#fff8e2"; c.fill(); c.lineWidth = 2.6; c.stroke(); const q = -2.3 + 3 * flow + .12 * sin(drive * TAU * 2) * flow; c.beginPath(); c.moveTo(18, 22); c.lineTo(18 + cos(q - .3) * 7.5, 22 + sin(q - .3) * 7.5); c.lineWidth = 2.2; c.strokeStyle = "#c22"; c.stroke(); c.restore();
}
// the horn the bubbles come out of
export function horn(c, s, shake){
  const x = s.horn, y = s.bed - 4, e = s.W - s.wall - 9; c.save(); c.lineJoin = c.lineCap = "round"; const pipe = (w, col) => { c.beginPath(); c.moveTo(x + 24, 88); c.lineTo(e, 104); c.lineTo(e, y - 26); c.quadraticCurveTo(e, y + 12, x + 26, y + 12); c.quadraticCurveTo(x, y + 12, x, y - 14); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
  pipe(13, INK); pipe(7.5, "#d9a441"); c.save(); c.translate(-1.6, 0); pipe(1.8, "#ffe9a8"); c.restore(); c.translate(x, y - 14); c.scale(1 + .05 * shake, 1 - .04 * shake); c.beginPath(); c.moveTo(-6, 4); c.bezierCurveTo(-7, -14, -14, -26, -33, -33); c.quadraticCurveTo(0, -43, 33, -33); c.bezierCurveTo(14, -26, 7, -14, 6, 4); c.closePath(); const g = c.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, "#b8792a"); g.addColorStop(.35, "#ffdf86"); g.addColorStop(1, "#b06e22"); c.fillStyle = g; c.fill(); c.lineWidth = 3.2; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.ellipse(0, -34, 33, 6.4, 0, 0, TAU); c.fillStyle = "#5a2c10"; c.fill(); c.stroke(); c.restore();
}
