/* model_existence/stage/kit.js — the toy theatre's stock pieces.

   A scene is drawn on a 640 × 320 stage: painted backcloths, cut-out
   flats, actors on their marks, and the story's special items. The art
   lives in stage/art/<story>/*.svg, one image per piece, drawn with its
   anchor at the origin (an actor's feet, a prop's base), so a piece is
   placed by translating it. This module holds the pieces that are cheaper
   to draw in code than by hand: the rows of wave flats that tip and shift,
   fog flats, rain, snow, bubbles, sound rings, sparkles, handwriting,
   Tootle's belief bubbles and the weavers' tapestries.

   Every function returns an SVG string. Moving parts carry classes that
   stage.css animates; prefers-reduced-motion stills them all. */

export const W = 640;
export const H = 320;
export const INK = "#2b2019";
export const HAND = "'Segoe Print', 'Bradley Hand', 'Chalkboard SE', 'Comic Sans MS', cursive";
export const SERIF = "Georgia, 'Iowan Old Style', serif";

/* --------------------------------------------------------------- art */

/* name -> the inner markup of stage/art/<name>.svg, once loaded. */
export const artCache = new Map();
/* Names asked for before they were loaded; the stage fetches them. */
export const pending = new Set();

let serial = 0;
export function uid(prefix = "s") { serial += 1; return prefix + serial.toString(36); }

/* A copy of a piece with its ids made unique, so two stages (or one stage
   using a piece twice) never share a gradient. */
export function art(name) {
  const a = artCache.get(name);
  if (a === undefined) { pending.add(name); return ""; }
  if (!a.hasIds) return a.inner;
  const k = uid("a");
  return a.inner
    .replace(/\bid="([^"]+)"/g, `id="$1-${k}"`)
    .replace(/url\(#([^)]+)\)/g, `url(#$1-${k})`)
    .replace(/href="#([^"]+)"/g, `href="#$1-${k}"`);
}

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const n = (v) => (Math.round(v * 100) / 100).toString();

/* Wrap markup in the stage's movement layers, outermost first:
     mark   translate(x y), an attribute, never animated
     move   a crossing during the scene        (o.move: [dx, dy], o.dur, o.moveDelay)
     enter  an entrance from a wing or a trap  (o.enter: l | r | up | down | fade | pop, o.delay)
     face   scale and flip                     (o.s, o.flip, o.rot)
     act    a looping action                   (o.act, o.phase, o.speed)
   The ground shadow sits under the act, so it stays put while the cut-out
   sways on its rod. o.eye starts an eyeball's glances that many seconds
   into their cycle (put sets it). */
export function group(markup, x = 0, y = 0, o = {}) {
  const s = o.s || 1;
  let inner = markup;
  if (o.act) {
    const st = [];
    // --ph carries the phase to the parts inside (a robot's head, antenna, arms).
    if (o.phase) st.push(`animation-delay:${-o.phase}s`, `--ph:${-o.phase}s`);
    if (o.speed) st.push(`animation-duration:${o.speed}s`);
    inner = `<g class="act act-${o.act}"${st.length ? ` style="${st.join(";")}"` : ""}>${inner}</g>`;
  }
  const shadow = o.shadow ? `<ellipse cx="0" cy="0" rx="${n(o.shadow)}" ry="${n(o.shadow * 0.2)}" fill="#000" opacity="0.26"/>` : "";
  const face = s !== 1 || o.flip || o.rot
    ? `<g transform="${o.rot ? `rotate(${o.rot}) ` : ""}scale(${n(o.flip ? -s : s)} ${n(s)})">${shadow}${inner}</g>`
    : shadow + inner;
  let out = face;
  if (o.enter) out = `<g class="enter enter-${o.enter}" style="animation-delay:${n(o.delay || 0)}s">${out}</g>`;
  if (o.move) {
    out = `<g class="move" style="--dx:${n(o.move[0])}px;--dy:${n(o.move[1] || 0)}px;animation-duration:${n(o.dur || 12)}s;animation-delay:${n(o.moveDelay || 0)}s">${out}</g>`;
  }
  const attrs = [];
  if (o.color) attrs.push(`color="${o.color}"`);
  if (o.opacity !== undefined) attrs.push(`opacity="${o.opacity}"`);
  if (o.cls) attrs.push(`class="${o.cls}"`);
  if (o.eye !== undefined) attrs.push(`style="--eye:${n(o.eye)}s"`);
  return `<g transform="translate(${n(x)} ${n(y)})"${attrs.length ? " " + attrs.join(" ") : ""}>${out}</g>`;
}

