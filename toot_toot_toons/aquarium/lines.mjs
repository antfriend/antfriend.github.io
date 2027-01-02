// The line under the tank, for everything that has to do with the big eye: how a great one talks to it, what it teaches, the small bodies, what lies in the sand, and the one who leaves.
// Here is only what there is to say, and how much it matters: the higher the level of a line, the sooner it is its turn. How long a line stays, and which one has to wait, is the business of
// caption.mjs, and it lends this what it needs for that. `story` waits until the line before it has been read, and `put` does not: that is for what you have just decided, and for those who leave
import { BEAT, known, sunUp } from "./sim.mjs"; import { WHAT, aboutOf, big, eyes, grewOf, listed, number, someOf } from "./story.mjs"; import { bodies, bodyOf } from "./bodies.mjs"; import { wise } from "./lab.mjs"; import { LAMPS, lit } from "./deep.mjs";

const KINDS = 8, ANY = { id:-1 };
export const ALONE = new Set(["exit", "bubbles", "pops", "wraps", "holds", "slap", "slips", "clings", "haul", "waves", "pad", "rolls", "leaps", "moon"]);          // while the one who leaves is on its way, nobody talks about anything else
// but what happens meanwhile, and is still so when it has left, is told afterwards: who has become one, who has a child, and what has been found for the first time. All of that may come late, if there is much going on (for so many seconds)
export const DAYLONG = 80;
export const lasts = e => ["unite", "parted", "steady", "aged"].includes(e.type) || e.type === "born" && e.body !== undefined || ["find", "self"].includes(e.type) && !!e.first || e.type === "shape" && !e.again;
// what each of the things in the sand is, as soon as somebody has found out
export const THINGS = { scope:["The kaleidoscope", "Whoever looks into it sees what it knows."], mirror:["The mirror", "It is for somebody who is alone, and who knows a lot."], stereo:["The glass with two holes", "It is for two who are one."], prism:["The glass that makes colours", "It is for three who are one."], box:["The music box", "It has four handles."], ring:["The ring that one blows bubbles with", "It is for those who have a hole in what they know."], note:["The bottle with the picture", "It is a picture of somebody green, with an orange eye."] };
// and why nothing comes of it: what one sees then, and whom it is waiting for
const SHUT = {
  mirror:{ little:n => [`${n} looks into the mirror, and sees somebody.`, `But who is that? ${n} does not know enough yet.`], many:n => [`All the eyes of ${n} look into the mirror, and each sees another one.`, "It is for somebody who is alone."] },
  stereo:{ few:n => [`There are two holes in it, and ${n} has one eye.`, "It is for two who are one."], many:n => [`There are two holes in it, and that is not enough for ${n}.`, "It is for two who are one."] },
  prism:{ few:n => [`${n} looks into the glass, and it is only bright.`, "To see all the colours, it takes three eyes in one."], many:n => [`${n} looks into the glass, and there are too many colours.`, "It is for three who are one."] },
  box:{ few:n => [`It is a box with four handles, and ${n} cannot hold them all.`, "It is for four who are one."], many:n => [`It is a box with four handles, and ${n} has too many arms.`, "It is for four who are one."] },
  ring:{ few:n => [`${n} looks at the ring, and through it, and does not know what it is for.`, "It is for at least three who are one."], full:n => [`${n} looks at the ring, and through it. What is a hole good for?`, "It is for three who share a story two by two, and none that all of them know."] },
  note:{ other:n => [`There is a picture in the bottle, but it is not of ${n}.`, "It is of somebody green, with an orange eye."], who:n => [`${n} looks at the picture, and does not know who that is.`, "It has never seen itself."], many:n => [`There is a picture in the bottle, but it is not of ${n}.`, "It is of somebody who is alone."] },
};
const FOUND = { stereo:[n => `${n} looks through both holes, and sees how deep the water is.`, "Nobody with one eye has ever seen that."], prism:[n => `${n} looks into the glass with three eyes, and sees all the colours.`, "From now on it makes three lights out of one."], box:[n => `${n} turns all four handles, and the box begins to play.`, "From now on it plays every day."], ring:[n => `${n} looks through the ring, and blows. A bubble comes out.`, "There is a hole in what it knows. So it knew what that is for."] };

// what makes it hard for those who are one, as one sees it when it comes up; for the book of it; and when they have let go of each other
const ODDS = { ways:(a, z) => `${a} wants to go up, and ${z} wants to go down.`, alone:a => `${a} would like to be by itself for a while.`, strange:(a, z, b) => `The eyes of ${b} have nothing to tell each other.` };
export const HARD = { ways:(a, z) => `${a} likes it up there, and ${z} likes it deep down.`, alone:a => `${a} likes to be by itself.`, strange:() => "There is no story yet that connects all of them." };
export const WHY = { ways:"One wanted up, and one wanted down.", alone:"One of them likes to be by itself.", strange:"They had nothing to tell each other.", hungry:"They were hungry too often." };

