/* The Mapmaker of the Unfinished Sea: a scene for each step.

   Settings: the study (INT.), the atlas open on the desk (close-up), the
   Ledger Sea, the quay, and the fog east of every longitude. The sea is
   built as a theatre builds it, from rows of wave flats; boats, islands
   and the quay stand between the rows. Items: the vial, the light, the
   ring. */

import {
  put, group, waves, fogBanks, haze, gulls, bubble, thought, rings, sparkles, glow, hand, strike,
  stars, moon, INK, HAND,
} from "../kit.js";

const STUDY = "ms/set_study";
const PAGE = "ms/set_page";
const SEA = "ms/set_sea";
const QUAY = "ms/set_quay";
const FOG = "ms/set_fog";

/* A numbered longitude buoy, bobbing. */
function buoy(x, y, label, phase = 0) {
  return group(
    `<path d="M0 -2 v-34" stroke="${INK}" stroke-width="2.4"/>` +
    `<path d="M0 -36 h19 v13 h-19z" fill="#f3ead6" stroke="${INK}" stroke-width="1.5"/>` +
    `<text x="9.5" y="-25.5" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" font-weight="700" fill="${INK}">${label}</text>` +
    `<path d="M-10 2 q10 -14 20 0z" fill="#b5473a" stroke="${INK}" stroke-width="1.5"/>`,
    x, y, { act: "rock", phase });
}

/* Numerals the compass keeps counting, rising off it and fading. */
function counting(x, y, list) {
  return list.map((t, i) => `<text class="num-rise" x="${x + (i % 2 ? 14 : -14)}" y="${y}" text-anchor="middle" font-family="${HAND}" font-size="15" fill="#fff8e0" stroke="${INK}" stroke-width="0.6" style="animation-delay:${(i * 1.1).toFixed(1)}s">${t}</text>`).join("");
}

/* Ash's lighthouse, drawn in the margin: ink lines, no colour. */
function inkLighthouse(x, y, s = 1) {
  return group(
    `<g fill="none" stroke="#5a3a1c" stroke-width="${(1.8 / s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M-40 0 q20 -14 40 -12 q24 -2 40 12"/>` +
    `<path d="M-14 -12 L-9 -96 H9 L14 -12"/>` +
    `<path d="M-12.5 -40 H12.5 M-11 -68 H11"/>` +
    `<path d="M-13 -96 H13 M-8 -96 V-110 H8 V-96 M-11 -110 L0 -120 L11 -110"/>` +
    `<path d="M12 -103 L60 -114 M12 -103 L60 -92" opacity="0.7"/>` +
    `</g>`,
    x, y, { s, cls: "ink-in", enter: "fade", delay: 0.6 });
}

/* The items Isel keeps on her desk, as the reader has found them. */
function deskItems(c, o = {}) {
  const out = [];
  if (c.has("vial")) out.push(put("ms/vial", o.vialX || 214, 224, { s: 0.9 }));
  if (c.has("light")) out.push(put("ms/light", o.lightX || 500, 224, { s: 0.8 }));
  if (c.has("ring")) out.push(put("ms/ring", o.ringX || 152, 180, { s: 0.85, act: "float" }));
  return out;
}

const sea = (o = {}) => waves(o);

