// TTG-RFC-0008 §9 on the shipping engine: facts worded as new sentences, and read back.
//   node tests/compose.test.mjs            the checks
//   node tests/compose.test.mjs --print    and every composed sentence, for a person to judge (CP-3)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { loadEngine, read, root } from "../tools/harness.mjs";

const PG = await loadEngine(), T0 = 1789400000;
const file = f => read(f).replace(/\r\n?/g, "\n"), lines = f => file(f).trim().split("\n");
const STORE = file("personal_grimoire_ttdb.md");
const FORMS = /@LAT-89LON0 \|[\s\S]*?\n---\n\n/;
let fails = 0, t = T0;
const ok = (id, c, m, x = "") => { console.log((c ? "  PASS  " : "  FAIL  ") + id + "  " + m + (x ? "  " + x : "")); if (!c) fails++; };
const section = s => console.log("\n== " + s + " ==");
const empty = () => { const S = PG.openStore(STORE); PG.startEmpty(S, T0); return S; };
const tell = (S, ...said) => { for (const s of said) PG.answer(S, s, t += 60); return S; };
const key = f => [f.s, f.v, f.o, f.pol].join("|");
// everything a store can say of anything, each fact once
function every(S){
  const said = new Map(), left = new Map();
  for (const x of S.things.keys()){
    const r = PG.composeOf(S, x, Infinity);
    for (const f of r.said) said.set(key(f), f);
    for (const f of r.left) left.set(key(f), f);
  }
  return { said:[...said.values()], left:[...left.values()] };
}
const prints = S => [...new Set(every(S).said.map(f => f.print))];

const held = empty();
for (const l of lines("tools/loose/heldout.txt")) PG.perceive(held, l, null, false, t += 60);
for (const [name, S, want, of] of [["the reference store", PG.openStore(STORE), 28, 29], ["the held-out store", held, 57, 58]]){
  section(name);
  const before = PG.serializeStore(S.st), { said, left } = every(S), memo = new Map(), back = (f, text) => PG.readsBack(S, f, text, memo);
  ok("CP-1", said.length > 0 && said.every(f => PG.readsBack(S, f, f.text)), said.length + " composed, " + said.filter(f => f.kind === "inference").length + " inferred, each reads back as its fact");
  let faults = 0; const missed = [];
  const fault = (f, text) => { faults++; if (back(f, text)) missed.push(text + " as " + key(f)); };
  for (const f of said){
    fault({ ...f, pol:f.pol === "+" ? "-" : "+" }, f.text);
    fault(f, f.text.replace(".", " rarely."));
    for (const y of S.things.keys()){ if (f.o !== "-" && y !== f.o) fault({ ...f, o:y }, f.text); if (y !== f.s) fault({ ...f, s:y }, f.text); }
    for (const v of S.vectors.keys()) if (v !== f.v) fault({ ...f, v }, f.text);
  }
  ok("CP-2", faults > 1000 && !missed.length, "every injected fault of meaning is rejected (" + faults + ")", missed.slice(0, 3).join("; "));
  ok("CP-4", PG.serializeStore(S.st) === before, "composing writes nothing");
  ok("CP-7", said.length === want && said.length + left.length === of, said.length + " of " + (said.length + left.length) + " facts composed", left.map(f => key(f) + " (" + f.why + ")").join("; "));
  if (process.argv.includes("--print")) for (const f of said) console.log("        " + f.print + (f.kind === "inference" ? "  [inferred]" : ""));
}

section("what is said of Pixel");
{
  const S = PG.openStore(STORE), r = PG.composeOf(S, "pixel");
  ok("plan", r.said.map(f => f.print).join(" ") === "Pixel is a cat. Pixel sleeps in the sun. You love Pixel. Pixel chases mice. Pixel has fur. Pixel is a mammal.",
     "class first, then what was said, then what follows, at most compose_max_sentences", r.said.map(f => f.print).join(" "));
  ok("self", r.said.some(f => f.text === "I love Pixel." && f.print === "You love Pixel."), "the speaker is read back as I and addressed as you");
  const m = tell(empty(), "Birds can fly.", "An ostrich is a bird.");
  ok("modal", prints(m).includes("An ostrich can fly.") && !prints(m).includes("An ostrich flies."), "a modal is carried to what follows", prints(m).join(" "));
}

