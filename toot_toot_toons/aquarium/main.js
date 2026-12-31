// The page of the Eyequarium: what can be pressed, what is written where, and the clock. What happens in the tank is
// sim.mjs, how it looks is view.js, what is heard is score.mjs and sound.js, and what is said is caption.mjs and story.mjs.
import { newTank, advance, feed, poke, fit, lookAngle, turnTo, beatOf, dayOf, inTurn, sunUp, awake, clamp, who, known, BEAT, CAST, PAGES, ROUND, TURN, WAYS } from "./sim.mjs"; import { CAP, lasting, settle, told, upgrade } from "./family.mjs";
import { makeView } from "./view.js"; import { creature, cocoon, shapeOf, pagePaint, PAINT, PAGE, INK } from "./art.js"; import { dream } from "./dream.js"; import { dayLight } from "./machine.js"; import { chart, lifeOf, FAR_IN, focus as within, make, nearer, numbers, skyMap, trusts } from "./sky.js";
import { hear, beat, bloop, songOf } from "./score.mjs"; import { makeSound } from "./sound.js"; import { makeTeller, soonOf, lookLine } from "./caption.mjs"; import { big, count, eyes, from, lineOf, listed, grewOf, madeOf, nth, number, titleOf, outOf, moodOf, someOf } from "./story.mjs";
import { EGGS, SIZE, THIRD, WHOLE, chainOf, holds, turns, visit } from "./together.mjs"; import { dive, elders, pupils, teach as lesson } from "./deep.mjs"; import { portrait } from "./company.js"; import { beside, key, seams, isLight, on, ready, sewn, thing, tickle } from "./dock.mjs";
import { ui, hush, links, hovers } from "../ui.js";

// ?seed=7 is the tank that 7 makes. ?grown=7 is for trying what comes after the finale: a tank that has been looked after until all
// five were grown. ?together=7 is for what comes a year later, when they can share. ?dock=7 is for the night after the first great one
// has gone, ?second=7 for the morning on which there is a second one, ?third=7 for the third, and ?big=7 for the tank it takes its eggs to. Each is kept apart from your own
const $ = q => document.querySelector(q), asked = new URLSearchParams(location.search), STAGES = ["grown", "together", "dock", "second", "third", "big"], stage = STAGES.findLast(k => asked.get(k)), older = stage && asked.get(stage), later = STAGES.indexOf(stage) > 0, KEY = "eyequarium" + (older ? "-" + stage : ""), body = document.body, water = $("#water"), book = $("#book"), sky = $("#sky"), TAU = Math.PI * 2;
const remember = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e){ /* it will have to do without */ } return null; };
const view = makeView(water, { calm:matchMedia("(prefers-reduced-motion: reduce)").matches }), sound = makeSound(), RATE = 4;
// mode: ready (a card is up, and nothing has begun), play, hint (it waits for the first light), pause, book (or the sky), end (a card is up, and the tank waits)
let s = null, teller = makeTeller(), mode = "ready", last = 0, counted = -1, aim = null, hint = null, taught = !!older || remember(KEY + "-taught") === "yes", endAt = Infinity, savedAt = 0, came = "ready", open = 0, singing = null, slow = 0, rate = 1, due = null, chosen = 0, tab = "map", shown = [];

/* ---- a tank, new or as it was left ---- */
const whole = q => q && q.t > 0 && q.W > 0 && Array.isArray(q.crumbs) && Array.isArray(q.eyes) && q.eyes.length > 0 && q.eyes.every(e => e && [e.x, e.y, e.r, e.energy].every(Number.isFinite) && Array.isArray(e.pages)) && (q.v === 1 ? q.eyes.length === CAST.length : (q.v === 2 || q.v === 3 && ["deals", "hands", "eggs", "great", "cards"].every(k => Array.isArray(q[k])) && (!q.one || ["x", "y", "R", "energy"].every(k => Number.isFinite(q.one[k]))) && (!q.dock || ["glims", "log", "sewing"].every(k => Array.isArray(q.dock[k])) && !!q.dock.pairs)) && Array.isArray(q.gone) && Array.isArray(q.past) && q.eyes.every(e => e.hope && Array.isArray(e.log)));
function kept(){ try { const q = JSON.parse(remember(KEY)); if (whole(q)) return upgrade(q); } catch (e){ /* there is none, or it cannot be read */ } return null; }
function save(){ if (!s || !s.t) return; savedAt = s.t; remember(KEY, JSON.stringify(s)); }
function use(tank){ s = tank; teller = makeTeller(); view.clear(s); counted = Math.floor(beatOf(s) + 1e-6); if (!s.t) counted = -1; hint = due = null; savedAt = s.t; endAt = s.done && !s.seen ? s.t + 1 : Infinity; speed(1); layout(); words(); windows(true); }
const seed = () => Number(older || asked.get("seed")) || 1 + Math.floor(Math.random() * 1e9), fresh = () => older ? raised(seed()) : newTank({ seed:seed() });
function raised(seed){                     // somebody who has time drops a light in front of whoever is hungry, until the night after the finale is nearly over
  const q = newTank({ seed, W:1100, H:640 }); let at = 0;
  for (let i = 0; i < 12000 && !(q.done && inTurn(q) > TURN - 5); i++){
    if (q.t > at && q.feeder.have){ const e = q.eyes.filter(e => e.mode === "swim" && e.energy < .7 && WAYS.includes(e.look) && Math.abs(turnTo(e.g, lookAngle(q, e))) < .3).sort((a, b) => a.energy - b.energy)[0]; if (e){ feed(q, e.x + Math.cos(e.g) * (e.r + 85), e.y + Math.sin(e.g) * (e.r + 85)); at = q.t + 4; } }
    advance(q, .1);
  }
  q.seen = true; if (later){ settle(q); q.fam.years = 1; q.said = []; } if (STAGES.indexOf(stage) > 1) onwards(q); return q;       // and for a tank in which they can share, the year is taken as read
}
function onwards(q){                       // and goes on, and introduces them to each other, until there has been a great one, or there is another
  let at = 0, next = null, wait = 0; const hello = e => poke(q, e.id, e.x + 3, e.y + 3), there = () => stage === "big" ? !!q.big : stage === "dock" ? q.great.length > 0 : q.great.length > (stage === "third" ? 1 : 0) && !!q.one && q.one.mode === "swim"; for (let i = 0; i < 90000 && !there(); i++){
    if (stage === "big" && q.one && q.one.no > 2 && q.dock) for (const [a, b] of q.one.seats ? seams(q.one) : []) q.dock.pairs[key(a, b)] = 200;          // (to see the new tank, its eyes need not learn anything first)
    if (q.t > at && q.feeder.have){ const e = q.eyes.filter(e => e.mode === "swim" && e.energy < .72 && WAYS.includes(e.look) && Math.abs(turnTo(e.g, lookAngle(q, e))) < .25).sort((a, b) => a.energy - b.energy)[0]; if (e){ feed(q, e.x + Math.cos(e.g) * (e.r + 85), e.y + Math.sin(e.g) * (e.r + 85)); at = q.t + 2.5; } else if (q.one && q.one.mode === "swim" && q.one.energy < .6){ const o = q.one, z = o.x < q.W / 2 ? 1 : -1; feed(q, o.x + z * (o.R + 110), o.y); at = q.t + 5; } }
    if (q.t > wait && sunUp(q)){ wait = q.t + 1.5; const l = q.eyes.filter(awake), a = next !== null ? who(q, next) : l[Math.floor(q.t) % Math.max(1, l.length)]; if (next !== null){ const b = a && l.find(e => e !== a && !(chainOf(q, a.id) || []).includes(e.id)); if (b) hello(b); next = null; wait = q.t + 14; } else if (a){ hello(a); next = a.id; } }
    advance(q, .1); }
  q.cards = ["share", "one", ...(STAGES.indexOf(stage) > 3 ? ["dock", "two"] : [])]; q.said = []; for (const g of q.great) g.seen = true;
}
function layout(){                         // the tank is as wide and as high as its place on the page, in its own units
  const r = water.getBoundingClientRect(); if (r.width < 20 || r.height < 20) return;
  const asp = r.width / r.height, W = Math.sqrt(clamp(r.width * r.height * 1.25, 400e3, 620e3) * asp) * (s.big ? SIZE : 1), { W:w, top, bed } = s; fit(s, W, W / asp); view.size(s);
  if (hint && hint.no !== undefined){ const q = hint.way === "pupil" ? who(s, hint.id) : elders(s).at(-1); hint.x = q.x; hint.y = q.y; } else if (hint){ const e = hint.to === undefined ? null : who(s, hint.to); hint.x = e ? e.x : hint.x * s.W / w; hint.y = e ? e.y : s.top + (hint.y - top) * (s.bed - s.top) / (bed - top); }          // where to tap goes along
  view.frame(s, 0, { hint });      // drawn at once, for a canvas that has changed its size is empty
}

