# Preliminary research — candidate renderings

Seed material for `global_models`. This is the **expansion**; the compressed form is
[global_memory_system_ttdb.md](global_memory_system_ttdb.md), where each record's `src:`
line names the section below that expands it (TTN-RFC-0004, "compress alongside, never
in place").

Nothing here is original research. Every number is quoted from a named source with a
link, and every number that is a *model output* rather than a *measurement* says so.
Where the app simplifies a source, the simplification is written down as a simplification
— see [§12 Known simplifications](#12-known-simplifications).

**Selection rule.** Thirty-five candidate renderings, ordered by how well understood the
underlying process is - after §0, which leads because it was asked to, and whose `conf`
sits with the lowest here for reasons it states. The ordering is otherwise not editorial: it is the `conf`
field of each record in the store, and the app displays it. Thirty-three are implemented; two are
recorded with their data and sources and are not yet drawn. Which one to build next is not a
matter of taste either — it is the highest `EPS = sal × (255 − conf) / 255`, and that is
currently **AMOC (§11)**, at EPS ≈ 129, roughly triple the next candidate.

---

## 0. Data Centers — where they sit in a moving climate *(implemented, default)*

The first section here about what is *built* in the climate rather than a process of it.
The umwelt scope was widened by one clause to admit it: *and where the infrastructure that
drives it sits in the climate those processes move*.

### The request, and what the source actually says

The layer was asked for as **~7,000 of 8,000+ data centers sitting in the wrong kind of hot,
dry area, counter-productive to climate goals.** The figure is real and the reading is not.

**Rest of World with Climate Central**, *We mapped the world's hottest data centers* (Hazel
Gandhi and Rina Chandran, 15 December 2025): **8,808 operational data centers worldwide as
of October 2025**, located from Data Center Map and set against annual average surface
temperature from the Copernicus Climate Data Store. The yardstick is ASHRAE's recommended
range, **18–27 °C** (64.4–80.6 °F). **Nearly 7,000 are outside it** — and of those **only
600, under 10 % of all operational data centers, are too hot.** *"The vast majority are in
regions with average temperatures that are colder than the range."*

| Of the 8,808 | Data centers | Status of the number |
|---|---|---|
| too hot — annual mean above 27 °C | 600 | stated |
| colder than 18 °C | ≤ ~6,400 | derived: *nearly 7,000* less 600; the article gives none |
| within 18–27 °C | ≥ ~1,800 | derived: the remainder |

Named by country: **21 countries have every data center too hot**, of which the article
names Singapore (all **72**, relative humidity above 80 %), Thailand, Nigeria and the UAE;
**nearly all** of Saudi Arabia and Malaysia; **nearly half of Indonesia's 170**; **India's
213** at *"about 30 %"* in overly hot regions in the text and *"about one-third"* in a
caption, unreconciled at source; **China's 361** nearly two-thirds on the cool side; **all**
of Norway and South Korea and **nearly all** of Japan below 18 °C. No United States figure.

### Why the cold side is not the wrong side

ASHRAE's 18–27 °C is an envelope for **the air entering the servers**. An annual mean is
**the air outside**. Outside air below the envelope is the free-cooling resource —
economisers bring it in and mix it up to the envelope — so a cold climate costs a data
center *less* cooling energy, not more. Counting it as *outside the optimal range* is a
category error in the headline, not a finding, and this store does not reproduce it.

The stake is the cooling share of a data center's electricity: the **IEA** (*Energy and AI*,
2025) puts it at **about 7 % for efficient hyperscale sites and over 30 % for less efficient
enterprise sites**. Where a data center sits moves it along that range; hot-humid sites sit
at the expensive end every hour of the year.

### Hot and dry is a different problem from hot and humid

Hot-humid air (Köppen A — Singapore, Thailand, Nigeria, Malaysia, Indonesia) cannot cool by
evaporation, so cooling is mechanical all year. Hot-dry air (Köppen B — the UAE, Saudi
Arabia) *can*, and that is the trap: evaporative cooling saves electricity by spending water,
in exactly the places that have least of it. *That* is the wrong kind of hot the request
was reaching for, and the temperature count cannot see it — it needs a water dataset.

**Rosa et al. (2026)**, *Environmental Science & Technology* 60(39), 27780,
doi:10.1021/acs.est.6c08088 (Carnegie Institution for Science; ACS release 19 Oct 2026):
**9,347 operational data centers** mapped against local water availability and the demand of
cities, agriculture, manufacturing and power generation.

- **About 25 %** sit where water demand exceeds supply at least one month a year; **around 6 %**
  where it does most of the year.
- At **+3 °C over 1900**, **33 %** of today's data centers would.
- **39 %** of the global total is in the **United States**, where most of the added exposure falls.
- Cities are the largest water user near **41 %** of sites; agriculture near **28 %**.
- The authors measure **exposure, not consumption** — they had no capacity, cooling type or
  water use per site — and call whether scarcity becomes harm to other users *uncertain*.

The two datasets are **never summed**: different counts (8,808 against 9,347), different
location sources, and one is a temperature and the other a monthly water balance. No source
here counts the overlap — data centers that are both too hot *and* water-stressed.

### Ideal conditions for a new data center

As far as these sources reach, and in order of what the store can draw:

1. **Cool outside air most of the year** — drawn: the Köppen D band is coloured as the
   *siting band*, temperate C behind it.
2. **Water not already spoken for** — drawn twice over: arid B is coloured as the wrong
   kind of hot, and national withdrawal ratios are their own layer, §0c. The Rosa site map
   itself is not in the store.
3. **A low-carbon grid** — drawn as its own layer, §0b, because it is not a climate
   quantity: a cool, wet site on a coal-fired grid gains the climate nothing.
4. **Near the people it serves** — not drawn, and not a climate term at all; the article
   records economic, political and network reasons outweighing climate in where data
   centers are built.

### What is drawn, and its simplifications

- **The bands are borrowed from §1**, edges and sensitivity together, and recoloured — so
  they migrate under the slider exactly as the zones do. The class colours and labels are
  this store's own siting judgement and **`conf` does not cover them**; `conf 150` describes
  the sources.
- **Köppen classes do not map onto 18 and 27 °C.** A sits mostly at 25–28 °C, B straddles 27,
  C runs from below 10 to about 20. A band says what *kind* of cooling problem a place has,
  not which side of 27 °C a given city is on.
- **The 8,808 points are not drawn.** Data Center Map is a commercial marketplace and its
  coordinates are not this store's to republish; and 8,808 coordinates would be the first
  bulk payload in a store that declined one at `@LAT51.78LON0.3`. Thirteen rings stand at
  national hubs for the figures the source gives by country, sized by the count where one is
  given. **A ring is a label position, not a facility.** The facilities, as far as
  OpenStreetMap has them, are §0d.
- The overlap of hot and water-stressed, and the facilities themselves, are the two things
  a reader might expect here that are not. Grid carbon is §0b.

**Sources.**
- Rest of World, *We mapped the world's hottest data centers* (15 Dec 2025) — <https://restofworld.org/2025/data-center-heat-map/>
- Rosa et al. 2026, *Environ. Sci. Technol.* — <https://pubs.acs.org/doi/10.1021/acs.est.6c08088>
- ACS release, *Many data centers are located where water resources are limited* (19 Oct 2026) — <https://www.newswise.com/articles/many-data-centers-are-located-where-water-resources-are-limited/?ad2f=1&aid=856825>
- IEA, *Energy and AI* — energy demand from AI — <https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai>
- Data Center Map — <https://www.datacentermap.com/> · Copernicus Climate Data Store — <https://cds.climate.copernicus.eu/>

---

## 0b. Grid Carbon Intensity — the third siting term *(implemented)*

§0 names three conditions for a data center that serves the climate: cool outside air, water
not spoken for, and a low-carbon grid. This is the third, drawn on its own because it is not
a climate quantity and does not move with the climate.

**Source.** Ember's annual electricity data with major processing by Our World in Data,
*Lifecycle carbon intensity of electricity* (OWID last updated 30 June 2026; timespan
1990–2025; source line *Ember (2026); Energy Institute – Statistical Review of World Energy
(2026)*). Units: **grams of CO₂-equivalent per kWh generated**, estimated **on a lifecycle
basis** — upstream, supply chain and manufacturing included, all greenhouse gases.

**World: 458.29 gCO₂e/kWh in 2025**, 471.08 in 2024.

| Country | 2025 | | Country | 2025 |
|---|---|---|---|---|
| Norway | 28.11 | | Russia | 449.73 |
| Iceland | 27.82 *(2024)* | | Nigeria | 455.71 |
| Sweden | 35.26 | | Vietnam | 460.73 |
| France | 41.44 | | United Arab Emirates | 467.51 *(2024)* |
| Finland | 57.47 | | Mexico | 474.02 |
| Kenya | 95.44 | | Japan | 477.26 |
| Brazil | 109.95 | | Singapore | 497.09 |
| Denmark | 114.41 | | Australia | 525.18 |
| Spain | 153.6 | | China | 525.34 |
| Canada | 190.72 | | Thailand | 545.74 |
| United Kingdom | 217.41 | | Egypt | 563.23 |
| Netherlands | 253.56 | | Poland | 588.6 |
| Ireland | 256.54 | | Malaysia | 601.97 |
| Chile | 289.49 | | Taiwan | 633.21 |
| Germany | 329.65 | | India | 670.13 |
| United States | 384.4 | | Indonesia | 680.25 *(2024)* |
| South Korea | 417.06 | | Saudi Arabia | 691.95 *(2024)* |
| | | | South Africa | 699.29 |

*(2024)* marks the four countries with no 2025 row in the file; their 2024 value is drawn and
the ring says so.

**Why it outranks cooling.** The cleanest and dirtiest grids here differ by a factor of about
25; the IEA's cooling share runs from about 7 % to over 30 % of a data center's electricity,
a factor of about 4. So a data center's emissions depend more on whose electricity it uses
than on how efficiently it cools — and §0's siting band only partly coincides with the clean
grids: Norway and Sweden are in it, and so is Poland.

**Simplifications, written down.**
- **National, annual, generation-based.** A data center draws on a grid region and an hour,
  not a national year: the US figure (384.4) averages grids from hydro-heavy to coal-heavy,
  and Ashburn draws on PJM. Large importers and exporters (Denmark, the Netherlands, Ireland)
  consume electricity of a different intensity from the one they generate. Power contracts
  are not in it at all.
- **Lifecycle, not combustion.** These are larger than a direct-emissions figure for the same
  grid, and the two must not be compared across sources.
- **Not a function of the slider.** One measured year. A scenario implies a grid, but the
  store holds no per-country projection, and deriving one from the warming series would
  invent it.
- **35 countries, not all.** The §0 countries, the large data-center markets, and the
  extremes. Each ring stands at a national hub and is a label position, not a facility.
- **Nothing between the rings.** A national figure has no geography inside the nation, and
  this app has no national borders to fill; painting a field would draw both.

**Sources.**
- Our World in Data, *Lifecycle carbon intensity of electricity* — <https://ourworldindata.org/grapher/carbon-intensity-electricity>
- Ember, electricity data — <https://ember-energy.org/data/>

---

## 0c. Water Stress — the second siting term *(implemented)*

§0 names water as the second condition for a data center that serves the climate, and its
temperature count cannot see it. This layer draws it by country.

**Source.** SDG indicator **6.4.2, level of water stress**: total freshwater withdrawn by the
main sectors (agriculture, forestry and fishing, manufacturing, electricity, services) as a
share of total renewable freshwater resources, after environmental water requirements. FAO
AQUASTAT compiles it; the World Bank serves it as `ER.H2O.FWST.ZS` (World Development
Indicators, last updated 11 Nov 2026). Every value here is **2022**, rounded to two decimals.
The SDG classes: **no stress < 25 %, low 25–50, medium 50–75, high 75–100, critical > 100.**

| Country | % | | Country | % |
|---|---|---|---|---|
| Iceland | 0.39 | | United States | 28.16 |
| Brazil | 1.50 | | Indonesia | 29.70 |
| Norway | 2.04 | | Poland | 32.49 |
| Malaysia | 3.44 | | Kenya | 33.24 |
| Sweden | 3.58 | | Singapore | 33.26 |
| Canada | 3.72 | | Germany | 35.35 |
| Russia | 4.12 | | Japan | 36.64 |
| Australia | 4.67 | | China | 41.52 |
| Finland | 7.11 | | Spain | 43.25 |
| Ireland | 8.05 | | Mexico | 44.95 |
| Chile | 8.98 | | India | 66.49 |
| Nigeria | 9.67 | | South Africa | 67.60 |
| United Kingdom | 14.35 | | South Korea | 85.22 |
| Netherlands | 16.66 | | Egypt | 141.17 |
| Vietnam | 18.13 | | Saudi Arabia | 974.17 |
| France | 21.38 | | United Arab Emirates | 1509.93 |
| Thailand | 23.01 | | | |
| Denmark | 25.27 | | | |

**What it shows that §0 could not.** Heat and water stress are different maps. Of the
countries §0 marks as every-or-nearly-every data center too hot, Malaysia, Nigeria and
Thailand are not water-stressed at all at national scale; only the **UAE and Saudi Arabia**
are both, and they are critically so. South Korea, with every data center on the cold side,
is at **high** stress. The *hot, dry* combination the layer was first asked for is real, and
it is two countries out of the 34 — not most of the world's data centers.

**Simplifications, written down.**
- **National, annual.** Water stress is a basin and a season. The US reads 28.16 % — *low* —
  while Rosa et al. 2026, mapping sites against local monthly balance, find about a quarter
  of the world's data centers water-scarce and most of the added exposure in the US. The two
  are not in conflict; this one is coarser.
- **Two values look carried forward.** The US value is identical in the series every year
  2015–2022, China's 2020–2022. They are drawn as the source labels them, and say so.
- **No World aggregate** exists in the series, so the legend has no tick and the readout
  counts countries. **Taiwan** is absent from it and has no ring here.
- **Not a function of the slider.** One measured year; the store holds no national
  projections, and Rosa's 25 % → 33 % at +3 °C is a site count, not these ratios.
- **Withdrawal, not consumption.** The indicator counts water taken, not water lost, so it
  cannot say how much a data center's cooling evaporates rather than returns.

**Sources.**
- World Bank, *Level of water stress* (ER.H2O.FWST.ZS) — <https://data.worldbank.org/indicator/ER.H2O.FWST.ZS>
- FAO AQUASTAT — <https://data.apps.fao.org/aquastat/>
- UN-Water, SDG indicator 6.4.2 — <https://www.sdg6data.org/en/indicator/6.4.2>

---

## 0d. Data Center Locations — where the mapped sites are *(implemented)*

§0 draws national figures at national hubs and says plainly that the facilities are not
there. This section is the facilities, as far as an open map has them.

**Source and method.** OpenStreetMap features tagged **`telecom=data_center`** — nodes, ways
and relations, a way or relation located at the centre the Overpass API computes for it —
queried on **1 December 2026**: **4,889 sites**. Each is binned by the south-west corner of
its **2° cell**, giving **581 occupied cells out of 16,200**. `tools/osm_datacenters.mjs`
re-runs the whole count, live or from a saved response, and prints the cell lines and the
summary figures below. It is this store's own arithmetic, so the record carries
`provenance: computed`, a method and the tool.

**What the count shows.**

