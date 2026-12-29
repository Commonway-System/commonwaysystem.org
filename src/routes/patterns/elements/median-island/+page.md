---
title: "Median Island"
description: "A raised or landscaped island placed along the center of a roadway to narrow the effective travel width and separate opposing traffic, without a pedestrian crossing function."
patternId: ELM-MDI-45
ratings:
  - status: recommended
    where: to control turns
  - status: situational
    where: to slow local traffic
date: 2026-09-03
image: /patterns/elm-mdi-45-median-island.png
llms: "A raised or landscaped island placed along the center of a roadway to narrow the effective travel width and separate opposing traffic, without a pedestrian crossing function, distinct from Pedestrian Safety Island/Refuge's crossing-assistance role."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A raised or landscaped island placed along the center of a roadway to narrow the effective travel width and separate opposing traffic, without a pedestrian crossing function.

<PatternViewer image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Narrowing a roadway's visual and physical width slows traffic and reduces opposing-direction conflicts, independent of whether the median also serves a crossing purpose. Pedestrian Safety Island / Refuge documents the crossing-assistance case; this pattern documents the calming and access-management case, where a median exists to manage the corridor itself rather than to assist a specific crossing movement.<Citation index={1} /><Citation index={2} />

## Key considerations

- Access management benefits scale with how consistently the median precludes unsafe mid-block left turns and crossing movements along the corridor, not just at one isolated point
- Landscaping and drainage design should account for maintenance access and sightlines, since a raised median interrupts both the roadway's drainage path and driver sightlines around it
- Width should be sufficient to read visually as a real barrier rather than a painted gesture, while remaining consistent with the corridor's overall cross-section
- Where a crossing is also needed nearby, coordinate with Pedestrian Safety Island / Refuge rather than assuming this pattern alone provides safe pedestrian passage

## Related patterns

<div class="cw-links">

- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (a related but distinct treatment built specifically for two-stage pedestrian crossing)
- [Curb Extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" /> (a lateral narrowing approach rather than a center-of-roadway one)
- [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" /> (the Arterial-scale corridor pattern this most often appears within)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [Federal Highway Administration, "Proven Safety Countermeasures: Corridor Access Management." Raised medians that preclude across-roadway movements as an access-management treatment.](https://highways.dot.gov/safety/proven-safety-countermeasures/corridor-access-management)
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Gluck, J., Levinson, H.S., and Stover, V., *Impacts of Access Management Techniques*, NCHRP Report 420, Transportation Research Board, 1999.](http://onlinepubs.trb.org/onlinepubs/nchrp/nchrp_rpt_420.pdf)
