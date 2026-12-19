/* model_existence/cards.js — SVG for entity cards and awards (ADDENDUM 2).

   Pure string builders, no DOM state. The card is the home globe's
   118 × 178 card (cardSvg in js/index-ttdb.js): coordinate on top, a face,
   the name, a small-caps tag, pips. The face is the record's glyph on a
   hatch until hand-drawn art exists. Awards are round medallions in three
   tiers: badge, medal (gold, ribbons), grand (pearl, rays). Every shape is
   vector, so all of it scales crisply. */

// Each book's accent: card frames, hatch, pips, badge rims.
export const BOOK_ACCENT = {
  essay: "#b9a4ff",
  "hollow-ford": "#d9b46a",
  tootle: "#8fe6d2",
  mapmaker: "#7cc7ff",
  weavers: "#e0896f",
};

const GOLD = "#ffe9a8";
const GOLD_DEEP = "#b8913f";
const PEARL = "#f4f1ff";
const LOCKED = "#6d7f86";
// Text presentation, so ⚡ and ⚓ stay glyphs rather than colour emoji.
const VS15 = "\uFE0E";

let uidCounter = 0;
function uid(prefix) { uidCounter += 1; return prefix + uidCounter; }

export function escapeXml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function glyphText(glyph) { return escapeXml(String(glyph || "?")) + VS15; }

/* ---------------------------------------------------------------- cards */

/* A card for a record. `locked` draws the silhouette: hatch and a "?",
   with the name held back until the reader has met the record. */
export function cardSvg({ title, lat, lon, glyph, tag, accent, locked, pips = 1, index = 0 }) {
  const id = uid("k");
  const a = locked ? LOCKED : accent;
  const name = locked ? "· · ·" : String(title);
  const fontSize = Math.min(13, Math.max(7.5, 150 / Math.max(6, name.length)));
  const pipRow = Array.from({ length: pips }, (_, i) => {
    const cx = 59 - (pips - 1) * 5 + i * 10;
    return `<circle cx="${cx.toFixed(1)}" cy="162" r="${i === index ? 3.2 : 2}" fill="${a}" opacity="${i === index ? 1 : 0.35}"/>`;
  }).join("");
  const face = locked
    ? `<text x="59" y="86" text-anchor="middle" dominant-baseline="central" font-family="Georgia, serif" font-size="44" fill="${a}" fill-opacity="0.55">?</text>`
    : `<circle cx="59" cy="78" r="31" fill="${a}" fill-opacity="0.08" stroke="${a}" stroke-opacity="0.4" stroke-width="1.2"/>` +
      `<text class="card-glyph" x="59" y="80" text-anchor="middle" dominant-baseline="central" font-family="'Segoe UI Symbol', 'Noto Sans Symbols 2', 'Apple Symbols', Georgia, serif" font-size="34" fill="${a}">${glyphText(glyph)}</text>`;
  return `<svg viewBox="0 0 118 178" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
    `<defs>` +
    `<linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16262c"/><stop offset="1" stop-color="#060c10"/></linearGradient>` +
    `<pattern id="h${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">` +
    `<line x1="0" y1="0" x2="0" y2="7" stroke="${a}" stroke-opacity="${locked ? 0.16 : 0.11}" stroke-width="1.4"/></pattern>` +
    `</defs>` +
    `<rect x="1.5" y="1.5" width="115" height="175" rx="9" fill="url(#bg${id})"/>` +
    `<rect x="1.5" y="1.5" width="115" height="175" rx="9" fill="url(#h${id})"/>` +
    `<rect x="8" y="8" width="102" height="162" rx="6" fill="none" stroke="${a}" stroke-opacity="0.26" stroke-dasharray="5 5"/>` +
    face +
    `<rect x="1.5" y="1.5" width="115" height="175" rx="9" fill="none" stroke="${a}" stroke-opacity="${locked ? 0.5 : 0.78}" stroke-width="1.6"${locked ? ' stroke-dasharray="4 3"' : ""}/>` +
    `<text x="59" y="24" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="7.5" fill="${a}" fill-opacity="0.72" letter-spacing="1.2">${lat} / ${lon}</text>` +
    `<text x="59" y="130" text-anchor="middle" font-family="Trebuchet MS, Segoe UI, sans-serif" font-size="${fontSize.toFixed(1)}" font-weight="700" fill="#eef7f2" letter-spacing="0.4">${escapeXml(name)}</text>` +
    `<text x="59" y="146" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="6" fill="#eef7f2" fill-opacity="${locked ? 0.4 : 0.55}" letter-spacing="1.2">${escapeXml(locked ? "NOT YET MET" : String(tag || "").toUpperCase())}</text>` +
    pipRow +
    `</svg>`;
}

/* --------------------------------------------------------------- awards */

