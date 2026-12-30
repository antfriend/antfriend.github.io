// The deep one, drawn: a diver of the Eyequarium, grown as big as a harbor. SHANTY calls it Fathom and WEAVE
// calls it the Leviathan, and both draw it with this (tools/shanty_stage.mjs, tools/weave_stage.mjs).
import { INK, f, f1, kf, g, at, loop } from "./stage.mjs";
import { PAINT } from "../../toot_toot_toons/aquarium/art.js";

const ink = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const cos = (a, r = 1) => r * Math.cos(a * Math.PI / 180), sin = (a, r = 1) => r * Math.sin(a * Math.PI / 180);
const many = (n, fn) => Array.from({ length:n }, (_, i) => fn(i)).join("");
const SEA = PAINT[1];

// in that game's own paint
const HULL = SEA.skin, BELLY = SEA.dark, CUP = SEA.light;
/* The frill round the neck of a ball of 100, `S` degrees to each side of straight down, in `n` scallops. */
function frill(P, n, S){
  const out = (a, k) => `${f1(sin(a, 100 * k))} ${f1(cos(a, 100 * k))}`, scallops = many(n, i => { const z = -S + 2 * S * (i + 1) / n; return `Q${out(z - S / n, 1.44)} ${out(z, 1.21)}`; });
  return g(loop("transform:scale(1)", "transform:scale(1.035)", 1.8), `<path d="M${out(-S - 5, .8)}L${out(-S, 1.21)}${scallops}L${out(S + 5, .8)}Z" fill="${P.skin}" ${ink(8)}/><path d="${many(n - 1, i => { const a = -S + 2 * S * (i + 1) / n; return `M${out(a, 1.05)}L${out(a, 1.17)}`; })}" ${ink(5)} style="stroke:${P.dark}"/>`);
}
/* What is behind its ball of 100: the ears it swims with, up, and the frill round its neck, down. As in
   toot_toot_toons/aquarium/art.js, but the frill goes further round, for here one looks it in the face. */
function body(turn = 0){
  const ear = s => `<g transform="translate(${s * 66} -58) scale(${s} 1)">` + g(loop("transform:rotate(12deg)", "transform:rotate(34deg)", 1.25), `<path d="M-8 18C16-56 88-88 112-50C126-16 80 34-8 36Z" fill="${HULL}" ${ink(8)}/><path d="M22 0Q46-42 86-44" fill="none" stroke="${CUP}" stroke-width="9" stroke-linecap="round" opacity=".75"/>`) + "</g>";
  return `<g transform="rotate(${turn})">` + ear(-1) + ear(1) + frill(SEA, 8, 112) + "</g>";
}
// the character, for a cast (stage.mjs)
const DIVER = { iris:SEA.iris, irisR:58, skin:HULL, hair:BELLY, limbs:false, brow:false, behind:() => body() };

/* A tentacle from (0, 0) towards +x: `n` joints, each bending `bend` degrees more than the last and swaying
   `sway` about that, a wave going down it once in `T` seconds. Ink, then skin, then suckers, so that no
   joint shows. The suckers are along the side `side` (1 or -1). */
function tentacle(n, len, w0, w1, bend, sway, T, phase, side = 1, fill = HULL, P = SEA){
  const w = i => w0 + (w1 - w0) * i / n, moves = Array.from({ length:n }, (_, i) => kf(Array.from({ length:13 }, (_, j) => [T * j / 12, `transform:rotate(${f1((typeof bend === "function" ? bend(i) : bend) + sway * Math.sin((j / 12 - phase - i * .11) * 2 * Math.PI))}deg)`]), T));
  const limb = pass => { const e = pass ? 0 : 5.5, us = len > 26 ? [.2, .7] : [.5], piece = i => { const a = w(i) / 2 + e, b = w(i + 1) / 2 + e;
    return g(moves[i], (pass < 2 ? `<path d="M0 ${f1(-a)}L${len} ${f1(-b)}A${f1(b)} ${f1(b)} 0 0 1 ${len} ${f1(b)}L0 ${f1(a)}A${f1(a)} ${f1(a)} 0 0 1 0 ${f1(-a)}Z" fill="${pass ? fill : INK}"/>` : us.map(u => `<circle cx="${f1(len * u)}" cy="${f1(side * w(i + u) * .24)}" r="${f1(w(i + u) * .18)}" fill="${P.light}" stroke="${P.dark}" stroke-width="1.6"/>`).join("")) + (i + 1 < n ? `<g transform="translate(${len} 0)">${piece(i + 1)}</g>` : "")); }; return piece(0); };
  return limb(0) + limb(1) + limb(2);
}
/* Its tentacles from the front, round a head whose ball is 100: some behind it, and some in front, which come
   up at both sides of the eye and curl over. */
const curl = (x, y, a, side, i, k = 1, T = 4.8) => at(x, y, tentacle(16, 17, 50, 8, j => side * (j < 5 ? -3 : 15), 2.8, T, i * .23, side), ` rotate(${a}) scale(${k})`);
const arms = (T = 4.8) => curl(-262, 130, -100, -1, 0, 1.05, T) + curl(290, 120, -72, 1, 1, .9, T);
const foreArms = (T = 4.8) => curl(-172, 120, -106, -1, 2, .92, T) + curl(182, 122, -76, 1, 3, .9, T);
const rise = (x, y, r, inner) => at(x, y, inner, ` scale(${f(r / 100)})`);

export { ink, sin, cos, many, SEA, HULL, BELLY, frill, body, tentacle, arms, foreArms, rise, DIVER };
