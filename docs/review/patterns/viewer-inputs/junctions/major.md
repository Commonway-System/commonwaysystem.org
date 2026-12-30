# Junction drawing inputs: `major` (INT-SIG-03, INT-PRI-11, INT-RAB-01, INT-TRB-02)

2026-12-30. All figures in ft. Marks: **S** = SOURCED, **D** = DECISION (`docs/decisions.md`), **Dv** = DERIVED, **T** = TYPICAL. Right-hand traffic. North is up.

## Source keys

| Key | Source |
|---|---|
| MUTCD | 11th ed. Rev. 1, 3B.19 (stop/yield lines, p. 573 to 574), 3D.04, 4D.08, 3C.09, 9E.05. https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf |
| WS1320 | WSDOT Design Manual 1320 (Nov 2026), Exh. 1320-1, 1320.05. https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1320.pdf |
| WI | Wisconsin FDM 11-26, 10.4. https://wisconsindot.gov/rdwy/fdm/fd-11-26.pdf |
| FHWA-T | Turbo Roundabouts primer, FHWA-SA-20-019 (reprint), 3, 7.1 to 7.5, PDF pp. 14 to 27 (page ref 1) |
| MoCoSG | Montgomery County MD, Complete Streets Design Guide v1.2 (2024), 6.3, 6.9, 6.13 (PDF pp. 215 to 239). https://montgomeryplanning.org/wp-content/uploads/2024/05/Montgomery-County-Complete-Streets-Design-Guide_v1.2.pdf |
| MoCoTK | Montgomery County Bicycle Facility Design Toolkit (2018), PDF p. 23. https://montgomeryplanning.org/wp-content/uploads/2018/05/Appendix-B-PB-Final-5.3.18.pdf |
| NACTO | `sources/nacto.md` digest (nacto.org not opened) |
| Memo | CROW roundabout memo (2019), government copy. https://zoek.officielebekendmakingen.nl/blg-916940.pdf |
| Utrecht | Handboek Openbare Ruimte, "Kenmerken kruisingen", p. 27. https://www.utrecht.nl/templates/hor/HandboekOpenbareRuimteHOR20231128.pdf |
| notes | `docs/review/patterns/notes/<ID>.md` |

## Decisions that drive the `commonway` drawings

| Applies to | Decision (short) |
|---|---|
| All signals | Protected, Dutch-style; walk every cycle; 60 to 90 s; head start; sound and vibration; no turn on red (Suburban to Core); people walking first; bike phase above about 2.5 right or 2 left turns a cycle; bike green only when no car may turn across; countdown; yellow backplate borders; ladder crosswalks at least 10 ft, or sidewalk width if wider |
| Corners | Radius 10, up to 15; setback 14 to 16 (6 to 20; not past 20 on a tight corner, under 10 only if space is short); truck apron only where large trucks turn regularly, never across crossings; no parking within 20 ft of a crossing at 25 mph or less, 30 at 26 to 35; trees 5 ft from corner; refuges at least 8 (10 on a main bike route) |
| Roundabouts | One lane default; raised crossing and refuge on every leg; multi-lane adds a beacon, all three, no red light; long flat table (top at least 24) on main bus and fire routes; apron about 12 wide, 3 in high; no bike lane in circle; in town drivers yield to bikes at a raised crossing about 20 from circle, outside town riders yield about 33 out |
| Turbo | Only with written reasons or 2 Arterials above 25,000/day; underpass first, then bridge, then separate one-way path; dividers raised, low, sloped, lit (flat where trucks or plows are regular) |

---

## INT-SIG-03 Signal

**What this drawing is for:** an *existing coordinated* signal on a *major* Arterial that is allowed to stay, and how it must be run and rebuilt. Big street, turn pockets, signal hardware and phases. (INT-PRI-11 is the compact corner shape.)

