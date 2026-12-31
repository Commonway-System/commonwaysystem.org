---
title: "Bike Parking / Rack"
description: "A fixed metal rack that holds a bike upright so it can be locked, usually an upside-down U on a sidewalk."
patternId: ELM-BPR-40
status: recommended
date: 2026-08-31
image: /patterns/elm-bpr-40-bike-parking-rack.png
llms: "A fixed metal rack that holds a bike upright so it can be locked, usually an upside-down U on a sidewalk. It holds the frame at two points and stands within 50 ft of the door."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-bpr-40'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A fixed metal rack that holds a bike upright so it can be locked, usually an upside-down U on a sidewalk.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A trip by bike ends with leaving the bike somewhere. A review of 94 papers found that the supply and quality of bike parking appear to affect whether people ride, while calling the evidence limited and mostly from one point in time.<Citation index={1} />

## Key considerations

### Rack design

- The rack holds the frame at two points, such as an upside-down U or a post-and-ring, and lets the frame and a wheel be locked with a U-lock. No wave or grid racks, which can damage bikes.<Citation index={2} />
- Portland, Oregon, asks for racks at least 30 in tall (32 to 36 in preferred), with 18 in between the two points of contact, and no need to lift the bike.<Citation index={3} />
- In an online survey of 1,922 people in Montreal, who chose to take part, U-lock users were far less likely to have had a bike stolen than people who used no lock.<Citation index={4} />

### Where it goes

- Short stops: close to the door, in a visible, well-lit place, within 50 ft of the entrance. Boston prefers under 25 ft.<Citation index={5} /> Long stays belong in [Secure Bike Parking / Bike Station](/patterns/facilities/secure-bike-parking-bike-station/).
- A rack never cuts into the street's own clear walking width, counting the bikes parked on it. That is the Commonway System's rule. Federal guidance on accessibility requires at least 4 ft of clear route.<Citation index={6} />
- Where the sidewalk can't take enough racks, use a [Bike Parking Corral](/patterns/facilities/bike-parking-corral/).
- A sign can show the way to designated bike parking.<Citation index={7} />

### Spacing

The racks are spaced as in Portland, with Washington, DC's distances from the curb and crossings.

| Part | Dimension |
| --- | --- |
| Side by side, square to the curb | 4 ft apart; 3 ft at least<Citation index={3} /> |
| End to end, along the curb | 5 ft 6 in apart; 3 ft 6 in at least<Citation index={3} /> |
| From the back of the curb | 3 ft; 2 ft at least<Citation index={2} /> |
| From a crosswalk or hydrant | 5 ft<Citation index={2} /> |
| Space for each bike | 2 by 6 ft; 3 by 10 ft for a cargo bike or trailer<Citation index={8} /> |

### How many

Size to demand, and add racks as they fill. As one Dutch example, not a rule, Utrecht requires new buildings in its central area to provide, per 100 square meters of floor (about 1,076 sq ft), 3.4 bike spaces for shops and 23.5 for restaurants and cafés.<Citation index={9} />

## Related patterns

<div class="cw-links">

- [Bike Parking Corral](/patterns/facilities/bike-parking-corral/) <IdPill id="FAC-BPC-08" /> (a group of racks in the parking lane)
- [Secure Bike Parking / Bike Station](/patterns/facilities/secure-bike-parking-bike-station/) <IdPill id="FAC-SBP-10" /> (covered, controlled parking for longer stays)
- [Bike-Share Station](/patterns/facilities/bike-share-station/) <IdPill id="FAC-BSS-09" /> (shared bikes)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Eva Heinen and Ralph Buehler, "Bicycle parking: a systematic review of scientific literature," *Transport Reviews* 39(5) (2019), accepted manuscript.](https://eprints.whiterose.ac.uk/143013/1/Bicycle%20parking%20paper%20revision3%20final.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [District Department of Transportation (Washington, DC), *Bicycle Facility Design Guide*, Version 2 (2020), Section 3.5.1.](https://ddot.dc.gov/sites/default/files/dc/sites/ddot/DDOT%20Bicycle%20Facility%20Design%20Guide%20-%20Version%202%20%28Final%29.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [City of Portland, Oregon, "Bike Rack Design and Spacing Guidelines."](https://www.portland.gov/transportation/walking-biking-transit-safety/bikerackdesignspacing)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Dea van Lierop, Michael Grimsrud and Ahmed El-Geneidy, "Breaking into bicycle theft: Insights from Montreal, Canada" (author copy).](https://www.tram.mcgill.ca/Research/Publications/Cycling_theft.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [City of Boston, *Bike Parking Guidelines*, Version 2.1 (2022), location.](https://www.boston.gov/sites/default/files/file/2022/02/Bike%20Parking%20Guidelines_v2.1_0.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302.2, continuous clear width.](https://www.access-board.gov/prowag/complete.html)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9D.09, Bicycle Parking Area (D4-3) sign.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, "Bike and Scooter Parking."](https://nacto.org/publication/urban-bikeway-design-guide/maintenance-and-operations/bike-and-scooter-parking/)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [Gemeente Utrecht, *Beleidsregel parkeernormen fiets 2021* (bicycle parking standards, in Dutch).](https://lokaleregelgeving.overheid.nl/CVDR668766)
