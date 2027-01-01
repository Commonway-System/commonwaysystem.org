---
title: "Surface Parking Lot"
description: "An open-air parking area on one level of paved ground, serving the buildings and uses beside it, from a small shop lot to a large shared or city lot."
patternId: FAC-SPL-04
status: situational
date: 2026-08-31
image: /patterns/fac-spl-04-surface-parking-lot.png
llms: "An open-air parking area on one level of paved ground, serving the buildings and uses beside it. In Compact, Urban and Core places it goes behind or beside buildings, and everywhere the target is trees shading half of it within 15 years."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-spl-04'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

An open-air parking area on one level of paved ground, serving the buildings and uses beside it, from a small shop lot to a large shared or city lot.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

The Overview illustration is based on a [photo by Gervacio Rosales](https://commons.wikimedia.org/wiki/File:De_compras_-_panoramio.jpg), used under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A lot spreads parking across a wide area of paving. How much of it gets built, where it sits, and whether it has trees and a way to walk through it shape both the street beside it and the site's heat and runoff.

## Key considerations

### How much parking

The Commonway System's position is that cities should drop parking minimums, the rules that force developers to build parking. It recommends, but does not require, that they also set a maximum. Where a building has no lot, the city provides accessible parking spaces at the curb.

- In Buffalo, New York, which repealed its minimums citywide in 2017, 47% of 36 major developments in the first two years built fewer spaces than the old rules would have allowed, and mixed-use projects built 53% fewer than the old minimums. Single-use projects as a group still built more.<Citation index={1} />
- In London, residential parking supply fell about 40% after a 2004 reform replaced minimums with maximums. Removing the minimum caused 98% of the drop and the maximum 2%. The authors still say strict maximums, curb parking controls and parking taxes are often needed.<Citation index={2} />

The same position applies to [Parking Garage / Structure](/patterns/facilities/parking-garage-structure/) and [Park-and-Ride](/patterns/facilities/park-and-ride/).

### Where the lot goes

In Compact, Urban and Core places, a lot goes behind or beside its building, never between the building and the street. This is the Commonway System's own judgment; no study of lot placement and walking was found.

### Walking through the lot

- Direct, continuous walking routes link building entrances, parking spaces, the public sidewalk and transit stops. Planting, a sidewalk, a different material or markings set them apart, with room for carts and strollers.<Citation index={3} />
- Accessible spaces sit on the shortest accessible route to an entrance. Where possible, that route does not pass behind parked cars, and it is marked where it crosses traffic.<Citation index={4} />
- Parked cars must not overhang a walkway enough to narrow it. See [Wheel Stop](/patterns/elements/wheel-stop/).
- Entries across the public sidewalk follow [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/).

### Trees and water

Everywhere, the target is trees shading half the parking area within 15 years. Two California cities require it, Davis and Sacramento: the U.S. EPA reported in 2008 that each requires 50% of the parking area to be shaded within 15 years of construction.<Citation index={5} />

- Planting strips running the length of a row of spaces can shade more of a lot than end islands.<Citation index={5} />
- Trees and soil cut stormwater runoff, mostly in small storms; leaves catch less as a large rain goes on.<Citation index={5} />
- [Pervious Pavement](/patterns/elements/pervious-pavement/) and a [Bioswale](/patterns/elements/bioswale/) can take water that falls on the rest.

### Size

| Part | Dimension |
| --- | --- |
| Parking space | 9 by 18 ft at least, one county's standard<Citation index={3} /> |
| Two-way aisle | 24 ft at least, the same county<Citation index={3} /> |
| Accessible car space | 8 ft wide, with a 5 ft access aisle<Citation index={4} /> |
| Accessible van space | 11 ft wide with a 5 ft aisle, or 8 ft with an 8 ft aisle<Citation index={4} /> |
| Slope at accessible spaces and aisles | 1:48 at most<Citation index={4} /> |

Federal rules set how many spaces are accessible, starting at 1 for a lot of up to 25 spaces and reaching 2% of spaces from 501 to 1,000. At least one in every six of them (or part of six) is a van space.<Citation index={4} />

## Related patterns

<div class="cw-links">

- [Parking Garage / Structure](/patterns/facilities/parking-garage-structure/) <IdPill id="FAC-PGS-05" /> (parking stacked on several levels)
- [Park-and-Ride](/patterns/facilities/park-and-ride/) <IdPill id="FAC-PNR-06" /> (parking for transit riders)
- [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/) <IdPill id="INT-DCC-09" /> (whether and where cars cross the sidewalk)
- [Wheel Stop](/patterns/elements/wheel-stop/) <IdPill id="ELM-WHS-05" />
- [Street Tree](/patterns/elements/street-tree/) <IdPill id="ELM-STT-28" />
- [Pervious Pavement](/patterns/elements/pervious-pavement/) <IdPill id="ELM-PVP-22" />
- [Bioswale](/patterns/elements/bioswale/) <IdPill id="ELM-BIO-19" />
- [Electric Vehicle Charging](/patterns/facilities/electric-vehicle-charging/) <IdPill id="FAC-EVC-20" /> (chargers in a lot or at the curb)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Daniel Baldwin Hess and Jeffrey Rehler, "Minus Minimums," *Journal of the American Planning Association* 87(3) (2021): 396-408.](https://ideas.repec.org/a/taf/rjpaxx/v87y2021i3p396-408.html) Only the abstract was read.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Zhan Guo and Shuai Ren, "From Minimum to Maximum: Impact of the London Parking Reform on Residential Parking Supply from 2004 to 2010?" *Urban Studies* 50(6) (2013): 1183-1200.](https://doi.org/10.1177/0042098012460735) Only the abstract was read.
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [County of San Diego, *Parking Design Manual*: pedestrian access, aisle widths and minimum space dimensions.](https://www.sandiegocounty.gov/content/dam/sdc/sdcfa/documents/prevention/parking-design-manual.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Sections 208 and 502.](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [U.S. EPA, *Reducing Urban Heat Islands: Compendium of Strategies*, "Trees and Vegetation" (draft, 2008).](https://www.epa.gov/sites/default/files/2017-05/documents/reducing_urban_heat_islands_ch_2.pdf)
