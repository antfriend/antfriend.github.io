/* model_existence/stage/scenes/essay.js — the essay's stage: the loom of the walk.

   The essay has no actors. Its stage is a loom, and each step of the walk
   weaves one row of cloth, one shuttle pass a bar. Everything on the loom
   is read from the walk (stage/walk.js), not drawn by hand:

   - Provenance. Every Wikipedia page the walk cites is a spool on the
     creel, in its own colour, and thins as the walk uses it. A step's
     cited spools pay out into its row, so a row's colours are its sources.
     The breast beam names them. Opening the step's Sources lights them.
   - The weave. A record's edges are stitches back to the rows that showed
     their targets: extends and derived_from are running stitches, the
     witness edges knotted ones, an edge into another store leaves by the
     selvedge to that exhibit's badge, and an edge to a record the walk has
     not shown hangs as a tassel.
   - Cohesion. A sentence is a warp thread. Undecided (conf 128) it hangs
     slack and grey; decided (conf 255) it pulls taut and takes the dye,
     tied off on the row that decided it. A refused sentence snags, and a
     red thread runs to the decision it contradicts. A row's own conf sets
     how tightly it is beaten in.
   - Feeling. The eye on the warp beam is the reader's. Its feeling is
     inferred from the same numbers and says so on the beam, with the
     evidence. It moves only the eye (gaze, lids, pupils): attention and
     valence move what is noticed, never what is believed (TTDB-RFC-0011).

   Only the Lindenbaum steps are staged so far (8 to 11). */

import { W, INK, SERIF, uid, esc } from "../kit.js";

const STEM = "ex2_henkin_theory";

/* The sentences the Lindenbaum walk decides, as warp threads. Their states
   come from the records; only which record is which thread is said here. */
const SENTENCES = [
  { label: "Q(c₁)", rec: "LAT10LON4", x: 174 },
  { label: "¬Q(c₁)", rec: "LAT40LON3", x: 222 },
  { label: "P(c₂)", rec: "LAT40LON4", x: 270 },
  { label: "¬P(c₂)", rec: "LAT45LON4", x: 318 },
];

const TOP = 30;        // under the warp beam
const BASE = 290;      // the breast beam: the first row sits on it
const CX0 = 132;       // the cloth's selvedges
const CX1 = 604;
const PITCH = 12;      // one warp end to the next
const TAG_Y = 35;      // the sentence tags hang here
const LINEN = "#e6dcc4";
const SLACK = "#a29e92";
const DYE = "#f0c75a";
const RED = "#ff5a4f";
const LANE = { a: "#7cc7ff", b: "#ffb454" };
const WOOD = "#7a5232";
const SKIN = "#a97450";
const BAR_S = 60 / 136 * 4;

// The split's two cloths: walker A keeps the left half, B the right.
const TONGUE_A = { x0: CX0, x1: 362, off: 0, walker: "a" };
const TONGUE_B = { x0: 374, x1: CX1, off: 242, walker: "b" };
const WHOLE = { x0: CX0, x1: CX1, off: 0, walker: null };

const STRUCT = new Set(["extends", "derived_from", "built_from", "satisfies", "instance_of", "proves", "east"]);
const WITNESS = new Set(["witness_for", "witnessed_by", "named_by"]);

function yarn(order) {
  const h = Math.round((order * 137.508 + 18) % 360);
  return `hsl(${h}, 50%, 58%)`;
}

function n1(v) { return Math.round(v * 10) / 10; }

/* "Γ₂ = Γ₁ ∪ {Q(c₁)}" -> "Γ₂"; "sentence Q(c₁)" -> "Q(c₁)". */
function short(title) {
  return String(title || "").replace(/^sentence\s+/i, "").replace(/\s+(?:=|refused\b|takes\b).*$/, "").replace(/:.*$/, "").trim();
}

function confOf(r) { return r && r.ew ? r.ew.conf : null; }

/* ------------------------------------------------------------- geometry */

function layout(walk, cur) {
  const rows = cur + 1;
  const rh = Math.min(10, 170 / rows);
  const top = (k) => BASE - (k + 1) * rh;
  return { rh, top, mid: (k) => top(k) + rh / 2, fell: top(cur) };
}

