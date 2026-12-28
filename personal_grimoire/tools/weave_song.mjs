// WEAVE at full length, as the space opera "The Star in the Leviathan's Eye" sings it: the song from its
// score, then a choir, four leitmotifs and every sound effect, all of them said by the Verbalizer's voice.
//
//   node tools/weave_song.mjs <verbalize.wasm>      write ../sounds/weave.MP3 (needs ffmpeg)
//   node tools/weave_song.mjs --score               print the score of the song alone
//
// tools/voice.mjs says what verbalize.wasm is and how a line of sounds is written. Everything happens
// when tools/weave_times.mjs says, which the drawings keep to as well. The choir and the effects go
// through one echo of the mix's own; nothing else is added.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { createHash } from "node:crypto"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { ROUNDS, SHOTS, CUE as Q, LENGTH, score, when } from "./weave_times.mjs"; import { RATE, T, TICK, range, ratchet, verbalize, voices, lay, readWav, writeWav } from "./voice.mjs";

if (process.argv[2] === "--score"){ process.stdout.write(score()); process.exit(0); }
const wasm = process.argv[2], OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "sounds", "weave.MP3");
if (!wasm){ console.error("usage: node tools/weave_song.mjs <verbalize.wasm>"); process.exit(2); }

const cues = [], add = (t, note, level, pan, line) => cues.push([+t.toFixed(3), note, level, pan, line]);
/* ---------- singers ------------------------------------------------------------ */
// a sound held for `ms` with an opera singer's wobble
const held = (v, ms, wide = .5, p = 0) => { const n = Math.max(1, Math.round(ms / 95)); return Array.from({ length:n }, (_, i) => `${v} ${Math.round(ms / n)} ${ms < 260 ? p : p + (i % 2 ? -wide : wide) * Math.min(1, i / 4)}`).join(" ; "); };
const note = (t, n, s, level, pan, v = "AH", on = "H 35", wide = .5) => add(t, n, level, pan, `_ 10 0 ; ${on} ; ${held(v, s * 1000 - 60, wide)}`);
// the chords WEAVE's sheets are on, in semitones above the tonic
const CHORDS = { WARP:["0m", "8M", "3", "10", "0m", "5m7", "7d", "0m"], SHUTTLE:["0m", "10", "8", "7", "0m", "10", "8", "7d"], WEFT:["0M", "9m7", "5M", "7d", "0M", "9m7", "5M", "7d"], LOOM:["0", "4m", "5M", "5m7", "0M", "2m7", "7d", "0"], SKEIN:["0m7", "5d", "8M", "7d", "0m7", "5d", "8M", "7d"], QUILT:["0", "7", "9m", "5", "0", "7", "5", "0"] };
const KEY = [9, 9, 9, 9, 9, 9, 11, 11, 9, 9];
function chord(round, bar){ const [, root, kind] = /^(\d+)(.*)$/.exec(CHORDS[ROUNDS[round].sheet][bar]), r = 45 + KEY[round] - 9 + +root; return [r, r + (kind[0] === "m" ? 3 : 4), r + 7, r + ({ M:11, m7:10, d:10 }[kind] ?? 12)]; }
const fold = (n, low) => { while (n < low) n += 12; while (n > low + 11) n -= 12; return n; };
const barAt = (r, b) => ROUNDS[r].bars[b], barLong = (r, b) => (ROUNDS[r].bars[b + 1] ?? ROUNDS[r].end) - barAt(r, b);
// the choir: a chord on each bar from `a` to `b`, in four parts across the stage
const choir = (round, a, b, level, v = "OH", low = 52) => { for (let i = a; i < b; i++) chord(round, i).forEach((n, k) => note(barAt(round, i), fold(n, k ? low : low - 14), barLong(round, i) * .97, level * (k ? 1 : 1.2), [0, -.6, .6, -.2][k], v, "H 60", .3)); };

