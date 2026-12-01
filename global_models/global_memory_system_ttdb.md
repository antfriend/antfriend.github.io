# Global Models — the Earth as its instruments know it

```mmpdb
db_id: global-models-001
db_name: Global Models (climate renderings on a TTDB globe)
coord_increment:
  lat: 1
  lon: 1
collision_policy: reject
timestamp_kind: unix
umwelt:
  umwelt_id: earth-as-instrumented
  role: renderer
  perspective: the Earth described by the instruments that measure it, each claim standing where its evidence is made
  scope: the major, best-understood processes of anthropogenic climate change, and where the infrastructure that drives it sits in the climate those processes move
  constraints:
    - every-number-cites-its-source
    - a-measurement-and-a-model-output-are-never-printed-alike
    - a-simplification-is-written-down-as-a-simplification
    - conf-encodes-the-assessed-confidence-of-the-source-not-the-author-opinion
    - a-transcribed-value-and-a-computed-value-are-never-printed-alike
    - a-computed-value-declares-its-method-and-what-re-runs-it
  globe:
    frame: earth-geographic
    origin: "@LAT0LON0"
    mapping: "lat/lon are TRUE geographic degrees (WGS84), not a knowledge-map projection. A record sits at the locus that most constrains it - the place you would go to check it. Mauna Loa holds CO2; Station ALOHA holds ocean pH; the RAPID array at 26.5N holds the AMOC. Global fields sit at the origin."
    note: "Consequence: the knowledge globe and the Earth globe are the same globe, so this store renders unchanged in a generic TTCP viewer. Second consequence, less convenient - see @LAT0.1LON0.1."
cursor_policy:
  max_preview_chars: 256
  max_nodes: 64
typed_edges:
  enabled: true
  syntax: "type@LATxLONy"
  note: "depends_on / supports / derived_from / refines / renders / measures / contradicts / revises"
librarian:
  enabled: false
  primitive_queries: []
```

```cursor
selected:
  - "@LAT1.35LON103.82"
preview:
  "@LAT1.35LON103.82": "Data Centers - the default rendering. The zone bands of @LAT0LON0 read for siting: hot-humid, hot-dry, temperate, the cool siting band, cold. Thirteen national rings, and the 8,808 count split by side of 18-27 C - only 600 too hot, most of the rest on the free-cooling side."
  "@LAT0LON0": "Temperature Zones - the five Koppen-Geiger major classes as translucent areas, migrating poleward with global mean temperature."
agent_note: "Updated 2026-11-30. The store now leads with @LAT1.35LON103.82 Data Centers, the first layer about what is built in the climate rather than the climate itself, and the default selection. It was asked for as nearly 7,000 of 8,000-odd data centers sitting in the wrong kind of hot, dry place, and the source does not say that: Rest of World with Climate Central count 8,808 operational sites against ASHRAE 18-27 C and find nearly 7,000 outside it, but only 600 too hot - the vast majority are colder, which is the free-cooling side. The legend prints that split with its inequalities (at most 6,400 colder, at least 1,800 in range, derived in the app from the source's own nearly 7,000) and keeps water stress, Rosa et al. 2026 on 9,347 sites, as a second dataset beside it. No new kind: zonal-class gained bands_from, so the siting bands borrow the zone geometry and migrate with it, plus mark lines for national rings and the composition terms, which now live in one compose() shared by both kinds. Grid carbon, at first the missing siting term, is now drawn at @LAT39.91LON116.39 as a new kind, place-set: 35 national rings coloured by Ember's lifecycle gCO2e/kWh for 2025 (2024 where no 2025 row), nothing on the field because a national figure has no geography inside the nation, and no timeline because one year's mix is not a function of warming. The national grids differ by a factor of about 25, against about 4 for the cooling share, so where a data center draws its power matters more than how well it is cooled. AI workload followed at @LAT32.45LON-99.73: Epoch AI's AI Data Centers database, a 2026-12-01 copy, 79 operating frontier AI campuses drawing 16,108 MW, summed by US state and by country into 38 rings by tools/epoch_ai_datacenters.mjs - Texas 1,807 MW, Tennessee 1,673, Ohio 1,662, Malaysia 1,251, the US 83.2 percent - with the IEA's 15 percent of 2024 data-center electricity drawn by accelerated servers, its AI proxy, as bars. Power is capacity, not workload, and the database is not a census. Renewable energy followed at @LAT50.85LON4.35: the EU's first reporting period of data centres' Renewable Energy Factor, COM(2026) 500 Figure 5, as rings for the 14 countries with three or more reporting sites - Finland and Greece 100 percent down to Sweden 50 - against the EU's 0.86, and the IEA's physical supply mix for data centres worldwide as bars, renewables 27 percent. The factor is mostly contracts and certificates, and the record says why Sweden reads low on a clean grid. Carbon emissions followed at @LAT41.65LON-93.47: Meta's 20 owned data centers' scope 2 location-based emissions for 2025 as rings sized by tonnes, Altoona 837,244 at the top and Lulea 5,290 at the bottom, every one of them 0 market-based; the bars are its data centers' 7.75 Mt location-based - owned, leased and related - against 6,146 tonnes market-based. Google's 11.28 Mt against 3.06 Mt and the IEA's 180 Mt worldwide are printed. The price impact followed at @LAT37.54LON-77.44: PJM's independent market monitor attributes $29.4 billion, 46.2 percent, of the $63.6 billion in capacity charges from the 2025/2026 to 2028/2029 auctions to data center load - its counterfactual, drawn as bars - and the rings are the measured change in average residential prices, January-September 2026 against 2025, in the eight states and DC wholly or mostly in PJM, computed from EIA Table 5.6.B by tools/eia_price_change.mjs: DC 16.4 percent, Ohio 12.7, Virginia 12.5, West Virginia 1.4, against 6.1 for the US. The rings are not attributed to data centers, and LBNL's finding that load growth has mostly lowered real prices since 2019 is printed beside them. The demand forecast followed at @LAT48.86LON2.35: the IEA's Energy and AI Base Case for data center electricity in 2030, by region from its Annex A as rings sized by TWh - the US 426, China 277, Europe 113, the rest of Asia Pacific 101 by subtraction - 946 TWh worldwide against 416 in 2024, with the same 946 by kind of data center as bars and the other cases, 669 to 1,264, printed. The April 2026 update keeps 2030 near 950 and puts 2025 at 485. Annex A is CC BY-NC-SA, and LICENSE says which values are. The interconnection queue followed at @LAT30.27LON-97.74: LBNL's Queued Up 2026 generation and storage seeking a grid connection at the end of 2025 by region as rings sized by GW - 2,061 GW against a 1,374 GW US fleet, about 13 percent of 2000-2020 requests ever built, a 61-month median - and ERCOT's own 462.8 GW generation queue by fuel as bars, beside its roughly 474 GW of large-load requests, about 90 percent data centers. The two queues are different things and the record keeps them apart. Water stress siting followed at @LAT51.51LON-0.13: the store's own overlay of the 4,889 OpenStreetMap data centers on WRI Aqueduct 4.0 sub-basins by tools/datacenter_water_siting.py - 38.7 percent of the 4,886 placed sit in high or extremely high baseline water stress - with 25 countries' shares as rings, South Africa 98.1 down to seven countries at 0, and every placed site by class as bars. It is the basin-level answer the national ratios at @LAT25.2LON55.27 cannot give: the United Kingdom is low nationally and 59.9 percent high at its sites. Embodied carbon followed at @LAT47.67LON-122.12: three companies' reported Scope 3 capital goods, drawn at headquarters and sized by tonnage - Amazon 16.96 million tonnes in 2025, Microsoft 9.04 in FY25 (2.6 times FY20), Meta 8.73, 73 percent of its footprint - with Meta's footprint as bars; Google, which reports only data-center construction (1.6 million tonnes in 2024, up 54 percent) on a separate basis, is printed rather than ringed. Capital goods includes more than data centers, and the record says the rings are an upper bound. E-waste followed at @LAT19.08LON72.88: 24 countries' share of e-waste documented as formally collected and recycled in 2022, this store's division of two columns of the Global E-waste Monitor 2024 country annex, re-run by tools/ewaste_rates.mjs - Finland 75.9 percent down to India 1.4, with Singapore, Malaysia, Saudi Arabia and Indonesia given no figure at all - against the world's 22.3 as the tick, and the 62 billion kg split into metals, plastics and other as bars; the generative-AI projection of 1.2-5.0 million tonnes over 2020-2030 is printed. Noise followed at @LAT50.11LON8.68: the residential limits a data center must meet in the four places with a number this store could read - Germany 40 dB(A) at night (TA Lärm), Chandler 44, Prince William 47 proposed, Loudoun 55 with no night limit - against the WHO's 40 dB night target as the tick; dB(A) under-weights the low hum, which is why dB(C) limits are appearing, and the rings are limits, not measurements. Land use followed at @LAT39.09LON-77.64: the area of OpenStreetMap's data-center outlines, 3,762 of them and 7,169 hectares in a 2026-12-01 snapshot, summed into 400 2-degree cells by tools/osm_datacenter_land.mjs - the second cell-field, which gained composition terms for it - with an outline inside a larger one left out; Abu Dhabi's Stargate outline is the largest cell, Northern Virginia second. Bars are Loudoun County's floor space by stage, 58.3 million square feet built and 54.8 million approved or proposed, never compared with the ground area. The cells are ODbL like the Locations cells. Backup generator emissions followed at @LAT38.85LON-77.31: the ten counties with the highest modelled health cost per household from Virginia data centers' diesel backup generators at 10 percent of permitted emissions (Han et al., The Unpaid Toll) - Fairfax City $99.5 a year at the top, Loudoun, the host, tenth, three Maryland counties between - and as bars JLARC's 7 percent of permitted emissions actually emitted in 2023; the worst case, over 9,000 tons of NOx in a long outage, is printed. Power purchase agreements followed at @LAT45.46LON9.19: Pexapark's 2025 data-center PPAs for the three European countries it names with a figure - Italy 568 MW, Finland 472, Spain 314 - and as bars BloombergNEF's 49 percent of 2025's 55.9 GW of corporate clean-power deals signed by Meta, Amazon, Google and Microsoft; a contract is not a supply, and the record says so. The construction pipeline followed at @LAT33.76LON-84.42: CBRE's H1 2026 under-construction megawatts for the four North American markets whose figure its text states - Atlanta 2,882, now building 160 percent of what it has, Northern Virginia 2,420.2, Dallas-Fort Worth more than 765, Hillsboro 170.3 - and as bars the 80.4 percent of the eight primary markets' record 7,481.1 MW already committed to tenants; the regional GW pipelines stay printed, not drawn, at @LAT33.75LON-84.39. Heat reuse followed at @LAT55.4LON10.39: the EU reporting scheme's national Energy Reuse Factors for 2024, ten countries charted by the Commission, Denmark 17.3 percent down to 0.1 in Austria, Spain and France, with only 67 of 770 reporting sites reusing any heat - about 1.8 percent of it across the EU - as bars; Germany's 10-20 percent rule for new sites and the Finnish plans are printed, not drawn. Cooling water followed at @LAT41.26LON-95.86: Google's 2024 consumption at each of the 36 sites its environmental report names, the only operator that publishes water by site - Council Bluffs 1,010.2 million gallons at the top, eight air-cooled sites near zero, Phoenix among them at 0.03 - and LBNL's US direct water for 2023 as bars, hyperscale and colocation 84 percent of about 66 billion litres. Energy use followed at @LAT53.35LON-6.26: official national shares of electricity, which exist for three countries - Ireland 21.8 percent (CSO, 2024), the US 4.4 (LBNL, 2023), Singapore 5.3 (MTI, 2019) - and the IEA's 2024 regional split as bars, read via Carbon Brief because the IEA blocks automated reading, with the US as an upper bound (nearly half) and the rest of the world as the remainder. Composition gained measured_max for that. Capacity followed at @LAT33.75LON-84.39, a place-set whose rings are sized by megawatts and which carries a regional tally beside the globe: CBRE market inventories for the eight markets whose totals its text states (Q1 2025), and Cushman & Wakefield operational GW by region (H1 2026) with Asia-Pacific an empty slot because no operational total is stated, EMEA a lower bound because the source says exceeded. Composition gained measured_min for that. The two bases are never mixed. Locations followed at @LAT39.04LON-77.49: OpenStreetMap telecom=data_center, 4,889 sites in a 2026-12-01 snapshot - about 55 percent of the 8,808 and thinnest outside Europe and North America - counted into 581 occupied 2-degree cells by tools/osm_datacenters.mjs, a new kind cell-field. It revises @LAT51.78LON0.3 rather than contradicting it: that record closed opaque shipped cells, and these are 581 readable cell lines the app draws, each one load-bearing. The cell lines are ODbL, (c) OpenStreetMap contributors, and LICENSE now says which part of the repository is which. Water stress followed at @LAT25.2LON55.27, the same kind: SDG 6.4.2 national withdrawal ratios for 2022 from FAO AQUASTAT via the World Bank, 34 countries, no world figure in the series so the readout counts countries instead. It separates hot from dry - Malaysia, Nigeria and Thailand are hot and unstressed, South Korea is cold and highly stressed, and only the UAE and Saudi Arabia are both. place-set stops may now name the class that starts at them, and the legend spaces stops evenly so a ratio running past 100 percent keeps its classes legible. Earlier, 2026-09-11, the renderings implemented included: @LAT0LON0 Temperature Zones, @LAT80LON0 Surface Temperature Anomaly, @LAT26.5LON-70 AMOC (distribution), @LAT68.75LON161.4 Permafrost (extent, not the carbon feedback), @LAT-75LON-106.75 Antarctic Ice Sheet (three longitude sectors, the largest of them drawn hatched and uncoloured because IMBIE cannot resolve its sign). The store's EPS mechanism ranked: AMOC 129, Permafrost 97, Antarctic Ice Sheet 78, all others < 45, and both high-EPS layers built so far came out as renderings about their own uncertainty. Since then the future half of the gmst series branches: five AR6 Table SPM.1 scenarios at @LAT80LON0, selected in the app, followed by every layer that reads the series and deliberately not by AMOC. The 1 km Köppen raster was considered and closed rather than deferred: six discrete epochs cannot cover a continuous slider that runs to 2126, and a 125 MB sidecar would move the model out of this file. Every drawn layer now declares a source: line and the app links it beside the legend, so the zonal schematic points at the raster it approximates instead of promising to become it. Ice Sheets and Glaciers has been split in two: @LAT72.58LON-38.46 Greenland (conf 240, EPS 10) and @LAT-75LON-106.75 Antarctic (conf 150, EPS 78). Averaging two ice sheets that share a phase and nothing else had hidden the third-loudest record in the store, and it left mountain glaciers recorded nowhere - the largest of the three mass terms, flagged on @LAT0LON-140 until it has a record. @LAT26.5LON-70 now declares an alternative state with no year on it (branch_values 0.00-0.30 of present transport, two ends and no mean because none is assessed): an abrupt collapse cannot be another traj anchor, because interpolating between anchors is the assumption a collapse breaks, so the app draws it stationary under the slider and stippled. Its date and its regional consequence are still not drawn, each for its own stated reason. Mountain glaciers are now @LAT67.9LON18.57 - the largest of the three land-ice terms and the last to get a record, blocked on the Randolph Glacier Inventory and on this app having no topography. The blocked records were re-examined lever by lever and the roadmap now prices each in the one number it lacks; the first pass had called two of them free and neither was. Antarctica came off that list without a new sourced number at all: its blocker said a balance of unresolved sign has no honest colour, which is true, and did not say it has no honest hatch. The new kind is sector-field - a field constant inside declared longitude sectors, refusing the ramp where the store declares a state it could not resolve, and stationary under the slider because AR6 holds the contribution as deep uncertainty and indexing it to temperature would manufacture the projection the record exists to refuse. The second lever is built too: @LAT0LON-140 is now a composition - a sum drawn beside the globe with nothing on the sphere, because a sum is not a place. It needed the opposite of new data. The four terms of sea level sit on four different periods in this store and one of them has no millimetres at all, so the honest version draws only the basis the store holds a comparison on, GlaMBIE 2000-2023: glaciers 18 mm measured as the reference, Greenland derived by the declared factor 1.18, Antarctica as an open-ended upper bound because more than twice is an inequality and not a value, and thermal expansion as an empty slot at full width so the gap has a size. The altimetry field is still not drawn. The open question about sea ice - whether @LAT68.75LON161.4 had been let off lightly, since it draws as a spherical cap while @LAT82LON-140 demanded a concentration grid - is settled, and not either way it was posed. The per-degree rate exists and is sourced: Niederdrenk and Notz 2018, via Stroeve and Notz 2018, give 3.3-4 million km2 of September sea ice lost per degree C, with AR6 defining practically ice-free as below 1 million km2. What stops the layer is that those are sea-ice AREA while this store reference of 4.60 million km2 is EXTENT, and extent always exceeds area: a cap taking its size from one quantity and its rate from the other is the same fault @LAT0LON-140 was rebuilt to refuse. Permafrost is not the lenient record - its rate is a fraction of its own reference area, so rate and reference are one quantity, and its simplification is geometric and declared. The blocker on @LAT82LON-140 has been rewritten to the real one and now names one number rather than a dataset. Lever four went the same way, half of it. @LAT-50LON60 is drawn - not as the zonal uptake field the roadmap proposed, but as a composition of where the energy went: AR6 WGI Ch 7 partitions the 1971-2018 inventory into ocean 91, land 5, ice 3, atmosphere 1 percent, growing 435 ZJ at 0.57 W per m2, which is a set of shares of one whole and needs no grid because it is not a place. That required one extension - a composition may now declare its whole, so the energy inventory draws shares of 100 percent while @LAT0LON-140, which is missing a term and therefore has no whole, keeps drawing shares of its reference; the legend prints what the terms actually account for so a set that fails to add up says so. A second partition, von Schuckmann et al 2023 at 89-6-4-1 over 2006-2020, is recorded on the record and deliberately not blended in. The other half did not come off: @LAT22.75LON-158 wants aragonite saturation rather than pH, and Jiang et al 2015 publish it as band ranges rather than values at latitudes, with a per-year decline on a slightly different depth range and a driver that is dissolved CO2 rather than temperature - so its blocker was rewritten too, from a gridded pH climatology it never needed to a zonal ladder on one climatology plus a CO2-indexed sensitivity. The provenance question in the roadmap was decided on 2026-09-11: this store may compute a value from a public series, and two new umwelt constraints say how - a computed value is never printed like a transcribed one, and it declares its method and what re-runs it. @LAT19.54LON-155.58 is drawn on the first such number, a seasonal-amplitude ladder over NOAA GML CCGG surface flask monthly means 2013-2024, detrended with a centred 13-term moving average: 18.4 ppm at Barrow falling to 1.3 at the South Pole, peaking over the boreal belt rather than at the pole, drawn scale: none because a climatology does not move with the slider. The first computation was wrong and nothing here would have caught it - detrending by each year mean left the secular rise inside the year as a sawtooth, invisible against an 18 ppm cycle and the whole answer against a 1 ppm one, returning a December peak at the South Pole. That is the standing cost of the decision and the reason tools/co2_amplitude.mjs exists and is named in recompute:. CO2 conf fell 250 to 205 and EPS rose 4 to 39, because what is drawn is arithmetic on the measurement rather than the measurement - conf failing to carry two kinds of claim for the third time, after granularity at @LAT26.6LON-70.1 and blockers at @LAT51.58LON0.1, now provenance at @LAT51.68LON0.2. The page now shows only the controls the chosen rendering reads: each layer declares usesYear and usesScenario, and the timeline and scenario selector hide themselves where they would change nothing, because a slider under a picture it cannot move invites a reading the layer does not support. Three arrangements across the drawn layers of the time - zones, anomaly, permafrost and @LAT82LON-140 take both because all four go through the warming series; @LAT26.5LON-70 takes the timeline and not the scenario, since it interpolates its own year anchors; and the five static layers take neither. The layer own reading moved out of the year readout into its own element so it survives the timeline being put away. The last two untested blockers were tested, and they split. @LAT67.9LON18.57 came off: its blocker asked for RGI outlines and topography, but GlaMBIE publishes its result for 19 predefined regions, and a region set is a composition rather than a map - so the glaciers are drawn as 19 bars of mass-change rate with each region share of its own year-2000 ice printed beside it, and the two disagree sharply. Alaska loses 60.8 Gt/yr and 22 percent of its volume; Central Europe loses 2.0 Gt/yr and 39 percent, the most anywhere. The 19 rates sum to 270 against the published 273, and the legend prints that sum beside the declared whole so a mistranscribed region shows up. Composition terms gained an optional second reading for this, a different quantity about the same term that is never summed into the bar. @LAT72.58LON-38.46 held - the first blocker here to survive - though its reason needed sharpening from we lack the geometry to IMBIE publishes no basin table, so the geometry would have nothing to colour; it reports 169 plus or minus 9 Gt/yr for the whole ice sheet, with annual loss ranging 86 in 2017 to 444 in 2019, which this 30-year timeline cannot show. Seven blockers examined now: four drawn, two rewritten and still blocked, one survived, and the survivor is what makes @LAT51.58LON0.1 credible rather than a description of its own checker. @LAT82LON-140 is drawn, and getting there corrected a mistake this process had made itself. Its rewritten blocker claimed the published 3.3-4.0 per degree figure is quoted for sea-ice AREA; the source sentence says sea ice and names no quantity, so that distinction was this store own, asserted while correcting the record for over-claiming. What caught it was not rereading the paper but building the layer and checking it against the observation it must reproduce - back-projected to 1979 it gave 6.9 to 7.7 million km2 where NSIDC measured 4.58. Regressed against this store own gmst anchors, September area falls 1.96 plus or minus 0.44 per degree and September extent falls 3.03 plus or minus 0.54, so the published figure matches extent rather than area. The layer therefore uses a computed area sensitivity of 1.5 to 2.4 per degree, anchored on the fit 2.66 for 2025 rather than the observed 3.08, drawn as two edges with the assessment spread between them and a floor at 1.0 where AR6 calls it practically ice-free and the readout stops giving a number. zonal-extent gained an area mode for this: a cap anchored on a measured area with a rate in the same units, beside the fraction mode permafrost still uses. tools/sea_ice_sensitivity.mjs re-runs it. Two records remain planned. Lever three came off too, and not by being built: neither record it named is blocked on time. Sea ice is the extent-versus-area problem already recorded, and a September restriction is a line in a block rather than a control. CO2 is the one ladder here with real rungs - NOAA GML runs four baseline observatories at four exact latitudes, so this is not the band-range problem of @LAT22.75LON-158 - and it is blocked on provenance instead: the per-station amplitudes are published as data rather than as an assessed value, and building the ladder would mean computing a number, which would be this store first piece of its own analysis rather than a transcription. That is a rule this store has kept without ever stating it, now stated on the record. What all five investigations had in common is written up as @LAT51.58LON0.1: every blocker examined named a dataset, and not one of the real obstacles was the absence of that dataset - they were mismatches of basis or of provenance. A blocker is a hypothesis written at the moment of least information about a record, and this store had been recording those hypotheses in the same voice as its measurements. EPS cannot see it, scoring the three wrong ones 13, 11 and 4, because a blocker carries no conf of its own - the same shape of blind spot as @LAT26.6LON-70.1. Every number in every ttdb-render and ttdb-timeline block is now read by the app and the test suite fails if one is not: decline_rate, uncertainty_low and uncertainty_high were retired from @LAT26.5LON-70 as dead, while shift_range and baseline turned out to be numbers the app should have been reading and now does - the zone readout prints the declared sensitivity range beside the shift, and the anomaly readout takes its baseline period from the store instead of a copy in the code. Prose keys (traj_columns, branch_columns, scenario_columns, scenario_note) are exempt and stay: they carry no number to go stale. Written-out counts of renderings in prose are a test too: prose is exempt from the numbers rule, so the split that turned one record into three left a stale count of ten in README.md and at @LAT-90LON0 while the store held twelve, and nothing in the suite could see it. Lever five, the last one open, is decided and declined at @LAT51.78LON0.3: a coarse grid stays out of the store. Its size claim held and never needed the raster - 2592 cells at 5 degrees pack into 3 bits each, 972 B or 1296 B base64, incompressible and independent of content, and the grids this repository already holds run-length-encode to 476 B - but size was never the cost, and the cost the lever did name was already paid twice in the runtime: 15 hand-authored coastline polygons at roughly 5 degree fidelity, and the Antarctic sector split. The app also already rebuilds a 1 degree land mask of 65160 cells at every load, 25 times the 2592 proposed, so embedding would not change whether a grid exists but whether its cells are derived or shipped. The real cost is that the load-bearing rule polices keys and a payload is one key - base64 contains letters, so numbersOnly files it as prose and exempts it outright. A 1296-character cells_5deg put into a copy of this store and read by nothing is waved through by that rule - as the whole suite was, until the guard below - while one inert number beside it fails and gets named, so a grid would be the first thing this store could hold that delete a number and the app loses that capability does not reach. tools/grid_payload.mjs measures all of it, and the guard is now in the suite rather than in prose: no block value may carry an unbroken non-URL token over 48 characters, against a longest legitimate 29. A grid derived at load from a generator small enough to read stays admissible, which is how the coastlines already work; what closes is shipped opaque cells. That is a single scalar check failing to carry a value with many claims in it, the fourth instance of that shape and the first of them in the test suite rather than in a weight. Building the guard turned up two more live stale counts that the renderings-count test could not see because they said layers where it wanted renderings - a stale count of eight in two places while the store holds ten, now corrected - so that test also reads the qualifier-first form now, across records, renderings and layers. Nothing here has been checked against source rasters; conf values are transcriptions of source assessments.The thirteenth rendering is the first whose subject is not the Earth. @LAT51.38LON-0.1 draws the other ten partitioned by what a reader must supply before a layer answers - a latitude 5, a named place 3, nothing at all 2, with a second reading per term for how many of them read the year, 4-1-0, which is the five-take-the-timeline split already stated at Home arriving from the other direction. It is lane:meta rather than lane:render because the umwelt scope is climate processes and this record makes no climate claim, and it is left out of its own count for the same reason. Three things came out of building it. The first is that the three questions a reader actually asks do not partition: two of them select a layer and the third reads a layer already selected, so is this number what I think it is is not a fourth term - all ten answer it, and a fourth bar would turn the partition into a set twice its size and break the legend arithmetic that catches a mistranscribed term. It is answered on the belief lane instead and the record points there. The second is that the mechanical rule cannot see its own exception: kind: sorts every layer, and by that rule @LAT67.9LON18.57 is neither, because a set of 19 regions is a composition to the app and a place to the reader standing in one. It is declared against its kind, the record names it, and tools/answerable.mjs prints the disagreement rather than smoothing it - a second one appearing silently is what the new suite section catches. The third is that a rendering about this file has this file as its source, which is honest and is also the one record here whose source: lines point at no assessment; that is stated on the record rather than padded with climate URLs. The counts are computed under the rule set at @LAT51.68LON0.2, and the aux column is checked against the app usesYear rather than against a second copy of the rule, so it goes stale the moment a layer controls change. No app code was added: composition already drew a set of terms beside the globe, and the only thing the layer needed was to be written down."
```

---

@LAT51.48LON0 | created:1788912000 | updated:1788912000 | lane:meta | relates:renders@LAT0LON0,renders@LAT80LON0,depends_on@LAT0.1LON0.1

**Home — Royal Observatory, Greenwich**

The store sits at the place that defines its own longitude. One page, one globe, and
as many controls as the chosen rendering actually reads: a TTDB globe of the Earth with
schematic continent outlines; the list of renderings, defaulting to Data Centers at @LAT1.35LON103.82;
and, where the layer uses them, a timeline centred on 2026 and the emissions scenario
its future half is drawn under.

**A control that changes nothing is not shown.** Each layer declares what it reads, and
the page puts the rest away - because a slider under a picture it cannot move invites a
reading the layer does not support. Thirty-three drawn layers, three arrangements: the zone
bands, the data-center siting bands borrowed from them, the anomaly, permafrost and
@LAT82LON-140 take both, because all five go through the warming series. @LAT26.5LON-70 takes the timeline and **not** the scenario, since it
interpolates its own year anchors and never touches that series. @LAT19.54LON-155.58,
@LAT-75LON-106.75, @LAT0LON-140, @LAT-50LON60, @LAT67.9LON18.57, @LAT39.91LON116.39,
@LAT25.2LON55.27, @LAT39.04LON-77.49, @LAT33.75LON-84.39, @LAT53.35LON-6.26, @LAT41.26LON-95.86,
@LAT55.4LON10.39, @LAT33.76LON-84.42, @LAT45.46LON9.19, @LAT38.85LON-77.31, @LAT39.09LON-77.64,
@LAT50.11LON8.68, @LAT19.08LON72.88, @LAT47.67LON-122.12, @LAT51.51LON-0.13, @LAT30.27LON-97.74,
@LAT48.86LON2.35, @LAT37.54LON-77.44, @LAT41.65LON-93.47, @LAT50.85LON4.35, @LAT32.45LON-99.73 and @LAT51.38LON-0.1 take neither: a climatology, a set of measured period means, a sum, a
partition, a set of regional rates, one year's national grid figures, one year's national
water ratios, three dated snapshots of a map, two reports' capacity figures, three official
energy shares, one operator's site water figures, one EU reporting period's heat reuse, one
half-year's construction, one year's contracts, one permit year's modelled health cost, four
noise rules, one year's national e-waste rates, three companies' reported capital goods, one
year-end's grid queues, one agency's 2030 projections, nine months' retail prices, one company's reported site emissions, one EU reporting period's renewable shares, one snapshot of a database of AI campuses and a count of the layers themselves are none of them functions of
the year,
and each says so in its own words where the timeline would have been. **How many layers sit
in each of those three groups is itself drawn**, at @LAT51.38LON-0.1.

The load-bearing choice is in `umwelt.globe.mapping`: **latitude and longitude are
real**. In every other store in this corpus the globe is a knowledge map and the
coordinates are a projection of something abstract. Here the projection is the
identity, so the knowledge globe and the Earth are the same object and a generic
TTCP viewer renders this file with no per-store code.

The app reads its every constant from this file - band edges, colours, sensitivities,
the temperature series, the timeline bounds. `index.html` contains the projection,
the rasteriser and the coastline geometry, and not one climate number. That is the
corpus claim (`the file IS the model, the runtime is a generic interpreter`) taken
literally enough to be falsifiable: delete a number from this file and the app loses
that capability.

Expansion: [RESEARCH.md](RESEARCH.md). Specs: [RFCs/](RFCs/).

```ttdb-timeline
min: 1926
default: 2026
max: 2126
scenario: SSP2-4.5
scenario_note: the default only. The set on offer, their AR6 best estimates and their anchors are at @LAT80LON0, and every rendering that reads the temperature series follows the choice.
note: the year is the centre of a 30-year climate normal, because Koppen classes are defined on 30-year normals
tier: 1926 2025 | observed | conf 240
tier: 2026 2100 | projected | conf 170
tier: 2101 2126 | extended | conf 90
```

---

@LAT51.38LON-0.1 | created:1789084800 | updated:1789084800 | lane:meta | relates:refines@LAT51.48LON0,supports@LAT51.58LON0.1,supports@LAT51.68LON0.2
[ew]
conf:200
rev:0
sal:130
touched:1789084800
[/ew]

**Answering Where You Are** (Implemented - the questions a reader brings)
src: RESEARCH.md §13 (Answering Where You Are)

Just west of Home, and `lane:meta` rather than `lane:render`, because the subject here is
the store and not the Earth. It is the only rendering in the set that makes no climate
claim, and it is left out of its own count for the same reason.

Someone somewhere on Earth asks an agent about the climate **where they are**, with this
file for context. Three questions arrive, and they differ in one thing only: **what the
store needs from the reader before it can answer.**

> *"I'm in Reykjavík. How much warmer is my latitude than pre-industrial, and what about 2070?"*

**1. A latitude** is all that needs, and everyone on Earth has one. Every `zonal-*` layer
answers this way, anywhere on its domain: the zone bands, the data-center siting bands
borrowed from them, the anomaly, the CO₂ swing, the sea-ice cap, the permafrost cap. Five
of the six also take a year, so *and in 2070?* is a different answer; the CO₂ ladder is a climatology and reads the same in every year, which
is why it says so where the timeline would have been.

> *"I hike the glaciers above Innsbruck. Are they going faster than the ones in Alaska?"*

**2. A named place**, and only where the science publishes one: 19 RGI basins for the
glaciers, three longitude sectors for Antarctica, one mooring line at 26.5 °N for the
overturning, 35 national grids for carbon intensity, 34 national water ratios, 581 cells of
mapped data centers, eight capacity markets, three national energy shares, 36 sites' cooling water, ten national heat-reuse factors, four construction markets, three countries' power contracts, ten counties' generator health costs, 400 cells of outlined data-center land, four places' noise limits, 24 national e-waste rates, three companies' capital goods, 25 countries' sites by basin water stress, nine grid regions' interconnection queues, seven regions' projected 2030 demand, eight PJM jurisdictions' residential price changes, 20 sites' reported emissions, 14 countries' renewable factors, 38 regions' AI data-center power. Innsbruck resolves to Central Europe - 2.0 Gt/yr against Alaska's 60.8, and
**39 % of its own year-2000 ice gone against Alaska's 22 %, the largest relative loss
anywhere**. A town an hour away on the plain resolves to nothing, and *the store has nothing
for that place* is a different statement from *nothing is happening there*.

> *"I'm on the Oregon coast. Of the sea-level rise I'll see, how much is melting ice versus water just getting bigger?"*

**3. Nothing at all** - which is the catch in the most local-sounding question of the three.
The reader is standing somewhere specific and the answer is not: @LAT0LON-140 and
@LAT-50LON60 are sums, identical seen from anywhere, and they are the only layers a reader's
location is not an input to. Oregon gets the honest version or none - glaciers **18 mm**
measured over 2000-2023, Greenland derived from it by **1.18**, Antarctica an open-ended
**more than 2×** - and *water just getting bigger* is **an empty slot at full width**,
because the store holds no millimetres for thermal expansion on that basis. The gap has a
size and no number, which is the answer.

> *"A headline says the Arctic is warming four times faster. I'm in Tromsø - am I at +6 °C?"*

⚠ **A fourth question is asked constantly and is not a term here.** *Is this number what I
think it is?* - the Arctic ratio above, or *ice-free by 2050*, or a Gulf Stream headline.
It is not a term because it is not a *layer*: it is asked of a layer already chosen, and all
thirty-two answer it, from `conf:`, from `src:`, from the `source:` links and from the belief lane.
Tromsø is not at +6: **3.9 is a ratio of linear trends over 1979-2021 and this store needs a
ratio of cumulative anomalies, which is 2.5**, and @LAT80LON0 carries both numbers and the
reason they differ. Putting it in the composition would make
a partition of thirty-two into a set of sixty-four and break the one check the legend exists to perform. **Two of the three
questions above select a rendering; this one reads the rendering you already have**, and
that is the distinction the record is really for. @LAT51.68LON0.2 and @LAT51.58LON0.1 are
where it gets answered.

⚠ **One layer is filed against its own kind.** The mechanical rule is the `kind:` key -
`zonal-*` is a latitude, `sector-field` and `distribution-transport` are a place, a
`composition` draws nothing on the sphere and is neither. By that rule @LAT67.9LON18.57 is
*neither*, and it is declared under **a named place**, because its 19 terms are regions a
reader can stand in while sea level's and energy's terms are components nobody stands in.
That is the one thing this rendering has to say that its own rule cannot see, and
`tools/answerable.mjs` prints it as a disagreement rather than hiding it.

**The counts are this store's own arithmetic**, not a transcription - there is no assessment
anywhere of how many layers of this file answer from a latitude. So it carries
`provenance: computed` and names what re-runs it, under the rule set at @LAT51.68LON0.2.
Its `source:` lines point at this file, which is the only honest source for a rendering
whose subject is this file, and it is the one record here where they point at no assessment.

- This store, raw — https://raw.githubusercontent.com/antfriend/global_models/main/global_memory_system_ttdb.md
- TTCP-RFC-0001, what a rendering is — https://github.com/antfriend/global_models/blob/main/RFCs/TTCP-RFC-0001-Record-Rendering.md
- The reference viewer — https://antfriend.github.io
- The repository — https://github.com/antfriend/global_models

```ttdb-render
id: answerable
label: Answering Where You Are
order: 34
status: implemented
kind: composition
basis: the drawn layers of this store
unit: drawn layers
whole: 32
reference: latitude
provenance: computed
method: a count of this store's own layers, bucketed by what a reader must supply before the layer returns anything - the kind: key decides it, and the one layer filed against its kind is named on the record and printed as a disagreement by the tool.
recompute: node tools/answerable.mjs
readout: things the store can need from you
offglobe_note: a question is not a place - this one counts the layers rather than drawing the Earth, and is left out of its own count
aux_unit: with a timeline
aux_label: layers in this term that change with the year
term_columns: id, label, relation, value in unit, locus - the member layers, aux - how many of them read the year
term_note: measured is the app's word for a term carrying its own value; provenance: computed above says where that value came from. The locus column is the membership itself, so the partition can be checked by reading it.
term: latitude | A latitude | measured | 6 | @LAT1.35LON103.82 @LAT0LON0 @LAT80LON0 @LAT19.54LON-155.58 @LAT82LON-140 @LAT68.75LON161.4 | 5
term: place | A named place | measured | 24 | @LAT-75LON-106.75 @LAT67.9LON18.57 @LAT26.5LON-70 @LAT39.91LON116.39 @LAT25.2LON55.27 @LAT39.04LON-77.49 @LAT33.75LON-84.39 @LAT53.35LON-6.26 @LAT41.26LON-95.86 @LAT55.4LON10.39 @LAT33.76LON-84.42 @LAT45.46LON9.19 @LAT38.85LON-77.31 @LAT39.09LON-77.64 @LAT50.11LON8.68 @LAT19.08LON72.88 @LAT47.67LON-122.12 @LAT51.51LON-0.13 @LAT30.27LON-97.74 @LAT48.86LON2.35 @LAT37.54LON-77.44 @LAT41.65LON-93.47 @LAT50.85LON4.35 @LAT32.45LON-99.73 | 1
term: neither | Nothing at all | measured | 2 | @LAT0LON-140 @LAT-50LON60 | 0
source: this store, whose layers are what is counted | https://raw.githubusercontent.com/antfriend/global_models/main/global_memory_system_ttdb.md
source: TTCP-RFC-0001, which defines what a rendering is | https://github.com/antfriend/global_models/blob/main/RFCs/TTCP-RFC-0001-Record-Rendering.md
bar: reference | #5b5f8a
bar: derived | #7f83aa
bar: bound | #a7aac6
bar: empty | #6f6f6f
```