function warpXs(t) {
  const xs = [];
  for (let x = t.x0 + 6; x <= t.x1 - 4; x += PITCH) xs.push(x);
  return xs;
}

/* A running stitch's place on the cloth: clear of the sentence warps. */
const STITCH_X = [398, 446, 494, 542, 590, 422, 470, 518, 566];
function stitchX(k, t) {
  if (t.walker) return t.x1 - 10;
  return STITCH_X[(k * 4) % STITCH_X.length];
}

/* -------------------------------------------------------------- states */

/* Where a sentence stands after row `upto`, for a walker: open (no record
   has settled it), taut (a conf-255 record decides it or is it), or
   refused (it was tried at conf 128 and contradicts what is settled). */
function sentenceState(walk, s, upto, walker) {
  for (let k = 0; k <= upto; k++) {
    const row = walk.rows[k];
    if (row.stem !== STEM) continue;
    const r = k === upto && row.alt && walker === "b" ? row.alt : row.record;
    if (!r) continue;
    const conf = confOf(r);
    if (r.id === s.rec) {
      if (conf === 255) return { kind: "taut", row: k, by: r };
      const contra = r.edges.find((e) => e.type === "contradicts");
      if (contra) return { kind: "refused", row: k, by: r, edge: contra };
    }
    const dec = r.edges.find((e) => e.type === "decides" && e.target === s.rec);
    if (dec && conf === 255) return { kind: "taut", row: k, by: r, tie: true };
  }
  return { kind: "open" };
}

/* The reader's feeling, from the record the step shows, with its evidence. */
function infer(walk, cur, states) {
  const row = walk.rows[cur];
  const r = row.record;
  if (!r) return { feel: "curious", why: "a step with no record" };
  const conf = confOf(r);
  const contra = r.edges.find((e) => e.type === "contradicts");
  if (contra) {
    return { feel: "surprised", why: `${short(r.title)} contradicts ${short(contra.title)} · it stays at conf ${conf === null ? "—" : conf}` };
  }
  if (row.alt && conf === 255 && confOf(row.alt) === 255) {
    const base = r.edges.find((e) => STRUCT.has(e.type) && e.kind === "local");
    return { feel: "curious", between: true, why: `two walkers, both at conf 255, both extending ${short(base ? base.title : "the same theory")}` };
  }
  const dec = r.edges.find((e) => e.type === "decides");
  if (dec && conf === 255) return { feel: "content", why: `${short(r.title)} decides ${short(dec.title)} at conf 255` };
  const open = states.filter((s) => s.kind === "open").length;
  if (open) return { feel: "doubtful", why: `${open} sentences at conf 128 · none decided yet` };
  return { feel: "content", why: "every sentence is settled" };
}

/* ------------------------------------------------------------ the loom */

function loomFrame() {
  const id = uid("lf");
  return `<defs>` +
    `<linearGradient id="po${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2414"/><stop offset="0.45" stop-color="#7a5232"/><stop offset="1" stop-color="#2e1c10"/></linearGradient>` +
    `<linearGradient id="bm${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6c42"/><stop offset="0.35" stop-color="#6e4628"/><stop offset="1" stop-color="#2e1c10"/></linearGradient>` +
    `</defs>` +
    `<rect x="-6" y="-6" width="30" height="340" fill="url(#po${id})" stroke="${INK}" stroke-width="1.5"/>` +
    `<rect x="${W - 24}" y="-6" width="30" height="340" fill="url(#po${id})" stroke="${INK}" stroke-width="1.5"/>` +
    // The warp beam, with the warp wound round it.
    `<rect x="-6" y="0" width="${W + 12}" height="${TOP}" fill="url(#bm${id})" stroke="${INK}" stroke-width="1.5"/>` +
    `<rect x="100" y="3.5" width="${W - 130}" height="${TOP - 7}" rx="4" fill="#24160c" opacity="0.6" stroke="#c9a46a" stroke-opacity="0.35"/>` +
    // The breast beam the cloth winds onto.
    `<rect x="-6" y="${BASE}" width="${W + 12}" height="36" fill="url(#bm${id})" stroke="${INK}" stroke-width="1.5"/>` +
    `<path d="M${CX0} ${BASE + 1.5} H${CX1}" stroke="${LINEN}" stroke-width="3" opacity="0.28"/>` +
    [12, W - 12].map((x) => `<circle cx="${x}" cy="15" r="6" fill="#4a2e18" stroke="${INK}" stroke-width="1.2"/><circle cx="${x}" cy="${BASE + 15}" r="6" fill="#4a2e18" stroke="${INK}" stroke-width="1.2"/>`).join("");
}

