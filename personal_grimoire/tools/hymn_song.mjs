// The Battle Hymn of the Republic, sung by the Verbalizer: a lead who sings every word of it, a choir that
// joins in the chorus, a bass, a bugle and a field drum. All of them are its voice, saying lines of
// speech sounds, and nothing else is used but an echo of the mix's own and its faders. How each word is
// felt is in hymn_times.mjs too: it sets the wobble of the voice, how it leans into a note, how loud and how bright it is, how much
// of the hall is heard and how far the band draws back.
//
//   node tools/hymn_song.mjs <verbalize.wasm> [mix.wav]     write ../sounds/hymn.MP3 (needs ffmpeg)
//
// tools/voice.mjs says what verbalize.wasm is. When everything is sung is in tools/hymn_times.mjs.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { LINES, BARS, PARTS, LENGTH, L, FINALE, when, vibrato, swing, feelAt } from "./hymn_times.mjs"; import { RATE, steps, voices, lay, hall, readWav, writeWav } from "./voice.mjs";

const wasm = process.argv[2], OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "sounds", "hymn.MP3");
if (!wasm){ console.error("usage: node tools/hymn_song.mjs <verbalize.wasm> [mix.wav]"); process.exit(2); }
const BUS = { lead:[], choir:[], band:[] }; let bus = BUS.lead; const add = (t, note, level, pan, line) => bus.push([+t.toFixed(4), note, level, pan, line]);

/* ---------- words ------------------------------------------------------------------------- *
 * A syllable's vowel begins on its note, and the sounds before it are said while the last one still rings,
 * as singers do. A line is one breath: one string of steps, each a whole number of the engine's 1.4 ms.  */
const VOWEL = /^(EE|IH|EH|AE|AH|OH|OO|UH|AO|RR|UU)$/, LONG = { S:.085, SH:.09, F:.08, TH:.07, H:.055, M:.06, N:.055, NG:.06, L:.055, R:.055, V:.05, Z:.065, ZH:.06, DH:.04, W:.055, Y:.05, T:.045, D:.04, B:.04, G:.045, KK:.05, PP:.045 };
function parts(x){
  const s = x.sounds.split("."), v = s.findIndex(k => VOWEL.test(k)); let e = v + 1; while (e < s.length && VOWEL.test(s[e])) e++;
  return { on:s.slice(0, v), v:s[v], glide:s.slice(v + 1, e), off:s.slice(e) };
}
const lengths = l => l.reduce((n, k) => n + LONG[k], 0);
// `pitch(x)` is the note a part sings for a syllable, in MIDI; `hold` how much of its last note a line keeps
function words(notes, pitch, level, pan, late = 0){
  const p = notes.map(parts), key = pitch(notes[0]), t0 = notes[0].t - lengths(p[0].on), out = ["_ 14 0"]; let u = 10;     // u: engine steps so far
  const say = (k, until, semis) => { let n = Math.round((until - t0) / .0014) + 10 - u; while (n > 0){ const m = n > 121 ? Math.min(121, Math.ceil(n / 2)) : n; out.push(`${k} ${(m * 1.4).toFixed(1)} ${semis}`); u += m; n -= m; } };
  notes.forEach((x, i) => {
    const q = p[i], s = pitch(x) - key, room = x.to - x.t, next = i + 1 < notes.length ? lengths(p[i + 1].on) : .05, tail = lengths(q.off), squeeze = Math.min(1, room * .55 / (next + tail || 1));
    if (!i) for (let k = 0, t = t0; k < q.on.length; k++) say(q.on[k], t += LONG[q.on[k]], s);
    const end = x.to - next * squeeze, close = end - tail * squeeze, glide = q.glide.length ? Math.min(.09 * q.glide.length, (close - x.t) * .4) : 0;
    // a word that means much is leaned into from just below, and a held note wobbles, wider the more it means. The engine's
    // finest step is a quarter of a semitone. A choir wobbles less than one singer, or it would sway
    const by = bus === BUS.lead ? 1 : .5, b = vibrato(x), lean = x.feel.mood !== "w" && x.feel.s > .6 && room > .35 ? .5 * by : 0, edge = close - glide - .05, fine = n => Math.round(n * 4) / 4;
    say(q.v, Math.min(x.t + .04, close - glide), s - lean); if (x.t + .13 < edge) say(q.v, x.t + .13, s);
    if (b){ for (let t = b.from, k = 0; t < edge; t += b.half, k++) say(q.v, t, s + (k % 2 ? -1 : 1) * fine(swing(b, k) * by)); }
    say(q.v, close - glide, s);
    q.glide.forEach((k, j) => say(k, close - glide + glide * (j + 1) / q.glide.length, s));
    let t = close; for (const k of q.off) say(k, t += LONG[k] * squeeze, s);
    if (i + 1 < notes.length) for (const k of p[i + 1].on) say(k, t += LONG[k] * squeeze, pitch(notes[i + 1]) - key);
  });
  // the engine reads at most 82 steps in a line: a long breath is given in parts, each where the one before it leaves off
  if (steps(out.join(";")).length <= 80) return add(t0 - .014 + late, key, level, pan, out.join(" ; "));
  if (notes.length < 2) throw Error("too long a line");
  const cut = Math.ceil(notes.length / 2); words(notes.slice(0, cut), pitch, level, pan, late); words(notes.slice(cut), pitch, level, pan, late);
}

