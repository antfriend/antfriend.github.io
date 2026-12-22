/* The Census of Hollow Ford: a scene for each step.

   Settings: the census office with its counter, the ford, the street,
   the mill and its wheel, the elders' hall and its bell, the register open
   (close-up), and a valley downstream. Items: the scrap, the pen, the
   margin. */

import { put, group, bubble, thought, sparkles, glow, hand, strike, floodWater, INK, HAND } from "../kit.js";

const OFFICE = "hf/set_counter";
const FORD = "hf/set_ford";
const STREET = "hf/set_street";
const MILL = "hf/set_mill";
const HALL = "hf/set_hall";
const VALLEY = "hf/set_valley";
const PAGE = "hf/set_page";

/* The register's ruled rows: baselines on the left and right pages. */
const ROWS = [74, 100, 126, 152, 178, 204, 230, 256, 282];
const COL = {
  left: { margin: 42, num: 103, name: 130 },
  right: { margin: 330, num: 391, name: 418 },
};

/* One line of the register: a number (or none) and a name. */
function line(side, row, num, name, o = {}) {
  const c = COL[side];
  const y = ROWS[row] - (side === "left" ? row * 0.2 : -row * 0.2);
  const out = [];
  if (num !== null && num !== "") out.push(hand(c.num, y, num, { anchor: "middle", size: o.size || 13, serif: true, color: o.numColor || "#3b2a1c", write: o.write, delay: o.delay }));
  if (name) out.push(hand(c.name, y, name, { size: o.size || 14, color: o.color, write: o.write, delay: o.delay, wet: o.wet }));
  return out.join("");
}

/* A name written in the margin column. */
function marginName(side, row, name, o = {}) {
  const c = COL[side];
  const y = ROWS[row] - (side === "left" ? row * 0.2 : -row * 0.2);
  return hand(c.margin, y, name, { size: o.size || 11, color: o.color || "#5a3a6a", write: o.write, delay: o.delay, cls: o.cls });
}

/* The figure 213, on two small legs, walking off the page. */
function walkingNumber(x, y) {
  const body = `<text x="0" y="-8" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#3b2a1c">213</text>` +
    `<g class="legs"><path class="leg-a" d="M-5 -4 l-3 9" stroke="#3b2a1c" stroke-width="1.6" stroke-linecap="round"/><path class="leg-b" d="M5 -4 l3 9" stroke="#3b2a1c" stroke-width="1.6" stroke-linecap="round"/></g>`;
  return group(body, x, y, { act: "walk", move: [300, 10], dur: 7, moveDelay: 1.4 });
}

/* The counter's items, as the reader has found them. */
function counterItems(c) {
  const out = [];
  if (c.has("scrap")) out.push(put("hf/scrap", 236, 224, { s: 0.9, rot: -8 }));
  if (c.has("pen")) out.push(put("hf/pen", 290, 222, { s: 0.8, rot: 62 }));
  if (c.has("margin")) out.push(put("hf/margin", 470, 224, { s: 0.75 }));
  return out;
}

const mara = (x, y = 262, o = {}) => put("hf/mara", x, y, Object.assign({ s: 1, shadow: 18, act: "sway" }, o));
const tobiah = (x, y = 262, o = {}) => put("hf/tobiah", x, y, Object.assign({ s: 1, shadow: 18, act: "sway" }, o));