function wall() {
  const id = uid("wl");
  return `<defs><radialGradient id="lamp${id}" cx="0.5" cy="0.05" r="0.9"><stop offset="0" stop-color="#5a3c22" stop-opacity="0.85"/><stop offset="1" stop-color="#140d08" stop-opacity="0"/></radialGradient></defs>` +
    `<rect x="-10" y="-10" width="${W + 20}" height="340" fill="#1a110b"/>` +
    `<rect x="-10" y="-10" width="${W + 20}" height="340" fill="url(#lamp${id})"/>` +
    [140, 260, 380, 500].map((x) => `<path d="M${x} 0 V320" stroke="#000" stroke-opacity="0.25" stroke-width="2"/>`).join("");
}

/* The creel: one spool per page cited so far, in first-cited order. */
function creel(walk, cur, lay) {
  const arts = walk.articles.filter((a) => a.uses[0] <= cur);
  const per = Math.ceil(arts.length / 2);
  const gap = Math.min(26, (280 - 62) / Math.max(1, per));
  const pos = (i) => ({ x: i % 2 ? 96 : 52, y: 62 + Math.floor(i / 2) * gap });
  const now = new Set(walk.rows[cur].cites);
  const guide = { x: CX0 - 5, y: lay.mid(cur) };
  let feeds = "";
  let spools = "";
  arts.forEach((a, i) => {
    const p = pos(i);
    const on = now.has(a.key);
    const total = a.uses.length;
    const used = a.uses.filter((u) => u <= cur).length;
    const before = a.uses.filter((u) => u < cur).length;
    const hh = 8.5 * (1 - 0.72 * used / total);
    const was = 8.5 * (1 - 0.72 * before / total);
    const col = yarn(a.order);
    const steps = a.uses.map((u) => walk.rows[u].i + 1).join(", ");
    if (on) {
      feeds += `<path class="feed" d="M${p.x + 15} ${p.y} C${p.x + 40} ${p.y}, ${guide.x - 24} ${guide.y}, ${guide.x} ${guide.y}" fill="none" stroke="${col}" stroke-width="1.5" style="--bar:${walk.bar || BAR_S}s;--n:${walk.rows[cur].bars || 6}"/>`;
    }
    spools += `<g class="spool${on ? " spool-on" : ""}${a.uses[0] === cur ? " spool-new" : ""}"><title>${esc(a.title)} · cited at step${a.uses.length > 1 ? "s" : ""} ${steps}</title>` +
      `<circle class="halo" cx="${p.x}" cy="${p.y}" r="17" fill="${col}" opacity="0"/>` +
      `<path d="M${p.x - 19} ${p.y} H${p.x + 19}" stroke="#4a2e18" stroke-width="2"/>` +
      `<rect x="${p.x - 16}" y="${p.y - 1.6}" width="32" height="3.2" fill="#d8c8a6" stroke="${INK}" stroke-width="0.6"/>` +
      `<rect class="wound" x="${p.x - 13}" y="${n1(p.y - hh)}" width="26" height="${n1(hh * 2)}" rx="${n1(Math.min(hh, 4))}" fill="${col}" stroke="${INK}" stroke-width="0.8"${on ? ` style="--from:${n1(was / hh)};--bar:${walk.bar || BAR_S}s;--n:${walk.rows[cur].bars || 6}"` : ""}/>` +
      (on ? `<rect class="wrap" x="${p.x - 12}" y="${n1(p.y - hh + 1)}" width="24" height="1.6" fill="#fff" opacity="0.45" style="--h:${n1(hh * 2 - 3)}px"/>` : "") +
      `<rect x="${p.x - 17}" y="${p.y - 10}" width="4" height="20" rx="1.5" fill="${WOOD}" stroke="${INK}" stroke-width="0.9"/>` +
      `<rect x="${p.x + 13}" y="${p.y - 10}" width="4" height="20" rx="1.5" fill="${WOOD}" stroke="${INK}" stroke-width="0.9"/>` +
      `</g>`;
  });
  const rack = `<path d="M30 46 V284 M118 46 V284" stroke="#3a2414" stroke-width="3"/>`;
  const eye = `<circle cx="${guide.x}" cy="${n1(guide.y)}" r="3" fill="none" stroke="#c9b48a" stroke-width="1.4"/>`;
  return rack + feeds + spools + eye;
}

