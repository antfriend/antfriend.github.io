// From the tank into the toon. First comes the flight (flight.js), which is drawn here and goes by the beat of the tank. Its last picture is the Moon with the hole in it. The very same picture is in the toon
// "The Star in the Leviathan's Eye", 111.51 seconds after it has begun, where a telescope is about to come out of that hole. So the one melts into the other, and from there on it is the toon: to its end, and then to
// the ending that all of them have. Nobody has to do anything. One can stop it, go on to the next part, or be back in the tank at any time.
//
// The song of the toon is got ready behind the flight, where nobody hears it. There is a storm in it until that very moment, and then a new round of it begins, softly, on the first beat after the 60 of the flight.
// So nobody must hear it a moment too early.
import { BEAT, clamp } from "./sim.mjs"; import { BEATS, LINES, draw, notes } from "./flight.js"; import { make } from "./sky.js"; import { ENDING, TOONS, filmOf } from "../toons.js";
export const CUT = 111.51, BAR = 111.5127, OVER = BEATS * BEAT - (BAR - CUT);
const EARLY = 2.6, AHEAD = .3, MELTS = .8, FADE = .8, SHUT = .15, EMPTY = 600, APART = 78, { max, min, abs } = Math, TOON = TOONS.find(t => t.slug === "star-opera");
const PAUSE = "M3 2h4v12H3zM9 2h4v12H9z", GO = "M4 2l10 6-10 6z", sign = d => make("svg", { viewBox:"0 0 16 16", width:16, height:16, "aria-hidden":"true" }, make("path", { d, fill:"currentColor" }));

/* ---- the drawings of a toon, as the player of the toons shows them (player.js): each is an image, begun at any moment of it, and what goes on all through a shot is done only once ---- */
const texts = new Map(), text = url => { if (!texts.has(url)) texts.set(url, fetch(url).then(r => { if (!r.ok) throw Error(url + " " + r.status); return r.text(); }).catch(e => { texts.delete(url); throw e; })); return texts.get(url); };
const once = (svg, length) => svg.replace(/(animation:\w+ ([\d.]+)s [^;{}]*?)infinite/g, (all, head, d) => abs(d - length) < .02 ? head + "1 both" : all);
async function picture(svg, s, playing, length){
  const url = URL.createObjectURL(new Blob([once(svg, length).replace(/<\/svg>\s*$/, `<style>:root{--at:-${max(0, s).toFixed(3)}s;--play:${playing ? "running" : "paused"}}</style></svg>`)], { type:"image/svg+xml" })), img = new Image();
  img.alt = (/aria-label="([^"]*)"/.exec(svg) || [, ""])[1].replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); img.src = url; try { await img.decode(); } catch (e){ /* it is shown when it can be */ } URL.revokeObjectURL(url); return img;
}
// a server that cannot send a file from the middle is asked for all of it
const files = new Map(), far = url => new URL(url, location.href).href;

/* `who` is the one who has left: its colours, its mark and its body. `stars` are those who have gone up, each with its place. `audio` is an element that has been touched, for a phone plays nothing else. And
   `sound` is that of the tank, which `quiet` turns on and off. What comes back is "seen", "skipped", or "no" if the toon would not come */
