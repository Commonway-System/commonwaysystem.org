# INT-GSI-10 Grade-Separated Interchange

Research notes, 2026-12-29. Depth: Medium. Model: Sonnet 5.6. Shared freeway evidence is in `FRE-DEF-01.md`.

## Summary

1. **An interchange does not remove all at-grade conflict.** Ramps meet the cross street at real intersections that people walking must cross [S1].
2. **Form matters.** In North Carolina, single-point interchanges had far more crashes than diamonds (+139% total) [S2]; diverging diamonds show reductions against conventional diamonds [S3][S4].
3. **Ramp ends should behave like city intersections:** no slip lanes or skew, tight radii, target speed of the cross street [S1].
4. **Spacing:** at least 1 mile urban, 2 to 3 miles rural [S5].

## Does the page hold up?

- **Definition:** "eliminating at-grade conflict entirely" is wrong for service interchanges; it holds only for the through roads, or for full system interchanges between freeways [S1][S4].
- **Status (situational):** supported.
- **Density tiers:** consistent. Interchanges also exist in urban areas; design guidance for those is what matters most.
- **Overlaps:** INT-GSW-16 (walk and bike separation), INT-DLT-14, INT-TRB-02, FRE patterns. The "turbo-roundabout is the tier below" claim is Commonway judgment, not tested here.

## Findings

### When to use it and not

- Where a freeway meets another road, by definition. On expressways, when side road volume makes the at-grade crossing fail (FRE-EXP-02). No volume warrant was read: GAP.

### Geometry and forms

| Form | Notes |
|---|---|
| Diamond | Comparison baseline; two ramp-end intersections [S2] |
| Partial cloverleaf | Against diamond: A +9% total, B +3% total (FI +27%), AB 9% fewer total [S2] |
| Single-point | +139% total, +187% fatal and injury, +122% property damage against diamond [S2] |
| Diverging diamond | Traffic crosses to the left between the two signals; two-phase signals; narrower bridge in one Missouri case [S4] |

- The North Carolina figures are a cross-sectional model of 214 interchanges, 2019 to 2023, not before-and-after [S2]. Traffic and setting may explain part of the single-point difference.
- **Diverging diamond CMFs, before condition conventional diamond:** studies reviewed give 41 to 63% fewer fatal and injury crashes; one study of 26 sites in 11 states found total crashes down 37% and fatal and injury down 54%; an 80-site study found 44% fewer fatal and injury and 8% fewer property damage crashes, with a warning that regression to the mean may inflate some results. Sideswipes rose 14% in one study [S3].
- **Ramp ends:** remove skew and slip lanes, reduce radii, design to the cross street's speed, consider roundabouts or protected walk phases [S1]. Washington designs turning at the ramp end for 15 mph [S5].
- **Roundabout ramp ends:** single-lane roundabouts replacing stop control at ramp ends reduced fatal and injury crashes in a study cited in [S3] (figure not copied; original not opened).

### Walking and wheelchair access, blind pedestrians

- Interchanges often hold the only crossing of a freeway for long distances [S1].
- **Diverging diamond:** walkers cross the ramps and the street in stages, on the sides or in the median; free-flow ramp turns may need pedestrian signals; the layout can be unfamiliar, especially to people with vision loss, who need wayfinding, tactile surfaces and channelizing barriers [S4].
- **PROWAG R306.5:** multi-lane channelized turn lanes must have a signal with pedestrian head, hybrid beacon, actuated rapid-flashing beacon, or raised crossing [S6].

### Bicycles, large vehicles, delay, cost, maintenance

- Diverging diamond: long uncurbed bike lanes and a marked crossing area, or a path; cyclists are less used to the layout [S4]. Single-point and others can take a path overpass [S4].
- Missouri guidance for diverging diamonds: crossover radii for 25 to 30 mph, lanes about 15 ft, design for WB-67 trucks, crossing angle at least 40 degrees [S4] (state practice reported in an FHWA document).
- Delay and capacity: diverging diamonds give more storage and fewer lanes than a tight diamond in one case [S4].
- Cost: no comparable figures opened. GAP. Snow and service life: GAP.

## Drawing inputs

- Diamond with two signalized or roundabout ramp ends, square crossings, no slip lanes: SOURCED practice [S1].
- Continuous sidewalk and bike lane through, matching the street outside: SOURCED [S1].
- Crossing angle 90 degrees at ramps: TYPICAL. Curb radii: TYPICAL.

## Evidence

- Safety as above. Land use and induced travel as FRE-DEF-01. Walking and cycling crash evidence by form: GAP (a Clearinghouse page would not load).

## Built examples

1. Diverging diamond, I-44 and Route 13, Springfield, Missouri, with a median walkway [S4].
2. Diverging diamond with ramp crosswalks, Versailles, France [S4].

## Corrections to the current page

- "Eliminating at-grade conflict entirely": replace with "removes crossing conflicts between the two main roads; ramp ends remain intersections" [S1].
- The AASHTO Green Book citation sits after a density and fallback judgment the book cannot support as cited; the store link loads, but the book was not read (paywalled). GAP. Keep it only for interchange geometry, and cite [S1] and [S5] for what was checked.
- The page says nothing about walking or biking at the ramp ends; only a link to INT-GSW-16.
- Body text says "Freeway-scale only" while the Displaced Left-Turn link describes urban use; consistent enough, no change needed.

