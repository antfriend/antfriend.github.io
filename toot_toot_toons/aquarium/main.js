// The page of the Eyequarium: what can be pressed, what is written where, and the clock. What happens in the tank is
// sim.mjs, how it looks is view.js, what is heard is score.mjs and sound.js, and what is said is caption.mjs and story.mjs.
import { newTank, advance, feed, poke, fit, lookAngle, turnTo, beatOf, dayOf, inTurn, clamp, known, BEAT, CAST, PAGES, ROUND, TURN, WAYS } from "./sim.mjs"; import { CAP, lasting, told, upgrade } from "./family.mjs";
import { makeView } from "./view.js"; import { creature, cocoon, shapeOf, pagePaint, PAINT, PAGE, INK } from "./art.js"; import { dream } from "./dream.js"; import { dayLight } from "./machine.js"; import { chart, everybody, lifeOf, make, numbers, skyMap } from "./sky.js";
import { hear, beat, bloop, songOf } from "./score.mjs"; import { makeSound } from "./sound.js"; import { makeTeller, soonOf, lookLine } from "./caption.mjs"; import { big, count, from, lineOf, grewOf, titleOf, outOf, moodOf, someOf } from "./story.mjs";
import { ui, hush, links, hovers } from "../ui.js";

// ?seed=7 is the tank that 7 makes, and ?grown=7 is for trying what comes after the finale: a tank that has been looked after until
// all five were grown. It is kept apart from your own
const $ = q => document.querySelector(q), asked = new URLSearchParams(location.search), older = asked.get("grown"), KEY = "eyequarium" + (older ? "-grown" : ""), body = document.body, water = $("#water"), book = $("#book"), sky = $("#sky"), TAU = Math.PI * 2;
const remember = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e){ /* it will have to do without */ } return null; };
const view = makeView(water, { calm:matchMedia("(prefers-reduced-motion: reduce)").matches }), sound = makeSound(), RATE = 4;
// mode: ready (a card is up, and nothing has begun), play, hint (it waits for the first light), pause, book (or the sky), end (a card is up, and the tank waits)
let s = null, teller = makeTeller(), mode = "ready", last = 0, counted = -1, aim = null, hint = null, taught = !!older || remember(KEY + "-taught") === "yes", endAt = Infinity, savedAt = 0, came = "ready", open = 0, singing = null, slow = 0, rate = 1, due = null, chosen = 0, tab = "map", shown = [];

/* ---- a tank, new or as it was left ---- */
const whole = q => q && q.t > 0 && q.W > 0 && Array.isArray(q.crumbs) && Array.isArray(q.eyes) && q.eyes.length > 0 && q.eyes.every(e => e && [e.x, e.y, e.r, e.energy].every(Number.isFinite) && Array.isArray(e.pages)) && (q.v === 1 ? q.eyes.length === CAST.length : q.v === 2 && Array.isArray(q.gone) && Array.isArray(q.past) && q.eyes.every(e => e.hope && Array.isArray(e.log)));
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
  q.seen = true; return q;
}
function layout(){                         // the tank is as wide and as high as its place on the page, in its own units
  const r = water.getBoundingClientRect(); if (r.width < 20 || r.height < 20) return;
  const asp = r.width / r.height, W = Math.sqrt(clamp(r.width * r.height * 1.25, 400e3, 620e3) * asp); fit(s, W, W / asp); view.size(s); view.frame(s, 0, { hint });      // drawn at once, for a canvas that has changed its size is empty
}