---

@LAT1.35LON103.82 | created:1795996800 | updated:1795996800 | lane:render | relates:derived_from@LAT0LON0,depends_on@LAT80LON0,refines@LAT0LON-140,depends_on@LAT39.91LON116.39,depends_on@LAT25.2LON55.27,depends_on@LAT39.04LON-77.49,depends_on@LAT33.75LON-84.39,depends_on@LAT53.35LON-6.26,depends_on@LAT41.26LON-95.86,depends_on@LAT55.4LON10.39,depends_on@LAT33.76LON-84.42,depends_on@LAT45.46LON9.19,depends_on@LAT38.85LON-77.31,depends_on@LAT39.09LON-77.64,depends_on@LAT50.11LON8.68,depends_on@LAT19.08LON72.88,depends_on@LAT47.67LON-122.12,depends_on@LAT51.51LON-0.13,depends_on@LAT30.27LON-97.74,depends_on@LAT48.86LON2.35,depends_on@LAT37.54LON-77.44,depends_on@LAT41.65LON-93.47,depends_on@LAT50.85LON4.35,depends_on@LAT32.45LON-99.73
[ew]
conf:150
rev:0
sal:250
touched:1795996800
[/ew]

**Data Centers** (Implemented - the default rendering: where they sit in a moving climate)
src: RESEARCH.md §0 (Data Centers)

Singapore, 1.35°N 103.82°E - the one place where the analysis this record rests on puts
**every** data center in a climate too hot for it, all **72** of them, and a government that
has already mandated cuts in their power and water. It is where you would go to check the
claim, so the record stands there.

**8,808 operational data centers worldwide as of October 2025**, located from Data Center
Map and set against annual mean surface temperature from the Copernicus Climate Data Store
by **Rest of World with Climate Central** (Gandhi and Chandran, 15 December 2025). The
yardstick is ASHRAE's recommended range, **18-27 °C**. **Nearly 7,000 sit outside it.**

⚠ **That headline is not a count of data centers in hot, dry places, and this record was
nearly built as though it were.** Of the nearly 7,000, **only 600 - under 10 % of the whole
- are too hot**, with an annual mean above 27 °C. *"The vast majority"* are on the other
side: **colder than 18 °C**. The article prints no number for that side, so the legend
derives one - nearly 7,000 less 600 is **at most ~6,400**, which leaves **at least ~1,800**
inside the range - and prints both with their inequality rather than as values.

⚠ **And the cold side is not the wrong side.** 18-27 °C is ASHRAE's envelope for the air
*entering the servers*; an annual mean is the air *outside*. Outside air below that
envelope is what a data center cools *with* - economisers, free cooling - so for the energy
cooling costs, colder than the range is the asset and not the fault. The IEA puts cooling
at about **7 %** of a data center's electricity in efficient hyperscale sites and **over
30 %** in less efficient enterprise ones. That spread is the climate-goal stake in where a
data center goes, and it runs from cool to hot - not from *in range* to *out of it*.

Of the 21 countries where every data center is too hot the article names four -
Singapore, Thailand, Nigeria and the UAE - and adds nearly all of Malaysia and Saudi Arabia
and nearly half of Indonesia's 170. They are two kinds of hot, and the bands draw them apart:

- **Hot and humid** (Köppen A): mechanical cooling every hour of the year. Singapore,
  Thailand, Nigeria, Malaysia, Indonesia.
- **Hot and dry** (Köppen B): the outside air could cool by evaporation, and the water that
  takes is exactly what the place lacks. The UAE and Saudi Arabia.

**Dry is a second dataset, and it is never summed with the first.** Rosa et al.
(*Environmental Science & Technology*, 2026) map **9,347** operational data centers against
local water supply and the demand of cities, farms, industry and power: **about 25 %** sit
where demand exceeds supply at least one month a year, **around 6 %** for most of the year,
and **33 %** of today's sites would at +3 °C over 1900. **39 %** of their total is in the
United States, where most of that added exposure falls. Cities are the largest water user
near **41 %** of sites, agriculture near **28 %**. The authors call this *exposure*, not
consumption - they had no cooling type or water use per site - and say whether scarcity
becomes harm to other users is uncertain. Two counts (8,808 and 9,347), two datasets, two
definitions: the legend prints the water figures under the temperature tally and never
inside it.

**Ideal conditions for a new data center**, as far as these sources reach:

- **Cool outside air** most of the year - the class drawn as the siting band, Köppen D,
  with temperate C behind it. Norway and South Korea already have every data center on the
  cold side and Japan nearly all.
- **Water that is not already spoken for** - not arid, and not among the quarter of sites
  the Rosa map puts under stress at least a month a year. National ratios are drawn on their
  own at @LAT25.2LON55.27, and they do not follow heat: South Korea is cold and highly
  stressed, Malaysia hot and barely stressed at all.
- **A low-carbon grid** - drawn on its own at @LAT39.91LON116.39, by country. A cool, wet
  site on a coal-fired grid is no gain for the climate, and the national grids differ far
  more than cooling shares do: Norway 28.11 gCO₂e/kWh, Poland 588.6 - both in the siting
  band.
- **Still near the people it serves.** The article records economic, political and network
  reasons outweighing climate in where data centers are built, and none of the three terms
  above makes latency go away.

⚠ **What is drawn is a siting reading of the zone schematic, not a siting map.** The bands
are @LAT0LON0's, *borrowed* with their edges and their sensitivity rather than copied, so
they migrate under the slider exactly as the zones do - and under warming the two hot
classes widen poleward and the siting band retreats in front of them. The class colours
and labels are this record's judgement of what each Köppen class means for cooling, and
**conf does not cover that judgement**: conf 150 is the sources' - a newsroom analysis with
Climate Central rather than an assessment, and one peer-reviewed paper for the water. Nor do
the classes map onto 18 and 27 °C: A sits mostly at 25-28, B straddles 27, C runs from
under 10 to about 20. The band says what *kind* of cooling problem a place has; it does not
say which side of 27 °C a given city is on.

⚠ **The 8,808 points are not here.** Data Center Map is a commercial marketplace whose
coordinates are not this store's to republish, and 8,808 of them would be the first bulk
payload in a store that closed that door at @LAT51.78LON0.3. What is drawn instead are the
places the sources themselves give a reading for: thirteen rings, each at a national hub,
sized by the count the source gives where it gives one. **A ring is a label position for a
national figure, not a facility.** The facilities themselves, as far as OpenStreetMap has
mapped them, are counted into cells at @LAT39.04LON-77.49. One reading conflicts at source and both halves are kept:
the article's text puts **about 30 %** of India's 213 in overly hot regions, its caption
**about one-third**.

- Rest of World, *We mapped the world's hottest data centers*, 15 Dec 2025 — https://restofworld.org/2025/data-center-heat-map/
- Rosa et al. 2026, *Environ. Sci. Technol.* 60(39), 27780, doi:10.1021/acs.est.6c08088 — https://pubs.acs.org/doi/10.1021/acs.est.6c08088
- ACS press release, 19 Oct 2026 — https://www.newswise.com/articles/many-data-centers-are-located-where-water-resources-are-limited/?ad2f=1&aid=856825
- IEA, *Energy and AI* - energy demand from AI (cooling 7 % to over 30 %) — https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai
- Data Center Map, the location source — https://www.datacentermap.com/
- Copernicus Climate Data Store, the temperature source — https://cds.climate.copernicus.eu/

```ttdb-render
id: data-centers
label: Data Centers
order: 0
status: implemented
kind: zonal-class
bands_from: @LAT0LON0
opacity: 0.42
readout: poleward shift of the siting bands
class: A | hot and humid - mechanical cooling all year | #c8463a
class: B | hot and dry - evaporative cooling spends scarce water | #e3a23b
class: C | temperate - outside air cools much of the year | #8fc3a4
class: D | cool to cold - outside air cools most of the year: the siting band | #1f7f6c
class: E | cold - free cooling, far from most users | #a9bccb
mark_tone: hot | every or nearly every data center too hot | #8e1b12
mark_tone: mixed | part too hot, part not | #6b4c9a
mark_tone: cold | every or nearly every data center colder than 18 °C | #1f5f99
mark_tone: water | water stress, not temperature | #a86400
mark_hint: tap a ring for that country's reading
mark_columns: lat lon of a national hub, label, the source's count where it gives one, reading, tone
mark: 1.35 103.82 | Singapore | 72 | all 72 too hot, relative humidity above 80 % - power and water cuts mandated | hot
mark: 13.75 100.5 | Thailand | | every data center too hot | hot
mark: 6.45 3.4 | Nigeria | | every data center too hot | hot
mark: 25.2 55.27 | United Arab Emirates | | every data center too hot, and hot and dry | hot
mark: 24.71 46.68 | Saudi Arabia | | nearly all too hot, and hot and dry | hot
mark: 3.14 101.69 | Malaysia | | nearly all too hot | hot
mark: -6.2 106.85 | Indonesia | 170 | nearly half of 170 in hot places | mixed
mark: 19.08 72.88 | India | 213 | about 30 % of 213 in overly hot regions - about one-third in the caption | mixed
mark: 39.9 116.4 | China | 361 | nearly two-thirds of 361 colder than 18 °C | mixed
mark: 59.91 10.75 | Norway | | every data center colder than 18 °C | cold
mark: 37.57 126.98 | South Korea | | every data center colder than 18 °C | cold
mark: 35.68 139.69 | Japan | | nearly all colder than 18 °C | cold
mark: 39.04 -77.49 | United States, at Ashburn | | 39 % of the 9,347 Rosa et al. map, and most of the sites added to water stress at +3 °C - the temperature analysis gives no US figure | water
basis: 8,808 operational data centers, Oct 2025, annual mean surface temperature against ASHRAE 18-27 °C (Rest of World with Climate Central)
unit: data centers
whole: 8808
precision: 0
term_columns: id, label, relation, value in unit
term_note: bound_remainder is the source's nearly 7,000 outside the range less the measured terms, so at most that; rest is the whole less the others, so at least that while any of them is a bound.
term: hot | too hot - annual mean above 27 °C | measured | 600
term: cold | colder than 18 °C - the free-cooling side | bound_remainder | 7000
term: range | within 18-27 °C | rest |
legend_note: Dry is a second dataset, not summed with the count above - Rosa et al. 2026 map 9,347 data centers: about 25 % where water demand exceeds supply at least a month a year, about 6 % most of the year, 33 % at +3 °C. National water ratios are their own layer, Water Stress; grid carbon, the third siting term, is Grid Carbon Intensity.
source: Rest of World with Climate Central, the 8,808 count | https://restofworld.org/2025/data-center-heat-map/
source: Rosa et al. 2026, water stress at 9,347 sites | https://pubs.acs.org/doi/10.1021/acs.est.6c08088
source: IEA Energy and AI, cooling's share of electricity | https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai
bar: hot | #c8463a
bar: cold | #1f7f6c
bar: range | #9a9a9a
```

---

@LAT39.91LON116.39 | created:1795996800 | updated:1795996800 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT1.35LON103.82
[ew]
conf:210
rev:0
sal:200
touched:1795996800
[/ew]

**Grid Carbon Intensity** (Implemented - the third siting term, by country)
src: RESEARCH.md §0b (Grid Carbon Intensity)

Beijing, because China's grid is the largest single term in the world average: it
generates the most electricity of any country, so its fall from **555.4 to 525.34** between
2024 and 2025 weighs more in the world figure than any other country's move of that size. This is the term
@LAT1.35LON103.82 named as missing: a cool, wet site on a coal-fired grid gains the climate
nothing, and this layer is how a reader can see which grids those are.

**World: 458.29 gCO₂e/kWh in 2025**, down from 471.08 in 2024. National figures run from
**28.11 in Norway** to **699.29 in South Africa** - a factor of about 25 between the cleanest
and dirtiest grids drawn here, against a factor of about 4 between the 7 % and the over-30 %
cooling shares the IEA gives at @LAT1.35LON103.82. **Where a data center draws its power
matters more to its emissions than how well it is cooled**, and the siting band and the
clean grids only partly coincide: the Nordic grids sit in the siting band, Poland sits in it too and
is among the dirtiest here.

**The quantity, precisely.** Ember's annual electricity data, with major processing by Our
World in Data (*Lifecycle carbon intensity of electricity*, last updated 30 June 2026): grams
of CO₂-equivalent per kWh **generated**, estimated **on a lifecycle basis** - upstream, supply
chain and manufacturing stages included, all greenhouse gases. So these are larger than a
combustion-only figure for the same grid, and they are **generation** intensity: a country
that imports or exports a lot of power (Denmark, the Netherlands, Ireland) consumes
electricity with a different intensity from the one it generates.

⚠ **A national average is not the grid a data center is on.** The United States figure of
384.4 covers grids that range from hydro-heavy to coal-heavy; a site in Ashburn draws on PJM,
not on the national mix. Hourly and regional intensity - and a data center's own power
contracts - are where the real number lives, and none of them are in this store. What is
drawn is the national annual figure at a national hub, which is the resolution the source
publishes and no finer.

⚠ **It does not move under the slider.** This is one year's measured mix (2025, or 2024
where Ember has no 2025 row - Indonesia, the UAE, Saudi Arabia, Iceland, each marked), not a
function of warming or of the emissions scenario, which are about the climate and not about
the grid. A scenario does imply a grid, but the store holds no per-country projection, and
drawing one from the warming series would invent it.

⚠ **35 countries, not all of them.** Chosen as the countries @LAT1.35LON103.82 gives a
data-center reading for, plus the large data-center markets and the extremes. Countries
with no ring have a value at source; the store simply does not carry it.

- Our World in Data, lifecycle carbon intensity of electricity — https://ourworldindata.org/grapher/carbon-intensity-electricity
- The same series as CSV — https://ourworldindata.org/grapher/carbon-intensity-electricity.csv
- Ember, electricity data — https://ember-energy.org/data/
- IEA, Energy and AI (cooling share, for the comparison above) — https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai

```ttdb-render
id: grid-carbon
label: Grid Carbon Intensity
order: 20
status: implemented
kind: place-set
opacity: 1
unit: gCO2e/kWh
readout: world average
reference_value: World | 458.29 | 2025, Ember via OWID
undated_note: one year's measured mix - the slider does not apply to it
mark_hint: tap a ring for that country's grid
legend_note: Lifecycle gCO2e per kWh generated, national annual averages at a national hub. A data center's own grid region, hour and power contracts can differ widely.
mark_columns: lat lon of a national hub, label, gCO2e/kWh, year and note
mark: 59.91 10.75 | Norway | 28.11 | 2025
mark: 64.15 -21.94 | Iceland | 27.82 | 2024 - no 2025 row
mark: 59.33 18.07 | Sweden | 35.26 | 2025
mark: 48.86 2.35 | France | 41.44 | 2025
mark: 60.17 24.94 | Finland | 57.47 | 2025
mark: -1.29 36.82 | Kenya | 95.44 | 2025
mark: -23.55 -46.63 | Brazil | 109.95 | 2025
mark: 55.68 12.57 | Denmark | 114.41 | 2025 - a large importer and exporter
mark: 40.42 -3.7 | Spain | 153.6 | 2025
mark: 45.5 -73.57 | Canada | 190.72 | 2025
mark: 51.51 -0.13 | United Kingdom | 217.41 | 2025
mark: 52.37 4.9 | Netherlands | 253.56 | 2025 - a large importer and exporter
mark: 53.35 -6.26 | Ireland | 256.54 | 2025 - a large importer and exporter
mark: -33.45 -70.67 | Chile | 289.49 | 2025
mark: 50.11 8.68 | Germany | 329.65 | 2025
mark: 39.04 -77.49 | United States | 384.4 | 2025 - national; Ashburn draws on PJM, not this
mark: 37.57 126.98 | South Korea | 417.06 | 2025
mark: 55.76 37.62 | Russia | 449.73 | 2025
mark: 6.45 3.4 | Nigeria | 455.71 | 2025
mark: 21.03 105.85 | Vietnam | 460.73 | 2025
mark: 25.2 55.27 | United Arab Emirates | 467.51 | 2024 - no 2025 row
mark: 19.43 -99.13 | Mexico | 474.02 | 2025
mark: 35.68 139.69 | Japan | 477.26 | 2025
mark: 1.35 103.82 | Singapore | 497.09 | 2025
mark: -33.87 151.21 | Australia | 525.18 | 2025
mark: 39.9 116.4 | China | 525.34 | 2025
mark: 13.75 100.5 | Thailand | 545.74 | 2025
mark: 30.04 31.24 | Egypt | 563.23 | 2025
mark: 52.23 21.01 | Poland | 588.6 | 2025
mark: 3.14 101.69 | Malaysia | 601.97 | 2025
mark: 25.03 121.57 | Taiwan | 633.21 | 2025
mark: 19.08 72.88 | India | 670.13 | 2025
mark: -6.2 106.85 | Indonesia | 680.25 | 2024 - no 2025 row
mark: 24.71 46.68 | Saudi Arabia | 691.95 | 2024 - no 2025 row
mark: -26.2 28.05 | South Africa | 699.29 | 2025
source: Ember via Our World in Data, lifecycle carbon intensity of electricity | https://ourworldindata.org/grapher/carbon-intensity-electricity
source: Ember, electricity data | https://ember-energy.org/data/
stop: 0 | #1f7f6c
stop: 150 | #8fc3a4
stop: 350 | #f0d27a
stop: 550 | #d9822b
stop: 750 | #8e1b12
```

---

@LAT25.2LON55.27 | created:1795996800 | updated:1795996800 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT1.35LON103.82
[ew]
conf:180
rev:0
sal:200
touched:1795996800
[/ew]

**Water Stress** (Implemented - the second siting term, by country)
src: RESEARCH.md §0c (Water Stress)

Dubai, because the United Arab Emirates is where the two wrong kinds of hot meet: every data
center there is too hot (@LAT1.35LON103.82), and the country withdraws **15 times** its
renewable freshwater - **1509.93 %**, the highest of the 34 countries drawn here.

**The quantity.** SDG indicator 6.4.2, *level of water stress*: total freshwater withdrawn by
agriculture, industry, power and services, as a share of total renewable freshwater
resources after environmental flow requirements. Compiled by FAO AQUASTAT, served by the
World Bank as `ER.H2O.FWST.ZS`, **2022** for every country here. The SDG classes run **no
stress below 25 %, low 25-50, medium 50-75, high 75-100, critical above 100** - where
withdrawals exceed what the country renews and the difference comes from somewhere else.

⚠ **Hot and dry are not the same countries.** The request behind @LAT1.35LON103.82 was about
*hot, dry* places, and this layer shows how far apart the two are:

- **Hot and water-rich**: Malaysia **3.44 %**, Nigeria **9.67 %**, Thailand **23.01 %** -
  every or nearly every data center too hot, and no water stress at all at national scale.
- **Hot and critically stressed**: the UAE **1509.93 %** and Saudi Arabia **974.17 %** - the
  only two countries here that are both. This is the wrong kind of hot.
- **Cool and stressed**: South Korea **85.22 %**, *high* - where every data center is on the
  cold, free-cooling side. Spain 43.25 % and Germany 35.35 % sit in *low*.
- **Stressed beyond either list**: Egypt **141.17 %**, South Africa **67.60 %**, India **66.49 %**.

⚠ **A national ratio hides the basin a data center draws on.** The United States reads
**28.16 %** - *low* - yet Rosa et al. 2026 find water scarcity at about a quarter of the
world's data centers and most of the added exposure in the US: the national figure averages
the Southwest with the Great Lakes. China, India and Australia are the same. Rosa's map is
local and monthly; this is national and annual. They answer different questions, and this
layer is the coarser one - it says which *countries* are short of water, not which *sites*.

⚠ **Two values look carried forward.** In the World Bank series the US value is identical
every year from 2015 to 2022, and China's is identical 2020-2022. They are drawn as 2022
because that is what the source labels them, and the rings say what the series shows.

⚠ **No world figure, and one country missing.** The series has no World aggregate, so the
legend ticks nothing and the readout counts the countries instead of quoting an average.
Taiwan, which the grid layer carries, is not in the World Bank series and has no ring here.

⚠ **It does not move under the slider.** One measured year. Rosa et al. project data-center
exposure rising from 25 % to 33 % at +3 °C, but that is a site count, not these national
ratios, and the store holds no per-country projection of them.

- World Bank, ER.H2O.FWST.ZS, level of water stress — https://data.worldbank.org/indicator/ER.H2O.FWST.ZS
- FAO AQUASTAT, the source — https://data.apps.fao.org/aquastat/
- UN-Water, SDG indicator 6.4.2 — https://www.sdg6data.org/en/indicator/6.4.2
- Rosa et al. 2026, the site-level comparison — https://pubs.acs.org/doi/10.1021/acs.est.6c08088

```ttdb-render
id: water-stress
label: Water Stress
order: 21
status: implemented
kind: place-set
opacity: 1
unit: % of renewable freshwater withdrawn
readout: countries carried
undated_note: one measured year, 2022 - the slider does not apply to it
mark_hint: tap a ring for that country's ratio
legend_note: SDG 6.4.2 national ratios, 2022, rounded to two decimals. A data center's own basin and month can differ widely - see Rosa et al. at Data Centers.
mark_columns: lat lon of a national hub, label, percent of renewable freshwater withdrawn, year and note
mark: 64.15 -21.94 | Iceland | 0.39 | 2022
mark: -23.55 -46.63 | Brazil | 1.5 | 2022
mark: 59.91 10.75 | Norway | 2.04 | 2022
mark: 3.14 101.69 | Malaysia | 3.44 | 2022 - hot, and no water stress
mark: 59.33 18.07 | Sweden | 3.58 | 2022
mark: 45.5 -73.57 | Canada | 3.72 | 2022
mark: 55.76 37.62 | Russia | 4.12 | 2022
mark: -33.87 151.21 | Australia | 4.67 | 2022 - national; the basins differ widely
mark: 60.17 24.94 | Finland | 7.11 | 2022
mark: 53.35 -6.26 | Ireland | 8.05 | 2022
mark: -33.45 -70.67 | Chile | 8.98 | 2022
mark: 6.45 3.4 | Nigeria | 9.67 | 2022 - hot, and no water stress
mark: 51.51 -0.13 | United Kingdom | 14.35 | 2022
mark: 52.37 4.9 | Netherlands | 16.66 | 2022
mark: 21.03 105.85 | Vietnam | 18.13 | 2022
mark: 48.86 2.35 | France | 21.38 | 2022
mark: 13.75 100.5 | Thailand | 23.01 | 2022 - hot, and no water stress
mark: 55.68 12.57 | Denmark | 25.27 | 2022
mark: 39.04 -77.49 | United States | 28.16 | 2022 - unchanged in the series since 2015; national, hides the Southwest
mark: -6.2 106.85 | Indonesia | 29.7 | 2022
mark: 52.23 21.01 | Poland | 32.49 | 2022
mark: -1.29 36.82 | Kenya | 33.24 | 2022
mark: 1.35 103.82 | Singapore | 33.26 | 2022
mark: 50.11 8.68 | Germany | 35.35 | 2022
mark: 35.68 139.69 | Japan | 36.64 | 2022
mark: 39.9 116.4 | China | 41.52 | 2022 - unchanged in the series since 2020
mark: 40.42 -3.7 | Spain | 43.25 | 2022
mark: 19.43 -99.13 | Mexico | 44.95 | 2022
mark: 19.08 72.88 | India | 66.49 | 2022
mark: -26.2 28.05 | South Africa | 67.6 | 2022
mark: 37.57 126.98 | South Korea | 85.22 | 2022 - every data center on the cold side, and high water stress
mark: 30.04 31.24 | Egypt | 141.17 | 2022 - critical
mark: 24.71 46.68 | Saudi Arabia | 974.17 | 2022 - critical, and nearly every data center too hot
mark: 25.2 55.27 | United Arab Emirates | 1509.93 | 2022 - critical, and every data center too hot
source: World Bank, level of water stress, SDG 6.4.2 | https://data.worldbank.org/indicator/ER.H2O.FWST.ZS
source: FAO AQUASTAT | https://data.apps.fao.org/aquastat/
stop: 0 | #2f6f9f | no stress
stop: 25 | #9cc3d5 | low
stop: 50 | #f0d27a | medium
stop: 75 | #e3a23b | high
stop: 100 | #c8463a | critical
stop: 1000 | #4a0d08
```

---

@LAT39.04LON-77.49 | created:1795996800 | updated:1795996800 | lane:render | relates:supports@LAT1.35LON103.82,revises@LAT51.78LON0.3
[ew]
conf:120
rev:0
sal:200
touched:1795996800
[/ew]

**Data Center Locations** (Implemented - where the mapped sites are, in 2° cells)
src: RESEARCH.md §0d (Data Center Locations)

Ashburn, Virginia - the densest cell on Earth in this count, **379 mapped sites** in the 2°
cell from 38 to 40 °N and 78 to 76 °W, more than twice the next. It is where you would go to
check that the count finds what everyone already knows is there.

**What is counted.** Every OpenStreetMap feature tagged `telecom=data_center` - node, way or
relation, a way or relation at the centre Overpass computes for it - in the snapshot of
**1 December 2026**: **4,889 sites**, binned by the south-west corner of their 2° cell into
**581 occupied cells of 16,200**. `tools/osm_datacenters.mjs` re-runs it, live from the
Overpass API or from a saved response. This is the store's own arithmetic on a public
database, so it is `provenance: computed` and carries its method, under the rule at
@LAT51.68LON0.2.

The densest cells read like the industry's own list of markets: **Northern Virginia 379**,
London and Slough 173, Paris 155, Frankfurt 114, Dublin 86, **Singapore and Johor 85**, the
cell around **Ulanqab, Inner Mongolia 85**, Amsterdam 84, Dallas-Fort Worth 76. The ten
densest cells hold **26.9 %** of all sites; **242 cells hold exactly one**, and the median
occupied cell holds two.

⚠ **This is what OpenStreetMap has mapped, not what exists.** 4,889 is **55.5 %** of the
8,808 operational data centers in the Rest of World count at @LAT1.35LON103.82, and the gap
is not spread evenly: OSM is densest where its mappers are, which is Europe and North
America, and thinnest across Asia, Africa and the Middle East - exactly where @LAT1.35LON103.82
puts the hot sites. An empty cell means *nothing mapped here*, never *nothing here*. A campus
mapped as several buildings counts several times; a site mapped with other tags counts not at
all; a tag says nothing about size, so a cell of 85 small colocation rooms and a cell of 85
hyperscale halls draw the same. conf 120 is for that completeness, not for the arithmetic.

⚠ **It does not move under the slider.** A snapshot of a map, dated, and stale from the day
after; the readout carries the snapshot date.

⚠ **Why a grid is admissible here when @LAT51.78LON0.3 refused one.** That record kept a
coarse climate grid out for a stated reason: the store's load-bearing rule polices keys, and
a grid packed into one opaque key is invisible to it. These are **581 separate `cell:`
lines**, each a readable latitude, longitude and count that the app draws - delete one and
that cell disappears from the globe, which is the property the rule exists to protect - and
each passes the payload guard with room to spare. What @LAT51.78LON0.3 closed was shipped
*opaque* cells; it said a grid derived from a generator small enough to read stays
admissible, and this one is derived by a tool short enough to read in a minute. It is the
largest block in the store, and that is a real cost the record states rather than hides.

⚠ **Licence: these cells are ODbL, not MIT.** They are a database derived from
OpenStreetMap, so they are **© OpenStreetMap contributors, available under the Open Database
License 1.0** - attribution and share-alike apply to them, and anyone reusing the cell lines
must keep both. The rest of this repository stays MIT; the LICENSE file says which part is
which.

- OpenStreetMap copyright and licence — https://www.openstreetmap.org/copyright
- The tag counted, telecom=data_center — https://wiki.openstreetmap.org/wiki/Tag:telecom%3Ddata_center
- Overpass API, the query endpoint — https://overpass-api.de/
- Open Database License 1.0 — https://opendatacommons.org/licenses/odbl/1-0/
- Rest of World, the 8,808 it is compared against — https://restofworld.org/2025/data-center-heat-map/

```ttdb-render
id: datacenter-locations
label: Data Center Locations
order: 1
status: implemented
kind: cell-field
opacity: 0.85
unit: mapped sites
readout: mapped sites
undated_note: a dated snapshot of OpenStreetMap - the slider does not apply to it
legend_note: OpenStreetMap telecom=data_center, about 55 % of the 8,808 known operational sites and thinnest outside Europe and North America - an empty cell means nothing mapped, not nothing there. Tap a cell for its count. Cells (c) OpenStreetMap contributors, ODbL.
provenance: computed
method: this store's own count of OpenStreetMap features tagged telecom=data_center (nodes, ways and relations, ways and relations at the centre Overpass computes), binned by the south-west corner of their 2-degree cell, from the Overpass snapshot named below.
recompute: node tools/osm_datacenters.mjs
licence: ODbL 1.0, (c) OpenStreetMap contributors - the cell lines only
snapshot: 2026-12-01
sites: 4889
cell_size: 2
source: OpenStreetMap, telecom=data_center | https://wiki.openstreetmap.org/wiki/Tag:telecom%3Ddata_center
source: OpenStreetMap copyright and ODbL licence | https://www.openstreetmap.org/copyright
stop: 1 | #c9d8ea | one
stop: 3 | #8fb0d8 | a few
stop: 10 | #5a78c0 | ten or more
stop: 30 | #7a43a6 | thirty or more
stop: 100 | #b2182b | a hundred or more
stop: 400 | #5a0a10
cell: 38 -78 | 379
cell: 50 -2 | 173
cell: 48 2 | 155
cell: 50 8 | 114
cell: 52 -8 | 86
cell: 0 102 | 85
cell: 40 112 | 85
cell: 52 4 | 84
cell: 32 -98 | 76
cell: 36 -122 | 76
cell: 40 -84 | 74
cell: 44 -120 | 71
cell: 40 -76 | 68
cell: 28 -100 | 62
cell: -34 150 | 56
cell: 34 138 | 47
cell: 32 -112 | 45
cell: 44 -124 | 45
cell: 50 4 | 43
cell: -38 144 | 42
cell: 32 -100 | 41
cell: 42 -80 | 41
cell: 50 2 | 41
cell: 40 -88 | 40
cell: 40 -94 | 39
cell: 32 -86 | 38
cell: 54 36 | 38
cell: 50 6 | 36
cell: 48 8 | 34
cell: 40 -80 | 33
cell: 46 -120 | 33
cell: 44 8 | 32
cell: -38 174 | 31
cell: 44 4 | 31
cell: 52 -2 | 31
cell: 22 114 | 27
cell: 34 134 | 27
cell: 38 -106 | 27
cell: 48 6 | 27
cell: -34 -72 | 26
cell: -28 28 | 26
cell: -8 106 | 26
cell: 36 -78 | 24
cell: 48 10 | 24
cell: 22 112 | 23
cell: 36 -116 | 23
cell: 40 -96 | 23
cell: 38 -96 | 22
cell: 40 -106 | 22
cell: 42 -88 | 22
cell: 52 -4 | 22
cell: -24 -48 | 21
cell: 8 76 | 21
cell: 2 100 | 20
cell: 36 -80 | 20
cell: 46 -124 | 20
cell: 50 14 | 20
cell: 52 6 | 20
cell: 52 8 | 20
cell: 34 -86 | 19
cell: 40 -98 | 19
cell: 48 0 | 19
cell: 52 12 | 19
cell: 62 -24 | 19
cell: 30 -98 | 18
cell: 32 -114 | 18
cell: 32 118 | 18
cell: 40 -90 | 18
cell: 46 18 | 18
cell: 54 12 | 18
cell: 60 24 | 18
cell: -36 148 | 17
cell: 36 -88 | 17
cell: 44 -122 | 17
cell: 46 6 | 17
cell: 46 8 | 17
cell: 50 -4 | 17
cell: 50 0 | 17
cell: 52 20 | 17
cell: 12 80 | 16
cell: 24 54 | 16
cell: 34 -82 | 16
cell: 38 -120 | 16
cell: 42 4 | 16
cell: 44 10 | 15
cell: 20 -102 | 14
cell: 34 -108 | 14
cell: 38 -86 | 14
cell: -28 -60 | 13
cell: -26 28 | 13
cell: 32 130 | 13
cell: 34 -88 | 13
cell: 40 28 | 13
cell: 44 -74 | 13
cell: 46 -122 | 13
cell: 58 30 | 13
cell: 32 -82 | 12
cell: 36 126 | 12
cell: 40 -112 | 12
cell: 40 -74 | 12
cell: 42 2 | 12
cell: 44 -94 | 12
cell: 46 -2 | 12
cell: 46 0 | 12
cell: 36 -124 | 11
cell: 38 116 | 11
cell: 48 -124 | 11
cell: 48 16 | 11
cell: 54 -4 | 11
cell: 14 120 | 10
cell: 18 -100 | 10
cell: 30 -104 | 10
cell: 34 140 | 10
cell: 40 -82 | 10
cell: 44 6 | 10
cell: 46 -100 | 10
cell: 52 10 | 10
cell: 24 120 | 9
cell: 32 -118 | 9
cell: 32 -92 | 9
cell: 34 132 | 9
cell: 42 -4 | 9
cell: 44 -2 | 9
cell: 46 4 | 9
cell: -32 -66 | 8
cell: -28 26 | 8
cell: 12 100 | 8
cell: 20 104 | 8
cell: 34 -80 | 8
cell: 36 -96 | 8
cell: 38 -10 | 8
cell: 40 -10 | 8
cell: 40 -4 | 8
cell: 42 -84 | 8
cell: 44 2 | 8
cell: 48 -2 | 8
cell: 54 -6 | 8
cell: 60 16 | 8
cell: -14 -78 | 7
cell: 8 -64 | 7
cell: 24 66 | 7
cell: 30 130 | 7
cell: 34 -120 | 7
cell: 34 118 | 7
cell: 38 108 | 7
cell: 40 -114 | 7
cell: 42 -72 | 7
cell: 42 0 | 7
cell: 44 14 | 7
cell: 48 14 | 7
cell: 50 -114 | 7
cell: 52 -114 | 7
cell: 60 26 | 7
cell: -36 -60 | 6
cell: -4 -40 | 6
cell: 10 76 | 6
cell: 28 -96 | 6
cell: 32 34 | 6
cell: 42 6 | 6
cell: 42 22 | 6
cell: 50 -116 | 6
cell: 50 10 | 6
cell: -34 18 | 5
cell: 12 76 | 5
cell: 24 90 | 5
cell: 28 -82 | 5
cell: 36 -4 | 5
cell: 36 44 | 5
cell: 38 -122 | 5
cell: 38 -84 | 5
cell: 38 -76 | 5
cell: 38 -2 | 5
cell: 42 -90 | 5
cell: 42 10 | 5
cell: 44 -76 | 5
cell: 48 20 | 5
cell: 54 -2 | 5
cell: 56 24 | 5
cell: 58 10 | 5
cell: 58 16 | 5
cell: -36 150 | 4
cell: -32 114 | 4
cell: -30 -66 | 4
cell: -28 152 | 4
cell: -24 -44 | 4
cell: 4 -76 | 4
cell: 4 -74 | 4
cell: 8 -86 | 4
cell: 10 124 | 4
cell: 12 -90 | 4
cell: 18 72 | 4
cell: 24 -102 | 4
cell: 24 -82 | 4
cell: 26 50 | 4
cell: 28 -84 | 4
cell: 30 -96 | 4
cell: 30 120 | 4
cell: 32 -120 | 4
cell: 32 -84 | 4
cell: 32 -6 | 4
cell: 34 -92 | 4
cell: 34 112 | 4
cell: 38 -92 | 4
cell: 40 12 | 4
cell: 40 14 | 4
cell: 40 44 | 4
cell: 42 -82 | 4
cell: 42 -74 | 4
cell: 42 -2 | 4
cell: 42 140 | 4
cell: 44 16 | 4
cell: 46 14 | 4
cell: 50 18 | 4
cell: 52 0 | 4
cell: 54 8 | 4
cell: 60 14 | 4
cell: 60 22 | 4
cell: 64 22 | 4
cell: -44 146 | 3
cell: -38 -58 | 3
cell: -36 138 | 3
cell: -24 -52 | 3
cell: -24 -50 | 3
cell: -18 -72 | 3
cell: -16 -48 | 3
cell: -4 -80 | 3
cell: -2 -80 | 3
cell: 8 122 | 3
cell: 10 -70 | 3
cell: 10 74 | 3
cell: 26 106 | 3
cell: 26 112 | 3
cell: 28 112 | 3
cell: 30 -92 | 3
cell: 30 118 | 3
cell: 32 48 | 3
cell: 32 132 | 3
cell: 34 -84 | 3
cell: 34 50 | 3
cell: 34 128 | 3
cell: 36 22 | 3
cell: 36 112 | 3
cell: 36 138 | 3
cell: 38 -80 | 3
cell: 38 140 | 3
cell: 40 -78 | 3
cell: 40 2 | 3
cell: 40 116 | 3
cell: 42 -78 | 3
cell: 46 -118 | 3
cell: 48 4 | 3
cell: 48 12 | 3
cell: 50 -10 | 3
cell: 50 12 | 3
cell: 54 10 | 3
cell: 56 12 | 3
cell: 58 18 | 3
cell: 60 10 | 3
cell: 64 -22 | 3
cell: 64 26 | 3
cell: -54 -72 | 2
cell: -44 172 | 2
cell: -36 -56 | 2
cell: -34 -62 | 2
cell: -34 114 | 2
cell: -28 -50 | 2
cell: -16 34 | 2
cell: -14 -40 | 2
cell: -12 -40 | 2
cell: -12 -38 | 2
cell: 0 32 | 2
cell: 4 -2 | 2
cell: 6 -74 | 2
cell: 10 -74 | 2
cell: 10 -68 | 2
cell: 10 106 | 2
cell: 16 -62 | 2
cell: 16 78 | 2
cell: 18 -68 | 2
cell: 22 120 | 2
cell: 24 84 | 2
cell: 24 86 | 2
cell: 24 110 | 2
cell: 26 -82 | 2
cell: 26 90 | 2
cell: 28 76 | 2
cell: 28 120 | 2
cell: 30 -82 | 2
cell: 30 34 | 2
cell: 32 -108 | 2
cell: 32 -88 | 2
cell: 32 -8 | 2
cell: 34 46 | 2
cell: 34 116 | 2
cell: 36 -114 | 2
cell: 36 -84 | 2
cell: 36 102 | 2
cell: 36 120 | 2
cell: 38 -124 | 2
cell: 38 -94 | 2
cell: 38 18 | 2
cell: 38 22 | 2
cell: 38 32 | 2
cell: 38 44 | 2
cell: 38 46 | 2
cell: 40 -92 | 2
cell: 40 26 | 2
cell: 40 48 | 2
cell: 42 -118 | 2
cell: 42 -112 | 2
cell: 42 -98 | 2
cell: 42 -86 | 2
cell: 42 12 | 2
cell: 42 20 | 2
cell: 44 0 | 2
cell: 44 12 | 2
cell: 44 20 | 2
cell: 44 24 | 2
cell: 46 -98 | 2
cell: 46 -72 | 2
cell: 46 10 | 2
cell: 46 16 | 2
cell: 46 28 | 2
cell: 46 50 | 2
cell: 48 -104 | 2
cell: 48 22 | 2
cell: 50 -122 | 2
cell: 50 -108 | 2
cell: 50 16 | 2
cell: 50 30 | 2
cell: 50 38 | 2
cell: 52 26 | 2
cell: 54 -118 | 2
cell: 54 82 | 2
cell: 56 10 | 2
cell: 56 36 | 2
cell: 56 42 | 2
cell: 60 30 | 2
cell: 66 12 | 2
cell: -42 146 | 1
cell: -40 144 | 1
cell: -38 -66 | 1
cell: -38 146 | 1
cell: -36 18 | 1
cell: -36 146 | 1
cell: -34 -70 | 1
cell: -34 -64 | 1
cell: -34 148 | 1
cell: -32 30 | 1
cell: -32 150 | 1
cell: -32 152 | 1
cell: -30 26 | 1
cell: -28 -56 | 1
cell: -26 -58 | 1
cell: -26 -50 | 1
cell: -26 32 | 1
cell: -24 -46 | 1
cell: -24 166 | 1
cell: -22 -44 | 1
cell: -22 -42 | 1
cell: -22 56 | 1
cell: -20 -46 | 1
cell: -20 -44 | 1
cell: -20 46 | 1
cell: -20 48 | 1
cell: -20 146 | 1
cell: -18 -68 | 1
cell: -18 -58 | 1
cell: -16 12 | 1
cell: -14 44 | 1
cell: -14 130 | 1
cell: -10 178 | 1
cell: -8 -36 | 1
cell: -8 38 | 1
cell: -8 108 | 1
cell: -8 110 | 1
cell: -8 112 | 1
cell: -8 146 | 1
cell: -6 -80 | 1
cell: -6 -44 | 1
cell: -6 144 | 1
cell: -4 -82 | 1
cell: -4 -60 | 1
cell: -4 28 | 1
cell: -4 36 | 1
cell: -4 114 | 1
cell: -4 128 | 1
cell: -2 -90 | 1
cell: -2 36 | 1
cell: -2 100 | 1
cell: -2 116 | 1
cell: -2 166 | 1
cell: 0 100 | 1
cell: 0 110 | 1
cell: 4 -4 | 1
cell: 4 72 | 1
cell: 4 102 | 1
cell: 6 4 | 1
cell: 6 80 | 1
cell: 8 -84 | 1
cell: 8 -80 | 1
cell: 8 -76 | 1
cell: 8 80 | 1
cell: 8 124 | 1
cell: 10 -86 | 1
cell: 10 -66 | 1
cell: 10 -62 | 1
cell: 10 36 | 1
cell: 10 122 | 1
cell: 12 -70 | 1
cell: 12 122 | 1
cell: 12 124 | 1
cell: 14 -24 | 1
cell: 16 80 | 1
cell: 16 102 | 1
cell: 16 120 | 1
cell: 18 -98 | 1
cell: 18 -70 | 1
cell: 18 76 | 1
cell: 18 78 | 1
cell: 18 98 | 1
cell: 18 110 | 1
cell: 20 -104 | 1
cell: 20 -90 | 1
cell: 20 -88 | 1
cell: 20 78 | 1
cell: 20 110 | 1
cell: 22 78 | 1
cell: 22 88 | 1
cell: 22 108 | 1
cell: 24 46 | 1
cell: 24 82 | 1
cell: 24 88 | 1
cell: 24 112 | 1
cell: 26 -100 | 1
cell: 26 -84 | 1
cell: 26 34 | 1
cell: 26 56 | 1
cell: 26 88 | 1
cell: 26 116 | 1
cell: 26 126 | 1
cell: 28 -112 | 1
cell: 28 -16 | 1
cell: 28 52 | 1
cell: 28 80 | 1
cell: 28 82 | 1
cell: 28 104 | 1
cell: 28 106 | 1
cell: 28 118 | 1
cell: 30 -112 | 1
cell: 30 -108 | 1
cell: 30 -86 | 1
cell: 30 30 | 1
cell: 30 48 | 1
cell: 30 56 | 1
cell: 30 74 | 1
cell: 30 76 | 1
cell: 30 102 | 1
cell: 30 104 | 1
cell: 30 114 | 1
cell: 32 -102 | 1
cell: 32 -94 | 1
cell: 32 -80 | 1
cell: 32 36 | 1
cell: 32 42 | 1
cell: 32 44 | 1
cell: 32 46 | 1
cell: 32 50 | 1
cell: 32 70 | 1
cell: 32 110 | 1
cell: 34 -122 | 1
cell: 34 -118 | 1
cell: 34 -106 | 1
cell: 34 -98 | 1
cell: 34 -96 | 1
cell: 34 -94 | 1
cell: 34 24 | 1
cell: 34 44 | 1
cell: 34 74 | 1
cell: 34 108 | 1
cell: 34 114 | 1
cell: 34 136 | 1
cell: 36 -100 | 1
cell: 36 -90 | 1
cell: 36 -10 | 1
cell: 36 4 | 1
cell: 36 10 | 1
cell: 36 28 | 1
cell: 36 32 | 1
cell: 36 48 | 1
cell: 36 52 | 1
cell: 36 110 | 1
cell: 36 116 | 1
cell: 36 118 | 1
cell: 38 -100 | 1
cell: 38 -90 | 1
cell: 38 -88 | 1
cell: 38 -82 | 1
cell: 38 20 | 1
cell: 38 102 | 1
cell: 40 -110 | 1
cell: 40 -100 | 1
cell: 40 -8 | 1
cell: 40 -2 | 1
cell: 40 20 | 1
cell: 40 66 | 1
cell: 42 -124 | 1
cell: 42 -70 | 1
cell: 42 -10 | 1
cell: 42 -6 | 1
cell: 42 16 | 1
cell: 42 18 | 1
cell: 42 24 | 1
cell: 42 42 | 1
cell: 42 112 | 1
cell: 42 130 | 1
cell: 44 -110 | 1
cell: 44 -106 | 1
cell: 44 -92 | 1
cell: 44 -90 | 1
cell: 44 -80 | 1
cell: 44 -72 | 1
cell: 44 -68 | 1
cell: 44 -64 | 1
cell: 44 18 | 1
cell: 44 22 | 1
cell: 44 28 | 1
cell: 46 -114 | 1
cell: 46 -106 | 1
cell: 46 -94 | 1
cell: 46 -68 | 1
cell: 46 -64 | 1
cell: 46 2 | 1
cell: 46 12 | 1
cell: 46 20 | 1
cell: 46 24 | 1
cell: 46 122 | 1
cell: 46 142 | 1
cell: 48 -114 | 1
cell: 48 -98 | 1
cell: 48 -6 | 1
cell: 48 18 | 1
cell: 48 24 | 1
cell: 48 34 | 1
cell: 48 72 | 1
cell: 50 -112 | 1
cell: 50 -6 | 1
cell: 50 20 | 1
cell: 50 50 | 1
cell: 50 70 | 1
cell: 50 74 | 1
cell: 52 -10 | 1
cell: 52 16 | 1
cell: 52 22 | 1
cell: 54 -8 | 1
cell: 54 24 | 1
cell: 54 38 | 1
cell: 54 40 | 1
cell: 54 48 | 1
cell: 56 -4 | 1
cell: 56 8 | 1
cell: 56 14 | 1
cell: 56 30 | 1
cell: 56 34 | 1
cell: 56 40 | 1
cell: 56 50 | 1
cell: 56 60 | 1
cell: 56 100 | 1
cell: 58 4 | 1
cell: 58 14 | 1
cell: 58 24 | 1
cell: 58 50 | 1
cell: 60 20 | 1
cell: 62 -8 | 1
cell: 62 6 | 1
cell: 62 8 | 1
cell: 62 22 | 1
cell: 62 26 | 1
cell: 64 12 | 1
cell: 64 20 | 1
cell: 76 22 | 1
```

