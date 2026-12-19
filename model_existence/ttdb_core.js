/* model_existence/ttdb_core.js — the TTDB pieces both pages share.

   Extracted from app.js so the essay app and Tootle Go (stories/tootle/go/)
   read stores, place records and draw spheres the same way. Nothing here
   touches the DOM by id, loads anything or reaches the network: parsing is
   pure, and drawing takes the canvas context as its first argument.

   Each function says where it first came from. */

/* ---------------------------------------------------------------- utils */

export function rad(deg) { return (deg * Math.PI) / 180; }
export function deg(r) { return (r * 180) / Math.PI; }
export function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }

// From js/index.js: angleDelta, unchanged.
export function angleDelta(target, current) {
  let delta = target - current;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

// From js/index.js: easeInOutCubic, unchanged.
export function easeInOutCubic(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// From js/index.js: hashRecordId, unchanged.
export function hashRecordId(recordId) {
  let hash = 2166136261;
  for (let i = 0; i < recordId.length; i += 1) {
    hash ^= recordId.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// From js/index.js: pickDeterministicNodeColor, unchanged.
export function pickDeterministicNodeColor(recordId) {
  const hash = hashRecordId(recordId);
  const hue = hash % 360;
  const saturation = 62 + (Math.floor(hash / 360) % 22);
  const lightness = 48 + (Math.floor(hash / (360 * 22)) % 16);
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

/* -------------------------------------------------------- tiny YAML reader */

/* Enough YAML for mmpdb, cursor, me-step and me-variant blocks: nested maps
   by indent, block lists, quoted scalars, and flow collections `{ a: 1 }`
   and `[a, b]` that may nest (`sections: { act1: [0, 77] }`). Commas inside
   quotes or brackets do not split. A `#` comment is dropped only when it
   starts a line, so narration may hold `#`. */
function splitFlow(body) {
  const parts = [];
  let depth = 0;
  let quote = "";
  let start = 0;
  for (let i = 0; i < body.length; i += 1) {
    const c = body[i];
    if (quote) { if (c === quote) quote = ""; continue; }
    if (c === '"' || c === "'") {
      // An apostrophe inside a word is not a quote.
      if (c === "'" && /\w/.test(body[i - 1] || "")) continue;
      quote = c;
      continue;
    }
    if (c === "{" || c === "[") depth += 1;
    else if (c === "}" || c === "]") depth -= 1;
    else if (c === "," && depth === 0) { parts.push(body.slice(start, i)); start = i + 1; }
  }
  parts.push(body.slice(start));
  return parts.map((p) => p.trim()).filter((p) => p !== "");
}

export function parseScalar(raw) {
  const v = raw.trim();
  if (v === "") return "";
  if (v.length > 1 && ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))) return v.slice(1, -1);
  if (v.startsWith("{") && v.endsWith("}")) {
    const map = {};
    splitFlow(v.slice(1, -1)).forEach((pair) => {
      const i = pair.indexOf(":");
      if (i > 0) map[pair.slice(0, i).trim().replace(/^"|"$/g, "")] = parseScalar(pair.slice(i + 1));
    });
    return map;
  }
  if (v.startsWith("[") && v.endsWith("]")) return splitFlow(v.slice(1, -1)).map(parseScalar);
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  if (v === "true") return true;
  if (v === "false") return false;
  return v;
}

export function parseYaml(text) {
  const root = {};
  const stack = [{ indent: -1, node: root }];
  let pendingKey = null; // { parent, key, indent } waiting to learn map vs list
  text.split(/\r?\n/).forEach((rawLine) => {
    if (!rawLine.trim() || rawLine.trim().startsWith("#")) return;
    const indent = rawLine.match(/^\s*/)[0].length;
    const line = rawLine.trim();
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) stack.pop();
    let parent = stack[stack.length - 1].node;
    if (line.startsWith("- ")) {
      if (pendingKey && !Array.isArray(pendingKey.parent[pendingKey.key])) {
        pendingKey.parent[pendingKey.key] = [];
        stack.push({ indent: pendingKey.indent, node: pendingKey.parent[pendingKey.key] });
        parent = pendingKey.parent[pendingKey.key];
      }
      if (Array.isArray(parent)) parent.push(parseScalar(line.slice(2)));
      return;
    }
    const i = line.indexOf(":");
    if (i <= 0 || Array.isArray(parent)) return;
    const key = line.slice(0, i).trim().replace(/^"|"$/g, "");
    const rest = line.slice(i + 1);
    if (rest.trim() === "") {
      parent[key] = {};
      pendingKey = { parent, key, indent };
      stack.push({ indent, node: parent[key] });
    } else {
      parent[key] = parseScalar(rest);
      pendingKey = null;
    }
  });
  return root;
}

export function fencedBlock(text, lang) {
  const m = text.match(new RegExp("^```" + lang + "\\s*\\r?\\n([\\s\\S]*?)^```", "m"));
  return m ? m[1] : null;
}

export function fencedBlocks(text, lang) {
  const re = new RegExp("^```" + lang + "\\s*\\r?\\n([\\s\\S]*?)^```", "gm");
  const out = [];
  let m = re.exec(text);
  while (m) { out.push(m[1]); m = re.exec(text); }
  return out;
}

/* ---------------------------------------------------------------- parser */

export const ID_RE = /^LAT(-?\d+)LON(-?\d+)$/i;
const HEADER_RE = /^@LAT(-?\d+)LON(-?\d+)\s*(\|.*)?$/i;

export function normId(token) {
  const m = String(token).replace(/^@/, "").match(ID_RE);
  return m ? "LAT" + Number(m[1]) + "LON" + Number(m[2]) : String(token);
}

/* From app.js. Edges come in both syntaxes: `type@LATxLONy` (RFC) and
   `type>target` (main site). `db:<db_id>` and `db:<db_id>#LATxLONy` cross
   into another store. A target that is not a valid id is kept as
   `unresolved`, never dropped. */
export function parseEdge(raw) {
  const m = raw.trim().match(/^([A-Za-z_][\w-]*)\s*(?:@|>)\s*(.+)$/);
  if (!m) return null;
  const type = m[1];
  let target = m[2].trim();
  if (/^db:/i.test(target)) {
    const [db, rec] = target.slice(3).split("#");
    const recId = rec ? rec.replace(/^@/, "") : null;
    return { type, kind: "db", db: db.trim(), target: recId && ID_RE.test(recId) ? normId(recId) : null, raw: raw.trim() };
  }
  target = target.replace(/^@/, "");
  if (ID_RE.test(target)) return { type, kind: "local", target: normId(target), raw: raw.trim() };
  return { type, kind: "unresolved", target, raw: raw.trim() };
}

// From js/index.js: parseEpistemicWeight, unchanged apart from taking lines.
export function parseEpistemicWeight(lines) {
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (t === "") continue;
    if (t === "[ew]") { start = i; break; }
    break;
  }
  if (start < 0) return { ew: null, remaining: lines };
  let end = -1;
  for (let i = start + 1; i < lines.length; i++) {
    if (lines[i].trim() === "[/ew]") { end = i; break; }
  }
  if (end < 0) return { ew: null, remaining: lines };
  const ew = { conf: 128, rev: 0, sal: 0, touched: 0 };
  for (let i = start + 1; i < end; i++) {
    const m = lines[i].trim().match(/^([a-z]{1,16}):(\d+)$/);
    if (!m) continue;
    const k = m[1];
    const v = parseInt(m[2], 10);
    if (k === "conf") ew.conf = Math.min(255, Math.max(0, v));
    else if (k === "rev") ew.rev = Math.min(65535, Math.max(0, v));
    else if (k === "sal") ew.sal = Math.min(255, Math.max(0, v));
    else if (k === "touched") ew.touched = Math.min(4294967295, Math.max(0, v));
  }
  ew.eps = Math.round(ew.sal * (255 - ew.conf) / 255);
  return { ew, remaining: lines.slice(end + 1) };
}

export function edgesFrom(fields) {
  const rel = fields.find((f) => /^relates:/i.test(f));
  if (!rel) return [];
  return rel.replace(/^relates:/i, "").split(",").map(parseEdge).filter(Boolean);
}

export function titleFrom(lines) {
  const line = lines.find((l) => /^##\s+/.test(l));
  return line ? line.replace(/^##\s+/, "").trim() : "";
}

/* TTDB-RFC-0001 §1: title line, fenced mmpdb, fenced cursor, then records
   separated by `---`, in that order. */
export function checkStructure(text, mm, cur) {
  const problems = [];
  const title = text.search(/^#\s+\S/m);
  const mmAt = text.search(/^```mmpdb/m);
  const curAt = text.search(/^```cursor/m);
  const recAt = text.search(/^@LAT/m);
  if (title !== 0) problems.push("no title line first");
  if (!mm) problems.push("no mmpdb block");
  if (!cur) problems.push("no cursor block");
  if (recAt < 0) problems.push("no records");
  if (mm && cur && !(title < mmAt && mmAt < curAt && curAt < recAt)) problems.push("sections out of order");
  return problems;
}

/* Started from parseTtdb in js/index-ttdb.js, with three changes: both edge
   syntaxes, db: targets, and no silent drops — a section whose header starts
   with @LAT but fails the id pattern goes into store.rejected with its raw
   text and the reason. A section with no header at all is kept in
   store.margin: the margin holds what is written outside the numbered
   records (a named lantern, a witness), and nothing in it is dropped. */
export function parseTtdb(text, stem) {
  const store = {
    stem,
    ok: true,
    error: "",
    title: (text.match(/^#\s+(.+)$/m) || [])[1] || stem,
    meta: {},
    cursor: {},
    records: [],
    byId: new Map(),
    rejected: [],
    margin: [],
    structure: [],
  };
  const mm = fencedBlock(text, "mmpdb");
  const cur = fencedBlock(text, "cursor");
  store.meta = mm ? parseYaml(mm) : {};
  store.cursor = cur ? parseYaml(cur) : {};
  store.dbId = store.meta.db_id || stem;
  store.name = store.meta.db_name || store.title;
  store.umwelt = store.meta.umwelt || {};
  store.role = store.umwelt.role || "";
  store.scope = store.umwelt.scope || "";
  store.display = store.meta.display || null;
  store.score = store.meta.score || null;
  store.maxNodes = Number((store.meta.cursor_policy || {}).max_nodes) || Infinity;
  store.structure = checkStructure(text, mm, cur);

  const chunks = text.split(/^---\s*$/m);
  chunks.forEach((chunk, index) => {
    const lines = chunk.split(/\r?\n/);
    const headerIdx = lines.findIndex((l) => /^@LAT/i.test(l.trim()));
    if (headerIdx < 0) {
      // Past the head, a titled section with no address is margin.
      if (index > 0 && /^##\s+/m.test(chunk) && !/^```mmpdb/m.test(chunk)) {
        store.margin.push({ raw: chunk.trim(), title: titleFrom(lines), body: chunk.replace(/^##\s+.*$/m, "").trim() });
      }
      return;
    }
    const headerLine = lines[headerIdx].trim();
    const m = headerLine.match(HEADER_RE);
    const fields = headerLine.split("|").map((s) => s.trim());
    if (!m) {
      const idToken = fields[0];
      store.rejected.push({
        raw: chunk.trim(),
        header: headerLine,
        id: idToken,
        reason: `${idToken} is not an address: the longitude "${idToken.replace(/^@LAT-?\d+LON/i, "")}" is not a numeral, so this section has no place on the globe.`,
        edges: edgesFrom(fields),
        title: titleFrom(lines.slice(headerIdx + 1)),
      });
      return;
    }
    const id = "LAT" + Number(m[1]) + "LON" + Number(m[2]);
    const attrs = {};
    fields.slice(1).forEach((f) => {
      const i = f.indexOf(":");
      if (i > 0) attrs[f.slice(0, i).trim()] = f.slice(i + 1).trim();
    });
    const { ew, remaining } = parseEpistemicWeight(lines.slice(headerIdx + 1));
    const rec = {
      id,
      lat: Number(m[1]),
      lon: Number(m[2]),
      header: headerLine,
      attrs,
      tags: (attrs.tags || "").split(/[\s,]+/).filter(Boolean),
      edges: edgesFrom(fields),
      ew,
      title: titleFrom(remaining) || id,
      body: remaining.join("\n").trim(),
      step: null,
      variants: [],
    };
    const stepYaml = fencedBlock(rec.body, "me-step");
    if (stepYaml) rec.step = parseYaml(stepYaml);
    rec.variants = fencedBlocks(rec.body, "me-variant").map(parseYaml);
    // ADDENDUM 2: a record with tags:card stands on the globe as a card.
    const cardYaml = fencedBlock(rec.body, "me-card");
    rec.card = cardYaml && rec.tags.includes("card") ? parseYaml(cardYaml) : null;
    store.records.push(rec);
    store.byId.set(id, rec);
  });
  return store;
}

/* A store that failed to load, kept so it can be drawn hollow. */
export function missingStore(stem, error) {
  return { stem, ok: false, error, records: [], byId: new Map(), rejected: [], margin: [], cursor: {}, meta: {}, umwelt: {}, name: stem, dbId: stem, structure: [] };
}

/* ----------------------------------------------------------- coordinates */

/* From app.js. The exhibits keep the essay's RFC-style ids, whose lon runs
   0..9; drawn raw they would bunch up. An mmpdb `display` block spreads
   them; ids, links and headers always show the true coordinates. */
export function displayCoords(store, id) {
  const rec = store && store.byId.get(id);
  if (!rec) return [0, 0];
  const d = store.display || {};
  const lat = rec.lat * (Number(d.lat_scale) || 1);
  const lon = rec.lon * (Number(d.lon_scale) || 1) + (Number(d.lon_offset) || 0);
  return [Math.max(-90, Math.min(90, lat)), lon];
}

// From js/index-ttdb.js: orientationFor, taking (lat, lon) in degrees.
export function orientationFor(lat, lon) {
  const la = rad(lat);
  const lo = rad(lon);
  const x = Math.cos(la) * Math.sin(lo);
  const y = Math.sin(la);
  const z = Math.cos(la) * Math.cos(lo);
  return { lon: -Math.atan2(x, z), lat: Math.atan2(y, Math.hypot(x, z)) };
}

// From js/index.js: projectPoint. Takes the rotation { lat, lon } in radians.
export function projectPoint(lat, lon, r) {
  const latR = (lat * Math.PI) / 180;
  const lonR = (lon * Math.PI) / 180;
  const x = Math.cos(latR) * Math.sin(lonR);
  const y = Math.sin(latR);
  const z = Math.cos(latR) * Math.cos(lonR);

  const cosY = Math.cos(r.lon);
  const sinY = Math.sin(r.lon);
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;

  const cosX = Math.cos(r.lat);
  const sinX = Math.sin(r.lat);
  const y1 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  return [x1, y1, z2];
}

export function unitVector(lat, lon) {
  const la = rad(lat);
  const lo = rad(lon);
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
}

export function vectorToLatLon(v) {
  return [Math.asin(Math.max(-1, Math.min(1, v[1]))) * 180 / Math.PI, Math.atan2(v[0], v[2]) * 180 / Math.PI];
}

export function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
export function normalize(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
export function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
export function angleBetween(a, b) { return Math.acos(clamp(dot(a, b), -1, 1)); }

/* Points along the great circle between two coordinates, by slerp. */
export function greatCircle(a, b, steps = 28) {
  const va = unitVector(a[0], a[1]);
  const vb = unitVector(b[0], b[1]);
  const omega = angleBetween(va, vb);
  const out = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    let v;
    if (omega < 1e-4) v = va;
    else {
      const s1 = Math.sin((1 - t) * omega) / Math.sin(omega);
      const s2 = Math.sin(t * omega) / Math.sin(omega);
      v = [va[0] * s1 + vb[0] * s2, va[1] * s1 + vb[1] * s2, va[2] * s1 + vb[2] * s2];
    }
    out.push(vectorToLatLon(v));
  }
  return out;
}

/* The great-circle midpoint of two coordinates, in degrees. */
export function midpoint(a, b) {
  const v = normalize(unitVector(a[0], a[1]).map((x, k) => x + unitVector(b[0], b[1])[k]));
  return vectorToLatLon(v);
}

/* --------------------------------------------------------------- drawing */

// From js/index.js: drawGraticule and drawVisibleLine, with a colour for
// the dark orbit strip and an alpha so a zoomed globe can thin its lines.
export function drawGraticule(ctx, cx, cy, radius, rot, alpha = 0.10) {
  ctx.strokeStyle = `rgba(124, 199, 255, ${alpha})`;
  ctx.lineWidth = 1;
  for (let lon = -150; lon < 180; lon += 30) {
    const points = [];
    for (let lat = -90; lat <= 90; lat += 6) {
      const [x, y, z] = projectPoint(lat, lon, rot);
      points.push(z > 0 ? [cx + x * radius, cy - y * radius, true] : [0, 0, false]);
    }
    drawVisibleLine(ctx, points);
  }
  for (let lat = -60; lat < 90; lat += 30) {
    const points = [];
    for (let lon = -180; lon <= 180; lon += 6) {
      const [x, y, z] = projectPoint(lat, lon, rot);
      points.push(z > 0 ? [cx + x * radius, cy - y * radius, true] : [0, 0, false]);
    }
    drawVisibleLine(ctx, points);
  }
}

export function drawVisibleLine(ctx, points) {
  let segment = [];
  const flush = () => {
    if (segment.length >= 2) {
      ctx.beginPath();
      ctx.moveTo(segment[0][0], segment[0][1]);
      segment.slice(1).forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.stroke();
    }
    segment = [];
  };
  points.forEach(([px, py, visible]) => {
    if (visible) segment.push([px, py]);
    else flush();
  });
  flush();
}

/* From app.js: the dark sphere, or a dashed hollow one for a store that did
   not load. */
export function drawSphere(ctx, cx, cy, radius, hollow) {
  ctx.save();
  if (hollow) {
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "rgba(255, 90, 79, 0.75)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    return;
  }
  const grad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.45, radius * 0.1, cx, cy, radius);
  grad.addColorStop(0, "#14303a");
  grad.addColorStop(0.65, "#0a1820");
  grad.addColorStop(1, "#050b10");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(124, 199, 255, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

/* An arc on a globe: bright on the front face, dim on the back. `g` is
   { cx, cy, radius, rot }. */
export function drawArc(ctx, g, a, b, style) {
  const pts = greatCircle(a, b).map(([lat, lon]) => {
    const p = projectPoint(lat, lon, g.rot);
    return [g.cx + p[0] * g.radius, g.cy - p[1] * g.radius, p[2]];
  });
  ctx.save();
  ctx.lineWidth = style.width || 1.4;
  if (style.dash) ctx.setLineDash(style.dash);
  for (let i = 1; i < pts.length; i += 1) {
    const front = pts[i][2] > 0 && pts[i - 1][2] > 0;
    ctx.globalAlpha = front ? style.alpha ?? 0.7 : (style.backAlpha ?? 0.12);
    ctx.strokeStyle = style.color;
    ctx.beginPath();
    ctx.moveTo(pts[i - 1][0], pts[i - 1][1]);
    ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }
  ctx.restore();
  return pts;
}
