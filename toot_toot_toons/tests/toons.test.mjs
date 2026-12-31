// node toot_toot_toons/tests/toons.test.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { TOONS, GAMES, gameAt, gameStill, OPENING, ENDING, filmOf } from "../toons.js"; import { SHOTS, drawShot } from "../tools/bumpers.mjs"; import { draw as drawTank, D as TANK_D } from "../tools/eyequarium-card.mjs"; import { INTRO, OUTRO } from "../tools/timing.mjs"; import { pageOf, tankPage, llms } from "../tools/meta.mjs"; import { BOOKS, STORY_SLUGS } from "../../model_existence/books.js";
const HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), file = f => path.join(HERE, f), read = f => fs.readFileSync(file(f), "utf8").replace(/\r\n?/g, "\n");
let bad = 0; const ok = (is, what) => { if (!is) bad++; console.log((is ? "  ok   " : "  FAIL ") + what); };
// an MP3's length, from its frames
function seconds(f){ const b = fs.readFileSync(file(f)), K = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], F = [44100, 48000, 32000]; let i = b.toString("latin1", 0, 3) === "ID3" ? 10 + (b[6] << 21 | b[7] << 14 | b[8] << 7 | b[9]) : 0, t = 0;
  while (i + 4 < b.length){ if (b[i] !== 255 || (b[i + 1] & 0xfe) !== 0xfa){ i++; continue; } const r = F[b[i + 2] >> 2 & 3], k = K[b[i + 2] >> 4]; if (!r || !k){ i++; continue; } i += Math.floor(144000 * k / r) + (b[i + 2] >> 1 & 1); t += 1152 / r; } return t; }

