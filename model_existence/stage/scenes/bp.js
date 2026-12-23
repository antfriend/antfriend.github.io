/* The Blueprint Under the Map: a scene for each step (ADDENDUM 3).

   Settings: blueprint paper (the grid under every story), the night field
   past the stores where the band keeps time, and the dream, where the grid
   runs out into squares nobody has written. The reader is a card: the
   thirteenth record, its address blank until an ending fills it. The
   Cursor, a brass hand on a pivot, points at one thing at a time. Items:
   the peg, the fork, the moth. The other books lend their things for the
   squares that are taken: the register, the lantern, the atlas. */

import { put, group, bubble, thought, sparkles, sparkle, glow, hand, rings, waves, esc, INK, SERIF } from "../kit.js";

const GRID = "bp/set_grid";
const FIELD = "bp/set_field";
const DREAM = "bp/set_dream";

const CHALK = "#e6f2ff";
const CYAN = "#9fd4ff";
const RED = "#e2574c";
const GOLD = "#ffe9a8";
const MONO = "ui-monospace, Consolas, monospace";
// The four stories' accents, then the blueprint's own.
const STORY = ["#d9b46a", "#8fe6d2", "#7cc7ff", "#e0896f"];
const n = (v) => (Math.round(v * 100) / 100).toString();

/* ------------------------------------------------------------ the card */

/* You: the thirteenth record. o.addr fills the address, o.sid stamps the
   name, o.blink makes the blank address blink. */
function card(x, y, o = {}) {
  const header = o.addr
    ? `<text x="-19.5" y="-58.4" font-family="${MONO}" font-size="6.4" font-weight="700" fill="#1d4f86"${o.addr.length > 11 ? ' textLength="39" lengthAdjust="spacingAndGlyphs"' : ""}>${esc(o.addr)}</text>`
    : `<rect class="${o.blink === false ? "" : "bp-blink"}" x="-19.5" y="-65" width="17" height="8.4" rx="1.5" fill="none" stroke="${RED}" stroke-width="1.3" stroke-dasharray="2 2"/>` +
      `<text x="-11" y="-58.6" text-anchor="middle" font-family="${MONO}" font-size="6.2" font-weight="700" fill="${RED}">@?</text>` +
      `<g fill="#8a7a64"><rect x="1" y="-63.6" width="7.5" height="2.6" rx="1"/><rect x="10.5" y="-63.6" width="8.5" height="2.6" rx="1"/></g>`;
  const stamp = o.sid
    ? group(`<g transform="rotate(-13)"><rect x="-21" y="-6" width="42" height="12" rx="2" fill="none" stroke="${RED}" stroke-width="1.6"/>` +
        `<text y="3" text-anchor="middle" font-family="${MONO}" font-size="6.6" font-weight="700" fill="${RED}">${esc(o.sid)}</text></g>`, 0, -30,
        { enter: o.sidDelay === undefined ? undefined : "pop", delay: o.sidDelay })
    : "";
  const body = (o.glow ? glow(0, -34, 46, CYAN, { strength: 0.55 }) : "") +
    `<rect x="-23" y="-68" width="46" height="68" rx="5" fill="#f6f1e4" stroke="${INK}" stroke-width="1.8"/>` +
    `<path d="M-23 -54 H23" stroke="${INK}" stroke-width="1.1"/>` + header +
    `<path d="M-16 -44 H14 M-16 -36 H10 M-16 -28 H16 M-16 -20 H6" stroke="#bdb29c" stroke-width="2" stroke-linecap="round"/>` +
    `<text x="0" y="-6.5" text-anchor="middle" font-family="${SERIF}" font-size="9" font-weight="700" fill="${INK}">13</text>` + stamp;
  return group(body, x, y, {
    s: o.s || 1, shadow: o.shadow === false ? 0 : 18, act: o.act === undefined ? "bob" : o.act, phase: o.phase,
    enter: o.enter, delay: o.delay, move: o.move, dur: o.dur, moveDelay: o.moveDelay, rot: o.rot, opacity: o.opacity,
  });
}

/* The items the reader holds, beside the card. */
function carried(c, x, y) {
  const out = [];
  if (c.has("peg")) out.push(put("bp/peg", x - 40, y - 26, { s: 0.6, act: "float" }));
  if (c.has("fork")) out.push(put("bp/fork", x + 40, y - 30, { s: 0.6, act: "float", phase: 0.7 }));
  if (c.has("moth")) out.push(put("bp/moth", x + 12, y - 88, { s: 0.5, act: "float", phase: 1.3, cls: "bp-moth" }));
  return out;
}

/* ---------------------------------------------------------- the cursor */

/* The Cursor on its tripod at (x, y), its hand swinging in to rest on the
   target and settling there. A target to its left turns it round. */
function cursor(x, y, tx, ty, o = {}) {
  const s = o.s || 1;
  const px = x;
  const py = y - 52 * s;
  const phi = Math.atan2(ty - py, tx - px) * 180 / Math.PI;
  const flip = tx < px;
  const aim = flip ? 180 - phi : phi;
  return `<g class="bp-cursor" style="--aim:${n(aim)}deg;--aim-delay:${n(o.delay === undefined ? 0.5 : o.delay)}s">` +
    put("bp/cursor", x, y, { s, flip, shadow: 16, enter: o.enter, delay: o.enterDelay }) + `</g>`;
}

/* ------------------------------------------------------- drawing ink */

const label = (x, y, text, o = {}) =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${o.anchor || "middle"}" font-family="${o.hand ? "'Segoe Print', 'Bradley Hand', cursive" : MONO}" font-size="${o.size || 9}"${o.weight ? ` font-weight="${o.weight}"` : ""} fill="${o.color || CHALK}"${o.opacity !== undefined ? ` fill-opacity="${o.opacity}"` : ""}${o.cls ? ` class="${o.cls}"` : ""}${o.delay ? ` style="animation-delay:${o.delay}s"` : ""}>${esc(text)}</text>`;

/* A line that draws itself, on its own beat. */
const drawn = (d, o = {}) =>
  `<path class="draw-in" pathLength="1" style="animation-delay:${n(o.delay || 0.8)}s${o.dur ? `;animation-duration:${o.dur}s` : ""}" d="${d}" fill="none" stroke="${o.color || CHALK}" stroke-width="${o.width || 2}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}${o.opacity !== undefined ? ` stroke-opacity="${o.opacity}"` : ""}/>`;

/* An arrowhead at (x, y) pointing along angle a (degrees). */
const arrowhead = (x, y, a, color = CHALK, size = 7) =>
  `<path d="M0 0 L${-size} ${n(-size * 0.55)} L${-size} ${n(size * 0.55)}Z" fill="${color}" transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})"/>`;

