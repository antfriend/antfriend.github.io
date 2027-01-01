// What they do together, in the picture of the tank: the light that one of them asks for and another one gives, the hands they
// hold, and the great one (great.js) with its arms in the water. What there is to see is in the tank's own state (together.mjs).
// Here is only how it looks, and nothing that happens depends on it.
//
// When there is a dock (dock.mjs) one can also see what its eyes are up to: a question mark over one that wonders, a spark that goes to the
// one beside it when it asks that one, two lines of sight that cross where the thing is, an arm from each of the two when they are sure or when
// they touch the bubble, and a golden seam between those who have learned to look together. It does all of that by itself, so there is nothing here that asks to be tapped.
// In the big tank there are smaller ones as well, of two, three or four eyes (bodies.mjs). They are drawn in the same way, each with a cloak and arms of its own,
// and the golden stitches between their eyes say how happy they are to be one. When each of them looks its own way for a while there are none.
import { ball, cocoon, light, PAINT, INK } from "./art.js"; import { JOINTS, build, clasp, cloak, egg, eggAt, glow, hangAll } from "./great.js"; import { seatAt } from "./machine.js";
import { BEAT, CRUMB, beatOf, current, known, turnTo, who } from "./sim.mjs"; import { FIRST } from "./family.mjs"; import { LISTENS, drawn } from "./together.mjs"; import { BUBBLE, CLIMB, CRAWL, LOOKS, PEERS, REACH, belief, beside, bubble, heaveAt, key, on, pier, round as inRound, seams, thing, whereabouts } from "./dock.mjs"; import { SURE, UNSURE } from "./learn.mjs"; import { bodies, bodyOf, people, sitting, small } from "./bodies.mjs";
const TAU = Math.PI * 2, { sin, cos, abs, min, max, hypot, exp, floor, round, sign, PI } = Math, mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, back = u => { u = clamp(u, 0, 1) - 1; return Math.max(0, 1 + 2.7 * u ** 3 + 1.7 * u * u); };
const HUNTS = ["wind", "jet", "grab"], GOLD = "rgba(255,240,170,.95)", AIR = "rgba(220,244,255,.95)", LOVE = "#ff6f9f";

