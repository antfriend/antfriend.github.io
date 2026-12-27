// The page as a host sees it. Blueprint 9 says a host may keep the page or take
// only the engine; this suite is the second case. The script is run as a classic
// script, the way a host vendors it, so its top-level declarations become
// globals — and the boot gate stays shut, so only what the host calls runs.
//
// The rule under test: the page dereferences no element without finding it
// first. Every chrome id is the host's to offer or leave out, and leaving one
// out must cost that surface and nothing else.
import vm from "node:vm";
import { read, scriptOf } from "../tools/harness.mjs";
import { makeDom } from "./dom.mjs";

const STORE = read("personal_grimoire_ttdb.md").replace(/\r\n?/g, "\n");
const APP = read("index.html");

let fails = 0, passes = 0;
const ok = (cond, msg, extra = "") => {
  if (cond){ passes++; console.log("  PASS  " + msg + (extra ? "  " + extra : "")); }
  else { fails++; console.log("  FAIL  " + msg + "  " + extra); }
};
const section = s => console.log("\n== " + s + " ==");

/* Every id the page code names, so a new one cannot be added without this
   suite deciding whether a host must supply it. */
const ID_USE = () => /(?:\$|dset)\("(\w+)"\)/g;   // both ways the page names an element
const ALL_IDS = [...new Set([...APP.matchAll(ID_USE())].map(m => m[1]))].sort();
/* The ones only boot() reaches: a host wiring its own page never calls it. */
const page = APP.slice(APP.indexOf("The page. Everything below touches the DOM"));
const bootBody = page.slice(page.indexOf("\nfunction boot()"));
const BOOT_ONLY = ALL_IDS.filter(id => {
  const outside = [...page.replace(bootBody, "").matchAll(ID_USE())].filter(m => m[1] === id).length;
  return outside === 0;
});

/* Run the engine the way a host does — a classic script in a context of its own,
   so its top-level declarations are that context global's and a second host
   starts clean — then call what a host calls. */
function host(missing, before){
  const dom = makeDom({ missing });
  const ctx = vm.createContext(dom.globals);
  vm.runInContext(scriptOf(APP), ctx);
  const g = dom.globals, thrown = [];
  if (before) before(g, dom);
  const step = (name, fn) => { try { fn(); } catch (e){ thrown.push(name + ": " + e.message); } };
  step("load", () => g.load(STORE, "seed"));
  step("after", () => g.after());
  step("select a term", () => g.select(g.idKey(-52.1, 173.4), false));
  step("select a record holding a scene", () => g.select(g.idKey(96, 0), false));
  step("select an episode", () => g.select(g.idKey(90, 1), false));
  step("renderTerms", () => g.renderTerms());
  step("preview", () => { const q = dom.el("q"); if (q) q.value = "Cats chase mice."; g.preview(); });
  step("draw", () => g.draw());
  step("send a question", () => g.send("Does Pixel chase mice?"));
  step("send a statement", () => g.send("Mice eat cheese."));
  return { g, dom, thrown, ctx };
}
section("the engine runs as a host runs it");
{
  const { g, dom, thrown } = host([]);
  ok(typeof g.load === "function" && typeof g.recordHtml === "function",
     "run as a classic script, the page's functions are globals a host can call and replace");
  ok(dom.el("panel").children.length > 0, "and with every element present the host's page renders");
  ok(!thrown.length, "nothing throws with the page's own markup", thrown.join(" ; "));
}

section("a host may leave any chrome out (TTG-RFC-0001 §10)");
{
  // the whole surface at once: a host that supplies only the store and a panel
  const chrome = ALL_IDS.filter(id => id !== "panel");
  const { thrown } = host(chrome);
  ok(!thrown.length, "with every chrome id but #panel absent, nothing throws", thrown.join(" ; "));
}
{
  const { thrown, dom } = host(ALL_IDS);
  ok(!thrown.length, "with no elements at all, nothing throws", thrown.join(" ; "));
  ok(!dom.el("panel").children.length, "and nothing was drawn into the page it does not have");
}
for (const id of ["rereads", "storeinfo", "nudge", "scene", "sphere", "termlist", "log", "preview", "mode", "filtermeta"]){
  const { thrown } = host([id]);
  ok(!thrown.length, "a host without #" + id + " still runs", thrown.join(" ; "));
}