/* ---------- chords -------------------------------------------------------------------------- */
// two to a bar, in semitones from the home note
const C = [0, 4, 7], F = [5, 9, 12], A = [-3, 0, 4], D = [2, 5, 9], G = [-5, -1, 2, 5], HARMONY = [[C, C], [C, C], [F, F], [C, C], [C, C], [C, A], [D, G], [C, C]];
const chordAt = b => { const { part, i } = BARS[b], h = part.kind === "intro" ? HARMONY[4 + i] : part.kind === "break" ? [[C, C], [C, G]][i] : part.kind === "end" ? [C, C] : HARMONY[i]; return h; };
const under = (x, by) => { const h = chordAt(x.bar)[x.beat < 2 ? 0 : 1].map(n => ((n % 12) + 12) % 12); for (let n = x.pitch - by; ; n--) if (h.includes(((n % 12) + 12) % 12)) return n; };
const root = x => { let n = chordAt(x.bar)[x.beat < 2 ? 0 : 1][0]; while (n > -8) n -= 12; return n; };

for (const l of LINES){
  const home = l.part.home, chorus = l.kind === "chorus", last = l.v === 4; bus = BUS.lead;
  words(l.notes, x => home + x.pitch, chorus ? .8 : 1, 0);
  if (!chorus) continue; bus = BUS.choir;
  // more of them come along each time, as they do on the page
  words(l.notes, x => home + under(x, 3), .46 + .03 * l.v, -.5, .012);
  if (l.v > 0) words(l.notes, x => home + root(x), .5, .45, .008);
  if (l.v > 1) words(l.notes, x => home + 12 + x.pitch, .3 + .03 * l.v, .35, .016);
  if (last) words(l.notes, x => home + 12 + under(x, 3), .3, -.35, .02);
}

