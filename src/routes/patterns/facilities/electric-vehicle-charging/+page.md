---
title: "Electric Vehicle Charging"
description: "Places to charge electric cars, placed so that chargers and cables never block walking or biking, with spaces disabled drivers can use."
patternId: FAC-EVC-20
status: situational
date: 2027-01-01
image: /patterns/fac-evc-20-electric-vehicle-charging.png
llms: "Places to charge electric cars, placed so chargers and cables never block walking or biking, with spaces disabled drivers can use. Fast chargers belong at highway stops and garages, not main streets."
---

<script>
  import viewerData from '$lib/data/street-configs/fac-evc-20'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

Places to charge electric cars, placed so that chargers and cables never block walking or biking, with spaces disabled drivers can use.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="facility" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Electric cars need places to plug in, including for people with no driveway. Done carelessly, chargers and cords end up across the sidewalk.

Charging changes what a car burns, not what it does on a street. It takes the same road and parking space. In Great Britain's crash records, people walking who were hit by battery-electric cars were no more likely to be badly hurt than those hit by gasoline or diesel cars. The study found no clear difference either way, so they need the same slow, safe streets.<Citation index={1} /> Size and shape matter: each 10 cm (4 in) of extra front-end height went with about a 22% higher risk of death for a pedestrian in US crash data.<Citation index={2} />

## Key considerations

### Where chargers go

- **First:** off-street lots and garages, where cars already sit for hours.
- **On the street:** slower chargers, on a [curb extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" />, in the planting and furniture strip or on a light pole. Never in the clear walking width.
- **Fast chargers:** highway stops, fuel station sites and garages, not main streets. This is the Commonway System's position.
- A charger never creates parking. Where this publication removes curb parking, including on [Arterials](/patterns/arterials/default/) <IdPill id="ART-DEF-01" />, charging doesn't bring it back. Curb priorities stay the same, and a charger agreement should let the city move it later.

### Cables

Cables must not block an accessible route, whether plugged in or stored.<Citation index={3} /> The Commonway System keeps them off bike lanes too. That rules out on-street charging where a bike lane runs between the curb and parked cars. San Francisco's curbside pilot excluded such spaces and kept equipment at least 24 in back from the curb edge beside parallel parking, with at least 4 ft of clear path.<Citation index={4} /> A street's own walking width, often wider than 4 ft, still applies. The Commonway System also advises against running home charging cords across sidewalks.

### Accessible charging

The US Access Board has published recommendations, not yet a rule with its own numbers for chargers.<Citation index={3} />

| Part | Dimension or number |
| --- | --- |
| Charging space with mobility features | At least 11 ft wide and 20 ft long |
| Access aisle beside it | At least 5 ft wide |
| Clear space at the charger | At least 30 by 48 in, level, beside the operable parts |
| Controls and connector | No higher than 48 in, no more than 10 in away |
| Chargers per station | Design at least two with these features; give all chargers accessible controls and information |

Set chargers at the same level as the car, not up behind a curb, and connect them to an accessible route. Where a charger must stand on a curb, as at many on-street spaces, the Board asks for it as close to the curb face as possible and no more than 10 in back. That doesn't fit San Francisco's 24 in above, so an accessible on-street space should follow the 10 in.<Citation index={3} /> Heavy fast-charging cables need support. Turning an existing accessible parking space into a charging space is not advised.<Citation index={3} />

### Federally funded stations

Federal rules for stations paid for with highway funds require at least four ports. Along designated highway corridors, fast chargers must supply at least 150 kW each and be open around the clock. Payment can't require a membership.<Citation index={5} /> Guidance issued in 2025 lets states set the distance between corridor stations.<Citation index={6} />

## Related patterns

<div class="cw-links">

- [Shared Vehicle Parking](/patterns/facilities/shared-vehicle-parking/) <IdPill id="FAC-SVP-19" /> (shared electric cars)
- [Parking Garage / Structure](/patterns/facilities/parking-garage-structure/) <IdPill id="FAC-PGS-05" /> (long-stay charging)
- [Surface Parking Lot](/patterns/facilities/surface-parking-lot/) <IdPill id="FAC-SPL-04" /> (charging off the street)
- [Street Light](/patterns/elements/street-light/) <IdPill id="ELM-STL-26" /> (a pole that may carry a charger)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Zia Wadud, "Comparing pedestrian safety between electric and internal combustion engine vehicles," *Nature Communications* (2025).](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12690075/)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Justin Tyndall, "The effect of front-end vehicle height on pedestrian death risk," UHERO working paper (January 2024).](https://uhero.hawaii.edu/wp-content/uploads/2024/01/UHEROwp2401.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [U.S. Access Board, *Design Recommendations for Accessible Electric Vehicle Charging Stations* (technical assistance).](https://www.access-board.gov/tad/ev/)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [City and County of San Francisco, *Curbside EV Charging Pilot Program Guidelines* (updated June 2024).](https://sf.gov/sites/default/files/2024-06/Curbside%20EV%20Charging%20Pilot%20Program%20Guidelines.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [23 CFR Part 680, "National Electric Vehicle Infrastructure Standards and Requirements," Section 680.106.](https://www.ecfr.gov/current/title-23/chapter-I/subchapter-G/part-680)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, *National Electric Vehicle Infrastructure Formula Program*, interim final guidance (Federal Register document 2025-15370).](https://public-inspection.federalregister.gov/2025-15370.pdf)