/* ---------- the leitmotifs --------------------------------------------------------- */
// the Star: up a major chord and held at the top. The Leviathan: up from the sea bed, a fifth and an octave
const star = (t, beat, level, pan = 0, up = 0) => [[0, 64, .5], [.5, 69, .5], [1, 73, .5], [1.5, 76, 2.3]].forEach(([b, n, l]) => note(t + b * beat, n + up, l * beat, level, pan, "AH", "L 30"));
const deep = (t, beat, level, pan = 0) => [[0, 33, 1.4], [1.5, 40, .5], [2, 45, 1.2], [3.25, 48, .7], [4, 45, 3.4]].forEach(([b, n, l]) => { note(t + b * beat, n, l * beat, level, pan, "AO", "M 60", .35); note(t + b * beat, n - 5 < 28 ? n : n - 12, l * beat, level * .6, -pan, "OO", "M 60", .2); });
// the charge: a gallop up the chord, HO-yo-HO, HO!
const charge = (round, bar, level) => { const beat = barLong(round, bar) / 4, c = chord(round, bar); [[0, 0, .6, "H 40", "OH"], [.68, 0, .26, "Y 40", "OH"], [1, 1, .9, "H 40", "OH"], [2, 2, 1.25, "H 40", "OH"], [3.35, 1, .22, "T 20", "OH"], [3.65, 2, .3, "H 30", "OH"]].forEach(([b, k, l, on, v]) => [[0, 0], [12, -.5], [-12, .5]].forEach(([o, p]) => note(barAt(round, bar) + b * beat, fold(c[k], 55 + o) , l * beat, level * (o ? .6 : 1), p, v, on))); };

/* ---------- the effects -------------------------------------------------------------- */
const ting = (t, n, level = .3, pan = 0) => add(t, n, level, pan, `T 10 ; EE 40 ; EE 60 0 ; NG 260 0`);
const twinkle = (t, level, pan, base = 76, order = [0, 4, 7, 5]) => order.forEach((s, i) => ting(t + i * .09, Math.min(83, base + s), level, pan + (i - 1.5) * .15));
const swish = (t, s, level, pan, a = -10, b = 10, body = "SH") => add(t, 50, level, pan, `H ${Math.round(s * 250)} ${a} ; ${body} ${Math.round(s * 500)} ${b} ; F ${Math.round(s * 250)} ${b}`);
const drop = (t, level, pan, n = 55) => add(t, n, level, pan, `B 12 -7 ; OO 36 5 ; OO 26 12 ; B 10 13`);
const bubbles = (a, b, n, level) => { for (let i = 0; i < n; i++){ const t = a + (b - a) * (i + .5 * Math.sin(i * 7.3)) / n; drop(Math.max(a, t), level * (.6 + .4 * Math.sin(i * 3.1) ** 2), Math.sin(i * 5.7) * .8, 46 + Math.round(9 * Math.sin(i * 2.7) ** 2 * 1.6)); } };
const wave = (t, s, level, pan) => add(t, 44, level, pan, `H ${Math.round(s * 200)} -6 ; SH ${Math.round(s * 350)} 2 ; S ${Math.round(s * 250)} 4 ; F ${Math.round(s * 200)} -4`);
const clank = (t, level, pan = 0, n = 45) => { add(t, n, level, pan, `KK 14 ; D 16 ; AE 50 4 ; NG 340 3`); add(t, n - 14, level * .8, pan, `B 14 ; D 26 -8`); };
const thunder = (t, level, s = 1.8) => { add(t, 26, level, -.3, `B 16 6 ; R ${Math.round(s * 350)} 0 ; ZH ${Math.round(s * 200)} -3 ; R ${Math.round(s * 450)} -6`); add(t + .06, 24, level * .8, .4, `PP 20 ; R ${Math.round(s * 500)} 3 ; UH ${Math.round(s * 400)} -4`); };
const boom = (t, level) => { add(t, 30, level, 0, `B 16 4 ; UH 90 -4 ; OO 260 -10`); add(t, 42, level * .6, 0, `PP 24 ; SH 90 ; F 200`); };
const servo = (t, s, level, pan, a, b) => add(t, 52, level, pan, `Z ${Math.round(s * 400)} ${a} ; Z ${Math.round(s * 600)} ${b} ; KK 10`);
const beat = (t, level) => { add(t, 26, level, 0, `B 14 2 ; UH 70 -4 ; M 40 -6`); add(t + .3, 24, level * .7, 0, `B 14 2 ; UH 80 -4 ; M 40 -6`); };
const slide = (t, s, level, a, b, pan = 0) => add(t, 57, level, pan, `W 40 ${a} ; OO ${Math.round(s * 1000)} ${b}`);

