// The instruments: the same tank, but what is seen is what is going on inside them. There are two.
//
// The grid is one great panel of small lamps behind them. A square of lamps round each says how full it is, and the lamps
// it looks at light up as brightly as it is sure of finding something there. Gold is where a light was found today, so one
// can see the food move with the seasons, and the looks move after it.
//
// The dials stand in the place of the eyeballs, and show how each of them learns (learn.mjs), rule by rule:
//   its three arms are its hopes, up, along and down, and past the dashed ring a hope is sure enough to make a plan of.
//   The dots under it are its log: what came of each look today. By day they only add up, and the arms stand still.
//   When it sleeps on them the dots go into the arms, and these move. And the ticks beside the arm of its plan are the
//   times in a row that this has failed. When they are all lit, it gives the plan up, and that arm is a broken one until a
//   light has shown there again.
//
// And when there is a great one and a dock, the dials show the Ignition Filter at work (ignite.mjs):
//   the spokes between its dials are its seams, how sure two that sit side by side are that together they see more. Past the mark on it a seam is sewn.
//   The bar at a thing that one of them looks at is what it weighs, and the mark on it is how much it takes until all of them hear of it.
//   Pale is what being called adds to it. And the seven little columns under its name are what it has in mind, and how that fades
//
// Nothing in here is ever read by the tank. (A field that fades, as in TTDB-RFC-0010, is only for looking at.)
import { PAINT, light, seed } from "./art.js";
import { BEAT, CONE, CRUMB, DAY, TURN, WAYS, beatOf, current, dayOf, inTurn, turnTo } from "./sim.mjs"; import { YEAR, census, seasonOf } from "./family.mjs"; import { SURE, UNSURE } from "./learn.mjs"; import { EGGS, as, holds } from "./together.mjs"; import { belief, beside, on, range, seams, weighs } from "./dock.mjs"; import { FADES, ROOM, left } from "./ignite.mjs";
const TAU = Math.PI * 2, UP = -Math.PI / 2, { sin, cos, abs, min, max, hypot, floor, round } = Math, clamp = (v, a, b) => max(a, min(b, v)), mix = (a, b, k) => a + (b - a) * k;
const PANEL = "#10141f", FACE = "#1a2132", EDGE = "#2b3550", INKED = "#f4ecd8", SOFT = "#a3acbf", GOLD = "#e8b93c", TRACK = "#453a1c", LOW = "#ff7a4d", ARM = "#5fa3ee", ARMTRACK = "#22314c", PLANNED = "#b9d9ff", HAND = "#c9b6ff";
// climbers, drifters and divers: on the dark panel, and on paper. Each three were checked for those who see colours differently
export const KIND = { up:"#cc9012", along:"#14b39c", down:"#dd4a45" }, INPRINT = { up:"#c08200", along:"#009a84", down:"#c8383f" }, KINDS = { up:"climbers", along:"drifters", down:"divers" };
const SANS = `system-ui,-apple-system,"Segoe UI",sans-serif`, rgb = PAINT.map(p => p.glow.split(",").map(Number));

