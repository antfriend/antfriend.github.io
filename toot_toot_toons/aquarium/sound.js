// Plays what score.mjs says. All the sounds are in one file, voiced by the Verbalizer (tools/aquarium-sounds.mjs).
// Under water they are duller and they ring; the pump, the clock and the feeder are heard through the air.
import { TIMES } from "./sound-times.js";
const VOLUME = 1.7, LAG = .05;             // LAG: a little late, so that everything can be exactly in time

export function makeSound(){
  let ctx = null, file = null, buses = null, on = true, off = null; const last = {}, live = new Set();
  const load = (async () => { const r = await fetch(new URL("../sounds/aquarium.MP3", import.meta.url)); if (!r.ok) throw Error("no sounds"); file = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await r.arrayBuffer()); })().catch(() => {});
  // the ways to the ear, for a context that may also be an offline one (the checks use that)
  function graph(c){
    const out = c.createGain(), press = c.createDynamicsCompressor(), G = (v, to) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; }, F = (hz, to, q = .5) => { const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = hz; f.Q.value = q; f.connect(to); return f; };
    out.gain.value = VOLUME; press.threshold.value = -16; press.ratio.value = 3.5; press.attack.value = .004; press.release.value = .18; press.connect(out); out.connect(c.destination);
    const n = Math.round(c.sampleRate * 2.1), tail = c.createBuffer(2, n, c.sampleRate); let seed = 7; for (let ch = 0; ch < 2; ch++){ const d = tail.getChannelData(ch); let q = 0; for (let i = 0; i < n; i++){ seed = seed * 16807 % 2147483647; const u = i / n, k = .5 - .42 * u; q += ((seed / 1073741824 - 1) - q) * k; d[i] = q * (1 - u) ** 2.6 * Math.min(1, i / 400); } }
    const ring = c.createConvolver(); ring.buffer = tail; ring.connect(press); const water = G(1, press), wet = F(3400, water); wet.connect(G(.34, ring)); const far = F(1500, G(.9, press)); far.connect(G(1.1, ring)); const air = G(1, press); air.connect(G(.08, ring));
    return { water:wet, far, air, out };
  }
  function put(c, b, q, when){             // one note, at a time of the context's own clock
    const T = TIMES[q.s]; if (!T || !file) return null; const [at, all, home, split = 0] = T, from = at + (q.half === 1 ? split : 0), length = q.half === 1 ? all - split : q.half === 0 ? split : all, rate = q.n !== undefined && home !== undefined ? 2 ** ((q.n - home) / 12) : 1, src = c.createBufferSource(), g = c.createGain(), pan = c.createStereoPanner(), t = Math.max(c.currentTime, when), secs = Math.min(length / rate, q.cut ?? 99);
    src.buffer = file; src.playbackRate.value = rate; pan.pan.value = Math.max(-1, Math.min(1, q.x || 0)); g.gain.setValueAtTime(q.slow ? 0 : q.v, t); if (q.slow) g.gain.linearRampToValueAtTime(q.v, t + q.slow);
    const end = q.slow ? Math.min(.7, secs * .4) : q.cut !== undefined && secs < length / rate || q.half === 0 ? .05 : 0; if (end){ g.gain.setValueAtTime(q.v, t + secs - end); g.gain.linearRampToValueAtTime(0, t + secs); }
    src.connect(g).connect(pan).connect(q.air ? b.air : q.far ? b.far : b.water); src.start(t, from, length + .03); src.stop(t + secs + .06); return src;
  }
  const me = {
    ready:load, graph, put, get on(){ return on; }, get heard(){ return me.log; }, log:[],
    set(v){ on = v; if (!v) me.hush(); if (buses) buses.out.gain.setTargetAtTime(v ? VOLUME : 0, ctx.currentTime, .03); },
    async wake(){ try { if (!ctx){ ctx = new AudioContext({ latencyHint:"interactive" }); buses = graph(ctx); buses.out.gain.value = on ? VOLUME : 0; } if (ctx.state !== "running") await ctx.resume(); } catch (e){ /* no sound here */ } },
    sleep(){ me.hush(); if (ctx && ctx.state === "running") ctx.suspend().catch(() => {}); },
    hush(){ for (const s of live) try { s.stop(); } catch (e){ /* it is over */ } live.clear(); },
    /* Play notes from a moment of the page's own clock, in seconds: the one that performance.now() keeps */
    play(notes, when){
      if (!on || !ctx || ctx.state !== "running" || !file) return; const now = performance.now() / 1000, is = ctx.currentTime - now; off = off === null || Math.abs(is - off) > .06 ? is : off + (is - off) * .03;
      for (const q of notes){ const t = when + off + LAG + (q.t || 0); if (q.s in last && Math.abs(t - last[q.s]) < .07 && !/^(sing|bloop|hum)/.test(q.s)) continue; last[q.s] = t; const s = put(ctx, buses, q, t); if (s){ live.add(s); s.onended = () => live.delete(s); } me.log.push(q.s); if (me.log.length > 400) me.log.shift(); }
    },
  };
  return me;
}
