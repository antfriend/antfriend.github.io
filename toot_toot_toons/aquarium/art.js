// The eyeballs, drawn. All of it is in the tank's own units, round the middle of the ball, and the same drawing does
// for the tank, for the portraits and for the dreams.
//
// What one looks like is its story. `form` is what it got from finding food (fins from above, a bell from the current,
// strong arms from the floor) and `gifts` are the other things that happened to it, each from 0 (not there) to 1 (grown).
// What it was born with is `cap` (which of the five colours), `iris` (which of the five eyes) and `mark` (0 none, 1 a star on
// the white of the eye, 2 lashes, 3 a curl, 4 white tips to its arms).
const TAU = Math.PI * 2, UP = -Math.PI / 2, { sin, cos, abs, max, min, hypot, atan2 } = Math;
const mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), turnTo = (a, b) => ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
export const INK = "#17142b";
// rose, blue, violet, green, orange: the order of CAST in sim.mjs, and of COLOR in story.mjs
export const PAINT = [
  { skin:"#ff7f97", light:"#ffc0c9", dark:"#c8466a", glow:"255,140,160", iris:["#e4fff6", "#5fe0c0", "#159a86", "#07504a"] },
  { skin:"#4c9cf0", light:"#a9d6ff", dark:"#2459ad", glow:"110,180,255", iris:["#fff3d8", "#ffb05f", "#e2622e", "#7a2410"] },
  { skin:"#9b7bea", light:"#d3c1ff", dark:"#5c40ad", glow:"175,145,255", iris:["#fffbd0", "#ffe23d", "#e08a00", "#5a2c00"] },
  { skin:"#74c956", light:"#c4f0a4", dark:"#378232", glow:"150,235,120", iris:["#ffe0fb", "#f07ae0", "#a02bb8", "#4a0c63"] },
  { skin:"#ffa43a", light:"#ffd898", dark:"#c4640f", glow:"255,190,100", iris:["#e8fbff", "#7fd4ff", "#3a8fe0", "#123f80"] },
];
export const ARMS = 7, NODES = 10;

// ---- shapes: a hatchling, and the three things it may become. Lengths are in eyeball radii
const SHAPES = {
  egg:  { len:1.25, wid:.17, root:1.45, fan:.50, curl:.10, collar:.30, span:1.12, stiff:.10 },
  up:   { len:2.15, wid:.20, root:.95,  fan:.20, curl:.02, collar:.22, span:.80,  stiff:.17 },
  along:{ len:3.10, wid:.125,root:1.95, fan:.30, curl:.05, collar:.36, span:1.30, stiff:.035 },
  down: { len:2.05, wid:.37, root:2.25, fan:.72, curl:.30, collar:.24, span:1.42, stiff:.12 },
};
export function shapeOf(form){           // form: { up, along, down }. What it does most decides its proportions
  const w = { up:form.up ** 3, along:form.along ** 3, down:form.down ** 3 }, all = w.up + w.along + w.down || 1, g = clamp(max(form.up, form.along, form.down), 0, 1), out = {};
  for (const k in SHAPES.egg) out[k] = SHAPES.egg[k] * (1 - g) + g * (SHAPES.up[k] * w.up + SHAPES.along[k] * w.along + SHAPES.down[k] * w.down) / all;
  out.fins = max(0, form.up); out.bell = max(0, form.along); out.ears = max(0, form.down); return out;
}
export const rootOf = (sh, i, con) => { const u = i / (ARMS - 1) * 2 - 1, a = u * sh.root * .5 * (1 - .32 * con) * 2 * .5; return [a, sin(a) * .9, cos(a) * .9]; };
export const lengthOf = (sh, i) => sh.len * (1 + .16 * sin(i * 2.4 + 1)) * (i === 1 || i === 5 ? 1 + .55 * sh.fins : 1);

// ---- the iris, painted once for each of the five
const irises = new Map();
export function irisOf(id){
  if (irises.has(id)) return irises.get(id);
  const c = document.createElement("canvas"), n = c.width = c.height = 256, x = c.getContext("2d"), R = 120, p = PAINT[id].iris; x.translate(n / 2, n / 2);
  const g = x.createRadialGradient(0, R * .3, 0, 0, R * .2, R * 1.2); g.addColorStop(0, p[0]); g.addColorStop(.5, p[1]); g.addColorStop(1, p[2]);
  x.beginPath(); x.arc(0, 0, R - 6, 0, TAU); x.fillStyle = g; x.fill();
  x.strokeStyle = p[3]; x.lineCap = "round"; for (let i = 0; i < 26; i++){ const a = i * TAU / 26 + .1, from = .5 + .06 * (i % 3), to = .9 - .07 * (i % 2); x.globalAlpha = .28 + .16 * (i % 2); x.lineWidth = 6 - 2 * (i % 2); x.beginPath(); x.moveTo(cos(a) * R * from, sin(a) * R * from); x.lineTo(cos(a) * R * to, sin(a) * R * to); x.stroke(); }
  x.globalAlpha = .4; x.strokeStyle = "#fff"; x.lineWidth = 11; x.beginPath(); x.arc(0, 0, R * .74, .25 * Math.PI * .8, .75 * Math.PI * 1.06); x.stroke();
  x.globalAlpha = 1; x.strokeStyle = p[3]; x.lineWidth = 12; x.beginPath(); x.arc(0, 0, R - 6, 0, TAU); x.stroke();
  irises.set(id, c); return c;
}

