// The sounds of the Toot Toot Toons opening and ending: every one is said by the Verbalizer's own voice.
//
//   node tools/sounds.mjs <verbalize.wasm>     write sounds/intro.MP3 and sounds/outro.MP3 (needs ffmpeg)
//
// verbalize.wasm is host/verbalize.c, host/hostlib.c and engine/*.c of the Verbalizer
// (https://github.com/antfriend/MVAVE-FM1-Verbalizer) compiled for WASI. Each cue below is one voice's
// speech: steps of [sound, milliseconds to glide there, semitones from the note]. Cues are rendered one
// by one and laid over each other at the times tools/bumpers.mjs draws to (tools/timing.mjs).
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { INTRO, OUTRO } from "./timing.mjs";
import { RATE, T, TICK, range, ratchet, voices, lay, writeWav } from "../../personal_grimoire/tools/voice.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(HERE, "..", "sounds");
const TOOT = (hold, p, fall = p) => `_ 20 ${p} ; T 26 ; H 16 ; OO 34 ; OO ${hold} ${fall} ; _ 26 ; T 24`;
const TOONS = (hold, p, end = p) => `_ 20 ${p} ; T 26 ; H 16 ; OO 40 ; OO ${hold} ${end} ; N 110 ; Z 120 ; S 50`;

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
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "toons-"));
async function mix(cues, seconds, file){
  const n = Math.round(seconds * RATE), L = new Float64Array(n), Rr = new Float64Array(n);
  lay(cues, await voices(wasm, dir, cues), L, Rr);
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(Rr[i]));
  const soft = (v, i) => Math.tanh(v / pk * 1.5) / Math.tanh(1.5) * .84 * Math.min(1, (n - i) / (RATE * .08));
  const tmp = path.join(dir, "mix.wav"); writeWav(tmp, L.map(soft), Rr.map(soft)); if (process.argv[3]) fs.copyFileSync(tmp, path.join(process.argv[3], file + ".wav"));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", tmp, "-c:a", "libmp3lame", "-b:a", "160k", path.join(OUT, file + ".MP3")]);
  console.log(file + ".MP3", seconds + " s,", cues.length, "cues, peak", pk.toFixed(2));
}
fs.mkdirSync(OUT, { recursive:true });
await mix(intro, I.D, "intro"); await mix(outro, O.D, "outro");
fs.rmSync(dir, { recursive:true });
