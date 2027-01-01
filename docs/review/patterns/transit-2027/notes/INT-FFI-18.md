# INT-FFI-18 Freeway-to-Freeway Interchange

## Figures
- 20 acres per quadrant (80 in all); loops 800 to 1,200 veh/h; weaving near 1,000 veh/h; 1,000 ft minimum weaving length on new cloverleafs; full cloverleaf with collector roads is the minimum; rural volumes rarely justify direct ramps in all corners; no left exits: SCDOT RDM ch. 10, pp. 10.2-9 to 10.2-20.
- Cloverleaf usually not preferred between freeways; turbine has 2 or 3 levels; three-leg shapes hard to extend; direct connectors slightly less land: TxDOT RDM pp. 14-84, 15-5 to 15-15.
- Cloverleaf with collector roads usually cheapest; two loops and two flyovers removes weaving: Caltrans HDM Index 502.3, pp. 500-8 to 500-10.
- Short weaving: NOA 2007, PDF p. 58. Lost islands, 10 to 30 years: DHV/Rijkswaterstaat 2002, PDF p. 4.
- 11 acres: DC study, PDF p. 5. Hoevelaken: summary 2018, PDF pp. 9 to 11, 20; project page says paused.
- 15.5 and 1.75 acres: Ontario Construction News, December 2, 2021. 1961 bridges, regular intersections, cycling on major streets: City of Toronto report, December 18, 2020, p. 1.
- Dallas diamond, six lanes, spring 2025: TxDOT overview page.
- 39%, severity similar, directional takes most land: VTRC 99-R15, PDF pp. 7 to 11.
- 19 bridges, two levels: NCDOT/Lane 2014, PDF pp. 16, 18. $92.2 million, $30 million less, more land: ENR 2012 (it says 18 bridges; the later NCDOT count is used).
- 0.67, 0.69, 0.83, 0.85, 1.91; +56% (55.8, not significant): FHWA 1992 vol. IV, Tables 5 and 8. Table 5 prints "Loops with Coll-Dist Roads" twice; adding up Table 4A and 4B gives 0.78 on and 0.88 off for loops WITHOUT, which matches the 0.83 row, so that row is mislabeled.
- Urban free-flow loops below diamonds: FHWA-RD-97-106 ch. 5.
- 14 ft, 10 ft, 330 ft: docs/decisions.md.

## Not read in full / not confirmed
- Land and bridge counts other than SCDOT's 80 acres: this publication's own, from the schematics below.
- Dallas completion not confirmed. Rijkswaterstaat's 2019 guideline (ROA) not read; the 2007 one doesn't compare interchange shapes, so the Dutch shapes come from TU Delft slides.
- No study comparing turbine and stack, or before and after a cloverleaf conversion. The 1965 California and 1960s federal studies were read only through FHWA's summaries.
- WSDOT 1360 was read (agrees with the others) but isn't cited. AASHTO Green Book and ITE handbook not read.
- No source found on wildlife inside interchange loops; those lines are judgment.

## Calls for Kevin
- Two ratings, like the freeway pages: Recommended between cities, Situational / Discouraged in cities.
- Order: turbine, stack, two loops with two flyovers, cloverleaf with collector roads; directional T before trumpet. Reason: no weaving and no tight loops first, then low height. Against: a turbine takes the most land, and the crash evidence is old and mixed.
- No new cloverleaf without collector roads.
- No street-level crossing of a free-flowing ramp; streets and paths keep their line; new paths cross beside the interchange where they can.
- In a city: remove, shrink, then open up; no added lanes or ramps.
- Toronto is a real removal but of a city-street interchange, not two freeways. Said on the page.
- Partial cloverleaf (on INT-GSI-10): not on the city list; outside town only, and with right-angle ramps.

