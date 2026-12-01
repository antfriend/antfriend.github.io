"""Recompute the water-stress siting at @LAT51.51LON-0.13 - which baseline water-stress class
each mapped data center sits in, from OpenStreetMap sites and WRI Aqueduct 4.0 basins.

Each OpenStreetMap feature tagged telecom=data_center (a node, or a way or relation at the centre
Overpass computes - the same sites @LAT39.04LON-77.49 counts) is placed in the Aqueduct 4.0
`baseline_annual` polygon that contains it: a HydroBASINS level-6 sub-basin cut by province,
carrying the basin's baseline water stress class `bws_cat` and the country `name_0`. Nothing is
interpolated; a site in no polygon (offshore, or on a coastline the polygons miss) is counted as
unplaced. This is the store's own overlay of two public datasets, so the record is
`provenance: computed` and names this file, under the rule at @LAT51.68LON0.2.

Unlike the other tools here it is Python, because Aqueduct ships as a file geodatabase that only
GDAL reads. It needs pyogrio and shapely (pip install pyogrio shapely) and two inputs:

    python tools/datacenter_water_siting.py Aq40_Y2023D07M05.gdb osm_sites.json

  - the geodatabase from https://files.wri.org/aqueduct/aqueduct-4-0-water-risk-data.zip
  - a saved Overpass response for [out:json];nwr["telecom"="data_center"];out center tags;

It prints the record's `term:` counts, the per-country `mark:` lines and summary comments.
Not a build step: index.html never calls it, and the store holds its output, not it.

Aqueduct 4.0: WRI, CC BY 4.0. Sites: (c) OpenStreetMap contributors, ODbL 1.0 - only counts
and shares derived from them are printed, no site is reproduced.
"""
import json, sys

from shapely import STRtree, points

MIN_SITES = 30          # a country gets a ring only with at least this many mapped sites
CLASSES = {-1: "arid and low water use", 0: "low", 1: "low to medium", 2: "medium to high",
           3: "high", 4: "extremely high"}

gdb, osm = sys.argv[1], sys.argv[2]
# read without geopandas: pyogrio.raw.read returns (meta, fids, geometry as WKB, field arrays)
from pyogrio.raw import read
from shapely import from_wkb
meta, _fids, wkb, fields = read(gdb, layer="baseline_annual", columns=["bws_cat", "name_0"])
geoms = from_wkb(wkb)
# the arrays come back in the layer's own column order, not the order asked for
cols = list(meta["fields"])
bws, name = fields[cols.index("bws_cat")], fields[cols.index("name_0")]
tree = STRtree(geoms)

data = json.load(open(osm, encoding="utf8"))
pts = []
for e in data["elements"]:
    lat = e.get("lat", (e.get("center") or {}).get("lat"))
    lon = e.get("lon", (e.get("center") or {}).get("lon"))
    if lat is not None and lon is not None:
        pts.append((lon, lat))
P = points(pts)
pi, gi = tree.query(P, predicate="within")
hit = {}
for p, g in zip(pi, gi):
    hit.setdefault(int(p), int(g))          # first containing polygon; they do not overlap

by_class, by_country = {}, {}
unplaced = 0
for i in range(len(pts)):
    g = hit.get(i)
    if g is None:
        unplaced += 1
        continue
    c = int(bws[g]) if bws[g] is not None else -9999
    by_class[c] = by_class.get(c, 0) + 1
    n = name[g] or "?"
    t = by_country.setdefault(n, {"all": 0, "high": 0, "lon": 0.0, "lat": 0.0})
    t["all"] += 1
    t["lon"] += pts[i][0]; t["lat"] += pts[i][1]
    if c >= 3:
        t["high"] += 1

placed = len(pts) - unplaced
stamp = (data.get("osm3s", {}).get("timestamp_osm_base") or "")[:10]
print("# sites " + str(len(pts)) + ", placed " + str(placed) + ", unplaced " + str(unplaced) + ", snapshot " + stamp)
for c in sorted(by_class):
    print("# class " + str(c) + " " + CLASSES.get(c, "no data") + ": " + str(by_class[c]) +
          " (" + format(by_class[c] / placed * 100, ".1f") + " %)")
high = sum(v for c, v in by_class.items() if c >= 3)
print("# high or extremely high: " + str(high) + " of " + str(placed) + " = " + format(high / placed * 100, ".1f") + " %")
print("term counts: extreme " + str(by_class.get(4, 0)) + ", high " + str(by_class.get(3, 0)) +
      ", medium-high " + str(by_class.get(2, 0)) + ", lower " + str(sum(by_class.get(c, 0) for c in (-1, 0, 1))) +
      ", no data " + str(sum(v for c, v in by_class.items() if c not in CLASSES)))
# a ring per country with enough sites, at the mean position of its own sites
rows = [(n, t) for n, t in by_country.items() if t["all"] >= MIN_SITES]
rows.sort(key=lambda r: (-r[1]["high"] / r[1]["all"], r[0]))
for n, t in rows:
    share = t["high"] / t["all"] * 100
    print("mark: %.2f %.2f | %s | %.1f | %d of %d mapped sites in high or extremely high baseline water stress"
          % (t["lat"] / t["all"], t["lon"] / t["all"], n, share, t["high"], t["all"]))