/* ---- the clock ---- */
function go(to){ mode = to; body.dataset.state = to; const busy = to === "play" || to === "hint"; $("#pause").disabled = to === "ready" || to === "end"; for (const b of document.querySelectorAll("#eyes button")) b.disabled = to === "ready"; for (const b of document.querySelectorAll("#tools button")) b.disabled = !busy; }
function turn(dt, now){                    // `now` is when this frame is, in seconds; null for no sound. When the days go fast, only the clock is heard
  const events = advance(s, dt), is = s.t + s.over, when = t => now - (is - t) / rate;
  for (const e of events){ view.hear(e, s); teller.hear(e, s); if (now !== null && rate === 1) sound.play(hear(e, s), when(e.t)); after(e); }
  const n = Math.floor(beatOf(s) + 1e-6); if (now !== null && n > counted) sound.play(beat(n, s).slice(0, rate === 1 ? 9 : 1), when(n * BEAT)); counted = n; teller.at(s);
}
function after(e){
  if (e.type === "pupil" && !e.called && !s.cards.includes("sent")) s.cards.push("sent"); if (e.type === "both" && e.by === "you" && !s.cards.includes("two")) s.cards.push("two");
  if (e.type === "eat" && e.way && !e.alone) learnt(); if (e.type === "all"){ endAt = s.t + ROUND * BEAT; save(); } if (e.type === "families" || e.type === "year") due = e; if (e.type === "sunrise" || e.type === "dreamt" || e.type === "emerge" || e.type === "born" || e.type === "star" || e.type === "hands" || e.type === "whole" || e.type === "egg" || e.type === "slept" || e.type === "taught" || e.type === "kindle" || e.type === "shine" || e.type === "crossed" && (e.takes && close(innerWidth < 700), true) || e.type === "noise" && e.what === "lamp") save();
}
const cards = () => { if (s.t >= endAt) ending(); else if (due){ const e = due; due = null; if (e.type === "year") yearly(e.n); else families(); } else if (s.share){ sharing(); if (mode === "play" && s.big) deeper(); if (mode === "play" && s.big && s.deep) sending(); } };
function frame(ms){
  requestAnimationFrame(frame); const dt = clamp((ms - last) / 1000, 0, .1); last = ms; if (document.hidden || !s) return;
  if (mode === "play"){ turn(dt * rate, ms / 1000); if (mode === "play" && !taught) teach(); if (mode === "play" && s.one && s.one.spots && s.cards.includes("dock") && !s.cards.includes("two")) beckon(); words(); cards(); if (mode === "play" && s.t - savedAt > 12 * rate) save(); keepUp(dt); }
  if (mode === "play" || mode === "ready") view.frame(s, mode === "play" ? dt * rate : dt, { aim:mode === "play" ? aim : null }); else if (mode === "hint") view.frame(s, 0, { hint });
  windows(); if (book.open) reading(ms / 1000); else if (mode === "end") party(ms / 1000);
}
// a machine that cannot keep up draws fewer dots. (One that only saves its battery shows 30 pictures a second, and is let be)
function keepUp(dt){ slow += (dt - slow) * .02; if (slow > .04 && view.sharp > .45 && s.t > 3){ view.sharp *= .8; slow = .016; view.size(s); } }

/* ---- the first light: the tank stops, and waits for the player as long as it takes ---- */
function teach(){
  const b = beatOf(s); if (b < 13 || !s.feeder.have || b % TURN > 50) return;
  for (const e of s.eyes){
    if (e.mode !== "swim" || !WAYS.includes(e.look) || b < 22 && e.look !== "up" || e.next - b < 1.6 || Math.abs(turnTo(e.g, lookAngle(s, e))) > .15) continue;
    const d = e.r + 80, x = e.x + Math.cos(e.g) * d, y = e.y + Math.sin(e.g) * d; if (x < 60 || x > s.W - 120 || y < s.top + 44 || y > s.bed - 44) continue;
    if (s.eyes.some(o => o !== e && Math.hypot(o.x - x, o.y - y) < o.r + 48) || s.crumbs.some(c => Math.hypot(c.x - e.x, c.y - e.y) < 190)) continue;
    hint = { id:e.id, x, y, way:e.look }; go("hint"); $("#plaque").dataset.now = "hint"; write(lookLine(e, e.look), "They only eat what they look at. Tap the light in front of its eye."); return;
  }
}
// and the first time that one of the eyes of the great one wonders about something, it waits once more, and shows which one could look too. It
// chooses a light, if there is one before the afternoon, that none of the small ones is about to take. And whoever has found it out alone is not told
function beckon(){
  const o = s.one, n = beatOf(s), q = o.spots.find(q => q.help && q.b === null && n - q.at > 1.2 && n - q.at < 6), c = q && thing(s, q.k), far = e => Math.hypot(e.x - c.x, e.y - c.y); if (!c || s.dream || o.day === dayOf(s) && inTurn(s) < 40 && !isLight(s, q.k) || s.eyes.some(e => awake(e) && (e.crumb === q.k || far(e) < 170))) return; const a = who(s, q.a), b = beside(o, q.a).filter(id => !o.spots.some(z => z.a === id || z.b === id)).map(id => who(s, id)).sort((x, y) => far(x) - far(y))[0]; if (!b || far(a) > q.far || far(b) > q.far * 1.2) return;
  s.cards.push("two"); speed(1); hint = { id:a.id, to:b.id, k:q.k, x:b.x, y:b.y, r:b.r, way:"beside" }; go("hint"); $("#plaque").dataset.now = "hint"; const lines = [`${a.name} sees something. Is it a light?`, "One eye alone cannot tell. Tap the one beside it."]; teller.asks(s, q.k, ...lines); write(...lines);
}
// and in the big tank, once, how somebody is sent to an elder: tap the one, and then the other
function toElder(id, way){
  const e = who(s, id), o = elders(s).at(-1); hint = { id, no:o.no, way, ...(way === "pupil" ? { x:e.x, y:e.y, r:e.r } : { x:o.x, y:o.y, r:o.R }) }; if (mode !== "hint") speed(1); go("hint"); $("#plaque").dataset.now = "hint";
  write(...(way === "pupil" ? [`${o.name} can teach ${e.name} how to make a light.`, `First, tap ${e.name}.`] : [`${e.name} is listening.`, `Now tap ${o.name}, and it swims there.`])); view.frame(s, 0, { hint });
}
function sending(){ if (!s.cards.includes("deep") || s.cards.includes("sent") || s.dream || s.deep.bright !== null) return; const e = pupils(s).find(e => e.y < s.bed - 40); if (!e) return; s.cards.push("sent"); toElder(e.id, "pupil"); }
function learnt(){ if (!taught){ taught = true; remember(KEY + "-taught", "yes"); } }