/* ---------- the band ------------------------------------------------------------------------- */
bus = BUS.band;
const hold = (t, s, n, level, pan, v, start = "H 50") => { const k = Math.max(1, Math.round((s - .08) / .12)); add(t, n, level, pan, `_ 10 0 ; ${start} ; ` + Array.from({ length:k }, (_, i) => `${v} ${Math.round((s - .08) * 1000 / k)} ${i > 2 ? (i % 2 ? .25 : -.25) : 0}`).join(" ; ")); };
const kick = (t, l = .5) => add(t, 28, l, 0, `B 14 4 ; UH 60 -4 ; OO 70 -8`), snare = (t, l = .3) => add(t, 52, l, .15, `T 14 ; S 34 ; SH 40`), tap = (t, l = .14) => add(t, 55, l, .2, `T 12 ; S 18`);
const crash = (t, l = .34) => add(t, 57, l, -.2, `T 14 ; S 160 ; SH 300 ; S 340 ; F 400`), toot = (t, s, n, l = .4, pan = -.25) => hold(t, s, n, l, pan, "OO", "T 20");
const roll = (a, b, l0, l1) => { for (let t = a; t < b - .03; t += .075) tap(t, l0 + (l1 - l0) * (t - a) / (b - a)); };
BARS.forEach(({ part, i, q }, b) => {
  const T = x => when(b, x), quiet = part.kind === "verse" && part.v === 4, home = part.home, [h0, h1] = chordAt(b);
  if (part.kind === "end") return;
  // the field drum: a step on one and three, an answer on two and four
  if (!quiet){
    kick(T(0)); kick(T(2), .42); [1, 3].forEach(x => snare(T(x), part.kind === "chorus" ? .34 : .24)); [L, 1 + L, 2 + L, 3 + L].forEach((x, k) => (k % 2 || part.kind !== "verse") && tap(T(x)));
    if (part.kind === "intro" || part.kind === "break" || i % 4 === 3) [3 + 1 / 3].forEach(x => tap(T(x), .2));
  } else { kick(T(0), .3); if (i === 7) roll(T(0), T(4), .04, .4); }
  if (part.kind === "chorus" && (i === 0 || i === 4)) crash(T(0));
  // the bass walks: the root, and the fifth under it
  const low = n => { while (home + n > 45) n -= 12; return home + n; };
  if (!(part.kind === "intro" && i < 2)) if (quiet) hold(T(0), 3.7 * q, low(h0[0]), .3, 0, "OO", "M 60"); else { hold(T(0), .8 * q, low(h0[0]), .5, .1, "UH", "D 20"); hold(T(2), .8 * q, low(h1[0] === h0[0] ? h1[0] + 7 : h1[0]), .46, .1, "UH", "D 20"); }
  // the choir: chops from the second verse on, a hum under the last
  if (part.kind === "verse" && part.v > 0){
    const near = n => { while (n > 5) n -= 12; while (n < -7) n += 12; return home + n; };
    if (quiet) [h0, h1].forEach((h, k) => (k && h === h0) || h.slice(0, 3).forEach((n, j) => hold(T(2 * k), (h0 === h1 ? 3.8 : 1.9) * q, near(n), .17, [-.6, 0, .6][j], j ? "OO" : "OH", "M 80")));
    else [1, 3].forEach((x, k) => (k ? h1 : h0).slice(0, 3).forEach((n, j) => add(T(x), near(n), .11, [-.6, 0, .6][j], `_ 8 0 ; PP 16 ; AH 70 ; AH 50`)));
  }
});
// the bugle: the end of the tune to begin with, and a call between the verses
const at = p => BARS.findIndex(b => b.part === p);
{ const b = at(PARTS[0]) + 2, q = BARS[b].q; toot(when(b, -1), .9 * q, 58); [[0, 2], [1, 2], [2, 0], [3, -1]].forEach(([x, n]) => { toot(when(b, x), .9 * q, 58 + n); toot(when(b, x), .9 * q, 58 + n - (n < 0 ? 4 : n ? 5 : 3), .26, .3); }); toot(when(b + 1, 0), 2.4 * q, 58); toot(when(b + 1, 0), 2.4 * q, 54 + 0, .26, .3); }
for (const p of PARTS.filter(p => p.kind === "break")){ const b = at(p), q = BARS[b].q;
  [[0, -5, .6], [L, -5, .3], [1, 0, .9], [2, -5, .6], [2 + L, 0, .3], [3, 4, .95]].forEach(([x, n, s]) => { toot(when(b, x), s * q, 58 + n, .4); if (p.v > 1) toot(when(b, x), s * q, 58 + (n === 0 ? -5 : n === 4 ? 0 : -8), .25, .3); });
  toot(when(b + 1, 0), 1.9 * q, 62, .34); toot(when(b + 1, 0), 1.9 * q, 58, .24, .3); }
// "He has sounded forth the trumpet": and it has
{ const l = LINES.find(l => l.kind === "verse" && l.v === 4 - 1 && l.n === 0), x = l.notes.find(n => n.text === "trum"), q = BARS[x.bar].q; [[0, 0, .3], [1 / 3, 4, .3], [L, 7, .3], [1, 12, 1.6]].forEach(([d, n, s]) => toot(x.t + d * q, s * q, 58 + n, .22, .6)); }
// what a few words call up. A heart beats under "hearts of men" and "died to make men holy", and there is nothing else there
const word = (v, n, text) => LINES.find(l => l.kind === "verse" && l.v === v && l.n === n).notes.find(x => x.text.startsWith(text));
bus = BUS.lead; const beat = (t, l) => { add(t, 31, l, 0, "B 14 2 ; OO 60 -2 ; OO 60 -5"); add(t + .25, 29, l * .7, 0, "B 14 2 ; OO 60 -2 ; OO 70 -5"); };
{ const h = word(3, 1, "hearts"); beat(h.t, .22); beat(h.t + 1.2, .18); const d = word(4, 2, "died"), q = BARS[d.bar].q; for (let k = 0; k < 4; k++) beat(d.t + k * 2 * q, .25 - .02 * k); }
// something growls under wrath, the sword and the judgment, and the lightning cracks
bus = BUS.choir;
for (const [x, l, s] of [[word(0, 1, "wrath"), .42, .95], [word(0, 2, "sword"), .46, .9], [word(2, 2, "crush"), .34, .5], [word(3, 1, "judg"), .36, .95]]){ hold(x.t, s, 34, l, -.3, "RR", "G 30"); hold(x.t, s, 41, l * .7, .3, "RR", "G 30"); }
{ const x = word(0, 2, "light"); crash(x.t, .42); kick(x.t, .6); }
// the choir comes in under "let us die", and opens on "free"
{ const x = word(4, 2, "let"), f = word(4, 2, "free"), s = f.to - f.t + .3; [[0, .07], [1, .1], [2, .14]].forEach(([k, l]) => { const a = x.t + k * (f.t - x.t) / 3; [46, 53, 58, 62].forEach((n, i) => hold(a, (f.t - x.t) / 3 + .06, n, l, [-.6, .5, -.3, .6][i], "OO", "M 40")); });
  [46, 53, 58, 62, 65, 70].forEach((n, i) => hold(f.t, s, n, .2 - .015 * i, [-.2, .5, -.6, .6, -.4, .3][i], "AH", "H 30")); }
