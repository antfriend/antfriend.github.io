// The tank, drawn. sim.mjs says what is there and what happens; everything that only the eye needs is made here:
// arms that trail in the water, lids, bubbles, ripples, light, and the feeder's arm.
import { creature, cocoon, light, seed, bubble, star, heart, shapeOf, hang, rootOf, lengthOf, PAINT, INK, ARMS, NODES, pagePaint } from "./art.js";
import { backdrop, tint, shine, pump, horn, dayLight, nightLight, place, gone } from "./machine.js"; import { dream } from "./dream.js"; import { makeGauges } from "./gauges.js"; import { HUNTS, makeCompany } from "./company.js"; import { RIM, makePier } from "./pier.js"; import { makeAbyss } from "./abyss.js"; import { makeLab } from "./lab.js"; import { as, rests } from "./together.mjs"; import { BESIDE, CLOAK, bubble as air, range } from "./dock.mjs"; import { bodies, bodyOf as partOf, small } from "./bodies.mjs"; import { leaver } from "./finds.mjs"; import { face, hands } from "./crawl.mjs";
import { BEAT, SLOT, GROW, CONE, CRUMB, HOLDS, WAYS, beatOf, current, turnTo, inTurn, awake, who, known } from "./sim.mjs"; import { wayOf } from "./story.mjs";
const TAU = Math.PI * 2, UP = -Math.PI / 2, { sin, cos, abs, min, max, hypot, floor, exp, PI } = Math, mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const back = u => { u = clamp(u, 0, 1) - 1; return Math.max(0, 1 + 2.7 * u ** 3 + 1.7 * u * u); }, any = (a, b) => a + (b - a) * Math.random(), FONT = `"Cooper Black","Rockwell Extra Bold",Rockwell,Georgia,serif`, GIFTS = ["friend", "ride", "moon", "hungry", "you"];

