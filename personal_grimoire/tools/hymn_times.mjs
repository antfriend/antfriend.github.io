// The Battle Hymn of the Republic: its words, syllable by syllable, and when each one is sung. The song
// (tools/hymn_song.mjs), the records (tools/hymn_records.mjs) and the toon (toot_toot_toons/globe.js) keep to this, which is why
// the bouncing eyeball lands on the syllable that is heard. Times are in seconds.
//
// The words are Julia Ward Howe's, as The Atlantic Monthly printed them in February 1862, with the chorus
// everybody sings to them. The tune is older: the camp-meeting song that became "John Brown's Body".
//
// A line is [words, sounds]. In the words "-" parts syllables, "=" does too and is printed as a hyphen, "|" is a bar line
// and "/" where the page breaks the line. The sounds are the Verbalizer's (tools/voice.mjs), one group for each syllable.
const GLORY = ["Glo-ry, glo-ry, hal-le-|lu-jah!", "G.L.AO R.EE G.L.AO R.EE H.AE L.EH L.OO Y.AH"];
const on = (word, sounds) => [word + "| truth is march-ing| on.", sounds + " T.R.OO.TH IH.Z M.AH.R.T SH.IH.NG AO.N"];
export const CHORUS = [GLORY, GLORY, GLORY, on("His", "H.IH.Z")];
export const VERSES = [
  [["Mine| eyes have seen the glo-ry/ of the| com-ing of the Lord:", "M.AH.IH.N AH.IH.Z H.AE.V S.EE.N DH.UH G.L.AO R.EE UH.V DH.UH KK.UH M.IH.NG UH.V DH.UH L.AO.R.D"],
   ["He is| tram-pling out the vin-tage/ where the| grapes of wrath are stored;", "H.EE IH.Z T.R.AE.M PP.L.IH.NG AH.OO.T DH.UH V.IH.N T.IH.D.ZH W.EH.R DH.UH G.R.EH.IH.PP.S UH.V R.AE.TH AH.R S.T.AO.R.D"],
   ["He hath| loosed the fate-ful light-ning/ of His| ter-ri-ble swift sword:", "H.EE H.AE.TH L.OO.S.T DH.UH F.EH.IH.T F.UU.L L.AH.IH.T N.IH.NG UH.V H.IH.Z T.EH R.IH B.UH.L S.W.IH.F.T S.AO.R.D"],
   on("His", "H.IH.Z")],
  [["I have| seen Him in the watch=fires/ of a| hun-dred cir-cling camps,", "AH.IH H.AE.V S.EE.N H.IH.M IH.N DH.UH W.AO.T.SH F.AH.IH.RR.Z UH.V UH H.UH.N D.R.EH.D S.RR KK.L.IH.NG KK.AE.M.PP.S"],
   ["They have| build-ed Him an al-tar/ in the| eve-ning dews and damps;", "DH.EH.IH H.AE.V B.IH.L D.EH.D H.IH.M AE.N AO.L T.RR IH.N DH.UH EE.V N.IH.NG D.OO.Z AE.N.D D.AE.M.PP.S"],
   ["I can| read His right-eous sen-tence/ by the| dim and flar-ing lamps:", "AH.IH KK.AE.N R.EE.D H.IH.Z R.AH.IH T.SH.UH.S S.EH.N T.EH.N.S B.AH.IH DH.UH D.IH.M AE.N.D F.L.EH R.IH.NG L.AE.M.PP.S"],
   ["His| day is march-ing| on.", "H.IH.Z D.EH.IH IH.Z M.AH.R.T SH.IH.NG AO.N"]],
  [["I have| read a fi-ery gos-pel/ writ in| bur-nished rows of steel:", "AH.IH H.AE.V R.EH.D UH F.AH.IH R.EE G.AO.S PP.UH.L R.IH.T IH.N B.RR N.IH.SH.T R.OH.Z UH.V S.T.EE.L"],
   ["“As ye| deal with my con-tem-ners,/ so with| you my grace shall deal;", "AE.Z Y.EE D.EE.L W.IH.TH M.AH.IH KK.UH.N T.EH.M N.RR.Z S.OH W.IH.TH Y.OO M.AH.IH G.R.EH.IH.S SH.AE.L D.EE.L"],
   ["Let the| He-ro, born of wom-an,/ crush the| ser-pent with his heel,", "L.EH.T DH.UH H.EE R.OH B.AO.R.N UH.V W.UU M.UH.N KK.R.UH.SH DH.UH S.RR PP.EH.N.T W.IH.TH H.IH.Z H.EE.L"],
   ["Since| God is march-ing| on.”", "S.IH.N.S G.AO.D IH.Z M.AH.R.T SH.IH.NG AO.N"]],
  [["He has| sound-ed forth the trum-pet/ that shall| nev-er call re-treat;", "H.EE H.AE.Z S.AH.OO.N D.EH.D F.AO.R.TH DH.UH T.R.UH.M PP.EH.T DH.AE.T SH.AE.L N.EH V.RR KK.AO.L R.EE T.R.EE.T"],
   ["He is| sift-ing out the hearts of men/ be-|fore His judg-ment=seat:", "H.EE IH.Z S.IH.F T.IH.NG AH.OO.T DH.UH H.AH.R.T.S UH.V M.EH.N B.EE F.AO.R H.IH.Z D.ZH.UH.D.ZH M.EH.N.T S.EE.T"],
   ["Oh, be| swift, my soul, to an-swer Him!/ be| ju-bi-lant, my feet!", "OH B.EE S.W.IH.F.T M.AH.IH S.OH.L T.OO AE.N S.RR H.IH.M B.EE D.ZH.OO B.IH L.EH.N.T M.AH.IH F.EE.T"],
   ["Our| God is march-ing| on.", "AH.OO.R G.AO.D IH.Z M.AH.R.T SH.IH.NG AO.N"]],
  [["In the| beau-ty of the lil-ies/ Christ was| born a-cross the sea,", "IH.N DH.UH B.Y.OO T.EE UH.V DH.UH L.IH L.EE.Z KK.R.AH.IH.S.T W.UH.Z B.AO.R.N UH KK.R.AO.S DH.UH S.EE"],
   ["With a| glo-ry in His bos-om/ that trans-|fig-ures you and me:", "W.IH.TH UH G.L.AO R.EE IH.N H.IH.Z B.UU Z.UH.M DH.AE.T T.R.AE.N.S F.IH.G Y.RR.Z Y.OO AE.N.D M.EE"],
   ["As He| died to make men ho-ly,/ let us| die to make men free,", "AE.Z H.EE D.AH.IH.D T.OO M.EH.IH.KK M.EH.N H.OH L.EE L.EH.T UH.S D.AH.IH T.OO M.EH.IH.KK M.EH.N F.R.EE"],
   ["While| God is march-ing| on.", "W.AH.IH.L G.AO.D IH.Z M.AH.R.T SH.IH.NG AO.N"]],
];