/* Place a piece of art on its mark. */
export function put(name, x, y, o = {}) {
  const markup = art(name);
  if (o.eye === undefined && markup.includes("p-look")) o = Object.assign({}, o, { eye: nextEye() });
  return group(markup, x, y, o);
}

/* Where in its cycle each eyeball starts. The stage counts the eyes of a
   scene from zero (resetEyes) and spaces them by the golden ratio around a
   13 s cycle, so a scene looks the same each time it is drawn and no two
   actors on it glance together. */
let eyeCount = 0;
export function resetEyes() { eyeCount = 0; }
function nextEye() {
  eyeCount += 1;
  return -Math.round(((eyeCount * 0.6180339887) % 1) * 1300) / 100;
}

/* --------------------------------------------------------- backcloths */

export function sky(top, bottom, y0 = 0, y1 = H) {
  const id = uid("sky");
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>` +
    `<rect x="-10" y="${y0}" width="${W + 20}" height="${y1 - y0}" fill="url(#${id})"/>`;
}

export function stars(count = 18, seed = 1, y1 = 150) {
  let out = "";
  let r = seed * 9301;
  const rnd = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
  for (let i = 0; i < count; i += 1) {
    const x = 40 + rnd() * 560;
    const y = 36 + rnd() * (y1 - 36);
    const s = 0.8 + rnd() * 1.6;
    out += `<circle class="twinkle" cx="${n(x)}" cy="${n(y)}" r="${n(s)}" fill="#fff6d8" style="animation-delay:${n(-rnd() * 3)}s"/>`;
  }
  return `<g class="stars">${out}</g>`;
}

export function moon(x, y, r = 16) {
  return `<g transform="translate(${x} ${y})"><circle r="${n(r * 1.9)}" fill="#fff6d8" opacity="0.12"/>` +
    `<path d="M0 ${-r} A${r} ${r} 0 1 0 0 ${r} A${n(r * 0.72)} ${r} 0 1 1 0 ${-r}Z" fill="#f6efd2" stroke="${INK}" stroke-width="1.2" stroke-opacity="0.5"/></g>`;
}

/* --------------------------------------------------------- the sea */

/* Paint for the four rows of wave flats, back to front: [top, bottom,
   rim, curl]. The front rows are the deepest, as on a lit stage. */
const WAVE_PAINT = {
  day: [["#8cc4dc", "#5d9ec2", "#c9ecf6", "#f4fbff"], ["#6aaed0", "#3f84b0", "#b4e0f2", "#f4fbff"], ["#4b92bd", "#2a6797", "#9fd2ea", "#eef8ff"], ["#336f9c", "#1b4970", "#86bddc", "#e6f4ff"]],
  dusk: [["#9bb2c6", "#6f8aa6", "#e8c8b0", "#fff1e2"], ["#7c98b4", "#56718f", "#d9b8a4", "#fff1e2"], ["#5e7c9c", "#3d5778", "#c4a79a", "#ffeedd"], ["#425f80", "#263c58", "#b09890", "#ffe8d6"]],
  night: [["#41597a", "#2c405c", "#7d95b8", "#c8d6ee"], ["#344b6b", "#22344f", "#6c84a8", "#bccde8"], ["#283d5a", "#192a42", "#5b7396", "#b2c4e2"], ["#1d2f48", "#111e32", "#4c6386", "#a8bcdc"]],
  fog: [["#b9c8cf", "#98aab3", "#e6eef1", "#ffffff"], ["#a3b6bf", "#8197a2", "#dde7eb", "#ffffff"], ["#8ea3ae", "#6b8290", "#d2dee3", "#ffffff"], ["#788f9c", "#57707e", "#c6d4da", "#ffffff"]],
};

const WAVE_ROWS = [
  { y: 222, cw: 54, h: 15, dur: 3.6 },
  { y: 244, cw: 66, h: 19, dur: 4.3 },
  { y: 268, cw: 80, h: 23, dur: 3.9 },
  { y: 296, cw: 98, h: 28, dur: 4.8 },
];

function wavePath(x0, x1, y, cw, h, depth) {
  let d = `M${n(x0)} ${n(y + depth)} L${n(x0)} ${n(y)}`;
  let curls = "";
  let foam = "";
  let x = x0;
  for (; x < x1; x += cw) {
    const w = cw;
    d += ` C${n(x + 0.3 * w)} ${n(y)} ${n(x + 0.4 * w)} ${n(y - h)} ${n(x + 0.62 * w)} ${n(y - h)}`;
    d += ` C${n(x + 0.82 * w)} ${n(y - h)} ${n(x + 0.96 * w)} ${n(y - 0.74 * h)} ${n(x + 0.88 * w)} ${n(y - 0.48 * h)}`;
    d += ` C${n(x + 0.84 * w)} ${n(y - 0.38 * h)} ${n(x + 0.78 * w)} ${n(y - 0.5 * h)} ${n(x + 0.75 * w)} ${n(y - 0.4 * h)}`;
    d += ` C${n(x + 0.78 * w)} ${n(y - 0.12 * h)} ${n(x + 0.9 * w)} ${n(y)} ${n(x + w)} ${n(y)}`;
    curls += `M${n(x + 0.46 * w)} ${n(y - 0.8 * h)} C${n(x + 0.68 * w)} ${n(y - 1.02 * h)} ${n(x + 0.9 * w)} ${n(y - 0.8 * h)} ${n(x + 0.85 * w)} ${n(y - 0.56 * h)}`;
    curls += `M${n(x + 0.2 * w)} ${n(y - 0.12 * h)} C${n(x + 0.3 * w)} ${n(y - 0.2 * h)} ${n(x + 0.36 * w)} ${n(y - 0.42 * h)} ${n(x + 0.42 * w)} ${n(y - 0.6 * h)}`;
    foam += `<circle cx="${n(x + 0.93 * w)}" cy="${n(y - 0.3 * h)}" r="${n(Math.max(1.2, h * 0.07))}"/><circle cx="${n(x + 0.98 * w)}" cy="${n(y - 0.12 * h)}" r="${n(Math.max(0.9, h * 0.05))}"/>`;
  }
  d += ` L${n(x)} ${n(y + depth)} Z`;
  return { d, curls, foam };
}

/* The sea as a theatre builds it: rows of cut-out wave flats across the
   stage, each on its own pivot, tipping and sliding against its
   neighbours. Returns the rows back to front, so a boat, an island or a
   quay can stand between them. o.paint: day | dusk | night | fog;
   o.rows: a subset of 0..3; o.rough: bigger tips (a storm, a blur). */
export function waves(o = {}) {
  const paint = WAVE_PAINT[o.paint || "day"];
  const only = o.rows || [0, 1, 2, 3];
  return WAVE_ROWS.map((r, i) => {
    if (!only.includes(i)) return "";
    const [top, bottom, rim, curl] = paint[i];
    const id = uid("wv");
    const x0 = -90 - ((i * 29) % r.cw);
    const { d, curls, foam } = wavePath(x0, 740, r.y, r.cw, r.h, 120);
    const dur = r.dur * (o.rough ? 0.62 : 1);
    const st = `animation-duration:${n(dur)}s;animation-delay:${n(-(i * 1.37) % dur)}s`;
    return `<g class="wave wave-${i % 2 ? "b" : "a"}${o.rough ? " is-rough" : ""}" style="${st}">` +
      `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="0.55" stop-color="${bottom}"/></linearGradient></defs>` +
      `<path d="${d}" fill="${rim}" transform="translate(0 -3)"/>` +
      `<path d="${d}" fill="url(#${id})" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-opacity="0.75"/>` +
      `<path d="${curls}" fill="none" stroke="${curl}" stroke-width="${n(1.2 + i * 0.35)}" stroke-linecap="round" opacity="0.85"/>` +
      `<g fill="${curl}" opacity="0.9">${foam}</g>` +
      `</g>`;
  });
}

/* A flat band of distant sea behind the wave rows. */
export function horizon(y = 200, color = "#6aa5c4", line = "#d8eef6") {
  let lines = "";
  for (let i = 0; i < 6; i += 1) {
    const yy = y + 6 + i * 7;
    lines += `<path class="glint" d="M${40 + i * 83} ${yy} h${26 + (i % 3) * 12}" style="animation-delay:${n(-i * 0.7)}s"/>`;
  }
  return `<rect x="-10" y="${y}" width="${W + 20}" height="${H - y}" fill="${color}"/>` +
    `<g stroke="${line}" stroke-width="1.4" stroke-linecap="round" opacity="0.7">${lines}</g>`;
}

/* Fog flats: long cut-out banks of cloud, sliding slowly across. */
export function fogBanks(o = {}) {
  const rows = o.rows || [{ y: 150, o: 0.55 }, { y: 196, o: 0.7 }, { y: 240, o: 0.82 }];
  // o.x0: the banks start here (fog at the east of the stage only).
  const x0 = o.x0 === undefined ? -120 : o.x0;
  return rows.map((r, i) => {
    let d = `M${x0 + 40} ${r.y + 80} Q${x0 - 10} ${r.y + 30} ${x0} ${r.y}`;
    let x = x0;
    for (; x < 780; x += 70) {
      const bump = 18 + ((x * 7 + i * 31) % 17);
      d += ` q35 ${-bump} 70 0`;
    }
    d += ` L${x} ${r.y + 80} Z`;
    return `<g class="fog fog-${i % 2 ? "b" : "a"}" style="animation-delay:${n(-i * 4.1)}s"><path d="${d}" fill="${o.color || "#eef2f3"}" opacity="${r.o}"/></g>`;
  }).join("");
}

