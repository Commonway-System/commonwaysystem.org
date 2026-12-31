---
title: "Median Island"
description: "A raised island along the center of a roadway that controls left turns, separates the two directions and can narrow the lanes, without being built as a crossing."
patternId: ELM-MDI-45
ratings:
  - status: recommended
    where: to control turns
  - status: situational
    where: to slow local traffic
date: 2026-09-03
image: /patterns/elm-mdi-45-median-island.png
llms: "A raised island along the center of a roadway that controls left turns, separates the two directions and can narrow the lanes, without being built as a crossing. Recommended for controlling turns; situational or discouraged as a way to slow local traffic."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-mdi-45'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A raised island along the center of a roadway that controls left turns, separates the two directions and can narrow the lanes, without being built as a crossing.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

A raised median does two quite different jobs, and they earn two ratings. **To control turns** it is Recommended: a driver can't turn left across it, so fewer paths cross. **To slow local traffic** it is Situational / Discouraged: little shows that a short island alone does it.

## Key considerations

### Controlling turns

On a busy road, a median replaces left turns from anywhere with turns at chosen places. In Florida, swapping a center turn lane for a raised median went with 47% fewer crashes.<Citation index={1} /> The turns have to go somewhere: plan for U-turns, delivery routes and large trucks. Arterial medians are covered on [Default Arterial](/patterns/arterials/default/) <IdPill id="ART-DEF-01" />. For more on access management, see FHWA's countermeasure page and a 1999 national research report.<Citation index={2} /><Citation index={3} />

A median carried through an intersection with a small street stops drivers turning left out of it or going straight across. Pennsylvania's handbook says it can cut traffic on the local street by up to 70%.<Citation index={4} /> It should:

- leave gaps for people walking and biking;
- stay off primary fire response routes;
- be planned across neighboring streets, so traffic doesn't just move to the next one.<Citation index={4} />

### Slowing local traffic

No study was found that measures a short median island with no crossing on a two-lane local street. A British summary of Dutch research found narrowings and median islands less effective at preventing injuries to people walking than calming a whole area.<Citation index={5} /> Crossing islands set in posts and paint have slowed drivers at some corners in Minnesota,<Citation index={6} /> but those are crossings.

To control speed, the lane beside an island usually has to be 11.5 ft (3.5 m) or narrower.<Citation index={5} /> That squeezes people biking, and drivers tend to pass them closer. A bike bypass helps.<Citation index={5} />

[Vertical Speed Control](/patterns/elements/vertical-speed-control/) <IdPill id="ELM-VSC-06" /> or a [mini-roundabout](/patterns/elements/neighborhood-traffic-circle-mini-roundabout/) <IdPill id="ELM-NTC-46" /> are usually the better choice for speed.

### Crossings

An island people wait on is a refuge, with its own widths and warning strips. See [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" />. Islands at the edge of town are covered on [Rural-to-Town Gateway](/patterns/corridors/rural-to-town-gateway/) <IdPill id="CDR-RTG-02" />.

### Fire access, planting and snow

A median can block fire engines. Some fire codes want the full 20 ft clear on each side of it; Roseville, California, is one.<Citation index={7} /> Where local code says so, the Commonway System uses 20 ft each side. Keep planting low near the ends so people can see, mark the ends so plows can find them, and plan for drainage.

## Related patterns

<div class="cw-links">

- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (an island built for crossing)
- [Curb Extension](/patterns/elements/curb-extension/) <IdPill id="ELM-CBE-02" /> (narrowing from the sides)
- [Modal Filter / Point Closure](/patterns/elements/modal-filter-point-closure/) <IdPill id="ELM-MFP-44" /> (stopping through cars completely)
- [Default Arterial](/patterns/arterials/default/) <IdPill id="ART-DEF-01" /> (the continuous raised median)
- [Boulevard](/patterns/arterials/boulevard/) <IdPill id="ART-BLV-02" /> (medians beside side access lanes)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, countermeasure 7771, "Convert a TWLTL to a raised median," from Abdel-Aty et al. (2014).](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=7771) The original study was not read.
2. <span id="ref-2"></span><EvidenceChip tier="precedent" /> [Federal Highway Administration, "Proven Safety Countermeasures: Corridor Access Management."](https://highways.dot.gov/safety/proven-safety-countermeasures/corridor-access-management) Not read.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Gluck, J., Levinson, H.S., and Stover, V., *Impacts of Access Management Techniques*, NCHRP Report 420, Transportation Research Board (1999).](http://onlinepubs.trb.org/onlinepubs/nchrp/nchrp_rpt_420.pdf) Not read.
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [Pennsylvania Department of Transportation, Publication 383, *Traffic Calming Handbook* (July 2012), "Raised Median Through Intersection," printed page 61.](https://www.franklintownship.us/sites/g/files/vyhlif5586/f/news/pub_383.pdf)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [UK Department for Transport, Local Transport Note 1/07, *Traffic Calming* (2007), paragraphs 2.7.2 and 2.7.19 to 2.7.24 and Chapter 3.](https://assets.publishing.service.gov.uk/media/5f622dfee90e072bc4ec886c/ltn-1-07_Traffic-calming-guidance.pdf) The Dutch study it reports was not read.
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Minnesota Department of Transportation, behavior study of temporary and permanent pedestrian infrastructure (2026).](https://www.lrl.mn.gov/docs/2026/other/261201.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [City of Roseville, California, *Emergency Vehicle Access* standard, Section 1, "Width of Fire Apparatus Access Roads."](https://www.roseville.ca.gov/Documents/Fire/Fire%20and%20Life%20Safety/Standards%20Permits%20and%20Fees/Emergency%20Vehicle%20Access.pdf)