---

@LAT33.75LON-84.39 | created:1795996800 | updated:1795996800 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT39.04LON-77.49
[ew]
conf:130
rev:0
sal:190
touched:1795996800
[/ew]

**Data Center Capacity** (Implemented - how big, where a source says)
src: RESEARCH.md §0e (Data Center Capacity)

Atlanta, because it is where capacity is being added fastest in the figures this record
holds: **1,279.4 MW** of inventory and **2,159.3 MW** under construction - a pipeline 1.7
times what already runs - with 951.0 MW absorbed in a year (CBRE, Q1 2025).
@LAT39.04LON-77.49 counts how *many* sites are mapped; this layer is how *big* they are, and
the two disagree on purpose: a count says nothing about megawatts.

**Two bases, never mixed.** Neither source publishes a per-market table in readable text,
so this layer holds what each does publish, and keeps them apart.

- **Regional totals, Cushman & Wakefield, H1 2026** - drawn as bars beside the globe:
  the Americas **50.3 GW** operational (**94.1 %** of it in the United States), EMEA
  *exceeding* **12.1 GW** - a lower bound, drawn open-ended - and Asia-Pacific **not
  recorded**: the APAC update states its pipeline and the **1,372 MW** delivered in H1 2026
  but no operational total, so it is an empty slot at full width rather than a gap
  quietly closed. Under construction, the second reading beside each bar: **37.7 GW**,
  **3.8 GW** and **4,764 MW**. Planned on top of that: **285 GW**, **14.5 GW** and
  **21,691 MW**. With one region missing there is no world whole, so the bars are shares of
  the Americas.
- **Market inventories, CBRE, Q1 2025** - drawn as rings sized by megawatts: Northern
  Virginia **3,046.1 MW**, Atlanta 1,279.4, Seoul 698, Mumbai about 670, Phoenix 617.0,
  São Paulo 493, Santiago 148, and London *over 1 GW*. These are the eight markets whose
  totals CBRE states in its text; every other market sits in a chart, and is not here.

⚠ **The pipeline is the climate number.** The Americas have **37.7 GW** under construction
on top of 50.3 GW running, and **285 GW** planned - more than five times what operates
today. Planned capacity is an intention, not a forecast, and much of it will not be built;
but it is the load that grid-carbon and water decisions at @LAT1.35LON103.82 will be made for.

⚠ **Capacity is not consumption.** These are megawatts of IT power a building can supply,
not energy used; a data center runs below its rating, and the source does not give a
utilisation. Nor are the definitions the same: CBRE counts *inventory*, Cushman & Wakefield
*operational capacity*, Mumbai's figure is *total capacity, approximately*, and São Paulo
also carries an *occupied* figure of 446.0 MW. conf 130 is for definitions that move
between reports.

⚠ **It does not move under the slider.** Two reports, two dates, and both stale on the day
the next edition appears.

- Cushman & Wakefield, Americas Data Center Update H1 2026 — https://www.cushmanwakefield.com/en/insights/americas-data-center-update
- Cushman & Wakefield, EMEA Data Centre Update H1 2026 — https://www.cushmanwakefield.com/en/insights/emea-data-centre-update
- Cushman & Wakefield, APAC Data Centre Update H1 2026 — https://www.cushmanwakefield.com/en/singapore/insights/apac-data-centre-update
- CBRE, Global Data Center Trends 2025 — https://www.cbre.com/insights/reports/global-data-center-trends-2025

```ttdb-render
id: datacenter-capacity
label: Data Center Capacity
order: 2
status: implemented
kind: place-set
opacity: 1
unit: MW inventory
readout: markets with a stated total
undated_note: two reports, Q1 2025 and H1 2026 - the slider does not apply to them
mark_hint: tap a ring for that market's megawatts
mark_size_factor: 0.28
mark_columns: lat lon of the market, label, MW, the source's own wording
mark: 39.04 -77.49 | Northern Virginia | 3046.1 | inventory, Q1 2025 - up 523 MW in a year, 0.76 % vacant
mark: 33.75 -84.39 | Atlanta | 1279.4 | inventory, Q1 2025 - 2,159.3 MW under construction
mark: 51.51 -0.13 | London | 1000 | over 1 GW - a lower bound, the source gives no exact figure
mark: 37.57 126.98 | Seoul | 698 | inventory, Q1 2025
mark: 19.08 72.88 | Mumbai | 670 | total capacity, approximately - not labelled inventory
mark: 33.45 -112.07 | Phoenix | 617 | inventory, Q1 2025
mark: -23.55 -46.63 | São Paulo | 493 | inventory, Q1 2025 - 446.0 MW occupied
mark: -33.45 -70.67 | Santiago | 148 | inventory, Q1 2025
basis: Cushman & Wakefield regional updates, H1 2026 - operational capacity
term_columns: id, label, relation, GW operational, locus, aux - GW under construction
term: americas | Americas | measured | 50.3 | | 37.7
term: emea | EMEA | measured_min | 12.1 | | 3.8
term: apac | Asia-Pacific | unrecorded | | | 4.764
reference: americas
aux_unit: GW under construction
legend_note: Rings - CBRE market inventory, Q1 2025, eight markets that state a total. Bars - Cushman & Wakefield operational GW by region, H1 2026, with under-construction beside each; planned is 285, 14.5 and 21.691 GW more. Capacity is a rating, not energy used.
source: CBRE, Global Data Center Trends 2025 | https://www.cbre.com/insights/reports/global-data-center-trends-2025
source: Cushman & Wakefield, Americas Data Center Update H1 2026 | https://www.cushmanwakefield.com/en/insights/americas-data-center-update
source: Cushman & Wakefield, EMEA Data Centre Update H1 2026 | https://www.cushmanwakefield.com/en/insights/emea-data-centre-update
stop: 0 | #d7c6e6
stop: 500 | #9a77c4
stop: 1500 | #5b3a9a
stop: 3000 | #2a1650
bar: reference | #5b3a9a
bar: derived | #9a77c4
bar: bound | #b9a3d6
bar: empty | #6f6f6f
```

---

@LAT53.35LON-6.26 | created:1795996800 | updated:1795996800 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT33.75LON-84.39,depends_on@LAT39.91LON116.39
[ew]
conf:170
rev:0
sal:200
touched:1795996800
[/ew]

**Data Center Energy Use** (Implemented - the electricity they draw)
src: RESEARCH.md §0f (Data Center Energy Use)

Dublin, because Ireland is where data centers take the largest share of a country's
electricity in any official figure this store holds: **21.8 % of all metered electricity in
2024**, about **6,969 GWh**, up from **5 % in 2015** (Central Statistics Office). The Dublin
cell holds 86 of the sites mapped at @LAT39.04LON-77.49. @LAT33.75LON-84.39
holds what data centers are *rated* to draw; this is what they *use*.

**Worldwide - the IEA, via Carbon Brief.** The IEA's *Energy and AI* (2025) puts data centers
at just over **1 %** of global electricity demand. It projects **945 TWh by 2030** - a
**530 TWh** rise, which puts 2024 at about **415 TWh**, a figure this record derives from the
two rather than quotes - and **1,193 TWh by 2035**, with consumption growing about **12 % a
year since 2017**. Of 2024's use, **nearly half** is in the United States, **25 %** in China
and **15 %** in Europe; the legend draws that as bars, the US as an upper bound and the rest
of the world as the remainder, at least 10 %. Fossil fuels supply **nearly 60 %** of the
power data centers use, renewables **27 %**, nuclear **15 %**.

**By country - official statistics only**, drawn as rings:

- **Ireland 21.8 %** (2024, CSO metered electricity). Press reports of the CSO's 2025 release
  put it near **23 %**; the ring keeps the 2024 figure this record could read at source.
- **United States 4.4 %** (2023, LBNL for the Department of Energy): **176 TWh**, up from
  **58 TWh in 2014**, and projected to **325-580 TWh by 2028**, about **6.7-12 %** of US
  electricity. Cryptocurrency is excluded.
- **Singapore 5.3 %** (2019, Ministry of Trade and Industry): **2.75 TWh**. More recent
  figures of about 7 % circulate, but none this record could trace to an official source.

⚠ **Three rings is all there is.** Most countries publish no data-center share of their
electricity; Ireland does because its grid operator meters them, and the US because the DOE
commissioned a study. The empty globe is the state of the statistics, not of the
consumption - China, which uses a quarter of the world's data-center electricity, has no
ring.

⚠ **Three years, three methods.** CSO meters high-consumption connection points it judges to
be data centers - there is no agreed definition; LBNL models from server shipments and
facility data; MTI's reply gives no method. The rings are not comparable to a decimal place,
and the ramp is coarse on purpose.

⚠ **The global figures are secondary.** The IEA blocks automated reading, so the worldwide
numbers are as Carbon Brief reports them, citing the IEA directly. conf 170 is for that
and for the 2024 total being derived rather than read.

⚠ **It does not move under the slider.** The projections above are the sources' own and are
printed, not drawn: they are not functions of this store's warming series.

- CSO, Data Centres Metered Electricity Consumption 2024 — https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2024/keyfindings/
- LBNL, 2024 United States Data Center Energy Usage Report — https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report
- US DOE release on the LBNL report — https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers
- MTI, written reply on data-centre electricity consumption — https://mti.gov.sg/Newsroom/Parliamentary-Replies/2025/01/Written-reply-to-PQ-on-Electricity-consumption-when-data-centres
- Carbon Brief, *AI: five charts that put data-centre energy use into context* (citing the IEA) — https://www.carbonbrief.org/ai-five-charts-that-put-data-centre-energy-use-and-emissions-into-context/

```ttdb-render
id: datacenter-energy
label: Data Center Energy Use
order: 3
status: implemented
kind: place-set
opacity: 1
unit: % of national electricity
readout: countries with an official share
undated_note: three official figures from 2019, 2023 and 2024 - the slider does not apply to them
mark_hint: tap a ring for that country's share
mark_columns: lat lon of a national hub, label, percent of national electricity used by data centers, year, source and note
mark: 1.35 103.82 | Singapore | 5.3 | 2019, MTI - 2.75 TWh
mark: 39.04 -77.49 | United States | 4.4 | 2023, LBNL - 176 TWh, projected 325-580 TWh by 2028
mark: 53.35 -6.26 | Ireland | 21.8 | 2024, CSO - about 6,969 GWh of metered electricity, 5 % in 2015
basis: IEA Energy and AI, 2024, as reported by Carbon Brief - share of global data-center electricity
term_unit: % of global data-center electricity
term_columns: id, label, relation, percent of global data-center electricity
term: us | United States | measured_max | 50
term: china | China | measured | 25
term: europe | Europe | measured | 15
term: rest | rest of the world | rest |
whole: 100
precision: 0
legend_note: Rings - data centers' share of each country's electricity, official statistics only; most countries publish none. Bars - where the world's data-center electricity is used, 2024 (IEA via Carbon Brief): about 415 TWh in 2024, 945 TWh projected for 2030, 1,193 TWh for 2035.
source: CSO, Data Centres Metered Electricity Consumption 2024 | https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2024/keyfindings/
source: LBNL, 2024 US Data Center Energy Usage Report | https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report
source: Carbon Brief, citing the IEA | https://www.carbonbrief.org/ai-five-charts-that-put-data-centre-energy-use-and-emissions-into-context/
stop: 0 | #f3e3c3
stop: 5 | #e3a23b
stop: 12 | #c8463a
stop: 25 | #6a1c14
bar: us | #c8463a
bar: china | #e3a23b
bar: europe | #5a78c0
bar: rest | #9a9a9a
```

---

@LAT41.26LON-95.86 | created:1795996800 | updated:1795996800 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT53.35LON-6.26,depends_on@LAT25.2LON55.27
[ew]
conf:160
rev:0
sal:200
touched:1795996800
[/ew]

**Data Center Cooling Water Use** (Implemented - the water they evaporate)
src: RESEARCH.md §0g (Data Center Cooling Water Use)

Council Bluffs, Iowa, because it is the thirstiest data-center site anyone publishes a figure
for: Google's campus there **consumed 1,010.2 million gallons** in 2024 - about **3.8 billion
litres** - withdrawing 1,410.3 and returning 400.1 to the sewer. Consumption is what is not
returned: water evaporated in cooling towers, gone from the local supply.
@LAT53.35LON-6.26 holds the electricity data centers draw; this is the water.

**One operator, every site it names.** Google is the only large operator that publishes water
by site, in the appendix of its 2025 Environmental Report, under third-party limited
assurance. The rings are all **36 named locations** in that table, sized and coloured by 2024
consumption in million US gallons; another **768.9** is consumed at sites it does not name.
Its data centers consumed **7,787 million gallons** in all, about **29.5 billion litres**,
from **9,866** withdrawn. Of the freshwater withdrawn, **14 %** came from sources Google rates
at high risk of depletion or scarcity and 14 % at medium risk.

**Cooling water is a design choice, not a climate.** Eight sites are footnoted **air-cooled**
and consume almost nothing - **Phoenix 0.03 million gallons**, in the Sonoran Desert, against
Council Bluffs' 1,010.2 on the Missouri. Evaporative cooling trades water for electricity:
it is the efficient choice where water is cheap, and an air-cooled site in a hot place pays
in power instead, which is the grid at @LAT39.91LON116.39. The rings do not rank climates;
they record what each site was built to do.

**The United States - LBNL for the DOE.** All US data centers consumed about **66 billion
litres** directly in 2023, up from **21.2 billion in 2014**. **Hyperscale and colocation
account for 84 %**, internal data centers **12 %**, down from 64 % in 2014; the legend draws
that as bars, the remaining 4 % being the other space types, a figure this record derives
rather than reads. Hyperscale alone is projected to consume **60-124 billion litres in
2028**. The water consumed generating their electricity is far larger - **nearly 800 billion
litres**, about twelve times the direct use, at **4.52 L/kWh** against a site WUE of just over
**0.36 L/kWh**.

⚠ **One company is not the industry.** The rings are Google's because Google publishes them;
other operators report a fleet total or nothing. An empty place on the globe means *no site
figure published*, never *no water used* - Ashburn's ring is Google's 56.0, not Northern
Virginia's.

⚠ **Withdrawal is not consumption.** The rings are consumption, the store's choice because it
is the water a basin loses; each ring's note carries withdrawal and discharge beside it.
Google's footnote adjusts the terminology of its risk metric this year, so the 14 % is not
compared with earlier reports.

⚠ **Direct water only on the rings.** The indirect water in the electricity is printed, not
drawn: it belongs to the grid, not the site, and LBNL's figure excludes power purchase
agreements and behind-the-meter generation.

⚠ **It does not move under the slider.** One reporting year, 2024 for the sites and 2023 for
the US; the 2028 projection is LBNL's own and printed, not drawn.

- Google, 2025 Environmental Report (water by data center location, appendix) — https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf
- Google, 2025 Environmental Report, landing page — https://www.sustainability.google/google-2025-environmental-report/
- LBNL, 2024 United States Data Center Energy Usage Report — https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report
- LBNL report, full text — https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf

```ttdb-render
id: datacenter-water
label: Data Center Cooling Water Use
order: 4
status: implemented
kind: place-set
opacity: 1
unit: million gallons consumed
readout: Google sites with a stated figure
undated_note: one reporting year, 2024 for the sites and 2023 for the US - the slider does not apply to them
mark_hint: tap a ring for that site's water
mark_size_factor: 0.5
mark_columns: lat lon of the site, label, million US gallons consumed in 2024, year and withdrawal
mark: 39.04 -77.49 | Ashburn, VA | 56.0 | 2024; withdrew 59.5, discharged 3.5
mark: 33.06 -80.04 | Berkeley County, SC | 776.5 | 2024; withdrew 853.8, discharged 77.3
mark: 38.72 -77.54 | Bristow, VA | 84.4 | 2024; withdrew 105.7, discharged 21.3
mark: 41.26 -95.86 | Council Bluffs, IA | 1010.2 | 2024; withdrew 1,410.3, discharged 400.1 - the most of any site
mark: 45.59 -121.18 | The Dalles, OR | 361.4 | 2024; withdrew 461.1, discharged 99.7
mark: 33.75 -84.75 | Douglas County, GA | 366.9 | 2024; withdrew 444.1, discharged 77.2, mostly reclaimed wastewater
mark: 53.35 -6.26 | Dublin, Ireland | 0.1 | 2024; air-cooled; withdrew 0.9
mark: 53.44 6.83 | Eemshaven, Netherlands | 330.0 | 2024; withdrew 416.9, almost all non-potable
mark: 50.11 8.68 | Frankfurt, Germany | 0.5 | 2024; withdrew 2.3
mark: 55.57 9.75 | Fredericia, Denmark | 37.8 | 2024; withdrew 48.4
mark: 60.57 27.20 | Hamina, Finland | 0.3 | 2024; withdrew 3.0
mark: 50.13 8.92 | Hanau, Germany | 0.6 | 2024; withdrew 1.2
mark: 36.04 -114.98 | Henderson, NV | 207.4 | 2024; withdrew 359.9, discharged 152.5
mark: 35.83 140.15 | Inzai, Japan | 18.2 | 2024; withdrew 26.0
mark: 34.78 -85.97 | Jackson County, AL | 182.8 | 2024; withdrew 201.6
mark: 39.71 -82.60 | Lancaster, OH | 101.1 | 2024; withdrew 207.4, discharged 106.3
mark: 39.12 -77.56 | Leesburg, VA | 191.6 | 2024; withdrew 246.7
mark: 35.91 -81.54 | Lenoir, NC | 327.8 | 2024; withdrew 351.7
mark: 39.81 -82.97 | Lockbourne, OH | 143.3 | 2024; withdrew 177.3
mark: 36.24 -95.33 | Mayes County, OK | 833.2 | 2024; withdrew 1,108.3, discharged 275.1
mark: 52.81 4.99 | Middenmeer, Netherlands | 6.5 | 2024; withdrew 9.3
mark: 32.48 -96.99 | Midlothian, TX | 182.3 | 2024; withdrew 221.0
mark: 36.53 -87.36 | Montgomery County, TN | 321.8 | 2024; withdrew 387.9
mark: 45.50 -73.57 | Montreal, Canada | 0.1 | 2024; air-cooled; withdrew 0.6
mark: 40.08 -82.81 | New Albany, OH | 352.7 | 2024; withdrew 405.3
mark: 41.26 -95.94 | Omaha, NE | 32.1 | 2024; withdrew 44.3
mark: 41.15 -96.04 | Papillion, NE | 416.9 | 2024; withdrew 532.3, discharged 115.4
mark: 30.44 -97.62 | Pflugerville, TX | 0.01 | 2024; air-cooled; withdrew 0.1
mark: 33.45 -112.07 | Phoenix, AZ | 0.03 | 2024; air-cooled, in the Sonoran Desert; withdrew 0.2
mark: -33.36 -70.73 | Quilicura, Chile | 121.8 | 2024; withdrew 219.0
mark: -33.59 -70.70 | San Bernardo, Chile | 0.03 | 2024; air-cooled; withdrew 0.3
mark: 50.45 3.82 | St. Ghislain, Belgium | 393.3 | 2024; withdrew 511.7, almost all non-potable
mark: 39.01 -77.43 | Sterling, VA | 158.2 | 2024; withdrew 201.2
mark: 39.53 -119.45 | Storey County, NV | 1.5 | 2024; air-cooled; withdrew 14.9
mark: -33.87 151.21 | Sydney, Australia | 0.1 | 2024; air-cooled; withdrew 1.0
mark: 32.59 -96.68 | Wilmer, TX | 0.2 | 2024; air-cooled; withdrew 1.9
basis: LBNL 2024 report, US direct water consumption in 2023 by space type, about 66 billion litres
term_unit: % of US direct data-center water
term_columns: id, label, relation, percent of US direct data-center water consumption
term: large | hyperscale and colocation | measured | 84
term: internal | internal data centers | measured | 12
term: rest | other space types | rest |
whole: 100
precision: 0
legend_note: Rings - Google's 2024 water consumption at each site it names, the only operator publishing site figures; air-cooled sites consume almost none. Bars - where US data centers' 66 billion litres of direct water went in 2023 (LBNL). The electricity behind them consumed nearly 800 billion more.
source: Google, 2025 Environmental Report | https://www.sustainability.google/google-2025-environmental-report/
source: LBNL, 2024 US Data Center Energy Usage Report | https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report
source: Google report, water by data center location | https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf
stop: 0 | #e3eef7 | almost none
stop: 50 | #8fbfe0
stop: 300 | #3a7cc0 | hundreds
stop: 1000 | #0b2f6b | a billion gallons
bar: large | #3a7cc0
bar: internal | #8fbfe0
bar: rest | #9a9a9a
```

---

@LAT55.4LON10.39 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT53.35LON-6.26,depends_on@LAT0LON0
[ew]
conf:150
rev:0
sal:190
touched:1796083200
[/ew]

**Data Center Heat Reuse** (Implemented - the heat that goes somewhere useful)
src: RESEARCH.md §0h (Data Center Heat Reuse)

Odense, because it is where the idea is working at scale: Meta's data center there delivers
**165,000 MWh a year** of surplus heat, free, into the district heating network of Fjernvarme
Fyn, reaching **up to about 9,000 households**. Practically all the electricity a data center
draws at @LAT53.35LON-6.26 ends as heat; this layer is how little of it is used again.

**What is measured - the EU's own reporting.** Under the Energy Efficiency Directive,
data centres of 500 kW and more report an **Energy Reuse Factor**: energy reused outside the
facility divided by the energy it consumes. In the first reporting period (May-September
2024) **770 data centres** reported, about **36 %** of those the rule covers; **only 67
reported any reuse at all**, and across them all about **1.8 %** of the heat generated was
used again (Commission report COM(2026) 500, Figure 4). The rings are the national weighted
averages for the ten countries the Commission charts, as percentages: **Denmark 17.3**,
Finland 6.6, Hungary 5.7, Latvia 3.9, the Netherlands 2.3, Italy 1.2, **Germany 0.8**, and
Austria, Spain and France 0.1 each. Each ring's note carries the second series the figure
draws - the average among only the sites reporting reuse, which is **45.7 % in Finland**: a few
sites do it well, and most do not do it at all.

**What it shows.** Heat reuse needs a cold climate *and* a heat network to put it in - which
is why the rings are Nordic and Baltic, and why the store's free-cooling band at @LAT1.35LON103.82
is also the reuse band. The Commission says it plainly: cooling in warm regions coincides with
little or no heating demand, and even where demand is high its seasonality is the main barrier.
That makes the cold siting of @LAT1.35LON103.82 count twice.

**What comes next - rules and plans, printed not drawn.** Germany's Energy Efficiency Act (§11
EnEfG) requires data centres starting operation from **1 July 2026** to reuse **at least 10 %**,
rising to **15 %** from 1 July 2027 and **20 %** from 1 July 2028, against a German average of
0.8 % today. In Finland, Google's Hamina site is to supply **80 %** of the local network's
annual heat demand, by Haminan Energia's estimate (announced May 2024), and Microsoft's
planned data centers with Fortum are to cover **about 40 %** of Espoo's district heating.

⚠ **Ten countries, a third of the sites.** 770 reports from an estimated 2,000-plus; six
Member States reported none. The Commission warns its 1.8 % may not represent the landscape:
some computed values *seemed unrealistically high*, and some Member States with known reuse
projects reported none. Sweden and Ireland have no ring for that reason, not for lack of
projects. conf 150 is for that coverage.

⚠ **Europe only.** No comparable reporting exists elsewhere, so the empty globe outside the EU
is a gap in the statistics; the US, the largest consumer, has no ring.

⚠ **A ratio of averages.** Each ring is weighted by energy consumption; one large site moves a
small country, and the two series in Figure 4 can differ tenfold, as Italy's 1.2 and 21.7 do.

⚠ **It does not move under the slider.** One reporting period; the German thresholds and the
Finnish plans are dated commitments and printed, not drawn.

- European Commission, COM(2026) 500, report on the energy efficiency of data centres in the EU — https://data.consilium.europa.eu/doc/document/ST-13443-2026-INIT/en/pdf
- DG ENER et al., Assessment of the energy performance and sustainability of data centres in EU, first technical report — https://data.europa.eu/doi/10.2833/3168794
- Energieeffizienzgesetz §11, Klimaneutrale Rechenzentren — https://www.gesetze-im-internet.de/enefg/__11.html
- Meta, Odense data center information sheet — https://datacenters.atmeta.com/asset/odense-data-center-info-sheet/
- Google, Our first offsite heat recovery project lands in Finland — https://blog.google/around-the-globe/google-europe/our-first-offsite-heat-recovery-project-lands-in-finland/
- City of Espoo, waste heat from a new data center to cover 40 % of district heating — https://www.espoo.fi/en/articles/using-waste-heat-new-data-center-cover-40-espoos-district-heating-needs

```ttdb-render
id: datacenter-heat
label: Data Center Heat Reuse
order: 5
status: implemented
kind: place-set
opacity: 1
unit: % of data-center energy reused
readout: EU average
undated_note: one EU reporting period, 2024 - the slider does not apply to it
mark_hint: tap a ring for that country's reuse
mark_columns: lat lon of a national hub, label, percent of data-center energy reused (ERF x 100) across all reporting sites, year and the share among sites reporting reuse
mark: 55.40 10.39 | Denmark | 17.3 | 2024; 23.6 % among its sites that report any reuse
mark: 60.17 24.94 | Finland | 6.6 | 2024; 45.7 % among its sites that report any reuse
mark: 47.50 19.04 | Hungary | 5.7 | 2024; 5.7 % among its sites that report any reuse
mark: 56.95 24.11 | Latvia | 3.9 | 2024; 3.9 % among its sites that report any reuse
mark: 52.37 4.90 | Netherlands | 2.3 | 2024; 6.8 % among its sites that report any reuse
mark: 45.46 9.19 | Italy | 1.2 | 2024; 21.7 % among its sites that report any reuse
mark: 50.11 8.68 | Germany | 0.8 | 2024; 15.3 % among its sites that report any reuse
mark: 48.21 16.37 | Austria | 0.1 | 2024; 0.6 % among its sites that report any reuse
mark: 40.42 -3.70 | Spain | 0.1 | 2024; 17.1 % among its sites that report any reuse
mark: 48.86 2.35 | France | 0.1 | 2024; 10.0 % among its sites that report any reuse
reference_value: EU average | 1.8 | 2024, 770 reporting data centres
basis: EU reporting scheme, first period 2024 - data centres reporting
term_unit: data centres
term_columns: id, label, relation, data centres
term: reuse | reported some heat reuse | measured | 67
term: none | reported none | rest |
whole: 770
precision: 0
legend_note: Rings - share of data-center energy reused as heat outside the site, national weighted averages from the EU's 2024 reporting, ten countries charted; elsewhere nothing comparable is reported. Germany requires 10 % from new sites from July 2026, rising to 20 % in 2028.
source: European Commission, COM(2026) 500 | https://data.consilium.europa.eu/doc/document/ST-13443-2026-INIT/en/pdf
source: EnEfG section 11 | https://www.gesetze-im-internet.de/enefg/__11.html
source: Meta, Odense data center | https://datacenters.atmeta.com/asset/odense-data-center-info-sheet/
stop: 0 | #ece7e1 | almost none
stop: 2 | #f3b27a
stop: 10 | #d9622b | a tenth or more
stop: 20 | #7a1f0c | a fifth
bar: reuse | #d9622b
bar: none | #9a9a9a
```

---

@LAT33.76LON-84.42 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT33.75LON-84.39,depends_on@LAT53.35LON-6.26
[ew]
conf:140
rev:0
sal:200
touched:1796083200
[/ew]

**Data Center Construction Pipeline** (Implemented - what is being built now)
src: RESEARCH.md §0i (Data Center Construction Pipeline)

Atlanta, because it is now the largest construction market in North America: **2,882 MW
under construction** in H1 2026, up **52.3 %** in a year, against an inventory of **1,803.2
MW**. More is being built there than exists - the pipeline is **160 %** of the standing stock,
in a city of hot, humid summers.
@LAT33.75LON-84.39 holds what is built; this is what will be, and it is the load the siting
choices of @LAT1.35LON103.82, @LAT39.91LON116.39 and @LAT25.2LON55.27 are being made for now.

**What is measured - CBRE, *North America Data Center Trends H1 2026* (27 August 2026).**
Across its eight primary markets, capacity under construction rose **24.8 %** in the half-year
to a record **7,481.1 MW**, against an inventory of **10,903 MW** - a pipeline of about
**69 %** of everything already built. **80.4 %** of it is already committed to tenants (74.3 %
a year earlier), and *less than 1,500 MW* of future capacity remains available; vacancy is
**1.4 %**. The legend draws the commitment as bars.

**The rings are the four markets whose construction CBRE states in its text**, sized by
megawatts under construction, the note giving inventory and the pipeline as a share of it:

