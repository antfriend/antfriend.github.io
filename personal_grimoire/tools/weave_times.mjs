// When everything in WEAVE happens: its ten rounds of eight bars, and the seventeen shots that act them.
// The song (tools/weave_song.mjs), the drawings (tools/weave_stage.mjs) and the records
// (tools/songs_records.md) all keep to this. Times are in seconds.
//   sheet, groove   WEAVE's chord sheet and groove, by number and name    bpm  one tempo, or one for each bar
//   set             the template's other lines, made 60 ms before the round's first note
const slow = [66, 66, 64, 62, 60, 56, 50, 42];
export const ROUNDS = [
  { name:"Star", sheet:"QUILT", chords:5, groove:"BRAID", bpm:66, set:["template lead 3", "template echo 7"] },
  { name:"Down", sheet:"WARP", chords:0, groove:"THREAD", bpm:66, set:["template lead 2"] },
  { name:"Looking up", sheet:"WEFT", chords:1, groove:"BRAID", bpm:66, set:["template lead 1"] },
  { name:"The rising", sheet:"SHUTTLE", chords:2, groove:"KNOT", bpm:80, set:["template lead 2", "template echo 5"] },
  { name:"The moon", sheet:"SKEIN", chords:4, groove:"SWAY", bpm:72, set:["template lead 3"] },
  { name:"The snapshot", sheet:"WARP", chords:0, groove:"THREAD", bpm:60, set:["template lead 2", "template echo 7"] },
  { name:"The giant", sheet:"LOOM", chords:3, groove:"SWAY", bpm:72, set:["template key 11", "template lead 1"] },
  { name:"The laboratory", sheet:"QUILT", chords:5, groove:"LACE", bpm:76, set:["template lead 3", "template echo 4"] },
  { name:"The record", sheet:"SKEIN", chords:4, groove:"BRAID", bpm:66, set:["template key 9", "template lead 1", "template echo 6"] },
  { name:"Into the eye", sheet:"QUILT", chords:5, groove:"THREAD", bpm:slow, set:["template lead 3", "template echo 7"] },
];
export const LEAD_IN = .24, TAIL = 2.6;
let at = LEAD_IN;
for (const r of ROUNDS){ r.bars = []; for (let b = 0; b < 8; b++){ r.bars.push(at); at += 240 / (Array.isArray(r.bpm) ? r.bpm[b] : r.bpm); } r.end = at; }
export const LENGTH = at + TAIL;

// [name, round, first bar, bars, where it is on the globe, seconds the globe takes to turn to it (0 is no turn: the picture goes on)]
export const SHOTS = [
  ["star", 0, 0, 4, [-16, -110], 0], ["pulling-back", 0, 4, 4, [-23, -105], 0],
  ["down", 1, 0, 4, [-34, -100], 0], ["leviathan", 1, 4, 4, [-50, -92], 1.4],
  ["through-the-water", 2, 0, 4, [-42, -78], 1.4], ["longing", 2, 4, 4, [-54, -70], 1.4],
  ["the-rising", 3, 0, 4, [-42, -60], 1.2], ["atop-the-waves", 3, 4, 4, [-28, -54], 1.2],
  ["the-crater", 4, 0, 4, [-14, -44], 1.4], ["astonishment", 4, 4, 4, [-21, -32], 1.4],
  ["the-snapshot", 5, 0, 4, [-33, -26], 1.4], ["down-the-tube", 5, 4, 4, [-17, -19], 1.4],
  ["the-giant-robot", 6, 0, 4, [-26, -8], 1.4], ["the-laboratory", 6, 4, 4, [-36, -2], 1.4],
  ["the-homunculus", 7, 0, 8, [-23, 6], 1.2], ["the-record", 8, 0, 8, [-36, 12], 1.4],
  ["into-the-eye", 9, 0, 8, [-47, 20], 0],
].map(([name, round, bar, bars, place, turn], i, all) => {
  const r = ROUNDS[round], from = i ? r.bars[bar] : 0, to = i === all.length - 1 ? LENGTH : r.bars[bar + bars] ?? r.end;
  return { n:i + 1, name, file:String(i + 1).padStart(2, "0") + "-" + name, round, bar, bars, place, turn, from, to, D:+(to - from).toFixed(3) };
});
const S = name => SHOTS.find(s => s.name === name);
// moments the sounds and the drawings share, in seconds from the start of their shot
export const CUE = {
  opens:3.6,                                        // the Leviathan's lid (leviathan)
  breach:.45,                                       // it breaks the surface (atop-the-waves)
  stages:[1.7, 4.2, 6.7],                           // the telescope's three pulls (the-crater)
  sees:6.7,                                         // it sees (astonishment)
  click:8, blink:8.12,                              // the camera, and the blink (the-snapshot)
  slides:[1.2, 3.6, 6],                             // the tube closing (down-the-tube)
  home:2.6, lit:3.4,                                // the eye locks into the head, and lights (the-giant-robot)
  writes:4.2,                                       // the pen (the-laboratory)
  says:.9, plays:12.63,                             // the sentence, and the little Verbalizer (the-homunculus)
  spins:1.8, finds:10.9, opens2:15.2, enters:22,    // the globe turns, stops on the record, comes near, and the picture fills (the-record)
  twinkle:4.2,                                      // the Star in the eye (into-the-eye)
};
export const when = (name, t = 0) => S(name).from + t;

/* The score, as host/verbalize.c reads it. Each change is made 60 ms before the bar it is for. */
export function score(){
  const out = ["wait " + LEAD_IN * 1000]; let t = Math.round(LEAD_IN * 1000);
  const to = x => { const w = Math.round(x * 1000) - t; if (w > 0){ out.push("wait " + w); t += w; } };
  ROUNDS.forEach((r, i) => {
    if (i) to(r.bars[0] - .06);
    out.push("", `# ${i + 1}. ${r.name}: ${r.sheet}, ${r.groove}`); if (!i) out.push("template weave");
    out.push("template chords " + r.chords, "template groove " + ["THREAD", "BRAID", "SWAY", "KNOT", "LACE"].indexOf(r.groove), ...r.set);
    const q = b => Array.isArray(r.bpm) ? r.bpm[b] : r.bpm; let was = i && q(0) !== [].concat(ROUNDS[i - 1].bpm).pop() ? null : q(0);
    if (was === null){ out.push("tempo " + q(0)); was = q(0); }
    if (!i) out.push("arrange");
    for (let b = 1; b < 8; b++) if (q(b) !== was){ to(r.bars[b] - .06); out.push("tempo " + q(b)); was = q(b); }
  });
  to(at); out.push("mute 1 on", "mute 2 on", "mute 3 on", "mute 4 on"); to(LENGTH); out.push("arrange off");
  return out.join("\n") + "\n";
}