export function makeCompany(c, v, { body, spark, ring, puff, splash, squeeze, text }){
  const me = {}; let G = null, words = []; const turnOf = o => turnTo(0, o.a + PI / 2), has = (s, e) => (bodyOf(s, e) || e).energy;
  // G is what is drawn of the great one, and each of the small ones has one of those too. `with_` puts that in the place of G, as long as it is its turn. (Two that become one are drawn as two until they are close together)
  const little = new Map(), names = {}, CLOSE = 2.4 * BEAT, with_ = (b, f) => { const was = G; G = little.get(b.no) || null; f(b); if (G) little.set(b.no, G); G = was; }, merged = (s, b) => b.mode !== "exit" && (b.mode !== "join" || s.t - b.since > CLOSE), crew = s => bodies(s).filter(b => merged(s, b));
  const spread = (list, s, f) => { for (const id of list){ const e = known(s, id); if (e && e.x !== undefined) f(e, body(e)); } };
  me.clear = () => { G = null; words = []; little.clear(); for (const k in names) delete names[k]; }; me.is = s => !!s.one && s.one.mode !== "ring"; me.within = (s, e) => { if (e.mode !== "one") return false; const b = small(s, e); return b ? merged(s, b) : me.is(s); }; me.size = () => G ? G.B : null;

  /* ---- what happened ---- */
  me.hear = (e, s) => {
    const o = e.id !== undefined && known(s, e.id), b = o && body(o), z = e.to !== undefined && known(s, e.to), q = s.one, hearts = (p, n) => spark(p.x, p.y - p.r, n, LOVE, 60, 5, true);
    switch (e.type){
      case "ask": b.label = 2.2; break;
      case "refuse": b.shake = .8; spark(z.x, z.y - z.r * 1.9 - 18, 6, "#dff4ff", 70, 2.2); break;                       // and the wish has burst
      case "nothing": squeeze(b, 0, 2); spark(o.x, o.y, 5, "#cfe4c0", 40, 2); break;
      case "give": squeeze(b, 0, 3); b.label = 2.4; break;
      case "take": b.pleased = 1.7; b.beads = 0; b.label = 2.4; ring(o.x, o.y, o.r, o.r * 2, .5, GOLD); hearts(o, 5); hearts(z, 3); body(z).pleased = 1.2; break;
      case "meet": for (const p of [o, z]){ body(p).label = 2.6; ring(p.x, p.y, p.r, p.r * 2.2, .6, GOLD, 4); } break;
      case "squeeze": for (const p of [o, z]){ squeeze(body(p), 0, -4); hearts(p, 3); } break;
      case "hands": { const x = (o.x + z.x) / 2, y = (o.y + z.y) / 2; ring(x, y, 4, 48, .7, GOLD, 4); spark(x, y, 8, LOVE, 90, 5, true); for (const p of [o, z]) body(p).label = 3; break; }
      // five of them, and then one
      case "gather": spread(e.ids, s, (p, d) => { hearts(p, 3); d.pleased = 1.4; d.shut = 0; }); break;
      case "syllable": words.push({ x:o.x, y:o.y - o.r * 1.5, t:0, say:FIRST[o.cap], cap:o.cap }); b.says = { t:0, far:60 }; squeeze(b, PI / 2, 5); ring(o.x, o.y, o.r, o.r * 2.4, .6, GOLD, 4); break;
      case "join": b.label = 3; ring(o.x, o.y, o.r, o.r * 3, .8, GOLD, 5); hearts(o, 7); if (G) G.label = 3; break;
      case "whole": spark(e.x, e.y, 60, "#fff0a8", 330, 4.4); spread(e.ids, s, p => spark(e.x, e.y, 9, PAINT[p.cap].skin, 280, 4.2)); for (const [to, secs, w] of [[430, 1.5, 9], [300, 1.1, 6], [190, .8, 4]]) ring(e.x, e.y, 40, to, secs, w > 5 ? GOLD : "rgba(255,255,255,.9)", w); if (G) G.label = 7; break;
      case "throb": if (G){ ring(q.x, q.y + G.B.R * .5, G.B.R * .8, G.B.R * 1.7, .8, "rgba(255,255,255,.3)", 4); for (let i = 0; i < 4; i++) v.bubbles.push(puff(q.x + (i - 1.5) * G.B.R * .5, q.y + G.B.R * .9, 2 + 2 * Math.random(), 0, 50)); } break;
      case "spot": for (const id of e.by) { const p = known(s, id); ring(p.x, p.y, p.r, p.r * 2.3, .45, "rgba(255,226,130,.95)", 4); } break;
      // two of them look at one thing
      case "wonder": ring(o.x, o.y, o.r, o.r * 1.8, .4, "rgba(255,255,255,.8)", 3); b.says = { t:0, far:26 }; break;
      case "both": ring(z.x, z.y, z.r, z.r * (e.by === "sure" ? 1.7 : 2), .45, GOLD, 4); squeeze(body(z), 0, -3); if (e.k === BUBBLE) ring(o.x, o.y, o.r, o.r * 1.7, .45, GOLD, 4); else body(z).pleased = .5; if (G && e.by === "self" && e.k !== BUBBLE) G.ask = { t:0, from:e.id, to:e.to }; break;
      // the bubble has caught its eye: that of everyone who knows what it means. And when two of them have looked into it, those beside them have seen that
      case "lure": for (const id of e.ids){ const p = known(s, id); if (p) ring(p.x, p.y, p.r, p.r * 1.9, .6, AIR, 3.4); } break;
      case "room": for (const p of [o, z]) if (p){ body(p).pleased = 1.2; ring(p.x, p.y, p.r, p.r * 2.1, .6, AIR, 4); } if (G && q && z) G.lit = { t:0, ids:[e.id, e.to], to:[...new Set([e.id, e.to].flatMap(id => beside(q, id)))] }; break;
      case "linger": if (G) G.label = 5; ring(e.x, q ? q.y : s.H / 2, 60, 170, 1, AIR, 5); break;
      case "verdict": for (const p of [o, z]){ body(p).pleased = 1.2; ring(p.x, p.y, p.r, p.r * (e.light ? 2.6 : 1.8), .5, e.light ? GOLD : "rgba(216,251,236,.95)", 4); } if (G && e.all && e.light) G.lit = { t:0, ids:[e.id, e.to] }; if (!e.light && z) hearts(z, 2); break;
      case "alone": ring(o.x, o.y, o.r, o.r * 2.2, .4, "rgba(255,150,90,.95)", 4); break;
      case "unsure": case "vanish": squeeze(b, 0, 2); break;
      case "sewn": { const [x, y] = joint(o, z); ring(x, y, 3, 46, .8, GOLD, 4); spark(x, y, 12, "#ffe89a", 110, 2.8); if (G) G.sewn = { t:0, key:key(e.id, e.to) }; break; }
      case "leaves": case "upon": if (G) G.label = 6; break;
      case "heave": if (o){ squeeze(b, PI / 2, 5); ring(o.x, o.y, o.r, o.r * 2, .4, GOLD, 4); b.says = { t:0, far:44 }; } break;
      case "lunge": if (G) for (let i = 0; i < 12; i++) v.bubbles.push(puff(q.x - q.vx * .25 + (i % 4 - 1.5) * 26, q.y - q.vy * .25 + (i % 3 - 1) * 24, 2 + 4 * Math.random(), -q.vx * .3, -q.vy * .3)); break;
      case "eat": { const g = e.all ? G : e.body ? little.get(e.body) : null, q = e.body && !e.alone && bodies(s).find(b => b.no === e.body); if (g){ g.fed = { id:e.id, t:0 }; g.beads = -.55; } if (q && q.sure === null) spread(q.ids, s, (p, d) => { hearts(p, 2); d.pleased = 1.2; }); break; }          // (a light from you, for those who do not know yet whether they are happy)
      case "poke": if (e.body) names[e.body] = 2.6; break;
      case "egg": if (G && q){ const [x, y] = me.eggAt(s, e.n - 1); ring(x, y, 6, 70, .8, GOLD, 5); spark(x, y, 14, "#fff0a8", 120, 3); } break;
      case "laying": if (G) G.label = 5; break;
      case "lay": ring(e.x, e.y, 8, 40, .6, "rgba(255,255,255,.85)", 3); for (let i = 0; i < 4; i++) v.bubbles.push(puff(e.x + (i - 1.5) * 9, e.y, 2 + 2 * Math.random())); break;
      case "soar": if (G) G.label = 7; if (q) for (const to of [2.6, 3.6]) ring(q.x, q.y, 60, 60 * to, 1.2, GOLD, 5); break;
      case "ring": spread(e.ids, s, p => { const [x, y] = seatAt(s, p.seat); ring(x, y, 3, 34, 1.4, GOLD, 3); spark(x, y, 7, "#fff0a8", 60, 2.6); }); break;
      case "apart": spark(e.x, e.y, 40, "#dff4ff", 240, 3.4); ring(e.x, e.y, 40, 260, 1, "rgba(255,255,255,.85)", 6); spread(e.ids, s, (p, d) => { d.label = 3; }); break;
      case "starving": if (G) G.label = 3; break;
      case "choir": spread(e.ids, s, (p, d) => { d.says = { t:-.2 * e.ids.indexOf(p.id), far:60 }; }); break;
      // two of them, or three, or four, are one now. And what becomes of that
      case "unite": { const b = bodies(s).find(b => b.no === e.no); names[e.no] = 6; spread(e.ids, s, (p, d) => { hearts(p, 3); d.pleased = 1.6; d.shut = 0; }); if (b) for (const [to, secs] of [[130, 1], [84, .7]]) ring(b.x, b.y, 16, to, secs, GOLD, 4.5); break; }
      case "odds": for (const id of e.why === "strange" ? e.ids : [e.one, ...(e.why === "ways" ? [e.other] : [])]){ const p = known(s, id); body(p).label = 2.8; squeeze(body(p), e.why === "ways" ? PI / 2 : 0, 2.5); } break;          // (the faces that they make are in view.js, and where they look and how they pull is in bodies.mjs)
      case "parted": spark(e.x, e.y, 20, "#dff4ff", 200, 3); ring(e.x, e.y, 30, 170, .9, "rgba(255,255,255,.85)", 5); spread(e.ids, s, (p, d) => { d.label = 3; }); break;
      case "steady": names[e.no] = 5; spread(e.ids, s, (p, d) => { hearts(p, 4); d.pleased = 1.2; }); { const g = little.get(e.no); if (g) g.sewn = { t:0 }; } break;
      case "aged": names[e.no] = 4; break;
      case "spotted": spread(e.ids, s, p => ring(p.x, p.y, p.r, p.r * (p.id === e.id ? 2.2 : 1.5), .4, "rgba(255,226,130,.95)", 3.4)); break;
      case "hop": { const b = bodies(s).find(b => b.no === e.no); if (b) for (let i = 0; i < 6; i++) v.bubbles.push(puff(b.x - b.vx * .2 + (i % 3 - 1) * 18, b.y - b.vy * .2 + (i % 2) * 14, 1.6 + 3 * Math.random(), -b.vx * .3, -b.vy * .3)); break; }
      case "duet": spread(e.ids, s, (p, d) => { d.says = { t:-.3 * e.ids.indexOf(p.id), far:44 }; hearts(p, 1); }); break;
      case "brood": spread(e.ids, s, (p, d) => { hearts(p, 4); d.pleased = 1.6; }); names[e.no] = 4; break;
      case "goes": names[e.no] = 9; spread(e.ids, s, p => ring(p.x, p.y, p.r, p.r * 3.2, 1.1, GOLD, 4)); break;
      case "ascend": for (let i = 0; i < e.n; i++) spark(clamp(e.x + (i - (e.n - 1) / 2) * 40, 20, s.W - 20), 16, 13, "#fff0a8", 130, 3); break;
      case "aloof": squeeze(b, 0, 3); b.label = 2.6; break;
      case "stir": if (G && q) ring(q.x, q.y, G.B.R * .9, G.B.R * 1.35, 1.6, "rgba(255,236,170,.3)", 3); break;
    }
  };

  /* ---- how it moves ---- */
  me.live = (s, dt, night) => {
    for (const w of words) w.t += dt; words = words.filter(w => w.t < 2); for (const k in names) if ((names[k] -= dt) <= 0) delete names[k];
    const l = crew(s); for (const no of [...little.keys()]) if (!l.some(b => b.no === no)) little.delete(no); for (const b of l) with_(b, () => { if (!G && dt > 0 && b.mode === "join"){ G = { unfurl:.12, grow:0 }; ring(b.x, b.y, b.R * .6, b.R * 2.6, .8, GOLD, 6); spark(b.x, b.y, 22, "#fff0a8", 190, 3.4); for (const e of people(s, b)) spark(e.x, e.y, 5, PAINT[e.cap].skin, 150, 3.6); } goesOn(s, b, dt); });
    if (!me.is(s)) G = null; else goesOn(s, s.one, dt);
  };
  function goesOn(s, o, dt){
    const ease = (a, z, k) => a + (z - a) * (1 - exp(-k * dt)), key = o.no + ":" + o.ids.length; if (!G || G.key !== key) G = { con:0, wound:0, spin:0, pleased:0, label:0, reach:0, beads:9, fed:null, ...G, key, B:build(o.seats.map((q, i) => { const e = who(s, o.ids[i]); return { ...q, cap:e.cap, form:e.form || "along" }; }), o.heart), arms:null }; if (G.grow !== undefined && G.grow < 1) G.grow = min(1, G.grow + dt * 1.8);
    G.wound = ease(G.wound, o.mode === "wind" ? 1 : 0, 9); G.con = drawn(o, s.t) - .36 * G.wound + (o.mode === "sleep" ? .09 : .05) * sin(v.t * 1.4) + climbing(s, o); G.spin += dt * (.13 + .8 * max(0, G.con)); G.label = max(0, G.label - dt); G.beads += dt; if (G.fed && (G.fed.t += dt) > 1.1) G.fed = null; if (G.lit && (G.lit.t += dt) > .9) G.lit = null; if (G.sewn && (G.sewn.t += dt) > 1.4) G.sewn = null; if (G.ask && (G.ask.t += dt) > .5) G.ask = null;
    G.pleased = ease(G.pleased, G.fed || G.beads < 1.2 ? 1 : 0, 5); G.unfurl = o.mode === "cocoon" ? 0 : o.mode === "emerge" ? soft((s.t - o.since) / 2.2) : ease(G.unfurl ?? 1, 1, 3); if (o.mode === "cocoon") G.arms = null; else water(s, o, dt);
  }
  // it draws itself together before each heave
  const beatsOver = (s, o) => o.over && o.mode === "rise" ? (s.t - o.since) / BEAT : -1, climbing = (s, o) => { const b = beatsOver(s, o); if (b < REACH || b > REACH + CLIMB - 1 || heaveAt(o, b) >= o.ids.length) return 0; const q = heaveAt(o, b) % 1; return .5 * (q < .45 ? 1 - soft(q / .45) : soft((q - .6) / .4)); };
  /* Where an arm stands when it is on its way over the dock: null, if it hangs. Up it goes with the arms of one of its eyes after the other, and then it
     walks: every second arm stands, and the others take a step */
  function foot(s, o, i, b){
    const B = G.B, a = B.arms[i], p = pier(s), y = p.y - 5; if (b < REACH || b >= REACH + CLIMB + CRAWL) return null;
    if (b < REACH + CLIMB){ const h = heaveAt(o, b) - inRound(o).indexOf(o.ids[a.i]); if (h < 0) return null; const x = max(p.left + 5 + i * 2, p.left + B.R * 1.05 + sin(a.at) * B.R * 1.4), k = soft(h / .34); return { x, y:y - (1 - k) * B.R * .9, k:k * k }; }
    const q = b - REACH - CLIMB, f = (((i + 1) >> 1) + i) % 2, m = floor((q + f) / 2), w = q + f - 2 * m, at = n => whereabouts(s, o, REACH + CLIMB + clamp(2 * n - f + 1, 0, CRAWL - .01))[0] + sin(a.at) * B.R * 1.4, u = soft((w - 1.1) / .9); return { x:mix(at(m), at(m + 1), u), y:y - sin(u * PI) * B.R * .42, k:1 };
  }
  // its arms are chains of points like everybody's, only longer. And when it has seen a light, the nearest of them goes there: one from each of the eyes that saw it. Two that look into the bubble touch it, as well as they can from where it is
  const HANDS = (s, o, q, root, by) => { const ids = by && by.length ? by : [null], got = []; for (const id of ids){ let near = 1e9, best = -1; const part = id === null ? -1 : o.ids.indexOf(id); G.B.arms.forEach((a, i) => { if (got.includes(i) || part >= 0 && a.i !== part) return; const [x, y] = root(a), d = hypot(q.x - x, q.y - y) - a.len * .5; if (d < near){ near = d; best = i; } }); if (best >= 0) got.push(best); } return got; };
  function water(s, o, dt){
    const B = G.B, turn = turnOf(o), ct = cos(turn), st = sin(turn), k0 = 1 - .11 * max(0, G.con), root = a => [o.x + (a.x * ct - a.y * st) * k0, o.y + (a.x * st + a.y * ct) * k0]; if (!G.arms || G.arms.length !== B.arms.length){ G.arms = hangAll(B, v.t, turn).map((p, i) => { const [x, y] = root(B.arms[i]); return p.map((q, k) => k % 2 ? y + (q - p[1]) * G.unfurl : x + (q - p[0]) * G.unfurl); }); G.old = G.arms.map(p => [...p]); }
    const [cu, cv] = current(s, o.x, o.y), wu = cu / 70, wv = cv / 70, prey = o.crumb && thing(s, o.crumb), look = prey || !o.spots ? null : o.spots.find(q => q.k === BUBBLE), skin = look && bubble(s), q = prey || skin && (d => ({ x:skin.x + (o.x - skin.x) / d * (skin.r - 2), y:skin.y + (o.y - skin.y) / d * (skin.r - 2) }))(hypot(o.x - skin.x, o.y - skin.y) || 1), after = q && (look || o.mode === "jet" || o.mode === "grab"), b = beatsOver(s, o); G.reach += ((after ? 1 : 0) - G.reach) * (1 - exp(-7 * dt)); if (!after) G.hands = null; else if (!G.hands || G.hands.of !== (look ? BUBBLE : o.crumb)) G.hands = Object.assign(HANDS(s, o, q, root, look ? [look.a, look.b] : o.by), { of:look ? BUBBLE : o.crumb });
    for (let n = dt > 0 ? min(4, max(1, round(dt * 60))) : 0; n > 0; n--) B.arms.forEach((a, i) => {
      const p = G.arms[i], old = G.old[i], step = a.len / (JOINTS - 1) * G.unfurl, [x0, y0] = root(a), far = q ? hypot(q.x - x0, q.y - y0) : 0, holds = after && G.hands.includes(i), F = b < 0 ? null : foot(s, o, i, b); if (F && F.k > .02) return stand(p, old, a, x0, y0, F, B.R, i); let dir = a.at * (1 + a.fan) * (1 - .35 * max(0, G.con)), px = x0, py = y0, sx = 0, sy = 0; old[0] = p[0] = px; old[1] = p[1] = py;
      for (let j = 1; j < JOINTS; j++){ const k = 2 * j, u = j / JOINTS, wag = sin(v.t * 1.6 - j * .42 + i * 1.3) * .2 * (v.calm ? .3 : 1); dir += sign(a.at || .3) * a.curl * u * .9 - dir * .13; const lx = sin(dir), ly = cos(dir), dx = lx * ct - ly * st, dy = lx * st + ly * ct; let vx = (p[k] - old[k]) * .955, vy = (p[k + 1] - old[k + 1]) * .955; vx += (wu - vx) * .07; vy += (wv - vy) * .07 + .016; old[k] = p[k]; old[k + 1] = p[k + 1];
        const hold = a.stiff * (1 - u) ** 1.4 + .011; let nx = p[k] + vx + (px + dx * step - p[k]) * hold + dy * wag, ny = p[k + 1] + vy + (py + dy * step - p[k + 1]) * hold - dx * wag; if (j > 1){ nx += (px + sx - nx) * .16; ny += (py + sy - ny) * .16; } if (holds){ const w = min(1, u * a.len / max(far, 1)), to = .2 * G.reach; nx += (x0 + (q.x - x0) * w - nx) * to; ny += (y0 + (q.y - y0) * w - ny) * to; }
        if (ny > s.bed - 3) ny = s.bed - 3; const ex = nx - px, ey = ny - py, d = hypot(ex, ey) || 1; sx = ex / d * step; sy = ey / d * step; p[k] = px += sx; p[k + 1] = py += sy; } });
  }
  // an arm that stands on the dock: up and over, like the leg of a spider
  function stand(p, old, a, x0, y0, F, R, i){ const side = sign(a.at || .3), kx = mix(x0, F.x, .7) + side * R * (.12 + .3 * abs(a.at)), ky = mix(y0, F.y, .18) - R * .06 * sin(v.t * 3 + i); for (let j = 0; j < JOINTS; j++){ const u = min(1, j / (JOINTS - 2.2)), w = 1 - u, X = w * w * x0 + 2 * w * u * kx + u * u * F.x + (j === JOINTS - 1 ? side * R * .1 : 0), Y = w * w * y0 + 2 * w * u * ky + u * u * F.y, k = 2 * j, z = j ? .3 * F.k : 1; p[k] += (X - p[k]) * z; p[k + 1] += (Y - p[k + 1]) * z; old[k] = p[k]; old[k + 1] = p[k + 1]; } }

  /* ---- the great one ---- */
  me.eggAt = (s, i) => { const o = s.one; if (!G || !o) return [s.W / 2, s.H / 2]; const [x, y] = eggAt(G.B, G.con, i), t = turnOf(o); return [o.x + x * cos(t) - y * sin(t), o.y + x * sin(t) + y * cos(t)]; };
  me.draw = (s, night, own) => {             // `own` draws one of them in a body of its own, for the moment before they are wrapped up
    if (G && me.is(s)) paint(s, s.one, night, own); };
  me.others = (s, night, up = false, of = null) => { for (const b of crew(s).filter(b => (b.mode === "go") === up && (!of || b === of)).sort((a, b) => b.R - a.R)) with_(b, () => { if (G) paint(s, b, night); }); };          // the small ones: those who swim, or those who are on their way up
  function paint(s, o, night, own){
    const all = o === s.one, B = G.B, turn = turnOf(o), t = s.t - o.since, list = o.ids.map(id => who(s, id)), order = [...list].sort((a, b) => a.r - b.r), pod = (open, wrap) => cocoon(c, { r:B.R * .78, cap:list[0].cap, t:v.t, turn:.05 * sin(v.t * .8), pages:list.map(e => ({ kind:"friend", o:e })), wrap, open, night });
    if (o.mode === "cocoon"){ if (t < .95) for (const e of order) own(e); if (t > .5){ c.save(); c.translate(o.x, o.y); const k = back((t - .5) / .45); c.scale(k, k); pod(0, clamp((t - .8) / 1.6, 0, 1)); c.restore(); } return; }
    if (o.over) v.pier.helm(s, 0); const grow = o.mode === "emerge" ? .42 + .58 * back(min(1, t / 1.2)) : G.grow !== undefined ? .5 + .5 * back(G.grow) : 1, own_ = all ? 1 : grow, at = list.map(e => [(e.x - o.x) / own_, (e.y - o.y) / own_, body(e).r / own_]), eggs = !all ? [] : s.eggs.map(q => ({ cap:q.cap, iris:q.iris, k:q.to !== undefined ? 0 : back((s.t - q.at) / .8) })); c.save(); c.translate(o.x, o.y); c.scale(grow, grow);
    cloak(c, { B, turn, con:G.con, spin:G.spin, t:v.t, night, pleased:G.pleased, energy:o.energy, at, eggs, arms:G.arms.map(p => p.map((q, i) => q - (i % 2 ? o.y : o.x))), beads:G.beads > 0 && G.beads < 1.8 ? B.arms.map((a, i) => ({ i, u:G.beads / 1.2 - i % 5 * .06 })) : [] });
    c.scale(1 / own_, 1 / own_); for (const e of order) eye(e, e.x - o.x, e.y - o.y, turn); c.restore(); if (!all) knit(s, o); else if (on(s)) thread(s, o); if (o.over) v.pier.helm(s, 1);
    // what one of them has caught goes to the heart, and from there to all of them
    if (G.fed){ const u = G.fed.t, e = who(s, G.fed.id), k = 1 - .11 * max(0, G.con), hx = o.x + (B.heart.x * cos(turn) - B.heart.y * sin(turn)) * k, hy = o.y + (B.heart.x * sin(turn) + B.heart.y * cos(turn)) * k; if (e && u < .32) glow(c, mix(e.x, hx, soft(u / .32)), mix(e.y, hy, soft(u / .32)), 34, 1); else if (e && u < .85) for (const q of list) if (q !== e) glow(c, mix(hx, q.x, soft((u - .32) / .5)), mix(hy, q.y, soft((u - .32) / .5)), 30, 1 - .6 * soft((u - .6) / .25)); }
    // what two of them have found out goes to the heart as well, and lights up all the eyes
    if (G.lit){ const u = G.lit.t, k = 1 - .11 * max(0, G.con), hx = o.x + (B.heart.x * cos(turn) - B.heart.y * sin(turn)) * k, hy = o.y + (B.heart.x * sin(turn) + B.heart.y * cos(turn)) * k; for (const id of G.lit.ids){ const e = who(s, id); if (e && u < .3) glow(c, mix(e.x, hx, soft(u / .3)), mix(e.y, hy, soft(u / .3)), 38, 1); } if (u > .26) for (const e of list) if (!G.lit.to || G.lit.to.includes(e.id)) glow(c, e.x, e.y, e.r * 2.1, .55 * (1 - soft((u - .3) / .6))); }
    // one asks the other: it is only a spark, and it goes along the skin
    if (G.ask){ const a = who(s, G.ask.from), b = who(s, G.ask.to), u = soft(G.ask.t / .4); if (a && b){ const x = mix(a.x, b.x, u), y = mix(a.y, b.y, u), dx = x - o.x, dy = y - o.y, d = hypot(dx, dy) || 1, out = 16 * sin(u * PI); glow(c, x + dx / d * out, y + dy / d * out, 26, 1 - .4 * u); } }
    const q = o.crumb && thing(s, o.crumb); if (q && o.mode === "grab"){ if (q.r) v.pier.glim(s, q); else light(c, q.x, q.y, CRUMB, v.t + q.id, 1); } if (o.mode === "emerge" && t < 1.7){ c.save(); c.translate(o.x, o.y); pod(max(.02, t / 1.7), 1); c.restore(); }
    for (const e of list) voice(s, e);
  }
  function eye(e, x, y, turn){
    const b = body(e), k = v.calm ? 0 : 1, [sa, sb] = [b.sq[0] * k, b.sq[1] * k]; c.save(); c.translate(x, y); c.transform(1 + sa, sb, sb, 1 - sa, 0, 0); ball(c, { cap:e.cap, iris:e.iris, mark:e.mark, r:b.r, t:v.t + e.id * 3, turn, gaze:e.g, out:b.out, lid:b.shut > 0 && b.lid < .9 ? max(b.lid, sin(b.shut / .16 * PI)) : b.lid, low:b.low, sad:b.sad, pupil:b.pupil, fx:e.look !== "you" && b.hunts ? "star" : "", gifts:b.gifts }); c.restore();
  }
  // the seams: a few stitches of golden thread between two that sit side by side. Pale ones, if they have only seen how it is done, and dotted ones for what came of it today
  const joint = (a, b) => { const k = a.r / (a.r + b.r); return [mix(a.x, b.x, k), mix(a.y, b.y, k)]; };
  function thread(s, o){
    const today = new Set(s.dock.log.filter(q => q.v === 1 && q.way).map(q => q.way)); for (const [i, j] of seams(o)){ const K = key(i, j), sewing = s.dock.sewing.some(q => key(...q) === K), conf = belief(s, i, j), sure = conf >= SURE && !sewing, n = sure ? 3 : sewing || today.has(K) ? 3 : conf > UNSURE ? conf > UNSURE + 9 ? 2 : 1 : 0; if (n) stitches(who(s, i), who(s, j), n, sure, sure || today.has(K), G.sewn && G.sewn.key === K ? G.sewn.t : 9); }
  }
  // and in a small one they say how happy it is. With gold it is steady
  function knit(s, o){ if (o.odd) return; const l = people(s, o), sure = o.sure !== null, n = sure ? 3 : o.joy > UNSURE + 9 ? 2 : o.joy >= UNSURE ? 1 : 0; if (n) for (const [i, j] of l.length > 3 ? seams(o) : l.flatMap((a, i) => l.slice(i + 1).map(b => [a.id, b.id]))){ const a = who(s, i), b = who(s, j); if (a && b) stitches(a, b, n, sure, sure, G.sewn ? G.sewn.t : 9); } }
  function stitches(a, b, n, sure, full, new_){
    { const [x, y] = joint(a, b), w = Math.atan2(b.y - a.y, b.x - a.x), r = (a.r + b.r) / 2; c.save(); c.translate(x, y); c.rotate(w); c.lineCap = "round"; if (new_ < 1) glow(c, 0, 0, 40, 1 - new_); const list = n === 3 ? [-1, 0, 1] : n === 2 ? [-.5, .5] : [0]; for (const [q, m] of list.map((q, m) => [q, m])){ if (new_ < .18 * m) continue; const L = r * .25, z = q * r * .27; if (!sure) c.setLineDash([.1, 5]); for (const [wide, col] of [[r * .2, INK], [r * .105, sure ? "#ffd24a" : "#fff0b8"]]){ c.beginPath(); c.moveTo(-L, z - r * .07); c.lineTo(L, z + r * .07); c.lineWidth = wide; c.strokeStyle = col; c.globalAlpha = full ? 1 : .7; c.stroke(); } c.setLineDash([]); } c.restore(); }
  }
  // what one of them says, as rings that go out from it
  const voice = me.voice = (s, e) => { const b = body(e); if (!b.says || b.says.t <= 0) return; const u = b.says.t / 1.1, side = e.x < s.W * .7 ? 1 : -1; c.lineCap = "round"; for (let i = 0; i < 3; i++){ const w = u * 1.5 - i * .22; if (w <= 0 || w >= 1) continue; c.beginPath(); c.arc(e.x, e.y, b.r * 1.25 + w * b.says.far, side > 0 ? -.75 : PI - .35, side > 0 ? .35 : PI + .75); c.lineWidth = 6 * (1 - w) + 2; c.strokeStyle = `rgba(23,20,43,${.55 * (1 - w)})`; c.stroke(); c.lineWidth = 3.4 * (1 - w) + 1; c.strokeStyle = `rgba(${PAINT[e.cap].glow},${1 - w})`; c.stroke(); } };
  me.eggs = (s, night) => { for (const e of s.eggs) if (e.to !== undefined) egg(c, e.x, e.y, 13.5 + .5 * sin(v.t * 2.4 + e.x), e, v.t, night); };
  me.name = s => { for (const b of crew(s)) if (names[b.no] > 0){ const q = little.get(b.no), y = b.y - (q ? q.B.H * 1.12 + (q.B.up ? q.B.R * .4 : 0) : b.R * 1.8) - 8; text(b.name, clamp(b.x, 60, s.W - 60), b.mode === "go" ? y : max(s.top + 24, y), 21, min(1, names[b.no] * 1.4), "#ffe9a8"); } if (!G || G.label <= 0 || !s.one) return; const o = s.one, over = o.over && o.mode === "rise"; text(o.name, over ? o.x : clamp(o.x, 90, s.W - 90), max(over ? -1e9 : s.top + 26, o.y - G.B.H * 1.13 - (G.B.up ? G.B.R * .4 : 0) - 8), 27, min(1, G.label * 1.4), "#ffe9a8"); };

  /* ---- the hands. They are held in front of everybody, so that one can see who belongs together ---- */
  const inside = e => e.mode === "cocoon" || e.mode === "egg" || e.mode === "emerge", near = (s, e, o = s.one) => o.ids.map(id => who(s, id)).filter(Boolean).sort((p, q) => hypot(p.x - e.x, p.y - e.y) - hypot(q.x - e.x, q.y - e.y))[0];
  function hold(s, a, b, i){ if (!a || !b || inside(a) && inside(b)) return; if (inside(a)) [a, b] = [b, a]; const d = has(s, a) - has(s, b), u = (v.t * .5 + i * .37) % 1, wide = clamp((hypot(a.x - b.x, a.y - b.y) - a.r - b.r - 130) / 60, 0, 1); if (wide < 1){ c.save(); c.globalAlpha *= 1 - wide; clasp(c, a, b, v.t, { both:!inside(b), seed:i * 1.7, root:.97, beads:abs(d) > .06 ? [d > 0 ? u : 1 - u] : [] }); c.restore(); } if (wide > 0){ c.save(); c.globalAlpha *= .38 * wide; dots(a.x, a.y, b.x, b.y, "#fff0b8", 3, v.t * 12); c.restore(); } }          // one of them has been called away: then they let go for a while, and only a thread is left
  me.hands = s => {
    if (!s.share) return; for (const h of s.hands) for (let i = 1; i < h.length; i++) hold(s, who(s, h[i - 1]), who(s, h[i]), i); for (const b of bodies(s)) if (b.mode !== "exit") b.guests.forEach((id, i) => { const e = who(s, id), a = e && near(s, e, b); if (a) hold(s, a, bodyOf(s, e) ? near(s, a, bodyOf(s, e)) : e, i + 2); }); const o = s.one; if (!o) return;
    if (o.mode === "ring"){ const k = soft((s.t - o.since - .5) / .6); if (k > .02) o.ids.forEach((id, i) => { const a = who(s, id), b = who(s, o.ids[(i + 1) % o.ids.length]); if (hypot(a.x - b.x, a.y - b.y) < 190) hold(s, a, b, i); }); } else if (o.mode !== "cocoon") o.guests.forEach((id, i) => { const e = who(s, id); if (e) hold(s, near(s, e), e, i + 3); });
  };

  /* ---- asking, giving, and being introduced ---- */
  function wish(s, e, to, k){                // a light, in a bubble over its head
    const r = 21, side = to.x > e.x ? 1 : -1, up = e.y - e.r * 1.75 - 2 * r > s.top + 6, x = clamp(e.x + side * e.r * .8, 30, s.W - 30), y = up ? e.y - e.r * 1.75 - r : e.y + e.r * 1.9 + r, a = Math.atan2(e.y - y, e.x - x); c.save(); c.translate(x, y + 2 * sin(v.t * 3)); c.scale(k, k); c.beginPath(); c.arc(0, 0, r, a + .34, a - .34 + TAU); c.lineTo(cos(a) * r * 1.55, sin(a) * r * 1.55); c.closePath(); c.fillStyle = "#fffaec"; c.fill(); c.lineJoin = "round"; c.lineWidth = 3.4; c.strokeStyle = INK; c.stroke(); light(c, 0, 0, 7.4, v.t, 1); c.restore();
  }
  me.deals = s => {
    if (!s.share) return; const n = beatOf(s); for (const d of s.deals){ const a = who(s, d.a), b = who(s, d.b); if (!a || !b) continue;
      if (d.kind === "ask" && d.step < 2) wish(s, b, a, back(min(1, (n - d.at) * 2.4 + (d.step ? 1 : 0))));
      if (d.kind === "meet" && d.step < 2){ const far = hypot(b.x - a.x, b.y - a.y) || 1, k = max(3, round(far / 24)); for (let i = 0; i < k; i++){ const w = (i + v.t * 1.6 % 1) / k, u = w < .5 ? w : 1 - (w - .5), x = mix(a.x, b.x, u), y = mix(a.y, b.y, u) - 12 * sin(u * PI); if (hypot(x - a.x, y - a.y) < a.r + 5 || hypot(x - b.x, y - b.y) < b.r + 5) continue; c.beginPath(); c.arc(x, y, 3.6, 0, TAU); c.fillStyle = "#ffe27a"; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); } }
      if (d.step === 2){ const f = who(s, d.from), t = who(s, d.to), u = clamp((n - d.at) / 3, 0, 1); if (!f || !t) continue; const at = clasp(c, f, t, v.t, { both:false, reach:soft(u * 1.5), root:.97 }); light(c, ...at(soft(u * 1.5)), CRUMB, v.t, 1); }
    }
    // whoever has just been greeted would like to meet somebody
    const h = s.hello, e = h && who(s, h.id), left = h ? LISTENS - (n - h.at) : 0; const q = e && bodyOf(s, e); if (e && left > 0 && !s.deals.some(d => d.kind === "meet" && (d.a === e.id || d.b === e.id)) && !(q && ["ring", "cocoon", "emerge", "sleep", "rise", "go", "exit"].includes(q.mode))){
      const r = q ? q.R * 1.62 : e.r * 1.85, x = q ? q.x : e.x, y = q ? q.y - q.R * .3 : e.y, k = min(1, left / 2, (n - h.at) * 2); c.save(); c.translate(x, y); c.rotate(v.t * .7); c.globalAlpha = k; c.lineCap = "round"; const gap = TAU * r / 12; c.setLineDash([gap * .5, gap * .5]); for (const [w, col] of [[9, INK], [5, "#ffe27a"]]){ c.beginPath(); c.arc(0, 0, r + 3 * sin(v.t * 4), 0, TAU); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } c.restore(); }
  };
  const dots = (x1, y1, x2, y2, col, w, run) => { c.setLineDash([.1, 11]); c.lineDashOffset = -run; c.lineCap = "round"; for (const [k, q] of [[w + 3, "rgba(23,20,43,.55)"], [w, col]]){ c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = k; c.strokeStyle = q; c.stroke(); } c.setLineDash([]); };
  const halo = (x, y, r, a = 1) => { c.save(); c.translate(x, y); c.rotate(v.t * .8); c.globalAlpha = a; c.lineCap = "round"; const gap = TAU * r / 10; c.setLineDash([gap * .5, gap * .5]); for (const [w, col] of [[7.6, INK], [4.2, "#ffe27a"]]){ c.beginPath(); c.arc(0, 0, r + 2.4 * sin(v.t * 5), 0, TAU); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } c.restore(); };
  me.dots = dots; me.halo = halo;
  // where the mark of one of them is: outside, on the side where it sits
  const over = (s, e) => { const o = s.one, dx = e.x - o.x, dy = e.y - o.y, d = hypot(dx, dy), a = d < 14 ? -PI / 2 : Math.atan2(dy, dx), r = e.r + 27; return [clamp(e.x + cos(a) * r, 26, s.W - 26), clamp(e.y + sin(a) * r + 11, s.top + 30, s.bed - 8)]; };
  me.marks = s => {
    const o = s.one; if (!on(s) || !me.is(s) || !o.spots) return; const n = beatOf(s); for (const q of o.spots){
      const a = who(s, q.a), b = q.b === null ? null : who(s, q.b), g = thing(s, q.k); if (!a || !g) continue; const room = q.k === BUBBLE, u = min(1, (n - q.at) * 1.6), from = e => { const d = hypot(g.x - e.x, g.y - e.y) || 1; return [e.x + (g.x - e.x) / d * e.r, e.y + (g.y - e.y) / d * e.r]; }, r = g.r || CRUMB; { const [x, y] = from(a); dots(x, y, mix(x, g.x, u), mix(y, g.y, u), b ? "#ffe27a" : "#fffdf0", 3.4, v.t * 26); }
      if (b){ const w = min(1, (n - q.m) * 2.2), [x, y] = from(b), k = clamp((n - q.m) / (room ? PEERS : LOOKS), 0, 1); dots(x, y, mix(x, g.x, w), mix(y, g.y, w), "#ffe27a", 3.4, v.t * 26); c.beginPath(); c.arc(g.x, g.y, mix(room ? r + 34 : 46, r + 9, soft(k)), 0, TAU); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = "#ffe27a"; c.stroke(); continue; }
      const [x, y] = over(s, a); text("?", x, y + 3 * sin(v.t * 6), 42 * back(u), 1, "#fff6c8");
    }
  };
  me.words = () => { for (const w of words){ const u = w.t / 2; text(w.say, w.x, w.y - 34 * soft(u * 1.3), 34 * back(min(1, w.t * 4)), 1 - u ** 4, PAINT[w.cap].light); } };

  /* ---- at night: those who have gone up together are one picture ---- */
  me.sky = (s, night) => { if (night < .02) return; for (const g of figures(s)){ const P = g.ids.map(id => known(s, id)).filter(e => e && e.mode === "star").map(e => seatAt(s, e.seat)); if (P.length < 2) continue; const x = P.reduce((a, p) => a + p[0], 0) / P.length, y = P.reduce((a, p) => a + p[1], 0) / P.length; P.sort((a, b) => Math.atan2(a[1] - y, a[0] - x) - Math.atan2(b[1] - y, b[0] - x)); c.beginPath(); P.forEach((p, i) => c[i ? "lineTo" : "moveTo"](...p)); c.closePath(); c.lineWidth = 1.8; c.strokeStyle = `rgba(255,240,190,${.55 * night})`; c.stroke(); } };
  return me;
}
// all those who went up together, the great ones and the small ones
export const figures = s => [...s.great, ...(s.lab ? s.lab.past.filter(q => q.end === "stars") : [])];
export { HUNTS };
/* The great one where there is no water: in its window, in its book and on a card. `g` is s.one, or one of s.great, or a small one. About 1 high and wide, round the middle */
const built = new Map();
export function portrait(c, s, g, t, { night = 0, energy = .8, con = 0, eggs = [], look = () => ({}) } = {}){
  const list = g.ids.map(id => known(s, id)).filter(Boolean), key = s.seed + g.name + list.length; if (!list.length) return; if (!built.has(key)){ const q = g.seats && g.seats.length === list.length ? g : sitting(list); built.set(key, build(q.seats.map((p, i) => ({ ...p, cap:list[i].cap, form:list[i].form || "along" })), q.heart)); }
  const B = built.get(key), k = 1 / (B.R * 3.5), z = 1 - .11 * con; c.save(); c.scale(k, k); c.translate(0, B.R * .22); cloak(c, { B, con, spin:t * .14, t, night, energy, eggs }); B.parts.map((p, i) => [p, list[i], i]).sort((a, b) => a[0].r - b[0].r).forEach(([p, e, i]) => { c.save(); c.translate(p.x * z, p.y * z); ball(c, { cap:e.cap, iris:e.iris, mark:e.mark, r:p.r, t:t + i * 3, gaze:0, out:.6, lid:.14, low:.3, pupil:1, ...look(e, i) }); c.restore(); }); c.restore();
}