## Drawing inputs
**Views:** plan only, one shape at a time, all at one scale so the land each takes can be compared. Open on the turbine.
**Versions:** `commonway` beside `baseline` ("Typical US": a cloverleaf without collector roads, no path through, empty loops). `dutch`: none with dimensions; leave out.
**Facets in commonway:** four ways: turbine, stack, two loops and two flyovers, cloverleaf with collector roads. Three ways: directional T, trumpet.
**Always in commonway:** one street with sidewalks and one path running straight through under every road, one stream in open water, woods or meadow inside the ramps.

**Coordinates.** Feet, origin where the freeway center lines cross, x east, y south. Freeway A north-south, B east-west. Ramp points are center lines, in driving order; smooth them into curves. Every point list is TYPICAL (this publication's own), checked by plotting. Topology (which ramp goes where) is SOURCED: cloverleaf and stack, Caltrans Figure 502.3; turbine, TxDOT Figure 15-20; trumpet and T, SCDOT Figure 10.2-J.
**Typical sizes:** freeway 120 ft wide in all (two 12 ft lanes each way, 10 to 12 ft shoulders, median with a barrier); ramps one 16 ft lane with 4 and 8 ft shoulders; 25 ft from one level to the next. Caltrans freeway connectors (sourced): 5 ft left and 10 ft right shoulders, 50 mph for direct ramps, 6% steepest grade. Loop radius 150 to 200 ft (sourced, Caltrans p. 500-36); 200 is drawn.
**Footprint** is everything inside the outer edge of the ramps.

### Cloverleaf (baseline)
2 levels: A over B, one bridge. 76 acres as drawn (typical; SCDOT's 80 is sourced). Weaving stretch between loops about 560 ft (typical), on the freeway. The other three approaches are the same paths turned a quarter turn at a time: `[x, y]` becomes `[-y, x]` (NB to EB to SB to WB).
- `NBtoEB_right`: `[[60, 1350], [100, 1120], [230, 860], [400, 670], [540, 540], [670, 400], [860, 230], [1120, 100], [1350, 60]]`
- `NBtoWB_left`: `[[80, 0], [80, -280], [95, -357], [139, -421], [203, -465], [280, -480], [357, -465], [421, -421], [465, -357], [480, -280], [465, -203], [421, -139], [357, -95], [280, -80], [0, -80]]`

### Cloverleaf with collector roads
As above. A, with its two collector roads, passes over B and its two: one wide bridge, or three side by side. 90 acres (typical). Loops join the collector road, never the freeway.
- `NBtoEB_right`: `[[60, 1500], [130, 1230], [270, 930], [440, 720], [580, 580], [720, 440], [930, 270], [1230, 130], [1500, 60]]`
- `NBtoWB_left`: `[[110, 0], [110, -310], [125, -387], [169, -451], [233, -495], [310, -510], [387, -495], [451, -451], [495, -387], [510, -310], [495, -233], [451, -169], [387, -125], [310, -110], [0, -110]]`
- `CD_NB`: `[[60, 1250], [110, 1050], [110, -1050], [60, -1250]]`

### Two loops and two flyovers
Use the cloverleaf's four right-turn ramps, its NB to WB loop (northeast) and SB to EB loop (southwest). EB to NB and WB to SB use the stack's left ramps, over both freeways. 3 levels: B, A, flyovers. Topology sourced (Caltrans Type F-3); which pair gets the loops is typical. Footprint not computed; about the cloverleaf's.

### Stack
4 levels from the ground: B, A, the pair NB to WB and SB to EB, then the pair EB to NB and WB to SB. The ramps in a pair never cross. Five crossing points: the center, and (398, 0), (-398, 0), (0, 398), (0, -398). 86 acres (typical). Left ramps have a 900 ft radius (typical).
- `NBtoEB_right`: `[[60, 1700], [130, 1400], [170, 1170], [204, 911], [304, 670], [463, 463], [670, 304], [911, 204], [1170, 170], [1400, 130], [1700, 60]]`
- `NBtoWB_left`: `[[60, 1700], [100, 1300], [100, 800], [83, 624], [31, 456], [-52, 300], [-164, 164], [-300, 52], [-456, -31], [-624, -83], [-800, -100], [-1300, -100], [-1700, -60]]`

### Turbine
2 levels. A is over B at the center. Each left ramp goes OVER B and UNDER A, so it dips or climbs between them. Where two left ramps cross, the one on top is listed below. 17 crossings in all: 1 freeway over freeway, 8 ramp with freeway, 8 ramp with ramp. 182 acres (typical; tighter curves give less). The level pattern is this publication's own working.
NB to WB crosses B at (594, 0), then A at (0, -512).
Ramp crossings, with the ramp on top first:
- EB to NB over NB to WB at (431, -381); EB to NB over SB to EB at (381, 431)
- WB to SB over NB to WB at (-381, -431); WB to SB over SB to EB at (-431, 381)
- NB to WB over SB to EB at (564, 362); SB to EB over NB to WB at (-564, -362)
- WB to SB over EB to NB at (-362, 564); EB to NB over WB to SB at (362, -564)
- `NBtoEB_right`: `[[60, 2100], [150, 1800], [420, 1350], [800, 1000], [1000, 800], [1350, 420], [1800, 150], [2100, 60]]`
- `NBtoWB_left`: `[[60, 2100], [130, 1700], [330, 1150], [520, 620], [600, 150], [590, -90], [500, -330], [310, -470], [60, -520], [-250, -480], [-650, -330], [-1150, -170], [-1700, -80], [-2100, -60]]`

### Trumpet
B runs through; the stem comes from the south and is a two-way road (30 ft each side of x = 0). 2 levels: the stem goes over B on one bridge. 44 acres (typical).
- `NBtoWB_loop`: `[[30, 500], [30, 0], [30, -280], [45, -357], [89, -421], [153, -465], [230, -480], [307, -465], [371, -421], [415, -357], [430, -280], [415, -203], [371, -139], [307, -95], [230, -80], [60, -60], [-200, -60]]`
- `WBtoSB_semidirect`: `[[1400, -60], [1000, -140], [700, -330], [520, -520], [380, -600], [230, -620], [80, -590], [-10, -500], [-30, -380], [-30, 0], [-30, 500]]`
- `EBtoSB_right`: `[[-1100, 60], [-700, 130], [-400, 300], [-200, 550], [-90, 850], [-60, 1100]]`
- `NBtoEB_right`: `[[60, 1100], [90, 850], [200, 550], [400, 300], [700, 130], [1100, 60]]`

### Directional T
3 levels from the ground: B, WB to SB, NB to WB. Three crossings: (398, 0), (-398, 0), and ramp over ramp at (0, 398). 51 acres (typical). The stem's two sides split about 1,300 ft south of B, so no stem is drawn north of that.
- `NBtoWB_left`: `[[60, 1700], [100, 1300], [100, 800], [83, 624], [31, 456], [-52, 300], [-164, 164], [-300, 52], [-456, -31], [-624, -83], [-800, -100], [-1300, -100], [-1700, -60]]`
- `WBtoSB_left`: `[[1700, -60], [1300, -100], [800, -100], [624, -83], [456, -31], [300, 52], [164, 164], [52, 300], [-31, 456], [-83, 624], [-100, 800], [-100, 1300], [-60, 1700]]`
- `EBtoSB_right`: `[[-1500, 60], [-1000, 130], [-600, 330], [-330, 600], [-170, 1000], [-60, 1500]]`
- `NBtoEB_right`: `[[60, 1500], [170, 1000], [330, 600], [600, 330], [1000, 130], [1500, 60]]`

## Picture idea
From the air, a low turbine interchange in open country, with woods and a pond inside the ramps and a street with a path passing straight under it. Wrong: a ramp that goes nowhere or joins on the left, traffic on the left side, a city around it, or a crosswalk on a ramp.