export function haze(color = "#e8eef0", opacity = 0.35) {
  return `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="${color}" opacity="${opacity}"/>`;
}

/* ------------------------------------------------------------ weather */

/* Rain: slanted streaks on a 60px period, so a 60px fall loops seamlessly. */
export function rain(o = {}) {
  let lines = "";
  for (let c = 0; c < 34; c += 1) {
    const x = c * 20 - 10 + ((c * 37) % 11);
    for (let k = -2; k < 7; k += 1) {
      const y = k * 60 + ((c * 23) % 60);
      lines += `M${x} ${y} l-5 16`;
    }
  }
  return `<g class="rain"${o.heavy ? ' style="animation-duration:0.32s"' : ""}><path d="${lines}" stroke="${o.color || "#bcd2ee"}" stroke-width="1.5" stroke-linecap="round" opacity="${o.opacity || 0.6}"/></g>`;
}

export function snow(o = {}) {
  let dots = "";
  for (let c = 0; c < 26; c += 1) {
    const x = c * 25 + ((c * 13) % 9);
    for (let k = -1; k < 6; k += 1) {
      const y = k * 80 + ((c * 29) % 80);
      dots += `<circle cx="${x}" cy="${y}" r="${1.4 + (c % 3) * 0.6}"/>`;
    }
  }
  return `<g class="snow-sway"><g class="snow" fill="${o.color || "#fff"}" opacity="0.9">${dots}</g></g>`;
}

