// The player: an opening, a toon and an ending, one after another, on one clock and one bar.
import { TOONS, OPENING, ENDING, filmOf } from "./toons.js";
import { recordsOf, draw as drawGlobe } from "./globe.js";
import { ui, hush, links, hovers, said } from "./ui.js";

const $ = id => document.getElementById(id), screen = $("screen"), sheet = $("sheet"), bar = $("bar"), playBtn = $("play"), big = $("big"), bill = $("bill");
const texts = new Map();
const text = url => { if (!texts.has(url)) texts.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(url + " " + r.status); return r.text(); }).catch(e => { texts.delete(url); throw e; })); return texts.get(url); };
const clock = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

/* ---------- drawings: an animated SVG, shown from any moment of it ------------------ *
 * Each reads --at (how far in to begin, as a negative time) and --play. It stays an image, so nothing
 * in it can run. The drawing before it is kept until it is ready.                                      */
let drawn = 0;
async function picture(svg, s, playing, length){
  const blob = URL.createObjectURL(frozen(once(svg, length), s, playing)), img = new Image();
  img.alt = (/aria-label="([^"]*)"/.exec(svg) || [, ""])[1].replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); img.src = blob;
  try { await img.decode(); } catch (e){ /* shown when it can be */ }
  URL.revokeObjectURL(blob);
  return img;
}
/* `from` is what the globe turns away from to come to this: { url, at, turn, way }. */
async function draw(url, at, playing, length, from = null){
  const n = ++drawn, t0 = performance.now(), turning = from && at < from.turn && !still.matches, [svg, old] = await Promise.all([text(url), turning ? text(from.url) : null]);
  if (n !== drawn) return;
  const s = at + (playing ? (performance.now() - t0) / 1000 : 0), [img, gone] = await Promise.all([picture(svg, s, playing, length), turning ? picture(old, from.at, false) : null]);
  if (n !== drawn) return;
  turn = turning ? { ...from, img, gone } : null; if (gone){ gone.alt = ""; spin(s); }
  sheet.replaceChildren(...(gone ? [gone, img] : [img])); marks(svg); aim(s);
}

/* ---------- the turn from one record to the next --------------------------------------- *
 * The pictures are records on a globe, and the globe turns under us as the grimoire's does: a part of
 * what is left to go in every frame, so it starts fast and settles. It goes by the film's own clock.  */
const still = matchMedia("(prefers-reduced-motion:reduce)"), APART = 78;
let turn = null;
function spin(t){
  if (!turn) return;
  if (t >= turn.turn){ turn.gone.remove(); turn.img.style.transform = ""; turn = null; sheet.classList.remove("turning"); return; }
  const w = sheet.clientWidth || 1, left = (Math.pow(.004, Math.max(0, t) / turn.turn) - .004) / .996, [x, y] = turn.way;
  const on = d => `perspective(${2.2 * w}px) translateZ(${-.62 * w}px) rotateX(${(y * d).toFixed(2)}deg) rotateY(${(x * d).toFixed(2)}deg) translateZ(${.62 * w}px)`;
  sheet.classList.add("turning"); turn.img.style.transform = on(APART * left); turn.gone.style.transform = on(APART * (left - 1));
}

/* ---------- what can be clicked in a drawing ---------------------------------------------- *
 * A drawing says where a thing is, moment by moment, and only one of these names. The page has the links. */
