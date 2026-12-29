// The line under the tank: what is said, and for how long. Nothing here asks for anything in a hurry. A line stays at
// least as long as it takes to read it, news that has had to wait too long is dropped, and at night the line keeps
// to the dream. It knows only what sim.mjs says happened, so it can be checked without a page (tests/aquarium.test.mjs).
import { BEAT, DAY, SLOT, PAGES, awake, beatOf, dayOf, inTurn, known, ripe, soFar, sunUp, who } from "./sim.mjs"; import { CAP, census } from "./family.mjs"; import { SEASON, aboutOf, big, censusOf, count, lineOf, listed, grewOf, outOf, someOf, waitOf, wayOf } from "./story.mjs";

export const need = t => t ? 1 + t.split(/\s+/).length / 3.2 : 0;                       // seconds to read it, for somebody who is also looking at the tank
const WHERE = { up:"above", along:"in the current", down:"below" }, TO = { up:"up", along:"along the current", down:"down" };
const TIPS = ["They only eat what they look at. Tap the water in front of an eye.", "Feed one while it looks up, and it grows into a climber. Down, and it grows into a diver.", "The round windows open their books. Tap one to read it."];
const LATER = ["Whoever has more than it needs grows a bud. Two of those can have a child.", "Feed the ones whose stories you want to last. They will have the most children.", "The star button shows the sky, and who came from whom.", "The ×4 button makes the days go by faster."];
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
  me.still = (s, secs) => { me.wait = []; Object.assign(me, { one:"", two:"", level:0, of:null, since:s.t, until:s.t + secs }); };      // nothing at all, for a while
  me.show = (s, one, two) => put(s, one, two, 2, "panel");         // what the player has just asked for comes before everything
  const once = k => me.first[k] ? false : me.first[k] = true, name = (s, id) => known(s, id).name;
  const hungry = (s, o) => { const way = wayOf(o), no = s.fam && o.adult && WRONG[s.season][way]; return `${o.name} is hungry. ${no ? `It looks ${TO[way]}. ${no}` : `It looks for its food ${WHERE[way]}.`}`; };

  me.hear = (e, s) => {
    const o = e.id !== undefined ? known(s, e.id) : null, n = o && o.name;
    switch (e.type){
      case "families": me.now = "families"; break; case "season": me.now = e.now; break;                     // said together with the sunrise, which comes just after it
      case "sunrise": {
        const inside = s.eyes.filter(q => q.mode === "cocoon").map(q => q.name), i = inside.length, changed = me.now; me.now = null;
        if (changed === "families") put(s, "All five are grown. From now on they have children.", "", 2, "families");
        else if (s.fam) put(s, changed ? SEASON[changed].join(". ") : `Day ${e.day}, ${s.season}. ${censusOf(census(s))}.`, "", 2, "sunrise");
        else if (i) put(s, i === 1 ? `${inside[0]} is wrapped up in its story, to find out how it ends.` : `${i === 2 ? "Two" : i === 3 ? "Three" : i === 4 ? "Four" : "All five"} are wrapped up in their stories, to find out how they end.`, "", 2, "sunrise");
        else put(s, e.day === 1 ? "The sun comes up, the pump starts, and the water goes round." : `Day ${e.day}. The pump starts, and the water goes round.`, "", 2, "sunrise"); break; }
      case "hatch": if (once("hatch")) news(s, "One by one, they hatch."); break;
      case "eat": { const way = wayOf(o), was = me.ways[e.id]; me.ways[e.id] = way; if (!e.way){ if (!s.dream && !telling(s)) put(s, e.alone ? `A light fell on ${n}, and ${n} is up again.` : `${n} is up again, thanks to you.`, "", 1); break; } if (o.adult) break;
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
      case "poke": if (o.pokes === 2 && !o.adult && once("poke" + e.id)) news(s, `${n} knows you now.`); break;
      case "empty": if (once("empty")) news(s, "The feeder is empty. It fills again by itself."); break;
      case "hungry": if ((!o.adult || s.fam) && sunUp(s)) news(s, hungry(s, o), 1, 5); break;
      case "out": if (!s.dream && !telling(s)) put(s, `${n} is too weak to swim. Drop a light on it.`, "", 3, e.id); break;
      case "revive": if (me.level === 3 && me.of === e.id) put(s, `${n} is up again.`, "", 1); else news(s, `${n} is up again.`); break;
      case "dream": me.wait = []; put(s, e.page ? lineOf({ ...e.page, v:next(s, e.page) }) : waitLine(o), "", 2, "dream", SLOT * BEAT); break;
      case "emerge": { const [a, b] = outOf(o).split(", with "); put(s, a + (b ? "," : ""), b ? "with " + b : "", 2, "emerge"); break; }
      case "all": put(s, "All five have grown up, and each sings its own story.", "", 2, "all", 9); break;
      // families
      case "bud": if (once("bud")) news(s, `${n} has eaten more than it needs. See its bud?`, 1, 8); break;
      case "old": news(s, `${n} is old. Tonight it goes up, to be a star.`, 1, 26); break;
      case "stays": put(s, `${n} is old, but there are only three of them left. It stays another day.`, "", 2, "stays"); break;
      case "leave": { const has = s.eyes.filter(q => q !== o && q.pages.some(p => p.by.id === e.id)).map(q => q.name), k = has.length; put(s, `${n} goes up, to be a star.`, k ? `${k > 3 ? big(someOf(k)) : listed(has)} still ${k > 1 ? "have" : "has"} its stories.` : "Nobody was told its stories.", 2, "leave"); break; }
      case "born": me.wait = []; put(s, `${name(s, e.a)} and ${name(s, e.b)} have a child: ${n}.`, "", 2, "born"); break;
      case "tell": { const line = c => `${n} tells ${c} about ${aboutOf(e.page, o)}.`; if (me.of === "tell" && !me.two){ me.two = line("it"); me.until = s.t + long(me.two); } else put(s, line(name(s, e.to)), "", 2, "tell"); break; }
      case "year": news(s, "A whole year has gone by.", 2, 4); break;
    }
  };
  // the page gets its number when it is written (sim.mjs), three quarters through the dream; this is the number it will get
  const next = (s, p) => p.v ?? (s.told[p.kind] ?? Math.abs(s.seed) % 5) + 1, waitLine = o => ripe(o) ? `${o.name} dreams its whole story through from the beginning.` : waitOf(o);
  const telling = s => s.births.some(p => p.child !== null && !p.done);

  /* The time is s.t. Call it after the events of the moment have been heard */
  me.at = s => {
    const d = s.dream, bt = inTurn(s), o = d && who(s, d.id), evening = DAY - (s.fam ? 6.5 : 8);       // when there are families, it waits until it is known who will have a child
    if (d && me.of === "dream"){              // the second half of a dream: what it does to the body
      if (!me.two && d.page && beatOf(s) - d.from >= 4) me.two = grewOf(o, d.page) + (o.pages.length + (d.grown ? 0 : 1) < PAGES ? "" : o.energy >= .4 ? s.fam ? "" : " That makes a whole story." : ` That makes a whole story, but ${o.name} is too hungry to change.`); return me;
    }
    if (me.level === 3 && !(who(s, me.of) && who(s, me.of).mode === "out")) me.until = s.t, me.level = 0;
    if (me.level === 3) return me;
    if (bt >= evening && bt < DAY && me.of !== "dusk" + dayOf(s) && s.t >= me.until){ put(s, dusk(s), "", 2, "dusk" + dayOf(s)); return me; }
    me.wait = me.wait.filter(q => s.t - q.t < q.keep); if (s.t < me.until && (me.level || !me.wait.some(q => q.now))) return me;    // a first meal need not wait for a tip to be over
    const left = room(s, bt, evening), q = me.wait.filter(q => long(q.one) <= left).sort((a, b) => b.level - a.level || b.t - a.t)[0]; if (q){ me.wait = me.wait.filter(w => w !== q && w.keep > 20); put(s, q.one, "", q.level); return me; }
    const out = s.eyes.find(q => q.mode === "out"); if (out && !telling(s)){ put(s, `${out.name} is too weak to swim. Drop a light on it.`, "", 3, out.id); return me; }
    if (s.t > me.until + 1.5){ const t = rest(s); if (t !== me.one && long(t) <= left) put(s, t, "", 0, "rest"); }
    return me;
  };
  // seconds until the next thing that has its own time: a farewell, the dusk, a birth, a dream, somebody coming out, the sunrise
  const room = (s, bt, evening) => Math.min((bt < evening ? evening - bt : bt < DAY + 2 ? DAY + 2 - bt : 2 * DAY - bt) * BEAT, ...(s.eyes.some(q => q.old) ? [DAY - 17, DAY - 8].filter(t => t > bt).map(t => (t - bt) * BEAT) : []), ...s.births.filter(p => !p.done).map(p => (p.at - beatOf(s)) * BEAT), ...s.dreams.filter(d => !d.done).map(d => (d.at - beatOf(s)) * BEAT), ...s.eyes.filter(q => q.mode === "cocoon" && bt < DAY).map(q => q.till - s.t));
  const young = s => s.eyes.filter(q => !q.adult && q.mode !== "cocoon" && q.mode !== "egg"), sorry = s => s.eyes.filter(q => (!q.adult || s.fam) && q.mode !== "cocoon" && q.mode !== "egg" && q.mode !== "rise" && q.energy < .3).sort((a, b) => a.energy - b.energy);
  function dusk(s){
    const h = sorry(s).map(q => q.name), all = young(s);
    if (s.fam){ const p = s.births.filter(p => !p.done); if (p.length) return `The sun is going down. ${p.length > 1 ? big(count(p.length, "pair")) + " of them" : name(s, p[0].a) + " and " + name(s, p[0].b)} have enough to spare for a child.`; if (s.eyes.filter(q => q.mode !== "rise").length < CAP && !h.length) return "The sun is going down, and no two of them have enough to spare for a child."; }
    if (h.length) return `The sun is going down, and ${h.length > 3 ? someOf(h.length) : listed(h)} ${h.length > 1 ? "are" : "is"} still hungry.`; return !s.fam && all.length && dayOf(s) === 1 ? "The sun is going down, and they are getting sleepy. At night they dream." : "The sun is going down, and they are getting sleepy.";
  }
  function rest(s){
    if (!sunUp(s)) return young(s).length || s.births.some(p => !p.done) ? "" : "The water is still, and the moon is up.";
    const h = sorry(s).filter(awake)[0]; if (h) return hungry(s, h);
    const w = young(s).find(q => q.pages.length >= PAGES && awake(q) && q.energy < .4); if (w) return waitOf(w);
    if (inTurn(s) < 12 && dayOf(s) === 1) return me.one; const tip = s.fam ? LATER[dayOf(s) - s.fam.day] : young(s).length && TIPS[dayOf(s) - 1]; return tip && (me.read[tip] || 0) < 2 ? tip : "";
  }
  return me;
}

// the book: what it would dream of, if night came now
const OF = { up:"the light above", along:"the light in the current", down:"the light below", friend:"O", ride:"the bubbles", moon:"the moon", hungry:"being hungry", you:"you" };
export function soonOf(s, e){
  if (e.mode === "out") return `${e.name} is too weak to swim. Drop a light on it.`; if (e.adult || e.mode === "egg") return ""; if (e.mode === "cocoon") return `${e.name} is in its cocoon. It comes out in the morning.`; if (ripe(e)) return `${e.name} has a whole story, and will wrap up in it tonight.`; if (e.pages.length >= PAGES) return waitOf(e);
  if (s.dream && s.dream.id === e.id) return `${e.name} is dreaming.`; const p = soFar(e); return p ? `If the moon came up now, ${e.name} would dream of ${p.kind === "friend" ? known(s, p.who).name : OF[p.kind]}.` : `Nothing new has happened to ${e.name} yet today.`;
}
