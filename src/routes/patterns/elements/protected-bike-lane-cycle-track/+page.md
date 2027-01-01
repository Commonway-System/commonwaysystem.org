---
title: "Protected Bike Lane / Cycle Track"
description: "A bike lane kept apart from moving cars and trucks by a solid divider, such as a raised lane, a curb or a concrete barrier, not by paint alone."
patternId: ELM-PBL-37
status: recommended
date: 2026-08-31
image: /patterns/elm-pbl-37-protected-bike-lane-cycle-track-2.png
llms: "A bike lane kept apart from moving cars and trucks by a solid divider, such as a raised lane, a curb or a concrete barrier, not by paint alone. One-way, one on each side of the street, 7 ft wide."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-pbl-37'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A bike lane kept apart from moving cars and trucks by a solid divider, such as a raised lane, a curb or a concrete barrier, not by paint alone.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

The Overview illustration is based on a [photo by Taylor Dahlin](https://commons.wikimedia.org/wiki/File:Dunwoody_bike_path.jpg), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and changed.

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

Paint asks drivers to stay out of the bike lane. A solid divider keeps them out, which matters to people who won't ride beside traffic.

In a study of 604 people treated in emergency rooms in Washington, New York and Portland, heavy separation (tall continuous barriers, or a change of level and a gap) went with far lower odds of a crash or fall than a major road with no bike lane (odds ratio 0.10, with a very wide range). Light separation (parked cars, posts, low curbs) did no better than the plain road on one-way lanes, and painted lanes did better than that.<Citation index={1} /> Data from three other US cities points the other way for posts: replacing a painted lane with one behind bendable posts was linked to about half as many bike crashes.<Citation index={2} />

An often quoted Montreal study found a 28% lower injury rate on six cycle tracks than on nearby streets. All six were two-way, and results differed widely from track to track.<Citation index={3} /> On 31 mph (50 km/h) streets in Amsterdam, tracks had 50 to 60% fewer bike crashes than painted lanes, with traffic and riding counted.<Citation index={4} />

## Key considerations

### Where it is needed

The Commonway System treats painted lanes as not enough on any new or rebuilt street ([Conventional Bike Lane](/patterns/elements/conventional-bike-lane/) <IdPill id="ELM-CBL-34" />). For riders of all ages, NACTO calls for protection above 25 mph, above 6,000 vehicles a day, with more than one lane each way, or with a busy curb.<Citation index={5} /> FHWA's chart moves to separation above about 30 mph or 6,000 vehicles a day.<Citation index={6} />

### What counts as protection

- **Normal:** a raised lane, or a continuous curb or concrete barrier. Faster streets and streets with many trucks get a crash-tested barrier, because a curb is not designed to stop a car.<Citation index={7} />
- **Where a continuous barrier won't fit:** rigid, crash-tested posts, reflective and rated for the street's speed, in their own strip at least 3 ft wide, with gaps for fire access agreed with the fire department. A rider who hits one can be badly hurt.
- **Not protection:** bendable posts, which only mark the edge, and parked cars alone. Like paint, bendable posts are a temporary step, though the crash figure above shows they are a real one.

This is the Commonway System's own rule. The federal manual counts tubular posts and parked cars as separation,<Citation index={8} /> and Washington State accepts bendable posts.<Citation index={9} />

### Width

| Part | Dimension |
| --- | --- |
| One-way lane | 7 ft |
| Where many people ride, or should be able to ride side by side | 8 ft or more |
| Beside a bus boarding island only | 5 ft at the least, 6 ft where there's room |
| Buffer beside parked cars | 3 ft at least<Citation index={9} /> |
| Other buffers | 2 ft at least<Citation index={9} /> |
| Strip for rigid posts, outside the lane | 3 ft at least |

FHWA calls 7 ft and more preferred (5 ft is its minimum). Narrower lanes behind a barrier often need special sweepers and plows.<Citation index={10} /> NACTO prefers 6 to 9 ft for the lane itself, so 7 ft sits inside its range, and 8 to 12.5 ft for the whole width people can ride in.<Citation index={11} /> Go wider than 7 ft wherever there is room. No source gives a number for "many people", so that is local judgment. A lane narrowed at a [Transit Boarding Island](/patterns/elements/transit-boarding-island/) <IdPill id="ELM-TBI-41" /> tapers back to 7 ft on both sides.

### One-way on each side

The normal layout is a one-way lane on each side, going with traffic, preferably next to the sidewalk.

A two-way lane on one side is a discouraged fallback everywhere, including where NACTO gives guidance for it. Where used, it is 12 ft wide with a dotted yellow center line, and both ends are planned. In the emergency room study, lightly separated two-way lanes had much higher odds than a plain major road, driven mostly by one Washington lane.<Citation index={1} /> At Dutch junctions where the bike path had priority, two-way paths had about 75% more crashes than one-way ones.<Citation index={12} />

Two-way paths are allowed in three cases: a path in its own right of way; a path beside a rural road outside towns, with planned crossings at both ends; and, in town, a path beside a road with no driveways and few cross streets, such as along a river, park or campus, with every crossing set back and raised.

### Intersections, doors and upkeep

Junctions are the weak point. A 1988 Dutch study found 59% fewer bike and car crashes on street sections with tracks than with lanes, but 50% more at junctions.<Citation index={13} /> Give them a [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" />, a [Continuous Sidewalk](/patterns/intersections/continuous-sidewalk/) <IdPill id="INT-CSJ-06" /> where the lane shares its priority, or a [Bicycle Signal](/patterns/elements/bicycle-signal/) <IdPill id="ELM-BCS-16" />. Turns on red across a separated lane are banned while people biking may go.<Citation index={8} />

Door crashes are typically 5 to 10% of urban bike crashes, mostly in shared lanes.<Citation index={6} /> Beside parking, the buffer also gives people getting out a place to step. Plan sweeping and snow clearing before choosing widths. The [Curb](/patterns/elements/curb/) <IdPill id="ELM-CRB-01" /> page covers curb shapes and the edge between a raised bike lane and the sidewalk.

## Related patterns

<div class="cw-links">

- [Buffered Bike Lane](/patterns/elements/buffered-bike-lane/) <IdPill id="ELM-BBL-35" /> (paint only, a temporary step)
- [Conventional Bike Lane](/patterns/elements/conventional-bike-lane/) <IdPill id="ELM-CBL-34" /> (paint only, a temporary step)
- [Protected Intersection](/patterns/intersections/protected-intersection/) <IdPill id="INT-PRI-11" /> (how protection carries through a corner)
- [Green Pavement / Conflict Marking](/patterns/elements/green-pavement-conflict-marking/) <IdPill id="ELM-GPM-38" /> (where the lane is crossed)
- [Two-Stage Turn Queue Box](/patterns/elements/two-stage-turn-queue-box/) <IdPill id="ELM-TSQ-43" /> (turning from a protected lane)

</div>

## Getting there: Retrofit path options

This Element is the direct product of all three protected bike lane retrofits: via [lane-width reallocation](/retrofits/corridor/protected-bike-lane-width-reallocation/) <IdPill id="RFT-CDR-07" />, via [lane removal](/retrofits/corridor/protected-bike-lane-lane-removal/) <IdPill id="RFT-CDR-08" />, and via [parking reduction](/retrofits/corridor/protected-bike-lane-parking-reduction/) <IdPill id="RFT-CDR-09" />.

## References

1. <span id="ref-1"></span><EvidenceChip tier="evidence" /> [Cicchino, J.B. et al. (2020), "Not all protected bike lanes are the same," *Accident Analysis & Prevention* 141.](https://pubmed.ncbi.nlm.nih.gov/32388015/) Only the abstract was read.
2. <span id="ref-2"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, study 673: Dixon et al., *Developing Crash Modification Factors for Separated Bicycle Lanes*, FHWA-HRT-23-078 (2023). Cambridge, San Francisco and Seattle.](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=673) The full report was not read.
3. <span id="ref-3"></span><EvidenceChip tier="evidence" /> [Lusk, A.C. et al. (2011), "Risk of injury for bicycling on cycle tracks versus in the street," *Injury Prevention* 17(2).](https://pmc.ncbi.nlm.nih.gov/articles/PMC3064866/)
4. <span id="ref-4"></span><EvidenceChip tier="evidence" /> [Van Petegem, J.H., Schepers, P. and Wijlhuizen, G.J. (2021), "The safety of physically separated cycle tracks compared to marked cycle lanes," *European Journal of Transport and Infrastructure Research* 21(3).](https://journals.open.tudelft.nl/ejtir/article/download/5283/5126)
5. <span id="ref-5"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Designing Bikeways for All Ages and Abilities."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/)
6. <span id="ref-6"></span><EvidenceChip tier="precedent" /> [FHWA, *Bikeway Selection Guide*, FHWA-SA-18-077 (2019), Figure 9 (PDF page 25) and door-zone discussion, city-hosted copy.](https://www.littlerock.gov/media/5641/fhwa_bikewayselectionguide_2019.pdf)
7. <span id="ref-7"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Section 1600.02(1), "Mitigation Measures."](https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1600.pdf)
8. <span id="ref-8"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Section 9E.07, "Separated Bicycle Lanes."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
9. <span id="ref-9"></span><EvidenceChip tier="legal" /> [Washington State DOT, *Design Manual* M 22-01, Section 1520.03(3), "Separated Bike Lanes."](https://wsdot.wa.gov/publications/manuals/fulltext/M22-01/1520.pdf)
10. <span id="ref-10"></span><EvidenceChip tier="precedent" /> [FHWA, *Separated Bike Lane Planning and Design Guide* (2015), Chapter 5.](https://www.fhwa.dot.gov/environment/bicycle_pedestrian/publications/separated_bikelane_pdg/page07.cfm)
11. <span id="ref-11"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Designing Protected Bike Lanes."](https://nacto.org/publication/urban-bikeway-design-guide/designing-bikeways-for-all-ages-and-abilities/protected-bike-lanes/designing-protected-bike-lanes/)
12. <span id="ref-12"></span><EvidenceChip tier="evidence" /> [CMF Clearinghouse, countermeasure 4032: Schepers et al. (2011), two-way cycle paths at unsignalized priority intersections, Netherlands.](https://cmfclearinghouse.fhwa.dot.gov/detail.php?facid=4032) The original study was not read.
13. <span id="ref-13"></span><EvidenceChip tier="evidence" /> [Schepers, P. et al. (2013), "Road safety and bicycle usage impacts of unbundling vehicular and cycle traffic in Dutch urban networks," *EJTIR* 13(3), reporting Welleman and Dijkstra (1988).](https://journals.open.tudelft.nl/ejtir/article/download/3000/3187/8330) The 1988 study was not read.