/* Petals: like snow, pink, and slower. */
export function petals() {
  let dots = "";
  for (let c = 0; c < 22; c += 1) {
    const x = c * 30 + ((c * 17) % 13);
    for (let k = -1; k < 6; k += 1) {
      const y = k * 80 + ((c * 31) % 80);
      dots += `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.6" transform="rotate(${(c * 47) % 180} ${x} ${y})"/>`;
    }
  }
  return `<g class="snow-sway"><g class="snow petals" fill="#ffd3e0" opacity="0.95">${dots}</g></g>`;
}

export function lightning() {
  return `<rect class="flash" x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#eef4ff"/>` +
    `<path class="bolt" d="M470 34 l-22 52 h16 l-26 58 l46 -70 h-17 l20 -40z" fill="#fff8c8" stroke="#ffe680" stroke-width="2"/>`;
}

/* --------------------------------------------------------- creatures */

/* A gull: two arcs that beat, drifting across the stage. */
export function gull(x, y, o = {}) {
  const s = o.s || 1;
  const body = `<g class="flap" style="animation-delay:${n(-(o.phase || 0))}s"><path d="M-12 0 Q-6 -7 0 0 Q6 -7 12 0" fill="none" stroke="${o.color || "#f8f8f4"}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M-12 0 Q-6 -7 0 0 Q6 -7 12 0" fill="none" stroke="${INK}" stroke-width="0.8" stroke-linecap="round" opacity="0.6"/></g>`;
  return group(body, x, y, { s, move: o.move, dur: o.dur || 16, moveDelay: o.moveDelay, act: "glide", phase: o.phase });
}

export function gulls(list) {
  return list.map(([x, y, s, dx, dy, dur, ph]) => gull(x, y, { s, move: dx !== undefined ? [dx, dy || 0] : null, dur, phase: ph || 0 })).join("");
}

/* ------------------------------------------------------- talk and sound */

