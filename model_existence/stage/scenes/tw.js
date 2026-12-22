/* The Two Weavers: a scene for each step.

   Settings: the cottage with the mother's loom, the village hall with its
   bare wall, the road (north one way, south the other), and the village
   green in winter or spring. The sisters: Wren, who begins at the hem,
   and Lark, who begins at the collar. Items: the thread, the knot, the
   loom. */

import { put, group, bubble, thought, sparkles, glow, hand, haze, tapestry, snow, petals, INK } from "../kit.js";

const COTTAGE = "tw/set_cottage";
const HALL = "tw/set_hall";
const ROAD = "tw/set_road";
const VILLAGE = "tw/set_village";

const wren = (x, y = 288, o = {}) => put("tw/wren", x, y, Object.assign({ s: 1, shadow: 18, act: "sway" }, o));
const lark = (x, y = 288, o = {}) => put("tw/lark", x, y, Object.assign({ s: 1, shadow: 18, act: "sway", phase: 0.9 }, o));
const villager = (x, y, color, o = {}) => put("tw/villager", x, y, Object.assign({ s: 0.95, shadow: 14, act: "sway", color }, o));
const VILLAGERS = ["#7a8a5a", "#a86a4a", "#5a6a8a", "#8a6a8a"];

/* The instruction, pinned where the sisters will read it. */
function note(x, y, lines, o = {}) {
  const w = o.w || 120;
  const h = 18 + lines.length * 15;
  const text = lines.map((t, i) => hand(x + 8, y + 20 + i * 15, t, { size: o.size || 11, write: o.write, delay: (o.delay || 0.6) + i * 0.8 })).join("");
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fbf6ea" stroke="${INK}" stroke-width="1.5" transform="rotate(${o.rot || -2} ${x + w / 2} ${y + h / 2})"/>` +
    `<circle cx="${x + w / 2}" cy="${y + 5}" r="3" fill="#b5473a" stroke="${INK}" stroke-width="1"/>${text}</g>`;
}

/* The two tapestries, each on its own frame: Wren's from the hem (left),
   Lark's from the collar (right). */
function twoFrames(rows, o = {}) {
  return [
    tapestry(150, 64, 120, 160, { from: "hem", rows, weave: o.weave, frame: true, orchard: "bloom", grey: o.grey ? "top" : "" }),
    tapestry(370, 64, 120, 160, { from: "collar", rows, weave: o.weave, frame: true, orchard: "bare" }),
  ];
}

