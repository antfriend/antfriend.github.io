// Recompute the data-center land cells at @LAT39.0LON-77.6 - the area of OpenStreetMap
// features tagged telecom=data_center that are mapped as areas, summed per 2-degree cell.
//
// The companion of tools/osm_datacenters.mjs, which counts the same features as points.
// This one keeps only the ones drawn as outlines - closed ways and multipolygon relations -
// and measures them, because land is an area and a point has none. Like that tool it is
// this store's own arithmetic on a public database, a dated snapshot, and re-running it
// will not reproduce the stored numbers exactly.
//
//   node tools/osm_datacenter_land.mjs              fetch from the Overpass API, then measure
//   node tools/osm_datacenter_land.mjs saved.json   measure a saved Overpass response instead
//
// It prints the `sites:`, `snapshot:`, `hectares:` and `cell:` lines for the record's
// ttdb-render block, and summary comments the record's prose quotes.
// Not a build step: index.html never calls it, and the store holds its output, not it.
//
// Data (c) OpenStreetMap contributors, ODbL 1.0 - https://www.openstreetmap.org/copyright
import fs from "node:fs";

const CELL = 2;                                   // degrees; the record's cell_size
const QUERY = '[out:json][timeout:300];(way["telecom"="data_center"];relation["telecom"="data_center"];);out geom;';
const ENDPOINT = "https://overpass-api.de/api/interpreter";
const R = 6371008.8;                              // mean Earth radius, metres

let data;
if (process.argv[2]){
  data = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
} else {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "global-models-tool/1.0" },
    body: "data=" + encodeURIComponent(QUERY)
  });
  if (!res.ok) throw new Error("Overpass " + res.status + " " + res.statusText);
  data = await res.json();
}

// Area of a ring of {lat, lon} on a local equal-area plane: longitude scaled by the cosine
// of the ring's mean latitude. Good to well under a percent at the size of a campus.
function ringArea(pts){
  const lat0 = pts.reduce((a, p) => a + p.lat, 0) / pts.length * Math.PI / 180;
  const k = Math.PI / 180 * R;
  let s = 0;
  for (let i = 0; i < pts.length; i++){
    const a = pts[i], b = pts[(i + 1) % pts.length];
    s += (a.lon * Math.cos(lat0) * k) * (b.lat * k) - (b.lon * Math.cos(lat0) * k) * (a.lat * k);
  }
  return Math.abs(s) / 2;                          // square metres
}
const closed = g => g && g.length >= 4 && g[0].lat === g[g.length - 1].lat && g[0].lon === g[g.length - 1].lon;

// Join a relation's member ways into closed rings, end to end, for one role.
function rings(members, role){
  const segs = members.filter(m => m.type === "way" && m.role === role && m.geometry).map(m => m.geometry.slice());
  const out = [];
  while (segs.length){
    let ring = segs.shift();
    let grew = true;
    while (!closed(ring) && grew){
      grew = false;
      const end = ring[ring.length - 1];
      for (let i = 0; i < segs.length; i++){
        const s = segs[i], f = s[0], l = s[s.length - 1];
        if (f.lat === end.lat && f.lon === end.lon){ ring = ring.concat(s.slice(1)); }
        else if (l.lat === end.lat && l.lon === end.lon){ ring = ring.concat(s.slice(0, -1).reverse()); }
        else continue;
        segs.splice(i, 1); grew = true; break;
      }
    }
    if (closed(ring)) out.push(ring);              // an unclosable ring is dropped, not guessed
  }
  return out;
}

// Each feature as one or more outer rings, inner rings subtracted from the area.
const polys = [];
for (const e of data.elements){
  if (e.type === "way" && closed(e.geometry)){
    polys.push({ outer:[e.geometry], area: ringArea(e.geometry) });
  } else if (e.type === "relation" && e.members){
    const outer = rings(e.members, "outer"), inner = rings(e.members, "inner");
    if (!outer.length) continue;
    const a = outer.reduce((s, r) => s + ringArea(r), 0) - inner.reduce((s, r) => s + ringArea(r), 0);
    if (a > 0) polys.push({ outer, area: a });
  }
}
for (const p of polys){
  const all = p.outer.flat();
  p.box = [Math.min(...all.map(q => q.lat)), Math.max(...all.map(q => q.lat)),
           Math.min(...all.map(q => q.lon)), Math.max(...all.map(q => q.lon))];
  const r = p.outer[0];
  p.c = { lat: r.reduce((s, q) => s + q.lat, 0) / r.length, lon: r.reduce((s, q) => s + q.lon, 0) / r.length };
}

// A campus mapped as a site outline AND as the buildings inside it would be counted twice.
// So a feature whose centre lies inside a larger data-center outline is left out: the
// outermost outline is the land; the buildings on it are already inside it.
function inside(pt, ring){
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++){
    const a = ring[i], b = ring[j];
    if ((a.lat > pt.lat) !== (b.lat > pt.lat) &&
        pt.lon < (b.lon - a.lon) * (pt.lat - a.lat) / (b.lat - a.lat) + a.lon) c = !c;
  }
  return c;
}
polys.sort((a, b) => b.area - a.area);
const kept = [];
let nested = 0;
for (const p of polys){
  const host = kept.find(q => q.area > p.area &&
    p.c.lat >= q.box[0] && p.c.lat <= q.box[1] && p.c.lon >= q.box[2] && p.c.lon <= q.box[3] &&
    q.outer.some(r => inside(p.c, r)));
  if (host) nested++; else kept.push(p);
}

const corner = v => Math.floor(v / CELL) * CELL;
const cells = new Map();
for (const p of kept){
  const k = corner(p.c.lat) + " " + corner(Math.min(p.c.lon, 179.999999));
  cells.set(k, (cells.get(k) || 0) + p.area / 1e4);  // hectares
}
const rows = [...cells].map(([k, ha]) => [k, Math.round(ha * 10) / 10]).filter(r => r[1] > 0)
  .sort((a, b) => b[1] - a[1] ||
    (+a[0].split(" ")[0]) - (+b[0].split(" ")[0]) || (+a[0].split(" ")[1]) - (+b[0].split(" ")[1]));
const total = rows.reduce((a, r) => a + r[1], 0);

const stamp = (data.osm3s && data.osm3s.timestamp_osm_base || "").slice(0, 10);
console.log("sites: " + kept.length);
console.log("snapshot: " + stamp);
console.log("hectares: " + total.toFixed(1));
console.log("# " + polys.length + " outlines measured, " + nested + " left out as inside a larger one");
console.log("# " + rows.length + " occupied cells of " + (180 / CELL) * (360 / CELL));
console.log("# densest cell " + rows[0][1] + " ha, the next " + rows[1][1]);
const top10 = rows.slice(0, 10).reduce((a, r) => a + r[1], 0);
console.log("# the ten largest cells hold " + (top10 / total * 100).toFixed(1) + " % of the area");
console.log("# largest single outline " + (kept[0].area / 1e4).toFixed(1) + " ha at " +
            kept[0].c.lat.toFixed(3) + " " + kept[0].c.lon.toFixed(3));
console.log("# median outline " + (kept.map(p => p.area / 1e4).sort((a, b) => a - b)[Math.floor(kept.length / 2)]).toFixed(2) + " ha");
for (const [k, ha] of rows) console.log("cell: " + k + " | " + ha);
