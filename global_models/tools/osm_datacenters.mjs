// Recompute the data-center density cells at @LAT39.04LON-77.49 - OpenStreetMap features
// tagged telecom=data_center, counted per 2-degree cell.
//
// Why this is computed rather than transcribed: nobody publishes a count of mapped data
// centers per cell. The count is arithmetic on a public database, so it is this store's own
// analysis and declares a method and something that re-runs it, like every computed value
// here. It is also a snapshot - OSM changes daily - so a re-run will not reproduce the
// stored numbers exactly, and the record says which snapshot they came from.
//
//   node tools/osm_datacenters.mjs                 fetch from the Overpass API, then count
//   node tools/osm_datacenters.mjs saved.json      count a saved Overpass response instead
//
// It prints the `sites:`, `snapshot:` and `cell:` lines for the record's ttdb-render block.
// Not a build step: index.html never calls it, and the store holds its output, not it.
//
// Data (c) OpenStreetMap contributors, ODbL 1.0 - https://www.openstreetmap.org/copyright
import fs from "node:fs";

const CELL = 2;                                   // degrees; the record's cell_size
const QUERY = '[out:json][timeout:200];nwr["telecom"="data_center"];out center tags;';
const ENDPOINT = "https://overpass-api.de/api/interpreter";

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

// A way or relation is located at the centre Overpass computes for it; a node at itself.
// One feature is one site: a campus mapped as several buildings counts several times,
// and an untagged site counts not at all. The record says so.
const sites = data.elements
  .map(e => ({ lat: e.lat ?? (e.center && e.center.lat), lon: e.lon ?? (e.center && e.center.lon) }))
  .filter(e => Number.isFinite(e.lat) && Number.isFinite(e.lon));

// Cells are keyed by their south-west corner, a multiple of CELL degrees.
const corner = v => Math.floor(v / CELL) * CELL;
const cells = new Map();
for (const s of sites){
  const k = corner(s.lat) + " " + corner(Math.min(s.lon, 179.999999));
  cells.set(k, (cells.get(k) || 0) + 1);
}
// Densest first, then south to north, west to east, so the block diffs stably.
const rows = [...cells].sort((a, b) => b[1] - a[1] ||
  (+a[0].split(" ")[0]) - (+b[0].split(" ")[0]) || (+a[0].split(" ")[1]) - (+b[0].split(" ")[1]));

const stamp = (data.osm3s && data.osm3s.timestamp_osm_base || "").slice(0, 10);
console.log("sites: " + sites.length);
console.log("snapshot: " + stamp);
console.log("# " + rows.length + " occupied cells of " + (180 / CELL) * (360 / CELL));
// The summary figures the record's prose quotes, so they are re-run with the cells.
const counts = rows.map(r => r[1]);
const top10 = counts.slice(0, 10).reduce((a, n) => a + n, 0);
console.log("# densest cell holds " + counts[0] + ", the next " + counts[1]);
console.log("# the ten densest cells hold " + (top10 / sites.length * 100).toFixed(1) + " % of sites");
console.log("# " + counts.filter(n => n === 1).length + " cells hold exactly one; median occupied cell holds "
            + [...counts].sort((a, b) => a - b)[Math.floor(counts.length / 2)]);
for (const [k, n] of rows) console.log("cell: " + k + " | " + n);
