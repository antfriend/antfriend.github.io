// The shape of what they know, drawn. What it is stands in finds.mjs (`shape`), and here is only how it looks. There are two pictures of it.
//
// The figure says it as it is. Each eye is a dot, with a petal round it for every kind of story that it knows. Two that know the same story are joined by a line, and the more stories that is, the thicker
// the line. Three that all know one have a face of gold between them. And what stays open in the middle is what none of them could tell the others.
//
// The other one is what they see in the kaleidoscope: the same figure again and again, all the way round, in the colours of whoever looks in. Where there is a hole in what they know there is a hole in the
// picture, and one can see the night through it. So two pictures look alike only if what is known is alike.
import { INK, PAGE, PAINT, star } from "./art.js";
const TAU = Math.PI * 2, UP = -Math.PI / 2, { sin, cos, min, max } = Math, GOLD = "#ffd24a";
// the kinds of story, each in the colour of its page. (In a story about a friend that is the colour of the friend, and here one does not know whose it is)
export const HUE = { ...PAGE, friend:"#a6e07a" };

const disc = (c, x, y, r, fill, edge, w) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill){ c.fillStyle = fill; c.fill(); } if (edge){ c.lineWidth = w; c.strokeStyle = edge; c.stroke(); } };
// a small eye that looks out of the picture
export function dot(c, x, y, r, e){ const P = PAINT[e.cap], I = P && PAINT[e.iris ?? e.cap].iris; disc(c, x, y, r * 1.22, P.skin, INK, r * .2); disc(c, x, y, r * .92, "#fffdf4"); disc(c, x, y, r * .6, I[1], I[3], r * .14); disc(c, x, y, r * .28, INK); disc(c, x - r * .24, y - r * .26, r * .16, "#fff"); }
const petal = (c, from, to, wide) => { const m = from + (to - from) * .58; c.beginPath(); c.moveTo(from, 0); c.quadraticCurveTo(m, wide, to, 0); c.quadraticCurveTo(m, -wide, from, 0); c.closePath(); };
const places = (n, r) => n === 1 ? [[0, 0]] : n === 2 ? [[-r, 0], [r, 0]] : Array.from({ length:n }, (_, i) => { const a = UP + TAU * (i + (n === 4 ? .5 : 0)) / n; return [r * cos(a), r * sin(a)]; });

// `q` is a page of the book of shapes, or what `shape` says, with the eyes that it is about in `eyes`. R is how far it may reach from the middle
export function figure(c, R, q, t = 0, { line = INK, still = false } = {}){
  const n = q.n, r = R * [0, .3, .25, .19, .17, .15, .135, .12, .11][n], P = places(n, R * (n === 2 ? .5 : .63)); c.save(); c.lineJoin = c.lineCap = "round";
  for (const is of q.sails){ c.beginPath(); is.forEach((i, k) => c[k ? "lineTo" : "moveTo"](...P[i])); c.closePath(); c.fillStyle = "rgba(255,210,74,.4)"; c.fill(); }
  for (const edge of [true, false]) for (const [a, b, k] of q.joins){ c.beginPath(); c.moveTo(...P[a]); c.lineTo(...P[b]); c.lineWidth = R * (.04 + .02 * min(k, 5)) + (edge ? R * .055 : 0); c.strokeStyle = edge ? line : GOLD; c.stroke(); }
  P.forEach(([x, y], i) => { const k = q.know[i], a0 = UP + (still ? 0 : t * .25) + i; c.save(); c.translate(x, y); k.forEach((w, j) => { c.save(); c.rotate(a0 + TAU * j / k.length); petal(c, r * .9, r * 2.05, r * .78); c.fillStyle = HUE[w]; c.fill(); c.lineWidth = R * .022; c.strokeStyle = INK; c.stroke(); c.restore(); }); dot(c, 0, 0, r, q.eyes[i]); c.restore(); });
  c.restore();
}

