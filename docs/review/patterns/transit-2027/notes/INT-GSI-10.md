# INT-GSI-10 Grade-Separated Interchange: update, 2027-01-01

The earlier research is in `docs/review/patterns/notes/INT-GSI-10.md`. References 1 to 22 and the viewer line are unchanged; 23 and 24 are new.

## Figures added
- 550 ft between signals, about 15 ft lanes, 25 to 30 mph, 40 degrees at least, walking in stages: FHWA-HRT-09-060, PDF pp. 244 to 245 and section 7.5. Curves 150 to 300 ft, 40 to 50 degrees or more: TxDOT RDM pp. 14-69 to 14-70.
- Loops of 150 ft radius put the intersections about 700 ft apart: SCDOT p. 10.2-12. Single-point layout, cost and wide pavement: pp. 10.2-6 to 10.2-7.
- Partial cloverleaf against diamond: A +9.3% all, +16.8% injury; B +2.9%, +26.7%; AB -9.2% (significant only at the 90% level), injury +4.3% not significant: NCDOT draft, PDF pp. 5 and 47.
- Wrong-way risk: TU Delft slides, slide 46.

## Not confirmed
- "No crash results" for walking or biking became "no before-and-after crash results": the NCDOT review of 526 crashes at 12 interchanges gives shares for people walking and biking, too few to use.

## Calls for Kevin
- Partial cloverleaf is left off the city list: loops take land and bring turning cars in on a long curve, and injury crashes were higher. The locked order is unchanged.

## Drawing inputs
Feet, x east, y south, origin where the center lines cross. Highway north-south UNDER (southbound x = -50, northbound x = 50), street east-west OVER, 2 levels, one bridge. These point lists are TYPICAL, checked by plotting, except where marked. In each, the opposite side is the same path turned a half turn: `[x, y]` becomes `[-x, -y]`.

### Partial cloverleaf, type A
Loop radius 150 ft and intersections 700 ft apart: SOURCED (SCDOT). Topology: SCDOT Figure 10.2-I(a), turned a quarter turn. 29 acres (typical). Each intersection, at x = 350 and -350, has one signal: the loop entrance and the ramp end side by side, at right angles to the street.
- `street_to_NB_loop (SE)`: `[[350, 30], [350, 180], [339, 237], [306, 286], [257, 319], [200, 330], [143, 319], [94, 286], [61, 237], [50, 180], [50, 0], [50, -300]]`
- `NB_to_street_ramp (SE, outside the loop)`: `[[50, 1100], [90, 850], [180, 640], [300, 470], [375, 300], [375, 30]]`

### Partial cloverleaf, type B
Same sizes. 29 acres (typical). The loops leave the highway just past the bridge.
- `NB_to_street_loop (NE)`: `[[50, 300], [50, 0], [50, -180], [61, -237], [94, -286], [143, -319], [200, -330], [257, -319], [306, -286], [339, -237], [350, -180], [350, -30]]`
- `street_to_NB_ramp (NE, outside the loop)`: `[[375, -30], [375, -300], [300, -470], [180, -640], [90, -850], [50, -1100]]`

### Diverging diamond
Crossovers at x = 275 and -275 (550 ft apart, SOURCED, one Missouri design). Two 15 ft lanes each way at the crossovers (width sourced, number typical). 28 acres (typical). The crossing angle in these points is about 60 degrees; 40 is the least (sourced). Between the crossovers traffic drives on the left. Signals: both crossovers and the left turn off each ramp. Walking: an outside path each side crossing every ramp in stages, or a walled path in the median.
- `street_EB`: `[[-900, 24], [-560, 40], [-420, 52], [-345, 38], [-275, 0], [-205, -38], [-130, -42], [0, -34], [130, -42], [205, -38], [275, 0], [345, 38], [420, 52], [560, 40], [900, 24]]`
- `street_WB`: `[[900, -24], [560, -40], [420, -52], [345, -38], [275, 0], [205, 38], [130, 42], [0, 34], [-130, 42], [-205, 38], [-275, 0], [-345, -38], [-420, -52], [-560, -40], [-900, -24]]`
- `NB_off_right (to EB)`: `[[50, 900], [110, 600], [260, 330], [330, 170], [400, 90], [520, 45]]`
- `NB_off_left (to WB, signal)`: `[[50, 900], [110, 600], [225, 330], [235, 170], [215, 90], [130, 40]]`
- `EB_on_left (to NB, free)`: `[[130, -42], [190, -75], [225, -170], [215, -330], [110, -600], [50, -900]]`
- `WB_on_right (to NB)`: `[[520, -45], [400, -90], [330, -170], [250, -330], [110, -600], [50, -900]]`

### Single-point
One signal at the center, on the bridge. 21 acres (typical). Opposing left turns run at the same time and their paths never cross (sourced), one on each side of a small diamond-shaped island at the origin. Turns off the highway and turns onto it cross each other, so they get separate greens. The bridge is one wide deck, about 260 ft along the street at the middle (typical).
- `street_EB`: `[[-900, 24], [900, 24]]`
- `street_WB`: `[[900, -24], [-900, -24]]`
- `NB_off_left (to WB)`: `[[50, 900], [95, 500], [100, 250], [75, 110], [15, 20], [-80, -24]]`
- `NB_off_right (to EB)`: `[[50, 900], [95, 500], [120, 250], [155, 110], [230, 50], [330, 30]]`
- `EB_on_left (to NB)`: `[[-80, 12], [15, -10], [75, -100], [100, -250], [95, -500], [50, -900]]`
- `WB_on_right (to NB)`: `[[330, -30], [230, -50], [155, -110], [120, -250], [95, -500], [50, -900]]`
