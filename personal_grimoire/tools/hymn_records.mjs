// Writes the records of the hymn store, tools/hymn_records.md, from the words and the times in
// tools/hymn_times.mjs: the song, all of its words, Dot, and one record for each row of the words. The
// chorus is written once, and sung five times. Then node tools/examples.mjs builds the store from them.
//
//   node tools/hymn_records.mjs            write them
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { ROWS, VERSES, CHORUS, SONG, WORDS, DOT, TITLE, LENGTH, plain } from "./hymn_times.mjs";

const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "hymn_records.md"), NUMERAL = ["I", "II", "III", "IV", "V"], MADE = 1798675200;
const id = ([a, o]) => `@LAT${a}LON${o}`, href = ([a, o]) => `lat${a}lon${o}`;
const rec = (place, edges, sal, body, type = "") => `${id(place)} | created:${MADE} | updated:${MADE} |${type} relates:${edges.join(",")}\n[ew]\nconf:200\nrev:0\nsal:${sal}\ntouched:${MADE}\n[/ew]\n\n${body}\n`;
export function records(){
  const long = Math.floor(LENGTH / 60) + ":" + String(Math.round(LENGTH % 60)).padStart(2, "0"), sung = ROWS.slice(1, -1), once = sung.filter(r => r.kind === "verse" || r.v === 0);
  // a step begins as the globe sets out, and a turn within a verse is short
  const starts = ROWS.map((r, i) => i ? Math.round(1000 * (r.travel ? Math.max(r.leaves, r.notes[0].t - 1.6) : r.leaves)) : 0).concat(Math.round(LENGTH * 1000));
  const step = (r, i) => `step: ${r.id.padEnd(6)} | do: select | target: ${id(r.place).padEnd(13)} | hold_ms: ${starts[i + 1] - starts[i]} | caption: ${r.title}`;
  const after = r => { const out = new Set(); sung.forEach((x, i) => { if (id(x.place) === id(r.place) && sung[i + 1]) out.add(id(sung[i + 1].place)); }); 
    // the long lines of a verse rhyme, and the last lines of them all end alike
    const kin = (type, set) => { const i = set.findIndex(x => id(x.place) === id(r.place)); return i >= 0 && set[i + 1] ? [type + id(set[i + 1].place)] : []; };
    return [...[...out].map(x => "then" + x), ...kin("rhymes_with", once.filter(x => x.kind === r.kind && x.v === r.v && r.kind === "verse" && [1, 3, 5].includes(x.nth))), ...kin("echoes", once.filter(x => /marching on/.test(x.title))), "part_of" + id(SONG)]; };
  return [rec(SONG, ["then" + id(sung[0].place), "says" + id(WORDS), "led_by" + id(DOT)], 96, `**${TITLE}**
src: Julia Ward Howe, The Atlantic Monthly, February 1862. The tune is older: a camp-meeting song that soldiers sang as "John Brown's Body"

Press **play the scene** and sing along: the globe turns to each line of [the words](${href(WORDS)}) as it is sung. It lasts ${long}.
Touch the globe and the song pauses with it; **resume** goes on from the same note. In
[Toot Toot Toons](https://antfriend.github.io/toot_toot_toons/?toon=battle-hymn) the same globe has [Dot](${href(DOT)}) on it, who
bounces on every syllable. You can also [open the recording by itself](../sounds/hymn.MP3).

The voices are all the Verbalizer's: a lead who sings the words, a choir that grows with each chorus, the bass,
the bugle and the field drum ([tools/hymn_song.mjs](https://github.com/antfriend/antfriend.github.io/blob/master/personal_grimoire/tools/hymn_song.mjs)).

\`\`\`ttdb-scene
advance: hold
audio_path: ../sounds/hymn.MP3

${ROWS.map(step).join("\n")}
\`\`\``, " type:scene |"),
    rec(WORDS, ["part_of" + id(SONG)], 88, `**The words**
src: Julia Ward Howe, The Atlantic Monthly, February 1862. In the public domain

${VERSES.map((v, i) => `${NUMERAL[i]}\n\n` + v.map(l => plain(l[0])).join("  \n")).join("\n\n")}

Chorus, after each verse

${CHORUS.map(l => plain(l[0])).join("  \n")}

The Atlantic printed the verses alone. The chorus is the one that is sung with them. Sing it from [the start](${href(SONG)}).`),
    rec(DOT, ["leads" + id(SONG)], 60, `**Dot**
src: toot_toot_toons/globe.js

Dot is an eyeball, and has one job: to be where the word is. It lands as a syllable begins, bounces
on the spot, on the beat, while a note is held, and looks at the word it is going to next.
[Sing with it](${href(SONG)}).`),
    ...once.map(r => rec(r.place, after(r), 60, `**${r.title}**
src: ${r.kind === "verse" ? `Julia Ward Howe, 1862, verse ${NUMERAL[r.v]}` : "the chorus, sung after each verse"}

${r.title}

Sung in the [Battle Hymn of the Republic](${href(SONG)}).`))].join("\n---\n\n");
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)){ fs.writeFileSync(FILE, records()); console.log("hymn_records.md"); }