/* 1, 2: the Star sings, the picture draws back, and the sea comes up */
for (let i = 0; i < 4; i++) twinkle(when("star", .4 + i * 3.64), .26, i % 2 ? .5 : -.5);
star(when("star", LEAD(2)), .909, .5); choir(0, 2, 8, .16, "AH", 57);
for (let i = 0; i < 6; i++) add(when("star", 1 + i * 2.2), 69, .12, i % 2 ? .6 : -.6, `W 160 0 ; EE 260 7 ; W 200 0`);       // light, going out
swish(when("pulling-back", .1), 3.2, .34, 0, -12, 2); twinkle(when("pulling-back", 1), .2, .4);
add(when("pulling-back", 4), 45, .4, -.4, `M 300 -3 ; AO 700 2 ; AO 300 -1 ; M 500 -6`);                                       // the Moon yawns
star(when("pulling-back", 7.27), .909, .3, .2); for (let i = 0; i < 4; i++) wave(when("pulling-back", 6.5 + i * 2), 2.6, .3 + i * .05, i % 2 ? .6 : -.6);
/* 3, 4: under */
add(when("down", .35), 36, .9, 0, `B 14 4 ; PP 26 ; SH 220 ; OO 160 -8 ; S 260 ; F 200`); boom(when("down", .35), .6); bubbles(when("down", .5), when("down", 5), 26, .42); bubbles(when("down", 5), when("down", 14), 20, .26);
for (let i = 0; i < 3; i++) add(when("down", 3.7 + i * 3.64), 74, .3, i % 2 ? .5 : -.5, `PP 14 ; EE 90 ; NG 700 -.5`);          // sounding the depth
add(when("down", 6), 30, .4, 0, `OO 1200 4 ; OO 2600 -10 ; M 1200 -14`);
ratchet(when("leviathan", Q.opens - 1.6), when("leviathan", Q.opens + 1.2), .13, .05).forEach((t, i) => add(t, 28, .4, 0, `R 40 ${-6 + i % 5}`));   // a lid the size of a house
add(when("leviathan", .8), 27, .7, 0, `M 500 -5 ; AO 900 3 ; UH 600 -2 ; M 500 -8`); boom(when("leviathan", Q.opens + 1.2), .9); deep(when("leviathan", 7.27), .909, .8); choir(1, 4, 8, .15, "OO", 45); bubbles(when("leviathan", 5), when("leviathan", 14), 12, .24);
/* 5, 6: what it sees, and what it feels */
for (let i = 0; i < 8; i++) beat(when("through-the-water", .1 + i * 1.818), .5);
star(when("through-the-water", 3.64), .909, .22, .2); star(when("through-the-water", 10.9), .909, .3, -.2); for (let i = 0; i < 6; i++) twinkle(when("through-the-water", 1 + i * 2.4), .14, Math.sin(i * 2) * .6, 74);
bubbles(when("through-the-water", 0), when("through-the-water", 14), 14, .2); choir(2, 0, 4, .14, "OO", 57);
add(when("longing", .7), 40, .7, 0, `H 60 ; AO 700 5 ; AO 500 3 ; UH 400 -2 ; M 300 -4`); deep(when("longing", 3.64), .909, .75); add(when("longing", 9.4), 33, .7, 0, `M 200 ; OO 500 7 ; AO 900 12 ; AO 500 10`); choir(2, 4, 8, .18, "AH", 57); bubbles(when("longing", 8), when("longing", 14.4), 24, .36);
/* 7, 8: the charge */
for (let b = 0; b < 8; b++) charge(3, b, b < 4 ? .42 : .55); choir(3, 4, 8, .2, "AH", 57);
bubbles(when("the-rising"), when("the-rising", 11.6), 46, .4); range(0, 9, 4).forEach(t => thunder(when("the-rising", t), .42)); slide(when("the-rising", 8), 3.6, .4, -14, 14);
{ const t = when("atop-the-waves", Q.breach); add(t, 38, 1.2, 0, `B 14 5 ; PP 28 ; SH 420 ; S 520 ; SH 500 ; F 400`); add(t + .1, 50, .7, -.6, `S 300 ; SH 700 ; F 500`); boom(t, 1.2); thunder(t + .2, .8, 2.6); }
[3, 6, 9].forEach((t, i) => { wave(when("atop-the-waves", t), 3, .5, i % 2 ? .6 : -.6); thunder(when("atop-the-waves", t + .3), .36); }); deep(when("atop-the-waves", 6), .75, .85);
/* 9, 10: the telescope */
add(when("the-crater", .2), 45, .5, -.3, `M 200 -4 ; AO 500 -1 ; M 300 -5`);
Q.stages.forEach((t, i) => { const a = when("the-crater", t); ratchet(a, a + 1.15, .11, .05).forEach(x => add(x, 46 + i * 2, .34, .2 + i * .15, TICK)); slide(a, 1.1, .5, -10 + i * 4, 2 + i * 5, .2); clank(a + 1.2, .6, .3, 45 + i * 3); add(a + .1, 50, .5, -.4, [`AO 60 6 ; OO 160 0`, `AO 60 8 ; UH 150 2`, `AO 60 10 ; AO 120 11 ; OO 260 0`][i]); });
add(when("the-crater", 9.3), 57, .55, .5, `B 12 -8 ; OO 40 10 ; EE 60 -2 ; EE 70 8 ; EE 80 0 ; EE 90 6 ; EE 100 2 ; NG 200 3`);                // and the eye springs up on the end of it
[[.6, 6, -4], [2, -4, 8], [3.6, 8, -8], [5.1, -8, 3]].forEach(([t, a, b], i) => { servo(when("astonishment", t), .7, .3, i % 2 ? .5 : -.5, a, b); clank(when("astonishment", t + .75), .16, 0, 57); });
{ const t = when("astonishment", Q.sees); add(t, 57, .9, 0, `H 260 4 ; AH 90 12`); boom(t + .4, .9); add(t + .55, 52, .9, 0, `W 80 -3 ; AO 300 9 ; AH 700 12 ; AO 500 8 ; OO 400 0 ; W 100 -2`); twinkle(t + .3, .34, 0, 76, [0, 4, 7, 4, 7]); [[-.6, 45], [.6, 52], [0, 57]].forEach(([p, n]) => note(t + .4, n, 3, .3, p, "AH")); }
servo(when("astonishment", 11), 1.4, .34, 0, -10, 12);
/* 11: an eternity in a snapshot */
for (let i = 0; i < 4; i++) beat(when("the-snapshot", .3 + i * 1.9), .5 - i * .06); star(when("the-snapshot", 2), 1, .3); choir(5, 0, 2, .2, "AH", 57); wave(when("the-snapshot", 1), 3.4, .3, -.5); wave(when("the-snapshot", 4), 3.4, .24, .5);
ratchet(when("the-snapshot", 6.1), when("the-snapshot", 7.6), .16, .05).forEach(t => add(t, 52, .4, 0, TICK));                                      // wound on
{ const t = when("the-snapshot", Q.click); add(t, 52, 1.35, 0, `KK 22 ; _ 20 ; SH 30 ; KK 18 ; T 22 ; S 40`); add(t, 34, .9, 0, `B 12 ; D 30 -9`); add(t + .19, 60, .8, 0, `T 20 ; SH 24 ; KK 24`); add(t + .3, 64, .4, 0, `F 60 -10 ; EE 1500 15 ; EE 900 15`); }   // KA-CHICK, and the flash filling again
[0, 1, 2, 3].forEach(i => ting(when("the-snapshot", 9.4 + i * 1.6), 81 - i * 2, .16, i % 2 ? .5 : -.5));
/* 12: down the tube */
Q.slides.forEach((t, i) => { const a = when("down-the-tube", t); slide(a, 1.1, .5, 12 - i * 5, -2 - i * 5); ratchet(a, a + 1.1, .05, .12).forEach(x => add(x, 50 - i * 3, .32, 0, TICK)); clank(a + 1.15, .6, 0, 48 - i * 4); });
range(7.6, 15, 10).forEach((t, i) => swish(when("down-the-tube", t), .6, .3 + i * .02, i % 2 ? .7 : -.7, 8 - i, -4 - i)); add(when("down-the-tube", 8), 33, .4, 0, `OO 2000 4 ; OO 2400 9 ; AO 2200 14`); choir(5, 6, 8, .2, "OO", 45);
/* 13: the giant. Four parts on AO and OO are as near to an organ as a voice comes */
servo(when("the-giant-robot", .3), 2, .5, 0, -12, 4); clank(when("the-giant-robot", Q.home), 1, 0, 40); boom(when("the-giant-robot", Q.home), 1.1);
twinkle(when("the-giant-robot", Q.lit), .4, 0, 76, [0, 4, 7, 4, 2, 5, 7]); choir(6, 1, 8, .27, "AO", 47); choir(6, 1, 4, .16, "AH", 59);
[[6.67, 4], [7.5, 4], [8.3, 7]].forEach(([t, l], i) => [[35, 1], [42, .7], [47, .6]].forEach(([n, k]) => add(when("the-giant-robot", t), n, .7 * k, (n - 41) / 12, `_ 10 0 ; T 26 ; H 16 ; OO 40 ; OO ${i === 2 ? 1500 : 420} 0 ; _ 26 ; T 24`)));      // TOOT TOOT, TOOOT
/* 14, 15: the laboratory */
for (let i = 0; i < 16; i++) drop(when("the-laboratory", .5 + i * .8), .2, Math.sin(i * 4) * .8, 60 + (i * 5) % 9);
[0, 1, 2, 3, 4, 5].forEach(i => add(when("the-laboratory", 1 + i * 2), 69 + [0, 4, 7, 2, 5, 9][i], .16, .7, `B 8 ; EE 70 ; _ 30 ; B 8 ; EE 70 3`));
[[.8, `H 30 ; EE 90 9 ; H 30 ; EE 90 11 ; H 30 ; EE 160 14`], [2.6, `AO 80 4 ; H 20 ; OO 110 9 ; H 20 ; EE 200 14`]].forEach(([t, l]) => add(when("the-laboratory", t), 62, .6, -.2, l));
const scratch = (a, b) => { for (let t = a, i = 0; t < b; t += .1 + .05 * Math.abs(Math.sin(i * 2.3)), i++) add(t, 60, .2, .15, i % 2 ? `S 40 4 ; T 8` : `SH 50 -3`); };
scratch(when("the-laboratory", Q.writes), when("the-laboratory", Q.writes + 6.5)); add(when("the-laboratory", 11), 64, .5, -.1, `H 30 ; AH 120 6 ; H 30 ; AH 200 10`); ting(when("the-laboratory", 11.2), 81, .3, .3);
{ // "I saw star light reflected in the eye of the Leviathan!"
  const t = when("the-homunculus", Q.says), line = `AO 90 2 ; IH 60 4 ; S 110 ; AO 230 7 ; S 90 5 ; T 26 ; AO 190 9 ; R 90 ; L 60 7 ; AO 130 7 ; IH 70 ; T 40 ; _ 60 ; R 70 4 ; IH 60 ; F 80 ; L 40 9 ; EH 190 11 ; KK 40 ; T 26 ; IH 90 7 ; D 40 ; _ 40 ; IH 80 5 ; N 80 ; DH 40 ; IH 80 5 ; _ 30 ; AO 240 12 ; IH 110 12 ; _ 40 ; UH 80 7 ; V 80 ; DH 40 ; UH 80 5 ; _ 40 ; L 90 7 ; EH 90 7 ; V 60 ; AO 170 14 ; IH 100 14 ; UH 90 11 ; TH 110 ; UH 220 7 ; N 260 2`;
  add(t, 57, 1.5, 0, line); add(t + .012, 57, .3, .4, line); add(t + 5.6, 62, .6, 0, `H 30 ; EE 80 9 ; H 30 ; EE 80 11 ; H 30 ; EE 80 13 ; H 30 ; EE 260 15`); star(t + 6.6, .79, .34, -.3, 2); }
{ // what he plays on the little Verbalizer, over LACE: the Star's theme and the Leviathan's, hand over hand
  const t = when("the-homunculus", Q.plays), b = 240 / 76 / 16, tune = "b-d-f-i-n-i-f-d-a-e-i-m-i-e-a---8-b-f-i-f-b-8---g-k-n-k-g-b-n---";
  [...tune].forEach((c, i) => { if (c === "-") return; const n = 48 + parseInt(c, 36); add(t + i * b, Math.min(83, n), .5, .25, `${["B", "D", "L"][i % 3]} 14 ; ${["OO", "AH", "EE", "OH"][(i >> 1) % 4]} ${tune[i + 2] === "-" ? 260 : 120} ; _ 10`); }); }