section("a noun with one form for one and for several");
{
  const S = tell(empty(), "Fish have fins.", "Eagles hunt fish.", "I like fish."), all = prints(S);
  ok("number", all.includes("Fish have fins.") && !all.includes("Fish has fins.") && all.includes("You like fish."), "fish have, as the owner's verb says", all.join(" "));
  ok("number", prints(tell(empty(), "Sheep eat grass.")).join() === "Sheep eat grass.", "and sheep eat");
  const one = prints(tell(empty(), "Milk is white.", "Pixel is a cat.", "Pixel chase mice."));
  ok("number", one.includes("Milk is white.") && one.includes("Pixel chases mice."), "milk is, and a slip of the owner's does not make Pixel several", one.join(" "));
}

section("sentences chosen to mislead");
{
  // what each may honestly compose; anything else says more than it
  const may = { "Dogs should eat meat.":["Dogs should eat meat."], "No cats like water.":["Cats do not like water."], "Dana wants to eat fish.":["Dana wants to eat fish."],
    "Bees will make honey.":["Bees will make honey."], "Cats and dogs like milk.":["Cats like milk.", "Dogs like milk."], "Pixel likes milk but not tea.":["Pixel likes milk.", "Pixel does not like tea."] };
  // misread before composition starts, so the reader's to fix (§9, CP-5). When it is, this line fails: take it out.
  const known = ["Pixel is said to be a cat."];
  const traps = lines("tools/loose/traps.tsv").map(l => l.split("\t")[0]);
  const over = traps.filter(s => prints(tell(empty(), s)).some(p => !(may[s] || []).includes(p)));
  ok("CP-5", traps.length === 42 && over.join() === known.join(), (traps.length - over.length) + " of " + traps.length + " say no more than was said; the one known misreading still stands", over.join(" "));
}

section("contested beliefs");
for (const f of ["personal_grimoire_ttdb.md", "examples/trajectories_ttdb.md"]){
  const S = PG.openStore(file(f)); let need = 0, shown = 0, said = 0;
  for (const e of S.trips.values()) if (e.pol === "?") for (const x of new Set([e.s, e.o])) if (x !== "-"){
    const r = PG.composeOf(S, x, Infinity), same = c => c.s === e.s && c.v === e.v && c.o === e.o;
    need++; if (r.contested.some(c => same(c) && c.plus && c.minus)) shown++; if (r.said.some(same)) said++;
  }
  ok("CP-10", need > 0 && shown === need && !said, f + ": " + shown + " of " + need + " shown with both sayings, none composed");
}

section("prose");
{
  const run = f => { const S = empty(); PG.perceive(S, lines(f).join(" "), null, true, t += 60); return { facts:S.trips.size, out:prints(S) }; };
  const a = run("tools/loose/aristotle.txt"), p = run("tests/fixtures/aristotle_plain.txt");
  ok("CP-11", a.facts > 100 && a.out.length === 0, "Aristotle's 40 sentences: " + a.facts + " facts, none from a clean saying, none composed", a.out.join(" "));
  ok("CP-11", p.out.length === 11 && !p.out.some(s => /enem/.test(s)), "fifteen plain ones compose 11, and nothing is an enemy", p.out.join(" "));
}