export function bubble(x, y, text, o = {}) {
  const fs = o.size || 15;
  const font = o.hand ? HAND : "'Trebuchet MS', 'Segoe UI', sans-serif";
  const w = o.w || Math.max(46, text.length * fs * 0.56 + 22);
  const h = fs + 16;
  const left = Boolean(o.left);
  const bx = left ? x - w + 20 : x - 20;
  const by = y - h - 14;
  const tailA = left ? x - 2 : x + 2;
  const tailB = left ? x - 16 : x + 16;
  const path = `M${n(bx + 9)} ${n(by)} H${n(bx + w - 9)} Q${n(bx + w)} ${n(by)} ${n(bx + w)} ${n(by + 9)} V${n(by + h - 9)} Q${n(bx + w)} ${n(by + h)} ${n(bx + w - 9)} ${n(by + h)}` +
    ` H${n(Math.max(tailA, tailB))} L${n(x)} ${n(y)} L${n(Math.min(tailA, tailB))} ${n(by + h)} H${n(bx + 9)} Q${n(bx)} ${n(by + h)} ${n(bx)} ${n(by + h - 9)} V${n(by + 9)} Q${n(bx)} ${n(by)} ${n(bx + 9)} ${n(by)} Z`;
  const body = `<path d="${path}" fill="#fffdf6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` +
    `<text x="${n(bx + w / 2)}" y="${n(by + h / 2 + fs * 0.36)}" text-anchor="middle" font-family="${font}" font-size="${fs}" font-weight="700" fill="${INK}">${esc(text)}</text>`;
  return group(body, 0, 0, { enter: "pop", delay: o.delay === undefined ? 0.7 : o.delay });
}

/* A thought: three little puffs rising to a cloud with something in it. */
export function thought(x, y, content, o = {}) {
  const r = o.r || 28;
  const cy = y - r - 26;
  let cloud = "";
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    cloud += `<circle cx="${n(x + Math.cos(a) * r * 0.9)}" cy="${n(cy + Math.sin(a) * r * 0.62)}" r="${n(r * 0.45)}"/>`;
  }
  const body = `<g fill="#fffdf6" stroke="${INK}" stroke-width="2">${cloud}</g><g fill="#fffdf6">${cloud.replace(/r="([\d.]+)"/g, (m, v) => `r="${n(Number(v) - 1.6)}"`)}</g>` +
    `<ellipse cx="${x}" cy="${cy}" rx="${n(r * 0.95)}" ry="${n(r * 0.62)}" fill="#fffdf6"/>` +
    `<circle cx="${n(x - 6)}" cy="${n(y - 6)}" r="3.5" fill="#fffdf6" stroke="${INK}" stroke-width="1.6"/><circle cx="${n(x - 12)}" cy="${n(y - 16)}" r="5" fill="#fffdf6" stroke="${INK}" stroke-width="1.6"/>` +
    `<g transform="translate(${x} ${cy})">${content}</g>`;
  return group(body, 0, 0, { enter: "pop", delay: o.delay === undefined ? 0.8 : o.delay, act: "float", phase: 0.4 });
}

/* Sound rings: a call going out across the water, or a voice coming back. */
export function rings(x, y, o = {}) {
  const dir = o.left ? -1 : 1;
  let out = "";
  for (let i = 0; i < 3; i += 1) {
    out += `<path class="ring-out" d="M${x} ${y - 14} a14 14 0 0 ${dir > 0 ? 1 : 0} 0 28" fill="none" stroke="${o.color || "#fff8e0"}" stroke-width="2.4" stroke-linecap="round" style="animation-delay:${n(i * 0.6 + (o.delay || 0))}s;--rx:${dir * (o.reach || 60)}px"/>`;
  }
  return `<g class="rings">${out}</g>`;
}

/* A four-pointed star that twinkles. */
export function sparkle(x, y, r = 7, color = "#fff4c8", delay = 0) {
  return `<g transform="translate(${n(x)} ${n(y)})"><path class="spark" style="animation-delay:${n(-delay)}s" d="M0 ${-r} Q${n(r * 0.18)} ${n(-r * 0.18)} ${r} 0 Q${n(r * 0.18)} ${n(r * 0.18)} 0 ${r} Q${n(-r * 0.18)} ${n(r * 0.18)} ${-r} 0 Q${n(-r * 0.18)} ${n(-r * 0.18)} 0 ${-r}Z" fill="${color}"/></g>`;
}

export function sparkles(x, y, count = 5, spread = 40, color) {
  let out = "";
  for (let i = 0; i < count; i += 1) {
    const a = i * 2.39996;
    const d = spread * Math.sqrt((i + 0.5) / count);
    out += sparkle(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7, 4 + (i % 3) * 2, color, i * 0.37);
  }
  return out;
}