section("what a host replaces (TTG-RFC-0001 §10)");
{
  // Every top-level function is a binding the engine's own callers resolve, so a host
  // can replace one and the page calls the host's. This is how a host decorates records.
  const seen = [];
  const { dom } = host([], g => {
    const upstream = g.recordHtml;
    g.recordHtml = rec => { seen.push(rec.id); return "<i>host</i>" + upstream(rec); };
  });
  ok(seen.length > 0, "a host's recordHtml is what the engine's own render paths call", seen.join(" "));
  const track = dom.el("panel").children[0];
  ok(track && track.children.some(s => s.innerHTML.startsWith("<i>host</i>")),
     "and what it returns is what lands in the record window");
}
{
  // An include is fetched from beside the page, which is not where every host keeps it.
  const run = url => {
    const asked = [];
    host([], g => {
      g.fetch = async u => { asked.push(u); return { ok:false, status:404, statusText:"x" }; };
      if (url !== undefined) g.includeUrl = url;
    });
    return asked;
  };
  ok(run().includes("README.md"), "by default an include is asked for beside the page");
  ok(run(f => "/static/pg/" + f).includes("/static/pg/README.md"),
     "a host that keeps it elsewhere says so through includeUrl");
  ok(run(() => "").length === 0, "and a host that serves no include files makes no request at all");
}

section("a scene's captions are shown where its steps are (TTG-RFC-0007 §5.2)");
{
  const { g, dom, thrown, ctx } = host([]);
  const html = el => (el.innerHTML || "") + (el.children || []).map(html).join("");
  const key = g.idKey(96, 1), first = "An act: saying “Show Pixel.” turns the globe to Pixel. Nothing is written.";
  g.select(key, false);
  ok(html(dom.el("panel")).includes(`<span class="cap">${g.esc(first)}</span>`), "the scene's panel lists each step with its caption");
  const bar = dom.el("scene"), hint = bar.title;
  g.sceneStart(vm.runInContext("recOf(" + JSON.stringify(key) + ")", ctx));
  const log = () => html(dom.el("log"));
  ok(log().includes(`<div class="caption">${g.esc(first)}</div>`), "the step being played says its caption in the conversation");
  ok(bar.title === first, "and the bar's hint is that caption while it waits", bar.title);
  g.planNext();
  ok(log().includes("You never said Pixel is an animal") && log().indexOf("You never said") < log().lastIndexOf('class="verdict'),
     "next shows the next step's caption, above its reply");
  g.sceneStop();
  ok((bar.title || "") === (hint || "") && bar.dataset.title == null && !thrown.length, "and once the walk is stopped the bar's own hint is back", thrown.join(" ; "));
  ok(bar.textContent === bar.dataset.play, "and the bar offers to play again rather than naming the last step", bar.textContent);
}

