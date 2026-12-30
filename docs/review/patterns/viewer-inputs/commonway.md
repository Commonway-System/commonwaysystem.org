# Commonway column: evidence for the widths drawn as typical (2026-12-30)

Every recommendation below is **PROPOSED**. Labels as in the brief. "Locked" means `docs/decisions.md`. Feet, metric original beside it where the source is metric. Sources are numbered at the end.

## ART-DEF-01 Default Arterial

| item | drawn now | recommended | label | source |
|---|---|---|---|---|
| Planting strip, Urban 35 | 6 ft | PROPOSED keep 6. Matches the locked path-to-road distance up to 35 mph (by analogy: that table is for greenways and paths) and the locked strip for large trees. Boston boulevards: 10 preferred, 5 min | DERIVED | locked; [S1] p23 |
| Planting strip, Suburban 45 | 8 ft | PROPOSED keep 8. Same analogy, 40 to 45 mph row. Whole side is 8+7+6 = 21 ft, above Florida's 14 ft minimum curbed border at 45 mph, Suburban | DERIVED | locked; [S2] Table 210.7.1 |
| Tree spacing | 30 ft | PROPOSED keep. New York: 20 to 30 ft trunk to trunk by species | SOURCED | [S3] |
| Light spacing | 60 ft, Urban only | PROPOSED keep 60 for walking-scale lights (Seattle, streets 50 ft wide or less). Road lights are a separate engineering design | SOURCED (city) | [S4] |
| Lights, Suburban | none: `trees: false` also drops the lights | PROPOSED draw lights without trees | finding | config |
| Tree to light | 15 ft | PROPOSED keep. Arlington, WA asks 15 ft. New York asks 25 (20 for small trees), so say cities differ | SOURCED | [S5], [S3] |
| Bus stop meeting the raised bike lane | not drawn | PROPOSED island behind the bike lane: 10 ft island + 5 ft bike lane (locked minimum beside an island) = 15 ft, taken from strip + lane. Suburban 8+7 = 15: fits. Urban 6+7 = 13: 2 ft short, so add 2 ft of right of way at the stop. Do not take it from the 8 ft clear walk. 8 ft island (13 ft, exact fit) is existing streets only | DERIVED | locked |
| Fire past a stopped car, one lane each way | 10 or 11 ft between median and strip | PROPOSED say the fire department must agree, or add a mountable median or edge so 14 ft is clear (San Francisco side lanes), or 20 ft where local code says so (locked). Not solved by the drawing | SUBSTITUTE, step 1 (side lane, not arterial lane) | [S6]; [S7] |

**Also:** light ahead of each crosswalk is locked (at least 10 ft ahead). Seattle also keeps pedestrian luminaires at least 10 ft from the crosswalk [S4]. Crosswalk 10 ft, 8 ft+ refuge: locked, met.
**Still missing:** whether lane widths include the gutter pan; snow storage; road light spacing.

## ART-OWS-06 One-Way Street

| item | drawn now | recommended | label | source |
|---|---|---|---|---|
| Planting strip | 6 ft | PROPOSED keep, as Default Arterial | DERIVED | locked; [S1] |
| Contraflow bike lane marking | label only | PROPOSED keep the raised lane (it counts as physical separation at 30 mph or less). Draw: bike symbol and arrow facing against the cars, green lane extensions through every intersection and busy driveway, no ONE WAY signs where turns are regulated (use turn prohibition signs with EXCEPT BICYCLES plaques, and the same plaque under DO NOT ENTER), stop or signal controls facing the rider, bike signal with detection, bicycle cross-traffic plaque under side-street STOP signs. Rider keeps to their own right: drawing already does | SOURCED, legal | [S8] 9E.08 |
| Tree, light spacing | 30, 60 ft | PROPOSED keep | SOURCED | [S3], [S4] |
| Bus stop | not drawn | PROPOSED island as above: 10 + 5 = 15 ft against 13 available, 2 ft short. Both bike lanes stay raised behind it | DERIVED | locked |
| Fire, one general lane | 10 ft between two raised strips | PROPOSED treat as unresolved: a stopped car blocks fire trucks. Options: mountable edge giving 14 ft clear (as Frontage Road), or written fire agreement. The bus-lane (21 ft) and two-lane (20 ft) versions meet 20 ft | SUBSTITUTE, step 1 | [S6], [S7] |
| Loading, accessible stops | none | PROPOSED say they go on side streets (locked: no parking on Arterials) | SOURCED, locked | decisions |

