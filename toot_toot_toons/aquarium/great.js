// The great one, drawn: what comes out when five or more of them have wrapped up together (together.mjs).
//
// Nothing about it is its own. Its bell is sewn from their colours, two pieces for each of them, and turns as slowly as a carousel. Its
// arms are theirs, and so are its eyes. What it looks like depends on who is in it: climbers give it a crown and wings, drifters
// a wide bell and long thin arms, and divers the strong arms in the middle. Between the eyes there is one heart, and it
// is as bright as they are full.
//
// All of it is in the tank's units, round the middle of the eyes. The eyes themselves are drawn over it by whoever calls this.
import { PAINT, INK, heart, line, star, tube } from "./art.js";
const TAU = Math.PI * 2, UP = -Math.PI / 2, { sin, cos, abs, min, max, hypot, floor } = Math, mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), GOLD = "#ffcf5a";
export const JOINTS = 12;

/* What it is made of, worked out once. `parts` is [{ x, y, r, cap, form }], and `heart` is where its heart is */
const KIND = { up:{ n:2, len:1.36, wid:.075, stiff:.15, fan:.12, curl:.02 }, along:{ n:3, len:1.95, wid:.072, stiff:.03, fan:.1, curl:.05 }, down:{ n:2, len:1.4, wid:.165, stiff:.11, fan:.34, curl:.26 } };
export function build(parts, middle = { x:0, y:0 }){
  const n = parts.length, R = max(...parts.map(p => hypot(p.x, p.y) + p.r)), share = w => parts.filter(p => p.form === w).length / n, up = share("up"), along = share("along"), down = share("down"), arms = [];
  parts.forEach((p, i) => { const k = KIND[p.form] || KIND.along; for (let j = 0; j < k.n; j++) arms.push({ i, cap:p.cap, form:p.form, ...k, len:k.len * R * (1 + .13 * sin(i * 2.4 + j * 3.1)), wid:k.wid * R }); });
  // the strong ones in the middle and the thin ones outside, each to its own side by turns
  arms.sort((a, b) => b.wid - a.wid || a.i - b.i).forEach((a, k) => { const m = arms.length, side = (k + 1 >> 1) * (k % 2 ? -1 : 1), q = side / (m / 2) * 1.18; a.at = q; a.x = sin(q) * R * .78; a.y = cos(q) * R * .6; });
  return { n, R, parts, up, along, down, W:R * (1.27 + .3 * along), H:R * (1.64 + .14 * along + .1 * up), arms, heart:middle };
}
/* Its arms where there is no water to hang in: a portrait. Each is [x, y, ...] from the root on, round the middle */
export const hangAll = (B, t, turn = 0) => B.arms.map((a, i) => { const p = [], step = a.len / (JOINTS - 1); let dir = a.at * (1 + a.fan), x = a.x, y = a.y; for (let j = 0; j < JOINTS; j++){ p.push(x * cos(turn) - y * sin(turn), x * sin(turn) + y * cos(turn)); const u = j / JOINTS; dir += (sin(t * 1.5 - j * .75 + i * 1.3) * (.13 + .1 * a.len / B.R / 2) + Math.sign(a.at || .3) * a.curl * u * 1.2) * (.5 + u) - dir * .13; x += sin(dir) * step; y += cos(dir) * step; } return p; });

/* ---- the bell. `u` goes across it from -1 to 1, and `q` from the top of it, 0, to the rim, 1 ---- */
function bell(B, con){
  const W = B.W * (1 - .2 * con), H = B.H * (1 + .07 * con), y0 = B.R * (.36 + .24 * con), rim = u => y0 + B.R * .17 * (1 - u * u);
  const at = (u, q) => { const w = 1 - q, a = w * w * w, b = 3 * w * w * q, c = 3 * w * q * q, d = q * q * q; return [u * W * (b * .6 + c * 1.1 + d), -H * (a + b + c * .62) + rim(u) * d]; };
  return { W, H, y0, rim, at, down:(c, u) => c.bezierCurveTo(u * W * .6, -H, u * W * 1.1, -H * .62, u * W, rim(u)), up:(c, u) => c.bezierCurveTo(u * W * 1.1, -H * .62, u * W * .6, -H, 0, -H) };
}
const ripple = (B, j, t, con) => B.R * .19 * (1 + .34 * sin(t * 2.2 + j * 1.15)) * (1 + .5 * con);
function hem(c, B, S, u1, u2, n, j, t, con, y = 0, more = 1){ for (let k = 0; k < n; k++){ const a = mix(u1, u2, k / n), z = mix(u1, u2, (k + 1) / n), m = (a + z) / 2; c.quadraticCurveTo(m * S.W, S.rim(m) + y + ripple(B, j * n + k, t, con) * more, z * S.W, S.rim(z) + y); } }

