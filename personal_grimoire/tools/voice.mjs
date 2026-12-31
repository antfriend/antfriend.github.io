// The Verbalizer's voice as a sound maker: lines of speech sounds, each rendered by the instrument's own
// engine and laid into a mix. Used by tools/weave_song.mjs and by Toot Toot Toons' opening and ending
// (toot_toot_toons/tools/sounds.mjs).
//
// `wasm` is host/verbalize.c, host/hostlib.c and engine/*.c of the Verbalizer
// (https://github.com/antfriend/MVAVE-FM1-Verbalizer) compiled for WASI.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { spawn } from "node:child_process";

export const RATE = 44100;
// the sounds' numbers, as engine/phonemes.ttdb.md has them
const S = { M:0, N:1, NG:2, W:3, Y:4, H:5, F:6, S:7, SH:8, V:9, Z:10, B:11, D:12, G:13, _:14, T:15, EE:16, IH:17, EH:18, AE:19, AH:20, OH:21, OO:22, R:23, L:24, UH:25, AO:26, RR:27, UU:28, PP:29, KK:30, TH:31, DH:32, ZH:33 };

/* A line of steps, "SOUND ms [semitones]", the pitch carrying on until it is given again. A step lasts at
   most 178 ms, so a longer one is held in pieces, its pitch gliding across them. */
export function steps(line){
  const out = []; let pitch = 0;
  for (const part of line.split(/\s*;\s*/).filter(Boolean)){
    const [name, ms, to] = part.split(/\s+/), n = Math.max(1, Math.ceil(Number(ms) / 170)), from = pitch;
    if (!(name in S)) throw Error("no sound " + name);
    if (to !== undefined) pitch = Number(to);
    for (let i = 1; i <= n; i++) out.push([S[name], Math.round(Number(ms) / n / 1.4), Math.max(0, Math.min(127, Math.round((from + (pitch - from) * i / n) * 4) + 64))]);
  }
  return out.concat([[S._, 20, out[out.length - 1][2]]]);
}
// a key struck, and a pawl over a ratchet
export const T = `_ 10 ; T 16 ; S 14 ; _ 10`, TICK = `_ 8 ; KK 10 ; _ 8`;
export const range = (a, b, n) => Array.from({ length:n }, (_, i) => a + (b - a) * i / Math.max(1, n - 1));
// a ratchet: clicks closing up, or opening out, from `a` to `b`
export function ratchet(a, b, first, last){ const out = []; for (let t = a; t < b; t += first + (last - first) * (t - a) / (b - a)) out.push(t); return out; }

const child = `import { WASI } from "node:wasi"; import { readFileSync } from "node:fs"; const [m, d, ...a] = process.argv.slice(1);
const mod = new WebAssembly.Module(readFileSync(m)); let bad = 0; for (const n of a){ const w = new WASI({ version:"preview1", args:["x", "w/" + n + ".txt", "w/" + n + ".wav", "44100"], preopens:{ w:d }, returnOnExit:true });
bad = w.start(new WebAssembly.Instance(mod, w.getImportObject())) || bad; } process.exitCode = bad;`;
// render the named scores (name.txt in `dir`, to name.wav), a few at a time
export async function verbalize(wasm, dir, names, jobs = Math.max(1, os.cpus().length - 2)){
  const some = Array.from({ length:Math.min(jobs, names.length) }, (_, i) => names.filter((_, k) => k % jobs === i));
  await Promise.all(some.map(list => new Promise((yes, no) => {
    const p = spawn(process.execPath, ["--no-warnings", "--input-type=module", "-e", child, path.resolve(wasm), dir, ...list]); let said = "";
    p.stdout.on("data", d => said += d); p.stderr.on("data", d => said += d); p.on("close", c => c ? no(Error("verbalize: " + said)) : yes());
  })));
}
/* Cues are [when, note, level, pan -1..1, line]. Each different line is rendered once: this gives a
   function from a cue to its samples. Echo is off and the voice in the middle: the mix places it. */
export async function voices(wasm, dir, cues){
  const names = new Map(), key = ([, note, , , line]) => note + "|" + line;
  for (const c of cues){
    if (names.has(key(c))) continue;
    const st = steps(c[4]), name = "c" + names.size, ms = st.reduce((n, s) => n + s[1] * 1.4, 0);
    names.set(key(c), name);
    fs.writeFileSync(path.join(dir, name + ".txt"), `stereo off\nsay ${c[1]} ${st.map(s => s.map(b => b.toString(16).padStart(2, "0")).join("")).join("")}\nwait ${Math.ceil(ms) + 80}\n`);
  }
  await verbalize(wasm, dir, [...names.values()]);
  const heard = new Map();
  return c => {
    const k = key(c); if (heard.has(k)) return heard.get(k);
    const [l, r] = readWav(path.join(dir, names.get(k) + ".wav")), out = l.map((v, i) => (v + r[i]) / 2); let peak = 0; for (const v of out) peak = Math.max(peak, Math.abs(v));
    if (peak < .001) throw Error("silent: " + c[4]);
    heard.set(k, { w:out, peak }); return heard.get(k);
  };
}
// lay the cues into [left, right]
export function lay(cues, voice, L, Rr){
  for (const c of cues){
    const [t, , level, pan] = c, { w, peak } = voice(c), k = level * .5 / peak, l = k * Math.cos((pan + 1) * Math.PI / 4) * 1.2, r = k * Math.sin((pan + 1) * Math.PI / 4) * 1.2, o = Math.round(t * RATE);
    for (let i = 0; i < w.length && o + i < L.length; i++) if (o + i >= 0){ L[o + i] += w[i] * l; Rr[o + i] += w[i] * r; }
  }
}
// an echo for a choir: combs (their `sizes` in ms), then all-passes, a hall's worth
export function hall(x, sizes){
  const N = x.length, out = new Float32Array(N);
  for (const s of sizes){ const d = Math.round(s * RATE / 1000), b = new Float32Array(d); let lp = 0; for (let i = 0, k = 0; i < N; i++){ const y = b[k]; lp = y * .72 + lp * .28; b[k] = x[i] + lp * .8; out[i] += y / sizes.length; if (++k === d) k = 0; } }
  for (const s of [5, 1.7]){ const d = Math.round(s * RATE / 1000), b = new Float32Array(d); for (let i = 0, k = 0; i < N; i++){ const y = b[k], v = out[i] + y * .7; b[k] = v; out[i] = y - v * .7; if (++k === d) k = 0; } }
  return out;
}
export function readWav(file){
  const b = fs.readFileSync(file), at = b.indexOf("data") + 8, n = (b.length - at) >> 2, L = new Float64Array(n), R = new Float64Array(n);
  for (let i = 0; i < n; i++){ L[i] = b.readInt16LE(at + i * 4) / 32768; R[i] = b.readInt16LE(at + i * 4 + 2) / 32768; }
  return [L, R];
}
export function writeWav(file, L, R){
  const n = L.length, b = Buffer.alloc(44 + n * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++){ b.writeInt16LE(Math.round(L[i] * 32767), 44 + i * 4); b.writeInt16LE(Math.round(R[i] * 32767), 46 + i * 4); }
  fs.writeFileSync(file, b);
}
