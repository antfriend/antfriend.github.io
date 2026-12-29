// Many short sounds in one file: used by tools/ui-sounds.mjs and tools/aquarium-sounds.mjs.
//
// A sound is { loud, cues:[[when, note, level, line], …] }, its cues laid over each other. Each is trimmed, all are
// brought to one loudness, then to their own `loud`, and they are written one after another into an MP3, with a
// module that says where each one is.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { RATE, voices, lay, writeWav } from "../../personal_grimoire/tools/voice.mjs";

export const one = (note, line, loud = 1) => ({ loud, cues:[[0, note, 1, line]] }), some = (loud, ...cues) => ({ loud, cues });
export const chord = (loud, line, ...notes) => some(loud, ...notes.map((n, i) => [0, n, i ? .6 : 1, line]));

/* sounds by name; `alike` are other names for one of them; `mp3` and `js` are where to write, from the folder above;
   `longest` in seconds; `more(name)` adds to what the module says of a sound; `keep` is a folder for each one as a WAV */
export async function sprite(wasm, { sounds, alike = {}, gap = .12, mp3, js, by, longest = 4, more = () => [], keep }){
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "toons-sounds-")), root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), names = Object.keys(sounds), all = [], times = {}; if (keep) fs.mkdirSync(keep, { recursive:true });
  const voice = await voices(wasm, dir, names.flatMap(n => sounds[n].cues.map(([t, note, level, line]) => [t, note, level, 0, line])));
  let at = gap;
  for (const name of names){
    const L = new Float64Array(RATE * longest), R = new Float64Array(RATE * longest); lay(sounds[name].cues.map(([t, note, level, line]) => [t, note, level, 0, line]), voice, L, R);
    let peak = 0; for (const v of L) peak = Math.max(peak, Math.abs(v));
    let a = 0, b = L.length; while (Math.abs(L[a]) < peak * .02) a++; while (Math.abs(L[b - 1]) < peak * .01) b--;
    const w = L.slice(a, b), n = Math.round(RATE * .05); let loudest = 0;                      // the loudest twentieth of a second
    for (let i = 0; i < Math.max(1, w.length - n); i += n >> 2){ let e = 0; for (let k = i; k < Math.min(i + n, w.length); k++) e += w[k] * w[k]; loudest = Math.max(loudest, Math.sqrt(e / n)); }
    const k = Math.min(.2 / loudest, 1.3 / peak) * sounds[name].loud, fade = RATE * .012, out = w.map((v, i) => Math.tanh(v * k) * Math.min(1, (w.length - i) / fade, (i + 1) / 40));
    if (keep) writeWav(path.join(keep, name + ".wav"), out, out);
    times[name] = [+at.toFixed(3), +(w.length / RATE).toFixed(3), ...more(name)]; all.push([at, out]); at += w.length / RATE + gap;
  }
  const mix = new Float64Array(Math.ceil(at * RATE)); for (const [t, w] of all) mix.set(w, Math.round(t * RATE));
  const wav = path.join(dir, "all.wav"); writeWav(wav, mix, mix);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wav, "-ac", "1", "-c:a", "libmp3lame", "-b:a", "96k", path.join(root, mp3)]);
  for (const [n, as] of Object.entries(alike)) times[n] = times[as];
  fs.writeFileSync(path.join(root, js), `// Written by ${by}: where each sound is in ${mp3}, and how long it is, in seconds.\nexport const LENGTH = ${at.toFixed(3)};\nexport const TIMES = {\n${Object.entries(times).map(([n, t]) => `  ${n}:[${t.join(", ")}],`).join("\n")}\n};\n`);
  fs.rmSync(dir, { recursive:true });
  console.log(`${names.length} sounds, ${at.toFixed(1)} s, ${Math.round(fs.statSync(path.join(root, mp3)).size / 1024)} KB`);
}
