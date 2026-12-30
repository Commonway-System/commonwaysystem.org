---
title: Beltway / Ring Road
description: "A freeway that circles a city, so that long-distance traffic can go around instead of through."
patternId: FRE-BLT-03
ratings:
  - status: recommended
    where: between cities
  - status: situational
    where: in cities and built-up areas
date: 2026-08-29
llms: "A freeway that circles a city, so that long-distance traffic can go around instead of through. Encouraged between cities and discouraged inside built-up areas; no study read shows that a ring road relieves a city center by itself."
---

<script>
  import { Citation, DensityChip, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A freeway that circles a city, so that long-distance traffic can go around instead of through.

<PatternViewer image={fm.image} title={fm.title} classification="freeway" />

<RelatedMedia id={fm.patternId} />

<div class="cw-context">

<span class="cw-context__label">Typical at:</span> <DensityChip tier="Rural" /> <DensityChip tier="Suburban" />

Undeveloped, Compact, and Urban are edge cases. Core is an unlikely pairing.

</div>

## Design notes

### Where it belongs

The [freeway rule](/patterns/freeways/default/) applies here too: encouraged between cities, for long trips passing by, and discouraged inside a city or built-up area. A ring road drawn through existing neighborhoods divides them the way any freeway does.

On [Radial](/patterns/network/radial/) networks, walking, biking and transit links between the spokes come first. A new ring road for cars is a last resort.

### A ring road doesn't empty the center by itself

No study read for this page shows a ring road relieving a city center on its own. What the studies show is growth around the ring:

- **London's M25:** a UK government review describes a study where traffic grew about 20% more than expected, against 5 to 10% for most of the eight other road projects it covered.<Citation index={1} />
- **Manchester, England:** a model estimated 15 to 17% more car trips from a ring of motorway.<Citation index={1} />
- **China:** ring roads moved about 20% of city populations outward, and each highway running out from the center about 4%.<Citation index={2} /> Chinese cities were growing very fast at the time, so American results could differ.

On major roads, added capacity typically brings 8 to 10 percent or more driving per 10 percent more capacity within 3 to 10 years, less at first, and less is known for local streets.<Citation index={3} /> See [Induced Demand](/guide/induced-demand/).

### If one is built

- **Take road space back in the center** at the same time. Close or narrow the old through route, and give the space to transit, biking and walking. Without that, the freed space is likely to fill up again.
- **Decide where building stops.** Interchanges attract stores and offices that can only be reached by car. Keep them few, and set the land rules before the road opens.
- **Carry every street and path across it,** with safe crossings at each [interchange](/patterns/intersections/grade-separated-interchange/).

These three are the Commonway System's own advice.

## Related patterns

<div class="cw-links">

- [Default (Freeway)](/patterns/freeways/default/) <IdPill id="FRE-DEF-01" /> (where freeways belong, noise, air and crossings)
- [Radial](/patterns/network/radial/) <IdPill id="NET-RAD-03" /> (the street network that ring roads are usually added to)
- [Grade-Separated Interchange](/patterns/intersections/grade-separated-interchange/) <IdPill id="INT-GSI-10" /> (where the ring meets other roads)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [WSP and RAND Europe, *Latest Evidence on Induced Travel Demand: An Evidence Review* (UK Department for Transport, 2018), Sections 4.2.4 and 4.2.5.](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/762976/latest-evidence-on-induced-travel-demand-an-evidence-review.pdf) The original studies were not read.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [Baum-Snow and others, "Roads, Railroads, and Decentralization of Chinese Cities."](https://brandt.economics.utoronto.ca/wp-content/uploads/2020/07/rest_a_00660.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Volker and Handy, "Increasing Highway Capacity Induces More Auto Travel," National Center for Sustainable Transportation, UC Davis (January 2023).](https://rosap.ntl.bts.gov/view/dot/67337/dot_67337_DS1.pdf)
