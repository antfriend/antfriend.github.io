// The sounds of the Eyequarium, all said by the Verbalizer's voice. aquarium/sound.js decides when each is heard.
//
//   node tools/aquarium-sounds.mjs <verbalize.wasm> [folder]     write sounds/aquarium.MP3 and aquarium/sound-times.js
//                                                                (needs ffmpeg); with a folder, each is left there too
//
// How a line is written is in tools/sounds.mjs. What has a pitch says which (NOTE), so that it can be moved to
// another one: the swimmers keep to the chords of the hour.
import { pathToFileURL } from "node:url"; import { one, some, chord, sprite } from "./sprite.mjs";

// Loola, Beebo, Moowa, Zeezo and Nonny, in the order of CAST in sim.mjs. Each has a note of its own, a name with a tune
// of its own, the syllable it swims to, a note to sing with, and a hum for the night. A child has the first half of its name,
// the note and the swimming from one of its parents, and the last half, the singing and the humming from the other: so
// every first half is said with every last half, and it is written down where the one ends and the other begins
const WHO = [
  { at:64, first:`L 44 0 ; OO 170 0`,  last:`L 46 5 ; AH 170 5 ; AH 110 5`,    swim:`_ 6 0 ; L 24 0 ; OO 90 0 ; OO 110 0 ; _ 40`,  sing:`_ 6 0 ; L 36 0 ; AH 170 0 ; AH 170 0 ; AH 170 0 ; AH 120 0 ; _ 50`, hum:"OO" },
  { at:55, first:`B 16 0 ; EE 130 4`,  last:`B 18 4 ; OH 170 0 ; OH 90 0`,     swim:`_ 6 0 ; B 14 0 ; OH 80 0 ; OH 110 0 ; _ 40`,  sing:`_ 6 0 ; B 16 0 ; OH 170 0 ; OH 170 0 ; OH 170 0 ; OH 130 0 ; _ 50`, hum:"OH" },
  { at:48, first:`M 60 0 ; OO 170 0`,  last:`W 50 7 ; AH 170 7 ; AH 130 7`,    swim:`_ 6 0 ; M 34 0 ; OO 110 0 ; OO 130 0 ; _ 40`, sing:`_ 6 0 ; M 50 0 ; OO 90 0 ; AH 170 0 ; AH 170 0 ; AH 150 0 ; _ 50`, hum:"M" },
  { at:67, first:`Z 70 0 ; EE 110 0`,  last:`Z 60 -3 ; OH 150 -5 ; OH 80 -5`,  swim:`_ 6 0 ; Z 26 0 ; IH 60 0 ; IH 70 0 ; _ 40`,   sing:`_ 6 0 ; Z 40 0 ; EE 170 0 ; EE 170 0 ; EE 170 0 ; EE 110 0 ; _ 50`, hum:"OO" },
  { at:60, first:`N 50 0 ; OH 140 0`,  last:`N 46 2 ; EE 150 4 ; EE 80 4`,     swim:`_ 6 0 ; N 26 0 ; AH 70 0 ; UH 90 0 ; _ 40`,   sing:`_ 6 0 ; N 40 0 ; AH 170 0 ; AH 170 0 ; AH 170 0 ; AH 120 0 ; _ 50`, hum:"NG" },
], NONNY = `N 50 0 ; AH 130 0`;              // whose first half is shorter than that of its children
export const NOTE = {}, SPLIT = {}, own = (id, what) => what + id, called = (cap, iris) => "name" + cap + iris;
const pitched = (note, line, loud = 1, name) => { NOTE[name] = note; return one(note, line, loud); }, lasts = line => line.split(";").reduce((a, q) => a + Number(q.trim().split(/\s+/)[1]), 0);
export const SOUNDS = {};
WHO.forEach((w, cap) => WHO.forEach((z, iris) => { const first = cap === 4 && iris === 4 ? NONNY : w.first, name = called(cap, iris); SOUNDS[name] = pitched(w.at, `_ 6 0 ; ${first} ; ${z.last} ; _ 40`, 1, name); SPLIT[name] = +((6 + lasts(first)) / 1000).toFixed(3); }));
WHO.forEach((w, i) => {
  SOUNDS[own(i, "swim")] = pitched(w.at, w.swim, .8, own(i, "swim")); SOUNDS[own(i, "sing")] = pitched(w.at, w.sing, .9, own(i, "sing"));
  NOTE[own(i, "hum")] = w.at - (w.at > 60 ? 12 : 0); SOUNDS[own(i, "hum")] = one(NOTE[own(i, "hum")], `_ 6 0 ; ${w.hum} 900 0 ; ${w.hum} 900 0 ; ${w.hum} 700 0 ; _ 40`, .8);
});
const add = (name, note, line, loud = 1) => { SOUNDS[name] = pitched(note, line, loud, name); };
// food
add("see", 60, `_ 6 0 ; OO 70 0 ; OO 130 7 ; _ 20`, .8);                                         // ooh!
add("gulp", 48, `_ 6 0 ; G 16 0 ; UH 44 -5 ; L 30 5 ; PP 16 ; _ 20`);                            // gulp
add("nyam", 55, `_ 6 0 ; N 24 0 ; Y 22 ; AH 60 2 ; M 90 -2 ; _ 20`);                             // nyam
add("aww", 57, `_ 6 3 ; AO 120 3 ; AO 200 -3 ; _ 30`, .8);                                       // missed
add("huh", 57, `_ 6 0 ; H 26 ; UH 70 0 ; UH 70 5 ; _ 20`, .7);                                   // it was here a moment ago
add("whimper", 62, `_ 6 2 ; M 110 2 ; M 130 -1 ; _ 50 ; M 90 0 ; M 150 -4 ; _ 30`, .6);
add("faint", 57, `_ 6 4 ; H 40 ; OO 170 4 ; OO 170 -3 ; OO 170 -9 ; M 120 -12 ; _ 40`, .8);
add("revive", 57, `_ 6 0 ; H 60 ; AH 90 0 ; AH 170 7 ; _ 30`, .9);
add("bonk", 50, `_ 6 0 ; B 12 ; AO 30 0 ; NG 40 -3 ; _ 10`, .6);
add("aha", 57, `_ 6 0 ; AH 70 0 ; _ 24 ; H 34 ; AH 110 5 ; AH 170 9 ; _ 40`, .9);                    // it hoped for this
add("hmpf", 52, `_ 6 0 ; H 40 ; UH 50 0 ; M 110 -3 ; PP 14 ; F 90 ; _ 20`, .7);                      // enough of that
// hello
add("giggle", 64, `_ 6 0 ; H 22 ; IH 40 0 ; H 24 ; IH 42 4 ; H 22 ; IH 50 7 ; _ 20`, .9);
add("knock", 52, `_ 6 0 ; KK 10 ; UH 30 0 ; B 14 -3 ; _ 10`, .8);
add("murmur", 55, `_ 6 0 ; M 120 0 ; M 110 3 ; M 150 -2 ; _ 30`, .7);
add("pop", 60, `_ 6 0 ; PP 16 ; AH 26 5 ; AH 40 12 ; PP 12 ; _ 10`);                             // out of the egg
add("yawn", 57, `_ 6 5 ; H 50 ; AH 170 7 ; AO 170 2 ; AO 150 -3 ; M 140 -5 ; _ 40`, .8);
add("morning", 60, `_ 6 0 ; M 60 0 ; M 50 4 ; IH 60 5 ; M 90 0 ; _ 20`, .7);                     // mm-hm?
// getting about
add("jet", 50, `_ 6 0 ; H 16 ; UH 40 5 ; F 60 12 ; SH 130 ; H 90 ; _ 20`, .8);                   // hup, and whoosh
add("boing", 50, `_ 6 0 ; B 14 0 ; OH 50 5 ; EE 50 9 ; NG 90 4 ; NG 90 6 ; _ 20`);
add("tunk", 55, `_ 6 0 ; T 10 ; UH 26 0 ; NG 80 -1 ; _ 20`, .8);                                 // glass
add("dunk", 43, `_ 6 0 ; D 14 ; AO 40 -2 ; M 60 -5 ; _ 20`, .8);                                 // the floor
add("splash", 50, `_ 6 0 ; PP 12 ; SH 60 ; S 50 ; SH 90 ; H 60 ; _ 20`, .6);
add("whee", 57, `_ 6 0 ; W 50 0 ; EE 170 5 ; EE 170 12 ; EE 170 16 ; EE 150 9 ; _ 40`);
// what they are to each other
add("please", 60, `_ 6 0 ; PP 14 ; L 24 0 ; EE 90 2 ; EE 90 6 ; Z 46 7 ; _ 20`, .8);                  // may I?
add("here", 57, `_ 6 0 ; H 26 ; IH 60 0 ; Y 30 4 ; UH 90 4 ; _ 20`, .8);                               // here you are
add("mwah", 60, `_ 6 0 ; M 80 0 ; W 24 2 ; AH 120 7 ; H 50 ; _ 20`, .9);                              // and thank you
add("plop", 60, `_ 6 0 ; PP 14 ; L 16 9 ; AO 60 2 ; PP 14 ; _ 10`, .9);                               // an egg
add("whoom", 48, `_ 6 0 ; W 60 -5 ; OO 130 0 ; OO 160 0 ; M 150 -2 ; _ 60`);                          // the great one swims
// things
add("ting", 72, `_ 6 0 ; D 10 ; IH 24 0 ; NG 170 0 ; NG 170 0 ; NG 120 0 ; _ 60`, .7);           // the sun lets go of a light
add("open", 72, `_ 6 0 ; PP 12 ; L 18 0 ; IH 36 7 ; NG 130 12 ; NG 150 12 ; _ 50`, .7);            // and one opens
add("plip", 64, `_ 6 0 ; B 12 ; L 16 3 ; IH 30 10 ; PP 12 ; _ 10`, .8);
add("tup", 60, `_ 6 0 ; T 12 ; UH 20 0 ; PP 14 ; _ 10`, .8);
add("servo", 50, `_ 6 0 ; Z 80 0 ; Z 90 9 ; _ 10`, .5);                                          // the feeder's arm
add("none", 48, `_ 6 2 ; UH 70 2 ; _ 34 ; UH 100 -2 ; _ 20`, .7);
add("refill", 67, `_ 6 0 ; KK 8 ; IH 18 5 ; _ 10`, .5);
add("bloop1", 60, `_ 6 0 ; B 12 0 ; L 14 4 ; OO 44 10 ; PP 10 ; _ 10`, .8); add("bloop2", 60, `_ 6 0 ; B 12 0 ; OO 34 5 ; OO 30 12 ; PP 10 ; _ 10`, .8); add("bloop3", 60, `_ 6 0 ; G 12 0 ; L 16 3 ; UH 40 9 ; PP 10 ; _ 10`, .8);
add("tick", 72, `_ 6 0 ; T 10 ; IH 12 0 ; _ 10`, .5); add("tock", 65, `_ 6 0 ; T 10 ; AO 14 0 ; _ 10`, .5);
add("chug", 45, `_ 6 0 ; KK 10 ; SH 50 ; AH 22 0 ; H 40 ; _ 10`, .6);                            // the pump
add("bass", 45, `_ 6 0 ; B 14 0 ; OO 130 0 ; OO 170 0 ; OO 110 0 ; _ 40`);
SOUNDS.toot = chord(1, `_ 6 0 ; T 20 ; OO 130 0 ; _ 50 ; T 20 ; OO 170 5 ; OO 170 5 ; T 16 ; _ 40`, 55, 59, 62);          // the sun is up
SOUNDS.stop = some(1, [0, 45, 1, `_ 6 7 ; RR 170 5 ; RR 170 0 ; RR 170 -5 ; RR 170 -11 ; UH 170 -17 ; H 220 ; _ 40`], [.1, 57, .4, `_ 6 7 ; ZH 170 3 ; ZH 170 -4 ; SH 170 -9 ; H 220 ; _ 40`]);   // the pump runs down
SOUNDS.wrap = some(.9, ...[0, 2, 4, 7, 9].map((n, i) => [i * .15, 55 + n, 1 - i * .1, `_ 6 0 ; W 40 0 ; UH 60 0 ; M 90 0 ; _ 20`]));       // round and round
SOUNDS.rise = some(.9, ...[0, 4, 7, 11].map((n, i) => [i * .28, 52 + n, 1 - i * .12, `_ 6 0 ; H 50 ; OO 170 0 ; OO 170 2 ; OO 170 5 ; OO 170 9 ; OO 170 12 ; OO 170 12 ; H 160 ; _ 60`]));       // up, and out of the water
SOUNDS.crack = some(1, [0, 60, 1, `_ 6 0 ; KK 12 ; IH 14 ; KK 12`], [.09, 64, .8, `_ 6 0 ; T 10 ; IH 14 ; KK 12`], [.16, 55, 1, `_ 6 0 ; KK 14 ; AH 30 0 ; SH 160 ; H 90`]);
SOUNDS.tada = some(1, ...[48, 55, 60, 64, 67].flatMap((n, i) => [[0, n, i ? .6 : 1, `_ 6 0 ; T 18 ; AH 90 0`], [.22, n, i ? .6 : 1, `_ 6 0 ; D 14 ; AH 170 0 ; AH 170 0 ; AH 170 0 ; AH 170 0 ; _ 60`]]));
// something has come out that was never there before; and there was nothing left to hold it together
SOUNDS.grand = some(1, ...[36, 43, 48, 52, 55, 60, 64, 67].flatMap((n, i) => [[0, n - 5, .7, `_ 6 0 ; T 18 ; AH 120 0 ; _ 20`], [.26, n - 3, .75, `_ 6 0 ; D 14 ; AH 130 0 ; _ 20`], [.54 + i * .012, n, 1 - i * .06, `_ 6 0 ; D 16 ; AH 170 0 ; AH 170 0 ; AH 170 0 ; OH 170 0 ; OH 170 0 ; OH 170 0 ; M 170 0 ; _ 90`]]));
SOUNDS.apart = some(.9, ...[64, 60, 55, 52, 48].map((n, i) => [i * .11, n, 1 - i * .1, `_ 6 0 ; AO 130 0 ; AO 150 -2 ; AO 150 -5 ; OO 140 -9 ; _ 40`]));

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href){
  if (!process.argv[2]){ console.error("usage: node tools/aquarium-sounds.mjs <verbalize.wasm> [folder]"); process.exit(2); }
  await sprite(process.argv[2], { sounds:SOUNDS, mp3:"sounds/aquarium.MP3", js:"aquarium/sound-times.js", by:"tools/aquarium-sounds.mjs", more:n => n in SPLIT ? [NOTE[n], SPLIT[n]] : n in NOTE ? [NOTE[n]] : [], keep:process.argv[3] });
}
