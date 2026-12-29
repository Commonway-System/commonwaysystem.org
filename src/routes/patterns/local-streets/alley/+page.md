---
title: Alley
description: A narrow Local Typology carrying service and driveway access, where people walking come first and service vehicles always have access.
patternId: LOC-ALY-02
status: recommended
date: 2026-08-29
image: /patterns/loc-aly-02-alley.png
llms: A narrow Local street typology for service and driveway access, where people walking come first, service vehicles second, and service access is guaranteed.
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
</script>

A narrow Local street serving rear or side property access, service vehicles, and utility placement rather than through movement of any mode.

<PatternViewer image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case. Undeveloped and Rural contexts are unlikely to carry a purpose-built alley.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
Follows the Local default: 20 mph hard maximum, no exceptions.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'freight', 'bicycle', 'vehicle', 'transit'] }]}>
People walking come first, as on every Local street. Service vehicles come second, ahead of their usual last place, because service access is what an alley is for, and that access is guaranteed. NACTO treats alleys as places that can be shared, walking only, or low-speed bike links, and keeps truck access where vehicles are allowed.<Citation index={1} />

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Design notes

Moving service vehicles up the order doesn't raise their speed. Trucks and cars still share a narrow space with people walking, and go slowly enough to do it safely.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Default (Standard Local Street)](/patterns/local-streets/default/) <IdPill id="LOC-DEF-01" /> (the normal Local order, which this pattern changes by moving service vehicles up to second)
- [Curb Cut / Driveway Apron](/patterns/elements/curb-cut-driveway-apron/) <IdPill id="ELM-CCA-04" /> (the Element governing the driveway access this Typology exists to serve)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Green Alley" and "Commercial Alley."](https://nacto.org/publication/urban-street-design-guide/streets/green-alley/)