- **Atlanta 2,882 MW** - 160 % of its 1,803.2 MW inventory.
- **Northern Virginia 2,420.2 MW** - up 16.5 %, *slower than last year due to land and
  permitting constraints*; 54 % of the largest inventory anywhere, 4,496.5 MW, at 0.2 % vacancy.
- **Dallas-Fort Worth, more than 765 MW**, 95 % preleased - 53 % of 1,432.8 MW; another
  **3.7 GW** of greenfield is planned but not started.
- **Hillsboro, Oregon, 170.3 MW**, more than 90 % preleased - 35 % of 491.4 MW.

The four hold **6,237.5 MW**, 83 % of the primary-market total; Chicago, Phoenix, Silicon Valley
and New York hold the rest, at most **1,243.6 MW**, which CBRE charts but does not state.

**Wider than four markets - Cushman & Wakefield, H1 2026**, held at @LAT33.75LON-84.39 and
printed here, not drawn: **37.7 GW** under construction across the Americas with **285 GW**
planned; EMEA **3.8 GW** and **14.5 GW**; Asia-Pacific **4,764 MW** and **21,691 MW**.

⚠ **Four rings, one country.** These are the markets a public text states; the empty globe
is what is unread, not what is unbuilt. Asia's and Europe's pipelines exist and are printed
above as regional totals only.

⚠ **"More than 765" is drawn as 765.** A ring cannot draw a lower bound; the note says so,
and the bars do not depend on it.

⚠ **Under construction is not delivered, and planned is not built.** CBRE's under-construction
is committed capital; Cushman & Wakefield's planned is intention, and much of it will not be
built. Neither is a forecast of energy use - that is @LAT53.35LON-6.26.

⚠ **It does not move under the slider.** One half-year's report; its trend is printed, not
drawn.

- CBRE, North America Data Center Trends H1 2026 — https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026
- CBRE, press release: demand outpaces supply despite record construction — https://www.cbre.com/press-releases/north-american-data-center-demand-continues-to-outpace-supply-despite-record-construction-activity
- CBRE, Atlanta data center market H1 2026 — https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026/atlanta-data-center-market
- CBRE, Dallas-Ft. Worth data center market H1 2026 — https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026/dallas-ft-worth-data-center-market
- Cushman & Wakefield, Americas Data Center Update H1 2026 — https://www.cushmanwakefield.com/en/insights/americas-data-center-update

```ttdb-render
id: datacenter-pipeline
label: Data Center Construction Pipeline
order: 6
status: implemented
kind: place-set
opacity: 1
unit: MW under construction
readout: markets with a stated figure
undated_note: one half-year, H1 2026 - the slider does not apply to it
mark_hint: tap a ring for that market's construction
mark_size_factor: 0.3
mark_columns: lat lon of the market, label, MW under construction, half-year, inventory and the pipeline as a share of it
mark: 33.76 -84.42 | Atlanta | 2882 | H1 2026; inventory 1,803.2 MW, so the pipeline is 160 % of it
mark: 39.04 -77.49 | Northern Virginia | 2420.2 | H1 2026; inventory 4,496.5 MW, 54 %; vacancy 0.2 %
mark: 32.78 -96.80 | Dallas-Fort Worth | 765 | H1 2026; more than 765, 95 % preleased; 53 % of 1,432.8 MW; 3.7 GW more planned
mark: 45.52 -122.99 | Hillsboro, OR | 170.3 | H1 2026; more than 90 % preleased; 35 % of 491.4 MW
basis: CBRE H1 2026, eight primary markets - 7,481.1 MW under construction
term_unit: % of primary-market construction
term_columns: id, label, relation, percent of capacity under construction
term: committed | committed to a tenant | measured | 80.4
term: open | not yet committed | rest |
whole: 100
precision: 1
legend_note: Rings - megawatts under construction in the four North American markets whose figure CBRE states in text, H1 2026; Atlanta is building more than it has. Bars - how much of the 7,481 MW being built in eight primary markets is already committed. Americas 37.7 GW under construction, 285 GW planned (Cushman & Wakefield).
source: CBRE, North America Data Center Trends H1 2026 | https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026
source: CBRE, H1 2026 press release | https://www.cbre.com/press-releases/north-american-data-center-demand-continues-to-outpace-supply-despite-record-construction-activity
source: Cushman & Wakefield, Americas Data Center Update H1 2026 | https://www.cushmanwakefield.com/en/insights/americas-data-center-update
stop: 0 | #fde0c5
stop: 250 | #f4a259
stop: 1000 | #c8553d | a gigawatt
stop: 3000 | #5c1f12
bar: committed | #c8553d
bar: open | #9a9a9a
```

---

@LAT45.46LON9.19 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,depends_on@LAT39.91LON116.39,refines@LAT53.35LON-6.26
[ew]
conf:130
rev:0
sal:190
touched:1796083200
[/ew]

**Data Center Power Purchase Agreements** (Implemented - the clean power they contract)
src: RESEARCH.md §0j (Data Center Power Purchase Agreements)

Milan, for Italy, where more data-center power purchase agreements were signed in 2025 than in
any other European country Pexapark names: **568 MW**. A power purchase agreement (PPA) is a
long contract to buy the output of a generator - usually a new wind or solar farm - and it is
how data-center operators claim clean power. @LAT39.91LON116.39 is the grid a site actually
draws from; this is what its operator buys alongside it.

**Worldwide - BloombergNEF, 19 February 2026.** Corporations announced deals for **55.9 GW** of
clean power in 2025, **10 %** down from the record set the year before, the first fall in
nearly a decade. The US hosted a record **29.5 GW**; EMEA slid 13 % to **17 GW**; Asia-Pacific
fell to **6.9 GW** from 10.7. **Meta, Amazon, Google and Microsoft were responsible for 49 %**
of all of it - the bars - and Meta and Amazon alone contracted **20.4 GW**, including
**4.7 GW** of nuclear. The buyers of clean power are now mostly the builders of data centers.

**Europe, data centers only - Pexapark, October 2025.** Data centers are about a **third** of
the European PPA market. Of roughly **19 GW** of grid-connected European data-center capacity
in 2024, **13.6 GW - 72 %** - is already contracted through PPAs; **4.3 GW** was signed in 2024
alone, up 18 %. In 2025 most were signed in **Italy (568 MW)**, **Finland (472 MW)** and
**Spain (314 MW)** - the rings - and Ireland, for which no figure is given.

**The volume is falling in Europe.** Rystad Energy counts European data-center PPAs down from
**4.2 GW in 2024 to 2.6 GW in 2025**, at 20 % of all European offtake since 2024, with Spain
leading at more than 2 GW over that longer window and Amazon alone above 3 GW since 2024.

⚠ **A contract is not a supply.** A PPA buys a generator's output, often in another place, and
is usually matched to consumption over a year rather than hour by hour; the data center still
draws from the grid at @LAT39.91LON116.39 at night and in still weather. The rings are
contracts signed, not clean electricity delivered to those sites.

⚠ **Three rings, one continent, part of a year.** Pexapark's figures were published in October,
so 2025 is partial; only three countries have a stated figure, and the US - where most PPAs are
signed - has no data-center-only figure in a readable source. An empty place means no stated
figure.

⚠ **Trackers disagree.** Pexapark, Rystad and BloombergNEF count different deals over different
windows - Spain is 314 MW in one and more than 2 GW in another - and are never summed here.
conf 130 is for that and for the partial year.

⚠ **It does not move under the slider.** Contracts signed in one year; the trend is printed,
not drawn.

- BloombergNEF, Corporate clean energy buying fell in 2025 — https://about.bnef.com/insights/clean-energy/corporate-clean-energy-buying-fell-in-2025-after-nearly-a-decade-of-growth/
- Pexapark, A data center tale: the hunger for PPAs — https://pexapark.com/blog/a-data-center-tale-the-hunger-for-ppas/
- Rystad Energy, European data center PPAs fall even as capacity buildout accelerates — https://www.rystadenergy.com/insights/european-data-center-ppas-fall-even-as-capacity-buildout-accelerates

```ttdb-render
id: datacenter-ppa
label: Data Center Power Purchase Agreements
order: 7
status: implemented
kind: place-set
opacity: 1
unit: MW of data-center PPAs signed
readout: countries with a stated figure
undated_note: contracts signed in 2025 - the slider does not apply to them
mark_hint: tap a ring for that country's contracts
mark_size_factor: 0.5
mark_columns: lat lon of a national hub, label, MW of data-center PPAs signed, year and source
mark: 45.46 9.19 | Italy | 568 | 2025 to October, Pexapark
mark: 60.17 24.94 | Finland | 472 | 2025 to October, Pexapark
mark: 40.42 -3.70 | Spain | 314 | 2025 to October, Pexapark; Rystad counts more than 2 GW since 2024
basis: BloombergNEF, corporate clean-power deals 2025, 55.9 GW
term_unit: % of corporate clean-power deals
term_columns: id, label, relation, percent of global corporate clean PPA volume
term: tech | Meta, Amazon, Google and Microsoft | measured | 49
term: others | every other corporate buyer | rest |
whole: 100
precision: 0
legend_note: Rings - data-center PPAs signed in 2025 in the three European countries Pexapark names with a figure. Bars - share of the world's 55.9 GW of corporate clean-power deals in 2025 signed by four tech companies (BloombergNEF). A PPA is a contract, not a supply.
source: BloombergNEF, corporate clean energy buying 2025 | https://about.bnef.com/insights/clean-energy/corporate-clean-energy-buying-fell-in-2025-after-nearly-a-decade-of-growth/
source: Pexapark, data-center PPAs | https://pexapark.com/blog/a-data-center-tale-the-hunger-for-ppas/
source: Rystad Energy, European data-center PPAs | https://www.rystadenergy.com/insights/european-data-center-ppas-fall-even-as-capacity-buildout-accelerates
stop: 0 | #e4f2dc
stop: 200 | #9fd18a
stop: 500 | #3f9a4a | half a gigawatt
stop: 1000 | #14532d
bar: tech | #3f9a4a
bar: others | #9a9a9a
```

---

@LAT38.85LON-77.31 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT39.04LON-77.49,depends_on@LAT53.35LON-6.26
[ew]
conf:120
rev:0
sal:200
touched:1796083200
[/ew]

**Data Center Backup Generator Emissions** (Implemented - the diesel kept for outages)
src: RESEARCH.md §0k (Data Center Backup Generator Emissions)

Fairfax City, Virginia, because a model puts the heaviest health cost of Virginia's data-center
backup generators there - **$99.5 per household a year** - though it hosts few of them.
Loudoun County, where the generators are, comes **tenth**, behind three Maryland counties:
generator exhaust is carried downwind. Every other layer here is about the electricity a
data center draws; this is the fuel it burns on its own site when the grid fails or for tests.

**What is permitted - JLARC, *Data Centers in Virginia*, December 2024.** Nearly all Virginia
data centers back up with **diesel generators**: about **8,000** permitted statewide, **54** per
site on average, typically **1 to 3 MW** each, nearly all **Tier 2**, permitted to run only in
emergencies and for maintenance testing; only one data center uses cleaner Tier 4 units. In
**2023 actual emissions were 7 %** of what permits allowed, mostly from testing - the bars.
Data centers make up **less than 4 %** of Northern Virginia's nitrogen oxides, but their
generator NOx has **more than doubled since 2015**. In a worst case - a prolonged outage with
every Northern Virginia data center at its permitted maximum - they would emit **over 9,000
tons of nitrogen oxides**, about **half** of what all sources in the region typically emit
in a year.

**What it costs - Han, Wu, Li, Wierman and Ren, *The Unpaid Toll* (arXiv 2412.06288, v4, June
2026).** Permits allowed about **13,000 short tons of NOx**, 1,400 of VOCs, 50 of SO2 and 600 of
PM2.5 a year at the end of 2024. At **10 %** of permitted levels - their reference case - the
generators could contribute about **14,000 asthma symptom cases** and **13-19 deaths** a year, an
annual public health cost of **$220-300 million** across the US; at full permitted levels,
**$2.2-3.0 billion**. The rings are their ten counties with the highest cost per household in
that reference case, coloured by dollars with the model's range in each note.

⚠ **A model, at an assumed run time.** The rings are the paper's modelled costs at 10 % of
permitted emissions, not measured exposure; the cost scales roughly with the share assumed,
and JLARC's measured 2023 share was 7 %. The paper is a preprint. conf 120 is for that.

⚠ **Virginia only.** The paper models Virginia's generators because their permits are public;
generators at data centers elsewhere - Quincy, Washington, which the paper cites, among them -
are not drawn. Ten counties are its top ten, not all affected counties.

⚠ **The risk is the unused permission.** 93 % of permitted emissions went unused in 2023; the
headroom is what a long regional outage would spend, all at once, in one airshed.

⚠ **It does not move under the slider.** One permit year and one model; the worst case is
printed, not drawn.

- JLARC, Data Centers in Virginia, Report 598 (2024) — https://jlarc.virginia.gov/pdfs/reports/Rpt598.pdf
- Han et al., The Unpaid Toll: public health impact of data centers — https://arxiv.org/abs/2412.06288
- Virginia DEQ, Issued air permits for data centers — https://www.deq.virginia.gov/permits/air/issued-air-permits-for-data-centers

```ttdb-render
id: datacenter-generators
label: Data Center Backup Generator Emissions
order: 8
status: implemented
kind: place-set
opacity: 1
unit: $ per household a year
readout: counties in the model's top ten
undated_note: one permit year, 2024, and one model - the slider does not apply to them
mark_hint: tap a ring for that county's modelled cost
mark_columns: lat lon of the county, label, modelled health cost per household per year in dollars at 10 % of permitted emissions, case and range
mark: 38.85 -77.31 | Fairfax City, VA | 99.5 | reference case; range 85.8-113.1
mark: 38.88 -77.17 | Falls Church, VA | 58.3 | reference case; range 46.6-69.9
mark: 39.14 -77.20 | Montgomery, MD | 46.9 | reference case; range 40.9-53.0
mark: 39.47 -77.40 | Frederick, MD | 44.1 | reference case; range 37.6-50.6
mark: 39.56 -77.02 | Carroll, MD | 41.0 | reference case; range 35.0-46.9
mark: 38.75 -77.48 | Manassas City, VA | 37.2 | reference case; range 32.1-42.3
mark: 38.81 -77.24 | Fairfax County, VA | 36.4 | reference case; range 31.9-40.9
mark: 38.78 -77.45 | Manassas Park, VA | 35.4 | reference case; range 29.9-40.8
mark: 38.74 -77.81 | Fauquier, VA | 29.8 | reference case; range 25.3-34.4
mark: 39.09 -77.64 | Loudoun, VA | 29.6 | reference case; range 25.9-33.4
basis: JLARC 2024 - Virginia data-center generator emissions in 2023, share of permitted
term_unit: % of permitted emissions
term_columns: id, label, relation, percent of permitted emissions
term: used | emitted in 2023 | measured | 7
term: headroom | permitted but unused | rest |
whole: 100
precision: 0
legend_note: Rings - modelled health cost per household a year from Virginia data centers' backup generators at 10 % of permitted emissions, the ten highest counties (Han et al.); Loudoun, the host, is tenth. Bars - 2023 actual emissions as a share of permitted (JLARC). Worst case over 9,000 tons of NOx.
source: JLARC, Data Centers in Virginia (2024) | https://jlarc.virginia.gov/pdfs/reports/Rpt598.pdf
source: Han et al., The Unpaid Toll | https://arxiv.org/abs/2412.06288
source: Virginia DEQ, data center air permits | https://www.deq.virginia.gov/permits/air/issued-air-permits-for-data-centers
stop: 0 | #f2e6f2
stop: 25 | #c994c7
stop: 50 | #9b3d8f | fifty dollars
stop: 100 | #4a0d45
bar: used | #9b3d8f
bar: headroom | #9a9a9a
```

---

@LAT39.09LON-77.64 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT39.04LON-77.49,depends_on@LAT33.76LON-84.42
[ew]
conf:110
rev:0
sal:190
touched:1796083200
[/ew]

**Data Center Land Use** (Implemented - the ground they cover, in 2° cells)
src: RESEARCH.md §0l (Data Center Land Use)

Loudoun County, Virginia, because it is the one place whose government publishes its data
centers' floor space by stage: **58.3 million square feet built or under construction** in 245
buildings, **33.8 million** more approved but not yet permitted, and **21 million** in the
legislative process (county dashboard, as of 1 September 2026) - the bars. What is approved and
proposed is **94 %** as much again as what stands. In November 2026 the Board of Supervisors
paused action on legislative data-center applications for up to 12 months.

**What is measured on the globe.** The area of every OpenStreetMap feature tagged
`telecom=data_center` that is mapped as an outline - closed ways and multipolygons - in the
snapshot of **1 December 2026**: **3,762 outlines** measured on an equal-area plane, summed by
the south-west corner of their 2° cell into **400 occupied cells**, **7,169 hectares** in all,
about **72 km2**. An outline whose centre lies inside a larger data-center outline is left out,
so a campus mapped as a site and as its buildings counts once; 219 were. `tools/osm_datacenter_land.mjs`
re-runs it. This is the store's own arithmetic on a public database, so it is
`provenance: computed` and carries its method, under the rule at @LAT51.68LON0.2.

The largest cells are where the newest campuses are: **Abu Dhabi 716.8 ha**, almost all of it one
outline OSM names *Stargate UAE Abu Dhabi* at **704 ha**; **Northern Virginia 639.3**; the cell
around Clarksville and Gallatin, Tennessee, **439.9**, where Google's Montgomery campus is drawn at
247 ha and Meta's Gallatin at 158; and central Finland **329.1**, mostly one construction site.
The ten largest cells hold **43.7 %** of the area; the median outline is **0.61 ha**.

⚠ **This is what OpenStreetMap has outlined, not what exists.** Virginia alone has about **7,200
acres - roughly 2,900 ha** - of data-center land on some 150 sites by JLARC's 2024 count, while the
Northern Virginia cell here holds 639 ha. Most mapped data centers are points with no outline
(@LAT39.04LON-77.49 counts 4,889); they have no area here. An empty cell means *nothing outlined*.

⚠ **An outline is whatever a mapper drew.** Some are parcels with their fields and car parks,
some are building footprints, some are construction sites not yet built; OSM's tags do not say
which consistently. A planned campus drawn early counts as land already.

⚠ **Floor space is not land.** The bars are Loudoun's building square footage - multi-storey
floor area - and the cells are ground area; they are never compared.

⚠ **Licence: these cells are ODbL, not MIT**, like @LAT39.04LON-77.49's: © OpenStreetMap
contributors, Open Database License 1.0. LICENSE says which part is which.

⚠ **It does not move under the slider.** A dated snapshot and one dashboard.

- OpenStreetMap copyright and licence — https://www.openstreetmap.org/copyright
- The tag measured, telecom=data_center — https://wiki.openstreetmap.org/wiki/Tag:telecom%3Ddata_center
- Loudoun County, Data Center Dashboard — https://www.loudoun.gov/6439/Data-Centers-Data-Center-Dashboard
- Loudoun County, Board pauses legislative data-center applications — https://www.loudoun.gov/CivicAlerts.aspx?AID=10993
- JLARC, Data Centers in Virginia, Report 598 (2024) — https://jlarc.virginia.gov/pdfs/reports/Rpt598.pdf

```ttdb-render
id: datacenter-land
label: Data Center Land Use
order: 9
status: implemented
kind: cell-field
opacity: 0.85
unit: ha outlined
readout: hectares outlined
undated_note: a dated snapshot of OpenStreetMap and one county dashboard - the slider does not apply to them
legend_note: Area of OpenStreetMap data-center outlines per 2-degree cell; most mapped sites are points with no outline, so this is far below the real total - Virginia alone has about 2,900 ha. Bars - Loudoun County floor space by stage, a different quantity. Cells (c) OpenStreetMap contributors, ODbL.
provenance: computed
method: this store's own measurement of OpenStreetMap features tagged telecom=data_center mapped as closed ways or multipolygons, area on a local equal-area plane, an outline whose centre lies inside a larger one left out, summed in hectares by the south-west corner of its 2-degree cell, from the Overpass snapshot named below.
recompute: node tools/osm_datacenter_land.mjs
licence: ODbL 1.0, (c) OpenStreetMap contributors - the cell lines only
snapshot: 2026-12-01
sites: 3762
cell_size: 2
source: OpenStreetMap, telecom=data_center | https://wiki.openstreetmap.org/wiki/Tag:telecom%3Ddata_center
source: Loudoun County, Data Center Dashboard | https://www.loudoun.gov/6439/Data-Centers-Data-Center-Dashboard
source: JLARC, Data Centers in Virginia (2024) | https://jlarc.virginia.gov/pdfs/reports/Rpt598.pdf
basis: Loudoun County data-center floor space, as of 1 September 2026
term_unit: million sq ft of floor space
term_columns: id, label, relation, million square feet
term: built | built or under construction | measured | 58.3
term: approved | approved, not yet permitted | measured | 33.8
term: proposed | in the legislative process | measured | 21
whole: 113.1
precision: 1
stop: 0 | #efe9da
stop: 1 | #d9c89e | a hectare
stop: 10 | #b08a4a | ten hectares
stop: 100 | #7a4f1e | a square kilometre
stop: 500 | #3d2408
bar: built | #7a4f1e
bar: approved | #b08a4a
bar: proposed | #d9c89e
cell: 24 54 | 716.8
cell: 38 -78 | 639.3
cell: 36 -88 | 439.9
cell: 64 26 | 329.1
cell: 32 -98 | 252.7
cell: 40 -76 | 170.1
cell: 40 -88 | 168.4
cell: 40 -84 | 151.1
cell: 28 -100 | 132.8
cell: 52 4 | 129.8
cell: 40 112 | 127.2
cell: 38 -84 | 112.5
cell: 34 -86 | 111.6
cell: 44 -120 | 110.8
cell: 50 -2 | 106.3
cell: 50 2 | 100.5
cell: 52 -8 | 90.6
cell: 2 100 | 89.5
cell: 48 2 | 88.7
cell: 32 -84 | 83.9
cell: 40 -94 | 80.1
cell: 32 -82 | 79.6
cell: -24 -44 | 74.8
cell: 32 -112 | 72.3
cell: 32 -86 | 71.8
cell: 52 6 | 65.4
cell: 20 -102 | 65.1
cell: 44 -122 | 64.8
cell: -24 -48 | 64.3
cell: 32 -102 | 59
cell: 40 -98 | 49
cell: 50 8 | 48.5
cell: 36 -78 | 48
cell: 36 -122 | 47.8
cell: 54 8 | 47.8
cell: 44 -124 | 44.9
cell: 0 102 | 41.4
cell: 46 -120 | 40.9
cell: 34 -88 | 38.2
cell: 40 -90 | 37.7
cell: -34 150 | 37
cell: 32 -100 | 36.4
cell: 34 -82 | 36.4
cell: 46 -122 | 35.9
cell: 40 -96 | 34.7
cell: 22 112 | 34.4
cell: -38 144 | 33.8
cell: 32 -114 | 31.5
cell: 34 -108 | 31.2
cell: 36 -116 | 31
cell: 54 36 | 30.7
cell: 40 -106 | 30.4
cell: 38 -96 | 29.4
cell: 46 -124 | 29.2
cell: 38 -120 | 28.8
cell: -34 -72 | 28.2
cell: 26 106 | 25.2
cell: 42 -88 | 24.7
cell: 40 -114 | 24.3
cell: 50 -4 | 24.2
cell: 34 -92 | 23.9
cell: 36 112 | 23.9
cell: 30 -104 | 23.4
cell: 60 24 | 23.2
cell: 42 -80 | 23
cell: 38 -86 | 22.3
cell: 30 -98 | 21.6
cell: 52 -2 | 21.4
cell: 38 -106 | 19.7
cell: 62 -24 | 18.7
cell: 60 16 | 18.5
cell: 32 -92 | 18
cell: 30 114 | 17.5
cell: 50 12 | 17.5
cell: 36 -80 | 17.1
cell: 42 -2 | 16.3
cell: 48 0 | 16.2
cell: 60 26 | 15.4
cell: 32 118 | 15.3
cell: -26 28 | 15
cell: 22 114 | 14.8
cell: 50 74 | 14.8
cell: 40 -4 | 14.4
cell: -8 106 | 14
cell: 48 -104 | 13.3
cell: 52 12 | 13.3
cell: -28 28 | 13
cell: 18 -100 | 13
cell: 48 8 | 13
cell: 48 10 | 12.5
cell: 40 -82 | 12.3
cell: 44 -94 | 12.3
cell: 44 -74 | 12.3
cell: 28 120 | 12.2
cell: 40 -2 | 11.6
cell: 50 4 | 11.6
cell: 52 20 | 11.5
cell: 12 80 | 11.3
cell: -38 174 | 11.2
cell: 36 120 | 11
cell: 40 -74 | 11
cell: 44 8 | 10.9
cell: 34 138 | 10.5
cell: 58 30 | 10.2
cell: 34 112 | 9.9
cell: 38 102 | 9.5
cell: 50 10 | 9.5
cell: 28 -96 | 8.8
cell: 56 34 | 8.8
cell: 64 22 | 8.8
cell: 34 116 | 8.7
cell: 52 -4 | 8.5
cell: 54 10 | 8.4
cell: 24 120 | 8.1
cell: 56 40 | 8
cell: 50 0 | 7.8
cell: 30 118 | 7.6
cell: 34 134 | 7.6
cell: 42 -82 | 7.5
cell: 38 -10 | 7.3
cell: 58 16 | 7.3
cell: 38 -80 | 7.2
cell: 52 10 | 7.2
cell: 46 -72 | 7.1
cell: 34 128 | 7
cell: 48 6 | 6.9
cell: 40 2 | 6.8
cell: 44 -76 | 6.8
cell: -36 148 | 6.6
cell: 34 114 | 6.6
cell: 36 126 | 6.6
cell: 32 -88 | 6.4
cell: 42 -118 | 6.4
cell: 24 -102 | 6.2
cell: 38 -122 | 6.2
cell: 58 10 | 5.9
cell: 54 12 | 5.7
cell: 26 34 | 5.6
cell: 38 108 | 5.6
cell: 34 118 | 5.5
cell: 42 140 | 5.5
cell: 34 140 | 5.3
cell: 48 16 | 5.2
cell: 54 -2 | 5.2
cell: 12 -90 | 5.1
cell: 22 108 | 5.1
cell: 34 -80 | 5.1
cell: 40 28 | 5
cell: 40 -112 | 4.9
cell: 32 110 | 4.8
cell: 46 8 | 4.8
cell: 24 90 | 4.7
cell: 38 116 | 4.7
cell: 44 16 | 4.6
cell: 30 -96 | 4.4
cell: 46 18 | 4.3
cell: 54 -4 | 4.3
cell: 36 -96 | 4.1
cell: 50 -10 | 4.1
cell: 50 -112 | 4
cell: 32 -120 | 3.8
cell: 40 12 | 3.8
cell: 42 -4 | 3.8
cell: 40 -78 | 3.6
cell: -34 18 | 3.5
cell: 18 72 | 3.5
cell: 36 -124 | 3.5
cell: 42 4 | 3.5
cell: 56 36 | 3.5
cell: 26 50 | 3.3
cell: 40 -100 | 3.3
cell: 42 -72 | 3.3
cell: 44 -2 | 3.2
cell: 50 14 | 3.1
cell: 44 4 | 3
cell: 12 100 | 2.9
cell: 38 -76 | 2.9
cell: 60 14 | 2.9
cell: 14 120 | 2.8
cell: 42 -98 | 2.8
cell: 42 2 | 2.8
cell: 56 8 | 2.8
cell: 50 6 | 2.7
cell: 4 -76 | 2.6
cell: 32 -118 | 2.6
cell: -36 150 | 2.5
cell: -28 26 | 2.5
cell: 32 34 | 2.5
cell: 34 -120 | 2.5
cell: 50 -114 | 2.5
cell: 12 76 | 2.3
cell: 26 112 | 2.3
cell: 46 -2 | 2.3
cell: -4 -40 | 2.2
cell: 44 6 | 2.2
cell: -36 -60 | 2.1
cell: 44 10 | 2.1
cell: 10 106 | 2
cell: 38 -124 | 2
cell: 38 32 | 2
cell: 40 116 | 2
cell: 62 6 | 1.9
cell: 42 -84 | 1.8
cell: 46 6 | 1.8
cell: 30 102 | 1.7
cell: 36 -10 | 1.7
cell: 36 110 | 1.7
cell: 52 8 | 1.7
cell: 8 -86 | 1.6
cell: 32 130 | 1.5
cell: 50 -122 | 1.4
cell: 56 100 | 1.4
cell: 24 -82 | 1.3
cell: 28 -82 | 1.3
cell: 32 -8 | 1.3
cell: 44 2 | 1.3
cell: 60 10 | 1.3
cell: 8 -84 | 1.2
cell: 20 104 | 1.2
cell: 30 34 | 1.2
cell: 38 -92 | 1.2
cell: 40 26 | 1.2
cell: -36 18 | 1.1
cell: 18 110 | 1.1
cell: 26 -82 | 1.1
cell: 42 0 | 1.1
cell: 46 -100 | 1.1
cell: 48 -2 | 1.1
cell: 4 -2 | 1
cell: 8 -64 | 1
cell: 16 102 | 1
cell: 30 104 | 1
cell: 34 -96 | 1
cell: 42 -78 | 1
cell: 46 4 | 1
cell: -38 -58 | 0.9
cell: -36 138 | 0.9
cell: -32 114 | 0.9
cell: -8 38 | 0.9
cell: 20 -104 | 0.9
cell: 26 -84 | 0.9
cell: 32 -80 | 0.9
cell: 38 -88 | 0.9
cell: 42 -86 | 0.9
cell: 52 26 | 0.9
cell: 54 -6 | 0.9
cell: 64 -22 | 0.9
cell: 36 -90 | 0.8
cell: 36 102 | 0.8
cell: 44 20 | 0.8
cell: 50 -6 | 0.8
cell: -36 -56 | 0.7
cell: -28 152 | 0.7
cell: 30 130 | 0.7
cell: 42 6 | 0.7
cell: 44 -72 | 0.7
cell: 46 0 | 0.7
cell: 54 48 | 0.7
cell: 58 18 | 0.7
cell: 58 24 | 0.7
cell: -14 -78 | 0.6
cell: -4 -80 | 0.6
cell: 28 -84 | 0.6
cell: 32 -108 | 0.6
cell: 42 -90 | 0.6
cell: 44 -90 | 0.6
cell: 44 -80 | 0.6
cell: 48 4 | 0.6
cell: 48 12 | 0.6
cell: 60 30 | 0.6
cell: -34 -70 | 0.5
cell: -24 -50 | 0.5
cell: -16 -48 | 0.5
cell: 10 -68 | 0.5
cell: 12 -70 | 0.5
cell: 16 80 | 0.5
cell: 28 104 | 0.5
cell: 28 106 | 0.5
cell: 36 22 | 0.5
cell: 40 -92 | 0.5
cell: 40 44 | 0.5
cell: 42 -70 | 0.5
cell: 42 -10 | 0.5
cell: 44 -68 | 0.5
cell: 46 -118 | 0.5
cell: 50 30 | 0.5
cell: -44 172 | 0.4
cell: -34 114 | 0.4
cell: -4 -82 | 0.4
cell: 20 110 | 0.4
cell: 30 120 | 0.4
cell: 34 132 | 0.4
cell: 36 44 | 0.4
cell: 38 -94 | 0.4
cell: 38 -2 | 0.4
cell: 40 48 | 0.4
cell: 42 10 | 0.4
cell: 46 14 | 0.4
cell: 50 -116 | 0.4
cell: 54 -8 | 0.4
cell: 54 38 | 0.4
cell: 0 32 | 0.3
cell: 4 -4 | 0.3
cell: 24 46 | 0.3
cell: 30 -82 | 0.3
cell: 32 48 | 0.3
cell: 34 -106 | 0.3
cell: 34 -94 | 0.3
cell: 40 -10 | 0.3
cell: 40 -8 | 0.3
cell: 42 130 | 0.3
cell: 46 -94 | 0.3
cell: 48 -98 | 0.3
cell: 56 42 | 0.3
cell: -42 146 | 0.2
cell: -32 30 | 0.2
cell: -24 -52 | 0.2
cell: -22 56 | 0.2
cell: 6 80 | 0.2
cell: 18 -68 | 0.2
cell: 22 120 | 0.2
cell: 28 -112 | 0.2
cell: 36 -84 | 0.2
cell: 40 -80 | 0.2
cell: 42 -112 | 0.2
cell: 42 22 | 0.2
cell: 46 -98 | 0.2
cell: 46 2 | 0.2
cell: 46 16 | 0.2
cell: 48 -124 | 0.2
cell: 48 14 | 0.2
cell: 50 -108 | 0.2
cell: 50 16 | 0.2
cell: 52 0 | 0.2
cell: 52 22 | 0.2
cell: 54 82 | 0.2
cell: 56 10 | 0.2
cell: 56 12 | 0.2
cell: 58 14 | 0.2
cell: -44 146 | 0.1
cell: -38 146 | 0.1
cell: -34 -64 | 0.1
cell: -34 -62 | 0.1
cell: -32 -66 | 0.1
cell: -30 26 | 0.1
cell: -28 -50 | 0.1
cell: -26 -50 | 0.1
cell: -24 -46 | 0.1
cell: -22 -44 | 0.1
cell: -22 -42 | 0.1
cell: -20 -44 | 0.1
cell: -20 146 | 0.1
cell: -14 130 | 0.1
cell: -8 146 | 0.1
cell: -4 -60 | 0.1
cell: 8 -80 | 0.1
cell: 8 -76 | 0.1
cell: 10 -86 | 0.1
cell: 10 -74 | 0.1
cell: 20 -90 | 0.1
cell: 26 116 | 0.1
cell: 26 126 | 0.1
cell: 30 -112 | 0.1
cell: 30 -108 | 0.1
cell: 30 -86 | 0.1
cell: 32 70 | 0.1
cell: 32 132 | 0.1
cell: 34 -84 | 0.1
cell: 34 108 | 0.1
cell: 36 -4 | 0.1
cell: 38 -100 | 0.1
cell: 38 18 | 0.1
cell: 38 22 | 0.1
cell: 38 44 | 0.1
cell: 40 -110 | 0.1
cell: 40 14 | 0.1
cell: 40 20 | 0.1
cell: 42 -74 | 0.1
cell: 42 112 | 0.1
cell: 44 -106 | 0.1
cell: 44 14 | 0.1
cell: 46 -106 | 0.1
cell: 46 -68 | 0.1
cell: 46 -64 | 0.1
cell: 46 10 | 0.1
cell: 46 12 | 0.1
cell: 46 50 | 0.1
cell: 46 122 | 0.1
cell: 46 142 | 0.1
cell: 48 72 | 0.1
cell: 50 18 | 0.1
cell: 50 20 | 0.1
cell: 50 38 | 0.1
cell: 52 16 | 0.1
cell: 54 24 | 0.1
cell: 56 14 | 0.1
cell: 56 50 | 0.1
cell: 56 60 | 0.1
cell: 60 22 | 0.1
cell: 64 20 | 0.1
```

---

@LAT50.11LON8.68 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT39.09LON-77.64,depends_on@LAT38.85LON-77.31
[ew]
conf:120
rev:0
sal:160
touched:1796083200
[/ew]

**Data Center Noise** (Implemented - the limits on the hum next door)
src: RESEARCH.md §0m (Data Center Noise)

Frankfurt, because Germany's general rule is the strictest night limit with a verified number
here: plant noise reaching a general residential area may not exceed **40 dB(A) at night**
(TA Lärm), the same as the World Health Organization's night target. A data center runs all
night - fans, chillers and transformers do not stop - so for its neighbours the night limit is
the one that matters, and the rings are the limits a data center must meet at a home.

**The four limits this store could read**, in dB(A) at the residential receiver, night where
the rule sets one:

- **Germany 40** - TA Lärm, general residential areas, 22:00-6:00; **35** in purely residential
  areas; 55 and 50 by day. A federal rule for all plants, not one written for data centers.
- **Chandler, Arizona, 44** - *required to meet and not add to 44 decibel level*, with
  monitoring during and after construction, as Prince William County's staff reported it in
  2024; the weighting is not stated.
- **Prince William County, Virginia, 47** - the residential night limit in the county staff's
  proposed noise table of January 2025, with 52 by day and, for the low end dBA misses, **65 and
  60 dB(C)**. The Board accepted dB(C) measurement in March 2025 and voted on an ordinance in
  October 2025 whose adopted text this record has not read - so this ring is a proposal.
- **Loudoun County, Virginia, 55** - *for residential properties, the maximum allowable sound
  level at the property line is 55 dBA*; no night limit is stated, and the county says it has
  no rule specific to tonal or low-frequency noise yet, with amendments expected in 2027.

**The tick is the WHO's night target**: an outdoor Lnight of **40 dB**, with **55** as an
interim target only for places that cannot reach 40 soon (Night Noise Guidelines for Europe,
2009). Loudoun's limit sits at the interim, Germany's at the target.

**Why dB(A) is the wrong ruler.** Both Virginia counties say so in their own documents:
Loudoun that dBA measurements *generally do not capture low frequency noise or the discomfort
caused by steady tonal sounds* - the persistent hum - and Prince William's consultants that the
A-weighted scale *doesn't effectively address the low-frequency noise generated by data
centers*, which is why dB(C) limits are appearing. A ring in dB(A) can be met while the hum is
still heard indoors.

⚠ **Limits, not measurements.** No public measured noise level around data centers was found
that this store could read; the rings are what is allowed, not what neighbours hear.

⚠ **Four places, three statuses.** One federal rule, one county rule in force, one county
proposal, one city requirement reported second-hand. They are not comparable to a decibel,
and conf 120 is for that.

⚠ **Noise is not a climate quantity.** It is here because it decides where data centers can
be built - next to homes or not - and so where the cooling, water and power of the other
layers end up.

⚠ **It does not move under the slider.** Rules in force or proposed in 2024-2026.