**Setting:** W and E = Arterial, `art-def-01.ts`, two lanes each way, urban, 35 mph. N and S = Default Collector, `col-def-01.ts`, no parking, one-way bikes, 30 mph. Signal. Over 25,000 vehicles a day.

**Strips, property line to middle (mirror for the other side)**

| Version | Arterial (W, E) | ROW | Collector (N, S) | ROW |
|---|---|---|---|---|
| baseline | walk 6, strip 6, painted bike 5 + buffer 2, lanes 10 + 10; median 15.5 | 93.5 | walk 4, lane 12 | 32 |
| nacto | walk 8, strip 6, bike 7, buffer 3, lanes 10 + 10 (Dv: config has one lane, add the second); median 15.5 | 103.5 | walk 6, bike 7, buffer 2, lane 10 | 50 |
| complete-streets | Raleigh: 1, walk 6, strip 6, raised bike 5, buffer 3.5, curb 2.5, lanes 11 + 11; median 17 | 109 | walk 6, strip 4, bike 7, buffer 2, lane 10 | 58 |
| commonway | walk 8, raised bike 7, strip 6, lanes 11 + 10; median 10 | 94 | walk 6, raised bike 7, strip 4, lane 10 | 54 |
| dutch | (one lane each way) walk 8, path 6.9, verge 9.8, lane 9.8; median 9.8; other side verge 4.9, path 6.9 | 65.9 | walk 6, track 7, strip 4, lane 10; median 6 | 60 |

| Part | baseline | nacto | complete-streets | commonway | dutch |
|---|---|---|---|---|---|
| Lanes at junction, arterial approach | 2 through + 10 left pocket, 150 long (T) | same (T) | same (T) | 2 through + 10 left pocket, 150 (T) | 1 through, no turn lanes (S GOW30 "in principle", T here) |
| Median at pocket / refuge left | 15.5 / 5.5 (Dv) | 15.5 / 5.5 (Dv) | 17 / 7 (Dv) | widens to 18 / 8 (D, Dv) | 9.8 / 9.8 |
| Collector approach | 1 lane | 1 | 1 | 1 | 1 |
| Corner radius | 30 (T) | 15 (S NACTO 10 to 15) | 15 (S MoCoSG default) | 10 (D) | 15 (T) |
| Corner island | none | yes (S NACTO, protected at major signals) | yes (S MoCoSG default) | yes (D) | none; path stays behind the verge (T) |
| Bike setback from car lane | none, lane ends at corner (T) | 10 (S) | 14 (T; range 6 to 20 S MoCoTK) | 14 (D); corner building line cut back so the 8 walk stays whole (T) | 9.8 (Dv: verge) |
| Bike through junction | dotted lines only (T) | green dotted crossing beside crosswalk (S, marking TYPICAL) | separate green crossing (S MoCoTK) | green crossing with bike symbol; waiting space 8 deep (S notes PRI Drawing inputs); yield zone 6 to 16.5 (S MoCoTK, T in this column) | red crossing (D color), zebra painted across the bike path (S Utrecht) |
| Crosswalk width / type | 10 (T), two lines (T) | 10 (T), ladder (S NACTO) | 10, ladder (S MoCoSG) | 10 min, ladder (D) | 13 (T), zebra stripes (T) |
| Stop line before crosswalk | 4 (S MUTCD min) | 8 (S) | 4 (S MoCoSG) | 8 (T, NACTO's; no Commonway number) | 4 (T) |
| Ramps | 1 per crosswalk (T) | same | 2 per corner (S MoCoSG) | 1 per crosswalk (D) | T |
| Signal heads | 40 to 180 beyond stop line, bottom 15 min over road (S MUTCD) | same, plus bike heads | same | same, plus bike heads and near-side bike head (T), yellow borders (D), pedestrian heads with countdown and sound (D) | heads for cars and bike paths (S Utrecht), pole position T |
| Phases | protected left, then through with concurrent walk; turn on red allowed; walk at least 7 s; head start optional, 3 s min | fixed time, 60 to 90 s; head start 3 to 7 s; bike phase above 2.5 right / 2 left per cycle; progression at or below target speed | NTOR where turns would block crossings or phases are protected (S MoCoTK) | 75 s (T in D range); 1) arterial protected lefts, 2) walk head start, 3) arterial through + bikes + walk, right arrows red, 4) arterial rights, 5) to 8) same for Collector | walk and bikes signalled; crossing time at 3.9 ft/s max (S, page ref 12) |
| Parking clearance | none drawn | none | 20 (S MoCoSG) | 30 (D) on arterial (none exists), 30 on Collector | at least 16.4 from signal (S Utrecht "more than 5 m") |
| Extras | | | pedestrian lighting | crosswalk light before each crosswalk (D); driveway 50+ past signal (D); battery backup note (D) | |
| Crossing distance, arterial (Dv) | 69.5, median stop | 55.5 | 61 | 52 = 21 + 10 refuge + 21 | 29.4 = 9.8 + 9.8 + 9.8 |