section("two languages, and none");
{
  const bare = PG.openStore(STORE.replace(FORMS, ""));
  ok("CP-6", !bare.G.forms && PG.composeOf(bare, "pixel") === null, "without a forms record nothing is composed");
  const q = "Tell me about Pixel.", say = S => PG.replyText(S, PG.answer(S, q, T0 + 999));
  const was = say(bare);
  ok("CP-6", was.includes("[you said] pixel is a cat") && !was.includes("composed"), "and the reply lists its grounds as before", was);
  const c = PG.openStore(STORE.replace(FORMS, "")), a = PG.answer(c, "Tell me about coffee.", T0 + 999);
  ok("CP-6", !("composed" in a.portraits[0]) && /\[you have said both\][^\n]*“I like coffee\.”[^\n]*“I do not like coffee\.”/.test(PG.replyText(c, a)), "with both sides of a contested belief that points at the thing", PG.replyText(c, a));
  const e = PG.openStore(STORE), es2 = PG.answer(e, "Háblame de coffee.", T0 + 999), esText = PG.replyText(e, es2);
  ok("CP-10", es2.lang === "es" && !("composed" in es2.portraits[0]) && /\[has dicho ambas cosas\][^\n]*“I like coffee\.”[^\n]*“I do not like coffee\.”/.test(esText), "and in Spanish, which has no forms", esText);
  // more beliefs point at tea than a reply lists: the contested one, said last, is still there
  const many = tell(PG.openStore(STORE.replace(FORMS, "")), ...["Dana", "Mia", "Leo", "Ana", "Tom", "Eva", "Sam"].map(n => n + " likes tea."), "Zoe likes tea.", "Zoe does not like tea.");
  const manyReply = PG.answer(many, "Tell me about tea.", t += 60), manyText = PG.replyText(many, manyReply);
  ok("CP-10", manyText.includes("“Zoe likes tea.”") && manyText.includes("“Zoe does not like tea.”"), "and the limit on a list does not drop it", manyText);
  ok("CP-10", manyReply.portraits[0].incoming.filter(g => g.kind === "direct").length === many.G.num.answer_max_items, "while what is settled is still limited", manyText);
  // nor one the topic itself holds, in a store without forms or in Spanish
  const about = [..."Zoe likes tea.|Zoe likes milk.|Zoe likes cheese.|Zoe likes fish.|Zoe likes music.|Zoe likes rain.|Zoe likes snow.|Zoe likes coffee.|Zoe does not like coffee.".split("|")];
  for (const [store, q] of [[STORE.replace(FORMS, ""), "Tell me about Zoe."], [STORE, "Háblame de Zoe."]]){
    const Z = tell(PG.openStore(store), ...about), z = PG.replyText(Z, PG.answer(Z, q, t += 60));
    ok("CP-10", z.includes("“Zoe likes coffee.”") && z.includes("“Zoe does not like coffee.”") && !z.includes("composed"), "nor one the topic holds: " + q, z);
  }
  const unmarked = PG.openStore(STORE.replace(/^label_composed_inferred: .*\n/m, ""));
  ok("§7", say(unmarked) === was, "a store that has forms and lacks a mark composes nothing");
  const S = tell(empty(), "Pixel caza ratones."), es = S.grammars.find(G => G.lang === "es");
  ok("lang", !es.forms && PG.withGrammar(S, es, () => PG.composeOf(S, "pixel")) === null, "Spanish does not borrow the English forms, and composes nothing");
  const r = PG.composeOf(S, "pixel", Infinity);
  ok("lang", !r.said.length && r.left.length > 0 && r.left.every(f => f.why === "language"), "a Spanish saying is not judged, or worded, as English", r.left.map(f => key(f) + " " + f.why).join("; "));
}