/* A soft glow: a radial gradient disc, pulsing. */
export function glow(x, y, r, color = "#ffe9a8", o = {}) {
  const id = uid("gl");
  return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${o.strength || 0.75}"/><stop offset="0.45" stop-color="${color}" stop-opacity="${(o.strength || 0.75) * 0.35}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>` +
    `<g transform="translate(${n(x)} ${n(y)})"><circle class="${o.still ? "" : "pulse"}" r="${r}" fill="url(#${id})"/></g>`;
}

/* ------------------------------------------------------------ writing */

/* Handwriting, optionally written on stroke by stroke (o.write) or
   shimmering while the ink is wet (o.wet). */
export function hand(x, y, text, o = {}) {
  const cls = [o.write ? "ink-in" : "", o.wet ? "wet" : "", o.cls || ""].filter(Boolean).join(" ");
  return `<text x="${n(x)}" y="${n(y)}"${cls ? ` class="${cls}"` : ""}${o.delay ? ` style="animation-delay:${o.delay}s"` : ""} font-family="${o.serif ? SERIF : HAND}" font-size="${o.size || 14}" fill="${o.color || "#3b2a1c"}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}${o.italic ? ' font-style="italic"' : ""}${o.weight ? ` font-weight="${o.weight}"` : ""}${o.rot ? ` transform="rotate(${o.rot} ${n(x)} ${n(y)})"` : ""}>${esc(text)}</text>`;
}

/* A line drawn through something, on its own beat. */
export function strike(x1, y1, x2, y2, o = {}) {
  return `<path class="draw-in" pathLength="1" style="animation-delay:${o.delay || 1.2}s" d="M${n(x1)} ${n(y1)} Q${n((x1 + x2) / 2)} ${n((y1 + y2) / 2 - 2)} ${n(x2)} ${n(y2)}" stroke="${o.color || "#3b2a1c"}" stroke-width="${o.width || 2.4}" stroke-linecap="round" fill="none"/>`;
}

/* ------------------------------------------------------ Tootle's mind */

const ICONS = {
  sun: `<circle r="9" fill="#ffd45c" stroke="${INK}" stroke-width="1.5"/><g stroke="#ffd45c" stroke-width="2.4" stroke-linecap="round">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4; return `<line x1="${n(Math.cos(a) * 12)}" y1="${n(Math.sin(a) * 12)}" x2="${n(Math.cos(a) * 16)}" y2="${n(Math.sin(a) * 16)}"/>`; }).join("")}</g>`,
  friend: `<path d="M0 10 C-14 0 -12 -12 -5 -12 C-2 -12 0 -9 0 -7 C0 -9 2 -12 5 -12 C12 -12 14 0 0 10Z" fill="#ff8f8f" stroke="${INK}" stroke-width="1.5"/>`,
  rain: `<path d="M0 -13 C5 -4 9 1 9 5 A9 9 0 0 1 -9 5 C-9 1 -5 -4 0 -13Z" fill="#7cc7ff" stroke="${INK}" stroke-width="1.5"/>`,
  ask: `<text y="9" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#ffe9a8">?</text>`,
  home: `<path d="M-10 10 V-2 L0 -11 L10 -2 V10Z" fill="#ffd9a0" stroke="${INK}" stroke-width="1.5"/><rect x="-3" y="2" width="6" height="8" fill="${INK}"/>`,
};

/* A belief: a bubble with its picture, and a bar for how sure Tootle is
   (conf, 0 to 255). o.dark: gone dark in the storm. */
export function belief(x, y, o = {}) {
  const r = o.r || 26;
  const conf = o.conf === undefined ? 200 : o.conf;
  const icon = o.inner !== undefined ? o.inner : ICONS[o.icon] || "";
  const dark = o.dark ? " is-dark" : "";
  const ring = o.lantern ? "#ffe9a8" : "#8fe6d2";
  const bar = o.noBar ? "" :
    `<rect x="${-r}" y="${r + 7}" width="${2 * r}" height="6" rx="3" fill="#0b1c22" stroke="${ring}" stroke-opacity="0.6"/>` +
    `<rect x="${-r}" y="${r + 7}" width="${n(2 * r * conf / 255)}" height="6" rx="3" fill="${ring}"/>` +
    `<text y="${r + 26}" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="10" fill="${ring}">${conf}</text>`;
  const body = `<g class="belief${dark}${o.cls ? " " + o.cls : ""}"${o.delay ? ` style="animation-delay:${o.delay}s"` : ""}>` +
    (o.lantern ? glow(0, 0, r * 2.2, "#ffe9a8", { strength: 0.6 }) : "") +
    `<circle r="${r}" fill="${o.lantern ? "rgba(255,233,168,0.16)" : "rgba(143,230,210,0.13)"}" stroke="${ring}" stroke-width="2"/>` +
    `<circle cx="${n(-r * 0.35)}" cy="${n(-r * 0.42)}" r="${n(r * 0.16)}" fill="#fff" opacity="0.35"/>` +
    `<g transform="scale(${n(r / 26)})">${icon}</g>` + bar + `</g>`;
  return group(body, x, y, { act: o.act || "float", phase: o.phase || 0, enter: o.enter, delay: o.enterDelay });
}

