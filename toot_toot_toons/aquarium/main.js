// The page of the Eyequarium: what can be pressed, what is written where, and the clock. What happens in the tank is
// sim.mjs, how it looks is view.js, what is heard is score.mjs and sound.js, and what is said is caption.mjs and story.mjs.
import { newTank, advance, feed, poke, fit, lookAngle, turnTo, beatOf, dayOf, inTurn, clamp, BEAT, CAST, PAGES, ROUND, TURN, WAYS } from "./sim.mjs";
import { makeView } from "./view.js"; import { creature, cocoon, shapeOf, pagePaint, PAINT, PAGE, INK } from "./art.js"; import { dream } from "./dream.js"; import { dayLight } from "./machine.js";
import { hear, beat, bloop, songOf } from "./score.mjs"; import { makeSound } from "./sound.js"; import { makeTeller, soonOf, lookLine } from "./caption.mjs"; import { lineOf, grewOf, titleOf, outOf, moodOf } from "./story.mjs";
import { ui, hush, links, hovers } from "../ui.js";

const $ = q => document.querySelector(q), KEY = "eyequarium", body = document.body, water = $("#water"), book = $("#book"), TAU = Math.PI * 2;
const remember = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e){ /* it will have to do without */ } return null; };
const view = makeView(water, { calm:matchMedia("(prefers-reduced-motion: reduce)").matches }), sound = makeSound(), asked = new URLSearchParams(location.search).get("seed");
// mode: ready (a card is up, and nothing has begun), play, hint (it waits for the first light), pause, book, end
let s = null, teller = makeTeller(), mode = "ready", last = 0, counted = -1, aim = null, hint = null, taught = remember(KEY + "-taught") === "yes", endAt = Infinity, savedAt = 0, came = "ready", open = 0, singing = null, slow = 0;

/* ---- a tank, new or as it was left ---- */
function kept(){
  try { const q = JSON.parse(remember(KEY)); if (q && q.v === 1 && q.t > 0 && q.W > 0 && Array.isArray(q.crumbs) && q.eyes.length === CAST.length && q.eyes.every(e => [e.x, e.y, e.r, e.energy].every(Number.isFinite) && Array.isArray(e.pages))) return q; } catch (e){ /* there is none, or it cannot be read */ }
  return null;
}
function save(){ if (!s || !s.t) return; savedAt = s.t; remember(KEY, JSON.stringify(s)); }
function use(tank){ s = tank; teller = makeTeller(); view.clear(); counted = Math.floor(beatOf(s) + 1e-6); if (!s.t) counted = -1; hint = null; savedAt = s.t; endAt = s.done && !s.seen ? s.t + 1 : Infinity; layout(); words(); windows(true); }
const fresh = () => newTank({ seed:asked ? Number(asked) || 1 : 1 + Math.floor(Math.random() * 1e9) });
function layout(){                         // the tank is as wide and as high as its place on the page, in its own units
  const r = water.getBoundingClientRect(); if (r.width < 20 || r.height < 20) return;
  const asp = r.width / r.height, W = Math.sqrt(clamp(r.width * r.height * 1.25, 400e3, 620e3) * asp); fit(s, W, W / asp); view.size(s); view.frame(s, 0, { hint });      // drawn at once, for a canvas that has changed its size is empty
}

