---
title: Midblock Pedestrian Crossing
description: A dedicated pedestrian crossing placed between intersections, used where block length or destination demand makes waiting for the corner impractical.
patternId: INT-MPC-08
status: recommended
date: 2026-08-29
llms: A dedicated pedestrian crossing placed between intersections, used where block length or destination demand makes waiting for the corner impractical.
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A marked, and typically signalized or raised, pedestrian crossing placed mid-block rather than at a corner, serving a specific crossing demand between intersections.

<PatternViewer image={fm.image} title={fm.title} classification="intersections" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Undeveloped and Rural are unlikely pairings.

</div>

## Design notes

Midblock crossings supplement, rather than replace, intersection-level crossing treatment. They matter wherever people want to cross and the nearest safe crossing is a real detour: on busy blocks in dense places, and on long suburban blocks near stops, shops, schools, and parks. On a busy multi-lane road, a painted crosswalk alone isn't enough.<Citation index={1} />

## Related patterns

<div class="cw-links">

- [Crosswalk](/patterns/elements/crosswalk/) <IdPill id="ELM-CRW-08" /> (the Element-scale pattern this is a specific placement context for)
- [Pedestrian Hybrid Beacon](/patterns/elements/pedestrian-hybrid-beacon/) <IdPill id="ELM-PHB-18" /> (the Element most often used to control this crossing type at higher speeds or volumes)
- [Grade-Separated Walk and Bike Crossing](/patterns/intersections/grade-separated-walk-bike-crossing/) <IdPill id="INT-GSW-16" /> (the fallback where no street-level crossing can be made safe)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., "Safety Effects of Marked vs. Unmarked Crosswalks at Uncontrolled Locations," FHWA-RD-01-075 (Federal Highway Administration, 2002).](https://rosap.ntl.bts.gov/view/dot/15480/dot_15480_DS1.pdf)