section("a walk keeps its steps in view, and a hand pauses it (TTG-RFC-0007 §6.2)");
{
  const { g, dom, thrown, ctx } = host([]);
  const at = expr => vm.runInContext(expr, ctx);
  const key = g.idKey(96, 1), bar = dom.el("scene"), box = dom.el("steps"), stopper = dom.el("scenestop");
  ok(box.hidden && stopper.hidden, "with nothing playing, there is no step list and no stop");
  g.select(key, false);
  g.sceneStart(at("recOf(" + JSON.stringify(key) + ")"));
  g.planNext();
  const second = "You never said Pixel is an animal";
  ok(!box.hidden && box.innerHTML.includes('class="cur" data-step="1"') && box.innerHTML.includes('class="prev" data-step="0"') &&
     box.innerHTML.includes(second) && !box.innerHTML.includes("Nothing is written."),
     "while it plays, its steps are listed under the globe: the one it is on marked and captioned, the one played dimmed");
  ok(!stopper.hidden, "and a stop is offered");
  const stood = at("selectedKey");
  g.scenePause();
  ok(bar.textContent === bar.dataset.resume.replace("{n}", "2").replace("{total}", "10").replace("{name}", "chain") &&
     box.innerHTML.includes('class="paused"'), "a hand on the globe pauses it, and the bar offers to resume at the step it was on", bar.textContent);
  g.planNext();
  g.select(g.idKey(90, 1), false);
  ok(at("playing.i") === 1 && at("playing.paused") != null, "paused, next does nothing and choosing another record keeps it paused");
  g.sceneResume();
  ok(at("selectedKey") === stood && at("playing.paused") === null && bar.textContent.startsWith(bar.dataset.next.split("{")[0]),
     "resuming turns back to where it stood and waits for next again", bar.textContent);
  g.sceneStop();
  ok(box.hidden && stopper.hidden && !at("playing") && !thrown.length, "stopping ends it, and the list and the stop go", thrown.join(" ; "));
}
{
  // a scene that holds by itself: paused, it holds no further; resumed, it holds the step again and goes on
  const { g, ctx } = host([]);
  const at = expr => vm.runInContext(expr, ctx);
  g.load(read("examples/scenes_ttdb.md"), "example");
  g.sceneStart(at("recOf(" + JSON.stringify(g.idKey(96, 2)) + ")"));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  g.scenePause();
  await wait(2100);
  const held = at("playing.i");
  g.sceneResume();
  await wait(2100);
  ok(held === 0 && at("playing.i") === 1 && at("playing.paused") === null, "a held step waits out a pause, and goes on once resumed", held + " " + at("playing.i"));
  g.sceneStop();
}

section("the count of facts left out asks for them");
{
  const { g, dom } = host([]);
  const html = el => (el.innerHTML || "") + (el.children || []).map(html).join(""), log = () => html(dom.el("log"));
  g.send("Tell me about Pixel.");
  const q = (/data-send="([^"]+)"/.exec(log()) || [])[1];
  ok(q === "Tell me more about pixel." && log().includes("1 fact left out, past the first 6.</button>"), "the line is a button carrying the store's question", q);
  const from = log().length;
  g.send(q);
  ok(log().slice(from).includes("Pixel is an animal.") && !log().slice(from).includes("data-send"), "and asking it gives the rest, with nothing further to ask for", log().slice(from).slice(0, 400));
  // a list cut short, in Spanish: the same button, in its own words
  for (const x of "tea milk cheese fish music rain snow bread".split(" ")) g.send("Zoe likes " + x + ".");
  const at = log().length;
  g.send("Háblame de Zoe.");
  const more = (/data-send="([^"]+)">([^<]+)</.exec(log().slice(at)) || []).slice(1);
  ok(more[0] === "Cuéntame más de zoe." && more[1].startsWith("2 datos sin mostrar"), "a Spanish list cut short asks in Spanish", more.join(" | "));
  const on = log().length;
  g.send(more[0]);
  ok(/snow/.test(log().slice(on)) && /bread/.test(log().slice(on)) && !/rain/.test(log().slice(on)), "and is answered with what it cut");
  const list = log().length;
  g.send("What does Zoe like?");
  ok(log().slice(list).includes("2 facts left out, past the first 6 of a list.") && !log().slice(list).includes("data-send"), "a question's list says it too, and is no button: nothing asks for its rest");
}