/* ---- the water ---- */
const under = (x, y) => s.eyes.filter(e => e.mode !== "rise" && Math.hypot(e.x - x, e.y - y) < e.r + (s.big ? 15 : 7)).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0] || inBell(x, y);
function inBell(x, y){ const o = s.one; if (!o || o.mode === "ring" || o.mode === "rise") return; const R = o.R, dx = (x - o.x) / (R * 1.4), dy = (y - o.y + R * .45) / (R * 1.2); if (dx * dx + dy * dy < 1) return o.ids.map(id => known(s, id)).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0]; }
const glimmerAt = (x, y) => s.dock && s.dock.glims.find(g => !g.home && !g.seen && Math.hypot(g.x - x, g.y - y) < g.r + 12);
const outside = x => x < 0 || x > s.W;          // where the camera goes along with somebody who leaves, there is nothing to tap
function tap(x, y){
  if (mode === "hint" && hint.no !== undefined){ if (Math.hypot(x - hint.x, y - hint.y) > hint.r * 1.3 + 24) return void ui("dud"); if (hint.way === "pupil") return toElder(hint.id, "elder"); const { id, no } = hint; hint = null; go("play"); view.whom = id; lesson(s, id, no); return; }
  if (mode === "hint" && hint.way === "beside"){ const e = under(x, y); if (!e || !beside(s.one, hint.id).includes(e.id)) return void ui("dud"); hint = null; go("play"); return poke(s, e.id, x, y); }
  if (mode === "hint"){ const e = under(x, y); if (Math.hypot(x - hint.x, y - hint.y) > 62 || e && e.id === hint.id && Math.hypot(x - hint.x, y - hint.y) > 40) return void ui("dud"); feed(s, hint.x, hint.y); s.sure = hint.id; hint = null; learnt(); teller.still(s, 4); return go("play"); }
  if (mode !== "play" || outside(x)) return; const g = glimmerAt(x, y); if (g) return void tickle(s, g.id); const e = under(x, y); if (e && (e.mode !== "out" || !s.feeder.have)) { view.whom = e.id; return poke(s, e.id, x, y); }
  const i = e ? -1 : view.abyss.at(s, x, y), o = e || i >= 0 ? null : view.abyss.elder(s, x, y); if (i >= 0) return void dive(s, i); if (o) return visit(s, o.no); feed(s, x, clamp(y, s.top + 14, s.bed - 9));
}
water.addEventListener("pointerdown", e => { if (e.button) return; sound.wake(); const [x, y] = view.at(e.clientX, e.clientY); aim = e.pointerType === "mouse" && !outside(x) ? { x, y } : null; tap(x, y); });
water.addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || !s) return; const [x, y] = view.at(e.clientX, e.clientY), over = mode === "play" && under(x, y), any = over || mode === "play" && (glimmerAt(x, y) || view.abyss.at(s, x, y) >= 0 || view.abyss.elder(s, x, y)); view.over = over ? over.id : null; water.classList.toggle("near", !!any); aim = any || outside(x) ? null : { x, y }; });
water.addEventListener("pointerleave", () => { aim = view.over = null; });
water.addEventListener("keydown", e => {
  if (mode !== "play" && mode !== "hint" || e.ctrlKey || e.metaKey || e.altKey) return; const step = { ArrowLeft:[-1, 0], ArrowRight:[1, 0], ArrowUp:[0, -1], ArrowDown:[0, 1] }[e.key];
  if (step){ aim ||= { x:s.W / 2, y:(s.top + s.bed) / 2 }; aim = { x:clamp(aim.x + step[0] * 26, 24, s.W - 24), y:clamp(aim.y + step[1] * 26, s.top + 14, s.bed - 10) }; }
  else if (e.key === " " || e.key === "Enter"){ if (mode === "hint") tap(hint.x, hint.y); else if (aim){ if (!e.repeat){ const i = view.abyss.at(s, aim.x, aim.y), o = view.abyss.elder(s, aim.x, aim.y); if (i >= 0) dive(s, i); else if (o) visit(s, o.no); else feed(s, aim.x, aim.y); } } else aim = { x:s.W / 2, y:(s.top + s.bed) / 2 }; }
  else if (mode === "play" && /^[1-8]$/.test(e.key) && !e.repeat){ const f = folk()[e.key - 1], q = f && (f.all ? known(s, asker() ?? s.one.lead) : f); if (q) poke(s, q.id, q.x, q.y + q.r * .5); } else if (mode === "play" && s.big && e.key.toLowerCase() === "e" && !e.repeat){ const o = elders(s).at(-1); if (o) visit(s, o.no); } else return; sound.wake(); e.preventDefault();
});
// when one of its eyes wonders, the key of the great one is for the eye beside it
const asker = () => { const o = s.one, q = o.spots && o.spots.find(q => q.help && q.b === null); return q ? beside(o, q.a).find(id => !o.spots.some(z => z.a === id || z.b === id)) : undefined; };
view.onBubble = (x, r) => { if (mode === "play" && rate === 1) sound.play([bloop(x, r)], performance.now() / 1000); };

/* ---- the plate under the tank ---- */
function write(one, two = ""){ for (const [q, t] of [["#one", one], ["#two", two]]){ const p = $(q); if (p.textContent === t) continue; p.textContent = t; p.classList.remove("new"); void p.offsetWidth; p.classList.add("new"); } }
function words(){ if (mode === "hint") return; write(teller.one, teller.two); const d = "Day " + dayOf(s), y = s.fam && dayOf(s) > s.fam.day ? s.season : ""; if ($("#day").dataset.is !== d + y){ $("#day").dataset.is = d + y; $("#day").replaceChildren(d, ...(y ? [make("small", {}, " " + y)] : [])); } if ($("#fast").hidden === !!s.fam) $("#fast").hidden = !s.fam; if ($("#near").hidden === !!s.big) $("#near").hidden = !s.big; }