/* One row of cloth: a pick of each source's yarn, in plain weave. A row
   settled at conf 255 is beaten in tight; one at 128 lies loose and grey. */
function weaveRow(walk, k, t, lay, o = {}) {
  const row = walk.rows[k];
  const r = o.rec || row.record;
  const cols = row.cites.length ? row.cites.map((key) => yarn(walk.articles.find((a) => a.key === key).order)) : [LINEN];
  const conf = confOf(r);
  const y0 = lay.top(k);
  const h = Math.max(2, lay.rh - 1.2);
  const ph = h / cols.length;
  const xs = warpXs(t);
  let picks = "";
  cols.forEach((col, j) => {
    const y = y0 + j * ph;
    if (conf === 128) {
      let d = `M${t.x0} ${n1(y + ph / 2)}`;
      for (let x = t.x0, i = 0; x < t.x1; x += PITCH, i++) d += ` Q${x + PITCH / 2} ${n1(y + ph / 2 + ((i + j) % 2 ? 1.5 : -1.5))} ${Math.min(x + PITCH, t.x1)} ${n1(y + ph / 2)}`;
      picks += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${n1(ph)}" opacity="0.7"/>`;
    } else {
      picks += `<rect x="${t.x0}" y="${n1(y)}" width="${t.x1 - t.x0}" height="${n1(ph + 0.3)}" fill="${col}"/>`;
    }
    let ticks = "";
    xs.forEach((x, i) => { if ((i + j + k) % 2 === 0) ticks += `M${x} ${n1(y)}v${n1(ph)}`; });
    picks += `<path d="${ticks}" stroke="${LINEN}" stroke-width="2.2" stroke-opacity="0.5"/>`;
  });
  const cites = row.cites.map((key) => walk.articles.find((a) => a.key === key).title).join(" · ");
  const tip = `Step ${row.i + 1} · ${row.title}${r ? ` — ${r.title}` : ""}${conf !== null ? ` · conf ${conf}` : ""}\nyarn: ${cites}`;
  const edge = conf === 255
    ? `<path d="M${t.x0} ${n1(y0 + 0.4)} H${t.x1}" stroke="#fff" stroke-opacity="0.6" stroke-width="0.9"/>`
    : conf === 128
      ? `<rect x="${t.x0}" y="${n1(y0)}" width="${t.x1 - t.x0}" height="${n1(h)}" fill="#8a8a80" opacity="0.3"/>`
      : "";
  const shade = k % 2 ? `<rect x="${t.x0}" y="${n1(y0)}" width="${t.x1 - t.x0}" height="${n1(h)}" fill="#000" opacity="0.08"/>` : "";
  const weave = o.current ? ` row-weave" style="--bar:${walk.bar || BAR_S}s` : "";
  return `<g class="row${conf === 128 ? " row-slack" : ""}${weave}"><title>${esc(tip)}</title>${picks}${shade}${edge}</g>`;
}

