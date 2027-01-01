// The deep, drawn: the dark at the bottom of the big tank, the old lamps in it, whoever shines, and the elder that tells a story.
// What there is to see is in the tank's own state (deep.mjs). Here is only how it looks, and nothing that happens depends on it.
//
// The dark is a sheet of its own, small and soft, with a hole in it for everything that gives light. It lies over the water and all who
// swim there, and what gleams is drawn on top of it. When all five lamps burn it is only a shade, and one can see who has been lying there.
import { INK, ball, bubble, creature, pagePaint, shapeOf } from "./art.js"; import { glow } from "./great.js"; import { dream } from "./dream.js"; import { lamp } from "./pier.js";
import { BEAT, awake, who } from "./sim.mjs"; import { LISTENS } from "./together.mjs"; import { DARK, LAMPS, TELLS, elders, lampAt, learns, pupils, shines } from "./deep.mjs"; import { at, bodies } from "./bodies.mjs";
const TAU = Math.PI * 2, { sin, cos, min, max, hypot, atan2, PI } = Math, mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, back = u => { u = clamp(u, 0, 1) - 1; return Math.max(0, 1 + 2.7 * u ** 3 + 1.7 * u * u); }, FOLK = ["#9dffe0", "#ffd27a", "#b9b4ff", "#ff9fc4"];