- Loudoun County, Data Centers: Noise and Air Quality — https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality
- Prince William County, noise ordinance update presentation, January 2025 — https://pwcva.gov/assets/2025-01/Noise%20Ordinance%20update%20Presentation%20%20JMT.DCOAG%20%201.8.25.pdf
- Prince William County, peer communities review incl. Chandler, 2024 — https://pwcva.gov/assets/2024-12/JMT%20Presentation%20Slides%20v2%20for%209.11.24%201.pdf
- Berlin Senate, Immissionsrichtwerte für Gewerbelärm (TA Lärm) — https://www.berlin.de/umwelt/themen/laerm/artikel.256029.php
- WHO Europe, Night noise guidelines for Europe (2009) — https://www.who.int/europe/publications/i/item/9789289041737

```ttdb-render
id: datacenter-noise
label: Data Center Noise
order: 10
status: implemented
kind: place-set
opacity: 1
unit: dB(A) at a home
readout: WHO night target
undated_note: rules in force or proposed, 2024-2026 - the slider does not apply to them
mark_hint: tap a ring for that place's limit
mark_columns: lat lon of the jurisdiction, label, residential limit in dB(A), night where set, status and source
mark: 50.11 8.68 | Germany | 40 | night, general residential, TA Lärm; 35 in purely residential areas; in force
mark: 33.31 -111.84 | Chandler, AZ | 44 | as reported by Prince William County staff, 2024; weighting not stated
mark: 38.80 -77.62 | Prince William County, VA | 47 | night, residential; proposed January 2025, adopted text not read
mark: 39.09 -77.64 | Loudoun County, VA | 55 | residential property line, any hour; in force; no tonal rule yet
reference_value: WHO night target | 40 | Lnight outside, 2009; interim target 55
legend_note: Rings - the noise a data center may make at a home, night where a limit is set, lower is stricter. Tick - the WHO night target. dB(A) under-weights the low hum data centers make, so dB(C) limits are appearing. Limits, not measurements.
source: Loudoun County, Noise and Air Quality | https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality
source: Prince William County, noise ordinance update | https://pwcva.gov/assets/2025-01/Noise%20Ordinance%20update%20Presentation%20%20JMT.DCOAG%20%201.8.25.pdf
source: WHO Europe, Night noise guidelines | https://www.who.int/europe/publications/i/item/9789289041737
stop: 35 | #1a7a5e | strict
stop: 40 | #7fc4a0
stop: 45 | #f1d98a
stop: 50 | #e8964a | loose
stop: 55 | #b8401f
```

---

@LAT19.08LON72.88 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT33.75LON-84.39,depends_on@LAT33.76LON-84.42
[ew]
conf:160
rev:0
sal:180
touched:1796083200
[/ew]

**Data Center E-Waste** (Implemented - where the servers go)
src: RESEARCH.md §0n (Data Center E-Waste)

Mumbai, because India is where the gap is widest: it generated **4,137 million kg** of e-waste
in 2022 and documented **59.6 million kg** of it as formally collected and recycled - **1.4 %**.
Mumbai is also one of the capacity markets at @LAT33.75LON-84.39, about 670 MW. Every server,
switch and storage array in the other layers is retired within years; this layer is what
happens to it, country by country, as far as anyone documents.

**What is measured - the Global E-waste Monitor 2024 (UNITAR and ITU).** The world generated a
record **62 billion kg** of e-waste in 2022, **7.8 kg** per person, and only **22.3 %** was
documented as formally collected and recycled - the tick. It contained **31 billion kg of
metals**, 17 of plastics and 14 of other materials - the bars. Servers, routers and data storage
are their own category in the Monitor's classification, *professional IT equipment*, but the
country table does not separate them, so the rings are all e-waste: the system a retired data
center's hardware enters.

**The rings are 24 countries' documented collection rates**, this store's division of the
table's *documented formally collected* by *generated*: **Finland 75.9 %**, Norway 73.9,
Sweden 68.4, Ireland 65.4, Denmark 60.3, France 59.6, the Netherlands 59.0, the **United
States 56.4**, Germany 54.1, Australia 50.2, Korea 47.6, Spain 42.3, Italy 41.1, the United
Kingdom 30.4, Japan 23.3, **China 16.2**, Canada 12.7, South Africa 4.3, Thailand 3.9, Mexico
3.5, Brazil and Chile 3.2, the UAE 3.0 and **India 1.4**. The table gives **no documented
figure at all** for Singapore, Malaysia, Saudi Arabia or Indonesia - data-center hubs with no
ring, which is itself the finding. `tools/ewaste_rates.mjs` re-runs the division.

**What AI adds - Wang, Zhang, Tzachor and Chen, *Nature Computational Science* (2024).** Their
material-flow model puts the e-waste from generative AI at a total of **1.2-5.0 million tonnes
over 2020-2030**, intensified by *rapid server turnover for operational cost savings* and by
restrictions on chip imports, and finds circular-economy measures could cut it by **16-86 %**.
Even the top of that range is a small part of 62 billion kg a year - the problem is not the
mass but that it lands in systems that document a fifth of what they receive.

⚠ **All e-waste, not servers.** The rates are national systems' performance across every
category; enterprise IT can go to dedicated recyclers and refurbishers outside household
schemes, and may do better or worse than its country's rate.

⚠ **Documented, not actual.** *Not documented* is not *not recycled*: much is handled
informally or exported. And a country's e-waste is not its own data centers' - hardware is
retired where it is used, but may be shipped anywhere.

⚠ **Computed from a transcription.** Each rate is one transcribed number over another; conf 160
is for the category gap above, not the arithmetic.

⚠ **It does not move under the slider.** One year, 2022; the AI projection is printed, not drawn.

- Global E-waste Monitor 2024 (full report, country annex) — https://ewastemonitor.info/wp-content/uploads/2024/12/GEM_2024_EN_11_NOV-web.pdf
- Global E-waste Monitor 2024, executive summary — https://ewastemonitor.info/wp-content/uploads/2024/03/GEM_2024_18-03_web_executive-Summery.pdf
- ITU, The Global E-waste Monitor 2024 — https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx
- Wang et al., E-waste challenges of generative artificial intelligence (2024) — https://www.nature.com/articles/s43588-024-00712-6

```ttdb-render
id: datacenter-ewaste
label: Data Center E-Waste
order: 11
status: implemented
kind: place-set
opacity: 1
unit: % documented as recycled
readout: world
undated_note: one year, 2022 - the slider does not apply to it
mark_hint: tap a ring for that country's e-waste
mark_columns: lat lon of a national hub, label, percent of e-waste documented as formally collected and recycled, year and the two transcribed amounts
provenance: computed
method: this store's division of each country's documented formal collection and recycling by its e-waste generated, both in million kg for 2022 as transcribed from the Global E-waste Monitor 2024 country annex; countries the annex marks N/A are left out.
recompute: node tools/ewaste_rates.mjs
mark: 39.04 -77.49 | United States | 56.4 | 2022; 4,052.8 of 7,188 million kg documented
mark: 39.91 116.39 | China | 16.2 | 2022; 1,951.7 of 12,066 million kg documented
mark: 19.08 72.88 | India | 1.4 | 2022; 59.6 of 4,137 million kg documented
mark: 35.68 139.69 | Japan | 23.3 | 2022; 613.4 of 2,638 million kg documented
mark: -23.55 -46.63 | Brazil | 3.2 | 2022; 79 of 2,443 million kg documented
mark: 50.11 8.68 | Germany | 54.1 | 2022; 956.6 of 1,767 million kg documented
mark: 51.51 -0.13 | United Kingdom | 30.4 | 2022; 501.9 of 1,652 million kg documented
mark: 20.59 -100.39 | Mexico | 3.5 | 2022; 52.6 of 1,499 million kg documented
mark: 48.86 2.35 | France | 59.6 | 2022; 860.7 of 1,445 million kg documented
mark: 45.46 9.19 | Italy | 41.1 | 2022; 461.6 of 1,124 million kg documented
mark: 40.42 -3.70 | Spain | 42.3 | 2022; 395.2 of 935 million kg documented
mark: 37.57 126.98 | Republic of Korea | 47.6 | 2022; 443.1 of 930 million kg documented
mark: 43.65 -79.38 | Canada | 12.7 | 2022; 98 of 774 million kg documented
mark: 13.76 100.50 | Thailand | 3.9 | 2022; 29 of 753 million kg documented
mark: -33.87 151.21 | Australia | 50.2 | 2022; 292.4 of 583 million kg documented
mark: -26.20 28.05 | South Africa | 4.3 | 2022; 22.9 of 527 million kg documented
mark: 52.37 4.90 | Netherlands | 59.0 | 2022; 228.5 of 387 million kg documented
mark: -33.45 -70.67 | Chile | 3.2 | 2022; 7.3 of 230 million kg documented
mark: 59.33 18.07 | Sweden | 68.4 | 2022; 151.2 of 221 million kg documented
mark: 25.20 55.27 | United Arab Emirates | 3.0 | 2022; 5.4 of 178 million kg documented
mark: 59.91 10.75 | Norway | 73.9 | 2022; 107.2 of 145 million kg documented
mark: 55.68 12.57 | Denmark | 60.3 | 2022; 79 of 131 million kg documented
mark: 60.17 24.94 | Finland | 75.9 | 2022; 89.6 of 118 million kg documented
mark: 53.35 -6.26 | Ireland | 65.4 | 2022; 67.4 of 103 million kg documented
reference_value: World | 22.3 | 2022, Global E-waste Monitor 2024
basis: Global E-waste Monitor 2024 - what the world's 62 billion kg of e-waste in 2022 contained
term_unit: billion kg
term_columns: id, label, relation, billion kg
term: metals | metals | measured | 31
term: plastics | plastics | measured | 17
term: other | other materials | measured | 14
whole: 62
precision: 0
legend_note: Rings - share of each country's e-waste documented as formally collected and recycled, 2022, all categories; Singapore and Malaysia publish none. Tick - the world, 22.3 %. Bars - what the world's 62 billion kg contained. Generative AI may add 1.2-5.0 million tonnes over 2020-2030.
source: Global E-waste Monitor 2024 | https://ewastemonitor.info/wp-content/uploads/2024/12/GEM_2024_EN_11_NOV-web.pdf
source: ITU, Global E-waste Monitor 2024 | https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx
source: Wang et al., Nature Computational Science 2024 | https://www.nature.com/articles/s43588-024-00712-6
stop: 0 | #a3201b | almost none
stop: 10 | #e0794a
stop: 25 | #f1d98a
stop: 50 | #7fbf7b | half or more
stop: 75 | #1b7837
bar: metals | #6b6b6b
bar: plastics | #c9a227
bar: other | #a6a6a6
```

---

@LAT47.67LON-122.12 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT33.76LON-84.42,depends_on@LAT19.08LON72.88
[ew]
conf:150
rev:0
sal:200
touched:1796083200
[/ew]

**Data Center Embodied Carbon** (Implemented - the carbon built in before the power is on)
src: RESEARCH.md §0o (Data Center Embodied Carbon)

Redmond, because Microsoft publishes the clearest series: its **Scope 3 capital goods**
emissions - the buildings and hardware it buys - rose from **3.43 million tonnes CO2e in FY20
to 9.04 million in FY25**, 2.6 times, while its total rose from 13.1 to 21.1 million. Microsoft's
own report says *a significant share of a datacenter's lifetime emissions are determined before
it is even operational*. Every other layer here counts what a data center draws or emits
while running; this is the steel, concrete and silicon it is made of.

**The rings are three companies' reported Scope 3 capital goods**, in million tonnes CO2e,
sized by the amount and drawn at headquarters - the emissions themselves happen in steel mills,
cement kilns and chip fabs worldwide:

- **Amazon 16.96** (2025), up **43 %** in a year from 11.82, and up from 10.39 in 2022 - all
  of Amazon's capital goods, warehouses and stores as well as data centers.
- **Microsoft 9.04** (FY25), 2.6 times FY20.
- **Meta 8.73** (2025) - **73 %** of its whole footprint; Meta's net emissions rose **45 %** in
  2025, *driven primarily by* purchased goods and services and capital goods.

Google does not report capital goods on its own - it aggregates them with use of sold products,
5.56 million tonnes in 2024 - but it is the one company to state **data-center construction**
alone: about **1.6 million tonnes CO2e in 2024, up 54 %**, **19 %** of its ambition-based Scope
3. It has no ring, because a ring on a different basis would read as a smaller company.

**The bars are Meta's 2025 footprint**, 11.9 million tonnes before removals: capital goods
8.73, purchased goods and services 2.62, everything else - Scope 1 and 2 included - 0.56.

**What is being done, as each company states it.** Concrete and steel account for about **8 %
and 7 %** of global CO2 emissions (as Microsoft cites). Microsoft targets **30 %** less
embodied carbon per design than its baseline; its multi-storey data centers cut embodied carbon
**15-25 %** and its hybrid mass-timber pilots up to **35 %** of structural embodied carbon, and
it has contracted green steel from Stegra made with *up to 95 % lower emissions*. Meta says
its newest designs have about **77 % less** embodied carbon than its original specifications.
Amazon built **33 data centers with lower-carbon steel** and **39 with lower-carbon concrete** in
2025, and avoided **195,000 tonnes** of embodied CO2e across 61 projects. Google says its
design changes could cut a building's embodied intensity by about **9 %**, and low-carbon steel
construction emissions by up to **40 %**.

⚠ **Capital goods is not only data centers.** It is everything a company buys to keep -
Amazon's includes warehouses, every company's includes servers. Only Google separates
construction, and nobody separates the data-center share of hardware. The rings are an upper
bound on data-center embodied carbon and overstate it by an unknown amount.

⚠ **Four reporting years and boundaries.** Microsoft's fiscal year ends in June; Amazon,
Meta and Google report calendar years; Google uses an *ambition-based* boundary. The rings are
not comparable to a decimal place; conf 150 is for that.

⚠ **Headquarters are not where the carbon is.** A ring at Redmond is Microsoft's worldwide
supply chain; the globe shows who, not where.

⚠ **It does not move under the slider.** One reporting year each; Microsoft's FY20 baseline is
printed, not drawn.

- Microsoft, 2026 Environmental Data Fact Sheet (FY25) — https://aka.ms/SustainabilityFactsheet2026
- Microsoft, 2026 Environmental Sustainability Report — https://www.microsoft.com/en-us/corporate-responsibility/sustainability/report
- Meta, 2026 Sustainability Report (FY2025) — https://sustainability.atmeta.com/sustainability-report/
- Amazon, 2025 Sustainability Report — https://sustainability.aboutamazon.com/2025-amazon-sustainability-report.pdf
- Google, 2025 Environmental Report — https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf

```ttdb-render
id: datacenter-embodied
label: Data Center Embodied Carbon
order: 12
status: implemented
kind: place-set
opacity: 1
unit: Mt CO2e of capital goods
readout: companies reporting capital goods
undated_note: one reporting year each, 2025 or FY25 - the slider does not apply to them
mark_hint: tap a ring for that company's capital goods
mark_size_factor: 4
mark_columns: lat lon of the company's headquarters, label, million tonnes CO2e in Scope 3 capital goods, year and context
mark: 47.62 -122.34 | Amazon | 16.96 | 2025; up 43 % from 11.82 in 2024; all capital goods, warehouses included
mark: 47.67 -122.12 | Microsoft | 9.04 | FY25; 3.43 in FY20, 2.6 times; total emissions 21.1
mark: 37.48 -122.15 | Meta | 8.73 | 2025; 73 % of its footprint, which rose 45 % in the year
basis: Meta 2025 footprint before carbon removal, million tonnes CO2e
term_unit: Mt CO2e
term_columns: id, label, relation, million tonnes CO2e
term: capital | capital goods | measured | 8.73
term: purchased | purchased goods and services | measured | 2.62
term: other | everything else, Scope 1 and 2 included | rest |
whole: 11.9
precision: 1
legend_note: Rings - Scope 3 capital goods each company reports, the buildings and hardware it buys, drawn at headquarters; not only data centers. Bars - Meta's 2025 footprint, three-quarters capital goods. Google reports data-center construction alone: 1.6 Mt in 2024, up 54 %.
source: Microsoft, 2026 Environmental Data Fact Sheet | https://aka.ms/SustainabilityFactsheet2026
source: Meta, 2026 Sustainability Report | https://sustainability.atmeta.com/sustainability-report/
source: Amazon, 2025 Sustainability Report | https://sustainability.aboutamazon.com/2025-amazon-sustainability-report.pdf
stop: 0 | #e8e1ef
stop: 5 | #a58cc4
stop: 10 | #6a3f97 | ten million tonnes
stop: 20 | #2e0f4f
bar: capital | #6a3f97
bar: purchased | #a58cc4
bar: other | #9a9a9a
```

---

@LAT51.51LON-0.13 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT25.2LON55.27,depends_on@LAT39.04LON-77.49
[ew]
conf:150
rev:0
sal:220
touched:1796083200
[/ew]

**Data Center Water Stress Siting** (Implemented - the basin each site sits in, not the country)
src: RESEARCH.md §0p (Data Center Water Stress Siting)

London, because it is where the national figure and the local one part company. The United
Kingdom withdraws **14.35 %** of its renewable water - *low* - at @LAT25.2LON55.27. But the
basin London and Slough's data centers sit in withdraws **52 %** of its available supply in an
average year, which WRI's Aqueduct calls **high** baseline water stress; **173 of the United
Kingdom's 289 mapped sites** sit in basins of high or extremely high stress. A national ratio
averages wet Scotland with the Thames; a data center draws on one basin.

**What is measured.** Each of the **4,889** OpenStreetMap sites tagged `telecom=data_center`
(the snapshot of 1 December 2026, the same sites @LAT39.04LON-77.49 counts) is placed in the
**WRI Aqueduct 4.0** sub-basin that contains it - HydroBASINS level 6, cut by province - and
takes that basin's **baseline water stress** class: withdrawals over available renewable
supply, averaged over the year, *high* at 40-80 % and *extremely high* above 80 %. **4,886** are
placed; 3 fall outside every polygon. `tools/datacenter_water_siting.py` re-runs it. This is
the store's own overlay of two public datasets, `provenance: computed`, under the rule at
@LAT51.68LON0.2.

**Worldwide: 1,893 of 4,886 mapped sites - 38.7 % - sit in high or extremely high baseline
water stress**, 764 of them extremely high. That is the tick; the bars split every placed site
by class. Rosa et al. (2026), at @LAT1.35LON103.82, find about **25 %** of 9,347 sites where
demand exceeds supply at least a month a year - a different measure (monthly, demand against
supply) on a different site list, never summed with this one.

**The rings are the 25 countries with at least 30 mapped sites**, the share of each country's
sites in high or extremely high stress, drawn at the mean position of its own sites: **South
Africa 98.1 %**, Belgium 92.1, Mexico 88.6, Indonesia 85.3, India 82.2, Australia 72.0, Spain
67.6, China 65.3, the **United Kingdom 59.9**, **Germany 59.0**, Russia 57.5, Canada 52.2, the
**United States 38.5**, Italy 30.1, France 17.4, Argentina 12.5, Sweden 11.8, the Netherlands
8.1 - and **0** in Brazil, Finland, Ireland, Japan, Malaysia, New Zealand and Singapore.

**What it shows.** Water stress at a site does not follow heat. Hot Singapore and Malaysia have
every mapped site in low stress; temperate London, Frankfurt (55 %, high) and Chicago (54 %,
high) do not. Inside one country the spread is wide: Ashburn's basin withdraws about **6 %**,
Dallas's 18 %, Phoenix's **248 %** - more than its renewable supply. Siting for water is a
basin decision, which no national layer can make.

⚠ **Mapped sites, not all sites.** OpenStreetMap holds about 55 % of known data centers and is
thinnest outside Europe and North America; a country's ring is its mapped sites. A site counts
once whatever its size - a small colocation room and a hyperscale campus weigh the same.

⚠ **Stress is the basin's, not the site's.** Baseline water stress describes everyone's
withdrawals against supply; it says nothing of whether a given data center uses water at all -
an air-cooled site in an extremely stressed basin draws almost none - Phoenix, at
@LAT41.26LON-95.86, is one.

⚠ **Rings at mean positions.** A country's ring sits at the average of its sites, which can
fall somewhere with none - the United States' is in Missouri.

⚠ **Licence.** The counts derive from OpenStreetMap, © OpenStreetMap contributors, ODbL 1.0, as
LICENSE says; Aqueduct 4.0 is WRI's, CC BY 4.0.

⚠ **It does not move under the slider.** Baseline stress, 1979-2019 hydrology, and one OSM
snapshot; Aqueduct's 2030-2080 projections are not drawn.

- WRI, Aqueduct 4.0 global maps data — https://www.wri.org/data/aqueduct-global-maps-40-data
- WRI, Aqueduct 4.0: updated decision-relevant global water risk indicators — https://www.wri.org/research/aqueduct-40-updated-decision-relevant-global-water-risk-indicators
- OpenStreetMap, telecom=data_center — https://wiki.openstreetmap.org/wiki/Tag:telecom%3Ddata_center
- OpenStreetMap copyright and licence — https://www.openstreetmap.org/copyright
- Rosa et al. 2026, the monthly site-level comparison — https://pubs.acs.org/doi/10.1021/acs.est.6c08088

```ttdb-render
id: datacenter-water-siting
label: Data Center Water Stress Siting
order: 13
status: implemented
kind: place-set
opacity: 1
unit: % of mapped sites in high stress
readout: all mapped sites
undated_note: baseline stress and one OpenStreetMap snapshot of 2026-12-01 - the slider does not apply to them
mark_hint: tap a ring for that country's sites
mark_columns: mean lat lon of the country's mapped sites, label, percent of them in high or extremely high baseline water stress, counts
provenance: computed
method: this store's overlay of OpenStreetMap telecom=data_center sites (nodes, and ways and relations at their Overpass centres) on WRI Aqueduct 4.0 baseline_annual polygons, each site taking the baseline water stress class of the polygon containing it; shares per country with at least 30 sites, rings at the mean position of each country's sites.
recompute: python tools/datacenter_water_siting.py
licence: ODbL 1.0, (c) OpenStreetMap contributors - the counts; Aqueduct 4.0 CC BY 4.0
mark: -27.03 27.12 | South Africa | 98.1 | 53 of 54 mapped sites in high or extremely high baseline water stress
mark: 50.86 4.29 | Belgium | 92.1 | 35 of 38 mapped sites in high or extremely high baseline water stress
mark: 21.59 -100.12 | Mexico | 88.6 | 31 of 35 mapped sites in high or extremely high baseline water stress
mark: -5.66 108.10 | Indonesia | 85.3 | 29 of 34 mapped sites in high or extremely high baseline water stress
mark: 14.61 78.59 | India | 82.2 | 60 of 73 mapped sites in high or extremely high baseline water stress
mark: -34.87 146.97 | Australia | 72.0 | 103 of 143 mapped sites in high or extremely high baseline water stress
mark: 40.53 -2.77 | Spain | 67.6 | 25 of 37 mapped sites in high or extremely high baseline water stress
mark: 35.00 114.22 | China | 65.3 | 141 of 216 mapped sites in high or extremely high baseline water stress
mark: 52.12 -1.06 | United Kingdom | 59.9 | 173 of 289 mapped sites in high or extremely high baseline water stress
mark: 50.61 9.33 | Germany | 59.0 | 164 of 278 mapped sites in high or extremely high baseline water stress
mark: 56.30 41.98 | Russia | 57.5 | 42 of 73 mapped sites in high or extremely high baseline water stress
mark: 47.35 -93.49 | Canada | 52.2 | 48 of 92 mapped sites in high or extremely high baseline water stress
mark: 38.62 -93.83 | United States | 38.5 | 710 of 1845 mapped sites in high or extremely high baseline water stress
mark: 44.60 10.24 | Italy | 30.1 | 22 of 73 mapped sites in high or extremely high baseline water stress
mark: 47.65 2.85 | France | 17.4 | 63 of 363 mapped sites in high or extremely high baseline water stress
mark: -30.41 -60.90 | Argentina | 12.5 | 5 of 40 mapped sites in high or extremely high baseline water stress
mark: 59.99 16.67 | Sweden | 11.8 | 4 of 34 mapped sites in high or extremely high baseline water stress
mark: 52.36 5.19 | Netherlands | 8.1 | 10 of 123 mapped sites in high or extremely high baseline water stress
mark: -18.59 -45.09 | Brazil | 0.0 | 0 of 58 mapped sites in high or extremely high baseline water stress
mark: 61.06 25.32 | Finland | 0.0 | 0 of 34 mapped sites in high or extremely high baseline water stress
mark: 53.30 -6.48 | Ireland | 0.0 | 0 of 90 mapped sites in high or extremely high baseline water stress
mark: 35.18 136.69 | Japan | 0.0 | 0 of 128 mapped sites in high or extremely high baseline water stress
mark: 2.48 102.64 | Malaysia | 0.0 | 0 of 37 mapped sites in high or extremely high baseline water stress
mark: -37.22 174.59 | New Zealand | 0.0 | 0 of 33 mapped sites in high or extremely high baseline water stress
mark: 1.35 103.86 | Singapore | 0.0 | 0 of 70 mapped sites in high or extremely high baseline water stress
reference_value: World | 38.7 | 1,893 of 4,886 mapped sites
basis: 4,886 mapped data centers placed in Aqueduct 4.0 basins, by baseline water stress class
term_unit: mapped sites
term_columns: id, label, relation, mapped data centers
term: extreme | extremely high, over 80 % | measured | 764
term: high | high, 40-80 % | measured | 1129
term: medium | medium to high, 20-40 % | measured | 643
term: lower | lower, or arid with little use | measured | 2345
term: nodata | no data | measured | 5
whole: 4886
precision: 0
legend_note: Rings - share of each country's mapped data centers in a basin of high or extremely high baseline water stress (WRI Aqueduct 4.0), 25 countries with 30 or more sites. Tick - all mapped sites, 38.7 %. Bars - every placed site by class. The basin's stress, not the site's water use. Counts (c) OpenStreetMap contributors, ODbL.
source: WRI, Aqueduct 4.0 global maps data | https://www.wri.org/data/aqueduct-global-maps-40-data
source: OpenStreetMap, telecom=data_center | https://wiki.openstreetmap.org/wiki/Tag:telecom%3Ddata_center
source: Rosa et al. 2026 | https://pubs.acs.org/doi/10.1021/acs.est.6c08088
stop: 0 | #2c7bb6 | none
stop: 25 | #abd9e9
stop: 50 | #fdd49e | half
stop: 75 | #e6803c
stop: 100 | #8c2d04 | all
bar: extreme | #8c2d04
bar: high | #e6803c
bar: medium | #fdd49e
bar: lower | #2c7bb6
bar: nodata | #9a9a9a
```

---

@LAT30.27LON-97.74 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,depends_on@LAT39.91LON116.39,refines@LAT33.76LON-84.42
[ew]
conf:190
rev:0
sal:210
touched:1796083200
[/ew]

**Data Center Grid Interconnection Queue** (Implemented - the line to plug in)
src: RESEARCH.md §0q (Data Center Grid Interconnection Queue)

Austin, for ERCOT, because Texas is where the two queues meet. ERCOT is tracking about **474 GW
of large loads seeking interconnection, about 90 % of them data centers** (requests as of June
2026). Its queue of power plants and batteries waiting to connect holds **462.8 GW** (30 June
2026). **The demand waiting to plug in is now larger than the supply waiting to plug in.** This
record does not compare either with peak demand; it compares the two queues, which ERCOT
publishes side by side.

**What is measured on the globe - LBNL, *Queued Up: 2026 Edition*.** Every power plant and
storage project actively seeking a transmission connection at the end of 2025, by grid region:
**2,061 GW** in all, more than the whole US installed fleet of **1,374 GW**. The rings, sized
by GW: the **West outside the ISOs 567.4**, **ERCOT 408.0**, MISO 382.2, CAISO 191.3, SPP
171.2, the Southeast outside the ISOs 152.9, **PJM 144.3**, NYISO 29.2, ISO-NE 14.8. Each
ring sits at its operator's headquarters, or for the non-ISO regions at a representative city,
and its note gives the region's operational and withdrawn capacity in LBNL's data.

**Why it matters for data centers.** A data center cannot run on a grid that has not built the
supply for it, and the queue is where that supply waits. **About 13 % of the capacity that
requested interconnection from 2000 to 2020 reached commercial operation** by the end of 2025;
the median project built in 2025 took **61 months** from request to operation, against 36 in
2015 and 22 in 2008. Of the 2,290 GW in queues at the end of 2024, **53 GW** reached operation
in 2025 - **2 %**. The supply a new data center needs waits, at the median, five years.

**The bars are ERCOT's generation queue by fuel**, the supply side of the same grid as the
large-load figure: batteries **170.9 GW**, solar **161.6**, gas **77.6**, wind **48.0**, other
4.7 - of 462.8. ERCOT says about **205 GW** of its large-load requests are eligible for its
first batch study, *Batch Zero*, on studies that already exist (as of 28 July 2026).

⚠ **Two different queues.** LBNL's rings are generation and storage only - its report states
that it does not include load interconnection. Large-load queues are run utility by utility
and published by few; ERCOT is the one grid operator here with a public total, so it is
printed, not drawn across the country.

⚠ **A queue is not a forecast.** Most requests are speculative and will withdraw, on both
sides; 474 GW of large-load requests is not 474 GW of data centers, and 2,061 GW of queued
generation is not 2,061 GW of new plants.

⚠ **Rings at headquarters.** A region's ring is the whole region's queue, drawn at one point.

⚠ **It does not move under the slider.** End-2025 queues and mid-2026 ERCOT figures.

- LBNL, Queued Up: 2026 Edition — https://eta-publications.lbl.gov/sites/default/files/2026-06/queued_up_2026_edition.pdf
- LBNL, Queued Up project page — https://emp.lbl.gov/queues
- ERCOT, Senate panel: assessing the grid, 29 July 2026 — https://www.ercot.com/files/docs/2026/07/29/ERCOT-Senate-July-29-Panel-1-Assessing-The-Grid.pdf
- ERCOT, data centers panel, 19 August 2026 — https://www.ercot.com/files/docs/2026/08/19/ERCOTPanel1DataCenters.pdf

```ttdb-render
id: datacenter-queue
label: Data Center Grid Interconnection Queue
order: 14
status: implemented
kind: place-set
opacity: 1
unit: GW waiting to connect
readout: grid regions
undated_note: queues at the end of 2025 and in mid-2026 - the slider does not apply to them
mark_hint: tap a ring for that region's queue
mark_size_factor: 0.8
mark_columns: lat lon of the operator's headquarters or a representative city, label, GW of generation and storage actively seeking interconnection at the end of 2025, and the region's operational and withdrawn capacity in LBNL's data
mark: 40.76 -111.89 | West (non-ISO) | 567.4 | end 2025, 1,603 requests; 64.7 GW operational, 949.5 GW withdrawn
mark: 30.27 -97.74 | ERCOT | 408.0 | end 2025, 1,527 requests; 95.3 GW operational, 262.0 GW withdrawn
mark: 39.98 -86.12 | MISO | 382.2 | end 2025, 1,646 requests; 73.3 GW operational, 622.9 GW withdrawn
mark: 38.68 -121.18 | CAISO | 191.3 | end 2025, 432 requests; 37.8 GW operational, 631.2 GW withdrawn
mark: 34.75 -92.29 | SPP | 171.2 | end 2025, 683 requests; 45.1 GW operational, 382.9 GW withdrawn
mark: 33.75 -84.39 | Southeast (non-ISO) | 152.9 | end 2025, 957 requests; 112.4 GW operational, 603.3 GW withdrawn
mark: 40.10 -75.44 | PJM | 144.3 | end 2025, 1,134 requests; 97.6 GW operational, 638.1 GW withdrawn
mark: 42.65 -73.75 | NYISO | 29.2 | end 2025, 190 requests; 24.8 GW operational, 324.1 GW withdrawn
mark: 42.20 -72.61 | ISO-NE | 14.8 | end 2025, 72 requests; 16.5 GW operational, 118.1 GW withdrawn
basis: ERCOT generation interconnection queue by fuel, 30 June 2026
term_unit: GW in ERCOT's generation queue
term_columns: id, label, relation, GW
term: battery | energy storage | measured | 170.945
term: solar | solar | measured | 161.554
term: gas | gas | measured | 77.607
term: wind | wind | measured | 47.991
term: other | other | rest |
whole: 462.785
precision: 1
legend_note: Rings - generation and storage seeking a grid connection at the end of 2025, by region (LBNL), 2,061 GW against a US fleet of 1,374 GW; about 13 % of past requests were ever built. Bars - ERCOT's own generation queue, 462.8 GW, beside about 474 GW of large loads, ~90 % data centers.
source: LBNL, Queued Up 2026 Edition | https://eta-publications.lbl.gov/sites/default/files/2026-06/queued_up_2026_edition.pdf
source: ERCOT, large loads and queue, July 2026 | https://www.ercot.com/files/docs/2026/07/29/ERCOT-Senate-July-29-Panel-1-Assessing-The-Grid.pdf
source: ERCOT, data centers and Batch Zero, August 2026 | https://www.ercot.com/files/docs/2026/08/19/ERCOTPanel1DataCenters.pdf
stop: 0 | #e7f0e4
stop: 100 | #9cc98f
stop: 300 | #3f8f4a | three hundred gigawatts
stop: 600 | #144d22
bar: battery | #6a51a3
bar: solar | #f2b134
bar: gas | #8c6d5a
bar: wind | #4a90c2
bar: other | #9a9a9a
```

---

@LAT48.86LON2.35 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT53.35LON-6.26,depends_on@LAT30.27LON-97.74
[ew]
conf:170
rev:0
sal:200
touched:1796083200
[/ew]

**Data Center Demand Forecast** (Implemented - what they are projected to draw)
src: RESEARCH.md §0r (Data Center Demand Forecast)

Paris, because every number drawn here is one institution's projection, and the
International Energy Agency writes it there. Its *Energy and AI* (April 2025) projects the
world's data centers to use **946 TWh of electricity in 2030** in its Base Case, against
**416 TWh in 2024** - more than double, about **15 % a year**, and just under **3 %** of
global electricity in 2030. @LAT53.35LON-6.26 holds what data centers use now; this is what
one forecaster expects them to use.

**What is drawn - the IEA's Base Case for 2030, by region** (Annex A, Table A.4), rings sized
by TWh: the **United States 426**, **China 277**, **Europe 113**, the rest of **Asia Pacific
101**, Central and South America 3.3, the Middle East 3.0, Africa 2.9. Each ring's note gives
the region's 2024 figure from the same table. In the IEA's words, consumption rises by
**about 240 TWh (up 130 %) in the United States** and **about 175 TWh (up 170 %) in China** -
nearly 80 % of the world's growth between them - more than 45 TWh (up 70 %) in Europe and
about 15 TWh (up 80 %) in Japan. Each ring sits at a representative city; Europe's at Paris.

**The bars are the same 946 TWh by kind of data center** (Table A.1): hyperscale **378**,
colocation and service provider **355**, enterprise **213**. The same table puts installed
capacity at **97 GW in 2024 and 226 GW in 2030** - the supply @LAT30.27LON-97.74 shows
waiting in line.

**The forecast is a range, not a line.** The IEA's other cases for 2030: **Lift-Off 1,264
TWh**, **High Efficiency 792**, **Headwinds 669**. The rings are the Base Case only; the spread
between the highest and lowest case, 595 TWh, is larger than all the electricity data centers
used in 2024. For 2035 the Base Case gives 1,193 TWh, which the IEA calls exploratory.

**Revised a year on.** The IEA's April 2026 update, *Key questions on energy and AI*, puts
**2025 at 485 TWh** and **2030 at 950** - a 2030 figure within 5 TWh of the 2025 report's.
The update's slides (June 2026) say data center demand **grew by almost 20 % in 2025** and
that the 2030 outlook "remains close to the trajectory set out in our 2025 report". The
update publishes no regional table this record could read, so the rings stay on the 2025
report's.

**The United States has a second forecast.** LBNL, for the Department of Energy, projects
**325-580 TWh in 2028** from 176 TWh in 2023; the IEA's US Base Case is 426 TWh in 2030. Two
methods, two target years: printed side by side, never drawn over each other.

⚠ **A forecast is not a measurement.** Every ring is a modelled future. The Base Case is the
IEA's central view, not a probability.

⚠ **The regions do not sum to the world.** The seven rings sum to 926.2 TWh against the
world's 946; the table also counts Canada and Mexico inside North America (434 against the
US 426) and does not attribute the rest to a listed region. Asia Pacific excluding China is
this record's subtraction, 378 minus 277, not a row the IEA prints.

⚠ **Secondary reading of the update.** The IEA's web pages refuse automated reading, so the
2025 and 2030 figures of the April 2026 update are as its executive summary is quoted, not
read at source; its slide deck and the 2025 report were read in full. conf 170 is for that.

⚠ **IEA licence.** Annex A of *Energy and AI* is CC BY-NC-SA 4.0; the mark and term values
are transcribed from it, Asia Pacific excluding China derived, and LICENSE says so.

⚠ **It does not move under the slider.** The projections are the IEA's own, not functions of
this store's warming series.

- IEA, Energy and AI (2025), full report with Annex A — https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf
- IEA, Key questions on energy and AI (2026), executive summary — https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary
- IEA, Key questions on energy and AI, slides, 11 June 2026 — https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf
- LBNL, 2024 United States Data Center Energy Usage Report — https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report

