/* model_existence/awards.js — badges, medals and what they unlock
   (ADDENDUM 2, B and C.3). Pure logic over the built models, so node can
   test it: no DOM, no storage.

   Awards come from the story data. Each ending's token is a badge; holding
   all three of a story's tokens is its medal; holding all four medals is
   the grand award. Three site-wide awards are granted by events in the
   app: Once Around, Heard Through and Across the Map. */

import { BOOKS, STORY_SLUGS, BONUS_SLUGS, pathFor, optionsOf, narrationFor, requirementMet } from "./books.js";
import { BOOK_ACCENT } from "./cards.js";

const MEDAL_TITLES = {
  "hollow-ford": "The Census Kept",
  tootle: "Three Small Stars",
  mapmaker: "The Unfinished Sea",
  weavers: "Both Ways at Once",
  blueprint: "Drawn to Spec",
};

/* A book is open unless it names an award the reader doesn't hold yet. */
export function bookOpen(slug, ids) {
  const book = BOOKS[slug];
  return Boolean(book) && (!book.locked || ids.has(book.locked));
}

export const EVENT_AWARDS = {
  onceAround: "essay:once-around",
  heardThrough: "site:heard-through",
  acrossTheMap: "site:across-the-map",
};

const GOLD_FOR_GRAND = "#ffe9a8";

function capital(word) { return word.charAt(0).toUpperCase() + word.slice(1); }

/* Where the choice sits on a story's path, 1-based, and which option
   leads to each ending's token. */
function choiceFacts(model) {
  const all = new Set(model.tokens);
  const trunk = pathFor(model, { held: all });
  const at = trunk.findIndex((e) => e.step.choice);
  const facts = { stepNumber: at + 1, stepId: at >= 0 ? trunk[at].step.id : null, byToken: {} };
  if (at < 0) return facts;
  trunk[at].step.choice.options.forEach((o) => {
    const path = pathFor(model, { choice: o.key, held: all });
    const ending = path.find((e) => e.step.grants);
    if (ending) facts.byToken[ending.step.grants] = { option: o, ending: ending.step };
  });
  return facts;
}

/* The full list of awards, in shelf order. */
export function buildAwards(models) {
  const out = [];
  [...STORY_SLUGS, ...BONUS_SLUGS].forEach((slug) => {
    const model = models.get(slug);
    if (!model) return;
    const book = BOOKS[slug];
    const accent = BOOK_ACCENT[slug];
    const facts = choiceFacts(model);
    model.tokens.forEach((token) => {
      const f = facts.byToken[token];
      out.push({
        id: `${slug}:${token}`,
        tier: "badge",
        book: slug,
        token,
        glyphs: [book.glyphs[token] || "✦"],
        accent,
        title: `The ${capital(token)}`,
        ending: f ? f.ending.title : "",
        endingId: f ? f.ending.id : null,
        hint: facts.stepNumber > 0 ? `Another way through step ${facts.stepNumber}` : "An ending still to find",
      });
    });
    out.push({
      id: `${slug}:medal`,
      tier: "medal",
      book: slug,
      glyphs: model.tokens.map((t) => book.glyphs[t] || "✦"),
      accent,
      title: MEDAL_TITLES[slug] || book.title,
      hint: `Find all three endings of ${book.title}`,
    });
  });
  const essay = BOOKS.essay;
  out.push({ id: EVENT_AWARDS.onceAround, tier: "medal", book: "essay", glyphs: ["↻"], accent: BOOK_ACCENT.essay,
    title: "Once Around", hint: `Walk ${essay.title} to its last step` });
  out.push({ id: EVENT_AWARDS.heardThrough, tier: "badge", book: "site", glyphs: ["♪"], accent: BOOK_ACCENT.essay,
    title: "Heard Through", hint: "Play any story in Focus mode from the first bar to the last" });
  out.push({ id: EVENT_AWARDS.acrossTheMap, tier: "badge", book: "site", glyphs: ["⇄"], accent: BOOK_ACCENT.essay,
    title: "Across the Map", hint: "Follow an echo from a story into the essay" });
  out.push({
    id: "site:grand",
    tier: "grand",
    book: "site",
    glyphs: STORY_SLUGS.map((s) => {
      const m = models.get(s);
      return m && m.tokens[0] ? BOOKS[s].glyphs[m.tokens[0]] : "✦";
    }),
    accent: GOLD_FOR_GRAND,
    title: "The Loop Is Still Open",
    hint: "Read the epilogue of all four stories",
  });
  return out;
}