/* The open warp above the fell: the plain ends, heddles and the beater. */
function openWarp(t, lay, walk, cur) {
  const xs = warpXs(t);
  const sentX = new Set(SENTENCES.map((s) => s.x + t.off));
  const hy = n1(TOP + (lay.fell - TOP) * 0.46);
  let lines = "";
  xs.forEach((x) => {
    if (sentX.has(x)) return;
    lines += `<path d="M${x} ${TOP} V${n1(lay.fell)}" stroke="${LINEN}" stroke-opacity="0.5" stroke-width="1"/>`;
  });
  const eyes = xs.map((x) => `<rect x="${x - 1.3}" y="${hy - 3}" width="2.6" height="6" fill="none" stroke="#c9b48a" stroke-width="0.7"/>`).join("");
  const heddle = `<path d="M${t.x0 - 2} ${hy - 4} H${t.x1 + 2} M${t.x0 - 2} ${hy + 4} H${t.x1 + 2}" stroke="#6e4628" stroke-width="2"/>` + eyes;
  const by = n1(lay.fell - 7);
  let dents = "";
  for (let x = t.x0; x <= t.x1; x += 4) dents += `M${x} ${by - 3} V${by + 3} `;
  const beater = `<g class="beater" style="--bar:${walk.bar || BAR_S}s;--n:${walk.rows[cur].bars || 6}">` +
    `<path d="${dents}" stroke="#c9b48a" stroke-width="0.6" opacity="0.8"/>` +
    `<rect x="${t.x0 - 4}" y="${by - 5}" width="${t.x1 - t.x0 + 8}" height="2.6" rx="1" fill="${WOOD}" stroke="${INK}" stroke-width="0.6"/>` +
    `<rect x="${t.x0 - 4}" y="${by + 3}" width="${t.x1 - t.x0 + 8}" height="2.6" rx="1" fill="${WOOD}" stroke="${INK}" stroke-width="0.6"/></g>`;
  return lines + heddle + beater;
}

function shuttle(t, lay, walk, cur, lane) {
  const row = walk.rows[cur];
  const cols = row.cites.map((key) => yarn(walk.articles.find((a) => a.key === key).order));
  const y = n1(lay.mid(cur));
  const bob = cols.map((c, i) => `<rect x="${-8 + (16 / cols.length) * i}" y="-2.2" width="${n1(16 / cols.length)}" height="4.4" fill="${c}"/>`).join("");
  return `<g class="shuttle" style="--run:${t.x1 - t.x0}px;--bar:${walk.bar || BAR_S}s;--n:${row.bars || 6}">` +
    `<g transform="translate(${t.x0} ${y})">` +
    `<path d="M-18 0 Q-9 -5.5 0 -5.5 Q9 -5.5 18 0 Q9 5.5 0 5.5 Q-9 5.5 -18 0Z" fill="#9a6a3a" stroke="${lane || INK}" stroke-width="${lane ? 1.8 : 1.1}"/>` +
    bob + `<rect x="-8" y="-2.2" width="16" height="4.4" rx="1.5" fill="none" stroke="${INK}" stroke-width="0.6"/>` +
    `</g></g>`;
}

/* A sentence's warp: its tag on the beam, slack or taut, and where it was
   settled in the cloth. */
function sentenceWarp(s, st, t, lay, cur, walk) {
  const x = s.x + t.off;
  const y0 = TAG_Y + 17;
  const fell = n1(lay.fell);
  const bar = walk.bar || BAR_S;
  const mid = n1((y0 + fell) / 2);
  const slack = (cls = "") => `<path class="warp-slack${cls}" d="M${x} ${y0} Q${x + 14} ${mid} ${x} ${fell}" fill="none" stroke="${SLACK}" stroke-width="2.2" stroke-dasharray="4 3"/>`;
  const now = st.row === cur;
  let out = "";
  let tagCls = "";
  if (st.kind === "taut") {
    const y1 = n1(lay.mid(st.row));
    if (now) out += slack(" warp-loosen");
    out += `<path class="warp-taut${now ? " warp-tighten" : ""}" d="M${x} ${y0} V${y1}" stroke="${DYE}" stroke-width="2.6" style="--bar:${bar}s"/>`;
    out += st.tie
      ? `<g class="${now ? "tie-in" : ""}" style="--bar:${bar}s"><circle cx="${x}" cy="${y1}" r="3.6" fill="${DYE}" stroke="${INK}" stroke-width="1"/><path d="M${x - 2} ${y1 + 2} l-4 5 M${x + 2} ${y1 + 2} l4 5" stroke="${DYE}" stroke-width="1.6"/></g>`
      : `<circle class="${now ? "tie-in" : ""}" cx="${x}" cy="${y1}" r="2.6" fill="${DYE}" stroke="${INK}" stroke-width="0.8" style="--bar:${bar}s"/>`;
    tagCls = " tag-taut";
  } else if (st.kind === "refused") {
    const y1 = n1(lay.mid(st.row));
    out += slack(now ? " warp-jerk" : " warp-sway");
    if (now) out += `<path class="warp-try" d="M${x} ${y0} V${y1}" stroke="${RED}" stroke-width="2.4" style="--bar:${bar}s"/>`;
    out += `<path class="snag${now ? " snag-in" : ""}" d="M${x - 5} ${y1} Q${x - 4} ${y1 - 9} ${x + 1} ${y1 - 8} Q${x + 7} ${y1 - 6} ${x + 5} ${y1}" fill="none" stroke="${RED}" stroke-width="1.8" style="--bar:${bar}s"/>`;
    tagCls = " tag-refused";
  } else {
    out += slack(" warp-sway");
  }
  return out + `<g class="tag${tagCls}">` +
    `<path d="M${x} ${TOP} V${TAG_Y}" stroke="${LINEN}" stroke-width="1"/>` +
    `<rect x="${x - 23}" y="${TAG_Y}" width="46" height="17" rx="3" fill="${st.kind === "taut" ? "#3a2c10" : "#231a12"}" stroke="${st.kind === "taut" ? DYE : st.kind === "refused" ? RED : SLACK}" stroke-width="1"/>` +
    `<text x="${x}" y="${TAG_Y + 13}" text-anchor="middle" font-family="${SERIF}" font-size="13" fill="${st.kind === "taut" ? DYE : "#d8cfbe"}">${esc(s.label)}</text></g>`;
}