/* ---- the clock ---- */
function go(to){ mode = to; body.dataset.state = to; const busy = to === "play" || to === "hint"; $("#pause").disabled = to === "ready" || to === "end"; for (const b of document.querySelectorAll("#eyes button")) b.disabled = to === "ready"; for (const b of document.querySelectorAll("#tools button")) b.disabled = !busy; }
function turn(dt, now){                    // `now` is when this frame is, in seconds; null for no sound. When the days go fast, only the clock is heard
  const events = advance(s, dt), is = s.t + s.over, when = t => now - (is - t) / rate;
  for (const e of events){ view.hear(e, s); teller.hear(e, s); if (now !== null && rate === 1) sound.play(hear(e, s), when(e.t)); after(e); }
  const n = Math.floor(beatOf(s) + 1e-6); if (now !== null && n > counted) sound.play(beat(n, s).slice(0, rate === 1 ? 9 : 1), when(n * BEAT)); counted = n; teller.at(s);
}
function after(e){
  if (e.type === "eat" && e.way && !e.alone) learnt(); if (e.type === "all"){ endAt = s.t + ROUND * BEAT; save(); } if (e.type === "families" || e.type === "year") due = e; if (e.type === "sunrise" || e.type === "dreamt" || e.type === "emerge" || e.type === "born" || e.type === "star") save();
}
const cards = () => { if (s.t >= endAt) ending(); else if (due){ const e = due; due = null; if (e.type === "year") yearly(e.n); else families(); } };
function frame(ms){
  requestAnimationFrame(frame); const dt = clamp((ms - last) / 1000, 0, .1); last = ms; if (document.hidden || !s) return;
  if (mode === "play"){ turn(dt * rate, ms / 1000); if (mode === "play" && !taught) teach(); words(); cards(); if (mode === "play" && s.t - savedAt > 12 * rate) save(); keepUp(dt); }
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
function learnt(){ if (!taught){ taught = true; remember(KEY + "-taught", "yes"); } }

/* ---- the water ---- */
const under = (x, y) => s.eyes.filter(e => e.mode !== "rise" && Math.hypot(e.x - x, e.y - y) < e.r + 7).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
function tap(x, y){
  if (mode === "hint"){ const e = under(x, y); if (Math.hypot(x - hint.x, y - hint.y) > 62 || e && e.id === hint.id && Math.hypot(x - hint.x, y - hint.y) > 40) return void ui("dud"); feed(s, hint.x, hint.y); s.sure = hint.id; hint = null; learnt(); teller.still(s, 4); return go("play"); }
  if (mode !== "play") return; const e = under(x, y); if (e && (e.mode !== "out" || !s.feeder.have)) return poke(s, e.id, x, y); feed(s, x, clamp(y, s.top + 14, s.bed - 9));
}
water.addEventListener("pointerdown", e => { if (e.button) return; sound.wake(); const [x, y] = view.at(e.clientX, e.clientY); aim = e.pointerType === "mouse" ? { x, y } : null; tap(x, y); });
water.addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || !s) return; const [x, y] = view.at(e.clientX, e.clientY), over = mode === "play" && under(x, y); view.over = over ? over.id : null; water.classList.toggle("near", !!over); aim = over ? null : { x, y }; });
water.addEventListener("pointerleave", () => { aim = view.over = null; });
water.addEventListener("keydown", e => {
  if (mode !== "play" && mode !== "hint" || e.ctrlKey || e.metaKey || e.altKey) return; const step = { ArrowLeft:[-1, 0], ArrowRight:[1, 0], ArrowUp:[0, -1], ArrowDown:[0, 1] }[e.key];
  if (step){ aim ||= { x:s.W / 2, y:(s.top + s.bed) / 2 }; aim = { x:clamp(aim.x + step[0] * 26, 24, s.W - 24), y:clamp(aim.y + step[1] * 26, s.top + 14, s.bed - 10) }; }
  else if (e.key === " " || e.key === "Enter"){ if (mode === "hint") tap(hint.x, hint.y); else if (aim){ if (!e.repeat) feed(s, aim.x, aim.y); } else aim = { x:s.W / 2, y:(s.top + s.bed) / 2 }; }
  else if (mode === "play" && /^[1-8]$/.test(e.key) && !e.repeat){ const q = s.eyes[e.key - 1]; if (q) poke(s, q.id, q.x, q.y + q.r * .5); } else return; sound.wake(); e.preventDefault();
});
view.onBubble = (x, r) => { if (mode === "play" && rate === 1) sound.play([bloop(x, r)], performance.now() / 1000); };

/* ---- the plate under the tank ---- */
function write(one, two = ""){ for (const [q, t] of [["#one", one], ["#two", two]]){ const p = $(q); if (p.textContent === t) continue; p.textContent = t; p.classList.remove("new"); void p.offsetWidth; p.classList.add("new"); } }
function words(){ if (mode === "hint") return; write(teller.one, teller.two); const d = "Day " + dayOf(s), y = s.fam && dayOf(s) > s.fam.day ? s.season : ""; if ($("#day").dataset.is !== d + y){ $("#day").dataset.is = d + y; $("#day").replaceChildren(d, ...(y ? [make("small", {}, " " + y)] : [])); } if ($("#fast").hidden === !!s.fam) $("#fast").hidden = !s.fam; }

