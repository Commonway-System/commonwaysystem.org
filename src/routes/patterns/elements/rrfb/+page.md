---
title: "RRFB"
description: "A Rectangular Rapid Flashing Beacon: bright yellow lights below a crossing sign that flash fast when someone wants to cross, to warn drivers to yield."
patternId: ELM-RRF-17
status: situational
date: 2026-08-31
image: /patterns/elm-rrf-17-rrfb.png
llms: "A Rectangular Rapid Flashing Beacon: bright yellow lights below a crossing sign that flash fast when someone wants to cross, to warn drivers to yield. It warns but shows no red light, so it is never enough by itself where people cross more than one lane going the same way, and never the answer at 40 mph or more."
---

<script>
  import viewerData from '$lib/data/street-configs/elm-rrf-17'
  import { Citation, EvidenceChip, IdPill, PatternViewer, RelatedMedia } from '$lib/theme/components'
</script>

A Rectangular Rapid Flashing Beacon: bright yellow lights below a crossing sign that flash fast when someone wants to cross, to warn drivers to yield.

<PatternViewer data={viewerData} image={fm.image} title={fm.title} classification="element" />

<RelatedMedia id={fm.patternId} />

## Why this pattern exists

At a crosswalk with no signal, people depend on drivers noticing them. The flashing lights help with that, and they come on only when someone is there. But they are a warning, not a red light. That makes this a tool for shorter, slower crossings.

## Key considerations

### Where it fits

- **Good fit:** a marked crosswalk with one lane to cross in each direction, at 35 mph or less, best with an [island](/patterns/elements/pedestrian-safety-island-refuge/) in the middle.
- **Never enough by itself** where people cross more than one lane going the same way. One driver can stop and hide the person crossing from the next. This limit is the Commonway System's own; NACTO also prefers a red light there.<Citation index={1} />
- **Not the answer at 40 mph or more.** The Commonway System calls for a red light, a roundabout or an underpass there. FHWA suggests a hybrid beacon instead of this one on faster roads.<Citation index={2} />
- **Never paired with a [hybrid beacon](/patterns/elements/pedestrian-hybrid-beacon/)** at the same crossing.<Citation index={2} />
- **Not on approaches with a stop sign, yield sign or signal.** The federal manual allows two exceptions: roundabouts, and separated turn lanes where traffic doesn't stop.<Citation index={3} />

At a [roundabout](/patterns/intersections/roundabout/) with two or more lanes, each crossing needs all three: a raised crossing, a flashing beacon and an island.

[Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> has the full rules by speed, lanes and traffic.

### Setting it up

These come from the federal manual:<Citation index={3} />

- Two beacons for each direction of traffic, one on each side. On a divided road, the left one goes on the median if it can.
- Dark until someone uses it. The flashing starts again with every new press.
- It flashes long enough for a person to finish crossing.
- If there is a button, a sign tells people to wait for a gap in traffic.
- It should have a spoken message for blind people. The message says the lights are on, not that drivers have stopped.

NACTO prefers a beacon that detects people by itself to one with a button.<Citation index={4} />

### What the evidence shows

- **Crashes.** In a study of about 1,000 sites in 14 cities, crossings with these beacons had about half as many crashes involving people walking as untreated ones (47% fewer). Most sites were on busy streets with several lanes.<Citation index={5} />
- **Small numbers behind state results.** On Oregon state highways, 6 such crashes happened where about 12 were expected. All crashes fell 27%. A Florida study of 154 sites found fewer crashes involving people walking, but 14% more crashes in total.<Citation index={6} />
- **Drivers yield very unevenly.** Across earlier studies, between 19% and 98% of drivers yielded, depending on the site. In a Texas A&M study of more than 10,000 test crossings, the average was 72%. Fewer drivers yielded as the crossing got wider, and more did where there was an island.<Citation index={7} />

The sources disagree about wide streets. FHWA's guide calls these beacons particularly effective across several lanes below 40 mph.<Citation index={2} /> The Texas A&M authors say that past some width, a different device should be considered.<Citation index={7} />

## Related patterns

<div class="cw-links">

- [Midblock Pedestrian Crossing](/patterns/intersections/midblock-crossing/) <IdPill id="INT-MPC-08" /> (which treatment goes where)
- [Pedestrian Hybrid Beacon](/patterns/elements/pedestrian-hybrid-beacon/) <IdPill id="ELM-PHB-18" /> (a red light, for wider and faster streets)
- [Crosswalk](/patterns/elements/crosswalk/) <IdPill id="ELM-CRW-08" /> (the marking this always goes with)
- [Pedestrian Safety Island / Refuge](/patterns/elements/pedestrian-safety-island-refuge/) <IdPill id="ELM-PSI-09" /> (more drivers yield where there is one)
- [Warning Sign](/patterns/elements/warning-sign/) <IdPill id="ELM-WNS-12" /> (the sign the lights are attached to)

</div>

## References

1. <span id="ref-1"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Bikeway Design Guide* (2025), "Red Indications."](https://nacto.org/publication/urban-bikeway-design-guide/designing-safe-intersections/unsignalized-intersections/red-indications/)
2. <span id="ref-2"></span><EvidenceChip tier="legal" /> [FHWA, *Guide for Improving Pedestrian Safety at Uncontrolled Crossing Locations*, FHWA-SA-17-072 (July 2018), Table 1 (page 16) and "Rectangular Rapid-Flashing Beacon" (page 21).](https://www.fhwa.dot.gov/innovation/everydaycounts/edc_5/docs/STEP-guide-improving-ped-safety.pdf)
3. <span id="ref-3"></span><EvidenceChip tier="legal" /> [MUTCD 11th Edition with Revision 1 (FHWA, December 2025), Chapter 4L, "Rectangular Rapid Flashing Beacons."](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/mutcd11theditionr1hl.pdf)
4. <span id="ref-4"></span><EvidenceChip tier="precedent" /> [NACTO, *Urban Street Design Guide*, "Midblock Crosswalks."](https://nacto.org/publication/urban-street-design-guide/intersection-design-elements/crosswalks-and-crossings/midblock-crosswalks/)
5. <span id="ref-5"></span><EvidenceChip tier="evidence" /> [Zegeer, C. et al., *Development of Crash Modification Factors for Uncontrolled Pedestrian Crossing Treatments*, NCHRP Research Report 841 (2017).](https://nap.nationalacademies.org/catalog/24627/development-of-crash-modification-factors-for-uncontrolled-pedestrian-crossing-treatments) The report itself was not read. Its crash factor of 0.526 was read in [FHWA's CMF Clearinghouse, study 487](https://cmfclearinghouse.fhwa.dot.gov/study_detail.php?stid=487).
6. <span id="ref-6"></span><EvidenceChip tier="evidence" /> [Hurwitz, D. et al., *Before and After Study of Safety Improvement Projects on State Highways Funded Through the Highway Safety Improvement Program* (Oregon DOT, August 2026), Section 4.3.1 (pages 38 to 40).](https://www.oregon.gov/odot/Programs/ResearchDocuments/HighwaySafetyImprovementProgramBeforeAndAfter.pdf) The Florida study (Goswamy and Abdel-Aty, 2023) was read about here, not in the original.
7. <span id="ref-7"></span><EvidenceChip tier="evidence" /> [Fitzpatrick, K. et al., "Will You Stop for Me?," Report No. TTI-CTS-0010, Texas A&M Transportation Institute (2016).](https://static.tti.tamu.edu/tti.tamu.edu/documents/TTI-CTS-0010.pdf)
