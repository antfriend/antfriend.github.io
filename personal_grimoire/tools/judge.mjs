// The owner's judging of composed text (TTG-RFC-0008 §9, CP-3 and CP-9), from a text of their choosing.
//
//   node tools/judge.mjs TEXT --out DIR     write DIR/sentences.txt, DIR/pairs.txt and DIR/key.json
//   node tools/judge.mjs --score --out DIR  read the marked sheets against the key
//
// CP-3: every sentence the text composes, shuffled, with errors of grammar put into ten of them. The ten
// say how carefully the sheet was read; the rest are what is judged. CP-9: ten topics, each answered as
// the runtime answers today and as composed, in an order drawn for each. The composed reply is a mock of
// §7's, since no reply composes yet. A contested belief about the topic is shown the same way in both, as
// today's reply leaves it out (§4) and the wording is what is judged. It is not truly blind: the two forms look different.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { loadEngine, read, root, args, STORE } from "./harness.mjs";

const { flags, rest } = args(), PLANTED = 10, PAIRS = 10;
if (!flags.out || (!flags.score && rest.length !== 1)){ console.error("usage: node tools/judge.mjs TEXT --out DIR | --score --out DIR"); process.exit(2); }
const at = f => path.join(path.resolve(flags.out), f);

if (flags.score){
  const key = JSON.parse(fs.readFileSync(at("key.json"), "utf8")), sheet = f => fs.readFileSync(at(f), "utf8").replace(/\r\n?/g, "\n");
  const marks = new Map([...sheet("sentences.txt").matchAll(/^\[([^\]\n]*)\]\s*(\d+)\./gm)].map(m => [+m[2], m[1].trim() !== ""]));
  const real = key.sentences.filter(s => !s.planted), planted = key.sentences.filter(s => s.planted);
  const lost = key.sentences.filter(s => !marks.has(s.n));
  if (lost.length) console.log("lines missing from sentences.txt: " + lost.map(s => s.n).join(", "));
  const bad = real.filter(s => marks.get(s.n)), caught = planted.filter(s => marks.get(s.n)), good = real.length - bad.length;
  console.log("CP-3  " + good + " of " + real.length + " judged grammatical (" + (100 * good / real.length).toFixed(1) + "%; passes at 95%); " + caught.length + " of " + planted.length + " planted errors caught");
  for (const s of bad) console.log("      marked: " + s.text);
  for (const s of planted) if (!marks.get(s.n)) console.log("      missed: " + s.text);
  const said = new Map([...sheet("pairs.txt").matchAll(/^PAIR (\d+)\b[\s\S]*?^CHOICE:[ \t]*(.*)$/gm)].map(m => [+m[1], m[2].trim().toUpperCase()]));
  let won = 0, lostTo = 0; const open = [];
  for (const p of key.pairs){ const c = said.get(p.n); if (c === p.composed) won++; else if (c === "A" || c === "B") lostTo++; else open.push(p.n); }
  console.log("CP-9  composed preferred in " + won + ", today's in " + lostTo + (open.length ? ", no choice in " + open.join(", ") : "") + " (passes at 7 of 10)");
  for (const p of key.pairs) console.log("      " + p.topic + (p.contested ? " (contested)" : "") + ": " + (said.get(p.n) === p.composed ? "composed" : /^[AB]$/.test(said.get(p.n)) ? "today's" : "-"));
  process.exit(0);
}

for (const f of ["sentences.txt", "pairs.txt", "key.json"]) if (fs.existsSync(at(f))){ console.error(at(f) + " is there already; it may hold answers, so it is left alone"); process.exit(1); }
const PG = await loadEngine(), T0 = 1789400000, text = read(path.resolve(rest[0])).replace(/^\uFEFF/, "");
// drawn from the text itself, so the same text makes the same sheets
let state = crypto.createHash("sha256").update(text).digest().readUInt32LE(0);
const rand = () => { state = state + 0x6D2B79F5 | 0; let t = Math.imul(state ^ state >>> 15, 1 | state); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuffle = xs => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const S = PG.openStore(read(path.resolve(root, STORE)));
let now = T0;
PG.startEmpty(S, now);
for (const l of text.split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith("#"))) PG.perceive(S, l, null, false, now += 60);
const saved = PG.serializeStore(S.st), all = new Map();
for (const x of S.things.keys()) for (const f of PG.composeOf(S, x, Infinity).said) all.set(f.print, f);

