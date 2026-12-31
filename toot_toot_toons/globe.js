// A song on a personal grimoire: its globe, drawn as the grimoire's own page draws it (draw() and its helpers in
// personal_grimoire/index.html, with that page's colours, type and rules), looked at from very near, and one
// eyeball, Dot, bouncing on the words: the one from the opening, without its arms and legs. The globe turns to
// bring each phrase of about four syllables into the middle, where it is as large as under a magnifying glass.
// Every relation in the store is drawn, in a colour for its kind. Nothing else is in the picture.
//
// Everything follows from the time in the song, so it can be drawn at any moment. A record that is being
// sung is a selected one, the rest of its verse is lit, and any other is as the page would show it.
import { ROWS, PHRASES, BARS, LENGTH, when, feelAt } from "../personal_grimoire/tools/hymn_times.mjs";

const W = 640, H = 360, C = { bg:"#0f1d13", panel:"#1a3020", ink:"#bdf8cb", dim:"#80bd8d", line:"#2f5238", accent:"#3dff7a", thing:"#ff9d3d", vector:"#3dff7a", grammar:"#d6a6ff", warn:"#ffb341", sphere:"#21402a", sphere2:"#112216", grat:"#36633f" };
const MONO = `ui-monospace,"Cascadia Mono","Cascadia Code","SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace`;
const RAD = Math.PI / 180, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, u) => a + (b - a) * u, ease = u => { u = clamp(u, 0, 1); return u * u * u * (u * (u * 6 - 15) + 10); };
export const SIZE = 20, BIG = 62, WIDE = .6, EYE = 36;          // the words, the same under the glass, how wide a letter is in them, and Dot's radius