/* Everything that is behind its eyes. o: { B (build), turn, con (0 at rest, 1 drawn in), spin (how far the bell has turned), t, night, pleased, energy,
   arms (as hangAll makes them), eggs [{ cap, iris, k (how much of it is there) }], beads [{ i (which arm), u (how far along it) }] } */
export function cloak(c, o){
  const { B, turn = 0, con = 0, spin = 0, t = 0, night = 0, pleased = 0, energy = .7 } = o, { R, n, parts } = B, S = bell(B, con), ink = 3.1, slices = 2 * n, each = TAU / slices, hems = n < 7 ? 2 : 1, cap = j => parts[((j % n) + n) % n].cap, form = j => parts[((j % n) + n) % n].form; c.save(); c.lineJoin = c.lineCap = "round";
  // the light in it
  { const Q = R * 3, a = .12 + .3 * night + .26 * pleased, g = c.createRadialGradient(0, -R * .2, R * .5, 0, -R * .2, Q); g.addColorStop(0, `rgba(255,226,160,${a})`); g.addColorStop(.5, `rgba(180,190,255,${a * .34})`); g.addColorStop(1, "rgba(160,190,255,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(-Q, -Q - R * .2, 2 * Q, 2 * Q); c.globalCompositeOperation = "source-over"; }
  c.save(); c.rotate(turn);
  crown(c, B, S, t, con, ink); if (B.up) wings(c, B, S, t, con, ink);

  // the lining, which shows under the hem
  const from = floor((-TAU / 4 - spin) / each), list = []; for (let j = from; j * each + spin < TAU / 4; j++){ const a = clamp(j * each + spin, -TAU / 4, TAU / 4), z = clamp((j + 1) * each + spin, -TAU / 4, TAU / 4); if (z - a > .004) list.push([j, sin(a), sin(z), (a + z) / 2]); }
  for (const [j, u1, u2] of list){ const P = PAINT[cap(j)]; c.beginPath(); c.moveTo(u1 * S.W * .97, S.rim(u1) - R * .2); c.lineTo(u1 * S.W * .97, S.rim(u1) + R * .05); hem(c, B, S, u1 * .97, u2 * .97, hems, j + .5, t + 1, con, R * .05, 1.15); c.lineTo(u2 * S.W * .97, S.rim(u2) - R * .2); c.closePath(); c.fillStyle = P.light; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke(); }

  // the pieces, each in the colour of one of them, and sewn to the next
  for (const [j, u1, u2, mid] of list){
    const P = PAINT[cap(j)], f = c.createRadialGradient(0, -S.H * .1, R * .5, 0, -S.H * .15, S.W * 1.3); f.addColorStop(0, P.light); f.addColorStop(.42, P.skin); f.addColorStop(1, P.dark); c.beginPath(); c.moveTo(0, -S.H); S.down(c, u1); hem(c, B, S, u1, u2, hems, j, t, con); S.up(c, u2); c.closePath(); c.fillStyle = f; c.fill();
    // a pattern that says what it was: rungs, waves or cups
    const wide = cos(mid), um = (u1 + u2) / 2; if (wide > .16){ c.globalAlpha = .8 * min(1, wide * 1.8); c.strokeStyle = P.light; c.fillStyle = P.light; for (const q of [.4, .56, .71, .85]){ const [x, y] = S.at(um, q), w = abs(S.at(u2, q)[0] - S.at(u1, q)[0]) * .5, k = R * .05 * (1 + q);
        if (form(j) === "up"){ c.beginPath(); c.moveTo(x - w * .52, y + k * .7); c.quadraticCurveTo(x, y - k * 1.5, x + w * .52, y + k * .7); c.lineWidth = R * .03; c.stroke(); } else if (form(j) === "down"){ c.beginPath(); c.ellipse(x, y, max(.6, k * .85 * wide), k * .85, 0, 0, TAU); c.lineWidth = R * .026; c.stroke(); } else { c.beginPath(); c.moveTo(x - w * .6, y); c.bezierCurveTo(x - w * .2, y - k * 1.4, x + w * .2, y + k * 1.4, x + w * .6, y); c.lineWidth = R * .026; c.stroke(); } } c.globalAlpha = 1; }
  }
  for (const [j, u1] of list.slice(1)){ c.beginPath(); c.moveTo(0, -S.H); S.down(c, u1); c.lineWidth = 2; c.strokeStyle = "rgba(23,20,43,.75)"; c.stroke(); c.save(); c.translate(.5, 0); c.setLineDash([3.5, 6]); c.lineWidth = 1.5; c.strokeStyle = "rgba(255,248,226,.75)"; c.stroke(); c.restore(); }
  // round, and lit from the left
  const whole = () => { c.beginPath(); c.moveTo(0, -S.H); S.down(c, -1); for (const [j, u1, u2] of list) hem(c, B, S, u1, u2, hems, j, t, con); S.up(c, 1); c.closePath(); };
  c.save(); whole(); c.clip(); { const g = c.createLinearGradient(-S.W, 0, S.W, 0); g.addColorStop(0, "rgba(30,16,80,.34)"); g.addColorStop(.3, "rgba(30,16,80,0)"); g.addColorStop(.62, "rgba(30,16,80,0)"); g.addColorStop(1, "rgba(30,16,80,.5)"); c.fillStyle = g; c.fillRect(-S.W * 1.1, -S.H, S.W * 2.2, S.H * 2); const h = c.createRadialGradient(0, -R * .1, R * .3, 0, -R * .1, R * 1.25); h.addColorStop(0, `rgba(24,12,60,${.55 - .3 * pleased})`); h.addColorStop(1, "rgba(24,12,60,0)"); c.fillStyle = h; c.fillRect(-S.W, -S.H, S.W * 2, S.H * 2);
    if (night > .02){ const g2 = c.createRadialGradient(0, -S.H * .45, 0, 0, -S.H * .45, S.W); g2.addColorStop(0, `rgba(255,214,140,${.42 * night})`); g2.addColorStop(1, "rgba(120,140,255,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = g2; c.fillRect(-S.W, -S.H, S.W * 2, S.H * 2); c.globalCompositeOperation = "source-over"; } } c.restore();
  whole(); c.lineWidth = ink * 1.15; c.strokeStyle = INK; c.stroke();
  c.lineCap = "round"; c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = R * .055; c.beginPath(); { const p = [.3, .42, .55].map(q => S.at(-.74, q)); c.moveTo(...p[0]); c.quadraticCurveTo(...p[1], ...p[2]); } c.stroke(); c.beginPath(); { const [x, y] = S.at(-.77, .67); c.arc(x, y, R * .03, 0, TAU); } c.fillStyle = "rgba(255,255,255,.8)"; c.fill();
  // a lamp at every seam, and at night they are lit one after the other
  for (const [j, u1] of list.slice(1)){ const x = u1 * S.W, y = S.rim(u1) - R * .03, lit = night * max(0, cos(TAU * (t * .42 - ((j % slices) + slices) % slices / slices * 2))) ** 3, r = R * .034; if (lit > .03){ const q = R * .3, g = c.createRadialGradient(x, y, 0, x, y, q); g.addColorStop(0, `rgba(255,240,180,${.9 * lit})`); g.addColorStop(1, "rgba(255,220,130,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(x - q, y - q, 2 * q, 2 * q); c.globalCompositeOperation = "source-over"; } c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = lit > .3 ? "#fffbe0" : "#fff0c8"; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); }
  (o.eggs || []).forEach((e, i) => { const [x, y] = eggAt(B, con, i); egg(c, x, y + R * .018 * sin(t * 1.7 + i * 2), R * .1 * (e.k ?? 1) * (1 + .06 * sin(t * 2.3 + i)), e, t, night); });
  c.restore();

  // the arms, and what goes down them
  (o.arms || hangAll(B, t, turn)).forEach((p, k, all) => { const i = all.length - 1 - k; arm(c, B.arms[i], all[i], t + i, night); });
  for (const b of o.beads || []){ const p = (o.arms || [])[b.i]; if (!p || b.u <= 0 || b.u >= 1) continue; const k = b.u * (JOINTS - 1), j = min(JOINTS - 2, floor(k)), x = mix(p[2 * j], p[2 * j + 2], k - j), y = mix(p[2 * j + 1], p[2 * j + 3], k - j); glow(c, x, y, R * .16 * (1 - .5 * b.u)); }
  flesh(c, B, con, ink, t, turn, energy, o.at); c.restore();
}
// where an egg is in the bell, for each of five: the first in the middle, and the others to its left and right
export const eggAt = (B, con, i) => { const H = B.H * (1 + .07 * con), q = [0, -1, 1, -2, 2][i % 5] * .27; return [sin(q) * H * .92, -cos(q) * H * .92 + H * .155]; };
export const glow = (c, x, y, w, a = .95) => { const g = c.createRadialGradient(x, y, 0, x, y, w); g.addColorStop(0, `rgba(255,246,184,${a})`); g.addColorStop(.4, `rgba(255,226,120,${a * .6})`); g.addColorStop(1, "rgba(255,216,100,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(x - w, y - w, 2 * w, 2 * w); c.globalCompositeOperation = "source-over"; };

// a tuft on top, a feather for each climber; and a button, for that is where all the seams meet
function crown(c, B, S, t, con, ink){
  const ups = B.parts.filter(p => p.form === "up"), m = ups.length, R = B.R; ups.forEach((p, i) => { const P = PAINT[p.cap], q = m > 1 ? i / (m - 1) * 2 - 1 : 0, L = R * (.62 - .12 * abs(q)) * (1 + .06 * sin(t * 2 + i)), w = R * .17; c.save(); c.translate(q * R * .1, -S.H + R * .07); c.rotate(q * .72 + .07 * sin(t * 1.9 + i * 2) + q * .3 * con); c.beginPath(); c.moveTo(-w * .4, 0); c.bezierCurveTo(-w * 1.5, -L * .4, -w * .5, -L * .8, 0, -L); c.bezierCurveTo(w * .8, -L * .72, w * 1.3, -L * .36, w * .4, 0); c.closePath(); c.fillStyle = P.skin; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(0, -L * .1); c.quadraticCurveTo(-w * .16, -L * .5, 0, -L * .8); c.lineWidth = R * .035; c.strokeStyle = P.light; c.stroke(); c.restore(); });
  c.beginPath(); c.arc(0, -S.H - R * .02, R * .085, 0, TAU); c.fillStyle = GOLD; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke();
}
function wings(c, B, S, t, con, ink){
  const ups = B.parts.filter(p => p.form === "up"), f = .62 + .38 * min(1, B.up * 2.2), R = B.R; for (const s of [-1, 1]){ const P = PAINT[ups[s < 0 ? 0 : ups.length - 1].cap]; c.save(); c.translate(s * S.W * .86, S.y0 - R * .42); c.scale(s, 1); c.rotate(-.1 + .14 * sin(t * 2.1) + .62 * con); for (const [k, a, col] of [[.78, .5, P.dark], [1, 0, P.skin]]){ c.save(); c.rotate(a); const L = R * .95 * f * k, w = R * .34 * f * k; c.beginPath(); c.moveTo(-R * .16, w * .5); c.bezierCurveTo(L * .1, -w * 1.3, L * .72, -w * 1.7, L, -w * .9); c.bezierCurveTo(L * .86, -w * .1, L * .5, w * .7, -R * .16, w * .9); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke(); c.lineWidth = R * .03; c.strokeStyle = P.light; c.globalAlpha = .8; for (const u of [.3, .55, .8]){ c.beginPath(); c.moveTo(L * u * .5, w * .35); c.quadraticCurveTo(L * u * .8, -w * .3, L * u, -w * (.55 + .5 * u)); c.stroke(); } c.globalAlpha = 1; c.restore(); } c.restore(); }
}
function arm(c, a, p, t, night){
  const P = PAINT[a.cap], paddle = a.form === "up", w = a.wid, half = u => max(1, w * .5 * (1 - .8 * u ** 1.2) + (paddle ? w * .85 * max(0, 1 - abs(u - .9) / .15) : 0)); tube(c, p, half); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.fillStyle = a.form === "along" ? P.light : P.skin; c.fill();
  if (a.form === "down"){ line(c, p, .04, .8); c.lineWidth = w * .16; c.strokeStyle = P.dark; c.globalAlpha = .55; c.stroke(); c.globalAlpha = 1; for (let j = 1; j < JOINTS - 1; j++){ const r = half(j / (JOINTS - 1)) * .5; if (r < 1.2) continue; c.beginPath(); c.arc(p[2 * j], p[2 * j + 1], r, 0, TAU); c.fillStyle = P.light; c.fill(); c.lineWidth = 1.3; c.strokeStyle = P.dark; c.stroke(); } }
  else if (paddle){ c.beginPath(); c.arc(p[2 * JOINTS - 4], p[2 * JOINTS - 3], w * .3, 0, TAU); c.fillStyle = P.light; c.fill(); }
  else for (const u of [.35, .6, .85, .99]){ const at = line(c, p, u, u)(min(u, .999)), r = 2 + 1.6 * night * (.5 + .5 * sin(t * 2.4 + u * 6)); c.beginPath(); c.arc(at[0], at[1], r, 0, TAU); c.fillStyle = `rgba(255,250,224,${.6 + .4 * night})`; c.fill(); }
}
// what holds the eyes together, in the colour of each; and the heart in the middle
function flesh(c, B, con, ink, t, turn, energy, at){          // `at` is where the eyes are just now, for they lag behind a little: [[x, y, r], ...]
  const k = 1 - .11 * con, ct = cos(turn), st = sin(turn), to = p => ({ ...p, x:(p.x * ct - p.y * st) * k, y:(p.x * st + p.y * ct) * k }), still = B.parts.map(to), P = still.map((p, i) => at ? { ...p, x:at[i][0], y:at[i][1], r:at[i][2] } : p), lag = q => P.reduce((a, p, i) => a + p[q] - still[i][q], 0) / P.length, h = to(B.heart), H = { x:h.x + lag("x"), y:h.y + lag("y") }, rib = 1.2, bridge = (w, col) => { for (const p of P){ c.beginPath(); c.moveTo(H.x, H.y); c.lineTo(p.x, p.y); c.lineWidth = p.r * w; c.strokeStyle = col || PAINT[p.cap].dark; c.stroke(); } };
  c.lineCap = "butt"; for (const p of P){ c.beginPath(); c.arc(p.x, p.y, p.r * rib + ink, 0, TAU); c.fillStyle = INK; c.fill(); } bridge(1.5, INK); bridge(1.34); for (const p of P){ const Q = PAINT[p.cap], g = c.createRadialGradient(p.x, p.y, p.r * .95, p.x, p.y, p.r * rib); g.addColorStop(0, Q.dark); g.addColorStop(.5, Q.skin); g.addColorStop(1, Q.skin); c.beginPath(); c.arc(p.x, p.y, p.r * rib, 0, TAU); c.fillStyle = g; c.fill(); }
  const beat = 1 + .13 * max(0, sin(t * TAU * .75)) ** 6 + .1 * con, r = B.R * .15 * beat; c.beginPath(); c.arc(H.x, H.y, B.R * .23, 0, TAU); c.fillStyle = "#2b1740"; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke(); glow(c, H.x, H.y, B.R * (.3 + .2 * energy) * beat, .2 + .5 * energy); c.save(); c.translate(H.x, H.y + r * .06); heart(c, r); c.fillStyle = energy < .3 ? "#ff7a4d" : GOLD; c.fill(); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(-r * .42, -r * .42, r * .2, 0, TAU); c.fillStyle = "rgba(255,255,255,.85)"; c.fill(); c.restore();
}
/* An egg: one of them asleep, and it will have the colour of the one and the eye of the other. A light shines in it, for there is a story in it already */
export function egg(c, x, y, r, e, t, night = 0){
  if (r < .6) return; const P = PAINT[e.cap], I = PAINT[e.iris].iris; c.save(); c.translate(x, y); glow(c, 0, 0, r * 2.7, .45 + .3 * night + .12 * sin(t * 2 + x)); c.beginPath(); c.arc(0, 0, r, 0, TAU); const g = c.createRadialGradient(-r * .3, -r * .4, r * .1, 0, 0, r * 1.1); g.addColorStop(0, "#fffdf0"); g.addColorStop(.3, P.light); g.addColorStop(.75, P.skin); c.fillStyle = g; c.fill(); c.lineWidth = max(1.4, r * .17); c.strokeStyle = INK; c.stroke();
  c.lineCap = "round"; c.beginPath(); c.arc(0, -r * .22, r * .6, .5, Math.PI - .5); c.lineWidth = max(1.2, r * .15); c.stroke(); c.beginPath(); c.arc(0, r * .02, r * .62, .72, Math.PI - .72); c.lineWidth = max(1, r * .12); c.strokeStyle = I[1]; c.stroke(); c.restore();
}

/* Two arms that hold each other, or one that reaches out. a, b: { x, y, r, cap }; `reach` is how far along the first arm has come, and with `b` null in `o`
   it ends in the open. `beads` are how far along it a light is, from 0 at a to 1 at b */
export function clasp(c, a, b, t, { reach = 1, both = true, beads = [], seed = 0, wide = 1, root = .86 } = {}){
  const dx = b.x - a.x, dy = b.y - a.y, d = hypot(dx, dy) || 1, nx = dx / d, ny = dy / d, from = [a.x + nx * a.r * root, a.y + ny * a.r * root], to = [b.x - nx * b.r * root, b.y - ny * b.r * root], gap = hypot(to[0] - from[0], to[1] - from[1]), sag = clamp((108 - gap) * .32, 5, 26), N = 9;
  // the whole way over, hanging a little, with a wave in it
  const at = u => { const w = sin(u * Math.PI), q = sin(t * 1.9 + u * 5 + seed) * 3.4 * w; return [mix(from[0], to[0], u) - ny * q, mix(from[1], to[1], u) + nx * q + sag * w]; }, side = (k, z) => { const p = []; for (let j = 0; j < N; j++) p.push(...at(mix(k, z, j / (N - 1)))); return p; };
  const one = (p, e) => { const P = PAINT[e.cap], half = u => e.r * mix(.15, .085, u) * wide; tube(c, p, half); c.lineWidth = 5.4; c.strokeStyle = INK; c.stroke(); c.fillStyle = P.skin; c.fill(); line(c, p, .1, .85); c.lineWidth = e.r * .05; c.strokeStyle = P.light; c.globalAlpha = .75; c.stroke(); c.globalAlpha = 1; };
  c.save(); c.lineJoin = c.lineCap = "round"; if (both){ one(side(1, .5), b); one(side(0, .5), a); const [x, y] = at(.5), k = (a.r + b.r) * .5; for (const [s, e] of [[1, b], [-1, a]]){ c.save(); c.translate(x + nx * s * k * .05, y + ny * s * k * .05); c.rotate(Math.atan2(ny, nx) + (s > 0 ? Math.PI : 0)); c.beginPath(); c.arc(k * .03, 0, k * .125, -2.3, 2.3); c.lineWidth = k * .13 + 4; c.strokeStyle = INK; c.stroke(); c.lineWidth = k * .13; c.strokeStyle = PAINT[e.cap].skin; c.stroke(); c.restore(); } } else if (reach > .02) one(side(0, reach), a);
  for (const u of beads) if (u > 0 && u < 1){ const [x, y] = at(both ? u : u * reach); glow(c, x, y, 15); c.save(); c.translate(x, y); c.rotate(t * 2); star(c, 4, 5.6, 2.2); c.fillStyle = "#fffbe0"; c.fill(); c.restore(); } c.restore(); return at;
}
