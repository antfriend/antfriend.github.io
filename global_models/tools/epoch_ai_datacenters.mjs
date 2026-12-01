// Recompute the AI data-center power at @LAT32.45LON-99.73 - Epoch AI's frontier AI data centers,
// their current power summed by US state and, outside the US, by country.
//
// Epoch AI's AI Data Centers database (CC BY 4.0) lists frontier AI campuses one row each, with a
// "Current power (MW)" column and an address but no coordinates. Rows whose current power is 0 or
// blank - announced or under construction - are left out. The state is read from the address
// (", TX 79601" and the like); the handful of rows with no usable address are assigned by the
// OVERRIDE table below, from the site name. The sums are this store's, not Epoch's, so the record
// declares them computed and names this file, under the rule at @LAT51.68LON0.2.
//
//   curl -sSL -o data_centers.csv https://epoch.ai/data/data_centers/data_centers.csv
//   node tools/epoch_ai_datacenters.mjs data_centers.csv
//
// It prints the record's `mark:` lines and summary comments. Not a build step: index.html never
// calls it, and the store holds its output, not it. The database is refreshed often, so a re-run
// on a later download will differ; the record names the date of the copy it holds.

import { readFileSync } from "node:fs";

// RFC 4180 CSV: quoted fields may hold commas, doubled quotes and newlines
function parseCSV(text){
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++){
    const c = text[i];
    if (q){
      if (c === '"'){ if (text[i + 1] === '"'){ f += '"'; i++; } else q = false; }
      else f += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r"){
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(f); rows.push(row); row = []; f = "";
    } else f += c;
  }
  if (f || row.length){ row.push(f); rows.push(row); }
  return rows;
}

const STATES = { AL:"Alabama", AZ:"Arizona", GA:"Georgia", IA:"Iowa", ID:"Idaho", IN:"Indiana",
  LA:"Louisiana", MN:"Minnesota", MO:"Missouri", MS:"Mississippi", NC:"North Carolina", ND:"North Dakota",
  NE:"Nebraska", NJ:"New Jersey", NM:"New Mexico", NV:"Nevada", NY:"New York", OH:"Ohio", OK:"Oklahoma",
  OR:"Oregon", PA:"Pennsylvania", SC:"South Carolina", TN:"Tennessee", TX:"Texas", UT:"Utah",
  VA:"Virginia", WI:"Wisconsin", WY:"Wyoming" };
const NAMES = Object.fromEntries(Object.entries(STATES).map(([k, v]) => [v.toLowerCase(), k]));
// rows whose address gives no state, assigned from the site name
const OVERRIDE = { "Google Mesa": "AZ", "Google Kansas City East": "MO", "Google Storey County": "NV",
  "AWS New Albany": "OH", "Stream Phoenix": "AZ", "Amazon Madison Mega Site": "MS" };

// each ring sits at its region's largest site's town (Abu Dhabi for the UAE site in Al Dhafrah)
const HUB = {
  Tennessee: "35.15 -90.05", Texas: "32.45 -99.73", Indiana: "41.72 -86.53", Ohio: "40.08 -82.81",
  Georgia: "33.45 -84.45", Oklahoma: "36.31 -95.32", Wisconsin: "42.71 -87.88", "New York": "43.33 -78.55",
  Iowa: "41.26 -95.86", Virginia: "37.52 -77.32", Arizona: "33.44 -112.36", Minnesota: "44.74 -93.13",
  Mississippi: "32.43 -90.13", Nebraska: "41.26 -96.01", Missouri: "39.10 -94.58", Oregon: "45.52 -122.99",
  Alabama: "32.37 -86.30", Idaho: "43.49 -116.42", Wyoming: "41.14 -104.82", Utah: "40.31 -112.01",
  "South Carolina": "33.74 -81.84", "New Mexico": "34.81 -106.73", Nevada: "39.54 -119.44",
  "North Dakota": "46.00 -98.53", Pennsylvania: "41.05 -76.23", "North Carolina": "35.17 -83.92",
  "New Jersey": "39.49 -75.03",
  Malaysia: "1.43 103.63", "United Arab Emirates": "24.45 54.38", China: "41.03 113.13",
  "United Kingdom": "51.71 -0.03", Indonesia: "1.13 104.05", Norway: "58.30 7.84", Finland: "60.63 25.32",
  Australia: "-37.81 144.96", France: "48.57 2.25", Portugal: "37.96 -8.87", Iceland: "63.99 -22.56",
};

const [header, ...body] = parseCSV(readFileSync(process.argv[2], "utf8")).filter(r => r.length > 1);
const col = n => { const i = header.indexOf(n); if (i < 0) throw new Error("no column " + n); return i; };
const iName = col("Name"), iMW = col("Current power (MW)"), iCountry = col("Country"), iAddr = col("Address");

const regions = new Map(); let total = 0, sites = 0; const byCountry = new Map();
for (const r of body){
  const mw = parseFloat(r[iMW]);
  if (!(mw > 0)) continue;
  const name = r[iName].trim(), country = r[iCountry].trim();
  let region = country;
  if (country === "United States"){
    const a = r[iAddr];
    let st = OVERRIDE[name] || (a.match(/\b([A-Z]{2})\s*,?\s*\d{5}\b/) || a.match(/,\s*([A-Z]{2})\s*(?:,|$)/) || [])[1];
    if (!st){ const m = a.toLowerCase().match(new RegExp("\\b(" + Object.keys(NAMES).join("|") + ")\\b")); if (m) st = NAMES[m[1]]; }
    if (!st || !STATES[st]) throw new Error("no state for " + name + " | " + a);
    region = STATES[st];
  }
  if (!HUB[region]) throw new Error("no hub for " + region);
  const g = regions.get(region) || { mw: 0, n: 0, top: null };
  g.mw += mw; g.n++; if (!g.top || mw > g.top.mw) g.top = { name, mw };
  regions.set(region, g);
  byCountry.set(country, (byCountry.get(country) || 0) + mw);
  total += mw; sites++;
}

const r0 = n => Math.round(n);
console.log(`# ${sites} operating sites, ${r0(total)} MW current power, ${regions.size} regions`);
for (const [c, mw] of [...byCountry].sort((a, b) => b[1] - a[1]))
  console.log(`# country ${c}: ${r0(mw)} MW (${(mw / total * 100).toFixed(1)} %)`);
for (const [reg, g] of [...regions].sort((a, b) => b[1].mw - a[1].mw || a[0].localeCompare(b[0])))
  console.log(`mark: ${HUB[reg]} | ${reg} | ${r0(g.mw)} | ${g.n} site${g.n > 1 ? "s" : ""}; largest ${g.top.name}, ${r0(g.top.mw)} MW`);
