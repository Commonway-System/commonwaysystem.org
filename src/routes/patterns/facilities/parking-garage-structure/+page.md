---
title: "Parking Garage / Structure"
description: "A building that stacks parking on several levels, above or below ground, with ramps or elevators to move cars between them."
patternId: FAC-PGS-05
status: situational
date: 2026-08-31
image: /patterns/fac-pgs-05-parking-garage.png
llms: "A building that stacks parking on several levels, above or below ground. On streets where people walk, homes, shops, offices or civic space fill the ground floor along the sidewalk."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-pgs-05'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A building that stacks parking on several levels, above or below ground, with ramps or elevators to move cars between them.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A garage fits many cars on less land than a [Surface Parking Lot](/patterns/facilities/surface-parking-lot/), at a high price, and brings problems a lot does not have: what the sidewalk sees at ground level, how people get down from upper floors, and what the building becomes if fewer people need to park.

## Key considerations

### Cost

Not counting land, a new space cost on average about $52,000 above ground and $73,000 underground in 2025, across 17 U.S. cities. Since 2012 those costs have risen about 50% faster than general inflation.<Citation index={1} /> Before requiring or building one, ask how much parking is needed at all; see the Commonway System's position on parking minimums on [Surface Parking Lot](/patterns/facilities/surface-parking-lot/).

### The ground floor

On streets where people walk, homes, shops, offices or civic space fill the ground floor along the sidewalk. Raleigh, North Carolina, requires this: on a primary street, a garage's ground story must have active uses between the parking and the public sidewalk.<Citation index={2} />

### Building for another use

A new garage gets flat floors where another use is likely later. This is the Commonway System's advice, not a requirement, until a city code requiring it is confirmed.

- A garage that can be converted needs flat floors, ramps that can be removed (or car elevators), ceilings of 10 to 15 ft instead of 10 ft or less, and stronger floors. One Houston project planned 15 ft at ground level and 10 ft above.<Citation index={3} />
- Flat floors cost more, and they drain worse: sloped floors are what carry off the rain and snow that cars bring in.<Citation index={3} />
- Few garages have been converted. In 2018, several convertible ones were still being built.<Citation index={3} />

### Access

- Accessible spaces are counted and sized as in a surface lot. All van spaces may be grouped on one level, and vans need 98 in of headroom at their spaces and along the way in and out.<Citation index={4} />
- At least one accessible route connects the levels, and accessible means of egress (ways out in an emergency) follow the building code. Stairs alone are not an accessible route.<Citation index={4} />
- Where cars leave across a sidewalk, the exit follows [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/).

## Related patterns

<div class="cw-links">

- [Surface Parking Lot](/patterns/facilities/surface-parking-lot/) <IdPill id="FAC-SPL-04" /> (parking on one level, and the parking minimums position)
- [Park-and-Ride](/patterns/facilities/park-and-ride/) <IdPill id="FAC-PNR-06" /> (parking for transit riders, sometimes in a garage)
- [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/) <IdPill id="INT-DCC-09" /> (the entrance across the sidewalk)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Streetsblog Los Angeles, on the UCLA report *No Such Thing as Free Parking: Construction Costs in 17 U.S. Cities* (March 2, 2026).](https://la.streetsblog.org/2026/03/02/new-ucla-report-looks-into-the-high-cost-of-building-parking) The original report was not read.
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [City of Raleigh, North Carolina, Unified Development Ordinance, Section 3.4.2.](https://udo.raleighnc.gov/sec-342-general-requirements)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [American Planning Association, *Planning*, on garages built for conversion (March 2018).](https://planning.org/planning/2018/mar/futureproofparking)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Sections 206.2.3, 207.1, 208.3.1 and 502.5.](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
