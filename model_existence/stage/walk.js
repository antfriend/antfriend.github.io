/* model_existence/stage/walk.js — the essay's walk, as the loom reads it.

   The essay's stage is a loom: each step weaves one row. This module
   reads, from the stores alone, what the loom needs to weave a row: the
   Wikipedia pages the step and its record cite (the row's yarn), the
   record's epistemic weight (its tension), its edges (stitches back to the
   rows that showed their targets), for the split, the second walker's
   record, and a small summary of each store the walk shows, for the
   loom's motifs. Pure, so it runs in node as well as on the page. */

const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

function articleOf(url) {
  const path = url.split("#")[0].replace(/^https?:\/\/[^/]+\/wiki\//, "");
  let title = path;
  try { title = decodeURIComponent(path); } catch (e) { /* keep it encoded */ }
  return { key: title, title: title.replace(/_/g, " ") };
}

/* The pages a record's "Wikipedia:" lines cite, one entry per article. */
export function citesOf(body) {
  const out = [];
  String(body || "").split("\n").forEach((line) => {
    if (!/^\s*Wikipedia:/.test(line)) return;
    for (const m of line.matchAll(LINK)) {
      const a = articleOf(m[2]);
      if (!out.some((c) => c.key === a.key)) out.push({ key: a.key, title: a.title, url: m[2].split("#")[0] });
    }
  });
  return out;
}

function weight(rec) {
  return rec && rec.ew ? { conf: rec.ew.conf, rev: rec.ew.rev, sal: rec.ew.sal, eps: rec.ew.eps } : null;
}

/* A record's first `code` span: its sentence, where it has one. */
function codeOf(rec) {
  const m = String(rec.body || "").match(/`([^`\n]+)`/);
  return m ? m[1] : "";
}

/* A store, as small as the loom needs it: its records, their edges and
   weights, and the sections its parser refused. */
function summary(store) {
  return {
    stem: store.stem,
    name: store.name,
    dbId: store.dbId,
    records: store.records.map((r) => ({
      id: r.id, lat: r.lat, lon: r.lon, title: r.title, tags: r.tags || [], code: codeOf(r), ew: weight(r),
      edges: r.edges.map((e) => ({ type: e.type, kind: e.kind, target: e.target || "", db: e.db || "" })),
    })),
    rejected: (store.rejected || []).map((x) => ({ id: x.id, title: x.title || "", reason: x.reason || "", edges: (x.edges || []).map((e) => ({ type: e.type, target: e.target || "" })) })),
  };
}

/* The walk: the reader's path through the essay, a row per step.
   path: the steps in order; storeFor(stem) -> parsed store; stemOfDb(db_id)
   -> stem. */
export function walkOf(path, storeFor, stemOfDb) {
  const shown = new Map(); // stem#id -> row index that first showed it
  const articles = new Map();
  const rows = path.map((step, i) => {
    const store = storeFor(step.stem);
    const ok = store && store.ok;
    const rec = ok ? store.byId.get(step.recordId) || null : null;
    let alt = null;
    if (step.action === "split" && ok && rec) {
      const b = Number(step.args && step.args.b);
      alt = store.records.find((r) => r.lat === b && r.lon === rec.lon) ||
        store.records.find((r) => r.lat === b) || null;
    }
    const cites = citesOf(step.rec && step.rec.body);
    citesOf(rec && rec.body).forEach((c) => { if (!cites.some((x) => x.key === c.key)) cites.push(c); });
    if (alt) citesOf(alt.body).forEach((c) => { if (!cites.some((x) => x.key === c.key)) cites.push(c); });
    cites.forEach((c) => {
      if (!articles.has(c.key)) articles.set(c.key, { key: c.key, title: c.title, url: c.url, order: articles.size, uses: [] });
      articles.get(c.key).uses.push(i);
    });
    [rec, alt].forEach((r) => { if (r && !shown.has(step.stem + "#" + r.id)) shown.set(step.stem + "#" + r.id, i); });
    return {
      i,
      id: step.id,
      title: step.title,
      stem: step.stem,
      store: ok ? store.name : step.stem,
      recordId: step.recordId,
      record: rec ? { id: rec.id, title: rec.title, ew: weight(rec), edges: rec.edges } : null,
      alt: alt ? { id: alt.id, title: alt.title, ew: weight(alt), edges: alt.edges } : null,
      action: step.action,
      args: step.args || {},
      bars: step.bars,
      cites: cites.map((c) => c.key),
    };
  });
  // The stores the rows show, and the ones their edges lead into.
  const stores = {};
  const addStore = (stem) => {
    if (!stem || stores[stem]) return;
    const st = storeFor(stem);
    if (st && st.ok) stores[stem] = summary(st);
  };
  rows.forEach((row) => addStore(row.stem));
  // Each edge, resolved: the row that showed its target, or where it leads.
  rows.forEach((row) => {
    [row.record, row.alt].forEach((r) => {
      if (!r) return;
      r.edges = r.edges.filter((e) => e.type !== "next").map((e) => {
        const out = { type: e.type, kind: e.kind, target: e.target || "" };
        if (e.kind === "local") {
          const at = shown.get(row.stem + "#" + e.target);
          out.row = at === undefined ? -1 : at;
          const store = storeFor(row.stem);
          const t = store && store.ok ? store.byId.get(e.target) : null;
          out.title = t ? t.title : e.target;
          out.ew = weight(t);
        } else if (e.kind === "db") {
          const stem = stemOfDb ? stemOfDb(e.db) : null;
          const store = stem ? storeFor(stem) : null;
          out.stem = stem;
          out.store = store && store.ok ? store.name : e.db;
          const t = store && store.ok && e.target ? store.byId.get(e.target) : null;
          out.title = t ? t.title : "";
          out.ew = weight(t);
          out.row = -1;
          addStore(stem);
        } else {
          out.row = -1;
        }
        return out;
      });
    });
  });
  rows.forEach((row, i) => { row.next = (path[i].next || []).slice(); });
  // The walk is a loop when its last step leads back to its first.
  const loops = rows.length > 1 && rows[rows.length - 1].next.includes(rows[0].id);
  return { rows, articles: Array.from(articles.values()), byId: new Map(rows.map((r) => [r.id, r.i])), stores, loops };
}