/* A notched rim: a 48-point star whose points barely stand out. */
function rimPath(cx, cy, outer, inner, points = 48) {
  const pts = [];
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 ? inner : outer;
    const t = (i / (points * 2)) * Math.PI * 2;
    pts.push(`${(cx + r * Math.sin(t)).toFixed(2)},${(cy - r * Math.cos(t)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

/* The glyphs in the middle: one large, three in a triangle, or four round
   a star. */
function centreGlyphs(glyphs, color, cx, cy) {
  const g = (text, x, y, size) =>
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="'Segoe UI Symbol', 'Noto Sans Symbols 2', 'Apple Symbols', Georgia, serif" font-size="${size}" fill="${color}">${glyphText(text)}</text>`;
  if (glyphs.length === 1) return g(glyphs[0], cx, cy, 30);
  if (glyphs.length === 3) {
    return g(glyphs[0], cx, cy - 12, 17) + g(glyphs[1], cx - 13, cy + 9, 17) + g(glyphs[2], cx + 13, cy + 9, 17);
  }
  const ring = glyphs.slice(0, 4).map((t, i) => {
    const a = (i / 4) * Math.PI * 2 - Math.PI / 4;
    return g(t, cx + 17 * Math.cos(a), cy + 17 * Math.sin(a), 13);
  }).join("");
  return ring + g("★", cx, cy, 15);
}

/* An award. tier: badge | medal | grand. glyphs: one, three (a medal) or
   four (the grand award). Locked: dashed grey, a "?", no title. Classes
   b-rays, b-rim, b-ring, b-glyph and b-title let the splash animate the
   parts. */
export function badgeSvg({ tier = "badge", glyphs = ["?"], accent = GOLD, title = "", locked = false }) {
  const id = uid("b");
  const cx = 60;
  const cy = 60;
  const tall = tier !== "badge";
  const rimColor = locked ? LOCKED : tier === "badge" ? accent : tier === "medal" ? GOLD : PEARL;
  const rimDeep = locked ? "#26323a" : tier === "badge" ? "#13232a" : tier === "medal" ? GOLD_DEEP : "#8f86b8";
  const ink = locked ? LOCKED : tier === "badge" ? accent : tier === "medal" ? "#4a3510" : "#3a2f66";
  const disc0 = locked ? "#1a252b" : tier === "badge" ? "#1e3a44" : tier === "medal" ? "#fff6d8" : "#ffffff";
  const disc1 = locked ? "#0b1216" : tier === "badge" ? "#081419" : tier === "medal" ? "#e8c871" : "#d9d2f5";
  const parts = [];
  if (tall && !locked) {
    // Ribbon tails behind the medallion, in the book's accent.
    const r2 = tier === "grand" ? GOLD : accent;
    parts.push(`<g class="b-ribbon"><path d="M42 84 L30 142 L40 134 L48 144 L56 92 Z" fill="${accent}" opacity="0.92"/>` +
      `<path d="M78 84 L90 142 L80 134 L72 144 L64 92 Z" fill="${r2}" opacity="0.92"/></g>`);
  }
  if (tier === "grand" && !locked) {
    const rays = Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return `<line x1="${(cx + 58 * Math.sin(a)).toFixed(1)}" y1="${(cy - 58 * Math.cos(a)).toFixed(1)}" x2="${(cx + 70 * Math.sin(a)).toFixed(1)}" y2="${(cy - 70 * Math.cos(a)).toFixed(1)}" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>`;
    }).join("");
    parts.push(`<g class="b-rays">${rays}</g>`);
  }
  parts.push(`<path class="b-rim" d="${rimPath(cx, cy, 56, 52.5)}" fill="${rimDeep}" stroke="${rimColor}" stroke-width="1.6"${locked ? ' stroke-dasharray="3 3"' : ""}/>`);
  parts.push(`<circle cx="${cx}" cy="${cy}" r="49" fill="url(#d${id})"/>`);
  parts.push(`<circle class="b-ring" cx="${cx}" cy="${cy}" r="45" fill="none" stroke="${rimColor}" stroke-width="2" pathLength="1"${locked ? ' stroke-dasharray="0.02 0.02"' : ""}/>`);
  parts.push(`<g class="b-glyph">${locked ? centreGlyphs(["?"], LOCKED, cx, cy - 4) : centreGlyphs(glyphs, ink, cx, cy - 5)}</g>`);
  if (title && !locked) {
    parts.push(`<path id="t${id}" d="M 24 60 A 36 36 0 0 0 96 60" fill="none"/>`);
    parts.push(`<text class="b-title" font-family="Trebuchet MS, Segoe UI, sans-serif" font-size="${title.length > 16 ? 7 : 8.2}" font-weight="700" letter-spacing="0.6" fill="${ink}">` +
      `<textPath href="#t${id}" startOffset="50%" text-anchor="middle">${escapeXml(title.toUpperCase())}</textPath></text>`);
  }
  return `<svg viewBox="0 -12 120 ${tall ? 162 : 144}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
    `<defs><radialGradient id="d${id}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="${disc0}"/><stop offset="1" stop-color="${disc1}"/></radialGradient></defs>` +
    parts.join("") + `</svg>`;
}
