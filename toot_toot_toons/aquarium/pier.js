// The dock, drawn: how it came, who lives under it, and where it leads. What there is to see is in the tank's own state (dock.mjs).
// Here is only how it looks, and nothing that happens depends on it.
//
// `back` is what is behind those who swim, and `front` what is before them. Outside there is the sea, and one Eyequarium after the
// other stands in it, up to its rim. That is to be seen only while somebody is on the way through it: then the camera goes along
// (`camera`), `abroad` draws the world behind the tank, and in the end it comes back to the five eggs.
//
// And there is the bubble that a great one is drawn to. How big it is, is in the tank's state as well. What one can see in it is the tank next door.
import { INK, PAINT, bubble, creature, light, shapeOf } from "./art.js"; import { dayLight, place, pump, skyAt, tint } from "./machine.js"; import { glow } from "./great.js"; import { portrait } from "./company.js";
import { BEAT, CRUMB, beatOf, current, dayOf, inTurn } from "./sim.mjs"; import { elders } from "./deep.mjs"; import { ALL, CLIMB, CRAWL, FAR, HOME, REACH, draws, hangs, on, pier, sewn, way } from "./dock.mjs";
const TAU = Math.PI * 2, { sin, cos, abs, min, max, hypot, floor, exp, log, sqrt, atan2, PI } = Math, mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, back = u => { u = clamp(u, 0, 1) - 1; return 1 + 2.7 * u ** 3 + 1.7 * u * u; }, any = (a, b) => a + (b - a) * Math.random();
const RIM = 84, SEA = 100, PLANK = 17, WOOD = ["#d99a5b", "#e6ac6c", "#cf8f50", "#dda262"], BEAM = "#7a4526", BRASS = "#d9a441", PALE = "#ffe08a", TEAL = "#3c8f9c", STAYS = 7.5;          // STAYS: for how many beats the camera is still out there when it has arrived
const flat = (c, fill, w = 3) => { if (fill){ c.fillStyle = fill; c.fill(); } c.lineWidth = w; c.strokeStyle = INK; c.stroke(); }, hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), blend = (a, b, k) => { a = hex(a); b = hex(b); return `rgb(${a.map((q, i) => Math.round(mix(q, b[i], k))).join(",")})`; };

/* ---- what it is made of ---- */
// planks, seen a little from above, and the beam under them. `nail` is where the first plank begins
function deck(c, x1, x2, y, nail = x1){
  c.lineJoin = c.lineCap = "round"; c.beginPath(); c.roundRect(x1 - 4, y + 2, x2 - x1 + 8, 11, 4); flat(c, BEAM); const top = () => { c.beginPath(); c.moveTo(x1 + 1, y - 7); c.lineTo(x2 + 1, y - 7); c.lineTo(x2 - 3, y + 4.5); c.lineTo(x1 - 3, y + 4.5); c.closePath(); };
  c.save(); top(); c.clip(); for (let i = floor((x1 - nail) / PLANK) - 1, x; (x = nail + i * PLANK) < x2 + 6; i++){ c.beginPath(); c.moveTo(x + 4, y - 9); c.lineTo(x + PLANK + 4, y - 9); c.lineTo(x + PLANK, y + 6); c.lineTo(x, y + 6); c.closePath(); c.fillStyle = WOOD[(i % 4 + 4) % 4]; c.fill(); c.lineWidth = 1.5; c.strokeStyle = "rgba(58,30,16,.75)"; c.stroke(); c.fillStyle = "rgba(255,240,205,.5)"; c.fillRect(x + 5, y - 6.4, PLANK - 4, 1.8); } c.restore(); top(); flat(c, null);
}
function barrel(c, x, y, a = 0, k = 1){ c.save(); c.translate(x, y); c.rotate(a); c.scale(k, k); c.beginPath(); c.moveTo(-23, -10); c.quadraticCurveTo(0, -15, 23, -10); c.quadraticCurveTo(28, 0, 23, 10); c.quadraticCurveTo(0, 15, -23, 10); c.quadraticCurveTo(-28, 0, -23, -10); c.closePath(); c.save(); c.clip(); c.fillStyle = TEAL; c.fill(); c.fillStyle = "rgba(255,255,255,.28)"; c.fillRect(-28, -10, 56, 5); c.fillStyle = "rgba(20,20,60,.25)"; c.fillRect(-28, 5, 56, 12); for (const q of [-13, 13]){ c.fillStyle = BRASS; c.fillRect(q - 2.6, -16, 5.2, 32); c.fillStyle = INK; c.fillRect(q - 3.6, -16, 1.4, 32); c.fillRect(q + 2.2, -16, 1.4, 32); } c.restore(); flat(c, null, 3); c.restore(); }
function post(c, x, y, h){ c.beginPath(); c.roundRect(x - 4.5, y - h, 9, h + 9, 2.5); flat(c, "#a8683a", 2.8); c.beginPath(); c.roundRect(x - 6.5, y - h - 4, 13, 6, 3); flat(c, WOOD[1], 2.6); }
// a lantern that hangs at x, y. `lit` is how brightly it burns
export function lamp(c, x, y, lit, t, k = 1){
  c.save(); c.translate(x, y); c.rotate(.07 * sin(t * 1.4 + x)); c.scale(k, k); c.lineJoin = c.lineCap = "round"; c.beginPath(); c.arc(0, 3, 3, 0, TAU); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); if (lit > .02){ glow(c, 0, 16, 74 * (1 + .04 * sin(t * 7 + x)), .62 * lit); glow(c, 0, 16, 22, .8 * lit); }
  c.beginPath(); c.roundRect(-7, 9, 14, 14, 3); flat(c, lit > .02 ? blend("#7d86a8", "#ffe89a", min(1, .3 + lit)) : "#aebad0", 2.6); c.beginPath(); c.moveTo(-9, 10); c.lineTo(0, 4); c.lineTo(9, 10); c.closePath(); flat(c, BRASS, 2.4); c.beginPath(); c.roundRect(-8, 21, 16, 4, 2); flat(c, BRASS, 2.2); if (lit > .02){ c.beginPath(); c.moveTo(0, 12); c.quadraticCurveTo(4.4, 17, 0, 20.5); c.quadraticCurveTo(-4.4, 17, 0, 12); c.fillStyle = "#ff9d3a"; c.fill(); } c.restore();
}
// a board that says where it goes, in pictures: an Eyequarium, with somebody in it
function sign(c, x, y){
  c.lineJoin = c.lineCap = "round"; c.beginPath(); c.roundRect(x - 3.4, y - 30, 6.8, 36, 2); flat(c, "#a8683a", 2.4); c.save(); c.translate(x, y - 32); c.rotate(-.05); c.beginPath(); c.moveTo(-23, -11.5); c.lineTo(17, -11.5); c.lineTo(29, 0); c.lineTo(17, 11.5); c.lineTo(-23, 11.5); c.closePath(); flat(c, "#f0c088", 2.8);
  c.beginPath(); c.roundRect(-14, -7.5, 24, 15, 2.5); flat(c, "#8fd6ea", 2); c.beginPath(); c.moveTo(-14, -3.6); c.lineTo(10, -3.6); c.lineWidth = 1.3; c.strokeStyle = "#fff"; c.stroke(); c.beginPath(); c.arc(-2, 2, 4.2, 0, TAU); flat(c, "#fffdf4", 1.5); c.beginPath(); c.arc(-.8, 2, 1.9, 0, TAU); c.fillStyle = INK; c.fill(); for (const q of [-19, 15]){ c.beginPath(); c.arc(q, q > 0 ? 0 : -7, 1.4, 0, TAU); c.fillStyle = BEAM; c.fill(); } c.restore();
}
function ladder(c, x, y, deep){ for (const [w, col] of [[7.4, INK], [3.6, "#b9763f"]]){ c.lineCap = "round"; c.lineWidth = w; c.strokeStyle = col; c.beginPath(); for (const q of [-9, 9]){ c.moveTo(x + q, y - 5); c.lineTo(x + q, y + deep); } c.stroke(); c.lineWidth = w * .82; c.beginPath(); for (let q = y + 21; q < y + deep - 3; q += 11){ c.moveTo(x - 9, q); c.lineTo(x + 9, q); } c.stroke(); } }
// little flags along the beam, one for each great one that went this way, in the colours of those it was made of
function flags(c, s, x1, x2, y, t){
  const list = s.great.filter(g => g.over && !g.here).slice(-6); if (!list.length) return; const at = u => [mix(x1, x2, u), y + 7 * sin(u * PI)]; c.beginPath(); for (let i = 0; i <= 12; i++) c[i ? "lineTo" : "moveTo"](...at(i / 12)); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
  list.forEach((g, i) => { const [x, z] = at((i + .5) / max(3, list.length)), caps = [...new Set(g.ids.map(id => (s.gone.find(e => e.id === id) || { cap:0 }).cap))].slice(0, 5), w = 19, a = .12 * sin(t * 1.7 + i * 1.3); c.save(); c.translate(x, z); c.rotate(a); const flag = () => { c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(w / 2, 0); c.lineTo(0, 23); c.closePath(); }; flag(); c.save(); c.clip(); caps.forEach((q, k) => { c.fillStyle = PAINT[q].skin; c.fillRect(-w / 2 + w * k / caps.length, 0, w / caps.length + .5, 24); }); c.restore(); flag(); flat(c, null, 2.2); c.restore(); });
}
/* One of the glimmers. `k` is how much it shows of itself: at 0 there is a bubble, and something in it that gleams like a light. It is
   the lamp that it carries on its head. At 1 there is somebody */