const LINKS = { grimoire:"../personal_grimoire/index.html", verbalizer:"../verbalizer/index.html" }, over = $("links");
let marked = [];
function marks(svg){
  let found = []; try { found = JSON.parse((/<metadata>([^<]*)<\/metadata>/.exec(svg) || [, "{}"])[1]).links || []; } catch (e){ /* then there are none */ }
  found = found.filter(l => Object.hasOwn(LINKS, l.to) && Array.isArray(l.at) && l.at.length > 1);
  const same = found.length === marked.length && found.every((l, i) => l.to === marked[i].to);   // so that a pause does not take the focus off one
  marked = found.map((l, i) => { const a = same ? marked[i].a : document.createElement("a"); if (!same){ a.className = "thing"; a.href = LINKS[l.to]; a.target = "_blank"; a.rel = "noopener"; a.hidden = true; a.addEventListener("click", () => { ui("thing"); pause(); }); } a.title = String(l.label); a.setAttribute("aria-label", l.label + " (opens in a new tab)"); return { ...l, a }; });
  if (!same) over.replaceChildren(...marked.map(m => m.a));
}
function aim(t){
  if (!marked.length) return;
  const W = sheet.clientWidth, H = sheet.clientHeight, k = Math.min(W / 640, H / 360), x0 = (W - 640 * k) / 2, y0 = (H - 360 * k) / 2;
  for (const { a, at } of marked){
    const off = !!turn || t < at[0][0] || t > at[at.length - 1][0]; if (a.hidden !== off) a.hidden = off; if (off) continue;
    let i = 0; while (i < at.length - 2 && t > at[i + 1][0]) i++;
    const [p, q] = [at[i], at[i + 1]], u = Math.min(1, Math.max(0, (t - p[0]) / (q[0] - p[0] || 1))), [x, y, r] = [1, 2, 3].map(j => p[j] + (q[j] - p[j]) * u);
    a.style.left = x0 + (x - r) * k + "px"; a.style.top = y0 + (y - r) * k + "px"; a.style.width = a.style.height = 2 * r * k + "px";
  }
}
const bare = () => { drawn++; marks(""); turn = null; sheet.classList.remove("turning"); sheet.replaceChildren(); };
/* A drawing goes round and round. Here whatever takes the whole shot is done once and holds its last moment,
   so that a shot kept up a little too long, while the next is got ready, does not flash its beginning. */
const once = (svg, length) => length ? svg.replace(/(animation:\w+ ([\d.]+)s [^;{}]*?)infinite/g, (all, head, d) => Math.abs(d - length) < .02 ? head + "1 both" : all) : svg;
const frozen = (svg, s, playing) => new Blob([svg.replace(/<\/svg>\s*$/, `<style>:root{--at:-${Math.max(0, s).toFixed(3)}s;--play:${playing ? "running" : "paused"}}</style></svg>`)], { type:"image/svg+xml" });

