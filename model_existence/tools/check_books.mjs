// Checks every book the way the page's ?dev=1 overlay does, from the shell:
//   node model_existence/tools/check_books.mjs
// Parses every store (TTDB-RFC-0001 structure), builds each book's step
// graph, and runs scoreFit over every path. Exits 1 on any problem.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { parseTtdb } from "../ttdb_core.js";
import { BOOKS, STORY_SLUGS, BONUS_SLUGS, storePaths, buildBook, scoreFit, shotsFor, pathFor, paths, narrationFor } from "../books.js";
import { buildAwards, earnedIds, unlocksFor, bookOpen } from "../awards.js";
import { existsSync } from "node:fs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const stores = new Map();
let bad = 0;
for (const [stem, path] of Object.entries(storePaths())) {
  const store = parseTtdb(readFileSync(join(ROOT, path), "utf8"), stem);
  stores.set(stem, store);
  if (store.structure.length) { bad += 1; console.log(`✗ ${path}: ${store.structure.join(", ")}`); }
}
console.log(`${stores.size} stores parsed`);

const models = new Map();
for (const slug of Object.keys(BOOKS)) {
  const model = buildBook(slug, stores);
  if (model) models.set(slug, model);
  if (!model) { bad += 1; console.log(`✗ ${slug}: no steps`); continue; }
  const fit = scoreFit(model, stores);
  console.log(`${fit.ok ? "✓" : "✗"} ${slug}: ${model.steps.size} steps, ${fit.paths.length} paths` +
    (fit.paths.length ? ` (${[...new Set(fit.paths.map((p) => p.bars))].join("/")} bars)` : ""));
  fit.problems.forEach((p) => console.log("    " + p));
  if (!fit.ok) bad += 1;
  model.steps.forEach((st) => {
    const sum = shotsFor(model, st).reduce((n, s) => n + s.bars, 0);
    if (model.score && sum !== st.bars) { bad += 1; console.log(`    ✗ ${st.id}: template shots fill ${sum} of ${st.bars}`); }
  });
  // The path a reader with no tokens takes by default, and with all tokens.
  const none = pathFor(model, { held: new Set() });
  const all = pathFor(model, { held: new Set(model.tokens) });
  console.log(`    default path: ${none.map((e) => e.step.id).join(" ")}`);
  if (model.tokens.length) {
    console.log(`    holding ${model.tokens.join(", ")}: ends ${all[all.length - 1].step.id}`);
    console.log(`    opening, all held: ${narrationFor(model, model.steps.get(model.first), new Set(model.tokens))}`);
  }
  // A score with cues (ADDENDUM 3): every step's song names one, and on no
  // path does a cue play longer than its own loop.
  const cues = model.score && model.score.cues;
  model.steps.forEach((st) => {
    if (st.song && !(cues && cues[st.song])) { bad += 1; console.log(`    ✗ ${st.id}: song ${st.song} is not a cue`); }
  });
  if (cues) {
    const bar = 60 / Number(model.score.bpm) * (Number(model.score.beats_per_bar) || 4);
    const longest = {};
    paths(model).forEach((p) => {
      let name = null;
      let from = 0;
      const close = (end) => { if (name) longest[name] = Math.max(longest[name] || 0, (end - from) * bar); };
      p.path.forEach((e) => { if (e.step.song && e.step.song !== name) { close(e.start); name = e.step.song; from = e.start; } });
      close(p.bars);
    });
    Object.entries(longest).forEach(([name, secs]) => {
      const [a, b] = cues[name].loop_s.map(Number);
      const ok = secs <= b - a;
      if (!ok) bad += 1;
      console.log(`    ${ok ? "✓" : "✗"} cue ${name}: plays up to ${secs.toFixed(1)} s of a ${(b - a).toFixed(1)} s loop`);
    });
  }
}
// ADDENDUM 2: every card parses, sits on a real record, and has its face.
let cards = 0;
for (const [stem, store] of stores) {
  store.records.filter((r) => r.tags.includes("card")).forEach((r) => {
    cards += 1;
    if (!r.card || !r.card.glyph) { bad += 1; console.log(`✗ ${stem} @${r.id}: tags:card without a me-card glyph`); }
    if (r.card && r.card.art && !existsSync(join(ROOT, dirname(storePaths()[stem]), String(r.card.art)))) {
      bad += 1; console.log(`✗ ${stem} @${r.id}: art ${r.card.art} is missing`);
    }
  });
}
console.log(`✓ ${cards} cards`);

// Every award is earnable: some path grants each token, and holding every
// token earns every medal and the grand award.
const awards = buildAwards(models);
const allTokens = (slug) => new Set(models.get(slug) ? models.get(slug).tokens : []);
const recorded = new Set(["essay:once-around", "site:heard-through", "site:across-the-map"]);
const ids = earnedIds(awards, { models, tokens: allTokens, recorded, epilogues: STORY_SLUGS });
const missing = awards.filter((a) => !ids.has(a.id));
missing.forEach((a) => { bad += 1; console.log(`✗ award ${a.id} cannot be earned`); });
awards.filter((a) => a.tier === "badge" && a.token && !a.endingId).forEach((a) => { bad += 1; console.log(`✗ ${a.id}: no ending grants it`); });
console.log(`✓ ${awards.length} awards, all earnable`);
// The grand award needs the four stories' epilogues, never the blueprint's,
// and opens the blueprint.
const four = earnedIds(awards, { models, tokens: () => new Set(), recorded: new Set(), epilogues: STORY_SLUGS });
const three = earnedIds(awards, { models, tokens: () => new Set(), recorded: new Set(), epilogues: STORY_SLUGS.slice(1) });
BONUS_SLUGS.forEach((slug) => {
  const ok = four.has("site:grand") && bookOpen(slug, four) && !bookOpen(slug, three);
  if (!ok) bad += 1;
  console.log(`${ok ? "✓" : "✗"} ${slug} opens with ${BOOKS[slug].locked}, after all four epilogues`);
});
const essayModel = models.get("essay");
const lastStep = [...essayModel.steps.values()].pop();
const fifth = narrationFor(essayModel, lastStep, new Set(["epilogues", "blueprint"]));
console.log(`    essay step 24, the blueprint's epilogue read: ${fifth.split("\n\n").find((p) => p.includes("fifth"))}`);
if (fifth === narrationFor(essayModel, lastStep, new Set(["epilogues"]))) bad += 1;
// What each first ending unlocks, as the splash will list it.
[...STORY_SLUGS, ...BONUS_SLUGS].forEach((slug) => {
  const m = models.get(slug);
  const first = unlocksFor(m, new Set(), new Set([m.tokens[0]]));
  const last = unlocksFor(m, new Set(m.tokens.slice(0, 2)), new Set(m.tokens));
  console.log(`    ${slug} first ending unlocks: ${first.map((r) => r.text).join(" | ") || "nothing"}`);
  console.log(`    ${slug} third ending unlocks: ${last.map((r) => r.text).join(" | ") || "nothing"}`);
});
const essayRows = unlocksFor(models.get("essay"), new Set(), new Set(["epilogues"]));
console.log(`    grand award unlocks in the essay: ${essayRows.map((r) => r.text).join(" | ") || "nothing!"}`);
if (!essayRows.length) bad += 1;

const fog = stores.get("ms_fog");
console.log(`ms_fog rejected: ${fog.rejected.map((r) => r.header).join(" | ") || "none!"}`);
if (!fog.rejected.length) bad += 1;
process.exit(bad ? 1 : 0);