/* Which awards hold, given each story's tokens and the awards already
   recorded (for the event awards). */
export function earnedIds(awards, ctx) {
  const ids = new Set();
  awards.forEach((a) => {
    if (a.tier === "badge" && a.token && ctx.tokens(a.book).has(a.token)) ids.add(a.id);
  });
  [...STORY_SLUGS, ...BONUS_SLUGS].forEach((slug) => {
    const model = ctx.models.get(slug);
    if (model && requirementMet(model, "all", ctx.tokens(slug))) ids.add(`${slug}:medal`);
  });
  Object.values(EVENT_AWARDS).forEach((id) => { if (ctx.recorded.has(id)) ids.add(id); });
  // The grand award holds exactly when the essay's step-24 line does: every
  // story's epilogue has been read.
  const seen = ctx.epilogues || [];
  if (STORY_SLUGS.every((s) => seen.includes(s))) ids.add("site:grand");
  return ids;
}

/* What an award opened, by comparing the story before and after: a choice
   option that was closed, steps whose narration now reads differently, an
   epilogue now reachable. Computed, never written by hand, so each row is
   true. */
export function unlocksFor(model, before, after) {
  const rows = [];
  if (!model) return rows;
  const trunk = pathFor(model, { held: after });
  const steps = [...model.steps.values()];
  steps.forEach((step) => {
    if (!step.choice) return;
    const was = new Set(optionsOf(model, step, before).map((o) => o.key));
    optionsOf(model, step, after).forEach((o) => {
      if (was.has(o.key)) return;
      const n = trunk.findIndex((e) => e.step.id === step.id) + 1;
      rows.push({ kind: "choice", label: o.label, stepId: step.id, stepNumber: n,
        text: `A new choice${n > 0 ? ` at step ${n}` : ""}: “${o.label}”` });
    });
  });
  steps.forEach((step) => {
    if (step.requires !== "all" || !step.loop) return;
    if (!requirementMet(model, "all", before) && requirementMet(model, "all", after)) {
      rows.push({ kind: "epilogue", stepId: step.id, title: step.title, text: `The epilogue is open: “${step.title}”` });
    }
  });
  const changed = steps.filter((step) => !(step.requires === "all" && step.loop) &&
    narrationFor(model, step, before) !== narrationFor(model, step, after));
  if (changed.length) {
    const titles = changed.map((s) => `“${s.title}”`);
    const text = changed.length === 1
      ? `${titles[0]} reads differently now`
      : `${changed.length} steps read differently on your next pass: ${titles.slice(0, 3).join(", ")}${changed.length > 3 ? ", …" : ""}`;
    rows.push({ kind: "variants", stepId: changed[0].id, count: changed.length, text });
  }
  return rows;
}

/* When nothing opened: how far to the next thing that will. */
export function progressFor(award, awards, ids, ctx) {
  if (award.tier === "badge" && award.token) {
    const model = ctx.models.get(award.book);
    if (!model) return "";
    const held = model.tokens.filter((t) => ctx.tokens(award.book).has(t)).length;
    const left = model.tokens.length - held;
    if (left <= 0) return "";
    return `${held} of ${model.tokens.length} endings: ${left === 1 ? "one more opens" : `${left} more open`} the epilogue`;
  }
  // The four stories' medals count toward the grand award; the blueprint's
  // comes after it.
  if (award.tier === "medal" && STORY_SLUGS.includes(award.book)) {
    const medals = STORY_SLUGS.filter((s) => ids.has(`${s}:medal`)).length;
    const left = STORY_SLUGS.length - medals;
    if (left <= 0) return "";
    return `${medals} of ${STORY_SLUGS.length} story medals: ${left === 1 ? "one more story" : `${left} more stories`} to go`;
  }
  return "";
}

/* The next award on the same shelf row that is still locked, never one in
   a book the reader can't open yet. */
export function nextLocked(award, awards, ids) {
  const open = (a) => !ids.has(a.id) && (!BOOKS[a.book] || bookOpen(a.book, ids));
  const row = awards.filter((a) => a.book === award.book && open(a));
  return row[0] || awards.find(open) || null;
}