section("the reply to Tell me about... (§7)");
{
  const S = PG.openStore(STORE), ask = (S, q) => PG.answer(S, q, t += 60), text = (S, q) => PG.replyText(S, ask(S, q));
  const r = ask(S, "Tell me about penguins."), c = r.portraits[0].composed, out = PG.replyText(S, r);
  ok("§7.1", out.includes("[composed from your words] Penguins are birds. Penguins do not fly. Penguins swim.") && out.includes("[composed, inferred, not said] Penguins have feathers."), "each sentence stands under its ground's mark", out);
  ok("§7.2", c.said.length === 6 && c.said.every(f => f.quotes.length === f.path.filter(e => !e.derived).length && f.quotes.every(q => out.includes("“" + q.text + "” (" + q.ep + ")"))), "with a quote for every link");
  ok("§7.3", !out.includes("“Penguins are birds.”") && !out.includes("[you said]"), "never in quotation marks, or under label_said");
  ok("§4", c.said.some(f => f.exception && f.v === "fly"), "a denial keeps the exception it is");
  const lines = S => JSON.stringify([...S.said]), n = S.trips.size, before = lines(S);
  for (const q of ["Tell me about Pixel.", "Tell me about cats."]) ask(S, q);
  PG.consolidate(S);
  ok("§7.4", lines(S) === before && S.trips.size === n && !PG.searchSaid(S, ["penguin"]).some(x => x.text === "Penguins have feathers."), "asking adds no saying, no belief, and nothing to search");
  const coffee = ask(S, "Tell me about coffee."), said = PG.replyText(S, coffee);
  ok("CP-10", said.includes("Coffee is bitter.") && said.includes("“I like coffee.”") && said.includes("“I do not like coffee.”"), "coffee shows that the owner has said both", said);
  const only = text(tell(empty(), "I like tea.", "I do not like tea."), "Tell me about tea.");
  ok("CP-10", only.includes("“I like tea.”") && only.includes("“I do not like tea.”") && !only.includes("nothing has been said"), "even where that is all there is", only);
  // facts past the limit are counted: Pixel has seven, and penguins six
  const px = ask(S, "Tell me about Pixel."), one = PG.replyText(S, px);
  ok("§4", px.portraits[0].composed.more === 1 && one.includes("\n  1 fact left out, past the first 6.") && !/pixel|animal/.test(one.split("left out")[1]), "a fact past the sixth is counted", one);
  ok("§4", c.more === 0 && !out.includes("left out"), "and nothing is said where none is left out");
  const three = PG.openStore(STORE.replace(/^compose_max_sentences: .*$/m, "compose_max_sentences: 3"));
  ok("§4", text(three, "Tell me about Pixel.").includes("4 facts left out, past the first 3."), "by the store's own limit, in the plural");
  ok("§4", !text(PG.openStore(STORE.replace(/^composed_more: .*\n/m, "")), "Tell me about Pixel.").includes("left out"), "and a store without the phrase says nothing of it");
  // what cannot be worded keeps today's form, beside what can
  const m = text(tell(empty(), "Pixel is a cat.", "Pixel sometimes eats cheese.", "Pixel was a kitten."), "Tell me about Pixel.");
  ok("§5", m.includes("[composed from your words] Pixel is a cat.") && m.includes("[you said] pixel eat cheese — “Pixel sometimes eats cheese.”"), "an unclean saying is quoted, not worded", m);
  const k = text(tell(empty(), "Pixel is in the garden.", "Pixel is in the kitchen."), "Tell me about Pixel.");
  ok("§4", k.includes("Pixel is in the kitchen.") && /\[no longer\][^\n]*garden/.test(k), "and a fact since replaced is still named as no longer", k);
  const fed = empty();
  PG.ingestFile(fed, "out.md", "Pixel is a cat.\n\n```ttdb-composed\nPixel has fur.\n```\n", t += 60);
  ok("§7.5", fed.trips.size === 1 && !JSON.stringify([...fed.said]).includes("fur"), "a ttdb-composed fence is skipped when a file is fed");
}

