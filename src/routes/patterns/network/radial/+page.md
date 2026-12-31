---
title: "Radial"
description: "A street layout where main routes run out from a center like the spokes of a wheel, often joined by ring roads."
patternId: NET-RAD-03
status: situational
date: 2026-08-31
image: /patterns/net-rad-03-radial.png
llms: "A street layout where main routes run out from a center like the spokes of a wheel, often joined by ring roads. Links between the spokes for walking, biking and transit come first; a new ring road for cars is a last resort."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/net-rad-03'
</script>

A street layout where main routes run out from a center like the spokes of a wheel, often joined by ring roads.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="network" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A radial layout grew up around many city centers, and it works well for trips to that center. It works poorly for trips between two places that are both away from it. Without a link between the spokes, those trips go into the center and back out.<Citation index={1} />

The arithmetic shows the gap. Take two places 3 mi from the center, a quarter of the way around from each other. They are 4.2 mi apart in a straight line. By way of the center, the trip is 6 mi. Along a ring road, it is about 4.7 mi.

## Key considerations

### Three forms

- **Spokes only:** every trip goes through or toward the center.
- **Spokes and rings:** ring roads join the spokes. It is also called radial-circumferential.
- **Spokes over a grid:** the plan for Washington, DC, laid broad diagonal avenues over streets running north-south and east-west.<Citation index={2} />

### Links between the spokes

Links for walking, biking and transit come first. A new ring road for cars is a last resort, because added road space brings added driving: see [Induced Demand](/guide/induced-demand/). This order is the Commonway System's own position.

### Where the spokes meet

Several main routes arrive at one place, so the center takes traffic that isn't going there. The first steps are pricing and giving road space to transit, biking and walking, not wider streets.

### What the evidence shows

Little was found that studies radial layouts by themselves. A computer model compared seven made-up networks carrying the same trips. The one with spokes and two rings moved traffic best at every level of demand. The one with spokes alone was among those suited mostly to small cities without congestion.<Citation index={3} /> The model covers car traffic only, not real cities, and says nothing about safety, walking or biking. It isn't a case for building a ring road.

## Related patterns

<div class="cw-links">

- [Grid](/patterns/network/grid/) <IdPill id="NET-GRD-01" /> (the layout often found under the spokes)
- [Dendritic / Hierarchical](/patterns/network/dendritic-hierarchical/) <IdPill id="NET-DEN-02" /> (branches instead of spokes)
- [Organic / Irregular](/patterns/network/organic-irregular/) <IdPill id="NET-ORG-04" /> (unplanned streets)
- [Beltway](/patterns/freeways/beltway-ring-road/) <IdPill id="FRE-BLT-03" /> (the ring road for cars)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [Levinson, Herbert S., and Kenneth R. Roberts, "System Configurations in Urban Transportation Planning," *Highway Research Record* 64 (1965), pp. 71-83.](https://onlinepubs.trb.org/Onlinepubs/hrr/1965/64/64-002.pdf) The paper could not be reopened for this page.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [National Park Service, "DC Monumental Core: the L'Enfant Plan."](https://www.nps.gov/articles/dc-monumental-core-the-lenfant-plan.htm)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Amini et al., "Comparative Traffic Performance Analysis of Urban Transportation Network Structures" (2015), abstract and pp. 22-23.](https://arxiv.org/pdf/1507.03612)
