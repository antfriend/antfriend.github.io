// What can be read about a tank that has families: the sky, the numbers, and what the years have done.
//
// Everybody who ever lived here has a place in the sky (`seat`, family.mjs), near the one it has its colour from. A line
// goes from each parent to its child, wide at the one and thin at the other, so a family looks like a constellation, and
// one can see which of the first five it all comes from. The numbers are what the instruments show (gauges.js), for reading.
import { WAYS, clamp, dayOf, known } from "./sim.mjs"; import { CAP } from "./family.mjs"; import { INPRINT, KINDS } from "./gauges.js"; import { PAINT } from "./art.js"; import { big, count, listed, moodOf, titleOf } from "./story.mjs"; import { SURE, UNSURE } from "./learn.mjs"; import { holds } from "./together.mjs"; import { belief, key, on as docked, seams } from "./dock.mjs";

const SVG = new Set(["svg", "g", "path", "circle", "text"]);
export function make(tag, more = {}, ...kids){
  const e = SVG.has(tag) ? document.createElementNS("http://www.w3.org/2000/svg", tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(more)) if (k === "on") for (const [type, f] of Object.entries(v)) e.addEventListener(type, f); else if (v !== null && v !== undefined && v !== false) e.setAttribute(k, v);
  e.append(...kids.filter(k => k !== null && k !== undefined && k !== "")); return e;
}

/* ---- who came from whom ---- */
export const everybody = s => [...s.gone, ...s.eyes].sort((a, b) => a.id - b.id);
const line = (s, e, next) => { const out = new Set(), go = id => { const q = known(s, id); if (!q) return; for (const k of next(q) || []) if (!out.has(k)){ out.add(k); go(k); } }; go(e.id); return out; };
export const before = (s, e) => line(s, e, q => q.from), after = (s, e) => line(s, e, q => q.kids);
export function lifeOf(s, e){              // what there is to say about one of them, in short lines
  const parents = (e.from || []).map(id => known(s, id)?.name).filter(Boolean), here = s.eyes.filter(q => q !== e && q.pages.some(p => p.by && p.by.id === e.id)).length;
  const egg = s.great.find(g => g.kids.includes(e.id)), up = s.great.find(g => g.no === e.one), hands = holds(s, e.id).map(id => known(s, id).name), one = e.mode === "one" && s.one.mode !== "ring" ? s.one : null;
  return [egg ? `Hatched from an egg of ${egg.name}.` : "", e.from ? parents.length ? `Child of ${listed(parents)}.` : "" : "One of the first five.", e.mode === "star" ? `Lived from day ${e.born} to day ${e.left}.` : e.mode === "away" ? `Lived here from day ${e.born} to day ${e.left}, and ${up && up.here ? "in the big tank" : "next door"} since then.` : e.mode === "home" ? `Born on day ${e.born}. It stayed in the first tank when the others left on day ${e.left}.` : e.born === dayOf(s) ? "Born today." : e.from ? `Born on day ${e.born}, and still swimming.` : "Still swimming.",
    e.kids.length ? `Has ${count(e.kids.length, "child").replace("childs", "children")}.` : "", here ? `${big(count(here, "other"))} in the tank ${here > 1 ? "have" : "has"} a story of its life.` : "", hands.length ? `Holds hands with ${listed(hands)}.` : "", one ? `Part of ${one.name}.` : up ? `Went ${up.over ? "over the dock" : "up"} as part of ${up.name}.` : ""].filter(Boolean);
}
const flagPath = (x, y, r) => `M${(x - r * .7).toFixed(1)} ${(y - r * 1.15).toFixed(1)}l${(r * 2).toFixed(1)} ${(r * .75).toFixed(1)}l${(-r * 2).toFixed(1)} ${(r * .75).toFixed(1)}Z`;          // somebody who went over the dock has a little flag, like those that hang under it
const starPath = (x, y, r) => { let d = ""; for (let i = 0; i < 10; i++){ const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .46 : r; d += (i ? "L" : "M") + (x + Math.cos(a) * q).toFixed(1) + " " + (y + Math.sin(a) * q).toFixed(1); } return d + "Z"; };