```ttdb-render
id: datacenter-forecast
label: Data Center Demand Forecast
order: 15
status: implemented
kind: place-set
opacity: 1
unit: TWh projected for 2030
readout: regions
undated_note: one agency's projection for 2030 - the slider does not apply to it
mark_hint: tap a ring for that region's projection
mark_size_factor: 1
mark_columns: lat lon of a representative city, label, TWh of data center electricity in 2030 in the IEA Base Case, and the region's 2024 figure from the same table
mark: 39.04 -77.49 | United States | 426 | IEA Base Case; 183 TWh in 2024
mark: 31.23 121.47 | China | 277 | IEA Base Case; 102 TWh in 2024
mark: 48.86 2.35 | Europe | 113 | IEA Base Case; 68 TWh in 2024
mark: 35.68 139.69 | Asia Pacific excluding China | 101 | derived, Asia Pacific 378 less China 277; 48 TWh in 2024 by the same subtraction
mark: -23.55 -46.63 | Central and South America | 3.3 | IEA Base Case; 1.7 TWh in 2024
mark: 25.20 55.27 | Middle East | 3.0 | IEA Base Case; 1.5 TWh in 2024
mark: -26.20 28.05 | Africa | 2.9 | IEA Base Case; 1.4 TWh in 2024
basis: IEA Energy and AI, Annex A Table A.1 - world data center electricity in 2030, Base Case, by kind of data center
term_unit: TWh in 2030
term_columns: id, label, relation, TWh
term: hyperscale | hyperscale | measured | 378
term: colocation | colocation and service provider | measured | 355
term: enterprise | enterprise | measured | 213
whole: 946
precision: 0
legend_note: Rings - the IEA's Base Case for data center electricity in 2030 by region, 946 TWh worldwide against 416 in 2024; its other cases run from 669 to 1,264. Bars - the same 946 TWh by kind of data center. A projection, not a measurement.
source: IEA, Energy and AI (2025), Annex A | https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf
source: IEA, Key questions on energy and AI (2026) | https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary
source: LBNL, 2024 US Data Center Energy Usage Report | https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report
stop: 0 | #e6eef7
stop: 10 | #9fbfe0
stop: 100 | #3f74b8 | one hundred terawatt-hours
stop: 400 | #13305e
bar: hyperscale | #3f74b8
bar: colocation | #7fa7d6
bar: enterprise | #c49a3a
```

---

@LAT37.54LON-77.44 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,depends_on@LAT30.27LON-97.74,refines@LAT48.86LON2.35
[ew]
conf:160
rev:0
sal:220
touched:1796083200
[/ew]

**Data Center Electricity Price Impact** (Implemented - who pays for the power)
src: RESEARCH.md §0s (Data Center Electricity Price Impact)

Richmond, Virginia, because PJM - the grid that serves Virginia, Ohio and eleven other states
and DC - is the one place where an official market monitor has put a dollar figure on what data
centers add to everyone's power costs. Monitoring Analytics, PJM's independent market monitor,
finds that **data center load accounts for $29.4 billion, 46.2 %, of the $63.6 billion in
capacity charges** from PJM's last four capacity auctions, for the delivery years 2025/2026
to 2028/2029. Capacity charges are paid by every customer's supplier and flow into bills.

**The bars are those four auctions:** $29.37 billion with data center load, $34.26 billion
without - the monitor's counterfactual, the auctions re-run with all data center load taken
out of the forecast. By auction: **2025/2026 $9.33 billion of $14.69 (63.5 %)**, 2026/2027
$7.27 of $16.12 (45.1 %), 2027/2028 $6.50 of $16.41 (39.6 %), 2028/2029 $6.27 of $16.41
(38.2 %). The data center load in those forecasts grew from **7,927 MW to 21,470 MW**. In the
first half of 2026 the monitor puts the total cost of wholesale power at **$114.50 per MWh,
against $103.40 without the data center effect - $11.11, 9.7 %**. Its position is that data
center load should be taken out of the capacity market and buy capacity in an auction of its
own.

**The rings are what households in PJM paid.** The change in the average residential price,
January-September 2026 against the same months of 2025, in each state wholly or mostly inside
PJM, from EIA: **District of Columbia +16.4 %**, **Ohio +12.7**, **Virginia +12.5**,
Pennsylvania +11.8, Maryland +11.6, New Jersey +7.7, Delaware +6.9, West Virginia +1.4. The
tick is the United States, **+6.1 %**. The percentages are this store's division of EIA's two
columns, re-run by tools/eia_price_change.mjs.

**The other direction is measured too.** LBNL's 2026 review of retail prices finds that from
2019 to 2025 the states with the most load growth **generally saw real prices fall**, because
fixed grid costs were spread over more sales, and that the presence of significant data center
load does not appear to alter that. It presents PJM as the case where growth met constrained
supply and prices rose, and notes that capacity prices are "one but not the only" contributor
to retail increases. Utilities claim savings elsewhere - Georgia's regulator conditioned
approval on residential bills falling **$8.50 a month** in 2029-2031, NIPSCO projects **$7-9 a
month** from 2032 - and LBNL adds that positive outcomes are not assured.

**Forward, modelled.** The Open Energy Outlook brief (Carnegie Mellon, NC State, June 2025)
projects wholesale costs up **8 % nationally by 2030** and **more than 25 % in Central and
Northern Virginia**, the highest in its model; NC State's release for the published paper gives
a national 6-29 % and up to 57 % in places.

⚠ **The rings are not attributed.** A state's price change includes fuel, transmission,
distribution and policy; the monitor's dollar figure is for PJM's capacity market as a whole,
not for any state. Rings and bars share the globe because they are the same grid and the same
months, not because one explains the other.

⚠ **A counterfactual, not an invoice.** $29.4 billion is the monitor's estimate of what the
auctions would have cost without data center load; PJM and others dispute how much of the
price rise is load and how much is supply and market design.

⚠ **Partial states left out.** Illinois, Indiana, Kentucky, Michigan, North Carolina and
Tennessee are only partly in PJM, and their state averages mix in other markets. 2026 prices
are EIA's preliminary estimates.

⚠ **It does not move under the slider.** Four auctions and nine months of prices.

- Monitoring Analytics, Market Monitor Report, 28 July 2026 — https://www.monitoringanalytics.com/reports/Presentations/2026/IMM_MC_Market_Monitor_Report_20260728.pdf
- Monitoring Analytics, Analysis of the 2027/2028 RPM Base Residual Auction, Part A — https://www.monitoringanalytics.com/reports/Reports/2026/IMM_Analysis_of_the_20272028_RPM_Base_Residual_Auction_Part_A_20260105.pdf
- EIA, Electric Power Monthly Table 5.6.B — https://www.eia.gov/electricity/monthly/xls/table_5_06_b.xlsx
- LBNL, Retail Electricity Price Trends and Drivers, 2026 edition — https://eta-publications.lbl.gov/sites/default/files/2026-03/retail_price_trends_2026_edition.pdf
- Open Energy Outlook, Electricity grid impacts of rising demand from data centers — https://energy.cmu.edu/_files/documents/electricity-grid-impacts-of-rising-demand-from-data-centers-and-cryptocurrency-mining-operations.pdf
- NC State, release on the published study — https://news.ncsu.edu/2026/05/data-centers-power-bills/

```ttdb-render
id: datacenter-price
label: Data Center Electricity Price Impact
order: 16
status: implemented
kind: place-set
opacity: 1
unit: % change in residential price
readout: United States
undated_note: nine months of 2026 against 2025, and four capacity auctions - the slider does not apply to them
mark_hint: tap a ring for that state's price change
mark_columns: lat lon of the state capital, label, percent change in the average residential electricity price January-September 2026 against January-September 2025, and the two transcribed prices
provenance: computed
method: this store's division of each state's average residential price for January-September 2026 by the same months of 2025, both in cents per kWh as transcribed from EIA Electric Power Monthly Table 5.6.B; only states wholly or mostly in PJM.
recompute: node tools/eia_price_change.mjs
mark: 37.54 -77.44 | Virginia | 12.5 | Jan-Sep 2026 17.03 cents/kWh against 15.14 in Jan-Sep 2025, EIA
mark: 38.98 -76.49 | Maryland | 11.6 | Jan-Sep 2026 21.34 cents/kWh against 19.13 in Jan-Sep 2025, EIA
mark: 38.90 -77.04 | District of Columbia | 16.4 | Jan-Sep 2026 24.96 cents/kWh against 21.44 in Jan-Sep 2025, EIA
mark: 39.16 -75.52 | Delaware | 6.9 | Jan-Sep 2026 18.08 cents/kWh against 16.92 in Jan-Sep 2025, EIA
mark: 40.22 -74.76 | New Jersey | 7.7 | Jan-Sep 2026 24.14 cents/kWh against 22.42 in Jan-Sep 2025, EIA
mark: 40.27 -76.88 | Pennsylvania | 11.8 | Jan-Sep 2026 21.24 cents/kWh against 19.00 in Jan-Sep 2025, EIA
mark: 39.96 -83.00 | Ohio | 12.7 | Jan-Sep 2026 18.84 cents/kWh against 16.72 in Jan-Sep 2025, EIA
mark: 38.35 -81.63 | West Virginia | 1.4 | Jan-Sep 2026 15.64 cents/kWh against 15.42 in Jan-Sep 2025, EIA
reference_value: United States | 6.1 | Jan-Sep 2026 18.19 cents/kWh against 17.14, EIA
basis: Monitoring Analytics - PJM capacity charges, 2025/2026 to 2028/2029 base residual auctions
term_unit: billion dollars of capacity charges
term_columns: id, label, relation, billion dollars
term: datacenter | from data center load | measured | 29.369
term: other | without data center load | measured | 34.262
whole: 63.631
precision: 1
legend_note: Rings - change in the average residential price, Jan-Sep 2026 against 2025, in states wholly or mostly in PJM (EIA); not attributed to any cause. Tick - the United States, 6.1 %. Bars - PJM's last four capacity auctions, $63.6 billion, of which the market monitor attributes $29.4 billion to data center load.
source: Monitoring Analytics, Market Monitor Report, July 2026 | https://www.monitoringanalytics.com/reports/Presentations/2026/IMM_MC_Market_Monitor_Report_20260728.pdf
source: EIA, Electric Power Monthly Table 5.6.B | https://www.eia.gov/electricity/monthly/xls/table_5_06_b.xlsx
source: LBNL, Retail Electricity Price Trends 2026 | https://eta-publications.lbl.gov/sites/default/files/2026-03/retail_price_trends_2026_edition.pdf
stop: 0 | #f3ead7
stop: 5 | #e8b26a
stop: 10 | #c8603a | a tenth or more
stop: 15 | #6e1a14
bar: datacenter | #c8603a
bar: other | #9a9a9a
```

---

@LAT41.65LON-93.47 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT39.91LON116.39,depends_on@LAT47.67LON-122.12
[ew]
conf:170
rev:0
sal:210
touched:1796083200
[/ew]

**Data Center Carbon Emissions** (Implemented - what the grid burns for them)
src: RESEARCH.md §0t (Data Center Carbon Emissions)

Altoona, Iowa, because it is the largest single figure in the one table anyone publishes of
data-center emissions site by site: Meta's Altoona campus accounted for **837,244 tonnes of
CO2e in 2025** on the location-based method - what the grid emitted to make the electricity it
used. On the market-based method, which credits the clean-energy contracts Meta buys, the
same campus reports **0**. @LAT47.67LON-122.12 holds the carbon in building data centers and
@LAT38.85LON-77.31 their backup diesel; this is the electricity.

**What is drawn - Meta's 20 owned data centers, 2025**, rings sized by location-based tonnes
from its 2026 Sustainability Report: **Altoona 837,244**, **Sarpy 659,929**, **Prineville
586,710**, Stanton Springs 549,412, Huntsville 492,419, down to **Luleå 5,290**, on the
Swedish hydro grid. Every site's market-based figure is **0**, and each ring's note gives its
2024 figure. Sites differ by grid and by size, and the table gives no electricity use to
separate the two.

**The bars are Meta's data centers as a whole**, location-based: the 20 owned sites
**6.08 Mt**, leased data center facilities **1.50 Mt**, other data-center-related facilities
**0.18 Mt** - **7.75 Mt CO2e** in 2025, up from 5.86 Mt in 2024. The same data centers'
market-based total is **6,146 tonnes**. The sites sum to 4 tonnes more than the total less the
two other rows, which is rounding in the source.

**Two numbers for one electricity bill.** Location-based accounting multiplies the electricity
used by the average emissions of the grid it came from; market-based replaces that with the
emission factors of contracts - power purchase agreements and certificates - and Meta buys
enough to match all of it. Both follow the GHG Protocol. **Google reports the same gap at
company level: 11.28 Mt CO2e location-based against 3.06 Mt market-based in 2024**, about 95 %
of the market-based figure from electricity for data centers and offices; it matches 66 % of
its data centers' electricity with carbon-free energy hour by hour.

**The world - the IEA.** Data centers account for **about 180 Mt of CO2 in 2024** from the
electricity they use, not counting backup generators - about **0.5 %** of combustion emissions.
In the Base Case that peaks around **320 Mt by 2030**; in the Lift-Off Case it plateaus near
**475 Mt** in the 2030s. Coal supplies about 30 % of data centers' electricity today, renewables
27 %, gas 26 %, nuclear 15 %.

⚠ **One company's sites.** Meta is the only operator here that publishes emissions by data
center; an empty place on the globe means *no site figure published*.

⚠ **Average, not marginal.** Location-based factors are grid averages; the extra plant a new
data center actually calls on may be dirtier or cleaner than the average.

⚠ **Zero is an accounting result.** Market-based 0 means contracts cover the electricity on
paper, not that the grid emitted nothing; the store prints both and draws the grid's.

⚠ **Leased sites are not placed.** 1.50 Mt from leased facilities has no location in the
source, so it is a bar and not a ring.

⚠ **It does not move under the slider.** One reporting year, 2025, with 2024 in the notes.

- Meta, 2026 Sustainability Report (FY2025), market-based vs location-based table — https://sustainability.atmeta.com/sustainability-report/
- Google, 2025 Environmental Report (scope 2, CFE) — https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf
- IEA, Energy and AI (2025) — https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf

```ttdb-render
id: datacenter-carbon
label: Data Center Carbon Emissions
order: 17
status: implemented
kind: place-set
opacity: 1
unit: t CO2e, location-based
readout: Meta data centers
undated_note: one reporting year, 2025 - the slider does not apply to it
mark_hint: tap a ring for that site's emissions
mark_size_factor: 0.025
mark_columns: lat lon of the site, label as the source names it (its "Forth Worth" spelled Fort Worth), tonnes CO2e of scope 2 location-based emissions in 2025, the market-based figure and the 2024 figure
mark: 41.65 -93.47 | Altoona (IA) | 837244 | 2025, location-based; market-based 0; 2024 666,434 t
mark: 41.11 -96.03 | Sarpy (NE) | 659929 | 2025, location-based; market-based 0; 2024 528,913 t
mark: 44.30 -120.83 | Prineville (OR) | 586710 | 2025, location-based; market-based 0; 2024 498,192 t
mark: 33.63 -83.80 | Stanton Springs (GA) | 549412 | 2025, location-based; market-based 0; 2024 453,803 t
mark: 34.73 -86.59 | Huntsville (AL) | 492419 | 2025, location-based; market-based 0; 2024 353,862 t
mark: 34.81 -106.73 | Los Lunas (NM) | 424949 | 2025, location-based; market-based 0; 2024 385,582 t
mark: 32.75 -97.33 | Fort Worth (TX) | 387499 | 2025, location-based; market-based 0; 2024 372,728 t
mark: 37.52 -77.32 | Henrico (VA) | 355364 | 2025, location-based; market-based 0; 2024 255,314 t
mark: 40.31 -112.01 | Eagle Mountain (UT) | 344391 | 2025, location-based; market-based 0; 2024 321,585 t
mark: 53.41 -6.44 | Clonee (Ireland) | 286642 | 2025, location-based; market-based 0; 2024 312,427 t
mark: 40.08 -82.81 | New Albany (OH) | 254220 | 2025, location-based; market-based 0; 2024 216,600 t
mark: 41.93 -88.75 | DeKalb (IL) | 239732 | 2025, location-based; market-based 0; 2024 154,732 t
mark: 36.39 -86.45 | Gallatin (TN) | 236964 | 2025, location-based; market-based 0; 2024 147,025 t
mark: 35.33 -81.87 | Forest City (NC) | 181161 | 2025, location-based; market-based 0; 2024 144,104 t
mark: 33.42 -111.83 | Mesa (AZ) | 92197 | 2025, location-based; market-based 0; 2024 8,317 t
mark: 39.10 -94.58 | Kansas City (MO) | 87507 | 2025, location-based; market-based 0; 2024 12,993 t
mark: 55.40 10.39 | Odense (Denmark) | 38910 | 2025, location-based; market-based 0; 2024 56,596 t
mark: 43.49 -116.42 | Kuna (ID) | 8766 | 2025, location-based; market-based 0; first reported in 2025
mark: 31.10 -97.34 | Temple (TX) | 6694 | 2025, location-based; market-based 0; first reported in 2025
mark: 65.58 22.15 | Luleå (Sweden) | 5290 | 2025, location-based; market-based 0; 2024 5,298 t
basis: Meta 2026 Sustainability Report - data centers' scope 2 location-based emissions in 2025
term_unit: Mt CO2e, location-based
term_columns: id, label, relation, Mt CO2e
term: owned | 20 owned data centers | measured | 6.076
term: leased | leased data center facilities | measured | 1.501183
term: related | other data center-related facilities | measured | 0.175867
whole: 7.753046
precision: 2
legend_note: Rings - Meta's owned data centers, 2025, scope 2 location-based tonnes CO2e; every site is 0 market-based. Bars - all its data centers, 7.75 Mt location-based against 6,146 t market-based. Worldwide data centers emitted about 180 Mt CO2 in 2024 (IEA).
source: Meta, 2026 Sustainability Report | https://sustainability.atmeta.com/sustainability-report/
source: Google, 2025 Environmental Report | https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf
source: IEA, Energy and AI (2025) | https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf
stop: 0 | #fbe8d5
stop: 100000 | #f0a35e
stop: 300000 | #c8463a | three hundred thousand tonnes
stop: 600000 | #5a1010
bar: owned | #c8463a
bar: leased | #e8a06a
bar: related | #9a9a9a
```

---

@LAT50.85LON4.35 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT45.46LON9.19,depends_on@LAT55.4LON10.39
[ew]
conf:160
rev:0
sal:200
touched:1796083200
[/ew]

**Data Center Renewable Energy** (Implemented - the renewables they claim)
src: RESEARCH.md §0u (Data Center Renewable Energy)

Brussels, because the figures are the Commission's: the first EU-wide reporting of data
centres' energy under the Energy Efficiency Directive, assessed in **COM(2026) 500**. It
puts the EU's data centres at a weighted average **Renewable Energy Factor of 0.86** - 86 % of
the energy they consumed reported as renewable - and **over 70 % of reporting sites** matching
all of their electricity with renewables on an annual basis. @LAT45.46LON9.19 holds the
contracts; this is the share they add up to.

**What is drawn - Figure 5, average REF by Member State**, as percent, for the 14 countries
where three or more data centres reported: **Finland and Greece 100**, Ireland 99, Belgium and
Denmark 96, Spain 94, Germany 89, Lithuania 81, France and Italy 80, the Netherlands 79,
**Poland 59, Austria 58, Sweden 50**. The tick is the EU, **86**. Four more are charted from
fewer than three sites and are printed, not drawn: Bulgaria 100, Latvia 84, Portugal 36,
Luxembourg 25. The values are read from the chart's labels.

**A claimed share, not a physical one.** The Commission says so itself: a large degree of the
renewable energy is sourced through **power purchase agreements and guarantees of origin
that are not necessarily connected to local production or new renewable capacity**, and it
calls for attention to origin, additionality and the hourly match between supply and demand.
That is why **Sweden reads 50** while its grid is among the cleanest here - 35.26 gCO2e/kWh at
@LAT39.91LON116.39 - and Ireland reads 99 on a grid at 256.54. The factor counts what
sites report buying or generating, not the electricity the grid delivers.

**The bars are the physical side, worldwide - the IEA.** The electricity data centres actually
consume, by source in 2024, counting the local grid's mix rather than contracts: **coal about
30 %**, **renewables 27 %**, **natural gas 26 %**, **nuclear 15 %**, the rest other. Renewables
meet nearly half of the growth in data centre demand to 2030 in its Base Case.

**Hour by hour.** Google matched **66 %** of its data centres' electricity with carbon-free
energy hour by hour in 2024, and nine of its 20 grid regions reached 80 % - a stricter test
than an annual total, and one that counts nuclear as carbon-free where REF does not.

⚠ **Reporting, not metering.** REF is self-reported under Delegated Regulation (EU) 2024/1364
for the first reporting period; nuclear is not counted, so a site on a nuclear grid scores low.

⚠ **Annual matching.** A REF of 1.0 can be met with certificates bought for the year's total
while the site runs on fossil power at night.

⚠ **Read from a chart.** Two-decimal labels from Figure 5; the footnote's count of reporting
sites names WUE rather than REF, so no site count is given here.

⚠ **It does not move under the slider.** One reporting period.

- European Commission, COM(2026) 500, Figure 5 (Council document ST 13443 2026) — https://data.consilium.europa.eu/doc/document/ST-13443-2026-INIT/en/pdf
- IEA, Energy and AI (2025), electricity supply for data centres — https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf
- Google, 2025 Environmental Report, CFE by grid region — https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf

```ttdb-render
id: datacenter-renewable
label: Data Center Renewable Energy
order: 18
status: implemented
kind: place-set
opacity: 1
unit: % of energy reported as renewable
readout: EU average
undated_note: the first EU reporting period - the slider does not apply to it
mark_hint: tap a ring for that country's renewable share
mark_columns: lat lon of a national hub, label, the Renewable Energy Factor as a percent, and the factor as charted
mark: 50.85 4.35 | Belgium | 96 | first reporting period; REF 0.96, three or more data centres reporting
mark: 50.11 8.68 | Germany | 89 | first reporting period; REF 0.89, three or more data centres reporting
mark: 55.40 10.39 | Denmark | 96 | first reporting period; REF 0.96, three or more data centres reporting
mark: 37.98 23.73 | Greece | 100 | first reporting period; REF 1.00, three or more data centres reporting
mark: 40.42 -3.70 | Spain | 94 | first reporting period; REF 0.94, three or more data centres reporting
mark: 60.17 24.94 | Finland | 100 | first reporting period; REF 1.00, three or more data centres reporting
mark: 48.86 2.35 | France | 80 | first reporting period; REF 0.80, three or more data centres reporting
mark: 53.35 -6.26 | Ireland | 99 | first reporting period; REF 0.99, three or more data centres reporting
mark: 45.46 9.19 | Italy | 80 | first reporting period; REF 0.80, three or more data centres reporting
mark: 54.69 25.28 | Lithuania | 81 | first reporting period; REF 0.81, three or more data centres reporting
mark: 52.37 4.90 | Netherlands | 79 | first reporting period; REF 0.79, three or more data centres reporting
mark: 52.23 21.01 | Poland | 59 | first reporting period; REF 0.59, three or more data centres reporting
mark: 48.21 16.37 | Austria | 58 | first reporting period; REF 0.58, three or more data centres reporting
mark: 59.33 18.07 | Sweden | 50 | first reporting period; REF 0.50, three or more data centres reporting
reference_value: EU average | 86 | first reporting period, weighted by each site's energy use
basis: IEA Energy and AI - electricity physically consumed by data centres worldwide, by source, 2024
term_unit: % of data centre electricity
term_columns: id, label, relation, percent
term: coal | coal | measured | 30
term: renewables | renewables | measured | 27
term: gas | natural gas | measured | 26
term: nuclear | nuclear | measured | 15
term: other | other | rest |
whole: 100
precision: 0
legend_note: Rings - share of data centres' energy reported as renewable, by EU country (REF, first reporting period), mostly by contract and certificate; EU 0.86. Bars - what data centres worldwide physically consume, 2024 (IEA): renewables 27 %.
source: European Commission, COM(2026) 500 | https://data.consilium.europa.eu/doc/document/ST-13443-2026-INIT/en/pdf
source: IEA, Energy and AI (2025) | https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf
source: Google, 2025 Environmental Report | https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf
stop: 0 | #f6e3c8
stop: 50 | #c9d98a
stop: 80 | #6fae5a | four-fifths or more
stop: 100 | #1f6b33
bar: coal | #4a4a4a
bar: renewables | #6fae5a
bar: gas | #c49a3a
bar: nuclear | #7a6bb0
bar: other | #b0b0b0
```

---

@LAT32.45LON-99.73 | created:1796083200 | updated:1796083200 | lane:render | relates:supports@LAT1.35LON103.82,refines@LAT33.75LON-84.39,depends_on@LAT30.27LON-97.74
[ew]
conf:150
rev:0
sal:210
touched:1796083200
[/ew]

**Data Center AI Workload** (Implemented - where the AI compute runs)
src: RESEARCH.md §0v (Data Center AI Workload)

Abilene, Texas, because Texas holds more operating AI data-center power than any other region
in the one public database that tracks frontier AI campuses site by site: **1,807 MW across
nine sites**, the largest of them OpenAI's **Stargate Abilene at 824 MW**. The database is
Epoch AI's *AI Data Centers*, built from satellite imagery, permits and public documents.
@LAT33.75LON-84.39 holds data-center capacity of every kind; this is the part built for AI.

**What is drawn - Epoch AI's operating sites, summed by region** (a copy downloaded on
2026-12-01). The **79 sites with a current power figure** draw **16,108 MW**, summed by US state
and, elsewhere, by country - 38 rings, sized by MW, each at its region's largest site: **Texas
1,807**, **Tennessee 1,673** (Colossus 2 alone 1,246, the largest site in the database),
**Ohio 1,662**, **Indiana 1,388**, **Malaysia 1,251**, Virginia 1,044, China 875, down to
Iceland 5. By country the **United States holds 83.2 %**, Malaysia 7.8, China 5.4, the UAE 1.2,
and eight more countries the rest. Sites announced or under construction, with no current
power, are left out. The sums are this store's, re-run by tools/epoch_ai_datacenters.mjs.

**The bars are AI's share of all data-center electricity - the IEA.** Accelerated servers,
the GPU and similar machines used as a proxy for AI, drew **15 % of data-center electricity in
2024** and 24 % of server electricity; the rest of the bar is everything else. In the Base
Case their consumption grows **30 % a year** to 2030, against 9 % for conventional servers,
and makes up almost half of the net increase. The IEA's June 2026 update charts consumption by
AI-optimised data centres tripling from 2025 to 2030. A typical AI-focused data centre uses as
much electricity as 100,000 households; the largest under construction, the IEA says, will use
twenty times as much.

⚠ **A database, not a census.** Epoch tracks major AI data centers; a region with no ring
may run AI in facilities it does not cover, and China's five sites are surely not China's AI
compute.

⚠ **Power, not workload.** Current power is Epoch's estimate of each campus's facility
capacity, not its consumption, and a campus built for AI may run other work. The IEA's 15 % is
itself a proxy.

⚠ **A moving snapshot.** The database is updated continually; the record holds the copy of
2026-12-01 and a re-run on a later download will differ.

⚠ **Rings at the largest site.** A state's ring is every site in it, drawn at one point.

⚠ **It does not move under the slider.** One snapshot and one year's share.

- Epoch AI, AI Data Centers (CC BY 4.0) — https://epoch.ai/data/data-centers
- Epoch AI, AI Data Centers documentation — https://epoch.ai/data/data-centers-documentation
- IEA, Energy and AI (2025) — https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf
- IEA, Key questions on energy and AI, slides, June 2026 — https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf

```ttdb-render
id: datacenter-ai
label: Data Center AI Workload
order: 19
status: implemented
kind: place-set
opacity: 1
unit: MW of operating AI data-center power
readout: regions
undated_note: one snapshot of a database, 2026-12-01 - the slider does not apply to it
mark_hint: tap a ring for that region's AI data centers
mark_size_factor: 0.5
mark_columns: lat lon of the region's largest site, US state or country, MW of current power summed over its operating sites in Epoch AI's database, site count and largest site
provenance: computed
method: this store's sum of Epoch AI's "Current power (MW)" over each operating site, by US state read from the address and otherwise by country, from a copy of the AI Data Centers database downloaded 2026-12-01; sites with no current power are left out.
recompute: node tools/epoch_ai_datacenters.mjs
mark: 32.45 -99.73 | Texas | 1807 | 9 sites; largest OpenAI Stargate Abilene, 824 MW
mark: 35.15 -90.05 | Tennessee | 1673 | 3 sites; largest Colossus 2, 1246 MW
mark: 40.08 -82.81 | Ohio | 1662 | 5 sites; largest Meta Prometheus, 676 MW
mark: 41.72 -86.53 | Indiana | 1388 | 3 sites; largest Anthropic-Amazon New Carlisle, 1037 MW
mark: 1.43 103.63 | Malaysia | 1251 | 4 sites; largest DayOne Nusajaya, 473 MW
mark: 37.52 -77.32 | Virginia | 1044 | 7 sites; largest QTS Richmond 1, 238 MW
mark: 41.03 113.13 | China | 875 | 5 sites; largest VNET Bayin Ulanqab, 221 MW
mark: 41.26 -96.01 | Nebraska | 695 | 4 sites; largest Google Omaha, 237 MW
mark: 33.45 -84.45 | Georgia | 681 | 3 sites; largest Microsoft Fairwater Atlanta, 636 MW
mark: 32.43 -90.13 | Mississippi | 512 | 2 sites; largest Amazon Madison Mega Site, 284 MW
mark: 33.44 -112.36 | Arizona | 449 | 3 sites; largest Microsoft Goodyear, 202 MW
mark: 41.26 -95.86 | Iowa | 427 | 2 sites; largest Google Council Bluffs (East), 237 MW
mark: 42.71 -87.88 | Wisconsin | 369 | 1 site; largest Microsoft Fairwater Wisconsin, 369 MW
mark: 36.31 -95.32 | Oklahoma | 368 | 1 site; largest Google Pryor (North), 368 MW
mark: 45.52 -122.99 | Oregon | 334 | 2 sites; largest Meta-QTS Hillsboro 2, 180 MW
mark: 32.37 -86.30 | Alabama | 299 | 2 sites; largest Meta Montgomery, 153 MW
mark: 43.33 -78.55 | New York | 268 | 2 sites; largest Anthropic Lake Mariner, 210 MW
mark: 24.45 54.38 | United Arab Emirates | 200 | 1 site; largest OpenAI Stargate UAE, 200 MW
mark: 44.74 -93.13 | Minnesota | 178 | 1 site; largest Meta Rosemount, 178 MW
mark: 39.54 -119.44 | Nevada | 161 | 1 site; largest Google Storey County, 161 MW
mark: 43.49 -116.42 | Idaho | 152 | 1 site; largest Meta Kuna, 152 MW
mark: 41.14 -104.82 | Wyoming | 152 | 1 site; largest Meta Cheyenne, 152 MW
mark: 40.31 -112.01 | Utah | 133 | 1 site; largest Meta Eagle Mountain, 133 MW
mark: 33.74 -81.84 | South Carolina | 129 | 1 site; largest Meta Aiken, 129 MW
mark: 34.81 -106.73 | New Mexico | 118 | 1 site; largest Meta Los Lunas, 118 MW
mark: 41.05 -76.23 | Pennsylvania | 108 | 1 site; largest AWS Berwick, 108 MW
mark: 39.10 -94.58 | Missouri | 105 | 1 site; largest Google Kansas City East, 105 MW
mark: 51.71 -0.03 | United Kingdom | 88 | 1 site; largest Google Waltham Cross, 88 MW
mark: 60.63 25.32 | Finland | 75 | 1 site; largest Nebius Mantsala, 75 MW
mark: 1.13 104.05 | Indonesia | 72 | 1 site; largest Oracle Batam, 72 MW
mark: 46.00 -98.53 | North Dakota | 68 | 1 site; largest CoreWeave Ellendale ND, 68 MW
mark: 35.17 -83.92 | North Carolina | 65 | 1 site; largest CoreWeave Marble NC, 65 MW
mark: 39.49 -75.03 | New Jersey | 50 | 1 site; largest Microsoft-Nebius New Jersey, 50 MW
mark: 58.30 7.84 | Norway | 42 | 1 site; largest CoreWeave Norway, 42 MW
mark: -37.81 144.96 | Australia | 41 | 1 site; largest Southgate Melbourne, 41 MW
mark: 37.96 -8.87 | Portugal | 33 | 1 site; largest Start Campus Sines Data Campus, 33 MW
mark: 48.57 2.25 | France | 31 | 1 site; largest Mistral Bruyères-le-Châtel, 31 MW
mark: 63.99 -22.56 | Iceland | 5 | 1 site; largest Nscale Keflavik, 5 MW
basis: IEA Energy and AI - share of data-center electricity drawn by accelerated servers, 2024
term_unit: % of data-center electricity
term_columns: id, label, relation, percent
term: accelerated | accelerated servers (AI proxy) | measured | 15
term: rest | everything else | rest |
whole: 100
precision: 0
legend_note: Rings - operating power of the frontier AI data centers Epoch AI tracks, 16,108 MW at 79 sites, summed by US state and country; the US holds 83 %. Bars - accelerated servers, the IEA's proxy for AI, drew 15 % of data-center electricity in 2024.
source: Epoch AI, AI Data Centers | https://epoch.ai/data/data-centers
source: IEA, Energy and AI (2025) | https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf
source: IEA, Key questions on energy and AI (2026) | https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf
stop: 0 | #efe6f5
stop: 100 | #b79ad6
stop: 500 | #6a3fa0 | five hundred megawatts
stop: 1500 | #2c1150
bar: accelerated | #6a3fa0
bar: rest | #b0b0b0
```

---

@LAT0LON0 | created:1788912000 | updated:1788912000 | lane:render | relates:depends_on@LAT80LON0,supports@LAT26.5LON-70
[ew]
conf:210
rev:0
sal:240
touched:1788912000
[/ew]

**Temperature Zones** (Implemented - the default rendering)
src: RESEARCH.md §1 (Temperature Zones) and §2 (poleward migration)

The five Köppen-Geiger major classes - **A** tropical, **B** arid, **C** temperate,
**D** continental, **E** polar - drawn as translucent areas over land, migrating
poleward as global mean temperature rises.

Authoritative source: **Beck et al. (2023)**, 1 km Köppen-Geiger maps for 1901–2099
from 42 constrained CMIP6 models. Measured share of global land (excluding Antarctica)
that changed major class from **1901–1930 to 1991–2020: ~5%**. Projected from
**1991–2020 to 2071–2099: ~5% (SSP1-2.6), ~8% (SSP2-4.5), ~13% (SSP5-8.5)**. These are
separate transitions and are not additive - a cell may change twice.

⚠ **What is drawn here is a zonal schematic, not that raster.** Real Köppen classes are
not latitude bands: the Sahara and the Congo basin lie at similar latitudes in different
classes, and B is a set of regions rather than a ring. The bands carry the poleward
*migration* honestly and the *geography* badly - and **that is a kept simplification, not a
task deferred.**

The raster is six discrete epochs (four historical, then 2041-2070 and 2071-2099) and this
timeline is continuous from 1926 to 2126, so it cannot cover the slider it would replace:
nothing between 1991-2020 and 2041-2070, and nothing at all past 2099. It is also a 125 MB
archive, which would move the model out of this file into a sidecar and end the
no-build-no-dependency property that makes the corpus claim checkable in the first place.
What the bands demonstrate is the *pattern* - a rendering is a pure function plus a block -
and they demonstrate it as well as the raster would.

So the app **links** the raster rather than loading it. The `source:` line below puts it one
click from the legend, beside the layer that approximates it: a reader who needs the real
geography is told where it lives, and told that this is not it.

The band table below is the **1991–2020 normal** (`reference_year: 2005`), so the drawn
shift is `k x (dT(year) − dT(2005))` and the slider sitting at 2005 draws the table
unmoved. The equator and the poles are fixed; only interior band edges migrate.

Boundary sensitivity **2.0 ° latitude per °C**, from observed tropical widening of
0.25–0.5 °lat/decade against ~0.2 °C/decade warming - a range of 1.25–2.5, and the app
declares the range beside the value it uses. Poleward of 45° the shift is doubled, a
gesture at polar amplification that is deliberately smaller than the 2.5x anomaly ratio at
@LAT80LON0, because an isotherm's position and a warming rate are different quantities and
the meridional temperature gradient converts one into the other. This factor is the weakest
constant in the rendering and nothing in the cited literature pins it.

- Beck et al. 2023, Sci. Data 10, 724 — https://www.nature.com/articles/s41597-023-02549-6
- Data — https://www.gloh2o.org/koppen/
- Staten et al. 2020, BAMS — https://journals.ametsoc.org/view/journals/bams/101/6/BAMS-D-19-0047.1.xml
- Grise & Davis 2020, ACP 20, 5249 — https://acp.copernicus.org/articles/20/5249/2020/

```ttdb-render
id: temperature-zones
label: Temperature Zones
order: 22
status: implemented
kind: zonal-class
domain: land
opacity: 0.45
reference_year: 2005
readout: poleward zone shift
shift_deg_per_c: 2.0
shift_range: 1.25 2.5
polar_factor: 2.0
polar_from: 45
band: A | Tropical | #cf4b3a | 0 15 | 0 15
band: B | Arid | #d99a34 | 15 30 | 15 30
band: C | Temperate | #4f9b57 | 30 45 | 30 48
band: D | Continental | #3f7fa6 | 45 68 | none
band: E | Polar | #9db2c4 | 68 90 | 48 90
source: Beck et al. 2023, the 1 km raster these bands approximate | https://www.gloh2o.org/koppen/
```

---

@LAT80LON0 | created:1788912000 | updated:1788912000 | lane:render | relates:supports@LAT0LON0,measures@LAT-50LON60
[ew]
conf:245
rev:0
sal:230
touched:1788912000
[/ew]

**Surface Temperature Anomaly** (Implemented)
src: RESEARCH.md §3 (Surface Temperature Anomaly)

Zonal-mean warming relative to 1850–1900. Placed at 80°N because that is where the
anomaly is largest and where the *pattern* is decided.

The best-constrained field in the set: three independent observational products agree,
and the shape - Arctic maximum, Southern Ocean minimum - is a robust result of both
observation and models rather than a fitted curve.

⚠ **The Arctic factor here is 2.5, and the number everyone quotes is 3.9. That is not an
error, it is two different quantities.** Rantanen et al. (2022) report the Arctic warming
**nearly four times the global rate over 1979–2021** - a ratio of *linear trends over one
43-year window*, during which Arctic warming was unusually fast. What this rendering needs
is a ratio of *cumulative anomalies since 1850–1900*, which is a smaller number, and one
that CMIP6 projects to fall further: assessed Arctic amplification indices run **1.8–2.4
for future periods** and 2–3 for present conditions, while NOAA's Arctic Report Card 2025
states Arctic temperature has risen at **more than double the global rate since 2006**.
So the profile uses **2.5** - above the projected range, below the observed trend ratio.
Multiplying a 3.9 trend ratio by a cumulative global anomaly would have shown the Arctic
at +12.9 °C in 2126, which no assessment supports; the store's constraint that a
measurement and a model output are never printed alike is what caught it.