/* ---- the three buttons on the stones: the instruments, a faster clock, and the sky ---- */
const SHOWS = ["", "grid", "dials"], PANEL = { "":["Instruments: off", "", ""], grid:["Instruments: the grid", "The grid shows where each of them looks: the brighter, the surer it is of a light.", "Its square is how full it is. Gold is where a light was found."], dials:["Instruments: the dials", "Gold is how full it is. The blue arms are how sure it is of a light up, along and down.", "The dots are today's looks. Tonight it sleeps on them, and the arms move."] };
function instruments(){ view.show = SHOWS[(SHOWS.indexOf(view.show) + 1) % 3]; view.over = null; const [name, one, two] = PANEL[view.show], b = $("#panel"); ui(view.show ? "on" : "off"); b.dataset.show = view.show; b.title = b.ariaLabel = name; b.setAttribute("aria-pressed", String(!!view.show)); body.classList.toggle("panel", !!view.show); if (one) teller.show(s, one, two); else teller.still(s, 1); if (mode === "play") words(); }
function speed(to){ if (rate === to) return; rate = teller.rate = to; const b = $("#fast"); b.setAttribute("aria-pressed", String(to > 1)); sound.hush(); }
$("#panel").addEventListener("click", instruments); $("#fast").addEventListener("click", () => { ui(rate > 1 ? "off" : "on"); speed(rate > 1 ? 1 : RATE); }); $("#stars").addEventListener("click", () => heaven());
function close(on){ view.close = on; const b = $("#near"); b.setAttribute("aria-pressed", String(on)); b.title = b.ariaLabel = on ? "Look at all of it" : "Look closer"; } $("#near").addEventListener("click", () => { ui(view.close ? "off" : "on"); close(!view.close); });
document.addEventListener("keydown", e => { if (mode !== "play" || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const b = { i:"#panel", f:"#fast", s:"#stars", c:"#near" }[e.key.toLowerCase()]; if (b && !$(b).hidden){ sound.wake(); $(b).click(); } });

/* ---- the round windows: a face, how full it is, and the pages it has ---- */
const sized = (c, px) => { const k = Math.min(2, devicePixelRatio || 1), w = Math.round(px * k); if (c.width !== w || c.height !== w) c.width = c.height = w; const x = c.getContext("2d"); x.setTransform(w / 100, 0, 0, w / 100, 0, 0); x.clearRect(0, 0, 100, 100); return x; };
const blend = (a, b, k) => "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",") + ")";
function sea(c, day, h = 100){ const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, blend([44, 52, 116], [196, 236, 246], day)); g.addColorStop(1, blend([14, 18, 58], [62, 146, 196], day)); c.fillStyle = g; }
function face(c, e, r, t, o = {}){         // as it is in the tank just now, or as it was
  const b = view.body(e), lean = clamp(turnTo(0, (e.a ?? -Math.PI / 2) + Math.PI / 2), -.7, .7); if (e.mode === "cocoon") return cocoon(c, { r, cap:e.cap, t, pages:e.pages, night:o.night || 0 });
  creature(c, { cap:e.cap, iris:e.iris, mark:e.mark, bud:0, old:e.old, r, t:t + e.id * 3, turn:lean, gaze:e.g ?? 0, out:b.out, lid:b.lid, low:b.low, sad:b.sad, pupil:b.pupil, con:clamp(b.con, -.4, 1), shape:shapeOf(b.form), gifts:b.gifts, night:o.night || 0, glow:0, ...o });
}
const folk = () => s.one && s.one.mode !== "ring" ? [{ all:true, id:"g" + s.one.no, name:s.one.name }, ...s.eyes.filter(e => e.mode !== "one")] : s.eyes, great = id => typeof id !== "string" ? null : s.one && "g" + s.one.no === id ? s.one : s.great.find(g => "g" + g.no === id) || null;
const rows = new Map(); let whose = 0, saidAt = 0;
function row(e){
  const [name, no] = e.name.split(" "), c = make("canvas", { "aria-hidden":"true" }), m = make("span", { class:"marks" }, ...Array.from({ length:e.all ? EGGS : PAGES }, () => make("i"))), b = make("button", { on:{ click:() => read(e.id) } }, c, make("b", {}, name, no ? make("small", {}, " " + no) : ""), m), li = make("li", { class:e.all ? "all" : null }, b); b.disabled = mode === "ready"; return { li, b, c, m, said:"" };
}
function seats(){                          // one for everybody who is in the tank
  const ul = $("#eyes"), all = folk(); for (const [id, q] of rows) if (!all.some(e => e.id === id) || rows.tank !== s.seed){ q.li.remove(); rows.delete(id); } rows.tank = s.seed;
  for (const e of all) if (!rows.has(e.id)){ const q = row(e); rows.set(e.id, q); ul[e.all ? "prepend" : "append"](q.li); } ul.style.setProperty("--n", all.length); ul.classList.toggle("many", all.length > 6);
}
function windows(all = false){
  const here = folk(); if (all || rows.size !== here.length || here.some(e => !rows.has(e.id))){ seats(); all = true; }
  const u = inTurn(s) / TURN, day = dayLight(u), now = performance.now() / 1000, list = all ? here : [here[whose = (whose + 1) % here.length]];
  for (const e of list){ const { c } = rows.get(e.id), x = sized(c, 76), at = mode === "play" || mode === "ready" ? now : s.t; x.save(); x.beginPath(); x.arc(50, 50, 41, 0, TAU); sea(x, day); x.fill(); x.clip(); x.translate(50, 47); if (e.all) whole_(x, s.one, 92, at, { night:1 - day }); else face(x, e, 21 * (e.gen ? clamp(e.r / 32, .62, 1.12) : 1), at, { night:1 - day }); x.restore();
    const food = e.all ? s.one.mode === "cocoon" ? 1 : s.one.energy : e.mode === "cocoon" || e.adult && !s.fam && e.energy > .3 ? 1 : e.energy, low = food < .3, beatIn = low ? .5 + .5 * Math.sin(now * 5) : 1; x.lineWidth = 11; x.strokeStyle = INK; x.beginPath(); x.arc(50, 50, 43.5, 0, TAU); x.stroke(); x.lineWidth = 6.4; x.strokeStyle = low ? `rgb(${110 + 90 * beatIn},40,30)` : "#7a5420"; x.beginPath(); x.arc(50, 50, 43.5, 0, TAU); x.stroke(); x.strokeStyle = low ? "#ff7a4d" : "#ffcf5a"; x.lineCap = "round"; x.beginPath(); x.arc(50, 50, 43.5, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(food, .02, .999)); x.stroke(); }
  if (!all && now - saidAt < .4) return; saidAt = now;
  if (s.one && here[0].all){ const o = s.one, q = rows.get(here[0].id), n = s.eggs.length, t = `${o.name}, ${o.mode === "cocoon" ? "in a cocoon" : eyes(o.ids.length)}, ${o.energy < .3 ? "hungry, " : ""}with ${count(n, "egg")} of five. Open its book.`; if (q.said !== t){ q.said = t; q.b.setAttribute("aria-label", t); [...q.m.children].forEach((i, k) => { i.style.background = s.eggs[k] ? PAINT[s.eggs[k].cap].skin : ""; }); } }
  for (const e of here){ if (e.all) continue; const q = rows.get(e.id), t = `${e.name}, ${moodOf(e, s)}. ${e.adult ? "Its story is told." : `${e.pages.length} of ${PAGES} pages.`} Open its book.`; if (q.said === t) continue; q.said = t; q.b.setAttribute("aria-label", t); [...q.m.children].forEach((i, n) => { i.style.background = e.pages[n] ? pagePaint(e.pages[n]) : ""; }); }
}

// the great one, `wide` across: a cocoon of all their colours, or what has come out of it
function whole_(c, o, wide, t, more = {}){
  const list = o.ids.map(id => known(s, id)).filter(Boolean), asleep = o.mode === "sleep"; if (o.mode === "cocoon") return cocoon(c, { r:wide * .27, cap:list[0].cap, t, pages:list.map(e => ({ kind:"friend", o:e })), night:more.night || 0 });
  c.save(); c.scale(wide, wide); portrait(c, s, o, t, { energy:o.energy ?? .9, con:.1 + .1 * Math.sin(t * 1.6), eggs:o === s.one ? s.eggs.filter(q => q.to === undefined) : [], look:(e, i) => asleep ? { lid:1 } : { gaze:e.g ?? Math.sin(t * .5 + i * 2) * 3, out:.35, lid:(t + i * .7) % 4.3 < .13 ? 1 : .14 }, ...more }); c.restore();
}

/* ---- the books and the sky lie on top of the tank, which waits ---- */
function lay(dialog, name){ if (mode !== "book"){ came = mode; if (mode === "play") save(); sound.hush(); go("book"); } ui(name); dialog.showModal(); }
function lifted(){ ui("close"); sound.hush(); singing = null; if (book.open || sky.open) return; last = performance.now(); go(came); if (came === "play"){ if (document.hidden) rest(); else sound.wake(); } }
for (const d of [book, sky]){ d.addEventListener("click", e => { if (e.target === d) d.close(); }); d.addEventListener("close", lifted); d.querySelector(".main").addEventListener("click", () => d.close()); }

