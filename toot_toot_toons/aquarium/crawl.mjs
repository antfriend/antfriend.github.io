// How the one that the picture is of gets out of the tank (finds.mjs), up on the dock, and along it to the next tank.
//
// Nobody has shown it how that is done, so it has to find out. Its first bubble bursts, and the second one holds. Then it gets hold of the planks with two of its arms, pulls itself up, and looks over the edge: but
// the planks are wet, and its hands slip. So the next time it takes the post, and more arms, and heaves itself up, bubble and all. Up there it shakes itself, looks back, and waves. It crawls on, one hand after
// the other, until it falls over, and finds out that what is round can roll.
//
// Everything in here goes by the beats since it has set out, and by nothing else: where it is, where its hands are, how its bubble is squeezed, and what it looks at. The rules need only the first of these
// (`onward`), and the rest is for those who draw it (view.js, lab.js, pier.js). All of it is measured in `R`, which is how big its bubble is, from the corner of the dock.
import { clamp, mix } from "./sim.mjs"; import { FAR, pier } from "./dock.mjs";
const { sin, cos, exp, abs, min, max, floor, atan2, hypot, PI } = Math, TAU = PI * 2, soft = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, up = (at, a, z) => clamp((at - a) / (z - a), 0, 1);

export const BALL = 1.72;                     // how much bigger its bubble is than it is itself
// when what happens, in beats. Most of it is on a beat, for one can hear it too
export const SWIMS = 8, BURSTS = 12, MORE = 13, HOLDS = 18, REACHES = 19, GRIPS = 21, PEEPS = 23, SLIPS = 26, CLINGS = 29, TUGS = [30, 31, 32], OVER = 33, SHAKES = 34.5, WAVES = 35.75, CRAWLS = 39, STEPS = 4, ROLLS = CRAWLS + STEPS, RUNS = ROLLS + 2.5, LEAPS = ROLLS + 5, GONE = LEAPS + 3;
/* What is told of it: [beat, what, which one]. A `slap` is a hand that comes down on the wood, a `haul` is a heave, and a `pad` is a step */
export const CUES = [[SWIMS, "bubbles"], [BURSTS, "pops"], [MORE, "wraps"], [HOLDS, "holds"], [REACHES, "reaches"], [GRIPS, "slap", 0], [GRIPS + 1, "slap", 1], [PEEPS, "peeps"], [SLIPS - .25, "slips"], [SLIPS + .5, "falls"], [CLINGS, "clings"], [CLINGS + .5, "slap", 2], ...TUGS.map((b, i) => [b, "haul", i]), [OVER + .75, "flops"], [SHAKES, "shakes"], [WAVES, "waves"], ...Array.from({ length:STEPS }, (_, i) => [CRAWLS + i, "pad", i]), [ROLLS, "rolls"], [RUNS, "runs"], ...Array.from({ length:LEAPS - ROLLS - 1 }, (_, i) => [ROLLS + 1 + i, "roll", i]), [LEAPS, "leaps"]];

