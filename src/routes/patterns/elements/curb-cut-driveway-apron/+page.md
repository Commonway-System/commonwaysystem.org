---
title: "Curb Cut / Driveway Apron"
description: "The break in a curb allowing vehicle access from the roadway to an adjacent driveway, typically formed with a sloped apron transitioning between street grade and driveway grade."
patternId: ELM-CCA-04
status: situational
date: 2026-08-31
image: /patterns/elm-cca-04-curb-cut-driveway-apron.png
llms: "The break in a curb allowing vehicle access from the roadway to an adjacent driveway, typically formed with a sloped apron transitioning between street grade and driveway grade."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

The break in a curb allowing vehicle access from the roadway to an adjacent driveway, typically formed with a sloped apron transitioning between street grade and driveway grade.

<PatternViewer image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Every driveway crossing a sidewalk creates a conflict point between turning vehicles and pedestrians on that sidewalk, and the apron’s slope and width directly affect both vehicle turning ease and the sidewalk’s cross-slope and continuity for pedestrians passing through.<Citation index={2} /> This pattern exists to document that conflict point’s design considerations distinct from a controlled crossing like a crosswalk.

## Key considerations

- Sidewalk cross-slope through the apron should stay within accessible limits; the sidewalk should not tilt sharply to accommodate the driveway grade change<Citation index={1} />
- Apron width should be sized to the driveway’s actual vehicle use; an oversized apron widens the pedestrian conflict zone without benefit
- Frequency of curb cuts along a block face should be minimized where possible; each one is a point of reduced pedestrian priority and potential conflict

## Forward entry, no public backing

- The design vehicle should enter and exit a driveway or loading apron forward, never backing onto a public street or sidewalk to leave the site.<Citation index={3} /><Citation index={4} />
- Where a back-out loading berth is used instead of forward-in access, the berth must be deep enough that no part of the vehicle protrudes over the property line during the maneuver. This is a geometry requirement, not a signage or policy fix.<Citation index={4} />
- This rule is independently adopted in at least three U.S. jurisdictions' building or zoning codes (Houston, Knightdale NC, Bakersfield CA), so treat it as converged best practice rather than one city's idiosyncratic rule.<Citation index={4} /><Citation index={5} /><Citation index={6} />
- Confirm the anticipated truck mix through a turning-movement-path evaluation before sizing the apron, rather than assuming the largest conceivable vehicle by default.<Citation index={3} />

## Related patterns

<div class="cw-links">

- [Curb](/patterns/elements/curb/) <IdPill id="ELM-CRB-01" />
- [Curb Ramp](/patterns/elements/curb-ramp/) <IdPill id="ELM-CRP-03" /> (related curb modifications)
- relevant sidewalk continuity guidance
- [Industrial Collector](/patterns/collectors/industrial-collector/) <IdPill id="COL-IND-03" /> (a freight-priority street whose property-access answer depends on the forward-entry requirement above)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R304. Cross-slope-through-apron limits.](https://www.access-board.gov/prowag/technical.html)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R302, "Pedestrian Access Routes." Sidewalk continuity through a driveway crossing.](https://www.access-board.gov/prowag/technical.html)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [Los Angeles Department of Transportation, *Driveway Design Guide* (2024) (on-site reservoir and maneuvering space; confirm truck mix by turning-movement path evaluation).](https://ladot.lacity.gov/sites/default/files/2026-04/driveway-design-guide-march-2024.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="legal" /> [City of Houston, *Houston Building Code* (2021), Chapter 31, § 3116.4.6 "Loading Berth" (§ 3112 in the 2015 edition).](https://up.codes/viewer/houston/ibc-2021/chapter/31/special-construction)
5. <span id="ref-5"></span><EvidenceChip tier="legal" /> [Town of Knightdale, NC, *Unified Development Ordinance*, Chapter 7, "Development Standards" (loading areas may not rely on backing movements into public rights-of-way).](https://www.knightdalenc.gov/sites/default/files/uploads/developmentservices/udo/07-development-standards-052226.pdf)
6. <span id="ref-6"></span><EvidenceChip tier="legal" /> [City of Bakersfield, *Zoning Code*, Chapter 32 (vehicles may not back onto any street or thoroughfare to leave a site, binding once a street is classified arterial or collector).](https://www.zoneomics.com/code/bakersfield-CA/chapter_32)