/* ---- the three buttons on the stones: the instruments, a faster clock, and the sky ---- */
const SHOWS = ["", "grid", "dials"], PANEL = { "":["Instruments: off", "", ""], grid:["Instruments: the grid", "The grid shows where each of them looks: the brighter, the surer it is of a light.", "Its square is how full it is. Gold is where a light was found."], dials:["Instruments: the dials", "Gold is how full it is. The blue arms are how sure it is of a light up, along and down.", "The dots are today's looks. Tonight it sleeps on them, and the arms move."] };
function instruments(){ view.show = SHOWS[(SHOWS.indexOf(view.show) + 1) % 3]; view.over = null; const [name, one, two] = PANEL[view.show], b = $("#panel"); ui(view.show ? "on" : "off"); b.dataset.show = view.show; b.title = b.ariaLabel = name; b.setAttribute("aria-pressed", String(!!view.show)); body.classList.toggle("panel", !!view.show); if (one) teller.show(s, one, two); else teller.still(s, 1); if (mode === "play") words(); }
function speed(to){ if (rate === to) return; rate = teller.rate = to; const b = $("#fast"); b.setAttribute("aria-pressed", String(to > 1)); sound.hush(); }
$("#panel").addEventListener("click", instruments); $("#fast").addEventListener("click", () => { ui(rate > 1 ? "off" : "on"); speed(rate > 1 ? 1 : RATE); }); $("#stars").addEventListener("click", () => heaven());
document.addEventListener("keydown", e => { if (mode !== "play" || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const b = { i:"#panel", f:"#fast", s:"#stars" }[e.key.toLowerCase()]; if (b && !$(b).hidden){ sound.wake(); $(b).click(); } });

/* ---- the round windows: a face, how full it is, and the pages it has ---- */
const sized = (c, px) => { const k = Math.min(2, devicePixelRatio || 1), w = Math.round(px * k); if (c.width !== w || c.height !== w) c.width = c.height = w; const x = c.getContext("2d"); x.setTransform(w / 100, 0, 0, w / 100, 0, 0); x.clearRect(0, 0, 100, 100); return x; };
const blend = (a, b, k) => "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",") + ")";
function sea(c, day, h = 100){ const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, blend([44, 52, 116], [196, 236, 246], day)); g.addColorStop(1, blend([14, 18, 58], [62, 146, 196], day)); c.fillStyle = g; }
function face(c, e, r, t, o = {}){         // as it is in the tank just now, or as it was
  const b = view.body(e), lean = clamp(turnTo(0, (e.a ?? -Math.PI / 2) + Math.PI / 2), -.7, .7); if (e.mode === "cocoon") return cocoon(c, { r, cap:e.cap, t, pages:e.pages, night:o.night || 0 });
  creature(c, { cap:e.cap, iris:e.iris, mark:e.mark, bud:0, old:e.old, r, t:t + e.id * 3, turn:lean, gaze:e.g ?? 0, out:b.out, lid:b.lid, low:b.low, sad:b.sad, pupil:b.pupil, con:clamp(b.con, -.4, 1), shape:shapeOf(b.form), gifts:b.gifts, night:o.night || 0, glow:0, ...o });
}
const rows = new Map(); let whose = 0, saidAt = 0;
function row(e){
  const [name, no] = e.name.split(" "), c = make("canvas", { "aria-hidden":"true" }), m = make("span", { class:"marks" }, ...Array.from({ length:PAGES }, () => make("i"))), b = make("button", { on:{ click:() => read(e.id) } }, c, make("b", {}, name, no ? make("small", {}, " " + no) : ""), m), li = make("li", {}, b); b.disabled = mode === "ready"; return { li, b, c, m, said:"" };
}
function seats(){                          // one for everybody who is in the tank
  const ul = $("#eyes"); for (const [id, q] of rows) if (!s.eyes.some(e => e.id === id) || rows.tank !== s.seed){ q.li.remove(); rows.delete(id); } rows.tank = s.seed;
  for (const e of s.eyes) if (!rows.has(e.id)){ const q = row(e); rows.set(e.id, q); ul.append(q.li); } ul.style.setProperty("--n", s.eyes.length); ul.classList.toggle("many", s.eyes.length > 6);
}
function windows(all = false){
  if (all || rows.size !== s.eyes.length || s.eyes.some(e => !rows.has(e.id))){ seats(); all = true; }
  const u = inTurn(s) / TURN, day = dayLight(u), now = performance.now() / 1000, list = all ? s.eyes : [s.eyes[whose = (whose + 1) % s.eyes.length]];
  for (const e of list){ const { c } = rows.get(e.id), x = sized(c, 76); x.save(); x.beginPath(); x.arc(50, 50, 41, 0, TAU); sea(x, day); x.fill(); x.clip(); x.translate(50, 47); face(x, e, 21 * (e.gen ? clamp(e.r / 32, .62, 1.12) : 1), mode === "play" || mode === "ready" ? now : s.t, { night:1 - day }); x.restore();
    const food = e.mode === "cocoon" || e.adult && !s.fam && e.energy > .3 ? 1 : e.energy, low = food < .3, beatIn = low ? .5 + .5 * Math.sin(now * 5) : 1; x.lineWidth = 11; x.strokeStyle = INK; x.beginPath(); x.arc(50, 50, 43.5, 0, TAU); x.stroke(); x.lineWidth = 6.4; x.strokeStyle = low ? `rgb(${110 + 90 * beatIn},40,30)` : "#7a5420"; x.beginPath(); x.arc(50, 50, 43.5, 0, TAU); x.stroke(); x.strokeStyle = low ? "#ff7a4d" : "#ffcf5a"; x.lineCap = "round"; x.beginPath(); x.arc(50, 50, 43.5, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(food, .02, .999)); x.stroke(); }
  if (!all && now - saidAt < .4) return; saidAt = now;
  for (const e of s.eyes){ const q = rows.get(e.id), t = `${e.name}, ${moodOf(e)}. ${e.adult ? "Its story is told." : `${e.pages.length} of ${PAGES} pages.`} Open its book.`; if (q.said === t) continue; q.said = t; q.b.setAttribute("aria-label", t); [...q.m.children].forEach((i, n) => { i.style.background = e.pages[n] ? pagePaint(e.pages[n]) : ""; }); }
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
  box.replaceChildren(...[make("p", {}, lifeOf(s, e).filter(t => !/^(Child of|Has )/.test(t)).join(" ")), e.from && list("Child of", e.from), e.kids.length && list(e.kids.length > 1 ? "Children:" : "Child:", e.kids)].filter(Boolean)); box.hidden = !s.fam;
}
function read(id){
  open = id; const e = known(s, id), gone = e.mode === "star"; singing = null; sound.hush(); if (!book.open){ lay(book, "open"); $("#close").focus(); } else ui("page");
  book.style.setProperty("--c", PAINT[e.cap].light); $("#bn").textContent = e.name; $("#bt").textContent = gone ? `${titleOf(e)}. A star now.` : e.adult ? titleOf(e) : COUNT[e.pages.length] || "A whole story."; $("#songof").textContent = e.pages.length ? "Hear its song" : "Hear its name"; kin(e);
  [...document.querySelectorAll("#looks dd")].forEach((d, n) => { const w = WAYS[n], [looks, came] = tallyOf(e, w), i = d.querySelector("i"); i.style.width = Math.round(100 * e.hope[w] / 255) + "%"; i.style.background = PAGE[w]; d.querySelector("span").textContent = looks ? `${looks} look${looks > 1 ? "s" : ""}, ${came || "no"} light${came === 1 ? "" : "s"}` : "not looked yet"; });
  $("#learnt").textContent = e.learnt ? `On day ${e.learnt.day} it hoped for a light ${WHERE[e.learnt.way]}, looked, and there it was.` : "";
  const list = $("#pages"); list.textContent = ""; for (let i = 0; i < Math.max(PAGES, e.pages.length); i++){
    const p = e.pages[i], li = document.createElement("li"), text = document.createElement("div"); let pic; if (p){ pic = make("button", { "aria-label":"Hear this page", title:"Hear this page", on:{ click:() => { singing = null; sound.wake(); sound.hush(); const cut = 1.5 * BEAT; sound.play(hear({ type:"dream", id, page:p }, s).filter(q => q.t >= cut).map(q => ({ ...q, t:q.t - cut, v:q.v * 1.7 })), performance.now() / 1000); } } }, make("canvas")); }
    else { pic = document.createElement("span"); li.className = "empty"; } pic.classList.add("pic"); pic.style.display = "block";
    const line = (t, c, tag = "p") => { if (t) text.append(make(tag, { class:c || null }, t)); }; if (p){ line(p.told ? from(p) : "Day " + p.day, "", "small"); line(lineOf(p)); line(grewOf(e, p), "so"); } else if (i === e.pages.length) line(soonOf(s, e)); li.append(pic, text); list.append(li);
  }
  $("#ends").textContent = e.adult ? outOf(e) : e.pages.length >= PAGES ? soonOf(s, e) : ""; const all = (gone ? s.gone : s.eyes).map(q => q.id), at = all.indexOf(id), n = all.length, a = known(s, all[(at + n - 1) % n]), z = known(s, all[(at + 1) % n]);
  for (const [q, o, t] of [["#before", a, "‹ " + a.name], ["#after", z, z.name + " ›"]]){ $(q).textContent = t; $(q).onclick = () => read(o.id); $(q).style.visibility = n > 1 ? "" : "hidden"; } $("#spread").scrollTop = 0; book.scrollTop = 0;
}
let pointer = null; book.addEventListener("pointermove", e => { pointer = [e.clientX, e.clientY]; });
function reading(now){                     // the big face looks at the mouse, and each page goes round and round
  const e = known(s, open), c = $("#face"), day = e.mode === "star" ? 0 : dayLight(inTurn(s) / TURN), x = sized(c, c.clientWidth || 200), r = c.getBoundingClientRect(), dx = pointer ? pointer[0] - r.x - r.width / 2 : 40, dy = pointer ? pointer[1] - r.y - r.height * .42 : 30, sung = singing ? (now - singing.at) / BEAT : -1; if (singing && sung > singing.beats + 2) singing = null;
  sea(x, day); x.fillRect(0, 0, 100, 100); x.save(); x.translate(50, 43 + 1.6 * Math.sin(now * 1.3)); const shut = e.mode === "sleep" || e.mode === "egg", push = singing ? .5 + .5 * Math.cos(sung * TAU) : .25 + .25 * Math.sin(now * 2.1); face(x, e, 20 * (e.gen ? clamp(e.r / 32, .7, 1.1) : 1), now, { turn:.08 * Math.sin(now * .9), night:1 - day, ...(shut ? {} : { gaze:Math.atan2(dy, dx), out:1 - Math.min(.62, Math.hypot(dx, dy) / 500), lid:now % 4.1 < .14 ? 1 : .14, low:singing ? .7 : .25, con:push }) }); x.restore();
  const looks = view.looks(s); document.querySelectorAll("#pages li:not(.empty)").forEach((li, i) => { const q = li.querySelector("canvas"), D = 50, y = sized(q, li.firstChild.clientWidth || 104); y.translate(50, 50); dream(y, D, e.pages[i], looks, now + i); li.classList.toggle("on", !!singing && sung >= 2 * i && sung < 2 * i + 2 && i < PAGES); });
}
$("#song").addEventListener("click", () => { const e = known(s, open), now = performance.now() / 1000; sound.wake(); sound.hush(); singing = { at:now + .1, beats:songOf(e).beats }; sound.play(hear({ type:"song", id:open }, s).map(q => ({ ...q, v:q.v * 1.9, x:0 })), now + .1); });