console.log("the opening and the ending");
for (const s of SHOTS){ const t = read("art/" + s.file + ".svg"); ok(t === drawShot(s), s.file + ".svg is what tools/bumpers.mjs draws"); ok(!/<script|\son\w+=|<foreignObject|NaN|undefined|Infinity/.test(t), s.file + ".svg holds no script and no bad number"); }
for (const [b, T] of [[OPENING, INTRO], [ENDING, OUTRO]]){ ok(b.length === T.D, b.drawing + " is played for as long as it is drawn"); const s = seconds(b.sound); ok(s >= T.D - .05 && s < T.D + .15, b.sound + " is as long as its drawing, " + s.toFixed(2) + " s"); }
console.log("the toons");
ok(new Set(TOONS.map(t => t.slug)).size === TOONS.length, "every toon has a name of its own");
for (const t of TOONS){
  ok(t.title && t.note && (t.kind === "globe" ? t.at < t.length : fs.existsSync(file(t.still))), t.title + ": a title, a note and a picture");
  if (t.kind === "film"){ const f = filmOf(read(t.store), t.scene, t.store); ok(f.shots.every(s => fs.existsSync(file(s.drawing)) && /var\(--at/.test(read(s.drawing))), `${t.title}: ${f.shots.length} drawings that keep to the sound`); ok(Math.abs(f.length - t.length) < 1.5 && Math.abs(seconds(f.sound) - f.length) < 1.5, t.title + ": its length is its recording's"); }
  else if (t.kind === "globe"){ const f = filmOf(read(t.store), t.scene, t.store, false); ok(Math.abs(f.length - t.length) < 1.5 && Math.abs(seconds(f.sound) - f.length) < .2, t.title + ": its length is its recording's"); }
  else { const b = BOOKS[t.story], n = read("../model_existence/" + b.dir + b.narrative), v = k => Number(new RegExp("^  " + k + ":\\s*([\\d.]+)", "m").exec(n)[1]); ok(STORY_SLUGS.includes(t.story), t.title + ": a story open to everybody"); ok(Math.abs(v("bars") * 60 / v("bpm") * v("beats_per_bar") - t.length) < 1.5, t.title + ": its length is its score's"); }
}
console.log("the games");
ok(TOONS[0].slug === "battle-hymn", "the page opens on the Battle Hymn");
ok(new Set(GAMES.map(g => g.scene)).size === GAMES.length, "every game has a name of its own");
{ const stage = read("toon-engine/stage.js"), shown = /const SCENES = \{([\s\S]*?)\};/.exec(stage)[1], html = read("index.html");
  for (const g of GAMES) ok(g.title && g.note && g.about && (g.page ? fs.existsSync(file(g.page)) && read(g.page).includes("<title>" + g.title) : ["scenes/" + g.scene + ".mjs", "stages/" + g.scene + ".js"].every(f => fs.existsSync(file("toon-engine/" + f))) && shown.includes(g.title)) && fs.existsSync(file(gameStill(g))) && html.includes(`href="${gameAt(g)}"`), g.title + ": " + (g.page ? "a page of its own" : "a scene, a stage") + ", a picture and a link"); 
  ok(html.indexOf('id="games"') > html.indexOf("<!-- /bill -->"), "they are below the toons"); }
console.log("the sounds of the pages");
{ const { TIMES, LENGTH } = await import("../ui-times.js"), { SOUNDS, ALIKE } = await import("../tools/ui-sounds.mjs"), all = Object.entries(TIMES).filter(([n]) => !(n in ALIKE)).sort((a, b) => a[1][0] - b[1][0]);
  ok(Object.keys(TIMES).sort().join() === [...Object.keys(SOUNDS), ...Object.keys(ALIKE)].sort().join(), all.length + " sounds, all those tools/ui-sounds.mjs makes");
  const s = seconds("sounds/ui.MP3"); ok(s >= LENGTH - .01 && s < LENGTH + .15 && all.every(([, [t, d]], i) => d > .01 && d < 2.5 && t + d < LENGTH && (!i || t > all[i - 1][1][0] + all[i - 1][1][1] + .1)), "each in its own part of the file");
  const code = read("player.js") + read("toon-engine/stage.js") + read("ui.js") + read("aquarium/main.js"), asked = Object.keys(TIMES).filter(n => new RegExp(`["']${n}["']`).test(code)), direct = [...code.matchAll(/\bui\(["'](\w+)["']/g)].map(m => m[1]);
  const tapped = fs.readdirSync(file("toon-engine/stages")).flatMap(f => [...read("toon-engine/stages/" + f).matchAll(/data-tap="([a-z_]+)"/g)].map(m => m[1]));
  ok(direct.length > 10 && direct.every(n => n in TIMES), "every sound the pages ask for is there");
  ok(tapped.length > 30 && tapped.every(n => n in TIMES), "everything that can be tapped in a game has its own");
  const ends = []; for (const g of GAMES.filter(g => !g.page)){ const { default:v } = await import(`../toon-engine/stages/${g.scene}.js`); ends.push(...v.scene.endings); ok(typeof v.right === "function" && v.scene.endings.every(e => e in TIMES && e in v.endings), g.title + ": a sound for each way it can end"); }
  const idle = Object.keys(SOUNDS).filter(n => !asked.includes(n) && !tapped.includes(n) && !ends.includes(n)); ok(!idle.length, "and none is made for nothing " + idle); }
console.log("what turns, and what can be clicked");
{ const t = TOONS.find(t => t.slug === "star-opera"), f = filmOf(read(t.store), t.scene, t.store), names = [...read("player.js").matchAll(/(\w+):"(\.\.\/\w+\/index\.html)"/g)];
  ok(f.shots.filter(s => s.turn).length === 13 && f.shots.every(s => Math.hypot(...s.way) < 1.001 && s.turn < 2), "the space opera turns to thirteen of its shots, the way the globe goes");
  ok(TOONS.filter(o => o.kind === "film" && o !== t).every(o => filmOf(read(o.store), o.scene, o.store).shots.every(s => !s.turn)), "and the other films cut, as they did");
  const links = f.shots.flatMap(s => { const m = /<metadata>([^<]*)<\/metadata>/.exec(read(s.drawing)); return m ? JSON.parse(m[1]).links.map(l => ({ ...l, D:s.to - s.from })) : []; });
  ok(links.filter(l => l.to === "grimoire").length === 3 && links.filter(l => l.to === "verbalizer").length === 2 && links.every(l => l.label && l.at.every((p, i) => p.length === 4 && p.every(Number.isFinite) && p[0] <= l.D + .1 && (!i || p[0] >= l.at[i - 1][0]))), "the little grimoire and the little Verbalizer say where they are");
  ok(names.length === 2 && names.every(([, , p]) => fs.existsSync(file(p))) && links.every(l => names.some(n => n[1] === l.to)), "and each has a page to open"); }
console.log("the globe with an eyeball on it");
{ const G = await import("../globe.js"), { ROWS, PHRASES, LENGTH } = await import("../../personal_grimoire/tools/hymn_times.mjs"), t = TOONS.find(t => t.kind === "globe"), recs = G.recordsOf(read(t.store)), page = read("../personal_grimoire/index.html");
  ok(ROWS.every(r => recs.get(`LAT${r.place[0]}LON${r.place[1]}`)?.title === r.title), "every line is a record of the store");
  const css = /\n:root\{([\s\S]*?)\n\}/.exec(page)[1], own = /C = \{([^}]*)\}/.exec(read("globe.js"))[1]; ok([...own.matchAll(/(\w+):"(#\w+)"/g)].length === 13 && [...own.matchAll(/(\w+):"(#\w+)"/g)].every(([, n, v]) => css.includes(`--${n}:${v};`)), "its colours are those of the grimoire's page");
  // Dot stands on the middle of each syllable as it begins, and the syllable is in the picture
  let off = 0, out = 0, eyes = 0, n = 0; for (const r of ROWS) for (const s of r.notes){ n++; const d = G.dotAt(s.t), set = G.setRow(r, s.t, G.camera(s.t)), p = set.parts.findLast(p => s.from >= p.from), a = p.x + (s.from - p.from) * p.c, b = a + s.text.length * p.c; if (d.x < a || d.x > b || Math.abs(d.y + G.EYE + 1 + p.size * .72 - set.y) > 2) off++; if (d.x < G.EYE || d.x > 640 - G.EYE || d.y < G.EYE || d.y > 330) out++; }
  // each phrase is large and in the middle while it is sung
  const small = PHRASES.filter(p => p.row.kind !== "title").filter(p => { const t = Math.max(p.there, p.notes[0].t) + .02, set = G.setRow(p.row, t, G.camera(t)), q = set.parts.find(q => q.from === p.from), x = q.x + (p.to - p.from) / 2 * q.c; return q.size < 2 * G.SIZE || Math.abs(x - 320) > 24 || q.x < 0 || q.x + (p.to - p.from) * q.c > 640; }); ok(PHRASES.length > 100 && PHRASES.every(p => p.notes.length < 6) && !small.length, PHRASES.length + " phrases, each under the glass and in the middle as it is sung " + small.map(p => p.row.title.slice(p.from, p.to)));
  ok(!off && !out, "Dot comes down on each of the " + n + " syllables, in the picture " + off + " " + out);
  let last = null, leaps = 0; for (let s = 0; s < LENGTH; s += 1 / 30){ const d = G.dotAt(s), v = G.camera(s); if (last && (Math.hypot(d.x - last.x, d.y - last.y) > 90 || Math.abs(v.lon - last.lon) > 9 || Math.abs(v.lat - last.lat) > 5)) leaps++; last = { ...d, ...v }; if (![d.x, d.y, v.R].every(Number.isFinite)) leaps++; }
  ok(!leaps, "and neither it nor the globe ever jumps");
  // the eye feels what is sung: widest where it means most, closed by wrath, and never so much that it is another eye
  const { LINES, vibrato } = await import("../../personal_grimoire/tools/hymn_times.mjs"), when = (v, n, w) => LINES.find(l => l.kind === "verse" && l.v === v && l.n === n).notes.find(x => x.text.startsWith(w)), eye = x => G.eyeAt(x.t + .2);
  const [died, free, wrath, plain] = [when(4, 2, "died"), when(4, 2, "free"), when(0, 1, "wrath"), when(0, 0, "have")].map(eye); ok(Math.min(died.pupil, free.pupil) > plain.pupil + .12 && wrath.pupil < plain.pupil - .12, "its pupil opens at died and free, and closes at wrath " + [died, free, wrath, plain].map(e => e.pupil.toFixed(2)));
  let wild = 0, flick = 0, calmly = 0, was = null; for (let s = 0; s < LENGTH; s += 1 / 60){ const e = G.eyeAt(s), c = G.eyeAt(s, true); if (!(e.pupil >= .2 && e.pupil <= .75 && e.size >= 1 && e.size < 1.2 && Math.abs(e.tall) < .12 && e.drop < .1)) wild++; if (was && (Math.abs(e.pupil - was.pupil) > .06 || Math.abs(e.size - was.size) > .04)) flick++; if (c.shiver) calmly++; was = e; }
  ok(!wild && !flick && !calmly, "its shape changes a little and smoothly, and does not shiver when asked to be calm " + [wild, flick, calmly]);
  const final = vibrato(LINES.at(-1).notes.at(-1)), first = vibrato(LINES[4].notes[0]); ok(LINES.every(l => l.notes.every(x => x.feel && x.feel.s > 0 && x.feel.s <= 1)) && final.depth > first.depth * 1.3, "every syllable has its feeling, and the last note wobbles wider than the first Glory");
  const whites = [], pen = new Proxy({}, { get:(o, k) => k in o ? o[k] : k === "measureText" ? () => ({ width:10 }) : k === "createRadialGradient" ? () => ({ addColorStop(){} }) : (...a) => { if (a.some(x => typeof x === "number" && !Number.isFinite(x))) eyes = -1e9; }, set:(o, k, v) => { if (k === "fillStyle" && v === "#fffdf4") whites.push(1); o[k] = v; return true; } });
  for (let s = 0; s < LENGTH; s += 1.7){ whites.length = 0; G.draw(pen, 640, 360, recs, s); eyes = Math.max(eyes, 0) + (whites.length === 1 ? 0 : 1); } ok(eyes === 0, "there is one eyeball in the picture, whenever one looks"); }
console.log("the black before the ending");
{ const js = read("player.js"), html = read("index.html"), once = Function("return " + /const once = (.*);\n/.exec(js.replace(/\r/g, ""))[1])();
  ok(html.indexOf('id="curtain"') > html.indexOf('id="links"') && html.indexOf('id="curtain"') < html.indexOf('id="veil"') && /#curtain\{[^}]*background:#050306/.test(read("toons.css")), "there is a curtain over the picture");
  for (const t of TOONS.filter(t => t.kind === "film")){ const f = filmOf(read(t.store), t.scene, t.store);
    ok(f.shots.every(s => { const svg = read(s.drawing), D = s.to - s.from; return !svg.includes(`s linear infinite`) || once(svg, D).includes("1 both"); }), t.title + ": no shot starts again if it is kept up too long"); } }
console.log("what a shared link and a search engine see");
const page = read("index.html"), card = fs.readFileSync(file("art/card.jpg")), graph = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(page)[1])["@graph"];
ok(page === pageOf(page), "index.html says what tools/meta.mjs writes"); ok(read("llms.txt") === llms(), "llms.txt too");
{ const p = read("aquarium/index.html"), c = fs.readFileSync(file("art/eyequarium-card.jpg")); let i = 2; while (c[i + 1] < 0xc0 || c[i + 1] > 0xc2) i += 2 + c.readUInt16BE(i + 2); ok(p === tankPage(p) && JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(p)[1])["@graph"].length === 3, "and the Eyequarium's page"); ok(c.readUInt16BE(i + 7) === 1200 && c.readUInt16BE(i + 5) === 630 && c.length < 3e5 && p.includes("/art/eyequarium-card.jpg") && fs.existsSync(file("art/eyequarium-icon.png")), "with a picture of its own, 1200 by 630");
  const [, t] = /<title>([^<]*)</.exec(p), [, d] = /name="description" content="([^"]*)"/.exec(p); ok(t.length <= 60 && d.length <= 155, "its title and what is said about it are not cut short: " + t.length + ", " + d.length); }
ok(graph.find(n => String(n["@id"]).endsWith("#games")).itemListElement.length === GAMES.length && graph.find(n => String(n["@id"]).endsWith("#toons")).itemListElement.length === TOONS.length && TOONS.every(t => t.about), "every toon and every game is described");
let i = 2; while (card[i + 1] < 0xc0 || card[i + 1] > 0xc2) i += 2 + card.readUInt16BE(i + 2);
ok(card.readUInt16BE(i + 7) === 1200 && card.readUInt16BE(i + 5) === 630 && page.includes("/toot_toot_toons/art/card.jpg"), "the picture is 1200 by 630, and the page names it");
console.log("the home globe's card");
const home = read("../js/index-ttdb.js"), deck = read("../index_ttdb.md");
ok(Number(/film: "toot_toot_toons\/art\/intro-card\.svg"[^}]*dwell: (\d+)/.exec(home)?.[1]) >= INTRO.D * 1000, "it plays the opening, and the tour waits for all of it");
ok(/^@LAT0LON180 .*opens>toot_toot_toons\/index\.html$/m.test(deck) && deck.includes("## Toot Toot Toons"), "it opens the player");
const first = /^@LAT.*$/m.exec(deck)[0], tankCard = drawTank(), dwell = Number(/film: "toot_toot_toons\/art\/eyequarium-card\.svg"[^}]*dwell: (\d+)/.exec(home)?.[1]);
ok(/^@LAT0LON-150 .*opens>toot_toot_toons\/aquarium\/index\.html$/.test(first) && /^## (.*)$/m.exec(deck.slice(deck.indexOf(first)))[1] === "The Eyequarium", "the Eyequarium is the first card, and so the one the page opens on");
ok(read("art/eyequarium-card.svg").replace(/\r\n/g, "\n") === tankCard && dwell >= TANK_D * 1000, "its card is as tools/eyequarium-card.mjs draws it, and the tour waits for a whole round");
ok(!/<script|https?:\/\/(?!www\.w3\.org)|font-family|NaN|undefined/.test(tankCard) && tankCard.includes("prefers-reduced-motion"), "the card needs no script, font or other file, and stands still when asked to");
{ const ids = new Set([...deck.matchAll(/^@(LAT-?\d+LON-?\d+) \|/gm)].map(m => m[1])), to = [...deck.matchAll(/^@LAT\S+ \|.*$/gm)].flatMap(m => [...m[0].matchAll(/>@(LAT-?\d+LON-?\d+)/g)].map(x => x[1])), next = new Map([...deck.matchAll(/^@(LAT\S+) \|.*next>@(LAT-?\d+LON-?\d+)/gm)].map(m => [m[1], m[2]])), seen = new Set(); let id = "LAT0LON-150"; while (id && !seen.has(id)){ seen.add(id); id = next.get(id); }
  ok(to.every(i => ids.has(i)) && seen.size === ids.size && id === "LAT0LON-150", "every edge of the deck leads to a card, and the tour passes all of them and comes home"); }
{ const games = read("../games/index.html"); ok(!/^## banjo$/m.test(deck) && /^@LAT32LON-90 .*opens>games\/index\.html$/m.test(deck) && deck.includes("](banjo/banjo.html)") && games.includes('href="../banjo/banjo.html"'), "banjo is behind the older games' card, and on their page"); }
console.log(bad ? `\n${bad} failed` : "\nall passed"); process.exit(bad ? 1 : 0);