/* --------------------------------------------------- the weavers' cloth */

const ROW_PAINT = { sky: "#b8bcc2", names: "#eadbbd", orchard: "#c9dcab", mill: "#d9c7a1", river: "#6c95b5" };

function rowArt(kind, x, y, w, h, orchard, k) {
  const cx = x + w / 2;
  let out = `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${ROW_PAINT[kind]}"/>`;
  if (kind === "sky") {
    out += `<path d="M${n(x + w * 0.1)} ${n(y + h * 0.45)} h${n(w * 0.3)} M${n(x + w * 0.55)} ${n(y + h * 0.65)} h${n(w * 0.3)}" stroke="#d8dce0" stroke-width="2" stroke-linecap="round"/>`;
  } else if (kind === "names") {
    const colors = ["#b5473a", "#3f6b4f", "#2f4a6e", "#8a5a96", "#c9973f"];
    for (let i = 0; i < 9; i += 1) {
      const sx = x + w * (0.1 + i * 0.1);
      const sy = y + h * (i % 2 ? 0.62 : 0.4);
      out += `<path d="M${n(sx - 2.5)} ${n(sy - 2.5)} l5 5 m0 -5 l-5 5" stroke="${colors[i % 5]}" stroke-width="1.6" stroke-linecap="round"/>`;
    }
  } else if (kind === "mill") {
    out += `<rect x="${n(cx - w * 0.2)}" y="${n(y + h * 0.3)}" width="${n(w * 0.22)}" height="${n(h * 0.55)}" fill="#a06d45"/>` +
      `<path d="M${n(cx - w * 0.24)} ${n(y + h * 0.32)} L${n(cx - w * 0.09)} ${n(y + h * 0.1)} L${n(cx + w * 0.06)} ${n(y + h * 0.32)}Z" fill="#596572"/>` +
      `<circle cx="${n(cx + w * 0.14)}" cy="${n(y + h * 0.62)}" r="${n(h * 0.26)}" fill="none" stroke="#6b4429" stroke-width="2"/>` +
      `<path d="M${n(x)} ${n(y + h * 0.9)} H${n(x + w)}" stroke="#f2f5f7" stroke-width="2"/>`;
  } else if (kind === "river") {
    for (let i = 0; i < 2; i += 1) {
      const yy = y + h * (0.35 + i * 0.32);
      let d = `M${n(x + 4)} ${n(yy)}`;
      for (let xx = x + 4; xx < x + w - 8; xx += 12) d += ` q3 -3 6 0 t6 0`;
      out += `<path d="${d}" stroke="#c7dcec" stroke-width="1.6" fill="none"/>`;
    }
  } else if (kind === "orchard") {
    for (let i = 0; i < 3; i += 1) {
      const tx = x + w * (0.22 + i * 0.28);
      const ty = y + h * 0.86;
      out += `<path d="M${n(tx)} ${n(ty)} V${n(y + h * 0.45)} M${n(tx)} ${n(y + h * 0.58)} l${n(-h * 0.22)} ${n(-h * 0.2)} M${n(tx)} ${n(y + h * 0.52)} l${n(h * 0.22)} ${n(-h * 0.22)}" stroke="#5a3a24" stroke-width="2" stroke-linecap="round"/>`;
      const bloom = `<g class="row-bloom"><circle cx="${n(tx)}" cy="${n(y + h * 0.36)}" r="${n(h * 0.24)}" fill="#ffd3e0"/><circle cx="${n(tx - h * 0.16)}" cy="${n(y + h * 0.44)}" r="${n(h * 0.15)}" fill="#fff4f8"/><circle cx="${n(tx + h * 0.17)}" cy="${n(y + h * 0.42)}" r="${n(h * 0.15)}" fill="#ffb8cc"/></g>`;
      const bare = `<g class="row-bare"><path d="M${n(tx)} ${n(y + h * 0.45)} l${n(-h * 0.14)} ${n(-h * 0.22)} M${n(tx)} ${n(y + h * 0.45)} l${n(h * 0.13)} ${n(-h * 0.25)} M${n(tx)} ${n(y + h * 0.4)} v${n(-h * 0.24)}" stroke="#3c2a1e" stroke-width="1.4" stroke-linecap="round"/></g>`;
      if (orchard === "bloom") out += bloom;
      else if (orchard === "bare") out += bare;
      else out += `<g class="turn-bloom">${bloom}</g><g class="turn-bare">${bare}</g>`;
    }
  }
  return `<g class="cloth-row" style="animation-delay:${n(0.5 + k * 1.1)}s">${out}</g>`;
}