/* ---- the sky, and the numbers ---- */
function heaven(){ if (!known(s, chosen)) chosen = s.eyes[0].id; lay(sky, "open"); above(tab); $("#tab-" + tab).focus(); }
function above(to){                        // which of the two
  tab = to; for (const t of ["map", "numbers"]){ $("#tab-" + t).setAttribute("aria-selected", String(t === to)); $("#tab-" + t).tabIndex = t === to ? 0 : -1; $("#" + t).hidden = t !== to; } sky.scrollTop = 0;
  if (to === "map") return heavens(); const room = $("#numbers"), wide = room.clientWidth; room.replaceChildren(make("h3", {}, "How they are now"), ...numbers(s, read), ...(s.past.length > 1 ? [chart(s, wide)] : []));
}
function heavens(focus = false){
  const room = $("#heaven"), W = room.clientWidth, H = clamp(Math.min(W * .6, innerHeight - 300), 210, 520), e = known(s, chosen), pick = (id, keys, into) => { if (into){ return read(id); } if (id !== chosen) ui("page"); chosen = id; heavens(keys); };
  room.replaceChildren(skyMap(s, W, H, chosen, pick)); $("#star").replaceChildren(make("h3", {}, e.name), make("p", { class:"title" }, e.adult ? titleOf(e) : moodOf(e)), make("p", {}, lifeOf(s, e).join(" "))); $("#read").onclick = () => read(chosen); if (focus) room.querySelector(`[data-id="${chosen}"]`).focus();
}
for (const t of ["map", "numbers"]) $("#tab-" + t).addEventListener("click", () => { ui("page"); above(t); });
$("#tabs").addEventListener("keydown", e => { if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return; e.preventDefault(); ui("page"); above(tab === "map" ? "numbers" : "map"); $("#tab-" + tab).focus(); });
addEventListener("resize", () => { if (sky.open) above(tab); });