**Right-turn pocket (commonway):** the phase list above needs right turns in their own lane. Draw a 10 ft right-turn pocket on the arterial approaches, taking the 6 ft planted strip and 4 ft more from the corner land (T). On a leg with the pocket the commonway crossing is 62, not 52 (Dv). See question 1.

**What differs**
- baseline: state-standard arterial; bikes and walkers run with turning cars.
- nacto: protected bike lanes, island, 10 ft setback, bike phase, tighter corner.
- complete-streets: county default protected intersection on Raleigh's street; 4 ft stop bar, two ramps a corner, county setback range.
- commonway: 10 ft radius, 14 ft setback, 8 ft refuge kept beside the pocket, no turn on red, walk every cycle, head start, bike phase.
- dutch: one lane each way, no turn lanes, bike paths signalled, zebra across the path.

**Crossing slice:** cut the **W leg at its crosswalk**, through both corner islands and the median. commonway, north to south: walk 8 | bike 7 | island 14 | right pocket 10 (south side only, the eastbound approach) | lane 11 | lane 10 | left pocket 10 + refuge 8 | lane 10 | lane 11 | island 14 | bike 7 | walk 8. Other versions: their strips with the setback in the table.

---

## INT-PRI-11 Protected Intersection

**What this drawing is for:** the *corner shape* itself, at the named exception: a tight downtown corner where not even a mini-roundabout fits. Small, two lanes, no turn pockets, four bend-out corners.

**Setting:** all four legs Downtown Thoroughfare, `col-dth-07.ts`, curb = none, lanes = two, one-way bikes, 20 mph, signal.

**Strips (property line to center, each side)**

| Version | Strips | ROW |
|---|---|---|
| baseline | walk 10, strip 4, lane 12. **Add** bike 7 + buffer 3 (Dv/T: the state examples apply to a separated lane, and the baseline street has none; question 2) | 52; 72 with the bike lanes |
| nacto | walk 10, strip 4, bike 7, buffer 3, lane 10 | 68 |
| complete-streets | frontage 2, walk 10, strip 6, raised bike 6, buffer 2, lane 10 | 72 |
| commonway | frontage 2, walk 10, detectable edge 1, raised bike 7, strip 6, lane 10 | 72 |

