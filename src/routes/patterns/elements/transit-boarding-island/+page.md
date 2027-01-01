---
title: "Transit Boarding Island"
description: "A raised island between a bike lane and the travel lane at a transit stop, so buses stop without crossing the bike lane and riders cross it at marked crossings."
patternId: ELM-TBI-41
status: recommended
date: 2026-08-31
image: /patterns/elm-tbi-41-transit-boarding-island-2.png
llms: "A raised island between a bike lane and the travel lane at a transit stop, so buses stop without crossing the bike lane and riders cross it at marked crossings. 10 ft wide, with raised crossings over the bike lane where people biking yield."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-tbi-41'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A raised island between a bike lane and the travel lane at a transit stop, so buses stop without crossing the bike lane and riders cross it at marked crossings. People biking yield to them.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by ITDP](https://www.flickr.com/photos/170736665@N05/52018767987), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Where a protected bike lane runs along the curb, a bus at an ordinary curbside stop has to pull across it. A boarding island puts the stop between the bike lane and the traffic, so the bus stays in its lane and the bike lane passes behind. Riders still cross the bike lane to reach the island, at set places where people biking yield.<Citation index={1} />

## Key considerations

### The island

Use one wherever a protected bike lane and a stop share a curb. The Commonway System's island is a full island with the bike lane behind it.

| Part | Dimension |
| --- | --- |
| Island width | 10 ft; 8 ft only on an existing street where 10 ft won't fit<Citation index={2} /> |
| Island length, 40 ft bus | At least 35 ft next to an intersection, 45 ft midblock<Citation index={1} /> |
| Clear space at the front door | 8 ft deep by 5 ft along the curb<Citation index={3} /> |
| Bike lane beside the island | 6 ft where there's room, 5 ft at the least |
| Shelter | At least 10 ft back from the near side of a crossing, or beyond its far side<Citation index={1} /> |

The narrower bike lane is allowed only beside the island. It tapers back to the full 7 ft on both sides. See [Protected Bike Lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />. Platform height is covered in [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" />.

### Crossing the bike lane

- Raised crossings over the bike lane, near each end of the island where there's room, with people biking yielding.<Citation index={1} /> Yield markings show riders where, and a Bicycles Yield to Pedestrians sign may go with them.<Citation index={4} />
- Warning strips (bumpy domes) on both sides of each crossing.<Citation index={5} />
- Guiding strips that lead people who are blind to the stop and the front door.<Citation index={1} />

Stops where riders step off the bus straight into the bike lane are discouraged. England has asked local authorities to pause new ones.<Citation index={6} />

### Who objects, and why

Groups of blind riders object to every design, full islands included. Bikes are quiet, and riders can't always tell whether one is coming or has stopped. The American Council of the Blind asked the US Department of Transportation to stop new floating stops until research is done.<Citation index={7} /> In November 2026 the London Assembly asked for a pause on all new ones after blind, older and disabled riders were hit or nearly hit.<Citation index={8} />

A research review found that people biking yielded only about half the time.<Citation index={9} /> The original study was not read. In tests with 26 riders with sight loss at Canadian stops, 12 needed help finding the stop.<Citation index={9} /> No crash study of US boarding islands that accounts for traffic was found.

## Related patterns

<div class="cw-links">

- [Protected Bike Lane / Cycle Track](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" />
- [Transit Platform](/patterns/facilities/transit-platform/) <IdPill id="FAC-TPL-02" /> (heights and boarding edges)
- [Transit Shelter](/patterns/facilities/transit-shelter/) <IdPill id="FAC-TSH-01" />
- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" />
- [Curb Ramp](/patterns/elements/curb-ramp/) <IdPill id="ELM-CRP-03" />

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide*, 3rd Ed., "Boarding Islands."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/transit-stops/boarding-islands/)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Montgomery County DOT (Maryland), *Accessible Design Guide*, Section 18.2.3.7, "Bus Island Design": not less than 8 ft wide, and should be at least 10 ft.](https://montgomeryplanning.org/wp-content/uploads/2025/01/MCDOT-Accessible-Design-Guide.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R309.1.1.1, "Dimensions."](https://www.access-board.gov/prowag/complete.html)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9B.12, "Bicycles Yield to Peds Sign (R9-6)."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Transit Street Design Guide*, "Side Boarding Island Stop."](https://nacto.org/publication/transit-street-design-guide/stations-stops/stop-configurations/side-boarding-island-stop/)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [UK Department for Transport, *Floating bus stops: provision and design*, "Pause on new installations."](https://www.gov.uk/government/publications/floating-bus-stops-provision-and-design/floating-bus-stops-provision-and-design)
7. <span id="ref-7"></span><EvidenceChip tier="precedent" /> [American Council of the Blind, comments to the US Department of Transportation on public right-of-way guidelines, September 2024. An advocacy statement, cited for what it asks.](https://www.acb.org/sites/default/files/ACB_DOT%20PROWAG%20NPRM_comments.docx)
8. <span id="ref-8"></span><EvidenceChip tier="precedent" /> [London Assembly, "Pause installation of floating bus stops to keep Londoners safe," November 5, 2026.](https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-press-releases/pause-installation-floating-bus-stops-keep-londoners-safe)
9. <span id="ref-9"></span><EvidenceChip tier="evidence" /> [Transportation Research Board webinar slides, "Accessible Floating Bus Stops," November 2023.](https://www.alamedactc.org/wp-content/uploads/2024/11/TRB_Accesible_Bus_Stops_Study.pdf)
