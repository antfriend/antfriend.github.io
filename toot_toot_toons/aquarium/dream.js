// A page of the story as a dream: a small scene that goes round and round in a bubble while the dreamer sleeps.
// It plays what the page says happened, with the eyeballs as they look now. A page that was handed down is still about the
// one it happened to.
import { creature, light, bubble, star, shapeOf } from "./art.js"; import { moon } from "./machine.js";
const TAU = Math.PI * 2, UP = -Math.PI / 2, { sin, cos, min, max } = Math, mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, has = v => v !== null && v !== undefined;
const SKY = { up:["#ffe9a0", "#4fb4dc"], along:["#8ce0e6", "#2a86b8"], down:["#3f86b0", "#1d3f66"], friend:["#ffc6b8", "#a86fc0"], ride:["#d8f4ff", "#3f9fd4"], moon:["#101542", "#33408c"], hungry:["#2a2f58", "#12142e"], you:["#ffe0ea", "#e88fae"] };
const LOOP = 8 / 3;                        // four beats

/* D is the size of the bubble, p the page, `look` how somebody looks now ({ form, gifts, mark }), t the seconds since it began */
export function dream(c, D, p, look, t){
  const id = p.by, friend = p.o;
  const q = (t % LOOP) / LOOP, [a, z] = SKY[p.kind], g = c.createLinearGradient(0, -D, 0, D); g.addColorStop(0, a); g.addColorStop(1, z); c.fillStyle = g; c.fillRect(-D, -D, 2 * D, 2 * D);
  const one = (who, x, y, o = {}) => { const l = look(who); c.save(); c.translate(x, y); creature(c, { cap:who.cap, iris:who.iris, mark:l.mark, r:D * .25, t:t + who.id, shape:shapeOf(l.form), gifts:l.gifts, lid:.18, glow:0, ...o }); c.restore(); };
  const other = p.o, pop = (x, y, u, col = "#fff36b") => { if (u <= 0 || u >= 1) return; c.save(); c.translate(x, y); c.globalAlpha = 1 - u; c.strokeStyle = col; c.lineWidth = D * .03; c.lineCap = "round"; for (let i = 0; i < 9; i++){ const w = i * TAU / 9; c.beginPath(); c.moveTo(cos(w) * D * (.1 + .3 * u), sin(w) * D * (.1 + .3 * u)); c.lineTo(cos(w) * D * (.16 + .42 * u), sin(w) * D * (.16 + .42 * u)); c.stroke(); } c.restore(); };
  const lines = (n, dir) => { c.strokeStyle = "rgba(255,255,255,.45)"; c.lineWidth = D * .022; c.lineCap = "round"; for (let i = 0; i < n; i++){ const y = mix(-.8, .8, (i + .5) / n) * D, x = ((i * .61 + t * .35 * dir) % 1 + 1) % 1 * 2.6 * D - 1.3 * D; c.beginPath(); c.moveTo(x - D * .24, y); c.bezierCurveTo(x - D * .1, y - D * .06, x + D * .1, y + D * .06, x + D * .24, y); c.stroke(); } };
  const stones = () => { for (let i = 0; i < 9; i++){ c.beginPath(); c.ellipse((i - 4) * D * .25, D * (.9 + .06 * (i % 2)), D * .16, D * .12, 0, 0, TAU); c.fillStyle = ["#c79a6b", "#9a7a8c", "#b98f94"][i % 3]; c.fill(); c.lineWidth = D * .02; c.strokeStyle = "#17142b"; c.stroke(); } };
  // somebody eats: the light comes in, the eye is wide, and then it is pleased
  const eats = u => u < .5 ? { fx:"star", pupil:1.5, lid:0 } : u < .64 ? { pupil:2, lid:0, sq:[.12, 0] } : { low:.9, lid:.1, out:.5, glow:.7 * (1 - (u - .64) / .36) };
  const F = D * .036;

  if (p.kind === "up"){
    c.fillStyle = "rgba(255,250,210,.35)"; for (const k of [-.5, 0, .5]){ c.beginPath(); c.moveTo(k * D * .4 - D * .1, -D); c.lineTo(k * D * .4 + D * .1, -D); c.lineTo(k * D * 1.7 + D * .24, D); c.lineTo(k * D * 1.7 - D * .24, D); c.closePath(); c.fill(); }
    const x = has(other) ? D * .3 : 0, y = D * (.3 - .1 * soft((q - .3) / .2) + .1 * soft((q - .7) / .3)), hit = y - D * .16;
    if (has(p.saw)){ const u = (q + .5) % 1; one(friend, -D * .42, D * .1, { gaze:UP, ...eats(u) }); if (u < .5) light(c, -D * .42, mix(-D * 1.05, -D * .04, u * 2), F, t); }
    else if (has(p.rival)) one(friend, -D * .45, D * .44, { gaze:UP + .5, lid:q > .3 && q < .7 ? 1 : .2 });
    one(id, x, y, { gaze:has(p.saw) && q > .72 ? Math.PI : UP, ...eats(q) }); if (q < .5) light(c, x, mix(-D * 1.1, hit, (q * 2) ** 1.3), F, t); pop(x, hit, (q - .5) * 2.6);
  } else if (p.kind === "along"){
    lines(6, -1); const x = D * (has(other) ? .34 : .22), y = has(other) ? -D * .18 : D * .02; if (has(other)) one(other, D * .1, D * .46, { gaze:Math.PI, turn:-1, lid:has(p.rival) && q > .3 && q < .7 ? 1 : .2 });
    one(id, x - D * .1 * soft((q - .3) / .2) + D * .1 * soft((q - .7) / .3), y + D * .03 * sin(t * 2), { gaze:Math.PI, turn:-1.15, ...eats(q) }); if (q < .5) light(c, mix(-D * 1.1, x - D * .26, (q * 2) ** 1.2), y + D * .05 * sin(q * 12) * (1 - 2 * q), F, t); pop(x - D * .28, y, (q - .5) * 2.6);
  } else if (p.kind === "down"){
    stones(); const x = has(other) ? D * .3 : 0, dive = soft(q / .48) - soft((q - .62) / .38), y = mix(-D * .3, D * .22, dive), gy = p.floor ? D * .72 : mix(-D * .1, D * .5, min(1, q * 2)); if (has(other)) one(other, -D * .44, -D * .06, { gaze:has(p.saw) ? Math.PI / 2 : .4, turn:has(p.saw) ? 1.7 : .4, lid:has(p.rival) && q > .3 && q < .7 ? 1 : .2 });
    one(id, x, y, { gaze:Math.PI / 2, turn:2.4, ...eats(q) }); if (q < .5) light(c, x + (p.floor ? 0 : D * .02), gy - (p.floor ? D * .02 : 0), F, t); pop(x, y + D * .26, (q - .5) * 2.6);
  } else if (p.kind === "friend"){
    lines(4, 1); const k = Math.abs(q * 2 - 1), d = D * (.265 + .34 * soft(k)), hit = max(0, 1 - k * 5), lean = .5 * k; for (const [w, s] of [[id, -1], [friend, 1]]) one(w, s * d, D * (.02 + .05 * s * sin(q * TAU)), { gaze:s > 0 ? Math.PI : 0, turn:-s * lean, sq:[-.22 * hit, 0], lid:hit > .3 ? .5 : .15, low:q > .5 ? .8 * (1 - (q - .5)) : .2, out:.25 }); pop(0, -D * .12, (q - .5) * 2.2);
  } else if (p.kind === "ride"){
    for (let i = 0; i < 26; i++){ const u = ((i * .137 + t * (.42 + .1 * (i % 3))) % 1); bubble(c, D * .34 * sin(i * 2.4 + u * 4), mix(D * 1.1, -D * 1.1, u), D * (.035 + .02 * (i % 4)), .85); }
    const y = -D * .02 + D * .1 * sin(t * 3); if (has(p.with)) one(friend, D * .42, y + D * .3 + D * .05 * sin(t * 4), { gaze:UP, low:.8, out:.3, turn:.2 * sin(t * 3) }); one(id, has(p.with) ? -D * .22 : 0, y, { gaze:UP, low:.85, out:.35, turn:.22 * sin(t * 2.6), con:.5 + .5 * sin(t * 6) });
  } else if (p.kind === "moon"){
    c.fillStyle = "#fff"; for (let i = 0; i < 22; i++){ c.globalAlpha = .4 + .5 * sin(t * 2 + i) ** 2; c.beginPath(); c.arc(sin(i * 5.1) * D * .95, cos(i * 3.7) * D * .8 - D * .15, D * .013, 0, TAU); c.fill(); } c.globalAlpha = 1;
    c.save(); c.translate(D * .36, -D * .38); moon(c, D * .3, 1); c.restore(); one(id, -D * .28, D * (.3 + .03 * sin(t * 1.6)), { gaze:-.72, lid:q > .86 && q < .93 ? 1 : .12, out:.15, turn:.16, night:1, gifts:{ ...look(id).gifts, moon:max(look(id).gifts.moon, soft(t / 4)) } });
  } else if (p.kind === "hungry"){
    const saved = has(p.saved), y = p.out ? D * .55 : D * .12, lit = saved && q > .45; if (p.out) stones(); if (!saved) for (let i = 0; i < 3; i++){ const u = (q + i / 3) % 1; c.save(); c.globalAlpha = .7 * sin(u * Math.PI); c.translate(D * (.42 - .4 * i) + D * .06 * sin(t + i), mix(-D * .15, -D * .85, u)); c.rotate(t * .5 + i); star(c, 4, D * .075, D * .028); c.setLineDash([D * .03, D * .025]); c.lineWidth = D * .014; c.strokeStyle = "#ffe9a0"; c.stroke(); c.restore(); }
    one(id, 0, y, lit ? { out:.4, lid:.1, low:.6, glow:.8 * (1 - q) + .2, gaze:UP } : { gaze:p.out ? Math.PI / 2 : UP + .7 * sin(t * .9), sad:.9, lid:p.out ? .94 : .44, out:.2 }); if (saved && q < .47) light(c, 0, mix(-D * 1.1, y - D * .26, (q / .47) ** 1.4), F, t); if (saved) pop(0, y - D * .26, (q - .46) * 2.6);
  } else {
    const u = q * 2 % 1; one(id, 0, D * .02, { r:D * .5, out:1, lid:q > .44 && q < .5 ? 1 : .12, low:q > .5 ? .75 * sin((q - .5) * TAU) : 0, pupil:1.15, turn:.05 * sin(t * 3), gifts:{ ...look(id).gifts, you:soft((t - 2.4) / 1.2) } });
    for (const k of [0, .28]){ const w = u - k; if (w <= 0) continue; c.beginPath(); c.arc(D * .46, D * .4, D * (.06 + .34 * w), 0, TAU); c.lineWidth = D * .03; c.strokeStyle = `rgba(255,255,255,${.95 * (1 - w)})`; c.stroke(); }
  }
}
