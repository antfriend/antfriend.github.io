// The sounds of the pages themselves, one for each thing that can be pressed: all said by the Verbalizer's voice.
//
//   node tools/ui-sounds.mjs <verbalize.wasm> [folder]     write sounds/ui.MP3 and ui-times.js (needs ffmpeg);
//                                                          with a folder, each sound is also left there as a WAV
//
// For verbalize.wasm, and how a line is written, see tools/sounds.mjs. Every sound is one or more
// [when, note, level, line], laid over each other, and all are brought to one loudness, then to the `loud` given here.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath, pathToFileURL } from "node:url";
import { RATE, TICK, voices, lay, writeWav } from "../../personal_grimoire/tools/voice.mjs";

const one = (note, line, loud = 1) => ({ loud, cues:[[0, note, 1, line]] }), some = (loud, ...cues) => ({ loud, cues });
const chord = (loud, line, ...notes) => some(loud, ...notes.map((n, i) => [0, n, i ? .6 : 1, line]));

export const SOUNDS = {
  // the pages
  hover:    one(64, `_ 6 ; T 9 ; IH 14 ; _ 8`, .28),
  choose:   one(60, `_ 8 0 ; B 12 ; OO 46 0 ; OO 90 7 ; _ 20`),                              // boo-oop
  play:     chord(1, `_ 8 0 ; T 22 ; H 12 ; OO 30 0 ; OO 130 5 ; T 18`, 60, 67),              // toot!
  resume:   one(62, `_ 8 0 ; T 20 ; H 10 ; OO 100 5 ; T 16`),
  pause:    one(52, `_ 8 0 ; SH 34 ; SH 170 ; _ 40`, .8),                                    // shh
  grab:     one(48, `_ 6 ; G 12 ; UH 34 5 ; _ 10`, .7),
  scrub:    one(52, TICK, .4),
  drop:     one(55, `_ 6 7 ; UH 30 0 ; B 16 ; PP 18`, .8),                                   // up!
  forward:  one(57, `_ 6 0 ; W 30 ; EE 90 9 ; PP 18`),                                       // weep!
  back:     one(57, `_ 6 9 ; Y 26 ; OO 100 -2 ; PP 18`),                                     // yoop
  grow:     one(50, `_ 6 0 ; W 50 0 ; AO 90 7 ; AH 150 12 ; _ 40`),                          // wah!
  shrink:   one(50, `_ 6 12 ; AH 60 12 ; AO 90 5 ; W 80 0 ; M 40`),
  thing:    chord(.9, `_ 6 0 ; D 14 ; IH 30 0 ; NG 220 0 ; _ 60`, 72, 79),                    // ding
  link:     one(60, `_ 6 0 ; H 20 ; OH 44 0 ; PP 16 7 ; _ 10`, .9),                          // hop
  oops:     one(50, `_ 6 4 ; UH 110 4 ; _ 40 ; OH 190 -1 ; _ 30`),                           // uh-oh
  on:       one(60, `_ 6 0 ; L 34 0 ; AH 60 4 ; L 24 ; AH 110 9 ; _ 30`),                    // la-la
  off:      one(55, `_ 6 5 ; M 70 5 ; M 140 -4 ; _ 30`, .9),
  // the games
  start:    chord(1, `_ 6 0 ; T 18 ; AH 50 0 ; _ 20 ; D 14 5 ; AH 210 5 ; _ 40`, 55, 62, 67), // ta-daa
  letgo:    chord(1, `_ 6 0 ; L 60 0 ; EH 90 0 ; T 26 ; G 24 5 ; OH 180 5 ; OH 420 7 ; H 160`, 55, 62, 48),   // let go
  again:    one(57, `_ 6 0 ; UH 70 0 ; G 24 5 ; EH 100 5 ; N 120 3`),                        // again
  same:     one(57, `_ 6 2 ; S 70 ; EH 80 2 ; IH 60 2 ; M 120 0`),                           // same
  open:     one(55, `_ 6 0 ; H 24 ; M 80 0 ; M 110 7`),                                      // hm?
  close:    one(55, `_ 6 5 ; H 20 ; M 120 -2`),
  decide:   one(57, `_ 6 3 ; M 80 3 ; _ 30 ; H 14 ; M 120 0`),                               // mm-hm
  dud:      one(43, `_ 6 0 ; B 14 ; M 50 -3`, .55),
  deaf:     one(60, `_ 6 5 ; H 40 ; EH 110 5 ; IH 160 0 ; H 60`, .4),                        // hey, from far off
  person:   one(57, `_ 6 0 ; H 20 ; AH 80 0 ; IH 90 5 ; _ 20`),                              // hi!
  tap:      one(57, `_ 6 0 ; B 12 ; IH 50 4 ; PP 14`),
  // what can be pointed at in them
  rose:     one(62, `_ 6 0 ; H 110 0 ; AH 120 3 ; AH 90 0 ; _ 40`),                          // a breath of it
  mic:      one(60, `_ 6 0 ; L 30 0 ; AH 90 0 ; L 20 ; AH 130 7`),
  door:     some(1, [0, 40, 1, `_ 6 ; KK 12 ; UH 34 ; B 14`], [.15, 40, .9, `_ 6 ; KK 12 ; UH 34 ; B 14`]),   // knock knock
  umbrella: one(45, `_ 6 0 ; F 70 ; W 26 0 ; UH 50 7 ; M 26 ; PP 20`),                       // fwump
  lamp:     some(.9, [0, 60, .6, TICK], [.05, 74, 1, `_ 6 0 ; T 10 ; IH 24 ; NG 170 0`]),
  pen:      one(52, `_ 6 ; S 40 ; Z 30 5 ; S 46 ; Z 30 9 ; S 60`, .8),                       // scribble
  neighbour:one(50, `_ 6 0 ; Y 30 0 ; EH 70 3 ; S 90`),                                      // yes?
  eraser:   one(45, `_ 6 ; SH 50 ; ZH 36 0 ; SH 50 ; ZH 36 -2 ; SH 60`, .8),
  book:     one(48, `_ 6 ; F 50 ; TH 40 ; F 40 ; B 16 ; PP 24 -5`),
  oars:     some(1, [0, 40, .8, `_ 6 0 ; RR 100 0 ; UH 60 5`], [.14, 48, 1, `_ 6 ; S 26 ; SH 150 ; H 60`]),    // creak, splash
  quill:    one(60, `_ 6 ; S 30 ; TH 24 ; S 36 ; TH 24 ; S 70`, .75),
  page:     one(55, `_ 6 ; F 30 ; PP 16 ; F 90 ; H 70`, .8),
  anchor:   some(1, [0, 57, .6, `_ 6 ; KK 10 ; NG 90 0`], [.09, 33, 1, `_ 6 0 ; D 16 ; OO 170 -5 ; M 60`]),    // clank, down
  atlas:    one(43, `_ 6 ; TH 46 ; F 60 ; B 18 ; UH 40 -5 ; PP 16`),
  lighthouse:chord(1, `_ 6 0 ; OO 60 0 ; AO 60 0 ; AH 100 0 ; EE 130 0 ; _ 40`, 60, 64, 67),  // the beam comes round
  sails:    one(50, `_ 6 0 ; F 60 ; W 40 0 ; UH 40 5 ; SH 120 ; F 60`),
  lantern:  some(.9, [0, 52, .5, TICK], [.05, 67, 1, `_ 6 0 ; D 12 ; OH 60 0 ; NG 150 0`]),
  deep:     chord(1, `_ 6 0 ; M 50 0 ; OO 170 -3 ; OO 180 2 ; _ 50`, 33, 40),                 // something large
  storm:    some(1, [0, 33, 1, `_ 6 0 ; RR 160 3 ; R 170 -3`], [.02, 45, .5, `_ 6 ; SH 170 ; ZH 150 -5`]),
  velvet:   one(67, `_ 6 0 ; OO 80 4 ; L 24 ; AH 150 0`),                                    // ooh la
  smoke:    one(45, `_ 6 0 ; H 60 ; F 90 ; SH 130 ; H 70`, .7),
  mill:     one(38, `_ 6 0 ; RR 80 0 ; UH 40 4 ; RR 90 -2 ; B 16`),
  boat:     one(43, `_ 6 0 ; B 16 ; OH 70 0 ; W 30 ; SH 110`),
  fog:      chord(1, `_ 6 0 ; B 16 ; OO 170 0 ; OO 150 0 ; M 40 -2`, 36, 43),                 // a horn
  entry:    some(.9, [0, 64, 1, `_ 6 ; T 10 ; IH 20 ; KK 12`], [.17, 57, 1, `_ 6 ; T 10 ; AO 20 ; KK 12`]),    // tick tock
  // how a turn went, in the games where the player teaches: first with the player there, then alone
  right:    one(60, `_ 6 0 ; Y 44 0 ; EH 110 4 ; PP 22`, .8),                                 // yep
  wrong:    one(50, `_ 6 0 ; UH 90 0 ; _ 60 ; H 14 ; UH 150 -3 ; _ 20`, .7),                // uh-uh
  learned:  chord(1, `_ 6 0 ; AH 70 0 ; _ 26 ; H 20 7 ; AH 230 7 ; _ 40`, 60, 64),          // aha!
  remembered: chord(.9, `_ 6 0 ; Y 28 0 ; EH 110 5 ; S 110`, 62, 66),                       // yes!
  forgot:   one(53, `_ 6 3 ; OH 120 3 ; N 50 ; OH 230 -3 ; _ 30`, .8),                      // oh no
  // how a game ended, each by the name of its ending
  dance:    some(1, ...[60, 64, 67, 71].map((n, i) => [i * .09, n, i ? .6 : 1, `_ 6 0 ; L 40 0 ; AH 200 0 ; L 30 ; AH 200 2 ; L 30 ; AH 560 0 ; _ 60`]), [1.42, 69, .8, `_ 6 0 ; M 70 0 ; PP 26 ; W 40 7 ; H 40`]),   // la la laa, and a kiss
  closing_time: some(.85, ...[57, 60, 64].map((n, i) => [0, n, i ? .5 : 1, `_ 6 3 ; AO 240 3 ; AO 460 -2 ; OO 260 -4 ; _ 60`]), [1.12, 38, .9, `_ 6 ; B 16 ; UH 50 -4 ; PP 14`]),   // aww, and the door
  home:     some(1, ...[48, 55, 60, 64].flatMap((n, i) => [[0, n, i ? .6 : 1, `_ 6 0 ; H 30 0 ; EH 90 5 ; IH 60 5`], [.32, n, i ? .6 : 1, `_ 6 0 ; H 30 0 ; OH 150 0`], [.68, n, i ? .6 : 1, `_ 6 0 ; H 40 0 ; OH 620 0 ; M 260 0 ; _ 60`]])),   // hey! ho! home
  adrift:   some(.85, [0, 48, .6, `_ 6 ; S 60 ; SH 420 ; H 260`], [.3, 52, 1, `_ 6 3 ; OH 220 3 ; OH 420 -3 ; M 200 -5 ; _ 60`], [.3, 45, .6, `_ 6 3 ; OH 220 3 ; OH 420 -2 ; M 200 -5 ; _ 60`]),   // a wave, and ohh
  everybody: some(1, ...Array.from({ length:8 }, (_, i) => [i * .085, 55 + i * 2, .5, `_ 6 0 ; T 10 ; IH 20 0 ; PP 10`]), ...[60, 64, 67, 55, 72].map((n, i) => [.74 + i * .014, n, i ? .6 : 1, `_ 6 0 ; H 26 0 ; OO 150 0 ; R 40 5 ; EH 360 5 ; IH 160 5 ; _ 60`])),   // eight counted: hooray!
  left_out: some(.85, [0, 45, .8, `_ 6 ; F 60 ; TH 40 ; B 18 ; UH 40 -5 ; PP 16`], [.34, 55, 1, `_ 6 2 ; H 30 2 ; EH 150 2 ; L 50 ; OH 460 -2 ; _ 60`]),   // the book shuts: hello?
  light_on: some(1, [0, 36, .9, `_ 6 0 ; T 18 ; OO 170 0 ; T 14`], [.27, 36, .9, `_ 6 0 ; T 18 ; OO 170 0 ; T 14`], ...[55, 62, 67, 71].map((n, i) => [.52, n, i ? .6 : 1, `_ 6 0 ; OO 170 0 ; AO 170 0 ; AH 330 0 ; EE 420 0 ; _ 60`])),   // toot toot, and the beam opens
  light_out: some(.8, [0, 50, 1, `_ 6 ; H 90 ; F 200 ; H 120`], [.36, 57, .9, `_ 6 0 ; OO 260 0 ; OO 420 -5 ; M 260 -7 ; _ 60`], [.36, 50, .5, `_ 6 0 ; OO 260 0 ; OO 420 -5 ; M 260 -5 ; _ 60`]),   // a breath, and dark
  win:      some(1, ...[55, 60, 64, 67].flatMap((n, i) => [[0, n, i ? .6 : 1, `_ 6 0 ; T 18 ; AH 70 0`], [.17, n, i ? .6 : 1, `_ 6 0 ; T 18 ; AH 70 0`], [.36, n, i ? .6 : 1, `_ 6 0 ; T 18 ; AH 560 0 ; _ 60`]])),   // ta ta-daa
  end:      chord(.8, `_ 6 4 ; M 200 4 ; M 240 2 ; M 420 0 ; _ 60`, 52, 59),                 // hmm
};
export const ALIKE = { register:"book" };              // the same thing under another name
export const GAP = .12;                                // silence after each, so that none is heard at the end of another