/* An RFC's binder, small, with its id: where the scene's idea is written. */
function spec(x, y, id, o = {}) {
  const fam = id.split("-")[0];
  const color = { TTDB: "#efe1b4", TTN: CYAN, A32: "#b8e6a0", TTCP: "#f0b4c9", TTG: "#c9b4f0" }[fam] || CHALK;
  const body = `<rect x="-11" y="-38" width="22" height="38" rx="2.5" fill="${color}" stroke="${INK}" stroke-width="1.5"/>` +
    `<rect x="-11" y="-38" width="5" height="38" rx="2" fill="#000" opacity="0.14"/>` +
    `<circle cx="2.5" cy="-8" r="2.6" fill="none" stroke="${INK}" stroke-width="1.2"/>` +
    `<text x="3" y="-30" text-anchor="middle" font-family="${MONO}" font-size="5.2" font-weight="700" fill="${INK}">${esc(fam)}</text>` +
    `<text x="3" y="-21" text-anchor="middle" font-family="${MONO}" font-size="6.4" font-weight="700" fill="${INK}">${esc(id.slice(-4))}</text>` +
    label(0, 11, id, { size: 7.5, opacity: 0.85 });
  return group(body, x, y, { enter: "up", delay: o.delay === undefined ? 0.3 : o.delay, shadow: 12 });
}

/* A rubber stamp, pressed on its own beat. */
const stampMark = (x, y, text, o = {}) => {
  const size = o.size || 10;
  const w = text.length * size * 0.62 + 8;
  const h = size + 5;
  return group(
    `<g transform="rotate(${o.rot === undefined ? -10 : o.rot})"><rect x="${n(-w / 2)}" y="${n(-h / 2)}" width="${n(w)}" height="${n(h)}" rx="2" fill="#123659" fill-opacity="0.55" stroke="${o.color || RED}" stroke-width="1.6"/>` +
    `<text y="${n(size * 0.36)}" text-anchor="middle" font-family="${MONO}" font-size="${size}" font-weight="700" fill="${o.color || RED}">${esc(text)}</text></g>`,
    x, y, { enter: "pop", delay: o.delay === undefined ? 1 : o.delay });
};

/* ---------------------------------------------------------- the globe */

/* A drafted globe: outline, parallels, meridians turned by o.turn degrees,
   and dots { lat, lon, color, r, glyph }. */
function globe(cx, cy, r, o = {}) {
  const turn = o.turn || 0;
  const color = o.color || CHALK;
  let lines = `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${o.fill || "#0f2c4d"}" fill-opacity="${o.fillOpacity === undefined ? 0.88 : o.fillOpacity}" stroke="${color}" stroke-width="1.8"/>`;
  for (const lat of [-60, -30, 0, 30, 60]) {
    const y = cy - r * Math.sin(lat * Math.PI / 180);
    const hw = r * Math.cos(lat * Math.PI / 180);
    lines += `<path d="M${n(cx - hw)} ${n(y)} H${n(cx + hw)}" stroke="${color}" stroke-opacity="${lat === 0 ? 0.6 : 0.3}" stroke-width="${lat === 0 ? 1.3 : 1}"/>`;
  }
  for (let lon = -90; lon < 90; lon += 30) {
    const a = ((lon + turn) % 180 + 180) % 180 - 90;
    const rx = Math.abs(r * Math.sin(a * Math.PI / 180));
    lines += rx < 0.5
      ? `<path d="M${n(cx)} ${n(cy - r)} V${n(cy + r)}" stroke="${color}" stroke-opacity="0.32" stroke-width="1"/>`
      : `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(r)}" fill="none" stroke="${color}" stroke-opacity="0.32" stroke-width="1"/>`;
  }
  const dots = (o.dots || []).map((d) => {
    const p = project(cx, cy, r, d.lat, d.lon, turn);
    if (!p.front) return "";
    const rr = d.r || 6;
    return `<g transform="translate(${n(p.x)} ${n(p.y)})"${d.delay !== undefined ? ` class="enter enter-pop" style="animation-delay:${d.delay}s"` : ""}>` +
      `<circle r="${rr}" fill="${d.fill || "#0f2c4d"}" stroke="${d.color || CHALK}" stroke-width="1.5"/>` +
      (d.glyph ? `<text y="${n(rr * 0.42)}" text-anchor="middle" font-family="'Segoe UI Symbol', 'Noto Sans Symbols 2', Georgia, serif" font-size="${n(rr * 1.15)}" fill="${d.color || CHALK}">${esc(d.glyph)}&#xFE0E;</text>` : "") +
      `</g>`;
  }).join("");
  return `<g class="bp-globe">${lines}${dots}</g>`;
}

function project(cx, cy, r, lat, lon, turn = 0) {
  const la = lat * Math.PI / 180;
  const lo = (lon + turn) * Math.PI / 180;
  return { x: cx + r * Math.cos(la) * Math.sin(lo), y: cy - r * Math.sin(la), front: Math.cos(la) * Math.cos(lo) > 0 };
}

/* A walk on the globe, as a path through lat/lon points. */
function globePath(cx, cy, r, pts, turn = 0) {
  return pts.map(([lat, lon], i) => {
    const p = project(cx, cy, r, lat, lon, turn);
    return `${i ? "L" : "M"}${n(p.x)} ${n(p.y)}`;
  }).join(" ");
}

/* --------------------------------------------------- the story's shape */

/* Lane 0 to a choice, three lanes out, lane 9 home: the path every story
   here walks, in one colour, offset a little so five can lie together. */
function shape(x0, y0, w, h, color, o = {}) {
  const dx = o.dx || 0;
  const dy = o.dy || 0;
  const X = (u) => n(x0 + u * w + dx);
  const Y = (v) => n(y0 + v * h + dy);
  // u along, v down; the trunk at v = 0.5, lanes at 0.15 / 0.5 / 0.85.
  const trunk = `M${X(0)} ${Y(0.5)} H${X(0.42)}`;
  const lanes = [0.15, 0.5, 0.85].map((v) => `M${X(0.42)} ${Y(0.5)} C${X(0.5)} ${Y(0.5)} ${X(0.5)} ${Y(v)} ${X(0.58)} ${Y(v)} H${X(0.82)} C${X(0.88)} ${Y(v)} ${X(0.88)} ${Y(0.5)} ${X(0.94)} ${Y(0.5)}`);
  const home = `M${X(0.94)} ${Y(0.5)} C${X(1.04)} ${Y(0.5)} ${X(1.04)} ${Y(1.08)} ${X(0.5)} ${Y(1.08)} C${X(-0.04)} ${Y(1.08)} ${X(-0.06)} ${Y(0.5)} ${X(0)} ${Y(0.5)}`;
  const d = [trunk, ...lanes, home].join(" ");
  const delay = o.delay || 0;
  let dots = "";
  for (let i = 0; i < 7; i += 1) dots += `<circle cx="${X(i * 0.07)}" cy="${Y(0.5)}" r="${i === 6 ? 4.2 : 2.6}" fill="${color}"/>`;
  [0.15, 0.5, 0.85].forEach((v) => { for (let i = 0; i < 5; i += 1) dots += `<circle cx="${X(0.58 + i * 0.06)}" cy="${Y(v)}" r="${i === 4 ? 3.6 : 2.4}" fill="${color}"/>`; });
  dots += `<circle cx="${X(0.94)}" cy="${Y(0.5)}" r="4" fill="${color}"/>`;
  return `<g opacity="${o.opacity === undefined ? 0.9 : o.opacity}">` +
    `<path class="draw-in" pathLength="1" style="animation-delay:${n(delay)}s;animation-duration:2.2s" d="${d}" fill="none" stroke="${color}" stroke-width="${o.width || 2.2}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<g class="enter enter-fade" style="animation-delay:${n(delay + 1.6)}s">${dots}</g></g>`;
}