section("a run ends on a card, and asks about the words it would write (TTG-RFC-0007 §6.2, §6.3)");
{
  const { g, dom, ctx } = host([]);
  const at = expr => vm.runInContext(expr, ctx), html = el => (el.innerHTML || "") + (el.children || []).map(html).join("");
  const log = () => html(dom.el("log"));
  // stopped partway: the card says where, and how far it got
  g.sceneStart(at("recOf(" + JSON.stringify(g.idKey(96, 1)) + ")"));
  g.planNext();
  g.sceneStop();
  ok(log().includes('class="endcard"') && log().includes("stopped at step 2 of 10.") && log().includes("Is Pixel an animal?"),
     "a run stopped partway ends on a card saying where it stopped, with the question it asked", log().slice(log().lastIndexOf("endcard"), log().lastIndexOf("endcard") + 260));
  // the write: asked about its sentence; refused, it stops and the card says nothing was written
  const asked = [];
  at("confirm = m => { globalThis.__asked = m; return false; }");
  g.load(read("examples/scenes_ttdb.md"), "example");
  const before = at("S.episodes.length");
  g.sceneStart(at("recOf(" + JSON.stringify(g.idKey(96, 3)) + ")"));
  g.planNext(); g.planNext();
  asked.push(at("globalThis.__asked") || "");
  ok(asked[0].includes("“Ostriches do not fly.”") && asked[0].includes("nothing is written"), "the write asks about the sentence it would add", asked[0]);
  ok(!at("playing") && at("S.episodes.length") === before && log().includes("you said no, so nothing was written"),
     "said no, the run stops, nothing is written, and its card says so");
  // a scene in Spanish ends on a card in Spanish, as its replies were
  const from = log().length;
  g.sceneStart(at("recOf(" + JSON.stringify(g.idKey(96, 4)) + ")"));
  const opening = log().slice(from);
  ok(opening.includes("Se omitió el paso show") && !opening.includes("was left out") && opening.includes("«Muestra» es la palabra propia del español"),
     "a Spanish scene opens with its rejected line said in Spanish, and its caption is Spanish", opening.slice(0, 300));
  for (let k = 0; k < 4; k++) g.planNext();
  const card = log().slice(log().lastIndexOf('class="endcard"'));
  ok(!at("playing") && card.includes("Fin de") && card.includes("de sus 4 pasos") && card.includes("probablemente sí, se sigue de tus palabras") && !card.includes("inferred"),
     "a Spanish scene's card is in Spanish", card.slice(0, 240));
}

section("a scene keeps to its own audio (examples/songs_ttdb.md)");
{
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const stage = (play = () => Promise.resolve()) => {
    const h = host([]), at = expr => vm.runInContext(expr, h.ctx), made = [];
    h.g.Audio = class { constructor(src){ this.src = src; this.currentTime = 0; this.duration = 1; this.on = false; made.push(this); }
      play(){ this.on = true; return play(); } pause(){ this.on = false; } };
    // the song's own steps, each a tenth of a second
    h.g.load(read("examples/songs_ttdb.md").replace(/hold_ms: \d+/g, "hold_ms: 100"), "example");
    at("planStart(scenesOf(S.st)[0])");
    return { g:h.g, at, a:made[0], thrown:h.thrown };
  };
  {
    const s = stage();
    ok(s.a && s.a.src === "../sounds/lounge.MP3" && s.a.on, "playing the scene plays its recording", s.a && s.a.src);
    await wait(180);
    ok(s.at("playing.i") === 0, "while the recording loads, the walk waits on its first step", s.at("playing.i"));
    s.a.currentTime = 0.11;
    await wait(130);
    ok(s.at("playing.i") === 1, "and goes on when the recording gets there", s.at("playing.i"));
    s.g.scenePause();
    ok(!s.a.on, "a pause pauses the recording");
    s.a.currentTime = 0.21;
    await wait(130);
    ok(s.at("playing.i") === 1, "and the walk stays where it is");
    s.g.sceneResume();
    ok(s.a.on, "resuming plays it on");
    await wait(40);
    ok(s.at("playing.i") === 2, "from where the recording is, not from the start of the step", s.at("playing.i"));
    s.g.sceneStop();
    ok(!s.a.on && !s.at("playing") && !s.thrown.length, "stopping ends both");
  }
  {
    const s = stage(() => Promise.reject(Object.assign(new Error("x"), { name:"NotSupportedError" })));
    await wait(150);
    ok(s.at("playing.i") === 1, "a recording that will not play leaves the walk on its own times", s.at("playing.i"));
    s.g.sceneStop();
  }
}