/* ---------- one part of the programme: a film, or a story in its frame ---------------- */
// One audio element for everything, so that the press on Play is good for all of it.
const audio = new Audio(); audio.preload = "auto";
class Film {
  constructor(film){ Object.assign(this, film); this.shot = null; }
  get time(){ return this.mute ? this.mute() : audio.currentTime; }
  async start(at){
    this.shot = null; this.mute = null;
    audio.src = this.sound; audio.currentTime = at;
    for (const s of this.shots.slice(0, 2)) text(s.drawing).catch(() => {});
    await this.resume(at);
  }
  /* Without its sound (the file fails, or the browser refuses it) a film goes on, by the clock. */
  async resume(at = this.time){
    try { await audio.play(); }
    catch (e){ if (e.name === "AbortError") return; const from = performance.now(); let held = null; this.mute = () => held ?? at + (performance.now() - from) / 1000; this.hold = () => { held = this.mute(); }; say("Playing without sound."); }
    this.show(true);
  }
  pause(){ if (this.mute) this.hold(); audio.pause(); this.show(false); }
  seek(t){ if (this.mute){ const from = performance.now(); this.mute = () => t + (performance.now() - from) / 1000; } else audio.currentTime = t; this.shot = null; }
  show(playing){ const t = this.time, s = this.shots.find(s => t < s.to) || this.shots[this.shots.length - 1]; this.shot = s; const i = this.shots.indexOf(s), was = this.shots[i - 1], next = this.shots[i + 1]; draw(s.drawing, t - s.from, playing, s.to - s.from, was && s.turn ? { url:was.drawing, at:was.to - was.from - .03, turn:s.turn, way:s.way } : null); if (next) text(next.drawing).catch(() => {}); }
  tick(){ const t = this.time, s = this.shots.find(s => t < s.to); if (s && s !== this.shot) this.show(true); else if (s){ spin(t - s.from); aim(t - s.from); } return t >= this.length - .02 || (!this.mute && audio.ended); }
  stop(){ audio.pause(); }
}
/* A song on the grimoire's own globe, drawn as it goes (globe.js): a film without drawings. */
class Globe extends Film {
  constructor(length){ super({ sound:"", shots:[], length }); this.canvas = document.createElement("canvas"); this.canvas.setAttribute("role", "img"); this.canvas.setAttribute("aria-label", "A globe with the words of the song on it, turning to each line as it is sung, and an eyeball bouncing on the syllables"); }
  show(){ if (this.canvas.parentNode !== sheet){ bare(); sheet.replaceChildren(this.canvas); } this.paint(); }
  paint(){ const k = Math.min(2, devicePixelRatio || 1), w = Math.round(sheet.clientWidth * k), h = Math.round(sheet.clientHeight * k), c = this.canvas; if (!w || !h) return; if (c.width !== w || c.height !== h){ c.width = w; c.height = h; } drawGlobe(c.getContext("2d"), w, h, this.records, this.time, still.matches); }
  tick(){ this.paint(); return this.time >= this.length - .02 || (!this.mute && audio.ended); }
}
/* A story keeps its own time and sings its own song (model_existence/app.js, which this only asks). */
class Story {
  constructor(toon){ this.length = toon.length; this.slug = toon.story; this.key = "me-focus:" + toon.story; this.held = null;
    this.frame = document.createElement("iframe"); this.frame.title = toon.title; this.frame.allow = "autoplay; fullscreen"; this.frame.className = "story"; this.frame.tabIndex = -1;
    this.frame.src = "../model_existence/index.html?story=" + encodeURIComponent(toon.story); }
  load(){ if (!this.frame.isConnected){ screen.insertBefore(this.frame, $("veil")); fit(); } }
  async ready(){ this.load(); for (let i = 0; i < 300; i++){ const m = this.frame.contentWindow && this.frame.contentWindow.modelExistence; if (m && m.state.steps && m.state.steps.length && m.state.model) return m; await new Promise(r => setTimeout(r, 100)); } throw new Error("the story did not load"); }
  get bars(){ const s = this.m.state.model.score; return 60 / Number(s.bpm) * (Number(s.beats_per_bar) || 4); }
  get time(){ return !this.m ? 0 : this.held ?? (this.m.state.bar || 0) * this.bars; }
  async start(at){
    this.m = await this.ready();
    if (this.dead) return;
    const css = this.frame.contentDocument.createElement("link"); css.rel = "stylesheet"; css.href = new URL("theatre.css", import.meta.url).href;
    await new Promise(r => { css.onload = css.onerror = r; this.frame.contentDocument.head.append(css); });
    if (this.dead) return;
    this.frame.contentDocument.addEventListener("click", e => { if (e.target.closest && e.target.closest("button,a,summary,[role=button]")) ui("choose"); }, true);
    this.was = localStorage.getItem(this.key); this.length = Number(this.m.state.model.score.bars) * this.bars;
    this.m.goToStep(0, { instant:true }); this.m.setFocus(true); this.last = 0; if (at > 0) this.seek(at);
    this.frame.classList.add("on"); this.frame.tabIndex = 0; bare();
    setTimeout(() => { if (!this.dead && !this.m.song.playing) say("The browser is holding the music. Pause and play to start it."); }, 1500);
  }
  pause(){ this.held = this.time; this.sing(false); }
  async resume(){ this.last = this.held; this.m.seekBar(this.held / this.bars); this.held = null; this.sing(true); }
  sing(on){ const a = this.m.song.audio; if (!a) return; if (on){ this.m.song.playing = true; a.play().catch(() => {}); } else a.pause(); }
  seek(t){ this.m.seekBar(t / this.bars); this.last = t; if (this.held != null) this.held = t; const a = this.m.song.audio, l = this.m.song.cue && this.m.song.cue.loop_s; if (a && l) a.currentTime = Math.min(Number(l[1]) - .1, Number(l[0]) + t); }
  // its walk is a loop: the end is where it would begin again
  tick(){ if (!this.m) return false; if (this.held != null){ this.m.seekBar(this.held / this.bars); return false; } const t = this.time, over = t >= this.length - .25 || (t < this.last - 5 && this.last > this.length - 12); this.last = t; return over; }
  stop(){ this.dead = true; if (this.m){ if (this.m.song.audio) this.m.song.audio.pause(); if (this.was == null) localStorage.removeItem(this.key); else localStorage.setItem(this.key, this.was); } this.frame.remove(); }
}
const bumper = b => new Film({ sound:b.sound, shots:[{ drawing:b.drawing, from:0, to:b.length }], length:b.length });