/* ---- cards ---- */
function card(title, lines, yes, no, on, more = null){
  $("#ch").textContent = title; $("#cp").textContent = ""; for (const t of lines) $("#cp").append(make("p", {}, t)); $("#grown").hidden = true; $("#more").replaceChildren(); $("#veil").hidden = false; $("#veil").classList.remove("big"); if (more) more(); const a = $("#go"), b = $("#new"); a.textContent = yes; b.hidden = !no; b.textContent = no || ""; a.onclick = on; $("#veil").scrollTop = 0;
  let sure = false; b.onclick = () => { if (!sure && !(s.done && !s.fam)){ sure = true; ui("tap"); b.textContent = "Yes, leave this one"; $("#cp").append(make("p", {}, "This tank and its stories will be gone.")); return; } remember(KEY, ""); ui("again"); use(fresh()); begin(); }; a.focus({ preventScroll:true });
}
function begin(){ sound.wake(); $("#veil").hidden = true; last = performance.now(); go("play"); water.focus({ preventScroll:true }); }
const onward = () => { ui("resume"); begin(); }, NEW = "Start a new tank", HOW = ["Tap the water to drop a light. They only eat what they look at, and where they find food, they look again.", "What happens to one by day, it dreams at night, and the dream becomes a page of its story. Three pages make a cocoon.", "Tap an eyeball to say hello. The round windows open their books."], THEN = ["Tap the water to drop a light. They only eat what they look at.", "Whoever eats more than it needs grows a bud. Two of those can have a child, and each of them tells it a story.", "Every three days the season changes, and the lights open somewhere else."];
function rest(){ if (mode !== "play" && mode !== "hint") return; const was = mode; sound.hush(); sound.sleep(); save(); go("pause"); card("Paused", s.fam ? THEN : HOW, "Go on", NEW, () => { ui("resume"); begin(); if (was === "hint" && hint) go("hint"); }); }
$("#pause").addEventListener("click", () => { if (mode === "pause") return $("#go").click(); ui("pause"); rest(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !book.open && !sky.open && (mode === "play" || mode === "hint")){ ui("pause"); rest(); } });
function faces(ids, say){ shown = ids; const ul = $("#grown"); ul.replaceChildren(...ids.map(id => make("li", {}, make("canvas", { "aria-hidden":"true" }), make("b", {}, known(s, id).name), say(known(s, id))))); ul.hidden = false; }
function stop(){ speed(1); save(); go("end"); sound.hush(); }
function ending(){ endAt = Infinity; s.seen = true; stop(); ui("win"); card("All five have grown up", ["Nobody wrote these stories. They are what happened in your tank.", ...(s.fam ? [] : ["Stay until the morning, and they will be old enough to have children."])], "Keep watching", NEW, onward, () => faces(s.eyes.map(e => e.id), titleOf)); }
function families(){ stop(); ui("win"); card("From now on they have children", ["Whoever eats more than it needs grows a bud. Two of those can have a child, and each of them tells it one of its stories.", "So the stories of those who eat well go on, and the others are forgotten. Feed the ones whose stories you want to last.", "And from now on there are seasons. In each of them the lights open somewhere else."], "Go on", "", onward); }
function yearly(n){                        // which stories have lasted
  stop(); ui("win"); const best = told(s), here = s.eyes.length, left = lasting(s), lost = left.filter(q => !q.n).length, more = () => { $("#veil").classList.add("big"); faces(left.map(q => q.id), e => { const q = left[e.id]; return q.n ? `in ${q.n} of ${here}` : "told no more"; }); if (s.past.length > 1) $("#more").append(chart(s, $("#more").clientWidth)); };
  card(n > 1 ? `${big(count(n, "year"))} have gone by` : "A whole year has gone by", [...(best ? [`The best known story is in ${best.n} of ${here}: “${lineOf(best.page)}”`] : []), lost ? "The first five, and who still has their stories:" : "The first five, and all of their stories are still told:"], "Go on", "", onward, more);
}
function party(now){ document.querySelectorAll("#grown canvas").forEach((c, i) => { const e = known(s, shown[i]), k = Math.min(2, devicePixelRatio || 1), w = Math.round((c.clientWidth || 80) * k), h = Math.round(w * 1.05); if (!e) return; if (c.width !== w || c.height !== h){ c.width = w; c.height = h; } const x = c.getContext("2d"); x.setTransform(w / 100, 0, 0, w / 100, 0, 0); x.clearRect(0, 0, 100, 105); x.translate(50, 42 + 2.5 * Math.sin(now * 2 + i)); face(x, e, 16, now, { turn:.12 * Math.sin(now * 1.7 + i), gaze:Math.sin(now * .7 + i) > 0 ? .4 : 2.7, out:.7, lid:(now + i) % 3.7 < .14 ? 1 : .12, low:.5, con:.4 + .4 * Math.sin(now * 4.2 + i) }); }); }