/* The red thread from a refused sentence to the decision it contradicts. */
function contraThread(s, st, states, t, lay, cur, walk) {
  if (st.kind !== "refused" || !st.edge) return "";
  const x = s.x + t.off;
  const y = n1(lay.mid(st.row) - 8);
  const target = states.find((o) => o.st.kind === "taut" && o.st.by && o.st.by.id === st.edge.target);
  const tx = target ? target.s.x + t.off : x;
  const ty = n1(lay.mid(st.edge.row >= 0 ? st.edge.row : st.row) - 3);
  const lift = 40;
  return `<path class="contra${st.row === cur ? " contra-in" : ""}" pathLength="100" d="M${x} ${y} C${x} ${y - lift}, ${tx} ${ty - lift}, ${tx} ${ty}" fill="none" stroke="${RED}" stroke-width="1.6" style="--bar:${walk.bar || BAR_S}s"><title>contradicts ${esc(short(st.edge.title))}</title></path>`;
}

/* A row's edges as stitches, tassels and selvedge threads. */
function stitches(walk, k, t, lay, cur, r, badges, over) {
  if (!r) return "";
  const row = walk.rows[k];
  const now = k === cur;
  let out = "";
  const sentRecs = new Set(SENTENCES.map((s) => s.rec));
  let tassels = 0;
  r.edges.forEach((e) => {
    if (e.type === "decides" && sentRecs.has(e.target)) return;
    if (e.type === "contradicts" && sentRecs.has(r.id)) return;
    const cls = now ? " stitch-in" : "";
    const style = ` style="--bar:${walk.bar || BAR_S}s"`;
    if (e.kind === "local" && e.row >= 0 && e.row <= cur && e.row !== k) {
      const x = stitchX(k, t);
      const y1 = n1(lay.mid(k));
      const y2 = n1(lay.mid(e.row));
      const tip = `<title>${esc(`${e.type} → ${short(e.title)} (step ${walk.rows[e.row].i + 1})`)}</title>`;
      if (WITNESS.has(e.type)) {
        out += `<g class="stitch${cls}"${style}>${tip}<path d="M${x} ${y1} V${y2}" stroke="#ffd36e" stroke-width="1.8"/><circle cx="${x}" cy="${y2}" r="2.8" fill="#ffd36e" stroke="${INK}" stroke-width="0.8"/><circle cx="${x}" cy="${y1}" r="1.6" fill="#ffd36e"/></g>`;
      } else if (e.type === "contradicts") {
        out += `<g class="stitch${cls}"${style}>${tip}<path d="M${x} ${y1} V${y2}" stroke="${RED}" stroke-width="1.8" stroke-dasharray="2 2"/></g>`;
      } else {
        out += `<g class="stitch${cls}"${style}>${tip}<path d="M${x} ${y1} V${y2}" stroke="#fbf3df" stroke-width="1.8" stroke-dasharray="3.2 2.4"/>` +
          `<path d="M${x - 2.5} ${y1 - 2.5} l5 5 M${x + 2.5} ${y1 - 2.5} l-5 5 M${x - 2.5} ${y2 - 2.5} l5 5 M${x + 2.5} ${y2 - 2.5} l-5 5" stroke="#fbf3df" stroke-width="1.1"/></g>`;
      }
    } else if (e.kind === "db") {
      const y = n1(lay.mid(k));
      const num = (String(e.store).match(/Exhibit\s+(\d+)/) || [])[1] || String(e.store).slice(0, 1);
      over.push(`<path class="selvedge${cls}" d="M${t.x1} ${y} C${t.x1 + 8} ${y - 3}, ${W - 26} ${y - 2}, ${W - 13} ${y}" fill="none" stroke="#9fd0ff" stroke-width="1.4"${style}><title>${esc(`${e.type} → ${e.store}`)}</title></path>`);
      const key = `${num}@${Math.round(y)}`;
      if (!badges.has(key)) {
        badges.add(key);
        over.push(`<g class="badge${cls}"${style}><title>${esc(e.store)}</title><circle cx="${W - 12}" cy="${y}" r="6.5" fill="#12324a" stroke="#9fd0ff" stroke-width="1.2"/><text x="${W - 12}" y="${n1(y + 3.4)}" text-anchor="middle" font-family="${SERIF}" font-size="9.5" fill="#cfe8ff">${esc(num)}</text></g>`);
      }
    } else if (e.kind === "local") {
      // Its target is not on the cloth yet: a tassel off the left selvedge.
      const y = n1(lay.mid(k));
      const x = t.x0 - 1 - tassels * 4;
      tassels += 1;
      out += `<g class="tassel${cls}"${style}><title>${esc(`${e.type} → ${short(e.title)} (not on the walk yet)`)}</title><path d="M${x} ${y} Q${x - 5} ${y + 5} ${x - 3} ${y + 13}" fill="none" stroke="#ffd36e" stroke-width="1.3"/><circle cx="${x - 3}" cy="${y + 14}" r="1.8" fill="#ffd36e"/></g>`;
    }
  });
  return out;
}