section("a drawing keeps to the scene's audio (stage/shanty/)");
{
  const h = host([]), at = expr => vm.runInContext(expr, h.ctx), made = [], asked = [];
  const tick = () => new Promise(r => setTimeout(r, 5));
  h.g.fetch = async src => { asked.push(src); return { ok:true, text:async () => "<svg><g/></svg>" }; };
  h.g.Blob = class { constructor(parts){ this.text = parts.join(""); } };
  h.g.URL = { createObjectURL:b => { made.push(b.text); return "blob:" + made.length; }, revokeObjectURL(){} };
  const img = src => ({ dataset:{}, isConnected:true, src, getAttribute(){ return this.src; } });
  h.g.shownImg = img("stage/shanty/08-gale.svg");
  at("selectedKey = 'k'; pan.slides.set('k', { x:0, y:0, el:{ style:{}, remove(){}, contains:() => true, querySelectorAll:() => [shownImg] } }); playing = { plan:{}, due:30000, hold:20000, audio:{ currentTime:12.5, readyState:4 } }");
  at("drawAll()"); await tick();
  ok(made.length === 1 && made[0].endsWith("<style>:root{--at:-2.500s;--play:running}</style></svg>") && h.g.shownImg.src === "blob:1", "a drawing is shown from where the song is in its step", made[0]);
  at("playing.paused = { key:'k' }; playing.audio.currentTime = 13; drawAll()"); await tick();
  ok(made[1].includes("--at:-3.000s;--play:paused") && asked.length === 1, "paused, it stands still there, and is not fetched again", made[1]);
  at("selectedKey = 'other'; pan.slides.set('other', pan.slides.get('k')); drawAll(); selectedKey = 'k'; playing.paused = null"); await tick();
  ok(made.length === 2, "a record opened while the walk is paused is left alone");
  for (const src of ["https://example.org/a.svg", "//example.org/a.svg", "Grimoire-card.jpg"]){ h.g.other = img(src); at("drawAt(other)"); }
  await tick();
  ok(made.length === 2 && asked.length === 1, "only a drawing of the site's own is fetched");
  at("playing = null; drawAll()"); await tick();
  ok(made.length === 2, "and with nothing playing, a drawing keeps its own time");
}