export function makeAbyss(c, v, { spark, ring, text }){
  const me = {}, sheet = document.createElement("canvas"), sc = sheet.getContext("2d"); let L, eye, face; me.clear = () => { L = LAMPS.map(() => null); eye = null; face = { lid:.3, low:.3, pupil:1.15 }; me.names = {}; }; me.clear();
  const burns = (s, i) => s.deep && s.deep.lamps[i] !== null, power = (s, i) => (L[i] ??= burns(s, i) ? 1 : 0), all = s => s.deep && s.deep.bright !== null ? soft((s.t - s.deep.bright - 1.5) / 7) : 0;
  const pupil = s => s.deep && s.deep.lesson ? at(s, s.deep.lesson.id) : null;
  me.looks = s => { const e = pupil(s); return e && s.deep.lesson.at !== null ? [e.x, e.y] : null; };          // an elder that tells something looks at whoever it tells it to
  me.hear = (e, s) => {
    switch (e.type){
      case "elder": { const o = elders(s).find(q => q.no === e.no); me.names[e.no] = 4; if (o) ring(o.x, o.y, o.R, o.R * 2, .7, "rgba(255,240,170,.85)", 5); break; }
      case "pupil": me.names[e.no] = 5; if (!e.called && !e.own) v.whom = e.id; break; case "taught": { const q = at(s, e.id); if (q){ ring(q.x, q.y, q.r || q.R, (q.r || q.R) * 3, .9, "rgba(255,240,170,.9)", 5); spark(q.x, q.y, 14, "#fff0a8", 120, 3); } break; }
      case "shine": for (const id of e.ids){ const q = at(s, id); if (q){ ring(q.x, q.y, 20, 150, 1.2, "rgba(255,240,170,.9)", 6); spark(q.x, q.y, 16, "#fff0a8", 150, 3); } } break;
      case "dive": v.whom = e.ids[0]; ring(e.x, e.y, 60, 8, .8, "rgba(255,240,170,.9)", 4); break; case "nodive": { const [x, y] = lampAt(s, e.i); ring(x, y, 8, 40, .5, "rgba(255,240,170,.6)", 3); break; }
      case "kindle": L[e.i] = 0; spark(e.x, e.y, 34, "#ffe27a", 230, 3.6); ring(e.x, e.y, 10, 300, 1.6, "rgba(255,226,130,.9)", 8); break; case "ember": spark(e.x, e.y, 5, "#ffe27a", 50, 2.2); break;
    }
  };
  me.live = (s, dt) => { if (!s.big) return; { const to = { lid:.3, low:.3, pupil:1.15 }, is = v.lab.eye(s); for (const k in to) face[k] += ((is[k] || to[k]) - face[k]) * (1 - Math.exp(-5 * dt)); } LAMPS.forEach((_, i) => { const p = power(s, i), to = burns(s, i) ? 1 : 0; L[i] = p + clamp(to - p, -dt, dt * .7); }); for (const k in me.names) me.names[k] = max(0, me.names[k] - dt); };

  /* ---- what is down there. Before the dark ---- */
  // somebody huge has always been lying there, half in the sand
  const sleeper = s => ({ x:s.W * .61, y:s.bed + 34 - 62 * all(s), r:min(118, s.W * .1) });
  me.under = s => {
    if (!s.big) return; const k = all(s), q = sleeper(s), l = s.eyes.filter(e => awake(e)).sort((a, b) => hypot(a.x - q.x, a.y - q.y) - hypot(b.x - q.x, b.y - q.y))[0] || s.one, at = k > .9 && v.lab.gaze(s), to = at ? atan2(at[1] - q.y, at[0] - q.x) : l ? atan2(l.y - q.y, l.x - q.x) : -PI / 2; eye = eye === null || v.calm ? to : eye + atan2(sin(to - eye), cos(to - eye)) * .03;
    c.save(); c.translate(q.x, q.y); c.scale(1 + .008 * sin(v.t * .7), 1 + .012 * sin(v.t * .7)); ball(c, { cap:3, iris:1, mark:0, r:q.r, t:v.t, turn:0, gaze:eye, out:.25, lid:k > .02 ? v.t % 9 < .26 && face.lid > .2 ? 1 : mix(1, face.lid, k) : 1, low:face.low * k, pupil:face.pupil }); c.restore();
    s.deep && LAMPS.forEach((_, i) => { const [x, y] = lampAt(s, i); c.lineCap = "round"; for (const [w, col] of [[11, INK], [6, "#6d5444"]]){ c.beginPath(); c.moveTo(x + 26, s.bed + 8); c.quadraticCurveTo(x + 32, y - 44, x, y - 42); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } });
  };
  function folk(s, i, p){               // whoever comes to a lamp that burns: they make a little light of their own, and nobody eats them
    const [x, y] = lampAt(s, i); for (let k = 0; k < 4; k++){ const a = v.t * (.32 + .07 * k) * (k % 2 ? 1 : -1) + k * 1.9 + i, r = 74 + 20 * k + 9 * sin(v.t * .8 + k), X = x + cos(a) * r * 1.25, Y = min(s.bed - 8, y + sin(a) * r * .5 - 6), z = sin(a) * (k % 2 ? 1 : -1) > 0 ? -1 : 1, col = FOLK[(k + i) % 4]; c.save(); c.globalAlpha = p; glow(c, X, Y, 26, .4); c.translate(X, Y); c.scale(z, 1); const w = 3 * sin(v.t * 9 + k * 2);
      c.beginPath(); c.moveTo(-8, 0); c.lineTo(-17, -6 + w); c.lineTo(-17, 6 + w); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.ellipse(0, 0, 10.5, 6.6, 0, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.arc(4.6, -1.2, 2.6, 0, TAU); c.fillStyle = "#fff"; c.fill(); c.beginPath(); c.arc(5.3, -1.1, 1.4, 0, TAU); c.fillStyle = INK; c.fill(); c.restore(); }
  }

  /* ---- the dark, and what shines in it ---- */
  me.dark = (s, night) => {
    if (!s.big || !s.deep) return; const k = 7, w = Math.ceil(s.W / k), h = Math.ceil(s.H / k), deep = s.bed - s.top, y0 = s.top + deep * (DARK - .15), full = 1 - .72 * all(s); if (sheet.width !== w || sheet.height !== h){ sheet.width = w; sheet.height = h; }
    sc.globalCompositeOperation = "source-over"; sc.setTransform(1, 0, 0, 1, 0, 0); sc.clearRect(0, 0, w, h); sc.setTransform(1 / k, 0, 0, 1 / k, 0, 0); const g = sc.createLinearGradient(0, y0, 0, s.top + deep * .9); g.addColorStop(0, "rgba(5,7,36,0)"); g.addColorStop(.5, `rgba(5,7,36,${.6 * full})`); g.addColorStop(1, `rgba(4,5,28,${.93 * full})`); sc.fillStyle = g; sc.fillRect(0, y0, s.W, s.H - y0);
    sc.globalCompositeOperation = "destination-out"; const hole = (x, y, r, a) => { if (y + r < y0 || a <= 0) return; const q = sc.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(0,0,0,${a})`); q.addColorStop(.45, `rgba(0,0,0,${a * .72})`); q.addColorStop(1, "rgba(0,0,0,0)"); sc.fillStyle = q; sc.fillRect(x - r, y - r, 2 * r, 2 * r); }, d = s.deep.dive;
    LAMPS.forEach((_, i) => hole(...lampAt(s, i), 310, .96 * power(s, i))); for (const e of s.eyes) if (e.mode !== "one") hole(e.x, e.y, d && d.ids.includes(e.id) ? 210 : shines(s, e.id) ? 135 : 74, shines(s, e.id) ? .95 : .72); if (s.one) hole(s.one.x, s.one.y, s.one.R * (s.one.ids.some(id => shines(s, id)) ? 3.6 : 2.2), .9); for (const b of bodies(s)) hole(b.x, b.y, b.R * 2.6, .9); for (const q of s.crumbs) hole(q.x, q.y, 70, .7);
    c.drawImage(sheet, 0, 0, w * k, h * k);
    LAMPS.forEach((_, i) => { const [x, y] = lampAt(s, i), p = power(s, i), u = (v.t * .23 + i * .37) % 1, blink = v.calm ? .5 : u < .5 ? sin(u * TAU) ** 2 : 0; if (p > .01) glow(c, x, y - 6, 190 * p * (1 + .02 * sin(v.t * 6 + i)), .32); c.save(); c.globalAlpha = mix(.3, 1, max(p, all(s))); lamp(c, x, y - 42, p, v.t + i, 2.2); c.restore(); if (p < .99){ c.save(); c.globalAlpha = 1 - p; glow(c, x, y - 6, 34 + 30 * blink, .3 + .5 * blink); c.restore(); } if (p > .3) folk(s, i, (p - .3) / .7); });
    for (const e of s.eyes) if (e.mode !== "one" && shines(s, e.id) && e.mode !== "egg"){ const low = clamp((e.y - y0) / (deep * .2), 0, 1), on = d && d.ids.includes(e.id) ? 1 : max(.34, low * .8, night * .6); glow(c, e.x, e.y, e.r * (2.3 + .12 * sin(v.t * 2.2 + e.id)), .34 * on); } if (s.one && s.one.ids.filter(id => shines(s, id)).length > 1 && s.one.mode !== "ring") glow(c, s.one.x, s.one.y, s.one.R * 2.2, .2);
  };

  // two that the picture has to have both of: whoever may go to an elder, or is on its way to it or with it, and the elder
  const greeted = s => { const h = s.hello, e = h && h.id !== undefined && s.t / BEAT - h.at < LISTENS && who(s, h.id); return e && awake(e) && learns(s, e.id) && !s.deep.lesson && s.deep.bright === null ? e : null; };          // (a great one goes there when it wants to, so nobody is shown how to send it)
  me.pair = s => { if (!s.big || !s.deep) return null; const l = s.deep.lesson, g = l ? null : greeted(s), e = l ? pupil(s) : g && at(s, g.id), o = e && elders(s).find((q, i, all) => l ? q.no === l.no : i === all.length - 1); return e && o ? { e, o, first:!!l && !s.deep.told } : null; };
  // somebody small with a light of its own, as an elder thinks of it
  const shiner = (x, y, r, k = 1) => { glow(c, x, y, r * 2.6 * k, .75 * k); c.save(); c.translate(x, y); creature(c, { cap:0, iris:1, mark:0, r:r * .62, t:v.t, turn:0, gaze:-PI / 2, out:.4, lid:.1, low:.5, pupil:1, shape:shapeOf({ up:0, along:0, down:0 }), gifts:{}, con:.1 * sin(v.t * 2), night:0, glow:0 }); c.restore(); };
  // what it offers: as long as it is dark down there, and somebody could come
  function offers(s, o){ const r = 40, x = clamp(o.x + o.R * 1.75, r + 8, s.W - r - 8), y = max(s.top + r + 14, o.y - o.R * 1.35) + 3 * sin(v.t * 1.6), a = atan2(o.y - y, o.x - x); for (const f of [.42, .7]) bubble(c, mix(o.x + cos(a + PI) * o.R * .6, x, f), mix(o.y + sin(a + PI) * o.R * .6, y, f), 5 + 7 * f, .95); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = "rgba(22,26,84,.92)"; c.fill(); shiner(x, y - 2, 20 + 1.5 * sin(v.t * 3)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = "#ffe27a"; c.stroke(); }

  /* ---- the elder and its story, on top of everything ---- */
  me.front = s => {
    if (!s.big || !s.deep) return; const n = s.t / BEAT, h = s.hello, d = s.deep, l = d.lesson, two = me.pair(s), run = v.t * 40;
    if (two && (!l || l.at === null)){ const { e, o } = two, x = e.x - o.x, y = e.y - o.y, q = hypot(x, y) || 1, r = (e.R || e.r) + 14, z = o.R * 1.6; if (q > r + z) v.company.dots(e.x - x / q * r, e.y - y / q * r, o.x + x / q * z, o.y + y / q * z, "#ffe27a", 6, run); v.company.halo(o.x, o.y, o.R * 1.6); }
    else if (!l && d.bright === null && !(h && h.elder) && pupils(s).length) offers(s, elders(s).at(-1)); for (const o of elders(s)){ if (h && h.elder === o.no && n - h.at < LISTENS){ c.beginPath(); c.arc(o.x, o.y, o.R * 1.75 + 4 * sin(v.t * 5), 0, TAU); c.setLineDash([12, 14]); c.lineDashOffset = -v.t * 20; c.lineWidth = 5; c.strokeStyle = "rgba(255,240,170,.9)"; c.stroke(); c.setLineDash([]); } if (me.names[o.no] > 0 && !(l && l.no === o.no && l.at !== null)) text(o.name, o.x, max(s.top + 30, o.y - o.R * 1.9), 20, min(1, me.names[o.no] * 2)); }
    const e = pupil(s), o = l && elders(s).find(q => q.no === l.no); if (!e || !o) return; const t = l.at === null ? -1 : (n - l.at) * BEAT; if (t < 0 || !v.page_) return; const D0 = min(120, s.W * .16), k = max(0, back(min(1, t / .5))), into = soft((t - TELLS * BEAT + .9) / .8), z = e.x < o.x ? 1 : -1, q = v.cam && !v.cam.out ? v.cam : { x:s.W / 2, y:s.H / 2, z:1 }, w = s.W / q.z / 2, X = clamp(o.x + z * (o.R + D0 + 30), q.x - w + D0 + 10, q.x + w - D0 - 10), Y = max(s.top + D0 + 12, q.y - s.H / q.z / 2 + D0 + 12, o.y - o.R * .7 - D0 * .5), x = mix(X, e.x, into), y = mix(Y, e.y, into), D = D0 * k * (1 - .86 * into);
    if (D < 2) return; if (into < .02) for (const f of [.25, .55]) bubble(c, mix(o.x + z * o.R * .8, X - z * D0, f), mix(o.y - o.R * .5, Y, f), 6 + 8 * f, .95 * min(1, k)); c.save(); c.translate(x, y); c.save(); c.beginPath(); c.arc(0, 0, D, 0, TAU); c.clip(); c.scale(D / D0, D / D0); if (t < TELLS * BEAT * .55) dream(c, D0, v.page_, v.looks(s), t); else { const k = min(1, (t - TELLS * BEAT * .55) / .8); c.fillStyle = "#161a54"; c.fillRect(-D0, -D0, 2 * D0, 2 * D0); shiner(0, 0, D0 * .5, soft(k)); } c.restore(); c.beginPath(); c.arc(0, 0, D, 0, TAU); c.lineWidth = 6; c.strokeStyle = pagePaint(v.page_); c.stroke(); c.lineWidth = 2.6; c.strokeStyle = "rgba(255,255,255,.95)"; c.stroke(); c.restore();
  };
  // for the instruments: where the dark begins, where the lamps are, and where the elders
  me.draft = (s, px) => { if (!s.big || !s.deep) return; c.save(); c.strokeStyle = "#8b95b8"; c.lineWidth = 1.4 * px; c.setLineDash([6 * px, 6 * px]); c.beginPath(); const y = s.top + (s.bed - s.top) * DARK; c.moveTo(0, y); c.lineTo(s.W, y); for (const o of elders(s)){ c.moveTo(o.x + o.R, o.y); c.arc(o.x, o.y, o.R, 0, TAU); } c.stroke(); c.setLineDash([]); for (const o of elders(s)) text(o.name, o.x, o.y + 5, 13, .8, "#c8d0ea"); LAMPS.forEach((_, i) => { const [X, Y] = lampAt(s, i); c.beginPath(); c.arc(X, Y - 6, 16, 0, TAU); if (burns(s, i)){ c.fillStyle = "#ffe27a"; c.fill(); } c.stroke(); }); c.restore(); };
  me.at = (s, x, y) => s.deep ? LAMPS.findIndex((_, i) => { const [X, Y] = lampAt(s, i); return s.deep.lamps[i] === null && hypot(X - x, Y - 6 - y) < 62; }) : -1; me.elder = (s, x, y) => elders(s).find(o => hypot(o.x - x, o.y - y) < o.R * 1.15);
  return me;
}
