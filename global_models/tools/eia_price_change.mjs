// Recompute the residential price changes at @LAT37.54LON-77.44 - the average residential
// electricity price in each state wholly or mostly inside PJM, January-September 2026 against
// January-September 2025, as a percent change.
//
// Both prices are transcribed from EIA Electric Power Monthly Table 5.6.B (year-to-date
// through September 2026 and 2025, cents per kWh); the 2026 values are EIA's preliminary
// estimates. The percent change is not in that table - it is this store's division of one
// column by the other - so the record declares it computed and names this file, under the rule
// at @LAT51.68LON0.2. States only partly in PJM (Illinois, Indiana, Kentucky, Michigan, North
// Carolina, Tennessee) are left out: their state averages mix in customers of other markets.
//
//   node tools/eia_price_change.mjs      prints the record's `mark:` and `reference_value:` lines
//
// Not a build step: index.html never calls it, and the store holds its output, not it.
// Source: https://www.eia.gov/electricity/monthly/xls/table_5_06_b.xlsx

// lat lon of the state capital | state | residential cents/kWh, Jan-Sep 2026 | same, Jan-Sep 2025
const ROWS = [
  ["37.54 -77.44", "Virginia", 17.03, 15.14],
  ["38.98 -76.49", "Maryland", 21.34, 19.13],
  ["38.90 -77.04", "District of Columbia", 24.96, 21.44],
  ["39.16 -75.52", "Delaware", 18.08, 16.92],
  ["40.22 -74.76", "New Jersey", 24.14, 22.42],
  ["40.27 -76.88", "Pennsylvania", 21.24, 19.00],
  ["39.96 -83.00", "Ohio", 18.84, 16.72],
  ["38.35 -81.63", "West Virginia", 15.64, 15.42],
];
const US = [18.19, 17.14];

const pct = (a, b) => ((a / b - 1) * 100).toFixed(1);
for (const [ll, name, now, then] of ROWS)
  console.log(`mark: ${ll} | ${name} | ${pct(now, then)} | Jan-Sep 2026 ${now.toFixed(2)} cents/kWh against ${then.toFixed(2)} in Jan-Sep 2025, EIA`);
console.log(`reference_value: United States | ${pct(...US)} | Jan-Sep 2026 ${US[0].toFixed(2)} cents/kWh against ${US[1].toFixed(2)}, EIA`);