const ORDER = {
  hem: ["sky", "orchard", "names", "mill", "river"],     // Wren: drawn top to bottom, woven bottom up
  collar: ["sky", "names", "mill", "orchard", "river"],  // Lark: drawn and woven top to bottom
};

/* A tapestry, top-left at (x, y). o.from: hem | collar (the weaver's
   order); o.orchard: bloom | bare | turn; o.weave: rows weave in, in the
   weaver's order; o.rows: how many rows are woven (default all);
   o.frame: on an upright loom; o.knot: a knot at the collar; o.grey: the
   grey thread at the end glows. */
export function tapestry(x, y, w, h, o = {}) {
  const from = o.from || "hem";
  const layout = ORDER[from];
  const rowH = h / 5;
  const weaveOrder = from === "hem" ? [4, 3, 2, 1, 0] : [0, 1, 2, 3, 4];
  const shown = o.rows === undefined ? 5 : o.rows;
  let rows = "";
  weaveOrder.forEach((slot, k) => {
    if (k >= shown) return;
    rows += rowArt(layout[slot], x, y + slot * rowH, w, rowH, o.orchard || (from === "hem" ? "bloom" : "bare"), o.weave ? k : -1);
  });
  // The unwoven part shows the warp.
  let warp = "";
  for (let i = 0; i <= 10; i += 1) warp += `M${n(x + (w * i) / 10)} ${n(y)} V${n(y + h)}`;
  const frame = o.frame
    ? `<rect x="${n(x - 10)}" y="${n(y - 16)}" width="8" height="${n(h + 50)}" fill="#7a4b2b" stroke="${INK}" stroke-width="1.5"/><rect x="${n(x + w + 2)}" y="${n(y - 16)}" width="8" height="${n(h + 50)}" fill="#7a4b2b" stroke="${INK}" stroke-width="1.5"/>` +
      `<rect x="${n(x - 14)}" y="${n(y - 10)}" width="${n(w + 28)}" height="7" rx="3" fill="#9a6438" stroke="${INK}" stroke-width="1.5"/><rect x="${n(x - 14)}" y="${n(y + h + 4)}" width="${n(w + 28)}" height="7" rx="3" fill="#9a6438" stroke="${INK}" stroke-width="1.5"/>`
    : `<rect x="${n(x - 6)}" y="${n(y - 6)}" width="${n(w + 12)}" height="5" rx="2.5" fill="#8a5a36" stroke="${INK}" stroke-width="1.2"/>`;
  const fringe = Array.from({ length: 12 }, (_, i) => `M${n(x + 3 + (i * (w - 6)) / 11)} ${n(y + h)} v7`).join("");
  const knot = o.knot ? `<g class="pulse-soft"><circle cx="${n(x + w * 0.5)}" cy="${n(y + 4)}" r="6" fill="#9aa0a8" stroke="${INK}" stroke-width="1.5"/><path d="M${n(x + w * 0.5 - 4)} ${n(y + 2)} q4 6 8 0" stroke="${INK}" stroke-width="1.2" fill="none"/></g>` : "";
  const grey = o.grey ? `<rect class="pulse-soft" x="${n(x)}" y="${n(o.grey === "top" ? y : y + h - 4)}" width="${n(w)}" height="4" fill="#e8ecf0"/>` : "";
  return `<g class="tapestry${o.weave ? " is-weaving" : ""}">` + frame +
    `<path d="${warp}" stroke="#e6dcc6" stroke-width="1" opacity="0.8"/>` +
    rows + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
    `<path d="${fringe}" stroke="#d9cdb2" stroke-width="1.4" stroke-linecap="round"/>` + knot + grey + `</g>`;
}

/* ------------------------------------------------------------- water */

/* Flood water: a band that rises on its own beat, with ripples riding it. */
export function floodWater(y, o = {}) {
  let rip = "";
  for (let i = 0; i < 9; i += 1) rip += `M${i * 76 - 20} ${y + 10 + (i % 3) * 9} q10 -4 20 0 t20 0`;
  return `<g class="rise" style="--rise:${o.rise || 34}px"><rect x="-10" y="${y}" width="${W + 20}" height="${H - y + 10}" fill="#4f7d9c" opacity="0.9"/>` +
    `<path d="M-10 ${y} H${W + 10}" stroke="#cfe2ee" stroke-width="2.5"/>` +
    `<g class="ripple"><path d="${rip}" stroke="#cfe2ee" stroke-width="1.6" fill="none" opacity="0.8"/></g></g>`;
}