bus = BUS.band;
// the last chord
{ const end = LINES.at(-1).notes.at(-1), T = end.t, s = 4.4; crash(T, .5); kick(T, .8); roll(T, T + 2.6, .22, .05); [[36, .5], [48, .4], [55, .3], [60, .3], [64, .26], [67, .26], [72, .24], [76, .16]].forEach(([n, l], i) => hold(T + .01 * i, s, n, l, Math.sin(i * 2.4) * .7, i < 2 ? "OH" : "AO", "H 40"));
  [60, 64, 67, 72].forEach((n, i) => toot(T + FINALE[i], i < 3 ? .24 : 1.6, n, i < 3 ? .26 : .3)); }

/* ---------- the mix ---------------------------------------------------------------------------- */
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "hymn-")), n = Math.round(LENGTH * RATE);
try {
  const cues = Object.values(BUS).flat(), voice = await voices(wasm, dir, cues), Lf = new Float64Array(n), Rt = new Float64Array(n), sendL = new Float64Array(n), sendR = new Float64Array(n), dB = x => 10 ** (x / 20);
  // the faders: awe is quieter, softer in tone and further into the hall, and the band draws back from it; glory is loud and
  // bright; wrath is close, dry and hard
  const FADE = {
    lead:f => ({ gain:dB(-1.6 + .6 * f.a + 4.2 * f.g + 3 * f.w), high:dB(-3 * f.a + 3.5 * f.g + 4.5 * f.w), drive:.75 * f.w + .15 * f.g, wet:.32 * (1 + 1.5 * f.a + .5 * f.g - .6 * f.w) }),
    choir:f => ({ gain:dB(-1.5 + 4 * f.g + 1.5 * f.w), high:dB(2 * f.g), drive:0, wet:.32 * (1.2 + .8 * f.a + .5 * f.g) }),
    band:f => ({ gain:dB(-8 * f.a + 1.5 * f.g + 2 * f.w), high:dB(-2 * f.a), drive:0, wet:.32 }) };
  for (const [name, list] of Object.entries(BUS)){
    const l = new Float64Array(n), r = new Float64Array(n); lay(list, voice, l, r); let lowL = 0, lowR = 0; const c = 1 - Math.exp(-2 * Math.PI * 1900 / RATE);
    let was = FADE[name](feelAt(0)), to = was; const STEP = 256;
    for (let i = 0; i < n; i++){ if (i % STEP === 0){ was = to; to = FADE[name](feelAt((i + STEP) / RATE)); } const u = i % STEP / STEP, at = k => was[k] + (to[k] - was[k]) * u, gain = at("gain"), high = at("high"), drive = at("drive"), wet = at("wet");
      lowL += c * (l[i] - lowL); lowR += c * (r[i] - lowR); const tone = (x, low) => { const y = (low + (x - low) * high) * gain; return y + drive * (Math.tanh(y * 4) / 3 - y * .6); };
      const a = tone(l[i], lowL), b = tone(r[i], lowR); Lf[i] += a; Rt[i] += b; sendL[i] += a * wet; sendR[i] += b * wet; } }
  const wl = hall(sendL, [43.7, 50.3, 57.1, 66.9]), wr = hall(sendR, [45.1, 52.7, 59.3, 69.7]); let peak = 0;
  for (let i = 0; i < n; i++){ const end = Math.min(1, (n - i) / (RATE * 1.4)); Lf[i] = (Lf[i] + wl[i]) * end; Rt[i] = (Rt[i] + wr[i]) * end; peak = Math.max(peak, Math.abs(Lf[i]), Math.abs(Rt[i])); }
  const soft = v => Math.tanh(v * 1.28) * .84, tmp = path.join(dir, "mix.wav"); writeWav(tmp, Lf.map(soft), Rt.map(soft)); if (process.argv[3]) fs.copyFileSync(tmp, process.argv[3]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", tmp, "-c:a", "libmp3lame", "-b:a", "160k", OUT]);
  console.log("hymn.MP3", LENGTH.toFixed(2) + " s,", cues.length, "cues, peak", peak.toFixed(2));
} finally { fs.rmSync(dir, { recursive:true, force:true }); }