/* ---- a book ---- */
const COUNT = ["Its story has not begun.", "One page of three.", "Two pages of three."], WHERE = { up:"above", along:"in the current", down:"below" };
const tallyOf = (e, w) => { const log = (e.log || []).filter(q => q.way === w && q.v >= 0 && q.of === undefined); return [e.tally[w][0] + log.length, e.tally[w][1] + log.filter(q => q.v).length]; };
function kin(e){                           // whose child it is, and whose parent, each a way to another book
  const box = $("#kin"), way = id => { const q = known(s, id); return q ? make("button", { class:"name", on:{ click:() => read(id) } }, q.name) : null; }, list = (t, ids) => { const l = ids.map(way).filter(Boolean); return l.length ? make("p", {}, t + " ", ...l.flatMap((b, i) => i ? [" ", b] : [b])) : null; };
  box.replaceChildren(...[make("p", {}, lifeOf(s, e).filter(t => !/^(Child of|Has |Holds|Part of|Went (up|over))/.test(t)).join(" ")), e.from && list("Child of", e.from), e.kids.length && list(e.kids.length > 1 ? "Children:" : "Child:", e.kids), holds(s, e.id).length && list("Holds hands with", holds(s, e.id)), partOf(e)].filter(Boolean)); box.hidden = !s.fam;
}
const greatOf = e => e.mode === "one" ? s.one : e.one ? s.great.find(g => g.no === e.one) : null, book_ = g => make("button", { class:"name", on:{ click:() => read("g" + g.no) } }, g.name), partOf = e => { const g = greatOf(e); return g && g.mode !== "ring" ? make("p", {}, e.mode === "one" ? "Part of " : g.over ? "Went over the dock as part of " : "Went up as part of ", book_(g)) : null; };
// the way to the books before and after this one
function around(id, all){ const at = all.findIndex(q => q.id === id), n = all.length, a = all[(at + n - 1) % n], z = all[(at + 1) % n]; for (const [q, o, t] of [["#before", a, "‹ " + a.name], ["#after", z, z.name + " ›"]]){ $(q).textContent = t; $(q).onclick = () => read(o.id); $(q).style.display = n > 1 && at >= 0 ? "" : "none"; } $("#spread").scrollTop = 0; book.scrollTop = 0; }
const title = name => { const h = $("#bn"); h.textContent = name; h.style.setProperty("--l", name.length); };             // a long name in smaller letters
const hearing = (id, p) => () => { singing = null; sound.wake(); sound.hush(); const cut = 1.5 * BEAT; sound.play(hear({ type:"dream", id, page:p }, s).filter(q => q.t >= cut).map(q => ({ ...q, t:q.t - cut, v:q.v * 1.7 })), performance.now() / 1000); };
// the book of the great one: its pages are its eggs, and each egg has a story of one of them in it
function tome(g){
  const now = g === s.one, list = g.ids.map(id => known(s, id)).filter(Boolean), eggs = now ? s.eggs : g.kids.map(id => { const k = known(s, id); return k && { cap:k.cap, iris:k.iris, name:k.name, out:k.mode !== "egg", page:k.pages[0], first:k.from[0], last:k.from[1] }; }).filter(Boolean), box = $("#kin"), name = id => (known(s, id) || {}).name;
  book.style.setProperty("--c", "#ffe9a8"); title(g.name); $("#bt").textContent = madeOf(list) + "."; $("#songof").textContent = "Hear all of them"; $("#looks").hidden = true; box.hidden = false;
  box.replaceChildren(make("p", {}, now ? g.day ? `It came out on day ${g.day}.` : "Nobody has seen it yet." : g.over ? `Lived ${g.here ? "in the first tank" : "here"} from day ${g.from} to day ${g.to}, and in the ${g.here ? "big one" : "next Eyequarium"} since then.` : `Lived from day ${g.from} to day ${g.to}. A constellation now.`), now && g.day && on(s) || g.sewn !== undefined ? make("p", {}, (n => `${n === list.length ? "All" : n ? big(number(n)) + " of" : "None of"} its ${number(list.length)} seams ${n === 1 || !n ? "is" : "are"} sewn.`)(now ? sewn(s) : g.sewn).replace(/ (is|are) /, now ? " $1 " : (_, w) => w === "is" ? " was " : " were ")) : "", make("p", {}, "It is made of ", ...list.flatMap((e, i) => [i ? " " : "", make("button", { class:"name", on:{ click:() => read(e.id) } }, e.name)])));
  const ul = $("#pages"); ul.textContent = ""; for (let i = 0; i < Math.max(EGGS, eggs.length); i++){ const q = eggs[i], li = make("li", { class:q ? null : "empty" }), text = make("div"), pic = q ? make("button", { "aria-label":"Hear this story", title:"Hear this story", on:{ click:hearing(q.first, q.page) } }, make("canvas")) : make("span"); pic.classList.add("pic"); pic.style.display = "block";
    if (q) text.append(make("small", {}, `The ${nth(i + 1)} egg`), make("p", {}, lineOf(q.page)), make("p", { class:"so" }, `So this story ${q.out ? "has hatched" : "will hatch"} with ${q.name}, who has ${q.page.by.name}'s colour and ${name(q.page.by.id === q.first ? q.last : q.first)}'s eye.`));
    else if (now && i === eggs.length){ const best = turns(s)[0]; text.append(make("p", {}, !g.day ? "It comes out in the morning." : g.energy < WHOLE ? `${g.name} is too hungry to dream. Every light feeds all of it.` : `Tonight it dreams a story of whoever has caught the most${eggs.length ? " and has no egg yet" : ""}.${g.fed[best] ? ` So far that is ${name(best)}, with ${count(g.fed[best], "light")}.` : ""}`)); } li.append(pic, text); ul.append(li); }
  $("#ends").textContent = now ? eggs.length >= EGGS ? `It has all its eggs. As the sun goes down it ${ready(s) && s.one.no >= THIRD && !s.big ? "keeps them this time, and goes" : "lays them on the stones, and then"} ${ready(s) && s.one.no >= THIRD && !s.big ? "to the dock with them" : ready(s) ? "it can get up on the dock" : "it goes up to the stars"}.` : `When it has five eggs, it lays them on the stones, ${on(s) ? "and goes. What two of its eyes do together sews the seam between them. If all of them are sewn, the dock is not too high for it" : "and goes up to the stars"}.` : g.carried ? "It kept its five eggs, and took them over the dock into a tank that is twice as wide and twice as deep." : `It left ${eggs.length === EGGS ? "five eggs" : count(eggs.length, "egg")} on the stones, ${g.over ? "got up on the dock, and crawled to the next Eyequarium" : "and went up to the stars"}.`; around(open, now ? folk() : s.great.map(g => ({ id:"g" + g.no, name:g.name })));
}
function read(id){
  open = id; if (great(id)){ singing = null; sound.hush(); if (!book.open){ lay(book, "open"); $("#close").focus(); } else ui("page"); return tome(great(id)); } $("#looks").hidden = false; const e = known(s, id), gone = ["star", "away", "home"].includes(e.mode); singing = null; sound.hush(); if (!book.open){ lay(book, "open"); $("#close").focus(); } else ui("page");
  book.style.setProperty("--c", PAINT[e.cap].light); title(e.name); $("#bt").textContent = gone ? `${titleOf(e)}. ${e.mode === "away" ? (greatOf(e) || {}).here ? "It lives in the big tank now." : "It lives next door now." : e.mode === "home" ? "It stayed in the first tank." : "A star now."}` : e.adult ? titleOf(e) : COUNT[e.pages.length] || "A whole story."; $("#songof").textContent = e.pages.length ? "Hear its song" : "Hear its name"; kin(e);
  [...document.querySelectorAll("#looks dd")].forEach((d, n) => { const w = WAYS[n], [looks, came] = tallyOf(e, w), i = d.querySelector("i"); i.style.width = Math.round(100 * e.hope[w] / 255) + "%"; i.style.background = PAGE[w]; d.querySelector("span").textContent = looks ? `${looks} look${looks > 1 ? "s" : ""}, ${came || "no"} light${came === 1 ? "" : "s"}` : "not looked yet"; });
  $("#learnt").textContent = e.learnt ? `On day ${e.learnt.day} it hoped for a light ${WHERE[e.learnt.way]}, looked, and there it was.` : "";
  const list = $("#pages"); list.textContent = ""; for (let i = 0; i < Math.max(PAGES, e.pages.length); i++){
    const p = e.pages[i], li = document.createElement("li"), text = document.createElement("div"); let pic; if (p){ pic = make("button", { "aria-label":"Hear this page", title:"Hear this page", on:{ click:hearing(id, p) } }, make("canvas")); }
    else { pic = document.createElement("span"); li.className = "empty"; } pic.classList.add("pic"); pic.style.display = "block";
    const line = (t, c, tag = "p") => { if (t) text.append(make(tag, { class:c || null }, t)); }; if (p){ line(p.told ? from(p) : "Day " + p.day, "", "small"); line(lineOf(p)); line(grewOf(e, p), "so"); } else if (i === e.pages.length) line(soonOf(s, e)); li.append(pic, text); list.append(li);
  }
  $("#ends").textContent = e.adult ? outOf(e) : e.pages.length >= PAGES ? soonOf(s, e) : ""; around(id, gone ? s.gone : s.eyes);
}
let pointer = null; book.addEventListener("pointermove", e => { pointer = [e.clientX, e.clientY]; });
function reading(now){                     // the big face looks at the mouse, and each page goes round and round
  const g = great(open), e = g || known(s, open), c = $("#face"), day = e.mode === "star" || g && g !== s.one && !g.over ? 0 : dayLight(inTurn(s) / TURN), x = sized(c, c.clientWidth || 200), r = c.getBoundingClientRect(), dx = pointer ? pointer[0] - r.x - r.width / 2 : 40, dy = pointer ? pointer[1] - r.y - r.height * .42 : 30, sung = singing ? (now - singing.at) / BEAT : -1; if (singing && sung > singing.beats + 2) singing = null;
  sea(x, day); x.fillRect(0, 0, 100, 100); x.save(); x.translate(50, 43 + 1.6 * Math.sin(now * 1.3)); const shut = e.mode === "sleep" || e.mode === "egg", push = singing ? .5 + .5 * Math.cos(sung * TAU) : .25 + .25 * Math.sin(now * 2.1); if (g) whole_(x, g, 88, now, { night:1 - day, con:push * .6, ...(shut ? {} : { look:(q, i) => ({ gaze:Math.atan2(dy, dx), out:1 - Math.min(.62, Math.hypot(dx, dy) / 500), lid:(now + i * .6) % 4.1 < .14 ? 1 : .14, low:singing ? .7 : .25 }) }) }); else face(x, e, 20 * (e.gen ? clamp(e.r / 32, .7, 1.1) : 1), now, { turn:.08 * Math.sin(now * .9), night:1 - day, ...(shut ? {} : { gaze:Math.atan2(dy, dx), out:1 - Math.min(.62, Math.hypot(dx, dy) / 500), lid:now % 4.1 < .14 ? 1 : .14, low:singing ? .7 : .25, con:push }) }); x.restore();
  const looks = view.looks(s); document.querySelectorAll("#pages li:not(.empty)").forEach((li, i) => { const q = li.querySelector("canvas"), D = 50, y = sized(q, li.firstChild.clientWidth || 104); y.translate(50, 50); const p = g ? g === s.one ? (s.eggs[i] || {}).page : (known(s, g.kids[i]) || { pages:[] }).pages[0] : e.pages[i]; if (p) dream(y, D, p, looks, now + i); li.classList.toggle("on", !!singing && sung >= 2 * i && sung < 2 * i + 2 && i < PAGES); });
}
$("#song").addEventListener("click", () => { const g = great(open), e = known(s, open), now = performance.now() / 1000; sound.wake(); sound.hush(); if (g){ singing = { at:now + .1, beats:g.ids.length / 2 + 11 }; return sound.play(hear({ type:"called", ids:g.ids.filter(id => known(s, id)) }, s), now + .1); } singing = { at:now + .1, beats:songOf(e).beats }; sound.play(hear({ type:"song", id:open }, s).map(q => ({ ...q, v:q.v * 1.9, x:0 })), now + .1); });