// how grown each part of it is, by its story: but for a page that it is just being told
const grown = (e, not) => { const way = wayOf(e), form = {}, gifts = {}, pages = not ? e.pages.filter(p => p !== not) : e.pages; for (const w of WAYS){ const had = pages.some(p => p.kind === w); form[w] = e.adult ? w === way ? 1 : had ? .56 : 0 : had ? w === way ? .5 : .42 : 0; } for (const k of GIFTS) gifts[k] = pages.some(p => p.kind === k) ? 1 : 0; return { form, gifts }; };
const bodyOf = e => { const g = grown(e), friend = e.pages.find(p => p.kind === "friend"); return { r:e.r, lid:1, low:0, sad:0, pupil:1, out:0, con:0, pulsed:9, wound:0, sq:[0, 0], sv:[0, 0], mark:e.mark || 0, bud:0, form:g.form, fv:{ up:0, along:0, down:0 }, gifts:{ ...g.gifts, who:friend ? friend.o.cap : 0 }, gv:{ friend:0, ride:0, moon:0, hungry:0, you:0 }, beam:0, glow:0, arms:null, old:null, unfurl:.3, blink:any(1, 4), shut:0, pleased:0, says:null, label:0 }; };
export function makeView(canvas, { calm = false } = {}){
  const c = canvas.getContext("2d", { alpha:false }), far = document.createElement("canvas"), fc = far.getContext("2d", { alpha:false }), floorArt = document.createElement("canvas"), WIDEST = 8192;          // no canvas is to be wider than that, for there are phones that would not show it
  const v = { calm, k:1, show:"", px:1, bodies:new Map(), tale:null, look:{ now:"spring", old:"spring", k:1 }, over:null, bubbles:[], sparks:[], rings:[], h:new Float64Array(80), hv:new Float64Array(80), t:0, drive:0, odd:0, feeder:{ x:0, y:0, tip:0, drop:null, open:0 }, dream:null, onBubble:null, plants:[], slow:0, sharp:1, tools:3, close:0, own:false, zoom:0, whom:null, at_:null, big:false, seen:null, fine:1, deep:0, W:0, H:0 };

  v.size = s => {                          // as many dots as the screen has, up to two for each of the page's
    const r = canvas.getBoundingClientRect(), k = min(2, window.devicePixelRatio || 1) * v.sharp; canvas.width = max(2, Math.round(r.width * k)); canvas.height = max(2, Math.round(r.height * k)); v.W = s.W; v.H = s.H; v.k = canvas.width / s.W; v.px = s.W / max(1, r.width); far.width = canvas.width >> (s.big ? 0 : 1); far.height = canvas.height >> (s.big ? 0 : 1);          // (in the big tank everything is half as big, and has to be painted finer)
    v.odd = 0; v.seen = v.at_ = null;
    paintFloor(s); v.feeder.x ||= s.W * .4; v.plants = plant(s); for (const b of v.bodies.values()) b.arms = null;
  };
  const gauges = v.gauges = makeGauges(c);
  v.at = (x, y) => { const r = canvas.getBoundingClientRect(), q = v.cam, X = (x - r.left) * canvas.width / r.width / v.k, Y = (y - r.top) * canvas.height / r.height / v.k; return q ? [(X - canvas.width / v.k / 2) / q.z + q.x, (Y - canvas.height / v.k / 2) / q.z + q.y] : [X, Y]; };
  v.inside = ({ x, y }) => { const q = v.cam; if (!q || q.out) return { x, y }; const w = canvas.width / v.k / q.z / 2 - 17, h = canvas.height / v.k / q.z / 2 - 17; return { x:clamp(x, q.x - w, q.x + w), y:clamp(y, q.y - h, q.y + h) }; };          // the nearest place to that which can be seen, with the whole ring
  const base = () => { const q = v.cam, k = q ? v.k * q.z : v.k; c.setTransform(k, 0, 0, k, q ? canvas.width / 2 - q.x * k : 0, q ? canvas.height / 2 - q.y * k : 0); };          // from the tank's own units to the dots of the screen
  const body = e => { let b = v.bodies.get(e.id); if (!b) v.bodies.set(e.id, b = bodyOf(e)); return b; }; v.body = body;
  const NOBODY = { form:{ up:0, along:0, down:0 }, gifts:{}, mark:0 }; v.looks = s => q => { const e = known(s, q.id); return e ? body(e) : NOBODY; };          // how somebody in a story looks, who may have been gone for longer than anybody remembers

  // ---- what happened
  const spark = (x, y, n, col, speed = 90, size = 2.6, love = false) => { for (let i = 0; i < n; i++){ const a = any(0, TAU), q = any(.35, 1) * speed; v.sparks.push({ x, y, vx:cos(a) * q, vy:sin(a) * q, life:any(.5, 1.1) * (love ? 1.7 : 1), age:0, col, love, size:any(.6, 1.2) * size }); } };
  const ring = (x, y, from, to, secs, col, w = 3) => v.rings.push({ x, y, from, to, secs, age:0, col, w });
  const splash = (x, p, s) => { const i = clamp(Math.round(x / s.W * 79), 1, 78); v.hv[i] -= p; v.hv[i - 1] -= p * .6; v.hv[i + 1] -= p * .6; };
  const squeeze = (b, a, k) => { b.sv[0] = clamp(b.sv[0] + cos(2 * a) * k, -7, 7); b.sv[1] = clamp(b.sv[1] + sin(2 * a) * k, -7, 7); };
  const puff = (x, y, r, vx = 0, vy = 0) => ({ x, y, r, vx, vy, w:any(0, 9), up:42 + r * 9 });
  const company = v.company = makeCompany(c, v, { body, spark, ring, puff, splash, squeeze, text:(...q) => text(...q) });
  const pier = v.pier = makePier(c, v, { spark, ring, puff, splash, text:(...q) => text(...q), far, floorArt });
  const abyss = v.abyss = makeAbyss(c, v, { spark, ring, text:(...q) => text(...q) }), lab = v.lab = makeLab(c, v, { spark, ring, puff, splash, text:(...q) => text(...q) });
  v.hear = (e, s) => {
    const o = e.id !== undefined && known(s, e.id), b = o && body(o); gauges.hear(e, s); company.hear(e, s); pier.hear(e, s); abyss.hear(e, s); lab.hear(e, s);
    switch (e.type){
      case "pulse": b.pulsed = 0; b.push = .55 + .3 * e.power; break;
      case "jet": b.pulsed = 0; b.push = 1.15; squeeze(b, o.g, 3.4); for (let i = 0; i < 5; i++) v.bubbles.push(puff(o.x - cos(o.g) * o.r, o.y - sin(o.g) * o.r, any(1.6, 4), -cos(o.g) * 60, -sin(o.g) * 60)); break;
      case "bump": for (const id of [e.a, e.b]){ const q = who(s, id), A = who(s, e.a), B = who(s, e.b); if (q && A && B) squeeze(body(q), Math.atan2(B.y - A.y, B.x - A.x), -min(6, e.v * .045)); } if (e.v > 45) ring(e.x, e.y, 4, 20 + e.v * .1, .35, "rgba(255,255,255,.8)", 2.5); if (e.v > 90) spark(e.x, e.y, 5, "#fff36b", 90); break;
      case "tunk": squeeze(b, e.side === "floor" ? PI / 2 : 0, -min(5, e.v * .04)); if (e.side === "floor" && e.v > 60) spark(o.x, s.bed - 4, 5, "#d8bd95", 40); break;
      case "splash": squeeze(b, PI / 2, -2); splash(o.x, min(9, e.v * .06), s); break;
      case "poke": case "knock": case "murmur": squeeze(b, PI / 2, -4); ring(o.x, o.y, o.r, o.r * 2, .5, "rgba(255,255,255,.75)"); if (!e.body) b.label = 1.8; b.read = 6; break;
      case "eat": for (const q of (partOf(s, o) || { ids:[e.id] }).ids) body(who(s, q) || o).pleased = 1.7; b.gulp = 0; if (!e.all && !e.body) b.beads = 0; spark(e.x, e.y, 10, "#ffe27a", 110); ring(e.x, e.y, 5, 34, .4, "rgba(255,226,130,.9)"); break;
      case "hatch": b.unfurl = .3; b.label = 3.4; spark(o.x, o.y, 8, "#fff", 80); ring(o.x, o.y, o.r, o.r * 2.4, .6, "rgba(255,255,255,.8)"); splashDust(o, s); break;
      case "name": b.says = { t:0, far:44 }; break;
      case "answer": b.says = { t:0, far:30 }; break;
      case "song": b.says = { t:0, far:70 }; break;
      case "grow": ring(o.x, o.y, o.r, o.r * 3.4, .9, pagePaint(e.page), 5); ring(o.x, o.y, o.r * .6, o.r * 2.2, .6, "rgba(255,255,255,.9)"); spark(o.x, o.y, 16, pagePaint(e.page), 130, 3.2); squeeze(b, PI / 2, 4); break;
      case "cocoon": b.wrap = 0; break;
      case "gather": case "whole": case "crossed": v.whom = null; break;
      case "emerge": b.split = 0; b.unfurl = 0; b.label = 5; spark(o.x, o.y, 34, "#fff0a8", 230, 3.6); for (const p of o.pages) spark(o.x, o.y, 9, pagePaint(p), 190, 3.6); ring(o.x, o.y, o.r, o.r * 6, 1.1, "rgba(255,240,170,.9)", 7); ring(o.x, o.y, o.r, o.r * 4, .8, "rgba(255,255,255,.9)", 4); squeeze(b, PI / 2, 7); break;
      case "plip": splash(e.x, 3.2, s); ring(e.x, s.top + 3, 3, 16, .5, "rgba(255,255,255,.7)", 2); break;
      case "glint": ring(e.x, s.top, 22, 3, .5, "rgba(255,240,160,.9)", 2.5); break;
      case "drop": spark(e.x, e.y, 5, "#ffe27a", 50, 2); v.feeder.open = 1; break;
      case "fade": spark(e.x, e.y, 6, "#cfe4c0", 30, 2); break;
      case "open": spark(e.x, e.y, 6, "#ffe27a", 70, 2.4); ring(e.x, e.y, 4, 24, .5, "rgba(255,236,150,.9)", 2.5); break;
      case "bud": ring(o.x, o.y, o.r, o.r * 2.2, .7, "rgba(255,240,170,.9)", 4); spark(o.x, o.y, 8, "#fff0a8", 90); break;
      case "court": for (const q of [o, who(s, e.to)]) if (q) spark(q.x, q.y - q.r, 5, "#ff6f9f", 46, 5, true); break;
      case "half": b.says = { t:0, far:50 }; squeeze(b, PI / 2, -3); break;
      case "born": b.unfurl = .1; b.r = 4; b.label = 6; b.lid = 1; ring(o.x, o.y, 6, 90, .9, "rgba(255,240,170,.95)", 6); spark(o.x, o.y, 22, "#fff0a8", 150, 3); spark(o.x, o.y, 6, "#ff6f9f", 80, 5, true); b.says = { t:-.6, far:36 }; break;
      case "tell": v.tale = { from:e.id, to:e.to, page:e.page, t:0 }; break;
      case "old": b.label = 3; break;
      case "leave": b.label = 6; ring(o.x, o.y, o.r, o.r * 3.4, 1.1, "rgba(255,240,170,.9)", 5); splash(o.x, 3, s); break;
      case "star": v.bodies.delete(e.id); spark(clamp(e.x, 20, s.W - 20), 16, 16, "#fff0a8", 120, 3); break;
      case "season": v.look = { now:e.now, old:v.look.now, k:0 }; break;
      case "learnt": b.label = 2.6; b.says = { t:0, far:56 }; spark(o.x, o.y - o.r, 9, "#a6ecff", 110, 3); break;
      case "feed": v.feeder.drop = { x:e.x, y:e.y, t:0, x0:v.feeder.x, y0:v.feeder.tip }; break;
      case "empty": v.feeder.no = .5; break;
      // there is something up there. Whoever sleeps opens an eye, one of them after the other, and when it falls all of them do
      case "noise": { const l = s.eyes.filter(q => ["egg", "sleep"].includes(as(s, q))).sort((p, q) => q.x - p.x), all = ["snap", "fall", "splash", "lamp"].includes(e.what), secs = { snap:3.5, fall:3, splash:2.8, lamp:2.6 }[e.what] || 2, [x, y] = pier.where(s, e.what); l.forEach((q, i) => { if (all || i === e.i % l.length) body(q).peek = { t:secs, all:secs, x, y, lid:e.what === "lamp" ? .3 : all ? .04 : .36, ask:!all }; }); break; }
    }
  };
  // the dream is the tank's own: here is only where its bubble goes
  const asleep = s => { const d = s.dream; if (d && (!v.dream || v.dream.from !== d.from)){ const e = who(s, d.id), o = d.all && s.one ? rests(s) : e, D = min(s.big ? 250 : 150, s.W * .27, (s.bed - s.top) * .32), wide = s.W > s.H; v.dream = { id:d.id, page:d.page, from:d.from, all:d.all, egg:s.eggs.length, D, x:wide ? (o.x < s.W / 2 ? s.W * (d.all ? .7 : .66) : o !== e ? min(s.W * .3, o.x - s.one.R * CLOAK - D - 12) : s.W * .34) : s.W / 2, y:wide ? s.top + (s.bed - s.top) * .43 : d.all || o.y > (s.top + s.bed) / 2 ? s.top + D + 40 : s.bed - D - 30 }; }
    if (v.dream){ v.dream.t = s.t - v.dream.from * BEAT; if (!d && v.dream.t > SLOT * BEAT - .04) v.dream = null; } };
  v.clear = s => { v.bodies.clear(); v.bubbles = []; v.sparks = []; v.rings = []; v.dream = null; v.tale = null; gauges.clear(); company.clear(); pier.clear(); abyss.clear(); lab.clear(); v.cam = null; v.whom = v.at_ = null; const season = s ? s.season : "spring"; v.look = { now:season, old:season, k:1 }; v.feeder.drop = null; v.h.fill(0); v.hv.fill(0); };
  const splashDust = (o, s) => spark(o.x, s.bed - 4, 7, "#d8bd95", 60);

  // ---- each frame
  /* The magnifying glass (v.close, from 0 for none to v.levels). In the first tank one sees them twice as big through it. In the big one everything is half as big, so there it goes on to four
     times. It stays with whoever one has said hello to last, or with the great one, or else where the most of them are; but if one of them sets out to leave, it goes there. And it is put down by itself for whatever is to be seen as a whole: the dreams of a night and who
     is born in it, a dock that comes, and a great one that lays its eggs and leaves */
  v.levels = s => s.big ? 2 : 1;
  const soon = (s, l, n) => l.some(q => !q.done && q.at - beatOf(s) < n), whole = s => !!(v.dream || ui_.hint || s.dream || soon(s, s.dreams, 4) || soon(s, s.births, 2) || s.dock && (s.dock.fell === null || s.t - s.dock.fell < 9) || s.one && (s.one.mode === "lay" || s.one.mode === "rise"));
  function closer(s, dt){
    // what a great one looks into belongs in the picture with it, as far as there is room beside its eyes. So the camera leans that way, and the more so the nearer it is to it
    const lean = (o, w, h) => { const b = air(s); if (!b) return [0, 0]; const dx = b.x - o.x, dy = b.y - o.y, k = .5 * clamp(1.5 - (Math.hypot(dx, dy) - b.r - o.R * CLOAK - BESIDE) / 120, 0, 1), to = (d, half) => { const most = max(0, half - o.R * 1.1); return clamp(d * k, -most, most); }; return [to(dx, w), to(dy, h)]; };
    // two that belong together just now, one of the small ones and an elder, have to be in the picture both, and the story that is told as well. The first time the camera goes there by itself, unless somebody has used the glass already (v.own)
    const all = whole(s), two = all ? null : v.abyss.pair(s) || v.lab.pair(s), tight = v.close > 1, both = two && (v.close || two.first && !v.calm && !v.own) ? Math.log2(clamp(min(s.W / (abs(two.e.x - two.o.x) + (tight ? 330 : 520)), s.H / (abs(two.e.y - two.o.y) + (tight ? 390 : 460))), 1, 2 ** max(1, v.close))) : null, want = both ?? (all ? 0 : min(v.close, v.levels(s))); v.zoom = v.calm || !dt ? want : v.zoom + (want - v.zoom) * (1 - exp(-dt * 3.5)); if (v.zoom < .006 && !want){ v.zoom = 0; v.at_ = null; return null; }
    const g = v.whom !== null && who(s, v.whom) || null, e = leaver(s) || (g ? partOf(s, g) || g : s.one), l = s.eyes.filter(e => e.mode !== "egg" || s.eyes.every(q => q.mode === "egg")), n = l.length || 1, x = both !== null ? (two.e.x + two.o.x) / 2 - (tight && v.page_ ? Math.sign(two.e.x - two.o.x) * 120 : 0) : e ? e.x : l.reduce((a, q) => a + q.x, 0) / n || s.W / 2, y = both !== null ? (two.e.y + two.o.y) / 2 : e ? e.y : l.reduce((a, q) => a + q.y, 0) / n || s.H / 2;
    const z = 2 ** v.zoom, w = s.W / z / 2, h = s.H / z / 2, [ax, ay] = both === null && e && e === s.one ? lean(e, w, h) : [0, 0], q = v.at_ ||= { x:x + ax, y:y + ay }, k = dt ? 1 - exp(-dt * (both === null ? 1 + .5 * v.zoom : 3)) : 0; q.x += (x + ax - q.x) * k; q.y += (y + ay - q.y) * k; return { x:clamp(q.x, w, s.W - w), y:clamp(q.y, h, s.H - h), z, out:0 };
  }
  // The backdrop is painted only every second time, and only for what the camera sees, with a little more round it. So it is as sharp from near as it is from far away
  const ALL_ = s => ({ x:0, y:0, w:s.W, h:s.H }), sight = (s, q, more = 1) => { if (!q || q.out || q.z < 1.05) return ALL_(s); const w = min(s.W, s.W / q.z * more), h = min(s.H, s.H / q.z * more); return { x:clamp(q.x - w / 2, 0, s.W - w), y:clamp(q.y - h / 2, 0, s.H - h), w, h }; }, covers = (a, b) => !!a && a.x <= b.x + .5 && a.y <= b.y + .5 && a.x + a.w >= b.x + b.w - .5 && a.y + a.h >= b.y + b.h - .5;
  function paintFar(s, b, dt){ const due = v.odd++ % 2 === 0 || dt === 0; if (!due && covers(v.seen, sight(s, v.cam))) return; const q = v.seen = sight(s, v.cam, 1.08), k = far.width / q.w; fc.setTransform(k, 0, 0, far.height / q.h, -q.x * k, -q.y * far.height / q.h); backdrop(fc, s, b, v.t, s.flow, v.drive, v.look); }
  let ui_ = {};
  v.frame = (s, dt, ui = {}) => {
    ui_ = ui; if (v.W !== s.W || v.H !== s.H) v.size(s); v.big = !!s.big;          // it has got into another tank
    const b = inTurn(s), u = b / 128, day = dayLight(u), night = nightLight(u); v.t += dt; v.drive += dt / BEAT * .5 * s.flow; v.night = night; asleep(s); v.look.k = min(1, v.look.k + dt / 3.2); if (v.tale && (v.tale.t += dt) > 3.3) v.tale = null;
    if (dt > 0) live(s, dt, night, ui); else for (const e of s.eyes) if (!body(e).arms) arms(s, e, body(e), 1); company.live(s, dt, night); if (dt > 0){ pier.live(s, dt, night); abyss.live(s, dt); lab.live(s, dt); } v.page_ = s.deep && s.deep.lesson ? s.deep.lesson.page : null; v.trip = pier.trip(s); const lines = v.show && !v.trip; v.cam = pier.shaken(s, pier.camera(s) || closer(s, dt)); const fine = max(1, min(2 ** Math.ceil(v.zoom - .05), WIDEST / canvas.width)); if (abs(fine - v.fine) > .01) paintFloor(s, fine);
    if (lines) return instruments(s, dt, night, ui, b);          // but whoever goes over the dock is to be seen, also by those who have the instruments on
    paintFar(s, b, dt); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; const cam = v.cam, out = cam ? cam.out : 0; if (!cam) c.drawImage(far, 0, 0, canvas.width, canvas.height); base(); c.lineJoin = c.lineCap = "round";
    if (cam && !out) c.drawImage(far, v.seen.x, v.seen.y, v.seen.w, v.seen.h); else if (cam){ pier.abroad(s, cam, b, night, day, dt); for (const [y, h, a] of [[0, RIM, 1 - out], [RIM, s.H - RIM, 1]]) if (a > 0){ c.globalAlpha = a; c.drawImage(far, 0, y / s.H * far.height, far.width, h / s.H * far.height, 0, y, s.W, h); } c.globalAlpha = 1; }          // outside, what is above the rim is the sky of all of them
    const H = i => s.top + v.h[i] + (1.2 + 2.2 * s.flow) * sin(i * .52 + v.t * 1.7) + .8 * sin(i * .23 - v.t * 1.1), shore = () => { c.beginPath(); c.moveTo(0, H(0)); for (let i = 1; i < 80; i++) c.lineTo(i / 79 * s.W, H(i)); };

    // the water over the sky
    shore(); c.lineTo(s.W, s.H); c.lineTo(0, s.H); c.closePath(); let g = c.createLinearGradient(0, s.top, 0, s.bed + 20); { const [a, m, z] = tint(u, v.look); g.addColorStop(0, a); g.addColorStop(.55, m); g.addColorStop(1, z); } c.fillStyle = g; c.fill(); shine(c, s, b, v.t); if (!out) company.sky(s, night); gone(c, s, v.t, night, starOf);
    rays(s, u, day, night); streaks(s, day); for (const p of v.plants) if (!p.front) weed(s, p, day);
    horn(c, s, s.flow * (.5 + .5 * sin(v.drive * TAU * 2))); for (const q of v.bubbles) if (q.r < 5) bubble(c, q.x, q.y, q.r, .6);
    pier.back(s, night); pier.omens(s); for (const e of s.eyes) beam(s, e, body(e), night);
    for (const q of s.crumbs){ const k = q.hang ? soft(1 - (q.hang - s.t) / (2 * BEAT)) : q.rest ? clamp((60 * BEAT - (s.t - q.rest)) / 4, .15, 1) : min(1, (s.t - q.born) * 6 + .3); (q.shut && s.fam ? seed : light)(c, q.x, q.y + (q.hang ? 3 * k : 0), CRUMB, v.t + q.id, k); }
    abyss.under(s); lab.under(s, night); if (!v.cam || !v.cam.out || s.big) pier.elders(s, night); pier.glims(s); everybody(s, night);
    for (const q of v.bubbles) if (q.r >= 5) bubble(c, q.x, q.y, q.r, .8);
    bits(); if (cam || v.fine > 1) c.drawImage(floorArt, 0, s.H - v.deep, s.W, v.deep); else { c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(floorArt, 0, Math.round(s.H * v.k) - floorArt.height); base(); } const shade = 1 - day; if (shade > .02){ c.fillStyle = `rgba(8,10,46,${.5 * shade})`; c.beginPath(); ground(c, s); c.fill(); } snow(s, day); for (const p of v.plants) if (p.front) weed(s, p, day);
    abyss.dark(s, night); if (v.dream || ui.hint) dreaming(s, ui, night);

    // the top of the water, and what is above it
    shore(); c.lineWidth = 9; c.strokeStyle = `rgba(200,240,255,${.16 + .14 * day})`; c.stroke(); shore(); c.lineWidth = 3; c.strokeStyle = `rgba(240,252,255,${.55 + .35 * day})`; c.stroke(); if (out) pier.vessel(s, 0, out); pier.front(s, night); rail(s, night); pier.hauls(s); { const [x, y, a] = pier.pumped(s); c.save(); c.translate(s.W - 66 + x, 84 + y); c.rotate(a); pump(c, 0, -40, b, v.drive, s.flow); c.restore(); } pier.wet(s); glass(s, day);
    rising(s, night); for (const e of s.eyes) names(s, e); company.name(s); company.words(); if (!v.dream){ abyss.front(s); lab.front(s, night); } if (v.tale && !v.dream) telling(s, night); if (ui.aim && !ui.hint && !v.dream) aim(ui.aim, s); if (ui.hint) pointer(s, ui.hint);
  };

  // the small ones behind the big ones: but a child that is being told a story is what everybody should see
  const inOrder = s => { const first = e => e.mate !== null && !e.adult; return [...s.eyes].sort((x, y) => first(x) - first(y) || x.r - y.r || x.id - y.id); };
  // those who are part of the great one are drawn with it, and the others in front of it
  function everybody(s, night){ const all = company.is(s) && s.one.mode !== "rise"; company.eggs(s, night); if (all) company.draw(s, night, e => draw(s, e, night)); company.others(s, night); const gone = leaver(s); if (gone) pier.hung(s, night); for (const e of inOrder(s)) if (e.mode !== "rise" && !company.within(s, e) && !dry(s, e)) leaves(s, e, night); company.hands(s); if (!gone) pier.hung(s, night); company.deals(s); company.marks(s); }
  const dry = (s, e) => { const b = e.mode === "one" && leaver(s); return !!b && b.ids[0] === e.id && e.y < s.top + 60; };          // the one that leaves, as soon as it is out of the water
  const leaves = (s, e, night) => { const b = e.mode === "one" && leaver(s), is = !!b && b.ids[0] === e.id; if (is) lab.ball(s, 0); draw(s, e, night); if (is) lab.ball(s, 1); };          // and it has a bubble round it
  function rising(s, night){ for (const b of bodies(s)) if (b.mode === "go") glowing({ x:b.x, y:b.y, r:b.R }, night); company.others(s, night, true); for (const e of s.eyes) if (dry(s, e)) leaves(s, e, night); for (const e of s.eyes) if (e.mode === "rise"){ glowing(e, night); draw(s, e, night); } if (company.is(s) && s.one.mode === "rise"){ if (!s.one.over) glowing({ x:s.one.x, y:s.one.y, r:s.one.R }, night); company.draw(s, night); } }
  // the instruments (gauges.js), in the place of the picture: the grid behind the eyeballs, or a dial for each of them
  function instruments(s, dt, night, ui, b){
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; base(); c.lineJoin = c.lineCap = "round"; const order = inOrder(s), grid = v.show === "grid", px = v.cam ? v.px / v.cam.z : v.px;
    if (grid) gauges.grid(s, dt, body, v.px); else { gauges.field(s, px); c.save(); c.beginPath(); c.rect(0, s.top, s.W, s.bed - s.top); c.clip(); for (const e of order) gauges.beam(s, e, body(e)); c.restore(); }
    pier.draft(s, px); gauges.deep(s, px); gauges.lights(s, v.t); pier.glims(s); if (grid){ everybody(s, night); rising(s, night); } else { gauges.whole(s, px); gauges.small(s, px); gauges.hands(s, px); for (const e of order) gauges.dial(s, e, body(e), px); gauges.seams(s, px); gauges.looks(s, px); company.eggs(s, night); company.deals(s); } bits();
    abyss.draft(s, px); c.beginPath(); c.moveTo(0, s.top); c.lineTo(s.W, s.top); c.lineWidth = 1.5; c.strokeStyle = "#4a587c"; c.stroke(); rail(s, night); pump(c, s.W - 66, 44, b, v.drive, s.flow); if (grid){ for (const e of s.eyes) names(s, e); company.name(s); company.words(); } else for (const e of order) gauges.tag(s, e, px);
    // what is under it stays where it is, however near one is
    c.setTransform(v.k, 0, 0, v.k, 0, 0); gauges.strip(s, v.px, v.show, v.tools); base(); if (v.tale && !v.dream) telling(s, night); { const q = v.cam, room = q ? { x:q.x - s.W / q.z / 2, y:q.y - s.H / q.z / 2, w:s.W / q.z, h:s.bed / q.z } : { x:0, y:s.top, w:s.W, h:s.bed - s.top }, e = who(s, v.over) || order.filter(e => body(e).read > 0).sort((a, b) => body(b).read - body(a).read)[0]; if (e && e.mode !== "rise") gauges.read(s, e, px, room); }          // the numbers of one of them: the one pointed at, or the last that was tapped
    if (v.dream || ui.hint) dreaming(s, ui, night); if (ui.aim && !ui.hint && !v.dream) aim(ui.aim, s); if (ui.hint) pointer(s, ui.hint);
  }

  function live(s, dt, night, ui){
    const ease = (a, z, k) => a + (z - a) * (1 - exp(-k * dt)), b0 = inTurn(s), late = b0 > 57 && b0 < 66;
    // the surface: a row of springs. They are worked out in steps of their own, short enough not to run away when a frame is long
    for (let n = Math.ceil(dt * 120), q = dt / n * 6; n > 0; n--){ const h = v.h, w = v.hv; for (let i = 1; i < 79; i++) w[i] += ((h[i - 1] + h[i + 1] - 2 * h[i]) * 95 - h[i] * 14 - w[i] * 1.8) * q; for (let i = 1; i < 79; i++) h[i] = clamp(h[i] + w[i] * q, -22, 22); }
    // bubbles, from the horn and from whoever lets one go
    v.puff = (v.puff || 0) + dt * 13 * s.flow ** 2 * (1 + .8 * sin(v.drive * TAU * 2)); while (v.puff > 1){ v.puff--; if (v.bubbles.length < 90) v.bubbles.push(puff(s.horn + any(-20, 20), s.bed - 50, Math.random() < .16 ? any(7, 12) : any(2, 6.5))); }
    for (const q of v.bubbles){ const [cu, cv] = current(s, q.x, q.y); q.w += dt * 5; q.vx = ease(q.vx, cu * .7 + sin(q.w) * 14, 5); q.vy = ease(q.vy, cv * .5 - q.up, 5); q.x += q.vx * dt; q.y += q.vy * dt;
      for (const e of s.eyes){ const dx = q.x - e.x, dy = q.y - e.y, d = hypot(dx, dy) || 1; if (d < e.r + q.r){ q.x = e.x + dx / d * (e.r + q.r); q.y = e.y + dy / d * (e.r + q.r); } }
      if (q.y < s.top + 2){ q.dead = true; if (q.r > 4){ splash(q.x, q.r * .28, s); ring(q.x, s.top + 1, q.r * .5, q.r * 1.7, .28, "rgba(255,255,255,.6)", 1.6); if (q.r > 7 && v.onBubble) v.onBubble(q.x / s.W, q.r); } } }
    v.bubbles = v.bubbles.filter(q => !q.dead);
    for (const p of v.sparks){ p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= exp(-2.6 * dt); p.vy = p.vy * exp(-2.6 * dt) - 7 * dt; } v.sparks = v.sparks.filter(p => p.age < p.life); for (const r of v.rings) r.age += dt; v.rings = v.rings.filter(r => r.age < r.secs);

    for (const e of s.eyes){
      // (the one that gets out of the tank by itself has its hands full, and one can see in its eye how that goes)
      const b = body(e), mode = as(s, e), exit = e.mode === "one" && leaver(s), at = exit && exit.ids[0] === e.id ? (s.t - s.lab.exit.from) / BEAT : -1, f = at < 0 ? null : face(at), was = f && { lid:b.lid, low:b.low, pupil:b.pupil, sad:b.sad }, up = ["swim", "wind", "jet", "gulp", "rise"].includes(mode), hungry = mode !== "rise" && (e.energy < .3 && !e.adult || e.energy < .2), asleep = mode === "sleep" || mode === "egg", chase = mode === "wind" || mode === "jet", mine = v.dream && v.dream.id === e.id;
      b.r = ease(b.r, e.r, 3); b.pulsed += dt; b.pleased = max(0, b.pleased - dt); b.shake = max(0, (b.shake || 0) - dt); b.hunts = e.mode === "one" && HUNTS.includes(partOf(s, e)?.mode); b.label = max(0, b.label - dt); if (b.peek && (b.peek.t -= dt) <= 0 || !asleep) b.peek = null; b.read = max(0, (b.read || 0) - dt); if (b.says && (b.says.t += dt) > 1.1) b.says = null; if (b.gulp !== undefined && (b.gulp += dt) > .4) b.gulp = undefined; if (b.beads !== undefined && (b.beads += dt) > 1.3) b.beads = undefined; if (b.wrap !== undefined && b.wrap < 1) b.wrap = min(1, b.wrap + dt / 2.2); if (b.split !== undefined && (b.split += dt / 1.3) > 1) b.split = undefined;
      b.unfurl = ease(b.unfurl, mode === "egg" ? .3 : mode === "out" ? .6 : 1, mode === "emerge" ? 1.5 : 2.4);
      // it draws in fast and lets go slowly, the way a jellyfish does; and before a jet it opens wide
      const p = b.pulsed, hold = p < .13 ? soft(p / .13) : exp(-(p - .13) * 3.1), wind = mode === "wind" ? 1 : 0; b.wound = ease(b.wound, wind, 9); b.con = (b.push || 0) * hold - .42 * b.wound + (asleep ? .1 * sin(v.t * 1.5 + e.id) : 0);
      b.blink -= dt; if (b.blink < 0){ b.shut = .16; b.blink = any(2, 6); } b.shut = max(0, b.shut - dt);
      const lid = asleep ? (b.peek ? b.peek.lid : mine ? .97 : 1) : mode === "out" ? .94 : mode === "rise" ? .3 : mode === "emerge" ? .1 : mode === "cocoon" ? .97 : chase ? 0 : b.pleased > 0 ? .06 : hungry ? .46 : late ? .44 : e.look === "up" ? .06 : .2; b.lid = ease(b.lid, lid, asleep ? b.peek && b.peek.lid < .1 ? 14 : 5 : 11);
      b.bud = ease(b.bud, s.fam ? e.bud : 0, 3); b.low = ease(b.low, b.pleased > 0 || mode === "rise" ? .9 : e.look === "at" && up ? .35 : e.look === "you" && up && !hungry ? .5 : 0, 8); b.sad = ease(b.sad, mode === "out" ? .5 : hungry && up && !b.pleased ? .85 : e.mode === "one" && small(s, e)?.odd ? .75 : 0, 5); b.pupil = ease(b.pupil, b.gulp !== undefined ? 2.1 : chase ? 1.55 : 1 + .28 * night, b.gulp !== undefined ? 22 : 9);
      b.out = ease(b.out, e.look === "you" && up ? .96 : b.peek ? .22 : asleep ? .6 : e.look === "along" ? .24 : e.look === "at" ? .2 : .05, 7); b.beam = ease(b.beam, !up || e.look === "you" || b.pleased > 0 ? 0 : chase ? 1 : e.mode === "one" ? .26 : e.look === "along" ? .34 : e.look === "at" ? .12 : .78, 6); b.glow = ease(b.glow, (.05 + .3 * night) * e.energy + (b.pleased > 0 ? .55 : 0) + (mode === "rise" ? .9 : 0), 4);
      // squash, and back
      for (let n = Math.ceil(dt * 60), q = dt / n; n > 0; n--) for (const i of [0, 1]){ b.sv[i] += (-b.sq[i] * 210 - b.sv[i] * 11) * q; b.sq[i] = clamp(b.sq[i] + b.sv[i] * q, -.3, .3); }
      // what it is turning into: each page brings something of its own, and what it does most to eat is the biggest. (All of that grows like a spring, and in short steps too, or it would run away when the days go by fast on a slow phone)
      const has = grown(e, v.tale && v.tale.to === e.id && v.tale.t < 2.8 ? v.tale.page : null); for (let n = Math.ceil(dt * 30), q = dt / n; n > 0; n--) for (const w of WAYS){ const to = has.form[w]; b.fv[w] += ((to - b.form[w]) * 60 - b.fv[w] * 9) * q; b.form[w] = clamp(b.form[w] + b.fv[w] * q, 0, 1.2); }
      const friend = e.pages.find(p => p.kind === "friend"); if (friend) b.gifts.who = friend.o.cap; for (let n = Math.ceil(dt * 30), q = dt / n; n > 0; n--) for (const k of GIFTS){ const to = has.gifts[k]; b.gv[k] += ((to - b.gifts[k]) * 90 - b.gv[k] * 9) * q; b.gifts[k] = clamp(b.gifts[k] + b.gv[k] * q, 0, 1.25); }
      if (f) for (const k in f) b[k] = ease(was[k], f[k], 14); const n = min(4, max(1, Math.round(dt * 60))); if (company.within(s, e)) b.arms = null; else arms(s, e, b, n, at < 0 ? null : hands(s, exit, at));
    }
    // the feeder: its carriage follows the pointer, and its arm comes down to where you tapped
    const f = v.feeder; f.no = max(0, (f.no || 0) - dt); f.open = max(0, f.open - dt * 2.2);
    if (f.drop){ const d = f.drop; d.t += dt; const down = soft(d.t / .24), away = soft((d.t - .34) / .42); f.x = mix(d.x0, d.x, back(min(1, d.t / .2) * .999)); f.tip = mix(d.y0, d.y - s.top, down) * (1 - away); if (d.t > .76) f.drop = null; } else { f.tip = ease(f.tip, 0, 9); const w = cos(v.t * .23) * .3 + .45, to = ui.aim ? ui.aim.x : s.W * w; f.x = ease(f.x, clamp(to, 40, s.W - 120), ui.aim ? 7 : .8); }
  }

  /* The arms: each a chain of points that the water pulls at, pinned to the ball at one end. If it `holds` on to something it is pinned there too, and the water has no say in it */
  function arms(s, e, b, steps, holds = null){
    const sh = shapeOf(b.form), turn = e.a + PI / 2, ct = cos(turn), st = sin(turn), r = b.r; b.shape = sh;
    if (!b.arms){ b.arms = hang(r * .999, sh, v.t, turn).map(p => p.map((q, i) => q + (i % 2 ? e.y : e.x))); b.old = b.arms.map(p => [...p]); }
    const [cu, cv] = current(s, e.x, e.y), wu = cu / 60, wv = cv / 60;
    for (let n = 0; n < steps; n++) for (let i = 0; i < ARMS; i++){
      const p = b.arms[i], q = b.old[i], [a, x, y] = rootOf(sh, i, b.con), step = lengthOf(sh, i) * r / (NODES - 1) * b.unfurl; let dir = a * (1 + sh.fan) * (1 - .3 * max(0, b.con)), px = e.x + (x * ct - y * st) * r, py = e.y + (x * st + y * ct) * r; q[0] = p[0] = px; q[1] = p[1] = py; const F = holds && holds[i]; if (F && F.k > .02){ grip(p, q, px, py, F); continue; }
      for (let j = 1; j < NODES; j++){ const k = 2 * j, u = j / NODES, wag = sin(v.t * 2.1 - j * .72 + i * 1.3 + e.id) * .0034 * r * (v.calm ? .3 : 1); dir += Math.sign(a || .3) * sh.curl * u * 1.5; const lx = sin(dir), ly = cos(dir), dx = lx * ct - ly * st, dy = lx * st + ly * ct;
        let vx = (p[k] - q[k]) * .955, vy = (p[k + 1] - q[k + 1]) * .955; vx += (wu - vx) * .09; vy += (wv - vy) * .09 + .012; q[k] = p[k]; q[k + 1] = p[k + 1]; const hold = sh.stiff * (1 - u) ** 1.4 + .012; let nx = p[k] + vx + (px + dx * step - p[k]) * hold + dy * wag, ny = p[k + 1] + vy + (py + dy * step - p[k + 1]) * hold - dx * wag;
        if (ny > s.bed - 3) ny = s.bed - 3; const ex = nx - px, ey = ny - py, d = hypot(ex, ey) || 1; p[k] = px = px + ex / d * step; p[k + 1] = py = py + ey / d * step; }
    }
  }

  // from its root round the bend to where it holds on. And the one that has got hold of the post is wound round it
  const WOUND = [[-6, -5], [7, 1], [-7, 6], [6, 11]];
  function grip(p, q, x0, y0, F){ const n = F.post ? NODES - WOUND.length : NODES - 1; for (let j = 1; j < NODES; j++){ const u = min(1, j / n), w = 1 - u, k = 2 * j, [a, z] = j > n ? WOUND[j - n - 1] : [0, 0], X = w * w * x0 + 2 * w * u * F.kx + u * u * F.x + a, Y = w * w * y0 + 2 * w * u * F.ky + u * u * F.y + z; p[k] += (X - p[k]) * .38 * F.k; p[k + 1] += (Y - p[k + 1]) * .38 * F.k; q[k] = p[k]; q[k + 1] = p[k + 1]; } }

  function draw(s, e, night){
    const b = body(e), turn = turnTo(0, e.a + PI / 2); c.save(); c.translate(e.x + (b.shake > 0 ? 5 * b.shake * sin(v.t * 30) : 0), e.y);
    if (e.mode === "cocoon") cocoon(c, { r:b.r, cap:e.cap, t:v.t, turn:clamp(turn, -.5, .5), pages:e.pages, wrap:b.wrap ?? 1, night });
    if (e.mode !== "cocoon" || (b.wrap ?? 1) < .25){
      const grow = e.mode === "emerge" && b.split !== undefined ? back(min(1, b.split * 1.4)) : 1; if (grow < 1) c.scale(.55 + .45 * grow, .55 + .45 * grow);
      const jumpy = v.calm ? 0 : 1; creature(c, { cap:e.cap, iris:e.iris, mark:e.mark, bud:b.bud, old:e.old, r:b.r, t:v.t + e.id * 3, turn, gaze:b.peek ? Math.atan2(b.peek.y - e.y, b.peek.x - e.x) : e.g, out:b.out, lid:b.shut > 0 && b.lid < .9 ? max(b.lid, sin(b.shut / .16 * PI)) : b.lid, low:b.low, sad:b.sad, pupil:b.pupil, fx:e.mode === "wind" || e.mode === "jet" ? "star" : "", con:b.con, sq:[b.sq[0] * jumpy, b.sq[1] * jumpy], shape:b.shape, gifts:b.gifts, arms:b.arms && b.arms.map(p => p.map((q, i) => q - (i % 2 ? e.y : e.x))), night, glow:b.glow });
    }
    if (b.split !== undefined && e.mode === "emerge") cocoon(c, { r:b.r, cap:e.cap, t:v.t, pages:e.pages, open:max(.02, b.split), night }); c.restore();
    // the light it swallowed goes down its arms
    if (b.beads !== undefined && b.arms) for (let i = 0; i < ARMS; i++){ const u = b.beads / 1.1 - i * .03; if (u <= 0 || u >= 1) continue; const j = min(NODES - 2, floor(u * (NODES - 1))), k = u * (NODES - 1) - j, p = b.arms[i], x = mix(p[2 * j], p[2 * j + 2], k), y = mix(p[2 * j + 1], p[2 * j + 3], k), w = b.r * .3 * (1 - u * .6), g = c.createRadialGradient(x, y, 0, x, y, w); g.addColorStop(0, "rgba(255,244,170,.95)"); g.addColorStop(1, "rgba(255,226,120,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(x - w, y - w, 2 * w, 2 * w); c.globalCompositeOperation = "source-over"; }
    company.voice(s, e);
  }
  // what it can see: a faint light out of the eye, and a golden one when there is something to eat in it
  function beam(s, e, b, night){
    if (b.beam < .02) return; const far = range(s, e) + b.r - e.r, chase = e.mode === "wind" || e.mode === "jet" || b.hunts, x = e.x + cos(e.g) * b.r * .6, y = e.y + sin(e.g) * b.r * .6; c.save(); c.translate(x, y); c.rotate(e.g); c.globalCompositeOperation = "lighter"; const col = chase ? "255,214,90" : "225,246,255", a = b.beam * (.34 + .06 * night);
    for (const [w, k] of [[1, .5], [.6, .6]]){ const g = c.createLinearGradient(0, 0, far, 0); g.addColorStop(0, `rgba(${col},${a * k})`); g.addColorStop(.6, `rgba(${col},${a * k * .5})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(0, -b.r * .22); c.lineTo(far, -Math.tan(CONE * w) * far * .82); c.quadraticCurveTo(far * 1.08, 0, far, Math.tan(CONE * w) * far * .82); c.lineTo(0, b.r * .22); c.closePath(); c.fill(); } c.restore();
  }
  function rays(s, u, day, night){
    const { x, R } = place(s), k = u < .5 ? u * 2 : u * 2 - 1, sx = x - cos(k * PI) * R, power = u < .5 ? day * .15 : night * .1, col = u < .5 ? "255,246,196" : "176,204,255"; if (power < .01) return; c.save(); shoreClip(s); c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 6; i++){ const a = (i - 2.5) * .19 + .035 * sin(v.t * .4 + i * 1.9) + (s.W / 2 - sx) / s.W * .55, w = 13 + 9 * (i % 3), len = (s.bed - s.top) * 1.08, bx = sx + (i - 2.5) * 46, dx = Math.tan(a) * len, g = c.createLinearGradient(bx, s.top, bx + dx, s.top + len); g.addColorStop(0, `rgba(${col},${power * (.75 + .25 * sin(v.t * .7 + i * 2.3))})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(bx - w, s.top); c.lineTo(bx + w, s.top); c.lineTo(bx + dx + w * 3, s.top + len); c.lineTo(bx + dx - w * 3, s.top + len); c.closePath(); c.fill(); } c.restore();
  }
  const shoreClip = s => { c.beginPath(); c.rect(0, s.top - 2, s.W, s.H); c.clip(); };
  // pale lines under the surface, which go with the water
  function streaks(s, day){ v.slide = (v.slide || 0) - s.flow * .5; c.lineWidth = 3.4; for (let n = 0; n < 3; n++){ c.beginPath(); const y = s.top + 22 + n * 24; for (let x = -20; x <= s.W + 20; x += 14){ const q = y + 5 * sin((x - v.slide * (1 - n * .2)) * .022 + n * 1.9) + 2.4 * sin(x * .05 + v.t * .8 + n); c[x < 0 ? "moveTo" : "lineTo"](x, q); } c.strokeStyle = `rgba(226,248,255,${(.24 - n * .07) * (.4 + .6 * day)})`; c.stroke(); } }

  // ---- the floor: painted once, and again when one looks at it from nearer
  const lumps = (s, x) => s.bed + 3 * sin(x * .021) + 2.4 * sin(x * .057 + 1) - 2, ground = (c, s) => { c.moveTo(0, lumps(s, 0)); for (let x = 0; x <= s.W + 12; x += 12) c.lineTo(x, lumps(s, x)); c.lineTo(s.W, s.H); c.lineTo(0, s.H); c.closePath(); };
  function paintFloor(s, fine = 1){       // (`fine`: how many times as fine as the screen, for somebody who looks at it from near)
    const K = v.k * fine; floorArt.width = Math.round(canvas.width * fine); floorArt.height = Math.ceil((s.H - s.bed + 34) * K); v.fine = fine; v.deep = floorArt.height / K; const f = floorArt.getContext("2d"); f.setTransform(K, 0, 0, K, 0, floorArt.height - s.H * K); let r = 11; const rr = (a, b) => { r = (r * 16807) % 2147483647; return a + (b - a) * r / 2147483647; }; f.lineJoin = "round";
    f.beginPath(); ground(f, s); const g = f.createLinearGradient(0, s.bed, 0, s.H); g.addColorStop(0, "#e2bd86"); g.addColorStop(1, "#8a5a4a"); f.fillStyle = g; f.fill(); f.lineWidth = 3.4; f.strokeStyle = INK; f.stroke(); f.save(); f.clip();
    const tones = ["#c99a6a", "#e8cfa6", "#a87f86", "#8f8fae", "#d8a17a", "#b7aa9a"]; for (let i = 0; i < s.W / 6.5; i++){ const x = rr(0, s.W), y = rr(s.bed + 6, s.H + 4), k = rr(4, 11) * (.7 + .5 * (y - s.bed) / 60); f.beginPath(); f.ellipse(x, y, k, k * .72, rr(-.3, .3), 0, TAU); f.fillStyle = tones[floor(rr(0, 5.99))]; f.fill(); f.lineWidth = 1.7; f.strokeStyle = "rgba(40,24,48,.75)"; f.stroke(); f.beginPath(); f.arc(x - k * .3, y - k * .26, k * .2, 0, TAU); f.fillStyle = "rgba(255,255,255,.45)"; f.fill(); } f.restore();
    // two shells and a key that belongs to the clockwork
    for (const [x, k, col] of [[.27, 1, "#ff9f8a"], [.63, .8, "#ffd9a0"]]){ f.save(); f.translate(s.W * x, s.bed + 15); f.rotate(k - .8); f.scale(k, k); f.beginPath(); f.moveTo(0, 9); f.lineTo(-17, -5); for (let i = 0; i < 5; i++) f.quadraticCurveTo(-17 + 34 * (i + .5) / 5, -17 - 3 * sin((i + .5) / 5 * PI), -17 + 34 * (i + 1) / 5, -5 - 7 * sin((i + 1) / 5 * PI)); f.closePath(); f.fillStyle = col; f.fill(); f.lineWidth = 2.6; f.strokeStyle = INK; f.stroke(); f.lineWidth = 1.5; for (const q of [-.6, -.2, .2, .6]){ f.beginPath(); f.moveTo(0, 8); f.lineTo(q * 17, -9); f.stroke(); } f.restore(); }
    f.save(); f.translate(s.W * .45, s.bed + 26); f.rotate(-.35); for (const [w, col] of [[8, INK], [4, "#e8b84c"]]){ f.lineWidth = w; f.strokeStyle = col; f.beginPath(); f.arc(-14, 0, 6.5, 0, TAU); f.arc(-26, 0, 0, 0, 0); f.moveTo(-7, 0); f.lineTo(18, 0); f.moveTo(12, 0); f.lineTo(12, 7); f.moveTo(18, 0); f.lineTo(18, 8); f.stroke(); } f.restore();
  }
  function plant(s){ const w = s.W, tall = min(250, (s.bed - s.top) * .5); return [[.045, 1, 5], [.085, .72, 4], [.16, .5, 3], [.34, .34, 2], [.57, .42, 3], [.79, .55, 3]].map(([x, h, n], i) => ({ x:x * w, h:h * tall, n, kind:i % 2, front:false, i })).concat([{ x:.012 * w, h:.52 * tall, n:3, kind:1, front:true, i:7 }, { x:.7 * w, h:.2 * tall, n:4, kind:1, front:true, i:8 }]); }
  function weed(s, p, day){                // ribbons that lean with the water, and stand up when it is still
    const y0 = lumps(s, p.x) + (p.front ? 20 : 6); for (let k = 0; k < p.n; k++){ const x0 = p.x + (k - (p.n - 1) / 2) * 11, h = p.h * (1 - .16 * ((k * 7 + p.i) % 4)), n = 8, L = [], R = []; let x = x0, y = y0, a = (k - (p.n - 1) / 2) * .07; for (let j = 0; j <= n; j++){ const u = j / n, w = (p.kind ? 5.6 : 8.4) * (1 - u ** 2.2) * (p.kind ? 1 : 1 + .28 * sin(j * 2.6 + v.t * .3)) + .6; L.push([x - cos(a) * w, y - sin(a) * w]); R.push([x + cos(a) * w, y + sin(a) * w]); const [cu] = current(s, clamp(x, 20, s.W - 20), y); a += (cu * .0016 + .05 * sin(v.t * 1.1 - j * .6 + k + p.i)) * (.4 + u); x += sin(a) * h / n; y -= cos(a) * h / n; }
      c.beginPath(); c.moveTo(...L[0]); for (let j = 1; j <= n; j++) c.quadraticCurveTo(...L[j - 1], (L[j - 1][0] + L[j][0]) / 2, (L[j - 1][1] + L[j][1]) / 2); for (let j = n; j > 0; j--) c.quadraticCurveTo(...R[j], (R[j - 1][0] + R[j][0]) / 2, (R[j - 1][1] + R[j][1]) / 2); c.lineTo(...R[0]); c.closePath(); const d = .35 + .65 * day, col = p.kind ? [70, 168, 118] : [150, 88, 128]; c.fillStyle = `rgb(${col.map((q, i) => (q * (p.front ? 1 : .82) * d + [8, 14, 60][i] * (1 - d)) | 0).join(",")})`; c.fill(); c.lineWidth = p.front ? 2.8 : 2; c.strokeStyle = p.front ? INK : "rgba(16,24,58,.8)"; c.stroke(); }
  }
  function bits(){ for (const r of v.rings){ const u = r.age / r.secs, q = 1 - (1 - u) ** 2; c.globalAlpha = 1 - u; c.beginPath(); c.arc(r.x, r.y, mix(r.from, r.to, q), 0, TAU); c.lineWidth = r.w * (1 - .6 * u); c.strokeStyle = r.col; c.stroke(); } for (const p of v.sparks){ const u = p.age / p.life; c.globalAlpha = 1 - u * u; c.fillStyle = p.col; c.save(); c.translate(p.x, p.y); if (p.love) heart(c, p.size * 1.5 * (1 - .3 * u)); else { c.rotate(p.age * 3 + p.size); star(c, 4, p.size * 2.1 * (1 - .5 * u), p.size * .8 * (1 - .5 * u)); } c.fill(); if (p.love){ c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); } c.restore(); } c.globalAlpha = 1; }

  // ---- above the water
  function rail(s, night){
    const f = v.feeder, y = 34, shake = f.no ? sin(f.no * 60) * 4 : 0, x = f.x + shake; c.beginPath(); c.moveTo(-5, y); c.lineTo(s.W - 104, y); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4.6; c.strokeStyle = "#d9a441"; c.stroke(); c.beginPath(); c.moveTo(-5, y - 1.4); c.lineTo(s.W - 104, y - 1.4); c.lineWidth = 1.2; c.strokeStyle = "#fff0b8"; c.stroke();
    // the arm, in three lengths that slide out of one another
    const from = y + 34, tip = max(from + 12, s.top + f.tip - 13 + (f.tip < 4 ? -22 : 0)), len = tip - from; for (const [a, z, w, col] of [[0, .36, 11, "#b98132"], [.3, .7, 8, "#d9a441"], [.64, 1, 5, "#ffe08a"]]){ c.beginPath(); c.moveTo(x, from + len * a); c.lineTo(x, from + len * z); c.lineWidth = w + 4; c.strokeStyle = INK; c.stroke(); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
    for (const q of [-1, 1]){ c.save(); c.translate(x, tip); c.rotate(q * (-.25 - .75 * f.open)); c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(q * 10, 4, q * 3, 13); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = "#ffe08a"; c.stroke(); c.restore(); } if (f.drop && f.drop.t < .24) light(c, x, tip + 9, CRUMB * .9, v.t, 1);
    for (const q of [-13, 13]){ c.beginPath(); c.arc(x + q, y - 5, 6.5, 0, TAU); c.fillStyle = "#b5432e"; c.fill(); c.lineWidth = 2.8; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(x + q, y - 5, 1.8, 0, TAU); c.fillStyle = "#ffe08a"; c.fill(); }
    // a glass with the lights that are left
    c.beginPath(); c.roundRect(x - 25, y + 2, 50, 34, 13); c.fillStyle = `rgba(${night > .5 ? "70,80,140" : "214,240,250"},.55)`; c.fill(); v.have = v.have || []; for (let i = 0; i < HOLDS; i++){ const on = i < s.feeder.have; v.have[i] = (v.have[i] ?? 1) + ((on ? 1 : 0) - (v.have[i] ?? 1)) * .2; const px = x - 14 + i * 14, py = y + 19; c.beginPath(); c.arc(px, py, 4.6, 0, TAU); c.strokeStyle = "rgba(60,40,30,.5)"; c.lineWidth = 1.6; c.stroke(); if (v.have[i] > .05) light(c, px, py, 5.2, v.t + i, v.have[i] * .92); }
    c.beginPath(); c.roundRect(x - 25, y + 2, 50, 34, 13); c.lineWidth = 3.4; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(x - 17, y + 9); c.quadraticCurveTo(x - 19, y + 17, x - 17, y + 25); c.lineWidth = 2.6; c.strokeStyle = "rgba(255,255,255,.85)"; c.stroke();
  }
  function glass(s, day){
    const q = v.cam, out = q ? q.out : 0; if (!out) for (const [x, d] of [[0, 1], [s.W, -1]]){ const g = c.createLinearGradient(x, 0, x + d * s.wall, 0); g.addColorStop(0, "rgba(226,246,255,.5)"); g.addColorStop(.5, "rgba(226,246,255,.14)"); g.addColorStop(1, "rgba(226,246,255,.4)"); c.fillStyle = g; c.fillRect(d > 0 ? 0 : s.W - s.wall, 0, s.wall, s.H); }
    c.save(); c.globalAlpha = (.07 + .05 * day) * (1 - out); c.fillStyle = "#fff"; for (const [x, w] of [[.1, 34], [.165, 12]]){ c.beginPath(); c.moveTo(s.W * x + 90, 0); c.lineTo(s.W * x + 90 + w, 0); c.lineTo(s.W * x + w - 80, s.H); c.lineTo(s.W * x - 80, s.H); c.closePath(); c.fill(); } c.restore();
    const g = c.createRadialGradient(s.W / 2, s.H * .48, min(s.W, s.H) * .42, s.W / 2, s.H * .5, hypot(s.W, s.H) * .56); g.addColorStop(0, "rgba(6,6,30,0)"); g.addColorStop(1, "rgba(6,6,30,.5)"); c.setTransform(v.k, 0, 0, v.k, 0, 0); c.fillStyle = g; c.fillRect(0, 0, s.W, s.H + 1); base();
  }
  function text(t, x, y, k, a = 1, col = "#fff3d6"){ if (v.big) k *= 1.6; if (v.cam) k /= v.cam.z; c.save(); c.globalAlpha = a; c.font = `700 ${k}px ${FONT}`; c.textAlign = "center"; c.lineJoin = "round"; c.lineWidth = k * .26; c.strokeStyle = INK; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y); c.restore(); }
  function names(s, e){ const b = body(e); if (b.peek && b.peek.ask) text("?", e.x + b.r * 1.1, e.y - b.r * 1.3 + 2 * sin(v.t * 6), 27 * back(min(1, (b.peek.all - b.peek.t) * 4)) * min(1, b.peek.t * 5), 1, "#fff6c8"); if (b.label > 0){ const y = e.y - b.r * (e.mode === "emerge" ? 2.5 : 1.5 + .75 * max(b.form.up, b.form.along, b.gifts.ride * .5)) - 8; text(e.name, clamp(e.x, 50, s.W - 50), max(s.top + 20, y), 19, min(1, b.label * 2), PAINT[e.cap].light); } }
  // somebody who has gone up, in the sky: a star of its own colour, with its eye in it
  const starOf = (x, y, r, g, a) => { c.save(); c.translate(x, y); c.globalAlpha = a; const h = c.createRadialGradient(0, 0, 0, 0, 0, r * 3); h.addColorStop(0, `rgba(${PAINT[g.cap].glow},.5)`); h.addColorStop(1, `rgba(${PAINT[g.cap].glow},0)`); c.globalCompositeOperation = "lighter"; c.fillStyle = h; c.fillRect(-r * 3, -r * 3, r * 6, r * 6); c.globalCompositeOperation = "source-over"; star(c, 5, r * 1.5, r * .72, UP + .1 * sin(v.t * .6 + g.id)); c.fillStyle = PAINT[g.cap].light; c.fill(); c.beginPath(); c.arc(0, 0, r * .46, 0, TAU); c.fillStyle = PAINT[g.iris].iris[2]; c.fill(); c.restore(); }; v.starOf = starOf;
  function glowing(e, night){ const r = e.r * 3.4, h = c.createRadialGradient(e.x, e.y, 0, e.x, e.y, r); h.addColorStop(0, "rgba(255,240,180,.8)"); h.addColorStop(1, "rgba(255,226,120,0)"); c.globalCompositeOperation = "lighter"; c.fillStyle = h; c.fillRect(e.x - r, e.y - r, 2 * r, 2 * r); c.globalCompositeOperation = "source-over"; if (Math.random() < .5) v.sparks.push({ x:e.x + any(-1, 1) * e.r, y:e.y + e.r, vx:any(-12, 12), vy:any(10, 40), life:any(.6, 1.2), age:0, col:"#fff0a8", size:any(1.6, 3) }); }
  function snow(s, day){ const k = (v.look.now === "winter" ? v.look.k : 0) + (v.look.old === "winter" ? 1 - v.look.k : 0); if (k < .02) return; c.save(); c.globalAlpha = k * (.45 + .5 * day); c.beginPath(); for (let x = 0; x <= s.W + 12; x += 12) c[x ? "lineTo" : "moveTo"](x, lumps(s, x) + 1); for (let x = s.W + 12; x >= 0; x -= 12) c.lineTo(x, lumps(s, x) + 15 + 6 * sin(x * .045) + 3 * sin(x * .13)); c.closePath(); c.fillStyle = "#f2f8ff"; c.fill(); c.lineWidth = 2.4; c.strokeStyle = "rgba(60,80,120,.6)"; c.stroke(); c.restore(); }
  // a parent tells its child a story: the bubble grows over the one, and goes into the other
  function telling(s, night){
    const d = v.tale, a = who(s, d.from), z = who(s, d.to); if (!a || !z) return; const k = max(0, back(min(1, d.t / .4))), into = soft((d.t - 2.45) / .5), D0 = min(70, s.W * .15), X = clamp(a.x + (a.x < z.x ? -.9 : .9) * D0, D0 + 8, s.W - D0 - 8), up = a.y - a.r * 1.7 - D0 > s.top + 4, Y = up ? a.y - a.r * 1.7 - D0 : min(s.bed - D0 - 4, a.y + a.r * 2.4 + D0), x = mix(X, z.x, into), y = mix(Y, z.y, into), D = D0 * k * (1 - .86 * into); if (d.t > 2.98) return;
    for (const f of [.3, .62]) if (into < .02) bubble(c, mix(a.x, X, f), mix(a.y + (up ? -a.r : a.r) * .9, Y + (up ? D0 : -D0) * .9, f), 4 + 5 * f, .95 * k);
    c.save(); c.translate(x, y); c.save(); c.beginPath(); c.arc(0, 0, D, 0, TAU); c.clip(); c.scale(D / D0, D / D0); dream(c, D0, d.page, v.looks(s), d.t); c.restore(); c.beginPath(); c.arc(0, 0, D, 0, TAU); c.lineWidth = 4.5; c.strokeStyle = pagePaint(d.page); c.stroke(); c.lineWidth = 2; c.strokeStyle = "rgba(255,255,255,.95)"; c.stroke(); c.restore(); if (d.t > 2.8 && !d.done){ d.done = true; ring(z.x, z.y, z.r, z.r * 3.6, .8, pagePaint(d.page), 5); spark(z.x, z.y, 12, pagePaint(d.page), 110, 3); squeeze(body(z), PI / 2, 4); }
  }
  // a ring where the light would be let go
  function aim(a, s){ c.save(); c.translate(a.x, clamp(a.y, s.top + 14, s.bed - 9)); c.rotate(v.t * .6); c.setLineDash([5, 5]); c.beginPath(); c.arc(0, 0, 13, 0, TAU); c.lineWidth = 2; c.strokeStyle = s.feeder.have ? "rgba(255,236,150,.85)" : "rgba(255,255,255,.3)"; c.stroke(); c.restore(); }
  // the first time, the tank waits and shows where to tap
  function pointer(s, h){ const u = (v.wait = (v.wait || 0) + .016) % 1.2 / 1.2, near = !!h.r; for (const q of [u, (u + .5) % 1]){ c.beginPath(); c.arc(h.x, h.y, (near ? h.r - 2 : 14) + 30 * q, 0, TAU); c.lineWidth = 9 * (1 - q) + 2; c.strokeStyle = `rgba(23,20,43,${.8 * (1 - q)})`; c.stroke(); c.lineWidth = 5 * (1 - q) + 1; c.strokeStyle = `rgba(255,226,110,${1 - q})`; c.stroke(); } const hop = 3 * sin(v.wait * 5.2); if (near) return text("Tap", h.x, (h.y - h.r - 50 > s.top + 20 ? h.y - h.r - 40 : h.y + h.r + 70) + hop, 30, 1, "#ffe27a"); light(c, h.x, h.y, CRUMB * 1.1, v.wait * 2, .9 + .15 * sin(v.wait * 5)); const over = h.y - s.top < 90 || h.way === "down"; text("Tap", h.x, h.y + (over ? 68 : -46) + hop, 30, 1, "#ffe27a"); }

  // ---- the night: the tank goes dim, and one of them dreams
  function dreaming(s, ui, night){
    const d = v.dream, e = who(s, d ? d.id : ui.hint.id), n = d ? d.t / BEAT : 0, k = d ? back(min(1, n / 1.4)) * (1 - soft((n - GROW + .5) / .9)) : 1, dim = d ? min(1, n / 1.2) * (1 - soft((n - SLOT + 1.2) / 1.2)) : 1; c.fillStyle = `rgba(6,7,34,${(d ? .42 : .3) * dim})`; c.fillRect(0, 0, s.W, s.H); if (!d) beam(s, e, body(e), 1); if (!d && ui.hint.way === "elder") pier.elders(s, night); if (v.show === "dials") gauges.dial(s, e, body(e), v.px); else if (company.within(s, e)){ const b = small(s, e); if (b) company.others(s, night, b.mode === "go", b); else company.draw(s, night); } else draw(s, e, night); if (!d || k <= .001 || !d.page) return;
    const [X, Y] = d.all && company.is(s) ? company.eggAt(s, d.egg) : [e.x, e.y], into = soft((n - GROW + .6) / .9), x = mix(d.x, X, into), y = mix(d.y, Y, into), D = d.D * k;
    // small bubbles lead from its head all the way to the dream, however far that is: so one can see whose dream it is
    const hx = e.x, hy = e.y - body(e).r * .3, far = Math.hypot(x - hx, y - hy) || 1, from = body(e).r + 14, way = max(0, far - d.D - 22 - from); d.dots ||= clamp(Math.round(way / 80) + 1, 2, 7);
    for (let i = 0; i < d.dots; i++){ const f = i / (d.dots - 1), u = (from + way * f) / far, q = back(clamp(n * 1.6 - f, 0, 1)) * (1 - into); if (q > 0) bubble(c, mix(hx, x, u) + 4 * sin(v.t * 1.4 + i), mix(hy, y, u) + 4 * cos(v.t * 1.7 + i), (4.5 + 10.5 * f) * q, .95); }
    c.save(); c.translate(x, y + 4 * sin(v.t * 1.2)); c.save(); c.beginPath(); c.arc(0, 0, D, 0, TAU); c.clip(); c.scale(k, k); dream(c, d.D, d.page, v.looks(s), d.t); c.restore(); const g = c.createRadialGradient(-D * .3, -D * .34, D * .2, 0, 0, D); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.82, "rgba(226,240,255,.06)"); g.addColorStop(1, "rgba(226,240,255,.55)"); c.beginPath(); c.arc(0, 0, D, 0, TAU); c.fillStyle = g; c.fill(); c.lineWidth = 5; c.strokeStyle = "rgba(235,248,255,.95)"; c.stroke(); c.beginPath(); c.arc(0, 0, D * .86, 3.5, 4.35); c.lineWidth = D * .055; c.strokeStyle = "rgba(255,255,255,.8)"; c.stroke(); c.restore();
  }
  return v;
}