/* ---------- the bars ---------------------------------------------------------------- */
// what is sung in them (verse and chorus have eight each), how fast, and the note the tune comes home to
export const PARTS = [{ kind:"intro", bpm:Array(4).fill(100), home:58 }];
for (let v = 0; v < 5; v++){
  const last = v === 4;
  PARTS.push({ kind:"verse", v, bpm:Array(8).fill(last ? 84 : 100), home:58 });
  PARTS.push({ kind:"chorus", v, bpm:last ? [96, 96, 96, 96, 96, 92, 76, 66] : Array(8).fill(100), home:last ? 60 : 58 });
  PARTS.push(last ? { kind:"end", bpm:[66], home:60 } : { kind:"break", v, bpm:v === 3 ? [100, 88] : [100, 100], home:58 });
}
const LEAD_IN = .24, TAIL = 1.9;
let clock = LEAD_IN;
for (const p of PARTS){ p.bars = p.bpm.map(q => { const b = { t:clock, q:60 / q }; clock += 240 / q; return b; }); p.end = clock; }
export const LENGTH = +(clock + TAIL).toFixed(3);
export const BARS = PARTS.flatMap(p => p.bars.map((b, i) => ({ ...b, part:p, i })));
const first = p => BARS.findIndex(b => b.part === p);
// a moment: a bar of the song and a beat in it, which may be before the bar begins. Quick notes lean: long, short
export const L = 2 / 3;
export const when = (bar, beat) => { while (beat < 0) beat += 4, bar--; while (beat >= 4) beat -= 4, bar++; const b = BARS[bar]; return b.t + beat * b.q; };

