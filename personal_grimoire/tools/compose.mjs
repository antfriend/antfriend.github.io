// The corpus runner for composition (TTG-RFC-0008 §11, stage 2): tell an emptied store a text of the
// owner's, one sentence a line, and report what it could word as new sentences. The store is held in
// memory: nothing is written, and the text goes nowhere.
//
// It prints counts only. Whoever is to judge the sentences (CP-3, CP-9) should not see them first, so
// they are shown only when asked for. Blank lines and lines that open with # are skipped.
//
//   node tools/compose.mjs my_text.txt          counts: what was read, what composes, why the rest does not
//   node tools/compose.mjs --list my_text.txt   and the sentences themselves, with the episodes beneath each
//   --file                                      feed the text as one file, one episode (default: a line, an episode)
//   --store <file>                              whose grammar to read with (default: personal_grimoire_ttdb.md)
//   --json                                      the report as JSON; with --list, the sentences too
import path from "node:path";
import { loadEngine, read, root, args, STORE } from "./harness.mjs";

const { flags, rest } = args();
if (rest.length !== 1){ console.error("usage: node tools/compose.mjs [--list] [--file] [--json] [--store FILE] TEXT"); process.exit(2); }
const PG = await loadEngine();
const S = PG.openStore(read(path.resolve(root, flags.store || STORE)));
let now = 1789400000;   // the clock orders episodes and decides nothing here, so a run repeats exactly
PG.startEmpty(S, now);

const lines = read(path.resolve(rest[0])).replace(/^\uFEFF/, "").split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith("#"));
const isQuestion = l => { const q = PG.pickGrammar(S, l).questionMark; return !!q && l.endsWith(q); };
const questions = lines.filter(isQuestion), told = lines.filter(l => !isQuestion(l)), unread = [];
if (flags.file){ if (told.length) PG.perceive(S, told.join("\n\n"), null, true, now += 60); }
else for (const l of told){
  const ep = PG.perceive(S, l, null, false, now += 60);
  if (!ep || !(ep.percepts.length + ep.held.length)) unread.push(l);
}

const key = f => [f.s, f.v, f.o, f.pol].join(" | ");
const said = new Map(), left = new Map(), topics = [];
for (const G of S.grammars.filter(G => G.forms)) PG.withGrammar(S, G, () => {
  for (const x of S.things.keys()){
    const all = PG.composeOf(S, x, Infinity);
    for (const f of all.said) said.set(G.lang + key(f), { ...f, lang:G.lang });
    for (const f of all.left) left.set(G.lang + key(f), { ...f, lang:G.lang });
    // what a reply about x would word, which is what CP-9 compares
    const n = PG.composeOf(S, x).said.length;
    if (n || all.contested.length) topics.push({ topic:x, lang:G.lang, sentences:n, contested:all.contested.length });
  }
});
topics.sort((a, b) => b.sentences - a.sentences || a.topic.localeCompare(b.topic));
const why = {};
for (const f of left.values()) why[f.why] = (why[f.why] || 0) + 1;
const trips = [...S.trips.values()], out = [...said.values()], follows = f => f.kind === "inference";
const report = {
  lines:lines.length, told:told.length, questions:questions.length, unread:unread.length, loose:S.looseIn.size, held:S.held.length,
  facts:trips.length, contested:trips.filter(e => e.pol === "?").length,
  composed:out.length, inferred:out.filter(follows).length, left:left.size, why,
  topics:topics.filter(t => t.sentences).length, topicsOfTwo:topics.filter(t => t.sentences > 1).length,
};
const from = f => [...new Set(f.path.filter(e => !e.derived).flatMap(e => e.sources.map(x => x.ep)))];
if (flags.list) Object.assign(report, {
  unreadLines:unread, questionLines:questions, byTopic:topics,
  sentences:out.map(f => ({ print:f.print, text:f.text, lang:f.lang, fact:key(f), inferred:follows(f), from:from(f) })),
  notComposed:[...left.values()].map(f => ({ fact:key(f), lang:f.lang, why:f.why })),
});
if (flags.json){ console.log(JSON.stringify(report, null, 2)); process.exit(0); }

const r = report, row = (n, s) => console.log("  " + String(n).padStart(5) + "  " + s);
console.log("composition — " + path.basename(rest[0]) + " (read-only)\n\nREAD");
row(r.told, "lines told" + (r.questions ? ", and " + r.questions + " skipped as questions" : ""));
if (!flags.file) row(r.unread, "of them formed no percept");
row(r.loose, "sentences read loosely");
row(r.facts, "facts said, " + r.contested + " of them contested; " + r.held + " held");
console.log("\nCOMPOSED");
row(r.composed, "sentences, " + r.inferred + " of them inferred, not said");
row(r.topics, "topics a reply could compose for, " + r.topicsOfTwo + " with two sentences or more");
console.log("\nNOT COMPOSED");
row(r.left, "facts, left to their quotes" + (r.left ? ": " + Object.entries(why).sort((a, b) => b[1] - a[1]).map(([k, n]) => k + " " + n).join(", ") : ""));
if (flags.list){
  const list = (h, xs) => { if (xs.length) console.log("\n" + h + "\n" + xs.map(x => "  " + x).join("\n")); };
  list("SENTENCES", r.sentences.map(f => f.print + (f.inferred ? "  [inferred]" : "") + "  " + f.from.join(" ")));
  list("LEFT", r.notComposed.map(f => f.fact + "  (" + f.why + ")"));
  list("NO PERCEPT", unread);
  list("QUESTIONS", questions);
} else console.log("\nThe sentences are not shown, so that they can still be judged unseen. --list shows them.");