for (let i = 0; i < 10; i++) drop(when("the-homunculus", 7 + i * 1.8), .14, Math.sin(i * 4) * .8, 62 + (i * 5) % 9);
/* 16: the record */
range(Q.spins, Q.finds, 40).forEach((_, i, a) => { const x = i / a.length; add(when("the-record", Q.spins + (Q.finds - Q.spins) * (1 - (1 - x) ** 1.7)), 57 + i % 3, .3, Math.sin(i * .7) * .6, TICK); });    // the globe, turning, and slowing
swish(when("the-record", Q.spins), 1.2, .3, -.4, -6, 8); swish(when("the-record", 5), 1.2, .26, .4, -6, 8); ting(when("the-record", Q.finds), 76, .5); ting(when("the-record", Q.finds + .15), 81, .5);
swish(when("the-record", Q.opens2 - .3), 2, .34, 0, -10, 12); add(when("the-record", Q.opens2 + 1.6), 57, .28, .1, `AO 90 2 ; IH 60 4 ; S 110 ; AO 230 7 ; S 90 5 ; T 26 ; AO 190 9 ; R 90 ; L 60 7 ; AO 130 7 ; IH 70 ; T 40`);      // the note, remembered
swish(when("the-record", Q.enters - .6), 2.4, .4, 0, -12, 12); add(when("the-record", Q.enters + 1.6), 52, .3, 0, `KK 22 ; _ 20 ; SH 30 ; KK 18 ; T 22`); choir(8, 4, 8, .17, "OO", 57); wave(when("the-record", 25), 3.4, .3, -.4);
/* 17: into the eye */
wave(when("into-the-eye", .5), 3.6, .3, .5); wave(when("into-the-eye", 5), 3.6, .22, -.5); wave(when("into-the-eye", 10), 3.6, .14, .5); deep(when("into-the-eye", .2), .909, .5, -.3);
twinkle(when("into-the-eye", Q.twinkle), .55, .1, 76, [0, 4, 7, 5, 7]); star(when("into-the-eye", 7.27), .94, .3); star(when("into-the-eye", 14.9), 1, .42); star(when("into-the-eye", 23.2), 1.1, .5);
choir(9, 2, 8, .2, "AH", 57); choir(9, 5, 8, .16, "AH", 64); { const t = barAt(9, 7); [33, 45, 52, 57, 61, 64, 69, 76].forEach((n, i) => note(t, n, 7, .24, Math.sin(i * 2.4) * .7, i < 2 ? "OO" : "AH", "H 80", .35)); [0, 1.6, 3.2, 4.8].forEach(x => twinkle(t + x, .22, Math.sin(x) * .5)); }
function LEAD(bar){ return ROUNDS[0].bars[bar]; }