/* ---------- the tune ------------------------------------------------------------------- */
// semitones from the home note: the notes before the bar line, then the two bars
const UP = [-5, -5, -5, -7, -8, -5, 0, 2, 4, 4, 4, 2, 0], DOWN = [-3, -3, -3, -1, 0, -1, 0, -3, -5, -3, -5, -8, -5], HOME = [2, 2, 0, -1, 0];
const VERSE = [[[-5, -5], UP], [[0, -1], DOWN], [[-5, -5], UP], [[0], HOME]];
const REFRAIN = [[[], [-5, -7, -8, -5, 0, 2, 4, 0]], [[], [-3, -1, 0, -1, 0, -3, -5, -8]], [[], [-5, -7, -8, -5, 0, 2, 4, 0]], [[0], HOME]];
const EIGHT = [0, L, 1, 1 + L, 2, 2 + L, 3, 3 + L], FIVE = [0, L, 1, 1 + L, 2], GLO = [0, 1 + L, 2, 2 + L, 3, 3 + L], RHYTHM = { 8:EIGHT, 6:GLO, 5:FIVE, 4:[0, 1, 2, 3], 2:[0, 2], 1:[0] };

/* A line, sung: { rows:[text of each row], notes:[{ text, sounds, row, gap, t, to, pitch, beats }] }. `gap`: a space comes before it. */
function sing([words, sounds], [[...pick], tune], bar, n){
  const bars = words.split("|"), said = sounds.split(" "), notes = []; let row = 0, k = 0;
  bars.forEach((part, j) => {
    const tokens = [...part.matchAll(/(\/?)(\s*)([^\s\-=/]+)(=?)/g)], pickup = j === 0 && (n === 3 || pick.length > 0);
    const at = pickup ? (n === 3 ? [-1] : tokens.length === 1 ? [-1 + L] : [-1, -1 + L]) : RHYTHM[tokens.length], b = bar + (pickup ? 0 : j - (pick.length ? 1 : 0));
    if (!at) throw Error("no rhythm for " + part);
    tokens.forEach((m, i) => { if (m[1]) row++; notes.push({ text:m[3] + (m[4] && "-"), row, gap:!!m[2] && notes.length > 0 && !m[1], bar:b, beat:at[i], t:when(b, at[i]), pitch:pickup ? pick[pick.length - tokens.length + i] : tune[k++] }); });
  });
  if (said.length !== notes.length || k !== tune.length) throw Error(`${words}: ${notes.length} syllables, ${said.length} sounds, ${k} of ${tune.length} notes`);
  notes.forEach((x, i) => { x.sounds = said[i]; });
  return notes;
}
export const LINES = [];
for (const p of PARTS) if (p.v !== undefined && p.kind !== "break"){
  const b0 = first(p), words = p.kind === "verse" ? VERSES[p.v] : CHORUS, tune = p.kind === "verse" ? VERSE : REFRAIN;
  words.forEach((w, n) => LINES.push({ part:p, kind:p.kind, v:p.v, n, notes:sing(w, tune[n], b0 + 2 * n, n) }));
}
// a note is held until the next, and the last of a line for as long as the tune has it
LINES.forEach(l => l.notes.forEach((x, i) => { const next = l.notes[i + 1]; x.to = next ? next.t : when(x.bar, x.beat + (l.n === 3 ? (l.kind === "chorus" && l.v === 4 ? 6 : 3) : l.kind === "chorus" ? (l.n === 2 ? 1 : 2) : 1)); }));

/* ---------- the feeling --------------------------------------------------------------------- *
 * How much each syllable means, 1 to 9, and in what mood, which holds until the next letter: a is awe, hushed and
 * tender; g is glory, open and strong; w is wrath, and whatever is too bright to look at. The song sings by this and Dot's eye
 * shows it. The most is kept for "died", "free" and the last "God", "truth" and "on".                          */