// while a great one is down there; and when the big eye is a teacher
export const TALK = [o => `By day ${o.name} and the big eye think of stories, and at night they sleep on them.`, () => "As long as they do not think of the same thing, they do not understand each other."], WAKES = o => `${o.name} lights the lamps by itself. But only when it has had enough to eat.`;
export const LABOR = [() => "Tap one of them, and then something in the sand, and it goes to have a look.", () => "Tap two of them, one after the other. If they like each other, they become one.", () => "Tap one of them, and then the big eye, and it comes to read a star.", () => "Some things down there are for somebody who is alone, and some for two, or for more.", s => s.lab.book.length ? "The star button keeps a book of all the shapes." : ""];

export function tells(e, s, T){
  const { me, put, story, news, reply, sweep, times, once, daily, name, long } = T, o = e.id !== undefined && e.id !== null ? known(s, e.id) : null, n = o && o.name, b = o && bodyOf(s, o), who = b ? b.name : n, rate = me.rate, them = ids => [...new Set(ids.map(id => { const q = known(s, id), b = bodyOf(s, q); return b ? b.name : q.name; }))];
  // the second half of a line that is up, or that is still waiting for its turn
  const under = (of, t) => { if (me.of === of && !me.two){ me.two = t; me.until = Math.max(me.until, Math.max(s.t, me.since + long(me.one)) + long(t)); return true; } const q = me.wait.filter(q => q.of === of && !q.two).at(-1); if (q) q.two = t; return !!q; }, same = of => me.of === of && s.t < me.until || me.wait.some(q => q.of === of);
  const so = is => s => bodies(s).some(b => b.no === e.no && is(b)), ever = () => true;          // what is told about a body is told only as long as it is so, and what has been found stays found
  switch (e.type){
    /* ---- the great one and the big eye ---- */
    case "choice": story(s, `${e.name} could leave now, and it has a choice.`, "", "choice", 0, 2.6, 14); break;
    case "chosen": sweep(); if (!e.down) put(s, `${e.name} goes over the dock today.`, "", 2, "chosen"); else if (e.awake) put(s, `${e.name} swims down to the big eye.`, "Neither of them knows a word of the other one.", 2, "chosen", 5); else put(s, `${e.name} stays, to wake up whoever is lying down there.`, `${big(number(LAMPS.length - lit(s)))} ${LAMPS.length - lit(s) > 1 ? "lamps are" : "lamp is"} still dark.`, 2, "chosen", 5); break;
    // one thinks of something, and the other one of something else. What they have slept on is said in the morning (caption.mjs), and one sees what comes of it
    case "shows": story(s, `${who} thinks of ${aboutOf(e.page, o)}.`, "", "shows", 0, 2, 6); break;
    case "guess": under("shows", !e.right ? `But the big eye thinks of ${aboutOf(e.page, e.page.by)}.` : times("right", 1) ? "And the big eye thinks of the same!" : "And so does the big eye."); break;
    case "understood": story(s, "Now they understand each other.", "", "understood", 0, 2.3); break;
    case "telling": story(s, `So ${e.name} tells it everything that its eyes have seen.`, `${big(number(e.n))} stories${e.kinds.length > 2 ? `, from ${WHAT[e.kinds[0]]} to ${WHAT[e.kinds.at(-1)]}` : ""}.`, "telling", (e.n + 1) * BEAT, 2.3); break;
    case "told": story(s, e.kinds.length > 4 ? "Now the big eye knows their whole world." : `Now the big eye knows their world: ${listed(e.kinds.map(k => WHAT[k]))}.`, e.kinds.length < KINDS ? "And what nobody here knows, the stars may know." : "Tonight the stars will shine into it.", "told", 0, 2.5); break;
    case "starlight": if (e.i) story(s, e.star ? `That star is ${e.star.name}, and it tells about ${aboutOf(e.page, e.star)}.` : `The stars tell about ${aboutOf(e.page, ANY)}.`, "", "starlight", 0, 2, 5); else story(s, "The stars shine into the big eye.", "Each of them once lived here.", "starlight", 0, 2.2); break;
    case "starread": story(s, "Now the big eye can read the stars.", `${e.name} has shown it how.`, "starread", 0, 2.3); break;
    case "wise": story(s, "The big eye has slept on everything that it was told.", "From today on it is a teacher.", "wise", 0, 2.6, 14); break;
    /* ---- its class ---- */
    case "calls": { const l = them(e.ids); if (e.first) story(s, "The big eye is calling the young ones.", "", "calls", 0, 2.3); else if (e.ids.length < 2) reply(s, `${l[0]} swims to the big eye, to read a star.`); else if (daily(s, "calls", 4)) news(s, `The big eye is calling ${l.length > 3 ? someOf(l.length) : listed(l)}.`, 1, 4); break; }
    case "class": if (e.two) story(s, "It tells them how two of them can become one.", "", "class", 0, 2.3); break;
    case "reads": { const t = e.again || !e.page ? `${n} knows all that there is up there already.` : `${n} reads about ${aboutOf(e.page, ANY)}.`; if (!under("reads", t)) story(s, t, "", "reads", 0, 2, 4); break; }
    case "classout": if (times("classout", 3)) news(s, "Tonight they sleep on it, and tomorrow they can do what they have read about.", 1, 6); break;
    case "pairable": if (once("pairable")) story(s, "They have slept on it. Two who hold hands can become one now.", "Tap two of them, one after the other.", "pairable", 0, 2.7, 24); break;
    case "able": if (daily(s, "able", 3)) news(s, `${n} has slept on it. ${grewOf(o, e.page)}`, 1, 12); break;
    case "bigeye": if (e.asleep) reply(s, "Something big is lying there, and sleeps.", "It is too dark down there for it."); else if (!e.wise) reply(s, s.lab.down && s.one ? `It looks at you. ${s.one.name} is trying to talk to it.` : "It looks at you, and does not understand a word.", s.lab.down ? "" : "Perhaps a great one can talk to it."); else if (times("leviathan", 1)) reply(s, "“I am a leviathan,” it says. “And I am still growing.”", "Tap one of them now, and it comes to read a star."); else reply(s, "The big eye is listening. Tap one of them, and it comes to read a star."); break;
    case "wish": reply(s, e.comes ? `${who} swims to the big eye too.` : e.dawn ? `They are only just waking up. Soon the big eye calls ${who}.` : e.night ? `It is too late for that today. Tomorrow it calls ${who}.` : `${who} has no time just now, but the big eye will call it.`); break;
    case "dips": if (!s.dream && !same("dips") && times("dips", 4)) story(s, `The big eye lets ${e.star.name} shine into one of the eggs.`, "Whoever comes out of it will have the eye of that star.", "dips", 0, 2, 12); break;
    /* ---- two who are one, or three, or four ---- */
    case "unite": { const l = e.ids.map(id => name(s, id)); me.wait = me.wait.filter(q => !/ hold hands now\.$/.test(q.one) && !e.was.some(w => q.one.startsWith(w))); story(s, e.n === 2 ? `${l[0]} and ${l[1]} are one now. Its name is ${e.name}.` : `${e.was[0]} has let somebody in. Now it is ${e.name}, and has ${eyes(e.n)}.`, times("unite", 2) ? "Every light feeds all of it, and its eyes look together." : "", "unite", 0, 2.5, DAYLONG, so(() => true)); break; }
    case "odds": { const t = ODDS[e.why](name(s, e.one), name(s, e.other), e.name); if (times("odds" + e.why, 2)) story(s, t, times("odds", 2) ? `That makes ${e.name} sad. A few lights from you would help.` : "", "odds", 0, 2, 4); else if (daily(s, "odds", 3)) news(s, t, 1, 3); break; }
    case "parted": { const go = e.go.map(id => name(s, id)); me.wait = me.wait.filter(q => !q.one.startsWith(e.name) && q.of !== "odds"); story(s, `${e.name} was not happy. ${e.stay.length ? `Now it is ${listed(e.stay)} again${go.length ? `, and ${listed(go)} ${go.length > 1 ? "swim" : "swims"} alone` : ""}.` : e.ids.length > 2 ? `It is ${someOf(e.ids.length)} again.` : "They are two again."}`, e.one !== undefined ? HARD.alone(name(s, e.one)) : WHY[e.why] || "", "parted", 0, 2.65, DAYLONG, s => !s.one || !s.one.ids.some(id => e.ids.includes(id))); break; }
    case "steady": story(s, `${e.name} is happy, and stays as it is.`, times("steady", 3) ? "It does not grow old any more." : "", "steady", 0, 2.2, DAYLONG, so(b => b.sure !== null && !b.last)); break;
    case "aged": story(s, `${e.name} has grown old with its children. Tonight all of it goes up to the stars.`, "", "aged", 0, 2.45, DAYLONG, so(b => b.last && b.mode !== "go")); break;
    case "duet": if (times("duet", 2)) news(s, `${them(e.ids)[0]} sings with ${number(e.ids.length)} voices.`, 1, 3); break;
    case "brood": story(s, `${e.name} would like a child.`, times("brood", 2) ? "One grows old with children. It wants one all the same." : "", "brood", 0, 2, 4); break;
    case "pangs": news(s, `${e.name} is hungry. Every light feeds all of it.`, 2, 6, true); break;
    case "spotted": if (times("spotted", 2)) news(s, `All of ${who} looks at the light now, so it does not miss.`, 1, 2.5); break;
    case "goes": put(s, `${e.name} goes up to the stars, all of it together.`, "", 2, "goes"); break;
    /* ---- what lies in the sand ---- */
    case "bottle": story(s, "Something comes floating from the dock.", "It is a bottle, and there is a picture in it.", "bottle", 0, 2.7, 30); break;
    case "curious": if (e.sent) reply(s, `${who} goes to have a look at it.`); else if (times("curious", 5)) news(s, e.key === "note" ? `${who} has seen the bottle, and swims there.` : `${who} has seen something in the sand, and swims there.`, 1, 3); break;
    case "thing": { const [one, two] = THINGS[e.key]; if (e.found || e.key === "note") reply(s, one + ". " + two, "Tap one of them, and it goes there."); else reply(s, "Something is stuck in the sand there.", "Tap one of them, and it goes to have a look."); break; }
    case "notnow": reply(s, e.dawn ? "They are only just waking up." : e.night ? "It is too late for that today." : `${who} has no time just now.`); break;
    case "shut": { const t = SHUT[e.key] && SHUT[e.key][e.why]; if (t && times("shut" + e.key + e.why, 2)) story(s, ...t(e.name), "shut", 0, 2.1); break; }
    case "find": if (e.first) story(s, FOUND[e.key][0](e.name), FOUND[e.key][1], "find", 0, 2.5, DAYLONG, ever); else if (daily(s, "find", 2)) news(s, FOUND[e.key][0](e.name), 1, 3); break;
    case "self": if (e.first) story(s, `${e.name} looks into the mirror, and sees somebody. It is ${e.name}.`, "Whoever has seen itself does not grow old by itself.", "self", 0, 2.5, DAYLONG, ever); else story(s, `${e.name} looks into the mirror, and knows who that is.`, "", "self", 0, 2, 24); break;
    case "shape": if (e.first) story(s, `${e.name} looks into the kaleidoscope, and sees the shape of what it knows.`, `It is ${e.page.title}. The star button keeps a book of them.`, "shape", 0, 2.5, DAYLONG, ever); else if (!e.again) story(s, `What ${e.name} knows has a new shape: ${e.page.title}.`, times("shape", 2) ? "Nobody has ever seen that one." : "", "shape", 0, 2, DAYLONG, ever); else if (daily(s, "again", 2)) news(s, `What ${e.name} knows has the shape of ${e.page.title}.`, 1, 3); break;
    case "me": story(s, `${e.name} looks at the picture, and it is a picture of ${e.name}.`, "Somebody is waiting for it, in a house with a round window.", "me", 0, 2.8, 16); break;
    /* ---- and the one who leaves ---- */
    case "exit": sweep(); put(s, `${e.name} has slept on it, and knows where it belongs.`, "It swims to the dock.", 2, "exit"); break;
    case "bubbles": put(s, "It gathers bubbles round itself.", "", 2, "bubbles"); break;
    case "pops": put(s, "But the first one bursts.", "", 2, "pops"); break;
    case "wraps": under("pops", "So it takes more of them."); break;
    case "holds": put(s, "And that one holds.", "", 2, "wrapped"); break;
    case "slap": if (e.i === 1) put(s, "It gets hold of the dock.", "", 2, "grips"); break;
    case "slips": put(s, "But wet wood is slippery.", "", 2, "slips"); break;
    case "clings": put(s, "So it takes the post.", "", 2, "clings"); break;
    case "haul": if (e.i === 2) put(s, "And up it gets, bubble and all.", "", 2, "upthere"); break;
    case "waves": put(s, "It looks back once more.", "", 2, "waves"); break;
    case "pad": if (!e.i) put(s, "And off it goes, hand over hand.", "", 2, "crawls", 4); break;
    case "rolls": put(s, "It falls over, and finds out that it can roll.", "", 2, "rolls", 6); break;
    case "leaps": put(s, "And into the next Eyequarium it goes.", "", 2, "leaps", 8); break;
    case "moon": story(s, `${e.name} is on the Moon now.`, "And here it is getting dark.", "moon", 0, 2.7, 45); break;          // (this is read after the flight, when one is back at the tank)
  }
}

// what there is to say when nothing happens, or nothing if there is nothing special about today
export function idle(s, day){
  const l = s.lab; if (!l || !sunUp(s)) return ""; if (l.down && s.one) return s.deep.bright === null ? WAKES(s.one) : l.talk && l.talk.understood !== null ? "" : TALK[day % 2](s.one); if (!wise(s) || s.one && day % 2) return ""; return LABOR[(day >> (s.one ? 1 : 0)) % LABOR.length](s);
}
