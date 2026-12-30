# Questions from the page rewrites

Written 2026-12-29. Nothing here blocks the pages: each one is live in the working copy with the answer noted under "Now". Answer in any order.

## Rules that may need a change

1. **Advisory bike lanes.** Does "painted bike lanes are never enough" cover them? Now: the page treats them as their own Situational / Discouraged case. **Answered 2026-12-29: keep as a separate case. No page change needed.**
2. **Curb height between a sidewalk and a raised bike lane.** The rule is at least 2.4 in, so blind people can find the edge. A Scottish study found 2 to 2.4 in curbs hard for wheelchair users. Now: the Curb page keeps the rule and states both. **Answered 2026-12-29: keep 2.4 in, and add that wherever people need to cross the edge the two meet level or by a ramp, marked with a ribbed strip. On the Curb page and in `docs/decisions.md`.**
3. **Step-out strip beside sunken planting.** Locked at 1 ft beside parked cars. EPA suggests at least 3 ft, and the 1 ft figure came only from the title of a Portland drawing. **Answered 2026-12-29: 3 ft is normal; 1 ft only on an existing street where 3 ft won't fit, with a written reason. On the Stormwater Planter page and in `docs/decisions.md`.**
4. **Crosswalk lighting.** Locked at about 20 lux. FHWA's December 2024 guide rises with foot traffic: 20, 30 or 40. Now: 20, with the newer figures given. **Answered 2026-12-29: keep 20. No page change needed.**
5. **Mini-roundabout study.** The decision says 14 sites; the North Carolina report says 15 in four places. **Answered 2026-12-29: changed to 15 in `docs/decisions.md`; the pages already said 15.**
6. **Parklets.** Should the 25 mph limit look at measured speeds, not only the posted limit? A Eugene parklet on a 25 mph street was hit three times. **Answered 2026-12-29: require both. On Plaza / Parklet, Parking-lane reallocation and in `docs/decisions.md`.**
7. **Crossing setback on roads of 55 mph and up.** FHWA gives 16.5 to 24 ft; a Dutch study found little gain past 16.5 ft. **Answered 2026-12-29: keep 16.5 to 24 ft and say the Dutch result is from towns. On Road-Adjacent Greenway and in `docs/decisions.md`.**

## Numbers nobody has set

8. **Arterials:** clear sidewalk width, normal median width and side street spacing. Now: the tables show the sources' figures only. **8a, sidewalk width, answered 2026-12-29: 6 ft Suburban and Compact (8 beside moving traffic), 8 Urban, 10 Core (12 crowded).** **8b, median width, answered 2026-12-29: 10 ft at 35 mph or less (8 at least); 22 ft at 40 or more where there is room, never under 10.** **8c, side street spacing, answered 2026-12-29: 660 ft at 45 mph or less, 1,320 above; a goal in Core and Urban. All three are on Default Arterial and in `docs/decisions.md`.**
9. **Arterial Transit lanes:** 11 ft, though Texas prefers 12. **Answered 2026-12-29: 11 ft normally, 12 ft against a curb, barrier or oncoming bus with no buffer.**
10. **Station spacing** on transit streets. Now: sources' figures only. **Answered 2026-12-29: Local 800 to 1,000 ft; Arterial buses a quarter to half a mile; rail up to the agency; named exceptions.**
11. **Main Street roadway:** 20 ft, or 22 ft with buses. Is that right? **Answered 2026-12-29: yes, both. No page change needed.**
12. **Local Transit roadway:** locked at 22 ft; BC Transit asks for 23. Keep 22? **Answered 2026-12-29: keep 22; 23 allowed with a written reason where the widest buses often meet.**
13. **Bus stops just past a crossing without a signal:** BC Transit says 98 ft, or 20 ft with an island. Adopt it, or leave it as that agency's figure? **Answered 2026-12-29: adopt both, refuge island first, labeled as one agency's figures.**
14. **Shared-Use Path design speed:** about 15 mph. Is that right? **Answered 2026-12-29: 15 at most; 10 in parks, near playgrounds and schools, and before crossings.**
15. **Pedestrian signals:** should every one have a countdown? Now: the page describes a countdown as part of the signal, but no decision requires one. **Answered 2026-12-29: yes, every new or replaced one.**

## Density tags

16. Signal and Protected Intersection: keep Suburban as an edge case? **Answered 2026-12-29: split. Protected Intersection becomes typical in Suburban; Signal stays an edge case.**
17. Festival Street: make it typical in Compact? **Answered 2026-12-29: yes, where the street already closes regularly.**
18. Default (Freeway) and Expressway: both are typical in Compact, though now discouraged in built-up areas. Make Compact an edge case? **Answered 2026-12-29: yes, edge case on both; Suburban stays typical.**

## Smaller points

19. Expressway lists intersection fixes from least building to most: close it, U-turn design, roundabout, interchange. Is that order right? **Answered 2026-12-29: reordered to close, roundabout, U-turn design, interchange.**
20. Transit Platform: mention short raised platforms and lifts for older rail systems? **Answered 2026-12-29: yes, as fallbacks at existing stations only.**
21. Bike-share stations in the clear corner space, as New York allows? **Answered 2026-12-29: yes, with low docks behind posts, kiosk outside the clear space, 3 ft from the crosswalk.**
22. Crosswalks at small traffic circles: the federal manual sets them back 20 ft, NACTO marks them at the corner. Now: the page says it is unsettled. **Answered 2026-12-29: corners at traffic circles, 20 ft back at mini-roundabouts.**
23. Two pages link to CROW's own site (Grade-Separated Walk and Bike Crossing, Walk and Bike Overpass). Keep the links or replace them? **Answered 2026-12-29: keep, with a "not rechecked" note on the four pattern pages that have them. Two Guide pages (Street Types, How the Transportation Ecosystem Fits Together) also link there and stay as they are.**
24. The Yield Street picture shows curbs nearly full of parked cars, which contradicts the page's rule of regular gaps. Replace it? **Answered 2026-12-29: replace. Description written in `docs/review/patterns/yield-street-picture.md`; waiting for Kevin's picture.**
25. The line that the 10-20-30 tree rule "was never proven" has no source of its own. Now: it is stated plainly, as the decision asks. **Answered 2026-12-29: reworded and sourced to Cowett and Bassuk (2017), read directly.**

# Pages outside this work that conflicted with a decision

Found and fixed 2026-12-29: 11 Retrofit Strategies (one-way to two-way, five-plus lanes, parking lane, transit lane, the three protected bike lane pages, and all four intersection pages) and four Collectors (Default, Rural, Industrial, Downtown Thoroughfare).

Found while fixing them:

- One-way to two-way conversion: "roughly double" speeds were not in the cited source (Ayres), and the 42 percent robbery figure was in neither source that opened. Both removed. The UNC page (ref 2) returns 403 to a script.
- Median U-Turn retrofit: the Indiana link was dead (404). It now goes to the state's current address for the same page, the one the Median U-Turn pattern already uses.
- Signal-to-roundabout conversion: fixed 2026-12-30 on Kevin's say-so. It now leads with the 44-study figures, like the Roundabout page; FHWA's 35 and 90 to 100 percent are gone.
- Listed but never cited: five-plus lanes ref 2, parking lane ref 2, four-to-three refs 3 and 4, Collector Default ref 31, Industrial Collector ref 34.