const VERSE_FEEL = [
  ["a23242 g65 a3254337", "w225432432243845", "w225243742275478", "g464546"],
  ["a224522 w56 a2132323", "a223352642243423", "a2234 g6554 a2252 w645", "g474546"],
  ["w223265542243325", "w22423464 a2253845", "g2264 a5254 w7365337", "g485546"],
  ["g235452753374546", "a22332273623 w3755", "a52 g43 a83436 g376647", "g585657"],
  ["a326422437363436", "a226434643575848", "a35944586 g4585569", "g696769"],
];
const CHORUS_FEEL = ["g63434365", "g53333354", "g74545486", "g585657"], GROWS = [.72, .8, .86, .95, 1.15];
const heed = (notes, score, by = 1) => { let mood = "a", k = 0; for (const c of score.replace(/ /g, "")) if (/\d/.test(c)){ if (!notes[k]) break; notes[k++].feel = { mood, s:Math.min(1, (c / 9) ** 1.3 * by) }; } else mood = c; if (k !== notes.length || score.replace(/\D/g, "").length !== k) throw Error("the feeling does not fit: " + score); };
for (const l of LINES) heed(l.notes, (l.kind === "verse" ? VERSE_FEEL[l.v] : CHORUS_FEEL)[l.n], l.kind === "verse" ? 1 : GROWS[l.v]);
/* The wobble of a held note: from when, how long half a turn of it is, and how far it goes at most, in semitones. The more
   a note means the sooner it comes and the wider it grows: slow in awe, quick in glory, and tight in wrath. */
export function vibrato(x){
  const { mood, s } = x.feel, room = x.to - x.t, half = { a:.1, g:.09, w:.074 }[mood], depth = { a:.2 + .75 * s, g:.2 + .85 * s, w:.15 + .4 * s }[mood];
  return room > .5 || (s > .55 && room > .35) ? { from:x.t + (room > .5 ? .34 - .16 * s : .16), half, depth, to:x.to } : null;
}
export const swing = (b, k) => b.depth * Math.min(1, (k + 1.5) / 5);       // how wide its k-th half turn is
export const plain = l => l.replace(/[|\/-]/g, "").replace(/=/g, "-").replace(/\s+/g, " ").trim();

/* ---------- the globe -------------------------------------------------------------------- *
 * Each row of the words is a record, named by what it says: a verse goes down a meridian, from side to side, and there is one
 * chorus, which the song comes back to. A ROW is one singing of one: { id, title, place, notes, block }.   */
export const SONG = [66, -40], WORDS = [66, -95], DOT = [66, 15], TITLE = "Battle Hymn of the Republic";
const MERIDIAN = [-150, -95, -40, 15, 70], STEP = 9, SWAY = [-7, 7];
export const ROWS = [];
{ let block = "", k = 0;
  for (const l of LINES){
    const b = l.kind + l.v; if (b !== block){ block = b; k = 0; }
    for (let r = 0; r <= l.notes.at(-1).row; r++, k++){
      const notes = l.notes.filter(n => n.row === r); let title = "";
      for (const n of notes){ if (title && n.gap) title += " "; n.from = title.length; title += n.text; }
      ROWS.push({ id:`${l.kind === "verse" ? "v" + (l.v + 1) : "c" + (l.v + 1)}_${k + 1}`, kind:l.kind, v:l.v, block, title, nth:k, place:l.kind === "verse" ? [50 - STEP * k, MERIDIAN[l.v] + SWAY[k % 2]] : [-16 - STEP * k, -40 + SWAY[k % 2]], notes });
    }
  } }
// the title is sung by nobody, but it has its beats: the first eight to begin with, and the bugle's last four notes
export const FINALE = [2.6, 2.88, 3.16, 3.44];
const heads = ["Bat", "tle", "Hymn", "of", "the", "Re", "pub", "lic"], froms = [0, 3, 7, 12, 15, 19, 21, 24], LAST = LINES.at(-1).notes.at(-1).t;
const titled = (id, ks, ts) => ({ id, kind:"title", block:id, title:TITLE, place:SONG, notes:ks.map((k, i) => ({ text:heads[k], from:froms[k], t:ts[i], to:ts[i + 1] ?? ts[i] + .6 })) });
ROWS.unshift(titled("title", [0, 1, 2, 3, 4, 5, 6, 7], [0, 1, 2, 3, 4, 5, 6, 7].map(k => when(0, k))));
ROWS.push(titled("finis", [4, 5, 6, 7], FINALE.map(x => LAST + x)));
/* What is read at one glance: PHRASES of about four syllables, { row, notes, from, to } in letters of the row, parted
   between words, rather at a comma and not after a small word. `leaves` and `there`: when the globe sets out for it, and has it in the middle. */