/* ---- where it is ---- */
// it lies against the corner of the dock, and turns round that: 180 is beside it, and 270 is on top of it
const round = (a, k = .95) => [cos(a * PI / 180) * k, sin(a * PI / 180) * k], FLOATS = [-1.2, .55], LIES = [.66, -1];
const CLIMB = [[HOLDS, -1.3, 1.45], [REACHES + .5, ...FLOATS], [PEEPS - .1, -1.14, .5], [PEEPS + .45, ...round(199)], [PEEPS + 1, ...round(191)], [SLIPS - .5, ...round(188)], [SLIPS + .45, -1.24, .62], [SLIPS + 1.1, -1.28, 1.2], [SLIPS + 2.4, ...FLOATS], [TUGS[0] - .05, -1.1, .46], [TUGS[0] + .45, ...round(194)], [TUGS[1], ...round(187)], [TUGS[1] + .45, ...round(221)], [TUGS[2], ...round(213)], [TUGS[2] + .45, ...round(248)], [OVER - .05, ...round(241)], [OVER + .45, ...round(281, 1.1)], [OVER + .75, ...LIES]];
const along = (list, at) => { let i = 0; while (i < list.length - 2 && at > list[i + 1][0]) i++; const a = list[i], z = list[i + 1], u = soft((at - a[0]) / (z[0] - a[0])); return [mix(a[1], z[1], u), mix(a[2], z[2], u)]; };
const PACE = .74, far = at => { const q = clamp(at - CRAWLS, 0, STEPS), n = floor(q); return LIES[0] + PACE * (n + .25 * (q - n) + .75 * soft((q - n) * 1.25)); };          // one pull for each step
const stands = at => soft((at - SHAKES - .8) / .5) * (1 - soft((at - ROLLS) / .3)), lands = at => max(0, at - OVER - .75);          // how far it has got up on its arms, and for how long it has been on the dock
export function onward(s, b, at){
  const p = pier(s), R = b.R * BALL, near = [p.left - R * .4, s.top + R * 1.9], by = ([x, y]) => [p.left + x * R, p.y + y * R], go = ([a, z], [c, d], k) => [mix(a, c, k), mix(z, d, k)];
  if (at < SWIMS) return go([b.x0, b.y0], near, soft(at / SWIMS)); if (at < MORE + .5){ const u = at - SWIMS, k = u < 3.5 ? soft(u / 3.5) : 1 - soft((u - 3.9) / 1.6); return go(near, [p.left - R * .95, s.top + R * 1.15], k); } if (at < HOLDS) return go(near, by(CLIMB[0].slice(1)), soft((at - MORE - .5) / 4));
  if (at < OVER + .75) return by(along(CLIMB, at)); if (at < ROLLS) return by([far(at), -1 - .15 * stands(at) - (at > CRAWLS ? .05 * abs(sin(at * PI)) : 0) - (at < SHAKES ? .1 * max(0, sin(lands(at) * 7)) * exp(-lands(at) * 2.4) : 0)]);
  // it rolls faster and faster, and then it takes off
  const from = p.left + far(ROLLS) * R, end = s.W + FAR - R * .6, T = LEAPS - ROLLS, v = PACE * R, a = 2 * (end - from - v * T) / T ** 2, q = at - ROLLS; if (at < LEAPS) return [from + v * q + a * q * q / 2, p.y - R * (1 + .15 * (1 - soft(q / .3))) - R * .1 * abs(sin(q * PI)) * up(q, .5, 2)];
  const u = up(at, LEAPS, GONE), [x, y] = [mix(end, s.W + FAR + R * 4.4, u), mix(p.y - R, s.top + R * 1.4, u * u)]; return [x, y - R * 4.4 * u * (1 - u)];
}

/* ---- and how it does it ---- */
const pulse = at => TUGS.concat(PEEPS).reduce((a, t) => a + (at > t - .1 && at < t + 1 ? soft((at - t + .1) / .25) * (1 - soft((at - t - .2) / .7)) : 0), 0);          // how hard it pulls just now
// the post bends when somebody pulls at it, and when it is let go it swings back
export const bent = at => at < CLINGS ? 0 : at < OVER + .35 ? -.1 * soft((at - CLINGS) / .6) - .17 * pulse(at) - .08 * soft((at - TUGS[1]) / 2) : .3 * exp(-(at - OVER - .35) * .95) * sin((at - OVER - .35) * 8.5 - .65);