/* ---------- the black between a toon and the ending --------------------------------------- *
 * The toon goes to black over its last moments, by its own clock, and the stage stays empty for a beat. */
const curtain = $("curtain"), FADE = .8, SHUT = .15, BEAT = 600;
let shade = 0;
const draws = v => { if (v !== shade) curtain.style.opacity = shade = v; };
const darken = () => { const p = parts[now]; draws(now === 1 && p.length ? +Math.min(1, Math.max(0, (p.time - p.length + FADE + SHUT) / FADE)).toFixed(3) : 0); };

/* ---------- the programme ---------------------------------------------------------------- */
let toon = TOONS[0], parts = null, now = 0, state = "stopped", run = 0;   // stopped | loading | playing | paused
const before = i => parts.slice(0, i).reduce((n, p) => n + p.length, 0), whole = () => parts ? before(parts.length) : OPENING.length + toon.length + ENDING.length;

async function play(){
  if (state === "playing" || state === "loading") return pause();
  if (state === "paused"){ set("playing"); return parts[now].resume(); }
  const n = ++run; set("loading"); say("");
  // the press is what lets sound play, so the opening starts on it and the rest is got ready behind it
  const middle = toon.kind === "story" ? new Story(toon) : toon.kind === "globe" ? new Globe(toon.length) : new Film({ sound:"", shots:[], length:toon.length });
  parts = [bumper(OPENING), middle, bumper(ENDING)]; now = 0;
  text(ENDING.drawing).catch(() => {});
  middle.got = (toon.kind === "story" ? Promise.resolve(middle.load()) : text(toon.store).then(t => { const globe = middle instanceof Globe, f = filmOf(t, toon.scene, toon.store, !globe); Object.assign(middle, f); if (globe) middle.records = recordsOf(t); else text(f.shots[0].drawing).catch(() => {}); const warm = new Audio(); warm.preload = "auto"; warm.src = f.sound; }));
  middle.got.catch(() => {});
  set("playing"); await parts[0].start(0);
  if (n === run && !document.fullscreenElement) big.blur();
}
function pause(){ if (state !== "playing") return; set("paused"); parts[now].pause(); }
let moving = false, landing = 0;   // on the way from one part to another, and where in it to begin
async function go(i, at = 0, ended = false){
  const n = run; moving = true; landing = at;
  try {
    const cleared = now === 1 && i === 2 && ended;
    if (i !== now){ bare(); if (parts[now] instanceof Film) parts[now].stop(); else retire(); }
    now = i; draws(0);
    if (i >= parts.length) return stop();
    if (cleared){ set("loading"); await new Promise(r => setTimeout(r, BEAT)); if (n !== run) return; set("playing"); }
    if (parts[i].got){ set("loading"); await parts[i].got; if (n !== run) return; set("playing"); }
    await parts[i].start(at);
  } catch (e){ if (n === run){ console.warn(e); stop(); ui("oops"); say("This toon would not load. Try it again, or choose another."); } }
  finally { if (n === run) moving = false; }
}
// a story leaves with its page; if the bar is taken back to it, it is fetched again
function retire(){ parts[now].stop(); if (toon.kind === "story"){ const s = new Story(toon); s.length = parts[now].length; s.got = Promise.resolve(); parts[now] = s; } }
function stop(){ run++; moving = false; if (parts) parts.forEach(p => { if (p.frame || p === parts[now]) p.stop(); }); audio.pause(); parts = null; now = 0; draws(0); set("stopped"); poster(); }
async function seek(t){
  if (!parts || moving) return;
  let i = 0; while (i < parts.length - 1 && t >= before(i + 1)) i++;
  const at = Math.min(t - before(i), parts[i].length - .3), paused = state === "paused";
  if (i === now){ parts[i].seek(at); if (parts[i] instanceof Film) parts[i].show(!paused); }
  else { if (paused) set("playing"); await go(i, at); }
}