/* ---- sound, and coming and going ---- */
function voice(on){ sound.set(on); hush(!on); $("#sound").setAttribute("aria-pressed", String(on)); remember(KEY + "-quiet", on ? "" : "yes"); }
$("#sound").addEventListener("click", () => { const on = !sound.on; if (!on) ui("off"); voice(on); if (on){ sound.wake(); ui("on"); } });
document.addEventListener("visibilitychange", () => { if (document.hidden){ if (book.open || sky.open){ sound.sleep(); save(); } else rest(); } });
document.addEventListener("keydown", () => body.classList.add("keys"), true); document.addEventListener("pointerdown", () => body.classList.remove("keys"), true); addEventListener("pagehide", save); links(); hovers("button, a", () => mode !== "play");
new ResizeObserver(() => { if (s) layout(); }).observe(water);

const was = kept(); voice(remember(KEY + "-quiet") !== "yes"); use(was || fresh()); go("ready"); if (!was && !older) write("Once there was a tank, with five eggs at the bottom of it.");
const MORNING = "In the morning they will be old enough to have children.", start = () => { ui("start"); begin(); };
if (was) card("Welcome back", [was.fam ? `It is day ${dayOf(was)} in the tank, and ${someOf(was.eyes.length)} live here. The clock waited for you.` : was.done ? "All five have grown up, and they are still here. " + MORNING : `It is day ${dayOf(was)} in the tank. The clock waited for you.`], "Go on", NEW, start);
else if (older) card("All five have grown up", [MORNING], "Start", "", start);
else card("Five eyeballs are about to hatch", ["Help them grow up. Whatever happens to them by day, they dream at night, and the dream changes them.", "Tap the water in front of an eye to feed it. Tap an eyeball to say hello."], "Start", "", start);
requestAnimationFrame(frame);

// for the checks, and for the picture of the game: the tank as it is, and a way to go on without waiting
export const page = { get s(){ return s; }, get mode(){ return mode; }, get hint(){ return hint; }, get slow(){ return slow; }, get rate(){ return rate; }, view, sound, tap, turn, words, instruments, read, skip(seconds, act){ for (let t = 0; t < seconds && mode === "play"; t += 1 / 20){ if (act) act(s); turn(1 / 20, null); cards(); } words(); } };