/* The reader: a Toot Toot eye on the warp beam, looking at the focus. */
function readerEye(cx, cy, R, feel, focus, why, between) {
  const id = uid("re");
  const k = R / 10.5;
  const a = Math.atan2(focus.y - cy, focus.x - cx);
  const ox = n1(cx + Math.cos(a) * 2.6 * k);
  const oy = n1(cy + Math.sin(a) * 2.6 * k);
  const tip = `The reader · ${feel} ← ${why}. The feeling moves the eye, never the cloth: attention and valence move what is noticed, never what is believed (TTDB-RFC-0011).`;
  return `<g class="eyeball reader feel-${feel}${between ? " eye-between" : ""}" style="--eye:-2.3s" stroke="${INK}" stroke-width="1.4"><title>${esc(tip)}</title>` +
    `<circle cx="${cx}" cy="${cy}" r="${R + 3.5}" fill="#4a2e18"/>` +
    `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>` +
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff"/>` +
    `<g clip-path="url(#${id})">` +
    `<g transform="translate(${ox} ${oy}) scale(${n1(k * 100) / 100})"><g class="p-look"><circle r="5.25" fill="#f00" stroke="#000" stroke-width="0.8"/><circle class="p-pupil" r="2.6" fill="#000" stroke="none"/></g></g>` +
    `<circle cx="${n1(cx - 0.2 * R)}" cy="${n1(cy - 0.2 * R)}" r="${n1(0.22 * R)}" fill="#fff" fill-opacity="0.8" stroke="none"/>` +
    `<g transform="translate(${cx} ${cy}) scale(${n1(k * 100) / 100})" fill="${SKIN}" stroke-width="1.3"><path class="p-lid-low" d="M-13 15 Q0 12 13 15 V30 H-13Z"/><path class="p-lid" d="M-13 -15 Q0 -11 13 -15 V-30 H-13Z"/></g>` +
    `</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none"/></g>`;
}

/* ------------------------------------------------------------ the scene */

