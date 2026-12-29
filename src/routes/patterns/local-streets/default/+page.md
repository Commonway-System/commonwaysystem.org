---
title: Default (Standard Local Street)
description: The baseline Local street typology, carrying the base modal hierarchy and 20 mph speed cap with no named override.
patternId: LOC-DEF-01
status: recommended
date: 2026-08-29
llms: The baseline Local street, applying the base modal hierarchy and 20 mph design speed with no named override.
---

<script>
  import viewerData from '$lib/data/street-configs/loc-def-01'
  import { Citation, DensityChip, EvidenceChip, IdPill, ModalHierarchySection, PatternViewer, RelatedMedia, SpeedLimitSection, SpeedModalHierarchyCard } from '$lib/theme/components'
</script>

The baseline Local street. No special access pattern, event use, or dedicated mode gives it a name of its own, so it carries the base Local modal hierarchy and speed rule unmodified. Every other Local Typology is defined as a departure from this one: a Typology earns its own name only when its entire reason for existing is a specific access pattern, a specific event use, or a specific mode.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="local" />

<RelatedMedia id={fm.patternId} />

## Where this pattern applies

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Suburban" /> <DensityChip tier="Compact" /> <DensityChip tier="Urban" />

Core is an edge case. Rural is too. Farm and rural-residential contexts more often produce a [Rural Collector / Farm-to-Market Road](/patterns/collectors/rural-collector/) pattern instead, since a genuinely Local-scale street needs enough nearby development to serve. Undeveloped contexts are unlikely to carry a Local street at all, for the same reason.

</div>

## Speed and modal hierarchy

<SpeedModalHierarchyCard>
<SpeedLimitSection speeds={[20]} guideLink={false}>
20 mph hard maximum, no exceptions. This is not a target or an aspirational limit: under CS's self-enforcing roadway principle, design speed always equals posted speed, so the street's geometry itself has to make 20 mph the comfortable driving speed, not just the posted number.<Citation index={1} />

</SpeedLimitSection>
<ModalHierarchySection classification="local" rows={[{ tiers: ['pedestrian', 'bicycle', 'transit', 'vehicle', 'freight'] }]}>
Modal hierarchy follows the Local base order without an override. This order follows directly from Local's access-priority role in the Functional Classification system, not from a judgment call specific to this Typology. A named Typology only reorders it when the Typology's whole purpose is a specific mode, for example <a href="/patterns/local-streets/alley/">Alley</a> (Freight moves up to second, behind Pedestrian, since the entire point is service access) or <a href="/patterns/local-streets/bicycle-boulevard/">Bicycle Boulevard / Neighborhood Greenway</a> (Bicycle first, since shared-street bicycle priority is the entire point).

</ModalHierarchySection>

</SpeedModalHierarchyCard>

## Relationship to other Local Typologies

This entry is the reference point, not one option among equals. Reading the other eleven Local Typologies as departures from this baseline makes the whole set easier to hold in mind:

<div class="cw-tiles">

- **Access-pattern departures:** [Alley](/patterns/local-streets/alley/), [Cul-de-sac](/patterns/local-streets/cul-de-sac/), [Frontage / Service Road](/patterns/local-streets/frontage-service-road/)
- **Land-use departures:** [Main Street](/patterns/local-streets/main-street/)
- **Traffic-model departures:** [Living Street / Woonerf](/patterns/local-streets/living-street-woonerf/), [Yield Street](/patterns/local-streets/yield-street/)
- **Temporary or event-based departures:** [Festival Street](/patterns/local-streets/festival-street/), [School Street](/patterns/local-streets/school-street/)
- **Full-time single-mode departures:** [Pedestrian Street](/patterns/local-streets/pedestrian-plaza/), [Local Transit](/patterns/local-streets/local-transit/), [Bicycle Boulevard / Neighborhood Greenway](/patterns/local-streets/bicycle-boulevard/)

</div>

## Where a Local street meets a bigger street

Where this pattern meets a Collector, the default is a [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/): the sidewalk and bike path stay uninterrupted, and the roadway ramps up to meet them rather than the reverse. That holds up to about 1,000 vehicles a day; on a busier Local street, use a raised crossing that still looks like road.

## Design notes

This entry is the standard against which every other Local Typology is defined as an override. A Typology only departs from the base modal order when its entire reason for existing is a specific mode.

On a bridge, or where it passes under a rail viaduct, this pattern carries through unchanged: its sidewalks, bike lanes, separation and speed continue across the structure. See [Streets on Bridges](/guide/streets-on-bridges/).

## Related patterns

<div class="cw-links">

- [Continuous Sidewalk / Raised Junction](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> (the default where a quiet Local street meets a Collector)
- [Default (Standard Collector)](/patterns/collectors/default/) <IdPill id="COL-DEF-01" /> (the equivalent baseline one Functional Classification up)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="legal" /> [FHWA, "Self-Enforcing Roadways: A Guidance Report," FHWA-HRT-17-098, 2018.](https://highways.dot.gov/research/publications/safety/FHWA-HRT-17-098)
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [National Association of City Transportation Officials, *Urban Street Design Guide*, "Street Design Principles: Lane Width."](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/)
