---
title: Yield Street
description: A Local Typology narrow enough that opposing vehicles yield to each other, viable only where traffic volume genuinely stays low.
patternId: LOC-YLD-07
status: recommended
date: 2026-08-29
image: /patterns/loc-yld-07-yield-street.png
llms: A narrow Local street typology where opposing vehicles yield to each other by design, viable only at genuinely low traffic volumes.
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
</script>

A Local street narrow enough that two vehicles cannot pass without one yielding, using the street's width itself as a traffic-calming device.

<PatternViewer image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Urban fits where traffic stays at or below 1,000 vehicles a day and no more than 60% of the parking is full. Rural is an edge case. Undeveloped and Core are unlikely pairings, since local street volumes at Core density typically exceed what yield control can handle safely.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]}>
Follows the Local default: 20 mph hard maximum, no exceptions.

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
Follows the normal Local order.

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Design notes

This pattern only functions where traffic volume is genuinely low. It is rare at Core density, where local street volumes typically outgrow what a shared, yield-controlled width can safely absorb.<Citation index={1} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Living Street / Woonerf](/patterns/local-streets/living-street-woonerf/) <IdPill id="LOC-LSW-06" /> (the reciprocal pattern, sharing width-as-calming-device but going further to treat vehicles as guests)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Yield Street."](https://nacto.org/publication/urban-street-design-guide/streets/yield-street/)
