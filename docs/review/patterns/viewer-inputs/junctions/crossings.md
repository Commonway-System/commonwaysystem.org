# Crossings group: drawing inputs (2026-12-30)

INT-MPC-08, INT-DCC-09, INT-RGC-15, INT-GSW-16, INT-OVP-17. Widths in ft. Marks: **S** = sourced (page ref or source key at the end), **D** = `docs/decisions.md`, **V** = derived (arithmetic shown), **T** = typical drawing assumption, no source. Ramp splay, furniture spacing and anything not listed are T.

## Street strips used by the three street drawings

From `col-def-01.ts`, default choices (parking none, one-way bike lanes, Commonway bikes next to sidewalk). Left to right.

| Version | Strips | ROW |
|---|---|---|
| baseline | sidewalk 4, lane 12, lane 12, sidewalk 4 | 32 |
| nacto | sidewalk 6, bike 7 (flex posts), buffer 2, lane 10, lane 10, buffer 2, bike 7, sidewalk 6 | 50 |
| complete-streets | sidewalk 6, planting 4, bike 7, buffer 2, lane 10, lane 10, buffer 2, bike 7, planting 4, sidewalk 6 | 58 |
| commonway | sidewalk 6, raised bike 7, planting 4, lane 10, lane 10, planting 4, raised bike 7, sidewalk 6 | 54 |
| dutch | sidewalk 6, red cycle track 7, verge 4, lane 10, median 6, lane 10, verge 4, red cycle track 7, sidewalk 6 | 60 |