/* ---- the sky, and the numbers ---- */
const lens = { z:1, x:.5, y:.5 }; function heaven(){ Object.assign(lens, { z:1, x:.5, y:.5 }); if (!known(s, chosen)) chosen = s.eyes[0].id; lay(sky, "open"); above(tab); $("#tab-" + tab).focus(); }
function above(to){                        // which of the two
  tab = to; for (const t of ["map", "numbers"]){ $("#tab-" + t).setAttribute("aria-selected", String(t === to)); $("#tab-" + t).tabIndex = t === to ? 0 : -1; $("#" + t).hidden = t !== to; } sky.scrollTop = 0;
  if (to === "map") return heavens(); const room = $("#numbers"), wide = room.clientWidth; room.replaceChildren(make("h3", {}, "How they are now"), ...numbers(s, read), ...trusts(s, read), ...(s.past.length > 1 ? [chart(s, wide)] : []));
}
/* ---- the sky from near: two fingers, the wheel, the two buttons, or + and - ---- */
const chart_ = () => { const room = $("#heaven"), W = room.clientWidth; return [W, clamp(Math.min(W * .6, innerHeight - 300), 210, 520)]; }, pickStar = (id, keys, into) => { if (into) return read(id); if (id !== chosen) ui("page"); chosen = id; if (keys && lens.z > 1){ const [x, y] = known(s, id).seat; lens.x = x; lens.y = y; within(lens); } heavens(keys); };
function starry(){ const room = $("#heaven"), had = room.contains(document.activeElement); room.replaceChildren(skyMap(s, ...chart_(), chosen, pickStar, lens)); if (had) room.querySelector(`[data-id="${chosen}"]`).focus({ preventScroll:true }); room.classList.toggle("near", lens.z > 1); $("#in").disabled = lens.z >= FAR_IN; $("#out").disabled = lens.z <= 1; }
{ const room = $("#heaven"), on = new Map(); let moved = false, due = 0, wheel = 0; const again = () => { due ||= requestAnimationFrame(() => { due = 0; if (sky.open && tab === "map") starry(); }); }, zoom = (k, u, v) => { nearer(lens, k, u, v); again(); }, place = e => { const r = room.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const span = () => { const [a, b] = [...on.values()], [W, H] = chart_(); return b ? { u:(a[0] + b[0]) / 2, v:(a[1] + b[1]) / 2, d:Math.max(12, Math.hypot((a[0] - b[0]) * W, (a[1] - b[1]) * H)) } : { u:a[0], v:a[1], d:0 }; };
  room.addEventListener("pointerdown", e => { if (e.button) return; if (!on.size) moved = false; if (on.size < 2) on.set(e.pointerId, place(e)); });
  // a finger that only trembles is still a tap on a star. From then on it holds on to the sky, for the star under it is drawn anew
  room.addEventListener("pointermove", e => { if (!on.has(e.pointerId)) return; const was = span(), old = on.get(e.pointerId), p = place(e), [W, H] = chart_(); if (on.size < 2 && lens.z === 1) return void on.set(e.pointerId, p); if (!moved && on.size < 2 && ( Math.hypot((p[0] - old[0]) * W, (p[1] - old[1]) * H) < 7)) return; on.set(e.pointerId, p); if (!moved){ moved = true; room.classList.add("drag"); for (const id of on.keys()) try { room.setPointerCapture(id); } catch (e){ /* it has been lifted already */ } } const now = span(); lens.x -= (now.u - was.u) / lens.z; lens.y -= (now.v - was.v) / lens.z; within(lens); if (now.d && was.d) nearer(lens, now.d / was.d, now.u, now.v); again(); });
  const up = e => { on.delete(e.pointerId); if (!on.size) room.classList.remove("drag"); }; for (const k of ["pointerup", "pointercancel"]) addEventListener(k, up); sky.addEventListener("close", () => { on.clear(); room.classList.remove("drag"); });
  room.addEventListener("click", e => { if (moved && e.detail){ e.stopPropagation(); moved = false; } }, true);
  room.addEventListener("wheel", e => { const k = Math.exp(-clamp(e.deltaY * (e.deltaMode ? 30 : 1), -120, 120) * (e.ctrlKey ? .012 : .0025)); if (k < 1 && lens.z === 1 && !e.ctrlKey) return; e.preventDefault(); zoom(k, ...place(e)); }, { passive:false });
  if (!navigator.maxTouchPoints){ room.addEventListener("gesturestart", e => { e.preventDefault(); wheel = 1; }); room.addEventListener("gesturechange", e => { e.preventDefault(); zoom(e.scale / wheel, ...place(e)); wheel = e.scale; }); }          // a trackpad, in Safari
  const button = k => () => { const [x, y] = known(s, chosen).seat; if (lens.z === 1 && k > 1){ lens.z = 1.01; lens.x = x; lens.y = y; } ui("page"); nearer(lens, k); starry(); }; $("#in").addEventListener("click", button(1.6)); $("#out").addEventListener("click", button(1 / 1.6));          // the first step goes to whoever is chosen
  sky.addEventListener("keydown", e => { if (tab !== "map" || e.ctrlKey || e.metaKey || e.altKey) return; const b = { "+":"#in", "=":"#in", "-":"#out", "0":"0" }[e.key]; if (!b) return; e.preventDefault(); if (b === "0"){ lens.z = 1; within(lens); starry(); } else if (!$(b).disabled) $(b).click(); }); }
function heavens(focus = false){
  const over = s.great.some(g => g.over), room = $("#heaven"), e = known(s, chosen);
  starry(); $("#figures").hidden = !s.great.length; $("#flags").hidden = !over; $("#star").replaceChildren(make("h3", {}, e.name), make("p", { class:"title" }, e.adult ? titleOf(e) : moodOf(e)), make("p", {}, lifeOf(s, e).join(" "))); $("#read").onclick = () => read(chosen); const g = greatOf(e), b = $("#whole"); b.hidden = !g || g.mode === "ring"; if (g){ b.textContent = "Open the book of " + g.name; b.onclick = () => read("g" + g.no); } if (focus) room.querySelector(`[data-id="${chosen}"]`).focus();
}
for (const t of ["map", "numbers"]) $("#tab-" + t).addEventListener("click", () => { ui("page"); above(t); });
$("#tabs").addEventListener("keydown", e => { if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return; e.preventDefault(); ui("page"); above(tab === "map" ? "numbers" : "map"); $("#tab-" + tab).focus(); });
addEventListener("resize", () => { if (sky.open) above(tab); });

/* ---- cards ---- */
// the page itself is what is shared, and never somebody's own tank. Its address stands in the message: many an app that gets it beside the message drops it, and others would show it twice
for (const b of document.querySelectorAll(".share")) b.addEventListener("click", async () => {
  const url = document.querySelector("link[rel=canonical]").href, e = s.done && s.eyes.find(e => e.adult && titleOf(e)), text = (e ? `I raised five eyeballs in a clockwork aquarium. One of them is ${e.name}: ${titleOf(e)}.` : "Raise five eyeballs in a clockwork aquarium, and see what becomes of them.") + "\n" + url, tell = t => { b.textContent = t; setTimeout(() => { b.textContent = "Share it"; }, 2600); }; ui("choose");
  if (navigator.share) try { return await navigator.share({ title:"The Eyequarium", text }); } catch (e){ if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); tell("Message and link copied"); } catch (e){ prompt("The Eyequarium, to pass on:", text.replace("\n", " ")); }
});
// whoever reads what is below the tank misses nothing in it
new IntersectionObserver(q => { if (!q[q.length - 1].isIntersecting && !book.open && !sky.open) rest(); }, { threshold:.25 }).observe($("#tank"));
function card(title, lines, yes, no, on, more = null){
  $("#ch").textContent = title; $("#cp").textContent = ""; for (const t of lines) $("#cp").append(make("p", {}, t)); $("#grown").hidden = true; $("#more").replaceChildren(); $("#veil").hidden = false; $("#veil").classList.remove("big"); if (more) more(); const a = $("#go"), b = $("#new"); a.textContent = yes; b.hidden = !no; b.textContent = no || ""; a.onclick = on; $("#veil").scrollTop = 0;
  let sure = false; b.onclick = () => { if (!sure && !(s.done && !s.fam)){ sure = true; ui("tap"); b.textContent = "Yes, leave this one"; $("#cp").append(make("p", {}, "This tank and its stories will be gone.")); return; } remember(KEY, ""); ui("again"); use(fresh()); begin(); }; if (window === parent || document.hasFocus()) a.focus({ preventScroll:true });      // on the home page the tank is in a frame, beside a globe that wants the arrow keys
}
function begin(){ sound.wake(); $("#veil").hidden = true; last = performance.now(); go("play"); water.focus({ preventScroll:true }); }
const DARK_ = ["The bottom of this tank is dark, and something gleams down there.", "Tap one of the small ones, and then a great one in the back. It learns to make its own light, and when it has slept on that, it can.", "When two can shine, tap what gleams. They go down together."];
const onward = () => { ui("resume"); begin(); }, NEW = "Start a new tank", HOW = ["Tap the water to drop a light. They only eat what they look at, and where they find food, they look again.", "What happens to one by day, it dreams at night, and the dream becomes a page of its story. Three pages make a cocoon.", "Tap an eyeball to say hello. The round windows open their books."], THEN = ["Tap the water to drop a light. They only eat what they look at.", "Whoever eats more than it needs grows a bud. Two of those can have a child, and each of them tells it a story.", "Every three days the season changes, and the lights open somewhere else."], BOTH = ["Tap the water to drop a light. They only eat what they look at.", "Tap two of them, one after the other, and they come together. Those who hold hands share what they catch, and do not grow old.", "When five who are grown hold hands, something new begins."], ONE = ["Tap the water to drop a light. What one of its eyes sees, all of it goes after.", "Every night it dreams a story of one of them, and there is an egg with that story in it. Whoever caught the most comes first.", "When it has five eggs, it lays them on the stones, and goes up to the stars."], TWO = ["Tap the water to drop a light. What two of its eyes have both seen, all of it goes after.", "When one of its eyes wonders, tap an eye beside it, and that one looks too. What two of them do together by day, they know by heart in the morning.", "When all of its eyes can do it, the dock is not too high for it any more."];
function rest(){ if (mode !== "play" && mode !== "hint") return; const was = mode; sound.hush(); sound.sleep(); save(); go("pause"); card("Paused", s.big && s.deep && s.deep.bright === null ? DARK_ : s.one ? on(s) ? TWO : ONE : s.share ? BOTH : s.fam ? THEN : HOW, "Go on", NEW, () => { ui("resume"); begin(); if (was === "hint" && hint) go("hint"); }); }
$("#pause").addEventListener("click", () => { if (mode === "pause") return $("#go").click(); ui("pause"); rest(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !book.open && !sky.open && (mode === "play" || mode === "hint")){ ui("pause"); rest(); } });
function faces(ids, say){ shown = ids; const ul = $("#grown"); ul.classList.toggle("small", ids.length > 5); ul.replaceChildren(...ids.map(id => { const g = great(id), e = g || known(s, id); return make("li", { class:g ? "all" : null }, make("canvas", { "aria-hidden":"true" }), g ? "" : make("b", {}, e.name), say(e)); })); ul.hidden = false; }
// what is new is said when it has just been seen, and only once
function sharing(){
  const g = s.great[s.great.length - 1], first = k => !s.cards.includes(k) && s.cards.push(k), o = s.one, out = !!o && !!o.out && s.t - o.out > 9 * BEAT && ["swim", "gulp"].includes(o.mode), name = id => (known(s, id) || { name:"one of them" }).name;
  if (s.gave && s.t - s.gaveAt > 2.4 && first("share") && s.gift && !o && !g){ stop(); ui("win"); card("They can share", [`${name(s.gift[0])} has just given ${name(s.gift[1])} a light. Until today, each of them ate for itself.`, "Tap two of them, one after the other. They come together and hold hands, and whoever is held does not grow old.", "Get five of them to hold hands, and see what they become."], "Go on", "", onward); }
  else if (out && first("one")){ stop(); ui("win"); card(`This is ${o.name}`, [`It was ${someOf(o.ids.length)}, and now it is one. It has ${eyes(o.ids.length)}, and what one of them catches feeds it all.`, "Every night it dreams a story of one of them, and there is an egg with that story in it. Whoever caught the most comes first.", "Keep it fed until it has five eggs."], "Go on", "", onward, () => faces(["g" + o.no], () => "")); }
  // when there is a dock, its eyes have something to learn. And what comes of that is said when the camera is back
  else if (out && on(s) && first("dock")){ stop(); ui("win"); card(`This is ${o.name}`, ["The glimmers from under the dock come out to look at it. They gleam like lights, and one eye alone cannot tell which is which.", "Two eyes side by side can. So when one of them wonders, tap the eye beside it.", "What two of them do together by day, they know by heart in the morning. And if all of its eyes learn it, there is another way out of here than up."], "Go on", "", onward, () => faces(["g" + o.no], () => "")); }
  else if (g && !g.seen && g.carried && s.t - g.at > 13 * BEAT){ g.seen = true; stop(); ui("win"); card("A new tank", [`${g.name} has carried its five eggs over the dock. This tank is twice as wide and twice as deep, and there is room in it for much more.`, g.stayed.length ? `${g.stayed.length > 1 ? big(number(g.stayed.length)) + " stayed" : name(g.stayed[0]) + " stayed"} behind, and ${g.stayed.length > 1 ? "have" : "has"} the first tank to ${g.stayed.length > 1 ? "themselves" : "itself"} now.` : "The first tank is empty now, and somebody will find it.", "To see them better, press the magnifying glass. It stays with whoever you said hello to last."], "Go on", "", onward, () => faces(["g" + g.no], () => "")); }
  else if (g && !g.seen && g.over && s.t - g.at > 13 * BEAT){ g.seen = true; stop(); ui("win"); card(`${g.name} lives next door now`, [`All of its ${number(g.ids.length)} seams were sewn, and the glimmers' bubble was big enough for it. So it took some of the water along, climbed up on the dock, and crawled to the next Eyequarium.`, "Its flag hangs under the dock. And there are five eggs on the stones, each with a story in it."], "Go on", "", onward, () => faces(["g" + g.no], () => "")); }
  else if (g && !g.seen && !g.over && s.t - g.at > 8 * BEAT){ g.seen = true; stop(); ui("win"); card(`${g.name} has gone up`, [`All ${someOf(g.ids.length)} are stars now, side by side. Look for them in the sky.`, ...(g.sewn === undefined ? [] : [`${g.sewn ? big(number(g.sewn)) + " of" : "None of"} its ${number(g.ids.length)} seams ${g.sewn > 1 ? "were" : "was"} sewn. With all of them it could have taken another way.`]), "And there are five eggs on the stones, each with a story in it."], "Go on", "", onward, () => faces(g.ids, () => "")); }
}
// the deep: after the first lesson, when there is somebody who has one light more than the others; and in the end, when all five lamps burn
function deeper(){
  const d = s.deep; if (!d) return; const first = k => !s.cards.includes(k) && s.cards.push(k), calm = !s.dream && sunUp(s) && !(s.great.at(-1) && !s.great.at(-1).seen);
  if (d.told && !d.lesson && calm && d.bright === null && first("deep")){ const o = elders(s).at(-1), e = s.eyes.find(e => d.log.some(q => q.way === e.id)); stop(); ui("win"); card("It is dark down there", [`Something gleams at the bottom of this tank, but no light gets there. ${o.name} has just told ${e ? e.name : "one of them"} how one makes a light of one's own, and when ${e ? e.name : "it"} has slept on that, it can.`, `${o.name} can teach the others too, if you send them.`, "When two of them can shine, tap what gleams. Then they go down together, and see what it is."], "Go on", "", onward, () => faces(["g" + o.no], () => "")); }
  else if (d.bright !== null && s.t - d.bright > 13 && calm && first("bright")){ stop(); ui("win"); card("The deep is light", ["All five of the old lamps are burning, and they will not go out again. Each of them lets go of a light now and then, for whoever is near.", "And there is somebody down there. It is bigger than all of them together, and has just opened its eye. Nobody knows yet who it is."], "Go on", "", onward); }
}
function stop(){ speed(1); save(); go("end"); sound.hush(); }
function ending(){ endAt = Infinity; s.seen = true; stop(); ui("win"); card("All five have grown up", ["Nobody wrote these stories. They are what happened in your tank.", ...(s.fam ? [] : ["Stay until the morning, and they will be old enough to have children."])], "Keep watching", NEW, onward, () => faces(s.eyes.map(e => e.id), titleOf)); }
function families(){ stop(); ui("win"); card("From now on they have children", ["Whoever eats more than it needs grows a bud. Two of those can have a child, and each of them tells it one of its stories.", "So the stories of those who eat well go on, and the others are forgotten. Feed the ones whose stories you want to last.", "And from now on there are seasons. In each of them the lights open somewhere else."], "Go on", "", onward); }
function yearly(n){                        // which stories have lasted
  stop(); ui("win"); const best = told(s), here = s.eyes.length, left = lasting(s), lost = left.filter(q => !q.n).length, more = () => { $("#veil").classList.add("big"); faces(left.map(q => q.id), e => { const q = left[e.id]; return q.n ? `in ${q.n} of ${here}` : "told no more"; }); if (s.past.length > 1) $("#more").append(chart(s, $("#more").clientWidth)); };
  card(n > 1 ? `${big(count(n, "year"))} have gone by` : "A whole year has gone by", [...(best ? [`The best known story is in ${best.n} of ${here}: “${lineOf(best.page)}”`] : []), lost ? "The first five, and who still has their stories:" : "The first five, and all of their stories are still told:"], "Go on", "", onward, more);
}
function party(now){ document.querySelectorAll("#grown canvas").forEach((c, i) => { const g = great(shown[i]), e = g || known(s, shown[i]), k = Math.min(2, devicePixelRatio || 1), w = Math.round((c.clientWidth || 80) * k), h = Math.round(w * 1.05); if (!e) return; if (c.width !== w || c.height !== h){ c.width = w; c.height = h; } const x = c.getContext("2d"); x.setTransform(w / 100, 0, 0, w / 100, 0, 0); x.clearRect(0, 0, 100, 110); x.translate(50, (g ? 47 : 42) + 2.5 * Math.sin(now * 2 + i)); if (g) whole_(x, g, 86, now, { con:.3 + .3 * Math.sin(now * 2.6) }); else face(x, e, 16, now, { turn:.12 * Math.sin(now * 1.7 + i), gaze:Math.sin(now * .7 + i) > 0 ? .4 : 2.7, out:.7, lid:(now + i) % 3.7 < .14 ? 1 : .12, low:.5, con:.4 + .4 * Math.sin(now * 4.2 + i) }); }); }

