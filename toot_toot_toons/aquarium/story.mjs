// The words. A page of the book is something that happened in the tank (sim.mjs): this says it, says what it does
// to the body, and gives a name to what comes out of the cocoon. A line may only say what the page knows to be true,
// and a line that knows more is told before one that would do for anybody.
import { WAYS, CAST } from "./sim.mjs";

export const COLOR = ["rose", "blue", "violet", "green", "orange"];                      // whose ring is which: as in art.js
const WHEN = { morning:"One morning", noon:"At noon", evening:"As the sun went down", night:"In the night" }, TIMES = ["", "once", "twice", "three times", "four times", "five times", "six times"];
const has = v => v !== null && v !== undefined;

// N is its name, O the other one's, P the time of day, MISSED and BUMPS how many times. Each is [when it is true, how special it is, the words]
const saw = p => has(p.saw), rival = p => has(p.rival), missed = p => p.missed >= 2, sun = p => p.alone && !p.floor && !p.far, given = p => !p.alone;
const FOOD = [
  [rival, 2, "O was after the same light, but N got there first."], [rival, 2, "N and O went for the same light. N was quicker."], [rival, 2, "There was one light, and there were two of them. O blinked, and N did not."],
  [missed, 1, "N jumped for a light and missed, MISSED. Then N did not miss."], [missed, 1, "N missed MISSED, and went on looking. The next light was for N."],
];
const LINES = {
  up:[...FOOD, [saw, 3, "N had watched O catch a light up there. N tried it too, and it worked."], [saw, 3, "O showed N how to look up. Nobody knows if O meant to."],
    [given, 0, "P, N looked up, and a light was coming down. N opened wide."], [given, 0, "N looked up just as a light fell, and swallowed it whole."], [given, 0, "Somebody let go of a light, and N was looking up."],
    [sun, 0, "N found out that the sun drips, and drank a drop of it."], [sun, 0, "N waited under the sun until it dripped."], [sun, 0, "The sun let go of a light, and N was looking up."], [p => !given(p) && !sun(p), 0, "P, a light was going by overhead. N looked up in time."]],
  along:[...FOOD, [saw, 3, "N had watched O catch a light in the current. N tried it too, and it worked."], [saw, 3, "O showed N how to follow the water. Nobody knows if O meant to."],
    [given, 0, "P, N was going along with the water, and a light came along too."], [given, 0, "N drifted after a light, and the light drifted after N. They met."], [given, 0, "N looked where the water was going, and saw something to eat there."],
    [p => p.alone && p.far, 0, "The water carried a light the long way round, all the way to N."], [p => p.alone && p.far, 0, "N followed the water, and the water knew where supper was."], [p => p.alone && !p.far, 0, "P, a light came floating by, and N floated after it."], [p => p.alone && !p.far, 0, "The sun dropped a light in the water, and the water brought it to N."]],
  down:[...FOOD, [saw, 3, "N had watched O find a light down there. N tried it too, and it worked."], [saw, 3, "O showed N how to look down. Nobody knows if O meant to."],
    [p => p.floor, 0, "N looked down among the stones, and found a light that everybody had missed."], [p => p.floor, 0, "P, N went looking on the floor, and found supper there."], [p => p.floor, 0, "There was a light lying among the stones. It had been waiting for N."], [p => p.floor, 0, "N found a light on the floor, and nobody came to ask for it back."],
    [p => !p.floor, 0, "N looked down, and saw a light sinking. N sank faster."], [p => !p.floor, 0, "P, N looked down. A light was on its way to the stones, and it never got there."], [p => !p.floor, 0, "A light went by, on its way down. N looked after it, and then went after it."]],
  friend:[[p => p.bumps >= 3, 1, "O bumped into N BUMPS in one day. After a while it was a game."], [p => p.bumps >= 2, 0, "N and O knocked heads, said sorry, and did it again."], [p => p.bumps >= 4, 1, "N went round the tank with O. Boing, boing, boing, boing."], [() => true, 0, "N swam into O so hard that they both forgot where they were going."], [() => true, 0, "N was looking the other way, and so was O. That is how they met."]],
  ride:[[p => has(p.with), 1, "N and O went up on the bubbles together, and said \"whee\"."], [() => true, 0, "The bubbles got under N, and carried N all the way to the top."], [() => true, 0, "N sat down on the bubbles by mistake, and went up like a lift."], [() => true, 0, "N rode the bubbles to the top, and said \"whee\" the whole way."], [() => true, 0, "N found out where the bubbles go, by going with them."]],
  moon:[[p => p.woken, 1, "Somebody tapped on the glass in the night. N woke up, and there was the moon."], [p => p.woken, 1, "N was awake in the night, and it was your doing. The moon was very bright."], [p => !p.woken, 0, "N could not sleep, so N kept the moon company."], [p => !p.woken, 0, "N stayed up and looked at the moon."], [p => !p.woken, 0, "N stayed up late. The moon looked very close, and very quiet."]],
  hungry:[[p => p.saved === "you", 3, "N lay on the stones, too weak to look up. Then somebody dropped a light on N."], [p => p.saved === "you", 3, "N had stopped looking. Somebody outside the glass had not."], [p => p.saved === "sun", 3, "N lay on the stones, too weak to look up, until the sun dripped on N."], [p => p.out && !p.saved, 2, "N lay down on the stones, too tired to look for anything."], [p => p.out && !p.saved, 2, "There was nothing to eat, so N folded up small on the floor, and waited."],
    [p => !p.out, 0, "N looked everywhere for a light, and saw only water."], [p => !p.out, 0, "It was a long day with nothing in it. N learned to look harder."], [p => !p.out, 0, "N got so hungry that even the bubbles looked good."]],
  you:[[() => true, 0, "Tap, tap. N came to see who it was. It was you."], [() => true, 0, "Somebody tapped on the glass. N looked out, and somebody looked in."], [() => true, 0, "N said hello to the big face outside the glass, and it tapped back."], [() => true, 0, "N found out that the tank has an outside, and that you are in it."]],
};
const GREW = { up:"So N is growing fins.", along:"So N is growing a bell.", down:"So N is growing strong arms.", friend:"So N will wear a COLOR ring, for O.", ride:"So three of the bubbles are staying with N.", moon:"So N will glow when it is dark.", hungry:"So N's eye is growing wider.", you:"So there is a little heart in N's eye." };
const HAS = { up:"fins for the light above", along:"a bell to ride the water", down:"arms to search the stones", friend:"a COLOR ring for O", ride:"three bubbles", moon:"a glow from the moon", hungry:"an eye that misses nothing", you:"a heart in one eye for you" };
const NOUN = { up:"climber", along:"drifter", down:"diver" }, LIKE = { friend:"faithful", ride:"bubbly", moon:"moonlit", hungry:"wide-eyed", you:"big-hearted" };