async function render(wasm, keep){
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "toons-ui-")), root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), names = Object.keys(SOUNDS), all = [], times = {};
  const voice = await voices(wasm, dir, names.flatMap(n => SOUNDS[n].cues.map(([t, note, level, line]) => [t, note, level, 0, line])));
  let at = GAP;
  for (const name of names){
    const L = new Float64Array(RATE * 4), R = new Float64Array(RATE * 4); lay(SOUNDS[name].cues.map(([t, note, level, line]) => [t, note, level, 0, line]), voice, L, R);
    let peak = 0; for (const v of L) peak = Math.max(peak, Math.abs(v));
    let a = 0, b = L.length; while (Math.abs(L[a]) < peak * .02) a++; while (Math.abs(L[b - 1]) < peak * .01) b--;
    const w = L.slice(a, b), n = Math.round(RATE * .05); let loudest = 0;                      // the loudest twentieth of a second
    for (let i = 0; i < Math.max(1, w.length - n); i += n >> 2){ let e = 0; for (let k = i; k < Math.min(i + n, w.length); k++) e += w[k] * w[k]; loudest = Math.max(loudest, Math.sqrt(e / n)); }
    const k = Math.min(.2 / loudest, 1.3 / peak) * SOUNDS[name].loud, fade = RATE * .012, out = w.map((v, i) => Math.tanh(v * k) * Math.min(1, (w.length - i) / fade, (i + 1) / 40));
    if (keep) writeWav(path.join(keep, name + ".wav"), out, out);
    times[name] = [+at.toFixed(3), +(w.length / RATE).toFixed(3)]; all.push([at, out]); at += w.length / RATE + GAP;
  }
  const mix = new Float64Array(Math.ceil(at * RATE)); for (const [t, w] of all) mix.set(w, Math.round(t * RATE));
  const wav = path.join(dir, "ui.wav"); writeWav(wav, mix, mix);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wav, "-ac", "1", "-c:a", "libmp3lame", "-b:a", "96k", path.join(root, "sounds", "ui.MP3")]);
  for (const [n, as] of Object.entries(ALIKE)) times[n] = times[as];
  fs.writeFileSync(path.join(root, "ui-times.js"), `// Written by tools/ui-sounds.mjs: where each sound is in sounds/ui.MP3, and how long it is, in seconds.\nexport const LENGTH = ${at.toFixed(3)};\nexport const TIMES = {\n${Object.entries(times).map(([n, [t, d]]) => `  ${n}:[${t}, ${d}],`).join("\n")}\n};\n`);
  fs.rmSync(dir, { recursive:true });
  console.log(`${names.length} sounds, ${at.toFixed(1)} s, ${Math.round(fs.statSync(path.join(root, "sounds", "ui.MP3")).size / 1024)} KB`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href){
  if (!process.argv[2]){ console.error("usage: node tools/ui-sounds.mjs <verbalize.wasm> [folder]"); process.exit(2); }
  await render(process.argv[2], process.argv[3]);
}