/* ---------- the mix -------------------------------------------------------------------- */
// how loud the song itself is: [when, gain], gliding between
const GAIN = [[0, 1], [when("the-snapshot", 7.4), 1], [when("the-snapshot", Q.click), .16], [when("the-snapshot", Q.click + 1.6), .16], [when("the-snapshot", 13), .9], [when("the-homunculus", .2), 1], [when("the-homunculus", Q.says), .42], [when("the-homunculus", Q.says + 5.4), .42], [when("the-homunculus", Q.says + 6.6), 1], [LENGTH, 1]];
const gain = t => { let i = 0; while (i < GAIN.length - 2 && t > GAIN[i + 1][0]) i++; const [a, x] = GAIN[i], [b, y] = GAIN[i + 1]; return x + (y - x) * Math.max(0, Math.min(1, (t - a) / (b - a))); };
// one echo for the choir and the effects: combs, then all-passes, a hall's worth
function hall(x, sizes){
  const N = x.length, out = new Float32Array(N);
  for (const s of sizes){ const d = Math.round(s * RATE / 1000), b = new Float32Array(d); let lp = 0; for (let i = 0, k = 0; i < N; i++){ const y = b[k]; lp = y * .72 + lp * .28; b[k] = x[i] + lp * .8; out[i] += y / sizes.length; if (++k === d) k = 0; } }
  for (const s of [5, 1.7]){ const d = Math.round(s * RATE / 1000), b = new Float32Array(d); for (let i = 0, k = 0; i < N; i++){ const y = b[k], v = out[i] + y * .7; b[k] = v; out[i] = y - v * .7; if (++k === d) k = 0; } }
  return out;
}
// WEAVE's bass hums under everything: most of what is below 110 Hz is taken out, so that the rest is heard
function lighten(x){ const c = 1 - Math.exp(-2 * Math.PI * 110 / RATE); let a = 0, b = 0; for (let i = 0; i < x.length; i++){ a += c * (x[i] - a); b += c * (a - b); x[i] -= .72 * b; } }
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "weave-")), n = Math.round(LENGTH * RATE);
try {
  // the song alone takes most of the time and changes least, so it is kept until its score or the engine does
  const kept = path.join(os.tmpdir(), "weave-" + createHash("sha1").update(score()).update(fs.readFileSync(wasm)).digest("hex").slice(0, 16) + ".wav");
  const sing = async () => { if (fs.existsSync(kept)) return; fs.writeFileSync(path.join(dir, "song.txt"), score()); await verbalize(wasm, dir, ["song"]); fs.copyFileSync(path.join(dir, "song.wav"), kept); };
  const [, voice] = await Promise.all([sing(), voices(wasm, dir, cues)]);
  const [sl, sr] = readWav(kept), L = new Float64Array(n), R = new Float64Array(n); lay(cues, voice, L, R);
  const wl = hall(L, [43.7, 50.3, 57.1, 66.9]), wr = hall(R, [45.1, 52.7, 59.3, 69.7]); let peak = 0; const sum = SHOTS.map(() => [0, 0]); let k0 = 0;
  for (let i = 0; i < n; i++){ const k = gain(i / RATE) * 1.05, a = (sl[i] || 0) * k, b = (sr[i] || 0) * k; while (k0 < SHOTS.length - 1 && i / RATE >= SHOTS[k0].to) k0++; sum[k0][0] += a * a; sum[k0][1] += (L[i] * 1.1 + wl[i] * .5) ** 2;
    const end = Math.min(1, (n - i) / (RATE * 1.2)); L[i] = (a + L[i] * 1.1 + wl[i] * .5) * end; R[i] = (b + R[i] * 1.1 + wr[i] * .5) * end; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); }
  lighten(L); lighten(R); peak = 0; for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const soft = v => Math.tanh(v * 1.3) * .77; const tmp = path.join(dir, "mix.wav"); writeWav(tmp, L.map(soft), R.map(soft)); if (process.argv[3]) fs.copyFileSync(tmp, process.argv[3]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", tmp, "-c:a", "libmp3lame", "-b:a", "160k", OUT]);
  console.log("weave.MP3", LENGTH.toFixed(2) + " s,", cues.length, "cues, peak", peak.toFixed(2));
  // how loud the song and the rest are, shot by shot, in dB
  SHOTS.forEach((s, i) => console.log(s.file.padEnd(24), ...sum[i].map(v => (10 * Math.log10(v / (s.D * RATE))).toFixed(1).padStart(6))));
} finally { fs.rmSync(dir, { recursive:true, force:true }); }