export const PHRASES = [];
for (const r of ROWS){
  const N = r.notes, parts = r.kind === "title" ? (N.length > 4 ? 2 : 1) : Math.max(1, Math.round(N.length / 4)), cuts = [0];
  for (let p = 1; p < parts; p++){ const want = N.length * p / parts; let best = null, least = 1e9; N.forEach((n, i) => { if (i <= cuts.at(-1) || r.title[n.from - 1] !== " ") return; const cost = Math.abs(i - want) - (/[,:;]/.test(r.title[n.from - 2]) ? 1.1 : 0) + (/(^| )(of|the|a|to|in|with|my)$/i.test(r.title.slice(0, n.from - 1)) ? 1.05 : 0); if (cost < least){ least = cost; best = i; } }); cuts.push(best); }
  cuts.forEach((c, i) => { const notes = N.slice(c, cuts[i + 1]); PHRASES.push({ row:r, notes, from:i ? notes[0].from : 0, to:notes.at(-1).from + notes.at(-1).text.length }); });
}
// when the globe sets out for each row, and when it is there
ROWS.forEach((r, i) => { const was = ROWS[i - 1], t = r.notes[0].t; if (!was){ r.leaves = r.there = 0; return; } const held = was.notes.at(-1).t;
  if (was.block === r.block){ r.leaves = t - .5; r.there = t + .12; } else { r.travel = true; r.there = t - .2; r.leaves = Math.max(held + .5, r.there - 4); } });
PHRASES.forEach((p, i) => { const was = PHRASES[i - 1], t = p.notes[0].t; p.travel = !!p.row.travel && p.notes[0] === p.row.notes[0];
  if (!was) p.leaves = p.there = 0; else if (p.travel){ p.leaves = p.row.leaves; p.there = p.row.there; } else { const far = p.row !== was.row ? .07 : 0; p.leaves = Math.max(t - .36 - far, was.there); p.there = t + .12 - far; } });

/* The feeling at any moment, { a, g, w }, each 0 to 1: it comes up quickly, just ahead of the word, and leaves slowly.
   `quiver` is the wobble that is being sung, in semitones.                                          */
heed(ROWS[0].notes, "a22334445"); heed(ROWS.at(-1).notes, "g7778");
const FELT = [], FPS = 60, SUNG = ROWS.flatMap(r => r.notes);
{ const now = { a:0, g:0, w:0 }; let i = -1;
  for (let f = 0; f <= LENGTH * FPS + 1; f++){ const t = f / FPS + .14; while (SUNG[i + 1] && SUNG[i + 1].t <= t) i++; const x = SUNG[i], on = x && t < x.to + .14;
    for (const m of "agw"){ const want = on && x.feel.mood === m ? x.feel.s : 0; now[m] += (want - now[m]) * (1 - Math.exp(-1 / FPS / (want > now[m] ? .075 : on && x.feel.mood !== m ? .28 : .7))); } FELT.push({ ...now }); } }
export function feelAt(t){
  const f = Math.min(FELT.length - 1.001, Math.max(0, t * FPS)), p = FELT[Math.floor(f)], q = FELT[Math.floor(f) + 1], u = f % 1, out = {}; for (const m of "agw") out[m] = p[m] + (q[m] - p[m]) * u;
  let lo = 0, hi = SUNG.length - 1; while (lo < hi){ const m = (lo + hi + 1) >> 1; if (SUNG[m].t <= t) lo = m; else hi = m - 1; }
  const x = SUNG[lo], b = x.pitch !== undefined && t < x.to && vibrato(x), k = b ? (t - b.from) / b.half : -1;
  out.quiver = k > 0 ? swing(b, k) * Math.cos(Math.PI * k) * Math.min(1, k * 2, (x.to - t) / .08) : 0; return out;
}