export const hollowFord = {
  tokens: ["scrap", "pen", "margin"],
  accent: "#d9b46a",
  ground: "#2a2018",
  steps: {
    /* ---------------------------------------------------------- trunk */
    LAT0LON1: (c) => ({
      set: OFFICE,
      body: [
        put("hf/counter", 0, 0),
        put("hf/register_open", 370, 224, { s: 1.25 }),
        put("common/candle", 548, 222, { s: 0.85 }),
        ...counterItems(c),
      ],
      over: c.all ? [sparkles(370, 190, 5, 60)] : [glow(370, 200, 60, "#fff1c4", { strength: 0.25 })],
    }),
    LAT0LON2: () => ({
      set: FORD,
      body: [mara(40, 268, { act: "walk", move: [400, 0], dur: 16, s: 0.9, cls: "feel-curious" })],
    }),
    LAT0LON3: () => ({
      set: STREET,
      body: [
        mara(60, 290, { act: "walk", move: [470, 0], dur: 18, s: 1, cls: "feel-content" }),
        hand(95, 106, "209", { anchor: "middle", size: 18, serif: true, write: true, delay: 1.5 }),
        hand(260, 104, "210", { anchor: "middle", size: 18, serif: true, write: true, delay: 5.5 }),
        hand(417, 108, "211", { anchor: "middle", size: 18, serif: true, write: true, delay: 9.5 }),
        hand(567, 106, "212", { anchor: "middle", size: 18, serif: true, write: true, delay: 13.5 }),
      ],
    }),
    LAT0LON4: () => ({
      set: MILL,
      body: [
        tobiah(372, 270, { cls: "arm-hammer feel-content", act: "nod" }),
        mara(150, 284, { enter: "l", cls: "look-up feel-doubtful" }),
      ],
      over: [thought(176, 150, `<text y="7" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="${INK}">?</text>`, { r: 22, delay: 2 })],
    }),
    LAT0LON5: () => ({
      set: PAGE,
      body: [
        line("left", 3, "209", "Hannah Dorr"),
        line("left", 4, "210", "the Tull boys"),
        line("left", 5, "211", "Widow Asher"),
        line("left", 6, "212", "Abel Fenn"),
        line("left", 7, "", "Tobiah Wren", { wet: true, color: "#1e2a4a" }),
        walkingNumber(103, 262),
      ],
    }),
    LAT0LON6: () => ({
      set: HALL,
      body: [
        put("hf/elder", 280, 266, { s: 0.95, cls: "feel-resolved", color: "#6a5a7a", shadow: 16, act: "sway", flip: true }),
        put("hf/elder", 350, 268, { s: 1, cls: "feel-resolved", color: "#4f6a6a", shadow: 16, act: "sway", phase: 0.7, flip: true }),
        put("hf/elder", 420, 266, { s: 0.95, cls: "feel-resolved", color: "#7a5a4a", shadow: 16, act: "sway", phase: 1.4, flip: true }),
        mara(160, 286, { enter: "l", cls: "feel-afraid" }),
      ],
    }),
    LAT0LON7: () => ({
      set: MILL,
      body: [
        tobiah(380, 270, { cls: "no-tool feel-content", flip: true }),
        mara(200, 286, { cls: "look-up" }),
      ],
      over: [thought(226, 150, `<text y="7" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${INK}">?</text>`, { r: 22 })],
    }),

    /* ------------------------------------------------ a: strike his name */
    LAT1LON1: () => ({
      set: PAGE,
      body: [
        line("left", 3, "209", "Hannah Dorr"),
        line("left", 4, "210", "the Tull boys"),
        line("left", 5, "211", "Widow Asher"),
        line("left", 6, "212", "Abel Fenn"),
        line("left", 7, "", "Tobiah Wren", { color: "#1e2a4a" }),
        strike(124, ROWS[7] - 6, 236, ROWS[7] - 8, { delay: 1 }),
        hand(470, 200, "212 souls", { anchor: "middle", size: 22, serif: true, write: true, delay: 2.6 }),
        hand(470, 230, "balanced ✓", { anchor: "middle", size: 18, write: true, delay: 3.4, color: "#3f6b4f" }),
      ],
    }),
    LAT1LON2: () => ({
      set: MILL, cls: "still-wheel", mood: "dusk",
      body: [mara(220, 286, { flip: false, cls: "feel-sad" })],
      over: [sparkles(452, 222, 4, 70, "#e8dcc0")],
    }),
    LAT1LON3: () => ({
      set: STREET, mood: "dawn",
      body: [
        mara(300, 292, { cls: "feel-surprised" }),
        floodWater(256, { rise: 36 }),
      ],
    }),
    LAT1LON4: () => ({
      set: MILL, cls: "still-wheel", mood: "dusk",
      body: [
        mara(200, 286, { cls: "arm-point no-book feel-wonder" }),
        put("hf/scrap", 300, 290, { s: 1, enter: "fade", delay: 1 }),
      ],
      over: [glow(300, 276, 40, "#fff1c4", { strength: 0.6 }), sparkles(300, 270, 4, 26)],
    }),
    LAT1LON5: () => ({
      set: FORD, mood: "dusk",
      body: [
        mara(520, 268, { act: "walk", move: [-440, 0], dur: 18, s: 0.9, flip: true, cls: "feel-happy" }),
        group(glow(0, 0, 16, "#fff1c4", { strength: 0.8 }) + put("hf/scrap", 0, 8, { s: 0.45 }), 520, 196, { move: [-440, 0], dur: 18 }),
      ],
    }),

    /* -------------------------------------- b: search to the first page */
    LAT2LON1: () => ({
      set: PAGE,
      body: [
        line("right", 1, "212", "Abel Fenn"),
        line("right", 2, "211", "Widow Asher", { write: true, delay: 0.8 }),
        line("right", 3, "158", "Josiah Pell", { write: true, delay: 1.6 }),
        line("right", 4, "106", "the ford-keeper", { write: true, delay: 2.4 }),
        line("right", 5, "61", "Ruth Calder", { write: true, delay: 3.2 }),
        line("right", 6, "12", "Elias Mott", { write: true, delay: 4 }),
        `<g class="page-turn"><path d="M322 46 Q462 32 606 46 L606 298 Q462 288 322 298Z" fill="#f4ecd6" stroke="${INK}" stroke-width="1.4"/></g>`,
      ],
    }),
    LAT2LON2: () => ({
      set: PAGE,
      body: [
        `<g opacity="0.5">${[0, 1, 2].map((i) => `<path class="flutter" style="animation-delay:${-i * 0.9}s" d="M322 ${46 + i * 3} Q462 ${32 + i * 3} 606 ${46 + i * 3} L606 298 Q462 288 322 298Z" fill="#fbf7ec" stroke="${INK}" stroke-opacity="0.4" stroke-width="1"/>`).join("")}</g>`,
        ...["9", "5", "3", "2", "1"].map((t, i) => `<text class="drain" x="${464 + (i % 2 ? 14 : -10)}" y="96" text-anchor="middle" font-family="Georgia, serif" font-size="${22 - i * 2}" fill="#3b2a1c" style="animation-delay:${(i * 1.2).toFixed(1)}s">${t}</text>`),
        line("left", 2, "106", "the ford-keeper", { color: "#6b5a44" }),
        line("left", 4, "8", "the first millers", { color: "#6b5a44" }),
        line("left", 6, "2", "the miller's house", { color: "#6b5a44" }),
      ],
    }),
    LAT2LON3: () => ({
      set: PAGE,
      body: [
        hand(103, ROWS[1], "—", { anchor: "middle", size: 16, serif: true, color: "#8a7458" }),
        hand(130, ROWS[1] + 4, "Hollow Ford", { size: 23, color: "#6b4f2a", write: true, delay: 0.6 }),
        hand(140, ROWS[3] + 2, "Tobiah Wren", { size: 19, color: "#6b4f2a", write: true, delay: 2.2 }),
        glow(190, 100, 110, "#fff1c4", { strength: 0.3 }),
      ],
    }),
    LAT2LON4: () => ({
      set: MILL,
      body: [
        tobiah(370, 270, { cls: "no-tool feel-content", flip: true }),
        mara(190, 286, { enter: "l", cls: "feel-wonder" }),
      ],
      over: [bubble(360, 150, "Someone has to stand outside the sum.", { left: true, size: 12 })],
    }),
    LAT2LON5: () => ({
      set: MILL,
      body: [
        tobiah(360, 270, { cls: "no-tool arm-give feel-happy", flip: true }),
        mara(210, 286, { cls: "no-book feel-happy" }),
        put("hf/pen", 334, 222, { s: 0.7, rot: -30, move: [-104, 14], dur: 2.6, moveDelay: 2.2 }),
      ],
      over: [sparkles(240, 230, 3, 18)],
    }),

    /* --------------------------- w: ask him to write his own line */
    LAT3LON1: () => ({
      set: MILL,
      body: [
        mara(232, 286, { cls: "arm-give feel-content" }),
        tobiah(352, 270, { cls: "no-tool feel-wonder", flip: true }),
        put("hf/pen", 334, 224, { s: 0.6, rot: -20, enter: "fade", delay: 2.6 }),
      ],
    }),
    LAT3LON2: () => ({
      set: PAGE,
      body: [
        line("left", 5, "211", "Widow Asher"),
        line("left", 6, "212", "Abel Fenn"),
        marginName("left", 7, "T. Wren", { size: 13, color: "#1e2a4a", write: true, delay: 0.8 }),
        glow(62, ROWS[7] - 6, 34, "#fff1c4", { strength: 0.55 }),
        sparkles(62, ROWS[7] - 8, 3, 22),
      ],
    }),
    LAT3LON3: () => {
      const names = ["Odile", "J. Pell", "Mae", "R. Calder", "Bran", "E. Mott", "Ysolde", "Tam", "Wynn"];
      const inks = ["#5a3a6a", "#1e2a4a", "#6b3a2a", "#2f5640", "#7a5a2a"];
      return {
        set: PAGE,
        body: [
          `<rect class="pulse-soft" x="34" y="46" width="50" height="250" fill="#ffe9a8" opacity="0.35"/><rect class="pulse-soft" x="322" y="44" width="50" height="252" fill="#ffe9a8" opacity="0.35"/>`,
          ...names.map((nm, i) => marginName("left", i, nm, { color: inks[i % 5], write: true, delay: 0.4 + i * 0.35 })),
          ...names.map((nm, i) => marginName("right", i, names[(i + 4) % 9], { color: inks[(i + 2) % 5], write: true, delay: 3.6 + i * 0.35 })),
        ],
      };
    },
    LAT3LON4: () => ({
      set: PAGE,
      body: [
        ...[0, 1, 2, 3, 4, 5, 6].map((i) => marginName("right", i, ["Odile", "Tam", "Wynn", "Bran", "Mae", "J. Pell", "Ysolde"][i], { color: "#8a7a6a" })),
        marginName("right", 7, "Mara Quill", { size: 14, color: "#1e2a4a", write: true, delay: 0.8 }),
        hand(330, ROWS[8] + 2, "next year, downstream", { size: 10, color: "#6b4f2a", write: true, delay: 2.2 }),
        glow(372, ROWS[7] - 4, 58, "#fff1c4", { strength: 0.45 }),
      ],
    }),
    LAT3LON5: () => ({
      set: VALLEY, mood: "dawn",
      body: [mara(150, 282, { s: 0.95, enter: "l", cls: "no-book feel-wonder" })],
      over: [sparkles(300, 240, 5, 70)],
    }),

    /* ----------------------------------------------- the loop and after */
    LAT9LON1: (c) => ({
      set: VALLEY,
      body: [
        put("hf/register_open", 492, 246, { s: 0.42 }),
        mara(440, 272, { s: 0.95, cls: "arm-write no-book feel-content" }),
        ...(c.has("pen") ? [put("hf/pen", 470, 236, { s: 0.42, rot: 40 })] : []),
        ...(c.has("scrap") ? [put("hf/scrap", 520, 248, { s: 0.4 })] : []),
      ],
      over: c.has("margin") ? [glow(478, 238, 18, "#fff1c4", { strength: 0.7 })] : [],
    }),
    LAT9LON2: () => ({
      set: VALLEY, mood: "dawn",
      body: [
        `<g fill="#9b958a" stroke="${INK}" stroke-width="1.4"><ellipse cx="246" cy="296" rx="16" ry="5"/><ellipse cx="286" cy="290" rx="15" ry="5"/><ellipse cx="324" cy="282" rx="14" ry="4.5"/><ellipse cx="356" cy="272" rx="13" ry="4"/></g>`,
        put("hf/register_open", 492, 246, { s: 0.42 }),
        put("hf/scrap", 474, 240, { s: 0.38, rot: -10 }),
        put("hf/pen", 506, 238, { s: 0.38, rot: 50 }),
        put("hf/margin", 520, 244, { s: 0.3 }),
        mara(560, 270, { s: 0.95, flip: true, cls: "no-book feel-happy" }),
        put("hf/boy", 120, 300, { s: 0.95, shadow: 12, act: "walk", cls: "feel-curious", move: [230, -26], dur: 12, moveDelay: 0.6 }),
      ],
      over: [sparkles(492, 220, 3, 24)],
    }),
  },
};