function glimmer(c, x, y, r, t, { k = 1, bare = false, look = 0, oh = false } = {}){
  c.save(); c.translate(x, y); c.lineJoin = c.lineCap = "round"; const q = r * .56, a = .13 + .87 * k, lx = mix(0, r * .42, k), ly = mix(0, -r * .5, k), dx = cos(look) * q * .16, dy = sin(look) * q * .14;
  c.save(); c.globalAlpha = a; c.translate(-r * .1 * k, r * .16 * k); c.rotate(.12 * sin(t * 3)); for (const e of [-1, 1]){ const up = k * (oh ? 1 : e > 0 ? .75 + .4 * sin(t * 9) : 0); c.beginPath(); c.moveTo(e * q * .8, q * .1); c.quadraticCurveTo(e * q * 1.5, q * .2, e * q * 1.6, q * (.5 - 1.3 * up)); c.lineWidth = q * .5; c.strokeStyle = INK; c.stroke(); c.lineWidth = q * .24; c.strokeStyle = "#bff3df"; c.stroke(); }
  c.beginPath(); c.moveTo(0, -q * 1.1); c.bezierCurveTo(q * .9, -q * 1.1, q * 1.15, q * .5, q * .8, q * .95); for (const e of [.4, 0, -.4]) c.quadraticCurveTo(q * (e + .2), q * .62, q * e * 1.0, q * 1.02); c.bezierCurveTo(-q * 1.15, q * .5, -q * .9, -q * 1.1, 0, -q * 1.1); c.closePath(); flat(c, "#d8fbec", max(1.3, r * .15));
  c.fillStyle = INK; for (const e of [-1, 1]){ c.beginPath(); c.ellipse(e * q * .36 + dx, -q * .16 + dy, q * .17, q * .24, 0, 0, TAU); c.fill(); } c.fillStyle = "#fff"; for (const e of [-1, 1]){ c.beginPath(); c.arc(e * q * .36 + dx - q * .05, -q * .25 + dy, q * .07, 0, TAU); c.fill(); } c.fillStyle = "rgba(255,120,150,.55)"; for (const e of [-1, 1]){ c.beginPath(); c.arc(e * q * .62, q * .2, q * .16, 0, TAU); c.fill(); }
  c.beginPath(); if (oh) c.ellipse(dx, q * .34, q * .15, q * .2, 0, 0, TAU); else c.arc(dx, q * .12, q * .26, .35, PI - .35); c.lineWidth = max(1, q * .13); c.strokeStyle = INK; c.stroke(); c.restore();
  if (k > .04){ c.globalAlpha = k; c.beginPath(); c.moveTo(-r * .1, -q * .8); c.quadraticCurveTo(r * .05, -r * 1.0, lx, ly); c.lineWidth = max(1.6, r * .15); c.strokeStyle = INK; c.stroke(); c.globalAlpha = 1; }
  light(c, lx, ly, CRUMB * mix(1, .5, k), t, 1); if (!bare){ const w = r * (1 + .03 * sin(t * 4)); c.beginPath(); c.arc(0, 0, w, 0, TAU); c.fillStyle = `rgba(190,240,255,${.08 + .06 * k})`; c.fill(); c.lineWidth = 1.7; c.strokeStyle = `rgba(232,250,255,${.62 + .3 * k})`; c.stroke(); c.beginPath(); c.arc(0, 0, w * .74, 3.5, 4.4); c.lineWidth = 1.9; c.strokeStyle = "rgba(255,255,255,.85)"; c.stroke(); } c.restore();
}

/* ---- where the bubbles lie that make up the foam, from the middle outwards; and in which of them somebody lives ---- */
const FOAM = Array.from({ length:25 }, (_, i) => { const a = i * 2.4 + .5, q = sqrt(i + .3) * 10.8, door = [1, 4, 8, 13, 18].indexOf(i); return { x:cos(a) * q * 1.34, y:sin(a) * q * .8, r:door >= 0 ? 14.5 : 6 + (i * 37 % 11) * .55, door, i }; }).sort((a, b) => (a.door >= 0) - (b.door >= 0) || a.i - b.i);