/* ---- the clock ---- */
function go(to){ mode = to; body.dataset.state = to; $("#pause").disabled = to === "ready" || to === "end"; for (const b of document.querySelectorAll("#eyes button")) b.disabled = to === "ready"; }
function turn(dt, now){                    // `now` is when this frame is, in seconds; null for no sound
  const events = advance(s, dt), is = s.t + s.over, when = t => now - (is - t);
  for (const e of events){ view.hear(e, s); teller.hear(e, s); if (now !== null) sound.play(hear(e, s), when(e.t)); after(e); }
  const n = Math.floor(beatOf(s) + 1e-6); if (now !== null && n > counted) sound.play(beat(n, s), when(n * BEAT)); counted = n; teller.at(s);
}
function after(e){
  if (e.type === "eat" && e.way && !e.alone) learnt(); if (e.type === "all"){ endAt = s.t + ROUND * BEAT; save(); } if (e.type === "sunrise" || e.type === "dreamt" || e.type === "emerge") save();
}
function frame(ms){
  requestAnimationFrame(frame); const dt = clamp((ms - last) / 1000, 0, .1); last = ms; if (document.hidden || !s) return;
  if (mode === "play"){ turn(dt, ms / 1000); if (mode === "play" && !taught) teach(); words(); if (s.t >= endAt) ending(); else if (s.t - savedAt > 12) save(); keepUp(dt); }
  if (mode === "play" || mode === "ready") view.frame(s, dt, { aim:mode === "play" ? aim : null }); else if (mode === "hint") view.frame(s, 0, { hint });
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
function learnt(){ if (!taught){ taught = true; remember(KEY + "-taught", "yes"); } }

/* ---- the water ---- */
const who = (x, y) => s.eyes.filter(e => Math.hypot(e.x - x, e.y - y) < e.r + 7).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
function tap(x, y){
  if (mode === "hint"){ const e = who(x, y); if (Math.hypot(x - hint.x, y - hint.y) > 62 || e && e.id === hint.id && Math.hypot(x - hint.x, y - hint.y) > 40) return void ui("dud"); feed(s, hint.x, hint.y); s.sure = hint.id; hint = null; learnt(); teller.still(s, 4); return go("play"); }
  if (mode !== "play") return; const e = who(x, y); if (e && (e.mode !== "out" || !s.feeder.have)) return poke(s, e.id, x, y); feed(s, x, clamp(y, s.top + 14, s.bed - 9));
}
water.addEventListener("pointerdown", e => { if (e.button) return; sound.wake(); const [x, y] = view.at(e.clientX, e.clientY); aim = e.pointerType === "mouse" ? { x, y } : null; tap(x, y); });
water.addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || !s) return; const [x, y] = view.at(e.clientX, e.clientY), over = mode === "play" && who(x, y); water.classList.toggle("near", !!over); aim = over ? null : { x, y }; });
water.addEventListener("pointerleave", () => { aim = null; });
water.addEventListener("keydown", e => {
  if (mode !== "play" && mode !== "hint" || e.ctrlKey || e.metaKey || e.altKey) return; const step = { ArrowLeft:[-1, 0], ArrowRight:[1, 0], ArrowUp:[0, -1], ArrowDown:[0, 1] }[e.key];
  if (step){ aim ||= { x:s.W / 2, y:(s.top + s.bed) / 2 }; aim = { x:clamp(aim.x + step[0] * 26, 24, s.W - 24), y:clamp(aim.y + step[1] * 26, s.top + 14, s.bed - 10) }; }
  else if (e.key === " " || e.key === "Enter"){ if (mode === "hint") tap(hint.x, hint.y); else if (aim){ if (!e.repeat) feed(s, aim.x, aim.y); } else aim = { x:s.W / 2, y:(s.top + s.bed) / 2 }; }
  else if (mode === "play" && /^[1-5]$/.test(e.key) && !e.repeat){ const q = s.eyes[e.key - 1]; poke(s, q.id, q.x, q.y + q.r * .5); } else return; sound.wake(); e.preventDefault();
});
view.onBubble = (x, r) => { if (mode === "play") sound.play([bloop(x, r)], performance.now() / 1000); };

/* ---- the plate under the tank ---- */
function write(one, two = ""){ for (const [q, t] of [["#one", one], ["#two", two]]){ const p = $(q); if (p.textContent === t) continue; p.textContent = t; p.classList.remove("new"); void p.offsetWidth; p.classList.add("new"); } }
function words(){ if (mode === "hint") return; write(teller.one, teller.two); const d = "Day " + dayOf(s); if ($("#day").textContent !== d) $("#day").textContent = d; }

