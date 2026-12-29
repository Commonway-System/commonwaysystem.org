---
title: Pedestrian Street
description: A Local Typology, Situational status, excluding vehicle traffic entirely in favor of pedestrians and, where permitted, bicycles.
patternId: LOC-PED-09
status: situational
date: 2026-08-29
image: /patterns/loc-ped-09-pedestrian-only-street-plaza.png
llms: A Local street typology, marked Situational, that excludes vehicle traffic entirely in favor of pedestrians and, where permitted, bicycles.
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedModalHierarchyCard } from '$lib/theme/components'
</script>

A Local street or plaza space that excludes vehicle traffic permanently, not on an event schedule the way a Festival Street does.

<PatternViewer image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Compact fits mainly in college and visitor towns. Undeveloped, Rural, and Suburban are unlikely pairings.

</div>

:::warning
Pedestrian Street carries Situational status. Full vehicle exclusion is only realistic where surrounding land use and network connectivity can absorb the displaced access, which concentrates this pattern at Urban and Core density, and in Compact college and visitor towns.
:::

## Modal hierarchy

<SpeedModalHierarchyCard>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle'] }]}>
Where permitted, Bicycle ranks second. All other modes are excluded rather than ranked; Design Speed & Speed Limits doesn't apply here, since this pattern excludes automobiles entirely.
</ModalHierarchySection>
</SpeedModalHierarchyCard>

## Design notes

Unlike Festival Street, which toggles between full and pedestrian-only operation, this Typology's exclusion of vehicles is permanent. That makes it a heavier commitment, appropriate only where the surrounding block can genuinely support it.<Citation index={1} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Festival Street](/patterns/local-streets/festival-street/) <IdPill id="LOC-FES-08" /> (the scheduled version of this pattern's permanent vehicle exclusion)
- [Plaza / Parklet](/patterns/facilities/plaza-parklet/) <IdPill id="FAC-PLZ-07" /> (the Facility-scale pattern for a comparable public-space treatment)

</div>

## Getting there: Retrofit path options

[Superblock retrofit](/retrofits/network/superblock-retrofit/) <IdPill id="RFT-NET-02" /> applies *within* a multi-block area; this is one of the two typical results for its interior streets.

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Pedestrian Streets" and "Public Plazas."](https://nacto.org/publication/urban-street-design-guide/streets/)
