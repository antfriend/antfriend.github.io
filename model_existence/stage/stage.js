/* model_existence/stage/stage.js — a toy theatre above each step of a story.

   Each step of the four loop stories is a scene. scenes.js says what is on
   stage: the setting (a painted backcloth from stage/art), the actors on
   their marks, the special items, the weather and the light. This module
   loads the art, lays a scene out back to front, lights it, and frames it
   in a proscenium: curtains, a scalloped valance, and footlights on the
   stage's lip. A book may bring its own frame instead (the essay's is a
   loom) and the page may hand a book's scenes its data (the essay's walk).
   The page builds a fresh stage for each step; a stage keeps its key, so a
   step re-drawn for another reason keeps its stage running. */

import { artCache, pending, uid, resetEyes, W, H, INK } from "./kit.js";
import { SCENES } from "./scenes.js";

const ART_ROOT = new URL("./art/", import.meta.url);
const loading = new Map(); // name -> Promise

function loadOne(name) {
  if (artCache.has(name)) return Promise.resolve();
  if (loading.has(name)) return loading.get(name);
  const p = fetch(new URL(name + ".svg", ART_ROOT))
    .then((res) => (res.ok ? res.text() : Promise.reject(new Error(res.status + " " + name))))
    .then((text) => {
      const inner = text
        .replace(/^[\s\S]*?<svg\b[^>]*>/, "")
        .replace(/<\/svg>\s*$/, "")
        .replace(/<title>[\s\S]*?<\/title>/, "")
        .replace(/<!--[\s\S]*?-->/g, "")
        .trim();
      artCache.set(name, { inner, hasIds: /\bid="/.test(inner) });
    })
    .catch((err) => {
      console.warn("stage art:", err.message || err);
      artCache.set(name, { inner: "", hasIds: false });
    })
    .finally(() => loading.delete(name));
  loading.set(name, p);
  return p;
}

function loadAll(names) { return Promise.all(names.map(loadOne)); }

export function hasStage(book) { return Boolean(SCENES[book]); }

function context(book, held, data, stepId) {
  const tokens = SCENES[book] ? SCENES[book].tokens : [];
  const has = (t) => held.has(t);
  return { held, has, all: tokens.length > 0 && tokens.every(has), tokens, data: data || null, stepId: stepId || null };
}

/* Fetch every piece a book's scenes use, so its stages draw whole. */
export function prefetchBook(book) {
  const S = SCENES[book];
  if (!S) return Promise.resolve();
  pending.clear();
  const ctx = context(book, new Set(S.tokens));
  Object.values(S.steps).forEach((fn) => { try { fn(ctx); } catch (e) { /* drawn for real later */ } });
  const names = Array.from(pending);
  pending.clear();
  return loadAll(names);
}

/* ------------------------------------------------------------ lighting */

const MOODS = {
  day: "",
  dawn: `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#ffb59a" opacity="0.16"/>`,
  dusk: `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#7a4a8a" opacity="0.22"/><rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#ff9a5a" opacity="0.1"/>`,
  night: `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#0b1430" opacity="0.5"/>`,
  storm: `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#070c1c" opacity="0.56"/>`,
  candle: `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#2a140a" opacity="0.22"/>`,
  fog: `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#e8eef0" opacity="0.28"/>`,
};

/* --------------------------------------------------------- proscenium */

function proscenium(accent) {
  const id = uid("pr");
  let valance = `M-10 -10 H${W + 10} V20`;
  const sc = 40;
  for (let x = W; x > 0; x -= sc) valance += ` Q${x - sc / 2} 40 ${x - sc} 20`;
  valance += " Z";
  let trim = "M0 20";
  for (let x = 0; x < W; x += sc) trim += ` Q${x + sc / 2} 40 ${x + sc} 20`;
  let lights = "";
  for (let x = 70; x < W - 40; x += 62) {
    lights += `<ellipse cx="${x}" cy="303" rx="9" ry="4" fill="#fff1c4"/><ellipse class="footlight" cx="${x}" cy="300" rx="34" ry="11" fill="url(#fl${id})"/>`;
  }
  return `<defs>` +
    `<linearGradient id="cu${id}" x1="0" y1="0" x2="14" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect"><stop offset="0" stop-color="#4a0f17"/><stop offset="0.55" stop-color="#8a2430"/><stop offset="1" stop-color="#5a1520"/></linearGradient>` +
    `<radialGradient id="fl${id}"><stop offset="0" stop-color="#fff1c4" stop-opacity="0.45"/><stop offset="1" stop-color="#fff1c4" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="lip${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a24"/><stop offset="0.2" stop-color="#2e1f16"/><stop offset="1" stop-color="#140d09"/></linearGradient>` +
    `</defs>` +
    `<path d="M-10 -10 H30 C24 80 36 190 22 300 H-10Z" fill="url(#cu${id})" stroke="${INK}" stroke-width="1.5"/>` +
    `<path d="M${W + 10} -10 H${W - 30} C${W - 24} 80 ${W - 36} 190 ${W - 22} 300 H${W + 10}Z" fill="url(#cu${id})" stroke="${INK}" stroke-width="1.5"/>` +
    `<path d="M22 132 q8 4 10 14 M${W - 22} 132 q-8 4 -10 14" stroke="${accent}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>` +
    `<path d="${valance}" fill="url(#cu${id})" stroke="${INK}" stroke-width="1.5"/>` +
    `<path d="${trim}" fill="none" stroke="${accent}" stroke-width="2.6" opacity="0.9"/>` +
    `<path d="M0 8 H${W}" stroke="${accent}" stroke-width="1.4" opacity="0.6"/>` +
    `<rect x="-10" y="296" width="${W + 20}" height="34" fill="url(#lip${id})"/>` +
    `<path d="M-10 296.5 H${W + 10}" stroke="${accent}" stroke-width="1.4" opacity="0.7"/>` +
    lights;
}

/* --------------------------------------------------------------- draw */

function asList(v) { return v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]; }

export function stageMarkup(book, stepId, held, data) {
  const S = SCENES[book];
  const fn = S && S.steps[stepId];
  if (!fn) return null;
  let sc = null;
  try {
    resetEyes();
    sc = fn(context(book, held, data, stepId));
  } catch (err) {
    // A scene that fails leaves its step without a stage, never the page broken.
    console.warn(`stage ${book} ${stepId}:`, err);
    return null;
  }
  if (!sc) return null;
  const set = asList(sc.set).map((s) => (s.startsWith("<") ? s : `<g class="set">${artFor(s)}</g>`)).join("");
  const mood = MOODS[sc.mood || "day"] || "";
  const cls = ["stage-svg", `book-${book}`, `mood-${sc.mood || "day"}`].concat(asList(sc.cls)).join(" ");
  return `<svg class="${cls}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" focusable="false">` +
    `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="${S.ground || "#10181c"}"/>` +
    set +
    asList(sc.back).join("") +
    asList(sc.body).join("") +
    `<g class="mood">${mood}</g>` +
    asList(sc.over).join("") +
    (S.frame ? S.frame(sc) : proscenium(S.accent)) +
    asList(sc.top).join("") +
    `</svg>`;
}

function artFor(name) {
  const a = artCache.get(name);
  if (a === undefined) { pending.add(name); return ""; }
  return a.inner;
}

function draw(div, book, stepId, held, data, tries = 0) {
  pending.clear();
  const markup = stageMarkup(book, stepId, held, data);
  const missing = Array.from(pending);
  pending.clear();
  if (markup === null) { div.remove(); return; }
  div.innerHTML = markup;
  if (missing.length && tries < 2) {
    div.classList.add("is-loading");
    loadAll(missing).then(() => {
      div.classList.remove("is-loading");
      draw(div, book, stepId, held, data, tries + 1);
    });
  }
}

export function sceneKey(book, stepId, held) {
  const S = SCENES[book];
  const tokens = S ? S.tokens.filter((t) => held.has(t)) : [];
  return `${book}|${stepId}|${tokens.join(",")}`;
}

/* The stage for a step, or null when the step has no scene. `data` is the
   book's own (the essay's walk); a scene that needs it draws nothing
   without it. */
export function stageFor(book, stepId, held, data) {
  const S = SCENES[book];
  if (!S || !S.steps[stepId]) return null;
  const div = document.createElement("div");
  div.className = "stage";
  div.dataset.scene = sceneKey(book, stepId, held);
  div.setAttribute("aria-hidden", "true");
  draw(div, book, stepId, held, data);
  if (!div.firstChild) return null;
  return div;
}