**dutch: left out.** No source read gives a Dutch junction geometry for this layout (the page's table says the same). The signal rules that do exist (Utrecht) are drawn on INT-SIG-03. See question 3.

| Part | baseline | nacto | complete-streets | commonway |
|---|---|---|---|---|
| Lanes at junction | 1 each way, no pockets (T) | same | same | same |
| Corner radius | 15 (T) | 10 (S 10 to 15; effective under 18) | 15 (S MoCoSG; MoCoTK under 20) | 10 (D) |
| Setback | 10 (T; Texas 6 to 16.5 S) | 10 (S) | 14 (T in S 6 to 20) | 14 (D); building corner cut back (T), question 4 |
| Corner island | raised, upright curb (S TxDOT) | concrete (S), 6 wide (T; Ottawa min 3.3) | raised, size varies (S MoCoTK) | raised, upright 6 in curb toward cars, sloped toward bikes (D) |
| Bike waiting space | 6 long (S WSDOT min) | 8 (T) | at least one bike clear of the others (S) | 8 (S notes) |
| Pedestrian island (between bike lane and car lane) | 6 (T) | 6 min, 10 where possible (S) | 6 min (S MoCoTK) | equals the 14 setback, so clears the 8 min (Dv) |
| Motorist yield space | Dv from setback | Dv | 6 to 16.5 (S) | about one car, Dv |
| Bike crossing | dotted, green optional (T) | dotted 2 ft, green between (S) | separate from crosswalk, green (S) | green with bike symbol, beside crosswalk, nearer the center than it (D color; layout T) |
| Crosswalk | 10 (T) | 10, ladder | 10 min, ladder (S) | 10 ladder, or walk width if wider: 10 (D); flush at the signal (T) |
| Crosswalk across bike lane | zebra (T) | zebra, yield | marked (S MoCoTK) | ladder, detectable warnings both edges, riders yield to walkers (S notes) |
| Stop line before crosswalk | 4 (S MUTCD) | 8 (S) | 4 (S) | 8 (T); bikes stop ahead, at the island (T) |
| Signal | MUTCD defaults; turn on red allowed; walk 7 s | 60 to 90 s; head start 3 to 7 | NTOR (S MoCoTK) | walk every cycle, about 60 s (D range; T), head start for walk and bikes (D 2026-12-26), no turn on red, countdown, sound; no separate bike phase below the turn counts (D) |
| Truck apron | none | none | only if large trucks (S MoCoTK) | none drawn (D: only where large trucks turn regularly) |
| Parking clearance | 20 (T) | 20 (S NACTO) | 20 (S) | 20 (D) |
| Extras | | | pedestrian lighting | trees from 5 ft off corner, other planting under 2 ft within 30 (D) |
| Crossing distance, car lanes (Dv) | 24 | 20 | 20 | 20, plus 7 across each bike lane |

**What differs**
- baseline: corner island and set-back crossing with 12 ft lanes and state minimums; turn on red.
- nacto: 10 ft lanes, 10 ft radius and setback, green crossings, short cycles.
- complete-streets: county default; wider frontage, raised lanes, setback range, no turn on red.
- commonway: 14 ft setback, detectable edge along the bike lane, walk every cycle, head start.

**Crossing slice:** cut the **W leg at its crosswalk**. commonway: walk (frontage included) 9 to 10 | bike 7 | island 14 | lane 10 | lane 10 | mirrored. At 14 the leg is 80 ft wide here (Dv), 4 ft a side past the 72 ft ROW: that is the corner cut.

---

## INT-RAB-01 Roundabout (one lane)

**Setting:** four legs, all Default Collector, `col-def-01.ts`, no parking, one-way bikes, 30 mph, yield on every entry. Strips as in the Collector column of the SIG table. In town.

| Part | baseline | nacto | complete-streets | commonway | dutch |
|---|---|---|---|---|---|
| Inscribed diameter | 120 (S WS 80 to 150) | 100 (S 65 to 120; 90 to 120 with city bus) | 120 (T; S "under 200") | 120 (T pick; D smallest that fits) | 105 (S Memo, 16 m radius min) |
| Circulating width | 16 (S WS 14 to 19) | 16 (T) | 16 (T) | 16 (S WS) | 18 (T) |
| Entry / exit width | 17 (S WS 16 to 18) / 17 (T) | 15 (T) | 17 (T) | 17 / 17 | 13 (T) |
| Truck apron | 12, 3 in (S WI, WS) | 8 (T) | yes, mountable (S); 12 (T) | 12, 3 in, contrasting (D) | 5 (T) |
| Central island incl. apron (Dv) | 88 | 68 | 88 | 88, planted part 64 | 69, planted 59 |
| Splitter island | raised, about 100 long (S WI "typical"), cut-through 6 wide, 6 long min (S WI) | 6 wide min, 10 where possible (S) | ADA median island (S) | 100 long (S WI), 8 wide at crossing, 10 on main bike route (D) | 8 wide (S Flemish 2.5 m, Belgian), 60 long (T) |
| Entry radius | 65 (S FHWA-T: US single-lane 50 to 100) | 50 (T) | 65 (T) | 65 | 40 (T) |
| Exit radius | 100 (T) | 75 (T) | 100 (T) | 100 (T) | 50 (T) |
| Crosswalk, from circle edge to near side | 20 (S WS, MUTCD) | 20 (T) | 20 (T) | 24, behind the bike crossing (Dv) | 24 (Dv) |
| Crosswalk | 10 (T), flush | 10, flush (T) | 10+ ladder, perpendicular (S), raised (S "measures to slow") | 10 ladder, **raised** (D) | zebra 13 (T) |
| Raised table | none | none | crossing only | one table 14 to 38 from circle, 24 top, covering both crossings; bus/fire form (D) | plateau (T) |
| Buffer circle to walk or path | 3 (S WS) | 5 (T) | planted edge (S), 5 (T) | 16 planted (Dv from path position) | 16 (Dv) |
| Bikes | share the lane; no lane in circle (S MUTCD) | one-way 7 path around (S "protected lanes"; position T) | one-way 7 path around (T: guide defers to AASHTO) | one-way raised 7 path around (D) | one-way red 7 track around (S Memo) |
| Bike path: circle edge to path | none | 10 (T) | 10 (T) | 16 (S Dutch 16 to 20; D "about 20" to crossing) | 16 (S Memo max 5 to 6 m) |
| Sidewalk | 4 | 6 | 6 | 6, outside path with 3 planted gap (T) | 6 |
| Who yields | drivers on entry; at crosswalk per state law | entry yields; drivers yield to bikes (T) | entry yields; drivers yield at crossings (T) | entry yields; drivers yield to walkers and riders at the raised crossing (D) | entry yields; drivers yield to walkers and riders alike (S Memo) |
| Markings | yield line at circle (S MUTCD 3D.04, optional), one-way and yield signs (T) | same | same, high visibility | same, plus shark's teeth before bike crossing | shark's teeth at circle and crossing (T) |
| Lights | before each crosswalk (S WS 1320 lighting, notes) | T | pedestrian lighting (S) | a light 10+ before each crosswalk, each approach (D) | T |
| Parking clearance | T 20 | 20 | 20 (S) | 30 (D, 30 mph) | T |
| Entry speed | 15 to 25 (S WS) | | 15 or less (S) | | |

Commonway radii from center (Dv): apron 32 to 44; circulating 44 to 60; planting 60 to 76; path 76 to 83; gap 83 to 86; walk 86 to 92. Outer diameter about 184.

**What differs**
- baseline: flush crosswalks, 6 ft refuge, bikes in the lane.
- nacto: smaller circle and a protected path around it.
- complete-streets: adds ladder markings, raised crossings, planted edge, pedestrian lighting.
- commonway: 8 ft refuge, every leg raised, path 16 ft out with drivers yielding.
- dutch: tighter entries, small apron, red tracks, same priority rule for walking and biking.

**Crossing slice:** cut the **W leg at the crosswalk**, through the splitter. commonway: walk 6 | planting (Dv) | entry/exit lane 14 (T, between 17 at circle and 10 midblock) | refuge 8 | lane 14 | planting | walk 6. The bike path crosses beside it, so in a slice through the bike crossing the splitter carries it too.

---

## INT-TRB-02 Turbo-Roundabout

**Setting:** four legs, all Default Arterial, `art-def-01.ts`, two lanes each way, **suburban, 45 mph** (page: typical in Suburban). E-W is the major road. Over 25,000 vehicles a day.

**Versions left out:** nacto (its roundabout page doesn't cover turbos); complete-streets (no city or county guide covering turbos found; MoCoSG covers only multi-lane in general).

**Strips:** baseline: walk 6, strip 8, painted bike 5 + 2, lanes 11 + 11, median 22. commonway: walk 6, raised bike 7, strip 8, lanes 11 + 11, median 22. dutch: `art-def-01` Dutch side strips with two 9.8 lanes each way (Dv), median 9.8.

### Turbo block (all three versions; S ranges FHWA-T 7.1, picks T)

| Item | Value | Range |
|---|---|---|
| R1 central island (incl. apron) | 50 | 34 to 66 |
| R2 outer edge, inner lane | 67 | 52 to 82 |
| R3 inner edge, outer lane | 68 | 53 to 83 |
| R4 outer edge | 84 | 70 to 100 |
| Inner roadway / divider / outer roadway | 17 / 1 / 16 | 16 to 18 / 1 / 15 to 16.5 |
| Shift for R1 arcs (R3 - R1) | 18 (9 each way) | 17 to 19 |
| Shift for R2, R3, R4 arcs (R4 - R2) | 17 (8.5 each way) | 15 to 17 |
| Overall (2 × R4 + 17) | 185 | 155 to 215 |

**How to draw it**
1. Translation axis through the center, its right end turned 57.5° clockwise from east. It runs from the NNW (bearing 327.5°) to the SSE (147.5°).
2. Split all four circles on the axis. **East-north half:** centers move toward the NNW end (9 for R1; 8.5 for R2 to R4). **West-south half:** same distances toward the SSE end.
3. Result (Dv): driving counterclockwise, the inner lane (R1 to R2) lines up exactly with the outer lane (R3 to R4) of the next half. So at each end of the axis the inner lane becomes the outer lane and a new inner lane starts.
4. The new inner lane starts at a cut in the central island: NNW end faces the W entry, SSE end faces the E entry. Flat entry into the cut (S). The lane divider starts there, with a low drive-over nose (S).
5. The old outer lane at each axis end peels off tangentially: the NNW one into the W exit, the SSE one into the E exit.

### Lanes and arrows (Dv from the geometry; matches FHWA-T 3.1 on U-turns)

| Entry | Lane | Enters | Arrows | Path |
|---|---|---|---|---|
| W and E (major) | left | the new inner lane | left, through, U | becomes outer after half a turn; leaves at the through exit or the left exit, or is carried out as a U-turn |
| W and E | right | outer | through, right | may leave at the right exit, otherwise carried out to the through exit |
| N and S (minor) | left | inner | through, left | becomes outer at the axis; leaves at through exit, or is carried out to the left exit |
| N and S | right | outer | right | carried straight out to the right exit |

Minor entries cross two circulating lanes, major entries one. Exits: **E and W two lanes, N and S one lane** (the second is added again downstream, T). No divider openings elsewhere.

| Part | baseline | commonway | dutch |
|---|---|---|---|
| Lane divider, 1 wide (S) | raised, mountable; flush textured or double white line as alternative (S) | raised, low, sloped, lit; flat only with written reason (D) | raised, low, flat-sloped (S) |
| Central apron | about 12 (T) | 12, 3 in (D); planted radius 38 (Dv) | 16 (T) |
| Center sign | roundabout directional arrow facing each approach (S) | same | arrow board (T) |
| Approaches | radial, near right angle, little deflection, no flare (S) | same; median tapers from 22 to the splitter (T) | same |
| Entry radius | 45 (S 39 to 50) | 45 | 40 (S low end) |
| Exit radius | 60 (T) | 60 (T) | 50 (T) |
| Splitter at crossing | 8 (T) | 8, or 10 on a main bike route (D) | 10 (T) |
| Splitter length | 100 (T) | 100 (T), slowing features beyond (T) | 80 (T) |
| Crosswalk from circle | 20 min (S FHWA-T) | 20 (D), 10 ladder, **raised + flashing beacon (RRFB) + refuge**, no red light (D) | 20 (T) |
| Approach signs and arrows | lane-control signs and arrows well ahead (S need; 200 T) | same | same |
| Sidewalk | perimeter, planted buffer (S), 6 | 6 | T |
| Bikes | bike lanes end before the circle (S FHWA-T); ramp to the walk 75 to 150 before yield line, 4 wide (S WI, a roundabout figure) | **underpass** (D, default): one-way 7 paths under the legs, road raised about 6.5, headroom 10, structure at least 12 wide (S, GSW page table) | separate one-way red paths outside; each splitter has an offset (chicane) cut-through, two stages (S FHWA-T 7.5) |
| Street-level path option | none | choice in the viewer: one-way 7 path 16 from circle, crossing beside crosswalk on the same table, beacon and refuge (D) | this is the default |
| Who yields to bikes | n/a | underpass: no conflict. Street level: drivers yield (D) | riders yield (T; no Dutch turbo rule read) |
| Walkers | cross at street level, 2 lanes each way on E/W, state law | same place, drivers yield at the raised crossing | zebra (T) |

**What differs**
- baseline: the international turbo with state crossing practice, bikes off before the circle.
- commonway: raised crossing, beacon and refuge on all legs; bikes pass underneath.
- dutch: same block, separate paths that cross in two stages.

**Crossing slice:** cut the **W leg at the crosswalk**. commonway: walk 6 | planting (T) | two entry/exit lanes 22 | refuge 8 | two lanes 22 | planting | walk 6. With the underpass, show the paths below the raised road.

---

## Questions for Kevin

1. **Signal: how do heavy right turns get the separate bike phase?** A green bike light needs turning cars held.
   - a) A short right-turn pocket with its own arrow, taken from the planted strip and a little corner land. **Recommended** (drawn): meets the rule and keeps both through lanes, though the crossing grows 10 ft.
   - b) No pocket; a bike-and-walk phase with all cars stopped (longer cycle).
   - c) The outer lane becomes right-turn only (one through lane left).