| Cell (2°) | Sites | |
|---|---|---|
| 38–40 °N, 78–76 °W | **379** | Northern Virginia — Ashburn |
| 50–52 °N, 2–0 °W | 173 | London and Slough |
| 48–50 °N, 2–4 °E | 155 | Paris |
| 50–52 °N, 8–10 °E | 114 | Frankfurt |
| 52–54 °N, 8–6 °W | 86 | Dublin |
| 0–2 °N, 102–104 °E | 85 | Singapore and Johor |
| 40–42 °N, 112–114 °E | 85 | around Ulanqab, Inner Mongolia |
| 52–54 °N, 4–6 °E | 84 | Amsterdam |
| 32–34 °N, 98–96 °W | 76 | Dallas–Fort Worth |

The ten densest cells hold **26.9 %** of all sites; **242 cells hold exactly one**; the
median occupied cell holds **two**. Read against the siting layers: Northern Virginia sits on
a national grid of 384.4 gCO₂e/kWh and a national water ratio of 28.16 %; Singapore–Johor is
in the too-hot band; Ulanqab sits on China's 525.34 grid.

**Simplifications and limits, written down.**
- **Mapped, not existing.** 4,889 is about **55.5 %** of the 8,808 operational data centers
  Rest of World counts, and OSM is densest where its mappers are — Europe and North America —
  and thinnest across Asia, Africa and the Middle East, where §0 puts the hot sites. An empty
  cell is *nothing mapped*, not *nothing there*.
- **A feature is not a site.** A campus mapped as several buildings counts several times; a
  site tagged otherwise counts not at all; the tag carries no capacity, so 85 small rooms and
  85 hyperscale halls draw the same.
- **A snapshot.** OSM changes daily; a re-run will not reproduce these numbers exactly, and the
  record names the snapshot it holds.
- **2° cells.** Fine enough to separate metro markets, coarse enough that a cell can span a
  border — the Singapore cell includes Johor, Malaysia.

**Why a grid is admissible.** `@LAT51.78LON0.3` declined to ship a coarse climate grid,
because the store's load-bearing rule polices keys and a grid packed into one opaque key
escapes it. These are 581 separate readable `cell:` lines, each drawn by the app and each
passing the payload guard; that record's own exception — a grid derived from a generator
small enough to read stays admissible — is what this is. It is the largest block in the
store, and that cost is stated rather than hidden.

**Licence.** The cell lines are a database derived from OpenStreetMap: **© OpenStreetMap
contributors, Open Database License 1.0** — attribution and share-alike apply to them. The
rest of the repository stays MIT; `LICENSE` says which part is which.

**Sources.**
- OpenStreetMap copyright and licence — <https://www.openstreetmap.org/copyright>
- `telecom=data_center` — <https://wiki.openstreetmap.org/wiki/Tag:telecom%3Ddata_center>
- Overpass API — <https://overpass-api.de/>
- Open Database License 1.0 — <https://opendatacommons.org/licenses/odbl/1-0/>

---

## 0e. Data Center Capacity — how big, where a source says *(implemented)*

§0d counts how many sites are mapped. A count says nothing about size: a cell of 85 small
colocation rooms draws like a cell of 85 hyperscale halls. This section is size, in
megawatts, from the two industry sources whose figures can be read without a login.

**Regional totals — Cushman & Wakefield, H1 2026** (*operational capacity*):

| Region | Operational | Under construction | Planned |
|---|---|---|---|
| Americas | **50.3 GW** (94.1 % in the US) | 37.7 GW | 285 GW |
| EMEA | **> 12.1 GW** (*"exceeded"*) | 3.8 GW | 14.5 GW |
| Asia-Pacific | *not stated* | 4,764 MW | 21,691 MW |

The APAC update states its pipeline (26,455 MW in all), its **1,372 MW** delivered in H1 2026
and a 10.3 % vacancy, but no operational total; it is drawn as an **empty slot**, and with a
region missing there is no world whole, so the bars are shares of the Americas. EMEA's
*exceeded* is a lower bound and is drawn open-ended.

**Market inventories — CBRE, *Global Data Center Trends 2025*, Q1 2025** (*inventory*):

| Market | MW | Note |
|---|---|---|
| Northern Virginia | **3,046.1** | up 523 MW in a year; 0.76 % vacant |
| Atlanta | 1,279.4 | 2,159.3 MW under construction; 951.0 MW absorbed in a year |
| London | > 1,000 | *"over 1 GW of capacity"* — no exact figure |
| Seoul | 698 | |
| Mumbai | ~670 | *"total capacity of approximately"* — not labelled inventory |
| Phoenix | 617.0 | |
| São Paulo | 493 | 446.0 MW *occupied* |
| Santiago | 148 | |

These are the only markets whose totals CBRE states in its text; Dallas, Frankfurt, Tokyo,
Singapore, Dublin, Beijing and the rest are in a chart or a gated report and are not here.
Cushman & Wakefield's 107-market comparison publishes its per-market MW only in an
interactive chart.

**Simplifications, written down.**
- **Two bases, never summed.** Different firms, dates (Q1 2025 and H1 2026) and definitions
  (*inventory*, *operational*, *total capacity*, *occupied*). Rings and bars are separate
  readings.
- **Capacity is not consumption.** A megawatt rating is what a building can supply to IT
  equipment, not the energy it uses; neither source gives utilisation.
- **Planned is not forecast.** 285 GW planned in the Americas is an intention, and much of it
  will not be built. It is still the load the siting decisions of §0–§0c will be made for.
- **Eight markets is a sample of convenience**, set by what is readable, not by size.

**Sources.**
- Cushman & Wakefield, Americas Data Center Update H1 2026 — <https://www.cushmanwakefield.com/en/insights/americas-data-center-update>
- Cushman & Wakefield, EMEA Data Centre Update H1 2026 — <https://www.cushmanwakefield.com/en/insights/emea-data-centre-update>
- Cushman & Wakefield, APAC Data Centre Update H1 2026 — <https://www.cushmanwakefield.com/en/singapore/insights/apac-data-centre-update>
- CBRE, Global Data Center Trends 2025 — <https://www.cbre.com/insights/reports/global-data-center-trends-2025>

---

## 0f. Data Center Energy Use — the electricity they draw *(implemented)*

§0e is what data centers are *rated* to draw. This is what they *use*.

**Worldwide — IEA *Energy and AI* (2025), as reported by Carbon Brief.** The IEA's own
pages refuse automated reading, so these are Carbon Brief's figures, citing the IEA directly:

- Data centers are just over **1 %** of global electricity demand (and 0.5 % of CO₂ emissions).
- **945 TWh by 2030** in the base case, a **530 TWh** rise — so about **415 TWh in 2024**, a
  figure derived here from those two, not quoted — and **1,193 TWh by 2035**.
- Consumption has grown about **12 % a year since 2017**.
- Of 2024's use: **nearly half** in the United States, **25 %** China, **15 %** Europe.
- Power supplied: fossil fuels **nearly 60 %**, renewables **27 %**, nuclear **15 %**.

**By country — official statistics only.**

| Country | Share of national electricity | Year | Source | Also |
|---|---|---|---|---|
| Ireland | **21.8 %** | 2024 | CSO, metered | ~6,969 GWh; 5 % in 2015; ~23 % in 2025 per press reports of the next release |
| Singapore | **5.3 %** | 2019 | MTI parliamentary reply | 2.75 TWh; "about 7 %" circulates without an official source |
| United States | **4.4 %** | 2023 | LBNL for the DOE | 176 TWh; 58 TWh in 2014; **325–580 TWh by 2028**, ~6.7–12 % |

**What it shows.** Ireland is the extreme case anywhere: a fifth of a country's electricity,
quadrupled in nine years, concentrated in one metro. The US is the largest consumer but a
small share of a large grid — and the top of its 2028 range is more than triple its 2023 use.

**Simplifications, written down.**
- **Three rings.** Most countries publish no data-center share; the empty globe is the state
  of the statistics, not of the consumption. China has no ring.
- **Three methods.** CSO meters connection points it judges to be data centers, with no
  agreed definition; LBNL models; MTI states no method. Not comparable to a decimal place.
- **Secondary global figures**, and a **derived 2024 total**; the record's conf says so.
- **Bars as bounds.** *Nearly half* is drawn as an upper bound on the US, which makes the
  rest of the world a lower bound, at least 10 %.
- **Projections printed, not drawn** — they are the sources', not functions of the store's
  warming series.

**Sources.**
- CSO, Data Centres Metered Electricity Consumption 2024 — <https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2024/keyfindings/>
- LBNL, 2024 United States Data Center Energy Usage Report — <https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report>
- US DOE release — <https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers>
- MTI, written reply on data-centre electricity consumption — <https://mti.gov.sg/Newsroom/Parliamentary-Replies/2025/01/Written-reply-to-PQ-on-Electricity-consumption-when-data-centres>
- Carbon Brief, citing the IEA — <https://www.carbonbrief.org/ai-five-charts-that-put-data-centre-energy-use-and-emissions-into-context/>

---

## 0g. Data Center Cooling Water Use — what they evaporate *(implemented)*

§0f is the electricity data centers draw. This is the water their cooling consumes — water
withdrawn and not returned, mostly evaporated in cooling towers.

**By site — Google, 2025 Environmental Report (calendar 2024).** The appendix table *Water use
by data center location* gives withdrawal, discharge and consumption for 36 named sites, in
million US gallons, under third-party limited assurance; read from the PDF itself. No other
large operator publishes a site table.

| Site | Consumed | Withdrawn | Note |
|---|---|---|---|
| Council Bluffs, IA | **1,010.2** | 1,410.3 | the most of any site |
| Mayes County, OK | 833.2 | 1,108.3 | |
| Berkeley County, SC | 776.5 | 853.8 | |
| Papillion, NE | 416.9 | 532.3 | |
| St. Ghislain, Belgium | 393.3 | 511.7 | almost all non-potable |
| Douglas County, GA | 366.9 | 444.1 | mostly reclaimed wastewater |
| Henderson, NV | 207.4 | 359.9 | |
| Phoenix, AZ | **0.03** | 0.2 | air-cooled |
| Dublin, Ireland | 0.1 | 0.9 | air-cooled |
| Data centers total | **7,787** | 9,866 | 768.9 consumed at unnamed sites |

The other 26 sites are on the record's rings. Eight are footnoted **air-cooled** — Dublin,
Montreal, Pflugerville, Phoenix, San Bernardo, Storey County, Sydney, Wilmer — and none
consumes more than 1.5. Of freshwater withdrawn, Google rates **72 %** at low risk of
depletion or scarcity, **14 %** medium and **14 %** high.

**The United States — LBNL 2024 report for the DOE** (read from the full text, pp. 46, 55–56):

- Direct consumption **21.2 billion litres in 2014**, **66 billion in 2023**.
- 2023: **hyperscale and colocation 84 %**, internal **12 %** (64 % in 2014); the other 4 %
  is derived here as the remainder.
- Hyperscale alone **60–124 billion litres in 2028**.
- Average site WUE just over **0.36 L/kWh** through 2023, rising to **0.45–0.48**.
- Indirect, through electricity: **nearly 800 billion litres**, **4.52 L/kWh**, excluding PPAs
  and behind-the-meter generation.

**What it shows.** The thirstiest sites are in the humid Midwest and Southeast, and the
desert site in Phoenix consumes almost nothing: evaporative cooling is chosen where water is
cheap and saves electricity; air cooling spends electricity to save water. The siting
question is which of the two a basin can spare — §0c and §0b, read together.

**Simplifications, written down.**
- **One operator.** Google publishes; others do not. An empty place means no published
  figure, not no water.
- **Consumption, not withdrawal**, on the rings, with withdrawal in each note.
- **Direct water only drawn.** The indirect twelvefold is printed, not drawn — it belongs to
  the grid.
- **One year**, not a function of the warming series.

**Sources.**
- Google, 2025 Environmental Report — <https://www.sustainability.google/google-2025-environmental-report/>, PDF <https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf>
- LBNL, 2024 United States Data Center Energy Usage Report — <https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report>

---

## 0h. Data Center Heat Reuse — where the heat goes *(implemented)*

Practically all the electricity in §0f ends as heat. This is how much of it is used again.

**The measure.** The EU Energy Efficiency Directive (Delegated Regulation 2024/1364) has data
centres of 500 kW and more report an **Energy Reuse Factor (ERF)**: energy reused beyond the
facility's boundary over its total energy consumption, 0 to 1. Read from the Commission's
report COM(2026) 500 (21 September 2026), §2.2.3 and Figure 4, citing the first technical
report by DG ENER with AIT, Borderstep and EY:

- First reporting period, May–September 2024: **770** data centres reported, about **36 %** of
  those covered; six Member States reported none.
- **Only 67** reported any waste-heat reuse; about **1.8 %** of the heat generated was reused.
- National weighted averages, all reporting sites / sites reporting ERF only:

| Country | All reporting | Reporting ERF only |
|---|---|---|
| EU average | **1.8 %** | 20.5 % |
| Denmark | **17.3 %** | 23.6 % |
| Finland | 6.6 % | **45.7 %** |
| Hungary | 5.7 % | 5.7 % |
| Latvia | 3.9 % | 3.9 % |
| Netherlands | 2.3 % | 6.8 % |
| Italy | 1.2 % | 21.7 % |
| Germany | 0.8 % | 15.3 % |
| Austria | 0.1 % | 0.6 % |
| Spain | 0.1 % | 17.1 % |
| France | 0.1 % | 10.0 % |

The Commission's own caveat: the 1.8 % *may not be fully representative*, some values seemed
unrealistically high, and some Member States with known reuse projects reported none.

**Rules and plans.**
- **Germany, EnEfG §11:** data centres starting operation from 1 July 2026 must reach a reused
  share of at least **10 %**; from 1 July 2027, **15 %**; from 1 July 2028, **20 %** —
  annual average, within two years of starting.