/* The five shapes together, the blueprint's last and brightest. */
function shapes(x0, y0, w, h, delay = 0.4) {
  return STORY.map((color, i) => shape(x0, y0, w, h, color, { dx: (i - 2) * 2.4, dy: (i - 2) * 2.4, delay: delay + i * 0.5, opacity: 0.8 })).join("") +
    shape(x0, y0, w, h, CYAN, { delay: delay + 2.2, width: 2.6, opacity: 1 });
}

/* -------------------------------------------------------- the squares */

const STAIR = [[180, 236], [230, 186], [280, 136], [330, 86]];
const STAIR_IDS = ["@LAT0LON1", "@LAT10LON2", "@LAT20LON3", "@LAT30LON4"];
const STAIR_ART = [["hf/register", 0.62, 14], ["tt/lantern", 0.62, 18], ["ms/atlas", 0.26, 8]];

/* One square of the grid, centred at (x, y). o.solid draws it in ink,
   o.lit glows it. */
function square(x, y, o = {}) {
  const s = o.size || 46;
  const h = s / 2;
  const stroke = o.lit ? GOLD : CHALK;
  return `<g${o.cls ? ` class="${o.cls}"` : ""}>` +
    (o.lit ? glow(x, y, s, GOLD, { strength: 0.35 }) : "") +
    `<rect x="${n(x - h)}" y="${n(y - h)}" width="${s}" height="${s}" rx="2" fill="${o.solid ? "#123659" : "none"}" fill-opacity="0.7" stroke="${stroke}" stroke-width="${o.solid ? 1.8 : 1.3}"${o.solid ? "" : ' stroke-dasharray="4 4"'} stroke-opacity="${o.faint ? 0.35 : 0.85}"/>` +
    (o.id ? label(x, y + h + 11, o.id, { size: 7.5, opacity: o.faint ? 0.45 : 0.8 }) : "") +
    `</g>`;
}

/* The stair north-east from the first square: each taken square holds
   another story's thing; the fourth is empty until the reader steps in. */
function stair(o = {}) {
  const out = [];
  STAIR.forEach(([x, y], i) => {
    const taken = i < 3;
    const shown = o.upTo === undefined || i <= o.upTo;
    out.push(square(x, y, { solid: taken && shown, faint: !shown, id: STAIR_IDS[i], lit: o.lit === i }));
    if (taken && shown) {
      const [name, s, dy] = STAIR_ART[i];
      out.push(put(name, x, y + dy, { s, act: "still" }));
      if (o.stamps) out.push(stampMark(x, y - 15, "TAKEN", { delay: o.stamps[i], size: 6.5, rot: -8 }));
    }
  });
  return out;
}

/* ------------------------------------------------------------ the band */

const BAND = [
  { key: "ford", x: 128, color: STORY[0], beat: 0.414 },
  { key: "field", x: 228, color: STORY[1], beat: 0.393 },
  { key: "sea", x: 432, color: STORY[2], beat: 0.407 },
  { key: "loom", x: 532, color: STORY[3], beat: 0.388 },
];

/* A node at (x, y). Its LED blinks at its own beat; `sync` puts it on the
   conductor's. Chip, the song under this lane, keeps 150 a minute: 0.4 s. */
function node(x, y, color, o = {}) {
  const beat = o.sync ? 0.4 : o.beat || 0.4;
  const ph = o.sync ? 0 : o.ph || 0;
  return `<g class="bp-band" style="--beat:${beat}s;--led-ph:${-ph}s">` +
    put("bp/node", x, y, { s: o.s || 1.3, color, shadow: 15, act: o.act || "bob", phase: o.phase || ph * 3, enter: o.enter, delay: o.delay }) + `</g>`;
}

function conductor(x, y, o = {}) {
  return `<g class="bp-band" style="--beat:0.4s;--led-ph:0s">` +
    put("bp/conductor", x, y, { s: o.s || 1.3, shadow: 20, act: o.act || "still", enter: o.enter, delay: o.delay }) + `</g>`;
}

function band(o = {}) {
  return BAND.map((b, i) => node(b.x, (i % 3 ? 258 : 266), b.color, { beat: b.beat, ph: i * 0.13, sync: o.sync, enter: o.enter, delay: o.enter ? 0.2 + i * 0.3 : undefined }));
}

/* A spring from (x1, y1) to (x2, y2): a zigzag that rings when let go. */
function spring(x1, y1, x2, y2, o = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1);
  const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const turns = Math.max(4, Math.round(L / 12));
  let d = `M0 0 L${n(L * 0.12)} 0`;
  for (let i = 0; i < turns; i += 1) {
    const u = 0.12 + (i + 0.5) * (0.76 / turns);
    d += ` L${n(L * u)} ${i % 2 ? 5 : -5}`;
  }
  d += ` L${n(L * 0.88)} 0 L${n(L)} 0`;
  return `<g transform="translate(${n(x1)} ${n(y1)}) rotate(${n(a)})"><g${o.still ? "" : ` class="bp-spring" style="--d:${n(o.delay || 0.6)}s"`}><path d="${d}" fill="none" stroke="${o.color || CYAN}" stroke-width="1.6" stroke-linejoin="round" stroke-opacity="${o.opacity || 0.8}"/></g></g>`;
}

/* A compass rose; o.lost spins it with a question where north should be. */
function rose(x, y, r, o = {}) {
  const body = `<circle r="${r}" fill="#0f2240" fill-opacity="0.6" stroke="${CHALK}" stroke-width="1.3"/>` +
    `<path d="M0 ${-r * 1.25} L${r * 0.22} 0 L0 ${r * 1.25} L${-r * 0.22} 0Z" fill="${CHALK}" fill-opacity="0.85"/>` +
    `<path d="M${-r * 1.25} 0 L0 ${r * 0.18} L${r * 1.25} 0 L0 ${-r * 0.18}Z" fill="${CHALK}" fill-opacity="0.45"/>` +
    `<text y="${n(-r * 1.4)}" text-anchor="middle" font-family="${SERIF}" font-size="${n(r * 0.6)}" font-weight="700" fill="${o.lost ? RED : GOLD}">${o.lost ? "?" : "N"}</text>`;
  return group(body, x, y, { act: o.lost ? "spin" : undefined, speed: o.lost ? 9 : undefined });
}

/* ------------------------------------------------------- the dreaming */

/* Walks on the globe that keep coming back to one place: comets along
   paths, all bending toward (lat, lon). */
