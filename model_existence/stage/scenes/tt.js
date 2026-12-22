/* Tootle and the Lantern Belief: a scene for each step.

   Settings: the big field (by day, at dawn, at dusk, under the stars),
   inside Tootle (its beliefs, each a bubble with how sure Tootle is), the
   dream corner, and the field in the storm. The fleet: Tootle, Pip, Bolt
   and friends. Items: the spark, the lantern, the name. */

import { put, art, group, bubble, thought, belief, sparkles, sparkle, glow, hand, rain, lightning, stars, moon, INK, HAND } from "../kit.js";

const FIELD = "tt/set_field";
const MIND = "tt/set_mind";
const DREAM = "tt/set_dream";
const STORM = "tt/set_storm";

const FLEET = ["#c9b4f0", "#ffd9a0", "#a0d8ff", "#b8e6a0", "#f0b4c9"];

const tootle = (x, y = 284, o = {}) => put("tt/tootle", x, y, Object.assign({ s: 1, shadow: 20, act: "sway" }, o));
const pip = (x, y = 286, o = {}) => put("tt/pip", x, y, Object.assign({ s: 1, shadow: 16, act: "bounce" }, o));
const bolt = (x, y = 286, o = {}) => put("tt/bolt", x, y, Object.assign({ s: 1, shadow: 22, act: "sway" }, o));
const robot = (x, y, i, o = {}) => put("tt/robot", x, y, Object.assign({ s: 0.85, shadow: 14, act: "sway", color: FLEET[i % FLEET.length], phase: i * 0.6 }, o));

/* The lantern, drawn inside a belief bubble. */
const lanternInner = () => `<g transform="translate(0 22) scale(0.6)">${art("tt/lantern")}</g>`;
const tootleInner = () => `<g transform="translate(0 25) scale(0.47)">${art("tt/tootle")}</g>`;

/* Not sure, not unsure: a gauge whose needle will not settle. */
function gauge(x, y) {
  const dial = `<path d="M-46 0 A46 46 0 0 1 46 0" fill="none" stroke="#8fe6d2" stroke-width="3" stroke-opacity="0.6"/>` +
    `<g stroke="#8fe6d2" stroke-width="2" stroke-opacity="0.7">${[-80, -40, 0, 40, 80].map((a) => { const r = (a - 90) * Math.PI / 180; return `<line x1="${(Math.cos(r) * 40).toFixed(1)}" y1="${(Math.sin(r) * 40).toFixed(1)}" x2="${(Math.cos(r) * 47).toFixed(1)}" y2="${(Math.sin(r) * 47).toFixed(1)}"/>`; }).join("")}</g>` +
    `<text x="-52" y="16" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="10" fill="#8fe6d2">0</text>` +
    `<text x="52" y="16" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="10" fill="#8fe6d2">255</text>` +
    `<text x="0" y="18" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="12" font-weight="700" fill="#ffe9a8">128</text>`;
  const needle = group(`<path d="M0 0 L-3 -6 L0 -40 L3 -6Z" fill="#ffe9a8" stroke="${INK}" stroke-width="1.2"/>`, 0, 0, { act: "wobble" });
  return `<g transform="translate(${x} ${y})">${dial}${needle}<circle r="4" fill="#ffe9a8" stroke="${INK}" stroke-width="1.2"/></g>`;
}

/* Arrows in a robot's bubble: very sure, all wrong. */
const arrowBubble = (x, y, a, delay, left) => bubble(x, y, a + "!", { size: 16, delay, left, w: 42 });

/* The items Tootle has found, near Tootle. */
function carried(c, x, y) {
  const out = [];
  if (c.has("spark")) out.push(put("tt/spark", x - 40, y - 96, { s: 0.55, act: "float" }));
  if (c.has("lantern")) out.push(put("tt/lantern", x + 38, y - 2, { s: 0.7, act: "sway", phase: 0.5 }));
  if (c.has("name")) out.push(put("tt/name", x + 16, y - 86, { s: 0.55, act: "sway", phase: 1 }));
  return out;
}