- **Odense, Meta:** **165,000 MWh** of surplus heat a year to Fjernvarme Fyn, up to about
  9,000 households (Meta's site information sheet). Operating.
- **Hamina, Google:** to cover **80 %** of the local network's annual heat demand, according
  to Haminan Energia (Google, 20 May 2024). Planned at announcement.
- **Espoo, Microsoft with Fortum:** about **40 %** of Espoo's district heating "in the future"
  (City of Espoo, 2024). Planned.

**What it shows.** Reuse needs heating demand and a heat network beside the site; the
Commission names warm-region cooling coinciding with no heating need, and seasonality even
where need is high. The rings are Nordic and Baltic — the same cold band §0 favours for
free cooling, so cold siting pays twice.

**Simplifications, written down.**
- **Ten countries, a third of sites**, and Europe only; an empty place is missing reporting.
- **Weighted averages**: one large site moves a small country.
- **Plans and rules printed, not drawn.**

**Sources.**
- European Commission, COM(2026) 500 — <https://data.consilium.europa.eu/doc/document/ST-13443-2026-INIT/en/pdf>
- First technical report — <https://data.europa.eu/doi/10.2833/3168794>
- EnEfG §11 — <https://www.gesetze-im-internet.de/enefg/__11.html>
- Meta, Odense information sheet — <https://datacenters.atmeta.com/asset/odense-data-center-info-sheet/>
- Google, Hamina heat recovery — <https://blog.google/around-the-globe/google-europe/our-first-offsite-heat-recovery-project-lands-in-finland/>
- City of Espoo — <https://www.espoo.fi/en/articles/using-waste-heat-new-data-center-cover-40-espoos-district-heating-needs>

---

## 0i. Data Center Construction Pipeline — what is being built now *(implemented)*

§0e is what is built. This is what is being built, and so the load the siting choices of
§0–§0c are being made for now.

**CBRE, *North America Data Center Trends H1 2026*** (27 August 2026), eight primary markets,
read from the book's text and its press release:

- Under construction **7,481.1 MW**, up **24.8 %** in H1, a record.
- **80.4 %** committed (74.3 % a year earlier); *less than 1,500 MW* of future capacity available.
- Inventory **10,903 MW**, up 33.7 % year-over-year; vacancy **1.4 %**; net absorption 1,456.2 MW.

| Market | Under construction | Inventory | Pipeline / inventory | Note |
|---|---|---|---|---|
| Atlanta | **2,882 MW** | 1,803.2 | **160 %** | up 52.3 % in a year |
| Northern Virginia | 2,420.2 | **4,496.5** | 54 % | up 16.5 %, slowed by land and permitting; 0.2 % vacant |
| Dallas-Fort Worth | > 765 | 1,432.8 | ≥ 53 % | 95 % preleased; 3.7 GW greenfield planned |
| Hillsboro, OR | 170.3 | 491.4 | 35 % | > 90 % preleased |
| Chicago, Phoenix, Silicon Valley, New York | ≤ 1,243.6 together | 2,679.0 | | not stated in text |

The four stated markets hold 6,237.5 MW (with Dallas at its floor), so the other four hold at
most 1,243.6. Inventories are from the press release table (Q2 2026).

**Regional pipeline — Cushman & Wakefield H1 2026** (already in §0e): Americas **37.7 GW**
under construction, **285 GW** planned; EMEA 3.8 and 14.5 GW; Asia-Pacific 4,764 and 21,691 MW.

**What it shows.** The largest construction market is Atlanta, building 1.6 times its own
stock in a hot, humid climate; the pipeline is concentrated where land, power and fibre are,
not where cooling is cheapest. Northern Virginia is slowing on land and permits, not demand.
Four-fifths of what is being built is already let, so this is not speculation that may not
arrive.

**Simplifications, written down.**
- **Four markets, one country**, because only those are stated in readable text.
- **A lower bound drawn as a value** for Dallas.
- **Construction is not energy**, and planned is not built.
- **One half-year.**

**Sources.**
- CBRE, North America Data Center Trends H1 2026 — <https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026>
- CBRE press release, 27 August 2026 — <https://www.cbre.com/press-releases/north-american-data-center-demand-continues-to-outpace-supply-despite-record-construction-activity>
- Cushman & Wakefield, Americas Data Center Update H1 2026 — <https://www.cushmanwakefield.com/en/insights/americas-data-center-update>

---

## 0j. Data Center Power Purchase Agreements — the clean power they contract *(implemented)*

§0b is the grid a data center draws from. This is the clean power its operator contracts
alongside it: a power purchase agreement (PPA) is a long contract for a generator's output.

**Worldwide — BloombergNEF, 19 February 2026** (corporate clean-power deals, all buyers):

- **55.9 GW** in 2025, **10 %** below the prior year's record — the first fall in nearly a decade.
- US a record **29.5 GW**; EMEA **17 GW** (−13 %); APAC **6.9 GW** (from 10.7).
- **Meta, Amazon, Google and Microsoft: 49 %** of all activity. Meta and Amazon together
  **20.4 GW**, including **4.7 GW nuclear**.

**Europe, data centers only — Pexapark, 21 October 2025:**

- Data centers are about **a third** of the European PPA market.
- ~**19 GW** of grid-connected data-center capacity in 2024 (just under 100 TWh); **13.6 GW, 72 %**,
  contracted through PPAs. **4.3 GW** signed in 2024, up 18 %.
- 2025 so far: **Italy 568 MW**, **Finland 472 MW**, **Spain 314 MW**, and Ireland (no figure).

**Europe — Rystad Energy (2026):** data-center PPAs **4.2 GW in 2024 → 2.6 GW in 2025**; 20 % of
European offtake from 2024 to Q1 2026; Spain leads with **more than 2 GW across 12 deals**, the
Netherlands second; Amazon alone more than 3 GW since 2024.

**What it shows.** The buyers of clean power are now largely the builders of data centers, and
in Europe most existing data-center capacity is already contracted. What the contracts do not
show is when the power arrives: an annual PPA leaves the site on its local grid hour by hour,
which is why §0b, not this layer, is the carbon a site actually causes.

**Simplifications, written down.**
- **Three rings, partial year, Europe only** — the countries with a stated figure.
- **Trackers never summed** — Pexapark, Rystad and BloombergNEF count different deals.
- **Contracts, not deliveries.**

**Sources.**
- BloombergNEF — <https://about.bnef.com/insights/clean-energy/corporate-clean-energy-buying-fell-in-2025-after-nearly-a-decade-of-growth/>
- Pexapark — <https://pexapark.com/blog/a-data-center-tale-the-hunger-for-ppas/>
- Rystad Energy — <https://www.rystadenergy.com/insights/european-data-center-ppas-fall-even-as-capacity-buildout-accelerates>

---

## 0k. Data Center Backup Generator Emissions — the diesel kept for outages *(implemented)*

Every other data-center layer is the electricity drawn from a grid. This is the fuel burned on
site: the diesel generators kept for outages and run for tests.

**Virginia — JLARC Report 598, *Data Centers in Virginia* (December 2024), Chapter 5:**

- About **8,000** permitted generators statewide; **54** per site on average; typically
  **1–3 MW** per unit. Nearly all **Tier 2**, permitted for emergencies and maintenance only;
  some newer sites add SCR, and only one uses Tier 4.
- **2023 actual emissions: 7 %** of permitted, mostly maintenance testing (monthly 10–30 min,
  one 1–4 h annual test).
- Since 2015, generator NOx **more than doubled**, CO tripled, PM five times larger; still
  **< 4 %** of Northern Virginia's NOx and ≤ 0.1 % of its CO and PM.
- Worst case, every Northern Virginia data center at its permitted maximum in a prolonged
  outage: **over 9,000 tons of NOx**, about **half** the region's typical annual emissions from
  all sources. A site would reach its annual limit *within a few days*.

**Health cost — Han, Wu, Li, Wierman, Ren, *The Unpaid Toll*, arXiv 2412.06288 v4 (June 2026):**

- Permitted at end-2024: **~13,000 short tons NOx**, 1,400 VOC, 50 SO₂, 600 PM2.5 a year.
- Reference case, **10 %** of permitted: ~**14,000** asthma symptom cases, **13–19** deaths,
  **$220–300 million** a year across the US. Full permitted levels: **$2.2–3.0 billion**.
- Top ten counties by cost per household (reference case), Figure 2b:

| County | $ / household / year | Range |
|---|---|---|
| Fairfax City, VA | **99.5** | 85.8–113.1 |
| Falls Church, VA | 58.3 | 46.6–69.9 |
| Montgomery, MD | 46.9 | 40.9–53.0 |
| Frederick, MD | 44.1 | 37.6–50.6 |
| Carroll, MD | 41.0 | 35.0–46.9 |
| Manassas City, VA | 37.2 | 32.1–42.3 |
| Fairfax, VA | 36.4 | 31.9–40.9 |
| Manassas Park, VA | 35.4 | 29.9–40.8 |
| Fauquier, VA | 29.8 | 25.3–34.4 |
| Loudoun, VA | 29.6 | 25.9–33.4 |

**What it shows.** The generators sit in Loudoun; the modelled cost per household is higher
in nine other counties, Maryland's among them - the paper's point that harm reaches downwind
communities, not only host ones. And the exposure is mostly unused
permission: 93 % of what was allowed went unemitted in 2023, which is exactly what a long
outage across one airshed would spend.

**Simplifications, written down.**
- **Modelled cost, assumed run time** — 10 % of permitted, against JLARC's measured 7 %; a preprint.
- **Virginia only**, the state whose permits are public; ten counties, the paper's top ten.
- **Worst case printed, not drawn.**

**Sources.**
- JLARC, Report 598 — <https://jlarc.virginia.gov/pdfs/reports/Rpt598.pdf>
- Han et al., *The Unpaid Toll* — <https://arxiv.org/abs/2412.06288>
- Virginia DEQ, issued air permits for data centers — <https://www.deq.virginia.gov/permits/air/issued-air-permits-for-data-centers>

---

## 0l. Data Center Land Use — the ground they cover *(implemented)*

§0d counts mapped data centers as points. This measures the ones mapped as outlines.

**Method.** Every OpenStreetMap feature tagged `telecom=data_center` mapped as a closed way or a
multipolygon, in the 2026-12-01 Overpass snapshot; area on a local equal-area plane (longitude
scaled by the cosine of the ring's mean latitude); an outline whose centre lies inside a larger
data-center outline left out, so a site and its buildings count once; summed in hectares by
2° cell. `tools/osm_datacenter_land.mjs` re-runs it.

- **3,981** outlines measured, **219** nested inside larger ones, **3,762** kept.
- **7,169 ha** (~72 km²) in **400 occupied cells**; the ten largest hold **43.7 %**.
- Median outline **0.61 ha**.

| Cell | ha | What is in it, as OSM names it |
|---|---|---|
| 24–26 °N, 54–56 °E (Abu Dhabi) | **716.8** | *Stargate UAE Abu Dhabi*, one outline of 704 ha |
| 38–40 °N, 78–76 °W (Northern Virginia) | **639.3** | hundreds of campuses |
| 36–38 °N, 88–86 °W (Tennessee) | 439.9 | Google Montgomery 247 ha, Meta Gallatin 158 ha |
| 64–66 °N, 26–28 °E (Finland) | 329.1 | *Alussuo*, a 230 ha construction site |
| 32–34 °N, 98–96 °W (Dallas) | 252.7 | |

**Loudoun County Data Center Dashboard** (as of 1 September 2026): **58.3 million sq ft** built or
under construction (245 buildings); **33.8 million** approved, not yet permitted (114); **21
million** in the legislative process (54). On 18 November 2026 the Board paused action on
legislative data-center and substation applications for up to 12 months, affecting 33 active
applications.

**JLARC (2024):** about 150 Virginia sites, 340 buildings, **63 million sq ft on 7,200 acres**.

**What it shows.** The largest single pieces of data-center ground are new AI campuses, several
not yet built, and they are not where the existing industry is. The OSM total is a floor:
Virginia's official 7,200 acres (~2,900 ha) is several times what OSM outlines in its densest cell.

**Simplifications, written down.**
- **Outlined, not existing** — points have no area; an empty cell is nothing outlined.
- **Outlines vary** — parcels, footprints and construction sites mixed.
- **Floor space and land never compared** — the bars are Loudoun's square feet.
- **ODbL cells**, like §0d's.

**Sources.**
- OpenStreetMap — <https://www.openstreetmap.org/copyright>, tag <https://wiki.openstreetmap.org/wiki/Tag:telecom%3Ddata_center>
- Loudoun County dashboard — <https://www.loudoun.gov/6439/Data-Centers-Data-Center-Dashboard>
- Loudoun County, application pause — <https://www.loudoun.gov/CivicAlerts.aspx?AID=10993>
- JLARC, Report 598 — <https://jlarc.virginia.gov/pdfs/reports/Rpt598.pdf>

---

## 0m. Data Center Noise — the limits on the hum next door *(implemented)*

Every other layer is about what a data center draws or emits at a distance. This is what its
neighbours hear: fans, chillers and transformers that run all night.

**Limits a data center must meet at a home** (dB(A), night where set):

| Place | Limit | Status | Source |
|---|---|---|---|
| Germany | **40** night, 55 day (general residential); 35 / 50 purely residential | in force (TA Lärm 1998, amended 2017) | Berlin Senate summary of TA Lärm |
| Chandler, AZ | **44** | requirement, weighting not stated | Prince William County staff review of peer communities, 2024 |
| Prince William County, VA | **47** night, 52 day; **65 / 60 dB(C)** | proposed by staff, January 2025 | county presentation; Board accepted dB(C) March 2025, voted October 2025 — adopted text not read |
| Loudoun County, VA | **55** at the residential property line | in force; no night split stated | county noise page |

**Reference — WHO Night Noise Guidelines for Europe (2009):** Lnight,outside **40 dB** target;
**55 dB** interim target only where 40 cannot be reached soon.

**The measurement problem.** Loudoun: dBA *generally do[es] not capture low frequency noise or
the discomfort caused by steady tonal sounds*, and the county has no tonal or low-frequency rule
yet (amendments expected 2027); it requires noise studies before and after construction.
Prince William's consultants: the A-weighted scale *doesn't effectively address the
low-frequency noise generated by data centers* — hence the dB(C) columns.

**What it shows.** The limits span 15 dB — a factor of about 30 in sound energy — between
Germany's general rule and Loudoun's, and the loosest sits where the most data centers are.
And the unit most rules use is the one both Virginia counties say misses the problem.

**Simplifications, written down.**
- **Limits, not measurements** — no readable public measurements were found.
- **Four places, three statuses** — in force, proposed, reported second-hand.
- **Not a climate quantity** — included because it shapes siting.

**Sources.**
- Loudoun County — <https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality>
- Prince William County, January 2025 — <https://pwcva.gov/assets/2025-01/Noise%20Ordinance%20update%20Presentation%20%20JMT.DCOAG%20%201.8.25.pdf>
- Prince William County, peer communities, 2024 — <https://pwcva.gov/assets/2024-12/JMT%20Presentation%20Slides%20v2%20for%209.11.24%201.pdf>
- Berlin Senate, TA Lärm values — <https://www.berlin.de/umwelt/themen/laerm/artikel.256029.php>
- WHO Europe, Night noise guidelines (2009) — <https://www.who.int/europe/publications/i/item/9789289041737>

---

## 0n. Data Center E-Waste — where the servers go *(implemented)*

Every layer above is about hardware in service. This is the hardware retired.

**Global E-waste Monitor 2024 (UNITAR / ITU), for 2022:**

- **62 billion kg** generated, **7.8 kg** per capita, up from 34 billion kg in 2010.
- **22.3 %** documented as formally collected and recycled.
- Content: **31 billion kg metals**, 17 plastics, 14 other materials.
- Regions, kg per capita generated / documented collected: Europe 17.6 / 7.53 (42.8 %), Oceania
  16.1 / 6.66 (41.4 %), Americas 14.1 / 4.2 (30 %), Asia 11.8 %, Africa 0.7 %.
- Servers, routers and data storage are category 0307, *professional IT equipment*; the country
  annex does not break them out.

**National rates** — documented collected ÷ generated, both from the annex (million kg), computed
here by `tools/ewaste_rates.mjs`:

| Country | Generated | Documented | Rate |
|---|---|---|---|
| Finland | 118 | 89.6 | **75.9 %** |
| Norway | 145 | 107.2 | 73.9 % |
| Sweden | 221 | 151.2 | 68.4 % |
| Ireland | 103 | 67.4 | 65.4 % |
| Denmark | 131 | 79 | 60.3 % |
| France | 1,445 | 860.7 | 59.6 % |
| Netherlands | 387 | 228.5 | 59.0 % |
| United States | 7,188 | 4,052.8 | 56.4 % |
| Germany | 1,767 | 956.6 | 54.1 % |
| Australia | 583 | 292.4 | 50.2 % |
| Republic of Korea | 930 | 443.1 | 47.6 % |
| Spain | 935 | 395.2 | 42.3 % |
| Italy | 1,124 | 461.6 | 41.1 % |
| United Kingdom | 1,652 | 501.9 | 30.4 % |
| Japan | 2,638 | 613.4 | 23.3 % |
| China | 12,066 | 1,951.7 | **16.2 %** |
| Canada | 774 | 98 | 12.7 % |
| South Africa | 527 | 22.9 | 4.3 % |
| Thailand | 753 | 29 | 3.9 % |
| Mexico | 1,499 | 52.6 | 3.5 % |
| Brazil | 2,443 | 79 | 3.2 % |
| Chile | 230 | 7.3 | 3.2 % |
| United Arab Emirates | 178 | 5.4 | 3.0 % |
| India | 4,137 | 59.6 | **1.4 %** |

No documented collection (N/A): **Singapore** (121 million kg generated), **Malaysia** (411),
**Saudi Arabia** (617), **Indonesia** (1,886).

**Generative AI — Wang, Zhang, Tzachor, Chen, *Nature Computational Science* (2024), abstract:**
1.2–5.0 million tonnes accumulated over 2020–2030; *rapid server turnover* and chip-import
restrictions intensify it; circular-economy strategies could reduce it by 16–86 %.

**What it shows.** Several data-center hubs in Asia, Latin America and the Gulf
document the least, or nothing; the Nordic countries the most. AI's own
addition is small against 62 billion kg a year; what it falls into is the problem.

**Simplifications, written down.**
- **All e-waste, not servers** — the annex has no server column.
- **Documented, not actual** — undocumented is not necessarily unrecycled.
- **A computed ratio** of two transcribed numbers.

**Sources.**
- Global E-waste Monitor 2024 — <https://ewastemonitor.info/wp-content/uploads/2024/12/GEM_2024_EN_11_NOV-web.pdf>, executive summary <https://ewastemonitor.info/wp-content/uploads/2024/03/GEM_2024_18-03_web_executive-Summery.pdf>
- ITU — <https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx>
- Wang et al. 2024 — <https://www.nature.com/articles/s43588-024-00712-6>

---

## 0o. Data Center Embodied Carbon — the carbon built in before the power is on *(implemented)*

Every layer above counts what a data center draws or emits while running. This is what it is
made of: steel, concrete, and the manufacturing of its servers and chips — Scope 3 category 2,
*capital goods*, in each company's own accounts. All read from the reports' data tables.

| Company | Capital goods (Mt CO₂e) | Year | Context |
|---|---|---|---|
| Amazon | **16.96** | 2025 | 10.39 (2022), 10.03 (2023), 11.82 (2024); +43 % YoY; Scope 3 61.74 Mt |
| Microsoft | **9.04** | FY25 | 3.434 (FY20) → 4.085 → 4.785 → 5.990 → 6.291 → 9.044; total 13.06 → 21.12 Mt |
| Meta | **8.73** | 2025 | of 11.90 Mt gross (11.8 net); purchased goods 2.62; net emissions +45 % YoY |
| Google | *not separated* | 2024 | capital goods + use of sold products 5.56 Mt; **data-center construction ~1.6 Mt, +54 %, 19 % of ambition-based Scope 3** |

**Reduction measures, as stated:**
- Microsoft: target 30 % less embodied carbon per design vs baseline; multi-storey −15–25 %;
  hybrid mass timber up to −35 % structural; Stegra green steel *up to 95 % lower emissions*.
  Concrete and steel ~8 % and 7 % of global CO₂ (as cited by Microsoft).
- Meta: newest designs ~77 % less embodied carbon than original specifications.
- Amazon: 2025 — 33 data centers with lower-carbon steel, 39 with lower-carbon concrete; 195,000 t
  embodied CO₂e avoided across 61 projects.
- Google: design optimisation ~9 % lower embodied intensity per building; low-carbon steel up to
  40 % lower construction emissions.

**What it shows.** What these companies build is now one of the fastest-growing lines in their
footprints: Amazon's capital goods +43 % in one year, Microsoft's 2.6-fold in five, Meta's three
quarters of everything it reports. Clean-power contracts (§0j) do not touch any of it.

**Simplifications, written down.**
- **Capital goods ≠ data centers** — warehouses, offices, devices included; an upper bound.
- **Different years and boundaries** — fiscal vs calendar, Google's ambition-based boundary.
- **Drawn at headquarters**, not where the carbon is emitted.

**Sources.**
- Microsoft, 2026 Environmental Data Fact Sheet — <https://aka.ms/SustainabilityFactsheet2026>; report <https://www.microsoft.com/en-us/corporate-responsibility/sustainability/report>
- Meta, 2026 Sustainability Report — <https://sustainability.atmeta.com/sustainability-report/>
- Amazon, 2025 Sustainability Report — <https://sustainability.aboutamazon.com/2025-amazon-sustainability-report.pdf>
- Google, 2025 Environmental Report — <https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf>

---

## 0p. Data Center Water Stress Siting — the basin each site sits in, not the country *(implemented)*

§0c draws national withdrawal ratios. A data center draws on one basin, so this places each
mapped site in its own.

**Method.** The 4,889 OpenStreetMap `telecom=data_center` sites of the 2026-12-01 snapshot
(nodes, and ways and relations at their Overpass centres) are each placed in the **WRI
Aqueduct 4.0** `baseline_annual` polygon that contains them — HydroBASINS level 6 cut by
province — and take its **baseline water stress** class (`bws_cat`): withdrawals over available
renewable supply, 1979–2019; low < 10 %, low–medium 10–20, medium–high 20–40, **high 40–80**,
**extremely high > 80**. `tools/datacenter_water_siting.py` (Python: the geodatabase needs GDAL
via pyogrio) re-runs it. 4,886 placed, 3 outside every polygon.

| Class | Sites | Share |
|---|---|---|
| extremely high | 764 | 15.6 % |
| high | 1,129 | 23.1 % |
| medium–high | 643 | 13.2 % |
| low–medium | 767 | 15.7 % |
| low | 1,563 | 32.0 % |
| arid and low water use | 15 | 0.3 % |
| no data | 5 | 0.1 % |

**High or extremely high: 1,893 of 4,886, 38.7 %.**

**Countries with ≥ 30 mapped sites**, share in high or extremely high: South Africa 98.1 (53/54),
Belgium 92.1, Mexico 88.6, Indonesia 85.3, India 82.2, Australia 72.0 (103/143), Spain 67.6,
China 65.3 (141/216), United Kingdom 59.9 (173/289), Germany 59.0 (164/278), Russia 57.5, Canada
52.2, **United States 38.5 (710/1,845)**, Italy 30.1, France 17.4 (63/363), Argentina 12.5, Sweden
11.8, Netherlands 8.1; **0** in Brazil, Finland, Ireland (0/90), Japan (0/128), Malaysia, New
Zealand, Singapore (0/70).

**Single basins** (withdrawals / supply): Ashburn 0.06 (low), Amsterdam 0.08, Dublin 0.10, Paris
0.13, Mumbai 0.13, Dallas 0.18, London and Slough 0.52 (high), Chicago 0.54, Frankfurt 0.55,
Johannesburg 0.93 (extremely high), **Phoenix 2.48**.

**What it shows.** Stress does not follow heat, and it does not follow the national average:
Singapore is hot and all low; the UK is low nationally (§0c) and high where its data centers
cluster. Within the US, Northern Virginia's basin is among the least stressed and Phoenix's
among the most. Rosa et al.'s 25 % (§0, monthly, demand vs supply, 9,347 sites) and this 38.7 %
(annual average, withdrawals vs supply, 4,886 OSM sites) measure different things and are
never summed.

**Simplifications, written down.**
- **Mapped sites only**, unweighted by size; OSM covers ~55 % and is thin outside Europe and
  North America.
- **The basin's stress, not the site's use** — an air-cooled site in a stressed basin uses little.
- **Rings at mean positions** of each country's sites.
- **Counts ODbL**; Aqueduct CC BY 4.0.

**Sources.**
- WRI Aqueduct 4.0 — <https://www.wri.org/data/aqueduct-global-maps-40-data>, <https://www.wri.org/research/aqueduct-40-updated-decision-relevant-global-water-risk-indicators>
- OpenStreetMap — <https://wiki.openstreetmap.org/wiki/Tag:telecom%3Ddata_center>, <https://www.openstreetmap.org/copyright>
- Rosa et al. 2026 — <https://pubs.acs.org/doi/10.1021/acs.est.6c08088>

---

## 0q. Data Center Grid Interconnection Queue — the line to plug in *(implemented)*

A data center needs a grid that has built the supply for it. Supply waits in the generator
interconnection queue; data centers wait in large-load queues of their own.

**Generation and storage — LBNL, *Queued Up: 2026 Edition*** (data to end 2025):

| Region | Active (GW) | Requests | Operational (GW) | Withdrawn (GW) |
|---|---|---|---|---|
| West (non-ISO) | **567.4** | 1,603 | 64.7 | 949.5 |
| ERCOT | **408.0** | 1,527 | 95.3 | 262.0 |
| MISO | 382.2 | 1,646 | 73.3 | 622.9 |
| CAISO | 191.3 | 432 | 37.8 | 631.2 |
| SPP | 171.2 | 683 | 45.1 | 382.9 |
| Southeast (non-ISO) | 152.9 | 957 | 112.4 | 603.3 |
| PJM | 144.3 | 1,134 | 97.6 | 638.1 |
| NYISO | 29.2 | 190 | 24.8 | 324.1 |
| ISO-NE | 14.8 | 72 | 16.5 | 118.1 |

- **2,061 GW** active in 8,244 requests, against a US installed fleet of **1,374 GW**.
- About **19 % of projects (13 % of capacity)** requested 2000–2020 reached operation by end 2025.
- Median request-to-operation for projects built in 2025: **61 months** (36 in 2015, 22 in 2008).
- Of 2,290 GW active at end 2024, **53 GW** reached operation in 2025 — **2 %**.
- The report *does not include load interconnection*.

**Large loads — ERCOT** (Senate panel, 29 July 2026; data panel, 19 August 2026):

- ~**474 GW** of large loads seeking interconnection, **~90 % data centers** (requests as of June 2026).
- Generation queue, 30 June 2026: **462,785 MW** in 1,949 requests — energy storage 170,945,
  solar 161,554, gas 77,607, wind 47,991, other the remainder.
- ~**205 GW** of large load eligible for *Batch Zero* on existing studies (28 July 2026).

**What it shows.** In ERCOT the load waiting to connect now exceeds the generation waiting to
connect. Nationally, the supply queue is larger than the whole fleet, but it converts slowly
and mostly not at all — the median project built in 2025 waited five years.

**Simplifications, written down.**
- **Two queues kept apart** — LBNL generation by region as rings; ERCOT load printed.
- **A queue is not a forecast**, on either side.
- **Rings at headquarters** or a representative city.

**Sources.**
- LBNL, Queued Up 2026 — <https://eta-publications.lbl.gov/sites/default/files/2026-06/queued_up_2026_edition.pdf>, <https://emp.lbl.gov/queues>
- ERCOT, 29 July 2026 — <https://www.ercot.com/files/docs/2026/07/29/ERCOT-Senate-July-29-Panel-1-Assessing-The-Grid.pdf>
- ERCOT, 19 August 2026 — <https://www.ercot.com/files/docs/2026/08/19/ERCOTPanel1DataCenters.pdf>

---

## 0r. Data Center Demand Forecast — what they are projected to draw *(implemented)*

The other data-center layers record what is built, used or waiting. This one records what a
single forecaster expects: the IEA's *Energy and AI* (April 2025), read in full from the PDF,
Annex A.

**Base Case, data center electricity by region** (Table A.4, TWh):

| Region | 2020 | 2023 | 2024 | 2030 |
|---|---|---|---|---|
| World | 269 | 361 | 416 | **946** |
| North America | 112 | 158 | 187 | 434 |
| United States | 108 | 154 | 183 | **426** |
| Central and South America | 1.5 | 1.5 | 1.7 | 3.3 |
| Europe | 57 | 66 | 68 | **113** |
| Africa | 1.1 | 1.3 | 1.4 | 2.9 |
| Middle East | 1.1 | 1.3 | 1.5 | 3.0 |
| Asia Pacific | 93 | 128 | 150 | 378 |
| China | 62 | 84 | 102 | **277** |

- Asia Pacific excluding China, drawn as a ring, is this store's subtraction: 101 in 2030, 48 in 2024.
- The listed regions without double counting sum to 926.2 in 2030 against the world's 946.
- In the text: US +240 TWh (130 %), China +175 (170 %), Europe +45 (70 %), Japan +15 (80 %);
  the US and China are nearly 80 % of the growth. 2024 is ~415 TWh in the text, 416 in the table.

**World by case** (Table A.1, TWh in 2030): Base **946**, Lift-Off **1,264**, High Efficiency
**792**, Headwinds **669**. Base Case 2030 by kind: hyperscale 378, colocation and service
provider 355, enterprise 213 — the bars. Installed capacity 97 GW (2024) → 226 GW (2030).
2035 Base Case 1,193 TWh, which the IEA calls exploratory.

**The April 2026 update** — *Key questions on energy and AI*: 2025 at **485 TWh**, 2030 at
**950** (executive summary, as quoted; the IEA site refuses automated reading). Its June 2026
slides, read in full: demand "grew by almost 20 % in 2025", and the 2030 outlook "remains
close to the trajectory set out in our 2025 report". No regional table, so the rings stay on
the 2025 annex.

**Beside it, not on it.** LBNL for the DOE: US 176 TWh in 2023, **325–580 TWh in 2028**.

**Simplifications, written down.**
- **Base Case only** on the globe; the other cases are printed.
- **Rings at representative cities**, Europe's at Paris, where the IEA sits.
- **Licence** — Annex A is CC BY-NC-SA 4.0; LICENSE names the values taken from it.

**Sources.**
- IEA, Energy and AI (2025) — <https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf>
- IEA, Key questions on energy and AI (2026) — <https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary>, slides <https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf>
- LBNL, 2024 US Data Center Energy Usage Report — <https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report>

---

## 0s. Data Center Electricity Price Impact — who pays for the power *(implemented)*

Whether data centers raise other customers' prices is contested, and the evidence runs both
ways. The layer draws the one official attribution there is, beside measured prices it does
not attribute.

**PJM capacity charges — Monitoring Analytics, Market Monitor Report, 28 July 2026, p. 5:**

| Delivery year | Actual | Without all data center load | Change | Share |
|---|---|---|---|---|
| 2025/2026 BRA | $14,687,047,358 | $5,354,943,499 | $9,332,103,858 | 63.5 % |
| 2026/2027 BRA | $16,124,370,889 | $8,853,172,918 | $7,271,197,971 | 45.1 % |
| 2027/2028 BRA | $16,411,578,225 | $9,913,924,713 | $6,497,653,512 | 39.6 % |
| 2028/2029 BRA | $16,407,949,025 | $10,140,129,902 | $6,267,819,123 | 38.2 % |
| **Total** | **$63,630,945,497** | **$34,262,171,032** | **$29,368,774,465** | **46.2 %** |

- All data center load in the forecasts: 7,927 / 11,993 / 17,071 / 21,470 MW (above embedded:
  4,654 / 7,892 / 13,018 / 16,436).
- Total cost of wholesale power, first six months of 2026: **$114.50/MWh**, $103.40 without the
  data center effect — $11.11, 9.7 %.
- The monitor's position: take data center load out of the capacity market into a dedicated auction.

**Residential prices — EIA Electric Power Monthly Table 5.6.B**, January–September, cents/kWh
(2026 preliminary); the change is computed by `tools/eia_price_change.mjs`:

| Jurisdiction | 2026 | 2025 | Change |
|---|---|---|---|
| District of Columbia | 24.96 | 21.44 | **+16.4 %** |
| Ohio | 18.84 | 16.72 | +12.7 % |
| Virginia | 17.03 | 15.14 | **+12.5 %** |
| Pennsylvania | 21.24 | 19.00 | +11.8 % |
| Maryland | 21.34 | 19.13 | +11.6 % |
| New Jersey | 24.14 | 22.42 | +7.7 % |
| Delaware | 18.08 | 16.92 | +6.9 % |
| West Virginia | 15.64 | 15.42 | +1.4 % |
| United States | 18.19 | 17.14 | +6.1 % |

**The other direction — LBNL, Retail Electricity Price Trends and Drivers, 2026 edition.**
From 2019 to 2025 the highest-growth states generally saw real prices fall; "presence of
significant data center load does not appear to alter conclusions". PJM is its case of growth
meeting constrained supply; capacity prices are "one but not the only contributor"; vertically
integrated states are "shielded to some extent". Claimed savings it lists: Georgia PSC −$8.50/month
residential (2029–2031, a condition of approval), NIPSCO $7–9/month from 2032, DTE −8 %, PG&E
−10 % for 10 GW — "positive outcomes are not assured".

**Modelled forward.** Open Energy Outlook brief (June 2025): wholesale costs +8 % nationally by
2030, >25 % in Central and Northern Virginia. NC State's release on the published paper
(Environmental Research Letters, 2026): 6–29 % nationally, up to 57 % in places — not read at
source.

**Simplifications, written down.**
- **Rings not attributed** — total price change, every cause in it.
- **A counterfactual on the bars** — the monitor's, disputed.
- **Partial-PJM states left out**; rings at state capitals.

**Sources.**
- Monitoring Analytics — <https://www.monitoringanalytics.com/reports/Presentations/2026/IMM_MC_Market_Monitor_Report_20260728.pdf>, <https://www.monitoringanalytics.com/reports/Reports/2026/IMM_Analysis_of_the_20272028_RPM_Base_Residual_Auction_Part_A_20260105.pdf>
- EIA — <https://www.eia.gov/electricity/monthly/xls/table_5_06_b.xlsx>
- LBNL — <https://eta-publications.lbl.gov/sites/default/files/2026-03/retail_price_trends_2026_edition.pdf>
- Open Energy Outlook — <https://energy.cmu.edu/_files/documents/electricity-grid-impacts-of-rising-demand-from-data-centers-and-cryptocurrency-mining-operations.pdf>; NC State — <https://news.ncsu.edu/2026/05/data-centers-power-bills/>

---

## 0t. Data Center Carbon Emissions — what the grid burns for them *(implemented)*

Scope 2 emissions — from purchased electricity — are most of a data center's operational
footprint. They are reported two ways under the GHG Protocol: **location-based** (electricity ×
average grid emission factor) and **market-based** (emission factors of the contracts the
company holds). Only Meta publishes them by data center.

**Meta, 2026 Sustainability Report, "Market-based vs. Location-based" (t CO2e).** Market-based
is 0 at every owned site in 2024 and 2025.

| Site | 2025 location-based | 2024 location-based |
|---|---|---|
| Altoona (IA) | 837,244 | 666,434 |
| Sarpy (NE) | 659,929 | 528,913 |
| Prineville (OR) | 586,710 | 498,192 |
| Stanton Springs (GA) | 549,412 | 453,803 |
| Huntsville (AL) | 492,419 | 353,862 |
| Los Lunas (NM) | 424,949 | 385,582 |
| Fort Worth (TX) | 387,499 | 372,728 |
| Henrico (VA) | 355,364 | 255,314 |
| Eagle Mountain (UT) | 344,391 | 321,585 |
| Clonee (Ireland) | 286,642 | 312,427 |
| New Albany (OH) | 254,220 | 216,600 |
| DeKalb (IL) | 239,732 | 154,732 |
| Gallatin (TN) | 236,964 | 147,025 |
| Forest City (NC) | 181,161 | 144,104 |
| Mesa (AZ) | 92,197 | 8,317 |
| Kansas City (MO) | 87,507 | 12,993 |
| Odense (Denmark) | 38,910 | 56,596 |
| Kuna (ID) | 8,766 | – |
| Temple (TX) | 6,694 | – |
| Luleå (Sweden) | 5,290 | 5,298 |

| Row | 2024 market | 2024 location | 2025 market | 2025 location |
|---|---|---|---|---|
| Data centers total | 484 | 5,862,614 | 6,146 | **7,753,046** |
| Leased data center facilities | 0 | 933,858 | 0 | 1,501,183 |
| Other data center-related facilities | 484 | 34,253 | 6,146 | 175,867 |
| Total operational | 7,876 | 5,967,348 | 10,861 | 7,844,361 |

The 20 sites sum to 6,076,000, four tonnes over the total less leased and related — source rounding.

**Google, 2025 Environmental Report (2024):** scope 2 location-based **11,283,200** t CO2e,
market-based **3,059,100**; ~95 % of the market-based from data centers and offices; global
hourly CFE 66 %, nine of 20 data-center grid regions at 80 % or more.

**IEA, Energy and AI:** ~**180 Mt** CO2 from data-center electricity today (2024), excluding
backup generation, ~0.5 % of combustion emissions; Base Case peak ~**320 Mt** by 2030 and ~300
by 2035; Headwinds ~215, High Efficiency ~265 in 2030; Lift-Off plateau ~475 Mt. Supply mix
today: coal ~30 %, renewables 27 %, gas 26 %, nuclear 15 %.

**Simplifications, written down.**
- **One company's sites** — the only site-level table published.
- **Location-based drawn, market-based printed** — the grid's emissions, not the contracts'.
- **Leased facilities are a bar**, with no location in the source.

**Sources.**
- Meta — <https://sustainability.atmeta.com/sustainability-report/>
- Google — <https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf>
- IEA — <https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf>

---

## 0u. Data Center Renewable Energy — the renewables they claim *(implemented)*

**EU — COM(2026) 500, §2.2.4 and Figure 5**, first reporting period under the Energy
Efficiency Directive and Delegated Regulation (EU) 2024/1364. REF = renewable energy
consumption ÷ total energy consumption, self-reported; nuclear is not counted.

- EU weighted average **0.86** (weighted by each site's energy use).
- Over **70 %** of reporting sites match 100 % of electricity with renewables annually.
- Much of it via PPAs and guarantees of origin "not necessarily connected to local production
  or new additions of renewable production".
- CNDCP signatories: 75 % renewable or hourly CFE by end 2025, 100 % by 2030.

Figure 5 labels, countries with ≥ 3 reporting data centres (drawn):

| Country | REF |
|---|---|
| Greece | 1.00 |
| Finland | 1.00 |
| Ireland | 0.99 |
| Belgium | 0.96 |
| Denmark | 0.96 |
| Spain | 0.94 |
| Germany | 0.89 |
| Lithuania | 0.81 |
| France | 0.80 |
| Italy | 0.80 |
| Netherlands | 0.79 |
| Poland | 0.59 |
| Austria | 0.58 |
| Sweden | 0.50 |

Fewer than 3 reporting (printed only): Bulgaria 1.00, Latvia 0.84, Portugal 0.36, Luxembourg 0.25.

**World, physical — IEA, Energy and AI:** electricity consumed by data centres in 2024 by
source, counting the local grid mix, not contracts: coal ~30 %, renewables ~27 %, gas 26 %,
nuclear 15 %. Renewables meet nearly half of demand growth to 2030 (Base Case).

**Hourly — Google, 2025 Environmental Report:** 66 % hourly CFE across its data centres in
2024; nine of 20 grid regions ≥ 80 %.

**Simplifications, written down.**
- **Claimed, not physical** — the rings are reported REF; the bars are the IEA's physical mix.
- **Countries with < 3 sites printed, not drawn.**
- **Read from chart labels**, two decimals.

**Sources.**
- European Commission — <https://data.consilium.europa.eu/doc/document/ST-13443-2026-INIT/en/pdf>
- IEA — <https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf>
- Google — <https://www.gstatic.com/gumdrop/sustainability/google-2025-environmental-report.pdf>

---

## 0v. Data Center AI Workload — where the AI compute runs *(implemented)*

**Epoch AI, AI Data Centers** — an independent database of major AI data centers built from
satellite imagery, permits and public documents; CC BY 4.0; CSV at
<https://epoch.ai/data/data_centers/data_centers.csv>, refreshed continually. Copy of
2026-12-01: 99 rows; **79 with current power > 0, 16,108 MW**. Summed by `tools/epoch_ai_datacenters.mjs`:

| Region | MW | Sites; largest |
|---|---|---|
| Texas | 1807 | 9 sites; largest OpenAI Stargate Abilene, 824 MW |
| Tennessee | 1673 | 3 sites; largest Colossus 2, 1246 MW |
| Ohio | 1662 | 5 sites; largest Meta Prometheus, 676 MW |
| Indiana | 1388 | 3 sites; largest Anthropic-Amazon New Carlisle, 1037 MW |
| Malaysia | 1251 | 4 sites; largest DayOne Nusajaya, 473 MW |
| Virginia | 1044 | 7 sites; largest QTS Richmond 1, 238 MW |
| China | 875 | 5 sites; largest VNET Bayin Ulanqab, 221 MW |
| Nebraska | 695 | 4 sites; largest Google Omaha, 237 MW |
| Georgia | 681 | 3 sites; largest Microsoft Fairwater Atlanta, 636 MW |
| Mississippi | 512 | 2 sites; largest Amazon Madison Mega Site, 284 MW |
| Arizona | 449 | 3 sites; largest Microsoft Goodyear, 202 MW |
| Iowa | 427 | 2 sites; largest Google Council Bluffs (East), 237 MW |
| Wisconsin | 369 | 1 site; largest Microsoft Fairwater Wisconsin, 369 MW |
| Oklahoma | 368 | 1 site; largest Google Pryor (North), 368 MW |
| Oregon | 334 | 2 sites; largest Meta-QTS Hillsboro 2, 180 MW |
| Alabama | 299 | 2 sites; largest Meta Montgomery, 153 MW |
| New York | 268 | 2 sites; largest Anthropic Lake Mariner, 210 MW |
| United Arab Emirates | 200 | 1 site; largest OpenAI Stargate UAE, 200 MW |
| Minnesota | 178 | 1 site; largest Meta Rosemount, 178 MW |
| Nevada | 161 | 1 site; largest Google Storey County, 161 MW |
| Idaho | 152 | 1 site; largest Meta Kuna, 152 MW |
| Wyoming | 152 | 1 site; largest Meta Cheyenne, 152 MW |
| Utah | 133 | 1 site; largest Meta Eagle Mountain, 133 MW |
| South Carolina | 129 | 1 site; largest Meta Aiken, 129 MW |
| New Mexico | 118 | 1 site; largest Meta Los Lunas, 118 MW |
| Pennsylvania | 108 | 1 site; largest AWS Berwick, 108 MW |
| Missouri | 105 | 1 site; largest Google Kansas City East, 105 MW |
| United Kingdom | 88 | 1 site; largest Google Waltham Cross, 88 MW |
| Finland | 75 | 1 site; largest Nebius Mantsala, 75 MW |
| Indonesia | 72 | 1 site; largest Oracle Batam, 72 MW |
| North Dakota | 68 | 1 site; largest CoreWeave Ellendale ND, 68 MW |
| North Carolina | 65 | 1 site; largest CoreWeave Marble NC, 65 MW |
| New Jersey | 50 | 1 site; largest Microsoft-Nebius New Jersey, 50 MW |
| Norway | 42 | 1 site; largest CoreWeave Norway, 42 MW |
| Australia | 41 | 1 site; largest Southgate Melbourne, 41 MW |
| Portugal | 33 | 1 site; largest Start Campus Sines Data Campus, 33 MW |
| France | 31 | 1 site; largest Mistral Bruyères-le-Châtel, 31 MW |
| Iceland | 5 | 1 site; largest Nscale Keflavik, 5 MW |

By country: United States 13,395 MW (83.2 %), Malaysia 1,251 (7.8 %), China 875 (5.4 %), UAE 200
(1.2 %), UK 88, Finland 75, Indonesia 72, Norway 42, Australia 41, Portugal 33, France 31,
Iceland 5. Largest single site: Colossus 2, Memphis, 1,246 MW.

**IEA, Energy and AI (2025):** accelerated servers 24 % of server and **15 % of total**
data-centre electricity in 2024 — the IEA's "second-best" proxy, since operators have limited
visibility of workloads; +30 %/yr to 2030 (conventional +9 %), almost half the net increase. A
typical AI-focused data centre ≈ 100,000 households; the largest under construction 20×.
**June 2026 slides:** AI-optimised data-centre consumption ×3, 2025 → 2030.

**Simplifications, written down.**
- **Power is capacity**, Epoch's estimate, not measured consumption or workload.
- **A database, not a census**; China and much of Asia thinly covered.
- **State or country sums at the largest site**; announced sites left out.

**Sources.**
- Epoch AI — <https://epoch.ai/data/data-centers>, <https://epoch.ai/data/data-centers-documentation>
- IEA — <https://iea.blob.core.windows.net/assets/de9dea13-b07d-42c5-a398-d1b3ae17d866/EnergyandAI.pdf>, <https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf>

---

## 1. Temperature Zones — Köppen-Geiger major classes *(implemented)*

The five major Köppen-Geiger classes: **A** tropical, **B** arid, **C** temperate,
**D** continental, **E** polar. Defined on 30-year climate normals of monthly mean
temperature and precipitation, so a "year" on the timeline means *the 30-year normal
centred on that year*, not a single year's weather.

**Authoritative data.** Beck et al. (2023), *High-resolution (1 km) Köppen-Geiger maps
for 1901–2099 based on constrained CMIP6 projections*, Scientific Data 10, 724. Historical
epochs 1901–1930, 1931–1960, 1961–1990, 1991–2020 from observation-based climatologies;
future epochs 2041–2070 and 2071–2099 from 42 CMIP6 models retained out of 67 for
plausible CO2-induced warming rates, across seven SSPs.

**Headline numbers, quoted:**

| Transition | Share of global land (ex-Antarctica) changing major class |
|---|---|
| 1901–1930 -> 1991–2020 | ~ 5 % *(observed)* |
| 1991–2020 -> 2071–2099, SSP1-2.6 | ~ 5 % |
| 1991–2020 -> 2071–2099, SSP2-4.5 | ~ 8 % |
| 1991–2020 -> 2071–2099, SSP5-8.5 | ~ 13 % |

⚠ These are not additive. A grid cell may change class twice, so "5 % + 8 %" is not the
1901–1930 -> 2071–2099 figure. The app quotes each transition separately and never sums
them.

**Data:** <https://www.gloh2o.org/koppen/> · **Paper:** <https://www.nature.com/articles/s41597-023-02549-6>
· **V1 (2018):** <https://www.nature.com/articles/sdata2018214>

**Why it was the default, and is now the base layer.** It is the only candidate whose native output is already a
*map of areas* rather than a time series or a global scalar — a translucent-area
rendering is the form the data comes in, not a form imposed on it.

---

## 2. Poleward migration — what moves the boundaries

The app shifts zone boundaries poleward as a function of global warming. Two cited
constraints set the sensitivity:

- **Tropical widening.** After correcting the metrics and reanalysis artefacts that
  produced the early 0.25–3° lat/decade spread, the observed rate is **0.25–0.5° latitude
  per decade**; annual-mean Hadley-cell edge estimates run 0.1–0.5° lat/decade.
  Staten et al. (2020), *Tropical Widening: From Global Variations to Regional Impacts*,
  BAMS 101(6). <https://journals.ametsoc.org/view/journals/bams/101/6/BAMS-D-19-0047.1.xml>
  · Grise & Davis (2020), ACP 20, 5249. <https://acp.copernicus.org/articles/20/5249/2020/>
- **Recent warming rate** ~ 0.2 °C/decade.

Dividing gives **1.25–2.5 ° latitude per °C**. The store uses **2.0 °lat/°C** and declares
the range alongside it, so the assumption is visible rather than buried.

**Polar amplification.** The high-latitude boundaries move further than the tropical ones
because high latitudes warm faster (see §3 for the amplification profile and the ratio
trap). The store applies a factor of 2.0 poleward of 45°, deliberately *below* the 2.5
anomaly ratio, because a zone boundary is set by an isotherm's *position* and the local
warming *rate* only converts into a position through the meridional temperature gradient.
**Nothing in the cited literature pins this factor.** It is the weakest constant in the
zone rendering, it is flagged as such in the store, and it is the first thing to replace
when the Köppen raster goes in — at which point it disappears entirely, because the raster
carries the real boundaries.

**Global mean surface temperature anchors** (°C above 1850–1900), interpolated linearly
between:

| Year | dT | Tier | Source |
|---|---|---|---|
| 1926 | 0.15 | observed | HadCRUT5 / GISTEMP v4 / Berkeley Earth |
| 1950 | 0.20 | observed | " |
| 1975 | 0.28 | observed | " |
| 2000 | 0.65 | observed | " |
| 2015 | 1.00 | observed | " |
| 2024 | 1.48 | observed | WMO 2023–2025 consolidated 3-yr mean, ± 0.13 |

That half is one series: **the past does not branch**. The future half does, and the
selector picks the branch. All five are the illustrative SSPs of AR6 WGI Table SPM.1,
quoted as best estimates for the 20-year period each anchor centres, with that table's
*very likely* range in brackets:

| Scenario | 2050 (2041–2060) | 2090 (2081–2100) | 2126 **extended** |
|---|---|---|---|
| SSP1-1.9 very low | 1.6 (1.2–2.0) | 1.4 (1.0–1.8) | 1.2 |
| SSP1-2.6 low | 1.7 (1.3–2.2) | 1.8 (1.3–2.4) | 1.9 |
| SSP2-4.5 intermediate *(default)* | 2.0 (1.6–2.5) | 2.7 (2.1–3.5) | 3.3 |
| SSP3-7.0 high | 2.1 (1.7–2.6) | 3.6 (2.8–4.6) | 5.0 |
| SSP5-8.5 very high | 2.4 (1.9–3.0) | 4.4 (3.3–5.7) | 6.2 |

°C above 1850–1900. Every 2126 value is that branch's own 2050->2090 rate continued and
rounded to 0.1 °C, and **none of them is assessed**. **SSP1-1.9 falls after mid-century** —
1.6 at 2050 against 1.4 at 2090 — which is the table and not a slip; it is the only branch
that peaks inside the slider.

Single years for context: **2024 ~ 1.55 °C**, the first calendar year above 1.5 °C;
**2025 ~ 1.42 ± 0.12 °C** (Jan–Aug); 2015–2025 were the eleven warmest on record.
WMO *State of the Global Climate 2025*: <https://wmo.int/news/media-centre/wmo-confirms-2025-was-one-of-warmest-years-record>
· AR6 SPM: <https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/>

**What follows the selector.** Every layer that reads this series follows the choice: the
zone boundaries of §1 migrate less under SSP1-2.6, the permafrost boundary of §10 retreats
further under SSP5-8.5. **AMOC does not follow it, deliberately.** AR6 assesses that decline
as *very likely under all SSP scenarios*, so a curve that moved with the selector would
assert a scenario-dependence the assessment does not carry.

---

## 3. Surface Temperature Anomaly *(implemented)*

Zonal-mean warming relative to 1850–1900. Well constrained, three independent
observational products agree, and the *pattern* — Arctic maximum, Southern Ocean minimum —
is a robust model and observation result rather than a fitted curve.

Zonal amplification factors used — the ratio of the zonal-mean anomaly to the global-mean
anomaly, **both measured from 1850–1900**:

| Latitude | −90 | −60 | −30 | 0 | 30 | 60 | 70 | 90 |
|---|---|---|---|---|---|---|---|---|
| x global | 0.8 | 0.6 | 0.8 | 0.9 | 1.0 | 1.5 | 2.0 | 2.5 |

### Why the Arctic factor is 2.5 and not the 3.9 everyone quotes

These are two different quantities and conflating them was the one substantive error caught
while building this seed.

- **3.9 is a ratio of linear trends over 1979–2021** (Rantanen et al. 2022) — a single
  43-year window during which Arctic warming was unusually fast. Some analyses of recent
  decades reach ~5.
- **What this rendering multiplies is a cumulative anomaly since 1850–1900**, which needs a
  ratio of anomalies over that whole period. That is a smaller number.
- **CMIP6 puts the amplification index at 1.8–2.4 for future periods** and 2–3 for present
  conditions (Chylek et al. 2022), and NOAA's Arctic Report Card 2025 states Arctic
  temperature has risen **more than double the global rate since 2006**.

So the profile uses **2.5**, above the projected range and below the observed trend ratio.
The arithmetic that exposed the mistake: 3.9 × the 2126 global anomaly of 3.3 °C would have
drawn the Arctic at **+12.9 °C**, which no assessment supports, and it pinned the colour
ramp from about 2040 onward so the layer stopped changing. A rendering that saturates is a
useful alarm — it means a constant is being asked to do work it was not measured for.

**Sources:** HadCRUT5 <https://www.metoffice.gov.uk/hadobs/hadcrut5/> · NASA GISTEMP v4
<https://data.giss.nasa.gov/gistemp/> · Berkeley Earth <https://berkeleyearth.org/data/>
· NOAA NCEI <https://www.ncei.noaa.gov/access/monitoring/global-temperature-anomalies/>
· Rantanen et al. 2022 <https://www.nature.com/articles/s43247-022-00498-3>
· Chylek et al. 2022 <https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2022GL099371>
· NOAA Arctic Report Card 2025 <https://arctic.noaa.gov/report-card/report-card-2025/>

---

## 4. Atmospheric CO2 *(implemented - the seasonal breathing, computed)*

The best-measured quantity in the whole set, and the only one with a continuous
instrumental record kept by one method at one site since 1958.

- **2025 annual mean: 427.09 ppm.** <https://www.co2.earth/annual-co2>
- **May 2025 seasonal peak exceeded 430 ppm for the first time** — Scripps 430.2 ppm,
  NOAA GML 430.5 ppm, up 3.5 / 3.6 ppm on May 2024.
  <https://scripps.ucsd.edu/news/annual-carbon-dioxide-peak-passes-another-milestone>
- Record begins March 1958 (C. D. Keeling). NOAA GML trends:
  <https://gml.noaa.gov/ccgg/trends/> · Keeling Curve: <https://keelingcurve.ucsd.edu/>
- Pre-instrumental context from ice cores to 800 kyr: EPICA Dome C, Law Dome.
  <https://www.ncei.noaa.gov/products/paleoclimatology/ice-core>

**Rendering problem, and what was done about it:** CO2 is nearly uniform — the pole-to-pole
gradient is a few ppm against a 427 ppm background. Drawn as a translucent area it is a flat
shell and says nothing, and that stays true. What is drawn instead is the **seasonal
breathing**, the Northern Hemisphere biosphere inhaling each summer. The **flux map** —
sources and sinks — is a different dataset (Global Carbon Budget,
<https://globalcarbonbudget.org/>) and is still not drawn.

**The seasonal amplitude ladder — this store's first computed number.** Every other value
here is transcribed from an assessment. The per-station amplitudes are published only as
monthly series, so this ladder is computed by the store's own arithmetic, under a rule
adopted deliberately and written into `umwelt.constraints`.

- **Method:** NOAA GML CCGG surface flask monthly means — one programme for every site, so
  the ladder is on one basis — over **2013–2024**. Per site: detrend with a **centred
  13-term moving average**, average the residual by calendar month, take **max − min**.
  Six complete years per calendar month required, or the site is dropped.
  Re-run: `node tools/co2_amplitude.mjs`.
- **Result (ppm peak-to-trough):** ALT 82.5 °N **16.8** · BRW 71.3 °N **18.4** ·
  MHD 53.3 °N **15.3** · AZR 38.8 °N **11.5** · MLO 19.5 °N **7.0** · SMO 14.2 °S **1.4** ·
  CGO 40.7 °S **1.1** · PSA 64.8 °S **1.8** · SPO 90 °S **1.3**. Christmas Island was
  dropped (one qualifying year), leaving nothing between 19.5 °N and 14.2 °S.
- **Cross-check:** MLO ≈ 7 ppm against the ~6 ppm usually quoted, Barrow 18.4 inside the
  15–20 ppm usually quoted, South Pole ~1 ppm. The amplitude peaks over the **boreal belt**,
  not at the pole — BRW exceeds ALT — which is where the vegetation is.
- ⚠ **The first method was wrong.** Detrending by each year's mean leaves the ~2.5 ppm/yr
  secular rise inside the year as a sawtooth. Against Barrow's 18 ppm cycle it barely shows;
  against the South Pole's 1 ppm cycle it *was* the answer — 2.7 ppm peaking in December,
  the trend wearing a seasonal cycle. The moving average fixed it. Nothing in this
  repository would have caught it, which is the standing cost of admitting computed values.
- ⚠ `conf` fell **250 → 205** and EPS rose **4 → 39**: 250 described the measurement, and
  what is drawn is arithmetic on the measurement.

---

## 5. Sea Level Rise *(implemented - as a composition of its parts, not as a map)*

- 1993 rate ~ **2.1 mm/yr**; 2023 rate ~ **4.5 mm/yr** — the rate has roughly doubled in
  three decades. Total **+111 mm** over 1993–2023 satellite altimetry.
  <https://sealevel.nasa.gov/news/280/rate-of-sea-level-rise-doubled-over-30-years-new-study-shows/>
  · Hamlington et al. (2024), Comms. Earth & Environment
  <https://www.nature.com/articles/s43247-024-01761-5>
- Roughly two-thirds of recent rise is added water from melting ice; the rest is thermal
  expansion.
- **AR6 projection to 2100:** 0.28–0.55 m (SSP1-1.9) to 0.63–1.01 m (SSP5-8.5) relative to
  1995–2014. Interactive tool: <https://sealevel.nasa.gov/ipcc-ar6-sea-level-projection-tool>
  · AR6 WGI Ch. 9: <https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/>
- NOAA overview: <https://www.climate.gov/news-features/understanding-climate/climate-change-global-sea-level>

**Rendering note.** Sea level is *not* uniform — regional rates differ by a factor of
several. A globe rendering must show the altimetry field, not a single number; a
coastal-inundation rendering additionally needs elevation data (e.g. CoastalDEM,
Copernicus DEM) that the schematic outlines in this app cannot support.

---

## 6. Arctic Sea Ice *(implemented — on area, with a computed sensitivity)*

- September minimum trend **1979–2025: −12.1 % per decade** relative to the 1981–2010
  average (NSIDC, on *extent*).
- **September 2025: area 3.08, extent 4.75 million km²** (NSIDC Sea Ice Index monthly),
  and a **daily minimum extent of 4.60** on 10 September. Three different quantities.
- NSIDC notes **no significant trend in the September minimum over 2007–2025**, while every
  year after 2006 sits below every year before it — a step, then a plateau. Not drawn: one
  linear rate cannot show that shape.
- ⚠ **The published per-°C figure does not say which quantity it means.** Verbatim, via
  Stroeve & Notz (2018): *"3.3–4 million km2 of September Arctic sea ice are lost per °C of
  annual mean global warming"* (Niederdrenk & Notz 2018). **"Sea ice"** — not area, not
  extent. An earlier version of the store's record asserted it was area. It is not stated.
- **Regressed against this store's own gmst anchors, 1979–2025:** September **area** falls
  **1.96 ± 0.44** million km² per °C; September **extent** falls **3.03 ± 0.54**. The
  published 3.3–4.0 overlaps the *extent* range and misses *area* entirely.
- **So the sensitivity is computed**, on the quantity the layer draws: **1.5–2.4 million km²
  per °C** (95 % interval), with the anchor being the regression's **fitted** 2025 area
  **2.66** rather than the observed 3.08. Re-run: `node tools/sea_ice_sensitivity.mjs`.
- ⚠ **The check that mattered.** Built on the published figure and an area anchor, the layer
  back-projected 1979 at **6.9–7.7** million km² against a measured **4.58**. Rebuilt on the
  computed area rate it gives **4.4–5.4**, which contains it. A layer that cannot reproduce
  the observation it is fitted to is wrong, whatever its source says.
- AR6 defines *practically ice-free* as area **below 1 million km²** — *likely* at least once
  before 2050 under all five illustrative scenarios. Below that the layer prints the store's
  words instead of a number.

NSIDC 2025 analysis: <https://nsidc.org/sea-ice-today/analyses/2025-arctic-sea-ice-minimum-squeezes-ten-lowest-minimums>
· Sea Ice Index: <https://nsidc.org/data/g02135> · September monthly data:
<https://noaadata.apps.nsidc.org/NOAA/G02135/north/monthly/data/N_09_extent_v4.0.csv>
· Stroeve & Notz 2018, ERL 13 103001: <https://iopscience.iop.org/article/10.1088/1748-9326/aade56>
· Area vs extent, NSIDC: <https://nsidc.org/learn/ask-scientist/what-difference-between-sea-ice-area-and-extent>
· IPCC AR6 WGI Ch. 9: <https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/>

---

## 7. Ocean Heat and Earth Energy Imbalance *(implemented — as the partition, not as a field)*

- **The global energy inventory, AR6 WGI Ch. 7, 1971–2018:** **ocean 91 %**, **land 5 %**,
  **ice sheets and glaciers 3 %**, **atmosphere 1 %**. The inventory grew by
  **435 [325 to 545] ZJ**, a heating rate of **0.57 [0.43 to 0.72] W m⁻²**. This is the set
  the layer draws — four shares of one whole, on one basis, summing to all of it.
- **A second partition, deliberately not blended in:** von Schuckmann et al. (2023) give
  **ocean ~89 %, land ~6 %, cryosphere ~4 %, atmosphere ~1 %** over **2006–2020**, with the
  imbalance **0.76 ± 0.2 W m⁻²** (2006–2020) against **0.48 ± 0.1 W m⁻²** (1971–2020).
  Different period and different assessment; averaging them would give a partition belonging
  to neither.
- The WMO *State of the Global Climate 2025* names **Earth energy imbalance** as a key
  indicator for the first time and reports it at a **record high in 2025**.
- ⚠ **The field is still not drawn.** A 0–2000 m ocean heat grid is a map, and the
  top-of-atmosphere imbalance is not a surface field at all. What is drawn is *where the
  energy went*, which needs no grid because it is not a place.
- Ocean heat content 0–2000 m: NOAA NCEI <https://www.ncei.noaa.gov/access/global-ocean-heat-content/>
  · Cheng et al. annual updates <https://link.springer.com/article/10.1007/s00376-025-4541-3>
- WMO: <https://wmo.int/news/media-centre/wmo-confirms-2025-was-one-of-warmest-years-record>
- IPCC AR6 WGI Ch. 7: <https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/>
  · von Schuckmann et al. 2023, ESSD: <https://essd.copernicus.org/articles/15/1675/2023/>

**Why it belongs in the set:** it is the closest thing to the *cause* term. Surface
temperature is what the imbalance has done so far; the imbalance is what is still owed.

---

## 8. Ocean Acidification *(planned)*

- Mean surface ocean pH has fallen **~ 0.10–0.11 units** since pre-industrial, roughly
  8.2 -> 8.1 on the total scale — a **~ 30 % increase in hydrogen-ion concentration**,
  because pH is logarithmic.
- Driven by the same CO2 as §4, through carbonate chemistry, which is why it is nearly as
  well understood: it is a laboratory-verifiable reaction, not an emergent model result.
- Time series: HOT/Station ALOHA (22.75 °N, 158 °W) <https://hahana.soest.hawaii.edu/hot/>
  · BATS (31.7 °N, 64.2 °W) <https://bats.bios.asu.edu/>
- NOAA: <https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification>
  · Observational synthesis: <https://tos.org/oceanography/article/acidification-of-the-global-surface-ocean-what-we-have-learned-from-observations>
- **The zonal quantity is aragonite saturation, not pH.** pH is close to uniform with
  latitude; **Ω_arag** is not. Jiang et al. (2015): surface Ω_arag in the open ocean is
  **always supersaturated, 1.1–4.2**, **above 2.0 between 40 °N and 40 °S** (2.0–4.2),
  falling **below 1.5 in polar areas**. The threshold **Ω = 1** is a real edge that pH does
  not have — and it is the rendering this record wants.
- Decline: **−0.40 ± 0.37 % yr⁻¹** (0.10 ± 0.09 in Ω) from the 1989–1998 decade to the
  1998–2010 decade, for waters shallower than 100 m.
- ⚠ **Not on a drawable basis.** The gradient is published as *band ranges*, not values at
  latitudes, and a `zonal-field` needs the latter — inventing the intermediate anchors is the
  one thing this store does not do. The decline is *per year*, on a slightly different depth
  range, and Ω tracks dissolved CO2 rather than temperature, so it cannot ride the slider.
  Unblocking needs a zonal ladder on one climatology plus a sensitivity indexed to CO2 or to
  the scenario — not a grid. See `@LAT22.75LON-158`.
- Jiang et al. 2015, Global Biogeochem. Cycles:
  <https://agupubs.onlinelibrary.wiley.com/doi/10.1002/2015gb005198>

---

## 9. Land Ice *(three records — two drawn, one blocked)*

Until 2026-09-09 this was one section and one store record, *Ice Sheets and Glaciers*. It is
now three. The two ice sheets are different physics measured to different confidence and one
`conf` could not carry both; the glaciers were a word in that title with no number under it,
and they turn out to be the largest of the three. Splitting the ice sheets is what made the
third gap visible, and §9.3 is what closed it.

### 9.1 Greenland Ice Sheet *(planned — the one blocker here that survived testing)*

⚠ **Tested by attempting the drawing, and it held — for a sharper reason than it gave.**
The blocker said *needs per-basin mass-balance geometry*. The conclusion is right, but the
binding constraint is not geometry: **IMBIE resolves Greenland as one ice sheet.** IMBIE-3
(Otosaka et al. 2023) reports **169 ± 9 Gt/yr over 1992–2020** for the whole of it, publishes
no drainage-basin table, and does not quantify the surface-melt / discharge split either —
only three input–output datasets overlap, and they differ by a median of **28.5 Gt/yr**.
So the basins could be drawn tomorrow and there would be nothing to colour them with.

That closes both routes the neighbours took: §9.2 is drawn in sectors because IMBIE
*publishes* three of them, and §9.3 as 19 regions because GlaMBIE publishes 19.
**Greenland has no published region set, and a rendering cannot invent one.**

⚠ **What is published instead is variability.** Inside that 169 ± 9 Gt/yr mean, IMBIE-3
records annual loss from **86 Gt/yr in 2017 to 444 Gt/yr in 2019** — a factor of five, two
years apart. Recorded, not drawn: this timeline steps in 30-year normals and cannot show a
two-year swing without claiming a resolution it does not have.

- IMBIE-3, Otosaka et al. 2023, ESSD: <https://essd.copernicus.org/articles/15/1597/2023/>
  · IMBIE drainage basins: <https://imbie.org/imbie-3/drainage-basins/>

| Period | Mean mass balance | Contribution to sea level |
|---|---|---|
| 1972–2025 | −107 Gt/yr | +16.0 mm |
| 2002–2025 (GRACE/GRACE-FO) | ~ −264 Gt/yr | — |
| Sep 2024 – Aug 2025 | −129 ± 50 Gt | — |

The first two rows differ because the periods differ, not because the sources disagree —
the loss is concentrated in the satellite era. The 2025 balance was ~9 % below the recent
~152 Gt/yr average, buffered by high spring and summer precipitation despite record spring
and summer temperatures: a good illustration of why one year is not a trend.

Store `conf:240`, `sal:170`, EPS 10. Mass loss is *virtually certain*; altimetry,
gravimetry and the input–output method reconcile within their stated errors; and the
balance is dominated by surface melt, which is measured where it happens.

### 9.2 Antarctic Ice Sheet

| Sector | Period | Mean mass balance |
|---|---|---|
| Antarctica, all | 1979–2024 | −105 Gt/yr, +13.5 mm sea level |
| Antarctica, all | 2002–2025 (GRACE/GRACE-FO) | ~ −135 Gt/yr |
| West Antarctica | 1992–1997 → 2012–2017 | −53 ± 29 → −159 ± 26 Gt/yr |
| Antarctic Peninsula | 1992–2017 | ~ −20 Gt/yr |
| East Antarctica | 1992–2017 | **+5 ± 46 Gt/yr** |

IMBIE (Shepherd et al. 2018) could not resolve the **sign** of the East Antarctic balance:
the spread among surface-mass-balance and glacial-isostatic-adjustment models exceeds the
signal there, and East Antarctica holds most of the ice. The loss that *is* measured is
almost entirely West Antarctica and the Peninsula — tripling across twenty-five years, and
driven by grounding-line retreat and lost ice-shelf buttressing rather than by surface melt.

AR6 carries the Antarctic contribution as **deep uncertainty**. Marine ice sheet
instability, and marine ice cliff instability on *limited evidence and low agreement*, are
assessed in a separate low-confidence projection rather than folded into the likely range;
on their account a rise approaching 2 m by 2100 and 5 m by 2150 under SSP5-8.5 "cannot be
ruled out".

Store `conf:150`, `sal:190`, **EPS 78** — third in the store, behind AMOC and permafrost,
ahead of every other layer now drawn. Merged with Greenland the pair read `conf:225`, EPS 20.
Nothing about the ice changed when they were separated.

Copernicus ice-sheet indicators: <https://climate.copernicus.eu/climate-indicators/ice-sheets>
· NOAA Arctic Report Card 2025: <https://arctic.noaa.gov/report-card/report-card-2025/greenland-ice-sheet-2025/>
· IMBIE: <https://imbie.org/> · Shepherd et al. 2018, Nature: <https://www.nature.com/articles/s41586-018-0179-y>
· IMBIE-3, Otosaka et al. 2023 (1992–2020): <https://essd.copernicus.org/articles/15/1597/2023/>
· GRACE-FO: <https://grace.jpl.nasa.gov/> · Glacier mass balance, WGMS: <https://wgms.ch/>

### 9.3 Mountain Glaciers *(implemented — the 19 published regions, not a map)*

**Drawn as a composition of GlaMBIE's 19 RGI regions, 2000–2023.** The bars are the
mass-change rate; the figure beside each is the share of that region's year-2000 ice now
gone — a different quantity about the same region, never summed into the bar. The regions
are the unit the science is published in, so no outlines and no topography are needed.
A map of glaciers still is not drawn, and the RGI outlines are still not loaded.

| Region | Gt/yr | % of its ice gone | | Region | Gt/yr | % |
|---|---|---|---|---|---|---|
| Alaska | 60.8 | 22 | | Iceland | 8.3 | 20 |
| Greenland periphery | 35.1 | 11 | | South Asia east | 7.3 | 16 |
| Arctic Canada north | 30.5 | 8 | | South Asia west | 5.4 | 9 |
| Southern Andes | 26.5 | 10 | | Central Europe | 2.0 | **39** |
| Arctic Canada south | 23.1 | 12 | | Scandinavia | 1.7 | 11 |
| Antarctic & subantarctic | 16.9 | **3** | | North Asia | 1.3 | 23 |
| Russian Arctic | 16.1 | 7 | | Low latitudes | 0.8 | 20 |
| Svalbard & Jan Mayen | 13.7 | 8 | | New Zealand | 0.8 | 29 |
| Central Asia | 10.4 | 8 | | Caucasus & Middle East | 0.7 | 35 |
| Western Canada & USA | 9.0 | 23 | | | | |

- **The two columns disagree, and that is the rendering.** Alaska loses the most ice
  anywhere — 30× Central Europe's rate — and has lost 22 % of its volume. Central Europe has
  lost **39 %**, more than any region on Earth. *The places losing the most ice are not the
  places losing their ice.*
- **The parts check against the whole.** The 19 rates sum to **≈ 270 Gt/yr** against the
  paper's global **273 ± 16 Gt/yr**; the app prints that sum beside the declared whole rather
  than asserting it, so a mistranscribed region shows up as a total that stops matching.
- ⚠ **Two published numbers for the smallest region.** The abstract gives the range as
  **2 %–39 %**; Table 1 gives the Antarctic and subantarctic islands as **3 %**. Table 1 is
  what is drawn, because Table 1 is what is being drawn.
- Global totals: **−6 542 ± 387 Gt**, **18 ± 1 mm** of sea level, **−273 ± 16 Gt/yr**, about
  **5 %** of global glacier volume.
- GlaMBIE, Nature 2025 (Table 1): <https://www.nature.com/articles/s41586-024-08545-z>
  · GlaMBIE data, WGMS: <https://wgms.ch/data_glambie/>

Everything land-ice that is not the two ice sheets: about 200,000 bodies, and between them
the largest of the three terms.

| Quantity | Period | Value |
|---|---|---|
| Mass lost | 2000–2023 | 6 542 Gt |
| Sea-level contribution | 2000–2023 | 18 mm, at 0.75 mm/yr |
| Mean rate | 2000–2023 | 273 Gt/yr, **+36 %** from 2000–2011 to 2012–2023 |
| Mean rate, independent | 2000–2019 | 267 ± 16 Gt/yr — 21 ± 3 % of observed sea-level rise |
| Ice gone since 2000 | 2000–2023 | ~5 % globally; 2 % (Antarctic and Subantarctic islands) to 39 % (Central Europe) |

GlaMBIE puts glacier loss about **18 % above Greenland's and more than twice Antarctica's**,
which makes glaciers the largest cryosphere contribution to sea level and the second largest
contribution of any kind, after the thermal expansion of the ocean. Store `conf:235`,
`sal:180`, EPS 14 — the estimate is a community reconciliation of 233 regional estimates
from ~450 contributors across 35 teams, spanning glaciological measurement, DEM
differencing, altimetry and gravimetry. What it does not even out is region: some are
sampled far better than others.

**Projections are indexed to temperature, not to a scenario.** Rounce et al. (2023): 26 ± 6 %
of 2015 mass lost at +1.5 °C, 41 ± 11 % at +4 °C, and 49 ± 9 % to 83 ± 7 % of glaciers gone
*by number* — the count falls much faster than the mass, because the small ones go first. At
the +2.7 °C of the COP26 pledges, 115 ± 40 mm of sea level. Since those are functions of
global mean temperature, this layer could follow the scenario selector exactly as the zone
bands do; time is not what blocks it. **Topography is.** A glacier is a shape on a mountain,
and this app's world is a coastline and a latitude — drawing it needs the Randolph Glacier
Inventory, which is a dataset the store cannot hold.

The locus is Storglaciären in Tarfala, northern Sweden, which holds nothing like the most
ice: it holds the longest unbroken mass-balance series on Earth, measured every year since
1946, and it is where the method was invented.

GlaMBIE, Nature 2025: <https://www.nature.com/articles/s41586-024-08545-z>
· Hugonnet et al. 2021, Nature: <https://www.nature.com/articles/s41586-021-03436-z>
· Rounce et al. 2023, Science: <https://www.science.org/doi/10.1126/science.abo1324>
· WGMS: <https://wgms.ch/> · Randolph Glacier Inventory: <https://www.glims.org/RGI/>
· Tarfala Research Station: <https://www.su.se/english/divisions/tarfala-research-station/research/our-research-at-tarfala>
---

## 10. Permafrost *(implemented — extent only)*

- Underlies up to **21 million km²** of Northern Hemisphere land.
- Northern permafrost soils hold roughly **twice the carbon of the atmosphere** and three
  times that of land plants.
- AR6: near-surface (top 3 m) permafrost volume falls by **~ 25 % per 1 °C** of global
  warming; **high confidence** that warming releases permafrost carbon, **low confidence in
  the timing and size** of that release.

**What the layer draws.** The 25 % per °C is a *volume* loss, and the rendering spends it as
*area*: permafrost occupies the spherical cap poleward of 66.5 °N, and the boundary moves
north until the remaining cap is the remaining fraction — 66.5 ° at the 2005 reference
epoch, ~69 ° at 2026, ~76 ° at 2126 under SSP2-4.5. Real permafrost is patchy (continuous,
discontinuous, sporadic, isolated), reaches far south of 66.5 ° in central Siberia and
nowhere near it in Scandinavia, and volume is not area; the 4 ° fade at the boundary is
about the honest width of the line. The rate is assessed near present-day warming, so the
app clamps the remaining fraction at zero rather than claiming linearity past it — which
the top branch reaches inside the slider. **The carbon feedback is not drawn at all.**

<https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/> · Schuur et al.,
Annu. Rev. Environ. Resour. <https://www.annualreviews.org/doi/10.1146/annurev-environ-012220-011847>
· NSIDC frozen ground <https://nsidc.org/learn/parts-cryosphere/frozen-ground-permafrost>
· NOAA Arctic Report Card 2025 <https://arctic.noaa.gov/report-card/report-card-2025/>

---

## 11. AMOC — the highest-EPS record *(implemented, with an undated collapse)*

The Atlantic Meridional Overturning Circulation. IPCC AR6 WGI Chapter 9:

- The AMOC is **very likely to decline over the 21st century under all SSP scenarios** —
  high confidence in the qualitative direction, from process understanding.
- **Low confidence in the magnitude** of the decline.
- **Only medium confidence** that the decline will *not* involve an abrupt collapse before
  2100. A collapse is unlikely but cannot be ruled out with high confidence.
- Confidence in 20th-century reconstructed and modelled AMOC change is **low**, which is
  what propagates into the low confidence in projections.

<https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/> · RAPID array at 26.5 °N:
<https://rapid.ac.uk/> · Model-fidelity critique: Kilbourne et al. (2022), Phil. Trans. R. Soc. A
<https://royalsocietypublishing.org/rsta/article/381/2262/20220193/41326/Can-we-trust-projections-of-AMOC-weakening-based>

**If none of that is familiar, start here instead:** *Atlantic meridional overturning
circulation*, Wikipedia — <https://en.wikipedia.org/wiki/Atlantic_meridional_overturning_circulation>.
It is the one tertiary link in this brief, it is here as an orientation for a general reader,
and **no number in this section or in the store comes from it**.

**This is why the store carries epistemic weights.** AMOC is the most consequential item
in the set and the least settled: `sal` 200, `conf` 90, so
`EPS = 200 x (255 − 90) / 255 ~ 129` — about triple the next record. A store that ranked
renderings by how good they look would put this last. Ranked by EPS it comes first, which
is the whole argument of TTDB-RFC-0005 in one example.

**What the layer draws.** A distribution, not a state: three numbers per anchor — low, mean
and high, as fractions of present transport — coloured by the mean while the record keeps
the spread that *low confidence in the magnitude* refers to. It does not branch with the
emissions scenario, because the assessment does not.

### The collapse, drawn without a date

Interpolating between anchors is a claim that the quantity moves smoothly from one to the
next, which is precisely the assumption an abrupt collapse breaks. So the collapse is not a
sixth anchor. The block declares **one state with no year on it** (`branch_values`), and the
app draws it as such: switched on, the stipple at 26.5 °N is the same at every position of
the slider, so it cannot be read as the value for the year on screen. A slider moving under
a stationary stipple is the shape of the assessment — *it cannot be ruled out; nothing says
when*.

**And no estimate on it either.** A `traj` line is three columns with a mean in the middle;
`branch_values` is two, because AR6 assesses no collapsed value and a mean here would be
invented. The band is drawn as a slow sweep between the two ends of the range and never
rests on a number; the period of the sweep is arbitrary and means nothing, and under
`prefers-reduced-motion` the lattice carries both ends at once with no motion at all.

**The two ends: 0.00 and 0.30 of present transport.** This is the span of the collapse
experiments and **not an assessed range** — AR6 assesses no collapsed value, because it does
not assess this collapse as more than an outcome it cannot rule out. The ends are a total
shutdown, and the residual ~5 Sv that eddies sustain in a strongly-eddying ocean-only model
against a present ~17 Sv. For contrast, the *low* bound of the smooth decline is 0.48 at
2126: a fast decline, and not this.

van Westen, Kliphuis & Dijkstra (2024), the first tipping event in CESM, Science Advances:
<https://www.science.org/doi/10.1126/sciadv.adk1189> · van Westen & Dijkstra (2025), the
collapsed state in a strongly-eddying ocean-only model, Geophys. Res. Lett.:
<https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2024GL114532>

**What is still not drawn is the consequence** — see [§12.6](#12-known-simplifications).

---

## 12. Known simplifications

Written down because an unstated simplification is a false claim.

1. **Continent outlines are schematic**, hand-authored at roughly 5° fidelity — tens to a
   few hundred km of error, adequate for orientation and for nothing else. Hudson Bay,
   the Baltic, the Black and Caspian Seas and most inland water are drawn as land. Omitted:
   most of the Caribbean, the Philippines, Sri Lanka, Tasmania, most Arctic archipelagos.
   For anything requiring real coastlines, load Natural Earth
   (<https://www.naturalearthdata.com/>) and delete the hand-authored set.
2. **The temperature-zone layer is a zonal schematic, not the Köppen raster.** Real Köppen
   classes are not latitude bands — the Sahara and the Congo basin sit at similar latitudes
   in different classes, and the arid B class is a set of regions, not a ring. The app draws
   bands; Beck et al. draw the truth. **This is kept, not deferred.** The raster is six
   discrete epochs and cannot cover a slider that runs continuously to 2126, and its 125 MB
   archive would move the model out of the store; the app links it under the legend instead
   of loading it. See README, *Closed, not deferred*.
3. **The Southern Hemisphere has no D (continental) class in the model**, which is correct
   and not a bug: there is almost no land at the latitudes where D forms.
4. **Years after 2100 are outside the AR6 assessment** and are a straight-line continuation
   of each branch's own 2050->2090 rate. Straight-line extension is a *shape* assumption and
   a poor one on the low branches, where the physics is a plateau rather than a slope. The
   app labels the whole range `extended` and lowers the displayed confidence.
5. **Five scenarios, and only the middle of each.** The selector carries the AR6 best
   estimate per SSP; the assessed *very likely* range is recorded and printed beside the
   selector, but nothing draws it. The globe shows one line out of a distribution in every
   layer except AMOC, which is the one layer built to show the distribution instead.
6. **An AMOC collapse is drawn as a transport and not as a consequence.** What makes a
   collapse matter is that it cools north-west Europe while the globe warms — the
   `contradicts` edge between the AMOC record and the zone layer, in physical form. Drawing
   that needs a regional temperature field, and the hosed-model estimates of it vary by
   model and by how hard the model is pushed. The layer draws the overturning; the record
   carries the consequence in words.
7. **Interpolation between anchors is linear** in every series here — and where it would be
   flatly wrong, it is refused rather than smoothed: the AMOC collapse is declared as a
   state with no year (§11) instead of as another anchor. Elsewhere real trajectories are
   not linear; over the anchor spacing used the error is small compared to the spread
   between scenarios, but it is an error.
8. **A coarse grid would fix items 1 and 2, and was declined** — `@LAT51.78LON0.3`. Not on
   size: 2 592 cells at 5° pack into 3 bits each, 972 B or 1 296 B base64, incompressible
   and independent of content, and `node tools/grid_payload.mjs` measures the two grids this
   repository already holds at 476 B each. Nor on the cost the roadmap named, which was
   already paid twice in the runtime — item 1 *is* a hand-authored ~5° payload, and the app
   rebuilds a 1° land mask of 65 160 cells at every load, 25× the 2 592 proposed. It was
   declined because the check that keeps *the file IS the model* falsifiable polices **keys**,
   and a payload is one key: a 1 296-character `cells_5deg:` read by nothing is waved through
   by that rule, while one inert number beside it fails and is named. A companion rule in the
   suite now catches the payload; the older rule still cannot see it. A grid **derived at load from a
   generator small enough to read** — which is what item 1 already is — stays admissible.
   What closes is shipped opaque cells, not gridded rendering.

---

## 13. Answering Where You Are *(implemented — the questions a reader brings)*

Every other section here expands a claim about the Earth. This one expands a claim about
the file, which is why its record is `lane:meta` and why it is left out of its own count.

**The problem.** Someone anywhere on Earth hands this file to an agent and asks about the
climate *where they are*. What comes back divides by one thing only — **what the store needs
from them before it can answer** — and that division is a partition of the drawn layers, so
it can be counted and drawn.

| The question a reader asks | What the store needs | Layers | Of those, take a year |
|---|---|---|---|
| *What does my latitude get, and when?* | a latitude | 6 | 5 |
| *Which region am I in, and how does it compare?* | a named place | 24 | 1 |
| *What is happening to the planet?* | nothing | 2 | 0 |

**A latitude** is what every `zonal-*` layer needs, and everyone has one: §0 siting bands,
§1 zone bands, §3 the anomaly, §4 the CO₂ swing, §6 the sea-ice cap, §10 the permafrost cap.
Five of the six also take a year; §4 is a climatology and reads the same in every year.

**A named place** is stricter, because the answer exists only where the science publishes a
region: §9.3's 19 GlaMBIE basins, §9.2's three Antarctic longitude sectors, §11's mooring
line at 26.5 °N, §0b's 35 national grids, §0c's 34 national water ratios, §0d's 581 cells of mapped data centers, §0e's eight capacity markets, §0f's three national energy shares, §0g's 36 water sites, §0h's ten national heat-reuse factors, §0i's four construction markets, §0j's three countries' power contracts, §0k's ten counties' generator health costs, §0l's 400 cells of outlined land, §0m's four places' noise limits, §0n's 24 national e-waste rates, §0o's three companies' capital goods, §0p's 25 countries' sites by basin water stress, §0q's nine grid regions' queues, §0r's seven regions' projected demand, §0s's eight PJM jurisdictions' price changes, §0t's 20 sites' emissions, §0u's 14 countries' renewable factors, §0v's 38 regions' AI data-center power. Innsbruck resolves to Central Europe — 2.0 Gt/yr, and **39 % of its
year-2000 ice gone, the largest relative loss of any region on Earth**. A town on the plain
a hundred km away resolves to nothing, and *the store has nothing for that place* is a
different statement from *nothing is happening there*.

**Nothing at all** is what §5 and §7 need. A sum is the same seen from anywhere.

### The fourth question, and why it is not a term

*Is this number what I think it is?* — asked by a reader who has met **3.9×** for the
Arctic, or *ice-free by 2050*, or a Gulf Stream headline. It is asked more often than any
of the three above and it is deliberately **not** a fourth bar.

The reason is structural. The three questions above *select a layer*; this one *reads a
layer already selected*, and all thirty-two answer it — from `conf:`, from `src:`, from the
`source:` links, and from the five records on the belief lane. A fourth term would turn a
partition of thirty-two into a set of sixty-four and break the arithmetic check the composition
legend exists to perform, which is the check that catches a mistranscribed term.

So it is answered elsewhere, and the answers are already written: **3.9 is a ratio of
linear trends over 1979–2021 and the layer needs a ratio of cumulative anomalies, which is
2.5** ([§3](#3-surface-temperature-anomaly-implemented)); **"ice-free" is AR6's defined
threshold of below 1 million km², not a description**, and the published per-degree rate
turned out to match *extent* where the layer draws *area*
([§6](#6-arctic-sea-ice-implemented--on-area-with-a-computed-sensitivity)); **the collapse
carries no date because nothing assessed supports a distribution over when**
([§11](#11-amoc--the-highest-eps-record-implemented-with-an-undated-collapse)).

### The one layer filed against its kind

The classification is mechanical — it reads the `kind:` key and nothing else. `zonal-*` is
a latitude; `sector-field` and `distribution-transport` are a place; a `composition` draws
nothing on the sphere and is neither.

By that rule **§9.3 Mountain Glaciers is *neither***, and it is declared under **a named
place**. Its 19 terms are regions a reader can stand in, where §5's and §7's terms are
components nobody stands in. A set of regions is a composition to the app and a place to
the reader — and that is exactly the distinction this section exists to draw, so it is
declared against the rule rather than bending the rule to fit.

`node tools/answerable.mjs` re-derives the three counts, audits the store's declared
membership against the mechanical rule, and prints that disagreement by name. It is not a
build step; the app never calls it.

### Provenance

There is no assessment anywhere of how many layers of this file answer from a latitude.
The counts are this store's own arithmetic over its own keys, so the record carries
`provenance: computed` and names what re-runs it, under the rule set when §4 was computed.
Its `source:` lines point at this file — the only honest source for a rendering whose
subject is this file, and the one record here whose sources are not assessments.

---

## 14. Sources

Every link above, collected — all primary or institutional, except the one at the end that
says otherwise:

- IPCC AR6 WGI SPM — <https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/>
- IPCC AR6 WGI Ch. 9 (Ocean, Cryosphere, Sea Level) — <https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/>
- WMO State of the Global Climate 2025 — <https://wmo.int/news/media-centre/wmo-confirms-2025-was-one-of-warmest-years-record>
- Beck et al. 2023, Köppen-Geiger 1 km 1901–2099 — <https://www.nature.com/articles/s41597-023-02549-6> · data <https://www.gloh2o.org/koppen/>
- Rantanen et al. 2022, Arctic amplification — <https://www.nature.com/articles/s43247-022-00498-3>
- Staten et al. 2020, tropical widening — <https://journals.ametsoc.org/view/journals/bams/101/6/BAMS-D-19-0047.1.xml>
- Grise & Davis 2020, Hadley cell in CMIP6 — <https://acp.copernicus.org/articles/20/5249/2020/>
- NOAA GML CO2 trends — <https://gml.noaa.gov/ccgg/trends/> · Keeling Curve — <https://keelingcurve.ucsd.edu/>
- Scripps, 430 ppm milestone — <https://scripps.ucsd.edu/news/annual-carbon-dioxide-peak-passes-another-milestone>
- NASA Sea Level Change Portal — <https://sealevel.nasa.gov/> · AR6 projection tool — <https://sealevel.nasa.gov/ipcc-ar6-sea-level-projection-tool>
- Hamlington et al. 2024, doubled SLR rate — <https://www.nature.com/articles/s43247-024-01761-5>
- NSIDC Sea Ice Today — <https://nsidc.org/sea-ice-today/analyses/2025-arctic-sea-ice-minimum-squeezes-ten-lowest-minimums>
- NOAA NCEI ocean heat content — <https://www.ncei.noaa.gov/access/global-ocean-heat-content/>
- NOAA ocean acidification — <https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification>
- Copernicus ice-sheet indicators — <https://climate.copernicus.eu/climate-indicators/ice-sheets> · IMBIE — <https://imbie.org/>
- Shepherd et al. 2018, Antarctic mass balance 1992–2017, Nature — <https://www.nature.com/articles/s41586-018-0179-y>
- IMBIE-3, Otosaka et al. 2023, Greenland and Antarctica 1992–2020, ESSD — <https://essd.copernicus.org/articles/15/1597/2023/>
- NOAA Arctic Report Card 2025 — <https://arctic.noaa.gov/report-card/report-card-2025/greenland-ice-sheet-2025/>
- WGMS glacier mass balance — <https://wgms.ch/> · Randolph Glacier Inventory — <https://www.glims.org/RGI/>
- GlaMBIE, community estimate of glacier mass change 2000–2023, Nature 2025 — <https://www.nature.com/articles/s41586-024-08545-z>
- Hugonnet et al. 2021, accelerated glacier mass loss, Nature — <https://www.nature.com/articles/s41586-021-03436-z>
- Rounce et al. 2023, glacier change in the 21st century, Science — <https://www.science.org/doi/10.1126/science.abo1324>
- Tarfala Research Station, Storglaciären mass balance since 1946 — <https://www.su.se/english/divisions/tarfala-research-station/research/our-research-at-tarfala>
- HadCRUT5 — <https://www.metoffice.gov.uk/hadobs/hadcrut5/> · GISTEMP v4 — <https://data.giss.nasa.gov/gistemp/> · Berkeley Earth — <https://berkeleyearth.org/data/>
- Global Carbon Budget — <https://globalcarbonbudget.org/>
- Natural Earth (real coastlines) — <https://www.naturalearthdata.com/>
- **Tertiary, for orientation only, cited by nothing:** AMOC, Wikipedia — <https://en.wikipedia.org/wiki/Atlantic_meridional_overturning_circulation>