// which of them belong together, if it is in more than one piece
function pieces(q){ const of = Array.from({ length:q.n }, (_, i) => i), root = i => of[i] === i ? i : of[i] = root(of[i]); for (const [a, b] of q.joins) of[root(a)] = root(b); const l = [...new Set(of.map((_, i) => root(i)))]; return of.map((_, i) => l.indexOf(root(i))); }
export function mandala(c, R, q, t = 0){
  const n = q.n, most = max(0, ...q.joins.map(l => l[2])), M = n === 1 ? 2 * max(3, q.know[0].length) : n * (n === 2 ? 2 + min(4, most) : n === 3 ? 2 + (q.faces ? 1 : 0) + (most > 2 ? 1 : 0) : n === 4 ? q.lines > 4 ? 3 : 2 : n < 7 ? 2 : 1), of = pieces(q), sharp = R > 34, line = max(.8, R * .022), at = (i, r) => { const a = UP + TAU * i / M; return [r * cos(a), r * sin(a)]; }, rim = i => R * (.4 - .07 * (of[i % n] % 3));
  c.save(); c.lineJoin = c.lineCap = "round"; { const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, "#4b36a8"); g.addColorStop(1, "#1a1048"); disc(c, 0, 0, R, g); }
  // outside: a petal in the colour of each eye, and between them the kinds of story that it knows
  c.save(); c.rotate(t * .11); for (let i = 0; i < M; i++){ const e = q.eyes[i % n], P = PAINT[e.cap], k = q.know[i % n]; c.save(); c.rotate(TAU * i / M + UP); const far = R * min(.97, .66 + .055 * k.length); petal(c, R * .42, far, R * min(.3, 2.1 / M)); c.fillStyle = P.skin; c.fill(); c.lineWidth = line * 1.3; c.strokeStyle = INK; c.stroke(); petal(c, R * .5, far * .88, R * min(.15, 1.05 / M)); c.fillStyle = P.light; c.fill(); if (sharp) disc(c, R * .7, 0, R * .04, PAINT[e.iris].iris[2]); c.restore();
    c.save(); c.rotate(TAU * (i + .5) / M + UP); k.slice(0, 5).forEach((w, j) => disc(c, R * (.9 - .1 * j), 0, R * (.05 - .004 * j), HUE[w], INK, line)); c.restore(); } c.restore();
  // inside: what they have in common, again and again. It turns the other way
  c.save(); c.rotate(-t * .17); const next = (i, b, s) => { for (let j = 1; j <= M; j++) if (((i + s * j) % M + M) % M % n === b) return ((i + s * j) % M + M) % M; return i; };
  for (let g = 0; g < M; g += n) for (const is of q.sails){ c.beginPath(); is.forEach((i, k) => c[k ? "lineTo" : "moveTo"](...at(g + i, rim(i)))); c.closePath(); c.fillStyle = "rgba(255,210,74,.38)"; c.fill(); }
  const lines = []; if (n === 1) for (let i = 0; i < M; i++) lines.push([i, (i + 2 + q.know[0].length % 2) % M, 1]); else for (const [a, b, k] of q.joins) for (let g = 0; g < M; g += n) for (const s of [1, -1]) lines.push([g + a, next(g + a, b, s), k]);
  for (const edge of [true, false]) for (const [a, b, k] of lines){ c.beginPath(); c.moveTo(...at(a, rim(a))); c.lineTo(...at(b, rim(b))); c.lineWidth = R * (.018 + .009 * min(k, 5)) + (edge ? line * 1.9 : 0); c.strokeStyle = edge ? INK : n === 1 ? PAINT[q.eyes[0].iris].iris[1] : GOLD; c.stroke(); }
  for (let i = 0; i < M; i++) dot(c, ...at(i, rim(i)), R * (M > 9 ? .056 : .07), q.eyes[i % n]); c.restore();
  // and the middle: the night, if there is a hole in it, or else a flower
  if (q.holes > 0){ disc(c, 0, 0, R * .21, "#0b0722", GOLD, line * 1.4); for (let i = 1; i < q.holes && i < 4; i++) disc(c, 0, 0, R * (.21 - .05 * i), null, GOLD, line * .8); c.save(); c.rotate(.2 * sin(t * 1.4)); star(c, 4, R * (.1 + .025 * sin(t * 2.3)), R * .032); c.fillStyle = "#fffbe0"; c.fill(); c.restore(); }
  else { c.save(); c.rotate(t * .3); const m = max(5, M / 2); for (let i = 0; i < m; i++){ c.save(); c.rotate(TAU * i / m); petal(c, 0, R * .22, R * .1); c.fillStyle = PAINT[q.eyes[i % n].iris].iris[1]; c.fill(); c.lineWidth = line * .8; c.strokeStyle = INK; c.stroke(); c.restore(); } disc(c, 0, 0, R * .055, "#fff6c8", INK, line * .8); c.restore(); }
  if (q.voids > 0) disc(c, 0, 0, R * .3, null, "#fffbe0", line); disc(c, 0, 0, R * .985, null, INK, R * .05); disc(c, 0, 0, R * .985, null, GOLD, R * .024); c.restore();
}