section("an FM-1 says the answers (examples/fm1_ttdb.md)");
{
  // a synthesizer played here: what it is sent, in order; `ports` are the outputs the browser would list
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const html = el => (el.innerHTML || "") + (el.children || []).map(html).join("");
  const stage = ports => {
    const sent = [], h = host([]), at = expr => vm.runInContext(expr, h.ctx);
    let asks = 0;
    const outs = new Map(ports.map((name, i) => [String(i), { name, state:"connected", send:m => sent.push([name, ...m]) }]));
    if (ports.length || ports.none === undefined) h.g.navigator = { requestMIDIAccess: async () => { asks++; return { outputs:outs }; } };
    if (ports.none) delete h.g.navigator;
    h.g.load(read("examples/fm1_ttdb.md"), "example");
    at("globalThis.__q = []; confirm = m => { __q.push(m); return true; }");
    // the scene, its waits cut short so the suite does not sit through them
    const play = () => h.g.sceneStart(at("recOf(" + JSON.stringify(h.g.idKey(96, 0)) + ")"));
    return { ...h, at, sent, outs, play, asks:() => asks, log:() => html(h.dom.el("log")) };
  };
  // the words said, read back from the controller as the firmware reads it: ten places of the knob a word
  const heard = s => s.sent.filter(m => m[1] === 0xB0 && m[2] === 102).map(m => Math.floor((m[3] * 2 + (m[3] >> 6)) / 10));

  {
    const s = stage(["Other synth", "USB-Midi"]);
    ok(s.asks() === 0, "opening the store asks for no MIDI");
    s.play();
    const q = s.at("__q");
    ok(q.length === 1 && q[0].includes("“hello you”") && q[0].includes("“oh why you”") && !q[0].includes("{"), "before it speaks the page asks, quoting what would be said", q[0]);
    await wait(60);
    ok(s.asks() === 1 && s.sent.every(m => m[0] === "USB-Midi") && s.sent.length === 3 && s.sent[0].slice(1).join() === "176,118,0" && s.sent[2].slice(1).join() === "144,48,100",
       "then the FM-1's port alone is put on Words, given a word and a note", JSON.stringify(s.sent));
    await wait(1000);
    ok(heard(s).join() === "15,4", "hello, then you", heard(s).join());
    s.g.scenePause();
    const last = s.sent[s.sent.length - 1];
    ok(last[1] === 0x80 || s.sent.filter(m => m[1] === 0x90).length === s.sent.filter(m => m[1] === 0x80).length, "a pause leaves no note held", JSON.stringify(last));
    s.g.sceneStop();
    // every word in the list lands on its own number
    const all = s.at("[...fm1Of(S).list.values()].map(n => [n, 5 * n + 2])");
    ok(all.length === 24 && all.every(([n, v]) => Math.floor((v * 2 + (v >> 6)) / 10) === n), "all 24 words reach their own place on the knob");
    // each verdict's branch, walked by the engine
    const said = () => { const r = s.at("playPlan(S, planOf(S, scenesOf(S.st)[0], HOST), 1799000000, \"device\")"); return r.steps.map(x => x.step).filter(x => x.includes("_")).join(" "); };
    ok(said() === "bird_y peng_n ost_y cof_o", "the answers said are yes, no, an inferred yes, and neither", said());
    s.g.send("Ostriches do not fly.");
    ok(said() === "bird_y peng_n ost_n cof_o", "told that ostriches do not fly, it says no", said());
    ok(s.at("planOf(S, scenesOf(S.st)[0], HOST).errors.length") === 0 && s.at("planOf(S, scenesOf(S.st)[0], HOST).cls") === "device", "the scene plans cleanly, as a device's");
    // a word it does not have
    s.sent.length = 0;
    const out = s.at("(() => { const o = { outcome:\"done\", notes:[], args:{ text:\"Hello, <b>penguin</b>\" } }; o.ms = fm1Say(o); return o; })()");
    ok(out.ms === 0 && out.outcome === "blocked" && out.notes[0].includes("penguin") && !s.sent.length, "a word the FM-1 lacks is named, and nothing is sent", out.notes[0]);
  }
  {
    // no: nothing is asked of the browser and nothing is sent
    const s = stage(["USB-Midi"]);
    s.at("confirm = () => false");
    s.play();
    await wait(40);
    ok(!s.at("playing") && s.asks() === 0 && !s.sent.length, "told no, the scene stops, and neither the browser nor the FM-1 is asked for anything");
  }
  for (const none of [false, true]){
    // no FM-1, or a browser with no MIDI
    const ports = Object.assign([], { none });
    if (!none) ports.push("Other synth");
    const s = stage(ports);
    s.play();
    await wait(60);
    ok(s.at("playing.i") === 0 && s.log().includes("Not said: no FM-1 answered.") && !s.sent.length && !s.thrown.length,
       (none ? "in a browser without MIDI" : "with no FM-1 connected") + " the step says what it lacks and the scene goes on");
    s.g.sceneStop();
  }
  {
    // paused while the browser is still asking: resuming comes back to the step, which is said once
    const s = stage(["USB-Midi"]);
    s.play();
    s.g.scenePause();
    await wait(40);
    ok(!s.sent.length, "paused while the browser asks, nothing is said");
    s.g.sceneResume();
    await wait(60);
    ok(heard(s).join() === "15", "resumed, the step is said, once", heard(s).join());
    s.g.sceneStop();
  }
}

