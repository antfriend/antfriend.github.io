// The sounds of the Toot Toot Toons opening and ending: every one is said by the Verbalizer's own voice.
//
//   node tools/sounds.mjs <verbalize.wasm>     write sounds/intro.MP3 and sounds/outro.MP3 (needs ffmpeg)
//
// verbalize.wasm is host/verbalize.c, host/hostlib.c and engine/*.c of the Verbalizer
// (https://github.com/antfriend/MVAVE-FM1-Verbalizer) compiled for WASI. Each cue below is one voice's
// speech: steps of [sound, milliseconds to glide there, semitones from the note]. Cues are rendered one
// by one and laid over each other at the times tools/bumpers.mjs draws to (tools/timing.mjs).
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { spawnSync, execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { INTRO, OUTRO } from "./timing.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(HERE, "..", "sounds"), RATE = 44100;
// the sounds' numbers, as engine/phonemes.ttdb.md has them
const S = { M:0, N:1, NG:2, W:3, Y:4, H:5, F:6, S:7, SH:8, V:9, Z:10, B:11, D:12, G:13, _:14, T:15, EE:16, IH:17, EH:18, AE:19, AH:20, OH:21, OO:22, R:23, L:24, UH:25, AO:26, RR:27, UU:28, PP:29, KK:30, TH:31, DH:32, ZH:33 };

/* A line of steps, "SOUND ms [semitones]", the pitch carrying on until it is given again. A step lasts at
   most 178 ms, so a longer one is held in pieces, its pitch gliding across them. */
function steps(line){
  const out = []; let pitch = 0;
  for (const part of line.split(/\s*;\s*/).filter(Boolean)){
    const [name, ms, to] = part.split(/\s+/), n = Math.max(1, Math.ceil(Number(ms) / 170)), from = pitch;
    if (!(name in S)) throw Error("no sound " + name);
    if (to !== undefined) pitch = Number(to);
    for (let i = 1; i <= n; i++) out.push([S[name], Math.round(Number(ms) / n / 1.4), Math.max(0, Math.min(127, Math.round((from + (pitch - from) * i / n) * 4) + 64))]);
  }
  return out.concat([[S._, 20, out[out.length - 1][2]]]);
}
const TOOT = (hold, p, fall = p) => `_ 20 ${p} ; T 26 ; H 16 ; OO 34 ; OO ${hold} ${fall} ; _ 26 ; T 24`;
const TOONS = (hold, p, end = p) => `_ 20 ${p} ; T 26 ; H 16 ; OO 40 ; OO ${hold} ${end} ; N 110 ; Z 120 ; S 50`;
const T = `_ 10 ; T 16 ; S 14 ; _ 10`;                       // a key struck
const TICK = `_ 8 ; KK 10 ; _ 8`;                            // a pawl over a ratchet
const range = (a, b, n) => Array.from({ length:n }, (_, i) => a + (b - a) * i / Math.max(1, n - 1));

// the crank's ratchet: clicks closing up from `a` to `b`
function ratchet(a, b, first, last){ const out = []; for (let t = a; t < b; t += first + (last - first) * (t - a) / (b - a)) out.push(t); return out; }

// the groove between the notes
const hiss = (a, b) => [[a, 48, .07, .2, `SH 60 ; ` + `S 500 ; SH 700 ; `.repeat(Math.round((b - a - .3) / 1.2))]];

const I = INTRO, O = OUTRO;
/* [when, note, level, pan -1..1, line] */
const intro = [
  ...ratchet(.25, 1.35, .2, .12).map(t => [t, 40, .3, -.3, TICK]),
  [.25, 28, .34, -.2, `R 120 -6 ; R 500 2 ; UH 400 4 ; R 160 3`],                        // the motor coming up to speed
  [I.drop, 34, .9, .3, `B 14 -4 ; PP 26 ; UH 40 -12`],                                   // the needle lands
  [I.drop + .1, 48, .1, .2, `SH 60 ; S 500 ; SH 700 ; S 800 ; SH 600`],                  // and finds the groove
  ...I.t.map((t, i) => [t, 48 + i * 2, 1, [-.35, .35, 0][i], T]),
  ...I.t.map((t, i) => [t + .012, 36 + i * 2, .5, [-.35, .35, 0][i], `B 10 ; D 22 -7`]), // the weight behind each key
  ...I.sh.map((t, i) => [t, 50, .72, [-.4, .4, 0][i], `S 14 ; SH ${i === 2 ? 330 : 90} ; S 26`]),
  ...ratchet(I.wind, I.pop - .06, .15, .035).map((t, i) => [t, 44, .5, -.4, TICK]),
  [I.wind, 40, .62, -.1, `W 90 -12 ; R 260 -7 ; W 120 -3 ; RR 270 2 ; W 110 5 ; EE 300 13 ; Y 90 16`],  // wound up tight
  [I.wind + .35, 52, .22, .3, `Z 200 -8 ; Z 420 4 ; Z 260 14`],
  [I.pop, 38, 1.5, 0, `B 12 -8 ; PP 24 ; OO 40 12 ; AO 70 -4 ; EE 70 9 ; AO 80 -2 ; EE 80 7 ; AO 90 0 ; EE 90 4 ; NG 150 1`],  // sprung
  [I.pop, 50, .8, 0, `PP 26 ; T 20 ; OO 60 14 ; AO 90 2`],
  ...hiss(I.pop + .2, I.iris),
  [I.toots[0], 60, .8, 0, TOOT(170, 0, 1)], [I.toots[0], 67, .45, -.4, TOOT(170, 0, 1)], [I.toots[0], 52, .45, .4, TOOT(170, 0, 1)],
  [I.toots[1], 60, .8, 0, TOOT(170, 2, 2)], [I.toots[1], 67, .45, -.4, TOOT(170, 2, 2)], [I.toots[1], 52, .45, .4, TOOT(170, 1, 1)],
  [I.toons, 60, .85, 0, TOONS(880, 4, 4)], [I.toons, 67, .5, -.45, TOONS(880, 0, 0)], [I.toons, 48, .6, .4, TOONS(880, 0, 0)], [I.toons, 55, .5, .2, TOONS(880, 0, 0)],
];
const that = (p, q) => `_ 10 ${p} ; DH 40 ; AE 70 ; T 24 ; S 60 ; AO 60 ${q} ; AO 210 ; L 130`;
const outro = [
  ...hiss(.3, O.lift),
  [O.says, 57, .85, 0, that(0, 5)], [O.says, 64, .4, -.4, that(0, 3)], [O.says, 48, .5, .4, that(0, 5)],
  ...[[60, .9, 0], [64, .45, -.45], [55, .45, .45], [48, .55, .2]].map(([n, l, p]) => [O.toots, n, l, p, `_ 16 ; T 26 ; H 16 ; OO 40 ; OO 560 0 ; T 26 ; S 150`]),
  [O.fold, 50, .7, 0, `EE 60 12 ; EE 200 6 ; AO 180 -2 ; OO 160 -10 ; B 40 -14`],        // back into the label
  [O.lift, 46, .6, .35, `Z 50 -2 ; ZH 90 12 ; S 60`],                                    // the needle comes off
  [O.lift + .22, 30, .42, 0, `R 200 4 ; UH 300 0 ; R 300 -6 ; OO 300 -12 ; M 150 -16`],  // the motor running down
  ...range(O.lift + .3, O.wink - .5, 5).map((t, i) => [t + i * i * .012, 38, .3, -.3, TICK]),
  [O.wink, 67, .5, 0, `T 20 ; NG 40 7 ; NG 120 7`],                                      // a wink
];

/* ---------- render and mix ---------------------------------------------------- */
const wasm = process.argv[2];
if (!wasm){ console.error("usage: node tools/sounds.mjs <verbalize.wasm>"); process.exit(2); }
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "toons-")), cache = new Map();
const child = `import { WASI } from "node:wasi"; import { readFileSync } from "node:fs"; const [m, d, ...a] = process.argv.slice(1);
const mod = new WebAssembly.Module(readFileSync(m)); let bad = 0; for (const n of a){ const w = new WASI({ version:"preview1", args:["x", "w/" + n + ".txt", "w/" + n + ".wav", "44100"], preopens:{ w:d }, returnOnExit:true });
bad = w.start(new WebAssembly.Instance(mod, w.getImportObject())) || bad; } process.exitCode = bad;`;
function prepare(cues){
  const names = [];
  for (const [, note, , , line] of cues){
    const key = note + "|" + line; if (cache.has(key)) continue;
    const st = steps(line), name = "c" + cache.size, ms = st.reduce((n, s) => n + s[1] * 1.4, 0);
    cache.set(key, name); names.push(name);
    // echo off and the voice in the middle: the mix places it
    fs.writeFileSync(path.join(dir, name + ".txt"), `stereo off\nsay ${note} ${st.map(s => s.map(b => b.toString(16).padStart(2, "0")).join("")).join("")}\nwait ${Math.ceil(ms) + 80}\n`);
  }
  const r = spawnSync(process.execPath, ["--no-warnings", "--input-type=module", "-e", child, path.resolve(wasm), dir, ...names], { encoding:"utf8" });
  if (r.status) throw Error("verbalize: " + r.stdout + r.stderr);
}
function wav(name){
  const b = fs.readFileSync(path.join(dir, name + ".wav")), at = b.indexOf("data") + 8, out = new Float64Array((b.length - at) >> 2);
  for (let i = 0; i < out.length; i++) out[i] = (b.readInt16LE(at + i * 4) + b.readInt16LE(at + i * 4 + 2)) / 65536;
  return out;
}
function mix(cues, seconds, file){
  prepare(cues);
  const n = Math.round(seconds * RATE), L = new Float64Array(n), Rr = new Float64Array(n), report = [];
  for (const [t, note, level, pan, line] of cues){
    const w = wav(cache.get(note + "|" + line)); let pk = 0; for (const v of w) pk = Math.max(pk, Math.abs(v));
    if (pk < .001) throw Error("silent: " + line);
    const k = level * .5 / pk, l = k * Math.cos((pan + 1) * Math.PI / 4) * 1.2, r = k * Math.sin((pan + 1) * Math.PI / 4) * 1.2, o = Math.round(t * RATE);
    for (let i = 0; i < w.length && o + i < n; i++){ L[o + i] += w[i] * l; Rr[o + i] += w[i] * r; }
    report.push(t.toFixed(2) + "+" + (w.length / RATE).toFixed(2));
  }
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(Rr[i]));
  const b = Buffer.alloc(44 + n * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 4, 40);
  const soft = v => Math.tanh(v / pk * 1.5) / Math.tanh(1.5) * .84, out = i => Math.min(1, (n - i) / (RATE * .08));
  for (let i = 0; i < n; i++){ b.writeInt16LE(Math.round(soft(L[i]) * out(i) * 32767), 44 + i * 4); b.writeInt16LE(Math.round(soft(Rr[i]) * out(i) * 32767), 46 + i * 4); }
  const tmp = path.join(dir, "mix.wav"); fs.writeFileSync(tmp, b); if (process.argv[3]) fs.copyFileSync(tmp, path.join(process.argv[3], file + ".wav"));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", tmp, "-c:a", "libmp3lame", "-b:a", "160k", path.join(OUT, file + ".MP3")]);
  console.log(file + ".MP3", seconds + " s,", cues.length, "cues, peak", pk.toFixed(2)); if (process.env.CUES) console.log(report.join(" "));
}
fs.mkdirSync(OUT, { recursive:true });
mix(intro, I.D, "intro"); mix(outro, O.D, "outro");
fs.rmSync(dir, { recursive:true });
