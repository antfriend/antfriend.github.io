// The line under the tank: what is said, and for how long. Nothing here asks for anything in a hurry. A line stays at
// least as long as it takes to read it, news that has had to wait too long is dropped, and at night the line keeps
// to the dream. It knows only what sim.mjs says happened, so it can be checked without a page (tests/aquarium.test.mjs).
import { BEAT, DAY, SLOT, PAGES, awake, beatOf, dayOf, inTurn, known, ripe, soFar, sunUp, who } from "./sim.mjs"; import { CAP, FIRST, census } from "./family.mjs"; import { SEASON, aboutOf, big, censusOf, count, eyes, lineOf, listed, grewOf, nth, number, outOf, someOf, waitOf, wayOf } from "./story.mjs"; import { EGGS, FIVE, LISTENS, WHOLE, chainOf, five, together5, tonight } from "./together.mjs"; import { LAMPS, elders, learns, shines } from "./deep.mjs"; import { bodyOf } from "./bodies.mjs"; import { WAITS, going, leaver } from "./finds.mjs"; import { OFFERS, choosing, wise } from "./lab.mjs"; import { ALONE, DAYLONG, idle, lasts, tells } from "./lines.mjs"; import { BUBBLE, COMES, SEWS, hunger, on, ready, round, sewn } from "./dock.mjs";

export const need = t => t ? 1 + t.split(/\s+/).length / 3.2 : 0;                       // seconds to read it, for somebody who is also looking at the tank
const WHERE = { up:"above", along:"in the current", down:"below" }, TO = { up:"up", along:"along the current", down:"down" };
const TIPS = ["They only eat what they look at. Tap the water in front of an eye.", "Feed one while it looks up, and it grows into a climber. Down, and it grows into a diver.", "The round windows open their books. Tap one to read it."];
const LATER = ["Whoever has more than it needs grows a bud. Two of those can have a child.", "Feed the ones whose stories you want to last. They will have the most children.", "The star button shows the sky, and who came from whom.", "The button with the two arrows makes the days go by faster."];
const SHARE = ["Tap two of them, one after the other, and they come together.", "Those who hold hands share what they catch, and do not grow old.", "When five who are grown hold hands, something new begins."];
const GREAT = [o => `What one eye of ${o.name} sees, all of it goes after.`, () => "Every night it dreams a story of one of them. Whoever caught the most comes first.", (o, n) => n < EGGS ? "When it has five eggs, it lays them on the stones." : "Before the sun goes down, it lays them on the stones."];
// when there is a dock: what it is about then, and what one hears before there is one (by the number of the noise)
const DOCK = [o => `Nobody has to teach ${o.name}. When it has had enough to eat, it goes to the bubble and practises.`, GREAT[1], (o, n, all, free) => all ? n >= EGGS ? free ? "It has all its eggs, and there is room in the bubble for all of it." : "This evening it goes to the dock, for there is room in the bubble for all of it." : "All of its eyes look together now, and there is room in the bubble for all of it." : n >= EGGS ? "It has all its eggs. But as long as the bubble gets bigger every night, it stays." : "What two of its eyes have done together by day, they know by heart in the morning."];
const HEARD = { 0:["Something knocks, up there on the right."], 1:["", "There it is again."], 2:["Now somebody is sawing."], 4:["And now somebody is hammering."], 5:["Something heavy goes up on a rope."], 7:["Uh-oh."], 9:["A dock. Nobody knows who ordered it."], 10:["", "Somebody has hung a lantern on it."] }, FOAM = ["", "The bubbles are caught under the dock, and turn to foam.", "There is more foam today, and something in it gleams.", "Glimmers have moved into the foam. Each of them has a bubble of its own."];
// in the big tank, as long as it is dark down there: how to get somebody to an elder, and what to do with two who shine
const DEEP = [s => `Tap one of them, and then ${elders(s).at(-1).name}, and it learns to make its own light.`, () => "Two who shine can go down together. Tap what gleams in the dark."];
// where nothing opens in this season, for somebody who was made to look there
const WRONG = { summer:{ down:"In summer the lights are at the top.", along:"In summer the lights are at the top." }, autumn:{ up:"In autumn the lights hang in the middle.", down:"In autumn the lights hang in the middle." }, winter:{ up:"In winter the lights are on the floor.", along:"In winter the lights are on the floor." }, spring:{} };
export const lookLine = (e, way) => `${e.name} is looking ${TO[way]}.`;