export const mapmaker = {
  tokens: ["vial", "light", "ring"],
  accent: "#c9a24a",
  ground: "#1a2a36",
  steps: {
    /* ---------------------------------------------------------- trunk */
    LAT0LON1: (c) => ({
      set: STUDY, mood: "candle",
      body: [
        put("ms/atlas", 340, 226, { s: 1.15 }),
        put("common/candle", 470, 224, { s: 0.9 }),
        ...deskItems(c),
        put("ms/isel", 96, 300, { s: 1.15, shadow: 22, act: "sway", enter: "l", cls: "no-page feel-wonder" }),
      ],
      over: c.all ? [sparkles(340, 200, 5, 50)] : [],
    }),
    LAT0LON2: () => ({
      set: PAGE,
      body: [
        put("ms/island_rock", 176, 214, { s: 0.85, enter: "fade", delay: 0.3 }),
        hand(176, 238, "Thornwick", { anchor: "middle", size: 17, write: true, delay: 0.2 }),
        gulls([[150, 150, 0.8, 120, -90, 9, 0], [190, 160, 0.7, 180, -70, 11, 0.6], [214, 148, 0.75, 240, -40, 12, 1.1], [168, 170, 0.6, 90, -110, 10, 1.6]]),
      ],
    }),
    LAT0LON3: () => ({
      set: PAGE,
      body: [
        put("ms/island_rock", 130, 198, { s: 0.55 }),
        put("ms/island_low", 250, 146, { s: 0.55 }),
        put("ms/island_cliff", 470, 214, { s: 0.6 }),
        strike(130, 198, 130, 292, { color: "#a8553a", width: 1.2, delay: 0.6 }),
        strike(130, 198, 40, 198, { color: "#a8553a", width: 1.2, delay: 0.9 }),
        strike(250, 146, 250, 292, { color: "#a8553a", width: 1.2, delay: 1.4 }),
        strike(470, 214, 470, 292, { color: "#a8553a", width: 1.2, delay: 2 }),
        hand(130, 218, "Thornwick 18·1", { anchor: "middle", size: 12, write: true, delay: 1 }),
        hand(250, 164, "Saltmere 9·2", { anchor: "middle", size: 12, write: true, delay: 1.6 }),
        hand(470, 234, "Gullscar 21·8", { anchor: "middle", size: 12, write: true, delay: 2.2 }),
      ],
    }),
    LAT0LON4: () => ({
      set: PAGE,
      body: [
        hand(372, 120, "This island appears", { size: 19, write: true, delay: 0.4 }),
        hand(372, 150, "on no chart I will", { size: 19, write: true, delay: 1.4 }),
        hand(372, 180, "ever draw.", { size: 19, write: true, delay: 2.4 }),
        hand(470, 226, "— I. V., tomorrow", { size: 14, write: true, delay: 3.4, color: "#7a3a1c" }),
        glow(470, 222, 50, "#fff4c8", { strength: 0.35 }),
      ],
    }),
    LAT0LON5: () => {
      const W = sea();
      return {
        set: SEA,
        body: [
          W[0],
          buoy(250, 238, "7", 0.3), buoy(380, 236, "8", 1.1), buoy(500, 234, "9", 1.9),
          W[1],
          put("ms/fishing_boat", 470, 258, { s: 0.7, act: "rock", move: [-330, 0], dur: 22 }),
          put("ms/fishing_boat", 580, 262, { s: 0.6, act: "rock", phase: 1.2, move: [-360, 0], dur: 26, moveDelay: 3 }),
          W[2], W[3],
          fogBanks({ x0: 470, rows: [{ y: 168, o: 0.8 }, { y: 210, o: 0.9 }, { y: 252, o: 0.95 }] }),
        ],
        over: [gulls([[120, 120, 0.8, 60, 0, 10, 0]])],
      };
    },
    LAT0LON6: () => {
      const W = sea();
      return {
        set: QUAY,
        body: [
          W[0], W[1],
          put("ms/boat", 330, 262, { s: 0.95, act: "rock" }),
          W[2],
          put("ms/quay", 0, 0),
          put("ms/isel", 132, 228, { s: 0.95, shadow: 16, act: "sway", enter: "l", cls: "feel-resolved" }),
          W[3],
        ],
        over: [gulls([[420, 110, 0.9, -60, 10, 12, 0], [480, 130, 0.7, -80, -10, 14, 0.7]])],
      };
    },
    LAT0LON7: () => {
      const W = sea({ paint: "dusk" });
      return {
        set: QUAY, mood: "dusk",
        body: [
          W[0],
          fogBanks({ x0: 500, rows: [{ y: 176, o: 0.75 }, { y: 214, o: 0.85 }] }),
          W[1],
          put("ms/boat", 330, 262, { s: 0.95, act: "rock" }),
          W[2],
          put("ms/quay", 0, 0),
          put("ms/isel", 150, 228, { s: 0.95, shadow: 16, act: "sway", cls: "look-up" }),
          W[3],
        ],
        over: [thought(176, 104, `<text y="9" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="${INK}">?</text>`)],
      };
    },

    /* ------------------------------------- a: draw the island anyway */
    LAT1LON1: () => {
      const W = sea();
      return {
        set: SEA, mood: "dawn",
        body: [
          W[0],
          put("ms/island_cliff", 380, 238, { s: 1, enter: "up", delay: 0.8 }),
          W[1], W[2], W[3],
        ],
        over: [gulls([[600, 90, 0.9, -180, 50, 8, 0], [640, 110, 0.8, -200, 60, 9, 0.5]]), sparkles(380, 170, 4, 50)],
      };
    },
    LAT1LON2: () => ({
      set: PAGE,
      body: [
        hand(88, 120, "appears on no chart", { size: 17, cls: "wobble-text" }),
        hand(88, 146, "I will ever draw.", { size: 17, cls: "wobble-text" }),
        put("ms/island_cliff", 470, 200, { s: 0.6 }),
        `<path class="draw-in" pathLength="1" d="M226 136 C320 90 400 150 452 176" fill="none" stroke="#c43c2c" stroke-width="2.4" stroke-dasharray="1" style="animation-delay:1.6s"/>`,
        hand(330, 104, "drawn at", { size: 12, color: "#c43c2c", write: true, delay: 2.4 }),
      ],
      over: [`<g class="pulse-soft">${glow(150, 132, 90, "#ff7a5a", { strength: 0.3, still: true })}</g>`],
    }),
    LAT1LON3: () => {
      const W = sea({ rough: true });
      return {
        set: SEA,
        body: [
          W[0],
          put("ms/island_rock", 150, 236, { s: 0.8, act: "blur" }),
          put("ms/island_low", 330, 234, { s: 0.8, act: "blur", phase: 0.8 }),
          put("ms/island_cliff", 510, 238, { s: 0.8, act: "blur", phase: 1.5 }),
          W[1], W[2], W[3],
        ],
      };
    },
    LAT1LON4: () => ({
      set: PAGE,
      body: [
        put("ms/island_cliff", 460, 200, { s: 0.6, cls: "fade-out" }),
        put("ms/knife", 470, 196, { s: 1.1, act: "shiver" }),
        `<g class="flakes">${[0, 1, 2, 3, 4].map((i) => `<path class="flake" d="M${452 + i * 7} ${200 + (i % 2) * 4} l3 -2 l1 3z" fill="#4a3a2a" style="animation-delay:${(1.2 + i * 0.5).toFixed(1)}s"/>`).join("")}</g>`,
        put("ms/vial", 540, 290, { s: 1.3, enter: "fade", delay: 0.4 }),
      ],
      over: [sparkles(540, 240, 3, 20)],
    }),
    LAT1LON5: (c) => ({
      set: STUDY, mood: "candle",
      body: [
        put("ms/atlas", 340, 226, { s: 1.15 }),
        put("ms/vial", 430, 224, { s: 0.95 }),
        put("common/candle", 492, 224, { s: 0.9 }),
        ...deskItems(c, { vialX: -100 }),
        put("ms/isel", 96, 300, { s: 1.15, shadow: 22, act: "sway", cls: "no-page feel-content" }),
      ],
      over: [glow(430, 206, 26, "#cfe4ff", { strength: 0.5 })],
    }),

    /* ------------------------------------ b: sail east into the fog */
    LAT2LON1: () => {
      const W = sea();
      return {
        set: SEA,
        body: [
          W[0],
          buoy(560, 236, "9", 0.4),
          W[1],
          put("ms/boat_rower", 160, 262, { s: 0.85, act: "rock", move: [170, 0], dur: 22, color: "#2f4a6e", cls: "feel-curious" }),
          W[2], W[3],
          fogBanks({ x0: 600, rows: [{ y: 190, o: 0.8 }, { y: 232, o: 0.9 }] }),
        ],
        over: [put("ms/compass", 92, 84, { s: 1.3 }), counting(92, 50, ["10", "11", "12", "13", "…"])],
      };
    },
    LAT2LON2: () => {
      const W = sea({ paint: "fog" });
      return {
        set: FOG, mood: "fog", cls: "spin-needle",
        body: [
          W[0], W[1],
          put("ms/boat_rower", 320, 262, { s: 0.85, act: "rock", color: "#2f4a6e", cls: "feel-afraid" }),
          W[2], W[3],
          fogBanks({ rows: [{ y: 150, o: 0.45 }, { y: 200, o: 0.5 }, { y: 262, o: 0.6 }] }),
        ],
        over: [
          put("ms/compass", 320, 92, { s: 1.4 }),
          ...[[320, 40], [384, 96], [320, 152], [256, 96]].map(([x, y], i) => `<text class="pulse-soft" x="${x}" y="${y}" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#5a6b75" style="animation-delay:${-i * 0.5}s">E</text>`),
        ],
      };
    },
    LAT2LON3: () => {
      const W = sea({ paint: "fog" });
      return {
        set: FOG, mood: "fog",
        body: [
          W[0],
          put("ms/lighthouse", 470, 250, { s: 0.9 }),
          put("ms/ash", 508, 236, { s: 0.72, shadow: 12, act: "sway", enter: "fade", delay: 1, cls: "feel-content" }),
          W[1],
          put("ms/boat_rower", 170, 264, { s: 0.8, act: "rock", move: [80, 0], dur: 14, color: "#2f4a6e", cls: "feel-surprised" }),
          W[2], W[3],
          fogBanks({ rows: [{ y: 120, o: 0.4 }, { y: 228, o: 0.6 }] }),
        ],
        over: [bubble(536, 140, "Ash.", { left: true, delay: 2.4 })],
      };
    },
    LAT2LON4: () => {
      const W = sea({ paint: "fog" });
      return {
        set: FOG, mood: "fog",
        body: [
          W[0],
          put("ms/lighthouse", 520, 250, { s: 0.9 }),
          put("ms/ash", 470, 238, { s: 0.78, shadow: 12, act: "sway", flip: true, cls: "arm-hold feel-sad" }),
          W[1],
          put("ms/boat_rower", 330, 264, { s: 0.85, act: "rock", color: "#2f4a6e", cls: "oars-still feel-wonder" }),
          W[2], W[3],
          fogBanks({ rows: [{ y: 120, o: 0.35 }, { y: 250, o: 0.55 }] }),
        ],
        over: [bubble(452, 122, "A name travels lighter.", { left: true, size: 13 })],
      };
    },
    LAT2LON5: (c) => ({
      set: PAGE,
      body: [
        hand(368, 180, "Ash", { size: 30, write: true, delay: 0.8, rot: -90 }),
        glow(362, 168, 46, "#fff3c0", { strength: 0.45 }),
        put("ms/light", 470, 230, { s: 1.1, enter: "fade", delay: 1.8 }),
        ...(c.has("ring") ? [put("ms/ring", 150, 170, { s: 1, act: "float" })] : []),
      ],
    }),

    /* -------------------------------- w: call out across the water */
    LAT3LON1: () => {
      const W = sea({ paint: "dusk" });
      return {
        set: QUAY, mood: "dusk",
        body: [
          W[0],
          fogBanks({ x0: 470, rows: [{ y: 170, o: 0.8 }, { y: 212, o: 0.9 }] }),
          W[1],
          put("ms/boat", 330, 262, { s: 0.95, act: "rock" }),
          W[2],
          put("ms/quay", 0, 0),
          put("ms/isel", 170, 228, { s: 0.95, shadow: 16, act: "sway", cls: "arm-call no-page feel-curious" }),
          W[3],
        ],
        over: [rings(196, 120, { reach: 260 })],
      };
    },
    LAT3LON2: () => {
      const W = sea({ paint: "fog" });
      return {
        set: QUAY, mood: "fog",
        body: [
          W[0], W[1],
          W[2],
          put("ms/quay", 0, 0),
          put("ms/isel", 150, 228, { s: 0.95, shadow: 16, act: "sway", cls: "no-page feel-surprised" }),
          W[3],
          fogBanks({ x0: 300 }),
        ],
        over: [
          glow(520, 150, 60, "#fff3c0", { strength: 0.6 }),
          rings(500, 150, { left: true, reach: 280 }),
          hand(520, 112, "a name", { anchor: "middle", size: 18, color: "#6b4f2a", cls: "pulse-soft" }),
        ],
      };
    },
    LAT3LON3: () => ({
      set: PAGE, mood: "candle",
      body: [haze("#10181c", 0.35)],
      over: [
        glow(320, 170, 120, "#cfe4ff", { strength: 0.35 }),
        put("ms/ring", 320, 170, { s: 3.4, act: "spin", enter: "pop", delay: 0.3, speed: 30 }),
        sparkles(320, 170, 6, 110),
      ],
    }),
    LAT3LON4: (c) => ({
      set: STUDY, mood: "candle",
      body: [
        put("ms/atlas", 340, 226, { s: 1.15 }),
        glow(400, 210, 40, "#fff3c0", { strength: 0.6 }),
        put("common/candle", 490, 224, { s: 0.9 }),
        ...deskItems(c, { ringX: -100 }),
        put("ms/isel", 96, 300, { s: 1.15, shadow: 22, act: "nod", cls: "no-page feel-happy" }),
      ],
      over: [sparkles(400, 200, 4, 26)],
    }),
    LAT3LON5: () => ({
      set: STUDY, mood: "candle",
      body: [
        put("common/candle", 490, 224, { s: 0.9 }),
        put("ms/isel", 230, 306, { s: 1.15, shadow: 22, act: "sway", cls: "no-page arm-give feel-happy" }),
        put("ms/atlas", 266, 248, { s: 0.42, move: [52, 2], dur: 3, moveDelay: 1.2 }),
        put("ms/granddaughter", 352, 306, { s: 1.2, shadow: 16, act: "sway", flip: true, enter: "r", cls: "feel-wonder" }),
      ],
    }),

    /* ----------------------------------------------- the loop and after */
    LAT9LON1: (c) => ({
      set: STUDY, mood: "candle",
      body: [
        put("ms/atlas", 340, 226, { s: 1.15, enter: "fade", delay: 0.4 }),
        put("common/candle", 470, 224, { s: 0.9 }),
        ...deskItems(c),
        put("ms/granddaughter", 110, 300, { s: 1.35, shadow: 18, act: "sway", enter: "l", cls: "feel-wonder" }),
      ],
      over: c.has("light") ? [glow(300, 214, 36, "#fff3c0", { strength: 0.45 })] : [],
    }),
    LAT9LON2: () => {
      const W = sea({ paint: "dusk" });
      return {
        set: SEA, mood: "dusk",
        body: [
          inkLighthouse(360, 194, 0.9),
          W[0], W[1],
          put("ms/boat_rower", 150, 262, { s: 0.85, act: "rock", move: [220, 0], dur: 24, color: "#b5473a", cls: "feel-resolved" }),
          W[2], W[3],
        ],
        over: [
          put("ms/vial", 470, 70, { s: 0.6, act: "float", enter: "fade", delay: 1 }),
          put("ms/light", 520, 66, { s: 0.6, act: "float", phase: 0.7, enter: "fade", delay: 1.6 }),
          put("ms/ring", 570, 52, { s: 0.6, act: "float", phase: 1.4, enter: "fade", delay: 2.2 }),
        ],
      };
    },
  },
};