2. **Protected Intersection, baseline:** the baseline street has no bike lane.
   - a) Add a 7 ft lane and 3 ft buffer, labelled "a state example, where a separated lane exists". **Recommended.**
   - b) Leave the baseline version out.
3. **Protected Intersection, Dutch:**
   - a) Leave it out. **Recommended:** no sourced Dutch geometry.
   - b) Draw it from Utrecht's signal rules with assumed dimensions, labelled typical.
4. **A 14 ft setback takes walking space at a corner with buildings.**
   - a) Cut the building corner back and keep the full sidewalk. **Recommended** (drawn): meets both rules, and the note can say it needs land at the corner.
   - b) Use 10 ft (allowed; Protected Intersection keeps about a 9 ft walk there, the Arterial only about 4).
   - c) Keep 14 ft and pinch the sidewalk to about 5 ft (Arterial: no room).

## Contradictions and gaps

- `decisions.md`, two lines dated 2026-12-29: one allows "a separate **or head-start** bike phase" above 2.5 right turns, the other requires a **separate** phase with no conflicting turns. The Signal page repeats both (row "Separate green for biking": summary "separate or head-start", detail "a separate phase"). The drawing uses the stricter one.
- Commonway has no stop-line distance for signals; 8 ft (NACTO) is drawn as typical.
- Not sourced: Dutch turbo yield rule at bike crossings; Dutch roundabout circulating width, apron and radii.
- Montgomery's Protected Intersection Review Checklist was not opened.