/* ---- the five round windows: a face, how full it is, and the pages it has ---- */
const sized = (c, px) => { const k = Math.min(2, devicePixelRatio || 1), w = Math.round(px * k); if (c.width !== w || c.height !== w) c.width = c.height = w; const x = c.getContext("2d"); x.setTransform(w / 100, 0, 0, w / 100, 0, 0); x.clearRect(0, 0, 100, 100); return x; };
const blend = (a, b, k) => "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",") + ")";
function sea(c, day, h = 100){ const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, blend([44, 52, 116], [196, 236, 246], day)); g.addColorStop(1, blend([14, 18, 58], [62, 146, 196], day)); c.fillStyle = g; }
function face(c, e, r, t, o = {}){         // as it is in the tank just now
  const b = view.body(e), lean = clamp(turnTo(0, e.a + Math.PI / 2), -.7, .7); if (e.mode === "cocoon") return cocoon(c, { r, id:e.id, t, pages:e.pages, night:o.night || 0 });
  creature(c, { id:e.id, r, t:t + e.id * 3, turn:lean, gaze:e.g, out:b.out, lid:b.lid, low:b.low, sad:b.sad, pupil:b.pupil, con:clamp(b.con, -.4, 1), shape:shapeOf(b.form), gifts:b.gifts, night:o.night || 0, glow:0, ...o });
}
const rows = CAST.map((q, id) => { const li = document.createElement("li"), b = document.createElement("button"), c = document.createElement("canvas"), n = document.createElement("b"), m = document.createElement("span"); n.textContent = q.name; m.className = "marks"; for (let i = 0; i < PAGES; i++) m.append(document.createElement("i")); c.setAttribute("aria-hidden", "true"); b.append(c, n, m); li.append(b); $("#eyes").append(li); b.addEventListener("click", () => read(id)); return { b, c, m, said:"" }; });
let whose = 0, told = 0;
function windows(all = false){
  const u = inTurn(s) / TURN, day = dayLight(u), now = performance.now() / 1000; const list = all ? s.eyes : [s.eyes[whose = (whose + 1) % CAST.length]];
  for (const e of list){ const { c } = rows[e.id], x = sized(c, 76); x.save(); x.beginPath(); x.arc(50, 50, 41, 0, TAU); sea(x, day); x.fill(); x.clip(); x.translate(50, 47); face(x, e, 21, mode === "play" || mode === "ready" ? now : s.t, { night:1 - day }); x.restore();
    const food = e.mode === "cocoon" || e.adult && e.energy > .3 ? 1 : e.energy, low = food < .3, beatIn = low ? .5 + .5 * Math.sin(now * 5) : 1; x.lineWidth = 11; x.strokeStyle = INK; x.beginPath(); x.arc(50, 50, 43.5, 0, TAU); x.stroke(); x.lineWidth = 6.4; x.strokeStyle = low ? `rgb(${110 + 90 * beatIn},40,30)` : "#7a5420"; x.beginPath(); x.arc(50, 50, 43.5, 0, TAU); x.stroke(); x.strokeStyle = low ? "#ff7a4d" : "#ffcf5a"; x.lineCap = "round"; x.beginPath(); x.arc(50, 50, 43.5, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(food, .02, .999)); x.stroke(); }
  if (!all && now - told < .4) return; told = now;
  for (const e of s.eyes){ const { b, m } = rows[e.id], t = `${e.name}, ${moodOf(e)}. ${e.adult ? "Its story is told." : `${e.pages.length} of ${PAGES} pages.`} Open its book.`; if (rows[e.id].said === t) continue; rows[e.id].said = t; b.setAttribute("aria-label", t); [...m.children].forEach((i, n) => { i.style.background = e.pages[n] ? pagePaint(e.pages[n]) : ""; }); }
}