/* ---- sound, and coming and going ---- */
function voice(on){ sound.set(on); hush(!on); $("#sound").setAttribute("aria-pressed", String(on)); remember(KEY + "-quiet", on ? "" : "yes"); }
$("#sound").addEventListener("click", () => { const on = !sound.on; if (!on) ui("off"); voice(on); if (on){ sound.wake(); ui("on"); } });
document.addEventListener("visibilitychange", () => { if (document.hidden){ if (book.open || sky.open){ sound.sleep(); save(); } else rest(); } });
document.addEventListener("keydown", () => body.classList.add("keys"), true); document.addEventListener("pointerdown", () => body.classList.remove("keys"), true); addEventListener("pagehide", save); links(); hovers("button, a", () => mode !== "play");
new ResizeObserver(() => { if (s) layout(); }).observe(water);

const was = kept(); voice(remember(KEY + "-quiet") !== "yes"); use(was || fresh()); go("ready"); if (!was && !older) write("Once there was a tank, with five eggs at the bottom of it.");
const MORNING = "In the morning they will be old enough to have children.", start = () => { ui("start"); begin(); };
if (was) card("Welcome back", [was.one ? `It is day ${dayOf(was)} in the tank, and ${was.one.name} ${was.one.day ? "lives here" : "is in its cocoon"}. The clock waited for you.` : was.fam ? `It is day ${dayOf(was)} in the tank, and ${someOf(was.eyes.length)} live here. The clock waited for you.` : was.done ? "All five have grown up, and they are still here. " + MORNING : `It is day ${dayOf(was)} in the tank. The clock waited for you.`], "Go on", NEW, start);
else if (stage === "dock") card("The first great one has gone up", [`${s.great[0].name} has left five eggs on the stones, and it is night.`], "Start", "", start); else if (stage === "second") card("There is another great one", [`${s.one ? s.one.name : "It"} has come out this morning, and this time there is a dock.`], "Start", "", start); else if (later) card("They have lived through a year", ["Today they will find out that they can share."], "Start", "", start); else if (older) card("All five have grown up", [MORNING], "Start", "", start);
else card("Five eyeballs are about to hatch", ["Help them grow up. Whatever happens to them by day, they dream at night, and the dream changes them.", "Tap the water in front of an eye to feed it. Tap an eyeball to say hello."], "Start", "", start);
requestAnimationFrame(frame);

// for the checks, and for the picture of the game: the tank as it is, and a way to go on without waiting
export const page = { get s(){ return s; }, get mode(){ return mode; }, get hint(){ return hint; }, get slow(){ return slow; }, get rate(){ return rate; }, view, sound, tap, turn, words, instruments, read, skip(seconds, act){ for (let t = 0; t < seconds && mode === "play"; t += 1 / 20){ if (act) act(s); turn(1 / 20, null); cards(); } words(); } };