**Disagrees with the page:** nothing found. The one-lane version is marked preferred, yet it is the one with the fire question.
**Still missing:** signal timing and spacing; how the contraflow lane ends where the one-way section ends.

## LOC-MST-05 Main Street

| item | drawn now | recommended | label | source |
|---|---|---|---|---|
| Planted strip | 6 ft | PROPOSED keep (Boston Neighborhood Main: 6 preferred, 1.5 min). The page already cites it, so not "typical" | SOURCED | [S1] |
| Frontage zone | 2 ft; 6 with dining | PROPOSED keep both (Boston: 2 preferred, 0 min; 6 preferred for cafés) | SOURCED | [S1] |
| Detectable edge | 1 ft | PROPOSED keep. Minneapolis uses ribbed tactile edge plates 6 or 12 in wide between walk and raised bikeway; draw the 12 | SOURCED (city) | [S9] p2 |
| Parking stall length | 22 ft (44, 66 ft bays) | PROPOSED keep. Federal examples: 22 to 26 ft interior stall, 20 ft end stall | SOURCED | [S8b] Fig. 3B-23 |
| Loading bay length | 40 ft | PROPOSED keep. Denver: trucks run 20 to 50 ft, most zones 40. One measured box-truck delivery used 44 ft | SOURCED | [S10]; [S11] carried |
| How the truck fits | 8 ft wide | PROPOSED keep 8, and say the truck overhangs or the driver steps into the lane: the measured delivery needed 12 ft. Draw angled ends to the pocket and a ramp from truck to sidewalk through the planting. Where the site allows, put the bay at a driveway or corner end (Denver), still 20 ft clear of the crosswalk | SECONDARY | [S11], [S10] |
| Tree, light spacing | 30, 60 ft | PROPOSED keep. Tree to crosswalk and driveway clearances as locked and [S5] | SOURCED | [S3], [S4] |
| Accessible space | 13 x 24 ft | keep | SOURCED | page |
| Bus stop (22 ft version) | not drawn | PROPOSED draw as Local Transit, stop in lane, curb built out across the parking line | DERIVED | locked |

**Also:** fire: 20 ft roadway with 7 ft raised lanes beside it meets 20 ft clear [S7].
**Still missing:** taper length for an inset bay; midblock crossing position (the at-200 ft place is illustrative).

## LOC-YLD-07 Yield Street