export function makeGauges(c){
  const g = { finds:[], cols:0, rows:0, size:28, lamps:null, moved:new Map() };
  g.hear = (e, s) => {
    if (e.type === "eat") g.finds.push({ x:e.x, y:e.y, t:s.t });
    if (e.type === "fold") g.moved.set(e.id, { was:e.was, t:s.t });
  };
  g.clear = () => { g.finds = []; g.moved.clear(); g.lamps = null; };
  const text = (t, x, y, k, col = INKED, align = "left", weight = 600) => { c.font = `${weight} ${k}px ${SANS}`; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillStyle = col; c.fillText(t, x, y); return c.measureText(t).width; };
  const back = s => { c.fillStyle = PANEL; c.fillRect(0, 0, s.W, s.H); };

  /* ---- the grid ---- */
  g.grid = (s, dt, body, px) => {         // the lamps are as good as square, and fill the water exactly
    back(s); const y0 = s.top + 2, cols = round(s.W / clamp(28 * px, 24, 34)), Z = s.W / cols, rows = round((s.bed - y0) / Z), T = (s.bed - y0) / rows, n = cols * rows; if (!g.lamps || g.cols !== cols || g.rows !== rows){ g.lamps = new Float32Array(n * 4); g.cols = cols; g.rows = rows; }
    const L = g.lamps, fade = Math.exp(-dt * 3.4); for (let i = 0; i < L.length; i++) L[i] *= fade;
    const at = (col, row) => col < 0 || row < 0 || col >= cols || row >= rows ? -1 : (row * cols + col) * 4, lamp = (i, [r, gr, b], a) => { if (i < 0) return; L[i] = max(L[i], r * a); L[i + 1] = max(L[i + 1], gr * a); L[i + 2] = max(L[i + 2], b * a); };
    // where it looks, as far as it sees, and as brightly as it is sure
    for (const e of s.eyes){
      const b = body(e); if (b.beam < .05 || e.look === "you") continue; const far = range(s, e), way = WAYS.includes(e.look) ? e.look : null, hope = way ? e.hope[way] / 255 : .3, sure = .14 + .72 * hope ** 1.5, hot = HOT.includes(as(s, e)), col = hot ? [255, 226, 130] : rgb[e.cap];
      for (let row = max(0, floor((e.y - far - y0) / T)); row <= min(rows - 1, (e.y + far - y0) / T); row++) for (let k = max(0, floor((e.x - far) / Z)); k <= min(cols - 1, (e.x + far) / Z); k++){
        const dx = (k + .5) * Z - e.x, dy = y0 + (row + .5) * T - e.y, d = hypot(dx, dy); if (d > far || d < e.r * .9) continue; if (abs(turnTo(e.g, Math.atan2(dy, dx))) < CONE + .32 * e.r / d) lamp(at(k, row), col, sure * (1 - .55 * d / far) * min(1, b.beam * 1.6)); }
    }
    // how full it is: a square of sixteen lamps round it, which goes out from the end
    const o = s.one && s.one.mode !== "ring" ? s.one : null; for (const e of s.eyes){ if (e.mode === "egg" || e.mode === "rise" || o && e.mode === "one") continue; const cx = floor(e.x / Z), cy = floor((e.y - y0) / T), low = e.energy < .3, full = round(16 * e.energy), blink = low ? .6 + .4 * sin(beatOf(s) * TAU) : 1; let k = 0;
      for (const [x, y] of SQUARE){ const i = at(cx + x, cy + y); if (i >= 0){ const on = k < full; lamp(i, low ? [255, 122, 77] : rgb[e.cap], on ? .95 * blink : .16); L[i + 3] = 1; } k++; } }
    if (o && o.mode !== "rise"){          // and one great square, for the one that they are
      const n = Math.ceil(o.R * 1.3 / Z), cx = round(o.x / Z - .5), cy = round((o.y - o.R * .1 - y0) / T - .5), all = 8 * n, full = round(all * o.energy), low = o.energy < .3, blink = low ? .6 + .4 * sin(beatOf(s) * TAU) : 1; for (let k = 0; k < all; k++){ const q = (k + n) % all, side = floor(q / (2 * n)), w = q % (2 * n) - n, [x, y] = [[w, -n], [n, w], [-w, n], [-n, -w]][side], i = at(cx + x, cy + y); if (i >= 0){ lamp(i, low ? [255, 122, 77] : rgb[s.eyes.find(e => e.id === o.ids[floor(k / all * o.ids.length)]).cap], k < full ? .95 * blink : .16); L[i + 3] = 1; } }
    }
    const life = TURN * BEAT, gold = new Map(); g.finds = g.finds.filter(f => s.t - f.t < life && s.t >= f.t); for (const f of g.finds){ const i = at(clamp(floor(f.x / Z), 0, cols - 1), clamp(floor((f.y - y0) / T), 0, rows - 1)); if (i >= 0) gold.set(i, min(1, (gold.get(i) || 0) + .8 * (1 - (s.t - f.t) / life))); }
    for (let row = 0; row < rows; row++) for (let k = 0; k < cols; k++){
      const i = (row * cols + k) * 4, y = y0 + row * T; let r = 24 + L[i], gr = 31 + L[i + 1], b = 47 + L[i + 2]; const q = gold.get(i); if (q){ r = mix(r, 255, q * .86); gr = mix(gr, 196, q * .86); b = mix(b, 70, q * .86); }
      c.fillStyle = `rgb(${min(255, r) | 0},${min(255, gr) | 0},${min(255, b) | 0})`; c.beginPath(); c.roundRect(k * Z + 1.5, y + 1.5, Z - 3, T - 3, 4); c.fill();
    }
  };

  /* ---- the dials ---- */
  g.field = (s, px) => {                  // the water: only where it goes
    back(s); const gap = 76; c.lineCap = "round"; c.lineWidth = 1.6 * px; for (let y = s.top + 40; y < s.bed - 10; y += gap) for (let x = gap / 2; x < s.W; x += gap){ const [u, v] = current(s, x, y), q = hypot(u, v), len = clamp(q * .42, 0, 24); c.strokeStyle = c.fillStyle = "#33405c"; if (len < 2){ c.beginPath(); c.arc(x, y, 1.6, 0, TAU); c.fill(); continue; }
      const a = Math.atan2(v, u), X = x + cos(a) * len / 2, Y = y + sin(a) * len / 2; c.beginPath(); c.moveTo(x - cos(a) * len / 2, y - sin(a) * len / 2); c.lineTo(X, Y); c.moveTo(X - cos(a - .6) * 6, Y - sin(a - .6) * 6); c.lineTo(X, Y); c.lineTo(X - cos(a + .6) * 6, Y - sin(a + .6) * 6); c.stroke(); }
  };
  // a line between two who hold hands, and a dotted one between two who have begun to trust each other
  g.hands = (s, px) => { if (!s.share) return; const line = (a, b, w, col, dash = []) => { if (!a || !b) return; c.save(); c.setLineDash(dash); c.lineCap = "round"; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineWidth = w * px; c.strokeStyle = col; c.stroke(); c.restore(); }, at = id => s.eyes.find(e => e.id === id), o = s.one;
    for (const a of s.eyes) for (const b of s.eyes) if (a.id < b.id && !(a.mode === "one" && b.mode === "one")){ const t = min(a.trust[b.id] ?? UNSURE, b.trust[a.id] ?? UNSURE); if (t > UNSURE) line(a, b, 1 + 2.4 * (t - UNSURE) / 127, "#8f7bd6", [2, 6]); }
    for (const h of s.hands) for (let i = 1; i < h.length; i++) line(at(h[i - 1]), at(h[i]), 5, HAND); if (o && o.mode !== "cocoon"){ o.ids.forEach((id, i) => line(at(id), o.mode === "ring" ? at(o.ids[(i + 1) % o.ids.length]) : { x:o.x, y:o.y }, 5, HAND)); for (const id of o.guests){ const e = at(id); line(e, o, 5, HAND); } } };
  // the great one: one ring round all of their dials, for there is only one fullness left, and its eggs on top
  g.whole = (s, px) => {
    const o = s.one; if (!o || o.mode === "ring") return; const R = o.R * 1.3, w = 6 * px, low = o.energy < .3; c.save(); c.translate(o.x, o.y); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fillStyle = "rgba(26,33,50,.75)"; c.fill(); c.lineWidth = w; c.strokeStyle = low ? "#4d241b" : TRACK; c.stroke(); c.lineCap = "butt"; c.beginPath(); c.arc(0, 0, R, UP, UP + TAU * clamp(o.energy, .01, .999)); c.strokeStyle = low ? LOW : GOLD; c.globalAlpha = low && o.mode !== "sleep" ? .65 + .35 * sin(beatOf(s) * TAU) : 1; c.stroke(); c.globalAlpha = 1;
    for (let i = 0; i < EGGS; i++){ const a = UP + (i - 2) * .17, q = s.eggs[i], x = cos(a) * (R + w + 6 * px), y = sin(a) * (R + w + 6 * px); if (q && q.to !== undefined) continue; c.beginPath(); c.ellipse(x, y, 4.6 * px, 6 * px, a - UP, 0, TAU); c.fillStyle = q ? PAINT[q.cap].light : PANEL; c.fill(); c.lineWidth = 1.4 * px; c.strokeStyle = q ? INKED : SOFT; c.stroke(); }
    if (o.mode === "cocoon") text("cocoon", 0, 5 * px, 16 * px, SOFT, "center"); c.restore(); const k = 14 * px, mind = on(s) && o.mode !== "cocoon" ? 15 * px : 0, y = min(o.y + R + w + k, s.bed - 6 - mind); c.save(); c.lineJoin = "round"; c.font = `650 ${k}px ${SANS}`; const x = clamp(o.x, c.measureText(o.name).width / 2 + 8, s.W - c.measureText(o.name).width / 2 - 8); c.textAlign = "center"; c.lineWidth = 4; c.strokeStyle = PANEL; c.strokeText(o.name, x, y); c.fillStyle = INKED; c.fillText(o.name, x, y); c.restore();
    if (mind){ const n = beatOf(s), all = [...(o.aware || [])].map(q => left(q, n)).filter(q => q >= FADES).sort((a, b) => b - a), wide = 9 * px, high = 11 * px, x0 = x - wide * ROOM / 2; for (let i = 0; i < ROOM; i++){ const q = all[i], X = x0 + i * wide; c.fillStyle = EDGE; c.fillRect(X + 1.2 * px, y + 4 * px, wide - 2.4 * px, high); if (q){ c.fillStyle = GOLD; c.fillRect(X + 1.2 * px, y + 4 * px + high * (1 - q / 255), wide - 2.4 * px, high * q / 255); } } }
  };
  // the seams, as spokes between the dials: from nothing at the heart to 255 outside
  g.seams = (s, px) => { const o = s.one; if (!on(s) || !o || !o.day || o.mode === "cocoon") return; const at = id => s.eyes.find(e => e.id === id); for (const [i, j] of seams(o)){ const a = at(i), b = at(j); if (!a || !b) continue; const k = a.r / (a.r + b.r), x = mix(a.x, b.x, k), y = mix(a.y, b.y, k), h = belief(s, i, j), L = max(34 * px, (a.r + b.r) * .62), w = 5 * px; let t = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2; if (cos(t) * (x - o.x) + sin(t) * (y - o.y) < 0) t += Math.PI; c.save(); c.translate(x, y); c.rotate(t); c.lineCap = "round"; const X = q => -L * .42 + L * q / 255;
    for (const [from, to, wide, col] of [[0, 255, w + 4 * px, PANEL], [0, 255, w, ARMTRACK], [0, h, w, h >= SURE ? GOLD : ARM]]){ c.beginPath(); c.moveTo(X(from), 0); c.lineTo(X(to), 0); c.lineWidth = wide; c.strokeStyle = col; c.stroke(); } c.beginPath(); c.moveTo(X(SURE), -w); c.lineTo(X(SURE), w); c.lineWidth = 1.4 * px; c.strokeStyle = INKED; c.stroke(); c.restore(); } };
  // what one or two of them look at, and what it weighs
  g.looks = (s, px) => { const o = s.one; if (!on(s) || !o || !o.spots) return; for (const q of o.spots){ const w = weighs(s, q); if (!w) continue; const lit = w.felt >= w.theta, col = lit ? GOLD : ARM; for (const id of [q.a, q.b]){ const e = id === null ? null : s.eyes.find(e => e.id === id); if (!e) continue; const a = Math.atan2(w.y - e.y, w.x - e.x); c.save(); c.setLineDash([5 * px, 4 * px]); c.beginPath(); c.moveTo(e.x + cos(a) * (e.r + 5), e.y + sin(a) * (e.r + 5)); c.lineTo(w.x - cos(a) * 12, w.y - sin(a) * 12); c.lineWidth = 1.8 * px; c.strokeStyle = lit ? GOLD : PLANNED; c.stroke(); c.restore(); }
    const L = 62 * px, h = 6 * px, x = clamp(w.x - L / 2, s.wall + 4, s.W - s.wall - L - 30 * px), y = w.y + 17 * px > s.bed - 12 ? w.y - 24 * px : w.y + 17 * px, bar = (v, fill, a = 1) => { c.globalAlpha = a; c.fillStyle = fill; c.fillRect(x, y, L * min(1, v / 255), h); c.globalAlpha = 1; }; c.fillStyle = PANEL; c.fillRect(x - 2 * px, y - 2 * px, L + 4 * px, h + 4 * px); bar(255, ARMTRACK); bar(w.felt, col, .45); bar(w.eps, col); c.fillStyle = INKED; c.fillRect(x + L * w.theta / 255 - .7 * px, y - 3 * px, 1.6 * px, h + 6 * px); c.save(); c.lineJoin = "round"; c.font = `650 ${11 * px}px ${SANS}`; c.textAlign = "left"; c.lineWidth = 3 * px; c.strokeStyle = PANEL; c.strokeText(String(w.felt), x + L + 5 * px, y + h); c.fillStyle = lit ? GOLD : INKED; c.fillText(String(w.felt), x + L + 5 * px, y + h); c.restore(); } };
  g.beam = (s, e, b) => { if (b.beam < .05 || e.look === "you") return; const far = range(s, e), a = e.g, hot = HOT.includes(as(s, e)); c.beginPath(); c.moveTo(e.x + cos(a) * e.r, e.y + sin(a) * e.r); c.arc(e.x, e.y, far, a - CONE, a + CONE); c.closePath(); c.fillStyle = hot ? "rgba(232,185,60,.2)" : `rgba(${PAINT[e.cap].glow},.09)`; c.fill(); };
  g.dial = (s, e, b, px) => {
    const m = as(s, e); if (m === "cocoon" && e.mode === "one") return; const R = dialOf(e), x = e.x, y = e.y, low = e.energy < .3, asleep = m === "sleep", still = m === "egg" || m === "cocoon", w = max(3.4, R * .13); c.save(); c.translate(x, y); c.lineCap = "butt";
    c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fillStyle = FACE; c.fill(); c.lineWidth = 2; c.strokeStyle = PANEL; c.stroke();
    // how full it is, and how far it is with what it has to spare
    c.beginPath(); c.arc(0, 0, R - w / 2, 0, TAU); c.lineWidth = w; c.strokeStyle = low ? "#4d241b" : TRACK; c.stroke(); if (!still){ c.beginPath(); c.arc(0, 0, R - w / 2, UP, UP + TAU * clamp(e.energy, .01, .999)); c.strokeStyle = low ? LOW : GOLD; c.globalAlpha = low && !asleep ? .65 + .35 * sin(beatOf(s) * TAU) : 1; c.stroke(); c.globalAlpha = 1; }
    if (e.bud > .05) for (let i = 0; i < Math.ceil(min(3, e.bud)); i++){ const a = -2.2 + i * .3, k = clamp(e.bud - i, 0, 1), q = R + 6; c.beginPath(); c.arc(cos(a) * q, sin(a) * q, 4.2, 0, TAU); c.fillStyle = PANEL; c.fill(); c.lineWidth = 1.4; c.strokeStyle = INKED; c.stroke(); c.beginPath(); c.arc(cos(a) * q, sin(a) * q, 4.2 * k ** .5, 0, TAU); c.fillStyle = INKED; c.fill(); }
    if (still){ text(e.mode === "egg" ? "egg" : "cocoon", 0, 4, min(12, R * .42), SOFT, "center"); c.restore(); return; }
    // the three hopes. Asleep, they go from what they were to what they are
    const moved = g.moved.get(e.id), u = moved ? clamp((s.t - moved.t) / 3, 0, 1) : 1, k = u * u * (3 - 2 * u), inner = R * .1, outer = R - w - 2.5, len = h => inner + (outer - inner) * h / 255, side = cos(e.g) < 0 ? -1 : 1, wide = max(3.6, R * .17);
    c.save(); c.setLineDash([3, 3]); c.beginPath(); c.arc(0, 0, len(144), 0, TAU); c.lineWidth = 1.2; c.strokeStyle = SOFT; c.globalAlpha = .75; c.stroke(); c.restore();
    for (const way of WAYS){ const h = moved ? mix(moved.was[way], e.hope[way], k) : e.hope[way], a = way === "up" ? UP : way === "down" ? -UP : 0, sx = way === "along" ? side : 1, on = e.plan === way, X = q => way === "along" ? sx * q : 0, Y = q => way === "along" ? 0 : sin(a) * q; c.lineCap = "round"; c.lineWidth = wide;
      c.beginPath(); c.moveTo(X(inner), Y(inner)); c.lineTo(X(outer - wide / 2), Y(outer - wide / 2)); c.strokeStyle = ARMTRACK; c.stroke(); c.beginPath(); c.moveTo(X(inner), Y(inner)); c.lineTo(X(max(inner, len(h) - wide / 2)), Y(max(inner, len(h) - wide / 2))); c.strokeStyle = on ? PLANNED : ARM; if (e.doubt?.[way]){ c.lineCap = "butt"; c.setLineDash([2.6, 2.2]); } c.stroke(); c.setLineDash([]);      // a hope in doubt is a broken one
      // how often in a row its plan has failed, out of how often it lets it
      if (on && !asleep){ const n = e.nature.patient, dx = way === "along" ? 0 : -side, dy = way === "along" ? 1 : 0; for (let i = 0; i < n; i++){ const q = mix(R * .3, outer - 3, n > 1 ? i / (n - 1) : 0); c.beginPath(); c.arc(X(q) + dx * (wide * .5 + 4), Y(q) + dy * (wide * .5 + 4), i < e.vain ? 1.9 : 1.1, 0, TAU); c.fillStyle = i < e.vain ? LOW : SOFT; c.fill(); } } }
    c.beginPath(); c.arc(0, 0, max(4, R * .16), 0, TAU); c.fillStyle = PAINT[e.cap].light; c.fill(); c.lineWidth = 1.5; c.strokeStyle = PANEL; c.stroke();        // whose it is
    // which way it looks now
    { const q = R + 1; c.save(); c.rotate(e.g); c.beginPath(); c.moveTo(q + 7, 0); c.lineTo(q - 1, -5); c.lineTo(q - 1, 5); c.closePath(); c.fillStyle = HOT.includes(m) ? GOLD : INKED; c.globalAlpha = asleep || e.mode === "out" ? .3 : 1; c.fill(); c.restore(); }
    if (e.mode === "out"){ c.beginPath(); c.arc(0, 0, R * .42, 0, TAU); c.fillStyle = "#dc3c3d"; c.fill(); text("!", 0, R * .2, R * .56, "#fff", "center", 800); }
    c.restore();
  };
  // its name, and its log of today: a light came, or it did not, or something else came between; small ones are what it saw another get
  g.tag = (s, e, px) => {
    if (e.mode === "one" && s.one.mode !== "ring") return; const m = as(s, e), R = dialOf(e), k = max(11.5 * px, 11), log = e.log.slice(-18), name = e.name + (e.learnt ? " ✓" : "") + (m === "sleep" ? " z" : ""), step = 5.6, w = max(log.length * step, name.length * k * .52), x = clamp(e.x, w / 2 + s.wall + 2, s.W - s.wall - w / 2 - 2), y = min(e.y + R + k + 3, s.bed - 8); c.save(); c.lineJoin = "round"; c.font = `600 ${k}px ${SANS}`; c.textAlign = "center"; c.lineWidth = 3.4; c.strokeStyle = PANEL; c.strokeText(name, x, y); c.fillStyle = e.old ? SOFT : INKED; c.fillText(name, x, y);
    log.forEach((q, i) => { const X = x + (i - (log.length - 1) / 2) * step, Y = y + 6.5; c.beginPath(); if (q.v < 0){ c.rect(X - 1.4, Y - .6, 2.8, 1.2); c.fillStyle = "#5b6680"; c.fill(); return; } c.arc(X, Y, q.of !== undefined ? 1.2 : 2.1, 0, TAU); if (q.v){ c.fillStyle = GOLD; c.fill(); } else { c.lineWidth = 1.1; c.strokeStyle = "#7f8aa3"; c.stroke(); } }); c.restore();
  };
  // the same in numbers, for whoever is pointed at or has just been tapped
  g.read = (s, e, px) => {
    const k = 12 * px, doubt = WAYS.filter(w => e.doubt?.[w]), rows = WAYS.map(w => { const [n, saw] = e.tally[w], today = e.log.filter(q => q.way === w && q.of === undefined && q.v >= 0); return [{ up:"up", along:"along", down:"down" }[w], String(e.hope[w]), `${saw + today.filter(q => q.v).length} of ${n + today.length}`, w === e.plan]; }), W = 158 * px, hold = s.share ? e.mode === "one" ? ["part of", s.one.name] : holds(s, e.id).length ? ["holds", holds(s, e.id).map(id => s.eyes.find(q => q.id === id).name).join(", ")] : null : null, more = [...(hold ? [[...hold, HAND]] : []), ...(e.mode === "one" && on(s) && s.one.day ? beside(s.one, e.id).map(id => { const h = belief(s, e.id, id); return ["with " + s.eyes.find(q => q.id === id).name, h + (h >= SURE ? ", sewn" : ""), h >= SURE ? GOLD : INKED]; }) : [])], H = (5 + rows.length + more.length) * k * 1.36 + 8 * px, R = dialOf(e), x = clamp(e.x + (e.x < s.W / 2 ? R + 16 : -R - 16 - W), 6, s.W - W - 6), y = clamp(e.y - H / 2, s.top + 4, s.bed - H - 4), at = i => y + k * 1.5 + i * k * 1.36;
    c.save(); c.beginPath(); c.roundRect(x, y, W, H, 7); c.fillStyle = "rgba(9,12,20,.94)"; c.fill(); c.lineWidth = 1.2; c.strokeStyle = EDGE; c.stroke(); const l = x + 9 * px, r = x + W - 9 * px, pair = (i, a, b) => { text(a, l, at(i), k, SOFT, "left", 500); text(b, r, at(i), k, INKED, "right", 650); };
    pair(0, "how full", Math.round(100 * e.energy) + " %"); text("looks", l, at(1), k, SOFT, "left", 500); text("hope", x + W * .56, at(1), k, SOFT, "right", 500); text("came true", r, at(1), k, SOFT, "right", 500);
    rows.forEach(([a, h, n, on], i) => { text((on ? "▸ " : "") + a, l, at(2 + i), k, on ? PLANNED : INKED, "left", 600); text(h, x + W * .56, at(2 + i), k, INKED, "right", 650); text(n, r, at(2 + i), k, INKED, "right", 500); });
    pair(5, e.plan ? "failed in a row" : doubt.length ? "no plan" : "no plan today", e.plan ? `${e.vain} of ${e.nature.patient}` : doubt.length ? `doubts ${doubt.join(", ")}` : ""); if (s.fam && e.adult) pair(6, "buds", e.bud.toFixed(1)); else pair(6, "meals", String(e.meals)); pair(7, e.kids.length || e.adult ? "children" : "pages", String(e.kids.length || e.adult ? e.kids.length : e.pages.length)); more.forEach(([a, b, col], i) => { const wide = text(a, l, at(8 + i), k, SOFT, "left", 500); c.font = `650 ${k}px ${SANS}`; const w = c.measureText(b).width, room = W - 24 * px - wide; text(b, r, at(8 + i), k * min(1, room / w), col, "right", 650); }); c.restore();
  };
  g.lights = (s, t) => { for (const q of s.crumbs){ if (q.hang) continue; if (q.shut) seed(c, q.x, q.y, CRUMB * .9, t, 1); else light(c, q.x, q.y, CRUMB, t + q.id, 1); } };

  /* ---- under it: the whole tank in a few numbers ---- */
  g.strip = (s, px, what) => {
    c.fillStyle = "#0b0e17"; c.fillRect(0, s.bed + 2, s.W, s.H - s.bed); c.fillStyle = EDGE; c.fillRect(0, s.bed + 1, s.W, 1.5 * px); const q = census(s), k = 11.5 * px, v = 16 * px, y1 = s.bed + 6 + k * 1.15, y2 = min(s.H - 5 * px, y1 + v * 1.12), narrow = s.W / px < 560; let x = (narrow ? 146 : 168) * px;
    const tile = (label, draw) => { c.font = `500 ${k}px ${SANS}`; if (x + c.measureText(label).width > s.W - 6 * px) return; const w = text(label, x, y1, k, SOFT, "left", 500), z = draw(x); x += max(w, z) + (narrow ? 14 : 30) * px; };
    tile(`living: ${s.eyes.filter(e => e.mode !== "rise").length}`, x0 => { let X = x0; for (const w of WAYS){ c.beginPath(); c.roundRect(X, y2 - v * .68, v * .62, v * .62, 3 * px); c.fillStyle = KIND[w]; c.fill(); X += v * .62 + 5 * px; X += text(q[w] + (narrow ? "" : " " + (q[w] === 1 ? KINDS[w].slice(0, -1) : KINDS[w])), X, y2, narrow ? v : v * .84) + 10 * px; } return X - x0 - 10 * px; });
    let n = 0, saw = 0; for (const e of s.eyes) for (const l of e.log) if (l.v >= 0 && l.of === undefined){ n++; saw += l.v; } tile("looks that paid, today", x0 => text(n ? Math.round(100 * saw / n) + " %" : "none yet", x0, y2, v) + (n && !narrow ? text(`of ${n}`, x0 + c.measureText("00 %").width + 9 * px, y2, k, SOFT, "left", 500) + 9 * px : 0));
    if (!narrow){ tile("day", x0 => text(String(dayOf(s)), x0, y2, v)); if (s.fam && s.season === seasonOf(s) && dayOf(s) > s.fam.day){ let d = (dayOf(s) - s.fam.day - 1) % YEAR.reduce((a, [, n]) => a + n, 0); const long = YEAR.find(([, days]) => d < days || (d -= days, false))[1]; tile("season", x0 => text(`${s.season}, ${d + 1} of ${long}`, x0, y2, v)); } }
    // what is what
    const key = what === "grid" ? [["ring", "how full"], ["beam", "how sure of a light"], ["gold", "lights found today"]] : [["fill", "how full"], ["arm", "hopes"], ...(on(s) && s.one && s.one.day ? [["seam", "seams"], ["weight", "weight"], ["mind", "in mind"]] : []), ...(s.eyes.some(e => WAYS.some(w => e.doubt?.[w])) ? [["broken", "in doubt"]] : []), ["dot", "today's looks"], ...(s.hands.length || s.one ? [["hand", "hands"]] : [])]; let X = 12 * px; const Y = 19 * px; for (const [kind, words] of key){ const z = 9 * px; c.font = `500 ${11 * px}px ${SANS}`; if (X + z + 4 * px + c.measureText(words).width > s.W - 112) continue; c.save(); c.translate(X + z / 2, Y - z * .42);
      if (kind === "ring" || kind === "fill"){ c.lineWidth = 2.6 * px; c.strokeStyle = kind === "fill" ? GOLD : `rgb(${PAINT[1].glow})`; if (kind === "ring") c.strokeRect(-z / 2 + 1, -z / 2 + 1, z - 2, z - 2); else { c.beginPath(); c.arc(0, 0, z / 2 - 1, 0, TAU); c.stroke(); } } else if (kind === "beam"){ c.beginPath(); c.moveTo(-z / 2, 0); c.lineTo(z / 2, -z / 2); c.lineTo(z / 2, z / 2); c.closePath(); c.fillStyle = `rgb(${PAINT[1].glow})`; c.fill(); } else if (kind === "arm"){ c.fillStyle = ARM; c.beginPath(); c.roundRect(-z * .2, -z / 2, z * .4, z, z * .2); c.fill(); } else if (kind === "broken"){ c.fillStyle = ARM; for (const y of [-.5, -.13, .24]) c.fillRect(-z * .2, z * y, z * .4, z * .24); } else if (kind === "seam"){ c.fillStyle = ARMTRACK; c.fillRect(-z / 2, -z * .22, z * 1.1, z * .44); c.fillStyle = GOLD; c.fillRect(-z / 2, -z * .22, z * .7, z * .44); c.fillStyle = INKED; c.fillRect(z * .02, -z * .5, 1.3 * px, z); } else if (kind === "weight"){ c.fillStyle = ARM; c.fillRect(-z / 2, -z * .3, z * .45, z * .6); c.fillStyle = INKED; c.fillRect(z * .1, -z * .55, 1.3 * px, z * 1.1); } else if (kind === "mind"){ c.fillStyle = GOLD; for (const [i, h] of [.95, .6, .35].entries()) c.fillRect(-z / 2 + i * z * .36, z * (.5 - h), z * .27, z * h); } else if (kind === "hand"){ c.beginPath(); c.moveTo(-z * .5, 0); c.lineTo(z * .5, 0); c.lineCap = "round"; c.lineWidth = 4 * px; c.strokeStyle = HAND; c.stroke(); } else { c.fillStyle = GOLD; if (kind === "dot"){ c.beginPath(); c.arc(0, 0, z * .3, 0, TAU); c.fill(); } else c.fillRect(-z / 2, -z / 2, z, z); }
      c.restore(); X += z + 4 * px; c.lineJoin = "round"; c.lineWidth = 4 * px; c.strokeStyle = PANEL; c.font = `500 ${11 * px}px ${SANS}`; c.textAlign = "left"; c.strokeText(words, X, Y); X += text(words, X, Y, 11 * px, SOFT, "left", 500) + 13 * px; }
  };
  return g;
}
const HOT = ["wind", "jet"], dialOf = e => e.mode === "one" ? max(e.r, 20) : max(e.r, 25);
const SQUARE = [[0, -2], [1, -2], [2, -2], [2, -1], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [-1, 2], [-2, 2], [-2, 1], [-2, 0], [-2, -1], [-2, -2], [-1, -2]];
