// The sounds of the pages: ui("choose") says one. They are made by tools/ui-sounds.mjs, and all in one file.
// A page works the same without them: if the file or the sound will not come, nothing is heard and nothing waits.
import { TIMES } from "./ui-times.js";

const VOLUME = .5, LEAVE = 190;            // how loud, and how long a link waits so that its sound is heard, in ms
let sound = null, ctx = null, out = null, quiet = false, playing = null, pressed = 0;
async function load(){                      // decoding needs no press; only being heard does
  const r = await fetch(new URL("sounds/ui.MP3", import.meta.url)); if (!r.ok) return;
  sound = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await r.arrayBuffer());
}
load().catch(() => { /* no sound here */ });

export const hush = on => { quiet = on; };
export function ui(name, { rate = 1, level = 1 } = {}){
  if (quiet || !sound || !Object.hasOwn(TIMES, name)) return false;
  try {
    if (!ctx){ ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = VOLUME; out.connect(ctx.destination); }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    const s = ctx.createBufferSource(), g = ctx.createGain(), [at, length] = TIMES[name];
    s.buffer = sound; s.playbackRate.value = rate; g.gain.value = level; s.connect(g).connect(out);
    if (playing && name !== "hover") try { playing.stop(ctx.currentTime + .02); } catch (e){ /* it is over */ }      // one voice says them all
    if (name !== "hover") playing = s; s.start(0, at, length + .05);
    if (name !== "hover") pressed = performance.now();
    said.push(name); if (said.length > 50) said.shift();
    return true;
  } catch (e){ return false; }
}
export const said = [];                     // for the checks

/* A link to another page says its sound before it goes. One that opens a tab of its own, or is pressed with
   a key held down, is left alone. */
let going = false;
export function links(){
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented) return;
    if (going || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === "_blank") return;
    if (!ui("link")) return;
    e.preventDefault(); setTimeout(() => { going = true; a.click(); going = false; }, LEAVE);
  });
}
/* The mouse coming to something, or the Tab key. Not a finger, which presses at once; never before the first press,
   and never over the sound of one. */
export function hovers(what, when = () => true){
  let on = null, last = 0;
  const come = t => { const now = performance.now(); if (t === on) return; on = t; if (!t || t.disabled || !ctx || !when() || now - last < 70 || now - pressed < 400) return; last = now; ui("hover"); };
  document.addEventListener("pointerover", e => { if (e.pointerType === "mouse") come(e.target.closest(what)); });
  document.addEventListener("focusin", e => { const t = e.target.closest(what); if (t && t.matches(":focus-visible") && !e.target.matches(":active")) come(t); });
}