section("a later Verbalizer says any text (examples/fm1_ttdb.md)");
{
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const html = el => (el.innerHTML || "") + (el.children || []).map(html).join("");
  const sum = m => m.slice(1, -1).reduce((a, b) => a + b, 0) & 127;
  // the synthesizer played here answers command 21 as firmware 1.7 does, or keeps quiet as 1.6 does;
  // `leave` is whether the browser lets the page send it messages of its own
  const stage = (answers, leave = true) => {
    const sent = [], asked = [], h = host([]), at = expr => vm.runInContext(expr, h.ctx), ears = new Set();
    const out = { name:"USB-Midi", state:"connected", send:m => {
      sent.push([...m]);
      if (answers && m[0] === 0xF0) setTimeout(() => ears.forEach(f => f({ data:Uint8Array.from([0xF0, 0x7D, 0x46, 0x4D, 2, 21 | 64, 0, 0, 0, 0xF7]) })), 5);
    } };
    const inp = { name:"USB-Midi", addEventListener:(_, f) => ears.add(f), removeEventListener:(_, f) => ears.delete(f) };
    h.g.navigator = { requestMIDIAccess:async o => {
      asked.push(!!(o && o.sysex));
      if (o && o.sysex && !leave) throw new Error("refused");
      return { sysexEnabled:!!(o && o.sysex), outputs:new Map([["1", out]]), inputs:new Map([["1", inp]]) };
    } };
    h.g.load(read("examples/fm1_ttdb.md"), "example");
    at("globalThis.__q = []; confirm = m => { __q.push(m); return true; }");
    const play = lon => h.g.sceneStart(at("recOf(" + JSON.stringify(h.g.idKey(96, lon)) + ")"));
    return { ...h, at, sent, asked, ears, play, log:() => html(h.dom.el("log")) };
  };
  const speech = s => s.sent.filter(m => m[0] === 0xF0 && m.length > 10);
  {
    const s = stage(true);
    ok(!s.asked.length, "opening the store asks for nothing");
    s.play(2);
    const q = s.at("__q")[0] || "";
    ok(q.includes("I say only what you have said") && q.includes("the answer to each question") && !q.includes("“answer”"), "the page first asks, naming what would be said", q);
    await wait(80);
    const says = speech(s), m = says[0] || [];
    ok(s.asked.join() === "true" && s.sent[0].length === 10 && !s.ears.size, "it asks the instrument whether it takes text, once, and stops listening");
    ok(says.length === 1 && s.sent.every(x => x[0] === 0xF0), "then sends the first phrase, and touches no knob");
    ok(m.slice(1, 6).join() === "125,70,77,2,21" && m[m.length - 1] === 0xF7 && sum(m) === 0 && m.slice(1, -1).every(b => b >= 0 && b < 128) && (m.length - 11) % 3 === 0 && m.length <= 1024,
       "as one well-made message", JSON.stringify(m.slice(0, 14)));
    const phrases = s.at("speechPhrases(speechOf(S), 'I am your grimoire. I say only what you have said.').map(p => p.ms)");
    await wait(phrases[0] + 120);
    ok(speech(s).length === 2, "and the second once the first is said");
    s.g.scenePause();
    ok(s.sent[s.sent.length - 1].length === 10, "a pause stops the voice");
    const n = s.sent.length;
    await wait(300);
    ok(s.sent.length === n, "and nothing more is sent");
    s.g.sceneStop();
  }
  {
    // the reply itself, walked by the engine
    const s = stage(true);
    const said = () => s.at("(() => { const p = planOf(S, scenesOf(S.st).find(r => r.lon === 2), HOST), run = runStart(S, p), o = []; run.consent = 'device'; p.calls.forEach((c, i) => { const x = actCall(S, p, run, i, 1799000000); if (c.args.text === ANSWER) o.push(x.args.text); }); return o; })()");
    const a = said();
    ok(a[0] === "Yes. Birds can fly." && a[1] === "No. Penguins do not fly." && a[3].endsWith("I like coffee. I do not like coffee."), "an answer is said as the verdict and the sayings it rests on", a.join(" / "));
    ok(a[2].includes("An ostrich is a bird. Birds can fly."), "an inferred one with both sayings it came from", a[2]);
    s.g.send("Ostriches do not fly.");
    ok(said()[2] === "No. Ostriches do not fly.", "told otherwise, it says so", said()[2]);
  }
  for (const [answers, leave, name] of [[false, true, "with a 1.6 that does not answer"], [true, false, "refused leave to send messages"]]){
    const s = stage(answers, leave);
    s.play(2);
    await wait(answers ? 80 : 620);
    ok(!speech(s).length && s.log().includes("the Verbalizer 1.7 or later") && !s.thrown.length, name + ", the step says what it needs");
    s.g.sceneStop();
    s.play(0);
    await wait(answers ? 80 : 620);
    ok(s.sent.some(m => m[0] === 0xB0 && m[1] === 102), "and the first scene still says its built-in words");
    s.g.sceneStop();
  }
  {
    const s = stage(true), sp = t => s.at("speechPhrases(speechOf(S), " + JSON.stringify(t) + ")"), w = t => s.at("speechWord(speechOf(S), " + JSON.stringify(t) + ").join(' ')");
    const got = ["yes", "tv", "the", "months", "remember", "is"].map(w);
    ok(got.join() === "Y EH1 S,T IY1 V IY,DH AX,M AH1 N TH S,R IX M EH1 M B ER,IH Z", "words by rule, by letter, said lightly, listed with an ending, and with a light prefix", got.join(" / "));
    const long = sp("the grimoire answers every question you ask of it ".repeat(12));
    ok(long.length > 1 && long.every(p => p.steps.length <= 336 * 3), "a long sentence is cut to fit the messages", long.map(p => p.steps.length / 3).join());
    ok(!sp("").length && !sp("... !? —").length && !sp("ʘ 你好").length, "text with nothing to say makes no phrase");
    const odd = sp("Ñandú’s café, <b>42</b>\u0000 '''' " + "x".repeat(3000));
    ok(odd.length > 0 && odd.every(p => p.steps.length <= 336 * 3 && p.steps.every(b => Number.isInteger(b) && b >= 0 && b < 128)), "odd text makes only messages the instrument can take");
    const end = t => sp(t)[0].steps.at(-1);
    ok(end("you like coffee?") > end("you like coffee.") + 20, "a question ends higher than a statement");
    const lost = s.at("(() => { const b = parseBlock(records(S.st).find(r => r.speech != null).speech), V = speechOf(S), o = []; for (const k of ['word', 'rule', 'letter', 'tail']) for (const c of many(b, k).map(cols)) for (const p of words(c[1])) if (p !== '-' && !V.phones.has(p.replace(/1$/, ''))) o.push(k + ' ' + c[0] + ' ' + p); return o; })()");
    ok(!lost.length, "every phone the store names is one it defines", [...lost].slice(0, 5).join("; "));
  }
}