/* ---------- the room ------------------------------------------------------------------------ */
function set(s){
  state = s; document.body.dataset.state = s;
  const on = s === "playing" || s === "loading";
  playBtn.textContent = on ? "❚❚" : "▶"; playBtn.setAttribute("aria-label", on ? "Pause" : "Play"); big.setAttribute("aria-label", "Play " + toon.title); time();
}
const say = s => { $("said").textContent = s; };
let dragging = false;
function time(){
  const t = parts && now < parts.length ? before(now) + Math.min((moving ? landing : parts[now].time) || 0, parts[now].length) : 0, w = whole();
  bar.max = w.toFixed(1); if (!dragging) bar.value = t; bar.style.setProperty("--p", (100 * (dragging ? bar.value : t) / w).toFixed(2) + "%"); bar.disabled = !parts;
  bar.setAttribute("aria-valuetext", clock(t) + " of " + clock(w)); $("time").textContent = clock(dragging ? bar.value : t) + " / " + clock(w);
}
function tick(){ if (parts && !moving && (state === "playing" || state === "paused")){ const over = parts[now].tick(); if (over && state === "playing") go(now + 1, 0, true); else darken(); } if (parts) time(); }
const each = () => { tick(); requestAnimationFrame(each); };
// before anything plays: the title, as the opening leaves it
const poster = () => draw(OPENING.drawing, 8.85, false).catch(() => {});