/* ---- a book ---- */
const COUNT = ["Its story has not begun.", "One page of three.", "Two pages of three."];
function read(id){
  open = id; const e = s.eyes[id]; singing = null; sound.hush(); if (!book.open){ came = mode; if (mode === "play") save(); go("book"); ui("open"); book.showModal(); $("#close").focus(); } else ui("page");
  book.style.setProperty("--c", PAINT[id].light); $("#bn").textContent = e.name; $("#bt").textContent = e.adult ? titleOf(e) : COUNT[e.pages.length] || "A whole story."; $("#songof").textContent = e.pages.length ? "Hear its song" : "Hear its name";
  [...document.querySelectorAll("#looks i")].forEach((i, n) => { i.style.width = Math.round(100 * e.mind[WAYS[n]]) + "%"; i.style.background = PAGE[WAYS[n]]; });
  const list = $("#pages"); list.textContent = ""; for (let i = 0; i < Math.max(PAGES, e.pages.length); i++){
    const p = e.pages[i], li = document.createElement("li"), text = document.createElement("div"); let pic; if (p){ pic = document.createElement("button"); pic.setAttribute("aria-label", "Hear this page"); pic.title = "Hear this page"; pic.append(document.createElement("canvas")); pic.addEventListener("click", () => { singing = null; sound.wake(); sound.hush(); const cut = 1.5 * BEAT; sound.play(hear({ type:"dream", id, page:p }, s).filter(q => q.t >= cut).map(q => ({ ...q, t:q.t - cut, v:q.v * 1.7 })), performance.now() / 1000); }); }
    else { pic = document.createElement("span"); li.className = "empty"; } pic.classList.add("pic"); pic.style.display = "block";
    const line = (t, c, tag = "p") => { const q = document.createElement(tag); q.textContent = t; if (c) q.className = c; text.append(q); }; if (p){ line("Day " + p.day, "", "small"); line(lineOf(e, p)); line(grewOf(e, p), "so"); } else if (i === e.pages.length) line(soonOf(s, e)); li.append(pic, text); list.append(li);
  }
  $("#ends").textContent = e.adult ? outOf(e) : e.pages.length >= PAGES ? soonOf(s, e) : ""; const n = CAST.length, a = (id + n - 1) % n, z = (id + 1) % n; $("#before").textContent = "‹ " + CAST[a].name; $("#after").textContent = CAST[z].name + " ›"; $("#before").onclick = () => read(a); $("#after").onclick = () => read(z); $("#spread").scrollTop = 0; book.scrollTop = 0;
}
let pointer = null; book.addEventListener("pointermove", e => { pointer = [e.clientX, e.clientY]; });
function reading(now){                     // the big face looks at the mouse, and each page goes round and round
  const e = s.eyes[open], c = $("#face"), day = dayLight(inTurn(s) / TURN), x = sized(c, c.clientWidth || 200), r = c.getBoundingClientRect(), dx = pointer ? pointer[0] - r.x - r.width / 2 : 40, dy = pointer ? pointer[1] - r.y - r.height * .42 : 30, sung = singing ? (now - singing.at) / BEAT : -1; if (singing && sung > singing.beats + 2) singing = null;
  sea(x, day); x.fillRect(0, 0, 100, 100); x.save(); x.translate(50, 43 + 1.6 * Math.sin(now * 1.3)); const shut = e.mode === "sleep" || e.mode === "egg", push = singing ? .5 + .5 * Math.cos(sung * TAU) : .25 + .25 * Math.sin(now * 2.1); face(x, e, 20, now, { turn:.08 * Math.sin(now * .9), night:1 - day, ...(shut ? {} : { gaze:Math.atan2(dy, dx), out:1 - Math.min(.62, Math.hypot(dx, dy) / 500), lid:now % 4.1 < .14 ? 1 : .14, low:singing ? .7 : .25, con:push }) }); x.restore();
  document.querySelectorAll("#pages li:not(.empty)").forEach((li, i) => { const q = li.querySelector("canvas"), D = 50, y = sized(q, li.firstChild.clientWidth || 104); y.translate(50, 50); dream(y, D, e.pages[i], e.id, id => view.body(s.eyes[id]), now + i); li.classList.toggle("on", !!singing && sung >= 2 * i && sung < 2 * i + 2 && i < PAGES); });
}
$("#song").addEventListener("click", () => { const e = s.eyes[open], now = performance.now() / 1000; sound.wake(); sound.hush(); singing = { at:now + .1, beats:songOf(e).beats }; sound.play(hear({ type:"song", id:open }, s).map(q => ({ ...q, v:q.v * 1.9, x:0 })), now + .1); });
$("#close").addEventListener("click", () => book.close());
book.addEventListener("click", e => { if (e.target === book) book.close(); });
book.addEventListener("close", () => { ui("close"); sound.hush(); singing = null; last = performance.now(); go(came); if (came === "play"){ if (document.hidden) rest(); else sound.wake(); } });

