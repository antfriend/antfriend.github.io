// What is on at Toot Toot Toons. A new toon is one more entry here. The first is the one the page opens on.
//
//   film    a scene in a TTDB store that plays a recording (type:scene, with an audio_path) and turns to
//           records that each show a drawing. The store is read when the toon is chosen, so the drawings,
//           their order and their times are the scene's own. A step with a duration_ms is come to as the
//           globe comes to a record: the picture turns, the way from the last record to this one. A drawing
//           may say in its <metadata> where in it there is something to click (LINKS, in player.js).
//   globe   the same kind of scene, but in place of drawings the grimoire's own globe is drawn, by globe.js, with
//           the words of the song on it and an eyeball that follows them.
//   story   a walk in model_existence that keeps its own time in Focus mode. It plays in a frame.
//
// `note` is the line under the title. `about` is what the toon is about, for search engines and language models:
// after a change here, run tools/meta.mjs, which writes it into index.html and llms.txt.
//
// Paths are relative to this folder. The opening and the ending are added by the player (player.js), to
// every one of them.
const SONGS = "../personal_grimoire/examples/songs_ttdb.md", HYMN = "../personal_grimoire/examples/hymn_ttdb.md", SHOTS = "../personal_grimoire/stage/", ART = "../model_existence/stage/art/";

export const TOONS = [
  { slug:"battle-hymn", title:"Battle Hymn of the Republic", kind:"globe", store:HYMN, scene:"Battle Hymn of the Republic", length:233,
    note:"Sing along: follow Dot, the bouncing eyeball, through all five verses.",
    about:"A sing-along of Julia Ward Howe's Battle Hymn of the Republic, with all of its words. Every line is a record on the globe of a personal grimoire, which turns to it as it is sung, and Dot, an eyeball, follows the words and bounces on every syllable.",
    at:28.6 },
  { slug:"star-opera", title:"The Star in the Leviathan's Eye", kind:"film", store:SONGS, scene:"WEAVE", length:287,
    note:"A space opera, from a star to the sea bed to the inside of the Moon. Sung to WEAVE.",
    about:"A star sings for the joy of shining. In the deep, the Leviathan sees her through the water and rises to look, and a telescope slides out of a crater in the Moon and takes its picture. The telescope belongs to the Toot Toot Moon Lab Giant Robot, whose one eye is a stained-glass window, and inside it a Homunculus writes down what he saw: star light, reflected in the eye of the Leviathan.",
    still:SHOTS + "weave/08-atop-the-waves.svg", at:10.6 },
  { slug:"last-call", title:"Last Call at the Blink", kind:"film", store:SONGS, scene:"LOUNGE", length:262,
    note:"A crooner, an empty chair, and a jealous coil of smoke. Sung to LOUNGE.",
    about:"Lash, an eyeball in a bow tie, sings in a night club to an empty chair until Velvet walks in and takes the rose. A jealous coil of smoke steals her away, the rain weeps for him, and they end up dancing under one umbrella.",
    still:SHOTS + "lounge/10-under-one-umbrella.svg", at:20.9 },
  { slug:"eye-of-the-storm", title:"The Eye of the Storm", kind:"film", store:SONGS, scene:"SHANTY", length:233,
    note:"Captain Iris and crew sail into a storm that looks back. Sung to SHANTY.",
    about:"Captain Iris and two eyeball sailors, Port and Starboard, sing a call-and-answer sea shanty. They meet the eye in the deep, dance a jig in harbor, stare down a storm that has an eye of its own, and sail home by the lighthouse.",
    still:SHOTS + "shanty/11-into-the-sun.svg", at:8 },
  { slug:"tootle", title:"Tootle and the Lantern Belief", kind:"story", story:"tootle", length:157,
    note:"A small robot, a big night, and a light that is only believed in. You can choose the way.",
    about:"For young readers. Tootle is a small robot who learns a belief a day and dreams each night to tidy them up. Then comes a belief that will not be settled: You will never be sure of me.",
    still:ART + "tt/tootle.svg", glow:"#3fb7c9" },
  { slug:"mapmaker", title:"The Mapmaker of the Unfinished Sea", kind:"story", story:"mapmaker", length:219,
    note:"An atlas with a hole in it, and a boat to go and look. You can choose the way.",
    about:"Isel Varra's grandmother left her an atlas with its last page missing. What Isel writes in it comes true, until she finds an entry in her own hand, dated tomorrow, for an island that is on no chart she will ever draw.",
    still:ART + "ms/isel.svg", glow:"#4f7fd0" },
  { slug:"weavers", title:"The Two Weavers", kind:"story", story:"weavers", length:378,
    note:"One cloth, begun from both ends. You can choose the way.",
    about:"Two sisters are left a loom and one instruction: weave every thread of the world, in any order. Wren begins at the hem and Lark at the collar, and they agree for years, until an orchard that one weaves in blossom and the other bare.",
    still:ART + "tw/loom_item.svg", glow:"#b765c4" },
  { slug:"hollow-ford", title:"The Census of Hollow Ford", kind:"story", story:"hollow-ford", length:217,
    note:"A register, a town, and somebody nobody wrote down. You can choose the way.",
    about:"Mara Quill comes to count a town where every resident is a numbered line in a register. The book agrees with her, until she meets a man at the mill whom everybody knows and nobody wrote down.",
    still:ART + "hf/mara.svg", glow:"#d59a3d" },
];

