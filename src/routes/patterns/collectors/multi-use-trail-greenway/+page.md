---
title: Multi-Use Trail / Greenway
description: An off-street Collector Typology shared by pedestrians and bicyclists under roughly equal priority, longer-distance and often a destination in its own right.
patternId: COL-MUT-06
status: recommended
date: 2026-08-31
image: /patterns/col-mut-06-multi-use-trail-greenway.png
llms: A Collector street typology for an off-street path shared by pedestrians and bicyclists under roughly equal priority, longer-distance and often a destination in its own right, such as a rail-trail or linear park path.
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedModalHierarchyCard } from '$lib/theme/components'
</script>

An off-street path shared by pedestrians and bicyclists under roughly equal priority, similar to Shared-Use Path but longer-distance and often a destination in its own right, such as a rail-trail or linear park path.

<PatternViewer image={fm.image} title={fm.title} classification="collector" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" /> <DensityChip tier="Core" />

Undeveloped contexts are an unlikely pairing.

</div>

## Modal hierarchy

<SpeedModalHierarchyCard>
<ModalHierarchySection classification="collector" rows={[{ tiers: [['pedestrian', 'bicycle']] }]}>
Pedestrian and Bicycle share top priority under this pattern's own equal-priority definition, no ranking between the two. Transit, Vehicle, and Freight do not apply off-street; Design Speed & Speed Limits doesn't apply here, since this pattern excludes automobiles entirely.
</ModalHierarchySection>
</SpeedModalHierarchyCard>

## Design notes

Distinct from [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" />, a through-route where people biking come first, and longer-distance than [Shared-Use Path](/patterns/local-streets/shared-use-path/) <IdPill id="LOC-SUP-13" />, with wayfinding and rest amenities mattering more at this length. Appropriate where the trail itself is a recreational or civic destination, not just a through-corridor. A trail that gives people walking their own path beside the bike path is still this pattern, as long as the two have equal priority. Where it runs parallel to a road for a meaningful stretch, see [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" /> for the corridor-scale relationship.<Citation index={1} />

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Shared-Use Path](/patterns/local-streets/shared-use-path/) <IdPill id="LOC-SUP-13" />
- [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" />
- [Road-Adjacent Greenway](/patterns/corridors/road-adjacent-greenway/) <IdPill id="CDR-RAG-05" />

</div>

## Getting there: Retrofit path options

[Barrier-crossing / network reconnection retrofit](/retrofits/network/barrier-crossing-network-reconnection-retrofit/) <IdPill id="RFT-NET-03" /> commonly takes this form where it crosses a highway, rail line, or disconnected cul-de-sac pattern.

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [AASHTO, *Guide for the Development of Bicycle Facilities*, 5th Edition (2024).](https://store.transportation.org/item/collectiondetail/267)
