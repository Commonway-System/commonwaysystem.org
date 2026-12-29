---
title: "Pedestrian Signal"
description: "A signal indication, typically a walking figure and countdown display, informing pedestrians when it is their turn to cross and how much time remains to do so at a signalized intersection or crossing."
patternId: ELM-PDS-15
status: recommended
date: 2026-08-31
llms: "A signal indication, typically a walking figure and countdown display, informing pedestrians when it is their turn to cross and how much time remains to do so at a signalized intersection or crossing."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A signal indication, typically a walking figure and countdown display, informing pedestrians when it is their turn to cross and how much time remains to do so at a signalized intersection or crossing.

<PatternViewer image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A vehicle-only signal phase gives pedestrians no explicit information about when or how long they have to cross; a pedestrian signal makes crossing timing an intentional, communicated part of the intersection’s operation. This pattern exists to document its own timing and placement considerations distinct from the vehicle signal it operates alongside.<Citation index={1} />

## Key considerations

- Crossing time allotted must accommodate a range of pedestrian walking speeds, not just an average adult pace<Citation index={2} />
- Should be provided at every signalized crossing where pedestrian activity is legal, not treated as optional
- Countdown displays improve pedestrian decision-making at the crossing’s edge and should be the default over a simple walk/don’t-walk indication

## Related patterns

<div class="cw-links">

- [Traffic Signal](/patterns/elements/traffic-signal/) <IdPill id="ELM-TFS-14" /> (the companion vehicle control this pattern coordinates with)
- [Curb Ramp](/patterns/elements/curb-ramp/) <IdPill id="ELM-CRP-03" />
- [Detectable Warning Surface](/patterns/elements/detectable-warning-surface/) <IdPill id="ELM-DWS-10" /> (companion accessibility elements)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025; effective March 5, 2026), Chapter 4I, "Pedestrian Control Features" (renumbered from the 2009 edition's Chapter 4E), including Section 4D.02's leading pedestrian interval requirement.](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [PROWAG (U.S. Access Board guideline, 2023; law today for transit stops and federal property, not yet for ordinary streets), Section R309, accessible pedestrian signal requirements.](https://www.access-board.gov/prowag/technical.html)
