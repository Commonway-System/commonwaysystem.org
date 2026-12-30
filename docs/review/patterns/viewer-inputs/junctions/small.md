# Intersection drawings, group `small` (2026-12-30)

Patterns: INT-UNC-07, INT-SYD-05, INT-AWS-04, INT-CSJ-06.

**Conventions.** Plan is north up. Distances are in ft. **"Back"** = distance up a leg from the crossed street's curb line (extended straight through the corner). **R** = corner curb radius. Strip lists run west to east (N-S streets) or north to south (E-W streets). Labels: S = SOURCED, D = DECISION, Der = DERIVED, T = TYPICAL.

**Source keys** (web keys opened 2026-12-30; page refs are the pattern page's own)
- [NJ] N.J.A.C. 5:21-4.19, PDF p. 105, curb radii: residential access 25, minor collector 30. https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_21.pdf (a state example)
- [RCW] Washington RCW 46.61.570: no parking within 20 ft of a crosswalk, or 30 ft on the approach to a stop or yield sign. https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.570 (a state example)
- [MPLS] City of Minneapolis, *Street Design Guide*, https://sdg.minneapolismn.gov/design-guidance-intersections-<page>.html. Pages: `curb-return-radii` (smallest practical; no number), `parking-and-intersection-visibility` (20 ft of a crosswalk; 30 ft of a stop sign, 18 with a 6 ft curb extension), `pedestrian-crossings-marked-crosswalks` (bars 1 to 2 ft wide, 1 to 3 ft apart), `pedestrian-crossings-advanced-stop-bars` (typically 10 ft before), `traffic-circles` (with YIELD signs), `pedestrian-crossings-raised-pedestrian-and-bicycle-crossings` and its Figure 3.7D.4 (`images/3.7D.4_Raised_Crossing_Updated.jpg`)
- [GOW] CROW GOW30 guide (Amersfoort copy, page 6 ref 5 of INT-SYD-05), PDF p. 22 table 3 and notes, p. 23 Figures 3 to 5

**Streets.** Local legs: `loc-def-01.ts`, same version. Collector legs: `col-def-01.ts` (defaults: no parking, one-way bike lanes; Commonway next to the sidewalk). Exception: the Dutch Collector leg in INT-SYD-05 and INT-CSJ-06 is `col-dth-07.ts` `dutch`, because both Dutch rules are about a **30 km/h** main street and `col-def-01` `dutch` is 50 km/h.

| Version | Local strips (curb to curb) | Collector strips (curb to curb) |
|---|---|---|
| baseline | 4 walk, 7 plant, 7 park, 21 road, 7 plant, 4 walk (28) | 4, 12, 12, 4 (24) |
| nacto | 6, 4, 7 park, 16, 7 park, 4, 6 (30) | 6 walk, 7 bike, 2 posts, 10, 10, 2 posts, 7 bike, 6 (38) |
| complete-streets | 6, 6.5, 7 park, 16, 7 park, 6.5, 6 (30) | 6, 4 plant, 7, 2, 10, 10, 2, 7, 4, 6 (38) |
| commonway | 6 walk, 6 plant, 20, 6, 6 (20) | 6 walk, 7 raised bike, 4 plant, 10, 10, 4, 7, 6 (20) |
| dutch | 6.6 walk, 16.4 brick, 6.6 walk (16.4) | col-dth-07: 10 walk, 8.2 red track, 4 plant, 21.3 brick, 4, 8.2, 10 (21.3) |

**All US versions:** curb ramp and 24 in detectable warning at each end of each crossing, marked or not (S, PROWAG R305, `notes/ELM-DWS-10.md`). Commonway: one straight ramp per crosswalk, lined up with it (D). Hump and raised crosswalk in the Local configs are midblock: keep them off these corner drawings.

---

## INT-UNC-07 Uncontrolled

**Setting:** four legs, two Default Local streets. Posted: baseline 25 (NJ); nacto, complete-streets, commonway 20; dutch 30 km/h. No signs, no stop lines. Baseline parking is on the west side of the N-S street and north side of the E-W street (T).

| Part | baseline | nacto | complete-streets (Minneapolis) | commonway | dutch |
|---|---|---|---|---|---|
| Control | none (S MUTCD 2B.09, ref 2) | none, with a small traffic circle (S ref 3) | none | none; about 150 vehicles a day or fewer (D) | none; give way to the right (S refs 5, 7) |
| Lanes at corner | 21 two-way, no line | 16 two-way around circle | 16 two-way | 20 two-way | 16.4 brick, runs through |
| R | 25 (S [NJ]) | 10 (S NACTO range 10 to 15) | 10 (T; "smallest practical" S [MPLS]) | 8 (D range 5 to 10) | 10 (T) |
| Crosswalks | unmarked | marked at the corners, ladder, 6 wide, 2 to 8 back (S digest "mark crosswalks"; size T; corners D) | unmarked | unmarked: a condition of this control (D) | none |
| Circle | none | about 21 across (Der: 15 clear from corner curb to circle, S NACTO), planted, low sloped curb (T) | none | none | none |
| Bike | shares road | same | same | same | same |
| Sidewalk | 4, set back 7 | 6, set back 4 | 6, set back 6.5 | 6, set back 6 | 6.6, at the roadway |
| Parking clearance | ends 20 back from the crosswalk (S [RCW]) | 20 to 25 (S ref 9) | 20 from crosswalk (S [MPLS]) | 20 from crossing (D); no parking drawn | none drawn |
| Sight / planting | clear triangle, legs 115 back along each street (S ref 8, NY, 25 mph) | trees 5 from corner (S) | trees as config (T) | trees 5 from corner; other plants within 30 under 2 tall (D) | no trees |
| Signs, lights | none; one corner street light (T) | none | none | none; corner light (T) | none; light on sidewalk (T) |

- **nacto:** adds the circle and marked crosswalks; tighter corner. Note: MUTCD 2B.09 lists "no marked crosswalks" among its factors, so label this a NACTO layout, not the federal one.
- **complete-streets:** plain corner. Minneapolis would normally put a traffic circle here *with yield signs*, which is a different control, so it is not drawn (say so in the description).
- **commonway:** narrowest US roadway, tight corner, no paint, no parking on the road.
- **dutch:** one brick surface, no markings; the priority rule is law, not a sign.

**Crossing slice:** west leg, on the crosswalk line (6 to 12 back in commonway). Strips = the Local row above, walk to walk; roadway at road level, ramps at both curbs.

---

## INT-SYD-05 Stop / Yield

**Setting:** four legs. N-S keeps moving; **E and W legs stop** (commonway: the next corner along stops N-S, alternating, D). Two Default Local streets, **except dutch**: N-S is a 30 km/h main street (col-dth-07), E and W are Local, and they yield. Posted as in UNC-07; dutch 30 km/h.

| Part | baseline | nacto | complete-streets (Minneapolis) | commonway | dutch |
|---|---|---|---|---|---|
| Control | STOP, E and W (S MUTCD 2B.11) | STOP, E and W | STOP, E and W | STOP, E and W (D) | yield, E and W (S ref 5) |
| R | 25 (S [NJ]) | 10 (S range) | 10 (T) | 8 (D range) | 13, flared mouth (T, shape S [GOW] Fig. 3) |
| Crosswalks | unmarked | E and W: **raised**, ladder, 10 wide, 2 to 12 back, ramps 6 long (S ref 9 raised; sizes T; ramp Der 7 to 8%, ref in CSJ). N-S unmarked | unmarked | E and W: ladder 10 wide, 4 to 14 back, flat (D markings and width; see Q2). N-S unmarked | none |
| Stop / yield line | stop line 15 back, 4 before the unmarked crosswalk at 7 to 11 (S MUTCD 3B.19; position Der) | stop bar 20 back, 8 before crosswalk (S NACTO digest) | none drawn (stop bars go with marked crosswalks, S [MPLS]) | stop line 18 back, 4 before crosswalk (S 3B.19) | shark teeth at the mouth of each side leg (S [GOW] p. 22 note 2) |
| Sign | STOP 30 x 30, near right, at the line, at most 50 back (S 2B.18, Table 2B-1) | same | same | same | give-way sign B6, near right (S [GOW]) |
| Curb shape | plain | curb extensions on E and W, parking lane replaced, mouth 16 to 18 (S ref 9; width T) | plain: guide excepts Urban Neighborhood streets from extensions | plain | raised junction table in a different paving or color across the main street and mouths (S [GOW] Fig. 3, ref 5) |
| Parking clearance | 30 from stop sign (S [RCW]); N-S 20 from crosswalk | 20 to 25 (S ref 7) | E, W: 30 from stop sign; N-S: 20 from crosswalk (S [MPLS]) | 20 (D) | none drawn |
| Bike | shares | shares | shares | shares | main street: red one-way tracks run through with priority; plant strip widens 4 to 6.6 at the junction (Der from 6.6 to 16.4 setback, `sources/dutch.md`) |
| Sidewalk | 4 | 6 | 6 | 6 | 6.6 local, 10 main |
| Lights | corner light (T) | same | same | same | same |

- **nacto:** turns the two stopped legs into a gateway: curb extensions, raised crosswalks, tight corners, stop bar farther back.
- **complete-streets:** like baseline but tight corners, Minneapolis parking distances, no paint.
- **commonway:** 20 ft road, marked crossings on the stopped legs, stop line behind them.
- **dutch:** no stop: the side street yields onto a raised colored table; the main street and its bike tracks carry on.

**Crossing slice:** west leg through its crosswalk. baseline 28 road; nacto 16 to 18 between extensions, raised to sidewalk level; complete-streets 30 with ramps; commonway 6, 6, 20, 6, 6 with ladder; dutch: cut the **south main leg** just outside the table (col-dth-07 strips, strip widened to 6.6).

---

## INT-AWS-04 All-Way Stop

**Setting:** four legs, **two Default Collector streets**, one lane each way, similar traffic. Why: the federal test is 300 + 200 an hour for 8 hours (S ref 1), more than a Local street's 2,000 a day allows, and no all-way stops to slow Local corners (D). Posted 30. **Dutch left out:** no Dutch source describes stopping every approach (page ref 5, 6).

Every leg is the same.

| Part | baseline | nacto | complete-streets (Minneapolis) | commonway |
|---|---|---|---|---|
| Control | STOP + ALL WAY plaque, all 4 (S MUTCD 2B.04) | same | same | same (D: only an existing one that works, or a step to a roundabout) |
| Lanes | one 12 each way | one 10 each way | one 10 each way | one 10 each way |
| R | 30 (S [NJ]) | 10 (S range) | 10 (T) | 10 (D) |
| Surface | flat | **whole junction raised to sidewalk level** (S NACTO, where a stop stays on a bikeway, `notes/INT-AWS-04.md`), ramps 6 long (Der) | flat | flat |
| Crosswalks | two lines, 6 wide (D: federal minimum), 10 to 16 back (Der/T: set back so the 30 ft curve doesn't stretch it past about 35 long) | ladder 10 wide, 0 to 10 back (size T) | bars 1 to 2 wide, 10 wide, 2 to 12 back (S bars [MPLS]; size T) | ladder 10 wide, 11 to 21 back, behind the bike crossing (D; position Der) |
| Stop line | 20 back (4 before crosswalk, S 3B.19) | 18 back (8 before, S NACTO) | 22 back (10 before, S [MPLS]; typical there, at signals and midblock) | 25 back (4 before, S 3B.19) |
| Sign | near right, at line, 30 x 30, bottom 7 up (S 2A.15, 2B.18) | same | same | same |
| Bike | none | street-level lane + 2 ft buffer to the stop bar; dotted green crossing through the raised junction (markings T) | same as nacto, flat | raised lane behind 4 planting; crossing marked green with bike symbol, 4 to 11 back of the crossed road, the 7 ft lane carried straight over (D green; Der position) |
| Sidewalk | 4 | 6 | 6 | 6 |
| Parking clearance | 30 from stop sign (S [RCW]); none drawn | 20 to 50 (S ref 7) | 30 from stop sign (S [MPLS]) | 30 (D, 26 to 35 mph) |
| Islands, signals | none | none | none | none |

- **nacto:** adds bike lanes, narrow lanes, tight corners, a raised junction and a farther-back stop bar.
- **complete-streets:** same street flat, planting strips, Minneapolis crosswalk bars and 10 ft stop bar.
- **commonway:** bikes move behind the planting and get their own marked crossing; crosswalk and stop line sit farther back.

**Crossing slice:** south leg through its crosswalk: the Collector row above, walk to walk (commonway: cut at 16 back; 6, 7, 4, 10, 10, 4, 7, 6). nacto: roadway shown raised flush with the walks.

---

## INT-CSJ-06 Continuous Sidewalk / Raised Junction

**Setting:** T. N-S is the main street (Default Collector), **west leg** a quiet Local street (about 1,000 a day or fewer, one lane each way, 20 mph; D). No east leg: the main street's east side runs straight past. Everything below is at the west mouth. Main 30, side 20 (baseline 25). dutch: main col-dth-07, both 30 km/h.

| Part | baseline (Washington raised crosswalk, state example) | nacto | complete-streets (Minneapolis raised crossing) | commonway | dutch (exit construction) |
|---|---|---|---|---|---|
| Form | raised marked crosswalk; road still reads as road (S ref 1) | raised crossing with curb extensions (S ref 2) | raised crossing with hump (S [MPLS] Fig. 3.7D.4) | **continuous sidewalk**: walk's own surface and level (D) | **continuous sidewalk** (S [GOW] Fig. 5) |
| Control | STOP on side leg (S 2B.11: lower-class road meets higher; applying it here is T) | yield to people on crossing and track (markings T) | hump markings and BUMP sign on the side leg (S Fig.) | yield triangles before the crossing and sign per state law (D) | none; turning in or out yields to everyone (S ref 8) |
| R / mouth | R 25 (S [NJ]); 28 road | R 10; mouth 16 (S tight; width T) | R 10 (T); mouth about 20 with extensions (T from Fig.) | R 10 (D); mouth 20 | mouth 16.4 (config); sloped entrance blocks, no curb radius at the road edge (T) |
| Crossing position, from the main curb | starts 6+ back so the ramp stays out of main lanes (S ref 1) | at the walk, 4 to 14 (T) | covers walk and bike crossing plus 1 each side (S Fig.) | bike 6.5 to 13.5, walk 13.5 to 19.5 (Der, see Q1) | track 6.6 to 14.8, walk 14.8 to 24.8 (Der) |
| Ramps for drivers | 6+ long, 4 to 8.3%, parabolic, both sides of table (S ref 1) | 7 to 8% (S ref 5), about 6 long (Der) | rise 3 to 6 in (S Fig.); 6 long (T) | 3 long at the main road edge (S ref 6, 35 in blocks); same short ramp on the side-street face (T) | 35 in (2.9) blocks in line with the main curb (S ref 6) |
| Crosswalk marking | two lines or ladder, 6 wide, marked (S ref 1; width D minimum) | ladder (T) | continental bars (S Fig.) | **none**: sidewalk paving | none |
| Warnings | both ends (S ref 1) | both ends (S ref 10) | both sidewalk edges (S) | both edges of the driven strip, across the 6 walk, 24 in (D) | none (not researched) |
| Bike | none | lane ramps up and crosses raised with priority (S ref 2), green (T) | lane ramps up onto the table, green blocks, detectable edge beside walk (S Fig.) | raised lane crosses at its own level, green with symbol, plant strip widened 4 to 6.5 (D setback; Der) | red track runs through, priority; strip widened 4 to 6.6 (Der) |
| Sidewalk | 4, bends to the crosswalk | 6 | 6 | 6, unbroken | 10, unbroken |
| Parking clearance | side: 30 from stop sign (S [RCW]) | 20 to 25 | 20 from crosswalk (S [MPLS]) | 30 along main, 20 on side (D) | none drawn |
| Lights | corner light (T) | same | same | same | same |

Main street median, signals, refuge islands, aprons: none in any version. No crossing of the main street is drawn: it needs its own treatment (page INT-SYD-05).

- **nacto:** raises the crossing to sidewalk height, tightens the corners, narrows the mouth and carries the bike lane across with priority.
- **complete-streets:** a wider table holding walk and bike crossing, hump markings, a sign, green blocks. Figure shows a sidewalk-level bike lane, so ramp the config's street-level lane up before the mouth.
- **commonway:** the sidewalk never changes; drivers climb over it; no crosswalk paint.
- **dutch:** same idea, with precast entrance blocks, wider walk, red track, and priority set by law.

**Crossing slice:** cut the west leg along the walk's centerline (commonway 16.5 back). Local row above: walks, planting, and the mouth between (baseline 28, nacto 16, complete-streets 20, commonway 20, dutch 16.4), the mouth surface raised flush with the walks; nacto, complete-streets and baseline show road paving on it, commonway and dutch show sidewalk paving.

---

## Questions for Kevin

1. **INT-CSJ-06, Commonway bike setback.** The page and decision say the bike lane crosses 6.5 to 16.5 ft back from the car lanes; the Default Collector drawing has a 4 ft planted strip.
   a) Bend the lane and walk back at the side street, strip 4 to 6.5 ft over a 20 ft taper (**recommended**, and drawn above; the planted-strip decision already says the wider setback wins).
   b) Widen the strip to 6.5 ft along the whole Collector in this drawing.
   c) Keep 4 ft straight (breaks the decision).
2. **INT-SYD-05, Commonway crosswalks on two Local streets.** No decision says which get painted.
   a) Ladder crosswalks on the two stopped legs only (**recommended**, drawn above).
   b) All four legs.
   c) None.
3. **INT-SYD-05, Dutch setting.** Two Dutch Local streets don't use a yield or stop; they give way to the right.
   a) Draw the Dutch version on a 30 km/h main street and say so (**recommended**).
   b) Leave the Dutch version out.

## Live-page problem found

INT-SYD-05, "Where a yield sign fits", Dutch cell and ref 5: calls side-street yield signs at a 30 km/h main street "a standard form". The same guide, PDF p. 23, says using sign B6 there needs a change to the national sign rules (BABW) unless there is a separate bus lane, cycle track, moped track or a main bike route, and recommends that change. Suggest adding that condition. (The drawing's main street has separate tracks, so it qualifies.)