const other = p => [p.who, p.saw, p.rival, p.with].find(has), times = n => TIMES[n] || n + " times";
const fill = (t, e, p) => t.replace(/\b(N|O|P|MISSED|BUMPS|COLOR)\b/g, w => w === "N" ? e.name : w === "O" ? CAST[other(p)].name : w === "P" ? WHEN[p.part] : w === "COLOR" ? COLOR[p.who] : times(w === "MISSED" ? p.missed : p.bumps)).replace(/\ba (?=orange\b)/, "an ");
const listed = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " and " + l[l.length - 1];

export const wayOf = e => WAYS.reduce((a, b) => e.mind[b] > e.mind[a] ? b : a);          // how it gets its food, by now
export function linesFor(p){ const all = LINES[p.kind].filter(([is]) => is(p)), top = Math.max(...all.map(l => l[1])); return all.filter(l => l[1] === top).map(l => l[2]); }
export function lineOf(e, p){ const l = linesFor(p); return fill(l[p.v % l.length], e, p); }        // p.v counts the pages of this kind in the tank, so that no two of them sound the same
export const grewOf = (e, p) => fill(GREW[p.kind], e, p);
export const titleOf = e => { const like = [...new Set(e.pages.map(p => LIKE[p.kind]).filter(Boolean))].slice(0, 2); return ["the", like.join(", "), NOUN[wayOf(e)]].filter(Boolean).join(" "); };
export const outOf = e => `Out comes ${e.name}, ${titleOf(e)}, with ${listed([...new Set([...(e.pages.some(p => p.kind === wayOf(e)) ? [] : [HAS[wayOf(e)]]), ...e.pages.map(p => fill(HAS[p.kind], e, p))])])}.`;
export const wrapOf = e => `That makes a whole story. ${e.name} wraps up in it, to find out how it ends.`;
export const waitOf = e => `${e.name} has a whole story, but is too hungry to change.`;

// how one of them is, in a few words, for its button
export function moodOf(e){
  if (e.mode === "egg") return "not hatched yet"; if (e.mode === "cocoon") return "in a cocoon"; if (e.mode === "out") return "too weak to move. Drop a light on it"; if (e.mode === "sleep") return "asleep"; if (e.mode === "emerge") return "coming out";
  const hungry = e.energy < .12 ? "very hungry" : e.energy < .3 ? "hungry" : e.energy > .86 ? "full" : ""; return hungry || (e.adult ? "grown up" : "awake");
}