export function voyage({ who, name, stars = [], audio, sound, quiet, calm = false }){ return new Promise(done => {
  const now = () => performance.now() / 1000, score = notes(who), page = document.querySelectorAll("main, #about"), toFront = window === parent || document.hasFocus();
  let part = "flight", film = null, held = false, at = 0, from = now(), next = 0, line = null, cued = false, ready = 0, tries = 0, silent = false, shot = null, turn = null, drawn = 0, waiting = null, slow = 0, sharp = 1, was = now(), soon = false, melting = false;

  /* ---- what one sees of it ---- */
  const canvas = make("canvas", { role:"img", "aria-label":`${name} comes to a giant robot, goes in, and the two of them fly to the Moon` }), c = canvas.getContext("2d"), sheet = make("div", { class:"sheet", hidden:"" }), dark = make("div", { class:"dark" }), big = make("div", { class:"held", hidden:"" }, sign(GO)), stage = make("div", { class:"stage", on:{ click:() => pause() } }, canvas, sheet, dark, big);
  const plate = make("p", { class:"line", "aria-live":"polite" }), on = make("button", { class:"small", "aria-label":"Sound", title:"Sound", "aria-pressed":String(sound.on), on:{ click:() => { quiet(!sound.on); on.setAttribute("aria-pressed", String(sound.on)); audio.muted = part === "flight" || soon || !sound.on; if (sound.on) sound.wake(); } } }, "♪"), stopper = make("button", { class:"small", on:{ click:() => pause() } }), onward = make("button", { on:{ click:() => skip() } }, "Skip to the Moon");
  const box = make("div", { id:"voyage", role:"dialog", "aria-modal":"true", "aria-label":"The way to the Moon" }, stage, make("div", { class:"deck" }, onward, plate, make("div", { class:"two" }, on, stopper)));
  const size = () => {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; const k = min(2, devicePixelRatio || 1, Math.sqrt(2.6e6 / (w * h))) * sharp, W = Math.round(w * k), H = Math.round(h * k); if (canvas.width !== W || canvas.height !== H){ canvas.width = W; canvas.height = H; } if (part === "flight") look();
    const a = min(w, h * 16 / 9); sheet.style.width = a + "px"; sheet.style.height = a * 9 / 16 + "px";
  }, look = () => draw(c, canvas.width, canvas.height, time() / BEAT, { who, stars, calm });
  const shown = () => { stopper.replaceChildren(sign(held ? GO : PAUSE)); stopper.title = stopper.ariaLabel = held ? "Go on" : "Pause"; big.hidden = !held; };

  /* ---- its clock. The flight has one of its own, and the toon goes by its song: if that is late, all of it is. Only without a song it goes by the clock again ---- */
  const clock = () => held ? at : at + now() - from, time = () => part === "flight" || silent ? clock() : audio.currentTime;
  async function start(url, t, still = false){
    silent = false; audio.muted = still || !sound.on; url = far(url); const put = async () => { const src = files.get(url) || url; if (audio.src !== src) audio.src = src; audio.currentTime = t; await audio.play(); };
    try { await put(); if (abs(audio.currentTime - t) > 1.5 && !files.has(url)){ files.set(url, URL.createObjectURL(await (await fetch(url)).blob())); await put(); } }
    catch (e){ if (e.name === "AbortError" || part === "over") return; silent = true; if (part !== "flight"){ at = t; from = now(); } }
  }
  function pause(){
    if (part === "over") return; if (!held){ at = time(); held = true; audio.pause(); sound.hush(); cued = false; if (part === "toon") show(false); shown(); return; }
    held = false; from = now(); was = from; next = score.findIndex(q => q.t >= at); if (next < 0) next = score.length; sound.wake(); shown(); if (waiting){ waiting(); waiting = null; } if (part === "toon"){ if (!silent) audio.play().catch(() => { silent = true; from = now(); }); show(true); }
  }

  /* ---- the flight ---- */
  function fly(){
    const t = time(), b = t / BEAT; if (t >= OVER) return void enter(); look();
    const l = LINES.findLast(([k]) => b >= k); if (l && l !== line){ line = l; plate.textContent = l[1](name); plate.classList.remove("new"); void plate.offsetWidth; plate.classList.add("new"); }
    const list = []; while (next < score.length && score[next].t < t + AHEAD) list.push({ ...score[next], t:score[next++].t - t }); if (list.length) sound.play(list, now());
    // the song: it begins where it has to be just now, and then it is put right, for nobody knows how long it takes to begin
    if (!film) return; if (!cued && t > OVER - EARLY){ cued = true; ready = tries = 0; start(film.sound, CUT - OVER + t, true).then(() => { ready = now(); }); }
    else if (cued && ready && !silent && tries < 3 && now() - ready > .4){ const late = CUT - OVER + t - audio.currentTime; if (abs(late) > .04){ tries++; ready = now(); audio.currentTime += late + .02; } }
  }
  const got = text("../" + TOON.store).then(t => { const f = filmOf(t, TOON.scene, "../" + TOON.store); f.shots = f.shots.filter(q => q.to > CUT); return Promise.all(f.shots.slice(0, 2).map(q => text(q.drawing))).then(() => { film = f; for (const q of f.shots) text(q.drawing).catch(() => {}); text("../" + ENDING.drawing).catch(() => {}); }); }); got.catch(() => {});

  /* ---- the toon ---- */
  async function enter(){
    if (part !== "flight") return; const t = time(), inTime = cued && ready && !silent && !audio.paused && abs(audio.currentTime - CUT - t + OVER) < .3; part = "dark"; plate.textContent = ""; box.classList.add("toon"); onward.textContent = "Back to the tank";
    // the last picture stays until the toon lies on top of it. But if somebody has skipped the rest it is another one, and that goes dark first
    if (t < OVER - .1){ sound.hush(); canvas.classList.add("gone"); }
    try { await got; } catch (e){ console.warn(e); return over("no"); } if (part !== "dark") return; if (held) await new Promise(r => { waiting = r; }); if (part !== "dark") return;
    soon = true; if (!inTime) await start(film.sound, CUT, true); if (part !== "dark") return; part = "toon"; sheet.hidden = false; show(!held); aloud();
  }
  const aloud = () => { if (soon && (silent || audio.currentTime >= CUT - .004)){ soon = false; audio.muted = !sound.on; } };
  async function show(playing){
    const t = time(), i = max(0, film.shots.findIndex(q => t < q.to)), s = film.shots[i] || film.shots.at(-1), old = film.shots[i - 1], n = ++drawn, t0 = now(), turning = s.turn && t - s.from < s.turn && !calm && old; shot = s;
    try {
      const [svg, last] = await Promise.all([text(s.drawing), turning ? text(old.drawing) : null]); if (n !== drawn || part !== "toon") return; const a = t - s.from + (playing ? now() - t0 : 0), [img, gone] = await Promise.all([picture(svg, a, playing, s.to - s.from), turning ? picture(last, old.to - old.from - .03, false, old.to - old.from) : null]); if (n !== drawn || part !== "toon") return;
      turn = turning ? { ...s, img, gone } : null; sheet.classList.toggle("turning", !!turn); if (gone){ gone.alt = ""; spin(a); } sheet.replaceChildren(...(gone ? [gone, img] : [img])); if (!melting){ melting = true; sheet.classList.add("melts"); setTimeout(() => { canvas.hidden = true; sheet.classList.remove("melts"); }, 1000 * MELTS + 60); }
    } catch (e){ console.warn(e); }          // then the one before it stays
  }
  // the drawings are records on a globe, and it turns from one to the next
  function spin(t){
    if (!turn) return; if (t >= turn.turn){ turn.gone.remove(); turn.img.style.transform = ""; turn = null; sheet.classList.remove("turning"); return; } const w = sheet.clientWidth || 1, left = (.004 ** (max(0, t) / turn.turn) - .004) / .996, [x, y] = turn.way;
    const on = d => `perspective(${2.2 * w}px) translateZ(${-.62 * w}px) rotateX(${(y * d).toFixed(2)}deg) rotateY(${(x * d).toFixed(2)}deg) translateZ(${.62 * w}px)`; turn.img.style.transform = on(APART * left); turn.gone.style.transform = on(APART * (left - 1));
  }
  function roll(){
    const t = time(), s = film.shots.find(q => t < q.to); if (s && s !== shot) show(true); else if (s) spin(t - s.from); if (!film.last) dark.style.opacity = clamp((t - film.length + FADE + SHUT) / FADE, 0, 1).toFixed(3); if (t >= film.length - .02 || !silent && audio.ended) film.last ? over("seen") : outro();
  }
  // it is black for a moment, and then comes what comes after every toon
  async function outro(){
    part = "dark"; drawn++; turn = null; sheet.replaceChildren(); sheet.classList.remove("turning"); dark.style.opacity = 0; await new Promise(r => setTimeout(r, EMPTY)); if (held) await new Promise(r => { waiting = r; }); if (part !== "dark") return;
    film = { last:true, length:ENDING.length, shots:[{ drawing:"../" + ENDING.drawing, from:0, to:ENDING.length }] }; await start("../" + ENDING.sound, 0); if (part !== "dark") return; part = "toon"; show(!held);
  }

  /* ---- what can be pressed, and how it ends ---- */
  const skip = () => { if (part === "flight"){ if (held) pause(); enter(); } else over("skipped"); };
  const key = e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "Escape") skip(); else if ((e.key === " " || e.key === "k") && e.target.tagName !== "BUTTON") pause(); else return; e.preventDefault(); e.stopPropagation(); };
  const away = () => { if (document.hidden && !held) pause(); }, late = () => { if (part === "toon" && !held && !silent && shot) show(false); }, again = () => { if (part === "toon" && !held && shot) show(true); }, seen = new ResizeObserver(size);
  function over(how){ if (part === "over") return; part = "over"; drawn++; audio.pause(); sound.hush(); seen.disconnect(); removeEventListener("keydown", key, true); document.removeEventListener("visibilitychange", away); audio.removeEventListener("waiting", late); audio.removeEventListener("playing", again); for (const q of page) q.inert = false; document.body.classList.remove("film"); box.remove(); done(how); }
  function frame(){ if (part === "over") return; requestAnimationFrame(frame); const t = now(), dt = min(.2, t - was); was = t; if (held) return; if (part === "flight"){ fly(); slow += (dt - slow) * .03; if (slow > .04 && sharp > .5){ sharp *= .8; slow = .016; size(); } } else if (part === "toon"){ aloud(); roll(); } }
  addEventListener("keydown", key, true); document.addEventListener("visibilitychange", away); audio.addEventListener("waiting", late); audio.addEventListener("playing", again); audio.pause(); for (const q of page) q.inert = true; document.body.classList.add("film"); document.body.append(box); shown(); seen.observe(stage); size(); sound.wake(); if (toFront) stopper.focus({ preventScroll:true }); frame();
  // for the checks: where it is, and a way to get to another place in it
  box.voyage = { get part(){ return part === "toon" && film.last ? "ending" : part; }, get time(){ return time(); }, get held(){ return held; }, get silent(){ return silent; }, get shot(){ return shot && shot.drawing; }, get tries(){ return tries; }, audio, seek(t){ if (part === "flight" || silent){ at = t; from = now(); if (part === "flight"){ next = max(0, score.findIndex(q => q.t >= t)); if (held) look(); } } else audio.currentTime = t; } };
}); }
