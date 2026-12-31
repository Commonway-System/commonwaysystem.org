---
title: "Road-Adjacent Greenway"
description: "A walking and biking path, or a narrow park with a path in it, that runs beside a road with space or a barrier between the two."
patternId: CDR-RAG-05
status: recommended
date: 2026-08-31
image: /patterns/cdr-rag-05-road-adjacent-greenway.jpeg
llms: "A walking and biking path, or a narrow park with a path in it, that runs beside a road with space or a barrier between the two. From the road: 6 ft up to 35 mph, 8 ft at 40 to 45, 10 ft at 50, and 16.5 ft at 55 and up. It belongs where driveways and cross streets are few."
---

<script>
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
  import viewerData from '$lib/data/street-configs/cdr-rag-05'
</script>

A walking and biking path, or a narrow park with a path in it, that runs beside a road with space or a barrier between the two.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="corridor" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A path beside a road can follow a river, a park or a highway, and give people a route where the road itself is too fast to share. Its weak points are the places where cars cross it. Every driveway and cross street is one.

A path like this carries people biking in both directions. A driver pulling out looks for cars coming from one side, and may miss the person riding from the other.

## Key considerations

### Where it belongs

A two-way path beside a road fits in two places:

- **Outside towns,** beside a rural road, with planned crossings at both ends.
- **In town,** beside a road with no driveways and few cross streets, such as along a river, park or campus. Every crossing is set back from the road and raised.

Beside a street full of driveways, use sidewalks and a one-way [Protected Bike Lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> on each side instead. A path on one side also leaves out the places across the road.

### Distance from the road

This table also serves [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" /> and [Multi-Use Trail / Greenway](/patterns/collectors/multi-use-trail-greenway/) <IdPill id="COL-MUT-06" />.

| Speed on the road | Space between road and path |
| --- | --- |
| Up to 35 mph | 6 ft |
| 40 to 45 mph | 8 ft |
| 50 mph | 10 ft |
| 55 mph and up | 16.5 ft preferred, 10 ft at least |

Where that doesn't fit, use a physical barrier.

The 8 and 10 ft figures, including the 10 ft minimum at 55 mph, are the Commonway System's own judgment. FHWA prefers at least 6.5 ft, accepts 5 ft, and recommends 16.5 to 20 ft on "high-speed roadways," without naming a speed there.<Citation index={1} /> Washington State's minimums are lower: 3 ft up to 35 mph and 5 ft from 40 mph.<Citation index={2} />

### Crossings at side streets and driveways

The path bends away from the road before it crosses, so a turning driver has room to stop and see. FHWA's distances:<Citation index={3} />

| Speed on the road beside the path | Space between road and crossing |
| --- | --- |
| Under 25 mph | 6.5 ft |
| 35 to 45 mph | 6.5 to 16.5 ft |
| 55 mph and up | 16.5 to 24 ft |

- **Close or combine driveways first.** See [Driveway / Curb Cut](/patterns/intersections/driveway-curb-cut/) <IdPill id="INT-DCC-09" />.
- **Raise the crossing** and keep corners tight, so drivers turn slowly.
- **Mark both directions** of bike travel for turning drivers.

Where the path crosses the main road, [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> says which treatment fits. Links to the road belong at every street and every place people are going. No source was found for a spacing.

### What the evidence shows

**Orlando, Florida (2021)** studied five paths beside roads over ten years:<Citation index={4} />

- In 48 of 60 crashes, the person biking was riding toward oncoming traffic.
- Three paths averaging 4.6 intersections and business driveways a mile had about half as many driver-caused crashes per mile ridden as the ordinary sidewalks studied.
- Two paths averaging 11.6 a mile did 28% worse than those sidewalks, on 14 crashes.

Five paths are too few to set a limit, so this page gives none.

**The Netherlands (2011)** studied 540 intersections in built-up areas without signals. Two-way bike paths with priority had about 75% more crashes. Raised crossings had about half as many. Paths set back 6.5 to 16.5 ft had about 45% fewer, but paths set back farther showed little difference (7% fewer).<Citation index={5} /> Traffic in towns is much slower than on a 55 mph road, so this is not a reason to choose the low end of the range there.

**On the other side,** a second look at 1990s data from Palo Alto, California, found no significant difference in crash risk between riding on a sidewalk bikeway and in the street, once crashes away from corners were counted.<Citation index={6} />

## Related patterns

<div class="cw-links">

- [Multi-Use Trail / Greenway](/patterns/collectors/multi-use-trail-greenway/) <IdPill id="COL-MUT-06" /> (the trail itself)
- [Bike Highway](/patterns/collectors/bike-highway/) <IdPill id="COL-BHG-04" /> (a through-route for biking; it switches to one-way lanes beside driveways)
- [Shared-Use Path](/patterns/local-streets/shared-use-path/) <IdPill id="LOC-SUP-13" /> (path width, and when to separate walking from biking)
- [Protected Bike Lane](/patterns/elements/protected-bike-lane-cycle-track/) <IdPill id="ELM-PBL-37" /> (the choice beside a street with driveways)
- [Rail-With-Trail Corridor](/patterns/corridors/rail-with-trail-corridor/) <IdPill id="CDR-RWT-04" /> (a path beside a railroad)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), page 4-13 (PDF page 76).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [WSDOT, *Design Manual*, Chapter 1515, Section 1515.04(2)(a), "Separation from Motor Vehicles."](https://www.wsdot.wa.gov/publications/manuals/fulltext/M22-01/1515.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="precedent" /> [FHWA, *Small Town and Rural Multimodal Networks* (2016), Table 4-2 (PDF page 78).](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/small_towns/fhwahep17024_lg.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [MetroPlan Orlando, *Bicycling Facilities, Crash Types and Bicyclist Risk* (July 2021), PDF pp. 18 and 24-25.](https://metroplanorlando.gov/wp-content/uploads/Bicyclist-Crash-Types-and-Risk-White-Paper-July-2021.pdf) A regional planning paper, not a journal article.
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, study 259: Schepers et al., "Road factors and bicycle-motor vehicle crashes at unsignalized priority intersections," *Accident Analysis & Prevention* 43(3) (2011).](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=259) The original study was not read.
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Lusk et al. (2011), reanalyzing data from Wachtel and Lewiston (1994).](https://pmc.ncbi.nlm.nih.gov/articles/PMC3064866/) The 1994 study was not read.
