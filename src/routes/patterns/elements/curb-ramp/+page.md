---
title: "Curb Ramp"
description: "A sloped transition cut into a curb, providing an accessible path between the sidewalk and street surface for wheelchair users, strollers, and anyone unable to step up or down a vertical curb face."
patternId: ELM-CRP-03
status: recommended
date: 2026-08-31
image: /patterns/elm-crp-03-curb-ramp.png
llms: "A sloped transition cut into a curb, providing an accessible path between the sidewalk and street surface for wheelchair users, strollers, and anyone unable to step up or down a vertical curb face."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A sloped transition cut into a curb, providing an accessible path between the sidewalk and street surface for wheelchair users, strollers, and anyone unable to step up or down a vertical curb face.

<PatternViewer image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A curb that provides no ramped transition is an absolute barrier to wheelchair users and others who cannot step over a vertical curb face; this pattern exists because accessible curb transitions are both a baseline civil rights requirement and a foundational usability feature at every crossing point on the network.

## Key considerations

- Slope must stay within accessible design limits; a ramp too steep defeats its own purpose<Citation index={1} />
- Landing space at the top and bottom of the ramp must be clear of obstructions and large enough for a wheelchair to maneuver
- Detectable Warning Surface should be present at every curb ramp reaching a street, not treated as a separate, optional add-on

## Related patterns

<div class="cw-links">

- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" /> (required companion element)
- [Curb](/patterns/elements/curb/) <IdPill id="ELM-CRB-01" />
- [Crosswalk](/patterns/elements/crosswalk/) <IdPill id="ELM-CRW-08" /> (the elements this pattern connects)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R304, "Curb Ramps and Blended Transitions." Sets a 1:12 maximum running slope, a 1:48 maximum cross slope, and landing dimension and clear-area requirements.](https://www.access-board.gov/prowag/technical.html)