export function makeTeller(){
  const me = { one:"", two:"", level:0, since:0, until:0, of:null, wait:[], first:{}, ways:{}, read:{}, now:null, rate:1 };          // rate: how much faster than usual the clock runs. Reading takes as long as ever
  const long = t => need(t) * me.rate;
  // level 0 fills a silence, 1 is news, 2 is the story, 3 stays until it is no longer true
  // (and when the days go fast, a line that is up is read first, whatever comes after it)
  const put = (s, one, two, level, of = null, least = 0) => { if (me.rate > 1 && of !== "panel" && level < 3 && level <= me.level && s.t < me.until) return; if (me.of === "rest" && s.t >= me.until) me.read[me.one] = (me.read[me.one] || 0) + 1; Object.assign(me, { one, two, level, of, since:s.t, until:s.t + Math.max(least, long(one) + long(two)) }); };
  const news = (s, one, level = 1, keep = 2.6, now = false) => me.wait.push({ one, level, t:s.t, keep:keep * me.rate, now });
  // Since somebody talks to the big eye, so much goes on that every line of the story waits until the one before it has been read, and what matters most is the first to come (me.at): what is still
  // so, one after the other as it happened, and then the latest news. What has waited for too long is not said at all, nor what is not true any more (`holds`). What only fills a silence gives way at once, unless it is almost over, for it comes again on another day
  const starry = s => !!s.lab && s.lab.down && !!s.lab.talk && s.lab.talk.told !== null && !s.lab.talk.read, asleep = s => DAY + (starry(s) ? 8 : 2);          // in the night in which the big eye learns to read the stars, nobody dreams before it
  const lively = s => wise(s) || !!s.lab && (s.lab.down || s.lab.ask !== null);
  const story = (s, one, two = "", of = null, least = 0, level = 2, keep = 7, holds = null) => { if (!lively(s)) return put(s, one, two, level, of, least); me.wait.push({ one, two, level, t:s.t, keep:keep * me.rate, of, least, holds, calm:true, now:me.level < 1 && me.until - s.t > 2.5 }); };
  const sweep = () => me.wait = me.wait.filter(q => q.holds);          // when something great begins, all that was waiting is old news, except for what is still so: nobody should have a name that comes out of nowhere
  me.still = (s, secs) => { me.wait = []; Object.assign(me, { one:"", two:"", level:0, of:null, since:s.t, until:s.t + secs }); };      // nothing at all, for a while
  me.show = (s, one, two) => put(s, one, two, 2, "panel");         // what the player has just asked for comes before everything
  const once = k => me.first[k] ? false : me.first[k] = true, name = (s, id) => known(s, id).name, whoIs = (s, id) => (bodyOf(s, known(s, id)) || known(s, id)).name, times = (k, n) => (me.first[k] = (me.first[k] || 0) + 1) <= n;
  const soon = (s, one, two = "") => me.level < 2 || s.t >= me.until ? put(s, one, two, 1) : news(s, one, 1, 4);         // the answer to something that the player has just done
  const reply = (s, one, two = "") => { if (me.level < 3 && !s.dream) put(s, one, two, 1, "panel"); };         // and in the deep, where a tap can come to nothing, it is said at once
  // one eye has a question about a thing, and what the answer is comes under it. As long as there is none it waits for its turn, and stays where it is
  const open = (s, k) => !!s.one && !!s.one.spots && s.one.spots.some(q => q.k === k), asks = (s, k, one, two) => { put(s, one, two, 1, "ask" + k); if (me.one === one) Object.assign(me, { ask:k, told:null }); };
  const wonders = (s, k, one, two) => { if (!me.level || s.t >= me.until) asks(s, k, one, two); else me.wait.push({ one, two, level:1, t:s.t, keep:9 * me.rate, of:"ask" + k, ask:k }); };
  const answer = (s, k, two) => { me.wait = me.wait.filter(q => q.of !== "ask" + k); if (me.of !== "ask" + k || me.told === k) return me.of === "ask" + k; me.two = two; me.told = k; me.until = Math.max(me.until, s.t + long(two) + .6); return true; }, daily = (s, k, n) => times(k, n) || once(k + dayOf(s));
  const busy = s => !!leaver(s) || !!s.one && ["ring", "lay", "rise"].includes(s.one.mode);                                                // these have lines of their own, one after the other
  const hungry = (s, o) => { const way = wayOf(o), no = s.fam && o.adult && WRONG[s.season][way]; return `${o.name} is hungry. ${no ? `It looks ${TO[way]}. ${no}` : `It looks for its food ${WHERE[way]}.`}`; };

  me.hear = (e, s) => {
    if (leaver(s) && !ALONE.has(e.type) && !lasts(e)) return;
    const o = e.id !== undefined ? known(s, e.id) : null, n = o && o.name, body = o && bodyOf(s, o), all = !!body && body === s.one, whom = body ? body.name : n;
    switch (e.type){
      case "families": me.now = "families"; break; case "season": me.now = e.now; break;                     // said together with the sunrise, which comes just after it
      case "sunrise": {
        const inside = s.eyes.filter(q => q.mode === "cocoon").map(q => q.name), i = inside.length, changed = me.now; me.now = null;
        if (s.one && !changed && s.lab && s.lab.down && s.lab.log.length) put(s, `Day ${e.day}, ${s.season}. They have slept on it.`, "", 2, "sunrise");          // the two at the bottom
        else if (s.one) put(s, `Day ${e.day}${changed ? "" : ", " + s.season}. ${changed ? SEASON[changed].join(". ") : s.one.mode === "cocoon" ? "The big cocoon is moving." : s.one.name + " has " + count(s.eggs.length, "egg") + (s.eggs.length >= EGGS ? ", and that is all of them." : sewn(s) ? `, and ${ready(s) ? `all ${number(s.one.ids.length)}` : `${number(sewn(s))} of its ${number(s.one.ids.length)}`} seams ${sewn(s) > 1 ? "are" : "is"} sewn.` : ".")}`, "", 2, "sunrise");
        else if (changed === "families") put(s, "All five are grown. From now on they have children.", "", 2, "families");
        else if (s.fam) put(s, changed ? SEASON[changed].join(". ") : `Day ${e.day}, ${s.season}. ${censusOf(census(s))}.`, "", 2, "sunrise");
        else if (i) put(s, i === 1 ? `${inside[0]} is wrapped up in its story, to find out how it ends.` : `${i === 2 ? "Two" : i === 3 ? "Three" : i === 4 ? "Four" : "All five"} are wrapped up in their stories, to find out how they end.`, "", 2, "sunrise");
        else put(s, e.day === 1 ? "The sun comes up, the pump starts, and the water goes round." : `Day ${e.day}. The pump starts, and the water goes round.`, "", 2, "sunrise"); break; }
      case "hatch": if (once("hatch" + s.great.length)) news(s, "One by one, they hatch."); break;
      case "eat": if (e.all){ if (once("fed" + dayOf(s))) news(s, `${n} has caught a light, and all of them are fed.`, 1, 4); break; } if (e.body !== undefined){ if (times("fed", 3)) news(s, `${n} has caught a light, and all of ${whom} is fed.`, 1, 4); break; } { const way = wayOf(o), was = me.ways[e.id]; me.ways[e.id] = way; if (!e.way){ if (!s.dream && !telling(s)) put(s, e.alone ? `A light fell on ${n}, and ${n} is up again.` : `${n} is up again, thanks to you.`, "", 1); break; } if (o.adult) break;
        if (e.first) news(s, `${n} found food ${WHERE[e.way]}, so it will look there more often.`, 1, 5, true);
        else if (was && was !== way) news(s, `${n} looks for its food ${WHERE[way]} now.`, 1, 4); break; }
      // it had seen lights there, slept on it, hoped for another, looked, and was right. And the opposite: enough is enough
      case "learnt": news(s, `${n} hoped for a light ${WHERE[e.way]}, looked, and there it was.`, 2, 7); break;
      case "giveup": if (o.adult ? once("vain" + dayOf(s)) : once("vain" + e.id)) news(s, `${n} has looked ${TO[e.way]} ${e.n} times in vain. ${s.fam && o.adult && WRONG[s.season][e.way] || "It tries something else now."}`, 1, 5); break;
      case "miss": if (o.meals && once("miss")) news(s, `${n} missed. It is still learning.`); break;
      case "bonk": if (!o.adult && awake(o) && e.v > 20 && once("bonk")) news(s, "They only eat what they look at.", 1, 5); break;
      case "glance": if (once("glance")) news(s, `${n} watched ${name(s, e.to)} catch a light.`); break;
      case "whee": if (!s.fam && once("whee" + e.id)) news(s, `${n} rides the bubbles to the top.`); break;
      case "pals": if (!known(s, e.a).adult && !known(s, e.b).adult && once("pals" + [e.a, e.b])) news(s, `${name(s, e.a)} and ${name(s, e.b)} keep bumping into each other.`); break;
      case "poke": if (!all && s.share && s.hello && s.hello.id === e.id && !s.deals.some(d => d.kind === "meet" && [d.a, d.b].includes(e.id)) && s.eyes.some(q => q.id !== e.id && awake(q)) && (s.big && s.deep && s.deep.bright === null && learns(s, e.id) && elders(s).length && times("elder", 8))){ reply(s, `${n} is listening. Tap ${elders(s).at(-1).name}, and ${n} learns to make a light.`, "Or tap another small one, and they come together."); break; }
        if (s.share && s.hello && s.hello.id === e.id && !s.deals.some(d => d.kind === "meet" && [d.a, d.b].includes(e.id)) && s.eyes.some(q => q.id !== e.id && awake(q)) && times("hello", 4)){ soon(s, body ? `${whom} is listening. Say hello to one of the others, and it takes its hand.` : `${n} is listening. Say hello to another one, and they come together.`); break; }
        if (!s.share){ const h = me.met, z = h && h.id !== e.id && s.t - h.t < LISTENS * BEAT && known(s, h.id); me.met = { id:e.id, t:s.t }; if (z && times(s.fam ? "wait" : "early", 3)){ me.met = null; soon(s, `It is too early to introduce ${z.name} and ${n}.`, s.fam ? "They have to live together until next spring." : "All five have to grow up first, and then a year has to pass."); break; } }          // nobody can hold hands yet, and whoever tries it should know why
        if (e.all){ if (once("look")) news(s, "All of them look at you."); break; } if (o.pokes === 2 && !o.adult && once("poke" + e.id)) news(s, `${n} knows you now.`); break;
      case "empty": if (once("empty")) news(s, "The feeder is empty. It fills again by itself."); break;
      case "hungry": if ((!o.adult || s.fam) && sunUp(s)) news(s, hungry(s, o), 1, 5); break;
      case "out": if (!s.dream && !telling(s)) put(s, `${n} is too weak to swim. Drop a light on it.`, "", 3, e.id); break;
      case "revive": if (me.level === 3 && me.of === e.id) put(s, `${n} is up again.`, "", 1); else news(s, `${n} is up again.`); break;
      case "dream": sweep(); put(s, e.page ? lineOf({ ...e.page, v:next(s, e.page) }) : waitLine(o), "", 2, "dream", SLOT * BEAT); break;
      case "emerge": { const [a, b] = outOf(o).split(", with "), brief = b && lively(s); story(s, brief ? a + "." : a + (b ? "," : ""), b && !brief ? "with " + b : "", "emerge"); break; }          // (when there is a lot going on, one can see the rest of it, and read it in the book)
      case "all": put(s, "All five have grown up, and each sings its own story.", "", 2, "all", 9); break;
      // families
      case "bud": if (once("bud")) news(s, `${n} has eaten more than it needs. See its bud?`, 1, 8); break;
      case "old": news(s, s.share ? `${n} is old. Tonight it goes up to be a star, unless somebody holds its hand.` : `${n} is old. Tonight it goes up, to be a star.`, 1, 26); break;
      case "stays": put(s, `${n} is old, but there are only three of them left. It stays another day.`, "", 2, "stays"); break;
      case "leave": { const has = s.eyes.filter(q => q !== o && q.pages.some(p => p.by.id === e.id)).map(q => q.name), k = has.length; put(s, `${n} goes up, to be a star.`, k ? `${k > 3 ? big(someOf(k)) : listed(has)} still ${k > 1 ? "have" : "has"} its stories.` : "Nobody was told its stories.", 2, "leave"); break; }
      case "born": if (e.body !== undefined){ me.wait = me.wait.filter(q => q.of !== "brood"); story(s, `${whoIs(s, e.a)} has a child: ${n}.`, "", "born", 0, 2.4, DAYLONG, s => !known(s, e.id).adult); break; } sweep(); put(s, `${name(s, e.a)} and ${name(s, e.b)} have a child: ${n}.`, "", 2, "born"); break;
      case "tell": { const line = c => `${n} tells ${c} about ${aboutOf(e.page, o)}.`; if (e.body !== undefined){ if (daily(s, "within", 2)) news(s, `${n} tells ${name(s, e.to)} about ${aboutOf(e.page, o)}, for they have one body, but not the same stories.`, 1, 6); break; } if (me.of === "tell" && !me.two){ me.two = line("it"); me.until = Math.max(s.t, me.since + long(me.one)) + long(me.two); } else story(s, line(name(s, e.to)), "", "tell"); break; }
      // they share. Somebody asks, and gets a light or does not; or you have introduced two of them
      case "refuse": news(s, `${name(s, e.to)} asks ${n} for a light, and ${n} says no.`, 1, 4); break;
      case "nothing": news(s, `${n} would give ${name(s, e.to)} a light, but has too little itself.`, 1, 5); break;
      case "give": { const z = name(s, e.to), d = s.deals.find(d => d.from === e.id && d.to === e.to); news(s, d && d.kind === "ask" ? `${z} asks ${n} for a light, and ${n} gives it one.` : `${n} gives ${z} a light.`, s.gave ? 1 : 2, 5, true); break; }
      case "meet": soon(s, `“${n}, this is ${name(s, e.to)}.”`); break;
      case "squeeze": soon(s, `${n} and ${name(s, e.to)} already belong together.`); break;
      case "hands": { const z = name(s, e.to), c = chainOf(s, e.id) || [], g = together5(s, c).length, k = e.n - g, old = (e.kept || []).map(id => name(s, id)); if (old.length){ me.wait = me.wait.filter(q => !/ is old\. /.test(q.one)); news(s, `${n} and ${z} hold hands now, so ${old.length > 1 ? "both of them stay" : old[0] + " stays"}.`, 2, 6, true); break; } news(s, !e.n ? `${whom} holds hands with ${whoIs(s, e.to)}.${bodyOf(s, known(s, e.to)) !== s.one ? "" : o.adult ? " Tonight it is let in." : ""}` : g >= FIVE ? going(s) ? `${big(someOf(e.n))} hold hands, and wait until ${s.lab.me.name} has left.` : `${big(someOf(e.n))} hold hands. Wait until the sun goes down.` : e.n >= FIVE ? `${big(someOf(e.n))} hold hands, but ${k > 1 ? someOf(k) + " are" : "one of them is"} not grown yet.` : e.n === 4 ? "Four of them hold hands. With one more, something new begins." : e.n === 3 ? "Three of them hold hands now." : `${n} and ${z} hold hands now.`, 2, 6, true); break; }
      case "gather": sweep(); put(s, `${big(someOf(e.ids.length))} hold hands, all the way round.`, "", 2, "ring", 10); break;
      case "syllable": if (me.of === "ring"){ me.two = "“" + s.one.ids.slice(0, e.i + 1).map(id => FIRST[known(s, id).cap]).join("-").toLowerCase().replace(/^./, c => c.toUpperCase()) + "”"; me.until = Math.max(me.until, s.t + long(me.two)); } break;
      case "wrapped": put(s, `Then they wrap up, all ${big(someOf(e.ids.length)).toLowerCase()} in one cocoon.`.replace("all all", "all"), "", 2, "wrapped"); break;
      case "whole": put(s, `Out comes ${e.name}.`, `It was ${someOf(e.ids.length)}, and now it is one with ${eyes(e.ids.length)}.`, 2, "whole"); break;
      case "join": me.let = me.of === "join" && s.t === me.since ? [...me.let, n] : [n]; put(s, `${listed(me.let)} ${me.let.length > 1 ? "are" : "is"} let in. Now ${e.name} has ${eyes(s.one.ids.length)}.`, "", 2, "join"); break;
      case "starving": news(s, `${e.name} is hungry. Every light feeds all of it.`, 2, 6, true); break;
      case "apart": sweep(); put(s, `There was nothing left to eat, and ${e.name} came apart.`, s.eggs.length ? `But they still hold hands, and keep the ${s.eggs.length > 1 ? count(s.eggs.length, "egg") : "egg"}.` : "But they still hold hands.", 2, "apart"); break;
      case "egg": { const q = ["And there is an egg, with this story in it.", `It is the ${nth(e.n)} of five.`]; if (me.of === "dream") me.wait.push({ one:q[0], two:q[1], level:2, t:s.t, keep:20 * me.rate }); else put(s, ...q, 2, "egg"); break; }         // as soon as the story has been read
      case "laying": sweep(); if (e.takes){ put(s, `${e.name} has five eggs now, and does not lay them.`, "It holds on to them.", 2, "keeps", 9); break; } put(s, `${e.name} has five eggs now, and lays them on the stones.`, "", 2, "laying", 11); break;
      case "lay": if (me.of === "laying"){ me.two = listed(s.eggs.slice(0, e.i + 1).map(q => q.name)) + "."; me.until = Math.max(me.until, s.t + 2.4 * me.rate); } break;
      case "soar": { const open = on(s) && s.one ? s.one.ids.length - sewn(s) : 0; put(s, `Then it goes up to the stars, all ${someOf(e.ids.length)} together.`, open ? open === s.one.ids.length ? "None of its seams was sewn." : `${big(number(open))} of its seams ${open > 1 ? "were" : "was"} still open.` : "", 2, "soar", 6); break; }
      // somebody is at work, and nobody can see who; and in the end there is a dock
      case "noise": { const [one, two] = HEARD[e.i] || []; if (s.dream || telling(s)) break; if (one){ sweep(); put(s, one, "", 2, "noise"); } else if (two && me.of === "noise"){ me.two = two; me.until = Math.max(me.until, me.since + long(me.one) + long(two)); } break; }
      case "foam": news(s, FOAM[e.n], 1, 15); break;
      case "glim": if (s.one && !me.first["glim" + s.one.no]){ me.wait = me.wait.filter(q => q.of !== "glim"); me.wait.push({ one:`A glimmer has come out, to look at ${s.one.name}. It gleams like a light.`, level:1, t:s.t, keep:8 * me.rate, of:"glim", said:"glim" + s.one.no }); } break;          // with the first of them that there is time for
      // it has seen the bubble, and goes there. Two of its eyes look into it, and what they find out is how many of them there would be room for
      case "lure": if (once("lure" + dayOf(s)) && times("lured", 4)) me.wait.push({ one:`${s.one.name} is drawn to the bubble under the dock.`, two:sewn(s) ? "The bigger it gets, the more it is drawn there." : times("seen", 1) ? "One can see another tank in it, small and far away." : "", level:1, t:s.t, keep:5 * me.rate }); break;
      case "both": if (e.k === BUBBLE){ if (!s.dream && daily(s, "peer", 3)) me.wait.push({ one:`${n} and ${name(s, e.to)} look into the bubble together.`, two:"", level:1, t:s.t, keep:4 * me.rate, of:"room" }); } break;
      case "room": { const k = sewn(s), N = s.one.ids.length, line = k >= N ? "There is room in it for all of them." : k ? `So far there is room in it for ${someOf(k)}.` : "So far there is not even room in it for one of them.", w = me.wait.find(q => q.of === "room"); if (w) w.two = line; else if (me.of === "room" && !me.two){ me.two = line; me.until = Math.max(me.until, s.t + long(line) + .4); } break; }
      // it has all its eggs, and stays: tonight one more of its seams will be sewn
      case "linger": sweep(); put(s, `${e.name} has five eggs now, but it does not leave yet.`, "Tomorrow the bubble will be bigger.", 2, "linger", 8); break;
      // one of its eyes wonders, and what comes of it is the answer
      case "wonder": if (e.help) wonders(s, e.k, `${n} sees something. Is it a light?`, times("ask", 4) ? "One eye alone cannot tell." : ""); break;
      case "verdict": { const z = name(s, e.to); if (e.light ? e.all : true){ if (!answer(s, e.k, e.by === "self" ? `It has asked ${z}, and ${e.light ? `${z} sees it too. So it is a light.` : "the two of them see a glimmer in it."}` : e.light ? `Yes. ${n} and ${z} have both seen it.` : `No. ${n} and ${z} have seen a glimmer in it.`) && daily(s, e.light ? "both" : "saw", 2)) news(s, e.light ? `${n} and ${z} have both seen it, and all of it goes after the light.` : `${n} and ${z} have seen through a glimmer.`, 1, 3); } else answer(s, e.k, "Yes. But the others have not noticed."); break; }
      case "unsure": answer(s, e.k, e.to === undefined ? "It cannot tell, so it lets it go." : "They could not tell from there."); break;
      case "vanish": answer(s, e.k, e.there ? "It is too far away now." : "Now it is gone."); break;
      case "alone": if (!answer(s, e.k, hunger(s.one.energy) ? "It is too hungry to wait." : "Now it is so near that one eye is enough.") && hunger(s.one.energy) && daily(s, "alone", 1)) news(s, `${s.one.name} is too hungry to look twice.`, 1, 4); break;
      case "burst": if (daily(s, "burst", 3)) news(s, "That was no light. It was a glimmer, and now its bubble has burst.", 1, 4, true); break;
      case "tickle": if (!answer(s, e.k, "No. You have found a glimmer.") && times("tickle", 3)) soon(s, "You have found a glimmer. It goes home as soon as somebody has seen it."); break;
      // what they have done together by day, they sleep on, and then it holds
      case "slept": { const k = e.pairs.length; if (!k || s.dream || telling(s)) break; sweep(); put(s, k > 1 ? `They have slept on it, and ${count(k, "more pair")} of eyes look together now.` : `${name(s, e.pairs[0][0])} and ${name(s, e.pairs[0][1])} have slept on it. From now on they look together.`, "", 2, "sewn"); break; }
      case "sewn": if (me.of === "sewn"){ me.two = e.n === e.of ? `All ${number(e.of)} seams are sewn. The bubble under the dock is as big as ${s.one ? s.one.name : "it"} now.` : `${big(number(e.n))} of ${number(e.of)} seams ${e.n > 1 ? "are" : "is"} sewn, and the bubble is bigger.`; me.until = Math.max(me.until, s.t + long(me.two)); } break;
      // the other way out
      case "leaves": put(s, "But it does not go up.", "It swims to the dock.", 2, "leaves"); break;
      case "heave": { const l = s.one ? round(s.one).slice(0, e.i + 1).map(id => FIRST[known(s, id).cap]).join("-").toLowerCase() : ""; if (e.i === 0) put(s, "It takes hold, and up it goes.", "", 2, "heave"); if (me.of === "heave" && l){ me.two = "“" + big(l) + (e.i === e.n - 1 ? "!”" : "”"); me.until = Math.max(me.until, s.t + long(me.two)); } break; }
      case "upon": put(s, `${e.name} is out of the water.`, "It has taken some of it along.", 2, "upon"); break;
      case "step": if (e.i === 5) put(s, "And off it goes, to the next Eyequarium.", "", 2, "walk", 6); break;
      case "crossed": sweep(); if (e.takes){ put(s, `${e.name} has arrived, with all five eggs.`, (l => l.length > 1 ? `${l.at(-2).name} was waiting there.` : "Nobody has lived here before.")(s.great.filter(g => g.over)), 2, "crossed", 5); me.wait.push({ one:"This tank is twice as wide, and twice as deep.", two:"", level:2, t:s.t, keep:20 * me.rate }); break; } put(s, `${e.name} has arrived.`, (l => l.length > 1 ? `${l.at(-2).name} was waiting there.` : "Over there, nobody has ever seen one like it.")(s.great.filter(g => g.over)), 2, "crossed", 5); me.wait.push({ one:"And here there is a tank, with five eggs at the bottom of it.", two:"", level:2, t:s.t, keep:20 * me.rate }); break;
      // the deep, and who teaches how to go there
      case "elder": if (e.own) reply(s, `Nobody has to send ${s.one.name}.`, "It goes there by itself, when it wants to know something."); else if (e.alone){ const q = s.great.find(g => g.no === e.no); reply(s, `${q.name} is listening. Tap one of the others, and it comes to be taught.`); } break;
      case "pupil": if (e.called && me.of === "panel" && s.t - me.since < BEAT) break; if (e.called) put(s, `${e.name} is calling ${n}.`, "It wants to teach it how to make a light.", 2, "pupil"); else if (e.own) put(s, `${whom} swims to ${e.name}, all by itself.`, "It wants to know how one makes a light.", 2, "pupil"); else reply(s, `${n} swims to ${e.name}, to be taught.`); break;
      case "lesson": { put(s, e.page ? `${e.name} tells ${whom} about ${aboutOf(e.page, { id:-1 })}.` : `${e.name} has a lot to tell.`, "And then, how one makes a light of one's own.", 2, "lesson"); break; }
      case "taught": news(s, `Now ${whom} has to sleep on it.`, 1, 5); break;
      case "knows": reply(s, `${n} can make its own light already.`); break;
      case "later": reply(s, e.why === "one" ? `${e.name} is teaching somebody already. One after the other.` : e.why === "night" ? "It is too late for that today. In the morning there is time." : `${n} has no time just now.`); break;
      case "shine": { if (s.one && e.ids.every(id => s.one.ids.includes(id))){ me.wait.push({ one:`${s.one.name} can make its own light now.`, two:s.deep.bright !== null ? "" : "It can go down by itself. Tap what gleams in the dark.", level:2, t:s.t, keep:14 * me.rate }); break; } const l = e.ids.map(id => name(s, id)), k = s.eyes.filter(q => q.mode !== "egg" && shines(s, q.id)).length; me.wait.push({ one:`${l.length > 3 ? big(someOf(l.length)) : listed(l)} can make ${l.length > 1 ? "their" : "its"} own light now.`, two:s.deep.bright !== null ? "" : k > 1 ? times("two", 3) ? DEEP[1]() : "" : "To go down into the dark, it takes two.", level:2, t:s.t, keep:14 * me.rate }); break; }
      case "nodive": { const z = e.id === undefined ? "" : name(s, e.id); reply(s, ...(e.why === "none" ? ["Something gleams down there, but it is too dark to go.", e.calls === null ? `${elders(s).at(-1).name} knows how one makes a light.` : `So ${elders(s).at(-1).name} calls ${name(s, e.calls)}, to show it how one makes a light.`] : e.why === "one" ? [`So far, only ${z} can make a light, and it takes two.`, e.calls === null ? "" : `So ${elders(s).at(-1).name} calls ${name(s, e.calls)}, to teach it too.`] : e.why === "night" ? ["It is too late to go down today. In the morning there is time."] : e.why === "gone" ? ["Two of them are down there already."] : e.why === "hungry" ? ["They are too hungry to go down.", "It takes two who shine, and who have had something to eat."] : ["Nobody has time to go down just now.", "It takes two who shine, and who have not been down today."])); break; }
      case "dive": reply(s, e.all ? `${s.one.name} goes down into the dark.` : `${name(s, e.ids[0])} and ${name(s, e.ids[1])} go down into the dark.`, times("dive", 2) ? "One of them shines, and the other one looks." : ""); break;
      case "back": news(s, "They have turned round, and the lamp is still dark.", 1, 5); break;
      case "kindle": if (e.n < LAMPS.length) put(s, e.n === 1 ? "It is an old lamp, and now it burns again." : `${big(number(e.n))} of the ${number(LAMPS.length)} lamps are burning.`, e.n === 1 ? `There ${LAMPS.length - e.n > 1 ? "are" : "is"} ${number(LAMPS.length - e.n)} more down there.` : "", 2, "kindle"); break;
      case "bright": sweep(); put(s, "All five lamps are burning, and one can see the bottom.", "Somebody has been lying there all the time.", 2, "bright", 8); break;
      case "ring": sweep(); put(s, "Once there was a tank, with five eggs at the bottom of it.", "", 2, "ring", 7); break;
      case "year": news(s, "A whole year has gone by.", 2, 4); break;
      default: tells(e, s, { me, put, story, news, reply, sweep, times, once, daily, name, long });
    }
  };
  // the page gets its number when it is written (sim.mjs), three quarters through the dream; this is the number it will get
  const next = (s, p) => p.v ?? (s.told[p.kind] ?? Math.abs(s.seed) % 5) + 1, waitLine = o => ripe(o) ? `${o.name} dreams its whole story through from the beginning.` : waitOf(o);
  const telling = s => s.births.some(p => p.child !== null && !p.done);

  /* The time is s.t. Call it after the events of the moment have been heard */
  me.at = s => {
    const d = s.dream, bt = inTurn(s), o = d && who(s, d.id), evening = DAY - (s.fam ? 6.5 : 8);       // when there are families, it waits until it is known who will have a child
    if (me.ask !== undefined && me.of === "ask" + me.ask && me.told !== me.ask){ if (open(s, me.ask)) me.until = Math.max(me.until, s.t + .1); else Object.assign(me, { one:"", two:"", level:0, of:null, until:s.t }); }          // (at nightfall they forget all that they were wondering about)
    if (d && me.of === "dream"){              // the second half of a dream: what it does to the body
      if (d.all){ if (!me.two && beatOf(s) - d.from >= 4){ const c = s.dreams.find(q => q.all); me.two = !c || !c.caught ? `They all dream what ${o.name} remembers.` : c.most ? `${o.name} caught the most today, so they all dream its story.` : `${o.name} has no egg yet, so they all dream its story.`; me.until = Math.max(me.until, me.since + long(me.one) + long(me.two)); } return me; }
      if (!me.two && d.page && beatOf(s) - d.from >= 4) me.two = grewOf(o, d.page) + (o.pages.length + (d.grown ? 0 : 1) < PAGES ? "" : o.energy >= .4 ? s.fam ? "" : " That makes a whole story." : ` That makes a whole story, but ${o.name} is too hungry to change.`); return me;
    }
    if (me.level === 3 && !(who(s, me.of) && who(s, me.of).mode === "out")) me.until = s.t, me.level = 0;
    if (me.level === 3 && (s.t < me.until || !me.wait.some(q => q.calm && s.t - q.t < q.keep))) return me;
    if (busy(s) || s.dock && s.dock.day === null || on(s) && s.t - s.dock.fell < 7 * BEAT) return me; if (bt >= evening && bt < DAY && me.of !== "dusk" + dayOf(s) && s.t >= me.until && !(on(s) && s.one && bt > DAY - 4) && !hush(s, bt) && (!lively(s) || long(dusk(s)) < (DAY + 3 - bt) * BEAT)){ put(s, dusk(s), "", 2, "dusk" + dayOf(s)); return me; }
    me.wait = me.wait.filter(q => s.t - q.t < q.keep && (q.ask === undefined || open(s, q.ask)) && (!q.holds || q.holds(s))); if (s.t < me.until && (me.level || !me.wait.some(q => q.now))) return me;    // a first meal need not wait for a tip to be over
    const left = room(s, bt, evening), far = room(s, bt, asleep(s), true), fits = q => long(q.one) + long(q.two) <= (q.calm ? far : left), q = me.wait.filter(q => fits(q) || q.calm && long(q.one) <= far).sort((a, b) => b.level - a.level || !!b.holds - !!a.holds || (a.holds ? a.t - b.t : b.t - a.t))[0]; if (q){ me.wait = me.wait.filter(w => w !== q && (w.keep > 20 || w.calm)); if (q.said) once(q.said); if (q.ask !== undefined) asks(s, q.ask, q.one, q.two); else put(s, q.one, fits(q) && q.two || "", q.level, q.of, q.least); return me; }
    const out = s.eyes.find(q => q.mode === "out"); if (out && !telling(s)){ put(s, `${out.name} is too weak to swim. Drop a light on it.`, "", 3, out.id); return me; }
    if (s.t > me.until + 1.5){ const t = rest(s); if (t !== me.one && long(t) <= left) put(s, t, "", 0, "rest"); }
    return me;
  };
  // seconds until the next thing that has its own time: a farewell, the dusk, a birth, a dream, somebody coming out, the sunrise
  // (somebody who comes out can wait for a line of the story, and so can the news that one of them is old)
  const room = (s, bt, evening, calm = false) => Math.min((bt < evening ? evening - bt : bt < asleep(s) ? asleep(s) - bt : 2 * DAY - bt) * BEAT, ...(s.lab && bt < DAY - 6 && s.lab.bodies.some(b => b.last && !b.brooding) ? [(DAY - 6 - bt) * BEAT] : []), ...(s.lab && s.lab.me && !s.lab.exit && bt < WAITS ? [(WAITS - bt) * BEAT] : []), ...(s.eyes.some(q => q.old) ? (calm ? [DAY - 8] : [DAY - 17, DAY - 8]).filter(t => t > bt).map(t => (t - bt) * BEAT) : []), ...s.births.filter(p => !p.done).map(p => (p.at - beatOf(s)) * BEAT), ...s.dreams.filter(d => !d.done).map(d => (d.at - beatOf(s)) * BEAT), ...s.eyes.filter(q => q.mode === "cocoon" && bt < DAY && !calm).map(q => q.till - s.t), ...(s.share ? [tonight(s) === "ring" && DAY - 7, s.one && s.eggs.length >= EGGS && DAY - (ready(s) ? 30 : 18), s.one && s.one.mode === "cocoon" && 8, s.great.length && !s.dock && COMES, on(s) && s.dock.log.length && SEWS].filter(t => t > bt).map(t => (t - bt) * BEAT) : []));
  // the evening is not announced while somebody tells the big eye its last story, nor just before a body goes up to the stars, nor when somebody has just left
  const hush = (s, bt) => { const l = s.lab, t = l && l.talk; return !!l && (!!l.exit && l.exit.gone === dayOf(s) || !!t && (!!t.tell || t.told === dayOf(s)) || bt < DAY - 5 && l.bodies.some(b => b.last && !b.brooding)); };
  const young = s => s.eyes.filter(q => !q.adult && q.mode !== "cocoon" && q.mode !== "egg"), sorry = s => s.eyes.filter(q => (!q.adult || s.fam) && !["cocoon", "egg", "rise", "one"].includes(q.mode) && q.energy < .3).sort((a, b) => a.energy - b.energy);
  function dusk(s){
    const h = sorry(s).map(q => q.name), all = young(s), l = s.lab; if (s.one && l && l.down && l.talk && l.talk.understood !== null) return `The sun is going down. Tomorrow ${s.one.name} tells it everything.`; if (s.one && l && l.down && l.log.length) return "The sun is going down. Tonight they sleep on it.";
    if (!s.one && l && l.me && !l.exit && five(s)) return `The sun is going down. Those who hold hands wait until ${l.me.name} has left.`;
    if (s.one) return `The sun is going down, and ${s.one.name} ${s.one.energy < WHOLE ? "is too hungry to dream" : "is getting sleepy"}.`;
    if (s.fam){ const p = s.births.filter(p => !p.done); if (p.length) return `The sun is going down. ${p.length > 1 ? big(count(p.length, "pair")) + " of them" : name(s, p[0].a) + " and " + name(s, p[0].b)} have enough to spare for a child.`; if (s.eyes.filter(q => q.mode !== "rise").length < CAP && !h.length) return "The sun is going down, and no two of them have enough to spare for a child."; }
    if (h.length) return `The sun is going down, and ${h.length > 3 ? someOf(h.length) : listed(h)} ${h.length > 1 ? "are" : "is"} still hungry.`; return !s.fam && all.length && dayOf(s) === 1 ? "The sun is going down, and they are getting sleepy. At night they dream." : "The sun is going down, and they are getting sleepy.";
  }
  function rest(s){
    if (!sunUp(s)) return starry(s) || young(s).length || s.births.some(p => !p.done) ? "" : "The water is still, and the moon is up.";
    const h = sorry(s).filter(awake)[0]; if (h) return hungry(s, h);
    const w = young(s).find(q => q.pages.length >= PAGES && awake(q) && q.energy < .4); if (w) return waitOf(w);
    if (inTurn(s) < 12 && dayOf(s) === 1) return me.one; const deep = idle(s, dayOf(s)); if (deep && (me.read[deep] || 0) < 2) return deep; if (s.lab && s.lab.down) return ""; const dark = s.big && s.deep && s.deep.bright === null && elders(s).length && dayOf(s) % 2 === 0 && s.eyes.some(q => q.mode !== "one" && q.mode !== "egg"), tip = dark ? DEEP[s.eyes.filter(q => q.mode !== "egg" && shines(s, q.id)).length > 1 ? 1 : 0](s) : s.one ? (on(s) ? DOCK : GREAT)[s.eggs.length < EGGS ? (dayOf(s) - s.one.no) % 3 : 2](s.one, s.eggs.length, ready(s), !!s.big && !(s.lab && (s.lab.down || s.lab.wise !== null)) && (inTurn(s) <= OFFERS || choosing(s))) : s.share ? SHARE[(dayOf(s) - s.share) % 3] : s.fam ? LATER[dayOf(s) - s.fam.day] : young(s).length && TIPS[dayOf(s) - 1]; return tip && (me.read[tip] || 0) < 2 ? tip : "";
  }
  return me;
}

// the book: what it would dream of, if night came now
const OF = { up:"the light above", along:"the light in the current", down:"the light below", friend:"O", ride:"the bubbles", moon:"the moon", hungry:"being hungry", you:"you" };
export function soonOf(s, e){
  if (e.mode === "out") return `${e.name} is too weak to swim. Drop a light on it.`; if (e.adult) return ""; if (e.mode === "egg") return e.pages.length ? `${e.name} has a story already, and hatches in the morning.` : ""; if (e.mode === "cocoon") return `${e.name} is in its cocoon. It comes out in the morning.`; if (ripe(e)) return `${e.name} has a whole story, and will wrap up in it tonight.`; if (e.pages.length >= PAGES) return waitOf(e);
  if (s.dream && s.dream.id === e.id) return `${e.name} is dreaming.`; const p = soFar(e); return p ? `If the moon came up now, ${e.name} would dream of ${p.kind === "friend" ? known(s, p.who).name : OF[p.kind]}.` : `Nothing new has happened to ${e.name} yet today.`;
}