## Sources

- [S1] PRIMARY, L. WSDOT Design Manual 1510.13(2), pp. 1510-51 to 52. https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf
- [S2] PRIMARY, E. Chakraborty et al., Development of CMFs for Comparing Standard Diamond Interchange to Other Designs, NCDOT 2023-19, July 2025, summary table. https://connect.ncdot.gov/projects/research/RNAProjDocs/Interchange%20CMF%20Draft_Final_Report_Final.pdf
- [S3] SECONDARY (literature review in the same report quoting Hummer 2016, Nye 2019, Abdelrahman 2021 and others), E. [S2] pp. 16-19, same address.
- [S4] PRIMARY, P. FHWA-HRT-09-060, Alternative Intersections/Interchanges: Informational Report, April 2010, chapter 7. https://www.fhwa.dot.gov/publications/research/safety/09060/09060.pdf
- [S5] PRIMARY, L. WSDOT Design Manual 1360, Exhibit 1360-2 and 1360.03(1). https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1360.pdf
- [S6] PRIMARY, L. US Access Board, PROWAG R306.5. https://www.access-board.gov/prowag/complete.html

## Gaps

- AASHTO Green Book; volume warrants; walk and bike crash data by interchange form; cost; snow; Dutch interchange and ramp-crossing practice.

## Decisions for Kevin

1. **Preferred form where the cross street is a city street.** (a) Say nothing. (b) Prefer a tight diamond with square signalized or roundabout ramp ends, with diverging diamond as an option. (c) Prefer diverging diamond. **Recommend (b):** it follows [S1]; (c) has better crash figures but is harder to walk, especially for blind people.
2. **Require walk and bike provision at every urban interchange.** (a) Yes, continuous facilities both sides with controlled ramp crossings. (b) One side allowed. **Recommend (a).** Note this is street-level crossing of ramps, consistent with the grade-separation decision.

## Added 2026-12-29: Carmel, Indiana's teardrop interchanges (Kevin's suggestion for D112)

**What it is.** Two teardrop-shaped roundabouts, one at each set of ramps, linked across the bridge so they work as one long roundabout. The highway passes underneath. Also called double-teardrop or dogbone.

- **History.** State Road 431 (Keystone Avenue) was a four-lane highway carrying about 50,000 vehicles a day, dividing the city, with more than 200 crashes a year at its signals. Carmel took it over from the state in 2007 with $90 million from the state [C1][C2]. The state's plan had been to add lanes; the city refused [C3]. Six interchanges opened by October 1, 2010 for about $108 million, against a $112 million budget. Keystone was lowered up to 20 ft so the cross streets go over it. The city engineer says the main aim was reconnecting east and west, and calls the old signals "downright frightening" for people walking [C2]. The seventh, at 96th Street, was a $28.8 million contract (search result only, IBJ).
- **Crashes at these interchanges** [C4, ABSTRACT ONLY]: injury crashes down 84%, all crashes down 63%, both significant; two years before and after, with control sites. The before condition was an ordinary intersection, not a diamond interchange, so part of the gain comes from sending the highway underneath. Carmel's other multi-lane roundabouts showed no significant change.
- **Roundabouts at diamond ramp ends** [C5, read directly]: 25 sites in Missouri and Wisconsin. Fatal and injury crashes down 65% where they replaced stop signs and 41% where they replaced signals. Crashes with people walking or biking were 10.5% of the injury crashes afterward; no before-and-after figure for them. This is the fair comparison with a diamond.
- **Walking and biking.** No crash result for Keystone found. Local press: residents find roundabout crossings stressful, and the city declined a records request about crashes with people walking or biking [C6]. In the 2012 Minnesota study it cites, 41% of drivers yielded at a two-lane roundabout and 83% at a smaller one.
- **Limits.** Keystone is still a free-flowing highway, and all the capacity and cost cautions on the page apply.

Sources: [C1] PRIMARY, Indiana Governor's office, September 6, 2007, https://www.in.gov/portal/pressAndEvents/11063.htm . [C2] PRIMARY, Michael T. McBride (city engineer), *ASPIRE*, Summer 2011, p. 56, https://www.aspirebridge.com/magazine/2011Summer/City_Sum11_Web.pdf . [C3] SECONDARY, *Roads & Bridges*, https://www.roadsbridges.com/direct-route . [C4] Wang and Cicchino, *Journal of Safety Research*, 2022, https://doi.org/10.1016/j.jsr.2022.05.007 , abstract at https://www.iihs.org/topics/bibliography/ref/2235 . [C5] Claros and others, *Transportation Research Record* 2675(9), 2021, https://topslab.wisc.edu/wp-content/uploads/2021/12/Are-Roundabouts-Safe-and-Economically-Viable-Replacing-Conventional-Diamond-Interchange-Ramp-Terminals.pdf . [C6] SECONDARY, *Current in Carmel*, https://www.youarecurrent.com/?p=214686 .