function loom(c) {
  const walk = c.data;
  if (!walk || !walk.byId || !walk.byId.has(c.stepId)) return null;
  const cur = walk.byId.get(c.stepId);
  const row = walk.rows[cur];
  const lay = layout(walk, cur);
  const split = Boolean(row.alt);
  const tongues = split ? [TONGUE_A, TONGUE_B] : [WHOLE];

  // The cloth so far, shared by every walker, then this step's row.
  let cloth = "";
  for (let k = 0; k < cur; k++) cloth += weaveRow(walk, k, WHOLE, lay);
  tongues.forEach((t) => {
    cloth += weaveRow(walk, cur, t, lay, { current: true, rec: t.walker === "b" ? row.alt : row.record });
  });

  // Edges: the shared rows once, this row per walker.
  const badges = new Set();
  const selvedge = [];
  let edges = "";
  for (let k = 0; k < cur; k++) edges += stitches(walk, k, WHOLE, lay, cur, walk.rows[k].record, badges, selvedge);
  tongues.forEach((t) => { edges += stitches(walk, cur, t, lay, cur, t.walker === "b" ? row.alt : row.record, badges, selvedge); });

  // The sentences, per walker.
  let warps = "";
  let threads = "";
  let open = "";
  let shuttles = "";
  let lanes = "";
  let all = [];
  tongues.forEach((t) => {
    const states = SENTENCES.map((s) => ({ s, st: sentenceState(walk, s, cur, t.walker) }));
    if (!t.walker || t.walker === "a") all = states.map((o) => o.st);
    open += openWarp(t, lay, walk, cur);
    states.forEach(({ s, st }) => {
      warps += sentenceWarp(s, st, t, lay, cur, walk);
      threads += contraThread(s, st, states, t, lay, cur, walk);
    });
    shuttles += shuttle(t, lay, walk, cur, t.walker ? LANE[t.walker] : null);
    if (t.walker) {
      const lx = t.x0 + 10;
      const ly = n1(lay.fell - 22);
      lanes += `<g class="lane-in"><circle cx="${lx}" cy="${ly}" r="8" fill="#140d08" stroke="${LANE[t.walker]}" stroke-width="1.6"/><text x="${lx}" y="${n1(ly + 4)}" text-anchor="middle" font-family="${SERIF}" font-size="11" font-weight="bold" fill="${LANE[t.walker]}">${t.walker.toUpperCase()}</text></g>`;
    }
  });

  // The reader's feeling, and where its eye rests.
  const sense = infer(walk, cur, all);
  let focus = { x: 246, y: (TOP + lay.fell) / 2 };
  const decided = all.find((st) => st.kind === "taut" && st.row === cur);
  const refused = all.find((st) => st.kind === "refused" && st.row === cur);
  if (split) focus = { x: 368, y: lay.fell };
  else if (refused) focus = { x: SENTENCES[all.indexOf(refused)].x, y: lay.mid(cur) };
  else if (decided) focus = { x: SENTENCES[all.indexOf(decided)].x, y: lay.mid(cur) };
  const eye = readerEye(74, 26, 18, sense.feel, focus, sense.why, sense.between);

  const caption = `<text x="106" y="21" font-family="${SERIF}" font-size="17" fill="#f4e6c8"><tspan font-weight="bold">${esc(sense.feel)}</tspan><tspan fill="#c9b48a"> ← </tspan><tspan font-style="italic">${esc(sense.why)}</tspan></text>`;
  const yarnLine = `<text x="40" y="${BASE + 21}" font-family="${SERIF}" font-size="15" fill="#f4e6c8"><tspan fill="#c9b48a" font-style="italic">yarn from </tspan>` +
    row.cites.map((key, i) => {
      const a = walk.articles.find((x) => x.key === key);
      return `${i ? `<tspan fill="#c9b48a"> · </tspan>` : ""}<tspan fill="${yarn(a.order)}">●</tspan> ${esc(a.title)}`;
    }).join("") + `</text>`;

  return {
    set: wall(),
    cls: ["loom", split ? "loom-split" : ""].filter(Boolean),
    back: [creel(walk, cur, lay), open],
    body: [cloth, edges, warps, threads, shuttles],
    over: [lanes],
    top: [selvedge.join(""), caption, yarnLine, eye],
  };
}

export const essay = {
  tokens: [],
  accent: DYE,
  ground: "#1a110b",
  frame: loomFrame,
  steps: {
    LAT0LON8: loom,
    LAT0LON9: loom,
    LAT0LON10: loom,
    LAT0LON11: loom,
  },
};