function choose(slug, start){
  const t = TOONS.find(t => t.slug === slug) || TOONS[0];
  if (parts) stop();
  toon = t; $("title").textContent = t.title; $("note").textContent = t.note;
  for (const b of bill.querySelectorAll("button")) b.setAttribute("aria-current", String(b.dataset.slug === t.slug));
  screen.classList.toggle("is-story", t.kind === "story"); fit(); set("stopped"); say("");
  const u = new URL(location.href); u.searchParams.set("toon", t.slug); try { history.replaceState(null, "", u); } catch (e){ /* a framed page may not */ }
  if (start){ screen.scrollIntoView({ block:"nearest", behavior:"smooth" }); play(); }
}
/* A story is laid out for a wide page, and shrunk to the screen; on a narrow one it keeps its phone layout. */
function fit(){
  const r = screen.getBoundingClientRect(), k = r.width >= 560 ? Math.min(1, r.width / 1180) : 1;
  for (const f of screen.querySelectorAll("iframe")){ f.style.width = r.width / k + "px"; f.style.height = r.height / k + "px"; f.style.transform = `scale(${k})`; }
}
bill.replaceChildren();   // the plain list in the page is for a reader that runs no script
for (const t of TOONS){
  const b = document.createElement("button"), pic = document.createElement("span"), img = new Image(), h = document.createElement("strong"), p = document.createElement("small");
  b.type = "button"; b.dataset.slug = t.slug; pic.className = "still " + t.kind; img.alt = ""; if (t.glow) pic.style.setProperty("--glow", t.glow);
  h.textContent = t.title; p.textContent = clock(t.length) + (t.kind === "story" ? " · you choose" : ""); pic.append(img); b.append(pic, h, p); b.addEventListener("click", () => { ui("choose"); choose(t.slug, true); });
  const li = document.createElement("li"); li.append(b); bill.append(li);
  if (t.kind === "globe") text(t.store).then(s => { const c = document.createElement("canvas"); c.width = 640; c.height = 360; drawGlobe(c.getContext("2d"), 640, 360, recordsOf(s), t.at); img.src = c.toDataURL(); }).catch(() => {});
  else if (t.at == null) img.src = t.still; else text(t.still).then(s => { const u = URL.createObjectURL(frozen(s, t.at, false)); img.onload = () => URL.revokeObjectURL(u); img.src = u; }).catch(() => {});
}
const full = () => document.fullscreenElement ? document.exitFullscreen() : $("house").requestFullscreen && $("house").requestFullscreen().catch(() => {});
const press = () => { ui({ stopped:"play", paused:"resume" }[state] || "pause"); play(); };
playBtn.addEventListener("click", press); big.addEventListener("click", press); $("full").addEventListener("click", full); if (!document.fullscreenEnabled) $("full").hidden = true;
sheet.addEventListener("click", press);
/* The bar is taken hold of, clicks as it is drawn along, higher the further on it is, and is let drop. */
let notch = -1;
bar.addEventListener("pointerdown", () => { if (parts) ui("grab"); });
bar.addEventListener("input", () => { dragging = true; time(); const n = Math.round(60 * bar.value / bar.max); if (n !== notch){ if (notch >= 0) ui("scrub", { rate:.8 + n / 75 }); notch = n; } });
bar.addEventListener("change", () => { dragging = false; notch = -1; ui("drop"); seek(Number(bar.value)); });
const skip = by => { if (!parts) return; ui(by > 0 ? "forward" : "back"); seek(Math.max(0, Number(bar.value) + by)); };
audio.addEventListener("playing", () => { if (parts && parts[now] instanceof Film && state === "playing") parts[now].show(true); });
audio.addEventListener("waiting", () => { if (parts && parts[now] instanceof Film && state === "playing" && parts[now].shot && !(parts[now] instanceof Globe)) draw(parts[now].shot.drawing, audio.currentTime - parts[now].shot.from, false, parts[now].shot.to - parts[now].shot.from); });
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|BUTTON|A)$/.test(e.target.tagName) && (e.key === " " || e.target === bar)) return;
  if (e.key === " " || e.key === "k"){ e.preventDefault(); press(); } else if (e.key === "f") full(); else if (e.key === "ArrowRight") skip(10); else if (e.key === "ArrowLeft") skip(-10);
});
addEventListener("resize", fit); document.addEventListener("fullscreenchange", () => { ui(document.fullscreenElement ? "grow" : "shrink"); fit(); });
/* The page's own sounds can be turned off, and it is remembered. While a toon plays, the mouse makes none. */
const KEEP = "toons:clicks", clicks = $("clicks");
const clicking = on => { clicks.setAttribute("aria-pressed", String(on)); clicks.title = "Button sounds: " + (on ? "on" : "off"); };
let heard = true; try { heard = localStorage.getItem(KEEP) !== "off"; } catch (e){ /* then on */ }
clicking(heard); hush(!heard);
clicks.addEventListener("click", () => { heard = !heard; clicking(heard); hush(false); ui(heard ? "on" : "off"); hush(!heard); try { localStorage.setItem(KEEP, heard ? "on" : "off"); } catch (e){ /* not kept */ } });
links(); hovers("button,a,#bar", () => state !== "playing" && state !== "loading");
choose(new URLSearchParams(location.search).get("toon")); poster(); each(); setInterval(tick, 500);
// for the checks, and for anyone curious
window.toons = { get state(){ return { state, now, toon:toon.slug, time:parts && parts[now] ? parts[now].time : null, lengths:parts && parts.map(p => p.length), shot:parts && parts[now] && parts[now].shot && parts[now].shot.drawing }; }, play, choose, seek, audio, said, get part(){ return parts && parts[now]; } };