**2024 was the first calendar year above 1.5 °C** at ~1.55 °C; 2025 ran ~1.42 ± 0.12 °C
(Jan–Aug); the WMO consolidated 2023–2025 three-year mean is **1.48 ± 0.13 °C**, and
2015–2025 were the eleven warmest years on record.

The `gmst` series below is the shared driver for this rendering, for the zone migration
at @LAT0LON0 and for the permafrost extent at @LAT68.75LON161.4. **Its observed half is one
series - the past does not branch.** Its future half does: the five `scenario` lines are
the five illustrative SSPs of **AR6 WGI Table SPM.1**, each `future` anchor is that table's
*best estimate* for the 20-year period the anchor centres (2050 for 2041–2060, 2090 for
2081–2100), and the assessed *very likely* range rides on the `scenario` line beside it,
where the app shows it under the selector.

**SSP1-1.9 falls after mid-century** - 1.6 °C at 2050 against 1.4 °C at 2090 - and that is
the table, not a slip. It is the only branch that peaks inside the slider, and the only
place this app draws warming going down.

The 2126 anchor of every branch is the **2041–2060 → 2081–2100 trend continued to 2126,
rounded to 0.1 °C**, which is past the end of the AR6 assessment. It is marked `extended`,
not `projected` - the app lowers its displayed confidence there rather than quietly drawing
the same line. Straight-line extension is a *shape* assumption and a poor one on the low
branches, where the physics is a plateau and not a slope.

- WMO State of the Global Climate 2025 — https://wmo.int/news/media-centre/wmo-confirms-2025-was-one-of-warmest-years-record
- IPCC AR6 WGI SPM, Table SPM.1 — https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/
- Rantanen et al. 2022 (the 3.9 trend ratio) — https://www.nature.com/articles/s43247-022-00498-3
- Chylek et al. 2022, observed vs CMIP6 amplification — https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2022GL099371
- NOAA Arctic Report Card 2025 — https://arctic.noaa.gov/report-card/report-card-2025/
- HadCRUT5 — https://www.metoffice.gov.uk/hadobs/hadcrut5/ · GISTEMP v4 — https://data.giss.nasa.gov/gistemp/ · Berkeley Earth — https://berkeleyearth.org/data/

```ttdb-render
id: temperature-anomaly
label: Surface Temperature Anomaly
order: 23
status: implemented
kind: zonal-field
domain: global
opacity: 0.55
unit: C above 1850-1900
baseline: 1850-1900
amp: -90 | 0.8
amp: -60 | 0.6
amp: -30 | 0.8
amp: 0 | 0.9
amp: 30 | 1.0
amp: 60 | 1.5
amp: 70 | 2.0
amp: 90 | 2.5
readout: 85 | Arctic
source: IPCC AR6 WGI, Table SPM.1 | https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/
source: HadCRUT5 | https://www.metoffice.gov.uk/hadobs/hadcrut5/
stop: -0.5 | #3a6ea8
stop: 0.0 | #ece9e0
stop: 2.0 | #e2af4b
stop: 4.5 | #c74f2e
stop: 9.0 | #6a1c14
stop: 16.0 | #2b0705
gmst: 1926 | 0.15 | observed
gmst: 1950 | 0.20 | observed
gmst: 1975 | 0.28 | observed
gmst: 2000 | 0.65 | observed
gmst: 2015 | 1.00 | observed
gmst: 2024 | 1.48 | observed
scenario_period: 2081-2100
scenario_columns: id, label, AR6 best estimate for scenario_period, AR6 very likely range for scenario_period
scenario: SSP1-1.9 | very low emissions | 1.4 | 1.0-1.8
scenario: SSP1-2.6 | low emissions | 1.8 | 1.3-2.4
scenario: SSP2-4.5 | intermediate emissions | 2.7 | 2.1-3.5
scenario: SSP3-7.0 | high emissions | 3.6 | 2.8-4.6
scenario: SSP5-8.5 | very high emissions | 4.4 | 3.3-5.7
future: SSP1-1.9 | 2050 | 1.60 | projected
future: SSP1-1.9 | 2090 | 1.40 | projected
future: SSP1-1.9 | 2126 | 1.20 | extended
future: SSP1-2.6 | 2050 | 1.70 | projected
future: SSP1-2.6 | 2090 | 1.80 | projected
future: SSP1-2.6 | 2126 | 1.90 | extended
future: SSP2-4.5 | 2050 | 2.00 | projected
future: SSP2-4.5 | 2090 | 2.70 | projected
future: SSP2-4.5 | 2126 | 3.30 | extended
future: SSP3-7.0 | 2050 | 2.10 | projected
future: SSP3-7.0 | 2090 | 3.60 | projected
future: SSP3-7.0 | 2126 | 5.00 | extended
future: SSP5-8.5 | 2050 | 2.40 | projected
future: SSP5-8.5 | 2090 | 4.40 | projected
future: SSP5-8.5 | 2126 | 6.20 | extended
```

---

@LAT19.54LON-155.58 | created:1788912000 | updated:1788998400 | lane:render | relates:supports@LAT80LON0,supports@LAT22.75LON-158
[ew]
conf:205
rev:2
sal:200
touched:1788998400
[/ew]

**Atmospheric CO2** (Implemented - the seasonal breathing, and the first computed number here)
src: RESEARCH.md §4 (Atmospheric CO2)

Mauna Loa Observatory, 19.54°N 155.58°W. The best-measured quantity in the set and the
only one with a continuous instrumental record kept by one method at one site since
**March 1958** (C. D. Keeling).

**2025 annual mean 427.09 ppm.** The **May 2025 seasonal peak passed 430 ppm for the
first time** - Scripps 430.2, NOAA GML 430.5, up 3.5 and 3.6 ppm on May 2024. Ice cores
(EPICA Dome C, Law Dome) extend the record to 800,000 years and place the present value
outside that entire range.

⚠ **The mean field is still not drawn, and should never be.** CO2 is nearly uniform - the
pole-to-pole gradient is a few ppm against a 427 ppm background - so as a translucent shell
it is a flat colour that says nothing. What is drawn instead is the **seasonal breathing**:
the peak-to-trough swing of the annual cycle, **~18 ppm at Barrow** falling to **~1 ppm
across the Southern Ocean**, because the swing is Northern Hemisphere land vegetation and
the Southern Hemisphere has little. The source/sink flux map is a different dataset and is
still not drawn.

**This is the first number in this store that is not a transcription.** Every other value
here is copied from somebody's assessment and can be checked by reading their document. The
per-station amplitudes are not published that way - they exist as monthly series - so this
ladder is **computed**, by this store's own arithmetic, under a rule adopted deliberately
and recorded in `umwelt.constraints`: a computed value is never printed like a transcribed
one, and it declares its method and what re-runs it.

**The method, precisely enough to re-run.** NOAA GML CCGG **surface flask monthly means** -
one programme for every site, so the ladder is on one basis - over **2013-2024**. Per site:
detrend with a **centred 13-term moving average** (half weight on the end months), average
the residual by calendar month, take **max minus min** of those twelve numbers. A site needs
six complete years per calendar month or it is dropped, which drops Christmas Island and
leaves nothing between 19.5°N and 14.2°S. Latitudes are NOAA's own, read from the site
headers. `tools/co2_amplitude.mjs` does exactly this and prints the ladder.

⚠ **The first method was wrong, and this store nearly recorded it.** Detrending by
subtracting each *year's mean* leaves the secular rise - about 2.5 ppm/yr - inside the year
as a sawtooth of roughly that size. At Barrow, against an 18 ppm cycle, it barely shows. At
the South Pole, against a 1 ppm cycle, it *is* the answer: that method returned **2.7 ppm
peaking in December and troughing in February**, which is not a seasonal cycle at all but
the trend wearing one. The moving average fixed it and the South Pole came back at
**1.3 ppm peaking in September**, the southern spring. Nothing in this store would have
caught it. That is the cost of the decision, paid on its first number: a transcribed value
is checked by reading a document, and a computed one only by recomputing it.

⚠ **`conf` fell from 250 to 205, and that is the point.** 250 described the *measurement* -
CO2 is the best-characterised quantity here. What this record now draws is not the
measurement but arithmetic on it, and the arithmetic has a failure mode the measurement does
not. The prose still transcribes 427.09 ppm and the 430 ppm peak at full confidence; one
`conf` cannot carry both kinds of number, which is @LAT26.6LON-70.1 recurring in a new
place. EPS rises from **4 to 39**, the metric correctly saying *attend to this* about a
number that did not exist here yesterday.

⚠ **It does not move under the slider.** The ladder is a 2013-2024 climatology, not a
function of temperature, so `scale: none` holds it still while the year changes. The
amplitude is itself growing over time - this layer does not draw that and does not claim to.

- NOAA GML trends — https://gml.noaa.gov/ccgg/trends/
- Keeling Curve — https://keelingcurve.ucsd.edu/
- Scripps, 430 ppm — https://scripps.ucsd.edu/news/annual-carbon-dioxide-peak-passes-another-milestone
- Global Carbon Budget (fluxes) — https://globalcarbonbudget.org/
- NOAA GML baseline observatories — https://gml.noaa.gov/ccgg/about/co2_measurements.html
- NOAA GML CCGG surface flask, monthly — https://gml.noaa.gov/aftp/data/trace_gases/co2/flask/surface/txt/

```ttdb-render
id: co2
label: Atmospheric CO2
order: 24
status: implemented
kind: zonal-field
scale: none
domain: global
opacity: 0.5
unit: ppm
provenance: computed
method: this store's own arithmetic on NOAA GML CCGG surface flask monthly means, 2013-2024 - detrend with a centred 13-term moving average, average the residual by calendar month, take max minus min. Six complete years per month required or the site is dropped.
recompute: node tools/co2_amplitude.mjs
readout: 71 | seasonal swing at Barrow
undated_note: a 2013-2024 climatology - the slider does not apply to it, and the swing is itself growing
amp: 90 | 16.8
amp: 82.5 | 16.8
amp: 71.3 | 18.4
amp: 53.3 | 15.3
amp: 38.8 | 11.5
amp: 19.5 | 7.0
amp: -14.2 | 1.4
amp: -40.7 | 1.1
amp: -64.8 | 1.8
amp: -90 | 1.3
source: NOAA GML CCGG surface flask, monthly | https://gml.noaa.gov/aftp/data/trace_gases/co2/flask/surface/txt/
source: NOAA GML baseline observatories | https://gml.noaa.gov/ccgg/about/co2_measurements.html
stop: 0 | #f2efe6
stop: 3 | #bcd3a6
stop: 8 | #6aa84f
stop: 14 | #2f7a3e
stop: 19 | #14532b
```

---

@LAT0LON-140 | created:1788912000 | updated:1788998400 | lane:render | relates:derived_from@LAT72.58LON-38.46,derived_from@LAT-75LON-106.75,derived_from@LAT67.9LON18.57,derived_from@LAT-50LON60
[ew]
conf:220
rev:1
sal:190
touched:1788998400
[/ew]

**Sea Level Rise** (Implemented - as a composition of its parts, not as a map)
src: RESEARCH.md §5 (Sea Level Rise)

Central equatorial Pacific - satellite altimetry is global, and this is the middle of the
largest basin it measures.

The rate has **roughly doubled in three decades**: ~2.1 mm/yr in 1993, ~4.5 mm/yr in 2023,
for a total of **+111 mm** over the 1993–2023 altimetry record. About two-thirds of recent
rise is water added by melting ice; the rest is thermal expansion - which makes this
record a *sum* of the ice records and @LAT-50LON60 rather than an independent observation,
and the edges say so.

AR6 projection to 2100 relative to 1995–2014: **0.28–0.55 m** (SSP1-1.9) to
**0.63–1.01 m** (SSP5-8.5).

**The parts of the sum, and which is largest.** This record adds up four others, and the
edges name them: @LAT72.58LON-38.46 Greenland, @LAT-75LON-106.75 Antarctica,
@LAT67.9LON18.57 mountain glaciers, and @LAT-50LON60 for the thermal expansion that is not
ice at all. The largest of the three ice terms is the **glaciers** - GlaMBIE puts their
2000–2023 loss about 18% above Greenland's and more than twice Antarctica's - and they were
the last of the four to get a record, having spent this store's first weeks as one word in
another record's title with no number under it.

⚠ **Rendering note. What is drawn here is the sum's *parts*, and it is not a map.** Sea
level is not uniform - regional rates differ several-fold - so a globe layer would have to
draw the altimetry field, and a coastal-inundation layer would additionally need elevation
this app's schematic outlines cannot support. Neither is drawn and neither is promised.
What *is* drawn is the thing this record already claimed to be: a **sum**, with its terms
side by side. It renders off the globe, because a budget is not a place.

⚠ **One basis, and the reason the other numbers are not on it.** The three land-ice terms
appear here on the **GlaMBIE 2000-2023** basis, which is the only common period this store
holds a comparison on: glaciers about **18% above Greenland's** and **more than twice
Antarctica's**. The absolute values elsewhere in this store are *not* on that basis -
Greenland's +16.0 mm is 1972-2025 and Antarctica's +13.5 mm is 1979-2024 - so stacking
those three would be a chart of three different periods presented as one budget. Only the
reference term carries a measured absolute; the others are the app dividing it by the
ratios above, and Antarctica's is an **upper bound**, drawn open, because *more than twice*
is an inequality and not a value.

⚠ **Thermal expansion is drawn as an empty slot.** It is the largest single contribution of
any kind, and `@LAT-50LON60` holds no number for it - only *>90% of excess heat* and a
record-high imbalance, which are not millimetres. This store does say elsewhere that about
**two-thirds** of recent rise is added water and the rest is thermal expansion, but that is
undated *recent* and not the GlaMBIE period, so putting it in this composition would import
exactly the period-mixing the paragraph above refuses. The slot stays empty and says so,
which is the honest shape of a gap.

- NASA Sea Level Change Portal — https://sealevel.nasa.gov/
- Hamlington et al. 2024, Comms. Earth Environ. — https://www.nature.com/articles/s43247-024-01761-5
- AR6 sea level projection tool — https://sealevel.nasa.gov/ipcc-ar6-sea-level-projection-tool
- IPCC AR6 WGI Ch. 9 — https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/
- WGMS glacier mass balance — https://wgms.ch/
- GlaMBIE, community estimate 2000–2023, Nature 2025 — https://www.nature.com/articles/s41586-024-08545-z

```ttdb-render
id: sea-level
label: Sea Level Rise
order: 25
status: implemented
kind: composition
basis: 2000-2023
unit: mm
reference: glaciers
readout: land-ice terms on one basis
offglobe_note: a sum is not a place - this one is drawn beside the globe, not on it
term_columns: id, label, relation, factor, locus
term_note: relation says how the source states this term against the reference. reference - the measured absolute, in unit. ratio_to_ref - the reference is factor times this term. ratio_min - the reference is more than factor times this term, so this term is an upper bound and is drawn open. unrecorded - the store holds no number and the slot is drawn empty.
term: glaciers | Mountain Glaciers | reference | 18 | @LAT67.9LON18.57
term: greenland | Greenland Ice Sheet | ratio_to_ref | 1.18 | @LAT72.58LON-38.46
term: antarctic | Antarctic Ice Sheet | ratio_min | 2 | @LAT-75LON-106.75
term: thermal | Thermal expansion | unrecorded | 0 | @LAT-50LON60
source: GlaMBIE, Nature 2025 | https://www.nature.com/articles/s41586-024-08545-z
source: NASA Sea Level Change Portal | https://sealevel.nasa.gov/
bar: reference | #3f6fa8
bar: derived | #6d97c4
bar: bound | #9ab4d0
bar: empty | #6f6f6f
```

---

@LAT82LON-140 | created:1788912000 | updated:1789084800 | lane:render | relates:supports@LAT80LON0
[ew]
conf:235
rev:2
sal:160
touched:1789084800
[/ew]

**Arctic Sea Ice** (Implemented - on area, which is the quantity its rate was always quoted in)
src: RESEARCH.md §6 (Arctic Sea Ice)

Beaufort Sea, where the September ice edge retreats.

September minimum trend **1979–2025: −12.1% per decade** against the 1981–2010 average.
The **2025 minimum was 4.60 million km² on 10 September**, tied tenth-lowest with 2008
and 2010 in the 47-year satellite record.

The reason to draw it is the part that complicates the story: NSIDC reports **no
significant trend in the September minimum over 2007–2025**, while every year after 2006
still sits below every year before it. A step, then a plateau, on top of a long decline -
and an area rendering shows that shape where a trend line hides it.

**The per-degree sensitivity exists and is sourced.** Niederdrenk and Notz (2018), quoted
in Stroeve and Notz (2018), give **3.3-4 million km² of September sea ice lost per °C of
annual mean global warming**, against **~1.6 million km² per °C for March**. AR6 defines
*practically ice-free* as **below 1 million km²**, and assesses the Arctic *likely* to be
practically ice-free in September at least once before 2050 under all five illustrative
scenarios, and in the 2081-2100 mean under SSP2-4.5, SSP3-7.0 and SSP5-8.5 but not under
the lowest. That is a rate indexed to global mean temperature - exactly what @LAT80LON0
produces - so nothing about *time* stops this layer either.

**The missing number was one column away - and finding it showed the blocker had been
rewritten wrong.** NSIDC's Sea Ice Index publishes September **extent and area side by side
in the same file**, every year since 1979. **September 2025: area 3.08 million km², extent
4.75.** But the previous blocker here claimed the published sensitivity *"is quoted for
sea-ice AREA"*, and it is not. The source sentence reads, verbatim: *"3.3-4 million km2 of
September Arctic sea ice are lost per °C of annual mean global warming"* - **"sea ice",
with no quantity named.** That distinction was asserted by this record, not by Stroeve and
Notz. Correcting one blocker introduced a different error into it.

⚠ **The published figure is almost certainly extent, and the observations say so.**
Regressed against this store's own global-mean series over 1979-2025, September **area**
falls **1.96 ± 0.44** million km² per °C and September **extent** falls **3.03 ± 0.54**.
The published 3.3-4.0 overlaps the extent range and misses the area range entirely. Applying
it to an area anchor - which is what this record was about to do - back-projected 1979 at
**6.9-7.7 million km²** against a measured **4.58**. The layer was built, checked against the
observation it should reproduce, and failed. That check is the only reason this is not
shipped wrong.

**So the sensitivity is computed rather than transcribed**, under the rule adopted at
@LAT51.68LON0.2, and computed on **the quantity this layer actually draws**: September
sea-ice *area*, against the same series the slider drives it with, so the rate is calibrated
to the very anchors that will move it. **1.5 to 2.4 million km² per °C**, the 95% interval on
the fitted slope, drawn as two edges with the assessment's width between them.

⚠ **It anchors on the fit, not on one year's weather.** The reference is the regression's
**fitted** September area for 2025, **2.66**, not the observed **3.08**; the residual of
**+0.42** is why 2025 came tenth-lowest rather than lowest. Anchoring a fitted slope to a
single observed year would have been a fit and a point pretending to be one line. Back-
projected to 1979 the layer now gives **4.4-5.4** against the measured **4.58**, inside the
band it declares.

⚠ **Three numbers here are all "September 2025 sea ice" and none is interchangeable.**
**4.60** is the *daily minimum extent*, reached on 10 September - the number the news
reports. **4.75** is the *September monthly mean extent*. **3.08** is the *September monthly
mean area*, and **2.66** is the fitted value of that last one. They stay in this record
together because keeping them apart is the whole job.

⚠ **The cap is as crude here as it is for permafrost, and for the same reason.** Real sea ice
is not a circle around the pole - it retreats first on the Atlantic side. Drawn as a cap it
carries the *area* honestly and the *shape* badly. Drawing the geography would need the
monthly concentration grid the original blocker asked for, which remains true of a
**different** rendering than this one.

⚠ **Below 1 million km² the layer stops printing a number.** AR6 defines *practically
ice-free* as area below that, and assesses it *likely* at least once before 2050 under all
five illustrative scenarios. This layer draws a **September mean**, not a single year, so it
crosses the floor later than "at least once" would - and at the floor the readout gives the
store's words instead of a figure, because a line fitted to the observed era has nothing to
say about the last of the ice.

⚠ **The step and the plateau are not drawn.** NSIDC reports **no significant trend in the
September minimum over 2007-2025** while every year after 2006 sits below every year before
it. One linear rate cannot show a step followed by a plateau. That shape is why this record
is worth having and it is still not rendered.

- NSIDC 2025 analysis — https://nsidc.org/sea-ice-today/analyses/2025-arctic-sea-ice-minimum-squeezes-ten-lowest-minimums
- Sea Ice Index — https://nsidc.org/data/g02135
- NASA indicator — https://science.nasa.gov/earth/explore/earth-indicators/arctic-sea-ice-minimum-extent/
- Stroeve & Notz 2018, Environ. Res. Lett. 13 103001 — https://iopscience.iop.org/article/10.1088/1748-9326/aade56
- IPCC AR6 WGI Ch. 9 — https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/
- NSIDC, area vs extent — https://nsidc.org/learn/ask-scientist/what-difference-between-sea-ice-area-and-extent
- Sea Ice Index monthly data, September — https://noaadata.apps.nsidc.org/NOAA/G02135/north/monthly/data/N_09_extent_v4.0.csv

```ttdb-render
id: sea-ice
label: Arctic Sea Ice
order: 26
status: implemented
kind: zonal-extent
domain: ocean
hemisphere: north
opacity: 0.5
season: September
unit: million km2
reference_year: 2025
reference_area: 2.66
decline_area_per_c: 1.5 2.4
area_floor: 1.0
provenance: computed
method: the reference area and the rate are both this store's least-squares fit of NSIDC Sea Ice Index September monthly AREA, 1979-2025, against this store's own gmst anchors - slope 1.96 with a 95% interval of 1.5 to 2.4, and the reference is the fitted value at 2025 rather than the observed 3.08. Computed because the published 3.3-4.0 figure says only "sea ice" and matches the EXTENT regression, not the area one. The 1.0 floor is transcribed from AR6.
recompute: node tools/sea_ice_sensitivity.mjs
floor_label: practically ice-free - below the area AR6 defines, where a line fitted to the observed era says nothing
readout: September sea-ice area
quantity_note: area, not extent - the same September has a 4.75 monthly mean extent and a 4.60 daily minimum extent, and the layer is built on none of those
source: NSIDC Sea Ice Index, monthly area | https://noaadata.apps.nsidc.org/NOAA/G02135/north/monthly/data/N_09_extent_v4.0.csv
source: Stroeve & Notz 2018, ERL 13 103001 | https://iopscience.iop.org/article/10.1088/1748-9326/aade56
source: IPCC AR6 WGI Chapter 9 | https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/
stop: 0.0 | #ffffff
stop: 0.35 | #cfe3ef
stop: 0.7 | #8fc3dd
stop: 1.0 | #d8ecf6
```

---

@LAT-50LON60 | created:1788912000 | updated:1788998400 | lane:render | relates:supports@LAT80LON0,supports@LAT0LON-140
[ew]
conf:230
rev:1
sal:180
touched:1788998400
[/ew]

**Ocean Heat and Earth Energy Imbalance** (Implemented - as where the energy went, not as a field)
src: RESEARCH.md §7 (Ocean Heat and Energy Imbalance)

Southern Ocean, Indian sector - the dominant region of ocean heat uptake.

**More than 90% of the excess heat trapped by greenhouse gases is stored in the ocean**,
and that warming has accelerated sharply in recent decades. The WMO *State of the Global
Climate 2025* names **Earth energy imbalance as a key indicator for the first time** and
reports it at a **record high in 2025**.

This is the closest thing in the set to the *cause* term. Surface temperature is what the
imbalance has already done; the imbalance is what is still owed - which is why it carries
higher salience than its visual interest would suggest.

**Where the energy went, 1971-2018.** AR6 WGI Chapter 7 partitions the global energy
inventory: **ocean 91%**, **land 5%**, **ice sheets and glaciers 3%**, **atmosphere 1%**.
The inventory grew by **435 [325 to 545] ZJ** over that period, a heating rate of
**0.57 [0.43 to 0.72] W/m²**. That is what is drawn here - four shares of one whole, on
one basis, adding to all of it.

⚠ **The field is still not drawn, and this is not it.** A 0-2000 m ocean heat grid is a
map; the top-of-atmosphere imbalance is not a surface field at all, and neither is drawn.
What is drawn is the *partition* - the answer to *where does it go* - which needs no grid
because it is not a place. It renders beside the globe for the same reason @LAT0LON-140
does.

⚠ **A second partition exists and is deliberately not blended in.** von Schuckmann et al.
(2023) give **ocean ~89%, land ~6%, cryosphere ~4%, atmosphere ~1%** over **2006-2020**,
with the imbalance at **0.76 ± 0.2 W/m²** for that period against **0.48 ± 0.1 W/m²** for
1971-2020. Those are a different period and a different assessment, and averaging them with
the AR6 set would produce a partition belonging to neither. One basis is declared in the
block and the other is recorded here, which is where a second estimate goes.

⚠ **This composition has a whole and @LAT0LON-140 does not.** The four shares are the
complete inventory and sum to 100%, so the bars are shares *of the whole*. Sea level's terms
are missing one, so there is no whole for them to be shares of and they are drawn against
the reference instead. The app reads which case it is from the store's `whole:` key, and the
legend prints what the terms actually account for - so a set that fails to add up says so
rather than looking tidy.

- WMO 2025 — https://wmo.int/news/media-centre/wmo-confirms-2025-was-one-of-warmest-years-record
- NOAA NCEI ocean heat content — https://www.ncei.noaa.gov/access/global-ocean-heat-content/
- Cheng et al. annual update — https://link.springer.com/article/10.1007/s00376-025-4541-3
- IPCC AR6 WGI Ch. 7, the Earth's energy budget — https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/
- von Schuckmann et al. 2023, ESSD — https://essd.copernicus.org/articles/15/1675/2023/

```ttdb-render
id: ocean-heat
label: Ocean Heat and Energy Imbalance
order: 27
status: implemented
kind: composition
basis: 1971-2018
unit: %
whole: 100
reference: ocean
readout: where the excess energy went
offglobe_note: a partition is not a place - the 0-2000 m field and the imbalance itself are still not drawn
term_columns: id, label, relation, value or factor, locus
term_note: measured - the term carries its own assessed share in unit. The other relations are at @LAT0LON-140, which has no whole and states its terms against a reference instead.
term: ocean | Ocean | measured | 91 | @LAT-50LON60
term: land | Land | measured | 5 | @LAT0LON0
term: ice | Ice sheets and glaciers | measured | 3 | @LAT-75LON-106.75
term: atmosphere | Atmosphere | measured | 1 | @LAT80LON0
source: IPCC AR6 WGI, Chapter 7 | https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/
source: NOAA NCEI ocean heat content | https://www.ncei.noaa.gov/access/global-ocean-heat-content/
bar: reference | #2f6a7a
bar: derived | #4f8c9c
bar: bound | #86b0bb
bar: empty | #6f6f6f
```

---

@LAT22.75LON-158 | created:1788912000 | updated:1788998400 | lane:render | relates:derived_from@LAT19.54LON-155.58
[ew]
conf:235
rev:1
sal:140
touched:1788998400
[/ew]

**Ocean Acidification** (Planned - the zonal quantity was found, and it is not on a drawable basis)
src: RESEARCH.md §8 (Ocean Acidification)

Station ALOHA, 22°45'N 158°W - the Hawaii Ocean Time-series site.

Mean surface ocean pH has fallen **~0.10–0.11 units** since pre-industrial, roughly 8.2 to
8.1 on the total scale. Because pH is logarithmic that is a **~30% increase in
hydrogen-ion concentration**.

Nearly as well understood as CO2 itself, and for the same reason: it is carbonate
chemistry, a laboratory-verifiable reaction driven by the record at
@LAT19.54LON-155.58, not an emergent model result. Two long time series pin it -
HOT/ALOHA here and BATS at 31.7°N 64.2°W.

**The zonal quantity exists: aragonite saturation, not pH.** pH is close to uniform across
latitude; **Ω_arag** is not, and it has a threshold that pH does not - **Ω = 1**, below
which aragonite dissolves. Jiang et al. (2015) give the climatology: surface Ω_arag in the
open ocean is **always supersaturated, 1.1 to 4.2**, **above 2.0 between 40°N and 40°S**
(2.0-4.2), falling **below 1.5 in polar areas**. That is a real poleward gradient with a
real edge, and it is the rendering this record wants.

⚠ **What stops it is the shape of the published numbers, twice over.** First, the gradient
is reported as **band ranges** - *2.0-4.2 between 40°N and 40°S*, *below 1.5 polar* - and a
`zonal-field` needs values *at latitudes*. Turning the former into the latter means
inventing the intermediate anchors, which is the one thing this store does not do. Second,
the decline is **-0.40 ± 0.37% per year** over 1989-1998 to 1998-2010, for waters shallower
than 100 m rather than the surface - a per-*year* rate, on a slightly different quantity,
and Ω is driven by dissolved CO2 rather than by temperature, so it cannot ride the slider
the way every drawn layer here does. A per-year rate run to 2126 is the same fault that
stops @LAT82LON-140.

**What would unblock it** is a zonal ladder of surface Ω at stated latitudes on one
climatology, and a sensitivity indexed either to the scenario or to atmospheric CO2 - which
is @LAT19.54LON-155.58, already in this store. Neither is a grid. This record's old blocker
asked for a gridded pH climatology and would have been satisfied by the wrong thing.

- NOAA — https://www.noaa.gov/education/resource-collections/ocean-acidification
- HOT / Station ALOHA — https://hahana.soest.hawaii.edu/hot/
- BATS — https://bats.bios.asu.edu/
- Observational synthesis — https://tos.org/oceanography/article/acidification-of-the-global-surface-ocean-what-we-have-learned-from-observations
- Jiang et al. 2015, Global Biogeochem. Cycles — https://agupubs.onlinelibrary.wiley.com/doi/10.1002/2015gb005198
- NOAA OA Program summary — https://oceanacidification.noaa.gov/oap_pubs/climatological-distribution-of-aragonite-saturation-state-in-the-global-oceans/

```ttdb-render
id: ocean-ph
label: Ocean Acidification
order: 28
status: planned
kind: field
blocker: pH is near-uniform; the zonal quantity is aragonite saturation, and its published form is band ranges rather than values at latitudes, with a per-year decline rate on a slightly different depth range. Needs a zonal ladder on one climatology plus a sensitivity indexed to CO2 or to the scenario - not the gridded pH climatology the old blocker asked for.
```

---

@LAT72.58LON-38.46 | created:1788912000 | updated:1789084800 | lane:render | relates:supports@LAT0LON-140,supports@LAT80LON0
[ew]
conf:240
rev:3
sal:170
touched:1788984000
[/ew]

**Greenland Ice Sheet** (Planned - and the first blocker here that survived being tested)
src: RESEARCH.md §9.1 (Greenland Ice Sheet)

Summit Camp, Greenland, 72.58°N 38.46°W.

| Period | Mean balance | Sea-level contribution |
|---|---|---|
| 1972–2025 | −107 Gt/yr | +16.0 mm |
| 2002–2025 (GRACE) | ~−264 Gt/yr | — |
| Sep 2024 – Aug 2025 | −129 ± 50 Gt | — |

The first two rows differ because the *periods* differ, not because the sources disagree:
the loss is concentrated in the satellite era. The 2025 balance came in about 9% below the
recent ~152 Gt/yr average, buffered by high spring and summer precipitation **despite
record spring and summer temperatures** - a clean illustration of why one year is not a
trend, and worth keeping in the record for exactly that reason.

`conf:240` because sign, size and mechanism are all settled here. Mass loss is *virtually
certain*; altimetry, gravimetry and the input-output method reconcile inside their stated
errors; and the balance is dominated by surface melt, which is measured where it happens.
What is *not* settled - the ice sheet's threshold behaviour over centuries - lies outside
this timeline and is not asserted by this record.

**`rev:2` marks a record that was carrying three subjects.** Until 2026-09-09 this was
*Ice Sheets and Glaciers* at `conf:225`: two ice sheets that share a phase and nothing else,
and a word in the title for a third term it held no number for. The ice sheets came apart
into this record and @LAT-75LON-106.75, scoring EPS **10** and **78** where together they
had scored 20 - a number belonging to neither. The word in the title took longer to honour:
mountain glaciers are @LAT67.9LON18.57, and they are larger than either ice sheet.

⚠ **This is the first blocker here to survive being tested, and it survives for a slightly
different reason than it gives.** Six others were checked by attempting the drawing and five
were wrong (@LAT51.58LON0.1). This one said *needs per-basin mass-balance geometry; one
number for an ice sheet is a number, not a map* - and the conclusion holds, but the binding
constraint is not the geometry. **IMBIE resolves Greenland as one ice sheet.** IMBIE-3
(Otosaka et al. 2023) reports **169 ± 9 Gt/yr over 1992-2020** for the whole of it and
publishes no drainage-basin table, and it does not quantify the split between surface melt
and ice discharge either, because only three input-output datasets overlap and they differ
by a median of 28.5 Gt/yr. So the drainage basins could be drawn tomorrow and there would be
nothing to colour them with.

That is why the route @LAT-75LON-106.75 took is closed here: Antarctica is drawn in sectors
because IMBIE *publishes* three of them with separate balances. And it is why the route
@LAT67.9LON18.57 took is closed too: glaciers are drawn as 19 regions because GlaMBIE
publishes 19 regions. **Greenland has no region set, and a rendering cannot invent one.**

**What is published instead is variability, and it is startling.** Within that 169 ± 9 Gt/yr
mean, IMBIE-3 records annual loss ranging from **86 Gt/yr in 2017 to 444 Gt/yr in 2019** -
a factor of five between two years two years apart. A single mean over this record hides
that completely, which is the same fault @LAT26.6LON-70.1 describes, appearing here in
*time* rather than in subject. Recorded, not drawn: this timeline steps in 30-year normals
and cannot show a two-year swing without claiming a resolution it does not have.

- Copernicus ice-sheet indicators — https://climate.copernicus.eu/climate-indicators/ice-sheets
- NOAA Arctic Report Card 2025 — https://arctic.noaa.gov/report-card/report-card-2025/greenland-ice-sheet-2025/
- IMBIE — https://imbie.org/ · GRACE-FO — https://grace.jpl.nasa.gov/
- IMBIE-3, Otosaka et al. 2023, ESSD — https://essd.copernicus.org/articles/15/1597/2023/
- IMBIE drainage basins — https://imbie.org/imbie-3/drainage-basins/

```ttdb-render
id: greenland-ice
label: Greenland Ice Sheet
order: 29
status: planned
kind: mass
blocker: IMBIE resolves Greenland as ONE ice sheet - 169 ± 9 Gt/yr over 1992-2020, no drainage-basin table, and no quantified split between surface melt and discharge. So the basins could be drawn and there would be nothing to colour them with. Unlike @LAT-75LON-106.75 and @LAT67.9LON18.57, there is no published region set to compose. Needs a regional table, not geometry.
```

---

@LAT-75LON-106.75 | created:1788976800 | updated:1788998400 | lane:render | relates:supports@LAT0LON-140,revises@LAT72.58LON-38.46
[ew]
conf:150
rev:1
sal:190
touched:1788998400
[/ew]

**Antarctic Ice Sheet** (Implemented - three sectors, and the largest of them has no sign)
src: RESEARCH.md §9.2 (Antarctic Ice Sheet)

Thwaites Glacier, Amundsen Sea Embayment, 75°S 106.75°W - the grounding zone that most
constrains the number, and the one the projections disagree about.

| Sector | Period | Mean balance |
|---|---|---|
| Antarctica, all | 1979–2024 | −105 Gt/yr, +13.5 mm sea level |
| Antarctica, all | 2002–2025 (GRACE) | ~−135 Gt/yr |
| West Antarctica | 1992–1997 → 2012–2017 | −53 ± 29 → −159 ± 26 Gt/yr |
| Antarctic Peninsula | 1992–2017 | ~−20 Gt/yr |
| **East Antarctica** | **1992–2017** | **+5 ± 46 Gt/yr** |

The last row is why this is a record of its own. East Antarctica holds most of the ice, and
its uncertainty is **nine times its estimate** - IMBIE could not resolve the *sign* of its
balance, because the spread among surface-mass-balance and glacial-isostatic-adjustment
models is larger than the signal. The loss that is measured is real and is almost all West
Antarctica and the Peninsula, tripling in twenty-five years, driven by grounding-line
retreat and lost ice-shelf buttressing rather than by surface melt. Averaging that with a
near-zero balance of unresolved sign produces a continental number that describes no part
of the continent.

`conf:150` against Greenland's `conf:240` is the whole justification for splitting them.
AR6 carries the Antarctic contribution as **deep uncertainty**: the processes that set its
high end - marine ice sheet instability, and marine ice cliff instability on *limited
evidence and low agreement* - are held in a separate low-confidence projection rather than
folded into the likely range, and on their account a rise **approaching 2 m by 2100 and 5 m
by 2150 under SSP5-8.5 "cannot be ruled out"**. That is a different epistemic object from
Greenland's well-reconciled melt, and one `conf` cannot carry both.

`sal:190`, `conf:150`, so **EPS = 190 x (255 − 150) / 255 = 78** - third in this store,
behind AMOC and permafrost, ahead of every other layer now drawn. Averaged into Greenland it
read **20**, the score of a settled record, and nobody would have looked twice. Nothing
about the ice changed when this record appeared. The uncertainty was always there; it was
hiding inside a mean.