Setting for all: Default Collector, 30 mph (page), two lanes, under 9,000 vehicles a day (T, within the page's Collector range). Dutch strips are a 50 km/h (31 mph) road.

---

## INT-MPC-08 Midblock Crossing

**Setting:** one street, no junction. Crossing at 200 ft (same place as `col-def-01`). No signal, no stop control. **Slice:** cut through the crossing at 200; strips as above, with the changes below.

**Decisions:** raised crosswalks at 30 mph or less, 2-3 lanes, under 9,000; FHWA table plus stricter lines; ladder bars 10 ft minimum; clear corners 30 ft at 26-35 mph; lights 10 ft ahead of the crosswalk, about 20 lux; warning strips 24 in minimum, 36 in suggested at raised crossings; straight across.

| Part | baseline | nacto | complete-streets | commonway | dutch |
|---|---|---|---|---|---|
| Control | marked, drivers yield | marked, drivers yield | marked, drivers yield | raised crossing, drivers yield (D) | zebra on raised table, drivers yield (S p8, L) |
| Lanes at crossing | 2 x 12 | 2 x 10 | 2 x 10 | 2 x 10 | 2 x 10, median between |
| Crosswalk width | 10 (T; 6 minimum S p1) | 10 (T) | 10 (T) | 10 (D) | 13 (4 m, S p7) |
| Markings | ladder bars (S p1) | ladder (S p3) | ladder (S p5) | ladder, over bike lanes too (D, T) | zebra stripes 1.6 to 2 ft, gaps the same (S p7); continues over cycle tracks (S U p27) |
| Raised | no | no (NACTO raises at parks, schools, waterfronts: S p3) | no (T: county follows FHWA, which only "considers" it) | yes: flat top 10, ramps 6 each end, 22 overall, ramps on the two car lanes only; top level with sidewalk (S ELM-VSC-06 for 6 ft ramps; height T) | yes: ramps 8 (2.4 m, S N28), height 3.5 in (T) |
| Refuge | none (FHWA: optional here) | 6 ft island (S p3, ND); room V: both buffers 2 to 0, both bike lanes 7 to 6 (no widening) | none | none | the 6 ft median is the refuge, cut through flush |
| Bike lanes | none | cross under the stripes; yield teeth T | same | raised lane stays at its height; crosswalk carries over it | tracks cross under the zebra |
| Stop/yield line | none (only multilane, S MPC notes) | stop line 20 ft before each side (S p3: 20 to 50) | none | none | none |
| Sidewalk | 4; ramps at both ends | 6 | 6 | 6 | 6 |
| Warning strips | 2 ft deep, both curbs (S PROWAG) | same | same, full ramp width | 3 ft deep, at both edges of the roadway, plus where bike lane is crossed (D, T) | dropped curbs, contrasting; no domes (T) |
| Parking clearance | 20 at 25 mph, 30 at 30 mph; draw 30 (S p2) | no parking drawn | no parking drawn | 30 (D) | 16 (5 m, S p7) |
| Signs, lights | W11-2 sign with down arrow each side (T), one light 10 ft ahead each way (S FHWA-HRT-08-053) | same | same | same (D) | zebra sign L2 (T), light each side (T) |

**What differs:** baseline is paint, signs and light. NACTO adds a refuge island and stop lines. The county guide keeps the narrow street and planting strips, no island. Commonway lifts the whole crossing to sidewalk height and keeps parking back. Dutch adds a zebra on a table with the median as refuge.

---

## INT-DCC-09 Driveway / Curb Cut

**Setting:** a shop's driveway on the right side of the street, at 200 ft, no junction. No signal. The shop lot is drawn behind the property line with room to turn around, so cars leave forward (D: shops). **Slice:** cut through the middle of the driveway.

**Decisions:** sidewalks stay flat across driveways, no dip; slope in the planting strip first; flat path keeps the street's clear width; cross slope 2.1% at most; leave forward; new driveway 50 ft past a signal (none here); bike lane carries on with a green marking (page; D for green at conflict points); detectable warnings only where yield, stop or signal controlled (PROWAG, so none).

| Part | baseline | nacto | complete-streets (city: Los Angeles; county: Montgomery) | commonway | dutch |
|---|---|---|---|---|---|
| Driveway width | 24 two-way (T) | 24 (T) | 24 (S p3: 18 to 24 at shops) | 20 (T: low end of p3's range, "no wider than needed") | 20 (T) |
| Angle | 90 (S p1) | 90 (T) | 90 (T) | 90 | 90 |
| Ramp from street | apron with 3 ft flares (T) crosses the 4 ft sidewalk edge zone | apron in first 4 ft of bike buffer and lane edge (T) | apron inside the planting strip (S p4) | apron inside the 4 ft planting strip (D) | ramp blocks 1.6 ft deep at the curb line (S U pp338, 342: 49 cm) |
| Sidewalk | 4 (PROWAG), flat, 2.1% (S p8); concrete apron reaches it | 6, same level and material (S p7) | 6, same level, slope, material (S p4) | 6, flat, concrete runs through (D) | 6, its own paving runs through unbroken (S U p224) |
| Bike lane | none | 7, level, solid green across (S p13) | 7, level; green shown (T, guides silent) | raised 7, level, dashed green with dotted white edges (page, D) | red track runs through at level (colour is the marking) |
| Priority | driver stops before sidewalk (S p9) | driver yields (T) | driver yields (T) | drivers yield (page) | driver yields to everyone, by law (S p10) |
| Clear views, parked cars and hedges | none within the sight line: 200 ft along the street at 30 mph (S p1); draw no parking within view | 20 each side, no furniture (S p11: 15 to 20 at calmed driveways) | no parking 20 each side (S p4) | 20 no parking (page county figure), no trees within 15 (T: Industrial's distance, question 2) | 16 each side (T) |
| Trees (planting strip) | none | none | stop 10 each side (T) | stop 15 each side (T) | stop 15 (T) |
| Posts in bike buffer | n/a | stop 20 each side (V: clear zone) | stop 20 (V) | none | none |

**What differs:** baseline has no bike lane and lets the apron reach the sidewalk. NACTO adds a protected lane marked green. The city and county guides keep the slope in the planting strip. Commonway narrows the opening and keeps the sidewalk and raised lane level. Dutch replaces the curb with ramp blocks so it reads as sidewalk that cars may cross.

**Renderer:** existing `driveway` feature (`side`, `noParking`, `clearView`, `conflictMarking`) covers all five.

---

## INT-RGC-15 Railroad Grade Crossing

**Setting:** the two-lane Default Collector crosses **one freight track** at 90 degrees at 200 ft (rails 4.71 ft apart, ties 8.5: T). A second track, 14 ft center to center (T), is a variant only. Control: flashing lights and automatic gates in every version. Distances from the **nearest rail**. **Slice:** cut just upstream of the gate (about 10 ft from the rail) to show sidewalk, strips and devices; the top-down shows the track.

**Decisions:** keep a way across on foot and by bike; 90 degrees; road within 3 in of rail top 30 ft out; track gap 3 in (freight); warning strips 2 ft deep, 12 ft or more from the rail; pedestrian gates where many walk or trains are fast, with a way out; humped crossing that can't be fixed gets the W10-5 sign (drawn crossing is level, so none).

**nacto: left out.** Its only rail material is in the Transit Street Design Guide on nacto.org (not opened); the digest and page have no layout.

| Part | baseline | complete-streets (county: Montgomery) | commonway | dutch |
|---|---|---|---|---|
| Surface at rails | flush, flat 2 ft outside rails (S p1) | same | flush, level (D) | flush (T) |
| Track gap | 3 in (S p8) | 3 in (S p9) | 3 in (D) | 3 in (T) |
| Road gates | right half of road each approach, arm 12 from rail (T), 3.5 to 4.5 high, mast 2 behind curb face (S M 8D) | same | same (question 3) | half barriers across the right half (T; position 12) |
| Flashing lights, crossbuck | on each gate mast, right side (S M 8D.01) | same | same | St. Andrew's cross (RVV sign J12, S ERA p17) and red flashing lights (T) |
| Stop line | 24 in wide, about 8 before the gate = 20 from rail (V; 15 minimum, S p1) | same | same | give line at 20 (T) |
| Pavement marking | RXR symbol in each lane, 50+ ft before the stop line; draw at 100 (S M 8C; 100 T) | same | same | none (T) |
| Advance sign | W10-1 round yellow, off drawing or at 100 (T) | same | same | sign off drawing |
| Sidewalk warning strips | 2 ft deep, full width, far edge 12 from rail, and 2 short of any gate (S M 8E.04) | same, full path width (S p9) | same (D) | contrasting band at 12 (T) |
| Pedestrian gates | none (optional, S p10) | none | none drawn (freight, few walkers) (D) | path gates: sidewalk and track closed by their own short arm (T) |
| Bike lanes | none | 7 each side, straight across at 90 | raised 7, straight across; lane level with rail top at crossing | red tracks straight across at 90 (S p6) |
| Stripes, extras | planting none | strips stop 12 before rail (T, clear view) | trees stop 50 either side (T) | median ends 20 before rail (T) |

**What differs:** baseline is the federal road layout with 4 ft sidewalks. The county guide adds only the walking surface and warning rules on the wider Complete Streets street. Commonway keeps the same devices on its own street, with level raised bike lanes. Dutch draws half barriers that also close the path side; its distances are assumptions (only the right angle and the sign are sourced).

**Renderer:** gates, rails and RXR symbols are new parts (gates are listed as "can't be drawn" today). A top-down band for the track plus stripes is the minimum.

---

## The two grade-separated drawings: shared setup

- **Path:** a two-way walking and biking path on the Shared-Use Path / Multi-Use Trail pattern, crossing the **Default Arterial**, urban, one lane each way, `art-def-01.ts`, same version. No signals. The road keeps its whole street section on or under the structure (D: bridge rule).
- **Road strips** (left to right): baseline: sidewalk 6, planting 6, painted bike 5 + buffer 2, lane 10, median 15.5, lane 10, buffer 2, bike 5, planting 6, sidewalk 6 = **73.5**. complete-streets (Raleigh): per side 1, sidewalk 6, planting 6, raised bike 5, buffer 3.5, curb 2.5, then lanes 11, 11, median 17, 11, 11 = **109**. commonway: sidewalk 8, raised bike 7, planting 6, lane 11, drivable edge 3, median 10, edge 3, lane 11, planting 6, bike 7, sidewalk 8 = **80**. dutch: sidewalk 8, path 6.9, paved verge 9.8, lane 9.8, median 9.8, lane 9.8, verge 4.9, path 6.9 = **65.9**.
- **nacto: left out** of both. Its digest has no underpass or bridge layout.
- **Views:** profile along the path (ground line, road deck, headroom, ramps) and top-down. **Slice:** cut along the road's centerline direction through the path: shows path width, walls or deck, railings, light.
- **Structure depth 3 ft in every version: T.** A feasibility study shows 1.5 to 3 ft of cover over precast underpasses (SF); no design figure for deck depth was found.
- Heights: D = structure depth, H = headroom or road clearance.

## INT-GSW-16 Underpass (Grade-Separated Walk and Bike Crossing)

**Decisions:** road changes level rather than people where it can; underpass first; Bicycle Boulevard and bike path rule: roadway raised, path level; path 12 ft shared (busy); paving that drains not used on paths.

| Part | baseline (TxDOT, WisDOT) | complete-streets (city: San Diego) | commonway | dutch |
|---|---|---|---|---|
| Headroom H | 10 (S p2, W) | 10 (T: San Diego gives no underpass headroom; the 10 ft in its section 4.2 is for horse trails) | 10 (page) | 8.2 (2.5 m, S p5) |
| H + D | 13 | 13 | 13 | 11.2 (V) |
| Road rises | 0 | 0 | 13 (V: all of it; D) | 6.6 (about 2 m, S p3, p5) |
| Path dips | 13 | 13 | 0 | 4.6 (V: 11.2 - 6.6) |
| Path slope | 5% (S p2) | 5% at most (S SD) | level | 5% (1:20, S U p324, written for bridges) |
| Ramp each side | 13 / 0.05 = **260** | **260** | **0** | 4.6 / 0.05 = **92** |
| Landings | none needed at 5%. If 8.3%: 13 ft = 156 in; 156 / 30 = 5.2, so 6 runs, 5 landings of 5; 156 + 25 = 181 (S p2) | same | none | none |
| Road's own approach ramps (not in profile) | none | none | 13 / 0.05 = 260 each side (T slope) | 6.6 / 0.05 = 132 (T) |
| Length under road | 73.5 | 109 | 80 | 65.9 |
| Inside width | 14 (S p2: 14 to 16; W: 12 min) | 16 (S SD: 14 to 16, wider over 60 long) | 16 = 12 path + 2 each side (page range; 2 ft V) | 18.1: path 11.5 (3.5 m, S p5) + sidewalk 6.6 (T) |
| Walls, entrance | flared (S W) | flared (T) | walls slope outward, exit visible, no niches (page) | same (S p3, p5) |
| Skylight in median | optional (S W figure) | yes, open gap in median (S SD: daylight option) | yes over the 10 ft median (T) | no (T) |
| Railings at ramp walls | 42 min, 54 preferred (S W) | 42 (T) | 54 (page) | 4.3 (1.3 m, S U p104) |
| Light | recessed, vandal-resistant; enough to see faces (S p2, W) | 10 footcandles day, 4 night (S SD) | daylight plus recessed lights (page) | 150 to 200 lux by day; night 3 to 5 times outdoors (S U p49) |
| Floor | 2% cross slope (S p2) | drained (S SD) | 2% cross fall (page) | 2% (S p5) |
| Above | road section on a flat deck | Raleigh section | Arterial section on raised deck, no crosswalk | Utrecht section, raised |

**What differs:** baseline digs the path the whole 13 ft. The city guide is the same depth, wider and lit to set levels. Commonway keeps the path flat and lifts the road. Dutch splits the change, with the lowest ceiling and shortest ramps.

## INT-OVP-17 Walk and Bike Overpass

**Decisions:** Situational / Discouraged on bike routes; underpass first; fine over a road in a cut or where an underpass won't work (above 25,000 a day outside a center). **Drawn:** road at ground level (not in a cut).

| Part | baseline (TxDOT, WisDOT) | complete-streets (city: San Diego) | commonway | dutch |
|---|---|---|---|---|
| Road clearance H | 17.5 (S p2) | 17.5 (T: guide gives none; page figure) | 17.5 (page) | 15.1 (4.60 m, S U p39; page says 4.5 m) |
| Deck height H + D | 20.5 | 20.5 | 20.5 (question 1) | 18.1 |
| Road rises / dips | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Path climbs | 20.5 | 20.5 | 20.5 | 18.1 |
| Slope | 5% where possible (S W); 8.3% limit | 5% at most (S SD) | 5%, rideable (page) | 5% (1:20, S U p324) |
| Ramp each side | 20.5 / 0.05 = **410** | **410** | **410** | 18.1 / 0.05 = **362** |
| Landings | none at 5%. At 8.3%: 246 in / 30 = 8.2, so 9 runs, 8 landings of 5; 246 + 40 = 286 (S p2; W uses 6 ft: 294) | none | none | none |
| Ramp shape | straight; switchback optional | straight (T) | straight drawn; switchback or spiral where land is short (page) | straight (T) |
| Clear width | 14 (S W: 12 min, 14 desirable; TxDOT 8 min) | 14 (S SD: at least 14 with bikes) | 14 = 12 path + 1 each side (D bridge rule; 1 ft S W) | 18.1: path 11.5 (3.5 m, page) + sidewalk 6.6 (T) |
| Railing | 54 (S W: 42 min) | 54 (T) | 54 (page) | 4.3 (S U p104) |
| Screen over road | 9 high, curved in at top (S W) | 9 (T) | 9 (T, from W) | none (T) |
| Span, piers | span 73.5; piers behind sidewalks and in median (T) | 109 | 80; median pier 3 wide in the 10 median (T) | 65.9 |
| Stairs | optional beside ramp (T) | none | optional, only as an addition (page) | none |
| Light | so users see each other (S p2) | 4 footcandles night (T, its underpass figure) | walking-scale lights 12 to 20 high, warm, shielded (D) | pole lights (T) |

**What differs:** baseline and city guide are the same climb; the city guide sits over a much wider road. Commonway matches the path pattern's width and discourages it on bike routes. Dutch clears a lower truck height, so ramps are about 48 ft shorter each side.

**Renderer:** profile view with a ground line, ramps and a deck is new. `cross-street` with `grade: 'over'` / `'under'` (used by Bike Highway) covers the top-down.

---

## Contradictions found on live pages

- `col-def-01.ts` Dutch description says people never cross a 50 km/h distributor at street level midblock. INT-MPC-08's table says a zebra is allowed on 50 km/h roads in built-up areas (ref 7). The page's Dutch column and this drawing follow the national rule; the street description reads as too absolute.
- No other conflicts. OVP page pairs "about 10 ft, or 2.50 m" for underpass headroom (2.50 m is 8.2 ft): loose, not wrong as two sources.

## Questions for Kevin

1. **Overpass: should the Commonway drawing lower the road a little?** The page advises it but gives no number. (a) **No, draw the road level and say it in text (recommended):** no invented number. (b) Lower 3 ft: deck 17.5, ramps 350. (c) Draw the road in a deep cut, where an overpass is the right call: almost no ramps, but hides the climb.
2. **Shop driveway: how far do parked cars and trees stay back?** (a) **Cars 20 ft, trees 15 ft (recommended):** the county figure on the page and Industrial Collector's distance; label as drawn. (b) 15 ft for both. (c) Cars 20 ft, leave trees unstated.
3. **Commonway railroad drawing: gates?** (a) **Road gates and lights, no pedestrian gates (recommended):** matches freight with few walkers. (b) Add pedestrian gates with a way out. (c) Lights only.
4. **Dutch railroad version** has only the right angle and the warning sign sourced. (a) **Draw it, labeled as mostly assumed (recommended).** (b) Leave the Dutch version off this page.

## Source keys

"p1", "p2" are the pattern page's own reference numbers.
- **M**: MUTCD 11th ed. rev. 1, Figures 8C-1, 8D-1, Sections 8D, 8E. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf
- **W**: Wisconsin DOT Bicycle Facility Design Handbook, 4.15.7 and 4.16, PDF pp. 153 to 160. https://wisconsindot.gov/documents/projects/multimodal/bike/facility.pdf
- **TxDOT** (also p2 on GSW): Roadway Design Manual 19.7.3. https://www.txdot.gov/manuals/des/rdw/chapter-19-pedestrian-facilities/19-7-overcrossings-and-underpasses/19-7-3-pedestrian-bike-bridges-and-underpasses.html
- **SD**: City of San Diego Street Design Manual (2024), ch. 4, sections 4.2 and 4.3, PDF pp. 8 to 10. https://sandiego.gov/sites/default/files/2024-12/sdmu-ch4.pdf
- **SF**: Santa Fe pedestrian underpass feasibility study. https://santafenm.gov/media/files/public_works/04_-_Pedestrian_Underpass_Feasibility_Study.pdf
- **U**: Gemeente Utrecht, Handboek Openbare Ruimte, PDF pages as given. https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf
- **ERA**: Dutch level crossing accident report, Hooge Zwaluwe (in Dutch), p. 17. https://www.era.europa.eu/sites/default/files/2025-12/nl-10606%20-%20overwegaanrijding%20hooge%20zwaluwe%20dt.pdf
- **ND**: `sources/nacto.md`, Midblock Crosswalks and Pedestrian Safety Islands. **N28**: `sources/dutch.md` [NL28], Amersfoort hump ramp lengths. **L**: page p7 (Leudal).
- On the GSW and OVP pages, p3, p5 and p6 are CROW, taken from the page text only; CROW was not opened.