export function star(c, n, r1, r2, turn = UP){ c.beginPath(); for (let i = 0; i < 2 * n; i++){ const a = turn + Math.PI * i / n, r = i % 2 ? r2 : r1; c[i ? "lineTo" : "moveTo"](r * cos(a), r * sin(a)); } c.closePath(); }
export function heart(c, k){ c.beginPath(); c.moveTo(0, .95 * k); c.bezierCurveTo(-1.45 * k, -.05 * k, -1.05 * k, -1.05 * k, -.44 * k, -.95 * k); c.bezierCurveTo(-.16 * k, -.88 * k, 0, -.62 * k, 0, -.44 * k); c.bezierCurveTo(0, -.62 * k, .16 * k, -.88 * k, .44 * k, -.95 * k); c.bezierCurveTo(1.05 * k, -1.05 * k, 1.45 * k, -.05 * k, 0, .95 * k); c.closePath(); }
export function bubble(c, x, y, r, a = .75){ c.lineWidth = max(1, r * .2); c.strokeStyle = `rgba(226,247,255,${a})`; c.fillStyle = `rgba(190,232,255,${a * .22})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); c.lineWidth = max(1, r * .2); c.beginPath(); c.arc(x, y, r * .58, 3.5, 4.5); c.strokeStyle = `rgba(255,255,255,${a})`; c.stroke(); }

/* An arm, along its nodes [x, y, ...]: a tapering tube with an ink edge. `half(u)` is half its width, u from 0 at the root to 1 */
export function tube(c, p, half){
  const n = p.length / 2, L = [], R = [];
  for (let j = 0; j < n; j++){
    const a = max(0, j - 1), b = min(n - 1, j + 1); let dx = p[2 * b] - p[2 * a], dy = p[2 * b + 1] - p[2 * a + 1]; const d = hypot(dx, dy) || 1, w = half(j / (n - 1)); dx /= d; dy /= d;
    L.push(p[2 * j] - dy * w, p[2 * j + 1] + dx * w); R.push(p[2 * j] + dy * w, p[2 * j + 1] - dx * w);
  }
  c.beginPath(); c.moveTo(L[0], L[1]);
  for (let j = 1; j < n - 1; j++) c.quadraticCurveTo(L[2 * j], L[2 * j + 1], (L[2 * j] + L[2 * j + 2]) / 2, (L[2 * j + 1] + L[2 * j + 3]) / 2);
  const e = 2 * (n - 1), tx = p[e] * 2 - p[e - 2], ty = p[e + 1] * 2 - p[e - 1], q = half(1) / (hypot(p[e] - p[e - 2], p[e + 1] - p[e - 1]) || 1);
  c.lineTo(L[e], L[e + 1]); c.quadraticCurveTo(p[e] + (tx - p[e]) * q * 1.6, p[e + 1] + (ty - p[e + 1]) * q * 1.6, R[e], R[e + 1]);
  for (let j = n - 2; j > 0; j--) c.quadraticCurveTo(R[2 * j], R[2 * j + 1], (R[2 * j] + R[2 * j - 2]) / 2, (R[2 * j + 1] + R[2 * j - 1]) / 2);
  c.lineTo(R[0], R[1]); c.closePath();
}
export function line(c, p, from, to){ const n = p.length / 2 - 1, at = u => { const j = min(n - 1, Math.floor(u * n)), k = u * n - j; return [mix(p[2 * j], p[2 * j + 2], k), mix(p[2 * j + 1], p[2 * j + 3], k)]; }; c.beginPath(); for (let i = 0; i <= 6; i++) c[i ? "lineTo" : "moveTo"](...at(mix(from, to, i / 6))); return at; }

/* Arms for a drawing that has no water to hang in: a portrait, or a dream. `turn` is the body's own turn */
export function hang(r, sh, t, turn = 0, con = 0, lift = 0){
  return Array.from({ length:ARMS }, (_, i) => {
    const [a, x, y] = rootOf(sh, i, con), p = [], step = lengthOf(sh, i) * r / (NODES - 1); let dir = a * (1 + sh.fan) , px = x * r, py = y * r;
    for (let j = 0; j < NODES; j++){ p.push(px * cos(turn) - py * sin(turn), px * sin(turn) + py * cos(turn)); const u = j / NODES; dir += (sin(t * 1.9 - j * .75 + i * 1.3) * .13 + Math.sign(a || .3) * sh.curl * u * 1.5) * (.5 + u) - dir * .06 * lift; px += sin(dir) * step; py += cos(dir) * step; }
    return p;
  });
}

/* One of them. o: { cap, iris, mark, r, t, turn (of the body, 0 upright), gaze (an angle), out (0 looking along the tank, 1 looking
   out of it), lid, low (0 open, 1 shut), sad, pupil, fx ("star"), con (0 at rest, 1 drawn in), sq [a, b] (squashed),
   shape (shapeOf), gifts { friend, who (the colour of its ring), ride, moon, hungry, you }, arms (nodes round 0, 0), night, glow,
   bud (for how many children it has something to spare, up to 3), old } */
export function creature(c, o){
  const { r, cap, iris = cap, mark = 0, t = 0, turn = 0, con = 0, shape:sh, gifts:g = {}, night = 0 } = o, P = PAINT[cap], ink = r * .085, F = g.friend > .01 ? PAINT[g.who] : null;
  c.save(); c.lineJoin = c.lineCap = "round";

  // light held inside it, and the moon's
  if (o.glow > .01){ const R = r * 2.5, a = o.glow, h = c.createRadialGradient(0, 0, r * .7, 0, 0, R); h.addColorStop(0, `rgba(255,226,150,${.5 * a})`); h.addColorStop(1, "rgba(255,226,150,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = h; c.fillRect(-R, -R, 2 * R, 2 * R); c.globalCompositeOperation = "source-over"; }
  if (g.moon > .01){ const R = r * 3, a = g.moon * (.06 + .4 * night) * (1 + .12 * sin(t * 1.6)), h = c.createRadialGradient(0, 0, r * .8, 0, 0, R); h.addColorStop(0, `rgba(170,205,255,${a})`); h.addColorStop(.4, `rgba(150,190,255,${a * .34})`); h.addColorStop(1, "rgba(170,205,255,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = h; c.fillRect(-R, -R, 2 * R, 2 * R); c.globalCompositeOperation = "source-over"; }

  // the arms, the ones behind first
  const arms = o.arms || hang(r, sh, t, turn, con), wide = sh.wid * r * .5;
  for (const i of [1, 5, 3, 0, 6, 2, 4]){
    const p = arms[i], feeler = i === 1 || i === 5, back = i % 2 === 1, paddle = feeler ? sh.fins : 0;
    const half = u => max(r * .022, wide * (feeler ? 1 - .45 * sh.fins : 1) * (1 - .84 * u ** 1.15) + paddle * r * .13 * max(0, 1 - abs(u - .9) / .17));
    tube(c, p, half); c.lineWidth = ink * 1.15; c.strokeStyle = INK; c.stroke(); c.fillStyle = back ? P.dark : P.skin; c.fill();
    if (sh.wid > .15){ line(c, p, .06, .7); c.lineWidth = wide * .3; c.strokeStyle = back ? P.skin : P.light; c.globalAlpha = .7; c.stroke(); c.globalAlpha = 1; }
    const cups = sh.ears / max(.01, sh.ears, sh.fins, sh.bell); if (sh.ears > .15 && cups > .8 || paddle > .2) for (let j = 1; j < NODES - 1; j++){ const u = j / (NODES - 1), w = half(u) * (sh.ears > .15 && cups > .8 ? .5 * min(1, sh.ears * 1.4) : u > .8 ? .4 * paddle : 0); if (w < .5) continue; c.beginPath(); c.arc(p[2 * j], p[2 * j + 1], w, 0, TAU); c.fillStyle = P.light; c.fill(); c.lineWidth = max(.6, w * .3); c.strokeStyle = P.dark; c.stroke(); }
    if (mark === 4){ line(c, p, .74, .985); c.lineWidth = max(half(.86) * 2 - ink * .5, r * .05); c.strokeStyle = "#fff8ea"; c.stroke(); }
    if (F) for (const u of [.3, .56]){ line(c, p, u, u + .1 * g.friend); c.lineCap = "butt"; c.lineWidth = half(u) * 2 + ink * .2; c.strokeStyle = F.skin; c.stroke(); c.lineCap = "round"; }
    if (g.moon > .05) for (const u of [.45, .72, .98]){ const at = line(c, p, u, u)(min(u, .999)), w = r * .06 * g.moon * (1 + .3 * sin(t * 2.2 + i + u * 5)); c.beginPath(); c.arc(at[0], at[1], w, 0, TAU); c.fillStyle = `rgba(222,238,255,${.55 + .45 * night})`; c.fill(); if (night > .1){ c.beginPath(); c.arc(at[0], at[1], w * 2.4, 0, TAU); c.fillStyle = `rgba(150,195,255,${.28 * night})`; c.fill(); } }
  }

  const [sa, sb] = o.sq || [0, 0]; c.transform(1 + sa, sb, sb, 1 - sa, 0, 0);
  c.save(); c.rotate(turn);
  let top = 1;                             // how far up it goes, for what sits on its head

  // a drifter's bell
  if (sh.bell > .02){
    const b = sh.bell, w = r * mix(.86, 1.66, b) * (1 - .25 * con), h = r * mix(.9, 1.52, b) * (1 + .1 * con), y = r * mix(.1, .42, b) * (1 + .5 * con), rim = x => y + r * .2 * b * (1 - (x / w) ** 2), n = 8; top = max(top, h / r);
    c.beginPath(); c.moveTo(-w, y); c.bezierCurveTo(-w * 1.1, -h * .62, -w * .6, -h, 0, -h); c.bezierCurveTo(w * .6, -h, w * 1.1, -h * .62, w, y);
    for (let i = 0; i < n; i++){ const a = w - 2 * w * i / n, z = w - 2 * w * (i + 1) / n, m = (a + z) / 2; c.quadraticCurveTo(m, rim(m) + r * .26 * b * (1 + .35 * sin(t * 2.4 + i * 1.1)), z, rim(z)); }
    c.closePath(); const f = c.createRadialGradient(0, -h * .1, r * .6, 0, -h * .1, w * 1.25); f.addColorStop(0, `rgba(${P.glow},.62)`); f.addColorStop(.6, `rgba(${P.glow},.78)`); f.addColorStop(1, P.skin); c.fillStyle = f; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke();
    c.globalAlpha = .65 * b; c.strokeStyle = P.dark; c.lineWidth = ink * .6; for (const u of [-.72, -.36, .36, .72]){ c.beginPath(); c.moveTo(u * w * .96, rim(u * w) - r * .06); c.quadraticCurveTo(u * w * 1.02, -h * .6, u * w * .34, -h * .9); c.stroke(); }
    c.fillStyle = P.light; for (let i = 1; i < n; i++){ const x = w - 2 * w * i / n; c.beginPath(); c.arc(x * .985, rim(x) - r * .1, r * .055, 0, TAU); c.fill(); }
    c.globalAlpha = .85 * b; c.strokeStyle = "#fff"; c.lineWidth = r * .08; c.beginPath(); c.arc(-w * .32, -h * .34, h * .52, 3.35, 4.25); c.stroke(); c.globalAlpha = 1;
  }
  // a climber's hood, with a fin on each side
  if (sh.fins > .02){
    const f = sh.fins, tip = .9 + 1.02 * f + .06 * con * f, beat = .09 * sin(t * 3.1) + .16 * con; top = max(top, tip * .97);
    for (const s of [-1, 1]){ c.beginPath(); c.moveTo(s * r * .24, -r * (tip - .06)); c.bezierCurveTo(s * r * mix(.5, 1.02, f), -r * (tip + .02 - beat), s * r * mix(.7, 1.32, f), -r * (mix(.9, 1.22, f) - beat), s * r * mix(.7, 1.24, f), -r * (mix(.7, .98, f) - beat * 1.4)); c.bezierCurveTo(s * r * 1.02, -r * .96, s * r * .8, -r * .82, s * r * .66, -r * .6); c.closePath(); c.fillStyle = P.dark; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke();
      c.globalAlpha = .7; c.strokeStyle = P.skin; c.lineWidth = ink * .7; for (const u of [.35, .65]){ c.beginPath(); c.moveTo(s * r * mix(.3, .6, u), -r * mix(tip - .3, .8, u)); c.lineTo(s * r * mix(.62, 1.06, u * .9 + .1) * mix(.7, 1, f), -r * (mix(tip - .28, 1.04, u) - beat)); c.stroke(); } c.globalAlpha = 1; }
    c.beginPath(); c.moveTo(-r * .97, -r * .1); c.bezierCurveTo(-r * 1.0, -r * .95, -r * .34, -r * mix(1, 1.42, f), 0, -r * tip); c.bezierCurveTo(r * .34, -r * mix(1, 1.42, f), r * 1.0, -r * .95, r * .97, -r * .1); c.closePath(); c.fillStyle = P.skin; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke();
    c.globalAlpha = f; c.fillStyle = P.light; for (const [x, y, k] of [[-.2, 1.25, .07], [.16, 1.36, .05], [.05, 1.13, .06], [-.42, 1.08, .05], [.4, 1.1, .06]]){ c.beginPath(); c.arc(x * r, -y * r * mix(.85, 1, f), k * r, 0, TAU); c.fill(); } c.globalAlpha = 1;
  }
  // a diver's ears, which are what it swims with
  if (sh.ears > .02) for (const s of [-1, 1]){ const e = sh.ears; c.save(); c.translate(s * r * mix(.3, .7, min(1, e * 3)), -r * mix(.3, .62, min(1, e * 3))); c.rotate(s * (.42 + .22 * sin(t * 2.5) + .55 * con)); c.scale(s, 1); c.beginPath(); c.moveTo(0, r * .18); c.bezierCurveTo(r * .22 * e, -r * .5 * e, r * .78 * e, -r * .78 * e, r * .98 * e, -r * .46 * e); c.bezierCurveTo(r * 1.12 * e, -r * .16 * e, r * .7 * e, r * .3 * e, 0, r * .34); c.closePath(); c.fillStyle = P.skin; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke();
    c.beginPath(); c.moveTo(r * .22, r * .02); c.quadraticCurveTo(r * .4 * e, -r * .4 * e, r * .78 * e, -r * .42 * e); c.lineWidth = r * .09; c.strokeStyle = P.light; c.globalAlpha = .75 * e; c.stroke(); c.restore(); }

  // a curl on its head
  if (mark === 3){ const y = -top * r * .985, k = r * (1 + .05 * sin(t * 2.6)); for (const [w, col] of [[r * .2, INK], [r * .1, P.light]]){ c.beginPath(); c.moveTo(0, y + r * .06); c.bezierCurveTo(-k * .06, y - k * .34, k * .42, y - k * .52, k * .42, y - k * .24); c.bezierCurveTo(k * .42, y - k * .06, k * .16, y - k * .1, k * .22, y - k * .26); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } }
  // the frill round its neck, which it swims with
  { const n = 6, S = sh.span * (1 - .22 * con), out = 1 + sh.collar * (1.12 - .5 * con), at = (a, k) => [sin(a) * k * r, cos(a) * k * r];
    c.beginPath(); c.moveTo(...at(-S - .1, .8)); c.lineTo(...at(-S, out * .93)); for (let i = 0; i < n; i++){ const a = -S + 2 * S * i / n, z = a + 2 * S / n, k = 1 + .05 * sin(t * 2.7 + i * 1.7); c.quadraticCurveTo(...at((a + z) / 2, out * 1.13 * k), ...at(z, out * .93)); } c.lineTo(...at(S + .1, .8)); c.closePath();
    c.fillStyle = P.skin; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke(); c.globalAlpha = .75; c.strokeStyle = P.dark; c.lineWidth = ink * .7; for (let i = 1; i < n; i++){ const a = -S + 2 * S * i / n; c.beginPath(); c.moveTo(...at(a, 1.02)); c.lineTo(...at(a, out * .9)); c.stroke(); } c.globalAlpha = 1; }
  // a friend's ring
  if (F){ const S = 1.22 * g.friend; c.beginPath(); c.arc(0, 0, r * 1.06, Math.PI / 2 - S, Math.PI / 2 + S); c.lineWidth = r * .25; c.strokeStyle = INK; c.stroke(); c.lineWidth = r * .13; c.strokeStyle = F.skin; c.stroke(); c.lineWidth = r * .045; c.strokeStyle = F.light; c.beginPath(); c.arc(0, 0, r * 1.035, Math.PI / 2 - S * .9, Math.PI / 2 + S * .9); c.stroke(); }
  c.restore(); ball(c, o);

  // what it has to spare: one for each child that it could have, and the next one growing
  if (o.bud > .12) for (let i = 0; i < Math.ceil(min(3, o.bud)); i++){ const k = clamp(o.bud - i, 0, 1), full = k > .985, a = [-2.72, -.42, -2.2][i], q = r * (.1 + .17 * k) * (full ? 1 + .07 * sin(t * 4.5 + i) : 1), x = cos(a) * (r + q * .95), y = sin(a) * (r + q * .95);
    if (full){ const R = q * 2.6, h = c.createRadialGradient(x, y, 0, x, y, R); h.addColorStop(0, "rgba(255,240,170,.75)"); h.addColorStop(1, "rgba(255,226,120,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = h; c.fillRect(x - R, y - R, 2 * R, 2 * R); c.globalCompositeOperation = "source-over"; }
    c.beginPath(); c.arc(x, y, q, 0, TAU); c.fillStyle = P.light; c.fill(); c.lineWidth = ink * .9; c.strokeStyle = INK; c.stroke(); if (k > .45){ c.beginPath(); c.arc(x, y - q * .3, q * .62, .5, Math.PI - .5); c.lineWidth = ink * .7; c.stroke(); } }

  // the bubbles that stayed
  if (g.ride > .02){ c.save(); c.rotate(turn); const y = -top * r; for (const [x, dy, k] of [[-.32, .1, .2], [.31, .06, .23], [0, -.26, .29]]) bubble(c, x * r * g.ride, y + dy * r + r * .03 * sin(t * 2 + x * 9), k * r * g.ride, .95); c.restore(); }
  c.restore();
}
/* The ball itself, without a body: that of one of them, or of the great one (great.js). Its light and its lids stay upright while the body turns */
export function ball(c, o){
  const { r, cap, iris = cap, mark = 0, t = 0, turn = 0, gifts:g = {} } = o, P = PAINT[cap], ink = r * .085; c.lineJoin = c.lineCap = "round";
  c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = "#fffdf4"; c.fill(); c.save(); c.clip();
  c.save(); c.rotate(turn * .6); c.strokeStyle = "#ff9a9a"; c.lineWidth = r * .032; c.globalAlpha = .75; c.beginPath(); for (const [x, y, s] of [[-1, .2, 1], [-.94, .46, 1], [1, .1, -1], [.93, .48, -1]]){ c.moveTo(x * r, y * r); c.bezierCurveTo((x + s * .22) * r, (y + .05) * r, (x + s * .24) * r, (y - .1) * r, (x + s * .4) * r, (y + .02) * r); } c.stroke(); c.restore();
  const out = clamp(o.out || 0, 0, 1), tip = (1 - out) * .74, gz = o.gaze ?? UP, big = .52 + .11 * (g.hungry || 0), k = sin(tip), cx = cos(gz) * k * r * cos(Math.asin(big)), cy = sin(gz) * k * r * cos(Math.asin(big)), flat = cos(tip);
  c.save(); c.translate(cx, cy); c.rotate(gz); c.scale(flat, 1); c.rotate(-gz); const w = big * r * 256 / 240; c.drawImage(irisOf(iris), -w, -w, 2 * w, 2 * w); c.restore();
  if (mark === 1){ c.save(); c.translate(r * .55, r * .5); c.rotate(.3); star(c, 5, r * .17, r * .075); c.fillStyle = P.dark; c.fill(); c.restore(); }
  c.save(); c.translate(cx + cos(gz) * k * r * .07, cy + sin(gz) * k * r * .07); c.rotate(gz); c.scale(flat, 1); c.rotate(-gz); const pu = r * .245 * (o.pupil || 1) * (1 + .14 * (g.hungry || 0)); c.fillStyle = INK; c.beginPath(); c.arc(0, 0, min(pu, big * r * .86), 0, TAU); c.fill();
  if (o.fx === "star"){ c.rotate(sin(t * 5) * .14); star(c, 5, r * .4, r * .18); c.fillStyle = "#fff36b"; c.fill(); c.lineWidth = r * .04; c.strokeStyle = "#fff"; c.stroke(); } c.restore();
  const hx = cx * .94 - r * .19, hy = cy * .94 - r * .21, you = g.you || 0; c.fillStyle = "#fff";
  if (you > .01){ c.save(); c.translate(hx, hy + r * .02); c.rotate(-.2); const b = 1 + .1 * sin(t * 4.4) * you; heart(c, r * .21 * you * b); c.fillStyle = "#ff5f8f"; c.fill(); c.lineWidth = r * .05; c.strokeStyle = "#fff"; c.stroke(); c.restore(); }
  if (you < .99){ c.globalAlpha = 1 - you; c.beginPath(); c.ellipse(hx, hy, r * .145, r * .185, 0, 0, TAU); c.fill(); c.globalAlpha = 1; }
  c.globalAlpha = .9; c.beginPath(); c.arc(cx + r * .2, cy + r * .2, r * .066, 0, TAU); c.fill(); c.globalAlpha = 1;
  // shade above, and round the lower right
  c.fillStyle = "rgba(74,63,143,.22)"; c.beginPath(); c.moveTo(-r, 0); c.arc(0, 0, r, Math.PI, TAU); c.bezierCurveTo(r * .84, -r * 1.02, -r * .84, -r * 1.02, -r, 0); c.fill(); c.fillStyle = "rgba(74,63,143,.16)"; c.beginPath(); c.arc(0, 0, r, 0, 2.35); c.quadraticCurveTo(r * .62, r * .74, r, 0); c.fill();
  const happy = o.low || 0; if (happy > .05){ c.fillStyle = `rgba(255,95,130,${.5 * min(1, happy * 1.6)})`; for (const s of [-1, 1]){ c.beginPath(); c.ellipse(s * r * .66, r * .44, r * .2, r * .11, 0, 0, TAU); c.fill(); } }
  // the lids: the upper comes down over the eye, and the lower comes up when it is pleased
  const lid = clamp(o.lid ?? .2, 0, 1), sad = o.sad || 0; c.rotate(clamp(turnTo(0, turn), -1, 1) * .22);
  { const shut = clamp((lid - .62) / .38, 0, 1), y = r * mix(mix(1.16, .72, happy), .14, shut), m = r * mix(mix(1.16, .3, happy), .66, shut); c.beginPath(); c.moveTo(-1.3 * r, 1.4 * r); c.lineTo(-1.3 * r, y); c.quadraticCurveTo(0, m, 1.3 * r, y); c.lineTo(1.3 * r, 1.4 * r); c.closePath(); c.fillStyle = P.skin; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.stroke(); }
  { const e = r * mix(-.86, .2, lid), m = e + r * mix(-.42, .5, lid) - r * .16 * sad, d = r * .42 * sad; c.beginPath(); c.moveTo(-1.3 * r, -1.5 * r); c.lineTo(-1.3 * r, e + d); c.quadraticCurveTo(0, m - d * .7, 1.3 * r, e + d); c.lineTo(1.3 * r, -1.5 * r); c.closePath(); c.fillStyle = P.skin; c.fill();
    if (lid > .3){ c.save(); c.clip(); c.globalAlpha = .55; c.strokeStyle = P.light; c.lineWidth = r * .16; c.beginPath(); c.arc(-r * .06, r * .12, r * .82, 3.6, 4.7); c.stroke(); c.globalAlpha = 1;
      if (g.moon > .05){ c.translate(0, -r * .42); c.beginPath(); c.arc(0, 0, r * .24 * g.moon, .6, TAU - .6); c.arc(r * .1 * g.moon, 0, r * .19 * g.moon, TAU - .8, .8, true); c.closePath(); c.fillStyle = "#eaf3ff"; c.fill(); } c.restore(); }
    c.lineWidth = ink * 1.1; c.strokeStyle = INK; c.beginPath(); c.moveTo(-1.3 * r, e + d); c.quadraticCurveTo(0, m - d * .7, 1.3 * r, e + d); c.stroke();
    if (lid > .8){ c.globalAlpha = (lid - .8) * 5; c.beginPath(); for (const s of [-.5, 0, .5]){ const x = s * r, y = mix(e, m, .5) + r * .03 - s * s * r * .28; c.moveTo(x, y); c.lineTo(x + s * r * .24, y + r * .2); } c.lineWidth = ink; c.stroke(); c.globalAlpha = 1; } }
  c.restore(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.lineWidth = ink; c.strokeStyle = INK; c.stroke();
  // lashes; and the white brow of an old one, which goes up and down with the lid
  if (mark === 2) for (const a of [-2.32, -1.95, -1.19, -.82]){ const x = cos(a), y = sin(a), q = a < UP ? -1 : 1; c.beginPath(); c.moveTo(x * r * .98, y * r * .98); c.quadraticCurveTo(x * r * 1.2, y * r * 1.2, x * r * 1.32 + q * r * .13, y * r * 1.28 - r * .04); c.lineWidth = r * .1; c.strokeStyle = INK; c.stroke(); }
  if (o.old){ const y = r * mix(-.98, -.42, lid), n = 6; c.save(); c.rotate(clamp(turnTo(0, turn), -1, 1) * .22); for (const [k, col] of [[1, INK], [.76, "#fff8ea"]]) for (let i = 0; i < n; i++){ const u = (i / (n - 1) * 2 - 1), x = u * r * .62; c.beginPath(); c.ellipse(x, y + u * u * r * .26 + r * .02 * sin(t * 1.7 + i), r * .2 * k + (k < 1 ? 0 : 0), r * .17 * k, u * .7, 0, TAU); c.fillStyle = col; c.fill(); } c.restore(); }
}

/* A light: what they eat. `k` grows it from nothing */
export function light(c, x, y, r, t, k = 1){
  c.save(); c.translate(x, y); c.scale(k, k); const R = r * 4.4 * (1 + .08 * sin(t * 5 + x)), g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, "rgba(255,236,150,.85)"); g.addColorStop(.35, "rgba(255,206,92,.3)"); g.addColorStop(1, "rgba(255,196,80,0)");
  c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.globalCompositeOperation = "source-over";
  c.rotate(t * .7 + x * .05); star(c, 4, r * 1.75, r * .62); c.fillStyle = "#fff6c8"; c.fill(); c.beginPath(); c.arc(0, 0, r * .86, 0, TAU); c.fillStyle = "#ffd84d"; c.fill(); c.lineWidth = r * .26; c.strokeStyle = "#8a4a10"; c.stroke(); c.beginPath(); c.arc(-r * .25, -r * .28, r * .28, 0, TAU); c.fillStyle = "#fff"; c.fill(); c.restore();
}

// what each page of a story is painted in, on a cocoon and beside the words
export const PAGE = { up:"#ffd84d", along:"#5fd9d0", down:"#ff8a5c", ride:"#dff4ff", moon:"#8fb4ff", hungry:"#6d5a86", you:"#ff6f9f" };
export const pagePaint = p => p.kind === "friend" ? PAINT[p.o.cap].skin : PAGE[p.kind];
/* A light that has not opened yet */
export function seed(c, x, y, r, t, k = 1){
  c.save(); c.translate(x, y); c.scale(k, k); c.rotate(.22 * sin(t * 2.2 + x * .1)); const g = c.createRadialGradient(0, 0, 0, 0, 0, r * 2.6); g.addColorStop(0, "rgba(255,220,130,.42)"); g.addColorStop(1, "rgba(255,200,90,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(-r * 2.6, -r * 2.6, r * 5.2, r * 5.2); c.globalCompositeOperation = "source-over"; c.lineJoin = c.lineCap = "round";
  c.beginPath(); c.moveTo(0, -r * 1.55); c.bezierCurveTo(r * .3, -r * .9, r * .98, -r * .5, r * .92, r * .25); c.bezierCurveTo(r * .86, r * 1.05, -r * .86, r * 1.05, -r * .92, r * .25); c.bezierCurveTo(-r * .98, -r * .5, -r * .3, -r * .9, 0, -r * 1.55); c.closePath(); c.fillStyle = "#c98a3a"; c.fill(); c.lineWidth = r * .3; c.strokeStyle = "#5a2f10"; c.stroke(); c.beginPath(); c.moveTo(-r * .26, r * .72); c.quadraticCurveTo(-r * .5, -r * .1, 0, -r * 1.1); c.moveTo(r * .26, r * .72); c.quadraticCurveTo(r * .5, -r * .1, 0, -r * 1.1); c.lineWidth = r * .16; c.strokeStyle = "#ffdf86"; c.stroke(); c.restore();
}
/* A cocoon: the eyeball wrapped in its own story, a band for each page. `open` from 0 to 1 is the splitting of it */
export function cocoon(c, o){
  const { r, cap, t = 0, turn = 0, pages, open = 0, wrap = 1, night = 0 } = o, P = PAINT[cap], R = r * 1.22, H = r * 1.62, ink = r * .085; c.save(); c.lineJoin = c.lineCap = "round"; c.rotate(turn + sin(t * 1.3) * .05);
  const beat = .5 + .5 * sin(t * TAU / 1.3333), q = r * 3.2, g = c.createRadialGradient(0, 0, r * .4, 0, 0, q); g.addColorStop(0, `rgba(255,232,160,${(.35 + .3 * beat) * (.5 + .5 * night) + open * .5})`); g.addColorStop(1, "rgba(255,232,160,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(-q, -q, 2 * q, 2 * q); c.globalCompositeOperation = "source-over";
  const pod = () => { c.beginPath(); c.moveTo(0, -H); c.bezierCurveTo(R * .95, -H * .86, R * 1.12, H * .1, R * .66, H * .66); c.quadraticCurveTo(R * .3, H * .98, 0, H * 1.12); c.quadraticCurveTo(-R * .3, H * .98, -R * .66, H * .66); c.bezierCurveTo(-R * 1.12, H * .1, -R * .95, -H * .86, 0, -H); c.closePath(); };
  for (const s of [-1, 1]){
    c.save(); c.translate(s * open * r * 1.5, open * open * r * .9); c.rotate(s * open * 1.1); c.globalAlpha = 1 - max(0, open - .55) / .45;
    c.beginPath(); c.moveTo(0, -H * 1.3); for (let i = 0; i <= 8; i++) c.lineTo(open > 0 ? (i % 2 ? .12 : -.12) * r : 0, -H * 1.1 + i * H * .3); c.lineTo(s * R * 2, H * 1.4); c.lineTo(s * R * 2, -H * 1.4); c.closePath(); c.clip();
    pod(); c.fillStyle = P.skin; c.fill(); c.save(); c.clip();
    const n = 7; for (let i = 0; i < n; i++){ const y = mix(-H * .98, H * .92, (i + .5) / n), p = pages[i % max(1, pages.length)], a = clamp(wrap * n - i, 0, 1); if (!p || a <= 0) continue; c.beginPath(); c.moveTo(-R * 1.3, y + R * .34); c.quadraticCurveTo(0, y + R * .52 - R * .3 * (1 - a), -R * 1.3 + R * 2.6 * a, y - R * .3); c.lineWidth = H * .2; c.strokeStyle = INK; c.stroke(); c.lineWidth = H * .2 - ink * 1.5; c.strokeStyle = pagePaint(p); c.stroke(); }
    c.fillStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.ellipse(-R * .42, -H * .35, R * .14, H * .3, .25, 0, TAU); c.fill(); c.fillStyle = "rgba(40,24,80,.22)"; c.beginPath(); c.ellipse(R * .72, H * .1, R * .4, H * 1.1, -.1, 0, TAU); c.fill(); c.restore();
    pod(); c.lineWidth = ink * 1.1; c.strokeStyle = INK; c.stroke(); c.restore();
  }
  c.restore();
}
