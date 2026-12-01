// Recompute the e-waste collection rates at @LAT19.08LON72.88 - each country's documented
// formal collection and recycling divided by the e-waste it generated, in 2022.
//
// Both numbers are transcribed from the country table in the annex of the Global E-waste
// Monitor 2024 (UNITAR / ITU), in million kg. The rate is not in that table - it is this
// store's division of one column by another - so the record declares it computed and names
// this file, under the rule at @LAT51.68LON0.2. Countries the table marks N/A for collection
// (Singapore, Malaysia, Saudi Arabia, Indonesia among them) have no rate and are not here.
//
//   node tools/ewaste_rates.mjs      prints the record's `mark:` lines
//
// Not a build step: index.html never calls it, and the store holds its output, not it.
// Source: https://ewastemonitor.info/wp-content/uploads/2024/12/GEM_2024_EN_11_NOV-web.pdf

// lat lon of a national hub | country | generated, million kg | documented collected, million kg
const ROWS = [
  ["39.04 -77.49", "United States", 7188, 4052.8],
  ["39.91 116.39", "China", 12066, 1951.7],
  ["19.08 72.88", "India", 4137, 59.6],
  ["35.68 139.69", "Japan", 2638, 613.4],
  ["-23.55 -46.63", "Brazil", 2443, 79],
  ["50.11 8.68", "Germany", 1767, 956.6],
  ["51.51 -0.13", "United Kingdom", 1652, 501.9],
  ["20.59 -100.39", "Mexico", 1499, 52.6],
  ["48.86 2.35", "France", 1445, 860.7],
  ["45.46 9.19", "Italy", 1124, 461.6],
  ["40.42 -3.70", "Spain", 935, 395.2],
  ["37.57 126.98", "Republic of Korea", 930, 443.1],
  ["43.65 -79.38", "Canada", 774, 98],
  ["13.76 100.50", "Thailand", 753, 29],
  ["-33.87 151.21", "Australia", 583, 292.4],
  ["-26.20 28.05", "South Africa", 527, 22.9],
  ["52.37 4.90", "Netherlands", 387, 228.5],
  ["-33.45 -70.67", "Chile", 230, 7.3],
  ["59.33 18.07", "Sweden", 221, 151.2],
  ["25.20 55.27", "United Arab Emirates", 178, 5.4],
  ["59.91 10.75", "Norway", 145, 107.2],
  ["55.68 12.57", "Denmark", 131, 79],
  ["60.17 24.94", "Finland", 118, 89.6],
  ["53.35 -6.26", "Ireland", 103, 67.4],
];

const fmt = n => n.toLocaleString("en-US", { maximumFractionDigits: 1 });
for (const [ll, name, gen, col] of ROWS){
  const rate = (col / gen * 100).toFixed(1);
  console.log(`mark: ${ll} | ${name} | ${rate} | 2022; ${fmt(col)} of ${fmt(gen)} million kg documented`);
}
const g = ROWS.reduce((a, r) => a + r[2], 0), c = ROWS.reduce((a, r) => a + r[3], 0);
console.log(`# ${ROWS.length} countries: ${fmt(c)} of ${fmt(g)} million kg, ${(c / g * 100).toFixed(1)} %`);