section("asking for the rest");
{
  const S = PG.openStore(STORE), re = (S, q) => { const r = PG.answer(S, q, t += 60); return { r, text:PG.replyText(S, r) }; };
  const qs = ["Tell me more about Pixel.", "What else about Pixel?", "Tell me the rest about Pixel.", "More about Pixel."].map(q => re(S, q).text);
  ok("rest", qs[0].startsWith("What else your words hold about pixel.\n  [composed, inferred, not said] Pixel is an animal.\n") && qs.every(x => x === qs[0]), "gives only the fact left out, however it is asked", qs.join("\n--\n"));
  ok("rest", !/No purchase|left out|mentioned/.test(qs[0]), "and nothing already said");
  ok("rest", re(S, "Tell me more about penguins.").text.startsWith("Nothing was left out about penguin."), "where nothing was left out, it says so");
  ok("rest", re(S, "Tell me more about zebras.").r.verdict === PG.say(S.G, "unknown"), "a thing not in the store is unknown, as ever");
  // the two replies together say every fact once, whatever the limit
  for (const n of [1, 3, 6]){
    const L = PG.openStore(STORE.replace(/^compose_max_sentences: .*$/m, "compose_max_sentences: " + n)), of = q => re(L, q).r.portraits[0].composed.said.map(f => f.print);
    const a = of("Tell me about Pixel."), b = of("Tell me more about Pixel."), all = PG.composeOf(L, "pixel", Infinity).said.map(f => f.print);
    ok("rest", a.length === n && a.concat(b).join() === all.join(), "with a limit of " + n + ", the reply and the rest are all " + all.length + ", each once");
  }
  // quoted lists too, with no forms: what a limit cut, and not the contested one already shown
  const Q = tell(PG.openStore(STORE.replace(FORMS, "")), ..."tea milk cheese fish music rain snow bread".split(" ").map(x => "Zoe likes " + x + "."), "Zoe likes coffee.", "Zoe does not like coffee.");
  const first = re(Q, "Tell me about Zoe.").text, then = re(Q, "Tell me more about Zoe.").text;
  ok("rest", first.includes("rain") && !first.includes("snow") && then.includes("snow") && then.includes("bread") && !/rain|coffee/.test(then), "a list cut short goes on where it stopped", first + "\n--\n" + then);
  // and in Spanish, which composes nothing
  const E = tell(PG.openStore(STORE), ..."tea milk cheese fish music rain snow bread".split(" ").map(x => "Zoe likes " + x + "."), "Zoe likes coffee.", "Zoe does not like coffee.");
  const uno = re(E, "Háblame de Zoe.").text, mas = ["Cuéntame más de Zoe.", "Háblame más sobre Zoe.", "Dime más de Zoe.", "Cuéntame más acerca de Zoe.", "Cuéntame el resto de Zoe.", "¿Qué más de Zoe?", "¿Qué más sobre Zoe?"].map(q => re(E, q));
  ok("rest", mas.every(x => x.r.lang === "es" && x.text === mas[0].text) && mas[0].text.startsWith("Qué más dicen tus palabras de zoe.\n") && !mas[0].text.includes("Sin agarre"), "Spanish asks for it too, in each way it would", mas.map(x => x.text.split("\n")[0]).join(" / "));
  ok("rest", uno.includes("rain") && !uno.includes("snow") && mas[0].text.includes("snow") && mas[0].text.includes("bread") && !/rain|coffee/.test(mas[0].text), "and is given what the Spanish reply cut", uno + "\n--\n" + mas[0].text);
  ok("rest", re(E, "Cuéntame más de Pixel.").text.startsWith("No quedó nada fuera sobre pixel."), "or told that nothing was");
  ok("rest", PG.interpret(E, "Tell me more in the morning.").rest !== true, "and English borrows no preposition for it");
  // rest words are words like any other elsewhere
  const W = tell(empty(), "Rest is good.", "Pixel is a cat.");
  ok("rest", re(W, "Tell me about rest.").r.portraits[0].lemma === "rest" && PG.interpret(W, "I know more about Pixel.").intent === "perceive", "asking about rest, and saying what I know, are read as before");
  const none = PG.openStore(STORE.replace(/^rest: .*\n/m, ""));
  ok("rest", re(none, "Tell me more about Pixel.").text.includes("Pixel is a cat."), "a store with no rest words reads the question as it did");
}