⚠ **A high EPS is still not permission to draw it - but the blocker was narrower than it
read.** It said a balance whose *sign* is unresolved has no honest colour, and that is
true and stays true. What it did not say is that such a balance has no honest **hatch**.
This is the `@LAT26.5LON-70` move rotated from time into space: the collapse there is
drawn stationary and stippled because it has no date, and East Antarctica is drawn here
hatched and uncoloured because it has no sign. The ramp carries West and the Peninsula,
whose loss is measured, and stops at the sector boundary.

⚠ **The sectors are longitude ranges, not drainage basins.** IMBIE's three regions are
defined by ice divides; what is drawn here is the coarsest possible approximation of them -
a longitude cut, at the same schematic fidelity as the coastlines. The Peninsula lies
inside West's longitude range, so the sectors are tested in declared order and the first
match wins, which the block says in `sector_note`. A per-basin rendering would still need
the basin geometry; this one claims only which third of the continent a point is in.

⚠ **It does not move under the slider, and that is the point.** AR6 holds the Antarctic
contribution as *deep uncertainty*, so indexing these balances to global mean temperature
would manufacture exactly the projection the record exists to refuse. The layer draws
measured period means and the readout says the year does not apply to them.

- IMBIE, Shepherd et al. 2018, Nature — https://www.nature.com/articles/s41586-018-0179-y
- IMBIE-3, Otosaka et al. 2023, ESSD — https://essd.copernicus.org/articles/15/1597/2023/
- IPCC AR6 WGI Ch. 9 — https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/
- Copernicus ice-sheet indicators — https://climate.copernicus.eu/climate-indicators/ice-sheets

```ttdb-render
id: antarctic-ice
label: Antarctic Ice Sheet
order: 30
status: implemented
kind: sector-field
domain: land
hemisphere: south
opacity: 0.5
lat_limit: -60
unit: Gt/yr
readout: mass balance by sector
undated_note: measured period means, not a projection - the slider does not apply to them
sector_columns: id, label, lon_from, lon_to, period, value Gt/yr, uncertainty Gt/yr, state
sector_note: tested in declared order, first match wins, because the Peninsula lies inside West's longitude range. Longitude approximations of IMBIE's regions, not the drainage basins themselves.
sector: peninsula | Antarctic Peninsula | -75 | -55 | 1992-2017 | -20 | na | resolved
sector: west | West Antarctica | -180 | -30 | 2012-2017 | -159 | 26 | resolved
sector: east | East Antarctica | -30 | 180 | 1992-2017 | 5 | 46 | unresolved
unresolved_tone: #97a0aa
unresolved_label: sign unresolved
source: IMBIE, Shepherd et al. 2018 | https://www.nature.com/articles/s41586-018-0179-y
source: IMBIE-3, Otosaka et al. 2023 | https://essd.copernicus.org/articles/15/1597/2023/
stop: -200 | #6a1c14
stop: -100 | #c74f2e
stop: -40 | #e2af4b
stop: 0 | #ece9e0
```
---

@LAT67.9LON18.57 | created:1788984000 | updated:1789084800 | lane:render | relates:supports@LAT0LON-140,revises@LAT72.58LON-38.46
[ew]
conf:235
rev:1
sal:180
touched:1789084800
[/ew]

**Mountain Glaciers** (Implemented - the 19 regions the science is published in, not a map)
src: RESEARCH.md §9.3 (Mountain Glaciers)

Storglaciären, Tarfala, 67.90°N 18.57°E - the longest unbroken glacier mass-balance series
on Earth, measured every year since 1946. It holds nothing like the most ice; it is where
the method was invented and where it has never once stopped, which is what a locus is for.

| Quantity | Period | Value |
|---|---|---|
| Mass lost | 2000–2023 | **6 542 Gt** |
| Sea-level contribution | 2000–2023 | **18 mm**, at 0.75 mm/yr |
| Mean rate | 2000–2023 | **273 Gt/yr** |
| Rate change | 2000–2011 → 2012–2023 | **+36%** |
| Mean rate, independent | 2000–2019 | 267 ± 16 Gt/yr, 21 ± 3% of observed sea-level rise |
| Ice gone since 2000 | 2000–2023 | ~5% globally; 2% (Antarctic and Subantarctic islands) to 39% (Central Europe) |

**Glaciers outweigh both ice sheets.** GlaMBIE puts the 2000–2023 glacier loss about **18%
above Greenland's and more than twice Antarctica's**, which makes this the largest cryosphere
contribution to sea level, and the second largest contribution of any kind after the thermal
expansion of the ocean itself. It is also the term this store recorded last, and the one it
recorded worst: the record these were folded into was titled *Ice Sheets and Glaciers* and
carried, for the glaciers, a link and not one number.

`conf:235` transcribes how the observed number is now made. GlaMBIE is a community estimate -
233 regional estimates from about 450 contributors across 35 teams, reconciling glaciological
measurement, DEM differencing, altimetry and gravimetry - which is a stronger warrant than
any single method has. What it does not even out is *region*: some are sampled far better
than others, and nothing here claims otherwise.

**What comes next is assessed against temperature, not against a scenario.** Rounce et al.
(2023) give **26 ± 6% of 2015 mass lost at +1.5 °C** and **41 ± 11% at +4 °C**, and
**49 ± 9% to 83 ± 7% of glaciers gone by number** - the count falls much faster than the
mass, because the small ones go first. At the +2.7 °C of the COP26 pledges, 115 ± 40 mm of
sea level. Those are indexed to global mean temperature, which is exactly what @LAT80LON0
produces, so this layer *could* follow the scenario selector the way the zone bands do.
Nothing about time is what stops it.

⚠ **A map of them needs the ground, and that has not changed.** A glacier is a shape on a
mountain and there are about 200,000 of them. This app's world is a schematic coastline and
a latitude; it carries no topography, so it cannot say where a mountain is, let alone put
ice on one. **The Randolph Glacier Inventory outlines are still not loaded and no map is
drawn.**

**But the blocker said that was the rendering, and it was not.** GlaMBIE's own result is
reported for **19 predefined regions**, and a set of regions is not a map - it is a
composition, which this app has drawn since @LAT0LON-140. No outlines are needed to say how
much each region lost, because the regions are the unit the science is published in. The
blocker named the dataset a *different* rendering would have needed. It is the fifth time
that has happened here; see @LAT51.58LON0.1.

**What is drawn.** The 19 RGI regions, 2000-2023, by **mass-change rate in Gt/yr** - one
basis, one table, one paper. The bars carry the absolute rate and the figure beside each
carries something the bar cannot: **the share of that region's year-2000 ice that is now
gone.** The two disagree sharply and that is the point. **Alaska loses the most ice of
anywhere, 60.8 Gt/yr, and has lost 22% of its volume. Central Europe loses 2.0 Gt/yr, thirty
times less, and has lost 39% - more than any region on Earth.** The places losing the most
ice are not the places losing *their* ice.

**The parts check against the whole.** The 19 rates sum to about **270 Gt/yr** against the
paper's global **273 ± 16 Gt/yr**, and the app prints that sum beside the declared whole
rather than asserting it - so the arithmetic is visible and a mistranscribed region shows up
as a total that stops matching.

⚠ **Two published numbers for the smallest region.** The paper's abstract gives the range of
relative loss as **2% to 39%**; Table 1 gives the Antarctic and subantarctic islands as
**3%**. The drawn value is Table 1's, because Table 1 is the table being drawn, and the
discrepancy is recorded here rather than silently resolved.

⚠ **It does not move under the slider.** These are 2000-2023 means. Rounce et al. (2023)
*do* index glacier loss to global mean temperature - 26 ± 6% of 2015 mass at +1.5 °C,
41 ± 11% at +4 °C - which is what @LAT80LON0 produces, so a scenario-following version is
possible and is a different rendering from this one. This layer draws what was measured.

- GlaMBIE, community estimate 2000–2023, Nature 2025 — https://www.nature.com/articles/s41586-024-08545-z
- Hugonnet et al. 2021, Nature — https://www.nature.com/articles/s41586-021-03436-z
- Rounce et al. 2023, Science — https://www.science.org/doi/10.1126/science.abo1324
- WGMS — https://wgms.ch/ · GlaMBIE data — https://wgms.ch/data_glambie/
- Randolph Glacier Inventory (not loaded) — https://www.glims.org/RGI/
- Tarfala Research Station, Stockholm University — https://www.su.se/english/divisions/tarfala-research-station/research/our-research-at-tarfala

```ttdb-render
id: glaciers
label: Mountain Glaciers
order: 31
status: implemented
kind: composition
basis: 2000-2023
unit: Gt/yr
whole: 273
reference: alaska
aux_unit: %
aux_label: of that region's year-2000 ice, gone
readout: RGI regions by mass-change rate
offglobe_note: regions are not a map - the glacier outlines are still not loaded and none is drawn
term_columns: id, label, relation, value Gt/yr, locus, aux - percent of the region's year-2000 ice lost
term_note: every term is measured, from Table 1 of the GlaMBIE paper. The bar is the rate; the figure beside it is the relative loss, which is a different quantity about the same region and is never summed into the bar.
term: alaska | Alaska | measured | 60.8 |  | 22
term: greenland-periphery | Greenland periphery | measured | 35.1 |  | 11
term: arctic-canada-n | Arctic Canada north | measured | 30.5 |  | 8
term: southern-andes | Southern Andes | measured | 26.5 |  | 10
term: arctic-canada-s | Arctic Canada south | measured | 23.1 |  | 12
term: antarctic-islands | Antarctic and subantarctic islands | measured | 16.9 |  | 3
term: russian-arctic | Russian Arctic | measured | 16.1 |  | 7
term: svalbard | Svalbard and Jan Mayen | measured | 13.7 |  | 8
term: central-asia | Central Asia | measured | 10.4 |  | 8
term: western-canada-usa | Western Canada and USA | measured | 9.0 |  | 23
term: iceland | Iceland | measured | 8.3 |  | 20
term: south-asia-east | South Asia east | measured | 7.3 |  | 16
term: south-asia-west | South Asia west | measured | 5.4 |  | 9
term: central-europe | Central Europe | measured | 2.0 |  | 39
term: scandinavia | Scandinavia | measured | 1.7 |  | 11
term: north-asia | North Asia | measured | 1.3 |  | 23
term: low-latitudes | Low latitudes | measured | 0.8 |  | 20
term: new-zealand | New Zealand | measured | 0.8 |  | 29
term: caucasus | Caucasus and Middle East | measured | 0.7 |  | 35
source: GlaMBIE, Nature 2025, Table 1 | https://www.nature.com/articles/s41586-024-08545-z
source: WGMS GlaMBIE | https://wgms.ch/data_glambie/
bar: reference | #3f6fa8
bar: derived | #6d97c4
bar: bound | #9ab4d0
bar: empty | #6f6f6f
```

---

@LAT68.75LON161.4 | created:1788912000 | updated:1788912000 | lane:render | relates:derived_from@LAT80LON0,supports@LAT26.5LON-70
[ew]
conf:110
rev:0
sal:170
touched:1788912000
[/ew]

**Permafrost** (Implemented - extent only; second-highest EPS here)
src: RESEARCH.md §10 (Permafrost)

North-East Science Station, Chersky, 68.75°N 161.4°E.

Permafrost underlies up to **21 million km²** of Northern Hemisphere land, and those soils
hold roughly **twice the carbon of the atmosphere** and three times that of land plants.
AR6 assesses that near-surface (top 3 m) permafrost volume falls **~25% per 1 °C** of
global warming.

The extent is well measured; the feedback is not. AR6 gives **high confidence that warming
releases permafrost carbon and low confidence in the timing and size** of that release,
and `conf:110` here is that split transcribed rather than averaged - the number tracks the
part that is uncertain, because that is the part a rendering would be asserting.

**What is drawn is extent, and only extent.** The layer reads the assessed **~25% per 1 °C**
loss of near-surface volume as a loss of *area* in a zonal schematic: permafrost occupies
everything poleward of `extent_edge`, and its boundary moves north until the remaining
spherical cap is the remaining fraction. That is one simplification on another. Real
permafrost is patchy - continuous, discontinuous, sporadic, isolated - it reaches far south
of 66.5° in central Siberia and nowhere near it in Scandinavia, and volume is not area.
`uncertainty_band` draws the boundary as a 4° fade rather than a line, which is about the
honest width. The rate is assessed near present-day warming; the app clamps the remaining
fraction at zero and claims no linearity past that.

**The carbon feedback is not drawn at all**, and that is what `conf:110` is for. Nothing in
this layer says how much of the carbon comes out, or when. The layer moves a boundary; the
number that matters has no boundary to move.

- IPCC AR6 WGI Ch. 9 — https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/
- Schuur et al., Annu. Rev. Environ. Resour. — https://www.annualreviews.org/doi/10.1146/annurev-environ-012220-011847
- NSIDC, frozen ground and permafrost — https://nsidc.org/learn/parts-cryosphere/frozen-ground-permafrost
- NOAA Arctic Report Card 2025 — https://arctic.noaa.gov/report-card/report-card-2025/

```ttdb-render
id: permafrost
label: Permafrost
order: 32
status: implemented
kind: zonal-extent
domain: land
hemisphere: north
opacity: 0.35
extent_decline_per_c: 0.25
reference_year: 2005
extent_edge: 66.5
uncertainty_band: 4
readout: near-surface permafrost extent, against its 2005 area
source: IPCC AR6 WGI, Chapter 9 | https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/
source: NSIDC, frozen ground | https://nsidc.org/learn/parts-cryosphere/frozen-ground-permafrost
stop: 1.0 | #4a5a7a
stop: 0.7 | #5a7a9a
stop: 0.5 | #7a9aba
stop: 0.0 | #ffffff
```

---

@LAT26.5LON-70 | created:1788912000 | updated:1788912000 | lane:render | relates:derived_from@LAT72.58LON-38.46,contradicts@LAT0LON0
[ew]
conf:90
rev:0
sal:200
touched:1788912000
[/ew]

**AMOC — Atlantic Meridional Overturning Circulation** (Implemented - the highest-EPS record in this store)
src: RESEARCH.md §11 (AMOC)

The RAPID array, 26.5°N.

IPCC AR6 WGI Chapter 9, quoted rather than paraphrased:

- The AMOC is **very likely to decline over the 21st century under all SSP scenarios** -
  high confidence in the direction, from process understanding.
- **Low confidence in the magnitude** of that decline.
- **Only medium confidence** that the decline will not involve an abrupt collapse before
  2100. Collapse is unlikely but cannot be ruled out with high confidence.
- Confidence in reconstructed and modelled 20th-century AMOC change is **low**, and that
  is what propagates into the low confidence in the projections.

The `contradicts` edge to @LAT0LON0 is not rhetorical. The temperature-zone rendering
assumes zones migrate **smoothly poleward with global mean temperature**. An AMOC collapse
would cool north-west Europe while the globe warms - a zone moving *equatorward* against a
rising global mean. Zonal migration is the right first model and the wrong model in the
one case that matters most, and the store carries the objection instead of the app
quietly outrunning it.

`conf:90`, `sal:200`, so **EPS = 200 x (255 − 90) / 255 = 129** - about triple the next
record and the highest in this store. That is the whole argument of TTDB-RFC-0005 in one
example: ranked by how good a layer would look, this comes last; ranked by EPS it comes
first, and EPS is right. It was built first.

**What is drawn is a distribution, not a state.** Each `traj` line carries three numbers,
`low mean high`, as fractions of the present transport; the layer colours the band at 26.5°N
by the *mean* and prints the spread beside it - the spread being what AR6's *low confidence
in the magnitude* refers to. The trajectory does **not** branch with the emissions scenario
at @LAT80LON0, and that is a decision rather than an omission: AR6 assesses the decline as
*very likely under all SSP scenarios*, so a curve that moved with the scenario would assert
a scenario-dependence the assessment does not.

**The collapse is drawn, and drawn without a date.** Everything above interpolates between
year anchors, and interpolation is a claim that the quantity moves smoothly from one anchor
to the next - which is exactly the assumption an abrupt collapse breaks. So the collapse is
not a sixth `traj` line. `branch_values` declares one state carrying **no year at all**, and
the app draws it as what it is: switched on, the stipple at 26.5°N is the same at every
position of the slider, so that it cannot be read as the value for the year on screen. A
slider moving under a stationary stipple is the shape of the assessment - *it cannot be
ruled out; nothing here says when*.

**And it carries no estimate, so none is drawn.** Every `traj` line has three columns and a
mean in the middle. `branch_values` has **two**, and the missing middle is the point: AR6
assesses no collapsed value, so a mean here would be a number this store invented. The band
is drawn as a slow sweep between the two ends of the range - it never rests, because there
is nothing to rest on - and under `prefers-reduced-motion` the lattice carries both ends at
once instead. The period of the sweep is arbitrary and means nothing; a viewer who reads a
tempo into it is reading something that is not there, which is why the record says so here.

The two ends are **0.00 and 0.30 of present transport**, and they are the span of the
experiments rather than an assessed range: a total shutdown, and the residual **~5 Sv** that
eddies sustain in a strongly-eddying ocean-only model against a present ~17 Sv. The `low`
bound of the smooth decline - 0.48 at 2126 - is a fast decline and is not this.

⚠ **Two things are still not drawn.** The **date** is one, and it is a refusal rather than
a gap: nothing assessed supports a distribution over when, so the layer says so by not
moving. The other is the **consequence**. A collapse cools north-west Europe while the globe
warms - the `contradicts@LAT0LON0` edge in physical form, and the reason this record
contradicts the zone layer at all - and drawing it needs a regional temperature field this
app does not have. What is on the globe is the transport; what carries the consequence is
this record.

- IPCC AR6 WGI Ch. 9 — https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/
- RAPID array — https://rapid.ac.uk/
- van Westen, Kliphuis & Dijkstra 2024, Sci. Adv. — https://www.science.org/doi/10.1126/sciadv.adk1189
- van Westen & Dijkstra 2025, Geophys. Res. Lett. (the collapsed state in an eddying model) — https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2024GL114532
- Kilbourne et al. 2022, Phil. Trans. R. Soc. A — https://royalsocietypublishing.org/rsta/article/381/2262/20220193/41326/Can-we-trust-projections-of-AMOC-weakening-based
- Background only, cited by nothing above: *Atlantic meridional overturning circulation*,
  Wikipedia — https://en.wikipedia.org/wiki/Atlantic_meridional_overturning_circulation

```ttdb-render
id: amoc
label: AMOC (Atlantic Overturning)
order: 33
status: implemented
kind: distribution-transport
domain: point
reference_year: 2005
reference_strength: 17
band_halfwidth: 2
readout: overturning at 26.5°N, against its 2005 strength
traj_columns: low mean high, as a fraction of present transport
traj: 2026 | 0.95 0.95 1.00 | observed
traj: 2050 | 0.78 0.82 0.87 | projected
traj: 2075 | 0.60 0.72 0.75 | projected
traj: 2100 | 0.52 0.66 0.68 | projected
traj: 2126 | 0.48 0.63 0.66 | extended
branch_id: collapse
branch_label: Show the outcome that cannot be ruled out
branch_columns: low high, as a fraction of present transport - two ends and no middle, because no middle is assessed
branch_values: 0.00 0.30
branch_readout: undated - an outcome, not a projection for this year
branch_note: AR6 gives only medium confidence that the decline does not involve an abrupt collapse before 2100, and no distribution at all over when one would happen. So it is drawn with no date: stippled, and unmoved by the slider. It has no assessed central value either, so it is drawn as a slow sweep between the two ends of its range and never rests on a number. The ends are a total shutdown, and the residual ~5 Sv that eddies sustain in a strongly-eddying ocean model against a present ~17 Sv - the span of the collapse experiments, not an assessed range. The sweep's period is arbitrary and means nothing; only its two ends do.
source: IPCC AR6 WGI, Chapter 9 | https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/
source: RAPID array at 26.5N | https://rapid.ac.uk/
source: van Westen et al. 2024, tipping in CESM | https://www.science.org/doi/10.1126/sciadv.adk1189
stop: 1.0 | #dc143c
stop: 0.8 | #ff8c00
stop: 0.6 | #ffd700
stop: 0.4 | #87ceeb
stop: 0.0 | #1e40af
```

---

@LAT26.6LON-70.1 | created:1788912000 | updated:1788976800 | lane:belief | relates:supports@LAT26.5LON-70,derived_from@LAT0LON0,revises@LAT72.58LON-38.46
[ew]
conf:200
rev:1
sal:70
touched:1788976800
[/ew]

**BELIEF — The store's own EPS names the next rendering to build, and it is not the pretty one.**

Computed across every record here, maximum EPS belongs to @LAT26.5LON-70 (AMOC):
200 x (255 − 90) / 255 = 129. Second is @LAT68.75LON161.4 (Permafrost) at
170 x (255 − 110) / 255 = 97. Third is @LAT-75LON-106.75 (Antarctic Ice Sheet) at
190 x (255 − 150) / 255 = 78. Every other record scores under 45; CO2, the best-measured
quantity in the set, scores **4**.

The ordering is the mechanism working as specified. CO2 has nothing to learn and scores
near zero. AMOC is the most consequential and the least settled, so it gets loud. A
roadmap written by eye would have ranked these by how good the layer looks on a globe,
which is the exact inversion.

**`rev:1`: the third place did not exist when this record was written, and the ice did not
change.** Antarctica was inside @LAT72.58LON-38.46, averaged with Greenland into one
*Ice Sheets and Glaciers* record scoring 20. Splitting it produced 10 and 78 out of the
same evidence. EPS is computed per record, so **the granularity of a record is a modelling
choice the metric cannot see through**: merge a settled thing with an unsettled thing and
the mean reads settled, and the store goes quiet about the part worth attending to. That is
this mechanism's failure mode, and no weight in the file reveals it - only noticing that
one record is carrying two subjects does. AMOC ranks first either way, which is why the
split changed the roadmap's third line and not its first.

This record sits one-tenth of a degree from its subject rather than in a belief *lane*.
Why that had to change is @LAT0.1LON0.1.

---

@LAT51.78LON0.3 | created:1789128000 | updated:1789128000 | lane:belief | relates:refines@LAT51.48LON0,supports@LAT51.68LON0.2,supports@LAT0LON0
[ew]
conf:195
rev:0
sal:205
touched:1789128000
[/ew]

**BELIEF — A payload is one key, and the test that keeps this store honest polices keys.**

Lever 5 in README.md proposed embedding a coarse grid in the store and priced itself: *"the
cost is exact and it is not size."* It was right that size is not the cost, and it named the
wrong cost anyway.

**The size claim holds, and it never needed the raster to settle it.** 2 592 cells at 5°,
six symbols, pack into 3 bits each: **972 B, or 1 296 B base64, incompressible and
independent of content** - single-digit kilobytes for any such grid whatever it contains,
provable without downloading anything. Measured on the grids this repository already holds it
is smaller: the land/ocean mask rasterised from the coastlines run-length-encodes to **476 B**
base64, and so does the zonal class field over land - the same figure, and not a coincidence,
because a class that depends only on latitude is constant across a row, so both fields break
into runs at exactly the same places. `tools/grid_payload.mjs` re-runs it.

⚠ **Those measurements are a floor, not an estimate.** Both fields are latitude-banded or
nearly so, so their runs lie along rows: the zonal field costs 476 B row-major against
**1 308 B column-major**, a 2.7x spread from re-ordering the identical cells - and the
column-major figure is *worse than not compressing at all*. A real Köppen grid varies with
longitude, which is the entire reason to want one, so it has neither field's structure and
lands near the bound rather than near the measurement.

**The cost the lever named is already paid, twice, and in the runtime.** *A rendering is a
pure function plus a block becomes plus a payload* describes something that has already
happened: `index.html` carries **15 hand-authored coastline polygons, 240 vertices, at
roughly 5° fidelity**, and @LAT-75LON-106.75 added a West/East longitude split that its own
record puts *at the same schematic fidelity as the coastlines*. The app also **already builds
a grid** - a land mask at
1°, **65 160 cells, 25 times the 2 592 the lever proposes**, rebuilt at every load. This app
has been grid-based inside since before the lever was written. Embedding would not change
whether a grid exists. It changes whether its cells are **derived or shipped**, and 240
vertices can be checked against a map by eye while 2 592 base64'd cells cannot.

⚠ **The real cost is that the suite cannot see a payload, and this was tested rather than
argued.** The load-bearing rule in tests/docs.test.mjs is *every key whose value is numbers
and nothing else must be named in index.html*. It polices **keys**, and a payload is one key.
Worse: base64 contains letters, so `numbersOnly` is false and a grid would be filed as a
**prose key and exempted outright**. Put a real 1 296-character `cells_5deg:` into a copy of
this store, read by nothing, and that rule **waves it through** - as the whole suite did,
until the guard below. Add one inert number beside it -
`decline_rate: 0.18` - and it **fails, and names it**. 2 592 unreadable numbers are invisible
to the check that a single number cannot get past.

That is what makes this a decision and not a preference. The corpus claim is falsifiable
because *delete a number from this file and the app loses that capability*, and the test is
what keeps that sentence from being decoration. A grid would be the first thing this store
could hold that the sentence does not reach: delete one cell of 2 592 and nothing fails - not
the suite, not the app, not the eye.

**So the grid is not embedded**, and the guard is in the suite rather than in this paragraph:
no line in a block may carry an unbroken non-URL token longer than 48 characters. The
longest legitimate one in the store today is **29** (`tools/sea_ice_sensitivity.mjs`); a 5°
grid is **1 296**. Anything in between is not a number a reader can check. Every line is
scanned and not only the `key: value` ones, because the obvious way past a per-key rule is to
wrap the payload across continuation lines - caught at 1 296 characters on one line and again
at 76 characters on seventeen.

⚠ **What the guard does not cover, said plainly rather than left to be discovered.** A
payload wrapped *narrower* than 48 characters still gets through, and no token-length rule can
close that. This makes embedding a grid a **deliberate act rather than an unnoticed one**,
which is all a guard against a design decision can honestly do - the decision is the record,
and the test only stops it happening by accident.

Building that guard turned up one more gap, latent rather than live. The load-bearing rule
reads key names as `[a-z_]+`, so a key with a **digit** in it is invisible to it - and the
obvious name for a payload is `cells_5deg`. The first attempt at the guard inherited that
pattern and let the payload straight through. No key in the store has a digit today, so
nothing is currently unchecked; the guard reads `[a-z0-9_]+` so that it does not share the
blind spot of the rule it exists to back up.

⚠ **Fourth instance of one shape, and the first of them in the test suite rather than in a
weight.** `conf` is a single scalar over a record that may hold several kinds of claim - found
in granularity at @LAT26.6LON-70.1, in blockers at @LAT51.58LON0.1, in provenance at
@LAT51.68LON0.2. Here the same fault is in **what checks the store**: one predicate per key, standing
over a value that could hold 2 592 claims. Every guard in this repository is a scalar
judgement about something that is not necessarily scalar.

**What this does not forbid.** A grid whose cells are *derived at load from a generator small
enough to read* is already how the coastlines work, and stays admissible - what closes is
shipped opaque cells, not gridded rendering. The provenance rule at @LAT51.68LON0.2 would not
have covered one anyway: a computed value declares *what re-runs it*, and for a grid
transcribed out of the 1 km archive that line would name a **125 MB download** rather than a
tool, which is not the promise `node tools/co2_amplitude.mjs` makes.

---

@LAT51.68LON0.2 | created:1789084800 | updated:1789084800 | lane:belief | relates:refines@LAT51.48LON0,supports@LAT51.58LON0.1,revises@LAT19.54LON-155.58
[ew]
conf:190
rev:0
sal:200
touched:1789084800
[/ew]

**BELIEF — Admitting a computed value costs one checkable number and buys a whole class of renderings.**

Until 2026-09-11 every number here was a transcription of somebody's assessment, and that
rule had never been written down because nothing had tested it. @LAT19.54LON-155.58 tested
it: the seasonal amplitude of CO2 is the one rendering that record wants, the ladder has
real rungs because station latitudes are exact, and **nobody publishes the amplitudes as an
assessed value.** They exist as monthly series. So the choice was to leave the best-measured
quantity in the store undrawn, or to compute.

**Computing was chosen, and the rule was written down rather than quietly broken**, as two
new `umwelt.constraints`: a computed value is never printed like a transcribed one, and it
declares its method and what re-runs it. The store now holds two kinds of number and says
which is which, in the same way it already separated a measurement from a model output.

**What it costs is checkability, and the cost is not theoretical.** A transcribed number is
verified by reading a document; a computed one only by recomputing it. The very first
computation was wrong: detrending by each year's mean leaves the secular rise inside the
year as a sawtooth of about 2.5 ppm, which is invisible against Barrow's 18 ppm cycle and
*is the entire answer* against the South Pole's 1 ppm - it returned 2.7 ppm peaking in
December, the trend wearing a seasonal cycle. It was caught by noticing that a December peak
at the South Pole is the wrong season, not by anything in this repository. **Nothing here
would have failed.** That is the standing exposure, and it is why `tools/co2_amplitude.mjs`
exists and why the block names it in `recompute:`.

⚠ **`conf` cannot carry two kinds of number, and this is the third place that has shown.**
CO2 held `conf:250` for the measurement; what it draws is arithmetic on the measurement,
whose failure mode the measurement does not have. Dropping it to 205 raised EPS from 4 to
39 - the metric behaving correctly, flagging a number with no source assessment behind it.
But the record still transcribes 427.09 ppm at full confidence in its prose, and one `conf`
describes both. @LAT26.6LON-70.1 found this in record *granularity* and @LAT51.58LON0.1
found it in *blockers*; here it is in **provenance**. Three findings, one shape: `conf` is a
single scalar over a record that may contain several kinds of claim.

**What this does not license.** Computing is admitted where the source series is public, the
method is standard, and the result is re-runnable - not as a way past a missing assessment
in general. @LAT22.75LON-158 is the test of that: its gradient is published as band ranges,
and interpolating rungs that nobody measured would be **inventing** data, not computing it.
The line is between arithmetic on a public series and filling a gap with a plausible shape.

---

@LAT51.58LON0.1 | created:1788998400 | updated:1788998400 | lane:belief | relates:refines@LAT51.48LON0,supports@LAT26.6LON-70.1,revises@LAT82LON-140,revises@LAT22.75LON-158,revises@LAT19.54LON-155.58
[ew]
conf:200
rev:0
sal:210
touched:1788998400
[/ew]

**BELIEF — A blocker names the dataset you imagined you needed, not the obstacle you hit.**

**Seven `blocker:` lines have now been examined by attempting the drawing rather than by
reading them. Five records came off the blocked list, one had its blocker rewritten and is
still blocked, and one survived.** Six of the seven obstacles were not the absence of the
dataset the blocker named.

| Record | The blocker said | What the attempt found |
|---|---|---|
| @LAT-75LON-106.75 | an unresolved sign has no honest colour | true - and it has an honest *hatch*. **Drawn.** |
| @LAT-50LON60 | needs the 0-2000 m OHC grid | the partition needs no grid; it is not a place. **Drawn.** |
| @LAT19.54LON-155.58 | needs the seasonal cycle or the flux map | the cycle was right; the block was provenance, not data. **Drawn.** |
| @LAT67.9LON18.57 | needs the RGI outlines and topography | the science is published in 19 *regions*, and a region set is a composition. **Drawn.** |
| @LAT82LON-140 | needs the monthly concentration grid | the grid was never needed; the area was one column away in the same file. **Drawn.** |
| @LAT22.75LON-158 | needs a gridded surface pH climatology | pH is not the zonal quantity. It would have been satisfied by the wrong thing. |
| @LAT72.58LON-38.46 | needs per-basin mass-balance geometry | **survives** - but because IMBIE publishes no basin table, so the geometry would have nothing to colour. |

Six of the seven named a **dataset**. The real obstacles were of three kinds and none of them
is one: a **mismatch of basis** - two numbers describing different quantities, different
periods, or a rate indexed to something the model does not carry - a **mismatch of
provenance**, where the number exists but not in the form this store admits, and twice **a
rendering that was never the one needed**: the grid, the outlines and the pH climatology are
all real datasets that a *different* drawing would have wanted.

⚠ **A rewritten blocker is not a corrected one. @LAT82LON-140 was wrong twice.** Its first
blocker asked for a concentration grid. Its second - written here, by this process - said the
published sensitivity *"is quoted for sea-ice AREA"*. The source says **"sea ice"** and names
no quantity; the distinction was this store's, asserted while correcting the record for
over-claiming. **The thing that caught it was not a better reading of the source.** It was
building the layer and checking it against the observation it should reproduce: back-
projected to 1979 it gave 6.9-7.7 million km² where NSIDC measured 4.58. A blocker rewritten
from the armchair is still an armchair blocker.

⚠ **The seventh is the important one, and it makes this belief stronger rather than weaker.**
@LAT72.58LON-38.46 held. Its conclusion was right; only its reason needed sharpening, from
*we lack the geometry* to *nobody publishes the numbers that geometry would carry*. A rule
that found every blocker wrong would be describing the checker, not the blockers. What the
seven together say is narrower and more useful: **a blocker is a hypothesis, roughly one in
seven survives contact, and the test is not reading harder - it is drawing the thing and
checking it against something it must already match.**

The pattern is not carelessness. A blocker is written at the moment the record is made,
which is the moment of *least* information about it: before the primitive is chosen, before
the numbers are put beside each other, before anyone has tried. It is a **hypothesis about
why something is hard**, and this store had been recording those hypotheses in the same
voice as its measurements - which is precisely the thing the umwelt forbids for climate
values and had never thought to forbid for its own reasons.

⚠ **The EPS mechanism cannot see this, and did not.** EPS ranks the uncertainty of a
record's *subject*; it is silent on the quality of the record's *stated reason*. The records
whose blockers proved wrong sit near the bottom of the store - @LAT82LON-140 at **13**,
@LAT22.75LON-158 at **11**, @LAT67.9LON18.57 at **14**, @LAT19.54LON-155.58 at **4** before
its conf was revised. The one blocker that **held**, @LAT72.58LON-38.46, scores **10** -
lower than three of the four that failed. The metric that has been right every time about
what to attend to carries no signal at all about whether a record's reason is sound, because
a blocker has no `conf` of its own. That is the same shape as @LAT26.6LON-70.1, where EPS
could not see that one record was carrying two subjects: **both are limits of the metric's
resolution, not of its ranking.**

What follows is a practice rather than a number: **a blocker is provisional until something
has been attempted against it**, and the attempt is cheap - each of the seven took an
afternoon, two needed no new data at all and the rest a single lookup. The roadmap in
README.md now prices levers by *the one thing each costs* instead of by the dataset each
names, which is this belief applied.

---

@LAT0.1LON0.1 | created:1788912000 | updated:1788912000 | lane:belief | relates:refines@LAT51.48LON0,contradicts@LAT26.6LON-70.1
[ew]
conf:185
rev:0
sal:110
touched:1788912000
[/ew]

**BELIEF — A geographic globe has no spare latitude, so lane discipline must be carried by a field, not by a coordinate.**

Every other store in this corpus reserves high latitudes as lanes: 90 timeline, 98 belief,
99 fixture, 100 provenance (TTDB-RFC-0010 §3 registers the whole allocation). That works
because the globe is a knowledge map and latitude means whatever the umwelt says.

Here latitude means latitude. There is no 98°N. The lane trick is not merely inconvenient,
it is **unavailable** - and the two escapes both fail: coordinates above 90 project back
onto the sphere mirrored in longitude and collide with real records, and −90 is already
spoken for as TTCP-RFC-0001 §8's South Pole marker, whose records "MUST NOT be displayed
as navigable records" - so meta records parked there would silently vanish from the globe
that is supposed to show them.

So this store declares an unknown header field, **`lane:`** (`meta` / `render` / `belief` /
`fixture`), which TTCP-RFC-0001 §4.2 requires readers to ignore and TTDB-RFC-0001 §5
requires updaters to preserve. The extension rule was already load-bearing; this is the
first store in the corpus that had to lean on it.

What is *lost* is real and worth stating: latitude lanes are self-describing to a reader
who knows the convention, and a `lane:` field is not - it is invisible in a viewer that
ignores unknown fields, which is every conformant viewer. What is gained is that beliefs
sit **beside their subjects**: @LAT26.6LON-70.1 is a tenth of a degree from the AMOC
record it is about, and on the globe it reads as adjacency rather than as filing. That
was not the goal; it fell out of the constraint, and it is better than the lane was.

The `contradicts` edge is not decorative - if this belief is right, the neighbouring
belief's *placement* is a workaround rather than a design, and a future store with a
proper lane mechanism should move it.

---

@LAT-54.42LON3.36 | created:1788912000 | updated:1788912000 | lane:fixture | relates:refines@LAT51.48LON0,duplicates@LAT88.8LON179.9
x_fixture: preserve-me-verbatim

**FIXTURE — Conformance test surfaces (deliberate). Bouvet Island.**

The most remote island on Earth holds the record that exists to be mishandled. It carries:

1. An edge to **@LAT88.8LON179.9, which does not exist** - a conforming viewer renders it
   grayed and dead, never a live anchor, and a conforming parser does not crash
   (TTCP-RFC-0001 §12).
2. An **unknown header field**, `x_fixture` - a conforming updater preserves it verbatim
   (TTDB-RFC-0001 §5). It is the same mechanism `lane:` depends on, tested here on purpose.
3. **No `[ew]` block** - weights must read as defaults: conf 128, sal 0, and therefore
   **EPS 0**.

If your implementation survives this record unchanged and un-crashed, it has passed the
failure paths a happy-path store never reaches.

---

@LAT-90LON0 | created:1788912000 | updated:1788998400 | lane:special | relates:

**SPECIAL — discovery off.**

Latitude exactly −90 is TTCP-RFC-0001 §8's South Pole marker: a special record, parsed
for its `ttdb-special` block and never displayed as a navigable record or drawn on the
globe. This store uses it to turn the discovery system off, so every record is treated as
already discovered.

That is a deliberate choice against the default. Discovery exists so a store can be
*explored* rather than spoiled, and for a store about someone's inner landscape that is
right. This one is a public reference about the Earth: a visitor who lands on it should
see all thirty-five renderings and every source immediately, not earn them. The umwelt decides,
and this umwelt is a reference work.

It is also the mechanism @LAT0.1LON0.1 points at - the reason −90 could not be borrowed
as a meta lane is that it already means this.

```ttdb-special
kind: discovery_tour_off
```