const gone = e => ["star", "away", "home"].includes(e.mode);
// `lens` is how near it is looked at: z times as big, and x and y are what is in the middle, from 0 to 1
export const FAR_IN = 6, focus = l => { l.z = clamp(l.z, 1, FAR_IN); const m = .5 / l.z; l.x = clamp(l.x, m, 1 - m); l.y = clamp(l.y, m, 1 - m); return l; };
// closer by k, and what is under the point (u, v), from 0 to 1, stays there
export const nearer = (l, k, u = .5, v = .5) => { const z = clamp(l.z * k, 1, FAR_IN), q = 1 / l.z - 1 / z; l.x += (u - .5) * q; l.y += (v - .5) * q; l.z = z; return focus(l); };
export function skyMap(s, W, H, chosen, pick, lens = { z:1, x:.5, y:.5 }){
  const all = everybody(s), me = known(s, chosen), up = me ? before(s, me) : new Set(), down = me ? after(s, me) : new Set(), z = lens.z, big = Math.sqrt(z), at = e => [(26 + (W - 52) * e.seat[0] - W * lens.x) * z + W / 2, (18 + (H - 44) * e.seat[1] - H * lens.y) * z + H / 2], out = ([x, y]) => x < 0 || x > W || y < 0 || y > H, mine = id => id === chosen || up.has(id) || down.has(id), root = make("svg", { viewBox:`0 0 ${W} ${H}`, width:W, height:H, role:"group", "aria-label":"Everybody who has lived in this tank" }), figures = make("g", { class:"figures", "aria-hidden":"true" }), threads = make("g", { class:"threads", "aria-hidden":"true" }), stars = make("g"), words = make("g", { "aria-hidden":"true" }); root.append(figures, threads, stars, words);
  // those who went up together are one picture, and it has a name
  const named = []; for (const g of s.great){ const P = g.ids.map(id => known(s, id)).filter(Boolean).map(at); if (P.length < 3) continue; const mid = k => P.reduce((a, p) => a + p[k], 0) / P.length, x = mid(0), y = mid(1), on = !!me && me.one === g.no; P.sort((a, b) => Math.atan2(a[1] - y, a[0] - x) - Math.atan2(b[1] - y, b[0] - x)); figures.append(make("path", { d:"M" + P.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L") + "Z", class:[on ? "on" : "", g.over ? "over" : ""].join(" ").trim() || null })); named.push([g.name, x, Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[1])), on]); }
  const bright = (a, b) => (a === chosen || up.has(a)) && (b === chosen || up.has(b)) || (a === chosen || down.has(a)) && (b === chosen || down.has(b));
  for (const c of all) for (const id of c.from || []){ const p = known(s, id); if (!p) continue; const [x, y] = at(p), [X, Y] = at(c), d = Math.hypot(X - x, Y - y) || 1, on = bright(id, c.id), w = on ? 2.6 : 1.5, nx = -(Y - y) / d * w, ny = (X - x) / d * w; threads.append(make("path", { d:`M${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)}L${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)}L${X.toFixed(1)} ${Y.toFixed(1)}Z`, class:on ? "on" : "" })); }
  for (const e of all){
    const [x, y] = at(e), r = (e.gen ? 7.5 : 10.5) * (e.big || 1) * big, p = PAINT[e.cap], alive = !gone(e), flag = e.mode === "away", g = make("g", { role:"button", tabindex:e.id === chosen ? 0 : -1, "data-id":e.id, class:mine(e.id) ? "mine" : "", "aria-label":`${e.name}. ${lifeOf(s, e).join(" ")}`, "aria-pressed":String(e.id === chosen), on:{ click:() => pick(e.id) } });
    g.append(make("circle", { cx:x, cy:y, r:22, class:"hit" }), ...(e.id === chosen ? [make("circle", { cx:x, cy:y, r:r + 9, class:"chosen" })] : []), ...(alive ? [make("circle", { cx:x, cy:y, r:r + 4, class:"alive" })] : []), ...(flag ? [make("path", { d:`M${(x - r * .7).toFixed(1)} ${(y - r * 1.2).toFixed(1)}v${(r * 2.5).toFixed(1)}`, class:"pole" })] : []), make("path", { d:(flag ? flagPath : starPath)(x, y, r), fill:p.light, class:"star" }), make("circle", { cx:flag ? x - r * .1 : x, cy:flag ? y - r * .4 : y, r:r * .3, fill:PAINT[e.iris].iris[2] })); stars.append(g);
  }
  // names, as far as there is room for them: the chosen one first, then the first five, then those who are still here
  const put = []; for (const [name, x, top, low] of named.sort((a, b) => b[4] - a[4])){ if (x < 0 || x > W) continue; const wide = name.length * 7.6 + 6, X = clamp(x, wide / 2 + 2, W - wide / 2 - 2); for (const Y of [top - 17, low + 31, top - 31, low + 45]){ const q = [X - wide / 2, Y - 12, X + wide / 2, Y + 3]; if (Y > H - 3 || Y < 13 || put.some(b => q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1])) continue; put.push(q); words.append(make("text", { x:X.toFixed(1), y:Y.toFixed(1), class:"figure" }, name)); break; } }
  const rank = e => e.id === chosen ? 0 : !e.gen ? 1 : !gone(e) ? 2 : mine(e.id) ? 3 : z > 1.6 ? 4 : 9;          // from near there is room for everybody's
  for (const e of [...all].sort((a, b) => rank(a) - rank(b) || b.id - a.id)){ if (rank(e) > 8) break; const [x, y] = at(e); if (out([x, y])) continue; const wide = e.name.length * 7.4 + 6, X = clamp(x, wide / 2 + 2, W - wide / 2 - 2), r = (e.gen ? 7.5 : 10.5) * (e.big || 1) * big + (gone(e) ? 0 : 4) + (e.id === chosen ? 6 : 0); for (const Y of [y + r + 13, y - r - 5]){ const q = [X - wide / 2, Y - 12, X + wide / 2, Y + 3]; if (Y > H - 3 || Y < 13 || put.some(b => q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1]) || all.some(o => { if (o === e) return false; const [u, v] = at(o); return u > q[0] - 5 && u < q[2] + 5 && v > q[1] - 5 && v < q[3] + 5; })) continue; put.push(q); words.append(make("text", { x:X.toFixed(1), y:Y.toFixed(1), class:e.id === chosen ? "chosen" : "" }, e.name)); break; } }
  // the arrow keys go through them in the order in which they came
  root.addEventListener("keydown", ev => { const step = { ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1 }[ev.key]; if (step){ ev.preventDefault(); const i = all.findIndex(e => e.id === chosen); pick(all[(i + step + all.length) % all.length].id, true); } else if (ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); pick(chosen, true, true); } });
  return root;
}

/* ---- how they all are, in numbers ---- */
export function numbers(s, open){
  const head = ["", "how full", "hope up", "hope along", "hope down", "looks", "a light came", "plan", "failed in a row", "meals", "to spare", "children"];
  const row = e => {
    const log = e.log.filter(q => q.v >= 0 && q.of === undefined), looks = WAYS.reduce((a, w) => a + e.tally[w][0], log.length), came = WAYS.reduce((a, w) => a + e.tally[w][1], log.filter(q => q.v).length), inside = e.mode === "egg" || e.mode === "cocoon";
    const cells = [inside ? "" : Math.round(100 * e.energy) + " %", ...WAYS.map(w => e.hope[w]), looks, looks ? `${came} (${Math.round(100 * came / looks)} %)` : "0", e.plan || "none", e.plan ? `${e.vain} of ${e.nature.patient}` : "", e.meals, s.fam && e.adult ? e.bud.toFixed(1) : "", e.kids.length];
    return make("tr", {}, make("th", { scope:"row" }, make("button", { on:{ click:() => open(e.id) }, title:moodOf(e) }, e.name)), ...cells.map((t, i) => make("td", { class:e.plan && WAYS[i - 1] === e.plan ? "plan" : null }, String(t))));
  };
  const box = make("div", { class:"wide", tabindex:0, role:"region", "aria-label":"The numbers of everybody in the tank" }, make("table", {}, make("thead", {}, make("tr", {}, ...head.map(t => t ? make("th", { scope:"col" }, t) : make("td", {})))), make("tbody", {}, ...s.eyes.map(row))));
  const o = s.one && s.one.mode !== "ring" ? s.one : null, own = o && [...o.ids].filter(id => o.fed[id]).sort((a, b) => o.fed[b] - o.fed[a]).map(id => `${known(s, id).name} ${o.fed[id]}`), out = o ? [make("p", { class:"note" }, `${o.name} is ${Math.round(100 * o.energy)} % full, and has ${count(s.eggs.length, "egg")} of five. ${own.length ? "Lights caught today: " + listed(own) + "." : "It has caught nothing yet today."}`)] : [];
  return [...out, ...pairs(s, o), box, make("p", { class:"note" }, `A hope goes from 0 to 255: how sure it is that a light will come if it looks there. ${UNSURE} is no idea at all, and from ${SURE} on it makes a plan of the best one. By day it only counts its looks. At night it sleeps on them, and then the hopes move.`)];
}

/* ---- the seams of the great one: how sure two that sit side by side are that together they see more than one of them does ---- */
function pairs(s, o){
  if (!o || !docked(s) || !o.day) return []; const name = id => known(s, id).name, today = (a, b) => s.dock.log.filter(q => q.way === key(a, b) && q.v >= 0), rows = seams(o).map(([a, b]) => { const h = belief(s, a, b), l = today(a, b), own = l.filter(q => q.of === undefined); return make("tr", {}, make("th", { scope:"row" }, `${name(a)} and ${name(b)}`), ...[h, own.length || "", own.length ? own.filter(q => q.v).length : "", l.length - own.length || "", h >= SURE ? "sewn" : ""].map((t, i) => make("td", { class:!i && h >= SURE ? "plan" : null }, String(t)))); });
  return [make("div", { class:"wide", tabindex:0, role:"region", "aria-label":"The seams of " + o.name }, make("table", {}, make("thead", {}, make("tr", {}, ...["", "how sure", "looked today", "could tell", "saw it done", "seam"].map(t => t ? make("th", { scope:"col" }, t) : make("td", {})))), make("tbody", {}, ...rows))), make("p", { class:"note" }, `How sure two that sit side by side are that together they see more than one eye does. It is learned like the hopes: ${UNSURE} is no idea at all, and from ${SURE} on the seam between them is sewn. Then what the two of them say adds up, and that is enough to set all of it going. One eye alone is not.`)];
}

/* ---- whom they trust: a hope of getting a light when they ask, learned like the others ---- */
export function trusts(s, open){
  const all = s.eyes.filter(e => e.mode !== "one" && e.mode !== "egg"); if (!s.share || all.length < 2) return [];
  const row = e => make("tr", {}, make("th", { scope:"row" }, make("button", { on:{ click:() => open(e.id) }, title:moodOf(e, s) }, e.name)), ...all.map(o => { const t = e.trust[o.id] ?? UNSURE, held = holds(s, e.id).includes(o.id); return o === e ? make("td", {}, "") : make("td", { class:[t >= SURE ? "plan" : "", held ? "held" : ""].join(" ").trim() || null, title:held ? "They hold hands" : null }, String(t)); }));
  return [make("h3", { style:"margin-top:18px" }, "Whom they trust"), make("div", { class:"wide", tabindex:0, role:"region", "aria-label":"How sure each of them is that another one will give it a light" }, make("table", {}, make("thead", {}, make("tr", {}, make("td", {}), ...all.map(o => make("th", { scope:"col" }, o.name)))), make("tbody", {}, ...all.map(row)))), make("p", { class:"note" }, `How sure the one on the left is that the one above will give it a light, if it asks. It is learned like the hopes: ${UNSURE} is no idea at all, and when two of them are at ${SURE} or more about each other, they take hands. Those with a violet frame hold hands now.`)];
}

/* ---- who has lived here, day by day: a column for each day, with those who live highest on top ---- */
const STACK = ["up", "along", "down"], runs = days => { const out = []; for (const d of days){ const l = out[out.length - 1]; if (l && l.season === d.season) l.n++; else out.push({ season:d.season, n:1 }); } return out; };
export function chart(s, wide){
  const days = s.past.slice(-Math.max(8, Math.floor((wide - 62) / 11))), each = Math.min(26, (wide - 62) / days.length), last = days[days.length - 1], say = d => `Day ${d.day}, ${d.season}: ${listed(STACK.filter(w => d[w]).map(w => d[w] + " " + (d[w] === 1 ? KINDS[w].slice(0, -1) : KINDS[w])))}`, tip = make("p", { class:"tip", hidden:"" });
  const cols = days.map(d => { const top = STACK.find(w => d[w]); return make("div", { class:"col" }, ...STACK.filter(w => d[w]).map(w => make("i", { class:w === top ? "top" : null, style:`height:${100 * d[w] / CAP}%;background:${INPRINT[w]}` }))); });
  const plot = make("div", { class:"cols", tabindex:0, role:"img", "aria-label":`Who lived in the tank from day ${days[0].day} to day ${last.day}. The arrow keys go from day to day. The numbers are below.`, style:`width:${Math.round(each * days.length)}px` }, ...cols); let on = -1;
  const show = i => { if (i === on) return; if (cols[on]) cols[on].classList.remove("on"); on = i; tip.hidden = i < 0; if (i < 0) return; cols[i].classList.add("on"); tip.textContent = say(days[i]); const x = (i + .5) * each, half = tip.offsetWidth / 2, room = each * days.length + 24; tip.style.left = clamp(x, Math.min(half - 26, room / 2), Math.max(room - half, room / 2)) + "px"; };
  plot.addEventListener("pointermove", e => { const r = plot.getBoundingClientRect(); show(clamp(Math.floor((e.clientX - r.left) / r.width * days.length), 0, days.length - 1)); }); plot.addEventListener("pointerleave", () => { if (document.activeElement !== plot) show(-1); }); plot.addEventListener("blur", () => show(-1)); plot.addEventListener("focus", () => { if (plot.matches(":focus-visible")) show(days.length - 1); });
  plot.addEventListener("keydown", e => { const step = { ArrowLeft:-1, ArrowRight:1 }[e.key]; if (!step) return; e.preventDefault(); e.stopPropagation(); show(clamp((on < 0 ? days.length : on) + step, 0, days.length - 1)); });
  // the last day has its numbers beside it, each as high as its part of the column
  let up = 0; const ends = STACK.slice().reverse().map(w => { const h = last[w], y = up + h / 2; up += h; return h ? make("b", { style:`bottom:${100 * y / CAP}%` }, String(h)) : null; });
  const seasons = make("div", { class:"seasons", "aria-hidden":"true", style:`width:${Math.round(each * days.length)}px` }, ...runs(days).map(q => make("span", { style:`flex:${q.n}` }, q.n * each > q.season.length * 7 + 4 ? q.season : "")));
  const rows = [...days].reverse().map(d => make("tr", {}, make("th", { scope:"row" }, String(d.day)), make("td", {}, d.season), ...STACK.map(w => make("td", {}, String(d[w])))));
  return make("figure", { class:"chart" }, make("figcaption", {}, "Who lived in the tank, day by day"), make("ul", { class:"key" }, ...STACK.map(w => make("li", {}, make("i", { style:`background:${INPRINT[w]}` }), KINDS[w]))),
    make("div", { class:"plot" }, make("div", { class:"scale", "aria-hidden":"true" }, ...[8, 4, 0].map(n => make("span", { style:`bottom:${100 * n / CAP}%` }, String(n)))), make("div", { class:"field", style:`width:${Math.round(each * days.length)}px` }, ...[8, 4, 0].map(n => make("hr", { style:`bottom:${100 * n / CAP}%` })), plot, tip, ...ends)), seasons,
    make("details", {}, make("summary", {}, "Show the numbers"), make("div", { class:"wide" }, make("table", {}, make("thead", {}, make("tr", {}, ...["day", "season", ...STACK.map(w => KINDS[w])].map(t => make("th", { scope:"col" }, t)))), make("tbody", {}, ...rows)))));
}