// a rowing boat, for this is a boat dock. Somebody has left a lantern in it
function boat(c, x, y, t, lit){
  c.save(); c.translate(x, y + 1.6 * sin(t * 1.1)); c.rotate(.035 * sin(t * .9)); c.lineJoin = c.lineCap = "round"; for (const [w, col] of [[6.4, INK], [3, "#d9b98a"]]){ c.beginPath(); c.moveTo(18, -9); c.lineTo(52, -31); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } lamp(c, -34, -36, lit, t, .8); for (const [w, col] of [[5.6, INK], [2.4, "#a8683a"]]){ c.beginPath(); c.moveTo(-34, -8); c.lineTo(-34, -36); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
  c.beginPath(); c.moveTo(-54, -14); c.quadraticCurveTo(0, -5, 56, -16); c.quadraticCurveTo(46, 13, 26, 14); c.lineTo(-28, 14); c.quadraticCurveTo(-47, 12, -54, -14); c.closePath(); flat(c, "#c8452f", 3.2); c.beginPath(); c.moveTo(-51, -7); c.quadraticCurveTo(0, 2, 52, -9); c.lineWidth = 3.4; c.strokeStyle = "#fff0d0"; c.stroke(); c.beginPath(); c.moveTo(-54, -14); c.quadraticCurveTo(0, -5, 56, -16); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = "#e6ac6c"; c.stroke(); c.restore();
}

export function makePier(c, v, { spark, ring, puff, splash, text, far, floorArt }){
  const haze = (x, y, w, a, col = "150,190,255") => { const g = c.createRadialGradient(x, y, 0, x, y, w); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.45, `rgba(${col},${a * .42})`); g.addColorStop(1, `rgba(${col},0)`); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(x - w, y - w, 2 * w, 2 * w); c.globalCompositeOperation = "source-over"; };
  const me = {}; let P; me.clear = () => { P = { dust:[], drops:[], nail:null, knock:0, saw:0, blow:[], hook:null, rope:null, jolt:0, dip:0, dv:0, foam:-1, big:0, there:null, want:0, blown:0, sawn:0, R:0, faces:new Map(), folk:null }; }; me.clear();
  const wave = s => { let q = 0; for (let i = 58; i < 76; i++) q += v.h[i]; return q / 18; }, sway = s => {          // how far it is from its place just now. It falls, goes under, comes up again and rocks
    const d = s.dock; if (!d) return null; if (d.fell === null){ const u = (beatOf(s) - d.from - 31.45) / .55; return u < 0 ? null : { y:-430 * (1 - u * u), a:-.09 * (1 - u) }; } const t = s.t - d.fell, e = exp(-1.55 * t); return { y:(e > .004 ? 44 * e * sin(4.7 * t) : 0) + .5 * wave(s) + 1.3 * sin(v.t * 1.3) + P.dip, a:(e > .004 ? .1 * e * sin(3.6 * t + .5) : 0) + .006 * sin(v.t * .9) };
  };
  me.where = (s, what) => { const p = pier(s); return what === "lamp" ? [p.left - 6, p.y - 24] : what === "splash" ? [p.left + p.w * .4, s.top] : [p.left + p.w * .62, 14]; };          // where a noise comes from
  const lit = (s, night) => on(s) && beatOf(s) >= s.dock.from + 36 ? .12 + .88 * night : 0;
  // the pump stands on it. When it falls down beside it, that one jumps
  me.pumped = s => { const q = sway(s), shake = P.knock > 0 ? 3.4 * P.knock * sin(P.knock * 46) : 0; if (!on(s)) return [shake, 0, 0]; const t = s.t - s.dock.fell, hop = t < .95 ? 84 * sin(t / .95 * PI) : t < 1.35 ? 17 * sin((t - .95) / .4 * PI) : 0; return [shake, min(q.y, 24) - hop, hop ? .22 * sin(t * 9) * (hop / 84) : q.a]; };

  /* ---- what happened ---- */
  const NOISE = {
    knock(s){ P.knock = 1; for (const [to, w] of [[84, 5], [54, 3]]) ring(s.W - 6, 44, 10, to, .65, "rgba(255,243,214,.9)", w); splash(s.W - 46, 4, s); splash(s.W - 92, 2, s); },
    saw(){ P.saw = 1.75; }, hammer(){ P.blow = [.02, .46, .9]; }, winch(s, e){ P.hook = { t:0, what:e.i % 2 }; }, snap(s){ P.rope = 0; P.knock = .7; ring(s.W - 128, 4, 4, 60, .45, "rgba(255,255,255,.95)", 4); }, fall(){},
    splash(s){
      const p = pier(s), n = i => clamp(Math.round((p.left + i) / s.W * 79), 1, 78); P.jolt = 1; P.rope = null; for (let i = n(0); i < 79; i++) v.hv[i] += 13; for (let i = max(1, n(0) - 9); i < n(0); i++) v.hv[i] -= 20;
      for (let i = 0; i < 54; i++){ const q = any(0, 1), side = q < .62 ? -1 : 1; P.drops.push({ x:p.left + (side < 0 ? any(-26, 16) : any(20, p.w)), y:s.top - 4, vx:side * any(20, 300) * (side < 0 ? 1 : .2), vy:-any(180, 560), r:any(2, 6.5) }); }
      for (let i = 0; i < 34; i++) v.bubbles.push(puff(p.left + any(-14, p.w - 16), s.top + any(16, 60), any(3, 11), any(-90, 20), any(60, 420))); for (const [to, k, w] of [[300, 1, 8], [200, .8, 5], [110, .6, 4]]) ring(p.left + p.w * .4, s.top, 20, to, k, "rgba(255,255,255,.85)", w);
    },
    lamp(s){ const p = pier(s); ring(p.left - 6, p.y - 24, 6, 74, .8, "rgba(255,232,150,.95)", 5); spark(p.left - 6, p.y - 24, 9, "#ffe89a", 90, 2.6); },
  };
  me.hear = (e, s) => {
    const p = pier(s), face = e.k !== undefined && P.faces.get(e.k);
    switch (e.type){
      case "noise": NOISE[e.what](s, e); break;
      case "foam": for (let i = 0; i < 9; i++) v.bubbles.push(puff(p.foam[0] + any(-46, 46), p.foam[1] + any(30, 100), any(2.4, 6))); ring(...p.foam, 12, 78, .9, "rgba(255,255,255,.8)", 3.5); if (e.n === 1) P.foam = max(0, P.foam); break;
      case "glim": ring(e.x, e.y, 4, 26, .5, "rgba(230,250,255,.9)", 2.5); break;
      case "tickle": spark(e.x, e.y, 7, "#d8fbec", 80, 2.4); ring(e.x, e.y, 8, 34, .45, "rgba(216,251,236,.95)", 3); if (face) face.t = 0; break;
      case "verdict": if (!e.light){ ring(e.x, e.y, 8, 40, .5, "rgba(216,251,236,.95)", 3.5); spark(e.x, e.y, 8, "#d8fbec", 90, 2.6); } break;
      case "burst": spark(e.x, e.y, 14, "#eafaff", 170, 2.8); ring(e.x, e.y, 9, 46, .35, "rgba(255,255,255,.95)", 4); for (let i = 0; i < 6; i++) v.bubbles.push(puff(e.x + any(-9, 9), e.y + any(-9, 9), any(1.6, 4))); break;
      case "room": { const q = bigOne(s); P.blown = max(P.blown, .7); if (q) ring(q.x, q.y, q.r * .95, q.r * 1.32, .7, "rgba(226,246,255,.9)", 4); break; }          // two of its eyes have looked into it, and touched it
      case "drop": { const q = bigOne(s); if (q && !q.k && hypot(e.x - q.x, e.y - q.y) < q.r) P.blown = max(P.blown, .8); break; } case "crossed": P.there = P.big = 0; break;
      case "sewn": P.blown = 1; for (let i = 0; i < 4; i++) v.bubbles.push(puff(p.foam[0] + any(-30, 0), p.foam[1] + any(-6, 14), any(1.6, 3.4), -40, 0)); break;
      case "hold": P.dv += 90; splash(p.left - 10, 7, s); break;
      case "heave": P.dv += 70; splash(p.left - 6, 6, s); drip(e.x, p.y, 7, p.left); break;
      case "upon": P.dv += 120; drip(e.x, p.y - 8, 16, p.left); break;
      case "step": P.dv += 26; if (e.i % 2 === 0) drip(e.x, p.y - 4, 3, 1e9); break;
      case "plunge": { const x = e.x; P.over = 0; for (let i = 0; i < 46; i++) P.drops.push({ x:x + any(-90, 90), y:s.top - 6, vx:any(-190, 190), vy:-any(160, 520), r:any(2, 6), out:true }); for (let i = 0; i < 30; i++) P.dust.push({ kind:"bub", x:x + any(-80, 80), y:s.top + any(20, 170), vx:any(-30, 30), vy:-any(30, 90), r:any(2, 9), t:0, last:any(1, 2.6) }); ring(x, s.top, 30, 330, 1, "rgba(255,255,255,.85)", 7); ring(x, s.top, 20, 200, .8, "rgba(255,255,255,.8)", 5); break; }
    }
  };
  const drip = (x, y, n, left) => { for (let i = 0; i < n; i++) P.drops.push({ x:x + any(-60, 60), y:y - any(0, 40), vx:any(-60, 60), vy:-any(20, 160), r:any(1.4, 3.4), land:left }); };

  me.live = (s, dt, night) => {
    const p = pier(s), ease = (a, z, k) => a + (z - a) * (1 - exp(-k * dt)); P.knock = max(0, P.knock - dt * 1.9); P.jolt = max(0, P.jolt - dt * 1.7); P.blown = max(0, (P.blown || 0) - dt);
    if (P.saw > 0){ P.saw -= dt; for (P.sawn = (P.sawn || 0) + dt * 34; P.sawn > 1; P.sawn--) P.dust.push({ kind:"saw", x:p.left + p.w * .42 + any(-34, 34), y:-6, vx:any(-14, 14), vy:any(46, 88), r:any(1, 2.3), w:any(0, 9), t:0, last:any(7, 12) }); }
    if (P.blow.length){ P.blow = P.blow.map(q => q - dt); while (P.blow.length && P.blow[0] <= 0){ P.blow.shift(); P.knock = .85; ring(s.W - 70, 8, 6, 46, .35, "rgba(255,243,214,.9)", 4); splash(s.W - 60, 2.4, s); if (!P.blow.length) P.nail = { x:p.left + p.w * .3, y:-14, vx:-14, vy:0, a:0, t:0 }; } }
    if (P.hook && (P.hook.t += dt) > 2.2) P.hook = null; if (P.rope !== null) P.rope += dt;
    const nail = P.nail; if (nail){ const wet = nail.y > s.top; if (wet && !nail.wet){ nail.wet = true; nail.vy = 90; splash(nail.x, 3.4, s); ring(nail.x, s.top, 3, 18, .4, "rgba(255,255,255,.8)", 2); } nail.vy = wet ? ease(nail.vy, 60, 3) : nail.vy + 640 * dt; nail.t += dt; if (nail.y < s.bed - 5){ nail.y += nail.vy * dt; nail.x += (wet ? 20 * sin(nail.t * 4) : nail.vx) * dt; nail.a += dt * (wet ? 2.6 : 9); } else nail.y = s.bed - 5; if (nail.t > 22) P.nail = null; }
    for (const q of P.dust){ q.t += dt; if (q.kind === "saw"){ if (q.y < s.top - 1.5){ q.y += q.vy * dt; q.x += (q.vx + 22 * sin(q.t * 5 + q.w)) * dt; } else { q.y = s.top - 1.5 + v.h[clamp(Math.round(q.x / s.W * 79), 0, 79)]; q.x += (current(s, q.x, s.top + 8)[0] * .5 - 3) * dt; } } else { q.x += q.vx * dt; q.y = max(s.top + 2, q.y + q.vy * dt); } } P.dust = P.dust.filter(q => q.t < q.last && (q.kind === "saw" || q.y > s.top + 3));
    for (const q of P.drops){ q.vy += 780 * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.vy > 0 && q.y > (q.land !== undefined && q.x > q.land ? p.y - 6 : s.top)){ q.dead = true; if (q.r > 3 && !q.out && q.x < s.W) splash(q.x, q.r * .4, s); } } P.drops = P.drops.filter(q => !q.dead);
    P.dv += (-P.dip * 90 - P.dv * 6) * dt; P.dip = clamp(P.dip + P.dv * dt, -9, 13);
    // the foam comes little by little, for three mornings; and the glimmers blow the bubble: a tiny one as soon as there is a great one, and for each seam that is sewn a little bigger
    const had = on(s) ? clamp(dayOf(s) - s.dock.day - (inTurn(s) < 14 ? 1 : 0), 0, 3) : 0, full = had * FOAM.length / 3; P.foam = P.foam < 0 ? full : ease(P.foam, full, .7);
    const o = s.one, there = on(s) && o && o.day !== null ? 1 : 0, big = there ? sewn(s) / o.ids.length : 0; if (P.there === null){ P.there = there; P.big = big; } P.there = ease(P.there, there, 1.6); if (there || P.there < .02) P.big = ease(P.big, big, 1.4); P.want = ease(P.want, there && o.drawn ? 1 : 0, 2.2); if (o) P.R = o.R;
    if (s.dock) for (const g of s.dock.glims){ const f = P.faces.get(g.id) || P.faces.set(g.id, { k:g.seen || g.bare ? 1 : 0 }).get(g.id); f.k = ease(f.k, g.seen || g.bare ? 1 : 0, 7); } if (P.faces.size > 12) for (const id of P.faces.keys()) if (!s.dock.glims.some(g => g.id === id)) P.faces.delete(id);
  };

  /* ---- before it is there: what falls down, what goes up, and a shadow ---- */
  me.omens = s => {
    for (const q of P.dust){ if (q.kind === "bub"){ bubble(c, q.x, q.y, q.r, .8 * (1 - q.t / q.last)); continue; } c.globalAlpha = min(1, (q.last - q.t) / 2.5); c.fillStyle = "#f3cf94"; c.save(); c.translate(q.x, q.y); c.rotate(q.t * 3 + q.w); c.fillRect(-q.r * 1.2, -q.r * .6, q.r * 2.4, q.r * 1.2); c.restore(); c.globalAlpha = 1; }
    const q = P.nail; if (q){ c.save(); c.globalAlpha = clamp((22 - q.t) / 4, 0, 1); c.translate(q.x, q.y); c.rotate(q.a); for (const [w, col] of [[6.4, INK], [3, "#cfd6e4"]]){ c.beginPath(); c.moveTo(0, -9); c.lineTo(0, 9); c.moveTo(-4.4, -9); c.lineTo(4.4, -9); c.lineWidth = w; c.lineCap = "round"; c.strokeStyle = col; c.stroke(); } c.restore(); }
    const d = s.dock; if (!d || d.fell !== null) return; const n = beatOf(s) - d.from; if (n > 28){ const p = pier(s), k = soft((n - 28) / 3.5), x = p.left + p.w * .5, w = mix(16, p.w * .62, k), g = c.createLinearGradient(0, s.top, 0, s.top + 60 + 250 * k); g.addColorStop(0, `rgba(4,5,26,${.17 * k})`); g.addColorStop(1, "rgba(4,5,26,0)"); c.fillStyle = g; for (let i = 0; i < 5; i++){ const q = w * (.72 + .13 * i); c.beginPath(); c.moveTo(x - q, s.top); c.lineTo(min(s.W, x + q), s.top); c.lineTo(min(s.W, x + q * 1.3), s.bed); c.lineTo(x - q * 1.3, s.bed); c.closePath(); c.fill(); } c.beginPath(); c.ellipse(x, s.top + 2, w, 5 + 5 * k, 0, 0, TAU); c.fillStyle = `rgba(4,5,26,${.3 + .5 * k})`; c.fill(); }
  };
  // what is hauled up behind the pump: a barrel, and then a lantern. And a rope that did not hold
  me.hauls = s => {
    const h = P.hook; if (h){ const u = h.t / .66, y = 74 - 46 * (floor(u) + soft((u - floor(u)) * 1.8)), x = s.W - 66; for (const [w, col] of [[4.6, INK], [2, "#d9b98a"]]){ c.beginPath(); c.moveTo(x, -10); c.lineTo(x, y - 22); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } c.beginPath(); c.arc(x, y - 18, 5, -1.2, 3.4); c.lineWidth = 3.4; c.strokeStyle = INK; c.stroke(); if (h.what) lamp(c, x, y - 14, 0, h.t * 4, 1.5); else barrel(c, x, y, .16 * sin(h.t * 6)); }
    if (P.rope !== null){ const t = P.rope, x = s.W - 128, L = 74 * back(min(1, t * 3)), a = 1.1 * exp(-1.1 * t) * sin(t * 7); for (const [w, col] of [[5, INK], [2.4, "#d9b98a"]]){ c.beginPath(); c.moveTo(x, -8); c.quadraticCurveTo(x + sin(a) * L * .3, L * .5, x + sin(a) * L, cos(a) * L); c.lineWidth = w; c.lineCap = "round"; c.strokeStyle = col; c.stroke(); } const X = x + sin(a) * L, Y = cos(a) * L; c.lineWidth = 1.6; c.strokeStyle = "#d9b98a"; c.beginPath(); for (const q of [-.5, 0, .5]){ c.moveTo(X, Y); c.lineTo(X + 8 * sin(a + q), Y + 8 * cos(a + q)); } c.stroke(); }
    const d = s.dock, n = d && d.fell === null ? beatOf(s) - d.from : 0; if (n > 29 && n < 31.9) text("!", s.W - 66, 2 + 5 * abs(sin(v.t * 9)) + 8, 40 * back((n - 29) * 2), 1, "#ffe27a");
  };

  /* ---- the dock in the tank ---- */
  me.back = (s, night) => {
    const q = sway(s); if (!q) return; const p = pier(s), y = p.y + q.y; for (const u of [.16, .52, .87]) barrel(c, p.left + p.w * u, y + 20, q.a + .03 * sin(v.t + u * 9)); if (P.foam < .05) return;
    // the foam, and the little rooms in it: whoever is at home looks out
    const [fx, fy] = p.foam, out = s.dock.glims.length, busy = s.one && s.one.mode !== "ring" ? s.one : null; for (const f of FOAM){ const k = back(clamp((P.foam - f.i) * .9, 0, 1)); if (k < .02) continue; const x = fx + f.x + 1.6 * sin(v.t * .9 + f.i), z = max(s.top + 13 + f.r * .5, fy + 8 + f.y + 1.6 * cos(v.t * 1.1 + f.i * 2)) + q.y * .6, r = f.r * k;
      if (f.door < 0){ bubble(c, x, z, r, .72); continue; } const home = f.door < HOME - out, a = busy ? atan2(busy.y - z, busy.x - x) : 1.6 + sin(v.t * .5 + f.i), shut = sin(v.t * .7 + f.i * 3) > .985; glow(c, x, z, r * 1.7, (.16 + .5 * night) * (home ? 1 : .5)); c.beginPath(); c.arc(x, z, r, 0, TAU); c.fillStyle = `rgba(255,236,178,${(.2 + .3 * night) * (home ? 1 : .45)})`; c.fill(); bubble(c, x, z, r, .95);
      if (home){ const up = r * (.1 + .1 * sin(v.t * .8 + f.i * 2)); c.save(); c.beginPath(); c.arc(x, z, r * .86, 0, TAU); c.clip(); c.beginPath(); c.arc(x, z + r * .62 - up, r * .62, 0, TAU); flat(c, "#d8fbec", 1.8); c.fillStyle = INK; for (const e of [-1, 1]){ c.beginPath(); c.ellipse(x + e * r * .21 + cos(a) * r * .1, z + r * .4 - up + sin(a) * r * .07, r * .09, shut ? .7 : r * .14, 0, 0, TAU); c.fill(); } c.restore(); } }
    imagined(s);
  };
  // the bubble hangs in front of all of them, for one can see through it
  me.hung = (s, night) => { const q = P.foam < .05 ? null : bigOne(s); if (!q || q.k || q.r < .5) return; const o = s.one && s.one.mode !== "ring" ? s.one : null; glow(c, q.x, q.y, q.r * 1.55, .05 + .2 * night + .12 * P.want); water(q); within(q, o); skin(q); };
  me.front = (s, night) => {
    const q = sway(s); if (!q) return; const p = pier(s), L = p.left, y = p.y, l = lit(s, night), cam = v.cam && v.cam.out > 0; c.save(); c.translate(L + p.w / 2, y + q.y); c.rotate(cam ? q.a * .2 : q.a); c.translate(-L - p.w / 2, -y);
    if (cam) jetty(s, s.W - 2, s.W + FAR + 30, y, l, L); post(c, L + 12, y, 42); lamp(c, L - 7, y - 41, l, v.t); c.beginPath(); c.moveTo(L + 12, y - 38); c.lineTo(L - 8, y - 38); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = "#a8683a"; c.stroke(); sign(c, L + 50, y); deck(c, L, s.W + 6, y, L); ladder(c, L + 13, y, 50); flags(c, s, L + 30, s.W - 26, y + 14, v.t); c.restore();
  };
  // and what goes on outside: from this rim to the next, on barrels, with a lantern here and there
  function jetty(s, x1, x2, y, l, nail){
    const t = v.t; for (let x = x1 + 40; x < x2 - 10; x += 74) barrel(c, x, y + 20 + 1.5 * sin(t * 1.1 + x), .04 * sin(t * .9 + x)); const posts = []; for (let x = x1 + 96; x < x2 - 40; x += 128) posts.push(x); c.lineCap = "round";
    for (const [w, col] of [[4.4, INK], [1.8, "#e0c08e"]]){ c.beginPath(); posts.forEach((x, i) => { if (i) c.quadraticCurveTo(x - 64, y - 14, x, y - 38); else c.moveTo(x, y - 38); }); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } posts.forEach((x, i) => { post(c, x, y, 46); if (i % 2 === 0) lamp(c, x + 15, y - 44, l, t + i); if (i % 2 === 0){ c.beginPath(); c.moveTo(x, y - 41); c.lineTo(x + 16, y - 41); c.lineWidth = 5.4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.2; c.strokeStyle = "#a8683a"; c.stroke(); } }); deck(c, x1, x2, y, nail); boat(c, x1 + FAR * .46, SEA + 6, t, l);
  }

  /* ---- the big bubble. Under the dock it waits, and up there it is what the great one wears, with its water in it ---- */
  const LAST = REACH + CLIMB + CRAWL + 2, PUTS = REACH - 2.2; function bigOne(s){          // where it is, how big, how much of it is put on, and how high the water stands in it
    const o = s.one, b = o && o.over && o.mode === "rise" ? (s.t - o.since) / BEAT : -1; if (!on(s) || !(P.there > .02) && b < 0 || b >= LAST) return null; const h = hangs(s, P.R, P.big), n = max(0, h.r * back(P.there)) + (1.6 + h.r * .045) * P.blown * sin(P.blown * 20), home = [h.x + (h.r - n) * .42, h.y - h.r + n + sway(s).y * .5], k = b < 0 ? 0 : soft((b - PUTS) / 2.6); if (!k) return { x:home[0], y:home[1], r:n, k, dry:0, tilt:0 };
    const B = v.company.size(), wide = max(o.R * 1.62, B ? B.W * 1.1 : 0), y = mix(home[1], o.y + o.R * .92 - wide, k), r = mix(n, wide, back(k)); return { x:mix(home[0], o.x, k), y, r:r * (1 + .012 * sin(v.t * 3)), k, dry:clamp((s.top - y + r) / r, 0, 1) * k, tilt:clamp(-o.vx * .0012, -.16, .16) + .05 * sin(v.t * 3.1) };
  }
  function water({ x, y, r, dry, tilt }){    // out of the tank one can see how high it stands inside
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); if (dry > .02){ c.translate(x, y - r * mix(1, .52, dry)); c.rotate(tilt); c.beginPath(); c.moveTo(-r * 1.2, 0); for (let i = 0; i <= 10; i++) c.lineTo(-r * 1.2 + r * .24 * i, 3 * sin(i * 1.7 + v.t * 5)); c.lineTo(r * 1.2, r * 2.2); c.lineTo(-r * 1.2, r * 2.2); c.closePath(); const g = c.createLinearGradient(0, 0, 0, r * 1.6); g.addColorStop(0, "rgba(120,214,240,.42)"); g.addColorStop(1, "rgba(26,92,160,.62)"); c.fillStyle = g; c.fill(); c.lineWidth = 3; c.strokeStyle = "rgba(240,252,255,.9)"; c.stroke(); } else { c.fillStyle = "rgba(190,236,255,.16)"; c.fill(); } c.restore();
  }
  function skin({ x, y, r, k }){
    c.beginPath(); c.arc(x, y, r, 0, TAU); const g = c.createRadialGradient(x - r * .3, y - r * .35, r * .3, x, y, r); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.84, "rgba(214,240,255,.05)"); g.addColorStop(1, "rgba(226,246,255,.5)"); c.fillStyle = g; c.fill(); c.lineWidth = mix(2.4, 4.5, k); c.strokeStyle = "rgba(240,251,255,.95)"; c.stroke(); c.lineCap = "round"; c.beginPath(); c.arc(x, y, r * .85, 3.5, 4.35); c.lineWidth = max(1.8, r * .05); c.strokeStyle = "rgba(255,255,255,.85)"; c.stroke(); c.beginPath(); c.arc(x, y, r * .85, .5, .85); c.lineWidth = max(1.4, r * .035); c.stroke();
  }
  // what one can see in it: small and far away, a tank that is not this one, and somebody lives there. Whoever looks at it is looked at
  function within({ x, y, r }, o, a = 1){
    const t = v.t, w = r * .6, h = r * .41, z = r / 60; c.save(); c.beginPath(); c.arc(x, y, r * .86, 0, TAU); c.clip(); c.translate(x + r * .035 * sin(t * .7), y + r * (.07 + .03 * sin(t * .9))); c.globalAlpha = a * (.42 + .22 * P.big + .2 * P.want); c.lineJoin = "round";
    c.beginPath(); c.roundRect(-w, -h, 2 * w, 2 * h, 4 * z); const g = c.createLinearGradient(0, -h, 0, h); g.addColorStop(0, "#bfeaf6"); g.addColorStop(.22, "#7fcfe6"); g.addColorStop(1, "#2a6fa8"); c.fillStyle = g; c.fill(); c.save(); c.clip(); c.fillStyle = "#e2bd86"; c.beginPath(); c.moveTo(-w, h * .8); c.quadraticCurveTo(0, h * .66, w, h * .82); c.lineTo(w, h); c.lineTo(-w, h); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-w, -h * .62); for (let i = 1; i <= 8; i++) c.lineTo(-w + w * i / 4, -h * .62 + 1.2 * z * sin(i * 1.9 + t * 2)); c.lineWidth = 2 * z; c.strokeStyle = "#fff"; c.stroke();
    for (const [i, [u, m, q, cap]] of [[-.56, -.06, 1, 0], [.02, .3, 1.15, 2], [.56, -.14, .9, 4]].entries()){ const X = u * w + 2.4 * z * sin(t * .8 + i * 2), Y = m * h + 2.4 * z * sin(t * 1.1 + i * 1.7), R = 7.6 * z * q, to = o ? atan2(o.y - y - Y, o.x - x - X) : 1.6 + sin(t * .4 + i); c.lineCap = "round"; c.lineWidth = 2.6 * z; c.strokeStyle = PAINT[cap].skin; c.beginPath(); for (const k of [-.6, 0, .6]){ c.moveTo(X + k * R, Y + R * .7); c.quadraticCurveTo(X + k * R * 1.3, Y + R * 1.6, X + k * R * 1.1 + 2 * z * sin(t * 2 + i + k * 3), Y + R * 2.1); } c.stroke(); c.beginPath(); c.arc(X, Y, R, 0, TAU); c.fillStyle = PAINT[cap].skin; c.fill(); c.lineWidth = 1.5 * z; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(X + cos(to) * R * .24, Y + sin(to) * R * .24, R * .66, 0, TAU); c.fillStyle = "#fffdf4"; c.fill(); c.beginPath(); c.arc(X + cos(to) * R * .46, Y + sin(to) * R * .46, R * .32, 0, TAU); c.fillStyle = INK; c.fill(); } c.restore();
    c.beginPath(); c.roundRect(-w, -h, 2 * w, 2 * h, 4 * z); c.lineWidth = 4.4 * z; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2 * z; c.strokeStyle = PALE; c.stroke(); c.restore();
  }
  // and when the great one is drawn to it, one can see what it has in mind: how big the bubble would have to be for all of it
  function imagined(s){ const a = P.want * clamp((1 - P.big) * 5, 0, 1); if (a < .03) return; const q = hangs(s, P.R, 1); c.save(); c.globalAlpha = .75 * a; c.setLineDash([9, 11]); c.lineDashOffset = -v.t * 12; c.lineCap = "round"; for (const [w, col] of [[5, "rgba(23,20,43,.35)"], [2.4, "#ffe9a8"]]){ c.beginPath(); c.arc(q.x, q.y + sway(s).y * .5, q.r, 0, TAU); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } c.restore(); }
  // behind the great one that has it on (0), and before it (1)
  me.helm = (s, side) => { const q = bigOne(s); if (!q || !q.k) return; if (side) return skin(q); water(q); if (q.k < .4) within(q, s.one, 1 - q.k / .4); };
  me.wet = s => { for (const q of P.drops){ const a = atan2(q.vy, q.vx), k = clamp(hypot(q.vx, q.vy) / 420, 0, 1); c.save(); c.translate(q.x, q.y); c.rotate(a); c.beginPath(); c.ellipse(0, 0, q.r * (1 + .8 * k), q.r * (1 - .25 * k), 0, 0, TAU); c.fillStyle = "rgba(196,236,255,.92)"; c.fill(); c.lineWidth = 1.4; c.strokeStyle = "rgba(255,255,255,.95)"; c.stroke(); c.restore(); } };

  /* ---- the glimmers that are out ---- */
  me.glim = (s, g) => { const o = s.one, f = P.faces.get(g.id) || { k:g.seen ? 1 : 0 }, a = g.home ? atan2(pier(s).foam[1] - g.y, pier(s).foam[0] - g.x) : o ? atan2(o.y - g.y, o.x - g.x) : 0; glimmer(c, g.x, g.y, g.r, v.t + g.id * 3, { k:f.k, bare:g.bare, look:a, oh:g.bare }); }; me.glims = s => { if (s.dock) for (const g of s.dock.glims) if (!(s.one && s.one.crumb === g.id && s.one.mode === "grab")) me.glim(s, g); };

  /* ---- the camera. It stands still, but for the splash, until somebody goes over. Then it goes along, and comes back ---- */
  const on_ = s => { const o = s.one, g = s.great[s.great.length - 1]; if (o && o.over && o.mode === "rise") return { b:(s.t - o.since) / BEAT, R:o.R, at:[o.x, o.y], takes:o.takes }; if (o || !g || !g.over) return null; const b = ALL + (s.t - g.at) / BEAT, R = P.R || 74; return b < ALL + STAYS ? { b, R, g, at:way(s, { R }).into } : null; };
  me.trip = s => { const q = on_(s); return !!q && q.b >= 4.5; };
  // In the new tank everything is measured from its own left side, and it is twice as big: so the camera goes on from where it was, and then takes all of it in
  me.camera = s => {
    const f = s.big ? 2 : 1, q = on_(s), W = s.W, H = s.H; if (!me.trip(s)) return null;
    const { b, R } = q, k = (a, z) => { const u = (b - a) / (z - a); return v.calm ? u > .5 ? 1 : 0 : soft(u); }, X = W + FAR, Z = clamp(W / 1600, .54, .64), to = (A, B, u) => ({ x:mix(A.x, B.x, u), y:mix(A.y, B.y, u), z:exp(mix(log(A.z), log(B.z), u)) }), rest = { x:W / 2, y:H / 2, z:1 }, near = .78 * f, top = pier(s).y - 3.85 * R - 14;
    if (q.g && q.g.carried){ const home = k(ALL + 1.5, ALL + STAYS), C = to({ x:min(W / f * .46, 330), y:H / f / 2 - 50, z:.74 * f }, rest, home); C.out = 1 - k(ALL + STAYS - 1.2, ALL + STAYS); return C; }
    let C = to(rest, { x:W + min(240, W / f * .2) - W / 2 / near, y:min(H / 2, top + H / 2 / near), z:near }, k(4.5, 12)); C = to(C, { x:q.at[0] + .05 * W / Z, y:RIM - 10, z:Z * f }, k(17, 23)); C = to(C, { x:X + min(W / f * .46, 330), y:H / f / 2 - 50, z:.74 * f }, k(29.5, 34)); const home = k(ALL + 2.5, ALL + STAYS); C = to(C, rest, home); C.z *= 1 - .22 * sin(home * PI) / f; C.out = k(4.5, 7.5) * (1 - k(ALL + STAYS - 1.2, ALL + STAYS)); return C;
  };

  // when it falls into the water everything shakes, also for somebody who is looking from near
  me.shaken = (s, C) => { if (P.jolt <= .01 || v.calm) return C; const { x, y, z, out } = C || { x:s.W / 2, y:s.H / 2, z:1, out:0 }; return { x:x + 8 * P.jolt * sin(v.t * 57) / z, y:y + 9 * P.jolt * cos(v.t * 49) / z, z:z * 1.035, out }; };

  /* ---- outside ---- */
  const LOOKS = [{ now:"summer", old:"summer", k:1 }, { now:"spring", old:"spring", k:1 }, { now:"winter", old:"winter", k:1 }, { now:"autumn", old:"autumn", k:1 }];
  // who lives in the others. They are asleep, until somebody comes
  const folk = s => P.folk && P.folk.of === s.seed + ":" + s.W ? P.folk : P.folk = Object.assign([[.2, .44, 0], [.42, .7, 2], [.66, .34, 1], [.84, .6, 3], [.3, .24, 4]].map(([x, y, q], i) => { const n = abs(s.seed * 7 + i * 13 + 5), form = ["up", "along", "down"][(n + i) % 3]; return { x, y, cap:(n + q) % 5, iris:(n * 3 + q + 1) % 5, mark:n % 5, r:27 + (n * 11 + i * 5) % 9, form, shape:shapeOf({ up:0, along:0, down:0, [form]:1 }), t:i * 2.7 }; }), { of:s.seed + ":" + s.W });
  function vessel(s, X, a){                  // the glass, the rim, and what it stands on
    c.save(); c.globalAlpha = a; c.lineJoin = c.lineCap = "round"; for (const x of [X, X + s.W - s.wall]){ c.beginPath(); c.rect(x, RIM, s.wall, s.H - RIM); const g = c.createLinearGradient(x, 0, x + s.wall, 0); g.addColorStop(0, "rgba(226,246,255,.62)"); g.addColorStop(.5, "rgba(226,246,255,.2)"); g.addColorStop(1, "rgba(226,246,255,.55)"); c.fillStyle = g; c.fill(); }
    for (const x of [X, X + s.W]){ c.beginPath(); c.moveTo(x, RIM); c.lineTo(x, s.H); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); } c.beginPath(); c.roundRect(X - 9, RIM - 3, s.W + 18, 9, 4.5); flat(c, BRASS); c.beginPath(); c.moveTo(X - 4, RIM - .6); c.lineTo(X + s.W + 4, RIM - .6); c.lineWidth = 1.6; c.strokeStyle = "#fff0b8"; c.stroke(); for (const x of [X + 12, X + s.W - 12]){ c.beginPath(); c.arc(x, RIM + 1.4, 3, 0, TAU); flat(c, PALE, 1.6); }
    c.beginPath(); c.roundRect(X - 20, s.H - 6, s.W + 40, 27, 8); flat(c, "#8a5230", 3.6); c.beginPath(); c.moveTo(X - 12, s.H + 1); c.lineTo(X + s.W + 12, s.H + 1); c.lineWidth = 3; c.strokeStyle = "rgba(255,214,160,.5)"; c.stroke(); c.beginPath(); c.roundRect(X + s.W / 2 - 34, s.H, 68, 15, 5); flat(c, BRASS, 2.4); c.restore();
  }
  function other(s, X, n, b, u, night, day, q){
    if (n === 1 && q && q.takes) s = { ...s, W:s.W * 2, H:s.H * 2, bed:s.H * 2 - 58, horn:s.W * 2 - 66, takes:true };          // the one it takes its eggs to
    const W = s.W, H = s.H, look = LOOKS[(abs(s.seed) + n) % 4], up = q ? q.b : 0; c.save(); c.translate(X, 0); haze(W / 2, H * .5, max(W, H) * .95, .14 + .16 * night); c.save(); c.beginPath(); c.rect(0, RIM, W, H - RIM); c.clip(); c.drawImage(far, 0, 0, W, H); const g = c.createLinearGradient(0, s.top, 0, s.bed + 20); { const [a, m, z] = tint(u, look); g.addColorStop(0, a); g.addColorStop(.55, m); g.addColorStop(1, z); } c.fillStyle = g; c.fillRect(0, s.top, W, H);
    c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(floorArt, 0, H - v.deep, W, v.deep); c.restore(); c.fillStyle = `rgba(8,10,46,${.5 * (1 - day)})`; c.fillRect(0, s.bed - 2, W, H);
    const m = n === 1 && q ? [q.at[0] - X, q.at[1]] : [W * .5, H * .4], before = n === 1 ? s.great.filter(g => g.over && !g.here && !(q && q.g === g)).slice(-2) : []; before.forEach((g, i) => guest(s, g, W * (i ? .3 : .74), mix(s.top, s.bed, .5) + 6 * sin(v.t * .9 + i), 60, night, m, up, i));
    if (!s.takes && (!before.length || n > 1)) folk(s).forEach((e, i) => { const wakes = n === 1 ? soft((up - 25 - i * 1.1) / 1.6) : 0, near = n === 1 ? soft((up - ALL) / 5) * .3 : 0, x = mix(W * (n > 1 ? 1 - e.x : e.x), m[0] + (e.x - .5) * 520, near), y = mix(mix(s.top, s.bed, e.y), m[1] + (e.y - .5) * 260, near) + 5 * sin(v.t * 1.1 + i * 2), blink = (v.t + i * .8) % 3.6 < .13; c.save(); c.translate(clamp(x, 50, W - 50), y); creature(c, { cap:(e.cap + n * 2) % 5, iris:(e.iris + n) % 5, mark:e.mark, r:e.r, t:v.t + e.t, turn:.1 * sin(v.t * .7 + i), gaze:atan2(m[1] - y, m[0] - x), out:.3, lid:wakes < .02 || blink ? 1 : mix(1, .08, wakes), low:up > ALL - 1 ? .5 * wakes : 0, pupil:1.3, shape:e.shape, gifts:{}, con:.12 * sin(v.t * 2 + i), night, glow:.35 * night }); c.restore(); });
    if (q && q.g && n === 1){ const k = soft((q.b - ALL) / 6); guest(s, q.g, mix(m[0], W * .46, k), mix(m[1], mix(s.top, s.bed, .52), k), q.R, night, [W * .5 + 200 * sin(v.t), H * .3], 99, 0); }
    c.beginPath(); for (let i = 0; i <= 40; i++) c[i ? "lineTo" : "moveTo"](W * i / 40, s.top + 2 * sin(i * .9 + v.t * 1.7) + (n === 1 && P.over !== undefined ? 16 * exp(-P.over * 1.2) * sin(i * .8 - P.over * 9) : 0)); c.lineWidth = 4; c.strokeStyle = `rgba(240,252,255,${.55 + .35 * day})`; c.stroke(); c.restore(); pump(c, W - 66, 44, b, v.drive, s.flow); c.restore(); vessel(s, X, 1);
  }
  // one of the great ones, where it lives now
  const guest = (s, g, x, y, R, night, m, up, i) => { c.save(); c.translate(x, y); c.scale(R * 3.5, R * 3.5); portrait(c, s, g, v.t + i * 5, { night, energy:.9, con:.1 + .1 * sin(v.t * 1.6), look:(e, j) => up < 24 ? { lid:1 } : { gaze:atan2(m[1] - y, m[0] - x) + .3 * sin(v.t * .6 + j), out:.3, lid:(v.t + j * .7) % 4.3 < .13 ? 1 : .1, low:.45 } }); c.restore(); };
  // and those who live in the big tank with the others. They are old and calm, and keep to the back
  me.elders = (s, night) => {
    if (!s.big) return; const last = s.great.find(g => g.here && g.carried), t = (s.t - (last ? last.at : 0)) / BEAT, to = v.abyss.looks(s), told = s.deep && s.deep.lesson ? s.deep.lesson.no : null, eyes = night > .5 && t > 40 ? 0 : 99;
    elders(s).forEach((o, i) => { const mine = o.g === last, R = mine && P.R && t < 60 ? P.R : o.R, y = mine ? mix(way(s, { R }).into[1], o.y, soft((t - 1) / 9)) : o.y; guest(s, o.g, o.x, y, R, night, to && told === o.no ? to : [s.W / 2 + 350 * sin(v.t * .2 + i), s.top + (s.bed - s.top) * (mine ? .9 : .4)], eyes, i); });
  };
  function flats(x0, w, y, k, sway, col, line){ const n = 74 * k; c.beginPath(); c.moveTo(x0 - 80, y + 90); for (let x = floor(x0 / n) * n - n + sway; x < x0 + w + n; x += n){ c.lineTo(x, y + 9 * k); c.quadraticCurveTo(x + n * .42, y - 21 * k, x + n * .74, y - 3 * k); c.quadraticCurveTo(x + n * .82, y + 7 * k, x + n * .64, y + 5 * k); c.quadraticCurveTo(x + n * .84, y + 17 * k, x + n, y + 9 * k); } c.lineTo(x0 + w + 80, y + 90); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 2.4; c.strokeStyle = line; c.stroke(); }
  me.abroad = (s, C, b, night, day, dt) => {
    const W = s.W, H = s.H, u = b / 128, w = W / C.z, h = H / C.z, x0 = C.x - w / 2, y0 = C.y - h / 2, t = v.t, X = W + FAR, q = on_(s), [a, m, z] = skyAt(u), Y = place(s).y + 30; if (P.over !== undefined && (P.over += dt) > 5) P.over = undefined; c.lineJoin = c.lineCap = "round";
    let g = c.createLinearGradient(0, 0, 0, Y); g.addColorStop(0, a); g.addColorStop(.6, m); g.addColorStop(1, z); c.fillStyle = g; c.fillRect(x0, y0, w, h); g = c.createLinearGradient(0, -900, 0, 0); g.addColorStop(0, `rgba(3,4,24,${.3 + .4 * night})`); g.addColorStop(1, "rgba(3,4,24,0)"); c.fillStyle = g; c.fillRect(x0, y0, w, max(0, -y0));
    if (night > .01){ const span = 1700, slow = C.x * .86; c.fillStyle = "#fff"; for (let i = 0; i < 150; i++){ const x = x0 - 40 + (((i * 379.7 + slow - x0) % span) + span) % span, y = SEA - 40 - (i * 211.3) % 1000; if (x > x0 + w || y < y0) continue; c.globalAlpha = night * (.35 + .55 * (.5 + .5 * sin(t * (1 + i % 3) + i))); c.beginPath(); c.arc(x, y, 1.2 + (i % 4) * .6, 0, TAU); c.fill(); } c.globalAlpha = 1; }
    // the sea: far off it is made of paper, and near by one can look into it
    const deep = blend(blend_("#1d5d92", "#0f1846", 1 - day), "#070b2c", .12), line = "rgba(10,16,46,.8)"; flats(x0, w, SEA - 32, .62, C.x * .5 + 9 * sin(t * .5), blend("#4f93b8", "#1b2a66", 1 - day), line); flats(x0, w, SEA - 14, .85, C.x * .28 + 12 * sin(t * .6 + 2), blend("#3a7fab", "#16235a", 1 - day), line);
    const top = x => SEA + 3 * sin(x * .021 + t * 1.1) + 1.7 * sin(x * .053 - t * .8), shore = () => { c.beginPath(); for (let i = 0; i <= 60; i++){ const x = x0 + w * i / 60; c[i ? "lineTo" : "moveTo"](x, top(x)); } }; shore(); c.lineTo(x0 + w, y0 + h + 9); c.lineTo(x0, y0 + h + 9); c.closePath(); g = c.createLinearGradient(0, SEA, 0, H + 60); g.addColorStop(0, blend("#3b8fbb", "#1c2f74", 1 - day)); g.addColorStop(.5, deep); g.addColorStop(1, blend("#0c2f63", "#060928", 1 - day)); c.fillStyle = g; c.fill();
    // and more of them, in rows that run beside this one, out to where one cannot see any further
    for (const [k, fog, off] of [[.12, .62, .3], [.21, .42, .62], [.36, .2, .15]]){ const S = (W + FAR) * k, ww = W * k, hh = (H - RIM) * k, first = floor((x0 - C.x) / S - 1), y = SEA + 5 + 9 * k; for (let i = first; ; i++){ const x = C.x + (i + off) * S - (C.x * k) % S; if (x > x0 + w) break; if (x + ww < x0 - S) continue; const no = i + floor(C.x * k / S), pick = q => ((no * 7 + q * 5 + floor(k * 100)) % 1000 + 1000) % 1000; haze(x + ww / 2, y + hh * .45, ww * .85, (.2 + .3 * night) * (1 - fog)); c.globalAlpha = 1 - fog;
        c.beginPath(); c.rect(x, y, ww, hh); const f = c.createLinearGradient(0, y, 0, y + hh), hue = [["#7fb6ee", "#264f9a"], ["#7fd6c8", "#1f6673"], ["#c3a6dc", "#4a3c82"], ["#a8c8ee", "#33559a"]][pick(1) % 4]; f.addColorStop(0, blend(hue[0], "#8a86d8", night * .5)); f.addColorStop(1, hue[1]); c.fillStyle = f; c.fill(); const R = min(ww, hh) * .36, px = x + ww / 2, py = y + hh * .56, A = u * TAU + PI; c.save(); c.clip(); c.beginPath(); c.arc(px, py, R, 0, TAU); c.lineWidth = max(1, 22 * k); c.strokeStyle = "rgba(230,190,110,.55)"; c.stroke(); for (const q of [0, PI]){ const mx = px + cos(A + q) * R, my = py + sin(A + q) * R; if (my < py + R * .2){ haze(mx, my, R * .8, .5, q ? "220,230,255" : "255,226,140"); c.beginPath(); c.arc(mx, my, R * .19, 0, TAU); c.fillStyle = q ? "#f3f0dc" : "#ffd95e"; c.fill(); } }
        c.fillStyle = "#8a6a62"; c.fillRect(x, y + hh * .92, ww, hh * .1); for (let j = 0; j < 4; j++){ const cx = x + ww * (.17 + .22 * j + .02 * (pick(j) % 3)), cy = y + hh * (.36 + .13 * (pick(j + 3) % 4)) + 9 * k * sin(t + no + j), r = 31 * k; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fillStyle = PAINT[pick(j + 9) % 5].skin; c.fill(); if (k > .15){ c.beginPath(); c.moveTo(cx - r * .8, cy + r * .6); c.lineTo(cx - r, cy + r * 2.4); c.moveTo(cx, cy + r); c.lineTo(cx + r * .2, cy + r * 2.7); c.moveTo(cx + r * .8, cy + r * .6); c.lineTo(cx + r * 1.2, cy + r * 2.3); c.lineWidth = r * .34; c.strokeStyle = PAINT[pick(j + 9) % 5].skin; c.stroke(); } } c.restore(); c.beginPath(); c.rect(x, y, ww, hh); c.lineWidth = max(1.2, 7 * k); c.strokeStyle = "rgba(222,240,255,.75)"; c.stroke();
        c.beginPath(); c.moveTo(x + ww * .8, y - 5 * k); c.lineTo(x + S + 9 * k, y - 5 * k); c.lineWidth = max(1.6, 20 * k); c.strokeStyle = "#6b4226"; c.stroke(); for (let j = 0; j < 3; j++){ const lx = x + ww + FAR * k * (.2 + .3 * j); haze(lx, y - 40 * k, 74 * k, .9 * night, "255,226,140"); c.beginPath(); c.arc(lx, y - 40 * k, max(1, 8 * k), 0, TAU); c.fillStyle = night > .1 ? "#ffe9a8" : "#9a8c7a"; c.fill(); } c.globalAlpha = 1; } }
    for (const [y, k, col] of [[H - 26, 1, blend("#0d3566", "#0a1038", 1 - day)], [H + 14, 1.7, blend("#0a2a52", "#070b2b", 1 - day)]]){ c.beginPath(); c.moveTo(x0 - 9, y0 + h + 9); for (let x = x0 - 9; x <= x0 + w + 24; x += 24) c.lineTo(x, y + 20 * sin(x * .0052 * k + k) + 11 * sin(x * .013 + k * 3)); c.lineTo(x0 + w + 24, y0 + h + 9); c.closePath(); c.fillStyle = col; c.fill(); }
    shore(); c.lineWidth = 9; c.strokeStyle = `rgba(200,240,255,${.12 + .1 * day})`; c.stroke(); shore(); c.lineWidth = 3; c.strokeStyle = `rgba(226,244,255,${.5 + .3 * day})`; c.stroke();
    if (q && q.g && q.g.carried) jetty(s, -FAR - 30, 4, pier(s).y, lit(s, night), -FAR); for (const n of q && q.takes ? [1] : [2, 1]) if (n * X < x0 + w){ other(s, n * X, n, b, u, night, day, q); if (n * X + W < x0 + w){ const p = pier(s); jetty(s, n * X + p.left, n * X + W + FAR + 30, p.y, lit(s, night), n * X + p.left); } } haze(W / 2, H * .5, max(W, H) * .95, .12 + .16 * night);
  };
  const blend_ = (a, b, k) => "#" + hex(a).map((q, i) => Math.round(mix(q, hex(b)[i], k)).toString(16).padStart(2, "0")).join("");
  me.vessel = vessel; me.lit = lit;
  // where there are only lines (gauges.js)
  me.draft = (s, px) => { const q = sway(s); if (!q) return; const p = pier(s), y = p.y + q.y, b = bigOne(s), o = s.one; c.save();
    // the bubble, how big it has to get, and how much it draws: the thicker the line, the more
    if (b && !b.k && o){ const h = hangs(s, o.R, 1), dx = o.x - b.x, dy = o.y - b.y, d = hypot(dx, dy) || 1, k = draws(s, floor(beatOf(s))) / 255; c.strokeStyle = o.drawn ? "#9fdcf5" : "#54718f"; c.lineCap = "round"; if (k > .02 && d > b.r + o.R * 1.3){ c.beginPath(); c.moveTo(b.x + dx / d * (b.r + 4), b.y + dy / d * (b.r + 4)); c.lineTo(o.x - dx / d * (o.R * 1.3 + 6), o.y - dy / d * (o.R * 1.3 + 6)); c.lineWidth = (1 + 7 * k) * px; c.globalAlpha = .75; c.stroke(); c.globalAlpha = 1; } c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.fillStyle = "rgba(159,220,245,.12)"; c.fill(); c.lineWidth = 2.4 * px; c.strokeStyle = "#9fdcf5"; c.stroke(); if (P.big < .99){ c.setLineDash([5 * px, 6 * px]); c.beginPath(); c.arc(h.x, h.y, h.r, 0, TAU); c.lineWidth = 1.4 * px; c.strokeStyle = "#54718f"; c.stroke(); c.setLineDash([]); } }
    c.strokeStyle = "#8b95b8"; c.lineWidth = 1.6; c.strokeRect(p.left, y - 6, p.w + 4, 16); c.beginPath(); for (let x = p.left + PLANK; x < s.W; x += PLANK){ c.moveTo(x, y - 6); c.lineTo(x, y + 4); } for (const u of [.16, .52, .87]) c.roundRect(p.left + p.w * u - 23, y + 11, 46, 20, 8); c.globalAlpha = .7; c.stroke(); c.restore(); };
  return me;
}
export { RIM, glimmer };
