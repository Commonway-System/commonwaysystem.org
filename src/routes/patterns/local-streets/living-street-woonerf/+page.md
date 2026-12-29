---
title: Living Street / Woonerf
description: A Local Typology where pedestrians and cyclists share the full street width with vehicles, who move at walking pace as guests. Includes NACTO's Home Zone.
patternId: LOC-LSW-06
ratings:
  - status: recommended
    where: on quiet home streets
  - status: situational
    where: on busy shopping streets
date: 2026-08-29
image: /patterns/loc-lsw-06-living-street-woonerf.png
llms: A Local street typology, including NACTO's Home Zone, where pedestrians and cyclists share the full street width and vehicles move as guests at walking pace.
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
</script>

A Local street with no separation between the pedestrian, bicycle, and vehicle space. Vehicles are guests, moving at walking pace and yielding to people on foot or bike by design, not by signage alone.

<PatternViewer image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Suburban is an edge case. Undeveloped and Rural are unlikely pairings.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
Follows the Local default: 20 mph hard maximum, no exceptions. In practice, the shared-surface design typically produces actual speeds well below this ceiling.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle', 'vehicle', 'transit', 'freight'] }]}>
Vehicle ranks third as a guest in this order, not a peer road user: it moves at walking pace and yields to people on foot or bike by design.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Design notes

NACTO's Home Zone is, strictly, an area-wide overlay rather than a distinct street type of its own, but the Commonway System folds it into this single entry rather than tracking it separately, since the on-the-ground design treatment is the same shared, no-separation street.<Citation index={1} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Yield Street](/patterns/local-streets/yield-street/) <IdPill id="LOC-YLD-07" /> (the other Local pattern using street geometry itself, rather than signage, as the calming mechanism)

</div>

## Getting there: Retrofit path options

[Superblock retrofit](/retrofits/network/superblock-retrofit/) <IdPill id="RFT-NET-02" /> applies *within* a multi-block area; this is one of the two typical results for its interior streets.

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Ben-Joseph, E. (1995), "Changing the Residential Street Scene: Adapting the Shared Street (Woonerf) Concept to the Suburban Environment," *Journal of the American Planning Association* 61(4).](https://www.tandfonline.com/doi/abs/10.1080/01944369508975661)