/* ---- cards ---- */
function card(title, lines, yes, no, on){
  $("#ch").textContent = title; $("#cp").textContent = ""; for (const t of lines){ const p = document.createElement("p"); p.textContent = t; $("#cp").append(p); } $("#grown").hidden = true; $("#veil").hidden = false; const a = $("#go"), b = $("#new"); a.textContent = yes; b.hidden = !no; b.textContent = no || ""; a.onclick = on;
  let sure = false; b.onclick = () => { if (!sure && !s.done){ sure = true; ui("tap"); b.textContent = "Yes, leave this one"; const p = document.createElement("p"); p.textContent = "This tank and its stories will be gone."; $("#cp").append(p); return; } remember(KEY, ""); ui("again"); use(fresh()); begin(); }; a.focus({ preventScroll:true });
}
function begin(){ sound.wake(); $("#veil").hidden = true; last = performance.now(); go("play"); water.focus({ preventScroll:true }); }
const NEW = "Start a new tank", HOW = ["Tap the water to drop a light. They only eat what they look at, and where they find food, they look again.", "What happens to one by day, it dreams at night, and the dream becomes a page of its story. Three pages make a cocoon.", "Tap an eyeball to say hello. The round windows open their books."];
function rest(){ if (mode !== "play" && mode !== "hint") return; const from = mode; sound.hush(); sound.sleep(); save(); go("pause"); card("Paused", HOW, "Go on", NEW, () => { ui("resume"); begin(); if (from === "hint" && hint) go("hint"); }); }
$("#pause").addEventListener("click", () => { if (mode === "pause") return $("#go").click(); ui("pause"); rest(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !book.open && (mode === "play" || mode === "hint")){ ui("pause"); rest(); } });
function ending(){
  endAt = Infinity; s.seen = true; save(); go("end"); ui("win"); card("All five have grown up", ["Nobody wrote these stories. They are what happened in your tank."], "Keep watching", NEW, () => { ui("resume"); begin(); });
  const ul = $("#grown"); ul.textContent = ""; ul.hidden = false; for (const e of s.eyes){ const li = document.createElement("li"), c = document.createElement("canvas"), b = document.createElement("b"); c.setAttribute("aria-hidden", "true"); b.textContent = e.name; li.append(c, b, titleOf(e)); ul.append(li); }
}
function party(now){ document.querySelectorAll("#grown canvas").forEach((c, i) => { const k = Math.min(2, devicePixelRatio || 1), w = Math.round((c.clientWidth || 80) * k), h = Math.round(w * 1.05); if (c.width !== w || c.height !== h){ c.width = w; c.height = h; } const x = c.getContext("2d"); x.setTransform(w / 100, 0, 0, w / 100, 0, 0); x.clearRect(0, 0, 100, 105); x.translate(50, 42 + 2.5 * Math.sin(now * 2 + i)); face(x, s.eyes[i], 16, now, { turn:.12 * Math.sin(now * 1.7 + i), gaze:Math.sin(now * .7 + i) > 0 ? .4 : 2.7, out:.7, lid:(now + i) % 3.7 < .14 ? 1 : .12, low:.5, con:.4 + .4 * Math.sin(now * 4.2 + i) }); }); }

/* ---- sound, and coming and going ---- */
function voice(on){ sound.set(on); hush(!on); $("#sound").setAttribute("aria-pressed", String(on)); remember(KEY + "-quiet", on ? "" : "yes"); }
$("#sound").addEventListener("click", () => { const on = !sound.on; if (!on) ui("off"); voice(on); if (on){ sound.wake(); ui("on"); } });
document.addEventListener("visibilitychange", () => { if (document.hidden){ if (book.open){ sound.sleep(); save(); } else rest(); } });
document.addEventListener("keydown", () => body.classList.add("keys"), true); document.addEventListener("pointerdown", () => body.classList.remove("keys"), true); addEventListener("pagehide", save); links(); hovers("button, a", () => mode !== "play");
new ResizeObserver(() => { if (s) layout(); }).observe(water);

const was = kept(); voice(remember(KEY + "-quiet") !== "yes"); use(was || fresh()); go("ready"); if (!was) write("Once there was a tank, with five eggs at the bottom of it.");
if (was) card("Welcome back", [was.done ? "All five have grown up, and they are still here." : `It is day ${dayOf(was)} in the tank. The clock waited for you.`], "Go on", NEW, () => { ui("start"); begin(); });
else card("Five eyeballs are about to hatch", ["Help them grow up. Whatever happens to them by day, they dream at night, and the dream changes them.", "Tap the water in front of an eye to feed it. Tap an eyeball to say hello."], "Start", "", () => { ui("start"); begin(); });
requestAnimationFrame(frame);

// for the checks, and for the picture of the game: the tank as it is, and a way to go on without waiting
export const page = { get s(){ return s; }, get mode(){ return mode; }, get hint(){ return hint; }, get slow(){ return slow; }, view, sound, tap, turn, words, skip(seconds, act){ for (let t = 0; t < seconds && mode === "play"; t += 1 / 20){ if (act) act(s); turn(1 / 20, null); if (s.t >= endAt) ending(); } words(); } };