// The games, listed below the toons: scenes of toon-engine/, played on its stage. The player only points at
// things, and the character decides. After a change here, run tools/game-stills.mjs and then tools/meta.mjs.
export const GAMES = [
  { scene:"aquarium", page:"aquarium/index.html", title:"The Eyequarium", note:"Raise five eyeballs, and see which of their stories last.",
    about:"Five eyeballs hatch in a clockwork aquarium, under a brass sun and moon. Feed one while it looks up and it grows into a climber, or feed it down among the stones and it grows into a diver. Whatever happens to it by day, it dreams at night, and the dream becomes a page of its story. When all five have grown up they have children, and tell them their stories. The lights float in summer and sink in winter, so the climbers do well in the one and the divers in the other, and nobody knows whose stories will last. After their first year they learn to share. Say hello to two of them and they take hands. Get five of them to hold hands, and see what comes of it. A button shows what goes on inside them." },
  { scene:"storm-lesson", title:"The Eye of the Storm", note:"Teach the crew, then let go. Can they get home without you?",
    about:"Captain Iris, Port and Starboard are learning to sail. Point at the lighthouse or the sails to show them what to do while the water is calm. Then the storm comes, they cannot hear you, and they have to get home on what they learned." },
  { scene:"last-call-lesson", title:"Last Call at the Blink", note:"Lash is shy. Teach him, then let him ask for the dance.",
    about:"Lash wants to dance with Velvet, and is too shy to know how. Show him what to do when she looks at him, when she looks away, and when the smoke creeps in. Then the last song starts, and he has to win the dance on his own." },
  { scene:"hollow-ford-lesson", title:"The Census of Hollow Ford", note:"Mara trusts the book too much. Teach her to look up.",
    about:"Mara Quill is counting a town, and not everybody is in her book. Show her when to tick a name, when to say hello, and when to ask the neighbour. Then comes the last street, and she has to count everybody on it without you, before the sun goes down." },
  { scene:"mapmaker-lesson", title:"The Mapmaker of the Unfinished Sea", note:"What Isel draws comes true. Teach her when not to draw.",
    about:"Isel Varra has a pen that makes islands, and a lighthouse to reach that is on no chart. Show her when to row, when to draw an island to rest on, and when to leave the page blank. Then she has to cross the sea without you, before the lamp burns out." },
];
// a game is a scene of toon-engine/, unless it has a page of its own
export const gameAt = g => g.page || "toon-engine/play.html?scene=" + g.scene, gameStill = g => `art/game-${g.scene}.jpg`;

// what every toon begins and ends with
export const OPENING = { drawing:"art/intro.svg", sound:"sounds/intro.MP3", length:10 };
export const ENDING = { drawing:"art/outro.svg", sound:"sounds/outro.MP3", length:7.6 };

/* A scene of a store, as a film: { sound, shots:[{ drawing, from, to, turn, way }], length }, times in
   seconds (`turn` is how long the globe takes to come to it, and `way` which way that is: east, north) and paths resolved against the store's page, which is one folder above the store (as the grimoire has it). With `drawn` false, only its sound and its length: a globe has no drawings. */
export function filmOf(text, scene, store, drawn = true){
  const records = new Map(), all = text.replace(/\r\n?/g, "\n").split(/\n---\n/);
  for (const body of all){ const m = /^\s*(@LAT-?\d+LON-?\d+) \|([^\n]*)/.exec(body); if (m) records.set(m[1], { head:m[2], body }); }
  const song = [...records.values()].find(r => /\btype:scene\b/.test(r.head) && r.body.includes("**" + scene + "**"));
  if (!song) throw new Error("no scene " + scene);
  const base = store.replace(/[^/]*\/[^/]*$/, ""), audio = /^audio_path:\s*(\S+)/m.exec(song.body), shots = [];
  let t = 0, last = null;
  for (const line of song.body.split("\n")){
    if (!/^step:/.test(line)) continue;
    const target = /target:\s*(@\S+)/.exec(line), hold = /hold_ms:\s*(\d+)/.exec(line), rec = target && records.get(target[1]), img = rec && /!\[[^\]]*\]\(([^)]+\.svg)\)/.exec(rec.body);
    if (!hold || (drawn && !img)) throw new Error("a step of " + scene + " shows no drawing: " + line.slice(0, 60));
    if (!drawn){ t += hold[1] / 1000; continue; }
    const [, lat, lon] = /LAT(-?\d+)LON(-?\d+)/.exec(target[1]).map(Number), turn = /duration_ms:\s*(\d+)/.exec(line), east = last ? ((lon - last[1] + 540) % 360) - 180 : 0, north = last ? lat - last[0] : 0, far = Math.hypot(east, north) || 1;
    shots.push({ drawing:base + img[1], from:t, to:t += hold[1] / 1000, turn:turn && last ? turn[1] / 1000 : 0, way:[east / far, north / far] }); last = [lat, lon];
  }
  if (!audio || !t) throw new Error(scene + " is not a film");
  return { sound:base + audio[1], shots, length:t };
}
