// Tanks that are already some way on, for trying what comes later. main.js makes one of them if the address asks for it:
//
//   ?grown=7      a tank that has been looked after until all five were grown       ?year=7       the last night of their first year
//   ?together=7   a year later, when they can share                                 ?dock=7       the night after the first great one has gone
//   ?second=7     the morning on which there is a second one                        ?third=7      and a third one
//   ?big=7        the tank that it takes its eggs to                                ?thing=7      that tank on the morning on which a great one has the choice
//   ?class=7      the day on which the big eye has become a teacher                 ?moon=7       the morning on which somebody finds out how to leave
//
// The number is the seed. Nobody has made these up: each of them has been lived through from the first egg on, with somebody at the glass who has time. Only what would take many days is given to
// them here and there, and it says so where that is done. It takes some seconds, for they are some weeks old
import { advance, awake, dayOf, feed, inTurn, lookAngle, newTank, poke, sunUp, turnTo, who, TURN, WAYS } from "./sim.mjs"; import { christen, nameOf, seasonOf, settle } from "./family.mjs"; import { EGGS, chainOf } from "./together.mjs"; import { key, ready, seams } from "./dock.mjs"; import { small } from "./bodies.mjs"; import { choose, choosing } from "./lab.mjs"; import { EMBER, GREEN, isIt, loose } from "./finds.mjs";
const { cos, sin, abs, floor, max } = Math;

export const STAGES = ["grown", "year", "together", "dock", "second", "third", "big", "thing", "class", "moon"];
export const past = (stage, than) => STAGES.indexOf(stage) > STAGES.indexOf(than);

// drops a light in front of whoever is hungry and looks that way
const before = (q, e) => feed(q, e.x + cos(e.g) * (e.r + 85), e.y + sin(e.g) * (e.r + 85)), hungriest = (q, most, off) => q.eyes.filter(e => e.mode === "swim" && e.energy < most && WAYS.includes(e.look) && abs(turnTo(e.g, lookAngle(q, e))) < off).sort((a, b) => a.energy - b.energy)[0];
function raised(seed){                     // until the night after the finale is nearly over
  const q = newTank({ seed, W:1100, H:640 }); let at = 0;
  for (let i = 0; i < 12000 && !(q.done && inTurn(q) > TURN - 5); i++){ if (q.t > at && q.feeder.have){ const e = hungriest(q, .7, .3); if (e){ before(q, e); at = q.t + 4; } } advance(q, .1); } q.seen = true; return q;
}
// feeds them, and the great one too, and introduces them to each other, for as long as it takes
function company(q, there, each = () => {}){
  let at = 0, next = null, wait = 0; const hello = e => poke(q, e.id, e.x + 3, e.y + 3);
  for (let i = 0; i < 90000 && !there(); i++){ each(i);
    if (q.t > at && q.feeder.have){ const e = hungriest(q, .72, .25); if (e){ before(q, e); at = q.t + 2.5; } else if (q.one && q.one.mode === "swim" && q.one.energy < .6){ const o = q.one, z = o.x < q.W / 2 ? 1 : -1; feed(q, o.x + z * (o.R + 110), o.y); at = q.t + 5; } }
    if (q.t > wait && sunUp(q)){ wait = q.t + 1.5; const l = q.eyes.filter(awake), a = next !== null ? who(q, next) : l[floor(q.t) % max(1, l.length)]; if (next !== null){ const b = a && l.find(e => e !== a && !(chainOf(q, a.id) || []).includes(e.id)); if (b) hello(b); next = null; wait = q.t + 14; } else if (a){ hello(a); next = a.id; } }
    advance(q, .1); }
}
// what its eyes do together they need not learn first
const sewnUp = q => { if (q.one && q.dock) for (const [a, b] of q.one.seats ? seams(q.one) : []) q.dock.pairs[key(a, b)] = 200; };

/* ---- the laboratory ---- */
function laboratory(q, stage){
  // the lamps burn already, for to light them takes a week. And a great one that is there has enough to eat
  company(q, () => !!q.deep); q.deep.lamps = q.deep.lamps.map(() => q.t); q.deep.bright = q.t; q.deep.told = 1; const spare = () => { sewnUp(q); if (q.one && q.one.energy < .7) q.one.energy = .7; }, noon = () => inTurn(q);
  company(q, () => !!q.one && q.eggs.length >= EGGS && ready(q) && noon() > 8 && noon() < 9.6, spare); q.cards = ["share", "one", "dock", "deep", "sent", "bright"]; if (stage === "thing") return;
  company(q, () => choosing(q), spare); choose(q, true); company(q, () => !!q.lab.talk && q.lab.talk.read && noon() > 5.6 && noon() < 7.8, spare); q.cards.push("choice"); if (stage === "class") return;
  // and some days later, when a few of them have become one and have found out this and that, there is somebody with the colour and the eye that are in the picture, who has seen itself
  const from = dayOf(q), l = q.lab; company(q, () => !!l.me || dayOf(q) > from + 6 && noon() > 44 && noon() < 50 && q.eyes.some(e => e.mode === "swim" && e.adult && e.mate === null)); if (!l.me) shown(q, q.eyes.find(e => e.mode === "swim" && isIt(e)) || q.eyes.find(e => e.mode === "swim" && e.adult && e.mate === null && !e.old) || q.eyes.find(e => e.mode === "swim" && e.adult));
  const day = dayOf(q); company(q, () => dayOf(q) > day && noon() > 1.5); q.cards.push("wise", "two", "note");
}
function shown(q, e){
  const l = q.lab; if (!isIt(e)){ e.cap = GREEN; e.iris = EMBER; e.name = christen(q, nameOf(GREEN, EMBER)); } l.bottle ??= q.t - 60; l.seen = true; l.self[e.id] = dayOf(q); e.old = false; e.leave = null; l.finds.note = { day:dayOf(q), at:q.t, name:e.name, eyes:[{ id:e.id, name:e.name, cap:e.cap, iris:e.iris, mark:e.mark }] }; l.finds.mirror ??= { ...l.finds.note }; l.me = { id:e.id, name:e.name, at:floor(q.t / (60 / 90)) }; loose(q, e.id);
}

export function trial(stage, seed){
  const q = raised(seed); if (stage === "grown") return q; settle(q); if (stage === "year"){ company(q, () => seasonOf(q, dayOf(q) + 1) === "spring" && seasonOf(q) === "winter" && inTurn(q) > TURN - 5); q.said = []; return q; }
  q.fam.years = 1; q.said = []; if (stage === "together") return q;          // for a tank in which they can share, the year is taken as read
  const big = past(stage, "third"), there = () => big ? !!q.big : stage === "dock" ? q.great.length > 0 : q.great.length > (stage === "third" ? 1 : 0) && !!q.one && q.one.mode === "swim"; company(q, there, () => { if (big && q.one && q.one.no > 2) sewnUp(q); });
  q.cards = ["share", "one", ...(past(stage, "second") ? ["dock"] : [])]; if (past(stage, "big")) laboratory(q, stage); q.said = []; for (const g of q.great) g.seen = true; return q;
}