/* Its hands. What comes back is for each of its seven arms null, if it hangs, or where it holds on to something: x, y, how firmly (k), and the bend of the arm (kx, ky). `post` is for the one that is wound round the post */
const FIRST = [1, 3, 4, 6], SIDE = [-1.16, -.84, -.46, 0, .46, .84, 1.16], HOLD = [12, 27];          // the arms that take the first step; where each of them stands; and where the post is, from the corner, and how high up it is held
export function hands(s, b, at){
  const p = pier(s), R = b.R * BALL, L = p.left, Y = p.y - 1, [cx, cy] = onward(s, b, at), arch = (x, y, h = .34) => ({ x, y, kx:mix(cx, x, .62), ky:min(cy - R * .1, y) - h * R }), plank = a => () => arch(L + a * R, Y);
  const feel = () => arch(L + R * (.16 + .3 * sin(at * 4.1)), Y - R * (.4 + .16 * cos(at * 6.3)), .2), skid = a => () => { const u = up(at, SLIPS - .4, SLIPS + .2); return arch(L + R * (a - (a + .1) * u * u), Y + 3 * u); }, rung = y => () => ({ x:L + 5, y:p.y + y, kx:mix(cx, L, .5), ky:mix(cy, p.y + y, .7) + R * .2 }), post = () => ({ ...arch(L + HOLD[0] + HOLD[1] * sin(bent(at)), Y - HOLD[1] * cos(bent(at)), .3), post:true });
  const tuck = () => ({ x:cx + R * .26 * sin(at * 2), y:cy + R * .78, kx:cx + R * .5, ky:cy + R * .6 }), on = (i, x) => max(x, .1 + .09 * i);          // (the one in the middle is pulled in. And nobody stands beside the dock)
  const stand = i => () => ({ x:L + on(i, (cx - L) / R + SIDE[i]) * R, y:Y, kx:cx + SIDE[i] * R * 1.22, ky:cy + R * .12 }), wave = () => { const q = (at - WAVES) * TAU * .96; return { x:cx - R * (1.02 + .3 * sin(q)), y:cy - R * (1.2 - .1 * abs(sin(q))), kx:cx - R * 1.5, ky:cy - R * .1 }; };
  // on its way it stands on every second arm, and the others take a step. And inside the ball it runs
  const walk = i => () => { if (i === 3) return tuck(); const q = at - CRAWLS, f = FIRST.includes(i) ? 0 : 1, m = floor((q + f) / 2), w = q + f - 2 * m, to = n => L + on(i, far(CRAWLS + clamp(2 * n - f + 1, 0, STEPS)) + SIDE[i]) * R, u = soft((w - 1.1) / .8), x = mix(to(m), to(m + 1), u); return { x, y:Y - sin(u * PI) * R * .42, kx:mix(cx, x, 1.18), ky:cy + R * (.12 - .3 * sin(u * PI)) }; };
  const run = i => () => { const w = ((at - RUNS) * (1.4 + .2 * (at - RUNS)) + i * .43 + 9) % 1, back = w < .55, a = back ? mix(.95, -.95, w / .55) : mix(-.95, .95, (w - .55) / .45), r = R * (back ? .9 : .66); return { x:cx + sin(a) * r, y:cy + cos(a) * r, kx:cx + sin(a * .6) * R * .8 + R * .22, ky:cy + R * .42 }; };
  const PLAN = [[[OVER + 1, stand(0)], [WAVES - .1, wave]], [[OVER + .9, stand(1)]], [[TUGS[1] + .1, rung(43)], [OVER - .2, null], [OVER + .9, stand(2)]], [[TUGS[0] + .5, rung(32)], [TUGS[2], plank(.12)], [OVER + .6, tuck]], [[TUGS[0] - .2, plank(.34)], [TUGS[1] + .6, plank(.84)], [OVER + .7, stand(4)]],
    [[GRIPS + 1, plank(.72)], [SLIPS - .05, skid(.72)], [SLIPS + .55, null], [CLINGS + .5, plank(.62)], [TUGS[1] - .2, plank(1.06)], [TUGS[2] - .2, plank(1.45)], [OVER + .7, stand(5)]], [[REACHES + .3, feel], [GRIPS, plank(.38)], [SLIPS - .05, skid(.38)], [SLIPS + .55, null], [CLINGS, post], [OVER + .35, stand(6)]]];
  return PLAN.map((list, i) => {
    const l = [...list, [CRAWLS - .55, walk(i)], [ROLLS + .1, null], [RUNS, run(i)], [LEAPS + .2, null]], n = l.findLastIndex(([t]) => at >= t - .35); if (n < 0) return null; const k = soft((at - l[n][0] + .35) / .35), to = l[n][1] && l[n][1](), from = n && k < 1 && l[n - 1][1] ? l[n - 1][1]() : null; if (!to) return from && { ...from, k:1 - k }; if (!from) return { ...to, k:n && l[n - 1][1] ? 1 : k };
    const high = sin(k * PI) * min(R * .3, .5 * hypot(to.x - from.x, to.y - from.y)); return { x:mix(from.x, to.x, k), y:mix(from.y, to.y, k) - high, kx:mix(from.kx, to.kx, k), ky:mix(from.ky, to.ky, k) - high, k:1, post:to.post && k > .7 };          // (from one place to the next a hand goes through the air)
  });
}
// its bubble is soft: [in which direction it is squeezed, and how much]
export function squeezed(s, b, at){
  const p = pier(s), R = b.R * BALL, [x, y] = onward(s, b, at), d = hypot(p.left - x, p.y - y) / R; if (at < REACHES) return [0, 0]; if (at < OVER + .55) return [atan2(p.y - y, p.left - x), clamp((1.06 - d) * 1.1, 0, .2) + .07 * pulse(at)];
  if (at < SHAKES) return [PI / 2, .3 * up(at, OVER + .55, OVER + .75) * exp(-2.6 * lands(at)) * cos(9 * lands(at))]; if (at < SHAKES + .9) return [at * 9, .11 * sin(at * 31) * (1 - up(at, SHAKES + .5, SHAKES + .9))]; if (at < ROLLS) return [PI / 2, .03 * sin(at * TAU)]; if (at < LEAPS) return [PI / 2, .05 - .05 * cos((at - ROLLS) * TAU)]; return [at < LEAPS + 1.6 ? -PI / 4 : PI / 3, -.12 * up(at, LEAPS, LEAPS + .4)];
}
// how far the side with its arms is turned towards the dock. And when it falls over it goes right round, once
const tumbles = at => TAU * soft((at - ROLLS) / (RUNS - ROLLS));
export const tilt = at => at < REACHES ? 0 : at < OVER ? mix(.34, .8, soft((at - GRIPS) / 2)) * (at > SLIPS && at < CLINGS ? .5 : 1) + .12 * pulse(at) : at < OVER + .75 ? .5 : at < CRAWLS - .9 ? 0 : at < ROLLS ? -.14 - .07 * sin(at * PI) : at < RUNS ? -tumbles(at) : at < LEAPS ? -.2 : .45;
// what it looks at. First the bubbles, then the dock, and once more the tank
export function heads(s, e, at){
  const p = pier(s), to = (x, y) => atan2(y - e.y, x - e.x); return at < REACHES ? to(p.left + 30, s.top + 34) : at < PEEPS + .3 ? to(p.left + 30, p.y - 30) : at < PEEPS + 1.4 ? -.12 : at < SLIPS - .6 ? -PI + .12 : at < SLIPS + .5 ? to(p.left + 24, p.y) : at < CLINGS - .8 ? -PI / 2 : at < OVER ? to(p.left + HOLD[0] + 20, p.y - 20) : at < OVER + .8 ? 0 : at < SHAKES + .8 ? PI / 2 : at < CRAWLS - .9 ? PI * .87 : at < ROLLS || at > RUNS ? 0 : tumbles(at);
}
// and what one can see in its eye: how far it is shut, from above (lid) and from below (low), how wide it is (pupil), and if it is sad. Null is: as always
export const face = at => { const q = min(1, pulse(at)), f = (lid, low, pupil, sad = 0) => ({ lid, low, pupil, sad }); return at < BURSTS || at > BURSTS + 1.4 && at < REACHES ? null : at < REACHES ? f(0, 0, .72, .5) : at > SLIPS - .5 && at < SLIPS + 2 ? f(0, 0, .66, .6) : at < OVER + .6 ? f(.1 + .42 * q, .1 + .5 * q, at > PEEPS + .4 && at < PEEPS + 2.6 ? 1.5 : 1.15) : at < SHAKES ? f(.05, 0, .8) : at < SHAKES + .8 ? f(.72, .5, 1) : at < CRAWLS - .9 ? f(.12, .34, 1.45, .75) : at < ROLLS ? f(.14, .2, 1.2) : at < RUNS ? f(0, 0, .8) : f(0, .42, 1.5); };