// an error of grammar, never of meaning; null where the change could pass as right
const same = new Set(["fish", "sheep", "elk", "deer", "trout", "salmon"]);
const FAULTS = [
  (s, f) => s.replace(/\b(is|are|has|have)\b/, w => ({ is:"are", are:"is", has:"have", have:"has" })[w]),
  (s, f) => S.G.vectors.has(f.v) || /^(You|An?|The) /.test(s) ? s : s.replace(/^(\w+s) (\w*[a-rt-z])\b/, "$1 $2s"),
  (s, f) => s.replace(/\b(is|are) (an?) /, (_, v, a) => v + " " + (a === "a" ? "an" : "a") + " "),
  (s, f) => s.replace(/ are (\w+[^s])s\.$/, " are $1."),
];
const planted = new Map();
let turn = 0;
for (let pass = 0; pass < FAULTS.length && planted.size < PLANTED; pass++) for (const f of shuffle(all.values())){
  if (planted.size >= PLANTED) break;
  if (planted.has(f.print) || same.has(f.s) || / can /.test(f.print)) continue;
  const wrong = FAULTS[turn % FAULTS.length](f.print, f);
  if (wrong !== f.print && !all.has(wrong)){ planted.set(f.print, wrong); turn++; }
  else if (pass) turn++;
}
const sentences = shuffle(all.keys()).map((s, i) => ({ n:i + 1, text:planted.get(s) || s, planted:planted.has(s) }));

const quotes = f => f.path.filter(e => !e.derived).map(e => { const x = e.sources.find(x => x.pol === e.pol); return "“" + S.said.get(x.ep).get(x.n) + "” (" + x.ep + ")"; });
const both = c => "You have said both: “" + c.plus.text + "” (" + c.plus.ep + ") and “" + c.minus.text + "” (" + c.minus.ep + ")";
function composed(x){
  const r = PG.composeOf(S, x), say = k => r.said.filter(f => (f.kind === "inference") === k), out = [];
  for (const [fs, label] of [[say(false), "composed from your words"], [say(true), "composed, inferred, not said"]]) if (fs.length) out.push(fs.map(f => f.print).join(" ") + "  [" + label + "]");
  out.push(...r.contested.map(both));
  const qs = [...new Set(r.said.flatMap(quotes))];
  // what is not composed is quoted, as it is today (§5)
  for (const f of r.left) if (f.why !== "max") out.push("[" + (f.kind === "inference" ? "inferred, not said" : "you said") + "] " + quotes(f).join(" "));
  return out.join("\n") + (qs.length ? "\n\nFrom: " + qs.join(" ") : "");
}
const topics = shuffle(S.things.keys()).map(x => ({ x, r:PG.composeOf(S, x) })).filter(t => t.r.said.length > 1 && t.x !== S.G.sphere.self_lemma);
const some = [...topics.filter(t => t.r.contested.length).slice(0, 3), ...topics.filter(t => !t.r.contested.length)].slice(0, PAIRS);
const pairs = shuffle(some).map(({ x, r }, i) => {
  // a thing the owner names is asked for by its name, and a kind by its word
  const own = r.said.find(f => f.s === x), word = own ? own.print.split(" ")[0] : "";
  const plain = new RegExp("\\s" + x + "\\b").test(text);   // written small inside a sentence, so not a name
  const name = word.toLowerCase() === x && !plain ? word : own && !S.G.classes.has(word.toLowerCase()) ? word.toLowerCase() : x;
  const q = "Tell me about " + name + ".";
  const T = PG.openStore(saved), a = PG.answer(T, q, now + 60), today = [PG.replyText(T, a), ...r.contested.filter(c => c.o === x).map(both)].join("\n"), first = rand() < .5;
  return { n:i + 1, topic:x, q, contested:r.contested.length > 0, composed:first ? "A" : "B", A:first ? composed(x) : today, B:first ? today : composed(x) };
});
fs.mkdirSync(path.resolve(flags.out), { recursive:true });
const put = (f, t) => fs.writeFileSync(at(f), t, { flag:"wx" });
put("sentences.txt", "Is each sentence good English? Put an x in the brackets, like [x], if it is NOT. Leave the good ones empty.\n" +
  "Judge the grammar only, not whether it is true. Some have errors put in on purpose.\n\n" + sentences.map(s => "[ ] " + s.n + ". " + s.text).join("\n") + "\n");
const indent = t => t.split("\n").map(l => l ? "    " + l : "").join("\n");
put("pairs.txt", "Each question has two replies. Which would you rather have been given? Write A or B after CHOICE:\n\n" +
  pairs.map(p => "=".repeat(70) + "\nPAIR " + p.n + "   " + p.q + "\n\n  A\n" + indent(p.A) + "\n\n  B\n" + indent(p.B) + "\n\nCHOICE: \n").join("\n"));
put("key.json", JSON.stringify({ note:"The answers. Do not open before judging.", text:path.basename(rest[0]), sentences, pairs:pairs.map(({ n, topic, contested, composed }) => ({ n, topic, contested, composed })) }, null, 1) + "\n");
console.log("wrote " + sentences.length + " sentences (" + planted.size + " with errors) and " + pairs.length + " pairs (" + pairs.filter(p => p.contested).length + " contested) to " + path.resolve(flags.out));