/* ---------- the store: what the globe needs of it ------------------------------------------- */
export function recordsOf(text){
  const out = new Map();
  for (const body of text.replace(/\r\n?/g, "\n").split(/\n---\n/)){
    const m = /^\s*@(LAT(-?[\d.]+)LON(-?[\d.]+)) \|([^\n]*)/.exec(body); if (!m || Math.abs(+m[2]) >= 90) continue;
    const n = k => +(new RegExp("^" + k + ":(\\d+)", "m").exec(body) || [, 0])[1], term = /```ttdb-term\n([\s\S]*?)```/.exec(body), lat = +m[2], lon = +m[3];
    out.set(m[1], { id:m[1], lat, lon, title:(/^\*\*(.+?)\*\*/m.exec(body) || /^#+ (.+)$/m.exec(body) || [, m[1]])[1], eps:n("sal") * (255 - n("conf")) / 255,
      color:!term || (lat === 0 && lon === 0) ? C.grammar : /^class: *vector/m.test(term[1]) ? C.vector : C.thing, edges:[...m[4].matchAll(/([\w-]+)@(LAT-?[\d.]+LON-?[\d.]+)/g)].map(e => ({ type:e[1], to:e[2] })) });
  }
  return out;
}
const key = r => `LAT${r.place[0]}LON${r.place[1]}`;

/* ---------- the camera ---------------------------------------------------------------------- *
 * It goes from phrase to phrase, each in the middle as it is sung, and nearer as a verse goes on. Between
 * verses it draws back until the globe is whole, turns it, and comes down again. `cy` is where the globe's
 * own middle is in the picture.                                                                          */
const WHOLE = 150, NEAR = 760, FLOOR = 262;           // FLOOR: how low the record being sung stands
const midOf = p => ((p.from + p.to) / 2 - p.row.title.length / 2) * SIZE * WIDE;
const aimAt = p => { const r = p.row; if (r.kind === "title") return { lat:38, lon:r.place[1], R:WHOLE, cy:238 }; const R = NEAR + 14 * r.nth, up = Math.asin((FLOOR - H / 2) / R) / RAD; return { lat:r.place[0] + up, lon:r.place[1] + Math.asin(midOf(p) / R / Math.cos(r.place[0] * RAD)) / RAD, R, cy:H / 2 }; };
const glide = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, at = t => { let i = PHRASES.length - 1; while (i > 0 && t < PHRASES[i].leaves) i--; return i; };
const going = (p, t, calm) => !p.leaves && !p.there ? 1 : calm ? (t < p.there ? 0 : 1) : (p.travel ? ease : glide)((t - p.leaves) / (p.there - p.leaves));
export function camera(t, calm = false){
  const i = at(t), p = PHRASES[i], to = aimAt(p), spin = calm ? 0 : 26 * (1 - 2 * ease(t / 5.4)), title = q => q === PHRASES[0] || q === PHRASES[1];
  if (title(p)) return { ...to, lon:to.lon - spin };
  const u = going(p, t, calm); if (u >= 1) return to;
  const from = title(PHRASES[i - 1]) ? { ...aimAt(PHRASES[i - 1]), lon:aimAt(PHRASES[i - 1]).lon - spin } : aimAt(PHRASES[i - 1]), both = from.R > 300 && to.R > 300, back = p.travel && both ? Math.sin(Math.PI * u) ** 1.2 : 0;
  // drawing back is by proportion, as a zoom is
  return { lat:mix(from.lat, to.lat, u), lon:mix(from.lon, to.lon, u), cy:mix(from.cy, to.cy, u), R:Math.exp(mix(mix(Math.log(from.R), Math.log(to.R), u), Math.log(WHOLE), back)) };
}
const project = (v, lat, lon) => { const la = lat * RAD, lo = (lon - v.lon) * RAD, a = v.lat * RAD; return { x:Math.cos(la) * Math.sin(lo), y:Math.cos(a) * Math.sin(la) - Math.sin(a) * Math.cos(la) * Math.cos(lo), z:Math.sin(a) * Math.sin(la) + Math.cos(a) * Math.cos(la) * Math.cos(lo) }; };
const node = (v, place) => { const p = project(v, ...place); return { X:W / 2 + p.x * v.R, Y:v.cy - p.y * v.R, z:p.z }; };
// a record swells as it turns to face the reader, and as it comes near
const swell = (z, R) => .55 * Math.pow(2.9, z) * Math.max(1, Math.pow(R / 430, .4));

/* ---------- the glass ------------------------------------------------------------------------------ *
 * How far each phrase is under it, 0 to 1. The letters of a row are set one after another at the size that
 * gives them, and the row is held where the globe has the part of it that is being read.                */
const under = (p, t, calm) => { const i = PHRASES.indexOf(p), j = at(t); if (i === j) return p.travel && !calm ? ease((t - mix(p.leaves, p.there, .55)) / (p.there - p.leaves) / .45) : going(p, t, calm); if (i === j - 1) return PHRASES[j].travel && !calm ? 1 - ease((t - PHRASES[j].leaves) / (PHRASES[j].there - PHRASES[j].leaves) / .4) : 1 - going(PHRASES[j], t, calm); return 0; };
const OF = new Map(ROWS.map(r => [r, PHRASES.filter(p => p.row === r)]));
const large = p => Math.min(p.row.kind === "title" ? 46 : BIG, (p.row.kind === "title" ? 550 : 590) / ((p.to - p.from) * WIDE));
export function setRow(row, t, v, calm = false){
  const n = node(v, row.place), ps = OF.get(row), w = ps.map(p => under(p, t, calm)), size = ps.map((p, i) => mix(SIZE, large(p), w[i])), all = w.reduce((a, b) => a + b, 0), parts = []; let x = 0, seen = 0, globe = 0;
  ps.forEach((p, i) => { const end = i + 1 < ps.length ? ps[i + 1].from : row.title.length, c = size[i] * WIDE; parts.push({ from:p.from, to:end, x, c, size:size[i] }); if (all){ seen += w[i] * (x + (p.to - p.from) / 2 * c) / all; globe += w[i] * midOf(p) / all; } x += (end - p.from) * c; });
  const left = n.X + (all ? globe - seen : -x / 2), top = Math.max(...size), y = n.Y - 6 * swell(n.z, v.R) - 6 - (top - SIZE) * .2;
  for (const p of parts) p.x += left;
  return { n, y, parts, top, left, right:left + x, big:Math.min(1, all) };
}
const letter = (set, k) => { const p = set.parts.findLast(p => k >= p.from) || set.parts[0]; return { x:p.x + (k - p.from) * p.c, size:p.size }; };

/* ---------- where Dot comes down ---------------------------------------------------------------- *
 * On every syllable, and on each beat while one is held. While the globe is turned to another verse it goes on
 * bouncing on the beat, across the picture, to where the next word will be.                             */
export const LANDS = [];
{ const beats = BARS.flatMap((b, i) => [0, 1, 2, 3].map(k => when(i, k))), mid = n => n.from + n.text.replace(/[^A-Za-z]+$/, "").length / 2 + (n.text.startsWith("“") ? .5 : 0);
  ROWS.forEach((r, i) => { const next = ROWS[i + 1];
    r.notes.forEach((n, j) => {
      LANDS.push({ t:n.t, row:r, k:mid(n) }); const then = r.notes[j + 1] || (next && next.notes[0]), until = then ? then.t : LENGTH - .4;
      const away = !r.notes[j + 1] && next && next.travel, held = beats.filter(t => t > n.t + .35 && t < until - .3);
      for (const t of held) LANDS.push(away && t > next.leaves ? { t, free:(t - next.leaves) / (next.notes[0].t - next.leaves), a:{ t:next.leaves, row:r, k:mid(n) }, b:{ t:next.notes[0].t, row:next, k:mid(next.notes[0]) } } : { t, row:r, k:mid(n) });
    }); });
}
// the place of a landing at a moment: on the letters of its row
const spot = (l, t, calm) => { if (l.free !== undefined){ const a = spot(l.a, l.a.t, calm), b = spot(l.b, l.b.t, calm), u = ease(l.free); return { x:mix(a.x, b.x, u), y:mix(a.y, b.y, u) }; } const set = setRow(l.row, t, camera(t, calm), calm), c = letter(set, l.k); return { x:c.x, y:set.y - c.size * .72 - EYE - 1 }; };
export function dotAt(t, calm = false){
  let i = LANDS.length - 1; while (i > 0 && t < LANDS[i].t) i--;
  const a = LANDS[i], b = LANDS[i + 1];
  if (t < a.t){ const p = spot(a, t, calm); return { x:p.x, y:p.y - 150 * (1 - (t / a.t) ** 2), look:[0, .8], squash:0 }; }
  const since = t - a.t, squash = since < .13 ? Math.cos(since / .13 * Math.PI / 2) : 0;
  if (!b){ const p = spot(a, t, calm); return { ...p, look:[0, .1], squash }; }
  const gap = b.t - a.t, u = since / gap, still = a.free !== undefined || b.free !== undefined, A = spot(a, still ? a.t : t, calm), B = spot(b, still ? b.t : t, calm), high = Math.min(still ? 54 : 34, 10 + 44 * gap);
  // it looks where it goes, and on its way down already at the word after
  const after = LANDS[i + 2], Z = after && u > .6 ? spot(after, still || after.free !== undefined ? after.t : t, calm) : B, dx = Z.x - mix(A.x, B.x, u), dy = Z.y - mix(A.y, B.y, u) + 38, d = Math.hypot(dx, dy) || 1, far = Math.min(1, d / 60);
  return { x:mix(A.x, B.x, u), y:mix(A.y, B.y, u) - 4 * high * u * (1 - u), look:[dx / d * far, dy / d * far * .9], squash:squash - .3 * Math.sin(Math.PI * u) * Math.min(1, gap) };
}

/* ---------- drawing ------------------------------------------------------------------------------- */
const vec = (la, lo) => [Math.cos(la * RAD) * Math.cos(lo * RAD), Math.cos(la * RAD) * Math.sin(lo * RAD), Math.sin(la * RAD)];
const arcs = new Map();
function arc(a, b){
  const k = a.id + b.id; if (arcs.has(k)) return arcs.get(k);
  const u = vec(a.lat, a.lon), v = vec(b.lat, b.lon), w = Math.acos(clamp(u[0] * v[0] + u[1] * v[1] + u[2] * v[2], -1, 1)), s = Math.sin(w), out = [];
  for (let i = 0; i <= 18; i++){ if (s < 1e-6){ out.push([a.lat, a.lon]); continue; } const p = u.map((x, j) => (x * Math.sin((1 - i / 18) * w) + v[j] * Math.sin(i / 18 * w)) / s); out.push([Math.asin(clamp(p[2], -1, 1)) / RAD, Math.atan2(p[1], p[0]) / RAD]); }
  arcs.set(k, out); return out;
}
// the eye of the opening (TOOT in tools/bumpers.mjs, and eye() in personal_grimoire/tools/stage.mjs), drawn at a radius of 100
const RED = ["#ff8a78", "#ff2a1f", "#e00f0f", "#5a0606"], INK = "#17142b";
/* What the feeling of the song does to it. The pupil opens wide in awe and in glory and closes to a point in wrath, or before a
   light. The ball itself hardly changes: drawn out and narrow at the top in awe, fuller in glory, low and square in wrath. It
   shivers with the wobble of the voice. `iris` and `size` are parts of what they usually are. */
export function eyeAt(t, calm = false){
  const f = feelAt(t), q = calm ? 0 : f.quiver;
  return { pupil:clamp(.45 + .27 * f.a + .24 * f.g - .24 * f.w + .025 * q, .2, .74), iris:1 + .1 * f.a + .08 * f.g - .1 * f.w, size:1 + .03 * f.a + .13 * f.g + .02 * f.w, tall:.065 * f.a + .015 * f.g - .06 * f.w + .02 * q, drop:.09 * f.a - .02 * f.g, square:.028 * f.w, shiver:.012 * q, veins:3 + 3.5 * f.w };
}
function eyeball(ctx, d, e){
  const round = []; let foot = 0; for (let i = 0; i < 60; i++){ const a = i * Math.PI / 30, r = 100 * (1 - e.tall * Math.cos(2 * a) - e.square * Math.cos(4 * a) + e.shiver * Math.cos(3 * a + .6)), y = r * Math.sin(a); round.push([r * Math.cos(a) * (1 + e.drop * Math.sin(a)), y]); foot = Math.max(foot, y); }
  const ball = () => { ctx.beginPath(); round.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); };
  const disc = (x, y, q, fill) => { ctx.beginPath(); ctx.arc(x, y, q, 0, 7); ctx.fillStyle = fill; ctx.fill(); }, oval = (x, y, a, b, fill) => { ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, 7); ctx.fillStyle = fill; ctx.fill(); }, stroke = (color, w) => { ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke(); };
  ctx.save(); ctx.translate(d.x, d.y + EYE); ctx.scale(EYE / 100 * e.size * (1 + .16 * d.squash), EYE / 100 * e.size * (1 - .18 * d.squash)); ctx.translate(0, -foot); ctx.lineCap = "round";
  ball(); ctx.fillStyle = "#fffdf4"; ctx.fill(); ctx.save(); ball(); ctx.clip();
  ctx.beginPath(); for (const [x, y, ...c] of [[-100, 20, -76, 24, -70, 14, -58, 22], [-94, 44, -78, 40, -72, 50, -62, 46], [100, 10, 80, 16, 74, 4, 60, 12], [92, 48, 78, 42, 72, 52, 64, 46]]){ ctx.moveTo(x, y); ctx.bezierCurveTo(...c); } stroke("#ffa4a2", e.veins);
  ctx.save(); ctx.translate(d.look[0] * 40, d.look[1] * 34); const q = 50 * e.iris, hole = e.pupil, iris = ctx.createRadialGradient(0, q * .24, 0, 0, q * .24, q * 1.2); iris.addColorStop(0, RED[0]); iris.addColorStop(.55, RED[1]); iris.addColorStop(1, RED[2]);
  disc(0, 0, q, iris); stroke(RED[3], 5); ctx.beginPath(); for (let i = 0; i < 22; i++){ const a = i * Math.PI / 11 + .1; ctx.moveTo(q * (hole + .03) * Math.cos(a), q * (hole + .03) * Math.sin(a)); ctx.lineTo(q * .88 * Math.cos(a), q * .88 * Math.sin(a)); } ctx.globalAlpha = .4; stroke(RED[3], 3);
  ctx.globalAlpha = .35; ctx.beginPath(); ctx.arc(0, 0, q * Math.max(.74, hole + .1), .55, Math.PI - .55); stroke("#fff", 6); ctx.globalAlpha = 1; disc(0, 0, q * hole, INK); oval(-q * .36, -q * .42, q * .28, q * .35, "#fff"); disc(q * .4, q * .38, q * .13, "#fff"); ctx.restore();
  ctx.globalAlpha = .22; ctx.beginPath(); ctx.arc(0, 0, 130, Math.PI, 0); ctx.ellipse(0, 0, 104, 78, 0, 0, Math.PI, true); ctx.fillStyle = "#4a3f8f"; ctx.fill(); ctx.globalAlpha = 1; ctx.restore();
  ball(); ctx.lineJoin = "round"; stroke(INK, 8); ctx.restore();
}
// a colour of the page's own for each kind of relation. Any other has the colour of the record it starts from
const KIND = { then:C.accent, part_of:C.grammar, rhymes_with:C.thing, echoes:C.warn };
/* The picture at `t` seconds into the song, on a canvas `w` by `h`. `calm`: the globe steps from row to row and does not swing. */
export function draw(ctx, w, h, records, t, calm = false){
  const k = Math.min(w / W, h / H); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h); ctx.setTransform(k, 0, 0, k, (w - W * k) / 2, (h - H * k) / 2);
  const v = camera(t, calm), { R, cy } = v, cx = W / 2, P = (la, lo) => project(v, la, lo), all = [...records.values()];
  let i = ROWS.length - 1; while (i > 0 && t < (ROWS[i].travel ? ROWS[i].leaves + .4 * (ROWS[i].there - ROWS[i].leaves) : ROWS[i].notes[0].t - .15)) i--;
  const now = ROWS[i], nowKey = key(now), lit = new Map(ROWS.filter(r => r.block === now.block).map(r => [key(r), r])), open = R > 300, top = Math.max(...all.map(r => r.eps), 1);
  const lamp = ctx.createRadialGradient(cx, H * .15, 0, cx, H * .15, W * .7); lamp.addColorStop(0, "#16291b"); lamp.addColorStop(1, "#16291b00"); ctx.fillStyle = lamp; ctx.fillRect(-W, -H, 3 * W, 3 * H);
  const g = ctx.createRadialGradient(cx - R * .3, cy - R * .35, R * .1, cx, cy, R); g.addColorStop(0, C.sphere); g.addColorStop(1, C.sphere2); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = g; ctx.fill();
  const line = (pts, color, width) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); let pen = false; for (const [la, lo] of pts){ const p = P(la, lo); if (p.z < 0){ pen = false; continue; } const X = cx + p.x * R, Y = cy - p.y * R; if (pen) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); pen = true; } ctx.stroke(); };
  for (let la = -60; la <= 60; la += 30){ const ring = []; for (let lo = -180; lo <= 180; lo += 4) ring.push([la, lo]); line(ring, C.grat, .6); }
  for (let lo = -150; lo < 180; lo += 30){ const m = []; for (let la = -90; la <= 90; la += 4) m.push([la, lo]); line(m, C.grat, .6); }
  for (let la = -80; la <= 80; la += 10){ if (!la) continue; const half = Math.min(3 / Math.cos(la * RAD), 40), tick = []; for (let q = -1; q <= 1.001; q += .25) tick.push([la, half * q]); line(tick, C.grat, 1.3); }
  { const spine = []; for (let la = -90; la <= 90; la += 3) spine.push([la, 0]); line(spine, C.grammar, 2); }
  // relations, all of them: the ones of the record that is sung are laid over the rest, and the way on from it runs
  const web = all.flatMap(a => a.edges.map(e => ({ a, b:records.get(e.to), type:e.type, color:KIND[e.type] || a.color }))).filter(e => e.b && e.a !== e.b), hot = e => e.a.id === nowKey || e.b.id === nowKey, after = ROWS[i + 1] && key(ROWS[i + 1]), said = [], near = open ? 1.5 : 1;
  for (const e of [...web.filter(e => !hot(e)), ...web.filter(e => hot(e) && e.type === "part_of"), ...web.filter(e => hot(e) && e.type !== "part_of")]){ const h = hot(e), pts = arc(e.a, e.b), on = e.type === "then" && e.a.id === nowKey && e.b.id === after;
    ctx.globalAlpha = h ? 1 : .5; if (on){ ctx.setLineDash([12, 8]); ctx.lineDashOffset = calm ? 0 : -t * 45; } line(pts, e.color, (h ? on ? 3.4 : 2.4 : 1.3) * near); ctx.setLineDash([]);
    const q = pts.map(p => P(...p)); for (let j = 13; j > 0; j--){ const a = q[j], b = q[j + 1]; if (a.z <= 0 || b.z <= 0) continue; const bx = cx + b.x * R, by = cy - b.y * R, dx = bx - cx - a.x * R, dy = by - cy + a.y * R, d = Math.hypot(dx, dy); if (d < 1e-3) continue; const ux = dx / d, uy = dy / d, m = (h ? 7 : 4.5) * near;
      ctx.beginPath(); ctx.moveTo(bx - ux * m - uy * m * .55, by - uy * m + ux * m * .55); ctx.lineTo(bx, by); ctx.lineTo(bx - ux * m + uy * m * .55, by - uy * m - ux * m * .55); ctx.strokeStyle = e.color; ctx.lineWidth = 1.8 * near; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt"; break; }
    ctx.globalAlpha = 1; const mid = q[9]; if (open && h && mid.z > 0) said.push({ text:e.type, X:cx + mid.x * R, Y:cy - mid.y * R, color:e.color }); }
  const names = [];
  for (const r of all){
    const n = node(v, [r.lat, r.lon]); if (n.z <= 0) continue; const on = r.id === nowKey, bright = lit.has(r.id), depth = swell(n.z, R), rad = (on ? 6 : bright ? 4.5 : 3) * depth, share = clamp(r.eps / top, 0, 1);
    ctx.beginPath(); ctx.arc(n.X, n.Y, rad, 0, 7); ctx.fillStyle = r.color; ctx.globalAlpha = bright ? 1 : .75; ctx.fill(); ctx.globalAlpha = 1;
    if (share > 0){ ctx.beginPath(); ctx.arc(n.X, n.Y, rad + (1.6 + share * 4.5) * depth, 0, 7); ctx.strokeStyle = C.warn; ctx.globalAlpha = .2 + share * .55; ctx.lineWidth = .8 + share; ctx.stroke(); ctx.globalAlpha = 1; }
    if (bright){ ctx.beginPath(); ctx.arc(n.X, n.Y, rad, 0, 7); ctx.lineWidth = 1.7; ctx.strokeStyle = C.ink; ctx.stroke(); }
    if ((bright && (open || on)) || (open && n.X > 0 && n.X < W && n.Y > 0 && n.Y < H)) names.push({ r, n, on, bright, rank:on ? 0 : bright ? 1 : 3 - n.z });
  }
  // names: brightest first, and one that would cross another is left off. A row of the verse is lit as far as it is sung
  names.sort((a, b) => a.rank - b.rank); const taken = []; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.lineJoin = "round";
  const put = (s, X, y, size, color, halo) => { if (!s.trim()) return; ctx.font = size.toFixed(2) + "px " + MONO; const wide = s.length * size * WIDE; ctx.save(); ctx.translate(X, y); ctx.scale(wide / (ctx.measureText(s).width || wide), 1); if (halo){ ctx.lineWidth = 4 + size / 12; ctx.strokeStyle = C.panel; ctx.strokeText(s, 0, 0); } else { ctx.fillStyle = color; ctx.fillText(s, 0, 0); } ctx.restore(); };
  const free = box => { if (taken.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) return false; taken.push(box); return true; };
  for (const { r, n, bright } of names){
    const row = bright && lit.get(r.id);
    if (!row){ const text = r.title.length < 25 ? r.title : r.title.slice(0, 23) + "…", half = text.length * 13 * WIDE / 2, y = n.Y - 3 * swell(n.z, R) - 6; if (free([n.X - half - 3, y - 13, n.X + half + 3, y + 3])) for (const halo of [true, false]) put(text, n.X - half, y, 13, C.dim, halo); continue; }
    const set = setRow(row, t, v, calm); if (!free([set.left - 3, set.y - set.top, set.right + 3, set.y + set.top * .2]) && set.big < .01) continue;
    const sung = row.kind === "title" ? null : row.notes.findLast(q => t >= q.t - .02), now = sung && t < sung.to + .1, a = sung ? sung.from : 0, b = sung ? a + sung.text.length : 0;
    for (const halo of [true, false]) for (const p of set.parts) for (const [from, to, color] of row.kind === "title" ? [[0, row.title.length, C.ink]] : [[0, a, C.ink], [a, b, now ? C.accent : C.ink], [b, row.title.length, C.dim]]){ const f = Math.max(from, p.from), e = Math.min(to, p.to); if (e > f) put(r.title.slice(f, e), p.x + (f - p.from) * p.c, set.y, p.size, color, halo); }
  }
  // and the relations of the record that is sung are named, where there is room
  for (const e of said){ const half = e.text.length * 13 * WIDE / 2; if (e.X > half && e.X < W - half && e.Y > 14 && e.Y < H && free([e.X - half - 3, e.Y - 12, e.X + half + 3, e.Y + 4])) for (const halo of [true, false]) put(e.text, e.X - half, e.Y, 13, e.color, halo); }
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = C.line; ctx.lineWidth = 1.2; ctx.stroke();
  const rim = R * 1.035; ctx.beginPath(); ctx.arc(cx, cy, rim, 0, 7); ctx.strokeStyle = C.grat; ctx.lineWidth = .8; ctx.stroke(); ctx.beginPath();
  for (let a = 0; a < 360; a += 15){ const out = rim + (a % 90 ? 4 : 7); ctx.moveTo(cx + Math.cos(a * RAD) * rim, cy + Math.sin(a * RAD) * rim); ctx.lineTo(cx + Math.cos(a * RAD) * out, cy + Math.sin(a * RAD) * out); } ctx.lineWidth = 1.1; ctx.stroke();
  eyeball(ctx, dotAt(t, calm), eyeAt(t, calm));
}