/* The two tapestries joined at the seam and turning: a ring of cloth. */
function clothRing(cx, cy) {
  const colors = ["#b8bcc2", "#eadbbd", "#c9dcab", "#d9c7a1", "#6c95b5"];
  // Each band is one dash of ten; a leading gap sets where it sits, so every
  // band can turn by the same dash offset.
  const dash = (c, at) => `<ellipse class="ring-turn" cx="${cx}" cy="${cy}" rx="150" ry="58" fill="none" stroke="${c}" stroke-width="34" pathLength="100" stroke-dasharray="0 ${at} 10 ${90 - at}"/>`;
  const band = colors.map((c, i) => dash(c, i * 10) + dash(c, i * 10 + 50)).join("");
  return `<g>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="150" ry="58" fill="none" stroke="${INK}" stroke-width="37"/>` + band +
    `<ellipse cx="${cx}" cy="${cy}" rx="167" ry="75" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="133" ry="41" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
    `</g>`;
}

/* A small bird carrying a letter north, over the snow. */
function letterBird(x, y) {
  const body = `<g class="flap"><path d="M-12 0 Q-6 -8 0 0 Q6 -8 12 0" fill="none" stroke="#3a3a44" stroke-width="2.6" stroke-linecap="round"/></g>` +
    `<rect x="-5" y="2" width="10" height="7" fill="#fbf6ea" stroke="${INK}" stroke-width="1"/><path d="M-5 2 l5 4 l5 -4" fill="none" stroke="${INK}" stroke-width="0.8"/>`;
  return group(body, x, y, { move: [460, -60], dur: 11, moveDelay: 1, act: "glide" });
}

/* The loom's items, as the reader has found them. */
function loomItems(c) {
  const out = [];
  if (c.has("thread")) out.push(put("tw/thread", 252, 258, { s: 0.8 }));
  if (c.has("knot")) out.push(put("tw/knot", 386, 250, { s: 0.7, act: "float" }));
  return out;
}

export const weavers = {
  tokens: ["thread", "knot", "loom"],
  accent: "#e0896f",
  ground: "#2a1c16",
  steps: {
    /* ---------------------------------------------------------- trunk */
    LAT0LON1: (c) => ({
      set: COTTAGE,
      body: [
        put("tw/loom", 320, 280, { s: 1.6 }),
        ...(c.has("loom") ? [tapestry(266, 102, 108, 116, { from: "hem", rows: 5, orchard: "turn" })] : []),
        note(400, 92, ["weave every thread", "of the world, in any", "order you like."], { w: 124, write: true }),
        ...loomItems(c),
      ],
      over: c.all ? [sparkles(320, 160, 5, 80)] : [],
    }),
    LAT0LON2: () => ({
      set: COTTAGE,
      body: [
        ...twoFrames(1, { weave: true }),
        wren(100, 290, { cls: "arm-write feel-content" }),
        lark(540, 290, { flip: true, cls: "arm-write feel-content" }),
      ],
    }),
    LAT0LON3: () => ({
      set: COTTAGE,
      body: [
        ...twoFrames(3, { weave: true }),
        wren(100, 290, { cls: "arm-write feel-happy" }),
        lark(540, 290, { flip: true, cls: "arm-write feel-happy" }),
      ],
    }),
    LAT0LON4: () => ({
      set: COTTAGE,
      body: [
        ...twoFrames(5),
        wren(100, 290, { cls: "arm-point no-page feel-resolved" }),
        lark(540, 290, { flip: true, cls: "arm-point no-page feel-resolved" }),
      ],
      over: [glow(210, 160, 46, "#ffd3e0", { strength: 0.5 }), glow(430, 192, 46, "#cfd6e0", { strength: 0.35 })],
    }),
    LAT0LON5: () => ({
      set: HALL,
      body: [
        villager(250, 284, VILLAGERS[0], { flip: false, cls: "feel-doubtful" }),
        villager(320, 286, VILLAGERS[1], { phase: 0.5, cls: "look-up feel-doubtful" }),
        villager(390, 284, VILLAGERS[2], { flip: true, phase: 1, cls: "feel-doubtful" }),
        wren(110, 296, { cls: "no-page feel-afraid" }),
        put("tw/roll", 128, 252, { s: 0.8 }),
        lark(530, 296, { flip: true, cls: "no-page feel-afraid" }),
        put("tw/roll", 512, 252, { s: 0.8, flip: true }),
      ],
      over: [thought(320, 186, `<text y="8" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${INK}">?</text>`, { r: 22 })],
    }),
    LAT0LON6: () => ({
      set: HALL,
      body: [
        tapestry(120, 98, 92, 128, { from: "hem", orchard: "bloom" }),
        tapestry(428, 98, 92, 128, { from: "collar", orchard: "bare" }),
        wren(240, 296, { cls: "no-page feel-happy", enter: "l" }),
        lark(400, 296, { flip: true, cls: "no-page feel-happy", enter: "r" }),
      ],
    }),
    LAT0LON7: () => ({
      set: HALL,
      body: [
        `<text class="pulse-soft" x="320" y="164" text-anchor="middle" font-family="Georgia, serif" font-size="64" font-weight="700" fill="#a88a5a">?</text>`,
        villager(320, 290, VILLAGERS[3], { cls: "look-up feel-doubtful" }),
        wren(130, 296, { cls: "no-page feel-resolved" }), put("tw/roll", 148, 252, { s: 0.8 }),
        lark(510, 296, { flip: true, cls: "no-page feel-resolved" }), put("tw/roll", 492, 252, { s: 0.8, flip: true }),
      ],
    }),

    /* ---------------------------------------------- a: Wren's, in blossom */
    LAT1LON1: () => ({
      set: HALL,
      body: [
        tapestry(250, 62, 140, 172, { from: "hem", orchard: "bloom" }),
        villager(150, 290, VILLAGERS[0], { act: "hop", cls: "feel-happy" }),
        villager(490, 290, VILLAGERS[1], { act: "hop", flip: true, phase: 0.6, cls: "feel-happy" }),
        `<g transform="translate(176 262)"><path d="M-14 0 h28 l-4 -16 h-20z" fill="#c9a06a" stroke="${INK}" stroke-width="1.5"/><path d="M-10 -16 q10 -16 20 0" fill="none" stroke="${INK}" stroke-width="1.8"/><path d="M-14 -6 h28" stroke="#b5473a" stroke-width="2"/></g>`,
      ],
      over: [petals()],
    }),
    LAT1LON2: () => ({
      set: ROAD,
      body: [
        wren(160, 290, { cls: "arm-wave no-page feel-sad" }),
        lark(330, 276, { act: "walk", move: [300, -16], dur: 14, cls: "no-page feel-sad" }),
        group(put("tw/roll", 0, 0, { s: 0.8, rot: -20 }), 318, 214, { move: [300, -16], dur: 14 }),
      ],
    }),
    LAT1LON3: () => ({
      set: VILLAGE, cls: "is-winter", mood: "dusk",
      body: [
        put("tw/tree", 110, 246, { s: 0.9 }), put("tw/tree", 540, 246, { s: 0.95 }),
        villager(270, 290, VILLAGERS[2], { act: "shiver", cls: "feel-weary" }),
        villager(370, 292, VILLAGERS[0], { act: "shiver", flip: true, cls: "look-up feel-doubtful" }),
      ],
      over: [snow(), thought(390, 190, `<text y="8" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${INK}">?</text>`, { r: 20, delay: 1.6 })],
    }),
    LAT1LON4: () => ({
      set: COTTAGE, mood: "dusk",
      body: [
        tapestry(260, 64, 120, 160, { from: "hem", frame: true, orchard: "bloom", grey: "top" }),
        wren(170, 290, { cls: "arm-hold no-page feel-wonder" }),
        put("tw/thread", 214, 238, { s: 0.85, enter: "fade", delay: 1 }),
        `<path class="draw-in" pathLength="1" d="M318 66 C300 120 250 170 224 214" fill="none" stroke="#c8ccd2" stroke-width="2.4" style="animation-delay:1.6s"/>`,
      ],
      over: [glow(320, 66, 40, "#eef2f6", { strength: 0.6 }), glow(214, 220, 30, "#eef2f6", { strength: 0.5 })],
    }),
    LAT1LON5: () => ({
      set: ROAD, mood: "dusk",
      body: [wren(150, 290, { cls: "arm-wave no-page feel-content" }), letterBird(180, 160)],
      over: [snow()],
    }),

    /* ------------------------------------------------- b: Lark's, bare */
    LAT2LON1: () => ({
      set: HALL, mood: "candle",
      body: [
        tapestry(250, 62, 140, 172, { from: "collar", orchard: "bare" }),
        `<g stroke="${INK}" stroke-width="1.3">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${110 + (i % 3) * 22 + (i > 2 ? 11 : 0)}" y="${i > 2 ? 236 : 254}" width="22" height="18" rx="9" fill="#8a5a36"/><circle cx="${110 + (i % 3) * 22 + (i > 2 ? 11 : 0) + 18}" cy="${i > 2 ? 245 : 263}" r="6" fill="#c9a06a"/>`).join("")}</g>`,
        villager(210, 292, VILLAGERS[1], { act: "nod", flip: true, cls: "feel-weary" }),
        villager(480, 290, VILLAGERS[3], { flip: true, cls: "feel-sad" }),
      ],
    }),
    LAT2LON2: () => ({
      set: ROAD,
      body: [
        lark(480, 290, { flip: true, cls: "arm-wave no-page feel-sad" }),
        wren(300, 278, { act: "walk", move: [-260, 18], dur: 14, flip: true, cls: "no-page feel-sad" }),
        group(put("tw/roll", 0, 0, { s: 0.8, rot: 20 }), 312, 218, { move: [-260, 18], dur: 14 }),
      ],
    }),
    LAT2LON3: () => ({
      set: VILLAGE, mood: "dawn",
      body: [
        put("tw/tree", 110, 246, { s: 0.9 }), put("tw/tree", 540, 246, { s: 0.95 }),
        villager(280, 290, VILLAGERS[2], { act: "nod", cls: "look-up feel-doubtful" }),
        villager(370, 292, VILLAGERS[1], { flip: true, phase: 0.7, cls: "feel-doubtful" }),
      ],
      over: [petals(), thought(296, 188, `<text y="8" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${INK}">?</text>`, { r: 20, delay: 1.6 })],
    }),
    LAT2LON4: () => ({
      set: HALL,
      body: [
        haze("#2a1c16", 0.25),
        tapestry(196, 62, 220, 214, { from: "collar", orchard: "bare", knot: true }),
        put("tw/knot", 306, 64, { s: 1.4, act: "pulse", enter: "pop", delay: 0.8 }),
        lark(500, 296, { flip: true, cls: "no-page arm-point feel-surprised", enter: "r" }),
      ],
      over: [glow(306, 64, 50, "#e8ecf0", { strength: 0.5 })],
    }),
    LAT2LON5: () => ({
      set: ROAD,
      body: [
        lark(560, 270, { act: "walk", move: [-420, 24], dur: 18, flip: true, cls: "no-page feel-resolved" }),
        group(put("tw/knot", 0, 0, { s: 0.55 }) + glow(0, 0, 16, "#e8ecf0", { strength: 0.6 }), 538, 222, { move: [-420, 24], dur: 18 }),
      ],
    }),

    /* -------------------------------------------- w: both, edge to edge */
    LAT3LON1: () => ({
      set: HALL,
      body: [
        tapestry(258, 50, 124, 92, { from: "hem", orchard: "bloom" }),
        tapestry(258, 146, 124, 92, { from: "collar", orchard: "bare" }),
        `<rect class="pulse-soft" x="256" y="140" width="128" height="7" fill="#eef2f6"/>`,
        wren(160, 296, { cls: "no-page arm-point feel-happy" }),
        lark(480, 296, { flip: true, cls: "no-page arm-point feel-happy" }),
      ],
    }),
    LAT3LON2: () => ({
      set: HALL, mood: "candle",
      body: [
        haze("#2a1c16", 0.3), clothRing(320, 160),
        wren(104, 296, { cls: "no-page look-up feel-wonder", act: "sway" }),
        lark(536, 296, { flip: true, cls: "no-page look-up feel-wonder", act: "sway", phase: 0.5 }),
      ],
      over: [sparkles(320, 160, 5, 140)],
    }),
    LAT3LON3: () => ({
      set: VILLAGE,
      body: [
        put("tw/tree", 120, 246, { s: 0.95, cls: "turning" }),
        put("tw/tree", 320, 240, { s: 0.8, cls: "turning", phase: 0 }),
        put("tw/tree", 520, 246, { s: 0.95, cls: "turning" }),
        villager(220, 292, VILLAGERS[0], { cls: "feel-wonder" }), villager(420, 292, VILLAGERS[3], { flip: true, cls: "feel-wonder" }),
      ],
    }),
    LAT3LON4: () => ({
      set: COTTAGE,
      body: [
        put("tw/loom", 320, 280, { s: 1.6 }),
        note(250, 70, ["in any order", "you like."], { w: 140, size: 16, rot: 0 }),
        wren(150, 290, { cls: "no-page feel-happy" }),
        lark(490, 290, { flip: true, cls: "no-page feel-happy" }),
      ],
      over: [glow(320, 100, 90, "#fff1c4", { strength: 0.45 }), sparkles(320, 100, 4, 70)],
    }),
    LAT3LON5: () => ({
      set: COTTAGE, mood: "dusk",
      body: [
        put("tw/loom", 400, 280, { s: 1.6 }),
        tapestry(346, 102, 108, 116, { from: "hem", rows: 2 }),
        wren(200, 290, { act: "walk", move: [-260, 0], dur: 10, moveDelay: 1.2, flip: true, cls: "no-page feel-content" }),
        lark(250, 290, { act: "walk", move: [-300, 0], dur: 10, moveDelay: 1.6, flip: true, cls: "no-page feel-content" }),
      ],
    }),

    /* ----------------------------------------------- the loop and after */
    LAT9LON1: (c) => ({
      set: COTTAGE,
      body: [
        put("tw/loom", 320, 280, { s: 1.6 }),
        ...(c.has("loom") ? [tapestry(266, 102, 108, 116, { from: "hem", rows: 1 })] : []),
        note(400, 92, ["weave every thread", "of the world, in any", "order you like."], { w: 124 }),
        put("tw/daughter", 190, 292, { s: 1, shadow: 14, act: "sway", color: "#c96a7a", enter: "l", cls: "feel-curious" }),
        put("tw/daughter", 470, 292, { s: 1, shadow: 14, act: "sway", phase: 1, color: "#6a7f9a", flip: true, enter: "r", cls: "feel-curious" }),
        ...loomItems(c),
      ],
    }),
    LAT9LON2: () => ({
      set: HALL,
      body: [
        tapestry(250, 62, 140, 172, { from: "hem", orchard: "turn" }),
        villager(120, 292, VILLAGERS[2], { act: "walk", move: [420, 0], dur: 10, cls: "feel-curious" }),
        villager(200, 290, VILLAGERS[0], { flip: false, cls: "feel-happy" }),
        villager(460, 290, VILLAGERS[1], { flip: true, phase: 0.6, cls: "feel-happy" }),
      ],
      over: [bubble(214, 196, "Blooming!", { size: 13, delay: 1 }), bubble(452, 196, "Bare!", { size: 13, left: true, delay: 2.4 })],
    }),
  },
};