| item | drawn now | recommended | label | source |
|---|---|---|---|---|
| Passing gap length (both curbs open) | 28 ft (100 to 128) | PROPOSED **change to 40 ft**. Queensland asks for a gap of two parking spaces, 12 m (39 ft), on a 5.5 m two-way street; it is a one-side-parking street, so a substitute. A second source sets 10 m (33 ft) minimum passing places. 28 ft barely takes a 19 ft car turning in | SUBSTITUTE, step 3 | [S12] p2; [S13] p102 |
| Gap spacing | at least every 300 ft | keep. FHWA pull-outs every 200 to 300 ft at 15 ft or narrower; Oregon: driveways usually give gaps, else mark no-parking places | SOURCED | [S14] p28; [S15] p17-18 |
| Fire in the gap | 26 ft clear | keep; exceeds 20 ft. FHWA asks openings 16 to 20 ft wide at the same spacing | SOURCED | [S14], [S7] |
| Parking lane | 7 ft | keep (inside Oregon's 28 = 7+14+7 and the locked 26) | SOURCED | [S15], locked |
| Planted strip, sidewalk | 6, 6 | keep (Default Local; 6 ft clear walk locked, 6 ft strip is the locked large-tree figure) | SOURCED, locked | decisions |
| Tree spacing | 30 ft | keep | SOURCED | [S3] |
| Lights | none drawn | PROPOSED draw them, about 60 ft | SOURCED (city) | [S4] |

**Still missing:** how a gap is marked without paint (kerb extension, hydrant, driveway, sign); refuse truck stops.

## LOC-BBG-12 Bicycle Boulevard

| item | drawn now | recommended | label | source |
|---|---|---|---|---|
| Gaps between posts | 5 ft | keep (locked). On 20 ft, three posts give gaps of about 4.6 to 5 ft depending on post size; show the middle and side posts removable | DERIVED | locked |
| Fire at the filter | posts removed | PROPOSED add: needs the fire department's written agreement. Without removable posts the block is two dead ends, and the model code asks for a turnaround on dead ends over 150 ft | SOURCED | [S7] D103 |
| Hump spacing and shape | 210 ft | keep (locked 200 to 250; smooth 3 in hump, 12 to 14 ft long) | SOURCED, locked | decisions |
| Strip, sidewalk, trees | 6, 6, 30 ft | keep as Yield Street | SOURCED | [S3] |
| Lights | none drawn | PROPOSED draw, with one at the posts | TYPICAL | |

**Still missing:** how close to a corner the filter should sit, and where a turning car goes.

## LOC-LTR-10 Local Transit

| item | drawn now | recommended | label | source |
|---|---|---|---|---|
| Strip, sidewalk | 6, 6 | keep | SOURCED, locked | decisions |
| Paved boarding depth | 12 ft (strip + walk) | keep. Exceeds the 8 x 5 ft door area and leaves 5 ft walking space behind a shelter's front area | DERIVED | page [13], locked |
| Paved stop length | 40 ft | keep for a 40 ft bus; 60 ft buses need longer. Trees: New York keeps them off curb edge within far-side stops and 8 ft back elsewhere | SOURCED / DERIVED | [S3] |
| Shelter | drawn | PROPOSED say locked trigger (20 boardings) | SOURCED, locked | decisions |
| Cushion positions | 30 and 240 ft | keep, 210 ft apart, clear of the stop | DERIVED | locked |
| Parking bays, bus bulb | none | PROPOSED where bays exist, build the curb out to the travel lane for the full 40 ft | DERIVED | page table |
| Tree spacing | 30 ft | keep | SOURCED | [S3] |

**Also:** fire: 22 ft clear meets 20 [S7].

## LOC-FSR-04 Frontage / Service Road

| item | drawn now | recommended | label | source |
|---|---|---|---|---|
| Strip separating it from the main road | 6 ft | PROPOSED **change to 10 ft** (6 planting + 4 walkable), San Francisco's preferred side median; keep 6 only as a stated minimum where width is short. 8 ft at least at a bus stop (PROWAG door area depth). Stop the main road's side of it from being a parking or loading place | SUBSTITUTE, step 1 (boulevard side median) | [S6] |
| Parking lane | 7 ft | keep | SOURCED (state) | [S15] |
| Drivable edge | 4 ft | keep: 10 + 4 = 14 ft clear. San Francisco counts the walkable median behind a mountable curb. With a 10 ft separation, its 4 ft walkable part can be this edge | SOURCED / DERIVED | [S6] |
| Planted strip by buildings | 6 ft | keep | SOURCED | [S1], locked |
| Sidewalk | 6 ft | keep if this is a Local street; 8 ft if it counts as part of the Urban Arterial (locked). See question 3 | SOURCED, locked | decisions |
| Contraflow cycling | stated, not drawn | Width passes: UK minimum with parking on one side 4.6 m (15.1 ft); drawn 7 + 10 = 17 ft (5.2 m), before the 4 ft edge. A contraflow lane may run without a marked lane at low speed (UK). The US manual describes only **marked** counter-flow lanes, at the edge, not between a car lane and parking, with a double yellow line or separation at 30 mph or less, EXCEPT BICYCLES plaques and no ONE WAY signs where turns are regulated. See question 1 | SOURCED | [S16] 7.3.5; [S8] 9E.08 |
| Tree, light spacing | 30, 60 ft | keep | SOURCED | [S3], [S4] |
| Driveway | 12 ft wide, 10 ft clear view | keep width; PROPOSED trees 10 ft from a home driveway, 15 ft from a business one | TYPICAL / SOURCED | [S5] |
| Right of way | 90 ft | 94 ft with a 10 ft separation; 96 with an 8 ft walk too | DERIVED | |

**Also:** corner 300 ft (130 min) locked, not drawn. 20 mph needs slowing features; none drawn: PROPOSED draw humps at 200 to 250 ft (locked spacing, applied by analogy), with the fire department's agreement.
**Disagrees with the page:** the page and drawing let bikes ride both ways in a shared one-way lane; the locked bike lane rule and the US manual leave no clear American form for that (question 1).
**Still missing:** the corner drawing; crash evidence for slow frontage lanes.

## Sources

Read for this file unless marked carried. PRIMARY unless noted.

1. [S1] City of Boston, Complete Streets Guidelines, "Preferred and Minimum Widths for Sidewalk Zones", 2013, p23. Precedent. https://www.boston.gov/sites/default/files/file/2020/09/Preferred%20and%20Minimum%20Widths%20for%20Sidewalk%20Zones.pdf
2. [S2] Florida DOT, FDOT Design Manual 210, January 1, 2026, Table 210.7.1. Legal (state). https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/roadway/fdm/2026/2026fdm210arterialscollectors.pdf
3. [S3] NYC Parks, Street Tree Planting Standards for New York City, 2026, pp. 3-5. Precedent. https://www.nycgovparks.org/pagefiles/217/NYCP26245-Tree-Planting-Standards-04__6a63c0684bc8e.pdf
4. [S4] City of Seattle, Streets Illustrated, 3.6 Street and Pedestrian Lighting (read through a page reader). Precedent. https://streetsillustrated.seattle.gov/design-standards/lighting/
5. [S5] City of Arlington, Washington, street tree standard, p1. Precedent. https://www.arlingtonwa.gov/DocumentCenter/View/340
6. [S6] San Francisco Better Streets, "Multi-way Boulevards". Precedent (city guide). https://sfbetterstreets.org/design-guidelines/street-types/multi-way-boulevards/
7. [S7] City of Seattle, 2021 Seattle Fire Code, Appendix D (with model code notes), D103. Legal. https://seattle.gov/documents/Departments/SDCI/Codes/SeattleFireCode/2021SFCAppendixD.pdf
8. [S8] FHWA, MUTCD 11th Edition, December 2023, Part 9, 9E.08, pp. 1098-1101. Legal. https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part9.pdf
9. [S8b] Same, Part 3, 3B.27 and Figure 3B-23. Legal. https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part3.pdf
10. [S9] City of Minneapolis, Tactile Edge Evaluation, final, p2. Evidence (city). https://www.minneapolismn.gov/media/-www-content-assets/documents/Tactile-Edge-Evaluation---Final.pdf
11. [S10] City of Denver, "Commercial Loading", p28. Precedent. https://denvergov.org/files/assets/public/v/2/doti/documents/programsservices/parking/commercial-loading-design-considerations.pdf
12. [S11] McCormack et al., PacTrans, 2020, PDF p73. Evidence, carried from `notes/LOC-MST-05.md`, SECONDARY here (host blocked). https://rosap.ntl.bts.gov/view/dot/55776/dot_55776_DS1.pdf
13. [S12] Economic Development Queensland, Practice note 11, Parking analysis plans, p2. Precedent. https://www.edq.qld.gov.au/wp-content/uploads/2025/11/practice-note-11-parking-analysis.pdf
14. [S13] Street Design Manual: Walkable Neighbourhoods, p102 (publisher and date not confirmed: check before citing). Precedent. https://dsdmipprd.blob.core.windows.net/general/street-design-manual.pdf
15. [S14] FHWA, Small Town and Rural Multimodal Networks, 2016, p28 of the PDF. Precedent. https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf
16. [S15] Oregon, Neighborhood Street Design Guidelines, 2000, pp. 17-18. Precedent (state). https://www.oregon.gov/lcd/Publications/NeighborhoodStreetDesign_2000.pdf
17. [S16] UK Department for Transport, LTN 1/20, July 2020, 6.4.21-23 and 7.3.4-5. Precedent (national guidance). https://assets.publishing.service.gov.uk/media/5ffa1f96d3bf7f65d9e35825/cycle-infrastructure-design-ltn-1-20.pdf

## Kevin's answers (2026-12-30)

Now in `docs/decisions.md`: (1) Frontage Road biking against the cars: share the lane with signs up to 1,000 vehicles a day at a real 20 mph, a protected lane above that. (2) One-lane Arterials and One-Way Streets: a 3 to 4 ft drivable edge, 14 ft clear. (3) The Frontage Road sidewalk follows the Arterial rule. (4) The Frontage separation stays 6 ft of planting plus the 4 ft edge, which together are San Francisco's 10 ft; the 10 ft plus 4 recommended below misread it. (5) Urban bus stops take 2 ft from the median. Also: a One-Way Street is 20 mph on the busiest Urban and Core streets.

## Questions for Kevin

1. Frontage Road contraflow: a shared lane with signs, or a marked lane? A painted lane breaks the locked painted-lane rule, and unmarked contraflow has no US manual form. **Recommend** a shared lane with signs, stated as needing state and city approval, as a written exception for 20 mph access lanes.
2. One 10 or 11 ft arterial lane between curbs (One-Way, and Default beside the median): how do fire trucks pass? **Recommend** a mountable edge giving 14 ft clear, with fire department agreement, and draw it.
3. Is the frontage road's sidewalk Local (6 ft) or Arterial (8 ft)? **Recommend** 8 ft in Urban places: it is the arterial's building-side sidewalk.
4. Frontage separation 6 or 10 ft? **Recommend** 10, with 6 as the written minimum.
5. Urban Arterial bus stops are 2 ft short of a 10 ft island. **Recommend** widening the right of way at stops, not shrinking the walk or the island.