export const tootle_ = {
  tokens: ["spark", "lantern", "name"],
  accent: "#8fe6d2",
  ground: "#16232a",
  steps: {
    /* ---------------------------------------------------------- trunk */
    LAT0LON1: (c) => ({
      set: FIELD,
      body: [
        pip(190, 290, { enter: "l", delay: 0.2 }),
        bolt(460, 290, { enter: "r", delay: 0.4, phase: 0.8 }),
        tootle(320, 286, { act: "hop", cls: "feel-happy arm-hello" }),
        ...carried(c, 320, 286),
      ],
      over: [bubble(336, 186, "Beep!", { delay: 1.4 }), ...(c.all ? [sparkle(250, 60, 7), sparkle(330, 44, 8, "#fff4c8", 0.6), sparkle(410, 62, 7, "#fff4c8", 1.2)] : [])],
    }),
    LAT0LON2: () => ({
      set: MIND,
      body: [
        belief(200, 130, { icon: "sun", conf: 250, enter: "pop", enterDelay: 0.4 }),
        belief(320, 110, { icon: "friend", conf: 240, enter: "pop", enterDelay: 2, phase: 0.8 }),
        belief(440, 130, { icon: "rain", conf: 230, enter: "pop", enterDelay: 3.6, phase: 1.6 }),
        hand(320, 240, "a belief a day", { anchor: "middle", size: 16, color: "#8fe6d2" }),
      ],
    }),
    LAT0LON3: () => ({
      set: MIND, mood: "night",
      body: [
        belief(220, 140, { icon: "sun", conf: 250, phase: 0.2 }),
        belief(320, 120, { icon: "friend", conf: 240, phase: 1 }),
        belief(420, 140, { icon: "rain", conf: 230, phase: 1.8 }),
      ],
      over: [
        moon(540, 70, 16),
        ...["z", "z", "Z"].map((z, i) => `<text class="num-rise" x="${520 + i * 16}" y="${150 - i * 8}" font-family="${HAND}" font-size="${16 + i * 4}" fill="#e8dcff" style="animation-delay:${i * 0.9}s">${z}</text>`),
        sparkles(320, 130, 5, 130, "#e8dcff"),
      ],
    }),
    LAT0LON4: () => ({
      set: MIND,
      body: [
        belief(320, 112, { lantern: true, inner: lanternInner(), conf: 128, r: 34, enter: "pop", enterDelay: 0.6, noBar: true }),
        gauge(320, 236),
      ],
    }),
    LAT0LON5: () => ({
      set: FIELD,
      body: [
        pip(180, 290, { act: "bounce" }),
        bolt(470, 290, { act: "nod", cls: "feel-resolved" }),
        tootle(320, 286, { cls: "feel-doubtful" }),
      ],
      over: [
        bubble(196, 210, "Delete it, it's broken!", { size: 12, delay: 0.8 }),
        bubble(456, 200, "Just decide!", { size: 14, left: true, delay: 2.6 }),
        thought(330, 186, `<g transform="scale(0.8)">${lanternInner()}</g>`, { r: 22, delay: 4 }),
      ],
    }),
    LAT0LON6: () => ({
      set: MIND, mood: "night",
      body: [put("tt/lantern", 320, 224, { s: 2.3, act: "float", enter: "fade", delay: 0.3 })],
      over: [glow(320, 160, 110, "#ffe9a8", { strength: 0.5 }), sparkles(320, 150, 4, 70)],
    }),
    LAT0LON7: () => ({
      set: FIELD, mood: "dusk",
      body: [
        pip(160, 290, { act: "sway" }),
        bolt(490, 290),
        tootle(320, 286, { cls: "feel-doubtful" }),
      ],
      over: [thought(330, 186, `<g transform="translate(-14 0) scale(0.7)">${lanternInner()}</g><text x="16" y="8" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${INK}">?</text>`, { r: 26 })],
    }),

    /* -------------------------------------- a: delete the lantern belief */
    LAT1LON1: () => ({
      set: MIND,
      body: [
        belief(220, 150, { icon: "sun", conf: 250, act: "hop", phase: 0.2 }),
        belief(420, 150, { icon: "rain", conf: 230, act: "hop", phase: 0.8 }),
        `<g class="fade-out">${belief(320, 112, { lantern: true, inner: lanternInner(), conf: 128, noBar: true })}</g>`,
      ],
      over: [sparkles(320, 112, 7, 60), bubble(340, 230, "Beep.", { delay: 2.2 })],
    }),
    LAT1LON2: () => ({
      set: STORM, mood: "storm",
      body: [
        robot(150, 290, 0, { act: "shiver", cls: "feel-afraid" }),
        tootle(320, 288, { act: "shiver", cls: "feel-afraid" }),
        robot(480, 290, 2, { act: "shiver", cls: "feel-afraid" }),
      ],
      over: [rain({ heavy: true }), lightning()],
    }),
    LAT1LON3: () => ({
      set: STORM, mood: "storm",
      body: [
        robot(260, 288, 0, { act: "roll", move: [-180, 0], dur: 9, cls: "look-left" }),
        robot(360, 290, 1, { act: "roll", move: [170, 0], dur: 10, cls: "look-right" }),
        bolt(420, 292, { act: "roll", move: [-60, 0], dur: 12, s: 0.9, cls: "look-left" }),
        pip(220, 292, { act: "roll", move: [90, 0], dur: 8, cls: "look-right" }),
      ],
      over: [rain(), arrowBubble(250, 220, "←", 0.6, true), arrowBubble(370, 222, "→", 1.4), arrowBubble(230, 228, "→", 2.2), arrowBubble(430, 208, "↖", 3, true), lightning()],
    }),
    LAT1LON4: () => ({
      set: DREAM,
      body: [
        `<rect x="404" y="212" width="92" height="56" rx="4" fill="#ffe9a8" opacity="0.25" class="pulse-soft"/>`,
        belief(450, 186, { lantern: true, inner: lanternInner(), conf: 128, r: 26, enter: "up", enterDelay: 1 }),
        tootle(220, 284, { s: 0.9, cls: "feel-wonder" }),
      ],
      over: [glow(450, 186, 60, "#ffe9a8", { strength: 0.45 })],
    }),
    LAT1LON5: () => ({
      set: STORM, mood: "storm",
      body: [
        tootle(330, 288, { cls: "feel-resolved" }),
        put("tt/lantern", 372, 286, { s: 0.9, act: "sway" }),
        robot(120, 292, 0, { act: "roll", move: [130, 0], dur: 10, cls: "look-right" }),
        robot(560, 292, 1, { act: "roll", move: [-120, 0], dur: 11, flip: true, cls: "look-right" }),
        pip(80, 294, { act: "roll", move: [120, 0], dur: 12, cls: "look-right" }),
      ],
      over: [rain(), glow(372, 262, 90, "#ffe9a8", { strength: 0.55 })],
    }),

    /* ---------------------------------------- b: keep it, even unsure */
    LAT2LON1: () => ({
      set: FIELD,
      body: [
        pip(170, 290, { act: "bounce", cls: "feel-happy" }),
        bolt(480, 290, { act: "nod" }),
        tootle(320, 286, { cls: "feel-content" }),
        put("tt/lantern", 358, 282, { s: 0.85, act: "sway" }),
      ],
      over: [bubble(186, 214, "Hee hee!", { size: 13, delay: 0.6 }), glow(358, 258, 50, "#ffe9a8", { strength: 0.35 })],
    }),
    LAT2LON2: () => ({
      set: STORM, mood: "storm",
      body: [
        ...[[150, 290], [250, 292], [410, 292], [510, 290]].map(([x, y], i) => robot(x, y, i, { cls: "feel-afraid" })),
        tootle(330, 288, { cls: "feel-resolved" }),
      ],
      over: [
        rain(),
        belief(150, 196, { icon: "sun", conf: 250, r: 18, noBar: true, dark: true, delay: 1 }),
        belief(250, 190, { icon: "home", conf: 240, r: 18, noBar: true, dark: true, delay: 2.4 }),
        belief(410, 190, { icon: "rain", conf: 230, r: 18, noBar: true, dark: true, delay: 3.8 }),
        belief(510, 196, { icon: "friend", conf: 230, r: 18, noBar: true, dark: true, delay: 5.2 }),
        belief(330, 176, { lantern: true, inner: lanternInner(), conf: 128, r: 20, noBar: true }),
        lightning(),
      ],
    }),
    LAT2LON3: () => ({
      set: STORM, mood: "storm",
      body: [put("tt/lantern", 320, 250, { s: 2, act: "float" })],
      over: [rain({ heavy: true }), glow(320, 190, 120, "#ffe9a8", { strength: 0.6 }), sparkles(320, 190, 4, 60)],
    }),
    LAT2LON4: () => ({
      set: STORM, mood: "storm",
      body: [
        put("tt/lantern", 320, 286, { s: 1 }),
        robot(250, 290, 0, { enter: "l", delay: 0.4, cls: "feel-wonder" }),
        pip(200, 294, { enter: "l", delay: 1.2, act: "sway", cls: "feel-wonder" }),
        robot(392, 290, 2, { enter: "r", delay: 0.8, flip: true, cls: "feel-wonder" }),
        bolt(450, 294, { enter: "r", delay: 1.6, s: 0.9, cls: "feel-wonder" }),
        tootle(320, 300, { s: 0.85, enter: "up", delay: 2, cls: "feel-content" }),
      ],
      over: [rain(), glow(320, 250, 120, "#ffe9a8", { strength: 0.6 })],
    }),
    LAT2LON5: () => ({
      set: FIELD, mood: "dawn",
      body: [
        ...[110, 210, 430, 530].map((x, i) => robot(x, 290, i, { act: "hop", phase: i * 0.3, cls: "feel-happy" })),
        ...[110, 210, 430, 530].map((x, i) => put("tt/lantern", x + 26, 286, { s: 0.55, act: "sway", phase: i * 0.4, enter: "pop", delay: 0.6 + i * 0.5 })),
        tootle(320, 288, { act: "hop", cls: "feel-happy" }),
        put("tt/lantern", 356, 286, { s: 0.7, act: "sway" }),
      ],
    }),

    /* -------------------------------- w: ask the belief what it's about */
    LAT3LON1: () => ({
      set: MIND,
      body: [
        belief(400, 120, { lantern: true, inner: lanternInner(), conf: 128, r: 32, noBar: true }),
        tootle(240, 284, { s: 1.1, cls: "feel-curious" }),
      ],
      over: [bubble(260, 168, "What are you about?", { size: 13, delay: 0.8 })],
    }),
    LAT3LON2: () => ({
      set: MIND,
      body: [
        belief(320, 132, { lantern: true, inner: tootleInner(), conf: 128, r: 46, noBar: true, enter: "pop", enterDelay: 0.3 }),
      ],
      over: [bubble(352, 76, "About you.", { size: 14, delay: 1.6 }), sparkles(320, 132, 5, 70)],
    }),
    LAT3LON3: () => ({
      set: DREAM,
      body: [
        belief(170, 110, { lantern: true, inner: lanternInner(), conf: 128, r: 30, noBar: true }),
        `<g class="fade-out" style="animation-delay:2.6s"><rect x="70" y="164" width="200" height="16" rx="3" fill="#ffe08a" stroke="${INK}" stroke-width="1.6"/>${Array.from({ length: 19 }, (_, i) => `<path d="M${80 + i * 10} 164 v${i % 5 ? 5 : 9}" stroke="${INK}" stroke-width="1.2"/>`).join("")}</g>`,
        tootle(300, 286, { act: "nod", cls: "feel-content" }),
      ],
      over: [thought(324, 192, `<path d="M-10 -4 q10 -10 20 0 M-12 6 q12 6 24 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`, { r: 18, delay: 3.4 })],
    }),
    LAT3LON4: () => ({
      set: MIND,
      body: [
        `<path class="pulse-soft" d="M590 40 V284" stroke="#ffe9a8" stroke-width="2" stroke-dasharray="6 6"/>`,
        hand(560, 56, "edge", { anchor: "middle", size: 12, color: "#ffe9a8" }),
        belief(300, 140, { lantern: true, inner: lanternInner(), conf: 128, r: 32, noBar: true }),
        put("tt/name", 300, 146, { s: 1.1, move: [262, -36], dur: 3, moveDelay: 1.4, act: "sway" }),
      ],
      over: [sparkles(562, 112, 4, 28)],
    }),
    LAT3LON5: () => ({
      set: FIELD, mood: "night",
      back: [stars(16, 3, 140), moon(110, 84, 18)],
      body: [
        tootle(320, 286, { act: "hop", cls: "feel-happy" }),
        put("tt/lantern", 358, 284, { s: 0.85, act: "sway" }),
        put("tt/name", 300, 200, { s: 0.6, act: "sway", phase: 0.4 }),
      ],
      over: [glow(352, 258, 110, "#ffe9a8", { strength: 0.55 })],
    }),

    /* ----------------------------------------------- the loop and after */
    LAT9LON1: (c) => ({
      set: FIELD, mood: "dawn",
      body: [
        pip(180, 290, { act: "sway" }),
        bolt(470, 290),
        tootle(320, 286, { act: "hop", cls: "feel-happy arm-hello" }),
        ...carried(c, 320, 286),
      ],
      over: [
        bubble(336, 186, c.has("name") ? "Good morning!" : "Beep!", { delay: 1.6, size: c.has("name") ? 13 : 15 }),
        `<g class="fade-out" style="animation-delay:0.4s"><circle cx="320" cy="140" r="14" fill="none" stroke="#8fe6d2" stroke-width="3"/><path d="M320 128 v12" stroke="#8fe6d2" stroke-width="3" stroke-linecap="round"/></g>`,
      ],
    }),
    LAT9LON2: () => ({
      set: FIELD, mood: "night",
      back: [stars(20, 7, 120), moon(560, 60, 14)],
      body: [
        ...[120, 220, 420, 520].map((x, i) => robot(x, 290, i, { act: "sway", cls: "feel-content" })),
        tootle(320, 288, { cls: "feel-content" }),
      ],
      over: [
        put("tt/spark", 220, 84, { s: 0.9, act: "float", enter: "fade", delay: 0.5 }),
        put("tt/lantern", 320, 92, { s: 0.85, act: "float", phase: 0.6, enter: "fade", delay: 1.4 }),
        put("tt/name", 420, 92, { s: 0.85, act: "float", phase: 1.2, enter: "fade", delay: 2.3 }),
        ...[120, 220, 320, 420, 520].map((x) => glow(x, 252, 30, "#ffe9a8", { strength: 0.3 })),
      ],
    }),
  },
};
