// The line under the tank: what is said, and for how long. Nothing here asks for anything in a hurry. A line stays at
// least as long as it takes to read it, news that has had to wait too long is dropped, and at night the line keeps
// to the dream. It knows only what sim.mjs says happened, so it can be checked without a page (tests/aquarium.test.mjs).
import { BEAT, DAY, SLOT, PAGES, awake, beatOf, dayOf, inTurn, ripe, soFar, sunUp } from "./sim.mjs"; import { lineOf, grewOf, outOf, waitOf, wayOf } from "./story.mjs";

export const need = t => t ? 1 + t.split(/\s+/).length / 3.2 : 0;                       // seconds to read it, for somebody who is also looking at the tank
const WHERE = { up:"above", along:"in the current", down:"below" };
const TIPS = ["They only eat what they look at. Tap the water in front of an eye.", "Feed one while it looks up, and it grows into a climber. Down, and it grows into a diver.", "The round windows open their books. Tap one to read it."];
const list = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " and " + l[l.length - 1];
export const lookLine = (e, way) => `${e.name} is looking ${{ up:"up", along:"along the current", down:"down" }[way]}.`;

export function makeTeller(){
  const me = { one:"", two:"", level:0, since:0, until:0, of:null, wait:[], first:{}, ways:{}, read:{} };
  // level 0 fills a silence, 1 is news, 2 is the story, 3 stays until it is no longer true
  const put = (s, one, two, level, of = null, long = 0) => { if (me.of === "rest" && s.t >= me.until) me.read[me.one] = (me.read[me.one] || 0) + 1; Object.assign(me, { one, two, level, of, since:s.t, until:s.t + Math.max(long, need(one) + need(two)) }); };
  const news = (s, one, level = 1, keep = 2.6, now = false) => me.wait.push({ one, level, t:s.t, keep, now });
  me.still = (s, secs) => { me.wait = []; Object.assign(me, { one:"", two:"", level:0, of:null, since:s.t, until:s.t + secs }); };      // nothing at all, for a while
  const once = k => me.first[k] ? false : me.first[k] = true, name = (s, id) => s.eyes[id].name;

  me.hear = (e, s) => {
    const o = e.id !== undefined ? s.eyes[e.id] : null, n = o && o.name;
    switch (e.type){
      case "sunrise": {
        const inside = s.eyes.filter(q => q.mode === "cocoon").map(q => q.name), i = inside.length;
        if (i) put(s, i === 1 ? `${inside[0]} is wrapped up in its story, to find out how it ends.` : `${i === 2 ? "Two" : i === 3 ? "Three" : i === 4 ? "Four" : "All five"} are wrapped up in their stories, to find out how they end.`, "", 2, "sunrise");
        else put(s, e.day === 1 ? "The sun comes up, the pump starts, and the water goes round." : `Day ${e.day}. The pump starts, and the water goes round.`, "", 2, "sunrise"); break; }
      case "hatch": if (once("hatch")) news(s, "One by one, they hatch."); break;
      case "eat": { const way = wayOf(o), was = me.ways[e.id]; me.ways[e.id] = way; if (!e.way){ if (!s.dream) put(s, e.alone ? `A light fell on ${n}, and ${n} is up again.` : `${n} is up again, thanks to you.`, "", 1); break; } if (o.adult) break;
        if (e.first) news(s, `${n} found food ${WHERE[e.way]}, so it will look there more often.`, 1, 5, true);
        else if (was && was !== way) news(s, `${n} looks for its food ${WHERE[way]} now.`, 1, 4); break; }
      case "miss": if (o.meals && once("miss")) news(s, `${n} missed. It is still learning.`); break;
      case "bonk": if (!o.adult && awake(o) && e.v > 20 && once("bonk")) news(s, "They only eat what they look at.", 1, 5); break;
      case "glance": if (once("glance")) news(s, `${n} watched ${name(s, e.to)} catch a light.`); break;
      case "whee": if (once("whee" + e.id)) news(s, `${n} rides the bubbles to the top.`); break;
      case "pals": if (!s.eyes[e.a].adult && !s.eyes[e.b].adult && once("pals" + [e.a, e.b])) news(s, `${name(s, e.a)} and ${name(s, e.b)} keep bumping into each other.`); break;
      case "poke": if (o.pokes === 2 && !o.adult && once("poke" + e.id)) news(s, `${n} knows you now.`); break;
      case "empty": if (once("empty")) news(s, "The feeder is empty. It fills again by itself."); break;
      case "hungry": if (!o.adult && sunUp(s)) news(s, `${n} is hungry. It looks for its food ${WHERE[wayOf(o)]}.`, 1, 5); break;
      case "out": if (!s.dream) put(s, `${n} is too weak to swim. Drop a light on it.`, "", 3, e.id); break;
      case "revive": if (me.level === 3 && me.of === e.id) put(s, `${n} is up again.`, "", 1); else news(s, `${n} is up again.`); break;
      case "dream": me.wait = []; put(s, e.page ? lineOf(o, { ...e.page, v:next(s, e.page) }) : waitLine(o), "", 2, "dream", SLOT * BEAT); break;
      case "emerge": { const [a, b] = outOf(o).split(", with "); put(s, a + (b ? "," : ""), b ? "with " + b : "", 2, "emerge"); break; }
      case "all": put(s, "All five have grown up, and each sings its own story.", "", 2, "all", 9); break;
    }
  };
  // the page gets its number when it is written (sim.mjs), three quarters through the dream; this is the number it will get
  const next = (s, p) => p.v ?? (s.told[p.kind] ?? Math.abs(s.seed) % 5) + 1, waitLine = o => ripe(o) ? `${o.name} dreams its whole story through from the beginning.` : waitOf(o);

  /* The time is s.t. Call it after the events of the moment have been heard */
  me.at = s => {
    const d = s.dream, bt = inTurn(s), o = d && s.eyes[d.id];
    if (d && me.of === "dream"){              // the second half of a dream: what it does to the body
      if (!me.two && d.page && beatOf(s) - d.from >= 4) me.two = grewOf(o, d.page) + (o.pages.length + (d.grown ? 0 : 1) < PAGES ? "" : o.energy >= .4 ? " That makes a whole story." : ` That makes a whole story, but ${o.name} is too hungry to change.`); return me;
    }
    if (me.level === 3 && !(s.eyes[me.of] && s.eyes[me.of].mode === "out")) me.until = s.t, me.level = 0;
    if (me.level === 3) return me;
    if (bt >= DAY - 8 && bt < DAY && me.of !== "dusk" + dayOf(s) && s.t >= me.until){ put(s, dusk(s), "", 2, "dusk" + dayOf(s)); return me; }
    me.wait = me.wait.filter(q => s.t - q.t < q.keep); if (s.t < me.until && (me.level || !me.wait.some(q => q.now))) return me;    // a first meal need not wait for a tip to be over
    const left = room(s, bt), q = me.wait.filter(q => need(q.one) <= left).sort((a, b) => b.t - a.t)[0]; if (q){ me.wait = []; put(s, q.one, "", q.level); return me; }
    const out = s.eyes.find(q => q.mode === "out"); if (out){ put(s, `${out.name} is too weak to swim. Drop a light on it.`, "", 3, out.id); return me; }
    if (s.t > me.until + 1.5){ const t = rest(s); if (t !== me.one && need(t) <= left) put(s, t, "", 0, "rest"); }
    return me;
  };
  // seconds until the next thing that has its own time: the dusk, a dream, somebody coming out, the sunrise
  const room = (s, bt) => Math.min((bt < DAY - 8 ? DAY - 8 - bt : bt < DAY + 2 ? DAY + 2 - bt : 2 * DAY - bt) * BEAT, ...s.dreams.filter(d => !d.done).map(d => (d.at - beatOf(s)) * BEAT), ...s.eyes.filter(q => q.mode === "cocoon" && bt < DAY).map(q => q.till - s.t));
  const young = s => s.eyes.filter(q => !q.adult && q.mode !== "cocoon" && q.mode !== "egg");
  function dusk(s){ const h = young(s).filter(q => q.energy < .3).map(q => q.name), all = young(s); if (!all.length) return "The sun is going down, and they are getting sleepy."; return h.length ? `The sun is going down, and ${list(h)} ${h.length > 1 ? "are" : "is"} still hungry.` : dayOf(s) === 1 ? "The sun is going down, and they are getting sleepy. At night they dream." : "The sun is going down, and they are getting sleepy."; }
  function rest(s){
    if (!sunUp(s)) return young(s).length ? "" : "The water is still, and the moon is up.";
    const h = young(s).filter(q => awake(q) && q.energy < .3).sort((a, b) => a.energy - b.energy)[0]; if (h) return `${h.name} is hungry. It looks for its food ${WHERE[wayOf(h)]}.`;
    const w = young(s).find(q => q.pages.length >= PAGES && awake(q) && q.energy < .4); if (w) return waitOf(w);
    if (inTurn(s) < 12 && dayOf(s) === 1) return me.one; const tip = TIPS[dayOf(s) - 1]; return tip && young(s).length && (me.read[tip] || 0) < 2 ? tip : "";
  }
  return me;
}

// the book: what it would dream of, if night came now
const OF = { up:"the light above", along:"the light in the current", down:"the light below", friend:"O", ride:"the bubbles", moon:"the moon", hungry:"being hungry", you:"you" };
export function soonOf(s, e){
  if (e.mode === "out") return `${e.name} is too weak to swim. Drop a light on it.`; if (e.adult || e.mode === "egg") return ""; if (e.mode === "cocoon") return `${e.name} is in its cocoon. It comes out in the morning.`; if (ripe(e)) return `${e.name} has a whole story, and will wrap up in it tonight.`; if (e.pages.length >= PAGES) return waitOf(e);
  if (s.dream && s.dream.id === e.id) return `${e.name} is dreaming.`; const p = soFar(e); return p ? `If the moon came up now, ${e.name} would dream of ${p.kind === "friend" ? s.eyes[p.who].name : OF[p.kind]}.` : `Nothing new has happened to ${e.name} yet today.`;
}
