// Checks every book the way the page's ?dev=1 overlay does, from the shell:
//   node model_existence/tools/check_books.mjs
// Parses every store (TTDB-RFC-0001 structure), builds each book's step
// graph, and runs scoreFit over every path. Exits 1 on any problem.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { parseTtdb } from "../ttdb_core.js";
import { BOOKS, storePaths, buildBook, scoreFit, shotsFor, pathFor, narrationFor } from "../books.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const stores = new Map();
let bad = 0;
for (const [stem, path] of Object.entries(storePaths())) {
  const store = parseTtdb(readFileSync(join(ROOT, path), "utf8"), stem);
  stores.set(stem, store);
  if (store.structure.length) { bad += 1; console.log(`✗ ${path}: ${store.structure.join(", ")}`); }
}
console.log(`${stores.size} stores parsed`);

for (const slug of Object.keys(BOOKS)) {
  const model = buildBook(slug, stores);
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
}
const fog = stores.get("ms_fog");
console.log(`ms_fog rejected: ${fog.rejected.map((r) => r.header).join(" | ") || "none!"}`);
if (!fog.rejected.length) bad += 1;
process.exit(bad ? 1 : 0);