section("a list cut short says so");
{
  const likes = n => "tea milk cheese fish music rain snow bread".split(" ").slice(0, n).map(x => "Zoe likes " + x + ".");
  const text = (S, q) => PG.replyText(S, PG.answer(S, q, t += 60)), bare = STORE.replace(FORMS, "");
  const Q = tell(PG.openStore(bare), ...likes(8)), about = text(Q, "Tell me about Zoe.");
  ok("cut", about.includes("\n  2 facts left out, past the first 6 of a list."), "with no forms", about);
  ok("cut", !text(Q, "Tell me more about Zoe.").includes("left out"), "and the rest, having no limit, cuts nothing");
  ok("cut", !text(tell(PG.openStore(bare), ...likes(6)), "Tell me about Zoe.").includes("left out"), "nor does a list of just six");
  const E = tell(PG.openStore(STORE), ...likes(8)), es = text(E, "Háblame de Zoe.");
  ok("cut", es.includes("\n  2 datos sin mostrar, tras los primeros 6 de una lista."), "in Spanish", es);
  ok("cut", text(tell(PG.openStore(STORE), ...likes(7)), "Háblame de Zoe.").includes("\n  1 dato sin mostrar,"), "and of one");
  ok("cut", text(E, "What does Zoe like?").includes("\n  2 facts left out, past the first 6 of a list."), "any question answered by a list", text(E, "What does Zoe like?"));
  // a contested belief is over the limit and not cut, so it is not counted
  const both = tell(PG.openStore(bare), ...likes(6), "Zoe likes coffee.", "Zoe does not like coffee.");
  ok("cut", !text(both, "Tell me about Zoe.").includes("left out"), "a contested belief is shown, not counted");
  // a composed reply counts what it could not say and what it could apart
  const P = tell(PG.openStore(STORE), ...likes(8).map(s => s.replace("likes", "sometimes likes"))), p = PG.answer(P, "Tell me about Zoe.", t += 60).portraits[0].composed;
  ok("cut", p.said.length === 0 && p.more === 0 && p.direct.length === 6 && p.cut === 2, "a composed reply's quoted lists too", JSON.stringify([p.said.length, p.more, p.direct.length, p.cut]));
  ok("cut", !text(PG.openStore(STORE), "Tell me about Pixel.").includes("of a list"), "and a reply that cuts no list does not say it");
  const quiet = tell(PG.openStore(bare.replace(/^list_more: .*\n/m, "")), ...likes(8));
  ok("cut", !text(quiet, "Tell me about Zoe.").includes("left out"), "nor a store without the phrase");
}

section("the corpus runner (tools/compose.mjs)");
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pg-compose-")), text = path.join(dir, "text.txt");
  fs.writeFileSync(text, "\uFEFF# mine\r\nPixel is a cat.\r\nCats chase mice.\r\n\r\nI like tea.\r\nI do not like tea.\r\nIs Pixel a cat?\r\n");
  const run = (...a) => execFileSync(process.execPath, ["tools/compose.mjs", ...a], { cwd:root, encoding:"utf8" });
  const quiet = run(text), j = JSON.parse(run("--json", text)), l = JSON.parse(run("--json", "--list", text));
  ok("run", j.told === 4 && j.questions === 1 && j.facts === 3 && j.contested === 1 && j.composed === 3 && j.inferred === 1, "counts what was told, contested and composed", JSON.stringify(j));
  ok("run", !/chase|mice/.test(quiet) && !("sentences" in j), "and does not show the sentences unless asked");
  ok("run", l.sentences.map(f => f.print).sort().join(" ") === "Cats chase mice. Pixel chases mice. Pixel is a cat.", "--list shows them", l.sentences.map(f => f.print).join(" "));
  ok("run", l.sentences.find(f => f.inferred).from.join(" ") === "@LAT90LON1 @LAT90LON2", "each with the episodes it rests on");
  ok("run", file("personal_grimoire_ttdb.md") === STORE && fs.readdirSync(dir).length === 1, "and nothing is written");
  fs.rmSync(dir, { recursive:true, force:true });
}

console.log("\n" + (fails ? fails + " FAILED" : "all passed"));
process.exit(fails ? 1 : 0);