section("every id is accounted for");
{
  ok(BOOT_ONLY.length > 0, "some ids only boot() reaches", BOOT_ONLY.map(i => "#" + i).join(" "));
  // The claim Blueprint 9 makes to an embedder, checked against the code rather than trusted.
  // line endings normalised, as the store's own reader does (TTG-RFC-0002 §6), so a CRLF checkout reads the same
  const surface = read("personal_grimoire_ttdb.md").replace(/\r\n?/g, String.fromCharCode(10)).match(/@LAT85LON0[\s\S]*?\n---\n/)[0];
  const named = id => surface.includes("`#" + id + "`") || surface.includes("`#" + id + "[");
  const undocumented = ALL_IDS.filter(id => !BOOT_ONLY.includes(id) && !named(id));
  ok(!undocumented.length, "every id a host can reach is named in Blueprint 9",
     undocumented.map(i => "#" + i).join(" "));
}

// the release page gives each suite's count at release; the suite never falls below it
{
  const n = +((read("release.html").match(/<b id="count-embed">(\d+)<\/b>/) || [])[1] || 0);
  ok(n > 0 && passes + 1 >= n, "this suite still has at least the " + n + " checks the release page gives", passes + 1);
}

console.log(fails ? "\n" + fails + " FAILED" : "\nall passed");
process.exit(fails ? 1 : 0);