function walks(cx, cy, r, toLat, toLon, count = 7) {
  let out = "";
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let i = 0; i < count; i += 1) {
    const pts = [];
    let lat = -50 + rnd() * 100;
    let lon = -70 + rnd() * 140;
    for (let k = 0; k < 7; k += 1) {
      pts.push([lat, lon]);
      lat += (toLat - lat) * 0.38 + (rnd() - 0.5) * 18;
      lon += (toLon - lon) * 0.38 + (rnd() - 0.5) * 18;
    }
    pts.push([toLat, toLon]);
    const d = globePath(cx, cy, r, pts);
    out += `<path d="${d}" fill="none" stroke="#d8ccff" stroke-opacity="0.18" stroke-width="1" stroke-dasharray="2 3"/>` +
      `<path class="bp-walk" pathLength="1" style="animation-delay:${n(-i * 0.47)}s" d="${d}" fill="none" stroke="#fff4c8" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  return out;
}

/* The reader asleep: the card on its side, breathing, with z's rising. */
function sleeper(x, y, o = {}) {
  return card(x, y, { rot: -90, act: "bob", s: o.s || 0.9, shadow: false, blink: false }) +
    ["z", "z", "Z"].map((z, i) => `<text class="num-rise" x="${n(x + 30 + i * 12)}" y="${n(y - 40 - i * 6)}" font-family="'Segoe Print', cursive" font-size="${13 + i * 3}" fill="#e8dcff" style="animation-delay:${i * 0.9}s">${z}</text>`).join("");
}

/* A sun coming up, with a check once it has. */
function morning(x, y, i) {
  const d = 0.6 + i * 1.4;
  const rays = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
    const a = k * Math.PI / 4;
    return `<line x1="${n(Math.cos(a) * 12)}" y1="${n(Math.sin(a) * 12)}" x2="${n(Math.cos(a) * 17)}" y2="${n(Math.sin(a) * 17)}"/>`;
  }).join("");
  return group(`<g stroke="#ffd45c" stroke-width="2.2" stroke-linecap="round">${rays}</g><circle r="9.5" fill="#ffd45c" stroke="${INK}" stroke-width="1.5"/>`, x, y, { enter: "up", delay: d }) +
    group(`<path d="M-5 0 L-1 4 L6 -5" fill="none" stroke="#8fe6d2" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`, x + 16, y + 16, { enter: "pop", delay: d + 0.8 });
}

/* ================================================================ steps */

export const blueprint = {
  tokens: ["peg", "fork", "moth"],
  accent: CYAN,
  ground: "#0d2340",
  steps: {
    /* ---------------------------------------------------------- trunk */
    LAT0LON1: (c) => {
      // Twelve tokens, each in its place; the four stories' glyphs.
      const tokens = [["✂", 0], ["✒", 0], ["❘", 0], ["✦", 1], ["✺", 1], ["✎", 1], ["⚱", 2], ["☼", 2], ["◯", 2], ["〰", 3], ["∞", 3], ["▥", 3]];
      const dots = tokens.map(([glyph, k], i) => ({ lat: -48 + (i % 4) * 30 + (k % 2) * 8, lon: -66 + Math.floor(i / 4) * 44 + (i % 2) * 10, color: STORY[k], glyph, r: 8, delay: 0.5 + i * 0.18 }));
      return {
        set: GRID,
        body: [
          globe(430, 158, 96, { dots }),
          c.all
            ? card(190, 270, { addr: "@LAT30LON4", sid: "sid:9c41e07b", glow: true })
            : card(190, 270, { s: 1.15 }),
          ...carried(c, 190, 270),
        ],
        over: [
          label(430, 274, "twelve tokens, twelve places", { size: 9, opacity: 0.85 }),
          ...(c.all ? [sparkle(150, 170, 7), sparkle(232, 160, 6, "#fff4c8", 0.6)] : [thought(204, 186, `<text y="8" text-anchor="middle" font-family="${MONO}" font-size="20" font-weight="700" fill="${RED}">@?</text>`, { r: 22, delay: 1.4 })]),
        ],
      };
    },
    LAT0LON2: () => {
      // The first line: four fields, two of them blank.
      const y = 104;
      const field = (x, w, text, blank, note, d) =>
        `<rect x="${x}" y="${y - 15}" width="${w}" height="22" rx="3" fill="${blank ? "none" : "#0f2c4d"}" stroke="${blank ? RED : CHALK}" stroke-width="1.5"${blank ? ' stroke-dasharray="4 3" class="bp-blink"' : ""}/>` +
        label(x + w / 2, y + 0.5, text, { size: 10.5, weight: 700, color: blank ? RED : CHALK }) +
        label(x + w / 2, y + 26, note, { hand: true, size: 11, color: blank ? "#ffb3aa" : CHALK, cls: "enter enter-fade", delay: d });
      return {
        set: GRID,
        body: [
          `<g class="enter enter-down" style="animation-delay:0.3s">` +
            field(66, 70, "@ ?", true, "where", 1.2) + label(146, y, "|", { size: 14 }) +
            field(156, 138, "created:1797552000", false, "made", 1.8) + label(304, y, "|", { size: 14 }) +
            field(314, 138, "updated:1797552000", false, "changed", 2.4) + label(462, y, "|", { size: 14 }) +
            field(472, 104, "relates: ?", true, "points at", 3) + `</g>`,
          card(320, 270, { s: 1.15 }),
          spec(560, 270, "TTDB-RFC-0001", { delay: 3.6 }),
        ],
        over: [drawn(`M320 186 L320 156`, { delay: 3.4, color: CHALK, width: 1.6, dash: "3 3" })],
      };
    },
    LAT0LON3: () => ({
      set: GRID,
      body: [
        `<g class="enter enter-fade" style="animation-delay:1.6s"><rect x="${n(176)}" y="${n(186)}" width="88" height="98" rx="4" fill="none" stroke="${GOLD}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
          label(220, 180, "selected", { size: 8.5, color: GOLD }) + `</g>`,
        card(220, 272, { s: 1.15 }),
        cursor(470, 280, 246, 226, { s: 1.7, delay: 0.4 }),
        spec(574, 132, "TTDB-RFC-0002", { delay: 0.2 }),
      ],
      over: [
        group(`<rect x="-176" y="-20" width="352" height="34" rx="6" fill="#f6f1e4" stroke="${INK}" stroke-width="1.8"/>` +
          `<text x="-164" y="-5" font-family="${MONO}" font-size="8" fill="#7a6a58">preview</text>` +
          `<text x="0" y="8" text-anchor="middle" font-family="'Segoe Print', 'Bradley Hand', cursive" font-size="13" font-weight="700" fill="${INK}">new, unplaced, unrelated, half sure of everything</text>`,
          300, 84, { enter: "pop", delay: 2.4 }),
        group(`<text text-anchor="middle" font-family="${MONO}" font-size="9" fill="${GOLD}">conf 128 of 255</text>`, 220, 156, { enter: "fade", delay: 3.4 }),
      ],
    }),
    LAT0LON4: () => ({
      set: GRID,
      body: [
        globe(320, 158, 118, { fillOpacity: 0.8 }),
        shapes(170, 96, 300, 110),
      ],
      over: [
        label(150, 152, "lane 0", { anchor: "end", size: 8.5 }),
        label(490, 114, "lane 1", { anchor: "start", size: 8.5, opacity: 0.85 }),
        label(490, 152, "lane 2", { anchor: "start", size: 8.5, opacity: 0.85 }),
        label(490, 190, "lane 3", { anchor: "start", size: 8.5, opacity: 0.85 }),
        label(320, 236, "lane 9: home", { size: 8.5, opacity: 0.85 }),
        label(296, 140, "choice", { size: 8, color: GOLD }),
        hand(320, 286, "different words, one shape", { anchor: "middle", size: 15, color: CHALK }),
      ],
    }),
    LAT0LON5: () => {
      const tile = (x, title, conf, sal, d) => {
        const eps = Math.round(sal * (255 - conf) / 255);
        const hot = eps > 50;
        return group((hot ? glow(0, 0, 70, "#ff8a5a", { strength: 0.6 }) : "") +
          `<rect x="-58" y="-44" width="116" height="88" rx="6" fill="#f6f1e4" stroke="${hot ? "#ff8a5a" : INK}" stroke-width="${hot ? 2.6 : 1.8}"/>` +
          `<text y="-26" text-anchor="middle" font-family="${MONO}" font-size="9.5" font-weight="700" fill="${INK}">${esc(title)}</text>` +
          `<text x="-48" y="-8" font-family="${MONO}" font-size="8.5" fill="#5a4a38">[ew]</text>` +
          `<text x="-48" y="6" font-family="${MONO}" font-size="8.5" fill="#2b2019">conf ${conf}  rev 0</text>` +
          `<text x="-48" y="19" font-family="${MONO}" font-size="8.5" fill="#2b2019">sal ${sal}  touched</text>` +
          `<text x="0" y="37" text-anchor="middle" font-family="${MONO}" font-size="10" font-weight="700" fill="${hot ? "#c2410c" : "#5a4a38"}">EPS ${eps}</text>`,
          x, 142, { enter: "pop", delay: d, act: hot ? "shiver" : undefined });
      };
      return {
        set: GRID,
        body: [
          tile(150, "TTDB-RFC-0001", 230, 4, 0.5),
          tile(290, "TTDB-RFC-0011", 110, 9, 1),
          tile(430, "TTN-RFC-0011", 70, 200, 1.5),
          cursor(560, 284, 470, 150, { s: 1.4, delay: 2.4 }),
          card(110, 276, { s: 0.85 }),
        ],
        over: [
          group(`<text text-anchor="middle" font-family="${MONO}" font-size="12" font-weight="700" fill="${GOLD}">EPS = sal × (255 − conf) / 255</text>`, 290, 72, { enter: "fade", delay: 0.2 }),
          label(290, 214, "asked most, understood least: the Cursor goes there first", { hand: true, size: 11, cls: "enter enter-fade", delay: 3.4 }),
        ],
      };
    },
    LAT0LON6: () => ({
      set: GRID,
      body: [
        globe(170, 140, 64, { dots: [{ lat: 20, lon: -10, color: GOLD, r: 5 }] }),
        globe(470, 140, 64, { turn: 38, dots: [{ lat: 20, lon: -10, color: GOLD, r: 5 }] }),
        drawn("M244 120 C300 70 340 70 396 120", { delay: 1.4, color: GOLD, width: 3 }),
        `<g class="enter enter-fade" style="animation-delay:2.4s">${arrowhead(396, 120, 42, GOLD, 10)}</g>`,
        card(320, 272, { s: 1.05 }),
      ],
      over: [
        label(170, 224, "before", { hand: true, size: 13 }),
        label(470, 224, "after", { hand: true, size: 13 }),
        group(`<text text-anchor="middle" font-family="'Segoe Print', 'Bradley Hand', cursive" font-size="14" font-weight="700" fill="${GOLD}">the datum</text>`, 320, 66, { enter: "pop", delay: 2.6 }),
        spec(584, 270, "TTDB-RFC-0006", { delay: 3.2 }),
      ],
    }),
    LAT0LON7: (c) => {
      const open = c.tokens.some((t) => c.has(t));
      const board = (y, rot, text, glyph, dim) => {
        const L = text.length * 7.4 + 40;
        return `<g transform="translate(0 ${y}) rotate(${rot})"${dim ? ' opacity="0.45"' : ""}>` +
          `<path d="M-4 -12 H${n(L)} L${n(L + 14)} 0 L${n(L)} 12 H-4Z" fill="#f6f1e4" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>` +
          `<text x="8" y="4.5" font-family="'Segoe Print', 'Bradley Hand', cursive" font-size="11" font-weight="700" fill="${INK}">${esc(text)}</text>` +
          (dim
            ? `<g transform="translate(${n(L - 9)} -3)"><rect x="-6" y="-1" width="12" height="9" rx="1.5" fill="#6d7f86"/><path d="M-3.5 -1 v-3 a3.5 3.5 0 0 1 7 0 v3" fill="none" stroke="#6d7f86" stroke-width="1.8"/></g>`
            : `<text x="${n(L - 3)}" y="5" text-anchor="end" font-family="'Segoe UI Symbol', Georgia, serif" font-size="13" fill="#1d4f86">${esc(glyph)}&#xFE0E;</text>`) + `</g>`;
      };
      return {
        set: GRID,
        body: [
          `<g transform="translate(376 0)"><path d="M0 262 V96" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M0 262 V96" stroke="#8a6a3a" stroke-width="4.5" stroke-linecap="round"/>` +
            board(124, -9, "the next free square", "⊹", false) + board(162, 0, "ask the neighbours", "♩", false) + board(204, 12, "sleep on it", "☾", !open) + `</g>`,
          card(250, 272, { s: 1.15 }),
          ...carried(c, 250, 272),
        ],
        over: [thought(266, 188, `<text y="9" text-anchor="middle" font-family="${SERIF}" font-size="24" font-weight="700" fill="${INK}">?</text>`, { r: 20, delay: 1 })],
      };
    },

    /* ------------------------------------- branch a: the next free square */
    LAT1LON1: () => ({
      set: GRID,
      body: [
        ...stair({ upTo: 0, stamps: [1.6] }),
        card(112, 266, { act: "shiver", enter: "l", delay: 0.2 }),
      ],
      over: [
        bubble(124, 186, "This one?", { delay: 0.9, size: 12 }),
        label(470, 120, "the register of Hollow Ford", { hand: true, size: 12, cls: "enter enter-fade", delay: 2.2 }),
        label(470, 140, "got here first", { hand: true, size: 12, cls: "enter enter-fade", delay: 2.6 }),
        drawn("M410 132 C330 150 260 180 212 222", { delay: 2.4, width: 1.4, dash: "3 4", opacity: 0.7 }),
        spec(560, 270, "TTDB-RFC-0004", { delay: 3 }),
      ],
    }),
    LAT1LON2: () => ({
      set: GRID,
      body: [
        ...stair({ stamps: [0.6, 2, 3.4] }),
        drawn("M150 262 L180 236 L230 186 L280 136 L330 86", { delay: 0.4, dur: 4.6, color: GOLD, width: 1.6, dash: "4 4", opacity: 0.8 }),
        card(150, 284, { s: 0.62, move: [180, -180], dur: 5, moveDelay: 0.6, act: "hop" }),
        `<g class="enter enter-fade" style="animation-delay:5.6s">${sparkles(330, 70, 5, 26)}</g>`,
      ],
      over: [
        label(470, 160, "one up, one along", { hand: true, size: 14, cls: "enter enter-fade", delay: 0.8 }),
        label(470, 182, "southeast_step: on this globe, north-east", { size: 8, opacity: 0.75, cls: "enter enter-fade", delay: 1.6 }),
        spec(560, 270, "TTDB-RFC-0004", { delay: 2.4 }),
      ],
    }),
    LAT1LON3: () => ({
      set: GRID,
      body: [
        square(200, 196, { solid: true, size: 92, id: "@LAT30LON4", lit: true }),
        card(200, 238, { addr: "@LAT30LON4", act: "still" }),
        card(430, 270, { addr: "@LAT40LON5", s: 0.9, enter: "r", delay: 1.2 }),
        drawn("M400 220 C360 180 300 170 252 184", { delay: 2.2, color: GOLD, width: 2.4 }),
        `<g class="enter enter-fade" style="animation-delay:3.2s">${arrowhead(252, 184, 164, GOLD, 9)}</g>`,
        // No rubbing out: an eraser, crossed through.
        group(`<rect x="-20" y="-9" width="40" height="18" rx="3" fill="#f0b4c9" stroke="${INK}" stroke-width="1.6"/><rect x="6" y="-9" width="14" height="18" rx="2" fill="#7cc7ff" stroke="${INK}" stroke-width="1.6"/>` +
          `<path d="M-26 -16 L26 16 M26 -16 L-26 16" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`, 540, 110, { enter: "pop", delay: 3.6 }),
      ],
      over: [
        group(`<text text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="${GOLD}">revises@LAT30LON4</text>`, 330, 150, { enter: "pop", delay: 2.8 }),
        label(200, 270, "never moved", { hand: true, size: 12 }),
        spec(560, 270, "TTDB-RFC-0004", { delay: 0.3 }),
      ],
    }),
    LAT1LON4: () => ({
      set: GRID,
      body: [
        card(210, 272, { addr: "@LAT30LON4", sid: "sid:9c41e07b", sidDelay: 1.2, s: 1.5 }),
        globe(470, 150, 62),
        card(470, 186, { sid: "sid:9c41e07b", s: 0.8, opacity: 0.75, blink: false, act: "float", enter: "fade", delay: 2.6 }),
        drawn("M262 200 C330 160 380 150 420 160", { delay: 2.6, width: 1.6, dash: "4 4" }),
      ],
      over: [
        label(110, 190, "the name", { hand: true, size: 13, color: "#ffb3aa", cls: "enter enter-fade", delay: 1.8 }),
        drawn("M138 196 L178 214", { delay: 1.9, color: "#ffb3aa", width: 1.4 }),
        label(110, 150, "the place", { hand: true, size: 13, cls: "enter enter-fade", delay: 0.6 }),
        drawn("M140 156 L176 176", { delay: 0.7, width: 1.4 }),
        label(470, 236, "the name goes with you;", { hand: true, size: 11, cls: "enter enter-fade", delay: 3.4 }),
        label(470, 252, "the square might not", { hand: true, size: 11, cls: "enter enter-fade", delay: 3.8 }),
        spec(574, 270, "TTDB-RFC-0010", { delay: 0.3 }),
      ],
    }),
    LAT1LON5: (c) => ({
      set: GRID,
      body: [
        ...stair({ lit: 3 }),
        card(330, 112, { addr: "@LAT30LON4", s: 0.62, glow: true }),
        put("bp/peg", 470, 150, { s: 2.2, act: "float", enter: "pop", delay: 0.8 }),
      ],
      over: [
        `<g class="enter enter-fade" style="animation-delay:1.4s">${sparkles(470, 140, 6, 50)}</g>`,
        hand(470, 236, "the thirteenth record", { anchor: "middle", size: 14, color: GOLD }),
        hand(470, 256, "found", { anchor: "middle", size: 13, color: CHALK }),
        ...(c.all ? [sparkle(560, 70, 8), sparkle(80, 80, 7, "#fff4c8", 0.5)] : []),
      ],
    }),

    /* ------------------------------------------ branch b: the neighbours */
    LAT2LON1: () => ({
      set: FIELD,
      body: [
        ...band({ enter: true }),
        conductor(330, 262, { enter: "up", delay: 0.1 }),
        card(62, 274, { s: 0.78, enter: "l", delay: 1.4 }),
        `<g class="bp-glance">${BAND.map((b) => `<path d="M${b.x} 214 Q${(b.x + 330) / 2} 170 330 196" fill="none" stroke="${GOLD}" stroke-width="1.2" stroke-dasharray="3 4"/>`).join("")}</g>`,
      ],
      over: [
        hand(330, 110, "share the tempo,", { anchor: "middle", size: 15, color: CHALK }),
        hand(330, 132, "glance at the conductor", { anchor: "middle", size: 15, color: GOLD }),
        label(330, 154, "the wire carries the chart, never the click", { size: 8, opacity: 0.75 }),
        spec(574, 112, "TTN-RFC-0010", { delay: 2 }),
      ],
    }),
    LAT2LON2: () => ({
      set: FIELD,
      body: [
        node(110, 266, STORY[0], { beat: 0.414 }),
        node(220, 258, STORY[1], { beat: 0.393, ph: 0.13 }),
        node(440, 258, STORY[2], { beat: 0.407, ph: 0.26 }),
        node(550, 266, STORY[3], { beat: 0.388, ph: 0.39 }),
        card(330, 274, { s: 1 }),
        drawn("M248 238 Q290 226 306 236", { delay: 4.4, color: GOLD, width: 2.2 }),
      ],
      over: [
        bubble(112, 200, "bell at noon", { size: 11, delay: 0.6 }),
        bubble(224, 194, "beep! wind! bell!", { size: 11, delay: 1.4 }),
        bubble(440, 194, "wind, gulls", { size: 11, delay: 2.2, left: true }),
        bubble(552, 200, "wind, shuttle", { size: 11, delay: 3, left: true }),
        thought(338, 170, `<text y="4" text-anchor="middle" font-family="'Segoe Print', cursive" font-size="10.5" font-weight="700" fill="${INK}">wind · bell · beep</text>`, { r: 46, delay: 3.6 }),
        spec(574, 112, "TTN-RFC-0011", { delay: 0.3 }),
      ],
    }),
    LAT2LON3: () => {
      const P = { ford: [190, 116], field: [250, 222], sea: [420, 222], loom: [462, 110] };
      const you = [330, 168];
      const links = [["ford", "field"], ["field", "sea"], ["field", "loom"], ["sea", "loom"], ["ford", "loom"]];
      return {
        set: FIELD,
        body: [
          `<g class="bp-adrift">` +
            Object.values(P).map(([x, y], i) => spring(you[0], you[1], x, y, { delay: 0.4 + i * 0.25, color: i === 1 ? GOLD : CYAN })).join("") +
            links.map(([a, b], i) => spring(P[a][0], P[a][1], P[b][0], P[b][1], { delay: 1 + i * 0.2, opacity: 0.4 })).join("") +
            BAND.map((b) => node(P[b.key][0], P[b.key][1] + 18, b.color, { s: 1, beat: b.beat, act: "still" })).join("") +
            card(you[0], you[1] + 30, { s: 0.85, act: "still" }) +
          `</g>`,
          rose(560, 92, 18, { lost: true }),
        ],
        over: [
          hand(330, 282, "a shape, but no north", { anchor: "middle", size: 15, color: CHALK }),
          spec(80, 270, "TTN-RFC-0011", { delay: 0.3 }),
        ],
      };
    },
    LAT2LON4: () => {
      const P = { ford: [190, 136], field: [250, 222], sea: [420, 222], loom: [462, 130] };
      const you = [330, 178];
      return {
        set: FIELD,
        body: [
          `<g class="bp-lock">` +
            Object.values(P).map(([x, y], i) => spring(you[0], you[1], x, y, { still: true, color: i === 1 ? GOLD : CYAN })).join("") +
            BAND.map((b) => node(P[b.key][0], P[b.key][1] + 18, b.color, { s: 1, sync: true, act: "still" })).join("") +
            card(you[0], you[1] + 30, { s: 0.85, glow: true, act: "still" }) +
          `</g>`,
          conductor(330, 98, { s: 1.1 }),
          rings(352, 70, { color: GOLD, reach: 50 }),
          rings(308, 70, { color: GOLD, reach: 50, left: true }),
          rose(560, 92, 18),
        ],
        over: [
          group(`<text text-anchor="middle" font-family="'Segoe Print', cursive" font-size="13" font-weight="700" fill="${GOLD}">here</text>`, 404, 98, { enter: "pop", delay: 0.8 }),
          hand(330, 286, "a place nobody gave you", { anchor: "middle", size: 15, color: CHALK }),
          spec(80, 270, "TTN-RFC-0005", { delay: 1.6 }),
        ],
      };
    },
    LAT2LON5: (c) => ({
      set: FIELD,
      body: [
        ...band({ sync: true }),
        conductor(330, 262),
        card(280, 276, { addr: "@LAT30LON1", s: 0.85, glow: true }),
        put("bp/fork", 280, 150, { s: 2.2, act: "float", enter: "pop", delay: 0.6 }),
        rings(312, 150, { color: CYAN, reach: 70, delay: 1.2 }),
        rings(248, 150, { color: CYAN, reach: 70, left: true, delay: 1.2 }),
      ],
      over: [
        hand(470, 120, "in time,", { anchor: "middle", size: 15, color: CHALK }),
        hand(470, 142, "in place", { anchor: "middle", size: 15, color: GOLD }),
        ...(c.all ? [sparkle(560, 70, 8), sparkle(90, 80, 7, "#fff4c8", 0.5)] : []),
      ],
    }),

    /* -------------------------------------------- branch w: sleep on it */
    LAT3LON1: () => ({
      set: DREAM,
      body: [
        globe(410, 150, 96, { fill: "#1a1347", color: "#d8ccff" }),
        walks(410, 150, 96, 22, 18),
        group(glow(0, 0, 34, "#fff4c8", { strength: 0.7 }) + `<circle r="9" fill="#fff4c8" stroke="${INK}" stroke-width="1.4"/>`,
          project(410, 150, 96, 22, 18).x, project(410, 150, 96, 22, 18).y, { enter: "fade", delay: 3 }),
        sleeper(150, 262),
      ],
      over: [
        group(`<text text-anchor="middle" font-family="${MONO}" font-size="10" font-weight="700" fill="#fff4c8">@BELIEF:</text>`, 452, 108, { enter: "pop", delay: 3.6 }),
        label(410, 270, "a hundred walks, twenty steps each", { size: 8.5, color: "#d8ccff" }),
        spec(574, 112, "TTDB-RFC-0007", { delay: 0.3 }),
      ],
    }),
    LAT3LON2: () => {
      const cell = 40;
      const out = [];
      for (let r = 0; r < 3; r += 1) {
        for (let k = 0; k < 9; k += 1) {
          const x = 120 + k * cell;
          const y = 78 + r * cell;
          const written = k < 4 - (r % 2);
          out.push(`<rect x="${x}" y="${y}" width="${cell - 4}" height="${cell - 4}" rx="2" fill="${written ? "#2c2163" : "none"}" stroke="#d8ccff" stroke-width="${written ? 1.6 : 1.1}"${written ? "" : ' stroke-dasharray="3 4"'} stroke-opacity="${written ? 0.9 : 0.5}"/>`);
          if (written) out.push(`<path d="M${x + 7} ${y + 12} h20 M${x + 7} ${y + 19} h14 M${x + 7} ${y + 26} h17" stroke="#d8ccff" stroke-width="1.6" stroke-opacity="0.6" stroke-linecap="round"/>`);
        }
      }
      // The dream's guesses, each marked as one.
      const guesses = [[4, 0], [5, 1], [6, 0], [7, 2], [5, 2]].map(([k, r], i) => {
        const x = 120 + k * cell + 18;
        const y = 78 + r * cell + 18;
        return group(`<rect x="-15" y="-15" width="30" height="30" rx="2" fill="#d8ccff" fill-opacity="0.12" stroke="#fff4c8" stroke-width="1.2" stroke-dasharray="2 2"/>` +
          `<text y="3" text-anchor="middle" font-family="${MONO}" font-size="5.6" font-weight="700" fill="#fff4c8">projected</text>`, x, y, { enter: "fade", delay: 1 + i * 0.7, act: "float", phase: i * 0.4 });
      });
      return {
        set: DREAM,
        back: [waves({ paint: "night", rows: [3] })[3] || ""],
        body: [...out, ...guesses, sleeper(96, 258, { s: 0.75 })],
        over: [
          label(196, 214, "written", { hand: true, size: 12, color: "#d8ccff" }),
          label(420, 214, "nobody has written here", { hand: true, size: 12, color: "#fff4c8" }),
          spec(574, 270, "TTDB-RFC-0007", { delay: 0.3 }),
        ],
      };
    },
    LAT3LON3: () => {
      // The same number of unknowns, in a different shape: a counter-story.
      const cols = 7;
      const rows = 4;
      const size = 26;
      const x0 = 229;
      const y0 = 76;
      const A = new Set(["0,0", "1,0", "0,1", "1,1", "2,1", "0,2", "1,2"]);
      const B = new Set(["5,0", "3,1", "6,1", "2,2", "4,3", "6,3", "0,3"]);
      let cells = "";
      for (let r = 0; r < rows; r += 1) {
        for (let k = 0; k < cols; k += 1) {
          const x = x0 + k * size;
          const y = y0 + r * size;
          const key = `${k},${r}`;
          cells += `<rect x="${x}" y="${y}" width="${size - 3}" height="${size - 3}" rx="2" fill="none" stroke="#d8ccff" stroke-opacity="0.4"/>`;
          if (A.has(key)) cells += `<rect class="bp-from" x="${x}" y="${y}" width="${size - 3}" height="${size - 3}" rx="2" fill="#ff8a5a" fill-opacity="0.75"/>`;
          if (B.has(key)) cells += `<rect class="bp-to" x="${x}" y="${y}" width="${size - 3}" height="${size - 3}" rx="2" fill="#ff8a5a" fill-opacity="0.75"/>`;
        }
      }
      return {
        set: DREAM,
        body: [
          cells,
          put("tw/wren", 110, 284, { s: 0.95, act: "sway", enter: "l", delay: 0.2 }),
          put("tw/lark", 530, 284, { s: 0.95, act: "sway", enter: "r", delay: 0.6, flip: true }),
        ],
        over: [
          bubble(124, 170, "It bloomed.", { size: 12, delay: 1 }),
          bubble(516, 170, "It was bare.", { size: 12, delay: 2, left: true }),
          label(320, 200, "what you don't know", { hand: true, size: 12, color: "#ffcdb5" }),
          label(320, 220, "not more of it: somewhere else", { hand: true, size: 12, color: "#fff4c8", cls: "enter enter-fade", delay: 3.6 }),
          spec(80, 112, "TTDB-RFC-0009", { delay: 0.3 }),
        ],
      };
    },
    LAT3LON4: () => ({
      set: DREAM, mood: "dawn",
      body: [
        ...[0, 1, 2, 3].map((i) => morning(150 + i * 110, 78, i)),
        ...[0, 1, 2, 3].map((i) => card(150 + i * 110, 262, { s: 0.72 + i * 0.08, act: i === 3 ? "bob" : "still", opacity: i === 3 ? 1 : 0.5, enter: "fade", delay: 0.9 + i * 1.4, blink: false })),
        put("bp/chrysalis", 560, 170, { s: 1.4, act: "sway", speed: 5 }),
        // The old self, folded into the back of the book.
        group(`<rect x="-34" y="-22" width="68" height="44" rx="3" fill="#2c2163" stroke="#d8ccff" stroke-width="1.5"/>` +
          `<path d="M-34 -10 H34" stroke="#d8ccff" stroke-width="1.2" stroke-opacity="0.6"/>` +
          `<text y="10" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#d8ccff">archived</text>`, 74, 160, { enter: "fade", delay: 5.6 }),
      ],
      over: [
        label(74, 196, "never deleted", { hand: true, size: 11, color: "#d8ccff", cls: "enter enter-fade", delay: 6 }),
        spec(574, 270, "TTDB-RFC-0008", { delay: 0.3 }),
      ],
    }),
    LAT3LON5: (c) => ({
      set: DREAM, mood: "dawn",
      body: [
        put("bp/chrysalis", 220, 106, { s: 1.6, act: "still", cls: "bp-open" }),
        `<g class="enter enter-fade" style="animation-delay:1.2s">${glow(220, 100, 40, "#fff4c8", { strength: 0.5 })}</g>`,
        square(460, 226, { size: 76, cls: "bp-to bp-late", solid: true, lit: true }),
        square(460, 226, { size: 76, cls: "bp-from bp-late" }),
        card(460, 264, { addr: "@BELIEF:LAT80LON1", s: 0.95 }),
        put("bp/moth", 220, 104, { s: 1.3, enter: "up", delay: 1.6, move: [244, 64], dur: 4, moveDelay: 2.6, cls: "bp-moth" }),
      ],
      over: [
        group(`<text text-anchor="middle" font-family="'Segoe Print', cursive" font-size="15" font-weight="700" fill="#fff4c8">sure enough</text>`, 330, 236, { enter: "pop", delay: 5.4 }),
        ...(c.all ? [sparkle(560, 70, 8), sparkle(90, 80, 7, "#fff4c8", 0.5)] : []),
      ],
    }),

    /* ------------------------------------------------------ the loop */
    LAT9LON1: (c) => {
      const lines = ["# The Blueprint Under the Map", "```mmpdb", "db_id: bp-globe-001", "```", "@LAT0LON1 | …", "@LAT10LON2 | …", "@LAT20LON3 | …", "@LAT30LON4 | …"];
      const sheet = `<rect x="-86" y="-74" width="172" height="148" rx="4" fill="#f6f1e4" stroke="${INK}" stroke-width="1.8"/>` +
        lines.map((t, i) => `<text x="-76" y="${-54 + i * 16}" font-family="${MONO}" font-size="8" fill="${i > 3 ? "#1d4f86" : "#5a4a38"}">${esc(t)}</text>`).join("") +
        `<g class="enter enter-fade" style="animation-delay:4.6s">${[4, 5, 6, 7].map((i) => `<circle cx="-82" cy="${-57 + i * 16}" r="2.2" fill="${RED}"/>`).join("")}</g>` +
        `<rect class="bp-sweep" x="-86" y="-74" width="172" height="10" fill="${CYAN}" fill-opacity="0.45"/>`;
      return {
        set: GRID,
        body: [
          `<g class="bp-band" style="--beat:0.8s">${put("bp/chip", 170, 156, { s: 1.5, act: "still" })}</g>`,
          group(sheet, 410, 166, { enter: "fade", delay: 0.2 }),
          drawn("M246 150 L324 162", { delay: 0.6, color: CYAN, width: 1.6, dash: "3 3" }),
          card(110, 272, { s: 0.9, enter: "l", delay: 6.4 }),
          ...carried(c, 110, 272),
        ],
        over: [
          label(420, 252, "read twice: once for the places, once for what's there", { size: 8, opacity: 0.8 }),
          label(178, 92, "no word in the program", { hand: true, size: 11, cls: "enter enter-fade", delay: 2 }),
          spec(574, 270, "A32-RFC-0002", { delay: 0.3 }),
        ],
      };
    },
    LAT9LON2: () => ({
      set: GRID,
      body: [
        globe(320, 150, 110, { fillOpacity: 0.82 }),
        shapes(196, 104, 248, 80, 0.3),
        card(320, 284, { addr: "@LAT30LON4", sid: "sid:9c41e07b", s: 0.95, glow: true }),
        put("bp/peg", 170, 236, { s: 1.4, act: "float", enter: "pop", delay: 3 }),
        put("bp/fork", 470, 236, { s: 1.4, act: "float", phase: 0.7, enter: "pop", delay: 3.5 }),
        put("bp/moth", 320, 66, { s: 1.1, act: "float", phase: 1.3, enter: "pop", delay: 4, cls: "bp-moth" }),
      ],
      over: [
        `<g class="enter enter-fade" style="animation-delay:4.4s">${sparkles(320, 150, 7, 120)}</g>`,
        hand(104, 140, "the loop is", { anchor: "middle", size: 14, color: GOLD }),
        hand(104, 160, "still open", { anchor: "middle", size: 14, color: GOLD }),
      ],
    }),
  },
};
