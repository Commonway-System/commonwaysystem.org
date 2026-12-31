---
title: "Wheel Stop"
description: "A short, low block fixed at the end of a parking space to stop a car's tires before the car reaches a walkway or hits something."
patternId: ELM-WHS-05
status: situational
date: 2026-08-31
image: /patterns/elm-whs-05-wheel-stop.png
llms: "A short, low block fixed at the end of a parking space to stop a car's tires before the car reaches a walkway or hits something. Used only where no better design fits: about 6 ft long, 4 in high, 3 ft back from the front of the space."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-whs-05'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A short, low block fixed at the end of a parking space to stop a car's tires before the car reaches a walkway or hits something.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

The front of a parked car hangs out past its front wheels, and can narrow a walkway beside the space. Federal accessibility standards require that parked cars not narrow the clear width of an accessible route next to them. Wheel stops are named as one effective way to do that, as advice rather than a requirement.<Citation index={1} />

## Key considerations

### When to use one

- Only where a parked car would block a walkway or hit something, and no better design fits: a wider or raised sidewalk, a [curb](/patterns/elements/curb/) or planting.<Citation index={2} />
- Where paint is enough and nothing can be hit, use paint.<Citation index={2} />
- For angled parking beside a walkway, Washington State lists wheel stops, a planting strip, a wider sidewalk or other separation.<Citation index={3} />
- At the two ends of a [bike corral](/patterns/facilities/bike-parking-corral/) and on a [parklet](/patterns/facilities/plaza-parklet/), where they keep cars off what is there. NACTO asks for a wheel stop about 4 ft from a parklet.<Citation index={4} />

Existing wheel stops doing a real job may stay.

### Trips and snow

Guidance for property owners warns that wheel stops cause trips and falls and can get in the way of snow plows.<Citation index={2} /> No data on falls was found.

### Size and position

| Part | Dimension |
| --- | --- |
| Length | About 6 ft (San Diego County allows 4 to 6 ft)<Citation index={5} /> |
| Height | 4 in<Citation index={5} /> |
| From the front of the space to the back of the stop | 3 ft<Citation index={5} /> |
| Between neighboring stops | At least 3 ft<Citation index={2} /> |

- Bright or reflective, so people walking can see it.<Citation index={2} />
- Never across a walking route or in an accessible access aisle.
- Centered on its space, anchored so it can't be moved, and checked for damage, debris, snow and ice.<Citation index={2} />

## Related patterns

<div class="cw-links">

- [Curb](/patterns/elements/curb/) <IdPill id="ELM-CRB-01" /> (often the better design)
- [Surface Parking Lot](/patterns/facilities/surface-parking-lot/) <IdPill id="FAC-SPL-04" /> (where wheel stops most often appear)
- [Bike Parking Corral](/patterns/facilities/bike-parking-corral/) <IdPill id="FAC-BPC-08" /> (stops at both ends)
- [Plaza / Parklet](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [U.S. Department of Justice, *2010 ADA Standards for Accessible Design*, Section 502.7 and its advisory note.](https://www.ada.gov/assets/pdfs/2010-design-standards.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [ISO Services, "Wheel Stops: A Hazard in Parking Lots?" (insurance risk advice, 2014).](https://AmTrustFinancial.com/getmedia/536e608b-6de0-4e22-af6a-350887fcb399/Wheel-Stops-A-Hazard-in-Parking-Lots.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual*, Chapter 1510, "Pedestrian Facilities."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1510.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Parklets."](https://nacto.org/publication/urban-street-design-guide/interim-design-strategies/parklets/)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [County of San Diego, *Parking Design Manual*, wheel stops.](https://www.sandiegocounty.gov/content/dam/sdc/sdcfa/documents/prevention/parking-design-manual.pdf)
